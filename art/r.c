// 월척 도트 공방: 입체 덩어리 장면 → (재질, 톤오프셋, 노멀, 깊이, 차폐, 그림자) 버퍼
#include <math.h>
#include <string.h>
#include <stdint.h>
#define NF 96
typedef struct{float x,y,z;}V;
#define V3(a,b,c) ((V){a,b,c})
static inline V sb(V a,V b){return V3(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V ad(V a,V b){return V3(a.x+b.x,a.y+b.y,a.z+b.z);}
static inline V ml(V a,float s){return V3(a.x*s,a.y*s,a.z*s);}
static inline float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline float ln(V a){return sqrtf(dt(a,a));}
static inline float mn(float a,float b){return a<b?a:b;}
static inline float mx(float a,float b){return a>b?a:b;}
static inline float cl(float a,float l,float h){return a<l?l:a>h?h:a;}
static inline uint32_t hs(int x,int y,int z){uint32_t h=x*374761393u+y*668265263u+z*2147483647u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static inline float hf(int x,int y,int z){return (hs(x,y,z)&0xffff)/65535.f;}
static float vn(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float a=p.x-x,b=p.y-y,c=p.z-z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
#define L(a,b,t) ((a)+((b)-(a))*(t))
 return L(L(L(hf(x,y,z),hf(x+1,y,z),a),L(hf(x,y+1,z),hf(x+1,y+1,z),a),b),L(L(hf(x,y,z+1),hf(x+1,y,z+1),a),L(hf(x,y+1,z+1),hf(x+1,y+1,z+1),a),b),c)*2-1;}
static float rc(V p,V a,V b,float r1,float r2){V ba=sb(b,a);float l2=dt(ba,ba);if(l2<1e-6f)return ln(sb(p,a))-mx(r1,r2);
 float rr=r1-r2,a2=l2-rr*rr,il=1/l2;V pa=sb(p,a);float y=dt(pa,ba),z=y-l2;V q=sb(ml(pa,l2),ml(ba,y));float x2=dt(q,q),y2=y*y*l2,z2=z*z*l2;
 float s=rr>0?1:rr<0?-1:0,k=s*rr*rr*x2;if((z>0?1:z<0?-1:0)*a2*z2>k)return sqrtf(x2+z2)*il-r2;if((y>0?1:y<0?-1:0)*a2*y2<k)return sqrtf(x2+y2)*il-r1;
 return (sqrtf(x2*mx(a2,0)*il)+y*rr)*il-r1;}
static float poly(const float*v,int n,float px,float py){float d=1e18f;int s=0;for(int i=0,j=n-1;i<n;j=i++){float ax=v[i*2],ay=v[i*2+1],bx=v[j*2],by=v[j*2+1];float ex=bx-ax,ey=by-ay,wx=px-ax,wy=py-ay;float t=cl((wx*ex+wy*ey)/(ex*ex+ey*ey+1e-9f),0,1);float dx=wx-ex*t,dy=wy-ey*t;d=mn(d,dx*dx+dy*dy);
  if((ay>py)!=(by>py)&&px<(bx-ax)*(py-ay)/(by-ay)+ax)s=!s;}d=sqrtf(d);return s?-d:d;}
// 0형 1재질 2묶음 3연산 4k 5잡음 6잡음주파수 7~14 매개 15~26 역행렬 27~29 중심 30 반경 31 무늬 32 재질2 33~36 무늬매개 37 씨 38 점개수 40~ 점
static V loc(const float*f,V w){const float*m=f+15;return V3(m[0]*w.x+m[1]*w.y+m[2]*w.z+m[3],m[4]*w.x+m[5]*w.y+m[6]*w.z+m[7],m[8]*w.x+m[9]*w.y+m[10]*w.z+m[11]);}
static float prim(const float*f,V w){int t=(int)f[0];const float*q=f+7;V p=loc(f,w);float d=1e9;
 switch(t){
 case 0:d=ln(p)-q[0];break;
 case 1:{// 원뿔캡슐 (로컬: a=원점, b=(0,q2,0)), q3 = z 납작 배율
   float fl=q[3];V s=V3(p.x,p.y,p.z*fl);d=rc(s,V3(0,0,0),V3(0,q[2],0),q[0],q[1]);if(fl>1.01f)d*=.62f;break;}
 case 2:{V r=V3(q[0],q[1],q[2]);float k0=ln(V3(p.x/r.x,p.y/r.y,p.z/r.z)),k1=ln(V3(p.x/(r.x*r.x),p.y/(r.y*r.y),p.z/(r.z*r.z)));d=k1>1e-6f?k0*(k0-1)/k1:-mn(r.x,mn(r.y,r.z));break;}
 case 3:{float r=q[3];V a=V3(fabsf(p.x)-q[0]+r,fabsf(p.y)-q[1]+r,fabsf(p.z)-q[2]+r);d=ln(V3(mx(a.x,0),mx(a.y,0),mx(a.z,0)))+mn(mx(a.x,mx(a.y,a.z)),0)-r;break;}
 case 4:{float r=q[2],dx=sqrtf(p.x*p.x+p.z*p.z)-q[0]+r,dy=fabsf(p.y)-q[1]+r;d=mn(mx(dx,dy),0)+sqrtf(mx(dx,0)*mx(dx,0)+mx(dy,0)*mx(dy,0))-r;break;}
 case 5:{float R=sqrtf(p.x*p.x+p.z*p.z);
   if(q[3]>0){float bx=q[1]-q[0],by=2*q[2],px=R-q[0],py=p.y+q[2],h=cl((px*bx+py*by)/(bx*bx+by*by),0,1),ex=px-bx*h,ey=py-by*h;d=sqrtf(ex*ex+ey*ey)-q[3];}
   else{float t2=cl((p.y+q[2])/(2*q[2]),0,1),rr=q[0]+(q[1]-q[0])*t2,sl=2*q[2]/sqrtf(4*q[2]*q[2]+(q[1]-q[0])*(q[1]-q[0])),dx=(R-rr)*sl,dy=fabsf(p.y)-q[2];d=mn(mx(dx,dy),0)+sqrtf(mx(dx,0)*mx(dx,0)+mx(dy,0)*mx(dy,0));}break;}
 case 6:{float a=sqrtf(p.x*p.x+p.y*p.y)-q[0];d=sqrtf(a*a+p.z*p.z)-q[1];break;}
 case 7:{// 꼰 밧줄/나사
   d=rc(p,V3(0,0,0),V3(0,q[2],0),q[0],q[1]);d-=q[3]*sinf(atan2f(p.z,p.x)*q[5]+p.y*q[4]);d*=.68f;break;}
 case 8:{// 다각형 압출 q0 두께 q1 둥글림 q2 볼록함(가운데 부풂)
   float a=poly(f+40,(int)f[38],p.x,p.y)+q[1];float h=q[0]-q[1]+(q[2]>0&&a<0?q[2]*(1-expf(a*.35f)):0);float b=fabsf(p.z)-h;d=mn(mx(a,b),0)+sqrtf(mx(a,0)*mx(a,0)+mx(b,0)*mx(b,0))-q[1];if(q[2]>0)d*=.7f;break;}
 case 9:{// 호 (토러스 조각) q0 R q1 r1 q2 각(반) q3 r2(끝쪽 굵기)
   float an=atan2f(p.x,p.y);float c=cl(an,-q[2],q[2]);float u=(c+q[2])/(2*q[2]);float r=q[1]+(q[3]-q[1])*u;float cx=sinf(c)*q[0],cy=cosf(c)*q[0];d=ln(V3(p.x-cx,p.y-cy,p.z))-r;d*=.9f;break;}
 case 10:{// 소라 껍데기: 로그 나선 원뿔 q0 큰반경 q1 높이 q2 감김수 q3 홈깊이
   float h=cl((p.y+q[1])/(2*q[1]),0,1);float R=sqrtf(p.x*p.x+p.z*p.z);float a=atan2f(p.z,p.x)/6.2831853f;float ph=h*q[2]+a;float fr=ph-floorf(ph);float bul=sqrtf(mx(0,1-(2*fr-1)*(2*fr-1)));float rr=q[0]*powf(1-h*.93f,.95f)*(1+q[3]*(bul-.6f));float dy=fabsf(p.y)-q[1];d=mx((R-rr)*.55f,dy*.8f);break;}
 }
 if(f[5]!=0){V n=V3(w.x*f[6]+f[37],w.y*f[6],w.z*f[6]);d+=f[5]*(vn(n)+.5f*vn(ml(n,2.1f)));d*=.75f;}
 return d;}
static int pat(const float*f,V w,float*tone){V p=loc(f,w);int t=(int)f[31];const float*q=f+33;float v=0;int m=(int)f[1];
 switch(t){case 0:return m;
 case 1:v=sinf((p.y+q[1])*6.2831853f/q[0])>q[2];break;                // 가로줄
 case 2:v=sinf((p.x+q[1])*6.2831853f/q[0])>q[2];break;                // 세로줄
 case 3:v=vn(V3(p.x/q[0]+f[37],p.y/q[0],p.z/q[0]))>q[1];break;        // 얼룩
 case 4:{float r=floorf(p.y/q[1]);float x=p.x/q[0]+(fmodf(fabsf(r),2)>.5f?.5f:0);float fx=x-floorf(x)-.5f,fy=p.y/q[1]-r;float e=fy-(1-sqrtf(mx(0,.26f-fx*fx))*1.9f);*tone+=e<0&&e>-.35f?q[2]:0;return m;} // 비늘
 case 5:{float a=p.x/q[0],b=p.y/q[1];a-=floorf(a);b-=floorf(b);v=a<q[2]||b<q[2]*q[0]/q[1];break;} // 격자
 case 6:v=p.y>q[0];break; case 7:v=p.x>q[0];break; case 8:v=p.z>q[0];break;
 case 9:v=sinf((p.x+p.y+q[1])*6.2831853f/q[0])>q[2];break;           // 사선
 case 10:{float a=atan2f(p.z,p.x)*q[0]/6.2831853f;a-=floorf(a);v=a<q[1];break;} // 방사
 case 11:v=ln(V3(p.x-q[0],p.y-q[1],0))<q[2];break;
 case 12:*tone+=q[1]*vn(V3(p.x/q[0],p.y/(q[0]*q[2]),p.z/q[0]));return m; // 결
 case 13:{float r=ln(V3(p.x,0,p.z));v=fmodf(r+q[1],q[0])<q[2];break;}
 case 14:v=fabsf(p.x-q[0])<q[1]&&fabsf(p.y-q[2])<q[3];break;
 }
 if(v>0&&t!=0){if(f[32]>=0)return (int)f[32];*tone+=-f[32]>50?-1:1;}
 return m;}
typedef struct{int n;const float*P;}S;
static inline float sm(float a,float b,float k){float h=mx(k-fabsf(a-b),0)/k;return mn(a,b)-h*h*k*.25f;}
static float map(const S*s,V p,int*id){float best=1e9,gd=1e9,gm=1e9;int bi=-1,gi=-1,g=-1;
 for(int i=0;i<s->n;i++){const float*f=s->P+i*NF;if((int)f[2]!=g){if(gd<best){best=gd;bi=gi;}gd=1e9;gm=1e9;g=(int)f[2];}
  float bd=ln(V3(p.x-f[27],p.y-f[28],p.z-f[29]))-f[30];
  if((int)f[3]==1){if(bd>2&&bd>-gd){if(-bd>gd)gd=-bd;continue;}float d=prim(f,p);if(-d>gd){gd=-d;gi=i;}continue;}
  if(bd>3&&bd>mn(best,gd)+f[4])continue;
  float d=prim(f,p);if(d<gm){gm=d;gi=i;}gd=f[4]>0&&gd<1e8?sm(gd,d,f[4]):mn(gd,d);}
 if(gd<best){best=gd;bi=gi;}if(id)*id=bi;return best;}
void render(const float*P,int n,int W,int H,const float*c,const float*lt,int ss,int32_t*om,float*on,float*od,float*oa,float*os,float*ot,float*oc){
 S s={n,P};float cy=cosf(c[3]),sy=sinf(c[3]),cp=cosf(c[4]),sp=sinf(c[4]);V R=V3(cy,0,-sy),F=V3(-sy*cp,-sp,-cy*cp),U=V3(-sy*sp,cp,-cy*sp);float far=c[5];
 V Lw=ad(ad(ml(R,lt[0]),ml(U,lt[1])),ml(F,-lt[2]));
 #pragma omp parallel for schedule(dynamic,2)
 for(int j=0;j<H;j++)for(int i=0;i<W;i++){int ms[16],cn=0;V ns[16],ps[16];float ds[16],ts[16];
  for(int a=0;a<ss;a++)for(int b=0;b<ss;b++){float u=c[0]+(i+(b+.5f)/ss)*c[2],v=c[1]-(j+(a+.5f)/ss)*c[2];V o=ad(ad(ml(R,u),ml(U,v)),ml(F,-far)),p=o;float t=0;int hit=0,id=0;
   for(int k=0;k<130;k++){p=ad(o,ml(F,t));float d=map(&s,p,&id);if(d<.03f){hit=1;break;}t+=d;if(t>2*far)break;}
   if(hit&&id>=0){float e=.13f;V g=V3(map(&s,V3(p.x+e,p.y,p.z),0)-map(&s,V3(p.x-e,p.y,p.z),0),map(&s,V3(p.x,p.y+e,p.z),0)-map(&s,V3(p.x,p.y-e,p.z),0),map(&s,V3(p.x,p.y,p.z+e),0)-map(&s,V3(p.x,p.y,p.z-e),0));float l=ln(g);g=ml(g,1/mx(l,1e-9f));
    float tn=0;ms[cn]=pat(P+id*NF,p,&tn);ts[cn]=tn;ns[cn]=g;ps[cn]=p;ds[cn]=t;cn++;}}
  int q=j*W+i;om[q]=-1;oc[q]=(float)cn/(ss*ss);if(cn*2<ss*ss)continue;
  int bc=0,bm=0;for(int a=0;a<cn;a++){int k=0;for(int b=0;b<cn;b++)k+=ms[b]==ms[a];if(k>bc){bc=k;bm=ms[a];}}
  V N=V3(0,0,0),Q=N;float D=0,T=0;for(int a=0;a<cn;a++)if(ms[a]==bm){N=ad(N,ns[a]);Q=ad(Q,ps[a]);D+=ds[a];T+=ts[a];}
  N=ml(N,1/mx(ln(N),1e-6f));Q=ml(Q,1.f/bc);D/=bc;T/=bc;float ao=0,w=1;for(int k=1;k<=4;k++){float h=k*c[6];ao+=w*mx(0,h-map(&s,ad(Q,ml(N,h)),0))/h;w*=.7f;}
  float sh=1,t=1.2f;V o=ad(Q,ml(N,.6f));for(int k=0;k<26;k++){float d=map(&s,ad(o,ml(Lw,t)),0);if(d<.05f){sh=0;break;}sh=mn(sh,5*d/t);t+=mx(d,.5f);if(t>c[7])break;}
  om[q]=bm;on[q*3]=dt(N,R);on[q*3+1]=dt(N,U);on[q*3+2]=-dt(N,F);od[q]=D;oa[q]=cl(1-ao*.40f,0,1);os[q]=sh;ot[q]=T;}}
