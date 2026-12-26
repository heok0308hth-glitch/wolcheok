// 컷신 전용 화가: 하늘·바다·물기둥·물천장·갯벌을 광선으로 그린다
// gcc -O3 -march=native -ffast-math -fopenmp -shared -fPIC film.c -o film.so -lm
#include <math.h>
#include <stdlib.h>
#include <string.h>
typedef struct{float x,y,z;}V;
static inline V v3(float x,float y,float z){V r={x,y,z};return r;}
static inline V add(V a,V b){return v3(a.x+b.x,a.y+b.y,a.z+b.z);}static inline V sub(V a,V b){return v3(a.x-b.x,a.y-b.y,a.z-b.z);}static inline V mul(V a,float k){return v3(a.x*k,a.y*k,a.z*k);}static inline V had(V a,V b){return v3(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static inline V nrm(V a){return mul(a,1.f/sqrtf(dot(a,a)+1e-12f));}
static inline V crs(V a,V b){return v3(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}static inline float mixf(float a,float b,float t){return a+(b-a)*t;}static inline V mx(V a,V b,float t){return v3(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,a.z+(b.z-a.z)*t);}
#define NT 512
static float NX[NT*NT],WR[NT*NT];static int ini=0;
static unsigned rs=1;static float rf(){rs=rs*1664525u+1013904223u;return (rs>>8)/16777216.f;}
void init(){if(ini)return;ini=1;float g[64*64];
 for(int i=0;i<NT*NT;i++)NX[i]=rf();
 // 보로노이(되풀이)
 int C=16;float *px=malloc(C*C*8);for(int i=0;i<C*C;i++){px[2*i]=rf();px[2*i+1]=rf();}
 for(int y=0;y<NT;y++)for(int x=0;x<NT;x++){float u=(x+.5f)/NT*C,v=(y+.5f)/NT*C;int cx=(int)u,cy=(int)v;float d=9;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){int a=(cx+i+C)%C,b=(cy+j+C)%C;float ex=cx+i+px[2*(b*C+a)]-u,ey=cy+j+px[2*(b*C+a)+1]-v;float q=ex*ex+ey*ey;if(q<d)d=q;}WR[y*NT+x]=sqrtf(d);}free(px);}
static inline float tex(const float*T,float u,float v){float fu=floorf(u),fv=floorf(v);int x=((int)fu)&(NT-1),y=((int)fv)&(NT-1),x1=(x+1)&(NT-1),y1=(y+1)&(NT-1);float a=u-fu,b=v-fv;a=a*a*(3-2*a);b=b*b*(3-2*b);float p=T[y*NT+x],q=T[y*NT+x1],r=T[y1*NT+x],s=T[y1*NT+x1];return (p+(q-p)*a)*(1-b)+(r+(s-r)*a)*b;}
static inline float fbm(float u,float v,int o){float s=0,a=.5f;for(int i=0;i<o;i++){s+=a*tex(NX,u,v);float t=u*1.6f+v*1.2f;v=v*1.6f-u*1.2f+7.3f;u=t+3.1f;a*=.5f;}return s;}
static inline float wor(float u,float v){return tex(WR,u*32.f,v*32.f);}
// ── 장면 매개 ──
typedef struct{
 float ro[3],ta[3],fov,roll,t;            // 0
 float sun[3],sunc[3],zen[3],hor[3],haze[3]; // 9
 float sea,seaA,ceil,ceilK,ground,gK;     // 24 바다 높이, 파도, 천장 높이, 천장 정도, 바닥 높이, 바닥 있음
 float deep[3],shal[3],fogd,under,mist,nc;     // 30
 float foam,puddle,star,moonA;                 // 40
 float ex[16];
}S;
typedef struct{float x,z,r,top,base,ph,lean,k;}Col;
static S P;static Col Cc[64];
#define VV(a) v3(a[0],a[1],a[2])
static const float*CT=0;static int CW=0,CH=0;void clouds(const float*p,int w,int h){CT=p;CW=w;CH=h;}
static inline void csam(float u,float v,float*a,float*l){if(u<=0||u>=.9999f||v<=0){*a=0;*l=0;return;}v=cl(v,0,.999f);float x=u*CW,y=v*(CH-1);int x0=(int)x,y0=(int)y,x1=(x0+1)%CW,y1=y0+1<CH?y0+1:y0;float fx=x-x0,fy=y-y0;x0%=CW;for(int k=0;k<2;k++){float p=CT[(y0*CW+x0)*2+k],q=CT[(y0*CW+x1)*2+k],r=CT[(y1*CW+x0)*2+k],s=CT[(y1*CW+x1)*2+k];float o=(p+(q-p)*fx)*(1-fy)+(r+(s-r)*fx)*fy;if(k)*l=o;else*a=o;}}
static V skyc(V d){float y=cl(d.y,0,1);V c=mx(VV(P.hor),VV(P.zen),powf(y,P.ex[5]>0?P.ex[5]:.55f));V s=nrm(VV(P.sun));float m=mx(v3(0,0,0),v3(1,0,0),0).x+cl(dot(d,s),0,1);c=add(c,mul(VV(P.sunc),.10f*powf(m,4)+.32f*powf(m,42)+ (P.moonA>0?0:9.f*ss(.99965f,.9999f,m))));
 float h=expf(-fabsf(d.y)*9.f);c=mx(c,VV(P.haze),h*.6f);
 if(P.star>0&&d.y>0){float u=atan2f(d.z,d.x)*90,v=d.y*150;int a=((int)floorf(u))&511,b=((int)floorf(v))&511;float n=NX[b*NT+a];if(n>.985f){float fx=u-floorf(u)-.5f,fy=v-floorf(v)-.5f;c=add(c,mul(v3(1,1,.95f),P.star*ss(.16f,.0f,fx*fx+fy*fy)*(.5f+.5f*sinf(P.t*2+n*900))*(n-.985f)*60));}}
 if(P.ex[8]>0){V m0=v3(sinf(P.ex[6])*cosf(P.ex[7]),sinf(P.ex[7]),cosf(P.ex[6])*cosf(P.ex[7]));V mr=nrm(crs(v3(0,1,0),m0)),mu=crs(m0,mr);float z=dot(d,m0);if(z>0){float X=dot(d,mr)/z/tanf(P.ex[8]),Y=dot(d,mu)/z/tanf(P.ex[8]),r2=X*X+Y*Y;float gl=expf(-fmaxf(0,sqrtf(r2)-1)*2.6f);c=add(c,mul(v3(1.0f,.93f,.74f),gl*.30f*(r2>1?1:0)+ (r2>1?.25f*expf(-(sqrtf(r2)-1)*14):0)));
  if(r2<1){float Z=sqrtf(1-r2);float la=asinf(cl(Y,-1,1)),lo=atan2f(X,Z)+P.t*.01f;float n=fbm(lo*2.2f+9,la*2.6f+4,5),n2=wor(lo*.10f+.2f,la*.13f+.1f);float mare=ss(.44f,.60f,n);float cr=ss(.34f,.10f,n2)*.5f;V b=mx(v3(1.25f,1.16f,.94f),v3(.62f,.60f,.62f),mare*.75f);b=mul(b,1-cr*.35f+ss(.36f,.42f,n2)*.12f);b=mul(b,.62f+.5f*Z);float sh=ss(-.25f,.75f,X*-.35f+Y*.75f+Z*.62f);b=mul(b,.30f+.78f*sh);
   float bd=ss(.02f,.0f,fabsf(Y+.10f+.03f*(1-Z))-.085f);b=mx(b,mul(v3(.86f,.16f,.10f),.35f+.8f*sh),bd*P.ex[10]);c=mx(c,b,ss(1.0f,.985f,r2));}}}
 if(CT&&P.ex[2]>0&&d.y>-.02f){float a,l;float an=atan2f(d.x,d.z)+P.ex[3]+P.t*P.ex[4]*.001f,el=asinf(cl(d.y,0,1));csam((an+1.35f)/2.7f,1-(el+.012f)/.86f,&a,&l);a*=P.ex[2];l=l*1.25f;V cc=add(mul(VV(P.sunc),l*.55f),add(mul(VV(P.zen),.40f),mul(VV(P.haze),.34f)));float hh=expf(-fabsf(d.y)*5.f);cc=mx(cc,VV(P.haze),hh*.5f);c=mx(c,cc,a);}
 return c;}
// 물천장: 아래에서 올려다본 수면. 그물 같은 빛
static inline float caus(float u,float v,float t){float a=wor(u*.031f+t*.012f+.03f*tex(NX,u*.4f,v*.4f+t*.3f),v*.031f+t*.009f),b=wor(u*.043f-t*.010f+.3f,v*.043f+t*.013f+.02f*tex(NX,u*.5f+9,v*.5f));float c=(a<b?a:b);return c;}
static V ceilc(V ro,V rd,V bg,float*tt){float t=(P.ceil-ro.y)/rd.y;if(t<=0)return bg;*tt=t;float x=ro.x+rd.x*t,z=ro.z+rd.z*t;float n=fbm(x*.02f+P.t*.08f,z*.02f-P.t*.05f,4);x+=(n-.5f)*26;z+=(n-.45f)*22;
 float cov=ss(.0f,.35f,P.ceilK*1.5f-.55f+ (fbm(x*.006f+3,z*.006f+P.t*.02f,4)-.47f)*2.2f*(1.02f-P.ceilK)); if(cov<=0)return bg;
 float q=caus(x,z,P.t*3),q2=caus(x*2.3f+40,z*2.3f,P.t*4);float l=ss(.30f,.62f,q)*.6f+ss(.36f,.6f,q2)*.25f;l*=expf(-t*.0011f);
 V s=nrm(VV(P.sun));float sd=cl(dot(rd,s),0,1);float sw=fbm(x*.008f+P.t*.05f,z*.008f,3);V c=mx(VV(P.deep),VV(P.shal),cl(.22f+sw*.75f+.6f*powf(sd,6),0,1));
 c=add(c,mul(mx(VV(P.shal),v3(1,1,1),.55f),l*(.42f+1.6f*powf(sd,10))));c=add(c,mul(VV(P.sunc),.9f*powf(sd,60)));
 float f=1-expf(-t*P.fogd*.55f);c=mx(c,mx(VV(P.haze),VV(P.shal),.35f),f*.92f);return mx(bg,c,cov*.97f);}
static V sky(V ro,V rd,float*tt){V c=skyc(rd);*tt=1e6;if(P.ceilK>0&&rd.y<=.02f){float b=ss(.02f,.004f,rd.y);c=mx(c,mx(VV(P.haze),VV(P.shal),.35f),.92f*b*cl(P.ceilK*2-1,0,1));}if(rd.y>.004f&&P.ceilK>0)c=ceilc(ro,rd,c,tt);return c;}
// 바다 물결 기울기
static inline V wn(float x,float z,float t,float a,float d){float gx=0,gz=0,f=.09f,A=1.0f;float ang=.4f;for(int i=0;i<7;i++){float cx=cosf(ang),cz=sinf(ang),p=(x*cx+z*cz)*f+t*(1.1f+.25f*i)+i*1.7f;float w=expf(sinf(p)-1)*cosf(p)*A;gx-=w*cx*f*6;gz-=w*cz*f*6;x+=cx*w*2;z+=cz*w*2;f*=1.75f;A*=.62f;ang+=2.1f;}
 float n1=tex(NX,x*1.1f+t*1.3f,z*1.1f)-.5f,n2=tex(NX,x*1.1f+9,z*1.1f-t*1.2f)-.5f,nf=expf(-d*.016f);gx+=n1*.5f*nf;gz+=n2*.5f*nf;float k=a*expf(-d*.0035f);return nrm(v3(gx*k,1,gz*k));}
static float gh(float x,float z){return (fbm(x*.035f,z*.035f,4)-.47f)*3.4f*P.ex[0]+ (fbm(x*.25f+5,z*.25f,3)-.45f)*.45f*P.ex[0];}
static V grnd(V ro,V rd,float t){float x=ro.x+rd.x*t,z=ro.z+rd.z*t;float e=.05f+t*.0025f;float h=gh(x,z),hx=gh(x+e,z),hz=gh(x,z+e);float rp=sinf(z*2.2f+fbm(x*.5f,z*.5f,3)*9+x*.5f)*.10f*expf(-t*.03f);V n=nrm(v3((h-hx)/e+rp,1,(h-hz)/e+rp*.6f));V s=nrm(VV(P.sun));float l=cl(dot(n,s)*.75f+.32f,0,1.2f);
 float m=fbm(x*.9f,z*.9f,4),m2=fbm(x*.08f+4,z*.08f,3);V c=mx(v3(.27f,.21f,.18f),v3(.62f,.50f,.38f),m*.8f+m2*.4f);c=had(c,add(mul(VV(P.sunc),l*.78f),mul(VV(P.zen),.42f)));
 // 물웅덩이와 젖은 자리
 float wet=ss(.20f,-.35f,h-P.puddle);if(wet>0){V nn=nrm(add(v3((tex(NX,x*2+P.t*.6f,z*2)-.5f)*.05f,1,(tex(NX,x*2+5,z*2-P.t*.6f)-.5f)*.05f),v3(0,0,0)));V r=sub(rd,mul(nn,2*dot(rd,nn)));r.y=fabsf(r.y);float q;V rc=sky(add(ro,mul(rd,t)),r,&q);float fr=.18f+.82f*powf(1-cl(-dot(rd,nn),0,1),4);V deep=mx(mul(c,.45f),VV(P.deep),.35f);V w=add(mul(deep,1-fr),mul(rc,fr));w=add(w,mul(VV(P.sunc),2.2f*powf(cl(dot(r,s),0,1),220)));c=mx(c,w,wet);c=add(c,mul(v3(.9f,1,.95f),.22f*ss(.22f,.12f,fabsf(h-P.puddle+.03f))*wet));}
 if(P.ceilK>0){float q=caus(x*7,z*7,P.t*5);c=add(c,mul(had(c,mx(VV(P.shal),v3(1,1,1),.5f)),ss(.36f,.62f,q)*1.1f*P.ceilK*expf(-t*.02f)));}
 return c;}
static V seac(V ro,V rd,float t){float x=ro.x+rd.x*t,z=ro.z+rd.z*t;V n=wn(x,z,P.t,P.seaA,t);V s=nrm(VV(P.sun));V r=sub(rd,mul(n,2*dot(rd,n)));r.y=fabsf(r.y)+.01f;r=nrm(r);float q;V rc=sky(v3(x,P.sea,z),r,&q);float ca=cl(-dot(rd,n),0,1),fr=.03f+.97f*powf(1-ca,5);float sc=cl(n.x*s.x+n.z*s.z+.35f,0,1);V body=mx(VV(P.deep),VV(P.shal),cl(.18f+sc*.75f+(1-n.y)*2.2f,0,1));
 V c=add(mul(body,1-fr),mul(rc,fr));c=add(c,mul(VV(P.sunc),1.8f*powf(cl(dot(r,s),0,1),180)));float f=fbm(x*.16f+P.t*.12f,z*.16f,4),g=wor(x*.05f+P.t*.02f+f*.08f,z*.05f);float fo=ss(.52f,.68f,f*P.foam+ .12f*g)*ss(.10f,.34f,g);{float fd=tex(NX,x*2.2f,z*2.2f+P.t*.5f)*.6f+tex(NX,x*5.f,z*5.f)*.4f;fo*=ss(.30f,.62f,fd+f*.25f);V fc=add(add(mul(VV(P.zen),.5f),mul(VV(P.haze),.55f)),mul(VV(P.sunc),.16f));c=mx(c,fc,fo*.72f*expf(-t*.006f));}return c;}
static V back(V ro,V rd,float*T){float tt;V c=sky(ro,rd,&tt);*T=tt;V hz=mx(VV(P.haze),VV(P.shal),.25f*P.ceilK);
  
 if(P.gK<=0&&P.sea<-900){if(rd.y<0)c=mul(c,.22f+.78f*expf(rd.y*3.4f));*T=1e6;return c;}
 if(rd.y<-.0008f){float tg=1e6,ts=1e6;if(P.gK>0)tg=(P.ground-ro.y)/rd.y;if(P.sea>-900)ts=(P.sea-ro.y)/rd.y;
  if(P.gK>0){float t0=tg;for(int i=0;i<4;i++){float y=ro.y+rd.y*t0-gh(ro.x+rd.x*t0,ro.z+rd.z*t0)-P.ground;t0+=cl(y/fmaxf(-rd.y,.05f),-6-t0*.05f,6+t0*.05f)*.8f;}tg=fmaxf(t0,.2f);}
  float zg=ro.z+rd.z*tg;if(P.gK>0&&P.sea>-900){float edge=P.ex[1]+ (fbm((ro.x+rd.x*tg)*.02f,3,3)-.45f)*40;if(zg>edge&&ts<1e5f){tg=1e6;}else ts=1e6;}
  if(tg<ts&&tg<1e5f){c=grnd(ro,rd,tg);*T=tg;}else if(ts<1e5f){c=seac(ro,rd,ts);*T=ts;}
  float f=1-expf(-*T*P.fogd);f=fmaxf(f,ss(-.030f,-.002f,rd.y)*.72f);c=mx(c,hz,f);}
 return c;}
// 물기둥 단면 반지름: 아래는 치마처럼 퍼지고 허리는 잘록, 위는 구름처럼 벌어진다
static inline float crad(const Col*c,float y){float u=cl((y-c->base)/(P.ceil-c->base),0,1);float r=c->r*(.58f+1.15f*powf(1-u,26)+.35f*powf(1-u,7)+1.5f*powf(u,5.f)+.10f*sinf(y*.06f+c->ph+P.t*.9f));return r;}
static inline void cctr(const Col*c,float y,float*X,float*Z){float u=(y-c->base)*.01f;*X=c->x+c->lean*u*10+sinf(u*2.1f+c->ph+P.t*.23f)*c->r*.55f+sinf(u*5.3f+c->ph*2-P.t*.6f)*c->r*.16f;*Z=c->z+cosf(u*1.8f+c->ph*1.3f+P.t*.2f)*c->r*.5f;}
static float cdist(const Col*c,V p,float*ang){float X,Z;cctr(c,p.y,&X,&Z);float dx=p.x-X,dz=p.z-Z,r=sqrtf(dx*dx+dz*dz);float a=atan2f(dz,dx);*ang=a;float R=crad(c,p.y);float v=p.y/c->r;float tw=a*2.546f+v*.55f; // 비틀림
 float s=P.t*(2.6f);float n=tex(NX,(a*.15915f+.5f)*0+ (cosf(a)*2.2f+v*.35f-s*.55f),sinf(a)*2.2f+v*.9f-s*1.7f)-.5f;float rib=sinf(tw*2+n*2.2f)*.085f+sinf(tw*3+v*1.1f-s*.8f+n*2)*.045f;
 float f3=tex(NX,cosf(a)*6.5f+v*.8f-s*1.1f+3,sinf(a)*6.5f+v*2.1f-s*2.9f)-.5f;rib+=f3*.035f;
 float drop=p.y>c->top?(p.y-c->top)*.55f:0;float hd=cl((p.y-(c->top-c->r*7.f))/(c->r*7.f),0,1);if(c->top<P.ceil+20)R*=powf(fmaxf(0,1-hd),.72f)*(1+.35f*hd*sinf(p.y/c->r*2.6f-P.t*5.f));return r-R*(1+rib+n*.22f)+drop;}
static V shadeall(V ro,V rd){float T;V c=back(ro,rd,&T);
 // 기둥: 가까운 순서로 그려야 하므로 먼 것부터 덮는다
 int idx[64];float tz[64];int m=0;for(int i=0;i<(int)P.nc;i++){const Col*k=&Cc[i];if(k->top<=k->base+.5f)continue;float hx=rd.x,hz=rd.z,hl=hx*hx+hz*hz+1e-9f;float R=k->r*4.2f+4;float ox=k->x+k->lean*2-ro.x,oz=k->z-ro.z;float tc=(ox*hx+oz*hz)/hl;float ex=ox-hx*tc,ez=oz-hz*tc;if(ex*ex+ez*ez>R*R)continue;float dd=sqrtf((R*R-ex*ex-ez*ez)/hl);if(tc+dd<.5f)continue;idx[m]=i;tz[m]=tc;m++;}
 for(int i=1;i<m;i++){int a=idx[i];float b=tz[i];int j=i-1;while(j>=0&&tz[j]<b){idx[j+1]=idx[j];tz[j+1]=tz[j];j--;}idx[j+1]=a;tz[j+1]=b;}
 V s=nrm(VV(P.sun));V lum=add(VV(P.sunc),v3(0,0,0));
 for(int q=0;q<m;q++){const Col*k=&Cc[idx[q]];float hl=rd.x*rd.x+rd.z*rd.z+1e-9f;float R=k->r*4.2f+4;float ox=k->x+k->lean*2-ro.x,oz=k->z-ro.z;float tc=(ox*rd.x+oz*rd.z)/hl;float ex=ox-rd.x*tc,ez=oz-rd.z*tc;float dd=sqrtf(fmaxf(0,(R*R-ex*ex-ez*ez)/hl));float t=fmaxf(.4f,tc-dd),te=tc+dd;float an=0,d=0,md=1e9,mt=0;int hit=0;
  for(int i=0;i<44&&t<te;i++){V p=add(ro,mul(rd,t));if(p.y<k->base-3){if(rd.y<0)break;t+=fmaxf(.5f,(k->base-3-p.y)/fmaxf(rd.y,.001f));continue;}if(p.y>P.ceil+4)break;d=cdist(k,p,&an);if(d<md){md=d;mt=t;}if(d<.004f*t+.02f){hit=1;break;}t+=fmaxf(d*.62f,.05f+t*.002f);}
  V hzc=mx(VV(P.haze),VV(P.shal),.25f*P.ceilK);
  if(!hit||t>T){ // 둘레의 물안개
   if(md<k->r*3.4f&&mt<T){V p=add(ro,mul(rd,mt));float g=expf(-md/(k->r*.34f));float n=fbm(p.x*.2f+p.z*.13f,p.y*.10f-P.t*1.9f,4);float a=g*ss(.28f,.75f,n)*.62f*k->k;float lo=expf(-(p.y-k->base)/(k->r*1.7f)),hi=expf(-fabsf(p.y-k->top)/(k->r*1.1f));float n2=fbm(p.x*.07f+p.z*.05f+9,p.y*.07f-P.t*.5f,4),gg=expf(-md/(k->r*1.05f));a+=gg*(lo*1.5f+hi*1.1f*(k->top<P.ceil-5?1:0))*ss(.30f,.66f,n2*.7f+n*.3f);a=cl(a,0,.92f);V sp=add(add(mul(VV(P.zen),.45f),mul(VV(P.haze),.5f)),mul(VV(P.sunc),.10f+.32f*powf(cl(dot(rd,s),0,1),4)));sp=mx(sp,hzc,1-expf(-mt*P.fogd));c=mx(c,sp,a);}
   continue;}
  V p=add(ro,mul(rd,t));float e=.03f*k->r+t*.0012f,a0;float dx=cdist(k,v3(p.x+e,p.y,p.z),&a0)-d,dy=cdist(k,v3(p.x,p.y+e,p.z),&a0)-d,dz=cdist(k,v3(p.x,p.y,p.z+e),&a0)-d;V n=nrm(v3(dx,dy,dz));{float vv=p.y/k->r;float a1=tex(NX,an*16.f+vv*2.6f,vv*1.5f-P.t*3.6f)-.5f,a2=tex(NX,an*29.f-vv*3.f+7,vv*2.6f-P.t*5.2f)-.5f;V tg=nrm(v3(-n.z,0,n.x));float fd=expf(-t*.006f);n=nrm(add(n,add(mul(tg,(a1*.20f+a2*.10f)*fd),v3(0,(a2-a1)*.12f*fd,0))));}
  float fr=.06f+.94f*powf(1-cl(-dot(rd,n),0,1),3.2f);V r=sub(rd,mul(n,2*dot(rd,n)));float q1;V rc=sky(p,v3(r.x,fabsf(r.y)*.9f+.02f,r.z),&q1);V rf=nrm(add(mul(rd,1),mul(n,-.62f)));float q2;V tc_=back(add(ro,mul(rd,t+k->r)),rf,&q2);
  float v=p.y/k->r;float wz=tex(NX,an*4.f+v*.9f,v*1.1f-P.t*2.2f)-.5f,ln1=tex(NX,an*3.2f+v*.9f+wz*1.6f,v*.62f-P.t*1.65f+an*.8f),ln2=tex(NX,an*10.f+v*2.2f+3+wz*4.f,v*1.3f-P.t*2.6f);float ln3=tex(NX,an*24.f+v*4.f+wz*7.f,v*2.6f-P.t*4.2f);float ln4=tex(NX,an*47.f-v*3.f+11,v*5.5f-P.t*6.4f);float foam=ss(.63f,.84f,ln1*.42f+ln2*.34f+ln3*.24f+ln4*.12f)*(.25f+1.05f*ln4);foam=foam*.22f;float lo=expf(-(p.y-k->base)/(k->r*1.3f));foam=cl(foam+lo*.8f*ss(.30f,.62f,ln2*.6f+ln3*.5f),0,1);
  float dif=cl(dot(n,s)*.5f+.5f,0,1),bl=powf(cl(dot(rd,s),0,1),3.f);V body=mx(VV(P.deep),VV(P.shal),cl(-.06f+dif*.50f+(ln1-.5f)*.8f+(ln2-.5f)*.35f+bl*.55f,0,1));body=add(body,mul(had(VV(P.shal),lum),bl*.75f*(1-fabsf(dot(n,rd))*.4f)));
  float th=cl(-dot(rd,n),0,1);V ab=v3(expf(-2.6f*th),expf(-.62f*th),expf(-.50f*th));V w=mx(mul(had(tc_,ab),1.05f),mul(body,1.1f),.20f+.32f*th);w=add(mul(w,1-fr),mul(rc,fr));w=mx(w,add(mul(add(mul(VV(P.zen),.55f),mul(VV(P.haze),.55f)),.75f+.4f*dif),mul(lum,.20f*dif+.42f*bl*(.4f+.6f*fr)+.05f)),foam*.80f);w=add(w,mul(lum,2.6f*powf(cl(dot(r,s),0,1),90)+.16f*powf(cl(dot(rf,s),0,1),24)));
  w=mx(w,hzc,1-expf(-t*P.fogd));w.x=fminf(w.x,1.5f);w.y=fminf(w.y,1.5f);w.z=fminf(w.z,1.5f);float ka=k->k*ss(P.ceil+3,P.ceil-26,p.y)*(.35f+.65f*ss(.02f,.22f,-dot(rd,n)));c=mx(c,w,ka);if(ka>.5f)T=t;}
 return c;}
static V tone(V c,float g){c=mul(c,g);// 부드러운 필름 곡선
 #define TM(x) ((x*(2.51f*x+.03f))/(x*(2.43f*x+.59f)+.14f))
 c.x=TM(c.x);c.y=TM(c.y);c.z=TM(c.z);return v3(cl(c.x,0,1),cl(c.y,0,1),cl(c.z,0,1));}
void frame(const float*par,const float*cols,int nc,int W,int H,int aa,float gain,float*out,float*dep){init();memcpy(&P,par,sizeof(S));memcpy(Cc,cols,sizeof(Col)*nc);P.nc=nc;V ro=VV(P.ro),f=nrm(sub(VV(P.ta),ro)),rt=nrm(crs(v3(sinf(P.roll),cosf(P.roll),0),f)),up=crs(f,rt);float k=tanf(P.fov*.5f);
 #pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){V s=v3(0,0,0);for(int a=0;a<aa;a++){float ox=aa==1?.5f:(a&1?.75f:.25f),oy=aa==1?.5f:(a==0||a==3?.25f:.75f);float u=((x+ox)/W*2-1)*k*W/H,v=-((y+oy)/H*2-1)*k;V rd=nrm(add(f,add(mul(rt,u),mul(up,v))));s=add(s,shadeall(ro,rd));}s=mul(s,1.f/aa);(void)gain;float*o=out+(y*W+x)*3;o[0]=s.x;o[1]=s.y;o[2]=s.z;}}
