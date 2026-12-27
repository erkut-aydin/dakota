import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{U as t,io as n,pr as r,ro as i}from"./three.core-BYoksY3U.js";var a=e({METALLER:()=>s,metalMalzeme:()=>y,metalRenk:()=>c,ortamDoku:()=>l,tenYansit:()=>d}),o={titanyum:{ad:`Titanyum`,f0:[.335,.322,.305],puruz:.15,dalga:1},"altin-sari":{ad:`Sarı altın`,f0:[.95,.655,.345],puruz:.095,dalga:1},"altin-roze":{ad:`Roze altın`,f0:[.885,.595,.455],puruz:.095,dalga:1},"altin-beyaz":{ad:`Beyaz altın`,f0:[.8,.745,.635],puruz:.09,dalga:1},"titanyum-siyah":{ad:`Siyah titanyum`,f0:[.062,.06,.062],puruz:.17,dalga:.9},"titanyum-mor":{ad:`Mor titanyum`,f0:[.25,.075,.56],puruz:.15,dalga:1,film:[[.275,.105,.52],[.42,.135,.5],[.66,.42,.5]]}},s=Object.entries(o).map(([e,n])=>({id:e,ad:n.ad,renk:`#`+new t(...n.film?n.film[0]:n.f0).getHexString()})),c=e=>new t(...(o[e]??o.titanyum).f0),l=e=>e?.isTexture?e:e?.metal??null,u={uTen:{value:new t(.52,.27,.17)},uTenGuc:{value:1}};function d(e,t=1){u.uTen.value.set(e),u.uTenGuc.value=t}var f=`
#include <common>
attribute float oyuk;
attribute float saten;
attribute float duz;
uniform vec4 uDeri;
varying vec3 vYer;
varying vec3 vEk;
varying float vYuk;
flat varying vec3 vDeriD;
`,p=`
#include <begin_vertex>
vYer = position;
vEk = vec3( oyuk, saten, duz );
vYuk = dot( position, uDeri.xyz );
vDeriD = normalize( mat3( modelMatrix ) * uDeri.xyz + vec3( 0.0, 0.0, 1e-9 ) );
`,m=`
uniform vec4 uDeri;
uniform float uDeriArka;
uniform vec3 uTen;
uniform float uTenGuc;
uniform vec3 uFilm[3];
uniform float uIz;
uniform float uDolgu;
uniform float uDeriGuc;
#ifndef USE_NORMALMAP_OBJECTSPACE
uniform mat3 normalMatrix;
#endif
varying vec3 vYer;
varying vec3 vEk;
varying float vYuk;
flat varying vec3 vDeriD;
float mHash( vec3 p ) { p = fract( p * 0.3183099 + vec3( 0.71, 0.113, 0.419 ) ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
vec3 mEgim( vec3 x ) {
vec3 i = floor( x ), w = fract( x );
vec3 u = w * w * w * ( w * ( w * 6.0 - 15.0 ) + 10.0 );
vec3 du = 30.0 * w * w * ( w * ( w - 2.0 ) + 1.0 );
float a = mHash( i ), b = mHash( i + vec3( 1, 0, 0 ) ), c = mHash( i + vec3( 0, 1, 0 ) ), d = mHash( i + vec3( 1, 1, 0 ) );
float e = mHash( i + vec3( 0, 0, 1 ) ), f = mHash( i + vec3( 1, 0, 1 ) ), g = mHash( i + vec3( 0, 1, 1 ) ), h = mHash( i + vec3( 1, 1, 1 ) );
float k1 = b - a, k2 = c - a, k3 = e - a, k4 = a - b - c + d, k5 = a - c - e + g, k6 = a - b - e + f, k7 = - a + b + c - d + e - f - g + h;
return du * vec3( k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z, k2 + k5 * u.z + k4 * u.x + k7 * u.z * u.x, k3 + k6 * u.x + k5 * u.y + k7 * u.x * u.y );
}
`,h=`
vec3 duzN = normal;
#include <normal_fragment_maps>
#ifdef USE_NORMALMAP
normal = normalize( mix( normal, duzN, vEk.z ) );
#endif
{
float ayak = length( fwidth( vYer ) );
vec3 dg = mEgim( vYer * 1.15 + 3.7 ) * 0.011 + mEgim( vYer * 3.1 + 11.0 ) * 0.0045;
float yakin = 1.0 - smoothstep( 0.006, 0.030, ayak );
if ( yakin > 0.0 ) {
vec3 q = vYer;
dg += ( mEgim( vec3( q.x * 42.0 + q.y * 30.0, q.y * 2.2 - q.x * 3.1, q.z * 40.0 ) ) * 0.006
+ mEgim( vec3( q.x * 2.6 + q.z * 1.4, q.y * 55.0 - q.x * 21.0, q.z * 3.0 + q.x * 34.0 ) ) * 0.005 ) * yakin;
}
normal = normalize( normal + normalMatrix * dg * uIz );
}
`,g=`
#include <roughnessmap_fragment>
roughnessFactor = mix( roughnessFactor, 0.42, vEk.y );
`,_=`
#ifdef METAL_FILM
{
	float ca = saturate( dot( normal, normalize( vViewPosition ) ) );
	float sa = 1.0 - ca;
	diffuseColor.rgb = sa < 0.4 ? mix( uFilm[0], uFilm[1], smoothstep( 0.0, 0.4, sa ) ) : mix( uFilm[1], uFilm[2], smoothstep( 0.4, 0.9, sa ) );
}
#endif
#include <lights_physical_fragment>
`,v=`
#include <lights_fragment_maps>
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
{
vec3 dN = normalize( ( viewMatrix * vec4( vDeriD, 0.0 ) ).xyz );
if ( vEk.y > 0.01 ) {
vec3 iz = normalize( cross( normal, normalize( normalMatrix * vec3( 0.31, 0.95, 0.05 ) ) ) );
vec3 t = vec3( 0.0 );
for ( int i = - 2; i <= 2; i ++ ) t += getIBLRadiance( geometryViewDir, normalize( normal + iz * float( i ) * 0.17 ), material.roughness );
radiance = mix( radiance, t * 0.2, vEk.y );
}
{
float l = dot( radiance, vec3( 0.2126, 0.7152, 0.0722 ) );
vec3 yW = transformDirectionByInverseViewMatrix( reflect( - geometryViewDir, normal ), viewMatrix );
radiance = mix( radiance, vec3( 1.03, 1.0, 0.95 ) * l, 0.8 * ( 1.0 - smoothstep( 0.4, 1.6, l ) ) );
vec3 oz = material.diffuseColor / max( material.diffuseColor.r, max( material.diffuseColor.g, material.diffuseColor.b ) );
radiance *= mix( pow( oz, vec3( 0.75 ) ), vec3( 1.0 ), smoothstep( 0.3, 3.0, l ) );
radiance += pow( oz, vec3( 0.5 ) ) * uDolgu * mix( 0.45, 1.0, smoothstep( - 0.8, 0.7, yW.y ) ) * mix( 0.55, 1.0, smoothstep( 0.95, 0.35, dot( reflect( - geometryViewDir, normal ), geometryViewDir ) ) );
}
vec3 yR = reflect( - geometryViewDir, normal );
if ( dot( uDeri.xyz, uDeri.xyz ) > 0.5 ) {
float yon = vYuk < uDeriArka * 0.5 ? - 1.0 : 1.0;
float yuk = yon > 0.0 ? max( vYuk, 0.0 ) : max( uDeriArka - vYuk, 0.0 );
float acikta = max( smoothstep( - 0.35, 0.0, vYuk ), smoothstep( uDeriArka + 0.35, uDeriArka, vYuk ) ) * uDeriGuc;
float c = dot( yR, dN ) * yon;
float ortu = 0.8 * ( 1.0 - smoothstep( - 0.45, 0.12, c ) );
float uzak = yuk / max( - c, 0.08 );
vec3 tenE = getIBLIrradiance( dN * yon );
#if NUM_DIR_LIGHTS > 0
for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) tenE += directionalLights[ i ].color * saturate( dot( dN * yon, directionalLights[ i ].direction ) ) * 0.8;
#endif
vec3 ten = tenE * RECIPROCAL_PI * uTen * mix( 0.06, 0.85, smoothstep( 0.0, 3.2, uzak ) );
radiance = mix( radiance, ten, ortu * uTenGuc * acikta );
radiance *= mix( 1.0, mix( 0.35, 1.0, smoothstep( 0.0, 0.35, yuk ) ), acikta );
}
radiance *= mix( vec3( 1.0 ), material.diffuseColor * material.diffuseColor * 0.22 + 0.015, vEk.x );
}
#endif
`;function y(e,a=null,{deri:s=null,deriArka:c=-1e6,normalMap:d=null,normalScale:y=1,puruz:b=null,iz:x=1}={}){let S=o[e]??o.titanyum,C=new r({color:new t(...S.f0),metalness:1,roughness:b??S.puruz,envMap:l(a),normalMap:d});d&&C.normalScale.setScalar(y),C.name=`metal-`+e;let w=S.film??[S.f0,S.f0,S.f0],T={uDeri:{value:s?new n(s.x,s.y,s.z,0):new n},uDeriArka:{value:c},uDeriGuc:{value:1},uFilm:{value:w.map(e=>new i(...e))},uIz:{value:x*S.dalga},uDolgu:{value:e===`titanyum-siyah`?.1:.2},uTen:u.uTen,uTenGuc:u.uTenGuc};return C.userData.metal=e,C.userData.u=T,S.film&&(C.defines.METAL_FILM=``),C.onBeforeCompile=e=>{Object.assign(e.uniforms,T),e.vertexShader=e.vertexShader.replace(`#include <common>`,f).replace(`#include <begin_vertex>`,p),e.fragmentShader=e.fragmentShader.replace(`#include <normal_pars_fragment>`,`#include <normal_pars_fragment>
`+m).replace(`#include <roughnessmap_fragment>`,g).replace(`#include <normal_fragment_maps>`,h).replace(`#include <lights_physical_fragment>`,_).replace(`#include <lights_fragment_maps>`,v)},C.customProgramCacheKey=()=>`kulak-metal-1`+(S.film?`f`:``),C}export{l as a,c as i,a as n,y as r,s as t};