import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{Lt as t,U as n,ar as r,io as i,j as a,mr as o,no as s,pr as c,ro as l,sn as u}from"./three.core-BYoksY3U.js";import{a as d}from"./malzeme-D68kTL4Z.js";var f=e({TASLAR:()=>m,kemerNoktalari:()=>C,tasBirak:()=>U,tasCokla:()=>H,tasKalitesi:()=>_,tasUret:()=>V}),p={"pirlanta-beyaz":{ad:`Beyaz taş`,renk:`#E9EEF2`,n:2.417,dag:.044,emme:[.004,.004,.006],pav:40.75},opal:{ad:`Opal`,renk:`#CFE3E6`,n:1.45,tur:`opal`},ametist:{ad:`Ametist`,renk:`#9A4CC0`,n:1.55,dag:.013,emme:[.27,1,.17],pav:43},zumrut:{ad:`Zümrüt`,renk:`#0F8F5A`,n:1.58,dag:.014,emme:[1.55,.3,.66],pav:43},safir:{ad:`Safir`,renk:`#1F45B0`,n:1.77,dag:.018,emme:[1.6,.82,.16],pav:42},oniks:{ad:`Oniks`,renk:`#101113`,n:1.54,tur:`oniks`}},m=Object.entries(p).map(([e,t])=>({id:e,ad:t.ad,renk:t.renk})),h={yuksek:{sekme:5,ornek:4},orta:{sekme:4,ornek:2},dusuk:{sekme:3,ornek:1}},g=`yuksek`;function _(e){return h[e]&&(g=e),g}var v=(e,t,n)=>new l(e,t,n),y={yuvarlak:1,kabason:1,marquise:.5,damla:.66};function b(e,t){let n=t*Math.PI*2;if(e===`marquise`){let e=Math.asin(.8),n=(t*4%4+4)%4,r=n<=1||n>=3,i=r?n>=3?n-4:n:2-n;return[(.625*Math.cos(i*e)-.375)*(r?1:-1),.625*Math.sin(i*e)]}if(e===`damla`){let e=Math.PI/2-n;return[.33/.7698*Math.sin(e)*Math.abs(Math.sin(e/2)),.5*Math.cos(e)]}return[.5*Math.cos(n),.5*Math.sin(n)]}var x={};function S(e,t){let n=e+t;if(x[n])return x[n];let r=e===`damla`?.25:0,i=[],a=[0];for(let t=0;t<=4e3;t++)i.push(b(e,r+t/4e3)),t&&a.push(a[t-1]+Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]));let o=[];for(let e=0,n=0;e<t;e++){let r=a[4e3]*e/t;for(;a[n+1]<r;)n++;let s=i[n],c=i[(n+3)%4e3],l=i[(n-3+4e3)%4e3],u=c[0]-l[0],d=c[1]-l[1],f=Math.hypot(u,d)||1;u/=f,d/=f,o.push({x:s[0],y:s[1],tx:u,ty:d})}return x[n]=o}function C(e,t,n=64){return S(e===`kabason`?`yuvarlak`:e,n).map(e=>new s(e.x*t,e.y*t))}function w(e,t,n,r){let a=t.clone().sub(e).cross(n.clone().sub(e)).normalize(),o=a.dot(e);return a.dot(r)>o&&(a.negate(),o=-o),new i(a.x,a.y,a.z,o)}function T(e,t,n){let r=[];for(let i=0;i<e.length;i++){let a=e[i],o=e[(i+1)%e.length],s=t.dot(a)-n,c=t.dot(o)-n;s<=1e-9&&r.push(a),(s<-1e-9&&c>1e-9||s>1e-9&&c<-1e-9)&&r.push(a.clone().lerp(o,s/(s-c)))}return r}var E={yuvarlak:.3,kabason:.3,marquise:.17,damla:.21},D=.05,O=new Map;function k(e,t,n){let r=p[t],o=e===`kabason`||r.tur===`opal`,s=r.pav??42,c=[e,o?`k`:s,n].join(`|`);if(O.has(c))return O.get(c);let l=new a,u;if(o){let t=function(e){let t=E[e],n=S(e===`kabason`?`yuvarlak`:e,64),r=[],i=[],a=[],o=e===`damla`?-.1:0;for(let e=0;e<=18;e++)for(let a=0;a<=64;a++){let s=n[a%64],c=e/18*Math.PI/2,l=Math.sin(c),u=Math.cos(c),d=v(s.ty,-s.tx,0),f=Math.max(.04,Math.abs(d.x*s.x+d.y*(s.y-o)));d.x*s.x+d.y*(s.y-o)<0&&d.negate();let p=d.multiplyScalar(l/f).add(v(0,0,u/t)).normalize();r.push(s.x*l,o+(s.y-o)*l,t*u),i.push(p.x,p.y,p.z)}for(let e=0;e<18;e++)for(let t=0;t<64;t++){let n=e*65+t,r=n+64+1;e&&a.push(n,r,n+1),a.push(r,r+1,n+1)}let s=r.length/3;for(let e=0;e<=64;e++){let t=n[e%64],a=t.ty,s=-t.tx;a*t.x+s*(t.y-o)<0&&(a=-a,s=-s);for(let e of[0,-.05])r.push(t.x,t.y,e),i.push(a,s,0)}for(let e=0;e<64;e++){let t=s+e*2;a.push(t,t+1,t+2,t+1,t+3,t+2)}let c=r.length/3;r.push(0,o,-.05),i.push(0,0,-1);for(let e=0;e<=64;e++){let t=n[e%64];r.push(t.x,t.y,-.05),i.push(0,0,-1),e&&a.push(c,c+e+1,c+e)}return{yer:r,nor:i,dz:a}}(e);A(l,t),l.setIndex(t.dz),u={F:null,tac:E[e],pavyon:D}}else{let t=function(e,t){let n=S(e,16),r=.012,a=e===`yuvarlak`?.56:.58,o=e===`damla`?-.1:0,s=e===`yuvarlak`?.5:e===`marquise`?.3:.36,c=Math.tan(34.5*Math.PI/180)*s*(1-a),l=Math.tan(t*Math.PI/180)*s,u=v(0,o,0),d=v(0,o,-.012-l),f=[],p=(e,t)=>v(n[(e+16)%16].x,n[(e+16)%16].y,t),m=e=>{let t=p(e,0);return v(t.x*a,o+(t.y-o)*a,r+c)},h=(e,t)=>{let r=n[(e+16)%16];return p(e,t).add(v(r.tx,r.ty,0))};f.push(new i(0,0,1,r+c));let g=[],_=[];for(let e=0;e<16;e+=2)g.push(w(p(e,r),h(e,r),m(e),u)),_.push(w(p(e,-.012),h(e,-.012),d,u));let y=(e,t,n)=>{let r=e.w-e.z*n,i=t.w-t.z*n,a=e.x*t.y-e.y*t.x;return v((r*t.y-i*e.y)/a,(e.x*i-t.x*r)/a,n)};for(let e=0;e<8;e++){let t=e*2,n=y(g[e],g[(e+1)%8],r+c*.686),i=y(_[e],_[(e+1)%8],-.012-l*.7875);f.push(g[e],w(m(t),m(t+2),n,u),w(n,p(t,r),p(t+1,r),u),w(n,p(t+2,r),p(t+1,r),u)),f.push(_[e],w(i,p(t,-.012),p(t+1,-.012),u),w(i,p(t+2,-.012),p(t+1,-.012),u))}return{F:f,H:c+r,D:l+r,g:r}}(e,s);A(l,function(e,t){let n=e.map(e=>({n:v(e.x,e.y,e.z),d:e.w}));for(let e of S(t,48)){let r=v(e.ty,-e.tx,0);r.x*e.x+r.y*(e.y+(t===`damla`?.1:0))<0&&r.negate(),n.push({n:r,d:r.x*e.x+r.y*e.y})}let r=[],i=[];for(let e of n){let t=(Math.abs(e.n.z)<.9?v(0,0,1):v(1,0,0)).cross(e.n).normalize(),a=e.n.clone().cross(t),o=e.n.clone().multiplyScalar(e.d),s=[[-2,-2],[2,-2],[2,2],[-2,2]].map(([e,n])=>o.clone().addScaledVector(t,e).addScaledVector(a,n));for(let t of n)t!==e&&s.length&&(s=T(s,t.n,t.d));for(let t=1;t+1<s.length;t++)for(let n of[s[0],s[t],s[t+1]])r.push(n.x,n.y,n.z),i.push(e.n.x,e.n.y,e.n.z)}return{yer:r,nor:i}}(t.F,e)),u={F:t.F,tac:t.H,pavyon:t.D}}return l.scale(n,n,n),l.computeBoundingSphere(),l.computeBoundingBox(),l.userData={ortak:!0,...u},O.set(c,l),l}function A(e,n){e.setAttribute(`position`,new t(n.yer,3)),e.setAttribute(`normal`,new t(n.nor,3))}var j=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vYer;
varying vec3 vDunya;
varying vec3 vN;
flat varying vec3 vKam;
flat varying vec3 vE0;
flat varying vec3 vE1;
flat varying vec3 vE2;
uniform float uCap;
void main() {
mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = M * instanceMatrix;
#endif
vYer = position / uCap;
vN = normal;
vec4 w = M * vec4( position, 1.0 );
vDunya = w.xyz;
vKam = ( inverse( M ) * vec4( cameraPosition, 1.0 ) ).xyz / uCap;
vE0 = normalize( M[0].xyz ); vE1 = normalize( M[1].xyz ); vE2 = normalize( M[2].xyz );
vec4 mvPosition = viewMatrix * w;
gl_Position = projectionMatrix * mvPosition;
#include <logdepthbuf_vertex>
}
`,M=`
#include <common>
#include <envmap_common_pars_fragment>
#include <logdepthbuf_pars_fragment>
varying vec3 vYer;
varying vec3 vDunya;
varying vec3 vN;
flat varying vec3 vKam;
flat varying vec3 vE0;
flat varying vec3 vE1;
flat varying vec3 vE2;
uniform float uCap;
uniform vec3 uEmme;
uniform vec3 uYuva;
uniform float uIor;
uniform float uDag;
uniform float uKafa;
uniform float uPirilti;
uniform vec4 uF[57];
#define IC_MIP 0.9
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
vec3 cevre( vec3 d, float mip ) { return textureLod( envMap, envMapRotation * d, mip ).rgb * envMapIntensity; }
#define SON_MIP ENVMAP_MAX_LOD
#else
vec3 cevre( vec3 d, float mip ) { return mix( vec3( 0.12 ), vec3( 0.9 ), smoothstep( - 0.4, 1.0, d.y ) ); }
#define SON_MIP 6.0
#endif
vec3 disari( vec3 d ) { return normalize( vE0 * d.x + vE1 * d.y + vE2 * d.z ); }
float gParilti = 0.0;
vec3 gBakan;
vec3 gSon = vec3( 1.0 );
vec3 gOrt;
float nokta( vec3 w, vec3 y ) { return smoothstep( 0.99925, 0.99975, dot( w, y ) ); }
vec3 gor( vec3 d, float mip ) {
vec3 w = disari( d );
vec3 c = cevre( w, mip );
float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
c = mix( c, vec3( l ), 0.75 * ( 1.0 - smoothstep( 0.4, 1.6, l ) ) ) + 0.09;
c *= 1.0 - uKafa * smoothstep( 0.93, 0.985, dot( w, gBakan ) );
float p = nokta( w, normalize( vec3( - 0.45, 0.74, 0.50 ) ) ) + nokta( w, normalize( vec3( 0.62, 0.52, 0.59 ) ) )
+ nokta( w, normalize( vec3( 0.10, 0.90, - 0.42 ) ) ) + nokta( w, normalize( vec3( - 0.80, 0.10, 0.59 ) ) )
+ nokta( w, normalize( vec3( 0.28, - 0.30, 0.91 ) ) ) + nokta( w, normalize( vec3( - 0.18, 0.42, 0.89 ) ) );
c += gOrt * p * uPirilti * gParilti;
return mix( c, uYuva * gSon * ( gOrt * 0.42 + 0.18 * c ), smoothstep( 0.02, - 0.22, d.z ) );
}
float fresnel( float ci, float n1, float n2 ) {
float s = n1 / n2; s = s * s * ( 1.0 - ci * ci );
if ( s >= 1.0 ) return 1.0;
float ct = sqrt( 1.0 - s );
float a = ( n1 * ci - n2 * ct ) / ( n1 * ci + n2 * ct ), b = ( n1 * ct - n2 * ci ) / ( n1 * ct + n2 * ci );
return 0.5 * ( a * a + b * b );
}
`,N=`
bool giris( vec3 o, vec3 d, out float t, out vec3 n ) {
float a = - 1e9, b = 1e9; n = vN;
for ( int i = 0; i < 57; i ++ ) {
vec4 f = uF[ i ]; float k = dot( f.xyz, d ), h = f.w - dot( f.xyz, o );
if ( k < 0.0 ) { float s = h / k; if ( s > a ) { a = s; n = f.xyz; } } else if ( k > 0.0 ) b = min( b, h / k );
}
t = a; return a < b;
}
float cikis( vec3 o, vec3 d, out vec3 n ) {
float b = 1e9; n = vec3( 0.0, 0.0, 1.0 );
for ( int i = 0; i < 57; i ++ ) {
vec4 f = uF[ i ]; float k = dot( f.xyz, d );
if ( k > 1e-5 ) { float s = ( f.w - dot( f.xyz, o ) ) / k; if ( s < b ) { b = s; n = f.xyz; } }
}
return max( b, 0.0 );
}
`,P=`
const vec3 YE = vec3( 2.0, 2.0, 1.0 / 0.30 );
bool giris( vec3 o, vec3 d, out float t, out vec3 n ) { t = dot( vYer - o, d ); n = normalize( vN ); return true; }
float cikis( vec3 o, vec3 d, out vec3 n ) {
vec3 p = o * YE, q = d * YE; float a = dot( q, q ), b = dot( p, q ), c = dot( p, p ) - 1.0;
float t = ( - b + sqrt( max( b * b - a * c, 0.0 ) ) ) / a;
vec3 s = o + d * t; n = normalize( s * YE * YE );
if ( d.z < 0.0 ) { float z = ( - 0.05 - o.z ) / d.z; if ( z < t ) { t = z; n = vec3( 0.0, 0.0, - 1.0 ); } }
return max( t, 0.0 );
}
`,F=`
vec3 izle( vec3 o, vec3 d ) {
float t; vec3 n; gParilti = 0.0; gSon = vec3( 1.0 );
if ( ! giris( o, d, t, n ) ) { t = dot( vYer - o, d ); n = vN; }
vec3 p = o + d * t;
float F = fresnel( max( - dot( d, n ), 0.0 ), 1.0, uIor );
vec3 renk = gor( reflect( d, n ), 0.0 ) * F;
gParilti = 1.0;
vec3 nk = vec3( uIor - uDag * 0.5, uIor, uIor + uDag * 0.65 );
vec3 kR = refract( d, n, 1.0 / nk.x ), kG = refract( d, n, 1.0 / nk.y ), kB = refract( d, n, 1.0 / nk.z );
float w = 1.0 - F, yol = 0.0;
for ( int s = 0; s < SEKME; s ++ ) {
float u = cikis( p, kG, n );
p += kG * u; yol += u;
vec3 em = exp( - uEmme * yol * uCap ); gSon = exp( - uEmme * 0.55 * uCap );
float Fi = fresnel( dot( kG, n ), uIor, 1.0 );
if ( Fi < 0.999 ) {
vec3 r = refract( kR, - n, nk.x ), g = refract( kG, - n, nk.y ), b = refract( kB, - n, nk.z );
vec3 c = gor( g, IC_MIP );
if ( uDag > 0.0 ) { if ( dot( r, r ) > 0.0 ) c.r = gor( r, IC_MIP ).r; if ( dot( b, b ) > 0.0 ) c.b = gor( b, IC_MIP ).b; else c.b = 0.0; }
renk += c * em * w * ( 1.0 - Fi );
}
w *= Fi;
if ( w < 0.02 ) break;
kR = reflect( kR, n ); kG = reflect( kG, n ); kB = reflect( kB, n );
}
return renk + gor( vec3( kG.xy, abs( kG.z ) ), 3.0 ) * exp( - uEmme * ( yol + 0.5 ) * uCap ) * w * 0.8;
}
`,I=`
vec3 oHash( vec3 p ) { p = vec3( dot( p, vec3( 127.1, 311.7, 74.7 ) ), dot( p, vec3( 269.5, 183.3, 246.1 ) ), dot( p, vec3( 113.5, 271.9, 124.6 ) ) ); return fract( sin( p ) * 43758.5453 ); }
vec3 tayf( float l ) {
vec3 c = exp( - pow( ( vec3( l ) - vec3( 612.0, 541.0, 462.0 ) ) / vec3( 34.0, 30.0, 27.0 ), vec3( 2.0 ) ) );
c.r += 0.25 * exp( - pow( ( l - 425.0 ) / 20.0, 2.0 ) );
return c * smoothstep( 395.0, 430.0, l ) * smoothstep( 700.0, 650.0, l );
}
vec3 izle( vec3 o, vec3 d ) {
vec3 n = normalize( vN ), p = vYer;
float F = fresnel( max( - dot( d, n ), 0.0 ), 1.0, uIor );
vec3 k = refract( d, n, 1.0 / uIor );
vec3 isik = cevre( disari( vec3( 0.0, 0.0, 1.0 ) ), SON_MIP ), oyun = vec3( 0.0 );
float perde = 1.0;
for ( int j = 0; j < KATMAN; j ++ ) {
float fj = float( j );
vec3 q = p + k * ( 0.010 + 0.055 * fj );
q += 0.030 * sin( q.yzx * 19.0 + fj * 2.1 ) + 0.013 * sin( q.zxy * 47.0 + 1.3 ) + 0.006 * sin( q.yxz * 113.0 );
q = q * vec3( 1.0, 1.35, 0.8 ) * ( j == 0 ? 8.0 : j == 1 ? 4.2 : j == 2 ? 6.5 : 3.4 ) + fj * 7.3;
vec3 h = floor( q ), f = fract( q ), id = h; float m1 = 9.0, m2 = 9.0;
for ( int a = - 1; a <= 1; a ++ ) for ( int b = - 1; b <= 1; b ++ ) for ( int c = - 1; c <= 1; c ++ ) {
vec3 e = vec3( float( a ), float( b ), float( c ) ), r = e + oHash( h + e ) - f; float s = dot( r, r );
if ( s < m1 ) { m2 = m1; m1 = s; id = h + e; } else if ( s < m2 ) m2 = s;
}
vec3 r1 = oHash( id + 17.0 ), r2 = oHash( id + 41.0 );
vec3 g = normalize( vec3( ( r1.xy - 0.5 ) * 1.7, 1.0 ) );
float cs = abs( dot( k, g ) );
float faz = dot( q, normalize( r2 - 0.5 ) );
float serit = 0.5 + 0.5 * sin( faz * 13.0 + 1.6 * sin( faz * 4.1 ) );
float l = 2.0 * uIor * mix( 168.0, 232.0, pow( r1.z, 1.25 ) ) * cs + ( serit - 0.5 ) * 16.0;
vec3 yR = reflect( k, g );
vec3 gelen = cevre( disari( normalize( vec3( yR.xy * uIor, max( yR.z, 0.05 ) ) ) ), 2.5 );
float kenar = smoothstep( 0.0, 0.34, sqrt( m2 ) - sqrt( m1 ) );
float guc = smoothstep( 0.42, 0.85, r2.x ) * mix( 0.45, 1.0, serit );
oyun += tayf( l ) * ( gelen + isik * 0.35 ) * kenar * guc * perde * 1.5;
perde *= 0.80;
}
gParilti = 0.0; float ince = 1.0 - max( dot( - d, n ), 0.0 );
vec3 yerel = cevre( disari( n ), SON_MIP * 0.8 );
vec3 sut = mix( vec3( 0.40, 0.50, 0.56 ), vec3( 0.66, 0.60, 0.50 ), ince * ince ) * ( yerel * 0.34 + isik * 0.20 );
return gor( reflect( d, n ), 0.0 ) * F + ( sut + oyun * 1.9 ) * ( 1.0 - F );
}
`,L=`
void main() {
#include <logdepthbuf_fragment>
gBakan = normalize( cameraPosition - vDunya );
gOrt = cevre( disari( vec3( 0.0, 0.0, 1.0 ) ), SON_MIP );
vec3 dx = dFdx( vYer ), dy = dFdy( vYer ), renk = vec3( 0.0 );
#if ORNEK > 1
float ayak = length( dx ) + length( dy );
int adet = ayak > 0.012 ? ORNEK : ( ayak > 0.005 ? 2 : 1 );
#else
const int adet = 1;
#endif
for ( int i = 0; i < adet; i ++ ) {
vec2 k = adet == 1 ? vec2( 0.0 ) : adet == 2 ? vec2( i == 0 ? - 0.25 : 0.25 ) : vec2( i == 0 ? - 0.125 : i == 1 ? 0.375 : i == 2 ? 0.125 : - 0.375, i == 0 ? - 0.375 : i == 1 ? - 0.125 : i == 2 ? 0.375 : 0.125 );
vec3 c = izle( vKam, normalize( vYer + dx * k.x + dy * k.y - vKam ) );
renk += min( c, vec3( 18.0 ) );
}
gl_FragColor = vec4( renk / float( adet ), 1.0 );
#include <tonemapping_fragment>
#include <colorspace_fragment>
}
`,R=Array.from({length:57},()=>new i);function z(e,t,r,{kalite:i=g,yuva:a=null,ortam:s=null}={}){let u=p[t];if(u.tur===`oniks`){let e=new c({color:263173,roughness:.045,metalness:0,ior:1.54,specularIntensity:1,envMap:d(s)});return e.name=`tas-oniks`,e}let f=h[i]??h.yuksek,m=u.tur===`opal`?`opal`:e===`kabason`?`kubbe`:`faset`,_=new o({roughness:0,metalness:0,envMap:d(s)});_.name=`tas-`+t;let v=k(e,t,r).userData.F??R,y={uCap:{value:r},uEmme:{value:new l(...u.emme??[0,0,0]).multiplyScalar(m===`kubbe`?1.9:1)},uYuva:{value:new n(a??9407104)},uIor:{value:u.n},uDag:{value:u.dag??0},uKafa:{value:.72},uPirilti:{value:m===`faset`?26:0},uF:{value:v}};return _.userData.u=y,_.defines.SEKME=f.sekme,_.defines.ORNEK=m===`opal`?1:f.ornek,_.defines.KATMAN=i===`dusuk`?2:4,_.onBeforeCompile=e=>{Object.assign(e.uniforms,y),e.vertexShader=j,e.fragmentShader=M+(m===`opal`?I:(m===`kubbe`?P:N)+F)+L},_.customProgramCacheKey=()=>`kulak-tas-1`+m,_}var B=(e,t,n,r)=>({kesim:e,tas:t,cap:n,en:n*y[e],tac:r.userData.tac*n,pavyon:r.userData.pavyon*n});function V(e,t,n,i={}){p[t]||(t=`pirlanta-beyaz`);let a=k(e,t,n),o=new r(a,z(e,t,n,i));return o.name=`tas`,o.userData=B(e,t,n,a),o}function H(e,t,n,r,i={}){p[t]||(t=`pirlanta-beyaz`);let a=k(e,t,n),o=new u(a,z(e,t,n,i),r.length);return r.forEach((e,t)=>o.setMatrixAt(t,e)),o.instanceMatrix.needsUpdate=!0,o.name=`taslar`,o.userData=B(e,t,n,a),o}function U(e){e.material?.dispose(),e.isInstancedMesh&&e.dispose()}export{V as a,H as i,C as n,f as o,U as r,m as t};