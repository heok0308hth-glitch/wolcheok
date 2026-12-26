// 월척 PC 실행기. 게임 파일을 품고 있다가 이 컴퓨터 안에서만 열고, 창 하나로 띄운다.
package main

import (
	"embed"
	"encoding/json"
	"io"
	"io/fs"
	"mime"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"sync/atomic"
	"time"
)

//go:embed all:web
var files embed.FS

const inject = `<script src="/pc.js"></script><script src="game.js">`

// 저장을 파일로도 남긴다. 창을 여는 프로그램이 바뀌거나 방문 기록을 지워도 이어진다.
const pcjs = `(()=>{const K=['wc_sv2','wc_opt'],SV=__SAVE__;for(const k of K)if(SV[k])localStorage.setItem(k,SV[k]);
const o=Storage.prototype.setItem;let t=0;const put=()=>{t=0;const d={};for(const k of K)d[k]=localStorage.getItem(k)||'';fetch('/save',{method:'POST',headers:{'x-wolcheok':'1'},body:JSON.stringify(d),keepalive:true}).catch(()=>{})};
Storage.prototype.setItem=function(k,v){o.call(this,k,v);if(!t)t=setTimeout(put,150)};addEventListener('pagehide',()=>{if(t)put()});
window.PCQ={quit(){put();setTimeout(()=>fetch('/quit',{method:'POST',headers:{'x-wolcheok':'1'}}).finally(()=>window.close()),200)}};
const live=()=>{const e=new EventSource('/live');e.onerror=()=>{if(e.readyState===2)setTimeout(live,800)}};live()})();`

var mu sync.Mutex

func dataDir() string {
	d, err := os.UserConfigDir()
	if err != nil {
		d = os.TempDir()
	}
	d = filepath.Join(d, "Wolcheok")
	os.MkdirAll(d, 0o755)
	return d
}

func readSave(p string) map[string]string {
	for _, f := range []string{p, p + ".bak"} {
		m := map[string]string{}
		if b, err := os.ReadFile(f); err == nil && json.Unmarshal(b, &m) == nil {
			return m
		}
	}
	return map[string]string{}
}

func writeSave(p string, b []byte) error {
	tmp := p + ".tmp"
	if err := os.WriteFile(tmp, b, 0o644); err != nil {
		return err
	}
	if old, err := os.ReadFile(p); err == nil {
		os.WriteFile(p+".bak", old, 0o644)
	}
	return os.Rename(tmp, p)
}

func browsers() []string {
	if runtime.GOOS != "windows" {
		return []string{os.Getenv("WOLCHEOK_BROWSER"), "/usr/bin/google-chrome", "/usr/bin/microsoft-edge", "/usr/bin/chromium"}
	}
	var o []string
	for _, e := range []string{"ProgramFiles(x86)", "ProgramFiles", "LOCALAPPDATA"} {
		if r := os.Getenv(e); r != "" {
			o = append(o, filepath.Join(r, `Microsoft\Edge\Application\msedge.exe`), filepath.Join(r, `Google\Chrome\Application\chrome.exe`))
		}
	}
	return o
}

func open(url, dir string) {
	for _, b := range browsers() {
		if b == "" {
			continue
		}
		if _, err := os.Stat(b); err != nil {
			continue
		}
		a := []string{"--app=" + url, "--user-data-dir=" + filepath.Join(dir, "window"), "--start-fullscreen", "--no-first-run", "--no-default-browser-check", "--autoplay-policy=no-user-gesture-required", "--disable-features=Translate", "--disable-extensions"}
		if x := os.Getenv("WOLCHEOK_ARGS"); x != "" {
			a = append(a, strings.Fields(x)...)
		}
		if exec.Command(b, a...).Start() == nil {
			return
		}
	}
	if runtime.GOOS == "windows" {
		exec.Command("rundll32", "url.dll,FileProtocolHandler", url).Start()
	} else {
		exec.Command("xdg-open", url).Start()
	}
}

func main() {
	for e, t := range map[string]string{".js": "text/javascript; charset=utf-8", ".json": "application/json", ".ogg": "audio/ogg", ".webm": "video/webm", ".woff2": "font/woff2", ".png": "image/png"} {
		mime.AddExtensionType(e, t)
	}
	dir := dataDir()
	save := filepath.Join(dir, "save.json")
	var ln net.Listener
	var err error
	for _, p := range []string{"47113", "47114", "47115", "0"} {
		if ln, err = net.Listen("tcp4", "127.0.0.1:"+p); err == nil {
			break
		}
		// 이미 켜 둔 게임이 있으면 그 게임을 다시 보여 주고 끝낸다
		c := http.Client{Timeout: 600 * time.Millisecond}
		if r, e := c.Get("http://127.0.0.1:" + p + "/hello"); e == nil {
			b, _ := io.ReadAll(io.LimitReader(r.Body, 32))
			r.Body.Close()
			if string(b) == "wolcheok" {
				open("http://127.0.0.1:"+p+"/", dir)
				return
			}
		}
	}
	if ln == nil {
		return
	}
	host := ln.Addr().String()
	url := "http://" + host + "/"
	web, _ := fs.Sub(files, "web")
	index, _ := fs.ReadFile(web, "index.html")
	index = []byte(strings.Replace(string(index), `<script src="game.js">`, inject, 1))
	var live atomic.Int64
	var last atomic.Int64
	last.Store(time.Now().Add(25 * time.Second).UnixMilli())
	quit := make(chan struct{}, 1)
	static := http.FileServer(http.FS(web))
	// 다른 사이트가 몰래 부르지 못하게 주소와 표시를 확인한다
	own := func(f http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			if r.Method != "POST" || r.Header.Get("x-wolcheok") != "1" {
				http.Error(w, "", 403)
				return
			}
			f(w, r)
		}
	}
	m := http.NewServeMux()
	m.HandleFunc("/hello", func(w http.ResponseWriter, r *http.Request) { io.WriteString(w, "wolcheok") })
	m.HandleFunc("/pc.js", func(w http.ResponseWriter, r *http.Request) {
		mu.Lock()
		b, _ := json.Marshal(readSave(save))
		mu.Unlock()
		w.Header().Set("Content-Type", "text/javascript; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		w.Header().Set("Cross-Origin-Resource-Policy", "same-origin")
		io.WriteString(w, strings.Replace(pcjs, "__SAVE__", string(b), 1))
	})
	m.HandleFunc("/save", own(func(w http.ResponseWriter, r *http.Request) {
		b, e := io.ReadAll(io.LimitReader(r.Body, 4<<20))
		q := map[string]string{}
		if e != nil || json.Unmarshal(b, &q) != nil {
			http.Error(w, "", 400)
			return
		}
		mu.Lock()
		defer mu.Unlock()
		if writeSave(save, b) != nil {
			http.Error(w, "", 500)
		}
	}))
	m.HandleFunc("/quit", own(func(w http.ResponseWriter, r *http.Request) {
		select {
		case quit <- struct{}{}:
		default:
		}
	}))
	m.HandleFunc("/live", func(w http.ResponseWriter, r *http.Request) {
		live.Add(1)
		defer func() { live.Add(-1); last.Store(time.Now().UnixMilli()) }()
		w.Header().Set("Content-Type", "text/event-stream")
		fl, _ := w.(http.Flusher)
		t := time.NewTicker(2 * time.Second)
		defer t.Stop()
		for {
			if _, e := io.WriteString(w, ": \n\n"); e != nil {
				return
			}
			fl.Flush()
			select {
			case <-r.Context().Done():
				return
			case <-t.C:
			}
		}
	})
	m.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/" || r.URL.Path == "/index.html" {
			w.Header().Set("Content-Type", "text/html; charset=utf-8")
			w.Header().Set("Cache-Control", "no-store")
			w.Write(index)
			return
		}
		w.Header().Set("Cache-Control", "no-cache")
		static.ServeHTTP(w, r)
	})
	srv := &http.Server{Handler: http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Host != host {
			http.Error(w, "", 403)
			return
		}
		m.ServeHTTP(w, r)
	})}
	go srv.Serve(ln)
	if os.Getenv("WOLCHEOK_NOOPEN") == "" {
		open(url, dir)
	}
	// 창이 닫히고 4초가 지나면 스스로 끝난다
	t := time.NewTicker(time.Second)
	for {
		select {
		case <-quit:
			time.Sleep(400 * time.Millisecond)
			return
		case <-t.C:
			if live.Load() == 0 && time.Now().UnixMilli()-last.Load() > 4000 {
				return
			}
		}
	}
}
