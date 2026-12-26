package com.ht.wolcheok;
import android.annotation.SuppressLint;import android.app.Activity;import android.graphics.Color;import android.os.*;import android.view.*;import android.webkit.*;
import java.io.InputStream;import java.util.HashMap;import java.util.Map;
/** 앱에 들어 있는 게임을 https 가상 주소로 띄운다. 인터넷 권한이 없어 완전히 오프라인으로 돈다. */
public class Main extends Activity{
 private static final String HOST="wolcheok.local";private WebView w;
 @SuppressLint({"SetJavaScriptEnabled","JavascriptInterface"})@Override protected void onCreate(Bundle b){super.onCreate(b);getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);fastest();make();}
 /** 같은 해상도에서 가장 높은 주사율을 고른다 */
 private void fastest(){Display d=getWindowManager().getDefaultDisplay();Display.Mode c=d.getMode(),m=c;for(Display.Mode q:d.getSupportedModes())if(q.getPhysicalWidth()==c.getPhysicalWidth()&&q.getPhysicalHeight()==c.getPhysicalHeight()&&q.getRefreshRate()>m.getRefreshRate()&&q.getRefreshRate()<=121f)m=q;WindowManager.LayoutParams a=getWindow().getAttributes();a.preferredDisplayModeId=m.getModeId();getWindow().setAttributes(a);}
 @SuppressLint({"SetJavaScriptEnabled","JavascriptInterface"})private void make(){
  w=new WebView(this);w.setBackgroundColor(Color.BLACK);w.setOverScrollMode(View.OVER_SCROLL_NEVER);w.setVerticalScrollBarEnabled(false);w.setHorizontalScrollBarEnabled(false);w.setLongClickable(false);w.setOnLongClickListener(v->true);w.setHapticFeedbackEnabled(false);w.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT,false);
  WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setMediaPlaybackRequiresUserGesture(false);s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setTextZoom(100);s.setSupportZoom(false);
  w.addJavascriptInterface(new Object(){@JavascriptInterface public void vib(int ms){Vibrator v=(Vibrator)getSystemService(VIBRATOR_SERVICE);if(v!=null&&v.hasVibrator())v.vibrate(VibrationEffect.createOneShot(Math.max(1,Math.min(ms,300)),ms<15?70:ms<40?130:220));}},"HT");
  w.setWebViewClient(new WebViewClient(){
   @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){if(!HOST.equals(r.getUrl().getHost()))return none();String p=r.getUrl().getPath();if(p==null||p.equals("/"))p="/index.html";try{InputStream in=getAssets().open("web"+p);Map<String,String> h=new HashMap<>();h.put("Cache-Control","no-store");return new WebResourceResponse(mime(p),p.endsWith(".html")||p.endsWith(".js")||p.endsWith(".json")?"utf-8":null,200,"OK",h,in);}catch(Exception e){return none();}}
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
   @Override public boolean onRenderProcessGone(WebView v,RenderProcessGoneDetail d){((ViewGroup)w.getParent()).removeView(w);w.destroy();make();return true;}});
  setContentView(w);full();w.setOnSystemUiVisibilityChangeListener(x->full());w.loadUrl("https://"+HOST+"/index.html");}
 private static WebResourceResponse none(){return new WebResourceResponse("text/plain","utf-8",404,"Not Found",new HashMap<>(),new java.io.ByteArrayInputStream(new byte[0]));}
 private static String mime(String p){if(p.endsWith(".html"))return"text/html";if(p.endsWith(".js"))return"text/javascript";if(p.endsWith(".json"))return"application/json";if(p.endsWith(".png"))return"image/png";if(p.endsWith(".ogg"))return"audio/ogg";if(p.endsWith(".webm"))return"video/webm";if(p.endsWith(".woff2"))return"font/woff2";return"application/octet-stream";}
 @SuppressWarnings("deprecation")private void full(){w.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY|View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_LAYOUT_STABLE|View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN|View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);}
 @Override public void onWindowFocusChanged(boolean f){super.onWindowFocusChanged(f);if(f&&w!=null)full();}
 @Override protected void onPause(){super.onPause();w.evaluateJavascript("window.__pause&&__pause()",null);w.onPause();}
 @Override protected void onResume(){super.onResume();w.onResume();w.evaluateJavascript("window.__resume&&__resume()",null);full();}
 @SuppressWarnings("deprecation")@Override public void onBackPressed(){w.evaluateJavascript("window.__back&&__back()",null);}
 @Override protected void onDestroy(){if(w!=null){((ViewGroup)w.getParent()).removeView(w);w.destroy();}super.onDestroy();}
}
