// 저해상도 그리기 → 조명 → 번짐 → 화면. 한 프레임 드로콜은 보통 20번 안쪽.
export let gl,VW=520,VH=270,cv;const MAXQ=5000,VS=24;let buf,u8,f32,u32,n=0,vbo,ibo,vao,cur=null,prog={},T={},fb={},SW=1,SH=1,mode=0;
export const tex=T;
const Q=`#version 300 es
precision highp float;precision highp int;`;
const SPV=Q+`layout(location=0)in vec2 p;layout(location=1)in vec2 t;layout(location=2)in vec4 c;layout(location=3)in vec4 m;uniform vec2 r;out vec2 u;flat out vec4 vc,vm;void main(){u=t;vc=c;vm=m;vec2 q=p/r*2.-1.;gl_Position=vec4(q.x,-q.y,0,1);}`;
// m: 번쩍, 스스로빛남, 좌우뒤집힘, 불투명(디더) / c: 곱할 색, a=빛 받는 정도
const SPF=Q+`in vec2 u;flat in vec4 vc,vm;uniform sampler2D s,nm;uniform int hn,ui;uniform float ly;layout(location=0)out vec4 o;layout(location=1)out vec4 o1;
float by(ivec2 p){int x=p.x&3,y=p.y&3;int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return (float(m[y*4+x])+.5)/16.;}
void main(){vec4 c;vec4 n=vec4(.5,.5,0,1);if(hn==2)c=vec4(1);else{c=texelFetch(s,ivec2(u),0);if(c.a<.5)discard;if(hn==1)n=texelFetch(nm,ivec2(u),0);}
 if(ui==1){o=vec4(mix(c.rgb*vc.rgb,vec3(1),vm.x),vm.w);return;}
 if(vm.w<.996&&by(ivec2(gl_FragCoord.xy))>vm.w)discard;if(vm.z>.5)n.x=1.-n.x;o=vec4(mix(c.rgb*vc.rgb,vec3(1.,.98,.92)*vc.rgb,vm.x),ly);o1=vec4(n.xy,max(max(n.z,vm.y),vm.x),vc.a);}`;
const FSV=Q+`layout(location=0)in vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const SKF=Q+`in vec2 u;layout(location=0)out vec4 o;layout(location=1)out vec4 o1;uniform vec2 r;uniform vec4 st[8];uniform int ns;uniform float tm,sea,cx;uniform vec4 moon;uniform float stars,cam;
float by(ivec2 p){int x=p.x&3,y=p.y&3;int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return (float(m[y*4+x])+.5)/16.-.5;}
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
void main(){vec2 p=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);float d=by(ivec2(p));float y=clamp((p.y-cam)/270.,0.,1.);y=floor(y*26.+d*.85+.5)/26.;vec3 c=st[0].rgb;for(int i=1;i<ns;i++){float t=clamp((y-st[i-1].w)/(st[i].w-st[i-1].w),0.,1.);c=mix(c,st[i].rgb,t);}
 if(stars>0.){vec2 g=floor((p+vec2(cx*.05,0))/7.);float h=h2(g);vec2 q=fract((p+vec2(cx*.05,0))/7.)*7.;if(h>.94&&p.y<150.&&distance(q,vec2(3.5))<.8)c+=vec3(.7,.7,.9)*(.5+.5*sin(tm*2.+h*90.));}
 if(moon.z>0.){vec2 v=p-moon.xy;float l=length(v);if(l<moon.z){float e=smoothstep(.2,1.,dot(normalize(vec3(v,sqrt(moon.z*moon.z-l*l))),normalize(vec3(-.4,-.5,.8)))+d*.25);float cr=step(.62,h2(floor(v/7.)+3.))*step(l,moon.z*.8);vec3 mc=mix(vec3(.62,.80,.78),vec3(1.,.99,.90),floor(e*4.+.5)/4.)-cr*.07;if(moon.w>0.&&v.y>moon.z*.1){mc=mix(vec3(.60,.12,.14),vec3(.95,.38,.26),floor(e*4.+.5)/4.);}c=mc;}else{float g=clamp(1.-(l-moon.z)/60.,0.,1.);c+=vec3(.30,.34,.26)*floor(g*g*5.+d+.5)/5.;}}
 if(sea>0.){float k=1.-(p.y-cam)/(64.*sea);if(k>0.){vec2 w=vec2(p.x+cx*.12,(p.y-cam)*2.6);float z=sin(w.x*.045+sin(w.y*.07+tm*.7)*1.7+tm*.5)+sin(w.x*.031-w.y*.09-tm*.6+sin(w.x*.017)*2.6);float a=smoothstep(.15,.0,abs(z)*(.45+k*.2)-k*.10+d*.05);c=mix(c,c*1.18+vec3(.16,.26,.22),floor(a*3.*k+d+.5)/3.);float f=step((p.y-cam),4.+3.*sin(p.x*.05+tm)+2.*sin(p.x*.13-tm*1.4));c=mix(c,c*.72+vec3(0,.07,.09),f*.7);}}
 o=vec4(c,0);o1=vec4(.5,.5,1.,0.);}`;
const LTF=Q+`in vec2 u;out vec4 o;uniform sampler2D c,n;uniform vec2 r;uniform vec3 amb;uniform int nl;uniform vec4 lp[20];uniform vec3 lc[20];uniform float tm,rain,water,wet,caus;uniform vec3 sun,sunc;uniform vec2 cam;uniform vec4 fog,shock;uniform vec3 grade,kd,kc;uniform int nsh;uniform vec4 sh[24];uniform float aok;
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
 if(aok>0.&&ly<.5){ // 지형 뒤 배경은 물러난다: 발밑이 가장 짙고 위로 갈수록 풀린다
  float o_=0.;
#define GW(k,y) GR(q+vec2(-k,y))*GR(q+vec2(k,y))
  o_+=GW(1.,8.)*.34;o_+=GW(3.,11.)*.24;o_+=GW(6.,15.)*.18;o_+=GW(10.,20.)*.13;o_+=GW(15.,26.)*.09;
  float s_=max(max(GR(q+vec2(2,0)),GR(q-vec2(2,0)))*.22+max(GR(q+vec2(5,1)),GR(q-vec2(5,1)))*.14,GR(q-vec2(0,4))*.34+GR(q-vec2(0,10))*.26+GR(q-vec2(0,18))*.16);
  float k_=floor(max(o_,s_)*6.+d*.9+.5)/6.;float g_=dot(z,vec3(.3,.55,.15));z=mix(z,mix(z,vec3(g_),.22)*vec3(.40,.47,.60),k_*aok);}
 if(gr&&aok>0.&&GR(q-vec2(0,1))<.5)z=z*1.22+vec3(.055,.06,.065); // 밟는 선은 어디서나 가장 밝다
 if(ly>.5&&ly<.9)for(int i=0;i<nsh;i++){vec4 s=sh[i];float y=p.y-s.y;if(y<-1.||y>8.)continue;float x=(p.x-s.x+kd.x*(s.z*.45+y*1.1))/(s.z*1.15);float e=1.-x*x-y*y/70.;if(e<=0.)continue;z*=mix(vec3(1),vec3(.24,.26,.40),floor(min(1.,e*1.7)*s.w*4.+d*.9+.5)/4.);}
 if(m.z<.5&&ly>.5){float f=kd.x<0.?-1.:1.;float e=en?max(step(LY(q+vec2(f,0)),.5),step(LY(q+vec2(0,-1)),.5)):step(LY(q+vec2(f,0)),.5)*.6;z+=kc*e*(en?1.:.7);}
 if(wet>0.&&gr){ // 젖은 바닥: 윗면까지 거리를 재서 그만큼 뒤집어 비춘다
  float k=0.;for(int i=1;i<18;i++){if(GR(q-vec2(0,float(i)))<.5){k=float(i);break;}}
  if(k>2.){float w=vn(vec2((p.x+cam.x)*.05,(p.y+cam.y)*.7));vec2 g=q-vec2(floor(sin(tm*2.1+(p.x+cam.x)*.21+k*.9)*(.5+k*.13)+.5),k*2.9);g.y=max(g.y,.5);vec4 rc=texelFetch(c,ivec2(int(clamp(g.x,0.,r.x-1.)),int(r.y-g.y)),0);vec4 rn=texelFetch(n,ivec2(int(clamp(g.x,0.,r.x-1.)),int(r.y-g.y)),0);
   vec3 rl=rc.rgb*mix(amb,vec3(1.25),rn.z);float f=wet*(1.-k/18.)*(.55+.75*w);f=floor(f*6.+d*.7+.5)/6.;z=mix(z,rl,clamp(f,0.,.82));}}
 if(caus>0.&&m.z<.5&&ly>.05){ // 물그물 빛: 위가 트인 자리에만 내려앉는다
  float op=gr?(1.-GR(q-vec2(0,5))*.55)*(1.-GR(q-vec2(0,12)))+0.:ly>.5?1.:ly*2.6;op*=1.-GR(q-vec2(0,34))*.6;
  if(op>.02){vec2 w=(p+cam*(ly>.5?1.:ly*1.8))*vec2(.052,.085);vec2 u_=w;for(int i=0;i<3;i++){float t_=tm*(.55+.12*float(i));u_=w+vec2(cos(t_-u_.x)+sin(t_+u_.y),sin(t_-u_.y)+cos(t_+u_.x));}
   float a2=clamp(pow(abs(sin(u_.x*1.1+u_.y*.7)*sin(u_.y*1.3-u_.x*.6)),7.)*2.4,0.,1.);a2=floor(a2*4.+d+.5)/4.;z+=sunc*a2*op*caus*(.45+z);}}
 if(ly>.05&&ly<.5){float l=length((p-sun.xy)*vec2(1.,1.25));z+=sunc*exp(-l/120.)*(.22-ly*.4)*sun.z;} // 빛을 머금은 공기
 if(fog.a>0.){float y=clamp((p.y-110.)/160.,0.,1.),f=vn(vec2((p.x+cam.x*.9)*.011+tm*.04,(p.y+cam.y)*.028))*y;f=floor(f*6.+d+.5)/6.;z=mix(z,fog.rgb,f*fog.a);}
 if(rain>0.){for(int i=0;i<2;i++){float s=float(i);vec2 w=p+cam*(.8+s*.4);w.x+=w.y*.28;float cl=floor(w.x/(5.+s*4.));float h=h2(vec2(cl,s+3.));float y=fract(w.y/(150.+70.*h)-0.+-tm*(3.2+h*1.4+s)*1.-h*9.);float on=step(fract(w.x/(5.+s*4.)),.21)*step(.93-s*.02,y)*step(.4,h);z+=vec3(.42,.5,.56)*on*rain*(.5+.5*s);}}
 o=vec4(z*grade,1);}`;
const BLF=Q+`in vec2 u;out vec4 o;uniform sampler2D s,n;uniform vec2 d;uniform int f;void main(){vec3 c=vec3(0);if(f==1){for(int y=-1;y<=1;y+=2)for(int x=-1;x<=1;x+=2){vec2 q=u+vec2(x,y)*d;vec3 k=texture(s,q).rgb;float e=texture(n,q).b*step(.5,texture(n,q).a+.0);float l=max(k.r,max(k.g,k.b));c+=k*max(e*smoothstep(.45,.95,l),smoothstep(1.02,1.4,l))*.25;}o=vec4(c,1);return;}
 float w[5]=float[5](.204,.18,.124,.066,.028);for(int i=-4;i<=4;i++)c+=texture(s,u+d*float(i)).rgb*w[abs(i)];o=vec4(c,1);}`;
const RMF=Q+`in vec2 u;out vec4 o;uniform sampler2D c,n;uniform vec2 r;uniform vec3 sun;
void main(){ivec2 i=ivec2(u*r);vec4 a=texelFetch(c,i,0);float e=texelFetch(n,i,0).z;float l=a.a;vec2 p=vec2(u.x,1.-u.y)*r;float k=l<.05?1.:l<.15?.34:l<.25?.13:l<.35?.05:0.;float d=length((p-sun.xy)*vec2(1.,.9));k*=exp(-d/210.)*smoothstep(6.,34.,d);vec3 s=mix(vec3(1),a.rgb,.45)*k;if(l>.7&&e>.5)s*=.0;o=vec4(s,1);}`;
const RBF=Q+`in vec2 u;out vec4 o;uniform sampler2D s;uniform vec2 r;uniform vec3 sun;uniform float st,tm,cx;uniform int f;
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 c=vec2(sun.x/r.x,1.-sun.y/r.y),v=c-u;vec3 a=vec3(0);float w=0.;for(int i=0;i<9;i++){float k=1.-float(i)*.055;a+=texture(s,clamp(u+v*(float(i)*st),0.,1.)).rgb*k;w+=k;}a/=w;
 if(f==1){vec2 q=(u-c)*r;float g=atan(q.x,-q.y);float n=vn(vec2(g*5.+cx*.0012,tm*.07))*.68+vn(vec2(g*13.-cx*.0009,tm*.11+9.))*.32;n=smoothstep(.30,.78,n);float rr=length(q);a*=mix(.42,.10+1.15*n,smoothstep(50.,190.,rr))*smoothstep(8.,46.,rr);}o=vec4(a,1);}`;
const FNF=Q+`in vec2 u;out vec4 o;uniform sampler2D s,b,ut,rt;uniform vec3 rc;uniform float tn_;uniform vec2 r,sc,fr;uniform vec4 fade;uniform float ca,vig,sat,bl,flash,zoom,hurt,flip,roll,tm;uniform vec2 wtr;
vec4 P(sampler2D t,vec2 v){vec2 q=v*r;vec2 f=fract(q),k=sc/r;f=clamp(f*k,0.,.5)+clamp((f-1.)*k+.5,0.,.5);return texture(t,(floor(q)+f)/r);}
void main(){vec2 v=(u-.5)/zoom+.5+fr/r;float out_=0.,un=0.,sf=0.;if(abs(roll)>.0005){vec2 a=(v-.5)*r/(1.+abs(roll)*1.75);float s_=sin(roll),c_=cos(roll);v=vec2(a.x*c_-a.y*s_,a.x*s_+a.y*c_)/r+.5;}if(wtr.y>.01){float wy=(1.-v.y)*r.y,ed=wtr.x+sin(v.x*r.x*.045+tm*2.6)*2.+sin(v.x*r.x*.021-tm*1.7)*2.;un=step(ed,wy)*wtr.y;sf=(1.-smoothstep(.6,2.2,abs(wy-ed)))*wtr.y;v.x+=un*sin(wy*.085+tm*2.4)*1.5/r.x;}if(flip>.001){float k=cos(3.14159*flip);v.y=.5+(v.y-.5)/(abs(k)<.02?.02:k)-.1*flip;if(v.y<0.||v.y>1.)out_=1.;v.y=clamp(v.y,0.,1.);}vec3 c;if(ca>.01){vec2 e=(u-.5)*ca/r.x*2.;c=vec3(P(s,v+e).r,P(s,v).g,P(s,v-e).b);}else c=P(s,v).rgb;c+=texture(b,v).rgb*bl;c=mix(c,vec3(.02,.045,.075),out_);if(un>0.){float ca_=pow(abs(sin(v.x*r.x*.06+tm*.9+sin(v.y*r.y*.07+tm))),14.);c=mix(c,c*vec3(.50,.93,1.06)+vec3(.01,.055,.07)+vec3(.10,.17,.15)*ca_*.5,un*.85);}c+=vec3(.55,.8,.76)*sf;if(rc.r+rc.g>0.){vec3 y=texture(rt,v).rgb*rc;c=c*(1.-.16*clamp(dot(y,vec3(.4)),0.,1.))+y*(1.-c*.45);}if(tn_>0.){float l_=dot(c,vec3(.3,.55,.15));vec3 t=c*mix(vec3(.90,.97,1.10),vec3(1.07,1.01,.92),smoothstep(.12,.78,l_));t=t*(1.+t*.16)/(1.+t*t*.17);c=mix(c,mix(vec3(l_),t,1.09),tn_);}vec2 q=u-.5;float g=dot(c,vec3(.3,.55,.15));c=mix(vec3(g)*vec3(.85,.95,1.08),c,sat);c*=1.-dot(q,q)*vig;c=mix(c,vec3(.55,.03,.08),hurt*smoothstep(.12,.45,dot(q,q)));c=mix(c,vec3(1.,.98,.92),flash);c=mix(c,fade.rgb,fade.a);vec4 w=P(ut,u);o=vec4(c*(1.-w.a)+w.rgb,1);}`;
function sh(t,s){const a=gl.createShader(t);gl.shaderSource(a,s);gl.compileShader(a);if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(a)+s.slice(0,200));return a}
function pg(v,f){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const m=gl.getActiveUniform(p,i).name;u[m.replace('[0]','')]=gl.getUniformLocation(p,m)}return{p,u}}
function mkT(w,h,lin,fmt){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,fmt||gl.RGBA8,w,h);const f=lin?gl.LINEAR:gl.NEAREST;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function mkF(...ts){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);ts.forEach((t,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0));gl.drawBuffers(ts.map((_,i)=>gl.COLOR_ATTACHMENT0+i));return f}
let quad;
export function init(c){cv=c;gl=c.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',desynchronized:true});if(!gl)throw Error('이 기기는 WebGL2를 지원하지 않습니다');
 buf=new ArrayBuffer(MAXQ*4*VS);f32=new Float32Array(buf);u32=new Uint32Array(buf);u8=new Uint8Array(buf);vao=gl.createVertexArray();gl.bindVertexArray(vao);vbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);
 [[0,2,gl.FLOAT,false,0],[1,2,gl.FLOAT,false,8],[2,4,gl.UNSIGNED_BYTE,true,16],[3,4,gl.UNSIGNED_BYTE,true,20]].forEach(([i,s,t,nz,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,t,nz,VS,o)});const ix=new Uint16Array(MAXQ*6);for(let i=0,j=0;i<MAXQ;i++){const b=i*4;ix[j++]=b;ix[j++]=b+1;ix[j++]=b+2;ix[j++]=b;ix[j++]=b+2;ix[j++]=b+3}ibo=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);gl.bindVertexArray(null);
 quad=gl.createVertexArray();gl.bindVertexArray(quad);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
 prog={sp:pg(SPV,SPF),sk:pg(FSV,SKF),lt:pg(FSV,LTF),bl:pg(FSV,BLF),fn:pg(FSV,FNF),rm:pg(FSV,RMF),rb:pg(FSV,RBF)};T.white=mkT(1,1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));resize()}
const DESK=typeof matchMedia==='function'&&matchMedia('(hover:hover) and (pointer:fine)').matches;
export function resize(){const d=Math.min(devicePixelRatio||1,3);
 // 창 비율이 그림이 감당하는 범위(1.63~2.44)를 벗어나면 늘이지 않고 가운데에 둔다
 const iw=innerWidth,ih=innerHeight,ar=iw/ih,lo=440/270,hi=660/270,cw=ar>hi?ih*hi:iw,ch=ar<lo?iw/lo:ih;Object.assign(cv.style,{width:cw+'px',height:ch+'px',left:(iw-cw)/2+'px',top:(ih-ch)/2+'px',right:'auto',bottom:'auto'});
 SW=Math.max(2,Math.round(cw*d));SH=Math.max(2,Math.round(ch*d));const cap=Q_===2?(DESK?2160:1440):Q_===1?1080:810;if(SH>cap){SW=Math.round(SW*cap/SH);SH=cap}cv.width=SW;cv.height=SH;const w=Math.max(440,Math.min(660,Math.round(270*SW/SH)));if(w===VW&&fb.g)return;VW=w;for(const k in fb)if(fb[k]&&fb[k].t){fb[k].t.forEach(t=>gl.deleteTexture(t));gl.deleteFramebuffer(fb[k].f)}
 const F=(w,h,k,lin)=>{const t=[];for(let i=0;i<k;i++)t.push(mkT(w,h,lin));return{t,f:mkF(...t),w,h}};fb.g=F(VW,VH,2,0);fb.l=F(VW,VH,1,1);fb.u=F(VW,VH,1,1);fb.b=F(VW>>2,VH>>2,1,1);fb.c=F(VW>>2,VH>>2,1,1);fb.r=F(VW>>1,VH>>1,1,1);fb.q=F(VW>>1,VH>>1,1,1)}
export async function load(name,url){const r=await fetch(url);if(!r.ok)throw Error(url+' '+r.status);const im=await createImageBitmap(await r.blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'});const t=mkT(im.width,im.height);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,im);t.w=im.width;t.h=im.height;im.close();T[name]=t;return t}
export function free(n){if(T[n]){gl.deleteTexture(T[n]);delete T[n]}}
export function blank(name,w,h){const t=mkT(w,h);t.w=w;t.h=h;return T[name]=t}
export function upSub(t,x,y,c){gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,x,y,gl.RGBA,gl.UNSIGNED_BYTE,c)}
export let calls=0,Q_=2;export function setQ(q){q=Math.max(0,Math.min(2,q));if(q===Q_)return;Q_=q;resize()}

export function flush(){if(!n||!cur||!T[cur]){n=0;return}const p=prog.sp;gl.useProgram(p.p);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferSubData(gl.ARRAY_BUFFER,0,u8,0,n*4*VS);gl.activeTexture(gl.TEXTURE0);const nt=cur+'_n';const w=cur==='white';gl.bindTexture(gl.TEXTURE_2D,T[cur]);const hn=w?2:T[nt]?1:0;if(hn===1){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,T[nt])}gl.uniform1i(p.u.s,0);gl.uniform1i(p.u.nm,1);gl.uniform1i(p.u.hn,hn);gl.uniform1i(p.u.ui,mode);gl.uniform1f(p.u.ly,LYR);gl.uniform2f(p.u.r,VW,VH);gl.drawElements(gl.TRIANGLES,n*6,gl.UNSIGNED_SHORT,0);n=0;calls++}
const pk=(r,g,b,a)=>((a*255&255)<<24|(b*255&255)<<16|(g*255&255)<<8|(r*255&255))>>>0;export const rgb=pk;
export const WHITE=pk(1,1,1,1),M0=pk(0,0,0,1),EM=pk(0,1,0,1);
function V(o,x,y,u,v,c,m){f32[o]=x;f32[o+1]=y;f32[o+2]=u;f32[o+3]=v;u32[o+4]=c;u32[o+5]=m}
export function quad4(t,x0,y0,x1,y1,x2,y2,x3,y3,u0,v0,u1,v1,c,m){if(cur!==t||n>=MAXQ){flush();cur=t}const o=n*4*6;V(o,x0,y0,u0,v0,c,m);V(o+6,x1,y1,u1,v0,c,m);V(o+12,x2,y2,u1,v1,c,m);V(o+18,x3,y3,u0,v1,c,m);n++}
export function blit(t,x,y,w,h,u,v,uw,vh,flip,c=WHITE,m=M0){flip?quad4(t,x,y,x+w,y,x+w,y+h,x,y+h,u+uw,v,u,v+vh,c,m):quad4(t,x,y,x+w,y,x+w,y+h,x,y+h,u,v,u+uw,v+vh,c,m)}
export function rect(x,y,w,h,c,m=M0){if(x>VW||y>VH||x+w<0||y+h<0)return;quad4('white',x,y,x+w,y,x+w,y+h,x,y+h,0,0,1,1,c,m)}
export function line(x0,y0,x1,y1,c,m=M0,w=1){// 계단 도트 선
 x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0);if(dx+dy>2400)return;if(dx>=dy){if(x1<x0){let t=x0;x0=x1;x1=t;t=y0;y0=y1;y1=t}let sy=y0,s=x0;const k=dx?(y1-y0)/dx:0;for(let x=x0;x<=x1;x++){const y=Math.round(y0+(x-x0)*k);if(y!==sy){rect(s,sy,x-s,w,c,m);s=x;sy=y}}rect(s,sy,x1-s+1,w,c,m)}else{if(y1<y0){let t=x0;x0=x1;x1=t;t=y0;y0=y1;y1=t}let sx=x0,s=y0;const k=(x1-x0)/dy;for(let y=y0;y<=y1;y++){const x=Math.round(x0+(y-y0)*k);if(x!==sx){rect(sx,s,w,y-s,c,m);s=y;sx=x}}rect(sx,s,w,y1-s+1,c,m)}}
let LYR=1;export function layer(v){if(v!==LYR){flush();LYR=v}}
export const shads=[];export function shade(x,y,w,k){if(shads.length<24&&k>.05&&x>-w*2&&x<VW+w*2&&y>-9&&y<VH+9)shads.push([x,y,w,k])}
export const lights=[];export function light(x,y,z,r,cr,cg,cb){if(lights.length<20&&x>-r&&x<VW+r&&y>-r&&y<VH+r)lights.push([x,y,z,r,cr,cg,cb])}
function bind(f,w,h){gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,w,h)}
function full(p,f){gl.useProgram(p.p);f(p.u);gl.bindVertexArray(quad);gl.drawArrays(gl.TRIANGLES,0,3)}
const bt=(i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)};
export function begin(sky){calls=0;LYR=1;shads.length=0;lights.length=0;mode=0;gl.disable(gl.BLEND);bind(fb.g.f,VW,VH);if(sky)full(prog.sk,u=>{gl.uniform2f(u.r,VW,VH);gl.uniform4fv(u.st,sky.st);gl.uniform1i(u.ns,sky.n);gl.uniform1f(u.tm,sky.t%600);gl.uniform1f(u.sea,sky.sea||0);gl.uniform1f(u.cx,sky.cx);gl.uniform1f(u.cam,sky.cy||0);gl.uniform1f(u.stars,sky.stars||0);gl.uniform4f(u.moon,...(sky.moon||[0,0,0,0]))});else{gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT)}}
const shA=new Float32Array(96),lpA=new Float32Array(80),lcA=new Float32Array(60);
export function post(e){flush();bind(fb.l.f,VW,VH);bt(0,fb.g.t[0]);bt(1,fb.g.t[1]);full(prog.lt,u=>{gl.uniform1i(u.c,0);gl.uniform1i(u.n,1);gl.uniform2f(u.r,VW,VH);gl.uniform3f(u.amb,...e.amb);gl.uniform1i(u.nl,lights.length);lights.forEach((l,i)=>{lpA.set([l[0],l[1],l[2],l[3]],i*4);lcA.set([l[4],l[5],l[6]],i*3)});gl.uniform4fv(u.lp,lpA);gl.uniform3fv(u.lc,lcA);gl.uniform1f(u.tm,e.t%600);gl.uniform1f(u.rain,e.rain||0);gl.uniform1f(u.water,e.water||0);gl.uniform1f(u.wet,Q_>0?e.wet||0:0);gl.uniform1f(u.caus,e.caus||0);const su=e.sun||[0,0,0];gl.uniform3f(u.sun,su[0],su[1],Q_>0?su[2]:0);gl.uniform3f(u.sunc,...(e.sunc||[0,0,0]));gl.uniform2f(u.cam,e.cx,e.cy);gl.uniform4f(u.fog,...(e.fog||[0,0,0,0]));gl.uniform4f(u.shock,...(e.shock||[0,0,0,0]));gl.uniform3f(u.grade,...(e.grade||[1,1,1]));shads.forEach((l,i)=>shA.set(l,i*4));gl.uniform1i(u.nsh,shads.length);gl.uniform4fv(u.sh,shA);gl.uniform3f(u.kd,...(e.kd||[0,.7,.71]));gl.uniform3f(u.kc,...(e.kc||[0,0,0]));gl.uniform1f(u.aok,e.aok||0)});
 bind(fb.b.f,fb.b.w,fb.b.h);bt(0,fb.l.t[0]);bt(1,fb.g.t[1]);full(prog.bl,u=>{gl.uniform1i(u.s,0);gl.uniform1i(u.n,1);gl.uniform2f(u.d,1/VW,1/VH);gl.uniform1i(u.f,1)});
 bind(fb.c.f,fb.b.w,fb.b.h);bt(0,fb.b.t[0]);full(prog.bl,u=>{gl.uniform2f(u.d,1/fb.b.w,0);gl.uniform1i(u.f,0)});bind(fb.b.f,fb.b.w,fb.b.h);bt(0,fb.c.t[0]);full(prog.bl,u=>{gl.uniform2f(u.d,0,1/fb.b.h);gl.uniform1i(u.f,0)})}
let ray=0;export function rays(e){ray=0;if(Q_<1||!e.sun||!e.rayk)return;ray=e.rayk;const R=fb.r,P=fb.q;bind(R.f,R.w,R.h);bt(0,fb.g.t[0]);bt(1,fb.g.t[1]);full(prog.rm,u=>{gl.uniform1i(u.c,0);gl.uniform1i(u.n,1);gl.uniform2f(u.r,VW,VH);gl.uniform3f(u.sun,...e.sun)});
 for(const[a,b,st,f]of[[R,P,.092,0],[P,R,.0118,1]]){bind(b.f,b.w,b.h);bt(0,a.t[0]);full(prog.rb,u=>{gl.uniform1i(u.s,0);gl.uniform2f(u.r,VW,VH);gl.uniform3f(u.sun,...e.sun);gl.uniform1f(u.st,st);gl.uniform1i(u.f,f);gl.uniform1f(u.tm,e.t%600);gl.uniform1f(u.cx,e.cx)})}}
export function beginUI(){flush();mode=1;bind(fb.u.f,VW,VH);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
export function present(e){flush();mode=0;gl.disable(gl.BLEND);bind(null,SW,SH);bt(0,fb.l.t[0]);bt(1,fb.b.t[0]);bt(2,fb.u.t[0]);bt(3,fb.r.t[0]);full(prog.fn,u=>{gl.uniform1i(u.rt,3);const rk=ray&&e.rayc?ray:0;gl.uniform3f(u.rc,...(rk?e.rayc.map(x=>x*rk):[0,0,0]));gl.uniform1f(u.tn_,e.tone||0);gl.uniform1i(u.s,0);gl.uniform1i(u.b,1);gl.uniform1i(u.ut,2);gl.uniform2f(u.r,VW,VH);gl.uniform2f(u.sc,SW,SH);gl.uniform2f(u.fr,e.fx||0,e.fy||0);gl.uniform4f(u.fade,...(e.fade||[0,0,0,0]));gl.uniform1f(u.ca,e.ca||0);gl.uniform1f(u.vig,e.vig??.35);gl.uniform1f(u.sat,e.sat??1);gl.uniform1f(u.bl,e.bl??.8);gl.uniform1f(u.flash,e.flash||0);gl.uniform1f(u.zoom,e.zoom||1);gl.uniform1f(u.hurt,e.hurt||0);gl.uniform1f(u.flip,e.flip||0);gl.uniform1f(u.roll,e.roll||0);gl.uniform1f(u.tm,(e.tm||0)%600);gl.uniform2f(u.wtr,e.wy||0,e.wa||0)})}
