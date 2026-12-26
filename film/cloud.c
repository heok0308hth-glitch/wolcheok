// 구름을 부피로 그려 하늘 한 바퀴 그림으로 굽는다: (진하기, 밝기, 해 쪽 테두리)
#include <math.h>
#include <stdlib.h>
static inline float fr(float x){return x-floorf(x);}static inline unsigned hs(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static inline float hf(int x,int y,int z){return (hs(x,y,z)&0xffffff)/16777216.f;}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
#define N3 64
static float A[N3*N3*N3],B[N3*N3*N3];
static inline float t3(const float*T,float x,float y,float z){float fx=floorf(x),fy=floorf(y),fz=floorf(z);int a=(int)fx&63,b=(int)fy&63,c=(int)fz&63,a1=(a+1)&63,b1=(b+1)&63,c1=(c+1)&63;x-=fx;y-=fy;z-=fz;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);
#define G(i,j,k) T[((k)*64+(j))*64+(i)]
 float p=(G(a,b,c)*(1-x)+G(a1,b,c)*x)*(1-y)+(G(a,b1,c)*(1-x)+G(a1,b1,c)*x)*y,q=(G(a,b,c1)*(1-x)+G(a1,b,c1)*x)*(1-y)+(G(a,b1,c1)*(1-x)+G(a1,b1,c1)*x)*y;return p*(1-z)+q*z;}
static int ini=0;static void init(){if(ini)return;ini=1;for(int z=0;z<N3;z++)for(int y=0;y<N3;y++)for(int x=0;x<N3;x++){A[(z*64+y)*64+x]=hf(x,y,z);// 되풀이되는 방울 무늬(칸 8)
  float m=9;int C=16,s=4;float u=x/(float)s,v=y/(float)s,w=z/(float)s;int cx=u,cy=v,cz=w;for(int k=-1;k<2;k++)for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){int X=(cx+i+C)%C,Y=(cy+j+C)%C,Z=(cz+k+C)%C;float dx=cx+i+hf(X,Y,Z+99)-u,dy=cy+j+hf(X+57,Y,Z)-v,dz=cz+k+hf(X,Y+31,Z)-w;float d=dx*dx+dy*dy+dz*dz;if(d<m)m=d;}B[(z*64+y)*64+x]=1-cl(sqrtf(m),0,1);}}
typedef struct{float x,y,z,r;}Pf;static Pf*Q;static int NQ;static float SD;
// 덩어리 얼개(공들의 부드러운 합) - 잔결로 깎기
static float hmap[256*64];
static inline float base(float x,float y,float z){float d=-9;for(int i=0;i<NQ;i++){float dx=x-Q[i].x,dz=z-Q[i].z,r=Q[i].r;if(fabsf(dx)>r*1.7f||fabsf(dz)>r*1.7f)continue;float dy=y-Q[i].y;if(dy<0)dy*=2.6f;float q=1-sqrtf(dx*dx+dy*dy+dz*dz)/r;if(q>d)d=q;}return d;}
static inline float dens(float x,float y,float z,int det){float b=base(x,y,z);if(b<-.62f)return 0;float q=t3(A,x*1.7f,y*1.7f,z*1.7f)-.5f;float w=t3(B,x*2.6f+q*1.6f,y*2.6f,z*2.6f)*.55f+t3(B,x*6.3f+7,y*6.3f+q*2,z*6.3f)*.34f;float e=b*.9f+(w-.42f)*1.5f+q*.3f;if(det){e+=(t3(B,x*14.f,y*14.f+3,z*14.f)-.45f)*.42f+(t3(A,x*34.f,y*34.f,z*34.f)-.5f)*.16f;}return cl(e*5.5f,0,1);}
// a0..a1: 방위(라디안), e1: 높이 끝
void bake(const float*pf,int n,const float*sun,float a0,float a1,float e1,int W,int H,float*out){init();Q=(Pf*)pf;NQ=n;float L=1/sqrtf(sun[0]*sun[0]+sun[1]*sun[1]+sun[2]*sun[2]);float sx=sun[0]*L,sy=sun[1]*L,sz=sun[2]*L;
 #pragma omp parallel for schedule(dynamic,2)
 for(int j=0;j<H;j++)for(int i=0;i<W;i++){float a=a0+(a1-a0)*(i+.5f)/W,el=e1*(1-(j+.5f)/H);float ce=cosf(el),dx=sinf(a)*ce,dy=sinf(el),dz=cosf(a)*ce;float T=1,I=0,t=5.5f;float jit=hf(i,j,7)*.05f;t+=jit;float mu=dx*sx+dy*sy+dz*sz;float ph=.55f+.9f*powf(cl(mu,0,1),6)+2.2f*powf(cl(mu,0,1),40);
  while(t<17&&T>.02f){float x=dx*t,y=dy*t,z=dz*t;float b=base(x,y,z);if(b<-.65f){t+=.14f;continue;}float d=dens(x,y,z,1);if(d>.01f){float l=0;float st=.07f;float px=x,py=y,pz=z;for(int k=0;k<6;k++){px+=sx*st;py+=sy*st;pz+=sz*st;l+=dens(px,py,pz,k<2)*st;st*=1.65f;}
     float li=expf(-l*4.6f)*.72f+expf(-l*1.1f)*.28f;float pw=1-expf(-d*3.2f);float s=1-expf(-d*.055f*15.f);I+=T*s*(li*ph*(.45f+.55f*pw)+0.f);T*=1-s;}t+=.055f;}
  float*o=out+(j*W+i)*2;o[0]=1-T;o[1]=T<.999f?I/(1-T):0;}}
