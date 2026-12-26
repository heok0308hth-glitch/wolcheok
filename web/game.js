(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all2) => {
    for (var name in all2)
      __defProp(target, name, { get: all2[name], enumerable: true });
  };

  // web/src/gl.js
  var gl_exports = {};
  __export(gl_exports, {
    EM: () => EM,
    M0: () => M0,
    Q_: () => Q_,
    VH: () => VH,
    VW: () => VW,
    WHITE: () => WHITE,
    begin: () => begin,
    beginUI: () => beginUI,
    blank: () => blank,
    blit: () => blit,
    calls: () => calls,
    cv: () => cv,
    flush: () => flush,
    free: () => free,
    gl: () => gl,
    init: () => init,
    layer: () => layer,
    light: () => light,
    lights: () => lights,
    line: () => line,
    load: () => load,
    post: () => post,
    present: () => present,
    quad4: () => quad4,
    rays: () => rays,
    rect: () => rect,
    resize: () => resize,
    rgb: () => rgb,
    setQ: () => setQ,
    shade: () => shade,
    shads: () => shads,
    tex: () => tex,
    upSub: () => upSub
  });
  var gl;
  var VW = 520;
  var VH = 270;
  var cv;
  var MAXQ = 5e3;
  var VS = 24;
  var buf;
  var u8;
  var f32;
  var u32;
  var n = 0;
  var vbo;
  var ibo;
  var vao;
  var cur = null;
  var prog = {};
  var T = {};
  var fb = {};
  var SW = 1;
  var SH = 1;
  var mode = 0;
  var tex = T;
  var Q = `#version 300 es
precision highp float;precision highp int;`;
  var SPV = Q + `layout(location=0)in vec2 p;layout(location=1)in vec2 t;layout(location=2)in vec4 c;layout(location=3)in vec4 m;uniform vec2 r;out vec2 u;flat out vec4 vc,vm;void main(){u=t;vc=c;vm=m;vec2 q=p/r*2.-1.;gl_Position=vec4(q.x,-q.y,0,1);}`;
  var SPF = Q + `in vec2 u;flat in vec4 vc,vm;uniform sampler2D s,nm;uniform int hn,ui;uniform float ly;layout(location=0)out vec4 o;layout(location=1)out vec4 o1;
float by(ivec2 p){int x=p.x&3,y=p.y&3;int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return (float(m[y*4+x])+.5)/16.;}
void main(){vec4 c;vec4 n=vec4(.5,.5,0,1);if(hn==2)c=vec4(1);else{c=texelFetch(s,ivec2(u),0);if(c.a<.5)discard;if(hn==1)n=texelFetch(nm,ivec2(u),0);}
 if(ui==1){o=vec4(mix(c.rgb*vc.rgb,vec3(1),vm.x),vm.w);return;}
 if(vm.w<.996&&by(ivec2(gl_FragCoord.xy))>vm.w)discard;if(vm.z>.5)n.x=1.-n.x;o=vec4(mix(c.rgb*vc.rgb,vec3(1.,.98,.92)*vc.rgb,vm.x),ly);o1=vec4(n.xy,max(max(n.z,vm.y),vm.x),vc.a);}`;
  var FSV = Q + `layout(location=0)in vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0,1);}`;
  var SKF = Q + `in vec2 u;layout(location=0)out vec4 o;layout(location=1)out vec4 o1;uniform vec2 r;uniform vec4 st[8];uniform int ns;uniform float tm,sea,cx;uniform vec4 moon;uniform float stars,cam;
float by(ivec2 p){int x=p.x&3,y=p.y&3;int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return (float(m[y*4+x])+.5)/16.-.5;}
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
void main(){vec2 p=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);float d=by(ivec2(p));float y=clamp((p.y-cam)/270.,0.,1.);y=floor(y*26.+d*.85+.5)/26.;vec3 c=st[0].rgb;for(int i=1;i<ns;i++){float t=clamp((y-st[i-1].w)/(st[i].w-st[i-1].w),0.,1.);c=mix(c,st[i].rgb,t);}
 if(stars>0.){vec2 g=floor((p+vec2(cx*.05,0))/7.);float h=h2(g);vec2 q=fract((p+vec2(cx*.05,0))/7.)*7.;if(h>.94&&p.y<150.&&distance(q,vec2(3.5))<.8)c+=vec3(.7,.7,.9)*(.5+.5*sin(tm*2.+h*90.));}
 if(moon.z>0.){vec2 v=p-moon.xy;float l=length(v);if(l<moon.z){float e=smoothstep(.2,1.,dot(normalize(vec3(v,sqrt(moon.z*moon.z-l*l))),normalize(vec3(-.4,-.5,.8)))+d*.25);float cr=step(.62,h2(floor(v/7.)+3.))*step(l,moon.z*.8);vec3 mc=mix(vec3(.62,.80,.78),vec3(1.,.99,.90),floor(e*4.+.5)/4.)-cr*.07;if(moon.w>0.&&v.y>moon.z*.1){mc=mix(vec3(.60,.12,.14),vec3(.95,.38,.26),floor(e*4.+.5)/4.);}c=mc;}else{float g=clamp(1.-(l-moon.z)/60.,0.,1.);c+=vec3(.30,.34,.26)*floor(g*g*5.+d+.5)/5.;}}
 if(sea>0.){float k=1.-(p.y-cam)/(64.*sea);if(k>0.){vec2 w=vec2(p.x+cx*.12,(p.y-cam)*2.6);float z=sin(w.x*.045+sin(w.y*.07+tm*.7)*1.7+tm*.5)+sin(w.x*.031-w.y*.09-tm*.6+sin(w.x*.017)*2.6);float a=smoothstep(.15,.0,abs(z)*(.45+k*.2)-k*.10+d*.05);c=mix(c,c*1.18+vec3(.16,.26,.22),floor(a*3.*k+d+.5)/3.);float f=step((p.y-cam),4.+3.*sin(p.x*.05+tm)+2.*sin(p.x*.13-tm*1.4));c=mix(c,c*.72+vec3(0,.07,.09),f*.7);}}
 o=vec4(c,0);o1=vec4(.5,.5,1.,0.);}`;
  var LTF = Q + `in vec2 u;out vec4 o;uniform sampler2D c,n;uniform vec2 r;uniform vec3 amb;uniform int nl;uniform vec4 lp[20];uniform vec3 lc[20];uniform float tm,rain,water,wet,caus;uniform vec3 sun,sunc;uniform vec2 cam;uniform vec4 fog,shock;uniform vec3 grade,kd,kc;uniform int nsh;uniform vec4 sh[24];uniform float aok;
float by(ivec2 p){int x=p.x&3,y=p.y&3;int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return (float(m[y*4+x])+.5)/16.-.5;}
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float LY(vec2 q){q=clamp(q,vec2(.5),r-.5);return texelFetch(c,ivec2(int(q.x),int(r.y-q.y)),0).a;}
float GR(vec2 q){float l=LY(q);return step(.5,l)*step(l,.7);}
void main(){ivec2 ip=ivec2(gl_FragCoord.xy);vec2 p=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);float d=by(ip);vec2 q=p;
 if(water>0.){float e=texelFetch(n,ip,0).a;if(e<.6)q.x+=floor(sin(p.y*.06+cam.y*.06+tm*1.6)*1.6+.5);}
 if(shock.z>0.){vec2 v=p-shock.xy;float l=length(v),w=abs(l-shock.z);if(w<16.)q-=floor(v/max(l,1.)*(16.-w)*shock.w+.5);}
 q=clamp(q,vec2(.5),r-.5);ivec2 iq=ivec2(int(q.x),int(r.y-q.y));vec4 a=texelFetch(c,iq,0),m=texelFetch(n,iq,0);vec2 k=m.xy*2.-1.;vec3 N=vec3(k,sqrt(max(0.,1.-dot(k,k))));float ly=a.a;bool gr=ly>.5&&ly<.7,en=ly>.7;vec3 L=amb;
 if(en&&m.z<.5){float e=max(dot(N,kd),0.);L*=.72+.46*floor(e*5.+d*.8+.5)/5.;}
 for(int i=0;i<nl;i++){vec3 v=vec3(lp[i].xy-p,lp[i].z);v.y=-v.y;float l=length(v.xy),t=1.-l/lp[i].w;if(t<=0.)continue;float nd=max(dot(N,normalize(v)),0.);float g=t*t*(.35+.9*nd);
  if(lp[i].w>70.&&l>18.&&aok>0.&&!gr){float e=1.-14./l,oc=0.;for(int j=0;j<5;j++)oc+=GR(p+(lp[i].xy-p)*e*(float(j)+.6+d*.7)/5.);oc*=.2;g*=1.-min(1.,oc*1.5)*.82;}g=floor(g*7.+d*.9+.5)/7.;L+=lc[i]*max(g,0.)*(.25+.75*m.a);}
 vec3 z=mix(a.rgb*L,a.rgb,m.z);
 if(aok>0.&&ly<.5){ // \uC9C0\uD615 \uB4A4 \uBC30\uACBD\uC740 \uBB3C\uB7EC\uB09C\uB2E4: \uBC1C\uBC11\uC774 \uAC00\uC7A5 \uC9D9\uACE0 \uC704\uB85C \uAC08\uC218\uB85D \uD480\uB9B0\uB2E4
  float o_=0.;
#define GW(k,y) GR(q+vec2(-k,y))*GR(q+vec2(k,y))
  o_+=GW(1.,8.)*.34;o_+=GW(3.,11.)*.24;o_+=GW(6.,15.)*.18;o_+=GW(10.,20.)*.13;o_+=GW(15.,26.)*.09;
  float s_=max(max(GR(q+vec2(2,0)),GR(q-vec2(2,0)))*.22+max(GR(q+vec2(5,1)),GR(q-vec2(5,1)))*.14,GR(q-vec2(0,4))*.34+GR(q-vec2(0,10))*.26+GR(q-vec2(0,18))*.16);
  float k_=floor(max(o_,s_)*6.+d*.9+.5)/6.;float g_=dot(z,vec3(.3,.55,.15));z=mix(z,mix(z,vec3(g_),.22)*vec3(.40,.47,.60),k_*aok);}
 if(gr&&aok>0.&&GR(q-vec2(0,1))<.5)z=z*1.22+vec3(.055,.06,.065); // \uBC1F\uB294 \uC120\uC740 \uC5B4\uB514\uC11C\uB098 \uAC00\uC7A5 \uBC1D\uB2E4
 if(ly>.5&&ly<.9)for(int i=0;i<nsh;i++){vec4 s=sh[i];float y=p.y-s.y;if(y<-1.||y>8.)continue;float x=(p.x-s.x+kd.x*(s.z*.45+y*1.1))/(s.z*1.15);float e=1.-x*x-y*y/70.;if(e<=0.)continue;z*=mix(vec3(1),vec3(.24,.26,.40),floor(min(1.,e*1.7)*s.w*4.+d*.9+.5)/4.);}
 if(m.z<.5&&ly>.5){float f=kd.x<0.?-1.:1.;float e=en?max(step(LY(q+vec2(f,0)),.5),step(LY(q+vec2(0,-1)),.5)):step(LY(q+vec2(f,0)),.5)*.6;z+=kc*e*(en?1.:.7);}
 if(wet>0.&&gr){ // \uC816\uC740 \uBC14\uB2E5: \uC717\uBA74\uAE4C\uC9C0 \uAC70\uB9AC\uB97C \uC7AC\uC11C \uADF8\uB9CC\uD07C \uB4A4\uC9D1\uC5B4 \uBE44\uCD98\uB2E4
  float k=0.;for(int i=1;i<18;i++){if(GR(q-vec2(0,float(i)))<.5){k=float(i);break;}}
  if(k>2.){float w=vn(vec2((p.x+cam.x)*.05,(p.y+cam.y)*.7));vec2 g=q-vec2(floor(sin(tm*2.1+(p.x+cam.x)*.21+k*.9)*(.5+k*.13)+.5),k*2.9);g.y=max(g.y,.5);vec4 rc=texelFetch(c,ivec2(int(clamp(g.x,0.,r.x-1.)),int(r.y-g.y)),0);vec4 rn=texelFetch(n,ivec2(int(clamp(g.x,0.,r.x-1.)),int(r.y-g.y)),0);
   vec3 rl=rc.rgb*mix(amb,vec3(1.25),rn.z);float f=wet*(1.-k/18.)*(.55+.75*w);f=floor(f*6.+d*.7+.5)/6.;z=mix(z,rl,clamp(f,0.,.82));}}
 if(caus>0.&&m.z<.5&&ly>.05){ // \uBB3C\uADF8\uBB3C \uBE5B: \uC704\uAC00 \uD2B8\uC778 \uC790\uB9AC\uC5D0\uB9CC \uB0B4\uB824\uC549\uB294\uB2E4
  float op=gr?(1.-GR(q-vec2(0,5))*.55)*(1.-GR(q-vec2(0,12)))+0.:ly>.5?1.:ly*2.6;op*=1.-GR(q-vec2(0,34))*.6;
  if(op>.02){vec2 w=(p+cam*(ly>.5?1.:ly*1.8))*vec2(.052,.085);vec2 u_=w;for(int i=0;i<3;i++){float t_=tm*(.55+.12*float(i));u_=w+vec2(cos(t_-u_.x)+sin(t_+u_.y),sin(t_-u_.y)+cos(t_+u_.x));}
   float a2=clamp(pow(abs(sin(u_.x*1.1+u_.y*.7)*sin(u_.y*1.3-u_.x*.6)),7.)*2.4,0.,1.);a2=floor(a2*4.+d+.5)/4.;z+=sunc*a2*op*caus*(.45+z);}}
 if(ly>.05&&ly<.5){float l=length((p-sun.xy)*vec2(1.,1.25));z+=sunc*exp(-l/120.)*(.22-ly*.4)*sun.z;} // \uBE5B\uC744 \uBA38\uAE08\uC740 \uACF5\uAE30
 if(fog.a>0.){float y=clamp((p.y-110.)/160.,0.,1.),f=vn(vec2((p.x+cam.x*.9)*.011+tm*.04,(p.y+cam.y)*.028))*y;f=floor(f*6.+d+.5)/6.;z=mix(z,fog.rgb,f*fog.a);}
 if(rain>0.){for(int i=0;i<2;i++){float s=float(i);vec2 w=p+cam*(.8+s*.4);w.x+=w.y*.28;float cl=floor(w.x/(5.+s*4.));float h=h2(vec2(cl,s+3.));float y=fract(w.y/(150.+70.*h)-0.+-tm*(3.2+h*1.4+s)*1.-h*9.);float on=step(fract(w.x/(5.+s*4.)),.21)*step(.93-s*.02,y)*step(.4,h);z+=vec3(.42,.5,.56)*on*rain*(.5+.5*s);}}
 o=vec4(z*grade,1);}`;
  var BLF = Q + `in vec2 u;out vec4 o;uniform sampler2D s,n;uniform vec2 d;uniform int f;void main(){vec3 c=vec3(0);if(f==1){for(int y=-1;y<=1;y+=2)for(int x=-1;x<=1;x+=2){vec2 q=u+vec2(x,y)*d;vec3 k=texture(s,q).rgb;float e=texture(n,q).b*step(.5,texture(n,q).a+.0);float l=max(k.r,max(k.g,k.b));c+=k*max(e*smoothstep(.45,.95,l),smoothstep(1.02,1.4,l))*.25;}o=vec4(c,1);return;}
 float w[5]=float[5](.204,.18,.124,.066,.028);for(int i=-4;i<=4;i++)c+=texture(s,u+d*float(i)).rgb*w[abs(i)];o=vec4(c,1);}`;
  var RMF = Q + `in vec2 u;out vec4 o;uniform sampler2D c,n;uniform vec2 r;uniform vec3 sun;
void main(){ivec2 i=ivec2(u*r);vec4 a=texelFetch(c,i,0);float e=texelFetch(n,i,0).z;float l=a.a;vec2 p=vec2(u.x,1.-u.y)*r;float k=l<.05?1.:l<.15?.34:l<.25?.13:l<.35?.05:0.;float d=length((p-sun.xy)*vec2(1.,.9));k*=exp(-d/210.)*smoothstep(6.,34.,d);vec3 s=mix(vec3(1),a.rgb,.45)*k;if(l>.7&&e>.5)s*=.0;o=vec4(s,1);}`;
  var RBF = Q + `in vec2 u;out vec4 o;uniform sampler2D s;uniform vec2 r;uniform vec3 sun;uniform float st,tm,cx;uniform int f;
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 c=vec2(sun.x/r.x,1.-sun.y/r.y),v=c-u;vec3 a=vec3(0);float w=0.;for(int i=0;i<9;i++){float k=1.-float(i)*.055;a+=texture(s,clamp(u+v*(float(i)*st),0.,1.)).rgb*k;w+=k;}a/=w;
 if(f==1){vec2 q=(u-c)*r;float g=atan(q.x,-q.y);float n=vn(vec2(g*5.+cx*.0012,tm*.07))*.68+vn(vec2(g*13.-cx*.0009,tm*.11+9.))*.32;n=smoothstep(.30,.78,n);float rr=length(q);a*=mix(.42,.10+1.15*n,smoothstep(50.,190.,rr))*smoothstep(8.,46.,rr);}o=vec4(a,1);}`;
  var FNF = Q + `in vec2 u;out vec4 o;uniform sampler2D s,b,ut,rt;uniform vec3 rc;uniform float tn_;uniform vec2 r,sc,fr;uniform vec4 fade;uniform float ca,vig,sat,bl,flash,zoom,hurt;
vec4 P(sampler2D t,vec2 v){vec2 q=v*r;vec2 f=fract(q),k=sc/r;f=clamp(f*k,0.,.5)+clamp((f-1.)*k+.5,0.,.5);return texture(t,(floor(q)+f)/r);}
void main(){vec2 v=(u-.5)/zoom+.5+fr/r;vec3 c;if(ca>.01){vec2 e=(u-.5)*ca/r.x*2.;c=vec3(P(s,v+e).r,P(s,v).g,P(s,v-e).b);}else c=P(s,v).rgb;c+=texture(b,v).rgb*bl;if(rc.r+rc.g>0.){vec3 y=texture(rt,v).rgb*rc;c=c*(1.-.16*clamp(dot(y,vec3(.4)),0.,1.))+y*(1.-c*.45);}if(tn_>0.){float l_=dot(c,vec3(.3,.55,.15));vec3 t=c*mix(vec3(.90,.97,1.10),vec3(1.07,1.01,.92),smoothstep(.12,.78,l_));t=t*(1.+t*.16)/(1.+t*t*.17);c=mix(c,mix(vec3(l_),t,1.09),tn_);}vec2 q=u-.5;float g=dot(c,vec3(.3,.55,.15));c=mix(vec3(g)*vec3(.85,.95,1.08),c,sat);c*=1.-dot(q,q)*vig;c=mix(c,vec3(.55,.03,.08),hurt*smoothstep(.12,.45,dot(q,q)));c=mix(c,vec3(1.,.98,.92),flash);c=mix(c,fade.rgb,fade.a);vec4 w=P(ut,u);o=vec4(c*(1.-w.a)+w.rgb,1);}`;
  function sh(t, s) {
    const a = gl.createShader(t);
    gl.shaderSource(a, s);
    gl.compileShader(a);
    if (!gl.getShaderParameter(a, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(a) + s.slice(0, 200));
    return a;
  }
  function pg(v, f2) {
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, v));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f2));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const m2 = gl.getActiveUniform(p, i).name;
      u[m2.replace("[0]", "")] = gl.getUniformLocation(p, m2);
    }
    return { p, u };
  }
  function mkT(w, h3, lin, fmt) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texStorage2D(gl.TEXTURE_2D, 1, fmt || gl.RGBA8, w, h3);
    const f2 = lin ? gl.LINEAR : gl.NEAREST;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f2);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f2);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  function mkF(...ts) {
    const f2 = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f2);
    ts.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0));
    gl.drawBuffers(ts.map((_, i) => gl.COLOR_ATTACHMENT0 + i));
    return f2;
  }
  var quad;
  function init(c) {
    cv = c;
    gl = c.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance", desynchronized: true });
    if (!gl) throw Error("\uC774 \uAE30\uAE30\uB294 WebGL2\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4");
    buf = new ArrayBuffer(MAXQ * 4 * VS);
    f32 = new Float32Array(buf);
    u32 = new Uint32Array(buf);
    u8 = new Uint8Array(buf);
    vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, buf.byteLength, gl.DYNAMIC_DRAW);
    [[0, 2, gl.FLOAT, false, 0], [1, 2, gl.FLOAT, false, 8], [2, 4, gl.UNSIGNED_BYTE, true, 16], [3, 4, gl.UNSIGNED_BYTE, true, 20]].forEach(([i, s, t, nz, o]) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, s, t, nz, VS, o);
    });
    const ix = new Uint16Array(MAXQ * 6);
    for (let i = 0, j = 0; i < MAXQ; i++) {
      const b2 = i * 4;
      ix[j++] = b2;
      ix[j++] = b2 + 1;
      ix[j++] = b2 + 2;
      ix[j++] = b2;
      ix[j++] = b2 + 2;
      ix[j++] = b2 + 3;
    }
    ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    quad = gl.createVertexArray();
    gl.bindVertexArray(quad);
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    prog = { sp: pg(SPV, SPF), sk: pg(FSV, SKF), lt: pg(FSV, LTF), bl: pg(FSV, BLF), fn: pg(FSV, FNF), rm: pg(FSV, RMF), rb: pg(FSV, RBF) };
    T.white = mkT(1, 1);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
    resize();
  }
  function resize() {
    const d = Math.min(devicePixelRatio || 1, 3);
    SW = Math.max(2, Math.round(innerWidth * d));
    SH = Math.max(2, Math.round(innerHeight * d));
    const cap = Q_ === 2 ? 1440 : Q_ === 1 ? 1080 : 810;
    if (SH > cap) {
      SW = Math.round(SW * cap / SH);
      SH = cap;
    }
    cv.width = SW;
    cv.height = SH;
    const w = Math.max(440, Math.min(660, Math.round(270 * SW / SH)));
    if (w === VW && fb.g) return;
    VW = w;
    for (const k in fb) if (fb[k] && fb[k].t) {
      fb[k].t.forEach((t) => gl.deleteTexture(t));
      gl.deleteFramebuffer(fb[k].f);
    }
    const F2 = (w2, h3, k, lin) => {
      const t = [];
      for (let i = 0; i < k; i++) t.push(mkT(w2, h3, lin));
      return { t, f: mkF(...t), w: w2, h: h3 };
    };
    fb.g = F2(VW, VH, 2, 0);
    fb.l = F2(VW, VH, 1, 1);
    fb.u = F2(VW, VH, 1, 1);
    fb.b = F2(VW >> 2, VH >> 2, 1, 1);
    fb.c = F2(VW >> 2, VH >> 2, 1, 1);
    fb.r = F2(VW >> 1, VH >> 1, 1, 1);
    fb.q = F2(VW >> 1, VH >> 1, 1, 1);
  }
  async function load(name, url) {
    const r3 = await fetch(url);
    if (!r3.ok) throw Error(url + " " + r3.status);
    const im = await createImageBitmap(await r3.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
    const t = mkT(im.width, im.height);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, im);
    t.w = im.width;
    t.h = im.height;
    im.close();
    T[name] = t;
    return t;
  }
  function free(n2) {
    if (T[n2]) {
      gl.deleteTexture(T[n2]);
      delete T[n2];
    }
  }
  function blank(name, w, h3) {
    const t = mkT(w, h3);
    t.w = w;
    t.h = h3;
    return T[name] = t;
  }
  function upSub(t, x, y, c) {
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, gl.RGBA, gl.UNSIGNED_BYTE, c);
  }
  var calls = 0;
  var Q_ = 2;
  function setQ(q) {
    q = Math.max(0, Math.min(2, q));
    if (q === Q_) return;
    Q_ = q;
    resize();
  }
  function flush() {
    if (!n || !cur || !T[cur]) {
      n = 0;
      return;
    }
    const p = prog.sp;
    gl.useProgram(p.p);
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, u8, 0, n * 4 * VS);
    gl.activeTexture(gl.TEXTURE0);
    const nt = cur + "_n";
    const w = cur === "white";
    gl.bindTexture(gl.TEXTURE_2D, T[cur]);
    const hn = w ? 2 : T[nt] ? 1 : 0;
    if (hn === 1) {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, T[nt]);
    }
    gl.uniform1i(p.u.s, 0);
    gl.uniform1i(p.u.nm, 1);
    gl.uniform1i(p.u.hn, hn);
    gl.uniform1i(p.u.ui, mode);
    gl.uniform1f(p.u.ly, LYR);
    gl.uniform2f(p.u.r, VW, VH);
    gl.drawElements(gl.TRIANGLES, n * 6, gl.UNSIGNED_SHORT, 0);
    n = 0;
    calls++;
  }
  var pk = (r3, g2, b, a) => ((a * 255 & 255) << 24 | (b * 255 & 255) << 16 | (g2 * 255 & 255) << 8 | r3 * 255 & 255) >>> 0;
  var rgb = pk;
  var WHITE = pk(1, 1, 1, 1);
  var M0 = pk(0, 0, 0, 1);
  var EM = pk(0, 1, 0, 1);
  function V(o, x, y, u, v, c, m2) {
    f32[o] = x;
    f32[o + 1] = y;
    f32[o + 2] = u;
    f32[o + 3] = v;
    u32[o + 4] = c;
    u32[o + 5] = m2;
  }
  function quad4(t, x0, y0, x1, y1, x2, y2, x3, y3, u0, v0, u1, v1, c, m2) {
    if (cur !== t || n >= MAXQ) {
      flush();
      cur = t;
    }
    const o = n * 4 * 6;
    V(o, x0, y0, u0, v0, c, m2);
    V(o + 6, x1, y1, u1, v0, c, m2);
    V(o + 12, x2, y2, u1, v1, c, m2);
    V(o + 18, x3, y3, u0, v1, c, m2);
    n++;
  }
  function blit(t, x, y, w, h3, u, v, uw, vh, flip, c = WHITE, m2 = M0) {
    flip ? quad4(t, x, y, x + w, y, x + w, y + h3, x, y + h3, u + uw, v, u, v + vh, c, m2) : quad4(t, x, y, x + w, y, x + w, y + h3, x, y + h3, u, v, u + uw, v + vh, c, m2);
  }
  function rect(x, y, w, h3, c, m2 = M0) {
    if (x > VW || y > VH || x + w < 0 || y + h3 < 0) return;
    quad4("white", x, y, x + w, y, x + w, y + h3, x, y + h3, 0, 0, 1, 1, c, m2);
  }
  function line(x0, y0, x1, y1, c, m2 = M0, w = 1) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
    if (dx + dy > 2400) return;
    if (dx >= dy) {
      if (x1 < x0) {
        let t = x0;
        x0 = x1;
        x1 = t;
        t = y0;
        y0 = y1;
        y1 = t;
      }
      let sy = y0, s = x0;
      const k = dx ? (y1 - y0) / dx : 0;
      for (let x = x0; x <= x1; x++) {
        const y = Math.round(y0 + (x - x0) * k);
        if (y !== sy) {
          rect(s, sy, x - s, w, c, m2);
          s = x;
          sy = y;
        }
      }
      rect(s, sy, x1 - s + 1, w, c, m2);
    } else {
      if (y1 < y0) {
        let t = x0;
        x0 = x1;
        x1 = t;
        t = y0;
        y0 = y1;
        y1 = t;
      }
      let sx = x0, s = y0;
      const k = (x1 - x0) / dy;
      for (let y = y0; y <= y1; y++) {
        const x = Math.round(x0 + (y - y0) * k);
        if (x !== sx) {
          rect(sx, s, w, y - s, c, m2);
          s = y;
          sx = x;
        }
      }
      rect(sx, s, w, y1 - s + 1, c, m2);
    }
  }
  var LYR = 1;
  function layer(v) {
    if (v !== LYR) {
      flush();
      LYR = v;
    }
  }
  var shads = [];
  function shade(x, y, w, k) {
    if (shads.length < 24 && k > 0.05 && x > -w * 2 && x < VW + w * 2 && y > -9 && y < VH + 9) shads.push([x, y, w, k]);
  }
  var lights = [];
  function light(x, y, z3, r3, cr, cg, cb2) {
    if (lights.length < 20 && x > -r3 && x < VW + r3 && y > -r3 && y < VH + r3) lights.push([x, y, z3, r3, cr, cg, cb2]);
  }
  function bind(f2, w, h3) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, f2);
    gl.viewport(0, 0, w, h3);
  }
  function full(p, f2) {
    gl.useProgram(p.p);
    f2(p.u);
    gl.bindVertexArray(quad);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  var bt = (i, t) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, t);
  };
  function begin(sky) {
    calls = 0;
    LYR = 1;
    shads.length = 0;
    lights.length = 0;
    mode = 0;
    gl.disable(gl.BLEND);
    bind(fb.g.f, VW, VH);
    if (sky) full(prog.sk, (u) => {
      gl.uniform2f(u.r, VW, VH);
      gl.uniform4fv(u.st, sky.st);
      gl.uniform1i(u.ns, sky.n);
      gl.uniform1f(u.tm, sky.t % 600);
      gl.uniform1f(u.sea, sky.sea || 0);
      gl.uniform1f(u.cx, sky.cx);
      gl.uniform1f(u.cam, sky.cy || 0);
      gl.uniform1f(u.stars, sky.stars || 0);
      gl.uniform4f(u.moon, ...sky.moon || [0, 0, 0, 0]);
    });
    else {
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
  }
  var shA = new Float32Array(96);
  var lpA = new Float32Array(80);
  var lcA = new Float32Array(60);
  function post(e) {
    flush();
    bind(fb.l.f, VW, VH);
    bt(0, fb.g.t[0]);
    bt(1, fb.g.t[1]);
    full(prog.lt, (u) => {
      gl.uniform1i(u.c, 0);
      gl.uniform1i(u.n, 1);
      gl.uniform2f(u.r, VW, VH);
      gl.uniform3f(u.amb, ...e.amb);
      gl.uniform1i(u.nl, lights.length);
      lights.forEach((l, i) => {
        lpA.set([l[0], l[1], l[2], l[3]], i * 4);
        lcA.set([l[4], l[5], l[6]], i * 3);
      });
      gl.uniform4fv(u.lp, lpA);
      gl.uniform3fv(u.lc, lcA);
      gl.uniform1f(u.tm, e.t % 600);
      gl.uniform1f(u.rain, e.rain || 0);
      gl.uniform1f(u.water, e.water || 0);
      gl.uniform1f(u.wet, Q_ > 0 ? e.wet || 0 : 0);
      gl.uniform1f(u.caus, e.caus || 0);
      const su = e.sun || [0, 0, 0];
      gl.uniform3f(u.sun, su[0], su[1], Q_ > 0 ? su[2] : 0);
      gl.uniform3f(u.sunc, ...e.sunc || [0, 0, 0]);
      gl.uniform2f(u.cam, e.cx, e.cy);
      gl.uniform4f(u.fog, ...e.fog || [0, 0, 0, 0]);
      gl.uniform4f(u.shock, ...e.shock || [0, 0, 0, 0]);
      gl.uniform3f(u.grade, ...e.grade || [1, 1, 1]);
      shads.forEach((l, i) => shA.set(l, i * 4));
      gl.uniform1i(u.nsh, shads.length);
      gl.uniform4fv(u.sh, shA);
      gl.uniform3f(u.kd, ...e.kd || [0, 0.7, 0.71]);
      gl.uniform3f(u.kc, ...e.kc || [0, 0, 0]);
      gl.uniform1f(u.aok, e.aok || 0);
    });
    bind(fb.b.f, fb.b.w, fb.b.h);
    bt(0, fb.l.t[0]);
    bt(1, fb.g.t[1]);
    full(prog.bl, (u) => {
      gl.uniform1i(u.s, 0);
      gl.uniform1i(u.n, 1);
      gl.uniform2f(u.d, 1 / VW, 1 / VH);
      gl.uniform1i(u.f, 1);
    });
    bind(fb.c.f, fb.b.w, fb.b.h);
    bt(0, fb.b.t[0]);
    full(prog.bl, (u) => {
      gl.uniform2f(u.d, 1 / fb.b.w, 0);
      gl.uniform1i(u.f, 0);
    });
    bind(fb.b.f, fb.b.w, fb.b.h);
    bt(0, fb.c.t[0]);
    full(prog.bl, (u) => {
      gl.uniform2f(u.d, 0, 1 / fb.b.h);
      gl.uniform1i(u.f, 0);
    });
  }
  var ray = 0;
  function rays(e) {
    ray = 0;
    if (Q_ < 1 || !e.sun || !e.rayk) return;
    ray = e.rayk;
    const R2 = fb.r, P = fb.q;
    bind(R2.f, R2.w, R2.h);
    bt(0, fb.g.t[0]);
    bt(1, fb.g.t[1]);
    full(prog.rm, (u) => {
      gl.uniform1i(u.c, 0);
      gl.uniform1i(u.n, 1);
      gl.uniform2f(u.r, VW, VH);
      gl.uniform3f(u.sun, ...e.sun);
    });
    for (const [a, b, st, f2] of [[R2, P, 0.092, 0], [P, R2, 0.0118, 1]]) {
      bind(b.f, b.w, b.h);
      bt(0, a.t[0]);
      full(prog.rb, (u) => {
        gl.uniform1i(u.s, 0);
        gl.uniform2f(u.r, VW, VH);
        gl.uniform3f(u.sun, ...e.sun);
        gl.uniform1f(u.st, st);
        gl.uniform1i(u.f, f2);
        gl.uniform1f(u.tm, e.t % 600);
        gl.uniform1f(u.cx, e.cx);
      });
    }
  }
  function beginUI() {
    flush();
    mode = 1;
    bind(fb.u.f, VW, VH);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  function present(e) {
    flush();
    mode = 0;
    gl.disable(gl.BLEND);
    bind(null, SW, SH);
    bt(0, fb.l.t[0]);
    bt(1, fb.b.t[0]);
    bt(2, fb.u.t[0]);
    bt(3, fb.r.t[0]);
    full(prog.fn, (u) => {
      gl.uniform1i(u.rt, 3);
      const rk = ray && e.rayc ? ray : 0;
      gl.uniform3f(u.rc, ...rk ? e.rayc.map((x) => x * rk) : [0, 0, 0]);
      gl.uniform1f(u.tn_, e.tone || 0);
      gl.uniform1i(u.s, 0);
      gl.uniform1i(u.b, 1);
      gl.uniform1i(u.ut, 2);
      gl.uniform2f(u.r, VW, VH);
      gl.uniform2f(u.sc, SW, SH);
      gl.uniform2f(u.fr, e.fx || 0, e.fy || 0);
      gl.uniform4f(u.fade, ...e.fade || [0, 0, 0, 0]);
      gl.uniform1f(u.ca, e.ca || 0);
      gl.uniform1f(u.vig, e.vig ?? 0.35);
      gl.uniform1f(u.sat, e.sat ?? 1);
      gl.uniform1f(u.bl, e.bl ?? 0.8);
      gl.uniform1f(u.flash, e.flash || 0);
      gl.uniform1f(u.zoom, e.zoom || 1);
      gl.uniform1f(u.hurt, e.hurt || 0);
    });
  }

  // web/src/core.js
  var clamp = (a, l, h3) => a < l ? l : a > h3 ? h3 : a;
  var lerp = (a, b, t) => a + (b - a) * t;
  var sgn = (x) => x < 0 ? -1 : 1;
  var rnd = (a = 1, b) => b === void 0 ? Math.random() * a : a + Math.random() * (b - a);
  var ri = (a, b) => Math.floor(rnd(a, b + 1));
  var pick = (a) => a[Math.floor(Math.random() * a.length)];
  var damp = (a, b, k, dt) => b + (a - b) * Math.exp(-k * dt);
  var dist = (a, b, c, d) => Math.hypot(a - c, b - d);
  var TAU = 6.2831853;
  var hex = (h3, a = 1) => {
    const v = parseInt(h3.slice(1), 16);
    return rgb((v >> 16) / 255, (v >> 8 & 255) / 255, (v & 255) / 255, a);
  };
  var EMA = (a) => rgb(0, 1, 0, a);
  var AL = (a) => rgb(0, 0, 0, a);
  var S = { v: null, o: { sfx: 0.8, bgm: 0.6, shake: 1, vib: 1, btn: 1, num: 1, op: 0.75, fps: 0, q: 2, pre: "\uC190\uB9DB", pos: null, flick: 1, hk: 0 } };
  function saveOpt() {
    try {
      localStorage.setItem("wc_opt", JSON.stringify(S.o));
    } catch (e) {
    }
  }
  function save() {
    try {
      localStorage.setItem("wc_sv2", JSON.stringify(S.v));
    } catch (e) {
    }
  }
  function loadSave() {
    try {
      Object.assign(S.o, JSON.parse(localStorage.getItem("wc_opt") || "{}"));
      if (!S.o.sw) {
        S.o.sw = 1;
        const q = S.o.pos;
        if (q && (q.jump || q.dash)) {
          const k = S.o.btn || 1, j = q.jump || [98 * k, 100 * k, 27], d = q.dash || [112 * k, 40 * k, 28];
          q.jump = d;
          q.dash = j;
        }
        if (S.o.pre === "\uC775\uC219") S.o.pre = "\uBC18\uB300";
      }
      S.v = JSON.parse(localStorage.getItem("wc_sv2") || "null");
      if (S.v && S.v.mv !== 3) {
        S.v.mv = 3;
        S.v.cp = null;
        for (const k in S.v.fl) if (/ar\d+$/.test(k) || k.startsWith("g_")) delete S.v.fl[k];
      }
    } catch (e) {
      S.v = null;
    }
  }
  var vib = (ms) => {
    if (S.o.vib) try {
      window.HT ? HT.vib(ms) : navigator.vibrate && navigator.vibrate(ms);
    } catch (e) {
    }
  };
  var A = {
    c: null,
    b: {},
    cur: null,
    last: {},
    init() {
      if (A.c) return;
      const C5 = window.AudioContext || window.webkitAudioContext;
      A.c = new C5({ latencyHint: "interactive" });
      A.m = A.c.createDynamicsCompressor();
      A.m.threshold.value = -10;
      A.m.ratio.value = 5;
      A.m.connect(A.c.destination);
      A.s = A.c.createGain();
      A.s.connect(A.m);
      A.g = A.c.createGain();
      A.g.connect(A.m);
      A.lp = A.c.createBiquadFilter();
      A.lp.type = "lowpass";
      A.lp.frequency.value = 2e4;
      A.lp.connect(A.g);
      A.vol();
    },
    vol() {
      if (A.c) {
        A.s.gain.value = S.o.sfx;
        A.g.gain.value = S.o.bgm * 0.8;
      }
    },
    async load(n2, u) {
      try {
        const r3 = await fetch(u);
        A.b[n2] = await A.dec(await r3.arrayBuffer());
      } catch (e) {
      }
    },
    dec(b) {
      A.off ?? (A.off = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, 2, 44100));
      return A.off.decodeAudioData(b);
    },
    play(n2, v = 1, p = 1, pan = 0) {
      const b = A.b["s_" + n2];
      if (!A.c || !b || !S.o.sfx) return;
      const t = A.c.currentTime;
      if (t - (A.last[n2] || 0) < 0.028) return;
      A.last[n2] = t;
      const s = A.c.createBufferSource();
      s.buffer = b;
      s.playbackRate.value = p * (1 + rnd(-0.05, 0.05));
      const g2 = A.c.createGain();
      g2.gain.value = v;
      if (pan && A.c.createStereoPanner) {
        const q = A.c.createStereoPanner();
        q.pan.value = clamp(pan, -0.8, 0.8);
        s.connect(g2).connect(q).connect(A.s);
      } else s.connect(g2).connect(A.s);
      s.start();
    },
    bgm(n2, f2 = 1.2) {
      if (A.want === n2 && A.cur) return;
      A.want = n2;
      if (!A.c) return;
      const t = A.c.currentTime;
      if (A.cur) {
        const o = A.cur;
        o.g.gain.cancelScheduledValues(t);
        o.g.gain.setValueAtTime(o.g.gain.value, t);
        o.g.gain.linearRampToValueAtTime(0, t + f2);
        o.s.stop(t + f2 + 0.1);
        A.cur = null;
      }
      if (!n2) return;
      const b = A.b["m_" + n2];
      if (!b) {
        A.load("m_" + n2, "assets/bgm_" + n2 + ".ogg").then(() => {
          if (A.want === n2 && !A.cur && A.b["m_" + n2]) {
            A.want = null;
            A.bgm(n2, f2);
          }
        });
        return;
      }
      const s = A.c.createBufferSource();
      s.buffer = b;
      s.loop = true;
      const g2 = A.c.createGain();
      g2.gain.setValueAtTime(0, t);
      g2.gain.linearRampToValueAtTime(1, t + f2 * 0.6);
      s.connect(g2).connect(A.lp);
      s.start();
      A.cur = { s, g: g2, n: n2 };
    },
    /** 긴장할수록 곡이 조금 빨라진다 */
    rate(r3) {
      const c = A.cur;
      if (c && A.c && c.r !== r3) {
        c.r = r3;
        c.s.playbackRate.setTargetAtTime(r3, A.c.currentTime, 0.5);
      }
    },
    muffle(on5) {
      if (A.c) A.lp.frequency.setTargetAtTime(on5 ? 520 : 2e4, A.c.currentTime, 0.08);
    }
  };
  var sfx = (n2, v, p, x) => A.play(n2, v, p, x);
  var FT = { s: ["12px G11", 12], b: ["12px G11b", 12], m: ["10px G9", 10], t: ["8px G7", 8], l: ["15px G14", 15], x: ["24px G11b", 24] };
  var gc;
  var gx;
  var gX = 0;
  var gY = 0;
  var gH = 0;
  var GL = /* @__PURE__ */ new Map();
  var GS = 1024;
  function initText() {
    gc = document.createElement("canvas");
    gc.width = gc.height = 32;
    gx = gc.getContext("2d", { willReadFrequently: true });
    blank("font", GS, GS);
  }
  function glyph(ch2, f2) {
    const k = f2 + ch2;
    let g2 = GL.get(k);
    if (g2) return g2;
    const [ft2, h3] = FT[f2];
    gx.font = ft2;
    const w = Math.max(1, Math.ceil(gx.measureText(ch2).width)), W2 = Math.min(32, w + 2), H3 = Math.min(32, h3 + 4);
    gx.clearRect(0, 0, 32, 32);
    gx.fillStyle = "#fff";
    gx.textBaseline = "alphabetic";
    gx.fillText(ch2, 0, h3);
    const d = gx.getImageData(0, 0, W2, H3);
    for (let i = 3; i < d.data.length; i += 4) {
      d.data[i] = d.data[i] > 110 ? 255 : 0;
      d.data[i - 1] = d.data[i - 2] = d.data[i - 3] = 255;
    }
    if (gX + W2 > GS) {
      gX = 0;
      gY += gH;
      gH = 0;
    }
    if (gY + H3 > GS) {
      GL.clear();
      gX = gY = gH = 0;
    }
    upSub(tex.font, gX, gY, d);
    g2 = { x: gX, y: gY, w: W2, h: H3, a: w };
    gX += W2;
    gH = Math.max(gH, H3);
    GL.set(k, g2);
    return g2;
  }
  function tw(s, f2 = "s") {
    let w = 0;
    for (const c of s) w += glyph(c, f2).a;
    return w;
  }
  function text(s, x, y, c = WHITE, f2 = "s", al = 0, o = null, a = 1) {
    s = String(s);
    if (al) x -= al === 1 ? tw(s, f2) / 2 : tw(s, f2);
    x = Math.round(x);
    y = Math.round(y);
    const m2 = AL(a);
    for (const ch2 of s) {
      const g2 = glyph(ch2, f2);
      if (ch2 !== " ") {
        if (o !== null) {
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) blit("font", x + dx, y + dy, g2.w, g2.h, g2.x, g2.y, g2.w, g2.h, 0, o, m2);
        }
        blit("font", x, y, g2.w, g2.h, g2.x, g2.y, g2.w, g2.h, 0, c, m2);
      }
      x += g2.a;
    }
    return x;
  }
  function wrap(s, w, f2 = "s") {
    const o = [];
    for (const p of s.split("\n")) {
      let l = "";
      for (const t of p.split(/(?<= )/)) {
        if (tw(l + t, f2) > w && l) {
          o.push(l.trimEnd());
          l = "";
        }
        l += t;
        while (tw(l, f2) > w) {
          let i = l.length - 1;
          while (tw(l.slice(0, i), f2) > w) i--;
          o.push(l.slice(0, i));
          l = l.slice(i);
        }
      }
      o.push(l);
    }
    return o;
  }
  var D = { at: {}, pt: {}, lv: {} };
  function spr(a, n2, i, x, y, fl = 0, c = WHITE, m2 = M0) {
    const f2 = D.at[a][n2];
    if (!f2) return;
    const q = f2[clamp(i | 0, 0, f2.length - 1)], X6 = Math.round(x) - (fl ? q[2] - q[4] : q[4]), Y6 = Math.round(y) - q[5];
    if (X6 > VW || Y6 > VH || X6 + q[2] < 0 || Y6 + q[3] < 0) return;
    const mm = fl ? (m2 | 16711680) >>> 0 : m2;
    blit(a, X6, Y6, q[2], q[3], q[0], q[1], q[2], q[3], fl, c, mm);
  }
  function sprR(a, n2, i, x, y, r3, s = 1, c = WHITE, m2 = M0) {
    const q = D.at[a][n2][i | 0], C5 = Math.cos(r3) * s, S_2 = Math.sin(r3) * s, x0 = -q[4], y0 = -q[5], x1 = x0 + q[2], y1 = y0 + q[3], f2 = (u, v) => [x + u * C5 - v * S_2, y + u * S_2 + v * C5], a0 = f2(x0, y0), b = f2(x1, y0), d = f2(x1, y1), e = f2(x0, y1);
    quad4(a, a0[0], a0[1], b[0], b[1], d[0], d[1], e[0], e[1], q[0], q[1], q[0] + q[2], q[1] + q[3], c, m2);
  }
  var nf = (a, n2) => D.at[a][n2]?.length || 1;
  var LP = { mob_gull_dive: 3, mob_seah_charge: 3, b1_stun: 3, b1_roar: 5, b2_sig1: 6, b2_sig2: 6, b2_sig3: 6, b2_sig4: 6, b4_guard: 3, b4_stun: 3, b4_kneel: 3, b5_wide: 4 };
  function frAt(a, n2, at2, ad, loop2) {
    const c = nf(a, n2), L = LP[a + "_" + n2];
    if (L && loop2) {
      const f2 = ad / (c - L), q = Math.min(f2, 0.036);
      const i2 = Math.floor(at2 / q);
      return i2 < L ? i2 : L + Math.floor((at2 - L * q) / f2) % (c - L);
    }
    const i = Math.floor(at2 / ad * c);
    return loop2 ? (i % c + c) % c : Math.min(c - 1, Math.max(0, i));
  }
  var turnF = (k, face) => k > 0.75 ? [0, -face] : k > 0.5 ? [1, -face] : k > 0.25 ? [1, face] : [0, face];
  var I = { x: 0, y: 0, h: {}, p: {}, r: {}, t: {}, touch: false, st: null, btn: [], taps: [], any: false };
  var K = { ArrowLeft: "L", KeyA: "L", ArrowRight: "R", KeyD: "R", ArrowUp: "U", KeyW: "U", ArrowDown: "D", KeyS: "D", KeyJ: "atk", KeyZ: "atk", KeyK: "jump", Space: "jump", KeyX: "jump", KeyL: "dash", KeyC: "dash", ShiftLeft: "dash", KeyI: "hook", KeyV: "hook", KeyU: "s1", KeyQ: "s1", KeyO: "s2", KeyE: "s2", KeyH: "heal", KeyR: "heal", Escape: "pause", Enter: "ok", KeyF: "use" };
  var kd = {};
  var pd = {};
  var src = {};
  function set(b, s, on5) {
    (src[b] ?? (src[b] = {}))[s] = on5;
    const v = Object.values(src[b]).some(Boolean);
    if (v && !I.h[b]) {
      I.p[b] = 1;
      I.any = true;
    }
    if (!v && I.h[b]) I.r[b] = 1;
    I.h[b] = v;
  }
  var POS = {
    \uC190\uB9DB: { atk: [46, 48, 31], jump: [112, 40, 28], dash: [98, 100, 27], hook: [40, 117, 23], s1: [158, 84, 18], s2: [150, 126, 17], heal: [172, 34, 14] },
    \uBC18\uB300: { atk: [46, 48, 31], dash: [112, 40, 28], jump: [98, 100, 27], hook: [40, 117, 23], s1: [158, 84, 18], s2: [150, 126, 17], heal: [172, 34, 14] },
    \uB113\uAC8C: { atk: [48, 52, 33], jump: [124, 44, 31], dash: [106, 112, 30], hook: [38, 130, 24], s1: [176, 96, 19], s2: [166, 144, 18], heal: [192, 36, 15] }
  };
  function layout() {
    const w = VW, h3 = VH, k = S.o.btn, P = { ...POS[S.o.pre] || POS.\uC190\uB9DB, ...S.o.pos || {} };
    I.btn = Object.entries(P).map(([n2, [x, y, s]]) => ({ n: n2, x: w - x * (S.o.pos?.[n2] ? 1 : k), y: h3 - y * (S.o.pos?.[n2] ? 1 : k), r: s * k }));
    I.btn.push({ n: "pause", x: w - 24, y: 19, r: 13 });
  }
  var toV = (e) => {
    const r3 = cv.getBoundingClientRect();
    return [(e.clientX - r3.left) / r3.width * VW, (e.clientY - r3.top) / r3.height * VH];
  };
  function initInput(play) {
    addEventListener("keydown", (e) => {
      if (e.repeat) return;
      const b = K[e.code];
      if (b) {
        kd[b] = 1;
        set(b, "k", true);
        e.preventDefault();
      }
      I.touch = false;
      A.init();
      A.c && A.c.resume();
    });
    addEventListener("keyup", (e) => {
      const b = K[e.code];
      if (b) {
        kd[b] = 0;
        set(b, "k", false);
      }
    });
    const c = cv, o = { passive: false };
    const near2 = (x, y, only) => {
      if (!only && x > VW - 58 && y < 46) return I.btn.find((q) => q.n === "pause");
      let b = null, d = 1e9;
      for (const q of I.btn) {
        const e = Math.hypot(x - q.x, y - q.y) / q.r;
        if (e < d && e < 1.5 && (!only || only.includes(q.n))) {
          d = e;
          b = q;
        }
      }
      return b;
    };
    c.addEventListener("touchstart", (e) => {
      e.preventDefault();
      I.touch = true;
      A.init();
      A.c && A.c.resume();
      for (const t of e.changedTouches) {
        const [x, y] = toV(t);
        if (!play()) {
          I.taps.push([x, y]);
          I.t[t.identifier] = { x0: x, y0: y, x, y, ui: 1 };
          continue;
        }
        const b = near2(x, y);
        if (b) {
          I.t[t.identifier] = { b: b.n };
          set(b.n, "t" + t.identifier, true);
        } else if (x < VW * 0.5) {
          I.t[t.identifier] = { st: 1, x0: x, y0: y, t0: performance.now(), mv: 0 };
          I.st = { id: t.identifier, cx: clamp(x, 34, VW * 0.4), cy: clamp(y, 60, VH - 34), x, y };
        } else I.taps.push([x, y]);
      }
    }, o);
    c.addEventListener("touchmove", (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) {
        const q = I.t[t.identifier];
        if (!q) continue;
        const [x, y] = toV(t);
        if (q.st && I.st) {
          if (Math.hypot(x - q.x0, y - q.y0) > 9) q.mv = 1;
          I.st.x = x;
          I.st.y = y;
          const dx = x - I.st.cx, dy = y - I.st.cy, l = Math.hypot(dx, dy);
          if (l > 30) {
            I.st.cx = x - dx / l * 30;
            I.st.cy = y - dy / l * 30;
          }
        } else if (q.b) {
          const b = near2(x, y, ["atk", "jump", "dash", "hook"]);
          if (b && b.n !== q.b && ["atk", "jump", "dash", "hook"].includes(q.b) && Math.hypot(x - b.x, y - b.y) < b.r) {
            set(q.b, "t" + t.identifier, false);
            q.b = b.n;
            set(b.n, "t" + t.identifier, true);
          }
        } else if (q.ui) {
          I.drag = (I.drag || 0) + (y - q.y);
          q.x = x;
          q.y = y;
        }
      }
    }, o);
    const end = (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) {
        const q = I.t[t.identifier];
        if (!q) continue;
        if (q.b) set(q.b, "t" + t.identifier, false);
        if (q.st) {
          I.st = null;
          if (!q.mv && performance.now() - q.t0 < 280) I.taps.push([q.x0, q.y0]);
        }
        delete I.t[t.identifier];
      }
    };
    c.addEventListener("touchend", end, o);
    c.addEventListener("touchcancel", end, o);
    c.addEventListener("mousedown", (e) => {
      if (I.touch) return;
      A.init();
      A.c && A.c.resume();
      I.taps.push(toV(e));
    });
    addEventListener("blur", () => {
      for (const b in src) for (const s in src[b]) set(b, s, false);
      I.st = null;
      I.t = {};
    });
  }
  function pollInput() {
    let x = (kd.R ? 1 : 0) - (kd.L ? 1 : 0), y = (kd.D ? 1 : 0) - (kd.U ? 1 : 0);
    if (I.st) {
      const dx = I.st.x - I.st.cx, dy = I.st.y - I.st.cy, l = Math.hypot(dx, dy);
      if (l > 6) {
        const a = Math.atan2(dy, dx);
        const cx = Math.cos(a), cy = Math.sin(a);
        x = Math.abs(cx) > (I.x ? 0.3 : 0.38) ? Math.sign(cx) : 0;
        y = Math.abs(cy) > (I.y ? 0.56 : 0.7) && l > 11 ? Math.sign(cy) : 0;
        I.ax = cx;
        I.ay = cy;
      }
    }
    const g2 = navigator.getGamepads && [...navigator.getGamepads()].find((q) => q);
    if (g2) {
      if (Math.abs(g2.axes[0]) > 0.35) x = Math.sign(g2.axes[0]);
      if (Math.abs(g2.axes[1]) > 0.5) y = Math.sign(g2.axes[1]);
      [[0, "jump"], [2, "atk"], [1, "dash"], [3, "heal"], [5, "hook"], [7, "hook"], [4, "s1"], [6, "s2"], [9, "pause"]].forEach(([i, b]) => {
        const v = !!g2.buttons[i]?.pressed;
        if (v !== !!pd[i]) {
          pd[i] = v;
          set(b, "g" + i, v);
        }
      });
      if (g2.buttons[14]?.pressed) x = -1;
      if (g2.buttons[15]?.pressed) x = 1;
      if (g2.buttons[12]?.pressed) y = -1;
      if (g2.buttons[13]?.pressed) y = 1;
    }
    if (I.bot) {
      x = I.bot.x || 0;
      y = I.bot.y || 0;
    } else if (S.o.flick && x && !I.x) {
      const t = performance.now();
      if (I.fk === x && t - I.fkT < 270) {
        I.p.dash = 1;
        I.any = true;
        I.fk = 0;
      } else {
        I.fk = x;
        I.fkT = t;
      }
    }
    I.x = x;
    I.y = y;
  }
  var botPress = (b, on5) => set(b, "bot", on5);
  function endInput() {
    for (const k in I.p) I.p[k] = 0;
    for (const k in I.r) I.r[k] = 0;
    I.taps.length = 0;
    I.drag = 0;
    I.any = false;
  }

  // web/src/themes.js
  var TH = {
    "1a": { st: [[0, "#1c8494"], [0.12, "#48b4ac"], [0.28, "#a0dcb8"], [0.46, "#ecf0b8"], [0.66, "#ffe08c"], [0.86, "#f8bc6c"], [1, "#d89458"]], amb: [1, 0.97, 0.95], sea: 1, moon: [0.74, 0.19, 13], air: "petal", lit: 0.35, line: "#6af0e4", step: "grass", bgm: "ch1" },
    "1b": { st: [[0, "#1c3c68"], [0.14, "#4a4c86"], [0.34, "#9a5a88"], [0.55, "#e8787a"], [0.75, "#ffb478"], [1, "#ffd890"]], amb: [0.92, 0.82, 0.86], sea: 1, moon: [0.34, 0.17, 15], air: "ember", lit: 0.6, line: "#8af4ea", step: "metal", bgm: "ch1" },
    "2a": { st: [[0, "#123a5c"], [0.15, "#1c3468"], [0.4, "#30296a"], [0.7, "#54307a"], [1, "#7c3c80"]], amb: [0.78, 0.74, 0.96], sea: 1.2, moon: [0.62, 0.2, 17], air: "steam", lit: 0.9, line: "#9afff0", step: "stone", bgm: "ch2", fog: [0.45, 0.25, 0.6, 0.35] },
    "2b": { st: [[0, "#8ab8c8"], [1, "#5c90a8"]], amb: [0.9, 1, 1.04], sea: 0, air: "snow", lit: 0.5, line: "#ffffff", step: "snow", bgm: "ch2", fog: [0.86, 0.95, 0.98, 0.5] },
    "3a": { st: [[0, "#20405c"], [0.2, "#38506c"], [0.5, "#66768c"], [0.8, "#94a0a4"], [1, "#a8aca4"]], amb: [0.86, 0.9, 1], sea: 1.3, air: "none", lit: 0.8, line: "#c8fff8", step: "metal", bgm: "ch3", rain: 1, fog: [0.55, 0.62, 0.7, 0.4] },
    "3b": { st: [[0, "#3c9cb0"], [0.16, "#7cc4bc"], [0.36, "#fbe4b4"], [0.6, "#ffc890"], [1, "#f8a088"]], amb: [1.02, 0.97, 0.92], sea: 1.5, moon: [0.24, 0.2, 20], air: "feather", lit: 0.35, line: "#ffffff", step: "wood", bgm: "ch3" },
    "4a": { st: [[0, "#a8f0dc"], [0.12, "#74d8cc"], [0.4, "#44b4b8"], [0.8, "#2890a0"], [1, "#1c7488"]], amb: [0.88, 1, 1], sea: 0, air: "bubble", lit: 0.5, line: "#ffffff", step: "grass", bgm: "ch4", water: 1, caus: 0.75 },
    "4b": { st: [[0, "#184a70"], [0.25, "#103458"], [0.6, "#0a2040"], [1, "#06122a"]], amb: [0.36, 0.42, 0.62], sea: 0, air: "plank", lit: 1, line: "#b0fff4", step: "stone", bgm: "ch4", water: 1, caus: 0.35, dark: 1 },
    "5a": { st: [[0, "#04050e"], [0.3, "#0a0c1e"], [0.5, "#1c1a38"], [0.57, "#4c4060"], [1, "#d8ccd0"]], amb: [0.94, 0.92, 0.98], sea: 0, moon: [0.62, 0.36, 46, 1], stars: 1, air: "mote", lit: 0.7, line: "#ff9a6a", step: "snow", bgm: "ch5" },
    "5b": { st: [[0, "#24060f"], [1, "#3a0c1a"]], amb: [0.92, 0.8, 0.76], sea: 0, air: "gold", lit: 0.8, line: "#ffe0a0", step: "wood", bgm: "ch5", fog: [0.3, 0.08, 0.1, 0.4] }
  };
  var vr = (k, o) => ({ ...TH[k], ...o });
  TH["1c"] = vr("1a", { bgm: "night", st: [[0, "#0c2848"], [0.12, "#143860"], [0.3, "#28406e"], [0.5, "#3c5c80"], [0.7, "#5c7c8c"], [1, "#94a48c"]], amb: [0.5, 0.54, 0.86], sea: 1.1, moon: [0.7, 0.24, 24], stars: 0, air: "ember", lit: 1, line: "#8af4ff" });
  TH["2c"] = vr("2a", { st: [[0, "#1c6a7c"], [0.3, "#18486c"], [0.6, "#20305c"], [1, "#2c2454"]], amb: [0.56, 0.82, 0.98], sea: 0, moon: null, air: "bubble", water: 1, caus: 0.6, fog: [0.1, 0.4, 0.5, 0.4], lit: 1 });
  TH["3c"] = vr("3b", { bgm: "night", st: [[0, "#0a1838"], [0.2, "#142450"], [0.45, "#303468"], [0.7, "#6a4c80"], [1, "#b0687c"]], amb: [0.56, 0.56, 0.9], sea: 1.2, moon: [0.3, 0.2, 26], stars: 1, air: "plank", lit: 1, line: "#fff4c0" });
  TH["4c"] = vr("4a", { st: [[0, "#ffd8b0"], [0.15, "#f8a898"], [0.4, "#b87898"], [0.75, "#6c588c"], [1, "#443c70"]], amb: [1, 0.78, 0.9], air: "bubble", water: 1, caus: 0.7, lit: 0.6 });
  TH["5c"] = vr("5a", { st: [[0, "#14040c"], [0.25, "#380a18"], [0.48, "#7c1c24"], [0.57, "#c84a3c"], [1, "#f0a888"]], amb: [1, 0.74, 0.72], moon: [0.6, 0.3, 64, 1], stars: 0, lit: 0.9, line: "#fff0d0" });
  TH["1d"] = vr("1b", { bgm: "night", st: [[0, "#16305c"], [0.14, "#304a80"], [0.34, "#6c5890"], [0.55, "#b8708c"], [0.75, "#f0a07c"], [1, "#ffcf98"]], amb: [0.8, 0.76, 0.92], moon: [0.56, 0.2, 16], lit: 0.7 });
  TH["2d"] = vr("2a", { st: [[0, "#0c2c4c"], [0.2, "#1c2c60"], [0.45, "#40286c"], [0.75, "#7c3478"], [1, "#b0486c"]], amb: [0.72, 0.7, 0.98], moon: [0.3, 0.24, 20], air: "gold", lit: 1 });
  TH["3d"] = vr("3a", { st: [[0, "#2c7c98"], [0.18, "#68acb4"], [0.4, "#dcd8b4"], [0.62, "#ffc890"], [1, "#f49a78"]], amb: [1, 0.94, 0.92], sea: 1.3, moon: [0.8, 0.2, 15], air: "feather", rain: 0, fog: [1, 0.82, 0.66, 0.35], lit: 0.5 });
  TH["4d"] = vr("4a", { bgm: "fair", st: [[0, "#fff4c8"], [0.14, "#c8ecc0"], [0.4, "#6cc4b8"], [0.8, "#3c98a4"], [1, "#2c7c8c"]], amb: [1, 1, 0.94], lit: 0.5 });
  TH["5d"] = vr("5a", { st: [[0, "#020308"], [0.3, "#080a1c"], [0.5, "#14183c"], [0.57, "#2c3868"], [1, "#8894b8"]], amb: [0.62, 0.66, 0.92], moon: [0.36, 0.34, 56, 1], air: "mote", lit: 1, line: "#c0f0ff" });
  var N2 = (k, b, st, o) => {
    TH[k] = vr(b, { st: st.map((c, i) => [i / (st.length - 1), c]), ...o });
  };
  N2("0a", "1a", ["#2c8cc4", "#6cbcd8", "#a8dce0", "#e4f4d8", "#fff4c8", "#ffe4a8"], { sea: 0, moon: [0.8, 0.16, 11], amb: [1.04, 1, 0.96], bgm: "fair" });
  N2("1e", "1b", ["#1c7c8c", "#4cb0ac", "#b0dcb4", "#f4e8b0", "#f8cc88", "#d8a468"], { moon: [0.2, 0.16, 13], amb: [1, 0.95, 0.9], air: "petal", bgm: "ch1" });
  N2("1f", "1b", ["#2c4c78", "#5c6c98", "#a47c98", "#e89880", "#ffc488", "#ffdca0"], { moon: [0.6, 0.18, 15], amb: [0.94, 0.86, 0.88] });
  N2("1g", "1b", ["#1c2c44", "#2c4458", "#44606c", "#647c78", "#88947c"], { sea: 0, moon: null, air: "mote", lit: 0.8, amb: [0.62, 0.68, 0.74], fog: [0.3, 0.4, 0.42, 0.4], bgm: "night" });
  N2("1h", "1b", ["#0c1a38", "#1c2c58", "#383c70", "#6c5480", "#b07884"], { moon: [0.5, 0.16, 26], stars: 0, amb: [0.58, 0.58, 0.84], lit: 1, bgm: "night", line: "#8af4ff" });
  N2("i1", "4a", ["#c8fff0", "#84dcd4", "#4cb4c4", "#2c80a4", "#1c5484"], { bgm: "boss4", amb: [0.9, 1, 1.04] });
  N2("2e", "2a", ["#0c2c44", "#1c3458", "#443064", "#883c68", "#d86058"], { moon: [0.24, 0.2, 18], amb: [0.86, 0.74, 0.86] });
  N2("2f", "2c", ["#0c2030", "#102c40", "#143850", "#184860"], { water: 0, sea: 0, amb: [0.34, 0.44, 0.56], dark: 1, air: "mote", caus: 0, bgm: "night" });
  N2("2g", "5b", ["#2c1c34", "#4c2c44", "#7c4858", "#b87468"], { air: "mote", amb: [1, 0.84, 0.8], fog: [0.5, 0.28, 0.34, 0.35], step: "wood", bgm: "hide", line: "#ffe0b0" });
  N2("2h", "2a", ["#1c0c2c", "#3c1440", "#6c1c4c", "#a82c50", "#e85c58"], { sea: 0, moon: null, air: "gold", amb: [1, 0.72, 0.8], lit: 1 });
  N2("i2", "5b", ["#0c0c1c", "#141428", "#1c2038", "#2c3450"], { air: "mote", amb: [0.52, 0.54, 0.78], fog: [0.1, 0.1, 0.2, 0.4], step: "wood", bgm: "doll", line: "#ff9a8a" });
  N2("3e", "3a", ["#1c3048", "#344860", "#54687c", "#788890", "#949c98"], { bgm: "night" });
  N2("3f", "3b", ["#2c84b4", "#68b4cc", "#b4dcd4", "#f4f0cc", "#ffdcac"], { bgm: "wind", moon: [0.7, 0.2, 16] });
  N2("3g", "3b", ["#0c1634", "#182450", "#343c70", "#5c5488", "#90708c"], { stars: 1, moon: [0.3, 0.22, 30], air: "ember", amb: [0.5, 0.54, 0.86], lit: 1, bgm: "lull", line: "#fff4c0" });
  N2("3h", "3a", ["#241830", "#4c2840", "#843c48", "#c86850", "#f4a468"], { rain: 0, sea: 1.3, amb: [0.98, 0.8, 0.78], moon: [0.8, 0.18, 18], fog: [0.6, 0.3, 0.28, 0.35], bgm: "boss3" });
  N2("i3", "4a", ["#5c98a8", "#3c7c94", "#2c6080", "#1c4468"], { amb: [0.66, 0.8, 0.94], bgm: "night", caus: 0.4 });
  N2("4e", "4a", ["#fffbe0", "#c0f0d8", "#74d4c8", "#3ca4b0", "#24788c"], { amb: [1, 1.02, 0.96], bgm: "fair" });
  N2("4f", "4a", ["#a4dcf0", "#68b4d8", "#3c84b4", "#245c8c", "#183c64"], { amb: [0.8, 0.92, 1.08] });
  N2("4g", "4b", ["#143c5c", "#0e2c4c", "#0a2040", "#081830"], { dark: 0, amb: [0.52, 0.62, 0.8], bgm: "lull" });
  N2("4h", "4a", ["#f0c4a0", "#c89098", "#8c6c90", "#544c78", "#343460"], { amb: [0.92, 0.8, 0.92], bgm: "ch4" });
  N2("i4", "5a", ["#1c3c5c", "#4c6480", "#a48890", "#f0b088", "#ffdca0"], { sea: 0, moon: [0.72, 0.3, 15], stars: 0, amb: [1, 0.88, 0.82], bgm: "night", line: "#e8e0d0", air: "feather" });
  N2("5e", "5a", ["#04060e", "#0a1020", "#141c34", "#2c3c60", "#a4b0c4"], { moon: [0.5, 0.32, 54, 1], bgm: "night" });
  N2("5f", "5b", ["#1c0c1c", "#2c1028", "#441830", "#5c2438"], { amb: [0.84, 0.74, 0.8] });
  N2("5g", "5b", ["#2c0408", "#4c0810", "#7c1418", "#a82420"], { amb: [1, 0.7, 0.66], bgm: "boss5" });
  N2("5h", "5a", ["#02030a", "#080a18", "#10142c", "#24304c", "#7c88a4"], { moon: [0.66, 0.3, 60, 1], bgm: "lull", amb: [0.7, 0.72, 0.92] });
  N2("1j", "1b", ["#3c6ca8", "#7098bc", "#b0b8bc", "#e8d0b0", "#ffdca8"], { moon: [0.3, 0.18, 14], amb: [1, 0.96, 0.92], bgm: "ch1" });
  N2("1i", "1a", ["#e87858", "#f4a070", "#ffc888", "#ffe4a8", "#fff0c8"], { moon: [0.8, 0.2, 13], amb: [1.04, 0.92, 0.84], bgm: "fair" });
  N2("2i", "2a", ["#060c1c", "#0c1830", "#182448", "#283058"], { moon: [0.5, 0.18, 24], amb: [0.46, 0.5, 0.78], lit: 1, bgm: "hide" });
  N2("2j", "2b", ["#c8e8f0", "#88b8d0", "#6090b4"], { air: "snow" });
  N2("3i", "3b", ["#4ca4d4", "#8cc8dc", "#d4ecdc", "#fff4d0", "#ffe0b8"], { moon: [0.2, 0.2, 15], bgm: "wind" });
  N2("3j", "3a", ["#101828", "#1c2840", "#303c58", "#4c5870", "#6c7484"], { amb: [0.66, 0.7, 0.9], bgm: "ch3" });
  N2("4i", "4a", ["#e8fff0", "#a4ecd0", "#5cc8bc", "#309cac"], { bgm: "fair", amb: [1, 1.02, 0.98] });
  N2("4j", "4b", ["#0c3448", "#0a2438", "#061828", "#040e1c"], { amb: [0.32, 0.44, 0.56] });
  N2("5i", "5a", ["#080818", "#101430", "#20244c", "#3c3c68", "#b8b4c8"], { moon: [0.5, 0.28, 58, 1], bgm: "hide", amb: [0.74, 0.74, 0.96] });
  N2("5j", "5b", ["#0c1424", "#142038", "#20304c", "#34486c"], { amb: [0.74, 0.82, 1], line: "#a8f0ff" });
  N2("1k", "1b", ["#14283c", "#28485c", "#4c6c70", "#a08c70", "#e0a868"], { amb: [0.86, 0.82, 0.8], bgm: "boat" });
  N2("1l", "1a", ["#080e24", "#101c3c", "#1c3458", "#3c5c78", "#9cb4b8"], { moon: [0.72, 0.2, 22], stars: 1, amb: [0.62, 0.7, 0.94], bgm: "lull" });
  N2("2k", "2a", ["#0a1020", "#182434", "#3a3c40", "#7c5c3c"], { lit: 1, amb: [0.8, 0.76, 0.76], bgm: "boat" });
  N2("2l", "2a", ["#140410", "#2c0820", "#541034", "#8c2840"], { amb: [0.8, 0.58, 0.68], lit: 1, bgm: "ch2" });
  N2("3k", "3a", ["#0c1420", "#1c2c3c", "#3c5460", "#7c9090", "#c8c4a0"], { amb: [0.76, 0.82, 0.88], bgm: "ch3" });
  N2("3l", "3b", ["#e0785c", "#f0a078", "#f8c8a0", "#fce4c4", "#fff4dc"], { moon: [0.24, 0.22, 16], amb: [1.03, 0.9, 0.84], bgm: "wind" });
  N2("4k", "4a", ["#1c2c50", "#304870", "#5c6888", "#b08c84", "#f0b888"], { amb: [0.78, 0.78, 0.74], bgm: "lull" });
  N2("4l", "4a", ["#ffe8c8", "#f4c0a4", "#c08c9c", "#645c8c", "#2c3c68"], { amb: [0.98, 0.88, 0.92], bgm: "boat" });
  N2("5k", "5a", ["#100618", "#241030", "#482048", "#843c54", "#e49470"], { moon: [0.6, 0.34, 60, 1], amb: [0.88, 0.72, 0.84], bgm: "ch5" });
  N2("5l", "5b", ["#0c1018", "#182028", "#2c3438", "#544c40"], { amb: [0.82, 0.76, 0.7], bgm: "hide" });
  var LIT = { "1k": { at: [0.4, -30], c: "#ffd898", k: 0.7 }, "1l": { c: "#c0d8ff", k: 0.45, wet: 0.4 }, "2k": { at: [0.5, -30], c: "#ffcc88", k: 0.6, wet: 0.5 }, "2l": { at: [0.5, -40], c: "#ff9cb0", k: 0.7 }, "3k": { at: [0.6, -30], c: "#e8ecc8", k: 0.5, wet: 1 }, "3l": { c: "#ffe0b8", k: 0.7 }, "4k": { at: [0.5, -40], c: "#ffe0a0", k: 0.6 }, "4l": { at: [0.35, -40], c: "#ffe0c0", k: 0.8 }, "5k": { c: "#ffd0b8", k: 0.4, wet: 0.5 }, "5l": { at: [0.3, -30], c: "#ffe4b8", k: 0.55 }, "1j": { c: "#fff0c8", k: 0.6 }, "1i": { c: "#ffd8a0", k: 0.8 }, "2i": { c: "#a8c0ff", k: 0.4, wet: 0.8 }, "2j": { at: [0.6, -26], c: "#e4faff", k: 0.5, wet: 0.55 }, "3i": { c: "#fff8e0", k: 0.6 }, "3j": { at: [0.5, -30], c: "#a8b8e0", k: 0.35, wet: 1 }, "4i": { at: [0.4, -40], c: "#fffbe0", k: 0.8 }, "4j": { at: [0.5, -50], c: "#48a8d0", k: 0.7 }, "5i": { c: "#f0f0ff", k: 0.35, wet: 0.5 }, "5j": { at: [0.3, -30], c: "#a8d8ff", k: 0.5 }, "0a": { c: "#fff4d0", k: 0.5 }, "1e": { c: "#fff0c8", k: 0.7 }, "1f": { c: "#ffc8a0", k: 0.7 }, "1g": { at: [0.4, -30], c: "#c8f0e8", k: 0.75, wet: 0.4 }, "1h": { c: "#b8d8ff", k: 0.8 }, i1: { at: [0.5, -40], c: "#e0fff8", k: 0.8 }, "2e": { c: "#ffb8c0", k: 0.6, wet: 0.95 }, "2f": { at: [0.5, -50], c: "#58b8d8", k: 0.5, wet: 0.7 }, "2g": { at: [0.3, -30], c: "#ffd0a8", k: 0.6 }, "2h": { at: [0.5, -40], c: "#ff9ca8", k: 0.9, wet: 0.6 }, i2: { at: [0.5, -40], c: "#a8b8ff", k: 0.8 }, "3e": { at: [0.6, -30], c: "#c0d4ec", k: 0.4, wet: 1 }, "3f": { c: "#fff4d8", k: 0.5 }, "3g": { c: "#c8d0ff", k: 0.6 }, "3h": { c: "#ffb890", k: 0.7, wet: 0.5 }, i3: { at: [0.3, -40], c: "#c8f0ff", k: 0.6 }, "4e": { at: [0.7, -40], c: "#fffbe0", k: 0.75 }, "4f": { at: [0.5, -40], c: "#c8f0ff", k: 0.8 }, "4g": { at: [0.5, -50], c: "#78c8f0", k: 0.5 }, "4h": { at: [0.3, -36], c: "#ffd0b0", k: 0.6 }, i4: { c: "#ffd8b0", k: 0.5 }, "5e": { c: "#dce8ff", k: 0.25, wet: 0.6 }, "5f": { at: [0.6, -30], c: "#ff9c98", k: 0.4, wet: 0.3 }, "5g": { at: [0.5, -30], c: "#ff7060", k: 0.6, wet: 0.4 }, "5h": { c: "#e0e8ff", k: 0.2, wet: 0.4 }, "1a": { c: "#fff0c0", k: 0.62 }, "1b": { c: "#ffb890", k: 0.75, wet: 0.25 }, "1c": { c: "#b8d8ff", k: 0.9 }, "2a": { c: "#a8b8ff", k: 0.62, wet: 0.95 }, "2b": { at: [0.24, -26], c: "#e4faff", k: 0.36, wet: 0.55 }, "2c": { at: [0.62, -44], c: "#a0fff0", k: 0.62 }, "3a": { at: [0.7, -30], c: "#c8dcf0", k: 0.42, wet: 1 }, "3b": { c: "#fff0c8", k: 0.55 }, "3c": { c: "#c8c0ff", k: 0.55 }, "4a": { at: [0.66, -40], c: "#e0fff0", k: 0.66 }, "4b": { at: [0.4, -50], c: "#5cb8e8", k: 0.5 }, "4c": { at: [0.3, -36], c: "#ffd8b8", k: 0.6 }, "5a": { c: "#fff0d8", k: 0.14, wet: 0.4 }, "5b": { at: [0.78, -30], c: "#ffb070", k: 0.42, wet: 0.3 }, "5c": { c: "#ff9878", k: 0.34, wet: 0.5 }, "1d": { c: "#ffc8a8", k: 0.8, wet: 0.2 }, "2d": { c: "#c8b0ff", k: 0.7, wet: 0.9 }, "3d": { c: "#fff0d0", k: 0.6 }, "4d": { at: [0.5, -40], c: "#fffbe0", k: 0.7 }, "5d": { c: "#c8d8ff", k: 0.5, wet: 0.6 } };
  var h = (x) => {
    const v = parseInt(x.slice(1), 16);
    return [(v >> 16) / 255, (v >> 8 & 255) / 255, (v & 255) / 255];
  };
  for (const k in TH) {
    const a = new Float32Array(32);
    TH[k].st.forEach(([p, c], i) => a.set([...h(c), p], i * 4));
    TH[k].sta = a;
    const q = LIT[k] || { c: "#ffffff", k: 0 };
    TH[k].at = q.at;
    TH[k].sc = h(q.c);
    TH[k].rk = q.k;
    TH[k].wet = q.wet || 0;
  }

  // web/src/world.js
  var TS = 16;
  var W = { t: 0, mobs: [], ents: [], proj: [], fx: [], num: [], sol: [], lv: null, th: null, hs: 0, slow: 1, slowT: 0, cam: { x: 0, y: 0, tx: 0, ty: 0, sh: 0, sx: 0, sy: 0, z: 1, lock: null, dx: 0, dy: 0 }, P: null, B: null, flash: 0, ca: 0, shock: null, hurt: 0, fade: [0, 0, 0, 0], tok: 0, arena: null, dark: 0, stat: { kill: 0 }, cb: {} };
  var at = (x, y) => {
    const l = W.lv;
    if (x < 0 || x >= l.w) return 1;
    if (y < 0) return x <= 0 || x >= l.w - 1 ? 1 : 0;
    if (y >= l.h) return 0;
    return l.g[y * l.w + x];
  };
  var solid = (px2, py2) => at(Math.floor(px2 / TS), Math.floor(py2 / TS)) === 1;
  function boxHit(x0, y0, x1, y1) {
    for (let y = Math.floor(y0 / TS); y <= Math.floor((y1 - 0.01) / TS); y++) for (let x = Math.floor(x0 / TS); x <= Math.floor((x1 - 0.01) / TS); x++) if (at(x, y) === 1) return true;
    for (const s of W.sol) if (!s.ow && !s.off && x1 > s.x && x0 < s.x + s.w && y1 > s.y && y0 < s.y + s.h) return s;
    return false;
  }
  function moveX(b, dx, corner) {
    let s = Math.sign(dx), r3 = Math.abs(dx);
    while (r3 > 0) {
      const k = Math.min(r3, 4);
      const nx = b.x + s * k;
      const c = boxHit(nx - b.w, b.y - b.h, nx + b.w, b.y - 0.02);
      if (c) {
        for (let i = 0; i < k; i++) {
          const q = b.x + s;
          if (boxHit(q - b.w, b.y - b.h, q + b.w, b.y - 0.02)) {
            if (corner) {
              for (let u = 1; u <= corner; u++) if (!boxHit(q - b.w, b.y - b.h - u, q + b.w, b.y - u)) {
                b.y -= u;
                b.x = q;
                return 0;
              }
            }
            return s;
          }
          b.x = q;
        }
        return s;
      }
      b.x = nx;
      r3 -= k;
    }
    return 0;
  }
  function moveY(b, dy, drop2) {
    const s = Math.sign(dy);
    let r3 = Math.abs(dy);
    b.on = null;
    while (r3 > 0) {
      const k = Math.min(r3, 4);
      const ny = b.y + s * k;
      let c = boxHit(b.x - b.w, ny - b.h, b.x + b.w, ny);
      if (c) {
        for (let i = 0; i < 4; i++) {
          const q = b.y + s * 1;
          if (boxHit(b.x - b.w, q - b.h, b.x + b.w, q)) break;
          b.y = q;
        }
        if (s > 0) {
          b.y = Math.floor(b.y + 0.5);
          const z3 = boxHit(b.x - b.w, b.y - 1, b.x + b.w, b.y + 1.5);
          b.on = z3 && z3 !== true ? z3 : null;
        } else if (b.nudge) {
          for (const o of [2, 4, 6, 8]) for (const d of [-1, 1]) if (!boxHit(b.x + d * o - b.w, ny - b.h, b.x + d * o + b.w, ny)) {
            b.x += d * o;
            return 0;
          }
        }
        return s;
      }
      if (s > 0 && !drop2) {
        const ty = Math.floor(ny / TS);
        if (ty > Math.floor((b.y - 0.01) / TS) || b.y === ty * TS) {
          for (let x = Math.floor((b.x - b.w) / TS); x <= Math.floor((b.x + b.w - 0.01) / TS); x++) if (at(x, ty) === 2 && b.y <= ty * TS + 0.01) {
            b.y = ty * TS;
            b.ow = 1;
            return 1;
          }
        }
        for (const q of W.sol) if (q.ow && !q.off && b.x + b.w > q.x && b.x - b.w < q.x + q.w && b.y <= q.y + 3 && ny >= q.y - 0.01) {
          b.y = q.y;
          b.on = q;
          b.ow = 1;
          return 1;
        }
      }
      b.y = ny;
      r3 -= k;
    }
    b.ow = 0;
    return 0;
  }
  function ray2(x, y, ax, ay, m2) {
    for (let d = 0; d < m2; d += 3) {
      const X6 = x + ax * d, Y6 = y + ay * d;
      if (solid(X6, Y6)) {
        let q = d;
        while (q > d - 3 && solid(x + ax * q, y + ay * q)) q -= 0.5;
        const hx = x + ax * q, hy = y + ay * q;
        const ver = solid(hx, hy + ay * 3) && !solid(hx + ax * 3, hy);
        return { x: hx, y: hy, d: q, wall: !ver, sol: 1 };
      }
    }
    return null;
  }
  var ground = (x, y, m2 = 400) => {
    let ty = Math.floor(y / TS);
    for (let i = 0; i < m2 / TS; i++, ty++) {
      const c = at(Math.floor(x / TS), ty);
      if (c === 1 || c === 2 && i) return ty * TS;
    }
    return null;
  };
  var los = (x0, y0, x1, y1) => {
    const d = dist(x0, y0, x1, y1);
    const r3 = ray2(x0, y0, (x1 - x0) / d, (y1 - y0) / d, d);
    return !r3;
  };
  var N = 700;
  var px = new Float32Array(N);
  var py = new Float32Array(N);
  var vx = new Float32Array(N);
  var vy = new Float32Array(N);
  var pl = new Float32Array(N);
  var pm = new Float32Array(N);
  var pg2 = new Float32Array(N);
  var pz = new Float32Array(N);
  var pk2 = new Uint8Array(N);
  var pc = new Uint32Array(N);
  var pi = 0;
  function part(x, y, a, b, life, col2, k = 0, g2 = 0, z3 = 1) {
    const i = pi;
    pi = (pi + 1) % N;
    px[i] = x;
    py[i] = y;
    vx[i] = a;
    vy[i] = b;
    pl[i] = pm[i] = life;
    pc[i] = col2;
    pk2[i] = k;
    pg2[i] = g2;
    pz[i] = z3;
  }
  function burst(x, y, n2, sp, col2, { k = 0, g: g2 = 500, z: z3 = 2, life = 0.5, dir = null, spr: sd = TAU } = {}) {
    if (W.fxo) {
      const c = FXH.burst(x, y, n2, sp, { dir, spr: sd });
      if (c) {
        col2 = c;
        n2 = Math.ceil(n2 * 0.6);
      }
    }
    for (let i = 0; i < n2; i++) {
      const a = dir === null ? rnd(TAU) : dir + rnd(-sd / 2, sd / 2), s = sp * rnd(0.3, 1);
      part(x, y, Math.cos(a) * s, Math.sin(a) * s, life * rnd(0.5, 1.2), Array.isArray(col2) ? pick(col2) : col2, k, g2, Math.max(1, z3 * rnd(0.6, 1.2)));
    }
  }
  function stepParts(dt) {
    for (let i = 0; i < N; i++) {
      if (pl[i] <= 0) continue;
      pl[i] -= dt;
      vy[i] += pg2[i] * dt;
      const k = pk2[i];
      if (k === 1) {
        vx[i] *= 1 - 3 * dt;
        vy[i] *= 1 - 3 * dt;
      } else if (k === 2) {
        vx[i] += Math.sin(pl[i] * 3 + i) * 26 * dt;
      }
      px[i] += vx[i] * dt;
      py[i] += vy[i] * dt;
      if (k === 0 && pg2[i] > 200 && solid(px[i], py[i])) {
        vy[i] *= -0.35;
        vx[i] *= 0.6;
        py[i] -= 2;
      }
    }
  }
  function drawParts(cx, cy, layer2) {
    for (let i = 0; i < N; i++) {
      if (pl[i] <= 0) continue;
      const k = pk2[i], bk = k === 2;
      if (bk !== (layer2 === 0)) continue;
      const x = Math.round(px[i] - cx), y = Math.round(py[i] - cy);
      if (x < -9 || y < -9 || x > VW + 9 || y > VH + 9) continue;
      const t = pl[i] / pm[i], z3 = pz[i];
      if (k === 3) {
        const l = Math.hypot(vx[i], vy[i]), e = Math.min(12, l * 0.028) * t + 1;
        line(x, y, x - vx[i] / l * e, y - vy[i] / l * e, pc[i], EM);
      } else if (k === 2) {
        const w = z3;
        rect(x, y, w, Math.max(1, w - 1), pc[i], AL(Math.min(1, t * 4) * 0.9));
      } else if (k === 4) {
        rect(x - 1, y, 3, 1, pc[i], EMA(t));
        rect(x, y - 1, 1, 3, pc[i], EMA(t));
      } else {
        const w = Math.max(1, Math.round(z3 * (k === 1 ? 1 : Math.min(1, t * 1.6))));
        rect(x, y, w, w, pc[i], k === 5 ? EM : M0);
      }
    }
  }
  var FXH = {};
  function fx(n2, x, y, o = {}) {
    if (W.fxo && FXH.fx(n2, x, y, o)) return;
    W.fx.push({ n: n2, x, y, t: 0, d: 0.26, f: 0, r: 0, s: 1, ...o });
  }
  function num(x, y, v, k = 0) {
    if (!S.o.num) return;
    if (W.num.length > 26) W.num.shift();
    W.num.push({ x: x + rnd(-7, 7), y, v, k, t: 0, vx: rnd(-16, 16), vy: -120 });
  }
  function shake(a, dx = 0, dy = 0) {
    const c = W.cam;
    c.sh = Math.min(1, Math.max(c.sh, a));
    c.sx += dx * a * 7;
    c.sy += dy * a * 7;
  }
  function stop2(t) {
    W.hs = Math.max(W.hs, t);
  }
  function slow(k, t) {
    W.slow = k;
    W.slowT = t;
  }
  function shock(x, y, p = 0.5) {
    W.shock = { x, y, r: 4, p };
  }
  function light2(x, y, r3, c, k = 1, z3 = 26) {
    light(x - W.cx, y - W.cy, z3, r3, c[0] * k, c[1] * k, c[2] * k);
  }
  var ov = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  function hit(h3, set2) {
    let c = 0;
    for (const m2 of W.mobs) {
      if (m2.dead || m2.inv > 0 || set2?.has(m2)) continue;
      const bs = m2.boxes ? m2.boxes() : [{ x: m2.x - m2.w, y: m2.y - m2.h, w: m2.w * 2, h: m2.h }];
      for (const b of bs) if (ov(h3, b)) {
        set2?.add(m2);
        const hx = clamp(h3.x + h3.w / 2, b.x, b.x + b.w), hy = clamp(h3.y + h3.h / 2, b.y, b.y + b.h);
        if (m2.hurt(h3, hx, hy) !== false) c++;
        break;
      }
    }
    for (const e of W.ents) if (e.hit && !set2?.has(e)) {
      const b = e.box();
      if (ov(h3, b)) {
        set2?.add(e);
        e.hit(h3);
      }
    }
    return c;
  }
  function foe(b, o) {
    const p = W.P;
    if (!p || p.dead) return false;
    const q = { x: p.x - p.w + 1, y: p.y - p.h + 7, w: p.w * 2 - 2, h: p.h - 10 };
    if (!ov(b, q)) return false;
    return p.hurt(o);
  }
  function shot(o) {
    if (o.foe !== 0 && W.arena && !W.B && (o.x < W.arena.x - 14 || o.x > W.arena.x + W.arena.w + 14)) return;
    const q = { t: 0, life: 4, r: 5, g: 0, vx: 0, vy: 0, foe: 1, dmg: 10, a: "misc", n: "redorb", rot: 0, ...o };
    if (W.fxo) FXH.shot(q);
    W.proj.push(q);
  }
  async function loadLevel(id, prog2) {
    const l = D.lv[id];
    for (const k in tex) if (/^(lv|bg)/.test(k)) free(k);
    if (W.bossTex) {
      for (const k of W.bossTex) {
        free(k);
        free(k + "_n");
      }
      W.bossTex = null;
    }
    const js = [];
    for (let i = 0; i < l.n; i++) js.push(load("lv" + i, `assets/lv_${id}_${i}.png`));
    for (let i = 0; i < 3; i++) js.push(load("bg" + i, `assets/bg_${l.th}${i}.png`));
    js.push(load("tile", `assets/t_${l.th}.png`));
    W.sw = {};
    if (l.k.boss || l.k.mid && l.k.mid !== 4) {
      const b = l.k.boss ? [null, ["b1"], ["b2", "tent"], ["b3"], ["b4"], ["b5", "hand"]][l.k.boss] : [null, ["m1a", "m1b"], ["m2"], ["m3"], [], ["m5"]][l.k.mid];
      W.bossTex = b;
      for (const k of b) js.push(load(k, `assets/${k}.png`), load(k + "_n", `assets/${k}_n.png`));
    }
    let d = 0;
    js.forEach((p) => p.then(() => prog2 && prog2(++d / js.length)));
    await Promise.all(js);
    if (!l.g) {
      l.g = new Uint8Array(l.w * l.h);
      l.G.forEach((r3, y) => {
        for (let x = 0; x < l.w; x++) l.g[y * l.w + x] = r3[x] === "3" ? 0 : +r3[x];
      });
      delete l.G;
    }
    W.lv = l;
    W.th = TH[l.k.sky || l.th];
    W.mobs = [];
    W.ents = [];
    W.proj = [];
    W.fx = [];
    W.num = [];
    W.sol = [];
    W.B = null;
    W.arena = null;
    W.cam.lock = null;
    W.cam.sh = 0;
    W.tok = 0;
    W.t0 = W.t;
    pl.fill(0);
    W.slow = 1;
    W.slowT = 0;
    W.hs = 0;
    W.shock = null;
    W.hurt = 0;
    W.zone = null;
    W.moonY = 0;
  }
  function snapCam() {
    const c = W.cam, p = W.P;
    c.x = p.x - VW / 2;
    c.y = p.y - VH * 0.62;
    c.dx = c.dy = 0;
    stepCam(5);
  }
  function stepCam(dt) {
    const c = W.cam, p = W.P, l = W.lv;
    let tx, ty;
    if (c.focus) {
      tx = c.focus[0] - VW / 2;
      ty = c.focus[1] - VH * 0.6;
    } else {
      const la = p.st === "swing" ? clamp(p.vx * 0.22, -70, 70) : p.face * 30 + clamp(p.vx * 0.16, -46, 46);
      c.dx = damp(c.dx, la, 2.6, dt);
      tx = p.x + c.dx - VW / 2;
      const B = W.B && W.B.seen && !W.B.dying && c.lock ? W.B : null;
      if (B) {
        const mid = (p.x + clamp(B.camX && B.st !== "stun" ? B.camX() : B.x, p.x - 250, p.x + 250)) / 2 + (I.touch ? 34 : 0);
        tx = lerp(tx, mid - VW / 2, 0.72);
      }
      const base = p.y - VH * (B && I.touch ? 0.6 : 0.68);
      if (p.gr || p.st === "swing" || p.st === "wall") c.gy = base;
      else if (c.gy === void 0) c.gy = base;
      const off2 = base - c.gy;
      if (off2 > 34) c.gy = base - 34;
      if (off2 < -74) c.gy = base + 74;
      ty = c.gy + clamp(p.vy * 0.06, -10, 34) + (p.look || 0) * 56;
      const a = p.hk && p.hk.e ? p.hk : p.tgt && p.tgt.e ? p.tgt : null;
      c.up = damp(c.up || 0, a ? clamp(ty - (a.y - 46), 0, 96) : 0, 4.5, dt);
      ty = Math.max(ty - c.up, p.y - VH * 0.9);
    }
    if (c.lock) {
      const w = c.lock.x1 - c.lock.x0;
      tx = w <= VW ? c.lock.x0 + (w - VW) / 2 : clamp(tx, c.lock.x0, c.lock.x1 - VW + (I.touch && W.B && W.B.seen ? 56 : 0));
      if (c.lock.y !== void 0) ty = lerp(ty, c.lock.y, 0.6);
    }
    const mx = l.w * TS - VW - 8, my = l.h * TS - VH;
    tx = clamp(tx, 8, Math.max(8, mx));
    ty = clamp(ty, 0, Math.max(0, my));
    if (c.cine) {
      const q = c.cine;
      q.t += dt;
      const k = q.d ? clamp(q.t / q.d, 0, 1) : 1, e = k * k * (3 - 2 * k);
      c.x = clamp(lerp(q.x0, q.x1, e) - VW / 2, 8, Math.max(8, mx));
      c.y = clamp(lerp(q.y0, q.y1, e) - VH / 2, -900, Math.max(0, my));
      c.zz = lerp(q.z0, q.z1, e);
    } else {
      c.zz = damp(c.zz || 1, 1, 3, dt);
      c.x = damp(c.x, tx, c.focus ? 3 : 7.5, dt);
      c.y = damp(c.y, ty, c.focus ? 3 : 6.5, dt);
    }
    c.sh = Math.max(0, c.sh - dt * 2.6);
    c.sx = damp(c.sx, 0, 16, dt);
    c.sy = damp(c.sy, 0, 16, dt);
    c.z = damp(c.z, c.zz || 1, c.cine ? 20 : 7, dt);
  }
  function stepWorld(dt) {
    W.t += dt;
    stepParts(dt);
    for (let i = W.fx.length - 1; i >= 0; i--) {
      const f2 = W.fx[i];
      f2.t += dt;
      if (f2.g) f2.vy = (f2.vy || 0) + f2.g * dt;
      if (f2.vr) f2.r += f2.vr * dt;
      if (f2.vx) f2.x += f2.vx * dt;
      if (f2.vy) f2.y += f2.vy * dt;
      if (f2.t >= f2.d) W.fx.splice(i, 1);
    }
    for (let i = W.num.length - 1; i >= 0; i--) {
      const n2 = W.num[i];
      n2.t += dt;
      n2.vy += 300 * dt;
      if (n2.t < 0.28) {
        n2.x += n2.vx * dt;
        n2.y += n2.vy * dt;
      }
      if (n2.t > 0.8) W.num.splice(i, 1);
    }
    if (W.shock) {
      W.shock.r += 420 * dt;
      W.shock.p *= 1 - 2.6 * dt;
      if (W.shock.r > 300) W.shock = null;
    }
    W.flash = Math.max(0, W.flash - dt * 5);
    W.ca = Math.max(0, W.ca - dt * 14);
    W.hurt = Math.max(0, W.hurt - dt * 1.8);
    for (let i = W.proj.length - 1; i >= 0; i--) {
      const q = W.proj[i];
      if (!q) continue;
      W.fxo = q.fo || null;
      q.t += dt;
      q.vy += q.g * dt;
      if (q.home) {
        const T5 = q.foe ? W.P : q.tg && !q.tg.dead ? q.tg : null;
        if (T5) {
          const a = Math.atan2(T5.y - T5.h * 0.5 - q.y, T5.x - q.x), v = Math.hypot(q.vx, q.vy);
          let c = Math.atan2(q.vy, q.vx);
          let d = (a - c + Math.PI * 3) % TAU - Math.PI;
          c += clamp(d, -q.home * dt, q.home * dt);
          q.vx = Math.cos(c) * v;
          q.vy = Math.sin(c) * v;
        }
      }
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      if (q.up) q.up(q, dt);
      let dead = q.t > q.life || q.dead;
      const b = { x: q.x - q.r, y: q.y - q.r, w: q.r * 2, h: q.r * 2 };
      if (!dead && !q.ghost && solid(q.x, q.y)) {
        if (q.onWall) q.onWall(q);
        dead = true;
        if (q.foe) fx("hitr", q.x, q.y, { d: 0.16 });
      }
      if (!dead) {
        if (q.foe) {
          if (foe(b, { dmg: q.dmg, x: q.x - q.vx * 0.1, parry: q.parry !== 0, proj: q, kb: 120 })) dead = !q.pierce;
        } else {
          q.set ?? (q.set = /* @__PURE__ */ new Set());
          if (hit({ ...b, dmg: q.dmg, pos: q.pos || 4, kx: sgn(q.vx) * (q.kb || 60), ky: -30, tag: q.tag || "shot", sk: q.sk, fin: q.fin, col: q.col }, q.set) && !q.pierce) dead = true;
        }
      }
      if (dead) {
        q.end && q.end(q);
        if (W.proj[i] === q) W.proj.splice(i, 1);
      }
      W.fxo = null;
    }
    airFx(dt);
  }
  var af = 0;
  function airFx(dt) {
    af += dt;
    const k = W.th.air, vw = VW, c = W.cam;
    const go = (r3, f2) => {
      while (af > r3) {
        af -= r3;
        f2(c.x + rnd(-30, vw + 30), c.y);
      }
    };
    if (k === "petal") go(0.09, (x, y) => part(x + 60, y - 6, rnd(-50, -20), rnd(16, 34), 9, pick(PET), 2, 0, ri(2, 3)));
    else if (k === "ember") go(0.12, (x, y) => part(x, y + rnd(270), rnd(-8, 8), rnd(-20, -6), 4, pick(EMB), 2, 0, ri(1, 2)));
    else if (k === "snow") go(0.05, (x, y) => part(x, y - 4, rnd(-26, -6), rnd(20, 46), 8, SNOW, 2, 0, ri(1, 2)));
    else if (k === "feather") go(0.16, (x, y) => part(x, y + rnd(270), rnd(-40, -14), rnd(-6, 8), 6, pick(CLD), 2, 0, ri(1, 3)));
    else if (k === "bubble") go(0.11, (x, y) => part(x, y + rnd(100, 276), rnd(-4, 4), rnd(-34, -14), 5, pick(BUB), 2, 0, ri(1, 3)));
    else if (k === "plank") go(0.05, (x, y) => part(x, y + rnd(270), rnd(-8, 8), rnd(-8, 6), 4, pick(PLK), 4, 0, 1));
    else if (k === "mote") go(0.09, (x, y) => part(x, y + rnd(270), rnd(-6, 6), rnd(-26, -10), 5, pick(MOT), 2, 0, ri(1, 2)));
    else if (k === "gold") go(0.12, (x, y) => part(x, y + rnd(270), rnd(-6, 6), rnd(4, 12), 5, pick(GLD), 2, 0, 1));
    else if (k === "steam") go(0.14, (x, y) => part(x, y + rnd(120, 270), rnd(-6, 10), rnd(-22, -10), 4, pick(STM), 2, 0, ri(1, 3)));
    else af = 0;
  }
  var PET = ["#ffe9a0", "#fffbe4", "#ffc868", "#b8e8c8"].map((x) => hex(x));
  var EMB = ["#ffb060", "#ff7a4c", "#ffe0a0"].map((x) => hex(x));
  var SNOW = hex("#f4fffc");
  var CLD = ["#fff4d8", "#ffffff", "#ffdcb4"].map((x) => hex(x));
  var BUB = ["#d8fff0", "#a8f0dc", "#ffffff"].map((x) => hex(x));
  var PLK = ["#60f0e0", "#a080ff", "#a0ffe8"].map((x) => hex(x));
  var MOT = ["#ffffff", "#d8d0f0", "#ffb090"].map((x) => hex(x));
  var GLD = ["#ffd890", "#c89050"].map((x) => hex(x));
  var STM = ["#8070c0", "#a890d8", "#c0b0e8"].map((x) => hex(x));
  function drawBack() {
    const l = W.lv, cx = W.cx, cy = W.cy, h3 = l.h * TS - VH;
    const par = [0.08, 0.26, 0.55], pyy = [0.05, 0.12, 0.24], lit = [0, 0.12, 0.3];
    for (let i = 0; i < 3; i++) {
      layer(0.1 + i * 0.1);
      const t = tex["bg" + i], ox = (cx * par[i] % 1024 + 1024) % 1024, y = Math.round(VH - 300 - (cy - h3) * pyy[i]) + (h3 > 0 ? 0 : 8);
      const c = rgb(1, 1, 1, lit[i] * W.th.lit);
      for (let x = -Math.round(ox); x < VW; x += 1024) blit("bg" + i, x, y, 1024, 300, 0, 0, 1024, 300, 0, c);
      if (y + 300 < VH) blit("bg" + i, 0, y + 299, VW, VH - y - 299, Math.round(ox) % 1e3, 298, 1, 1, 0, c);
      if (i === 1 && W.seaBand) W.seaBand();
    }
  }
  function drawLevel() {
    const l = W.lv, cx = W.cx, cy = W.cy;
    const c = rgb(1, 1, 1, W.th.lit);
    for (let i = Math.max(0, Math.floor(cx / 1024)); i <= Math.min(l.n - 1, Math.floor((cx + VW) / 1024)); i++) {
      const t = tex["lv" + i];
      if (!t) continue;
      const sy = clamp(cy, 0, t.h);
      blit("lv" + i, i * 1024 - cx, 0, t.w, Math.min(VH, t.h - sy), 0, sy, t.w, Math.min(VH, t.h - sy), 0, c);
    }
    const x0 = Math.floor(cx / TS), x1 = Math.floor((cx + VW) / TS), y0 = Math.max(0, Math.floor(cy / TS) - 1), y1 = Math.min(l.h - 1, Math.floor((cy + VH) / TS) + 1);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      if (x < 0 || x >= l.w) continue;
      const g2 = l.g[y * l.w + x];
      if (g2 === 2) {
        const L = at(x - 1, y) === 2, R2 = at(x + 1, y) === 2;
        blit("tile", x * TS - cx, y * TS - cy, 16, 14, L ? R2 ? 16 : 32 : 0, 0, 16, 14, 0, c);
      } else if (g2 === 3) blit("tile", x * TS - cx, y * TS - cy + 2, 16, 14, 48, 0, 16, 14, 0, c);
    }
  }
  function shadow(x, y, w, k = 0.95) {
    let gy = ground(x, y - 3, 190);
    for (const q of W.sol) if (!q.off && x > q.x - 2 && x < q.x + q.w + 2 && q.y >= y - 4 && (gy === null || q.y < gy)) gy = q.y;
    if (gy === null) return;
    const h3 = Math.max(0, gy - y);
    if (h3 > 180) return;
    shade(x - W.cx, gy - W.cy, w * (1 - h3 / 330), k * (1 - h3 / 190));
  }
  W.sprF = (a, n2, i, x, y, fl = 0, sx = 1, sy = sx, m2 = EM, r3 = 0, c = WHITE) => {
    const q = D.at[a][n2][i | 0];
    if (!q) return;
    const C5 = Math.cos(r3), S_2 = Math.sin(r3), k = fl ? -1 : 1, x0 = -q[4], y0 = -q[5], x1 = x0 + q[2], y1 = y0 + q[3], f2 = (u, v) => {
      const U2 = u * sx * k, V3 = v * sy;
      return [Math.round(x + U2 * C5 - V3 * S_2), Math.round(y + U2 * S_2 + V3 * C5)];
    }, p = f2(x0, y0), b = f2(x1, y0), d = f2(x1, y1), e = f2(x0, y1);
    quad4(a, p[0], p[1], b[0], b[1], d[0], d[1], e[0], e[1], q[0], q[1], q[0] + q[2], q[1] + q[3], c ?? WHITE, m2);
  };
  var DUST = hex("#a89c94");
  function drawFx(front) {
    for (const f2 of W.fx) {
      if (!!f2.back === front || f2.yk || f2.bolt) continue;
      const A_ = f2.a || (D.at.fxa[f2.n] ? "fxa" : "misc"), n2 = nf(A_, f2.n), i = f2.lp ? Math.floor(Math.max(0, f2.t / f2.d) * n2 * f2.lp) % n2 : clamp(Math.floor(f2.t / f2.d * n2), 0, n2 - 1);
      if (f2.t < 0) continue;
      const X6 = f2.x - W.cx + (f2.ox !== void 0 ? W.P.x - f2.ox : 0), Y6 = f2.y - W.cy + (f2.ox !== void 0 ? W.P.y - f2.oy : 0);
      if (f2.a === "bfx") {
        W.sprF("bfx", f2.n, f2.fi ?? i, X6, Y6, f2.f, f2.s, f2.s, f2.fi !== void 0 && f2.t / f2.d > 0.7 ? rgb(0, 1, 0, (1 - f2.t / f2.d) / 0.3) : f2.m, f2.r, f2.c);
        if (f2.l) light2(f2.x, f2.y, f2.lr || 90, f2.l, (1 - f2.t / f2.d) * 1.6);
        continue;
      }
      if (f2.n === "dust" && !f2.dz) {
        f2.dz = 1;
        f2.s *= 0.78;
        f2.c ?? (f2.c = DUST);
      }
      if (f2.f && (f2.r || f2.s !== 1)) W.sprF(A_, f2.n, i, X6, Y6, 1, f2.s, f2.s, f2.m || M0, f2.r || 0, f2.c || WHITE);
      else if (f2.r || f2.s !== 1) sprR(A_, f2.n, i, X6, Y6, f2.r, f2.s, f2.c || WHITE, f2.m || M0);
      else spr(A_, f2.n, i, X6, Y6, f2.f, f2.c || WHITE, f2.m || M0);
      if (f2.l) {
        const k = 1 - f2.t / f2.d;
        light2(f2.x, f2.y, f2.lr || 90, f2.l, k * 1.6);
      }
    }
  }
  function drawProj() {
    for (const q of W.proj) {
      const a = q.rot ? Math.atan2(q.vy, q.vx) : 0, n2 = nf(q.a, q.n);
      const i = Math.floor(q.t * 12) % n2;
      if (a || q.s) sprR(q.a, q.n, i, q.x - W.cx, q.y - W.cy, a + (q.spin ? q.t * q.spin : 0), q.s || 1, q.c || WHITE);
      else spr(q.a, q.n, i, q.x - W.cx, q.y - W.cy);
      if (q.l) light2(q.x, q.y, 60, q.l, 0.9);
      if (q.trail && Math.random() < 0.5) part(q.x, q.y, rnd(-10, 10), rnd(-10, 10), 0.3, q.trail, 5, 0, 2);
    }
  }
  function drawNums() {
    for (const n2 of W.num) {
      const t = n2.t, k = n2.k, s = String(n2.v), x = n2.x - W.cx, y = n2.y - W.cy, a = t > 0.6 ? 1 - (t - 0.6) / 0.2 : 1;
      const c = k === 1 ? "#ffd23c" : k === 2 ? "#ff5a4c" : k === 3 ? "#7cf4d8" : "#ffffff";
      text(s, x, y - (t < 0.08 ? 3 : 0), hex(c), k === 1 ? "x" : "b", 1, hex(k === 2 ? "#30040c" : "#16101c"), a);
    }
  }

  // web/src/story2.js
  var CHQ = { 0: "\uC5F4\uB450 \uD574 \uC804", 1: "\uC5C4\uB9C8\uB294 \uC815\uB9D0 \uC8FD\uC740 \uAC78\uAE4C", 2: "\uB204\uAC00 \uBC14\uB2E4\uB97C \uAC00\uC838\uAC14\uB098", 3: "\uD560\uB9E4\uB294 \uC65C \uB9D0\uD558\uC9C0 \uC54A\uC558\uB098", 4: "\uC5C4\uB9C8\uB294 \uC65C \uB3CC\uC544\uC624\uC9C0 \uC54A\uC558\uB098", 5: "\uD558\uB098\uB9CC \uB354" };
  var GOAL = {
    "0a": "\uC5C4\uB9C8\uC5D0\uAC8C \uBE68\uB798\uC9D1\uAC8C\uB97C \uAC00\uC838\uB2E4\uC8FC\uC790",
    "1a": "\uBD80\uB450 \uB05D\uAE4C\uC9C0 \uAC00\uC11C \uD558\uB298\uC5D0 \uC904\uC744 \uB358\uC9C0\uC790",
    "1e": "\uD558\uB298\uC5D0\uC11C \uB0B4\uB824\uC628 \uC904\uC744 \uB530\uB77C, \uB9D0\uB77C \uBC84\uB9B0 \uBC14\uB2E4\uB97C \uAC74\uB108\uC790",
    "1b": "\uBC30 \uBB34\uB364\uC744 \uC9C0\uB098\uC790",
    "1f": "\uC6C5\uB369\uC774\uC5D0\uC11C \uB4E4\uB9AC\uB294 \uC18C\uB9AC\uB97C \uB530\uB77C\uAC00 \uBCF4\uC790",
    "1d": "\uBB3C\uD0F1\uD06C \uB9C8\uC744\uC744 \uC9C0\uB098\uC790",
    "1g": "\uB9C9\uD78C \uC218\uB85C\uB97C \uB6AB\uACE0 \uB098\uAC00\uC790",
    "1c": "\uBC24\uAE38\uC744 \uAC78\uC5B4 \uB4F1\uB300\uB85C \uAC00\uC790",
    "1h": "\uB4F1\uB300 \uAF2D\uB300\uAE30\uB85C \uC62C\uB77C\uAC00\uC790",
    "b1": "\uB4F1\uB300 \uBD88\uC744 \uCF20 \uAC83\uC744 \uB9CC\uB098\uC790",
    "i1": "\uC904 \uB05D\uC5D0 \uB204\uAC00 \uC788\uB294\uC9C0 \uBCF4\uC790",
    "2a": "\uD14C\uC641\uC774 \uC5B4\uB514\uC11C \uB5A8\uC5B4\uC84C\uB294\uC9C0 \uBB3C\uC5B4\uBCF4\uC790",
    "2e": "\uACBD\uB9E4 \uC904\uC5D0 \uB07C\uC5B4 \uC548\uCABD\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC790",
    "2b": "\uB0C9\uB3D9\uCC3D\uACE0\uC5D0\uC11C \uB2EC \uB3C4\uC7A5\uC774 \uCC0D\uD78C \uC0C1\uC790\uB97C \uCC3E\uC790",
    "2f": "\uAEBC\uC9C4 \uC218\uC870\uC5D0 \uBD88\uC744 \uCF1C\uC790",
    "2d": "\uAC04\uD310\uC744 \uBC1F\uACE0 \uC7AC\uBD09\uC0AC\uC758 \uAC00\uAC8C\uB85C \uAC00\uC790",
    "2g": "\uCD08\uB85D \uC678\uD22C\uB97C \uB204\uAC00 \uC8FC\uBB38\uD588\uB294\uC9C0 \uC54C\uC544\uB0B4\uC790",
    "2c": "\uACBD\uB9E4\uC7A5 \uC9C0\uD558\uB85C \uC228\uC5B4\uB4E4\uC790",
    "2h": "\uC7A5\uBD80\uAC00 \uC788\uB294 \uBB34\uB300 \uB4A4\uB85C \uAC00\uC790",
    "b2": "\uACBD\uB9E4\uC0AC\uC5D0\uAC8C\uC11C \uC7A5\uBD80\uB97C \uBE7C\uC557\uC790",
    "i2": "\uC2DC\uD0A4\uB294 \uB300\uB85C \uD574 \uBCF4\uC790",
    "3a": "\uD558\uB298\uB85C \uAC00\uB294 \uC5ED\uC744 \uCC3E\uC544\uAC00\uC790",
    "3e": "\uBC88\uAC1C \uAD6C\uB984\uC744 \uC9C0\uB098\uAC08 \uBC29\uBC95\uC744 \uCC3E\uC790",
    "3b": "\uAD6C\uB984 \uC704\uB85C \uC62C\uB77C\uAC00\uC790",
    "3f": "\uBC14\uB78C \uACE8\uC744 \uAC74\uB108\uC790",
    "3d": "\uD654\uBB3C \uC218\uB808\uB97C \uD0C0\uC790",
    "3g": "\uC624\uB298\uC740 \uC5EC\uAE30\uC11C \uC26C\uC790",
    "3c": "\uBCC4 \uB9D0\uB9AC\uB294 \uACF3\uC744 \uC9C0\uB098 \uC5ED\uC73C\uB85C \uAC00\uC790",
    "3h": "\uB9C9\uCC28\uAC00 \uB5A0\uB098\uAE30 \uC804\uC5D0 \uC2B9\uAC15\uC7A5\uAE4C\uC9C0 \uB2EC\uB9AC\uC790",
    "b3": "\uB9C9\uCC28\uB97C \uC138\uC6B0\uC790",
    "i3": "\uBB38 \uB450\uB4DC\uB9AC\uB294 \uC18C\uB9AC\uAC00 \uB09C\uB2E4",
    "4a": "\uC9D1\uC744 \uCC3E\uC544\uAC00\uC790",
    "4e": "\uD559\uAD50 \uAC00\uB294 \uAE38\uC744 \uB530\uB77C\uAC00\uC790",
    "4b": "\uBE5B\uC774 \uC5C6\uB294 \uACE8\uC744 \uAC74\uB108\uC790",
    "4f": "\uAC70\uC13C \uBB3C\uC0B4\uC744 \uC9C0\uB098\uAC08 \uBC29\uBC95\uC744 \uCC3E\uC790",
    "4d": "\uC6B4\uB3D9\uC7A5\uC744 \uAC00\uB85C\uC9C0\uB974\uC790",
    "4g": "\uD574\uB140\uB4E4\uC774 \uC26C\uB358 \uC790\uB9AC\uC5D0\uC11C \uC228\uC744 \uACE0\uB974\uC790",
    "4c": "\uBC14\uB2E4\uBC2D\uC73C\uB85C \uAC00\uC790",
    "4h": "\uB9C8\uC744\uC744 \uBB36\uC740 \uC904\uC744 \uB530\uB77C\uAC00\uC790",
    "b4": "\uC5C4\uB9C8\uC5D0\uAC8C \uC9C4\uC9DC\uB77C\uB294 \uAC78 \uC54C\uB9AC\uC790",
    "i4": "\uD55C \uB9C8\uB9AC\uB9CC \uB09A\uC790",
    "5a": "\uB2EC\uAE4C\uC9C0 \uAC78\uC5B4\uAC00\uC790",
    "5e": "\uB2EC\uAE38\uC744 \uB530\uB77C\uAC00\uC790",
    "5b": "\uBBF8\uB07C\uD1B5\uC744 \uBE60\uC838\uB098\uAC00\uC790",
    "5f": "\uC5C9\uD0A8 \uC904 \uC232\uC744 \uC9C0\uB098\uC790",
    "5d": "\uB2EC\uC758 \uADF8\uB298\uC744 \uAC74\uB108\uC790",
    "5g": "\uD558\uB098\uB9CC \uB354",
    "5c": "\uB09A\uC2EF\uB300\uAC00 \uBCF4\uC774\uB294 \uACF3\uAE4C\uC9C0 \uC624\uB974\uC790",
    "5h": "\uB9C8\uC9C0\uB9C9 \uBD88\uC744 \uD53C\uC6B0\uC790",
    "b5": "\uBC14\uB2E4\uB97C \uB3CC\uB824\uBC1B\uC790"
  };
  var MEMO = [
    ["p", 0, "\uADF8\uB0A0 \uC5C4\uB9C8\uB294 \uD558\uB098 \uB0A8\uAE30\uACE0 \uC62C\uB77C\uC624\uACA0\uB2E4\uACE0 \uD588\uB2E4. \uBC14\uB2E4\uAC00 \uBA3C\uC800 \uC62C\uB77C\uAC14\uB2E4."],
    ["taewak", 1, "\uD558\uB298\uC5D0 \uB358\uC9C4 \uC904\uC5D0 \uC5C4\uB9C8 \uD14C\uC641\uC774 \uAC78\uB838\uB2E4. \uC5F4\uB450 \uD574 \uC804 \uAC83\uC778\uB370 \uC816\uC5B4 \uC788\uB2E4."],
    ["rope", 1, "\uD14C\uC641\uC5D0 \uB9E4\uC778 \uC904\uC774 \uB4F1\uB300 \uCABD \uD558\uB298\uB85C \uC774\uC5B4\uC9C4\uB2E4."],
    ["log", 1, "\uB4F1\uB300 \uC77C\uC9C0: \uC904\uC740 \uC704\uC5D0\uC11C \uB0B4\uB824\uC654\uB2E4. \uB204\uAC00 \uBC14\uB2E4\uB97C \uB09A\uC558\uB2E4."],
    ["seal", 2, "\uD574\uB9C8\uB2E4 \uC0AC\uB78C \uD06C\uAE30 \uC0C1\uC790\uAC00 \uB2EC \uB3C4\uC7A5 \uC190\uB2D8\uC5D0\uAC8C \uC62C\uB77C\uAC04\uB2E4."],
    ["coat", 2, "\uADF8 \uC190\uB2D8\uC740 \uD574\uB9C8\uB2E4 \uB0B4 \uC678\uD22C\uC640 \uB611\uAC19\uC740 \uC637\uC744 \uC8FC\uBB38\uD55C\uB2E4. \uCE58\uC218\uB294 \uB298 \uB0B4 \uD0A4\uB2E4."],
    ["ledger", 2, "\uC7A5\uBD80: \uB9C8\uC744\uC744 \uBC14\uB2E4\uC9F8\uB85C \uC0B0 \uC190\uB2D8\uC740 \uB2EC\uC774\uB2E4."],
    ["granny", 3, "\uD560\uB9E4\uB294 \uADF8\uB0A0 \uC5C4\uB9C8 \uC904\uC744 \uC7A1\uACE0 \uC788\uC5C8\uB2E4. \uD560\uB9E4\uB294 \uC790\uAE30\uAC00 \uB193\uC558\uB2E4\uACE0 \uBBFF\uB294\uB2E4."],
    ["oneway", 3, "\uD558\uB298\uBC14\uB2E4\uD589\uC740 \uB3CC\uC544\uC624\uB294 \uD45C\uAC00 \uC5C6\uB2E4."],
    ["doorline", 4, "\uC5C4\uB9C8\uB294 \uD574\uB9C8\uB2E4 \uBB38\uD2C0\uC5D0 \uB0B4 \uD0A4\uB97C \uADF8\uC5C8\uB2E4. \uBCF4\uC9C0 \uBABB\uD55C \uD0A4\uB97C."],
    ["doll", 4, "\uC0C1\uC790 \uC18D\uC5D0 \uB4E0 \uAC83\uC740 \uB098\uB97C \uBCF8\uB72C \uBBF8\uB07C\uC600\uB2E4. \uD574\uB9C8\uB2E4 \uD558\uB098\uC529 \uC5C4\uB9C8\uC5D0\uAC8C \uAC14\uB2E4."],
    ["mom", 4, "\uC5C4\uB9C8\uB294 \uB9C8\uC744\uC744 \uBB36\uC740 \uC904\uC744 \uBD99\uB4E4\uACE0 \uC788\uB2E4. \uB193\uC73C\uBA74 \uB2E4 \uB538\uB824 \uC62C\uB77C\uAC04\uB2E4. \uADF8\uB798\uC11C \uBABB \uC654\uB2E4."],
    ["cut", 4, "\uC5C4\uB9C8 \uC904 \uB05D\uC740 \uCE7C\uB85C \uC798\uB824 \uC788\uC5C8\uB2E4. \uD560\uB9E4\uAC00 \uB193\uC740 \uAC8C \uC544\uB2C8\uB2E4."],
    ["bait", 5, "\uB2EC\uC740 \uCC0C\uB2E4. \uB3C4\uC2DC\uB294 \uBBF8\uB07C\uB2E4."],
    ["one", 5, "\uB09A\uC2DC\uAFBC\uB3C4 \uCC98\uC74C\uC5D0\uB294 \uD55C \uB9C8\uB9AC\uB9CC \uC7A1\uC73C\uB824\uACE0 \uD588\uB2E4."],
    ["zzi", 5, "\uCC0C\uB294 \uADF8 \uB2EC\uC5D0\uC11C \uB5A8\uC5B4\uC9C4 \uC870\uAC01\uC774\uB2E4."]
  ];
  var T2 = {
    t_jump: [["\uCC0C", "\uC810\uD504\uB294 \uAE38\uAC8C \uB204\uB974\uBA74 \uB354 \uB192\uC774 \uB5A0."]],
    t_dbl: [["\uCC0C", "\uACF5\uC911\uC5D0\uC11C \uC810\uD504\uB97C \uD55C \uBC88 \uB354 \uB20C\uB7EC \uBD10."], ["\uCC0C", "\u2026\uC57C, \uB098\uB97C \uBC1F\uC73C\uB77C\uB294 \uB73B\uC740 \uC544\uB2C8\uC5C8\uC5B4."]],
    t_hook: [["\uCC0C", "\uC800 \uACE0\uB9AC\uC5D0 \uB09A\uC2EF\uC904\uC744 \uB358\uC838. \uD55C \uBC88 \uB204\uB974\uBA74 \uB9E4\uB2EC\uB824."], ["\uCC0C", "\uB2E4\uC2DC \uB204\uB974\uAC70\uB098 \uC810\uD504\uD558\uBA74 \uB0A0\uC544\uAC00\uACE0."]],
    t_launch: [["\uCC0C", "\uC704\uB97C \uB204\uB974\uACE0 \uBCA0\uBA74 \uB744\uC6B8 \uC218 \uC788\uC5B4. \uB72C \uB188\uC740 \uACF5\uC911\uC5D0\uC11C \uACC4\uC18D \uBCA0."]],
    t_charge: [["\uCC0C", "\uACF5\uACA9\uC744 \uAFB9 \uB20C\uB800\uB2E4 \uB5BC \uBD10. \uCE7C\uC774 \uBC18\uC9DD\uC77C \uB54C."]],
    t_throw: [["\uCC0C", "\uC904\uB85C \uB04C\uC5B4\uC628 \uB188\uC740, \uBC18\uB300\uCABD\uC73C\uB85C \uBC00\uBA74\uC11C \uB358\uC838 \uBC84\uB9B4 \uC218\uB3C4 \uC788\uC5B4."]],
    t_dodge: [["\uCC0C", "\uB300\uC2DC\uB85C \uC544\uC2AC\uC544\uC2AC\uD558\uAC8C \uD53C\uD588\uC744 \uB54C \uBC14\uB85C \uBCA0. \uB418\uBC1B\uC544\uCE58\uB294 \uAC70\uC57C."]],
    t_herm: [["\uCC0C", "\uC18C\uB77C\uAC8C\uAC00 \uAD74\uB7EC\uC628\uB2E4! \uD53C\uD558\uB4E0\uAC00, \uCCD0\uC11C \uB418\uB3CC\uB824 \uBCF4\uB0B4."]],
    t_star: [["\uCC0C", "\uBD88\uAC00\uC0AC\uB9AC\uB294 \uB358\uC9C4 \uD314\uC774 \uB3CC\uC544\uC640. \uB4A4\uB3C4 \uC870\uC2EC\uD574."]],
    t_squid: [["\uCC0C", "\uC624\uC9D5\uC5B4\uB294 \uB298 \uC816\uC5B4 \uC788\uC5B4. \uC804\uAE30\uAC00 \uC798 \uD1B5\uD558\uACA0\uC9C0?"]],
    t_sunf: [["\uCC0C", "\uAC1C\uBCF5\uCE58\uB2E4. \uBA38\uB9AC \uC704\uB85C \uC624\uBA74 \uBE44\uCF1C. \uBC30\uB85C \uB5A8\uC5B4\uC838."]],
    t_coat: [["\uCC0C", "\uC800\uB188, \uB530\uAC1C\uBE44 \uAECD\uB370\uAE30\uB97C \uB450\uB974\uACE0 \uC788\uC5B4. \uCE7C\uC774 \uC548 \uB4E4\uC5B4\uAC00."], ["\uCC0C", "\uBCF5\uC5B4\uB77C\uBA74 \uD55C \uBC29\uC778\uB370."]],
    t_water: [["\uCC0C", "\uBB3C\uB9C9\uC774\uC57C. \uBC40\uC7A5\uC5B4\uB85C \uC9C0\uC9C0\uBA74 \uD130\uC9C8 \uAC70\uC57C."]],
    t_bell2: [["\uCC0C", "\uC885\uC774 \uC5EC\uB7EC \uAC1C\uB124. \uACE0\uB4F1\uC5B4\uB4E4\uC544, \uBD80\uD0C1\uD574!"]],
    t_link: [["\uCC0C", "\uB9C8\uBB34\uB9AC\uB85C \uBCA0\uC790\uB9C8\uC790 \uBB3C\uACE0\uAE30\uB97C \uBD88\uB7EC \uBD10. \uBC84\uD2BC\uC774 \uAE08\uC0C9\uC77C \uB54C!"]],
    t_wave: [["\uCC0C", "\uB4A4\uC5D0! \uBB3C\uC774 \uC628\uB2E4! \uB6F0\uC5B4!"]],
    t_1h: [["\uCC0C", "\uACC4\uB2E8\uC774 \uB2E4 \uBB34\uB108\uC84C\uB124. \uBCBD\uC744 \uCC28\uACE0 \uC62C\uB77C\uAC00\uC57C\uACA0\uC5B4."]],
    t_2e: [["\uCC0C", "\uB2E4\uB4E4 \uBC88\uD638\uD45C\uB97C \uB4E4\uACE0 \uC904\uC744 \uC11C \uC788\uC5B4. \uBB58 \uC0AC\uB824\uB294 \uAC78\uAE4C."]],
    t_2h: [["\uCC0C", "\uBB34\uB300 \uB4A4\uC57C. \uC870\uBA85\uC774 \uC804\uBD80 \uC6B0\uB9AC \uCABD\uC774\uB124."]],
    t_3f: [["\uCC0C", "\uBC14\uB78C\uC774 \uBC29\uD5A5\uC744 \uBC14\uAFD4. \uB4F1 \uB4A4\uC5D0\uC11C \uBD88 \uB54C \uB6F0\uC5B4."]],
    t_3h: [["\uCC0C", "\uAE30\uC801 \uC18C\uB9AC! \uB9C9\uCC28\uAC00 \uB4E4\uC5B4\uC654\uC5B4!"]],
    t_4e: [["\uCC0C", "\uAE38\uC5D0 \uC2E4\uB0B4\uD654\uAC00 \uB5A0\uB2E4\uB140."], ["\uC774\uB808", "\uC5EC\uAE30\uB85C \uB9E4\uC77C \uD559\uAD50 \uAC14\uC5C8\uC5B4. \uB6F0\uBA74 \uCE60 \uBD84."]],
    t_4h: [["\uCC0C", "\uC9D1\uC9D1\uB9C8\uB2E4 \uC904\uC774 \uBB36\uC5EC \uC788\uC5B4. \uB2E4 \uD55C\uACF3\uC73C\uB85C \uAC00."], ["\uC774\uB808", "\uC5C4\uB9C8 \uB9E4\uB4ED\uC774\uC57C. \uC800\uB807\uAC8C \uB450 \uBC88 \uAC10\uB294 \uAC70."]],
    t_5e: [["\uCC0C", "\uB2EC\uBE5B\uC774 \uAE38\uCC98\uB7FC \uAE54\uB838\uB124."], ["\uCC0C", "\u2026\uC774\uB808\uC57C. \uB098 \uC5B4\uCA50\uC9C0 \uC5EC\uAE30 \uC640 \uBCF8 \uAC83 \uAC19\uC544."]],
    t_5f: [["\uCC0C", "\uC804\uBD80 \uB04A\uC5B4\uC9C4 \uB09A\uC2EF\uC904\uC774\uC57C. \uC6B0\uB9AC \uB9D0\uACE0\uB3C4 \uB358\uC9C4 \uC0AC\uB78C\uB4E4\uC774 \uC788\uC5C8\uC5B4."]],
    t_5g: [["\uCC0C", "\uB610 \uC788\uC5B4. \u2026\uB610 \uC788\uC5B4. \uB05D\uC774 \uC5C6\uB124."], ["\uC774\uB808", "\uB05D\uC740 \uB0B4\uAC00 \uC815\uD558\uB294 \uAC70\uC57C."]]
  };
  var C2 = {
    // ── 서장: 바다가 떠나기 전 ──
    p_start: [{ lb: 1 }, { black: "\uC5F4\uB450 \uD574 \uC804, \uC720\uC6D4.", t: 2.2 }, { org: 1 }, { cam: { x: -40, y: -50, t: 0 } }, { w: 0.6 }, { cam: { x: -60, y: -58, t: 3.2, z: 1.08 } }, { w: 2.6 }, ["\uC5C4\uB9C8", "\uC774\uB808\uC57C. \uBE68\uB798\uC9D1\uAC8C \uC880."], { w: 0.2 }, ["\uC774\uB808", "\uBA87 \uAC1C?"], ["\uC5C4\uB9C8", "\uBC14\uAD6C\uB2C8\uC9F8."], { cam: 1 }, { goal: "\uBC14\uAD6C\uB2C8\uB97C \uC5C4\uB9C8\uC5D0\uAC8C \uAC00\uC838\uB2E4\uC8FC\uC790" }, { lb: 0 }],
    p_basket: [{ sfx: "grab" }, { pose: "hold" }, { w: 0.35 }, ["\uC774\uB808", "\uBB34\uAC70\uC6CC."], { pose: 0 }, { goal: "\uC5C4\uB9C8\uC5D0\uAC8C \uBC14\uAD6C\uB2C8\uB97C \uAC74\uB124\uC790" }],
    p_mom: [{ lb: 1 }, { pose: "hold" }, { put: [{ id: "mom", s: "mom", x: 36, n: "hang", f: 1 }] }, { cam: { x: 16, y: -52, t: 1.6, z: 1.12 } }, { w: 1 }, ["\uC774\uB808", "\uC5C4\uB9C8, \uB0B4\uC77C \uC9C4\uC9DC \uC62C \uAC70\uC9C0? \uC6B4\uB3D9\uD68C."], ["\uC5C4\uB9C8", "\uACC4\uC8FC \uBA87 \uBC88\uC9F8\uB85C \uB6F4\uB2E4\uACE0?"], ["\uC774\uB808", "\uB450 \uBC88\uC9F8. \uB9E8\uB0A0 \uC5F0\uC2B5\uD588\uC5B4."], { par: [{ do: 0 }, { put: { id: "mom", n: "idle", f: -1 } }] }, ["\uC5C4\uB9C8", "\uADF8\uB7FC \uCCAB \uBC88\uC9F8\uBD80\uD130 \uBD10\uC57C\uACA0\uB124."], { w: 0.4 }, ["\uC774\uB808", '\uBB3C\uC9C8\uD558\uB2E4\uAC00 \uB610 \uB2A6\uC9C0 \uB9D0\uACE0. "\uD558\uB098\uB9CC \uB354" \uD558\uB2E4\uAC00.'], ["\uC5C4\uB9C8", "\u2026\uADF8 \uB9D0\uC740 \uB204\uAD6C\uD55C\uD14C \uBC30\uC6E0\uC5B4."], ["\uC774\uB808", "\uD560\uB9E4."], { put: { id: "mom", n: "kneel" } }, { w: 0.7 }, ["\uC5C4\uB9C8", "\uB9DE\uC544. \uBB3C\uC18D\uC5D0\uC11C\uB294 \uADF8 \uB9D0\uC774 \uC81C\uC77C \uBB34\uC11C\uC6B4 \uAC70\uC57C."], ["\uC5C4\uB9C8", "\uD558\uB098\uB9CC \uB354 \uB530\uC790, \uD558\uB2E4\uAC00 \uC228\uC774 \uBAA8\uC790\uB77C. \uADF8\uAC78 \uBB3C\uC228\uC774\uB77C\uACE0 \uD574."], ["\uC5C4\uB9C8", "\uADF8\uB798\uC11C \uC5C4\uB9C8\uB294 \uB298 \uD558\uB098 \uB0A8\uAE30\uACE0 \uC62C\uB77C\uC640."], { w: 0.5 }, ["\uC5C4\uB9C8", "\uC790, \uC774\uAC70. \uC5BC\uAD74 \uB2E6\uC744 \uBB3C\uC218\uAC74\uC774\uC57C. \uC5C4\uB9C8 \uC62C\uB77C\uC62C \uB54C\uAE4C\uC9C0 \uB9D0\uB824 \uB194."], { pose: "hold" }, { sfx: "grab" }, { w: 0.6 }, ["\uC774\uB808", "\uC816\uC73C\uBA74 \uC548 \uB3FC?"], ["\uC5C4\uB9C8", "\uC816\uC740 \uC5BC\uAD74\uC744 \uB2E6\uC544\uC57C \uD558\uB2C8\uAE4C."], { put: { id: "mom", n: "idle" } }, { w: 0.4 }, ["\uC5C4\uB9C8", "\uB2E4\uB140\uC62C\uAC8C. \uBE44 \uC624\uBA74 \uBE68\uB798 \uAC77\uC5B4\uB77C."], ["\uC774\uB808", "\uD574 \uB5B4\uB294\uB370?"], ["\uC5C4\uB9C8", "\uBC14\uB2E4 \uB0A0\uC528\uB294 \uC62C\uB77C\uC640 \uBD10\uC57C \uC544\uB294 \uAC70\uC57C."], { pose: 0 }, { go: { id: "mom", x: 330, v: 52 } }, { cam: { x: 120, y: -56, t: 3 } }, { w: 3 }, { cam: 1 }, { goal: "\uBD80\uB450\uAE4C\uC9C0 \uC5C4\uB9C8\uB97C \uBC30\uC6C5\uD558\uC790" }, { fn: "momgo" }, { lb: 0 }],
    p_kite: [{ lb: 1 }, { put: [{ id: "cs", s: "cs0", x: 70, n: "idle", f: -1 }, { id: "cb", s: "cb0", x: 118, n: "idle", f: -1 }] }, { cam: { x: 70, y: -54, t: 1.2 } }, { w: 0.8 }, ["\uC870\uCD98\uC0BC", "\uC774\uB808\uB2E4! \uC6B0\uB9AC \uC5F0 \uBD10. \uAC00\uC624\uB9AC\uC57C!"], ["\uC870\uCD98\uBC30", "\uB194\uB46C \uBD10. \uC904 \uD478\uB294 \uC911\uC774\uB2C8\uAE4C."], ["\uC774\uB808", "\uB354 \uC5C9\uCF30\uB294\uB370."], ["\uC870\uCD98\uBC30", "\uC774\uAC74 \uC6D0\uB798 \uC774\uB7F0 \uBB36\uC74C\uC774\uC57C."], { w: 0.4 }, ["\uC870\uCD98\uC0BC", "\uD615\uC740 \uB09A\uC2DC\uB3C4 \uC5F0\uB3C4 \uC9C4\uC9DC \uBABB\uD574."], ["\uC870\uCD98\uBC30", "\uC5B8\uC820\uAC00 \uC774 \uC870\uCD98\uBC30\uAC00 \uC6D4\uCC99\uC744 \uB09A\uC73C\uBA74 \uB2E4\uB4E4 \uB180\uB784\uAC78."], { go: [{ id: "cs", x: 260, run: 1 }] }, { w: 0.5 }, { go: [{ id: "cb", x: 280, v: 90 }] }, { w: 1.1 }, { cam: 1 }, { lb: 0 }],
    p_ship: [{ lb: 1 }, { put: [{ id: "ds", s: "dalsu", x: 60, n: "mop", f: 1 }, { id: "sn", s: "seon", x: 112, n: "idle", f: -1 }] }, { cam: { x: 60, y: -54, t: 1.2 } }, { w: 0.8 }, ["\uC120\uC7A5", "\uB2EC\uC218\uC57C. \uAC11\uD310\uC740 \uBC14\uB2E4\uD55C\uD14C \uBCF4\uC5EC \uC8FC\uB294 \uC5BC\uAD74\uC774\uB2E4."], ["\uB9C9\uB0B4 \uC120\uC6D0 \uB2EC\uC218", "\uC608! \uBB3C \uB4E4\uC5B4\uC624\uBA74 \uBC14\uB85C \uB728\uB294 \uAC70\uC8E0?"], ["\uC120\uC7A5", "\uB9CC\uC120\uC774\uBA74 \uBC43\uACE0\uB3D9 \uC138 \uBC88. \uC628 \uB3D9\uB124\uAC00 \uB4E3\uAC8C."], { w: 0.3 }, ["\uC774\uB808", "\uB098\uB3C4 \uB4E4\uC744 \uC218 \uC788\uC5B4\uC694?"], ["\uC120\uC7A5", "\uC81C\uC77C \uBA3C\uC800 \uB4E4\uC744 \uAC70\uB2E4. \uB124 \uC9D1\uC774 \uC81C\uC77C \uB192\uC73C\uB2C8\uAE4C."], { cam: 1 }, { lb: 0 }],
    p_pier: [{ lb: 1 }, { put: [{ id: "gr", s: "granny", x: 64, n: "idle", f: 1 }, { id: "mom", s: "mom", x: 112, n: "tie", f: -1, rope: "gr" }] }, { walk: 26 }, { cam: { x: 84, y: -58, t: 1.8, z: 1.05 } }, { w: 1.2 }, ["\uD560\uB9E4", "\uC904 \uB2E8\uB2E8\uD788 \uB9F8\uB2E4. \uB2F9\uAE30\uBA74 \uC62C\uB9B4 \uAC70\uC57C."], ["\uC5C4\uB9C8", "\uD560\uB9E4\uAC00 \uC7A1\uC73C\uBA74 \uC548\uC2EC\uC774\uC8E0."], { put: { id: "mom", n: "idle" } }, ["\uC5C4\uB9C8", "\uC774\uB808\uC57C, \uC5C4\uB9C8 \uB4E4\uC5B4\uAC00\uBA74 \uC228 \uCC38\uACE0 \uC138\uC5B4 \uBD10."], { put: { id: "mom", f: 1 } }, { w: 0.3 }, { go: { id: "mom", x: 124, v: 60 } }, { until: "mom" }, { put: { id: "mom", n: "dive", once: 0.5, free: 1, vy: -130, ay: 420, vx: 130 } }, { w: 0.62 }, { sfx: "splash" }, { fn: "splash", dx: 206 }, { put: { id: "mom", al: 0, fd: 0, vx: 0, vy: 0, ay: 0 } }, { pose: "puff" }, { cam: { x: 150, y: -40, t: 3 } }, { cap: "\uD558\uB098.  \uB458.  \uC14B.  \uB137." }, { cap: "\u2026\uB9C8\uD754\uC544\uD649.  \uC270." }, { sfx: "breath" }, { fn: "splash", dx: 206 }, { pose: 0 }, { w: 0.3 }, ["\uC5C4\uB9C8", "\uBA87\uAE4C\uC9C0 \uC14C\uC5B4?"], ["\uC774\uB808", "\uC270!"], ["\uC5C4\uB9C8", "\uC544\uC9C1 \uBA40\uC5C8\uB124. \uB450 \uBC88\uB9CC \uB354 \uB4E4\uC5B4\uAC14\uB2E4 \uC62C\uAC8C."], ["\uC774\uB808", "\uD558\uB098 \uB0A8\uAE30\uACE0!"], ["\uC5C4\uB9C8", "\uD558\uB098 \uB0A8\uAE30\uACE0."], { sfx: "splash" }, { fn: "splash", dx: 206 }, { w: 1.4 }, { cam: { x: 260, y: -46, t: 2.6 } }, { fn: "tideout" }, { w: 2.6 }, ["\uC870\uCD98\uBC30", "\uC5B4? \uBB3C \uBE60\uC9C4\uB2E4! \uC5C4\uCCAD \uBA40\uB9AC!"], { put: [{ id: "cs", s: "cs0", x: -60, n: "run" }, { id: "cb", s: "cb0", x: -96, n: "walk" }] }, { go: [{ id: "cs", x: 520, run: 1 }, { id: "cb", x: 480, v: 100 }] }, { w: 1.8 }, ["\uD560\uB9E4", "\u2026\uC774\uC0C1\uD558\uB2E4. \uC544\uC9C1 \uBB3C\uB54C\uAC00 \uC544\uB2CC\uB370."], { cam: 1 }, { goal: "\uBB3C \uBE60\uC9C4 \uBC14\uB2E5\uC744 \uB530\uB77C \uC5C4\uB9C8\uB97C \uCC3E\uC544\uBCF4\uC790" }, { lb: 0 }],
    p_deep: [{ lb: 1 }, { cam: { x: 60, y: -90, t: 2.4 } }, { w: 1.2 }, ["\uC774\uB808", "\uC5C4\uB9C8?"], { w: 1 }, { sfx: "charge" }, { shake: 0.3 }, { w: 0.8 }, { fn: "pebbles" }, { w: 1.2 }, ["\uC774\uB808", "\uB3CC\uC774\u2026 \uB5A0."], { w: 0.6 }, { sfx: "roar" }, { shake: 0.7 }, { rise: 0.5 }, { sea: { to: 0.5, t: 6 } }, { put: [{ id: "cb", s: "cb0", x: 180, n: "idle", f: -1 }, { id: "cs", s: "cs0", x: 150, n: "idle", f: -1 }] }, { go: [{ id: "cb", x: -300, v: 130 }, { id: "cs", x: -320, run: 1 }] }, ["\uC870\uCD98\uBC30", "\uB6F0\uC5B4! \uBB3C\uC774 \uD558\uB298\uB85C \uC62C\uB77C\uAC04\uB2E4!"], { face: -1 }, ["\uD560\uB9E4", "\uC774\uB808\uC57C! \uC774\uB9AC \uC640! \uB6F0\uC5B4!"], { cam: 1 }, { goal: "\uBD80\uB450\uB85C \uB3CC\uC544\uAC00\uC790! \uD560\uB9E4\uC5D0\uAC8C!" }, { fn: "holdrise" }, { lb: 0 }],
    p_rope: [{ lb: 1 }, { hero: 1 }, { put: [{ id: "gr", s: "granny", x: -70, n: "pull", f: 1, rx: 240, ry: -420, rope: "sky" }, { id: "sky", s: "mom", x: 190, y: -150, n: "hung", f: -1, free: 1, vy: -9 }] }, { face: 1 }, { rise: 1 }, { sea: { to: 1.1, t: 7 } }, { cam: { x: 50, y: -104, t: 2.4 } }, { w: 1.6 }, ["\uC774\uB808", "\uC5C4\uB9C8!"], ["\uD560\uB9E4", "\uC624\uC9C0 \uB9C8\uB77C! \uC904\uC5D0 \uAC10\uAE34\uB2E4!"], { go: { id: "gr", x: -20, v: 26, n: "pull", then: "pull" } }, { sfx: "reel" }, { shake: 0.4 }, { w: 1.6 }, ["\uD560\uB9E4", "\uB193\uC744\uAE4C \uBCF4\uB0D0\u2026 \uB0B4\uAC00 \uB193\uC744\uAE4C \uBCF4\uB0D0\u2026"], { go: { id: "gr", x: 34, v: 40, n: "pull", then: "pull" } }, { shake: 0.6 }, { w: 1.4 }, { sfx: "snap" }, { flash: 0.8 }, { fn: "cutrope" }, { put: { id: "gr", n: "fall", once: 0.5, rope: 0 } }, { put: { id: "sky", vy: -120 } }, { w: 1.6 }, { cam: { x: 60, y: -240, t: 4 } }, { w: 3.2 }, { cap: "\uBC14\uB2E4\uAC00 \uD558\uB298\uB85C \uC62C\uB77C\uAC14\uB2E4." }, { cap: "\uBC30\uB3C4, \uC606 \uB9C8\uC744\uB3C4,\n\uC5C4\uB9C8\uB3C4 \uB370\uB9AC\uACE0.", w: 0.8 }, { rise: 0 }, { black: "", t: 0.8 }, { fn: "toyard" }],
    p_yard: [{ lb: 1 }, { org: 1 }, { cam: { x: -20, y: -56, t: 0 } }, { pose: "hold" }, { w: 1.6 }, { cam: { x: -20, y: -96, t: 5 } }, { w: 2.4 }, ["\uC774\uB808", "\u2026\uBE44 \uC624\uBA74 \uAC77\uC73C\uB77C\uACE0 \uD588\uC5B4."], { w: 1.6 }, { sfx: "fall" }, { drop: "zzi", dx: 34 }, { w: 1 }, { shake: 0.3 }, { w: 0.8 }, ["?", "\uD478\uD558!"], { w: 0.6 }, ["\uC774\uB808", "\u2026"], ["?", "\uC5B4. \uB098 \uC9C0\uAE08 \uB9D0\uD588\uC5B4?"], ["\uC774\uB808", "\uB108 \uB204\uAD6C\uC57C."], ["\uCC0C", "\uB098? \u2026\uCC0C. \uCC0C\uC778 \uAC83 \uAC19\uC544. \uD558\uB298\uC5D0\uC11C \uB5A8\uC5B4\uC84C\uC5B4."], { w: 0.5 }, ["\uC774\uB808", "\uC6B8 \uAC70\uBA74 \uC800\uCABD \uAC00\uC11C \uC6B8\uC5B4. \uB098 \uC9C0\uAE08 \uBE68\uB798 \uC9C0\uCF1C\uC57C \uB3FC."], ["\uCC0C", "\uC6B0\uB294 \uAC74 \uB10C\uB370."], ["\uC774\uB808", "\uBE44\uC57C."], { w: 0.8 }, ["\uCC0C", "\uBE44 \uC548 \uC640."], { w: 2 }, { cap: "\uADF8 \uB4A4\uB85C \uBE44\uB294 \uD55C \uBC88\uB3C4 \uC624\uC9C0 \uC54A\uC558\uB2E4.", w: 1 }, { note: "p" }, { black: "", t: 0.8 }, { title: 1 }, { w: 5.8 }, { black: "\uC5F4\uB450 \uD574 \uB4A4.", t: 2.2 }, { fn: "grown" }],
    // ── 1장: 평소 같은 하루에서 시작한다 ──
    c1_laundry: [{ lb: 1 }, { w: 0.5 }, { hold: "up" }, { w: 0.6 }, ["\uCC0C", "\uC624\uB298\uB3C4 \uB9D1\uC74C."], ["\uC774\uB808", "\uC751."], ["\uCC0C", "\uBE68\uB798, \uC5B8\uC81C \uAC77\uC744 \uAC70\uC57C?"], ["\uC774\uB808", "\uBE44 \uC624\uBA74."], ["\uCC0C", "\uC5F4\uB450 \uD574\uC9F8 \uC548 \uC654\uB294\uB370."], ["\uC774\uB808", "\uADF8\uB7EC\uB2C8\uAE4C."], { hold: 0 }, { w: 0.5 }, ["\uCC0C", "\uC624\uB298\uB85C \uC0AC\uCC9C\uC0BC\uBC31\uC5EC\uB4E0\uC138 \uBC88\uC9F8\uC9C0? \uD558\uB298\uC5D0 \uC904 \uB358\uC9C0\uB294 \uAC70."], ["\uC774\uB808", "\uC5EC\uB4E0\uB137."], ["\uCC0C", "\uD55C \uBC88\uB3C4 \uC785\uC9C8 \uC5C6\uC5C8\uC796\uC544."], ["\uC774\uB808", "\uC624\uB298\uC740 \uC788\uC744\uC9C0\uB3C4 \uBAA8\uB974\uACE0."], ["\uCC0C", "\uC5B4\uC81C\uB3C4 \uADF8\uB7AC\uC5B4."], { w: 0.3 }, { lb: 0 }],
    c1_end: [{ lb: 1 }, { w: 0.5 }, ["\uCC0C", "\uBD80\uB450 \uB05D. \uC624\uB298\uB3C4 \uB3C4\uCC29."], ["\uCC0C", "\uC800 \uC544\uB798\uAC00 \uB2E4 \uBC14\uB2E4\uC600\uB2E4\uB2C8, \uB09C \uC544\uC9C1\uB3C4 \uC548 \uBBFF\uACA8."], { walk: 40 }, { w: 0.3 }, { hold: "throw", hl: 0, hd: 0.5 }, { sfx: "cast" }, { fn: "skyline" }, { cam: { x: 20, y: -92, t: 2.6 } }, { w: 3 }, ["\uCC0C", "\u2026"], ["\uCC0C", "\uBD10. \uC624\uB298\uB3C4 \uC870\uC6A9\uD558\uC796\uC544."], { cam: { x: 10, y: -56, t: 1.6 } }, { w: 1.4 }, ["\uC774\uB808", "\uB0B4\uC77C \uB610 \uC624\uC9C0 \uBB50."], { w: 0.9 }, { sfx: "reel" }, { shake: 0.25 }, { fn: "zztug" }, { w: 0.5 }, ["\uCC0C", "\uC5B4."], ["\uCC0C", "\uC5B4\uC5B4? \uC774\uB808\uC57C. \uB098 \uC9C0\uAE08 \uB2F9\uACA8\uC84C\uC5B4. \uB098 \uC9C0\uAE08 \uC465 \uB4E4\uC5B4\uAC14\uC5B4!"], ["\uCC0C", "\uC785\uC9C8\uC774\uB2E4!"], { hold: "tug", hd: 0.5 }, { sfx: "reel" }, { shake: 0.4 }, { cam: { x: 20, y: -88, t: 1.6 } }, { w: 1.8 }, { sfx: "reel" }, { shake: 0.5 }, { w: 1 }, { hold: 0 }, { fn: "skyoff" }, { sfx: "fall" }, { drop: "taewak", dx: 44 }, { w: 0.9 }, { shake: 0.5 }, { sfx: "splash" }, { cam: { x: 24, y: -52, t: 1.2, z: 1.12 } }, { w: 1.2 }, ["\uCC0C", "\uC774\uAC8C \uBB50\uC57C? \uACF5?"], { walk: 22 }, { hold: "bow", hl: 0 }, { w: 1 }, ["\uC774\uB808", "\uD14C\uC641\uC774\uC57C."], ["\uC774\uB808", "\uD574\uB140\uAC00 \uBB3C\uC5D0 \uB744\uC6CC \uB193\uACE0 \uB9E4\uB2EC\uB824 \uC26C\uB294 \uAC70."], { w: 0.6 }, ["\uC774\uB808", "\uC5C4\uB9C8 \uAC70\uC57C."], { w: 1 }, ["\uCC0C", "\uC5F4\uB450 \uD574 \uC804 \uAC70\uC796\uC544. \uADF8\uB7FC \uB2E4 \uC0AD\uC558\uC744 \uD150\uB370."], { hold: "idle" }, ["\uC774\uB808", "\uC816\uC5B4 \uC788\uC5B4."], { w: 1.3 }, ["\uCC0C", "\u2026\uC774\uB808\uC57C. \uC904\uB3C4 \uB2EC\uB824 \uC788\uC5B4. \uC800\uAE30 \uBD10. \uD558\uB298\uB85C \uC774\uC5B4\uC838."], { hold: "up" }, { moon: 1 }, { cam: { x: 60, y: -130, t: 2.4 } }, { w: 2.2 }, ["\uC774\uB808", "\uB4F1\uB300 \uCABD\uC774\uC57C."], ["\uC774\uB808", "\uC5C4\uB9C8, \uC544\uC9C1 \uC800 \uC704\uC5D0 \uC788\uC5B4."], { note: "taewak" }, { hold: 0 }, { cam: 1 }, { lb: 0 }],
    c1e_in: [{ lb: 1 }, { cam: { x: 130, y: -70, t: 2.6 } }, { w: 1.6 }, ["\uCC0C", "\uC640\u2026 \uC9C4\uC9DC \uBC14\uB2E5\uC774\uB124."], ["\uC774\uB808", "\uC6D0\uB798 \uC5EC\uAE30\uB294 \uBB3C\uC774 \uC5F4 \uAE38\uC774\uC5C8\uC5B4."], ["\uCC0C", "\uACE0\uB798 \uBF08\uB2E4. \uBC30 \uB2FB\uB3C4 \uC788\uACE0. \uBB3C\uB9CC \uBE7C\uACE0 \uB2E4 \uB450\uACE0 \uAC14\uAD6C\uB098."], { note: "rope" }, ["\uC774\uB808", "\uC904\uC774 \uC800 \uB4F1\uB300 \uCABD\uC73C\uB85C \uB0B4\uB824\uC640 \uC788\uC5B4. \uBC14\uB2E5\uC73C\uB85C \uAC00\uBA74 \uAE08\uBC29\uC774\uC57C."], ["\uCC0C", '"\uAE08\uBC29"\uC774\uB77C\uB294 \uB9D0, \uB124\uAC00 \uD558\uBA74 \uBB34\uC11C\uC6CC.'], { cam: 1 }, { lb: 0 }],
    c1e_out: [{ lb: 1 }, ["\uCC0C", "\uC800 \uC2E0\uBC1C \uBD24\uC5B4? \uC804\uBD80 \uD55C \uC9DD\uC529\uC774\uC57C."], ["\uC774\uB808", "\uB04C\uB824 \uC62C\uB77C\uAC00\uBA74\uC11C \uBC97\uACA8\uC9C4 \uAC70\uC57C."], { w: 0.6 }, ["\uC774\uB808", "\uADF8\uB0A0 \uB9C8\uC744 \uC0AC\uB78C \uBC18\uC774 \uC62C\uB77C\uAC14\uC5B4. \uBC18\uC740 \uB0A8\uC558\uACE0."], ["\uCC0C", "\uB0A8\uC740 \uC0AC\uB78C\uB4E4\uC740 \uC65C \uC548 \uB5A0\uB0AC\uB300?"], ["\uC774\uB808", "\uB3CC\uC544\uC62C \uC790\uB9AC\uAC00 \uC5C6\uC5B4\uC9C0\uBA74 \uC548 \uB418\uB2C8\uAE4C."], { lb: 0 }],
    c1f_in: [["\uCC0C", "\uBB34\uC2A8 \uC18C\uB9AC \uC548 \uB4E4\uB824? \uD30C\uB2E5\uD30C\uB2E5\uD558\uB294 \uAC70."], ["\uC774\uB808", "\uBB3C \uC788\uB294 \uB370\uAC00 \uB0A8\uC544 \uC788\uB098 \uBD10."]],
    get_mack: [{ lb: 1 }, { hold: "bow", hl: 0 }, { w: 0.8 }, ["\uCC0C", "\uACE0\uB4F1\uC5B4\uB2E4. \uC6C5\uB369\uC774\uAC00 \uB9D0\uB77C \uAC00\uB294\uB370 \uC5EC\uD0DC \uBC84\uD2F0\uACE0 \uC788\uC5C8\uC5B4."], ["\uC774\uB808", "\uC5F4\uB450 \uD574\uB97C?"], ["\uCC0C", "\uC11C\uB85C \uBAB8\uC73C\uB85C \uB36E\uC5B4\uC11C \uBB3C\uC774 \uC548 \uB9C8\uB974\uAC8C \uD588\uB098 \uBD10."], { w: 0.6 }, ["\uC774\uB808", "\u2026\uBB3C\uD1B5\uC5D0 \uB4E4\uC5B4\uAC08\uB798? \uBC14\uB2E4\uAE4C\uC9C0 \uB370\uB824\uB2E4\uC904\uAC8C."], { sfx: "splash" }, { w: 0.7 }, { hold: 0 }, { fish: "mack" }, { fn: "gotfish" }, ["\uCC0C", "\uACE0\uB9D9\uB300. \uD544\uC694\uD558\uBA74 \uBD80\uB974\uB798. \uB5BC\uB85C \uAC00\uACA0\uB300."], ["\uCC0C", "\uC800 \uC55E\uC5D0 \uB179\uC2A8 \uC885\uB4E4 \uC788\uC9C0? \uBC84\uD2BC\uC774 \uACE0\uB4F1\uC5B4\uB85C \uBC14\uB014 \uAC70\uC57C. \uBD88\uB7EC \uBD10."], { lb: 0 }],
    c1g_in: [{ lb: 1 }, ["\uCC0C", "\uBB3C\uD0F1\uD06C\uB85C \uBB3C\uC744 \uBCF4\uB0B4\uB358 \uC218\uB85C\uB798. \uB3CC\uB85C \uAF49 \uB9C9\uD614\uB124."], ["\uC774\uB808", "\uB3CC\uC544\uAC00\uBA74 \uD558\uB8E8\uB294 \uB354 \uAC78\uB824."], ["\uCC0C", "\uC800\uCABD\uC5D0\uC11C \uBB50\uAC00 \uC790\uAFB8 \uBCBD\uC5D0 \uBD80\uB52A\uD600."], { lb: 0 }],
    get_puffer: [{ lb: 1 }, { hold: "bow", hl: 0 }, { w: 0.7 }, ["\uCC0C", "\uBCF5\uC5B4\uAC00 \uAD00\uC5D0 \uB07C\uC5C8\uC5B4. \uBB34\uC11C\uC6CC\uC11C \uBD80\uD480\uC5C8\uB2E4\uAC00 \uBABB \uB098\uC628 \uAC70\uC57C."], ["\uC774\uB808", "\uC228 \uBC49\uC5B4. \uCC9C\uCC9C\uD788."], { w: 1 }, { sfx: "inflate" }, { w: 0.7 }, ["\uCC0C", "\uBE60\uC84C\uB2E4!"], { hold: 0 }, { fish: "puffer" }, { fn: "gotfish" }, ["\uCC0C", "\uB9C9\uD78C \uBCBD\uC744 \uBC00\uB2E4\uAC00 \uB080 \uAC70\uB798. \uC774\uBC88\uC5D0\uB294 \uAC19\uC774 \uD130\uB728\uB824 \uBCF4\uC790\uB294\uB370?"], ["\uC774\uB808", "\uAE08 \uAC04 \uB370\uB97C \uB178\uB9AC\uBA74 \uB418\uACA0\uB124."], { lb: 0 }],
    c1g_out: [["\uBB3C\uD0F1\uD06C \uD560\uBA38\uB2C8\uC758 \uCABD\uC9C0", '"\uC218\uB85C \uB6AB\uC740 \uC0AC\uB78C\uC5D0\uAC8C. \uBB3C \uC624\uBA74 \uCCAB \uC794\uC740 \uC790\uB124 \uAC78\uC138."']],
    c1h_in: [{ lb: 1 }, { cam: { x: 40, y: -150, t: 3 } }, { w: 2.2 }, ["\uCC0C", "\uB4F1\uB300 \uC548\uC774\uC57C. \uAF2D\uB300\uAE30\uAE4C\uC9C0 \uBEE5 \uB6AB\uB838\uB124."], ["\uC774\uB808", "\uC904\uC774 \uAF2D\uB300\uAE30 \uCC3D\uBB38\uC73C\uB85C \uB4E4\uC5B4\uAC00."], { cam: 1 }, { lb: 0 }],
    c1h_mid: [{ lb: 1 }, ["\uC774\uB808", "\uC5EC\uAE30 \uC5F0\uD544 \uC790\uAD6D."], ["\uCC0C", '"\uC720\uC6D4 \uC2ED\uC0BC\uC77C. \uBB3C\uC774 \uAC70\uAFB8\uB85C \uC120\uB2E4." \uB4F1\uB300\uC9C0\uAE30 \uC544\uC800\uC528 \uAE00\uC528\uB124.'], ["\uCC0C", '"\uC720\uC6D4 \uC2ED\uC0AC\uC77C. \uC9D1\uAC8C\uAC00 \uBD88\uC744 \uC9C0\uD0A4\uACA0\uB2E4\uACE0 \uC548 \uB098\uC628\uB2E4. \uB450\uACE0 \uAC04\uB2E4."'], ["\uC774\uB808", "\uC800 \uC704\uC5D0 \uC544\uC9C1 \uC788\uACA0\uB124. \uADF8 \uC9D1\uAC8C."], { lb: 0 }],
    // ── 막간 하나: 엄마, 그날 ──
    i1_a: [{ lb: 1 }, { black: "\uADF8\uB0A0, \uC904\uC758 \uBC18\uB300\uCABD.", t: 2.4 }, { org: 1 }, { fn: "i1set" }, { cam: { x: 40, y: -60, t: 0 } }, { w: 0.8 }, ["\uBB3C\uC228", "\u2026\uD558\uB098 \uB0A8\uAE30\uACE0 \uC62C\uB77C\uAC00\uC57C\uC9C0."], { w: 0.5 }, { shake: 0.3 }, { sfx: "charge" }, { fn: "bub" }, { pose: "holdw" }, { w: 0.9 }, ["\uBB3C\uC228", "\uBB3C\uC0B4\uC774 \uAC70\uAFB8\uB85C \uC120\uB2E4."], ["\uBB3C\uC228", "\uB0B4\uAC00 \uB728\uB294 \uAC8C \uC544\uB2C8\uC57C. \uBC14\uB2E4\uAC00 \uC62C\uB77C\uAC00\uACE0 \uC788\uC5B4."], { sfx: "reel" }, { w: 0.4 }, ["\uBB3C\uC228", "\uD5C8\uB9AC\uC5D0 \uB9E8 \uC904\uC774 \uB2F9\uACA8. \uC800 \uB05D\uC5D0 \uD560\uB9E4\uAC00 \uC788\uC5B4."], { pose: 0 }, { cam: 1 }, { goal: "\uD5C8\uB9AC\uC5D0 \uB9E8 \uC904\uC744 \uB530\uB77C \uBD80\uB450\uB85C \uD5E4\uC5C4\uCE58\uC790" }, { lb: 0 }, { fn: "swimtip" }],
    i1_b: [["\uBB3C\uC228", "\uC9D1\uC774\uB2E4. \uC120\uCC29\uC7A5\uB3C4, \uCD98\uC0BC\uC774\uB124 \uB2F4\uC7A5\uB3C4. \uC804\uBD80 \uAC19\uC774 \uC62C\uB77C\uAC00\uB124."]],
    i1_c: [{ lb: 1 }, { put: [{ id: "cs", s: "cs0", x: 128, y: -66, n: "tread", f: -1, free: 1, vy: -3 }] }, { pose: "reachw" }, { cam: { x: 60, y: -60, t: 1.6 } }, { w: 1 }, ["\uBB3C\uC228", "\uCD98\uC0BC\uC544! \uC190 \uBED7\uC5B4!"], { w: 0.6 }, ["\uC870\uCD98\uC0BC", "\uC544\uC90C\uB9C8, \uC6B0\uB9AC \uD615\uC740\uC694?"], ["\uBB3C\uC228", "\uC544\uB798 \uC788\uC5B4. \uD615\uC740 \uAD1C\uCC2E\uC544. \uB108\uB294 \uC544\uC90C\uB9C8\uB9CC \uBD10."], { go: { id: "cs", x: 34, ty: 2, v: 46, n: "swim", then: "clingw" } }, { until: "cs" }, { w: 0.5 }, ["\uBB3C\uC228", "\uC774 \uBD80\uD45C \uAF2D \uC548\uACE0 \uC788\uC5B4. \uB193\uC73C\uBA74 \uC548 \uB41C\uB2E4."], ["\uC870\uCD98\uC0BC", "\uC544\uC90C\uB9C8\uB294\uC694?"], ["\uBB3C\uC228", "\uC904\uC774 \uC544\uC9C1 \uD33D\uD33D\uD574. \uC800 \uB05D\uC5D0 \uD560\uB9E4\uAC00 \uC788\uAC70\uB4E0."], { pose: 0 }, { cam: 1 }, { goal: "\uC904 \uB05D\uC5D0 \uC788\uB294 \uD560\uB9E4\uC5D0\uAC8C \uAC00\uC790" }, { lb: 0 }],
    i1_d: [{ lb: 1 }, { fn: "i1end" }, { pose: "holdw" }, { w: 0.3 }, { cam: { x: 110, y: 40, t: 2.6 } }, { w: 2.4 }, ["\uBB3C\uC228", "\uD560\uB9E4."], ["\uBB3C\uC228", "\uB193\uC73C\uB77C\uACE0 \uD574\uB3C4 \uC548 \uB193\uC744 \uC0AC\uB78C\uC774\uC9C0."], { sfx: "reel" }, { shake: 0.25 }, { put: { id: "gr", n: "liftw", free: 1, vy: -17 } }, { w: 1.6 }, ["\uBB3C\uC228", "\uBC1C\uC774 \uB5B4\uC5B4. \uC774\uB7EC\uB2E4 \uD560\uB9E4\uAE4C\uC9C0 \uC628\uB2E4."], { w: 0.8 }, { cam: { x: 10, y: -30, t: 2, z: 1.15 } }, { w: 1.8 }, ["\uBB3C\uC228", "\uC774\uB808\uC57C."], ["\uBB3C\uC228", "\uD558\uB098 \uB0A8\uAE30\uACE0 \uC62C\uB77C\uAC04\uB2E4\uACE0 \uD588\uB294\uB370."], { w: 1.2 }, ["\uBB3C\uC228", "\u2026\uBE68\uB798 \uAC77\uC5B4\uB77C."], { w: 0.8 }, { pose: "cutw" }, { w: 0.42 }, { sfx: "stab" }, { fn: "i1cut" }, { put: { id: "gr", n: "fall", free: 0, vy: 0 } }, { w: 0.5 }, { pose: "sinkw" }, { cam: { x: 0, y: -90, t: 2.6 } }, { w: 2.4 }, { black: "", t: 2.4 }, { fn: "nextlv" }],
    // ── 2장 ──
    c2_in: [{ lb: 1 }, { cam: { x: 90, y: -80, t: 2.6 } }, { w: 1.4 }, ["\uCC0C", "\uD558\uB298 \uC218\uC0B0\uC2DC\uC7A5. \uC704\uC5D0\uC11C \uB5A8\uC5B4\uC9C0\uB294 \uAC74 \uB2E4 \uC5EC\uAE30\uB85C \uBAA8\uC778\uB300."], ["\uC774\uB808", "\uC77C\uC9C0\uC5D0 \uADF8\uB7AC\uC9C0. \uB204\uAC00 \uBC14\uB2E4\uB97C \uB09A\uC558\uB2E4\uACE0."], ["\uC774\uB808", "\uB09A\uC740 \uB188\uC774 \uC788\uC73C\uBA74, \uB09A\uC740 \uAC78 \uD310 \uB370\uB3C4 \uC788\uC744 \uAC70\uC57C."], ["\uCC0C", "\uD14C\uC641\uC774 \uC5B8\uC81C \uC5B4\uB514\uC11C \uB5A8\uC5B4\uC84C\uB294\uC9C0 \uC544\uB294 \uC0AC\uB78C\uB3C4 \uC788\uACA0\uB124."], ["\uCC0C", "\uADFC\uB370 \uC5EC\uAE30 \uC0AC\uB78C\uB4E4\uC740 \uACF5\uC9DC\uB85C \uC548 \uC54C\uB824 \uC918."], { cam: 1 }, { lb: 0 }],
    c2e_in: [{ lb: 1 }, ["\uBC88\uD638\uD45C \uAE30\uACC4", "\uBC31\uC624\uC2ED\uC0BC \uBC88 \uC190\uB2D8. \uBC31\uC624\uC2ED\uC0BC \uBC88."], ["\uCC0C", "\uB2E4\uB4E4 \uBB58 \uC0AC\uB824\uACE0 \uC774\uB807\uAC8C \uAE30\uB2E4\uB824?"], ["\uC904 \uC120 \uC0AC\uB78C", "\uC2E0\uBC1C \uD55C \uC9DD. \uC6B0\uB9AC \uC544\uB4E4 \uAC70. \uB098\uBA38\uC9C0 \uD55C \uC9DD\uC740 \uC9D1\uC5D0 \uC788\uAC70\uB4E0."], { w: 0.6 }, ["\uC774\uB808", "\u2026\uC800 \uC548\uC5D0 \uB2E4 \uC788\uB300\uC694?"], ["\uC904 \uC120 \uC0AC\uB78C", "\uB5A8\uC5B4\uC9C4 \uAC74 \uC804\uBD80. \uAC12\uC774 \uBB38\uC81C\uC9C0."], { lb: 0 }],
    c2b_out: [{ lb: 1 }, ["\uCC0C", "\uC0C1\uC790 \uB3C4\uC7A5 \uBD24\uC9C0. \uB2EC \uBAA8\uC591."], ["\uC774\uB808", "\uC0AC\uB78C \uD558\uB098 \uB4E4\uC5B4\uAC08 \uD06C\uAE30. \uD574\uB9C8\uB2E4 \uD558\uB098\uC529."], { note: "seal" }, ["\uCC0C", "\uC9C0\uBD95 \uC704 \uC7AC\uBD09\uC0AC\uAC00 \uADF8 \uC190\uB2D8 \uBB3C\uAC74\uC744 \uB9CC\uB4E0\uB300. \uBD88\uC774 \uCF1C\uC9C4 \uAC00\uAC8C\uAC00 \uD558\uB098 \uC788\uC5B4."], { lb: 0 }],
    c2f_in: [["\uCC0C", "\uC218\uC870\uAC00 \uB2E4 \uAEBC\uC838 \uC788\uC5B4. \uC815\uC804\uC778\uAC00 \uBD10."], ["\uC774\uB808", "\uC548\uCABD\uC5D0\uC11C \uBB50\uAC00 \uBC88\uCA4D\uD558\uB294\uB370."]],
    get_eel: [{ lb: 1 }, { hold: "bow", hl: 0 }, { w: 0.6 }, ["\uCC0C", "\uBC40\uC7A5\uC5B4\uC57C. \uC2DC\uC7A5 \uC804\uAE30\uB97C \uC804\uBD80 \uC598\uAC00 \uB300\uACE0 \uC788\uC5C8\uB300."], ["\uC774\uB808", "\uD63C\uC790\uC11C?"], ["\uCC0C", "\uC5F4\uB450 \uD574 \uB3D9\uC548. \uC9C0\uCCD0\uC11C \uAEBC\uC9C4 \uAC70\uB798."], { w: 0.5 }, ["\uC774\uB808", "\uADF8\uB9CC\uD574\uB3C4 \uB3FC. \uBB3C\uD1B5\uC5D0\uC11C \uC790."], { sfx: "zap" }, { w: 0.6 }, { hold: 0 }, { fish: "eel" }, { fn: "gotfish" }, ["\uCC0C", "\uC790\uAE30 \uB9D0\uACE0\uB294 \uC800 \uBC30\uC804\uD568 \uCF24 \uC904 \uC544\uB294 \uC560\uAC00 \uC5C6\uB300. \uB531 \uD55C \uBC88\uC529\uB9CC \uB3C4\uC640\uC900\uB300."], { lb: 0 }],
    c2g_in: [{ lb: 1 }, { cam: { x: 120, y: -60, t: 2.4 } }, { w: 1.6 }, ["\uCC0C", "\uC678\uD22C\uAC00\u2026 \uC804\uBD80 \uB611\uAC19\uC544."], ["\uC774\uB808", "\uB0B4 \uC678\uD22C\uC57C."], ["\uCC0C", "\uC5C4\uB9C8 \uC678\uD22C \uACE0\uCCD0 \uC785\uC740 \uAC70\uB77C\uBA70?"], ["\uC774\uB808", "\uC751. \uCCAB\uD574\uC5D4 \uB545\uC5D0 \uB04C\uB838\uC5B4. \uD574\uB9C8\uB2E4 \uD55C \uBC88\uC529 \uB2E8\uC744 \uB0C8\uACE0."], { w: 0.7 }, ["\uCC0C", "\uC800\uAE30 \uAC78\uB9B0 \uAC83\uB4E4 \uBD10. \uB2E8 \uAE38\uC774\uAC00 \uD558\uB098\uC529 \uB2EC\uB77C. \uC81C\uC77C \uAE34 \uAC8C \uC9C0\uAE08 \uB124 \uD0A4\uC57C."], { cam: 1 }, { lb: 0 }],
    c2g_yeon: [{ lb: 1 }, { put: [{ id: "ye", s: "yeon", x: 62, n: "idle", f: -1 }] }, { cam: { x: 34, y: -54, t: 1.6, z: 1.08 } }, { w: 0.8 }, ["\uC7AC\uBD09\uC0AC \uC5F0", "\uC5B4\uC11C \uC640. \u2026\uC5B4\uBA38. \uC62C\uD574 \uAC74 \uC544\uC9C1 \uC548 \uBCF4\uB0C8\uB294\uB370, \uBC8C\uC368 \uC785\uACE0 \uC788\uB124."], ["\uC774\uB808", "\uC774\uAC74 \uB0B4 \uAC70\uC608\uC694. \uC5C4\uB9C8 \uAC70\uC600\uACE0."], { w: 0.6 }, ["\uC7AC\uBD09\uC0AC \uC5F0", "\uC774\uC0C1\uD558\uB2E4. \uD574\uB9C8\uB2E4 \uC720\uC6D4\uC774\uBA74 \uD558\uB298\uC5D0\uC11C \uC904\uC774 \uB0B4\uB824\uC640. \uB3C8\uC774\uB791 \uC885\uC774 \uD55C \uC7A5\uC774 \uB9E4\uB2EC\uB824\uC11C."], ["\uC7AC\uBD09\uC0AC \uC5F0", "\uCD08\uB85D\uC0C9, \uBC29\uC218, \uBAA8\uC790\uAE4C\uC9C0. \uAC70\uAE30\uC5D0 \uCE58\uC218\uAC00 \uC801\uD600 \uC788\uC5B4."], ["\uCC0C", "\uB204\uAD6C \uCE58\uC218\uC778\uB370?"], ["\uC7AC\uBD09\uC0AC \uC5F0", "\uBAB0\uB790\uC9C0. \uBC29\uAE08\uAE4C\uC9C0\uB294."], { w: 0.9 }, ["\uC7AC\uBD09\uC0AC \uC5F0", "\uC791\uB144 \uC720\uC6D4\uBCF4\uB2E4 \uB531 \uC774\uB9CC\uD07C \uCEF8\uC9C0?"], { w: 1 }, ["\uC774\uB808", "\u2026\uB0B4 \uD0A4\uB97C \uC5B4\uB5BB\uAC8C \uC54C\uC9C0."], ["\uCC0C", "\u2026"], ["\uC7AC\uBD09\uC0AC \uC5F0", "\uB204\uAC00 \uB110 \uD574\uB9C8\uB2E4 \uC7AC\uACE0 \uC788\uB294 \uAC70\uC57C. \uC544\uC8FC \uAC00\uAE4C\uC774\uC11C."], { note: "coat" }, { cam: 1 }, { lb: 0 }],
    c2h_in: [{ lb: 1 }, ["\uACBD\uB9E4\uC0AC", "\uC790! \uC624\uB298 \uBC24 \uB9C8\uC9C0\uB9C9 \uC21C\uC11C\uAC00 \uB0A8\uC558\uC2B5\uB2C8\uB2E4!"], ["\uCC0C", "\uC2DC\uC791\uD588\uB098 \uBD10."], ["\uC774\uB808", "\uC7A5\uBD80\uB294 \uBB34\uB300\uC5D0 \uC788\uB300. \uC9C0\uB098\uAC00\uC57C \uB3FC."], { lb: 0 }],
    // ── 막간 둘: 올해 것 ──
    i2_a: [{ lb: 1 }, { black: "\uAC19\uC740 \uBC24. \uC904 \uB05D\uC758 \uC791\uC5C5\uC2E4.", t: 2.4 }, { org: 1 }, { cam: { x: 0, y: -50, t: 0 } }, { w: 1 }, ["\uBAA9\uC18C\uB9AC", "\uC77C\uC5B4\uB098 \uBD10."], ["\uC62C\uD574 \uAC83", "\u2026"], ["\uBAA9\uC18C\uB9AC", "\uAC78\uC5B4 \uBD10. \uC624\uB978\uCABD\uC73C\uB85C."], { cam: 1 }, { goal: "\uC2DC\uD0A4\uB294 \uB300\uB85C \uAC77\uC790" }, { lb: 0 }],
    i2_b: [["\uBAA9\uC18C\uB9AC", "\uC810\uD504\uB294 \uAE38\uAC8C \uB204\uB974\uBA74 \uB354 \uB192\uC774 \uB5A0."], ["\uC62C\uD574 \uAC83", "\uC65C \uB6F0\uC5B4\uC694?"], ["\uBAA9\uC18C\uB9AC", "\uADF8 \uC560\uAC00 \uADF8\uB807\uAC8C \uD558\uB2C8\uAE4C."]],
    i2_c: [{ lb: 1 }, ["\uBAA9\uC18C\uB9AC", "\uC774\uC81C \uB9D0\uC744 \uBC30\uC6B0\uC790. \uB530\uB77C \uD574."], ["\uBAA9\uC18C\uB9AC", "\uC5C4\uB9C8."], ["\uC62C\uD574 \uAC83", "\uC5C4\uB9C8."], ["\uBAA9\uC18C\uB9AC", "\uB354 \uC791\uAC8C. \uC624\uB798 \uBABB \uBD80\uB978 \uAC83\uCC98\uB7FC."], ["\uC62C\uD574 \uAC83", "\u2026\uC5C4\uB9C8."], { w: 0.6 }, ["\uBAA9\uC18C\uB9AC", "\uC88B\uC544. \uC6C3\uC5B4 \uBD10."], { w: 1.2 }, ["\uC62C\uD574 \uAC83", "\uC5B4\uB5BB\uAC8C\uC694?"], { w: 0.8 }, ["\uBAA9\uC18C\uB9AC", "\u2026\uADF8\uAC74 \uB410\uB2E4. \uBAA8\uC790\uB85C \uAC00\uB9AC\uC790."], { lb: 0 }],
    i2_d: [{ lb: 1 }, { hold: "up" }, { w: 0.5 }, ["\uC62C\uD574 \uAC83", "\uC800 \uC544\uB798, \uB098\uB791 \uB611\uAC19\uC740 \uC560\uAC00 \uAC78\uC5B4\uAC00\uC694."], { w: 0.6 }, ["\uBAA9\uC18C\uB9AC", "\uBCF4\uC9C0 \uB9C8\uB77C."], ["\uC62C\uD574 \uAC83", "\uC800 \uC560\uB294 \uB204\uAC00 \uAC00\uB974\uCCD0 \uC92C\uC5B4\uC694? \uAC77\uB294 \uAC70."], { w: 1.2 }, ["\uBAA9\uC18C\uB9AC", "\uC544\uBB34\uB3C4."], { w: 1 }, ["\uC62C\uD574 \uAC83", "\u2026\uADF8\uB7FC \uC800 \uC560\uAC00 \uC9C4\uC9DC\uC608\uC694?"], { hold: 0 }, { lb: 0 }],
    i2_e: [{ lb: 1 }, { w: 0.4 }, ["\uBAA9\uC18C\uB9AC", "\uB124 \uC904\uC744 \uB9E4 \uC904\uAC8C. \uC704\uB85C \uC62C\uB77C\uAC00\uBA74 \uD558\uC580 \uC218\uAC74\uC744 \uC4F4 \uC0AC\uB78C\uC774 \uC788\uC744 \uAC70\uC57C."], ["\uBAA9\uC18C\uB9AC", "\uADF8 \uC0AC\uB78C\uC774 \uC190\uC744 \uB193\uAC8C \uB9CC\uB4E4\uC5B4. \uC904 \uB9D0\uACE0, \uB108\uB97C \uC7A1\uAC8C."], ["\uC62C\uD574 \uAC83", "\uADF8 \uC0AC\uB78C\uC740 \uCC29\uD574\uC694?"], { w: 0.8 }, ["\uBAA9\uC18C\uB9AC", "\u2026\uADF8\uB7EC\uB2C8\uAE4C \uAC78\uB9AC\uB294 \uAC70\uC9C0."], { w: 0.5 }, { fn: "lift" }, { sfx: "reel" }, { cam: { x: 0, y: -200, t: 3.4 } }, { w: 3 }, { black: "", t: 1.6 }, { fn: "nextlv" }],
    // ── 3장 ──
    c3e_in: [{ lb: 1 }, { cam: { x: 90, y: -60, t: 2.2 } }, { w: 1.4 }, ["\uCC0C", "\uBC84\uC2A4 \uC815\uB958\uC7A5\uC774\uB124. \uD558\uB298 \uC704\uC5D0."], ["\uC774\uB808", "\uBE44\uB3C4 \uC548 \uC624\uB294\uB370 \uC6B0\uC0B0\uAF42\uC774\uAC00 \uC788\uC5B4."], ["\uCC0C", "\uC5F4\uB450 \uD574 \uC804 \uC6B0\uC0B0\uC774\uC57C. \uADF8\uB0A0 \uBE44 \uC628\uB2E4\uACE0 \uD588\uC5C8\uB098 \uBD10."], { w: 0.5 }, ["\uCC0C", "\uC800 \uC55E\uC740 \uBC88\uAC1C \uAD6C\uB984\uC774\uC57C. \uADF8\uB0E5 \uAC00\uBA74 \uAD6C\uC774 \uB41C\uB2E4."], { cam: 1 }, { lb: 0 }],
    get_jelly: [{ lb: 1 }, { hold: "bow", hl: 0 }, { w: 0.6 }, ["\uCC0C", "\uD574\uD30C\uB9AC\uAC00 \uC6B0\uC0B0\uAF42\uC774\uC5D0 \uAF42\uD600 \uC788\uC5B4."], ["\uC774\uB808", "\uC6B0\uC0B0\uC778 \uC904 \uC54C\uC558\uB098 \uBD10."], ["\uCC0C", "\uB204\uAC00 \uC368 \uC904 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB838\uB300. \uC5F4\uB450 \uD574."], { w: 0.6 }, ["\uC774\uB808", "\uAC19\uC774 \uC4F0\uACE0 \uAC00\uC790."], { sfx: "shield" }, { w: 0.6 }, { hold: 0 }, { fish: "jelly" }, { fn: "gotfish" }, ["\uCC0C", "\uBC88\uAC1C\uCBE4\uC740 \uAC04\uC9C0\uB7FD\uB300. \uAD6C\uB984 \uC55E\uC5D0\uC11C \uD3BC\uCCD0 \uB2EC\uB77C\uACE0 \uD574."], { lb: 0 }],
    c3g_in: [{ lb: 1 }, { cam: { x: 60, y: -66, t: 2 } }, { w: 1 }, ["\uCC0C", "\uBC14\uB78C\uC774 \uBA4E\uC5C8\uB2E4."], ["\uC774\uB808", "\uC5EC\uAE30\uC11C \uC790\uACE0 \uAC00\uC790."], ["\uCC0C", "\uC6EC\uC77C\uC774\uC57C. \uB124\uAC00 \uBA3C\uC800 \uC26C\uC790\uACE0 \uD558\uACE0."], ["\uC774\uB808", "\uB0B4\uC77C \uC5ED\uC5D0 \uB3C4\uCC29\uD558\uBA74, \uBABB \uB3CC\uC544\uC62C \uC218\uB3C4 \uC788\uC796\uC544."], { cam: 1 }, { goal: "\uBD88\uAC00\uC5D0 \uC549\uC790" }, { lb: 0 }],
    r_3g: [{ lb: 1 }, { hold: "sit" }, { cam: { x: 10, y: -56, t: 2.4, z: 1.08 } }, { w: 1.8 }, ["\uCC0C", "\uC774\uB808\uC57C."], ["\uC774\uB808", "\uC751."], ["\uCC0C", "\uC5C4\uB9C8 \uB9CC\uB098\uBA74 \uBB50\uB77C\uACE0 \uD560 \uAC70\uC57C?"], { w: 1.2 }, ["\uC774\uB808", "\uC65C \uC548 \uC654\uB0D0\uACE0."], ["\uCC0C", "\uD654\uB0BC \uAC70\uC57C?"], ["\uC774\uB808", "\uBB3C\uC5B4\uBCFC \uAC70\uC57C. \uD654\uB294 \uB4E3\uACE0 \uB098\uC11C."], { w: 1.4 }, ["\uCC0C", "\uB09C \uB9D0\uC774\uC57C. \uD558\uB298\uC5D0\uC11C \uB5A8\uC5B4\uC9C0\uAE30 \uC804\uC774 \uAE30\uC5B5 \uC548 \uB098."], ["\uCC0C", "\uB208 \uB5A0 \uBCF4\uB2C8\uAE4C \uB9C8\uB2F9\uC774\uC5C8\uACE0, \uB124\uAC00 \uBE68\uB798 \uC55E\uC5D0 \uC11C \uC788\uC5C8\uC5B4."], ["\uC774\uB808", "\uADF8\uB7FC \uC6B0\uB9AC \uC9D1\uC5D0\uC11C \uD0DC\uC5B4\uB09C \uAC70\uB124."], { w: 1.3 }, ["\uCC0C", "\u2026\uADF8\uB7F0\uAC00."], { w: 1 }, ["\uCC0C", "\uC774\uB808\uC57C, \uB108 \uD0A4 \uC7AC\uC790. \uB4F1\uB300 \uCABD\uC73C\uB85C \uC11C \uBD10. \uB9E4\uB144 \uD558\uB358 \uAC70."], ["\uC774\uB808", "\uC5EC\uAE30 \uB4F1\uB300 \uC5C6\uC5B4."], ["\uCC0C", "\uC544. \uADF8\uB7EC\uB124. \u2026\uADFC\uB370 \uB098\uB294 \uC65C \uD574\uB9C8\uB2E4 \uB124 \uD0A4\uAC00 \uAD81\uAE08\uD558\uC9C0?"], { w: 1.6 }, ["\uC774\uB808", "\uC790."], ["\uCC0C", "\uC751. \uB108\uB3C4."], { hold: 0 }, { cam: 1 }, { fn: "afterrest" }, { lb: 0 }],
    c3_out: [{ lb: 1 }, ["\uCC0C", "\uD3ED\uD48D\uC744 \uBE60\uC838\uB098\uC654\uB2E4. \uC800 \uC704\uC5D0 \uC815\uB958\uC7A5 \uD45C\uC9C0\uD310\uC774 \uBCF4\uC5EC."], ["\uC774\uB808", "\uC2DC\uC7A5 \uC7A5\uBD80\uC5D0 \uADF8\uB7AC\uC9C0. \uB9C9\uCC28\uB294 \uD558\uB298\uBC14\uB2E4\uD589 \uD558\uB098\uBFD0\uC774\uB77C\uACE0."], { lb: 0 }],
    c3h_in: [{ lb: 1 }, { w: 0.3 }, { put: [{ id: "gr", s: "granny", x: 40, n: "idle", f: -1 }] }, { cam: { x: 40, y: -54, t: 2, z: 1.06 } }, { w: 0.9 }, ["\uD560\uB9E4", "\uC774\uB808\uC57C."], ["\uC774\uB808", "\uD560\uB9E4. \uC5EC\uAE30\uAE4C\uC9C0 \uC5B4\uB5BB\uAC8C \uC654\uC5B4."], ["\uD560\uB9E4", "\uC904 \uB530\uB77C\uC654\uC9C0."], ["\uCC0C", "\uBB34\uC2A8 \uC904?"], ["\uD560\uB9E4", "\uB124 \uD5C8\uB9AC\uC5D0 \uBB36\uC740 \uC904. \uB358\uC9C0\uB294 \uB370\uB9CC \uBCF4\uACE0 \uB2E4\uB2C8\uB2C8, \uB4A4\uC5D0 \uB204\uAC00 \uC7A1\uACE0 \uC788\uB294\uC9C0\uB97C \uBAA8\uB974\uC9C0."], { w: 0.9 }, ["\uD560\uB9E4", "\uB9C9\uCC28 \uD0C0\uAE30 \uC804\uC5D0 \uB4E4\uC5B4\uB77C. \uC5F4\uB450 \uD574 \uB3D9\uC548 \uBAA9\uC5D0 \uAC78\uB9B0 \uB9D0\uC774\uB2E4."], { w: 0.5 }, ["\uD560\uB9E4", "\uADF8\uB0A0 \uB124 \uC5C4\uB9C8 \uD5C8\uB9AC\uC5D0 \uBB36\uC740 \uC904. \uBC18\uB300\uCABD\uC740 \uB0B4\uAC00 \uC7A1\uACE0 \uC788\uC5C8\uB2E4."], ["\uC774\uB808", "\uBD24\uC5B4. \uBD80\uB450\uC5D0\uC11C."], ["\uD560\uB9E4", "\uADF8\uB798, \uB108\uB3C4 \uC788\uC5C8\uC9C0. \uC704\uC5D0\uC11C \uB2F9\uAE30\uB294\uB370, \uADF8\uAC8C \uC0AC\uB78C\uC774 \uBC84\uD2F8 \uD798\uC774 \uC544\uB2C8\uB354\uB77C."], { w: 0.8 }, ["\uD560\uB9E4", "\uC190\uC774 \uAC00\uBCBC\uC6CC\uC84C\uB2E4."], ["\uD560\uB9E4", "\uB0B4\uAC00 \uB1A8\uB2E4. \uB193\uCE5C \uAC8C \uC544\uB2C8\uC57C. \uBB34\uC11C\uC6CC\uC11C, \uB0B4\uAC00 \uB193\uC740 \uAC70\uC57C."], { w: 1.6 }, ["\uD560\uB9E4", "\uB124 \uC5C4\uB9C8\uB294 \uB04C\uB824\uAC04 \uAC8C \uC544\uB2C8\uB77C \uB0B4\uAC00 \uBCF4\uB0B8 \uAC70\uB2E4."], { w: 1.4 }, ["\uC774\uB808", "\uD560\uB9E4."], { w: 0.7 }, ["\uC774\uB808", "\u2026\uAD6D \uC2DD\uC5B4\uC694."], { w: 1.4 }, ["\uD560\uB9E4", "\uADF8\uB798. \uBA39\uACE0 \uAC00\uB77C."], { note: "granny" }, { cam: 1 }, { lb: 0 }],
    c3h_run: [{ lb: 1 }, { sfx: "horn" }, { shake: 0.3 }, { w: 0.6 }, ["\uC548\uB0B4 \uBC29\uC1A1", "\uD558\uB298\uBC14\uB2E4\uD589 \uB9C9\uCC28, \uACE7 \uB5A0\uB0A9\uB2C8\uB2E4. \uB3CC\uC544\uC624\uB294 \uD45C\uB294 \uD314\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."], { note: "oneway" }, ["\uCC0C", "\uB6F0\uC5B4!"], { lb: 0 }],
    // ── 막간 셋: 문 두드리는 소리 ──
    i3_a: [{ lb: 1 }, { black: "\uBB3C\uC5D0 \uC7A0\uAE34 \uC9D1. \uCCAB\uD574.", t: 2.4 }, { org: 1 }, { cam: { x: 0, y: -54, t: 0 } }, { w: 1 }, ["\uBB3C\uC228", "\uC904\uC740 \uB2E4 \uBB36\uC5C8\uB2E4. \uD559\uAD50, \uC6B0\uBB3C, \uCD98\uC0BC\uC774\uB124, \uC6B0\uB9AC \uC9D1."], ["\uBB3C\uC228", "\uB0B4\uAC00 \uC5EC\uAE30 \uC11C \uC788\uB294 \uB3D9\uC548\uC740, \uC544\uBB34 \uB370\uB3C4 \uC548 \uAC04\uB2E4."], { w: 0.8 }, { sfx: "gavel" }, { w: 0.4 }, { sfx: "gavel" }, { w: 0.5 }, ["\uBB3C\uC228", "\u2026\uB204\uAD6C\uC9C0?"], { cam: 1 }, { goal: "\uBB38\uC744 \uC5F4\uC790" }, { lb: 0 }],
    i3_y1: [{ lb: 1 }, { put: [{ id: "d", s: "hero", x: 70, n: "idle", f: -1, c: "#b4c4dc", al: 0, fd: 1 }] }, { cam: { x: 36, y: -50, t: 1.4, z: 1.1 } }, { w: 1.4 }, ["?", "\uC5C4\uB9C8."], { w: 1.2 }, ["\uC5C4\uB9C8", "\u2026\uC774\uB808\uC57C?"], { w: 0.6 }, ["\uC5C4\uB9C8", "\uC5B4\uB5BB\uAC8C \uC654\uC5B4. \uC228\uC740. \uC228\uC740 \uAD1C\uCC2E\uC544?"], ["?", "\uC5C4\uB9C8."], ["\uC5C4\uB9C8", "\uBC25 \uC904\uAC8C. \uB4E4\uC5B4\uC640. \uBC25\uBD80\uD130 \uBA39\uC790."], { fn: "year1" }, { cam: 1 }, { goal: "\uC0C1\uC744 \uCC28\uB9AC\uC790" }, { lb: 0 }],
    i3_t1: [{ lb: 1 }, { pose: "set" }, { w: 1 }, { sfx: "coin" }, ["\uC5C4\uB9C8", "\uD6C4\uCD94\uB294 \uC5C4\uB9C8\uB9CC. \uB108\uB294 \uB9E4\uC6B4 \uAC70 \uBABB \uBA39\uC796\uC544."], { w: 0.6 }, ["?", "\uC5C4\uB9C8."], ["\uC5C4\uB9C8", "\uC751. \uC5C4\uB9C8 \uC5EC\uAE30 \uC788\uC5B4."], { w: 1 }, ["\uC5C4\uB9C8", "\uBAA8\uC790 \uBC97\uACE0 \uBA39\uC5B4\uC57C\uC9C0."], { w: 1.4 }, { put: { id: "d", s: "hero", x: 46, n: "idle", f: 1, c: "#b4c4dc" } }, { w: 0.6 }, { sfx: "fall" }, { w: 1.2 }, ["\uC5C4\uB9C8", "\u2026"], { w: 1.6 }, ["\uC5C4\uB9C8", "\uC5BC\uAD74\uC774 \uC5C6\uB124."], { w: 1.8 }, { pose: "kneel" }, ["\uC5C4\uB9C8", "\u2026\uBAA8\uC790 \uB2E4\uC2DC \uC4F0\uC790. \uCDA5\uB2E4."], { w: 1 }, { pose: 0 }, { black: "\uB458\uC9F8 \uD574.", t: 1.8 }, { fn: "year2" }, { goal: "\uBB38\uC744 \uC5F4\uC790" }, { lb: 0 }],
    i3_y2: [{ lb: 1 }, { put: [{ id: "d", s: "hero", x: 70, n: "idle", f: -1, c: "#b4c4dc", al: 0, fd: 1 }] }, { w: 1 }, ["?", "\uC5C4\uB9C8."], { w: 0.8 }, ["\uC5C4\uB9C8", "\uD0A4\uAC00 \uC870\uAE08 \uCEF8\uB124."], { w: 0.6 }, ["\uC5C4\uB9C8", "\u2026\uB4E4\uC5B4\uC640. \uBC25\uC740 \uBA39\uACE0 \uAC00."], { fn: "year1" }, { goal: "\uC0C1\uC744 \uCC28\uB9AC\uC790" }, { lb: 0 }],
    i3_t2: [{ lb: 1 }, { pose: "set" }, { w: 0.8 }, { sfx: "coin" }, { w: 0.6 }, ["\uC5C4\uB9C8", "\uB204\uAC00 \uBCF4\uB0C8\uC5B4. \uB108 \uB9CC\uB4E0 \uC0AC\uB78C."], ["?", "\uC5C4\uB9C8 \uC190\uC744 \uB193\uAC8C \uD558\uB798\uC694."], { w: 1 }, ["\uC5C4\uB9C8", "\uADF8\uAC74 \uC548 \uB3FC. \uC774\uAC70 \uB193\uC73C\uBA74 \uC800 \uC544\uB798 \uB2E4 \uB538\uB824 \uC62C\uB77C\uAC00."], ["\uC5C4\uB9C8", "\uADF8\uB798\uB3C4 \uBC25\uC740 \uC2DD\uAE30 \uC804\uC5D0 \uBA39\uC5B4."], { pose: 0 }, { w: 0.8 }, { black: "\uB2E4\uC12F\uC9F8 \uD574.\n\uC77C\uACF1\uC9F8 \uD574.\n\uC544\uD649\uC9F8 \uD574.", t: 3.2 }, { fn: "year3" }, { goal: "\uBB38\uD2C0\uC5D0 \uAE08\uC744 \uAE0B\uC790" }, { lb: 0 }],
    i3_line: [{ lb: 1 }, { pose: "hang" }, { w: 0.8 }, { sfx: "grab" }, ["\uC5C4\uB9C8", "\uC62C\uD574\uB294 \uC774\uB9CC\uD07C \uC654\uB354\uB77C. \uADF8\uB7FC \uC9C4\uC9DC \uC6B0\uB9AC \uC774\uB808\uB294, \uC774\uCBE4."], { w: 1 }, ["\uC5C4\uB9C8", "\uC870\uAE08 \uB354. \u2026\uADF8\uB798. \uC774\uCBE4."], { note: "doorline" }, { pose: 0 }, { w: 1 }, { black: "\uC5F4\uD55C\uC9F8 \uD574.", t: 2 }, { fn: "year4" }, { goal: "\uBB38\uC744 \uC5F4\uC790" }, { lb: 0 }],
    i3_y4: [{ lb: 1 }, { put: [{ id: "d", s: "hero", x: 70, n: "idle", f: -1, c: "#b4c4dc", al: 0, fd: 1 }] }, { w: 1 }, ["\uC791\uB144\uC758 \uC774\uB808", "\uC5C4\uB9C8."], { w: 0.6 }, ["\uC5C4\uB9C8", "\uBC25\uC740 \uBA39\uACE0 \uC654\uB2C8."], { w: 1.2 }, ["\uC791\uB144\uC758 \uC774\uB808", "\u2026\uC65C \uB9E4\uBC88 \uCC28\uB824 \uC918\uC694? \uAC00\uC9DC\uC778 \uAC70 \uC544\uC2DC\uBA74\uC11C."], { w: 1.4 }, ["\uC5C4\uB9C8", "\uC5B4\uB290 \uB0A0 \uC9C4\uC9DC\uAC00 \uC654\uB294\uB370, \uB0B4\uAC00 \uBB38\uC744 \uC548 \uC5F4\uBA74 \uC5B4\uB5A1\uD558\uB2C8."], { w: 1.8 }, ["\uC5C4\uB9C8", "\uADFC\uB370 \uC774\uC81C\uB294 \uBB34\uC12D\uB2E4."], ["\uC5C4\uB9C8", "\uD558\uB3C4 \uC18D\uC544\uC11C, \uC9C4\uC9DC\uAC00 \uC640\uB3C4 \uBABB \uC54C\uC544\uBCFC\uAE4C \uBD10."], { w: 2 }, { cam: { x: 30, y: -120, t: 3 } }, { w: 2 }, { black: "", t: 1.6 }, { fn: "nextlv" }],
    // ── 4장 ──
    c4e_in: [["\uCC0C", "\uB9CC\uAD6D\uAE30 \uC904\uC774 \uB5A0\uB2E4\uB140. \uC5EC\uAE30\uC11C\uBD80\uD130 \uD559\uAD50\uAE4C\uC9C0 \uC774\uC5B4\uC838 \uC788\uC5B4."]],
    c4e_mid: [{ lb: 1 }, ["\uC774\uB808", "\uC5EC\uAE30 \uB2F4\uC7A5. \uC774\uB808 \uC654\uB2E4 \uAC10, \uC774\uB77C\uACE0 \uC37C\uC5C8\uB294\uB370."], ["\uCC0C", "\uC788\uB2E4. \uBC11\uC5D0 \uC0C8\uB85C \uC4F4 \uAC83\uB3C4 \uC788\uC5B4."], { w: 0.6 }, ["\uCC0C", '"\uC5C4\uB9C8\uB3C4 \uC654\uB2E4 \uAC10."'], { w: 1.4 }, ["\uC774\uB808", "\u2026\uB9E4\uC77C \uB2E4\uB154\uB098 \uBD10. \uC774 \uAE38."], { lb: 0 }],
    c4f_in: [["\uCC0C", "\uBB3C\uC0B4\uC774 \uBCBD\uCC98\uB7FC \uC11C \uC788\uC5B4. \uC0AC\uB78C\uC740 \uBABB \uC9C0\uB098\uAC00\uACA0\uB294\uB370."], ["\uC774\uB808", "\uC800 \uC548\uC5D0\uC11C \uBB50\uAC00 \uBC84\uD2F0\uACE0 \uC788\uC5B4."]],
    get_marlin: [{ lb: 1 }, { hold: "bow", hl: 0 }, { w: 0.6 }, ["\uCC0C", "\uCCAD\uC0C8\uCE58\uC57C. \uBB3C\uC0B4 \uBB38\uC744 \uB6AB\uC73C\uB824\uB2E4 \uC8FC\uB465\uC774\uAC00 \uB3CC \uD2C8\uC5D0 \uBC15\uD614\uB300."], ["\uC774\uB808", "\uC5B4\uB514 \uAC00\uB824\uACE0 \uD588\uB294\uB370?"], ["\uCC0C", "\uBC14\uAE65 \uBC14\uB2E4. \uC5EC\uAE30 \uBB3C\uC740 \uACE0\uC5EC\uC11C, \uD5E4\uC5C4\uCCD0\uB3C4 \uC55E\uC73C\uB85C \uC548 \uAC04\uB300."], { w: 0.7 }, ["\uC774\uB808", "\uB098\uB3C4 \uBC14\uAE65\uC73C\uB85C \uB098\uAC00\uB294 \uC911\uC774\uC57C. \uBC14\uB2E4\uC9F8\uB85C."], { sfx: "dash" }, { w: 0.6 }, { hold: 0 }, { fish: "marlin" }, { fn: "gotfish" }, ["\uCC0C", '"\uAF49 \uC7A1\uC544"\uB798. \uBB3C\uC0B4 \uC55E\uC5D0\uC11C \uBD88\uB7EC \uB2EC\uB798.'], { lb: 0 }],
    c4g_in: [{ lb: 1 }, { cam: { x: 60, y: -60, t: 2 } }, { w: 1 }, ["\uC774\uB808", "\uBD88\uD131\uC774\uC57C. \uD574\uB140\uB4E4\uC774 \uBB3C\uC9C8\uD558\uACE0 \uB098\uC640\uC11C \uBAB8 \uB179\uC774\uB358 \uB370."], ["\uCC0C", "\uBB3C\uC18D\uC778\uB370 \uBD88\uC774 \uCF1C\uC838 \uC788\uC5B4."], ["\uC774\uB808", "\uB204\uAC00 \uB9E4\uC77C \uD53C\uC6B0\uB098 \uBD10."], { cam: 1 }, { goal: "\uBD88\uAC00\uC5D0 \uC549\uC790" }, { lb: 0 }],
    r_4g: [{ lb: 1 }, { hold: "sit" }, { cam: { x: 10, y: -56, t: 2.4, z: 1.08 } }, { w: 1.6 }, ["\uCC0C", "\uC7A5\uC791 \uC606\uC5D0 \uC21F\uAC00\uB77D\uC774 \uB450 \uAC1C\uC57C."], ["\uC774\uB808", "\uD558\uB098\uB294 \uC5C4\uB9C8 \uAC70. \uD558\uB098\uB294\u2026"], ["\uCC0C", "\uB124 \uAC70\uB124."], { w: 1.4 }, ["\uCC0C", "\uC774\uB808\uC57C. \uB9CC\uC57D\uC5D0 \uC5C4\uB9C8\uAC00 \uB108\uB97C \uBABB \uC54C\uC544\uBCF4\uBA74 \uC5B4\uB5A1\uD574?"], ["\uC774\uB808", "\u2026"], ["\uCC0C", "\uC778\uD615\uC744 \uC5F4\uD55C \uBC88\uC774\uB098 \uB9CC\uB0AC\uC796\uC544. \uC804\uBD80 \uB124 \uC5BC\uAD74 \uADF8\uB298\uC5D0, \uB124 \uC678\uD22C\uC5D0."], { w: 1.2 }, ["\uC774\uB808", "\uC5C4\uB9C8\uB9CC \uC544\uB294 \uAC78 \uB9D0\uD574\uC57C\uC9C0."], ["\uCC0C", "\uBB54\uB370?"], ["\uC774\uB808", "\uC0DD\uAC01 \uC911\uC774\uC57C."], { w: 1.6 }, ["\uCC0C", "\u2026\uB098\uB3C4 \uB108\uB9CC \uC544\uB294 \uAC70 \uD558\uB098 \uC788\uC73C\uBA74 \uC88B\uACA0\uB2E4."], ["\uC774\uB808", "\uB108\uB294 \uC790\uBA74\uC11C \uAE4C\uB531\uAE4C\uB531\uD574. \uAF2D \uB2EC \uD754\uB4E4\uB9AC\uB294 \uAC70\uC5D0 \uB9DE\uCDB0\uC11C."], { w: 1.6 }, ["\uCC0C", "\u2026"], ["\uCC0C", "\uADF8\uAC70, \uC6B0\uC5F0\uC774\uACA0\uC9C0?"], { w: 1.4 }, { hold: 0 }, { cam: 1 }, { fn: "afterrest" }, { lb: 0 }],
    c4h_in: [{ lb: 1 }, { cam: { x: 120, y: -90, t: 2.6 } }, { w: 1.8 }, ["\uCC0C", "\uC9D1 \uD558\uB098\uC5D0 \uC904 \uD558\uB098. \uC804\uBD80 \uC800 \uC5B8\uB355 \uC704\uB85C \uAC00."], ["\uC774\uB808", "\uC5C4\uB9C8 \uB9E4\uB4ED\uC774\uC57C. \uB450 \uBC88 \uAC10\uACE0 \uD55C \uBC88 \uC811\uB294 \uAC70."], ["\uCC0C", "\uD55C \uC0AC\uB78C\uC774 \uB9C8\uC744\uC744 \uD1B5\uC9F8\uB85C \uBD99\uB4E4\uACE0 \uC788\uB294 \uAC70\uC57C?"], { w: 0.7 }, ["\uC774\uB808", "\u2026\uADF8\uB798\uC11C \uBABB \uC628 \uAC70\uAD6C\uB098."], { cam: 1 }, { lb: 0 }],
    // ── 막간 넷: 한 마리만 ──
    i4_a: [{ lb: 1 }, { black: "\uC544\uC8FC \uC624\uB798\uC804. \uC774\uB984 \uC5C6\uB294 \uBD80\uB450.", t: 2.6 }, { org: 1 }, { cam: { x: 60, y: -60, t: 0 } }, { w: 1.4 }, ["\uB09A\uC2DC\uAFBC", "\uC624\uB298\uC740 \uD55C \uB9C8\uB9AC\uB9CC \uC7A1\uACE0 \uB4E4\uC5B4\uAC00\uC57C\uC9C0."], { w: 0.4 }, ["\uB09A\uC2DC\uAFBC", "\uC560\uAC00 \uAE30\uB2E4\uB9AC\uB2C8\uAE4C."], { w: 0.6 }, { lb: 0 }, { fn: "fishgame" }],
    i4_end: [{ lb: 1 }, { w: 0.8 }, ["\uB09A\uC2DC\uAFBC", "\u2026"], ["\uB09A\uC2DC\uAFBC", "\uC65C \uB4E4\uC5B4\uAC00\uB824\uACE0 \uD588\uB354\uB77C."], { w: 1.8 }, ["\uB09A\uC2DC\uAFBC", "\uC544. \uD558\uB098\uB9CC \uB354 \uB09A\uACE0 \uC0DD\uAC01\uD558\uC790."], { w: 1.6 }, { note: "one" }, { black: "", t: 1.8 }, { fn: "nextlv" }],
    // ── 5장 ──
    c5_in: [{ lb: 1 }, { cam: { x: 180, y: -110, t: 4 } }, { w: 3.4 }, ["\uCC0C", "\uC870\uC6A9\uD558\uB2E4. \uBC14\uB78C\uB3C4 \uC5C6\uC5B4."], ["\uC774\uB808", "\uD558\uB298\uBC14\uB2E4\uC758 \uC218\uBA74 \uC704\uC57C. \uC5EC\uAE30\uAC00 \uC9C4\uC9DC \uBC14\uAE65\uC774\uACE0."], { cam: { x: 260, y: -120, t: 3, z: 1.12 } }, { w: 2.2 }, ["\uCC0C", "\uB2EC\uC774 \uBB3C\uC5D0 \uB5A0 \uC788\uB124. \uBC18\uCBE4 \uC7A0\uACA8\uC11C."], { w: 1 }, { moon: 1 }, { w: 1.4 }, ["\uC774\uB808", "\u2026\uB2EC\uC774 \uC544\uB2C8\uC57C."], { w: 0.8 }, ["\uCC0C", "\uBE68\uAC04 \uCE60\uC774 \uB3FC \uC788\uC5B4. \uAF2D\uB300\uAE30\uC5D0 \uC904\uC774 \uB9E4\uC5EC \uC788\uACE0."], ["\uCC0C", "\u2026\uCC0C\uC57C. \uC800\uAC74 \uCC0C\uB77C\uACE0. \uC5C4\uCCAD\uB098\uAC8C \uD070."], { w: 1.2 }, ["\uC774\uB808", "\uCC0C \uBC11\uC5D0\uB294 \uC904\uC774 \uC788\uACE0, \uC904 \uB05D\uC5D0\uB294 \uBC14\uB298\uC774 \uC788\uACE0."], { cam: { x: 60, y: 10, t: 3 } }, { w: 2.2 }, ["\uC774\uB808", "\uBC14\uB298\uC5D0\uB294 \uBBF8\uB07C\uB97C \uB2EC\uC9C0."], { fn: "cityglow" }, { w: 1.4 }, ["\uCC0C", "\uC800 \uC544\uB798 \uBD88\uBE5B\uB4E4, \uC6B0\uB9AC \uB3D9\uB124\uC796\uC544. \uC2DC\uC7A5\uC774\uB791, \uD56D\uAD6C\uB791."], { w: 1 }, ["\uC774\uB808", "\uC5F4\uB450 \uD574 \uB3D9\uC548 \uC785\uC9C8\uC744 \uAE30\uB2E4\uB9B0 \uAC70\uC57C. \uC6B0\uB9AC\uB97C \uB9E4\uB2EC\uC544 \uB193\uACE0."], ["\uCC0C", "\uB3C4\uC2DC\uB97C \uBBF8\uB07C\uB85C \uBB58 \uB09A\uC73C\uB824\uACE0?"], ["\uC774\uB808", "\uBB3C\uC5B4\uBCF4\uC790."], { note: "bait" }, { cam: 1 }, { lb: 0 }],
    c5e_mid: [{ lb: 1 }, ["\uC774\uB808", "\uBC1C\uC790\uAD6D\uC774\uC57C. \uB9E8\uBC1C."], ["\uCC0C", "\uD558\uB098\uB9CC \uC788\uC5B4. \uAC14\uB2E4\uAC00 \uC548 \uB3CC\uC544\uC628 \uBC1C\uC790\uAD6D."], { w: 0.7 }, ["\uCC0C", '\u2026\uC606\uC5D0 \uC791\uC740 \uAE00\uC528. "\uAE08\uBC29 \uAC08\uAC8C."'], { lb: 0 }],
    c5h_in: [{ lb: 1 }, { put: [{ id: "gr", s: "granny", x: 66, n: "idle", f: -1 }] }, { cam: { x: 36, y: -54, t: 1.8, z: 1.06 } }, { w: 0.8 }, ["\uD560\uB9E4", "\uB9C8\uC9C0\uB9C9 \uAD6D\uBB3C\uC774\uB2E4."], ["\uCC0C", "\uD560\uB9E4, \uC5EC\uAE30\uAE4C\uC9C0 \uC654\uC5B4?"], ["\uD560\uB9E4", "\uC904\uC774 \uC5EC\uAE30\uAE4C\uC9C0 \uC654\uC73C\uB2C8\uAE4C. \uB124 \uC904\uC740 \uC548 \uB193\uC558\uB2E4. \uD56D\uAD6C\uC5D0\uC11C\uBD80\uD130 \uD55C \uBC88\uB3C4."], { w: 0.9 }, ["\uC774\uB808", "\uD560\uB9E4. \uC5C4\uB9C8 \uB9CC\uB0AC\uC5B4."], { w: 0.8 }, ["\uD560\uB9E4", "\u2026\uBB50\uB77C\uB514."], ["\uC774\uB808", "\uADF8\uB0A0 \uC904, \uD560\uB9E4\uAC00 \uB193\uC740 \uAC70 \uC544\uB2C8\uB798."], ["\uC774\uB808", "\uC5C4\uB9C8\uAC00 \uC790\uB978 \uAC70\uC57C. \uD560\uB9E4\uAE4C\uC9C0 \uB538\uB824 \uC62C\uAE4C \uBD10. \uC904 \uB05D\uC774 \uCE7C\uB85C \uC798\uB824 \uC788\uC5C8\uC5B4."], { w: 2.4 }, ["\uD560\uB9E4", "\u2026\uC190\uC774 \uAC00\uBCBC\uC6CC\uC9C4 \uAC8C."], { w: 1.6 }, ["\uD560\uB9E4", "\uB3C5\uD55C \uAC83."], { w: 1.6 }, ["\uD560\uB9E4", "\uAC14\uB2E4 \uC640\uB77C. \uAD6D \uB053\uC5EC \uB193\uC744\uAC8C. \uC138 \uADF8\uB987."], { note: "cut" }, { cam: 1 }, { goal: "\uBD88\uAC00\uC5D0 \uC549\uC790" }, { lb: 0 }],
    r_5h: [{ lb: 1 }, { hold: "sit" }, { cam: { x: 10, y: -60, t: 2.4, z: 1.08 } }, { w: 1.6 }, ["\uCC0C", "\uC774\uB808\uC57C. \uB098 \uD560 \uB9D0 \uC788\uC5B4."], ["\uC774\uB808", "\uD574."], { w: 1 }, ["\uCC0C", "\uC800 \uB2EC\uC774 \uAE4C\uB531\uD558\uBA74 \uB098\uB3C4 \uAE4C\uB531\uD574. \uB0B4\uAC00 \uD754\uB4E4\uB9AC\uBA74 \uC800\uAC83\uB3C4 \uD754\uB4E4\uB9AC\uACE0."], ["\uCC0C", "\uC7AC\uBD09\uC0AC\uAC00 \uADF8\uB7AC\uC796\uC544. \uB204\uAC00 \uC544\uC8FC \uAC00\uAE4C\uC774\uC11C \uB124 \uD0A4\uB97C \uC7AC\uACE0 \uC788\uB2E4\uACE0."], { w: 1.6 }, ["\uCC0C", "\u2026\uC544\uB2C8\uB2E4. \uB05D\uB098\uACE0 \uB9D0\uD560\uAC8C."], ["\uC774\uB808", "\uC9C0\uAE08 \uD574\uB3C4 \uB3FC."], ["\uCC0C", "\uB05D\uB098\uACE0."], { w: 1.4 }, ["\uC774\uB808", "\uCC0C."], ["\uCC0C", "\uC751."], ["\uC774\uB808", "\uB108 \uBB3C\uC5D0 \uBE60\uC9C0\uBA74 \uB0B4\uAC00 \uAC74\uC838. \uADF8\uAC74 \uC815\uD574\uC9C4 \uAC70\uC57C."], { w: 1.8 }, ["\uCC0C", "\uCC0C\uB294 \uC548 \uAC00\uB77C\uC549\uC544. \uBC14\uBCF4\uC57C."], { w: 1.6 }, { hold: 0 }, { cam: 1 }, { fn: "afterrest" }, { lb: 0 }],
    b5_take: [{ lb: 1 }, { w: 0.5 }, ["\uB09A\uC2DC\uAFBC", "\uADF8\uB798. \uB2E4\uB4E4 \uADF8\uB7EC\uB354\uB77C."], { fn: "takerod" }, { hold: "sit" }, { cam: { x: 0, y: -60, t: 2, z: 1.15 } }, { w: 1.8 }, ["\uC774\uB808", "\uD558\uB098\uB9CC. \uD558\uB098\uB9CC \uB354 \uB09A\uACE0."], { sfx: "reel" }, { w: 1 }, ["\uC774\uB808", "\u2026"], { cam: { x: 0, y: -130, t: 4 } }, { w: 2.2 }, { cap: "\uC5C4\uB9C8\uB294 \uC9D1\uC73C\uB85C \uB3CC\uC544\uAC14\uB2E4.\n\uBE68\uB798\uB294 \uADF8\uB300\uB85C \uAC78\uB824 \uC788\uC5C8\uB2E4." }, { cap: "\uADF8\uD574\uC5D0\uB3C4 \uBE44\uB294 \uC624\uC9C0 \uC54A\uC558\uB2E4." }, ["\uC774\uB808", "\uD558\uB098\uB9CC \uB354."], { w: 0.8 }, ["\uC774\uB808", "\uB531 \uD558\uB098\uB9CC\u2026"], { w: 0.6 }, { sfx: "zzi" }, { shake: 0.5 }, ["\uCC0C", "\uC774\uB808\uC57C. \u2026\uC774\uB808\uC57C! \uC815\uC2E0 \uCC28\uB824! \uC544\uC9C1 \uC548 \uC7A1\uC558\uC5B4!"], { hold: 0 }, { cam: 1 }, { fn: "takeoff" }, { lb: 0 }],
    // ── 결말: 바다가 비가 되어 내려온다 ──
    ending: [{ lb: 1 }, { black: "", t: 1 }, { fn: "endset" }],
    end_radio: [{ lb: 1 }, { cam: { x: 70, y: -60, t: 0 } }, { put: [{ id: "cl", s: "sora", x: 70, n: "idle", f: -1 }] }, { w: 1 }, ["\uB77C\uB514\uC624", "\uC624\uB298\uC758 \uB0A0\uC528\uC785\uB2C8\uB2E4. \uC800\uB294 \uAE30\uC0C1 \uCE90\uC2A4\uD130 \uB9D1\uC74C\uC785\uB2C8\uB2E4."], { w: 0.8 }, ["\uB77C\uB514\uC624", "\uC804\uAD6D\u2026"], { w: 1.6 }, ["\uB77C\uB514\uC624", "\uC5B4."], { w: 1.2 }, { sfx: "splash" }, { fall: 0.12 }, { w: 1.2 }, ["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\u2026\uBC29\uAE08 \uBB50\uAC00 \uB5A8\uC5B4\uC84C\uB294\uB370."], { hold: 0 }, { fall: 0.4 }, { bgm: "end" }, { w: 1 }, ["\uB77C\uB514\uC624", "\uBE44\uAC00."], { w: 0.9 }, ["\uB77C\uB514\uC624", "\uBE44\uAC00 \uC635\uB2C8\uB2E4."], { fall: 1 }, { fn: "rainon" }, { sea: { to: 0.55, t: 12 } }, { cam: { x: 90, y: -190, t: 6 } }, { w: 4.2 }, { fn: "comedown" }, { w: 3.4 }, { cap: "\uBC14\uB2E4\uB294 \uBB34\uB108\uC9C0\uC9C0 \uC54A\uACE0,\n\uD55C \uBC29\uC6B8\uC529 \uB0B4\uB824\uC654\uB2E4." }, { cam: { x: 180, y: -120, t: 6 } }, { w: 2.4 }, { sfx: "horn" }, { w: 1.2 }, { sfx: "horn" }, { w: 1.2 }, { sfx: "horn" }, { w: 1 }, ["\uB9C9\uB0B4 \uC120\uC6D0 \uB2EC\uC218", "\uC138 \uBC88! \uC138 \uBC88 \uC6B8\uB838\uC5B4\uC694! \uB9CC\uC120\uC774\uC5D0\uC694!"], { put: [{ id: "ds", s: "dalsu", x: 20, n: "idle", f: 1 }] }, { go: { id: "ds", x: 420, v: 120 } }, { sea: { to: 0, t: 9 } }, { w: 3.6 }, { cap: "\uBE44\uB294 \uC774\uB808 \uB3D9\uC548 \uB0B4\uB838\uB2E4.", w: 1 }, { black: "", t: 1 }, { fn: "home" }],
    home: [{ lb: 1 }, { org: 1 }, { cam: { x: -60, y: -56, t: 0 } }, { w: 1 }, { walk: -52 }, { w: 0.4 }, ["\uC774\uB808", "\uBE68\uB798."], { w: 0.4 }, ["\uC774\uB808", "\uBE68\uB798 \uAC77\uC5B4\uC57C \uB418\uB294\uB370."], { walk: -52 }, { cam: { x: -120, y: -56, t: 2.4 } }, { hold: "cast", hd: 1.2 }, { w: 1.4 }, { hold: "bow", hl: 0 }, { w: 1.4 }, ["\uC774\uB808", "\u2026\uB2E4 \uC816\uC5C8\uB124."], { hold: 0 }, { w: 2.6 }, { org: 1 }, { put: [{ id: "mom", s: "mom", x: -150, n: "idle", f: 1, al: 0, fd: 1 }] }, { cam: { x: -50, y: -54, t: 3.4, z: 1.08 } }, { w: 1.6 }, ["", "\uBE44 \uC624\uBA74 \uAC77\uC73C\uB77C\uB2C8\uAE4C."], { w: 2 }, { hold: "up" }, { w: 1.2 }, { hold: 0 }, { go: { id: "mom", x: -40, v: 34 } }, { until: "mom" }, { w: 1 }, ["\uC5C4\uB9C8", "\uB2A6\uC5C8\uC9C0."], { w: 1 }, ["\uC774\uB808", "\uD558\uB098 \uB0A8\uAE30\uACE0 \uC62C\uB77C\uC628\uB2E4\uBA70."], { w: 1.2 }, ["\uC5C4\uB9C8", "\uC751. \uD558\uB098 \uB0A8\uACA8 \uB450\uACE0 \uC654\uC5B4."], { w: 0.7 }, ["\uC5C4\uB9C8", "\uC5C4\uB9C8\uAC00 \uC81C\uC77C \uC798\uD558\uB294 \uAC70."], { w: 1.6 }, ["\uC774\uB808", "\u2026"], { w: 0.6 }, ["\uC774\uB808", "\uC5BC\uAD74 \uC816\uC5C8\uC5B4. \uB2E6\uC544."], { fn: "towel" }, { sfx: "grab" }, { put: { id: "mom", n: "kneel" } }, { w: 1.4 }, ["\uC5C4\uB9C8", "\uC774\uAC78 \uC544\uC9C1\uB3C4 \uAC00\uC9C0\uACE0 \uC788\uC5C8\uC5B4?"], ["\uC774\uB808", "\uB9D0\uB824 \uB193\uC73C\uB77C\uBA70."], { w: 2.4 }, { put: { id: "mom", n: "idle" } }, ["\uC5C4\uB9C8", "\uBE68\uB798, \uAC19\uC774 \uAC77\uC790."], { put: { id: "mom", n: "hang", f: 1 } }, { hold: "cast", hd: 1.6, hl: 1 }, { cam: { x: 60, y: -120, t: 9 } }, { w: 5 }, { hold: 0 }, { credits: 1 }],
    post: [{ black: "", t: 1.4 }, { fall: 0 }, { org: 1 }, { put: [{ id: "gr", s: "granny", x: -66, n: "idle", f: 1 }, { id: "mom", s: "mom", x: -32, n: "sit", f: 1 }] }, { face: 1 }, { hold: "sit" }, { fn: "puddle" }, { cam: { x: 0, y: -54, t: 0 } }, { w: 1.4 }, ["\uD560\uB9E4", "\uAD6D \uC2DD\uB294\uB2E4. \uC138 \uADF8\uB987\uC774\uB2E4."], ["\uC5C4\uB9C8", "\uD558\uB098\uB294 \uB204\uAD6C \uAC70\uC608\uC694?"], { w: 1 }, ["\uC774\uB808", "\u2026\uC788\uC5B4. \uCD94\uC704 \uD0C0\uB294 \uC560."], { w: 1.8 }, { cam: { x: 44, y: -30, t: 2.6, z: 1.25 } }, { w: 2.4 }, { sfx: "splash" }, { fn: "zzup" }, { w: 0.7 }, ["\uCC0C", "\uD478\uD558!"], { w: 0.8 }, ["\uCC0C", "\u2026\uBB50\uC57C. \uB2E4 \uB05D\uB0AC\uC5B4?"], { w: 0.8 }, ["\uCC0C", "\uCC0C\uB294 \uC6D0\uB798 \uB5A0\uC624\uB978\uB2E4\uACE0. \uBAB0\uB790\uC5B4?"], { w: 1.6 }, ["\uC774\uB808", "\uC54C\uC558\uC5B4."], { w: 0.4 }, ["\uC774\uB808", "\uC54C\uACE0 \uC788\uC5C8\uC5B4."], { w: 1.8 }, ["\uCC0C", "\uADFC\uB370 \uC774\uB808\uC57C."], ["\uCC0C", "\uC800 \uC704\uC5D0 \uB2EC\uC774\u2026 \uD558\uB098 \uB354 \uC788\uB294\uB370?"], { cam: { x: 30, y: -170, t: 3 } }, { w: 2.8 }, { black: "\uC6D4\uCC99", big: 1, t: 3.4 }, { clear: 1 }]
  };
  Object.assign(C2, {
    c1j_in: [{ lb: 1 }, { cam: { x: 180, y: -130, t: 3 } }, { w: 2.2 }, ["\uCC0C", "\uC800\uAC70 \uC804\uBD80 \uACE0\uB798 \uD55C \uB9C8\uB9AC \uBF08\uC57C?"], ["\uC774\uB808", "\uC9D1\uCC44\uB9CC \uD588\uB300. \uBB3C\uC774 \uC62C\uB77C\uAC08 \uB54C \uB108\uBB34 \uBB34\uAC70\uC6CC\uC11C \uBABB \uB530\uB77C\uAC14\uB2E4\uACE0."], ["\uCC0C", "\u2026\uC5EC\uAE30 \uC549\uC544\uC11C \uC26C\uC5C8\uB2E4 \uAC00\uB294 \uC0AC\uB78C\uC774 \uB9CE\uC558\uB098 \uBD10. \uB09A\uC2DC \uC758\uC790\uAC00 \uC788\uC5B4."], { cam: 1 }, { lb: 0 }],
    c1i_in: [{ lb: 1 }, ["\uC870\uCD98\uBC30", "\uC5B4\uC774, \uD558\uB298 \uB09A\uC2DC\uAFBC! \uC800 \uAE43\uBC1C\uAE4C\uC9C0 \uB204\uAC00 \uBA3C\uC800 \uAC00\uB098 \uB0B4\uAE30\uD560\uAE4C?"], ["\uC774\uB808", "\uBC14\uBE60\uC694."], ["\uC870\uCD98\uBC30", "\uC9C0\uBA74 \uC21C\uC21C\uD788 \uD615\uB2D8\uC774\uB77C\uACE0 \uBD88\uB7EC\uB77C."], ["\uCC0C", "\uB9D0\uB9CC \uAC78\uBA74 \uC5B8\uC81C\uB4E0 \uC2DC\uC791\uD560 \uD0DC\uC138\uB124. \uBB34\uC2DC\uD558\uACE0 \uC9C0\uB098\uAC00\uB3C4 \uB3FC."], { lb: 0 }],
    rw_1: [{ lb: 1 }, ["\uC870\uCD98\uBC30", "\uD558, \uC774\uAC74 \uC2E0\uBC1C \uB048\uC774 \uD480\uB824\uC11C \uADF8\uB798."], ["\uC774\uB808", "\uC7A5\uD654\uC796\uC544\uC694."], { w: 0.5 }, ["\uC870\uCD98\uBC30", "\u2026\uC61B\uB0A0\uC5D0 \uB0B4 \uB3D9\uC0DD\uB3C4 \uADF8\uB807\uAC8C \uBE68\uB790\uC9C0. \uC5F0 \uD558\uB098 \uB4E4\uACE0."], ["\uC870\uCD98\uBC30", "\uADF8\uB0A0\uB3C4 \uB098\uBCF4\uB2E4 \uBA3C\uC800 \uB6F0\uC5C8\uB294\uB370."], { w: 0.9 }, ["\uC870\uCD98\uBC30", "\uB410\uB2E4. \uC790, \uC57D\uC18D\uD55C \uC9C4\uC8FC."], { lb: 0 }],
    rw_3: [{ lb: 1 }, ["\uC870\uCD98\uBC30", "\uAD6C\uB984 \uC704\uC5D0\uC11C\uB3C4 \uC9C0\uB124."], ["\uC870\uCD98\uBC30", "\uC0AC\uC2E4 \uB098\uB3C4 \uC62C\uB77C\uAC00\uB294 \uC911\uC774\uB2E4. \uB3D9\uC0DD \uCC3E\uC73C\uB7EC."], ["\uC774\uB808", "\uCD98\uC0BC\uC774\uC694."], { w: 0.6 }, ["\uC870\uCD98\uBC30", "\u2026\uC774\uB984\uC744 \uAE30\uC5B5\uD558\uB294 \uC0AC\uB78C\uC774 \uC788\uC5C8\uB124. \uB2E4\uB4E4 \uC78A\uC740 \uC904 \uC54C\uC558\uB294\uB370."], { w: 0.8 }, ["\uC870\uCD98\uBC30", "\uC5F0\uC774 \uBCF4\uC774\uBA74 \uC54C\uB824 \uC918. \uAC00\uC624\uB9AC \uBAA8\uC591\uC774\uC57C."], { lb: 0 }],
    rw_4: [{ lb: 1 }, ["\uC870\uCD98\uBC30", "\uD5C9, \uD5C9. \uBB3C\uC18D\uC5D0\uC11C \uB6F0\uB294 \uAC74 \uBC18\uCE59\uC774\uB2E4."], ["\uC774\uB808", "\uCD98\uC0BC\uC774 \uB9CC\uB0AC\uC5B4\uC694?"], { w: 1 }, ["\uC870\uCD98\uBC30", "\uC800\uAE30 \uC6B4\uB3D9\uC7A5\uC5D0. \uC544\uC9C1 \uC5EC\uB35F \uC0B4\uC774\uB354\uB77C."], ["\uC870\uCD98\uBC30", '\uB098\uB294 \uC544\uC800\uC528\uAC00 \uB410\uB294\uB370, \uAC54\uB294 \uB098\uBCF4\uACE0 "\uC544\uC800\uC528, \uC6B0\uB9AC \uD615 \uBABB \uBD24\uC5B4\uC694?" \uD558\uB354\uB77C.'], { w: 1.4 }, ["\uC774\uB808", "\uADF8\uB798\uC11C \uBB50\uB77C\uACE0 \uD588\uC5B4\uC694."], ["\uC870\uCD98\uBC30", "\uBD24\uB2E4\uACE0 \uD588\uC9C0. \uB09A\uC2DC \uC9C4\uC9DC \uBABB\uD558\uB354\uB77C\uACE0."], { w: 1 }, { lb: 0 }],
    rw_again: [["\uC870\uCD98\uBC30", "\uB610 \uC84C\uB2E4. \uD55C \uBC88\uB9CC \uB354!"]],
    c2i_in: [{ lb: 1 }, ["\uCC0C", "\uACE8\uBAA9 \uBD88\uC774 \uB2E4 \uAEBC\uC84C\uB294\uB370, \uD558\uB298\uC5D0\uC11C \uBD88\uBE5B \uD558\uB098\uAC00 \uC654\uB2E4 \uAC14\uB2E4 \uD574."], ["\uC774\uB808", "\uB204\uAC00 \uB0B4\uB824\uB2E4\uBCF4\uB294 \uAC70\uC57C."], ["\uCC0C", "\uC9C0\uBD95 \uBC11\uC73C\uB85C\uB9CC \uAC00\uC790. \uC624\uB798 \uBE44\uCE58\uBA74 \uBC14\uB298\uC774 \uB0B4\uB824\uC62C \uAC83 \uAC19\uC544."], { lb: 0 }],
    c2j_in: [["\uCC0C", "\uBC14\uB2E5\uC774 \uD1B5\uC9F8\uB85C \uC5BC\uC74C\uC774\uC57C. \uBA48\uCD94\uB824\uACE0 \uD558\uC9C0 \uB9D0\uACE0 \uBBF8\uB044\uB7EC\uC838!"]],
    c3i_in: [{ lb: 1 }, { cam: { x: 120, y: -60, t: 2.4 } }, { w: 1.6 }, ["\uCC0C", "\uAD6C\uB984\uC5D0 \uC6C5\uB369\uC774\uAC00 \uACE0\uC5EC \uC788\uC5B4. \uB09A\uC2DC \uC758\uC790\uAE4C\uC9C0 \uC788\uACE0."], ["\uC774\uB808", "\uD558\uB098\uB9CC \uB09A\uACE0 \uAC08\uAE4C."], ["\uCC0C", "\u2026\uD558\uB098\uB9CC\uC774\uB2E4?"], { cam: 1 }, { lb: 0 }],
    c3j_in: [["\uCC0C", "\uB2A5\uC120 \uC804\uCCB4\uAC00 \uBC88\uAC1C\uBC2D\uC774\uC57C. \uC904 \uD0C0\uACE0 \uAC08 \uB54C\uB3C4 \uD574\uD30C\uB9AC\uB97C \uD3B4 \uB46C."]],
    c4i_in: [{ lb: 1 }, ["\uC870\uCD98\uBC30", "\uC654\uB0D0. \uD559\uAD50 \uB4B7\uC0B0 \uC9C0\uB984\uAE38\uC740 \uB0B4\uAC00 \uC81C\uC77C \uC798 \uC54C\uC9C0."], ["\uCC0C", "\uC774 \uC544\uC800\uC528\uB294 \uBB3C\uC18D\uAE4C\uC9C0 \uB530\uB77C\uC654\uB124."], { lb: 0 }],
    c4j_in: [{ lb: 1 }, { cam: { x: 100, y: 60, t: 2.6 } }, { w: 1.8 }, ["\uC774\uB808", "\uB3D9\uB124 \uC6B0\uBB3C\uC774\uC57C. \uC81C\uC77C \uAE4A\uC740 \uB370."], ["\uCC0C", "\uBC14\uB2E5\uC5D0 \uB3D9\uC804\uC774 \uBC18\uC9DD\uC5EC. \uB204\uAC00 \uC18C\uC6D0\uC744 \uBE4C\uC5C8\uB098 \uBD10."], { cam: 1 }, { lb: 0 }],
    c5i_in: [{ lb: 1 }, ["\uCC0C", "\uB2EC\uC774 \uC790\uAFB8 \uC774\uCABD\uC744 \uBE44\uCDB0. \uCC3E\uACE0 \uC788\uB294 \uAC83 \uAC19\uC544."], ["\uC774\uB808", "\uBB58?"], { w: 0.8 }, ["\uCC0C", "\u2026\uB098\uB97C."], { lb: 0 }],
    c5j_in: [["\uCC0C", "\uBC1F\uC744 \uB370\uAC00 \uD558\uB098\uB3C4 \uC5C6\uC5B4. \uC804\uBD80 \uC904\uC774\uC57C."], ["\uC774\uB808", "\uC904\uC774\uBA74 \uB410\uC5B4."]]
  });
  Object.assign(GOAL, { "1j": "\uACE0\uB798 \uBF08\uB97C \uD0C0\uACE0 \uC5B8\uB355\uC744 \uB118\uC790", "1i": "\uBD80\uB450 \uAC70\uB9AC\uB97C \uC9C0\uB098 \uC218\uB85C\uB85C \uAC00\uC790", "2i": "\uD558\uB298\uC758 \uBD88\uBE5B\uC744 \uD53C\uD574 \uACE8\uBAA9\uC744 \uC9C0\uB098\uC790", "2j": "\uC5BC\uC74C\uAE38\uC744 \uBBF8\uB044\uB7EC\uC838 \uB0B4\uB824\uAC00\uC790", "3i": "\uAD6C\uB984 \uC704\uC5D0\uC11C \uC7A0\uAE50 \uC26C\uC5B4 \uAC00\uC790", "3j": "\uBC88\uAC1C \uB2A5\uC120\uC744 \uB118\uC790", "4i": "\uD559\uAD50 \uB4B7\uC0B0\uC744 \uB118\uC790", "4j": "\uC6B0\uBB3C \uBC11\uC73C\uB85C \uB0B4\uB824\uAC00\uC790", "5i": "\uB2EC\uBE5B\uC5D0 \uB4E4\uD0A4\uC9C0 \uC54A\uACE0 \uC9C0\uB098\uAC00\uC790", "5j": "\uC904\uB9CC \uD0C0\uACE0 \uAC74\uB108\uC790" });
  var S2 = { well: '"\uC774\uB808 \uC5C4\uB9C8 \uB2E4\uB140\uAC10. \uC774\uB808\uAC00 \uAC74\uAC15\uD558\uAC8C \uD574 \uC8FC\uC138\uC694. \uC774\uB808\uAC00 \uAC74\uAC15\uD558\uAC8C \uD574 \uC8FC\uC138\uC694. \uC774\uB808\uAC00"  \uC5F4\uB450 \uBC88 \uC801\uD600 \uC788\uB2E4.', shoes: '"\uD55C \uC9DD\uC744 \uCC3E\uC2B5\uB2C8\uB2E4. \uC67C\uBC1C. \uBE68\uAC04 \uC7A5\uD654. \uC5EC\uC12F \uC0B4."', bus: '"\uC6B0\uC0B0 \uAC00\uC838\uAC00\uC138\uC694. \uB3CC\uB824\uC8FC\uB7EC \uC624\uC2E4 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB9AC\uACA0\uC2B5\uB2C8\uB2E4. \uC6B4\uC804\uAE30\uC0AC."', whale: '"\uACE0\uB798 \uBF08\uC5D0 \uC62C\uB77C\uAC00\uC9C0 \uB9C8\uC2DC\uC624. \uC790\uACE0 \uC788\uC744 \uC218\uB3C4 \uC788\uC74C."', canal: '"\uC774 \uBB3C\uC740 \uC804\uBD80 \uBE44\uB85C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC544\uAEF4 \uB4DC\uC138\uC694."', q153: '"\uB300\uAE30\uD45C 153\uBC88\uBD80\uD130\uB294 \uB0B4\uB144 \uC720\uC6D4\uC5D0 \uC624\uC138\uC694."', tailor: '"\uCE58\uC218: \uC791\uB144\uBCF4\uB2E4 \uB124 \uD47C \uAE38\uAC8C. \uBAA8\uC790\uB294 \uAE4A\uAC8C. \uC5BC\uAD74\uC740 \uD544\uC694 \uC5C6\uC74C."', wall: '"\uC774\uB808 \uC654\uB2E4 \uAC10."  \uADF8 \uBC11\uC5D0, \uB2E4\uB978 \uAE00\uC528\uB85C. "\uC5C4\uB9C8\uB3C4 \uC654\uB2E4 \uAC10."', moon: '"\uAE08\uBC29 \uAC08\uAC8C."', rope: '"\uC904\uC740 \uB450 \uBC88 \uAC10\uACE0 \uD55C \uBC88 \uC811\uB294\uB2E4. \uADF8\uB798\uC57C \uB193\uC744 \uB54C \uB193\uC744 \uC218 \uC788\uB2E4."', stage: '"\uCD9C\uC5F0\uC790 \uC8FC\uC758: \uB099\uCC30\uB41C \uB4A4\uC5D0\uB294 \uB9D0\uD558\uC9C0 \uB9C8\uC138\uC694."', last: '"\uD558\uB098\uB9CC \uB354 \uB09A\uACE0 \uC774 \uAE00\uC744 \uB9C8\uC800 \uC4F0\uACA0\uB2E4."  \uB4A4\uB294 \uC5C6\uB2E4.' };

  // web/src/story3.js
  Object.assign(GOAL, { "1k": "\uB9CC\uC120\uD638 \uBC30 \uC18D\uC744 \uAC00\uB85C\uC9C8\uB7EC \uC9C0\uB098\uAC00\uC790", "1l": "\uC18C\uAE08\uBC2D\uC744 \uAC74\uB108 \uB4F1\uB300 \uBC11\uC73C\uB85C \uAC00\uC790", "2k": "\uB2EC \uB3C4\uC7A5 \uC0C1\uC790\uAC00 \uC2E4\uB9AC\uB294 \uACF3\uC744 \uCC3E\uC790", "2l": "\uAC1D\uC11D\uC744 \uC9C0\uB098 \uBB34\uB300 \uB4A4\uB85C \uAC00\uC790", "3k": "\uC1A1\uC2E0\uD0D1\uC744 \uC62C\uB77C \uAD6C\uB984\uC744 \uB118\uC790", "3l": "\uC5F0\uB4E4\uC774 \uBAA8\uC774\uB294 \uBC14\uB78C\uC744 \uD0C0\uACE0 \uAC00\uC790", "4k": "\uC7A5\uD130\uB97C \uC9C0\uB098 \uBB3C\uC0B4 \uCABD\uC73C\uB85C \uAC00\uC790", "4l": "\uBB36\uC5EC \uC788\uB294 \uBC30\uB97C \uC9C0\uB098\uAC00\uC790", "5k": "\uAC70\uAFB8\uB85C \uC120 \uB4F1\uB300\uB97C \uC62C\uB77C\uAC00\uC790", "5l": "\uB09A\uC2DC\uAFBC\uC758 \uBC29\uC744 \uC9C0\uB098\uAC00\uC790" });
  MEMO.push(["salt", 1, "\uC18C\uAE08\uBC2D \uBC1C\uC790\uAD6D: \uD560\uB9E4\uB294 \uC904\uC744 \uC954 \uCC44 \uBD80\uB450 \uB05D\uAE4C\uC9C0 \uB04C\uB824\uAC14\uB2E4. \uC904\uC774 \uB04A\uAE34 \uC790\uB9AC\uC5D0\uC11C \uBA48\uCDC4\uB2E4."], ["back", 2, "\uB2EC \uC190\uB2D8\uC774 \uC0C1\uC790\uB97C \uB3CC\uB824\uBCF4\uB0B8 \uC801\uC774 \uC788\uB2E4. \uC548\uC5D0 \uBC25\uD480\uC774 \uBB3B\uC740 \uB3C4\uC2DC\uB77D\uC774 \uC788\uC5C8\uB2E4."], ["shop", 4, "\uC7A5\uD130 \uC678\uC0C1 \uC7A5\uBD80: \uC5C4\uB9C8\uB294 \uC5F4\uB450 \uD574 \uB3D9\uC548 \uB450 \uC0AC\uB78C \uBAAB \uCC2C\uAC70\uB9AC\uB97C \uC0C0\uB2E4."], ["room", 5, "\uB09A\uC2DC\uAFBC\uC5D0\uAC8C\uB3C4 \uC9D1\uC5D0\uC11C \uAE30\uB2E4\uB9AC\uB294 \uC544\uC774\uAC00 \uC788\uC5C8\uB2E4."]);
  MEMO.sort((a, b) => a[1] - b[1]);
  Object.assign(S2, { ship: '"\uB9CC\uC120\uD638 \uBC43\uC18D. \uACE0\uAE30 \uCE78\uC5D0\uC11C \uB0AE\uC7A0 \uC790\uC9C0 \uB9D0 \uAC83. \uB2EC\uC218\uC57C, \uB108 \uB9D0\uC774\uB2E4."', deck: '"\uD56D\uD574 \uC77C\uC9C0. \uC720\uC6D4 \uC2ED\uC0BC\uC77C. \uBB3C \uB4E4\uC5B4\uC624\uBA74 \uBC14\uB85C \uB72C\uB2E4. \uBC43\uACE0\uB3D9 \uC904\uC5D0 \uAE30\uB984 \uCCD0 \uB458 \uAC83."', salt: '"\uBE44 \uC624\uBA74 \uC18C\uAE08 \uB2E4 \uB179\uC73C\uB2C8 \uC9C0\uBD95 \uB36E\uC744 \uAC83."  \uC9C0\uBD95\uC740 \uC5F4\uB450 \uD574\uC9F8 \uC811\uD600 \uC788\uB2E4.', back: '"\uBC18\uD488. \uC0AC\uC720: \uBB3C\uAC74\uC774 \uC790\uAFB8 \uC5C4\uB9C8\uB77C\uACE0 \uBD80\uB984. \uBC25\uC740 \uBA39\uC5EC\uC11C \uBCF4\uB0C4."', seat: '"\uAC00 \uC5F4 \uC2ED\uC774 \uBC88. \uC608\uC57D\uC11D. \uC774\uB984: \uB2EC."', radio: '"\uBC29\uC1A1 \uC6D0\uACE0. \uC624\uB298 \uC804\uAD6D \uB9D1\uC74C. (\uB2E4\uC74C \uC7A5) \uBE44\uAC00 \uC635\uB2C8\uB2E4. \uBE44\uAC00 \uC635\uB2C8\uB2E4. \uBE44\uAC00"  \uC5F0\uC2B5\uD55C \uC790\uAD6D\uC774 \uAE4C\uB9E3\uB2E4.', kite: '"\uC5F0\uC744 \uCC3E\uB294 \uBD84\uAED8. \uBC14\uB78C\uC774 \uC5EC\uAE30\uB85C \uB2E4 \uBAA8\uC785\uB2C8\uB2E4. \uCC9C\uCC9C\uD788 \uACE0\uB974\uC138\uC694."', shop1: '"\uC678\uC0C1 \uC7A5\uBD80. \uC774\uB808 \uC5C4\uB9C8: \uD30C \uD55C \uB2E8, \uB450\uBD80 \uD55C \uBAA8, \uACC4\uB780 \uB458."', shop2: '"\uC678\uC0C1 \uC7A5\uBD80. \uC774\uB808 \uC5C4\uB9C8: \uBBF8\uC5ED \uD55C \uC90C, \uACC4\uB780 \uB458. \uC0DD\uC77C\uC774\uB77C\uACE0 \uD568."', shop3: '"\uC678\uC0C1 \uC7A5\uBD80. \uC774\uB808 \uC5C4\uB9C8: \uACC4\uB780 \uB458. \uB9E4\uBC88 \uB458. \uC65C \uB458\uC774\uB0D0 \uBB3C\uC73C\uB2C8, \uD558\uB098\uB294 \uC62C \uC0AC\uB78C \uAC70\uB77C\uACE0."', tower: '"\uB4F1\uB300\uB294 \uB3CC\uC544\uC624\uB77C\uACE0 \uCF1C\uB294 \uBD88\uC774\uB2E4."  \uAE00\uC528\uAC00 \uAC70\uAFB8\uB85C \uC801\uD600 \uC788\uB2E4.', room1: '"\uCCAB \uBC88\uC9F8. \uB450 \uBC88\uC9F8. \uC138 \uBC88\uC9F8. \u2026\uC0AC\uCC9C \uBC88\uC9F8\uBD80\uD130\uB294 \uC138\uC9C0 \uC54A\uC74C."', room2: '\uC11C\uD230 \uAE00\uC528. "\uC544\uBE60 \uC5B8\uC81C \uC640?"' });
  Object.assign(C2, {
    c1k_in: [{ lb: 1 }, { cam: { x: 110, y: -40, t: 2.4 } }, { w: 1.6 }, ["\uCC0C", "\uBB3C\uAE38\uC774 \uBC30 \uC18D\uC73C\uB85C \uC774\uC5B4\uC9C0\uB124. \uB2EC\uC218\uAC00 \uB2E6\uB358 \uADF8 \uBC30\uC57C?"], ["\uC774\uB808", "\uB9CC\uC120\uD638. \uADF8\uB0A0 \uBB3C\uC774 \uBE60\uC838\uC11C \uBABB \uB5B4\uC5B4."], ["\uCC0C", "\uBC43\uACE0\uB3D9 \uC138 \uBC88 \uC6B8\uB9AC\uBA74 \uB9CC\uC120\uC774\uB7AC\uC9C0."], ["\uC774\uB808", "\uC81C\uC77C \uBA3C\uC800 \uB4E4\uB9B4 \uAC70\uB77C\uACE0 \uD588\uC5B4. \uC6B0\uB9AC \uC9D1\uC774 \uC81C\uC77C \uB192\uC73C\uB2C8\uAE4C."], { cam: 1 }, { lb: 0 }],
    c1k_mid: [["\uCC0C", "\uC120\uC7A5 \uC77C\uC9C0\uC57C. \uBB3C \uCC3E\uC73C\uB7EC \uD558\uB298\uB85C \uAC14\uB300."], ["\uC774\uB808", "\uB3CC\uC544\uC624\uB294 \uAE38\uC740 \uC548 \uC801\uD600 \uC788\uB124."]],
    c1k_out: [{ lb: 1 }, { w: 0.3 }, ["\uCC0C", "\uBC43\uACE0\uB3D9 \uC904\uC774 \uC544\uC9C1 \uC788\uC5B4. \uB2F9\uACA8 \uBCFC\uAE4C?"], { hold: "throw", hl: 0, hd: 0.5 }, { sfx: "reel" }, { w: 1.2 }, { hold: 0 }, ["\uCC0C", "\u2026\uC548 \uC6B8\uB824."], ["\uC774\uB808", "\uB9CC\uC120\uC774 \uC544\uB2C8\uC796\uC544."], { w: 0.6 }, ["\uC774\uB808", "\uBB3C \uB4E4\uC5B4\uC624\uBA74 \uC6B8\uB9B4 \uAC70\uC57C."], { lb: 0 }],
    c1l_in: [{ lb: 1 }, { cam: { x: 140, y: -70, t: 3 } }, { w: 2.2 }, ["\uCC0C", "\uD558\uC597\uB2E4. \uB208\uC774\uC57C?"], ["\uC774\uB808", "\uC18C\uAE08. \uBC14\uB2F7\uBB3C \uB9D0\uB9AC\uB358 \uBC2D\uC774\uC57C."], ["\uCC0C", "\uBB3C\uC774 \uB2E4 \uAC00 \uBC84\uB838\uB294\uB370 \uC9E0\uB9DB\uC740 \uB450\uACE0 \uAC14\uB124."], { cam: 1 }, { lb: 0 }],
    c1l_foot: [{ lb: 1 }, { hold: "bow", hl: 0 }, { w: 1 }, ["\uCC0C", "\uBC1C\uC790\uAD6D\uC774 \uAD73\uC5B4 \uC788\uC5B4. \uADF8\uB0A0 \uB6F0\uC5B4\uAC04 \uC0AC\uB78C\uB4E4 \uAC70\uC57C."], ["\uC774\uB808", "\uB2E4 \uC0B0 \uCABD\uC73C\uB85C \uAC14\uC5B4."], { hold: 0 }, { w: 0.7 }, ["\uCC0C", "\uD558\uB098\uB9CC \uBC18\uB300\uC57C. \uBC14\uB2E4 \uCABD\uC73C\uB85C, \uC9C8\uC9C8 \uB04C\uB9B0 \uAC83\uCC98\uB7FC."], { w: 1 }, ["\uC774\uB808", "\u2026\uC9C0\uD321\uC774 \uC790\uAD6D\uC774 \uC788\uC5B4."], { w: 1.2 }, ["\uCC0C", "\uC544\uB294 \uC0AC\uB78C\uC774\uC57C?"], ["\uC774\uB808", "\uB098\uC911\uC5D0 \uBB3C\uC5B4\uBCFC \uAC70\uC57C."], { note: "salt" }, { lb: 0 }],
    c1l_out: [{ lb: 1 }, { cam: { x: 60, y: -120, t: 2.4 } }, { w: 1.8 }, ["\uCC0C", "\uB4F1\uB300\uB2E4. \uAC00\uAE4C\uC774\uC11C \uBCF4\uB2C8\uAE4C \uC5C4\uCCAD \uD06C\uB124."], ["\uC774\uB808", "\uC904\uC774 \uC800 \uAF2D\uB300\uAE30\uB85C \uB4E4\uC5B4\uAC00."], { cam: 1 }, { lb: 0 }],
    c2k_in: [{ lb: 1 }, { cam: { x: 120, y: -60, t: 2.4 } }, { w: 1.6 }, ["\uCC0C", "\uBC24\uC778\uB370 \uBCA8\uD2B8\uAC00 \uB3CC\uC544\uAC00. \uC804\uBD80 \uC704\uB85C \uC62C\uB77C\uAC00\uB294 \uC9D0\uC774\uC57C."], ["\uC774\uB808", "\uB2EC \uB3C4\uC7A5 \uC0C1\uC790\uB3C4 \uC5EC\uAE30\uC11C \uC2E4\uB838\uC744 \uAC70\uC57C."], { cam: 1 }, { lb: 0 }],
    c2k_back: [{ lb: 1 }, { hold: "bow", hl: 0 }, { w: 0.9 }, ["\uCC0C", "\uC774 \uC0C1\uC790\uB294 \uB0B4\uB824\uC628 \uAC70\uB124? \uBC18\uD488\uC774\uB77C\uACE0 \uC801\uD600 \uC788\uC5B4."], { sfx: "grab" }, { w: 0.8 }, ["\uC774\uB808", "\uB3C4\uC2DC\uB77D\uD1B5\uC774 \uB4E4\uC5B4 \uC788\uC5B4. \uAE68\uB057\uC774 \uBE44\uC6E0\uB124."], ["\uCC0C", "\uBBF8\uB07C\uD55C\uD14C \uBC25\uC744 \uBA39\uC600\uB2E4\uACE0? \uB204\uAC00?"], { hold: 0 }, { w: 1.4 }, ["\uC774\uB808", "\u2026\uBCF4\uC790\uAE30 \uB9E4\uB4ED\uC774, \uB450 \uBC88 \uAC10\uACE0 \uD55C \uBC88 \uC811\uC740 \uAC70\uC57C."], { note: "back" }, { lb: 0 }],
    c2k_out: [["\uCC0C", "\uC544\uAE4C \uADF8 \uB9E4\uB4ED, \uC65C \uADF8\uB807\uAC8C \uC624\uB798 \uBD24\uC5B4?"], ["\uC774\uB808", "\uC544\uB294 \uB9E4\uB4ED\uC774\uB77C\uC11C."]],
    c2l_in: [{ lb: 1 }, ["\uCC0C", "\uAC1D\uC11D\uC774\uB124. \uB2E4\uB4E4 \uBC15\uC218\uB3C4 \uC548 \uCE58\uACE0 \uC549\uC544\uB9CC \uC788\uC5B4."], ["\uC774\uB808", "\uC790\uAE30 \uBC88\uD638 \uB098\uC62C \uB54C\uAE4C\uC9C0\uB294 \uBABB \uC77C\uC5B4\uB098\uB294 \uAC70\uC57C."], { lb: 0 }],
    c2l_lot: [{ lb: 1 }, { cam: { x: 60, y: -80, t: 1.8 } }, { w: 1 }, ["\uACBD\uB9E4\uC0AC", "\uB2E4\uC74C \uBB3C\uAC74! \uC5F4\uB450 \uD574 \uC804 \uC720\uC6D4\uC758 \uBC43\uACE0\uB3D9 \uC18C\uB9AC, \uD55C \uBC88!"], ["\uC549\uC740 \uC190\uB2D8", "\u2026\uC800\uAC70, \uC6B0\uB9AC \uBC30 \uC18C\uB9B0\uB370."], ["\uACBD\uB9E4\uC0AC", "\uC5C6\uC2B5\uB2C8\uAE4C? \uC720\uCC30\uC785\uB2C8\uB2E4! \uBC84\uB9AC\uC138\uC694!"], { w: 0.6 }, { sfx: "horn" }, { w: 1.2 }, ["\uCC0C", "\uC18C\uB9AC\uB3C4 \uD314\uC544?"], ["\uC774\uB808", "\uBC84\uB838\uC73C\uB2C8\uAE4C, \uC774\uC81C \uC544\uBB34 \uB370\uC11C\uB098 \uC6B8\uB9B4 \uC218 \uC788\uACA0\uB124."], { cam: 1 }, { lb: 0 }],
    c2l_out: [["\uCC0C", "\uB9E8 \uC55E\uC904 \uAC00\uC6B4\uB370 \uC790\uB9AC\uB9CC \uBE44\uC5B4 \uC788\uC5B4. \uC608\uC57D\uC11D. \uC774\uB984\uC774 \uB2EC\uC774\uB798."], ["\uC774\uB808", "\uD55C \uBC88\uB3C4 \uC548 \uC654\uB300. \uBB3C\uAC74\uB9CC \uC0AC\uACE0."]],
    c3k_in: [{ lb: 1 }, { cam: { x: 60, y: -170, t: 3.4 } }, { w: 2.6 }, ["\uB77C\uB514\uC624", "\u2026\uC804\uAD6D \uB9D1\uC74C\uC785\uB2C8\uB2E4. \uB0B4\uC77C\uB3C4, \uBAA8\uB808\uB3C4\u2026"], ["\uCC0C", "\uC1A1\uC2E0\uD0D1\uC774\uB2E4. \uB9E4\uC77C \uC544\uCE68 \uB4E3\uB358 \uBC29\uC1A1\uC774 \uC5EC\uAE30\uC11C \uB098\uAC00\uB294 \uAC70\uC600\uC5B4."], ["\uC774\uB808", "\uAF2D\uB300\uAE30\uAE4C\uC9C0 \uAC00\uBA74 \uAD6C\uB984\uC744 \uB118\uC744 \uC218 \uC788\uC5B4."], { cam: 1 }, { lb: 0 }],
    c3k_radio: [{ lb: 1 }, { hold: "bow", hl: 0 }, { w: 0.8 }, ["\uCC0C", '\uC6D0\uACE0 \uBB49\uCE58\uC57C. \uC804\uBD80 \uAC19\uC740 \uB9D0\uB9CC \uC801\uD600 \uC788\uC5B4. "\uBE44\uAC00 \uC635\uB2C8\uB2E4."'], ["\uC774\uB808", "\uC5F0\uC2B5\uD55C \uAC70\uC57C. \uD2C0\uB9B4 \uB0A0\uC744 \uAE30\uB2E4\uB9AC\uBA74\uC11C."], { hold: 0 }, { w: 0.7 }, ["\uCC0C", "\uC6B0\uB9AC\uAC00 \uD2C0\uB9AC\uAC8C \uD574 \uC8FC\uC790."], ["\uC774\uB808", "\uC751."], { lb: 0 }],
    c3k_out: [["\uB77C\uB514\uC624", "\uC624\uB298\uC758 \uB0A0\uC528\uC600\uC2B5\uB2C8\uB2E4. \uB9D1\uC74C\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \u2026\uB05D\uAE4C\uC9C0 \uB4E4\uC5B4 \uC8FC\uC154\uC11C \uAC10\uC0AC\uD569\uB2C8\uB2E4."], ["\uCC0C", "\uACE0\uB9D9\uB2E4\uB294\uB370. \uB4E3\uB294 \uC0AC\uB78C\uC774 \uC788\uB294 \uC904 \uC54C\uC558\uB098 \uBD10."], ["\uC774\uB808", "\uB9E4\uC77C \uB4E4\uC5C8\uC796\uC544."]],
    c3l_in: [{ lb: 1 }, { cam: { x: 140, y: -110, t: 3 } }, { w: 2.2 }, ["\uCC0C", "\uC5F0\uC774\uB2E4. \uC904 \uB04A\uAE34 \uC5F0\uC774 \uC804\uBD80 \uC5EC\uAE30 \uAC78\uB824 \uC788\uC5B4."], ["\uC774\uB808", "\uBC14\uB78C\uC774 \uB3CC\uC544 \uB098\uAC00\uB294 \uB370\uB77C\uC11C \uADF8\uB798. \uC783\uC5B4\uBC84\uB9B0 \uAC74 \uB2E4 \uC5EC\uAE30\uB85C \uC640."], ["\uCC0C", "\u2026\uB098\uB3C4 \uC5B4\uB514\uC11C \uB5A8\uC5B4\uC838 \uB098\uC628 \uAC70\uBA74, \uC774\uB7F0 \uB370\uB85C \uC654\uC5B4\uC57C \uD588\uB098?"], { w: 0.6 }, ["\uC774\uB808", "\uB108\uB294 \uB9C8\uB2F9\uC73C\uB85C \uC654\uC796\uC544."], { cam: 1 }, { lb: 0 }],
    c3l_cb: [{ lb: 1 }, { put: [{ id: "cb", s: "chunbae", x: 56, n: "idle", f: 1 }] }, { cam: { x: 34, y: -60, t: 1.6, z: 1.08 } }, { w: 1 }, ["\uC870\uCD98\uBC30", "\uC654\uB0D0."], ["\uC774\uB808", "\uC5F0 \uCC3E\uC544\uC694?"], ["\uC870\uCD98\uBC30", "\uC0BC\uBC31 \uAC1C\uCBE4 \uB4A4\uC84C\uB294\uB370 \uAC00\uC624\uB9AC\uB294 \uC5C6\uB354\uB77C."], { w: 0.8 }, { put: { id: "cb", f: -1 } }, ["\uC870\uCD98\uBC30", "\uADF8\uB0A0 \uB0B4\uAC00 \uC904\uC744 \uC7A1\uACE0 \uC788\uC5C8\uC5B4. \uCD98\uC0BC\uC774\uAC00 \uC5F0 \uC7A1\uC73C\uB7EC \uB6F0\uC5B4\uAC14\uACE0."], ["\uC870\uCD98\uBC30", "\uC904\uC744 \uB193\uACE0 \uC560\uB97C \uC7A1\uC558\uC5B4\uC57C \uD588\uB294\uB370. \uC5C9\uD0A8 \uAC78 \uD478\uB290\uB77C\uACE0."], { w: 1.4 }, ["\uC774\uB808", "\uC544\uC800\uC528\uAC00 \uB193\uCE5C \uAC70 \uC544\uB2C8\uC5D0\uC694."], ["\uC870\uCD98\uBC30", "\uC54C\uC544. \uC54C\uC544\uB3C4 \uCC3E\uB294 \uAC70\uC57C."], { w: 0.8 }, { cam: 1 }, { lb: 0 }],
    c3l_out: [["\uCC0C", "\uC800 \uC0AC\uB78C, \uB298 \uC6C3\uAE30\uAE30\uB9CC \uD558\uB294 \uC904 \uC54C\uC558\uC5B4."], ["\uC774\uB808", "\uB098\uB3C4 \uBE68\uB798\uB9CC \uD558\uB294 \uC904 \uC54C\uC796\uC544. \uB2E4\uB4E4."]],
    c4k_in: [{ lb: 1 }, { cam: { x: 120, y: -50, t: 2.4 } }, { w: 1.6 }, ["\uCC0C", "\uC7A5\uD130\uC57C. \uC0AC\uB78C\uC740 \uC5C6\uB294\uB370 \uAC00\uAC8C\uB9C8\uB2E4 \uBD88\uC774 \uCF1C\uC838 \uC788\uC5B4."], ["\uC774\uB808", "\uB204\uAC00 \uB9E4\uC77C \uCF1C\uB294 \uAC70\uC57C. \uC7A5 \uBCF4\uB824\uACE0."], { cam: 1 }, { lb: 0 }],
    c4k_shop: [{ lb: 1 }, { hold: "bow", hl: 0 }, { w: 0.9 }, ["\uCC0C", "\uC678\uC0C1 \uC7A5\uBD80\uB9C8\uB2E4 \uC774\uB984\uC774 \uD558\uB098\uC57C. \uC774\uB808 \uC5C4\uB9C8."], ["\uCC0C", "\uACC4\uB780 \uB458. \uACC4\uB780 \uB458. \uACC4\uB780 \uB458."], { hold: 0 }, { w: 1.2 }, ["\uC774\uB808", "\uC5C4\uB9C8\uB294 \uACC4\uB780 \uBABB \uBA39\uC5B4."], { w: 1.4 }, ["\uCC0C", "\u2026\uADF8\uB7FC \uB458 \uB2E4 \uB124 \uAC70\uB124."], { note: "shop" }, { lb: 0 }],
    c4k_out: [["\uCC0C", "\uBC30\uACE0\uD504\uB2E4. \uCC0C\uAC00 \uBC30\uACE0\uD50C \uC218\uB3C4 \uC788\uB098?"], ["\uC774\uB808", "\uC5C4\uB9C8 \uB9CC\uB098\uBA74 \uBC25 \uB2EC\uB77C\uACE0 \uD558\uC790. \uC138 \uADF8\uB987."]],
    c4l_in: [{ lb: 1 }, { cam: { x: 120, y: -130, t: 3 } }, { w: 2.2 }, ["\uCC0C", "\uC800 \uBC30! \uD558\uB298\uC5D0 \uB5A0 \uC788\uC5B4. \uC544\uB2C8, \uBB3C \uC704\uC778\uAC00?"], ["\uC774\uB808", "\uADF8\uB0A0 \uC62C\uB77C\uAC04 \uBC30\uB4E4\uC774\uC57C. \uC5C4\uB9C8\uAC00 \uD558\uB098\uC529 \uBB36\uC5B4 \uB480\uC5B4."], { cam: 1 }, { lb: 0 }],
    c4l_deck: [{ lb: 1 }, { put: [{ id: "sn", s: "seon", x: 52, n: "idle", f: -1 }] }, { cam: { x: 30, y: -56, t: 1.6, z: 1.08 } }, { w: 1 }, ["\uC120\uC7A5", "\uC0AC\uB78C\uC774 \uC654\uAD70. \uC544\uB798\uC5D0\uC11C \uC654\uB098?"], ["\uC774\uB808", "\uB9CC\uC120\uD638 \uC548\uC744 \uC9C0\uB098\uC654\uC5B4\uC694. \uBC43\uACE0\uB3D9\uC774 \uC548 \uC6B8\uB9AC\uB358\uB370\uC694."], ["\uC120\uC7A5", "\uC6B8\uB9B4 \uC77C\uC774 \uC5C6\uC5C8\uC9C0. \uACE0\uAE30 \uC5C6\uC774 \uC6B8\uB9AC\uBA74 \uAC70\uC9D3\uB9D0\uC774\uB2C8\uAE4C."], { w: 0.8 }, ["\uC774\uB808", "\uC81C\uAC00 \uBB3C\uC744 \uB0B4\uB824\uBCF4\uB0B4\uBA74\uC694?"], { w: 1.2 }, ["\uC120\uC7A5", "\uADF8\uB7FC \uB9CC\uC120\uC774\uC9C0. \uBC14\uB2E4\uB97C \uD1B5\uC9F8\uB85C \uC2E3\uACE0 \uB0B4\uB824\uAC00\uB294 \uAC70\uB2C8\uAE4C."], ["\uC120\uC7A5", "\uC138 \uBC88 \uC6B8\uB9AC\uACA0\uB124. \uC57D\uC18D\uD558\uC9C0."], { cam: 1 }, { lb: 0 }],
    c4l_out: [["\uCC0C", "\uC800 \uC904\uB4E4 \uBD10. \uBC30\uB3C4, \uC9D1\uB3C4, \uC6B0\uBB3C\uB3C4. \uC804\uBD80 \uD55C \uC0AC\uB78C\uC774 \uBB36\uC740 \uAC70\uC57C."], ["\uC774\uB808", "\uB450 \uBC88 \uAC10\uACE0, \uD55C \uBC88 \uC811\uACE0."]],
    c5k_in: [{ lb: 1 }, { cam: { x: 100, y: -140, t: 3.2 } }, { w: 2.4 }, ["\uCC0C", "\uB4F1\uB300\uAC00 \uAC70\uAFB8\uB85C \uC11C \uC788\uC5B4. \uBD88\uC774 \uC544\uB798\uB97C \uBE44\uCD94\uACE0."], ["\uC774\uB808", "\uC6B0\uB9AC \uB4F1\uB300\uB791 \uB611\uAC19\uC774 \uC0DD\uACBC\uC5B4."], ["\uCC0C", "\uBE44\uCE5C \uAC70\uC57C. \uC218\uBA74 \uC704\uC5D0\uC11C \uBCF4\uBA74, \uC800\uCABD\uC774 \uBB3C\uC18D\uC774\uB2C8\uAE4C."], { cam: 1 }, { lb: 0 }],
    c5k_room: [{ lb: 1 }, { w: 0.4 }, ["\uCC0C", "\uC5EC\uAE30\uC5D0\uB3C4 \uC5F0\uD544 \uC790\uAD6D\uC774 \uC788\uC5B4. \uD0A4 \uC7AC\uB294 \uAE08\uC774\uC57C."], ["\uC774\uB808", "\uD558\uB098, \uB458\u2026 \uB124 \uAC1C\uC5D0\uC11C \uB04A\uACBC\uC5B4."], { w: 1.2 }, ["\uCC0C", "\uB204\uAD6C \uD0A4\uC9C0? \uC5EC\uAE30 \uC0AC\uB294 \uAC74 \uB09A\uC2DC\uAFBC\uBFD0\uC778\uB370."], { w: 0.8 }, ["\uC774\uB808", "\uB124 \uC0B4\uAE4C\uC9C0\uB294, \uC9D1\uC5D0 \uAC14\uC5C8\uB098 \uBD10."], { lb: 0 }],
    c5k_out: [["\uCC0C", "\uB4F1\uB300\uB294 \uB3CC\uC544\uC624\uB77C\uACE0 \uCF1C\uB294 \uAC70\uC796\uC544. \uC800\uAC74 \uB204\uAD6C\uB354\uB7EC \uC624\uB77C\uB294 \uBD88\uC774\uC57C?"], ["\uC774\uB808", "\uC790\uAE30\uD55C\uD14C \uC624\uB77C\uB294 \uAC70\uACA0\uC9C0."]],
    c5l_in: [{ lb: 1 }, { cam: { x: 120, y: -80, t: 2.6 } }, { w: 1.8 }, ["\uCC0C", "\uC7A1\uC740 \uAC78 \uC804\uBD80 \uAC78\uC5B4 \uB1A8\uC5B4. \uC140 \uC218\uB3C4 \uC5C6\uB124."], ["\uC774\uB808", "\uD558\uB098\uB3C4 \uC548 \uBA39\uC5C8\uC5B4. \uC804\uBD80 \uADF8\uB300\uB85C\uC57C."], ["\uCC0C", "\uBA39\uC73C\uB824\uACE0 \uC7A1\uC740 \uAC8C \uC544\uB2C8\uC5C8\uB098?"], { cam: 1 }, { lb: 0 }],
    c5l_draw: [{ lb: 1 }, { hold: "bow", hl: 0 }, { w: 1 }, ["\uCC0C", "\uADF8\uB9BC\uC774 \uBD99\uC5B4 \uC788\uC5B4. \uBD80\uB450\uB791, \uBC30\uB791, \uBB3C\uACE0\uAE30 \uD55C \uB9C8\uB9AC."], ["\uCC0C", '"\uC544\uBE60 \uC5B8\uC81C \uC640?"'], { hold: 0 }, { w: 1.8 }, ["\uC774\uB808", "\uD55C \uB9C8\uB9AC\uB9CC \uC7A1\uC544\uC11C \uAC00\uB824\uACE0 \uD588\uB358 \uAC70\uC57C."], { w: 1 }, ["\uCC0C", "\uBD88\uC30D\uD574?"], ["\uC774\uB808", "\uC751."], { w: 0.8 }, ["\uC774\uB808", "\uADF8\uB798\uB3C4 \uBC14\uB2E4\uB294 \uB0B4\uB824\uB194\uC57C\uC9C0."], { note: "room" }, { lb: 0 }],
    c5l_out: [{ lb: 1 }, ["\uCC0C", "\uC774\uB808\uC57C. \uB098, \uC800 \uB2EC\uC774 \uC228 \uC26C\uB294 \uC18C\uB9AC\uAC00 \uB4E4\uB824."], ["\uC774\uB808", "\uBB34\uC11C\uC6B0\uBA74 \uC8FC\uBA38\uB2C8\uC5D0 \uB4E4\uC5B4\uAC00 \uC788\uC5B4."], { w: 0.7 }, ["\uCC0C", "\uC544\uB2C8. \uB05D\uAE4C\uC9C0 \uBCFC\uB798."], { lb: 0 }]
  });

  // web/src/story.js
  var T3 = {
    t_move: [["\uCC0C", "\uC624\uB978\uCABD\uC774 \uD56D\uAD6C \uB05D\uC774\uC57C. \uAC00\uC790."]],
    t_jump: [["\uCC0C", "\uC810\uD504\uB294 \uAE38\uAC8C \uB204\uB974\uBA74 \uB354 \uB192\uC774 \uB5A0."], ["\uCC0C", "\uB098\uB294 \uBABB \uD558\uC9C0\uB9CC."]],
    t_atk: [["\uCC0C", "\uB9DD\uB465\uC774\uB2E4. \uBC30\uACE0\uD508 \uB208\uC774\uB124."], ["\uCC0C", "\uC5F0\uB2EC\uC544 \uBCA0\uBA74 \uC138 \uBC88\uC9F8\uAC00 \uC81C\uC77C \uAE4A\uC5B4."]],
    t_dash: [["\uCC0C", "\uD2C8\uC774 \uB113\uC73C\uBA74 \uB300\uC2DC. \uACF5\uC911\uC5D0\uC11C\uB3C4 \uD55C \uBC88 \uB3FC."], ["\uCC0C", "\uB9DE\uAE30 \uC9C1\uC804\uC5D0 \uB300\uC2DC\uD558\uBA74 \uC2DC\uAC04\uC774 \uB298\uC5B4\uC838."]],
    t_hook: [["\uCC0C", "\uC800 \uACE0\uB9AC \uBCF4\uC774\uC9C0? \uB09A\uC2EF\uC904\uC744 \uB358\uC838."], ["\uCC0C", "\uB204\uB974\uACE0 \uC788\uC73C\uBA74 \uB9E4\uB2EC\uB9AC\uACE0, \uB5BC\uBA74 \uB0A0\uC544\uAC00."]],
    t_pull: [["\uCC0C", "\uAC08\uB9E4\uAE30\uB294 \uC904\uB85C \uB09A\uC544\uC11C \uB04C\uC5B4\uB0B4\uB824!"]],
    t_crab: [["\uCC0C", "\uC800 \uB4DC\uB7FC\uD1B5, \uC55E\uC5D0\uC11C\uB294 \uC548 \uB6AB\uB824."], ["\uCC0C", "\uC904\uB85C \uAC78\uC5B4\uC11C \uBC97\uACA8 \uBC84\uB824."]],
    t_parry: [["\uCC0C", "\uB188\uB4E4 \uBB34\uAE30\uAC00 \uB178\uB797\uAC8C \uBC88\uCA4D\uC77C \uB54C \uC788\uC9C0?"], ["\uCC0C", "\uADF8 \uC21C\uAC04 \uB09A\uC2EF\uC904\uC744 \uB358\uC838. \uADF8\uAC8C \uCC54\uC9C8\uC774\uC57C."], ["\uCC0C", "\uBE68\uAC04 \uBC88\uCA4D\uC784\uC740 \uBABB \uBC1B\uC544. \uADF8\uAC74 \uD53C\uD574."]],
    t_puffer: [["\uCC0C", "\uBCF5\uC5B4\uB294 \uB54C\uB9AC\uBA74 \uB0A0\uC544\uAC00\uC11C \uD130\uC838."], ["\uCC0C", "\uB0A8\uD55C\uD14C \uB0A0\uB824 \uBCF4\uB0B4\uB77C\uACE0."]],
    t_gal: [["\uCC0C", "\uAC08\uCE58 \uBB34\uC0AC\uC57C. \uC55E\uC5D0\uC11C \uB9C9 \uCE58\uBA74 \uB9C9\uC544 \uBC84\uB824."], ["\uCC0C", "\uBC88\uCA4D\uC77C \uB54C \uCC54\uC9C8!"]],
    t_jelly: [["\uCC0C", "\uD574\uD30C\uB9AC\uB294 \uC228 \uC26C\uB4EF\uC774 \uC804\uAE30\uB97C \uB0B4. \uC274 \uB54C \uCCD0."]],
    t_train: [["\uCC0C", "\uC120\uB85C \uC6B8\uB9B0\uB2E4. \uC704\uB85C!"]],
    t_ray: [["\uCC0C", "\uAC00\uC624\uB9AC \uCD1D\uC54C\uB3C4 \uCC54\uC9C8\uB85C \uB3CC\uB824\uBCF4\uB0BC \uC218 \uC788\uC5B4."]],
    t_seah: [["\uCC0C", "\uCC3D \uB4E0 \uD574\uB9C8\uB124. \uB2EC\uB824\uC624\uAE30 \uC804\uC5D0 \uAF2D \uBA48\uCE6B\uD574."]],
    t_angler: [["\uCC0C", "\uC800 \uBD88\uBE5B \uB530\uB77C\uAC00\uC9C0 \uB9C8."], ["\uCC0C", "\u2026\uAC19\uC740 \uBD88\uBE5B\uB07C\uB9AC \uBBF8\uC548\uD558\uC9C0\uB9CC."]],
    t_hooker: [["\uCC0C", "\uC800\uAC74 \uBB3C\uACE0\uAE30\uAC00 \uC544\uB0D0."], ["\uCC0C", "\uBC14\uB298\uC774 \uB09A\uC2EF\uC904\uC744 \uC785\uACE0 \uAC77\uACE0 \uC788\uC5B4."]],
    c1_reward: [["\uCC0C", "\uC4F8 \uB9CC\uD55C \uBBF8\uB07C\uB2E4. \uD3EC\uC7A5\uB9C8\uCC28\uC5D0\uC11C \uCC44\uBE44\uC5D0 \uB2EC \uC218 \uC788\uC5B4."]],
    c1b_in: [["\uCC0C", "\uBC30 \uBB34\uB364\uC774\uB124. \uB2E4\uB4E4 \uBB3C\uC774 \uB3CC\uC544\uC62C \uC904 \uC54C\uACE0 \uBC84\uD2F0\uB2E4 \uC774\uB807\uAC8C \uB410\uB300."], ["\uC774\uB808", "\uB3CC\uC544\uC62C \uAC70\uC57C."], ["\uCC0C", "\u2026\uADF8 \uB9D0\uB3C4 \uB2E4\uB4E4 \uD588\uB300."]],
    c1_end: [["\uC774\uB808", "\uC904\uC774\uB2E4."], ["\uCC0C", "\uC5B4\uB514?"], ["\uC774\uB808", "\uD558\uB298\uC5D0\uC11C \uB4F1\uB300\uAE4C\uC9C0. \uC800\uB807\uAC8C \uAD75\uC740 \uAC74 \uCC98\uC74C \uBD10."]],
    c1b_out: [["\uCC0C", "\uBC8C\uC368 \uD574\uAC00 \uC84C\uB124. \uC624\uB298\uC740 \uC5EC\uAE30\uC11C \uC798\uAE4C?"], ["\uC774\uB808", "\uC870\uAE08\uB9CC \uB354."], ["\uCC0C", "\uADF8 \uB9D0 \uC81C\uC77C \uC2EB\uC5B4\uD558\uB294 \uC0AC\uB78C \uB204\uAD6C\uB354\uB77C."], ["\uC774\uB808", "\u2026\uC5C4\uB9C8."]],
    c1c_in: [["\uCC0C", "\uBC24\uC5D0 \uBCF4\uB2C8\uAE4C \uD558\uB298\uC774 \uC9C4\uC9DC \uBC14\uB2E4 \uAC19\uB2E4."], ["\uC774\uB808", "\uC9C4\uC9DC \uBC14\uB2E4\uC57C."], ["\uCC0C", "\uC544. \uB9DE\uB2E4."]],
    c1c_out: [["\uCC0C", "\uB4F1\uB300 \uBD88\uC774 \uCF1C\uC838 \uC788\uC5B4. \uC9C0\uD0A4\uB294 \uC0AC\uB78C\uB3C4 \uC5C6\uB294\uB370."]],
    c2c_in: [["\uCC0C", "\uACBD\uB9E4\uC7A5 \uC9C0\uD558\uAC00 \uD1B5\uC9F8\uB85C \uC218\uC870\uC57C!"], ["\uC774\uB808", "\uC228\uC740 \uC26C\uC5B4\uC9C0\uB124."], ["\uCC0C", "\uD558\uB298\uC5D0\uC11C \uB5A8\uC5B4\uC9C4 \uBB3C\uC774\uB77C \uADF8\uB798. \uC5EC\uAE30 \uBB3C\uC740 \uC0AC\uB78C\uC744 \uAE30\uC5B5\uD558\uAC70\uB4E0."], ["\uCC0C", "\u2026\uC774\uB7F0 \uAC74 \uC5B4\uB514\uC11C \uB4E4\uC5C8\uC9C0, \uB098?"]],
    c2c_out: [["\uCC0C", "\uC704\uC5D0\uC11C \uC22B\uC790 \uC138\uB294 \uC18C\uB9AC\uAC00 \uB4E4\uB824."]],
    c3c_in: [["\uCC0C", "\uBCC4\uC774 \uADF8\uBB3C\uC5D0 \uAC78\uB824 \uC788\uC5B4. \uC774\uAC78 \uB9D0\uB824\uC11C \uD30C\uB294 \uAC70\uC57C?"], ["\uC774\uB808", "\uC190\uB300\uC9C0 \uB9C8. \uB728\uAC70\uC6B8\uAC78."], ["\uCC0C", "\uBCC4\uC774?"], ["\uC774\uB808", "\uB0A8\uC758 \uAC70\uB2C8\uAE4C."]],
    c3c_out: [["\uCC0C", "\uC800\uAE30 \uC5ED\uC774 \uC788\uC5B4. \uAD6C\uB984 \uC704\uC5D0. \uC9C4\uC9DC \uC885\uC810\uC774\uB124."]],
    c4c_in: [["\uCC0C", "\uBB3C\uC18D\uC778\uB370 \uB178\uC744\uC774 \uC9C0\uB124."], ["\uC774\uB808", "\uADF8\uB0A0 \uC800\uB141\uC774 \uC544\uC9C1 \uC548 \uB05D\uB09C \uAC70\uC57C."]],
    c5c_in: [["\uCC0C", "\uD558\uB298\uC774 \uBE68\uAC1C. \uC800 \uB2EC, \uC544\uAE4C\uBCF4\uB2E4 \uCEE4\uC84C\uC9C0?"], ["\uC774\uB808", "\uAC00\uAE4C\uC6CC\uC9C4 \uAC70\uC57C."], ["\uCC0C", "\u2026\uC788\uC796\uC544, \uB098 \uC790\uAFB8 \uC800\uCABD\uC73C\uB85C \uAE30\uC6B8\uC5B4."]],
    c2_mid: [["\uCC0C", "\uD558\uB298\uC5D0\uC11C \uB5A8\uC5B4\uC9C4 \uAC78 \uC5EC\uAE30\uC11C \uD310\uB2E4\uB354\uB2C8, \uC2E0\uBC1C\uB9CC \uCC9C \uCF24\uB808\uB124."], ["\uC774\uB808", "\uD55C \uC9DD\uC529\uC774\uC57C. \uC804\uBD80."]],
    c2b_in: [["\uCC0C", "\uC73C, \uCD94\uC6CC. \uB098 \uC5BC\uBA74 \uAC00\uB77C\uC549\uB294\uB370."], ["\uC774\uB808", "\uCC0C\uAC00 \uAC00\uB77C\uC549\uC73C\uBA74 \uC5B4\uB5BB\uAC8C \uB3FC?"], ["\uCC0C", "\uBAB0\uB77C. \uCC0C\uD55C\uD14C \uADF8\uB7F0 \uAC70 \uBB3B\uB294 \uAC70 \uC544\uB0D0."]],
    c2b_out: [["\uCC0C", "\uB9DD\uCE58 \uC18C\uB9AC \uB4E4\uB824? \uC774 \uC2DC\uAC04\uC5D0 \uACBD\uB9E4\uB97C \uD55C\uB2E4\uACE0?"]],
    c3_mid: [["\uCC0C", "\uC5ED \uC774\uB984\uC774 \uB2E4 \uC9C0\uC6CC\uC84C\uB124. \uC885\uC810\uB9CC \uB0A8\uC558\uC5B4."], ["\uC774\uB808", "\uC885\uC810\uC774 \uC5B4\uB518\uB370."], ["\uCC0C", "\uC704."]],
    c3b_in: [["\uCC0C", "\uC640. \uAD6C\uB984 \uC704\uB2E4."], ["\uCC0C", "\uC774\uB808\uC57C, \uC800\uAE30 \uB2EC. \uBC29\uAE08 \uC6C0\uC9C1\uC774\uC9C0 \uC54A\uC558\uC5B4?"], ["\uC774\uB808", "\uB2EC\uC740 \uC6D0\uB798 \uC6C0\uC9C1\uC5EC."], ["\uCC0C", "\uC544\uB2C8. \uAE4C\uB531\uD588\uB2E4\uACE0."]],
    c3b_out: [["\uCC0C", "\uB9C9\uCC28\uAC00 \uC628\uB2E4. \uC800\uAC70 \uD0C0\uBA74 \uBABB \uB0B4\uB824\uC640."], ["\uC774\uB808", "\uC54C\uC544."]],
    c4b_in: [["\uCC0C", "\uC5EC\uAE34 \uBE5B\uC774 \uC5C6\uC5B4. \uB098\uB9CC \uCF1C\uC838 \uC788\uB124."], ["\uC774\uB808", "\uB4E0\uB4E0\uD558\uB2E4."], ["\uCC0C", "\u2026\uADF8\uB7F0 \uB9D0 \uD558\uC9C0 \uB9C8. \uC774\uC0C1\uD558\uAC8C \uB5A8\uB9AC\uB2C8\uAE4C."]],
    c4b_out: [["\uCC0C", "\uB2E4\uC2DC \uBC1D\uC544\uC9C4\uB2E4. \uC800 \uB108\uBA38\uC5D0 \uBC2D\uC774 \uC788\uC5B4. \uBC14\uB2E4\uBC2D."], ["\uC774\uB808", "\uC5C4\uB9C8 \uBC2D\uC774\uC57C."]],
    c4c_out: [["\uCC0C", "\uC904\uC774 \uC804\uBD80 \uC800 \uC0AC\uB78C\uD55C\uD14C \uBB36\uC5EC \uC788\uC5B4."]],
    c5_mid: [["\uCC0C", "\uC774\uB808\uC57C."], ["\uC774\uB808", "\uC751."], ["\uCC0C", "\uC800 \uB2EC, \uB098\uB791 \uB2EE\uC558\uC5B4."]],
    c5b_in: [["\uCC0C", "\uB0A8\uC758 \uB09A\uC2DC \uAC00\uBC29 \uC18D\uC5D0 \uB4E4\uC5B4\uC628 \uAE30\uBD84\uC774\uC57C."], ["\uC774\uB808", "\uB9DE\uC544. \uAC00\uBC29 \uC18D\uC774\uC57C."]],
    t_urch: [["\uCC0C", "\uC131\uAC8C\uC57C. \uCE7C\uB85C \uCE58\uBA74 \uB124 \uC190\uB9CC \uC544\uD30C."], ["\uCC0C", "\uC904\uB85C \uAC78\uAC70\uB098, \uBCBD\uC5D0 \uBC15\uAC8C \uB9CC\uB4E4\uC5B4."]],
    t_flyf: [["\uCC0C", "\uB0A0\uCE58 \uB5BC! \uC9C0\uB098\uAC08 \uB54C \uB9DE\uCDB0\uC11C \uBCA0."]],
    t_pot: [["\uCC0C", "\uD56D\uC544\uB9AC\uC5D0 \uBB38\uC5B4\uAC00 \uB4E4\uC5C8\uC5B4. \uB69C\uAED1 \uC5F4\uB9B4 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB9AC\uB4E0\uAC00, \uC904\uB85C \uBF51\uC544."]],
    t_snip: [["\uCC0C", "\uBE68\uAC04 \uC904\uC774 \uBA48\uCD94\uBA74 \uC3F4. \uBA48\uCD94\uB294 \uC21C\uAC04\uC774 \uCC54\uC9C8\uC774\uC57C."]],
    t_turt: [["\uCC0C", "\uAC70\uBD81\uC774 \uB4F1\uC740 \uD0C0\uB3C4 \uB3FC. \uC21C\uD574. \uC55E\uC5D0\uB9CC \uC548 \uC11C\uBA74."]],
    t_eelg: [["\uCC0C", "\uBAA8\uB798\uAC00 \uB4E4\uC369\uC774\uBA74 \uBE44\uCF1C. \uBC11\uC5D0\uC11C \uC62C\uB77C\uC640."]],
    t_valve: [["\uCC0C", "\uC800\uAE30 \uBE68\uAC04 \uBC38\uBE0C \uBCF4\uC774\uC9C0? \uC55E\uC5D0 \uC11C\uC11C \uACF5\uACA9\uD558\uBA74 \uB3CC\uC544\uAC00."], ["\uCC0C", "\uC800 \uC55E \uCCA0\uBB38\uC774 5\uCD08 \uB3D9\uC548\uB9CC \uC5F4\uB824. \uB3CC\uB9AC\uC790\uB9C8\uC790 \uB6F0\uC5B4!"]],
    t_neon: [["\uCC0C", "\uAC04\uD310\uC740 \uBC1F\uC744 \uC218 \uC788\uC5B4. \uADFC\uB370 \uC624\uB798 \uC11C \uC788\uC73C\uBA74 \uC904\uC774 \uD480\uB824. \uAE5C\uBE61\uC774\uBA74 \uB6F0\uC5B4!"]],
    t_cart: [["\uCC0C", "\uC218\uB808\uC5D0 \uC62C\uB77C\uD0C0. \uAC00\uB9CC\uC788\uC5B4\uB3C4 \uAD74\uB7EC\uAC08 \uAC70\uC57C."], ["\uCC0C", "\u2026\uBA48\uCD94\uB294 \uAC74 \uC7A5\uB2F4 \uBABB \uD574."]],
    t_cannon: [["\uCC0C", "\uC800 \uD1B5 \uC18D\uC73C\uB85C \uB4E4\uC5B4\uAC00. \uC810\uD504\uD558\uBA74 \uC3D8\uC544 \uC904 \uAC70\uC57C."]],
    t_bub: [["\uCC0C", "\uBC29\uC6B8 \uC548\uC740 \uC228\uC774 \uD3B8\uD574. \uC88C\uC6B0\uB85C \uBAB0 \uC218 \uC788\uC5B4. \uB098\uC62C \uB550 \uC810\uD504."]],
    t_tide: [["\uCC0C", "\uB2EC\uC774 \uB2F9\uAE38 \uB54C\uB294 \uBAB8\uC774 \uAC00\uBCBC\uC6CC\uC838. \uC228 \uB4E4\uC774\uC26C\uB294 \uC18C\uB9AC \uB4E4\uB9AC\uC9C0?"]],
    t_doll: [["\uCC0C", "\u2026\uC774\uB808\uC57C. \uC800\uAC70, \uB108\uC57C."], ["\uC774\uB808", "\uB098 \uC544\uB0D0."], ["\uCC0C", "\uB4F1\uC5D0 \uC2E4\uC774 \uC788\uC5B4. \uD558\uB298\uB85C."]],
    c1d_in: [["\uCC0C", "\uBB3C\uD0F1\uD06C \uB3D9\uB124\uB2E4. \uB2E4\uB4E4 \uBE44 \uBC1B\uC73C\uB824\uACE0 \uD558\uB098\uC529 \uC62C\uB824\uB1A8\uB300."], ["\uC774\uB808", "\uBE44\uC5C8\uB124."], ["\uCC0C", "\uC5F4\uB450 \uD574\uC9F8\uB2C8\uAE4C."]],
    c1d_out: [["\uCC0C", "\uD0F1\uD06C\uB9C8\uB2E4 \uC774\uB984\uC744 \uC368 \uB1A8\uB354\uB77C. \uBB3C \uC624\uBA74 \uC790\uAE30 \uAC70\uB77C\uACE0."]],
    c2d_in: [["\uCC0C", "\uC2DC\uC7A5 \uC9C0\uBD95\uC774\uC57C. \uBC11\uC5D0\uC11C \uAC04\uD310 \uCF1C\uB294 \uC0AC\uB78C\uC774 \uBC15\uC790\uB97C \uD0C0\uB098 \uBD10."]],
    c2d_mid: [["\uCC0C", "\uC637\uC9D1 \uBD88\uC774 \uCF1C\uC838 \uC788\uB124. \uC774 \uC2DC\uAC04\uC5D0."]],
    c3d_in: [["\uCC0C", "\uD654\uBB3C\uC120\uC774\uB798. \uC0AC\uB78C \uB9D0\uACE0 \uC9D0\uB9CC \uC62C\uB77C\uAC00\uB294 \uAE38."], ["\uC774\uB808", "\uC0AC\uB78C\uB3C4 \uC9D0\uC774\uC5C8\uACA0\uC9C0. \uC800 \uC704\uC5D0\uC11C \uBCF4\uBA74."]],
    c3d_out: [["\uCC0C", "\uAD6C\uB984 \uBC11\uC774 \uBC8C\uC368 \uC800\uB807\uAC8C \uBA40\uC5B4."]],
    c4d_in: [["\uCC0C", "\uB9CC\uAD6D\uAE30\uAC00 \uAC78\uB824 \uC788\uC5B4. \uC6B4\uB3D9\uD68C \uB0A0\uC774\uC5C8\uAD6C\uB098."], ["\uC774\uB808", "\u2026\uB9DE\uC544. \uB098 \uB2EC\uB9AC\uAE30 \uC5F0\uC2B5\uD588\uC5C8\uC5B4."]],
    c4d_out: [["\uCC0C", "\uACC4\uC8FC \uBC14\uD1B5\uC774 \uC544\uC9C1 \uD2B8\uB799\uC5D0 \uC788\uB354\uB77C. \uC8FC\uC6CC \uC62C\uAE4C \uD558\uB2E4\uAC00 \uB480\uC5B4."], ["\uC774\uB808", "\uC798\uD588\uC5B4. \uC544\uC9C1 \uC548 \uB05D\uB09C \uAC70\uB2C8\uAE4C."]],
    c5d_in: [["\uCC0C", "\uB2EC \uADF8\uB298\uC774\uC57C. \uC5EC\uAE34 \uC790\uAFB8 \uBAB8\uC774 \uB5A0."], ["\uC774\uB808", "\uB2F9\uAE30\uB294 \uAC70\uC9C0. \uC704\uC5D0\uC11C."], ["\uCC0C", "\uB098\uB3C4\u2026 \uAC00\uB054 \uD655 \uB2F9\uACA8\uC838. \uC774\uC0C1\uD558\uC9C0?"]],
    low: [["\uCC0C", "\uD53C \uB9CE\uC774 \uD758\uB9B0\uB2E4. \uAD6D\uBB3C \uB9C8\uC154!"]],
    die1: [["\uCC0C", "\u2026\uAD1C\uCC2E\uC544. \uB2E4\uC2DC \uB358\uC9C0\uBA74 \uB3FC."]]
  };
  var C = {
    m1_in: [{ lb: 1 }, { focus: "boss" }, { w: 0.6 }, ["\uAC74\uC774", "\uD615\uC544, \uC800\uAC70 \uBA39\uB294 \uAC70\uC57C?"], ["\uBB3C\uC774", "\uB0B4\uAC00 \uD615\uC774\uB77C\uB2C8\uAE4C. \uADF8\uB9AC\uACE0 \uC800\uAC74 \uC0AC\uB78C\uC774\uC57C."], ["\uAC74\uC774", "\uADF8\uB7FC \uBA39\uB294 \uAC70\uB124."], { focus: 0 }, ["\uCC0C", "\uC7E4\uB124 \uBC30\uACE0\uD30C\uC11C \uB208\uC774 \uB4A4\uC9D1\uD614\uC5B4."], ["\uC774\uB808", "\uD55C \uB188\uC529 \uC640. \uC544\uB2C8\uBA74 \uAC19\uC774 \uC640\uB3C4 \uB418\uACE0."], { roar: 1 }, { w: 0.5 }, { lb: 0 }],
    m1_out: [{ lb: 1 }, { w: 0.6 }, ["\uAC74\uC774", "\uC84C\uB2E4\u2026"], ["\uBB3C\uC774", "\uBC14\uB2E4\uAC00 \uAC00\uACE0 \uB098\uC11C \uBB58 \uBA39\uC5B4 \uBCF8 \uC801\uC774 \uC5C6\uC5B4\uC11C \uADF8\uB798."], ["\uC774\uB808", "\uD56D\uAD6C \uC548\uCABD \uD3EC\uC7A5\uB9C8\uCC28. \uB0B4 \uC774\uB984 \uB300."], ["\uAC74\uC774", "\uACF5\uC9DC\uC57C?"], ["\uC774\uB808", "\uC678\uC0C1\uC774\uC57C. \uBC14\uB2E4 \uB3CC\uC544\uC624\uBA74 \uAC1A\uC544."], { w: 0.6 }, ["\uBB3C\uC774", "\u2026\uC5B8\uC81C \uB3CC\uC544\uC624\uB294\uB370?"], ["\uC774\uB808", "\uB0B4\uAC00 \uAC00\uC9C0\uB7EC \uAC00\uB294 \uC911\uC774\uC57C."], { lb: 0 }],
    m2_in: [{ lb: 1 }, { focus: "boss" }, { w: 0.7 }, ["\uB9CC\uBCF5", "\u2026\uBB38 \uB2EB\uC544."], ["\uCC0C", "\uCC38\uCE58\uAC00 \uB9D0\uC744 \uD574!"], ["\uB9CC\uBCF5", "\uBB38 \uB2EB\uC73C\uB77C\uACE0. \uB0C9\uAE30 \uB098\uAC00\uC796\uC544."], { focus: 0 }, ["\uC774\uB808", "\uC9C0\uB098\uAC00\uAE30\uB9CC \uD560\uAC8C."], ["\uB9CC\uBCF5", "\uB2E4\uB4E4 \uADF8\uB7AC\uC5B4. \uB098\uAC08 \uB54C \uAF2D \uBB38 \uC5F4\uC5B4 \uB193\uACE0 \uAC00\uB354\uB77C."], { roar: 1 }, { w: 0.5 }, { lb: 0 }],
    m2_out: [{ lb: 1 }, { w: 0.7 }, ["\uB9CC\uBCF5", "\u2026\uB530\uB73B\uD558\uB124. \uB9DE\uC73C\uB2C8\uAE4C."], ["\uB9CC\uBCF5", "\uC800 \uC548\uC5D0 \uC788\uB294 \uC0C1\uC790\uB4E4, \uC774\uB984\uD45C \uBD24\uC5B4? \uD574\uB9C8\uB2E4 \uAC19\uC740 \uC190\uB2D8\uC774 \uB9E1\uAE30\uB294 \uBB3C\uAC74\uC774\uC57C."], ["\uCC0C", "\uBB34\uC2A8 \uBB3C\uAC74\uC778\uB370?"], ["\uB9CC\uBCF5", "\uC0AC\uB78C \uD558\uB098 \uB4E4\uC5B4\uAC08 \uD06C\uAE30. \uD55C \uD574\uC5D0 \uD558\uB098\uC529. \uD574\uB9C8\uB2E4 \uC870\uAE08\uC529 \uCEE4\uC838."], { w: 0.9 }, ["\uC774\uB808", "\u2026\uC190\uB2D8 \uC774\uB984\uC740."], ["\uB9CC\uBCF5", "\uB2EC \uBAA8\uC591 \uB3C4\uC7A5."], { lb: 0 }],
    m3_in: [{ lb: 1 }, { focus: "boss" }, { w: 0.7 }, ["\uCC0C", "\uC5F0\uC774\uB2E4! \uB204\uAC00 \uAC00\uC624\uB9AC\uD55C\uD14C \uC5F0\uC744 \uBB36\uC5B4 \uB1A8\uC5B4."], ["\uC774\uB808", "\uBB36\uC740 \uAC8C \uC544\uB2C8\uC57C. \uC800 \uC5F0, \uC904\uC774 \uB04A\uC5B4\uC838 \uC788\uC796\uC544."], ["\uC774\uB808", "\uAC00\uC624\uB9AC\uAC00 \uC8FC\uC6CC\uC11C \uC5C5\uACE0 \uB2E4\uB2C8\uB294 \uAC70\uC57C."], ["\uCC0C", "\uC65C?"], ["\uC774\uB808", "\uC783\uC5B4\uBC84\uB9B0 \uC560\uAC00 \uCC3E\uC73C\uB7EC \uC62C\uAE4C \uBD10."], { focus: 0 }, { roar: 1 }, { w: 0.5 }, { lb: 0 }],
    m3_out: [{ lb: 1 }, { w: 0.6 }, ["\uCC0C", '\uC5F0\uC5D0 \uC774\uB984\uC774 \uC788\uC5B4. "\uC0BC\uD559\uB144 \uC774\uBC18 \uC870\uCD98\uC0BC".'], ["\uC774\uB808", "\u2026\uC870\uCD98\uBC30 \uB3D9\uC0DD\uC774\uB2E4."], { w: 0.7 }, ["\uC774\uB808", "\uC5EC\uAE30 \uB458\uAC8C. \uC8FC\uC778\uC774 \uC704\uC5D0 \uC788\uC73C\uB2C8\uAE4C \uB124\uAC00 \uB370\uB824\uB2E4\uC918."], { sfx: "gull" }, ["\uCC0C", "\uC54C\uC544\uB4E4\uC5C8\uB098 \uBD10. \uC62C\uB77C\uAC04\uB2E4."], { lb: 0 }],
    m4_in: [{ lb: 1 }, { bgm: 0 }, { focus: "boss" }, { w: 1.2 }, ["\uC791\uB144\uC758 \uC774\uB808", "\uC654\uB124. \uC62C\uD574 \uAC70."], ["\uCC0C", "\uB9D0\uB3C4 \uD574\u2026"], ["\uC791\uB144\uC758 \uC774\uB808", "\uB108\uB3C4 \uC5C4\uB9C8\uD55C\uD14C \uAC00\uB294 \uAC70\uC9C0. \uAC00 \uBD10\uC57C \uC18C\uC6A9\uC5C6\uC5B4. \uD55C\uB208\uC5D0 \uC54C\uC544\uBD10."], { w: 0.7 }, ["\uC791\uB144\uC758 \uC774\uB808", "\uB098\uB294 \uC6C3\uB294 \uBC95\uC744 \uD2C0\uB838\uB300. \uADF8 \uC804 \uC560\uB294 \uBAA8\uC790\uB97C \uBC97\uC5C8\uACE0. \uADF8 \uC804 \uC560\uB294 \uD0A4\uAC00 \uBAA8\uC790\uB790\uACE0."], { focus: 0 }, ["\uC774\uB808", "\uB098\uB294 \uC9C4\uC9DC\uC57C."], ["\uC791\uB144\uC758 \uC774\uB808", "\uB2E4\uB4E4 \uADF8\uB807\uAC8C \uBC30\uC6CC."], { w: 0.6 }, ["\uC791\uB144\uC758 \uC774\uB808", "\uADF8\uB7FC \uBCF4\uC5EC \uC918. \uC9C4\uC9DC\uB294 \uBB50\uAC00 \uB2E4\uB978\uC9C0."], { lb: 0 }],
    m4_out: [{ lb: 1 }, { w: 1.1 }, ["\uC791\uB144\uC758 \uC774\uB808", "\u2026\uC544. \uC544\uD504\uBA74 \uC228\uC744 \uCC38\uB294\uAD6C\uB098. \uB098\uB294 \uADF8\uAC70 \uC548 \uBC30\uC6E0\uC5B4."], { w: 0.8 }, ["\uC774\uB808", "\uC5C4\uB9C8\uAC00 \uBB50\uB77C\uACE0 \uD588\uC5B4. \uB108\uD55C\uD14C."], ["\uC791\uB144\uC758 \uC774\uB808", '"\uBC25\uC740 \uBA39\uACE0 \uC654\uB2C8."'], { w: 1.1 }, ["\uC791\uB144\uC758 \uC774\uB808", "\uAC00\uC9DC\uC778 \uAC70 \uC54C\uBA74\uC11C, \uBC25\uC740 \uCC28\uB824 \uC8FC\uB354\uB77C. \uC804\uBD80 \uD55C \uADF8\uB987\uC529."], { w: 1.2 }, ["\uC774\uB808", "\uC2E4, \uB04A\uC5B4 \uC904\uAE4C."], ["\uC791\uB144\uC758 \uC774\uB808", "\uB04A\uC73C\uBA74 \uB09C \uBB50\uAC00 \uB418\uB294\uB370?"], ["\uC774\uB808", "\uBAB0\uB77C. \uB124\uAC00 \uC815\uD574."], { w: 0.9 }, { sfx: "snap" }, { w: 0.9 }, ["\uC791\uB144\uC758 \uC774\uB808", "\u2026\uAC00\uBCBC\uC6CC."], ["\uCC0C", "\uC5B4\uB514 \uAC08 \uAC70\uC57C?"], ["\uC791\uB144\uC758 \uC774\uB808", "\uC6B4\uB3D9\uD68C. \uB2EC\uB9AC\uAE30 \uC5F0\uC2B5\uC740 \uD588\uAC70\uB4E0. \uB124 \uAC70\uB97C \uBC30\uC6CC\uC11C."], { note: "doll" }, { lb: 0 }],
    m5_in: [{ lb: 1 }, { focus: "boss" }, { w: 0.7 }, ["\uD558\uB098\uB9CC\uB354", "\uD558\uB098\uB9CC \uB354."], ["\uCC0C", "\uC800\uAC70, \uD314\uC774 \uBA87 \uAC1C\uC57C\u2026"], ["\uD558\uB098\uB9CC\uB354", "\uD558\uB098\uB9CC \uB354. \uD558\uB098\uB9CC \uB354. \uD558\uB098\uB9CC \uB354."], { focus: 0 }, ["\uC774\uB808", "\uC26C\uB294 \uBC14\uB298\uAFBC\uC774 \uADF8\uB7AC\uC9C0. \uD558\uB098\uB9CC \uB354 \uD558\uB2E4\uAC00 \uBC14\uB298\uB9CC \uB0A8\uB294\uB2E4\uACE0."], ["\uCC0C", "\uADF8\uB7FC \uC800\uAC74 \uD55C \uC0AC\uB78C\uC774 \uC544\uB2C8\uB124."], ["\uC774\uB808", "\uBABB \uB193\uC740 \uC190\uB4E4\uC774\uC57C. \uC804\uBD80."], { roar: 1 }, { w: 0.5 }, { lb: 0 }],
    m5_out: [{ lb: 1 }, { w: 0.8 }, ["\uD558\uB098\uB9CC\uB354", "\uD558\uB098\uB9CC\u2026"], ["\uC774\uB808", "\uADF8\uB9CC\uD574\uB3C4 \uB3FC."], { w: 1 }, ["\uD558\uB098\uB9CC\uB354", "\u2026"], ["\uD558\uB098\uB9CC\uB354", "\uB204\uAC00 \uADF8 \uB9D0\uC744 \uD574 \uC8FC\uAE38 \uAE30\uB2E4\uB838\uC5B4."], { w: 0.8 }, ["\uCC0C", "\uC190\uC774 \uD558\uB098\uC529 \uD3B4\uC9C0\uACE0 \uC788\uC5B4."], { lb: 0 }],
    c1_laundry: [{ lb: 1 }, { w: 0.4 }, { hold: "up" }, ["\uCC0C", "\uC800 \uBE68\uB798, \uC5B8\uC81C \uAC77\uC744 \uAC70\uC57C?"], ["\uC774\uB808", "\uBE44 \uC624\uBA74."], ["\uCC0C", "\uC5F4\uB450 \uD574\uC9F8 \uC548 \uC654\uB294\uB370."], ["\uC774\uB808", "\uADF8\uB7EC\uB2C8\uAE4C."], { hold: 0 }, { w: 0.5 }, { walk: 70 }, { w: 0.3 }, ["\uCC0C", "\uC624\uB298\uB3C4 \uD558\uB298\uC5D0 \uC904 \uB358\uC9C8 \uAC70\uC9C0?"], ["\uC774\uB808", "\uC751."], ["\uCC0C", "\uD55C \uBC88\uB3C4 \uC785\uC9C8 \uC5C6\uC5C8\uC796\uC544."], { sfx: "fall" }, { drop: "taewak", dx: 46 }, { w: 0.9 }, { shake: 0.5 }, { sfx: "splash" }, { w: 0.6 }, ["\uCC0C", "\u2026\uBB50\uC57C, \uC800\uAC70. \uD558\uB298\uC5D0\uC11C \uB5A8\uC5B4\uC84C\uC5B4."], { walk: 26 }, { hold: "bow", hl: 0 }, { w: 0.9 }, ["\uC774\uB808", "\uD14C\uC641\uC774\uC57C."], ["\uC774\uB808", "\uC5C4\uB9C8 \uAC70."], ["\uCC0C", "\uC7A0\uAE50. \uC5F4\uB450 \uD574 \uC804 \uAC70\uC796\uC544. \uADF8\uB7F0\uB370 \uC65C\u2014"], { hold: "idle" }, ["\uC774\uB808", "\uC816\uC5B4 \uC788\uC5B4."], { w: 1.1 }, { hold: "up" }, { moon: 1 }, { w: 1.4 }, ["\uC774\uB808", "\uC544\uC9C1 \uC800 \uC704\uC5D0 \uC788\uC5B4."], { hold: 0 }, { title: 1 }, { lb: 0 }],
    c1b_door: [],
    b1_in: [{ lb: 1 }, { focus: "boss" }, { w: 0.7 }, ["\uCC0C", "\uB4F1\uB300\uAC00\u2026 \uAC78\uC5B4 \uB2E4\uB140."], { roar: 1 }, { w: 0.9 }, { focus: 0 }, ["\uC774\uB808", "\uBE44\uCF1C. \uADF8 \uC904\uC5D0 \uBCFC\uC77C \uC788\uC5B4."], { lb: 0 }],
    b1_out: [{ lb: 1 }, { w: 1 }, ["\uCC0C", "\uB4F1\uB300 \uC548\uC5D0 \uC77C\uC9C0\uAC00 \uC788\uC5B4. \uB9C8\uC9C0\uB9C9 \uC7A5\uC774\uC57C."], { sfx: "letter" }, ["\uC77C\uC9C0", '"\uC904\uC740 \uBC14\uB2E4\uC5D0\uC11C \uC62C\uB77C\uC628 \uAC8C \uC544\uB2C8\uB2E4."'], ["\uC77C\uC9C0", '"\uC704\uC5D0\uC11C \uB0B4\uB824\uC654\uB2E4."'], ["\uC77C\uC9C0", '"\uB204\uAC00 \uBC14\uB2E4\uB97C \uB09A\uC558\uB2E4."'], { w: 0.6 }, { hold: "up" }, { moon: 1 }, { w: 1 }, ["\uCC0C", "\u2026\uBC14\uB2E4\uB97C, \uB09A\uC544?"], ["\uC774\uB808", "\uADF8\uB7FC \uB09A\uC2EF\uB300\uB3C4 \uC788\uACA0\uB124."], { hold: 0 }, ["\uCC0C", "\uB108 \uC9C0\uAE08 \uBB34\uC2A8 \uC0DD\uAC01 \uD558\uB294\uC9C0 \uC54C \uAC83 \uAC19\uC740\uB370 \uD558\uC9C0 \uB9C8."], ["\uC774\uB808", "\uC62C\uB77C\uAC00\uC790."], { lb: 0 }, { note: "log" }, { to: "i1" }],
    c2_in: [{ lb: 1 }, { w: 0.4 }, ["\uCC0C", "\uD558\uB298 \uC218\uC0B0\uC2DC\uC7A5. \uC704\uC5D0\uC11C \uB5A8\uC5B4\uC9C0\uB294 \uAC74 \uB2E4 \uC5EC\uAE30\uB85C \uBAA8\uC778\uB300."], ["\uC774\uB808", "\uD14C\uC641\uC774 \uC5B4\uB514\uC11C \uB5A8\uC5B4\uC84C\uB294\uC9C0 \uC544\uB294 \uC0AC\uB78C\uB3C4 \uC788\uACA0\uC9C0."], ["\uCC0C", "\uC5EC\uAE30 \uC0AC\uB78C\uB4E4\uC740 \uACF5\uC9DC\uB85C \uC548 \uC54C\uB824 \uC918."], ["\uC774\uB808", "\uACF5\uC9DC\uB85C \uC548 \uBB3C\uC5B4\uBCFC \uAC70\uC57C."], { lb: 0 }],
    b2_in: [{ lb: 1 }, { focus: "boss" }, { w: 0.6 }, ["\uACBD\uB9E4\uC0AC", "\uC790, \uC624\uB298\uC758 \uB9C8\uC9C0\uB9C9 \uBB3C\uAC74!"], ["\uACBD\uB9E4\uC0AC", "\uC816\uC740 \uD14C\uC641 \uD558\uB098, \uADF8\uAC78 \uB4E4\uACE0 \uC628 \uC544\uAC00\uC528 \uD558\uB098."], ["\uCC0C", "\uC544\uAC00\uC528\uB3C4 \uD30C\uB294 \uAC70\uC57C?!"], ["\uACBD\uB9E4\uC0AC", "\uC704\uC5D0 \uACC4\uC2E0 \uC190\uB2D8\uC740 \uC62C\uB824\uB2E4\uBCF4\uB294 \uC0AC\uB78C\uC744 \uC81C\uC77C \uBE44\uC2F8\uAC8C \uCCD0\uC8FC\uC2DC\uAC70\uB4E0."], { focus: 0 }, ["\uC774\uB808", "\uADF8 \uC190\uB2D8, \uC774\uB984\uC774 \uBB50\uC57C."], ["\uACBD\uB9E4\uC0AC", "\uC774\uB984? \uB3C8 \uB0B8 \uC801\uC740 \uB9CE\uC544\uB3C4 \uC774\uB984 \uB0B8 \uC801\uC740 \uC5C6\uC9C0."], { roar: 1 }, { w: 0.6 }, { lb: 0 }],
    b2_out: [{ lb: 1 }, { w: 0.9 }, ["\uACBD\uB9E4\uC0AC", "\u2026\uC548 \uD314\uC544. \uB108\uB294 \uC548 \uD310\uB2E4\uACE0. \uC7AC\uC218 \uC5C6\uC5B4."], ["\uCC0C", "\uC7A5\uBD80\uB2E4. \uC5F4\uB450 \uD574 \uC804 \uAC70."], { sfx: "letter" }, ["\uC7A5\uBD80", "\uCCAB \uB099\uCC30\uD488. \uD56D\uAD6C \uB9C8\uC744 \uD558\uB098."], ["\uC7A5\uBD80", "\uBC14\uB2E4\uC9F8\uB85C."], ["\uC7A5\uBD80", "\uB099\uCC30\uC790."], { w: 0.8 }, { hold: "up" }, { moon: 1 }, { w: 1.2 }, ["\uC7A5\uBD80", "\uB2EC."], { w: 1 }, { hold: 0 }, ["\uCC0C", "\uB2EC\uC774 \uB9C8\uC744\uC744 \uC0C0\uB2E4\uACE0? \uB9D0\uC774 \uB3FC?"], ["\uC774\uB808", "\uD558\uB298\uB85C \uAC00\uB294 \uCC28\uD3B8 \uC788\uC5B4?"], ["\uACBD\uB9E4\uC0AC", "\u2026\uB9C9\uCC28. \uD558\uB8E8 \uD55C \uBC88. \uB3CC\uC544\uC624\uB294 \uD45C\uB294 \uC548 \uD314\uC544."], { lb: 0 }, { note: "ledger" }, { to: "i2" }],
    c3_in: [{ lb: 1 }, { w: 0.3 }, { sfx: "thunder" }, { flash: 0.8 }, { w: 0.5 }, ["\uCC0C", "\uBE44 \uC628\uB2E4!"], ["\uC774\uB808", "\uC544\uB0D0."], { hold: "up" }, { w: 0.6 }, ["\uC774\uB808", "\uC9DC. \uBC14\uB2F7\uBB3C\uC774\uC57C."], ["\uCC0C", "\u2026\uBE68\uB798\uB294 \uC548 \uAC77\uC5B4\uB3C4 \uB418\uACA0\uB124."], { hold: 0 }, { lb: 0 }],
    c3_out: [{ lb: 1 }, { w: 0.3 }, ["\uD560\uB9E4", "\uC774\uB808\uC57C."], { npc: "granny", dx: 46 }, { w: 0.5 }, ["\uC774\uB808", "\uD560\uB9E4. \uC5EC\uAE30\uAE4C\uC9C0 \uC5B4\uB5BB\uAC8C \uC654\uC5B4."], ["\uD560\uB9E4", "\uC904 \uB530\uB77C\uC654\uC9C0."], ["\uCC0C", "\uBB34\uC2A8 \uC904?"], ["\uD560\uB9E4", "\uB124 \uD5C8\uB9AC\uC5D0 \uBB36\uC740 \uC904. \uB358\uC9C0\uB294 \uB370\uB9CC \uBCF4\uACE0 \uB2E4\uB2C8\uB2C8 \uB4A4\uC5D0 \uB204\uAC00 \uC7A1\uACE0 \uC788\uB294\uC9C0\uB97C \uBAA8\uB974\uC9C0."], { w: 0.8 }, ["\uD560\uB9E4", "\uADF8\uB0A0 \uB9D0\uC774\uB2E4. \uB124 \uC5C4\uB9C8 \uD5C8\uB9AC\uC5D0 \uBB36\uC740 \uC904."], ["\uD560\uB9E4", "\uBC18\uB300\uCABD\uC740 \uB0B4\uAC00 \uC7A1\uACE0 \uC788\uC5C8\uB2E4."], { w: 0.9 }, ["\uD560\uB9E4", "\uC704\uC5D0\uC11C \uB2F9\uAE30\uB294\uB370, \uADF8\uAC8C \uC0AC\uB78C\uC774 \uBC84\uD2F8 \uD798\uC774 \uC544\uB2C8\uB354\uB77C."], ["\uD560\uB9E4", "\uB0B4\uAC00 \uB1A8\uB2E4."], { w: 1.4 }, ["\uD560\uB9E4", "\uB124 \uC5C4\uB9C8\uAC00 \uB04C\uB824\uAC04 \uAC8C \uC544\uB2C8\uB77C, \uB0B4\uAC00 \uB193\uC740 \uAC70\uC57C."], { w: 1.2 }, ["\uC774\uB808", "\uD560\uB9E4."], ["\uC774\uB808", "\u2026\uAD6D \uC2DD\uC5B4\uC694."], { w: 1.2 }, ["\uD560\uB9E4", "\uADF8\uB798. \uBA39\uACE0 \uAC00\uB77C."], { lb: 0 }],
    b3_in: [{ lb: 1 }, { sfx: "horn" }, { shake: 0.4 }, { w: 0.9 }, ["\uC548\uB0B4 \uBC29\uC1A1", "\uC774\uBC88 \uC5F4\uCC28\uB294 \uD558\uB298\uBC14\uB2E4\uD589. \uD558\uB298\uBC14\uB2E4\uD589 \uB9C9\uCC28\uC785\uB2C8\uB2E4."], ["\uC548\uB0B4 \uBC29\uC1A1", "\uB0B4\uB9AC\uC2E4 \uBB38\uC740 \uC5C6\uC2B5\uB2C8\uB2E4."], ["\uCC0C", "\uD0C0\uB294 \uAC70\uC9C0? \uC2F8\uC6B0\uB294 \uAC70 \uC544\uB2C8\uC9C0?"], ["\uC774\uB808", "\uB458 \uB2E4."], { roar: 1 }, { w: 0.5 }, { lb: 0 }],
    b3_out: [{ lb: 1 }, { w: 0.8 }, ["\uC548\uB0B4 \uBC29\uC1A1", "\uC885\uC810\u2026 \uC885\uC810\uC785\uB2C8\uB2E4."], ["\uCC0C", "\uC598 \uC6B0\uB9AC \uD0DC\uC6CC \uC8FC\uB824\uB098 \uBD10. \uCC29\uD558\uB124, \uB9DE\uACE0 \uB098\uB2C8\uAE4C."], { hold: "up" }, { w: 0.7 }, ["\uC774\uB808", "\uC228 \uD06C\uAC8C \uC26C\uC5B4."], ["\uCC0C", "\uB09C \uCC0C\uB77C\uC11C \uC6D0\uB798\u2014"], { hold: 0 }, { sfx: "splash" }, { flash: 1 }, { w: 0.4 }, { lb: 0 }, { to: "i3" }],
    c4_in: [{ lb: 1 }, { w: 0.6 }, { hold: "up" }, { w: 0.8 }, ["\uCC0C", "\uC774\uB808\uC57C. \uC5EC\uAE30\u2026"], { hold: 0 }, ["\uC774\uB808", "\uC6B0\uB9AC \uB3D9\uB124\uC57C."], ["\uCC0C", "\uD558\uB098\uB3C4 \uC548 \uBCC0\uD588\uB124. \uBB3C\uC18D\uC778\uB370."], ["\uC774\uB808", "\uC228\uC774 \uC26C\uC5B4\uC838."], ["\uCC0C", "\uC5EC\uAE30 \uBB3C\uC740 \uC5F4\uB450 \uD574 \uC804 \uADF8\uB0A0 \uACF5\uAE30\uB97C \uADF8\uB300\uB85C \uBB3C\uACE0 \uC62C\uB77C\uC628 \uAC70\uC57C."], ["\uCC0C", "\u2026\uB098 \uC774\uAC78 \uC5B4\uB5BB\uAC8C \uC54C\uC9C0?"], { lb: 0 }],
    c4_house: [{ lb: 1 }, { walk: 92 }, { w: 0.6 }, { hold: "up" }, { w: 0.9 }, ["\uC774\uB808", "\uC6B0\uB9AC \uC9D1."], ["\uCC0C", "\uBA3C\uC9C0\uAC00 \uD558\uB098\uB3C4 \uC5C6\uC5B4. \uB204\uAC00 \uB9E4\uC77C \uC4F8\uC5C8\uB098 \uBD10."], { w: 0.6 }, ["\uC774\uB808", "\uBB38\uD2C0\uC5D0 \uAE08 \uADF8\uC5B4 \uB193\uC740 \uAC70. \uB0B4 \uD0A4\uC57C."], ["\uCC0C", "\uC81C\uC77C \uC704\uC5D0 \uC788\uB294 \uAE08\uC740 \uC0C8\uAC74\uB370? \uB124 \uD0A4\uBCF4\uB2E4 \uB192\uC544."], { w: 0.8 }, ["\uC774\uB808", "\u2026\uD574\uB9C8\uB2E4 \uADF8\uC5C8\uB124."], ["\uC774\uB808", "\uC774\uB9CC\uD07C \uCEF8\uACA0\uC9C0, \uD558\uBA74\uC11C."], { w: 1.3 }, { hold: 0 }, { lb: 0 }],
    c4_house2: [["\uCC0C", "\uC2E0\uBC1C\uC7A5\uC5D0 \uB124 \uC2E0\uBC1C\uC774 \uC5F4\uB450 \uCF24\uB808 \uC788\uC5C8\uC5B4."], ["\uCC0C", "\uD558\uB098\uB3C4 \uC548 \uC2E0\uC740 \uAC70\uB85C."]],
    c4c_net: [{ lb: 1 }, { walk: 40 }, { w: 0.5 }, { hold: "up" }, { w: 0.8 }, ["\uCC0C", "\uC5B4? \uC5EC\uAE30\uB3C4 \uBE68\uB798\uAC00 \uAC78\uB824 \uC788\uC5B4."], ["\uC774\uB808", "\u2026\uB0B4 \uC637\uC774\uC57C. \uC5EC\uC12F \uC0B4 \uB54C, \uC544\uD649 \uC0B4 \uB54C, \uC5F4\uB124 \uC0B4 \uB54C."], ["\uCC0C", "\uB108 \uC774\uB7F0 \uC637 \uC785\uC740 \uC801 \uC788\uC5B4?"], { w: 0.8 }, ["\uC774\uB808", "\uC544\uB2C8. \uD55C \uBC88\uB3C4."], { w: 1.2 }, ["\uCC0C", "\uD574\uB9C8\uB2E4 \uC9C0\uC5B4 \uB193\uC740 \uAC70\uAD6C\uB098. \uC774\uB9CC\uD07C \uCEF8\uACA0\uC9C0, \uD558\uBA74\uC11C."], { w: 1.4 }, ["\uC774\uB808", "\uAC00\uC790."], { hold: 0 }, { lb: 0 }],
    b4_in: [{ lb: 1 }, { focus: "boss" }, { w: 1.2 }, { bgm: 0 }, ["\uBB3C\uC228", "\uB610 \uC654\uAD6C\uB098. \uC5F4\uB450 \uBC88\uC9F8\uB124."], { w: 0.6 }, ["\uCC0C", "\uC800 \uC0AC\uB78C \uB4F1\uC5D0 \uC904\uC774\u2026 \uB9C8\uC744\uC774 \uD1B5\uC9F8\uB85C \uC800 \uC0AC\uB78C\uD55C\uD14C \uBB36\uC5EC \uC788\uC5B4!"], ["\uBB3C\uC228", "\uC62C\uD574 \uAC74 \uC798 \uB9CC\uB4E4\uC5C8\uB124. \uD0A4\uB3C4 \uB9DE\uACE0, \uBAA8\uC790\uB3C4 \uC37C\uACE0."], ["\uC774\uB808", "\uC5C4\uB9C8."], { w: 0.9 }, ["\uBB3C\uC228", "\uB2E4\uB4E4 \uADF8 \uB9D0\uBD80\uD130 \uD558\uB354\uB77C."], ["\uBB3C\uC228", "\uBBF8\uB07C\uB294 \uC785\uC774 \uC788\uC5B4\uC11C \uD0C8\uC774\uC57C."], { focus: 0 }, ["\uCC0C", "\uB110 \uAC00\uC9DC\uB85C \uC54C\uC544. \uD574\uB9C8\uB2E4 \uB0B4\uB824\uC628 \uADF8 \uC778\uD615\uB4E4\uC774\uB791 \uB611\uAC19\uC774!"], ["\uC774\uB808", "\uC5F4\uB450 \uBC88\uC774\uB098 \uC18D\uC544 \uC8FC\uB824\uACE0 \uD588\uC744 \uAC70\uC57C. \uC5C4\uB9C8\uB2C8\uAE4C."], { w: 0.7 }, ["\uC774\uB808", "\u2026\uADF8\uB7FC \uC9C4\uC9DC\uCC98\uB7FC \uD574\uC57C\uC9C0."], { lb: 0 }],
    b4_mid: [["\uBB3C\uC228", "\uC6C3\uB294 \uAC83\uB3C4 \uBC30\uC6CC \uC654\uACE0."], ["\uBB3C\uC228", "\u2026\uCE7C \uC950\uB294 \uC190\uAE4C\uC9C0 \uB2EE\uAC8C \uD588\uB124."]],
    b4_out: [{ lb: 1 }, { hold: "idle" }, { w: 1.2 }, ["\uBB3C\uC228", "\u2026\uD574\uB77C. \uC774\uBC88\uC5D4 \uC815\uB9D0 \uC798 \uB9CC\uB4E4\uC5C8\uB2E4."], ["\uBB3C\uC228", "\uADF8\uB798\uB3C4 \uC904\uC740 \uBABB \uC900\uB2E4. \uC774\uAC70 \uB193\uC73C\uBA74 \uC800 \uC544\uB798 \uB2E4 \uB538\uB824 \uC62C\uB77C\uAC00."], { w: 0.8 }, ["\uC774\uB808", "\uBE68\uB798."], ["\uBB3C\uC228", "\uBB50?"], { w: 0.7 }, ["\uC774\uB808", "\uBE44 \uC624\uBA74 \uAC77\uC73C\uB77C\uBA70."], { w: 1.1 }, { bgm: "end" }, ["\uC774\uB808", "\uBE44\uAC00 \uC548 \uC640\uC11C, \uC544\uC9C1 \uBABB \uAC77\uC5C8\uC5B4."], { w: 2.4 }, ["\uBB3C\uC228", "\u2026"], { w: 1.4 }, ["\uBB3C\uC228", "\u2026\uC5F4\uB450 \uD574\uB97C?"], ["\uC774\uB808", "\uC751."], { w: 1.2 }, ["\uC5C4\uB9C8", "\uC0AD\uC558\uACA0\uB2E4."], ["\uC774\uB808", "\uC5C4\uB9C8 \uBB3C\uC218\uAC74\uC740 \uB0B4\uAC00 \uD558\uACE0 \uB2E4\uB140."], { w: 1.4 }, ["\uC5C4\uB9C8", "\uC774\uB9AC \uC640 \uBD10. \u2026\uC544\uB2C8\uB2E4, \uC624\uC9C0 \uB9C8\uB77C. \uC190 \uB193\uC73C\uBA74 \uC548 \uB3FC."], ["\uC5C4\uB9C8", "\uD06C\uB124. \uAE08\uBCF4\uB2E4 \uB354 \uCEF8\uB124."], { w: 1.2 }, ["\uC5C4\uB9C8", "\uC774\uB808\uC57C. \uBB3C\uC9C8\uD558\uB294 \uC0AC\uB78C\uC774 \uC65C \uC8FD\uB294\uC9C0 \uC544\uB098."], ["\uC774\uB808", "\uC228\uC774 \uBAA8\uC790\uB77C\uC11C."], ["\uC5C4\uB9C8", "\uC544\uB2C8. \uD558\uB098\uB9CC \uB354 \uB530\uC790, \uD574\uC11C \uC8FD\uB294\uB2E4. \uADF8\uAC78 \uBB3C\uC228\uC774\uB77C\uACE0 \uD574."], ["\uC5C4\uB9C8", "\uC800 \uC704\uC5D0 \uC788\uB294 \uB188\uC774 \uB531 \uADF8\uAC70\uC57C. \uD3C9\uC0DD \uD558\uB098\uB9CC \uB354, \uD558\uACE0 \uC788\uC5B4."], ["\uC774\uB808", "\uB0B4\uAC00 \uB04A\uACE0 \uC62C\uAC8C."], ["\uC5C4\uB9C8", "\uB531 \uB124 \uC228\uB9CC\uD07C\uB9CC \uD574. \uBAA8\uC790\uB77C\uBA74 \uC62C\uB77C\uC640."], ["\uC774\uB808", "\uC62C\uB77C\uAC00\uB294 \uC911\uC778\uB370."], { w: 0.6 }, ["\uC5C4\uB9C8", "\u2026\uB9D0\uB300\uAFB8\uD558\uB294 \uAC83\uB3C4 \uC9C4\uC9DC\uB124."], { note: "mom" }, { w: 0.5 }, ["\uC5C4\uB9C8", "\uC774\uAC70 \uB370\uB824\uAC00. \uC5EC\uAE30\uC11C \uD0DC\uC5B4\uB09C \uC0C8\uB07C \uACE0\uB798\uC57C. \uBC14\uAE65 \uBC14\uB2E4\uB97C \uBCF8 \uC801\uC774 \uC5C6\uC5B4."], { fish: "whale" }, { lb: 0 }, { to: "i4" }],
    c5_in: [{ lb: 1 }, { cg: "moon", z: 1.18, to: 1, d: 9 }, { w: 2.6 }, { cap: "\uD558\uB298\uBC14\uB2E4\uC758 \uC218\uBA74 \uC704\uC5D0\uB294\n\uBC14\uB78C\uB3C4 \uC18C\uB9AC\uB3C4 \uC5C6\uC5C8\uB2E4." }, { cap: "\uB2EC\uC774 \uAC70\uAE30 \uB5A0 \uC788\uC5C8\uB2E4." }, { cap: "\uBB3C\uC5D0 \uBC18\uCBE4 \uC7A0\uAE34 \uCC44\uB85C.", w: 0.6 }, { cgoff: 1 }, { w: 0.6 }, ["\uC774\uB808", "\uB2EC\uC774 \uC544\uB2C8\uC57C."], { w: 0.8 }, ["\uCC0C", "\u2026\uCC0C\uC57C."], ["\uCC0C", "\uC800\uAC74 \uCC0C\uB77C\uACE0. \uC5C4\uCCAD\uB098\uAC8C \uD070."], { w: 0.9 }, { cg: "below", z: 1.3, to: 1, d: 10 }, { cap: "\uADF8\uB7FC \uADF8 \uC544\uB798 \uB9E4\uB2EC\uB9B0 \uAC74\n\uBBF8\uB07C\uB2E4." }, { cap: "\uBD88 \uCF1C\uC9C4 \uC9D1\uB4E4. \uC790\uACE0 \uC788\uB294 \uC0AC\uB78C\uB4E4.\n\uC6B0\uB9AC\uAC00 \uC0AC\uB294 \uB3C4\uC2DC \uC804\uBD80." }, { cgoff: 1 }, { w: 0.4 }, ["\uC774\uB808", "\uC5F4\uB450 \uD574 \uB3D9\uC548 \uC785\uC9C8\uC744 \uAE30\uB2E4\uB9B0 \uAC70\uB124."], ["\uCC0C", "\uB3C4\uC2DC\uB97C \uBBF8\uB07C\uB85C \uBB58 \uB09A\uC73C\uB824\uACE0?"], ["\uC774\uB808", "\uBB3C\uC5B4\uBCF4\uC790."], { lb: 0 }],
    c5c_out: [["\uCC0C", "\uC800 \uC704\uC5D0 \uB09A\uC2EF\uB300 \uB05D\uC774 \uBCF4\uC5EC."]],
    b5_in: [{ lb: 1 }, { bgm: 0 }, { focus: "boss" }, { w: 1.4 }, ["\uB09A\uC2DC\uAFBC", "\u2026\uC654\uAD6C\uB098."], { w: 0.6 }, ["\uB09A\uC2DC\uAFBC", "\uC5F4\uB450 \uD574 \uB9CC\uC758 \uC785\uC9C8\uC774\uC57C."], ["\uB09A\uC2DC\uAFBC", "\uC791\uB124."], ["\uC774\uB808", "\uBC14\uB2E4 \uB0B4\uB824\uB194."], ["\uB09A\uC2DC\uAFBC", "\uB0B4\uAC00 \uBB58 \uB09A\uC73C\uB824\uB294\uC9C0 \uC548 \uAD81\uAE08\uD558\uB2C8. \uB2E4\uB4E4 \uADF8\uAC78 \uBB3B\uB358\uB370."], ["\uC774\uB808", "\uC548 \uAD81\uAE08\uD574."], { w: 0.5 }, ["\uB09A\uC2DC\uAFBC", "\uC5C4\uB9C8\uB97C \uB3CC\uB824\uC904 \uC218\uB3C4 \uC788\uC5B4. \uC190\uB9CC \uD558\uB098 \uBC14\uAFD4 \uC7A1\uC73C\uBA74 \uB3FC."], ["\uB09A\uC2DC\uAFBC", "\uB124\uAC00 \uC5EC\uAE30 \uC549\uC544\uC11C, \uC774\uAC78 \uB4E4\uACE0 \uC788\uB294 \uAC70\uC57C. \uD558\uB098\uB9CC \uB354 \uB09A\uC744 \uB54C\uAE4C\uC9C0\uB9CC."], { choice: [["\uC904\uC744 \uB04A\uB294\uB2E4", "cut"], ["\uB09A\uC2EF\uB300\uB97C \uBC1B\uB294\uB2E4", "take"]] }, { lb: 0 }],
    b5_take: [{ lb: 1 }, { w: 0.5 }, ["\uB09A\uC2DC\uAFBC", "\uADF8\uB798. \uB2E4\uB4E4 \uADF8\uB7EC\uB354\uB77C."], { black: "\uC774\uB808\uB294 \uB09A\uC2EF\uB300\uB97C \uBC1B\uC558\uB2E4.", t: 2.4 }, { black: "\uC5C4\uB9C8\uB294 \uC9D1\uC73C\uB85C \uB3CC\uC544\uAC14\uB2E4.\n\uB9C8\uB2F9\uC5D0\uB294 \uC0AD\uC740 \uBE68\uB798\uAC00 \uADF8\uB300\uB85C \uAC78\uB824 \uC788\uC5C8\uB2E4.", t: 3.6 }, { black: "\uADF8\uD574\uC5D0\uB3C4 \uBE44\uB294 \uC624\uC9C0 \uC54A\uC558\uB2E4.", t: 3.2 }, { black: "\uD558\uB098\uB9CC \uB354.\n\uB531 \uD558\uB098\uB9CC \uB354.", t: 3 }, ["\uCC0C", "\uC774\uB808\uC57C. \u2026\uC774\uB808\uC57C! \uC815\uC2E0 \uCC28\uB824. \uC544\uC9C1 \uC548 \uC7A1\uC558\uC5B4!"], { lb: 0 }],
    b5_cut: [["\uC774\uB808", "\uD558\uB098\uB9CC \uB354, \uAC00 \uC81C\uC77C \uBE44\uC2FC \uAC70\uB798."], ["\uC774\uB808", "\uC6B0\uB9AC \uC5C4\uB9C8\uAC00 \uADF8\uB7AC\uC5B4."]],
    b5_mid: [["\uB09A\uC2DC\uAFBC", "\uC790\uAFB8 \uBC84\uD2F0\uB294\uAD6C\uB098. \uC904\uC774 \uC0C1\uD558\uC796\uB2C8."], ["\uCC0C", "\uB124\uAC00 \uD754\uB4E4\uB9B4 \uB54C\uB9C8\uB2E4 \uB2EC\uB3C4 \uD754\uB4E4\uB824\u2026"]],
    finale: [{ lb: 1 }, { sfx: "roar" }, { shake: 0.6 }, { w: 0.6 }, ["\uB09A\uC2DC\uAFBC", "\uC774\uC0C1\uD558\uC9C0 \uC54A\uC558\uB2C8. \uB108\uD76C\uAC00 \uC5B4\uB514 \uC788\uB4E0 \uB0B4\uAC00 \uC54C\uC558\uB358 \uAC70."], { w: 0.6 }, ["\uCC0C", "\u2026"], ["\uCC0C", "\uB098\uC600\uC5B4."], { w: 0.7 }, ["\uCC0C", "\uB0B4\uAC00 \uD754\uB4E4\uB9B4 \uB54C\uB9C8\uB2E4 \uC800 \uB2EC\uC774 \uAE4C\uB531\uD588\uC5B4. \uB098 \uC800\uAE30\uC11C \uB5A8\uC5B4\uC9C4 \uC870\uAC01\uC774\uC57C."], ["\uCC0C", "\uB124\uAC00 \uC2F8\uC6B8 \uB54C\uB9C8\uB2E4, \uB2E4\uCE60 \uB54C\uB9C8\uB2E4. \uB0B4\uAC00 \uB2E4 \uC77C\uB7EC\uBC14\uCE58\uACE0 \uC788\uC5C8\uB358 \uAC70\uC57C."], { w: 0.9 }, ["\uC774\uB808", "\uCC0C."], ["\uCC0C", "\u2026\uC751."], ["\uC774\uB808", "\uCD94\uC6E0\uACA0\uB2E4. \uD63C\uC790 \uB5A8\uC5B4\uC838\uC11C."], { w: 1.6 }, ["\uCC0C", "\uC774\uB808\uC57C. \uCC0C\uAC00 \uAC00\uB77C\uC549\uC73C\uBA74 \uC5B4\uB5BB\uAC8C \uB418\uB0D0\uACE0 \uBB3C\uC5C8\uC9C0."], ["\uCC0C", "\uCC0C\uB294 \uD3C9\uC0DD \uC548 \uAC00\uB77C\uC549\uC73C\uB824\uACE0 \uB5A0 \uC788\uAC70\uB4E0."], ["\uCC0C", "\uADFC\uB370 \uCC0C\uAC00 \uC81C\uC77C \uCC0C\uB2E4\uC6B4 \uC21C\uAC04\uC740, \uAC00\uB77C\uC549\uC744 \uB54C\uC57C."], { w: 0.9 }, ["\uCC0C", "\uC800\uB188, \uB0B4\uAC00 \uC465 \uB4E4\uC5B4\uAC00\uBA74 \uBB3C\uC5C8\uB2E4\uACE0 \uC0DD\uAC01\uD560 \uAC70\uC57C. \uC628 \uD798\uC73C\uB85C \uCC4C \uAC70\uB77C\uACE0."], ["\uCC0C", "\uADF8\uB54C \uB124\uAC00 \uAC70\uAFB8\uB85C \uB2F9\uACA8."], ["\uC774\uB808", "\uADF8\uB7FC \uB108\uB294."], { w: 0.9 }, ["\uCC0C", "\uC7AC\uBC0C\uC5C8\uC5B4. \uD5E4\uD5E4."], { w: 0.5 }, { sink: 1 }, { w: 2.2 }, { moonsink: 1 }, { w: 1.6 }, ["\uB09A\uC2DC\uAFBC", "\u2026\uC654\uB2E4!"], { lb: 0 }, { tugfinal: 1 }],
    ending: [{ lb: 1 }, { black: "\uB77C\uB514\uC624 \u2014 \uC624\uB298\uC758 \uB0A0\uC528\uC785\uB2C8\uB2E4.\n\u2026\uBE44\uAC00 \uC635\uB2C8\uB2E4.", t: 3.4 }, { bgm: "end" }, { cg: "fall", z: 1.12, to: 1, d: 16, rain: 1 }, { w: 1.8 }, { cap: "\uBC14\uB2E4\uAC00 \uB0B4\uB824\uC654\uB2E4." }, { cap: "\uBB34\uB108\uC9C0\uC9C0 \uC54A\uACE0,\n\uBE57\uBC29\uC6B8\uC774 \uB418\uC5B4\uC11C." }, { cap: "\uBE44\uB294 \uC774\uB808 \uB3D9\uC548 \uB0B4\uB838\uB2E4.", w: 1.2 }, { cgoff: 1 }, { black: "", t: 0.6 }, { home: 1 }],
    home: [{ w: 1 }, { walkrun: 1 }, { w: 0.5 }, ["\uC774\uB808", "\uBE68\uB798."], { w: 0.3 }, ["\uC774\uB808", "\uBE68\uB798 \uAC77\uC5B4\uC57C \uB418\uB294\uB370."], { walkto: "laundry" }, { hold: "cast", hd: 1.2 }, { w: 1.4 }, { hold: "bow", hl: 0 }, { w: 1.2 }, ["\uC774\uB808", "\u2026\uB2E4 \uC816\uC5C8\uB124."], { hold: 0 }, { w: 2.2 }, ["", "\uBE44 \uC624\uBA74 \uAC77\uC73C\uB77C\uB2C8\uAE4C."], { w: 1.6 }, { hold: "up" }, { w: 0.4 }, { cg: "home", z: 1.55, to: 1, d: 16, fx: 0.44, fy: 0.95, rain: 1 }, { w: 5 }, { credits: 1 }],
    post: [{ black: "", t: 1 }, { cg: "puddle", z: 1.25, to: 1.02, d: 12 }, { w: 2.6 }, { pop: 1 }, { w: 0.5 }, ["\uCC0C", "\uD478\uD558!"], { w: 0.8 }, ["\uCC0C", "\u2026\uBB50\uC57C, \uB2E4 \uB05D\uB0AC\uC5B4?"], { w: 0.7 }, ["\uCC0C", "\uCC0C\uB294 \uC6D0\uB798 \uB5A0\uC624\uB978\uB2E4\uACE0. \uBAB0\uB790\uC5B4?"], { w: 1.2 }, ["\uC774\uB808", "\uC54C\uC558\uC5B4."], { w: 1 }, ["\uCC0C", "\uADFC\uB370 \uC774\uB808\uC57C."], ["\uCC0C", "\uC800 \uC704\uC5D0 \uB2EC\uC774\u2026 \uD558\uB098 \uB354 \uC788\uB294\uB370?"], { w: 1.4 }, { black: "\uC6D4\uCC99", big: 1, t: 3.4 }, { clear: 1 }],
    letters: [{ w: 0.4 }, ["\uC18C\uB77C", "\uBE44\uB791 \uAC19\uC774 \uB2F5\uC7A5\uC774 \uC654\uC5B4\uC694. \uC2A4\uBB34 \uD1B5 \uB2E4."], ["\uC18C\uB77C", "\uC8FC\uC18C\uAC00 \uC548 \uC368 \uC788\uC5B4\uB3C4 \uCC3E\uC544\uAC00\uB354\uB77C\uACE0\uC694. \uBE44\uB77C\uC11C."], { w: 0.6 }, ["\uB2F5\uC7A5", '"\uC798 \uC788\uB2E4. \uBB3C\uC740 \uB530\uB73B\uD588\uB2E4."'], ["\uB2F5\uC7A5", '"\uB124\uAC00 \uB358\uC9C4 \uC904, \uBC11\uC5D0\uC11C \uB2E4 \uBCF4\uC600\uB2E4."'], ["\uB2F5\uC7A5", '"\uB0B4\uB824\uAC04\uB2E4. \uBC25 \uD574 \uB194\uB77C."'], { w: 0.8 }, ["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", '\uC544, \uADF8\uB9AC\uACE0 \uC774\uAC74 \uC8FC\uC18C\uAC00 \uC774\uC0C1\uD574\uC694. \uBCF4\uB0B8 \uC0AC\uB78C\uC774 "\uC791\uB144\uC758 \uC774\uB808"\uB798\uC694.'], ["\uD3B8\uC9C0", '"\uACC4\uC8FC \uC0BC\uB4F1 \uD588\uC5B4. \uC5F0\uC2B5\uD55C \uAC70\uB791 \uB2E4\uB974\uB354\uB77C. \uC9C4\uC9DC\uAC00 \uB354 \uC228\uCC28."'], { w: 1 }]
  };
  var NPC = {
    dalsu: { w: "dalsu", n: "\uB9C9\uB0B4 \uC120\uC6D0 \uB2EC\uC218", t: [["\uB9C9\uB0B4 \uC120\uC6D0 \uB2EC\uC218", "\uC120\uC7A5\uB2D8\uC774 \uB2FB \uB0B4\uB9AC\uACE0 \uAE30\uB2E4\uB9AC\uB77C\uC168\uAC70\uB4E0\uC694. \uBB3C \uB4E4\uC5B4\uC624\uBA74 \uBC14\uB85C \uB72C\uB2E4\uACE0."], ["\uC774\uB808", "\uC120\uC7A5\uB2D8\uC740?"], ["\uB9C9\uB0B4 \uC120\uC6D0 \uB2EC\uC218", "\uBB3C \uCC3E\uC73C\uB7EC \uAC00\uC168\uC5B4\uC694. \uC5F4\uB450 \uD574 \uC804\uC5D0."], ["\uB9C9\uB0B4 \uC120\uC6D0 \uB2EC\uC218", "\uADF8\uB798\uB3C4 \uB9E4\uC77C \uAC11\uD310\uC740 \uB2E6\uC544\uC694. \uB3CC\uC544\uC624\uC168\uC744 \uB54C \uB354\uB7EC\uC6B0\uBA74 \uD63C\uB098\uB2C8\uAE4C."], ["\uB9C9\uB0B4 \uC120\uC6D0 \uB2EC\uC218", "\uC544, \uC694 \uC55E\uC5D0 \uB369\uCE58 \uD070 \uD615\uC81C\uAC00 \uC788\uC5B4\uC694. \uD558\uB098\uAC00 \uB6F0\uBA74 \uD558\uB098\uB294 \uCE68\uC744 \uBC49\uC5B4\uC694. \uB6F0\uB294 \uB188\uC744 \uBCF4\uACE0 \uACC4\uC138\uC694."]], r: [["\uB9C9\uB0B4 \uC120\uC6D0 \uB2EC\uC218", "\uB9CC\uC120\uC774\uBA74 \uBC43\uACE0\uB3D9 \uC138 \uBC88\uC774\uC5D0\uC694. \uB4E4\uB9AC\uBA74 \uC54C\uB824 \uC8FC\uC138\uC694."]] },
    tank1: { w: "granny2", n: "\uBB3C\uD0F1\uD06C \uD560\uBA38\uB2C8", t: [["\uBB3C\uD0F1\uD06C \uD560\uBA38\uB2C8", "\uC774 \uD0F1\uD06C\uAC00 \uC6B0\uB9AC \uC601\uAC10 \uAC70\uC57C. \uBE44 \uC624\uBA74 \uC81C\uC77C \uBA3C\uC800 \uCC30 \uC790\uB9AC\uB77C\uACE0 \uC0C8\uBCBD\uC5D0 \uC904 \uC11C\uC11C \uB9E1\uC558\uC9C0."], ["\uBB3C\uD0F1\uD06C \uD560\uBA38\uB2C8", "\uBC38\uBE0C\uB97C \uB3CC\uB9AC\uBA74 \uBB38\uC774 \uC5F4\uB9AC\uB294\uB370, \uC624\uB798 \uBABB \uAC00. \uB179\uC774 \uC2AC\uC5B4\uC11C."], ["\uC774\uB808", "\uC601\uAC10\uB2D8\uC740\uC694?"], ["\uBB3C\uD0F1\uD06C \uD560\uBA38\uB2C8", "\uD0F1\uD06C\uB9CC \uB0A8\uACBC\uC9C0. \uADF8\uB798\uC11C \uB2E6\uC544. \uBE44 \uC624\uBA74 \uC790\uB791\uD560 \uB370\uAC00 \uC788\uC5B4\uC57C \uD560 \uAC70 \uC544\uB0D0."], { give: 20 }], r: [["\uBB3C\uD0F1\uD06C \uD560\uBA38\uB2C8", "\uD558\uB298 \uC0C9\uAE54\uC774 \uB9E4\uC77C \uB2EC\uB77C. \uADFC\uB370 \uBE44 \uC62C \uC0C9\uC740 \uC544\uC9C1 \uBABB \uBD24\uC5B4."]] },
    yeon: { w: "yeon", n: "\uC7AC\uBD09\uC0AC \uC5F0", t: [["\uC7AC\uBD09\uC0AC \uC5F0", "\uC5B4\uBA38. \uADF8 \uC678\uD22C, \uB0B4\uAC00 \uB9CC\uB4E0 \uAC70 \uC544\uB2CC\uB370\u2026 \uB0B4\uAC00 \uB9CC\uB4E0 \uAC70\uB791 \uB611\uAC19\uB124."], ["\uC774\uB808", "\uC5C4\uB9C8\uAC00 \uB9CC\uB4E4\uC5B4 \uC900 \uAC70\uC57C."], ["\uC7AC\uBD09\uC0AC \uC5F0", "\uC774\uC0C1\uD558\uB2E4. \uD574\uB9C8\uB2E4 \uB611\uAC19\uC740 \uC678\uD22C\uB97C \uC8FC\uBB38\uD558\uB294 \uC190\uB2D8\uC774 \uC788\uAC70\uB4E0. \uCD08\uB85D\uC0C9, \uBC29\uC218, \uBAA8\uC790\uAE4C\uC9C0."], ["\uC7AC\uBD09\uC0AC \uC5F0", "\uCE58\uC218\uB9CC \uB2EC\uB77C. \uB9E4\uB144 \uC694\uB9CC\uD07C\uC529 \uAE38\uC5B4\uC838."], { w: 0.8 }, ["\uCC0C", "\u2026\uB204\uAC00 \uC8FC\uBB38\uD558\uB294\uB370?"], ["\uC7AC\uBD09\uC0AC \uC5F0", "\uC5BC\uAD74\uC740 \uBABB \uBD24\uC5B4. \uB3C8\uC740 \uD558\uB298\uC5D0\uC11C \uC904\uC5D0 \uB9E4\uB2EC\uB824 \uB0B4\uB824\uC640."], ["\uC7AC\uBD09\uC0AC \uC5F0", "\uC62C\uD574 \uAC70\uB294 \uC544\uC9C1 \uC548 \uCC3E\uC544\uAC14\uB124. \uB531 \uB124 \uD0A4\uC57C."]], r: [["\uC7AC\uBD09\uC0AC \uC5F0", "\uCE58\uC218\uB294 \uAC70\uC9D3\uB9D0\uC744 \uC548 \uD574. \uC0AC\uB78C\uC774 \uD558\uC9C0."]] },
    gu: { w: "gu", n: "\uAD6C\uB450\uB2E6\uC774 \uAD6C\uC528", t: [["\uAD6C\uB450\uB2E6\uC774 \uAD6C\uC528", "\uC2E0\uBC1C \uD55C \uC9DD\uB9CC \uB5A8\uC5B4\uC9C0\uB294 \uC774\uC720\uB97C \uC544\uB098."], ["\uAD6C\uB450\uB2E6\uC774 \uAD6C\uC528", "\uB04C\uB824 \uC62C\uB77C\uAC00\uBA74\uC11C \uBC97\uACA8\uC9C4 \uAC70\uC57C. \uB098\uBA38\uC9C0 \uD55C \uC9DD\uC740 \uC544\uC9C1 \uC2E0\uACE0 \uC788\uB294 \uAC70\uACE0."], ["\uAD6C\uB450\uB2E6\uC774 \uAD6C\uC528", "\uADF8\uB7EC\uB2C8\uAE4C \uD55C \uC9DD\uC744 \uC783\uC5B4\uBC84\uB9B0 \uC0AC\uB78C\uC740, \uC544\uC9C1 \uC5B4\uB518\uAC00 \uC11C \uC788\uB2E4\uB294 \uB73B\uC774\uC9C0."], { w: 0.7 }, ["\uC774\uB808", "\u2026\uADF8 \uB9D0 \uBBFF\uC5B4\uB3C4 \uB3FC?"], ["\uAD6C\uB450\uB2E6\uC774 \uAD6C\uC528", "\uB098\uB294 \uBBFF\uACE0 \uB2E6\uB124. \uC5F4\uB450 \uD574\uC9F8 \uCC9C \uCF24\uB808\uB97C."]], r: [["\uAD6C\uB450\uB2E6\uC774 \uAD6C\uC528", "\uC790\uB124 \uC2E0\uBC1C\uC740 \uB450 \uC9DD \uB2E4 \uC788\uAD6C\uBA3C. \uC88B\uC740 \uC77C\uC774\uC57C."]] },
    clear: { w: "clear", n: "\uAE30\uC0C1 \uCE90\uC2A4\uD130 \uB9D1\uC74C", t: [["\uAE30\uC0C1 \uCE90\uC2A4\uD130 \uB9D1\uC74C", "\uC548\uB155\uD558\uC2ED\uB2C8\uAE4C. \uC624\uB298\uC758 \uB0A0\uC528\uC785\uB2C8\uB2E4. \uC804\uAD6D \uB9D1\uC74C."], ["\uCC0C", "\uC5B4\uC81C\uB3C4 \uB9D1\uC74C\uC774\uB77C\uACE0 \uD588\uC796\uC544."], ["\uAE30\uC0C1 \uCE90\uC2A4\uD130 \uB9D1\uC74C", "\uC0AC\uCC9C\uC0BC\uBC31\uD314\uC2ED \uC77C\uC9F8 \uB9D1\uC74C\uC785\uB2C8\uB2E4. \uD2C0\uB9B0 \uC801\uC774 \uC5C6\uB294 \uC608\uBCF4\uAD00\uC774\uC8E0."], { w: 0.6 }, ["\uAE30\uC0C1 \uCE90\uC2A4\uD130 \uB9D1\uC74C", "\uC18C\uC6D0\uC774 \uD558\uB098 \uC788\uB294\uB370\uC694. \uD55C \uBC88\uB9CC \uD2C0\uB824 \uBCF4\uB294 \uAC70\uC608\uC694."], ["\uAE30\uC0C1 \uCE90\uC2A4\uD130 \uB9D1\uC74C", '\uC6D0\uACE0\uB294 \uC368 \uB1A8\uC5B4\uC694. "\uBE44\uAC00 \uC635\uB2C8\uB2E4." \uB124 \uAE00\uC790 \uC77D\uB294 \uC5F0\uC2B5\uC744 \uB9E4\uC77C \uD569\uB2C8\uB2E4.'], ["\uC774\uB808", "\uB2E4\uC12F \uAE00\uC790\uC778\uB370."], ["\uAE30\uC0C1 \uCE90\uC2A4\uD130 \uB9D1\uC74C", "\u2026\uB5A8\uB824\uC11C \uD558\uB098\uB97C \uC790\uAFB8 \uC0BC\uD0A4\uAC70\uB4E0\uC694."]], r: [["\uAE30\uC0C1 \uCE90\uC2A4\uD130 \uB9D1\uC74C", "\uC624\uB298\uB3C4 \uB9D1\uC74C\uC785\uB2C8\uB2E4. \uC800\uB3C4 \uC544\uC27D\uC2B5\uB2C8\uB2E4."]] },
    chunsam: { w: "chunsam", n: "\uC870\uCD98\uC0BC", t: [["\uC870\uCD98\uC0BC", "\uB204\uB098, \uBB3C\uC218\uC81C\uBE44 \uD560 \uC904 \uC54C\uC544? \uBB3C\uC18D\uC5D0\uC11C \uD558\uBA74 \uC704\uB85C \uD284\uB2E4!"], ["\uC774\uB808", "\uD615 \uC788\uC9C0. \uCD98\uBC30."], ["\uC870\uCD98\uC0BC", "\uC751. \uC6B0\uB9AC \uD615\uC740 \uC5F4\uB2E4\uC12F\uC774\uC57C. \uB09A\uC2DC \uC9C4\uC9DC \uBABB\uD574."], { w: 0.7 }, ["\uC870\uCD98\uC0BC", "\uADFC\uB370 \uC544\uAE4C \uB9C8\uB2F9\uC5D0 \uC5B4\uB5A4 \uC544\uC800\uC528\uAC00 \uC11C \uC788\uC5C8\uB294\uB370, \uC6B0\uB9AC \uD615\uC774\uB791 \uB611\uAC19\uC774 \uC904\uC744 \uC5C9\uCF1C \uB1A8\uB354\uB77C."], ["\uCC0C", "\u2026"], ["\uC774\uB808", "\uD480\uC5B4 \uC918. \uCC9C\uCC9C\uD788 \uD480\uB9B4 \uAC70\uC57C."]], r: [["\uC870\uCD98\uC0BC", "\uC5F0\uC744 \uC783\uC5B4\uBC84\uB838\uC5B4. \uAC00\uC624\uB9AC \uBAA8\uC591 \uC5F0. \uBCF4\uBA74 \uC54C\uB824 \uC918."]] },
    doll2: { w: "sit", a: "hero", pale: 1, n: "\uC7AC\uC791\uB144\uC758 \uC774\uB808", t: [["\uC7AC\uC791\uB144\uC758 \uC774\uB808", "\uC548 \uC2F8\uC6CC. \uB098\uB294 \uADF8\uB7F0 \uAC70 \uD558\uAE30 \uC2EB\uC5B4\uC11C \uADF8\uB9CC\uB480\uC5B4."], { w: 0.6 }, ["\uC7AC\uC791\uB144\uC758 \uC774\uB808", "\uB098\uB294 \uBAA8\uC790\uB97C \uBC97\uC5C8\uAC70\uB4E0. \uC5BC\uAD74\uC744 \uBCF4\uC5EC \uC8FC\uBA74 \uBBFF\uC5B4 \uC904 \uC904 \uC54C\uACE0."], ["\uC7AC\uC791\uB144\uC758 \uC774\uB808", "\uADFC\uB370 \uC5BC\uAD74\uC774 \uC5C6\uB354\uB77C. \uAC70\uAE30\uAE4C\uC9C0\uB294 \uC548 \uB9CC\uB4E4\uC5C8\uB098 \uBD10."], { w: 1 }, ["\uC774\uB808", "\uC5C4\uB9C8\uB294 \uBB50\uB77C\uACE0 \uD588\uB294\uB370."], ["\uC7AC\uC791\uB144\uC758 \uC774\uB808", "\uBAA8\uC790\uB97C \uB2E4\uC2DC \uC50C\uC6CC \uC92C\uC5B4. \uCDA5\uB2E4\uACE0."], { w: 1.2 }, ["\uC7AC\uC791\uB144\uC758 \uC774\uB808", "\uC800 \uC55E\uC5D0 \uC791\uB144 \uC560\uAC00 \uC788\uC5B4. \uAC54\uB294 \uC544\uC9C1 \uD654\uAC00 \uB098 \uC788\uC5B4. \uC904 \uB358\uC9C8 \uB54C \uC606\uC73C\uB85C \uBE44\uCF1C."]], r: [["\uC7AC\uC791\uB144\uC758 \uC774\uB808", "\uC5EC\uAE30 \uC549\uC544 \uC788\uC73C\uBA74 \uBB3C\uACB0\uC774 \uC774\uBD88 \uAC19\uC544."]] },
    seon: { w: "seon", n: "\uC120\uC7A5", t: [["\uC120\uC7A5", "\uAC70\uAE30 \uC544\uAC00\uC528. \uD639\uC2DC \uC544\uB798\uC5D0\uC11C \uB0B4 \uBC30\uB97C \uBD24\uB098. \uAC11\uD310\uC774 \uB354\uB7FD\uC9C4 \uC54A\uB358\uAC00."], ["\uC774\uB808", "\uAE68\uB057\uD588\uC5B4\uC694. \uB9E4\uC77C \uB2E6\uB294\uB300\uC694."], { w: 0.9 }, ["\uC120\uC7A5", "\u2026\uADF8 \uB140\uC11D\uC774 \uC544\uC9C1."], ["\uC120\uC7A5", "\uBB3C\uC744 \uCC3E\uC73C\uB7EC \uC62C\uB77C\uC654\uB294\uB370, \uBB3C\uC774 \uB108\uBB34 \uB9CE\uC544\uC11C \uB3CC\uC544\uAC00\uB294 \uAE38\uC744 \uBABB \uCC3E\uC558\uB124."], ["\uC774\uB808", "\uBC43\uACE0\uB3D9 \uC138 \uBC88\uC774\uB77C\uB358\uB370\uC694. \uB9CC\uC120\uC774\uBA74."], { w: 0.8 }, { sfx: "horn" }, { w: 0.9 }, { sfx: "horn" }, { w: 0.9 }, { sfx: "horn" }, { w: 1.1 }, ["\uC120\uC7A5", "\uB4E4\uB838\uC744\uAE4C."], ["\uC774\uB808", "\uB4E4\uB838\uC744 \uAC70\uC608\uC694."], { give: 40 }], r: [["\uC120\uC7A5", "\uB0B4\uB824\uAC08 \uB54C\uB294 \uB9D0\uC77C\uC138, \uAC11\uD310\uBD80\uD130 \uBC1F\uACA0\uB124."]] },
    chunbae1: { w: "chunbae", n: "\uC870\uCD98\uBC30", t: [["\uC870\uCD98\uBC30", "\uC5B4\uC774, \uAC70\uAE30. \uD558\uB298\uC5D0 \uB09A\uC2EF\uC904 \uB358\uC9C0\uB294 \uC560\uAC00 \uB108\uB0D0?"], ["\uC870\uCD98\uBC30", "\uC774 \uC870\uCD98\uBC30\uAC00 \uBA3C\uC800\uB2E4. \uC6D4\uCC99\uC740 \uB0B4 \uAC70\uC57C."], ["\uC774\uB808", "\uB09A\uC2EF\uC904 \uC5C9\uCF30\uB294\uB370."], ["\uC870\uCD98\uBC30", "\u2026\uC774\uAC74 \uC6D0\uB798 \uC774\uB7F0 \uBB36\uC74C\uC774\uC57C."]], r: [["\uC870\uCD98\uBC30", "\uBA3C\uC800 \uAC00\uB77C. \uD615\uB2D8\uC740 \uC900\uBE44 \uC6B4\uB3D9 \uC911\uC774\uB2E4."]] },
    keeper1: { w: "keeper", n: "\uC61B \uB4F1\uB300\uC9C0\uAE30", t: [["\uC61B \uB4F1\uB300\uC9C0\uAE30", "\uC800 \uB4F1\uB300, \uB0B4\uAC00 \uC11C\uB978 \uD574 \uC9C0\uCF30\uB124."], ["\uC61B \uB4F1\uB300\uC9C0\uAE30", "\uBC14\uB2E4\uAC00 \uC62C\uB77C\uAC04 \uB0A0 \uC9D1\uAC8C \uD558\uB098\uAC00 \uC3D9 \uB4E4\uC5B4\uAC00\uB354\uB2C8 \uC548 \uB098\uC640."], ["\uC61B \uB4F1\uB300\uC9C0\uAE30", "\uBBF8\uC6CC\uD558\uC9C4 \uB9D0\uAC8C. \uADF8\uB188\uB3C4 \uBD88\uC774 \uAEBC\uC9C8\uAE4C \uBD10 \uC800\uB7EC\uB294 \uAC8C\uC57C."], ["\uC61B \uB4F1\uB300\uC9C0\uAE30", "\uBE5B\uC774 \uC4F8\uACE0 \uC9C0\uB098\uAC08 \uB550 \uB9E4\uB2EC\uB824\uC11C \uB118\uACA8. \uB09C \uADF8\uB807\uAC8C \uB3C4\uB9DD \uB098\uC654\uC5B4."]], r: [["\uC61B \uB4F1\uB300\uC9C0\uAE30", "\uBD88 \uB044\uACE0 \uC624\uBA74, \uB0B4\uAC00 \uD55C \uC794 \uC0AC\uC9C0."]] },
    sora1: { w: "sora", n: "\uC6B0\uCCB4\uBD80 \uC18C\uB77C", t: [["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uD558\uB298 \uC6B0\uD3B8\uC785\uB2C8\uB2E4! \u2026\uC544\uC9C1 \uBC30\uB2EC\uC740 \uD55C \uBC88\uB3C4 \uBABB \uD588\uC9C0\uB9CC\uC694."], ["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uC62C\uB77C\uAC04 \uC0AC\uB78C\uB4E4\uD55C\uD14C \uBCF4\uB0B4\uB294 \uD3B8\uC9C0\uC608\uC694. \uC720\uB9AC\uBCD1\uC5D0 \uB2F4\uC544 \uB192\uC740 \uB370 \uC62C\uB824 \uB450\uBA74 \uC5B8\uC820\uAC00 \uB2FF\uC744\uAE4C \uD574\uC11C."], ["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uBC14\uB78C\uC5D0 \uB2E4 \uD769\uC5B4\uC84C\uC5B4\uC694. \uBCF4\uC774\uBA74 \uC8FC\uC6CC \uC8FC\uC2E4\uB798\uC694?"], ["\uC774\uB808", "\uBA87 \uD1B5\uC778\uB370?"], ["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uC2A4\uBB34 \uD1B5\uC774\uC694. \uD55C \uD1B5\uB3C4 \uC548 \uBC84\uB838\uC5B4\uC694."]], r: [["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uB192\uC740 \uB370\uB97C \uC798 \uBCF4\uC138\uC694. \uC720\uB9AC\uAC00 \uBC18\uC9DD\uAC70\uB824\uC694."]] },
    vendor1: { w: "vendor", n: "\uC218\uC871\uAD00 \uC7A5\uC218", ev: "whale", t: [["\uC218\uC871\uAD00 \uC7A5\uC218", "\uC5B4\uC11C \uC640! \uC774\uAC74 \uC9C4\uC9DC \uBB3C\uAC74\uC774\uC57C. \uC0C8\uB07C \uACE0\uB798."], ["\uC218\uC871\uAD00 \uC7A5\uC218", "\uD558\uB298\uC5D0\uC11C \uB5A8\uC5B4\uC9C4 \uAC78 \uC8FC\uC6E0\uC9C0. \uC9C4\uC8FC 60\uAC1C. \uD69F\uAC10\uC73C\uB85C\uB294 \uCD5C\uACE0\uC57C."], { choice: [["\uC9C4\uC8FC 60\uAC1C\uB97C \uB0B4\uACE0 \uB193\uC544\uC900\uB2E4", "buy"], ["\uADF8\uB0E5 \uC9C0\uB098\uAC04\uB2E4", "no"]] }], r: [["\uC218\uC871\uAD00 \uC7A5\uC218", "\uACE0\uB798\uB294 \uC548 \uD314\uB824. \uB2E4\uB4E4 \uCCD0\uB2E4\uB9CC \uBCF4\uACE0 \uAC00."]], done: [["\uC218\uC871\uAD00 \uC7A5\uC218", "\uB193\uC544\uC904 \uAC70\uBA74 \uC65C \uC0AC? \uCC38 \uC774\uC0C1\uD55C \uC190\uB2D8\uC774\uC57C."]] },
    chunbae2: { w: "chunbae", n: "\uC870\uCD98\uBC30", t: [["\uC870\uCD98\uBC30", "\uC5D0\uCDE8! \uB0C9\uB3D9\uCC3D\uACE0\uC5D0 \uC6D4\uCC99\uC774 \uC788\uB300\uC11C \uC654\uB354\uB2C8 \uCC38\uCE58\uB9CC \uC788\uB124."], ["\uC774\uB808", "\uB3CC\uC544\uAC00\uB294 \uAE38\uC740 \uC800\uCABD."], ["\uC870\uCD98\uBC30", "\uAE38 \uC783\uC740 \uAC70 \uC544\uB2C8\uAC70\uB4E0. \uC790, \uC774\uAC70\uB098 \uBC1B\uC544. \uC9D0\uC774 \uBB34\uAC70\uC6CC\uC11C \uADF8\uB798."], { give: 30 }], r: [["\uC870\uCD98\uBC30", "\uC548 \uCDA5\uB2E4. \uC774\uAC74 \uB5A0\uB294 \uAC8C \uC544\uB2C8\uB77C \uB9AC\uB4EC \uD0C0\uB294 \uAC70\uC57C."]] },
    dongji1: { w: "dongji", n: "\uB3D9\uC9C0", t: [["\uB3D9\uC9C0", "\uC5B8\uB2C8, \uC5BC\uC74C \uC0B4\uB798? \uB0B4\uAC00 \uAE4E\uC558\uC5B4."], ["\uB3D9\uC9C0", "\uC544\uBE60\uB294 \uC704\uC5D0 \uC788\uC5B4. \uB0B4\uAC00 \uD0DC\uC5B4\uB098\uAE30 \uC804\uC5D0 \uC62C\uB77C\uAC14\uB300."], ["\uB3D9\uC9C0", "\uC5BC\uAD74 \uBAA8\uB974\uB294\uB370, \uB9CC\uB098\uBA74 \uC54C\uC544\uBCFC\uAE4C?"], ["\uC774\uB808", "\uC544\uBE60\uAC00 \uC54C\uC544\uBCFC \uAC70\uC57C."], ["\uB3D9\uC9C0", "\u2026\uADF8\uB7FC \uD0A4 \uCEE4\uB3C4 \uB418\uACA0\uB2E4. \uC548 \uD06C\uB824\uACE0 \uD558\uACE0 \uC788\uC5C8\uAC70\uB4E0."]], r: [["\uB3D9\uC9C0", "\uC9C0\uBD95\uC5D0\uC11C \uB5A8\uC5B4\uC9C0\uB294 \uACE0\uB4DC\uB984 \uC870\uC2EC\uD574. \uC6B0\uB9AC \uC9D1 \uAC70\uB77C \uBFB0\uC871\uD574."]] },
    sora2: { w: "sora", n: "\uC6B0\uCCB4\uBD80 \uC18C\uB77C", t: [["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uACBD\uB9E4\uC0AC\uB2D8\uC740 \uD3B8\uC9C0\uB3C4 \uD314\uC544\uC694. \uC548 \uB72F\uC740 \uAC8C \uB354 \uBE44\uC2F8\uB300\uC694."], ["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uC800\uAE30 \uC190\uAC00\uB77D \uB4DC\uB294 \uAC70 \uC798 \uBCF4\uC138\uC694. \uAC70\uC9D3\uB9D0\uC740 \uD574\uB3C4 \uC22B\uC790\uB294 \uC548 \uC18D\uC5EC\uC694."]], r: [["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uD798\uB0B4\uC138\uC694! \uBC30\uB2EC \uAC08 \uB370\uAC00 \uD558\uB098 \uB354 \uC0DD\uAE30\uBA74 \uC548 \uB418\uB2C8\uAE4C\uC694."]] },
    gwak1: { w: "gwak", n: "\uACFD \uAE30\uAD00\uC0AC", t: [["\uACFD \uAE30\uAD00\uC0AC", "\uC2B9\uAC1D \uD55C \uBD84. \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4."], ["\uACFD \uAE30\uAD00\uC0AC", "\uB9C9\uCC28\uB294 \uC6D0\uB798 \uC81C\uAC00 \uBAB0\uC558\uC5B4\uC694. \uADF8\uB0A0 \uBC14\uB2E4\uAC00 \uC120\uB85C\uB97C \uD0C0\uACE0 \uC62C\uB77C\uC624\uAE38\uB798 \uBB38\uC744 \uC5F4\uC5C8\uC8E0."], ["\uACFD \uAE30\uAD00\uC0AC", "\uC0AC\uB78C\uB4E4\uC744 \uD0DC\uC6B0\uB824\uACE0\uC694. \uADF8\uB7F0\uB370 \uC5F4\uCC28\uAC00 \uBC14\uB2E4\uB97C \uD0DC\uC6CC \uBC84\uB838\uC2B5\uB2C8\uB2E4."], ["\uACFD \uAE30\uAD00\uC0AC", "\uBA38\uB9AC\uAC00 \uB545\uC5D0 \uB2FF\uC73C\uBA74 \uADF8\uB54C\uAC00 \uC815\uCC28 \uC2DC\uAC04\uC785\uB2C8\uB2E4. \uB193\uCE58\uC9C0 \uB9C8\uC138\uC694."]], r: [["\uACFD \uAE30\uAD00\uC0AC", "\uC885\uC774 \uC6B8\uB9AC\uBA74 \uC120\uB85C \uC704\uB85C. \uBAB8\uC774 \uBA3C\uC800\uC785\uB2C8\uB2E4."]] },
    chunbae3: { w: "chunbae", n: "\uC870\uCD98\uBC30", t: [["\uC870\uCD98\uBC30", "\uC57C, \uC194\uC9C1\uD788 \uB9D0\uD574 \uBD10. \uC548 \uBB34\uC12D\uB0D0."], ["\uC774\uB808", "\uBB34\uC11C\uC6CC."], ["\uC870\uCD98\uBC30", "\u2026\uADF8\uB798? \uB098\uB3C4 \uADF8\uB7F0 \uAC74 \uC544\uB2CC\uB370, \uB108\uB294 \uADF8\uB807\uAD6C\uB098."], ["\uC870\uCD98\uBC30", "\uB0B4 \uB3D9\uC0DD\uB3C4 \uADF8\uB0A0 \uC62C\uB77C\uAC14\uC5B4. \uB09A\uC2EF\uB300\uB294 \uAC54 \uAC70\uC57C. \uADF8\uB798\uC11C \uC790\uAFB8 \uC5C9\uCF1C."]], r: [["\uC870\uCD98\uBC30", "\uBA3C\uC800 \uAC00. \uAE08\uBC29 \uB530\uB77C\uAC04\uB2E4. \uC9C4\uC9DC\uB85C."]] },
    haesong1: { w: "haesong", n: "\uC591\uC2DD\uC7A5 \uD574\uC1A1", t: [["\uC591\uC2DD\uC7A5 \uD574\uC1A1", "\uAD6C\uB984\uC5D0\uB2E4 \uADF8\uBB3C \uCE58\uBA74 \uBB50\uAC00 \uAC78\uB9AC\uAC8C\uC694? \uBE44\uC608\uC694. \uC544\uC8FC \uAC00\uB054, \uD55C \uBC29\uC6B8."], ["\uC591\uC2DD\uC7A5 \uD574\uC1A1", "\uADF8\uAC78 \uD314\uC544\uC694. \uB3C4\uC2DC \uC0AC\uB78C\uB4E4\uC740 \uBE44 \uB0C4\uC0C8 \uB9E1\uC73C\uB824\uACE0 \uC904\uC744 \uC11C\uAC70\uB4E0."], ["\uC774\uB808", "\uBE68\uB798\uB294 \uC548 \uC816\uACA0\uB124."], ["\uC591\uC2DD\uC7A5 \uD574\uC1A1", "\uC816\uC5B4 \uBD24\uC73C\uBA74 \uC88B\uACA0\uB124\uC694, \uD55C \uBC88\uB9CC."]], r: [["\uC591\uC2DD\uC7A5 \uD574\uC1A1", "\uBE68\uAC1B\uACE0 \uD558\uC580 \uD1B5\uC740 \uBC1F\uC73C\uBA74 \uD280\uC5B4 \uC62C\uB77C\uC694. \uC2E0\uB098\uC8E0?"]] },
    sora3: { w: "sora", n: "\uC6B0\uCCB4\uBD80 \uC18C\uB77C", t: [["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uC800\uB294 \uC5EC\uAE30\uAE4C\uC9C0\uC608\uC694. \uB9C9\uCC28\uB294 \uC6B0\uD3B8\uC744 \uC548 \uC2E4\uC5B4 \uC900\uB300\uC694."], ["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uB300\uC2E0 \uC880 \uC804\uD574 \uC8FC\uC138\uC694. \uBC1B\uB294 \uC0AC\uB78C \uC774\uB984\uC774\uC694, \uB2E4 \uAC19\uC544\uC694."], ["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", '"\uBCF4\uACE0 \uC2F6\uC740 \uC0AC\uB78C\uC5D0\uAC8C."']], r: [["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uB2E4\uB140\uC624\uC138\uC694. \uC5EC\uAE30\uC11C \uAE30\uB2E4\uB9B4\uAC8C\uC694. \uC6B0\uCCB4\uBD80\uB294 \uC6D0\uB798 \uC798 \uAE30\uB2E4\uB824\uC694."]] },
    ijang1: { w: "ijang", n: "\uC774\uC7A5\uB2D8", t: [["\uC774\uC7A5\uB2D8", "\uC5B4\uD5C8, \uB9D0\uC21C\uC774\uB124 \uB538 \uC544\uB2C8\uB0D0. \uB9CE\uC774 \uCEF8\uAD6C\uB098."], ["\uC774\uB808", "\uC774\uC7A5\uB2D8\u2026 \uC0B4\uC544 \uACC4\uC168\uC5B4\uC694?"], ["\uC774\uC7A5\uB2D8", "\uC0B4\uC558\uB2E4\uAE30\uBCF4\uB2E4 \uB5A0 \uC788\uC9C0. \uC5EC\uAE34 \uB298 \uADF8\uB0A0 \uC544\uCE68\uC774\uC57C."], ["\uC774\uC7A5\uB2D8", "\uB124 \uC5C4\uB9C8\uAC00 \uB9E4\uC77C \uB9C8\uC744\uC744 \uC4F8\uC5B4. \uBB3C\uC0B4\uC5D0 \uB5A0\uB0B4\uB824\uAC00\uC9C0 \uB9D0\uB77C\uACE0."], ["\uC774\uC7A5\uB2D8", "\uC694\uC998\uC740 \uC0AC\uB78C\uC744 \uBABB \uC54C\uC544\uBD10. \uB180\uB77C\uC9C0 \uB9D0\uC544\uB77C."]], r: [["\uC774\uC7A5\uB2D8", "\uD68C\uAD00 \uBC29\uC1A1\uC740 \uC624\uB298\uB3C4 \uACE0\uC7A5\uC774\uAD6C\uBA3C. \uC5F4\uB450 \uD574\uC9F8."]] },
    banjang1: { w: "banjang", n: "\uBC18\uC7A5 \uC544\uC8FC\uBA38\uB2C8", t: [["\uBC18\uC7A5 \uC544\uC8FC\uBA38\uB2C8", "\uC5B4\uBA38, \uC774\uB808\uB2C8? \uBC25\uC740 \uBA39\uC5C8\uACE0?"], ["\uBC18\uC7A5 \uC544\uC8FC\uBA38\uB2C8", "\uB124 \uC5C4\uB9C8 \uADF8 \uC904, \uC6B0\uB9AC\uAC00 \uAC19\uC774 \uB4E4\uC5B4 \uC900\uB2E4 \uADF8\uB798\uB3C4 \uD63C\uC790 \uB4E0\uB300."], ["\uBC18\uC7A5 \uC544\uC8FC\uBA38\uB2C8", "\uC790\uC874\uC2EC\uC740. \uD574\uB140\uB4E4\uC774 \uB2E4 \uADF8\uB798. \uC228 \uB118\uC5B4\uAC00\uB3C4 \uD558\uB098\uB3C4 \uC548 \uD798\uB4E4\uB300."], { give: 40 }], r: [["\uBC18\uC7A5 \uC544\uC8FC\uBA38\uB2C8", '\uC774\uB530 \uBC18\uC0C1\uD68C \uC640. \uC548\uAC74\uC740 "\uC5B8\uC81C \uB0B4\uB824\uAC00\uB098".']] },
    chunbae4: { w: "chunbae", n: "\uC870\uCD98\uBC30", t: [["\uC870\uCD98\uBC30", "\u2026\uCC3E\uC558\uB2E4. \uB3D9\uC0DD."], ["\uC870\uCD98\uBC30", "\uC800\uAE30 \uC774\uC7A5\uB124 \uB9C8\uB2F9\uC5D0\uC11C \uBB3C\uC218\uC81C\uBE44 \uB728\uACE0 \uC788\uB354\uB77C. \uB098\uBCF4\uB2E4 \uC5B4\uB824. \uC544\uC9C1 \uC5F4\uD55C \uC0B4\uC774\uC57C."], ["\uC774\uB808", "\uB9D0 \uAC78\uC5C8\uC5B4?"], ["\uC870\uCD98\uBC30", '\uC544\uB2C8. \uAC54\uAC00 \uBA3C\uC800 \uD588\uC5B4. "\uC544\uC800\uC528 \uB09A\uC2EF\uC904 \uC5C9\uCF30\uC5B4\uC694."'], { w: 0.8 }, ["\uC870\uCD98\uBC30", "\uB098 \uC5EC\uAE30 \uC880 \uC788\uC744\uAC8C. \uD478\uB294 \uBC95 \uAC00\uB974\uCCD0 \uC900\uB300."]], r: [["\uC870\uCD98\uBC30", "\uC774 \uC904\uC774 \uC774\uB807\uAC8C \uC26C\uC6B4 \uAC70\uC600\uB124."]] },
    whale4: { w: "whalet", n: "\uC0C8\uB07C \uACE0\uB798", need: "whale", fly: 1, t: [["\uC0C8\uB07C \uACE0\uB798", "\uBFCC\uC6B0."], ["\uCC0C", "\uC5B4? \uADF8\uB54C \uAC54\uC57C! \uB9CE\uC774 \uCEF8\u2026 \uC544\uB2C8 \uC548 \uCEF8\uB124."], ["\uC774\uB808", "\uC9D1 \uCC3E\uC558\uAD6C\uB098."], ["\uC0C8\uB07C \uACE0\uB798", "\uBFCC\uC6B0\uC6B0."], ["\uCC0C", '"\uBE5A\uC740 \uAC1A\uB294\uB2E4"\uB294\uB370.'], ["\uC774\uB808", "\uACE0\uB798 \uB9D0\uB3C4 \uD574?"], ["\uCC0C", "\uB728\uB294 \uC560\uB4E4\uB07C\uB9AC\uB294 \uD1B5\uD574."]], r: [["\uC0C8\uB07C \uACE0\uB798", "\uBFCC\uC6B0."]] },
    hook5: { w: "hooker_idle", a: "mob", n: "\uC26C\uB294 \uBC14\uB298\uAFBC", t: [["\uC26C\uB294 \uBC14\uB298\uAFBC", "\u2026"], ["\uC774\uB808", "\uC548 \uB364\uBCBC?"], ["\uC26C\uB294 \uBC14\uB298\uAFBC", "\uC26C\uB294 \uC2DC\uAC04."], ["\uC26C\uB294 \uBC14\uB298\uAFBC", "\uC6B0\uB9AC\uB3C4 \uC6D0\uB798 \uBB3C\uACE0\uAE30\uC600\uC5B4. \uD558\uB098\uB9CC \uB354, \uD558\uB2E4\uAC00 \uBC14\uB298\uB9CC \uB0A8\uC558\uC9C0."], ["\uC26C\uB294 \uBC14\uB298\uAFBC", "\uC800 \uC704\uC5D0 \uC549\uC740 \uBD84\uB3C4, \uCC98\uC74C\uC5D4 \uADF8\uB0E5 \uBC30\uACE0\uD508 \uC0AC\uB78C\uC774\uC5C8\uB300."]], r: [["\uC26C\uB294 \uBC14\uB298\uAFBC", "\uC2ED \uBD84\uB9CC \uB354."]] },
    chunbae5: { w: "chunbae", n: "\uC870\uCD98\uBC30", t: [["\uC870\uCD98\uBC30", "\uC654\uB0D0."], ["\uC774\uB808", "\uB3D9\uC0DD\uC740."], ["\uC870\uCD98\uBC30", "\uAC19\uC774 \uB0B4\uB824\uAC00\uB824\uBA74 \uB204\uAC00 \uC904\uC744 \uB04A\uC5B4\uC57C \uD55C\uB300\uC11C."], ["\uC870\uCD98\uBC30", "\uC774\uC81C \uC548 \uC5C9\uCF1C. \uBD10\uB77C."], { give: 60 }, ["\uC870\uCD98\uBC30", "\uC6D4\uCC99\uC740 \uB108 \uC904\uAC8C. \uB09C \uBC8C\uC368 \uB09A\uC558\uB2E4."]], r: [["\uC870\uCD98\uBC30", "\uAC00. \uB4A4\uB294 \uD615\uB2D8\uC774 \uBCF8\uB2E4. \uC774\uBC88\uC5D4 \uC9C4\uC9DC\uB85C."]] }
  };
  var LT = [["1d", "\uC601\uAC10, \uD0F1\uD06C \uC790\uB9AC \uBE8F\uACBC\uC18C. \uADF8\uB7EC\uB2C8 \uBE68\uB9AC \uC640\uC11C \uB530\uC9C0\uC2DC\uC624."], ["2d", "\uC190\uB2D8, \uB9E1\uAE30\uC2E0 \uC637 \uB2E4 \uB410\uC2B5\uB2C8\uB2E4. \uC5F4\uB450 \uD574 \uC804\uC5D0\uC694. \uC548 \uCC3E\uC544\uAC00\uC154\uB3C4 \uBC84\uB9AC\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4."], ["3d", "\uD615. \uC5F0 \uB0A0\uB9AC\uB2E4 \uC904 \uB04A\uC5B4\uC84C\uC5B4. \uD63C\uB0B4\uC9C0 \uB9C8. \uB0B4\uAC00 \uCC3E\uC544\uC62C\uAC8C. \uCD98\uC0BC."], ["4d", "\uB2EC\uB9AC\uAE30 \uC77C\uB4F1 \uD558\uBA74 \uC5C5\uC5B4 \uC900\uB2E4\uBA70. \uC77C\uB4F1 \uD588\uC5B4. \uC5C5\uC5B4 \uC918."], ["5d", "\uB204\uAD6C \uAC70\uB4E0 \uC0C1\uAD00\uC5C6\uC73C\uB2C8 \uB2F5\uC7A5 \uD55C \uD1B5\uB9CC \uC8FC\uC138\uC694. \uC800\uB3C4 \uC6B0\uCCB4\uD1B5 \uC5EC\uB294 \uAE30\uBD84\uC774 \uAD81\uAE08\uD574\uC694. \uC18C\uB77C."], ["1a", "\uC544\uBE60. \uB098 \uC774\uC81C \uC2E0\uBC1C \uB048 \uD63C\uC790 \uBB36\uC5B4. \uC67C\uCABD\uC740 \uC544\uC9C1 \uBABB \uD574."], ["1b", "\uC5EC\uBCF4, \uBCF4\uD5D8\uC740 \uD574\uC9C0\uD588\uC18C. \uB2F9\uC2E0\uC774 \uC62C \uAC70\uB77C\uC11C."], ["2a", "\uC57C. \uBE4C\uB824 \uAC04 \uB9CC\uD654\uCC45 \uC548 \uC918\uB3C4 \uB41C\uB2E4. \uADF8\uB0E5 \uC640\uB77C."], ["2b", "\uC5C4\uB9C8, \uAE40\uCE58 \uB2F4\uAC14\uB294\uB370 \uB9DB\uC774 \uC548 \uB098. \uBB50\uAC00 \uBE60\uC84C\uB294\uC9C0 \uC640\uC11C \uB9D0\uD574 \uC918."], ["3a", "\uC120\uC0DD\uB2D8. \uC800 \uC878\uC5C5\uD588\uC5B4\uC694. \uAF43\uB2E4\uBC1C\uC740 \uD558\uB298\uC5D0 \uB358\uC84C\uB294\uB370 \uBC1B\uC73C\uC168\uB098\uC694."], ["3b", "\uD615. \uC790\uC804\uAC70 \uB0B4\uAC00 \uACE0\uCCE4\uC5B4. \uBE0C\uB808\uC774\uD06C\uB294 \uC548 \uACE0\uCCE4\uC5B4. \uD615\uC774 \uACE0\uCCD0 \uC900\uB314\uC796\uC544."], ["4a", "\uB538\uC544. \uB124 \uBC29 \uBD88\uC740 \uC548 \uB048\uB2E4. \uC804\uAE30\uC138\uB294 \uAC71\uC815 \uB9C8\uB77C."], ["4b", "\uD560\uBA38\uB2C8, \uB098 \uD560\uBA38\uB2C8 \uB418\uB294 \uC911\uC774\uC57C. \uC694\uC998 \uD5C8\uB9AC\uAC00 \uB611\uAC19\uC774 \uC544\uD30C."], ["5a", "\uB204\uAD6C\uB4E0 \uC77D\uB294 \uBD84\uAED8. \uC800\uB294 \uBCF4\uB0BC \uC0AC\uB78C\uC774 \uC5C6\uC5B4\uC694. \uADF8\uB798\uB3C4 \uD55C\uBC88 \uC368 \uBCF4\uACE0 \uC2F6\uC5C8\uC5B4\uC694."], ["5b", "\uC774\uB808\uC5D0\uAC8C. \uBC1B\uB294 \uC0AC\uB78C\uC774 \uC544\uB798\uC5D0 \uC788\uC5B4\uC11C \uBABB \uBD80\uCCE4\uB2E4. \uC798 \uC9C0\uB0B4\uC9C0. \uBE44 \uC624\uBA74 \uC54C\uC544\uC11C \uD574\uB77C. \uC5C4\uB9C8\uAC00."], ["1c", "\uC6B0\uB9AC \uAC15\uC544\uC9C0 \uCF69\uC774\uC5D0\uAC8C. \uB124 \uBC25\uADF8\uB987\uC740 \uADF8\uB300\uB85C \uC788\uC5B4. \uBB3C\uB9CC \uB9E4\uC77C \uAC08\uC544."], ["2c", "\uC0AC\uC7A5\uB2D8, \uBC00\uB9B0 \uC6D4\uAE09\uC740 \uB410\uACE0\uC694. \uAC00\uAC8C \uBB38 \uC5F4\uC5B4 \uB450\uC168\uC5B4\uC694. \uADF8\uAC83\uB9CC \uB2EB\uC544 \uC8FC\uC138\uC694."], ["3c", "\uAE30\uB2E4\uB9AC\uC9C0 \uB9D0\uB77C\uACE0 \uC4F0\uB824\uB2E4\uAC00 \uB2E4\uC2DC \uC501\uB2C8\uB2E4. \uAE30\uB2E4\uB9B4\uAC8C\uC694."], ["4c", "\uC5B8\uB2C8, \uADF8\uB0A0 \uC2F8\uC6B4 \uAC70 \uB0B4\uAC00 \uBBF8\uC548. \uADFC\uB370 \uC5B8\uB2C8\uAC00 \uBA3C\uC800 \uD588\uC5B4."], ["5c", "\uB098\uC5D0\uAC8C. \uB2E4 \uC77D\uC5C8\uC73C\uBA74 \uC774\uC81C \uADF8\uB9CC \uC62C\uB824\uB2E4\uBCF4\uACE0 \uB0B4\uB824\uAC00\uC790."]];
  var CREDITS = ["\uC6D4\uCC99", "", "\uAE30\uD68D \xB7 \uC81C\uC791", "\uD5C8\uD0DC\uD601", "", "\uC774\uB808", "\uCC0C", "", "\uB9C9\uC21C \uD560\uB9E4", "\uC870\uCD98\uBC30\uC640 \uC870\uCD98\uC0BC", "\uC7AC\uBD09\uC0AC \uC5F0 \xB7 \uAD6C\uB450\uB2E6\uC774 \uAD6C\uC528", "\uAE30\uC0C1 \uCE90\uC2A4\uD130 \uB9D1\uC74C", "\uB2EC\uC218\uC640 \uC120\uC7A5", "\uC7AC\uC791\uB144\uC758 \uC774\uB808 \xB7 \uC791\uB144\uC758 \uC774\uB808", "\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\uACFD \uAE30\uAD00\uC0AC", "\uB3D9\uC9C0", "\uACE0\uC591\uC774 \uBA78\uCE58", "", "\uAC74\uC774\uC640 \uBB3C\uC774 \xB7 \uB9CC\uBCF5", "\uBC29\uD328\uC5F0 \uAC00\uC624\uB9AC \xB7 \uD558\uB098\uB9CC\uB354", "\uB4F1\uB300\uC9C0\uAE30 \xB7 \uACBD\uB9E4\uC0AC \xB7 \uB9C9\uCC28", "\uBB3C\uC228", "\uB09A\uC2DC\uAFBC", "", "\uAE00\uAF34  \uAC08\uBB34\uB9AC (OFL)", "", "", "\uBE44\uAC00 \uC624\uBA74", "\uBE68\uB798\uB97C \uAC77\uC73C\uC138\uC694"];

  // web/src/story4.js
  var TX = {};
  var W_ = (k, l, x) => {
    T2[k] = l;
    delete C2[k];
    delete C[k];
    if (x) TX[k] = x;
  };
  var z = (s) => ["\uCC0C", s];
  var r = (s) => ["\uC774\uB808", s];
  Object.assign(CHQ, { 1: "\uC5C4\uB9C8\uB294 \uC544\uC9C1 \uC800 \uC704\uC5D0 \uC788\uC744\uAE4C" });
  MEMO.push(["dry", 1, "\uBABB \uB530\uB77C \uC62C\uB77C\uAC04 \uBB3C\uACE0\uAE30\uB4E4\uC740 \uD558\uB298\uC5D0\uC11C \uB0B4\uB824\uC624\uB294 \uC816\uC740 \uBC14\uB78C\uC744 \uB9C8\uC2DC\uBA70 \uBC84\uD2F4\uB2E4. \uB09A\uC544 \uC62C\uB9AC\uBA74 \uBC14\uB2E4\uB85C \uB3CC\uC544\uAC04\uB2E4."]);
  MEMO.sort((a, b) => a[1] - b[1]);
  Object.assign(T2, {
    t_move: [z("\uC624\uB978\uCABD\uC774 \uD56D\uAD6C \uB05D\uC774\uC57C. \uAC00\uC790.")],
    t_atk: [z("\uB9DD\uB465\uC774\uB2E4. \uADF8\uB0A0 \uBABB \uB530\uB77C \uC62C\uB77C\uAC04 \uC560\uB4E4\uC774\uC57C."), r("\uD558\uB298\uC5D0\uC11C \uC816\uC740 \uBC14\uB78C\uC774 \uB0B4\uB824\uC640. \uADF8\uAC78 \uB9C8\uC2DC\uACE0 \uBC84\uD2F0\uB294 \uAC70\uC57C."), z("\uB298 \uBAA9\uC774 \uB9C8\uB974\uB2C8\uAE4C \uB124 \uBB3C\uD1B5\uB9CC \uBCF4\uBA74 \uB2EC\uB824\uB4DC\uB294\uAD6C\uB098."), r("\uD574\uCE58\uB294 \uAC70 \uC544\uB2C8\uC57C. \uB09A\uC544\uC11C \uBC14\uB2E4\uB85C \uC62C\uB824 \uBCF4\uB0B4\uB294 \uAC70\uC9C0.")],
    t_dash: [z("\uD2C8\uC774 \uB113\uB124. \uB300\uC2DC! \uC870\uC774\uC2A4\uD2F1\uC744 \uD719 \uB450 \uBC88 \uBC00\uC5B4\uB3C4 \uB098\uAC00."), z("\uB300\uC2DC\uB294 \uB450 \uBC88\uAE4C\uC9C0 \uBAA8\uC5EC. \uC5EC\uB35F \uBC29\uD5A5 \uB2E4 \uB3FC.")],
    t_pull: [z("\uAC08\uB9E4\uAE30\uB294 \uC904\uB85C \uB09A\uC544\uC11C \uB04C\uC5B4\uB0B4\uB824."), z("\uAC19\uC740 \uB188\uC744 \uC790\uAFB8 \uB04C\uBA74 \uC904\uC744 \uBB3C\uACE0 \uBC84\uD2F0\uB2C8\uAE4C, \uB04C\uC5C8\uC73C\uBA74 \uBCA0\uACE0.")],
    t_crab: [z("\uC800 \uB4DC\uB7FC\uD1B5, \uC55E\uC5D0\uC11C\uB294 \uC798 \uC548 \uB6AB\uB824."), z("\uB300\uC2DC\uB85C \uB6AB\uACE0 \uC9C0\uB098\uAC00. \uC9C0\uB098\uAC04 \uC801\uC740 \uC904\uC5D0 \uAFF0\uC5EC."), z("\uADF8\uB54C \uBCA0\uBA74 \uAFF0\uC778 \uB188\uB4E4\uC744 \uD55C\uAEBC\uBC88\uC5D0 \uB2F9\uACA8 \uBC84\uB9B4 \uC218 \uC788\uC5B4!")],
    t_parry: [z("\uB188\uB4E4 \uBB34\uAE30\uAC00 \uB178\uB797\uAC8C \uBC88\uCA4D\uC774\uBA74 \uB09A\uC2EF\uC904! \uADF8\uAC8C \uCC54\uC9C8\uC774\uC57C."), z("\uBE68\uAC04 \uBC88\uCA4D\uC784\uC740 \uBABB \uBC1B\uC544. \uB300\uC2DC\uB85C \uD53C\uD574.")],
    t_coat: [z("\uB530\uAC1C\uBE44\uB97C \uB450\uB978 \uB188\uC774\uB124. \uBA87 \uBC88 \uAE68\uBA74 \uBC97\uACA8\uC838."), z("\uB300\uC2DC\uB85C \uAFF0\uC5B4\uC11C \uB2F9\uAE30\uBA74 \uB354 \uBE68\uB9AC \uBC97\uACA8\uC9C0\uACE0.")],
    t_water: [z("\uBB3C\uB9C9\uC774\uC57C. \uBCA0\uB2E4 \uBCF4\uBA74 \uD130\uC838.")],
    t_bell2: [z("\uC885\uC744 \uC804\uBD80 \uC6B8\uB9AC\uBA74 \uBB38\uC774 \uC5F4\uB9B0\uB300. \uCE7C\uC774\uB4E0 \uC904\uC774\uB4E0 \uB2FF\uAE30\uB9CC \uD558\uBA74 \uB3FC.")],
    t_link: [z("\uB450 \uB9C8\uB9AC \uB118\uAC8C \uAFF0\uC5C8\uC744 \uB54C \uB2F9\uAE30\uBA74 \uC18C\uB9AC\uBD80\uD130 \uB2EC\uB77C. \uD574 \uBD10.")],
    t_star: [z("\uBD88\uAC00\uC0AC\uB9AC\uB294 \uB358\uC9C4 \uD314\uC774 \uB3CC\uC544\uC640. \uB4A4\uB3C4 \uC870\uC2EC\uD574.")],
    t_squid: [z("\uC624\uC9D5\uC5B4\uB294 \uBA39\uBB3C\uC744 \uBFDC\uAE30 \uC804\uC5D0 \uBAB8\uC744 \uC6C0\uCE20\uB824.")]
  });
  W_("c1b_in", [z("\uBC30 \uBB34\uB364\uC774\uB124. \uBB3C\uC774 \uB3CC\uC544\uC62C \uC904 \uC54C\uACE0 \uBC84\uD2F0\uB358 \uBC30\uB4E4\uC774\uB798."), r("\uB3CC\uC544\uC62C \uAC70\uC57C.")]);
  W_("c1e_in", [z("\uC640\u2026 \uC9C4\uC9DC \uBC14\uB2E5\uC774\uB124."), r("\uC6D0\uB798 \uBB3C\uC774 \uC5F4 \uAE38\uC774\uC5C8\uC5B4. \uC904\uC774 \uC800 \uB4F1\uB300 \uCABD\uC73C\uB85C \uC774\uC5B4\uC838.")], { note: "rope" });
  W_("c1e_out", [z("\uC2E0\uBC1C\uC774 \uC804\uBD80 \uD55C \uC9DD\uC529\uC774\uC57C."), r("\uB04C\uB824 \uC62C\uB77C\uAC00\uBA74\uC11C \uBC97\uACA8\uC9C4 \uAC70\uC57C. \uADF8\uB0A0 \uB9C8\uC744 \uC0AC\uB78C \uBC18\uC774 \uC62C\uB77C\uAC14\uC5B4.")], { note: "dry" });
  W_("c1f_in", [z("\uBB34\uC2A8 \uC18C\uB9AC \uC548 \uB4E4\uB824? \uD30C\uB2E5\uD30C\uB2E5\uD558\uB294 \uAC70.")]);
  W_("c1g_in", [z("\uBB3C\uD0F1\uD06C\uB85C \uBB3C\uC744 \uBCF4\uB0B4\uB358 \uC218\uB85C\uB798. \uB3CC\uB85C \uB9C9\uD614\uB124."), r("\uAE68\uACE0 \uAC00\uC790. \uAE08 \uAC04 \uB370\uB294 \uCE7C\uB85C\uB3C4 \uBB34\uB108\uC838.")]);
  W_("c1h_in", [z("\uB4F1\uB300 \uC548\uC774\uC57C. \uAF2D\uB300\uAE30\uAE4C\uC9C0 \uBEE5 \uB6AB\uB838\uB124."), r("\uC904\uC774 \uAF2D\uB300\uAE30 \uCC3D\uBB38\uC73C\uB85C \uB4E4\uC5B4\uAC00.")]);
  W_("c1h_mid", [z('\uBCBD\uC5D0 \uB4F1\uB300\uC9C0\uAE30 \uC544\uC800\uC528 \uAE00\uC528. "\uC720\uC6D4 \uC2ED\uC0BC\uC77C. \uBB3C\uC774 \uAC70\uAFB8\uB85C \uC120\uB2E4."'), z('"\uC2ED\uC0AC\uC77C. \uC9D1\uAC8C\uAC00 \uBD88\uC744 \uC9C0\uD0A4\uACA0\uB2E4\uACE0 \uC548 \uB098\uC628\uB2E4. \uB450\uACE0 \uAC04\uB2E4."')]);
  W_("c1j_in", [z("\uC800\uAC70 \uC804\uBD80 \uACE0\uB798 \uD55C \uB9C8\uB9AC \uBF08\uC57C?"), r("\uB108\uBB34 \uBB34\uAC70\uC6CC\uC11C \uBABB \uB530\uB77C\uAC14\uB300.")]);
  W_("c1i_in", [["\uC870\uCD98\uBC30", "\uC5B4\uC774, \uD558\uB298 \uB09A\uC2DC\uAFBC! \uC800 \uAE43\uBC1C\uAE4C\uC9C0 \uB204\uAC00 \uBA3C\uC800 \uAC00\uB098 \uB0B4\uAE30\uD560\uAE4C?"]]);
  W_("c1k_in", [z("\uBB3C\uAE38\uC774 \uBC30 \uC18D\uC73C\uB85C \uC774\uC5B4\uC9C0\uB124. \uB2EC\uC218\uAC00 \uB2E6\uB358 \uBC30\uC57C?"), r("\uB9CC\uC120\uD638. \uADF8\uB0A0 \uBB3C\uC774 \uBE60\uC838\uC11C \uBABB \uB5B4\uC5B4.")]);
  W_("c1k_mid", [z("\uC120\uC7A5 \uC77C\uC9C0\uC57C. \uBB3C \uCC3E\uC73C\uB7EC \uD558\uB298\uB85C \uAC14\uB300."), r("\uB3CC\uC544\uC624\uB294 \uAE38\uC740 \uC548 \uC801\uD600 \uC788\uB124.")]);
  W_("c1l_in", [z("\uD558\uC597\uB2E4. \uB208\uC774\uC57C?"), r("\uC18C\uAE08. \uBC14\uB2F7\uBB3C \uB9D0\uB9AC\uB358 \uBC2D\uC774\uC57C.")]);
  W_("c1l_out", [z("\uB4F1\uB300\uB2E4. \uAC00\uAE4C\uC774\uC11C \uBCF4\uB2C8\uAE4C \uC5C4\uCCAD \uD06C\uB124.")]);
  W_("c1d_in", [z("\uBB3C\uD0F1\uD06C \uB3D9\uB124\uB2E4. \uBE44 \uBC1B\uC73C\uB824\uACE0 \uD558\uB098\uC529 \uC62C\uB824\uB1A8\uB300.")]);
  W_("c1c_in", [z("\uBC24\uC5D0 \uBCF4\uB2C8\uAE4C \uD558\uB298\uC774 \uC9C4\uC9DC \uBC14\uB2E4 \uAC19\uB2E4."), r("\uC9C4\uC9DC \uBC14\uB2E4\uC57C.")]);
  W_("c1g_out", [["", '\uBB3C\uD0F1\uD06C \uD560\uBA38\uB2C8\uC758 \uCABD\uC9C0. "\uC218\uB85C \uB6AB\uC740 \uC0AC\uB78C\uC5D0\uAC8C. \uBB3C \uC624\uBA74 \uCCAB \uC794\uC740 \uC790\uB124 \uAC78\uC138."']]);
  W_("c2e_in", [z("\uB2E4\uB4E4 \uBB58 \uC0AC\uB824\uACE0 \uC774\uB807\uAC8C \uAE30\uB2E4\uB824?"), ["\uC904 \uC120 \uC0AC\uB78C", "\uC2E0\uBC1C \uD55C \uC9DD. \uC6B0\uB9AC \uC544\uB4E4 \uAC70."], r("\uB5A8\uC5B4\uC9C4 \uAC74 \uC804\uBD80 \uC5EC\uAE30 \uC788\uAD6C\uB098.")]);
  W_("c2b_in", [z("\uC73C, \uCD94\uC6CC. \uB098 \uC5BC\uBA74 \uAC00\uB77C\uC549\uB294\uB370.")]);
  W_("c2_mid", [z("\uB5A8\uC5B4\uC9C4 \uAC78 \uC5EC\uAE30\uC11C \uD310\uB2E4\uB354\uB2C8, \uC2E0\uBC1C\uB9CC \uCC9C \uCF24\uB808\uB124."), r("\uD55C \uC9DD\uC529\uC774\uC57C. \uC804\uBD80.")]);
  W_("c2b_out", [z("\uC0C1\uC790 \uB3C4\uC7A5 \uBD24\uC9C0. \uB2EC \uBAA8\uC591."), r("\uC0AC\uB78C \uD558\uB098 \uB4E4\uC5B4\uAC08 \uD06C\uAE30\uC57C. \uD574\uB9C8\uB2E4 \uD558\uB098\uC529."), z("\uC9C0\uBD95 \uC704 \uC7AC\uBD09\uC0AC\uAC00 \uADF8 \uC190\uB2D8 \uBB3C\uAC74\uC744 \uB9CC\uB4E0\uB300.")], { note: "seal" });
  W_("c2f_in", [z("\uC218\uC870\uAC00 \uB2E4 \uAEBC\uC838 \uC788\uC5B4. \uBC30\uC804\uD568\uC744 \uB450\uB4DC\uB9AC\uBA74 \uCF1C\uC9C0\uB824\uB098.")]);
  W_("c2h_in", [["\uACBD\uB9E4\uC0AC", "\uC790! \uC624\uB298 \uBC24 \uB9C8\uC9C0\uB9C9 \uC21C\uC11C\uAC00 \uB0A8\uC558\uC2B5\uB2C8\uB2E4!"], r("\uC7A5\uBD80\uB294 \uBB34\uB300\uC5D0 \uC788\uB300. \uC9C0\uB098\uAC00\uC57C \uB3FC.")]);
  W_("c2i_in", [z("\uD558\uB298\uC5D0\uC11C \uBD88\uBE5B \uD558\uB098\uAC00 \uC654\uB2E4 \uAC14\uB2E4 \uD574."), r("\uB204\uAC00 \uB0B4\uB824\uB2E4\uBCF4\uB294 \uAC70\uC57C. \uC9C0\uBD95 \uBC11\uC73C\uB85C \uAC00\uC790.")]);
  W_("c2j_in", [z("\uBC14\uB2E5\uC774 \uD1B5\uC9F8\uB85C \uC5BC\uC74C\uC774\uC57C. \uBA48\uCD94\uB824\uACE0 \uD558\uC9C0 \uB9D0\uACE0 \uBBF8\uB044\uB7EC\uC838!")]);
  W_("c2k_in", [z("\uC804\uBD80 \uC704\uB85C \uC62C\uB77C\uAC00\uB294 \uC9D0\uC774\uC57C. \uB2EC \uB3C4\uC7A5 \uC0C1\uC790\uB3C4 \uC5EC\uAE30\uC11C \uC2E4\uB838\uACA0\uB124.")]);
  W_("c2k_out", [z("\uC544\uAE4C \uADF8 \uB9E4\uB4ED, \uC65C \uADF8\uB807\uAC8C \uC624\uB798 \uBD24\uC5B4?"), r("\uC544\uB294 \uB9E4\uB4ED\uC774\uB77C\uC11C.")]);
  W_("c2l_in", [z("\uB2E4\uB4E4 \uBC15\uC218\uB3C4 \uC548 \uCE58\uACE0 \uC549\uC544\uB9CC \uC788\uC5B4.")]);
  W_("c2l_out", [z("\uB9E8 \uC55E\uC904 \uAC00\uC6B4\uB370\uB9CC \uBE44\uC5C8\uC5B4. \uC608\uC57D\uC11D. \uC774\uB984\uC774 \uB2EC\uC774\uB798.")]);
  W_("c2c_in", [z("\uACBD\uB9E4\uC7A5 \uC9C0\uD558\uAC00 \uD1B5\uC9F8\uB85C \uC218\uC870\uC57C!"), r("\uC228\uC740 \uC26C\uC5B4\uC9C0\uB124."), z("\uC5EC\uAE30 \uBB3C\uC740 \uC0AC\uB78C\uC744 \uAE30\uC5B5\uD558\uAC70\uB4E0. \u2026\uC774\uB7F0 \uAC74 \uC5B4\uB514\uC11C \uB4E4\uC5C8\uC9C0, \uB098?")]);
  W_("c2d_in", [z("\uC2DC\uC7A5 \uC9C0\uBD95\uC774\uC57C. \uAC04\uD310\uC774 \uBC15\uC790\uB97C \uD0C0\uB124.")]);
  W_("c2c_out", [z("\uC704\uC5D0\uC11C \uC22B\uC790 \uC138\uB294 \uC18C\uB9AC\uAC00 \uB4E4\uB824.")]);
  W_("c3e_in", [z("\uAD6C\uB984\uC5D0\uC11C \uBC88\uAC1C\uAC00 \uB5A8\uC5B4\uC838. \uBC14\uB2E5\uC774 \uBC88\uCA4D\uC774\uBA74 \uAC70\uAE30\uB85C \uC640."), r("\uBCF4\uACE0 \uBE44\uD0A4\uBA74 \uB3FC.")]);
  W_("c3b_in", [z("\uAD6C\uB984 \uC704\uB2E4. \u2026\uC800\uAE30 \uB2EC. \uBC29\uAE08 \uAE4C\uB531\uD558\uC9C0 \uC54A\uC558\uC5B4?"), r("\uB2EC\uC740 \uC6D0\uB798 \uC6C0\uC9C1\uC5EC."), z("\uC544\uB2C8. \uAE4C\uB531\uD588\uB2E4\uACE0.")]);
  W_("c3i_in", [z("\uAD6C\uB984\uC5D0 \uC6C5\uB369\uC774\uAC00 \uACE0\uC5EC \uC788\uC5B4. \uB09A\uC2DC \uC758\uC790\uAE4C\uC9C0 \uC788\uACE0."), r("\uD558\uB098\uB9CC \uB09A\uACE0 \uAC08\uAE4C.")]);
  W_("c3j_in", [z("\uB2A5\uC120 \uC804\uCCB4\uAC00 \uBC88\uAC1C\uBC2D\uC774\uC57C. \uBC88\uCA4D\uC774\uB294 \uC790\uB9AC\uB9CC \uD53C\uD574!")]);
  W_("c3k_in", [["\uB77C\uB514\uC624", "\u2026\uC804\uAD6D \uB9D1\uC74C\uC785\uB2C8\uB2E4. \uB0B4\uC77C\uB3C4, \uBAA8\uB808\uB3C4\u2026"], z("\uB9E4\uC77C \uC544\uCE68 \uB4E3\uB358 \uBC29\uC1A1\uC774 \uC5EC\uAE30\uC11C \uB098\uAC00\uB294 \uAC70\uC600\uC5B4.")]);
  W_("c3k_radio", [z('\uC6D0\uACE0 \uBB49\uCE58\uC57C. \uC804\uBD80 "\uBE44\uAC00 \uC635\uB2C8\uB2E4."\uB9CC \uC801\uD600 \uC788\uC5B4.'), r("\uD2C0\uB9B4 \uB0A0\uC744 \uAE30\uB2E4\uB9AC\uBA74\uC11C \uC5F0\uC2B5\uD55C \uAC70\uC57C.")]);
  W_("c3k_out", [["\uB77C\uB514\uC624", "\uC624\uB298\uC758 \uB0A0\uC528\uC600\uC2B5\uB2C8\uB2E4. \u2026\uB05D\uAE4C\uC9C0 \uB4E4\uC5B4 \uC8FC\uC154\uC11C \uAC10\uC0AC\uD569\uB2C8\uB2E4."], r("\uB9E4\uC77C \uB4E4\uC5C8\uC796\uC544.")]);
  W_("c3l_in", [z("\uC904 \uB04A\uAE34 \uC5F0\uC774 \uC804\uBD80 \uC5EC\uAE30 \uAC78\uB824 \uC788\uC5B4."), r("\uC783\uC5B4\uBC84\uB9B0 \uAC74 \uB2E4 \uC774 \uBC14\uB78C\uC744 \uD0C0\uACE0 \uC640.")]);
  W_("c3l_out", [z("\uC800 \uC0AC\uB78C, \uB298 \uC6C3\uAE30\uAE30\uB9CC \uD558\uB294 \uC904 \uC54C\uC558\uC5B4.")]);
  W_("c3c_in", [z("\uBCC4\uC774 \uADF8\uBB3C\uC5D0 \uAC78\uB824 \uC788\uC5B4. \uB9D0\uB824\uC11C \uD30C\uB294 \uAC70\uC57C?"), r("\uC190\uB300\uC9C0 \uB9C8. \uB0A8\uC758 \uAC70\uB2C8\uAE4C.")]);
  W_("c3d_in", [z("\uD654\uBB3C\uC120\uC774\uB798. \uC0AC\uB78C \uB9D0\uACE0 \uC9D0\uB9CC \uC62C\uB77C\uAC00\uB294 \uAE38.")]);
  W_("c3_out", [z("\uD3ED\uD48D\uC744 \uBE60\uC838\uB098\uC654\uB2E4. \uC800 \uC704\uC5D0 \uC815\uB958\uC7A5\uC774 \uBCF4\uC5EC.")]);
  W_("c4b_in", [z("\uC5EC\uAE34 \uBE5B\uC774 \uC5C6\uC5B4. \uB098\uB9CC \uCF1C\uC838 \uC788\uB124."), r("\uB4E0\uB4E0\uD558\uB2E4.")]);
  W_("c4e_in", [z("\uB9CC\uAD6D\uAE30 \uC904\uC774 \uB5A0\uB2E4\uB140. \uD559\uAD50\uAE4C\uC9C0 \uC774\uC5B4\uC838 \uC788\uC5B4.")]);
  W_("c4e_mid", [r('\uB2F4\uC7A5\uC5D0 \uB0B4\uAC00 \uC4F4 \uAC70\uC57C. "\uC774\uB808 \uC654\uB2E4 \uAC10."'), z('\uBC11\uC5D0 \uC0C8\uB85C \uC4F4 \uAC83\uB3C4 \uC788\uC5B4. "\uC5C4\uB9C8\uB3C4 \uC654\uB2E4 \uAC10."'), r("\u2026\uB9E4\uC77C \uB2E4\uB154\uB098 \uBD10. \uC774 \uAE38.")]);
  W_("c4f_in", [z("\uBB3C\uC0B4\uC774 \uBCBD\uCC98\uB7FC \uC11C \uC788\uC5B4. \uB300\uC2DC\uBA74 \uB6AB\uC744 \uC218 \uC788\uACA0\uB2E4.")]);
  W_("c4g_in", [r("\uBD88\uD131\uC774\uC57C. \uD574\uB140\uB4E4\uC774 \uBAB8 \uB179\uC774\uB358 \uB370."), z("\uBB3C\uC18D\uC778\uB370 \uBD88\uC774 \uCF1C\uC838 \uC788\uC5B4.")], { goal: "\uBD88\uAC00\uC5D0 \uC549\uC790" });
  W_("c4i_in", [["\uC870\uCD98\uBC30", "\uC654\uB0D0. \uD559\uAD50 \uB4B7\uC0B0 \uC9C0\uB984\uAE38\uC740 \uB0B4\uAC00 \uC81C\uC77C \uC798 \uC54C\uC9C0."]]);
  W_("c4j_in", [r("\uB3D9\uB124 \uC6B0\uBB3C\uC774\uC57C. \uC81C\uC77C \uAE4A\uC740 \uB370.")]);
  W_("c4k_in", [z("\uC0AC\uB78C\uC740 \uC5C6\uB294\uB370 \uAC00\uAC8C\uB9C8\uB2E4 \uBD88\uC774 \uCF1C\uC838 \uC788\uC5B4."), r("\uB204\uAC00 \uB9E4\uC77C \uCF1C\uB294 \uAC70\uC57C. \uC7A5 \uBCF4\uB824\uACE0.")]);
  W_("c4k_out", [z("\uBC30\uACE0\uD504\uB2E4. \uCC0C\uAC00 \uBC30\uACE0\uD50C \uC218\uB3C4 \uC788\uB098?"), r("\uC5C4\uB9C8 \uB9CC\uB098\uBA74 \uBC25 \uB2EC\uB77C\uACE0 \uD558\uC790.")]);
  W_("c4l_in", [z("\uBC30\uAC00 \uB5A0 \uC788\uC5B4!"), r("\uADF8\uB0A0 \uC62C\uB77C\uAC04 \uBC30\uB4E4\uC774\uC57C. \uB204\uAC00 \uD558\uB098\uC529 \uBB36\uC5B4 \uB480\uC5B4.")]);
  W_("c4l_out", [z("\uBC30\uB3C4, \uC9D1\uB3C4, \uC6B0\uBB3C\uB3C4. \uC804\uBD80 \uD55C \uC0AC\uB78C\uC774 \uBB36\uC740 \uAC70\uC57C."), r("\uB450 \uBC88 \uAC10\uACE0, \uD55C \uBC88 \uC811\uACE0.")]);
  W_("c4d_in", [z("\uB9CC\uAD6D\uAE30\uAC00 \uAC78\uB824 \uC788\uC5B4. \uC6B4\uB3D9\uD68C \uB0A0\uC774\uC5C8\uAD6C\uB098."), r("\u2026\uB098 \uB2EC\uB9AC\uAE30 \uC5F0\uC2B5\uD588\uC5C8\uC5B4.")]);
  W_("c4c_in", [z("\uBB3C\uC18D\uC778\uB370 \uB178\uC744\uC774 \uC9C0\uB124."), r("\uADF8\uB0A0 \uC800\uB141\uC774 \uC544\uC9C1 \uC548 \uB05D\uB09C \uAC70\uC57C.")]);
  W_("c5e_mid", [z("\uB9E8\uBC1C \uBC1C\uC790\uAD6D\uC774\uC57C. \uAC14\uB2E4\uAC00 \uC548 \uB3CC\uC544\uC628 \uBC1C\uC790\uAD6D."), z('\uC606\uC5D0 \uC791\uC740 \uAE00\uC528. "\uAE08\uBC29 \uAC08\uAC8C."')]);
  W_("c5i_in", [z("\uB2EC\uC774 \uC790\uAFB8 \uC774\uCABD\uC744 \uBE44\uCDB0. \uCC3E\uACE0 \uC788\uB294 \uAC83 \uAC19\uC544."), r("\uBB58?"), z("\u2026\uB098\uB97C.")]);
  W_("c5j_in", [z("\uBC1F\uC744 \uB370\uAC00 \uD558\uB098\uB3C4 \uC5C6\uC5B4. \uC804\uBD80 \uC904\uC774\uC57C."), r("\uC904\uC774\uBA74 \uB410\uC5B4.")]);
  W_("c5k_in", [z("\uB4F1\uB300\uAC00 \uAC70\uAFB8\uB85C \uC11C \uC788\uC5B4."), r("\uC218\uBA74\uC5D0 \uBE44\uCE5C \uAC70\uC57C. \uC800\uCABD\uC774 \uBB3C\uC18D\uC774\uB2C8\uAE4C.")]);
  W_("c5k_room", [z("\uC5EC\uAE30\uC5D0\uB3C4 \uD0A4 \uC7AC\uB294 \uAE08\uC774 \uC788\uC5B4. \uD558\uB098, \uB458\u2026 \uB124 \uAC1C\uC5D0\uC11C \uB04A\uACBC\uC5B4."), r("\uB124 \uC0B4\uAE4C\uC9C0\uB294, \uC9D1\uC5D0 \uAC14\uC5C8\uB098 \uBD10.")]);
  W_("c5k_out", [z("\uB4F1\uB300\uB294 \uB3CC\uC544\uC624\uB77C\uACE0 \uCF1C\uB294 \uAC70\uC796\uC544. \uC800\uAC74 \uB204\uAD6C\uB354\uB7EC \uC624\uB77C\uB294 \uBD88\uC774\uC57C?")]);
  W_("c5l_in", [z("\uC7A1\uC740 \uAC78 \uC804\uBD80 \uAC78\uC5B4 \uB1A8\uC5B4."), r("\uD558\uB098\uB3C4 \uC548 \uBA39\uC5C8\uC5B4. \uC804\uBD80 \uADF8\uB300\uB85C\uC57C.")]);
  W_("c5l_out", [z("\uC800 \uB2EC\uC774 \uC228 \uC26C\uB294 \uC18C\uB9AC\uAC00 \uB4E4\uB824."), r("\uBB34\uC11C\uC6B0\uBA74 \uC8FC\uBA38\uB2C8\uC5D0 \uB4E4\uC5B4\uAC00 \uC788\uC5B4."), z("\uC544\uB2C8. \uB05D\uAE4C\uC9C0 \uBCFC\uB798.")]);
  W_("c5b_in", [z("\uB0A8\uC758 \uB09A\uC2DC \uAC00\uBC29 \uC18D\uC5D0 \uB4E4\uC5B4\uC628 \uAE30\uBD84\uC774\uC57C.")]);
  W_("c5d_in", [z("\uB2EC \uADF8\uB298\uC774\uC57C. \uC5EC\uAE34 \uC790\uAFB8 \uBAB8\uC774 \uB5A0.")]);
  W_("c5c_in", [z("\uC800 \uB2EC, \uC544\uAE4C\uBCF4\uB2E4 \uCEE4\uC84C\uC9C0?"), r("\uAC00\uAE4C\uC6CC\uC9C4 \uAC70\uC57C.")]);
  W_("c3g_in", [z("\uBC14\uB78C\uC774 \uBA4E\uC5C8\uB2E4. \uC5EC\uAE30\uC11C \uC26C\uC5B4 \uAC00\uC790."), r("\uB0B4\uC77C \uC5ED\uC5D0 \uB3C4\uCC29\uD558\uBA74, \uBABB \uB3CC\uC544\uC62C \uC218\uB3C4 \uC788\uC796\uC544.")], { goal: "\uBD88\uAC00\uC5D0 \uC549\uC790" });
  var HOLD = /^(get_|r_|m\d|b\d|i\d|s_|p_|rw_|end|home|post|finale|letters)/;
  for (const O of [C, C2]) for (const k in O) {
    const l = O[k];
    if (HOLD.test(k) || !Array.isArray(l) || !l.length || T2[k]) continue;
    const t = l.filter(Array.isArray), x = l.filter((q) => !Array.isArray(q));
    if (t.length && t.length <= 4 && x.every((q) => ["w", "lb", "cam", "note", "goal"].some((n2) => n2 in q))) {
      const n2 = x.find((q) => q.note), g2 = x.find((q) => q.goal);
      W_(k, t, n2 || g2 ? { note: n2 && n2.note, goal: g2 && g2.goal } : null);
    }
  }
  var swap = (k, from, to) => {
    const l = C2[k], i = l.findIndex((q) => Array.isArray(q) && q[1].startsWith(from));
    if (i >= 0) l.splice(i, to.n || 1, ...to.l);
  };
  swap("get_mack", "\uACE0\uB9D9\uB300.", { n: 2, l: [z("\uACE0\uB9D9\uB300. \uBC14\uC060 \uB54C \uBD80\uB974\uB798. \uB5BC\uB85C \uAC00\uACA0\uB300.")] });
  swap("get_puffer", "\uB9C9\uD78C \uBCBD\uC744", { n: 2, l: [z("\uC740\uD61C\uB294 \uAC1A\uACA0\uB300. \uB358\uC838 \uC8FC\uBA74 \uD06C\uAC8C \uD130\uC9C4\uB300.")] });
  swap("get_eel", "\uC790\uAE30 \uB9D0\uACE0\uB294", { l: [z("\uC26C\uACE0 \uB098\uBA74 \uD55C \uBC88\uC529 \uC9C0\uC838 \uC8FC\uACA0\uB300. \uC816\uC740 \uB188\uD55C\uD14C\uB294 \uD2B9\uD788 \uC798 \uB4E3\uB294\uB300.")] });
  swap("get_jelly", "\uBC88\uAC1C\uCBE4\uC740", { l: [z("\uBC88\uAC1C\uCBE4\uC740 \uAC04\uC9C0\uB7FD\uB300. \uC704\uD5D8\uD558\uBA74 \uD3BC\uCCD0 \uB2EC\uB77C\uACE0 \uD574.")] });
  swap("get_marlin", '"\uAF49 \uC7A1\uC544"\uB798.', { l: [z('"\uAF49 \uC7A1\uC544"\uB798. \uC55E\uC5D0 \uBB50\uAC00 \uC788\uB4E0 \uAFF0\uB6AB\uACE0 \uAC00\uACA0\uB300.')] });
  Object.assign(C2, {
    p_deep: [{ lb: 1 }, { cam: { x: 60, y: -90, t: 2 } }, { w: 1 }, ["\uC774\uB808", "\uC5C4\uB9C8?"], { w: 0.9 }, { sfx: "charge" }, { shake: 0.3 }, { w: 0.7 }, { fn: "pebbles" }, { w: 1 }, ["\uC774\uB808", "\uB3CC\uC774\u2026 \uB5A0."], { w: 0.6 }, { shake: 0.5 }, { film: "rise", caps: [[9.2, 3.4, "\uBC30\uAC00 \uB5B4\uB2E4."], [16.4, 3, "\uC6B0\uB9AC \uB3D9\uB124\uAC00 \uB5B4\uB2E4."], [19.8, 2.6, "\uBC14\uB2E4\uAC00, \uD558\uB298\uB85C \uC62C\uB77C\uAC00\uACE0 \uC788\uC5C8\uB2E4."]] }, { rise: 0.5 }, { sea: { to: 0.5, t: 4 } }, { sfx: "roar" }, { shake: 0.6 }, { put: [{ id: "cb", s: "cb0", x: 180, n: "idle", f: -1 }, { id: "cs", s: "cs0", x: 150, n: "idle", f: -1 }] }, { go: [{ id: "cb", x: -300, v: 130 }, { id: "cs", x: -320, run: 1 }] }, { face: -1 }, ["\uD560\uB9E4", "\uC774\uB808\uC57C! \uC774\uB9AC \uC640! \uB6F0\uC5B4!"], { cam: 1 }, { goal: "\uBD80\uB450\uB85C \uB3CC\uC544\uAC00\uC790! \uD560\uB9E4\uC5D0\uAC8C!" }, { fn: "holdrise" }, { lb: 0 }],
    p_rope: [{ lb: 1 }, { hero: 1 }, { put: [{ id: "gr", s: "granny", x: -70, n: "pull", f: 1, rx: 240, ry: -420, rope: "sky" }, { id: "sky", s: "mom", x: 190, y: -150, n: "hung", f: -1, free: 1, vy: -9 }] }, { face: 1 }, { rise: 1 }, { sea: { to: 1.1, t: 7 } }, { cam: { x: 50, y: -104, t: 2 } }, { w: 1.4 }, ["\uC774\uB808", "\uC5C4\uB9C8!"], ["\uD560\uB9E4", "\uC624\uC9C0 \uB9C8\uB77C! \uC904\uC5D0 \uAC10\uAE34\uB2E4!"], { go: { id: "gr", x: -20, v: 26, n: "pull", then: "pull" } }, { sfx: "reel" }, { shake: 0.4 }, { w: 1.4 }, ["\uD560\uB9E4", "\uB193\uC744\uAE4C \uBCF4\uB0D0\u2026 \uB0B4\uAC00 \uB193\uC744\uAE4C \uBCF4\uB0D0\u2026"], { go: { id: "gr", x: 34, v: 40, n: "pull", then: "pull" } }, { shake: 0.6 }, { w: 1.2 }, { sfx: "snap" }, { flash: 0.8 }, { fn: "cutrope" }, { put: { id: "gr", n: "fall", once: 0.5, rope: 0 } }, { put: { id: "sky", vy: -120 } }, { w: 1.4 }, { film: "gone", caps: [[1.4, 3.8, "\uC5C4\uB9C8\uAC00 \uD558\uB298\uB85C \uB5A8\uC5B4\uC84C\uB2E4."], [8, 3, "\uADF8\uB0A0, \uBC14\uB2E4\uAC00 \uD558\uB298\uB85C \uC62C\uB77C\uAC14\uB2E4."], [11.3, 3, "\uBC30\uB3C4, \uC606 \uB9C8\uC744\uB3C4, \uC5C4\uB9C8\uB3C4 \uB370\uB9AC\uACE0."]] }, { rise: 0 }, { black: "", t: 0.5 }, { fn: "toyard" }],
    c5_in: [{ lb: 1 }, { cam: { x: 180, y: -110, t: 3 } }, { w: 2.4 }, ["\uCC0C", "\uC870\uC6A9\uD558\uB2E4. \uBC14\uB78C\uB3C4 \uC5C6\uC5B4."], ["\uC774\uB808", "\uD558\uB298\uBC14\uB2E4\uC758 \uC218\uBA74 \uC704\uC57C."], { film: "moon", caps: [[1, 2.4, "\uB2EC\uC774 \uBB3C\uC5D0 \uB5A0 \uC788\uC5C8\uB2E4."], [3.9, 3.3, "\uAF2D\uB300\uAE30\uC5D0\uB294 \uC904\uC774 \uB9E4\uC5EC \uC788\uC5C8\uB2E4."], [8.8, 3, "\uC904\uC740 \uBB3C \uBC11\uC73C\uB85C\uB3C4 \uC774\uC5B4\uC84C\uACE0,"], [12.6, 3.6, "\uADF8 \uB05D\uC5D0\uB294, \uC6B0\uB9AC\uAC00 \uC0AC\uB294 \uB545\uC774 \uAC78\uB824 \uC788\uC5C8\uB2E4."]] }, { w: 0.5 }, ["\uCC0C", "\uB2EC\uC774 \uC544\uB2C8\uC57C. \u2026\uCC0C\uC57C. \uC5C4\uCCAD\uB098\uAC8C \uD070."], ["\uC774\uB808", "\uC6B0\uB9AC\uAC00 \uBBF8\uB07C\uC600\uB124. \uC5F4\uB450 \uD574 \uB3D9\uC548."], ["\uCC0C", "\uB3C4\uC2DC\uB97C \uBBF8\uB07C\uB85C \uBB58 \uB09A\uC73C\uB824\uACE0?"], ["\uC774\uB808", "\uBB3C\uC5B4\uBCF4\uC790."], { note: "bait" }, { cam: 1 }, { lb: 0 }],
    end_radio: [{ lb: 1 }, { cam: { x: 70, y: -60, t: 0 } }, { put: [{ id: "cl", s: "sora", x: 70, n: "idle", f: -1 }] }, { w: 1 }, ["\uB77C\uB514\uC624", "\uC624\uB298\uC758 \uB0A0\uC528\uC785\uB2C8\uB2E4. \uC800\uB294 \uAE30\uC0C1 \uCE90\uC2A4\uD130 \uB9D1\uC74C\uC785\uB2C8\uB2E4."], { w: 0.8 }, ["\uB77C\uB514\uC624", "\uC804\uAD6D\u2026"], { w: 1.6 }, ["\uB77C\uB514\uC624", "\uC5B4."], { w: 1.2 }, { sfx: "splash" }, { fall: 0.12 }, { w: 1.2 }, ["\uC6B0\uCCB4\uBD80 \uC18C\uB77C", "\u2026\uBC29\uAE08 \uBB50\uAC00 \uB5A8\uC5B4\uC84C\uB294\uB370."], { hold: 0 }, { fall: 0.4 }, { w: 1 }, ["\uB77C\uB514\uC624", "\uBE44\uAC00."], { w: 0.9 }, ["\uB77C\uB514\uC624", "\uBE44\uAC00 \uC635\uB2C8\uB2E4."], { fall: 1 }, { fn: "rainon" }, { sea: { to: 0.55, t: 12 } }, { cam: { x: 90, y: -150, t: 3 } }, { w: 2.4 }, { film: "rain", caps: [[1.2, 2.8, "\uBC14\uB2E4\uB294 \uBB34\uB108\uC9C0\uC9C0 \uC54A\uC558\uB2E4."], [4.3, 2.8, "\uD55C \uBC29\uC6B8\uC529, \uC774\uB808 \uB3D9\uC548 \uB0B4\uB838\uB2E4."], [11.4, 3.6, "\uBC30\uAC00 \uB3CC\uC544\uC654\uB2E4. \uC9D1\uC774 \uB3CC\uC544\uC654\uB2E4."]] }, { bgm: "end" }, { cam: { x: 180, y: -90, t: 0.1 } }, { w: 1 }, { sfx: "horn" }, { w: 1.2 }, { sfx: "horn" }, { w: 1.2 }, { sfx: "horn" }, { w: 1 }, ["\uB9C9\uB0B4 \uC120\uC6D0 \uB2EC\uC218", "\uC138 \uBC88! \uC138 \uBC88 \uC6B8\uB838\uC5B4\uC694! \uB9CC\uC120\uC774\uC5D0\uC694!"], { put: [{ id: "ds", s: "dalsu", x: 20, n: "idle", f: 1 }] }, { go: { id: "ds", x: 420, v: 120 } }, { sea: { to: 0, t: 9 } }, { w: 3.4 }, { black: "", t: 1 }, { fn: "home" }]
  });
  {
    const l = C.b3_out, i = l.findIndex((q) => q.to);
    l.splice(i, 0, { film: "train", caps: [[0.9, 3.4, "\uD558\uB298\uBC14\uB2E4\uD589 \uB9C9\uCC28. \uB3CC\uC544\uC624\uB294 \uD45C\uB294 \uC5C6\uC5C8\uB2E4."]] });
  }
  TX.t_jump = { tip: ["\uB2E8\uCD94\uAC00 \uBD88\uD3B8\uD558\uB2E4\uBA74", "\uC124\uC815 \u2192 \uB2E8\uCD94 \uC790\uB9AC\uC5D0\uC11C \uC62E\uAE30\uACE0 \uD0A4\uC6B8 \uC218 \uC788\uB2E4"] };

  // web/src/story5.js
  var z2 = (s) => ["\uCC0C", s];
  var r2 = (s) => ["\uC774\uB808", s];
  var m = (s) => ["\uC5C4\uB9C8", s];
  var h2 = (s) => ["\uD560\uB9E4", s];
  var f = (s) => ["\uB09A\uC2DC\uAFBC", s];
  var cb = (s) => ["\uC870\uCD98\uBC30", s];
  var S_ = (k, l) => {
    C2[k] = l;
    delete C[k];
    delete T2[k];
    delete TX[k];
  };
  var K_ = (k, l, x) => {
    T2[k] = l;
    delete C2[k];
    delete C[k];
    if (x) TX[k] = x;
    else delete TX[k];
  };
  var memo = (k, ch2, s) => {
    const q = MEMO.find((q2) => q2[0] === k);
    if (q) {
      q[1] = ch2;
      q[2] = s;
    } else MEMO.push([k, ch2, s]);
    MEMO.sort((a, b) => a[1] - b[1]);
  };
  var put = (k, from, to, n2 = 1) => {
    const l = C2[k] || C[k], i = l.findIndex((q) => Array.isArray(q) && q[1].startsWith(from));
    if (i < 0) throw Error("\uC774\uC57C\uAE30: " + k + " / " + from);
    l.splice(i, n2, ...to);
  };
  for (const k in C2) if (/^i[13]_/.test(k)) C2[k].forEach((q) => {
    if (Array.isArray(q) && q[0] === "\uBB3C\uC228") q[0] = "\uC5C4\uB9C8";
  });
  put("p_yard", "\u2026\uBE44 \uC624\uBA74", [r2("\uC9D1\uB3C4 \uC62C\uB77C\uAC14\uB124."), { w: 1.2 }, r2("\uBE68\uB798\uB294 \uADF8\uB300\uB85C\uACE0."), { w: 1 }, r2("\u2026\uBE44 \uC624\uBA74 \uAC77\uC73C\uB77C\uACE0 \uD588\uC5B4.")]);
  put("c1_laundry", "\uC624\uB298\uB3C4 \uB9D1\uC74C", [z2("\uC624\uB298\uB3C4 \uB9D1\uC74C."), r2("\uC751."), z2("\uBCFC \uB54C\uB9C8\uB2E4 \uC2E0\uAE30\uD574. \uC9D1\uC740 \uC62C\uB77C\uAC14\uB294\uB370 \uBE68\uB7AB\uC904\uC740 \uB0A8\uC740 \uAC70."), r2("\uC5C4\uB9C8\uAC00 \uBB36\uC5C8\uAC70\uB4E0. \uB450 \uBC88 \uAC10\uACE0, \uD55C \uBC88 \uC811\uC5B4\uC11C.")], 2);
  K_("c1b_out", [z2("\uD574\uAC00 \uB9CE\uC774 \uAE30\uC6B8\uC5C8\uB124. \uC624\uB298\uC740 \uC5EC\uAE30\uC11C \uC798\uAE4C?"), r2("\uC870\uAE08\uB9CC \uB354."), z2("\uADF8 \uB9D0 \uC81C\uC77C \uC2EB\uC5B4\uD558\uB294 \uC0AC\uB78C \uB204\uAD6C\uB354\uB77C."), r2("\u2026\uC5C4\uB9C8.")]);
  K_("c1c_out", [z2("\uB4F1\uB300 \uBD88\uC774 \uCF1C\uC838 \uC788\uC5B4. \uC9C0\uD0A4\uB358 \uC544\uC800\uC528\uB294 \uB3C4\uB9DD \uB098\uC654\uB2E4\uBA70."), r2("\uADF8\uB7FC \uADF8 \uC9D1\uAC8C\uAC00 \uCF20 \uAC70\uB124. \uD63C\uC790\uC11C, \uC5F4\uB450 \uD574\uB97C.")]);
  C.b1_out = [{ lb: 1 }, { w: 1 }, z2("\uB4F1\uB300 \uC548\uC5D0 \uC77C\uC9C0\uAC00 \uC788\uC5B4. \uB9C8\uC9C0\uB9C9 \uC7A5\uC774\uC57C."), { sfx: "letter" }, ["\uC77C\uC9C0", '"\uC904\uC740 \uBC14\uB2E4\uC5D0\uC11C \uC62C\uB77C\uC628 \uAC8C \uC544\uB2C8\uB2E4."'], ["\uC77C\uC9C0", '"\uC704\uC5D0\uC11C \uB0B4\uB824\uC654\uB2E4."'], ["\uC77C\uC9C0", '"\uB204\uAC00 \uBC14\uB2E4\uB97C \uB09A\uC558\uB2E4."'], { w: 0.6 }, { hold: "up" }, { moon: 1 }, { w: 1 }, z2("\u2026\uBC14\uB2E4\uB97C, \uB09A\uC544?"), r2("\uADF8\uB7FC \uB09A\uC740 \uC0AC\uB78C\uC774 \uC788\uB294 \uAC70\uB124."), { w: 0.6 }, z2("\uC5C4\uB9C8 \uC904\uC740 \uCC3D\uBB38\uC73C\uB85C \uB098\uAC00\uC11C \uB354 \uC704\uB85C \uC62C\uB77C\uAC00. \uC800\uAE30, \uAD6C\uB984 \uBC11\uC5D0 \uBD88\uBE5B \uBCF4\uC5EC?"), r2("\uD558\uB298 \uC218\uC0B0\uC2DC\uC7A5. \uD558\uB298\uC5D0\uC11C \uB5A8\uC5B4\uC9C4 \uAC78 \uBAA8\uC544\uB2E4 \uD30C\uB294 \uB370\uC57C."), { hold: 0 }, z2("\uB108 \uC9C0\uAE08 \uBB34\uC2A8 \uC0DD\uAC01 \uD558\uB294\uC9C0 \uC54C \uAC83 \uAC19\uC740\uB370 \uD558\uC9C0 \uB9C8."), r2("\uC904 \uD0C0\uACE0 \uC62C\uB77C\uAC00\uC790."), { lb: 0 }, { note: "log" }, { to: "i1" }];
  S_("c2_in", [{ lb: 1 }, { cam: { x: 90, y: -80, t: 2.6 } }, { w: 1.4 }, z2("\uB2E4 \uC62C\uB77C\uC654\uB2E4. \u2026\uC5B4? \uC904\uC774 \uC5EC\uAE30\uC11C \uB05D\uB098."), { hold: "bow", hl: 0 }, { w: 0.7 }, r2("\uAE30\uB465\uC5D0 \uBB36\uC778 \uCC44 \uC798\uB824 \uC788\uC5B4. \uBC88\uD638\uD45C\uB3C4 \uB2EC\uB824 \uC788\uACE0."), z2("\uB204\uAC00 \uC5EC\uAE30\uAE4C\uC9C0\uB9CC \uC798\uB77C\uC11C \uD314\uC558\uB098 \uBD10."), { hold: 0 }, r2("\uD310 \uBB3C\uAC74\uC774\uBA74 \uC7A5\uBD80\uC5D0 \uC801\uD600 \uC788\uACA0\uC9C0. \uC774 \uC904\uC774 \uC5B4\uB514\uC11C \uB0B4\uB824\uC654\uB294\uC9C0\uB3C4."), z2("\uC7A5\uBD80\uB294 \uACBD\uB9E4\uC0AC\uAC00 \uAC16\uACE0 \uC788\uB300. \uACBD\uB9E4\uC7A5 \uC81C\uC77C \uC548\uCABD\uC5D0."), { cam: 1 }, { lb: 0 }]);
  K_("c2e_in", [z2("\uACBD\uB9E4\uC7A5 \uC55E\uC5D0 \uC904\uC774 \uB05D\uB3C4 \uC5C6\uB124. \uB2E4\uB4E4 \uBB58 \uC0AC\uB824\uACE0 \uAE30\uB2E4\uB824?"), ["\uC904 \uC120 \uC0AC\uB78C", "\uC2E0\uBC1C \uD55C \uC9DD. \uC6B0\uB9AC \uC544\uB4E4 \uAC70. \uB098\uBA38\uC9C0 \uD55C \uC9DD\uC740 \uC9D1\uC5D0 \uC788\uAC70\uB4E0."], r2("\u2026\uD558\uB298\uC5D0\uC11C \uB5A8\uC5B4\uC9C4 \uAC74 \uC804\uBD80 \uC5EC\uAE30\uB85C \uC624\uB294\uAD6C\uB098.")]);
  K_("t_2e", [z2("\uC6B0\uB9AC \uBC88\uD638\uB294 \uB0B4\uB144 \uC720\uC6D4\uC774\uB798."), r2("\uB0C9\uB3D9\uCC3D\uACE0 \uCABD\uC73C\uB85C \uB3CC\uC544\uAC00\uC790. \uB4B7\uBB38\uC740 \uC904\uC744 \uC548 \uC11C.")]);
  put("m2_out", "\uC800 \uC548\uC5D0 \uC788\uB294 \uC0C1\uC790\uB4E4", [["\uB9CC\uBCF5", "\uC800 \uC548\uC5D0 \uC788\uB294 \uC0C1\uC790\uB4E4 \uBD24\uC5B4? \uD574\uB9C8\uB2E4 \uC720\uC6D4\uC5D0 \uAC19\uC740 \uC190\uB2D8\uC774 \uB9E1\uAE30\uB294 \uBB3C\uAC74\uC774\uC57C."]]);
  K_("c2b_out", [z2("\uC0AC\uB78C\uB9CC \uD55C \uC0C1\uC790\uB97C, \uD574\uB9C8\uB2E4 \uD558\uB098\uC529. \uB2EC \uB3C4\uC7A5\uC73C\uB85C."), r2("\uBC14\uB2E4\uAC00 \uC62C\uB77C\uAC04 \uAC83\uB3C4 \uC720\uC6D4\uC774\uC57C."), z2("\u2026\uAC19\uC740 \uC190\uB2D8\uC77C\uAE4C?"), r2("\uADF8 \uC0C1\uC790\uAC00 \uC5B4\uB514\uB85C \uAC00\uB294\uC9C0 \uB530\uB77C\uAC00 \uBCF4\uC790.")], { note: "seal" });
  K_("c2j_in", [z2("\uC0C1\uC790 \uB04C\uACE0 \uAC04 \uC790\uAD6D\uC774 \uC774\uCABD\uC73C\uB85C \uB098 \uC788\uC5B4."), z2("\uBC14\uB2E5\uC774 \uD1B5\uC9F8\uB85C \uC5BC\uC74C\uC774\uC57C. \uBA48\uCD94\uB824\uACE0 \uD558\uC9C0 \uB9D0\uACE0 \uBBF8\uB044\uB7EC\uC838!")]);
  K_("c2f_in", [z2("\uBD88\uC774 \uB2E4 \uAEBC\uC84C\uB124. \uBB50\uAC00 \uD30C\uB2E5\uAC70\uB9AC\uB294 \uC18C\uB9AC\uB294 \uB098\uB294\uB370."), r2("\uC9D0 \uC2E3\uB294 \uB370\uB294 \uC774 \uC218\uC870\uB4E4 \uB108\uBA38\uC57C.")]);
  K_("c2k_in", [z2("\uC804\uBD80 \uC704\uB85C \uC62C\uB77C\uAC00\uB294 \uC9D0\uC774\uC57C. \uB2EC \uB3C4\uC7A5 \uC0C1\uC790\uB3C4 \uC5EC\uAE30\uC11C \uC2E4\uB838\uACA0\uB124.")]);
  S_("c2k_back", [{ lb: 1 }, { hold: "bow", hl: 0 }, { w: 0.9 }, z2("\uC774 \uB2EC \uB3C4\uC7A5 \uC0C1\uC790\uB294 \uB0B4\uB824\uC628 \uAC70\uB124? \uBC18\uD488\uC774\uB77C\uACE0 \uC801\uD600 \uC788\uC5B4."), { sfx: "grab" }, { w: 0.8 }, r2("\uC548\uC5D0 \uB3C4\uC2DC\uB77D\uD1B5\uC774 \uC788\uC5B4. \uAE68\uB057\uC774 \uBE44\uC6E0\uB124."), z2("\uC190\uB2D8\uC774 \uBB3C\uAC74\uD55C\uD14C \uBC25\uC744 \uBA39\uC5EC\uC11C \uB3CC\uB824\uBCF4\uB0C8\uB2E4\uACE0?"), { hold: 0 }, { w: 1.4 }, r2("\u2026\uBCF4\uC790\uAE30 \uB9E4\uB4ED\uC774, \uB450 \uBC88 \uAC10\uACE0 \uD55C \uBC88 \uC811\uC740 \uAC70\uC57C."), { note: "back" }, { w: 0.8 }, z2('\uC5EC\uAE30 \uC774\uB984\uB3C4 \uC788\uC5B4. "\uD3EC\uC7A5, \uC9C0\uBD95 \uC704 \uC7AC\uBD09\uC0AC \uC5F0."'), { goal: "\uC9C0\uBD95 \uC704 \uC7AC\uBD09\uC0AC\uB97C \uCC3E\uC544\uAC00\uC790" }, { lb: 0 }]);
  K_("c2k_out", [z2("\uC544\uAE4C \uADF8 \uB9E4\uB4ED, \uC65C \uADF8\uB807\uAC8C \uC624\uB798 \uBD24\uC5B4?"), r2("\uC6B0\uB9AC \uC9D1 \uBE68\uB7AB\uC904\uC774\uB791 \uB611\uAC19\uC544\uC11C.")]);
  K_("c2d_in", [z2("\uC9C0\uBD95\uC73C\uB85C \uB098\uC654\uB2E4. \uC800 \uB05D\uC5D0 \uC637\uC9D1 \uBD88\uC774 \uCF1C\uC838 \uC788\uC5B4.")]);
  K_("c2d_mid", [z2("\uAC04\uD310\uC774 \uBC15\uC790\uB97C \uD0C0\uB124. \uC7AC\uBD09\uD2C0 \uC18C\uB9AC\uC5D0 \uB9DE\uCDB0\uC11C.")]);
  put("c2g_yeon", "\uB204\uAC00 \uB110 \uD574\uB9C8\uB2E4", [["\uC7AC\uBD09\uC0AC \uC5F0", "\uB204\uAC00 \uB110 \uD574\uB9C8\uB2E4 \uC7AC\uACE0 \uC788\uB294 \uAC70\uC57C. \uC544\uC8FC \uAC00\uAE4C\uC774\uC11C."], { w: 0.6 }, r2("\uADF8 \uC190\uB2D8, \uC774\uB984\uC740\uC694?"), ["\uC7AC\uBD09\uC0AC \uC5F0", "\uC774\uB984\uC740 \uACBD\uB9E4\uC0AC \uC7A5\uBD80\uC5D0\uB9CC \uC788\uC5B4. \uC55E\uBB38\uC740 \uC904\uC774 \uAE38\uACE0, \uC9C0\uD558 \uC218\uC870\uB85C \uAC00\uBA74 \uBB34\uB300 \uB4A4\uB85C \uD1B5\uD574."]]);
  C2.c2g_yeon.splice(C2.c2g_yeon.findIndex((q) => q.cam === 1), 0, { goal: "\uC7A5\uBD80\uC5D0\uC11C \uC190\uB2D8\uC758 \uC774\uB984\uC744 \uCC3E\uC790" });
  K_("c2i_in", [z2("\uD558\uB298\uC5D0\uC11C \uBD88\uBE5B \uD558\uB098\uAC00 \uC654\uB2E4 \uAC14\uB2E4 \uD574."), r2("\uB204\uAC00 \uB0B4\uB824\uB2E4\uBCF4\uB294 \uAC70\uC57C. \uC9C0\uBD95 \uBC11\uC73C\uB85C \uAC00\uC790.")]);
  K_("c2h_in", [["\uACBD\uB9E4\uC0AC", "\uC790! \uC624\uB298 \uBC24 \uB9C8\uC9C0\uB9C9 \uC21C\uC11C\uAC00 \uB0A8\uC558\uC2B5\uB2C8\uB2E4!"], r2("\uC7A5\uBD80\uB294 \uC800 \uC0AC\uB78C\uC774 \uB4E4\uACE0 \uC788\uB300. \uBB34\uB300\uB85C \uB098\uAC00\uC57C \uB3FC.")]);
  C.b2_out = [{ lb: 1 }, { w: 0.9 }, ["\uACBD\uB9E4\uC0AC", "\u2026\uC548 \uD314\uC544. \uB108\uB294 \uC548 \uD310\uB2E4\uACE0. \uC7AC\uC218 \uC5C6\uC5B4."], z2("\uC7A5\uBD80\uB2E4. \uC5F4\uB450 \uD574 \uC804 \uAC70\uBD80\uD130 \uC788\uC5B4."), { sfx: "letter" }, ["\uC7A5\uBD80", "\uCCAB \uB099\uCC30\uD488. \uD56D\uAD6C \uB9C8\uC744 \uD558\uB098."], ["\uC7A5\uBD80", "\uBC14\uB2E4\uC9F8\uB85C."], ["\uC7A5\uBD80", "\uB099\uCC30\uC790."], { w: 0.8 }, { hold: "up" }, { moon: 1 }, { w: 1.2 }, ["\uC7A5\uBD80", "\uB2EC."], { w: 1 }, { hold: 0 }, z2("\uC0C1\uC790\uB3C4, \uC678\uD22C\uB3C4, \uB9C8\uC744\uB3C4. \uC804\uBD80 \uB2EC\uC774 \uC0B0 \uAC70\uC57C."), { w: 0.5 }, r2("\uC5C4\uB9C8 \uC904\uC740?"), ["\uC7A5\uBD80", "\uC904 \uD55C \uD0C0\uB798. \uB0B4\uB824\uC628 \uACF3, \uD558\uB298\uBC14\uB2E4."], { w: 0.8 }, r2("\uAC70\uAE30\uB85C \uAC00\uB294 \uCC28\uD3B8 \uC788\uC5B4?"), ["\uACBD\uB9E4\uC0AC", "\u2026\uB9C9\uCC28. \uD558\uB8E8 \uD55C \uBC88, \uC885\uC810\uC5D0\uC11C\uB9CC \uB5A0. \uB3CC\uC544\uC624\uB294 \uD45C\uB294 \uC548 \uD314\uC544."], { lb: 0 }, { note: "ledger" }, { to: "i2" }];
  C.c3_in = [{ lb: 1 }, { w: 0.3 }, { sfx: "thunder" }, { flash: 0.8 }, { w: 0.5 }, z2("\uBE44 \uC628\uB2E4!"), r2("\uC544\uB0D0."), { hold: "up" }, { w: 0.6 }, r2("\uC9DC. \uBC14\uB2F7\uBB3C\uC774\uC57C."), z2("\u2026\uBE68\uB798\uB294 \uC548 \uAC77\uC5B4\uB3C4 \uB418\uACA0\uB124."), { hold: 0 }, { w: 0.4 }, r2("\uC120\uB85C\uB9CC \uB530\uB77C\uAC00\uBA74 \uC885\uC810\uC774\uB7AC\uC9C0. \uB9C9\uCC28\uAC00 \uB728\uAE30 \uC804\uC5D0 \uAC00\uC790."), { lb: 0 }];
  delete C2.c3_in;
  K_("c3_mid", [z2("\uC5ED \uC774\uB984\uC774 \uB2E4 \uC9C0\uC6CC\uC84C\uB124. \uC885\uC810\uB9CC \uB0A8\uC558\uC5B4."), r2("\uC885\uC810\uC740 \uC5B4\uB290 \uCABD\uC778\uB370."), z2("\uC704.")]);
  K_("c3_out", [z2("\uC5EC\uAE30\uC11C \uC120\uB85C\uAC00 \uB04A\uACBC\uC5B4. \uB2E4\uC74C \uC815\uB958\uC7A5\uC740\u2026 \uC800 \uBC88\uAC1C \uAD6C\uB984 \uC18D\uC774\uB124.")]);
  K_("c3b_out", [z2("\uAE30\uC801 \uC18C\uB9AC \uB4E4\uC5C8\uC5B4? \uAD6C\uB984 \uC800\uCABD\uC5D0\uC11C."), r2("\uB9C9\uCC28\uC57C. \uC544\uC9C1 \uC548 \uB5A0\uB0AC\uC5B4.")]);
  S_("c3l_cb", [{ lb: 1 }, { put: [{ id: "cb", s: "chunbae", x: 56, n: "idle", f: 1 }] }, { cam: { x: 34, y: -60, t: 1.6, z: 1.08 } }, { w: 1 }, cb("\uC654\uB0D0."), r2("\uC5F0 \uCC3E\uC544\uC694?"), cb("\uC0BC\uBC31 \uAC1C\uCBE4 \uB4A4\uC84C\uB294\uB370 \uAC00\uC624\uB9AC\uB294 \uC5C6\uB354\uB77C."), { w: 0.5 }, r2("\uADF8 \uC5F0, \uBD24\uC5B4\uC694. \uC9C4\uC9DC \uAC00\uC624\uB9AC\uAC00 \uC5C5\uACE0 \uC704\uB85C \uC62C\uB77C\uAC14\uC5B4\uC694."), { w: 1 }, { put: { id: "cb", f: -1 } }, cb("\u2026\uCD98\uC0BC\uC774\uD55C\uD14C \uAC00\uB294 \uAC70\uB124."), { w: 1 }, cb("\uADF8\uB0A0 \uB0B4\uAC00 \uC904\uC744 \uC7A1\uACE0 \uC788\uC5C8\uC5B4. \uCD98\uC0BC\uC774\uB294 \uC5F0 \uC7A1\uC73C\uB7EC \uB6F0\uC5B4\uAC14\uACE0."), cb("\uC904\uC744 \uB193\uACE0 \uC560\uB97C \uC7A1\uC558\uC5B4\uC57C \uD588\uB294\uB370. \uC5C9\uD0A8 \uAC78 \uD478\uB290\uB77C\uACE0."), { w: 1.4 }, r2("\uC544\uC800\uC528\uAC00 \uB193\uCE5C \uAC70 \uC544\uB2C8\uC5D0\uC694."), cb("\uC54C\uC544. \uC54C\uC544\uB3C4 \uCC3E\uB294 \uAC70\uC57C."), { w: 0.8 }, { cam: 1 }, { lb: 0 }]);
  K_("c3l_out", [z2("\uC800 \uC0AC\uB78C, \uB298 \uC6C3\uAE30\uAE30\uB9CC \uD558\uB294 \uC904 \uC54C\uC558\uC5B4."), r2("\uD560\uB9E4\uB3C4 \uAC00\uB054 \uC800\uB7F0 \uC5BC\uAD74 \uD574. \uBC14\uB2E4 \uCABD \uBCFC \uB54C.")]);
  S_("c3h_in", [{ lb: 1 }, { w: 0.3 }, { put: [{ id: "gr", s: "granny", x: 40, n: "idle", f: -1 }] }, { cam: { x: 40, y: -54, t: 2, z: 1.06 } }, { w: 0.9 }, h2("\uC774\uB808\uC57C."), r2("\uD560\uB9E4. \uAC00\uAC8C\uB294?"), h2("\uC624\uB298\uC740 \uB2EB\uC558\uB2E4. \uB9C9\uCC28 \uD0C0\uAE30 \uC804\uC5D0 \uD560 \uB9D0\uC774 \uC788\uC5B4\uC11C."), { w: 0.7 }, h2("\uC5F4\uB450 \uD574 \uB3D9\uC548 \uBAA9\uC5D0 \uAC78\uB9B0 \uB9D0\uC774\uB2E4."), { w: 0.6 }, h2("\uADF8\uB0A0 \uB124 \uC5C4\uB9C8 \uD5C8\uB9AC\uC5D0 \uBB36\uC740 \uC904. \uB0B4\uAC00 \uC7A1\uACE0 \uC788\uC5C8\uC9C0."), r2("\uBD24\uC5B4. \uB098\uB3C4 \uBD80\uB450\uC5D0 \uC788\uC5C8\uC796\uC544."), h2("\uC704\uC5D0\uC11C \uB2F9\uAE30\uB294\uB370, \uADF8\uAC8C \uC0AC\uB78C\uC774 \uBC84\uD2F8 \uD798\uC774 \uC544\uB2C8\uB354\uB77C."), { w: 0.8 }, h2("\uC190\uC774 \uAC00\uBCBC\uC6CC\uC84C\uB2E4."), h2("\uB0B4\uAC00 \uB1A8\uB2E4. \uB193\uCE5C \uAC8C \uC544\uB2C8\uC57C. \uBB34\uC11C\uC6CC\uC11C, \uB0B4\uAC00 \uB193\uC740 \uAC70\uC57C."), { w: 1.8 }, r2("\uC18C\uAE08\uBC2D\uC5D0 \uD560\uB9E4 \uBC1C\uC790\uAD6D \uC788\uC5C8\uC5B4. \uBC14\uB2E4 \uCABD\uC73C\uB85C \uB04C\uB824\uAC04 \uAC70."), { w: 0.8 }, r2("\uB193\uC740 \uC0AC\uB78C\uC740 \uADF8\uB807\uAC8C\uAE4C\uC9C0 \uC548 \uB04C\uB824\uAC00."), { w: 1.4 }, h2("\u2026\uADF8\uB7F0 \uAC74 \uBB50 \uD558\uB7EC \uBCF4\uACE0 \uB2E4\uB140."), { w: 1.2 }, r2("\uAD6D \uC2DD\uC5B4, \uD560\uB9E4."), { w: 1.2 }, h2("\uADF8\uB798. \uBA39\uACE0 \uAC00\uB77C."), { note: "granny" }, { cam: 1 }, { lb: 0 }]);
  K_("c1i_in", [z2("\uD56D\uAD6C \uB4B7\uAC70\uB9AC\uB124. \uAC00\uAC8C \uAC04\uD310\uC774 \uB2E4 \uADF8\uB300\uB85C\uC57C."), r2("\uC774 \uAE38 \uB05D\uC774 \uC218\uB85C\uC57C.")]);
  K_("c4i_in", [r2("\uD559\uAD50 \uB4B7\uC0B0. \uC9C0\uAC01\uD560 \uB54C\uB9CC \uB118\uB358 \uC9C0\uB984\uAE38."), z2("\uC904\uB3C4 \uC774 \uAE38\uB85C \uAC14\uB124. \uC5C4\uB9C8\uB3C4 \uAE09\uD588\uB098 \uBD10.")]);
  K_("t_cannon", [z2("\uC800 \uD1B5\uC73C\uB85C \uB6F0\uC5B4\uB4E4\uC5B4. \uC810\uD504\uD558\uBA74 \uC810\uC120 \uB530\uB77C \uBA40\uB9AC \uC3F4 \uC904 \uAC70\uC57C."), z2("\uB0A0\uB2E4\uAC00 \uC544\uBB34 \uB2E8\uCD94\uB098 \uB204\uB974\uBA74 \uAC70\uAE30\uC11C \uD480\uB824\uB098.")]);
  K_("t_4h", [z2("\uC800 \uC904 \uB05D\uC5D0 \uB204\uAC00 \uC11C \uC788\uC5B4. \uD558\uC580 \uC218\uAC74\uC744 \uC4F4 \uC0AC\uB78C."), r2("\u2026\uB6F0\uC790.")]);
  K_("t_pull", [z2("\uAC08\uB9E4\uAE30\uB294 \uC904\uB85C \uB09A\uC544\uC11C \uB04C\uC5B4\uB0B4\uB824."), z2("\uD55C \uBC88 \uB04C\uB9B0 \uB188\uC740 \uC7A0\uAE50 \uC904\uC744 \uD53C\uD558\uB2C8\uAE4C, \uADF8\uB3D9\uC548 \uBCA0\uACE0.")]);
  C.c4_in = [{ lb: 1 }, { w: 0.6 }, { hold: "up" }, { w: 0.8 }, z2("\uC774\uB808\uC57C. \uC5EC\uAE30\u2026"), { hold: 0 }, r2("\uC6B0\uB9AC \uB3D9\uB124\uC57C. \uADF8\uB0A0 \uC62C\uB77C\uAC04."), z2("\uD558\uB098\uB3C4 \uC548 \uBCC0\uD588\uB124. \uBB3C\uC18D\uC778\uB370."), r2("\uC228\uC774 \uC26C\uC5B4\uC838."), z2("\uC5EC\uAE30 \uBB3C\uC740 \uC5F4\uB450 \uD574 \uC804 \uADF8\uB0A0 \uACF5\uAE30\uB97C \uADF8\uB300\uB85C \uBB3C\uACE0 \uC788\uAC70\uB4E0."), z2("\u2026\uB098 \uC774\uAC78 \uC5B4\uB5BB\uAC8C \uC54C\uC9C0?"), { w: 0.4 }, r2("\uC5C4\uB9C8\uAC00 \uC788\uC73C\uBA74, \uC9D1\uC5D0 \uC788\uC744 \uAC70\uC57C."), { lb: 0 }];
  delete C2.c4_in;
  C.c4_house = [{ lb: 1 }, { walk: 92 }, { w: 0.6 }, { hold: "up" }, { w: 0.9 }, r2("\uC6B0\uB9AC \uC9D1."), z2("\uBE68\uB7AB\uC904\uB9CC \uB450\uACE0 \uC62C\uB77C\uAC00\uB354\uB2C8, \uC5EC\uAE30 \uC788\uC5C8\uAD6C\uB098."), z2("\uBA3C\uC9C0\uAC00 \uD558\uB098\uB3C4 \uC5C6\uC5B4. \uB204\uAC00 \uB9E4\uC77C \uC4F8\uC5C8\uB098 \uBD10."), { w: 0.6 }, r2("\uBB38\uD2C0\uC5D0 \uAE08 \uADF8\uC5B4 \uB193\uC740 \uAC70. \uB0B4 \uD0A4\uC57C."), z2("\uC81C\uC77C \uC704\uC5D0 \uC788\uB294 \uAE08\uC740 \uC0C8\uAC74\uB370?"), { w: 0.8 }, r2("\u2026\uD574\uB9C8\uB2E4 \uADF8\uC5C8\uB124."), r2("\uC774\uB9CC\uD07C \uCEF8\uACA0\uC9C0, \uD558\uBA74\uC11C."), { w: 1.3 }, { hold: 0 }, z2("\uC9D1\uC5D0\uB294 \uC544\uBB34\uB3C4 \uC5C6\uC5B4. \uADFC\uB370 \uBB38\uBC16\uC73C\uB85C \uC904\uC774 \uD558\uB098 \uB098\uAC00 \uC788\uC5B4."), r2("\uC5C4\uB9C8 \uB9E4\uB4ED\uC774\uC57C. \uB530\uB77C\uAC00 \uBCF4\uC790."), { goal: "\uC9D1\uC5D0\uC11C \uB098\uC628 \uC904\uC744 \uB530\uB77C\uAC00\uC790" }, { lb: 0 }];
  delete C2.c4_house;
  K_("c4e_in", [z2("\uC904\uC5D0 \uB9CC\uAD6D\uAE30\uAC00 \uAC78\uB824 \uC788\uC5B4. \uD559\uAD50 \uCABD\uC73C\uB85C \uC774\uC5B4\uC9C0\uB124.")]);
  K_("c4b_out", [z2("\uB2E4\uC2DC \uBC1D\uC544\uC9C4\uB2E4. \uC800 \uC55E\uC740 \uC7A5\uD130 \uAC19\uC740\uB370."), r2("\uC5C4\uB9C8\uB791 \uC7A5 \uBCF4\uB358 \uB370\uC57C.")]);
  K_("c4c_out", [z2("\uC904\uC774 \uC810\uC810 \uB9CE\uC544\uC838. \uC804\uBD80 \uC800 \uC5B8\uB355 \uCABD\uC774\uC57C.")]);
  put("r_4g", "\uC778\uD615\uC744 \uC5F4\uD55C \uBC88", [z2("\uC5C4\uB9C8\uB294 \uC778\uD615\uC744 \uC5F4\uD55C \uBC88\uC774\uB098 \uB9CC\uB0AC\uC796\uC544. \uC804\uBD80 \uB124 \uC678\uD22C\uC5D0, \uB124 \uBAA8\uC790\uC5D0.")]);
  put("m4_in", "\uB098\uB294 \uC6C3\uB294 \uBC95\uC744", [["\uC791\uB144\uC758 \uC774\uB808", "\uB098\uB294 \uC6C3\uB294 \uBC95\uC744 \uD2C0\uB838\uB300. \uADF8 \uC804 \uC560\uB294 \uC6B4\uB3D9\uD68C\uB97C \uBAB0\uB790\uACE0. \uB9E8 \uCC98\uC74C \uC560\uB294 \uBAA8\uC790\uB97C \uBC97\uC5C8\uACE0."]]);
  put("m4_out", "\uC2E4, \uB04A\uC5B4 \uC904\uAE4C", [["\uC791\uB144\uC758 \uC774\uB808", "\uADF8\uB7FC \uC2E4\uB85C \uB4E4\uB9B0 \uAC8C \uB124 \uC598\uAE30\uC600\uAD6C\uB098. \uC62C\uD574 \uC560\uAC00 \uADF8\uB7AC\uAC70\uB4E0."], ["\uC791\uB144\uC758 \uC774\uB808", '"\uC800 \uC544\uB798 \uC9C4\uC9DC\uAC00 \uAC78\uC5B4\uC624\uACE0 \uC788\uC5B4\uC694." \uADF8\uB7EC\uACE0\uB294 \uC81C \uC190\uC73C\uB85C \uC2E4\uC744 \uB04A\uC5C8\uC5B4.'], { w: 1.2 }, r2("\uB108\uB3C4 \uB04A\uC5B4 \uC904\uAE4C.")]);
  put("b4_in", "\uB110 \uAC00\uC9DC\uB85C \uC54C\uC544", [z2("\uB110 \uAC00\uC9DC\uB85C \uC54C\uC544. \uD574\uB9C8\uB2E4 \uC628 \uADF8 \uC778\uD615\uB4E4\uC774\uB791 \uB611\uAC19\uC774!")]);
  C.b4_out = [{ lb: 1 }, { hold: "idle" }, { w: 1.2 }, ["\uBB3C\uC228", "\u2026\uC774\uBC88 \uC560\uB294 \uC815\uB9D0 \uC798 \uB9CC\uB4E4\uC5C8\uB124."], ["\uBB3C\uC228", "\uADF8\uB798\uB3C4 \uC190\uC740 \uBABB \uB194. \uC774\uAC70 \uB193\uC73C\uBA74 \uC800 \uC544\uB798\uAE4C\uC9C0 \uB2E4 \uB538\uB824 \uC62C\uB77C\uAC00."], { w: 0.8 }, r2("\uBE68\uB798."), ["\uBB3C\uC228", "\uBB50?"], { w: 0.7 }, r2("\uBE44 \uC624\uBA74 \uAC77\uC73C\uB77C\uBA70."), { w: 1.1 }, { bgm: "end" }, r2("\uBE44\uAC00 \uC548 \uC640\uC11C, \uC544\uC9C1 \uBABB \uAC77\uC5C8\uC5B4."), { w: 2.4 }, ["\uBB3C\uC228", "\u2026"], { w: 1.4 }, ["\uBB3C\uC228", "\u2026\uC5F4\uB450 \uD574\uB97C?"], r2("\uC751."), { w: 1.8 }, m("\uC774\uB808\uC57C."), r2("\uC751."), { w: 1 }, m("\uC774\uB9AC \uC640 \uBD10. \u2026\uC544\uB2C8\uB2E4, \uC624\uC9C0 \uB9C8. \uC5C4\uB9C8 \uC9C0\uAE08 \uC190\uC744 \uBABB \uB194."), { w: 0.4 }, { walk: 22 }, { w: 0.8 }, m("\uCEF8\uB124. \uBB38\uD2C0\uC5D0 \uADF8\uC740 \uAC83\uBCF4\uB2E4 \uB354."), { w: 1.2 }, r2("\uC65C \uC548 \uC654\uB0D0\uACE0 \uBB3C\uC5B4\uBCF4\uB824\uACE0 \uD588\uC5B4."), m("\u2026\uBB3C\uC5B4\uBD10."), r2("\uB410\uC5B4. \uC624\uB294 \uAE38\uC5D0 \uB2E4 \uBD24\uC5B4."), { w: 1.6 }, { note: "mom" }, r2("\uD560\uB9E4\uB294 \uC790\uAE30\uAC00 \uC904\uC744 \uB193\uC740 \uC904 \uC54C\uC544."), m("\uD560\uB9E4\uAC00? \uBC1C\uC774 \uB728\uB3C4\uB85D \uC548 \uB193\uAE38\uB798, \uB0B4\uAC00 \uC798\uB790\uC5B4. \uD560\uB9E4\uAE4C\uC9C0 \uC62C\uB77C\uC62C\uAE4C \uBD10."), { note: "cut" }, { w: 1.2 }, m("\uC5EC\uAE30 \uC788\uC73C\uBA74 \uC904 \uD558\uB098\uAC00 \uBCF4\uC600\uC5B4. \uB0A0\uB9C8\uB2E4 \uC62C\uB77C\uC654\uB2E4\uAC00, \uBABB \uB2FF\uACE0 \uB0B4\uB824\uAC00\uB294 \uC904."), r2("\u2026\uADF8\uAC70 \uB098\uC57C."), { w: 1 }, m("\uADF8\uB0A0\uC740 \uC190\uB05D\uC5D0 \uB2FF\uAE38\uB798, \uD14C\uC641\uC744 \uAC78\uC5B4 \uBCF4\uB0C8\uC9C0. \uB204\uAD70\uC9C0\uB294 \uBAB0\uB77C\uB3C4, \uB098\uB294 \uC798 \uC788\uB2E4\uACE0."), r2("\uADF8\uAC78 \uBCF4\uACE0 \uC62C\uB77C\uC628 \uAC70\uC57C."), { w: 0.8 }, m("\uC798 \uC788\uB2E4\uB294\uB370 \uC65C \uC62C\uB77C\uC640."), r2("\uC816\uC5B4 \uC788\uC5B4\uC11C."), { note: "send" }, { w: 1.8 }, m("\uC800 \uC704\uC5D0 \uC549\uC740 \uC0AC\uB78C\uC740, \uD558\uB098\uB9CC \uB354, \uADF8 \uB9D0\uB9CC \uD558\uBA74\uC11C \uC0B4\uC544. \uADF8\uB7EC\uB2E4 \uBABB \uC62C\uB77C\uC628 \uC0AC\uB78C\uC774\uC57C."), r2("\uB0B4\uAC00 \uB04A\uACE0 \uC62C\uAC8C."), m("\uB531 \uB124 \uC228\uB9CC\uD07C\uB9CC \uD574. \uBAA8\uC790\uB77C\uBA74 \uC62C\uB77C\uC640."), r2("\uC62C\uB77C\uAC00\uB294 \uC911\uC778\uB370."), { w: 0.6 }, m("\u2026\uB9D0\uB300\uAFB8\uD558\uB294 \uAC70 \uBCF4\uB2C8 \uC9C4\uC9DC\uB124."), { w: 0.5 }, m("\uC598\uB3C4 \uB370\uB824\uAC00. \uBB3C\uAE38\uC744 \uC798 \uC54C\uC544. \uBC14\uAE65 \uBC14\uB2E4\uB85C \uB098\uAC00\uACE0 \uC2F6\uC5B4 \uD558\uACE0."), { fish: "whale" }, { lb: 0 }, { to: "i4" }];
  put("m5_in", "\uC26C\uB294 \uBC14\uB298\uAFBC\uC774", [r2("\uD558\uB098\uB9CC \uB354, \uD558\uB2E4\uAC00 \uC800\uB807\uAC8C \uB41C \uAC70\uC57C.")]);
  S_("c5h_in", [{ lb: 1 }, { put: [{ id: "gr", s: "granny", x: 66, n: "idle", f: -1 }] }, { cam: { x: 36, y: -54, t: 1.8, z: 1.06 } }, { w: 0.8 }, h2("\uB9C8\uC9C0\uB9C9 \uAD6D\uBB3C\uC774\uB2E4."), z2("\uD560\uB9E4 \uD3EC\uCC28, \uB2EC\uAE4C\uC9C0 \uC654\uB124."), h2("\uC904\uC774 \uC5EC\uAE30\uAE4C\uC9C0 \uC654\uC73C\uB2C8\uAE4C. \uB124 \uC904\uC740 \uC548 \uB193\uC558\uB2E4. \uD56D\uAD6C\uC5D0\uC11C\uBD80\uD130 \uD55C \uBC88\uB3C4."), { w: 0.9 }, r2("\uD560\uB9E4. \uC5C4\uB9C8 \uB9CC\uB0AC\uC5B4."), { w: 0.8 }, h2("\u2026\uBB50\uB77C\uB514."), r2("\uD560\uB9E4\uAC00 \uB193\uC740 \uAC70 \uC544\uB2C8\uB798."), r2("\uBC1C\uC774 \uB728\uB3C4\uB85D \uC548 \uB193\uAE38\uB798, \uC5C4\uB9C8\uAC00 \uC798\uB790\uB300. \uD560\uB9E4\uAE4C\uC9C0 \uC62C\uB77C\uC62C\uAE4C \uBD10."), { w: 2.4 }, h2("\u2026\uC190\uC774 \uAC00\uBCBC\uC6CC\uC9C4 \uAC8C."), { w: 1.6 }, h2("\uB3C5\uD55C \uAC83."), { w: 1.6 }, h2("\uAC14\uB2E4 \uC640\uB77C. \uAD6D \uB053\uC5EC \uB193\uC744\uAC8C. \uC138 \uADF8\uB987."), { cam: 1 }, { goal: "\uBD88\uAC00\uC5D0 \uC549\uC790" }, { lb: 0 }]);
  C.b5_in = [{ lb: 1 }, { bgm: 0 }, { focus: "boss" }, { w: 1.4 }, f("\u2026\uC654\uAD6C\uB098."), { w: 0.6 }, f("\uC5F4\uB450 \uD574 \uB9CC\uC758 \uC785\uC9C8\uC774\uC57C."), f("\uC791\uB124."), r2("\uBC14\uB2E4 \uB0B4\uB824\uB194."), { w: 0.5 }, f("\uC870\uAE08\uB9CC \uAE30\uB2E4\uB824 \uC8FC\uB834. \uD558\uB098\uB9CC \uB354 \uB09A\uC73C\uBA74 \uB418\uAC70\uB4E0."), r2("\uBB58 \uB09A\uB294\uB370."), { w: 1 }, f("\u2026\uB354 \uD070 \uAC70."), f("\uADF8\uAC70 \uD558\uB098\uB9CC \uB09A\uC73C\uBA74 \uC9D1\uC5D0 \uAC08 \uAC70\uC57C. \uC560\uAC00 \uAE30\uB2E4\uB9AC\uB2C8\uAE4C."), { w: 0.8 }, r2('\uADF8\uB9BC \uBD24\uC5B4. "\uC544\uBE60 \uC5B8\uC81C \uC640?"'), { w: 1.6 }, f("\u2026\uADF8\uB7EC\uB2C8\uAE4C \uBE48\uC190\uC73C\uB85C\uB294 \uBABB \uAC00\uC9C0."), { w: 0.8 }, f("\uB124 \uC5C4\uB9C8\uAC00 \uB9C8\uC744\uC744 \uC548 \uB193\uC544\uC11C, \uC904\uC774 \uC5EC\uD0DC \uC548 \uC62C\uB77C\uC640. \uD574\uB9C8\uB2E4 \uB124 \uC5BC\uAD74\uC744 \uBCF4\uB0C8\uB294\uB370 \uBC25\uB9CC \uBA39\uC5EC \uBCF4\uB0B4\uB354\uAD6C\uB098."), f("\uB124\uAC00 \uC5EC\uAE30 \uC549\uC544 \uC8FC\uBA74 \uC5C4\uB9C8\uB294 \uB3CC\uB824\uBCF4\uB0B4 \uC8FC\uB9C8. \uC774\uAC78 \uB4E4\uACE0, \uD558\uB098\uB9CC \uB354 \uB09A\uC744 \uB54C\uAE4C\uC9C0\uB9CC."), { choice: [["\uC904\uC744 \uB04A\uB294\uB2E4", "cut"], ["\uB09A\uC2EF\uB300\uB97C \uBC1B\uB294\uB2E4", "take"]] }, { lb: 0 }];
  C.b5_cut = [r2("\uD558\uB098\uB9CC \uB354, \uD558\uBA74 \uBABB \uC62C\uB77C\uC628\uB300."), r2("\uC6B0\uB9AC \uC5C4\uB9C8\uAC00 \uADF8\uB7AC\uC5B4.")];
  delete C2.b5_in;
  delete C2.b5_cut;
  put("finale", "\uC774\uB808\uC57C. \uCC0C\uAC00 \uAC00\uB77C\uC549\uC73C\uBA74", [z2("\uB098 \uC5BC\uBA74 \uAC00\uB77C\uC549\uB294\uB2E4\uACE0 \uD588\uC744 \uB54C, \uB124\uAC00 \uBB3C\uC5C8\uC796\uC544. \uCC0C\uAC00 \uAC00\uB77C\uC549\uC73C\uBA74 \uC5B4\uB5BB\uAC8C \uB418\uB0D0\uACE0.")]);
  put("finale", "\uC7AC\uBC0C\uC5C8\uC5B4", [z2("\u2026\uB108 \uC6B8\uC5B4?"), r2("\uBE44\uC57C."), { w: 1.2 }, z2("\uBE44 \uC548 \uC640."), { w: 1.6 }, z2("\uC774\uC81C \uC62C \uAC70\uC57C.")]);
  K_("c2b_in", [z2("\uC73C, \uCD94\uC6CC. \uB098 \uC5BC\uBA74 \uAC00\uB77C\uC549\uB294\uB370."), r2("\uCC0C\uAC00 \uAC00\uB77C\uC549\uC73C\uBA74 \uC5B4\uB5BB\uAC8C \uB3FC?"), z2("\uBAB0\uB77C. \uCC0C\uD55C\uD14C \uADF8\uB7F0 \uAC70 \uBB3B\uB294 \uAC70 \uC544\uB0D0.")]);
  C2.ending = [{ lb: 1 }, { w: 0.8 }, f("\u2026\uBC14\uB298\uC774 \uBE44\uC5C8\uB124."), { w: 0.8 }, f("\uBE48\uC190\uC774\uC57C. \uC774\uAC78 \uC5B4\uB5BB\uAC8C \uB4E4\uACE0 \uAC00."), { w: 1.2 }, r2("\uBE48\uC190\uC73C\uB85C \uAC00\uC694. \uAE30\uB2E4\uB9AC\uB294 \uAC74 \uBB3C\uACE0\uAE30\uAC00 \uC544\uB2C8\uB2C8\uAE4C."), { w: 2 }, f("\u2026\uAE08\uBC29 \uAC04\uB2E4\uACE0 \uD588\uB294\uB370."), r2("\uC9C0\uAE08 \uAC00\uBA74 \uB3FC\uC694."), { w: 1.8 }, { sfx: "snap" }, { shake: 0.5 }, { w: 0.8 }, { black: "", t: 1 }, { fn: "endset" }];
  delete C.ending;
  put("home", "\uC751. \uD558\uB098 \uB0A8\uACA8", [m("\uC751. \uD558\uB098 \uB0A8\uACA8 \uB450\uACE0 \uAC14\uC5C8\uC796\uC544."), { w: 0.9 }, m("\uADF8\uB798\uC11C \uC62C\uB77C\uC628 \uAC70\uC57C. \uC5EC\uAE30\uB85C.")]);
  {
    const l = C2.home, i = l.findIndex((q) => Array.isArray(q) && q[1].startsWith("\uC5C4\uB9C8\uAC00 \uC81C\uC77C \uC798\uD558\uB294"));
    if (i >= 0) l.splice(i, 1);
  }
  put("post", "\uC800 \uC704\uC5D0 \uB2EC\uC774", [z2("\uC800 \uC704\uC5D0 \uB2EC\uC774\u2026 \uB610 \uC788\uB294\uB370?"), { cam: { x: 30, y: -170, t: 3 } }, { w: 2 }, r2("\uC800\uAC74 \uC9C4\uC9DC \uB2EC\uC774\uC57C."), { w: 1.2 }, z2("\u2026\uC548 \uAE4C\uB531\uD558\uB124.")]);
  {
    const l = C2.post, i = l.findIndex((q) => Array.isArray(q) && q[1] === "\u2026\uC548 \uAE4C\uB531\uD558\uB124.");
    const j = l.findIndex((q, n2) => n2 > i && q.cam);
    if (j > 0) l.splice(j, 1);
  }
  for (const k of ["rw_1", "rw_3", "rw_4", "rw_again", "c1i_in", "c4i_in"]) delete C2[k];
  var say = (k, t, rr) => {
    if (t) NPC[k].t = t;
    if (rr) NPC[k].r = rr;
  };
  var fix = (k, a, b) => {
    const q = NPC[k].t.find((q2) => Array.isArray(q2) && q2[1] === a);
    if (!q) throw Error("\uC0AC\uB78C \uB9D0: " + k + " / " + a);
    q[1] = b;
  };
  say("chunbae3", [cb("\uC57C, \uC194\uC9C1\uD788 \uB9D0\uD574 \uBD10. \uC548 \uBB34\uC12D\uB0D0."), r2("\uBB34\uC11C\uC6CC\uC694."), cb("\u2026\uADF8\uB798? \uB098\uB294 \uBB50, \uADF8\uB7F0 \uAC74 \uC544\uB2CC\uB370. \uB108\uB294 \uADF8\uB807\uAD6C\uB098."), { w: 0.6 }, cb("\uC774 \uB09A\uC2EF\uB300, \uC6D0\uB798 \uB3D9\uC0DD \uAC70\uC57C. \uADF8\uB0A0 \uC62C\uB77C\uAC04 \uC560. \uADF8\uB798\uC11C \uC790\uAFB8 \uC5C9\uCF1C.")]);
  say("chunbae4", [cb("\u2026\uCC3E\uC558\uB2E4. \uB3D9\uC0DD."), { w: 0.5 }, cb("\uC800 \uC55E \uC6B4\uB3D9\uC7A5\uC5D0\uC11C \uBB3C\uC218\uC81C\uBE44 \uB728\uACE0 \uC788\uB354\uB77C. \uC544\uC9C1\uB3C4 \uC0BC\uD559\uB144\uC774\uC57C. \uB098\uB294 \uC774\uB807\uAC8C \uB410\uB294\uB370."), r2("\uB9D0 \uAC78\uC5C8\uC5B4\uC694?"), cb('\uAC54\uAC00 \uBA3C\uC800 \uD588\uC5B4. "\uC544\uC800\uC528, \uB09A\uC2EF\uC904 \uC5C9\uCF30\uC5B4\uC694."'), { w: 0.8 }, cb("\uD478\uB294 \uBC95 \uAC00\uB974\uCCD0 \uC900\uB300. \uC228 \uC880 \uACE0\uB974\uACE0, \uB2E4\uC2DC \uAC00 \uBCF4\uB824\uACE0.")]);
  say("chunsam", [["\uC870\uCD98\uC0BC", "\uB204\uB098, \uBB3C\uC218\uC81C\uBE44 \uD560 \uC904 \uC54C\uC544? \uBB3C\uC18D\uC5D0\uC11C \uD558\uBA74 \uC704\uB85C \uD284\uB2E4!"], r2("\uD615 \uC788\uC9C0. \uCD98\uBC30."), ["\uC870\uCD98\uC0BC", "\uC751. \uC6B0\uB9AC \uD615\uC740 \uC5F4\uB2E4\uC12F\uC774\uC57C. \uB09A\uC2DC \uC9C4\uC9DC \uBABB\uD574."], { w: 0.7 }, ["\uC870\uCD98\uC0BC", '\uADFC\uB370 \uC5B4\uB5A4 \uC544\uC800\uC528\uAC00 \uC654\uB294\uB370, \uC904\uC744 \uC6B0\uB9AC \uD615\uC774\uB791 \uB611\uAC19\uC774 \uC5C9\uCF1C \uB1A8\uB354\uB77C. "\uC774\uAC74 \uC6D0\uB798 \uC774\uB7F0 \uBB36\uC74C\uC774\uC57C." \uC774\uB7EC\uBA74\uC11C.'], z2("\u2026"), r2("\uD480\uC5B4 \uC8FC\uBA74\uC11C \uCC9C\uCC9C\uD788 \uBD10. \uB9CE\uC774 \uB2EE\uC558\uC744\uAC78.")], [["\uC870\uCD98\uC0BC", "\uB0B4 \uC5F0\uC774 \uB3CC\uC544\uC654\uC5B4! \uC9C4\uC9DC \uAC00\uC624\uB9AC\uAC00 \uC5C5\uACE0 \uC654\uC5B4!"]]);
  fix("chunbae5", "\uB3D9\uC0DD\uC740.", "\uCD98\uC0BC\uC774\uB294\uC694?");
  fix("chunbae1", "\uB09A\uC2EF\uC904 \uC5C9\uCF30\uB294\uB370.", "\uB09A\uC2EF\uC904 \uC5C9\uCF30\uB294\uB370\uC694.");
  fix("chunbae2", "\uB3CC\uC544\uAC00\uB294 \uAE38\uC740 \uC800\uCABD.", "\uB3CC\uC544\uAC00\uB294 \uAE38\uC740 \uC800\uCABD\uC774\uC5D0\uC694.");
  fix("dalsu", "\uC120\uC7A5\uB2D8\uC740?", "\uC120\uC7A5\uB2D8\uC740\uC694?");
  fix("gu", "\u2026\uADF8 \uB9D0 \uBBFF\uC5B4\uB3C4 \uB3FC?", "\u2026\uADF8 \uB9D0 \uBBFF\uC5B4\uB3C4 \uB3FC\uC694?");
  fix("sora1", "\uBA87 \uD1B5\uC778\uB370?", "\uBA87 \uD1B5\uC778\uB370\uC694?");
  fix("clear", "\uB2E4\uC12F \uAE00\uC790\uC778\uB370.", "\uB2E4\uC12F \uAE00\uC790\uC778\uB370\uC694.");
  fix("haesong1", "\uBE68\uB798\uB294 \uC548 \uC816\uACA0\uB124.", "\uBE68\uB798\uB294 \uC548 \uC816\uACA0\uB124\uC694.");
  fix("clear", "\uC0AC\uCC9C\uC0BC\uBC31\uD314\uC2ED \uC77C\uC9F8 \uB9D1\uC74C\uC785\uB2C8\uB2E4. \uD2C0\uB9B0 \uC801\uC774 \uC5C6\uB294 \uC608\uBCF4\uAD00\uC774\uC8E0.", "\uC0AC\uCC9C\uC0BC\uBC31\uC5EC\uB4E0\uC544\uD649 \uC77C\uC9F8 \uB9D1\uC74C\uC785\uB2C8\uB2E4. \uD2C0\uB9B0 \uC801\uC774 \uC5C6\uB294 \uC608\uBCF4\uAD00\uC774\uC8E0.");
  say("seon", [["\uC120\uC7A5", "\uB610 \uB9CC\uB0AC\uAD70. \uBC30\uB4E4\uC774 \uB2EC \uCABD\uC73C\uB85C \uC790\uAFB8 \uAE30\uC6B8\uC5B4\uC11C \uC0B4\uD53C\uB7EC \uC654\uB124."], { w: 0.4 }, ["\uC120\uC7A5", "\uC544\uB798\uC5D0\uC11C \uB0B4 \uBC30\uB97C \uC9C0\uB098\uC654\uB2E4\uC9C0. \uAC11\uD310\uC774 \uB354\uB7FD\uC9C4 \uC54A\uB358\uAC00."], r2("\uAE68\uB057\uD588\uC5B4\uC694. \uB9E4\uC77C \uB2E6\uB294\uB300\uC694."), { w: 0.9 }, ["\uC120\uC7A5", "\u2026\uADF8 \uB140\uC11D\uC774 \uC544\uC9C1."], { w: 0.8 }, r2("\uC138 \uBC88, \uC78A\uC9C0 \uB9C8\uC138\uC694."), ["\uC120\uC7A5", "\uACE0\uB3D9 \uC904\uC5D0 \uAE30\uB984\uCE60\uC740 \uD574 \uB480\uB124. \uC790\uB124\uB9CC \uD574\uB0B4\uBA74 \uB3FC."], { give: 40 }]);
  say("doll2", [["\uC7AC\uC791\uB144\uC758 \uC774\uB808", "\uC548 \uC2F8\uC6CC. \uB098\uB294 \uADF8\uB7F0 \uAC70 \uD558\uAE30 \uC2EB\uC5B4\uC11C \uADF8\uB9CC\uB480\uC5B4."], { w: 0.6 }, ["\uC7AC\uC791\uB144\uC758 \uC774\uB808", "\uB098\uB294 \uC6B4\uB3D9\uD68C\uB97C \uBAB0\uB790\uAC70\uB4E0. \uB0B4\uC77C \uB6F0\uB0D0\uACE0 \uBB3C\uC73C\uC2DC\uB294\uB370, \uC5B4\uB514\uB97C\uC694, \uD588\uC5B4."], { w: 1 }, r2("\uC5C4\uB9C8\uB294 \uBB50\uB77C\uACE0 \uD588\uB294\uB370."), ["\uC7AC\uC791\uB144\uC758 \uC774\uB808", '"\uAD1C\uCC2E\uC544. \uBC30\uACE0\uD504\uBA74 \uC6D0\uB798 \uC0DD\uAC01\uC774 \uC548 \uB098." \uADF8\uB7EC\uACE0 \uBC25\uC744 \uC8FC\uC168\uC5B4.'], { w: 1.2 }, ["\uC7AC\uC791\uB144\uC758 \uC774\uB808", "\uC800 \uC55E\uC5D0 \uC791\uB144 \uC560\uAC00 \uC788\uC5B4. \uAC54\uB294 \uC544\uC9C1 \uD654\uAC00 \uB098 \uC788\uC5B4. \uC904 \uB358\uC9C8 \uB54C \uC606\uC73C\uB85C \uBE44\uCF1C."]]);
  var LVN = { "1i": "\uD56D\uAD6C \uB4B7\uAC70\uB9AC" };
  var MORE = { "1i": [["goby", 36], ["goby", 42], ["gull", 56, 70], ["star", 66], ["herm", 88], ["goby", 100], ["gull", 108, 70], ["star", 116]], "3i": [["gull", 56, 70], ["seah", 72], ["crab", 84], ["gull", 100, 70], ["seah", 120], ["gal", 134]], "4i": [["turt", 36], ["squid", 50, 50], ["seah", 62], ["jelly", 74, 60], ["squid", 92, 50], ["seah", 106]] };
  var STALLC = {
    1: [[h2("\uC654\uB0D0. \uAD6D\uBD80\uD130 \uB9C8\uC154\uB77C."), z2("\uD560\uB9E4 \uD3EC\uCC28\uB294 \uC65C \uC6B0\uB9AC \uAC00\uB294 \uB370\uB9C8\uB2E4 \uC788\uC5B4?"), h2("\uC190\uB2D8\uC774 \uAC70\uAE30 \uC788\uC73C\uB2C8\uAE4C.")], [h2("\uD14C\uC641\uC774 \uB5A8\uC5B4\uC84C\uB2E4\uACE0."), r2("\uC5C4\uB9C8 \uAC70\uC57C."), { w: 0.6 }, h2("\u2026\uC816\uC5C8\uB354\uB0D0."), r2("\uC751."), { w: 0.6 }, h2("\uAD6D \uC2DD\uB294\uB2E4.")], [["\uACE0\uC591\uC774", "\uC57C\uC639."], h2("\uBA78\uCE58\uAC00 \uB108 \uC88B\uB2E8\uB2E4. \uC774\uB984\uC774 \uBA78\uCE58\uC57C.")], [h2("\uB124 \uC5C4\uB9C8\uB294 \uAD6D\uC5D0 \uD6C4\uCD94\uB97C \uC0B0\uCC98\uB7FC \uBFCC\uB838\uC5B4. \uC7AC\uCC44\uAE30\uD558\uBA74\uC11C \uBA39\uB354\uB77C.")]],
    2: [[r2("\uD560\uB9E4, \uC5EC\uAE30\uAE4C\uC9C0 \uC5B4\uB5BB\uAC8C \uC62C\uB77C\uC654\uC5B4?"), h2("\uB108\uB294 \uC5B4\uB5BB\uAC8C \uC62C\uB77C\uC654\uB0D0."), r2("\uC904 \uD0C0\uACE0."), h2("\uB098\uB294 \uADF8 \uC904 \uC7A1\uACE0.")], [r2("\uC18C\uAE08\uBC2D\uC5D0 \uBC1C\uC790\uAD6D \uC788\uB358\uB370. \uBC14\uB2E4 \uCABD\uC73C\uB85C \uB04C\uB824\uAC04 \uAC70."), { w: 0.8 }, h2("\u2026\uAD6D \uB354 \uC8FC\uB7B4."), z2("\uD560\uB9E4\uAC00 \uB9D0 \uB3CC\uB9B0\uB2E4.")], [h2("\uC5BC\uAD74 \uC880 \uB4E4\uC5B4 \uBD10\uB77C. \u2026\uB410\uB2E4. \uBAA8\uC790 \uC368\uB77C.")]],
    3: [[h2("\uB9C9\uCC28\uB97C \uD0C4\uB2E4\uACE0."), r2("\uC751."), { w: 0.5 }, h2("\u2026\uC885\uC810\uC5D0\uC11C \uBCF4\uC790. \uD560 \uB9D0\uC774 \uC788\uB2E4.")], [h2("\uBE68\uB798\uB294 \uAC77\uC5C8\uB0D0."), r2("\uBE44 \uC640\uC57C \uAC77\uC9C0."), h2("\u2026\uADF8\uB798.")], [h2("\uD558\uB098\uB9CC \uB354, \uD558\uBA74 \uADF8\uAC8C \uB9C8\uC9C0\uB9C9\uC774\uC57C. \uBB3C\uC9C8\uC774\uB098 \uBC25\uC774\uB098.")]],
    4: [[z2("\uD560\uB9E4, \uC5EC\uAE30 \uBB3C\uC18D\uC778\uB370."), h2("\uD574\uB140\uAC00 \uBB3C\uC18D\uC744 \uAC00\uB9AC\uACA0\uB0D0. \uB098\uB3C4 \uC80A\uC744 \uB550 \uC0C1\uAD70\uC774\uC5C8\uC5B4.")], [h2("\uC9D1\uC5D0\uB294 \uB4E4\uB800\uB0D0."), r2("\uC751. \uAE68\uB057\uD588\uC5B4."), { w: 0.5 }, h2("\u2026\uADF8 \uC560\uB294 \uADF8\uB7F0 \uC560\uB2E4.")]],
    5: [[h2("\uB2E4\uCE58\uC9C0 \uB9D0\uB77C\uB294 \uB9D0\uC740 \uC548 \uD55C\uB2E4. \uC5B4\uCC28\uD53C \uB2E4\uCE60 \uAC70\uC796\uC544."), r2("\uC751."), h2("\uADF8\uB798\uB3C4 \uAD6D\uC740 \uBA39\uACE0 \uB2E4\uCCD0\uB77C.")], [h2("\uB124 \uC904, \uC544\uC9C1 \uC7A1\uACE0 \uC788\uB2E4."), r2("\uC54C\uC544.")]]
  };
  Object.assign(GOAL, {
    "2a": "\uC774 \uC904\uC774 \uC5B4\uB514\uC11C \uC654\uB294\uC9C0, \uACBD\uB9E4\uC0AC\uC758 \uC7A5\uBD80\uB97C \uCC3E\uC790",
    "2e": "\uACBD\uB9E4\uC7A5 \uC904\uC744 \uBE44\uCF1C \uC548\uCABD\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC790",
    "2b": "\uB0C9\uB3D9\uCC3D\uACE0\uB97C \uC9C0\uB098 \uB4B7\uBB38\uC73C\uB85C \uAC00\uC790",
    "2j": "\uC0C1\uC790\uAC00 \uB04C\uB824\uAC04 \uC5BC\uC74C\uAE38\uC744 \uB530\uB77C\uAC00\uC790",
    "2f": "\uAEBC\uC9C4 \uC218\uC870\uB97C \uC9C0\uB098 \uC9D0 \uC2E3\uB294 \uACF3\uC73C\uB85C \uAC00\uC790",
    "2k": "\uB2EC \uB3C4\uC7A5 \uC0C1\uC790\uAC00 \uC5B4\uB514\uB85C \uAC00\uB294\uC9C0 \uC54C\uC544\uB0B4\uC790",
    "2d": "\uC9C0\uBD95 \uC704 \uC7AC\uBD09\uC0AC\uB97C \uCC3E\uC544\uAC00\uC790",
    "2g": "\uB0B4 \uC678\uD22C\uB97C \uB204\uAC00 \uC8FC\uBB38\uD588\uB294\uC9C0 \uBB3C\uC5B4\uBCF4\uC790",
    "2i": "\uD558\uB298\uC758 \uBD88\uBE5B\uC744 \uD53C\uD574 \uACBD\uB9E4\uC7A5\uC73C\uB85C \uAC00\uC790",
    "2c": "\uC9C0\uD558 \uC218\uC870\uB85C \uC228\uC5B4\uB4E4\uC790",
    "2l": "\uAC1D\uC11D\uC744 \uC9C0\uB098 \uBB34\uB300 \uB4A4\uB85C \uAC00\uC790",
    "2h": "\uC7A5\uBD80\uB97C \uB4E0 \uACBD\uB9E4\uC0AC\uC5D0\uAC8C \uAC00\uC790",
    "b2": "\uACBD\uB9E4\uC0AC\uC5D0\uAC8C\uC11C \uC7A5\uBD80\uB97C \uBE7C\uC557\uC790",
    "3a": "\uC120\uB85C\uB97C \uB530\uB77C \uC885\uC810\uC73C\uB85C \uAC00\uC790",
    "3e": "\uBC88\uAC1C \uAD6C\uB984 \uC18D \uC815\uB958\uC7A5\uC744 \uC9C0\uB098\uC790",
    "3k": "\uC1A1\uC2E0\uD0D1\uC744 \uC62C\uB77C \uAD6C\uB984\uC744 \uB118\uC790",
    "3b": "\uAE30\uC801 \uC18C\uB9AC\uAC00 \uB098\uB294 \uCABD\uC73C\uB85C \uAC00\uC790",
    "3c": "\uBCC4 \uB9D0\uB9AC\uB294 \uACF3\uC744 \uC9C0\uB098 \uC885\uC810\uC73C\uB85C \uAC00\uC790",
    "4a": "\uC6B0\uB9AC \uC9D1\uC744 \uCC3E\uC544\uAC00\uC790",
    "4e": "\uC9D1\uC5D0\uC11C \uB098\uC628 \uC904\uC744 \uB530\uB77C\uAC00\uC790",
    "4i": "\uC904\uC744 \uB530\uB77C \uD559\uAD50 \uB4B7\uC0B0\uC744 \uB118\uC790",
    "4b": "\uC904\uC744 \uB193\uCE58\uC9C0 \uB9D0\uACE0 \uBE5B \uC5C6\uB294 \uACE8\uC744 \uAC74\uB108\uC790",
    "4k": "\uC7A5\uD130\uB97C \uC9C0\uB098 \uBB3C\uC0B4 \uCABD\uC73C\uB85C \uAC00\uC790",
    "4f": "\uAC70\uC13C \uBB3C\uC0B4\uC744 \uB6AB\uACE0 \uAC00\uC790",
    "4j": "\uC904\uC774 \uB0B4\uB824\uAC04 \uC6B0\uBB3C \uBC11\uC73C\uB85C \uAC00\uC790",
    "4d": "\uC6B4\uB3D9\uC7A5\uC744 \uAC00\uB85C\uC9C0\uB974\uC790",
    "4c": "\uC904\uC774 \uBAA8\uC774\uB294 \uC5B8\uB355 \uCABD\uC73C\uB85C \uAC00\uC790",
    "4h": "\uB9C8\uC744\uC744 \uBB36\uC740 \uC904 \uB05D\uC73C\uB85C \uAC00\uC790"
  });
  memo("rope", 1, "\uD14C\uC641\uC5D0 \uB9E4\uC778 \uC904\uC774 \uB4F1\uB300 \uAF2D\uB300\uAE30\uB97C \uC9C0\uB098 \uD558\uB298\uB85C \uC774\uC5B4\uC9C4\uB2E4.");
  memo("salt", 1, "\uC18C\uAE08\uBC2D \uBC1C\uC790\uAD6D: \uB204\uAC00 \uC904\uC744 \uC954 \uCC44 \uBC14\uB2E4 \uCABD\uC73C\uB85C \uB04C\uB824\uAC14\uB2E4. \uC9C0\uD321\uC774 \uC790\uAD6D\uC774 \uC788\uB2E4.");
  memo("log", 1, "\uB4F1\uB300 \uC77C\uC9C0: \uC904\uC740 \uC704\uC5D0\uC11C \uB0B4\uB824\uC654\uB2E4. \uB204\uAC00 \uBC14\uB2E4\uB97C \uB09A\uC558\uB2E4.");
  memo("seal", 2, "\uD574\uB9C8\uB2E4 \uC720\uC6D4, \uC0AC\uB78C\uB9CC \uD55C \uC0C1\uC790\uAC00 \uB2EC \uB3C4\uC7A5\uC744 \uCC0D\uACE0 \uD558\uB298\uB85C \uC62C\uB77C\uAC04\uB2E4.");
  memo("back", 2, "\uBC18\uD488\uB41C \uC0C1\uC790\uC5D0 \uAE68\uB057\uC774 \uBE44\uC6B4 \uB3C4\uC2DC\uB77D\uC774 \uC788\uC5C8\uB2E4. \uBCF4\uC790\uAE30\uB294 \uC5C4\uB9C8 \uB9E4\uB4ED\uC774\uC5C8\uB2E4.");
  memo("ledger", 2, "\uC7A5\uBD80: \uB9C8\uC744\uC744 \uBC14\uB2E4\uC9F8\uB85C \uC0B0 \uC190\uB2D8\uC740 \uB2EC\uC774\uB2E4. \uC5C4\uB9C8 \uC904\uC740 \uD558\uB298\uBC14\uB2E4\uC5D0\uC11C \uB0B4\uB824\uC654\uB2E4.");
  memo("granny", 3, "\uD560\uB9E4\uB294 \uC790\uAE30\uAC00 \uC5C4\uB9C8 \uC904\uC744 \uB193\uC558\uB2E4\uACE0 \uBBFF\uB294\uB2E4. \uADF8\uB7F0\uB370 \uBC1C\uC790\uAD6D\uC740 \uB05D\uAE4C\uC9C0 \uB04C\uB824\uAC04 \uC0AC\uB78C \uAC83\uC774\uC5C8\uB2E4.");
  memo("cut", 4, "\uD560\uB9E4\uAC00 \uB193\uC740 \uAC8C \uC544\uB2C8\uB2E4. \uD560\uB9E4\uAE4C\uC9C0 \uC62C\uB77C\uC62C\uAE4C \uBD10, \uC5C4\uB9C8\uAC00 \uC81C \uC190\uC73C\uB85C \uC904\uC744 \uC798\uB790\uB2E4.");
  memo("send", 4, "\uD14C\uC641\uC740 \uC5C4\uB9C8\uAC00 \uBCF4\uB0B8 \uAC83\uC774\uC5C8\uB2E4. \uB0A0\uB9C8\uB2E4 \uC62C\uB77C\uC624\uB294 \uC904 \uD558\uB098\uC5D0, \uB098\uB294 \uC798 \uC788\uB2E4\uACE0.");
  memo("bait", 5, "\uB2EC\uC740 \uCC0C\uB2E4. \uC6B0\uB9AC\uAC00 \uC0AC\uB294 \uB545\uC774 \uBBF8\uB07C\uB2E4.");

  // web/src/data.js
  var RIG = {
    knife: { n: "\uD68C\uCE7C", d: "\uBE60\uB978 3\uC5F0\uD0C0. \uC14B\uC9F8 \uD0C0\uAC00 \uAE4A\uAC8C \uCC0C\uB978\uB2E4", s: "k", dmg: [10, 11, 20], pos: [6, 6, 13], dur: [0.31, 0.31, 0.5], on: [0.075, 0.075, 0.17], off: [0.155, 0.155, 0.28], col: ["#7cf0e0", "#ffffff", "#1c98a8"] },
    anchor: { n: "\uB2FB", d: "\uB290\uB9AC\uACE0 \uBB34\uAC81\uB2E4. \uC790\uC138\uB97C \uBB34\uB108\uB728\uB9AC\uB294 \uD798\uC774 \uC138\uB2E4", s: "a", dmg: [30, 40], pos: [24, 32], dur: [0.66, 0.72], on: [0.29, 0.26], off: [0.42, 0.4], col: ["#ffc46c", "#ffffff", "#c8602c"] },
    harpoon: { n: "\uC791\uC0B4\uCD1D", d: "\uBA40\uB9AC\uC11C \uAFF0\uB6AB\uB294\uB2E4. \uC704\uC544\uB798\uB85C\uB3C4 \uC3DC\uB2E4", s: "h", dmg: [13], pos: [7], dur: [0.36], on: [0.02], off: [0.03], col: ["#d0dcf4", "#ffffff", "#7c8cc0"] }
  };
  var SK = { mack: { n: "\uACE0\uB4F1\uC5B4 \uB5BC", c: 30, d: "\uC5EC\uB35F \uB9C8\uB9AC\uAC00 \uC54C\uC544\uC11C \uCAD3\uC544\uAC00 \uBB38\uB2E4" }, marlin: { n: "\uCCAD\uC0C8\uCE58 \uB3CC\uC9C4", c: 25, d: "\uBB34\uC801\uC73C\uB85C \uAFF0\uB6AB\uACE0 \uC9C0\uB098\uAC04\uB2E4" }, puffer: { n: "\uBCF5\uC5B4\uD0C4", c: 28, d: "\uB358\uC9C4 \uC790\uB9AC\uC5D0\uC11C \uD06C\uAC8C \uD130\uC9C4\uB2E4" }, eel: { n: "\uBC40\uC7A5\uC5B4 \uBC29\uC804", c: 32, d: "\uAC00\uAE4C\uC6B4 \uC801\uB4E4\uC5D0\uAC8C \uBC88\uAC1C\uAC00 \uC774\uC5B4\uC9C4\uB2E4" }, jelly: { n: "\uD574\uD30C\uB9AC \uB9C9", c: 35, d: "4\uCD08 \uB3D9\uC548 \uB450 \uBC88 \uB9C9\uACE0 \uB2FF\uC740 \uC801\uC744 \uC9C0\uC9C4\uB2E4" }, whale: { n: "\uACE0\uB798 \uAF2C\uB9AC", c: 70, d: "\uD654\uBA74\uC744 \uD1B5\uC9F8\uB85C \uB0B4\uB824\uCE5C\uB2E4" } };
  var PK = { worm: { n: "\uAC2F\uC9C0\uB801\uC774", d: "\uC5F0\uD0C0 \uB9C8\uC9C0\uB9C9 \uACF5\uACA9 \uD53C\uD574 +45%" }, barb: { n: "\uD53C \uBB3B\uC740 \uBBF8\uB298", d: "\uB2E4\uC12F \uBC88 \uB9DE\uD790 \uB54C\uB9C8\uB2E4 \uC0C1\uCC98\uAC00 \uD130\uC838 \uCD94\uAC00 \uD53C\uD574" }, oil: { n: "\uBC40\uC7A5\uC5B4 \uAE30\uB984", d: "\uB300\uC2DC\uB85C \uC2A4\uCE5C \uC801\uC744 \uAC10\uC804\uC2DC\uD0A8\uB2E4" }, lead: { n: "\uB0A9\uCD94", d: "\uC790\uC138\uB97C \uBB34\uB108\uB728\uB9AC\uB294 \uD798 +50%" }, glow: { n: "\uC57C\uAD11\uCC0C", d: "\uCC54\uC9C8 \uC5EC\uC720 \uC2DC\uAC04 +45%" }, boot: { n: "\uAC2F\uBC14\uC704 \uC7A5\uD654", d: "\uACF5\uC911 \uB300\uC2DC\uB97C \uD55C \uBC88 \uB354 \uD55C\uB2E4" }, line: { n: "\uAD75\uC740 \uD569\uC0AC", d: "\uB09A\uC2EF\uC904 \uAE38\uC774 +30%, \uB0A0\uC544\uCC28\uAE30 \uD53C\uD574 \uB450 \uBC30" }, salt: { n: "\uC18C\uAE08 \uC8FC\uBA38\uB2C8", d: "\uCC98\uCE58\uD558\uBA74 \uCCB4\uB825 3 \uD68C\uBCF5" }, bone: { n: "\uCCAD\uC5B4 \uAC00\uC2DC", d: "\uCC54\uC9C8\uD558\uBA74 \uAC00\uC2DC \uC5EC\uB35F \uAC1C\uAC00 \uD284\uB2E4" }, urchin: { n: "\uC131\uAC8C \uAECD\uC9C8", d: "\uB9DE\uC73C\uBA74 \uC8FC\uC704\uAC00 \uD130\uC9C4\uB2E4" }, lamp: { n: "\uACE0\uB798 \uAE30\uB984", d: "\uAE30\uC6B4 \uCD5C\uB300\uCE58 +40, \uAE30\uC6B4\uC774 \uC800\uC808\uB85C \uCC2C\uB2E4" }, thread: { n: "\uD574\uD30C\uB9AC \uC2E4", d: "\uACF5\uC911\uC5D0\uC11C \uC8FC\uB294 \uD53C\uD574 +30%" }, tooth: { n: "\uC0C1\uC5B4 \uC774\uBE68", d: "\uCE58\uBA85\uD0C0 \uD655\uB960 +16%" }, inkb: { n: "\uBA39\uBB3C \uC8FC\uBA38\uB2C8", d: "\uB300\uC2DC \uC9C1\uD6C4 1\uCD08 \uC548\uC758 \uCCAB \uACF5\uACA9 \uB450 \uBC30" }, barn: { n: "\uB530\uAC1C\uBE44 \uAC11\uC637", d: "\uBC1B\uB294 \uD53C\uD574 -25%" }, ringc: { n: "\uC0B0\uD638 \uBC18\uC9C0", d: "\uCD5C\uB300 \uCCB4\uB825 +30" }, can: { n: "\uBBF8\uB07C \uAE61\uD1B5", d: "\uC9C4\uC8FC +60%" }, photo: { n: "\uC6D4\uCC99 \uC0AC\uC9C4", d: "\uC6D4\uCC99 \uD53C\uD574 +40%, \uB09A\uC740 \uB4A4 8\uCD08\uAC04 \uACF5\uACA9 +25%" }, dbl: { n: "\uC774\uC911 \uBC14\uB298", d: "\uAE30\uC220\uC774 \uD55C \uBC88 \uB354 \uB098\uAC04\uB2E4 (\uC704\uB825 45%)" }, squid: { n: "\uB9C8\uB978 \uC624\uC9D5\uC5B4", d: "\uCCB4\uB825 40% \uC544\uB798\uC5D0\uC11C \uACF5\uACA9 +45%" }, goggle: { n: "\uBB3C\uC548\uACBD", d: "\uCE58\uBA85\uD0C0\uB97C \uB0B4\uBA74 \uAE30\uC6B4 +7" }, reel: { n: "\uD0DC\uC5FD \uB9B4", d: "\uACF5\uACA9 \uC18D\uB3C4 +18%" } };
  var DIFF = [{ n: "\uC21C\uD55C\uB9DB", d: "\uC774\uC57C\uAE30\uB97C \uC990\uAE30\uACE0 \uC2F6\uC744 \uB54C", in: 0.6, out: 1.2, tok: 1, par: 0.24 }, { n: "\uB9E4\uC6B4\uB9DB", d: "\uAD8C\uC7A5. \uC678\uC6B0\uBA74 \uC774\uAE34\uB2E4", in: 1, out: 1, tok: 2, par: 0.18 }, { n: "\uBD88\uB9DB", d: "\uC801\uC774 \uD55C\uAEBC\uBC88\uC5D0, \uB354 \uC138\uAC8C \uB364\uBE48\uB2E4", in: 1.45, out: 0.92, tok: 3, par: 0.14 }];
  var RANK = ["", "\uD558\uD488", "\uC911\uD488", "\uC0C1\uD488", "\uD2B9\uC0C1\uD488", "\uD65C\uC5B4"];

  // web/src/line.js
  var RUN = 176;
  var GU = 1260;
  var GD = 1900;
  var FALL = 520;
  var DEEP = 130;
  var deck = (x, y0, y1) => {
    for (let t = Math.ceil((y0 - 1) / TS); t * TS <= y1; t++) for (const o of [-5, 5]) {
      const c = at(Math.floor((x + o) / TS), t);
      if ((c === 1 || c === 2) && at(Math.floor((x + o) / TS), t - 1) !== 1) return t * TS;
    }
    for (const s of W.sol) if (!s.off && x + 6 > s.x && x - 6 < s.x + s.w && y0 <= s.y + 2 && y1 >= s.y) return s.y;
    return null;
  };
  function fate(x, y, vx2, vy2, ix, lim, path) {
    const dt = 1 / 30;
    for (let t = 0, i = 0; t < 2.8; t += dt, i++) {
      vx2 = damp(vx2, ix * RUN, Math.abs(vx2) > RUN + 10 && sgn(ix) === sgn(vx2) ? 0.8 : 5, dt);
      vy2 = Math.min(FALL, vy2 + (vy2 < 0 ? GU : GD) * dt);
      const nx = x + vx2 * dt;
      if (boxHit(nx - 6, y - 40, nx + 6, y - 3)) vx2 = 0;
      else x = nx;
      const ny = y + vy2 * dt;
      if (vy2 > 0) {
        const g2 = deck(x, y, ny);
        if (g2 !== null) return { x, y: g2, t };
      } else if (boxHit(x - 6, ny - 40, x + 6, ny - 3)) {
        vy2 = 0;
        continue;
      }
      y = ny;
      if (path && i % 2 === 0) path.push([x, y, t]);
      if (y > lim) return null;
    }
    return null;
  }
  var limit = (p) => Math.min(W.lv.h * TS + 40, p.safe.y + 350);
  function sense(p) {
    if (p.gr) p.rid = 0;
    if (p.gr || W.zone && W.zone.up !== void 0) return { void: 0, drop: 0, trv: 0, path: [] };
    const lim = limit(p), path = [], a = fate(p.x, p.y, p.vx, p.vy, I_(p), lim, path), b = fate(p.x, p.y, 0, Math.max(0, p.vy), 0, lim), bad = (q) => !q || q.y > p.safe.y + DEEP && q.y > p.y + DEEP;
    const v = bad(a), d = v || bad(b), ride = !(W.arena || W.B) && p.lastA && p.rid;
    return { void: +v, drop: +d, trv: +(d || !!ride), path };
  }
  var I_ = (p) => 0;
  var stick = (f2) => {
    I_ = f2;
  };
  var rings = () => W.ents.filter((e) => e.t === "an" || e.t === "man");
  function ahead(p, e, dir, R2, L = rings()) {
    const c = p.ahd || (p.ahd = /* @__PURE__ */ new Map()), k = c.get(e);
    if (k && W.t - k.t < 0.12 && k.d === dir) return k.v;
    const v = run(p, e, dir, R2, L);
    c.set(e, { t: W.t, v, d: dir });
    return v;
  }
  function run(p, e, dir, R2, L) {
    const lim = limit(p), dt = 1 / 40;
    let x = p.x, y = p.y, vx2 = p.vx, vy2 = p.vy, len = Math.max(40, dist(x, y - 36, e.x, e.y) * 0.94);
    if (Math.abs(vx2) < 150) vx2 = vx2 * 0.2 + dir * 230 * 0.8;
    if (vy2 < 0) vy2 *= 0.6;
    const l0 = Math.min(len, 178);
    let hop = 0;
    for (let i = 0; i < 64; i++) {
      if (len > l0) len = Math.max(l0, len - 420 * dt);
      vy2 += 960 * dt;
      const dx0 = x - e.x, dy0 = y - 36 - e.y;
      vx2 += dir * 430 * dt * (dy0 > 0 ? 1 : 0.2);
      const sp = Math.hypot(vx2, vy2);
      if (sp > 560) {
        vx2 *= 560 / sp;
        vy2 *= 560 / sp;
      }
      let nx = x + vx2 * dt, ny = y + vy2 * dt;
      let dx = nx - e.x, dy = ny - 36 - e.y, d = Math.hypot(dx, dy) || 1;
      if (d > len) {
        dx /= d;
        dy /= d;
        nx -= dx * (d - len);
        ny -= dy * (d - len);
        const vr2 = vx2 * dx + vy2 * dy;
        if (vr2 > 0) {
          vx2 -= vr2 * dx;
          vy2 -= vr2 * dy;
        }
      }
      if (boxHit(nx - 6, ny - 40, nx + 6, ny - 3)) {
        if (vy2 > 0 && deck(nx, y, ny + 4) !== null) return 2;
        vx2 *= -0.35;
        vy2 *= 0.6;
        continue;
      }
      x = nx;
      y = ny;
      if (i % 3 === 0 && (x - e.x) * dir > 8 && vx2 * dir > 50) {
        let ry = vy2 * 1.08 - 120;
        if (ry > -150) ry = -190;
        const path = [], q = fate(x, y, vx2 * 1.1, ry, dir, lim, path);
        if (q && (q.x - e.x) * dir > 0 && q.y < p.safe.y + DEEP + 60) return 2;
        if (!hop) for (const [a, b, t] of path) {
          if (t > 1) break;
          if (L.some((o) => o !== e && (o.x - e.x) * dir > 24 && o.y < b - 20 && dist(a, b - 30, o.x, o.y) < R2 * 0.95)) {
            hop = 1;
            break;
          }
        }
      }
    }
    return hop;
  }
  function ringFor(p, s, ux, uy, R2, old) {
    const ox = p.x, oy = p.y - 30, L = rings(), dir = ux || (Math.abs(p.vx) > 60 ? sgn(p.vx) : p.face), fresh = W.t - (p.lastT || -9) < 1.1, ang = Math.atan2(uy || -0.55, ux || (uy ? 0 : dir * 0.8));
    const C5 = [];
    for (const e of L) {
      const d = dist(ox, oy, e.x, e.y);
      if (d > R2 || d < 10 || !p.see(e.x, e.y)) continue;
      const f2 = (e.x - ox) * dir, a = Math.abs((Math.atan2(e.y - oy, e.x - ox) - ang + Math.PI * 3) % (Math.PI * 2) - Math.PI);
      let v = d * 0.35 + a * 70;
      const back2 = f2 < -24 && !(uy < 0 && !ux), last2 = e === p.lastA && fresh;
      if (back2) v += 380;
      if (last2) v += 520;
      if (e.y > p.y - 8) v += 260;
      if (old && old.e === e) v -= 32;
      C5.push({ e, v, poor: back2 || last2 });
    }
    C5.sort((a, b2) => a.v - b2.v);
    for (const c of C5.slice(0, 4)) c.v += [230, 40, 0][ahead(p, c.e, dir, R2, L)];
    C5.sort((a, b2) => a.v - b2.v);
    const b = C5[0];
    if (b && !b.poor) return { e: b.e };
    let q = null, qt = 9;
    for (const [x, y, t] of s.path) {
      if (t > 0.46) break;
      for (const e of L) if (!(e === p.lastA && fresh) && (e.x - x) * dir > 0 && e.y < y - 10 && dist(x, y - 30, e.x, e.y) < R2 - 4 && t < qt) {
        q = e;
        qt = t;
      }
      if (q) break;
    }
    if (q) return { e: q, soon: 1 };
    return b && s.void ? { e: b.e } : null;
  }
  var adrift = (m2, p) => {
    for (let t = Math.floor(m2.y / TS); t * TS < Math.min(W.lv.h * TS, p.safe.y + DEEP + 40); t++) {
      const c = at(Math.floor(m2.x / TS), t);
      if (c === 1 || c === 2) return 0;
    }
    return W.sol.some((s) => !s.off && m2.x > s.x && m2.x < s.x + s.w && s.y >= m2.y - 4 && s.y < p.safe.y + DEEP) ? 0 : 1;
  };

  // web/src/player.js
  stick(() => I.x);
  var RUN2 = 176;
  var GU2 = 1260;
  var GD2 = 1900;
  var GC = 1880;
  var JV = 445;
  var DJ = 392;
  var FALL2 = 520;
  var CHG = 0.5;
  var ROLE = { kid: { v: 0.86, j: 0.86 }, mom: { v: 0.6, j: 0.8 }, doll: { v: 0.8, j: 1 }, fish: { v: 0.5, j: 0.6 } };
  var HC = ["#ffffff", "#7cf0e0", "#1c98a8"].map((x) => hex(x));
  var has = (k) => S.v.eq.includes(k);
  var diff = () => DIFF[S.v.diff];
  var WM = { idle: "widle", run: "wrun", jump: "wjump", apex: "wapex", fall: "wfall", dj: "wdj", walk: "wwalk", land: "widle" };
  var WS = 0.3;
  var WE = 0.62;
  var FXT = { a1k: 0.026, a2k: 0.02, a3k: 0.15, aak: 0.026, aa2k: 0.018, aa3k: 0.2, auk: 0.022, a1a: 0.262, a2a: 0.28, aaa: 0.17, aua: 0.185 };
  var FLY = { v: 650, g: 800 };
  function heroR(n2, i, x, y, r3, f2 = 1, c = WHITE, m2 = M0) {
    const q = D.at.hero[n2][i | 0], C5 = Math.cos(r3), S_2 = Math.sin(r3), F2 = (u, v) => [x + u * f2 * C5 - v * S_2, y + u * f2 * S_2 + v * C5], x0 = -q[4], y0 = -q[5], x1 = x0 + q[2], y1 = y0 + q[3], a = F2(x0, y0), b = F2(x1, y0), d = F2(x1, y1), e = F2(x0, y1);
    quad4("hero", a[0], a[1], b[0], b[1], d[0], d[1], e[0], e[1], q[0], q[1], q[0] + q[2], q[1] + q[3], c, m2);
  }
  var Player = class {
    constructor(x, y) {
      Object.assign(this, { x, y, w: 6, h: 40, vx: 0, vy: 0, face: 1, st: "free", an: "idle", at: 0, ad: 0.8, al: 1, gr: true, coy: 0, buf: 0, ab: 0, hb: 0, dcd: 0, adash: 2, dn: 2, dr: 0, th: [], thT: 0, plc: 0, inv: 0, combo: 0, cT: 0, atk: null, set: null, par: 0, parCd: 0, en: 40, look: 0, rank: 0, rk: 0, rT: 0, look0: 0, idle: 0, wall: 0, hk: null, tgt: null, shield: 0, boost: 0, cnt: 0, nudge: 1, trail: [], fs: 0, air: 0, db: 0, sb: null, link: 0, ctr: 0, ac: 0, acT: 0, chg: 0, chR: 0, dj: 1, zs: 0, seek: 0, ink: 0, cd: [0, 0], wjT: 0, ld: 0, safe: { x, y }, spd: 0, kick: 0 });
      this.cape = [];
      this.zz = { x, y: y - 40, vx: 0, vy: 0 };
      for (let k = 0; k < 2; k++) {
        const c = [];
        for (let i = 0; i < 7; i++) c.push({ x: x - i * 4, y: y - 34, ox: x - i * 4, oy: y - 34 });
        this.cape.push(c);
      }
      this.calc();
      this.hp = this.hpM;
    }
    calc() {
      this.hpM = 100 + (S.v.hpB || 0) + S.v.hpUp * 15 + (has("ringc") ? 30 : 0);
      this.enM = 100 + (has("lamp") ? 40 : 0);
      this.hp = Math.min(this.hp ?? 999, this.hpM);
      this.en = Math.min(this.en, this.enM);
    }
    get rig() {
      return S.v.rig;
    }
    anim(n2, d = 0.5, l = 0, keep2) {
      if (this.an === n2 && (l || keep2)) return;
      this.an = n2;
      this.at = 0;
      this.ad = d;
      this.al = l;
    }
    /** 물속에서는 걷고 뛰는 몸짓이 다르다 */
    wet() {
      const n2 = this.an;
      if (!W.th.water || this.role) return null;
      const f2 = this.wF ? "f" : "";
      if (n2 === "run") return this.w0 < WS ? ["wst", this.w0 / WS] : ["wrun", this.wc];
      if ((n2 === "stop" || n2 === "skid" || n2 === "idle") && this.w1 < WE) return ["wstop", this.w1 / WE];
      if (n2 === "stop" || n2 === "skid") return ["widle", this.wc * 0.7];
      if (n2 === "jump" || n2 === "apex" || n2 === "dj") return ["w" + n2 + f2, n2 === "apex" ? clamp((this.vy + 90) / 210, 0, 0.999) : clamp(this.wj / (n2 === "dj" ? 0.5 : 0.44), 0, 0.999)];
      if (n2 === "fall") return Math.abs(this.vx) > 95 ? ["wdown", this.wc] : ["wfall", this.wc * 0.8];
      return null;
    }
    name() {
      let n2 = this.an;
      const s = { knife: "k", anchor: "a", harpoon: "h" }[this.rig], q = this.wet();
      if (q) return q[0] + "_" + s;
      if (W.th.water && WM[n2]) n2 = WM[n2];
      return D.at.hero[n2] ? n2 : n2 + "_" + s;
    }
    name0(n2) {
      return !!D.at.hero[n2 + RIG[this.rig].s];
    }
    frame() {
      const q = this.wet();
      if (q) {
        const n2 = nf("hero", this.name()), u = q[1];
        return /^w(st|stop|jump|apex|dj)/.test(q[0]) ? Math.min(n2 - 1, Math.floor(u * n2)) : Math.floor((u % 1 + 1) % 1 * n2);
      }
      return frAt("hero", this.name(), this.at, this.ad, this.al);
    }
    wetStep(dt) {
      const r3 = this.an === "run", v = Math.abs(this.vx);
      this.wc = ((this.wc || 0) + dt / (r3 || this.an === "fall" && v > 95 ? lerp(1.5, 0.98, clamp(v / 190, 0, 1)) : 1.7)) % 1e3;
      if (r3) {
        this.w0 = (this.w0 || 0) + dt;
        this.w1 = 0;
      } else if (["stop", "skid", "idle"].includes(this.an)) {
        if (this.w0 < 0.12) this.w1 = 9;
        this.w1 = (this.w1 ?? 9) + dt;
        if (this.w1 > 0.1) this.w0 = 0;
      } else {
        this.w1 = 9;
        if (this.an !== "jump") this.w0 = 0;
      }
      if (v > 115) this.wF = 1;
      else if (v < 60) this.wF = 0;
      if (this.an !== this.wA) {
        if (this.an === "jump" || this.an === "dj") this.wj = 0;
        this.wA = this.an;
      }
      this.wj = (this.wj || 0) + dt;
      if (r3 && this.w0 > WS) {
        const k = Math.floor(this.wc * 2);
        if (k !== this.wk) {
          this.wk = k;
          sfx("splash", 0.1, 1.7);
          for (let i = 0; i < 4; i++) part(this.x - this.face * rnd(8, 24), this.y - rnd(14, 32), -this.face * rnd(20, 60), -rnd(6, 34), rnd(0.5, 1), hex(i & 1 ? "#d8fff4" : "#a8ecd8"), 2, -20, rnd(1, 3));
        }
      }
      if ((this.an === "jump" || this.an === "dj") && this.wj < 0.22 && Math.random() < dt * 50) part(this.x + rnd(-9, 9), this.y - rnd(0, 10), rnd(-22, 22), rnd(20, 70), rnd(0.4, 0.8), hex("#d8fff4"), 2, -60, rnd(1, 3));
    }
    pt(k) {
      const p = D.pt[this.name()], q = p && p[Math.min(p.length - 1, this.frame())] || [0, -20, 0, -40, -4, -34];
      return [this.x + q[k * 2] * this.face, this.y + q[k * 2 + 1]];
    }
    /** 낚싯줄이 나가는 자리: 대를 쥔 자세면 대 끝, 아니면 손 */
    rod() {
      return this.pt(/^(throw|throwa|swing|zip|tug|tugp|tugs|tugw|parry|casu|casd|caso|set|sit)$/.test(this.name()) ? 1 : 0);
    }
    // ── 매 스텝 ──
    step(dt) {
      const sd = this.an === "run" ? 66.2 : this.an === "walk" ? 26.5 : 0;
      if (sd && this.gr) this.at += Math.min(Math.abs(this.lx === void 0 ? 0 : this.x - this.lx), 6) / sd * this.ad;
      else this.at += dt;
      this.lx = this.x;
      if (W.th.water) this.wetStep(dt);
      if (this.tn > 0) this.tn -= dt / 0.09;
      this.inv = Math.max(0, this.inv - dt);
      this.dcd -= dt;
      if (this.dn < this.dnM() && (this.dr = (this.dr || 0) + dt * (this.gr ? 1 : 0.45)) > 0.62) {
        this.dr = 0;
        this.dn++;
      }
      this.plc -= dt;
      if (this.th.length && (this.thT -= dt) <= 0) this.cutTh();
      this.par -= dt;
      this.parCd -= dt;
      this.boost -= dt;
      this.ink -= dt;
      this.shield > 0 && (this.shieldT -= dt) <= 0 && (this.shield = 0);
      this.cd[0] -= dt;
      this.cd[1] -= dt;
      this.wjT -= dt;
      this.ld -= dt;
      if (has("lamp")) this.en = Math.min(this.enM, this.en + 2.4 * dt);
      this.rT -= dt;
      if (this.rT < 0 && this.rk > 0) {
        this.rk = Math.max(0, this.rk - dt * 26);
      }
      this.rank = Math.min(5, Math.floor(this.rk / 20));
      if (this.dead) {
        this.physDead(dt);
        this.cloth(dt);
        return;
      }
      if (this.role) {
        this.adash = this.dj = 0;
        I.p.dash = I.p.hook = I.p.s1 = I.p.s2 = I.p.heal = 0;
        I.p.atk = 0;
        I.h.atk = false;
        this.ab = 0;
        this.noZ = this.role === "doll" ? 1 : this.noZ;
      }
      if (this.dOk > 0) this.dOk -= dt;
      if (I.p.dash) this.db = 0.18;
      else this.db -= dt;
      if (I.p.s1) this.sb = [0, 0.2];
      else if (I.p.s2) this.sb = [1, 0.2];
      else if (this.sb) (this.sb[1] -= dt) <= 0 && (this.sb = null);
      this.link -= dt;
      this.ctr -= dt;
      this.acT -= dt;
      if (this.gr) this.ac = 0;
      if (I.h.atk && !["cut", "tug", "bound", "hurt", "swing", "zip", "iai", "yank"].includes(this.st)) {
        this.chg += dt;
        if (this.chg >= CHG && !this.chR && this.gr) {
          this.chR = 1;
          sfx("glint", 0.6, 1.3);
          vib(12);
          const q = this.pt(1);
          fx("hit", q[0], q[1], { d: 0.26, s: 1.1, m: EM, l: [0.5, 1, 0.9], lr: 110 });
        }
      } else {
        if (this.chR && this.gr && !I.h.atk && ["free", "atk", "par"].includes(this.st)) this.iai();
        this.chg = 0;
        this.chR = 0;
      }
      if (I.p.jump) this.buf = 0.15;
      else this.buf -= dt;
      if (I.p.atk) this.ab = 0.22;
      else this.ab -= dt;
      if (I.p.hook) this.hb = 0.16;
      else this.hb -= dt;
      if (this.seek > 0) {
        this.seek -= dt;
        if (this.gr || this.st !== "free") this.seek = 0;
        else {
          const t = this.pickT();
          if (t && !t.sol && !t.soon) this.cast(t);
        }
      }
      if (this.role === "mom" && W.th.water) {
        this.swim(dt, this.st === "cut");
        return;
      }
      if (this.st === "cut") {
        this.cutStep(dt);
        this.cloth(dt);
        return;
      }
      if (this.st === "tug" || this.st === "bound") {
        this.vx = this.vy = 0;
        this.cloth(dt);
        return;
      }
      const wz = W.zone;
      this.look = 0;
      if (this.db > 0 && this.dcd <= 0 && (this.st === "swing" || this.dn > 0 && (this.gr || this.adash > 0)) && !(this.st === "hurt" && this.hrt > 0.1 && !this.lateOk())) {
        this.db = 0;
        if (this.lateOk()) this.late();
        this.dash();
      }
      if (this.hb > 0 && this.hook()) this.hb = 0;
      if (this.sb && this.st !== "hurt") {
        const k = this.sb[0];
        if (!S.v.sk[k] && !W.need || this.cd[k] <= 0) {
          this.sb = null;
          this.skill(k);
        }
      }
      if (I.p.heal) this.drink();
      if (this.st === "atk" && !this.atk || this.st === "pull" && !this.pl || (this.st === "zip" || this.st === "throw" || this.st === "swing") && !this.hk) this.st = "free";
      const f2 = this["s_" + this.st];
      f2 ? f2.call(this, dt) : this.s_free(dt);
      this.cloth(dt);
      this.tch(dt);
      if (this.y > W.lv.h * TS + 60) this.fell();
      else if (this.safe && !this.role && !this.gr && this.y > this.safe.y + 350 && !["cut", "bound", "bfly", "tug"].includes(this.st) && !(W.zone && W.zone.up !== void 0) && (this.vT = (this.vT || 0) + dt) > 0.12) {
        this.vT = 0;
        if ([0, -60, 60].every((d) => d && solid(this.x + d, this.y - 6) || ground(this.x + d, this.y, 4e3) === null)) this.fell();
      }
    }
    tch(dt) {
      const c = at(Math.floor(this.x / TS), Math.floor((this.y - 3) / TS));
      if (this.gr && !this.on && c !== 3 && this.st === "free") {
        this.sT = (this.sT || 0) + dt;
        if (this.sT > 0.25) {
          const g2 = (o) => at(Math.floor((this.x + o) / TS), Math.floor((this.y + 2) / TS));
          if (g2(-18) === 1 && g2(18) === 1 && at(Math.floor((this.x + 16) / TS), Math.floor((this.y - 3) / TS)) !== 3 && at(Math.floor((this.x - 16) / TS), Math.floor((this.y - 3) / TS)) !== 3) this.safe = { x: this.x, y: this.y };
        }
      } else this.sT = 0;
    }
    fell() {
      this.vx = this.vy = 0;
      this.unhook();
      sfx("fall", 0.8);
      W.cb.fell && W.cb.fell();
    }
    move(dt, o = {}) {
      const g2 = o.g ?? (this.vy < 0 ? I.h.jump ? GU2 : GC : this.vy < 40 ? GU2 * 0.85 : GD2);
      const v0 = this.vy, wa = W.th.water ? 0.72 : 1;
      this.vy = Math.min((o.max || FALL2) * (W.th.water ? 0.62 : 1), this.vy + g2 * wa * dt);
      const z3 = W.zone;
      if (z3) {
        if (z3.up !== void 0) {
          const t = I.y > 0 ? 110 : z3.up;
          if (v0 > t - 30) this.vy = damp(v0, t, v0 > t + 140 ? 6 : 3.4, dt);
        } else {
          this.vx += (z3.fx || 0) * dt;
          this.vy += (z3.fy || 0) * dt;
        }
      }
      if (this.on) {
        this.x += this.on.dx || 0;
        if (this.on.dy) this.y += this.on.dy;
      }
      const hx = moveX(this, this.vx * dt, this.vy < 60 ? 7 : 0);
      const pvy = this.vy, wg = this.gr;
      const drop2 = I.y > 0 && this.buf > 0 && this.ow;
      const hy = moveY(this, this.vy * dt + (wg && this.vy >= 0 ? 1.2 : 0), this.drp > 0 || drop2);
      this.drp = (this.drp || 0) - dt;
      if (drop2) {
        this.drp = 0.16;
        this.buf = 0;
      }
      if (hy > 0) {
        if (!wg) this.land(pvy);
        this.gr = true;
        this.vy = 0;
        this.coy = 0.12;
        this.adash = has("boot") ? 3 : 2;
        this.dj = 1;
        this.cntA = 0;
        this.air = 0;
        this.kick = 0;
      } else {
        if (wg && hy <= 0) this.vy = Math.max(this.vy, 0);
        this.gr = false;
        this.coy -= dt;
        this.air += dt;
        if (hy < 0) {
          this.vy = 20;
        }
      }
      this.wallHit = hx;
      if (this.y < 34) {
        this.y = 34;
        if (this.vy < 0) this.vy = 0;
      }
      return hx;
    }
    land(v) {
      if (v > 150) {
        sfx("land", clamp(v / 500, 0.2, 0.7));
        for (let i = 0; i < 3; i++) fx("dust", this.x + rnd(-9, 9), this.y - 2, { d: 0.34, vx: rnd(-40, 40) });
        if (v > 240) {
          const q = clamp((v - 240) / 280, 0, 1);
          W.cam.sy += 2 + q * 4;
          sfx("thud", 0.25 + q * 0.45);
          for (let i = 0; i < 4; i++) fx("dust", this.x + (i < 2 ? -1 : 1) * rnd(6, 14), this.y - 2, { d: 0.4, vx: (i < 2 ? -1 : 1) * rnd(40, 90) });
          if (v > 430) shake(0.2, 0, 1);
        }
      }
      if (this.st === "free" && v > 200) {
        const q = v > 430;
        this.anim("land", q ? 0.3 : 0.22);
        this.ld = q ? 0.2 : 0.14;
        if (q) this.vx *= 0.55;
      }
      this.idle = 0;
    }
    jump(v = JV, s = 1) {
      v *= ROLE[this.role]?.j || 1;
      this.vy = -v;
      this.gr = false;
      this.coy = 0;
      this.buf = 0;
      this.ld = 0;
      this.anim("jump", 0.2);
      if (s) {
        sfx("jump", 0.5);
        for (let i = 0; i < 2; i++) fx("dust", this.x + rnd(-6, 6), this.y - 2, { d: 0.3, vx: -this.vx * 0.2 + rnd(-20, 20) });
      }
    }
    dbl() {
      this.dj--;
      this.vy = -DJ;
      this.buf = 0;
      this.coy = 0;
      this.kick = 0;
      this.st = "free";
      this.atk = null;
      if (I.x) {
        this.face = sgn(I.x);
        this.vx = I.x * Math.max(Math.abs(this.vx), RUN2);
      }
      this.anim("dj", 0.42);
      this.zs = 0.2;
      this.zx = this.x;
      this.zy = this.y + 3;
      sfx("zjump", 0.75);
      sfx("zzi", 0.45, 1.25);
      fx("ring", this.x, this.y + 2, { d: 0.26 });
      for (let i = 0; i < 3; i++) fx("splash", this.x + rnd(-9, 9), this.y + 4, { d: 0.34, s: 0.8 });
      burst(this.x, this.y + 2, 9, 150, HC, { z: 2, life: 0.4, dir: Math.PI / 2, spr: 2.2 });
      W.cam.sy += 2;
      vib(9);
    }
    /** 착지 직전이면 미리 눌러 둔 점프로 보고, 벽에 붙어 있으면 벽차기로 넘긴다 */
    canDbl() {
      if (this.buf <= 0 || this.gr || this.coy > 0 || this.dj <= 0 || W.th.nodj) return false;
      if (this.vy > 60) {
        for (let d = 2; d < 16; d += 4) if (boxHit(this.x - this.w, this.y, this.x + this.w, this.y + d) || at(Math.floor(this.x / TS), Math.floor((this.y + d) / TS)) === 2) return false;
      }
      return true;
    }
    s_free(dt) {
      const ix = I.x;
      const slip = W.lv.k.ice && this.gr, fast = Math.abs(this.vx) > RUN2 + 10 && !this.gr;
      if (ix && this.wjT <= 0) {
        if (sgn(ix) !== this.face) {
          if (this.gr && Math.abs(this.vx) > 90 && !slip) {
            this.skf = this.face;
            this.anim("skid", 0.15);
          } else if (this.gr) this.tn = 1;
          this.face = sgn(ix);
          if (this.gr && Math.abs(this.vx) > 90) {
            fx("dust", this.x, this.y - 2, { d: 0.28, vx: this.vx * 0.4 });
          }
        }
        const t = ix * RUN2 * (this.chR ? 0.5 : 1) * (ROLE[this.role]?.v || 1);
        if (this.gr && !slip && Math.abs(this.vx) < 70 && this.wjT <= 0) this.vx = ix * 78;
        const a = slip ? 560 : this.gr ? sgn(this.vx) === ix || Math.abs(this.vx) < 30 ? 1750 : 2500 : fast && sgn(this.vx) === ix ? 160 : 1500;
        this.vx = this.vx < t ? Math.min(t, this.vx + a * dt) : Math.max(t, this.vx - a * dt);
      } else if (this.wjT <= 0) {
        const a = (slip ? 240 : this.gr ? 1900 : fast ? 260 : 900) * dt;
        this.vx = Math.abs(this.vx) < a ? 0 : this.vx - sgn(this.vx) * a;
      }
      const onb = this.on;
      if (onb && onb.belt) moveX(this, onb.belt * 62 * dt);
      if (this.buf > 0 && (this.gr || this.coy > 0) && !(I.y > 0 && this.ow)) {
        this.jump();
        if (this.on && this.on.vx) this.vx += this.on.vx;
      }
      const wh = this.move(dt);
      if (!this.gr && this.vy > -60 && !this.role) {
        const side = ix || 0;
        const wl = side && boxHit(this.x + side * (this.w + 2) - 1, this.y - 30, this.x + side * (this.w + 2) + 1, this.y - 8);
        if (wl) {
          this.st = "wall";
          this.wall = side;
          this.face = side;
          this.wT = 0;
          this.anim("wall", 0.4, 1);
          this.vy = Math.min(this.vy, 40);
          sfx("grab", 0.3);
          return;
        }
      }
      if (this.buf > 0 && !this.gr) {
        for (const s of [1, -1]) if (boxHit(this.x + s * (this.w + 5) - 1, this.y - 30, this.x + s * (this.w + 5) + 1, this.y - 8)) {
          this.wallJump(s);
          break;
        }
        if (this.canDbl()) this.dbl();
      }
      if (this.ab > 0) {
        this.ab = 0;
        this.attack();
        return;
      }
      if (this.gr && this.on && this.on.cart && Math.abs(this.on.vx || 0) > 40 && !ix && !(this.chg > 0.24)) {
        this.idle = 0;
        this.face = sgn(this.on.vx);
        this.anim("cartr", 0.62, 1);
      } else if (this.gr && this.chg > 0.24 && this.ld <= 0 && this.name0("ch")) {
        this.idle = 0;
        this.anim("ch" + RIG[this.rig].s, 0.5, 1);
        if (this.chR && Math.random() < 0.2) part(this.x - this.face * rnd(4, 30), this.y - rnd(4, 30), 0, -30, 0.35, HC[1], 4);
      } else if (this.gr) {
        if (Math.abs(this.vx) > 24 && ix) {
          this.idle = 0;
          if (this.an === "skid" && this.at < this.ad && sgn(this.vx) !== this.face) {
          } else if (this.ld <= 0 || Math.abs(this.vx) > 120) {
            this.anim("run", 0.62, 1);
            const n2 = this.frame(), k = Math.floor(this.at / 0.31);
            if (k !== this.fs && !W.th.water) {
              this.fs = k;
              sfx("step_" + W.th.step, 0.24);
              if (Math.random() < 0.5) fx("dust", this.x - this.face * 4, this.y - 1, { d: 0.26, vx: -this.vx * 0.12, s: 1 });
            }
          }
        } else if (this.ld <= 0) {
          this.idle += dt;
          if (I.y < 0) {
            this.anim("up", 0.5, 1);
            this.look = -1;
          } else if (I.y > 0) {
            this.look = 1;
            this.anim("idle", 1.3, 1);
          } else if (this.idle > 9 && !W.arena && !W.B) this.anim("sit", 1.6, 1);
          else if (this.an === "run") {
            if (this.skT !== 1) this.anim("stop", 0.26);
          } else if (this.an !== "stop" || this.at >= this.ad) this.anim("idle", 1.9, 1);
        }
      } else if (!["flip", "dj", "bnc", "kick"].includes(this.an) || this.at > this.ad) {
        if (W.zone && W.zone.up !== void 0 && this.vy < 130) this.anim("glide", 1.1, 1);
        else if (this.vy < -110) this.anim("jump", 0.2);
        else if (this.vy < 90) this.anim("apex", 0.24);
        else this.anim("fall", 0.42, 1);
      }
      if (this.kick > 0) this.kickHit();
    }
    s_wall(dt) {
      const s = this.wall;
      this.wT += dt;
      if (this.buf > 0) {
        this.wallJump(s);
        return;
      }
      if (this.ab > 0) {
        this.face = -s;
        this.st = "free";
      }
      const c = boxHit(this.x + s * (this.w + 2) - 1, this.y - 30, this.x + s * (this.w + 2) + 1, this.y - 8);
      if (!c || this.gr || I.x !== s) {
        this.wOff = (this.wOff || 0) + dt;
        if (!c || this.gr || this.wOff > 0.09) {
          this.st = "free";
          this.wOff = 0;
          this.coyW = s;
          return;
        }
      } else this.wOff = 0;
      this.vx = 0;
      this.vy = damp(this.vy, this.wT < 0.16 ? 0 : I.y > 0 ? 210 : 66, 12, dt);
      this.move(dt, { g: 0 });
      if (Math.random() < dt * 22) fx("dust", this.x + s * 7, this.y - rnd(4, 30), { d: 0.26, vy: -20 });
      this.anim("wall", 0.4, 1);
    }
    wallJump(s) {
      this.st = "free";
      this.dj = 1;
      this.face = -s;
      this.vx = -s * 238;
      this.wjT = 0.13;
      this.jump(428);
      this.anim("flip", 0.34);
      this.adash = Math.max(this.adash, 1);
      fx("dust", this.x + s * 7, this.y - 14, { d: 0.3 });
    }
    // ── 대시 ──
    dnM() {
      return has("boot") ? 3 : 2;
    }
    /** 대시: 두 번까지 이어 쓴다. 스틱을 민 쪽으로 나가고(공중에선 여덟 방향), 스치고 지나간 적은 낚싯줄에 꿰인다 */
    dash() {
      if (!this.gr && this.st !== "swing") this.adash--;
      const sw = this.st === "swing";
      if (sw && this.hk) {
        if (this.swB) return;
        this.swB = 1;
        const a = this.hk, dx = this.x - a.x, dy = this.y - 36 - a.y, l2 = Math.hypot(dx, dy) || 1, tx = -dy / l2, ty = dx / l2;
        const d = sgn(this.vx * tx + this.vy * ty || (I.x || this.face) * tx);
        this.vx += tx * d * 250;
        this.vy += ty * d * 250;
        this.dcd = 0.3;
        this.inv = Math.max(this.inv, 0.2);
        sfx("dash", 0.7, 1.2);
        fx("ring", this.x, this.y - 22, { d: 0.24 });
        shake(0.12);
        return;
      }
      this.unhook();
      this.st = "dash";
      this.dT = 0;
      this.dcd = 0.1;
      this.dn--;
      this.dr = 0;
      const uy = I.y < 0 ? -1 : I.y > 0 && !this.gr ? 1 : 0;
      let ux = I.x || (uy ? 0 : this.face);
      const l = Math.hypot(ux, uy) || 1;
      this.dvx = ux / l;
      this.dvy = uy / l;
      if (ux) this.face = sgn(ux);
      if (uy < 0) this.gr = false;
      this.dx = this.face;
      this.inv = Math.max(this.inv, 0.32);
      this.dOk = 0.27;
      this.anim("dash", 0.2);
      sfx("dash", 0.8);
      this.set = /* @__PURE__ */ new Set();
      this.atk = null;
      this.dsx = this.x;
      this.dsy = this.y - 22;
      fx("dashb", this.x - this.dvx * 6, this.y - 22, { d: 0.26, r: Math.atan2(this.dvy, this.dvx), l: [0.3, 0.9, 0.85], lr: 70 });
      if (this.gr) for (let i = 0; i < 4; i++) fx("dust", this.x - this.face * rnd(2, 18), this.y - 2, { d: 0.36, vx: -this.face * rnd(30, 90) });
      W.cam.sx += this.dvx * 2.5;
      W.cam.sy += this.dvy * 2;
      vib(8);
    }
    s_dash(dt) {
      this.dT += dt;
      const D_ = 0.165, k = this.dT / D_, v = lerp(610, 330, k * k);
      this.vx = this.dvx * v;
      this.vy = this.dvy * v * 0.86;
      this.move(dt, { g: 0, max: 700 });
      if (!this.gr && !this.dvy) this.vy = 0;
      this.ghost(0.012);
      this.thread();
      if (has("oil")) hit({ x: this.x - 14, y: this.y - 40, w: 28, h: 40, dmg: this.dmg(9), pos: 4, kx: 0, ky: 0, tag: "zap" }, this.set);
      if (this.buf > 0 && (this.gr || this.coy > 0)) {
        this.st = "free";
        this.jump();
        this.vx = this.face * 300;
        return;
      }
      if (this.dT > D_ || this.wallHit && !this.dvy) {
        this.st = "free";
        this.vx = this.wallHit ? 0 : this.dvx * (I.x === this.face ? RUN2 + 60 : 150);
        this.vy = this.dvy < 0 ? -190 : this.dvy > 0 ? 120 : 0;
        if (has("inkb")) this.ink = 1;
      }
      if (this.ab > 0 && this.dT > 0.07) {
        this.ab = 0;
        this.st = "free";
        this.attack(1);
      }
    }
    /** 꿰기: 대시로 몸을 통과한 적마다 줄이 한 코씩 걸린다 */
    thread() {
      for (const m2 of W.mobs) {
        if (m2.dead || m2.st === "pop" || m2.shut || this.th.some((q2) => q2.m === m2 && W.t - q2.t < 0.35)) continue;
        const bs = m2.boxes ? m2.boxes() : [{ x: m2.x - m2.w, y: m2.y - m2.h, w: m2.w * 2, h: m2.h }];
        if (!bs.some((b) => ov({ x: this.x - 15, y: this.y - 46, w: 30, h: 46 }, b))) continue;
        const q = this.th.find((q2) => q2.m === m2);
        if (q) {
          q.t = W.t;
          q.n = Math.min(3, q.n + 1);
        } else this.th.push({ m: m2, t: W.t, n: 1 });
        this.thT = 1.5;
        this.dn = Math.min(this.dnM(), this.dn + (this.thG !== this.dsx ? 1 : 0));
        this.thG = this.dsx;
        if (!this.gr) this.adash = Math.max(1, this.adash);
        const cx = m2.hx ? m2.hx() : m2.x, cy = m2.hy ? m2.hy() : m2.y - m2.h * 0.5;
        m2.fl = 0.07;
        if (m2.tk || m2.st === "tell") {
        }
        this.en = Math.min(this.enM, this.en + 3);
        fx("stitch", cx, cy, { d: 0.24, r: rnd(-0.5, 0.5), m: EM, l: [0.4, 1, 0.9], lr: 70 });
        burst(cx, cy, 5, 190, HC, { k: 3, life: 0.25, dir: this.face > 0 ? 0 : Math.PI, spr: 1.1 });
        sfx("stab", 0.5, 1.25);
        sfx("reel", 0.25, 1.6);
        stop2(0.028);
        vib(10);
      }
    }
    s_yank(dt) {
      this.iT += dt;
      this.vx = damp(this.vx, 0, 9, dt);
      this.vy = Math.min(this.vy, 40);
      this.move(dt, { g: this.gr ? GD2 : 260 });
      if (this.buf > 0 && (this.gr || this.coy > 0) && this.iT > 0.1) {
        this.st = "free";
        this.jump();
        return;
      }
      if (this.iT > 0.26 || this.iT > 0.14 && (this.ab > 0 || I.x)) {
        this.st = "free";
        this.cT = W.t;
      }
    }
    cutTh() {
      for (const q of this.th) if (!q.m.dead) burst(q.m.x, q.m.y - q.m.h / 2, 3, 70, HC, { life: 0.3 });
      this.th.length = 0;
    }
    /** 당겨 베기: 꿰어 둔 줄을 한 번에 챈다. 많이 꿸수록 세다 */
    yank() {
      const L = this.th.filter((q) => !q.m.dead);
      this.th = [];
      if (!L.length) return false;
      const n2 = L.length, f2 = this.face;
      this.st = "yank";
      this.iT = 0;
      this.set = /* @__PURE__ */ new Set();
      this.atk = null;
      this.an = "";
      this.anim("yank", 0.52);
      this.at = 0.03;
      this.vx = -f2 * 60;
      this.inv = Math.max(this.inv, 0.22);
      let px2 = this.rod()[0], py2 = this.rod()[1];
      const pts = [[px2, py2]];
      for (const q of L) {
        const m2 = q.m;
        pts.push([m2.hx ? m2.hx() : m2.x, m2.hy ? m2.hy() : m2.y - m2.h * 0.5]);
      }
      W.fx.push({ n: "ring", yk: pts, x: px2, y: py2, t: 0, d: 0.3 });
      const cx = pts.slice(1).reduce((a, q) => a + q[0], 0) / n2;
      const dm = this.dmg((RIG[this.rig].s === "a" ? 26 : 20) + n2 * 5);
      L.forEach((q, i) => {
        const m2 = q.m, X6 = pts[i + 1][0], Y6 = pts[i + 1][1];
        hit({ x: X6 - 6, y: Y6 - 8, w: 12, h: 16, dmg: dm * (1 + 0.35 * (q.n - 1)), pos: 18 + n2 * 3, kx: sgn(cx - X6) * 150, ky: -150, tag: "iai", fin: 1, col: RIG.knife.col }, new Set(W.mobs.filter((z3) => z3 !== m2)));
        0;
      });
      this.link = 1;
      this.dn = this.dnM();
      if (!this.gr) this.adash = Math.max(1, this.adash);
      sfx("swing3", 1);
      sfx("reel", 0.7, 1.5);
      sfx("thud", 0.8);
      if (n2 > 1) num(this.x, this.y - 60, n2 + "\uB9C8\uB9AC \uAFF0\uAE30", 1);
      stop2(0.08 + 0.025 * Math.min(4, n2));
      slow(0.35, 0.12 + 0.04 * n2);
      shake(0.4 + 0.08 * n2, f2, 0);
      shock(cx - W.cx, this.y - 26 - W.cy, 0.3 + 0.08 * n2);
      W.flash = Math.max(W.flash, 0.03 + 0.02 * n2);
      W.cam.z = 1.03 + 8e-3 * n2;
      vib(26 + n2 * 6);
      return true;
    }
    ghost(iv, c) {
      this.gT = (this.gT || 0) + 1 / 120;
      if (this.gT < iv) return;
      this.gT = 0;
      const t = this.trail;
      if (t.length > 9) t.shift();
      t.push({ n: this.name(), i: this.frame(), x: this.x, y: this.y, f: this.face, t: 0.22, c });
    }
    // ── 공격 ──
    dmg(b) {
      let d = b * (1 + (S.v.lvl[this.rig] - 1) * 0.16) * (S.v.perm ? 1 : 1);
      if (!this.gr && has("thread")) d *= 1.3;
      if (has("squid") && this.hp < this.hpM * 0.4) d *= 1.45;
      if (this.boost > 0) d *= 1.25;
      d *= 1 + this.rank * 0.05;
      return d * diff().out;
    }
    /** 손을 뻗을 상대: 스틱을 민 쪽을 먼저, 아니면 보고 있는 쪽 */
    near(r3 = 92, h3 = 64) {
      let b = null, bd = 1e9;
      for (const m2 of W.mobs) {
        if (m2.dead || m2.inv > 0 || m2.st === "pop") continue;
        const mx = m2.hx ? m2.hx() : m2.x, dx = mx - this.x, ad = Math.max(0, Math.abs(dx) - (m2.w || 12)), dy = Math.abs((m2.hy ? m2.hy() : m2.y - m2.h * 0.5) - (this.y - 24));
        if (ad > r3 || dy > h3 + (m2.boss ? 60 : 0)) continue;
        const s = ad + dy * 0.6 + (I.x && sgn(dx) !== sgn(I.x) ? 120 : 0) + (!I.x && sgn(dx) !== this.face ? 46 : 0);
        if (s < bd) {
          bd = s;
          b = m2;
          b._d = ad;
        }
      }
      return b;
    }
    attack(fromDash) {
      if (this.th.length && this.yank()) return;
      const r3 = RIG[this.rig], s = r3.s;
      const sp = has("reel") ? 0.84 : 1;
      this.set = /* @__PURE__ */ new Set();
      let n2, k;
      const up = I.y < 0, dn = I.y > 0 && !this.gr;
      if (I.x) this.face = sgn(I.x);
      const T5 = up || dn ? null : this.near(s === "h" ? 260 : 104);
      if (T5 && Math.abs(T5.x - this.x) > 8 && (!I.x || sgn(T5.x - this.x) === sgn(I.x))) this.face = sgn(T5.x - this.x);
      if (this.ctr > 0 && !up) {
        this.ctr = 0;
        this.iai(1);
        return;
      }
      if (s === "h") {
        n2 = up ? "au" : dn ? "ad" : this.gr ? "a1" : "aa";
        k = 0;
      } else if (up) {
        n2 = "au";
        k = 0;
      } else if (dn) {
        n2 = "ad";
        k = 0;
      } else if (!this.gr) {
        k = 0;
        if (s === "k") {
          if (this.acT <= 0) this.ac = 0;
          k = this.ac % 3;
          this.ac++;
          this.acT = 0.7;
        }
        n2 = k ? "aa" + (k + 1) : "aa";
      } else {
        if (this.cT <= 0 || W.t - this.cT > 0.62) this.combo = 0;
        k = this.combo % r3.dmg.length;
        n2 = "a" + (k + 1);
        this.combo++;
      }
      const air = n2 === "aa" || n2 === "aa2", a3 = n2 === "aa3";
      const dur = (n2 === "au" ? s === "a" ? 0.6 : s === "h" ? 0.36 : 0.34 : a3 ? 0.46 : air ? s === "a" ? 0.52 : s === "h" ? 0.36 : 0.28 : r3.dur[k]) * sp, on5 = (a3 ? 0.16 : n2 === "au" || air ? s === "a" ? 0.2 : 0.06 : r3.on[k]) * sp, off2 = (a3 ? 0.3 : n2 === "au" || air ? s === "a" ? 0.32 : 0.15 : r3.off[k]) * sp;
      this.atk = { n: n2, k, sp, t: 0, dur, on: on5, off: off2, fin: a3 || n2[0] === "a" && !isNaN(+n2[1]) && k === r3.dmg.length - 1, done: 0, T: T5, g0: this.gr };
      this.st = "atk";
      this.anim(n2 + s, dur);
      if (n2 === "ad" && s !== "h") {
        this.atk.dive = 1;
        this.vy = Math.max(this.vy, 60);
        this.vx *= 0.4;
      }
      if (s !== "h") sfx(s === "a" ? "swingh" : "swing" + (Math.min(k, 2) + 1), 0.6);
      if (this.gr && s !== "h") {
        const reach = s === "a" ? 52 : 38, go = T5 ? clamp(T5._d - reach + 14, 0, 70) : I.x ? 16 : 6;
        this.vx = this.face * Math.min(340, Math.sqrt(2 * (s === "k" ? 1150 : 700) * go) + (fromDash ? 70 : 0)) * (n2 === "a3" ? 0.4 : 1);
      } else if (!this.gr && T5 && !a3) {
        this.vx = lerp(this.vx, (T5.x - this.face * 26 - this.x) * 5, 0.6);
        if (!T5.boss && !T5.gr) this.vy = clamp((T5.y - T5.h * 0.5 - (this.y - 24)) * 5, -150, 90);
        else this.vy = Math.min(this.vy, 20);
      }
    }
    /** 모아 베기 · 회피 뒤 되받아 베기. 회칼은 가르고 지나가고, 닻은 휘돌고, 작살은 꿰뚫는다 */
    iai(ct) {
      const s = RIG[this.rig].s, T5 = this.near(ct ? 200 : 150, 70);
      if (T5) this.face = sgn(T5.x - this.x) || this.face;
      else if (I.x) this.face = sgn(I.x);
      this.st = "iai";
      this.iT = 0;
      this.ict = ct;
      this.iN = 0;
      this.iC = 0;
      this.set = /* @__PURE__ */ new Set();
      this.chg = 0;
      this.chR = 0;
      this.atk = null;
      this.anim(ct && s === "k" ? "ctrk" : "iai" + s, s === "a" ? 0.56 : s === "h" ? 0.44 : 0.46);
      this.x0i = this.x;
      this.inv = Math.max(this.inv, s === "k" ? 0.3 : 0.12);
      sfx(s === "a" ? "swingh" : "dash", 0.8, 0.85);
      if (ct) {
        slow(0.45, 0.12);
        W.cam.z = 1.03;
      }
    }
    s_iai(dt) {
      const s = RIG[this.rig].s, a = this.iT += dt, q = this.ict ? 1.5 : 1;
      if (s === "k" && this.ict && !this.iC && a > 0.03) {
        this.iC = 1;
        fx("sl_ck", this.x, this.y - 24, { d: 0.26, s: 1.1, f: this.face < 0 ? 1 : 0, l: [0.4, 1, 0.9], m: EM, ox: this.x, oy: this.y });
      }
      if (s === "k") {
        const go = a > 0.07 && a < 0.2;
        this.vx = go ? this.face * 820 : damp(this.vx, 0, 16, dt);
        this.vy = 0;
        this.move(dt, { g: this.gr ? GD2 : 200 });
        if (go) {
          this.ghost(0.012);
          hit({ x: this.x - 26, y: this.y - 50, w: 52, h: 50, dmg: this.dmg(30 * q), pos: 26, kx: this.face * 60, ky: -210, tag: "iai", fin: 1, col: RIG.knife.col }, this.set);
        }
        if (!this.iN && a > 0.2) {
          this.iN = 1;
          const x = (this.x0i + this.x) / 2;
          fx("th_k", x, this.y - 26, { d: 0.28, s: 1.35, f: this.face < 0 ? 1 : 0, l: [0.4, 1, 0.9], m: EM });
          sfx("swing3", 0.8);
          if (this.set.size) {
            stop2(0.09);
            shake(0.4, this.face * 2, 0);
          }
          for (let i = 0; i < 6; i++) fx("dust", lerp(this.x0i, this.x, i / 5), this.y - 2, { d: 0.4, vx: -this.face * 20 });
        }
      } else if (s === "a") {
        this.vx = damp(this.vx, I.x * 130 + this.face * 40, 8, dt);
        this.move(dt);
        const n2 = Math.floor(a / 0.16);
        if (n2 !== this.iN && n2 <= 3) {
          this.iN = n2;
          hit({ x: this.x - 70, y: this.y - 58, w: 140, h: 58, dmg: this.dmg(24 * q), pos: 22, kx: (n2 === 3 ? 1 : 0.2) * 220 * this.face, ky: n2 === 3 ? -240 : -90, tag: "slam", fin: n2 === 3 ? 1 : 0, hv: 1, col: RIG.anchor.col });
          fx("sl_ca", this.x, this.y - 24, { d: 0.24, f: this.face < 0 ? 1 : 0, l: [1, 0.6, 0.25], m: EM, ox: this.x, oy: this.y });
          sfx("swingh", 0.6, 1.15);
          W.cam.sy += 1.5;
        }
      } else {
        this.vx = damp(this.vx, 0, 9, dt);
        this.move(dt);
        if (!this.iN && a > 0.04) {
          this.iN = 1;
          const an = this.aimA();
          for (const o of [an - 0.12, an, an + 0.12]) shot({ foe: 0, x: this.x + this.face * (an > 0.4 ? 6 : 20), y: this.y - 24, vx: this.face * Math.cos(o) * 760, vy: Math.sin(o) * 760, life: 0.6, r: 8, a: "misc", n: "bolt", rot: 1, s: 1.4, dmg: this.dmg(20 * q), pos: 13, pierce: 1, tag: "melee", fin: 1, kb: 240, col: RIG.harpoon.col });
          this.vx = -this.face * 230;
          sfx("shoot", 1, 0.7);
          sfx("thud", 0.8);
          shake(0.4, -this.face * 2, 0);
          vib(24);
        }
      }
      if (this.buf > 0 && this.gr && a > 0.24) {
        this.st = "free";
        this.jump();
        return;
      }
      if (a > (s === "a" ? 0.56 : 0.42)) {
        this.st = "free";
        this.cT = W.t;
        this.link = Math.max(this.link, 0.5);
      }
    }
    s_atk(dt) {
      const a = this.atk, r3 = RIG[this.rig], s = r3.s;
      a.t += dt;
      if (a.dive) {
        if (!a.done) {
          this.vx = damp(this.vx, I.x * 60, 4, dt);
          if (a.t > 0.1) this.vy = s === "a" ? 620 : 520;
          this.move(dt, { g: 500, max: 640 });
          this.ghost(0.03);
          if (this.hitA({ x: this.x - 13, y: this.y - 22, w: 26, h: 34, b: s === "a" ? 34 : 16, p: s === "a" ? 30 : 12, kx: 0, ky: 120, tag: "dive" })) {
            if (s === "k") {
              this.vy = -350;
              this.st = "free";
              this.dj = 1;
              this.anim("flip", 0.34);
              this.adash = Math.max(1, this.adash);
              return;
            }
          }
          if (this.gr) {
            a.done = 1;
            a.t = 0;
            this.anim("adl" + s, s === "a" ? 0.36 : 0.2);
            this.vx = 0;
            shake(s === "a" ? 0.6 : 0.25, 0, 1);
            if (s === "a") {
              sfx("slam", 0.9);
              shock(this.x - W.cx, this.y - W.cy, 0.45);
              vib(30);
              for (let i = 0; i < 8; i++) fx("dust", this.x + rnd(-34, 34), this.y - 2, { d: 0.4, vx: rnd(-80, 80), vy: -20 });
              hit({ x: this.x - 52, y: this.y - 26, w: 104, h: 28, dmg: this.dmg(26), pos: 26 * (has("lead") ? 1.5 : 1), kx: 0, ky: -170, tag: "slam", col: r3.col }, this.set);
            } else sfx("land", 0.6);
          }
        } else {
          if (a.t > (s === "a" ? 0.3 : 0.14)) {
            this.st = "free";
            return;
          }
        }
        if (this.y > W.lv.h * TS + 40) this.st = "free";
        return;
      }
      const active = a.t >= a.on && a.t < a.off;
      if (!a.fx && a.t >= (s === "h" ? a.on : (FXT[a.n + s] ?? a.on) * (a.sp || 1))) {
        a.fx = 1;
        this.slash(a);
      }
      if (!a.sl && a.t >= a.on) {
        a.sl = 1;
        if (this.gr && a.fin && s === "k") this.vx = this.face * 330;
        if (this.gr && s === "a") {
          this.vx = this.face * 90;
          sfx("thud", 0.7);
          W.cam.sy += 4;
          for (let i = 0; i < 4; i++) fx("dust", this.x + this.face * rnd(20, 50), this.y - 2, { d: 0.4, vx: rnd(-60, 60) });
        }
      }
      if (active && s !== "h") {
        const w = s === "a" ? 64 : 50;
        if (a.n === "au") this.hitA({ x: this.x - w * 0.7, y: this.y - 40 - w * 0.72, w: w * 1.4, h: a.g0 ? w * 1.5 : w * 1.05, kx: 18, ky: a.g0 ? -430 : -200, lau: a.g0 });
        else if (a.n === "aa3") this.hitA({ x: this.x - w * 0.8 + this.face * 14, y: this.y - 54, w: w * 1.6, h: 70, kx: 90, ky: 430, spk: 1 });
        else if (a.n === "a3" && s === "k") this.hitA({ x: this.x + (this.face > 0 ? -6 : -84), y: this.y - 36, w: 90, h: 24, kx: 190, ky: -60 });
        else this.hitA({ x: this.face > 0 ? this.x - 12 : this.x - w - 4, y: this.y - 46 - (s === "a" ? 14 : 0), w: w + 16, h: s === "a" ? 64 : 46, kx: s === "a" ? 210 : 70, ky: s === "a" ? -160 : -40 });
      }
      if (this.gr) {
        const f2 = (s === "k" ? 1150 : 700) * dt;
        if (I.x && a.t > a.off) {
          this.vx = damp(this.vx, I.x * RUN2 * 0.7, 9, dt);
        } else this.vx = Math.abs(this.vx) < f2 ? 0 : this.vx - sgn(this.vx) * f2;
        if (s === "h" && I.x) this.vx = I.x * RUN2 * 0.45;
      } else this.vx = damp(this.vx, I.x * RUN2 * 0.9, 5, dt);
      const hv = !this.gr && (a.hit || a.T) && a.t < 0.3;
      if (hv) this.vy = Math.min(this.vy, 30);
      this.move(dt, hv ? { g: 260 } : {});
      if (this.buf > 0 && (this.gr || this.coy > 0) && (a.hit || a.t > a.on)) {
        const f2 = a.n === "au" && a.hit;
        this.st = "free";
        this.jump(f2 ? 470 : JV);
        if (f2) this.adash = Math.max(1, this.adash);
        return;
      }
      if (a.n === "au" && a.g0 && a.hit && I.h.atk && a.t > a.off && this.gr) {
        this.st = "free";
        this.jump(455);
        this.ab = 0;
        return;
      }
      if (this.buf > 0 && !this.gr) {
        for (const q of [1, -1]) if (boxHit(this.x + q * (this.w + 5) - 1, this.y - 30, this.x + q * (this.w + 5) + 1, this.y - 8)) {
          this.wallJump(q);
          return;
        }
      }
      if (a.t > a.on && this.canDbl()) {
        this.dbl();
        return;
      }
      if (this.ab > 0 && a.t > a.dur * (s === "a" ? 0.68 : s === "h" ? 0.7 : 0.52)) {
        this.ab = 0;
        this.cT = W.t;
        this.attack();
        return;
      }
      if (a.t >= a.dur || a.t > a.dur * 0.72 && I.x && this.gr && s === "k") {
        this.st = "free";
        this.cT = W.t;
        this.ld = 0;
      }
    }
    slash(a) {
      const r3 = RIG[this.rig], s = r3.s, x = this.x, y = this.y - 26, f2 = this.face, l = s === "a" ? [1, 0.6, 0.25] : [0.3, 0.9, 0.8];
      if (s === "h") {
        this.shoot(a);
        return;
      }
      const o = { f: f2 < 0 ? 1 : 0, l, m: EM, ox: x, oy: this.y }, A2 = s === "a";
      if (a.n === "aa3") fx("sl_fk", x + f2 * 6, y - 4, { d: 0.26, s: 1.25, ...o });
      else if (a.n === "a3") fx("th_k", x + f2 * 8, this.y - 24, { d: 0.2, ...o });
      else if (a.n === "au") fx("sl_v" + s, x + f2 * 2, y - 4, { d: A2 ? 0.28 : 0.22, s: 1.06, ...o });
      else fx("sl_" + (a.n === "a2" || a.n === "aa2" ? "u" : "d") + s, x + f2 * (A2 ? 2 : 4), y, { d: A2 ? 0.28 : 0.22, s: 1.12, ...o });
      if (A2 && this.gr && a.n !== "au") shake(0.22, this.face * 0.4, 0.6);
    }
    aimA() {
      let b = null, bd = 280;
      for (const m2 of W.mobs) {
        if (m2.dead || m2.shut || m2.inv > 9) continue;
        const bx = m2.boss && m2.boxes ? m2.boxes().map((q) => [q.x + q.w / 2, q.y + q.h / 2])[0] : [m2.x, m2.y - m2.h / 2];
        if (!bx) continue;
        const dx = (bx[0] - this.x) * this.face, dy = bx[1] - (this.y - 24);
        if (dx < -6 || dx > 280 || Math.abs(dy) > 30 + dx * 0.5) continue;
        if (dx < bd) {
          bd = dx;
          b = [Math.max(dx, 14), dy];
        }
      }
      return b ? clamp(Math.atan2(b[1], b[0]), -0.6, 0.75) : 0;
    }
    shoot(a) {
      const n2 = a.n, ax = n2 === "au" ? 0 : n2 === "ad" ? 0 : this.face, ay = n2 === "au" ? -1 : n2 === "ad" ? 1 : 0;
      const an = ay ? 0 : this.aimA(), x = this.x + ax * (an > 0.4 ? 6 : 20), y = this.y - 25 + ay * (ay > 0 ? 14 : 20);
      shot({ foe: 0, x, y, vx: ax * 620 * Math.cos(an), vy: ay * 620 + (ay ? 0 : 620 * Math.sin(an)), life: 0.55, r: 6, a: "misc", n: "bolt", rot: 1, dmg: this.dmg(13) * (this.ink > 0 ? 2 : 1), pos: 7 * (has("lead") ? 1.5 : 1), pierce: 1, tag: "melee", kb: 60, col: RIG.harpoon.col, atk: 1 });
      this.ink = 0;
      sfx("shoot", 0.7);
      fx("hit", x + ax * 10, y + ay * 10, { d: 0.12, l: [0.7, 0.8, 1], lr: 60 });
      if (!ay && this.gr) this.vx = -this.face * 60;
      if (ay > 0) this.vy = Math.min(this.vy, -120);
      shake(0.1, -ax * 0.6, -ay * 0.6);
    }
    hitA(o) {
      const a = this.atk, r3 = RIG[this.rig];
      let b = o.b ?? (a.n === "au" ? r3.s === "a" ? 30 : 11 : a.n === "aa3" ? 20 : a.n[0] + a.n[1] === "aa" ? r3.s === "a" ? 28 : 11 : r3.dmg[a.k]), p = o.p ?? (r3.pos[a.k] || 10);
      if (a.fin && has("worm")) b *= 1.45;
      const v = Math.hypot(this.vx, this.vy);
      if (!this.gr && v > RUN2 + 60) b *= 1 + Math.min(0.6, (v - RUN2) / 500);
      if (this.ink > 0) b *= 2;
      if (has("lead")) p *= 1.5;
      const c = hit({ x: o.x, y: o.y, w: o.w, h: o.h, dmg: this.dmg(b), pos: p, kx: (o.kx || 0) * this.face, ky: o.ky || 0, tag: o.tag || "melee", fin: a.fin, hv: r3.s === "a", lau: o.lau, spk: o.spk, col: r3.col }, this.set);
      if (c && (a.fin || o.lau)) this.link = 0.75;
      if (c) {
        if (!a.hit && this.gr && r3.s !== "h" && !o.tag) this.vx *= a.fin ? 0.35 : 0.15;
        a.hit = 1;
        if (this.ink > 0) this.ink = 0;
      }
      return c;
    }
    /** 맞혔을 때 되돌아오는 것들 */
    onHit(m2, h3, d, crit) {
      if (h3.tag === "melee" || h3.tag === "dive" || h3.tag === "slam" || h3.tag === "iai") {
        this.en = Math.min(this.enM, this.en + (this.rig === "anchor" ? 9 : this.rig === "harpoon" ? 3.4 : 4.6) * (1 + this.rank * 0.08));
        if (!this.gr && h3.tag === "melee" && this.vy > -40) this.vy = Math.min(this.vy, -30);
      }
      if (crit && has("goggle")) this.en = Math.min(this.enM, this.en + 7);
      this.rk = Math.min(119, this.rk + (h3.hv ? 7 : h3.tag === "shot" ? 2 : 4));
      this.rT = 2.6;
    }
    onKill(m2) {
      W.stat.kill++;
      if (has("salt")) this.heal(3);
      this.rk = Math.min(119, this.rk + 8);
      this.rT = 3;
    }
    heal(v) {
      const o = this.hp;
      this.hp = Math.min(this.hpM, this.hp + v);
      if (this.hp > o) num(this.x, this.y - 46, "+" + Math.round(this.hp - o), 3);
    }
    // ── 낚싯줄 ──
    reach() {
      return 312 * (has("line") ? 1.25 : 1);
    }
    /** 보이는 선: 머리·가슴·발치 세 곳에서 재고, 고리가 천장에 붙어 있어도 봐준다 */
    see(x, y) {
      for (const oy of [-30, -46, -12]) for (const [tx, ty] of [[0, -2], [0, 10], [-9, 5], [9, 5]]) if (los(this.x, this.y + oy, x + tx, y + ty)) return true;
      return los(this.x + this.face * 14, this.y - 34, x, y + 4) || los(this.x - this.face * 10, this.y - 34, x, y + 4);
    }
    /** 무엇에 먼저 걸리나. 판단은 line.js에 있다.
     *  1) 떨어질 자리이거나 고리를 타고 건너는 중: 고리 → (곧 닿을 고리를 기다림) → 적은 디딤으로만
     *  2) 땅: 스틱 쪽에서 가까운 적 → 종 → 고리 → 벽 (곁에 적이 없으면 고리 먼저, 허공에 떠 있는 적은 고리 뒤)
     *  3) 떨어져도 되는 공중: 스틱 쪽에서 고리 → 종 → 적 → 벽
     *  4) 앞에 아무것도 없으면 등 뒤의 적이라도 건다
     *  5) 적끼리: 지금 치려는 놈 → 나는 놈 → 가까운 놈
     *  설정의 '줄 우선순위'로 고리나 적을 늘 먼저로 바꿀 수 있다 */
    pickT() {
      const ox = this.x, oy = this.y - 30, R2 = this.reach(), ux = I.x, uy = I.y, aim = !!(ux || uy), old = this.tgt || (W.t - (this.tgK || -9) < 0.14 ? this.tgO : null), air = !this.gr, md = S.o.hk || 0;
      const ang = Math.atan2(uy || (ux ? -0.45 : -0.8), ux || (uy ? 0 : this.face * 0.7));
      const sn = this.sn = sense(this);
      if (sn.trv && md !== 2) {
        const q = ringFor(this, sn, ux, uy, R2, old);
        if (q) {
          const t = { x: q.e.x, y: q.e.y, e: q.e };
          if (q.soon) t.soon = 1;
          else {
            this.tgO = t;
            this.tgK = W.t;
          }
          return t;
        }
      }
      let near2 = 0;
      for (const m2 of W.mobs) if (!m2.dead && m2.st !== "wait" && !m2.shut && Math.abs(m2.x - ox) < 190 && Math.abs(m2.y - this.y) < 120) {
        near2 = 1;
        break;
      }
      const T5 = md === 1 ? { e: 0, ring: 1, m: 2 } : md === 2 ? { m: 0, ring: 1, e: 2 } : !air && near2 ? { m: 0, ring: 1, e: 2 } : { e: 0, ring: 1, m: 2 };
      let b = null, bk = 1e9;
      const add2 = (x, y, o, bias, k) => {
        const d = dist(ox, oy, x, y);
        if (d > R2 || d < 10) return;
        const a = Math.abs((Math.atan2(y - oy, x - ox) - ang + Math.PI * 3) % TAU - Math.PI);
        if (a > (k === "m" ? aim ? 1.35 : 3.2 : aim ? 2.05 : 2.4)) return;
        const cone = aim ? a < 0.5 ? 0 : a < 0.95 ? 1 : 2 : k === "m" && a > 1.75 ? 2 : 0;
        let s = cone * 1e5 + T5[k] * 1e4 + d * 0.55 + a * 55 + bias;
        if (old && (o.e ? old.e === o.e : old.m && old.m === o.m)) s -= 32;
        if (s >= bk || !this.see(x, y)) return;
        bk = s;
        b = { x, y, ...o };
      };
      for (const e of W.ents) if (e.t === "an" || e.t === "man") {
        if (sn.trv && md !== 2) continue;
        const last2 = e === this.lastA && W.t - (this.lastT || 0) < 0.9;
        add2(e.x, e.y, { e }, (last2 ? 24e3 : 0) + (e.y > this.y - 8 ? 90 : 0) + (air && this.vx && sgn(e.x - ox) !== sgn(this.vx) ? 50 : 0), "e");
      } else if (e.isBell && !e.done && !(e.r > 0)) add2(e.x, e.y, { e, ring: 1 }, 0, "ring");
      if (this.plc <= 0) {
        for (const m2 of W.mobs) if (!m2.dead && !m2.out && m2.hookable !== false && !(m2.lkT > W.t) && (ux === 0 || sgn(m2.x - ox) === ux || Math.abs(m2.x - ox) < 24)) add2(m2.hx ? m2.hx() : m2.x, m2.hy ? m2.hy() : m2.y - m2.h * 0.5, { m: m2 }, (m2.tH != null && m2.tH < 0.6 ? -70 : 0) + (m2.fly ? -45 : 0) + (md !== 2 && !air && !(W.arena || W.B) && adrift(m2, this) ? 3e4 : 0), "m");
      }
      if (b) {
        this.tgO = b;
        this.tgK = W.t;
      }
      if (!b) {
        const f2 = ux || this.face, as = uy < 0 && !ux ? [-Math.PI / 2] : [Math.atan2(-1, f2 * 0.8), Math.atan2(-1, f2 * 0.45), Math.atan2(-1, f2 * 1.35), Math.atan2(-0.3, f2)];
        for (const a of as) {
          const r3 = ray2(ox, oy, Math.cos(a), Math.sin(a), Math.min(R2, 236));
          if (r3 && r3.d > 26 && r3.y > -10) {
            b = { ...r3 };
            break;
          }
        }
      }
      return b;
    }
    hook() {
      if (W.B && W.B.can && !W.B.dying && this.st !== "hurt" && dist(this.x, this.y, W.B.x, W.B.y) < this.reach() * 1.5) {
        W.cb.tug();
        return true;
      }
      if (this.st === "hurt" || this.st === "throw" || this.st === "zip") return false;
      if (this.st === "swing") {
        if (this.hP < 0.12) return true;
        this.release(1);
        return true;
      }
      const t = this.pickT(), ring2 = t && t.e;
      if (this.parCd <= 0 && !((ring2 || this.sn && this.sn.void) && !this.gr) && W.threat && W.threat(this)) {
        this.unhook();
        this.st = "par";
        this.par = diff().par * (has("glow") ? 1.45 : 1);
        this.parCd = 0.34;
        this.anim("set", 0.34);
        this.vx *= 0.3;
        sfx("reel", 0.4, 1.4);
        return true;
      }
      if (t && !t.soon && (ring2 || t.m || this.gr || t.sol)) {
        this.cast(t);
        return true;
      }
      if (!this.gr) {
        this.seek = this.sn && this.sn.trv ? 0.6 : 0.42;
        this.atk = null;
        this.anim("throwa", 0.24);
        sfx("cast", 0.5, 1.1);
        const a = Math.atan2(I.y || -0.7, I.x || this.face * 0.7);
        this.rem = { x: this.x + Math.cos(a) * 130, y: this.y - 30 + Math.sin(a) * 130, t: 0.14 };
        return true;
      }
      this.st = "par";
      this.par = diff().par * (has("glow") ? 1.45 : 1);
      this.parCd = 0.42;
      this.anim("set", 0.32);
      sfx("cast", 0.35, 0.8);
      return true;
    }
    cast(t) {
      this.dropM();
      this.seek = 0;
      this.atk = null;
      this.st = "throw";
      this.hT = 0;
      this.hk = { ...t, px: this.x, py: this.y - 30, sag: 1 };
      if (Math.abs(t.x - this.x) > 6) this.face = sgn(t.x - this.x);
      this.hd = dist(this.x, this.y - 30, t.x, t.y);
      this.anim(this.gr ? "throw" : "throwa", 0.18);
      sfx("cast", 0.6);
    }
    /** 끌던 적을 놓는다. 어떤 이유로 끌기가 끊겨도 적이 멈춘 채 남지 않게 한곳에서 처리한다 */
    dropM() {
      const m2 = this.pl;
      this.pl = null;
      if (m2 && m2.pull) {
        m2.pull = null;
        if (!m2.dead && m2.stun) m2.stun(0.3);
      }
    }
    /** 드럼통에서 쏘아져 나감: 몸을 쭉 펴고 멀리. 아무 단추나 누르면 그 자리에서 풀려난다 */
    shoot_(vx2, vy2) {
      this.st = "bfly";
      this.iT = 0;
      this.vx = vx2;
      this.vy = vy2;
      this.gr = false;
      this.buf = this.ab = this.hb = 0;
      this.adash = 2;
      this.dj = 1;
      this.inv = Math.max(this.inv, 0.35);
      if (Math.abs(vx2) > 20) this.face = sgn(vx2);
      this.an = "";
      this.anim("bfly", 0.5, 1);
      this.kick = 0;
    }
    s_bfly(dt) {
      this.iT += dt;
      this.vy += FLY.g * dt;
      const a = moveX(this, this.vx * dt), b = moveY(this, this.vy * dt);
      this.gr = false;
      this.ghost(0.03);
      if (Math.random() < dt * 40) part(this.x - this.vx * 0.03 + rnd(-6, 6), this.y - 22 + rnd(-8, 8), -this.vx * 0.1, -this.vy * 0.1, 0.4, hex("#fff4dc"), 3, 0, rnd(1, 3));
      if (this.y < 34) {
        this.y = 34;
        this.vy = Math.max(0, this.vy);
      }
      if (b > 0) {
        this.gr = true;
        this.st = "free";
        this.land && this.land(this.vy);
        this.vy = 0;
        return;
      }
      if (a || b < 0) {
        this.vx *= a ? -0.2 : 1;
        this.vy = b < 0 ? 40 : this.vy;
        this.st = "free";
        this.an = "";
        this.anim("flip", 0.4);
        sfx("thud", 0.5);
        return;
      }
      if (this.iT > 0.12 && (this.buf > 0 || this.ab > 0 || this.hb > 0 || this.db > 0 || I.p.dash || I.p.jump || I.p.atk || I.p.hook) || this.iT > 1.5 && I.x && sgn(I.x) !== sgn(this.vx)) {
        this.st = "free";
        this.wjT = 0.1;
        this.an = "";
        this.anim("flip", 0.4);
      }
    }
    s_valv(dt) {
      this.iT += dt;
      this.vx = damp(this.vx, 0, 14, dt);
      this.move(dt);
      if (this.iT > 0.44 || this.iT > 0.1 && (this.buf > 0 || I.p.dash)) this.st = "free";
    }
    s_cat(dt) {
      this.iT += dt;
      this.vx = damp(this.vx, 0, 6, dt);
      this.move(dt);
      if (this.iT > 1.1 || this.iT > 0.35 && (this.buf > 0 || this.ab > 0 || I.x || I.p.dash)) this.st = "free";
    }
    s_par(dt) {
      this.vx = damp(this.vx, 0, 10, dt);
      this.move(dt);
      if (this.at > 0.3 || this.par <= 0 && this.at > 0.2 && (this.ab > 0 || I.x)) {
        this.st = "free";
      }
    }
    s_throw(dt) {
      const h3 = this.hk;
      this.hT += dt * 2500;
      if (h3.m) {
        if (h3.m.dead) {
          this.unhook();
          return;
        }
        h3.x = h3.m.hx ? h3.m.hx() : h3.m.x;
        h3.y = h3.m.hy ? h3.m.hy() : h3.m.y - h3.m.h * 0.5;
      }
      if (h3.e) {
        h3.x = h3.e.x;
        h3.y = h3.e.y;
      }
      this.vx = damp(this.vx, I.x * RUN2, 6, dt);
      this.move(dt, { g: this.gr ? GD2 : 700 });
      const d = dist(this.x, this.y - 30, h3.x, h3.y), k = Math.min(1, this.hT / Math.max(d, 1));
      h3.px = lerp(this.x, h3.x, k);
      h3.py = lerp(this.y - 30, h3.y, k);
      if (k >= 1) {
        sfx("latch", 0.7);
        fx("hit", h3.x, h3.y, { d: 0.13, l: [0.5, 0.9, 0.9], lr: 50 });
        h3.sag = 0;
        if (h3.m) this.grabM(h3.m);
        else if (h3.ring) {
          const e = h3.e;
          this.unhook();
          this.st = "free";
          this.hb = 0;
          e.hit({ tag: "line" });
        } else if (h3.wall && h3.sol) {
          this.st = "zip";
          this.zT = 0;
          this.anim("zip", 0.2);
        } else this.startSwing();
      }
    }
    startSwing() {
      const h3 = this.hk;
      this.st = "swing";
      this.lastA = h3.e;
      this.rid = 1;
      const wg = this.gr;
      this.len = Math.max(40, dist(this.x, this.y - 36, h3.x, h3.y) * 0.94);
      const g2 = ground(h3.x, h3.y + 4, 500);
      if (g2 !== null && h3.y + this.len + 36 > g2 - 10) this.len = Math.max(38, Math.min(this.len, g2 - 10 - 36 - h3.y));
      this.swB = 0;
      this.hP = 0;
      this.dj = 1;
      this.len0 = Math.min(this.len, 178);
      this.gr = false;
      this.adash = has("boot") ? 3 : 2;
      if (Math.abs(this.vx) < 150) this.vx = lerp(this.vx, this.face * 230, 0.8);
      if (this.vy < 0) this.vy *= 0.6;
      if (wg) {
        this.vy = -235;
        this.y -= 1;
        sfx("reel", 0.5, 1.2);
        for (let i = 0; i < 3; i++) fx("dust", this.x + rnd(-8, 8), this.y - 1, { d: 0.3, vx: -this.face * rnd(10, 40) });
      }
    }
    s_swing(dt) {
      const h3 = this.hk;
      this.hP += dt;
      if (h3.e) {
        h3.x = h3.e.x;
        h3.y = h3.e.y;
        h3.px = h3.x;
        h3.py = h3.y;
      }
      if (this.buf > 0) {
        this.release(1);
        return;
      }
      if (this.len > this.len0 && !I.y) this.len = Math.max(this.len0, this.len - 420 * dt);
      this.vy += 960 * dt;
      const cx = h3.x, cy = h3.y;
      let dx = this.x - cx, dy = this.y - 36 - cy, d = Math.hypot(dx, dy) || 1;
      const tx = -dy / d, ty = dx / d;
      const vt = this.vx * tx + this.vy * ty;
      if (I.x) this.vx += I.x * 430 * dt * (dy > 0 ? 1 : 0.2);
      if (I.y < 0) this.len = Math.max(36, this.len - 90 * dt);
      else if (I.y > 0) this.len = Math.min(this.reach(), this.len + 110 * dt);
      this.vx *= 1 - 0.12 * dt;
      this.vy *= 1 - 0.12 * dt;
      const sp = Math.hypot(this.vx, this.vy);
      if (sp > 560) {
        this.vx *= 560 / sp;
        this.vy *= 560 / sp;
      }
      const ox = this.x, oy = this.y;
      const hx = moveX(this, this.vx * dt, 5), hy = moveY(this, this.vy * dt);
      if (hx) this.vx *= -0.35;
      if (hy > 0) {
        if (this.hP < 0.5 && h3.y < this.y - 52) {
          this.vy = -90;
          this.len = Math.max(this.len0 * 0.86, this.len - 9);
        } else {
          this.st = "free";
          this.unhook();
          this.gr = true;
          this.vy = 0;
          this.land(120);
          return;
        }
      }
      if (hy < 0) this.vy = 30;
      dx = this.x - cx;
      dy = this.y - 36 - cy;
      d = Math.hypot(dx, dy) || 1;
      if (d > this.len) {
        const nx = dx / d, ny = dy / d, p = Math.min(d - this.len, Math.min((d - this.len) * 18 * dt + 60 * dt, (420 + 1500 * this.hP) * dt) + Math.max(0, this.vx * nx + this.vy * ny) * dt);
        moveX(this, -nx * p);
        moveY(this, -ny * p);
        const vr2 = this.vx * nx + this.vy * ny;
        if (vr2 > 0) {
          this.vx -= vr2 * nx;
          this.vy -= vr2 * ny;
        }
      }
      if (Math.abs(this.vx) > 40) this.face = sgn(this.vx);
      if (sp > 330) this.ghost(0.045);
      this.an = "swing";
      this.al = 1;
      this.ad = 99;
      const a = Math.atan2(cx - this.x, Math.max(1, this.y - 36 - cy)) * 57.3 * this.face;
      this.swF = clamp(Math.round((-a + 52) / 104 * (nf("hero", "swing") - 1)), 0, nf("hero", "swing") - 1);
      this.at = (this.swF + 0.5) / nf("hero", "swing") * 99;
      if (this.ab > 0) {
        this.release(0);
        this.ab = 0.1;
      }
      if (sp > 300) this.kickHit();
    }
    release(b) {
      this.lastT = W.t;
      if (this.st !== "swing" && this.st !== "zip") {
        this.unhook();
        return;
      }
      this.unhook();
      this.st = "free";
      this.buf = 0;
      if (b) {
        const s = Math.hypot(this.vx, this.vy);
        this.vx *= 1.1;
        this.vy = this.vy * 1.08 - 120;
        if (this.vy > -150 && s > 120) this.vy = -190;
        if (I.x && Math.abs(this.vx) < 200) this.vx = I.x * 220;
        this.anim("flip", 0.42);
        sfx("fling", 0.6);
        this.kick = 0.6;
        this.wjT = 0.05;
      }
    }
    unhook() {
      this.dropM();
      if (this.hk) {
        this.rem = { x: this.hk.px, y: this.hk.py, t: 0.14 };
      }
      this.hk = null;
    }
    s_zip(dt) {
      const h3 = this.hk;
      this.zT += dt;
      if (h3.m) {
        h3.x = h3.m.hx ? h3.m.hx() : h3.m.x;
        h3.y = h3.m.hy ? h3.m.hy() : h3.m.y - h3.m.h * 0.5;
      }
      h3.px = h3.x;
      h3.py = h3.y;
      const dx = h3.x - this.x, dy = h3.y - (this.y - 24), d = Math.hypot(dx, dy) || 1;
      const v = Math.min(760, 360 + this.zT * 2600);
      this.vx = dx / d * v;
      this.vy = dy / d * v;
      this.inv = Math.max(this.inv, 0.06);
      this.gr = false;
      const a = moveX(this, this.vx * dt, 8), b = moveY(this, this.vy * dt, 1);
      this.ghost(0.02);
      if (h3.m) {
        if (d < (h3.m.w || 12) + 20 || a || this.zT > 0.55) {
          this.kickM(h3.m);
          return;
        }
      } else if (d < 20 || a || b || this.zT > 0.5) {
        this.unhook();
        if (a) {
          this.st = "wall";
          this.wall = a;
          this.face = a;
          this.wT = 0;
          this.vy = 0;
        } else {
          this.st = "free";
          this.vx *= 0.5;
          this.vy = -160;
        }
      }
    }
    kickM(m2) {
      this.unhook();
      const f2 = sgn(m2.x - this.x);
      this.st = "free";
      if (this.stp) {
        const g2 = I.x || f2;
        this.stp = 0;
        this.face = g2;
        this.vx = g2 * 250;
        this.vy = -430;
        this.adash = has("boot") ? 3 : 2;
        this.lastA = null;
        fx("ring", this.x, this.y - 6, { d: 0.3 });
      } else {
        this.vx = -f2 * 120;
        this.vy = -320;
        this.adash = Math.max(1, this.adash);
      }
      this.dj = 1;
      this.an = "";
      this.anim("kick", 0.5);
      this.wjT = 0.12;
      hit({ x: m2.x - m2.w - 30, y: m2.y - m2.h - 20, w: m2.w * 2 + 60, h: m2.h + 40, dmg: this.dmg(18 * (has("line") ? 2 : 1)), pos: 20 * (has("lead") ? 1.5 : 1), kx: f2 * 160, ky: -90, tag: "kick", fin: 1, only: m2, col: RIG[this.rig].col }, new Set(W.mobs.filter((q) => q !== m2)));
      sfx("kick", 0.9);
      shake(0.35, f2, 0);
    }
    kickHit() {
      if (!(this.kick > 0 || this.st === "swing")) return;
      this.kick -= 1 / 120;
      const v = Math.hypot(this.vx, this.vy);
      if (v < 250) return;
      this.kSet ?? (this.kSet = /* @__PURE__ */ new Map());
      for (const m2 of W.mobs) {
        if (m2.dead || m2.boss) continue;
        if (W.t - (this.kSet.get(m2) || -9) < 0.6) continue;
        if (ov({ x: this.x - 14, y: this.y - 42, w: 28, h: 42 }, { x: m2.x - m2.w, y: m2.y - m2.h, w: m2.w * 2, h: m2.h })) {
          this.kSet.set(m2, W.t);
          const s = new Set(W.mobs.filter((q) => q !== m2));
          hit({ x: this.x - 18, y: this.y - 46, w: 36, h: 50, dmg: this.dmg(16 * (has("line") ? 2 : 1)), pos: 16, kx: sgn(this.vx) * 260, ky: -160, tag: "kick", fin: 1, col: RIG[this.rig].col }, s);
          sfx("kick", 0.8);
          shake(0.28, sgn(this.vx), 0);
          this.inv = Math.max(this.inv, 0.12);
        }
      }
    }
    grabM(m2) {
      const stp = this.stp = !this.gr && sense(this).drop;
      if (m2.onHook && m2.onHook(this) === false && !stp) {
        this.unhook();
        this.st = "free";
        return;
      }
      this.plc = stp ? 0.3 : 1.4;
      m2.lkT = W.t + 1.4;
      if (m2.boss || m2.heavy || stp) {
        this.st = "zip";
        this.zT = 0;
        this.anim("zip", 0.2);
        return;
      }
      m2.stun(0.75);
      m2.pull = { t: 0, x0: m2.x, y0: m2.y, by: this };
      this.st = "pull";
      this.anim("set", 0.3);
      sfx("reel", 0.6);
      this.pl = m2;
      hit({ x: m2.x - 4, y: m2.y - m2.h, w: 8, h: m2.h, dmg: this.dmg(5), pos: 6, kx: 0, ky: 0, tag: "line", col: HC }, new Set(W.mobs.filter((q) => q !== m2)));
    }
    s_pull(dt) {
      const m2 = this.pl;
      this.vx = damp(this.vx, 0, 9, dt);
      this.move(dt, this.gr ? {} : { g: 260 });
      if (!m2 || m2.dead || !m2.pull) {
        this.unhook();
        this.st = "free";
        return;
      }
      const p = m2.pull;
      p.t += dt / 0.2;
      const k = Math.min(1, p.t), e = 1 - (1 - k) * (1 - k), tx = this.x + this.face * 26, ty = this.y - (m2.fly ? 18 : 0);
      const nx = lerp(p.x0, tx, e), ny = lerp(p.y0, ty, e) - Math.sin(e * Math.PI) * 22;
      if (!boxHit(nx - m2.w * 0.6, ny - m2.h * 0.8, nx + m2.w * 0.6, ny - 2)) {
        m2.x = nx;
        m2.y = ny;
      }
      m2.vx = m2.vy = 0;
      this.hk.px = m2.x;
      this.hk.py = m2.y - m2.h * 0.5;
      if (k >= 1) {
        m2.pull = null;
        m2.stun(0.7);
        const bk = I.x && sgn(I.x) !== this.face;
        this.pl = null;
        this.unhook();
        this.st = "free";
        if (bk) {
          this.face = -this.face;
          {
            const X6 = this.x + this.face * 18;
            if (!boxHit(X6 - m2.w * 0.6, m2.y - m2.h * 0.72, X6 + m2.w * 0.6, m2.y - 3)) m2.x = X6;
          }
          m2.thr = 0.7;
          m2.stun(0.9);
          m2.vx = this.face * 430;
          m2.vy = -190;
          this.anim("throw", 0.24);
          sfx("fling", 0.8);
          sfx("thud", 0.6);
          W.cam.sx += this.face * 3;
          vib(16);
        } else if (this.ab > 0) {
          this.ab = 0;
          this.attack();
        }
      } else if (this.ab > 0 && k > 0.6) {
        m2.pull = null;
        this.unhook();
        this.st = "free";
        this.ab = 0;
        this.attack();
      }
    }
    // ── 맞음 / 챔질 / 완벽 회피 ──
    dodged() {
      this.pd = W.t;
      slow(0.28, 0.3);
      this.en = Math.min(this.enM, this.en + 10);
      sfx("perfect", 0.7);
      fx("ring", this.x, this.y - 22, { d: 0.35 });
      num(this.x, this.y - 52, "\uD68C\uD53C", 3);
      this.rk = Math.min(119, this.rk + 12);
      this.rT = 3;
      this.ctr = 1.25;
      this.link = 1.1;
      W.stat.dodge = (W.stat.dodge || 0) + 1;
      W.cb.dodge && W.cb.dodge();
    }
    /** 늦은 회피: 맞은 직후 0.1초 안에 대시하면 피한 것으로 쳐 준다 */
    lateOk() {
      const l = this.lh;
      return !!l && !this.dead && W.t - l.t < 0.1 && W.t - (this.lt || -9) > 1;
    }
    late() {
      const l = this.lh;
      this.lh = null;
      this.lt = W.t;
      this.hp = Math.min(this.hpM, this.hp + l.d);
      W.hurt = 0;
      W.ca = 0;
      this.st = "free";
      this.hrt = 0;
      this.vx = this.vy = 0;
      this.dodged();
    }
    hurt(o) {
      if (this.dead || this.st === "cut" || this.st === "tug" || W.over) return false;
      if (this.dOk > 0 && this.st !== "hurt" && !o.force) {
        if (!this.pd || W.t - this.pd > 0.8) this.dodged();
        return false;
      }
      if (this.inv > 0) return false;
      if (this.par > 0 && o.parry !== 0 && o.parry !== false && !o.force) {
        this.parry(o);
        return false;
      }
      if (this.shield > 0 && !o.force) {
        this.shield--;
        this.inv = 0.4;
        sfx("shield", 0.8);
        fx("ring", this.x, this.y - 22, { d: 0.3 });
        if (o.src && o.src.hurt) o.src.hurt({ dmg: this.dmg(16), pos: 10, kx: 0, ky: 0, tag: "zap", col: HC }, o.src.x, o.src.y - o.src.h / 2);
        return false;
      }
      const d = Math.max(1, Math.round(o.dmg * diff().in * (has("barn") ? 0.75 : 1)));
      this.hp -= d;
      this.lh = o.force ? null : { t: W.t, d };
      num(this.x, this.y - 44, d, 2);
      W.hurt = 0.75;
      W.ca = 2.4;
      stop2(0.09);
      shake(0.55, sgn(this.x - (o.x ?? this.x - this.face)), 0.3);
      sfx("hurt", 0.9);
      vib(45);
      burst(this.x, this.y - 24, 12, 190, ["#ff5a4c", "#ffffff", "#a01830"].map((x) => hex(x)), { k: 3, life: 0.35 });
      this.rk *= 0.5;
      W.stat.hit = (W.stat.hit || 0) + 1;
      if (this.st === "pull" && this.pl) this.pl.pull = null;
      const keep2 = !o.force && this.hp > 0 && this.hk && !this.gr && (this.st === "swing" || (this.st === "throw" || this.st === "zip") && (this.hk.e || this.stp));
      if (!keep2) this.unhook();
      this.atk = null;
      if (has("urchin")) {
        hit({ x: this.x - 54, y: this.y - 70, w: 108, h: 90, dmg: this.dmg(24), pos: 18, kx: 0, ky: -120, tag: "burst", col: HC });
        fx("boom", this.x, this.y - 22, { d: 0.35, s: 1.2, l: [1, 0.5, 0.3] });
      }
      if (this.hp <= 0) {
        this.hp = 0;
        this.die();
        return true;
      }
      this.inv = 0.95;
      if (keep2) {
        this.vx += sgn(this.x - (o.x ?? this.x - this.face)) * 70;
      } else if (!o.force) {
        this.st = "hurt";
        this.hrt = 0.24;
        this.vx = sgn(this.x - (o.x ?? this.x - this.face) || 1) * (o.kb ?? 200);
        this.vy = -170;
        this.gr = false;
        this.face = -sgn(this.vx || 1);
        this.anim("hurt", 0.28);
      }
      return true;
    }
    s_hurt(dt) {
      this.hrt -= dt;
      this.move(dt);
      this.vx = damp(this.vx, 0, 2, dt);
      if (this.hrt <= 0 && (this.gr || this.hrt < -0.1)) {
        this.st = "free";
      }
    }
    parry(o) {
      this.link = 1.1;
      this.par = 0;
      this.parCd = 0;
      this.inv = Math.max(this.inv, 0.35);
      W.stat.par = (W.stat.par || 0) + 1;
      const s = o.src, f2 = s ? sgn(s.x - this.x) : this.face;
      this.face = f2;
      this.st = "par";
      this.anim("parry", 0.46);
      this.at = 0.03;
      const x = this.x + f2 * 18, y = this.y - 28;
      fx("parry", x, y, { d: 0.3, l: [1, 0.8, 0.35], lr: 150, m: EM });
      shock(x - W.cx, y - W.cy, 0.5);
      W.flash = 0.35;
      W.ca = 2;
      stop2(0.12);
      slow(0.35, 0.24);
      shake(0.5, f2, 0);
      sfx("parry", 1);
      vib(35);
      burst(x, y, 18, 320, ["#fff0a0", "#ffffff", "#ffb83c"].map((q) => hex(q)), { k: 3, life: 0.4 });
      this.en = Math.min(this.enM, this.en + 20);
      this.rk = Math.min(119, this.rk + 20);
      this.rT = 3.5;
      if (o.proj) {
        const q = o.proj;
        q.foe = 0;
        q.vx *= -1.5;
        q.vy *= -1.5;
        q.dmg = this.dmg(24);
        q.pos = 16;
        q.set = null;
        q.home = 0;
        q.t = 0;
        q.up = null;
        q.pierce = 0;
      }
      if (s && s.parried) s.parried(this);
      if (has("bone")) for (let i = 0; i < 8; i++) {
        const a = i / 8 * TAU;
        shot({ foe: 0, x: this.x, y: this.y - 24, vx: Math.cos(a) * 330, vy: Math.sin(a) * 330, life: 0.7, r: 5, a: "misc", n: "barb", rot: 1, dmg: this.dmg(10), pos: 5, s: 0.8 });
      }
      W.cb.parry && W.cb.parry();
    }
    // ── 기술 ──
    skill(i) {
      const nd = i === 0 && W.need && S.v.skO.includes(W.need), k = nd ? W.need : S.v.sk[i];
      if (!k || this.st === "hurt" || this.st === "tug" || this.role) return;
      const s = SK[k], lk = this.link > 0, c = nd ? 0 : Math.round(s.c * (lk ? 0.5 : 1));
      if (this.en < c || this.cd[i] > 0) {
        sfx("no", 0.4);
        this.noE = 0.3;
        return;
      }
      this.en -= c;
      this.cd[i] = 0.35;
      this.unhook();
      this.atk = null;
      if (k !== "marlin") {
        this.st = "cast";
        this.anim({ whale: "casd", mack: "casd", puffer: "casu", eel: "casu", jelly: "caso" }[k] || "cast", 0.4);
      }
      const T5 = this.near(150, 90);
      if (I.x) this.face = sgn(I.x);
      else if (T5) this.face = sgn(T5.x - this.x) || this.face;
      if (nd && W.needE) this.face = sgn(W.needE.x - this.x) || this.face;
      sfx("skill", 0.7);
      fx("ring", this.x, this.y - 22, { d: 0.3 });
      if (lk) {
        this.link = 0;
        num(this.x, this.y - 58, "\uC5F0\uACC4", 1);
        sfx("perfect", 0.45, 1.3);
        W.cam.z = 1.03;
        stop2(0.05);
        vib(18);
      }
      this.go(k, lk ? 1.55 : 1);
      if (has("dbl")) W.cb.later(0.45, () => !this.dead && this.go(k, 0.45));
    }
    s_cast(dt) {
      this.vx = damp(this.vx, 0, 8, dt);
      this.move(dt, { g: 320 });
      if (this.at > 0.3) this.st = "free";
    }
    go(k, m2) {
      const f2 = this.face, x = this.x, y = this.y - 26;
      if (k === "mack") {
        for (let i = 0; i < 8; i++) W.cb.later(i * 0.045, () => {
          const bl = W.ents.filter((q) => q.isBell && !(q.r > 0) && dist(q.x, q.y, x, y) < 460);
          if (bl.length) {
            const b = bl[i % bl.length], a2 = Math.atan2(b.y - y, b.x - x) + rnd(-0.7, 0.7);
            shot({ foe: 0, x: this.x, y: this.y - 28, vx: Math.cos(a2) * 340, vy: Math.sin(a2) * 340, life: 2.4, r: 8, a: "misc", n: "mack", rot: 1, home: 11, tg: { get x() {
              return b.x;
            }, get y() {
              return b.y + 8;
            }, h: 16, get dead() {
              return b.r > 0 && i >= bl.length;
            } }, dmg: 1, pos: 0, trail: hex("#9adcf0"), ghost: 1, sk: "mack" });
            sfx("fish", 0.35);
            return;
          }
          const t = W.mobs.filter((q) => !q.dead && dist(q.x, q.y, x, y) < 420).sort((a2, b) => dist(a2.x, a2.y, x, y) - dist(b.x, b.y, x, y));
          const a = (f2 > 0 ? 0 : Math.PI) + rnd(-1.1, 1.1) - f2 * 0.5;
          shot({ foe: 0, x: this.x, y: this.y - 28, vx: Math.cos(a) * 300, vy: Math.sin(a) * 300, life: 1.6, r: 7, a: "misc", n: "mack", rot: 1, home: 9, tg: t[i % Math.max(1, Math.min(3, t.length))], dmg: this.dmg(13 * m2), pos: 6, trail: hex("#9adcf0"), ghost: 1, sk: "mack" });
          sfx("fish", 0.35);
        });
      } else if (k === "marlin") {
        this.st = "mar";
        this.mT = 0;
        this.set = /* @__PURE__ */ new Set();
        this.mm = m2;
        this.inv = 0.5;
        this.dj = 1;
        this.adash = Math.max(1, this.adash);
        this.anim("dash", 0.4);
        sfx("dash", 0.9, 0.8);
        shake(0.25, f2, 0);
      } else if (k === "puffer") {
        const q = m2 >= 1 && W.need === "puffer" && W.needE, T5 = q && Math.abs(q.x - x) < 150 ? { x: q.x, y: q.y - 14, h: 0 } : this.near(230, 120), tt = 0.42, vx2 = T5 ? clamp((T5.x - x - f2 * 10) / tt, -420, 420) : f2 * 250, vy2 = T5 ? clamp((T5.y - T5.h * 0.5 - y) / tt - 280 * tt, -420, 120) : -190;
        shot({ foe: 0, x: x + f2 * 10, y: y - 4, vx: vx2, vy: vy2, g: 560, life: 1.1, r: 11, a: "mob", n: "puffer_big", dmg: this.dmg(10 * m2), pos: 4, spin: 7, end: (q2) => this.bomb(q2.x, q2.y, 58 * m2 + 8, 78) });
      } else if (k === "eel") {
        let cx = x, cy = y;
        const done = /* @__PURE__ */ new Set();
        for (let i = 0; i < 6; i++) {
          let b = null, bd = 190;
          for (const q of [...W.ents.filter((q2) => q2.isGen && !(q2.t_ > 1)), ...W.mobs]) if (!q.dead && !done.has(q)) {
            const d = dist(cx, cy, q.x, q.y - q.h / 2);
            if (d < bd) {
              bd = d;
              b = q;
            }
          }
          if (!b) break;
          done.add(b);
          const tx = b.x, ty = b.y - b.h / 2;
          W.fx.push({ bolt: 1, n: "ring", x: cx, y: cy, x2: tx, y2: ty, t: 0, d: 0.26 });
          hit({ x: tx - 3, y: ty - 3, w: 6, h: 6, dmg: this.dmg(26 * m2), pos: 18, kx: 0, ky: -60, tag: "zap", sk: "eel", col: HC }, new Set(W.mobs.filter((q) => q !== b)));
          b.stun && !b.boss && b.stun(0.8);
          cx = tx;
          cy = ty;
        }
        sfx("zap", 0.9);
        W.flash = 0.15;
        shake(0.3);
      } else if (k === "jelly") {
        this.shield = m2 < 1 ? 1 : 2;
        this.shieldT = 4 * m2 + 0.4;
        sfx("shield", 0.6);
      } else if (k === "whale") {
        W.cb.later(0.12, () => {
          const g2 = ground(x + f2 * 90, y - 60) || this.y;
          fx("whale", x + f2 * 90, g2 - 40, { d: 0.5, s: 1.25, m: M0 });
          W.cb.later(0.16, () => {
            sfx("slam", 1);
            sfx("boom", 0.7);
            shake(1, 0, 1);
            W.flash = 0.4;
            shock(x + f2 * 90 - W.cx, g2 - W.cy, 0.9);
            stop2(0.12);
            vib(80);
            for (let i = 0; i < 16; i++) fx("splash", x + f2 * 90 + rnd(-130, 130), g2 - rnd(0, 20), { d: 0.5, vy: -rnd(40, 160) });
            hit({ x: x + f2 * 90 - 190, y: g2 - 150, w: 380, h: 170, dmg: this.dmg(95 * m2), pos: 70, kx: 0, ky: -260, tag: "whale", sk: "whale", fin: 1, hv: 1, col: HC });
          });
        });
      }
    }
    bomb(x, y, d, r3) {
      fx("boom", x, y, { d: 0.42, s: r3 / 36, l: [1, 0.55, 0.25], lr: 170 });
      sfx("boom", 0.8);
      shake(0.6, 0, 0.5);
      stop2(0.05);
      hit({ x: x - r3, y: y - r3, w: r3 * 2, h: r3 * 2, dmg: this.dmg(d), pos: 26, kx: sgn(x - this.x) * 140, ky: -190, tag: "burst", sk: "puffer", fin: 1, hv: 1, col: RIG.anchor.col });
      burst(x, y, 20, 300, ["#ffc05c", "#ffffff", "#d8542c"].map((q) => hex(q)), { k: 3, life: 0.5 });
    }
    s_mar(dt) {
      this.mT += dt;
      this.vx = this.face * 640;
      this.vy = 0;
      this.inv = Math.max(this.inv, 0.1);
      this.move(dt, { g: 0 });
      this.ghost(0.012, 1);
      hit({ x: this.x - 22, y: this.y - 46, w: 44, h: 46, dmg: this.dmg(34 * this.mm), pos: 22, kx: this.face * 120, ky: -110, tag: "pierce", sk: "marlin", fin: 1, col: HC }, this.set);
      part(this.x - this.face * 10, this.y - rnd(6, 40), -this.face * rnd(40, 160), 0, 0.3, HC[1], 3);
      if (this.mT > 0.3 || this.wallHit) {
        this.st = "free";
        this.vx = this.face * RUN2;
      }
    }
    drink() {
      if (this.pot <= 0 || this.hp >= this.hpM || !this.gr || this.st !== "free") {
        if (this.pot <= 0) sfx("no", 0.4);
        return;
      }
      this.st = "drink";
      this.dk = 0;
      this.anim("drink", 0.62);
      sfx("sip", 0.6);
    }
    s_drink(dt) {
      this.vx = damp(this.vx, 0, 14, dt);
      this.move(dt);
      if (!this.dk && this.at > 0.36) {
        this.dk = 1;
        this.pot--;
        this.heal(Math.round(this.hpM * 0.42));
        sfx("heal", 0.8);
        for (let i = 0; i < 10; i++) part(this.x + rnd(-9, 9), this.y - rnd(4, 40), 0, -rnd(20, 60), 0.7, HC[1], 4);
      }
      if (this.at > 0.62) this.st = "free";
    }
    die() {
      this.dead = 1;
      this.dT2 = 0;
      this.unhook();
      this.anim("die", 0.6);
      this.vx = -this.face * 110;
      this.vy = -190;
      sfx("die", 0.9);
      slow(0.22, 0.9);
      shake(0.8);
      stop2(0.16);
      W.flash = 0.5;
      vib(140);
      S.v.deaths++;
      W.cb.die && W.cb.die();
    }
    physDead(dt) {
      this.dT2 += dt;
      const s = this.st;
      this.st = "x";
      this.move(dt, { g: 900 });
      this.vx = damp(this.vx, 0, this.gr ? 6 : 1, dt);
      this.st = s;
    }
    // ── 컷신용 걷기 ──
    /** 헤엄: 여덟 방향. 다리를 찰 때마다 밀려 나가고, 멈추면 그 자리에 떠 있다 */
    swim(dt, cut) {
      let ix = cut ? 0 : I.x, iy = cut ? 0 : I.y;
      const c = this.cut || {};
      if (cut && c.to !== void 0) {
        const d = c.to - this.x;
        if (Math.abs(d) < 4) c.to = void 0;
        else ix = sgn(d);
      }
      if (cut && this.rise) {
        this.vy = damp(this.vy, -this.rise, 1.6, dt);
      }
      const m2 = ix || iy;
      this.swk = (this.swk || 0) - dt;
      if (!cut && I.p.jump && this.swk <= 0) {
        this.swk = 0.55;
        this.swp = 0.72;
        const l2 = Math.hypot(ix, iy) || 1;
        this.vx += (m2 ? ix / l2 : this.face * 0.4) * 150;
        this.vy += (m2 ? iy / l2 : -1) * 150;
        sfx("splash", 0.3, 1.5);
        for (let i = 0; i < 9; i++) part(this.x - this.face * rnd(8, 24), this.y - rnd(14, 30), rnd(-40, 40), -rnd(10, 60), rnd(0.6, 1.2), hex("#d8fff4"), 2, 0, rnd(1, 3));
      }
      if (!cut && ix && iy < 0.5 && boxHit(this.x + sgn(ix) * (this.w + 4) - 2, this.y - 30, this.x + sgn(ix) * (this.w + 4) + 2, this.y - 2)) this.vy = damp(this.vy, -95, 6, dt);
      if (ix) this.face = ix;
      const p0 = this.swp || 0;
      this.swp = (p0 + dt * (m2 ? 1.02 : 0.42)) % 1;
      const ph = this.swp, kick = m2 ? ph > 0.64 && ph < 0.92 ? 2.6 : ph > 0.3 && ph < 0.5 ? 1.1 : 0.35 : 0, l = Math.hypot(ix, iy) || 1;
      this.vx += ix / l * 330 * kick * dt;
      this.vy += iy / l * 300 * kick * dt;
      const dr = m2 ? 1.5 : 2.6;
      this.vx *= 1 - dr * dt;
      this.vy *= 1 - dr * dt;
      if (!m2 && !this.rise) this.vy += Math.sin(W.t * 1.7) * 9 * dt;
      const sp = Math.hypot(this.vx, this.vy);
      if (sp > 190) {
        this.vx *= 190 / sp;
        this.vy *= 190 / sp;
      }
      if (m2 && p0 < 0.64 && ph >= 0.64) {
        sfx("step_snow", 0.25, 0.6);
        for (let i = 0; i < 4; i++) part(this.x - this.vx * 0.16, this.y - 22 - this.vy * 0.12, -this.vx * 0.3 + rnd(-20, 20), -this.vy * 0.3 - rnd(4, 30), rnd(0.5, 1), hex(Math.random() < 0.5 ? "#a8ecd8" : "#ffffff"), 2, 0, rnd(1, 3));
      }
      moveX(this, this.vx * dt, 6);
      moveY(this, this.vy * dt);
      if (this.y < 96) {
        this.y = 96;
        this.vy = Math.max(0, this.vy);
      }
      this.gr = true;
      this.coy = 0.1;
      this.lx = this.x;
      if (Math.random() < dt * 2.4) part(this.x + this.face * 10, this.y - 38, rnd(-4, 4), -rnd(24, 50), rnd(1, 1.8), hex("#d8fff4"), 2, 0, rnd(1, 3));
      this.look = 0;
      W.cam.sw = 1;
    }
    cutStep(dt) {
      const c = this.cut || {};
      if (c.to !== void 0) {
        const d = c.to - this.x;
        if (Math.abs(d) < 3) {
          this.vx = 0;
          c.to = void 0;
          this.anim(c.idle || "idle", 1.3, 1);
        } else {
          this.face = sgn(d);
          this.vx = sgn(d) * (c.run ? RUN2 : 62);
          this.anim(c.run ? "run" : "walk", c.run ? 0.62 : 0.9, 1);
        }
      } else {
        this.vx = 0;
        if (!c.hold) {
          if (!this.gr) this.anim("fall", 0.42, 1);
          else if (!["idle", "up", "sit", "set", "throw", "tug", "drink", "bow"].includes(this.an)) this.anim("idle", 1.9, 1);
        }
      }
      if (c.hold) this.anim(c.hold, c.hd || 1.4, c.hl ?? 1);
      this.move(dt);
    }
    // ── 목도리와 찌 ──
    cloth(dt) {
      const [nx, ny] = this.pt(2);
      const wind = (W.zone?.fx || 0) * 0.3 + Math.sin(W.t * 1.7) * 26 + Math.sin(W.t * 4.3) * 14 - 34 * this.face;
      this.cape.forEach((c, k) => {
        const L = k ? 3.6 : 4.4;
        c[0].x = nx;
        c[0].y = ny + k;
        for (let i = 1; i < c.length; i++) {
          const p = c[i], vx2 = (p.x - p.ox) * 0.965, vy2 = (p.y - p.oy) * 0.965;
          p.ox = p.x;
          p.oy = p.y;
          p.x += vx2 + wind * (1 + k * 0.3) * dt * dt * 8;
          p.y += vy2 + (W.th.water ? 60 : 240) * dt * dt + Math.sin(W.t * 7 + i + k * 2) * 0.05;
        }
        for (let q = 0; q < 3; q++) for (let i = 1; i < c.length; i++) {
          const a = c[i - 1], b = c[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, m2 = (d - L) / d;
          if (i === 1) {
            b.x -= dx * m2;
            b.y -= dy * m2;
          } else {
            a.x += dx * m2 * 0.5;
            a.y += dy * m2 * 0.5;
            b.x -= dx * m2 * 0.5;
            b.y -= dy * m2 * 0.5;
          }
        }
        if (dist(c[6].x, c[6].y, nx, ny) > 70) c.forEach((p, i) => {
          p.x = p.ox = nx - this.face * i * 3;
          p.y = p.oy = ny + i;
        });
      });
      const z3 = this.zz, hx = nx - this.face * 9, hy = ny - 10;
      z3.vx += (hx - z3.x) * 160 * dt - z3.vx * 9 * dt;
      z3.vy += (hy + 15 - z3.y) * 160 * dt - z3.vy * 9 * dt;
      z3.x += z3.vx * dt;
      z3.y += z3.vy * dt;
      if (dist(z3.x, z3.y, hx, hy) > 60) {
        z3.x = hx;
        z3.y = hy + 12;
        z3.vx = z3.vy = 0;
      }
      if (this.zs > 0) {
        this.zs -= dt;
        z3.x = this.zx;
        z3.y = this.zy + (0.2 - this.zs) * 60;
        z3.vx = -this.face * 30;
        z3.vy = 120;
      }
      z3.hx = hx;
      z3.hy = hy;
      for (let i = this.trail.length - 1; i >= 0; i--) if ((this.trail[i].t -= dt) <= 0) this.trail.splice(i, 1);
    }
    drawCape() {
      const sh2 = [hex("#1a1626", 0.9), hex("#b0abb2", 0.9), hex("#e8e2d4", 0.9), hex("#fffdf2", 0.9)];
      for (let k = 1; k >= 0; k--) {
        const c = this.cape[k];
        for (let p = 0; p < 2; p++) for (let i = 1; i < c.length; i++) {
          const a = c[i - 1], b = c[i], w = Math.max(1, Math.round((k ? 3 : 4) - i * 0.32)) + (p ? 0 : 2);
          const n2 = Math.max(1, Math.ceil(Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y))));
          for (let j = 0; j <= n2; j++) {
            const t = j / n2, x = Math.round(lerp(a.x, b.x, t) - W.cx - w / 2), y = Math.round(lerp(a.y, b.y, t) - W.cy - w / 2);
            if (p) {
              rect(x, y, w, w, k ? sh2[1] : sh2[2]);
              if (!k && w > 2) rect(x, y, w - 1, 1, sh2[3]);
            } else rect(x, y, w, w, sh2[0]);
          }
        }
      }
    }
    drawRole() {
      if (this.role === "mom" && W.th.water) {
        const s = Math.hypot(this.vx, this.vy), mv2 = s > 22 && !this.pose, n3 = "mom_" + (this.pose && D.at.act["mom_" + this.pose] ? this.pose : mv2 ? this.vy < -Math.abs(this.vx) * 1.1 ? "swup" : this.vy > Math.abs(this.vx) * 1.1 ? "swdn" : "swim" : "tread"), c2 = nf("act", n3);
        if (n3 !== this.pn0) {
          this.pn0 = n3;
          this.pt0 = W.t;
        }
        const once = this.pose === "cutw", i = once ? Math.min(c2 - 1, Math.floor((W.t - this.pt0) * 13)) : mv2 ? Math.floor((this.swp || 0) * c2) % c2 : Math.floor(W.t * (this.pose ? 10 : 12)) % c2;
        spr("act", n3, i, this.x - W.cx, this.y - W.cy + Math.sin(W.t * 1.9) * 1.6, this.face < 0 ? 1 : 0);
        light2(this.x, this.y - 24, 120, [0.6, 0.95, 1], 0.6);
        return;
      }
      const r3 = this.role, m2 = { idle: "idle", run: "run", walk: "walk", stop: "idle", skid: "run", land: "idle", up: "up", sit: "sit", jump: "jump", apex: "jump", fall: "fall", flip: "jump" }[this.an] || "idle";
      let n2 = r3 + "_" + m2;
      if (!D.at.act[n2]) n2 = r3 + (m2 === "run" || m2 === "jump" || m2 === "fall" ? D.at.act[r3 + "_run"] ? "_run" : "_walk" : "_idle");
      if (this.pose && D.at.act[r3 + "_" + this.pose]) n2 = r3 + "_" + this.pose;
      const c = nf("act", n2), mv = /run|walk/.test(n2);
      this.rp = (this.rp || 0) + (mv ? Math.abs(this.x - (this.rx ?? this.x)) / (r3 === "kid" ? m2 === "run" ? 45 : 29 : 51) : 1 / 60 / (/idle|sit|up/.test(n2) ? 2 : 1.1));
      this.rx = this.x;
      spr("act", n2, Math.floor(this.rp * c) % c, this.x - W.cx, this.y - W.cy, this.face < 0 ? 1 : 0);
      if (W.th.dark || W.th.water) light2(this.x, this.y - 24, 110, [0.6, 0.9, 1], 0.5);
    }
    draw() {
      if (this.hide) return;
      if (this.role && this.role !== "doll") {
        this.drawRole();
        return;
      }
      const x = this.x - W.cx, y = this.y - W.cy;
      let n2 = this.name(), f2 = this.frame(), fl = this.face < 0 ? 1 : 0;
      if (this.an === "skid" && this.skf) fl = this.skf < 0 ? 1 : 0;
      else if (this.tn > 0 && (this.an === "idle" || this.an === "run" || this.an === "stop")) {
        const [i, q] = turnF(this.tn, this.face);
        n2 = "turn_" + { knife: "k", anchor: "a", harpoon: "h" }[this.rig];
        f2 = i;
        fl = q < 0 ? 1 : 0;
      }
      for (const t of this.trail) spr("hero", t.n, t.i, t.x - W.cx, t.y - W.cy, t.f < 0 ? 1 : 0, t.c ? hex("#7cc8ff", 0) : hex("#5ae0d8", 0), rgb(0, 1, 0, t.t / 0.22 * 0.42));
      this.drawCape();
      const bl = this.inv > 0.02 && !this.dead && this.st !== "dash" && this.st !== "zip" && this.st !== "mar" && this.st !== "par" && this.st !== "iai" && this.st !== "yank" && Math.floor(W.t * 22) & 1 && this.inv < 0.9;
      const z3 = this.zz;
      if (!this.noZ) line(z3.hx - W.cx, z3.hy - W.cy, z3.x - W.cx, z3.y - W.cy - 9, hex("#8a7a70", 0.6));
      if (!bl && this.st === "bfly") {
        const r3 = (Math.atan2(this.vy, Math.abs(this.vx)) + 0.52) * this.face, C5 = Math.cos(r3), Q3 = Math.sin(r3);
        heroR(n2, f2, x - 24 * Q3, y - 24 + 24 * C5, r3, this.face);
      } else if (!bl) spr("hero", n2, f2, x, y, fl, this.role ? hex("#b4c4dc") : WHITE, this.hrt > 0.18 && this.st === "hurt" ? rgb(1, 0, 0, 1) : M0);
      if (this.an === "soup") {
        const [hx, hy] = this.pt(0), X6 = Math.round(hx - W.cx + this.face * 2), Y6 = Math.round(hy - W.cy - 3);
        rect(X6 - 5, Y6, 10, 2, hex("#f4e8cc"));
        rect(X6 - 4, Y6 + 2, 8, 2, hex("#d8c8a4"));
        rect(X6 - 2, Y6 + 4, 4, 1, hex("#a8906c"));
        rect(X6 - 4, Y6, 8, 1, hex("#c87038"));
        if (Math.random() < 0.25) part(hx + this.face * 2 + rnd(-3, 3), hy - 5, rnd(-4, 4), -rnd(14, 26), 0.7, hex("#fff4e0"), 2, 0, 1);
      }
      if (!this.noZ) spr("misc", "zzi", W.zziF || 0, z3.x - W.cx, z3.y - W.cy, fl);
      if (!this.noZ) light2(z3.x, z3.y - 12, W.th.dark ? 120 : 46, [1, 0.78, 0.42], W.th.dark ? 1.5 : 0.5, 20);
      if (W.th.dark) light2(this.x, this.y - 30, 150, [0.5, 0.8, 0.9], 0.8, 40);
      if (this.shield > 0) {
        const r3 = 26 + Math.sin(W.t * 8) * 1.5;
        for (let i = 0; i < 28; i++) {
          const a = i / 28 * TAU + W.t;
          rect(Math.round(x + Math.cos(a) * r3), Math.round(y - 22 + Math.sin(a) * r3), 2, 2, hex(i % 4 ? "#c89cf0" : "#fbe4ff"), EMA(0.9));
        }
        light2(this.x, this.y - 22, 80, [0.7, 0.5, 1], 0.7);
      }
    }
    drawLine() {
      const c = hex(W.th.line), d = hex("#0c1424");
      const draw = (x0, y0, x1, y1, sag) => {
        const n2 = sag ? 10 : 1;
        let px2 = x0, py2 = y0;
        for (let i = 1; i <= n2; i++) {
          const t = i / n2, X6 = lerp(x0, x1, t), Y6 = lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag + (sag ? Math.sin(t * 14 - W.t * 40) * 2 : 0);
          line(px2, py2 + 1, X6, Y6 + 1, d, rgb(0, 0, 0, 0.5));
          line(px2, py2, X6, Y6, c, EM);
          px2 = X6;
          py2 = Y6;
        }
      };
      const h3 = this.hk;
      const tip2 = this.rod();
      if (this.th.length) {
        const k = clamp(this.thT / 1.5, 0, 1), bl = this.thT < 0.4 && Math.floor(W.t * 24) & 1;
        let a = [tip2[0] - W.cx, tip2[1] - W.cy];
        for (let i = this.th.length - 1; i >= 0; i--) {
          const m2 = this.th[i].m;
          if (m2.dead) continue;
          const b = [(m2.hx ? m2.hx() : m2.x) - W.cx, (m2.hy ? m2.hy() : m2.y - m2.h * 0.5) - W.cy];
          if (!bl) {
            line(a[0], a[1] + 1, b[0], b[1] + 1, hex("#0c3c48"), rgb(0, 0, 0, 0.45), 2);
            line(a[0], a[1], b[0], b[1], hex("#d8fff6"), EM, 1);
          }
          for (let j = 0; j < this.th[i].n; j++) rect(Math.round(b[0] - 2 + j * 4 - (this.th[i].n - 1) * 2), Math.round(b[1] - 2), 3, 3, hex(j % 2 ? "#7cf0e0" : "#ffffff"), EM);
          light2(b[0] + W.cx, b[1] + W.cy, 34, [0.4, 1, 0.9], 0.5 * k);
          a = b;
        }
      }
      if (h3) {
        draw(tip2[0] - W.cx, tip2[1] - W.cy, h3.px - W.cx, h3.py - W.cy, this.st === "throw" ? 14 * (1 - Math.min(1, this.hT / Math.max(1, this.hd))) : 0);
        spr("misc", "barb", 0, h3.px - W.cx, h3.py - W.cy, this.face < 0 ? 1 : 0);
        light2(h3.px, h3.py, 40, [0.5, 1, 0.95], 0.5);
      } else if (this.rem && (this.rem.t -= 1 / 60) > 0) {
        const k = this.rem.t / 0.14;
        draw(tip2[0] - W.cx, tip2[1] - W.cy, lerp(tip2[0], this.rem.x, k) - W.cx, lerp(tip2[1], this.rem.y, k) - W.cy, 10 * k);
      }
      if (this.line2) draw(tip2[0] - W.cx, tip2[1] - W.cy, this.line2[0] - W.cx, this.line2[1] - W.cy, this.line2[2] || 0);
    }
  };

  // web/src/ui.js
  var K2 = { ink: hex("#0a0e1a"), ink2: hex("#121a2c"), line: hex("#33486a"), pap: hex("#f4ecd8"), dim: hex("#98a4b4"), ver: hex("#ff6a48"), verd: hex("#9c2c2c"), gold: hex("#ffcf6a"), sea: hex("#6ae8d8") };
  var R = rect;
  var U = { it: [], sel: 0, vis: { hp: 1, en: 0 }, toast: null, bub: null, pops: [], hudA: 1, btnA: 1, rkS: 0, rk0: 0, bossA: 0, note: null };
  function panel(x, y, w, h3, a = 0.92) {
    R(x, y, w, h3, K2.ink, AL(a));
    R(x, y, w, 1, K2.line);
    R(x, y + h3 - 1, w, 1, K2.line);
    R(x, y, 2, h3, K2.ver);
  }
  function hot(x, y, w, h3, fn, o = {}) {
    const i = U.it.length;
    U.it.push({ x, y, w, h: h3, fn, ...o });
    return U.sel === i;
  }
  function item(x, y, w, s, fn, o = {}) {
    const on5 = hot(x, y - 2, w, o.h || 17, fn, o);
    if (on5) {
      R(x, y - 2, w, o.h || 17, K2.ver, AL(0.16));
      R(x, y - 2, 2, o.h || 17, K2.ver);
    }
    text(s, x + 9, y + 1, o.off ? K2.dim : on5 ? K2.pap : K2.dim, o.f || "s");
    if (o.r !== void 0) text(o.r, x + w - 7, y + 1, o.rc || (on5 ? K2.gold : K2.dim), "s", 2);
    return on5;
  }
  function nav() {
    const n2 = U.it.length;
    if (!n2) return;
    if (U.sel >= n2) U.sel = n2 - 1;
    for (const [tx, ty] of I.taps) for (let i = n2 - 1; i >= 0; i--) {
      const q = U.it[i];
      if (tx >= q.x - 3 && tx <= q.x + q.w + 3 && ty >= q.y - 3 && ty <= q.y + q.h + 3) {
        if (U.sel !== i) U.sel = i;
        sfx("ui", 0.5);
        q.fn && q.fn();
        return;
      }
    }
    const c = U.it[U.sel];
    const mv = (dx, dy) => {
      let b = -1, bs = 1e9;
      const cx = c.x + c.w / 2, cy = c.y + c.h / 2;
      U.it.forEach((q, i) => {
        if (i === U.sel) return;
        const x = q.x + q.w / 2 - cx, y = q.y + q.h / 2 - cy, a = x * dx + y * dy;
        if (a < 2) return;
        const s = a + Math.abs(x * dy) + Math.abs(y * dx) * 2.4 + (dy ? Math.abs(x) * 1.2 : Math.abs(y) * 1.2);
        if (s < bs) {
          bs = s;
          b = i;
        }
      });
      if (b >= 0) {
        U.sel = b;
        sfx("ui", 0.4);
      }
    };
    if (I.x !== U.lx && I.x) mv(I.x, 0);
    if (I.y !== U.ly && I.y) mv(0, I.y);
    U.lx = I.x;
    U.ly = I.y;
    if (I.p.ok || I.p.jump || I.p.atk) {
      sfx("ok", 0.5);
      c.fn && c.fn();
    }
  }
  var begin2 = () => {
    U.it.length = 0;
  };
  function hud(p, dt) {
    U.vis.hp = damp(U.vis.hp, p.hp / p.hpM, p.hp / p.hpM < U.vis.hp ? 3 : 9, dt);
    U.vis.en = damp(U.vis.en, p.en / p.enM, 10, dt);
    const x = 16, y = 12, w = Math.min(150, 96 + S.v.hpUp * 8 + (has("ringc") ? 14 : 0)), k = p.hp / p.hpM, lo = k < 0.3;
    R(x - 2, y - 2, w + 4, 9, K2.ink, AL(0.85));
    R(x, y, w, 5, hex("#1c2438"));
    R(x, y, w * U.vis.hp, 5, hex("#f4ecd8", 1));
    R(x, y, w * k, 5, lo && Math.floor(W.t * 6) & 1 ? hex("#ff9a80") : K2.ver);
    R(x, y, w * k, 1, hex("#ffb088"));
    R(x, y + 4, w * k, 1, hex("#b83c34"));
    const fx_ = x + w * k, fy = y + 2 + (1 - k) * 4 + Math.sin(W.t * (lo ? 9 : 2.6)) * 1.2;
    spr("misc", "zzi", W.zziF || 0, fx_, fy + 2);
    const ey = y + 10, ew = w * 0.86;
    R(x - 2, ey - 1, ew + 4, 5, K2.ink, AL(0.8));
    const n2 = Math.floor(ew * U.vis.en);
    R(x, ey, ew, 3, hex("#18263c"));
    R(x, ey, n2, 3, p.noE > 0 ? hex("#ff6a48") : hex("#3cb8b0"));
    R(x, ey, n2, 1, K2.sea);
    for (let i = 6; i < ew; i += 7) R(x + i, ey, 1, 3, K2.ink, AL(0.5));
    if (p.noE > 0) p.noE -= dt;
    for (let i = 0; i < S.v.potM; i++) {
      const on5 = i < p.pot;
      const X6 = x + i * 11, Y6 = ey + 8;
      R(X6, Y6, 9, 6, K2.ink);
      R(X6 + 1, Y6 + 1, 7, 1, on5 ? hex("#ffc46c") : hex("#26344c"));
      R(X6 + 1, Y6 + 2, 7, 2, on5 ? hex("#d9a03c") : hex("#1c2438"));
      R(X6 + 2, Y6 + 4, 5, 1, on5 ? hex("#8c5a22") : hex("#1c2438"));
    }
    const cX = I.touch ? VW - 56 : VW - 40;
    spr("misc", "pearl", 0, cX, 18);
    text(S.v.coin, cX - 8, 11, K2.pap, "s", 2, K2.ink);
    if (p.rk > 4) {
      const r3 = p.rank;
      if (r3 !== U.rk0) {
        U.rkS = r3 > U.rk0 ? 1 : 0;
        if (r3 > U.rk0 && r3 > 1) sfx("ok", 0.35, 0.8 + r3 * 0.12);
        U.rk0 = r3;
      }
      U.rkS = Math.max(0, U.rkS - dt * 4);
      const c = [K2.dim, K2.dim, K2.pap, K2.sea, K2.gold, K2.ver][r3], rx = VW - 22, ry = 36;
      if (r3 > 0) text(RANK[r3], rx + (U.rkS > 0 ? rnd(-1, 1) : 0), ry - Math.round(U.rkS * 4), c, r3 > 3 ? "x" : "l", 2, K2.ink);
      R(rx - 52, ry + (r3 > 3 ? 27 : 19), 52, 2, K2.ink, AL(0.7));
      R(rx - 52, ry + (r3 > 3 ? 27 : 19), 52 * (p.rk % 20 / 20), 2, c);
    } else U.rk0 = 0;
    if (!I.touch) {
      for (let i = 0; i < 2; i++) {
        const s = S.v.sk[i];
        if (!s) continue;
        const X6 = x + 8 + i * 24, Y6 = ey + 28;
        const ok = p.en >= SK[s].c;
        R(X6 - 10, Y6 - 9, 20, 20, K2.ink, AL(0.75));
        R(X6 - 10, Y6 + 10, 20, 1, ok ? K2.sea : K2.line);
        spr("misc", "ic_" + s, 0, X6, Y6 + 1, 0, ok ? WHITE : hex("#5a6478"));
        text(["U", "O"][i], X6 + 9, Y6 + 4, K2.dim, "t", 2);
      }
    }
  }
  function bossHud(b, dt) {
    U.bossA = damp(U.bossA, b && b.seen && !b.dying ? 1 : 0, 4, dt);
    if (U.bossA < 0.03 || !b) return;
    const w = Math.min(300, VW - 190), x = Math.round((VW - w) / 2), y = Math.round(lerp(VH + 20, VH - 20, U.bossA)), k = b.hp / b.hpM;
    b.nT = (b.nT || 0) + dt;
    if (b.nT < 2.1) {
      const e = Math.min(1, b.nT * 5, (2.1 - b.nT) * 3), wd = Math.round(lerp(0, 190, Math.min(1, b.nT * 2.6))), cy = Math.round(VH * 0.36);
      R(VW / 2 - wd, cy - 6, wd * 2, 46, K2.ink, AL(0.72 * e));
      R(VW / 2 - wd, cy - 6, wd * 2, 1, K2.ver, AL(e));
      R(VW / 2 - wd, cy + 39, wd * 2, 1, K2.ver, AL(e));
      if (b.nT > 0.16) {
        text(b.name, VW / 2 + lerp(26, 0, Math.min(1, (b.nT - 0.16) * 5)), cy - 2, K2.pap, "x", 1, K2.ink, e);
        text(b.sub, VW / 2 - lerp(20, 0, Math.min(1, (b.nT - 0.16) * 5)), cy + 24, K2.pap, "m", 1, K2.ink, e);
      }
    }
    const a = I.touch ? -218 : 0;
    const Y6 = I.touch ? 34 + Math.round((1 - U.bossA) * -60) : y;
    text(b.name, x, Y6 - 16, K2.pap, "b", 0, K2.ink);
    text(b.sub, x + w, Y6 - 15, K2.dim, "m", 2, K2.ink);
    R(x - 2, Y6 - 2, w + 4, 8, K2.ink, AL(0.88));
    R(x, Y6, w, 4, hex("#241420"));
    R(x, Y6, w * clamp(b.hpV / b.hpM, 0, 1), 4, K2.pap);
    R(x, Y6, w * k, 4, b.FQ && Math.floor(W.rt * 10) & 1 ? K2.gold : K2.ver);
    if (b.F && !b.fz) R(x + w * b.F.at - 1, Y6 - 2, 2, 8, hex("#ff5040"), EM);
    R(x, Y6, w * k, 1, hex("#ffb088"));
    (b.th || []).forEach((t) => R(x + w * t, Y6 - 1, 1, 6, K2.pap));
    const q = b.can ? 1 : b.ps / b.psM, cx = x + w / 2, yy = Y6 + 9;
    R(cx - w * 0.3 - 1, yy - 1, w * 0.6 + 2, 4, K2.ink, AL(0.7));
    const j = q > 0.7 ? rnd(-0.8, 0.8) * q : 0;
    R(cx - w * 0.3 * q, yy + j, w * 0.6 * q, 2, q > 0.7 ? K2.gold : hex("#d8a850"), EMA(1));
    R(cx - 1, yy - 2, 2, 6, K2.pap);
  }
  var bt2 = null;
  function ringTex() {
    if (bt2) return;
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 64;
    const g2 = c.getContext("2d");
    [25, 21, 18, 15, 13, 11].forEach((r3, i) => {
    });
    const im = g2.createImageData(256, 64);
    const put2 = (ox, r3, fill) => {
      for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
        const d = Math.hypot(x - 31.5, y - 31.5);
        let a = 0;
        if (fill) {
          a = d < r3 ? 255 : 0;
        } else a = d < r3 && d > r3 - 1.6 ? 255 : 0;
        if (a) {
          const o = (y * 256 + ox + x) * 4;
          im.data[o] = im.data[o + 1] = im.data[o + 2] = 255;
          im.data[o + 3] = a;
        }
      }
    };
    put2(0, 31, 0);
    put2(64, 31, 1);
    blank("ring", 256, 64);
    upSub(tex.ring, 0, 0, im);
    bt2 = 1;
  }
  var under = (b) => {
    const f2 = (m2, w, h3) => {
      const x = m2.x - W.cx, y = m2.y - W.cy;
      return x + w > b.x - b.r && x - w < b.x + b.r && y > b.y - b.r && y - h3 < b.y + b.r;
    };
    const P = W.P;
    if (P && f2(P, 10, 44)) return 1;
    for (const m2 of W.mobs) if (!m2.dead && (m2.boss || m2.st !== "idle") && f2(m2, m2.boss ? Math.max(26, m2.w) : m2.w + 4, m2.boss ? Math.max(70, m2.h) : m2.h)) return 1;
    return 0;
  };
  function buttons(p) {
    if (!I.touch) return;
    ringTex();
    const o0 = S.o.op;
    const near2 = W.near;
    for (const b of I.btn) {
      b.fd = damp(b.fd ?? 1, under(b) && !I.h[b.n] ? 0.42 : 1, 9, 1 / 60);
      const o = o0 * b.fd;
      const h3 = I.h[b.n] && b.n !== "pause";
      if (b.n === "heal" && S.v.potM < 1) continue;
      if (p.role && !["atk", "jump", "pause"].includes(b.n) || p.role && b.n === "atk" && !near2) continue;
      const r3 = b.r * (h3 ? 0.93 : 1);
      let ic = null, c = K2.pap, a = o, dis = 0, cost = 0;
      if (b.n === "atk") {
        ic = near2 ? null : "ic_" + S.v.rig;
        if (p.th && p.th.length && !near2) {
          const q = r3 + 4 + Math.sin(W.rt * 20) * 2;
          blit("ring", Math.round(b.x - q), Math.round(b.y - q), q * 2, q * 2, 0, 0, 64, 64, 0, K2.gold, EM);
        }
      } else if (b.n === "s1" || b.n === "s2") {
        const nd = b.n === "s1" && W.need && S.v.skO.includes(W.need) ? W.need : null, s = nd || S.v.sk[b.n === "s1" ? 0 : 1];
        if (!s) continue;
        ic = "ic_" + s;
        if (nd) {
          const q = r3 + 5 + Math.sin(W.rt * 8) * 2.5;
          blit("ring", Math.round(b.x - q), Math.round(b.y - q), q * 2, q * 2, 0, 0, 64, 64, 0, K2.sea, EM);
          cost = 1;
          dis = 0;
        } else cost = clamp(p.en / (SK[s].c * (p.link > 0 ? 0.5 : 1)), 0, 1);
        dis = nd ? 0 : cost < 1;
        if (p.link > 0 && !dis) {
          const q = r3 + 4 + Math.sin(W.rt * 18) * 1.5;
          blit("ring", Math.round(b.x - q), Math.round(b.y - q), q * 2, q * 2, 0, 0, 64, 64, 0, K2.gold, EM);
        }
      } else if (b.n === "heal") {
        ic = "ic_broth";
        dis = p.pot < 1;
      }
      if (b.n === "pause") {
        const q = I.h.pause ? 1 : 0, w2 = 26, h4 = 20, X7 = Math.round(b.x - w2 / 2), Y7 = Math.round(b.y - h4 / 2);
        R(X7 + 1, Y7, w2 - 2, h4, K2.ink, AL(0.5 + 0.2 * q));
        R(X7, Y7 + 1, 1, h4 - 2, K2.ink, AL(0.5));
        R(X7 + w2 - 1, Y7 + 1, 1, h4 - 2, K2.ink, AL(0.5));
        for (let i = 0; i < 3; i++) R(X7 + 6, Y7 + 5 + i * 4 + q, w2 - 12, 2, K2.pap, AL(0.9));
        continue;
      }
      blit("ring", Math.round(b.x - r3), Math.round(b.y - r3), r3 * 2, r3 * 2, 64, 0, 64, 64, 0, h3 ? K2.ver : K2.ink, AL(h3 ? 0.5 * o + 0.15 : 0.45 * o));
      const par = b.n === "hook" && W.threatNow || b.n === "atk" && p.th && p.th.length > 0;
      blit("ring", Math.round(b.x - r3), Math.round(b.y - r3), r3 * 2, r3 * 2, 0, 0, 64, 64, 0, par ? K2.gold : h3 ? K2.ver : b.n === "atk" ? K2.pap : K2.dim, AL(par ? 1 : o));
      if (ic) spr("misc", ic, 0, b.x, b.y, 0, dis ? hex("#5a6478") : WHITE, AL(Math.min(1, o + 0.2)));
      if (cost && cost < 1) R(b.x - r3 * 0.6, b.y + r3 * 0.62, r3 * 1.2 * cost, 2, K2.sea, AL(o));
      if (b.n === "heal") text(p.pot, b.x + b.r - 2, b.y + 2, K2.pap, "t", 1, K2.ink);
      const X6 = Math.round(b.x), Y6 = Math.round(b.y), w = AL(Math.min(1, o + 0.2));
      if (b.n === "jump") {
        for (let i = 0; i < 6; i++) R(X6 - i, Y6 - 5 + i, i * 2 + 1, 1, c, w);
        R(X6 - 1, Y6 + 1, 3, 6, c, w);
      } else if (b.n === "dash") {
        const N4 = p.dnM(), q = p.dr / 0.62;
        for (let i = 0; i < N4; i++) {
          const w2 = 7, x0 = X6 - (N4 * (w2 + 2) - 2) / 2 + i * (w2 + 2), on5 = i < p.dn;
          R(x0, Y6 + Math.round(r3 * 0.55), w2, 3, K2.ink, w);
          R(x0, Y6 + Math.round(r3 * 0.55), on5 ? w2 : i === p.dn ? w2 * q : 0, 3, on5 ? K2.sea : K2.dim, w);
        }
        c = p.dn > 0 ? K2.pap : K2.dim;
        for (let k = 0; k < 2; k++) for (let i = 0; i < 5; i++) {
          R(X6 - 6 + k * 6 + i, Y6 - 5 + i, 2, 1, c, w);
          R(X6 - 6 + k * 6 + i, Y6 + 4 - i, 2, 1, c, w);
        }
      } else if (b.n === "hook") {
        R(X6 + 2, Y6 - 9, 2, 12, K2.sea, w);
        R(X6 - 5, Y6 + 3, 2, 3, K2.sea, w);
        R(X6 - 4, Y6 + 6, 3, 2, K2.sea, w);
        R(X6 - 2, Y6 + 7, 4, 2, K2.sea, w);
        R(X6 + 1, Y6 + 3, 2, 4, K2.sea, w);
        R(X6 - 7, Y6 + 1, 2, 3, K2.pap, w);
      } else if (b.n === "atk" && near2) {
        text(near2.verb || "\uB9D0 \uAC78\uAE30", X6, Y6 - 7, K2.pap, "s", 1, K2.ink);
      }
    }
    if (I.st) {
      const s = I.st;
      blit("ring", Math.round(s.cx - 30), Math.round(s.cy - 30), 60, 60, 0, 0, 64, 64, 0, K2.dim, AL(0.35 * o0 + 0.1));
      const dx = clamp(s.x - s.cx, -26, 26), dy = clamp(s.y - s.cy, -26, 26);
      blit("ring", Math.round(s.cx + dx - 12), Math.round(s.cy + dy - 12), 24, 24, 64, 0, 64, 64, 0, K2.pap, AL(0.5 * o0));
    } else {
      blit("ring", 34, VH - 90, 56, 56, 0, 0, 64, 64, 0, K2.dim, AL(0.22 * o0));
      blit("ring", 52, VH - 72, 20, 20, 64, 0, 64, 64, 0, K2.dim, AL(0.25 * o0));
    }
  }
  function bubble(p, dt) {
    const b = U.bub;
    if (!b) return;
    b.t += dt;
    const [w_, s] = b.l[b.i];
    const ls = wrap(s, 170, "s");
    const n2 = Math.floor(b.t * 34);
    const d = 1.5 + s.length * 0.075;
    const w = Math.max(...ls.map((l) => tw(l, "s"))) + 16, h3 = ls.length * 14 + 9;
    const src2 = w_ === "\uCC0C" ? p.zz : { x: p.x, y: p.y - 52 };
    let x = clamp(Math.round(src2.x - W.cx - w / 2), 8, VW - w - 8), y = Math.round(src2.y - W.cy - h3 - (w_ === "\uCC0C" ? 24 : 10));
    y = Math.max(30, y);
    const a = Math.min(1, b.t * 8, (d - b.t) * 6);
    if (a > 0) {
      R(x, y, w, h3, K2.ink, AL(0.86 * a));
      R(x, y + h3 - 1, w, 1, w_ === "\uCC0C" ? K2.gold : K2.sea, AL(a));
      let k = n2;
      ls.forEach((l, i) => {
        const q = l.slice(0, Math.max(0, k));
        k -= l.length;
        text(q, x + 8, y + 4 + i * 14, K2.pap, "s", 0, null, a);
      });
    }
    W.zziF = w_ === "\uCC0C" && n2 < s.length ? Math.floor(b.t * 9) % 2 * 1 : 0;
    if (n2 < s.length && Math.floor(b.t * 11) !== b.k) {
      b.k = Math.floor(b.t * 11);
      sfx(w_ === "\uCC0C" ? "zzi" : "text", 0.22, w_ === "\uCC0C" ? rnd(0.9, 1.2) : 0.9);
    }
    if (b.t > d) {
      b.i++;
      b.t = 0;
      if (b.i >= b.l.length) {
        U.bub = null;
        W.zziF = 0;
      }
    }
  }
  function catchUI(dt) {
    const c = U.catch_;
    if (!c) return;
    c.t += dt;
    const n2 = nf("wfx", "wc_word"), i = Math.floor(c.t * 24);
    if (i >= n2) {
      U.catch_ = null;
      return;
    }
    if (i >= 5 && !c.s1) {
      c.s1 = 1;
      sfx("thud", 0.6);
    }
    if (i >= 10 && !c.s2) {
      c.s2 = 1;
      sfx("thud", 0.7, 0.85);
    }
    if (i >= 38 && !c.s3) {
      c.s3 = 1;
      sfx("splash", 0.35, 1.4);
    }
    spr("wfx", "wc_word", i, Math.round(VW / 2), 112);
  }
  function toasts(dt) {
    catchUI(dt);
    const t = U.toast;
    if (t) {
      t.t += dt;
      const a = Math.min(1, t.t * 7, (t.d - t.t) * 4);
      const w = tw(t.s, "l") + 36, x = (VW - w) / 2, y = 62;
      R(x, y, w, 24, K2.ink, AL(0.8 * a));
      R(x + w / 2 - w / 2 * Math.min(1, t.t * 4), y + 23, w * Math.min(1, t.t * 4), 1, K2.gold, AL(a));
      text(t.s, VW / 2, y + 3, K2.pap, "l", 1, null, a);
      if (t.t > t.d) U.toast = null;
    }
    for (let i = U.pops.length - 1; i >= 0; i--) {
      const q = U.pops[i];
      q.t += dt;
      if (q.t > 1.3) {
        U.pops.splice(i, 1);
        continue;
      }
      const a = Math.min(1, (1.3 - q.t) * 4);
      const pw = tw(q.s, "x") / 2 + 6;
      text(q.s, clamp(q.x - W.cx, pw, VW - pw), clamp(q.y - W.cy - Math.min(8, q.t * 60), 40, VH - 50), K2.gold, "x", 1, K2.ink, a);
    }
    const n2 = U.note;
    if (n2) {
      n2.t += dt;
      const k = Math.min(1, n2.t * 5, (n2.d - n2.t) * 4), e = 1 - (1 - k) * (1 - k);
      const w = 196, x = Math.round(VW - (w + 10) * e), y = 60;
      panel(x, y, w, 44);
      if (n2.ic) spr("misc", n2.ic, 0, x + 22, y + 22);
      text(n2.h, x + 42, y + 6, n2.c || K2.gold, "m");
      text(n2.s, x + 42, y + 20, K2.pap, "b");
      if (n2.t > n2.d) U.note = null;
    }
  }
  function letterCard(l, t) {
    const w = 268, h3 = 116, x = Math.round((VW - w) / 2), y = Math.round((VH - h3) / 2 - lerp(20, 0, Math.min(1, t * 4)));
    R(0, 0, VW, VH, K2.ink, AL(0.6));
    R(x + 3, y + 3, w, h3, hex("#06080f"), AL(0.6));
    R(x, y, w, h3, hex("#efe4c8"));
    for (let i = 0; i < h3; i += 16) R(x + 16, y + 30 + i > y + h3 - 10 ? y : y + 30 + i, y + 30 + i > y + h3 - 10 ? 0 : w - 32, 1, hex("#d0bf98"));
    R(x + w - 34, y + 8, 24, 26, hex("#c84a3c"));
    R(x + w - 32, y + 10, 20, 22, hex("#e8705c"));
    spr("misc", "zzi", 0, x + w - 22, y + 24);
    text("\uBD80\uCE58\uC9C0 \uBABB\uD55C \uD3B8\uC9C0", x + 16, y + 10, hex("#8c6c48"), "m");
    wrap(l, w - 36, "s").forEach((s, i) => text(s.slice(0, Math.max(0, Math.floor(t * 40) - i * 22)), x + 16, y + 34 + i * 16, hex("#2c2430"), "s"));
    if (t > 1.2 && Math.floor(t * 2) & 1) text("\uB20C\uB7EC\uC11C \uB2EB\uAE30", VW / 2, y + h3 + 8, K2.dim, "m", 1);
  }
  var Shop = {
    tab: 0,
    scr: 0,
    open() {
      U.sel = 0;
      this.tab = 0;
    },
    tabs: ["\uCC44\uBE44", "\uBBF8\uB07C", "\uC5B4\uC885", "\uC190\uC9C8"],
    draw(g2, dt) {
      begin2();
      const v = S.v, x = 20, y = 22, w = VW - 40, h3 = VH - 44;
      R(0, 0, VW, VH, K2.ink, AL(0.55));
      panel(x, y, w, h3, 0.95);
      text("\uB9C9\uC21C\uB124 \uD3EC\uC7A5\uB9C8\uCC28", x + 14, y + 8, K2.pap, "l");
      spr("misc", "pearl", 0, x + w - 60, y + 17);
      text(v.coin, x + w - 50, y + 9, K2.gold, "s");
      this.tabs.forEach((s, i) => {
        const bx = x + 128 + i * 52, on5 = this.tab === i;
        const f3 = hot(bx, y + 6, 46, 18, () => {
          this.tab = i;
        });
        text(s, bx + 23, y + 9, on5 ? K2.ver : f3 ? K2.pap : K2.dim, "b", 1);
        if (on5) R(bx + 8, y + 25, 30, 1, K2.ver);
        if (f3 && !on5) R(bx + 8, y + 25, 30, 1, K2.dim);
      });
      const f2 = hot(x + w - 26, y + 6, 18, 18, () => g2.closeShop());
      text("\xD7", x + w - 17, y + 8, f2 ? K2.ver : K2.dim, "l", 1);
      R(x + 2, y + 30, w - 2, 1, K2.line);
      const by = y + 38;
      let info2 = null;
      if (this.tab === 0) Object.entries(RIG).forEach(([k, r3], i) => {
        const cw = (w - 40) / 3, cx = x + 14 + i * (cw + 6), on5 = v.rig === k, lv = v.lvl[k], lk = k === "anchor" && !v.fl.bd1 ? "\uB4F1\uB300\uC5D0\uC11C \uC5BB\uB294\uB2E4" : k === "harpoon" && !v.fl.bd2 ? "\uACBD\uB9E4\uC7A5\uC5D0\uC11C \uC5BB\uB294\uB2E4" : "";
        const f22 = hot(cx, by, cw, h3 - 74, () => {
          if (lk) {
            sfx("no", 0.4);
            return;
          }
          v.rig = k;
          g2.p.calc();
          sfx("reel", 0.6);
          save();
        });
        R(cx, by, cw, h3 - 74, on5 ? hex("#241c30") : K2.ink2, AL(0.9));
        R(cx, by, cw, 1, on5 ? K2.ver : f22 ? K2.pap : K2.line);
        sprR("misc", "ic_" + k, 0, cx + cw / 2, by + 38, 0, 2, lk ? hex("#1c2438") : WHITE);
        text(r3.n, cx + cw / 2, by + 68, on5 ? K2.ver : K2.pap, "l", 1);
        text("+" + (lv - 1), cx + cw / 2, by + 84, K2.gold, "m", 1);
        wrap(r3.d, cw - 16, "m").forEach((s, j) => text(s, cx + cw / 2, by + 100 + j * 12, K2.dim, "m", 1));
        text(lk || (on5 ? "\uC4F0\uB294 \uC911" : "\uACE0\uB974\uAE30"), cx + cw / 2, by + h3 - 92, on5 ? K2.ver : f22 ? K2.pap : K2.dim, "m", 1);
      });
      else if (this.tab === 1) {
        text(`\uAF42\uC740 \uBBF8\uB07C ${v.eq.length}/${v.slots}`, x + 14, by - 2, K2.dim, "m");
        const ks = Object.keys(PK), n2 = Math.floor((w - 150) / 34);
        ks.forEach((k, i) => {
          const cx = x + 14 + i % n2 * 34, cy = by + 14 + Math.floor(i / n2) * 34, own = v.perks.includes(k), on5 = v.eq.includes(k);
          const f22 = hot(cx, cy, 30, 30, () => {
            if (!own) return sfx("no", 0.4);
            if (on5) v.eq = v.eq.filter((q) => q !== k);
            else if (v.eq.length < v.slots) v.eq.push(k);
            else {
              sfx("no", 0.4);
              U.toast = { s: "\uBBF8\uB07C \uC790\uB9AC\uAC00 \uAF49 \uCC3C\uB2E4", t: 0, d: 1.4 };
              return;
            }
            g2.p.calc();
            save();
          });
          R(cx, cy, 30, 30, on5 ? hex("#3a1c28") : K2.ink2);
          R(cx, cy + 29, 30, 1, on5 ? K2.ver : f22 ? K2.pap : K2.line);
          if (f22) {
            R(cx, cy, 30, 1, K2.pap);
            info2 = k;
          }
          if (own) spr("misc", "ic_" + k, 0, cx + 15, cy + 15);
          else text("?", cx + 15, cy + 8, hex("#3a4860"), "s", 1);
        });
        const ix = x + w - 128;
        R(ix - 6, by, 1, h3 - 50, K2.line);
        if (info2) {
          const o = v.perks.includes(info2);
          if (o) sprR("misc", "ic_" + info2, 0, ix + 56, by + 34, 0, 2);
          text(o ? PK[info2].n : "\uC544\uC9C1 \uBAA8\uB974\uB294 \uBBF8\uB07C", ix + 56, by + 64, K2.pap, "b", 1);
          wrap(o ? PK[info2].d : "\uC2F8\uC6C0\uD130\uB97C \uBE44\uC6B0\uBA74 \uD558\uB098\uC529 \uACE0\uB97C \uC218 \uC788\uB2E4", 112, "m").forEach((s, j) => text(s, ix + 4, by + 84 + j * 13, K2.dim, "m"));
          if (o) text(v.eq.includes(info2) ? "\uB20C\uB7EC\uC11C \uBE7C\uAE30" : "\uB20C\uB7EC\uC11C \uAF42\uAE30", ix + 56, by + h3 - 66, K2.ver, "m", 1);
        }
      } else if (this.tab === 2) {
        [0, 1].forEach((i) => {
          const cx = x + 14 + i * 92, k = v.sk[i];
          const f22 = hot(cx, by, 86, 30, () => {
            this.slot = i;
          });
          const on5 = (this.slot || 0) === i;
          R(cx, by, 86, 30, K2.ink2);
          R(cx, by + 29, 86, 1, on5 ? K2.ver : f22 ? K2.pap : K2.line);
          text(`\uAE30\uC220 ${i + 1}`, cx + 34, by + 3, K2.dim, "t");
          text(k ? SK[k].n : "\uBE44\uC5B4 \uC788\uC74C", cx + 34, by + 14, k ? K2.pap : K2.dim, "m");
          if (k) spr("misc", "ic_" + k, 0, cx + 17, by + 15);
        });
        Object.entries(SK).forEach(([k, s], i) => {
          const cw = (w - 34) / 2, cx = x + 14 + i % 2 * (cw + 6), cy = by + 40 + Math.floor(i / 2) * 46, own = v.skO.includes(k), on5 = v.sk.includes(k);
          const f22 = hot(cx, cy, cw, 40, () => {
            if (!own) return sfx("no", 0.4);
            const j = this.slot || 0, o = v.sk.indexOf(k);
            if (o >= 0 && o !== j) v.sk[o] = v.sk[j];
            v.sk[j] = k;
            this.slot = 1 - j;
            save();
          });
          R(cx, cy, cw, 40, K2.ink2);
          R(cx, cy + 39, cw, 1, on5 ? K2.ver : f22 ? K2.pap : K2.line);
          if (own) {
            spr("misc", "ic_" + k, 0, cx + 19, cy + 19);
            text(s.n, cx + 38, cy + 4, on5 ? K2.ver : K2.pap, "b");
            text(s.c, cx + cw - 6, cy + 5, K2.sea, "m", 2);
            wrap(s.d, cw - 44, "m").slice(0, 2).forEach((q, j) => text(q, cx + 38, cy + 17 + j * 11, K2.dim, "m"));
          } else text("\uC544\uC9C1 \uBABB \uB09A\uC740 \uC5B4\uC885", cx + 14, cy + 13, hex("#4a5870"), "m");
        });
      } else {
        const L = [[`${RIG[v.rig].n} \uAC08\uAE30`, "ic_str", v.lvl[v.rig] - 1, 6, 80 + 70 * (v.lvl[v.rig] - 1), () => v.lvl[v.rig]++, "\uD53C\uD574 +16%"], ["\uB450\uAEBC\uC6B4 \uC6B0\uC758", "ic_heart", v.hpUp, 6, 70 + 55 * v.hpUp, () => {
          v.hpUp++;
          g2.p.calc();
          g2.p.hp += 15;
        }, "\uCD5C\uB300 \uCCB4\uB825 +15"], ["\uD070 \uAD6D\uADF8\uB987", "ic_broth", v.potM - 3, 3, 120 + 130 * (v.potM - 3), () => {
          v.potM++;
          g2.p.pot = v.potM;
        }, "\uAD6D\uBB3C \uD55C \uADF8\uB987 \uB354"]];
        L.forEach(([n2, ic, lv, mx, c, fn, d], i) => {
          const cy = by + 4 + i * 52, mxd = lv >= mx, ok = !mxd && v.coin >= c;
          const f22 = hot(x + 14, cy, w - 28, 46, () => {
            if (!ok) return sfx("no", 0.4);
            v.coin -= c;
            fn();
            sfx("save", 0.7);
            save();
          });
          R(x + 14, cy, w - 28, 46, K2.ink2);
          R(x + 14, cy + 45, w - 28, 1, f22 ? K2.pap : K2.line);
          spr("misc", ic, 0, x + 38, cy + 22);
          text(n2, x + 62, cy + 7, K2.pap, "b");
          text(d, x + 62, cy + 24, K2.dim, "m");
          for (let q = 0; q < mx; q++) R(x + 200 + q * 13, cy + 20, 10, 4, q < lv ? K2.ver : hex("#26344c"));
          if (mxd) text("\uB05D\uAE4C\uC9C0 \uC190\uBD24\uB2E4", x + w - 24, cy + 15, K2.dim, "m", 2);
          else {
            spr("misc", "pearl", 0, x + w - 58, cy + 22);
            text(c, x + w - 24, cy + 15, ok ? K2.gold : K2.dim, "s", 2);
          }
        });
      }
      text(I.touch ? "" : "\uBC29\uD5A5\uD0A4\uB85C \uACE0\uB974\uACE0 Enter", x + 14, y + h3 - 15, K2.dim, "t");
      nav();
    }
  };
  function pickUI(ks, t, fn) {
    begin2();
    const w = 128, n2 = ks.length, x0 = Math.round((VW - (w * n2 + 12 * (n2 - 1))) / 2);
    R(0, 0, VW, VH, K2.ink, AL(0.6 * Math.min(1, t * 5)));
    text("\uC5B4\uD68D", VW / 2, 34, K2.gold, "x", 1, K2.ink);
    text("\uBBF8\uB07C \uD558\uB098\uB97C \uACE0\uB978\uB2E4", VW / 2, 62, K2.dim, "m", 1);
    ks.forEach((k, i) => {
      const e = clamp(t * 4 - i * 0.35, 0, 1), y = 82 + Math.round((1 - e) * (1 - e) * 60), x = x0 + i * (w + 12);
      const f2 = hot(x, y, w, 122, () => t > 0.5 && fn(k));
      const yy = y - (f2 ? 4 : 0);
      R(x, yy, w, 122, K2.ink, AL(0.95 * e));
      R(x, yy, w, 2, f2 ? K2.ver : K2.line, AL(e));
      R(x, yy + 121, w, 1, K2.line, AL(e));
      if (e > 0.5) {
        sprR("misc", "ic_" + k, 0, x + w / 2, yy + 34 + Math.sin(W.t * 2 + i) * 1.5, 0, 2);
        text(PK[k].n, x + w / 2, yy + 62, f2 ? K2.ver : K2.pap, "b", 1);
        wrap(PK[k].d, w - 18, "m").forEach((s, j) => text(s, x + w / 2, yy + 82 + j * 12, K2.dim, "m", 1));
      }
    });
    nav();
  }

  // web/src/mark.js
  var INK = hex("#0a0e1a");
  var GO = hex("#ffcf6a");
  var HI = hex("#fff6d8");
  var DK = hex("#b8702c");
  var SEA = hex("#6ae8d8");
  var SD = hex("#1c7884");
  function bang(x, y, c = 0, ph = 0) {
    const t = W.rt * 1 + ph, b = Math.abs(Math.sin(t * 3.2)), sq = b < 0.18 ? 1 : 0;
    x = Math.round(x);
    y = Math.round(y - b * 5);
    const m2 = c ? SEA : GO, d = c ? SD : DK;
    rect(x - 4 - sq, y - 13 + sq, 8 + sq * 2, 10 - sq, INK);
    rect(x - 3 - sq, y - 14 + sq, 6 + sq * 2, 12 - sq, INK);
    rect(x - 3, y - 2, 6, 6, INK);
    rect(x - 2, y - 3, 4, 8, INK);
    rect(x - 3 - sq, y - 12 + sq, 6 + sq * 2, 5 - sq, m2, EM);
    rect(x - 2, y - 8, 4, 4, m2, EM);
    rect(x + 1, y - 12 + sq, 2, 7 - sq, d, EM);
    rect(x - 2, y - 12 + sq, 1, 5, HI, EM);
    rect(x - 2, y - 1, 4, 4, m2, EM);
    rect(x - 2, y - 1, 2, 1, HI, EM);
    rect(x + 1, y + 1, 1, 2, d, EM);
    const g2 = t * 0.5 % 1;
    if (g2 < 0.12) rect(x - 6, y - 15 + g2 * 60, 12, 1, HI, EMA(0.8));
  }
  var lay = (e) => e.t === "act3" || e.t === "table3" || e.t === "door3" || e.t === "frame3";
  function want(e) {
    const f2 = S.v.fl;
    if (e.off || e.gone) return 0;
    if (lay(e)) return e.use ? 1 : 0;
    if (e.t === "catch" || e.t === "rest") return e.use ? 1 : 0;
    if (e.t === "npc") return f2["npc_" + e.id] ? 0 : 1;
    if (e.t === "crack" || e.t === "lid") return 2;
    if (e.t === "bell") return !e.done && !(e.r > 0) ? 2 : 0;
    if (e.t === "gen") return !(e.t_ > 0) ? 2 : 0;
    if (e.t === "valve") return e.t_ > 0 ? 0 : 1;
    return 0;
  }
  var HT2 = { catch: 62, rest: 34, npc: 72, crack: 0, bell: 26, gen: 50, flow: 0, lid: 12, valve: 46, table3: 36, frame3: 88, door3: 76, act3: 70 };
  var TG = [];
  W.tag = (x, y, s) => TG.push([x, y, s]);
  function tags() {
    for (const [x, y, s] of TG) {
      const w = tw(s, "m") + 12, X6 = Math.round(clamp(x - w / 2, 6, VW - w - 6)), Yy = Math.round(Math.max(38, y));
      rect(X6, Yy, w, 15, INK, AL(0.86));
      rect(X6, Yy + 14, w, 1, GO);
      rect(Math.round(x) - 1, Yy + 15, 3, 2, GO);
      text(s, X6 + w / 2, Yy + 2, HI, "m", 1);
    }
    TG.length = 0;
  }
  var DO = { gen: (e) => !(e.t_ > 0) && "\uACF5\uACA9 \uC138 \uBC88\uC73C\uB85C \uCF1C\uAE30", bell: (e) => !e.done && !(e.r > 0) && "\uACF5\uACA9\uC774\uB098 \uB09A\uC2EF\uC904\uB85C \uC6B8\uB9AC\uAE30", crack: () => "\uC5EC\uB7EC \uBC88 \uACF5\uACA9\uD574 \uBD80\uC218\uAE30", lid: () => "\uC704\uC5D0\uC11C \uACF5\uACA9\uD574 \uBD80\uC218\uAE30" };
  function tip() {
    const p = W.P;
    if (!p || p.st === "cut") return;
    for (const e of W.ents) {
      const f2 = DO[e.t];
      if (!f2 || e.gone || e.off) continue;
      const x = e.t === "lid" ? e.x + (e.n || 6) * 8 : e.x;
      if (Math.abs(p.x - x) > (e.t === "lid" ? 70 : 62) || Math.abs(p.y - e.y) > (e.t === "bell" ? 110 : 64)) continue;
      const s = f2(e);
      if (s) {
        W.tag(x - W.cx, e.y - W.cy - (e.t === "bell" ? 46 : e.t === "crack" ? (e.n || 5) * 8 + 30 : e.t === "lid" ? 34 : 72), s);
        break;
      }
    }
  }
  function marks() {
    if (!W.arena && !W.B) tip();
    if (W.arena || W.B) return;
    const p = W.P;
    let far = null;
    for (const e of W.ents) {
      const k = want(e);
      if (!k) continue;
      const wx = e.t === "lid" ? e.x + (e.n || 6) * 8 : e.x;
      const h3 = e.t === "crack" || e.t === "flow" ? (e.n || e.h || 5) * 16 * 0.5 + 6 : e.t === "act3" ? (e.th || 62) + 8 : HT2[e.t] || 60;
      const x = wx - W.cx, y = e.y - W.cy - h3;
      if (x > -6 && x < VW + 6 && y > -30 && y < VH + 30) {
        if (e === W.near) continue;
        if (k === 2 && Math.abs(e.x - p.x) > 330) continue;
        bang(x, Math.max(40, y), 0, e.x * 0.013);
      } else if (k === 1 && lay(e)) {
        const d = Math.abs(e.x - p.x);
        if (!far || d < far.d) far = { d, x: e.x, y: e.y };
      }
    }
    const gh = W.gh;
    if (gh && W.t - gh.t < 9 && !(gh.e.t_ > 0) && !gh.e.done) {
      const gx2 = gh.x - W.cx;
      if (gx2 < -6 || gx2 > VW + 6) far = { x: gh.x, y: gh.y };
    }
    if (far) {
      const L = far.x < W.cx + VW / 2, x = L ? 14 : VW - 14, y = clamp(far.y - W.cy - 40, 60, VH - 110), b = Math.sin(W.rt * 6) * 2 * (L ? -1 : 1);
      for (let i = 0; i < 7; i++) {
        const q = L ? x + i - 3 + b : x - i + 3 + b;
        rect(q - (L ? 0 : 1), y - i - 1, 2, i * 2 + 3, INK);
      }
      for (let i = 0; i < 6; i++) {
        const q = L ? x + i - 3 + b : x - i + 3 + b;
        rect(q, y - i, 1, i * 2 + 1, GO, EM);
      }
      bang(L ? x + 13 : x - 13, y + 4, 0);
    }
  }
  var NM = { atk: "\uACF5\uACA9", dash: "\uB300\uC2DC", jump: "\uC810\uD504", hook: "\uB09A\uC2EF\uC904", s1: "\uAE30\uC220 1", s2: "\uAE30\uC220 2", heal: "\uAD6D\uBB3C" };
  var sel = "dash";
  function editUI(g2) {
    const w = VW, h3 = VH, o = S.o, R2 = rect;
    R2(0, 0, w, h3, INK, AL(0.82));
    for (let x2 = 0; x2 < w; x2 += 20) R2(x2, 0, 1, h3, K2.line, AL(0.22));
    for (let y = 0; y < h3; y += 20) R2(0, y, w, 1, K2.line, AL(0.22));
    text("\uB2E8\uCD94\uB97C \uB04C\uC5B4\uC11C \uD3B8\uD55C \uC790\uB9AC\uC5D0 \uB450\uC138\uC694", w / 2, 16, K2.pap, "b", 1);
    const B = I.btn.filter((b) => NM[b.n]);
    for (const k in I.t) {
      const q = I.t[k];
      if (!q.ui) continue;
      if (q.g === void 0) {
        let b = null, bd = 1.6;
        for (const e of B) {
          const d = Math.hypot(q.x - e.x, q.y - e.y) / e.r;
          if (d < bd) {
            bd = d;
            b = e;
          }
        }
        q.g = b ? b.n : "";
        if (b) {
          sel = b.n;
          q.ox = b.x - q.x;
          q.oy = b.y - q.y;
        }
      }
      if (q.g) {
        const b = B.find((b2) => b2.n === q.g);
        o.pos ?? (o.pos = {});
        const cur2 = o.pos[q.g] || [0, 0, b.r / o.btn];
        o.pos[q.g] = [clamp(w - q.x - q.ox, 16, w - 90), clamp(h3 - q.y - q.oy, 16, h3 - 30), cur2[2]];
        layout();
      }
    }
    for (const b of I.btn) {
      if (!NM[b.n]) continue;
      const on5 = b.n === sel;
      blit("ring", Math.round(b.x - b.r), Math.round(b.y - b.r), b.r * 2, b.r * 2, 64, 0, 64, 64, 0, on5 ? K2.ver : K2.ink2, AL(0.55));
      blit("ring", Math.round(b.x - b.r), Math.round(b.y - b.r), b.r * 2, b.r * 2, 0, 0, 64, 64, 0, on5 ? K2.gold : K2.pap, AL(1));
      text(NM[b.n], b.x, b.y - 6, K2.pap, "s", 1, INK);
    }
    const hit2 = (x2, y, ww, s, f2, on5) => {
      R2(x2, y, ww, 22, on5 ? K2.verd : K2.ink2, AL(0.96));
      R2(x2, y + 21, ww, 1, on5 ? K2.ver : K2.line);
      text(s, x2 + ww / 2, y + 4, K2.pap, "s", 1);
      for (const [tx, ty] of I.taps) if (tx >= x2 && tx <= x2 + ww && ty >= y - 2 && ty <= y + 24) {
        sfx("ui", 0.5);
        f2();
        saveOpt();
        I.taps.length = 0;
        return;
      }
    };
    let x = 16;
    Object.keys(POS).forEach((k) => {
      hit2(x, 36, 56, k, () => {
        o.pre = k;
        o.pos = null;
        layout();
      }, o.pre === k && !o.pos);
      x += 62;
    });
    const sz = (d) => () => {
      const b = I.btn.find((b2) => b2.n === sel);
      o.pos ?? (o.pos = {});
      const c = o.pos[sel] || [w - b.x, h3 - b.y, b.r / o.btn];
      o.pos[sel] = [w - b.x, h3 - b.y, clamp(c[2] + d, 12, 44)];
      layout();
    };
    text(NM[sel] + " \uD06C\uAE30", 16, 70, K2.dim, "s");
    hit2(84, 66, 28, "\uFF0D", sz(-2));
    hit2(118, 66, 28, "\uFF0B", sz(2));
    hit2(16, 98, 130, "\uB450 \uBC88 \uBC00\uC5B4 \uB300\uC2DC  " + (o.flick ? "\uCF2C" : "\uB054"), () => {
      o.flick = o.flick ? 0 : 1;
    }, o.flick);
    hit2(16, h3 - 40, 130, "\uB2E4 \uB410\uC5B4\uC694", () => {
      g2.edit = 0;
      U.sel = 0;
      saveOpt();
    }, 1);
    if (I.p.pause) {
      g2.edit = 0;
      I.p.pause = 0;
    }
    I.taps.length = 0;
  }

  // web/src/mobs.js
  var MD = { goby: { hp: 34, w: 13, h: 26, dmg: 10, spd: 52, po: 8, pearl: 2 }, gull: { hp: 24, w: 12, h: 20, dmg: 9, spd: 120, po: 4, fly: 1, pearl: 2, oy: 10 }, crab: { hp: 58, w: 16, h: 28, dmg: 14, spd: 34, po: 40, pearl: 4, heavy: 0 }, puffer: { hp: 20, w: 11, h: 20, dmg: 18, spd: 44, po: 1, fly: 1, pearl: 2, oy: 14 }, gal: { hp: 78, w: 11, h: 50, dmg: 15, spd: 60, po: 26, pearl: 6 }, jelly: { hp: 28, w: 13, h: 26, dmg: 12, spd: 14, po: 12, fly: 1, pearl: 3, oy: 22 }, ray: { hp: 36, w: 16, h: 16, dmg: 9, spd: 80, po: 10, fly: 1, pearl: 3, oy: 12 }, angler: { hp: 140, w: 22, h: 38, dmg: 20, spd: 32, po: 60, pearl: 9, heavy: 1 }, seah: { hp: 58, w: 12, h: 42, dmg: 16, spd: 70, po: 22, fly: 1, pearl: 5, oy: 4 }, hooker: { hp: 72, w: 10, h: 54, dmg: 15, spd: 128, po: 18, pearl: 6 } };
  var MSTR = { goby_walk: 19.3, crab_walk: 15, crabn_walk: 15, gal_walk: 28.9, angler_walk: 20.9, hooker_run: 67.4 };
  var REC = /* @__PURE__ */ new Set(["bite", "snap", "slash", "slash2", "shoot", "land", "guard", "leap"]);
  var PX = ["#fff2d8", "#ffffff"].map((x) => hex(x));
  var soul = (x, y, w) => {
    const n2 = w > 15 ? 3 : 2;
    for (let i = 0; i < n2; i++) W.ents.push({ t: "soul", x: x + rnd(-w, w), y, k: -0.35 - i * 0.16, sd: rnd(6), vx: rnd(-14, 14), step(dt) {
      this.k += dt;
      if (this.k > 0) {
        this.y -= (40 + this.k * 260) * dt;
        this.x += (this.vx + Math.sin(this.k * 7 + this.sd) * 26) * dt;
        if (Math.random() < 0.5) part(this.x, this.y + 6, rnd(-8, 8), rnd(10, 40), 0.5, hex(Math.random() < 0.5 ? "#a8f0e4" : "#ffffff"), 4, 60, 2);
      }
      if (this.k > 1.7) this.gone = 1;
    }, draw() {
      if (this.k < 0) return;
      const a = Math.min(1, this.k * 5, (1.7 - this.k) * 2);
      sprR("misc", "mack", Math.floor(this.k * 16 + this.sd) % nf("misc", "mack"), Math.round(this.x - W.cx), Math.round(this.y - W.cy), -1.5 + Math.sin(this.k * 7 + this.sd) * 0.25, 1, WHITE, EMA(0.85 * a));
      light2(this.x, this.y, 36, [0.5, 1, 0.9], 0.7 * a);
    } });
  };
  var Mob = class {
    constructor(t, x, y, o = {}) {
      const d = MD[t];
      this.t = t;
      this.d = d;
      const ch2 = +W.lv.id[0] || 1, sc = 1.08 + 0.52 * (ch2 - 1);
      Object.assign(this, { x, y, w: d.w, h: d.h, vx: 0, vy: 0, face: -1, st: "idle", s: 0, an: "idle", at: 0, ad: 0.8, al: 1, inv: 0, fl: 0, seed: rnd(100), hv: !!d.heavy, heavy: d.heavy, fly: d.fly, sq: 0, cd: rnd(0.4, 1.2), pc: 0, kb: 0, bl: 0 });
      this.hp = this.hpM = d.hp * sc * (o.el ? 1.8 : 1);
      this.dm = d.dmg * (1.08 + 0.4 * (ch2 - 1)) * (o.el ? 1.25 : 1);
      this.el = o.el;
      if (o.coat) {
        this.coat = o.coat;
        this.cp = this.cpM = o.coat === "shell" ? 52 : 40;
      }
      this.x0 = x;
      this.y0 = y;
      if (t === "crab") this.shell = 1;
      this.anim(this.fly ? "fly" : "idle", 0.8, 1);
      if (o.pop) {
        this.st = "pop";
        this.s = 0;
        this.inv = 0.35;
        for (let i = 0; i < 5; i++) fx("splash", x + rnd(-16, 16), y - rnd(0, 30), { d: 0.4 });
      }
    }
    anim(n2, d = 0.6, l = 0) {
      const k = this.key(n2);
      if (!D.at[AT(k)][k]) n2 = this.fly ? "fly" : D.at[AT(this.key("idle"))][this.key("idle")] ? "idle" : "walk";
      if (this.an === n2 && l) return;
      this.an = n2;
      this.at = 0;
      this.ad = d;
      this.al = l;
    }
    key(n2) {
      return (this.t === "crab" && !this.shell ? "crabn" : this.t) + "_" + n2;
    }
    go(s) {
      this.st = s;
      this.s = 0;
      this.b = 0;
      this.tH = null;
    }
    get aw() {
      const p = W.P;
      return !p.dead && p.st !== "cut" && !this.out && (this.ar && this.ar === W.arena || this.seen(40) && dist(p.x, p.y, this.x, this.y) < (this.fly ? 330 : 270));
    }
    /** 화면 안에 몸이 보이는가. 안 보이는 데서는 덤비지 않는다 */
    seen(q = 0) {
      const c = W.cam;
      return this.x > c.x - q && this.x < c.x + VW + q && this.y > c.y - q && this.y - this.h < c.y + VH + q;
    }
    /** 전투 구역이 닫히면 그 바깥 것들은 싸움에 끼지 못한다: 때리지도 맞지도 않는다 */
    get out() {
      const a = W.arena;
      return !!a && this.ar !== a && !this.boss && (this.x < a.x - 2 || this.x > a.x + a.w + 2 || this.y > a.y + 70 || this.y < a.y - 430);
    }
    token() {
      if (this.out || !this.seen(-4)) return false;
      if (W.tok >= diff().tok + (W.arena && +W.lv.id[0] > 2 ? 1 : 0)) return false;
      W.tok++;
      this.tk = 1;
      return true;
    }
    untk() {
      if (this.tk) {
        this.tk = 0;
        W.tok = Math.max(0, W.tok - 1);
      }
    }
    stun(t) {
      this.untk();
      this.st = "stun";
      this.s = 0;
      this.sT = t;
      this.anim("hurt", clamp(t, 0.3, 0.8));
    }
    parried() {
      this.stun(1.15);
      this.vx = -this.face * 170;
      this.vy = this.fly ? 0 : -120;
      this.pv = 1.4;
      if (this.shell) this.popShell();
    }
    popShell() {
      this.shell = 0;
      fx("boom", this.x, this.y - 18, { d: 0.3, s: 0.7 });
      burst(this.x, this.y - 18, 16, 260, ["#4c8080", "#9a4c2c", "#8cb8a4"].map((q) => hex(q)), { z: 4, life: 0.7 });
      sfx("clank", 0.9);
      shake(0.3);
      this.w = 14;
      this.h = 20;
    }
    onHook(p) {
      if (this.shell) {
        this.popShell();
        this.stun(1);
        this.vx = sgn(p.x - this.x) * 150;
        return false;
      }
      return true;
    }
    /** 겉막: 껍데기(복어·고래로 깨짐), 물막(뱀장어로 터짐). 맨칼로도 오래 치면 벗겨진다 */
    coatHit(h3, hx, hy) {
      const c = this.coat, ok = c === "shell" ? ["puffer", "whale"] : ["eel", "whale"], hv = ok.includes(h3.sk) || h3.tag === "kick" && c === "shell" && h3.hv;
      const p = hv ? 999 : h3.tag === "line" ? 0 : h3.hv || ["iai", "slam", "dive", "pierce"].includes(h3.tag) ? 34 : h3.fin ? 20 : 11;
      this.cp -= p;
      if (this.cp <= 0) {
        this.coat = null;
        this.fl = 0.16;
        fx("boom", this.x, this.y - this.h / 2, { d: 0.34, s: 0.9, l: c === "shell" ? [1, 0.7, 0.3] : [0.4, 0.9, 1] });
        burst(this.x, this.y - this.h / 2, 22, 280, (c === "shell" ? ["#c8b48c", "#6c5a48", "#fff0c8"] : ["#8cf0f0", "#ffffff", "#3cb0d0"]).map((q) => hex(q)), { z: 3, life: 0.7 });
        sfx(c === "shell" ? "break" : "splash", hv ? 0.8 : 0.6);
        stop2(hv ? 0.13 : 0.07);
        shake(0.4);
        this.pc = 0;
        this.stun(hv ? 1.7 : 0.9);
        this.pv = hv ? 1.7 : 0;
        num(this.x, this.y - this.h - 16, hv ? "\uD30C\uC0AD!" : "\uBC97\uACA8\uC9D0", 1);
        return hv;
      }
      if (h3.tag !== "line") {
        sfx(c === "shell" ? "clank" : "splash", 0.4, 1.2);
        fx("hit", hx, hy, { d: 0.12, s: 0.8 });
        stop2(0.03);
        this.cw = 0.12;
        num(this.x, this.y - this.h - 6, Math.max(1, Math.round(h3.dmg * 0.45)));
        this.hp = Math.max(1, this.hp - h3.dmg * 0.45);
      }
      return false;
    }
    hurt(h3, hx, hy) {
      if (this.out) return false;
      if (this.dead || this.st === "pop") return false;
      const f2 = sgn(this.x - W.P.x);
      if (this.coat && !this.coatHit(h3, hx, hy)) {
        W.P.onHit(this, h3, 1, 0);
        return;
      }
      if (["mack", "whale"].includes(h3.sk)) this.wet = 5;
      let d = h3.dmg;
      if (this.wet > 0 && h3.tag === "zap") {
        d *= 1.9;
        this.pc += 20;
        burst(hx, hy, 10, 220, [hex("#a8f8ff"), hex("#ffffff")], { k: 3, life: 0.3 });
      }
      if (!this.heavy && (h3.lau || h3.spk || !W.P.gr && !this.fly && !this.gr && h3.tag === "melee")) {
        if (h3.lau) {
          this.jg = 0.9;
          this.gr = 0;
        } else this.jg = 0.55;
        if (h3.spk) this.spk = 1;
      }
      let cr = h3.tag !== "line" && h3.tag !== "zap" && Math.random() < 0.07 + (has("tooth") ? 0.16 : 0);
      if (this.st === "stun") {
        d *= 1.2;
        cr = cr || this.pv > 0 && h3.tag === "melee";
      }
      if (this.shell && sgn(W.P.x - this.x) === this.face && this.st !== "stun" && !["slam", "burst", "whale", "kick", "zap", "dive"].includes(h3.tag)) {
        d *= 0.12;
        cr = false;
        sfx("clank", 0.6);
        fx("hit", hx, hy, { d: 0.12 });
        this.vx = f2 * 40;
        this.hp -= d;
        num(this.x, this.y - this.h - 4, Math.max(1, Math.round(d)));
        stop2(0.03);
        if (h3.tag === "melee") W.P.vx = -W.P.face * 70;
        if (this.hp <= 0) this.kill(h3);
        return;
      }
      if (this.t === "gal" && this.st === "idle" && h3.tag === "melee" && sgn(W.P.x - this.x) === this.face && Math.random() < 0.42) {
        this.go("guard");
        this.anim("guard", 0.4);
        sfx("clank", 0.7);
        fx("parry", hx, hy, { d: 0.16 });
        stop2(0.05);
        W.P.vx = -W.P.face * 110;
        return;
      }
      if (cr) d *= 1.75;
      d *= rnd(0.93, 1.07);
      d = Math.max(1, Math.round(d));
      this.hp -= d;
      this.fl = 0.09;
      this.pc += h3.pos;
      num(this.x, this.y - this.h - 6, d, cr ? 1 : h3.tag === "zap" ? 3 : 0);
      W.P.onHit(this, h3, d, cr);
      if (h3.tag === "melee" && has("barb")) {
        this.bl++;
        if (this.bl >= 5) {
          this.bl = 0;
          W.cb.later(0.12, () => {
            if (!this.dead) {
              const q = Math.round(W.P.dmg(26));
              this.hp -= q;
              num(this.x, this.y - this.h - 14, q, 2);
              burst(this.x, this.y - this.h / 2, 16, 220, ["#ff5a4c", "#a01830"].map((z3) => hex(z3)), { life: 0.5 });
              sfx("stab", 0.7);
              if (this.hp <= 0) this.kill(h3);
            }
          });
        }
      }
      const big2 = h3.fin || h3.hv;
      fx(big2 ? "hitb" : "hit", hx, hy, { d: big2 ? 0.2 : 0.14, r: rnd(TAU), s: (big2 ? 0.78 : 0.72) * (cr ? 1.25 : 1), l: big2 ? [0.6, 0.42, 0.2] : [0.24, 0.42, 0.4], lr: big2 ? 92 : 56, m: EM });
      burst(hx, hy, big2 ? 14 : 7, big2 ? 330 : 210, h3.col ? h3.col.map ? h3.col.map((c) => typeof c === "string" ? hex(c) : c) : PX : PX, { k: 3, life: 0.32, dir: f2 > 0 ? -0.35 : Math.PI + 0.35, spr: 1.7 });
      burst(hx, hy, big2 ? 9 : 4, big2 ? 210 : 150, [hex("#ffe8c8"), hex("#c84a50")], { life: 0.6, z: 2 });
      if (big2 && h3.tag !== "shot") fx("cross", hx, hy, { d: 0.26, s: 0.72, r: rnd(-0.7, 0.7), m: EM, l: [0.6, 0.9, 0.8], lr: 110 });
      this.sq = big2 ? 0.2 : 0.12;
      if (h3.tag !== "line") {
        sfx(h3.tag === "shot" ? "hit" : big2 ? "hitb" : "hit", big2 ? 0.9 : 0.7);
        const ps = h3.tag === "shot" || h3.tag === "zap";
        stop2(ps ? 0.018 : big2 ? h3.hv ? 0.15 : 0.11 : 0.06);
        shake(big2 ? 0.42 : 0.18, f2 * (big2 ? 2.2 : 1.2), h3.hv ? 0.8 : 0);
        if (!ps) {
          sfx("thud", big2 ? 0.85 : 0.4, big2 ? 0.8 : 1.15);
          vib(big2 ? 26 : 9);
          if (big2) slow(0.4, 0.05);
        }
        if (cr) {
          sfx("crit", 0.6);
          W.cam.z = 1.03;
        }
      }
      if ((h3.lau || h3.spk || this.jg > 0) && !this.heavy && this.t !== "puffer" && this.hp > 0) {
        this.pc = 0;
        const pv = this.pv;
        this.stun(h3.lau ? 0.95 : 0.7);
        this.pv = pv;
        this.vx = h3.spk ? f2 * 110 : h3.lau ? W.P.vx * 0.2 + f2 * 14 : f2 * 12;
        this.vy = h3.spk ? 470 : h3.lau ? this.fly ? -150 : -430 : Math.min(-95, h3.ky || 0);
        return;
      }
      const he = this.heavy || this.pc < this.d.po;
      if (this.t === "puffer") {
        if (this.lit) {
          this.vx = (h3.kx || f2 * 200) * 1.2;
          this.hp = 1;
          return;
        }
        this.lit = 1;
        this.go("lit");
        this.vx = (h3.kx || f2 * 200) * 1.5 + f2 * 60;
        this.vy = -150;
        this.anim("big", 0.2, 1);
        if (this.hp > 0) this.hp = 1;
        return;
      }
      if (!he || !this.heavy && this.d.po < 12 || big2 && !this.heavy) {
        if (this.pc >= this.d.po || big2 || this.d.po < 12) {
          this.pc = 0;
          const t = this.st === "stun" ? Math.max(this.sT - this.s, 0.3) : big2 ? 0.5 : 0.26;
          if (this.st !== "tell" || this.pc >= 0) {
            const pv = this.pv;
            this.stun(t);
            this.pv = pv;
          }
        }
        this.vx = (h3.kx || 0) * (this.heavy ? 0.25 : 1.25);
        if (big2 && this.gr) for (let i = 0; i < 4; i++) fx("dust", this.x - f2 * rnd(0, 12), this.y - 2, { d: 0.36, vx: f2 * rnd(20, 90) });
        if (h3.ky) this.vy = h3.ky;
        if (this.fly) this.vy *= 0.6;
      } else if (this.heavy && this.pc >= this.d.po) {
        this.pc = 0;
        this.stun(1.1);
      } else this.vx += f2 * 14;
      if (this.hp <= 0) this.kill(h3);
    }
    kill(h3) {
      if (this.dead) return;
      this.dead = 1;
      this.untk();
      const f2 = sgn(this.x - W.P.x);
      this.dt = 0;
      this.vx = f2 * rnd(150, 260) * (h3?.fin ? 1.5 : 1);
      this.vy = -rnd(170, 280);
      this.rot = 0;
      sfx("kill", 0.8);
      stop2(0.1);
      vib(22);
      if (W.arena && !W.mobs.some((m2) => m2 !== this && !m2.dead) && !W.B) {
        slow(0.3, 0.3);
        W.cam.z = 1.035;
      }
      W.P.onKill(this);
      burst(this.x, this.y - this.h / 2, 18, 260, [hex("#fff2d8"), hex("#d84c48"), hex("#5ae0d8")], { life: 0.7, z: 3 });
      const n2 = Math.round(this.d.pearl * (+W.lv.id[0] > 2 ? 0.6 : 1) * (has("can") ? 1.6 : 1) * (this.el ? 2 : 1));
      for (let i = 0; i < n2; i++) W.ents.push(W.cb.coin(this.x, this.y - this.h / 2));
      soul(this.x, this.y - this.h / 2, this.w);
      if (this.lure) this.lure = 0;
      W.cb.killed && W.cb.killed(this);
    }
    drawCoat(x, y) {
      const c = this.coat, k = clamp(this.cp / this.cpM, 0, 1), w = this.w + 9, h3 = this.h / 2 + 8, cy = y - this.h / 2 - 2, j = this.cw > 0 ? Math.floor(W.rt * 50) & 1 ? 2 : -2 : 0, n2 = c === "shell" ? 18 : 34;
      for (let i = 0; i < n2; i++) {
        const a = i / n2 * TAU + (c === "shell" ? 0 : W.t * 0.7), r3 = 1 + (c === "shell" ? 0 : Math.sin(W.t * 3 + i * 0.8) * 0.04), X6 = Math.round(x + j + Math.cos(a) * w * r3), Y6 = Math.round(cy + Math.sin(a) * h3 * r3);
        if (c === "shell") {
          if (i * 7 % n2 / n2 > k + 0.12) continue;
          const z3 = 5 + i * 5 % 3;
          rect(X6 - 3, Y6 - 3, z3 + 1, z3 + 1, hex("#2c2228"));
          rect(X6 - 2, Y6 - 2, z3 - 1, z3 - 1, hex(["#8c7a64", "#a89478", "#6c5c50"][i % 3]));
          rect(X6 - 2, Y6 - 2, z3 - 2, 1, hex("#e0d0ac"));
          rect(X6, Y6, 1, 1, hex("#3a2c30"));
        } else {
          const hi2 = Math.sin(a + 2.2) > 0.6;
          rect(X6, Y6, 2, 2, hex(hi2 ? "#ffffff" : "#7ce4f0"), EMA(0.45 + 0.5 * k));
        }
      }
      if (c !== "shell") light2(this.x, this.y - this.h / 2, 50, [0.4, 0.9, 1], 0.5);
    }
    hx() {
      return this.x;
    }
    hy() {
      return this.y - this.h * 0.5;
    }
    /** 부딪힘은 약하게, 공격은 또렷하게 */
    atk(b, k = 1, o = {}) {
      return foe(b, { dmg: this.dm * k, x: this.x, src: this, parry: 1, ...o });
    }
    glint(o, c) {
      if (this.tH !== null && this.tH < 0.27 && !this.gl) {
        this.gl = 1;
        const [x, y] = o;
        fx("hit", x, y, { d: 0.22, s: 0.8, c: hex(c ? "#ff5040" : "#ffd84c"), m: rgb(1, 1, 0, 1), l: c ? [1, 0.2, 0.2] : [1, 0.8, 0.3], lr: 60 });
        sfx(c ? "warn" : "glint", 0.45);
      }
    }
    step(dt) {
      const sd = MSTR[this.key(this.an)];
      if (sd) {
        const v = this.lx === void 0 ? 0 : (this.x - this.lx) * this.face;
        this.at += v / sd * this.ad;
      } else this.at += dt;
      this.lx = this.x;
      if (this.tn > 0) this.tn -= dt / 0.12;
      if (this.fd === void 0) this.fd = this.face;
      if (this.fd !== this.face) {
        this.fd = this.face;
        if (this.st === "idle") this.tn = 1;
      }
      if (!this.al && this.at >= this.ad && REC.has(this.an) && this.st !== "leap" && !this.dead) this.anim(this.fly ? "fly" : "idle", 1.2, 1);
      this.s += dt;
      this.inv -= dt;
      this.fl -= dt;
      this.cd -= dt;
      if (this.pv > 0) this.pv -= dt;
      this.pc = Math.max(0, this.pc - dt * 7);
      if (this.dead) {
        this.dt += dt;
        this.vy += 900 * dt;
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.rot += this.vx * 0.045 * dt;
        if (Math.random() < 0.4) part(this.x, this.y - this.h / 2, rnd(-20, 20), rnd(-20, 20), 0.4, PX[0], 1, 0, 3);
        if (this.dt > 0.42) {
          fx("dust", this.x, this.y - this.h / 2, { d: 0.4, s: 1.8 });
          for (let i = 0; i < 4; i++) fx("dust", this.x + rnd(-14, 14), this.y - this.h / 2 + rnd(-14, 14), { d: 0.4 });
          this.gone = 1;
        }
        return;
      }
      if (this.out) {
        if (this.st !== "idle" && this.st !== "wait" && !["pop", "hid", "rum", "sink"].includes(this.st)) {
          this.go("idle");
          this.anim(this.fly ? "fly" : "idle", 1.2, 1);
        }
        this.untk();
        this.tH = null;
        this.pull = null;
        this.lit = 0;
        this.vx = 0;
        this.cd = Math.max(this.cd, 0.6);
        if (!this.fly) {
          this.vy = Math.min(560, this.vy + 1200 * dt);
          const g2 = moveY(this, this.vy * dt + 1);
          if (g2 > 0) {
            this.vy = 0;
            this.gr = 1;
          }
        } else this.vy = 0;
        return;
      }
      if (this.ar) {
        const a = this.ar;
        this.x = clamp(this.x, a.x + 12, a.x + a.w - 12);
        if (this.fly) this.y = clamp(this.y, a.y - 190, a.y - 6);
        else if (this.y > a.y + 40) {
          this.y = a.y - 4;
          this.vy = 0;
        }
      }
      if (this.wet > 0) {
        this.wet -= dt;
        if (Math.random() < dt * 9) part(this.x + rnd(-this.w, this.w), this.y - rnd(4, this.h), 0, 20, 0.4, hex("#8ce8f0"), 0, 260);
      }
      if (this.cw > 0) this.cw -= dt;
      if (this.thr > 0) {
        this.thr -= dt;
        hit({ x: this.x - this.w - 4, y: this.y - this.h, w: this.w * 2 + 8, h: this.h, dmg: W.P.dmg(22), pos: 20, kx: sgn(this.vx) * 200, ky: -160, tag: "kick", fin: 1 }, this.thS ?? (this.thS = /* @__PURE__ */ new Set([this])));
        if (this.wh || this.thr <= 0 || this.gr && this.thr < 0.5) {
          if (this.wh) {
            shake(0.35, sgn(this.vx) * 2, 0);
            sfx("thud", 0.8);
            this.hp -= W.P.dmg(16);
            this.fl = 0.1;
            if (this.hp <= 0) this.kill({ fin: 1 });
          }
          this.thr = 0;
          this.thS = null;
        }
      }
      if (this.pull) {
        const P = W.P;
        if (P.st === "pull" && P.pl === this && !P.dead) return;
        this.pull = null;
        this.stun(0.25);
      }
      if (this.st === "pop") {
        if (this.s > 0.35) this.go("idle");
        return;
      }
      if (this.st === "stun") {
        this.vx = damp(this.vx, 0, this.fly ? 4 : 3.4, dt);
        if (this.fly) {
          this.vy = damp(this.vy, 0, 4, dt);
        }
        if (this.s > this.sT && (this.fly || this.gr || this.s > this.sT + 0.6)) {
          this.go("idle");
          this.cd = Math.max(this.cd, 0.25);
          this.anim(this.fly ? "fly" : "idle", 0.8, 1);
        }
      } else if (!this.lit) {
        AI[this.t].call(this, dt, W.P);
      } else AI.lit.call(this, dt);
      if (this.dead) return;
      this.free_(dt);
      if (this.fly) {
        const s = boxHit(this.x + this.vx * dt - this.w, this.y - this.h, this.x + this.vx * dt + this.w, this.y);
        if (s) {
          if (this.st === "dive" || this.lit) this.bump = 1;
          this.vx *= -0.3;
        } else this.x += this.vx * dt;
        if (boxHit(this.x - this.w, this.y + this.vy * dt - this.h, this.x + this.w, this.y + this.vy * dt)) {
          if (this.st === "dive" || this.lit) this.bump = 1;
          this.vy *= -0.3;
        } else this.y += this.vy * dt;
      } else {
        if (this.jg > 0) this.jg -= dt;
        this.vy = Math.min(560, this.vy + (this.jg > 0 && this.vy > -60 ? 430 : 1200) * dt);
        const wx = moveX(this, this.vx * dt);
        this.wh = wx;
        if (this.hopT > 0) this.hopT -= dt;
        else if (wx && this.gr && !this.dead && !this.heavy && !["stun", "hurt", "tell", "rec", "wait", "pop"].includes(this.st) && Math.abs(this.x - W.P.x) < 420) {
          for (let q = 1; q < 4; q++) if (!solid(this.x + wx * (this.w + 6), this.y - q * 16 - 5)) {
            this.vy = -[0, 290, 370, 440][q];
            this.gr = 0;
            this.hopT = 0.7;
            fx("dust", this.x, this.y, { d: 0.35 });
            break;
          }
        }
        const g2 = moveY(this, this.vy * dt + (this.gr && this.vy >= 0 ? 1 : 0));
        if (g2 > 0) {
          if (this.spk) {
            this.spk = 0;
            this.jg = 0;
            sfx("slam", 0.6);
            sfx("thud", 0.8);
            shake(0.4, 0, 1.4);
            vib(24);
            fx("ring", this.x, this.y - 3, { d: 0.3, s: 1.3 });
            for (let i = 0; i < 8; i++) fx("dust", this.x + rnd(-26, 26), this.y - 2, { d: 0.45, vx: rnd(-110, 110), vy: -20 });
            hit({ x: this.x - 50, y: this.y - 34, w: 100, h: 36, dmg: W.P.dmg(16), pos: 14, kx: 0, ky: -190, tag: "slam", fin: 1 }, /* @__PURE__ */ new Set([this]));
            this.vy = -190;
            this.gr = 0;
          } else {
            this.vy = 0;
            this.gr = 1;
          }
        } else {
          if (g2 < 0) this.vy = 0;
          this.gr = 0;
        }
        if (this.gr && this.st === "idle" && Math.abs(this.vx) > 4) {
          const nx = this.x + sgn(this.vx) * (this.w + 5);
          const c = at(Math.floor(nx / TS), Math.floor((this.y + 4) / TS)), e = at(Math.floor(nx / TS), Math.floor((this.y + 20) / TS));
          if (c !== 1 && c !== 2 && e !== 1 && e !== 2 || at(Math.floor(nx / TS), Math.floor((this.y - 4) / TS)) === 3) {
            this.vx = 0;
            this.edge = 1;
          } else this.edge = 0;
        }
        if (this.y > W.lv.h * TS + 60) this.gone = 1, this.untk(), W.cb.killed && W.cb.killed(this);
      }
      if (this.fly && this.y > W.lv.h * TS + 80) {
        this.gone = 1;
        W.cb.killed && W.cb.killed(this);
      }
      for (const m2 of W.mobs) if (m2 !== this && !m2.dead && !m2.boss && Math.abs(m2.x - this.x) < 15 && Math.abs(m2.y - this.y) < 24) {
        const q = (this.x - m2.x || rnd(-1, 1)) > 0 ? 1 : -1;
        if (!boxHit(this.x + q * 24 * dt - this.w, this.y - this.h, this.x + q * 24 * dt + this.w, this.y - 1)) this.x += q * 24 * dt;
      }
    }
    /** 벽이나 땅속에 끼면 가장 가까운 빈자리로 빼낸다. 갈 곳이 없으면 처음 자리로 */
    emb(x, y) {
      const w = this.w * 0.6;
      return boxHit(x - w, y - this.h * 0.72, x + w, y - 3);
    }
    free_(dt) {
      if (["pop", "hid", "rum", "sink"].includes(this.st) || !this.emb(this.x, this.y)) {
        this.em = 0;
        this.gx = this.x;
        this.gy = this.y;
        return;
      }
      this.em = (this.em || 0) + dt;
      if (this.em < 0.05) return;
      if (this.gx !== void 0 && !this.emb(this.gx, this.gy) && Math.hypot(this.gx - this.x, this.gy - this.y) < 60) {
        this.x = this.gx;
        this.y = this.gy;
      } else {
        let b = null, bd = 1e9;
        for (let r3 = 4; r3 <= 120 && !b; r3 += 4) for (let a = 0; a < 16; a++) {
          const X6 = this.x + Math.cos(a / 16 * TAU) * r3, Y6 = this.y + Math.sin(a / 16 * TAU) * r3;
          if (!this.emb(X6, Y6) && r3 < bd) {
            b = [X6, Y6];
            bd = r3;
          }
        }
        if (b) {
          this.x = b[0];
          this.y = b[1];
        } else if (this.em > 0.6) {
          this.x = this.x0;
          this.y = this.y0;
        }
      }
      this.vx *= 0.2;
      this.vy = Math.min(0, this.vy) * 0.2;
      this.em = 0;
    }
    rim(c) {
      const x = this.x - W.cx, y = this.y - W.cy + (this.d.oy || 0) * (this.fly ? 1 : 0), n2 = this.nm ? this.nm() : this.key(this.an), a = this.nm ? "hero" : AT(n2), i = frAt(a, n2, this.at, this.ad, this.al);
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) spr(a, n2, i, x + dx, y + dy, this.face < 0 ? 1 : 0, c, rgb(1, 1, 0, 1));
    }
    draw() {
      const x = this.x - W.cx, y = this.y - W.cy + (this.d.oy || 0) * (this.fly ? 1 : 0), n2 = this.key(this.an), q = nf(AT(n2), n2), i = frAt(AT(n2), n2, this.at, this.ad, this.al), fl = this.face < 0 ? 1 : 0, m2 = this.fl > 0 ? rgb(1, 0, 0, 1) : M0, c = this.el ? hex("#ffb8b0") : this.pv > 0 && Math.floor(W.t * 16) & 1 ? hex("#ffe8a0") : WHITE;
      if (this.dead) {
        sprR(AT(n2), n2, i, x, y - 10, this.rot, 1, c, this.dt < 0.07 ? rgb(1, 0, 0, 1) : M0);
        return;
      }
      if (this.st === "pop") {
        spr(AT(n2), n2, i, x, y + (1 - this.s / 0.35) * 18, fl, c, rgb(1 - this.s / 0.35, 0, 0, this.s / 0.35));
        return;
      }
      const tk = this.key("turn");
      if (this.tn > 0 && this.st === "idle" && nf(AT(tk), tk) > 1) {
        const [ti, tf] = turnF(this.tn, this.face);
        spr(AT(tk), tk, ti, x, y, tf < 0 ? 1 : 0, c, m2);
      } else spr(AT(n2), n2, i, x, y, fl, c, m2);
      if (this.t === "angler" && W.th.dark) light2(this.x + this.face * 30, this.y - 34, 90, [1, 0.85, 0.5], 1.1);
      if (this.t === "jelly") light2(this.x, this.y - 10, this.st === "zap" ? 120 : 54, [0.6, 0.6, 1], this.st === "zap" ? 1.6 : 0.6);
      if (this.coat) this.drawCoat(x, y);
      if (this.hp < this.hpM && !this.dead) {
        const w = 26, X6 = Math.round(x - w / 2), Y6 = Math.round(y - this.h - (this.fly ? 4 : 0) - 14);
        rect(X6 - 1, Y6 - 1, w + 2, 4, hex("#0c0a16"), EM);
        rect(X6, Y6, w * clamp(this.hp / this.hpM, 0, 1), 2, hex(this.el ? "#ffb040" : "#ff5a4c"), EM);
      }
    }
  };
  var AT = (n2) => D.at.mob[n2] ? "mob" : D.at.mob2[n2] ? "mob2" : D.at.mob3[n2] ? "mob3" : "mob2";
  var near = (m2, p) => [p.x - m2.x, p.y - m2.y, Math.abs(p.x - m2.x)];
  function walk(m2, p, dt, keep2 = 0) {
    const [dx, , ax] = near(m2, p);
    m2.face = sgn(dx);
    const v = ax > keep2 + 8 ? m2.face * m2.d.spd : ax < keep2 - 14 ? -m2.face * m2.d.spd * 0.7 : 0;
    m2.vx = damp(m2.vx, m2.aw ? v : 0, 8, dt);
    m2.anim(Math.abs(m2.vx) > 10 ? D.at[AT(m2.key("walk"))][m2.key("walk")] ? "walk" : "run" : "idle", Math.abs(m2.vx) > 10 ? 0.6 : 1.3, 1);
  }
  var AI = {
    goby(dt, p) {
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        walk(this, p, dt);
        if (this.aw && this.cd < 0 && this.gr && Math.abs(dy) < 90) {
          if (ax < 44 && this.token()) {
            this.go("tell");
            this.k = "bite";
            this.anim("tell", 0.36);
            this.tH = 0.36;
          } else if (ax < 170 && ax > 60 && this.token()) {
            this.go("tell");
            this.k = "leap";
            this.anim("tell", 0.44);
            this.tH = 0.52;
          }
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, 0, 10, dt);
        this.glint([this.x + this.face * 14, this.y - 26]);
        if (this.s > (this.k === "bite" ? 0.34 : 0.44)) {
          this.go(this.k);
          this.gl = 0;
          this.anim(this.k, this.k === "bite" ? 0.56 : 0.52);
          if (this.k === "leap") {
            this.vx = this.face * clamp(ax * 1.7, 170, 330);
            this.vy = -280;
            sfx("croak", 0.5);
          } else {
            this.vx = this.face * 130;
            sfx("bite", 0.5);
          }
        }
      } else if (this.st === "leap") {
        if (!this.b && this.atk({ x: this.x - 14, y: this.y - 28, w: 28, h: 28 })) this.b = 1;
        if (this.gr && this.s > 0.15) {
          this.go("rec");
          this.untk();
          fx("dust", this.x, this.y - 2, { d: 0.3 });
          this.anim("land", 0.36);
        }
      } else if (this.st === "bite") {
        if (!this.b && this.s < 0.16 && this.atk({ x: this.face > 0 ? this.x : this.x - 34, y: this.y - 28, w: 34, h: 26 })) this.b = 1;
        this.vx = damp(this.vx, 0, 7, dt);
        if (this.s > 0.4) {
          this.go("rec");
          this.untk();
        }
      } else {
        this.vx = damp(this.vx, 0, 9, dt);
        if (this.s > 0.5) {
          this.go("idle");
          this.cd = rnd(0.7, 1.5);
        }
      }
    },
    gull(dt, p) {
      const ty = p.y - 112, tx = p.x + (this.seed % 2 > 1 ? 1 : -1) * (100 + Math.sin(W.t * 0.7 + this.seed) * 36);
      if (this.st === "idle") {
        this.face = sgn(p.x - this.x);
        this.anim("fly", 0.55, 1);
        if (this.aw) {
          this.vx = damp(this.vx, clamp((tx - this.x) * 2, -150, 150), 3, dt);
          this.vy = damp(this.vy, clamp((ty - this.y) * 2, -130, 130) + Math.sin(W.t * 4 + this.seed) * 16, 3, dt);
          if (this.cd < 0 && Math.abs(p.x - this.x) < 190 && this.token()) {
            this.go("tell");
            this.anim("tell", 0.4, 0);
            this.tH = 0.72;
            sfx("gull", 0.45);
          }
        } else {
          this.vx = damp(this.vx, Math.sin(W.t + this.seed) * 30, 2, dt);
          this.vy = damp(this.vy, Math.sin(W.t * 2 + this.seed) * 12 + (this.y0 - this.y), 2, dt);
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, -this.face * 26, 6, dt);
        this.vy = damp(this.vy, -34, 6, dt);
        if (this.s > 0.46) {
          this.go("dive");
          const a = Math.atan2(p.y - 22 - this.y, p.x - this.x);
          this.face = sgn(p.x - this.x);
          this.vx = Math.cos(a) * 420;
          this.vy = Math.sin(a) * 420;
          this.tH = 0.3;
          this.gl = 0;
          this.glint([this.x + this.face * 12, this.y - 8]);
          this.anim("dive", 0.2, 1);
          sfx("swing1", 0.5, 0.8);
        }
      } else if (this.st === "dive") {
        this.tH -= dt;
        if (!this.b && this.atk({ x: this.x - 12, y: this.y - 18, w: 24, h: 20 })) this.b = 1;
        if (this.s > 0.6 || this.bump) {
          this.bump = 0;
          this.go("idle");
          this.untk();
          this.gl = 0;
          this.vy = -170;
          this.vx *= 0.4;
          this.cd = rnd(1.4, 2.6);
        }
      }
    },
    crab(dt, p) {
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        walk(this, p, dt, 34);
        if (this.aw && this.cd < 0 && ax < 86 && Math.abs(dy) < 60 && this.token()) {
          this.go("tell");
          this.anim("tell", 0.5);
          this.tH = 0.56;
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, -this.face * 16, 9, dt);
        this.glint([this.x + this.face * 24, this.y - 40]);
        if (this.s > 0.5) {
          this.go("snap");
          this.gl = 0;
          this.vx = this.face * 250;
          this.anim("snap", 0.6);
          sfx("snap", 0.7);
        }
      } else if (this.st === "snap") {
        if (!this.b && this.s < 0.22 && this.atk({ x: this.face > 0 ? this.x + 4 : this.x - 46, y: this.y - 30, w: 42, h: 28 })) this.b = 1;
        this.vx = damp(this.vx, 0, 6, dt);
        if (this.s > 0.62) {
          this.go("idle");
          this.untk();
          this.cd = rnd(0.8, 1.6);
        }
      }
    },
    puffer(dt, p) {
      const d = dist(p.x, p.y - 20, this.x, this.y);
      this.face = sgn(p.x - this.x);
      if (this.st === "idle") {
        this.anim("fly", 0.8, 1);
        const v = this.aw ? this.d.spd : 0;
        const a = Math.atan2(p.y - 26 - this.y, p.x - this.x);
        this.vx = damp(this.vx, Math.cos(a) * v, 2, dt);
        this.vy = damp(this.vy, Math.sin(a) * v + Math.sin(W.t * 3 + this.seed) * 14, 2, dt);
        if (d < 62) {
          this.go("tell");
          this.anim("tell", 0.7);
          sfx("inflate", 0.6);
        }
      } else {
        this.vx = damp(this.vx, 0, 3, dt);
        this.vy = damp(this.vy, 0, 3, dt);
        if (Math.floor(this.s * 14) & 1) this.fl = 0.02;
        if (this.s > 0.72) this.boom();
      }
    },
    lit(dt) {
      this.at += 0;
      if (Math.floor(this.s * 20) & 1) this.fl = 0.02;
      this.vy += 220 * dt;
      let h3 = this.s > 0.7 || this.bump;
      if (!h3 && this.s > 0.06) {
        for (const m2 of W.mobs) if (m2 !== this && !m2.dead && ov({ x: this.x - 15, y: this.y - 24, w: 30, h: 30 }, { x: m2.x - m2.w, y: m2.y - m2.h, w: m2.w * 2, h: m2.h })) h3 = 1;
      }
      if (h3) this.boom(1);
    },
    gal(dt, p) {
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        walk(this, p, dt, 58);
        if (this.aw && this.cd < 0 && ax < 96 && Math.abs(dy) < 70 && this.token()) {
          this.n = Math.random() < 0.45 ? 2 : 1;
          this.k2 = 0;
          this.go("tell");
          this.anim("tell", 0.46);
          this.tH = 0.54;
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, 0, 9, dt);
        this.glint([this.x - this.face * 18, this.y - 64]);
        if (this.s > 0.48) {
          this.go("slash");
          this.gl = 0;
          this.vx = this.face * 270;
          this.anim(this.k2 ? "slash2" : "slash", 0.6);
          sfx("swing2", 0.7);
          fx(this.k2 ? "sl_ur" : "sl_dr", this.x + this.face * 14, this.y - 30, { d: 0.2, f: this.face < 0 ? 1 : 0, m: EM, l: [1, 0.3, 0.3] });
        }
      } else if (this.st === "slash") {
        if (!this.b && this.s < 0.15 && this.atk({ x: this.face > 0 ? this.x - 4 : this.x - 66, y: this.y - 58, w: 70, h: 56 })) this.b = 1;
        this.vx = damp(this.vx, 0, 8, dt);
        if (this.s > 0.36) {
          if (--this.n > 0 && ax < 120) {
            this.face = sgn(dx);
            this.go("tell");
            this.k2 = 1;
            this.s = 0.16;
            this.anim("tell2", 0.3);
            this.tH = 0.36;
          } else if (this.s > 0.62) {
            this.go("idle");
            this.untk();
            this.cd = rnd(0.9, 1.7);
          }
        }
      } else if (this.st === "guard") {
        this.vx = damp(this.vx, 0, 9, dt);
        if (this.s > 0.26) {
          this.n = 1;
          this.k2 = 0;
          this.go("tell");
          this.s = 0.12;
          this.anim("tell", 0.34);
          this.tH = 0.4;
        }
      }
    },
    jelly(dt, p) {
      this.vx = damp(this.vx, this.aw ? clamp((p.x - this.x) * 0.3, -this.d.spd, this.d.spd) : 0, 1, dt);
      this.vy = damp(this.vy, Math.sin(W.t * 1.6 + this.seed) * 12 + (this.y0 - this.y) * 0.6, 2, dt);
      if (this.st === "idle") {
        this.anim("fly", 1, 1);
        if (this.cd < 0 && dist(p.x, p.y - 20, this.x, this.y) < 150) {
          this.go("tell");
          sfx("charge", 0.35);
        }
      } else if (this.st === "tell") {
        if (Math.floor(this.s * 16) & 1) this.fl = 0.02;
        if (this.s > 0.62) {
          this.go("zap");
          this.anim("zap", 0.28, 1);
          sfx("zap", 0.6);
        }
      } else {
        const r3 = 56;
        if (this.s < 0.34) {
          const b = { x: this.x - r3 * 0.8, y: this.y - r3 * 0.9, w: r3 * 1.6, h: r3 * 1.7 };
          if (!this.b && dist(p.x, p.y - 22, this.x, this.y - 6) < r3 + 8 && this.atk(b, 1, { parry: 0 })) this.b = 1;
          for (let i = 0; i < 2; i++) {
            const a = rnd(TAU);
            part(this.x + Math.cos(a) * r3 * rnd(0.3, 1), this.y - 6 + Math.sin(a) * r3 * rnd(0.3, 1), 0, 0, 0.12, hex("#d8fff0"), 4);
          }
        } else {
          this.go("idle");
          this.cd = rnd(1.7, 2.6);
        }
      }
    },
    ray(dt, p) {
      const side = sgn(this.x - p.x) || 1;
      this.face = -side;
      if (this.st === "idle") {
        this.anim("fly", 0.8, 1);
        if (this.aw) {
          this.vx = damp(this.vx, clamp((p.x + side * 165 - this.x) * 2, -110, 110), 2.4, dt);
          this.vy = damp(this.vy, clamp((p.y - 92 + Math.sin(this.seed + W.t) * 26 - this.y) * 2, -80, 80), 2.4, dt);
          if (this.cd < 0 && dist(p.x, p.y, this.x, this.y) < 290 && this.token()) {
            this.go("tell");
            this.anim("tell", 0.6);
            sfx("charge", 0.4);
          }
        } else {
          this.vx = damp(this.vx, Math.sin(W.t * 0.8 + this.seed) * 24, 2, dt);
          this.vy = damp(this.vy, this.y0 - this.y + Math.sin(W.t * 2) * 8, 2, dt);
        }
      } else if (this.st === "tell") {
        this.vx = damp(this.vx, 0, 5, dt);
        this.vy = damp(this.vy, 0, 5, dt);
        if (this.s > 0.62) {
          const a = Math.atan2(p.y - 22 - this.y, p.x - this.x);
          for (const o of [-0.22, 0, 0.22]) shot({ x: this.x + this.face * 18, y: this.y - 2, vx: Math.cos(a + o) * 215, vy: Math.sin(a + o) * 215, dmg: this.dm, l: [1, 0.3, 0.25] });
          sfx("spit", 0.6);
          this.go("rec");
          this.vx = side * 90;
          this.anim("shoot", 0.42);
        }
      } else if (this.s > 0.4) {
        this.go("idle");
        this.untk();
        this.cd = rnd(1.5, 2.5);
      }
    },
    angler(dt, p) {
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        walk(this, p, dt, 44);
        if (this.aw && this.cd < 0 && ax < 150 && Math.abs(dy) < 80 && this.token()) {
          this.n = this.hp < this.hpM * 0.5 ? 2 : 1;
          this.go("tell");
          this.anim("tell", 0.6);
          this.tH = 0.68;
          sfx("growl", 0.5);
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, -this.face * 18, 8, dt);
        this.glint([this.x + this.face * 28, this.y - 46]);
        if (this.s > 0.62) {
          this.go("bite");
          this.gl = 0;
          this.vx = this.face * clamp(ax * 3, 240, 430);
          this.anim("bite", 0.72);
          sfx("bite", 0.9);
        }
      } else if (this.st === "bite") {
        if (!this.b && this.s < 0.3 && this.atk({ x: this.face > 0 ? this.x : this.x - 46, y: this.y - 46, w: 46, h: 44 })) this.b = 1;
        this.vx = damp(this.vx, 0, this.s < 0.2 ? 1 : 7, dt);
        if (this.s > 0.44) {
          if (--this.n > 0) {
            this.face = sgn(dx);
            this.go("tell");
            this.s = 0.22;
            this.anim("tell", 0.36);
            this.tH = 0.44;
          } else if (this.s > 0.9) {
            this.go("idle");
            this.untk();
            this.cd = rnd(1, 1.9);
          }
        }
      }
    },
    seah(dt, p) {
      const side = sgn(this.x - p.x) || 1;
      if (this.st === "idle") {
        this.face = -side;
        this.anim("fly", 0.7, 1);
        if (this.aw) {
          this.vx = damp(this.vx, clamp((p.x + side * 130 - this.x) * 2, -this.d.spd * 1.4, this.d.spd * 1.4), 3, dt);
          this.vy = damp(this.vy, clamp((p.y - 4 - this.y) * 3, -100, 100) + Math.sin(W.t * 3 + this.seed) * 10, 3, dt);
          if (this.cd < 0 && Math.abs(p.y - this.y) < 26 && Math.abs(p.x - this.x) < 230 && this.token()) {
            this.go("tell");
            this.anim("tell", 0.5);
            this.tH = 0.62;
            sfx("neigh", 0.4);
          }
        } else {
          this.vx = damp(this.vx, 0, 2, dt);
          this.vy = damp(this.vy, this.y0 - this.y + Math.sin(W.t * 2 + this.seed) * 12, 2, dt);
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, -this.face * 42, 6, dt);
        this.vy = damp(this.vy, clamp((p.y - 4 - this.y) * 3, -60, 60), 6, dt);
        this.glint([this.x + this.face * 34, this.y - 20]);
        if (this.s > 0.52) {
          this.go("charge");
          this.gl = 0;
          this.vx = this.face * 440;
          this.vy = 0;
          this.anim("charge", 0.24, 1);
          sfx("dash", 0.7, 0.8);
        }
      } else if (this.st === "charge") {
        if (!this.b && this.atk({ x: this.face > 0 ? this.x : this.x - 44, y: this.y - 34, w: 44, h: 26 })) this.b = 1;
        if (Math.random() < 0.6) part(this.x - this.face * 10, this.y - rnd(6, 34), -this.face * 60, 0, 0.3, PX[1], 3);
        if (this.s > 0.52 || Math.abs(this.vx) < 200) {
          this.go("rec");
          this.untk();
        }
      } else {
        this.vx = damp(this.vx, 0, 5, dt);
        this.vy = damp(this.vy, 0, 5, dt);
        this.anim("fly", 0.7, 1);
        if (this.s > 0.4) {
          this.go("idle");
          this.cd = rnd(1.1, 2);
        }
      }
    },
    hooker(dt, p) {
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        walk(this, p, dt, 64);
        if (p.st === "atk" && ax < 60 && this.gr && !this.dg && Math.random() < dt * 7) {
          this.go("back");
          this.vx = -this.face * 300;
          this.vy = -170;
          this.dg = 1;
          W.cb.later(1.6, () => this.dg = 0);
          this.anim("leap", 0.3);
          return;
        }
        if (this.aw && this.cd < 0 && this.gr && Math.abs(dy) < 130) {
          if (ax > 110 && ax < 240 && this.token()) {
            this.go("tell");
            this.k = "leap";
            this.anim("tell", 0.34);
            this.tH = 0.72;
          } else if (ax <= 100 && this.token()) {
            this.go("tell");
            this.k = "slash";
            this.n = 2;
            this.anim("tell", 0.36);
            this.tH = 0.44;
          }
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, 0, 10, dt);
        if (this.k === "slash") this.glint([this.x - this.face * 14, this.y - 62]);
        if (this.s > (this.k === "slash" ? 0.38 : 0.34)) {
          if (this.k === "leap") {
            this.go("leap");
            this.tH = 0.4;
            this.vx = clamp(dx * 1.9, -420, 420);
            this.vy = -330;
            this.anim("leap", 0.56);
            sfx("jump", 0.4);
          } else this.sl();
        }
      } else if (this.st === "leap") {
        this.tH -= dt;
        this.glint([this.x + this.face * 14, this.y - 50]);
        if (this.vy > 40 && !this.b && this.atk({ x: this.face > 0 ? this.x - 10 : this.x - 46, y: this.y - 56, w: 56, h: 60 })) this.b = 1;
        if (this.gr && this.s > 0.2) {
          shake(0.12);
          fx("dust", this.x, this.y - 2, { d: 0.3 });
          this.go("rec");
          this.gl = 0;
          this.untk();
          this.vx *= 0.2;
          this.anim("land", 0.44);
        }
      } else if (this.st === "slash") {
        if (!this.b && this.s < 0.14 && this.atk({ x: this.face > 0 ? this.x - 6 : this.x - 62, y: this.y - 56, w: 68, h: 54 })) this.b = 1;
        this.vx = damp(this.vx, 0, 8, dt);
        if (this.s > 0.3) {
          if (--this.n > 0) {
            this.face = sgn(dx);
            this.go("tell");
            this.k = "slash";
            this.s = 0.12;
            this.anim("tell2", 0.24);
            this.tH = 0.3;
          } else {
            this.go("rec");
            this.untk();
          }
        }
      } else {
        this.vx = damp(this.vx, 0, 7, dt);
        if (this.s > (this.st === "back" ? 0.3 : 0.45) && this.gr) {
          this.go("idle");
          this.anim("idle", 0.8, 1);
          this.cd = this.st === "back" ? 0.1 : rnd(0.7, 1.4);
        }
      }
    }
  };
  Mob.prototype.sl = function() {
    this.go("slash");
    this.gl = 0;
    this.vx = this.face * 240;
    this.anim(this.n === 2 ? "slash" : "slash2", 0.6);
    sfx("swing2", 0.7, 1.2);
    fx("sl_" + (this.n === 2 ? "d" : "u") + "r", this.x + this.face * 12, this.y - 28, { d: 0.19, f: this.face < 0 ? 1 : 0, m: EM, l: [1, 0.3, 0.3] });
  };
  Mob.prototype.boom = function(mine) {
    if (this.dead) return;
    this.dead = 1;
    this.gone = 1;
    this.untk();
    const x = this.x, y = this.y - 8, r3 = 54;
    fx("boom", x, y, { d: 0.42, s: 1.5, l: [1, 0.55, 0.25], lr: 160 });
    sfx("boom", 0.75);
    shake(0.5);
    stop2(0.04);
    burst(x, y, 16, 280, [hex("#ffc05c"), hex("#ffffff")], { k: 3, life: 0.5 });
    hit({ x: x - r3, y: y - r3, w: r3 * 2, h: r3 * 2, dmg: W.P.dmg(mine ? 52 : 30), pos: 28, kx: sgn(x - W.P.x) * 160, ky: -190, tag: "burst", fin: 1, hv: 1, col: ["#ffc05c", "#ffffff"] }, /* @__PURE__ */ new Set([this]));
    if (!mine) foe({ x: x - r3 * 0.8, y: y - r3 * 0.8, w: r3 * 1.6, h: r3 * 1.6 }, { dmg: this.dm, x, src: null, parry: 0 });
    W.P.onKill(this);
    for (let i = 0; i < this.d.pearl; i++) W.ents.push(W.cb.coin(x, y));
    W.cb.killed && W.cb.killed(this);
  };
  W.threat = (p) => {
    for (const m2 of W.mobs) {
      if (m2.dead || m2.tH == null) continue;
      if (m2.tH > -0.12 && m2.tH < 0.3 && Math.abs(m2.x - p.x) < (m2.tR || 180) && Math.abs(m2.y - p.y) < (m2.tY || 140)) return true;
    }
    for (const q of W.proj) if (q.foe && q.parry !== 0) {
      const dx = p.x - q.x, dy = p.y - 22 - q.y;
      if (Math.hypot(dx, dy) < 78 && dx * q.vx + dy * q.vy > 0) return true;
    }
    return false;
  };

  // web/src/mobs2.js
  Object.assign(MD, { urch: { hp: 40, w: 13, h: 24, dmg: 13, spd: 44, po: 30, pearl: 3 }, flyf: { hp: 12, w: 12, h: 14, dmg: 9, spd: 190, po: 1, fly: 1, pearl: 1, oy: 6 }, pot: { hp: 62, w: 14, h: 28, dmg: 12, spd: 0, po: 99, pearl: 4, heavy: 1 }, snip: { hp: 46, w: 14, h: 22, dmg: 16, spd: 26, po: 16, pearl: 4 }, cuc: { hp: 54, w: 16, h: 15, dmg: 11, spd: 30, po: 14, pearl: 3 }, cucs: { hp: 18, w: 10, h: 11, dmg: 8, spd: 52, po: 4, pearl: 1 }, turt: { hp: 120, w: 20, h: 27, dmg: 18, spd: 30, po: 80, pearl: 6, heavy: 1 }, eelg: { hp: 44, w: 8, h: 52, dmg: 14, spd: 0, po: 20, pearl: 4 }, doll: { hp: 88, w: 9, h: 42, dmg: 14, spd: 150, po: 22, pearl: 7 } });
  Object.assign(MSTR, { urch_walk: 84, snip_walk: 16, cuc_walk: 14, cucs_walk: 9, turt_walk: 16.2 });
  for (const k of ["spit", "sweep"]) REC.add(k);
  var WH = hex("#fff2d8");
  var INK2 = hex("#1c1430");
  Object.assign(AI, {
    // 성게: 칼로 치면 손해. 구르다 벽에 박거나 줄에 걸리면 가시가 눕는다
    urch(dt, p) {
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        walk(this, p, dt, 120);
        if (this.aw && this.cd < 0 && ax < 230 && Math.abs(dy) < 70 && this.token()) {
          this.go("tell");
          this.anim("tell", 0.5);
          this.tH = 0.62;
          this.face = sgn(dx);
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, -this.face * 30, 8, dt);
        this.glint([this.x, this.y - 26]);
        if (this.s > 0.52) {
          this.go("roll");
          this.gl = 0;
          this.vx = this.face * 340;
          this.anim("roll", 0.34, 1);
          sfx("dash", 0.5, 0.7);
          this.bn = 0;
        }
      } else {
        this.b && (this.b -= dt);
        if (!(this.b > 0) && this.atk({ x: this.x - 14, y: this.y - 26, w: 28, h: 26 })) this.b = 0.6;
        if (Math.random() < 0.5) part(this.x - this.face * 10, this.y - 2, -this.face * rnd(20, 80), -rnd(20, 80), 0.3, WH, 0, 300, 2);
        this.vx = damp(this.vx, this.face * 330, 3, dt);
        if (this.wh) {
          sfx("clank", 0.6);
          shake(0.2, this.face, 0);
          fx("dust", this.x + this.face * 12, this.y - 12, { d: 0.3 });
          if (this.bn++) {
            this.stun(1.7);
            this.vy = -150;
            this.vx = -this.face * 70;
            this.anim("dizzy", 0.7, 1);
            return;
          }
          this.face *= -1;
          this.vx = this.face * 300;
        }
        if (this.s > 1.5) {
          this.go("idle");
          this.untk();
          this.cd = rnd(1, 2);
        }
      }
    },
    // 날치: 물 밖으로 활처럼 튀어 오르며 오간다
    flyf(dt, p) {
      this.ph_ ?? (this.ph_ = rnd(TAU));
      if (!this.dir) {
        this.dir = pick([-1, 1]);
        this.bx = this.x0;
      }
      this.face = this.dir;
      this.anim("fly", 0.22, 1);
      if (!this.aw && !this.ar) {
        return;
      }
      const w = this.ar ? this.ar.w / 2 - 20 : 150, cx = this.ar ? this.ar.x + this.ar.w / 2 : this.x0;
      this.x += 0;
      this.vx = this.dir * this.d.spd;
      if ((this.x - cx) * this.dir > w) this.dir *= -1;
      this.ph_ += dt * 3.4;
      const b = (this.ar ? this.ar.y : this.y0 + 20) - 16, ty = b - Math.abs(Math.sin(this.ph_)) * 78;
      this.vy = clamp((ty - this.y) * 12, -330, 330);
      const d = dist(p.x, p.y - 20, this.x, this.y);
      this.tH = (p.x - this.x) * this.dir > 0 && d < 80 ? Math.max(0.01, (d - 20) / this.d.spd) : null;
      this.b = (this.b || 0) - dt;
      if (this.b <= 0 && this.atk({ x: this.x - 12, y: this.y - 12, w: 24, h: 14 }, 1, { kb: 120 })) this.b = 1;
    },
    // 문어 항아리: 뚜껑이 닫혀 있으면 안 먹힌다. 줄로 뽑아내거나 먹물 뱉는 틈을 노린다
    pot(dt, p) {
      const [dx, dy, ax] = near(this, p);
      this.vx = 0;
      this.face = sgn(dx);
      if (this.st === "idle") {
        this.anim("idle", 1.1, 1);
        if (this.aw && this.cd < 0 && ax < 300 && this.token()) {
          this.go("tell");
          this.anim("tell", 0.5);
          sfx("inflate", 0.35, 1.3);
        }
      } else if (this.st === "tell") {
        if (this.s > 0.5) {
          this.go("spit");
          this.anim("spit", 0.3);
          sfx("spit", 0.6);
          for (let i = -1; i < 2; i++) {
            const T5 = 0.95 + Math.abs(i) * 0.12, g2 = 560, tx = p.x + i * 46;
            shot({ x: this.x + this.face * 13, y: this.y - 46, vx: (tx - this.x) / T5, vy: -(g2 * T5 / 2) + (p.y - this.y + 30) / T5, g: g2, r: 6, n: "ink", dmg: this.dm, trail: INK2, end: (q) => {
              fx("splash", q.x, q.y, { d: 0.3, c: hex("#4a3a70") });
            } });
          }
        }
      } else if (this.st === "spit") {
        if (this.s > 0.32) {
          if (this.an !== "sit") this.anim("sit", 1, 1);
          if (this.s > 1.35) {
            this.go("duck");
            this.anim("duck", 0.26);
            this.untk();
          }
        }
      } else if (this.s > 0.28) {
        this.go("idle");
        this.cd = rnd(1.1, 2);
      }
    },
    // 소라 저격수: 붉은 줄이 멈추면 쏜다. 챔질로 돌려보낼 수 있다
    snip(dt, p) {
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        walk(this, p, dt, ax < 110 ? 150 : 170);
        if (!D.at.mob2["snip_walk"] && Math.abs(this.vx) > 6) this.anim("idle", 0.5, 1);
        if (this.aw && this.cd < 0 && ax < 340 && los(this.x, this.y - 18, p.x, p.y - 22) && this.token()) {
          this.go("tell");
          this.anim("tell", 0.95);
          this.an_ = null;
          sfx("charge", 0.3, 1.3);
        }
      } else if (this.st === "tell") {
        this.vx = damp(this.vx, 0, 8, dt);
        if (this.s < 0.62) {
          this.face = sgn(dx);
          const a = Math.atan2(p.y - 22 - (this.y - 15), p.x - (this.x + this.face * 16));
          this.an_ = this.an_ === null ? a : this.an_ + clamp((a - this.an_ + Math.PI * 3) % TAU - Math.PI, -5 * dt, 5 * dt);
        }
        if (this.s > 0.95) {
          this.go("rec");
          this.anim("shoot", 0.4);
          const a = this.an_;
          shot({ x: this.x + this.face * 24, y: this.y - 15, vx: Math.cos(a) * 620, vy: Math.sin(a) * 620, dmg: this.dm, r: 5, n: "bolt", rot: 1, life: 1.1, src: this });
          sfx("shoot", 0.8, 0.8);
          this.vx = -this.face * 130;
          shake(0.12);
          fx("hit", this.x + this.face * 24, this.y - 15, { d: 0.14, l: [1, 0.6, 0.3], lr: 80 });
        }
      } else {
        this.vx = damp(this.vx, 0, 7, dt);
        if (this.s > 0.7) {
          this.go("idle");
          this.untk();
          this.cd = rnd(1.3, 2.4);
        }
      }
    },
    // 해삼: 어설프게 죽이면 둘로 갈라진다. 연타의 끝으로 끊어야 한다
    cuc(dt, p) {
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        walk(this, p, dt, 10);
        if (this.aw && this.cd < 0 && ax < 150 && this.token()) {
          this.go("tell");
          this.anim("tell", 0.5);
          this.tH = 0.6;
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, 0, 9, dt);
        this.glint([this.x + this.face * 10, this.y - 26]);
        if (this.s > 0.5) {
          this.go("rec");
          this.anim("spit", 0.4);
          sfx("spit", 0.5, 1.2);
          this.vx = -this.face * 40;
          for (let i = 0; i < (this.t === "cuc" ? 3 : 1); i++) {
            const T5 = 0.6 + i * 0.1;
            shot({ x: this.x + this.face * 12, y: this.y - 20, vx: this.face * (120 + i * 46), vy: -190 - i * 20, g: 620, r: 5, n: "orb", dmg: this.dm, s: 0.8 });
          }
        }
      } else {
        this.vx = damp(this.vx, 0, 8, dt);
        if (this.s > 0.7) {
          this.go("idle");
          this.untk();
          this.cd = rnd(0.9, 1.8);
        }
      }
    },
    // 바다거북: 등에 올라탈 수 있다. 껍데기는 단단하고, 물려고 목을 뺄 때가 틈이다
    turt(dt, p) {
      if (!this.sl) {
        this.sl = { x: 0, y: 0, w: 34, h: 8, ow: 1, mb: this };
        W.sol.push(this.sl);
      }
      const s = this.sl, ox = s.x;
      const on5 = p.on === s;
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        if (on5) {
          this.vx = damp(this.vx, this.face * 42, 4, dt);
          this.anim("walk", 1, 1);
          const nx = this.x + this.face * 24;
          if (solid(nx, this.y - 10) || (at(Math.floor(nx / TS), Math.floor((this.y + 4) / TS)) || 0) === 0) this.face *= -1;
        } else {
          walk(this, p, dt, 40);
          if (this.aw && this.cd < 0 && ax < 80 && dy > -30 && dy < 40 && this.token()) {
            this.go("tell");
            this.anim("tell", 0.6);
            this.tH = 0.68;
          }
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, 0, 8, dt);
        this.glint([this.x + this.face * 20, this.y - 24]);
        if (this.s > 0.6) {
          this.go("bite");
          this.gl = 0;
          this.anim("bite", 0.5);
          this.vx = this.face * 170;
          sfx("bite", 0.8);
        }
      } else {
        if (this.st === "bite" && !this.b && this.s < 0.2 && this.atk({ x: this.face > 0 ? this.x + 6 : this.x - 48, y: this.y - 28, w: 42, h: 26 })) this.b = 1;
        this.vx = damp(this.vx, 0, 6, dt);
        if (this.s > 1.1) {
          this.go("idle");
          this.untk();
          this.cd = rnd(1, 2);
        }
      }
      s.x = this.x - 17 - this.face * 2;
      s.y = this.y - 27;
      s.vx = this.vx;
      s.dx = ox ? s.x - ox : 0;
    },
    // 정원장어: 땅속에 숨었다가 발밑에서 솟는다
    eelg(dt, p) {
      const [dx, dy, ax] = near(this, p);
      this.vx = 0;
      if (this.st === "idle" && !this.up) {
        this.go("hid");
        this.up = 1;
      }
      if (this.st === "hid") {
        this.inv = 0.2;
        this.hookable = false;
        if (this.aw && this.s > 1 && (ax < 190 && Math.abs(dy) < 60 || this.ar && this.s > 2.4) && this.token()) {
          const x = clamp(p.x + p.vx * 0.3 + rnd(-20, 20), this.x - 150, this.x + 150);
          const g2 = ground(x, this.y - 30, 60);
          if (g2 !== null && Math.abs(g2 - this.y) < 4 && !solid(x, this.y - 10)) {
            this.x = x;
            this.go("rum");
          } else {
            this.s = 0.7;
            this.untk();
          }
        }
      } else if (this.st === "rum") {
        this.inv = 0.2;
        if (Math.random() < 0.6) part(this.x + rnd(-9, 9), this.y - 1, rnd(-24, 24), -rnd(30, 110), 0.34, hex("#cbb890"), 0, 400, 2);
        if (this.s > 0.55) {
          this.go("rise");
          this.anim("up", 0.22);
          this.hookable = true;
          sfx("tent", 0.5, 1.4);
          shake(0.14);
          fx("dust", this.x, this.y - 2, { d: 0.3, s: 1.3 });
        }
      } else if (this.st === "rise") {
        this.face = sgn(dx);
        if (!this.b && this.s < 0.14 && this.atk({ x: this.x - 11, y: this.y - 56, w: 22, h: 56 }, 1, { parry: 0 })) this.b = 1;
        if (this.s > 0.3) {
          this.go("sway");
          this.anim("idle", 1, 1);
        }
      } else if (this.st === "sway") {
        this.face = sgn(dx);
        if (this.s > 0.5 && ax < 74 && Math.abs(dy) < 60) {
          this.go("tell");
          this.anim("tell", 0.36);
          this.tH = 0.42;
        } else if (this.s > 2.6) this.down();
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.glint([this.x - this.face * 10, this.y - 56]);
        if (this.s > 0.38) {
          this.go("bite");
          this.gl = 0;
          this.anim("bite", 0.44);
          sfx("bite", 0.6, 1.3);
        }
      } else if (this.st === "bite") {
        if (!this.b && this.s < 0.16 && this.atk({ x: this.face > 0 ? this.x : this.x - 52, y: this.y - 46, w: 52, h: 44 })) this.b = 1;
        if (this.s > 0.8) this.down();
      } else if (this.st === "sink") {
        if (this.s > 0.2) {
          this.go("hid");
          this.untk();
        }
      } else if (this.st !== "pop") this.go("sway");
    }
  });
  AI.cucs = AI.cuc;
  Mob.prototype.down = function() {
    this.go("sink");
    sfx("tent", 0.3, 1.7);
    fx("dust", this.x, this.y - 2, { d: 0.3 });
  };
  var H0 = Mob.prototype.hurt;
  var K0 = Mob.prototype.kill;
  var O0 = Mob.prototype.onHook;
  var D0 = Mob.prototype.draw;
  var S0 = Mob.prototype.step;
  Mob.prototype.hurt = function(h3, x, y) {
    const soft = ["melee", "shot"].includes(h3.tag);
    if (this.t === "urch" && this.st !== "stun" && h3.tag === "melee" && !h3.atk) {
      sfx("clank", 0.55, 1.3);
      fx("hit", x, y, { d: 0.12 });
      W.P.vx = -W.P.face * 150;
      h3 = { ...h3, dmg: h3.dmg * 0.2, pos: 0 };
    }
    if (this.t === "pot" && (this.st === "idle" || this.st === "duck") && soft) {
      sfx("clank", 0.6, 0.8);
      fx("hit", x, y, { d: 0.12 });
      if (h3.tag === "melee") W.P.vx = -W.P.face * 90;
      h3 = { ...h3, dmg: h3.dmg * 0.12, pos: 0 };
    }
    if (this.t === "turt" && soft && this.st !== "bite" && this.st !== "tell" && this.st !== "stun") {
      sfx("clank", 0.5, 0.7);
      h3 = { ...h3, dmg: h3.dmg * 0.35, pos: h3.pos * 0.5 };
    }
    return H0.call(this, h3, x, y);
  };
  Mob.prototype.kill = function(h3) {
    if (this.dead) return;
    if (this.sl) {
      W.sol = W.sol.filter((q) => q !== this.sl);
      if (W.P.on === this.sl) W.P.on = null;
    }
    if (this.t === "pot") {
      burst(this.x, this.y - 14, 18, 260, ["#6c3c28", "#a86c44", "#d8a878"].map((q) => hex(q)), { z: 4, life: 0.7 });
      sfx("snap", 0.7);
    }
    if (this.t === "cuc" && !(h3 && (h3.fin || h3.hv || h3.tag === "kick" || h3.tag === "slam"))) {
      for (const d of [-1, 1]) {
        const m2 = new Mob("cucs", this.x + d * 10, this.y, { pop: 1 });
        m2.ar = this.ar;
        m2.vx = d * 120;
        W.mobs.push(m2);
      }
      fx("splash", this.x, this.y - 8, { d: 0.3 });
      if (!S.v.fl.cucT) {
        S.v.fl.cucT = 1;
        W.cb.toast("\uD574\uC0BC\uC740 \uC5F0\uD0C0\uC758 \uB05D\uC73C\uB85C \uB04A\uC5B4\uC57C \uAC08\uB77C\uC9C0\uC9C0 \uC54A\uB294\uB2E4", 2.6);
      }
    }
    return K0.call(this, h3);
  };
  Mob.prototype.onHook = function(p) {
    if (this.t === "urch" && this.st !== "stun") {
      this.stun(1.6);
      this.anim("dizzy", 0.7, 1);
      sfx("latch", 0.6);
      return true;
    }
    if (this.t === "pot") {
      this.stun(1.8);
      this.anim("sit", 1, 1);
      fx("hit", this.x, this.y - 30, { d: 0.16 });
      sfx("snap", 0.5);
      return false;
    }
    if (this.t === "turt") {
      this.stun(1.5);
      return false;
    }
    if (this.t === "eelg") {
      this.hurt({ dmg: 18, pos: 30, kx: 0, ky: 0, tag: "kick", fin: 1 }, this.x, this.y - 30);
      this.stun(1.2);
      return false;
    }
    return O0.call(this, p);
  };
  Mob.prototype.draw = function() {
    if (this.t === "eelg" && (this.st === "hid" || this.st === "rum")) return;
    if (this.t === "eelg" && this.st === "sink") {
      const n2 = nf("mob2", "eelg_up");
      spr("mob2", "eelg_up", Math.max(0, 3 - Math.floor(this.s / 0.05)), this.x - W.cx, this.y - W.cy, this.face < 0 ? 1 : 0);
      return;
    }
    if (this.t === "snip" && this.st === "tell" && this.an_ != null) {
      const a = this.an_, x = this.x + this.face * 24, y = this.y - 15, lk = this.s > 0.62;
      let d = 0;
      while (d < 460 && !solid(x + Math.cos(a) * d, y + Math.sin(a) * d)) d += 8;
      if (!lk || Math.floor(this.s * 30) & 1) line(x - W.cx, y - W.cy, x + Math.cos(a) * d - W.cx, y + Math.sin(a) * d - W.cy, hex(lk ? "#ffffff" : "#ff4038"), EMA(lk ? 0.9 : 0.3 + 0.4 * this.s));
    }
    D0.call(this);
  };
  Mob.prototype.step = function(dt) {
    S0.call(this, dt);
    if (this.gone && this.sl) W.sol = W.sol.filter((q) => q !== this.sl);
  };
  var PALE = hex("#aebcd4");
  var Doll = class extends Mob {
    constructor(x, y, o) {
      super("doll", x, y, o);
      this.trl = [];
    }
    key(n2) {
      return n2;
    }
    anim(n2, d = 0.5, l = 0) {
      const m2 = { walk: "run", tell: "a3k", slash: "a1k", fly: "idle" }[n2] || n2;
      if (this.an === m2 && l) return;
      this.an = m2;
      this.at = 0;
      this.ad = d;
      this.al = l;
    }
    nm() {
      const n2 = this.an;
      return D.at.hero[n2] ? n2 : n2 + "_k";
    }
    step(dt) {
      this.trl = this.trl.filter((t) => (t.t -= dt) > 0);
      const run2 = this.an === "run", a = this.at;
      super.step(dt);
      if (run2 && this.an === "run") this.at = a + Math.abs(this.vx) * dt / 66.2 * this.ad;
      if (!this.al && this.at >= this.ad && this.st === "idle") this.anim("idle", 1.9, 1);
    }
    draw() {
      const x = this.x - W.cx, y = this.y - W.cy, fl = this.face < 0 ? 1 : 0, n2 = this.nm(), i = frAt("hero", n2, this.at, this.ad, this.al);
      for (const t of this.trl) spr("hero", t.n, t.i, t.x - W.cx, t.y - W.cy, t.f < 0 ? 1 : 0, hex("#c8d8f0", 0), EMA(t.t * 2));
      if (!this.dead) {
        line(x - this.face * 3, y - 36, x - this.face * 3 + Math.sin(W.t * 1.3) * 3, -10, hex("#ff8a78"), EMA(0.45));
      }
      spr("hero", n2, i, x, y, fl, PALE, this.fl > 0 ? rgb(1, 0, 0, 1) : this.dead ? rgb(0.4, 0, 0, clamp(1 - this.dt * 2, 0.05, 1)) : this.st === "pop" ? rgb(1 - this.s / 0.35, 0, 0, 1) : M0);
      if (this.hp < this.hpM && !this.dead && !this.boss) {
        const X6 = Math.round(x - 13), Y6 = Math.round(y - 56);
        rect(X6 - 1, Y6 - 1, 28, 4, hex("#0c0a16"), EM);
        rect(X6, Y6, 26 * clamp(this.hp / this.hpM, 0, 1), 2, hex("#ff5a4c"), EM);
      }
    }
  };
  AI.doll = function(dt, p) {
    const [dx, dy, ax] = near(this, p);
    if (this.st === "idle") {
      walk(this, p, dt, 44);
      if (this.aw && this.gr && this.cd < 0 && Math.abs(dy) < 90 && this.token()) {
        this.k = ax > 90 ? "dash" : "cut";
        this.n = 0;
        this.go("tell");
        this.face = sgn(dx);
        this.anim(this.k === "dash" ? "a3k" : "a1k", 2.2);
        this.tH = 0.46;
      }
    } else if (this.st === "tell") {
      this.tH -= dt;
      this.vx = damp(this.vx, 0, 10, dt);
      if (this.at > 0.24) this.at = 0.24;
      this.glint([this.x - this.face * 8, this.y - 46]);
      if (this.s > (this.n ? 0.24 : 0.4)) {
        this.go("slash");
        this.gl = 0;
        const d = this.k === "dash";
        this.anim(d ? "a3k" : this.n % 2 ? "a2k" : "a1k", 0.34);
        this.at = d ? 0.1 : 0.04;
        this.vx = this.face * (d ? 430 : 210);
        sfx(d ? "dash" : "swing1", 0.7);
        fx(d ? "th_r" : this.n % 2 ? "sl_ur" : "sl_dr", this.x + this.face * 10, this.y - 24, { d: 0.19, f: this.face < 0 ? 1 : 0, m: EM, l: [1, 0.3, 0.3] });
      }
    } else if (this.st === "slash") {
      if (this.k === "dash" && this.s < 0.16) this.trl.push({ x: this.x, y: this.y, f: this.face, n: this.nm(), i: frAt("hero", this.nm(), this.at, this.ad, 0), t: 0.2 });
      if (!this.b && this.s < 0.15 && this.atk({ x: this.face > 0 ? this.x - 6 : this.x - 56, y: this.y - 46, w: 62, h: 44 })) this.b = 1;
      this.vx = damp(this.vx, 0, this.k === "dash" ? 5 : 9, dt);
      if (this.s > 0.3) {
        if (this.k === "cut" && ++this.n < 3 && ax < 130) {
          this.face = sgn(dx);
          this.go("tell");
          this.tH = 0.28;
          this.anim(this.n % 2 ? "a2k" : "a1k", 2.2);
        } else if (this.s > 0.55) {
          this.go("idle");
          this.untk();
          this.cd = rnd(0.8, 1.5);
        }
      }
    } else {
      this.vx = damp(this.vx, 0, 8, dt);
      if (this.s > 0.4) {
        this.go("idle");
      }
    }
  };
  var mob = (t, x, y, o) => t === "doll" ? new Doll(x, y, o || {}) : new Mob(t, x, y, o || {});

  // web/src/boss.js
  var C3 = (...a) => a.map((x) => hex(x));
  var FIRE = C3("#ffc05c", "#ffffff", "#d8542c");
  var WH2 = C3("#ffffff", "#d8fff4");
  var BSTR = { b1_walk: 40, b4_run: 72, m1a_walk: 37, m1b_walk: 37, m2_walk: 37.5, m5_run: 99 };
  var BREC = /* @__PURE__ */ new Set(["spit", "bite", "chop", "sweep", "stomp", "shoot", "slash", "land", "slamR", "slamB", "sl1", "sl2", "thr", "gavel", "spit", "land", "throw"]);
  var Boss = class {
    constructor(o) {
      Object.assign(this, { boss: 1, vx: 0, vy: 0, face: -1, st: "wait", s: 0, at: 0, ad: 1, al: 1, an: "idle", fl: 0, inv: 0, ph: 1, last: "", last2: "", b: 0, tH: null, gl: 0, w: 30, h: 60, q: 0, cd: 1, seen: 0, hookable: true }, o);
      this.hpM = this.hp = o.hp * (S.v.diff === 2 ? 1.15 : 1);
      this.psM = o.ps;
      this.ps = 0;
      this.fY = o.y;
      this.L = W.cam.lock ? W.cam.lock.x0 + 20 : 40;
      this.R = W.cam.lock ? W.cam.lock.x1 - 20 : 640;
      W.B = this;
    }
    anim(n2, d = 0.8, l = 0) {
      if (this.an === n2 && l) return;
      this.an = n2;
      this.at = 0;
      this.ad = d;
      this.al = l;
    }
    go(s) {
      this.tn_ = void 0;
      this.i = 0;
      this.st = s;
      this.s = 0;
      this.b = 0;
      this.tH = null;
      this.gl = 0;
      this.q = 0;
    }
    hy() {
      return this.y - this.h * 0.6;
    }
    hx() {
      return this.x;
    }
    get P() {
      return W.P;
    }
    get spd() {
      return (this.ph > 1 ? 1.14 : 1) * (S.v.diff === 0 ? 0.86 : S.v.diff === 2 ? 1.1 : 1);
    }
    choose(list) {
      const o = list.filter(([n2]) => n2 !== this.last && (n2 !== this.last2 || list.length < 4)), t = o.reduce((a, b) => a + b[1], 0);
      let r3 = rnd(t);
      for (const [n2, w] of o) if ((r3 -= w) <= 0) {
        this.last2 = this.last;
        this.last = n2;
        return n2;
      }
      return o[0][0];
    }
    atk(b, k, o = {}) {
      return foe(b, { dmg: k * (1 + (this.ph - 1) * 0.08) * (1.08 + 0.13 * ((+W.lv.id[0] || +W.lv.id[1]) - 1)), x: this.x, src: this, parry: 1, kb: 240, ...o });
    }
    glint(x, y, red) {
      if (this.tH !== null && this.tH < 0.28 && !this.gl) {
        this.gl = 1;
        fx("hit", x, y, { d: 0.26, s: 1.4, c: hex(red ? "#ff5040" : "#ffd84c"), m: rgb(1, 1, 0, 1), l: red ? [1, 0.2, 0.2] : [1, 0.8, 0.3], lr: 90 });
        sfx(red ? "warn" : "glint", 0.7);
      }
    }
    parried() {
      this.addPs(this.psM * 0.24, 1);
      this.fl = 0.12;
    }
    addPs(v, big2) {
      if (this.st === "stun" || this.dying || this.st === "wait") return;
      this.ps += v;
      this.psT = 2.2;
      if (this.ps >= this.psM) {
        this.ps = this.psM;
        this.breakP();
      }
    }
    breakP() {
      this.go("stun");
      this.anim("stun", 1.2, 1);
      this.vx = 0;
      slow(0.25, 0.5);
      stop2(0.14);
      shake(0.8);
      sfx("break", 1);
      W.flash = 0.5;
      shock(this.x - W.cx, this.y - this.h * 0.6 - W.cy, 0.8);
      fx("parry", this.x, this.y - this.h * 0.7, { d: 0.4, s: 1.8, m: EM, l: [1, 0.8, 0.3], lr: 220 });
      W.cb.toast && W.cb.toast("\uC9C0\uAE08! \uB09A\uC2EF\uC904\uC744 \uB358\uC838\uB77C");
      this.can = 1;
      vib(60);
      this.onBreak && this.onBreak();
    }
    hurt(h3, hx, hy) {
      if (this.dying || this.st === "wait" || this.st === "intro" || this.shut) return false;
      let d = h3.dmg, cr = Math.random() < 0.07 + (has("tooth") ? 0.16 : 0);
      if (this.st === "stun") d *= 1.3;
      if (cr) d *= 1.75;
      if (this.arm) d *= this.arm;
      d = Math.max(1, Math.round(d * rnd(0.94, 1.06)));
      this.hp -= d;
      this.fl = 0.08;
      num(hx + rnd(-12, 12), hy - 14, d, cr ? 1 : 0);
      W.P.onHit(this, h3, d, cr);
      this.addPs(h3.pos || 4);
      if (h3.tag === "melee" && has("barb") && (this.bl = (this.bl || 0) + 1) >= 5) {
        this.bl = 0;
        const q = Math.round(W.P.dmg(26));
        this.hp -= q;
        num(hx, hy - 26, q, 2);
        burst(hx, hy, 14, 220, C3("#ff5a4c", "#a01830"), { life: 0.5 });
        sfx("stab", 0.7);
      }
      const big2 = h3.fin || h3.hv, f2 = sgn(hx - W.P.x);
      fx(big2 ? "hitb" : "hit", hx, hy, { d: big2 ? 0.26 : 0.18, r: rnd(TAU), s: big2 ? 1.2 : 1, l: big2 ? [1, 0.75, 0.4] : [0.5, 0.9, 0.85], m: EM });
      burst(hx, hy, big2 ? 14 : 6, big2 ? 330 : 210, (h3.col || WH2).map((c) => typeof c === "string" ? hex(c) : c), { k: 3, life: 0.32, dir: f2 > 0 ? -0.35 : Math.PI + 0.35, spr: 1.7 });
      sfx(big2 ? "hitb" : "hit", big2 ? 0.9 : 0.7);
      stop2(h3.tag === "shot" || h3.tag === "zap" ? 0.01 : big2 ? h3.hv ? 0.1 : 0.07 : 0.036);
      shake(big2 ? 0.3 : 0.12, f2 * 0.6, 0);
      this.chk();
    }
    chk() {
      if (this.hp <= 0 && !this.dying) {
        this.hp = 0;
        this.lose();
      } else if (this.th && this.hp < this.hpM * this.th[this.ph - 1] && this.st !== "stun") {
        this.ph++;
        this.phase();
      }
    }
    phase() {
      this.go("roar");
      this.anim("roar", 0.5, 1);
      this.shut = 1;
      W.proj.length = 0;
      sfx("roar", 1);
      shake(1);
      slow(0.4, 0.4);
    }
    lose() {
      this.dying = 1;
      this.go("dead");
      this.anim("stun", 1, 1);
      W.proj.length = 0;
      slow(0.16, 1.3);
      stop2(0.25);
      W.flash = 0.9;
      shake(1);
      sfx("break", 1);
      W.over = 1;
      W.cb.bossDown(this);
    }
    base(dt) {
      const sd = BSTR[this.a + "_" + this.an];
      if (sd) {
        const v = this.lx === void 0 ? 0 : (this.x - this.lx) * this.face;
        this.at += v / sd * this.ad;
      } else this.at += dt;
      this.lx = this.x;
      if (this.tn > 0) this.tn -= dt / 0.13;
      if (this.fd === void 0) this.fd = this.face;
      if (this.fd !== this.face) {
        this.fd = this.face;
        if (this.st === "idle") this.tn = 1;
      }
      if (!this.al && this.at >= this.ad && BREC.has(this.an) && !this.dying && this.st !== "stun") this.anim("idle", 1.4, 1);
      this.s += dt;
      this.fl -= dt;
      this.inv -= dt;
      if (this.tH !== null) this.tH -= dt;
      this.psT = (this.psT || 0) - dt;
      if (this.psT < 0 && this.st !== "stun") this.ps = Math.max(0, this.ps - dt * this.psM * 0.045);
      if (this.hp < this.hpV) this.hpV = damp(this.hpV, this.hp, 5, dt);
      else this.hpV = this.hp;
      this.t0 = (this.t0 || 0) + dt;
    }
    step(dt) {
      this.base(dt);
      if (this.st === "stun") {
        if (this.s > 4.2) this.wake();
        return;
      }
      if (this.dying || this.st === "wait") return;
      const f2 = this["p_" + this.st];
      if (f2) f2.call(this, dt * 1, this.P);
      else this.think(dt);
    }
    wake() {
      this.can = 0;
      this.ps = 0;
      this.go("idle");
      this.anim("idle", 0.9, 1);
      this.cd = 0.5;
    }
    frame(a = this.a) {
      return frAt(a, this.an, this.at, this.ad, this.al);
    }
    draw() {
      const m2 = this.fl > 0 ? rgb(1, 0, 0, 1) : M0;
      if (this.tn > 0 && (this.an === "idle" || this.an === "walk" || this.an === "run") && nf(this.a, "turn") > 1) {
        const [i, f2] = turnF(this.tn, this.face);
        spr(this.a, "turn", i, this.x - W.cx, this.y - W.cy, f2 < 0 ? 1 : 0, WHITE, m2);
        return;
      }
      spr(this.a, this.an, this.frame(), this.x - W.cx + (this.st === "dead" ? rnd(-2, 2) : 0), this.y - W.cy, this.face < 0 ? 1 : 0, WHITE, m2);
    }
    /** 예고할 때 몸 둘레에 서는 색 테두리 */
    rim(c) {
      const a = this.a === "hero" ? "hero" : this.a, n2 = this.nmq || this.an, i = this.frame(), x = this.x - W.cx, y = this.y - W.cy, f2 = this.face < 0 ? 1 : 0;
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) spr(a, n2, i, x + dx, y + dy, f2, c, rgb(1, 1, 0, 1));
    }
    rocks(n2, sp = 44) {
      for (let i = 0; i < n2; i++) {
        const x = clamp(this.P.x + (i - (n2 - 1) / 2) * sp + rnd(-10, 10), this.L, this.R);
        drop(x, 0.55 + i * 0.09);
      }
    }
  };
  function drop(x, t, o = {}) {
    W.ents.push({ t: "mark", x, y: ground(x, Math.max(W.cam.y + 90, W.P.y - 34)) ?? W.P.y, s: 0, d: t, tz() {
      const w = Math.max(20, o.w || 20);
      W.mk(x - w / 2, this.y - 150, w, 150, this.s / this.d, 1, { up: 1, lit: 0 });
    }, step(dt) {
      this.s += dt;
      if (this.s >= this.d) {
        this.gone = 1;
        if (o.fire) {
          o.fire(x, this.y);
        } else shot({ x, y: W.cam.y - 20, vy: 340, g: 500, r: 9, a: "misc", n: o.n || "crum", dmg: o.dmg || 13, spin: o.n ? 0 : 6, s: o.s || 1.2, rot: 0, parry: o.parry ?? 0, end: (q) => {
          fx("dust", q.x, q.y, { d: 0.35, s: 1.4 });
          sfx("land", 0.5);
          shake(0.14);
        } });
      }
    }, draw() {
      const k = this.s / this.d;
      const w = Math.round(lerp(26, o.w || 16, k));
      for (let i = 0; i < 3; i++) rect(Math.round(x - W.cx - w / 2) + i, Math.round(this.y - W.cy) - 3 + i, w - i * 2, 1, hex(Math.floor(this.s * 16) & 1 ? "#ff5040" : "#ffd0a0"), EMA(0.4 + 0.6 * k));
    } });
  }
  function wave(x, y, d, o = {}) {
    W.ents.push({ t: "wave", x, y, s: 0, d, h: o.h, step(dt) {
      this.s += dt;
      this.x += d * (o.v || 230) * dt;
      if (Math.random() < 0.7) fx(o.fx || "dust", this.x, this.y - 3, { d: 0.3 });
      if (!this.b && foe({ x: this.x - 9, y: this.y - (o.h || 20), w: 18, h: o.h || 20 }, { dmg: o.dmg || 12, x: this.x - d * 9, parry: 0 })) this.b = 1;
      if (this.s > (o.life || 1.6) || solid(this.x + d * 8, this.y - 8)) this.gone = 1;
    }, draw() {
      if (FXH.wave(this)) return;
      const h3 = (o.h || 20) * (0.8 + 0.2 * Math.sin(this.s * 30)), X6 = Math.round(this.x - W.cx), Y6 = Math.round(this.y - W.cy);
      for (let i = 0; i < 4; i++) {
        const q = Math.round(h3 * (1 - i * 0.24));
        rect(X6 - d * i * 4 - 2, Y6 - q, 4, q, hex(["#ffffff", o.c || "#ffd890", "#d8804c", "#8c4038"][i]), EMA(1 - i * 0.2));
      }
      light2(this.x, this.y - 8, 54, [1, 0.7, 0.4], 0.6);
    } });
  }
  var B1 = class extends Boss {
    constructor(x, y) {
      super({ x, y, hp: 6e3, ps: 330, a: "b1", w: 46, h: 60, name: "\uB4F1\uB300\uC9C0\uAE30", sub: "\uBE5B\uC744 \uC0BC\uD0A8 \uC9D1\uAC8C", th: [0.55] });
      this.hpV = this.hp;
      this.anim("idle", 1.2, 1);
    }
    boxes() {
      const f2 = this.face;
      return [{ x: this.x - 30, y: this.y - 58, w: 66, h: 58 }, { x: this.x - f2 * 28 - 24, y: this.y - 150, w: 48, h: 100 }];
    }
    hx() {
      return this.x + this.face * 24;
    }
    hy() {
      return this.y - 46;
    }
    lamp() {
      const f2 = this.face;
      return [this.x - f2 * 50, this.y - 150];
    }
    think(dt) {
      const p = this.P, dx = p.x - this.x, ax = Math.abs(dx);
      if (this.st === "idle") {
        this.face = sgn(dx);
        this.vx = damp(this.vx, ax > 92 ? this.face * 62 * this.spd : 0, 5, dt);
        this.x = clamp(this.x + this.vx * dt, this.L + 40, this.R - 40);
        this.anim(Math.abs(this.vx) > 10 ? "walk" : "idle", Math.abs(this.vx) > 10 ? 0.8 : 1.6, 1);
        if ((this.cd -= dt) < 0) {
          const n2 = this.choose(ax < 130 ? [["slam", 5], ["slamB", 3], ["spin", 2], ["beam", 1.5]] : [["dash", 4], ["beam", 3], ["spin", 2.4], ["slamB", 2], ["slam", 1]]);
          this.go(n2);
          this.vx = 0;
          this.cmb = this.ph > 1 && Math.random() < 0.6 ? 2 : 1;
        }
      }
    }
    end(c = 0.7) {
      this.go("idle");
      this.cd = c / this.spd;
    }
    p_slam(dt, p) {
      const T5 = 0.66 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("tellR", T5);
        this.tH = T5 + 0.06;
        this.face = sgn(p.x - this.x);
      }
      if (this.q === 1) {
        this.glint(this.x + this.face * 36, this.y - 104);
        if (this.s > T5) {
          this.q = 2;
          this.anim("slamR", 0.44);
          sfx("slam", 0.9);
          shake(0.55, this.face * 0.4, 1);
          fx("dust", this.x + this.face * 70, this.y - 4, { d: 0.4, s: 2 });
          if (this.ph > 1) {
            wave(this.x + this.face * 76, this.y, this.face);
          }
          vib(20);
        }
      } else {
        if (this.s < T5 + 0.14 && !this.b && this.atk({ x: this.face > 0 ? this.x + 8 : this.x - 112, y: this.y - 70, w: 104, h: 70 }, 16)) this.b = 1;
        if (this.s > T5 + 0.42) {
          if (--this.cmb > 0) {
            this.go("slam");
            this.cmb = 0;
          } else this.end(0.55);
        }
      }
    }
    p_slamB(dt, p) {
      const T5 = 0.9 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("tellB", T5);
        this.tH = T5;
        this.face = sgn(p.x - this.x);
      }
      if (this.q === 1) {
        this.glint(this.x + this.face * 36, this.y - 120, 1);
        if (this.s > T5) {
          this.q = 2;
          this.anim("slamB", 0.62);
          sfx("slam", 1);
          sfx("boom", 0.5);
          shake(0.95, 0, 1);
          shock(this.x + this.face * 60 - W.cx, this.y - W.cy, 0.7);
          for (let i = 0; i < 9; i++) fx("dust", this.x + this.face * 60 + rnd(-60, 60), this.y - 4, { d: 0.5, s: 1.4, vy: -30 });
          wave(this.x + this.face * 70, this.y, this.face, { v: 260 });
          wave(this.x - this.face * 30, this.y, -this.face, { v: 260 });
          if (this.ph > 1) this.rocks(5, 58);
          else this.rocks(3, 60);
        }
      } else {
        if (this.s < T5 + 0.16 && !this.b && this.atk({ x: this.face > 0 ? this.x - 10 : this.x - 126, y: this.y - 80, w: 136, h: 80 }, 22, { parry: 0 })) this.b = 1;
        if (this.s > T5 + 0.95) this.end(0.6);
      }
    }
    p_dash(dt, p) {
      const T5 = 0.55 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("roar", T5);
        this.tH = T5 + 0.1;
        this.face = sgn(p.x - this.x);
        sfx("growl", 0.7);
      }
      if (this.q === 1) {
        this.x -= this.face * 26 * dt;
        this.glint(this.x + this.face * 56, this.y - 40);
        if (this.s > T5) {
          this.q = 2;
          this.anim("dash", 0.3, 1);
          sfx("dash", 0.9, 0.6);
        }
      } else if (this.q === 2) {
        this.x += this.face * (430 * this.spd) * dt;
        if (Math.random() < 0.6) fx("dust", this.x - this.face * 50, this.y - 3, { d: 0.34, vx: -this.face * 60 });
        shake(0.12);
        if (!this.b && this.atk({ x: this.face > 0 ? this.x + 4 : this.x - 82, y: this.y - 56, w: 78, h: 56 }, 17)) this.b = 1;
        if (this.x < this.L + 46 || this.x > this.R - 46) {
          this.x = clamp(this.x, this.L + 46, this.R - 46);
          this.q = 3;
          this.s = 0;
          sfx("slam", 1);
          shake(0.9, this.face, 0);
          this.anim("stun", 1.1, 1);
          this.rocks(4, 64);
          this.addPs(12);
        } else if (this.b && this.s > T5 + 0.7) {
          this.q = 3;
          this.s = 0.6;
        }
      } else if (this.s > 1.15) this.end(0.3);
    }
    p_beam(dt, p) {
      const T5 = 0.95;
      const [lx, ly] = this.lamp();
      if (!this.q) {
        this.q = 1;
        this.anim("idle", 1.2, 1);
        this.face = sgn(p.x - this.x);
        this.dir = this.face;
        this.ang = this.dir > 0 ? 2.55 : 0.59;
        sfx("charge", 0.9);
        this.n = this.ph > 1 ? 2 : 1;
      }
      if (this.q === 1) {
        light2(lx, ly, 150, [1, 0.95, 0.7], this.s / T5 * 2, 40);
        this.bm = null;
        for (let i = 0; i < 2; i++) {
          const a = rnd(TAU), r3 = rnd(30, 60);
          part(lx + Math.cos(a) * r3, ly + Math.sin(a) * r3, -Math.cos(a) * r3 * 3, -Math.sin(a) * r3 * 3, 0.3, WH2[0], 4);
        }
        this.pre = this.ang;
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          sfx("beam", 1);
        }
      } else {
        const D_ = 1.75 / this.spd, k = this.s / D_;
        const a = this.dir > 0 ? lerp(2.55, 0.42, k) : lerp(0.59, 2.72, k);
        this.bm = a;
        light2(lx, ly, 200, [1, 0.95, 0.7], 2.4, 40);
        let d = 0;
        while (d < 420 && !solid(lx + Math.cos(a) * d, ly + Math.sin(a) * d)) d += 6;
        this.bl_ = d;
        const ex = lx + Math.cos(a) * d, ey = ly + Math.sin(a) * d;
        light2(ex, ey, 90, [1, 0.8, 0.4], 1.6);
        if (Math.random() < 0.8) burst(ex, ey, 2, 160, FIRE, { k: 3, life: 0.3 });
        const vx2 = p.x - lx, vy2 = p.y - 22 - ly, al = vx2 * Math.cos(a) + vy2 * Math.sin(a), pe = Math.abs(-vx2 * Math.sin(a) + vy2 * Math.cos(a));
        if (al > 0 && al < d + 10 && pe < 13) this.atk({ x: p.x - 8, y: p.y - 40, w: 16, h: 40 }, 18, { parry: 0 });
        if (k >= 1) {
          this.bm = null;
          if (--this.n > 0) {
            this.q = 1;
            this.s = T5 * 0.45;
            this.dir *= -1;
            this.ang = this.dir > 0 ? 2.55 : 0.59;
          } else this.end(0.7);
        }
      }
    }
    p_spin(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("spin", 0.5, 1);
        this.vx = 0;
        sfx("charge", 0.7, 0.7);
        this.n = this.ph > 1 ? 4 : 3;
        this.face = sgn(p.x - this.x);
      }
      if (this.q === 1) {
        this.ad = lerp(0.6, 0.2, this.s / 0.8);
        if (this.s > 0.8) {
          this.q = 2;
          this.vx = this.face * 300 * this.spd;
          this.arm = 0.35;
        }
      } else if (this.q === 2) {
        this.x += this.vx * dt;
        this.ad = 0.2;
        if (Math.random() < 0.7) burst(this.x + rnd(-30, 30), this.y - 3, 1, 170, FIRE, { k: 3, dir: -1.57, spr: 1.5, life: 0.4 });
        if (!this.hT || W.t - this.hT > 0.5) {
          if (this.atk({ x: this.x - 42, y: this.y - 86, w: 84, h: 86 }, 15, { parry: 0 })) this.hT = W.t;
        }
        if (this.x < this.L + 50 || this.x > this.R - 50) {
          this.x = clamp(this.x, this.L + 50, this.R - 50);
          this.vx *= -1;
          sfx("slam", 0.8);
          shake(0.6, sgn(-this.vx), 0);
          if (this.ph > 1) this.rocks(2, 80);
          if (--this.n <= 0) {
            this.q = 3;
            this.s = 0;
            this.arm = 0;
            this.face = sgn(this.vx);
            this.anim("stun", 1.1, 1);
          }
        }
      } else {
        if (this.s > 1.7) this.end(0.3);
      }
    }
    p_roar(dt) {
      this.arm = 0;
      if (this.s > 0.2) shake(0.4);
      if (this.s > 1.3) {
        this.shut = 0;
        this.go("slamB");
        this.cmb = 1;
      }
    }
    draw() {
      super.draw();
      const f2 = this.face, x = this.x - W.cx, y = this.y - W.cy, [lx, ly] = this.lamp();
      light2(lx, ly, 120, [1, 0.95, 0.75], 0.8, 30);
      if (this.bm) {
        const a = this.bm, d = this.bl_ || 300, X6 = lx - W.cx, Y6 = ly - W.cy, c = Math.cos(a), s = Math.sin(a);
        for (const [w, cl, al] of [[17, "#ffe8a0", 0.32], [10, "#fff4c8", 0.6], [4, "#ffffff", 1]]) {
          const e = w * 1.25, m2 = EMA(al), q = hex(cl);
          quad4("white", X6 - s * w * 0.4, Y6 + c * w * 0.4, X6 + s * w * 0.4, Y6 - c * w * 0.4, X6 + c * d + s * e, Y6 + s * d - c * e, X6 + c * d - s * e, Y6 + s * d + c * e, 0, 0, 1, 1, q, m2);
        }
      } else if (this.st === "beam" && this.q === 1) {
        const a = this.ang, X6 = lx - W.cx, Y6 = ly - W.cy;
        for (let d = 20; d < 330; d += 9) if (Math.floor(this.s * 18 + d / 9) & 1) rect(Math.round(X6 + Math.cos(a) * d), Math.round(Y6 + Math.sin(a) * d), 3, 2, hex("#ffe8a0"), EMA(0.8));
      }
    }
  };
  function tent(x, y, t, dmg = 14) {
    W.ents.push({ t: "tent", x, y, s: 0, d: t, tz() {
      if (this.s < this.d) W.mk(x - 14, y - 104, 28, 104, this.s / this.d, 1, { up: 1, lit: 0 });
    }, step(dt) {
      this.s += dt;
      const u = this.s - this.d;
      if (u < 0) {
        if (Math.random() < 0.3) part(x + rnd(-10, 10), y - 2, 0, -rnd(20, 70), 0.3, hex("#e07060"), 0);
      } else {
        if (!this.o) {
          this.o = 1;
          sfx("tent", 0.7);
          shake(0.22, 0, -0.6);
          fx("splash", x, y - 4, { d: 0.4, s: 1.4 });
        }
        if (u < 0.34 && !this.b && foe({ x: x - 13, y: y - 104 * Math.min(1, u / 0.1), w: 26, h: 104 }, { dmg, x, parry: 0 })) this.b = 1;
        if (u > 0.62) this.gone = 1;
      }
    }, draw() {
      const u = this.s - this.d, X6 = Math.round(x - W.cx), Y6 = Math.round(y - W.cy);
      if (u < 0) {
        const k = this.s / this.d, w = Math.round(lerp(34, 20, k));
        for (let i = 0; i < 3; i++) rect(X6 - w / 2 + i, Y6 - 3 + i, w - i * 2, 1, hex(Math.floor(this.s * 18) & 1 ? "#ff5040" : "#ffd0a0"), EMA(0.4 + 0.6 * k));
      } else if (u < 0.13) spr("tent", "up", Math.floor(u / 0.0217), X6, Y6 + 4);
      else if (u < 0.4) spr("tent", "hold", Math.floor(u * 18) % 6, X6, Y6 + 4);
      else spr("tent", "up", 5 - Math.floor((u - 0.4) / 0.038), X6, Y6 + 4);
    } });
  }
  var B2 = class extends Boss {
    constructor(x, y) {
      super({ x, y, hp: 11e3, ps: 430, a: "b2", w: 36, h: 96, name: "\uACBD\uB9E4\uC0AC", sub: "\uBD80\uB974\uB294 \uAC8C \uAC12", th: [0.55] });
      this.hpV = this.hp;
      this.anim("idle", 1.4, 1);
    }
    boxes() {
      return [{ x: this.x - 30, y: this.y - 106, w: 60, h: 104 }];
    }
    hy() {
      return this.y - 60;
    }
    lanes() {
      const n2 = 4, w = (this.R - this.L) / n2;
      return { n: n2, w };
    }
    think(dt) {
      const p = this.P;
      this.face = sgn(p.x - this.x);
      this.anim("idle", 1.4, 1);
      if (this.st === "idle" && (this.cd -= dt) < 0) {
        const ax = Math.abs(p.x - this.x);
        this.go(this.choose(ax < 96 ? [["gavel", 5], ["bid", 3], ["sink", 2], ["spit", 1.5]] : [["bid", 5], ["spit", 3], ["sink", 2.4], ["gavel", 0.8], ...this.ph > 1 ? [["lot", 3.2]] : [], ...W.mobs.length < 3 ? [["crate", 1.4]] : []]));
      }
    }
    end(c = 0.7) {
      this.go("idle");
      this.cd = c / this.spd;
    }
    p_bid(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.n = this.ph > 1 ? ri(3, 4) : ri(2, 3);
        this.anim("sig" + this.n, 0.7, 1);
        sfx("bell", 0.7);
        W.cb.pop(this.x, this.y - 140, ["", "\uD558\uB098", "\uB458", "\uC14B", "\uB137"][this.n] + "!");
      }
      if (this.q === 1 && this.s > 0.7 / this.spd) {
        this.q = 2;
        this.i = 0;
        this.nx = 0;
        this.anim("laugh", 0.6, 1);
      }
      if (this.q === 2) {
        this.nx -= dt;
        if (this.nx < 0 && this.i < this.n) {
          this.i++;
          this.nx = 0.46 / this.spd;
          const x = clamp(p.x + p.vx * 0.22, this.L + 14, this.R - 14);
          tent(x, this.fY, 0.44 / this.spd);
          if (this.ph > 1 && this.i === this.n) {
            tent(x - 60, this.fY, 0.6);
            tent(x + 60, this.fY, 0.6);
          }
        }
        if (this.i >= this.n && this.nx < -0.35) this.end(0.5);
      }
    }
    p_gavel(dt, p) {
      const T5 = 0.56 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("sig1", 0.5, 1);
        this.tH = T5 + 0.05;
        this.face = sgn(p.x - this.x);
        this.cb = this.cb || 0;
      }
      if (this.q === 1) {
        this.glint(this.x + this.face * 46, this.y - 110);
        if (this.s > T5) {
          this.q = 2;
          this.anim("gavel", 0.5);
          sfx("gavel", 1);
          sfx("slam", 0.7);
          shake(0.6, 0, 1);
          W.cb.pop(this.x + this.face * 60, this.y - 50, "\uB099\uCC30!");
          wave(this.x + this.face * 62, this.y, this.face, { v: 250 });
          wave(this.x - this.face * 30, this.y, -this.face, { v: 250 });
        }
      } else {
        if (this.s < T5 + 0.15 && !this.b && this.atk({ x: this.face > 0 ? this.x : this.x - 92, y: this.y - 84, w: 92, h: 84 }, 17)) this.b = 1;
        if (this.s > T5 + 0.6) this.end(0.55);
      }
    }
    p_spit(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("spit", 0.9);
        sfx("inflate", 0.6);
      }
      if (this.q === 1 && this.s > 0.42) {
        this.q = 2;
        sfx("spit", 0.8);
        const n2 = this.ph > 1 ? 7 : 5;
        for (let i = 0; i < n2; i++) {
          const T5 = 1.05 + i * 0.05, tx = p.x + (i - (n2 - 1) / 2) * 54, g2 = 520;
          shot({ x: this.x + this.face * 24, y: this.y - 54, vx: (tx - this.x) / T5, vy: -(g2 * T5 / 2) + (this.fY - this.y + 54) / T5, g: g2, r: 7, a: "misc", n: "ink", dmg: 12, parry: 1, s: 1, rot: 0, trail: hex("#181428"), end: (q) => {
            fx("splash", q.x, q.y, { d: 0.35, c: hex("#4a3a70") });
            burst(q.x, q.y, 6, 130, C3("#181428", "#3a2c60"), { life: 0.4 });
          } });
        }
      }
      if (this.s > 1) this.end(0.6);
    }
    p_sink(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.hookable = false;
        sfx("tent", 0.7, 0.7);
      }
      if (this.q === 1) {
        this.dn = Math.min(1, this.s / 0.4);
        if (this.s > 0.4) {
          this.shut = 1;
          this.q = 2;
          const l = p.x - this.L > this.R - p.x;
          this.tx = clamp(l ? p.x - 120 : p.x + 120, this.L + 50, this.R - 50);
        }
      } else if (this.q === 2) {
        if (Math.random() < 0.5) part(this.tx + rnd(-24, 24), this.fY - 3, 0, -rnd(30, 90), 0.4, hex("#3a2c60"), 0, 0, 3);
        if (this.s > 0.95) {
          this.x = this.tx;
          this.q = 3;
          this.shut = 0;
          sfx("tent", 0.9);
          shake(0.4, 0, -1);
          for (let i = 0; i < 6; i++) fx("splash", this.x + rnd(-40, 40), this.y - 6, { d: 0.4, c: hex("#6a50a0") });
          this.hitUp = 1;
        }
      } else {
        this.dn = Math.max(0, 1 - (this.s - 0.95) / 0.16);
        if (this.s < 1.12 && !this.b && this.atk({ x: this.x - 40, y: this.y - 96, w: 80, h: 96 }, 14, { parry: 0 })) this.b = 1;
        if (this.s > 1.3) {
          this.hookable = true;
          this.dn = 0;
          this.go(Math.random() < 0.6 ? "gavel" : "idle");
          this.cd = 0.3;
        }
      }
    }
    p_lot(dt, p) {
      const { n: n2, w } = this.lanes();
      if (!this.q) {
        this.q = 1;
        this.safe = ri(1, 4);
        this.anim("sig" + this.safe, 0.7, 1);
        sfx("bell", 1);
        W.cb.toast("\uB4E0 \uC190\uAC00\uB77D \uC218\uAC00 \uC548\uC804\uD55C \uC790\uB9AC", 1.8);
        W.cb.pop(this.x, this.y - 140, this.safe + "\uBC88 \uC790\uB9AC!");
      }
      if (this.q === 1) {
        if (this.s > 1.9 / this.spd) {
          this.q = 2;
          sfx("gavel", 1);
          this.anim("gavel", 0.5);
          for (let i = 1; i <= n2; i++) if (i !== this.safe) for (let k = 0; k < 3; k++) tent(this.L + (i - 1) * w + w * (k + 0.5) / 3, this.fY, 0.12 + k * 0.04, 18);
        }
      } else if (this.s > 2.9 / this.spd) {
        if ((this.rep = (this.rep || 0) + 1) % 2) this.go("lot");
        else this.end(0.8);
      }
    }
    p_crate(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("laugh", 0.6, 1);
        sfx("bell", 0.6);
      }
      if (this.q === 1 && this.s > 0.5) {
        this.q = 2;
        for (const d of [-1, 1]) {
          W.mobs.push(new Mob("puffer", clamp(this.x + d * 90, this.L + 20, this.R - 20), this.y - 110, { pop: 1 }));
        }
      }
      if (this.s > 0.9) this.end(0.4);
    }
    p_roar(dt) {
      this.anim("laugh", 0.4, 1);
      if (this.s > 0.2) shake(0.3);
      if (this.s > 1.3) {
        this.shut = 0;
        this.go("lot");
      }
    }
    wake() {
      super.wake();
      this.dn = 0;
      this.hookable = true;
    }
    onBreak() {
      this.dn = 0;
      this.hookable = true;
      this.shut = 0;
    }
    draw() {
      if (this.st === "lot" && this.q === 1) {
        const { n: n2, w } = this.lanes();
        for (let i = 1; i <= n2; i++) {
          const x = Math.round(this.L + (i - 1) * w - W.cx), y = Math.round(this.fY - W.cy);
          rect(x + 3, y - 2, w - 6, 2, hex(Math.floor(this.s * 10) & 1 ? "#ffe070" : "#c87848"), EM);
          text(String(i), x + w / 2, y - 24, hex("#ffe9a8"), "x", 1, hex("#1a0c1c"));
        }
      }
      if (this.dn >= 1) return;
      const m2 = this.fl > 0 ? rgb(1, 0, 0, 1) : M0;
      const off2 = (this.dn || 0) * 120;
      spr(this.a, this.an, this.frame(), this.x - W.cx, this.y - W.cy + off2, this.face < 0 ? 1 : 0, WHITE, off2 ? rgb(this.fl > 0 ? 1 : 0, 0, 0, 1 - (this.dn || 0)) : m2);
    }
  };
  var B3 = class extends Boss {
    constructor(x, y) {
      super({ x, y: y - 60, hp: 4300, ps: 340, a: "b3", w: 30, h: 44, name: "\uB9C9\uCC28", sub: "\uD558\uB298\uB85C \uAC00\uB294 \uB9C8\uC9C0\uB9C9 \uC804\uB3D9\uCC28", th: [0.55] });
      this.hpV = this.hp;
      this.fY = y;
      this.seg = [];
      for (let i = 0; i < 10; i++) this.seg.push({ x: x + 700, y: y - 200, a: 0 });
      this.hist = [];
      this.ang = Math.PI;
      this.x = x + 600;
      this.y = y - 140;
      this.gap = 0;
      this.shut = 0;
    }
    atk(b, k, o) {
      return super.atk(b, k * 0.82, o);
    }
    boxes() {
      const o = [{ x: this.x - 26, y: this.y - 24, w: 52, h: 48 }];
      if (!this.elec) for (let i = 1; i < this.seg.length; i++) {
        const s = this.seg[i];
        o.push({ x: s.x - 20, y: s.y - 18, w: 40, h: 36 });
      }
      return o;
    }
    hy() {
      return this.y;
    }
    hx() {
      return this.x;
    }
    mv(vx2, vy2, dt) {
      this.x += vx2 * dt;
      this.y += vy2 * dt;
      this.ang = Math.atan2(vy2, vx2);
      this.trailp(dt);
    }
    trailp() {
      const h3 = this.hist, l = h3[0];
      if (!l || dist(l[0], l[1], this.x, this.y) > 3) {
        h3.unshift([this.x, this.y]);
        if (h3.length > 240) h3.pop();
      }
      const sp = 40;
      let acc2 = 0, j = 0;
      let px2 = this.x, py2 = this.y;
      for (let i = 0; i < this.seg.length; i++) {
        const need2 = (i + 1) * sp;
        while (j < h3.length && acc2 < need2) {
          acc2 += dist(px2, py2, h3[j][0], h3[j][1]);
          px2 = h3[j][0];
          py2 = h3[j][1];
          j++;
        }
        const s = this.seg[i];
        s.a = Math.atan2(s.y - py2 || 0, s.x - px2 || 0.01);
        const nx = px2, ny = py2;
        s.x = nx;
        s.y = ny;
        const q = i ? this.seg[i - 1] : { x: this.x, y: this.y };
        s.a = Math.atan2(q.y - ny, q.x - nx);
      }
    }
    body(d) {
      if (this.hT && W.t - this.hT < 0.6) return;
      const p = this.P;
      const bs = [{ x: this.x - 24, y: this.y - 22, w: 48, h: 44 }, ...this.seg.map((s) => ({ x: s.x - 16, y: s.y - 15, w: 32, h: 30 }))];
      for (const b of bs) if (this.atk(b, d, { parry: b === bs[0] ? 1 : 0 })) {
        this.hT = W.t;
        break;
      }
    }
    think(dt) {
      if (this.st === "idle") {
        this.x += 0;
        if ((this.cd -= dt) < 0) this.go(this.choose([["pass", 4], ["leap", 3], ["dive", 3], ["coil", 2.4], ...this.ph > 1 ? [["double", 2.6]] : []]));
      }
    }
    end(c = 0.6) {
      this.go("idle");
      this.cd = c / this.spd;
    }
    warn(y, side) {
      W.ents.push({ t: "w", s: 0, x: 0, y, tz() {
        W.mk(W.cx - 20, y - 20, VW + 40, 40, this.s / 0.85, 1, { f: side });
      }, step(dt) {
        this.s += dt;
        if (this.s > 0.85) this.gone = 1;
      }, draw() {
        const Y6 = Math.round(y - W.cy);
        if (Math.floor(this.s * 14) & 1) {
          for (let x = 0; x < VW; x += 18) rect(x, Y6 - 1, 10, 2, hex("#ffe070"), EMA(0.9));
        }
        const X6 = side > 0 ? 6 : VW - 20;
        rect(X6, Y6 - 9, 14, 18, hex("#30101c"), EM);
        text("!", X6 + 7, Y6 - 7, hex("#ffd84c"), "b", 1);
        light2(side > 0 ? W.cx : W.cx + VW, y, 180, [1, 0.9, 0.6], this.s * 1.6);
      } });
    }
    p_pass(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.side = Math.random() < 0.5 ? 1 : -1;
        this.ly = clamp(p.y - 22, this.fY - 150, this.fY - 24);
        this.warn(this.ly, this.side);
        sfx("horn", 0.9);
        this.x = this.side > 0 ? this.L - 120 : this.R + 120;
        this.y = this.ly;
        this.hist = [];
        for (let i = 0; i < 240; i++) this.hist.push([this.x - this.side * i * 3, this.y]);
        this.tH = 0.95;
        this.tR = 999;
      }
      if (this.q === 1) {
        if (this.s > 0.8 / this.spd) {
          this.q = 2;
          sfx("train", 0.9);
        }
      } else {
        this.mv(this.side * 560 * this.spd, Math.sin(this.s * 9) * 20, dt);
        this.body(17);
        shake(0.16);
        const o = this.seg[9].x;
        if (this.side > 0 ? o > this.R + 80 : o < this.L - 80) this.end(0.35);
      }
    }
    p_double(dt, p) {
      if (!this.q) {
        this.go("pass");
        this.dbl = 1;
      }
      this.st = "pass";
    }
    p_leap(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.side = p.x > (this.L + this.R) / 2 ? 1 : -1;
        this.x0 = this.side > 0 ? this.L + 30 : this.R - 30;
        this.x = this.x0;
        this.y = this.fY + 130;
        this.hist = [];
        for (let i = 0; i < 240; i++) this.hist.push([this.x, this.y + i * 3]);
        sfx("horn", 0.7, 0.8);
        drop(this.x0, 0.75, { w: 40, fire: () => {
        } });
        this.tH = 1;
        this.tR = 999;
      }
      if (this.q === 1) {
        if (this.s > 0.75 / this.spd) {
          this.q = 2;
          this.vx = this.side * (this.R - this.L - 60) / 1.55;
          this.vy = -520;
          sfx("train", 0.8);
          shake(0.5, 0, -1);
          for (let i = 0; i < 8; i++) fx("dust", this.x0 + rnd(-30, 30), this.fY - 4, { d: 0.4, s: 1.5 });
        }
      } else {
        this.vy += 670 * dt;
        this.mv(this.vx, this.vy, dt);
        this.body(16);
        if (!this.o && this.y > this.fY - 10 && this.vy > 0) {
          this.o = 1;
          shake(0.7, 0, 1);
          sfx("slam", 0.9);
          wave(this.x, this.fY, 1);
          wave(this.x, this.fY, -1);
          if (this.ph > 1) this.rocks(3, 70);
        }
        if (this.seg[9].y > this.fY + 70 && this.vy > 300 && this.o) {
          this.o = 0;
          this.end(0.45);
        }
      }
    }
    p_dive(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.n = this.ph > 1 ? 3 : 2;
      }
      if (this.q === 1) {
        this.tx = clamp(p.x + p.vx * 0.15, this.L + 30, this.R - 30);
        const x = this.tx;
        this.x = x;
        this.y = this.fY - 420;
        this.hist = [];
        for (let i = 0; i < 240; i++) this.hist.push([x, this.y - i * 3]);
        drop(x, 0.62, { w: 44, fire: () => {
        } });
        sfx("horn", 0.6, 1.2);
        this.q = 2;
        this.s = 0;
        this.o = 0;
      } else if (this.q === 2) {
        if (this.s > 0.55 / this.spd) this.q = 3;
      } else {
        this.mv(0, 760, dt);
        this.body(17);
        if (!this.o && this.y > this.fY) {
          this.o = 1;
          shake(0.8, 0, 1);
          sfx("slam", 1);
          wave(this.x, this.fY, 1, { v: 210 });
          wave(this.x, this.fY, -1, { v: 210 });
        }
        if (this.seg[9].y > this.fY - 40) {
          if (--this.n > 0) this.q = 1;
          else if (this.seg[9].y > this.fY + 80) this.end(0.5);
          else this.n = 0;
        }
      }
    }
    p_coil(dt, p) {
      const cx = (this.L + this.R) / 2, cy = this.fY - 150;
      if (!this.q) {
        this.q = 1;
        this.th_ = -1.57;
        this.x = cx;
        this.y = cy - 260;
        this.hist = [];
        for (let i = 0; i < 240; i++) this.hist.push([cx, this.y - i * 3]);
        this.nx = 0.9;
        this.kk = 0;
      }
      if (this.q === 1) {
        this.mv(0, 430, dt);
        if (this.y > cy - 70) {
          this.q = 2;
          this.s = 0;
        }
      } else if (this.q === 2) {
        this.th_ += 2.5 * dt * this.spd;
        const tx = cx + Math.cos(this.th_) * 120, ty = cy + Math.sin(this.th_) * 66;
        const a = Math.atan2(ty - this.y, tx - this.x), d = dist(tx, ty, this.x, this.y);
        this.mv(Math.cos(a) * Math.min(430, d * 9), Math.sin(a) * Math.min(430, d * 9), dt);
        this.elec = 1;
        this.body(12);
        this.nx -= dt;
        if (this.nx < 0) {
          this.nx = 0.85 / this.spd;
          this.kk++;
          sfx("zap", 0.6);
          const n2 = this.ph > 1 ? 10 : 8, o = rnd(TAU);
          for (let i = 0; i < n2; i++) {
            const an = o + i / n2 * TAU;
            shot({ x: cx, y: cy, vx: Math.cos(an) * 130, vy: Math.sin(an) * 130, dmg: 11, a: "misc", n: "orb", l: [0.5, 1, 0.95], r: 6, life: 4 });
          }
        }
        if (this.s > 4.6) {
          this.q = 3;
          this.elec = 0;
        }
      } else {
        this.mv(0, -560, dt);
        if (this.seg[9].y < this.fY - 440) this.end(0.4);
      }
    }
    onBreak() {
      this.elec = 0;
      this.x = clamp(this.x, this.L + 90, this.R - 90);
      this.sx = this.x;
      this.y = Math.min(this.y, this.fY - 60);
    }
    step(dt) {
      if (this.tgA && this.st === "stun") {
        this.base(dt);
        const f2 = this.tgA === "h" ? 1 : this.tgA === "d" ? 0.55 : 0.8, s = Math.sign(W.P.x - this.x) || 1, t = W.t * (9 + f2 * 7);
        this.ang = (s > 0 ? 0 : Math.PI) + Math.sin(t) * 0.34 * f2 - (this.tgA === "h" ? s * 0.35 : 0);
        this.jw = 0.5 + 0.5 * Math.sin(t * 1.7);
        this.seg.forEach((g2, i) => {
          const w = Math.min(1, i / 3);
          g2.y = clamp(this.fY - 20 - w * (12 + 13 * Math.sin(t * 0.8 - i * 0.9)) * f2, this.fY - 90, this.fY - 17);
        });
        return;
      }
      if (this.st === "stun" || this.dying) {
        this.base(dt);
        this.vy = (this.vy || 0) + 900 * dt;
        const y = Math.min(this.fY - 20, this.y + Math.max(60, this.vy) * dt);
        this.x -= (this.y < this.fY - 22 ? 1 : 0) * 60 * dt * Math.cos(this.ang);
        this.y = y;
        this.ang = damp(this.ang, this.ang > 1.57 || this.ang < -1.57 ? Math.PI : 0, 4, dt);
        this.trailp();
        for (const s of this.seg) s.y = Math.min(this.fY - 17, s.y + 260 * dt);
        if (this.st === "stun" && this.s > 4.2) this.wake();
        return;
      }
      super.step(dt);
    }
    wake() {
      this.can = 0;
      this.ps = 0;
      this.q = 0;
      this.go("flee");
      sfx("horn", 0.8);
    }
    p_flee(dt) {
      this.shut = 1;
      this.mv((this.x > (this.L + this.R) / 2 ? 1 : -1) * 300, -420, dt);
      if (this.s > 1.5) {
        this.shut = 0;
        this.end(0.3);
      }
    }
    p_roar(dt) {
      this.mv(Math.cos(this.s * 3) * 200, -300, dt);
      if (this.s > 0.3) shake(0.3);
      if (this.s > 1.4) {
        this.shut = 0;
        this.go("coil");
      }
    }
    rot(n2, s, m2) {
      const a = (s.a % TAU + TAU) % TAU;
      const i = Math.round((TAU - a) / TAU * 24) % 24;
      spr("b3", n2, i, s.x - W.cx, s.y - W.cy, 0, WHITE, m2);
    }
    draw() {
      const m2 = this.fl > 0 ? rgb(1, 0, 0, 1) : M0;
      for (let i = 9; i >= 0; i--) {
        const s = this.seg[i];
        if (s.x < W.cx - 90 || s.x > W.cx + VW + 90) continue;
        this.rot(i === 9 ? "tail" : "body", s, this.elec && Math.floor(W.t * 20 + i) & 1 ? rgb(0.4, 0, 0, 1) : m2);
        if (this.elec || i % 3 === 0) light2(s.x, s.y, 60, [0.5, 1, 0.95], this.elec ? 0.9 : 0.35);
      }
      this.jw = clamp((this.jw || 0) + (this.st === "pass" || this.st === "dive" || this.st === "leap" ? 0.14 : -0.1), 0, 1);
      this.rot(this.jw > 0.7 ? "bite" : this.jw > 0.3 ? "mid" : "head", { x: this.x, y: this.y, a: this.ang }, m2);
      light2(this.x + Math.cos(this.ang) * 60, this.y + Math.sin(this.ang) * 60, 150, [1, 0.95, 0.75], 1.3, 40);
    }
  };
  var B4 = class extends Boss {
    constructor(x, y) {
      super({ x, y, hp: 13500, ps: 470, a: "b4", w: 12, h: 56, name: "\uBB3C\uC228", sub: "\uC5F4\uB450 \uD574\uC9F8 \uC228\uC744 \uCC38\uB294 \uC0C1\uAD70", th: [0.5] });
      this.hpV = this.hp;
      this.gr = 1;
      this.anim("idle", 1.4, 1);
    }
    boxes() {
      return [{ x: this.x - 15, y: this.y - 60, w: 30, h: 60 }];
    }
    hy() {
      return this.y - 34;
    }
    mv(dt) {
      this.vy = (this.vy || 0) + 1300 * dt;
      this.x = clamp(this.x + this.vx * dt, this.L + 14, this.R - 14);
      this.y += this.vy * dt;
      if (this.y >= this.fY) {
        if (!this.gr && this.vy > 200) fx("dust", this.x, this.fY - 2, { d: 0.3 });
        this.y = this.fY;
        this.vy = 0;
        this.gr = 1;
      } else this.gr = 0;
    }
    step(dt) {
      this.base(dt);
      if (this.st !== "air" && this.st !== "line") this.mv(dt);
      this.tr = (this.tr || []).filter((t) => (t.t -= dt) > 0);
      if (this.st === "stun") {
        this.vx = damp(this.vx, 0, 8, dt);
        if (this.s > 4) this.wake();
        return;
      }
      if (this.dying || this.st === "wait") return;
      const f2 = this["p_" + this.st];
      f2 ? f2.call(this, dt, this.P) : this.think(dt);
    }
    gh() {
      if ((this.g_ = (this.g_ || 0) + 1) % 3 === 0) this.tr.push({ x: this.x, y: this.y, n: this.an, i: this.frame(), f: this.face, t: 0.2 });
    }
    think(dt) {
      const p = this.P, dx = p.x - this.x, ax = Math.abs(dx);
      if (this.st !== "idle") return;
      this.face = sgn(dx);
      const v = ax > 86 ? this.face * 150 * this.spd : ax < 44 ? -this.face * 110 : 0;
      this.vx = damp(this.vx, v, 8, dt);
      this.anim(Math.abs(this.vx) > 40 ? "run" : "idle", Math.abs(this.vx) > 40 ? 0.55 : 1.6, 1);
      if ((this.cd -= dt) < 0) {
        this.vx = 0;
        const n2 = this.choose(ax < 110 ? [["combo", 5], ["guard", 2], ["whirl", 2], ["leap", 1.6]] : [["thrust", 4], ["leap", 3], ["throw", 2.4], ["combo", 2.4], ...this.ph > 1 ? [["line", 3.2]] : []]);
        this.go(n2);
        this.i = 0;
      }
    }
    end(c = 0.5) {
      this.go("idle");
      this.cd = c / this.spd;
    }
    p_combo(dt, p) {
      const seq = this.ph > 1 ? ["sl1", "sl2", "sl1", "thr"] : ["sl1", "sl2", "thr"], T5 = [0.46, 0.34, 0.5, 0.42][this.i] / this.spd * (this.dl || 1);
      if (!this.q) {
        this.q = 1;
        this.s = 0;
        this.b = 0;
        this.gl = 0;
        this.dl = this.i && Math.random() < 0.3 ? 1.6 : 1;
        this.face = sgn(p.x - this.x);
        const k = seq[this.i];
        this.k = k;
        this.anim(k === "thr" ? "tell2" : k === "sl2" ? "tellU" : this.i ? "tell1c" : "tell1", T5);
        this.tH = T5 + 0.05;
      }
      if (this.q === 1) {
        this.vx = damp(this.vx, 0, 10, dt);
        this.glint(this.x - this.face * 20, this.y - 66);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.anim(this.k, 0.5);
          this.vx = this.face * (this.k === "thr" ? 520 : 300);
          sfx(this.k === "thr" ? "stab" : "swing2", 0.8, this.k === "sl2" ? 1.2 : 1);
          fx(this.k === "thr" ? "th_r" : "sl_" + (this.k === "sl2" ? "u" : "d") + "r", this.x + this.face * (this.k === "thr" ? 10 : 18), this.y - 30, { d: 0.2, s: 1.2, f: this.face < 0 ? 1 : 0, m: EM, l: [1, 0.4, 0.3] });
        }
      } else {
        if (!this.b && this.s < 0.15 && this.atk({ x: this.face > 0 ? this.x - 4 : this.x - 86, y: this.y - 66, w: 90, h: 64 }, [13, 13, 15, 17][this.i])) this.b = 1;
        this.vx = damp(this.vx, 0, 9, dt);
        if (this.s > 0.24) {
          this.i++;
          if (this.i < seq.length && Math.abs(p.x - this.x) < 230) this.q = 0;
          else if (this.s > 0.55) this.end(0.55);
        }
      }
    }
    p_thrust(dt, p) {
      const T5 = 0.5 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.face = sgn(p.x - this.x);
        this.anim("tell2", T5);
        this.tH = T5 + 0.1;
        this.tR = 400;
      }
      if (this.q === 1) {
        this.glint(this.x - this.face * 10, this.y - 34);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.anim("thr", 0.5);
          this.vx = this.face * 820;
          sfx("dash", 0.9);
          sfx("stab", 0.7);
        }
      } else {
        if (this.s < 0.24) {
          this.gh();
          if (!this.b && this.atk({ x: this.face > 0 ? this.x - 10 : this.x - 72, y: this.y - 46, w: 82, h: 34 }, 17)) this.b = 1;
        }
        this.vx = damp(this.vx, 0, this.s < 0.18 ? 2 : 12, dt);
        if (this.s > 0.6) this.end(0.35);
      }
    }
    p_leap(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("leap", 0.88);
        this.vy = -560;
        this.gr = 0;
        this.vx = clamp((p.x - this.x) * 1.15, -420, 420);
        this.face = sgn(p.x - this.x);
        sfx("jump", 0.6);
        this.tH = 0.86;
        this.tR = 300;
        this.tY = 400;
      }
      if (this.q === 1) {
        if (this.vy > -60) {
          this.vx = damp(this.vx, clamp((p.x - this.x) * 3, -200, 200), 5, dt);
          this.vy = Math.max(this.vy, this.vy + 900 * dt);
          this.gh();
        }
        this.glint(this.x, this.y - 20);
        if (this.vy > 0 && !this.b && this.atk({ x: this.x - 18, y: this.y - 40, w: 36, h: 60 }, 17)) this.b = 1;
        if (this.gr && this.s > 0.2) {
          this.q = 2;
          this.s = 0;
          this.vx = 0;
          this.anim("land", 0.52);
          shake(0.6, 0, 1);
          sfx("slam", 0.8);
          shock(this.x - W.cx, this.y - W.cy, 0.5);
          wave(this.x + 16, this.y, 1, { v: 270 });
          wave(this.x - 16, this.y, -1, { v: 270 });
        }
      } else if (this.s > 0.55) this.end(0.4);
    }
    p_throw(dt, p) {
      const T5 = 0.44 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("throw", T5 * 2);
        this.face = sgn(p.x - this.x);
        this.n = this.ph > 1 ? 3 : 1;
      }
      if (this.q === 1 && this.s > T5) {
        this.q = 2;
        this.s = 0;
        const a = Math.atan2(p.y - 22 - (this.y - 34), p.x - this.x);
        sfx("shoot", 0.8, 0.8);
        const n2 = this.n;
        for (let i = 0; i < n2; i++) {
          const o = (i - (n2 - 1) / 2) * 0.2;
          shot({ x: this.x + this.face * 20, y: this.y - 34, vx: Math.cos(a + o) * 470, vy: Math.sin(a + o) * 470, dmg: 14, a: "misc", n: "bolt", rot: 1, s: 1.3, r: 7, life: 2, src: this });
        }
      }
      if (this.q === 2 && this.s > 0.5) this.end(0.3);
    }
    p_whirl(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("tell2", 0.5);
        this.tH = 0.55;
      }
      if (this.q === 1) {
        this.glint(this.x, this.y - 40, 1);
        if (this.s > 0.5) {
          this.q = 2;
          this.s = 0;
          this.anim("spin", 0.28, 1);
          this.dir = sgn(p.x - this.x);
        }
      } else {
        this.vx = damp(this.vx, this.dir * 270 * this.spd, 6, dt);
        if (this.x < this.L + 20 || this.x > this.R - 20) this.dir *= -1;
        if (Math.floor(this.s * 7) !== this.n_) {
          this.n_ = Math.floor(this.s * 7);
          fx("sl_or", this.x, this.y - 28, { d: 0.16, m: EM, l: [1, 0.4, 0.3] });
          sfx("swing1", 0.5, 1.2);
        }
        if (!this.hT || W.t - this.hT > 0.5) {
          if (this.atk({ x: this.x - 48, y: this.y - 54, w: 96, h: 46 }, 14, { parry: 0 })) this.hT = W.t;
        }
        if (this.s > 1.5) {
          this.vx = 0;
          this.anim("stun", 1.1, 1);
          if (this.s > 2.2) this.end(0.3);
        }
      }
    }
    p_guard(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("guard", 1, 1);
        this.vx = 0;
        sfx("glint", 0.4);
      }
      this.face = sgn(p.x - this.x);
      if (this.s > 1.1) this.end(0.1);
    }
    hurt(h3, x, y) {
      if (this.st === "guard" && h3.tag === "melee") {
        fx("parry", x, y, { d: 0.24, m: EM });
        sfx("parry", 0.7);
        stop2(0.08);
        W.P.vx = -W.P.face * 200;
        this.go("combo");
        this.i = 1;
        return;
      }
      return super.hurt(h3, x, y);
    }
    p_line(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("kneel", 1.4, 1);
        this.lines = [];
        this.n = 5;
        this.i = 0;
        W.dim = 1;
        sfx("breath", 1);
        this.shut = 1;
        for (let i = 0; i < 14; i++) part(this.x + rnd(-10, 10), this.y - rnd(0, 50), 0, -rnd(40, 110), 1, WH2[1], 2, 0, 3);
      }
      if (this.q === 1) {
        const k = Math.floor((this.s - 0.6) / 0.26);
        if (k >= this.lines.length && k < this.n && k >= 0) {
          const a = [0, -0.5, 0.5, -0.28, 0.3][k] + rnd(-0.1, 0.1), cx = clamp(p.x + p.vx * 0.1, this.L + 20, this.R - 20), cy = p.y - 24;
          this.lines.push({ x0: cx - Math.cos(a) * 700, y0: cy - Math.sin(a) * 700, x1: cx + Math.cos(a) * 700, y1: cy + Math.sin(a) * 700, a, t: 0 });
          sfx("glint", 0.6, 1 + k * 0.1);
        }
        if (this.s > 0.6 + this.n * 0.26 + 0.34) {
          this.q = 2;
          this.s = 0;
          this.tH = 0;
        }
      } else if (this.q === 2) {
        const k = Math.floor(this.s / 0.17);
        if (k !== this.i_) {
          this.i_ = k;
          const l = this.lines[k];
          if (l) {
            l.go = 1;
            sfx("stab", 0.9, 1 + k * 0.06);
            shake(0.4);
            const vx2 = p.x - l.x0, vy2 = p.y - 22 - l.y0, pe = Math.abs(-vx2 * Math.sin(l.a) + vy2 * Math.cos(l.a));
            if (pe < 17) this.atk({ x: p.x - 8, y: p.y - 40, w: 16, h: 40 }, 16, { parry: 1 });
            W.flash = 0.12;
          } else {
            this.q = 3;
            this.s = 0;
            W.dim = 0;
            this.shut = 0;
            this.x = clamp(p.x - p.face * 110, this.L + 20, this.R - 20);
            this.y = this.fY;
            this.face = sgn(p.x - this.x);
            this.anim("land", 0.4);
            sfx("land", 0.6);
          }
        }
      } else {
        this.i_ = -1;
        if (this.s > 1.3) this.end(0.3);
      }
    }
    p_roar(dt, p) {
      this.anim("kneel", 1.4, 1);
      if (this.s > 1.2) {
        this.shut = 0;
        this.go("line");
      }
    }
    onBreak() {
      W.dim = 0;
      this.lines = null;
      this.shut = 0;
    }
    draw() {
      for (const t of this.tr || []) spr("b4", t.n, t.i, t.x - W.cx, t.y - W.cy, t.f < 0 ? 1 : 0, hex("#a0fff0", 0), EMA(t.t * 2));
      if (this.lines && this.st === "line") for (const l of this.lines) {
        l.t += 1 / 60;
        if (!l.go) {
          const u = clamp(l.t / 0.4, 0, 1), X02 = l.x0 - W.cx, Y02 = l.y0 - W.cy, X12 = l.x1 - W.cx, Y12 = l.y1 - W.cy;
          line(X02, Y02, X12, Y12, hex("#140a18"), EMA(0.6), 7);
          line(X02, Y02, X12, Y12, hex(Math.floor(W.rt * 16) & 1 ? "#fff8ea" : "#ffc83c"), EMA(0.45 + 0.55 * u), 3);
          continue;
        }
        const c = l.go ? "#ffffff" : "#7cf0e0", w = l.go ? Math.max(1, 9 - (l.gt = (l.gt || 0) + 1) * 0.7) : 1;
        const X0 = l.x0 - W.cx, Y0 = l.y0 - W.cy, X1 = l.x1 - W.cx, Y1 = l.y1 - W.cy, nx = -Math.sin(l.a) * w / 2, ny = Math.cos(l.a) * w / 2;
        if (l.go) {
          if (l.gt < 13) quad4("white", X0 - nx, Y0 - ny, X1 - nx, Y1 - ny, X1 + nx, Y1 + ny, X0 + nx, Y0 + ny, 0, 0, 1, 1, hex(c), EM);
        } else line(X0, Y0, X1, Y1, hex(c), EMA(0.5 + 0.4 * Math.sin(l.t * 30)));
      }
      if (this.st === "line" && this.q === 2) return;
      const f2 = this.fl > 0 ? rgb(1, 0, 0, 1) : M0;
      const s = this.face;
      const ty = this.y - 50;
      line(this.x - s * 10 - W.cx, ty - W.cy, this.x - s * 26 - W.cx, -10, hex("#e8e2d4", 0.5), EMA(0.7));
      spr("b4", this.an, this.frame(), this.x - W.cx, this.y - W.cy, s < 0 ? 1 : 0, WHITE, f2);
      light2(this.x + s * 6, this.y - 52, 70, [0.5, 1, 0.95], 0.9);
    }
  };
  var B5 = class extends Boss {
    constructor(x, y) {
      super({ x, y, hp: 17e3, ps: 540, a: "b5", w: 40, h: 60, name: "\uB09A\uC2DC\uAFBC", sub: "\uB2EC\uC744 \uCC0C\uB85C \uC4F0\uB294 \uC790", th: [0.62, 0.2] });
      this.hpV = this.hp;
      this.cx = (this.L + this.R) / 2;
      this.x = this.cx;
      this.y = y;
      this.by = y + 6;
      this.h1 = { x: this.cx - 150, y: y - 150, n: "open", f: 1, i: 0, s: -1 };
      this.h2 = { x: this.cx + 150, y: y - 150, n: "open", f: -1, i: 0, s: 1 };
      this.hd = 0;
      this.anim("idle", 2, 1);
      this.low = 0;
    }
    hy() {
      return this.by - 150 + this.low * 76;
    }
    hx() {
      return this.x;
    }
    boxes() {
      const o = [];
      for (const h3 of [this.h1, this.h2]) if (h3.hot || this.st === "stun") o.push({ x: h3.x - 28, y: h3.y - 24, w: 56, h: 48 });
      o.push({ x: this.x - 34, y: this.by - 170 + this.low * 78, w: 68, h: 44 });
      return o;
    }
    home(h3, dt, k = 4) {
      h3.x = damp(h3.x, this.cx + h3.s * (150 + Math.sin(W.t * 1.1 + h3.s) * 10), k, dt);
      h3.y = damp(h3.y, this.fY - 142 + Math.sin(W.t * 1.5 + h3.s) * 10, k, dt);
      h3.hot = 0;
      h3.n = "open";
      h3.i = Math.floor(W.t * 2) % 2;
      h3.r = 0;
    }
    think(dt) {
      if (this.st === "idle") {
        this.home(this.h1, dt);
        this.home(this.h2, dt);
        this.low = damp(this.low, 0.12, 3, dt);
        if ((this.cd -= dt) < 0) this.go(this.choose([["fist", 4], ["sweep", 3], ["grab", 3], ["hooks", 2.6], ["eye", 2], ...this.ph > 1 ? [["ball", 3], ["clap", 2.6]] : []]));
      }
    }
    step(dt) {
      this.base(dt);
      this.x = this.cx + Math.sin(W.t * 0.5) * 16;
      if (this.st === "stun") {
        this.low = damp(this.low, 1, 5, dt);
        for (const h3 of [this.h1, this.h2]) {
          h3.y = damp(h3.y, this.fY - 24, 6, dt);
          if (this.tgA) {
            h3.n = "claw";
            h3.i = Math.floor(W.t * (this.tgA === "h" ? 16 : 9) + (h3.s > 0 ? 4 : 0)) % 10;
            const d = Math.sign(W.P.x - this.cx) || 1;
            h3.x = damp(h3.x, this.cx + h3.s * (this.tgA === "h" ? 168 : 112) + (this.tgA === "d" ? d * 26 : 0) + Math.sin(W.t * 31 + h3.s) * 1.5, 5, dt);
            h3.y = this.fY - 22 + Math.sin(W.t * 23 + h3.s * 2) * 1.5;
          } else {
            h3.n = "flat";
            h3.i = 0;
            h3.x = damp(h3.x, this.cx + h3.s * 130, 4, dt);
          }
        }
        if (this.s > 4.4) this.wake();
        return;
      }
      if (this.dying || this.st === "wait") {
        if (this.dying) this.low = damp(this.low, 1, 3, dt);
        return;
      }
      const f2 = this["p_" + this.st];
      f2 ? f2.call(this, dt, this.P) : this.think(dt);
      if (this.st !== "idle") this.low = damp(this.low, this.lowT || 0.12, 3, dt);
    }
    atk(b, k, o) {
      return super.atk(b, k * 1.22, o);
    }
    end(c = 0.6) {
      this.go("idle");
      this.cd = c * 0.72 / this.spd;
      this.lowT = 0;
    }
    nearH(p) {
      return Math.abs(this.h1.x - p.x) < Math.abs(this.h2.x - p.x) ? this.h1 : this.h2;
    }
    p_fist(dt, p) {
      const T5 = 0.68 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.H = this.nearH(p);
        this.n = this.ph > 1 ? 3 : 2;
        this.s = 0;
      }
      const h3 = this.H, o = h3 === this.h1 ? this.h2 : this.h1;
      if (this.q !== 3) this.home(o, dt);
      if (this.q === 1) {
        h3.n = "fist";
        h3.r = -1.57 * h3.s;
        h3.r = 0;
        h3.x = damp(h3.x, p.x + h3.s * 4, 9, dt);
        h3.y = damp(h3.y, this.fY - 170, 9, dt);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.gx = h3.x;
          this.b = 0;
        }
      } else if (this.q === 2) {
        h3.y += 1100 * dt;
        if (!this.b && this.atk({ x: h3.x - 30, y: h3.y - 26, w: 60, h: 52 }, 18, { parry: 0 })) this.b = 1;
        if (h3.y >= this.fY - 22) {
          h3.y = this.fY - 22;
          this.q = 3;
          this.s = 0;
          h3.hot = 1;
          sfx("slam", 1);
          shake(0.9, 0, 1);
          shock(h3.x - W.cx, h3.y - W.cy, 0.6);
          for (let i = 0; i < 7; i++) fx("splash", h3.x + rnd(-40, 40), this.fY - 6, { d: 0.4, c: WHITE });
          wave(h3.x + 30, this.fY, 1, { c: "#ffffff" });
          wave(h3.x - 30, this.fY, -1, { c: "#ffffff" });
        }
      } else {
        this.home(o, dt);
        if (this.s > (this.n > 1 ? 0.5 : 1.5)) {
          if (--this.n > 0) {
            this.q = 1;
            this.s = T5 * 0.25;
            h3.hot = 0;
            if (this.ph > 1) this.H = o;
          } else this.end(0.4);
        }
      }
    }
    p_sweep(dt, p) {
      const T5 = 0.75 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.H = pick([this.h1, this.h2]);
        this.tH = T5 + 0.35;
        this.tR = 999;
      }
      const h3 = this.H, o = h3 === this.h1 ? this.h2 : this.h1;
      this.home(o, dt);
      if (this.q === 1) {
        h3.n = "flat";
        h3.i = 0;
        h3.x = damp(h3.x, h3.s < 0 ? this.L - 20 : this.R + 20, 8, dt);
        h3.y = damp(h3.y, this.fY - 24, 8, dt);
        if (this.s > T5 - 0.3) lights;
        if (this.s > T5) {
          this.q = 2;
          sfx("dash", 1, 0.6);
          this.b = 0;
        }
      } else {
        h3.x -= h3.s * 620 * this.spd * dt;
        h3.hot = 1;
        if (Math.random() < 0.8) fx("splash", h3.x, this.fY - 4, { d: 0.35, c: WHITE, vy: -40 });
        shake(0.14);
        if (!this.b && this.atk({ x: h3.x - 34, y: h3.y - 20, w: 68, h: 44 }, 17, { parry: 0 })) this.b = 1;
        if (h3.s < 0 ? h3.x > this.R + 60 : h3.x < this.L - 60) {
          h3.x = h3.s < 0 ? this.L - 80 : this.R + 80;
          this.end(0.5);
        }
      }
    }
    p_grab(dt, p) {
      const T5 = 1 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.H = this.nearH(p);
        this.tH = T5 + 0.06;
        this.tR = 999;
        this.tY = 400;
        sfx("charge", 0.6);
      }
      const h3 = this.H, o = h3 === this.h1 ? this.h2 : this.h1;
      this.home(o, dt);
      if (this.q === 1) {
        h3.n = "open";
        h3.i = 1;
        const tx = p.x + h3.s * 96, ty = p.y - 34;
        h3.x = damp(h3.x, tx, 6, dt);
        h3.y = damp(h3.y, ty, 6, dt);
        this.glint(h3.x - h3.s * 20, h3.y - 20);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.b = 0;
          sfx("swing2", 1, 0.6);
        }
      } else if (this.q === 2) {
        h3.x -= h3.s * 520 * dt;
        h3.n = "grab";
        h3.i = Math.min(2, Math.floor(this.s * 12));
        h3.hot = 1;
        if (!this.b && this.s < 0.24 && this.atk({ x: h3.x - 38, y: h3.y - 28, w: 76, h: 56 }, 19)) this.b = 1;
        if (this.s > 0.26) {
          this.q = 3;
          this.s = 0;
        }
      } else {
        h3.n = "fist";
        h3.i = 0;
        if (this.s > 1) this.end(0.5);
      }
    }
    parried() {
      super.parried();
      if (this.H) {
        this.H.x += this.H.s * 60;
        this.q = 3;
        this.s = -0.6;
        this.H.hot = 1;
        this.H.n = "open";
      }
    }
    p_hooks(dt, p) {
      this.home(this.h1, dt);
      this.home(this.h2, dt);
      if (!this.q) {
        this.q = 1;
        this.k = 0;
        this.nx = 0.2;
        this.mo = ri(0, 2);
        this.h1.n = this.h2.n = "point";
      }
      this.h1.n = this.h2.n = "point";
      this.h1.i = this.h2.i = 0;
      this.nx -= dt;
      const N4 = this.ph > 1 ? 14 : 10;
      if (this.nx < 0 && this.k < N4) {
        const w = this.R - this.L;
        let x;
        if (this.mo === 0) x = this.L + w * (this.k * 0.618 % 1);
        else if (this.mo === 1) x = this.L + w * (this.k / (N4 - 1));
        else x = clamp(p.x + rnd(-24, 24), this.L, this.R);
        this.k++;
        this.nx = (this.mo === 2 ? 0.34 : 0.17) / this.spd;
        drop(x, 0.6, { n: "hookd", s: 1.3, dmg: 13, w: 18 });
      }
      if (this.k >= N4 && this.nx < -1) this.end(0.5);
    }
    p_eye(dt, p) {
      this.home(this.h1, dt);
      this.home(this.h2, dt);
      this.lowT = 0.7;
      const ex = this.x, ey = this.by - 150 + this.low * 78;
      if (!this.q) {
        this.q = 1;
        this.anim("wide", 0.5, 1);
        sfx("charge", 1);
        this.dir = p.x > this.x ? -1 : 1;
      }
      if (this.q === 1) {
        light2(ex, ey, 200, [0.9, 1, 0.9], this.s * 1.6, 40);
        if (this.s > 1) {
          this.q = 2;
          this.s = 0;
          sfx("beam", 1);
        }
      } else {
        const D_ = 2 / this.spd, k = this.s / D_, a = 1.57 + this.dir * lerp(1.12, -1.12, k);
        this.bm = a;
        light2(ex, ey, 220, [0.9, 1, 0.9], 2.4, 40);
        const vx2 = p.x - ex, vy2 = p.y - 22 - ey, al = vx2 * Math.cos(a) + vy2 * Math.sin(a), pe = Math.abs(-vx2 * Math.sin(a) + vy2 * Math.cos(a));
        if (al > 0 && pe < 14) this.atk({ x: p.x - 8, y: p.y - 40, w: 16, h: 40 }, 18, { parry: 0 });
        let d = 20;
        while (d < 420 && !solid(ex + Math.cos(a) * d, ey + Math.sin(a) * d)) d += 6;
        this.bl_ = d;
        if (Math.random() < 0.8) burst(ex + Math.cos(a) * d, ey + Math.sin(a) * d, 2, 180, WH2, { k: 3, life: 0.3 });
        if (k >= 1) {
          this.bm = null;
          this.anim("idle", 2, 1);
          if (this.s > D_ + 0.9) this.end(0.4);
        }
      }
    }
    p_ball(dt, p) {
      this.home(this.h1, dt);
      this.home(this.h2, dt);
      if (!this.q) {
        this.q = 1;
        this.B = { x: this.cx, y: this.fY - 460, a: 0 };
        this.n = 0;
        sfx("horn", 0.7, 0.5);
        this.dir = p.x > this.cx ? -1 : 1;
        this.lowT = 0;
      }
      const b = this.B;
      if (this.q === 1) {
        const k = Math.min(1, this.s / 1);
        b.x = this.cx + this.dir * (this.R - this.L) * 0.55;
        b.y = lerp(this.fY - 460, this.fY - 190, k);
        if (this.s > 1.05) {
          this.q = 2;
          this.s = 0;
          this.hits = 0;
          sfx("dash", 1, 0.5);
        }
      } else if (this.q === 2) {
        const w = 1.25 * this.spd, k = this.s * w;
        const ph = Math.cos(k * Math.PI);
        b.x = this.cx + this.dir * (this.R - this.L) * 0.55 * ph;
        b.y = this.fY - 46 - Math.pow(Math.abs(ph), 1.6) * 150;
        if (!this.hT || W.t - this.hT > 0.6) {
          if (this.atk({ x: b.x - 34, y: b.y - 34, w: 68, h: 68 }, 19, { parry: 0 })) this.hT = W.t;
        }
        const c = Math.floor(k + 0.5);
        if (c !== this.hits) {
          this.hits = c;
          sfx("slam", 0.8);
          shake(0.5, this.dir, 0);
        }
        if (k > (this.ph > 2 ? 4 : 3)) {
          this.q = 3;
          this.s = 0;
        }
      } else {
        b.y -= 300 * dt;
        if (this.s > 1.2) {
          this.B = null;
          this.end(0.4);
        }
      }
    }
    p_clap(dt, p) {
      const T5 = 0.85 / this.spd, a = this.h1, b = this.h2;
      if (!this.q) {
        this.q = 1;
        this.tH = T5 + 0.12;
        this.tR = 999;
        this.tY = 400;
      }
      if (this.q === 1) {
        for (const h3 of [a, b]) {
          h3.n = "open";
          h3.i = 0;
          h3.x = damp(h3.x, p.x + h3.s * 150, 7, dt);
          h3.y = damp(h3.y, p.y - 34, 7, dt);
        }
        this.glint(p.x, p.y - 70, 1);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.tx = p.x;
          this.b = 0;
        }
      } else if (this.q === 2) {
        for (const h3 of [a, b]) {
          h3.x -= h3.s * 980 * dt;
          h3.hot = 1;
        }
        if (!this.b && (this.atk({ x: a.x - 30, y: a.y - 28, w: 60, h: 56 }, 20, { parry: 0 }) || this.atk({ x: b.x - 30, y: b.y - 28, w: 60, h: 56 }, 20, { parry: 0 }))) this.b = 1;
        if (a.x >= b.x - 46) {
          this.q = 3;
          this.s = 0;
          sfx("slam", 1);
          sfx("boom", 0.7);
          shake(1);
          W.flash = 0.3;
          shock((a.x + b.x) / 2 - W.cx, a.y - W.cy, 0.8);
          for (let i = 0; i < 10; i++) {
            const q = i / 10 * TAU;
            shot({ x: (a.x + b.x) / 2, y: a.y, vx: Math.cos(q) * 190, vy: Math.sin(q) * 190, dmg: 11, l: [1, 0.4, 0.3] });
          }
        }
      } else if (this.s > 1) this.end(0.4);
    }
    p_roar(dt) {
      this.shut = 1;
      this.anim("wide", 0.4, 1);
      this.B = null;
      this.bm = null;
      this.home(this.h1, dt);
      this.home(this.h2, dt);
      if (this.s > 0.2) shake(0.4);
      if (this.s > 1.4) {
        this.shut = 0;
        this.anim("idle", 2, 1);
        if (this.ph === 3) {
          this.shut = 1;
          this.go("wait");
          W.cb.finale(this);
        } else this.go("ball");
      }
    }
    onBreak() {
      this.B = null;
      this.bm = null;
    }
    drawBack() {
      const m2 = this.fl > 0 ? rgb(1, 0, 0, 1) : M0;
      spr("b5", this.an, this.frame(), this.x - W.cx + (this.dying ? rnd(-2, 2) : 0), this.by + this.low * 78 - W.cy, 0, WHITE, m2);
      light2(this.x, this.by - 150 + this.low * 78, 110, [0.9, 1, 0.85], 0.7, 30);
    }
    draw() {
      const m2 = this.fl > 0 ? rgb(1, 0, 0, 1) : M0;
      if (this.bm) {
        const ex = this.x - W.cx, ey = this.by - 150 + this.low * 78 - W.cy, a = this.bm, d = this.bl_ || 300, c = Math.cos(a), s = Math.sin(a);
        for (const [w, cl, al] of [[18, "#c8ffe8", 0.32], [11, "#e8fff0", 0.6], [5, "#ffffff", 1]]) quad4("white", ex - s * w * 0.4, ey + c * w * 0.4, ex + s * w * 0.4, ey - c * w * 0.4, ex + c * d + s * w, ey + s * d - c * w, ex + c * d - s * w, ey + s * d + c * w, 0, 0, 1, 1, hex(cl), EMA(al));
      }
      for (const h3 of [this.h1, this.h2]) {
        const w = h3.n === "grab" ? "fist" : h3.n, v = w === "open" ? 0 : 1;
        h3.b ?? (h3.b = "fist");
        h3.k ?? (h3.k = 0);
        if (v && h3.b !== w) {
          h3.k -= 0.2;
          if (h3.k <= 0) {
            h3.k = 0;
            h3.b = w;
          }
        } else h3.k = clamp(h3.k + (v ? 0.16 : -0.09), 0, 1);
        const hn = h3.k <= 0 ? "open" : h3.b, hi2 = h3.k <= 0 ? Math.floor(W.t * 7) % 12 : Math.round(h3.k * (nf("hand", h3.b) - 1));
        spr("hand", hn, hi2, h3.x - W.cx, h3.y - W.cy, h3.s < 0 ? 1 : 0, WHITE, h3.hot && Math.floor(W.t * 12) & 1 && this.st !== "sweep" ? rgb(0.18, 0, 0, 1) : m2);
      }
      if (this.B) {
        const b = this.B;
        line(b.x - W.cx, b.y - W.cy - 30, this.cx - W.cx, -30, hex("#ffffff"), EM);
        spr("misc", "ball", 0, b.x - W.cx, b.y - W.cy);
        light2(b.x, b.y, 140, [1, 0.9, 0.7], 0.9);
      }
    }
  };
  var mkBoss = (n2, x, y) => new [null, B1, B2, B3, B4, B5][n2](x, y);

  // web/src/mid.js
  var WH3 = hex("#ffffff");
  var ICE = ["#c0e8ec", "#ffffff", "#78b4c8"].map((c) => hex(c));
  var Mid = class extends Boss {
    constructor(o) {
      super(o);
      this.mid = 1;
      this.hpV = this.hp;
      this.gr = 1;
      this.sm = 0.55;
    }
    end(c = 0.6) {
      this.go("idle");
      this.cd = c / this.spd;
    }
    mv(dt) {
      this.vy = (this.vy || 0) + 1300 * dt;
      this.x = clamp(this.x + this.vx * dt, this.L + 18, this.R - 18);
      this.y += this.vy * dt;
      if (this.y >= this.fY) {
        if (!this.gr && this.vy > 200) fx("dust", this.x, this.fY - 2, { d: 0.3 });
        this.y = this.fY;
        this.vy = 0;
        this.gr = 1;
      } else this.gr = 0;
    }
    step(dt) {
      this.base(dt);
      if (!this.air) this.mv(dt);
      if (this.st === "stun") {
        this.vx = damp(this.vx, 0, 7, dt);
        if (this.s > 4.1) this.wake();
        return;
      }
      if (this.dying || this.st === "wait") {
        this.vx = damp(this.vx, 0, 6, dt);
        return;
      }
      const f2 = this["p_" + this.st];
      f2 ? f2.call(this, dt, this.P) : this.think(dt);
    }
    walk(dt, keep2, sp, an = "walk") {
      const dx = this.P.x - this.x, ax = Math.abs(dx);
      this.face = sgn(dx);
      this.vx = damp(this.vx, ax > keep2 ? this.face * sp * this.spd : 0, 6, dt);
      this.anim(Math.abs(this.vx) > 12 ? an : "idle", Math.abs(this.vx) > 12 ? 0.8 : 1.5, 1);
      return ax;
    }
    p_roar() {
      if (this.s > 0.2) shake(0.25);
      if (this.s > 1) {
        this.shut = 0;
        this.end(0.2);
      }
    }
  };
  var Bro = class extends Mid {
    constructor(x, y, i, m2) {
      super({ x, y, hp: 3900, ps: 240, a: i ? "m1b" : "m1a", w: 24, h: 46, name: "\uAC74\uC774\uC640 \uBB3C\uC774", sub: "\uD56D\uAD6C\uC5D0 \uB0A8\uC740 \uBC30\uACE0\uD508 \uD615\uC81C", th: [0.5] });
      this.br = i;
      if (m2) {
        this.m = m2;
        this.hookable = true;
      }
      this.anim("idle", 1.3, 1);
    }
    hurt(h3, x, y) {
      if (!this.m) return super.hurt(h3, x, y);
      if (this.m.dying) return false;
      this.fl = 0.08;
      return this.m.hurt(h3, x, y);
    }
    breakP() {
      super.breakP();
      if (this.tw) {
        this.tw.go("stun");
        this.tw.anim("stun", 1.2, 1);
        this.tw.vx = 0;
      }
    }
    wake() {
      super.wake();
      if (this.tw) this.tw.end(0.6);
    }
    lose() {
      super.lose();
      if (this.tw) {
        this.tw.dying = 1;
        this.tw.anim("stun", 1.2, 1);
      }
    }
    phase() {
      super.phase();
      if (this.tw && !this.m) {
        this.tw.go("roar");
        this.tw.anim("roar", 0.5, 1);
      }
    }
    p_roar(dt) {
      super.p_roar(dt);
      if (this.st === "idle" && this.tw) this.tw.end(0.9);
    }
    think(dt) {
      if (this.st !== "idle") return;
      const ax = this.walk(dt, this.br ? 150 : 78, 62);
      if (this.m) {
        this.cd = 1;
        return;
      }
      if ((this.cd -= dt) < 0) {
        const o = this.tw, A2 = Math.random() < 0.5 && o.st === "idle" ? o : this;
        const n2 = this.choose([["leap", 4], ["bite", Math.abs(this.P.x - A2.x) < 150 ? 4 : 1.5], ["spit", 2.4], ...this.ph > 1 ? [["both", 4]] : []]);
        if (n2 === "both") {
          this.go("leap");
          W.cb.later(0.55, () => {
            if (o.st === "idle" && !this.dying) o.go("leap");
          });
        } else A2.go(n2);
        if (A2 !== this) {
          this.cd = 1.5 / this.spd;
        } else if (this.ph > 1 && o.st === "idle") W.cb.later(0.9, () => o.st === "idle" && !this.dying && o.go(pick(["spit", "bite"])));
      }
    }
    p_leap(dt, p) {
      const T5 = 0.5 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("tell", T5);
        this.tH = T5 + 0.5;
        this.face = sgn(p.x - this.x);
      }
      if (this.q === 1) {
        this.vx = damp(this.vx, 0, 9, dt);
        if (this.s > T5) {
          this.q = 2;
          this.vy = -470;
          this.gr = 0;
          this.vx = clamp((p.x - this.x) * 1.35, -380, 380);
          this.anim("leap", 0.72);
          sfx("croak", 0.8, 0.7);
        }
      } else if (this.q === 2) {
        this.glint(this.x + this.face * 20, this.y - 60);
        if (this.vy > 60 && !this.b && this.atk({ x: this.x - 28, y: this.y - 44, w: 56, h: 48 }, 13)) this.b = 1;
        if (this.gr && this.s > T5 + 0.2) {
          this.q = 3;
          this.s = 0;
          this.vx = 0;
          this.anim("land", 0.4);
          sfx("slam", 0.7);
          shake(0.5, 0, 1);
          wave(this.x + 22, this.y, 1);
          if (this.ph > 1) wave(this.x - 22, this.y, -1);
        }
      } else if (this.s > 0.55) this.end(0.55);
    }
    p_bite(dt, p) {
      const T5 = 0.52 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("tell", T5);
        this.tH = T5 + 0.06;
        this.face = sgn(p.x - this.x);
      }
      if (this.q === 1) {
        this.vx = damp(this.vx, -this.face * 24, 8, dt);
        this.glint(this.x + this.face * 34, this.y - 50);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.vx = this.face * 430;
          this.anim("bite", 0.6);
          sfx("bite", 1, 0.7);
        }
      } else {
        if (!this.b && this.s < 0.26 && this.atk({ x: this.face > 0 ? this.x : this.x - 64, y: this.y - 54, w: 64, h: 52 }, 14)) this.b = 1;
        this.vx = damp(this.vx, 0, this.s < 0.16 ? 1 : 7, dt);
        if (this.s > 0.75) this.end(0.5);
      }
    }
    p_spit(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("tell", 0.5);
        this.face = sgn(p.x - this.x);
        sfx("inflate", 0.5, 0.8);
      }
      this.vx = damp(this.vx, 0, 8, dt);
      if (this.q === 1 && this.s > 0.52) {
        this.q = 2;
        this.anim("spit", 0.5);
        sfx("spit", 0.8, 0.8);
        for (let i = 0; i < (this.ph > 1 ? 4 : 3); i++) {
          const T5 = 0.8 + i * 0.16, g2 = 600, tx = p.x + (i - 1) * 58;
          shot({ x: this.x + this.face * 36, y: this.y - 40, vx: (tx - this.x - this.face * 36) / T5, vy: -(g2 * T5 / 2) + 40 / T5, g: g2, r: 7, n: "orb", s: 1.5, dmg: 11, l: [0.4, 0.9, 1], end: (q) => fx("splash", q.x, q.y, { d: 0.35 }) });
        }
      }
      if (this.s > 1.2) this.end(0.6);
    }
  };
  var M2 = class extends Mid {
    constructor(x, y) {
      super({ x, y, hp: 6600, ps: 350, a: "m2", w: 26, h: 74, name: "\uB0C9\uB3D9 \uC7A5\uC815 \uB9CC\uBCF5", sub: "\uAEBC \uB2EC\uB77C\uACE0 \uD55C \uC801 \uC5C6\uB294 \uB0C9\uB3D9\uACE0", th: [0.5] });
      this.anim("idle", 1.6, 1);
    }
    hy() {
      return this.y - 46;
    }
    boxes() {
      return [{ x: this.x - 26, y: this.y - 78, w: 52, h: 78 }];
    }
    think(dt) {
      if (this.st !== "idle") return;
      const ax = this.walk(dt, 76, 74);
      if ((this.cd -= dt) < 0) {
        this.vx = 0;
        this.cb = this.ph > 1 && Math.random() < 0.65 ? 1 : 0;
        this.go(this.choose(ax < 130 ? [["chop", 4], ["sweep", 4], ["stomp", 2]] : [["stomp", 3], ["toss", 3.4], ["chop", 1.5]]));
      }
    }
    p_chop(dt, p) {
      const T5 = 0.72 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("tell", T5);
        this.tH = T5 + 0.05;
        this.face = sgn(p.x - this.x);
      }
      this.vx = damp(this.vx, 0, this.q === 2 ? 6 : 10, dt);
      if (this.q === 1) {
        this.glint(this.x - this.face * 6, this.y - 124);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.vx = this.face * 170;
          this.anim("chop", 0.62);
          sfx("swingh", 1);
          W.cb.later(0.05, () => {
            sfx("slam", 1);
            shake(0.75, 0, 1);
            shock(this.x + this.face * 56 - W.cx, this.y - W.cy, 0.5);
            burst(this.x + this.face * 56, this.y - 4, 16, 260, ICE, { z: 3, life: 0.6 });
            wave(this.x + this.face * 62, this.y, this.face, { v: 270, h: 24, c: "#c0e8ec" });
          });
        }
      } else {
        if (!this.b && this.s < 0.16 && this.atk({ x: this.face > 0 ? this.x - 6 : this.x - 88, y: this.y - 88, w: 94, h: 88 }, 18)) this.b = 1;
        if (this.s > 0.5 && this.cb) {
          this.cb = 0;
          this.go("sweep");
          return;
        }
        if (this.s > 0.95) this.end(0.6);
      }
    }
    p_sweep(dt, p) {
      const T5 = 0.56 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("tellw", T5);
        this.tH = T5 + 0.05;
        this.face = sgn(p.x - this.x);
      }
      this.vx = damp(this.vx, 0, this.q === 2 ? 5 : 10, dt);
      if (this.q === 1) {
        this.glint(this.x - this.face * 30, this.y - 40);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.vx = this.face * 280;
          this.anim("sweep", 0.6);
          sfx("swingh", 1, 0.85);
          fx("sl_or", this.x + this.face * 10, this.y - 34, { d: 0.22, s: 1.5, r: 1e-4, m: EM, l: [0.6, 0.9, 1] });
        }
      } else {
        if (!this.b && this.s < 0.18 && this.atk({ x: this.x - 84, y: this.y - 46, w: 168, h: 40 }, 16)) this.b = 1;
        if (this.s > 0.9) this.end(0.6);
      }
    }
    p_stomp(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("stomp", 0.95);
        this.face = sgn(p.x - this.x);
        this.n = this.ph > 1 ? 7 : 5;
      }
      this.vx = 0;
      if (this.q === 1 && this.s > 0.42) {
        this.q = 2;
        sfx("slam", 1);
        sfx("snap", 0.8);
        shake(0.8, 0, 1);
        for (let i = 0; i < this.n; i++) {
          const x = clamp(p.x + (i - (this.n - 1) / 2) * 52 + rnd(-10, 10), this.L, this.R);
          drop(x, 0.6 + i * 0.07, { n: "icicle", s: 1.4, dmg: 13, w: 16 });
        }
        wave(this.x + 20, this.y, 1, { c: "#c0e8ec" });
        wave(this.x - 20, this.y, -1, { c: "#c0e8ec" });
      }
      if (this.s > 1.5) this.end(0.6);
    }
    p_toss(dt, p) {
      const T5 = 0.55 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("tell", T5);
        this.face = sgn(p.x - this.x);
        this.tn_ ?? (this.tn_ = this.ph > 1 ? 3 : 2);
      }
      this.vx = 0;
      if (this.q === 1 && this.s > T5) {
        this.q = 2;
        this.s = 0;
        this.anim("chop", 0.55);
        sfx("throw_" in {} ? "" : "swing2", 0.8, 0.7);
        const U2 = 0.8, g2 = 640;
        shot({ x: this.x + this.face * 24, y: this.y - 70, vx: (p.x + p.vx * 0.25 - this.x - this.face * 24) / U2, vy: -(g2 * U2 / 2) + 60 / U2, g: g2, r: 12, n: "crum", s: 1.5, spin: 7, rot: 1, dmg: 16, c: hex("#a8e8f8"), end: (q) => {
          burst(q.x, q.y, 16, 240, ICE, { z: 3, life: 0.6 });
          sfx("snap", 0.7);
          shake(0.3);
          for (const d of [-1, 1]) wave(q.x, this.fY, d, { v: 200, life: 0.5, c: "#c0e8ec" });
        } });
      }
      if (this.q === 2 && this.s > 0.6) {
        if (--this.tn_ > 0) {
          this.q = 0;
          this.s = 0;
        } else {
          this.tn_ = void 0;
          this.end(0.6);
        }
      }
    }
  };
  var M3 = class extends Mid {
    constructor(x, y) {
      super({ x, y: y - 150, hp: 4400, ps: 320, a: "m3", w: 34, h: 26, name: "\uBC29\uD328\uC5F0 \uAC00\uC624\uB9AC", sub: "\uB204\uAC00 \uB193\uCE5C \uC5F0\uC744 \uC5C5\uACE0 \uC0B0\uB2E4", th: [0.5] });
      this.fY = y;
      this.air = 1;
      this.anim("idle", 1.3, 1);
    }
    hy() {
      return this.y - 14;
    }
    boxes() {
      return [{ x: this.x - 38, y: this.y - 34, w: 76, h: 36 }];
    }
    hov(dt, k = 1) {
      const p = this.P, tx = clamp(p.x + this.sd * 170, this.L + 40, this.R - 40), ty = this.fY - 150 + Math.sin(W.t * 1.7) * 16;
      this.vx = damp(this.vx, clamp((tx - this.x) * 2.2, -190, 190) * k, 3, dt);
      this.vy = damp(this.vy || 0, clamp((ty - this.y) * 2.6, -170, 170) * k, 3, dt);
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.face = sgn(p.x - this.x);
    }
    step(dt) {
      this.sd ?? (this.sd = 1);
      if (this.st === "stun" || this.dying) {
        this.base(dt);
        this.vy = Math.min(420, (this.vy || 0) + 900 * dt);
        this.x += (this.vx = damp(this.vx, 0, 3, dt)) * dt;
        this.y = Math.min(this.fY - 6, this.y + this.vy * dt);
        if (this.st === "stun" && this.s > 4.1) this.wake();
        return;
      }
      super.step(dt);
    }
    think(dt) {
      if (this.st !== "idle") return;
      this.hov(dt);
      this.anim("idle", 1.2, 1);
      if ((this.cd -= dt) < 0) this.go(this.choose([["dive", 4], ["fan", 3], ["gale", 2.4], ["ring", 2]]));
    }
    p_dive(dt, p) {
      const T5 = 0.6 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("tell", T5);
        this.tH = T5 + 0.3;
        this.tR = 420;
        this.tY = 300;
        this.n ?? (this.n = this.ph > 1 ? 3 : 2);
      }
      if (this.q === 1) {
        this.vx = damp(this.vx, -this.face * 50, 5, dt);
        this.x += this.vx * dt;
        this.y -= 26 * dt;
        this.glint(this.x + this.face * 40, this.y - 20);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          const a = Math.atan2(p.y - 20 - this.y, p.x - this.x);
          this.dx = Math.cos(a) * 560;
          this.dy = Math.max(0.12, Math.sin(a)) * 560;
          this.face = sgn(this.dx);
          this.anim("dive", 0.3, 0);
          sfx("dash", 1, 0.7);
        }
      } else if (this.q === 2) {
        this.x = clamp(this.x + this.dx * dt, this.L, this.R);
        this.y = Math.min(this.fY - 12, this.y + this.dy * dt);
        if (this.y >= this.fY - 12) this.dy = 0;
        if (Math.random() < 0.7) part(this.x - this.face * 30, this.y - rnd(4, 26), -this.face * 60, 0, 0.4, WH3, 3);
        if (!this.b && this.atk({ x: this.x - 40, y: this.y - 32, w: 80, h: 32 }, 15)) this.b = 1;
        if (this.s > 0.62) {
          this.q = 3;
          this.s = 0;
          this.sd *= -1;
        }
      } else {
        this.hov(dt, 1.6);
        this.anim("idle", 1, 1);
        if (this.s > 0.5) {
          if (--this.n > 0) {
            this.q = 0;
            this.s = 0;
            this.b = 0;
          } else {
            this.n = void 0;
            this.end(0.7);
          }
        }
      }
    }
    p_fan(dt, p) {
      const T5 = 0.62 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("tell", T5);
        sfx("charge", 0.5);
      }
      this.hov(dt, 0.3);
      if (this.q === 1 && this.s > T5) {
        this.q = 2;
        this.anim("shoot", 0.5);
        sfx("spit", 0.9, 0.7);
        const a = Math.atan2(p.y - 22 - this.y, p.x - this.x), n2 = this.ph > 1 ? 7 : 5;
        for (let i = 0; i < n2; i++) {
          const o = (i - (n2 - 1) / 2) * 0.17;
          shot({ x: this.x + this.face * 42, y: this.y - 14, vx: Math.cos(a + o) * 230, vy: Math.sin(a + o) * 230, dmg: 11, l: [1, 0.4, 0.3] });
        }
      }
      if (this.s > 1.3) this.end(0.5);
    }
    p_gale(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.dir = -this.sd;
        sfx("breath", 1, 0.6);
        W.cb.toast("\uBC14\uB78C\uC744 \uBC84\uD168\uB77C", 1.4);
      }
      this.hov(dt, 0.5);
      this.anim("idle", 0.5, 1);
      const on5 = this.s > 0.5 && this.s < 3.4;
      W.zone = on5 ? { fx: this.dir * 560, fy: 0 } : null;
      if (on5) {
        for (let i = 0; i < 2; i++) part(this.dir > 0 ? W.cx - 10 : W.cx + VW + 10, W.cy + rnd(270), this.dir * rnd(420, 620), rnd(-20, 20), 0.9, WH3, 3);
        if ((this.nx = (this.nx || 0) - dt) < 0) {
          this.nx = 0.55 / this.spd;
          shot({ x: this.dir > 0 ? this.L - 10 : this.R + 10, y: this.fY - pick([16, 16, 60]), vx: this.dir * 300, vy: 0, r: 7, n: "orb", s: 1.2, dmg: 10, l: [0.7, 1, 1], life: 3 });
        }
      }
      if (this.s > 3.7) {
        W.zone = null;
        this.end(0.5);
      }
    }
    p_ring(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("tell", 0.6);
        this.k = 0;
        this.nx = 0.6;
      }
      this.hov(dt, 0.4);
      if ((this.nx -= dt) < 0 && this.k < (this.ph > 1 ? 4 : 3)) {
        this.nx = 0.5;
        this.k++;
        this.anim("shoot", 0.45);
        sfx("zap", 0.4);
        const n2 = 9;
        for (let i = 0; i < n2; i++) {
          const a = i / n2 * TAU + this.k * 0.35;
          shot({ x: this.x, y: this.y - 14, vx: Math.cos(a) * 150, vy: Math.sin(a) * 150, dmg: 10, l: [1, 0.4, 0.3], life: 3.4 });
        }
      }
      if (this.s > 2.9) this.end(0.6);
    }
    onBreak() {
      W.zone = null;
      this.n = void 0;
    }
    lose() {
      W.zone = null;
      super.lose();
    }
  };
  var M4 = class extends Mid {
    constructor(x, y) {
      super({ x, y, hp: 5400, ps: 360, a: "hero", w: 10, h: 44, name: "\uC791\uB144\uC758 \uC774\uB808", sub: "\uBC84\uB824\uC9C4 \uBBF8\uB07C", th: [0.66, 0.33] });
      this.tr = [];
      this.rg = "k";
      this.anim("idle", 1.9, 1);
    }
    hy() {
      return this.y - 24;
    }
    anim(n2, d = 0.8, l = 0) {
      const m2 = { walk: "run", roar: "cast", stun: "tug" }[n2] || n2;
      super.anim(m2, d, l);
    }
    get nmq() {
      const n2 = this.an;
      return D.at.hero[n2] ? n2 : n2 + "_" + this.rg;
    }
    frame() {
      return frAt("hero", this.nmq, this.at, this.ad, this.al);
    }
    base(dt) {
      const run2 = this.an === "run", a = this.at;
      super.base(dt);
      if (run2 && this.an === "run") this.at = a + Math.abs(this.vx) * dt / 66.2 * this.ad;
      this.tr = this.tr.filter((t) => (t.t -= dt) > 0);
      if (!this.al && this.at >= this.ad && this.st === "idle") this.anim("idle", 1.9, 1);
    }
    gh() {
      if ((this.g_ = (this.g_ || 0) + 1) % 2 === 0) this.tr.push({ x: this.x, y: this.y, n: this.nmq, i: this.frame(), f: this.face, t: 0.2 });
    }
    phase() {
      super.phase();
      this.rg = this.ph === 2 ? "a" : "h";
      W.cb.pop(this.x, this.y - 70, this.ph === 2 ? "\uB2FB" : "\uC791\uC0B4");
    }
    think(dt) {
      if (this.st !== "idle") return;
      const ax = this.walk(dt, this.rg === "h" ? 190 : 62, 170, "run");
      if ((this.cd -= dt) < 0) {
        this.vx = 0;
        this.i = 0;
        const R2 = this.rg;
        this.go(this.choose(R2 === "h" ? [["shoot", 5], ["back", 2], ["hook", 2]] : ax < 100 ? [["combo", 5], ["back", 1.4], ["dive", 2]] : [["dash", 4], ["hook", 3], ["dive", 2.4], ["combo", 1.4]]));
      }
    }
    p_combo(dt, p) {
      const A2 = this.rg === "a", n2 = A2 ? 2 : 3, k = ["a1", "a2", "a3"][this.i], T5 = (A2 ? [0.5, 0.36] : [0.36, 0.2, 0.34])[this.i] / this.spd;
      if (!this.q) {
        this.q = 1;
        this.s = 0;
        this.b = 0;
        this.gl = 0;
        this.face = sgn(p.x - this.x);
        this.anim(k + this.rg, A2 ? 0.7 : 9);
        this.tH = T5 + 0.04;
      }
      if (this.q === 1) {
        this.vx = damp(this.vx, 0, 10, dt);
        const lim = A2 ? 0.2 : 0.2;
        if (!A2 && this.at > 0.9) this.at = 0.9;
        if (A2 && this.at > 0.24) this.at = 0.24;
        this.glint(this.x - this.face * 8, this.y - 52);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.ad = A2 ? 0.62 : 0.34;
          this.at = A2 ? 0.24 : 0.04;
          this.vx = this.face * (A2 ? 190 : k === "a3" ? 420 : 230);
          sfx(A2 ? "swingh" : "swing2", 0.8);
          fx(k === "a3" ? "th_r" : "sl_" + (this.i === 1 ? "u" : "d") + "r", this.x + this.face * 12, this.y - 26, { d: 0.2, s: A2 ? 1.4 : 1, f: this.face < 0 ? 1 : 0, m: EM, l: [1, 0.35, 0.3] });
          if (A2) {
            shake(0.4, 0, 1);
            W.cb.later(0.1, () => wave(this.x + this.face * 40, this.y, this.face));
          }
        }
      } else {
        const w = A2 ? 84 : 66;
        if (!this.b && this.s < 0.16 && this.atk({ x: this.face > 0 ? this.x - 6 : this.x - w + 6, y: this.y - 54, w, h: 52 }, A2 ? 18 : 13)) this.b = 1;
        this.vx = damp(this.vx, 0, 8, dt);
        if (this.s > (A2 ? 0.4 : 0.22)) {
          this.i++;
          if (this.i < n2 && Math.abs(p.x - this.x) < 200) this.q = 0;
          else if (this.s > 0.55) this.end(0.45);
        }
      }
    }
    p_dash(dt, p) {
      const T5 = 0.4 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("a3k", 9);
        this.face = sgn(p.x - this.x);
        this.tH = T5 + 0.12;
        this.tR = 360;
      }
      if (this.q === 1) {
        if (this.at > 0.9) this.at = 0.9;
        this.glint(this.x - this.face * 10, this.y - 34);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.anim("dash", 0.26);
          this.vx = this.face * 760;
          sfx("dash", 1);
        }
      } else {
        this.gh();
        if (!this.b && this.s < 0.24 && this.atk({ x: this.x - 20, y: this.y - 42, w: 40, h: 40 }, 15)) this.b = 1;
        this.vx = damp(this.vx, 0, this.s < 0.18 ? 1 : 11, dt);
        if (this.s > 0.45) this.end(0.3);
      }
    }
    p_dive(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("flip", 0.5);
        this.vy = -540;
        this.gr = 0;
        this.vx = clamp((p.x - this.x) * 1.5, -420, 420);
        sfx("jump", 0.7);
        this.tH = 0.72;
        this.tR = 260;
        this.tY = 360;
      }
      if (this.q === 1) {
        if (this.vy > 20) {
          this.q = 2;
          this.s = 0;
          this.anim("ad" + (this.rg === "h" ? "k" : this.rg), 0.2);
          this.vy = 620;
          this.vx = clamp((p.x - this.x) * 3, -150, 150);
        }
      } else if (this.q === 2) {
        this.gh();
        this.glint(this.x, this.y - 10);
        if (!this.b && this.atk({ x: this.x - 17, y: this.y - 34, w: 34, h: 44 }, 16)) this.b = 1;
        if (this.gr) {
          this.q = 3;
          this.s = 0;
          this.vx = 0;
          this.anim("adl" + (this.rg === "h" ? "k" : this.rg), 0.4);
          sfx("slam", 0.8);
          shake(0.5, 0, 1);
          wave(this.x + 14, this.y, 1);
          wave(this.x - 14, this.y, -1);
        }
      } else if (this.s > 0.45) this.end(0.4);
    }
    p_hook(dt, p) {
      const T5 = 0.42 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("throw", 0.9);
        this.face = sgn(p.x - this.x);
        this.tH = T5 + 0.12;
        this.tR = 400;
      }
      this.vx = damp(this.vx, 0, 10, dt);
      if (this.q === 1) {
        if (this.at > 0.16) this.at = 0.16;
        this.glint(this.x - this.face * 8, this.y - 56);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.at = 0.3;
          this.a_ = Math.atan2(p.y - 22 - (this.y - 30), p.x - this.x);
          sfx("cast", 1);
          this.ln = 0;
        }
      } else if (this.q === 2) {
        this.ln = Math.min(300, this.ln + 1700 * dt);
        const ex = this.x + Math.cos(this.a_) * this.ln, ey = this.y - 30 + Math.sin(this.a_) * this.ln;
        this.tip = [ex, ey];
        if (!this.b && this.atk({ x: ex - 12, y: ey - 12, w: 24, h: 24 }, 6, { kb: 0 })) {
          this.b = 1;
          sfx("latch", 1);
          p.vx = -sgn(p.x - this.x) * 420;
          p.vy = -150;
          this.q = 3;
          this.s = 0;
          return;
        }
        if (this.ln >= 300) {
          this.tip = null;
          this.q = 4;
          this.s = 0;
        }
      } else if (this.q === 3) {
        this.tip = [p.x, p.y - 24];
        if (this.s > 0.16) {
          this.tip = null;
          this.go("combo");
          this.i = this.rg === "a" ? 1 : 1;
        }
      } else if (this.s > 0.5) this.end(0.3);
    }
    p_shoot(dt, p) {
      const T5 = 0.34 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("a1h", 9);
        this.face = sgn(p.x - this.x);
        this.n ?? (this.n = 4);
      }
      this.vx = damp(this.vx, 0, 8, dt);
      if (this.q === 1 && this.s > T5) {
        this.q = 2;
        this.s = 0;
        this.ad = 0.4;
        this.at = 0.02;
        const a = Math.atan2(p.y - 22 - (this.y - 25), p.x - this.x);
        for (const o of this.n % 2 ? [0] : [-0.14, 0.14]) shot({ x: this.x + this.face * 20, y: this.y - 25, vx: Math.cos(a + o) * 520, vy: Math.sin(a + o) * 520, dmg: 12, n: "bolt", rot: 1, r: 6, life: 1.6, src: this });
        sfx("shoot", 0.8);
        this.vx = -this.face * 90;
      }
      if (this.q === 2 && this.s > 0.2) {
        if (--this.n > 0) {
          this.q = 0;
          this.s = 0;
        } else {
          this.n = void 0;
          if (this.s > 0.5) this.end(0.4);
          else this.go("back");
        }
      }
    }
    p_back(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.face = sgn(p.x - this.x);
        const d = this.x - this.L < 90 ? 1 : this.R - this.x < 90 ? -1 : -this.face;
        this.vx = d * 520;
        this.anim("dash", 0.24);
        this.face = sgn(this.vx);
        this.inv = 0.25;
        sfx("dash", 0.6, 1.2);
      }
      this.gh();
      this.vx = damp(this.vx, 0, this.s < 0.14 ? 1 : 12, dt);
      if (this.s > 0.34) {
        this.face = sgn(p.x - this.x);
        this.end(0.12);
      }
    }
    onBreak() {
      this.n = void 0;
      this.tip = null;
    }
    draw() {
      const x = this.x - W.cx, y = this.y - W.cy, P_ = hex("#aebcd4");
      for (const t of this.tr) spr("hero", t.n, t.i, t.x - W.cx, t.y - W.cy, t.f < 0 ? 1 : 0, hex("#c8d8f0", 0), EMA(t.t * 2));
      if (!this.dying) line(x - this.face * 3, y - 36, x - this.face * 3 + Math.sin(W.t * 1.3) * 4, -10, hex("#ff8a78"), EMA(0.6));
      if (this.tip) line(x + this.face * 10, y - 30, this.tip[0] - W.cx, this.tip[1] - W.cy, hex("#ff8a78"), EM);
      spr("hero", this.nmq, this.frame(), x, y, this.face < 0 ? 1 : 0, P_, this.fl > 0 ? rgb(1, 0, 0, 1) : M0);
    }
  };
  var M5 = class extends Mid {
    constructor(x, y) {
      super({ x, y, hp: 9e3, ps: 400, a: "m5", w: 16, h: 70, name: "\uD558\uB098\uB9CC\uB354", sub: "\uB193\uC9C0 \uBABB\uD55C \uC190\uB4E4\uC758 \uBB36\uC74C", th: [0.6, 0.3] });
      this.more = 1;
      this.anim("idle", 1.4, 1);
    }
    hy() {
      return this.y - 44;
    }
    boxes() {
      return [{ x: this.x - 20, y: this.y - 76, w: 40, h: 76 }];
    }
    think(dt) {
      if (this.st !== "idle") return;
      const ax = this.walk(dt, 80, 150, "run");
      if ((this.cd -= dt) < 0) {
        this.vx = 0;
        this.i = 0;
        this.go(this.choose(ax < 130 ? [["cut", 5], ["spin", 2], ["leap", 2]] : [["leap", 4], ["spin", 3], ["rain", 3], ["cut", 1]]));
      }
    }
    p_cut(dt, p) {
      const T5 = (this.i ? 0.24 : 0.46) / this.spd;
      if (!this.q) {
        this.q = 1;
        this.s = 0;
        this.b = 0;
        this.gl = 0;
        this.face = sgn(p.x - this.x);
        this.anim("tell", T5);
        this.tH = T5 + 0.05;
        if (this.i && this.i === this.more - 1) W.cb.pop(this.x, this.y - 96, "\uD558\uB098\uB9CC \uB354");
      }
      if (this.q === 1) {
        this.vx = damp(this.vx, 0, 10, dt);
        this.glint(this.x - this.face * 14, this.y - 84);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.anim("slash", 0.56);
          this.vx = this.face * 300;
          sfx("swing2", 0.9, 0.9);
          fx("sl_dr", this.x + this.face * 18, this.y - 38, { d: 0.2, s: 1.35, f: this.face < 0 ? 1 : 0, m: EM, l: [1, 0.3, 0.3] });
        }
      } else {
        if (!this.b && this.s < 0.16 && this.atk({ x: this.face > 0 ? this.x - 6 : this.x - 86, y: this.y - 74, w: 92, h: 72 }, 14)) this.b = 1;
        this.vx = damp(this.vx, 0, 9, dt);
        if (this.s > 0.24) {
          if (++this.i < this.more) this.q = 0;
          else if (this.s > 0.6) {
            this.more = Math.min(6, this.more + 1);
            this.end(0.7);
          } else this.i--;
        }
      }
    }
    p_leap(dt, p) {
      const T5 = 0.36 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.anim("tell", T5);
        this.face = sgn(p.x - this.x);
        this.tH = T5 + 0.72;
        this.tR = 300;
        this.tY = 360;
      }
      if (this.q === 1) {
        if (this.s > T5) {
          this.q = 2;
          this.vy = -560;
          this.gr = 0;
          this.vx = clamp((p.x - this.x) * 1.2, -440, 440);
          this.anim("leap", 0.9);
          sfx("jump", 0.7, 0.8);
        }
      } else if (this.q === 2) {
        this.glint(this.x + this.face * 16, this.y - 70);
        if (this.vy > 40 && !this.b && this.atk({ x: this.x - 34, y: this.y - 76, w: 68, h: 80 }, 16)) this.b = 1;
        if (this.gr && this.s > T5 + 0.2) {
          this.q = 3;
          this.s = 0;
          this.vx = 0;
          this.anim("land", 0.44);
          sfx("slam", 0.8);
          shake(0.55, 0, 1);
          wave(this.x + 18, this.y, 1);
          wave(this.x - 18, this.y, -1);
          if (this.ph > 1) for (let i = 0; i < 4; i++) drop(clamp(p.x + (i - 1.5) * 56, this.L, this.R), 0.5 + i * 0.08, { n: "hookd", s: 1.1, dmg: 12, w: 16 });
        }
      } else if (this.s > 0.55) this.end(0.4);
    }
    p_spin(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("tell", 0.5);
        this.tH = 0.55;
        this.dir = sgn(p.x - this.x);
      }
      if (this.q === 1) {
        this.glint(this.x, this.y - 60, 1);
        if (this.s > 0.5) {
          this.q = 2;
          this.s = 0;
          this.anim("spin", 0.26, 1);
          sfx("swing1", 0.8, 0.8);
        }
      } else {
        this.vx = damp(this.vx, this.dir * 300 * this.spd, 6, dt);
        if (this.x < this.L + 24) this.dir = 1;
        if (this.x > this.R - 24) this.dir = -1;
        if (!this.hT || W.t - this.hT > 0.5) {
          if (this.atk({ x: this.x - 46, y: this.y - 66, w: 92, h: 60 }, 13, { parry: 0 })) this.hT = W.t;
        }
        if (Math.floor(this.s * 6) !== this.n_) {
          this.n_ = Math.floor(this.s * 6);
          sfx("swing1", 0.4, 1.1);
        }
        if (this.s > (this.ph > 1 ? 2.1 : 1.5)) {
          this.vx = 0;
          this.anim("stun", 1.1, 1);
          this.q = 3;
          this.s = 0;
        }
      }
      if (this.q === 3) {
        this.vx = damp(this.vx, 0, 8, dt);
        if (this.s > 0.9) this.end(0.2);
      }
    }
    p_rain(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("roar", 0.7);
        sfx("warn", 0.7);
        this.k = 0;
        this.nx = 0.5;
      }
      this.vx = 0;
      if ((this.nx -= dt) < 0 && this.k < 8 + this.ph * 2) {
        this.nx = 0.16;
        this.k++;
        drop(this.k % 3 === 0 ? clamp(p.x, this.L, this.R) : rnd(this.L, this.R), 0.62, { n: "hookd", s: 1.2, dmg: 12, w: 16 });
      }
      if (this.s > 3) this.end(0.5);
    }
  };
  var mkMid = (k, x, y) => {
    if (k === 1) {
      const b = new Bro(x + 60, y, 1), a = new Bro(x - 40, y, 0);
      b.m = a;
      a.tw = b;
      return [a, b];
    }
    return [new [0, 0, M2, M3, M4, M5][k](x, y)];
  };
  var MIDS = [Bro, M2, M3, M4, M5];

  // web/src/ents.js
  var X = (e) => Math.round(e.x - W.cx);
  var Y = (e) => Math.round(e.y - W.cy);
  var WH4 = hex("#ffffff");
  var on = (e) => e.x > W.cx - 300 && e.x < W.cx + VW + 300;
  function coin(x, y) {
    return { t: "coin", x, y, vx: rnd(-110, 110), vy: rnd(-260, -130), s: rnd(1), step(dt) {
      this.s += dt;
      const p = W.P, d = dist(p.x, p.y - 22, this.x, this.y);
      if (this.s > 0.45 && (d < 120 || this.s > 2.2) && !p.dead) {
        const a = Math.atan2(p.y - 22 - this.y, p.x - this.x), v = 240 + this.s * 260;
        this.vx = damp(this.vx, Math.cos(a) * v, 9, dt);
        this.vy = damp(this.vy, Math.sin(a) * v, 9, dt);
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        if (d < 16) {
          this.gone = 1;
          S.v.coin++;
          sfx("coin", 0.25, 1 + rnd(0.25));
          part(this.x, this.y, 0, -20, 0.3, WH4, 4);
        }
      } else {
        this.vy += 700 * dt;
        this.x += this.vx * dt;
        const ny = this.y + this.vy * dt;
        if (solid(this.x, ny + 3)) {
          this.vy *= -0.45;
          this.vx *= 0.7;
        } else this.y = ny;
      }
      if (this.s > 14) this.gone = 1;
    }, draw() {
      spr("misc", "pearl", 0, X(this), Y(this));
    } };
  }
  function granny(e) {
    const A2 = W.C ? Object.values(W.C.act) : [], a = A2.find((a2) => /^granny$/.test(a2.s) && a2.al > 0.05 && Math.abs(a2.x - e.x) < 900);
    if (a) {
      e.gw = 0;
      e.gd = null;
      e.gx = a.x;
      e.gy = a.y;
      e.gb = 0;
      return 0;
    }
    if (e.gw >= 1) return 1;
    const dt = Math.min(0.05, W.rt - (e.gt ?? W.rt));
    e.gt = W.rt;
    if (e.gx !== void 0) {
      const d = e.x - 2 - e.gx, on5 = Math.abs(e.x - W.cx - VW / 2) < VW / 2 + 90;
      if (!on5 || Math.abs(d) < 3 || Math.abs(e.gy - e.y) > 40) {
        e.gx = void 0;
        if (!on5) e.gw = 1;
      } else {
        e.gx += sgn(d) * Math.min(Math.abs(d), 54 * dt);
        e.gb = (e.gb || 0) + 54 * dt;
        const q = nf("act", "granny_walk"), y = ground(e.gx, e.gy - 30, 200) ?? e.gy;
        shadow(e.gx, y, 13, 0.9);
        e.gd = [Math.floor(e.gb / 49 * q) % q, e.gx - W.cx, y - W.cy, d < 0 ? 1 : 0];
        return 0;
      }
    }
    e.gd = null;
    e.gw = Math.min(1, e.gw + dt * 4);
    return e.gw;
  }
  var EN = {
    an(e) {
      e.k = rnd(9);
      e.draw = () => {
        const y = Y(e) + Math.sin(W.t * 2 + e.k) * 1.5;
        const p = W.P;
        line(X(e), y - 18, X(e), -6, hex("#ffffff", 0.2), EMA(0.22));
        spr("misc", "an", 0, X(e), y);
        light2(e.x, e.y, 46, [1, 0.8, 0.4], 0.45);
        if (p.tgt && p.tgt.e === e) {
          const r3 = Math.round(12 + Math.sin(W.t * 9) * 1.5), q = hex(W.th.line), x = Math.round(X(e)), Yy = Math.round(y);
          for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
            rect(x + sx * r3 - (sx > 0 ? 4 : 0), Yy + sy * r3, 5, 2, q, EM);
            rect(x + sx * r3, Yy + sy * r3 - (sy > 0 ? 3 : 0), 2, 5, q, EM);
          }
          light2(e.x, e.y, 70, [0.5, 1, 0.9], 0.7);
          const px2 = p.x - W.cx, py2 = p.y - 32 - W.cy, d = Math.hypot(x - px2, Yy - py2);
          for (let i = 18 + W.t * 40 % 12; i < d - 16; i += 12) {
            const t = i / d;
            rect(Math.round(lerp(px2, x, t)), Math.round(lerp(py2, Yy, t)), 2, 2, q, EMA(0.55));
          }
        }
      };
    },
    man(e) {
      EN.an(e);
      e.x0 = e.x;
      e.y0 = e.y;
      e.step = () => {
        const a = (W.t / e.per + (e.p || 0)) * TAU;
        e.x = e.x0 + Math.sin(a) * (e.dx || 0) * TS * 0.5;
        e.y = e.y0 + Math.sin(a) * (e.dy || 0) * TS * 0.5;
      };
    },
    pearl(e) {
      e.y -= 6;
      e.draw = () => {
        if (!on(e)) return;
        spr("misc", "pearl", 0, X(e), Y(e) + Math.sin(W.t * 3 + e.x) * 2);
        if (Math.random() < 0.012) part(e.x + rnd(-4, 4), e.y + rnd(-4, 4), 0, -8, 0.4, WH4, 4);
      };
      e.step = () => {
        const p = W.P;
        if (dist(p.x, p.y - 22, e.x, e.y) < 26 + (p.st === "swing" ? 10 : 0)) {
          e.gone = 1;
          S.v.coin += has("can") ? 3 : 2;
          sfx("coin", 0.4, 1.1);
          for (let i = 0; i < 5; i++) part(e.x, e.y, rnd(-50, 50), rnd(-50, 50), 0.4, WH4, 4);
        }
      };
    },
    fish(e) {
      const k = "lt_" + e.id;
      if (S.v.fl[k]) {
        e.gone = 1;
        return;
      }
      e.y -= 8;
      e.draw = () => {
        spr("misc", "bottle", Math.floor(W.t * 5) % 6, X(e), Y(e) + Math.sin(W.t * 2) * 3);
        light2(e.x, e.y, 66, [0.8, 1, 0.9], 0.8 + 0.2 * Math.sin(W.t * 4));
        if (Math.random() < 0.05) part(e.x + rnd(-10, 10), e.y + rnd(-12, 8), 0, -14, 0.7, hex("#d8fff0"), 4);
      };
      e.step = () => {
        const p = W.P;
        if (dist(p.x, p.y - 22, e.x, e.y) < 24) {
          e.gone = 1;
          S.v.fl[k] = 1;
          W.cb.letter(e.id);
        }
      };
    },
    crumble(e) {
      const L = [];
      for (let i = 0; i < e.n; i++) L.push({ x: e.x - 8 + i * TS, y: e.y, w: TS, h: 10, ow: 1, t: 0, c: e });
      for (const s of L) W.sol.push(s);
      e.step = (dt) => {
        for (const s of L) {
          if (s.off) {
            s.t += dt;
            s.vy += 700 * dt;
            s.fy += s.vy * dt;
            if (s.t > 3.2) {
              s.off = 0;
              s.t = 0;
              s.fy = 0;
              fx("dust", s.x + 8, s.y + 4, { d: 0.3 });
            }
          } else if (W.P.on === s || s.t > 0) {
            if (!s.t) sfx("step_wood", 0.6, 0.7);
            s.t += dt;
            if (s.t > 0.42) {
              s.off = 1;
              s.t = 0;
              s.vy = 0;
              s.fy = 0;
              sfx("land", 0.3, 0.8);
              burst(s.x + 8, s.y + 4, 5, 80, hex("#94684c"), { z: 3 });
            }
          }
        }
      };
      e.draw = () => {
        for (const s of L) {
          const q = s.t && !s.off ? rnd(-1, 1) : 0;
          if (!s.off || s.t < 0.8) spr("misc", "crum", 0, s.x + 8 - W.cx + q, s.y - W.cy + (s.fy || 0), 0, WHITE, rgb(0, 0, 0, s.off ? 1 - s.t / 0.8 : 1));
        }
      };
    },
    belt(e) {
      e.x -= 8;
      e.step = (dt) => {
        const p = W.P;
        if (p.gr && p.x > e.x && p.x < e.x + e.n * TS && Math.abs(p.y - e.y) < 3) p.x += boxHit(p.x + e.d * 64 * dt - p.w, p.y - p.h, p.x + e.d * 64 * dt + p.w, p.y - 1) ? 0 : e.d * 64 * dt;
        for (const m2 of W.mobs) if (m2.gr && m2.x > e.x && m2.x < e.x + e.n * TS && Math.abs(m2.y - e.y) < 3 && !m2.pull) m2.x += e.d * 40 * dt;
      };
      e.draw = () => {
        const f2 = Math.floor(W.t * 14 * e.d);
        for (let i = 0; i < e.n; i++) spr("misc", "belt", (f2 % 4 + 4) % 4, e.x + i * TS - W.cx, e.y - W.cy);
      };
    },
    spinner(e) {
      const k = e.rev ? -1 : 1, o = rnd(TAU);
      e.step = () => {
        const a = W.t * 2.3 * k + o;
        e.bx = e.x + Math.cos(a) * e.r;
        e.by = e.y + Math.sin(a) * e.r;
        foe({ x: e.bx - 13, y: e.by - 13, w: 26, h: 26 }, { dmg: 13, x: e.bx, parry: 0 });
      };
      e.draw = () => {
        if (!on(e)) return;
        line(X(e), Y(e), e.bx - W.cx, e.by - W.cy, hex("#4c5a6c"), M0, 2);
        rect(X(e) - 3, Y(e) - 3, 6, 6, hex("#d9a03c"));
        spr("misc", "saw", Math.floor(W.t * 20) % 3, e.bx - W.cx, e.by - W.cy);
        light2(e.bx, e.by, 40, [1, 0.3, 0.2], 0.5);
      };
    },
    tuna(e) {
      e.step = () => {
        const a = Math.sin((W.t / 3.1 + (e.p || 0)) * TAU) * 1.02;
        e.a = a;
        e.bx = e.x + Math.sin(a) * 78;
        e.by = e.y + Math.cos(a) * 78;
        foe({ x: e.bx - 14, y: e.by - 24, w: 28, h: 60 }, { dmg: 15, x: e.bx - Math.cos(a) * 8, parry: 0, kb: 260 });
      };
      e.draw = () => {
        if (!on(e)) return;
        const hx = e.x + Math.sin(e.a) * 52, hy = e.y + Math.cos(e.a) * 52;
        line(X(e), Y(e), hx - W.cx, hy - W.cy, hex("#24405a"), M0, 2);
        sprR("misc", "tuna", 0, hx - W.cx, hy - W.cy, -e.a);
      };
    },
    icicle(e) {
      e.y0 = e.y;
      e.s = 0;
      e.st = 0;
      e.step = (dt) => {
        const p = W.P;
        if (!e.st) {
          if (Math.abs(p.x - e.x) < 26 && p.y > e.y) {
            e.st = 1;
            e.s = 0;
            sfx("glint", 0.3, 0.7);
          }
        } else if (e.st === 1) {
          e.s += dt;
          if (e.s > 0.36) {
            e.st = 2;
            e.vy = 60;
          }
        } else if (e.st === 2) {
          e.vy += 900 * dt;
          e.y += e.vy * dt;
          if (foe({ x: e.x - 6, y: e.y, w: 12, h: 20 }, { dmg: 13, x: e.x, parry: 0 }) || solid(e.x, e.y + 20)) {
            e.st = 3;
            e.s = 0;
            burst(e.x, e.y + 12, 10, 140, hex("#c4e8ec"), { z: 3 });
            sfx("snap", 0.4);
          }
        } else {
          e.s += dt;
          if (e.s > 2.8) {
            e.st = 0;
            e.y = e.y0;
          }
        }
      };
      e.draw = () => {
        if (e.st < 3) spr("misc", "icicle", 0, X(e) + (e.st === 1 ? rnd(-1, 1) : 0), Y(e));
      };
    },
    bolt(e) {
      e.s = rnd(1.5);
      e.step = (dt) => {
        const p = W.P;
        if (p.x < e.x - 8 || p.x > e.x + e.n * TS) return;
        e.s += dt;
        if (e.s > 2.7) {
          e.s = 0;
          const x = p.x + clamp(p.vx * 0.35, -60, 60);
          W.ents.push({ t: "lb", x, y: ground(x, p.y - 150, 500) || p.y, s: 0, step(dt2) {
            this.s += dt2;
            if (this.s > 0.85 && !this.b) {
              this.b = 1;
              W.flash = 0.55;
              sfx("thunder", 0.7);
              shake(0.4);
              foe({ x: x - 15, y: this.y - 240, w: 30, h: 240 }, { dmg: 16, x, parry: 0 });
              burst(x, this.y - 4, 14, 240, [WH4, hex("#a0d8ff")], { k: 3 });
            }
            if (this.s > 1.05) this.gone = 1;
          }, draw() {
            const gx2 = x - W.cx, gy = this.y - W.cy;
            if (!this.b) {
              const w = lerp(34, 16, this.s / 0.85);
              rect(gx2 - w / 2, gy - 2, w, 2, hex(Math.floor(this.s * 18) & 1 ? "#a0d8ff" : "#ffffff"), EM);
              rect(gx2, gy - 240, 1, 240, hex("#a0d8ff"), EMA(0.25 * this.s));
            } else {
              let q = gx2;
              for (let y = -20; y < gy; y += 14) {
                const n2 = gx2 + rnd(-9, 9);
                line(q, y, n2, y + 14, WH4, EM, 3);
                q = n2;
              }
              light2(x, this.y - 60, 260, [0.7, 0.85, 1], 2.4, 50);
            }
          } });
        }
      };
    },
    train(e) {
      e.s = 2;
      e.x -= 8;
      const w = e.n * TS;
      e.step = (dt) => {
        const p = W.P, near2 = p.x > e.x - 260 && p.x < e.x + w + 200;
        if (!near2 && !e.go) return;
        e.s += dt;
        if (e.s > 4.8 && !e.go) {
          e.go = 1;
          e.dir = Math.random() < 0.5 ? 1 : -1;
          e.tx = e.dir > 0 ? e.x - 420 : e.x + w + 420;
          sfx("horn", 0.6);
        }
        if (e.go) {
          e.g = (e.g || 0) + dt;
          if (e.g > 1.15) {
            if (!e.sd) {
              e.sd = 1;
              sfx("train", 0.8);
            }
            e.tx += e.dir * 680 * dt;
            if (Math.abs(e.tx - p.x) < 300) shake(0.2);
            if (e.tx > e.x - 100 && e.tx < e.x + w + 100 || 1) {
              foe({ x: e.tx - 84, y: e.y - 54, w: 168, h: 54 }, { dmg: 20, x: e.tx - e.dir * 60, parry: 0, kb: 320 });
              for (const m2 of W.mobs) if (!m2.dead && !m2.fly && Math.abs(m2.x - e.tx) < 80 && Math.abs(m2.y - e.y) < 10 && !(m2.trT > W.t)) {
                m2.trT = W.t + 1;
                m2.hurt({ dmg: 60, pos: 40, kx: e.dir * 340, ky: -260, tag: "burst", fin: 1, hv: 1 }, m2.x, m2.y - 20);
              }
            }
            if (e.dir > 0 ? e.tx > e.x + w + 460 : e.tx < e.x - 460) {
              e.go = 0;
              e.g = 0;
              e.s = 0;
              e.sd = 0;
            }
          }
        }
      };
      e.draw = () => {
        const y = Y(e);
        if (e.go && e.g < 1.15 && Math.floor(e.g * 8) & 1) {
          const sx = e.dir > 0 ? 8 : VW - 24;
          rect(sx, y - 40, 16, 22, hex("#0a0e1a"), EM);
          rect(sx + 5, y - 36, 6, 9, hex("#ff6a48"), EM);
          rect(sx + 5, y - 24, 6, 3, hex("#ff6a48"), EM);
        }
        if (e.go) {
          spr("misc", "train", 0, e.tx - W.cx, y, e.dir < 0 ? 1 : 0);
          light2(e.tx + e.dir * 90, e.y - 22, 150, [1, 0.95, 0.7], 1.4);
        }
      };
    },
    wind(e) {
      e.x -= 8;
      const up = (e.fy || 0) < 0, w = e.n * TS;
      let top2 = null;
      e.step = (dt) => {
        const p = W.P;
        if (up && top2 === null) {
          const L = [ground(e.x - 20, 0, 2400), ground(e.x + w + 20, 0, 2400)].filter((q) => q !== null);
          top2 = Math.max(110, (L.length ? Math.min(...L) : e.y - 160) - 64);
          e.top = top2;
        }
        const i = p.x > e.x && p.x < e.x + w && (!up || p.y > top2 - 60);
        if (i) {
          W.zone = up ? { up: -155 * clamp((p.y - top2) / 90, -0.5, 1) + Math.sin(W.t * 2.2) * 10 } : { fx: (e.fx || 0) * 300, fy: 0 };
          W.zE = e;
        } else if (W.zE === e) {
          W.zone = null;
          W.zE = null;
        }
        if (up) {
          for (let k = 0; k < 2; k++) {
            const y = Math.min(W.cam.y + VH + 8, W.lv.h * TS);
            if (y > top2) part(rnd(e.x + 4, e.x + w - 4), rnd(top2 + 20, y), rnd(-5, 5), -rnd(110, 210), rnd(0.35, 0.8), hex(Math.random() < 0.4 ? "#ffffff" : W.th.line), W.th.water ? 2 : 1, 0, rnd(1, 3));
          }
        } else if (Math.random() < 0.5) {
          const x = rnd(e.x, e.x + w), y = W.cam.y + rnd(VH);
          part(x, y, (e.fx || 0) * rnd(200, 340), 0, 0.6, hex("#ffffff"), 3, 0, 2);
        }
      };
      if (up) e.draw = () => {
        if (top2 === null) return;
        const x0 = Math.round(e.x - W.cx), y0 = Math.round(top2 - W.cy), yb = Math.min(VH, W.lv.h * TS - W.cy);
        if (x0 > VW || x0 + w < 0 || y0 > VH) return;
        const c = hex(W.th.line), wh = hex("#ffffff");
        for (let i = 6; i < w; i += 15) {
          const k = i * 37 % 23 / 23, sp = 90 + k * 90, l = 26 + k * 34;
          for (let y = yb - (W.t * sp + i * 53) % (l * 2.6); y > y0; y -= l * 2.6) {
            const t = Math.max(y0, y - l), f2 = clamp((y - y0) / 70, 0, 1);
            if (y > -4) rect(x0 + i + Math.round(Math.sin(y * 0.03 + W.t * 2 + i) * 2), t, 1, y - t, k > 0.6 ? wh : c, EMA(0.34 * f2));
          }
        }
        for (let i = 0; i < w; i += 4) {
          const d = Math.sin(i * 0.09 + W.t * 3.2) * 2.4 + Math.sin(i * 0.21 - W.t * 2) * 1.4, ed_ = Math.min(1, i / 24, (w - i) / 24);
          rect(x0 + i, Math.round(y0 + d), 4, 1, wh, EMA(0.75 * ed_));
          rect(x0 + i, Math.round(y0 + d) + 3, 4, 1, c, EMA(0.45 * ed_));
        }
      };
    },
    current(e) {
      EN.wind(e);
    },
    bounce(e) {
      e.y += 0;
      e.s = 9;
      e.step = (dt) => {
        e.s += dt;
        const p = W.P;
        if (p.vy > 0 && Math.abs(p.x - e.x) < 30 && p.y > e.y - 14 && p.y < e.y + 16 && p.st !== "cut") {
          p.vy = -690;
          p.gr = false;
          p.dj = 1;
          p.adash = 2;
          p.unhook();
          p.st = "free";
          p.an = "";
          p.anim("bnc", 0.62);
          e.s = 0;
          sfx("fling", 0.8, 0.8);
          sfx("inflate", 0.4, 1.6);
          for (let i = 0; i < 4; i++) fx("dust", e.x + rnd(-20, 20), e.y - 8, { d: 0.3 });
        }
      };
      e.draw = () => {
        const k = e.s < 0.4 ? e.s < 0.1 ? 2 : 1 : 0;
        spr("misc", "pad", k, X(e), Y(e) + Math.sin(W.t * 2 + e.x) * 1.5);
      };
    },
    mov(e) {
      const s = { x: e.x, y: e.y, w: 64, h: 10, ow: 1, dx: 0, dy: 0 };
      W.sol.push(s);
      const x0 = e.x, y0 = e.y;
      e.step = (dt) => {
        const a = (1 - Math.cos(W.t / e.per * TAU)) / 2, nx = x0 + a * (e.dx || 0) * TS, ny = y0 - a * (e.dy || 0) * TS;
        s.dx = nx - s.x;
        s.dy = ny - s.y;
        s.vx = s.dx / dt;
        s.x = nx;
        s.y = ny;
      };
      e.draw = () => spr("misc", "raft", 0, s.x + 32 - W.cx, s.y - W.cy);
    },
    hookd(e) {
      e.s = (e.p || 0) * 2.8;
      const g2 = () => ground(e.x, e.y - 120, 900) ?? W.lv.h * TS + 30;
      e.gy = g2();
      e.top = e.y - 300;
      e.hy = e.top;
      e.step = (dt) => {
        e.s = (e.s + dt) % 2.9;
        const s = e.s, b = e.gy - 66;
        if (s < 0.8) e.hy = e.top;
        else if (s < 1.02) {
          e.hy = lerp(e.top, b, ((s - 0.8) / 0.22) ** 2);
          e.h = 0;
        } else if (s < 1.7) {
          if (!e.h) {
            e.h = 1;
            if (on(e)) {
              sfx("slam", 0.35);
              shake(0.16, 0, 1);
              for (let i = 0; i < 4; i++) fx("splash", e.x + rnd(-14, 20), e.gy - 4, { d: 0.35, c: WHITE });
            }
          }
          e.hy = b;
        } else e.hy = lerp(b, e.top, clamp((s - 1.7) / 1, 0, 1));
        if (s > 0.82 && s < 1.75) foe({ x: e.x - 6, y: e.hy, w: 34, h: 64 }, { dmg: 15, x: e.x + 8, parry: 0 });
      };
      e.draw = () => {
        if (!on(e)) return;
        if (e.s < 0.8) {
          const w = lerp(40, 22, e.s / 0.8);
          rect(X(e) + 10 - w / 2, e.gy - W.cy - 2, w, 2, hex(Math.floor(e.s * 14) & 1 ? "#ff5040" : "#ffd0a0"), EM);
        }
        line(X(e), e.hy - W.cy, X(e), -10, hex("#e8e2d4"), EMA(0.7));
        sprR("misc", "hookd", 0, X(e), e.hy - W.cy, 0, 1);
      };
    },
    laundry(e) {
      e.draw = () => {
        spr("misc", "laundry", 0, X(e), Y(e));
      };
    },
    house(e) {
      e.draw = () => spr("misc", "house", 0, X(e), Y(e));
    },
    exit(e) {
      e.draw = () => {
        const x = X(e), y = Y(e);
        for (let i = 0; i < 3; i++) {
          const a = (W.t * 1.4 + i * 0.33) % 1;
          rect(x - 6 + a * 18, y - 34, 2, 2, hex("#fff0c8"), EMA(1 - a));
          rect(x - 4 + a * 18, y - 32, 2, 2, hex("#fff0c8"), EMA(1 - a));
          rect(x - 6 + a * 18, y - 30, 2, 2, hex("#fff0c8"), EMA(1 - a));
        }
        light2(e.x, e.y - 30, 90, [1, 0.9, 0.6], 0.5);
      };
      e.step = () => {
        const p = W.P;
        let g2;
        if (p.x > e.x - 4 && p.st !== "cut" && !W.arena && (Math.abs(p.y - e.y) < 90 || p.y < e.y && (g2 = ground(p.x - 6, p.y, 4e3)) !== null && Math.abs(g2 - e.y) < 40)) {
          e.step = null;
          W.cb.goto(e.to);
        }
      };
    },
    stall(e) {
      e.gw = 1;
      e.k = "cp";
      e.verb = "\uC26C\uAE30";
      e.draw = () => {
        const x = X(e), y = Y(e);
        shadow(e.x, e.y, 46, 0.8);
        const gr = granny(e);
        spr("misc", "stall0", 0, x, y);
        if (gr > 0) spr("misc", "stall", 0, x, y, 0, WHITE, gr < 1 ? AL(gr) : M0);
        spr("misc", Math.floor(W.t / 7) % 3 ? "cats" : "cat", Math.floor(W.t * 3) % 4, x + 54, y);
        if (e.gd && gr === 0) spr("act", "granny_walk", ...e.gd);
        light2(e.x, e.y - 46, 170, [1, 0.72, 0.36], 1, 34);
        if (Math.random() < 0.12) part(e.x + rnd(-26, 24), e.y - 34, rnd(-4, 4), -rnd(14, 26), 1.6, hex("#fff4e0"), 2, 0, 2);
        if (S.v.cp === e.sid) {
        }
      };
      e.use = () => W.cb.stall(e);
    }
  };
  function drawNear(e) {
    const y = Y(e) - (e.th || 74) + Math.sin(W.t * 4) * 2, x = X(e);
    rect(x - 2, y, 5, 5, hex("#ffcf6a"), EM);
    rect(x - 1, y + 5, 3, 2, hex("#ffcf6a"), EM);
    rect(x, y + 7, 1, 1, hex("#ffcf6a"), EM);
  }

  // web/src/ents2.js
  var X2 = (e) => e.x - W.cx;
  var Y2 = (e) => e.y - W.cy;
  var on2 = (e) => e.x > W.cx - 140 && e.x < W.cx + VW + 140;
  var WH5 = hex("#ffffff");
  Object.assign(EN, {
    valve(e) {
      var _a;
      e.t_ = 0;
      e.a = 0;
      (_a = W).sw ?? (_a.sw = {});
      e.box = () => ({ x: e.x - 16, y: e.y - 40, w: 32, h: 42 });
      e.hit = () => {
        if (e.t_ > e.dur - 0.3) return;
        e.t_ = e.dur;
        const p_ = W.P;
        if (p_.gr && Math.abs(p_.x - e.x) < 46 && Math.abs(p_.y - e.y) < 20 && !p_.role) {
          const f2 = sgn(e.x - p_.x) || p_.face;
          p_.atk = null;
          p_.st = "valv";
          p_.iT = 0;
          p_.face = f2;
          p_.an = "";
          p_.anim("valv", 0.5, 1);
          e.t_ += 0.4;
        }
        W.sw[e.id] = e.dur;
        e.sp = 9;
        sfx("clank", 0.8, 1.2);
        sfx("gate", 0.5);
        shake(0.2);
        burst(e.x, e.y - 22, 10, 180, [hex("#ff8a50"), WH5], { k: 3, life: 0.3 });
      };
      e.step = (dt) => {
        e.sp = damp(e.sp || 0, e.t_ > 0 ? 1.4 : 0, 3, dt);
        e.a += e.sp * dt;
        if (e.t_ > 0) {
          const o = Math.ceil(e.t_ * 2);
          e.t_ -= dt;
          W.sw[e.id] = Math.max(0, e.t_);
          if (Math.ceil(e.t_ * 2) !== o && e.t_ < 3) sfx("ui", 0.35, e.t_ < 1 ? 1.6 : 1.2);
        }
      };
      e.draw = () => {
        shadow(e.x, e.y, 13, 0.8);
        spr("misc", "valve", Math.floor(e.a * 8) % 8, X2(e), Y2(e));
        if (!(e.t_ > 0) && Math.abs(W.P.x - e.x) < 70 && Math.abs(W.P.y - e.y) < 50) W.tag && W.tag(X2(e), Y2(e) - 64, "\uACF5\uACA9\uD574\uC11C \uB3CC\uB9AC\uAE30");
        if (e.t_ > 0) {
          const w = 24;
          rect(X2(e) - 12, Y2(e) - 50, w, 2, hex("#0c1420"), EM);
          rect(X2(e) - 12, Y2(e) - 50, w * e.t_ / e.dur, 2, hex(e.t_ < 1.2 ? "#ff6a48" : "#6ae8d8"), EM);
        }
        light2(e.x, e.y - 20, 40, [1, 0.5, 0.3], 0.4);
      };
    },
    tgate(e) {
      const h3 = (e.n || 5) * TS, s = { x: e.x - 7, y: e.y - h3, w: 14, h: h3, gate: 1 };
      W.sol.push(s);
      e.k = 0;
      e.step = (dt) => {
        const o = (W.sw?.[e.id] || 0) > 0, p = W.P;
        if (s.off && p.x > e.x + 30 && p.y > s.y) e.pass = 1;
        const inn = e.pass || p.x + p.w > s.x && p.x - p.w < s.x + s.w && p.y > s.y;
        e.k = clamp(e.k + (o || e.pass ? 3.4 : inn ? 0 : -2.2) * dt, 0, 1);
        s.off = e.k > 0.75 ? 1 : 0;
        if (!o && !e.pass && !s.off && Math.abs(p.x - e.x) < 84 && Math.abs(p.y - e.y) < 70 && !p.dead && p.st !== "cut") {
          const L = W.ents.filter((z3) => z3 !== e && z3.id === e.id && (z3.isGen || z3.isBell || z3.dur) && !z3.done), q = L.sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0];
          if (!q) {
            e.pass = 1;
          } else {
            W.gh = { x: q.x, y: q.y, e: q, t: W.t };
            e.wt = (e.wt || 0) + dt;
            if (e.wt > 0.9) {
              e.wt = -12;
              const l = q.x < e.x ? "\uC67C\uCABD" : "\uC624\uB978\uCABD", n2 = Math.round(q.dur || 0);
              W.say && W.say(q.isGen ? `\uBB38\uC774 \uC7A0\uACBC\uC5B4. ${l}\uC5D0 \uAEBC\uC9C4 \uBC30\uC804\uD568\uC774 \uC788\uC5B4. \uC55E\uC5D0 \uC11C\uC11C \uACF5\uACA9\uC73C\uB85C \uC138 \uBC88 \uB450\uB4DC\uB9AC\uBA74 \uCF1C\uC838!` : q.isBell ? `\uBB38\uC774 \uC7A0\uACBC\uC5B4. ${l}\uC5D0 \uC788\uB294 \uC885\uC744 \uC804\uBD80 \uC6B8\uB9AC\uC790. \uACF5\uACA9\uD574\uB3C4 \uB418\uACE0, \uB09A\uC2EF\uC904\uC744 \uB358\uC838\uB3C4 \uB3FC.` : `\uBB38\uC774 \uC7A0\uACBC\uC5B4. ${l}\uC5D0 \uC788\uB294 \uBE68\uAC04 \uBC38\uBE0C\uB97C \uACF5\uACA9\uD574! ${n2}\uCD08 \uB3D9\uC548 \uC5F4\uB9AC\uB2C8\uAE4C, \uB3CC\uB9AC\uC790\uB9C8\uC790 \uB6F0\uC5B4!`);
            }
          }
        }
        if (e.o !== o) {
          e.o = o;
          if (on2(e)) sfx("gate", 0.5, o ? 1.1 : 0.8);
        }
      };
      e.draw = () => {
        if (!on2(e)) return;
        const y = Y2(e), c = Math.round(e.k * (h3 - 6));
        for (let i = 0; i < h3; i += 16) {
          const yy = y - h3 + i - c;
          if (yy < y - h3 - 16) continue;
          for (const [x, w, q] of [[-6, 3, "#4c5a6c"], [-1, 3, "#8494a4"], [4, 3, "#4c5a6c"]]) rect(X2(e) + x, Math.max(y - h3, yy), w, Math.min(16, yy + 16 - Math.max(y - h3, yy)), hex(q));
          rect(X2(e) - 7, Math.max(y - h3, yy + 7), 15, 2, hex("#d8542c"));
        }
        rect(X2(e) - 9, y - h3 - 3, 19, 4, hex("#28303f"));
        rect(X2(e) - 9, y - h3 - 3, 19, 1, hex("#8494a4"));
      };
    },
    neon(e) {
      const s = { x: e.x - 8, y: e.y, w: e.n * TS, h: 8, ow: 1, dx: 0, dy: 0 };
      W.sol.push(s);
      const C5 = [["#ff5c8c", "#ffd0dc"], ["#4cf0e0", "#d8fff8"]][e.g || 0], sd = e.g || 0 ? 1 : -1, H3 = 1.9;
      e.hd = 0;
      e.a = 0;
      e.va = 0;
      e.dp = 0;
      e.vd = 0;
      e.st = "on";
      e.step = (dt) => {
        const p = W.P, o = p.on === s && p.gr;
        if (o && !e.was) {
          e.vd += clamp((p.pvy || 160) * 0.34, 40, 150);
          sfx("step_metal", 0.35, 0.8);
        }
        e.was = o;
        if (e.st === "on") {
          if (o) e.hd += dt;
          else e.hd = Math.max(0, e.hd - dt * 1.4);
          if (e.hd > H3 - 0.62 && Math.floor(W.t * 9) !== e.z) {
            e.z = Math.floor(W.t * 9);
            if (on2(e)) sfx("ui", 0.22, 1.5);
          }
          if (e.hd > H3) {
            e.st = "open";
            e.t = 0;
            sfx("clank", 0.5, 1.3);
            sfx("gate", 0.3, 1.6);
            for (let i = 0; i < 8; i++) part(s.x + (sd < 0 ? 4 : s.w - 4), e.y, rnd(-70, 70), -rnd(20, 140), 0.4, hex(C5[1]), 3, 300);
          }
        } else if (e.st === "open") {
          e.t += dt;
          if (e.t > 1.5) {
            e.st = "back";
            if (on2(e)) sfx("reel", 0.25, 1.4);
          }
        }
        const ta = e.st === "open" ? 1.42 : 0;
        e.va += ((ta - e.a) * (e.st === "open" ? 70 : 46) - e.va * (e.st === "open" ? 5.5 : 9)) * dt;
        e.a += e.va * dt;
        if (e.st === "back" && Math.abs(e.a) < 0.03 && Math.abs(e.va) < 0.2) {
          e.a = e.va = 0;
          e.st = "on";
          e.hd = 0;
          if (on2(e)) sfx("ui", 0.25, 1.2);
        }
        e.vd += ((o ? 5 : 0) - e.dp) * 190 * dt - e.vd * 13 * dt;
        e.dp += e.vd * dt;
        const ny = e.y + e.dp;
        s.dy = ny - s.y;
        s.y = ny;
        s.off = Math.abs(e.a) > 0.16 ? 1 : 0;
        if (s.off && p.on === s) p.on = null;
      };
      e.draw = () => {
        if (!on2(e, 90)) return;
        const w = s.w, x = X2(e) - 8, y = e.y + e.dp - W.cy, px2 = sd < 0 ? x + w : x, c = Math.cos(e.a), q = Math.sin(e.a), d_ = sd < 0 ? -1 : 1, P = (u, v) => [px2 + d_ * (u * c - v * q), y + u * q + v * c], Q3 = (u0, v0, u1, v1, cl, m2 = M0) => {
          const A2 = P(u0, v0), B = P(u1, v0), D_ = P(u1, v1), E = P(u0, v1);
          quad4("white", A2[0], A2[1], B[0], B[1], D_[0], D_[1], E[0], E[1], 0, 0, 1, 1, cl, m2);
        };
        const wy = Math.round(e.y - W.cy - 34), wire = hex("#241c38");
        line(x - 26, wy - 5, x + w + 26, wy - 5 + e.x * 7 % 5 - 2, wire, M0, 1);
        const near2 = P(3, 0), far = P(w - 3, 0);
        line(sd < 0 ? x + w - 3 : x + 3, wy - 4, near2[0], near2[1], wire);
        if (e.a < 0.05) line(sd < 0 ? x + 3 : x + w - 3, wy - 4, far[0], far[1], wire);
        else {
          const L = sd < 0 ? x + 3 : x + w - 3;
          line(L, wy - 4, L + Math.sin(W.t * 6) * 3, wy + 16, wire);
        }
        Q3(0, 2, w, 7, hex("#1a1430"));
        Q3(0, 7, w, 8, hex("#0a0818"));
        for (let i = 0; i < e.n * 2; i++) Q3(2 + i * 8, 8, 4 + i * 8, 10, hex("#2c2450"));
        const warn = e.st === "on" && e.hd > H3 - 0.62 && Math.floor(W.t * 18) & 1, lit = e.st === "on" && !warn;
        Q3(0, 0, w, 2, hex(lit ? C5[1] : "#6c5c8c"), lit ? EM : M0);
        Q3(0, 2, w, 3, hex(lit ? C5[0] : "#443860"), lit ? EM : M0);
        if (lit) for (let i = 16; i < w; i += 40) light2(e.x - 8 + i, e.y, 54, e.g ? [0.3, 1, 0.95] : [1, 0.35, 0.55], 0.8);
      };
    },
    cart(e) {
      const s = { x: e.x, y: e.y - 14, w: 56, h: 12, ow: 1, dx: 0, dy: 0, cart: 1 };
      W.sol.push(s);
      const x0 = e.x, x1 = e.x + e.n * TS - 56;
      let v = 0, idle = 0;
      e.step = (dt) => {
        const p = W.P, o = p.on === s;
        const ox = s.x;
        if (o) {
          v = damp(v, e.v || 215, 2.4, dt);
          idle = 0;
        } else {
          idle += dt;
          v = damp(v, idle > 1.6 ? -130 : 0, 3, dt);
        }
        s.x = clamp(s.x + v * dt, x0, x1);
        if (s.x === x1 && v > 0) {
          if (v > 120 && o) {
            sfx("clank", 0.8);
            shake(0.4, 1, 0);
            p.vx = 260;
            p.vy = -300;
            p.gr = false;
            p.st === "free" && p.anim("flip", 0.42);
          }
          v = 0;
        }
        if (s.x === x0 && v < 0) v = 0;
        s.dx = s.x - ox;
        s.vx = s.dx / dt;
        e.a = (e.a || 0) + s.dx * 0.05;
        if (Math.abs(v) > 90) {
          if (Math.random() < 0.5) part(s.x + (v > 0 ? 8 : 48), e.y - 2, -sgn(v) * rnd(60, 160), -rnd(20, 90), 0.3, hex("#ffc05c"), 3, 300);
          if ((e.sn = (e.sn || 0) - dt) < 0) {
            e.sn = 0.22;
            on2({ x: s.x }) && sfx("step_metal", 0.3, 0.7);
          }
        }
      };
      e.draw = () => {
        const y = Y2(e);
        rect(x0 - W.cx - 4, y, e.n * TS + 8, 2, hex("#8494a4"));
        rect(x0 - W.cx - 4, y + 2, e.n * TS + 8, 2, hex("#28303f"));
        for (let q = 0; q < e.n * TS; q += 14) rect(x0 - W.cx + q, y + 3, 6, 3, hex("#4a3028"));
        spr("misc", "cart", (Math.floor(e.a || 0) % 4 + 4) % 4, s.x + 28 - W.cx, s.y - W.cy);
      };
    },
    cannon(e) {
      e.cd = 0;
      e.a = e.a0 ?? -1.2;
      e.k = 0;
      e.sw = rnd(9);
      const V3 = () => e.v || FLY.v, L = 22;
      e.step = (dt) => {
        const p = W.P;
        e.cd -= dt;
        if (!(e.sq > 0)) {
          const w = e.a1 !== void 0 ? lerp(e.a0, e.a1, 0.5 - 0.5 * Math.cos(W.t * TAU / (e.per || 2.2))) : e.a0;
          e.a = w;
        }
        const cx = Math.cos(e.a), sy = Math.sin(e.a);
        if (e.in) {
          e.t_ += dt;
          p.x = e.x;
          p.y = e.y + 20;
          p.vx = p.vy = 0;
          p.hide = 1;
          p.inv = Math.max(p.inv, 0.1);
          if (e.sq > 0) {
            e.sq -= dt;
            if (e.sq <= 0) {
              e.sq = 0;
              e.in = 0;
              e.cd = 0.7;
              p.hide = 0;
              p.x = e.x + cx * L;
              p.y = e.y + sy * L + 22;
              p.shoot_(cx * V3(), sy * V3());
              sfx("boom", 0.9, 1.2);
              sfx("fling", 0.8);
              shake(0.6, cx * 2, sy * 2);
              vib(35);
              stop(0.05);
              W.cam.z = 1.02;
              W.fx.push({ a: "dev", n: "cnp", x: e.x + cx * 28, y: e.y + sy * 28, t: 0, d: 0.7, f: 0, r: e.a, s: 1, l: [1, 0.75, 0.4], lr: 120 });
              for (let i = 0; i < 9; i++) part(e.x + cx * 30, e.y + sy * 30, cx * rnd(80, 300) + rnd(-60, 60), sy * rnd(80, 300) + rnd(-60, 60), rnd(0.3, 0.7), hex(i % 2 ? "#ffd070" : "#fff4dc"), 3, 300, rnd(1, 3));
              e.rc = 1e-3;
            }
          } else if (e.t_ > 0.3 && (I.p.jump || I.p.atk || I.p.hook || I.p.dash || e.auto && e.t_ > 0.8)) {
            I.p.jump = I.p.atk = I.p.hook = I.p.dash = 0;
            p.buf = p.ab = p.hb = 0;
            e.sq = 0.1;
            sfx("inflate", 0.5, 0.7);
          }
        } else if (e.cd < 0 && !p.dead && p.st !== "cut" && p.st !== "bound" && dist(p.x, p.y - 20, e.x, e.y) < 38) {
          p.unhook();
          p.atk = null;
          p.st = "bound";
          e.in = 1;
          e.t_ = 0;
          e.fx = p.x - e.x;
          e.fy = p.y - 20 - e.y;
          p.face = cx < -0.15 ? -1 : 1;
          sfx("grab", 0.6);
        }
        if (e.in && !e.ld && e.t_ > 0.24) {
          e.ld = 1;
          e.sw2 = 1;
          sfx("land", 0.8, 0.8);
          sfx("clank", 0.4, 0.7);
          shake(0.15);
          for (let i = 0; i < 4; i++) fx("dust", e.x + cx * 26 + rnd(-10, 10), e.y + sy * 26, { d: 0.3, s: 0.7 });
        }
        if (!e.in) e.ld = 0;
        if (e.rc > 0) {
          e.rc += dt;
          if (e.rc > 0.5) e.rc = 0;
        }
        e.sw2 = damp(e.sw2 || 0, 0, 3, dt);
      };
      e.draw = () => {
        if (!on2(e, 120)) return;
        const p = W.P, a = e.a + Math.PI / 2, wob = (e.sw2 || 0) * Math.sin(W.t * 18) * 2.4 + Math.sin(W.t * 1.6 + e.sw) * 1.2, x = X2(e) + wob * 0.5, y = Y2(e) + Math.abs(wob) * 0.3, cx = Math.cos(e.a), sy = Math.sin(e.a);
        let k = 0;
        if (e.sq > 0) k = 1 + Math.min(4, Math.floor((1 - e.sq / 0.1) * 5));
        else if (e.rc > 0) k = 6 + Math.min(9, Math.floor(e.rc / 0.5 * 10));
        else if (e.in && e.t_ > 0.24 && e.t_ < 0.36) k = 2;
        line(x, y - 88, X2(e) + Math.sin(W.t * 0.8 + e.sw) * 3, -6, hex("#ffffff", 0.3), EMA(0.34));
        spr("dev", "cnm", Math.floor(W.t * 5 + e.sw) % 8, x, y);
        sprR("dev", "cnb", k, x, y, a);
        if (e.in) {
          const R2 = RIG[p.rig].s, nm = e.sq > 0 ? "bdck_" : e.t_ < 0.3 ? "binn_" : "bsit_", n2 = nm + R2, N4 = nf("hero", n2), i = e.sq > 0 ? Math.min(N4 - 1, Math.floor((1 - e.sq / 0.1) * N4)) : e.t_ < 0.3 ? Math.min(N4 - 1, Math.floor(e.t_ / 0.3 * N4)) : Math.floor(e.t_ * 12) % N4;
          let hx = x - cx * 3, hy = y - sy * 3, r3 = a;
          if (e.t_ < 0.28 && !e.sq) {
            const u = e.t_ / 0.28, m2 = [x + cx * 44, y + sy * 44], s0 = [x + e.fx, y + e.fy + 20];
            if (u < 0.6) {
              const q = u / 0.6, s_ = q * q * (3 - 2 * q);
              hx = lerp(s0[0], m2[0] - cx * 20, s_);
              hy = lerp(s0[1], m2[1] - sy * 20, s_) - Math.sin(q * Math.PI) * 14;
              r3 = a * s_;
            } else {
              const q = (u - 0.6) / 0.4;
              hx = lerp(m2[0] - cx * 20, x - cx * 3, q * q);
              hy = lerp(m2[1] - sy * 20, y - sy * 3, q * q);
            }
          }
          heroR(n2, i, hx, hy, r3, p.face);
        }
        sprR("dev", "cnf", k, x, y, a);
        for (const s of [-1, 1]) {
          const q = a, ox = Math.cos(q) * s * 0, oy = 0;
          rect(Math.round(x + s * 21 - 2 + ox), Math.round(y - 2 + oy), 4, 4, hex("#c89040"));
          rect(Math.round(x + s * 21 - 1), Math.round(y - 2), 2, 1, hex("#ffe8a0"));
        }
        if (e.in && e.t_ > 0.24) {
          const v = V3();
          for (let i = 1; i < 22; i++) {
            const t = i * 0.045 + W.t * 0.4 % 0.045, X0 = x + cx * L + cx * v * t, Y0 = y + sy * L + sy * v * t + FLY.g * t * t * 0.5;
            const z3 = i % 2 ? 2 : 3;
            rect(Math.round(X0) - 2, Math.round(Y0) - 2, z3 + 2, z3 + 2, hex("#141828"), EMA(0.7 - i * 0.036));
            rect(Math.round(X0) - 1, Math.round(Y0) - 1, z3, z3, hex("#ffe28a"), EMA(1 - i * 0.045));
          }
        }
        light2(e.x, e.y, 56, [1, 0.7, 0.4], 0.5);
      };
    },
    bub(e) {
      const y0 = e.y - 16, H3 = (e.h || 14) * TS;
      e.s = e.p || 0;
      e.by = y0;
      e.bx = e.x;
      e.step = (dt) => {
        const p = W.P;
        if (e.pop > 0) {
          e.pop -= dt;
          if (e.pop <= 0) {
            e.by = y0;
            e.bx = e.x;
            e.w_ = 0;
          }
          return;
        }
        e.w_ = Math.min(1, (e.w_ || 0) + dt * 1.6);
        if (e.in) {
          e.by -= 92 * dt;
          e.bx += I.x * 78 * dt + Math.sin(W.t * 2 + e.x) * 6 * dt;
          if (solid(e.bx + sgn(I.x || 1) * 22, e.by)) e.bx -= I.x * 78 * dt;
          p.x = e.bx;
          p.y = e.by + 21;
          p.vx = p.vy = 0;
          if (I.x) {
            p.face = sgn(I.x);
            p.anim("bubs", 0.9, 1);
          } else p.anim("buba", 1.5, 1);
          if (Math.random() < 0.2) part(e.bx + rnd(-14, 14), e.by + 20, 0, 30, 0.6, hex("#c8fff0"), 2, 0, 2);
          const top2 = solid(e.bx, e.by - 24);
          if (I.p.jump || I.p.atk || I.p.dash || I.p.hook || e.by < y0 - H3 || top2) {
            e.in = 0;
            e.pop = 1.1;
            p.st = "free";
            p.gr = false;
            p.adash = Math.max(1, p.adash);
            p.vy = top2 ? 0 : -430;
            p.vx = I.x * 150;
            p.buf = 0;
            p.anim("flip", 0.42);
            sfx("splash", 0.6, 1.4);
            burst(e.bx, e.by, 14, 150, [hex("#c8fff0"), WH5], { life: 0.4, g: 0 });
          }
        } else if (e.w_ >= 1 && !p.dead && p.st !== "cut" && p.st !== "bound" && dist(p.x, p.y - 20, e.bx, e.by) < 27) {
          p.unhook();
          p.atk = null;
          p.st = "bound";
          p.an = "";
          p.anim("buba", 1.5, 1);
          e.in = 1;
          sfx("inflate", 0.5, 1.5);
        } else e.by = y0 + Math.sin(W.t * 1.7 + e.x) * 3;
      };
      e.draw = () => {
        if (e.pop > 0 || !on2({ x: e.bx })) return;
        const k = e.w_ || 0;
        sprR("misc", "bubble", Math.floor(W.t * 7) % 4, e.bx - W.cx, e.by - W.cy, 0, 0.2 + 0.8 * k, WHITE);
        light2(e.bx, e.by, 50, [0.5, 1, 0.95], 0.5);
      };
    },
    tide(e) {
      e.x -= 8;
      const P = e.per || 6;
      e.step = (dt) => {
        const p = W.P, i = p.x > e.x && p.x < e.x + e.n * TS, k = W.t % P / P, o = k > 0.5;
        if (o && !e.o && i) {
          sfx("breath", 0.6, 0.7);
          W.moonK = 1;
          W.moonB = 0;
        }
        e.o = o;
        if (i && o) {
          W.zone = { fx: 0, fy: p.vy > -200 ? -880 : -300 };
          W.zE = e;
        } else if (W.zE === e) {
          W.zone = null;
          W.zE = null;
        }
        if (i && (o || k > 0.38) && Math.random() < (o ? 0.8 : 0.3)) {
          const x = rnd(W.cam.x, W.cam.x + VW);
          part(x, W.cam.y + rnd(120, 280), rnd(-6, 6), -rnd(60, 170), 1.1, hex(o ? "#fff4d8" : "#b0a8d0"), 2, 0, rnd() < 0.3 ? 2 : 1);
        }
      };
    }
  });

  // web/src/ents3.js
  var X3 = (e) => Math.round(e.x - W.cx);
  var Y3 = (e) => Math.round(e.y - W.cy);
  var on3 = (e, m2 = 60) => e.x > W.cx - m2 && e.x < W.cx + VW + m2;
  var key = (e) => "g_" + W.lv.id + e.sid;
  var has2 = (k) => S.v.skO.includes(k);
  var need = (e, k, r3 = 120) => {
    const p = W.P;
    if (has2(k) && Math.abs(p.x - e.x) < r3 && Math.abs(p.y - e.y) < 130) {
      W.need = k;
      W.needT = W.t;
      W.needE = e;
    }
  };
  Object.assign(EN, {
    // 금 간 벽: 복어
    crack(e) {
      if (S.v.fl[key(e)]) {
        e.gone = 1;
        return;
      }
      const h3 = (e.n || 5) * TS, s = { x: e.x - 14, y: e.y - h3, w: 28, h: h3 };
      W.sol.push(s);
      e.box = () => ({ x: s.x - 6, y: s.y, w: s.w + 12, h: h3 });
      e.hp = 4;
      e.hit = (q) => {
        if (e.gone) return;
        if (q.sk !== "puffer" && q.sk !== "whale") {
          if (e.ic > 0) return;
          e.ic = 0.12;
          e.hp -= q.heavy || q.hv || q.tag === "dive" || q.tag === "iai" || q.tag === "slam" ? 2 : 1;
          sfx("break", 0.45, 1.2 + 0.12 * (4 - e.hp));
          sfx("clank", 0.3, 0.7);
          e.j = 0.16;
          shake(0.22, sgn(e.x - W.P.x), 0);
          stop2(0.03);
          for (let i = 0; i < 9; i++) part(e.x + sgn(W.P.x - e.x) * 14, e.y - rnd(8, h3), sgn(W.P.x - e.x) * rnd(30, 150), -rnd(0, 120), rnd(0.4, 0.8), hex(["#a08c74", "#6c5c50", "#d0bc98"][i % 3]), 0, 500, rnd(2, 4));
          if (e.hp > 0) return;
        }
        e.gone = 1;
        S.v.fl[key(e)] = 1;
        W.sol = W.sol.filter((q2) => q2 !== s);
        sfx("break", 1);
        sfx("boom", 0.8);
        stop2(0.12);
        shake(0.8, 1, 1);
        shock(e.x - W.cx, e.y - h3 / 2 - W.cy, 0.7);
        for (let i = 0; i < 34; i++) part(e.x + rnd(-14, 14), e.y - rnd(0, h3), rnd(-60, 260) * (W.P.x < e.x ? 1 : -1), -rnd(20, 240), rnd(0.6, 1.2), hex(["#6c5c50", "#a08c74", "#d0bc98", "#3c3230"][i % 4]), 0, 620, rnd(2, 6));
      };
      e.step = (dt) => {
        if (e.j > 0) e.j -= dt;
        if (e.ic > 0) e.ic -= dt;
        const p = W.P;
        if (p.st === "dash" && Math.abs(p.x - e.x) < 30 && p.y > e.y - h3 && p.y <= e.y + 4 && !(e.dc > 0)) {
          e.dc = 0.3;
          e.ic = 0;
          e.hit({ heavy: 1 });
        }
        if (e.dc > 0) e.dc -= dt;
        need(e, "puffer", 90);
      };
      e.draw = () => {
        if (!on3(e)) return;
        const x = X3(e) - 14 + (e.j > 0 ? rnd(-1, 1) : 0), y = Y3(e) - h3;
        for (let j = 0; j < h3; j += 8) for (let i = 0; i < 28; i += 14) {
          const o = (j / 8 & 1) * 7, a = (i * 7 + j * 13) % 5;
          rect(x + (i + o) % 28, y + j, 14, 8, hex("#2c2624"));
          rect(x + (i + o) % 28 + 1, y + j + 1, 12, 6, hex(["#6c5c50", "#7c6a5a", "#645448", "#8a7662", "#5c4e44"][a]));
          rect(x + (i + o) % 28 + 1, y + j + 1, 12, 1, hex("#a89478"));
        }
        let cx = x + 14, cy = y + 4;
        for (let i = 0; i < e.hp; i++) 0;
        for (let q = 0; q < 4 - e.hp; q++) for (let i = 0; i < 4; i++) line(x + 4 + q * 7, y + h3 * (0.2 + 0.2 * i), x + 16 - q * 3 + Math.sin(i * 4 + q) * 8, y + h3 * (0.3 + 0.2 * i), hex("#140e10"), M0, 2);
        for (let i = 0; i < h3 / 6; i++) {
          const nx = x + 14 + Math.sin(i * 2.3 + e.x) * 9, ny = y + 4 + i * 6;
          line(cx, cy, nx, ny, hex("#140e10"), M0, 2);
          if (i % 3 === 1) line(nx, ny, nx + Math.sin(i * 5) * 11, ny + 5, hex("#140e10"), M0, 1);
          cx = nx;
          cy = ny;
        }
        light2(e.x - 16, e.y - h3 / 2, 46, [1, 0.7, 0.3], 0.25 + 0.12 * Math.sin(W.t * 4));
      };
    },
    // 녹슨 종: 고등어 떼가 한꺼번에 울린다
    bell(e) {
      var _a, _b;
      if (((_a = W).sw ?? (_a.sw = {}))[e.id] > 900) {
        e.done = 1;
      }
      e.y0 = e.y;
      e.r = 0;
      e.h = 20;
      e.isBell = 1;
      e.box = () => ({ x: e.x - 12, y: e.y - 14, w: 24, h: 30 });
      e.hit = (q) => {
        if (e.r > 0) return;
        e.r = e.T || 16;
        e.sw = 1;
        sfx("bell", 0.9, 1 + e.x / 16 % 5 * 0.06);
        fx("ring", e.x, e.y, { d: 0.4, l: [1, 0.8, 0.4] });
        const L = W.ents.filter((b) => b.isBell && b.id === e.id);
        if (L.every((b) => b.r > 0)) {
          W.sw[e.id] = 999;
          for (const b of L) {
            b.done = 1;
            b.r = 1e9;
          }
          sfx("win", 0.7);
          S.v.fl["bl_" + W.lv.id + e.id] = 1;
        }
      };
      if (S.v.fl["bl_" + W.lv.id + e.id]) {
        e.r = 1e9;
        e.done = 1;
        ((_b = W).sw ?? (_b.sw = {}))[e.id] = 999;
      }
      e.step = (dt) => {
        if (!e.done) {
          if (e.r > 0) e.r -= dt;
          const p = W.P;
          if (p.st === "dash" && Math.abs(p.x - e.x) < 22 && Math.abs(p.y - 20 - e.y) < 34) e.hit({});
          need(e, "mack", 250);
        }
        e.sw = damp(e.sw || 0, 0, 1.2, dt);
      };
      e.draw = () => {
        if (!on3(e)) return;
        const a = Math.sin(W.t * 14) * (e.sw || 0);
        const i = a > 0.5 ? 1 : a < -0.5 ? 2 : a > 0.2 ? 3 : a < -0.2 ? 4 : 0;
        line(X3(e), Y3(e) - 12, X3(e), Math.max(0, Y3(e) - 60), hex("#3a3440"));
        spr("gim", "bell", i, X3(e), Y3(e), 0, WHITE, e.r > 0 ? rgb(0, 0, 0, 0.3) : M0);
        light2(e.x, e.y, e.r > 0 ? 80 : 36, [1, 0.8, 0.4], e.r > 0 ? 1 : 0.4);
      };
    },
    // 꺼진 배전함: 뱀장어
    gen(e) {
      e.t_ = 0;
      e.h = 30;
      e.isGen = 1;
      e.box = () => ({ x: e.x - 16, y: e.y - 36, w: 32, h: 36 });
      e.hit = (q) => {
        if (e.t_ > 0.5) return;
        if (q.tag !== "zap") {
          if (e.ic > 0) return;
          e.ic = 0.12;
          e.k_ = (e.k_ || 0) + 1;
          sfx("clank", 0.6, 0.9 + 0.15 * e.k_);
          sfx("zap", 0.25, 1.4);
          burst(e.x, e.y - 24, 6, 170, [hex("#8cf4ff"), hex("#ffffff")], { k: 3, life: 0.25 });
          if (e.k_ < 3) return;
        }
        e.k_ = 0;
        e.t_ = e.dur || 12;
        sfx("zap", 0.8);
        sfx("gate", 0.6);
        shake(0.3);
        fx("ring", e.x, e.y - 20, { d: 0.4, s: 1.5, l: [0.5, 1, 1] });
        burst(e.x, e.y - 24, 16, 240, [hex("#8cf4ff"), hex("#ffffff")], { k: 3, life: 0.4 });
      };
      e.step = (dt) => {
        var _a;
        if (e.ic > 0) e.ic -= dt;
        need(e, "eel", 110);
        if (e.t_ > 0) {
          if ((e.dur || 12) < 30) e.t_ -= dt;
          ((_a = W).sw ?? (_a.sw = {}))[e.id] = Math.max(0, e.t_);
        }
      };
      e.draw = () => {
        if (!on3(e)) return;
        shadow(e.x, e.y, 16, 0.8);
        spr("gim", "gen", e.t_ > 0 ? 1 : 0, X3(e), Y3(e));
        if (e.t_ > 0) {
          if ((e.dur || 12) < 30) rect(X3(e) - 14, Y3(e) - 46, 28, 2, hex("#0c1420"), EM), rect(X3(e) - 14, Y3(e) - 46, 28 * e.t_ / (e.dur || 12), 2, hex(e.t_ < 2 ? "#ff6a48" : "#8cf4ff"), EM);
          light2(e.x, e.y - 24, 130, [0.5, 0.95, 1], 1.2 + 0.2 * Math.sin(W.t * 30));
        } else if (Math.random() < 0.02) part(e.x + rnd(-8, 8), e.y - 34, rnd(-20, 20), -30, 0.3, hex("#8cf4ff"), 3);
      };
    },
    // 번개 구름: 해파리 막
    storm(e) {
      const w = (e.n || 8) * TS, h3 = (e.h || 12) * TS;
      e.step = (dt) => {
        const p = W.P;
        if (has2("jelly") && p.x > e.x - 90 && p.x < e.x + w && Math.abs(p.y - e.y) < h3) {
          W.need = "jelly";
          W.needT = W.t;
        }
        e.c = (e.c || 0) - dt;
        if (p.x > e.x && p.x < e.x + w && p.y > e.y - h3 && p.y < e.y + 30 && !p.dead) {
          if (p.shield > 0) {
            p.shieldT = Math.max(p.shieldT, 0.7);
            if (Math.random() < 0.4) part(p.x + rnd(-26, 26), p.y - 22 + rnd(-26, 26), 0, 0, 0.2, hex("#e8d0ff"), 4);
          } else if (!e.b && e.c <= 0 && p.st !== "cut") {
            e.b = { x: p.x + p.vx * 0.35, y: p.y, t: 0 };
            e.c = 1.7;
            sfx("charge", 0.3, 1.5);
          }
        }
        if (e.b) {
          const b = e.b;
          b.t += dt;
          if (Math.random() < 0.6) part(b.x + rnd(-15, 15), b.y - 2, 0, -rnd(40, 130), 0.35, hex("#d8c8ff"), 4);
          if (b.t > 0.72) {
            e.b = null;
            W.fx.push({ bolt: 1, n: "ring", x: b.x + rnd(-14, 14), y: e.y - h3, x2: b.x, y2: b.y - 4, t: 0, d: 0.24 });
            sfx("zap", 0.8);
            shake(0.25);
            W.flash = 0.16;
            if (Math.abs(p.x - b.x) < 22 && Math.abs(p.y - b.y) < 70 && !p.dead && p.st !== "cut") p.hurt({ dmg: 9, x: b.x, parry: 0, kb: 150 });
          }
        }
        if (Math.random() < dt * 3) {
          const x = e.x + rnd(w);
          W.fx.push({ bolt: 1, n: "ring", x, y: e.y - h3 + 20, x2: x + rnd(-30, 30), y2: e.y - rnd(0, 60), t: 0, d: 0.16 });
        }
      };
      e.draw = () => {
        const x = e.x - W.cx, y = e.y - W.cy;
        if (x > VW + 20 || x + w < -20) return;
        const h4 = Math.min(e.hv || 150, (e.h || 12) * TS);
        for (let L = 0; L < 3; L++) for (let i = -8; i < w + 8; i += 9) {
          const k = Math.sin(i * 0.09 + W.t * 0.7 + L * 2) * 7 + Math.sin(i * 0.21 - W.t * 0.9 + L) * 5, r3 = 15 - L * 3;
          rect(x + i - r3 / 2, y - h4 - 46 + k + L * 13, r3 + 9, 30 - L * 4, hex(["#141828", "#262c44", "#3c4668"][L]));
          if (L === 2) rect(x + i - r3 / 2 + 2, y - h4 - 46 + k + L * 13, r3 + 2, 2, hex("#7c88b4"));
        }
        rect(x - 14, y - h4 - 240, w + 28, 200, hex("#141828"));
        for (let i = 0; i < w / 9; i++) {
          const X_ = x + i * 37 % w, q = (W.t * 330 + i * 53) % (h4 - 14);
          rect(X_, y - h4 + 14 + q, 1, 8, hex(i % 3 ? "#6c7cb0" : "#b8c8f0"));
        }
        if (e.b) {
          const b = e.b, k = b.t / 0.72, bx = b.x - W.cx, by = b.y - W.cy;
          rect(bx - 18 * (1.4 - k * 0.6), by - 2, 36 * (1.4 - k * 0.6), 2, hex("#f0e8ff"), EMA(0.4 + 0.6 * k));
          rect(bx - 1, by - h4 * 0.5, 2, h4 * 0.5 - 2, hex("#b8a8ff"), EMA(0.12 + 0.25 * k));
          light2(b.x, b.y - 8, 70, [0.8, 0.7, 1], 0.4 + 0.9 * k);
        }
        light2(e.x + w / 2, e.y - h4 + 20, 150, [0.6, 0.6, 1], 0.5 + 0.4 * Math.random());
      };
    },
    // 물살 문: 청새치
    flow(e) {
      const h3 = (e.h || 9) * TS;
      e.step = (dt) => {
        const p = W.P;
        need(e, "marlin", 60);
        if (p.st === "dash") e.ps = 0.28;
        if (e.ps > 0) e.ps -= dt;
        if (p.st !== "mar" && !(e.ps > 0) && Math.abs(p.x - e.x) < 20 && p.y > e.y - h3 && p.y < e.y + 6 && p.st !== "cut" && !p.dead) {
          const s = e.sd ?? (p.x < e.x ? -1 : 1);
          p.x = e.x + s * 21;
          p.vx = s * 120;
          if (!(e.c > 0)) {
            e.c = 0.4;
            sfx("splash", 0.5);
            for (let i = 0; i < 5; i++) part(p.x, p.y - rnd(0, 40), s * rnd(60, 160), -rnd(0, 80), 0.4, hex("#d8fff8"), 0, 300, 2);
          }
        } else if (Math.abs(p.x - e.x) > 26) e.sd = sgn(p.x - e.x);
        if (e.c > 0) e.c -= dt;
        if (Math.random() < 0.5) part(e.x + rnd(-20, 20), e.y - 2, rnd(-60, 60), -rnd(20, 90), 0.4, hex("#e8fffa"), 0, 300, 2);
      };
      e.draw = () => {
        if (!on3(e)) return;
        const x = X3(e) - 16, y = Y3(e) - h3;
        for (let i = 0; i < 32; i += 2) for (let j = 0; j < h3; j += 6) {
          const q = Math.sin(i * 1.7 + Math.floor((j - W.t * 420) / 22) * 2.1);
          rect(x + i + Math.sin(j * 0.05 + W.t * 3) * 1.5, y + j, 2, 6, hex(i < 3 || i > 27 ? "#e8fffa" : q > 0.55 ? "#ffffff" : q > 0 ? "#9ce8e4" : q > -0.6 ? "#58c0cc" : "#2c90ac"));
        }
        light2(e.x, e.y - h3 / 2, 90, [0.5, 0.95, 1], 0.5);
      };
    },
    // 두꺼운 뚜껑: 고래
    lid(e) {
      if (S.v.fl[key(e)]) {
        e.gone = 1;
        return;
      }
      const w = (e.n || 6) * TS, s = { x: e.x - 8, y: e.y, w, h: 14 };
      W.sol.push(s);
      e.box = () => ({ x: s.x, y: s.y - 4, w, h: 22 });
      e.hp = 4;
      e.hit = (q) => {
        if (e.gone) return;
        if (q.sk !== "whale") {
          if (e.ic > 0) return;
          e.ic = 0.12;
          e.hp -= q.heavy || q.hv || q.tag === "dive" || q.tag === "iai" || q.tag === "slam" ? 2 : 1;
          sfx("clank", 0.6, 0.7 + 0.1 * (4 - e.hp));
          shake(0.3, 0, 1);
          stop2(0.03);
          for (let i = 0; i < 8; i++) part(W.P.x + rnd(-20, 20), s.y, rnd(-90, 90), -rnd(40, 180), 0.6, hex(["#9ca8b8", "#d8dce0"][i & 1]), 0, 600, rnd(2, 4));
          if (e.hp > 0) return;
        }
        e.gone = 1;
        S.v.fl[key(e)] = 1;
        W.sol = W.sol.filter((q2) => q2 !== s);
        sfx("break", 1);
        shake(1, 0, 2);
        for (let i = 0; i < 40; i++) part(s.x + rnd(w), s.y + rnd(12), rnd(-120, 120), -rnd(40, 260), rnd(0.6, 1.2), hex(["#5c6478", "#9ca8b8", "#d8dce0"][i % 3]), 0, 600, rnd(2, 6));
      };
      e.step = (dt) => {
        if (e.ic > 0) e.ic -= dt;
        const p = W.P;
        if (has2("whale") && p.x > s.x - 60 && p.x < s.x + w + 60 && Math.abs(p.y - e.y) < 80) {
          W.need = "whale";
          W.needT = W.t;
        }
      };
      e.draw = () => {
        const x = Math.round(s.x - W.cx), y = Math.round(s.y - W.cy);
        rect(x, y, w, 14, hex("#1c2230"));
        for (let i = 0; i < w; i += 16) {
          rect(x + i + 1, y + 1, 14, 11, hex("#5c6478"));
          rect(x + i + 1, y + 1, 14, 2, hex("#a8b4c4"));
          rect(x + i + 3, y + 5, 2, 2, hex("#2c3444"));
          rect(x + i + 11, y + 5, 2, 2, hex("#2c3444"));
        }
        for (let i = 6; i < w; i += 22) line(x + i, y + 1, x + i + 7, y + 12, hex("#141824"), M0, 1);
      };
    },
    // 구해 줄 물고기: 손을 내밀면 동료가 된다
    catch(e) {
      const k = e.id;
      if (has2(k)) {
        e.gone = 1;
        return;
      }
      e.y -= 0;
      e.verb = "\uC190 \uB0B4\uBC00\uAE30";
      e.th = 66;
      e.s = 0;
      e.step = (dt) => {
        e.s += dt;
        if (!e.off && Math.random() < 0.04) part(e.x + rnd(-16, 16), e.y - rnd(4, 20), 0, -20, 0.8, hex("#c8fff4"), 4);
      };
      e.use = () => W.cb.scene("get_" + k, () => {
      });
      e.draw = () => {
        if (!on3(e) || e.off) return;
        const n2 = nf("gim", "f_" + k), b = Math.sin(W.t * 2) * 1.5;
        for (let i = 0; i < 30; i++) {
          const a = i / 30 * TAU, r3 = i % 5 ? 23 : 24;
          rect(X3(e) + Math.cos(a) * r3 * 1.25, Y3(e) - 26 + b + Math.sin(a) * r3 * 0.86, 2, 2, hex(Math.sin(a + 2.3) > 0.6 ? "#ffffff" : "#7ce4f0"), EMA(0.55));
        }
        spr("gim", "f_" + k, Math.floor(e.s * 8) % n2, X3(e), Y3(e) - 26 + b, W.P.x < e.x ? 1 : 0);
        light2(e.x, e.y - 26, 90, [0.5, 0.95, 1], 0.9);
        rect(X3(e) - 20, Y3(e) - 2, 40, 2, hex("#7ce4f0"), EMA(0.4));
      };
    },
    // 앉아 쉬는 불가
    rest(e) {
      e.verb = "\uC549\uAE30";
      e.th = 40;
      e.use = () => {
        const p = W.P;
        p.x = e.x - 26;
        p.face = 1;
        W.cb.scene("r_" + e.id, () => {
          p.hp = p.hpM;
          p.en = p.enM;
          S.v.fl["r_" + e.id] = 1;
        });
      };
      e.draw = () => {
        if (!on3(e)) return;
        const x = X3(e), y = Y3(e);
        for (let i = -2; i < 3; i++) line(x + i * 3 - 6, y - 1, x + i * 3 + 5, y - 5, hex(i & 1 ? "#4c3428" : "#6c4c34"), M0, 2);
        for (let i = 0; i < 9; i++) {
          const a = W.t * 7 + i * 1.9, h3 = 7 + 5 * Math.abs(Math.sin(a * 0.7)) - Math.abs(i - 4) * 1.6;
          if (h3 > 1) {
            rect(x - 9 + i * 2, y - 3 - h3, 2, h3, hex(i % 3 ? "#ff8c3c" : "#ffcf6a"), EM);
            rect(x - 9 + i * 2, y - 3 - h3 * 0.5, 2, h3 * 0.5, hex("#fff0b0"), EM);
          }
        }
        light2(e.x, e.y - 12, 170, [1, 0.62, 0.28], 1.1 + 0.15 * Math.sin(W.t * 13), 24);
        if (Math.random() < 0.14) part(e.x + rnd(-5, 5), e.y - 14, rnd(-8, 8), -rnd(24, 50), 1.1, hex("#ffb060"), 5, 0, 1);
      };
    },
    sign(e) {
      e.verb = "\uC77D\uAE30";
      e.th = 44;
      e.use = () => W.cb.scene("s_" + e.id, () => {
      });
      e.draw = () => {
        if (!on3(e)) return;
        const x = X3(e), y = Y3(e);
        rect(x - 1, y - 22, 3, 22, hex("#2c2028"));
        rect(x, y - 22, 1, 22, hex("#8c6848"));
        rect(x - 15, y - 34, 31, 15, hex("#2c2028"));
        rect(x - 14, y - 33, 29, 13, hex("#a87c54"));
        rect(x - 14, y - 33, 29, 1, hex("#dcb888"));
        for (let i = 0; i < 3; i++) rect(x - 10, y - 30 + i * 3, i === 2 ? 12 : 21, 1, hex("#4c3428"));
      };
    },
    // 뒤에서 밀려오는 물벽: 멈추면 삼켜진다
    wave(e) {
      e.w = 0;
      e.x1 = e.x + (e.n || 60) * TS;
      e.step = (dt) => {
        const p = W.P;
        if (!e.go) {
          if (p.x > e.x + 40 && Math.abs(p.y - e.y) < 300 && p.st !== "cut") {
            e.go = 1;
            e.w = e.x - 260;
            sfx("roar", 0.7, 0.6);
            shake(0.5);
            A.bgm("boss3", 0.4);
          }
          return;
        }
        if (e.go === 2) return;
        const v = (e.v || 150) * (p.x - e.w > 330 ? 1.5 : 1);
        if (p.st !== "cut" && !p.dead) e.w += v * dt;
        shake(0.06);
        if (p.x < e.w + 6 && !p.dead && p.st !== "cut") {
          e.w = p.x - 420;
          W.cb.fell();
        }
        if (p.x > e.x1) {
          e.go = 2;
          e.end = 0;
          A.bgm(W.th.bgm, 1);
        }
        if (Math.random() < 0.8) part(e.w + rnd(-6, 20), W.cam.y + rnd(270), rnd(40, 190), -rnd(0, 90), 0.6, hex("#d8fff4"), 0, 360, rnd(2, 4));
      };
      e.draw = () => {
        if (!e.go) return;
        if (e.go === 2) {
          e.w -= 2;
          if (e.w < W.cx - 90) return;
        }
        const x = e.w - W.cx;
        for (let y = 0; y < VH; y += 4) {
          const k = Math.sin(y * 0.045 + W.t * 5) * 12 + Math.sin(y * 0.12 - W.t * 8) * 5 + Math.cos(y * 0.02 + W.t * 2) * 9;
          const r3 = x + k;
          if (r3 < -40) continue;
          rect(-4, y, r3 + 4, 4, hex("#14586c"), AL(0.93));
          rect(r3 - 46, y, 24, 4, hex("#2c8890"), AL(0.9));
          rect(r3 - 22, y, 14, 4, hex("#5cc0b8"));
          rect(r3 - 8, y, 6, 4, hex("#a8ecd8"));
          rect(r3 - 2, y, 3, 4, hex("#f4fff4"));
        }
      };
    }
  });

  // web/src/mobs3.js
  Object.assign(MD, { herm: { hp: 46, w: 15, h: 24, dmg: 13, spd: 38, po: 24, pearl: 3 }, star: { hp: 32, w: 12, h: 26, dmg: 9, spd: 78, po: 9, pearl: 2 }, squid: { hp: 34, w: 10, h: 32, dmg: 12, spd: 70, po: 10, fly: 1, pearl: 3, oy: 18 }, sunf: { hp: 190, w: 24, h: 44, dmg: 20, spd: 34, po: 70, fly: 1, heavy: 1, pearl: 9, oy: 34 } });
  Object.assign(MSTR, { herm_walk: 15, star_walk: 72 });
  var WH6 = hex("#fff2d8");
  var INK3 = hex("#2c1c44");
  Object.assign(AI, {
    // 소라게: 집 속에 들어가 굴러온다. 굴러올 때 치면 되튕겨 다른 놈을 친다
    herm(dt, p) {
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        walk(this, p, dt, 90);
        if (this.aw && this.cd < 0 && ax < 240 && Math.abs(dy) < 60 && this.token()) {
          this.face = sgn(dx);
          this.go("tell");
          this.anim("tell", 0.5);
          this.tH = 0.66;
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, -this.face * 24, 8, dt);
        this.glint([this.x + this.face * 8, this.y - 26]);
        if (this.s > 0.54) {
          this.go("roll");
          this.gl = 0;
          this.anim("roll", 0.36, 1);
          sfx("dash", 0.5, 0.6);
        }
      } else if (this.st === "roll") {
        this.b = (this.b || 0) - dt;
        this.vx = damp(this.vx, this.face * 330, 4, dt);
        if (this.b <= 0 && this.atk({ x: this.x - 13, y: this.y - 24, w: 26, h: 24 })) this.b = 0.7;
        if (Math.random() < 0.5) part(this.x - this.face * 10, this.y - 2, -this.face * rnd(20, 90), -rnd(20, 70), 0.3, WH6, 0, 300, 2);
        if (this.wh) {
          sfx("clank", 0.6);
          shake(0.15, this.face, 0);
          this.vx = -this.face * 120;
          this.vy = -140;
          this.go("rec");
          this.anim("land", 0.5);
          this.untk();
        } else if (this.s > 1.5) {
          this.go("rec");
          this.anim("land", 0.5);
          this.untk();
        }
      } else {
        this.vx = damp(this.vx, 0, 5, dt);
        if (this.s > 0.8) {
          this.go("idle");
          this.cd = rnd(0.8, 1.7);
        }
      }
    },
    // 불가사리: 제 팔을 떼어 던진다. 돌아올 때도 맞는다
    star(dt, p) {
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        walk(this, p, dt, 130);
        if (this.aw && this.cd < 0 && ax < 230 && Math.abs(dy) < 110 && this.token()) {
          this.go("tell");
          this.anim("tell", 0.44);
          this.face = sgn(dx);
        }
      } else if (this.st === "tell") {
        this.vx = damp(this.vx, 0, 9, dt);
        if (this.s > 0.42) {
          this.go("rec");
          this.anim("shoot", 0.5);
          sfx("swing1", 0.5, 1.4);
          const a = Math.atan2(p.y - 22 - (this.y - 16), p.x - this.x);
          shot({ x: this.x + this.face * 12, y: this.y - 16, vx: Math.cos(a) * 270, vy: Math.sin(a) * 270, dmg: this.dm, r: 7, a: "mob3", n: "star_idle", s: 0.55, rot: 1, spin: 16, life: 1.7, src: this, ghost: 1, pierce: 1, up(q, dt2) {
            const o = q.src;
            if (q.t > 0.5 && !o.dead) {
              const b = Math.atan2(o.y - 16 - q.y, o.x - q.x);
              q.vx = damp(q.vx, Math.cos(b) * 330, 3.4, dt2);
              q.vy = damp(q.vy, Math.sin(b) * 330, 3.4, dt2);
              if (q.t > 0.8 && dist(q.x, q.y, o.x, o.y - 16) < 14) q.dead = 1;
            }
          } });
        }
      } else {
        this.vx = damp(this.vx, 0, 7, dt);
        if (this.s > 1) {
          this.go("idle");
          this.untk();
          this.cd = rnd(1, 2);
        }
      }
    },
    // 오징어: 늘 젖어 있다(감전에 약하다). 먹물을 남기며 비스듬히 꽂힌다
    squid(dt, p) {
      this.wet = 1;
      const side = sgn(this.x - p.x) || 1;
      if (this.st === "idle") {
        this.face = -side;
        this.anim("fly", 0.9, 1);
        if (this.aw) {
          this.vx = damp(this.vx, clamp((p.x + side * (96 + this.seed % 3 * 22) - this.x) * 2, -130, 130), 2.6, dt);
          this.vy = damp(this.vy, clamp((p.y - 96 + Math.sin(W.t * 2 + this.seed) * 16 - this.y) * 2, -100, 100), 2.6, dt);
          if (this.cd < 0 && dist(p.x, p.y, this.x, this.y) < 230 && this.token()) {
            this.go("tell");
            this.anim("tell", 0.5);
            this.tH = 0.72;
            sfx("inflate", 0.3, 1.5);
          }
        } else {
          this.vx = damp(this.vx, Math.sin(W.t + this.seed) * 20, 2, dt);
          this.vy = damp(this.vy, this.y0 - this.y + Math.sin(W.t * 2 + this.seed) * 14, 2, dt);
        }
      } else if (this.st === "tell") {
        this.tH -= dt;
        this.vx = damp(this.vx, side * 30, 5, dt);
        this.vy = damp(this.vy, -36, 5, dt);
        this.glint([this.x, this.y - 34]);
        if (this.s > 0.5) {
          this.go("dive");
          this.gl = 0;
          this.face = -side;
          const a = Math.atan2(p.y - 14 - this.y, p.x - this.x);
          this.vx = Math.cos(a) * 430;
          this.vy = Math.sin(a) * 430;
          this.anim("dive", 0.3, 1);
          sfx("spit", 0.5, 1.3);
          burst(this.x, this.y - 10, 10, 140, INK3, { z: 3, life: 0.6 });
        }
      } else if (this.st === "dive") {
        if (!this.b && this.atk({ x: this.x - 12, y: this.y - 30, w: 24, h: 30 })) this.b = 1;
        if (Math.random() < 0.7) part(this.x, this.y - 14, rnd(-20, 20), rnd(-20, 20), 0.5, INK3, 1, 0, 3);
        if (this.s > 0.5 || this.bump) {
          this.bump = 0;
          this.go("rec");
          this.anim("shoot", 0.5);
          this.untk();
          this.vy = -90;
          this.vx *= 0.3;
        }
      } else {
        this.vx = damp(this.vx, 0, 3, dt);
        this.vy = damp(this.vy, -20, 3, dt);
        if (this.s > 0.6) {
          this.go("idle");
          this.cd = rnd(1.2, 2.2);
        }
      }
    },
    // 개복치: 느리고 크다. 방울을 뿜고, 머리 위에 오면 배로 떨어진다
    sunf(dt, p) {
      const [dx, dy, ax] = near(this, p);
      if (this.st === "idle") {
        this.face = sgn(dx) || 1;
        this.anim("fly", 1.6, 1);
        const v = this.aw ? 1 : 0;
        this.vx = damp(this.vx, clamp(dx * 0.8, -this.d.spd, this.d.spd) * v, 2, dt);
        this.vy = damp(this.vy, clamp((p.y - 104 - this.y) * 1.4, -60, 60) * v + Math.sin(W.t * 1.6 + this.seed) * 10, 2, dt);
        if (this.aw && this.cd < 0 && this.token()) {
          if (ax < 44 && dy > 40) {
            this.go("up");
            this.anim("tell", 0.6);
            this.tH = null;
            sfx("growl", 0.4, 1.3);
          } else {
            this.go("tell");
            this.anim("tell", 0.7);
            sfx("inflate", 0.5, 0.7);
          }
        }
      } else if (this.st === "tell") {
        this.vx = damp(this.vx, 0, 4, dt);
        this.vy = damp(this.vy, 0, 4, dt);
        if (this.s > 0.7) {
          this.go("rec");
          this.anim("shoot", 0.7);
          sfx("spit", 0.8, 0.6);
          for (let i = -1; i < 2; i++) {
            const a = Math.atan2(p.y - 22 - this.y + 16, p.x - this.x) + i * 0.34;
            shot({ x: this.x + this.face * 24, y: this.y - 24, vx: Math.cos(a) * (120 - Math.abs(i) * 14), vy: Math.sin(a) * 120, dmg: this.dm * 0.8, r: 9, n: "orb", s: 1.5, life: 3, home: 1.1, l: [0.5, 0.8, 1] });
          }
        }
      } else if (this.st === "up") {
        this.vx = damp(this.vx, clamp(dx * 3, -80, 80), 4, dt);
        this.vy = damp(this.vy, -90, 5, dt);
        if (this.s > 0.62) {
          this.go("slam");
          this.anim("slam", 0.3, 1);
          this.vx = 0;
          this.tH = 0.2;
        }
      } else if (this.st === "slam") {
        this.vx = 0;
        this.vy = Math.min(620, this.vy + 2600 * dt);
        const g2 = ground(this.x, this.y - 20, 60);
        if (!this.b && this.atk({ x: this.x - 26, y: this.y - 46, w: 52, h: 50 }, 1.2, { parry: 0 })) this.b = 1;
        if (g2 !== null && this.y > g2 - 8 || this.s > 1) {
          sfx("slam", 0.9);
          sfx("thud", 1);
          shake(0.6, 0, 2);
          fx("ring", this.x, this.y, { d: 0.36, s: 2 });
          for (let i = 0; i < 10; i++) fx("dust", this.x + rnd(-50, 50), this.y, { d: 0.5, vx: rnd(-120, 120) });
          this.go("down");
          this.vy = 0;
          this.anim("hurt", 0.9);
        }
      } else if (this.st === "down") {
        this.vx = this.vy = 0;
        if (this.s > 1.3) {
          this.go("rec");
        }
      } else {
        this.vx = damp(this.vx, 0, 3, dt);
        this.vy = damp(this.vy, this.s < 0.5 ? 0 : -50, 3, dt);
        if (this.s > 0.9) {
          this.go("idle");
          this.untk();
          this.cd = rnd(1.4, 2.4);
        }
      }
    }
  });
  for (const k of ["shoot"]) REC.add(k);
  var H = Mob.prototype.hurt;
  Mob.prototype.hurt = function(h3, x, y) {
    if (this.t === "herm" && this.st === "roll" && (h3.tag === "melee" || h3.tag === "slam" || h3.tag === "iai")) {
      const f2 = sgn(this.x - W.P.x) || 1;
      this.untk();
      this.stun(1);
      this.anim("roll", 0.3, 1);
      this.vx = f2 * 520;
      this.vy = -120;
      this.thr = 0.8;
      this.thS = null;
      sfx("clank", 1);
      sfx("thud", 0.9);
      shake(0.4, f2 * 2, 0);
      fx("parry", x, y, { d: 0.24, m: EM });
      return;
    }
    return H.call(this, h3, x, y);
  };

  // web/src/boss3.js
  var WH7 = hex("#ffffff");
  var RED = hex("#ff5040");
  var GOLD = hex("#ffd84c");
  var ch0 = Boss.prototype.choose;
  Boss.prototype.choose = function(l) {
    const f2 = this.hp / this.hpM, ex = (this.X || []).filter(([, , h3]) => f2 < h3);
    return ch0.call(this, [...l, ...ex.map(([n2, w]) => [n2, w])]);
  };
  var ent = (o) => W.ents.push({ t: "haz", s: 0, x: 0, y: 0, ...o });
  var beep = (b, x, y, red) => b.glint(x, y, red);
  var fire = (x, y, life = 0.9) => ent({ x, y, step(dt) {
    this.s += dt;
    if (Math.random() < 0.5) part(x + rnd(-14, 14), y - 2, rnd(-6, 6), -rnd(30, 80), 0.5, hex(pick(["#ff8c3c", "#ffcf6a", "#ff5a3c"])), 5, 0, 2);
    if (this.s > life) this.gone = 1;
  }, draw() {
    const k = Math.min(1, (life - this.s) * 2);
    for (let i = 0; i < 8; i++) {
      const h3 = (6 + 6 * Math.abs(Math.sin(W.t * 9 + i * 1.7))) * k;
      rect(x - 15 + i * 4 - W.cx, y - h3 - W.cy, 3, h3, hex(i & 1 ? "#ff8c3c" : "#ffcf6a"), EM);
    }
    light2(x, y - 10, 70, [1, 0.6, 0.25], 0.9 * k);
  } });
  var pillar = (x, y, t, o = {}) => ent({ x, y, tz() {
    if (this.s < t) {
      const w = o.w || 14, h3 = o.h || 130;
      W.mk(x - w, y - h3, w * 2, h3, this.s / t, 1, { up: 1, lit: 0 });
    }
  }, step(dt) {
    this.s += dt;
    const u = this.s - t;
    if (u > 0) {
      if (!this.o) {
        this.o = 1;
        sfx(o.sfx || "splash", 0.6);
        shake(0.2, 0, -1);
      }
      if (u < 0.3 && !this.b && foe({ x: x - (o.w || 14), y: y - (o.h || 130), w: (o.w || 14) * 2, h: o.h || 130 }, { dmg: o.dmg || 13, x, parry: 0 })) this.b = 1;
      for (let i = 0; i < 3; i++) part(x + rnd(-(o.w || 14), o.w || 14), y - rnd(0, o.h || 130), rnd(-20, 20), -rnd(80, 260), 0.4, hex(pick(o.c || ["#d8fff4", "#8cd8d8", "#ffffff"])), 0, 100, 3);
      if (u > 0.42) this.gone = 1;
    }
  }, draw() {
    const u = this.s - t, X6 = x - W.cx, Y6 = y - W.cy, w = o.w || 14;
    if (u < 0) {
      const k = this.s / t;
      rect(X6 - w, Y6 - 3, w * 2, 3, Math.floor(this.s * 16) & 1 ? RED : hex("#ffd0a0"), EMA(0.4 + 0.6 * k));
      rect(X6 - 1, Y6 - (o.h || 130) * k, 2, (o.h || 130) * k, RED, EMA(0.25 * k));
    } else {
      const h3 = (o.h || 130) * Math.min(1, u * 12), q = 1 - clamp((u - 0.25) / 0.17, 0, 1);
      if (FXH.pillar(this, w, h3, q)) return;
      for (let i = 0; i < w * 2; i += 3) rect(X6 - w + i, Y6 - h3 + Math.abs(Math.sin(i + W.t * 30)) * 8, 3, h3, hex((o.c || ["#8cd8d8", "#d8fff4", "#ffffff"])[i / 3 % 3 | 0]), AL(0.85 * q));
      light2(x, y - 60, 120, [0.6, 1, 1], q);
    }
  } });
  B1.prototype.X = [["dark", 3, 0.8], ["ember", 3, 0.95]];
  Object.assign(B1.prototype, {
    p_dark(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.n = 3;
        this.anim("roar", 0.8);
        sfx("gate", 0.9, 0.6);
        W.dim = 1;
      }
      if (this.q === 1) {
        if (this.s > 0.9) {
          this.q = 2;
          this.s = 0;
          this.inv = 0;
          this.side = p.x > (this.L + this.R) / 2 ? -1 : 1;
          this.x = this.side < 0 ? this.L + 50 : this.R - 50;
          this.face = -this.side;
          this.anim("roar", 0.5);
          this.tH = 0.62;
          this.gl = 0;
          sfx("growl", 0.6, 1.3);
        }
      } else if (this.q === 2) {
        beep(this, this.x + this.face * 50, this.y - 46);
        light2(this.x + this.face * 30, this.y - 60, 70, [1, 0.4, 0.3], 1);
        if (this.s > 0.56) {
          this.q = 3;
          this.b = 0;
          this.s = 0;
          this.anim("dash", 0.3, 1);
          sfx("dash", 0.9, 0.6);
        }
      } else if (this.q === 3) {
        this.x += this.face * 560 * this.spd * dt;
        shake(0.1);
        if (!this.b && this.atk({ x: this.face > 0 ? this.x + 4 : this.x - 80, y: this.y - 54, w: 76, h: 54 }, 15)) this.b = 1;
        if (this.x < this.L + 46 || this.x > this.R - 46) {
          this.x = clamp(this.x, this.L + 46, this.R - 46);
          shake(0.6, this.face, 0);
          sfx("slam", 0.8);
          if (--this.n > 0) {
            this.q = 1;
            this.s = 0.75;
          } else {
            W.dim = 0;
            this.q = 4;
            this.s = 0;
            this.anim("stun", 1, 1);
          }
        }
      } else if (this.s > 1.3) this.end(0.4);
    },
    p_ember(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("tellR", 0.8);
        this.n = 0;
        sfx("charge", 0.7);
        this.face = sgn(p.x - this.x);
      }
      if (this.s > 0.7 && this.n < (this.ph > 1 ? 7 : 5) && this.s > 0.7 + this.n * 0.2) {
        const x = clamp(p.x + (this.n % 2 ? 1 : -1) * (this.n * 26) + p.vx * 0.3, this.L + 10, this.R - 10);
        this.n++;
        sfx("spit", 0.5, 0.8);
        drop(x, 0.7, { fire: (X6, Y6) => {
          shot({ x: X6, y: W.cam.y - 10, vy: 420, g: 300, r: 8, n: "orb", dmg: 12, l: [1, 0.6, 0.2], end: (q) => {
            fx("boom", q.x, q.y, { d: 0.3, s: 0.8, l: [1, 0.6, 0.3] });
            sfx("boom", 0.35, 1.4);
            fire(q.x, ground(q.x, q.y - 20) || Y6);
          } });
        } });
      }
      if (this.s > 3) this.end(0.4);
    }
  });
  B2.prototype.X = [["count", 3.2, 0.85], ["shoes", 2.6, 0.95]];
  Object.assign(B2.prototype, {
    p_count(dt, p) {
      const n2 = 4, w = (this.R - this.L) / n2;
      if (!this.q) {
        this.q = 1;
        this.k = 0;
        this.safe = Math.floor(rnd(n2));
        this.anim("sig1", 0.5);
        const b = this;
        ent({ step(dt2) {
          this.s += dt2;
          if (b.st !== "count" || b.dying) this.gone = 1;
        }, draw() {
          const y = b.fY - W.cy;
          for (let i2 = 0; i2 < n2; i2++) {
            const x = b.L + i2 * w - W.cx, ok = i2 === b.safe;
            for (let j = 0; j < w - 8; j += 8) rect(x + 4 + j, y - 3, 5, 3, ok ? hex("#7cf0e0") : RED, EMA(ok ? 0.95 : 0.35 + 0.5 * Math.abs(Math.sin(W.t * 8))));
            if (ok) {
              light2(b.L + i2 * w + w / 2, b.fY - 30, w * 0.8, [1, 0.8, 0.3], 0.9);
              for (let q = 0; q < 5; q++) rect(x + w / 2 - q, y - 120 + q * 2 + Math.sin(W.t * 5) * 3, q * 2 + 1, 2, GOLD, EM);
            }
          }
          if (b.k) text(["", "\uD558\uB098!", "\uB458!", "\uC14B! \uB099\uCC30!"][b.k], VW / 2, 70, b.k === 3 ? K2.ver : K2.pap, "x", 1, K2.ink);
        } });
      }
      const T5 = 0.72 / this.spd, i = Math.floor(this.s / T5);
      if (i > this.k && this.k < 3) {
        this.k = i;
        sfx("gavel", 0.9, 0.8 + this.k * 0.15);
        shake(0.2);
        if (this.k === 1 && this.ph > 1 && Math.random() < 0.5) this.safe = (this.safe + 1 + Math.floor(rnd(2))) % 4;
        this.anim("sig" + Math.min(4, this.k + 1), 0.4);
        if (this.k === 3) {
          this.anim("gavel", 0.5);
          sfx("slam", 1);
          sfx("boom", 0.7);
          shake(1, 0, 2);
          W.flash = 0.3;
          for (let j = 0; j < 4; j++) if (j !== this.safe) {
            for (let q = 0; q < 3; q++) pillar(this.L + j * w + w * (q + 0.5) / 3, this.fY, 0.02, { w: 16, h: 180, dmg: 20, c: ["#ffcf6a", "#ffffff", "#ff8c3c"] });
          }
        }
      }
      if (this.s > T5 * 3 + 1.3) this.end(0.5);
    },
    p_shoes(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("spit", 0.6);
        this.n = 0;
        this.sd = pick([-1, 1]);
      }
      if (this.n < (this.ph > 1 ? 9 : 6) && this.s > 0.5 + this.n * 0.34) {
        const lo = this.n % 3 !== 1;
        this.n++;
        this.sd *= this.ph > 1 ? -1 : 1;
        const x = this.sd > 0 ? this.L - 6 : this.R + 6;
        shot({ x, y: this.fY - (lo ? 16 : 64), vx: this.sd * (210 + this.n * 8), vy: -40, g: 130, r: 9, a: "gim", n: "crate", s: 0.34, spin: 7, dmg: 11, life: 4, ghost: 1, up(q) {
          const g2 = ground(q.x, q.y - 20, 60);
          if (g2 !== null && q.y > g2 - 8 && q.vy > 0) {
            q.vy = -150 - (lo ? 0 : 70);
            sfx("land", 0.25);
          }
        } });
        sfx("swing1", 0.4, 0.8);
      }
      if (this.s > 0.9 + this.n * 0.34 + 1.2) this.end(0.4);
    }
  });
  B3.prototype.X = [["steam", 2.6, 0.9], ["cargo", 3, 0.75]];
  Object.assign(B3.prototype, {
    p_steam(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.n = 0;
        sfx("horn", 0.6, 1.3);
      }
      if (this.n < (this.ph > 1 ? 4 : 3) && this.s > 0.3 + this.n * 0.95) {
        const o = this.n++ & 1, w = (this.R - this.L) / 8;
        for (let i = 0; i < 8; i++) if ((i & 1) === o) pillar(this.L + w * (i + 0.5), this.fY, 0.62, { w: 18, h: 150, c: ["#f4f4f0", "#c8d0d8", "#ffffff"], sfx: "splash" });
      }
      if (this.s > 0.4 + (this.ph > 1 ? 4 : 3) * 0.95 + 0.9) {
        this.go("idle");
        this.cd = 0.6;
      }
    },
    p_cargo(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.n = 0;
        sfx("train", 0.7);
      }
      if (this.n < (this.ph > 1 ? 8 : 5) && this.s > 0.4 + this.n * 0.4) {
        this.n++;
        const x = clamp(p.x + rnd(-90, 90), this.L + 20, this.R - 20);
        drop(x, 0.62, { w: 30, fire: (X6, Y6) => shot({ x: X6, y: W.cam.y - 30, vy: 360, g: 500, r: 14, a: "gim", n: "crate", s: 0.62, spin: 2, dmg: 15, parry: 0, end: (q) => {
          sfx("boom", 0.4, 1.2);
          shake(0.3, 0, 1);
          for (let i = 0; i < 10; i++) part(q.x, q.y, rnd(-150, 150), -rnd(40, 220), 0.7, hex(pick(["#a87c54", "#6c4c34", "#dcb888"])), 0, 500, 3);
          wave(q.x, Y6, 1, { v: 190, life: 0.45, h: 16 });
          wave(q.x, Y6, -1, { v: 190, life: 0.45, h: 16 });
        } }) });
      }
      if (this.s > 0.6 + this.n * 0.4 + 1.4 && this.n >= (this.ph > 1 ? 8 : 5)) {
        this.go("idle");
        this.cd = 0.5;
      }
    }
  });
  B4.prototype.X = [["taew", 3, 0.95], ["breath", 2.8, 0.8]];
  Object.assign(B4.prototype, {
    p_taew(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.anim("tell2", 0.5);
        this.tH = 0.56;
        this.face = sgn(p.x - this.x);
        this.vx = 0;
      }
      if (this.q === 1) {
        beep(this, this.x - this.face * 16, this.y - 60);
        if (this.s > 0.5 / this.spd) {
          this.q = 2;
          this.anim("throw", 0.4);
          sfx("swingh", 0.8);
          const b = this, n2 = this.ph > 1 ? 2 : 1;
          for (let i = 0; i < n2; i++) W.cb.later(i * 0.32, () => shot({ x: b.x + b.face * 20, y: b.y - 34, vx: b.face * 430, vy: i ? -60 : 0, r: 13, a: "misc", n: "taewak", spin: 9 * b.face, dmg: 15, life: 2.4, src: b, ghost: 1, pierce: 1, up(q, dt2) {
            q.vx -= b.face * 640 * dt2;
            q.vy = damp(q.vy, (b.y - 34 - q.y) * 2.2, 3, dt2);
            if (q.t > 0.9 && Math.abs(q.x - b.x) < 18) q.dead = 1;
            W.fx.length < 90 && part(q.x, q.y, 0, 0, 0.3, hex("#a8ecd8"), 4);
          } }));
        }
      } else if (this.s > 2.1 / this.spd) this.end(0.3);
    },
    p_breath(dt, p) {
      const T5 = 1.7;
      this.vx = 0;
      if (!this.q) {
        this.q = 1;
        this.anim("guard", 0.8, 1);
        sfx("breath", 1);
        this.shutB = 1;
      }
      if (this.q === 1) {
        const a = Math.atan2(this.y - 30 - (p.y - 20), this.x - p.x), k = Math.min(1, this.s);
        if (p.st !== "dash") p.vx += Math.cos(a) * 640 * k * dt;
        for (let i = 0; i < 3; i++) {
          const q = rnd(TAU), r3 = rnd(90, 190);
          part(this.x + Math.cos(q) * r3, this.y - 34 + Math.sin(q) * r3, -Math.cos(q) * r3 * 1.6, -Math.sin(q) * r3 * 1.6, 0.5, hex(pick(["#d8fff4", "#7cd0c0"])), 3);
        }
        light2(this.x, this.y - 34, 140, [0.6, 1, 1], k * 1.6);
        if (this.s > T5 - 0.34 && this.tH === null) this.tH = 0.34;
        beep(this, this.x, this.y - 70);
        if (this.s > T5) {
          this.q = 2;
          this.s = 0;
          this.anim("spin", 0.4);
          sfx("perfect", 1, 0.7);
          sfx("slam", 0.8);
          shake(0.9);
          shock(this.x - W.cx, this.y - 34 - W.cy, 1);
          this.r = 20;
        }
      } else if (this.q === 2) {
        this.r += 430 * dt;
        const d = dist(p.x, p.y - 22, this.x, this.y - 34);
        if (!this.b && Math.abs(d - this.r) < 16) {
          if (this.atk({ x: p.x - 6, y: p.y - 30, w: 12, h: 20 }, 19)) this.b = 1;
          else if (this.par0) this.b = 1;
        }
        if (this.r > 280) {
          this.q = 3;
          this.s = 0;
          this.anim("kneel", 1, 1);
        }
      } else if (this.s > 1.5) this.end(0.3);
    }
  });
  var d4 = B4.prototype.draw;
  B4.prototype.draw = function() {
    d4.call(this);
    if (this.st === "breath" && this.q === 2) for (let i = 0; i < 64; i++) {
      const a = i / 64 * TAU;
      rect(this.x + Math.cos(a) * this.r - W.cx - 2, this.y - 34 + Math.sin(a) * this.r - W.cy - 2, 5, 5, hex(i % 3 ? "#a8ecd8" : "#ffffff"), EMA(1 - this.r / 320));
    }
  };
  B5.prototype.X = [["lures", 3, 0.92], ["tide", 2.8, 0.72]];
  Object.assign(B5.prototype, {
    p_lures(dt, p) {
      this.home(this.h1, dt);
      this.home(this.h2, dt);
      if (!this.q) {
        this.q = 1;
        this.n = 0;
        sfx("horn", 0.4, 0.5);
      }
      const N4 = this.ph > 1 ? 6 : 4;
      if (this.n < N4 && this.s > 0.5 + this.n * 0.55) {
        const x = clamp(p.x + (this.n % 2 ? 1 : -1) * rnd(20, 90), this.L + 20, this.R - 20), y = this.fY;
        this.n++;
        sfx("reel", 0.5, 0.7);
        ent({ x, y: W.cam.y - 60, tz() {
          if (this.s > 0.6 && this.s < 1.5) W.mk(x - 46, y - 70, 92, 70, (this.s - 0.6) / 0.9, 1, { lit: 0 });
        }, step(dt2) {
          this.s += dt2;
          const ty = y;
          if (this.s < 0.7) this.y = lerp(W.cam.y - 60, ty, Math.min(1, (this.s / 0.7) ** 2));
          else if (this.s < 1.5) {
            this.y = ty;
            if (!(this.s > 1.2) && Math.floor(this.s * 10) !== this.z) {
              this.z = Math.floor(this.s * 10);
              sfx("ui", 0.3, 1.5);
            }
          } else {
            this.gone = 1;
            fx("boom", x, y - 22, { d: 0.4, s: 1.4, l: [1, 0.4, 0.3], lr: 170 });
            sfx("boom", 0.7);
            shake(0.5);
            foe({ x: x - 46, y: y - 70, w: 92, h: 72 }, { dmg: 16, x, parry: 0 });
          }
        }, draw() {
          const X6 = x - W.cx, Y6 = this.y - W.cy;
          line(X6, -4, X6, Y6 - 42, hex("#ff8a78"), EM);
          spr("hero", "idle_k", 0, X6, Y6, p.x < x ? 1 : 0, hex("#b4c4dc"), this.s > 1.1 && Math.floor(this.s * 20) & 1 ? rgb(1, 0.2, 0.2, 1) : M0);
        } });
      }
      if (this.s > 0.7 + N4 * 0.55 + 1.2) {
        this.go("idle");
        this.cd = 0.5;
      }
    },
    p_tide(dt, p) {
      this.home(this.h1, dt);
      this.home(this.h2, dt);
      if (!this.q) {
        this.q = 1;
        this.n = 0;
        sfx("breath", 1, 0.6);
        W.zone0 = W.zone;
      }
      if (this.s < 3.6) {
        if (this.s > 0.5) {
          if (p.st !== "swing") p.vy -= 1500 * dt * Math.min(1, this.s - 0.5) * 0.62;
          p.vy = Math.max(p.vy, -170);
        }
        if (Math.random() < 0.9) part(W.cam.x + rnd(VW), this.fY, rnd(-8, 8), -rnd(120, 260), 1, hex(pick(["#ffd8c0", "#d8fff4"])), 0, -40, 2);
        if (this.n < 4 && this.s > 0.9 + this.n * 0.62) {
          const y = this.fY - 40 - [0, 70, 34, 104][this.n % 4], d = this.n & 1 ? -1 : 1;
          this.n++;
          sfx("swingh", 0.6, 1.2);
          ent({ x: 0, y, tz() {
            if (this.s < 0.55) W.mk(W.cx - 20, y - 13, VW + 40, 26, this.s / 0.55, 1, { f: d, lit: 0 });
          }, step(dt2) {
            this.s += dt2;
            if (this.s > 0.55) {
              this.x = (d > 0 ? W.cam.x - 40 : W.cam.x + VW + 40) + d * (this.s - 0.55) * 560;
              if (!this.b && foe({ x: this.x - 20, y: y - 12, w: 40, h: 24 }, { dmg: 15, x: this.x - d * 20, kb: 200 })) this.b = 1;
              if (this.s > 2.2) this.gone = 1;
            }
          }, draw() {
            const Y6 = y - W.cy;
            if (this.s < 0.55) {
              for (let i = 0; i < VW; i += 14) rect(i + this.s * 90 % 14 * d, Y6, 7, 2, RED, EMA(0.7 * this.s / 0.55));
            } else {
              const X6 = this.x - W.cx;
              line(X6 - d * 300, Y6 - 3, X6, Y6 - 3, hex("#e8e0d0"), EM);
              for (let i = 0; i < 26; i++) {
                const a = i / 26 * Math.PI * 1.4;
                rect(X6 + d * Math.sin(a) * 13 - 2, Y6 + 8 - Math.cos(a) * 13, 4, 4, hex(i % 4 ? "#9ca8b8" : "#ffffff"));
              }
              light2(this.x, y, 60, [1, 0.7, 0.6], 0.8);
            }
          } });
        }
      } else if (this.s > 4.2) {
        this.go("idle");
        this.cd = 0.6;
      }
    }
  });
  var [Bro2, M22, M32, M42, M52] = MIDS;
  Bro2.prototype.X = [["toss", 3, 0.9]];
  Bro2.prototype.p_toss = function(dt, p) {
    if (!this.q) {
      this.q = 1;
      this.anim("tell", 0.6);
      this.tH = 0.7;
      this.face = sgn(p.x - this.x);
      this.vx = 0;
      sfx("growl", 0.6);
    }
    if (this.q === 1) {
      beep(this, this.x + this.face * 20, this.y - 60);
      if (this.s > 0.62) {
        this.q = 2;
        this.anim("leap", 0.5);
        sfx("fling", 0.9, 0.7);
        for (let i = 0; i < 3; i++) shot({ x: this.x + this.face * 24, y: this.y - 46, vx: this.face * (170 + i * 90), vy: -250 + i * 20, g: 560, r: 13, a: "mob", n: "goby_leap", s: 1.15, spin: 8, dmg: 12, end: (q) => {
          sfx("land", 0.5);
          shake(0.2, 0, 1);
          fx("dust", q.x, q.y, { d: 0.4, s: 1.4 });
        } });
      }
    } else if (this.s > 1.5) this.end(0.4);
  };
  M22.prototype.X = [["frost", 3, 0.95]];
  M22.prototype.p_frost = function(dt, p) {
    if (!this.q) {
      this.q = 1;
      this.anim("tellw", 0.7);
      this.face = sgn(p.x - this.x);
      sfx("breath", 0.8);
      this.vx = 0;
      this.n = 0;
    }
    if (this.s > 0.7 && this.n < 7 && this.s > 0.7 + this.n * 0.11) {
      if (!this.n) this.anim("stomp", 0.6);
      this.n++;
      const x = this.x + this.face * (26 + this.n * 34);
      if (x > this.L && x < this.R) pillar(x, this.y, 0.24, { w: 12, h: 66, dmg: 13, c: ["#a4dce4", "#ffffff", "#5ca0b8"], sfx: "snap" });
    }
    if (this.s > 2.3) this.end(0.4);
  };
  M32.prototype.X = [["kite", 3, 0.9]];
  M32.prototype.p_kite = function(dt, p) {
    if (!this.q) {
      this.q = 1;
      this.n = 0;
      this.anim("tell", 0.7);
      sfx("gull", 0.7, 0.7);
    }
    this.vx = damp(this.vx || 0, 0, 4, dt);
    if (this.n < 4 && this.s > 0.6 + this.n * 0.5) {
      const x = clamp(p.x + p.vx * 0.35 + [0, -60, 60, 0][this.n], this.L + 12, this.R - 12);
      this.n++;
      pillar(x, this.fY, 0.55, { w: 9, h: 230, dmg: 12, c: ["#ff8a78", "#ffffff", "#ffcf6a"], sfx: "reel" });
    }
    if (this.s > 3.2) this.end(0.4);
  };
  M42.prototype.X = [["echo", 3, 0.8]];
  M42.prototype.p_echo = function(dt, p) {
    if (!this.q) {
      this.q = 1;
      this.n = 0;
      this.vx = 0;
      sfx("perfect", 0.7, 0.6);
      this.or = Math.floor(rnd(3));
    }
    const T5 = 0.62;
    if (this.n < 3 && this.s > 0.5 + this.n * T5) {
      const real = this.n === this.or, d = this.n & 1 ? -1 : 1, x0 = clamp(p.x - d * 130, this.L + 14, this.R - 14);
      this.n++;
      const b = this;
      if (real) {
        this.x = x0;
        this.face = d;
        this.anim("a3k", 0.6);
      }
      ent({ x: x0, y: this.y, yy: this.y, tz() {
        if (this.s < 0.42) W.mk(d > 0 ? x0 : x0 - 230, this.yy - 46, 230, 44, this.s / 0.42, 0, { f: d, lit: 0 });
      }, step(dt2) {
        this.s += dt2;
        if (this.s > 0.42) {
          this.x += d * 760 * dt2;
          if (!this.b && foe({ x: this.x - 20, y: this.y - 46, w: 40, h: 46 }, { dmg: real ? 16 : 11, x: this.x - d * 20, src: real ? b : null, parry: real ? 1 : 1, kb: 180 })) this.b = 1;
          if (real) b.x = clamp(this.x, b.L + 14, b.R - 14);
          if (this.s > 0.72) this.gone = 1;
        }
      }, draw() {
        if (this.s > 0.24 && !this.gl) {
          this.gl = 1;
          fx("hit", this.x + d * 10, this.y - 44, { d: 0.22, c: real ? GOLD : hex("#8cb8ff"), m: EM });
          sfx("glint", 0.5, real ? 1 : 1.4);
        }
        if (!real) spr("hero", "a3k", Math.min(nf("hero", "a3k") - 1, Math.floor(this.s / 0.72 * nf("hero", "a3k"))), this.x - W.cx, this.y - W.cy, d < 0 ? 1 : 0, hex("#7c9cc8"), rgb(0, 0, 0.2, 0.7));
      } });
    }
    if (this.s > 0.5 + 3 * T5 + 0.7) this.end(0.4);
  };
  M52.prototype.X = [["reach", 3, 0.9]];
  M52.prototype.p_reach = function(dt, p) {
    if (!this.q) {
      this.q = 1;
      this.n = 0;
      this.vx = 0;
      this.anim("tell", 0.7);
      sfx("growl", 0.7, 0.8);
    }
    if (this.n < 5 && this.s > 0.5 + this.n * 0.36) {
      const d = this.n & 1 ? -1 : 1, y = this.y - [16, 58, 16, 92, 30][this.n];
      this.n++;
      ent({ x: 0, y, tz() {
        if (this.s < 0.5) W.mk(d > 0 ? this.L_ : this.R_ - 190, y - 11, 190, 22, this.s / 0.5, 1, { f: d, lit: 0 });
      }, step(dt2) {
        this.s += dt2;
        const u = this.s - 0.5;
        this.x = (d > 0 ? this.L_ : this.R_) + d * (u < 0 ? 0 : u < 0.22 ? u / 0.22 : u < 0.5 ? 1 : Math.max(0, 1 - (u - 0.5) / 0.2)) * 190;
        if (u > 0 && u < 0.5 && !this.b && foe({ x: d > 0 ? this.L_ : this.x, y: y - 9, w: Math.abs(this.x - (d > 0 ? this.L_ : this.R_)), h: 18 }, { dmg: 12, x: this.x - d * 30, kb: 160 })) this.b = 1;
        if (u > 0.7) this.gone = 1;
      }, L_: this.L - 10, R_: this.R + 10, draw() {
        const x0 = (d > 0 ? this.L_ : this.R_) - W.cx, Y6 = y - W.cy;
        if (this.s < 0.5) {
          for (let i = 0; i < 190; i += 12) rect(x0 + d * i, Y6, 6, 2, RED, EMA(this.s * 1.6));
          return;
        }
        const X6 = this.x - W.cx;
        for (let i = 0; i < Math.abs(X6 - x0); i += 3) rect(x0 + d * i, Y6 - 4 + Math.sin(i * 0.08 + W.t * 9) * 3, 3, 8, hex(i % 9 ? "#6c4c5c" : "#a87c8c"));
        for (let i = -2; i < 3; i++) line(X6, Y6, X6 + d * 12, Y6 + i * 5, hex("#e8c0b0"), M0, 2);
      } });
    }
    if (this.s > 3) this.end(0.4);
  };
  for (const f2 of ["breakP", "phase", "lose"]) {
    const o = Boss.prototype[f2];
    Boss.prototype[f2] = function(...a) {
      W.dim = 0;
      this.arm = 0;
      return o.apply(this, a);
    };
  }

  // web/src/boss4.js
  var TF = 0.8;
  var RED2 = hex("#ff5040");
  var GOLD2 = hex("#ffd84c");
  var WH8 = hex("#ffffff");
  var ent2 = (o) => W.ents.push({ t: "haz", s: 0, x: 0, y: 0, ...o });
  var add = (B, ...l) => {
    B.prototype.X = [...B.prototype.X || [], ...l];
  };
  var ch = Boss.prototype.choose;
  Boss.prototype.choose = function(l) {
    const f2 = this.hp / this.hpM, s = this.sn ?? (this.sn = /* @__PURE__ */ new Set());
    const o = [...l, ...(this.X || []).filter(([, , h3]) => f2 < h3).map(([n3, w]) => [n3, w])].map(([n3, w]) => [n3, s.has(n3) ? w : w * 2.4]);
    const X6 = this.X;
    this.X = [];
    const n2 = ch.call(this, o);
    if (X6 === Object.getPrototypeOf(this).X) delete this.X;
    else this.X = X6;
    s.add(n2);
    return n2;
  };
  var curtain = (x, y, d, o) => ent2({ x, y, tz() {
    const T5 = o.t || 0.5, h3 = o.h || 200;
    if (this.s < T5) {
      const X6 = clamp(x, W.cx, W.cx + VW);
      W.mk(d > 0 ? X6 : X6 - 54, y - h3, 54, h3, this.s / T5, 1, { f: d, lit: 0 });
    }
  }, step(dt) {
    this.s += dt;
    const u = this.s - (o.t || 0.5);
    if (u < 0) return;
    if (!this.o) {
      this.o = 1;
      sfx(o.sfx || "dash", 0.6, 0.7);
    }
    this.x += d * o.v * dt;
    const w = o.w || 9;
    if (!this.b && foe({ x: this.x - w, y: y - (o.h || 200), w: w * 2, h: o.h || 200 }, { dmg: o.dmg || 13, x: this.x - d * 20, parry: 0, kb: 170 })) this.b = 1;
    if (d > 0 ? this.x > o.to : this.x < o.to) {
      this.gone = 1;
      if (o.end) o.end(this.x);
    }
    if (Math.random() < 0.6) part(this.x - d * 6, y - rnd(o.h || 200), -d * rnd(30, 90), rnd(-20, 20), 0.4, hex(pick(o.c)), 4);
  }, draw() {
    const u = this.s - (o.t || 0.5), h3 = o.h || 200, X6 = this.x - W.cx, Y6 = y - W.cy;
    if (u < 0) {
      const k = this.s / (o.t || 0.5), E = X6 < 6 ? 6 : X6 > VW - 6 ? VW - 6 : X6;
      for (let i = 0; i < h3; i += 14) rect(E - 1, Y6 - i - 8, 3, 8, RED2, EMA(0.3 + 0.7 * k * (Math.floor(this.s * 16) & 1)));
      for (let i = 0; i < 4; i++) rect(E + d * (8 + i * 7), Y6 - 60 - (3 - i), 2, (3 - i) * 2 + 1, RED2, EMA(k));
      return;
    }
    if (o.look === "coin") {
      for (let i = 6; i < h3; i += 13) {
        const q = Math.abs(Math.sin(W.t * 9 + i)), w = 1 + q * 5;
        rect(X6 - w, Y6 - i - 5, w * 2, 10, hex("#b8702c"));
        rect(X6 - w + 1, Y6 - i - 4, Math.max(1, w * 2 - 2), 8, GOLD2, EM);
        if (q > 0.7) rect(X6 - w + 2, Y6 - i - 3, 2, 3, WH8, EM);
      }
    } else if (o.look === "net") {
      for (let i = 0; i < h3; i += 12) {
        const s = Math.sin(i * 0.08 + W.t * 5) * 3;
        line(X6 - 8 + s, Y6 - i, X6 + 8 + s, Y6 - i - 12, hex("#e4cda0"), M0, 2);
        line(X6 + 8 + s, Y6 - i, X6 - 8 + s, Y6 - i - 12, hex("#a88c60"), M0, 2);
        rect(X6 + s - 1, Y6 - i - 7, 3, 3, hex("#fff0cc"), EM);
      }
      for (let i = 0; i < 3; i++) rect(X6 - 10 + i * 8, Y6 - h3 - 5, 6, 5, hex("#d8643c"));
    } else for (let i = 0; i < h3; i += 4) {
      const k = i / h3, w = 7 + k * 20, s = Math.sin(i * 0.09 - W.t * 14) * w * 0.4;
      for (let j = 0; j < 3; j++) {
        const a = Math.sin(i * 0.35 - W.t * 22 + j * 2.1);
        rect(X6 + s + a * w - 3, Y6 - i - 4, 6, 3, hex(o.c[j % o.c.length]), AL(0.5 + 0.4 * Math.abs(a)));
      }
    }
    light2(this.x, y - 70, 110, o.l || [1, 0.8, 0.4], 0.9);
  } });
  var ring = (x, y, v, ga, gw, o = {}) => ent2({ x, y, r: 14, step(dt) {
    this.s += dt;
    this.r += v * dt;
    const p = W.P, dx = p.x - x, dy = p.y - 22 - y, d = Math.hypot(dx, dy), a = Math.abs((Math.atan2(dy, dx) - ga + Math.PI * 3) % TAU - Math.PI);
    if (!this.b && Math.abs(d - this.r) < 9 && a > gw && foe({ x: p.x - 5, y: p.y - 32, w: 10, h: 20 }, { dmg: o.dmg || 14, x, parry: 0, kb: 160 })) this.b = 1;
    if (this.r > 380) this.gone = 1;
  }, draw() {
    const n2 = Math.min(230, Math.round(this.r * 1.5));
    for (let i = 0; i < n2; i++) {
      const a = i / n2 * TAU, q = Math.abs((a - ga + Math.PI * 5) % TAU - Math.PI);
      if (q < gw) continue;
      const e = q < gw + 0.12;
      rect(x + Math.cos(a) * this.r - W.cx - 2, y + Math.sin(a) * this.r - W.cy - 2, e ? 8 : i % 2 ? 5 : 4, e ? 8 : i % 2 ? 5 : 4, e ? GOLD2 : hex(i % 3 ? "#c8ffe8" : "#ffffff"), EMA(Math.min(1, (380 - this.r) / 90)));
    }
  } });
  var col = (x, y, t, w, h3, dmg, c) => ent2({ x, y, tz() {
    if (this.s < t) W.mk(x - w, y - h3, w * 2, h3, this.s / t, 1, { up: 1, lit: 0 });
  }, step(dt) {
    this.s += dt;
    const u = this.s - t;
    if (u > 0) {
      if (!this.o) {
        this.o = 1;
        sfx("slam", 0.45, 1.25);
        shake(0.25, 0, 1);
        for (let i = 0; i < 4; i++) fx("dust", x + rnd(-w, w), y - 3, { d: 0.35 });
      }
      if (u < 0.2 && !this.b && foe({ x: x - w, y: y - h3, w: w * 2, h: h3 }, { dmg, x, parry: 0 })) this.b = 1;
      if (u > 0.3) this.gone = 1;
    }
  }, draw() {
    const u = this.s - t, X6 = x - W.cx, Y6 = y - W.cy;
    if (u < 0) {
      const k = this.s / t;
      for (let i = 0; i < 3; i++) rect(X6 - w + i, Y6 - 3 + i, w * 2 - i * 2, 1, Math.floor(this.s * 18) & 1 ? RED2 : hex("#ffd0a0"), EMA(0.4 + 0.6 * k));
    } else {
      const q = 1 - u / 0.3;
      for (let i = 0; i < w * 2; i += 4) rect(X6 - w + i, Y6 - h3 * q * (0.6 + 0.4 * Math.abs(Math.sin(i + x))), 4, h3 * q, hex(c[i / 4 % c.length | 0]), AL(0.8 * q));
      light2(x, y - 30, 90, [1, 0.95, 0.8], q);
    }
  } });
  add(B1, ["flash", 3, 0.93], ["tower", 3, 0.8]);
  Object.assign(B1.prototype, {
    p_flash(dt, p) {
      const N4 = this.ph > 1 ? 4 : 3, T0 = 1.35, bt4 = (i) => T0 + i * (this.ph > 1 ? 0.82 : 0.95) + (i > 1 && this.ph > 1 ? 0.3 : 0);
      if (!this.q) {
        this.q = 1;
        this.n = 0;
        this.vx = 0;
        this.anim("roar", 0.9);
        W.cb.toast("\uBC88\uCA4D\uC77C \uB54C \uB4F1\uC744 \uB3CC\uB9AC\uAC70\uB098 \uB300\uC2DC\uD558\uB77C", 1.9);
        sfx("charge", 0.7, 0.8);
        const b = this;
        ent2({ step() {
          if (b.st !== "flash" || b.dying) this.gone = 1;
        }, draw() {
          const q = W.P, k = b.fk || 0;
          if (k <= 0.05) return;
          const f2 = sgn(b.x - q.x), bad = q.face === f2, X6 = q.x - W.cx, Y6 = q.y - W.cy - 60, c = bad ? RED2 : hex("#7cf4d8");
          rect(X6 - 7, Y6 - 1, 14, 3, hex("#0c0a16"));
          rect(X6 - 6, Y6, 12 * k, 1, c, EM);
          for (let i = 0; i < 4; i++) rect(X6 + (bad ? f2 : -f2) * (9 + i), Y6 - 3 + i, 1, 7 - i * 2, c, EM);
        } });
      }
      const [lx, ly] = this.lamp(), nx = bt4(this.n), u = this.s - (nx - 0.6);
      this.fk = this.n < N4 ? clamp(u / 0.6, 0, 1) : 0;
      if (this.n < N4 && u > 0) {
        light2(lx, ly, 120 + u * 190, [1, 0.95, 0.75], 0.6 + u * 3, 40);
        for (let i = 0; i < 2; i++) {
          const a = rnd(TAU), r3 = rnd(30, 80);
          part(lx + Math.cos(a) * r3, ly + Math.sin(a) * r3, -Math.cos(a) * r3 * 4, -Math.sin(a) * r3 * 4, 0.24, hex("#fff4c8"), 4);
        }
        if (u > 0.32 && this.gn !== this.n) {
          this.gn = this.n;
          fx("hit", lx, ly, { d: 0.26, s: 1.8, c: GOLD2, m: rgb(1, 1, 0, 1), l: [1, 0.9, 0.5], lr: 150 });
          sfx("glint", 0.8, 0.8);
        }
      }
      if (this.n < N4 && this.s > nx) {
        this.n++;
        W.flash = 0.42;
        sfx("beam", 0.7, 1.5);
        sfx("boom", 0.35, 1.5);
        shake(0.4);
        shock(lx - W.cx, ly - W.cy, 0.5);
        if (p.face === sgn(this.x - p.x) || p.dOk > 0) this.atk({ x: p.x - 7, y: p.y - 38, w: 14, h: 36 }, 15, { parry: 0, kb: 200 });
      }
      if (this.n >= N4 && this.s > bt4(N4 - 1) + 0.8) {
        this.gn = -1;
        this.fk = 0;
        this.end(0.4);
      }
    },
    p_tower(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.n = this.ph > 1 ? 4 : 3;
        this.anim("tellB", 0.5);
        sfx("growl", 0.7);
        this.vx = 0;
      }
      if (this.q === 1) {
        if (this.s > 0.5) {
          this.q = 2;
          this.s = 0;
          this.shut = 1;
          sfx("jump", 1, 0.5);
          shake(0.5, 0, -1);
          for (let i = 0; i < 8; i++) fx("dust", this.x + rnd(-50, 50), this.fY - 4, { d: 0.4, s: 1.4 });
        }
      } else if (this.q === 2) {
        this.y = this.fY - Math.min(420, this.s * 1500);
        if (this.s > 0.32) {
          this.q = 3;
          this.s = 0;
          this.b = 0;
          this.tx = p.x;
          this.H_ = (this.n % 2 ? 0.9 : 0.78) / Math.min(1.1, this.spd);
          const b = this, T5 = this.H_ + 0.2;
          ent2({ step(dt2) {
            this.s += dt2;
            if (this.s > T5 || b.dying) this.gone = 1;
          }, draw() {
            const k = this.s / T5, w = lerp(96, 58, k), X6 = b.x - W.cx, Y6 = b.fY - W.cy;
            for (let i = 0; i < 5; i++) rect(X6 - w + i * 3, Y6 - 3 + i, w * 2 - i * 6, 1, Math.floor(this.s * 18) & 1 ? RED2 : hex("#ffd0a0"), EMA(0.3 + 0.7 * k));
          } });
        }
      } else if (this.q === 3) {
        if (this.s < this.H_ - 0.22) this.x = damp(this.x, clamp(p.x + p.vx * 0.08, this.L + 50, this.R - 50), 7, dt);
        if (this.s >= this.H_) {
          const u = Math.min(1, (this.s - this.H_) / TF);
          this.y = this.fY - 240 * (1 - u ** 1.6);
          if (Math.random() < 0.7) part(this.x + rnd(-40, 40), this.y - rnd(60, 150), rnd(-6, 6), -rnd(60, 140), 0.3, hex("#ffe8c8"), 4);
        }
        if (this.y >= this.fY) {
          this.y = this.fY;
          this.q = 4;
          this.s = 0;
          this.shut = 0;
          this.anim("slamB", 0.62);
          sfx("slam", 1);
          shake(1, 0, 1.4);
          shock(this.x - W.cx, this.fY - W.cy, 0.7);
          for (let i = 0; i < 9; i++) fx("dust", this.x + rnd(-80, 80), this.fY - 4, { d: 0.5, s: 1.4, vy: -30 });
          this.atk({ x: this.x - 62, y: this.fY - 90, w: 124, h: 90 }, 19, { parry: 0 });
          if (--this.n <= 0) {
            wave(this.x + 50, this.fY, 1, { v: 280 });
            wave(this.x - 50, this.fY, -1, { v: 280 });
            this.addPs(14);
          }
        }
      } else if (this.n > 0) {
        if (this.s > 0.34) {
          this.q = 1;
          this.s = 0.3;
          this.anim("tellB", 0.3);
        }
      } else if (this.s > 1.3) this.end(0.3);
    }
  });
  add(B2, ["coins", 3, 0.92], ["cups", 2.6, 0.78]);
  Object.assign(B2.prototype, {
    p_coins(dt, p) {
      const N4 = this.ph > 1 ? 5 : 3;
      if (!this.q) {
        this.q = 1;
        this.n = 0;
        this.sd = pick([-1, 1]);
        this.anim("laugh", 0.6, 1);
        sfx("coin", 0.9, 0.7);
        W.cb.toast("\uB3D9\uC804 \uC7A5\uB9C9\uC740 \uB300\uC2DC\uB85C \uAFF0\uB6AB\uC5B4\uB77C", 1.6);
      }
      if (this.n < N4 && this.s > 0.35 + this.n * (this.ph > 1 ? 0.74 : 0.9)) {
        const d = this.n % 2 ? -this.sd : this.sd;
        this.n++;
        this.anim("sig" + Math.min(4, this.n), 0.4);
        curtain(d > 0 ? this.L - 14 : this.R + 14, this.fY, d, { t: 0.5, v: (300 + this.n * 16) * this.spd, to: d > 0 ? this.R + 20 : this.L - 20, look: "coin", c: ["#ffcf6a", "#fff0b0"], dmg: 14, sfx: "coin" });
      }
      if (this.s > 0.5 + N4 * 0.9 + 1.3) this.end(0.4);
    },
    p_cups(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.ok = 0;
        this.anim("laugh", 0.6, 1);
        sfx("bell", 0.7);
        W.cb.toast("\uBC18\uC9DD\uC778 \uC0C1\uC790\uB97C \uCC3E\uC544 \uBCA0\uB77C", 1.8);
        const b = this, n2 = 3, real = Math.floor(rnd(n2)), sl = (i) => lerp(b.L + 70, b.R - 70, i / (n2 - 1)), sw = [];
        const cs = this.cs = [];
        for (let i = 0; i < n2; i++) {
          const c = { t: "haz", s: 0, i, x: sl(i), y: b.fY - 10, real: i === real, z: 0, box() {
            return { x: this.x - 20, y: this.y - 40, w: 40, h: 42 };
          }, hit(q) {
            if (this.done || b.st !== "cups" || b.s < b.go_) return;
            b.pickC_(this);
          }, step(dt2) {
            this.s += dt2;
            this.x = damp(this.x, sl(this.i), b.ph > 1 ? 11 : 9, dt2);
            this.z = damp(this.z, 0, 7, dt2);
            if (b.st !== "cups" || b.dying) this.gone = 1;
          }, draw() {
            const k = Math.min(1, this.s * 3), X6 = this.x - W.cx, Y6 = this.y - W.cy - (1 - k) * 90 - this.z + (b.s > b.go_ ? Math.sin(W.t * 9 + this.i) * 1.5 : 0);
            line(X6, -4, X6, Y6 - 30, hex("#6c4c34"), M0, 2);
            spr("gim", "crate", 0, X6, Y6);
            const sh2 = this.real && b.s < 1.1;
            if (sh2) {
              light2(this.x, this.y - 20, 110, [1, 0.85, 0.4], 1.3);
              for (let i2 = 0; i2 < 6; i2++) {
                const a = W.t * 4 + i2;
                rect(X6 + Math.cos(a) * 26 - 1, Y6 - 20 + Math.sin(a) * 22 - 1, 3, 3, GOLD2, EM);
              }
            }
            text("?", X6, Y6 - 28, sh2 ? GOLD2 : hex("#ffe9a8"), "x", 1, hex("#1a0c1c"));
          } };
          cs.push(c);
          W.ents.push(c);
        }
        this.k = 0;
        this.K = this.ph > 1 ? 6 : 4;
        this.dT = this.ph > 1 ? 0.34 : 0.44;
        this.go_ = 1.2 + this.K * this.dT + 0.15;
      }
      if (this.k < this.K && this.s > 1.2 + this.k * this.dT) {
        this.k++;
        const a = Math.floor(rnd(3)), c = (a + 1 + Math.floor(rnd(2))) % 3, A2 = this.cs.find((q) => q.i === a), B_ = this.cs.find((q) => q.i === c);
        A2.i = c;
        B_.i = a;
        A2.z = 34;
        B_.z = -6;
        sfx("swing1", 0.5, 1 + this.k * 0.08);
      }
      if (!this.ok && this.s > this.go_ + 2.6) this.pickC_(null);
      if (this.ok && this.s > this.go_ + (this.ok === 1 ? 0.8 : 1.5)) this.end(this.ok === 1 ? 1.2 : 0.4);
    },
    pickC_(c) {
      this.ok = c && c.real ? 1 : 2;
      this.go_ = this.s;
      for (const q of this.cs) {
        q.done = 1;
        q.gone = 1;
        fx("dust", q.x, q.y - 16, { d: 0.4, s: 1.6 });
        for (let i = 0; i < 8; i++) part(q.x, q.y - 20, rnd(-160, 160), -rnd(40, 240), 0.7, hex(pick(["#a87c54", "#6c4c34", "#dcb888"])), 0, 520, 3);
        if (this.ok === 2 && !q.real) {
          sfx("boom", 0.5);
          shake(0.4);
          const n2 = 7;
          for (let i = 0; i < n2; i++) {
            const a = -Math.PI * i / (n2 - 1);
            shot({ x: q.x, y: q.y - 24, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170 - 30, g: 150, dmg: 11, l: [1, 0.4, 0.3], life: 3 });
          }
        }
      }
      if (this.ok === 1) {
        sfx("win", 0.9);
        W.flash = 0.2;
        W.cb.pop(c.x, c.y - 60, "\uB2F9\uCCA8!");
        burst(c.x, c.y - 20, 30, 320, [GOLD2, WH8], { k: 3, life: 0.7 });
        this.addPs(this.psM * 0.42, 1);
      } else {
        W.cb.pop(this.x, this.y - 140, "\uAF5D!");
        sfx("gavel", 0.8);
      }
    }
  });
  add(B3, ["weave", 3.2, 0.93], ["doors", 3, 0.82]);
  Object.assign(B3.prototype, {
    p_weave(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.n = this.ph > 1 ? 3 : 2;
        this.side = pick([-1, 1]);
      }
      if (this.q === 1) {
        this.q = 2;
        this.s = 0;
        this.y0 = this.fY - 92;
        this.x = this.side > 0 ? this.L - 120 : this.R + 120;
        this.y = this.y0;
        this.k0 = pick([0, Math.PI]);
        this.warn(this.y0 - 60, this.side);
        this.warn(this.y0 + 60, this.side);
        sfx("horn", 0.8, 1.15);
        this.hist = [];
        for (let i = 0; i < 240; i++) this.hist.push([this.x - this.side * i * 3, this.y]);
      } else if (this.q === 2) {
        if (this.s > 0.75 / this.spd) {
          this.q = 3;
          this.s = 0;
          sfx("train", 0.9);
        }
      } else {
        const v = 430 * this.spd, w = 5.2 * this.spd;
        this.mv(this.side * v, Math.cos(this.s * w + this.k0) * 78 * w, dt);
        this.body(15);
        shake(0.12);
        const o = this.seg[9].x;
        if (this.side > 0 ? o > this.R + 70 : o < this.L - 70) {
          if (--this.n > 0) {
            this.side *= -1;
            this.q = 1;
          } else this.end(0.4);
        }
      }
    },
    p_doors(dt, p) {
      if (!this.q) {
        this.q = 1;
        this.side = pick([-1, 1]);
        this.y = this.fY - 196;
        this.x = this.side > 0 ? this.L - 120 : this.R + 120;
        this.warn(this.y, this.side);
        this.hist = [];
        for (let i = 0; i < 240; i++) this.hist.push([this.x - this.side * i * 3, this.y]);
        sfx("bell", 0.8, 1.3);
        W.cb.toast("\uBB38\uC774 \uC5F4\uB9BD\uB2C8\uB2E4", 1.4);
        this.nx = 0.4;
        this.k = 0;
      }
      if (this.q === 1) {
        if (this.s > 0.8) {
          this.q = 2;
          this.s = 0;
          sfx("train", 0.6, 0.8);
        }
      } else {
        this.mv(this.side * (this.s < 2.6 ? 210 : 420), Math.sin(this.s * 3) * 14, dt);
        this.nx -= dt;
        if (this.nx < 0.18 && this.gk !== this.k) {
          this.gk = this.k;
          for (let i = 0; i < 9; i++) if (i % 2 === this.k % 2) {
            const s = this.seg[i];
            if (s.x > this.L && s.x < this.R) fx("hit", s.x, s.y + 18, { d: 0.2, s: 0.9, c: GOLD2, m: rgb(1, 1, 0, 1) });
          }
          sfx("glint", 0.35, 1.2);
        }
        if (this.nx < 0 && this.s < 3.4) {
          this.nx = (this.ph > 1 ? 0.52 : 0.68) / this.spd;
          for (let i = 0; i < 9; i++) if (i % 2 === this.k % 2) {
            const s = this.seg[i];
            if (s.x > this.L - 10 && s.x < this.R + 10) shot({ x: s.x, y: s.y + 18, vx: 0, vy: 150, g: 420, r: 7, n: "orb", s: 1.2, dmg: 12, parry: 1, l: [1, 0.8, 0.4], end: (q) => fx("splash", q.x, q.y, { d: 0.3 }) });
          }
          this.k++;
          sfx("gate", 0.35, 1.5);
        }
        const o = this.seg[9].x;
        if (this.side > 0 ? o > this.R + 70 : o < this.L - 70) this.end(0.4);
      }
    }
  });
  add(B4, ["sink", 3.4, 0.92], ["net", 2.8, 0.76]);
  Object.assign(B4.prototype, {
    p_sink(dt, p) {
      const b = this;
      if (!this.q) {
        this.q = 1;
        this.n = this.ph > 1 ? 4 : 3;
        this.anim("kneel", 0.5);
        this.vx = 0;
        sfx("breath", 0.8);
      }
      if (this.q === 1) {
        this.vx = 0;
        if (this.s > 0.45) {
          this.q = 2;
          this.s = 0;
          this.hid = 1;
          this.shut = 1;
          sfx("splash", 0.9);
          for (let i = 0; i < 4; i++) fx("splash", this.x + rnd(-14, 14), this.fY, { d: 0.5, s: 1.3 });
          this.bx = this.x;
        }
      } else if (this.q === 2) {
        const T5 = (this.n > 1 ? 0.72 : 1) / this.spd;
        this.vx = 0;
        if (this.s < T5 - 0.3) this.bx = damp(this.bx, clamp(p.x + p.vx * 0.18, this.L + 20, this.R - 20), 7, dt);
        this.x = this.bx;
        const k = this.s / T5;
        if (Math.random() < 0.8) part(this.bx + rnd(-18, 18), this.fY - 2, rnd(-8, 8), -rnd(30, 60 + 110 * k), 0.5, hex(pick(["#d8fff4", "#7cd0c0", "#ffffff"])), 4, 0, rnd() < 0.4 ? 3 : 2);
        this.mk = k;
        if (this.s > T5) {
          this.q = 3;
          this.s = 0;
          this.b = 0;
          this.hid = 0;
          this.shut = 0;
          this.gr = 0;
          this.vy = -600;
          this.face = sgn(p.x - this.x);
          this.anim("leap", 0.8);
          sfx("splash", 1);
          sfx("swing2", 0.9, 1.1);
          shake(0.5, 0, -1);
          for (let i = 0; i < 5; i++) fx("splash", this.x + rnd(-22, 22), this.fY, { d: 0.5, s: 1.5 });
          burst(this.x, this.fY - 10, 20, 300, [hex("#d8fff4"), WH8], { z: 2, life: 0.6 });
          fx("sl_ur", this.x, this.fY - 46, { d: 0.22, s: 1.5, r: 1e-4, m: EM, l: [0.5, 1, 0.9] });
        }
      } else if (this.q === 3) {
        if (!this.b && this.s < 0.26 && this.atk({ x: this.x - 25, y: Math.min(this.y, this.fY) - 66, w: 50, h: 92 }, 17, { parry: 0 })) this.b = 1;
        this.gh();
        if (this.gr && this.s > 0.2) {
          this.vx = 0;
          if (--this.n > 0) {
            this.q = 1;
            this.s = 0.3;
            this.anim("land", 0.3);
          } else {
            this.q = 4;
            this.s = 0;
            this.anim("kneel", 1.2, 1);
            wave(this.x + 16, this.fY, 1, { v: 260, c: "#a8ecd8" });
            wave(this.x - 16, this.fY, -1, { v: 260, c: "#a8ecd8" });
            sfx("slam", 0.7);
          }
        }
      } else if (this.s > 1.2) this.end(0.3);
    },
    p_net(dt, p) {
      this.vx = 0;
      if (!this.q) {
        this.q = 1;
        this.anim("throw", 0.8);
        this.face = sgn(p.x - this.x);
        this.n = 0;
        W.cb.toast("\uC881\uD600 \uC624\uB294 \uADF8\uBB3C\uC744 \uB6AB\uC5B4\uB77C", 1.6);
        sfx("swingh", 0.8, 0.7);
      }
      const N4 = this.ph > 1 ? 2 : 1;
      if (this.n < N4 && this.s > 0.4 + this.n * 1.7) {
        const m2 = clamp(p.x, this.L + 110, this.R - 110);
        this.n++;
        for (const d of [1, -1]) curtain(m2 - d * 210, this.fY, d, { t: 0.6, v: 150 * this.spd, to: m2 - d * 8, h: 190, w: 8, look: "net", c: ["#e4cda0", "#fff0cc"], dmg: 15, l: [1, 0.9, 0.6], sfx: "reel", end: (x) => {
          fx("ring", x, this.fY - 40, { d: 0.3 });
          sfx("snap", 0.6);
        } });
      }
      if (this.s > 0.5 + N4 * 1.7 + 0.5) this.go("thrust");
    }
  });
  {
    const o = B4.prototype.draw;
    B4.prototype.draw = function() {
      if (this.hid) {
        const X6 = this.bx - W.cx, Y6 = this.fY - W.cy, k = this.mk || 0, w = lerp(34, 22, k);
        for (let i = 0; i < 3; i++) rect(X6 - w + i * 2, Y6 - 3 + i, w * 2 - i * 4, 1, Math.floor(this.s * 18) & 1 && k > 0.5 ? RED2 : hex("#a8ecd8"), EMA(0.5 + 0.5 * k));
        for (let i = 0; i < 10; i++) rect(X6 - w + (i * 37 + this.s * 60) % (w * 2), Y6 - 2 - (i * 13 + this.s * 90) % 16, 2, 2, hex("#d8fff4"), EMA(0.8));
        light2(this.bx, this.fY - 10, 80, [0.5, 1, 0.95], 0.6 + k);
        return;
      }
      o.call(this);
    };
    for (const f2 of ["breakP", "phase", "lose"]) {
      const q = B4.prototype[f2] || Boss.prototype[f2];
      B4.prototype[f2] = function(...a) {
        this.hid = 0;
        return q.apply(this, a);
      };
    }
  }
  add(B5, ["drum", 3, 0.93], ["halo", 3, 0.84]);
  Object.assign(B5.prototype, {
    p_drum(dt, p) {
      const N4 = this.ph > 1 ? 14 : 10, gap = 0.2 / this.spd;
      if (!this.q) {
        this.q = 1;
        this.n = 0;
        this.s = 0;
        this.dr = p.x > this.cx ? -1 : 1;
        this.tp = [];
        sfx("charge", 0.5, 0.7);
      }
      for (const h3 of [this.h1, this.h2]) this.home(h3, dt);
      this.tp = this.tp.filter((q) => (q.t -= dt) > -0.16);
      for (const q of this.tp) {
        const h3 = q.h;
        h3.n = "point";
        h3.x = q.x + h3.s * 6;
        h3.y = q.t > 0.12 ? damp(h3.y, this.fY - 120, 14, dt) : q.t > 0 ? lerp(this.fY - 34, this.fY - 120, q.t / 0.12) : this.fY - 34;
      }
      if (this.n < N4 && this.s > 0.45 + this.n * gap) {
        const w = this.R - this.L, i = this.n++, half = N4 / 2, k = i < half ? i / (half - 1) : 1 - (i - half) / (half - 1), x = this.dr > 0 ? this.L + 20 + (w - 40) * k : this.R - 20 - (w - 40) * k;
        col(x, this.fY, 0.46, w / N4 * 0.52, 84, 13, ["#ffffff", "#f4e8d0", "#d8ccc0"]);
        const h3 = i & 1 ? this.h1 : this.h2;
        this.tp.push({ h: h3, x, t: 0.46 });
      }
      if (this.n >= N4 && this.s > 0.45 + N4 * gap + 0.9) {
        this.h1.hot = this.h2.hot = 0;
        this.end(0.35);
      }
    },
    p_halo(dt, p) {
      this.home(this.h1, dt);
      this.home(this.h2, dt);
      this.lowT = 0.45;
      const N4 = this.ph > 1 ? 5 : 3;
      if (!this.q) {
        this.q = 1;
        this.n = 0;
        this.anim("wide", 0.5, 1);
        sfx("charge", 0.9, 0.7);
        W.cb.toast("\uB2EC\uBB34\uB9AC\uC758 \uD2C8\uC73C\uB85C, \uC544\uB2C8\uBA74 \uB300\uC2DC\uB85C", 1.7);
      }
      const ex = this.x, ey = this.by - 150 + this.low * 78;
      light2(ex, ey, 190, [1, 0.98, 0.85], 1 + Math.sin(this.s * 8) * 0.3, 40);
      if (this.n < N4 && this.s > 0.9 + this.n * (this.ph > 1 ? 0.66 : 0.85)) {
        this.n++;
        const a = Math.atan2(p.y - 22 - ey, p.x - ex) + (this.n & 1 ? 0.42 : -0.42);
        ring(ex, ey, (165 + this.n * 6) * this.spd, a, 0.3, { dmg: 16 });
        sfx("zap", 0.5, 0.6);
        shake(0.25);
        shock(ex - W.cx, ey - W.cy, 0.3);
      }
      if (this.s > 1 + N4 * 0.85 + 1.1) {
        this.anim("idle", 2, 1);
        this.end(0.35);
      }
    }
  });
  var [Bro3, M23, M33, M43, M53] = MIDS;
  add(Bro3, ["cross", 3.4, 0.92]);
  Bro3.prototype.p_hold = function() {
    if (this.s > 6) this.end(0.4);
  };
  Bro3.prototype.p_cross = function(dt, p) {
    const o = this.tw || this.m, A2 = [this, o];
    if (!this.q) {
      this.q = 1;
      o.go("hold");
      const l = this.x < o.x ? this : o;
      l.sd_ = 1;
      (l === this ? o : this).sd_ = -1;
      this.n = (this.m || this).ph > 1 ? 3 : 2;
      sfx("croak", 0.7, 0.6);
    }
    if (this.q === 1) {
      let r3 = 1;
      for (const b of A2) {
        const t = b.sd_ > 0 ? b.L + 34 : b.R - 34, d = t - b.x;
        if (Math.abs(d) > 12) {
          r3 = 0;
          b.face = sgn(d);
          b.vx = sgn(d) * 330;
          b.anim("walk", 0.5, 1);
        } else {
          b.vx = 0;
          b.face = b.sd_;
        }
      }
      if (r3 || this.s > 1.5) {
        this.q = 2;
        this.s = 0;
        for (const b of A2) {
          b.vx = 0;
          b.face = b.sd_;
          b.b = 0;
          b.gl = 0;
          b.anim("tell", 0.5);
          b.tH = 0.54;
        }
      }
    } else if (this.q === 2) {
      for (const b of A2) b.glint(b.x + b.face * 26, b.y - 52);
      if (this.s > 0.5) {
        this.q = 3;
        this.s = 0;
        const up = pick(A2);
        for (const b of A2) {
          b.vx = b.sd_ * 500;
          if (b === up) {
            b.vy = -430;
            b.gr = 0;
            b.anim("leap", 0.7);
          } else b.anim("bite", 0.5);
        }
        sfx("dash", 1, 0.7);
        sfx("growl", 0.7);
      }
    } else if (this.q === 3) {
      for (const b of A2) {
        b.vx = b.sd_ * 500;
        if (Math.random() < 0.5 && b.gr) fx("dust", b.x - b.face * 20, b.y - 3, { d: 0.3 });
        if (!b.b && b.atk({ x: b.x - 26, y: b.y - 46, w: 52, h: 44 }, 12)) b.b = 1;
      }
      if (this.s > 0.95 || A2.every((b) => b.sd_ > 0 ? b.x > b.R - 30 : b.x < b.L + 30)) {
        shake(0.4);
        for (const b of A2) {
          b.vx = 0;
          b.sd_ *= -1;
          b.face = b.sd_;
          b.anim("land", 0.35);
        }
        if (--this.n > 0) {
          this.q = 1;
          this.s = 0.9;
        } else {
          this.q = 4;
          this.s = 0;
        }
      }
    } else if (this.s > 0.8) {
      o.end(0.8);
      this.end(0.5);
    }
  };
  add(M23, ["slide", 3.2, 0.92]);
  M23.prototype.p_slide = function(dt, p) {
    if (!this.q) {
      this.q = 1;
      this.n = this.ph > 1 ? 4 : 3;
      this.vx = 0;
      this.anim("tellw", 0.6);
      this.face = p.x > this.x ? 1 : -1;
      sfx("charge", 0.6, 0.7);
    }
    if (this.q === 1) {
      this.vx = damp(this.vx, -this.face * 30, 6, dt);
      this.glint(this.x + this.face * 20, this.y - 60, 1);
      if (this.s > 0.6) {
        this.q = 2;
        this.s = 0;
        this.b = 0;
        this.anim("sweep", 0.7);
        sfx("dash", 1, 0.5);
      }
    } else if (this.q === 2) {
      if (this.at > this.ad * 0.5) this.at = this.ad * 0.5;
      this.vx = this.face * 500 * this.spd;
      for (let i = 0; i < 2; i++) part(this.x - this.face * 24, this.y - 2, -this.face * rnd(40, 160), -rnd(20, 130), 0.4, hex(pick(["#c0e8ec", "#ffffff"])), 0, 420, 2);
      if (!this.b && this.atk({ x: this.x - 34, y: this.y - 60, w: 68, h: 58 }, 15, { parry: 0 })) this.b = 1;
      if (this.face > 0 ? this.x >= this.R - 20 : this.x <= this.L + 20) {
        shake(0.7, this.face, 0);
        sfx("slam", 0.9);
        sfx("snap", 0.6);
        for (let i = 0; i < 3; i++) drop(clamp(p.x + (i - 1) * 62, this.L, this.R), 0.6 + i * 0.08, { n: "icicle", s: 1.3, dmg: 12, w: 16 });
        this.vx = 0;
        if (--this.n > 0) {
          this.face *= -1;
          this.q = 3;
          this.s = 0;
        } else {
          this.q = 4;
          this.s = 0;
          this.anim("stun", 1.1, 1);
        }
      }
    } else if (this.q === 3) {
      this.vx = 0;
      if (this.s > 0.32) {
        this.q = 2;
        this.s = 0;
        this.b = 0;
        this.anim("sweep", 0.7);
        sfx("dash", 0.8, 0.6);
      }
    } else if (this.s > 1.3) this.end(0.3);
  };
  add(M33, ["twist", 3.2, 0.92]);
  M33.prototype.p_twist = function(dt, p) {
    const N4 = this.ph > 1 ? 5 : 3;
    if (!this.q) {
      this.q = 1;
      this.n = 0;
      this.dr = pick([-1, 1]);
      this.anim("tell", 0.7);
      sfx("breath", 0.9, 0.7);
    }
    this.hov(dt, 0.5);
    if (this.n < N4 && this.s > 0.4 + this.n * 0.8) {
      const d = this.n % 2 ? -this.dr : this.dr;
      this.n++;
      this.anim("shoot", 0.4);
      curtain(d > 0 ? this.L - 12 : this.R + 12, this.fY, d, { t: 0.5, v: (200 + this.n * 22) * this.spd, to: d > 0 ? this.R + 20 : this.L - 20, h: 112, w: 15, c: ["#ffffff", "#d8f0f4", "#a8c8dc"], dmg: 12, l: [0.8, 1, 1], sfx: "breath" });
    }
    if (this.s > 0.6 + N4 * 0.8 + 1.2) this.end(0.4);
  };
  add(M43, ["sew", 3.6, 0.9]);
  M43.prototype.p_sew = function(dt, p) {
    const b = this;
    if (!this.q) {
      this.q = 1;
      this.n = 0;
      this.pt = [];
      this.vx = 0;
      this.face = sgn(p.x - this.x);
      this.anim("a3k", 9);
      this.tH = 0.42;
      W.cb.pop(this.x, this.y - 66, "\uB098\uB3C4 \uD560 \uC904 \uC54C\uC544");
      ent2({ step() {
        if (b.st !== "sew" || b.dying) this.gone = 1;
      }, draw() {
        const a = [...b.pt, ...b.q < 4 ? [[b.x, b.y - 24]] : []], k = b.q === 4 ? b.s / 0.62 : 0;
        for (let i = 1; i < a.length; i++) {
          const o = (i - 1) * 3;
          line(a[i - 1][0] - W.cx, a[i - 1][1] - W.cy - o, a[i][0] - W.cx, a[i][1] - W.cy - o, k && Math.floor(b.s * 20) & 1 ? RED2 : hex("#8cf4ff"), EMA(0.55 + 0.45 * k), k ? 2 : 1);
        }
      } });
    }
    if (this.q === 1) {
      if (this.at > 0.9) this.at = 0.9;
      this.glint(this.x - this.face * 10, this.y - 34);
      if (this.s > 0.36) {
        this.pt.push([this.x, this.y - 24]);
        this.q = 2;
        this.s = 0;
        this.b = 0;
        this.anim("dash", 0.26);
        this.vx = this.face * 820;
        sfx("dash", 1, 1.1);
      }
    } else if (this.q === 2) {
      this.vx = this.face * 820;
      this.gh();
      if (!this.b && this.atk({ x: this.x - 18, y: this.y - 42, w: 36, h: 40 }, 11)) this.b = 1;
      if (this.s > 0.27 || this.x < this.L + 20 || this.x > this.R - 20) {
        this.vx = 0;
        this.n++;
        this.pt.push([this.x, this.y - 24]);
        if (this.n < (this.ph > 1 ? 4 : 3)) {
          this.q = 3;
          this.s = 0;
          this.face = sgn(p.x - this.x) || -this.face;
        } else {
          this.q = 4;
          this.s = 0;
          this.anim("a1k", 9);
          sfx("reel", 0.9, 0.8);
        }
      }
    } else if (this.q === 3) {
      this.anim("idle", 1.9, 1);
      if (this.s > 0.16) {
        this.q = 2;
        this.s = 0;
        this.b = 0;
        this.anim("dash", 0.26);
        sfx("dash", 0.9, 1.15);
      }
    } else if (this.q === 4) {
      if (this.at > 0.8) this.at = 0.8;
      if (this.s > 0.34 && !this.g4) {
        this.g4 = 1;
        fx("hit", this.x, this.y - 44, { d: 0.26, s: 1.4, c: GOLD2, m: rgb(1, 1, 0, 1), l: [1, 0.8, 0.3] });
        sfx("glint", 0.8);
      }
      if (this.s > 0.62) {
        this.g4 = 0;
        this.q = 5;
        this.s = 0;
        this.anim("a1k", 0.4);
        sfx("swing3", 1);
        sfx("stab", 0.7);
        shake(0.5);
        W.flash = 0.12;
        const xs = this.pt.map((q) => q[0]), a = Math.min(...xs) - 10, z3 = Math.max(...xs) + 10, y = this.y - 24;
        for (let x = a; x < z3; x += 34) fx("cross", x, y, { d: 0.28, s: 0.8, m: EM, l: [0.5, 1, 1], lr: 50 });
        this.atk({ x: a, y: y - 13, w: z3 - a, h: 26 }, 17);
      }
    } else if (this.s > 0.75) this.end(0.35);
  };
  add(M53, ["orbit", 3.2, 0.92]);
  M53.prototype.p_orbit = function(dt, p) {
    const N4 = this.ph > 1 ? 10 : 7, b = this;
    if (!this.q) {
      this.q = 1;
      this.k = 0;
      this.vx = 0;
      this.anim("roar", 0.8);
      sfx("growl", 0.7, 0.7);
      W.cb.pop(this.x, this.y - 96, "\uD558\uB098\uB9CC \uB354");
      const T0 = 1.5;
      for (let i = 0; i < N4; i++) ent2({ i, step(dt2) {
        this.s += dt2;
        const a = i / N4 * TAU + this.s * 2.6, r3 = Math.min(112, 20 + this.s * 110);
        this.x = b.x + Math.cos(a) * r3;
        this.y = Math.min(b.y - 9, b.y - 52 + Math.sin(a) * r3 * 0.72);
        if (!this.b && foe({ x: this.x - 8, y: this.y - 8, w: 16, h: 16 }, { dmg: 10, x: b.x, parry: 1 })) this.b = 1;
        if (b.st !== "orbit" || b.dying) {
          this.gone = 1;
          return;
        }
        if (this.s > T0 + i * 0.13) {
          this.gone = 1;
          const q = W.P, an = Math.atan2(q.y - 22 - this.y, q.x - this.x);
          sfx("swing1", 0.4, 1.2);
          shot({ x: this.x, y: this.y, vx: Math.cos(an) * 330, vy: Math.sin(an) * 330, dmg: 11, r: 7, n: "barb", a: "misc", spin: 10, s: 1.2, l: [1, 0.5, 0.5], life: 2.4 });
        }
      }, draw() {
        const X6 = this.x - W.cx, Y6 = this.y - W.cy, w = this.s > T0 + i * 0.13 - 0.2;
        rect(X6 - 6, Y6 - 6, 12, 12, hex("#3a2430"));
        rect(X6 - 5, Y6 - 5, 10, 10, w ? RED2 : hex("#c89c90"));
        for (let j = 0; j < 4; j++) rect(X6 - 5 + j * 3, Y6 - 9 + Math.sin(W.t * 12 + j + i) * 2, 2, 5, hex("#e8c0b0"));
        light2(this.x, this.y, 34, [1, 0.5, 0.4], 0.6);
      } });
    }
    this.vx = damp(this.vx, clamp(p.x - this.x, -70, 70), 2, dt);
    if (this.s > 0.8) this.anim("idle", 1.2, 1);
    if (this.s > 1.5 + N4 * 0.13 + 0.8) this.end(0.4);
  };

  // web/src/train.js
  var RED3 = hex("#ff5040");
  var HOT = hex("#ffd0a0");
  var GOLD3 = hex("#ffd84c");
  var WH9 = hex("#ffffff");
  var CY = hex("#7cf4ec");
  var INK4 = hex("#1a0a16");
  var TAIL = 450;
  var ent3 = (o) => W.ents.push({ t: "haz", s: 0, x: 0, y: 0, ...o });
  var even = (p) => {
    const o = [[p[0][0], p[0][1]]];
    let [x, y] = p[0], i = 1;
    while (i < p.length) {
      const [a, b] = p[i], d = Math.hypot(a - x, b - y);
      if (d < 6) {
        i++;
        continue;
      }
      x += (a - x) / d * 6;
      y += (b - y) / d * 6;
      o.push([x, y]);
    }
    return o;
  };
  var rail = (P, b) => ent3({ step(dt) {
    this.s += dt;
    if (b.dying || b.st === "stun" || b.st === "roar" || P.off || P.d > P.len) this.gone = 1;
  }, draw() {
    const k = clamp(P.s / P.T, 0, 1), n2 = P.pts.length, m2 = P.show || n2, e = Math.min(m2, Math.ceil(m2 * Math.min(1, k * 2.6))), s0 = Math.max(0, Math.floor(P.d / 6)), last2 = P.s > P.T - 0.22, bl = !last2 || Math.floor(W.rt * 22) & 1, c = k > 0.72 && bl ? HOT : RED3, A2 = (0.34 + 0.5 * k) * (P.d > 0 ? 0.7 : 1);
    let sg = 0;
    for (let i = s0; i < e - 2; i += 2) {
      const [x, y] = P.pts[i], [x1, y1] = P.pts[i + 2], X6 = x - W.cx, Y6 = y - W.cy;
      if (X6 < -24 || X6 > VW + 24 || Y6 < -24 || Y6 > VH + 24) continue;
      if (y > b.fY + 4) continue;
      const l = Math.hypot(x1 - x, y1 - y) || 1, nx = -(y1 - y) / l, ny = (x1 - x) / l, X1 = x1 - W.cx, Y1 = y1 - W.cy;
      const mx = (X6 + X1) / 2, my = (Y6 + Y1) / 2;
      line(mx - nx * 17, my - ny * 17, mx + nx * 17, my + ny * 17, RED3, EMA(0.1 + 0.13 * k), 12);
      if ((i >> 1) % 2 === 0) {
        line(X6 - nx * 19, Y6 - ny * 19, X6 + nx * 19, Y6 + ny * 19, INK4, AL(0.6), 5);
        line(X6 - nx * 18, Y6 - ny * 18, X6 + nx * 18, Y6 + ny * 18, c, EMA(A2 * 0.75), 3);
      }
      for (const s of [-1, 1]) {
        line(X6 + nx * 14 * s, Y6 + ny * 14 * s, X1 + nx * 14 * s, Y1 + ny * 14 * s, INK4, AL(0.7), 5);
        line(X6 + nx * 14 * s, Y6 + ny * 14 * s, X1 + nx * 14 * s, Y1 + ny * 14 * s, c, EMA(Math.min(1, A2 * 1.25)), 2);
      }
      if (i % 12 === 0) light2(x, y, 46, [1, 0.35, 0.25], 0.35 + 0.4 * k);
      const u = (i / 2 - Math.floor(W.rt * 26)) % 14;
      if (u === 0 || u === -14) line(X6 - nx * 13, Y6 - ny * 13, X6 + nx * 13, Y6 + ny * 13, GOLD3, EMA(1), 3);
      if (!sg && P.s < P.T && X6 >= 0 && X6 <= VW) {
        sg = 1;
        const sx = clamp(X6, 16, VW - 16), sy = clamp(Y6, 34, VH - 40);
        rect(sx - 8, sy - 11, 16, 22, hex("#1c0c16"), EM);
        rect(sx - 7, sy - 10, 14, 20, hex("#3a1822"), EM);
        const f2 = Math.floor(W.rt * 12) & 1;
        rect(sx - 3, sy - 7, 6, 6, f2 ? RED3 : hex("#5c1c1c"), EM);
        rect(sx - 3, sy + 1, 6, 6, f2 ? hex("#5c1c1c") : RED3, EM);
        light2(sx + W.cx, sy + W.cy, 110, [1, 0.4, 0.3], 0.5 + k);
      }
    }
  } });
  var lane = (b, x, y0, w, T5, o = {}) => ent3({ x, y: b.fY, tz() {
    if (this.s < T5) W.mk(x - w, y0, w * 2, b.fY - y0, this.s / T5, 1, { up: 1, lit: 0 });
  }, step(dt) {
    this.s += dt;
    if (this.s > T5 || b.dying || b.st === "stun") {
      this.gone = 1;
      if (this.s > T5 && o.fire && !b.dying && b.st !== "stun") o.fire();
    }
  }, draw() {
  } });
  var jet = (b, x, y0, w) => ent3({ x, y: b.fY, step(dt) {
    this.s += dt;
    if (!this.o) {
      this.o = 1;
      sfx("splash", 0.45, 1.5);
      shake(0.16, 0, 1);
    }
    if (this.s < 0.32 && !this.b && foe({ x: x - w, y: y0, w: w * 2, h: b.fY - y0 }, { dmg: b.dm(13), x, src: b, parry: 0 })) this.b = 1;
    const h3 = b.fY - y0;
    for (let i = 0; i < 3; i++) part(x + rnd(-w * 0.6, w * 0.6), y0 + rnd(6), rnd(-14, 14), rnd(300, 520), 0.34, hex(pick(["#f4f4f0", "#d8e4ea", "#ffffff"])), 4, 0, 3);
    if (this.s < 0.36) part(x + rnd(-w, w), b.fY - 3, rnd(-110, 110), -rnd(10, 50), 0.5, hex("#e4ecf0"), 3, 0, 3);
    if (this.s > 0.5) this.gone = 1;
  }, draw() {
    const q = 1 - clamp((this.s - 0.3) / 0.2, 0, 1), h3 = (b.fY - y0) * Math.min(1, this.s * 14), X6 = x - W.cx, Y6 = y0 - W.cy;
    for (let i = 0; i < h3; i += 4) {
      const u = i / h3, z3 = w * (0.5 + 0.55 * u) + Math.sin(i * 0.2 - W.t * 40) * 2;
      rect(X6 - z3, Y6 + i, z3 * 2, 4, hex("#dfe9ee"), AL((0.62 - 0.2 * u) * q));
      rect(X6 - z3 * 0.5 + Math.sin(i * 0.13 - W.t * 30) * 3, Y6 + i, z3, 4, WH9, AL(0.75 * q));
    }
    light2(x, b.fY - 50, 110, [0.8, 0.95, 1], q);
  } });
  Object.assign(B3.prototype, {
    X: [["cargo", 3, 0.94], ["swit", 3.2, 0.92], ["steam", 2.8, 0.86], ["couple", 3, 0.8], ["doors", 2.6, 0.72]],
    dm(k) {
      return k * 0.82 * (1 + (this.ph - 1) * 0.08) * (1.08 + 0.13 * ((+W.lv.id[0] || +W.lv.id[1]) - 1));
    },
    camX() {
      return this.P.x;
    },
    think(dt) {
      if ((this.cd -= dt) < 0) this.go(this.choose([["pass", 3], ["leap", 2.8], ["dive", 2.8], ["coil", 2.6], ["aim", 3], ["weave", 2.6]]));
    },
    /** 화면 밖 멀리. 다음 패턴이 부를 때까지 아무것도 남기지 않는다 */
    park() {
      this.x = this.L - 1600;
      this.y = this.fY - 700;
      this.hist = [];
      for (let i = 0; i < 150; i++) this.hist.push([this.x - i * 3, this.y]);
      this.trailp();
      this.elec = 0;
      this.bk = 0;
      this.cut = 0;
      this.d_ = 0;
      this.cur = this.pre = null;
    },
    end(c = 0.6) {
      this.park();
      this.go("idle");
      this.cd = c / this.spd;
    },
    boxes() {
      const o = [], f2 = this.fY + 8;
      if (this.y < f2) o.push({ x: this.x - 28, y: this.y - 25, w: 56, h: 50 });
      for (const s of this.seg) if (s.y < f2) o.push({ x: s.x - 22, y: s.y - 20, w: 44, h: 40 });
      return o.length ? o : [{ x: this.x - 4, y: this.y - 4, w: 8, h: 8 }];
    },
    body(d, all2 = 1) {
      if (this.hT && W.t - this.hT < 0.6) return;
      const f2 = this.fY + 6, B = [{ x: this.x - 23, y: this.y - 20, w: 46, h: 40, o: this }];
      if (all2) {
        for (const s of this.seg) if (s.y < f2) B.push({ x: s.x - 16, y: s.y - 15, w: 32, h: 30, o: s });
      }
      for (const b of B) if (b.o.y < f2 && this.atk(b, d, { parry: b.o === this ? 1 : 0, x: b.o.x })) {
        this.hT = W.t;
        break;
      }
    },
    // ── 선로 ──
    lay(o) {
      const q = even(o.mk(this.k)), P = { pts: q, len: (q.length - 1) * 6, T: o.T / this.spd, s: 0, d: 0, bk: o.bk, show: o.show && Math.min(q.length, o.show) };
      rail(P, this);
      sfx("horn", 0.55, 1 + 0.08 * this.k);
      return P;
    },
    put_(P) {
      this.cur = P;
      const [a, b] = P.pts, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l;
      this.x = a[0];
      this.y = a[1];
      this.ang = Math.atan2(uy, ux);
      this.hist = [];
      for (let i = 0; i < 220; i++) this.hist.push([a[0] - ux * i * 3, a[1] - uy * i * 3]);
      this.trailp();
      this.bk = P.bk;
    },
    at_(P, d) {
      const n2 = P.pts.length - 1, i = d / 6;
      if (i >= n2) {
        const a2 = P.pts[n2 - 1], b2 = P.pts[n2], u = i - n2;
        return [b2[0] + (b2[0] - a2[0]) * u, b2[1] + (b2[1] - a2[1]) * u];
      }
      const k = Math.floor(i), f2 = i - k, a = P.pts[k], b = P.pts[k + 1];
      return [lerp(a[0], b[0], f2), lerp(a[1], b[1], f2)];
    },
    run(dt, o) {
      if (!this.q) {
        this.q = 1;
        this.k = 0;
        this.pre = null;
      }
      if (this.pre) this.pre.s += dt;
      if (this.q === 1) {
        const P2 = this.pre || this.lay(o);
        this.pre = null;
        this.put_(P2);
        this.q = 2;
      }
      const P = this.cur;
      P.s += dt;
      if (this.q === 2) {
        if (P.s > P.T) {
          this.q = 3;
          this.rs = 0;
          sfx("train", 0.85);
        } else return;
      }
      this.rs += dt;
      const v = typeof o.v === "function" ? o.v(this.rs, P) : o.v * this.spd, y0 = this.y;
      P.d += v * dt;
      const [x, y] = this.at_(P, P.d);
      if (P.d > 0) this.ang = Math.atan2(y - this.y, x - this.x);
      this.x = x;
      this.y = y;
      this.trailp();
      if (o.hit !== 0) this.body(o.hit || 16, !o.soft || this.elec);
      if (o.sh !== 0) shake(o.sh || 0.13);
      const F2 = this.fY;
      if (y0 < F2 !== y < F2 && Math.abs(y - y0) < 60) {
        const dn = y >= F2;
        shake(0.75, 0, dn ? 1 : -1);
        sfx(dn ? "slam" : "splash", 0.9);
        for (let i = 0; i < 8; i++) fx("dust", x + rnd(-34, 34), F2 - 4, { d: 0.42, s: 1.4 });
        if (dn && o.wv !== void 0 && (o.wv === 1 || this.k >= o.n - 1)) {
          wave(x, F2, 1, { v: 210 });
          wave(x, F2, -1, { v: 210 });
        }
        if (dn && o.land) o.land(x);
      }
      if (P.bk) {
        for (const s of this.seg) if (Math.abs(s.y - F2) < 16 && Math.random() < 0.35) {
          part(s.x + rnd(-20, 20), F2 - 3, rnd(-90, 90), -rnd(40, 170), 0.5, hex(pick(["#a8b4c8", "#6c7890", "#dce4ec"])), 0, 480, 3);
        }
      }
      if (o.on) o.on(dt, P);
      if (P.d > P.len && this.k + 1 < o.n && !this.pre) {
        this.k++;
        this.pre = this.lay(o);
      }
      if (P.d > P.len + TAIL) {
        if (this.pre) this.q = 1;
        else this.end(o.cd ?? 0.4);
      }
    },
    // ── 달리는 패턴 ──
    p_pass(dt, p) {
      const n2 = this.ph > 1 ? 2 : 1;
      this.run(dt, { n: n2, T: 0.85, v: 640, hit: 17, sh: 0.16, mk: (k) => {
        this.side = k ? -this.side : pick([-1, 1]);
        const y = k ? this.ly > this.fY - 60 ? this.fY - 92 : this.fY - 24 : clamp(p.y - 22, this.fY - 150, this.fY - 24);
        this.ly = y;
        const a = this.side > 0 ? this.L - 130 : this.R + 130;
        return [[a, y], [this.side > 0 ? this.R + 130 : this.L - 130, y]];
      } });
    },
    p_weave(dt, p) {
      this.run(dt, { n: this.ph > 1 ? 3 : 2, T: 1, v: 500, hit: 15, mk: (k) => {
        this.side = k ? -this.side : pick([-1, 1]);
        const o = [], s = this.side, a = s > 0 ? this.L - 130 : this.R + 130, W_2 = this.R - this.L + 260, f2 = rnd(TAU);
        for (let i = 0; i <= W_2; i += 10) o.push([a + s * i, this.fY - 92 + Math.sin(i * 0.0125 + f2) * 68]);
        return o;
      } });
    },
    /** 선로 전환: 달리다가 갈림길에서 다른 줄로 옮겨 탄다 */
    p_swit(dt, p) {
      const Ln = [this.fY - 24, this.fY - 90, this.fY - 156];
      this.run(dt, { n: this.ph > 1 ? 3 : 2, T: 1.05, v: 600, hit: 16, mk: (k) => {
        this.side = k ? -this.side : pick([-1, 1]);
        const s = this.side, a = s > 0 ? this.L - 130 : this.R + 130, b = s > 0 ? this.R + 130 : this.L - 130, o = [];
        let l = Math.floor(rnd(3));
        const J = [clamp(p.x - s * rnd(70, 130), this.L + 90, this.R - 90)];
        if (this.ph > 1) J.push(J[0] + s * 230);
        o.push([a, Ln[l]]);
        for (const j of J) {
          const m2 = l === 1 ? pick([0, 2]) : l === 0 ? pick([1, 2]) : pick([0, 1]), q = Ln[l], r3 = Ln[m2], w = 50 + Math.abs(r3 - q) * 0.45;
          for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            o.push([j + s * (u - 0.5) * w, lerp(q, r3, u * u * (3 - 2 * u))]);
          }
          this.lamp_(j, (q + r3) / 2);
          l = m2;
        }
        o.push([b, Ln[l]]);
        return s > 0 ? o.filter((c, i) => !i || c[0] >= o[0][0]) : o;
      } });
    },
    lamp_(x, y) {
      const b = this, P = () => b.pre || b.cur;
      ent3({ x, y, step(dt) {
        this.s += dt;
        if (this.s > 1.5 || b.dying || b.st !== "swit") this.gone = 1;
      }, draw() {
        const f2 = Math.floor(this.s * 14) & 1, X6 = x - W.cx, Y6 = y - W.cy;
        rect(X6 - 6, Y6 - 6, 12, 12, hex("#1c0c16"), EM);
        rect(X6 - 4, Y6 - 4, 8, 8, f2 ? GOLD3 : hex("#a86c1c"), EM);
        light2(x, y, 90, [1, 0.8, 0.3], f2 ? 1.1 : 0.5);
      } });
    },
    /** 직통: 하늘에서 비스듬히, 서 있는 자리로 곧장 */
    p_aim(dt, p) {
      this.run(dt, { n: this.ph > 1 ? 4 : 3, T: 0.72, v: 820, hit: 17, bk: 1, wv: 0, cd: 0.5, mk: (k) => {
        const s = this.side = k ? -this.side : p.x < (this.L + this.R) / 2 ? -1 : 1, tx = clamp(p.x + p.vx * 0.16, this.L + 20, this.R - 20), x0 = tx + s * rnd(230, 300);
        return [[x0, this.fY - 400], [tx - s * 0, this.fY - 6], [tx - (x0 - tx) * 0.12, this.fY + 42]];
      } });
    },
    p_dive(dt, p) {
      this.run(dt, { n: this.ph > 1 ? 3 : 2, T: 0.66, v: 880, hit: 17, bk: 1, wv: 1, cd: 0.5, mk: (k) => {
        const x = clamp(p.x + p.vx * 0.15, this.L + 30, this.R - 30);
        return [[x, this.fY - 420], [x, this.fY + 42]];
      } });
    },
    /** 바닥을 뚫고 솟아 크게 넘어간다. 밑은 비어 있다 */
    p_leap(dt, p) {
      this.run(dt, { n: this.ph > 1 ? 2 : 1, T: 0.95, v: 640, hit: 16, bk: 1, wv: 1, cd: 0.45, land: () => {
        if (this.ph > 1) this.rocks(3, 70);
      }, mk: (k) => {
        const s = this.side = k ? -this.side : p.x > (this.L + this.R) / 2 ? 1 : -1, x0 = clamp(p.x - s * rnd(150, 210), this.L + 30, this.R - 30), x1 = clamp(x0 + s * rnd(330, 390), this.L + 30, this.R - 30), o = [];
        for (let i = 0; i <= 40; i++) {
          const u = i / 40;
          o.push([lerp(x0, x1, u), this.fY + 40 - Math.sin(u * Math.PI) * 215]);
        }
        return o;
      } });
    },
    // ── 감돌기: 전기가 번쩍일 때만 몸통이 위험하다 ──
    p_coil(dt, p) {
      const rx = 134, ry = 62;
      if (!this.q) {
        this.cx = clamp(p.x, this.L + 190, this.R - 190);
        this.nx = 1.5;
        this.vn = 0;
      }
      const cx = this.cx, cy = this.fY - 128;
      this.run(dt, {
        n: 1,
        T: 0.95,
        v: 440,
        hit: 12,
        soft: 1,
        sh: 0.04,
        cd: 0.45,
        show: Math.ceil((420 + 640) / 6),
        mk: () => {
          const s = this.side = pick([-1, 1]), o = [[cx - s * 420, cy - ry]];
          for (let i = 0; i <= 48 * 3; i++) {
            const a = -Math.PI / 2 + s * i / 48 * TAU;
            o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
          }
          o.push([cx + s * (this.R - this.L), cy - ry]);
          return o;
        },
        on: (dt2, P) => {
          if (P.d < 520 || P.d > P.len - 420) {
            this.elec = 0;
            return;
          }
          this.nx -= dt2;
          const w = this.nx < 0.34;
          if (w && !this.elec) sfx("charge", 0.3, 1.8);
          this.elec = w || this.vn > 0 ? 1 : 0;
          this.vn -= dt2;
          if (this.nx < 0) {
            this.nx = 1.05 / this.spd;
            this.vn = 0.14;
            this.kk = (this.kk || 0) + 1;
            sfx("zap", 0.7);
            W.flash = Math.max(W.flash, 0.08);
            this.seg.forEach((s, i) => {
              if (i > 8 || i % 2 === this.kk % 2 || s.y > cy + 34) return;
              const a = Math.atan2((s.y - cy) * 2, s.x - cx);
              fx("hit", s.x, s.y, { d: 0.2, s: 1, c: CY, m: rgb(1, 1, 0, 1) });
              shot({ x: s.x + Math.cos(a) * 18, y: s.y + Math.sin(a) * 18, vx: Math.cos(a) * 135, vy: Math.sin(a) * 135, g: this.ph > 1 ? 70 : 40, dmg: this.dm(12), src: this, a: "misc", n: "orb", l: [0.5, 1, 0.95], r: 6, life: 4 });
            });
            if (this.ph > 1) {
              const s = this.seg[4], a = Math.atan2(p.y - 22 - s.y, p.x - s.x);
              shot({ x: s.x, y: s.y, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170, dmg: this.dm(12), src: this, a: "misc", n: "orb", l: [1, 0.9, 0.4], r: 6, life: 3, s: 1.2 });
            }
          }
        }
      });
    },
    // ── 화물: 지나가는 객차 문에서 떨어진다 ──
    p_cargo(dt, p) {
      const y = this.fY - 172;
      this.run(dt, { n: this.ph > 1 ? 2 : 1, T: 0.8, v: () => 310, hit: 14, sh: 0.07, mk: (k) => {
        this.nx = 0.35;
        this.side = k ? -this.side : pick([-1, 1]);
        const s = this.side;
        return [[s > 0 ? this.L - 60 : this.R + 60, y], [s > 0 ? this.R + 60 : this.L - 60, y]];
      }, on: (dt2) => {
        this.nx -= dt2;
        if (this.nx > 0) return;
        const s = this.side, ld = 0.5, T5 = clamp(p.x + p.vx * 0.3 + rnd(-70, 70), this.L + 16, this.R - 16);
        let j = -1, b = 1e9;
        for (let i = 1; i < 9; i++) {
          const x2 = this.seg[i].x + s * 310 * ld, d = Math.abs(x2 - T5);
          if (x2 > this.L + 10 && x2 < this.R - 10 && d < b && i !== this.lj) {
            b = d;
            j = i;
          }
        }
        if (j < 0 || b > 150) return;
        this.lj = j;
        this.nx = (this.ph > 1 ? 0.3 : 0.4) / this.spd;
        const x = this.seg[j].x + s * 310 * ld, y0 = y + 16, ft2 = (-60 + Math.sqrt(3600 + 4 * 450 * (this.fY - 14 - y0))) / 900;
        this.seg[j].op = W.t + ld + 0.25;
        lane(this, x, y0, 17, ld + ft2);
        sfx("gate", 0.3, 1.7);
        W.cb.later(ld, () => {
          if (this.st !== "cargo" || this.dying) return;
          fx("dust", x, y0, { d: 0.25 });
          sfx("swing1", 0.4, 0.7);
          shot({ x, y: y0, vx: 0, vy: 60, g: 900, r: 14, a: "gim", n: "crate", s: 0.62, spin: 1.4, dmg: this.dm(16), src: this, parry: 0, end: (q) => {
            sfx("boom", 0.4, 1.2);
            shake(0.3, 0, 1);
            for (let i = 0; i < 10; i++) part(q.x, q.y, rnd(-150, 150), -rnd(40, 220), 0.7, hex(pick(["#a87c54", "#6c4c34", "#dcb888"])), 0, 500, 3);
            if (this.ph > 1) {
              wave(q.x, this.fY, 1, { v: 190, life: 0.4, h: 14 });
              wave(q.x, this.fY, -1, { v: 190, life: 0.4, h: 14 });
            }
          } });
        });
      } });
    },
    p_doors(dt, p) {
      const y = this.fY - 176;
      this.run(dt, { n: 1, T: 0.85, v: (s) => s < 3.2 ? 250 : 520, hit: 14, sh: 0.05, mk: () => {
        this.side = pick([-1, 1]);
        this.nx = 1;
        this.kd = 0;
        W.cb.toast("\uBB38\uC774 \uC5F4\uB9BD\uB2C8\uB2E4", 1.4);
        sfx("bell", 0.8, 1.3);
        const s = this.side;
        return [[s > 0 ? this.L - 60 : this.R + 60, y], [s > 0 ? this.R + 60 : this.L - 60, y]];
      }, on: (dt2) => {
        if (this.rs > 3.8) return;
        this.nx -= dt2;
        const L = (i) => i % 2 === this.kd % 2, on5 = (s) => s.x > this.L && s.x < this.R;
        if (this.nx < 0.24 && this.gk !== this.kd) {
          this.gk = this.kd;
          this.seg.forEach((s, i) => {
            if (i < 9 && L(i) && on5(s)) {
              s.op = W.t + 0.4;
              fx("hit", s.x, s.y + 18, { d: 0.22, s: 0.9, c: GOLD3, m: rgb(1, 1, 0, 1) });
            }
          });
          sfx("glint", 0.35, 1.2);
        }
        if (this.nx < 0) {
          this.nx = (this.ph > 1 ? 0.56 : 0.72) / this.spd;
          this.seg.forEach((s, i) => {
            if (i < 9 && L(i) && on5(s)) shot({ x: s.x, y: s.y + 18, vx: 0, vy: 150, g: 420, r: 7, a: "misc", n: "orb", s: 1.2, dmg: this.dm(12), src: this, parry: 1, l: [1, 0.8, 0.4], end: (q) => fx("splash", q.x, q.y, { d: 0.3 }) });
          });
          this.kd++;
          sfx("gate", 0.35, 1.5);
        }
      } });
    },
    // ── 멈춰 서는 패턴: 역에 선다. 서 있는 몸에는 닿아도 아프지 않다 ──
    stn(dt, y, then) {
      const p = this.P;
      if (!this.q) {
        const s = this.side = pick([-1, 1]), cx = clamp(p.x, this.L + 185, this.R - 185);
        this.k = 0;
        this.stX = cx + s * 205;
        const P2 = this.lay({ T: 0.85, mk: () => [[s > 0 ? this.L - 130 : this.R + 130, y], [this.stX, y]] });
        this.put_(P2);
        this.q = 2;
        return;
      }
      const P = this.cur;
      if (this.q === 2) {
        P.s += dt;
        if (P.s > P.T) {
          this.q = 3;
          sfx("train", 0.7, 0.8);
        }
        return;
      }
      if (this.q === 3) {
        const r3 = P.len - P.d;
        P.d += clamp(r3 * 3.4, 34, 560) * dt;
        const [x, y1] = this.at_(P, Math.min(P.d, P.len));
        this.x = x;
        this.y = y1;
        this.ang = this.side > 0 ? 0 : Math.PI;
        this.trailp();
        if (r3 > 70) this.body(14);
        else if (Math.random() < 0.6) {
          for (const s of this.seg) if (Math.random() < 0.2) part(s.x, s.y + 17, this.side * rnd(60, 200), -rnd(0, 60), 0.3, hex("#ffd070"), 4, 200, 2);
        }
        if (P.d >= P.len - 1) {
          this.q = 4;
          this.s = 0;
          P.off = 1;
          sfx("gate", 0.8, 0.7);
          shake(0.3, this.side, 0);
        }
        return;
      }
      if (this.q === 9) {
        this.oV = Math.min(700, (this.oV || 0) + 900 * dt);
        this.x += this.side * this.oV * dt;
        this.trailp();
        if (this.oV > 320) this.body(14);
        const o = this.seg[9].x;
        if (this.side > 0 ? o > this.R + 70 : o < this.L - 70) {
          this.oV = 0;
          this.end(0.4);
        }
        return;
      }
      then();
    },
    p_steam(dt, p) {
      const N4 = this.ph > 1 ? 4 : 3, g2 = this.ph > 1 ? 0.86 : 1;
      this.stn(dt, this.fY - 126, () => {
        if (this.q === 4) {
          this.q = 5;
          this.k = 0;
          this.kd = Math.floor(rnd(2));
        }
        if (this.k < N4 && this.s > 0.2 + this.k * g2) {
          this.k++;
          this.kd++;
          for (let i = 0; i < 9; i++) if (i % 2 === this.kd % 2) {
            const s = this.seg[i], y0 = s.y + 16;
            s.op = W.t + 0.95;
            lane(this, s.x, y0, 13, 0.62, { fire: () => jet(this, s.x, y0, 13) });
          }
          sfx("charge", 0.35, 1.5);
        }
        if (this.s > 0.2 + N4 * g2 + 0.5) this.q = 9;
      });
    },
    /** 객차 분리: 칸이 하나씩 떨어져 바닥에 박힌다. 박혀 있는 동안이 때릴 틈이다 */
    p_couple(dt, p) {
      const N4 = this.ph > 1 ? 6 : 4, Y6 = this.fY - 150;
      this.stn(dt, Y6, () => {
        const S3 = this.seg;
        if (this.q === 4) {
          this.q = 5;
          this.k = 0;
          this.cut = 1;
          for (const s of S3) {
            s.c = 0;
            s.hy = s.y;
            s.vy = 0;
          }
        }
        if (this.q === 5) {
          if (this.k < N4 && this.s > 0.25 + this.k * 0.46 / this.spd) {
            this.k++;
            let j = -1, b = 1e9;
            for (let i = 1; i < 9; i++) if (!S3[i].c) {
              const d = Math.abs(S3[i].x - p.x - p.vx * 0.25);
              if (d < b) {
                b = d;
                j = i;
              }
            }
            const s = S3[j];
            s.c = 1;
            s.ct = 0;
            const T5 = 0.5 / this.spd;
            s.cT = T5;
            lane(this, s.x, s.y + 14, 20, T5 + Math.sqrt(2 * (this.fY - 17 - Y6) / 1500));
            sfx("gate", 0.5, 1.3);
          }
          let dn = 0;
          for (const s of S3) if (s.c === 1) {
            s.ct += dt;
            if (s.ct > s.cT) {
              s.vy += 1500 * dt;
              s.y += s.vy * dt;
              if (!s.b && foe({ x: s.x - 20, y: s.y - 16, w: 40, h: 33 }, { dmg: this.dm(17), x: s.x, src: this, parry: 0 })) s.b = 1;
              if (s.y >= this.fY - 17) {
                s.y = this.fY - 17;
                s.c = 2;
                s.b = 0;
                shake(0.5, 0, 1);
                sfx("slam", 0.75, 1.15);
                for (let i = 0; i < 5; i++) fx("dust", s.x + rnd(-24, 24), this.fY - 3, { d: 0.4, s: 1.3 });
              }
            } else s.y = s.hy + Math.sin(s.ct * 70) * 1.6;
          } else if (s.c === 2) dn++;
          if (dn >= N4) {
            this.q = 6;
            this.s = 0;
            W.cb.toast("\uAC1D\uCC28\uAC00 \uB5A8\uC5B4\uC84C\uB2E4! \uC9C0\uAE08 \uCCD0\uB77C", 1.5);
          }
        } else if (this.q === 6) {
          for (const s of S3) if (s.c && Math.random() < 0.05) part(s.x + rnd(-16, 16), s.y - 14, rnd(-40, 40), -rnd(40, 120), 0.4, hex(pick(["#7cf4ec", "#f8f07c"])), 4, 260, 2);
          if (this.s > (this.ph > 1 ? 1.9 : 2.3)) {
            this.q = 7;
            this.s = 0;
            for (const s of S3) s.y0 = s.y;
            sfx("reel", 0.8, 0.7);
          }
        } else if (this.q === 7) {
          const k = Math.min(1, this.s / 0.55), e = k * k * (3 - 2 * k);
          for (const s of S3) if (s.c) s.y = lerp(s.y0, s.hy, e);
          if (k >= 1) {
            for (const s of S3) s.c = 0;
            this.cut = 0;
            this.q = 9;
            sfx("horn", 0.7);
          }
        }
      });
    },
    onBreak() {
      if (this.cut) {
        this.hist = [[this.x, this.y], ...this.seg.map((s) => [s.x, s.y])];
        this.cut = 0;
      }
      for (const s of this.seg) s.c = 0;
      this.elec = 0;
      this.bk = 0;
      this.oV = 0;
      if (this.cur) this.cur.off = 1;
      if (this.pre) this.pre.off = 1;
      this.x = clamp(this.x, this.L + 90, this.R - 90);
      this.sx = this.x;
      this.y = Math.min(this.y, this.fY - 60);
    },
    p_roar(dt) {
      this.elec = 0;
      this.bk = 0;
      this.oV = 0;
      for (const s of this.seg) s.c = 0;
      this.mv(Math.cos(this.s * 3) * 200, -430, dt);
      if (this.s > 0.3) shake(0.3);
      if (this.s > 1.4) {
        this.shut = 0;
        this.park();
        this.go("coil");
      }
    },
    p_flee(dt) {
      this.shut = 1;
      this.elec = 0;
      this.bk = 0;
      this.mv((this.x > (this.L + this.R) / 2 ? 1 : -1) * 300, -460, dt);
      if (this.s > 1.45) {
        this.shut = 0;
        this.end(0.3);
      }
    },
    drawBack() {
      if (this.bk && this.st !== "stun") this.pic();
    },
    draw() {
      if (!(this.bk && this.st !== "stun")) this.pic();
    },
    pic() {
      const m2 = this.fl > 0 ? rgb(1, 0, 0, 1) : M0, hv = [4, 5, 6, 7].includes(this.q) && (this.st === "steam" || this.st === "couple") ? (i) => Math.sin(W.t * 3 + i * 0.6) * 1.6 : () => 0;
      for (let i = 9; i >= 0; i--) {
        const s = this.seg[i];
        if (s.x < W.cx - 90 || s.x > W.cx + VW + 90 || s.y < W.cy - 90 || s.y > W.cy + VH + 60) continue;
        const z3 = this.elec && Math.floor(W.t * 24 + i) & 1;
        this.rot(i === 9 ? "tail" : "body", s.c === 2 ? s : { x: s.x, y: s.y + hv(i), a: s.a }, z3 ? rgb(0.5, 0, 0, 1) : m2);
        if (this.elec || i % 3 === 0) light2(s.x, s.y, 60, [0.5, 1, 0.95], this.elec ? 0.95 : 0.35);
        if (this.elec && Math.random() < 0.3) {
          const a = rnd(TAU);
          part(s.x + Math.cos(a) * 18, s.y + Math.sin(a) * 16, Math.cos(a) * 60, Math.sin(a) * 60, 0.18, hex(pick(["#ffffff", "#7cf4ec", "#f8f07c"])), 4, 0, 2);
        }
        if (s.op > W.t) {
          const X6 = s.x - W.cx, Y6 = s.y + hv(i) + 16 - W.cy;
          rect(X6 - 9, Y6 - 1, 18, 3, GOLD3, EM);
          rect(X6 - 6, Y6 + 2, 12, 1, HOT, EMA(0.8));
          light2(s.x, s.y + 20, 70, [1, 0.8, 0.35], 0.9);
        }
      }
      const fast = ["pass", "dive", "leap", "aim", "weave", "swit"].includes(this.st) && this.q === 3;
      this.jw = clamp((this.jw || 0) + (fast ? 0.14 : -0.1), 0, 1);
      if (this.y < W.cy + VH + 70 && this.y > W.cy - 90) {
        this.rot(this.jw > 0.7 ? "bite" : this.jw > 0.3 ? "mid" : "head", { x: this.x, y: this.y + hv(-1), a: this.ang }, m2);
        if (this.y < this.fY + 10) light2(this.x + Math.cos(this.ang) * 60, this.y + Math.sin(this.ang) * 60, 150, [1, 0.95, 0.75], 1.3, 40);
      }
    }
  });
  delete B3.prototype.p_double;

  // web/src/cine.js
  var C4 = {
    act: {},
    cam: null,
    sea: null,
    rise: 0,
    riseT: 0,
    fall: 0,
    fallT: 0,
    ox: 0,
    oy: 0,
    t: 0,
    reset(soft) {
      this.act = {};
      this.cam = null;
      W.cam.cine = null;
      if (!soft) {
        this.rise = this.riseT = this.fall = this.fallT = 0;
        W.seaK = void 0;
        this.sea = null;
      }
      const p = W.P;
      if (p) p.hide = 0;
    },
    org() {
      const p = W.P;
      this.ox = p.x;
      this.oy = p.y;
    },
    /** 배우 등장·위치·동작. s: 시트 이름(kid, mom, granny…), n: 동작 */
    put(o) {
      var _a, _b;
      const a = (_a = this.act)[_b = o.id] ?? (_a[_b] = { t: rnd(1), x: 0, y: 0, f: 1, n: "idle", s: o.id, al: 1 });
      for (const k in o) if (k !== "x" && k !== "y") a[k] = o[k];
      if (o.x !== void 0) a.x = this.ox + o.x;
      if (o.y !== void 0) a.y = this.oy + o.y;
      else if (a.y === 0 || o.gy) {
        const g2 = ground(a.x, this.oy - 80, 600);
        a.y = g2 ?? this.oy;
        a.fv = 0;
      }
      a.to = void 0;
      if (o.s === "granny" && !a.fromS && !o.free && (o.n || "idle") === "idle") {
        const q = W.ents.find((e) => e.t === "stall" && Math.abs(e.x - a.x) < 150 && Math.abs(e.y - a.y) < 40);
        if (q) {
          a.fromS = 1;
          const to = a.x, f2 = a.f;
          a.x = q.x;
          a.to = to;
          a.v = 78;
          a.mn = a.n = "walk";
          a.nx = "idle";
          a.nf = f2;
          a.f = sgn(to - a.x) || f2;
        }
      }
      return a;
    },
    go(o) {
      const a = this.act[o.id];
      if (!a) return;
      a.to = this.ox + o.x;
      a.v = o.v || (o.run ? 120 : 46);
      a.mn = o.n || (o.run ? "run" : "walk");
      a.nx = o.then || "idle";
      a.f = sgn(a.to - a.x) || a.f;
      a.n = a.mn;
      if (o.ty !== void 0) a.ty = this.oy + o.ty;
    },
    busy(id) {
      return id === true ? Object.values(this.act).some((a) => a.to !== void 0) : this.act[id]?.to !== void 0;
    },
    pan(o) {
      const c = W.cam;
      this.cam = { x0: c.x + VW / 2, y0: c.y + VH / 2, x1: (o.abs ? 0 : this.ox) + (o.x || 0), y1: (o.abs ? 0 : this.oy) + (o.y ?? -60), z0: c.zz || 1, z1: o.z || 1, t: 0, d: o.t ?? 2 };
      c.cine = this.cam;
    },
    step(dt) {
      this.t += dt;
      for (const k in this.act) {
        const a = this.act[k];
        a.t += dt;
        if (a.to !== void 0) {
          const d = a.to - a.x, s = a.v * dt;
          if (Math.abs(d) <= s) {
            a.x = a.to;
            a.to = void 0;
            a.n = a.nx;
            if (a.nf) a.f = a.nf;
          } else a.x += sgn(d) * s;
          if (a.ty !== void 0) a.y = damp(a.y, a.ty, 3, dt);
        }
        if (!a.free && !a.vy && a.ty === void 0 && !a.front) {
          const g2 = ground(a.x, a.y - 30, 900);
          if (g2 !== null) {
            if (g2 > a.y + 1.5) {
              a.fv = Math.min(420, (a.fv || 0) + 900 * dt);
              a.y += a.fv * dt;
              if (a.y >= g2) {
                if (a.fv > 150) fx("dust", a.x, g2 - 2, { d: 0.3 });
                a.y = g2;
                a.fv = 0;
              }
            } else {
              a.y = g2 < a.y - 9 ? Math.max(g2, a.y - 170 * dt) : damp(a.y, g2, 20, dt);
              a.fv = 0;
            }
          }
        }
        if (a.vy) {
          a.y += a.vy * dt;
          if (a.ay) a.vy += a.ay * dt;
        }
        if (a.vx) a.x += a.vx * dt;
        if (a.fd !== void 0) a.al = damp(a.al, a.fd, 2.4, dt);
        if (a.vr) a.r = (a.r || 0) + a.vr * dt;
      }
      if (this.sea) {
        const s = this.sea;
        s.t += dt;
        const k = clamp(s.t / s.d, 0, 1);
        W.seaK = lerp(s.a, s.b, k * k * (3 - 2 * k));
        if (k >= 1 && !s.keep) this.sea = null;
      }
      this.rise = damp(this.rise, this.riseT, 0.8, dt);
      this.fall = damp(this.fall, this.fallT, 0.8, dt);
      if (this.rise > 0.05) {
        if (Math.random() < this.rise * 0.9) part(W.cam.x + rnd(VW), W.cam.y + VH + 4, rnd(-12, 12), -rnd(120, 320), rnd(1, 2), hex(["#a8ecd8", "#f4fff4", "#5cc0b8"][Math.random() * 3 | 0]), 0, -20, rnd(1, 3));
        shake(0.05 * this.rise);
      }
      if (this.fall > 0.05) {
        for (let i = 0; i < 2; i++) if (Math.random() < this.fall) part(W.cam.x + rnd(VW), W.cam.y - 4, rnd(-6, 6), rnd(160, 340), 1.6, hex(["#a8ecd8", "#f4fff4", "#8cd8d8"][Math.random() * 3 | 0]), 0, 60, rnd(1, 3));
      }
    },
    draw(front) {
      const L = Object.values(this.act).filter((a) => !!a.front === !!front);
      for (const a of L) {
        if (a.al < 0.02) continue;
        const x = a.x - W.cx, y = a.y - W.cy;
        const c = a.c ? hex(a.c, 0) : WHITE;
        if (a.sp) {
          const [at3, n3] = a.sp, q2 = nf(at3, n3);
          sprR(at3, n3, Math.floor(a.t * (a.fps || 8)) % q2, x, y + (a.bob ? Math.sin(a.t * 2) * a.bob : 0), a.r || 0, a.k || 1, c, a.em ? EM : a.al < 0.98 ? AL(a.al) : M0);
          if (a.lt) light2(a.x, a.y, a.lt, [1, 0.8, 0.5], 0.9);
          continue;
        }
        const wt = W.th.water && a.s !== "hero" && { idle: "tread", walk: "swim", run: "swim" }[a.n];
        const at2 = a.s === "hero" ? "hero" : "act", n2 = wt && D.at.act[a.s + "_" + wt] ? a.s + "_" + wt : at2 === "hero" ? D.at.hero[a.n] ? a.n : a.n + "_k" : D.at.act[a.s + "_" + a.n] ? a.s + "_" + a.n : a.s + "_idle", q = nf(at2, n2), w = a.to !== void 0;
        let i;
        if (w) {
          const st = /run/.test(n2) ? a.s === "kid" || a.s === "cs0" ? 45 : 72 : a.s === "kid" || a.s === "cs0" ? 30 : 49;
          i = Math.floor(a.x / st * q * sgn(a.x - (a.px ?? a.x) || 1));
          i = Math.floor((a.dist = (a.dist || 0) + Math.abs(a.x - (a.px ?? a.x))) / st * q) % q;
        } else i = a.fr !== void 0 ? a.fr : a.once ? Math.min(q - 1, Math.floor(a.t / a.once * q)) : Math.floor(a.t / (a.lp || (/idle|sit|up|set|kneel/.test(n2) ? 2.1 : 1.2)) * q) % q;
        a.px = a.x;
        if (wt && !a.free) a.wy = 8 + Math.sin(this.t * 1.7 + a.x) * 2;
        else a.wy = 0;
        if (!a.free && !a.nosh) shadow(a.x, a.y, a.s === "kid" ? 9 : 13, 0.9 * a.al);
        if (a.r || a.k) sprR(at2, n2, i, x, y, a.r || 0, a.k || 1, c, a.al < 0.98 ? AL(a.al) : M0);
        else spr(at2, n2, i, x, y - (a.wy || 0), a.f < 0 ? 1 : 0, c, a.al < 0.98 ? AL(a.al) : M0);
        if (a.rope) {
          const b = this.act[a.rope] || { x: this.ox + (a.rx || 0), y: this.oy + (a.ry || -400) };
          this.cord(a.x + a.f * 7, a.y - 24, b.x + (b.f || 0) * 3, b.y - (b.s ? 24 : 0), a.tight ?? 0.04);
        }
      }
    },
    /** 생명줄: 두 가닥으로 꼰 밧줄. 팽팽할수록 덜 처지고, 떨린다 */
    cord(x0, y0, x1, y1, sag = 0.05, pts) {
      const P = pts || [[x0, y0], [x1, y1]], a = hex("#5c3a24"), b = hex("#f0dcae"), d = hex("#c09058");
      let L = 0;
      for (let j = 1; j < P.length; j++) {
        const [ax, ay] = P[j - 1], [bx, by] = P[j], l = Math.hypot(bx - ax, by - ay);
        if (Math.max(ax, bx) < W.cx - 20 || Math.min(ax, bx) > W.cx + VW + 20) {
          L += l;
          continue;
        }
        const n2 = Math.max(2, Math.ceil(l / 3));
        let px2, py2;
        for (let i = 0; i <= n2; i++) {
          const t = i / n2, u = L + l * t, X6 = lerp(ax, bx, t) - W.cx, Y6 = lerp(ay, by, t) + (pts ? 0 : Math.sin(t * Math.PI) * l * sag) + Math.sin(u * 0.05 - W.t * 7) * 0.9 - W.cy;
          if (i) {
            line(px2, py2 + 1, X6, Y6 + 1, a, M0, 3);
            line(px2, py2, X6, Y6, Math.floor(u / 3) & 1 ? b : d, rgb(0, 0.35, 0, 1), 2);
          }
          px2 = X6;
          py2 = Y6;
        }
        L += l;
      }
    },
    /** 거꾸로 솟는 물기둥. 하늘까지 이어지고, 안쪽 물결이 위로 흐른다 */
    drawSea() {
      const k = this.rise;
      if (k < 0.03) return;
      const y0 = this.oy - W.cy + 30, cols = [["#0c3450", "#14586c", "#2c8890", "#5cc0b8", "#a8ecd8", "#f4fff4"]][0].map((c) => hex(c));
      for (let c = 0; c < 7; c++) {
        const wx = this.ox + [-420, -250, -70, 120, 300, 470, 650][c] + (this.sx || 0), px2 = 0.72 + 0.05 * (c % 3), X6 = wx - W.cx * px2 - (1 - px2) * (this.ox - VW / 2) + Math.sin(this.t * 0.4 + c * 2) * 10, w0 = (24 + c * 37 % 5 * 9) * Math.min(1, k * 1.3);
        if (X6 < -90 || X6 > VW + 90) continue;
        const top2 = lerp(y0, -30, clamp(k * 1.6 - 0.1 * (c % 4), 0, 1));
        const N4 = 11;
        for (let y = y0; y > top2; y -= 3) {
          const u = (y0 - y) / Math.max(1, y0 + 30), fr = Math.sin(y * 0.21 + this.t * 9 + c * 2) * 1.6 + Math.sin(y * 0.083 - this.t * 6 + c) * 2.6, w = w0 * (0.5 + 1.5 * Math.abs(u - 0.42) ** 1.7 + (u < 0.16 ? (0.16 - u) ** 1.4 * 16 : 0)) + fr, xx = X6 + Math.sin(y * 0.013 + c + this.t * 0.7) * 13, sw = w * 2 / N4;
          for (let j = 0; j < N4; j++) {
            const q = (j + 0.5) / N4 * 2 - 1, z3 = Math.sqrt(1 - q * q), f2 = y + this.t * (210 + 60 * z3), v = z3 * 1.5 + Math.sin(f2 * 0.045 + j * 1.9 + c) * 0.75 + Math.sin(f2 * 0.13 - j * 2.7 + c * 3) * 0.6 + (q < -0.3 ? 0.7 : q > 0.5 ? -0.7 : 0);
            const k2 = v > 2.35 ? 5 : v > 1.75 ? 4 : v > 1.05 ? 3 : v > 0.35 ? 2 : 1;
            rect(Math.round(xx - w + j * sw), y, Math.ceil(sw) + 1, 3, cols[k2], AL(j === 0 || j === N4 - 1 ? 0.72 : 0.96));
          }
          if ((y + (this.t * 200 | 0)) % 23 < 3) {
            rect(xx - w - 3 - y * 7 % 5, y, 2, 2, cols[5], AL(0.8));
            rect(xx + w + 1 + y * 11 % 6, y, 2, 2, cols[4], AL(0.7));
          }
        }
        for (let i = 0; i < 9; i++) {
          const a = this.t * 3 + i * 1.3 + c;
          rect(X6 + Math.cos(a) * w0 * 1.9 - 4, y0 - 4 - Math.abs(Math.sin(a * 1.7)) * 14, 8, 5, cols[i % 2 ? 5 : 4], AL(0.85));
        }
        light2(wx, this.oy - 60, 120, [0.4, 0.9, 0.9], 0.35 * k);
      }
    }
  };
  W.C = C4;

  // web/src/rope.js
  var N3 = { "4a": 1, "4e": 1, "4i": 1, "4b": 1, "4k": 1, "4f": 1, "4j": 1, "4d": 1, "4g": 2, "4c": 2, "4l": 3, "4h": 3 };
  var FL = ["#d8503c", "#f0c048", "#4c9cb8", "#f4ecd8", "#6cb068"].map((c) => hex(c));
  var COL = [null, "#b8a480", "#8ca0a8"];
  function trace(x0, y0, x1, y1) {
    const w = W.lv.w, h3 = W.lv.h, S3 = (x, y) => at(x, y) === 1, n2 = w * h3, hg = new Uint8Array(n2);
    for (let x = 0; x < w; x++) {
      let k = 14;
      for (let y = h3 - 1; y >= 0; y--) {
        const c = at(x, y);
        k = c === 1 || c === 2 ? 0 : Math.min(14, k + 1);
        hg[y * w + x] = k;
      }
    }
    const ok = (x, y) => x > 0 && y > 2 && x < w - 1 && y < h3 - 1 && !S3(x, y) && !S3(x, y - 1) && !S3(x - 1, y) && !S3(x + 1, y), pen = (i) => {
      const k = hg[i];
      return k < 2 ? 5 : k === 2 ? 1.6 : k < 6 ? 0 : k < 10 ? 0.5 : 1.3;
    };
    const near2 = (x, y) => {
      for (let r3 = 0; r3 < 9; r3++) for (let a = -r3; a <= r3; a++) for (const [p, q] of [[x + a, y - r3], [x + r3, y + a], [x - r3, y + a], [x + a, y + r3]]) if (ok(p, q)) return q * w + p;
      return -1;
    };
    const s = near2(x0, y0), e = near2(x1, y1);
    if (s < 0 || e < 0) return null;
    const g2 = new Float32Array(n2).fill(1e9), fr = new Int32Array(n2).fill(-1), H3 = [], K3 = [];
    const push = (i, k) => {
      let c = H3.length;
      H3.push(i);
      K3.push(k);
      while (c) {
        const p = c - 1 >> 1;
        if (K3[p] <= k) break;
        H3[c] = H3[p];
        K3[c] = K3[p];
        c = p;
      }
      H3[c] = i;
      K3[c] = k;
    }, pop = () => {
      const r3 = H3[0], i = H3.pop(), k = K3.pop(), m2 = H3.length;
      if (m2) {
        let c = 0;
        for (; ; ) {
          let q = 2 * c + 1;
          if (q >= m2) break;
          if (q + 1 < m2 && K3[q + 1] < K3[q]) q++;
          if (K3[q] >= k) break;
          H3[c] = H3[q];
          K3[c] = K3[q];
          c = q;
        }
        H3[c] = i;
        K3[c] = k;
      }
      return r3;
    };
    const ex = e % w, ey = e / w | 0;
    g2[s] = 0;
    push(s, 0);
    const dn = new Uint8Array(n2);
    while (H3.length) {
      const i = pop();
      if (dn[i]) continue;
      dn[i] = 1;
      if (i === e) break;
      const x = i % w, y = i / w | 0;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
        if (!a && !b) continue;
        const X6 = x + a, Y6 = y + b;
        if (!ok(X6, Y6) || a && b && (!ok(X6, y) || !ok(x, Y6))) continue;
        const j = Y6 * w + X6, v = g2[i] + Math.hypot(a, b) * (1 + pen(j));
        if (v < g2[j]) {
          g2[j] = v;
          fr[j] = i;
          push(j, v + Math.hypot(ex - X6, ey - Y6));
        }
      }
    }
    if (!dn[e]) return null;
    const o = [];
    for (let i = e; i >= 0; i = fr[i]) o.push([(i % w + 0.5) * TS, ((i / w | 0) + 0.5) * TS]);
    return o.reverse();
  }
  var clear = (a, b) => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n2 = Math.ceil(d / 7);
    for (let i = 0; i <= n2; i++) {
      const t = i / n2, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t), s = Math.sin(t * Math.PI) * d * 0.09;
      for (const q of [-6, s + 7]) if (at(Math.floor(x / TS), Math.floor((y + q) / TS)) === 1) return false;
    }
    return true;
  };
  function rope(id) {
    const n2 = N3[id];
    if (!n2) return null;
    const E = W.lv.E, s = (id === "4a" ? E.find((e) => e.t === "house") : null) || E.find((e) => e.t === "start"), x = E.filter((e) => e.t === "exit").sort((a, b) => Math.abs(b.x - s.x) - Math.abs(a.x - s.x))[0];
    if (!s || !x) return null;
    const P = trace(s.x / TS | 0, (s.y / TS | 0) - 3, x.x / TS | 0, (x.y / TS | 0) - 3);
    if (!P) return null;
    const K3 = [id === "4a" ? [s.x + 34, s.y - 30] : P[0]];
    let i = 0;
    while (i < P.length - 1) {
      let j = i + 1;
      for (let k = i + 2; k < P.length && k - i <= 15; k++) if (clear(K3[K3.length - 1], P[k])) j = k;
      i = j;
      K3.push([...P[i]]);
    }
    if (id !== "4a") K3.unshift([K3[0][0] - 260, K3[0][1] - 10]);
    const l = K3[K3.length - 1];
    K3.push([l[0] + (l[0] > s.x ? 260 : -260), l[1] - 6]);
    const L = [0];
    for (let i2 = 1; i2 < K3.length; i2++) L.push(L[i2 - 1] + Math.hypot(K3[i2][0] - K3[i2 - 1][0], K3[i2][1] - K3[i2 - 1][1]));
    const flag = id === "4e" || id === "4d";
    const Y6 = (i2, o) => K3[i2][1] + Math.sin(W.t * 1.25 + i2 * 1.7) * 2.6 + o;
    const pt = (i2, t, o) => {
      const d = L[i2 + 1] - L[i2];
      return [lerp(K3[i2][0], K3[i2 + 1][0], t), lerp(Y6(i2, o), Y6(i2 + 1, o), t) + Math.sin(t * Math.PI) * d * (0.055 + 0.02 * Math.sin(W.t * 0.9 + i2)) + Math.sin(t * 9 - W.t * 2.1 + i2) * 1.1];
    };
    return { t: "rope", x: K3[0][0], y: K3[0][1], K: K3, step() {
    }, draw() {
      const a = W.cx - 40, b = W.cx + VW + 40, ink = hex("#2c1c18");
      for (let c = n2 - 1; c >= 0; c--) {
        const o = c * 9 * (c & 1 ? 1 : -1) * 0.8, lt = c ? hex(COL[c]) : hex("#f4e2b4"), dk = c ? hex("#5c5448") : hex("#b8804c");
        for (let i2 = 0; i2 < K3.length - 1; i2++) {
          const x0 = Math.min(K3[i2][0], K3[i2 + 1][0]), x1 = Math.max(K3[i2][0], K3[i2 + 1][0]);
          if (x1 < a || x0 > b || Math.max(K3[i2][1], K3[i2 + 1][1]) < W.cy - 60 || Math.min(K3[i2][1], K3[i2 + 1][1]) > W.cy + VH + 60) continue;
          const d = L[i2 + 1] - L[i2], m2 = Math.max(3, Math.ceil(d / 4));
          let [px2, py2] = pt(i2, 0, o);
          px2 -= W.cx;
          py2 -= W.cy;
          for (let q = 1; q <= m2; q++) {
            let [X6, Z] = pt(i2, q / m2, o);
            X6 -= W.cx;
            Z -= W.cy;
            if (X6 > -8 && X6 < VW + 8) {
              line(px2, py2 + 1, X6, Z + 1, ink, M0, c ? 2 : 4);
              line(px2, py2, X6, Z, ((L[i2] + d * q / m2) / 4 | 0) & 1 ? lt : dk, rgb(0, 0.3, 0, 1), c ? 1 : 2);
            }
            if (!c && flag && q % 6 === 3) {
              const f2 = FL[(i2 * 7 + q / 6 | 0) % 5], sw = Math.sin(W.t * 2.4 + q * 0.5 + i2) * 2;
              for (let r3 = 0; r3 < 9; r3++) rect(Math.round(X6 - (4.5 - r3 * 0.5) + sw * r3 / 9), Math.round(Z + 2 + r3), Math.max(1, Math.round(9 - r3)), 1, f2);
            }
            px2 = X6;
            py2 = Z;
          }
        }
      }
      for (let i2 = id === "4a" ? 0 : 1; i2 < K3.length - 1; i2++) {
        const X6 = K3[i2][0] - W.cx, Z = Y6(i2, 0) - W.cy;
        if (X6 < -30 || X6 > VW + 30 || Z < -40 || Z > VH + 40) continue;
        if (i2 || id !== "4a") {
          line(X6, Z - 13, X6, Z, hex("#c09058"), M0, 2);
          spr("misc", "taewak", 0, Math.round(X6), Math.round(Z - 20 + Math.sin(W.t * 1.25 + i2 * 1.7 + 0.4)));
        }
        for (const [u, v, w_, h3] of [[-4, -3, 8, 6], [-6, -1, 3, 3], [3, -1, 3, 3]]) {
          rect(X6 + u - 1, Z + v - 1, w_ + 2, h3 + 2, ink);
          rect(X6 + u, Z + v, w_, h3, hex("#f4e2b4"));
        }
        rect(X6 - 2, Z - 3, 1, 6, hex("#b8804c"));
        rect(X6 + 1, Z - 3, 1, 6, hex("#b8804c"));
        light2(K3[i2][0], Y6(i2, 0) - 14, 46, [1, 0.8, 0.5], 0.35);
      }
      const T5 = L[L.length - 1];
      for (let u = W.t * 120 % 260; u < T5; u += 260) {
        let i2 = 0;
        while (i2 < L.length - 2 && L[i2 + 1] < u) i2++;
        if (Math.abs(K3[i2][0] - W.cx - VW / 2) > VW) continue;
        for (let q = 0; q < 7; q++) {
          const v = u - q * 5;
          if (v < L[i2]) break;
          const [X6, Z] = pt(i2, (v - L[i2]) / (L[i2 + 1] - L[i2]), 0);
          rect(Math.round(X6 - W.cx) - 1, Math.round(Z - W.cy) - 1, 3, 2, hex("#fff8d8"), EMA(1 - q / 7));
          if (!q) light2(X6, Z, 52, [1, 0.9, 0.6], 0.9);
        }
      }
    } };
  }

  // web/src/film.js
  var el = null;
  var css = (e, s) => {
    Object.assign(e.style, s);
    return e;
  };
  var FILM = {
    on: 0,
    v: null,
    pre(n2) {
      if (!FILM.c || FILM.c.n !== n2) FILM.c = { n: n2, p: fetch(`assets/film_${n2}.webm`).then((r3) => {
        if (!r3.ok) throw 0;
        return r3.blob();
      }), s: A.load("s_film_" + n2, `assets/film_${n2}.ogg`) };
      return FILM.c;
    },
    async play(n2, caps, done) {
      if (FILM.on) return;
      FILM.on = 1;
      let end = 0;
      const bg = A.want;
      const box = css(document.createElement("div"), { position: "fixed", inset: 0, background: "#000", zIndex: 5, overflow: "hidden", opacity: 0, transition: "opacity .45s" });
      const v = css(document.createElement("video"), { width: "100%", height: "100%", objectFit: "cover", display: "block" });
      v.muted = true;
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      const cap = css(document.createElement("div"), { position: "absolute", left: "8%", right: "8%", bottom: "9%", textAlign: "center", color: "#fff6e0", font: "min(5.6vh,2.7vw) G14,sans-serif", lineHeight: 1.55, whiteSpace: "pre-line", textShadow: "0 0 14px rgba(2,8,18,.95),0 2px 4px rgba(2,8,18,.9)", opacity: 0, transition: "opacity .5s" });
      const sk = css(document.createElement("div"), { position: "absolute", right: "4%", top: "5%", padding: "10px 16px", color: "#fff6e0", font: "min(4.4vh,2.1vw) G11,sans-serif", opacity: 0, transition: "opacity .3s", background: "rgba(6,12,22,.55)" });
      sk.textContent = "\uB118\uAE30\uAE30";
      const sh2 = css(document.createElement("div"), { position: "absolute", left: 0, right: 0, bottom: 0, height: "34%", background: "linear-gradient(transparent,rgba(2,8,18,.5))" });
      box.append(v, sh2, cap, sk);
      document.body.appendChild(box);
      el = box;
      let src2 = null, url = "";
      const fin = () => {
        if (end) return;
        end = 1;
        FILM.skip = null;
        clearInterval(iv);
        box.style.opacity = 0;
        if (src2) {
          try {
            src2.g.gain.linearRampToValueAtTime(0, A.c.currentTime + 0.5);
            src2.s.stop(A.c.currentTime + 0.6);
          } catch (e) {
          }
        }
        setTimeout(() => {
          v.pause();
          v.removeAttribute("src");
          v.load();
          url && URL.revokeObjectURL(url);
          box.remove();
          el = null;
        }, 480);
        FILM.on = 0;
        FILM.c = null;
        delete A.b["s_film_" + n2];
        A.want = null;
        A.bgm(bg || null, 1.6);
        done();
      };
      FILM.skip = fin;
      let shown = 0;
      const show = (e) => {
        e.stopPropagation();
        e.preventDefault();
        sk.style.opacity = 1;
        shown = performance.now();
      };
      box.addEventListener("pointerdown", show);
      sk.addEventListener("pointerdown", (e) => {
        if (sk.style.opacity > 0 && shown) fin();
        else show(e);
        e.stopPropagation();
      });
      const vis = () => {
        if (document.hidden) {
          v.pause();
          A.c && A.c.suspend();
        } else {
          v.play().catch(() => {
          });
          A.c && A.c.resume();
        }
      };
      document.addEventListener("visibilitychange", vis);
      let last2 = -1, stall = 0;
      const iv = setInterval(() => {
        const t = v.currentTime, c = caps && caps.find((q) => t >= q[0] && t < q[0] + q[1]);
        if (c) {
          if (cap.textContent !== c[2]) cap.textContent = c[2];
          cap.style.opacity = 1;
        } else cap.style.opacity = 0;
        if (shown && performance.now() - shown > 2600) sk.style.opacity = 0;
        if (t === last2 && !document.hidden) {
          if ((stall += 0.1) > 6) fin();
        } else stall = 0;
        last2 = t;
        if (end) document.removeEventListener("visibilitychange", vis);
      }, 100);
      try {
        const c = FILM.pre(n2), b = await c.p;
        await c.s;
        if (end) return;
        url = URL.createObjectURL(b);
        v.src = url;
        v.onended = fin;
        v.onerror = fin;
        await v.play();
        box.style.opacity = 1;
        A.bgm(null, 0.8);
        const bf = A.b["s_film_" + n2];
        if (A.c && bf) {
          const s = A.c.createBufferSource();
          s.buffer = bf;
          const g2 = A.c.createGain();
          g2.gain.value = Math.max(S.o.bgm, 0) * 1;
          s.connect(g2).connect(A.m);
          s.start(0, Math.min(v.currentTime, 1));
          src2 = { s, g: g2 };
        }
      } catch (e) {
        fin();
      }
    }
  };

  // web/src/scene.js
  var FISH = { mack: ["\uACE0\uB4F1\uC5B4 \uB5BC", "\uC5EC\uB35F \uB9C8\uB9AC\uAC00 \uD769\uC5B4\uC838 \uC801\uC744 \uCAD3\uC544\uAC00 \uBB38\uB2E4", "\uB0A0\uC544\uB2E4\uB2C8\uB294 \uC801\uC774 \uB9CE\uC744 \uB54C \uBD80\uB974\uBA74 \uD3B8\uD558\uB2E4"], puffer: ["\uBCF5\uC5B4", "\uB358\uC9C4 \uC790\uB9AC\uC5D0\uC11C \uD06C\uAC8C \uD130\uC9C4\uB2E4", "\uAECD\uB370\uAE30\uB97C \uB450\uB978 \uC801\uC740 \uD55C \uBC29\uC5D0 \uBC97\uACA8\uC9C4\uB2E4"], eel: ["\uBC40\uC7A5\uC5B4", "\uC55E\uC744 \uAE38\uAC8C \uC9C0\uC9C4\uB2E4", "\uC816\uC740 \uC801\uC740 \uB450 \uBC30\uB85C \uC544\uD30C\uD55C\uB2E4"], jelly: ["\uD574\uD30C\uB9AC", "4\uCD08 \uB3D9\uC548 \uACF5\uACA9\uC744 \uB9C9\uACE0 \uB418\uB3CC\uB824 \uC9C0\uC9C4\uB2E4", "\uC704\uD5D8\uD560 \uB54C \uD3BC\uCE58\uBA74 \uB41C\uB2E4"], marlin: ["\uCCAD\uC0C8\uCE58", "\uBB34\uC801\uC73C\uB85C \uC801\uB4E4\uC744 \uAFF0\uB6AB\uACE0 \uC9C0\uB098\uAC04\uB2E4", "\uACF5\uC911\uC5D0\uC11C\uB3C4, \uC5F0\uD0C0 \uC911\uC5D0\uB3C4 \uC4F4\uB2E4"], whale: ["\uC0C8\uB07C \uACE0\uB798", "\uD654\uBA74\uC744 \uD1B5\uC9F8\uB85C \uB0B4\uB824\uCCD0 \uBAA8\uB450\uB97C \uB744\uC6B4\uB2E4", "\uD55C \uBC88\uC5D0 \uB9CE\uC774 \uBAB0\uB838\uC744 \uB54C \uBD80\uB978\uB2E4"] };
  var SC = {
    q: null,
    i: 0,
    t: 0,
    lb: 0,
    lbT: 0,
    say: null,
    cap: null,
    cg: null,
    blk: 0,
    blkT: 0,
    bt: null,
    done: null,
    act: [],
    title: 0,
    cr: null,
    run(list, done) {
      this.q = list;
      const fl = list.find((q) => q && q.film);
      if (fl) FILM.pre(fl.film);
      this.i = 0;
      this.t = 0;
      this.done = done;
      this.new = 1;
      this.say = null;
      this.cap = null;
      const p = W.P;
      this.lbB = 0;
      if (p) {
        C4.org();
        p.unhook();
        p.st = "cut";
        p.cut = {};
        p.vx = 0;
        p.atk = null;
        p.chg = 0;
        p.chR = 0;
        p.tn = 0;
        p.an = "";
        p.anim(p.gr ? "idle" : "fall", p.gr ? 1.9 : 0.42, 1);
        I.p = {};
      }
    },
    get on() {
      return !!this.q;
    },
    next() {
      this.i++;
      this.t = 0;
      this.new = 1;
      if (this.i >= this.q.length) this.fin();
    },
    fin() {
      const d = this.done;
      this.q = null;
      this.say = null;
      this.lbT = 0;
      const p = W.P;
      W.cam.focus = null;
      if (p && p.st === "cut" && !this.keep) {
        p.st = "free";
        p.cut = null;
      }
      this.act = this.act.filter((a) => a.stay);
      if (!this.keepC) C4.reset(1);
      this.keepC = 0;
      d && d();
    },
    skip() {
      if (!this.q) return;
      if (FILM.on) {
        FILM.skip && FILM.skip();
        return;
      }
      const g2 = this.g, FL3 = ["i1set", "toyard", "grown", "nextlv", "endset", "home", "tideout", "holdrise", "year1", "year2", "year3", "year4", "gotfish", "afterrest", "fishgame", "momgo"];
      this.say = null;
      this.cap = null;
      this.cg = null;
      this.fc_ = null;
      for (let k = this.i; k < this.q.length; k++) {
        const c = this.q[k];
        if (c.choice && !c.pre) {
          this.i = k;
          this.t = 0;
          this.new = 1;
          return;
        }
        if (k === this.i && !this.new && !c.credits) continue;
        if (c.fish) this.x({ skill: c.fish }, "skill", 1);
        if (c.note) g2.memo(c.note);
        if (c.goal !== void 0) g2.goal(c.goal);
        if (c.pose !== void 0 && !c.pose) W.P.pose = null;
        if (c.fn && FL3.includes(c.fn) && g2.fn[c.fn]) {
          g2.fn[c.fn](c);
          if (!this.q || ["toyard", "grown", "nextlv", "endset", "home"].includes(c.fn)) return;
        }
        for (const n2 of ["to", "skill", "bgm", "give", "tugfinal", "home", "credits", "clear", "title", "moonsink", "sink"]) if (c[n2] !== void 0) {
          this.x(c, n2, 1);
          if (!this.q) return;
          if (n2 === "credits") {
            this.i = k;
            this.new = 0;
            return;
          }
        }
      }
      if (W.P) W.P.pose = null;
      this.blkT = 0;
      this.bt = null;
      this.fin();
    },
    x(c, n2, sk) {
      const g2 = this.g;
      if (n2 === "to") {
        if (c.cg) return;
        this.q = null;
        this.say = null;
        this.lbT = 0;
        W.cam.focus = null;
        g2.goto(c.to);
      } else if (n2 === "skill") {
        if (!S.v.skO.includes(c.skill)) {
          S.v.skO.push(c.skill);
          const e = S.v.sk.indexOf(null);
          if (e >= 0) S.v.sk[e] = c.skill;
        }
      } else if (n2 === "bgm") A.bgm(c.bgm || null, 1.6);
      else if (n2 === "give") {
        S.v.coin += c.give;
        sfx("coin", 0.7);
        g2.note("\uBC1B\uC558\uB2E4", "\uC9C4\uC8FC " + c.give + "\uAC1C", "pearl");
      } else if (n2 === "tugfinal") g2.tugFinal();
      else if (n2 === "home") g2.goHome();
      else if (n2 === "credits") {
        this.cr = { t: 0 };
      } else if (n2 === "clear") g2.clear();
      else if (n2 === "sink") g2.sinkZ(sk);
      else if (n2 === "moonsink") {
        W.moonT = 1;
        if (sk) W.moonY = 60;
      } else if (n2 === "title" && !sk) this.title = 1e-3;
    },
    step(dt, adv2) {
      C4.step(dt);
      this.lbB = damp(this.lbB || 0, this.cap ? 1 : 0, 7, dt);
      this.lb = damp(this.lb, this.lbT, 6, dt);
      this.blk = damp(this.blk, this.blkT, this.blkT ? 5 : 3.4, dt);
      if (this.cg) this.cg.t += dt;
      for (const a of this.act) {
        a.t += dt;
        a.step && a.step(a, dt);
      }
      if (this.title > 0) {
        this.title += dt;
        if (this.title > 5.6) this.title = 0;
      }
      if (!this.q) return;
      const c = this.q[this.i], p = W.P, f2 = this.new;
      this.t += dt;
      this.new = 0;
      if (Array.isArray(c)) {
        if (f2) this.say = { w: c[0], s: c[1], n: 0, ls: null };
        const s = this.say;
        const b = Math.floor(s.n);
        s.n = Math.min(s.s.length, s.n + dt * (I.h.dash ? 200 : 30) * (",.\u2026?!".includes(s.s[b - 1]) ? 0.25 : 1));
        if (Math.floor(s.n) > b && b % 2 === 0) sfx(c[0] === "\uCC0C" ? "zzi" : "text", 0.25, c[0] === "\uCC0C" ? rnd(0.9, 1.25) : { \uC774\uB808: 1, \uD560\uB9E4: 0.7, \uB09A\uC2DC\uAFBC: 0.42, \uBB3C\uC228: 0.62, \uC5C4\uB9C8: 0.8 }[c[0]] || 0.85);
        W.zziF = c[0] === "\uCC0C" && s.n < s.s.length ? Math.floor(this.t * 9) % 2 : 0;
        if (adv2 && this.t > 0.08) {
          if (s.n < s.s.length) s.n = s.s.length;
          else {
            this.say = null;
            W.zziF = 0;
            this.next();
          }
        }
        return;
      }
      const keep2 = c.lb === void 0;
      if (c.lb !== void 0 && f2) this.lbT = c.lb;
      if (c.w !== void 0 && c.cap === void 0) {
        if (this.t >= c.w) this.next();
        return;
      }
      if (c.cap !== void 0) {
        if (f2) this.cap = { s: c.cap, t: 0 };
        this.cap.t += dt;
        const L = 0.9 + c.cap.length * 0.052;
        if (adv2 && this.cap.t < L) this.cap.t = L;
        else if (adv2 && this.cap.t > L || this.cap.t > L + 2.6 + (c.w || 0)) {
          this.cap = null;
          this.next();
        }
        return;
      }
      if (c.film) {
        if (f2) {
          this.fdn = 0;
          this.blkT = 1;
          this.blk = Math.max(this.blk, 0.6);
          FILM.play(c.film, c.caps, () => {
            this.fdn = 1;
          });
        }
        if (this.fdn) {
          this.blkT = 0;
          this.next();
        }
        return;
      }
      if (c.fish) {
        if (f2) {
          this.fc_ = { k: c.fish, t: 0 };
          sfx("win", 0.8);
          this.x({ skill: c.fish }, "skill");
        }
        this.fc_.t += dt;
        if (this.fc_.t > 1 && adv2) {
          this.fc_ = null;
          this.next();
        }
        return;
      }
      if (c.par) {
        for (const q of c.par) this.st1(q);
        this.next();
        return;
      }
      if (c.until !== void 0) {
        if (!C4.busy(c.until) || this.t > 9) this.next();
        return;
      }
      if (c.panw) {
        if (!C4.cam || C4.cam.t >= C4.cam.d) this.next();
        return;
      }
      if (c.black !== void 0) {
        if (f2) {
          this.blkT = 1;
          this.bt = c.black ? { s: c.black, t: 0, big: c.big } : null;
        }
        if (this.bt) this.bt.t += dt;
        if (this.t > (c.t || 2) + 0.4 || adv2 && this.t > 0.9) {
          this.bt = null;
          const n2 = this.q[this.i + 1];
          if (!n2 || n2.black === void 0) this.blkT = 0;
          this.next();
        }
        return;
      }
      if (c.cg) {
        if (f2) {
          this.cg = { n: c.cg, z0: c.z || 1, z1: c.to || 1, d: c.d || 10, t: 0, rain: c.rain, fx: c.fx, fy: c.fy, rd: 0 };
          this.g.loadCG(c.cg).then(() => this.cg && (this.cg.rd = 1));
          this.fl = 1;
        }
        if (this.cg.rd && this.t > 0.25) this.next();
        return;
      }
      if (c.walk !== void 0) {
        if (f2) p.cut = { to: p.x + c.walk * (c.abs ? 1 : 1), run: 0 };
        if (p.cut.to === void 0 || this.t > 4) this.next();
        return;
      }
      if (c.walkto) {
        if (f2) {
          const e = W.ents.find((q) => q.t === c.walkto);
          p.cut = { to: (e ? e.x : p.x) - 20, run: 1 };
        }
        if (p.cut.to === void 0 || this.t > 6) this.next();
        return;
      }
      if (c.walkrun) {
        if (f2) p.cut = { to: p.x + 130, run: 1 };
        if (p.cut.to === void 0 || this.t > 3) this.next();
        return;
      }
      if (c.choice) {
        if (f2) {
          this.ch = { o: c.choice, t: 0 };
          U.sel = 0;
        }
        this.ch.t += dt;
        return;
      }
      if (c.credits) {
        if (f2) this.x(c, "credits");
        this.cr.t += dt * (I.h.atk || I.h.jump ? 3.4 : 1);
        if (this.cr.t > CREDITS.length * 1.15 + 11) {
          this.cr = null;
          this.next();
        }
        return;
      }
      if (f2) {
        this.st1(c);
        if (c.cgoff) {
          this.cg = null;
        }
        if (c.hold !== void 0) {
          p.cut = { hold: c.hold || null, hl: c.hl, hd: c.hd };
          if (!c.hold) {
            p.cut = {};
            p.anim("idle", 1.3, 1);
          }
        }
        if (c.sfx) sfx(c.sfx, 0.8);
        if (c.shake) shake(c.shake);
        if (c.flash) W.flash = c.flash;
        if (c.focus !== void 0) W.cam.focus = c.focus === "boss" && W.B ? [W.B.x, W.B.y - W.B.h * 0.6] : null;
        if (c.roar && W.B) {
          W.B.anim("roar", 0.5, 1);
          sfx("roar", 1);
          shake(1);
          shock(W.B.x - W.cx, W.B.y - 60 - W.cy, 0.8);
        }
        if (c.moon) W.moonK = 1;
        if (c.drop) this.act.push({ a: "misc", n: c.drop, x: p.x + c.dx, y: p.y - 300, t: 0, vy: 0, gy: p.y - 9, step(a, dt2) {
          if (a.y < a.gy) {
            a.vy += 500 * dt2;
            a.y = Math.min(a.gy, a.y + a.vy * dt2);
            if (Math.random() < 0.6) part(a.x + rnd(-5, 5), a.y - 6, 0, -30, 0.5, hex("#a8ecd8"), 0, 300, 2);
            if (a.y === a.gy) {
              fx("splash", a.x, a.y, { d: 0.45, s: 1.6 });
              burst(a.x, a.y, 16, 170, hex("#a8ecd8"), { z: 2, life: 0.6 });
            }
          } else if (Math.random() < 0.05) part(a.x + rnd(-8, 8), a.y + 8, rnd(-6, 6), 0, 0.5, hex("#a8ecd8"), 0, 240);
        } });
        if (c.npc) this.act.push({ a: "npc", n: c.npc, x: p.x + c.dx, y: p.y, t: 0, flip: c.dx > 0, loop: 1 });
        if (c.pop) this.act.push({ pop: 1, t: 0 });
        for (const n2 of ["to", "skill", "bgm", "give", "tugfinal", "home", "clear", "title", "sink", "moonsink"]) if (c[n2] !== void 0 && !(n2 === "to" && c.cg)) {
          this.x(c, n2);
          if (!this.q) return;
        }
      }
      if (this.t > 0.02) this.next();
    },
    /** 무대 명령 하나 */
    st1(c) {
      const p = W.P;
      if (c.put) for (const o of [].concat(c.put)) C4.put(o);
      if (c.go) for (const o of [].concat(c.go)) C4.go(o);
      if (c.rm) for (const o of [].concat(c.rm)) delete C4.act[o];
      if (c.cam) c.cam === 1 ? (C4.cam = null, W.cam.cine = null) : C4.pan(c.cam);
      if (c.sea) C4.sea = { a: W.seaK ?? (W.th.sea || 0), b: c.sea.to, d: c.sea.t, t: 0, keep: 1 };
      if (c.rise !== void 0) C4.riseT = c.rise;
      if (c.fall !== void 0) C4.fallT = c.fall;
      if (c.org) C4.org();
      if (c.hero !== void 0) p.hide = !c.hero;
      if (c.face) p.face = c.face;
      if (c.pose !== void 0) p.pose = c.pose || null;
      if (c.goal !== void 0) this.g.goal(c.goal);
      if (c.note) this.g.memo(c.note);
      if (c.fn) this.g.fn[c.fn] && this.g.fn[c.fn](c);
      if (c.sfx2) sfx(c.sfx2, c.v || 0.8);
      if (c.sl) W.slowT = 0;
    },
    drawActs() {
      C4.draw(0);
      for (const a of this.act) if (a.n) {
        const n2 = nf(a.a, a.n);
        spr(a.a, a.n, a.loop ? Math.floor(a.t / 1.4 * n2) % n2 : 0, a.x - W.cx, a.y - W.cy, a.flip ? 1 : 0);
      }
    },
    drawCG() {
      const c = this.cg;
      if (!c || !c.rd) return null;
      const k = clamp(c.t / c.d, 0, 1), e = k * k * (3 - 2 * k), pan = (720 - VW) / 2;
      for (let i = 0; i < 3; i++) {
        const o = Math.round(-pan + lerp(-1, 1, e) * pan * (0.25 + 0.35 * i)), y = Math.round(VH - 290 + lerp(8, 0, e) * (i * 0.5) + 6);
        blit("cg" + i, o, y, 720, 290, 0, 0, 720, 290, 0, rgb(1, 1, 1, 0), EM);
      }
      if (this.act.some((a) => a.pop)) {
        const a = this.act.find((a2) => a2.pop), x = VW / 2 + 6, y = VH * 0.62 + (a.t < 0.35 ? lerp(20, -16, a.t / 0.35) : Math.sin(a.t * 3) * 2 + (a.t < 0.8 ? lerp(-16, 0, (a.t - 0.35) / 0.45) : 0));
        if (a.t < 0.1 && !a.s) {
          a.s = 1;
          sfx("splash", 0.8);
          sfx("zzi", 0.8);
        }
        sprR("misc", "zzi", W.zziF || 0, x, y, Math.sin(a.t * 2.4) * 0.14, 2, WHITE, EM);
        for (let i = 0; i < 3; i++) {
          const r3 = (a.t * 22 + i * 18) % 64;
          for (let j = 0; j < 40; j++) {
            const q = j / 40 * TAU;
            rect(x + Math.cos(q) * r3 * 1.6, VH * 0.66 + Math.sin(q) * r3 * 0.5, 2, 1, hex("#ffffff"), EMA(Math.max(0, 1 - r3 / 64) * 0.7));
          }
        }
      }
      const z3 = lerp(c.z0, c.z1, e);
      return { z: z3, fx: c.fx ? (c.fx - 0.5) * VW * (1 - 1 / z3) : 0, fy: c.fy ? -((c.fy - 0.5) * VH) * (1 - 1 / z3) : 0, rain: c.rain };
    },
    fishCard() {
      const c = this.fc_, k = c.k, w = VW, h3 = VH, a = clamp(c.t * 3, 0, 1), e = 1 - (1 - a) * (1 - a), q = FISH[k], bw = Math.min(400, w - 60), x = (w - bw) / 2, y = h3 / 2 - 62 + (1 - e) * 18;
      rect(0, 0, w, h3, K2.ink, AL(0.6 * a));
      rect(x, y, bw, 124, K2.ink, AL(0.95 * a));
      rect(x, y, bw, 1, K2.gold, AL(a));
      rect(x, y + 123, bw, 1, K2.gold, AL(a));
      const n2 = nf("gim", "f_" + k);
      sprR("gim", "f_" + k, Math.floor(c.t * 8) % n2, x + 62, y + 62 + Math.sin(c.t * 2) * 3, 0, 1.6 * e, WHITE, M0);
      text("\uC0C8 \uCE5C\uAD6C\uB97C \uB09A\uC558\uB2E4", x + 124, y + 10, K2.gold, "m", 0, null, a);
      text(q[0], x + 124, y + 24, K2.pap, "x", 0, null, a);
      [["\uAE38", q[1]], ["\uC2F8\uC6C0", q[2]], ["\uC5F0\uACC4", "\uB9C8\uBB34\uB9AC \uC77C\uACA9 \uBC14\uB85C \uB4A4\uC5D0 \uC4F0\uBA74 \uC808\uBC18 \uAC12\uC5D0 \uB354 \uC138\uB2E4"]].forEach(([t, s], i) => {
        const b = clamp(c.t * 2.2 - 0.5 - i * 0.35, 0, 1);
        text(t, x + 124, y + 54 + i * 18, K2.sea, "b", 0, null, b);
        text(s, x + 156, y + 54 + i * 18, K2.pap, "s", 0, null, b);
      });
      if (c.t > 1) text("\uB20C\uB7EC\uC11C \uACC4\uC18D", w / 2, y + 130, K2.dim, "m", 1, null, 0.6 + 0.4 * Math.sin(c.t * 4));
    },
    drawUI(dt) {
      const R2 = rect, w = VW, h3 = VH;
      if (this.lb > 0.01) {
        const q = Math.round(22 * this.lb);
        R2(0, 0, w, q, hex("#000000"));
        const qb = q + Math.round((this.lbB || 0) * 28);
        R2(0, h3 - qb, w, qb, hex("#000000"));
      }
      if (this.blk > 0.01) R2(0, 0, w, h3, hex("#03040a"), AL(this.blk));
      if (this.bt) {
        const b = this.bt, a = clamp((b.t - 0.3) * 2.2, 0, 1);
        b.s.split("\n").forEach((s2, i, l) => text(s2, w / 2, h3 / 2 - l.length * 11 + i * 22, K2.pap, b.big ? "x" : "l", 1, null, a));
      }
      if (this.cap) {
        const b = this.cap;
        b.s.split("\n").forEach((s2, i, l) => {
          const a = clamp((b.t - i * 0.75) * 1.8, 0, 1);
          text(s2, w / 2, h3 - (this.lbB > 0.3 ? 25 : 34) - (l.length - 1) * 9 + i * 19, K2.pap, "b", 1, hex("#05070e"), a);
        });
      }
      if (this.title > 0) {
        const t = this.title, a = clamp(t * 1.2, 0, 1) * clamp((5.6 - t) * 1.5, 0, 1);
        R2(0, 0, w, h3, hex("#04060e"), AL(0.55 * a));
        if (D.at.misc.logo) {
          spr("misc", "logo", 0, w / 2, h3 / 2 - 8, 0, WHITE, AL(a));
          text("\uBE44 \uC624\uBA74 \uBE68\uB798 \uAC77\uC5B4\uB77C", w / 2, h3 / 2 + 52, K2.pap, "l", 1, null, clamp(t - 1.6, 0, 1) * a);
        }
      }
      const s = this.say;
      if (s) {
        const bw = Math.min(430, w - 64), x = Math.round((w - bw) / 2), y = W.P && !W.P.hide && W.P.y - W.cy > h3 - 66 && this.g.mode === "play" ? 34 : h3 - 74;
        s.ls ?? (s.ls = wrap(s.s, bw - 34, "s"));
        R2(x, y, bw, 54, K2.ink, AL(0.93));
        R2(x, y, 2, 54, s.w === "\uCC0C" ? K2.gold : s.w === "\uC774\uB808" ? K2.sea : K2.ver);
        R2(x, y + 53, bw, 1, K2.line);
        if (s.w) {
          const nw = tw(s.w, "b");
          R2(x + 10, y - 8, nw + 14, 16, K2.ink);
          R2(x + 10, y + 7, nw + 14, 1, s.w === "\uCC0C" ? K2.gold : s.w === "\uC774\uB808" ? K2.sea : K2.ver);
          text(s.w, x + 17, y - 7, K2.pap, "b");
        }
        let n2 = Math.floor(s.n);
        s.ls.forEach((l, i) => {
          text(l.slice(0, Math.max(0, n2)), x + 17, y + 14 + i * 16, K2.pap, "s");
          n2 -= l.length;
        });
        if (s.n >= s.s.length) {
          const a = Math.sin(W.rt * 5) * 1.6;
          R2(x + bw - 15, y + 42 + a, 5, 1, K2.pap);
          R2(x + bw - 14, y + 43 + a, 3, 1, K2.pap);
          R2(x + bw - 13, y + 44 + a, 1, 1, K2.pap);
        }
      }
      if (this.fc_) this.fishCard();
      if (this.ch) {
        begin2();
        const o = this.ch.o, cw = 230;
        o.forEach(([l, k], i) => {
          const y = h3 / 2 - 20 + i * 30, x = (w - cw) / 2;
          const f2 = hot(x, y, cw, 24, () => {
            const c = this.ch;
            this.ch = null;
            this.g.choose(k);
          });
          R2(x, y, cw, 24, K2.ink, AL(0.94));
          R2(x, y + 23, cw, 1, f2 ? K2.ver : K2.line);
          if (f2) R2(x, y, 2, 24, K2.ver);
          text(l, w / 2, y + 5, f2 ? K2.pap : K2.dim, "b", 1);
        });
        if (this.ch.t > 0.25) nav();
      }
      if (this.cr) {
        const t = this.cr.t;
        R2(0, 0, w, h3, hex("#04060e"), AL(clamp((t - 1) * 0.4, 0, 0.62)));
        CREDITS.forEach((s2, i) => {
          const y = h3 + 20 + i * 21 - t * 24 + (t > CREDITS.length * 0.9 ? 0 : 0);
          if (y > -20 && y < h3 + 20) text(s2, w / 2, y, i === 0 || s2 === "\uD5C8\uD0DC\uD601" ? K2.pap : K2.dim, i === 0 ? "x" : s2 === "\uD5C8\uD0DC\uD601" ? "l" : "s", 1, hex("#05070e"), clamp(Math.min(y / 30, (h3 - y) / 30), 0, 1));
        });
      }
      if (this.q && !this.ch && !this.cr) {
        const x = w - 54, y = 6;
        text("\uB118\uAE30\uAE30 \u226B", x, y, K2.dim, "m", 0, null, 0.7);
        for (const [tx, ty] of I.taps) if (tx > w - 70 && ty < 24) {
          I.taps.length = 0;
          this.skip();
          return;
        }
        if (I.p.pause) {
          this.skip();
        }
      }
    }
  };

  // web/src/tense.js
  var [M1, M24, M34, M44, M54] = MIDS;
  var F = [
    [B1, { at: 0.3, q: ["tower", "dark"], fl: 0.06, s: "\uB4F1\uB300\uAC00 \uB9C8\uC9C0\uB9C9 \uBD88\uC744 \uC0BC\uD0A8\uB2E4" }],
    [B2, { at: 0.3, q: ["coins", "count"], fl: 0.06, s: "\uB0A8\uC740 \uBB3C\uAC74, \uC804\uBD80 \uB5A8\uC774!" }],
    [B3, { at: 0.3, q: ["swit", "aim"], fl: 0.06, s: "\uC774\uBC88 \uC5ED\uC740 \uC885\uC810\uC785\uB2C8\uB2E4" }],
    [B4, { at: 0.3, q: ["line", "sink"], fl: 0.06, s: "\uC228\uC774 \uB05D\uAE4C\uC9C0 \uCC28\uC624\uB978\uB2E4" }],
    [B5, { at: 0.32, q: ["drum", "halo"], fl: 0.215, s: "\uD558\uB098\uB9CC, \uB531 \uD558\uB098\uB9CC \uB354" }],
    [M1, { at: 0.24, q: ["cross", "leap"], fl: 0.05, s: "\uD615\uC81C\uAC00 \uB208\uC744 \uB9DE\uCD98\uB2E4" }],
    [M24, { at: 0.24, q: ["slide", "frost"], fl: 0.05, s: "\uBB38\uC774 \uB2EB\uD78C\uB2E4" }],
    [M34, { at: 0.24, q: ["twist", "dive"], fl: 0.05, s: "\uBC14\uB78C\uC774 \uD55C\uACF3\uC73C\uB85C \uBAA8\uC778\uB2E4" }],
    [M44, { at: 0.24, q: ["sew", "echo"], fl: 0.05, s: "\uC774\uBC88\uC5D4 \uC548 \uC838" }],
    [M54, { at: 0.24, q: ["orbit", "spin"], fl: 0.05, s: "\uC190\uB4E4\uC774 \uC804\uBD80 \uBED7\uB294\uB2E4" }]
  ];
  Object.defineProperty(Boss.prototype, "spd", { get() {
    const k = clamp(1 - this.hp / this.hpM, 0, 1);
    return ((this.ph > 1 ? 1.14 : 1) + k * 0.07 + (this.FQ ? 0.05 : 0)) * (S.v.diff === 0 ? 0.86 : S.v.diff === 2 ? 1.1 : 1);
  } });
  var off = (b) => {
    if (b.FQ) {
      b.FQ = null;
      b.arm = 0;
      W.dim = 0;
    }
  };
  for (const [C5, f2] of F) {
    const p = C5.prototype;
    p.F = f2;
    const step = p.step, brk = p.breakP, ph = p.phase, lose = p.lose, chk = p.chk, add2 = p.addPs;
    p.addPs = function(v, big2) {
      return add2.call(this, this.FQ && !big2 ? v * 0.3 : v, big2);
    };
    p.breakP = function() {
      off(this);
      return brk.call(this);
    };
    p.phase = function() {
      off(this);
      return ph.call(this);
    };
    p.lose = function() {
      off(this);
      return lose.call(this);
    };
    p.chk = function() {
      if (this.m) return chk.call(this);
      if (this.FQ) this.hp = Math.max(this.hp, this.hpM * f2.fl);
      else if (!this.fz && this.hp <= 0 && !this.dying && this.st !== "stun" && this.ph >= (this.th ? this.th.length + (C5 === B5 ? 0 : 1) : 1)) this.hp = this.hpM * f2.fl;
      return chk.call(this);
    };
    p.fury = function() {
      this.fz = 1;
      this.FQ = [...f2.q];
      this.fg = 0;
      this.go("fury");
      this.vx = 0;
      this.shut = 1;
      W.proj.length = 0;
      W.dim = 0.5;
      sfx("roar", 1, 0.72);
      sfx("heart", 1);
      shake(1);
      slow(0.3, 0.35);
      shock(this.x - W.cx, this.y - this.h * 0.5 - W.cy, 0.9);
      W.cb.toast(f2.s, 2);
      try {
        this.anim(this.a === "b2" ? "laugh" : this.a === "b5" ? "wide" : this.a === "b4" ? "kneel" : "roar", 0.5, 1);
      } catch (e) {
      }
    };
    p.step = function(dt) {
      if (!this.m && !this.dying && this.st !== "wait") {
        if (!this.fz && this.st === "idle" && this.hp < this.hpM * f2.at && this.ph >= (this.th ? this.th.length + (C5 === B5 ? 0 : 1) : 1) && !W.over) this.fury();
        if (this.st === "fury") {
          this.base(dt);
          if (this.s > 0.25) shake(0.22);
          if (Math.random() < 0.8) part(this.x + rnd(-70, 70), this.y - rnd(0, 90), rnd(-10, 10), -rnd(60, 190), 0.6, hex("#ff8060"), 4, -30, 2);
          if (this.s > 1.25) {
            this.shut = 0;
            this.go("idle");
            this.fg = 0.05;
          }
          return;
        }
        if (this.FQ) {
          if (!this.arm) this.arm = 0.45;
          W.dim = Math.max(W.dim || 0, 0.5);
          if (this.st === "idle") {
            this.base(dt);
            this.fg -= dt;
            if (this.fg <= 0) {
              const n2 = this.FQ.shift();
              if (n2) {
                this.n = void 0;
                this.i = 0;
                this.vx = 0;
                this.last = n2;
                (this.sn ?? (this.sn = /* @__PURE__ */ new Set())).add(n2);
                this.go(n2);
                this.fg = 0.3;
              } else {
                this.arm = 0;
                this.FQ = [];
                sfx("breath", 1, 0.7);
                this.ps = this.psM;
                this.breakP();
              }
            }
            return;
          }
        }
      }
      const o = this.st;
      step.call(this, dt);
      if (this.st === "idle" && o !== "idle" && this.cd > 0) this.cd *= lerp(1, 0.62, clamp(1 - this.hp / this.hpM, 0, 1));
      if (this.tH !== null && this.tH > 0 && this.tH < 0.26 && !this.dying) W.cam.z = Math.max(W.cam.z || 1, 1.014);
    };
  }
  var bt3 = 0;
  function tense(dt) {
    W.beat = damp(W.beat || 0, 0, 7, dt);
    const b = W.B, p = W.P;
    if (!p) return;
    const on5 = b && b.seen && !b.dying && !p.dead && !SC.on;
    let k = 0;
    if (on5) {
      k = Math.max(clamp((0.34 - p.hp / p.hpM) / 0.34, 0, 1), b.FQ ? 1 : clamp((0.3 - b.hp / b.hpM) / 0.3, 0, 1) * 0.7);
      if (b.can) k = 0;
    }
    A.rate(on5 ? 1 + 0.055 * k : 1);
    if (k <= 0.02) {
      bt3 = 0;
      return;
    }
    bt3 -= dt;
    if (bt3 <= 0) {
      bt3 = lerp(0.98, 0.5, k);
      W.beat = 0.45 + 0.55 * k;
      sfx("heart", 0.35 + 0.5 * k, 0.96 + 0.1 * k);
    }
  }

  // web/src/bossfx.js
  var okey = (b) => b.a === "hero" ? "m4" : b.a.slice(0, 2);
  var T4 = {
    b1: [["#f08c30", "#ffd070", "#fff0b8"], [1, 0.75, 0.35]],
    b2: [["#160a24", "#6c3c8c", "#e0a030"], [0.75, 0.45, 0.9]],
    b3: [["#1cb0c8", "#7cf4ec", "#f8f07c"], [0.4, 1, 1]],
    b4: [["#38c0b8", "#98ecd8", "#ffffff"], [0.4, 1, 0.9]],
    b5: [["#0a0812", "#c02c3c", "#e8dcc8"], [1, 0.92, 0.8]],
    m1: [["#58381e", "#8c6032", "#c09450"], [0.8, 0.55, 0.3]],
    m2: [["#74bcdc", "#b4e4f4", "#ffffff"], [0.6, 0.9, 1]],
    m3: [["#a0e0dc", "#f0563c", "#ffd048"], [1, 0.8, 0.5]],
    m4: [["#88a4d4", "#ff7464", "#ffffff"], [0.7, 0.8, 1]],
    m5: [["#7c1020", "#ff6458", "#c8d0dc"], [1, 0.35, 0.35]]
  };
  for (const k in T4) T4[k][0] = T4[k][0].map((c) => hex(c));
  var FL2 = rgb(1, 1, 0, 1);
  var tick = -1;
  var big = [];
  var piece = (o, x, y, vx2, vy2, s = 1) => W.fx.push({ a: "bfx", n: o + "_pc", fi: Math.floor(Math.random() * 6), x, y, t: 0, d: rnd(0.35, 0.75), f: 0, r: rnd(TAU), s: s * rnd(0.8, 1.3), vx: vx2, vy: vy2, g: o === "b4" || o === "b5" ? -40 : o === "m3" ? 60 : 420, vr: rnd(-9, 9), m: EM });
  FXH.fx = (n2, x, y, o) => {
    const k = W.fxo;
    if (!k) return false;
    const p = k + "_", A2 = D.at.bfx, l = T4[k][1];
    let m2 = null, s = o.s || 1;
    if (n2 === "dust" || n2 === "splash") {
      if (W.t !== tick) {
        tick = W.t;
        big = [];
      }
      if ((s >= 1.35 || n2 === "splash" && s >= 1.2) && !big.some((b) => Math.abs(b - x) < 96)) {
        big.push(x);
        m2 = "slam";
        s = clamp(s * 0.72, 0.8, 1.35);
      } else {
        m2 = "tr";
        s = clamp(s, 0.7, 1.3);
      }
    } else if (/^hit/.test(n2)) {
      m2 = "hit";
      if (o.c !== void 0) return void W.fx.push({ n: p + m2, a: "bfx", x, y, t: 0, d: 0.3, f: 0, r: 0, s: s * 0.9, c: o.c, m: FL2, l: o.l, lr: o.lr }) || true;
    } else if (n2 === "boom") {
      m2 = "boom";
      s *= 0.62;
    } else if (n2 === "parry") {
      m2 = "boom";
      s *= 0.8;
    } else if (n2 === "ring") {
      m2 = "hit";
      s *= 1.5;
    } else if (n2 === "cross") {
      m2 = "hit";
      s *= 1.3;
    } else if (/^sl_/.test(n2)) {
      m2 = "sl" + ({ f: "o" }[n2[3]] || n2[3]);
      if (o.f === void 0 && W.fxb) o.f = W.fxb.face < 0 ? 1 : 0;
    } else if (n2 === "th_r") {
      m2 = "sld";
      s *= 0.8;
    }
    if (!m2 || !A2[p + m2]) return false;
    const r3 = /^sl/.test(m2) ? 0 : o.r || 0;
    W.fx.push({ ...o, n: p + m2, a: "bfx", x, y, t: 0, d: Math.max(o.d || 0.26, m2 === "slam" ? 0.46 : m2 === "boom" ? 0.5 : m2 === "tr" ? 0.36 : 0.24), f: o.f || 0, r: r3, s, c: void 0, m: EM, l: o.l || m2 === "slam" ? l : void 0, vx: o.vx, vy: o.vy });
    return true;
  };
  FXH.burst = (x, y, n2, sp, o) => {
    const k = W.fxo;
    if (!k) return null;
    const c = Math.min(9, Math.ceil(n2 * 0.45));
    for (let i = 0; i < c; i++) {
      const a = o.dir == null ? rnd(TAU) : o.dir + rnd(-1, 1) * (o.spr ?? 3) / 2, v = sp * rnd(0.3, 1);
      piece(k, x, y, Math.cos(a) * v, Math.sin(a) * v);
    }
    return T4[k][0];
  };
  var SH2 = /* @__PURE__ */ new Set(["orb", "redorb", "ink", "bolt", "crum"]);
  FXH.shot = (q) => {
    const k = W.fxo;
    if (!k) return;
    q.fo = k;
    if ((q.a || "misc") === "misc" && (SH2.has(q.n || "redorb") || k === "m5" && q.n === "hookd")) {
      q.s = clamp((q.r || 5) / 6.4 * (q.n === "hookd" ? 1.2 : 1), 0.8, 1.9);
      q.a = "bfx";
      q.n = k + "_shot";
      q.rot = 0;
      q.spin = 0;
      q.c = void 0;
      q.l = T4[k][1];
      if (q.trail) q.trail = T4[k][0][0];
    }
  };
  FXH.wave = (e) => {
    if (!e.fo || !D.at.bfx[e.fo + "_wv"]) return false;
    const n2 = e.fo + "_wv";
    W.sprF("bfx", n2, Math.floor(e.s * 16) % nf("bfx", n2), e.x - W.cx, e.y - W.cy, e.d < 0 ? 1 : 0, (e.h || 20) / 24);
    light2(e.x, e.y - 10, 60, T4[e.fo][1], 0.7);
    return true;
  };
  FXH.pillar = (e, w, h3, q) => {
    const n2 = (e.fo || "") + "_pl";
    if (!D.at.bfx[n2]) return false;
    W.sprF("bfx", n2, Math.floor(e.s * 18) % nf("bfx", n2), e.x - W.cx, e.y - W.cy, 0, w / 14, h3 / 150, rgb(0, 0.6, 0, q));
    light2(e.x, e.y - 60, 120, T4[e.fo][1], q);
    return true;
  };
  var ARC = { "b1/slam": ["d", 44, -46, 1.1], "b2/gavel": ["d", 30, -54, 1.05], "m2/chop": ["d", 26, -52, 1.15], "m1/bite": ["o", 22, -32, 0.62], "m1/leap": ["d", 6, -26, 0.7], "m4/combo": ["d", 14, -26, 0.8], "m4/dash": ["o", 8, -24, 0.7], "m4/dive": ["d", 4, -20, 0.7], "m5/cut": ["d", 20, -42, 1], "m5/leap": ["d", 10, -40, 0.95], "m5/spin": ["o", 0, -36, 0.95], "b4/thrust": ["o", 26, -30, 0.8], "b4/leap": ["d", 6, -20, 0.8], "m3/dive": ["o", 10, -14, 0.9], "b4/taew": null };
  var wrap2 = (C5, f2) => {
    const o = C5[f2];
    if (!o) return;
    C5[f2] = function(...a) {
      const p = W.fxo, b = W.fxb;
      W.fxo = okey(this);
      W.fxb = this;
      const E = W.ents, n2 = new Set(E);
      try {
        return o.apply(this, a);
      } finally {
        for (const e of W.ents) if (e.fo === void 0 && !n2.has(e)) e.fo = okey(this);
        W.fxo = p;
        W.fxb = b;
      }
    };
  };
  var seen = /* @__PURE__ */ new Set();
  var all = (C5) => {
    for (let p = C5; p && p !== Object.prototype; p = Object.getPrototypeOf(p)) {
      if (seen.has(p)) continue;
      seen.add(p);
      for (const f2 of ["step", "breakP", "phase", "lose", "fury"]) if (Object.prototype.hasOwnProperty.call(p, f2)) wrap2(p, f2);
    }
  };
  var skin = (L) => {
    for (const C5 of [...L, ...MIDS]) all(C5.prototype);
    const a = Boss.prototype.atk;
    Boss.prototype.atk = function(b, k, o) {
      const r3 = ARC[okey(this) + "/" + this.st];
      if (r3 && (!this.aT || W.t - this.aT > 0.3)) {
        this.aT = W.t;
        const mc = okey(this) === "m4" && this.st === "combo";
        if (mc && this.i === 2) return a.call(this, b, k, o);
        const s = mc && this.i === 1 ? "u" : r3[0];
        fx("sl_" + s + "r", this.x + this.face * r3[1], this.y + r3[2], { d: 0.26, s: r3[3], l: T4[okey(this)][1], lr: 120 });
      }
      return a.call(this, b, k, o);
    };
  };

  // web/src/telltab.js
  var telltab_default = { "angler/tell/tell": [2, -46, 103, -2, 0, 0], "b1/dark/roar": [9, -54, 273, 0, 0, 0], "b1/dash/roar": [8, -56, 86, 0, 0, 0], "b1/slam/tellR": [8, -70, 112, 0, 0, 0], "b1/slamB/tellB": [-10, -80, 126, 0, 0, 1], "b2/gavel/sig1": [0, -84, 92, 0, 0, 0], "b4/breath/guard": [-114, -30, -64, -10, 3, 0], "b4/combo/tell1": [-2, -66, 88, -2, 0, 0], "b4/combo/tell1c": [-2, -66, 88, -2, 0, 0], "b4/combo/tell2": [-1, -66, 89, -2, 0, 0], "b4/combo/tellU": [-2, -66, 111, -2, 0, 0], "b4/leap/leap": [-18, -37, 18, 23, 0, 0], "b4/taew/tell2": [84, -40, 100, 0, 1, 0], "b4/thrust/tell2": [-4, -46, 79, -12, 0, 0], "b4/whirl/tell2": [-48, -54, 48, -8, 0, 1], "crab/tell/tell": [6, -30, 77, -2, 0, 0], "doll/tell/a1k/cut": [-4, -46, 73, -2, 0, 0], "doll/tell/a2k/cut": [-4, -46, 73, -2, 0, 0], "doll/tell/a3k/dash": [-2, -46, 101, -2, 0, 0], "eelg/tell/tell": [0, -46, 52, -2, 0, 0], "gal/tell/tell": [-2, -58, 90, -2, 0, 0], "gal/tell/tell2": [-2, -58, 90, -2, 0, 0], "goby/tell/tell/bite": [1, -28, 47, -2, 0, 0], "goby/tell/tell/leap": [-13, -60, 72, -2, 0, 0], "gull/dive/dive": [-12, -18, 12, 2, 3, 0], "gull/tell/tell": [-11, -15, 13, 5, 1, 0], "herm/tell/tell": [-13, -24, 59, 0, 0, 0], "hero/combo/a1k": [-4, -54, 81, -2, 0, 0], "hero/combo/a2k": [-4, -54, 81, -2, 0, 0], "hero/combo/a3k": [-2, -54, 99, -2, 0, 0], "hero/dash/a3k": [-14, -42, 26, -2, 0, 0], "hero/dive/flip": [-16, -28, 18, 16, 0, 0], "hero/hook/throw": [43, -34, 67, -10, 1, 0], "hero/sew/a3k": [-11, -42, 25, -2, 0, 0], "hooker/tell/tell/slash": [-4, -56, 82, -2, 0, 0], "hooker/tell/tell2/slash": [-4, -56, 82, -2, 0, 0], "m1a/bite/tell": [4, -54, 68, -2, 0, 0], "m1a/cross/tell": [-22, -46, 197, -2, 0, 0], "m1a/leap/tell": [-27, -43, 29, 5, 0, 0], "m1a/toss/tell": [-22, -46, 30, -2, 2, 0], "m1b/cross/tell": [-22, -46, 197, -2, 0, 0], "m1b/leap/tell": [-28, -43, 28, 5, 0, 0], "m2/chop/tell": [-5, -88, 104, 0, 0, 0], "m2/sweep/tellw": [-82, -46, 115, -6, 0, 0], "m3/dive/tell": [-36, -31, 44, 1, 0, 0], "m5/cut/tell": [-4, -74, 112, -2, 0, 0], "m5/leap/tell": [-33, -74, 35, 6, 0, 0], "m5/spin/tell": [-46, -66, 46, -6, 0, 1], "seah/tell/tell": [4, -34, 194, -8, 0, 0], "squid/tell/tell": [-10, -27, 73, 97, 1, 0], "sunf/slam/slam": [-26, -46, 26, 4, 3, 1], "turt/tell/tell": [7, -28, 68, -2, 0, 0], "urch/tell/tell": [-11, -26, 129, 0, 0, 0] };

  // web/src/tell.js
  var Q2 = ["#ffc83c", "#ff4a3c"].map((c) => hex(c));
  var H2 = ["#fff2b8", "#ffc8b8"].map((c) => hex(c));
  var INK5 = hex("#140a18");
  var PAP = hex("#fff8ea");
  var key2 = (m2) => (m2.boss ? m2.a : m2.t) + "/" + m2.st + "/" + m2.an + (!m2.boss && typeof m2.k === "string" ? "/" + m2.k : "");
  var strip = (x, y, w, h3, c, a) => {
    if (w > 0 && h3 > 0 && a > 0.01) rect(x, y, w, h3, c, EMA(Math.min(1, a * 1.22)));
  };
  function zone(x, y, w, h3, k, red, o = {}) {
    const X6 = Math.round(x - W.cx), Y6 = Math.round(y - W.cy);
    w = Math.round(w);
    h3 = Math.round(h3);
    if (X6 > VW || X6 + w < 0 || w < 3 || h3 < 3) return;
    k = clamp(k, 0, 1);
    const c = Q2[red ? 1 : 0], hi2 = H2[red ? 1 : 0], in_ = Math.min(1, k * 6), hot2 = clamp((k - 0.74) / 0.26, 0, 1), E = hot2 > 0.5 ? PAP : hi2, pul = 0.85 + 0.15 * Math.sin(W.rt * 18);
    if (o.up) {
      for (let i = 0; i < h3; i += 4) {
        const u = i / h3, a = (0.02 + 0.26 * u ** 1.7 + 0.12 * k * u) * in_;
        strip(X6 + 1, Y6 + i, w - 2, Math.min(4, h3 - i), c, a);
      }
      const sd = Math.round(lerp(Math.min(18, w * 0.3), 0, Math.min(1, k * 1.25)));
      for (let i = 0; i < h3; i += 4) {
        const u = i / h3, a = (0.12 + 0.75 * u * u) * in_;
        strip(X6 - sd, Y6 + i, 1, 4, c, a);
        strip(X6 + w - 1 + sd, Y6 + i, 1, 4, c, a);
      }
      const yy = Y6 + Math.round((h3 - 2) * k * k);
      strip(X6 + 3, yy, w - 6, 1, E, 0.55 + 0.45 * k);
      for (let i = 1; i < 5; i++) strip(X6 + 3 + i, yy - i * 4, w - 6 - i * 2, 3, c, (0.22 - 0.04 * i) * in_);
      const ew = w * (0.5 + 0.5 * k);
      for (const [d, q] of [[0, 1], [1, 0.8], [2, 0.5]]) {
        strip(Math.round(X6 + w / 2 - ew * q / 2), Y6 + h3 - 1 + d, Math.round(ew * q), 1, d ? c : E, (0.95 - d * 0.25) * in_);
      }
      if (red) for (const j of [-1, 1]) {
        const x0 = X6 + w / 2 + j * Math.max(5, w * 0.28);
        for (let q = 0; q < 3; q++) strip(Math.round(x0) - q, Y6 + h3 - 9 - q + Math.round(W.rt * 22 % 8), q * 2 + 1, 1, E, 0.5 * in_);
      }
      return;
    }
    const f2 = o.f || 0, R2 = Math.min(h3 >> 1, w >> 1, 20), lane2 = w > VW * 0.8;
    const cut = (d) => d >= R2 ? 0 : Math.round(R2 - Math.sqrt(Math.max(0, R2 * R2 - (R2 - d) * (R2 - d))));
    for (let i = 0; i < w; i += 3) {
      const bw = Math.min(3, w - i), u = f2 > 0 ? i / w : f2 < 0 ? 1 - i / w : Math.abs(i / w - 0.5) * 2, e = lane2 ? R2 : f2 > 0 ? w - i - 1 : f2 < 0 ? i : Math.min(i, w - i - 1), q = cut(e), t = f2 ? u : u, dn = t <= k ? 1 : 0.45;
      const a = ((lane2 ? 0.13 : 0.04 + 0.2 * u) + 0.08 * k) * dn * in_;
      const H_ = h3 - q * 2;
      if (H_ <= 0) continue;
      if (X6 + i > VW || X6 + i < -3) continue;
      strip(X6 + i, Y6 + q, bw, H_, c, a);
      const l = (lane2 ? 0.75 : 0.12 + 0.8 * u) * in_;
      strip(X6 + i, Y6 + q, bw, 1, hot2 > 0.5 ? PAP : c, l);
      strip(X6 + i, Y6 + h3 - 1 - q, bw, 1, hot2 > 0.5 ? PAP : c, l);
      if (red && q < h3 / 2 - 5 && (i / 3 | 0) % 3 === (W.rt * 14 | 0) % 3) strip(X6 + i, Y6 + q + 3, bw, 1, c, l * 0.6), strip(X6 + i, Y6 + h3 - 4 - q, bw, 1, c, l * 0.6);
    }
    const ln = (pos, d) => {
      const e = d > 0 ? w - pos - 1 : pos, q = cut(e), X_ = X6 + Math.round(pos);
      strip(X_, Y6 + q, 2, h3 - q * 2, E, (0.55 + 0.45 * k) * pul * in_);
      for (let i = 1; i < 6; i++) {
        const p2 = pos - d * i * 3;
        if (p2 > 0 && p2 < w) strip(X6 + Math.round(p2), Y6 + cut(d > 0 ? w - p2 - 1 : p2), 3, h3 - cut(d > 0 ? w - p2 - 1 : p2) * 2, c, (0.24 - 0.04 * i) * in_);
      }
    };
    if (o.inw) {
      ln((w / 2 - 2) * k, 1);
      ln(w - 2 - (w / 2 - 2) * k, -1);
    } else if (f2 > 0) ln((w - 2) * k, 1);
    else if (f2 < 0) ln((w - 2) * (1 - k), -1);
    else {
      ln(w / 2 + (w / 2 - 2) * k, 1);
      ln(w / 2 - (w / 2 - 2) * k, -1);
    }
    if (o.fo && D.at.bfx) for (let i = 0; i < 4; i++) {
      const u = (W.rt * (0.55 + 0.5 * k) + i / 4) % 1, yy = 0.22 + 0.56 * ((i * 0.37 + 0.15) % 1), px2 = f2 < 0 ? 1 - u : u;
      spr("bfx", o.fo + "_pc", (i + (W.rt * 6 | 0)) % 6, X6 + w * px2, Y6 + h3 * yy, 0, c, EMA(0.75 * Math.sin(u * Math.PI) * in_));
    }
  }
  W.mk = zone;
  var arc = (X6, Y6, r3, k, c, a, w = 2) => {
    const n2 = Math.max(16, Math.round(r3 * 3.4));
    for (let i = 0; i < n2 * k; i++) {
      const q = i / n2 * TAU - 1.57;
      rect(Math.round(X6 + Math.cos(q) * r3) - (w >> 1), Math.round(Y6 + Math.sin(q) * r3) - (w >> 1), w, w, c, EMA(a));
    }
  };
  function float(x, y, t, T5, red, s = 1) {
    const k = clamp(1 - t / T5, 0, 1), c = Q2[red ? 1 : 0], hi2 = H2[red ? 1 : 0], dn = t < 0.13, X0 = Math.round(clamp(x - W.cx, 18, VW - 18)), Y0 = Math.round(clamp(y - W.cy, 42, VH - 60)), off2 = Math.abs(X0 - (x - W.cx)) > 6, in_ = Math.min(1, k * 7), R2 = Math.round((s > 1.2 ? 17 : 14) + (1 - in_) * 9);
    if (dn) {
      const u = 1 - t / 0.13, r3 = R2 + u * 9;
      arc(X0, Y0, r3, 1, PAP, 1 - u * 0.7, 2);
      arc(X0, Y0, R2 - 2, 1, c, 0.9 * (1 - u * 0.4), 1);
    } else {
      arc(X0, Y0, R2, 1, INK5, 0.7 * in_, 3);
      arc(X0, Y0, R2, 1, c, 0.28 * in_, 1);
      arc(X0, Y0, R2, 1 - k, k > 0.7 ? PAP : c, in_, 2);
    }
    const nib = k > 0.36 && k < 0.46 || k > 0.62 && k < 0.7 ? 3 : 0, d = dn ? 7 : Math.round(Math.sin(W.rt * 6) * 1 + nib), wl = Y0 + 4, px2 = (a, b, w, cl, al = 1) => {
      const y2 = Y0 + b + d;
      if (y2 > wl) strip(X0 + a, y2, w, 1, cl, al * 0.38);
      else strip(X0 + a, y2, w, 1, cl, al);
    };
    if (!red) {
      const B = [3, 5, 5, 6, 6, 6, 6, 6, 5, 5, 4, 3];
      for (let i = 0; i < 5; i++) px2(0, -12 + i, 1, PAP);
      px2(-1, -12, 3, c);
      for (let i = 0; i < 12; i++) {
        const w = B[i];
        px2(-w - 1, i - 7, w * 2 + 3, INK5);
      }
      for (let i = 0; i < 12; i++) {
        const w = B[i], cl = i < 6 ? c : i < 8 ? PAP : i < 11 ? hex("#d8602c") : hex("#8c3420");
        px2(-w, i - 7, w * 2 + 1, cl);
        if (i > 0 && i < 6) px2(-w + 1, i - 7, 2, hi2);
        if (i < 11) px2(w - 1, i - 7, 2, i < 6 ? hex("#c88a1c") : i < 8 ? hex("#c8bcae") : hex("#8c3420"));
      }
    } else {
      const S_2 = [[-3, -11, 4], [-4, -10, 2], [1, -10, 2], [-4, -9, 2], [1, -9, 2], [-3, -8, 4]];
      const L = [];
      for (let i = -7; i < 4; i++) L.push([-2, i, 2]);
      L.push([-2, 4, 3], [-1, 5, 4], [0, 6, 6], [2, 7, 4], [5, 5, 3], [6, 4, 3], [7, 3, 2], [7, 2, 2], [7, 1, 2], [7, 0, 2], [6, -1, 3], [5, 0, 2], [4, 1, 2]);
      for (const [a, b, w] of [...S_2, ...L]) {
        px2(a - 1, b, w + 2, INK5);
        px2(a, b - 1, w, INK5);
        px2(a, b + 1, w, INK5);
      }
      for (const [a, b, w] of S_2) px2(a, b, w, hi2);
      for (const [a, b, w] of L) {
        px2(a, b, w, c);
        px2(a, b, 1, hi2);
      }
    }
    const wv = dn ? 1 : Math.sin(W.rt * 5) * 1.5;
    strip(X0 - 9 + Math.round(wv), wl, 7, 1, hex("#9cf4ea"), 0.9 * in_);
    strip(X0 + 3 - Math.round(wv), wl, 7, 1, hex("#9cf4ea"), 0.9 * in_);
    strip(X0 - 5, wl + 2, 11, 1, hex("#4cb4b8"), 0.7 * in_);
    if (off2) {
      const g2 = sgn(x - W.cx - X0);
      for (let i = 0; i < 5; i++) strip(X0 + g2 * (R2 + 7 - i), Y0 - i, 1, i * 2 + 1, c, 1);
    }
  }
  var top = (m2) => {
    if (m2.a === "b5") {
      const h3 = ["sweep", "grab", "fist", "reach"].includes(m2.st) ? m2.H : null;
      return h3 ? [h3.x, h3.y - 46] : m2.st === "clap" ? [(m2.h1.x + m2.h2.x) / 2, m2.h1.y - 66] : [m2.x, (m2.by || m2.y) - 196 + (m2.low || 0) * 78];
    }
    if (m2.a === "b4" && m2.hid) return [m2.bx, m2.fY - 120];
    if (m2.a === "b2" && m2.st === "sink" && m2.q === 2) return [m2.tx, m2.fY - 128];
    if (m2.boss) {
      if (m2.boxes) {
        let t = 1e9;
        for (const b of m2.boxes()) t = Math.min(t, b.y);
        return [m2.x, t - 32];
      }
      return [m2.x, m2.y - (m2.h || 60) - 44];
    }
    return [m2.x, m2.y - m2.h - (m2.fly ? 6 : 0) - 30];
  };
  var dots = (x, y, a, n2, k, c, w = 3) => {
    for (let i = 18; i < n2; i += 11) {
      const o = (i + W.rt * 80) % 11, d = i + o;
      rect(Math.round(x - W.cx + Math.cos(a) * d) - 1, Math.round(y - W.cy + Math.sin(a) * d) - 1, w, w, k > 0.78 && Math.floor(W.rt * 22) & 1 ? PAP : c, EMA(d / n2 < k ? 1 : 0.42));
    }
  };
  var q1 = (T5, o = {}) => (m2) => m2.q === 1 ? { t: (typeof T5 === "function" ? T5(m2) : T5) - m2.s, T: typeof T5 === "function" ? T5(m2) : T5, ...typeof o === "function" ? o(m2) : o } : null;
  var TT = (T5, o = {}) => (m2) => ({ t: T5 - m2.s, T: T5, ...typeof o === "function" ? o(m2) : o });
  var fwd = (m2, n2, h3) => [m2.face > 0 ? m2.x : Math.max(m2.L - 10, m2.x - n2), m2.y - h3, m2.face > 0 ? Math.min(n2, m2.R + 10 - m2.x) : Math.min(n2, m2.x - m2.L + 10), h3];
  var V2 = {
    "b1/beam": q1(0.95, { red: 1 }),
    "b1/spin": q1(0.8, (m2) => ({ red: 1, z: [fwd(m2, 250, 86)], f: m2.face })),
    "b1/tower": (m2) => m2.q === 3 ? { t: m2.H_ + TF - m2.s, T: m2.H_ + TF, red: 1, z: [[m2.x - 62, m2.fY - 150, 124, 150]], up: 1, nf: 1 } : null,
    "b2/bid": q1((m2) => 0.7 / m2.spd, { red: 1 }),
    "b2/spit": q1(0.42),
    "b2/sink": (m2) => m2.q === 2 ? { t: 0.95 - m2.s, T: 0.55, red: 1, z: [[m2.tx - 40, m2.fY - 96, 80, 96]], up: 1 } : null,
    "b2/lot": q1((m2) => 1.9 / m2.spd, (m2) => {
      const t = 1.9 / m2.spd - m2.s, { n: n2, w } = m2.lanes(), z3 = [];
      if (t < 0.75) {
        for (let i = 1; i <= n2; i++) if (i !== m2.safe) z3.push([m2.L + (i - 1) * w + 3, m2.fY - 104, w - 6, 104]);
      }
      return { red: 1, z: z3, up: 1, zk: 1 - t / 0.75 };
    }),
    "b4/sink": (m2) => {
      if (m2.q !== 2) return null;
      const T5 = (m2.n > 1 ? 0.72 : 1) / m2.spd;
      return { t: T5 - m2.s, T: T5, red: 1, z: [[m2.bx - 25, m2.fY - 104, 50, 104]], up: 1 };
    },
    "b5/fist": (m2) => {
      if (m2.q !== 1) return null;
      const T5 = 0.68 / m2.spd, h3 = m2.H;
      return { t: T5 - m2.s, T: T5, red: 1, z: [[h3.x - 30, h3.y + 18, 60, Math.max(6, m2.fY - h3.y - 18)]] };
    },
    "b5/sweep": (m2) => {
      if (m2.q !== 1) return null;
      const T5 = 0.75 / m2.spd;
      return { t: T5 - m2.s, T: T5, red: 1, z: [[m2.L, m2.fY - 46, m2.R - m2.L, 46]], f: -m2.H.s };
    },
    "b5/grab": (m2) => {
      if (m2.q !== 1) return null;
      const T5 = 1 / m2.spd, h3 = m2.H;
      return { t: T5 - m2.s, T: T5, z: [[h3.s > 0 ? h3.x - 163 : h3.x - 38, h3.y - 28, 201, 56]], f: -h3.s };
    },
    "b5/clap": (m2) => {
      if (m2.q !== 1) return null;
      const T5 = 0.85 / m2.spd, a = m2.h1.x < m2.h2.x ? m2.h1 : m2.h2, b = a === m2.h1 ? m2.h2 : m2.h1;
      return { t: T5 - m2.s, T: T5, red: 1, inw: 1, z: [[a.x, a.y - 28, b.x - a.x, 56]] };
    },
    "b5/ball": q1(1.05, { red: 1, d(m2, k, c) {
      for (let i = 0; i <= 26; i++) {
        const ph = Math.cos(i / 26 * Math.PI), x = m2.cx + m2.dir * (m2.R - m2.L) * 0.55 * ph, y = m2.fY - 46 - Math.pow(Math.abs(ph), 1.6) * 150;
        rect(Math.round(x - W.cx) - 2, Math.round(y - W.cy) - 2, 4, 4, c, EMA(i / 26 < k ? 1 : 0.4));
      }
    } }),
    "b5/eye": q1(1, { red: 1, d(m2, k, c) {
      dots(m2.x, m2.by - 150 + m2.low * 78, 1.57 + m2.dir * 1.12, 330, k, c, 4);
    } }),
    "m1/spit": q1(0.52),
    "m2/slide": q1(0.6, (m2) => ({ red: 1, z: [fwd(m2, 420, 60)], f: m2.face })),
    "m2/stomp": q1(0.42, { red: 1 }),
    "m2/toss": q1((m2) => 0.55 / m2.spd),
    "m2/frost": (m2) => m2.s < 0.7 ? { t: 0.7 - m2.s, T: 0.7, red: 1, z: [fwd(m2, 262, 66)], f: m2.face } : null,
    "m3/fan": q1((m2) => 0.62 / m2.spd, { aim: 1 }),
    "m3/ring": (m2) => m2.s < 0.6 ? { t: 0.6 - m2.s, T: 0.6 } : null,
    "hero/shoot": q1((m2) => 0.34 / m2.spd, { aim: 1 }),
    "m5/rain": (m2) => m2.s < 0.5 ? { t: 0.5 - m2.s, T: 0.5, red: 1 } : null,
    "m5/reach": (m2) => m2.s < 0.5 ? { t: 0.5 - m2.s, T: 0.5, red: 1 } : null,
    "ray/tell": TT(0.62, { aim: 1 }),
    "star/tell": TT(0.42, { aim: 1 }),
    "snip/tell": TT(0.95),
    "pot/tell": TT(0.5),
    "sunf/tell": TT(0.7),
    "sunf/up": TT(0.62, (m2) => ({ red: 1, z: [[m2.x - 26, m2.y, 52, Math.max(20, (ground(m2.x, m2.y, 260) || m2.y + 90) - m2.y)]] })),
    "jelly/tell": TT(0.62, (m2) => ({ red: 1, z: [[m2.x - 46, m2.y - 52, 92, 96]] })),
    "eelg/rum": TT(0.55, (m2) => ({ red: 1, z: [[m2.x - 13, m2.y - 58, 26, 58]], up: 1 }))
  };
  var boxOf = (m2, q) => {
    const w = q[2] - q[0];
    let x = m2.face > 0 ? m2.x + q[0] : m2.x - q[2], r3 = x + w;
    if (m2.boss) {
      x = Math.max(x, m2.L - 14);
      r3 = Math.min(r3, m2.R + 14);
    }
    return [x, m2.y + q[1], r3 - x, q[3] - q[1]];
  };
  var info = (m2) => {
    if (m2.dead || m2.dying || m2.st === "stun" || m2.st === "wait" || m2.a === "b3" || m2.st === "hold") return null;
    const v = V2[(m2.boss ? m2.a.replace(/^m1./, "m1") : m2.t) + "/" + m2.st];
    if (v) {
      const r3 = v(m2);
      return r3 && r3.t > -0.03 ? r3 : null;
    }
    if (m2.tH == null || m2.tH < -0.03 || !m2.tT || !m2.tk_) return null;
    const q = telltab_default[m2.tk_];
    if (q && q[4] === 3) return null;
    return { t: m2.tH, T: m2.tT, red: q && q[5], z: q && q[4] === 0 ? [boxOf(m2, q)] : null, aim: q && q[4] === 1, f: m2.face };
  };
  var isRed = (m2) => {
    const i = info(m2);
    return !!(i && i.red);
  };
  function tellStep() {
    for (const m2 of W.mobs) {
      const t = m2.tH;
      if (t == null || m2.dead || m2.dying) {
        m2.tP = null;
        continue;
      }
      if (t > 0 && (m2.tP == null || t > m2.tP + 0.03)) {
        m2.tT = Math.max(0.2, t);
        m2.tk_ = null;
        m2.tq = 0;
      }
      m2.tP = t;
      if (!m2.tk_ && ++m2.tq > 1) m2.tk_ = key2(m2);
      if (W.rec) {
        if (t > 0.04 && m2.tk_) {
          m2.rr = { k: m2.tk_, x: m2.x, y: m2.y, f: m2.face, px: W.P.x, py: W.P.y, b: null };
        }
      }
    }
  }
  var hotc = (k, c) => k > 0.8 ? PAP : c;
  function tellBack() {
    if (SC.on) return;
    for (const m2 of W.mobs) {
      const o = info(m2);
      if (!o) continue;
      const k = clamp(1 - o.t / o.T, 0, 1), c = Q2[o.red ? 1 : 0];
      if (o.z && o.z.length < 2) {
        const z3 = o.z[0];
        light2(z3[0] + z3[2] / 2, z3[1] + z3[3] / 2, Math.min(150, 40 + Math.max(z3[2], z3[3]) * 0.7), o.red ? [1, 0.3, 0.2] : [1, 0.8, 0.35], 0.2 + 0.5 * k);
      }
      if (m2.rim && m2.a !== "b5" && !m2.hid && !(m2.dn > 0) && !m2.shut && (k > 0.4 || Math.floor(W.rt * 12) & 1)) m2.rim(hotc(k, c));
    }
  }
  function tellUI() {
    if (SC.on || !W.P || W.P.dead) return;
    const I2 = [];
    for (const e of W.ents) if (e.tz && !e.gone) e.tz();
    for (const m2 of W.mobs) {
      const o = info(m2);
      if (!o) continue;
      I2.push(m2, o);
      const k = clamp(1 - o.t / o.T, 0, 1), red = o.red ? 1 : 0, c = Q2[red];
      if (o.z) for (const z3 of o.z) zone(z3[0], z3[1], z3[2], z3[3], o.zk ?? k, red, { ...o, fo: m2.boss ? m2.a === "hero" ? "m4" : m2.a.slice(0, 2) : 0 });
      if (o.d) o.d(m2, k, hotc(k, c));
      if (o.aim) {
        const p = W.P, x0 = m2.x - W.cx, y0 = (m2.a === "m3" ? m2.y - 14 : m2.hy ? m2.hy() : m2.y - m2.h / 2) - W.cy, x1 = p.x - W.cx, y1 = p.y - 22 - W.cy, d = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / d, uy = (y1 - y0) / d, n2 = Math.min(d, 260);
        for (let i = 20; i < n2; i += 12) {
          const a = i + W.rt * 80 % 12, X6 = Math.round(x0 + ux * a), Y6 = Math.round(y0 + uy * a), s = a / n2 < k ? 1 : 0.45, z3 = a / n2 < k ? 4 : 3;
          rect(X6 - (z3 >> 1) - 1, Y6 - (z3 >> 1) - 1, z3 + 2, z3 + 2, INK5, EMA(0.7 * s));
          rect(X6 - (z3 >> 1), Y6 - (z3 >> 1), z3, z3, hotc(k, c), EMA(s));
        }
      }
    }
    for (const q of W.proj) {
      if (!q.foe) continue;
      const p = W.P, d = Math.hypot(p.x - q.x, p.y - 22 - q.y), red = q.parry === 0, X6 = Math.round(q.x - W.cx), Y6 = Math.round(q.y - W.cy), c = Q2[red ? 1 : 0];
      if (X6 < -10 || X6 > VW + 10) continue;
      if (d > 170) continue;
      const a = 0.35 + 0.6 * (1 - d / 170), R2 = (q.r || 5) + 4 + (d < 120 ? Math.sin(W.rt * 24) : 0);
      arc(X6, Y6, R2, 1, c, a);
      const v = Math.hypot(q.vx, q.vy);
      if (v > 40 && !q.g) for (let i = 1; i < 5; i++) rect(Math.round(X6 + q.vx / v * (R2 + 3 + i * 7)) - 1, Math.round(Y6 + q.vy / v * (R2 + 3 + i * 7)) - 1, 2, 2, c, EMA(a * (1 - i * 0.2)));
    }
    for (let i = 0; i < I2.length; i += 2) {
      const m2 = I2[i], o = I2[i + 1], [x, y] = top(m2);
      float(x, o.nf ? m2.fY - 178 : y, Math.max(0, o.t), o.T, o.red, m2.boss ? 1.5 : 1);
    }
    if (I2.length && !S.v.fl.t_tell) {
      S.v.fl.t_tell = 1;
      W.cb.toast && W.cb.toast("\uCC0C\uAC00 \uC7A0\uAE30\uBA74 \uC628\uB2E4 \xB7 \uAE08\uBE5B\uC740 \uB09A\uC2EF\uC904\uB85C \uBC1B\uC544\uCE58\uACE0, \uBD89\uC740 \uAC83\uC740 \uB300\uC2DC", 3.4);
    }
  }
  var th = W.threat;
  W.threat = (p) => {
    const o = [];
    for (const m2 of W.mobs) if (m2.tH != null && m2.tH < 0.4 && isRed(m2)) {
      o.push(m2, m2.tH);
      m2.tH = null;
    }
    const r3 = th(p);
    for (let i = 0; i < o.length; i += 2) o[i].tH = o[i + 1];
    return r3;
  };
  for (const C5 of [Boss, Mob]) {
    const a = C5.prototype.atk;
    C5.prototype.atk = function(b, k, o) {
      var _a, _b;
      const R2 = W.rec;
      if (!R2) return a.call(this, b, k, o);
      const r3 = this.rr, red = o && o.parry === 0 ? 1 : 0;
      if (!r3) {
        const u = (this.a || this.t) + "/" + this.st;
        R2.un[u] = (R2.un[u] || 0) + 1;
        return false;
      }
      r3.b ?? (r3.b = W.t);
      if (W.t - r3.b < 0.34) {
        const f2 = r3.f, x0 = f2 > 0 ? b.x - r3.x : r3.x - b.x - b.w;
        ((_a = R2.s)[_b = r3.k] ?? (_a[_b] = [])).push([r3.b, x0, b.y - r3.y, x0 + b.w, b.y + b.h - r3.y, red]);
      }
      return false;
    };
  }

  // web/src/ents4.js
  var X4 = (e) => Math.round(e.x - W.cx);
  var Y4 = (e) => Math.round(e.y - W.cy);
  var on4 = (e, m2 = 60) => e.x > W.cx - m2 && e.x < W.cx + VW + m2;
  var DEX = [
    ["a1", "\uACE0\uB4F1\uC5B4 \uB5BC", "gim", "f_mack", 0, 1, 1, 5, "\uB9C8\uB978 \uBC14\uB2E4\uC5D0\uB3C4 \uC544\uCE68\uC740 \uBA39\uC73C\uB7EC \uC628\uB2E4."],
    ["a2", "\uB9DD\uB465\uC774", "mob", "goby_idle", 0, 1, 1, 5, "\uB2E4\uB9AC\uAC00 \uC0DD\uAE34 \uC9C0 \uC5F4\uB450 \uD574\uC9F8."],
    ["a3", "\uAF43\uAC8C", "mob", "crabn_idle", 0, 1, 1, 3, "\uC9D1\uC744 \uC783\uC5B4\uBC84\uB9AC\uACE0 \uC654\uB2E4."],
    ["a4", "\uBCC4 \uBD88\uAC00\uC0AC\uB9AC", "mob3", "star_idle", 0, 1, 1, 3, "\uBC24\uB9C8\uB2E4 \uD558\uB298\uB85C \uB3CC\uC544\uAC00\uACE0 \uC2F6\uC5B4 \uD55C\uB2E4."],
    ["a5", "\uC655\uC18C\uB77C\uAC8C", "mob3", "herm_idle", "#ffd8a0", 1.3, 1, 1, "\uC9D1\uC774 \uB113\uC5B4\uC11C \uC678\uB86D\uB2E4\uACE0 \uD55C\uB2E4."],
    ["a6", "\uD55C \uC9DD \uC7A5\uD654", "gim", "crate", "#ff9a8a", 0.4, 1, 1, "\uBE68\uAC04\uC0C9. \uC5EC\uC12F \uC0B4 \uCE58\uC218."],
    ["b1", "\uC810\uBC15\uC774 \uBCF5\uC5B4", "gim", "f_puffer", 0, 1, 2, 5, "\uB180\uB77C\uBA74 \uB450 \uBC30\uB85C \uBE44\uC2F8\uC9C4\uB2E4."],
    ["b2", "\uB124\uC628 \uC624\uC9D5\uC5B4", "mob3", "squid_fly", "#9affea", 1, 2, 4, "\uAC04\uD310 \uBD88\uBE5B\uC744 \uBA39\uACE0 \uC0B0\uB2E4."],
    ["b3", "\uC2DC\uC7A5 \uBC40\uC7A5\uC5B4", "gim", "f_eel", 0, 1, 2, 3, "\uC804\uAE30\uC138\uB97C \uB0B8 \uC801\uC774 \uC5C6\uB2E4."],
    ["b4", "\uD574\uC0BC \uD615\uC81C", "mob2", "cuc_idle", 0, 1, 2, 3, "\uC6D0\uB798\uB294 \uD55C \uB9C8\uB9AC\uC600\uB2E4."],
    ["b5", "\uD669\uAE08 \uBCF5\uC5B4", "gim", "f_puffer", "#ffd040", 1.4, 2, 1, "\uACBD\uB9E4\uC5D0 \uB098\uAC04 \uC801 \uC5C6\uB294 \uBB3C\uAC74."],
    ["b6", "\uC7A0\uAE34 \uC0C1\uC790", "gim", "crate", 0, 0.7, 2, 1, "\uB2EC \uB3C4\uC7A5\uC774 \uCC0D\uD600 \uC788\uB2E4. \uBE44\uC5B4 \uC788\uB2E4."],
    ["c1", "\uAD6C\uB984 \uAC00\uC624\uB9AC", "mob", "ray_fly", "#ffffff", 1, 3, 5, "\uBE44\uD589\uC6B4\uC740 \uC774 \uB140\uC11D\uC774 \uADF8\uB9B0\uB2E4."],
    ["c2", "\uC6B0\uC0B0 \uD574\uD30C\uB9AC", "gim", "f_jelly", 0, 1, 3, 4, "\uB204\uAC00 \uC368 \uC8FC\uAE30\uB97C \uAE30\uB2E4\uB9B0\uB2E4."],
    ["c3", "\uB0A0\uCE58", "mob2", "flyf_fly", 0, 1.1, 3, 3, "\uBB3C\uBCF4\uB2E4 \uD558\uB298\uC774 \uB113\uC5B4\uC11C \uC88B\uB2E4."],
    ["c4", "\uBC88\uAC1C \uD574\uD30C\uB9AC", "gim", "f_jelly", "#ffe070", 1.3, 3, 1, "\uB9CC\uC9C0\uBA74 \uB77C\uB514\uC624\uAC00 \uCF1C\uC9C4\uB2E4."],
    ["c5", "\uC544\uAE30 \uAC1C\uBCF5\uCE58", "mob3", "sunf_fly", 0, 0.6, 3, 2, "\uC544\uBB34 \uB370\uB85C\uB3C4 \uAC00\uC9C0 \uC54A\uB294\uB2E4."],
    ["c6", "\uB9C9\uCC28 \uD45C", "gim", "crate", "#ffe8b0", 0.3, 3, 1, "\uB3CC\uC544\uC624\uB294 \uD45C. \uB2E8 \uD55C \uC7A5 \uC788\uC5C8\uB2E4."],
    ["d1", "\uD574\uB9C8", "mob", "seah_fly", 0, 1, 4, 5, "\uC544\uBE60\uAC00 \uC5C5\uC5B4 \uD0A4\uC6B4\uB2E4."],
    ["d2", "\uC815\uC6D0\uC7A5\uC5B4", "mob2", "eelg_idle", 0, 0.8, 4, 4, "\uB2E4 \uAC19\uC774 \uD55C\uCABD\uC744 \uBCF8\uB2E4."],
    ["d3", "\uCCAD\uC0C8\uCE58", "gim", "f_marlin", 0, 1, 4, 3, "\uC9C1\uC9C4\uBC16\uC5D0 \uBAA8\uB978\uB2E4."],
    ["d4", "\uC544\uAE30 \uAC70\uBD81", "mob2", "turt_idle", 0, 0.7, 4, 3, "\uC6B4\uB3D9\uD68C \uAF34\uCC0C. \uB9E4\uC6B0 \uB9CC\uC871."],
    ["d5", "\uC0C8\uB07C \uACE0\uB798", "gim", "f_whale", 0, 1.1, 4, 1, "\uB193\uC544\uC8FC\uBA74 \uBFCC\uC6B0, \uD558\uACE0 \uC778\uC0AC\uD55C\uB2E4."],
    ["d6", "\uACC4\uC8FC \uBC14\uD1B5", "misc", "bolt", 0, 1.6, 4, 1, '"\uB458\uC9F8 \uC8FC\uC790\uC5D0\uAC8C."'],
    ["e1", "\uB2EC\uBE5B \uACE0\uB4F1\uC5B4", "gim", "f_mack", "#c8d8ff", 1.1, 5, 5, "\uBE44\uB298\uC5D0 \uB3C4\uC2DC\uAC00 \uBE44\uCE5C\uB2E4."],
    ["e2", "\uC720\uB839 \uC624\uC9D5\uC5B4", "mob3", "squid_fly", "#b8b0ff", 1.1, 5, 4, "\uBA39\uBB3C \uB300\uC2E0 \uBC24\uC744 \uBFDC\uB294\uB2E4."],
    ["e3", "\uBD89\uC740 \uCCAD\uC0C8\uCE58", "gim", "f_marlin", "#ff8a7a", 1.2, 5, 2, "\uB2EC\uC744 \uB6AB\uC73C\uB824\uACE0 \uD588\uB358 \uD754\uC801\uC774 \uC788\uB2E4."],
    ["e4", "\uB2EC \uAC1C\uBCF5\uCE58", "mob3", "sunf_fly", "#fff0c8", 1, 5, 2, "\uB2EC\uC778 \uC904 \uC54C\uACE0 \uC18C\uC6D0\uC744 \uBE4C\uC5C8\uB2E4."],
    ["e5", "\uD770 \uACE0\uB798", "gim", "f_whale", "#ffffff", 1.6, 5, 1, "\uC6D4\uCC99."],
    ["e6", "\uB09A\uC2DC\uAFBC\uC758 \uC7A5\uAC11", "gim", "crate", "#a8a0c0", 0.5, 5, 1, '\uC548\uCABD\uC5D0 \uC791\uAC8C \uC218\uB97C \uB193\uC558\uB2E4. "\uC544\uBE60".']
  ];
  var caught = () => DEX.filter((d) => S.v.fl["dx_" + d[0]]).length;
  Object.assign(EN, {
    // 낚시터: 찌가 쑥 들어가는 순간 채고, 버티는 쪽 반대로 당긴다
    spot(e) {
      e.verb = "\uB09A\uC2DC\uD558\uAE30";
      e.th = 54;
      e.use = () => {
        if (e.g) return;
        const p = W.P;
        e.g = { st: "cast", t: 0, k: 0.35, d: 1, dt: 1 };
        p.x = e.x - 14;
        p.face = 1;
        p.st = "cut";
        p.cut = { hold: "throw", hl: 0, hd: 0.5 };
        sfx("cast", 0.7);
        W.FS = e;
      };
      e.step = (dt) => {
        const q = e.g;
        if (!q) return;
        const p = W.P, tap = I.p.atk || I.p.hook || I.p.jump || I.taps.length > 0;
        q.t += dt;
        p.vx = 0;
        if (I.p.dash || I.p.pause) {
          I.p.pause = 0;
          e.g = null;
          W.FS = null;
          p.st = "free";
          p.cut = null;
          return;
        }
        if (q.st === "cast" && q.t > 0.7) {
          q.st = "wait";
          q.t = 0;
          q.w = rnd(1.4, 3.6);
          q.f = rnd() < 0.6 ? rnd(0.5, 1.1) : 0;
          p.cut = { hold: "sit" };
          sfx("splash", 0.4);
        } else if (q.st === "wait") {
          if (q.f && q.t > q.f && !q.fd) {
            q.fd = 1;
            q.nib = 0.25;
            sfx("zzi", 0.3);
          }
          if (q.nib > 0) q.nib -= dt;
          if (tap && q.t > 0.25) {
            q.st = "miss";
            q.t = 0;
          } else if (q.t > q.w) {
            q.st = "bite";
            q.t = 0;
            sfx("zzi", 0.9, 1.3);
            sfx("splash", 0.5);
            vib(40);
          }
        } else if (q.st === "bite") {
          if (tap) {
            const ch2 = +W.lv.id[0] || 1, L = DEX.filter((d) => d[6] === ch2), T5 = L.reduce((a, d) => a + d[7], 0);
            let r3 = rnd(T5);
            q.c = L[0];
            for (const d of L) if ((r3 -= d[7]) <= 0) {
              q.c = d;
              break;
            }
            q.sz = rnd(0.75, 1.5);
            q.pw = 1.6 - q.c[7] * 0.16;
            q.st = "pull";
            q.t = 0;
            q.k = 0.38;
            p.cut = { hold: "tug", hd: 0.5 };
            sfx("latch", 0.8);
            sfx("reel", 0.7);
            stop2(0.05);
          } else if (q.t > 0.75) {
            q.st = "miss";
            q.t = 0;
          }
        } else if (q.st === "pull") {
          q.dt -= dt;
          if (q.dt < 0) {
            q.d *= -1;
            q.dt = rnd(0.6, 1.3);
            sfx("reel", 0.4, 0.8);
            shake(0.12, q.d, 0);
          }
          const ok = I.x && I.x === -q.d;
          q.k += dt * (ok ? 0.36 : I.x === q.d ? -0.34 * q.pw : -0.13 * q.pw);
          if (tap) q.k += 0.03;
          q.k = clamp(q.k, 0, 1);
          if (ok && Math.random() < dt * 12) sfx("reel", 0.25, 1 + q.k * 0.6);
          if (q.k >= 1) {
            q.st = "got";
            q.t = 0;
            p.cut = { hold: "up" };
            sfx("win", 0.8);
            sfx("splash", 0.9);
            shake(0.3);
            const k = "dx_" + q.c[0], n2 = !S.v.fl[k];
            q.new = n2;
            const cm = Math.round((14 + q.c[7] * -1.5 + q.c[5] * 16) * q.sz * 2);
            q.cm = cm;
            S.v.fl[k] = Math.max(S.v.fl[k] || 0, cm);
            const v = Math.round((8 - q.c[7]) * (n2 ? 5 : 2) * q.sz);
            S.v.coin += v;
            q.v = v;
            for (let i = 0; i < 14; i++) part(e.x + 70 + rnd(-20, 20), e.y, rnd(-90, 90), -rnd(60, 260), 0.8, hex("#d8fff4"), 0, 420, 3);
          } else if (q.k <= 0) {
            q.st = "miss";
            q.t = 0;
            sfx("snap", 0.7);
          }
        } else if (q.st === "miss") {
          if (q.t < dt * 2) p.cut = { hold: "idle" };
          if (q.t > 0.9) {
            e.g = null;
            W.FS = null;
            p.st = "free";
            p.cut = null;
            p.ab = 0;
          }
        } else if (q.st === "got" && q.t > 1 && tap) {
          e.g = null;
          W.FS = null;
          p.st = "free";
          p.cut = null;
          p.ab = 0;
          I.p.atk = 0;
          W.cb.save && W.cb.save();
        }
      };
      e.draw = () => {
        if (!on4(e, 120)) return;
        const x = X4(e) + 30, y = Y4(e);
        for (let i = 0; i < 13; i++) {
          const w = 54 - Math.abs(i - 5) * (i < 5 ? 3 : 6);
          if (w < 4) continue;
          rect(x + 54 - w, y - 2 + i, w * 2, 1, hex(i < 1 ? "#e8fff0" : i < 4 ? "#7cd0d0" : i < 8 ? "#3c9cb0" : "#1c6480"), AL(0.95));
        }
        for (let i = 0; i < 3; i++) {
          const r3 = (W.t * 14 + i * 15) % 44;
          rect(x + 54 - r3, y + 1, 5, 1, hex("#ffffff"), AL(0.7 * (1 - r3 / 44)));
          rect(x + 54 + r3 - 4, y + 1, 5, 1, hex("#ffffff"), AL(0.7 * (1 - r3 / 44)));
        }
        if (!e.g) light2(e.x + 80, e.y - 4, 60, [0.5, 1, 1], 0.4 + 0.2 * Math.sin(W.t * 2));
        const q = e.g;
        if (!q || q.st === "miss" && q.t > 0.2) return;
        const fxx = x + 52, dn = q.st === "bite" ? 9 + Math.sin(W.t * 40) * 2 : q.st === "pull" ? 7 + q.d * 2 : q.nib > 0 ? 4 : 0, fy = y - 1 + dn + Math.sin(W.t * 2) * 1.5;
        const tip2 = W.P.pt(1);
        if (q.st !== "got") {
          line(tip2[0] - W.cx, tip2[1] - W.cy, fxx + (q.st === "pull" ? q.d * 16 : 0), fy - 6, hex("#e8e0d0"));
          spr("misc", "zzi", q.st === "bite" ? 1 : 0, fxx + (q.st === "pull" ? q.d * 16 : 0), fy + 4, 0);
        } else {
          const u = clamp(q.t / 0.5, 0, 1), yy = lerp(y, y - 70, 1 - (1 - u) * (1 - u)) + Math.sin(W.t * 2) * 2, c = q.c;
          sprR(c[2], c[3], Math.floor(W.t * 7) % nf(c[2], c[3]), W.P.x - W.cx + 4, yy - 6, 0, c[5] * 1.3, c[4] ? hex(c[4]) : WHITE);
          light2(W.P.x, W.P.y - 84, 90, [1, 0.9, 0.6], 1);
        }
      };
    },
    // 하늘의 눈: 빛에 오래 비치면 바늘이 내려온다. 지붕 아래로 숨는다
    eye(e) {
      const w = (e.n || 30) * TS;
      e.lk = 0;
      e.step = (dt) => {
        e.bx = e.x + w / 2 + Math.sin(W.t * TAU / (e.per || 6) + (e.p || 0)) * w * 0.46;
        const p = W.P, R2 = e.r || 34;
        let cov = false;
        for (let d = 46; d < 170; d += 8) if (solid(p.x, p.y - d) || W.lv.g[Math.floor((p.y - d) / TS) * W.lv.w + Math.floor(p.x / TS)] === 2) {
          cov = true;
          break;
        }
        e.in = !cov && Math.abs(p.x - e.bx) < R2 && p.x > e.x - 20 && p.x < e.x + w + 20 && p.st !== "cut" && !p.dead;
        e.lk = clamp(e.lk + (e.in ? dt * 1.7 : -dt * 1.2), 0, 1);
        if (e.in && Math.random() < dt * 9) sfx("ui", 0.3, 1.4 + e.lk);
        if (e.lk >= 1) {
          e.lk = 0;
          sfx("swingh", 0.8, 1.4);
          const x = p.x;
          W.cb.later(0.16, () => {
            fx("ring", x, W.P.y - 20, { d: 0.3 });
            shake(0.4, 0, 1);
            sfx("snap", 0.8);
            foe({ x: x - 24, y: W.P.y - 60, w: 48, h: 70 }, { dmg: 18, x, parry: 0, kb: 160 });
          });
          e.hk = { x, t: 0 };
        }
        if (e.hk && (e.hk.t += dt) > 0.6) e.hk = null;
      };
      e.draw = () => {
        const x = e.bx - W.cx, R2 = e.r || 34;
        if (x < -90 || x > VW + 90) return;
        const c = hex(e.lk > 0.5 ? "#ff9a7a" : "#fff0c0");
        const gy = (ground(e.bx, W.cam.y + 60, 320) || W.cam.y + 250) - W.cy;
        for (let y = 0; y < gy; y += 2) {
          const k = 0.4 + 0.6 * y / VH;
          if ((y >> 1) % 2 === 0) {
            rect(x - R2 * k, y, 1, 2, c, EM);
            rect(x + R2 * k, y, 1, 2, c, EM);
          }
        }
        for (let i = 0; i < 5; i++) rect(x - R2 * (1 - i * i * 0.03), gy - 2 + i, R2 * 2 * (1 - i * i * 0.03), 1, c, EM);
        for (let i = 0; i < 5; i++) light2(e.bx + Math.sin(i * 2 + W.t) * 6, W.cam.y + 30 + i * 52, R2 * (1.2 + i * 0.16), e.lk > 0.5 ? [1, 0.55, 0.4] : [1, 0.92, 0.7], 0.85 + e.lk * 0.6, 30);
        if (e.in) {
          const X_ = W.P.x - W.cx, Y_ = W.P.y - W.cy - 62;
          rect(X_ - 12, Y_, 24, 3, K2.ink, EM);
          rect(X_ - 12, Y_, 24 * e.lk, 3, hex("#ff5040"), EM);
        }
        if (e.hk) {
          const h3 = e.hk, yy = h3.t < 0.16 ? lerp(-20, W.P.y - W.cy - 10, h3.t / 0.16) : lerp(W.P.y - W.cy - 10, -40, (h3.t - 0.16) / 0.44);
          line(h3.x - W.cx, -4, h3.x - W.cx, yy, hex("#e8e0d0"), EM);
          for (let i = 0; i < 20; i++) {
            const a = i / 20 * Math.PI * 1.4;
            rect(h3.x - W.cx + Math.sin(a) * 9 - 9, yy + 8 - Math.cos(a) * 9, 3, 3, hex("#c8d0dc"));
          }
        }
      };
    }
  });
  function fishUI() {
    const e = W.FS, q = e && e.g;
    if (!q) return;
    const w = VW, h3 = VH;
    if (q.st === "wait") text("\uCC0C\uAC00 \uC465 \uB4E4\uC5B4\uAC00\uBA74 \uB204\uB978\uB2E4", w / 2, h3 - 34, K2.dim, "s", 1, K2.ink);
    if (q.st === "bite") text("\uC9C0\uAE08!", w / 2, h3 * 0.36, K2.gold, "x", 1, K2.ink);
    if (q.st === "miss") text("\uB193\uCCE4\uB2E4", w / 2, h3 * 0.36, K2.dim, "l", 1, K2.ink);
    if (q.st === "pull") {
      const bw = 200, x = (w - bw) / 2, y = h3 - 46;
      rect(x - 2, y - 2, bw + 4, 10, K2.ink, AL(0.85));
      rect(x, y, bw * q.k, 6, q.k > 0.7 ? K2.gold : K2.sea, EM);
      const a = -q.d;
      text(a < 0 ? "\u25C0  \uC67C\uCABD\uC73C\uB85C \uB2F9\uACA8" : "\uC624\uB978\uCABD\uC73C\uB85C \uB2F9\uACA8  \u25B6", w / 2, y - 22, I.x === a ? K2.gold : K2.pap, "b", 1, K2.ink);
    }
    if (q.st === "got") {
      const c = q.c, k = clamp(q.t * 3 - 0.6, 0, 1), y = h3 - 78;
      rect(w / 2 - 150, y, 300, 54, K2.ink, AL(0.92 * k));
      rect(w / 2 - 150, y, 300, 1, K2.gold, AL(k));
      text((q.new ? "\uC0C8 \uBB3C\uACE0\uAE30  " : "") + c[1] + "  " + q.cm + "cm", w / 2, y + 7, q.new ? K2.gold : K2.pap, "b", 1, null, k);
      text(c[8], w / 2, y + 26, K2.pap, "s", 1, null, k);
      text("\uC9C4\uC8FC +" + q.v + "   \uB3C4\uAC10 " + caught() + " / " + DEX.length, w / 2, y + 42, K2.dim, "m", 1, null, k);
    }
  }
  function dexUI(pg3) {
    const ch2 = pg3 + 1, L = DEX.filter((d) => d[6] === ch2), w = Math.min(500, VW - 50), x = (VW - w) / 2;
    rect(x, 24, w, VH - 48, K2.ink, AL(0.96));
    rect(x, 24, w, 1, K2.gold);
    text("\uBB3C\uACE0\uAE30 \uB3C4\uAC10", x + 16, 32, K2.gold, "b");
    text(["", "\uB9C8\uB978 \uD56D\uAD6C", "\uD558\uB298 \uC218\uC0B0\uC2DC\uC7A5", "\uAD6C\uB984 \uC704", "\uAC00\uB77C\uC549\uC740 \uB9C8\uC744", "\uB2EC \uC704"][ch2] + "   " + caught() + " / " + DEX.length, x + w - 14, 33, K2.dim, "s", 2);
    L.forEach((d, i) => {
      const X_ = x + 14 + i % 3 * ((w - 20) / 3), Y_ = 54 + Math.floor(i / 3) * 84, W_2 = (w - 20) / 3 - 8, f2 = S.v.fl["dx_" + d[0]];
      rect(X_, Y_, W_2, 78, hex("#141c30"));
      if (f2) {
        sprR(d[2], d[3], Math.floor(W.rt * 6) % nf(d[2], d[3]), X_ + W_2 / 2, Y_ + (/idle|walk/.test(d[3]) ? 44 : /_fly/.test(d[3]) ? 40 : 28), 0, Math.min(0.8, d[5] * (d[3] === "sunf_fly" ? 0.5 : 0.8)), d[4] ? hex(d[4]) : WHITE);
        text(d[1], X_ + W_2 / 2, Y_ + 50, K2.pap, "s", 1);
        text(f2 + "cm", X_ + W_2 / 2, Y_ + 64, K2.sea, "t", 1);
      } else {
        text("?", X_ + W_2 / 2, Y_ + 22, hex("#3c4864"), "x", 1);
        text("\uC544\uC9C1 \uBABB \uB09A\uC558\uB2E4", X_ + W_2 / 2, Y_ + 58, K2.dim, "t", 1);
      }
    });
    text(`${ch2} / 5   \uC88C\uC6B0\uB85C \uB118\uAE30\uAE30 \xB7 \uAC00\uC6B4\uB370\uB97C \uB20C\uB7EC \uB2EB\uAE30`, VW / 2, VH - 38, K2.dim, "m", 1);
  }

  // web/src/inter.js
  var X5 = (e) => Math.round(e.x - W.cx);
  var Y5 = (e) => Math.round(e.y - W.cy);
  var SEA2 = ["#0c3c5c", "#14586c", "#1f7484", "#3c9c9c", "#7cd0c0", "#e8fff0"].map((c) => hex(c));
  var NEXT = { b1: "i1", i1: "2a", b2: "i2", i2: "3a", b3: "i3", i3: "4a", b4: "i4", i4: "5a" };
  Object.assign(EN, {
    /** 서 있는 배우. need 전에는 못 부르고, hide가 켜지면 사라진다 */
    act3(e) {
      const ok = () => !(e.hide && S.v.fl[e.hide]) && !(e.show && !S.v.fl[e.show]);
      e.s_ = rnd(3);
      e.th = e.s === "kid" || e.s === "cs0" ? 48 : 62;
      if (e.id) {
        const u = () => {
          if (e.snap) W.P.x = e.x + e.snap;
          W.cb.scene(e.id, () => {
          });
          C4.ox = W.P.x;
          C4.oy = e.y;
        };
        Object.defineProperty(e, "use", { get: () => ok() && (!e.need || S.v.fl[e.need]) && !(S.v.fl[e.id] && !e.rep) ? u : null });
      }
      e.step = (dt) => {
        e.s_ += dt;
      };
      e.draw = () => {
        if (!ok()) return;
        if (e.flop) {
          if (W.sp0 && W.sp0.dx < e.x - W.sp0.x + 70) return;
          const up = S.v.fl.p_deep;
          if (up) e.up = (e.up || 0) + 1 / 60;
          for (let i = 0; i < 5; i++) {
            const t = e.s_ * 1.6 + i * 1.7, h3 = Math.max(0, Math.sin(t * 2.4)) ** 3 * 9, u = Math.max(0, (e.up || 0) - i * 0.22), yy = u * u * 70;
            const x = X5(e) - 26 + i * 13 + Math.sin(u * 3 + i) * 8, y = Y5(e) - 3 - h3 - yy;
            if (y < -30) continue;
            sprR("misc", "mack", Math.floor(e.s_ * (up ? 10 : 5) + i) % nf("misc", "mack"), x, y, up ? -1.35 + Math.sin(u * 5 + i) * 0.3 : Math.sin(t * 2.4) * 0.7 + (i % 2 ? Math.PI : 0), 1);
            if (Math.random() < (up ? 0.25 : 0.05)) part(x + W.cx, y + W.cy, rnd(-20, 20), up ? -60 : -rnd(20, 70), 0.5, SEA2[4], 0, up ? -90 : 300, 2);
          }
          return;
        }
        if (e.sp) {
          const n3 = nf(e.at || "gim", e.sp);
          spr(e.at || "gim", e.sp, Math.floor(e.s_ * 6) % n3, X5(e), Y5(e) + (e.dy || 0), e.f < 0 ? 1 : 0);
          return;
        }
        const at2 = e.s === "hero" ? "hero" : "act", n2 = at2 === "hero" ? e.n : e.s + "_" + (e.n || "idle"), q = nf(at2, n2);
        shadow(e.x, e.y, 13, 0.9);
        spr(at2, n2, Math.floor(e.s_ / (e.lp || 2) * q) % q, X5(e), Y5(e), (e.look ? W.P.x < e.x : e.f < 0) ? 1 : 0, e.c ? hex(e.c) : WHITE);
        if (e.need && S.v.fl[e.need] && e.id && !S.v.fl[e.id] || e.id && !e.need && !S.v.fl[e.id]) {
          const y = Y5(e) - (e.th + 6) + Math.sin(W.t * 4) * 2;
          rect(X5(e) - 1, y, 3, 3, hex("#ffcf6a"), EM);
        }
      };
    },
    /** 서장의 바다: 물이 빠졌다가, 하늘로 선다 */
    seap(e) {
      W.sp0 = e;
      e.k = 0;
      e.dx = 0;
      const wall = { x: e.x - 8, y: e.y - 200, w: 10, h: 260, gate: 1 };
      if (!S.v.fl.p_pier) W.sol.push(wall);
      e.open = () => {
        W.sol = W.sol.filter((q) => q !== wall);
        e.out = 1;
      };
      if (S.v.fl.p_pier) {
        e.out = 1;
        e.dx = 900;
      }
      e.step = (dt) => {
        if (e.out) e.dx = damp(e.dx, 1500, 0.35, dt);
      };
      e.draw = () => {
        const x0 = Math.max(-4, e.x + e.dx - W.cx), y = e.y - W.cy + 4;
        if (x0 > VW) return;
        for (let x = x0; x < VW; x += 8) {
          const w = Math.sin((x + W.cx) * 0.05 + W.t * 1.6) * 2 + Math.sin((x + W.cx) * 0.13 - W.t * 2.2), yy = y + w, d = Math.min(1, (x - x0) / 60);
          const top2 = yy + (1 - d) * 14;
          rect(x, top2, 8, VH - top2, SEA2[1], AL(0.78));
          rect(x, top2 + 16, 8, VH - top2, SEA2[0], AL(0.5));
          rect(x, top2, 8, 2, SEA2[5], AL(0.95));
          rect(x, top2 + 3, 8, 2, SEA2[4], AL(0.7));
          if (((x + W.cx) / 8 | 0) % 5 === (W.t * 2 | 0) % 5) rect(x, top2 + 9 + x * 7 % 20, 6, 1, SEA2[4], AL(0.6));
        }
      };
    },
    deco3(e) {
      e.draw = () => {
        const n2 = nf(e.at || "gim", e.sp);
        sprR(e.at || "gim", e.sp, 0, X5(e), Y5(e) + (e.dy || 0) + (e.bob ? Math.sin(W.t * 1.3 + e.x) * e.bob : 0), (e.r || 0) + (e.bob ? Math.sin(W.t * 0.9 + e.x) * 0.03 : 0), e.k || 1, e.c ? hex(e.c) : WHITE);
      };
    },
    frame3(e) {
      e.verb = "\uAE08 \uAE0B\uAE30";
      e.th = 70;
      Object.defineProperty(e, "use", { get: () => W.yr === 3 ? () => {
        W.yr = 3.5;
        W.cb.scene("i3_line", () => {
        });
      } : null });
      e.draw = () => {
        const x = X5(e), y = Y5(e);
        rect(x - 4, y - 74, 8, 74, hex("#5c4030"));
        rect(x - 3, y - 74, 2, 74, hex("#a87c54"));
        rect(x - 10, y - 80, 20, 7, hex("#5c4030"));
        rect(x - 10, y - 80, 20, 2, hex("#c89868"));
        const n2 = Math.min(12, Math.floor((W.yr || 1) < 3 ? W.yr || 1 : W.yr < 4 ? 9 : 11));
        for (let i = 0; i < n2; i++) rect(x - 2, y - 30 - i * 3, 6, 1, hex(i === n2 - 1 ? "#ffcf6a" : "#fff0d0"));
      };
    },
    table3(e) {
      e.verb = "\uC0C1 \uCC28\uB9AC\uAE30";
      e.th = 44;
      Object.defineProperty(e, "use", { get: () => W.yrT ? () => {
        W.yrT = 0;
        const k = W.yr === 1 ? "i3_t1" : "i3_t2";
        W.cb.scene(k, () => {
        });
        C4.ox = e.x - 30;
        C4.oy = e.y;
      } : null });
      e.draw = () => {
        const x = X5(e), y = Y5(e);
        rect(x - 22, y - 14, 44, 4, hex("#7c5638"));
        rect(x - 22, y - 14, 44, 1, hex("#c89868"));
        for (const q of [-18, 14]) rect(x + q, y - 10, 4, 10, hex("#5c4030"));
        if (W.yrT || SC.on) for (const q of [-10, 10]) {
          rect(x + q - 5, y - 18, 10, 4, hex("#d8dce0"));
          rect(x + q - 4, y - 19, 8, 1, hex("#fff0c0"));
          if (Math.random() < 0.1) part(e.x + q, e.y - 20, rnd(-3, 3), -12, 1, hex("#ffffff"), 2, 0, 2);
        }
      };
    },
    door3(e) {
      e.verb = "\uBB38 \uC5F4\uAE30";
      e.th = 74;
      Object.defineProperty(e, "use", { get: () => W.knock ? () => {
        W.knock = 0;
        W.cb.scene(["", "i3_y1", "i3_y2", "", "i3_y4"][Math.floor(W.yr)], () => {
        });
        C4.ox = e.x - 70;
        C4.oy = e.y;
      } : null });
      e.step = (dt) => {
        if (W.knock && (e.kt = (e.kt || 0) - dt) < 0) {
          e.kt = 1.7;
          sfx("gavel", 0.5);
          W.cb.later(0.22, () => W.knock && sfx("gavel", 0.4));
          e.j = 0.2;
        }
        if (e.j > 0) e.j -= dt;
      };
      e.draw = () => {
        const x = X5(e) + (e.j > 0 ? rnd(-1, 1) : 0), y = Y5(e);
        rect(x - 15, y - 66, 30, 66, hex("#2c2028"));
        rect(x - 13, y - 64, 26, 64, hex("#8c6040"));
        for (let i = 0; i < 4; i++) rect(x - 13 + i * 7, y - 64, 1, 64, hex("#5c4030"));
        rect(x - 13, y - 64, 26, 1, hex("#d0a070"));
        rect(x + 7, y - 32, 3, 3, hex("#ffcf6a"));
        if (W.knock) light2(e.x, e.y - 40, 90, [1, 0.9, 0.6], 0.5 + 0.4 * Math.sin(W.t * 6));
      };
    }
  });
  function setup(g2) {
    const p = () => W.P, sky = { on: 0 };
    g2.goal = (s) => {
      g2.gl = s ? { s, t: 0 } : null;
    };
    g2.memo = (k) => {
      if (S.v.fl["mm_" + k]) return;
      S.v.fl["mm_" + k] = 1;
      W.cb.later(0.1, () => {
        g2.note("\uC218\uCCA9\uC5D0 \uC801\uC5C8\uB2E4", "\uBA48\uCDA4 \uD654\uBA74\uC5D0\uC11C \uC77D\uC744 \uC218 \uC788\uB2E4", "zzi");
      });
    };
    const band = () => {
      const k = W.band;
      if (k === void 0 || k <= 0) return;
      const y = VH * 0.66 + (1 - k) * 90 - (W.cy - W.bcy) * 0.12;
      for (let x = 0; x < VW; x += 6) {
        const w = Math.sin((x + W.cx * 0.2) * 0.04 + W.t) * 1.5;
        rect(x, y + w, 6, VH - y, SEA2[2], AL(0.9));
        rect(x, y + w, 6, 1, SEA2[5], AL(0.9));
        for (let j = 0; j < 5; j++) if (Math.sin(x * 0.31 + j * 2.7 + Math.floor(W.t * 1.5 + j) * 1.3) > 0.62) rect(x, y + 8 + j * j * 5 + w, 6, 1, SEA2[4], AL(0.7));
      }
    };
    W.seaBand = null;
    g2.role = (id) => {
      const q = p();
      q.role = W.lv.k.role || null;
      q.noZ = !!q.role || id === "home3";
      if (q.role === "doll") q.inv = 0;
      W.knock = 0;
      W.yr = 0;
      W.yrT = 0;
      W.band = void 0;
      W.seaBand = null;
      g2.fg = null;
      sky.on = 0;
      if (id === "0a") {
        W.band = S.v.fl.p_pier ? 0.4 : 1;
        W.bcy = W.cam.y;
        W.seaBand = band;
        if (!S.v.fl.p_start) W.cb.later(0.1, () => {
          g2.scene("p_start");
        });
      }
      if (id === "i1") W.cb.later(0.1, () => g2.scene("i1_a"));
      if (id === "i2") W.cb.later(0.1, () => g2.scene("i2_a"));
      if (id === "i3") {
        W.yr = 1;
        W.cb.later(0.1, () => g2.scene("i3_a", () => {
          W.knock = 1;
        }));
      }
      if (id === "i4") W.cb.later(0.1, () => g2.scene("i4_a"));
      if (id === "b3" && 0) 0;
    };
    const relock = () => {
    };
    g2.fn = {
      // 허리의 생명줄. 지붕과 담장을 넘어 부두까지 이어진다
      i1set() {
        const q = p();
        q.y -= 70;
        q.rise = 0;
        const T5 = W.ents.find((e) => e.t === "trig" && e.id === "i1_d"), ex = (T5 ? T5.x : 1400) + 176, ey = ground(ex, 200) || 416;
        W.i1 = { ex, ey, on: 1 };
        W.ents.push({ t: "cord", x: q.x, y: q.y, draw() {
          const r3 = W.i1, q2 = p();
          if (!r3 || !r3.on || r3 !== this.r && this.r) return;
          this.r = r3;
          const gr = C4.act.gr, X1 = gr ? gr.x - 9 : r3.ex - 9, Y1 = gr ? gr.y - 26 : r3.ey - 26, x0 = q2.x - q2.face * 2, y0 = q2.y - 20, P = [[x0, y0]], n2 = Math.max(1, Math.ceil(Math.abs(X1 - x0) / 36));
          for (let i = 1; i <= n2; i++) {
            const t = i / n2, X6 = lerp(x0, X1, t), g3 = ground(X6, 120, 600) ?? 999;
            P.push([X6, i === n2 ? Y1 : Math.min(lerp(y0, Y1, t) + Math.sin(t * Math.PI) * 16, g3 - 16)]);
          }
          for (let k = 0; k < 3; k++) for (let i = 1; i < P.length - 1; i++) P[i][1] = Math.min(P[i][1], (P[i - 1][1] + P[i + 1][1]) / 2 + 3);
          C4.cord(0, 0, 0, 0, 0, P);
          for (let i = 3; i < P.length - 1; i += 4) {
            const [a, b] = P[i];
            sprR("gim", "buoy", 0, Math.round(a - W.cx), Math.round(b - W.cy) + 8, Math.sin(W.t * 1.4 + i) * 0.2, 0.42);
          }
          const u = W.t * 0.55 % 1;
          for (let j = 0; j < 4; j++) {
            const k = (u + j / 4) % 1 * Math.min(P.length - 1, 13), i = Math.floor(k), f2 = k - i;
            if (P[i + 1]) {
              const x = lerp(P[i][0], P[i + 1][0], f2), y = lerp(P[i][1], P[i + 1][1], f2);
              rect(Math.round(x - W.cx) - 1, Math.round(y - W.cy) - 1, 3, 3, hex("#fffbe0"), EM);
              light2(x, y, 26, [1, 0.9, 0.6], 0.7);
            }
          }
        } });
      },
      swimtip() {
        g2.note("\uC2A4\uD2F1\uC73C\uB85C \uC5EC\uB35F \uBC29\uD5A5 \uD5E4\uC5C4\uCE58\uAE30", "\uC810\uD504\uB97C \uB204\uB974\uBA74 \uD798\uAECF \uCC2C\uB2E4", "zzi");
      },
      i1end() {
        if (!W.i1) this.i1set();
        const q = p(), r3 = W.i1;
        q.x = Math.min(q.x, r3.ex - 176);
        q.y = Math.min(q.y, r3.ey - 128);
        q.vx = 0;
        q.vy = 0;
        q.face = 1;
        q.rise = 5;
        C4.ox = q.x;
        C4.oy = q.y;
        C4.put({ id: "gr", s: "granny", x: r3.ex - q.x, y: r3.ey - q.y, n: "pull", f: -1, free: 1, front: 0 });
      },
      i1cut() {
        const q = p();
        if (W.i1) W.i1.on = 0;
        q.rise = 46;
        W.flash = 0.25;
        stop2(0.08);
        for (let i = 0; i < 26; i++) part(q.x + rnd(4, 150), q.y - 20 + rnd(0, 70), rnd(-60, 60), -rnd(0, 60), rnd(0.5, 1.1), hex(i % 2 ? "#f0dcae" : "#c09058"), 0, 60, rnd(1, 3));
        for (let i = 0; i < 20; i++) part(q.x + rnd(-10, 20), q.y - rnd(10, 40), rnd(-30, 30), -rnd(30, 90), rnd(1, 2), hex("#d8fff4"), 2, 0, rnd(1, 3));
      },
      splash(c) {
        const x = C4.ox + (c.dx || 0), y = (W.sp0 ? W.sp0.y : C4.oy) + 4;
        for (let i = 0; i < 4; i++) fx("splash", x + rnd(-10, 10), y, { d: 0.5, s: 1.2 });
        burst(x, y, 20, 200, hex("#d8fff4"), { z: 2, life: 0.7 });
      },
      tideout() {
        W.sp0 && W.sp0.open();
        W.bandT = 0.35;
        sfx("splash", 0.5, 0.6);
      },
      pebbles() {
        for (let i = 0; i < 40; i++) W.cb.later(i * 0.05, () => {
          const x = W.cam.x + rnd(VW);
          part(x, ground(x, W.P.y - 60) || W.P.y, rnd(-4, 4), -rnd(20, 60), 2.4, hex(["#a08c74", "#6c5c50", "#d0bc98"][i % 3]), 0, -26, rnd(2, 4));
        });
      },
      holdrise() {
        g2.holdR = 1;
        C4.riseT = 0.55;
        W.bandT = 0;
      },
      cutrope() {
        const a = C4.act.gr;
        if (a) a.rope = 0;
        for (let i = 0; i < 14; i++) part(a.x + rnd(0, 60), a.y - 30 - rnd(60), rnd(-60, 60), -rnd(0, 90), 0.7, hex("#e4cda0"), 0, 260, 2);
      },
      toyard() {
        g2.holdR = 0;
        const e = W.lv.E.find((q2) => q2.t === "laundry"), q = p();
        SC.q = null;
        C4.reset();
        W.seaK = 1.1;
        q.x = e.x + 58;
        q.y = e.y;
        q.face = -1;
        q.vx = 0;
        W.band = 0;
        W.bandT = 0;
        W.ents = W.ents.filter((q2) => q2.t !== "house");
        snapCam();
        g2.scene("p_yard");
        C4.ox = q.x;
        C4.oy = q.y;
        q.face = -1;
      },
      grown() {
        SC.q = null;
        S.v.fl.pro = 1;
        g2.goto("1a");
      },
      skyline() {
        sky.on = 1;
        sky.t = 0;
      },
      skyoff() {
        sky.on = 0;
      },
      zztug() {
        sky.on = 2;
        p().zz.vy = 160;
        vib(60);
      },
      gotfish() {
        for (const e of W.ents) if (e.t === "catch") {
          e.off = 1;
          e.gone = 1;
          for (let i = 0; i < 14; i++) part(e.x + rnd(-24, 24), e.y - 26 + rnd(-16, 16), rnd(-60, 60), -rnd(20, 90), 0.7, hex("#c8fff4"), 4, 0);
        }
      },
      bub() {
        for (let i = 0; i < 24; i++) part(p().x + rnd(-80, 80), p().y - rnd(0, 60), rnd(-10, 10), -rnd(30, 90), 1.6, hex("#d8fff4"), 2, 0, 2);
      },
      nextlv() {
        SC.q = null;
        SC.lbT = 0;
        const t = NEXT[W.lv.id];
        p().pose = null;
        g2.goto(t);
      },
      lift() {
        const q = p();
        q.st = "cut";
        q.lift = 1;
      },
      afterrest() {
        for (const e of W.ents) if (e.t === "rest") {
          e.use = null;
          e.verb = null;
        }
        const x = GOALS(W.lv.id);
        if (x) g2.goal(x);
      },
      year1() {
        W.yrT = 1;
      },
      year2() {
        W.yr = 2;
        W.knock = 1;
        C4.act = {};
      },
      year3() {
        W.yr = 3;
        W.knock = 0;
        C4.act = {};
      },
      year4() {
        W.yr = 4;
        W.knock = 1;
        C4.act = {};
      },
      rainon() {
        g2.homeRain = 1;
      },
      cityglow() {
        sky.city = 1;
        W.cb.later(9, () => sky.city = 0);
      },
      takerod() {
        const q = p();
        q.tk0 = 1;
        W.B && (W.B.hideK = 1);
      },
      takeoff() {
        p().tk0 = 0;
      },
      endset() {
        SC.q = null;
        (async () => {
          await g2.goto("1b", { re: 1 });
          const e = W.ents.find((q2) => q2.t === "npc" && q2.id === "dalsu") || W.ents.find((q2) => q2.t === "stall");
          W.mobs = [];
          W.ents = W.ents.filter((q2) => !["mid", "arena", "trig", "npc"].includes(q2.t));
          const q = p();
          q.x = e.x - 60;
          q.y = e.y;
          q.hide = 1;
          q.noZ = 1;
          snapCam();
          W.seaK = 1.1;
          SC.run(C2.end_radio, () => {
          });
          SC.keepC = 1;
          p().hide = 1;
        })();
      },
      comedown() {
        const L = [["boat", -60, -300, 0.9], ["f_mack", 40, -330, 1.4], ["f_whale", 170, -420, 1.8], ["buoy", 240, -300, 1], ["f_mack", 300, -380, 1.2], ["boat", 360, -460, 1], ["crate", 120, -280, 1], ["f_marlin", -120, -360, 1.3]];
        L.forEach(([n2, x, y, k], i) => C4.put({ id: "cd" + i, sp: ["gim", n2], x, y, k, free: 1, vy: 34 + i % 3 * 9, vr: (i % 2 ? 1 : -1) * 0.03, al: 0, fd: 1, fps: 7, front: 0 }));
      },
      home() {
        g2.goHome();
      },
      towel() {
        p().noScarf = 1;
      },
      puddle() {
        sky.pud = 1;
      },
      zzup() {
        sky.zu = 0.01;
        sfx("zzi", 0.8);
      },
      fishgame() {
        SC.q = null;
        SC.lbT = 1;
        p().st = "cut";
        p().cut = {};
        p().pose = "sit";
        W.cam.cine = { x0: p().x + 60, y0: p().y - 60, x1: p().x + 60, y1: p().y - 60, z0: 1, z1: 1, t: 0, d: 0.1 };
        g2.fg = { i: 0, st: "wait", t: 0, k: 0, tide: 0, sz: 1 };
      }
    };
    const GOALS = (id) => g2.GOAL[id];
    const CT = [["\uB9DD\uB465\uC774", "misc", "ic_mack", "\uD55C \uB9C8\uB9AC. \uC774\uC81C \uB4E4\uC5B4\uAC00\uC57C\uC9C0."], ["\uACE0\uB4F1\uC5B4", "gim", "f_mack", "\uC624\uB298\uB530\uB77C \uC798 \uBB34\uB124."], ["\uCCAD\uC0C8\uCE58", "gim", "f_marlin", "\uC774\uB7F0 \uAC74 \uCC98\uC74C\uC774\uC57C. \uD558\uB098\uB9CC \uB354 \uBCF4\uACE0."], ["\uACE0\uB798", "gim", "f_whale", "\u2026\uB354 \uD070 \uAC8C \uC788\uC744 \uAC70\uC57C."], ["\uBC30 \uD55C \uCC99", "gim", "boat", "\uC0AC\uB78C\uC774 \uD0C0\uACE0 \uC788\uC5C8\uB098? \uBABB \uBD24\uC5B4."], ["\uB4F1\uB300", "gim", "lighth", "\uBD88\uC774 \uCF1C\uC9C4 \uCC44\uB85C \uC62C\uB77C\uC654\uB124."], ["\uBC14\uB2E4", "", "", "\uC774\uC81C \uC815\uB9D0, \uD558\uB098\uB9CC \uB354."]];
    g2.stepInter = (dt) => {
      const q = p();
      if (W.bandT !== void 0 && W.band !== void 0) W.band = damp(W.band, W.bandT, 0.5, dt);
      if (W.lv && W.lv.id !== "0a") W.bandT = void 0;
      if (g2.holdR && W.lv.id === "0a") {
        C4.riseT = 0.6;
        C4.ox = q.x;
        W.seaK = Math.min(1, (W.seaK || 0) + dt * 0.05);
      }
      if (q && q.lift) {
        q.lift += dt;
        q.y -= 70 * dt * Math.min(1, q.lift - 1);
        q.gr = false;
        q.an = "swing";
        q.hk = null;
      }
      if (sky.zu) sky.zu += dt;
      sky.t = (sky.t || 0) + dt;
      const f2 = g2.fg;
      if (!f2) return;
      f2.t += dt;
      f2.sz = damp(f2.sz, 1 + f2.i * 0.28, 3, dt);
      f2.tide = damp(f2.tide, f2.i / 7, 1.5, dt);
      const tap = I.p.atk || I.p.jump || I.p.ok || I.taps.length > 0;
      if (f2.st === "wait") {
        if (f2.t > 1.3 + 0.3 * (f2.i % 3)) {
          f2.st = "bite";
          f2.t = 0;
          f2.k = 0.15;
          sfx("zzi", 0.7);
          sfx("splash", 0.4);
          vib(20);
        }
      } else if (f2.st === "bite") {
        q.pose = "reel";
        f2.k = Math.max(0.03, f2.k - dt * (0.16 + f2.i * 0.025));
        if (tap) {
          f2.k += 0.115;
          sfx("reel", 0.5, 0.9 + f2.k * 0.6);
          W.cam.sx += rnd(-1, 1);
          shake(0.06 + f2.i * 0.03);
        }
        if (f2.k >= 1) {
          f2.st = "got";
          f2.t = 0;
          q.pose = "sit";
          sfx("splash", 0.9);
          sfx(f2.i > 3 ? "boom" : "win", 0.5);
          shake(0.2 + f2.i * 0.12);
          stop2(0.08);
          for (let i = 0; i < 8 + f2.i * 5; i++) part(q.x + 130 + rnd(-30, 30), q.y + 20, rnd(-120, 120), -rnd(80, 320), 1, hex("#d8fff4"), 0, 420, rnd(2, 4));
        }
      } else if (f2.st === "got") {
        if (f2.t > 1.5) {
          f2.st = "say";
          f2.t = 0;
          const c = CT[f2.i];
          SC.run([["\uB09A\uC2DC\uAFBC", c[3]], ...f2.i < 6 ? [{ choice: [["\uD558\uB098\uB9CC \uB354", "more"], [f2.i < 1 ? "\uC774\uC81C \uB4E4\uC5B4\uAC04\uB2E4" : "\uADF8\uB9CC\uD55C\uB2E4", "stop"]] }] : []], () => {
          });
          SC.keepC = 1;
          SC.fgD = 1;
        }
      } else if (f2.st === "say" && !SC.on) {
        f2.i++;
        f2.t = 0;
        f2.st = "wait";
        q.st = "cut";
        q.cut = {};
        if (f2.i > 6) {
          g2.fg = null;
          W.cam.cine = null;
          q.pose = "sit";
          g2.scene("i4_end");
        }
      }
    };
    const ch2 = g2.choose;
    g2.choose = (k) => {
      if (k === "more" || k === "stop") {
        const f2 = g2.fg;
        const L = k === "more" ? [] : f2.i === 0 ? [["\uB09A\uC2DC\uAFBC", "\uADF8\uB798. \uB4E4\uC5B4\uAC00\uC57C\uC9C0."], { w: 0.7 }, { sfx: "splash" }, { w: 0.4 }, ["\uB09A\uC2DC\uAFBC", "\u2026\uC800\uAE30 \uD558\uB098 \uB6F0\uC5C8\uB2E4."]] : f2.i < 3 ? [["\uB09A\uC2DC\uAFBC", "\uB4E4\uC5B4\uAC00\uC57C \uD558\uB294\uB370."], { w: 0.6 }, ["\uB09A\uC2DC\uAFBC", "\uC190\uC774 \uC548 \uB5A8\uC5B4\uC9C0\uB124."]] : [{ w: 0.8 }, ["\uB09A\uC2DC\uAFBC", "\u2026\uBB50\uB77C\uACE0 \uD588\uB2C8?"]];
        SC.q = L.length ? L : [{ w: 0.05 }];
        SC.i = 0;
        SC.t = 0;
        SC.new = 1;
        return;
      }
      ch2(k);
    };
    g2.drawInter = () => {
      const q = p(), f2 = g2.fg;
      if (!q) return;
      if (sky.on) {
        const x = q.zz.x - W.cx, y = q.zz.y - W.cy, k = Math.min(1, sky.t / 1.4);
        const tx = x + 70, ty = lerp(y, -60, k);
        const rt = q.rod();
        let px2 = rt[0] - W.cx, py2 = rt[1] - W.cy;
        for (let i = 1; i <= 14; i++) {
          const u = i / 14, X_ = lerp(rt[0] - W.cx, tx, u) + Math.sin(u * 3.1) * 14 * (sky.on === 2 ? 0.1 : 1), Y_ = lerp(rt[1] - W.cy, ty, u);
          line(px2, py2, X_, Y_, hex(W.th.line), EM);
          px2 = X_;
          py2 = Y_;
        }
      }
      if (sky.city) {
        for (let i = 0; i < 60; i++) {
          const x = i * 97 % VW, y = VH - 8 - i * 53 % 46;
          rect(x, y, 2, 2, hex(i % 4 ? "#ffc46c" : "#8cf0e0"), EMA(0.6 + 0.4 * Math.sin(W.t * 2 + i)));
        }
        light2(q.x, q.y + 90, 220, [1, 0.8, 0.5], 0.5);
      }
      if (sky.pud) {
        const x = q.x - W.cx + 44, y = q.y - W.cy;
        for (let i = 0; i < 9; i++) {
          const w = 30 - Math.abs(i - 4) * 6;
          rect(x - w, y - 4 + i, w * 2, 1, hex(i < 2 ? "#e8fff0" : i < 5 ? "#7cd0d0" : "#3c9cb0"), AL(0.95));
        }
        if (sky.zu) {
          const t = sky.zu, b = t < 0.35 ? lerp(12, -26, t / 0.35) : t < 0.8 ? lerp(-26, 0, (t - 0.35) / 0.45) : Math.sin(t * 3) * 1.5;
          spr("misc", "zzi", W.zziF || 0, x, y + 4 + b, 0);
          for (let i = 0; i < 2; i++) {
            const r3 = (t * 18 + i * 16) % 34;
            rect(x - r3, y, 3, 1, hex("#ffffff"), AL(1 - r3 / 34));
            rect(x + r3 - 3, y, 3, 1, hex("#ffffff"), AL(1 - r3 / 34));
          }
        }
      }
      if (f2) {
        const x0 = q.x - W.cx + 26, y0 = q.y - W.cy + 10 + f2.tide * 70;
        for (let x = x0; x < VW; x += 6) {
          const w = Math.sin((x + W.cx) * 0.06 + W.t * 1.5) * 1.6;
          rect(x, y0 + w, 6, VH - y0 + 20, SEA2[0], AL(0.9));
          rect(x, y0 + w, 6, 1, SEA2[5]);
          rect(x, y0 + w + 4, 6, 1, SEA2[4], AL(0.6));
        }
        const fxx = x0 + 104, fy = y0 + Math.sin(W.t * 2) * 2 + (f2.st === "bite" ? 5 + Math.sin(W.t * 30) * 2 : 0), tx = q.x - W.cx + 34 * f2.sz, ty = q.y - W.cy - 52 * f2.sz;
        line(tx, ty, fxx, fy, hex("#e8e0d0"), M0);
        spr("misc", "zzi", f2.st === "bite" ? 1 : 0, fxx, fy + 6, 0);
        if (f2.st === "got" || f2.st === "say") {
          const c = CT[f2.i], u = clamp(f2.st === "say" ? 1 : f2.t / 1.1, 0, 1), yy = lerp(fy + 20, fy - 96, 1 - (1 - u) * (1 - u));
          if (c[1]) sprR(c[1], c[2], Math.floor(W.t * 7) % nf(c[1], c[2]), fxx, yy + Math.sin(W.t * 2) * 3, Math.sin(W.t * 3) * 0.1, f2.i === 4 || f2.i === 5 ? 1 : 1.2 + f2.i * 0.4);
          else for (let i = 0; i < 60; i++) {
            const a = i / 60 * TAU + W.t * 0.3, r3 = 54 + Math.sin(W.t * 2 + i) * 5;
            rect(fxx + Math.cos(a) * r3 * (i % 3 ? 1 : 0.6) - 3, yy - 20 + Math.sin(a) * r3 * (i % 3 ? 1 : 0.6) * 0.7 - 3, 7, 7, SEA2[i % 4 + 2], AL(0.95));
          }
        }
      }
    };
    g2.interUI = () => {
      const f2 = g2.fg;
      if (f2 && f2.st === "bite") {
        const w = 180, x = (VW - w) / 2, y = VH - 58;
        rect(x - 2, y - 2, w + 4, 10, K2.ink, AL(0.85));
        rect(x, y, w * clamp(f2.k, 0, 1), 6, K2.gold, EM);
        text("\uC5F0\uB2EC\uC544 \uB20C\uB7EC \uB04C\uC5B4\uC62C\uB9AC\uAE30", VW / 2, y - 20, K2.pap, "b", 1, K2.ink);
      }
      const q = g2.gl;
      if (q && g2.mode === "play" && !SC.on && !g2.tug && !(W.B && W.B.seen && !W.B.dying)) {
        q.t += 1 / 60;
        const a = clamp(q.t * 3, 0, 1) * (q.t < 5 ? 1 : 0.55), x = Math.round((VW - tw(q.s, "s")) / 2), y = p().role ? 14 : 10;
        const e = clamp(q.t * 2.4, 0, 1);
        const gw = tw(q.s, "s");
        rect(x - 2, y - 1, (gw + 14) * e, 16, K2.ink, AL(0.62 * a));
        rect(x - 2, y - 1, 2, 16, K2.gold, AL(a));
        text(q.s, x + 6 + (1 - e) * -14, y, q.t < 5 ? K2.pap : K2.dim, "s", 0, null, a);
      }
    };
  }

  // web/src/main.js
  skin([B1, B2, B3, B4, B5]);
  var g = { mode: "boot", p: null, later: [], tug: null, letter: null, pick: null, ld: 0, fade: 1, fT: 0, menu: null, rt: 0 };
  SC.g = g;
  Object.assign(T3, T2);
  Object.assign(C, C2);
  for (const k in S2) C["s_" + k] = [["", S2[k]]];
  var ORDER = ["0a", "1a", "1e", "1j", "1b", "1f", "1d", "1i", "1g", "1k", "1c", "1l", "1h", "b1", "i1", "2a", "2e", "2b", "2j", "2f", "2k", "2d", "2g", "2i", "2c", "2l", "2h", "b2", "i2", "3a", "3e", "3k", "3b", "3i", "3f", "3d", "3j", "3l", "3g", "3c", "3h", "b3", "i3", "4a", "4e", "4i", "4b", "4k", "4f", "4j", "4d", "4g", "4c", "4l", "4h", "b4", "i4", "5a", "5e", "5i", "5b", "5k", "5f", "5j", "5d", "5g", "5l", "5c", "5h", "b5"];
  var NAME = { 1: "\uB9C8\uB978 \uD56D\uAD6C", 2: "\uD558\uB298 \uC218\uC0B0\uC2DC\uC7A5", 3: "\uB9C9\uCC28", 4: "\uD558\uB298\uBC14\uB2E4", 5: "\uC218\uBA74 \uC704" };
  var newSave = (d) => ({ ver: 2, mv: 3, lv: "0a", cp: null, diff: d, rig: "knife", lvl: { knife: 1, anchor: 1, harpoon: 1 }, hpUp: 0, potM: 3, slots: 3, perks: [], eq: [], sk: [null, null], skO: [], coin: 0, fl: {}, deaths: 0, time: 0, clear: 0, stat: {} });
  g.goto = async (id, o = {}) => {
    if (g.mode === "load") return;
    const v = S.v;
    if (!D.lv[id]) {
      const i = ORDER.indexOf(id);
      id = ORDER.slice(i).find((q) => D.lv[q]);
    }
    g.mode = "load";
    g.fT = 1;
    SC.act = [];
    C4.reset();
    SC.cg = null;
    U.bub = null;
    U.toast = null;
    U.pops.length = 0;
    W.zone = null;
    W.moonY = 0;
    W.moonT = 0;
    W.dim = 0;
    W.over = 0;
    await g.wait(() => g.fade > 0.98);
    g.later.length = 0;
    g.tug = null;
    g.card = null;
    g.pick = null;
    g.letter = null;
    const boss = D.lv[id].k.boss;
    if (v.lv !== id || o.fresh) {
      v.lv = id;
      v.cp = null;
    }
    g.ld = 0;
    await loadLevel(id, (q) => g.ld = q);
    const ch2 = id[0] === "i" ? +id[1] : +(id[0] === "b" ? id[1] : id[0]);
    g.ch = ch2;
    g.gl = null;
    spawn(id);
    g.role(id);
    if (GOAL[id] && id !== "0a" && id[0] !== "i" && !o.nog) g.goal(GOAL[id]);
    g.mode = "play";
    g.title = 0;
    A.bgm(boss ? v.fl["b" + boss + "_in"] ? bossBgm(boss) : null : W.th.bgm);
    if (!boss && !o.re && id[0] !== "i" && id !== "0a") g.card = { ch: ch2, n: W.lv.name, t: 0, big: id[1] === "a" && !o.re };
    save();
    g.fT = 0;
    I.p = {};
    for (const b in I.h) I.h[b] = false;
  };
  var bossBgm = (b) => ({ 1: "boss1", 2: "boss1", 3: "boss3", 4: "boss4", 5: "boss5" })[b];
  g.wait = (f2) => new Promise((r3) => {
    g.waits.push([f2, r3]);
  });
  g.waits = [];
  function spawn(id) {
    const l = W.lv, v = S.v;
    let sx = 60, sy = 200;
    const st = l.E.find((e) => e.t === "start");
    if (st) {
      sx = st.x;
      sy = st.y;
    }
    l.E.forEach((e, i) => {
      if (e.t === "stall" && v.cp === i) {
        sx = e.x + 30;
        sy = e.y;
      }
    });
    const old = g.p;
    g.p = W.P = new Player(sx, sy);
    g.p.pot = v.potM;
    if (LVN[id]) l.name = LVN[id];
    (MORE[id] || []).forEach(([t, x, u], j) => {
      const X6 = x * TS + 8;
      let y = null;
      for (let Y6 = 40; Y6 < l.h * TS && y === null; Y6 += TS) if (!solid(X6, Y6) && !solid(X6, Y6 - TS * 2)) {
        const q = ground(X6, Y6, TS * 2);
        if (q !== null) y = q;
      }
      if (y !== null) {
        const m2 = mob(t, X6, y - (u || 0), {});
        m2.sid = l.E.length + j;
        W.mobs.push(m2);
      }
    });
    l.E.forEach((q, i) => {
      const e = { ...q, sid: i };
      if (e.t === "race") return;
      if (e.mob) {
        const m2 = mob(e.t, e.x, e.y, { coat: e.coat });
        m2.sid = i;
        W.mobs.push(m2);
        return;
      }
      if (e.t === "start") return;
      if (e.t === "boss") {
        g.bossE = e;
        return;
      }
      if (e.t === "mid") {
        if (!v.fl["md" + e.k]) W.ents.push(midE(e));
        return;
      }
      if (e.t === "arena") {
        if (!v.fl[id + "ar" + i]) {
          e.key = id + "ar" + i;
          W.ents.push(arena(e));
        }
        return;
      }
      if (e.t === "trig") {
        if (!v.fl[e.id] || e.id === "x") W.ents.push(trig(e));
        return;
      }
      if (e.t === "npc") {
        const n2 = NPC[e.id];
        if (!n2 || n2.need && !v.fl["ev_" + n2.need]) return;
        W.ents.push(npc(e, n2));
        return;
      }
      if (EN[e.t]) {
        EN[e.t](e);
        if (!e.gone) W.ents.push(e);
      }
    });
    {
      const q = rope(id);
      if (q) W.ents.unshift(q);
    }
    if (l.k.boss) {
      const w = l.w * TS;
      W.cam.lock = { x0: 16, x1: w - 16 };
      const f2 = ground(sx, sy - 60);
      W.cam.lock.y = void 0;
      const b = mkBoss(l.k.boss, g.bossE.x, g.bossE.y);
      W.mobs.push(b);
      b.sceneK = "b" + l.k.boss;
      g.p.x = sx;
      g.p.face = 1;
    }
    snapCam();
    if (l.k.boss) {
      const b = W.B, k = b.sceneK;
      const go = () => {
        b.st = "idle";
        b.cd = 1;
        b.seen = 1;
        b.anim("idle", 1.2, 1);
        A.bgm(bossBgm(l.k.boss), 0.4);
        sfx("roar", 0.8);
        shake(0.7);
      };
      if (!v.fl[k + "_in"]) {
        W.cb.later(0.7, () => g.scene(k + "_in", () => go()));
      } else W.cb.later(0.8, go);
    }
  }
  var FLY2 = /* @__PURE__ */ new Set(["flyf", "gull", "puffer", "jelly", "ray", "seah", "squid", "sunf"]);
  var MDfly = (t) => FLY2.has(t);
  function midE(e) {
    return { ...e, st: 0, step(dt) {
      const p = W.P;
      if (this.st && W.arena === this && !p.dead && p.st !== "cut") {
        const a0 = e.x + p.w + 3, a1 = e.x + e.w - p.w - 3;
        if (p.x < a0) {
          p.x = a0;
          if (p.vx < 0) p.vx = 0;
        } else if (p.x > a1) {
          p.x = a1;
          if (p.vx > 0) p.vx = 0;
        }
      }
      if (!this.st && p.x > e.x + 70 && Math.abs(p.y - e.y) < 120 && p.gr && p.st === "free") {
        this.st = 1;
        W.arena = this;
        W.cam.lock = { x0: e.x - 34, x1: e.x + e.w + 34 };
        for (const x of [e.x - 4, e.x + e.w + 4]) W.sol.push(this["g" + (x < e.x + 9 ? 0 : 1)] = { x: x - 5, y: e.y - 420, w: 10, h: 420, gate: 1 });
        sfx("gate", 0.8);
        shake(0.3);
        W.mobs = W.mobs.filter((m2) => m2.boss);
        const L = mkMid(e.k, e.x + e.w - 110, e.y);
        this.L = L;
        for (const b2 of L) W.mobs.push(b2);
        const b = L[0];
        W.B = b;
        b.mE = this;
        const go = () => {
          for (const q of L) {
            q.st = "idle";
            q.cd = q.m ? 9 : 0.9;
            q.seen = 1;
            q.anim("idle", 1.4, 1);
          }
          A.bgm(e.k === 4 ? "doll" : "mid", 0.4);
          sfx("roar", 0.7);
          shake(0.6);
        };
        A.bgm(null, 0.5);
        if (C["m" + e.k + "_in"] && !S.v.fl["m" + e.k + "_in"]) W.cb.later(0.5, () => g.scene("m" + e.k + "_in", go));
        else W.cb.later(0.6, go);
      }
    }, open() {
      W.sol = W.sol.filter((q) => q !== this.g0 && q !== this.g1);
      W.arena = null;
      W.cam.lock = null;
      this.gone = 1;
      sfx("gate", 0.6);
    }, draw() {
      if (this.st) for (const q of [this.g0, this.g1]) for (let i = 0; i < 3; i++) spr("misc", "gate", 0, q.x + 5 - W.cx, e.y - W.cy - i * 96);
    } };
  }
  g.midDown = (b) => {
    const e = b.mE, v = S.v;
    A.bgm(null, 0.6);
    W.cb.later(2.1, () => {
      W.over = 0;
      for (const q of e.L) {
        fx("boom", q.x, q.y - q.h * 0.5, { d: 0.4, s: 1.4 });
        for (let i = 0; i < 6; i++) fx("splash", q.x + rnd(-30, 30), q.y - rnd(10, 60), { d: 0.5, vy: -60 });
      }
      const keep2 = e.k === 4;
      W.mobs = W.mobs.filter((m2) => !m2.boss);
      W.B = null;
      v.fl["md" + e.k] = 1;
      v.coin += 40;
      e.open();
      const re = () => {
        A.bgm(W.th.bgm);
        g.note("\uB5A1\uBC25 \uC8FC\uBA38\uB2C8", "\uCD5C\uB300 \uCCB4\uB825 10, \uC9C4\uC8FC 40\uAC1C", "pearl");
        v.hpB = (v.hpB || 0) + 10;
        g.p.hpM += 10;
        g.p.hp = g.p.hpM;
        const pool = Object.keys(PK).filter((k) => !v.perks.includes(k));
        if (pool.length) {
          const ks = [];
          while (ks.length < 3 && pool.length) ks.push(pool.splice(ri(0, pool.length - 1), 1)[0]);
          g.pick = { ks, t: 0 };
        }
        save();
      };
      C["m" + e.k + "_out"] ? g.scene("m" + e.k + "_out", re) : re();
    });
  };
  g.GOAL = GOAL;
  setup(g);
  W.say = g.say = (t) => {
    if (!U.bub && !SC.on) U.bub = { l: [["\uCC0C", t]], i: 0, t: 0 };
  };
  function trig(e) {
    return { ...e, step() {
      const p = W.P;
      const dx = (p.x - e.x) * (e.back ? -1 : 1);
      if (p.st === "cut" || SC.on || dx < -18 || dx > (C[e.id] ? 150 : 18) || Math.abs(p.y - e.y) > (p.role === "mom" ? 900 : 110) || W.arena) return;
      const k = e.id;
      if (e.need && !S.v.fl[e.need]) return;
      if (C[k]) {
        if (!p.gr) return;
        this.gone = 1;
        if (!C[k].length) return;
        if (Math.abs(p.x - e.x) < 24) p.x = e.x;
        g.scene(k);
        if (p.role === "mom") {
          C4.ox = p.x;
          C4.oy = p.y;
        } else {
          C4.ox = e.x;
          C4.oy = e.y;
        }
      } else if (T3[k]) {
        this.gone = 1;
        S.v.fl[k] = 1;
        const x = TX[k];
        if (x) {
          x.note && g.memo(x.note);
          x.goal && g.goal(x.goal);
          x.tip && g.note(x.tip[0], x.tip[1], "zzi");
        }
        if (U.bub) U.bub.l = [...U.bub.l, ...T3[k]].slice(0, U.bub.i + 6);
        else U.bub = { l: [...T3[k]], i: 0, t: 0 };
      } else this.gone = 1;
    } };
  }
  function npc(e, n2) {
    const k = "npc_" + e.id;
    return { ...e, verb: "\uB9D0 \uAC78\uAE30", th: n2.w === "dongji" ? 50 : n2.fly ? 44 : 66, s: rnd(3), step(dt) {
      this.s += dt;
    }, draw() {
      const a = n2.a || "npc", wt = W.th.water && a === "npc" && D.at.npc[n2.w + "_w"], y = e.y - W.cy - (n2.fly ? 26 : 0) - (wt ? 9 + Math.sin(W.t * 1.6 + e.x) * 3 : 0);
      if (wt && Math.random() < 0.03) part(e.x + (this.fc || 1) * 8, e.y - 52, rnd(-4, 4), -rnd(20, 46), rnd(1, 1.8), hex("#d8fff4"), 2, 0, rnd(1, 3));
      shadow(e.x, e.y - (n2.fly ? 26 : 0), n2.sw || 15, 0.95);
      const fc2 = n2.w === "sit" ? -1 : W.P.x < e.x ? -1 : 1;
      if (this.fc === void 0) this.fc = fc2;
      if (this.fc !== fc2) {
        this.fc = fc2;
        this.tn = 1;
      }
      if (this.tn > 0) this.tn -= 1 / 9;
      let k2 = n2.w, sp = n2.a === "hero" ? 0.42 : 0.38;
      if (a === "npc") {
        if (this.tk && !SC.on) this.tk = 0;
        const tk = this.tk && SC.say && SC.say.w === n2.n;
        if (wt) {
          k2 += tk ? "_wt" : "_w";
          sp = tk ? 0.8 : 0.55;
        } else if (tk && D.at.npc[k2 + "_t"]) {
          k2 += "_t";
          sp = 0.9;
        }
      }
      const c = nf(a, k2);
      if (this.tn > 0 && a === "npc" && D.at.npc[n2.w + "_r"]) {
        const [ti, tf] = turnF(this.tn, fc2);
        spr(a, n2.w + "_r", ti, e.x - W.cx, y, tf < 0 ? 1 : 0);
      } else spr(a, k2, Math.floor(this.s * sp * c) % c, e.x - W.cx, y, fc2 < 0 ? 1 : 0, n2.pale ? hex("#a8b8d4") : WHITE);
      if (n2.pale) line(e.x - W.cx + 3, y - 22, e.x - W.cx + 9, y - 6, hex("#ff8a78"), rgb(0, 1, 0, 0.4));
      if (e.id === "vendor1") spr("misc", "tank", 0, e.x - W.cx - 62, y), light2(e.x - 62, e.y - 24, 90, [0.4, 0.9, 1], 0.8), !S.v.fl.ev_whale && sprR("npc", "whalet", Math.floor(this.s * 4) % 10, e.x - W.cx - 62 + Math.sin(this.s) * 4, y - 22, 0, 0.8);
    }, use() {
      this.tk = 1;
      const f2 = S.v.fl;
      W.P.face = sgn(e.x - W.P.x);
      if (!f2[k]) {
        f2[k] = 1;
        g.sceneL(n2.t, () => save());
      } else g.sceneL(n2.ev && f2["ev_" + n2.ev] && n2.done ? n2.done : n2.r);
    } };
  }
  function arena(e) {
    return { ...e, st: 0, step(dt) {
      const p = W.P;
      if (!this.st) {
        if (p.x > e.x + 70 && p.x < e.x + e.w - 60 && Math.abs(p.y - e.y) < 120 && p.st !== "cut") {
          this.st = 1;
          this.w_ = 0;
          this.s = 0;
          W.arena = this;
          W.cam.lock = { x0: e.x - 34, x1: e.x + e.w + 34 };
          if (e.w + 68 < VW) {
            const d = (VW - e.w - 68) / 2;
            W.cam.lock.x0 -= 0;
          }
          for (const x of [e.x - 4, e.x + e.w + 4]) W.sol.push(this["g" + (x < e.x + 9 ? 0 : 1)] = { x: x - 5, y: e.y - 420, w: 10, h: 420, gate: 1 });
          sfx("gate", 0.8);
          shake(0.3);
        }
        return;
      }
      this.s += dt;
      if (!p.dead && p.st !== "cut" && W.arena === this) {
        const a0 = e.x + p.w + 3, a1 = e.x + e.w - p.w - 3;
        if (p.x < a0) {
          p.x = a0;
          if (p.vx < 0) p.vx = 0;
        } else if (p.x > a1) {
          p.x = a1;
          if (p.vx > 0) p.vx = 0;
        }
      }
      if (this.st === 1) {
        const al = W.mobs.some((m2) => !m2.dead && !m2.gone && m2.ar === this);
        const hs = W.mobs.reduce((q, m2) => m2.ar === this ? q + m2.hp : q, 0);
        if (hs !== this.hs_) {
          this.hs_ = hs;
          this.sl_ = 0;
        } else if ((this.sl_ = (this.sl_ || 0) + dt) > 14) {
          this.sl_ = 0;
          for (const m2 of W.mobs) if (m2.ar === this && !m2.dead) {
            m2.x = clamp(m2.x, e.x + 60, e.x + e.w - 60);
            m2.y = (ground(m2.x, e.y - 76) ?? e.y) - (m2.fly ? 70 : 0);
            m2.vx = m2.vy = 0;
            m2.untk();
            m2.go("idle");
            m2.up = 0;
            m2.cd = 0.6;
            fx("splash", m2.x, m2.y - 10, { d: 0.4 });
          }
        }
        if (!al && this.s > 0.7) {
          if (this.w_ < e.waves.length) {
            const W_2 = e.waves[this.w_++];
            W_2.forEach((t0, i) => {
              const [t, co] = t0.split(":");
              W.cb.later(i * 0.16, () => {
                let x = e.x + e.w * ((i + 1) / (W_2.length + 1)) + rnd(-20, 20);
                if (Math.abs(x - p.x) < 54) x = p.x + (x >= p.x ? 70 : -70);
                x = clamp(x, e.x + 26, e.x + e.w - 26);
                const gy = ground(x, e.y - 76) ?? e.y;
                const m2 = mob(t, x, gy - (MDfly(t) ? 92 : 0), { coat: co, pop: 1, el: this.w_ === e.waves.length && i === 0 && e.waves.length > 1 && g.ch > 1 && e.rw > 1 });
                m2.ar = this;
                W.mobs.push(m2);
              });
            });
            this.sl_ = 0;
            this.s = -0.3;
            if (this.w_ > 1) sfx("bell", 0.35);
          } else {
            this.st = 2;
            this.s = 0;
            g.p.fin = 1;
            slow(0.2, 0.55);
            W.flash = 0.3;
            sfx("win", 0.8);
            U.toast = { s: "\uC5B4\uD68D \uC644\uB8CC", t: 0, d: 1.6 };
          }
        }
      } else if (this.st === 2 && this.s > 1) {
        this.st = 3;
        W.sol = W.sol.filter((q) => q !== this.g0 && q !== this.g1);
        W.arena = null;
        W.cam.lock = null;
        this.gone = 1;
        S.v.fl[e.key] = 1;
        sfx("gate", 0.6);
        const pool = Object.keys(PK).filter((k) => !S.v.perks.includes(k));
        if (e.rw < 2 && S.v.perks.length > 0 || S.v.perks.length >= [0, 6, 10, 14, 18, 22][g.ch]) {
          S.v.coin += 20;
          g.note("\uC5B4\uD68D", "\uC9C4\uC8FC 20\uAC1C", "pearl");
        } else if (pool.length) {
          const ks = [];
          while (ks.length < 3 && pool.length) ks.push(pool.splice(ri(0, pool.length - 1), 1)[0]);
          g.pick = { ks, t: 0 };
        } else {
          S.v.coin += 40;
          g.note("\uC5B4\uD68D", "\uC9C4\uC8FC 40\uAC1C", "pearl");
        }
        save();
      }
    }, draw() {
      if (this.st === 1 || this.st === 2) for (const q of [this.g0, this.g1]) {
        const k = clamp(this.st === 2 ? 1 - this.s : 1, 0, 1);
        for (let i = 0; i < 3; i++) spr("misc", "gate", 0, q.x + 5 - W.cx, e.y - W.cy - i * 96 + (1 - k) * 100);
      }
    } };
  }
  g.note = (h3, s, ic) => {
    U.note = { h: h3, s, ic, t: 0, d: 3.6 };
  };
  g.scene = (k, done) => {
    S.v.fl[k] = 1;
    if (!C[k]) {
      console.error("\uC7A5\uBA74 \uC5C6\uC74C " + k);
      done && done();
      return;
    }
    SC.run(C[k], () => {
      save();
      done && done();
    });
  };
  g.sceneL = (l, done) => SC.run(l, done);
  g.loadCG = async (n2) => {
    await Promise.all([0, 1, 2].map((i) => load("cg" + i, `assets/cg_${n2}${i}.png`)));
  };
  g.choose = (k) => {
    const v = S.v;
    if (k === "buy") {
      if (v.coin >= 60) {
        v.coin -= 60;
        v.fl.ev_whale = 1;
        SC.q = [["\uC218\uC871\uAD00 \uC7A5\uC218", "\u2026\uC9C4\uC9DC \uB193\uC544\uC900\uB2E4\uACE0? \uC9C4\uC8FC 60\uAC1C\uC9DC\uB9AC\uB97C?"], { sfx: "splash" }, { w: 0.4 }, ["\uC0C8\uB07C \uACE0\uB798", "\uBFCC\uC6B0."], ["\uCC0C", "\uD558\uB298\uB85C \uC62C\uB77C\uAC14\uB2E4. \uBE60\uB974\uB124."], ["\uC774\uB808", "\uC791\uC740 \uAC74 \uB194\uC8FC\uB294 \uAC70\uC57C."]];
        SC.i = 0;
        SC.t = 0;
        SC.new = 1;
        save();
      } else {
        delete v.fl.npc_vendor1;
        SC.q = [["\uC218\uC871\uAD00 \uC7A5\uC218", "\uC9C4\uC8FC\uAC00 \uBAA8\uC790\uB77C\uB124. \uBAA8\uC544\uC11C \uB2E4\uC2DC \uC640. \uC598\uB294 \uC5B4\uB514 \uC548 \uAC00."]];
        SC.i = 0;
        SC.t = 0;
        SC.new = 1;
      }
    } else if (k === "take") {
      delete v.fl.b5_in;
      SC.q = [...C.b5_take];
      SC.i = 0;
      SC.t = 0;
      SC.new = 1;
    } else if (k === "cut") {
      SC.q = [{ lb: 1 }, ...C.b5_cut, { lb: 0 }];
      SC.i = 0;
      SC.t = 0;
      SC.new = 1;
    } else SC.next();
  };
  g.sinkZ = (sk) => {
    const p = W.P;
    p.zzSink = 0.01;
    if (sk) p.zzSink = 9;
  };
  g.goHome = () => {
    SC.q = null;
    (async () => {
      await g.goto("0a", { re: 1, nog: 1 });
      g.gl = null;
      const e = W.ents.find((q) => q.t === "laundry");
      W.mobs = [];
      W.ents = W.ents.filter((q) => ["laundry", "house", "seap", "deco3"].includes(q.t));
      const sp = W.ents.find((q) => q.t === "seap");
      if (sp) {
        sp.out = 0;
        sp.dx = 0;
      }
      const p = W.P;
      p.role = null;
      p.pose = null;
      p.x = e.x + 124;
      p.y = e.y;
      p.noZ = 1;
      p.face = -1;
      W.band = 1;
      W.bandT = 1;
      W.seaK = 0;
      snapCam();
      W.bcy = W.cam.y;
      g.homeRain = 1;
      A.bgm("end");
      SC.keep = 0;
      SC.run(C.home, () => {
        const all2 = LT.filter(([i]) => D.lv[i]).every(([i]) => S.v.fl["lt_" + i]);
        g.homeRain = 0;
        SC.run([...all2 ? C.letters : [], ...C.post], () => {
        });
      });
    })();
  };
  g.clear = () => {
    S.v.clear = 1;
    S.v.lv = "1a";
    S.v.cp = null;
    save();
    SC.q = null;
    SC.cg = null;
    g.homeRain = 0;
    setTimeout(() => g.toTitle(), 50);
  };
  W.cb = {
    save: () => save(),
    later: (t, f2) => {
      const o = W.fxo, b = W.fxb;
      g.later.push([t, o ? () => {
        const p = W.fxo, c = W.fxb;
        W.fxo = o;
        W.fxb = b;
        try {
          f2();
        } finally {
          W.fxo = p;
          W.fxb = c;
        }
      } : f2]);
    },
    coin,
    toast: (s, d = 2.2) => U.toast = { s, t: 0, d },
    pop: (x, y, s) => U.pops.push({ x, y, s, t: 0 }),
    scene: (k, f2) => g.scene(k, f2),
    letter: (id) => {
      const l = LT.find((q) => q[0] === id);
      sfx("letter", 0.9);
      if (l) {
        g.letter = { s: l[1], t: 0 };
      }
      S.v.coin += 10;
      save();
    },
    stall: (e) => {
      const v = S.v, p = W.P;
      v.cp = e.sid;
      p.hp = p.hpM;
      p.pot = v.potM;
      p.en = Math.max(p.en, p.enM * 0.5);
      p.gr && (p.vx = 0);
      sfx("save", 0.9);
      num(p.x, p.y - 50, "\uD479 \uC26C\uC5C8\uB2E4", 3);
      save();
      const k = "st_" + v.lv + e.sid, sc = +v.lv[0] || 1, SL = STALLC[sc] || [], n2 = v.fl["stN" + sc] || 0;
      const open = () => {
        g.mode = "shop";
        A.muffle(1);
        Shop.open();
      };
      if (!v.fl[k] && SL[n2]) {
        v.fl[k] = 1;
        v.fl["stN" + sc] = n2 + 1;
        g.sceneL([{ hold: "soup", hd: 2.2 }, { w: 0.5 }, ...SL[n2], { hold: 0 }], open);
      } else open();
    },
    fell: () => {
      g.fT = 1;
      g.fall = 1;
      g.p.st = "cut";
      g.p.cut = {};
    },
    die: () => {
      g.dead = 0;
    },
    killed: () => {
    },
    dodge: () => {
      S.v.stat.dg = (S.v.stat.dg || 0) + 1;
    },
    parry: () => {
      S.v.stat.pr = (S.v.stat.pr || 0) + 1;
    },
    goto: (to) => g.goto(to),
    bossDown: (b) => {
      if (b.mid) {
        g.midDown(b);
        return;
      }
      const n2 = W.lv.k.boss;
      A.bgm(null, 0.6);
      W.cb.later(2.4, () => {
        W.over = 0;
        W.mobs = W.mobs.filter((m2) => m2 === b);
        const v = S.v;
        if (!v.fl["bd" + n2]) {
          v.fl["bd" + n2] = 1;
          if (v.slots < 8) v.slots++;
          v.coin += 60;
          g.note(n2 === 1 ? "\uB2FB\uC744 \uC5BB\uC5C8\uB2E4" : n2 === 2 ? "\uC791\uC0B4\uCD1D\uC744 \uC5BB\uC5C8\uB2E4" : "\uBBF8\uB07C \uC790\uB9AC\uAC00 \uB298\uC5C8\uB2E4", n2 < 3 ? "\uD3EC\uC7A5\uB9C8\uCC28\uC5D0\uC11C \uCC44\uBE44\uB97C \uBC14\uAFC0 \uC218 \uC788\uB2E4" : "\uC9C4\uC8FC 60\uAC1C", n2 === 1 ? "ic_anchor" : n2 === 2 ? "ic_harpoon" : "pearl");
        }
        if (n2 === 5) {
          g.scene("ending");
          return;
        }
        g.scene("b" + n2 + "_out");
      });
    },
    tug: () => g.tugStart(),
    finale: (b) => {
      b.shut = 1;
      W.proj.length = 0;
      g.scene("finale");
    }
  };
  g.tugStart = (fin) => {
    const b = W.B, p = W.P;
    p.unhook();
    p.st = "tug";
    p.vx = p.vy = 0;
    p.atk = null;
    p.gr = true;
    const gy = ground(p.x, p.y - 10);
    if (gy) p.y = gy;
    p.face = sgn((b.hx ? b.hx() : b.x) - p.x);
    p.an = "";
    p.anim("tug", 0.7, 1);
    g.tug = { b, t: 0, pr: fin ? 0.12 : 0.18, d: pick([-1, 1]), dt: rnd(0.7, 1.1), fin, lim: fin ? 30 : 5, ok: 0 };
    b.can = 0;
    sfx("latch", 1);
    sfx("reel", 0.8);
    A.muffle(0);
    W.cam.focus = null;
    if (!S.v.fl.tugT) {
      S.v.fl.tugT = 1;
      g.tug.help = 3;
    }
  };
  g.tugFinal = () => {
    SC.q = null;
    SC.lbT = 0;
    W.cam.focus = null;
    const b = W.B;
    b.st = "stun";
    b.s = -99;
    b.shut = 0;
    b.anim("stun", 0.9, 1);
    g.tugStart(1);
    A.bgm("boss5");
  };
  var TGA = (b) => ["tug", "tugh", "tugd", "tugw"].every((n2) => D.at[b.a] && D.at[b.a][n2]);
  function tugPose(b, m2) {
    b.tgA = m2;
    if (b.a === "hero") {
      b.an = { m: "tug", h: "tugp", d: "tugs", w: "hurt" }[m2];
      b.al = m2 === "w" ? 0 : 1;
      b.ad = { m: 0.6, h: 0.72, d: 0.42, w: 0.5 }[m2];
      return;
    }
    if (!TGA(b) && b.a !== "b5") return;
    const n2 = b.a === "b5" && m2 === "w" ? "hurt" : "tug" + (m2 === "m" ? "" : m2);
    if (b.an !== n2) {
      b.an = n2;
      b.at = 0;
      b.al = m2 === "w" ? 0 : 1;
      b.ad = { m: 0.85, h: 0.75, d: 0.5, w: 0.62 }[m2];
    }
  }
  function stepTug(dt) {
    const q = g.tug, b = q.b, p = W.P;
    q.t += dt;
    b.st = "stun";
    b.s = 0;
    const hx = b.hx ? b.hx() : b.x, hy = b.hy();
    if (q.win !== void 0) {
      const u = q.win += dt, L = 0.36, D_ = 0.95, air = b.a !== "b3" && b.a !== "b5";
      if (u > L && !q.lift) {
        q.lift = 1;
        tugPose(b, "w");
        sfx("fling", 1, 0.8);
        sfx("reel", 1, 1.6);
        sfx("swingh", 0.8, 1.2);
        shake(0.7, -p.face, -1);
        slow(0.4, 0.22);
        W.ca = 3;
        vib(60);
        {
          const gy = ground(hx, hy - 10, 260) ?? b.y;
          W.fx.push({ a: "wfx", n: "wc_pull", x: hx, y: gy + 3, t: 0, d: 0.75, f: 0, r: 0, s: 1.15 }, { a: "wfx", n: "wc_ring", x: hx, y: gy - 2, t: 0, d: 0.8, f: 0, r: 0, s: 0.75, back: 1 });
        }
        for (let i = 0; i < 14; i++) part(hx + rnd(-30, 30), hy + rnd(-10, 40), rnd(-160, 160), -rnd(80, 320), rnd(0.5, 1), hex(i % 2 ? "#d8fff6" : "#7cd0c0"), 0, 460, rnd(2, 4));
      }
      if (q.lift) {
        const k = clamp((u - L) / (D_ - L), 0, 1);
        if (air) {
          b.y = q.y0 - Math.sin(k * Math.PI) * 92;
          b.x = clamp(q.x0 - p.face * k * 46, b.L + 20, b.R - 20);
        } else b.y = q.y0 - (b.a === "b3" ? Math.sin(k * Math.PI) * 70 : 0);
      }
      p.line2 = q.lift && u > D_ - 0.12 ? null : [hx, hy, 0];
      W.cam.z = 1 + 0.05 * (1 - Math.min(1, Math.max(0, u - L) / 0.3));
      if (u >= D_) {
        b.y = q.y0;
        endTug();
      }
      return;
    }
    q.dt -= dt;
    if (q.dt < 0) {
      q.d *= -1;
      q.dt = rnd(0.65, 1.2) * (q.fin ? 1.1 : 1);
      sfx("reel", 0.5, 0.8);
      shake(0.26, q.d, 0);
      q.jk = 0.16;
    }
    q.jk = (q.jk || 0) - dt;
    const ok = I.x && I.x === -q.d, bad = I.x === q.d;
    q.ok = damp(q.ok, ok ? 1 : 0, 10, dt);
    q.pr += dt * (ok ? 0.46 : bad ? -0.17 : -0.05) * (q.fin ? 0.6 : 1);
    if (I.p.atk || I.p.hook) {
      q.pr += 0.018;
      q.tapT = 0.14;
      sfx("reel", 0.18, 1.5);
    }
    q.tapT = (q.tapT || 0) - dt;
    q.pr = clamp(q.pr, 0.04, 1);
    if (ok && Math.random() < dt * 14) sfx("reel", 0.3, 1 + q.pr * 0.6);
    const md = ok || q.tapT > 0 ? "d" : bad || q.jk > 0 ? "h" : "m";
    if (md !== q.md) {
      q.mh = (q.mh || 0) + dt;
      if (q.mh > 0.07 || !q.md) {
        q.md = md;
        q.mh = 0;
      }
    } else q.mh = 0;
    const M = q.md || "m";
    tugPose(b, M);
    const hn = { d: "tugp", h: "tugs", m: "tug" }[M];
    if (p.an !== hn) {
      p.an = "";
      p.anim(hn, { d: 0.8, h: 0.42, m: 0.7 }[M], 1);
    }
    const dir = sgn(hx - p.x) || 1, gap = Math.abs(hx - p.x);
    if (M === "d") {
      if (gap > 92 && b.a !== "b5" && b.a !== "b3") b.x = clamp(b.x - dir * 30 * dt, b.L + 20, b.R - 20);
      moveX(p, -dir * 13 * dt);
    } else if (M === "h") {
      if (gap > 84) moveX(p, dir * 58 * dt);
      if (Math.random() < dt * 26) fx("dust", p.x + dir * rnd(4, 14), p.y - 2, { d: 0.34, s: 0.8, vx: -dir * rnd(20, 70) });
    } else if (Math.random() < dt * 5) fx("dust", p.x + dir * 10, p.y - 2, { d: 0.3, s: 0.6 });
    p.x = clamp(p.x, b.L - 4, b.R + 4);
    if (b.a !== "b5") b.face = -dir;
    p.face = dir;
    const tn = M === "m" ? 1 : M === "d" ? 0.5 : 1.8;
    p.line2 = [hx + rnd(-1, 1) * tn, hy + rnd(-1, 1) * tn, 0];
    if (Math.random() < 0.55) {
      const u = rnd(0, 1);
      part(lerp(p.x, hx, u), lerp(p.y - 40, hy, u), rnd(-20, 20), -20, 0.3, hex(q.pr > 0.72 ? "#ffcf6a" : W.th.line), 4);
    }
    shake(0.04 + q.pr * 0.1);
    W.cam.z = 1 + q.pr * 0.06;
    if (q.fin) W.moonY = lerp(W.moonY, 60 + q.pr * 90, dt * 2);
    if (q.pr >= 1 || q.fin && q.t > q.lim) {
      q.win = 0;
      q.x0 = b.x;
      q.y0 = b.y;
      p.an = "";
      p.anim("tugw", 0.95, 0);
      sfx("charge", 0.7, 1.3);
    } else if (q.t > q.lim) endTug();
  }
  function endTug() {
    const q = g.tug, b = q.b, p = W.P;
    g.tug = null;
    p.line2 = null;
    p.st = "par";
    p.an = "";
    if (q.win === void 0) p.anim("set", 0.5);
    else if (q.pr >= 1) {
      p.st = "cat";
      p.anim("catch", 1.15);
      p.iT = 0;
    } else {
      p.anim("tugw", 0.95, 0);
      p.at = 0.93;
    }
    b.tgA = 0;
    if (q.y0 !== void 0) b.y = q.y0;
    p.inv = 1.2;
    const full2 = q.pr >= 1;
    const hx = b.hx ? b.hx() : b.x, hy = b.hy();
    sfx("break", 0.9);
    sfx("hitb", 1);
    sfx("splash", 1);
    sfx("splash", 0.7, 0.7);
    W.flash = 0.16;
    W.ca = 2.4;
    stop2(0.13);
    slow(0.42, 0.8);
    shake(1, 0, 1.4);
    shock(hx - W.cx, hy - W.cy, 0.7);
    vib(120);
    if (full2 || q.fin) {
      const gy = ground(hx, hy - 10, 260) ?? b.y, big2 = clamp((b.h || 60) / 84, 0.9, 1.35);
      W.fx.push({ a: "wfx", n: "wc_ring", x: hx, y: gy - 2, t: 0, d: 1.05, f: 0, r: 0, s: big2, back: 1 }, { a: "wfx", n: "wc_crown", x: hx, y: gy + 4, t: 0, d: 1.3, f: 0, r: 0, s: big2, l: [0.5, 1, 0.95], lr: 240 });
      W.cb.later(0.2, () => W.fx.push({ a: "wfx", n: "wc_ring", x: hx, y: gy - 2, t: 0, d: 0.9, f: 0, r: 0, s: big2 * 0.7, back: 1 }));
      for (let i = 0; i < 16; i++) {
        const A2 = -Math.PI / 2 + rnd(-1.05, 1.05), v = rnd(150, 360);
        W.fx.push({ a: "wfx", n: "wc_glint", x: hx + rnd(-20, 20), y: gy - rnd(8, 40), t: -rnd(0, 0.12), d: rnd(0.7, 1.25), f: 0, r: 0, s: 1, vx: Math.cos(A2) * v, vy: Math.sin(A2) * v, g: 520, lp: rnd(2, 3.4) });
      }
      U.catch_ = { t: 0 };
      U.toast = null;
    } else {
      for (let i = 0; i < 6; i++) fx("splash", hx + rnd(-40, 40), hy + rnd(-10, 40), { d: 0.5, vy: -rnd(30, 120) });
      U.toast = { s: "\uB193\uCCE4\uB2E4\u2026", t: 0, d: 1.6 };
    }
    if (q.fin) {
      b.hp = 0;
      b.lose();
      return;
    }
    const d = Math.round(b.hpM * 0.11 * (has("photo") ? 1.4 : 1) * (0.35 + 0.65 * q.pr) * diff().out);
    b.hp -= d;
    num(hx, hy - 30, d, 1);
    if (has("photo") && full2) p.boost = 8;
    p.en = Math.min(p.enM, p.en + 30);
    p.vx = -p.face * 160;
    p.wjT = 0.2;
    b.an = "";
    b.wake();
    b.chk();
  }
  var acc = 0;
  var last = 0;
  var adv = 0;
  var DT = 1 / 120;
  var OB = [];
  function keep(o) {
    o.ox = o.x;
    o.oy = o.y;
  }
  function talk(p) {
    const o = W.near;
    W.near = null;
    if (W.arena || SC.on || g.tug || p.dead || !(p.gr || p.coy > 0) || !["free", "atk", "par", "cast"].includes(p.st)) return;
    let bd = 1e9;
    for (const e2 of W.ents) if (e2.use) {
      const d = Math.abs(e2.x - p.x), r3 = (e2.t === "stall" ? 58 : 46) + (e2 === o ? 12 : 0);
      if (d < r3 && Math.abs(e2.y - p.y) < 44 && d < bd) {
        W.near = e2;
        bd = d;
      }
    }
    const e = W.near;
    if (!e) return;
    const foe2 = W.mobs.some((m2) => !m2.dead && Math.abs(m2.x - p.x) < 130 && Math.abs(m2.y - p.y) < 90);
    if (foe2) {
      W.near = null;
      if (!I.taps.length) return;
    }
    let go = !foe2 && (I.p.atk || I.p.use);
    for (const [x, y] of I.taps) {
      const X6 = e.x - W.cx, Y6 = e.y - W.cy;
      if (Math.abs(x - X6) < 44 && y > Y6 - 104 && y < Y6 + 14) go = 1;
    }
    if (go) {
      p.ab = 0;
      I.p.atk = I.p.use = 0;
      I.taps.length = 0;
      p.atk = null;
      p.unhook();
      p.st = "free";
      if (Math.abs(e.x - p.x) > 4) p.face = Math.sign(e.x - p.x);
      W.near = null;
      e.use();
    }
  }
  function sim(dt) {
    if (g.p) keep(g.p);
    if (g.p && g.p.zz) keep(g.p.zz);
    keep(W.cam);
    for (const m2 of W.mobs) keep(m2);
    for (const q of W.proj) keep(q);
    for (let i = g.later.length - 1; i >= 0; i--) {
      const q = g.later[i];
      if ((q[0] -= dt) <= 0) {
        g.later.splice(i, 1);
        q[1]();
      }
    }
    const p = g.p;
    if (!p) return;
    if (W.slowT > 0) {
      W.slowT -= dt / Math.max(0.1, W.slow);
      if (W.slowT <= 0) W.slow = 1;
    }
    if (g.tug) stepTug(dt);
    else if (!g.pick && !g.letter) {
    }
    if ((p.tT = (p.tT || 0) - dt) < 0 && p.st !== "cut" && !p.dead) {
      p.tT = 0.05;
      p.tgt = p.hk ? null : p.pickT();
      if (p.tgt && p.tgt.sol && p.gr && !I.y) p.tgtS = 1;
      W.threatNow = W.threat(p);
    }
    for (const s of W.sol) if (!s.c) {
      s.dx = s.dx || 0;
    }
    for (let i = W.ents.length - 1; i >= 0; i--) {
      const e = W.ents[i];
      if (e.step) {
        W.fxo = e.fo || null;
        e.step(dt);
        W.fxo = null;
      }
      if (e.gone) W.ents.splice(i, 1);
    }
    tense(dt);
    tellStep();
    W.need = W.t - (W.needT || -9) < 0.2 ? W.need : null;
    talk(p);
    const pre = p.st;
    p.step(dt);
    for (let i = 0; i < W.mobs.length; i++) W.mobs[i].step(dt);
    for (let i = W.mobs.length - 1; i >= 0; i--) if (W.mobs[i].gone) {
      W.mobs[i].untk && W.mobs[i].untk();
      W.mobs.splice(i, 1);
    }
    W.tok = 0;
    for (const m2 of W.mobs) if (m2.tk && !m2.dead) W.tok++;
    stepWorld(dt);
    stepCam(dt);
    g.stepInter(dt);
    if (p.zzSink > 0) {
      p.zzSink += dt;
      p.noZ = p.zzSink > 1.2 ? 1 : 0;
    }
    if (W.moonT) W.moonY = damp(W.moonY || 0, 60, 1.2, dt);
    if (W.moonK) {
      W.moonB = (W.moonB || 0) + dt;
      if (W.moonB > 1.4) {
        W.moonK = 0;
        W.moonB = 0;
      }
    }
    if (p.dead) {
      g.dead = (g.dead || 0) + dt;
      if (g.dead > 1.5 && g.fT === 0) {
        g.fT = 1;
      }
      if (g.dead > 2.2 && g.fade > 0.97 && g.mode === "play") {
        g.dead = 0;
        const first = !S.v.fl.die1;
        S.v.fl.die1 = 1;
        g.goto(S.v.lv, { re: 1 }).then(() => {
          if (first) U.bub = { l: T3.die1, i: 0, t: 0 };
        });
      }
    }
    if (g.fall && g.fade > 0.97) {
      g.fall = 0;
      const s = p.safe;
      p.x = s.x;
      p.y = s.y;
      p.vx = p.vy = 0;
      p.st = "free";
      p.cut = null;
      p.inv = 1.2;
      p.unhook();
      snapCam();
      g.fT = 0;
      p.cape.forEach((c) => c.forEach((q) => {
        q.x = q.ox = p.x;
        q.y = q.oy = p.y - 34;
      }));
    }
    if (!p.dead && p.hp < p.hpM * 0.3 && p.pot > 0 && !S.v.fl.low && !U.bub) {
      S.v.fl.low = 1;
      U.bub = { l: T3.low, i: 0, t: 0 };
    }
  }
  g.step = (dt) => {
    g.rt += dt;
    W.rt = g.rt;
    pollInput();
    adv = I.p.atk || I.p.jump || I.p.ok || I.taps.length > 0;
    for (let i = g.waits.length - 1; i >= 0; i--) if (g.waits[i][0]()) {
      const w = g.waits.splice(i, 1)[0];
      w[1]();
    }
    g.fade = damp(g.fade, g.fT, g.fT ? 11 : 6, dt);
    if (Math.abs(g.fade - g.fT) < 4e-3) g.fade = g.fT;
    if (g.mode === "play") {
      S.v.time += dt;
      if (I.p.pause && !SC.on && !g.pick && !g.letter) {
        g.mode = "pause";
        g.pOpt = g.pMemo = g.pDex = 0;
        U.sel = 0;
        I.p = {};
        I.taps.length = 0;
        A.muffle(1);
        sfx("ui", 0.6);
        return;
      }
      if (g.letter) {
        g.letter.t += dt;
        if (g.letter.t > 0.8 && adv) g.letter = null;
        return;
      }
      if (g.pick) {
        g.pick.t += dt;
        W.t += dt;
        return;
      }
      if (SC.on) SC.step(dt, adv);
      else SC.step(dt, 0);
      if (W.hs > 0) {
        W.hs -= dt;
        W.cam.sh = Math.max(0, W.cam.sh - dt);
        return;
      }
      acc += dt * W.slow;
      let n2 = 0;
      while (acc >= DT && n2 < 9) {
        sim(DT);
        acc -= DT;
        n2++;
        if (n2 === 1) {
          for (const k in I.p) if (k !== "pause") I.p[k] = 0;
        }
        if (W.hs > 0) {
          acc = 0;
          break;
        }
        if (g.mode !== "play") break;
      }
      if (n2 >= 9) acc = 0;
      g.ate = n2 > 0;
    } else if (g.mode === "title" || g.mode === "intro") {
      W.t += dt;
      stepWorld(dt);
      SC.step(dt, adv);
      if (g.p) {
        const p = g.p;
        p.at += dt;
        p.cloth(dt);
      }
      g.ate = 1;
    } else {
      if (g.mode === "shop" || g.mode === "pause") W.t += dt * 0.25;
      g.ate = 1;
    }
  };
  function drawWorld(dt) {
    const c = W.cam, th2 = W.th, p = g.p;
    const sh2 = c.sh * c.sh * S.o.shake * 5;
    let bx = c.x, by = c.y;
    if (p) {
      const lk = (o, v, k) => {
        const d = v - o;
        if (c[k] === void 0 || Math.abs(d - c[k]) > 0.7) c[k] = Math.round(d);
        return v - c[k];
      };
      bx = lk(c.x, p.x, "kx");
      by = lk(c.y, p.y, "ky");
    }
    const X6 = bx + c.sx * S.o.shake + (sh2 ? rnd(-sh2, sh2) : 0), Y6 = by + c.sy * S.o.shake + (sh2 ? rnd(-sh2, sh2) : 0);
    W.cx = Math.floor(X6);
    W.cy = Math.floor(Y6);
    const fxx = X6 - W.cx, fyy = Y6 - W.cy;
    let moon = null;
    if (th2.moon) {
      const [mx, my, r3, fl] = th2.moon;
      moon = [mx * VW - W.cx * 0.012 % 60, my * 270 + Math.sin(W.rt * 0.7) * (fl ? 2.5 : 0.8) + (W.moonY || 0) + (W.moonK ? Math.sin(Math.min(1, W.moonB / 1.1) * Math.PI * 3) * 5 * (1 - Math.min(1, W.moonB / 1.1)) : 0), r3, fl || 0];
    }
    begin({ st: th2.sta, n: th2.st.length, t: W.rt, sea: W.seaK ?? th2.sea, cx: W.cx, cy: 0, stars: th2.stars, moon });
    drawBack();
    const B = W.B;
    if (B && B.drawBack && W.lv.k.boss) B.drawBack();
    drawParts(W.cx, W.cy, 0);
    layer(0.4);
    C4.drawSea();
    layer(0.6);
    drawLevel();
    layer(0.8);
    for (const e2 of W.ents) if (e2.draw && e2.t !== "mark" && e2.t !== "w") e2.draw();
    layer(1);
    if (W.near) drawNear(W.near);
    if (g.mode === "play" && !SC.on && !g.title) marks();
    SC.drawActs();
    drawFx(false);
    if (W.dim) {
      W.dimK = damp(W.dimK || 0, W.dim, 6, dt);
    } else W.dimK = damp(W.dimK || 0, 0, 6, dt);
    tellBack();
    for (const m2 of W.mobs) if (m2.x > W.cx - 260 && m2.x < W.cx + VW + 260 || m2.boss) {
      if (W.hs > 0 && m2.fl > 0) {
        const o = m2.x, j = (Math.floor(W.rt * 60) & 1 ? 1 : -1) * Math.min(3, 1 + W.hs * 22);
        m2.x += j;
        m2.draw();
        m2.x = o;
      } else m2.draw();
      if (!m2.dead && !(m2.boss && m2.noSh)) shadow(m2.x, m2.y, m2.boss ? Math.max(26, m2.w * 1.25) : m2.w + (m2.fly ? 1 : 5), m2.fly ? 0.7 : 0.95);
    }
    if (p) {
      if (p.noZ && p.zz) {
        p.zz.y = -9999;
      }
      p.draw();
      p.drawLine();
      if (!p.dead) shadow(p.x, p.y, 12, 1);
    }
    drawProj();
    drawFx(true);
    for (const e2 of W.ents) if (e2.draw && (e2.t === "mark" || e2.t === "w")) e2.draw();
    for (const f2 of W.fx) if (f2.yk) {
      const k = 1 - f2.t / f2.d, L = f2.yk;
      for (let i = 1; i < L.length; i++) {
        const a = L[i - 1], b = L[i], x0 = a[0] - W.cx, y0 = a[1] - W.cy, x1 = b[0] - W.cx, y1 = b[1] - W.cy, ex = (x1 - x0) * 0.12, ey = (y1 - y0) * 0.12;
        line(x0 - ex, y0 - ey, x1 + ex, y1 + ey, hex("#1c98a8"), rgb(0, 1, 0, k * 0.8), Math.max(1, Math.round(7 * k)));
        line(x0 - ex, y0 - ey, x1 + ex, y1 + ey, hex("#a8fff0"), EM, Math.max(1, Math.round(4 * k)));
        line(x0 - ex * 1.6, y0 - ey * 1.6, x1 + ex * 1.6, y1 + ey * 1.6, hex("#ffffff"), EM, Math.max(1, Math.round(2 * k)));
      }
    }
    for (const f2 of W.fx) if (f2.bolt) {
      let q = [f2.x - W.cx, f2.y - W.cy];
      const n2 = 6, k = 1 - f2.t / f2.d;
      for (let i = 1; i <= n2; i++) {
        const t = i / n2, x = lerp(f2.x, f2.x2, t) - W.cx + (i < n2 ? rnd(-10, 10) : 0), y = lerp(f2.y, f2.y2, t) - W.cy + (i < n2 ? rnd(-10, 10) : 0);
        line(q[0], q[1], x, y, hex("#5ae0f0"), rgb(0, 1, 0, k), 4);
        line(q[0], q[1], x, y, hex("#ffffff"), EM, 2);
        q = [x, y];
      }
      light2(f2.x2, f2.y2, 110, [0.5, 0.9, 1], k * 1.6);
    }
    drawParts(W.cx, W.cy, 1);
    drawNums();
    C4.draw(1);
    g.drawInter();
    const lo = (W.beat || 0) * 0.2 + (p && !p.dead && p.hp < p.hpM * 0.3 ? 0.16 + 0.08 * Math.sin(W.rt * 4) : 0);
    const dk = 1 - (W.dimK || 0) * 0.62, am = th2.amb;
    const e = { amb: [am[0] * dk, am[1] * dk, am[2] * dk], t: W.rt, rain: (th2.rain || g.homeRain ? 1 : 0) * (W.lv.k.rain || g.homeRain ? 1 : 0.6), water: th2.water, caus: (th2.caus || (th2.sea ? 0.16 : 0)) * dk, wet: th2.wet, cx: W.cx, cy: W.cy, fog: th2.fog, shock: W.shock ? [W.shock.x, W.shock.y, W.shock.r, W.shock.p] : null };
    const kx = moon ? Math.max(-0.7, Math.min(0.7, (moon[0] / VW - 0.5) * 1.7)) : th2.kx ?? -0.35, kn = Math.hypot(kx, 0.62, 0.55);
    e.kd = [kx / kn, 0.62 / kn, 0.55 / kn];
    const kr = th2.rim || [0.16, 0.15, 0.12];
    e.kc = [kr[0] * dk, kr[1] * dk, kr[2] * dk];
    e.aok = th2.ao ?? 0.9;
    if (moon) e.sun = [moon[0], moon[1], 1];
    else if (th2.at) e.sun = [th2.at[0] * VW - W.cx * 0.02 % 50 + Math.sin(W.rt * 0.13) * 14, th2.at[1], 1];
    const sk = th2.rk * (1 - (W.dimK || 0) * 0.7);
    e.sunc = [th2.sc[0] * sk * 0.42, th2.sc[1] * sk * 0.42, th2.sc[2] * sk * 0.42];
    e.rayk = sk;
    e.kd = e.sun && !moon ? (() => {
      const x = Math.max(-0.7, Math.min(0.7, (e.sun[0] / VW - 0.5) * 1.7)), n2 = Math.hypot(x, 0.62, 0.55);
      return [x / n2, 0.62 / n2, 0.55 / n2];
    })() : e.kd;
    post(e);
    rays(e);
    return { rayc: th2.sc, tone: 0.85, fx: fxx, fy: -fyy, ca: W.ca, flash: W.flash, hurt: Math.max(W.hurt, lo), zoom: c.z, sat: p && p.dead ? 0.35 : W.slow < 1 && W.slowT > 0 ? 0.8 : 1, vig: 0.34 + (W.dimK || 0) * 0.3, bl: 0.85 };
  }
  var lerpO = (o, k) => {
    if (o.ox === void 0 || Math.abs(o.x - o.ox) + Math.abs(o.y - o.oy) > 40) return;
    OB.push(o, o.x, o.y);
    o.x = o.ox + (o.x - o.ox) * k;
    o.y = o.oy + (o.y - o.oy) * k;
  };
  g.draw = (dt = 1 / 60) => {
    const mv = g.mode === "play" && W.lv && g.p && !(W.hs > 0);
    if (mv) {
      const k = Math.min(1, acc / DT);
      lerpO(g.p, k);
      if (g.p.zz) lerpO(g.p.zz, k);
      lerpO(W.cam, k);
      for (const m2 of W.mobs) lerpO(m2, k);
      for (const q of W.proj) lerpO(q, k);
    }
    try {
      g.draw_(dt);
    } finally {
      for (let i = 0; i < OB.length; i += 3) {
        OB[i].x = OB[i + 1];
        OB[i].y = OB[i + 2];
      }
      OB.length = 0;
    }
  };
  g.draw_ = (dt = 1 / 60) => {
    let pr = {};
    const cg = SC.cg && SC.cg.rd;
    if (cg) {
      begin(null);
      const o = SC.drawCG();
      post({ amb: [1, 1, 1], t: g.rt, rain: o.rain ? 1 : 0, cx: 0, cy: 0 });
      pr = { zoom: o.z, fx: o.fx, fy: o.fy, vig: 0.5, bl: 0.6 };
    } else if (W.lv && g.p) {
      pr = drawWorld(dt);
    } else {
      begin(null);
      post({ amb: [1, 1, 1], t: g.rt, cx: 0, cy: 0 });
    }
    beginUI();
    if (W.lv && g.p && g.mode === "play" && !cg) {
      tellUI();
      if (!SC.on) tags();
    }
    const p = g.p;
    if (g.mode === "play" || g.mode === "shop" || g.mode === "pause") {
      const v = !SC.on && !cg && !p.dead ? 1 : 0;
      U.hudA = v;
      if (v) g.interUI();
      else if (g.fg) g.interUI();
      if (v && !g.title && !g.tug && !p.role) {
        hud(p, dt);
        bossHud(W.B, dt);
      }
      if (v && g.mode === "play" && !g.tug && !g.pick && !g.letter) buttons(p);
      if (g.tug) tugUI();
      fishUI();
      if (!cg) bubble(p, dt);
      toasts(dt);
      if (g.card) card(dt);
    }
    if (g.mode === "title") titleUI(dt);
    if (g.mode === "shop") Shop.draw(g, dt);
    if (g.mode === "pause") pauseUI();
    if (g.pick) pickUI(g.pick.ks, g.pick.t, (k) => {
      const v = S.v;
      v.perks.push(k);
      if (v.eq.length < v.slots) v.eq.push(k);
      p.calc();
      sfx("save", 0.8);
      g.pick = null;
      save();
      if (!v.fl.pk1) {
        v.fl.pk1 = 1;
        U.bub = { l: T3.c1_reward, i: 0, t: 0 };
      }
    });
    if (g.letter) letterCard(g.letter.s, g.letter.t);
    SC.drawUI(dt);
    if (g.mode === "load" || g.mode === "boot") {
      const w = 70, x = VW - w - 20, y = VH - 18;
      rect(0, 0, VW, VH, hex("#03040a"));
      rect(x, y, w, 1, hex("#26344c"));
      rect(x, y, w * g.ld, 1, K2.gold);
      if (D.at.misc) spr("misc", "zzi", 0, x + w * g.ld, y - 1 + Math.sin(g.rt * 5) * 1.5);
    }
    if (S.o.fps) text(`${g.fps || 0} fps`, VW / 2, 3, K2.dim, "t", 1);
    present({ ...pr, fade: g.fade > 0 && !cg ? [0.012, 0.016, 0.04, g.fade] : null });
  };
  function tugUI() {
    const q = g.tug, cx = VW / 2, y = VH - 30;
    const w = 170, ar = -q.d;
    rect(cx - w / 2 - 2, y - 2, w + 4, 8, K2.ink, AL(0.85));
    rect(cx - w / 2, y, w * q.pr, 4, q.pr > 0.75 ? K2.gold : K2.ver);
    rect(cx - w / 2, y, w * q.pr, 1, hex("#fff0d0"));
    spr("misc", "zzi", 0, cx - w / 2 + w * q.pr, y + 2);
    const n2 = Math.floor(q.t * 8) % 3;
    for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) {
      const x = cx + ar * (104 + k * 13 + i), c = k === n2 ? K2.gold : q.ok > 0.5 ? K2.sea : K2.dim;
      rect(x, y - 14 + i, 2, 2, c);
      rect(x, y + 4 - i + 0, 2, 2, c);
    }
    text(ar < 0 ? "\uC67C\uCABD\uC73C\uB85C \uB2F9\uACA8!" : "\uC624\uB978\uCABD\uC73C\uB85C \uB2F9\uACA8!", cx, y - 22, q.ok > 0.5 ? K2.sea : K2.pap, "l", 1, K2.ink);
    if (q.help) text("\uBB3C\uACE0\uAE30\uAC00 \uB3C4\uB9DD\uCE58\uB294 \uBC18\uB300\uCABD\uC73C\uB85C \uBC84\uD2F0\uAE30", cx, y + 12, K2.dim, "m", 1, K2.ink);
    if (I.touch) {
      blit("ring", 34, VH - 90, 56, 56, 0, 0, 64, 64, 0, K2.gold, AL(0.8));
      rect(62 + ar * 20 - 3, VH - 65, 7, 7, K2.gold);
    }
  }
  function card(dt) {
    const c = g.card;
    c.t += dt;
    const d = c.big ? 5.6 : 2.8;
    if (c.t > d) {
      g.card = null;
      return;
    }
    const a = clamp(c.t * 2, 0, 1) * clamp((d - c.t) * 2, 0, 1), x = VW / 2, y = VH * 0.3;
    if (c.big) {
      text(`\uC81C${c.ch}\uC7A5`, x, y - 24, K2.pap, "s", 1, K2.ink, a);
      const n2 = NAME[c.ch];
      text(n2, x, y - 4, K2.pap, "x", 1, K2.ink, a);
      const w = tw(n2, "x") + 60, k = clamp(c.t * 1.3 - 0.3, 0, 1);
      rect(x - w / 2 * k, y + 28, w * k, 1, K2.ver, AL(a));
      if (c.n !== n2) text(c.n, x, y + 34, K2.pap, "s", 1, K2.ink, a);
      text(CHQ[c.ch], x, y + 56, K2.gold, "b", 1, K2.ink, clamp(c.t * 1.4 - 1.2, 0, 1) * clamp((d - c.t) * 2, 0, 1));
    } else {
      text(c.n, x, y, K2.pap, "l", 1, K2.ink, a);
      rect(x - 30 * clamp(c.t * 2, 0, 1), y + 20, 60 * clamp(c.t * 2, 0, 1), 1, K2.ver, AL(a));
    }
  }
  g.toTitle = async () => {
    g.fT = 1;
    await g.wait(() => g.fade > 0.97);
    S.v = S.v || newSave(1);
    const keep2 = JSON.stringify(S.v);
    g.mode = "load";
    const tid = S.v.clear ? "4a" : "1a";
    g.ld = 0;
    await loadLevel(tid, (q) => g.ld = q);
    S.v = newSave(1);
    const e = W.lv.E.find((q) => q.t === "laundry") || W.lv.E.find((q) => q.t === "house");
    g.p = W.P = new Player(e.x + 96, e.y);
    const p = g.p;
    p.st = "cut";
    p.y = ground(p.x, p.y - 60) || p.y;
    p.an = "";
    p.anim("sit", 1.8, 1);
    p.face = 1;
    const t = { ...e };
    EN[t.t](t);
    W.ents = [t];
    W.cam.focus = null;
    W.cam.x = p.x - VW * 0.6;
    W.cam.y = p.y - VH * 0.78;
    g.hasSave = keep2 !== JSON.stringify(newSave(1)) || false;
    S.v = JSON.parse(keep2);
    g.tMode = "main";
    U.sel = 0;
    g.mode = "title";
    A.bgm("title");
    g.fT = 0;
    SC.act = [];
    W.B = null;
    U.note = null;
    U.bub = null;
    U.toast = null;
  };
  function titleUI(dt) {
    const v = S.v, x = 34, y0 = VH - 104;
    if (SC.cg || SC.on) return;
    begin2();
    const a = 1;
    const lx = Math.round(VW * 0.27);
    if (g.tMode === "main") {
      for (let i = 0; i < 46; i++) rect(i * 6, 0, 6, VH, K2.ink, AL(0.5 * (1 - i / 46)));
      spr("misc", "logo", 0, lx - 20, 86 + Math.sin(g.rt * 1.1) * 1.6);
      const L = [];
      if (g.hasSave) L.push(["\uC774\uC5B4\uC11C \uB09A\uAE30", () => {
        sfx("ok");
        g.start();
      }, `\uC81C${v.lv[0] === "b" ? v.lv[1] : v.lv[0]}\uC7A5`]);
      L.push(["\uCC98\uC74C\uBD80\uD130", () => {
        g.tMode = "diff";
        U.sel = 1;
      }]);
      if (v.clear || v.fl.bd1) L.push(["\uB300\uBB3C \uB2E4\uC2DC \uB09A\uAE30", () => {
        g.tMode = "rush";
        U.sel = 0;
      }]);
      L.push(["\uC124\uC815", () => {
        g.tMode = "opt";
        U.sel = 0;
      }]);
      L.forEach(([s, f2, r3], i) => item(x, y0 + i * 20, 150, s, f2, { f: "b", r: r3 }));
      text("\uBE44 \uC624\uBA74 \uBE68\uB798 \uAC77\uC5B4\uB77C", lx - 20, VH - 116, K2.dim, "m", 1, K2.ink);
    } else {
      rect(0, 0, VW, VH, K2.ink, AL(0.6));
      const w = 300, X6 = (VW - w) / 2;
      if (g.tMode === "diff") {
        text("\uB9DB\uC744 \uACE0\uB978\uB2E4", VW / 2, 44, K2.pap, "x", 1);
        DIFF.forEach((d, i) => {
          const y = 88 + i * 40;
          const f2 = hot(X6, y, w, 34, () => {
            S.v = newSave(i);
            g.intro();
          });
          rect(X6, y, w, 34, K2.ink, AL(0.94));
          rect(X6, y + 33, w, 1, f2 ? K2.ver : K2.line);
          if (f2) rect(X6, y, 2, 34, K2.ver);
          text(d.n, X6 + 16, y + 9, f2 ? K2.ver : K2.pap, "l");
          text(d.d, X6 + w - 14, y + 12, K2.dim, "m", 2);
        });
        back();
      } else if (g.tMode === "opt") opts(X6, w, () => {
        g.tMode = "main";
        U.sel = 0;
      });
      else {
        text("\uB300\uBB3C \uB2E4\uC2DC \uB09A\uAE30", VW / 2, 36, K2.pap, "x", 1);
        [["\uB4F1\uB300\uC9C0\uAE30", 1], ["\uACBD\uB9E4\uC0AC", 2], ["\uB9C9\uCC28", 3], ["\uBB3C\uC228", 4], ["\uB09A\uC2DC\uAFBC", 5]].filter(([, n2]) => v.fl["bd" + n2]).forEach(([s, n2], i) => item(X6, 82 + i * 24, w, s, () => {
          g.goto("b" + n2, { fresh: 1, re: 1 });
        }, { f: "b", r: "\uC81C" + n2 + "\uC7A5" }));
        back();
      }
    }
    if (!SC.on) nav();
  }
  function back() {
    item((VW - 120) / 2, VH - 34, 120, "\uB3CC\uC544\uAC00\uAE30", () => {
      g.tMode = "main";
      U.sel = 0;
    });
  }
  g.start = () => {
    const v = S.v;
    g.goto(v.lv, { re: 1 });
  };
  g.intro = () => {
    g.goto("0a");
  };
  function opts(X6, w, bk) {
    if (g.edit) {
      editUI(g);
      return;
    }
    const o = S.o;
    text("\uC124\uC815", VW / 2, 28, K2.pap, "x", 1);
    const bar = (v) => "\u25A0".repeat(Math.round(v * 5)) + "\u25A1".repeat(5 - Math.round(v * 5));
    const cy = (k, l) => () => {
      const i = (l.indexOf(l.find((q) => Math.abs(q - o[k]) < 0.01)) + 1) % l.length;
      o[k] = l[i];
      A.vol();
      layout();
      saveOpt();
    };
    const V3 = [0, 0.2, 0.4, 0.6, 0.8, 1];
    [["\uC74C\uC545", cy("bgm", V3), bar(o.bgm)], ["\uD6A8\uACFC\uC74C", cy("sfx", V3), bar(o.sfx)], ["\uD654\uBA74 \uD754\uB4E4\uB9BC", cy("shake", [0, 0.5, 1]), ["\uB054", "\uC57D\uD558\uAC8C", "\uBCF4\uD1B5"][o.shake * 2]], ["\uC9C4\uB3D9", cy("vib", [0, 1]), o.vib ? "\uCF2C" : "\uB054"], ["\uB2E8\uCD94 \uD06C\uAE30", cy("btn", [0.85, 1, 1.15, 1.3]), { 0.85: "\uC791\uAC8C", 1: "\uBCF4\uD1B5", 1.15: "\uD06C\uAC8C", 1.3: "\uC544\uC8FC \uD06C\uAC8C" }[o.btn]], ["\uB2E8\uCD94 \uC790\uB9AC", () => {
      g.edit = 1;
    }, "\uBC14\uAFB8\uAE30"], ["\uC904 \uC6B0\uC120\uC21C\uC704", cy("hk", [0, 1, 2]), ["\uC54C\uC544\uC11C", "\uACE0\uB9AC \uBA3C\uC800", "\uC801 \uBA3C\uC800"][o.hk || 0]], ["\uB2E8\uCD94 \uC9C4\uD558\uAE30", cy("op", [0.35, 0.55, 0.75, 1]), bar(o.op)], ["\uD53C\uD574 \uC22B\uC790", cy("num", [0, 1]), o.num ? "\uCF2C" : "\uB054"], ["\uD504\uB808\uC784 \uD45C\uC2DC", cy("fps", [0, 1]), o.fps ? "\uCF2C" : "\uB054"]].forEach(([s, f2, r3], i) => item(X6, 52 + i * 18, w, s, f2, { r: r3 }));
    item(X6, 52 + 10 * 18 + 5, w, "\uB3CC\uC544\uAC00\uAE30", bk, { f: "b" });
  }
  function memoUI() {
    const v = S.v, L = MEMO.filter(([k]) => v.fl["mm_" + k]), w = Math.min(470, VW - 60), x = (VW - w) / 2, y = 26;
    rect(x + 3, y + 3, w, VH - 52, hex("#06080f"), AL(0.6));
    rect(x, y, w, VH - 52, hex("#efe4c8"));
    rect(x + 22, y, 1, VH - 52, hex("#e0a090"));
    text("\uC774\uB808\uC758 \uC218\uCCA9", x + 34, y + 10, hex("#8c4c3c"), "b");
    text("\uC5C4\uB9C8\uB294 \uC65C \uB3CC\uC544\uC624\uC9C0 \uC54A\uC558\uB098", x + w - 14, y + 11, hex("#8c6c48"), "s", 2);
    const pg3 = Math.max(0, Math.ceil(L.length / 6) - 1);
    g.mPg = clamp(g.mPg ?? pg3, 0, pg3);
    let Y6 = y + 34;
    L.slice(g.mPg * 6, g.mPg * 6 + 6).forEach(([k, c, s]) => {
      text(c ? c + "\uC7A5" : "\uADF8\uB0A0", x + 34, Y6 + 1, hex("#b8502c"), "m");
      wrap(s, w - 90, "s").forEach((q) => {
        text(q, x + 66, Y6, hex("#2c2430"), "s");
        Y6 += 14;
      });
      Y6 += 8;
    });
    if (!L.length) text("\uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uC801\uC9C0 \uC54A\uC558\uB2E4.", x + 34, Y6, hex("#8c6c48"), "s");
    text(`${g.mPg + 1} / ${pg3 + 1}   \uC88C\uC6B0\uB85C \uB118\uAE30\uAE30 \xB7 \uB20C\uB7EC\uC11C \uB36E\uAE30`, VW / 2, VH - 42, hex("#8c6c48"), "m", 1);
    if (I.x && !g.mH) {
      g.mPg = clamp(g.mPg + I.x, 0, pg3);
      g.mH = 1;
      sfx("ui", 0.5);
    }
    if (!I.x) g.mH = 0;
    let cl = I.p.pause || I.p.jump || I.p.atk;
    for (const [tx] of I.taps) {
      if (tx < VW * 0.3) g.mPg = Math.max(0, g.mPg - 1);
      else if (tx > VW * 0.7) g.mPg = Math.min(pg3, g.mPg + 1);
      else cl = 1;
    }
    I.taps.length = 0;
    if (cl) {
      I.p.pause = 0;
      g.pMemo = 0;
      g.mPg = void 0;
      U.sel = 0;
    }
  }
  function pauseUI() {
    begin2();
    rect(0, 0, VW, VH, K2.ink, AL(0.72));
    const w = 300, X6 = (VW - w) / 2, v = S.v;
    if (g.pOpt) {
      opts(X6, w, () => {
        g.pOpt = 0;
        U.sel = 0;
      });
      nav();
      return;
    }
    if (g.pMemo) {
      memoUI();
      return;
    }
    if (g.pDex) {
      dexUI(clamp(g.dPg, 0, 4));
      if (I.x && !g.mH) {
        g.dPg = clamp(g.dPg + I.x, 0, 4);
        g.mH = 1;
        sfx("ui", 0.5);
      }
      if (!I.x) g.mH = 0;
      let c = I.p.pause || I.p.jump || I.p.atk;
      for (const [tx] of I.taps) {
        if (tx < VW * 0.3) g.dPg = Math.max(0, g.dPg - 1);
        else if (tx > VW * 0.7) g.dPg = Math.min(4, g.dPg + 1);
        else c = 1;
      }
      I.taps.length = 0;
      if (c) {
        I.p.pause = 0;
        g.pDex = 0;
        U.sel = 0;
      }
      return;
    }
    text("\uC7A0\uC2DC \uC26C\uAE30", VW / 2, 40, K2.pap, "x", 1);
    if (g.gl) text("\uD560 \uC77C   " + g.gl.s, VW / 2, VH - 26, K2.gold, "s", 1);
    const m2 = Math.floor(v.time / 60);
    const n2 = LT.filter(([i]) => v.fl["lt_" + i]).length, T5 = LT.filter(([i]) => D.lv[i]).length;
    text(`\uB09A\uC2DC\uD55C \uC2DC\uAC04 ${Math.floor(m2 / 60)}\uC2DC\uAC04 ${m2 % 60}\uBD84   \uD3B8\uC9C0 ${n2}/${T5}   \uCC54\uC9C8 ${v.stat.pr || 0}\uBC88   \uC4F0\uB7EC\uC9D0 ${v.deaths}\uBC88`, VW / 2, 72, K2.dim, "m", 1);
    item(X6, 100, w, "\uACC4\uC18D\uD558\uAE30", () => g.resume(), { f: "b" });
    item(X6, 122, w, "\uB9C8\uC9C0\uB9C9 \uD3EC\uC7A5\uB9C8\uCC28\uB85C", () => {
      g.resume();
      g.goto(v.lv, { re: 1 });
    }, { f: "b" });
    item(X6, 144, w, "\uC774\uB808\uC758 \uC218\uCCA9", () => {
      g.pMemo = 1;
      U.sel = 0;
    }, { f: "b" });
    item(X6, 166, w, "\uBB3C\uACE0\uAE30 \uB3C4\uAC10   " + caught() + " / " + DEX.length, () => {
      g.pDex = 1;
      g.dPg = Math.max(0, g.ch - 1);
      U.sel = 0;
    }, { f: "b" });
    item(X6, 188, w, "\uC124\uC815", () => {
      g.pOpt = 1;
      U.sel = 0;
    }, { f: "b" });
    item(X6, 210, w, "\uCCAB \uD654\uBA74\uC73C\uB85C", () => {
      save();
      g.resume();
      g.toTitle();
    }, { f: "b" });
    if (I.p.pause) {
      g.resume();
      return;
    }
    nav();
  }
  g.resume = () => {
    g.mode = "play";
    A.muffle(0);
    g.pOpt = 0;
  };
  g.closeShop = () => {
    g.mode = "play";
    A.muffle(0);
    g.p.calc();
    save();
    I.p.atk = I.p.jump = 0;
  };
  window.__back = () => {
    if (g.mode === "shop") g.closeShop();
    else if (g.mode === "pause") g.resume();
    else if (g.mode === "play" && !SC.on) {
      g.mode = "pause";
      U.sel = 0;
      A.muffle(1);
    } else if (g.mode === "title" && g.tMode !== "main") g.tMode = "main";
  };
  var HZ = new Float32Array(48);
  var hi = 0;
  var rf = 1 / 60;
  var slowN = 0;
  var okN = 0;
  function pace(raw) {
    HZ[hi++ % 48] = raw;
    if (hi % 24 === 0 && hi >= 48) {
      const a = Array.from(HZ).sort((x, y) => x - y);
      const m2 = a[16];
      let b = 1 / 60, bd = 9;
      for (const f2 of [60, 90, 120, 144]) if (Math.abs(m2 - 1 / f2) < bd) {
        bd = Math.abs(m2 - 1 / f2);
        b = 1 / f2;
      }
      rf = b;
      const late = a.filter((x) => x > rf * 1.6).length;
      if (late > 9) {
        if (++slowN >= 3) {
          slowN = 0;
          okN = 0;
          setQ(Q_ - 1);
        }
      } else {
        slowN = 0;
        if (late < 1 && ++okN > 40 && Q_ < S.o.q) {
          okN = 0;
          setQ(Q_ + 1);
          S.o.q = Math.min(S.o.q, Q_);
        }
      }
    }
    const k = Math.round(raw / rf);
    return k >= 1 && k <= 4 && Math.abs(raw - k * rf) < rf * 0.35 ? k * rf : raw;
  }
  var fc = 0;
  var ft = 0;
  function loop(t) {
    requestAnimationFrame(loop);
    const dt = pace(Math.min(0.05, (t - last) / 1e3 || 0.016));
    last = t;
    fc++;
    ft += dt;
    if (ft >= 0.5) {
      g.fps = Math.round(fc / ft);
      fc = 0;
      ft = 0;
    }
    frame(dt);
  }
  function frame(dt) {
    g.ate = 0;
    g.step(dt);
    g.draw(dt);
    if (g.mode !== "play" || g.ate || g.letter || g.pick || SC.on) endInput();
    else {
      I.taps.length = 0;
      for (const k of ["pause"]) I.p[k] = 0;
    }
  }
  async function boot() {
    try {
      const cv2 = document.getElementById("c");
      init(cv2);
      layout();
      addEventListener("resize", () => {
        resize();
        layout();
      });
      await Promise.all(["12px G11", "12px G11b", "10px G9", "8px G7", "15px G14"].map((f2) => document.fonts.load(f2, "\uC6D4\uCC99")));
      initText();
      loadSave();
      layout();
      const d = await (await fetch("assets/data.json")).json();
      Object.assign(D, d);
      let n2 = 0;
      const L = ["hero", "mob", "mob2", "mob3", "misc", "npc", "act", "gim", "fxa", "bfx", "wfx", "dev"];
      await Promise.all(L.flatMap((k) => [k, k + "_n"]).map((k) => load(k, `assets/${k}.png`).then(() => g.ld = ++n2 / 24)));
      initInput(() => g.mode === "play" && !SC.on && !g.pick && !g.letter);
      for (const s of d.sfx) A.load("s_" + s, `assets/sfx_${s}.ogg`);
      document.getElementById("ld").style.display = "none";
      if (!S.v) S.v = newSave(1);
      g.hs0 = 1;
      await (async () => {
        const r3 = g.toTitle();
        if (!window.__manual) requestAnimationFrame(loop);
        await r3;
      })();
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          if (g.mode === "play") save();
          A.c && A.c.suspend();
        } else {
          A.c && A.c.resume();
          last = performance.now();
        }
      });
    } catch (e) {
      document.getElementById("er").textContent = e.message;
      console.error(e);
    }
  }
  window.__endI = endInput;
  window.GAME = { C: C4, ground, solid, press: botPress, g, W, G: gl_exports, S, I, SC, U, D, A, frame, newSave, Mob, mob, CUT: C, NPC, PK, SK };
  boot();
})();
