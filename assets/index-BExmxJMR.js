(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xh="180",Fp=0,iu=1,Op=2,nd=1,id=2,Ai=3,di=0,an=1,Wt=2,Ni=0,bs=1,Gn=2,su=3,ru=4,Bp=5,_s=100,zp=101,kp=102,Vp=103,Hp=104,Gp=200,Wp=201,Xp=202,qp=203,ul=204,fl=205,jp=206,Yp=207,Kp=208,Zp=209,Jp=210,$p=211,Qp=212,e0=213,t0=214,dl=0,pl=1,ml=2,dr=3,gl=4,vl=5,_l=6,xl=7,sd=0,n0=1,i0=2,es=0,rd=1,od=2,ad=3,yh=4,cd=5,ld=6,hd=7,ou="attached",s0="detached",ud=300,pr=301,mr=302,yl=303,Ml=304,qa=306,As=1e3,Qi=1001,Pa=1002,vn=1003,fd=1004,qr=1005,Ln=1006,_a=1007,li=1008,pi=1009,dd=1010,pd=1011,oo=1012,Mh=1013,Rs=1014,ei=1015,fi=1016,Sh=1017,bh=1018,ao=1020,md=35902,gd=35899,vd=1021,_d=1022,Hn=1023,co=1026,lo=1027,wh=1028,Th=1029,xd=1030,Eh=1031,Ah=1033,xa=33776,ya=33777,Ma=33778,Sa=33779,Sl=35840,bl=35841,wl=35842,Tl=35843,El=36196,Al=37492,Rl=37496,Cl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Vl=37820,Hl=37821,Gl=36492,Wl=36494,Xl=36495,ql=36283,jl=36284,Yl=36285,Kl=36286,ho=2300,uo=2301,tc=2302,au=2400,cu=2401,lu=2402,r0=2500,o0=0,yd=1,Zl=2,a0=3200,c0=3201,Md=0,l0=1,$i="",It="srgb",_n="srgb-linear",Ia="linear",wt="srgb",Ls=7680,hu=519,h0=512,u0=513,f0=514,Sd=515,d0=516,p0=517,m0=518,g0=519,Jl=35044,Ro=35048,uu="300 es",hi=2e3,La=2001;class Tr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fu=1234567;const Jr=Math.PI/180,gr=180/Math.PI;function Wn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function Rh(s,e){return(s%e+e)%e}function v0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function _0(s,e,t){return s!==e?(t-s)/(e-s):0}function $r(s,e,t){return(1-t)*s+t*e}function x0(s,e,t,n){return $r(s,e,1-Math.exp(-t*n))}function y0(s,e=1){return e-Math.abs(Rh(s,e*2)-e)}function M0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function S0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function b0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function w0(s,e){return s+Math.random()*(e-s)}function T0(s){return s*(.5-Math.random())}function E0(s){s!==void 0&&(fu=s);let e=fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function A0(s){return s*Jr}function R0(s){return s*gr}function C0(s){return(s&s-1)===0&&s!==0}function P0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function I0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function L0(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const bd={DEG2RAD:Jr,RAD2DEG:gr,generateUUID:Wn,clamp:at,euclideanModulo:Rh,mapLinear:v0,inverseLerp:_0,lerp:$r,damp:x0,pingpong:y0,smoothstep:M0,smootherstep:S0,randInt:b0,randFloat:w0,randFloatSpread:T0,seededRandom:E0,degToRad:A0,radToDeg:R0,isPowerOfTwo:C0,ceilPowerOfTwo:P0,floorPowerOfTwo:I0,setQuaternionFromProperEuler:L0,normalize:Tt,denormalize:Jn};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class en{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let g=1-a;const m=c*f+l*d+h*p+u*v,S=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const w=Math.sqrt(x),b=Math.atan2(w,m*S);g=Math.sin(g*b)/w,a=Math.sin(a*b)/w}const _=a*S;if(c=c*g+f*_,l=l*g+d*_,h=h*g+p*_,u=u*g+v*_,g===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(du.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nc.copy(this).projectOnVector(e),this.sub(nc)}reflect(e){return this.sub(nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nc=new I,du=new en;class rt{constructor(e,t,n,i,r,o,a,c,l){rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],S=i[1],x=i[4],_=i[7],w=i[2],b=i[5],T=i[8];return r[0]=o*v+a*S+c*w,r[3]=o*g+a*x+c*b,r[6]=o*m+a*_+c*T,r[1]=l*v+h*S+u*w,r[4]=l*g+h*x+u*b,r[7]=l*m+h*_+u*T,r[2]=f*v+d*S+p*w,r[5]=f*g+d*x+p*b,r[8]=f*m+d*_+p*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(h*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ic.makeScale(e,t)),this}rotate(e){return this.premultiply(ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ic=new rt;function wd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function fo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function D0(){const s=fo("canvas");return s.style.display="block",s}const pu={};function po(s){s in pu||(pu[s]=!0,console.warn(s))}function N0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const mu=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U0(){const s={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$i?Ia:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_n]:{primaries:e,whitePoint:n,transfer:Ia,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}const gt=U0();function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ds;class F0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=fo("canvas")),Ds.width=e.width,Ds.height=e.height;const i=Ds.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let O0=0;class Ch{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(sc(i[o].image)):r.push(sc(i[o]))}else r=sc(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function sc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?F0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let B0=0;const rc=new I;class Yt extends Tr{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Qi,i=Qi,r=Ln,o=li,a=Hn,c=pi,l=Yt.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Wn(),this.name="",this.source=new Ch(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=ud;Yt.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,n=0,i=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(d+1)/2,w=(m+1)/2,b=(h+f)/4,T=(u+v)/4,C=(p+g)/4;return x>_&&x>w?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=b/n,r=T/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=b/i,r=C/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=T/r,i=C/r),this.set(n,i,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class z0 extends Tr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new Yt(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ch(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends z0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Td extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class k0 extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),Po.subVectors(this.max,Lr),Ns.subVectors(e.a,Lr),Us.subVectors(e.b,Lr),Fs.subVectors(e.c,Lr),ki.subVectors(Us,Ns),Vi.subVectors(Fs,Us),is.subVectors(Ns,Fs);let t=[0,-ki.z,ki.y,0,-Vi.z,Vi.y,0,-is.z,is.y,ki.z,0,-ki.x,Vi.z,0,-Vi.x,is.z,0,-is.x,-ki.y,ki.x,0,-Vi.y,Vi.x,0,-is.y,is.x,0];return!oc(t,Ns,Us,Fs,Po)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,Ns,Us,Fs,Po))?!1:(Io.crossVectors(ki,Vi),t=[Io.x,Io.y,Io.z],oc(t,Ns,Us,Fs,Po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xi=[new I,new I,new I,new I,new I,new I,new I,new I],jn=new I,Co=new Bi,Ns=new I,Us=new I,Fs=new I,ki=new I,Vi=new I,is=new I,Lr=new I,Po=new I,Io=new I,ss=new I;function oc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ss.fromArray(s,r);const a=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),c=e.dot(ss),l=t.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const V0=new Bi,Dr=new I,ac=new I;class mi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):V0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);const t=Dr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(ac)),this.expandByPoint(Dr.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const yi=new I,cc=new I,Lo=new I,Hi=new I,lc=new I,Do=new I,hc=new I;class ja{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){cc.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(cc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=Hi.dot(this.direction),c=-Hi.dot(Lo),l=Hi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(cc).addScaledVector(Lo,f),d}intersectSphere(e,t){yi.subVectors(e.center,this.origin);const n=yi.dot(this.direction),i=yi.dot(yi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,i,r){lc.subVectors(t,e),Do.subVectors(n,e),hc.crossVectors(lc,Do);let o=this.direction.dot(hc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,e);const c=a*this.direction.dot(Do.crossVectors(Hi,Do));if(c<0)return null;const l=a*this.direction.dot(lc.cross(Hi));if(l<0||c+l>o)return null;const h=-a*Hi.dot(hc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ge{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,p,v,g){Ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,p,v,g)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ge().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,p=l*h,v=l*u;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,p=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,v=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-v*u}else if(e.order==="XZY"){const f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H0,e,G0)}lookAt(e,t,n){const i=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Gi.crossVectors(n,Cn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Gi.crossVectors(n,Cn)),Gi.normalize(),No.crossVectors(Cn,Gi),i[0]=Gi.x,i[4]=No.x,i[8]=Cn.x,i[1]=Gi.y,i[5]=No.y,i[9]=Cn.y,i[2]=Gi.z,i[6]=No.z,i[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],S=n[3],x=n[7],_=n[11],w=n[15],b=i[0],T=i[4],C=i[8],y=i[12],M=i[1],A=i[5],F=i[9],k=i[13],B=i[2],H=i[6],G=i[10],K=i[14],X=i[3],re=i[7],oe=i[11],de=i[15];return r[0]=o*b+a*M+c*B+l*X,r[4]=o*T+a*A+c*H+l*re,r[8]=o*C+a*F+c*G+l*oe,r[12]=o*y+a*k+c*K+l*de,r[1]=h*b+u*M+f*B+d*X,r[5]=h*T+u*A+f*H+d*re,r[9]=h*C+u*F+f*G+d*oe,r[13]=h*y+u*k+f*K+d*de,r[2]=p*b+v*M+g*B+m*X,r[6]=p*T+v*A+g*H+m*re,r[10]=p*C+v*F+g*G+m*oe,r[14]=p*y+v*k+g*K+m*de,r[3]=S*b+x*M+_*B+w*X,r[7]=S*T+x*A+_*H+w*re,r[11]=S*C+x*F+_*G+w*oe,r[15]=S*y+x*k+_*K+w*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],S=u*g*l-v*f*l+v*c*d-a*g*d-u*c*m+a*f*m,x=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,_=h*v*l-p*u*l+p*a*d-o*v*d-h*a*m+o*u*m,w=p*u*c-h*v*c-p*a*f+o*v*f+h*a*g-o*u*g,b=t*S+n*x+i*_+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=S*T,e[1]=(v*f*r-u*g*r-v*i*d+n*g*d+u*i*m-n*f*m)*T,e[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*m+n*c*m)*T,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*T,e[4]=x*T,e[5]=(h*g*r-p*f*r+p*i*d-t*g*d-h*i*m+t*f*m)*T,e[6]=(p*c*r-o*g*r-p*i*l+t*g*l+o*i*m-t*c*m)*T,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*T,e[8]=_*T,e[9]=(p*u*r-h*v*r-p*n*d+t*v*d+h*n*m-t*u*m)*T,e[10]=(o*v*r-p*a*r+p*n*l-t*v*l-o*n*m+t*a*m)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*T,e[12]=w*T,e[13]=(h*v*i-p*u*i+p*n*f-t*v*f-h*n*g+t*u*g)*T,e[14]=(p*a*i-o*v*i-p*n*c+t*v*c+o*n*g-t*a*g)*T,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,v=o*h,g=o*u,m=a*u,S=c*l,x=c*h,_=c*u,w=n.x,b=n.y,T=n.z;return i[0]=(1-(v+m))*w,i[1]=(d+_)*w,i[2]=(p-x)*w,i[3]=0,i[4]=(d-_)*b,i[5]=(1-(f+m))*b,i[6]=(g+S)*b,i[7]=0,i[8]=(p+x)*T,i[9]=(g-S)*T,i[10]=(1-(f+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Os.set(i[0],i[1],i[2]).length();const o=Os.set(i[4],i[5],i[6]).length(),a=Os.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Yn.copy(this);const l=1/r,h=1/o,u=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=hi,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===hi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===La)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=hi,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===hi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===La)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Os=new I,Yn=new Ge,H0=new I(0,0,0),G0=new I(1,1,1),Gi=new I,No=new I,Cn=new I,vu=new Ge,_u=new en;class Nn{constructor(e=0,t=0,n=0,i=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _u.setFromEuler(this),this.setFromQuaternion(_u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class Ed{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let W0=0;const xu=new I,Bs=new en,Mi=new Ge,Uo=new I,Nr=new I,X0=new I,q0=new en,yu=new I(1,0,0),Mu=new I(0,1,0),Su=new I(0,0,1),bu={type:"added"},j0={type:"removed"},zs={type:"childadded",child:null},uc={type:"childremoved",child:null};class Rt extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new I,t=new Nn,n=new en,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new rt}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ed,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(Mu,e)}rotateZ(e){return this.rotateOnAxis(Su,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(Mu,e)}translateZ(e){return this.translateOnAxis(Su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Nr,Uo,this.up):Mi.lookAt(Uo,Nr,this.up),this.quaternion.setFromRotationMatrix(Mi),i&&(Mi.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j0),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,X0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Rt.DEFAULT_UP=new I(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new I,Si=new I,fc=new I,bi=new I,ks=new I,Vs=new I,wu=new I,dc=new I,pc=new I,mc=new I,gc=new Mt,vc=new Mt,_c=new Mt;class Vn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Kn.subVectors(e,t),i.cross(Kn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Kn.subVectors(i,t),Si.subVectors(n,t),fc.subVectors(e,t);const o=Kn.dot(Kn),a=Kn.dot(Si),c=Kn.dot(fc),l=Si.dot(Si),h=Si.dot(fc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return gc.setScalar(0),vc.setScalar(0),_c.setScalar(0),gc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(gc,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(e,t,n,i){return Kn.subVectors(n,t),Si.subVectors(e,t),Kn.cross(Si).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Kn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Vn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;ks.subVectors(i,n),Vs.subVectors(r,n),dc.subVectors(e,n);const c=ks.dot(dc),l=Vs.dot(dc);if(c<=0&&l<=0)return t.copy(n);pc.subVectors(e,i);const h=ks.dot(pc),u=Vs.dot(pc);if(h>=0&&u<=h)return t.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ks,o);mc.subVectors(e,r);const d=ks.dot(mc),p=Vs.dot(mc);if(p>=0&&d<=p)return t.copy(r);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Vs,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return wu.subVectors(r,i),a=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(wu,a);const m=1/(g+v+f);return o=v*m,a=f*m,t.copy(n).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function xc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=Rh(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xc(o,r,e+1/3),this.g=xc(o,r,e),this.b=xc(o,r,e-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=Ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return gt.workingToColorSpace(ln.copy(this),e),Math.round(at(ln.r*255,0,255))*65536+Math.round(at(ln.g*255,0,255))*256+Math.round(at(ln.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(ln.copy(this),t);const n=ln.r,i=ln.g,r=ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=It){gt.workingToColorSpace(ln.copy(this),e);const t=ln.r,n=ln.g,i=ln.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Fo);const n=$r(Wi.h,Fo.h,t),i=$r(Wi.s,Fo.s,t),r=$r(Wi.l,Fo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new ze;ze.NAMES=Ad;let Y0=0;class ti extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=bs,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=fl,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ul&&(n.blendSrc=this.blendSrc),this.blendDst!==fl&&(n.blendDst=this.blendDst),this.blendEquation!==_s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class jt extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new I,Oo=new he;let K0=0;class St{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jl,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jl&&(e.usage=this.usage),e}}class Rd extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Cd extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class qe extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Z0=0;const Bn=new Ge,yc=new Rt,Hs=new I,Pn=new Bi,Ur=new Bi,Jt=new I;class vt extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wd(e)?Cd:Rd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Pn.min,Ur.min),Pn.expandByPoint(Jt),Jt.addVectors(Pn.max,Ur.max),Pn.expandByPoint(Jt)):(Pn.expandByPoint(Ur.min),Pn.expandByPoint(Ur.max))}Pn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Jt.fromBufferAttribute(a,l),c&&(Hs.fromBufferAttribute(e,l),Jt.add(Hs)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,u=new I,f=new he,d=new he,p=new he,v=new I,g=new I;function m(C,y,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),a[C].add(v),a[y].add(v),a[M].add(v),c[C].add(g),c[y].add(g),c[M].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,y=S.length;C<y;++C){const M=S[C],A=M.start,F=M.count;for(let k=A,B=A+F;k<B;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const x=new I,_=new I,w=new I,b=new I;function T(C){w.fromBufferAttribute(i,C),b.copy(w);const y=a[C];x.copy(y),x.sub(w.multiplyScalar(w.dot(y))).normalize(),_.crossVectors(b,y);const A=_.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,A)}for(let C=0,y=S.length;C<y;++C){const M=S[C],A=M.start,F=M.count;for(let k=A,B=A+F;k<B;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new St(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tu=new Ge,rs=new ja,Bo=new mi,Eu=new I,zo=new I,ko=new I,Vo=new I,Mc=new I,Ho=new I,Au=new I,Go=new I;class Se extends Rt{constructor(e=new vt,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Mc.fromBufferAttribute(u,e),o?Ho.addScaledVector(Mc,h):Ho.addScaledVector(Mc.sub(t),h))}t.add(Ho)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(Bo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Bo,Eu)===null||rs.origin.distanceToSquared(Eu)>(e.far-e.near)**2))&&(Tu.copy(r).invert(),rs.copy(e.ray).applyMatrix4(Tu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],S=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=S,w=x;_<w;_+=3){const b=a.getX(_),T=a.getX(_+1),C=a.getX(_+2);i=Wo(this,m,e,n,l,h,u,b,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const S=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);i=Wo(this,o,e,n,l,h,u,S,x,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],S=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=S,w=x;_<w;_+=3){const b=_,T=_+1,C=_+2;i=Wo(this,m,e,n,l,h,u,b,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const S=g,x=g+1,_=g+2;i=Wo(this,o,e,n,l,h,u,S,x,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function J0(s,e,t,n,i,r,o,a){let c;if(e.side===an?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===di,a),c===null)return null;Go.copy(a),Go.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Go);return l<t.near||l>t.far?null:{distance:l,point:Go.clone(),object:s}}function Wo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,zo),s.getVertexPosition(c,ko),s.getVertexPosition(l,Vo);const h=J0(s,e,t,n,zo,ko,Vo,Au);if(h){const u=new I;Vn.getBarycoord(Au,zo,ko,Vo,u),i&&(h.uv=Vn.getInterpolatedAttribute(i,a,c,l,u,new he)),r&&(h.uv1=Vn.getInterpolatedAttribute(r,a,c,l,u,new he)),o&&(h.normal=Vn.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};Vn.getNormal(zo,ko,Vo,f.normal),h.face=f,h.barycoord=u}return h}class nt extends vt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(u,2));function p(v,g,m,S,x,_,w,b,T,C,y){const M=_/T,A=w/C,F=_/2,k=w/2,B=b/2,H=T+1,G=C+1;let K=0,X=0;const re=new I;for(let oe=0;oe<G;oe++){const de=oe*A-k;for(let Ie=0;Ie<H;Ie++){const ke=Ie*M-F;re[v]=ke*S,re[g]=de*x,re[m]=B,l.push(re.x,re.y,re.z),re[v]=0,re[g]=0,re[m]=b>0?1:-1,h.push(re.x,re.y,re.z),u.push(Ie/T),u.push(1-oe/C),K+=1}}for(let oe=0;oe<C;oe++)for(let de=0;de<T;de++){const Ie=f+de+H*oe,ke=f+de+H*(oe+1),ot=f+(de+1)+H*(oe+1),ct=f+(de+1)+H*oe;c.push(Ie,ke,ct),c.push(ke,ot,ct),X+=6}a.addGroup(d,X,y),d+=X,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function gn(s){const e={};for(let t=0;t<s.length;t++){const n=vr(s[t]);for(const i in n)e[i]=n[i]}return e}function $0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Pd(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const mo={clone:vr,merge:gn};var Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=$0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Id extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new I,Ru=new he,Cu=new he;class un extends Id{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Ru,Cu),t.subVectors(Cu,Ru)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gs=-90,Ws=1;class tm extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new un(Gs,Ws,e,t);i.layers=this.layers,this.add(i);const r=new un(Gs,Ws,e,t);r.layers=this.layers,this.add(r);const o=new un(Gs,Ws,e,t);o.layers=this.layers,this.add(o);const a=new un(Gs,Ws,e,t);a.layers=this.layers,this.add(a);const c=new un(Gs,Ws,e,t);c.layers=this.layers,this.add(c);const l=new un(Gs,Ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ld extends Yt{constructor(e=[],t=pr,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nm extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ld(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new nt(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ni});r.uniforms.tEquirect.value=t;const o=new Se(i,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=Ln),new tm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class st extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const im={type:"move"};class Sc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(im)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ph{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new Ph(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ih{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new Ih(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Lh extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Dd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jl,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new I;class go{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new go(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $l extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Xs;const Fr=new I,qs=new I,js=new I,Ys=new he,Or=new he,Nd=new Ge,Xo=new I,Br=new I,qo=new I,Pu=new he,bc=new he,Iu=new he;class Lu extends Rt{constructor(e=new $l){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dd(t,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new go(n,3,0,!1)),Xs.setAttribute("uv",new go(n,2,3,!1))}this.geometry=Xs,this.material=e,this.center=new he(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),Nd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-js.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;jo(Xo.set(-.5,-.5,0),js,o,qs,i,r),jo(Br.set(.5,-.5,0),js,o,qs,i,r),jo(qo.set(.5,.5,0),js,o,qs,i,r),Pu.set(0,0),bc.set(1,0),Iu.set(1,1);let a=e.ray.intersectTriangle(Xo,Br,qo,!1,Fr);if(a===null&&(jo(Br.set(-.5,.5,0),js,o,qs,i,r),bc.set(0,1),a=e.ray.intersectTriangle(Xo,qo,Br,!1,Fr),a===null))return;const c=e.ray.origin.distanceTo(Fr);c<e.near||c>e.far||t.push({distance:c,point:Fr.clone(),uv:Vn.getInterpolation(Fr,Xo,Br,qo,Pu,bc,Iu,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function jo(s,e,t,n,i,r){Ys.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Or.x=r*Ys.x-i*Ys.y,Or.y=i*Ys.x+r*Ys.y):Or.copy(Ys),s.copy(e),s.x+=Or.x,s.y+=Or.y,s.applyMatrix4(Nd)}const Du=new I,Nu=new Mt,Uu=new Mt,sm=new I,Fu=new Ge,Yo=new I,wc=new mi,Ou=new Ge,Tc=new ja;class rm extends Se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ou,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yo),this.boundingBox.expandByPoint(Yo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yo),this.boundingSphere.expandByPoint(Yo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wc.copy(this.boundingSphere),wc.applyMatrix4(i),e.ray.intersectsSphere(wc)!==!1&&(Ou.copy(i).invert(),Tc.copy(e.ray).applyMatrix4(Ou),!(this.boundingBox!==null&&Tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Tc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===s0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Nu.fromBufferAttribute(i.attributes.skinIndex,e),Uu.fromBufferAttribute(i.attributes.skinWeight,e),Du.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Uu.getComponent(r);if(o!==0){const a=Nu.getComponent(r);Fu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(sm.copy(Du).applyMatrix4(Fu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ud extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fd extends Yt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=vn,h=vn,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bu=new Ge,om=new Ge;class Dh{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:om;Bu.multiplyMatrices(a,t[r]),Bu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Dh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Fd(t,e,e,Hn,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ud),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Ql extends St{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ks=new Ge,zu=new Ge,Ko=[],ku=new Bi,am=new Ge,zr=new Se,kr=new mi;class Nh extends Se{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ql(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,am)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),ku.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(ku)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),kr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ks),zu.multiplyMatrices(n,Ks),zr.matrixWorld=zu,zr.raycast(e,Ko);for(let o=0,a=Ko.length;o<a;o++){const c=Ko[o];c.instanceId=r,c.object=this,t.push(c)}Ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fd(new Float32Array(i*this.count),i,this.count,wh,ei));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ec=new I,cm=new I,lm=new rt;class gs{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ec.subVectors(n,t).cross(cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ec),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lm.getNormalMatrix(e),i=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const os=new mi,hm=new he(.5,.5),Zo=new I;class Uh{constructor(e=new gs,t=new gs,n=new gs,i=new gs,r=new gs,o=new gs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],S=r[12],x=r[13],_=r[14],w=r[15];if(i[0].setComponents(l-o,d-h,m-p,w-S).normalize(),i[1].setComponents(l+o,d+h,m+p,w+S).normalize(),i[2].setComponents(l+a,d+u,m+v,w+x).normalize(),i[3].setComponents(l-a,d-u,m-v,w-x).normalize(),n)i[4].setComponents(c,f,g,_).normalize(),i[5].setComponents(l-c,d-f,m-g,w-_).normalize();else if(i[4].setComponents(l-c,d-f,m-g,w-_).normalize(),t===hi)i[5].setComponents(l+c,d+f,m+g,w+_).normalize();else if(t===La)i[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const t=hm.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Zo.x=i.normal.x>0?e.max.x:e.min.x,Zo.y=i.normal.y>0?e.max.y:e.min.y,Zo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Od extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Da=new I,Na=new I,Vu=new Ge,Vr=new ja,Jo=new mi,Ac=new I,Hu=new I;class Fh extends Rt{constructor(e=new vt,t=new Od){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Da.fromBufferAttribute(t,i-1),Na.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Da.distanceTo(Na);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(i),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Vu.copy(i).invert(),Vr.copy(e.ray).applyMatrix4(Vu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=h.getX(v),S=h.getX(v+1),x=$o(this,e,Vr,c,m,S,v);x&&t.push(x)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(d),m=$o(this,e,Vr,c,v,g,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=$o(this,e,Vr,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=$o(this,e,Vr,c,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $o(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Da.fromBufferAttribute(a,i),Na.fromBufferAttribute(a,r),t.distanceSqToSegment(Da,Na,Ac,Hu)>n)return;Ac.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ac);if(!(l<e.near||l>e.far))return{distance:l,point:Hu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Gu=new I,Wu=new I;class um extends Fh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Gu.fromBufferAttribute(t,i),Wu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Gu.distanceTo(Wu);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fm extends Fh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class rr extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xu=new Ge,eh=new ja,Qo=new mi,ea=new I;class or extends Rt{constructor(e=new vt,t=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(i),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;Xu.copy(i).invert(),eh.copy(e.ray).applyMatrix4(Xu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const g=l.getX(p);ea.fromBufferAttribute(u,g),qu(ea,g,c,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)ea.fromBufferAttribute(u,p),qu(ea,p,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qu(s,e,t,n,i,r,o){const a=eh.distanceSqToPoint(s);if(a<t){const c=new I;eh.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class gi extends Yt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bd extends Yt{constructor(e,t,n=Rs,i,r,o,a=vn,c=vn,l,h=co,u=1){if(h!==co&&h!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ch(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class zd extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Oh extends vt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,v=i+1,g=new I,m=new I;for(let S=0;S<=p;S++){let x=0,_=0,w=0,b=0;if(S<=n){const y=S/n,M=y*Math.PI/2;_=-h-e*Math.cos(M),w=e*Math.sin(M),b=-e*Math.cos(M),x=y*u}else if(S<=n+r){const y=(S-n)/r;_=-h+y*t,w=e,b=0,x=u+y*f}else{const y=(S-n-r)/n,M=y*Math.PI/2;_=h+e*Math.sin(M),w=e*Math.cos(M),b=e*Math.sin(M),x=u+f+y*u}const T=Math.max(0,Math.min(1,x/d));let C=0;S===0?C=.5/i:S===p&&(C=-.5/i);for(let y=0;y<=i;y++){const M=y/i,A=M*Math.PI*2,F=Math.sin(A),k=Math.cos(A);m.x=-w*k,m.y=_,m.z=w*F,a.push(m.x,m.y,m.z),g.set(-w*k,b,w*F),g.normalize(),c.push(g.x,g.y,g.z),l.push(M+C,T)}if(S>0){const y=(S-1)*v;for(let M=0;M<i;M++){const A=y+M,F=y+M+1,k=S*v+M,B=S*v+M+1;o.push(A,F,k),o.push(F,B,k)}}}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oh(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ws extends vt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new I,h=new he;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends vt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;S(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function S(){const _=new I,w=new I;let b=0;const T=(t-e)/n;for(let C=0;C<=r;C++){const y=[],M=C/r,A=M*(t-e)+e;for(let F=0;F<=i;F++){const k=F/i,B=k*c+a,H=Math.sin(B),G=Math.cos(B);w.x=A*H,w.y=-M*n+g,w.z=A*G,u.push(w.x,w.y,w.z),_.set(H,T,G).normalize(),f.push(_.x,_.y,_.z),d.push(k,1-M),y.push(p++)}v.push(y)}for(let C=0;C<i;C++)for(let y=0;y<r;y++){const M=v[y][C],A=v[y+1][C],F=v[y+1][C+1],k=v[y][C+1];(e>0||y!==0)&&(h.push(M,A,k),b+=3),(t>0||y!==r-1)&&(h.push(A,F,k),b+=3)}l.addGroup(m,b,0),m+=b}function x(_){const w=p,b=new he,T=new I;let C=0;const y=_===!0?e:t,M=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),p++;const A=p;for(let F=0;F<=i;F++){const B=F/i*c+a,H=Math.cos(B),G=Math.sin(B);T.x=y*G,T.y=g*M,T.z=y*H,u.push(T.x,T.y,T.z),f.push(0,M,0),b.x=H*.5+.5,b.y=G*.5*M+.5,d.push(b.x,b.y),p++}for(let F=0;F<i;F++){const k=w+F,B=A+F;_===!0?h.push(B,B+1,k):h.push(B+1,B,k),C+=3}l.addGroup(m,C,_===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tn extends At{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Tn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bh extends vt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const x=new I,_=new I,w=new I;for(let b=0;b<t.length;b+=3)d(t[b+0],x),d(t[b+1],_),d(t[b+2],w),c(x,_,w,S)}function c(S,x,_,w){const b=w+1,T=[];for(let C=0;C<=b;C++){T[C]=[];const y=S.clone().lerp(_,C/b),M=x.clone().lerp(_,C/b),A=b-C;for(let F=0;F<=A;F++)F===0&&C===b?T[C][F]=y:T[C][F]=y.clone().lerp(M,F/A)}for(let C=0;C<b;C++)for(let y=0;y<2*(b-C)-1;y++){const M=Math.floor(y/2);y%2===0?(f(T[C][M+1]),f(T[C+1][M]),f(T[C][M])):(f(T[C][M+1]),f(T[C+1][M+1]),f(T[C+1][M]))}}function l(S){const x=new I;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(S),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const S=new I;for(let x=0;x<r.length;x+=3){S.x=r[x+0],S.y=r[x+1],S.z=r[x+2];const _=g(S)/2/Math.PI+.5,w=m(S)/Math.PI+.5;o.push(_,1-w)}p(),u()}function u(){for(let S=0;S<o.length;S+=6){const x=o[S+0],_=o[S+2],w=o[S+4],b=Math.max(x,_,w),T=Math.min(x,_,w);b>.9&&T<.1&&(x<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),w<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,x){const _=S*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function p(){const S=new I,x=new I,_=new I,w=new I,b=new he,T=new he,C=new he;for(let y=0,M=0;y<r.length;y+=9,M+=6){S.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),b.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),w.copy(S).add(x).add(_).divideScalar(3);const A=g(w);v(b,M+0,S,A),v(T,M+2,x,A),v(C,M+4,_,A)}}function v(S,x,_,w){w<0&&S.x===1&&(o[x]=S.x-1),_.x===0&&_.z===0&&(o[x]=w/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bh(e.vertices,e.indices,e.radius,e.details)}}class vi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new he:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,i=[],r=[],o=[],a=new I,c=new Ge;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(at(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class zh extends vi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class dm extends zh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const ta=new I,Rc=new kh,Cc=new kh,Pc=new kh;class Vh extends vi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ta.subVectors(i[0],i[1]).add(i[0]),l=ta);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ta.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ta),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Rc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,g),Cc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,g),Pc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Cc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Pc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Rc.calc(c),Cc.calc(c),Pc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ju(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function pm(s,e){const t=1-s;return t*t*e}function mm(s,e){return 2*(1-s)*s*e}function gm(s,e){return s*s*e}function Qr(s,e,t,n){return pm(s,e)+mm(s,t)+gm(s,n)}function vm(s,e){const t=1-s;return t*t*t*e}function _m(s,e){const t=1-s;return 3*t*t*s*e}function xm(s,e){return 3*(1-s)*s*s*e}function ym(s,e){return s*s*s*e}function eo(s,e,t,n,i){return vm(s,e)+_m(s,t)+xm(s,n)+ym(s,i)}class kd extends vi{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,i.x,r.x,o.x,a.x),eo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Mm extends vi{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,i.x,r.x,o.x,a.x),eo(e,i.y,r.y,o.y,a.y),eo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vd extends vi{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sm extends vi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hd extends vi{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,i.x,r.x,o.x),Qr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gd extends vi{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,i.x,r.x,o.x),Qr(e,i.y,r.y,o.y),Qr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wd extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ju(a,c.x,l.x,h.x,u.x),ju(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new he().fromArray(i))}return this}}var Ua=Object.freeze({__proto__:null,ArcCurve:dm,CatmullRomCurve3:Vh,CubicBezierCurve:kd,CubicBezierCurve3:Mm,EllipseCurve:zh,LineCurve:Vd,LineCurve3:Sm,QuadraticBezierCurve:Hd,QuadraticBezierCurve3:Gd,SplineCurve:Wd});class bm extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ua[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ua[i.type]().fromJSON(i))}return this}}class Fa extends bm{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Vd(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Hd(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new kd(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Wd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new zh(e,t,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _i extends Fa{constructor(e){super(e),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Fa().fromJSON(i))}return this}}function wm(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Xd(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Cm(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){const d=s[f],p=s[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return vo(r,o,t,a,c,l,0),o}function Xd(s,e,t,n,i){let r;if(i===km(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Yu(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Yu(o/n|0,s[o],s[o+1],r);return r&&_r(r,r.next)&&(xo(r),r=r.next),r}function Cs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(_r(t,t.next)||Ot(t.prev,t,t.next)===0)){if(xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Nm(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?Em(s,n,i,r):Tm(s)){e.push(c.i,s.i,l.i),xo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Am(Cs(s),e),vo(s,e,t,n,i,r,2)):o===2&&Rm(s,e,t,n,i,r):vo(Cs(s),e,t,n,i,r,1);break}}}function Tm(s){const e=s.prev,t=s,n=s.next;if(Ot(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&jr(i,a,r,c,o,l,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Em(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Ot(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),v=Math.max(a,c,l),g=Math.max(h,u,f),m=th(d,p,e,t,n),S=th(v,g,e,t,n);let x=s.prevZ,_=s.nextZ;for(;x&&x.z>=m&&_&&_.z<=S;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&jr(a,h,c,u,l,f,x.x,x.y)&&Ot(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&jr(a,h,c,u,l,f,_.x,_.y)&&Ot(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&jr(a,h,c,u,l,f,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=S;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&jr(a,h,c,u,l,f,_.x,_.y)&&Ot(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Am(s,e){let t=s;do{const n=t.prev,i=t.next.next;!_r(n,i)&&jd(n,t,t.next,i)&&_o(n,i)&&_o(i,n)&&(e.push(n.i,t.i,i.i),xo(t),xo(t.next),t=s=i),t=t.next}while(t!==s);return Cs(t)}function Rm(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Om(o,a)){let c=Yd(o,a);o=Cs(o,o.next),c=Cs(c,c.next),vo(o,e,t,n,i,r,0),vo(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Cm(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Xd(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Fm(l))}i.sort(Pm);for(let r=0;r<i.length;r++)t=Im(i[r],t);return t}function Pm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Im(s,e){const t=Lm(s,e);if(!t)return e;const n=Yd(t,s);return Cs(n,n.next),Cs(t,t.next)}function Lm(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if(_r(s,t))return t;do{if(_r(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&qd(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){const u=Math.abs(i-t.y)/(n-t.x);_o(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Dm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Dm(s,e){return Ot(s.prev,s,e.prev)<0&&Ot(e.next,s,s.next)<0}function Nm(s,e,t,n){let i=s;do i.z===0&&(i.z=th(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Um(i)}function Um(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function th(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Fm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function qd(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function jr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&qd(s,e,t,n,i,r,o,a)}function Om(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Bm(s,e)&&(_o(s,e)&&_o(e,s)&&zm(s,e)&&(Ot(s.prev,s,e.prev)||Ot(s,e.prev,e))||_r(s,e)&&Ot(s.prev,s,s.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function _r(s,e){return s.x===e.x&&s.y===e.y}function jd(s,e,t,n){const i=ia(Ot(s,e,t)),r=ia(Ot(s,e,n)),o=ia(Ot(t,n,s)),a=ia(Ot(t,n,e));return!!(i!==r&&o!==a||i===0&&na(s,t,e)||r===0&&na(s,n,e)||o===0&&na(t,s,n)||a===0&&na(t,e,n))}function na(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ia(s){return s>0?1:s<0?-1:0}function Bm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&jd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function _o(s,e){return Ot(s.prev,s,s.next)<0?Ot(s,e,s.next)>=0&&Ot(s,s.prev,e)>=0:Ot(s,e,s.prev)<0||Ot(s,s.next,e)<0}function zm(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Yd(s,e){const t=nh(s.i,s.x,s.y),n=nh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Yu(s,e,t,n){const i=nh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function xo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function nh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function km(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Vm{static triangulate(e,t,n=2){return wm(e,t,n)}}class Li{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Li.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Ku(e),Zu(n,e);let o=e.length;t.forEach(Ku);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Zu(n,t[c]);const a=Vm.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ku(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Zu(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class zi extends vt{constructor(e=new _i([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new qe(i,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Hm;let x,_=!1,w,b,T,C;m&&(x=m.getSpacedPoints(h),_=!0,f=!1,w=m.computeFrenetFrames(h,!1),b=new I,T=new I,C=new I),f||(g=0,d=0,p=0,v=0);const y=a.extractPoints(l);let M=y.shape;const A=y.holes;if(!Li.isClockWise(M)){M=M.reverse();for(let ce=0,se=A.length;ce<se;ce++){const ee=A[ce];Li.isClockWise(ee)&&(A[ce]=ee.reverse())}}function k(ce){const ee=10000000000000001e-36;let ne=ce[0];for(let ve=1;ve<=ce.length;ve++){const ue=ve%ce.length,pe=ce[ue],Ke=pe.x-ne.x,Qe=pe.y-ne.y,L=Ke*Ke+Qe*Qe,E=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(ne.x),Math.abs(ne.y)),Y=ee*E*E;if(L<=Y){ce.splice(ue,1),ve--;continue}ne=pe}}k(M),A.forEach(k);const B=A.length,H=M;for(let ce=0;ce<B;ce++){const se=A[ce];M=M.concat(se)}function G(ce,se,ee){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(se,ee)}const K=M.length;function X(ce,se,ee){let ne,ve,ue;const pe=ce.x-se.x,Ke=ce.y-se.y,Qe=ee.x-ce.x,L=ee.y-ce.y,E=pe*pe+Ke*Ke,Y=pe*L-Ke*Qe;if(Math.abs(Y)>Number.EPSILON){const Z=Math.sqrt(E),fe=Math.sqrt(Qe*Qe+L*L),$=se.x-Ke/Z,we=se.y+pe/Z,ye=ee.x-L/fe,Ne=ee.y+Qe/fe,Ue=((ye-$)*L-(Ne-we)*Qe)/(pe*L-Ke*Qe);ne=$+pe*Ue-ce.x,ve=we+Ke*Ue-ce.y;const me=ne*ne+ve*ve;if(me<=2)return new he(ne,ve);ue=Math.sqrt(me/2)}else{let Z=!1;pe>Number.EPSILON?Qe>Number.EPSILON&&(Z=!0):pe<-Number.EPSILON?Qe<-Number.EPSILON&&(Z=!0):Math.sign(Ke)===Math.sign(L)&&(Z=!0),Z?(ne=-Ke,ve=pe,ue=Math.sqrt(E)):(ne=pe,ve=Ke,ue=Math.sqrt(E/2))}return new he(ne/ue,ve/ue)}const re=[];for(let ce=0,se=H.length,ee=se-1,ne=ce+1;ce<se;ce++,ee++,ne++)ee===se&&(ee=0),ne===se&&(ne=0),re[ce]=X(H[ce],H[ee],H[ne]);const oe=[];let de,Ie=re.concat();for(let ce=0,se=B;ce<se;ce++){const ee=A[ce];de=[];for(let ne=0,ve=ee.length,ue=ve-1,pe=ne+1;ne<ve;ne++,ue++,pe++)ue===ve&&(ue=0),pe===ve&&(pe=0),de[ne]=X(ee[ne],ee[ue],ee[pe]);oe.push(de),Ie=Ie.concat(de)}let ke;if(g===0)ke=Li.triangulateShape(H,A);else{const ce=[],se=[];for(let ee=0;ee<g;ee++){const ne=ee/g,ve=d*Math.cos(ne*Math.PI/2),ue=p*Math.sin(ne*Math.PI/2)+v;for(let pe=0,Ke=H.length;pe<Ke;pe++){const Qe=G(H[pe],re[pe],ue);Fe(Qe.x,Qe.y,-ve),ne===0&&ce.push(Qe)}for(let pe=0,Ke=B;pe<Ke;pe++){const Qe=A[pe];de=oe[pe];const L=[];for(let E=0,Y=Qe.length;E<Y;E++){const Z=G(Qe[E],de[E],ue);Fe(Z.x,Z.y,-ve),ne===0&&L.push(Z)}ne===0&&se.push(L)}}ke=Li.triangulateShape(ce,se)}const ot=ke.length,ct=p+v;for(let ce=0;ce<K;ce++){const se=f?G(M[ce],Ie[ce],ct):M[ce];_?(T.copy(w.normals[0]).multiplyScalar(se.x),b.copy(w.binormals[0]).multiplyScalar(se.y),C.copy(x[0]).add(T).add(b),Fe(C.x,C.y,C.z)):Fe(se.x,se.y,0)}for(let ce=1;ce<=h;ce++)for(let se=0;se<K;se++){const ee=f?G(M[se],Ie[se],ct):M[se];_?(T.copy(w.normals[ce]).multiplyScalar(ee.x),b.copy(w.binormals[ce]).multiplyScalar(ee.y),C.copy(x[ce]).add(T).add(b),Fe(C.x,C.y,C.z)):Fe(ee.x,ee.y,u/h*ce)}for(let ce=g-1;ce>=0;ce--){const se=ce/g,ee=d*Math.cos(se*Math.PI/2),ne=p*Math.sin(se*Math.PI/2)+v;for(let ve=0,ue=H.length;ve<ue;ve++){const pe=G(H[ve],re[ve],ne);Fe(pe.x,pe.y,u+ee)}for(let ve=0,ue=A.length;ve<ue;ve++){const pe=A[ve];de=oe[ve];for(let Ke=0,Qe=pe.length;Ke<Qe;Ke++){const L=G(pe[Ke],de[Ke],ne);_?Fe(L.x,L.y+x[h-1].y,x[h-1].x+ee):Fe(L.x,L.y,u+ee)}}}ie(),le();function ie(){const ce=i.length/3;if(f){let se=0,ee=K*se;for(let ne=0;ne<ot;ne++){const ve=ke[ne];Le(ve[2]+ee,ve[1]+ee,ve[0]+ee)}se=h+g*2,ee=K*se;for(let ne=0;ne<ot;ne++){const ve=ke[ne];Le(ve[0]+ee,ve[1]+ee,ve[2]+ee)}}else{for(let se=0;se<ot;se++){const ee=ke[se];Le(ee[2],ee[1],ee[0])}for(let se=0;se<ot;se++){const ee=ke[se];Le(ee[0]+K*h,ee[1]+K*h,ee[2]+K*h)}}n.addGroup(ce,i.length/3-ce,0)}function le(){const ce=i.length/3;let se=0;Re(H,se),se+=H.length;for(let ee=0,ne=A.length;ee<ne;ee++){const ve=A[ee];Re(ve,se),se+=ve.length}n.addGroup(ce,i.length/3-ce,1)}function Re(ce,se){let ee=ce.length;for(;--ee>=0;){const ne=ee;let ve=ee-1;ve<0&&(ve=ce.length-1);for(let ue=0,pe=h+g*2;ue<pe;ue++){const Ke=K*ue,Qe=K*(ue+1),L=se+ne+Ke,E=se+ve+Ke,Y=se+ve+Qe,Z=se+ne+Qe;We(L,E,Y,Z)}}}function Fe(ce,se,ee){c.push(ce),c.push(se),c.push(ee)}function Le(ce,se,ee){_t(ce),_t(se),_t(ee);const ne=i.length/3,ve=S.generateTopUV(n,i,ne-3,ne-2,ne-1);N(ve[0]),N(ve[1]),N(ve[2])}function We(ce,se,ee,ne){_t(ce),_t(se),_t(ne),_t(se),_t(ee),_t(ne);const ve=i.length/3,ue=S.generateSideWallUV(n,i,ve-6,ve-3,ve-2,ve-1);N(ue[0]),N(ue[1]),N(ue[3]),N(ue[1]),N(ue[2]),N(ue[3])}function _t(ce){i.push(c[ce*3+0]),i.push(c[ce*3+1]),i.push(c[ce*3+2])}function N(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ua[i.type]().fromJSON(i)),new zi(n,e.options)}}const Hm={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new he(r,o),new he(a,c),new he(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new he(o,1-c),new he(l,1-u),new he(f,1-p),new he(v,1-m)]:[new he(a,1-c),new he(h,1-u),new he(d,1-p),new he(g,1-m)]}};function Gm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hh extends vt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=at(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new I,f=new he,d=new I,p=new I,v=new I;let g=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let S=0;S<=t;S++){const x=n+S*h*i,_=Math.sin(x),w=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*_,u.y=e[b].y,u.z=e[b].x*w,o.push(u.x,u.y,u.z),f.x=S/t,f.y=b/(e.length-1),a.push(f.x,f.y);const T=c[3*b+0]*_,C=c[3*b+1],y=c[3*b+0]*w;l.push(T,C,y)}}for(let S=0;S<t;S++)for(let x=0;x<e.length-1;x++){const _=x+S*e.length,w=_,b=_+e.length,T=_+e.length+1,C=_+1;r.push(w,b,C),r.push(T,C,b)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hh(e.points,e.segments,e.phiStart,e.phiLength)}}class yo extends Bh{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yo(e.radius,e.detail)}}class Vt extends vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const S=m*f-o;for(let x=0;x<l;x++){const _=x*u-r;p.push(_,-S,0),v.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){const x=S+l*m,_=S+l*(m+1),w=S+1+l*(m+1),b=S+1+l*m;d.push(x,_,b),d.push(_,w,b)}this.setIndex(d),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Gh extends vt{constructor(e=new _i([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new qe(i,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2));function l(h){const u=i.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;Li.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){const S=p[g];Li.isClockWise(S)===!0&&(p[g]=S.reverse())}const v=Li.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){const S=p[g];d=d.concat(S)}for(let g=0,m=d.length;g<m;g++){const S=d[g];i.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let g=0,m=v.length;g<m;g++){const S=v[g],x=S[0]+u,_=S[1]+u,w=S[2]+u;n.push(x,_,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Wm(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new Gh(n,e.curveSegments)}}function Wm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Xt extends vt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const S=[],x=m/n;let _=0;m===0&&o===0?_=.5/t:m===n&&c===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const b=w/t;u.x=-e*Math.cos(i+b*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+b*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(b+_,1-x),S.push(l++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const x=h[m][S+1],_=h[m][S],w=h[m+1][S],b=h[m+1][S+1];(m!==0||o>0)&&d.push(x,_,b),(m!==n-1||c<Math.PI)&&d.push(_,w,b)}this.setIndex(d),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class on extends vt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const v=p/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const v=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,S=(i+1)*d+p;o.push(v,g,S),o.push(g,m,S)}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Wh extends vt{constructor(e=new Gd(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new he;let h=new I;const u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function v(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),S(),m()}function g(x){h=e.getPointAt(x/t,h);const _=o.normals[x],w=o.binormals[x];for(let b=0;b<=i;b++){const T=b/i*Math.PI*2,C=Math.sin(T),y=-Math.cos(T);c.x=y*_.x+C*w.x,c.y=y*_.y+C*w.y,c.z=y*_.z+C*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=t;x++)for(let _=1;_<=i;_++){const w=(i+1)*(x-1)+(_-1),b=(i+1)*x+(_-1),T=(i+1)*x+_,C=(i+1)*(x-1)+_;p.push(w,b,C),p.push(b,T,C)}}function S(){for(let x=0;x<=t;x++)for(let _=0;_<=i;_++)l.x=x/t,l.y=_/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Wh(new Ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Xm extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lt extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Md,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ni extends lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class qm extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=a0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jm extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function sa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ym(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Km(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ju(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Kd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class wo{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Zm extends wo{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case cu:r=e,a=2*t-n;break;case lu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cu:o=e,c=2*n-t;break;case lu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,S=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,x=(-1-d)*g+(1.5+d)*v+.5*p,_=d*g-d*v;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+S*o[l+w]+x*o[c+w]+_*o[u+w];return r}}class Jm extends wo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}}class $m extends wo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ii{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $m(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Ym(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===tc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[f+p]||v!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=uo;class Er extends ii{constructor(e,t,n){super(e,t,n)}}Er.prototype.ValueTypeName="bool";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=ho;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;class Zd extends ii{constructor(e,t,n,i){super(e,t,n,i)}}Zd.prototype.ValueTypeName="color";class xr extends ii{constructor(e,t,n,i){super(e,t,n,i)}}xr.prototype.ValueTypeName="number";class Qm extends wo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)en.slerpFlat(r,0,o,l-a,o,l,c);return r}}class yr extends ii{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qm(this.times,this.values,this.getValueSize(),e)}}yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ar extends ii{constructor(e,t,n){super(e,t,n)}}Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=ho;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;class Mr extends ii{constructor(e,t,n,i){super(e,t,n,i)}}Mr.prototype.ValueTypeName="vector";class eg{constructor(e="",t=-1,n=[],i=r0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ng(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ii.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=Km(c);c=Ju(c,1,h),l=Ju(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new xr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,v){if(d.length!==0){const g=[],m=[];Kd(d,g,m,p),g.length!==0&&v.push(new u(f,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let v=0;v<f[p].morphTargets.length;v++)d[f[p].morphTargets[v]]=-1;for(const v in d){const g=[],m=[];for(let S=0;S!==f[p].morphTargets.length;++S){const x=f[p];g.push(x.time),m.push(x.morphTarget===v?1:0)}i.push(new xr(".morphTargetInfluence["+v+"]",g,m))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(Mr,d+".position",f,"pos",i),n(yr,d+".quaternion",f,"rot",i),n(Mr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function tg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xr;case"vector":case"vector2":case"vector3":case"vector4":return Mr;case"color":return Zd;case"quaternion":return yr;case"bool":case"boolean":return Er;case"string":return Ar}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ng(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=tg(s.type);if(s.times===void 0){const t=[],n=[];Kd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Di={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class ig{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const sg=new ig;class Rr{constructor(e){this.manager=e!==void 0?e:sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Rr.DEFAULT_MATERIAL_NAME="__DEFAULT";const wi={};class rg extends Error{constructor(e,t){super(e),this.response=t}}class Jd extends Rr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Di.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:n,onError:i});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=wi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const g=new ReadableStream({start(m){S();function S(){u.read().then(({done:x,value:_})=>{if(x)m.close();else{v+=_.byteLength;const w=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let b=0,T=h.length;b<T;b++){const C=h[b];C.onProgress&&C.onProgress(w)}m.enqueue(_),S()}},x=>{m.error(x)})}}});return new Response(g)}else throw new rg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Di.add(`file:${e}`,l);const h=wi[e];delete wi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=wi[e];if(h===void 0)throw this.manager.itemError(e),l;delete wi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Zs=new WeakMap;class og extends Rr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Zs.get(o);u===void 0&&(u=[],Zs.set(o,u)),u.push({onLoad:t,onError:i})}return o}const a=fo("img");function c(){h(),t&&t(this);const u=Zs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Zs.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),Di.remove(`image:${e}`);const f=Zs.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Zs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Di.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class ag extends Rr{constructor(e){super(e)}load(e,t,n,i){const r=new Yt,o=new og(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Ya extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class $d extends Ya{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ic=new Ge,$u=new I,Qu=new I;class Xh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uh,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),Qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qu),t.updateMatrixWorld(),Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class cg extends Xh{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=gr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ba extends Ya{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new cg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ef=new Ge,Hr=new I,Lc=new I;class lg extends Xh{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hr),Lc.copy(n.position),Lc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Lc),n.updateMatrixWorld(),i.makeTranslation(-Hr.x,-Hr.y,-Hr.z),ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ef,n.coordinateSystem,n.reversedDepth)}}class hg extends Ya{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new lg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ka extends Id{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ug extends Xh{constructor(){super(new Ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ih extends Ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new ug}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class to{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Dc=new WeakMap;class fg extends Rr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Di.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Dc.has(o)===!0)i&&i(Dc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Di.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Dc.set(c,l),Di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Di.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class dg extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class pg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const qh="\\[\\]\\.:\\/",mg=new RegExp("["+qh+"]","g"),jh="[^"+qh+"]",gg="[^"+qh.replace("\\.","")+"]",vg=/((?:WC+[\/:])*)/.source.replace("WC",jh),_g=/(WCOD+)?/.source.replace("WCOD",gg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),Mg=new RegExp("^"+vg+_g+xg+yg+"$"),Sg=["material","materials","bones","map"];class bg{constructor(e,t,n){const i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Et{constructor(e,t,n){this.path=t,this.parsedPath=n||Et.parseTrackName(t),this.node=Et.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Et.Composite(e,t,n):new Et(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mg,"")}static parseTrackName(e){const t=Mg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Et.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Et.Composite=bg;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function tf(s,e,t,n){const i=wg(n);switch(t){case vd:return s*e;case wh:return s*e/i.components*i.byteLength;case Th:return s*e/i.components*i.byteLength;case xd:return s*e*2/i.components*i.byteLength;case Eh:return s*e*2/i.components*i.byteLength;case _d:return s*e*3/i.components*i.byteLength;case Hn:return s*e*4/i.components*i.byteLength;case Ah:return s*e*4/i.components*i.byteLength;case xa:case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bl:case Tl:return Math.max(s,16)*Math.max(e,8)/4;case Sl:case wl:return Math.max(s,8)*Math.max(e,8)/2;case El:case Al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Wl:case Xl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ql:case jl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Yl:case Kl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wg(s){switch(s){case pi:case dd:return{byteLength:1,components:1};case oo:case pd:case fi:return{byteLength:2,components:1};case Sh:case bh:return{byteLength:2,components:4};case Rs:case Mh:case ei:return{byteLength:4,components:1};case md:case gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Tg(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,kg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Kg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ov=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_v=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Uv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ov=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,t_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,l_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,h_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,u_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,d_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,x_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,y_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,w_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,L_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,D_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,N_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,B_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,k_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,W_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,q_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,j_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Z_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ex=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ix=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:Eg,alphahash_pars_fragment:Ag,alphamap_fragment:Rg,alphamap_pars_fragment:Cg,alphatest_fragment:Pg,alphatest_pars_fragment:Ig,aomap_fragment:Lg,aomap_pars_fragment:Dg,batching_pars_vertex:Ng,batching_vertex:Ug,begin_vertex:Fg,beginnormal_vertex:Og,bsdfs:Bg,iridescence_fragment:zg,bumpmap_pars_fragment:kg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:Wg,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:jg,color_vertex:Yg,common:Kg,cube_uv_reflection_fragment:Zg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:$g,displacementmap_vertex:Qg,emissivemap_fragment:ev,emissivemap_pars_fragment:tv,colorspace_fragment:nv,colorspace_pars_fragment:iv,envmap_fragment:sv,envmap_common_pars_fragment:rv,envmap_pars_fragment:ov,envmap_pars_vertex:av,envmap_physical_pars_fragment:_v,envmap_vertex:cv,fog_vertex:lv,fog_pars_vertex:hv,fog_fragment:uv,fog_pars_fragment:fv,gradientmap_pars_fragment:dv,lightmap_pars_fragment:pv,lights_lambert_fragment:mv,lights_lambert_pars_fragment:gv,lights_pars_begin:vv,lights_toon_fragment:xv,lights_toon_pars_fragment:yv,lights_phong_fragment:Mv,lights_phong_pars_fragment:Sv,lights_physical_fragment:bv,lights_physical_pars_fragment:wv,lights_fragment_begin:Tv,lights_fragment_maps:Ev,lights_fragment_end:Av,logdepthbuf_fragment:Rv,logdepthbuf_pars_fragment:Cv,logdepthbuf_pars_vertex:Pv,logdepthbuf_vertex:Iv,map_fragment:Lv,map_pars_fragment:Dv,map_particle_fragment:Nv,map_particle_pars_fragment:Uv,metalnessmap_fragment:Fv,metalnessmap_pars_fragment:Ov,morphinstance_vertex:Bv,morphcolor_vertex:zv,morphnormal_vertex:kv,morphtarget_pars_vertex:Vv,morphtarget_vertex:Hv,normal_fragment_begin:Gv,normal_fragment_maps:Wv,normal_pars_fragment:Xv,normal_pars_vertex:qv,normal_vertex:jv,normalmap_pars_fragment:Yv,clearcoat_normal_fragment_begin:Kv,clearcoat_normal_fragment_maps:Zv,clearcoat_pars_fragment:Jv,iridescence_pars_fragment:$v,opaque_fragment:Qv,packing:e_,premultiplied_alpha_fragment:t_,project_vertex:n_,dithering_fragment:i_,dithering_pars_fragment:s_,roughnessmap_fragment:r_,roughnessmap_pars_fragment:o_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:c_,shadowmap_vertex:l_,shadowmask_pars_fragment:h_,skinbase_vertex:u_,skinning_pars_vertex:f_,skinning_vertex:d_,skinnormal_vertex:p_,specularmap_fragment:m_,specularmap_pars_fragment:g_,tonemapping_fragment:v_,tonemapping_pars_fragment:__,transmission_fragment:x_,transmission_pars_fragment:y_,uv_pars_fragment:M_,uv_pars_vertex:S_,uv_vertex:b_,worldpos_vertex:w_,background_vert:T_,background_frag:E_,backgroundCube_vert:A_,backgroundCube_frag:R_,cube_vert:C_,cube_frag:P_,depth_vert:I_,depth_frag:L_,distanceRGBA_vert:D_,distanceRGBA_frag:N_,equirect_vert:U_,equirect_frag:F_,linedashed_vert:O_,linedashed_frag:B_,meshbasic_vert:z_,meshbasic_frag:k_,meshlambert_vert:V_,meshlambert_frag:H_,meshmatcap_vert:G_,meshmatcap_frag:W_,meshnormal_vert:X_,meshnormal_frag:q_,meshphong_vert:j_,meshphong_frag:Y_,meshphysical_vert:K_,meshphysical_frag:Z_,meshtoon_vert:J_,meshtoon_frag:$_,points_vert:Q_,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Ee={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ai={basic:{uniforms:gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:gn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:gn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:gn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:gn([Ee.points,Ee.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:gn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:gn([Ee.common,Ee.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:gn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:gn([Ee.sprite,Ee.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:gn([Ee.common,Ee.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:gn([Ee.lights,Ee.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ai.physical={uniforms:gn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const ra={r:0,b:0,g:0},as=new Nn,rx=new Ge;function ox(s,e,t,n,i,r,o){const a=new ze(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const w=p(x);w===null?m(a,c):w&&w.isColor&&(m(w,1),_=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,_){const w=p(_);w&&(w.isCubeTexture||w.mapping===qa)?(h===void 0&&(h=new Se(new nt(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:vr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),as.copy(_.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(as)),h.material.toneMapped=gt.getTransfer(w.colorSpace)!==wt,(u!==w||f!==w.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Se(new Vt(2,2),new $t({name:"BackgroundMaterial",uniforms:vr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=gt.getTransfer(w.colorSpace)!==wt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(ra,Pd(s)),n.buffers.color.setClear(ra.r,ra.g,ra.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:g,dispose:S}}function ax(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(M,A,F,k,B){let H=!1;const G=u(k,F,A);r!==G&&(r=G,l(r.object)),H=d(M,k,F,B),H&&p(M,k,F,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(M,A,F,k),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,A,F){const k=F.wireframe===!0;let B=n[M.id];B===void 0&&(B={},n[M.id]=B);let H=B[A.id];H===void 0&&(H={},B[A.id]=H);let G=H[k];return G===void 0&&(G=f(c()),H[k]=G),G}function f(M){const A=[],F=[],k=[];for(let B=0;B<t;B++)A[B]=0,F[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:F,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,A,F,k){const B=r.attributes,H=A.attributes;let G=0;const K=F.getAttributes();for(const X in K)if(K[X].location>=0){const oe=B[X];let de=H[X];if(de===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),oe===void 0||oe.attribute!==de||de&&oe.data!==de.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function p(M,A,F,k){const B={},H=A.attributes;let G=0;const K=F.getAttributes();for(const X in K)if(K[X].location>=0){let oe=H[X];oe===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));const de={};de.attribute=oe,oe&&oe.data&&(de.data=oe.data),B[X]=de,G++}r.attributes=B,r.attributesNum=G,r.index=k}function v(){const M=r.newAttributes;for(let A=0,F=M.length;A<F;A++)M[A]=0}function g(M){m(M,0)}function m(M,A){const F=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;F[M]=1,k[M]===0&&(s.enableVertexAttribArray(M),k[M]=1),B[M]!==A&&(s.vertexAttribDivisor(M,A),B[M]=A)}function S(){const M=r.newAttributes,A=r.enabledAttributes;for(let F=0,k=A.length;F<k;F++)A[F]!==M[F]&&(s.disableVertexAttribArray(F),A[F]=0)}function x(M,A,F,k,B,H,G){G===!0?s.vertexAttribIPointer(M,A,F,B,H):s.vertexAttribPointer(M,A,F,k,B,H)}function _(M,A,F,k){v();const B=k.attributes,H=F.getAttributes(),G=A.defaultAttributeValues;for(const K in H){const X=H[K];if(X.location>=0){let re=B[K];if(re===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){const oe=re.normalized,de=re.itemSize,Ie=e.get(re);if(Ie===void 0)continue;const ke=Ie.buffer,ot=Ie.type,ct=Ie.bytesPerElement,ie=ot===s.INT||ot===s.UNSIGNED_INT||re.gpuType===Mh;if(re.isInterleavedBufferAttribute){const le=re.data,Re=le.stride,Fe=re.offset;if(le.isInstancedInterleavedBuffer){for(let Le=0;Le<X.locationSize;Le++)m(X.location+Le,le.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Le=0;Le<X.locationSize;Le++)g(X.location+Le);s.bindBuffer(s.ARRAY_BUFFER,ke);for(let Le=0;Le<X.locationSize;Le++)x(X.location+Le,de/X.locationSize,ot,oe,Re*ct,(Fe+de/X.locationSize*Le)*ct,ie)}else{if(re.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)m(X.location+le,re.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<X.locationSize;le++)g(X.location+le);s.bindBuffer(s.ARRAY_BUFFER,ke);for(let le=0;le<X.locationSize;le++)x(X.location+le,de/X.locationSize,ot,oe,de*ct,de/X.locationSize*le*ct,ie)}}else if(G!==void 0){const oe=G[K];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(X.location,oe);break;case 3:s.vertexAttrib3fv(X.location,oe);break;case 4:s.vertexAttrib4fv(X.location,oe);break;default:s.vertexAttrib1fv(X.location,oe)}}}}S()}function w(){C();for(const M in n){const A=n[M];for(const F in A){const k=A[F];for(const B in k)h(k[B].object),delete k[B];delete A[F]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const A=n[M.id];for(const F in A){const k=A[F];for(const B in k)h(k[B].object),delete k[B];delete A[F]}delete n[M.id]}function T(M){for(const A in n){const F=n[A];if(F[M.id]===void 0)continue;const k=F[M.id];for(const B in k)h(k[B].object),delete k[B];delete F[M.id]}}function C(){y(),o=!0,r!==i&&(r=i,l(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function cx(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Hn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==pi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ei&&!C)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:w,maxSamples:b}}function hx(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new gs,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{const S=r?0:n,x=S*4;let _=m.clippingState||null;c.value=_,_=h(p,f,x,d);for(let w=0;w!==x;++w)_[w]=t[w];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(S,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function ux(s){let e=new WeakMap;function t(o,a){return a===yl?o.mapping=pr:a===Ml&&(o.mapping=mr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===yl||a===Ml)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new nm(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const tr=4,nf=[.125,.215,.35,.446,.526,.582],xs=20,Nc=new Ka,sf=new ze;let Uc=null,Fc=0,Oc=0,Bc=!1;const vs=(1+Math.sqrt(5))/2,Js=1/vs,rf=[new I(-vs,Js,0),new I(vs,Js,0),new I(-Js,0,vs),new I(Js,0,vs),new I(0,vs,-Js),new I(0,vs,Js),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],fx=new I;class sh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=fx}=r;Uc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uc,Fc,Oc),this._renderer.xr.enabled=Bc,e.scissorTest=!1,oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pr||e.mapping===mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:fi,format:Hn,colorSpace:_n,depthBuffer:!1},i=of(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=of(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dx(r)),this._blurMaterial=px(r,e,t)}return i}_compileMaterial(e){const t=new Se(this._lodPlanes[0],e);this._renderer.compile(t,Nc)}_sceneToCubeUV(e,t,n,i,r){const c=new un(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(sf),u.toneMapping=es,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new jt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new Se(new nt,v);let m=!1;const S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,m=!0):(v.color.copy(sf),m=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const w=this._cubeSize;oa(i,_*w,x>2?w:0,w,w),u.setRenderTarget(i),m&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===pr||e.mapping===mr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=af());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;oa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Nc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rf[(i-r-1)%rf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Se(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xs-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):xs;g>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);const m=[];let S=0;for(let T=0;T<xs;++T){const C=T/v,y=Math.exp(-C*C/2);m.push(y),T===0?S+=y:T<g&&(S+=2*y)}for(let T=0;T<m.length;T++)m[T]=m[T]/S;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-n;const _=this._sizeLods[i],w=3*_*(i>x-tr?i-x+tr:0),b=4*(this._cubeSize-_);oa(t,w,b,3*_,2*_),c.setRenderTarget(t),c.render(u,Nc)}}function dx(s){const e=[],t=[],n=[];let i=s;const r=s-tr+1+nf.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-tr?c=nf[o-s+tr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,S=new Float32Array(v*p*d),x=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let b=0;b<d;b++){const T=b%3*2/3-1,C=b>2?0:-1,y=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];S.set(y,v*p*b),x.set(f,g*p*b);const M=[b,b,b,b,b,b];_.set(M,m*p*b)}const w=new vt;w.setAttribute("position",new St(S,v)),w.setAttribute("uv",new St(x,g)),w.setAttribute("faceIndex",new St(_,m)),e.push(w),i>tr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function of(s,e,t){const n=new Xn(s,e,t);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function px(s,e,t){const n=new Float32Array(xs),i=new I(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function af(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function cf(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Yh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function mx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===yl||c===Ml,h=c===pr||c===mr;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new sh(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new sh(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function gx(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function vx(s,e,t,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const S=d.array;v=d.version;for(let x=0,_=S.length;x<_;x+=3){const w=S[x+0],b=S[x+1],T=S[x+2];f.push(w,b,b,T,T,w)}}else if(p!==void 0){const S=p.array;v=p.version;for(let x=0,_=S.length/3-1;x<_;x+=3){const w=x+0,b=x+1,T=x+2;f.push(w,b,b,T,T,w)}}else return;const g=new(wd(f)?Cd:Rd)(f,1);g.version=v;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function _x(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,v){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let m=0;for(let S=0;S<p;S++)m+=d[S]*v[S];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xx(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function yx(s,e,t){const n=new WeakMap,i=new Mt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;d===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const b=new Float32Array(_*w*4*u),T=new Td(b,_,w,u);T.type=ei,T.needsUpdate=!0;const C=x*4;for(let M=0;M<u;M++){const A=g[M],F=m[M],k=S[M],B=_*w*4*M;for(let H=0;H<A.count;H++){const G=H*C;d===!0&&(i.fromBufferAttribute(A,H),b[B+G+0]=i.x,b[B+G+1]=i.y,b[B+G+2]=i.z,b[B+G+3]=0),p===!0&&(i.fromBufferAttribute(F,H),b[B+G+4]=i.x,b[B+G+5]=i.y,b[B+G+6]=i.z,b[B+G+7]=0),v===!0&&(i.fromBufferAttribute(k,H),b[B+G+8]=i.x,b[B+G+9]=i.y,b[B+G+10]=i.z,b[B+G+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new he(_,w)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Mx(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const ep=new Yt,lf=new Bd(1,1),tp=new Td,np=new k0,ip=new Ld,hf=[],uf=[],ff=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function Cr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=hf[i];if(r===void 0&&(r=new Float32Array(i),hf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Za(s,e){let t=uf[e];t===void 0&&(t=new Int32Array(e),uf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Sx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function bx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),Zt(t,e)}}function wx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),Zt(t,e)}}function Tx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),Zt(t,e)}}function Ex(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;pf.set(n),s.uniformMatrix2fv(this.addr,!1,pf),Zt(t,n)}}function Ax(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;df.set(n),s.uniformMatrix3fv(this.addr,!1,df),Zt(t,n)}}function Rx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;ff.set(n),s.uniformMatrix4fv(this.addr,!1,ff),Zt(t,n)}}function Cx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Px(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),Zt(t,e)}}function Ix(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),Zt(t,e)}}function Lx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),Zt(t,e)}}function Dx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Nx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),Zt(t,e)}}function Ux(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),Zt(t,e)}}function Fx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),Zt(t,e)}}function Ox(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(lf.compareFunction=Sd,r=lf):r=ep,t.setTexture2D(e||r,i)}function Bx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||np,i)}function zx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ip,i)}function kx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||tp,i)}function Vx(s){switch(s){case 5126:return Sx;case 35664:return bx;case 35665:return wx;case 35666:return Tx;case 35674:return Ex;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Nx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return kx}}function Hx(s,e){s.uniform1fv(this.addr,e)}function Gx(s,e){const t=Cr(e,this.size,2);s.uniform2fv(this.addr,t)}function Wx(s,e){const t=Cr(e,this.size,3);s.uniform3fv(this.addr,t)}function Xx(s,e){const t=Cr(e,this.size,4);s.uniform4fv(this.addr,t)}function qx(s,e){const t=Cr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function jx(s,e){const t=Cr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Yx(s,e){const t=Cr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Kx(s,e){s.uniform1iv(this.addr,e)}function Zx(s,e){s.uniform2iv(this.addr,e)}function Jx(s,e){s.uniform3iv(this.addr,e)}function $x(s,e){s.uniform4iv(this.addr,e)}function Qx(s,e){s.uniform1uiv(this.addr,e)}function ey(s,e){s.uniform2uiv(this.addr,e)}function ty(s,e){s.uniform3uiv(this.addr,e)}function ny(s,e){s.uniform4uiv(this.addr,e)}function iy(s,e,t){const n=this.cache,i=e.length,r=Za(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||ep,r[o])}function sy(s,e,t){const n=this.cache,i=e.length,r=Za(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||np,r[o])}function ry(s,e,t){const n=this.cache,i=e.length,r=Za(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||ip,r[o])}function oy(s,e,t){const n=this.cache,i=e.length,r=Za(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||tp,r[o])}function ay(s){switch(s){case 5126:return Hx;case 35664:return Gx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return jx;case 35676:return Yx;case 5124:case 35670:return Kx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return $x;case 5125:return Qx;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return oy}}class cy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vx(t.type)}}class ly{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ay(t.type)}}class hy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const zc=/(\w+)(\])?(\[|\.)?/g;function mf(s,e){s.seq.push(e),s.map[e.id]=e}function uy(s,e,t){const n=s.name,i=n.length;for(zc.lastIndex=0;;){const r=zc.exec(n),o=zc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){mf(t,l===void 0?new cy(a,s,e):new ly(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new hy(a),mf(t,u)),t=u}}}class wa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);uy(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function gf(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const fy=37297;let dy=0;function py(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const vf=new rt;function my(s){gt._getMatrix(vf,gt.workingColorSpace,s);const e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(s)){case Ia:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _f(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+py(s.getShaderSource(e),a)}else return r}function gy(s,e){const t=my(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vy(s,e){let t;switch(e){case rd:t="Linear";break;case od:t="Reinhard";break;case ad:t="Cineon";break;case yh:t="ACESFilmic";break;case ld:t="AgX";break;case hd:t="Neutral";break;case cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const aa=new I;function _y(){gt.getLuminanceCoefficients(aa);const s=aa.x.toFixed(4),e=aa.y.toFixed(4),t=aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function yy(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function My(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Yr(s){return s!==""}function xf(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(s){return s.replace(Sy,wy)}const by=new Map;function wy(s,e){let t=it[e];if(t===void 0){const n=by.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rh(t)}const Ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(s){return s.replace(Ty,Ey)}function Ey(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ay(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===nd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===id?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Ry(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case pr:case mr:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cy(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case mr:e="ENVMAP_MODE_REFRACTION";break}return e}function Py(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sd:e="ENVMAP_BLENDING_MULTIPLY";break;case n0:e="ENVMAP_BLENDING_MIX";break;case i0:e="ENVMAP_BLENDING_ADD";break}return e}function Iy(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ly(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Ay(t),l=Ry(t),h=Cy(t),u=Py(t),f=Iy(t),d=xy(t),p=yy(r),v=i.createProgram();let g,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Yr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Yr).join(`
`),m.length>0&&(m+=`
`)):(g=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),m=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?it.tonemapping_pars_fragment:"",t.toneMapping!==es?vy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,gy("linearToOutputTexel",t.outputColorSpace),_y(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),o=rh(o),o=xf(o,t),o=yf(o,t),a=rh(a),a=xf(a,t),a=yf(a,t),o=Mf(o),a=Mf(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=S+g+o,_=S+m+a,w=gf(i,i.VERTEX_SHADER,x),b=gf(i,i.FRAGMENT_SHADER,_);i.attachShader(v,w),i.attachShader(v,b),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(A){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(v)||"",k=i.getShaderInfoLog(w)||"",B=i.getShaderInfoLog(b)||"",H=F.trim(),G=k.trim(),K=B.trim();let X=!0,re=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,w,b);else{const oe=_f(i,w,"vertex"),de=_f(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+oe+`
`+de)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||K==="")&&(re=!1);re&&(A.diagnostics={runnable:X,programLog:H,vertexShader:{log:G,prefix:g},fragmentShader:{log:K,prefix:m}})}i.deleteShader(w),i.deleteShader(b),C=new wa(i,v),y=My(i,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,fy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=b,this}let Dy=0;class Ny{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Uy(e),t.set(e,n)),n}}class Uy{constructor(e){this.id=Dy++,this.code=e,this.usedTimes=0}}function Fy(s,e,t,n,i,r,o){const a=new Ed,c=new Ny,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,A,F,k){const B=F.fog,H=k.geometry,G=y.isMeshStandardMaterial?F.environment:null,K=(y.isMeshStandardMaterial?t:e).get(y.envMap||G),X=K&&K.mapping===qa?K.image.height:null,re=p[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const oe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,de=oe!==void 0?oe.length:0;let Ie=0;H.morphAttributes.position!==void 0&&(Ie=1),H.morphAttributes.normal!==void 0&&(Ie=2),H.morphAttributes.color!==void 0&&(Ie=3);let ke,ot,ct,ie;if(re){const xe=ai[re];ke=xe.vertexShader,ot=xe.fragmentShader}else ke=y.vertexShader,ot=y.fragmentShader,c.update(y),ct=c.getVertexShaderID(y),ie=c.getFragmentShaderID(y);const le=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Fe=k.isInstancedMesh===!0,Le=k.isBatchedMesh===!0,We=!!y.map,_t=!!y.matcap,N=!!K,ce=!!y.aoMap,se=!!y.lightMap,ee=!!y.bumpMap,ne=!!y.normalMap,ve=!!y.displacementMap,ue=!!y.emissiveMap,pe=!!y.metalnessMap,Ke=!!y.roughnessMap,Qe=y.anisotropy>0,L=y.clearcoat>0,E=y.dispersion>0,Y=y.iridescence>0,Z=y.sheen>0,fe=y.transmission>0,$=Qe&&!!y.anisotropyMap,we=L&&!!y.clearcoatMap,ye=L&&!!y.clearcoatNormalMap,Ne=L&&!!y.clearcoatRoughnessMap,Ue=Y&&!!y.iridescenceMap,me=Y&&!!y.iridescenceThicknessMap,Ae=Z&&!!y.sheenColorMap,Xe=Z&&!!y.sheenRoughnessMap,Oe=!!y.specularMap,Te=!!y.specularColorMap,et=!!y.specularIntensityMap,V=fe&&!!y.transmissionMap,ge=fe&&!!y.thicknessMap,Me=!!y.gradientMap,D=!!y.alphaMap,O=y.alphaTest>0,U=!!y.alphaHash,z=!!y.extensions;let W=es;y.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(W=s.toneMapping);const te={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:ke,fragmentShader:ot,defines:y.defines,customVertexShaderID:ct,customFragmentShaderID:ie,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Le,batchingColor:Le&&k._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&k.instanceColor!==null,instancingMorph:Fe&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:_n,alphaToCoverage:!!y.alphaToCoverage,map:We,matcap:_t,envMap:N,envMapMode:N&&K.mapping,envMapCubeUVHeight:X,aoMap:ce,lightMap:se,bumpMap:ee,normalMap:ne,displacementMap:f&&ve,emissiveMap:ue,normalMapObjectSpace:ne&&y.normalMapType===l0,normalMapTangentSpace:ne&&y.normalMapType===Md,metalnessMap:pe,roughnessMap:Ke,anisotropy:Qe,anisotropyMap:$,clearcoat:L,clearcoatMap:we,clearcoatNormalMap:ye,clearcoatRoughnessMap:Ne,dispersion:E,iridescence:Y,iridescenceMap:Ue,iridescenceThicknessMap:me,sheen:Z,sheenColorMap:Ae,sheenRoughnessMap:Xe,specularMap:Oe,specularColorMap:Te,specularIntensityMap:et,transmission:fe,transmissionMap:V,thicknessMap:ge,gradientMap:Me,opaque:y.transparent===!1&&y.blending===bs&&y.alphaToCoverage===!1,alphaMap:D,alphaTest:O,alphaHash:U,combine:y.combine,mapUv:We&&v(y.map.channel),aoMapUv:ce&&v(y.aoMap.channel),lightMapUv:se&&v(y.lightMap.channel),bumpMapUv:ee&&v(y.bumpMap.channel),normalMapUv:ne&&v(y.normalMap.channel),displacementMapUv:ve&&v(y.displacementMap.channel),emissiveMapUv:ue&&v(y.emissiveMap.channel),metalnessMapUv:pe&&v(y.metalnessMap.channel),roughnessMapUv:Ke&&v(y.roughnessMap.channel),anisotropyMapUv:$&&v(y.anisotropyMap.channel),clearcoatMapUv:we&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ye&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&v(y.sheenRoughnessMap.channel),specularMapUv:Oe&&v(y.specularMap.channel),specularColorMapUv:Te&&v(y.specularColorMap.channel),specularIntensityMapUv:et&&v(y.specularIntensityMap.channel),transmissionMapUv:V&&v(y.transmissionMap.channel),thicknessMapUv:ge&&v(y.thicknessMap.channel),alphaMapUv:D&&v(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ne||Qe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(We||D),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:k.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:W,decodeVideoTexture:We&&y.map.isVideoTexture===!0&&gt.getTransfer(y.map.colorSpace)===wt,decodeVideoTextureEmissive:ue&&y.emissiveMap.isVideoTexture===!0&&gt.getTransfer(y.emissiveMap.colorSpace)===wt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Wt,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:z&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z&&y.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function m(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const A in y.defines)M.push(A),M.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(S(M,y),x(M,y),M.push(s.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function S(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const M=p[y.type];let A;if(M){const F=ai[M];A=mo.clone(F.uniforms)}else A=y.uniforms;return A}function w(y,M){let A;for(let F=0,k=h.length;F<k;F++){const B=h[F];if(B.cacheKey===M){A=B,++A.usedTimes;break}}return A===void 0&&(A=new Ly(s,M,y,r),h.push(A)),A}function b(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function T(y){c.remove(y)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:C}}function Oy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function By(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function bf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function wf(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,p,v,g){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},s[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),e++,m}function a(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function c(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||By),n.length>1&&n.sort(f||bf),i.length>1&&i.sort(f||bf)}function h(){for(let u=e,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function zy(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new wf,s.set(n,[o])):i>=r.length?(o=new wf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function ky(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ze};break;case"SpotLight":t={position:new I,direction:new I,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Vy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Hy=0;function Gy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Wy(s){const e=new ky,t=Vy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,r=new Ge,o=new Ge;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,S=0,x=0,_=0,w=0,b=0,T=0;l.sort(Gy);for(let y=0,M=l.length;y<M;y++){const A=l[y],F=A.color,k=A.intensity,B=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=F.r*k,u+=F.g*k,f+=F.b*k;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],k);T++}else if(A.isDirectionalLight){const G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const K=A.shadow,X=t.get(A);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=A.shadow.matrix,S++}n.directional[d]=G,d++}else if(A.isSpotLight){const G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(F).multiplyScalar(k),G.distance=B,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[v]=G;const K=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,K.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[v]=K.matrix,A.castShadow){const X=t.get(A);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=H,_++}v++}else if(A.isRectAreaLight){const G=e.get(A);G.color.copy(F).multiplyScalar(k),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=G,g++}else if(A.isPointLight){const G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){const K=A.shadow,X=t.get(A);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,X.shadowCameraNear=K.camera.near,X.shadowCameraFar=K.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=A.shadow.matrix,x++}n.point[p]=G,p++}else if(A.isHemisphereLight){const G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(k),G.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[m]=G,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==S||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==w||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=S,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=w,C.numLightProbes=T,n.version=Hy++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){const x=l[m];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Tf(s){const e=new Wy(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Xy(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Tf(s),e.set(i,[a])):r>=o.length?(a=new Tf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Yy(s,e,t){let n=new Uh;const i=new he,r=new he,o=new Mt,a=new qm({depthPacking:c0}),c=new jm,l={},h=t.maxTextureSize,u={[di]:an,[an]:di,[Wt]:Wt},f=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:qy,fragmentShader:jy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new vt;p.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Se(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let m=this.type;this.render=function(b,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const y=s.getRenderTarget(),M=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ni),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const k=m!==Ai&&this.type===Ai,B=m===Ai&&this.type!==Ai;for(let H=0,G=b.length;H<G;H++){const K=b[H],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const re=X.getFrameExtents();if(i.multiply(re),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/re.x),i.x=r.x*re.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/re.y),i.y=r.y*re.y,X.mapSize.y=r.y)),X.map===null||k===!0||B===!0){const de=this.type!==Ai?{minFilter:vn,magFilter:vn}:{};X.map!==null&&X.map.dispose(),X.map=new Xn(i.x,i.y,de),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const oe=X.getViewportCount();for(let de=0;de<oe;de++){const Ie=X.getViewport(de);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),F.viewport(o),X.updateMatrices(K,de),n=X.getFrustum(),_(T,C,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===Ai&&S(X,C),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(y,M,A)};function S(b,T){const C=e.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xn(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,C,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,C,d,v,null)}function x(b,T,C,y){let M=null;const A=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)M=A;else if(M=C.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const F=M.uuid,k=T.uuid;let B=l[F];B===void 0&&(B={},l[F]=B);let H=B[k];H===void 0&&(H=M.clone(),B[k]=H,T.addEventListener("dispose",w)),M=H}if(M.visible=T.visible,M.wireframe=T.wireframe,y===Ai?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=s.properties.get(M);F.light=C}return M}function _(b,T,C,y,M){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Ai)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const k=e.update(b),B=b.material;if(Array.isArray(B)){const H=k.groups;for(let G=0,K=H.length;G<K;G++){const X=H[G],re=B[X.materialIndex];if(re&&re.visible){const oe=x(b,re,y,M);b.onBeforeShadow(s,b,T,C,k,oe,X),s.renderBufferDirect(C,null,k,oe,b,X),b.onAfterShadow(s,b,T,C,k,oe,X)}}}else if(B.visible){const H=x(b,B,y,M);b.onBeforeShadow(s,b,T,C,k,H,null),s.renderBufferDirect(C,null,k,H,b,null),b.onAfterShadow(s,b,T,C,k,H,null)}}const F=b.children;for(let k=0,B=F.length;k<B;k++)_(F[k],T,C,y,M)}function w(b){b.target.removeEventListener("dispose",w);for(const C in l){const y=l[C],M=b.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const Ky={[dl]:pl,[ml]:_l,[gl]:xl,[dr]:vl,[pl]:dl,[_l]:ml,[xl]:gl,[vl]:dr};function Zy(s,e){function t(){let V=!1;const ge=new Mt;let Me=null;const D=new Mt(0,0,0,0);return{setMask:function(O){Me!==O&&!V&&(s.colorMask(O,O,O,O),Me=O)},setLocked:function(O){V=O},setClear:function(O,U,z,W,te){te===!0&&(O*=W,U*=W,z*=W),ge.set(O,U,z,W),D.equals(ge)===!1&&(s.clearColor(O,U,z,W),D.copy(ge))},reset:function(){V=!1,Me=null,D.set(-1,0,0,0)}}}function n(){let V=!1,ge=!1,Me=null,D=null,O=null;return{setReversed:function(U){if(ge!==U){const z=e.get("EXT_clip_control");U?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),ge=U;const W=O;O=null,this.setClear(W)}},getReversed:function(){return ge},setTest:function(U){U?le(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(U){Me!==U&&!V&&(s.depthMask(U),Me=U)},setFunc:function(U){if(ge&&(U=Ky[U]),D!==U){switch(U){case dl:s.depthFunc(s.NEVER);break;case pl:s.depthFunc(s.ALWAYS);break;case ml:s.depthFunc(s.LESS);break;case dr:s.depthFunc(s.LEQUAL);break;case gl:s.depthFunc(s.EQUAL);break;case vl:s.depthFunc(s.GEQUAL);break;case _l:s.depthFunc(s.GREATER);break;case xl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}D=U}},setLocked:function(U){V=U},setClear:function(U){O!==U&&(ge&&(U=1-U),s.clearDepth(U),O=U)},reset:function(){V=!1,Me=null,D=null,O=null,ge=!1}}}function i(){let V=!1,ge=null,Me=null,D=null,O=null,U=null,z=null,W=null,te=null;return{setTest:function(xe){V||(xe?le(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(xe){ge!==xe&&!V&&(s.stencilMask(xe),ge=xe)},setFunc:function(xe,Ve,yt){(Me!==xe||D!==Ve||O!==yt)&&(s.stencilFunc(xe,Ve,yt),Me=xe,D=Ve,O=yt)},setOp:function(xe,Ve,yt){(U!==xe||z!==Ve||W!==yt)&&(s.stencilOp(xe,Ve,yt),U=xe,z=Ve,W=yt)},setLocked:function(xe){V=xe},setClear:function(xe){te!==xe&&(s.clearStencil(xe),te=xe)},reset:function(){V=!1,ge=null,Me=null,D=null,O=null,U=null,z=null,W=null,te=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,S=null,x=null,_=null,w=null,b=null,T=new ze(0,0,0),C=0,y=!1,M=null,A=null,F=null,k=null,B=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=K>=2);let re=null,oe={};const de=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),ke=new Mt().fromArray(de),ot=new Mt().fromArray(Ie);function ct(V,ge,Me,D){const O=new Uint8Array(4),U=s.createTexture();s.bindTexture(V,U),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let z=0;z<Me;z++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,D,0,s.RGBA,s.UNSIGNED_BYTE,O):s.texImage2D(ge+z,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,O);return U}const ie={};ie[s.TEXTURE_2D]=ct(s.TEXTURE_2D,s.TEXTURE_2D,1),ie[s.TEXTURE_CUBE_MAP]=ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[s.TEXTURE_2D_ARRAY]=ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ie[s.TEXTURE_3D]=ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(s.DEPTH_TEST),o.setFunc(dr),ee(!1),ne(iu),le(s.CULL_FACE),ce(Ni);function le(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function Re(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function Fe(V,ge){return u[V]!==ge?(s.bindFramebuffer(V,ge),u[V]=ge,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ge),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function Le(V,ge){let Me=d,D=!1;if(V){Me=f.get(ge),Me===void 0&&(Me=[],f.set(ge,Me));const O=V.textures;if(Me.length!==O.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let U=0,z=O.length;U<z;U++)Me[U]=s.COLOR_ATTACHMENT0+U;Me.length=O.length,D=!0}}else Me[0]!==s.BACK&&(Me[0]=s.BACK,D=!0);D&&s.drawBuffers(Me)}function We(V){return p!==V?(s.useProgram(V),p=V,!0):!1}const _t={[_s]:s.FUNC_ADD,[zp]:s.FUNC_SUBTRACT,[kp]:s.FUNC_REVERSE_SUBTRACT};_t[Vp]=s.MIN,_t[Hp]=s.MAX;const N={[Gp]:s.ZERO,[Wp]:s.ONE,[Xp]:s.SRC_COLOR,[ul]:s.SRC_ALPHA,[Jp]:s.SRC_ALPHA_SATURATE,[Kp]:s.DST_COLOR,[jp]:s.DST_ALPHA,[qp]:s.ONE_MINUS_SRC_COLOR,[fl]:s.ONE_MINUS_SRC_ALPHA,[Zp]:s.ONE_MINUS_DST_COLOR,[Yp]:s.ONE_MINUS_DST_ALPHA,[$p]:s.CONSTANT_COLOR,[Qp]:s.ONE_MINUS_CONSTANT_COLOR,[e0]:s.CONSTANT_ALPHA,[t0]:s.ONE_MINUS_CONSTANT_ALPHA};function ce(V,ge,Me,D,O,U,z,W,te,xe){if(V===Ni){v===!0&&(Re(s.BLEND),v=!1);return}if(v===!1&&(le(s.BLEND),v=!0),V!==Bp){if(V!==g||xe!==y){if((m!==_s||_!==_s)&&(s.blendEquation(s.FUNC_ADD),m=_s,_=_s),xe)switch(V){case bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gn:s.blendFunc(s.ONE,s.ONE);break;case su:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ru:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case su:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,x=null,w=null,b=null,T.set(0,0,0),C=0,g=V,y=xe}return}O=O||ge,U=U||Me,z=z||D,(ge!==m||O!==_)&&(s.blendEquationSeparate(_t[ge],_t[O]),m=ge,_=O),(Me!==S||D!==x||U!==w||z!==b)&&(s.blendFuncSeparate(N[Me],N[D],N[U],N[z]),S=Me,x=D,w=U,b=z),(W.equals(T)===!1||te!==C)&&(s.blendColor(W.r,W.g,W.b,te),T.copy(W),C=te),g=V,y=!1}function se(V,ge){V.side===Wt?Re(s.CULL_FACE):le(s.CULL_FACE);let Me=V.side===an;ge&&(Me=!Me),ee(Me),V.blending===bs&&V.transparent===!1?ce(Ni):ce(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const D=V.stencilWrite;a.setTest(D),D&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ue(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function ee(V){M!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),M=V)}function ne(V){V!==Fp?(le(s.CULL_FACE),V!==A&&(V===iu?s.cullFace(s.BACK):V===Op?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),A=V}function ve(V){V!==F&&(G&&s.lineWidth(V),F=V)}function ue(V,ge,Me){V?(le(s.POLYGON_OFFSET_FILL),(k!==ge||B!==Me)&&(s.polygonOffset(ge,Me),k=ge,B=Me)):Re(s.POLYGON_OFFSET_FILL)}function pe(V){V?le(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function Ke(V){V===void 0&&(V=s.TEXTURE0+H-1),re!==V&&(s.activeTexture(V),re=V)}function Qe(V,ge,Me){Me===void 0&&(re===null?Me=s.TEXTURE0+H-1:Me=re);let D=oe[Me];D===void 0&&(D={type:void 0,texture:void 0},oe[Me]=D),(D.type!==V||D.texture!==ge)&&(re!==Me&&(s.activeTexture(Me),re=Me),s.bindTexture(V,ge||ie[V]),D.type=V,D.texture=ge)}function L(){const V=oe[re];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{s.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{s.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{s.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{s.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{s.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{s.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{s.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{s.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(V){ke.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),ke.copy(V))}function Xe(V){ot.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),ot.copy(V))}function Oe(V,ge){let Me=l.get(ge);Me===void 0&&(Me=new WeakMap,l.set(ge,Me));let D=Me.get(V);D===void 0&&(D=s.getUniformBlockIndex(ge,V.name),Me.set(V,D))}function Te(V,ge){const D=l.get(ge).get(V);c.get(ge)!==D&&(s.uniformBlockBinding(ge,D,V.__bindingPointIndex),c.set(ge,D))}function et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},re=null,oe={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,S=null,x=null,_=null,w=null,b=null,T=new ze(0,0,0),C=0,y=!1,M=null,A=null,F=null,k=null,B=null,ke.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Re,bindFramebuffer:Fe,drawBuffers:Le,useProgram:We,setBlending:ce,setMaterial:se,setFlipSided:ee,setCullFace:ne,setLineWidth:ve,setPolygonOffset:ue,setScissorTest:pe,activeTexture:Ke,bindTexture:Qe,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:Y,texImage2D:Ue,texImage3D:me,updateUBOMapping:Oe,uniformBlockBinding:Te,texStorage2D:ye,texStorage3D:Ne,texSubImage2D:Z,texSubImage3D:fe,compressedTexSubImage2D:$,compressedTexSubImage3D:we,scissor:Ae,viewport:Xe,reset:et}}function Jy(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,E){return d?new OffscreenCanvas(L,E):fo("canvas")}function v(L,E,Y){let Z=1;const fe=Qe(L);if((fe.width>Y||fe.height>Y)&&(Z=Y/Math.max(fe.width,fe.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const $=Math.floor(Z*fe.width),we=Math.floor(Z*fe.height);u===void 0&&(u=p($,we));const ye=E?p($,we):u;return ye.width=$,ye.height=we,ye.getContext("2d").drawImage(L,0,0,$,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+$+"x"+we+")."),ye}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(L,E,Y,Z,fe=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=E;if(E===s.RED&&(Y===s.FLOAT&&($=s.R32F),Y===s.HALF_FLOAT&&($=s.R16F),Y===s.UNSIGNED_BYTE&&($=s.R8)),E===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.R8UI),Y===s.UNSIGNED_SHORT&&($=s.R16UI),Y===s.UNSIGNED_INT&&($=s.R32UI),Y===s.BYTE&&($=s.R8I),Y===s.SHORT&&($=s.R16I),Y===s.INT&&($=s.R32I)),E===s.RG&&(Y===s.FLOAT&&($=s.RG32F),Y===s.HALF_FLOAT&&($=s.RG16F),Y===s.UNSIGNED_BYTE&&($=s.RG8)),E===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RG8UI),Y===s.UNSIGNED_SHORT&&($=s.RG16UI),Y===s.UNSIGNED_INT&&($=s.RG32UI),Y===s.BYTE&&($=s.RG8I),Y===s.SHORT&&($=s.RG16I),Y===s.INT&&($=s.RG32I)),E===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RGB8UI),Y===s.UNSIGNED_SHORT&&($=s.RGB16UI),Y===s.UNSIGNED_INT&&($=s.RGB32UI),Y===s.BYTE&&($=s.RGB8I),Y===s.SHORT&&($=s.RGB16I),Y===s.INT&&($=s.RGB32I)),E===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&($=s.RGBA16UI),Y===s.UNSIGNED_INT&&($=s.RGBA32UI),Y===s.BYTE&&($=s.RGBA8I),Y===s.SHORT&&($=s.RGBA16I),Y===s.INT&&($=s.RGBA32I)),E===s.RGB&&(Y===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),E===s.RGBA){const we=fe?Ia:gt.getTransfer(Z);Y===s.FLOAT&&($=s.RGBA32F),Y===s.HALF_FLOAT&&($=s.RGBA16F),Y===s.UNSIGNED_BYTE&&($=we===wt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(L,E){let Y;return L?E===null||E===Rs||E===ao?Y=s.DEPTH24_STENCIL8:E===ei?Y=s.DEPTH32F_STENCIL8:E===oo&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Rs||E===ao?Y=s.DEPTH_COMPONENT24:E===ei?Y=s.DEPTH_COMPONENT32F:E===oo&&(Y=s.DEPTH_COMPONENT16),Y}function w(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==vn&&L.minFilter!==Ln?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function b(L){const E=L.target;E.removeEventListener("dispose",b),C(E),E.isVideoTexture&&h.delete(E)}function T(L){const E=L.target;E.removeEventListener("dispose",T),M(E)}function C(L){const E=n.get(L);if(E.__webglInit===void 0)return;const Y=L.source,Z=f.get(Y);if(Z){const fe=Z[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&y(L),Object.keys(Z).length===0&&f.delete(Y)}n.remove(L)}function y(L){const E=n.get(L);s.deleteTexture(E.__webglTexture);const Y=L.source,Z=f.get(Y);delete Z[E.__cacheKey],o.memory.textures--}function M(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let fe=0;fe<E.__webglFramebuffer[Z].length;fe++)s.deleteFramebuffer(E.__webglFramebuffer[Z][fe]);else s.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)s.deleteFramebuffer(E.__webglFramebuffer[Z]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Y=L.textures;for(let Z=0,fe=Y.length;Z<fe;Z++){const $=n.get(Y[Z]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(Y[Z])}n.remove(L)}let A=0;function F(){A=0}function k(){const L=A;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),A+=1,L}function B(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function H(L,E){const Y=n.get(L);if(L.isVideoTexture&&pe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(Y,L,E);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+E)}function G(L,E){const Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){ie(Y,L,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+E)}function K(L,E){const Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){ie(Y,L,E);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+E)}function X(L,E){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){le(Y,L,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+E)}const re={[As]:s.REPEAT,[Qi]:s.CLAMP_TO_EDGE,[Pa]:s.MIRRORED_REPEAT},oe={[vn]:s.NEAREST,[fd]:s.NEAREST_MIPMAP_NEAREST,[qr]:s.NEAREST_MIPMAP_LINEAR,[Ln]:s.LINEAR,[_a]:s.LINEAR_MIPMAP_NEAREST,[li]:s.LINEAR_MIPMAP_LINEAR},de={[h0]:s.NEVER,[g0]:s.ALWAYS,[u0]:s.LESS,[Sd]:s.LEQUAL,[f0]:s.EQUAL,[m0]:s.GEQUAL,[d0]:s.GREATER,[p0]:s.NOTEQUAL};function Ie(L,E){if(E.type===ei&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ln||E.magFilter===_a||E.magFilter===qr||E.magFilter===li||E.minFilter===Ln||E.minFilter===_a||E.minFilter===qr||E.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,re[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,re[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,re[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,oe[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,oe[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,de[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===vn||E.minFilter!==qr&&E.minFilter!==li||E.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ke(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",b));const Z=E.source;let fe=f.get(Z);fe===void 0&&(fe={},f.set(Z,fe));const $=B(E);if($!==L.__cacheKey){fe[$]===void 0&&(fe[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),fe[$].usedTimes++;const we=fe[L.__cacheKey];we!==void 0&&(fe[L.__cacheKey].usedTimes--,we.usedTimes===0&&y(E)),L.__cacheKey=$,L.__webglTexture=fe[$].texture}return Y}function ot(L,E,Y){return Math.floor(Math.floor(L/Y)/E)}function ct(L,E,Y,Z){const $=L.updateRanges;if($.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,Y,Z,E.data);else{$.sort((me,Ae)=>me.start-Ae.start);let we=0;for(let me=1;me<$.length;me++){const Ae=$[we],Xe=$[me],Oe=Ae.start+Ae.count,Te=ot(Xe.start,E.width,4),et=ot(Ae.start,E.width,4);Xe.start<=Oe+1&&Te===et&&ot(Xe.start+Xe.count-1,E.width,4)===Te?Ae.count=Math.max(Ae.count,Xe.start+Xe.count-Ae.start):(++we,$[we]=Xe)}$.length=we+1;const ye=s.getParameter(s.UNPACK_ROW_LENGTH),Ne=s.getParameter(s.UNPACK_SKIP_PIXELS),Ue=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let me=0,Ae=$.length;me<Ae;me++){const Xe=$[me],Oe=Math.floor(Xe.start/4),Te=Math.ceil(Xe.count/4),et=Oe%E.width,V=Math.floor(Oe/E.width),ge=Te,Me=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,et),s.pixelStorei(s.UNPACK_SKIP_ROWS,V),t.texSubImage2D(s.TEXTURE_2D,0,et,V,ge,Me,Y,Z,E.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ye),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function ie(L,E,Y){let Z=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=s.TEXTURE_3D);const fe=ke(L,E),$=E.source;t.bindTexture(Z,L.__webglTexture,s.TEXTURE0+Y);const we=n.get($);if($.version!==we.__version||fe===!0){t.activeTexture(s.TEXTURE0+Y);const ye=gt.getPrimaries(gt.workingColorSpace),Ne=E.colorSpace===$i?null:gt.getPrimaries(E.colorSpace),Ue=E.colorSpace===$i||ye===Ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let me=v(E.image,!1,i.maxTextureSize);me=Ke(E,me);const Ae=r.convert(E.format,E.colorSpace),Xe=r.convert(E.type);let Oe=x(E.internalFormat,Ae,Xe,E.colorSpace,E.isVideoTexture);Ie(Z,E);let Te;const et=E.mipmaps,V=E.isVideoTexture!==!0,ge=we.__version===void 0||fe===!0,Me=$.dataReady,D=w(E,me);if(E.isDepthTexture)Oe=_(E.format===lo,E.type),ge&&(V?t.texStorage2D(s.TEXTURE_2D,1,Oe,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,Oe,me.width,me.height,0,Ae,Xe,null));else if(E.isDataTexture)if(et.length>0){V&&ge&&t.texStorage2D(s.TEXTURE_2D,D,Oe,et[0].width,et[0].height);for(let O=0,U=et.length;O<U;O++)Te=et[O],V?Me&&t.texSubImage2D(s.TEXTURE_2D,O,0,0,Te.width,Te.height,Ae,Xe,Te.data):t.texImage2D(s.TEXTURE_2D,O,Oe,Te.width,Te.height,0,Ae,Xe,Te.data);E.generateMipmaps=!1}else V?(ge&&t.texStorage2D(s.TEXTURE_2D,D,Oe,me.width,me.height),Me&&ct(E,me,Ae,Xe)):t.texImage2D(s.TEXTURE_2D,0,Oe,me.width,me.height,0,Ae,Xe,me.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){V&&ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,D,Oe,et[0].width,et[0].height,me.depth);for(let O=0,U=et.length;O<U;O++)if(Te=et[O],E.format!==Hn)if(Ae!==null)if(V){if(Me)if(E.layerUpdates.size>0){const z=tf(Te.width,Te.height,E.format,E.type);for(const W of E.layerUpdates){const te=Te.data.subarray(W*z/Te.data.BYTES_PER_ELEMENT,(W+1)*z/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,W,Te.width,Te.height,1,Ae,te)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,Te.width,Te.height,me.depth,Ae,Te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,O,Oe,Te.width,Te.height,me.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,Te.width,Te.height,me.depth,Ae,Xe,Te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,O,Oe,Te.width,Te.height,me.depth,0,Ae,Xe,Te.data)}else{V&&ge&&t.texStorage2D(s.TEXTURE_2D,D,Oe,et[0].width,et[0].height);for(let O=0,U=et.length;O<U;O++)Te=et[O],E.format!==Hn?Ae!==null?V?Me&&t.compressedTexSubImage2D(s.TEXTURE_2D,O,0,0,Te.width,Te.height,Ae,Te.data):t.compressedTexImage2D(s.TEXTURE_2D,O,Oe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Me&&t.texSubImage2D(s.TEXTURE_2D,O,0,0,Te.width,Te.height,Ae,Xe,Te.data):t.texImage2D(s.TEXTURE_2D,O,Oe,Te.width,Te.height,0,Ae,Xe,Te.data)}else if(E.isDataArrayTexture)if(V){if(ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,D,Oe,me.width,me.height,me.depth),Me)if(E.layerUpdates.size>0){const O=tf(me.width,me.height,E.format,E.type);for(const U of E.layerUpdates){const z=me.data.subarray(U*O/me.data.BYTES_PER_ELEMENT,(U+1)*O/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,U,me.width,me.height,1,Ae,Xe,z)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ae,Xe,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,me.width,me.height,me.depth,0,Ae,Xe,me.data);else if(E.isData3DTexture)V?(ge&&t.texStorage3D(s.TEXTURE_3D,D,Oe,me.width,me.height,me.depth),Me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ae,Xe,me.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,me.width,me.height,me.depth,0,Ae,Xe,me.data);else if(E.isFramebufferTexture){if(ge)if(V)t.texStorage2D(s.TEXTURE_2D,D,Oe,me.width,me.height);else{let O=me.width,U=me.height;for(let z=0;z<D;z++)t.texImage2D(s.TEXTURE_2D,z,Oe,O,U,0,Ae,Xe,null),O>>=1,U>>=1}}else if(et.length>0){if(V&&ge){const O=Qe(et[0]);t.texStorage2D(s.TEXTURE_2D,D,Oe,O.width,O.height)}for(let O=0,U=et.length;O<U;O++)Te=et[O],V?Me&&t.texSubImage2D(s.TEXTURE_2D,O,0,0,Ae,Xe,Te):t.texImage2D(s.TEXTURE_2D,O,Oe,Ae,Xe,Te);E.generateMipmaps=!1}else if(V){if(ge){const O=Qe(me);t.texStorage2D(s.TEXTURE_2D,D,Oe,O.width,O.height)}Me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,Xe,me)}else t.texImage2D(s.TEXTURE_2D,0,Oe,Ae,Xe,me);g(E)&&m(Z),we.__version=$.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function le(L,E,Y){if(E.image.length!==6)return;const Z=ke(L,E),fe=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Y);const $=n.get(fe);if(fe.version!==$.__version||Z===!0){t.activeTexture(s.TEXTURE0+Y);const we=gt.getPrimaries(gt.workingColorSpace),ye=E.colorSpace===$i?null:gt.getPrimaries(E.colorSpace),Ne=E.colorSpace===$i||we===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Ue=E.isCompressedTexture||E.image[0].isCompressedTexture,me=E.image[0]&&E.image[0].isDataTexture,Ae=[];for(let U=0;U<6;U++)!Ue&&!me?Ae[U]=v(E.image[U],!0,i.maxCubemapSize):Ae[U]=me?E.image[U].image:E.image[U],Ae[U]=Ke(E,Ae[U]);const Xe=Ae[0],Oe=r.convert(E.format,E.colorSpace),Te=r.convert(E.type),et=x(E.internalFormat,Oe,Te,E.colorSpace),V=E.isVideoTexture!==!0,ge=$.__version===void 0||Z===!0,Me=fe.dataReady;let D=w(E,Xe);Ie(s.TEXTURE_CUBE_MAP,E);let O;if(Ue){V&&ge&&t.texStorage2D(s.TEXTURE_CUBE_MAP,D,et,Xe.width,Xe.height);for(let U=0;U<6;U++){O=Ae[U].mipmaps;for(let z=0;z<O.length;z++){const W=O[z];E.format!==Hn?Oe!==null?V?Me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,z,0,0,W.width,W.height,Oe,W.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,z,et,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,z,0,0,W.width,W.height,Oe,Te,W.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,z,et,W.width,W.height,0,Oe,Te,W.data)}}}else{if(O=E.mipmaps,V&&ge){O.length>0&&D++;const U=Qe(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,D,et,U.width,U.height)}for(let U=0;U<6;U++)if(me){V?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Ae[U].width,Ae[U].height,Oe,Te,Ae[U].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,et,Ae[U].width,Ae[U].height,0,Oe,Te,Ae[U].data);for(let z=0;z<O.length;z++){const te=O[z].image[U].image;V?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,z+1,0,0,te.width,te.height,Oe,Te,te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,z+1,et,te.width,te.height,0,Oe,Te,te.data)}}else{V?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Oe,Te,Ae[U]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,et,Oe,Te,Ae[U]);for(let z=0;z<O.length;z++){const W=O[z];V?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,z+1,0,0,Oe,Te,W.image[U]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,z+1,et,Oe,Te,W.image[U])}}}g(E)&&m(s.TEXTURE_CUBE_MAP),$.__version=fe.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Re(L,E,Y,Z,fe,$){const we=r.convert(Y.format,Y.colorSpace),ye=r.convert(Y.type),Ne=x(Y.internalFormat,we,ye,Y.colorSpace),Ue=n.get(E),me=n.get(Y);if(me.__renderTarget=E,!Ue.__hasExternalTextures){const Ae=Math.max(1,E.width>>$),Xe=Math.max(1,E.height>>$);fe===s.TEXTURE_3D||fe===s.TEXTURE_2D_ARRAY?t.texImage3D(fe,$,Ne,Ae,Xe,E.depth,0,we,ye,null):t.texImage2D(fe,$,Ne,Ae,Xe,0,we,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),ue(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,fe,me.__webglTexture,0,ve(E)):(fe===s.TEXTURE_2D||fe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,fe,me.__webglTexture,$),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(L,E,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){const Z=E.depthTexture,fe=Z&&Z.isDepthTexture?Z.type:null,$=_(E.stencilBuffer,fe),we=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=ve(E);ue(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,$,E.width,E.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,$,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,$,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,L)}else{const Z=E.textures;for(let fe=0;fe<Z.length;fe++){const $=Z[fe],we=r.convert($.format,$.colorSpace),ye=r.convert($.type),Ne=x($.internalFormat,we,ye,$.colorSpace),Ue=ve(E);Y&&ue(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,Ne,E.width,E.height):ue(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue,Ne,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ne,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);const fe=Z.__webglTexture,$=ve(E);if(E.depthTexture.format===co)ue(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,fe,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,fe,0);else if(E.depthTexture.format===lo)ue(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,fe,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function We(L){const E=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const fe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",fe)};Z.addEventListener("dispose",fe),E.__depthDisposeCallback=fe}E.__boundDepthTexture=Z}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const Z=L.texture.mipmaps;Z&&Z.length>0?Le(E.__webglFramebuffer[0],L):Le(E.__webglFramebuffer,L)}else if(Y){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=s.createRenderbuffer(),Fe(E.__webglDepthbuffer[Z],L,!1);else{const fe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,$)}}else{const Z=L.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Fe(E.__webglDepthbuffer,L,!1);else{const fe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,$)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(L,E,Y){const Z=n.get(L);E!==void 0&&Re(Z.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&We(L)}function N(L){const E=L.texture,Y=n.get(L),Z=n.get(E);L.addEventListener("dispose",T);const fe=L.textures,$=L.isWebGLCubeRenderTarget===!0,we=fe.length>1;if(we||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=E.version,o.memory.textures++),$){Y.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[ye]=[];for(let Ne=0;Ne<E.mipmaps.length;Ne++)Y.__webglFramebuffer[ye][Ne]=s.createFramebuffer()}else Y.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ye=0;ye<E.mipmaps.length;ye++)Y.__webglFramebuffer[ye]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(we)for(let ye=0,Ne=fe.length;ye<Ne;ye++){const Ue=n.get(fe[ye]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&ue(L)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ye=0;ye<fe.length;ye++){const Ne=fe[ye];Y.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[ye]);const Ue=r.convert(Ne.format,Ne.colorSpace),me=r.convert(Ne.type),Ae=x(Ne.internalFormat,Ue,me,Ne.colorSpace,L.isXRRenderTarget===!0),Xe=ve(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,Ae,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,Y.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Fe(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,E);for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ne=0;Ne<E.mipmaps.length;Ne++)Re(Y.__webglFramebuffer[ye][Ne],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ne);else Re(Y.__webglFramebuffer[ye],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);g(E)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ye=0,Ne=fe.length;ye<Ne;ye++){const Ue=fe[ye],me=n.get(Ue);let Ae=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ae=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,me.__webglTexture),Ie(Ae,Ue),Re(Y.__webglFramebuffer,L,Ue,s.COLOR_ATTACHMENT0+ye,Ae,0),g(Ue)&&m(Ae)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ye=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,Z.__webglTexture),Ie(ye,E),E.mipmaps&&E.mipmaps.length>0)for(let Ne=0;Ne<E.mipmaps.length;Ne++)Re(Y.__webglFramebuffer[Ne],L,E,s.COLOR_ATTACHMENT0,ye,Ne);else Re(Y.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,ye,0);g(E)&&m(ye),t.unbindTexture()}L.depthBuffer&&We(L)}function ce(L){const E=L.textures;for(let Y=0,Z=E.length;Y<Z;Y++){const fe=E[Y];if(g(fe)){const $=S(L),we=n.get(fe).__webglTexture;t.bindTexture($,we),m($),t.unbindTexture()}}}const se=[],ee=[];function ne(L){if(L.samples>0){if(ue(L)===!1){const E=L.textures,Y=L.width,Z=L.height;let fe=s.COLOR_BUFFER_BIT;const $=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=n.get(L),ye=E.length>1;if(ye)for(let Ue=0;Ue<E.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);const Ne=L.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ue=0;Ue<E.length;Ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(fe|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(fe|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,we.__webglColorRenderbuffer[Ue]);const me=n.get(E[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,me,0)}s.blitFramebuffer(0,0,Y,Z,0,0,Y,Z,fe,s.NEAREST),c===!0&&(se.length=0,ee.length=0,se.push(s.COLOR_ATTACHMENT0+Ue),L.depthBuffer&&L.resolveDepthBuffer===!1&&(se.push($),ee.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ee)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let Ue=0;Ue<E.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,we.__webglColorRenderbuffer[Ue]);const me=n.get(E[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,me,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ve(L){return Math.min(i.maxSamples,L.samples)}function ue(L){const E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pe(L){const E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Ke(L,E){const Y=L.colorSpace,Z=L.format,fe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==_n&&Y!==$i&&(gt.getTransfer(Y)===wt?(Z!==Hn||fe!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=X,this.rebindTextures=_t,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=ue}function $y(s,e){function t(n,i=$i){let r;const o=gt.getTransfer(i);if(n===pi)return s.UNSIGNED_BYTE;if(n===Sh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===md)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===dd)return s.BYTE;if(n===pd)return s.SHORT;if(n===oo)return s.UNSIGNED_SHORT;if(n===Mh)return s.INT;if(n===Rs)return s.UNSIGNED_INT;if(n===ei)return s.FLOAT;if(n===fi)return s.HALF_FLOAT;if(n===vd)return s.ALPHA;if(n===_d)return s.RGB;if(n===Hn)return s.RGBA;if(n===co)return s.DEPTH_COMPONENT;if(n===lo)return s.DEPTH_STENCIL;if(n===wh)return s.RED;if(n===Th)return s.RED_INTEGER;if(n===xd)return s.RG;if(n===Eh)return s.RG_INTEGER;if(n===Ah)return s.RGBA_INTEGER;if(n===xa||n===ya||n===Ma||n===Sa)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===bl||n===wl||n===Tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Al)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Vl||n===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===jl||n===Yl||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ao?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class tM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new zd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new $t({vertexShader:Qy,fragmentShader:eM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Se(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nM extends Tr{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new tM,m={},S=t.getContextAttributes();let x=null,_=null;const w=[],b=[],T=new he;let C=null;const y=new un;y.viewport=new Mt;const M=new un;M.viewport=new Mt;const A=[y,M],F=new dg;let k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let le=w[ie];return le===void 0&&(le=new Sc,w[ie]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ie){let le=w[ie];return le===void 0&&(le=new Sc,w[ie]=le),le.getGripSpace()},this.getHand=function(ie){let le=w[ie];return le===void 0&&(le=new Sc,w[ie]=le),le.getHandSpace()};function H(ie){const le=b.indexOf(ie.inputSource);if(le===-1)return;const Re=w[le];Re!==void 0&&(Re.update(ie.inputSource,ie.frame,l||o),Re.dispatchEvent({type:ie.type,data:ie.inputSource}))}function G(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",K);for(let ie=0;ie<w.length;ie++){const le=b[ie];le!==null&&(b[ie]=null,w[ie].disconnect(le))}k=null,B=null,g.reset();for(const ie in m)delete m[ie];e.setRenderTarget(x),d=null,f=null,u=null,i=null,_=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",G),i.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Fe=null,Le=null;S.depth&&(Le=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=S.stencil?lo:co,Fe=S.stencil?ao:Rs);const We={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(We),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Xn(f.textureWidth,f.textureHeight,{format:Hn,type:pi,depthTexture:new Bd(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ct.setContext(i),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(ie){for(let le=0;le<ie.removed.length;le++){const Re=ie.removed[le],Fe=b.indexOf(Re);Fe>=0&&(b[Fe]=null,w[Fe].disconnect(Re))}for(let le=0;le<ie.added.length;le++){const Re=ie.added[le];let Fe=b.indexOf(Re);if(Fe===-1){for(let We=0;We<w.length;We++)if(We>=b.length){b.push(Re),Fe=We;break}else if(b[We]===null){b[We]=Re,Fe=We;break}if(Fe===-1)break}const Le=w[Fe];Le&&Le.connect(Re)}}const X=new I,re=new I;function oe(ie,le,Re){X.setFromMatrixPosition(le.matrixWorld),re.setFromMatrixPosition(Re.matrixWorld);const Fe=X.distanceTo(re),Le=le.projectionMatrix.elements,We=Re.projectionMatrix.elements,_t=Le[14]/(Le[10]-1),N=Le[14]/(Le[10]+1),ce=(Le[9]+1)/Le[5],se=(Le[9]-1)/Le[5],ee=(Le[8]-1)/Le[0],ne=(We[8]+1)/We[0],ve=_t*ee,ue=_t*ne,pe=Fe/(-ee+ne),Ke=pe*-ee;if(le.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Ke),ie.translateZ(pe),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Le[10]===-1)ie.projectionMatrix.copy(le.projectionMatrix),ie.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Qe=_t+pe,L=N+pe,E=ve-Ke,Y=ue+(Fe-Ke),Z=ce*N/L*Qe,fe=se*N/L*Qe;ie.projectionMatrix.makePerspective(E,Y,Z,fe,Qe,L),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function de(ie,le){le===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(le.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let le=ie.near,Re=ie.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),F.near=M.near=y.near=le,F.far=M.far=y.far=Re,(k!==F.near||B!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,B=F.far),F.layers.mask=ie.layers.mask|6,y.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;const Fe=ie.parent,Le=F.cameras;de(F,Fe);for(let We=0;We<Le.length;We++)de(Le[We],Fe);Le.length===2?oe(F,y,M):F.projectionMatrix.copy(y.projectionMatrix),Ie(ie,F,Fe)};function Ie(ie,le,Re){Re===null?ie.matrix.copy(le.matrixWorld):(ie.matrix.copy(Re.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(le.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(le.projectionMatrix),ie.projectionMatrixInverse.copy(le.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=gr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ie){c=ie,f!==null&&(f.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(ie){return m[ie]};let ke=null;function ot(ie,le){if(h=le.getViewerPose(l||o),p=le,h!==null){const Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Fe=!1;Re.length!==F.cameras.length&&(F.cameras.length=0,Fe=!0);for(let N=0;N<Re.length;N++){const ce=Re[N];let se=null;if(d!==null)se=d.getViewport(ce);else{const ne=u.getViewSubImage(f,ce);se=ne.viewport,N===0&&(e.setRenderTargetTextures(_,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(_))}let ee=A[N];ee===void 0&&(ee=new un,ee.layers.enable(N),ee.viewport=new Mt,A[N]=ee),ee.matrix.fromArray(ce.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ce.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(se.x,se.y,se.width,se.height),N===0&&(F.matrix.copy(ee.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Fe===!0&&F.cameras.push(ee)}const Le=i.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const N=u.getDepthInformation(Re[0]);N&&N.isValid&&N.texture&&g.init(N,i.renderState)}if(Le&&Le.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<Re.length;N++){const ce=Re[N].camera;if(ce){let se=m[ce];se||(se=new zd,m[ce]=se);const ee=u.getCameraImage(ce);se.sourceTexture=ee}}}}for(let Re=0;Re<w.length;Re++){const Fe=b[Re],Le=w[Re];Fe!==null&&Le!==void 0&&Le.update(Fe,le,l||o)}ke&&ke(ie,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}const ct=new Qd;ct.setAnimationLoop(ot),this.setAnimationLoop=function(ie){ke=ie},this.dispose=function(){}}}const cs=new Nn,iM=new Ge;function sM(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Pd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,S,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,S,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=e.get(m),x=S.envMap,_=S.envMapRotation;x&&(g.envMap.value=x,cs.copy(_),cs.x*=-1,cs.y*=-1,cs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),g.envMapRotation.value.setFromMatrix4(iM.makeRotationFromEuler(cs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,S,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=x*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function rM(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,x){const _=x.program;n.uniformBlockBinding(S,_)}function l(S,x){let _=i[S.id];_===void 0&&(p(S),_=h(S),i[S.id]=_,S.addEventListener("dispose",g));const w=x.program;n.updateUBOMapping(S,w);const b=e.render.frame;r[S.id]!==b&&(f(S),r[S.id]=b)}function h(S){const x=u();S.__bindingPointIndex=x;const _=s.createBuffer(),w=S.__size,b=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,w,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const x=i[S.id],_=S.uniforms,w=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,T=_.length;b<T;b++){const C=Array.isArray(_[b])?_[b]:[_[b]];for(let y=0,M=C.length;y<M;y++){const A=C[y];if(d(A,b,y,w)===!0){const F=A.__offset,k=Array.isArray(A.value)?A.value:[A.value];let B=0;for(let H=0;H<k.length;H++){const G=k[H],K=v(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,F+B,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(S,x,_,w){const b=S.value,T=x+"_"+_;if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:w[T]=b.clone(),!0;{const C=w[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return w[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function p(S){const x=S.uniforms;let _=0;const w=16;for(let T=0,C=x.length;T<C;T++){const y=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,A=y.length;M<A;M++){const F=y[M],k=Array.isArray(F.value)?F.value:[F.value];for(let B=0,H=k.length;B<H;B++){const G=k[B],K=v(G),X=_%w,re=X%K.boundary,oe=X+re;_+=re,oe!==0&&w-oe<K.storage&&(_+=w-oe),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=K.storage}}}const b=_%w;return b>0&&(_+=w-b),S.__size=_,S.__cache={},this}function v(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function g(S){const x=S.target;x.removeEventListener("dispose",g);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function m(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class oM{constructor(e={}){const{canvas:t=D0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const S=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=It;let b=0,T=0,C=null,y=-1,M=null;const A=new Mt,F=new Mt;let k=null;const B=new ze(0);let H=0,G=t.width,K=t.height,X=1,re=null,oe=null;const de=new Mt(0,0,G,K),Ie=new Mt(0,0,G,K);let ke=!1;const ot=new Uh;let ct=!1,ie=!1;const le=new Ge,Re=new I,Fe=new Mt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function _t(){return C===null?X:1}let N=n;function ce(R,q){return t.getContext(R,q)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xh}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",O,!1),N===null){const q="webgl2";if(N=ce(q,R),N===null)throw ce(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let se,ee,ne,ve,ue,pe,Ke,Qe,L,E,Y,Z,fe,$,we,ye,Ne,Ue,me,Ae,Xe,Oe,Te,et;function V(){se=new gx(N),se.init(),Oe=new $y(N,se),ee=new lx(N,se,e,Oe),ne=new Zy(N,se),ee.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),ve=new xx(N),ue=new Oy,pe=new Jy(N,se,ne,ue,ee,Oe,ve),Ke=new ux(_),Qe=new mx(_),L=new Tg(N),Te=new ax(N,L),E=new vx(N,L,ve,Te),Y=new Mx(N,E,L,ve),me=new yx(N,ee,pe),ye=new hx(ue),Z=new Fy(_,Ke,Qe,se,ee,Te,ye),fe=new sM(_,ue),$=new zy,we=new Xy(se),Ue=new ox(_,Ke,Qe,ne,Y,d,c),Ne=new Yy(_,Y,ee),et=new rM(N,ve,ee,ne),Ae=new cx(N,se,ve),Xe=new _x(N,se,ve),ve.programs=Z.programs,_.capabilities=ee,_.extensions=se,_.properties=ue,_.renderLists=$,_.shadowMap=Ne,_.state=ne,_.info=ve}V();const ge=new nM(_,N);this.xr=ge,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(G,K,!1))},this.getSize=function(R){return R.set(G,K)},this.setSize=function(R,q,J=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,K=q,t.width=Math.floor(R*X),t.height=Math.floor(q*X),J===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(G*X,K*X).floor()},this.setDrawingBufferSize=function(R,q,J){G=R,K=q,X=J,t.width=Math.floor(R*J),t.height=Math.floor(q*J),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(de)},this.setViewport=function(R,q,J,Q){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,q,J,Q),ne.viewport(A.copy(de).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(Ie)},this.setScissor=function(R,q,J,Q){R.isVector4?Ie.set(R.x,R.y,R.z,R.w):Ie.set(R,q,J,Q),ne.scissor(F.copy(Ie).multiplyScalar(X).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(R){ne.setScissorTest(ke=R)},this.setOpaqueSort=function(R){re=R},this.setTransparentSort=function(R){oe=R},this.getClearColor=function(R){return R.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,J=!0){let Q=0;if(R){let j=!1;if(C!==null){const _e=C.texture.format;j=_e===Ah||_e===Eh||_e===Th}if(j){const _e=C.texture.type,Pe=_e===pi||_e===Rs||_e===oo||_e===ao||_e===Sh||_e===bh,Be=Ue.getClearColor(),De=Ue.getClearAlpha(),Ze=Be.r,tt=Be.g,He=Be.b;Pe?(p[0]=Ze,p[1]=tt,p[2]=He,p[3]=De,N.clearBufferuiv(N.COLOR,0,p)):(v[0]=Ze,v[1]=tt,v[2]=He,v[3]=De,N.clearBufferiv(N.COLOR,0,v))}else Q|=N.COLOR_BUFFER_BIT}q&&(Q|=N.DEPTH_BUFFER_BIT),J&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",O,!1),Ue.dispose(),$.dispose(),we.dispose(),ue.dispose(),Ke.dispose(),Qe.dispose(),Y.dispose(),Te.dispose(),et.dispose(),Z.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",yt),ge.removeEventListener("sessionend",ut),ft.stop()};function Me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const R=ve.autoReset,q=Ne.enabled,J=Ne.autoUpdate,Q=Ne.needsUpdate,j=Ne.type;V(),ve.autoReset=R,Ne.enabled=q,Ne.autoUpdate=J,Ne.needsUpdate=Q,Ne.type=j}function O(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function U(R){const q=R.target;q.removeEventListener("dispose",U),z(q)}function z(R){W(R),ue.remove(R)}function W(R){const q=ue.get(R).programs;q!==void 0&&(q.forEach(function(J){Z.releaseProgram(J)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,J,Q,j,_e){q===null&&(q=Le);const Pe=j.isMesh&&j.matrixWorld.determinant()<0,Be=Un(R,q,J,Q,j);ne.setMaterial(Q,Pe);let De=J.index,Ze=1;if(Q.wireframe===!0){if(De=E.getWireframeAttribute(J),De===void 0)return;Ze=2}const tt=J.drawRange,He=J.attributes.position;let mt=tt.start*Ze,Ct=(tt.start+tt.count)*Ze;_e!==null&&(mt=Math.max(mt,_e.start*Ze),Ct=Math.min(Ct,(_e.start+_e.count)*Ze)),De!==null?(mt=Math.max(mt,0),Ct=Math.min(Ct,De.count)):He!=null&&(mt=Math.max(mt,0),Ct=Math.min(Ct,He.count));const zt=Ct-mt;if(zt<0||zt===1/0)return;Te.setup(j,Q,Be,J,De);let Nt,Pt=Ae;if(De!==null&&(Nt=L.get(De),Pt=Xe,Pt.setIndex(Nt)),j.isMesh)Q.wireframe===!0?(ne.setLineWidth(Q.wireframeLinewidth*_t()),Pt.setMode(N.LINES)):Pt.setMode(N.TRIANGLES);else if(j.isLine){let je=Q.linewidth;je===void 0&&(je=1),ne.setLineWidth(je*_t()),j.isLineSegments?Pt.setMode(N.LINES):j.isLineLoop?Pt.setMode(N.LINE_LOOP):Pt.setMode(N.LINE_STRIP)}else j.isPoints?Pt.setMode(N.POINTS):j.isSprite&&Pt.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Pt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const je=j._multiDrawStarts,Ut=j._multiDrawCounts,xt=j._multiDrawCount,An=De?L.get(De).bytesPerElement:1,Is=ue.get(Q).currentProgram.getUniforms();for(let Rn=0;Rn<xt;Rn++)Is.setValue(N,"_gl_DrawID",Rn),Pt.render(je[Rn]/An,Ut[Rn])}else if(j.isInstancedMesh)Pt.renderInstances(mt,zt,j.count);else if(J.isInstancedBufferGeometry){const je=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,je);Pt.renderInstances(mt,zt,Ut)}else Pt.render(mt,zt)};function te(R,q,J){R.transparent===!0&&R.side===Wt&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,En(R,q,J),R.side=di,R.needsUpdate=!0,En(R,q,J),R.side=Wt):En(R,q,J)}this.compile=function(R,q,J=null){J===null&&(J=R),m=we.get(J),m.init(q),x.push(m),J.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),R!==J&&R.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();const Q=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const _e=j.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){const Be=_e[Pe];te(Be,J,j),Q.add(Be)}else te(_e,J,j),Q.add(_e)}),m=x.pop(),Q},this.compileAsync=function(R,q,J=null){const Q=this.compile(R,q,J);return new Promise(j=>{function _e(){if(Q.forEach(function(Pe){ue.get(Pe).currentProgram.isReady()&&Q.delete(Pe)}),Q.size===0){j(R);return}setTimeout(_e,10)}se.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let xe=null;function Ve(R){xe&&xe(R)}function yt(){ft.stop()}function ut(){ft.start()}const ft=new Qd;ft.setAnimationLoop(Ve),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(R){xe=R,ge.setAnimationLoop(R),R===null?ft.stop():ft.start()},ge.addEventListener("sessionstart",yt),ge.addEventListener("sessionend",ut),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(q),q=ge.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,q,C),m=we.get(R,x.length),m.init(q),x.push(m),le.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ot.setFromProjectionMatrix(le,hi,q.reversedDepth),ie=this.localClippingEnabled,ct=ye.init(this.clippingPlanes,ie),g=$.get(R,S.length),g.init(),S.push(g),ge.enabled===!0&&ge.isPresenting===!0){const _e=_.xr.getDepthSensingMesh();_e!==null&&bt(_e,q,-1/0,_.sortObjects)}bt(R,q,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(re,oe),We=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,We&&Ue.addToRenderList(g,R),this.info.render.frame++,ct===!0&&ye.beginShadows();const J=m.state.shadowsArray;Ne.render(J,R,q),ct===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=g.opaque,j=g.transmissive;if(m.setupLights(),q.isArrayCamera){const _e=q.cameras;if(j.length>0)for(let Pe=0,Be=_e.length;Pe<Be;Pe++){const De=_e[Pe];fn(Q,j,R,De)}We&&Ue.render(R);for(let Pe=0,Be=_e.length;Pe<Be;Pe++){const De=_e[Pe];Dt(g,R,De,De.viewport)}}else j.length>0&&fn(Q,j,R,q),We&&Ue.render(R),Dt(g,R,q);C!==null&&T===0&&(pe.updateMultisampleRenderTarget(C),pe.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(_,R,q),Te.resetDefaultState(),y=-1,M=null,x.pop(),x.length>0?(m=x[x.length-1],ct===!0&&ye.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function bt(R,q,J,Q){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ot.intersectsSprite(R)){Q&&Fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(le);const Pe=Y.update(R),Be=R.material;Be.visible&&g.push(R,Pe,Be,J,Fe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ot.intersectsObject(R))){const Pe=Y.update(R),Be=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Fe.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Fe.copy(Pe.boundingSphere.center)),Fe.applyMatrix4(R.matrixWorld).applyMatrix4(le)),Array.isArray(Be)){const De=Pe.groups;for(let Ze=0,tt=De.length;Ze<tt;Ze++){const He=De[Ze],mt=Be[He.materialIndex];mt&&mt.visible&&g.push(R,Pe,mt,J,Fe.z,He)}}else Be.visible&&g.push(R,Pe,Be,J,Fe.z,null)}}const _e=R.children;for(let Pe=0,Be=_e.length;Pe<Be;Pe++)bt(_e[Pe],q,J,Q)}function Dt(R,q,J,Q){const j=R.opaque,_e=R.transmissive,Pe=R.transparent;m.setupLightsView(J),ct===!0&&ye.setGlobalState(_.clippingPlanes,J),Q&&ne.viewport(A.copy(Q)),j.length>0&&dn(j,q,J),_e.length>0&&dn(_e,q,J),Pe.length>0&&dn(Pe,q,J),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function fn(R,q,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new Xn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?fi:pi,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const _e=m.state.transmissionRenderTarget[Q.id],Pe=Q.viewport||A;_e.setSize(Pe.z*_.transmissionResolutionScale,Pe.w*_.transmissionResolutionScale);const Be=_.getRenderTarget(),De=_.getActiveCubeFace(),Ze=_.getActiveMipmapLevel();_.setRenderTarget(_e),_.getClearColor(B),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),We&&Ue.render(J);const tt=_.toneMapping;_.toneMapping=es;const He=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),ct===!0&&ye.setGlobalState(_.clippingPlanes,Q),dn(R,J,Q),pe.updateMultisampleRenderTarget(_e),pe.updateRenderTargetMipmap(_e),se.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Ct=0,zt=q.length;Ct<zt;Ct++){const Nt=q[Ct],Pt=Nt.object,je=Nt.geometry,Ut=Nt.material,xt=Nt.group;if(Ut.side===Wt&&Pt.layers.test(Q.layers)){const An=Ut.side;Ut.side=an,Ut.needsUpdate=!0,tn(Pt,J,Q,je,Ut,xt),Ut.side=An,Ut.needsUpdate=!0,mt=!0}}mt===!0&&(pe.updateMultisampleRenderTarget(_e),pe.updateRenderTargetMipmap(_e))}_.setRenderTarget(Be,De,Ze),_.setClearColor(B,H),He!==void 0&&(Q.viewport=He),_.toneMapping=tt}function dn(R,q,J){const Q=q.isScene===!0?q.overrideMaterial:null;for(let j=0,_e=R.length;j<_e;j++){const Pe=R[j],Be=Pe.object,De=Pe.geometry,Ze=Pe.group;let tt=Pe.material;tt.allowOverride===!0&&Q!==null&&(tt=Q),Be.layers.test(J.layers)&&tn(Be,q,J,De,tt,Ze)}}function tn(R,q,J,Q,j,_e){R.onBeforeRender(_,q,J,Q,j,_e),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(_,q,J,Q,R,_e),j.transparent===!0&&j.side===Wt&&j.forceSinglePass===!1?(j.side=an,j.needsUpdate=!0,_.renderBufferDirect(J,q,Q,j,R,_e),j.side=di,j.needsUpdate=!0,_.renderBufferDirect(J,q,Q,j,R,_e),j.side=Wt):_.renderBufferDirect(J,q,Q,j,R,_e),R.onAfterRender(_,q,J,Q,j,_e)}function En(R,q,J){q.isScene!==!0&&(q=Le);const Q=ue.get(R),j=m.state.lights,_e=m.state.shadowsArray,Pe=j.state.version,Be=Z.getParameters(R,j.state,_e,q,J),De=Z.getProgramCacheKey(Be);let Ze=Q.programs;Q.environment=R.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(R.isMeshStandardMaterial?Qe:Ke).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",U),Ze=new Map,Q.programs=Ze);let tt=Ze.get(De);if(tt!==void 0){if(Q.currentProgram===tt&&Q.lightsStateVersion===Pe)return sn(R,Be),tt}else Be.uniforms=Z.getUniforms(R),R.onBeforeCompile(Be,_),tt=Z.acquireProgram(Be,De),Ze.set(De,tt),Q.uniforms=Be.uniforms;const He=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=ye.uniform),sn(R,Be),Q.needsLights=si(R),Q.lightsStateVersion=Pe,Q.needsLights&&(He.ambientLightColor.value=j.state.ambient,He.lightProbe.value=j.state.probe,He.directionalLights.value=j.state.directional,He.directionalLightShadows.value=j.state.directionalShadow,He.spotLights.value=j.state.spot,He.spotLightShadows.value=j.state.spotShadow,He.rectAreaLights.value=j.state.rectArea,He.ltc_1.value=j.state.rectAreaLTC1,He.ltc_2.value=j.state.rectAreaLTC2,He.pointLights.value=j.state.point,He.pointLightShadows.value=j.state.pointShadow,He.hemisphereLights.value=j.state.hemi,He.directionalShadowMap.value=j.state.directionalShadowMap,He.directionalShadowMatrix.value=j.state.directionalShadowMatrix,He.spotShadowMap.value=j.state.spotShadowMap,He.spotLightMatrix.value=j.state.spotLightMatrix,He.spotLightMap.value=j.state.spotLightMap,He.pointShadowMap.value=j.state.pointShadowMap,He.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.currentProgram=tt,Q.uniformsList=null,tt}function nn(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=wa.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function sn(R,q){const J=ue.get(R);J.outputColorSpace=q.outputColorSpace,J.batching=q.batching,J.batchingColor=q.batchingColor,J.instancing=q.instancing,J.instancingColor=q.instancingColor,J.instancingMorph=q.instancingMorph,J.skinning=q.skinning,J.morphTargets=q.morphTargets,J.morphNormals=q.morphNormals,J.morphColors=q.morphColors,J.morphTargetsCount=q.morphTargetsCount,J.numClippingPlanes=q.numClippingPlanes,J.numIntersection=q.numClipIntersection,J.vertexAlphas=q.vertexAlphas,J.vertexTangents=q.vertexTangents,J.toneMapping=q.toneMapping}function Un(R,q,J,Q,j){q.isScene!==!0&&(q=Le),pe.resetTextureUnits();const _e=q.fog,Pe=Q.isMeshStandardMaterial?q.environment:null,Be=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:_n,De=(Q.isMeshStandardMaterial?Qe:Ke).get(Q.envMap||Pe),Ze=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,tt=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),He=!!J.morphAttributes.position,mt=!!J.morphAttributes.normal,Ct=!!J.morphAttributes.color;let zt=es;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(zt=_.toneMapping);const Nt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Pt=Nt!==void 0?Nt.length:0,je=ue.get(Q),Ut=m.state.lights;if(ct===!0&&(ie===!0||R!==M)){const pn=R===M&&Q.id===y;ye.setState(Q,R,pn)}let xt=!1;Q.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Ut.state.version||je.outputColorSpace!==Be||j.isBatchedMesh&&je.batching===!1||!j.isBatchedMesh&&je.batching===!0||j.isBatchedMesh&&je.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&je.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&je.instancing===!1||!j.isInstancedMesh&&je.instancing===!0||j.isSkinnedMesh&&je.skinning===!1||!j.isSkinnedMesh&&je.skinning===!0||j.isInstancedMesh&&je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&je.instancingMorph===!1&&j.morphTexture!==null||je.envMap!==De||Q.fog===!0&&je.fog!==_e||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ye.numPlanes||je.numIntersection!==ye.numIntersection)||je.vertexAlphas!==Ze||je.vertexTangents!==tt||je.morphTargets!==He||je.morphNormals!==mt||je.morphColors!==Ct||je.toneMapping!==zt||je.morphTargetsCount!==Pt)&&(xt=!0):(xt=!0,je.__version=Q.version);let An=je.currentProgram;xt===!0&&(An=En(Q,q,j));let Is=!1,Rn=!1,Ir=!1;const Ft=An.getUniforms(),Fn=je.uniforms;if(ne.useProgram(An.program)&&(Is=!0,Rn=!0,Ir=!0),Q.id!==y&&(y=Q.id,Rn=!0),Is||M!==R){ne.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ft.setValue(N,"projectionMatrix",R.projectionMatrix),Ft.setValue(N,"viewMatrix",R.matrixWorldInverse);const yn=Ft.map.cameraPosition;yn!==void 0&&yn.setValue(N,Re.setFromMatrixPosition(R.matrixWorld)),ee.logarithmicDepthBuffer&&Ft.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ft.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Rn=!0,Ir=!0)}if(j.isSkinnedMesh){Ft.setOptional(N,j,"bindMatrix"),Ft.setOptional(N,j,"bindMatrixInverse");const pn=j.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ft.setValue(N,"boneTexture",pn.boneTexture,pe))}j.isBatchedMesh&&(Ft.setOptional(N,j,"batchingTexture"),Ft.setValue(N,"batchingTexture",j._matricesTexture,pe),Ft.setOptional(N,j,"batchingIdTexture"),Ft.setValue(N,"batchingIdTexture",j._indirectTexture,pe),Ft.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&Ft.setValue(N,"batchingColorTexture",j._colorsTexture,pe));const On=J.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&me.update(j,J,An),(Rn||je.receiveShadow!==j.receiveShadow)&&(je.receiveShadow=j.receiveShadow,Ft.setValue(N,"receiveShadow",j.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Fn.envMap.value=De,Fn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(Fn.envMapIntensity.value=q.environmentIntensity),Rn&&(Ft.setValue(N,"toneMappingExposure",_.toneMappingExposure),je.needsLights&&xn(Fn,Ir),_e&&Q.fog===!0&&fe.refreshFogUniforms(Fn,_e),fe.refreshMaterialUniforms(Fn,Q,X,K,m.state.transmissionRenderTarget[R.id]),wa.upload(N,nn(je),Fn,pe)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(wa.upload(N,nn(je),Fn,pe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ft.setValue(N,"center",j.center),Ft.setValue(N,"modelViewMatrix",j.modelViewMatrix),Ft.setValue(N,"normalMatrix",j.normalMatrix),Ft.setValue(N,"modelMatrix",j.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const pn=Q.uniformsGroups;for(let yn=0,ec=pn.length;yn<ec;yn++){const ns=pn[yn];et.update(ns,An),et.bind(ns,An)}}return An}function xn(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function si(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,q,J){const Q=ue.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ue.get(R.texture).__webglTexture=q,ue.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){const J=ue.get(R);J.__webglFramebuffer=q,J.__useDefaultFramebuffer=q===void 0};const ts=N.createFramebuffer();this.setRenderTarget=function(R,q=0,J=0){C=R,b=q,T=J;let Q=!0,j=null,_e=!1,Pe=!1;if(R){const De=ue.get(R);if(De.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(De.__webglFramebuffer===void 0)pe.setupRenderTarget(R);else if(De.__hasExternalTextures)pe.rebindTextures(R,ue.get(R.texture).__webglTexture,ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const He=R.depthTexture;if(De.__boundDepthTexture!==He){if(He!==null&&ue.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(R)}}const Ze=R.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Pe=!0);const tt=ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(tt[q])?j=tt[q][J]:j=tt[q],_e=!0):R.samples>0&&pe.useMultisampledRTT(R)===!1?j=ue.get(R).__webglMultisampledFramebuffer:Array.isArray(tt)?j=tt[J]:j=tt,A.copy(R.viewport),F.copy(R.scissor),k=R.scissorTest}else A.copy(de).multiplyScalar(X).floor(),F.copy(Ie).multiplyScalar(X).floor(),k=ke;if(J!==0&&(j=ts),ne.bindFramebuffer(N.FRAMEBUFFER,j)&&Q&&ne.drawBuffers(R,j),ne.viewport(A),ne.scissor(F),ne.setScissorTest(k),_e){const De=ue.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,De.__webglTexture,J)}else if(Pe){const De=q;for(let Ze=0;Ze<R.textures.length;Ze++){const tt=ue.get(R.textures[Ze]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ze,tt.__webglTexture,J,De)}}else if(R!==null&&J!==0){const De=ue.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,De.__webglTexture,J)}y=-1},this.readRenderTargetPixels=function(R,q,J,Q,j,_e,Pe,Be=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe]),De){ne.bindFramebuffer(N.FRAMEBUFFER,De);try{const Ze=R.textures[Be],tt=Ze.format,He=Ze.type;if(!ee.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-Q&&J>=0&&J<=R.height-j&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Be),N.readPixels(q,J,Q,j,Oe.convert(tt),Oe.convert(He),_e))}finally{const Ze=C!==null?ue.get(C).__webglFramebuffer:null;ne.bindFramebuffer(N.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(R,q,J,Q,j,_e,Pe,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe]),De)if(q>=0&&q<=R.width-Q&&J>=0&&J<=R.height-j){ne.bindFramebuffer(N.FRAMEBUFFER,De);const Ze=R.textures[Be],tt=Ze.format,He=Ze.type;if(!ee.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.bufferData(N.PIXEL_PACK_BUFFER,_e.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Be),N.readPixels(q,J,Q,j,Oe.convert(tt),Oe.convert(He),0);const Ct=C!==null?ue.get(C).__webglFramebuffer:null;ne.bindFramebuffer(N.FRAMEBUFFER,Ct);const zt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await N0(N,zt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_e),N.deleteBuffer(mt),N.deleteSync(zt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,J=0){const Q=Math.pow(2,-J),j=Math.floor(R.image.width*Q),_e=Math.floor(R.image.height*Q),Pe=q!==null?q.x:0,Be=q!==null?q.y:0;pe.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Pe,Be,j,_e),ne.unbindTexture()};const Qa=N.createFramebuffer(),Up=N.createFramebuffer();this.copyTextureToTexture=function(R,q,J=null,Q=null,j=0,_e=null){_e===null&&(j!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=j,j=0):_e=0);let Pe,Be,De,Ze,tt,He,mt,Ct,zt;const Nt=R.isCompressedTexture?R.mipmaps[_e]:R.image;if(J!==null)Pe=J.max.x-J.min.x,Be=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,Ze=J.min.x,tt=J.min.y,He=J.isBox3?J.min.z:0;else{const On=Math.pow(2,-j);Pe=Math.floor(Nt.width*On),Be=Math.floor(Nt.height*On),R.isDataArrayTexture?De=Nt.depth:R.isData3DTexture?De=Math.floor(Nt.depth*On):De=1,Ze=0,tt=0,He=0}Q!==null?(mt=Q.x,Ct=Q.y,zt=Q.z):(mt=0,Ct=0,zt=0);const Pt=Oe.convert(q.format),je=Oe.convert(q.type);let Ut;q.isData3DTexture?(pe.setTexture3D(q,0),Ut=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(pe.setTexture2DArray(q,0),Ut=N.TEXTURE_2D_ARRAY):(pe.setTexture2D(q,0),Ut=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);const xt=N.getParameter(N.UNPACK_ROW_LENGTH),An=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Is=N.getParameter(N.UNPACK_SKIP_PIXELS),Rn=N.getParameter(N.UNPACK_SKIP_ROWS),Ir=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Nt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ze),N.pixelStorei(N.UNPACK_SKIP_ROWS,tt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,He);const Ft=R.isDataArrayTexture||R.isData3DTexture,Fn=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){const On=ue.get(R),pn=ue.get(q),yn=ue.get(On.__renderTarget),ec=ue.get(pn.__renderTarget);ne.bindFramebuffer(N.READ_FRAMEBUFFER,yn.__webglFramebuffer),ne.bindFramebuffer(N.DRAW_FRAMEBUFFER,ec.__webglFramebuffer);for(let ns=0;ns<De;ns++)Ft&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.get(R).__webglTexture,j,He+ns),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.get(q).__webglTexture,_e,zt+ns)),N.blitFramebuffer(Ze,tt,Pe,Be,mt,Ct,Pe,Be,N.DEPTH_BUFFER_BIT,N.NEAREST);ne.bindFramebuffer(N.READ_FRAMEBUFFER,null),ne.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||ue.has(R)){const On=ue.get(R),pn=ue.get(q);ne.bindFramebuffer(N.READ_FRAMEBUFFER,Qa),ne.bindFramebuffer(N.DRAW_FRAMEBUFFER,Up);for(let yn=0;yn<De;yn++)Ft?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,On.__webglTexture,j,He+yn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,On.__webglTexture,j),Fn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pn.__webglTexture,_e,zt+yn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pn.__webglTexture,_e),j!==0?N.blitFramebuffer(Ze,tt,Pe,Be,mt,Ct,Pe,Be,N.COLOR_BUFFER_BIT,N.NEAREST):Fn?N.copyTexSubImage3D(Ut,_e,mt,Ct,zt+yn,Ze,tt,Pe,Be):N.copyTexSubImage2D(Ut,_e,mt,Ct,Ze,tt,Pe,Be);ne.bindFramebuffer(N.READ_FRAMEBUFFER,null),ne.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Fn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Ut,_e,mt,Ct,zt,Pe,Be,De,Pt,je,Nt.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(Ut,_e,mt,Ct,zt,Pe,Be,De,Pt,Nt.data):N.texSubImage3D(Ut,_e,mt,Ct,zt,Pe,Be,De,Pt,je,Nt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,_e,mt,Ct,Pe,Be,Pt,je,Nt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,_e,mt,Ct,Nt.width,Nt.height,Pt,Nt.data):N.texSubImage2D(N.TEXTURE_2D,_e,mt,Ct,Pe,Be,Pt,je,Nt);N.pixelStorei(N.UNPACK_ROW_LENGTH,xt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,An),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Is),N.pixelStorei(N.UNPACK_SKIP_ROWS,Rn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ir),_e===0&&q.generateMipmaps&&N.generateMipmap(Ut),ne.unbindTexture()},this.initRenderTarget=function(R){ue.get(R).__webglFramebuffer===void 0&&pe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?pe.setTextureCube(R,0):R.isData3DTexture?pe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?pe.setTexture2DArray(R,0):pe.setTexture2D(R,0),ne.unbindTexture()},this.resetState=function(){b=0,T=0,C=null,ne.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}const aM={"crimson-cathedral":{id:"crimson-cathedral",name:"Crimson Cathedral",owner:"eve",width:15,points:[[-70,0,0],[10,0,0],[80,2,0],[130,18,.5],[160,55,1.5],[158,105,2.5],[128,140,3],[132,185,3.5],[170,220,4.5],[168,268,6],[125,292,8],[70,280,10],[30,250,12],[-20,245,12],[-75,265,11],[-125,255,9],[-150,215,6],[-130,170,3.5],[-150,120,2],[-185,80,1],[-175,30,.5],[-135,4,0]],startU:.035,sections:[{from:.88,to:.115,type:"town"},{from:.115,to:.35,type:"graveyard"},{from:.35,to:.46,type:"moor"},{from:.46,to:.63,type:"ramparts"},{from:.63,to:.88,type:"forest"}],cathedral:{x:20,z:-62,rot:0},gates:[.635],jump:{u:.715,len:14,h:1.9},itemRows:[.1,.33,.56,.8],boostPads:[.15,.26,.43,.56,.78,.93],moonDir:[.92,.26,-.28],music:{bpm:132,key:"dm"}}};class cM{constructor(e,t=2400){this.def=e,this.N=t,this.W=e.width,this.wall=e.width/2+5.5;const n=e.points.map(([a,c,l])=>new I(a,l,c));this.curve=new Vh(n,!0,"centripetal");const i=this.curve.getSpacedPoints(t);i.pop(),this.length=this.curve.getLength(),this.ds=this.length/t;const r=this.f={x:new Float32Array(t),y:new Float32Array(t),z:new Float32Array(t),tx:new Float32Array(t),tz:new Float32Array(t),ty:new Float32Array(t),k:new Float32Array(t),bank:new Float32Array(t)};for(let a=0;a<t;a++)r.x[a]=i[a].x,r.y[a]=i[a].y,r.z[a]=i[a].z;for(let a=0;a<t;a++){const c=(a-1+t)%t,l=(a+1)%t;let h=r.x[l]-r.x[c],u=r.z[l]-r.z[c];const f=Math.hypot(h,u);h/=f,u/=f,r.tx[a]=h,r.tz[a]=u,r.ty[a]=(r.y[l]-r.y[c])/(2*this.ds)}const o=new Float32Array(t);for(let a=0;a<t;a++){const c=(a-6+t)%t,l=(a+6)%t,h=r.tx[c]*r.tz[l]-r.tz[c]*r.tx[l],u=r.tx[c]*r.tx[l]+r.tz[c]*r.tz[l];o[a]=Math.atan2(h,u)/(12*this.ds)}for(let a=0;a<t;a++){let c=0;for(let l=-20;l<=20;l++)c+=o[(a+l+t)%t];r.k[a]=c/41}for(let a=0;a<t;a++)r.bank[a]=Math.max(-.12,Math.min(.12,-r.k[a]*2.2))}wrap(e){return(e%this.N+this.N)%this.N}rightX(e){return-this.f.tz[e]}rightZ(e){return this.f.tx[e]}project(e,t,n=-1,i={}){const r=this.f,o=this.N;let a=-1,c=1e18;if(n<0){for(let p=0;p<o;p+=3){const v=(r.x[p]-e)**2+(r.z[p]-t)**2;v<c&&(c=v,a=p)}n=a,c=1e18}for(let p=-30;p<=30;p++){const v=this.wrap(n+p),g=(r.x[v]-e)**2+(r.z[v]-t)**2;g<c&&(c=g,a=v)}const l=a,h=e-r.x[l],u=t-r.z[l],f=h*r.tx[l]+u*r.tz[l],d=h*-r.tz[l]+u*r.tx[l];return i.i=l,i.fr=f/this.ds,i.s=(l+i.fr)*this.ds,i.d=d,i}height(e,t,n){const i=this.f,r=this.wrap(e+(t>=0?1:-1)),o=Math.abs(t),a=i.y[e]+(i.y[r]-i.y[e])*o,c=i.bank[e],l=Math.max(-this.W/2-1,Math.min(this.W/2+1,n));return a+c*l+(this.jump?this.jump(e,n):0)}pos(e,t=0,n=new I){const i=e/this.ds,r=this.wrap(Math.floor(i)),o=i-Math.floor(i),a=this.wrap(r+1),c=this.f,l=c.x[r]+(c.x[a]-c.x[r])*o,h=c.z[r]+(c.z[a]-c.z[r])*o;return n.set(l+this.rightX(r)*t,this.height(r,o,t),h+this.rightZ(r)*t),n}heading(e){return Math.atan2(this.f.tx[e],this.f.tz[e])}idxAt(e){return this.wrap(Math.floor(e/this.ds))}}function To(s){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function Dn(s,e=s){const t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d",{willReadFrequently:!0})]}function qn(s,{srgb:e=!0,repeat:t=!0,aniso:n=8}={}){const i=new gi(s);return e&&(i.colorSpace=It),t&&(i.wrapS=i.wrapT=As),i.anisotropy=n,i.generateMipmaps=!0,i.minFilter=li,i}function lM(s,e=3){const t=s.width,n=s.height,i=s.getContext("2d").getImageData(0,0,t,n).data,[r,o]=Dn(t,n),a=o.createImageData(t,n),c=a.data,l=(h,u)=>i[((u+n)%n*t+(h+t)%t)*4]/255;for(let h=0;h<n;h++)for(let u=0;u<t;u++){const f=(l(u-1,h)-l(u+1,h))*e,d=(l(u,h-1)-l(u,h+1))*e,p=Math.hypot(f,d,1),v=(h*t+u)*4;c[v]=(f/p*.5+.5)*255,c[v+1]=(d/p*.5+.5)*255,c[v+2]=(1/p*.5+.5)*255,c[v+3]=255}return o.putImageData(a,0,0),r}function hM(s=512){const e=To(7),[t,n]=Dn(s),[i,r]=Dn(s),[o,a]=Dn(s);n.fillStyle="#1c181f",n.fillRect(0,0,s,s),r.fillStyle="#000",r.fillRect(0,0,s,s),a.fillStyle="rgb(235,235,235)",a.fillRect(0,0,s,s);const c=10,l=s/c,h=[];for(let p=0;p<c;p++){let v=p%2*l*.5-l;for(;v<s+l;){const g=l*(.75+e()*.55);h.push({x:v,y:p*l,w:g,h:l,tone:62+e()*40,pur:e()*10,wet:e(),rot:(e()-.5)*.12}),v+=g}}const u=(p,v,g,m,S)=>{p.beginPath(),p.roundRect(v.x+S+g,v.y+S+m,v.w-S*2,v.h-S*2,(v.h-S*2)*.42)};for(const p of h)for(const v of[-s,0,s])for(const g of[-s,0,s]){const S=n.createLinearGradient(p.x+v,p.y+g,p.x+v+p.w,p.y+g+p.h),x=p.tone;S.addColorStop(0,"rgb("+(x+p.pur+14)+","+(x+8)+","+(x+p.pur+20)+")"),S.addColorStop(1,"rgb("+(x+p.pur-14)+","+(x-18)+","+(x+p.pur-6)+")"),n.fillStyle=S,u(n,p,v,g,2.5),n.fill(),a.fillStyle="rgb("+Math.round(150+p.wet*75)+","+Math.round(150+p.wet*75)+","+Math.round(150+p.wet*75)+")",u(a,p,v,g,2.5+1),a.fill()}r.filter="blur("+Math.round(l*.14)+"px)",r.fillStyle="#fff";for(const p of h)for(const v of[-s,0,s])for(const g of[-s,0,s])u(r,p,v,g,l*.12),r.fill();r.filter="none";const f=n.getImageData(0,0,s,s),d=f.data;for(let p=0;p<d.length;p+=4){const v=(e()-.5)*16;d[p]+=v,d[p+1]+=v,d[p+2]+=v}return n.putImageData(f,0,0),{map:qn(t),normalMap:qn(lM(i,2.6),{srgb:!1}),roughnessMap:qn(o,{srgb:!1})}}function uM(s=256){const e=To(11),[t,n]=Dn(s);n.fillStyle="#5a5a5a",n.fillRect(0,0,s,s);const i=6,r=s/i;for(let a=0;a<i;a++){let c=a%2*r-r;for(;c<s+r;){const l=r*(1.4+e()*.8),h=150+e()*60;n.fillStyle="rgb("+h+","+h+","+h+")";for(const u of[-s,0,s])n.fillRect(c+2+u,a*r+2,l-4,r-4);c+=l}}const o=n.getImageData(0,0,s,s);for(let a=0;a<o.data.length;a+=4){const c=(e()-.5)*30;o.data[a]+=c,o.data[a+1]+=c,o.data[a+2]+=c}return n.putImageData(o,0,0),qn(t,{srgb:!1})}function fM(s=256){const e=To(5),[t,n]=Dn(s);n.fillStyle="#404040",n.fillRect(0,0,s,s);const i=8,r=s/i,o=s/8;for(let a=0;a<i;a++)for(let c=-1;c<9;c++){const l=c*o+a%2*o/2,h=140+e()*70,u=n.createLinearGradient(0,a*r,0,a*r+r);u.addColorStop(0,"rgb("+h+","+h+","+h+")"),u.addColorStop(1,"rgb("+h*.55+","+h*.55+","+h*.55+")"),n.fillStyle=u,n.beginPath(),n.moveTo(l+2,a*r),n.lineTo(l+o-2,a*r),n.lineTo(l+o-2,a*r+r*.7),n.quadraticCurveTo(l+o/2,a*r+r*1.1,l+2,a*r+r*.7),n.fill()}return qn(t,{srgb:!1})}function Ef(s=256,e=[30,34,26]){const t=To(3),[n,i]=Dn(s),r=i.createImageData(s,s),o=r.data;for(let a=0;a<s;a++)for(let c=0;c<s;c++){const l=Math.sin(c*.11)*Math.sin(a*.13)*6+(t()-.5)*26,h=(a*s+c)*4;o[h]=e[0]+l,o[h+1]=e[1]+l,o[h+2]=e[2]+l*.8,o[h+3]=255}i.putImageData(r,0,0);for(let a=0;a<260;a++)i.fillStyle="rgba("+(t()<.5?"60,70,40":"20,16,22")+","+(.25+t()*.3)+")",i.beginPath(),i.arc(t()*s,t()*s,1+t()*5,0,7),i.fill();return qn(n)}function dM(){const[s,e]=Dn(64,256);for(let t=0;t<4;t++)e.fillStyle=t%2?"#e8dccd":"#a3122b",e.fillRect(0,t*64,64,64);return e.fillStyle="rgba(0,0,0,0.25)",e.fillRect(0,0,6,256),e.fillRect(58,0,6,256),qn(s)}function sp(s="#ffb070",e=128){const[t,n]=Dn(e),i=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return i.addColorStop(0,s),i.addColorStop(.25,s+"aa"),i.addColorStop(1,s+"00"),n.fillStyle=i,n.fillRect(0,0,e,e),qn(t,{repeat:!1})}function Oa(s=64){const[e,t]=Dn(s),n=t.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,s,s),qn(e,{repeat:!1,srgb:!1})}function pM(s=512){const e=To(9),[t,n]=Dn(s),i=s/2,r=n.createRadialGradient(i*.8,i*.75,i*.1,i,i,i);r.addColorStop(0,"#ffd2c8"),r.addColorStop(.45,"#ff6a64"),r.addColorStop(.85,"#c01a2c"),r.addColorStop(1,"#7a0a1c"),n.fillStyle=r,n.beginPath(),n.arc(i,i,i-2,0,7),n.fill(),n.save(),n.beginPath(),n.arc(i,i,i-2,0,7),n.clip();for(let o=0;o<46;o++){const a=e()*s,c=e()*s,l=6+e()*42,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,"rgba(90,0,20,0.35)"),h.addColorStop(.8,"rgba(120,10,30,0.18)"),h.addColorStop(1,"rgba(255,190,180,0.12)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,7),n.fill()}for(let o=0;o<7;o++)n.fillStyle="rgba(110,8,30,0.18)",n.beginPath(),n.ellipse(s*(.3+e()*.4),s*(.3+e()*.4),40+e()*70,30+e()*50,e()*3,0,7),n.fill();return n.restore(),qn(t,{repeat:!1})}function mM(s=512){const[e,t]=Dn(s),n=s/2;t.fillStyle="#000",t.fillRect(0,0,s,s);const i=["#ff2448","#b24dff","#ff9a3c","#5a3cff","#ff4fa0","#ffd27a"];for(let r=0;r<3;r++){const o=[8,16,16][r],a=[n*.18,n*.42,n*.7][r],c=[n*.42,n*.7,n*.96][r];for(let l=0;l<o;l++){const h=l/o*Math.PI*2,u=(l+1)/o*Math.PI*2;t.fillStyle=i[(l+r*2)%i.length],t.beginPath(),t.arc(n,n,c-6,h+.03,u-.03),t.arc(n,n,a+6,u-.03,h+.03,!0),t.closePath(),t.fill()}}t.fillStyle="#ffd27a",t.beginPath(),t.arc(n,n,n*.14,0,7),t.fill(),t.strokeStyle="#0a0608",t.lineWidth=10;for(const r of[.18,.42,.7,.97])t.beginPath(),t.arc(n,n,n*r,0,7),t.stroke();return qn(e,{repeat:!1})}function Af(s=64,e=160,t="#ff8a3c"){const[n,i]=Dn(s,e);return i.fillStyle="#000",i.fillRect(0,0,s,e),i.fillStyle=t,i.beginPath(),i.moveTo(6,e-4),i.lineTo(6,e*.35),i.quadraticCurveTo(6,6,s/2,4),i.quadraticCurveTo(s-6,6,s-6,e*.35),i.lineTo(s-6,e-4),i.fill(),i.strokeStyle="#000",i.lineWidth=4,i.beginPath(),i.moveTo(s/2,10),i.lineTo(s/2,e),i.moveTo(6,e*.6),i.lineTo(s-6,e*.6),i.stroke(),qn(n,{repeat:!1})}function Eo(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new vt;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Rf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const p=Rf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Rf(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new St(o,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Cf(s,e){if(e===o0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Zl||e===yd){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Zl)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}let ar=null;const Ba={stone:null,tile:null};function gM(s,e){Ba.stone=s,Ba.tile=e,ar&&(ar.userData.u.tStone.value=s,ar.userData.u.tTile.value=e)}function rp({side:s=di,envMapIntensity:e=1.25}={}){const t=new lt({vertexColors:!0,roughness:1,metalness:0,side:s,envMapIntensity:e}),n={tStone:{value:Ba.stone},tTile:{value:Ba.tile}};return t.userData.u=n,t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 pbr; varying vec4 vPbr; varying vec3 vWP; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPbr = pbr;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vec4 wpX = modelMatrix * vec4(transformed, 1.0); vWP = wpX.xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vPbr; varying vec3 vWP; varying vec3 vWN; uniform sampler2D tStone; uniform sampler2D tTile;
float triS(sampler2D t, vec3 p, vec3 n, float sc){ vec3 w = pow(abs(n), vec3(4.0)); w /= max(w.x+w.y+w.z, 1e-4); return texture2D(t, p.zy*sc).r*w.x + texture2D(t, p.xz*sc).r*w.y + texture2D(t, p.xy*sc).r*w.z; }`).replace("#include <color_fragment>",`#include <color_fragment>
float emV = vPbr.z; vec3 emCol = diffuseColor.rgb; if (emV > 0.0) diffuseColor.rgb *= 0.08;
float dV = 1.0; if (vPbr.w > 0.5 && vPbr.w < 1.5) dV = triS(tStone, vWP, vWN, 0.32); else if (vPbr.w > 1.5) dV = triS(tTile, vWP, vWN, 0.5);
diffuseColor.rgb *= mix(1.0, dV * 1.35, step(0.5, vPbr.w));`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vPbr.x * mix(1.0, 0.75 + dV * 0.4, step(0.5, vPbr.w));").replace("#include <metalnessmap_fragment>","float metalnessFactor = vPbr.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += emCol * emV;`)},t}function Kh(){return ar||(ar=rp()),ar}let kc=null;function vM(){return kc||(kc=rp({side:Wt})),kc}const Gr=new ze;function Ci(s,e){const t=s.material;let n=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(const u of Object.keys(n.attributes))u!=="position"&&u!=="normal"&&n.deleteAttribute(u);if(n.applyMatrix4(e),e.determinant()<0){const u=n.attributes.position.array,f=n.attributes.normal.array;for(let d=0;d<u.length;d+=9)for(let p=0;p<3;p++){const v=u[d+3+p];u[d+3+p]=u[d+6+p],u[d+6+p]=v;const g=f[d+3+p];f[d+3+p]=f[d+6+p],f[d+6+p]=g}}const i=n.attributes.position.count,r=new Float32Array(i*3),o=new Float32Array(i*4);let a=0,c=t.roughness??.6,l=t.metalness??0;t.emissive&&t.emissiveIntensity>0&&t.emissive.r+t.emissive.g+t.emissive.b>.01?(Gr.copy(t.emissive),a=t.emissiveIntensity):Gr.copy(t.color||new ze(1,1,1)),t.clearcoat&&(c*=.7);const h=t.userData?.detail??0;for(let u=0;u<i;u++)r[u*3]=Gr.r,r[u*3+1]=Gr.g,r[u*3+2]=Gr.b,o[u*4]=c,o[u*4+1]=l,o[u*4+2]=a,o[u*4+3]=h;return n.setAttribute("color",new St(r,3)),n.setAttribute("pbr",new St(o,4)),n}const _M=s=>s.isMesh&&!s.isSkinnedMesh&&!s.isInstancedMesh&&!s.material.map&&!s.material.transparent&&!s.material.bumpMap&&s.material.side!==Wt&&!s.userData.noBake;function Ja(s,e=()=>!1){s.updateMatrixWorld(!0);const t=new Map,n=[],i=r=>{let o=r.parent;for(;o&&o!==s&&!e(o);)o=o.parent;return o||s};s.traverse(r=>{if(!_M(r))return;const o=i(r),a=new Ge().copy(o.matrixWorld).invert(),c=new Ge().multiplyMatrices(a,r.matrixWorld);t.has(o)||t.set(o,[]),t.get(o).push(Ci(r,c)),n.push(r)});for(const r of n)r.parent.remove(r);for(const[r,o]of t){const a=Eo(o,!1);if(!a)continue;const c=new Se(a,Kh());c.castShadow=!0,c.receiveShadow=!0,c.name="baked",r.add(c)}return s}class op extends Rr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new DM(t)}),this.register(function(t){return new NM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new RM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new LM(t)}),this.register(function(t){return new IM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new FM(t)}),this.register(function(t){return new OM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=to.extractUrlBase(e);o=to.resolveURL(l,this.path)}else o=to.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Jd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ap){try{o[pt.KHR_BINARY_GLTF]=new BM(e)}catch(u){i&&i(u);return}r=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new JM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:o[u]=new MM;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[u]=new zM(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[u]=new kM;break;case pt.KHR_MESH_QUANTIZATION:o[u]=new VM;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function xM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yM{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new ze(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],_n);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ih(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new hg(h),l.distance=u;break;case"spot":l=new ba(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),oi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class MM{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){const i=[];e.color=new ze(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],_n),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(i)}}class SM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class bM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(r)}}class wM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class TM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class EM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],_n)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,It)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class AM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class RM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(a[0],a[1],a[2],_n),Promise.all(r)}}class CM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class PM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(a[0],a[1],a[2],_n),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,It)),Promise.all(r)}}class IM{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class LM{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class DM{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class NM{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class UM{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class FM{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class OM{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const p of u){const v=new Ge,g=new I,m=new en,S=new I(1,1,1),x=new Nh(p.geometry,p.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,_),c.SCALE&&S.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,v.compose(g,m,S));for(const _ in c)if(_==="_COLOR_0"){const w=c[_];x.instanceColor=new Ql(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,c[_]);Rt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const ap="glTF",Wr=12,Pf={JSON:1313821514,BIN:5130562};class BM{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Wr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ap)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Wr,r=new DataView(e,Wr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Pf.JSON){const l=new Uint8Array(e,Wr+o,a);this.content=n.decode(l)}else if(c===Pf.BIN){const l=Wr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class zM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=oh[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=oh[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=cr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const v=d.attributes[p],g=c[p];g!==void 0&&(v.normalized=g)}u(d)},a,l,_n,f)})})}}class kM{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class VM{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}}class cp extends wo{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,v=p-l,g=-2*d+3*f,m=d-f,S=1-g,x=m-f+u;for(let _=0;_!==a;_++){const w=o[v+_+a],b=o[v+_+c]*h,T=o[p+_+a],C=o[p+_]*h;r[_]=S*w+x*b+g*T+m*C}return r}}const HM=new en;class GM extends cp{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return HM.fromArray(r).normalize().toArray(r),r}}const zn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},If={9728:vn,9729:Ln,9984:fd,9985:_a,9986:qr,9987:li},Lf={33071:Qi,33648:Pa,10497:As},Vc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},oh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},WM={CUBICSPLINE:void 0,LINEAR:uo,STEP:ho},Hc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function XM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new lt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),s.DefaultMaterial}function ls(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function oi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function jM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function YM(s){let e;const t=s.extensions&&s.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gc(t.attributes):e=s.indices+":"+Gc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Gc(s.targets[n]);return e}function Gc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ah(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function KM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const ZM=new Ge;class JM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ag(this.options.manager):this.textureLoader=new fg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ls(r,a,i),oi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(to.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Vc[i.type],a=cr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new St(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Vc[i.type],l=cr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,g;if(d&&d!==u){const m=Math.floor(f/d),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let x=t.cache.get(S);x||(v=new l(a,m*d,i.count*d/h),x=new Dd(v,d/h),t.cache.add(S,x)),g=new go(x,c,f%d/h,p)}else a===null?v=new l(i.count*c):v=new l(a,f,i.count*c),g=new St(v,c,p);if(i.sparse!==void 0){const m=Vc.SCALAR,S=cr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,w=new S(o[1],x,i.sparse.count*m),b=new l(o[2],_,i.sparse.count*c);a!==null&&(g=new St(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,C=w.length;T<C;T++){const y=w[T];if(g.setX(y,b[T*c]),c>=2&&g.setY(y,b[T*c+1]),c>=3&&g.setZ(y,b[T*c+2]),c>=4&&g.setW(y,b[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=If[f.magFilter]||Ln,h.minFilter=If[f.minFilter]||li,h.wrapS=Lf[f.wrapS]||As,h.wrapT=Lf[f.wrapT]||As,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==vn&&h.minFilter!==Ln,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(v){const g=new Yt(v);g.needsUpdate=!0,f(g)}),t.load(to.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),oi(u,o),u.userData.mimeType=o.mimeType||KM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new rr,ti.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Od,ti.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return lt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){const u=i[pt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new ze(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],_n),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,It)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wt);const h=r.alphaMode||Hc.OPAQUE;if(h===Hc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Hc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==jt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==jt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==jt){const u=r.emissiveFactor;a.emissive=new ze().setRGB(u[0],u[1],u[2],_n)}return r.emissiveTexture!==void 0&&o!==jt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),oi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ls(i,u,r),u})}createUniqueName(e){const t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Df(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=YM(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Df(new vt,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?XM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const v=h[d],g=o[d];let m;const S=l[d];if(g.mode===zn.TRIANGLES||g.mode===zn.TRIANGLE_STRIP||g.mode===zn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new rm(v,S):new Se(v,S),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===zn.TRIANGLE_STRIP?m.geometry=Cf(m.geometry,yd):g.mode===zn.TRIANGLE_FAN&&(m.geometry=Cf(m.geometry,Zl));else if(g.mode===zn.LINES)m=new um(v,S);else if(g.mode===zn.LINE_STRIP)m=new Fh(v,S);else if(g.mode===zn.LINE_LOOP)m=new fm(v,S);else if(g.mode===zn.POINTS)m=new or(v,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&jM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),oi(m,r),g.extensions&&ls(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ls(i,u[0],r),u[0];const f=new st;r.extensions&&ls(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(bd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ka(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),oi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Ge;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Dh(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],p=i.samplers[d.sampler],v=d.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,S=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",S)),l.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let x=0,_=f.length;x<_;x++){const w=f[x],b=d[x],T=p[x],C=v[x],y=g[x];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const M=n._createAnimationTracks(w,b,T,C,y);if(M)for(let A=0;A<M.length;A++)m.push(M[A])}const S=new eg(r,void 0,m);return oi(S,i),S})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ZM)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Ud:l.length>1?h=new st:l.length===1?h=l[0]:h=new Rt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),oi(h,r),r.extensions&&ls(n,h,r),r.matrix!==void 0){const u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new st;n.name&&(r.name=i.createUniqueName(n.name)),oi(r,n),n.extensions&&ls(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof ti||f instanceof Yt)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];qi[r.path]===qi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(qi[r.path]){case qi.weights:l=xr;break;case qi.rotation:l=yr;break;case qi.translation:case qi.scale:l=Mr;break;default:switch(n.itemSize){case 1:l=xr;break;case 2:case 3:default:l=Mr;break}break}const h=i.interpolation!==void 0?WM[i.interpolation]:uo,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+qi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ah(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof yr?GM:cp;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $M(s,e,t){const n=e.attributes,i=new Bi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){const h=ah(cr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=ah(cr[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new mi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Df(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=oh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return gt.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),oi(s,e),$M(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?qM(s,e.targets,t):s})}const QM=new op,Wc=new Map;function e1(s){if(Wc.has(s))return Wc.get(s);const e=document.createElement("canvas");e.width=s.width,e.height=s.height;const t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(s,0,0);const n={w:e.width,h:e.height,data:t.getImageData(0,0,e.width,e.height).data};return Wc.set(s,n),n}const Xc=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4));async function t1(s,{tint:e,rough:t=.8,metal:n=0,detail:i=0,emissiveMatch:r}={}){const o=await QM.loadAsync(s);o.scene.updateMatrixWorld(!0);const a=[];o.scene.traverse(l=>{if(!l.isMesh)return;let h=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();h.applyMatrix4(l.matrixWorld);const u=h.attributes.position.count,f=new Float32Array(u*3),d=new Float32Array(u*4),p=l.material,v=p.map&&p.map.image?e1(p.map.image):null,g=h.attributes.uv,m=p.color||new ze(1,1,1);for(let S=0;S<u;S++){let x=m.r,_=m.g,w=m.b;if(v&&g){const T=Math.min(v.w-1,Math.max(0,Math.floor((g.getX(S)%1+1)%1*v.w))),y=(Math.min(v.h-1,Math.max(0,Math.floor((g.getY(S)%1+1)%1*v.h)))*v.w+T)*4;x*=Xc(v.data[y]),_*=Xc(v.data[y+1]),w*=Xc(v.data[y+2])}let b=0;r&&r(x,_,w,p.name)&&(b=2.2),e&&!b&&([x,_,w]=e(x,_,w,p.name)),f[S*3]=x,f[S*3+1]=_,f[S*3+2]=w,d[S*4]=t,d[S*4+1]=n,d[S*4+2]=b,d[S*4+3]=i}for(const S of Object.keys(h.attributes))S!=="position"&&S!=="normal"&&h.deleteAttribute(S);h.setAttribute("color",new St(f,3)),h.setAttribute("pbr",new St(d,4)),a.push(h)});const c=Eo(a,!1);return c.computeBoundingBox(),{geo:c,size:c.boundingBox.getSize(new I),minY:c.boundingBox.min.y}}class Nf{constructor(e=140){this.cell=e,this.chunks=new Map,this.count=0}addGeo(e,t){const n=new I().setFromMatrixPosition(t),i=Math.floor(n.x/this.cell)+","+Math.floor(n.z/this.cell);this.chunks.has(i)||this.chunks.set(i,[]);const r=e.clone();if(r.applyMatrix4(t),t.determinant()<0){const o=r.attributes.position.array,a=r.attributes.normal.array;for(let c=0;c<o.length;c+=9)for(let l=0;l<3;l++){let h=o[c+3+l];o[c+3+l]=o[c+6+l],o[c+6+l]=h,h=a[c+3+l],a[c+3+l]=a[c+6+l],a[c+6+l]=h}}this.chunks.get(i).push(r),this.count++}add(e,t,n,i,r=0,o=1,a){const c=new Ge().compose(new I(t,n,i),new en().setFromEuler(new Nn(a?.rx||0,r,a?.rz||0)),typeof o=="number"?new I(o,o,o):o);this.addGeo(e.geo,c)}build(e,{castShadow:t=!1,material:n}={}){const i=[];for(const r of this.chunks.values()){const o=Eo(r,!1);if(!o)continue;o.computeBoundingSphere();const a=new Se(o,n||Kh());a.castShadow=t,a.receiveShadow=!0,a.matrixAutoUpdate=!1,e.add(a),i.push(a);for(const c of r)c.dispose()}return this.chunks.clear(),i}}function Yi(s,e=28,t={}){const n=[],i=[],r=e;for(const c of s){const l=c.n??3;for(let h=0;h<r;h++){const u=h/r*Math.PI*2,f=Math.cos(u),d=Math.sin(u);let p=Math.sign(f)*Math.pow(Math.abs(f),2/l)*c.w,v=Math.sign(d)*Math.pow(Math.abs(d),2/l)*c.h;v<0&&c.bot&&(v*=1-c.bot),v>0&&c.top&&(v*=1+c.top*(1-Math.abs(f))),n.push(p+(c.x||0),v+c.y,c.z)}}for(let c=0;c<s.length-1;c++)for(let l=0;l<r;l++){const h=c*r+l,u=c*r+(l+1)%r,f=(c+1)*r+l,d=(c+1)*r+(l+1)%r;i.push(h,f,u,u,f,d)}if(t.caps!==!1){const c=(l,h)=>{const u=s[l],f=n.length/3;n.push(u.x||0,u.y,u.z);for(let d=0;d<r;d++){const p=l*r+d,v=l*r+(d+1)%r;h?i.push(f,p,v):i.push(f,v,p)}};c(0,s[0].z<s[s.length-1].z),c(s.length-1,!(s[0].z<s[s.length-1].z))}const a=new vt;return a.setAttribute("position",new qe(n,3)),a.setIndex(i),a.computeVertexNormals(),a}function Ki(s,e=4){const t=[],n=Object.keys(s[0]),i=r=>s[Math.max(0,Math.min(s.length-1,r))];for(let r=0;r<s.length-1;r++)for(let o=0;o<e;o++){const a=o/e,c={};for(const l of n){const h=i(r-1)[l]??s[r][l],u=s[r][l],f=i(r+1)[l]??u,d=i(r+2)[l]??f,p=a*a,v=p*a;c[l]=.5*(2*u+(-h+f)*a+(2*h-5*u+4*f-d)*p+(-h+3*u-3*f+d)*v)}t.push(c)}return t.push({...s[s.length-1]}),t}function Uf(s,e=32){return new Hh(s.map(([t,n])=>new he(t,n)),e)}function Pi(s,e,t=40,n=8,i=!1){const r=new Vh(s.map(o=>new I(...o)),i);return new Wh(r,t,e,n,i)}function no(s,e,t=.01,n=12,i=[]){const r=new _i;s.forEach(([a,c],l)=>l?r.lineTo(a,c):r.moveTo(a,c));for(const a of i){const c=new Fa;a.forEach(([l,h],u)=>u?c.lineTo(l,h):c.moveTo(l,h)),r.holes.push(c)}const o=new zi(r,{depth:e,bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelSegments:3,curveSegments:n});return o.translate(0,0,-e/2),o.computeVertexNormals(),o}function io(s,e,t=.01,n=16){const i=new zi(s,{depth:e,bevelEnabled:t>0,bevelThickness:t,bevelSize:t*.8,bevelSegments:3,curveSegments:n});return i.translate(0,0,-e/2),i.computeVertexNormals(),i}function ae(s,e,t,n,i,r){const o=new Se(s,e);return n&&o.position.set(...n),i&&o.rotation.set(...i),r&&(typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r)),o.castShadow=!0,o.receiveShadow=!0,t&&t.add(o),o}const ji=(s,e=.85,t=0,n=0)=>{const i=new lt({color:s,roughness:e,metalness:t});return i.userData.detail=n,i},ca=(s,e=2.5)=>new lt({color:0,emissive:s,emissiveIntensity:e}),Je={stone:ji(6972528,.85,0,1),stoneDark:ji(4341064,.9,0,1),roof:ji(2762547,.7,.15,2),roofCopper:ji(3099208,.6,.4,2),iron:ji(1578524,.45,.7),gold:ji(16762976,.3,1),wood:ji(2759188,.8),plaster:ji(4866120,.9,0,1),warm:ca(16752704,2.4),crimson:ca(16719936,2.6),purple:ca(10502399,2.2),candle:ca(16765056,3)};function Ff(s,e,t){const n=new _i;n.moveTo(-s/2,0),n.lineTo(s/2,0),n.lineTo(0,t),n.closePath();const i=new zi(n,{depth:e,bevelEnabled:!1});return i.translate(0,0,-e/2),i}function so(s,e,t=0){const n=new _i;return n.moveTo(-s/2,0),n.lineTo(-s/2,e*.55),n.quadraticCurveTo(-s/2,e*.95,0,e),n.quadraticCurveTo(s/2,e*.95,s/2,e*.55),n.lineTo(s/2,0),n.closePath(),n}function ch(s,e,t=8){return new Tn(s,e,t,1)}function Ta(s,e,t,n,i=1){ae(new nt(.9*i,2.2*i,.9*i),Je.stone,s,[e,t+1.1*i,n]),ae(ch(.62*i,3.2*i,4),Je.stone,s,[e,t+2.2*i+1.6*i,n],[0,Math.PI/4,0]),ae(new Xt(.16*i,6,4),Je.gold,s,[e,t+5.5*i,n])}function n1(){const s=new st,e=[],t=(n,i,r,o,a,c,l=0)=>e.push({tex:n,w:i,h:r,pos:[o,a,c],ry:l});ae(new nt(22,26,64),Je.stone,s,[0,13,-32]),ae(Ff(23.5,64.5,14),Je.roof,s,[0,26,-32]);for(const n of[-1,1]){ae(new nt(8,14,60),Je.stone,s,[n*15,7,-32]),ae(new nt(9,.8,61),Je.roof,s,[n*15.2,15.3,-32],[0,0,n*-.38]);for(let i=0;i<7;i++){const r=-6-i*8.6;ae(new nt(2,18,2.6),Je.stone,s,[n*20,9,r]),Ta(s,n*20,18,r,.8),ae(Pi([[n*20,15,r],[n*17,21,r],[n*13.5,23.5,r],[n*11,24,r]],.55,10,5),Je.stone,s),i<6&&(t(null,2.4,6.5,n*19.05,6.5,r-4.3,n*Math.PI/2),t(null,2.2,7,n*11.05,19,r-4.3,n*Math.PI/2))}}ae(new At(11,11,26,16,1,!1,Math.PI/2,Math.PI),Je.stone,s,[0,13,-64]),ae(new Tn(11.6,12,16,1,!1,Math.PI/2,Math.PI),Je.roof,s,[0,32,-64]),ae(new At(4.2,4.6,10,8),Je.stone,s,[0,37,-40]),ae(ch(4.4,36,8),Je.roofCopper,s,[0,60,-40],[0,Math.PI/8,0]),ae(new Xt(.6,8,6),Je.gold,s,[0,78.4,-40]),ae(new nt(24,34,6),Je.stone,s,[0,17,1]),ae(Ff(24,6,10),Je.stone,s,[0,34,1]),Ta(s,0,43.5,1,1);for(let n=0;n<4;n++)ae(io(so(9-n*1.3,13-n*1.4),.9,.1,8),n%2?Je.stoneDark:Je.stone,s,[0,0,4.1+.25-n*.5]);ae(new Gh(so(4.8,8.4)),Je.warm,s,[0,0,2.6]),ae(new on(6.3,.7,8,40),Je.stone,s,[0,22,4.2]),t("rose",12.4,12.4,0,22,4.1,0);for(let n=-4;n<=4;n++)ae(io(so(1.6,3.2),.6,.05,6),Je.stoneDark,s,[n*2.3,30.5,4.1]);for(const n of[-1,1]){const i=n*15.5;ae(new nt(11,46,11),Je.stone,s,[i,23,0]);for(const[r,o]of[[-5.5,5.5],[5.5,5.5],[-5.5,-5.5],[5.5,-5.5]])ae(new nt(1.8,46,1.8),Je.stone,s,[i+r,23,o]),Ta(s,i+r,46,o,1.1);for(const[r,o,a]of[[0,5.55,0],[n*5.55,0,n*Math.PI/2]])t(null,2.4,9,i+r,37,o,a),t(null,2,6,i+r+0,22,o+0,a);ae(new At(4.6,5.4,4,8),Je.stone,s,[i,48,0],[0,Math.PI/8,0]),ae(ch(5.2,30,8),Je.roof,s,[i,65,0],[0,Math.PI/8,0]),ae(new Xt(.55,8,6),Je.gold,s,[i,80.3,0]),ae(new nt(.25,3.2,.25),Je.gold,s,[i,82,0]),ae(new nt(1.6,.25,.25),Je.gold,s,[i,82.5,0])}for(let n=0;n<4;n++)ae(new nt(30-n*2,.5,4-n*.6),Je.stoneDark,s,[0,.25+n*.5,6+1.8-n*.6]);return{group:s,glass:e}}function i1(s,e){const t=new st,n=new jt({map:Af(64,160,"#ff7a3c"),color:new ze(2.2,1.6,1.4),fog:!0}),i=new jt({map:Af(64,160,"#ff2448"),color:new ze(2.2,1.4,1.6),fog:!0}),r=new jt({map:mM(),color:new ze(2.4,2,2.2),fog:!0});let o=0;for(const a of s){const c=new Se(new Vt(a.w,a.h),a.tex==="rose"?r:o++%3?n:i);a.tex==="rose"&&(c.geometry=new ws(a.w/2,40)),c.position.set(...a.pos),c.rotation.y=a.ry,c.position.applyMatrix4(e),c.rotation.y+=Math.atan2(e.elements[8],e.elements[10]),t.add(c)}return t}function Of(s,e){const t=new st,n=s/2+1.6;for(const d of[-1,1])ae(new nt(2.4,13,2.4),Je.stone,t,[d*n,6.5,0]),ae(new nt(3.2,1.2,3.2),Je.stoneDark,t,[d*n,.6,0]),Ta(t,d*n,13,0,1),ae(new nt(.2,.2,1.4),Je.iron,t,[d*(n-1.3),8,.9]),ae(new nt(.6,.9,.6),Je.warm,t,[d*(n-1.3),7.4,1.5]);const i=so(n*2+2.4,17),r=so(n*2-2.4,15);i.holes.push(new Fa(r.getPoints(24))),ae(new zi(i,{depth:1.6,bevelEnabled:!1,curveSegments:24}),Je.stone,t,[0,0,-.8]);const o=r.getPoints(40).filter(d=>d.y>8).map(d=>[d.x,d.y+.15,.9]);o.length>2&&ae(Pi(o,.12,60,5),Je.crimson,t);const a=document.createElement("canvas");a.width=1024,a.height=192;const c=a.getContext("2d"),l=c.createLinearGradient(0,0,0,192);l.addColorStop(0,"#2a0712"),l.addColorStop(1,"#12030a"),c.fillStyle=l,c.fillRect(0,0,1024,192),c.fillStyle="#ff2d55",c.fillRect(0,0,1024,8),c.fillRect(0,184,1024,8);for(let d=0;d<32;d++)c.fillStyle=d%2?"#f2e6d8":"#111",c.fillRect(d*32,150,32,16),c.fillStyle=d%2?"#111":"#f2e6d8",c.fillRect(d*32,166,32,16);c.font="600 92px Cinzel, Georgia, serif",c.textAlign="center",c.textBaseline="middle",c.fillStyle="#ffe9ee",c.shadowColor="#ff2d55",c.shadowBlur=24,c.fillText(e,512,78);const h=new gi(a);h.colorSpace=It,h.anisotropy=8;const u=new Se(new Vt(n*1.5,n*1.5*192/1024),new lt({map:h,emissive:16777215,emissiveMap:h,emissiveIntensity:.55,roughness:.8,side:Wt}));u.position.set(0,11.2,.95),t.add(u);const f=u.clone();return f.rotation.y=Math.PI,f.position.z=-.95,t.add(f),t}function s1(){const s=new st;return ae(new At(.32,.42,.6,8),Je.iron,s,[0,.3,0]),ae(new At(.09,.13,5.4,8),Je.iron,s,[0,3.2,0]),ae(new on(.5,.05,5,16,Math.PI),Je.iron,s,[.5,5.6,0],[0,0,0]),ae(new At(.02,.02,.5,4),Je.iron,s,[1,5.35,0]),ae(new At(.34,.22,.14,6),Je.iron,s,[1,5.05,0]),ae(new At(.26,.2,.62,6),Je.warm,s,[1,4.66,0]),ae(new Tn(.38,.4,6),Je.iron,s,[1,5.3,0]),ae(new At(.16,.24,.12,6),Je.iron,s,[1,4.3,0]),s.userData.light=new I(1,4.66,0),s}function r1(s=16){const e=new st;ae(new At(3.4,3.8,s,10),Je.stone,e,[0,s/2,0]);for(let t=0;t<10;t++){const n=t/10*Math.PI*2;ae(new nt(1.2,1.4,1),Je.stone,e,[Math.cos(n)*3.6,s+.7,Math.sin(n)*3.6],[0,-n,0])}return ae(new Tn(4,7,10),Je.roof,e,[0,s+4.5,0]),ae(new nt(.9,2,.3),Je.warm,e,[0,s*.65,3.6]),e}function o1(){const s=document.createElement("canvas");s.width=128,s.height=320;const e=s.getContext("2d");e.fillStyle="#7a0a1e",e.fillRect(0,0,128,320),e.beginPath(),e.moveTo(0,280),e.lineTo(64,320),e.lineTo(128,280),e.lineTo(128,330),e.lineTo(0,330),e.closePath(),e.globalCompositeOperation="destination-out",e.fill(),e.globalCompositeOperation="source-over",e.fillStyle="#ffd27a",e.fillRect(0,0,128,10),e.fillRect(8,0,6,280),e.fillRect(114,0,6,280),e.fillStyle="#120308",e.translate(64,140),e.beginPath(),e.moveTo(0,-12),e.bezierCurveTo(-20,-30,-44,-24,-54,-6),e.quadraticCurveTo(-40,-8,-36,6),e.quadraticCurveTo(-26,-2,-18,8),e.quadraticCurveTo(-8,4,0,22),e.quadraticCurveTo(8,4,18,8),e.quadraticCurveTo(26,-2,36,6),e.quadraticCurveTo(40,-8,54,-6),e.bezierCurveTo(44,-24,20,-30,0,-12),e.fill();const t=new gi(s);return t.colorSpace=It,t}const hn=(s,e=.85,t=0,n=0)=>{const i=new lt({color:s,roughness:e,metalness:t});return i.userData.detail=n,i},la=(s,e)=>new lt({color:0,emissive:s,emissiveIntensity:e}),Ye={stone:hn(6248807,.9,0,1),trim:hn(8090754,.85,0,1),dark:hn(3880514,.9,0,1),plaster:[hn(9076082,.95),hn(7169136,.95),hn(8020578,.95),hn(6183528,.95),hn(8747624,.95)],timber:hn(2233615,.8),timber2:hn(3087636,.75),roof:[hn(2827826,.7,.1,2),hn(3810856,.7,.1,2),hn(2437178,.65,.15,2)],iron:hn(1315352,.4,.8),pot:hn(5911592,.85),glassDark:hn(856088,.15,.5),warm:la(16754250,2),warm2:la(16760944,1.8),crimson:la(16724048,2.2),lantern:la(16765562,3.2)};function $e(s,e,t,n,i,r,o,a,c=0,l=0,h=0){const u=new Se(new nt(e,t,n),i);return u.position.set(r,o,a),u.rotation.set(c,l,h),s.add(u),u}function Zn(s,e,t,n,i,r,o,a,c=.16){const l=n-e,h=i-t,u=Math.hypot(l,h);return $e(s,u+o*.3,o,c,a,(e+n)/2,(t+i)/2,r,0,0,Math.atan2(h,l))}function a1(s,e){const t=new _i;return t.moveTo(-s/2,0),t.lineTo(-s/2,e-s*.55),t.quadraticCurveTo(-s/2,e-s*.08,0,e),t.quadraticCurveTo(s/2,e-s*.08,s/2,e-s*.55),t.lineTo(s/2,0),t.closePath(),t}function ha(s,e,t,n,i,r,o,a){const c=new zi(a1(e,t),{depth:n,bevelEnabled:!1,curveSegments:5}),l=new Se(c,i);return l.position.set(r,o,a),s.add(l),l}function qc(s,e,t,n,i,r,o,a,c=0){const l=new _i;l.moveTo(-e/2,0),l.lineTo(e/2,0),l.lineTo(0,t),l.closePath();const h=new Se(new zi(l,{depth:n,bevelEnabled:!1}),i);return h.position.set(r,o,a),h.rotation.y=c,s.add(h),h}function $s(s,e,t,n,i,r,o,a,c={}){const l=Ye.timber2;if($e(s,r,o,.06,a?e()<.15?Ye.crimson:e()<.5?Ye.warm:Ye.warm2:Ye.glassDark,t,n,i-.02),$e(s,r+.2,.12,.14,l,t,n+o/2+.04,i),$e(s,r+.26,.12,.22,l,t,n-o/2-.05,i+.03),$e(s,.1,o+.1,.14,l,t-r/2-.04,n,i),$e(s,.1,o+.1,.14,l,t+r/2+.04,n,i),$e(s,.06,o,.1,l,t,n,i+.01),$e(s,r,.06,.1,l,t,n+o*.12,i+.01),c.shutters)for(const h of[-1,1]){const u=$e(s,r*.52,o*1.02,.06,c.shutterMat||l,t+h*(r/2+r*.3),n,i+.12,0,h*.35,0);$e(s,r*.5,.05,.08,l,u.position.x,n+o*.25,i+.15,0,h*.35,0),$e(s,r*.5,.05,.08,l,u.position.x,n-o*.25,i+.15,0,h*.35,0)}if(c.box){$e(s,r+.3,.28,.32,Ye.timber,t,n-o/2-.26,i+.2);for(let h=0;h<4;h++)$e(s,.14,.16,.14,h%2?Ye.crimson:Ye.dark,t-r/2+.1+h*(r/3.2),n-o/2-.06,i+.2)}}function jc(s,e,t,n,i,r,o,a=0,c=.45){const l=Math.atan2(r,i),h=Math.hypot(i+c,r+c*Math.tan(l)),u=.26;for(const f of[-1,1]){const d=f*(i+c)/2-f*0,p=n+r/2-c*Math.tan(l)/2+u*.5;t==="z"?$e(s,h,u,o,e,d*1,p,a,0,0,-f*l):$e(s,o,u,h,e,0,p,a+d,f*l,0,0)}return t==="z"?$e(s,.32,.3,o+.05,Ye.dark,0,n+r+.16,a):$e(s,o+.05,.3,.32,Ye.dark,0,n+r+.16,a),l}function Yc(s,e,t,n,i,r){const o=r-i;$e(s,.95,o,.75,Ye.stone,t,i+o/2,n),$e(s,1.15,.18,.95,Ye.trim,t,r+.09,n),$e(s,1.05,.12,.85,Ye.dark,t,r-.35,n);const a=1+(e()<.6?1:0);for(let c=0;c<a;c++){const l=new Se(new At(.13,.17,.55,8),Ye.pot);l.position.set(t+(a>1?(c-.5)*.42:0),r+.45,n),s.add(l)}}function Bf(s,e,t,n){$e(s,.08,.9,.08,Ye.iron,e,t+.45,n);const i=new Se(new Tn(.12,.35,4),Ye.iron);i.position.set(e,t+1,n),s.add(i);const r=new Se(new yo(.11),Ye.iron);r.position.set(e,t+.6,n),s.add(r)}function zf(s,e=8,t=9,n=9){const i=new st;e=Math.max(6.5,e);const r=Ye.plaster[Math.floor(s()*Ye.plaster.length)],o=Ye.roof[Math.floor(s()*Ye.roof.length)],a=3.5,c=n>11?2:1,l=(n-a)/c,h=.55,u=t/2,f=t/2+h;$e(i,e+.3,.45,t+.3,Ye.dark,0,.22,0),$e(i,e,a,t,Ye.stone,0,a/2,0);for(const b of[-1,1])for(let T=0;T<4;T++)$e(i,.5+T%2*.25,.7,.1,Ye.trim,b*(e/2-.3-T%2*.12),.75+T*.82,u+.03);const d=(s()-.5)*e*.25;ha(i,1.9,2.95,.12,Ye.trim,d,.45,u-.02),ha(i,1.45,2.6,.1,Ye.timber,d,.45,u+.02);for(const b of[1.1,2])$e(i,1.2,.07,.06,Ye.iron,d,b,u+.13);$e(i,.14,.14,.06,Ye.iron,d+.42,1.55,u+.14),$e(i,2.2,.22,.7,Ye.dark,d,.11,u+.35);{const b=d+1.35;$e(i,.06,.06,.45,Ye.iron,b,2.75,u+.22);const T=$e(i,.22,.32,.22,Ye.lantern,b,2.5,u+.42);T.userData.glow=!0;const C=new Se(new Tn(.2,.2,4),Ye.iron);C.position.set(b,2.76,u+.42),C.rotation.y=Math.PI/4,i.add(C),$e(i,.26,.04,.26,Ye.iron,b,2.33,u+.42)}for(const b of[-1,1]){const T=b*e*.3+d*.3;if(Math.abs(T-d)<1.8)continue;const C=s()<.75;ha(i,1.6,2.2,.1,Ye.trim,T,.9,u-.01),ha(i,1.25,1.9,.06,C?s()<.2?Ye.crimson:Ye.warm:Ye.glassDark,T,1.05,u+.04);for(let y=-1;y<=1;y++)$e(i,.05,1.7,.05,Ye.iron,T+y*.33,1.95,u+.12);$e(i,1.3,.05,.05,Ye.iron,T,2,u+.12),$e(i,1.8,.16,.36,Ye.trim,T,.93,u+.12)}$e(i,e+.7,.36,.36,Ye.timber,0,a+.02,f-.08);for(let b=-e/2;b<=e/2+.01;b+=e/Math.round(e/.75))$e(i,.2,.2,h+.1,Ye.timber,b,a-.24,u+h/2);$e(i,e+.5,n-a,t+h,r,0,a+(n-a)/2,h/2);const p=Math.max(2,Math.round(e/2.7)),v=(e+.5)/p,g=-(e+.5)/2,m=Ye.timber,S=.2,x=f+.04,_=e>8.6&&s()<.45?Math.floor(p/2):-1;for(let b=0;b<c;b++){const T=a+b*l,C=T+l,y=T+.95;Zn(i,g,T+.14,-g,T+.14,x,.26,m),Zn(i,g,y,-g,y,x,S,m);for(let M=0;M<=p;M++)Zn(i,g+M*v,T,g+M*v,C,x,M===0||M===p?.3:.22,m);for(let M=0;M<p;M++){const A=g+M*v,F=A+v,k=(A+F)/2;if(Zn(i,A+.12,T+.25,F-.12,y-.08,x,.16,m),Zn(i,A+.12,y-.08,F-.12,T+.25,x,.16,m),M===_)continue;const B=Math.min(1.25,v*.48),H=Math.min(1.55,l-1.6);for(const G of[-1,1])Zn(i,k+G*(B/2+.1),y+.1,G>0?F-.1:A+.1,y+.1+(v/2-B/2)*.9,x,.14,m);$s(i,s,k,y+.15+H/2,x+.02,B,H,s()<.62,{shutters:s()<.4,box:b===0&&s()<.25})}for(const M of[-1,1]){const A=M*((e+.5)/2+.04);for(const F of[-t/2,f-.1])$e(i,.16,l,.24,m,A,(T+C)/2,F);$e(i,.14,.2,t+h,m,A,y,h/2),$e(i,.14,.24,t+h,m,A,T+.14,h/2),c1(i,A,T,C,-t/2,f,m)}}if(_>=0){const b=g+(_+.5)*v,T=a+.5,C=Math.min(l-.7,2.4),y=.7;$e(i,v*.9,.25,y+.1,Ye.timber,b,T,x+y/2),$e(i,v*.9,C,y,r,b,T+C/2+.12,x+y/2),$s(i,s,b,T+C/2+.25,x+y+.02,v*.6,C*.62,!0,{});for(const A of[-1,1])$e(i,.18,C,.18,Ye.timber,b+A*v*.45,T+C/2+.12,x+y);const M=new Se(new Tn(v*.68,1.1,4,1),o);M.position.set(b,T+C+.65,x+y/2),M.rotation.y=Math.PI/4,M.scale.set(1,1,(y+.4)/(v*.9)),i.add(M);for(const A of[-1,1])Zn(i,b+A*v*.35,T-.9,b+A*v*.35,T,x+.05,.18,Ye.timber)}if(s()<.55){const b=(e+.5)/2,T=b*(1.25+s()*.4),C=t+h+.9,y=n;$e(i,e+.5,.3,t+h,Ye.timber,0,y+.05,h/2),qc(i,e+.5,T,.2,r,0,y,f-.2),qc(i,e+.5,T,.2,r,0,y,-t/2),jc(i,o,"z",y,b,T,C,h/2);const M=f+.04;Zn(i,0,y,0,y+T*.8,M,.22,m),Zn(i,-b*.55,y+T*.45,b*.55,y+T*.45,M,.2,m);for(const A of[-1,1])Zn(i,A*b*.9,y+.1,0,y+T*.45,M,.16,m),Zn(i,A*(b+.5),y-.3,0,y+T+.35,f+.5,.3,Ye.timber2,.12);$s(i,s,0,y+T*.22+.1,M+.03,.8,Math.min(1.1,T*.28),s()<.7,{}),$s(i,s,-b*.5,y+T*.22,M+.03,.55,.8,s()<.5,{}),$s(i,s,b*.5,y+T*.22,M+.03,.55,.8,s()<.5,{}),Bf(i,0,y+T+.3,f+.45),s()<.85&&Yc(i,s,(s()<.5?-1:1)*b*.45,-t*.15,y+T*.4,y+T+1+s()*.8)}else{const b=(t+h)/2,T=b*(1+s()*.35),C=e+1.4,y=n;$e(i,e+.5,.3,t+h,Ye.timber,0,y+.05,h/2);for(const A of[-1,1])qc(i,t+h,T,.2,r,A*((e+.5)/2-.1),y,-h/2*0,A*Math.PI/2).position.set(A*((e+.5)/2)-(A>0?.2:0),y,h/2);jc(i,o,"x",y,b,T,C,h/2),$e(i,e+1.3,.22,.2,Ye.timber2,0,y+.02,f+.48);const M=e>8?2:1;for(let A=0;A<M;A++){const F=M>1?(A-.5)*e*.45:0,k=h/2+b*.35,B=y+T*.35;$e(i,1.5,1.6,1.8,r,F,B+.8,k),$s(i,s,F,B+.85,k+.92,.8,.95,s()<.7,{});for(const G of[-1,1])$e(i,.14,1.6,.14,m,F+G*.72,B+.8,k+.9);const H=new st;H.position.set(F,B+1.6,k),i.add(H),jc(H,o,"z",0,.85,.75,2.1,0,.12),Bf(i,F,B+2.45,k+1)}s()<.9&&Yc(i,s,(s()<.5?-1:1)*e*.32,h/2-b*.2,y+T*.3,y+T+1+s()*.8),e>9&&s()<.5&&Yc(i,s,(s()<.5?-1:1)*e*.12,h/2+b*.1,y+T*.5,y+T+.8)}return i}function c1(s,e,t,n,i,r,o){const a=(i+r)/2,c=(r-i)/2,l=Math.hypot(c,n-t);for(const h of[-1,1]){const u=$e(s,.14,l,.16,o,e,(t+n)/2,a+h*c/2);u.rotation.x=h*Math.atan2(c,n-t)*.9}}function kf(s=1,{tiers:e=8,detail:t=1,nBase:n=11}={}){let i=s*9301+49297;const r=()=>(i=i*16807%2147483647)/2147483647,o=[],a=[],c=[],l=(B,H,G=.85,K=0)=>{o.push(B[0],B[1],B[2]),a.push(H[0],H[1],H[2]),c.push(G,0,0,K)},h=(B,H,G,K,X,re,oe,de)=>{l(B,K,oe,de),l(H,X,oe,de),l(G,re,oe,de)},u=(B,H,G,K,X,re,oe,de,Ie,ke)=>{h(B,H,G,X,re,oe,Ie,ke),h(B,G,K,X,oe,de,Ie,ke)},f=10,d=[.075,.05,.045],p=[.11,.075,.065],v=6;for(let B=0;B<v;B++){const H=B/v*Math.PI*2,G=(B+1)/v*Math.PI*2,K=(X,re,oe)=>[Math.cos(X)*oe,re,Math.sin(X)*oe];u(K(H,-.3,.32),K(H,f*.75,.06),K(G,f*.75,.06),K(G,-.3,.32),d,p,p,d,.95,1),u(K(H,-.3,.55),K(H,.5,.3),K(G,.5,.3),K(G,-.3,.55),d,d,d,d,.95,1)}const g=[.006,.016,.02],m=[.016,.034,.04],S=[.04,.066,.075],x=f*.16,_=f*.97;for(let B=0;B<e;B++){const H=B/(e-1),G=x+(_-x)*Math.pow(H,.92),K=(1-H)*2.7+.45+r()*.25,X=Math.max(4,Math.round((n-H*n*.45)*t)),re=r()*Math.PI*2;for(let oe=0;oe<X;oe++){const de=re+oe/X*Math.PI*2+(r()-.5)*.4,Ie=K*(.8+r()*.4),ke=.32+r()*.2+(1-H)*.12,ot=Math.cos(de),ct=Math.sin(de),ie=-ct,le=ot,Re=(r()-.5)*.25,Fe=[0,.45,1].map((N,ce)=>{const se=N*Ie,ee=G+Re*N-ke*Ie*N*N+.12*Math.sin(Math.PI*N)*Ie*.3,ne=Ie*(ce===0?.1:ce===1?.34:.015),ve=Ie*(ce===2?0:.09),ue=[ot*se,ee,ct*se];return{L:[ue[0]+ie*ne,ee-ve*.6,ue[2]+le*ne],Rr:[ue[0]-ie*ne,ee-ve*.6,ue[2]-le*ne],T:[ue[0],ee+ve*.4,ue[2]],U:[ue[0],ee-ve*1.1,ue[2]]}}),Le=.8+r()*.4,We=N=>[N[0]*Le,N[1]*Le,N[2]*Le],_t=[We(g),We(m),We(S)];for(let N=0;N<2;N++){const ce=Fe[N],se=Fe[N+1],ee=_t[N],ne=_t[N+1];u(ce.L,ce.T,se.T,se.L,ee,ee,ne,ne,.9,0),u(ce.T,ce.Rr,se.Rr,se.T,ee,ee,ne,ne,.9,0)}}}{const G=x+.2,K=_-.3;for(let X=0;X<8;X++){const re=X/8*Math.PI*2,oe=(X+1)/8*Math.PI*2;h([Math.cos(re)*1.55,G,Math.sin(re)*1.55],[0,K,0],[Math.cos(oe)*1.55,G,Math.sin(oe)*1.55],g,m,g,.95,0)}}for(let B=0;B<5;B++){const H=B/5*Math.PI*2,G=(B+1)/5*Math.PI*2;h([Math.cos(H)*.22,_-.2,Math.sin(H)*.22],[0,f*1.04,0],[Math.cos(G)*.22,_-.2,Math.sin(G)*.22],m,S,m,.9,0)}const w=new vt;w.setAttribute("position",new qe(o,3)),w.setAttribute("color",new qe(a,3)),w.setAttribute("pbr",new qe(c,4));const b=w.attributes.position.array,T=w.attributes.color.array,C=w.attributes.pbr.array,y=new I,M=new I,A=new I,F=new I,k=new I;for(let B=0;B<b.length;B+=9){y.fromArray(b,B),M.fromArray(b,B+3),A.fromArray(b,B+6),F.subVectors(M,y).cross(A.clone().sub(y)),k.copy(y).add(M).add(A).multiplyScalar(1/3);const H=new I(k.x,0,k.z),K=T[B/3*3+1]<g[1]*.8&&C[B/3*4+3]===0?H.multiplyScalar(.3).add(new I(0,-1,0)):H.add(new I(0,.6,0));if(F.dot(K)<0)for(let X=0;X<3;X++){const re=b[B+3+X];b[B+3+X]=b[B+6+X],b[B+6+X]=re}}w.computeVertexNormals();{const B=w.attributes.normal.array,H=new I,G=new I;for(let K=0;K<b.length/3;K++){if(C[K*4+3]!==0)continue;const X=b[K*3+1];G.set(b[K*3],0,b[K*3+2]);const re=G.length();G.multiplyScalar(1/Math.max(re,.001)),H.set(B[K*3],B[K*3+1],B[K*3+2]),H.y<0&&H.negate(),H.multiplyScalar(.25).add(G.multiplyScalar(.75)).add(new I(0,.55+.25*(X/f),0)).normalize(),B[K*3]=H.x,B[K*3+1]=H.y,B[K*3+2]=H.z}}return w.computeBoundingBox(),{geo:w,size:w.boundingBox.getSize(new I),minY:w.boundingBox.min.y}}function l1(s){const e=new st,t=new $t({side:an,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uMoon:{value:s.clone().normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:["uniform float uTime; uniform vec3 uMoon; varying vec3 vDir;","float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }","float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }","float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*n(p); p*=2.03; a*=.5; } return v; }","void main(){"," vec3 d = normalize(vDir); float y = d.y;"," vec3 zen = vec3(0.012,0.010,0.035), mid = vec3(0.05,0.022,0.09), hor = vec3(0.30,0.06,0.13);"," vec3 c = mix(hor, mid, smoothstep(0.0, 0.25, y)); c = mix(c, zen, smoothstep(0.25, 0.9, y));"," if (y < 0.0) c = mix(hor*0.6, vec3(0.02,0.012,0.03), smoothstep(0.0,-0.2,y));"," float md = max(dot(d, uMoon), 0.0);"," c += vec3(0.55,0.07,0.12)*pow(md, 60.0)*1.2 + vec3(0.35,0.05,0.12)*pow(md, 6.0)*0.35 + vec3(0.12,0.02,0.06)*pow(md,2.0)*0.2;"," vec2 sp = d.xz/(abs(y)+0.25);"," float cl = fbm(sp*1.4 + vec2(uTime*0.012, uTime*0.004)); cl = smoothstep(0.48, 0.85, cl) * smoothstep(0.0, 0.18, y);"," vec3 cloudCol = mix(vec3(0.05,0.03,0.08), vec3(0.55,0.12,0.2), pow(md, 4.0));"," vec2 st = d.xz/(y+1.0)*420.0; float s = h(floor(st)); float tw = 0.6+0.4*sin(uTime*2.0 + s*60.0);"," float star = step(0.9965, s) * smoothstep(0.05, 0.3, y) * tw * (1.0-cl);"," c += vec3(0.9,0.85,1.0)*star*1.4;"," c = mix(c, cloudCol, cl*0.85);"," gl_FragColor = vec4(c, 1.0);","}"].join(`
`)}),n=new Se(new Xt(1200,48,24),t);n.renderOrder=-10,n.frustumCulled=!1,e.add(n);const i=s.clone().normalize(),r=new Lu(new $l({map:pM(),fog:!1,depthWrite:!1,color:new ze(1.6,1.25,1.25)}));r.scale.setScalar(150),r.position.copy(i).multiplyScalar(1e3),r.renderOrder=-9,e.add(r);const o=new Lu(new $l({map:sp("#ff3050"),fog:!1,depthWrite:!1,blending:Gn,opacity:.55}));return o.scale.setScalar(520),o.position.copy(i).multiplyScalar(1010),o.renderOrder=-9,e.add(o),e.userData.update=(a,c)=>{t.uniforms.uTime.value=a,e.position.copy(c)},e}const ua=s=>new URL("assets/"+s,globalThis.__ASSET_BASE||document.baseURI).href;function h1({title:s,sub:e,tag:t,accent:n="#ff2448",accent2:i="#b24dff",imgUrl:r=null}){const o=document.createElement("canvas");o.width=768,o.height=384;const a=o.getContext("2d"),c=new gi(o);c.colorSpace=It,c.anisotropy=4;const l=h=>{const u=a.createLinearGradient(0,0,768,384);u.addColorStop(0,"#0d0614"),u.addColorStop(.55,"#1b0a24"),u.addColorStop(1,"#2a0818"),a.fillStyle=u,a.fillRect(0,0,768,384),a.fillStyle="rgba(255,36,72,0.06)";for(let v=-384;v<768;v+=64)a.beginPath(),a.moveTo(v,0),a.lineTo(v+28,0),a.lineTo(v-160,384),a.lineTo(v-188,384),a.closePath(),a.fill();a.strokeStyle=n,a.lineWidth=8,a.strokeRect(12,12,744,360),a.strokeStyle="rgba(255,210,120,0.45)",a.lineWidth=2,a.strokeRect(24,24,720,336);let f=60,d=648;if(h){a.save(),a.beginPath(),a.rect(34,34,316,316),a.clip(),a.drawImage(h,34,34,316,316);const v=a.createLinearGradient(250,0,350,0);v.addColorStop(0,"rgba(13,6,20,0)"),v.addColorStop(1,"rgba(13,6,20,0.85)"),a.fillStyle=v,a.fillRect(34,34,316,316),a.restore(),a.strokeStyle=n,a.lineWidth=4,a.strokeRect(34,34,316,316),f=376,d=356}else a.save(),a.translate(150,192),a.fillStyle=n,a.beginPath(),a.moveTo(0,-24),a.lineTo(-10,-44),a.lineTo(-16,-18),a.bezierCurveTo(-50,-50,-98,-42,-130,-10),a.quadraticCurveTo(-104,-4,-96,18),a.quadraticCurveTo(-78,2,-58,16),a.quadraticCurveTo(-46,0,-32,20),a.quadraticCurveTo(-18,8,0,42),a.quadraticCurveTo(18,8,32,20),a.quadraticCurveTo(46,0,58,16),a.quadraticCurveTo(78,2,96,18),a.quadraticCurveTo(104,-4,130,-10),a.bezierCurveTo(98,-42,50,-50,16,-18),a.lineTo(10,-44),a.closePath(),a.fill(),a.restore(),f=300,d=420;a.fillStyle=n,a.fillRect(f,58,Math.min(240,d),34),a.fillStyle="#fff5f8",a.font="800 18px Inter, system-ui, sans-serif",a.textBaseline="middle",a.fillText(t,f+12,75,d-24),a.fillStyle="#ffffff",a.shadowColor=n,a.shadowBlur=18,a.font="900 50px Cinzel, Georgia, serif",a.fillText(s,f,165,d),a.shadowBlur=0;const p=a.createLinearGradient(f,0,f+d,0);p.addColorStop(0,n),p.addColorStop(1,i),a.fillStyle=p,a.fillRect(f,208,d*.85,5),a.fillStyle="#e8d8f0",a.font="700 26px Inter, system-ui, sans-serif",a.fillText(e,f,256,d),a.fillStyle="#ffd27a",a.font="600 19px Inter, system-ui, sans-serif",a.fillText("★  CRIMSON CATHEDRAL GP  ★",f,318,d),c.needsUpdate=!0};if(l(null),r){const h=new Image;h.crossOrigin="anonymous",h.onload=()=>l(h),h.src=r}return c}function Kc(s,e="#b3122e"){const t=document.createElement("canvas");t.width=512,t.height=128;const n=t.getContext("2d");n.fillStyle="#180610",n.fillRect(0,0,512,128),n.fillStyle=e,n.fillRect(0,10,512,108),n.fillStyle="#14050c",n.fillRect(0,22,512,84),n.strokeStyle="#ffd27a",n.lineWidth=3,n.strokeRect(10,26,492,76),n.fillStyle="#fff5f8",n.font="900 40px Cinzel, Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.shadowColor="#ff2448",n.shadowBlur=12,n.fillText(s,256,65,468);const i=new gi(t);return i.colorSpace=It,i.anisotropy=4,i}function u1(s,e,t="medium"){const n=new st,i=s.N,r=s.W,o=s.wall,a=(A,F=0)=>{const k=(Math.floor(A*i)%i+i)%i,B=s.pos(k*s.ds,F);return{i:k,x:B.x,y:s.height(k,0,F),z:B.z,h:s.heading(k)}},c=new lt({color:1446428,roughness:.45,metalness:.78}),l=new lt({color:4998484,roughness:.88,metalness:.05}),h=new lt({color:16764768,roughness:.25,metalness:.92,emissive:3809792,emissiveIntensity:.35}),u=new lt({color:0,emissive:16720968,emissiveIntensity:2.6}),f=new lt({color:0,emissive:11685375,emissiveIntensity:2.3}),d=new lt({color:0,emissive:16754760,emissiveIntensity:2.6}),p=[],v=[{u:.085,side:1,title:"EVE",sub:"eve-gothic.github.io",tag:"OFFICIAL SITE",accent:"#ff2448",accent2:"#b24dff",imgUrl:ua("img/posters/eve_noir.webp")},{u:.195,side:-1,title:"VELVET REBELLION",sub:"SOVEREIGN · LIVE TOUR",tag:"NEW ALBUM",accent:"#d61c4e",accent2:"#ff7096",imgUrl:ua("img/posters/eve_guitar.webp")},{u:.355,side:1,title:"EVE PODCAST",sub:"CALL EVE · NIGHT STORIES",tag:"LISTEN NOW",accent:"#b24dff",accent2:"#ff2448",imgUrl:ua("img/posters/eve_mic.webp")},{u:.515,side:-1,title:"NOCTURNE",sub:"GOTHIC RACING EDITION",tag:"EVE KART GP",accent:"#ff2448",accent2:"#ffd27a",imgUrl:null},{u:.845,side:1,title:"CAFÉ NOCTURNE",sub:"BLACK COFFEE & CINNAMON",tag:"OPEN ALL NIGHT",accent:"#ff9a3c",accent2:"#ff2448",imgUrl:null},{u:.945,side:-1,title:"EVE",sub:"@EveGothicAI · IG · FB · X",tag:"FOLLOW EVE",accent:"#ff2448",accent2:"#b24dff",imgUrl:ua("img/posters/eve_noir.webp")}],g=new At(.18,.22,6.2,8),m=new Tn(.28,.9,6),S=new nt(8.8,4.6,.35),x=new Vt(8.2,4.1),_=new nt(8.9,.14,.42);for(const A of v){const F=a(A.u,A.side*(o+2.6)),k=new st;k.position.set(F.x,F.y-.15,F.z),k.rotation.y=F.h+Math.PI+A.side*.42;for(const de of[-3.6,3.6]){const Ie=new Se(g,c);Ie.position.set(de,3.1,0),k.add(Ie);const ke=new Se(m,h);ke.position.set(de,6.65,0),k.add(ke)}const B=new Se(S,c);B.position.set(0,4.5,0),k.add(B);const H=h1(A),G=new lt({map:H,emissiveMap:H,emissive:16777215,emissiveIntensity:.72,roughness:.45,metalness:.05}),K=new Se(x,G);K.position.set(0,4.5,.2),k.add(K);const X=new Se(x,G);X.position.set(0,4.5,-.2),X.rotation.y=Math.PI,k.add(X);const re=new Se(_,A.accent==="#b24dff"?f:A.accent==="#ff9a3c"?d:u);re.position.set(0,6.85,0),k.add(re);const oe=new Se(_,re.material);oe.position.set(0,2.15,0),k.add(oe),n.add(k)}const w=r+2.6,b=9.2,T=t==="low"?5:7,C=new jt({color:16720968,transparent:!0,opacity:.26,side:Wt,blending:Gn,depthWrite:!1}),y=new jt({color:11685375,transparent:!0,opacity:.24,side:Wt,blending:Gn,depthWrite:!1});for(let A=0;A<T;A++){const F=.542+A/(T-1)*.072,k=a(F,0),B=new st;B.position.set(k.x,k.y-.2,k.z),B.rotation.y=k.h;for(const re of[-1,1]){const oe=new Se(new nt(1.6,b,1.8),l);oe.position.set(re*(w/2),b/2,0),B.add(oe);const de=new Se(new Vt(1.1,5.2),A%2===0?C:y);if(de.position.set(re*(w/2-.84),4.6,0),de.rotation.y=re>0?-Math.PI/2:Math.PI/2,B.add(de),t!=="low"){const ke=new Se(new Vt(2.6,9.5),A%2===0?C:y);ke.position.set(re*(w/2-2.8),3.6,0),ke.rotation.z=re*.52,ke.rotation.y=Math.PI/2,B.add(ke)}const Ie=new Se(new nt(w*.56,1.15,1.3),l);Ie.position.set(re*(w*.25),b+1.15,0),Ie.rotation.z=re*-.32,B.add(Ie)}const H=new Se(new yo(.65,0),u);H.position.set(0,b+2.4,0),B.add(H);const G=new Se(new At(.06,.06,2.2,6),c);G.position.set(0,b+.9,0),B.add(G);const K=new Se(new on(.9,.08,6,16),c);K.position.set(0,b-.2,0),K.rotation.x=Math.PI/2,B.add(K);const X=new Se(new Xt(.32,8,6),d);X.position.set(0,b-.2,0),B.add(X),n.add(B)}{const A=a(.415,-(o+10.5)),F=new st;F.position.set(A.x,A.y-.3,A.z),F.rotation.y=A.h+Math.PI*.52;const k=new Se(new nt(18,1.8,10),l);k.position.set(0,.9,0),F.add(k);const B=new Se(new nt(18.1,.22,.22),u);B.position.set(0,1.8,5.05),F.add(B);for(const oe of[-8.2,8.2]){const de=new Se(new nt(.7,10.5,.7),c);de.position.set(oe,6.2,3.8),F.add(de);const Ie=new Se(new nt(2.4,5.2,2.2),new lt({color:1051668,roughness:.7}));Ie.position.set(oe*.85,4.4,1.8),F.add(Ie);for(const ke of[3.2,5.2]){const ot=new Se(new on(.65,.09,6,16),f);ot.position.set(oe*.85,ke,2.95),F.add(ot)}}const H=new Se(new nt(17.4,.7,.7),c);H.position.set(0,11.2,3.8),F.add(H);const G=Kc("VELVET REBELLION","#a60e2a"),K=new Se(new Vt(14.5,3.4),new lt({map:G,emissiveMap:G,emissive:16777215,emissiveIntensity:.85,roughness:.4}));K.position.set(0,10.8,4.25),F.add(K);const X=new Tn(3.2,22,12,1,!0);X.translate(0,-11,0);const re=[];for(let oe=0;oe<4;oe++){const de=new Se(X,new jt({color:oe%2===0?16720968:11685375,transparent:!0,opacity:.14,side:Wt,blending:Gn,depthWrite:!1}));de.position.set(-5.4+oe*3.6,11,3.8),F.add(de),re.push({mesh:de,phase:oe*1.4,dir:oe%2===0?1:-1})}p.push(oe=>{for(const de of re)de.mesh.rotation.z=Math.sin(oe*1.3+de.phase)*.55*de.dir,de.mesh.rotation.x=-.38+Math.cos(oe*.9+de.phase)*.22}),n.add(F)}{const A=a(.965,o+6.5),F=new st;F.position.set(A.x,A.y-.2,A.z),F.rotation.y=A.h-Math.PI/2;const k=new Se(new nt(11,6.2,6.5),new lt({color:2497060,roughness:.85}));k.position.set(0,3.1,-1.5),F.add(k);for(const K of[-3.2,0,3.2]){const X=new Se(new Vt(2.2,2.4),d);X.position.set(K,2.4,1.78),F.add(X)}const B=new Se(new nt(11.2,.35,3.2),new lt({color:9309990,roughness:.6}));B.position.set(0,4.1,3),B.rotation.x=.22,F.add(B);const H=Kc("CAFÉ NOCTURNE","#7a3410"),G=new Se(new Vt(9.6,2.1),new lt({map:H,emissiveMap:H,emissive:16777215,emissiveIntensity:.9}));G.position.set(0,5.5,1.82),F.add(G);for(const K of[-3.6,0,3.6]){const X=new Se(new At(.65,.14,.95,10),c);X.position.set(K,.48,3.4),F.add(X);const re=new Se(new Xt(.16,6,6),d);re.position.set(K,1.12,3.4),F.add(re)}n.add(F)}if(e.jump){const A=a(e.jump.u+.008,0),F=new st;F.position.set(A.x,A.y+4.8,A.z),F.rotation.y=A.h;const k=new Se(new on(4.6,.24,10,36),u),B=new Se(new on(4,.12,8,32),h);F.add(k,B);for(let H=0;H<8;H++){const G=H/8*Math.PI*2,K=new Se(new Tn(.28,1.1,5),h);K.position.set(Math.cos(G)*5.05,Math.sin(G)*5.05,0),K.rotation.z=G-Math.PI/2,k.add(K)}p.push(H=>{k.rotation.z=H*.65,B.rotation.z=-H*.9}),n.add(F)}const M=[{u:.125,text:"GRAVEYARD SECTOR"},{u:.465,text:"CRIMSON RAMPARTS"},{u:.895,text:"FINAL STRETCH · EVE GP"}];for(const A of M){const F=a(A.u,0),k=new st;k.position.set(F.x,F.y-.15,F.z),k.rotation.y=F.h;for(const K of[-1,1]){const X=new Se(new At(.22,.26,8.6,8),c);X.position.set(K*(r/2+1.1),4.3,0),k.add(X);const re=new Se(new At(.55,.28,.55,8),c);re.position.set(K*(r/2+1.1),8.65,0),k.add(re);const oe=new Se(new yo(.45,0),d);oe.position.set(K*(r/2+1.1),9.2,0),k.add(oe),p.push(de=>{oe.scale.y=.85+Math.sin(de*9+K)*.28,oe.rotation.y=de*3})}const B=Kc(A.text,"#8e0f28"),H=new lt({map:B,emissiveMap:B,emissive:16777215,emissiveIntensity:.55,side:Wt}),G=new Se(new Vt(r+1.2,2.2),H);G.position.set(0,7.2,0),k.add(G),n.add(k)}return{group:n,update(A){for(const F of p)F(A)}}}function f1(s){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}const hs=(s,e,t)=>{const n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)};function d1(s){s.updateMatrixWorld(!0);const e=[];s.traverse(n=>{n.isMesh&&!n.material.map&&e.push(Ci(n,n.matrixWorld))});const t=Eo(e,!1);return t.computeBoundingBox(),{geo:t}}const p1=(s,e)=>e.from<=e.to?s>=e.from&&s<e.to:s>=e.from||s<e.to;async function m1({track:s,def:e,renderer:t,scene:n,quality:i="medium",onProgress:r=()=>{}}){const o=f1(1234),a=new st;n.add(a);const c=s.N,l=s.f,h=s.W,u=s.wall,f=i==="low"?.55:i==="medium"?.8:1;gM(uM(),fM());const d=D=>{const O=D/c;return(e.sections.find(U=>p1(O,U))||{type:"moor"}).type};if(e.jump){const D=Math.floor(e.jump.u*c),O=Math.floor(e.jump.len/s.ds);s.jumpRange=[D,D+O],s.jump=U=>{const z=U-D;if(z<0||z>O)return 0;const W=z/O;return e.jump.h*Math.pow(W,1.6)}}const p=[];let v=0,g=1;for(let D=0;D<c;D++){v+=s.ds;const O=d(D);if(v>=(O==="town"?19:O==="graveyard"?30:O==="forest"?46:O==="ramparts"?34:40)){if(v=0,g=-g,s.jumpRange&&D>s.jumpRange[0]-20&&D<s.jumpRange[1]+40)continue;const z=g*(h/2+3.1),W=s.pos(D*s.ds,z);p.push({x:W.x,y:W.y,z:W.z,h:s.heading(D),side:g,i:D,lx:W.x+s.rightX(D)*-g*1,lz:W.z+s.rightZ(D)*-g*1})}}const m=new ze(1,.55,.25),S=(D,O,U)=>{let z=0,W=0,te=0;for(const xe of p){const Ve=D-xe.lx,yt=O-xe.lz,ut=Ve*Ve+yt*yt;if(ut>240)continue;const ft=Math.pow(1-ut/240,2)*2.5;z+=m.r*ft,W+=m.g*ft,te+=m.b*ft}U[0]=z,U[1]=W,U[2]=te},x=hM(i==="low"?256:512),_=Math.floor(c/2),w=(D,O,U,z,W,te,xe,Ve=0,yt)=>{const ut=[],ft=[],bt=[],Dt=[],fn=[0,0,0],dn=[];for(let nn=0;nn<=_;nn++){const sn=nn*2%c;dn.push(!yt||yt(sn));for(let Un=0;Un<=U;Un++){const xn=D+(O-D)*(Un/U),si=l.x[sn]+s.rightX(sn)*xn,ts=l.z[sn]+s.rightZ(sn)*xn,Qa=s.height(sn,0,xn)+Ve;ut.push(si,Qa,ts),ft.push(xn*W,nn*2*s.ds*z),xe(si,ts,xn,sn,fn),bt.push(fn[0],fn[1],fn[2])}}for(let nn=0;nn<_;nn++)if(!(!dn[nn]||!dn[nn+1]))for(let sn=0;sn<U;sn++){const Un=nn*(U+1)+sn,xn=Un+1,si=Un+U+1,ts=si+1;O>D?Dt.push(Un,xn,si,xn,ts,si):Dt.push(Un,si,xn,xn,si,ts)}const tn=new vt;tn.setAttribute("position",new qe(ut,3)),tn.setAttribute("uv",new qe(ft,2)),tn.setAttribute("color",new qe(bt,3)),tn.setIndex(Dt),tn.computeVertexNormals();const En=new Se(tn,te);return En.receiveShadow=!0,a.add(En),En},b=new lt({map:x.map,normalMap:x.normalMap,roughnessMap:x.roughnessMap,roughness:1,metalness:0,vertexColors:!0,envMapIntensity:.55});b.normalScale.set(1.1,1.1);const T=[0,0,0];w(-h/2,h/2,i==="low"?8:14,1/2.6,1/2.6,b,(D,O,U,z,W)=>{S(D,O,T);const xe=.42-hs(h/2-1.5,h/2,Math.abs(U))*.25;W[0]=xe*.9+T[0],W[1]=xe*.9+T[1],W[2]=xe*1.06+T[2]});{const D=document.createElement("canvas");D.width=256,D.height=32;const O=D.getContext("2d");for(let xe=0;xe<16;xe++)for(let Ve=0;Ve<2;Ve++)O.fillStyle=(xe+Ve)%2?"#eee":"#111",O.fillRect(xe*16,Ve*16,16,16);const U=new gi(D);U.colorSpace=It;const z=Math.floor(e.startU*c),W=s.pos(z*s.ds,0),te=new Se(new Vt(h,2),new lt({map:U,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3}));te.rotation.set(-Math.PI/2,0,0),te.rotation.z=s.heading(z)+Math.PI/2,te.position.set(W.x,W.y+.03,W.z),te.receiveShadow=!0,a.add(te),te.rotation.order="YXZ",te.rotation.set(-Math.PI/2,s.heading(z),0)}const C=new lt({map:dM(),roughness:.55,vertexColors:!0}),y=D=>Math.abs(l.k[D])>.012;for(const D of[-1,1])w(D*h/2,D*(h/2+1.4),2,1/4,1,C,(O,U,z,W,te)=>{S(O,U,T),te[0]=.75+T[0],te[1]=.75+T[1],te[2]=.75+T[2]},.04,y);const M=new lt({map:Ef(256,[34,30,30]),roughness:.95,vertexColors:!0});M.map.repeat.set(1,1);for(const D of[-1,1])w(D*h/2,D*(u+1.2),4,1/5,1/5,M,(O,U,z,W,te)=>{S(O,U,T),te[0]=.7+T[0],te[1]=.7+T[1],te[2]=.75+T[2]},-.02);r(.2),await new Promise(D=>setTimeout(D,0));const A=D=>{const O=[],U=[],z=[[0,-.6],[0,1],[.15,1.05],[.7,1.05],[.85,1],[.85,-.6]];for(let bt=0;bt<=_;bt++){const Dt=bt*2%c,dn=d(Dt)==="ramparts"&&D<0?4.2:1,tn=s.height(Dt,0,D*(u+.4));for(const[En,nn]of z){const sn=D*(u+.4+En),Un=l.x[Dt]+s.rightX(Dt)*sn,xn=l.z[Dt]+s.rightZ(Dt)*sn;O.push(Un,tn+(nn>0?nn*dn:nn),xn)}}const W=z.length;for(let bt=0;bt<_;bt++)for(let Dt=0;Dt<W-1;Dt++){const fn=bt*W+Dt,dn=fn+1,tn=fn+W,En=tn+1;D>0?U.push(fn,tn,dn,dn,tn,En):U.push(fn,dn,tn,dn,En,tn)}const te=new vt;te.setAttribute("position",new qe(O,3)),te.setIndex(U);const xe=te.toNonIndexed();xe.computeVertexNormals();const Ve=xe.attributes.position.count,yt=new Float32Array(Ve*3),ut=new Float32Array(Ve*4);for(let bt=0;bt<Ve;bt++){const Dt=xe.attributes.position.getX(bt),fn=xe.attributes.position.getZ(bt);S(Dt,fn,T),yt[bt*3]=.17+T[0]*.55,yt[bt*3+1]=.16+T[1]*.55,yt[bt*3+2]=.2+T[2]*.55,ut[bt*4]=.85,ut[bt*4+3]=1}xe.setAttribute("color",new St(yt,3)),xe.setAttribute("pbr",new St(ut,4));const ft=new Se(xe,Kh());ft.receiveShadow=!0,a.add(ft)};A(-1),A(1);const F=Array.from(l.x),k=Array.from(l.z),B=Math.min(...F)-320,H=Math.max(...F)+320,G=Math.min(...k)-320,K=Math.max(...k)+320,X=i==="low"?110:170,re=Math.round(X*(K-G)/(H-B)),oe=[];for(let D=0;D<c;D+=6)oe.push(D);const de=(D,O)=>Math.sin(D*.013+1.3)*Math.cos(O*.011)*.6+Math.sin(D*.031+O*.027)*.3+Math.sin(D*.07-O*.05)*.1,Ie=new Vt(H-B,K-G,X,re);Ie.rotateX(-Math.PI/2),Ie.translate((B+H)/2,0,(G+K)/2);const ke=Ie.attributes.position,ot=new Float32Array(ke.count*3);for(let D=0;D<ke.count;D++){const O=ke.getX(D),U=ke.getZ(D);let z=1e18,W=0;for(const bt of oe){const Dt=(l.x[bt]-O)**2+(l.z[bt]-U)**2;Dt<z&&(z=Dt,W=bt)}const te=Math.sqrt(z),xe=l.y[W]-.35,Ve=hs(u+4,u+70,te),yt=de(O,U)*6+hs(80,300,te)*(18+de(U,O)*26),ut=Math.min(xe,0)+yt-1+(l.y[W]>4?-l.y[W]*.25*hs(u,u+40,te):0);ke.setY(D,te<u+2?xe-.3:xe+(ut-xe)*Ve),S(O,U,T);const ft=.5+.12*de(O*3,U*3);ot[D*3]=ft*.9+T[0]*.6,ot[D*3+1]=ft*.95+T[1]*.6,ot[D*3+2]=ft*1.05+T[2]*.6}Ie.setAttribute("color",new St(ot,3)),Ie.computeVertexNormals();const ct=Ef(256,[30,36,28]);ct.repeat.set((H-B)/12,(K-G)/12);const ie=new Se(Ie,new lt({map:ct,vertexColors:!0,roughness:.95}));ie.receiveShadow=!0,a.add(ie);const le=(D,O)=>{let U=1e18,z=0;for(const ut of oe){const ft=(l.x[ut]-D)**2+(l.z[ut]-O)**2;ft<U&&(U=ft,z=ut)}const W=Math.sqrt(U),te=l.y[z]-.35,xe=hs(u+4,u+70,W),Ve=de(D,O)*6+hs(80,300,W)*(18+de(O,D)*26),yt=Math.min(te,0)+Ve-1+(l.y[z]>4?-l.y[z]*.25*hs(u,u+40,W):0);return{y:W<u+2?te-.3:te+(yt-te)*xe,dist:W}};r(.35),await new Promise(D=>setTimeout(D,0));const Re=new I(...e.moonDir).normalize(),Fe=l1(Re);n.add(Fe),n.fog=new Ph(1575970,i==="low"?.0042:.0036);const Le=new $d(6055080,1708054,.5);n.add(Le);const We=new ih(13812991,1.55);if(We.position.copy(Re).multiplyScalar(80),n.add(We),n.add(We.target),i!=="low"){We.castShadow=!0;const D=i==="high"?2048:1024;We.shadow.mapSize.set(D,D);const O=We.shadow.camera;O.left=-38,O.right=38,O.top=38,O.bottom=-38,O.near=1,O.far=200,We.shadow.bias=-6e-4,We.shadow.normalBias=.04}const _t=new ih(9067775,.6);_t.position.set(-Re.x,.5,-Re.z).multiplyScalar(60),n.add(_t);const N=new Nf(160),ce=[],se=[],ee=(D,O,U,z=[1,.6,.3],W=1)=>{ce.push(D,O,U),se.push(z[0]*W,z[1]*W,z[2]*W)};{const D=e.cathedral,{group:O,glass:U}=n1(),z=le(D.x,D.z).y,W=new Ge().compose(new I(D.x,z-.3,D.z),new en().setFromEuler(new Nn(0,D.rot,0)),new I(1,1,1));O.updateMatrixWorld(!0),O.traverse(te=>{te.isMesh&&N.addGeo(Ci(te,te.matrixWorld),W)}),a.add(i1(U,W)),ee(D.x,z+22,D.z+5,[1,.25,.4],2.4);for(const te of[-1,1])ee(D.x+te*15.5,z+37,D.z+6,[1,.5,.25],1.2);ee(D.x,z+4,D.z+4,[1,.55,.25],2)}{const D=Math.floor(e.startU*c)-6,O=s.pos(D*s.ds,0),U=Of(h,"EVE · CRIMSON CATHEDRAL");U.position.set(O.x,s.height(D,0,0)-.1,O.z),U.rotation.y=s.heading(D),a.add(U),U.updateMatrixWorld(!0);const z=[];U.traverse(te=>{te.isMesh&&!te.material.map&&z.push(te)});for(const te of z)N.addGeo(Ci(te,te.matrixWorld),new Ge),te.parent.remove(te);const W=new I(s.rightX(D),0,s.rightZ(D));for(const te of[-1,1])ee(O.x+W.x*te*(h/2+.3),O.y+7.4,O.z+W.z*te*(h/2+.3),[1,.55,.25],1.6)}for(const D of e.gates||[]){const O=Math.floor(D*c),U=s.pos(O*s.ds,0),z=Of(h+2,"");z.scale.set(1,1.15,2.2),z.position.set(U.x,s.height(O,0,0)-.1,U.z),z.rotation.y=s.heading(O),z.updateMatrixWorld(!0),z.traverse(W=>{W.isMesh&&!W.material.map&&N.addGeo(Ci(W,W.matrixWorld),new Ge)});for(const W of[-1,1])for(const te of[-1,1]){const xe=s.pos((O+te*2)*s.ds,W*(h/2+.6));ee(xe.x,xe.y+7.4,xe.z,[1,.55,.25],1.4)}}const ne=d1(s1());for(const D of p){const O=D.h+(D.side>0?Math.PI/2:-Math.PI/2)+Math.PI;N.add(ne,D.x,D.y-.05,D.z,O+Math.PI,1),ee(D.lx,D.y+4.66,D.lz,[1,.58,.28],1.25)}r(.45),await new Promise(D=>setTimeout(D,0));const ve=D=>(O,U,z)=>[O*D,U*D,z*D],ue=D=>(O,U,z,W)=>{const te=(O+U+z)/3;return/wood|bark|trunk/i.test(W)?[te*.5,te*.38,te*.34]:[te*.22*D,te*.42*D,te*.4*D]},pe=(D,O,U)=>{const z=(D+O+U)/3;return[(z*.55+D*.25)*.6,(z*.5+O*.2)*.6,(z*.6+U*.3)*.62]},Ke={},Qe=D=>new URL("assets/kit/"+D,globalThis.__ASSET_BASE||document.baseURI).href,L=[["grave/gravestone-cross",{tint:pe}],["grave/gravestone-round",{tint:pe}],["grave/gravestone-decorative",{tint:pe}],["grave/gravestone-broken",{tint:pe}],["grave/gravestone-wide",{tint:pe}],["grave/gravestone-cross-large",{tint:pe}],["grave/crypt-large",{tint:(D,O,U)=>pe(D,O,U).map(z=>z*.55),detail:1}],["grave/crypt",{tint:(D,O,U)=>pe(D,O,U).map(z=>z*.55),detail:1}],["grave/iron-fence",{tint:ve(.35),rough:.5,metal:.6}],["grave/pine-crooked",{tint:ue(.9)}],["grave/pine-fall-crooked",{tint:(D,O,U)=>{const z=(D+O+U)/3;return[z*.35,z*.3,z*.3]}}],["grave/candle-multiple",{emissiveMatch:(D,O,U)=>D>.6&&O>.35&&U<.3}],["grave/lantern-candle",{emissiveMatch:(D,O,U)=>D>.6&&O>.35&&U<.3,tint:ve(.5)}],["grave/pillar-obelisk",{tint:pe}],["grave/cross-column",{tint:pe}],["grave/pumpkin-carved",{emissiveMatch:(D,O,U)=>D>.7&&O>.5&&U<.2}],["grave/rocks-tall",{tint:pe}],["grave/coffin-old",{tint:ve(.6)}],["grave/fire-basket",{emissiveMatch:(D,O,U)=>D>.6&&O>.25&&U<.2}],["nature/tree_pineTallA_detailed",{tint:(D,O,U)=>[D*.2,O*.27,U*.32]}],["nature/tree_pineTallC_detailed",{tint:(D,O,U)=>[D*.2,O*.27,U*.32]}],["nature/rock_tallA",{tint:pe}],["nature/rock_tallE",{tint:pe}],["nature/rock_largeC",{tint:pe}],["nature/stump_old",{tint:ve(.6)}],["nature/mushroom_redTall",{emissiveMatch:(D,O,U,z)=>/mushroom|red/i.test(z)&&D>.3&&O<.2}],["nature/plant_bushLarge",{tint:ue(1)}],["nature/log_large",{tint:ve(.6)}],["castle/tower-hexagon-base",{tint:pe,detail:1}],["castle/tower-hexagon-mid",{tint:pe,detail:1}],["castle/tower-hexagon-top",{tint:pe}],["castle/tower-hexagon-roof",{tint:(D,O,U)=>[D*.5,O*.15,U*.2]}],["castle/flag-banner-long",{tint:(D,O,U)=>[Math.max(D,.4)*.8,O*.15,U*.2]}]];let E=0;await Promise.all(L.map(async([D,O])=>{try{Ke[D.split("/")[1]]=await t1(Qe(D+".glb"),O)}catch(U){console.warn("prop",D,U)}r(.45+.3*(++E/L.length))}));{const D=i==="low"?.75:1,O=i==="low"?7:8;for(let U=0;U<3;U++)Ke["spruce"+U]=kf(11+U*7,{tiers:O,nBase:10,detail:D}),Ke["spruceLo"+U]=kf(11+U*7,{tiers:6,nBase:7,detail:D})}const Y=(D,O)=>O/Math.max(.01,D.size.y),Z=(D,O,U)=>{const z=s.project(D,O,-1);return Math.abs(z.d)>u+U},fe=new Nf(160),$=(D,O,U,z,W=o()*Math.PI*2,te=.05)=>{D.startsWith("spruce")&&Z(O,U,22)&&(D=D.replace("spruce","spruceLo"));const xe=Ke[D];if(!xe)return!1;const Ve=le(O,U);return(D.startsWith("spruce")?fe:N).add(xe,O,Ve.y-te,U,W,Y(xe,z)),!0},we=(D,O)=>({x:l.x[D]+s.rightX(D)*O,z:l.z[D]+s.rightZ(D)*O});for(let D=0;D<c;D+=2){const O=d(D);for(const U of[-1,1])if(O==="graveyard"){if(o()<.42*f){const z=U*(u+2.5+o()*26),W=we(D,z);Z(W.x,W.z,1.5)&&$(["gravestone-cross","gravestone-round","gravestone-decorative","gravestone-broken","gravestone-wide","gravestone-cross-large"][Math.floor(o()*6)],W.x,W.z,1.2+o()*.9,s.heading(D)+(o()-.5)*.6+(U>0?-Math.PI/2:Math.PI/2))}if(D%8===0){const z=we(D,U*(u+1)),W=Ke["iron-fence"];W&&(le(z.x,z.z),N.add(W,z.x,s.height(D,0,U*(u+1))+1,z.z,s.heading(D)+Math.PI/2,new I(s.ds*8/W.size.x*1.02,1.9,1.6)))}if(o()<.03*f){const z=we(D,U*(u+12+o()*22));Z(z.x,z.z,6)&&$(o()<.5?"crypt-large":"crypt",z.x,z.z,6+o()*3,s.heading(D)+(U>0?-Math.PI/2:Math.PI/2))}if(o()<.05*f){const z=we(D,U*(u+2+o()*10));if(Z(z.x,z.z,1)){$("candle-multiple",z.x,z.z,.6);const W=le(z.x,z.z);ee(z.x,W.y+.5,z.z,[1,.6,.25],.5)}}if(o()<.06*f){const z=we(D,U*(u+8+o()*40));Z(z.x,z.z,4)&&$(o()<.6?"pine-crooked":"pine-fall-crooked",z.x,z.z,9+o()*6)}if(o()<.012){const z=we(D,U*(u+3+o()*6));if(Z(z.x,z.z,1)){$("pumpkin-carved",z.x,z.z,.9);const W=le(z.x,z.z);ee(z.x,W.y+.5,z.z,[1,.5,.1],.7)}}if(o()<.02){const z=we(D,U*(u+4+o()*20));Z(z.x,z.z,2)&&$(o()<.5?"pillar-obelisk":"cross-column",z.x,z.z,3+o()*2)}}else if(O==="forest"||O==="moor"){const z=O==="forest"?.55:.12;for(let W=0;W<2;W++)if(o()<z*f){const te=U*(u+2.5+Math.pow(o(),1.6)*60),xe=we(D,te);Z(xe.x,xe.z,2)&&$(["spruce0","spruce1","spruce2","spruce0","pine-crooked","spruce1","spruce2"][Math.floor(o()*7)],xe.x,xe.z,10+o()*9)}if(o()<.08*f){const W=we(D,U*(u+2+o()*18));Z(W.x,W.z,1.5)&&$(["rock_tallA","rock_tallE","rock_largeC","stump_old","log_large","plant_bushLarge"][Math.floor(o()*6)],W.x,W.z,1+o()*2.5)}if(O==="forest"&&o()<.05*f){const W=we(D,U*(u+1.5+o()*6));if(Z(W.x,W.z,.8)){$("mushroom_redTall",W.x,W.z,.8+o()*.6);const te=le(W.x,W.z);ee(W.x,te.y+.6,W.z,[.8,.2,1],.55)}}if(O==="moor"&&o()<.05*f){const W=we(D,U*(u+3+o()*30));Z(W.x,W.z,1.5)&&$(["gravestone-broken","rocks-tall","gravestone-round"][Math.floor(o()*3)],W.x,W.z,1.2+o())}}else if(O==="town"){if(D%14===0&&o()<.92){const z=U*(u+8+o()*3),W=we(D,z),te=e.cathedral;if(Math.hypot(W.x-te.x,W.z-(te.z-25))<62||!Z(W.x,W.z,4))continue;const xe=8+o()*6,Ve=zf(o,8+o()*3,8+o()*3,xe),yt=le(W.x,W.z);if(Ve.position.set(W.x,yt.y-.2,W.z),Ve.rotation.y=s.heading(D)+(U>0?-Math.PI/2:Math.PI/2),Ve.updateMatrixWorld(!0),Ve.traverse(ut=>{ut.isMesh&&N.addGeo(Ci(ut,ut.matrixWorld),new Ge)}),Ve.traverse(ut=>{if(ut.isMesh&&ut.userData.glow){const ft=new I;ut.getWorldPosition(ft),ee(ft.x,ft.y,ft.z,[1,.55,.25],.55)}}),o()<.6*f){const ut=we(D,U*(u+22+o()*6));if(Z(ut.x,ut.z,14)&&Math.hypot(ut.x-te.x,ut.z-(te.z-25))>62){const ft=zf(o,9,9,10+o()*6),bt=le(ut.x,ut.z);ft.position.set(ut.x,bt.y-.2,ut.z),ft.rotation.y=Ve.rotation.y,ft.updateMatrixWorld(!0),ft.traverse(Dt=>{Dt.isMesh&&N.addGeo(Ci(Dt,Dt.matrixWorld),new Ge)})}}}}else if(O==="ramparts"){if(U<0&&D%60===0){const z=we(D,U*(u+4)),W=r1(14+o()*6),te=s.height(D,0,U*(u+1));W.position.set(z.x,te-1,z.z),W.rotation.y=s.heading(D),W.updateMatrixWorld(!0),W.traverse(xe=>{xe.isMesh&&N.addGeo(Ci(xe,xe.matrixWorld),new Ge)}),ee(z.x,te+9,z.z,[1,.55,.25],.9)}if(U<0&&D%4===0){const z=we(D,U*(u+.8)),W=new nt(.85,1,s.ds*2.2),te=new Se(W,Je.stone);te.position.set(z.x,s.height(D,0,U*(u+.4))+4.4+.5,z.z),te.rotation.y=s.heading(D),te.updateMatrixWorld(!0),N.addGeo(Ci(te,te.matrixWorld),new Ge)}if(U>0&&o()<.08*f){const z=we(D,U*(u+6+o()*40));Z(z.x,z.z,3)&&$(["spruce0","spruce1","spruce2","pine-crooked"][Math.floor(o()*4)],z.x,z.z,8+o()*8)}}}{const D=o1(),O=[];for(let U=0;U<c;U+=24){if(d(U)!=="ramparts")continue;const z=we(U,-(u+0)),W=new Vt(1.6,4),te=new Ge().compose(new I(z.x,s.height(U,0,-u)+2.6,z.z),new en().setFromEuler(new Nn(0,s.heading(U)+Math.PI/2,0)),new I(1,1,1));W.applyMatrix4(te),O.push(W)}if(O.length){const U=new Se(Eo(O),new lt({map:D,transparent:!0,alphaTest:.5,side:Wt,roughness:.9,emissive:3342344}));a.add(U)}}{const D=(B+H)/2,O=(G+K)/2,U=Math.max(H-B,K-G)*.75,z=new At(U,U,1,96,1,!0),W=z.attributes.position;for(let xe=0;xe<W.count;xe++)if(W.getY(xe)>0){const Ve=Math.atan2(W.getZ(xe),W.getX(xe));W.setY(xe,40+55*Math.abs(Math.sin(Ve*3.1))*(.5+.5*Math.sin(Ve*7.3+1))+20*Math.sin(Ve*17))}else W.setY(xe,-20);z.computeVertexNormals();const te=new Se(z,new jt({color:1182232,side:an,fog:!1}));te.position.set(D,0,O),te.renderOrder=-5,a.add(te)}N.build(a,{castShadow:!1}),fe.build(a,{castShadow:!1,material:vM()}),r(.85),await new Promise(D=>setTimeout(D,0));const ye=new vt;ye.setAttribute("position",new qe(ce,3)),ye.setAttribute("color",new qe(se,3));const Ne=new or(ye,new rr({map:sp("#ffffff"),size:1.7,sizeAttenuation:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Gn,opacity:.75,fog:!1}));Ne.frustumCulled=!1,a.add(Ne);const Ue=new vt;Ue.setAttribute("position",new qe([0,0,.4,-1.2,.1,-.1,0,0,-.3,0,0,.4,0,0,-.3,1.2,.1,-.1,0,0,.4,-.5,0,-.3,0,0,-.3,0,0,.4,0,0,-.3,.5,0,-.3],3));const me=new jt({color:328455,side:Wt}),Ae={uTime:{value:0}};me.onBeforeCompile=D=>{D.uniforms.uTime=Ae.uTime,D.vertexShader=`uniform float uTime;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += abs(position.x) * sin(uTime*16.0 + float(gl_InstanceID)*1.7) * 0.9;`)};const Xe=i==="low"?14:30,Oe=new Nh(Ue,me,Xe);Oe.frustumCulled=!1,a.add(Oe);const Te=Array.from({length:Xe},(D,O)=>({r:20+o()*40,h:40+o()*40,sp:.2+o()*.35,ph:o()*6.28,cx:e.cathedral.x+(o()-.5)*30,cz:e.cathedral.z-30+(o()-.5)*30,s:.9+o()*.8})),et=new Rt;let V=null;if(i!=="low"){const O=new Float32Array(1500),U=new Float32Array(500*3),z=new Float32Array(500);for(let Ve=0;Ve<500;Ve++){const yt=Math.floor(o()*c),ut=we(yt,(o()-.5)*2*(u+25));O[Ve*3]=ut.x,O[Ve*3+1]=l.y[yt]+.5+o()*6,O[Ve*3+2]=ut.z;const ft=d(yt)==="forest";U[Ve*3]=ft?.7:1,U[Ve*3+1]=ft?.3:.45,U[Ve*3+2]=ft?1:.2,z[Ve]=o()*100}const W=new vt;W.setAttribute("position",new St(O,3)),W.setAttribute("color",new St(U,3)),W.setAttribute("seed",new St(z,1));const te=new rr({map:Oa(),size:.16,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Gn}),xe={uTime:{value:0}};te.onBeforeCompile=Ve=>{Ve.uniforms.uTime=xe.uTime,Ve.vertexShader=`uniform float uTime; attribute float seed;
`+Ve.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += vec3(sin(uTime*0.5+seed)*1.5, sin(uTime*0.8+seed*1.3)*0.8, cos(uTime*0.4+seed)*1.5);`)},V=new or(W,te),V.userData.u=xe,V.frustumCulled=!1,a.add(V)}let ge=null;if(i==="high"||i==="medium"){const D=i==="high"?70:40,O=[];for(let z=0;z<D;z++){let W;do W=Math.floor(o()*c);while(!["graveyard","forest","moor"].includes(d(W)));const te=we(W,(o()<.5?-1:1)*(u+2+o()*18));O.push(te.x,l.y[W]+1.2,te.z)}const U=new vt;U.setAttribute("position",new qe(O,3)),ge=new or(U,new rr({map:Oa(),size:26,sizeAttenuation:!0,color:6965888,transparent:!0,opacity:.16,depthWrite:!1})),ge.frustumCulled=!1,a.add(ge)}const Me=u1(s,e,i);return a.add(Me.group),r(1),{root:a,moonLight:We,moonDir:Re,lamps:p,sky:Fe,update(D,O,U){Fe.userData.update(D,O),Me.update(D),Ae.uTime.value=D;for(let z=0;z<Xe;z++){const W=Te[z],te=D*W.sp+W.ph;et.position.set(W.cx+Math.cos(te)*W.r,W.h+Math.sin(te*2.3)*4,W.cz+Math.sin(te)*W.r),et.rotation.set(0,-te,Math.sin(te*3)*.3),et.scale.setScalar(W.s),et.updateMatrix(),Oe.setMatrixAt(z,et.matrix)}Oe.instanceMatrix.needsUpdate=!0,V&&(V.userData.u.uTime.value=D),U&&(We.target.position.copy(U),We.position.copy(U).addScaledVector(Re,90))}}}const Ea={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Pr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const g1=new Ka(-1,1,1,-1,0,1);class v1 extends vt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}}const _1=new v1;class Zh{constructor(e){this._mesh=new Se(_1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,g1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class lp extends Pr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=mo.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Zh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Vf extends Pr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class x1 extends Pr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class y1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new he);this._width=n.width,this._height=n.height,t=new Xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lp(Ea),this.copyPass.material.blending=Ni,this.clock=new pg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Vf!==void 0&&(o instanceof Vf?n=!0:o instanceof x1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class M1 extends Pr{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ze}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const S1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Sr extends Pr{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xn(r,o,{type:fi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Xn(r,o,{type:fi});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Xn(r,o,{type:fi});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=S1;this.highPassUniforms=mo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new he(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=mo.clone(Ea.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new jt,this._fsQuad=new Zh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Sr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Sr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new $t({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Sr.BlurDirectionX=new he(1,0);Sr.BlurDirectionY=new he(0,1);const fa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class b1 extends Pr{constructor(){super(),this.uniforms=mo.clone(fa.uniforms),this.material=new Xm({name:fa.name,uniforms:this.uniforms,vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader}),this._fsQuad=new Zh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===od?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ad?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ld?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hd?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===cd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}it.opaque_fragment.includes("EVE_GUARD")||(it.opaque_fragment=`// EVE_GUARD
outgoingLight = min(outgoingLight, vec3(4.0));
if (any(isnan(outgoingLight))) outgoingLight = vec3(0.0);
`+it.opaque_fragment);const w1={uniforms:{tDiffuse:{value:null},uVig:{value:.9},uBoost:{value:0},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:["uniform sampler2D tDiffuse; uniform float uVig; uniform float uBoost; uniform float uTime; varying vec2 vUv;","void main(){"," vec2 c = vUv - 0.5; float r = length(c);"," vec2 uv = vUv - c * uBoost * 0.035 * r;"," vec3 col = texture2D(tDiffuse, uv).rgb;"," if (uBoost > 0.01) { col = mix(col, (texture2D(tDiffuse, uv - c*0.02*uBoost).rgb + texture2D(tDiffuse, uv - c*0.04*uBoost).rgb)*0.5, 0.5*uBoost*smoothstep(0.2,0.6,r)); }"," col *= mix(1.0, smoothstep(0.95, 0.25, r), uVig);"," col = mix(col, col*vec3(1.05,0.97,1.08), 0.25);"," gl_FragColor = vec4(col, 1.0);","}"].join(`
`)};function T1(s,e){const t=new oM({canvas:s,antialias:e!=="high"?e==="medium":!0,powerPreference:"high-performance",stencil:!1});return t.outputColorSpace=It,t.toneMapping=yh,t.toneMappingExposure=1.15,t.shadowMap.enabled=e!=="low",t.shadowMap.type=id,t}function E1(s){try{return s.capabilities.isWebGL2?!!s.extensions.has("EXT_color_buffer_float"):!!s.extensions.has("EXT_color_buffer_half_float")}catch{return!1}}class A1{constructor(e,t,n,i){if(this.r=e,this.scene=t,this.camera=n,this.q=i,i!=="low"&&!E1(e)&&(i="low",this.q="low",this.fallback="no-half-float"),this.dpr=Math.min(i==="low"?1:i==="medium"?1.3:1.75,devicePixelRatio),e.setPixelRatio(this.dpr),i!=="low"){const r=new Xn(1,1,{type:fi,samples:i==="high"?4:0});this.composer=new y1(e,r),this.composer.addPass(new M1(t,n)),this.bloom=new Sr(new he(256,256),i==="high"?.85:.75,.55,.82),this.composer.addPass(this.bloom),this.composer.addPass(new b1),this.grade=new lp(w1),this.composer.addPass(this.grade)}this.resize()}resize(){const e=innerWidth,t=innerHeight;this.r.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.composer&&(this.composer.setPixelRatio(this.dpr),this.composer.setSize(e,t),this.q==="medium"&&(this.bloom.resolution.set(e/2,t/2),this.bloom.setSize(Math.floor(e*this.dpr/2),Math.floor(t*this.dpr/2))))}render(e=0,t=0){const n=this.r;if(!n.getContext().isContextLost())if(this.composer)this.grade.uniforms.uBoost.value=e,this.composer.render(),n.setRenderTarget(null);else{n.setRenderTarget(null);const i=n.domElement;n.setViewport(0,0,i.width/n.getPixelRatio(),i.height/n.getPixelRatio()),n.setScissorTest(!1),n.render(this.scene,this.camera)}}renderDirect(e,t){const n=this.r;n.getContext().isContextLost()||(n.setRenderTarget(null),n.setScissorTest(!1),n.render(e,t))}dispose(){if(this.composer){for(const e of this.composer.passes)e.dispose?.();this.composer.renderTarget1?.dispose(),this.composer.renderTarget2?.dispose(),this.composer.dispose?.(),this.composer=null}}}let lh=!0;function R1(s){lh=s!=="low"}const Fi=new Map;function Ts(s,{metal:e=.55,rough:t=.32,clear:n=1,sheen:i}={}){const r="p"+s+e+t+n+lh;if(Fi.has(r))return Fi.get(r);const o=lh?new ni({color:s,metalness:e,roughness:t,clearcoat:n,clearcoatRoughness:.08,envMapIntensity:1.2}):new lt({color:s,metalness:e,roughness:Math.max(.2,t-.05),envMapIntensity:1.3});return Fi.set(r,o),o}function Qt(s,e=.6,t=0,n={}){const i="s"+s+e+t+JSON.stringify(n);if(Fi.has(i))return Fi.get(i);const r=new lt({color:s,roughness:e,metalness:t,...n});return Fi.set(i,r),r}function Mo(s,e=2.5){const t="g"+s+e;if(Fi.has(t))return Fi.get(t);const n=new lt({color:0,emissive:s,emissiveIntensity:e,roughness:.4});return Fi.set(t,n),n}const Mn=()=>Qt(12104900,.34,1,{envMapIntensity:1.4}),C1=()=>Qt(1315350,.85,0),da=()=>Qt(1710112,.45,.3),ri={fr:.27,rr:.32,track:.66,fz:.82,rz:-.78};function Hf(s,e){const t=document.createElement("canvas");t.width=t.height=256;const n=t.getContext("2d");n.clearRect(0,0,256,256),n.fillStyle=e,n.strokeStyle=e,n.lineJoin="round",s==="bat"?(n.translate(128,132),n.beginPath(),n.moveTo(0,-18),n.lineTo(-8,-34),n.lineTo(-12,-14),n.bezierCurveTo(-40,-40,-80,-36,-112,-10),n.quadraticCurveTo(-90,-6,-84,14),n.quadraticCurveTo(-70,0,-54,10),n.quadraticCurveTo(-44,-2,-30,14),n.quadraticCurveTo(-18,6,0,34),n.quadraticCurveTo(18,6,30,14),n.quadraticCurveTo(44,-2,54,10),n.quadraticCurveTo(70,0,84,14),n.quadraticCurveTo(90,-6,112,-10),n.bezierCurveTo(80,-36,40,-40,12,-14),n.lineTo(8,-34),n.closePath(),n.fill()):(n.font="bold 150px Georgia",n.textAlign="center",n.textBaseline="middle",n.fillText(s,128,140));const i=new gi(t);return i.colorSpace=It,i.anisotropy=4,i}function P1(s,e,t,n){const i=new st,r=[],o=e/2,a=s*.62;r.push([a,-o*.92]);for(let p=0;p<=10;p++){const v=-Math.PI/2+p/10*Math.PI;r.push([s-.05+Math.cos(v)*.05,Math.sin(v)*o])}r.push([a,o*.92]);const c=Uf(r.map(([p,v])=>[p,v]),36);ae(c,C1(),i,null,[0,0,Math.PI/2]);for(const p of[-.32,0,.32])ae(new on(s-.002,.008,4,40),Qt(591882,.95),i,[p*o,0,0],[0,Math.PI/2,0]);const l=Ts(t.rim??t.accent,{metal:.85,rough:.25,clear:.6}),h=Uf([[.001,.02],[a*.95,.005],[a*1.02,-.03],[a*.98,-o*.85]],32);ae(h,l,i,[o*.55*1,0,0],[0,0,-Math.PI/2]);const f=[],d=t.rimStyle==="disc"?0:5;if(d){for(let p=0;p<d*2;p++){const v=p/(d*2)*Math.PI*2+Math.PI/2,g=p%2?a*.32:a*.9;f.push([Math.cos(v)*g,Math.sin(v)*g])}ae(no(f,.03,.012,2),Mn(),i,[o*.62,0,0],[0,Math.PI/2,0])}else ae(new At(a*.85,a*.85,.03,28),Mn(),i,[o*.6,0,0],[0,0,Math.PI/2]);return ae(new At(a*.2,a*.24,.05,16),Qt(1118481,.3,.8),i,[o*.68,0,0],[0,0,Math.PI/2]),ae(new At(a*.1,a*.1,.06,12),Mo(t.glow,2.2),i,[o*.7,0,0],[0,0,Math.PI/2]),i}function I1(s,e){const t=new _i;t.moveTo(0,e*.5),t.bezierCurveTo(s*.25,e*1.05,s*.6,e*1.1,s*.92,e*1.35),t.lineTo(s,e*1.55),t.lineTo(s*.97,e*1.05);const n=[.97,.74,.5,.26,.04];for(let i=0;i<n.length-1;i++){const r=n[i]*s,o=n[i+1]*s,a=e*(.55-i*.06);t.quadraticCurveTo((r+o)/2,e*.1+i*e*.08-a*.15,o,e*(.32+i*.03))}return t.lineTo(0,e*.3),t.closePath(),t}function hp(s){const e=new st;e.name="kart";const t=new st;t.name="body",t.userData.keep=!0,e.add(t);const n=Ts(s.paint,{metal:.6,rough:.28}),i=Ts(s.accent,{metal:.7,rough:.25}),r=Ts(s.accent2??s.accent,{metal:.5,rough:.35}),o=Mo(s.glow,3),a=Mo(s.glow2??s.glow,2.6);ae(Yi(Ki([{z:1.05,w:.18,h:.03,y:.15,n:4},{z:.6,w:.52,h:.04,y:.14,n:5},{z:-.6,w:.58,h:.04,y:.14,n:5},{z:-1.1,w:.5,h:.04,y:.16,n:5}],5),24),da(),t);const c=s.nose==="gothic";ae(Yi(Ki([{z:1.32,w:c?.03:.12,h:.035,y:.26,n:2.4,top:0},{z:1.18,w:c?.13:.2,h:.07,y:.27,n:2.6,top:.2},{z:.95,w:.27,h:.11,y:.3,n:2.8,top:.35},{z:.62,w:.36,h:.15,y:.33,n:3.2,top:.4},{z:.3,w:.42,h:.18,y:.35,n:3.4,top:.35},{z:.08,w:.44,h:.13,y:.31,n:3.6,top:.1},{z:-.35,w:.44,h:.08,y:.25,n:4,top:0},{z:-.62,w:.42,h:.1,y:.27,n:4,top:.1},{z:-.9,w:.36,h:.16,y:.34,n:3.2,top:.2},{z:-1.14,w:.26,h:.12,y:.33,n:2.8,top:.1},{z:-1.22,w:.12,h:.06,y:.31,n:2.4,top:0}],5),36),n,t),ae(Yi(Ki([{z:1.25,w:.012,h:.012,y:.3,n:2},{z:.95,w:.035,h:.035,y:.41,n:2},{z:.62,w:.045,h:.04,y:.5,n:2},{z:.32,w:.03,h:.03,y:.555,n:2}],6),12),i,t);const h=new st;t.add(h),ae(Yi(Ki([{z:.55,w:.05,h:.05,y:.27,n:2.5},{z:.38,w:.12,h:.1,y:.28,n:3},{z:0,w:.15,h:.12,y:.29,n:3.4,top:.15},{z:-.45,w:.14,h:.11,y:.29,n:3.4},{z:-.68,w:.08,h:.07,y:.27,n:3}],5),24),r,h,[.5,0,0]),ae(new on(.075,.018,8,20),Mn(),h,[.5,.29,.39],[0,0,0],[1.4,1,1]),ae(new ws(.07,20),a,h,[.5,.29,.385],[0,Math.PI,0],[1.4,1,1]);const u=h.clone();u.scale.x=-1,t.add(u);for(const w of[1,-1])ae(Pi([[.05*w,.3,1.24],[.22*w,.36,.95],[.36*w,.42,.55],[.43*w,.42,.2],[.45*w,.33,-.3],[.41*w,.38,-.85],[.25*w,.4,-1.14]],.012,48,6),o,t);for(const w of[1,-1]){const b=no([[0,0],[.13,.035],[.16,.07],[.03,.05]],.02,.006,4),T=ae(b,o,t,[w*.11,.34,1.07],[-.25,w*.55,w*-.12]);w<0&&(T.scale.x=-1)}if(s.emblem){const w=new Se(new Vt(.34,.34),new lt({map:Hf(s.emblem,"#ffffff"),transparent:!0,emissive:s.glow,emissiveMap:Hf(s.emblem,"#ffffff"),emissiveIntensity:1.6,color:0,roughness:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));w.position.set(0,.425,.8),w.rotation.set(-Math.PI/2+.38,0,0),t.add(w)}ae(Yi(Ki([{z:1.36,w:.62,h:.012,y:.16,n:6},{z:1.2,w:.7,h:.025,y:.17,n:6},{z:1.06,w:.66,h:.012,y:.19,n:6}],4),20),i,t);for(const w of[1,-1])ae(no([[0,0],[.32,0],[.26,.12],[.1,.24],[.02,.1]],.025,.008,4),n,t,[w*.7,.13,1.04],[0,-Math.PI/2,0]);ae(Pi([[-.62,.22,-1.2],[-.5,.24,-1.32],[.5,.24,-1.32],[.62,.22,-1.2]],.03,30,8),Mn(),t);const f=Qt(s.seat??3805006,.85,0),d=new _i;d.moveTo(-.24,0),d.lineTo(-.24,.22),d.quadraticCurveTo(-.22,.4,0,.5),d.quadraticCurveTo(.22,.4,.24,.22),d.lineTo(.24,0),d.closePath(),ae(io(d,.08,.03,18),f,t,[0,.3,-.5],[-.22,0,0]),ae(io(d,.05,.015,18),i,t,[0,.29,-.56],[-.22,0,0],[1.12,1.06,1]),ae(Yi(Ki([{z:0,w:.22,h:.04,y:.3,n:4},{z:-.2,w:.25,h:.06,y:.31,n:4},{z:-.45,w:.24,h:.05,y:.31,n:4}],4),16),f,t);const p=new st;p.name="steer",p.userData.keep=!0,p.position.set(0,.62,.3),p.rotation.x=-.9,t.add(p),ae(new on(.15,.022,10,32),Qt(1118228,.5),p),ae(new At(.035,.035,.03,12),o,p,[0,0,0],[Math.PI/2,0,0]);for(const w of[0,2.1,4.2])ae(new nt(.02,.15,.015),Mn(),p,[Math.sin(w)*.075,Math.cos(w)*.075,0],[0,0,-w]);ae(new At(.02,.025,.3,8),Mn(),t,[0,.52,.42],[-.9+Math.PI/2,0,0]),t.userData.steer=p;const v=new st;v.position.set(0,.42,-.95),t.add(v),ae(new nt(.36,.14,.22),Qt(1907234,.4,.8),v);for(let w=0;w<5;w++)ae(new nt(.4,.012,.24),Mn(),v,[0,-.05+w*.03,0]);const g=[];for(const w of[1,-1]){const b=new st;b.position.set(w*.2,.47,-1.18),b.rotation.x=-.55,t.add(b),ae(new At(.05,.04,.32,16,1,!0),Mn(),b,[0,0,0],[Math.PI/2,0,0]),ae(new on(.05,.012,8,18),Mn(),b,[0,0,-.16]),ae(new ws(.045,16),a,b,[0,0,-.14],[0,Math.PI,0]);const T=new Rt;T.position.set(0,0,-.2),b.add(T),g.push(T)}e.userData.exhausts=g;const m=new st;m.position.set(0,.76,-1.27),t.add(m);for(const w of[1,-1])ae(new At(.016,.022,.3,8),Mn(),m,[w*.14,-.15,.04],[.2,0,w*-.12]);if(s.spoiler==="batwing"){const w=I1(.8,.25);for(const b of[1,-1]){const T=ae(io(w,.03,.01,10),r,m,[b*.05,-.1,0],[-.45,0,b*.06]);b<0&&(T.scale.x=-1);const C=new st;T.add(C);const y=o;for(const M of[.26,.5,.74])ae(Pi([[.02,.17,.025],[M*.8,.25*1.12,.025]],.008,6,5),y,C);ae(Pi([[0,.13,.025],[.2,.26,.025],[.48,.275,.025],[.74,.33,.025],[.8,.385,.025]],.011,24,5),y,C)}ae(no([[0,-.05],[.07,0],[.05,.09],[0,.14],[-.05,.09],[-.07,0]],.07,.015,6),i,m,[0,-.06,0],[-.45,0,0]),ae(new Xt(.026,12,8),o,m,[0,-.02,.06])}else{ae(Yi(Ki([{z:.12,w:.62,h:.01,y:0,n:6},{z:0,w:.64,h:.03,y:.02,n:6},{z:-.12,w:.62,h:.012,y:.05,n:6}],4),18),i,m);for(const w of[1,-1])ae(new nt(.02,.16,.3),n,m,[w*.64,0,0])}const S=[],x=(w,b,T,C)=>{const y=new st;y.position.set(w,T,b),e.add(y);const M=P1(T,C?.22:.3,s,C);w<0&&(M.scale.x=-1),M.userData.keep=!0,y.add(M),S.push({piv:y,w:M,r:T,front:C}),ae(new At(.02,.02,Math.abs(w)-.3,6),Mn(),e,[w/2+Math.sign(w)*.15,T,b],[0,0,Math.PI/2])};x(ri.track,ri.fz,ri.fr,!0),x(-.66,ri.fz,ri.fr,!0),x(ri.track+.04,ri.rz,ri.rr,!1),x(-.66-.04,ri.rz,ri.rr,!1),e.userData.wheels=S,e.userData.body=t;for(const w of[1,-1]){const b=[[.3*w,.5,.36],[.4*w,.46,.12],[.44*w,.4,-.12],[.44*w,.35,-.38],[.41*w,.37,-.62]];ae(Pi(b,.014,40,6),Mn(),t);for(let T=0;T<7;T++){const C=T/6,y=Math.min(3,Math.floor(C*4)),M=C*4-y,A=b[y],F=b[y+1];ae(new Xt(.011,6,4),Mn(),t,[A[0]+(F[0]-A[0])*M,A[1]+(F[1]-A[1])*M+.012,A[2]+(F[2]-A[2])*M])}ae(new nt(.04,.05,1.5),da(),t,[.5*w,.17,-.1]),ae(Pi([[.47*w,.135,.62],[.52*w,.135,.1],[.52*w,.135,-.5],[.47*w,.14,-.9]],.009,24,5),a,t),ae(Pi([[.05*w,.5,-.86],[.13*w,.56,-.9],[.16*w,.52,-1],[.12*w,.5,-1.08]],.008,20,5),o,t);for(let T=0;T<3;T++)ae(new nt(.012,.08,.22),da(),t,[w*(.08+T*.11),.19,-1.16])}{const w=new st;w.position.set(0,.5,.45),w.rotation.x=.5,t.add(w),ae(new nt(.34,.08,.06),da(),w);for(const b of[-1,0,1])ae(new on(b?.03:.036,.006,6,16),Mn(),w,[b*.1,.01,-.032]),ae(new ws(b?.027:.032,16),b?a:o,w,[b*.1,.01,-.031],[0,Math.PI,0])}if(s.emblem&&s.underglow!==!1){const w=document.createElement("canvas");w.width=w.height=64;const b=w.getContext("2d"),T=b.createRadialGradient(32,32,2,32,32,32);T.addColorStop(0,"rgba(255,255,255,0.9)"),T.addColorStop(.5,"rgba(255,255,255,0.35)"),T.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=T,b.fillRect(0,0,64,64);const C=new Se(new Vt(1.5,2.9),new jt({map:new gi(w),color:s.glow,transparent:!0,opacity:.55,depthWrite:!1,blending:Gn}));C.rotation.x=-Math.PI/2,C.position.y=.03,C.renderOrder=1,C.name="underglow",e.add(C)}const _=new Rt;return _.position.set(0,.36,-.28),t.add(_),e.userData.seat=_,e}function up(s,{speed:e=0,steer:t=0,dt:n=.016,roll:i=0,pitch:r=0}){const o=s.userData;for(const a of o.wheels)a.w.rotation.x+=e/a.r*n,a.front&&(a.piv.rotation.y=t*.45);o.body.userData.steer&&(o.body.userData.steer.rotation.z=-t*1.2),o.body.rotation.z=i,o.body.rotation.x=r}function L1(s,e,t){const n=new st;return n.name="torso",n.userData.keep=!0,s.add(n),n.rotation.x=-.18,ae(Yi(Ki([{z:0,w:.15,h:.11,y:.02,n:2.6},{z:0,w:.17,h:.12,y:.14,n:2.6},{z:0,w:.2,h:.12,y:.3,n:2.8},{z:0,w:.14,h:.09,y:.4,n:2.4}].map((i,r)=>({...i,z:i.y,y:0})),5),24),e,n,[0,0,0],[-Math.PI/2,0,0]),n}function pa(s,e,t,n,i,r){const o=new I(...e),a=new I(...t),c=o.distanceTo(a),l=new Oh((n+i)/2,c,6,12),h=ae(l,r,s);return h.position.copy(o).add(a).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new I(0,1,0),a.clone().sub(o).normalize()),h}function D1(s,e,t,n,i,r,o){const a=[.13,.28,.5],c=[-.13,.28,.5];for(const[l,h]of[[1,a],[-1,c]]){const u=[l*.2,.38,.02],f=[l*.26,.2,.26];pa(e,u,f,.06,.055,t),pa(e,f,h,.05,.045,t),ae(new Xt(.062,14,10),t,e,u),ae(new Xt(.05,12,8),i,e,h,null,[1,.85,1.2]),ae(new on(.05,.012,6,14),n,e,[h[0],h[1],h[2]-.03],[.4,0,0]);const d=[l*.1,.02,0],p=[l*.14,.17,.36],v=[l*.12,0,.72];pa(e,d,p,.075,.065,r),pa(e,p,v,.06,.05,r),ae(new nt(.11,.12,.2),o,e,[v[0],v[1]-.02,v[2]+.05])}}function N1(s){const e=new st;e.name="driver",e.userData.keep=!0;const t=Ts(s.suit??s.paint,{metal:.1,rough:.55,clear:.2}),n=L1(e,t);ae(new nt(.3,.04,.24),Ts(s.accent,{metal:.2,rough:.5,clear:0}),n,[0,.26,.02]);const i=new st;i.name="head",i.userData.keep=!0,i.position.set(0,.66,.02),n.add(i);const r=Ts(s.helmet??s.accent,{metal:.5,rough:.2});return ae(new Xt(.22,32,22),r,i,null,null,[1,1.02,1.08]),ae(new Xt(.205,32,16,-Math.PI*.32,Math.PI*.64,Math.PI*.36,Math.PI*.26),Qt(657938,.05,.9,{envMapIntensity:2}),i,[0,0,.035],null,[1.02,1.02,1.08]),ae(new on(.2,.012,6,40,Math.PI),Qt(14540253,.3,.8),i,[0,.02,0],[0,Math.PI/2,0]),Object.assign(e.userData,{torso:n,head:i,earrings:[]}),D1(n,e,t,t,Qt(1447446,.6),t,Qt(1118481,.4)),e}function U1(s,{steer:e=0,t=0,boost:n=0,drift:i=0}){const r=s.userData;r.torso.rotation.z=-e*.16-i*.08,r.head.rotation.y=e*.35,r.head.rotation.z=-e*.08,r.head.rotation.x=-n*.08,r.hair&&(r.hair.rotation.x=-.03-n*.05+Math.sin(t*9)*.008);for(const o of r.earrings)o.rotation.x=.25+n*.3+Math.sin(t*7)*.12,o.rotation.z=e*.3}function F1(s){const e=new Map,t=new Map,n=s.clone();return fp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function fp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)fp(s.children[n],e.children[n],t)}let za=null,Zc=null;function O1(){return Zc||(Zc=new op().loadAsync("./assets/models/eve.glb").then(s=>(za=s.scene,za))),Zc}const Jc=.97,B1=1.12;new I;new I;const z1=new en,Gf=new en;function ka(s,e,t){s.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!1,!1);const n=s.getWorldPosition(new I),r=e.getWorldPosition(new I).sub(n).normalize(),o=z1.setFromUnitVectors(r,t.clone().normalize()),a=s.getWorldQuaternion(new en),c=s.parent.getWorldQuaternion(new en);s.quaternion.copy(c.invert().multiply(o.multiply(a))),s.updateWorldMatrix(!1,!0)}function Ti(s,e,t){s.updateWorldMatrix(!0,!1);const n=s.getWorldQuaternion(new en),i=s.parent.getWorldQuaternion(new en);Gf.setFromAxisAngle(e,t),s.quaternion.copy(i.invert().multiply(Gf.multiply(n))),s.updateWorldMatrix(!1,!0)}function Wf(s,e,t,n,i,r=1){const o=s.getWorldPosition(new I),a=e.getWorldPosition(new I),c=t.getWorldPosition(new I),l=o.distanceTo(a),h=a.distanceTo(c),u=Math.min(n.distanceTo(o),(l+h)*.999*r),f=n.clone().sub(o).normalize(),d=bd.clamp((l*l+u*u-h*h)/(2*l*u),-1,1),p=Math.acos(d),v=i.clone().sub(o);v.sub(f.clone().multiplyScalar(v.dot(f))).normalize();const g=o.clone().addScaledVector(f,Math.cos(p)*l).addScaledVector(v,Math.sin(p)*l);ka(s,e,g.clone().sub(o));const m=e.getWorldPosition(new I);ka(e,t,n.clone().sub(m))}function dp(){if(!za)throw new Error("eve.glb not loaded — call preloadEve() first");const s=new st;s.name="eve",s.userData.keep=!0,s.userData.isEve=!0;const e=F1(za);e.scale.setScalar(Jc),s.add(e);const t={};e.traverse(i=>{i.isBone&&(t[i.name]=i),i.isMesh&&(i.userData.noBake=!0,i.castShadow=!0,i.frustumCulled=!1)}),e.position.set(0,-.932*Jc+.02,.046*Jc-.02),t.Head&&t.Head.scale.setScalar(B1);const n=s.userData;n.bones=t,n.model=e,n.rest={};for(const i in t)n.rest[i]=t[i].quaternion.clone();return n.earrings=[],e.traverse(i=>{/hoop_pivot/i.test(i.name)&&n.earrings.push(i)}),n.t=0,n.curlSign=1,s}const k1=["index","middle","ring","pinky"];function pp(s,{steer:e=0,t=0,boost:n=0,drift:i=0,wheel:r=null}){var f,d;const o=s.userData,a=o.bones;if(!a)return;for(const p in a)a[p].quaternion.copy(o.rest[p]);s.updateWorldMatrix(!0,!0);const c=s.getWorldQuaternion(new en),l=(p,v,g)=>new I(p,v,g).applyQuaternion(c),h=(p,v,g)=>s.localToWorld(new I(p,v,g)),u=-e*.13-i*.06;a.spine_01&&Ti(a.spine_01,l(1,0,0),.1-n*.05),a.spine_02&&Ti(a.spine_02,l(1,0,0),.14),a.spine_03&&(Ti(a.spine_03,l(0,0,1),u),Ti(a.spine_03,l(1,0,0),.06)),a.neck_01&&Ti(a.neck_01,l(1,0,0),-.16),a.Head&&(Ti(a.Head,l(0,1,0),e*.32),Ti(a.Head,l(0,0,1),-e*.06));for(const[p,v]of[[1,"l"],[-1,"r"]]){const g=a["thigh_"+v],m=a["calf_"+v],S=a["foot_"+v];g&&(Wf(g,m,S,h(p*.15,.06,.74),h(p*.3,.9,.4)),a["ball_"+v]&&ka(S,a["ball_"+v],l(0,.25,1)))}for(const[p,v]of[[1,"l"],[-1,"r"]]){const g=a["upperarm_"+v],m=a["lowerarm_"+v],S=a["hand_"+v];if(!g)continue;let x;if(r){const T=(p>0?.55:-.55)*Math.PI/2;x=r.localToWorld(new I(Math.sin(T)*.15*p*p,Math.cos(T)*.15,.02)),x=r.localToWorld(new I(p*.135,.05,.03))}else x=h(p*.14,.29,.56);Wf(g,m,S,x,h(p*.6,-.2,-.1),1);const _=a["middle_01_"+v];_&&ka(S,_,l(-p*.25,.35,1));const w=a["index_01_"+v],b=a["pinky_01_"+v];if(w&&b){const T=b.getWorldPosition(new I).sub(w.getWorldPosition(new I)).normalize();for(const y of k1)for(let M=1;M<=3;M++){const A=a[y+"_0"+M+"_"+v];A&&Ti(A,T,(M===1?.9:1)*p*o.curlSign)}const C=a["thumb_02_"+v];C&&Ti(C,T,.4*p*o.curlSign)}}for(const p of o.earrings)p.rotation.x=((f=p.userData).rx??(f.rx=p.rotation.x))+Math.sin(t*7)*.1+n*.25,p.rotation.z=((d=p.userData).rz??(d.rz=p.rotation.z))+e*.35}function V1(s){const e=new Lh,t=new Se(new Xt(50,32,16),new $t({side:an,depthWrite:!1,uniforms:{},vertexShader:"varying vec3 vp; void main(){ vp = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vp; void main(){ vec3 d=normalize(vp); float h=d.y; vec3 top=vec3(0.10,0.07,0.20); vec3 hor=vec3(0.45,0.10,0.18); vec3 gr=vec3(0.03,0.02,0.04); vec3 c = h>0.? mix(hor,top,pow(h,0.6)) : mix(hor*0.4,gr,pow(-h,0.5)); gl_FragColor=vec4(c,1.); }"}));e.add(t);const n=(o,a,c,l)=>{const h=new Se(new Vt(l[0],l[1]),new jt({color:new ze(o).multiplyScalar(a),side:Wt}));h.position.set(...c),h.lookAt(0,0,0),e.add(h)};n(16725328,7,[18,22,-14],[14,14]),n(11563263,3,[-25,10,10],[16,6]),n(16769216,2.2,[0,30,20],[24,4]),n(16744512,1.5,[10,-2,25],[10,3]);const i=new sh(s),r=i.fromScene(e,.02);return i.dispose(),r.texture}const br=[{id:"eve",name:"Eve",playable:!0,driver:"eve",track:"crimson-cathedral",tagline:{pl:"Gotycka gitarzystka nocy",en:"Gothic guitarist of the night"},stats:{speed:4,accel:3,handling:4,weight:3},kart:{name:"Nocturne",paint:1182488,accent:11735598,accent2:4002400,glow:16720968,glow2:11685375,rim:10358568,rimStyle:"star",spoiler:"batwing",nose:"gothic",emblem:"bat",seat:3805006},colors:{ui:"#ff2d55",ui2:"#b24dff"},socials:[{id:"web",label:"eve-gothic.github.io",url:"https://eve-gothic.github.io/"},{id:"ig",label:"Instagram",url:"https://www.instagram.com/eve.ai.digital.legacy/"},{id:"fb",label:"Facebook",url:"https://www.facebook.com/profile.php?id=61590647888748"},{id:"x",label:"X",url:"https://x.com/EveGothicAI"}]},{id:"slot2",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#ff7ab8"}},{id:"slot3",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#7a5cff"}},{id:"slot4",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#36d6c3"}},{id:"slot5",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#ffb347"}}],mp=[{id:"r1",name:"Raven",driver:"helmet",stats:{speed:4,accel:3,handling:3,weight:3},kart:{paint:1911364,accent:5939455,glow:6730751,rim:2838410,spoiler:"wing",nose:"round",rimStyle:"disc",suit:2240847,helmet:9421567}},{id:"r2",name:"Thorn",driver:"helmet",stats:{speed:3,accel:4,handling:3,weight:2},kart:{paint:2112034,accent:8119146,glow:10223482,rim:3107628,spoiler:"wing",nose:"round",rimStyle:"star",suit:2506794,helmet:12055968}},{id:"r3",name:"Ember",driver:"helmet",stats:{speed:4,accel:2,handling:3,weight:4},kart:{paint:4857100,accent:16747050,glow:16752704,rim:9058834,spoiler:"wing",nose:"round",rimStyle:"disc",suit:5907472,helmet:16760944}},{id:"r4",name:"Wisp",driver:"helmet",stats:{speed:3,accel:3,handling:5,weight:2},kart:{paint:14210272,accent:10128639,glow:13154559,rim:7102402,spoiler:"wing",nose:"round",rimStyle:"star",suit:13157590,helmet:16777215}},{id:"r5",name:"Hex",driver:"helmet",stats:{speed:4,accel:3,handling:4,weight:3},kart:{paint:3804976,accent:16732088,glow:16739024,rim:9052010,spoiler:"wing",nose:"round",rimStyle:"disc",suit:4199482,helmet:16751320}}],$c=30,us={baseMax:27.5,offroad:.5,boostAdd:.42,driftTiers:[.75,1.5,2.35],driftBoost:[.55,.95,1.35]},Qs=16,fs=(s,e)=>{let t=s-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t};class H1{constructor(e,t,{id:n,isPlayer:i=!1}={}){this.track=e,this.def=t,this.id=n,this.isPlayer=i;const r=t.stats||{speed:3,accel:3,handling:3,weight:3};this.maxV=us.baseMax*(.9+r.speed*.035),this.accel=.5+r.accel*.075,this.turn=1.5+r.handling*.1,this.weight=.8+r.weight*.1,this.speedMul=1,this.reset(0,0)}reset(e,t){const n=this.track,i=n.pos(e,t),r=n.idxAt(e);this.x=i.x,this.z=i.z,this.y=i.y,this.vy=0,this.h=n.heading(r),this.vh=this.h,this.v=0,this.steerS=0,this.onGround=!0,this.air=0,this.trick=0,this.trickT=0,this.drift=0,this.driftCharge=0,this.driftTier=0,this.hop=0,this.slip=0,this.boost=0,this.boostKind=0,this.spin=0,this.invuln=0,this.shake=0,this.item=null,this.roulette=0,this.pending=null,this.proj=n.project(this.x,this.z,-1,{}),this.prevLapS=this.lapS(),this.lap=0,this.nextCP=Qs,this.finished=!1,this.finishTime=0,this.lastLapTime=0,this.lapStart=0,this.wrongWay=0,this.offroad=!1,this.wallRecover=0,this.events=[],this.lapTimes=[]}lapS(){const e=this.track.length,t=this.track.def.startU*e;return((this.proj.s-t)%e+e)%e}emit(e){this.events.push(e)}giveBoost(e,t=1){this.boost=Math.max(this.boost,e),this.boostKind=t,this.emit({type:"boost",kind:t})}hit(e="spin"){return this.invuln>0||this.spin>0?!1:(this.spin=1.05,this.v*=.35,this.drift=0,this.driftCharge=0,this.boost=0,this.shake=.7,this.emit({type:"hit",kind:e}),!0)}update(e,t,n){const i=this.track,r=i.f;this.events.length=0,this.boost>0&&(this.boost-=t),this.invuln>0&&(this.invuln-=t),this.shake>0&&(this.shake=Math.max(0,this.shake-t*1.6)),this.hop>0&&(this.hop=Math.max(0,this.hop-t*6)),this.wallRecover>0&&(this.wallRecover=Math.max(0,this.wallRecover-t));let o=e.steer,a=e.throttle,c=e.brake;this.spin>0&&(this.spin-=t,o=0,a=0,c=0,this.spin<=0&&(this.invuln=1)),this.finished&&!this.isPlayer&&(a=.6),this.steerS+=(o-this.steerS)*Math.min(1,t*(this.isPlayer?e.touch?15:7:8));const l=this.proj,h=Math.abs(l.d)>i.W/2+.4;this.offroad=h&&this.onGround;let u=this.maxV*this.speedMul;if(this.boost>0?u*=1+us.boostAdd:this.offroad&&(u*=us.offroad),this.onGround){if(a>0&&this.v>=-.5){const A=u*a;this.v<A?this.v+=(A-this.v)*this.accel*t+3.5*t:this.v+=(A-this.v)*Math.min(1,t*(this.offroad?2.2:.9))}else c>0?this.v>.5?this.v-=34*c*t:this.v=Math.max(-8,this.v-9*c*t):e.touch?(this.boost<=0&&(this.v-=Math.sign(this.v)*Math.min(Math.abs(this.v),(11+.4*Math.abs(this.v))*t)),Math.abs(this.v)<.35&&this.boost<=0&&(this.v=0)):this.v-=Math.sign(this.v)*Math.min(Math.abs(this.v),6*t);this.boost>0&&(this.v=Math.max(this.v,Math.min(u,this.v+40*t))),this.v-=r.ty[l.i]*$c*.25*t}const f=this.onGround&&this.v>9&&this.spin<=0;if(e.drift&&!this.driftHeld&&this.onGround&&this.spin<=0&&(this.hop=1,this.emit({type:"hop"}),this.onGround),e.drift&&f&&!this.drift&&Math.abs(this.steerS)>.25&&this.hop<.95&&(this.drift=Math.sign(this.steerS),this.driftCharge=0,this.driftTier=0,this.emit({type:"driftStart"})),this.drift)if(!e.drift||this.v<6||this.spin>0||this.offroad&&this.v<12)this.driftTier>0&&this.spin<=0&&this.giveBoost(us.driftBoost[this.driftTier-1],this.driftTier),this.emit({type:"driftEnd",tier:this.driftTier}),this.drift=0,this.driftCharge=0,this.driftTier=0;else{const A=(this.steerS*this.drift+1)/2;this.driftCharge+=t*(.75+.55*A);const F=this.driftCharge>us.driftTiers[2]?3:this.driftCharge>us.driftTiers[1]?2:this.driftCharge>us.driftTiers[0]?1:0;F!==this.driftTier&&(this.driftTier=F,this.emit({type:"driftTier",tier:F}))}this.driftHeld=!!e.drift;const d=Math.abs(this.v),p=Math.min(1,d/7)*(1-.28*Math.min(1,d/(this.maxV*1.2)));let v;if(this.drift){const A=(this.steerS*this.drift+1)/2;v=this.drift*(.5+.62*A)*this.turn*1.08*p}else v=-0+this.steerS*this.turn*p*Math.sign(this.v||1);this.onGround||(v*=.35),this.spin>0&&(v=0),this.h+=v*t;const g=this.drift?3.2:this.offroad?7:11;this.vh+=fs(this.h,this.vh)*Math.min(1,g*t),this.slip+=((this.drift?this.drift*.38:0)-this.slip)*Math.min(1,t*7);const m=this.x+Math.sin(this.vh)*this.v*t,S=this.z+Math.cos(this.vh)*this.v*t;this.x=m,this.z=S,i.project(this.x,this.z,l.i,l);const x=i.wall-.9;if(Math.abs(l.d)>x){const A=Math.sign(l.d),F=Math.abs(l.d)-x;this.x-=i.rightX(l.i)*A*(F+.12),this.z-=i.rightZ(l.i)*A*(F+.12);const k=i.heading(l.i);fs(this.vh,k);const B=(Math.sin(this.vh)*i.rightX(l.i)+Math.cos(this.vh)*i.rightZ(l.i))*A*Math.sign(this.v||1),H=this.v>=-1?k:k+Math.PI;if(B>.02){const G=Math.min(1,B);this.v*=1-Math.min(.35,G*.55);const K=H+A*.08*Math.sign(this.v||1);this.vh+=fs(K,this.vh),this.h+=fs(K,this.h)*Math.min(1,.55+G*.55),this.wallRecover=.85,G>.15&&Math.abs(this.v)>5&&(this.emit({type:"wall",power:G*Math.abs(this.v)}),this.shake=Math.min(1,.22+G*.55)),this.drift&&G>.28&&(this.drift=0,this.driftCharge=0,this.driftTier=0)}else this.h+=fs(H,this.h)*Math.min(1,t*4.5),this.vh+=fs(this.h,this.vh)*Math.min(1,t*6),this.wallRecover=Math.max(this.wallRecover,.35);i.project(this.x,this.z,l.i,l)}const _=i.height(l.i,l.fr,l.d);if(this.onGround){const A=(_-this.y)/Math.max(t,1e-4);A<this.vy-$c*t*1.5&&this.v>12?(this.onGround=!1,this.air=0,this.trick=0):(this.vy=A,this.y=_)}this.onGround||(this.air+=t,this.vy-=$c*t,this.y+=this.vy*t,e.drift&&!this.trickHeld&&this.air>.05&&!this.trick&&(this.trick=1,this.trickT=0,this.emit({type:"trick"})),this.trick&&(this.trickT+=t),this.y<=_&&(this.y=_,this.onGround=!0,this.vy=0,this.emit({type:"land",air:this.air}),this.trick&&this.air>.3&&this.giveBoost(.75,4),this.trick=0,this.shake=Math.max(this.shake,Math.min(.5,this.air*.6)))),this.trickHeld=!!e.drift;const w=i.length,b=this.lapS(),T=this.prevLapS,C=w/Qs,y=Math.floor(b/C);T>w*.75&&b<w*.25?this.nextCP===Qs&&(this.lap++,this.nextCP=1,this.lap>1&&this.lapTimes.push(n-this.lapStart),this.lapStart=n,this.emit({type:"lap",lap:this.lap})):T<w*.25&&b>w*.75?this.nextCP===1&&this.lap>0&&(this.lap--,this.nextCP=Qs):y===this.nextCP&&this.nextCP<Qs&&this.nextCP++,this.prevLapS=b;const M=Math.cos(fs(this.h,i.heading(l.i)));this.wrongWay=M<-.3&&Math.abs(this.v)>3?this.wrongWay+t:0}raceDist(){const e=this.track.length,t=this.lapS();return this.nextCP===Qs&&t>e*.5?this.lap*e-(e-t):(this.lap-1)*e+t}}function G1(s){for(let e=0;e<s.length;e++)for(let t=e+1;t<s.length;t++){const n=s[e],i=s[t],r=i.x-n.x,o=i.z-n.z,a=r*r+o*o;if(a>2.1*2.1||Math.abs(n.y-i.y)>1.5)continue;const c=Math.sqrt(a)||.01,l=2.1-c,h=r/c,u=o/c,f=i.weight/(n.weight+i.weight),d=1-f;n.x-=h*l*f,n.z-=u*l*f,i.x+=h*l*d,i.z+=u*l*d;const p=(n.v-i.v)*.25;n.v-=p*f*.8,i.v+=p*d*.8,l>.25&&(n.emit({type:"bump"}),i.emit({type:"bump"}),n.shake=Math.max(n.shake,.25),i.shake=Math.max(i.shake,.25))}}const Qc={easy:{speed:.8,skill:.5,items:.4,band:.12},normal:{speed:.9,skill:.75,items:.7,band:.1},hard:{speed:1,skill:.95,items:1,band:.05}},W1=(s,e)=>{let t=s-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t};function X1(s){const e=s.N,t=s.f,n=new Float32Array(e),i=s.W;for(let o=0;o<e;o++){let a=0;for(let c=-10;c<=40;c++)a+=t.k[s.wrap(o+c)];a/=51,n[o]=Math.max(-i*.36,Math.min(i*.36,a*260))}const r=new Float32Array(e);for(let o=0;o<e;o++){let a=0;for(let c=-25;c<=25;c++)a+=n[s.wrap(o+c)];r[o]=a/51}return r}class Xf{constructor(e,t,n,i,r){this.k=e,this.t=t,this.line=n,this.diff=i,this.R=r,this.offset=(r()-.5)*t.W*.35,this.offT=0,this.mistake=0,this.itemDelay=1+r()*3,this.driftWant=0,this.skill=i.skill*(.92+r()*.1)}think(e,t,n){const i=this.k,r=this.t,o=r.f,a=i.proj;this.offT-=e,this.offT<0&&(this.offT=2+this.R()*4,this.offset=(this.R()-.5)*r.W*.4);const c=i.raceDist()-n.raceDist();let l=1;const h=this.diff.band;n.finished||(c>40?l=1-h*Math.min(1,(c-40)/120):c<-30&&(l=1+h*Math.min(1.4,(-c-30)/100))),i.speedMul=this.diff.speed*l*(.97+this.skill*.04);const u=7+Math.abs(i.v)*.55,f=r.wrap(a.i+Math.round(u/r.ds));let d=this.line[f]+this.offset*.6;for(const M of t){if(M===i)continue;const A=M.raceDist()-i.raceDist();A>0&&A<9&&Math.abs(M.proj.d-d)<2.2&&(d+=(M.proj.d>d?-1:1)*2.6)}d=Math.max(-r.W/2+1.2,Math.min(r.W/2-1.2,d));const p=o.x[f]+r.rightX(f)*d,v=o.z[f]+r.rightZ(f)*d,g=Math.atan2(p-i.x,v-i.z);let m=W1(g,i.h);this.mistake>0?(this.mistake-=e,m+=.25):this.R()<e*(1-this.skill)*.12&&(this.mistake=.4+this.R()*.5);let S=Math.max(-1,Math.min(1,m*2.4)),x=0;for(let M=4;M<60;M+=4)x=Math.max(x,Math.abs(o.k[r.wrap(a.i+M)]));const _=Math.sqrt(19/Math.max(x,.001))*(.9+this.skill*.25);let w=1,b=0;i.v>_+2&&(w=0,b=Math.min(1,(i.v-_)/8));const T=Math.abs(o.k[a.i]);let C=!1;this.skill>.6&&T>.018&&i.v>14?this.driftWant=Math.min(1,this.driftWant+e*2):this.driftWant=Math.max(0,this.driftWant-e*3),this.driftWant>.5&&(C=!0),i.drift&&-Math.sign(o.k[a.i])!==i.drift&&T>.006&&(C=!1),i.drift&&(S=Math.max(-1,Math.min(1,m*3)));let y=!1;return i.item&&i.roulette<=0&&(this.itemDelay-=e,this.itemDelay<0&&this.R()<this.diff.items&&(i.item==="boost"?y=T<.008:i.item==="thorns"?y=t.some(M=>M!==i&&i.raceDist()-M.raceDist()>2&&i.raceDist()-M.raceDist()<25):i.item==="bat"&&(y=t.some(M=>M!==i&&M.raceDist()-i.raceDist()>5&&M.raceDist()-i.raceDist()<90)),y&&(this.itemDelay=2+this.R()*4)),this.itemDelay<-8&&(y=!0)),{steer:S,throttle:w,brake:b,drift:C,item:y}}}class qf{constructor(e,t,n){this.max=e,this.n=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e);const i=new vt;i.setAttribute("position",new St(this.pos,3).setUsage(Ro)),i.setAttribute("color",new St(this.col,3).setUsage(Ro)),i.setAttribute("size",new St(this.size,1).setUsage(Ro)),i.setAttribute("alpha",new St(this.alpha,1).setUsage(Ro)),this.geo=i;const r=new $t({uniforms:{map:{value:n},scale:{value:400}},transparent:!0,depthWrite:!1,blending:t?Gn:bs,vertexColors:!0,vertexShader:"attribute float size; attribute float alpha; varying vec3 vC; varying float vA; uniform float scale; void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = size*scale/(-mv.z); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, t.a*vA); if (gl_FragColor.a < 0.01) discard; }"});this.points=new or(i,r),this.points.frustumCulled=!1,this.points.renderOrder=5}spawn(e,t,n,i,r,o,a,c,l,h,u,{grow:f=0,drag:d=1.5,grav:p=0}={}){let v=this.n<this.max?this.n++:Math.floor(Math.random()*this.max);this.pos[v*3]=e,this.pos[v*3+1]=t,this.pos[v*3+2]=n,this.vel[v*3]=i,this.vel[v*3+1]=r,this.vel[v*3+2]=o,this.col[v*3]=a,this.col[v*3+1]=c,this.col[v*3+2]=l,this.size[v]=h,this.life[v]=u,this.maxLife[v]=u,this.grow[v]=f,this.drag[v]=d,this.grav[v]=p,this.alpha[v]=1}update(e){let t=0;for(;t<this.n;){if(this.life[t]-=e,this.life[t]<=0){this.n--,this.copy(this.n,t);continue}const n=Math.max(0,1-this.drag[t]*e);this.vel[t*3]*=n,this.vel[t*3+1]=this.vel[t*3+1]*n-this.grav[t]*e,this.vel[t*3+2]*=n,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,this.size[t]+=this.grow[t]*e;const i=this.life[t]/this.maxLife[t];this.alpha[t]=Math.min(1,i*2.2),t++}for(let n=this.n;n<Math.min(this.n+8,this.max);n++)this.alpha[n]=0;this.geo.setDrawRange(0,this.n);for(const n of["position","color","size","alpha"])this.geo.attributes[n].needsUpdate=!0}copy(e,t){for(let n=0;n<3;n++)this.pos[t*3+n]=this.pos[e*3+n],this.vel[t*3+n]=this.vel[e*3+n],this.col[t*3+n]=this.col[e*3+n];this.size[t]=this.size[e],this.life[t]=this.life[e],this.maxLife[t]=this.maxLife[e],this.grow[t]=this.grow[e],this.drag[t]=this.drag[e],this.grav[t]=this.grav[e],this.alpha[t]=this.alpha[e]}}const jf=[[1,1,1],[.35,.65,1.6],[1.8,.75,.2],[1.4,.35,2],[1.9,.2,.35]];class q1{constructor(e,t){const n=Oa(),i=t==="low"?.5:1;this.add=new qf(Math.round(1400*i),!0,n),this.smoke=new qf(Math.round(500*i),!1,n),e.add(this.add.points),e.add(this.smoke.points),this.mul=i}setScale(e){this.add.points.material.uniforms.scale.value=e*.6,this.smoke.points.material.uniforms.scale.value=e*.6}sparks(e,t,n,i,r=2,o=[0,0]){const a=jf[i]||jf[0];for(let c=0;c<r*this.mul;c++)this.add.spawn(e,t,n,o[0]*4+(Math.random()-.5)*5,1.5+Math.random()*3.5,o[1]*4+(Math.random()-.5)*5,a[0],a[1],a[2],.16+Math.random()*.12,.25+Math.random()*.25,{drag:2,grav:14})}flame(e,t,n,i,r,o,a=1){const c=a===4?[1.6,.5,2]:a>=3?[1.5,.35,2.1]:[2,.55,.18];this.add.spawn(e,t,n,i+(Math.random()-.5),r+Math.random()*.5,o+(Math.random()-.5),c[0],c[1],c[2],.42+Math.random()*.2,.18+Math.random()*.1,{grow:-1.2,drag:3}),this.add.spawn(e,t,n,i*.6,r,o*.6,1.6,1.3,1.6,.18,.08,{drag:2})}dust(e,t,n,i=.5,r=.42,o=.4,a=1){this.smoke.spawn(e,t,n,(Math.random()-.5)*1.5,.6+Math.random(),(Math.random()-.5)*1.5,i,r,o,.6*a,.6+Math.random()*.4,{grow:2.2*a,drag:1.2})}burst(e,t,n,i,r=24,o=8,a=.3){for(let c=0;c<r*this.mul;c++){const l=Math.random()*Math.PI*2,h=(Math.random()-.3)*1.2;this.add.spawn(e,t,n,Math.cos(l)*o*Math.cos(h),Math.sin(h)*o+2,Math.sin(l)*o*Math.cos(h),i[0],i[1],i[2],a*(.6+Math.random()*.8),.4+Math.random()*.4,{drag:2.5,grav:6})}}update(e){this.add.update(e),this.smoke.update(e)}}const j1=["boost","thorns","bat"];function Y1(s,e=Math.random){const t={boost:.2+.4*s,thorns:.55-.45*s,bat:.25+.15*s},n=t.boost+t.thorns+t.bat;let i=e()*n;for(const r of j1)if((i-=t[r])<=0)return r;return"boost"}function K1(){const s=document.createElement("canvas");s.width=s.height=256;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,256,256);t.addColorStop(0,"#5b1a8a"),t.addColorStop(1,"#a3122b"),e.fillStyle=t,e.fillRect(0,0,256,256),e.strokeStyle="#ffd27a",e.lineWidth=10,e.strokeRect(12,12,232,232),e.font="700 170px Cinzel, Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff",e.shadowColor="#ff2d55",e.shadowBlur=20,e.fillText("?",128,140);const n=new gi(s);return n.colorSpace=It,n}function Z1(){const s=new st,e=Qt(5899796,.45,.1),t=Qt(1443338,.5),n=Qt(989712,.6),i=Qt(2755086,.4);for(let r=0;r<3;r++)ae(new on(.62-r*.08,.05,6,18),n,s,[0,.07+r*.03,0],[Math.PI/2,0,r]);for(let r=0;r<14;r++){const o=r/14*Math.PI*2;ae(new Tn(.045,.22,5),i,s,[Math.cos(o)*.62,.12,Math.sin(o)*.62],[.6*Math.sin(o*3),0,Math.cos(o)*.9])}for(let r=0;r<3;r++)for(let o=0;o<5+r;o++){const a=o/(5+r)*Math.PI*2+r,c=.08+r*.09;ae(new Xt(.16-r*.02,10,6,0,Math.PI),r===2?t:e,s,[Math.cos(a)*c,.32-r*.06,Math.sin(a)*c],[.5+r*.35,-a+Math.PI/2,0],[1,1.2,.4])}return ae(new Xt(.09,10,8),Mo(16719936,1.6),s,[0,.38,0]),Ja(s,()=>!1),s}function J1(){const s=new st,e=Qt(1182232,.4,.2);ae(new Xt(.28,12,8),e,s,null,null,[1,.9,1.4]),ae(new Xt(.2,12,8),e,s,[0,.12,.32]);for(const i of[-1,1])ae(new Tn(.07,.22,4),e,s,[i*.1,.32,.32]),ae(new Xt(.04,8,6),Mo(16720968,3),s,[i*.08,.16,.5]);const t=[[0,0],[.5,.25],[1.1,.35],[1.3,.1],[1,-.05],[.8,-.25],[.55,-.1],[.3,-.28],[.1,-.08]],n=[];for(const i of[-1,1]){const r=new st;r.position.set(i*.18,.05,0),s.add(r),r.userData.keep=!0,ae(no(t,.03,.01,2),Qt(2755130,.5,.1,{emissive:3149898,emissiveIntensity:1}),r,[0,0,0],[Math.PI/2,0,0]),i<0&&(r.scale.x=-1),n.push(r)}return Ja(s,i=>i.userData.keep),s.userData.wings=n,s.scale.setScalar(1.3),s}class $1{constructor(e,t,n,i,r){this.scene=e,this.t=t,this.fx=i,this.audio=r,this.boxes=[],this.traps=[],this.bats=[];const o=K1(),a=new lt({map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:.9,roughness:.25,metalness:.2,transparent:!0,opacity:.92}),c=new nt(1.25,1.25,1.25),l=t.length,h=n.itemRows||[],u=5;this.boxMesh=new Nh(c,a,h.length*u),this.boxMesh.frustumCulled=!1,e.add(this.boxMesh);for(const f of h)for(let d=0;d<u;d++){const p=(d-(u-1)/2)*(t.W/u)*.95,v=f*l,g=t.pos(v,p);this.boxes.push({x:g.x,y:g.y+1.3,z:g.z,s:v,d:p,alive:1,t:0,ph:Math.random()*6})}this.roseProto=Z1(),this.batProto=J1(),this.dummy=new Rt,this.pads=(n.boostPads||[]).map(f=>({s:f*l,d:0})),this.padMesh=this.buildPads()}buildPads(){const e=document.createElement("canvas");e.width=128,e.height=256;const t=e.getContext("2d");t.fillStyle="#1a0510",t.fillRect(0,0,128,256);for(let o=0;o<3;o++){const a=200-o*70,c=t.createLinearGradient(0,a,0,a-60);c.addColorStop(0,"#ff2d55"),c.addColorStop(1,"#ffb070"),t.fillStyle=c,t.beginPath(),t.moveTo(14,a),t.lineTo(64,a-55),t.lineTo(114,a),t.lineTo(114,a-22),t.lineTo(64,a-77),t.lineTo(14,a-22),t.closePath(),t.fill()}const n=new gi(e);n.colorSpace=It;const i=new lt({map:n,emissive:16777215,emissiveMap:n,emissiveIntensity:1.4,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2}),r=new st;for(const o of this.pads)for(const a of[-2.4,2.4]){const c=this.t.idxAt(o.s),l=this.t.pos(o.s,a),h=new Se(new Vt(3.6,5.2),i);h.rotation.order="YXZ",h.rotation.set(-Math.PI/2,this.t.heading(c)+Math.PI,0),h.position.set(l.x,l.y+.05,l.z),r.add(h)}return this.scene.add(r),r}useItem(e,t,n){const i=e.item;if(!(!i||e.roulette>0)){if(e.item=null,i==="boost")e.giveBoost(1.7,5),this.audio?.play("boost",e);else if(i==="thorns"){const o=e.x+Math.sin(e.h)*-3.2,a=e.z+Math.cos(e.h)*-3.2,c=this.t.project(o,a,e.proj.i,{}),l=this.roseProto.clone(),h=this.t.height(c.i,c.fr,c.d);if(l.position.set(o,h,a),this.scene.add(l),this.traps.push({m:l,x:o,y:h,z:a,owner:e,arm:.4,life:60}),this.audio?.play("drop",e),this.traps.length>12){const u=this.traps.shift();this.scene.remove(u.m)}}else if(i==="bat"){const r=n.indexOf(e),o=r>0?n[r-1]:null,a=this.batProto.clone();a.userData.wings=[a.children.find(c=>c.userData.keep),a.children.filter(c=>c.userData.keep)[1]],this.scene.add(a),this.bats.push({m:a,s:e.proj.s+2.5,d:e.proj.d,y:e.y+1,owner:e,target:o,life:9,x:e.x,z:e.z,homing:!1}),this.audio?.play("bat",e)}}}update(e,t,n,i){const r=this.t,o=r.length;let a=0;for(const c of this.boxes){c.alive||(c.t+=e,c.t>3&&(c.alive=1,c.t=0,c.grow=0)),c.alive&&c.grow<1&&(c.grow=Math.min(1,(c.grow||0)+e*3));const l=c.alive?c.grow??1:1e-4;if(this.dummy.position.set(c.x,c.y+Math.sin(t*2.5+c.ph)*.18,c.z),this.dummy.rotation.set(t*.9+c.ph,t*1.3+c.ph,.4),this.dummy.scale.setScalar(l),this.dummy.updateMatrix(),this.boxMesh.setMatrixAt(a++,this.dummy.matrix),c.alive&&c.grow>=.5){for(const h of n)if((h.x-c.x)**2+(h.z-c.z)**2<4&&Math.abs(h.y+.7-c.y)<2){if(c.alive=0,c.t=0,this.fx.burst(c.x,c.y,c.z,[1.4,.4,1.8],20,7,.25),!h.item&&h.roulette<=0){const u=i.indexOf(h)/Math.max(1,n.length-1);h.roulette=h.isPlayer?1.5:1,h.pending=Y1(u),this.audio?.play("box",h)}break}}}this.boxMesh.instanceMatrix.needsUpdate=!0;for(const c of n)c.roulette>0&&(c.roulette-=e,c.roulette<=0&&(c.item=c.pending,c.pending=null,c.emit({type:"itemReady",item:c.item})));for(const c of n)for(const l of this.pads)((c.proj.s-l.s)%o+o)%o<5.2&&Math.abs(c.proj.d)<4.3&&c.onGround&&c.boost<.9&&c.giveBoost(1.1,6);for(let c=this.traps.length-1;c>=0;c--){const l=this.traps[c];if(l.arm-=e,l.life-=e,l.m.rotation.y+=e*.6,l.life<=0){this.scene.remove(l.m),this.traps.splice(c,1);continue}if(!(l.arm>0)){for(const h of n)if((h.x-l.x)**2+(h.z-l.z)**2<1.5*1.5&&Math.abs(h.y-l.y)<1.5){h.hit("thorns")&&(this.fx.burst(l.x,l.y+.4,l.z,[1.6,.1,.25],26,6,.3),this.audio?.play("hit",h),h.hitBy=l.owner),this.scene.remove(l.m),this.traps.splice(c,1);break}}}for(let c=this.bats.length-1;c>=0;c--){const l=this.bats[c];l.life-=e;let h=l.target&&!l.target.finished?l.target:null;if(h&&((h.proj.s-l.s)%o+o)%o<22&&(l.homing=!0),l.homing&&h){const d=h.x-l.x,p=h.z-l.z,v=h.y+.8-l.y,g=Math.hypot(d,p)||1,m=52;if(l.x+=d/g*m*e,l.z+=p/g*m*e,l.y+=v*Math.min(1,e*6),l.m.rotation.y=Math.atan2(d,p),g<1.6){h.hit("bat")&&(this.audio?.play("hit",h),h.hitBy=l.owner),this.fx.burst(l.x,l.y,l.z,[1.2,.4,2],34,9,.35),this.scene.remove(l.m),this.bats.splice(c,1);continue}const S=r.project(l.x,l.z,r.idxAt(l.s),{});l.s=S.s}else{l.s+=46*e;const d=h?h.proj.d:l.d;l.d+=(d-l.d)*Math.min(1,e*2);const p=r.pos(l.s,l.d);l.x=p.x,l.z=p.z,l.y+=(p.y+1.2-l.y)*Math.min(1,e*5),l.m.rotation.y=r.heading(r.idxAt(l.s))}l.m.position.set(l.x,l.y+Math.sin(t*9)*.15,l.z);const u=Math.sin(t*26)*.7,f=l.m.children.filter(d=>d.userData.keep);f[0]&&(f[0].rotation.z=u),f[1]&&(f[1].rotation.z=-u),Math.random()<.8&&this.fx.add.spawn(l.x,l.y,l.z,0,.3,0,.9,.25,1.6,.35,.35,{grow:-.6,drag:1});for(const d of n)if(!(d===l.owner||d===h)&&(d.x-l.x)**2+(d.z-l.z)**2<1.4*1.4&&Math.abs(d.y+.8-l.y)<1.5){d.hit("bat")&&this.audio?.play("hit",d),this.fx.burst(l.x,l.y,l.z,[1.2,.4,2],30,8,.3),l.life=0;break}l.life<=0&&(this.scene.remove(l.m),this.bats.splice(c,1))}}}let be=null,er,lr,In,bn=null,hr=null;const Va={music:.55,sfx:.8};function Q1(){if(be)return be.state==="suspended"&&be.resume(),be;const s=window.AudioContext||window.webkitAudioContext;return s?(be=new s({latencyHint:"interactive"}),er=be.createDynamicsCompressor(),er.threshold.value=-8,er.ratio.value=6,er.connect(be.destination),lr=be.createGain(),lr.gain.value=Va.music,lr.connect(er),In=be.createGain(),In.gain.value=Va.sfx,In.connect(er),be):null}function Jh(s,e){Va.music=s,Va.sfx=e,lr&&(lr.gain.value=s,In.gain.value=e)}function eS(s){be&&(s?be.suspend():be.resume())}let el=null;function hh(){if(el)return el;const s=be.createBuffer(1,be.sampleRate*1.5,be.sampleRate),e=s.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;return el=s}function gp(s,e,t,n,i,r=1e-4){s.gain.cancelScheduledValues(e),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(n,e+t),s.gain.exponentialRampToValueAtTime(r,e+t+i)}function Gt(s,e,t,n="square",i=.2,r=In,o=0){const a=be.createOscillator(),c=be.createGain();a.type=n,a.frequency.setValueAtTime(s,e),o&&a.frequency.exponentialRampToValueAtTime(Math.max(20,s*o),e+t),gp(c,e,.005,i,t),a.connect(c),c.connect(r),a.start(e),a.stop(e+t+.05)}function ds(s,e,t,n,i=.3,r=1,o="bandpass"){const a=be.createBufferSource();a.buffer=hh();const c=be.createBiquadFilter();c.type=o,c.Q.value=r,c.frequency.setValueAtTime(t,s),c.frequency.exponentialRampToValueAtTime(n,s+e);const l=be.createGain();gp(l,s,.01,i,e),a.connect(c),c.connect(l),l.connect(In),a.start(s),a.stop(s+e+.05)}function tS(s=2.4){const t=new Float32Array(512);for(let n=0;n<512;n++){const i=n*2/512-1;t[n]=Math.tanh(i*s)/Math.tanh(s)}return t}let tl=null;function nS(){if(!be||bn)return;tl||(tl=tS(2.2));const s=be.createOscillator();s.type="sine";const e=be.createOscillator();e.type="triangle";const t=be.createOscillator();t.type="sawtooth";const n=be.createGain();n.gain.value=.52;const i=be.createGain();i.gain.value=.55;const r=be.createGain();r.gain.value=.34;const o=be.createWaveShaper();o.curve=tl,o.oversample="2x";const a=be.createBiquadFilter();a.type="lowpass",a.frequency.value=320,a.Q.value=.7;const c=be.createBiquadFilter();c.type="lowpass",c.frequency.value=460,c.Q.value=.65;const l=be.createBufferSource();l.buffer=hh(),l.loop=!0;const h=be.createBiquadFilter();h.type="lowpass",h.frequency.value=210,h.Q.value=.7;const u=be.createGain();u.gain.value=.14;const f=be.createGain();f.gain.value=0,s.connect(n),n.connect(f),e.connect(i),i.connect(a),t.connect(o),o.connect(r),r.connect(a),a.connect(c),c.connect(f),l.connect(h),h.connect(u),u.connect(f),f.connect(In),s.start(),e.start(),t.start(),l.start();const d=be.createBufferSource();d.buffer=hh(),d.loop=!0;const p=be.createBiquadFilter();p.type="bandpass",p.frequency.value=680,p.Q.value=1.6;const v=be.createGain();v.gain.value=0,d.connect(p),p.connect(v),v.connect(In),d.start(),bn={sub:s,core:e,growl:t,exSrc:l,lp1:a,lp2:c,exLp:h,g:f},hr={dn:d,df:p,dg:v}}function $h(){if(!bn)return;const s=be.currentTime;bn.g.gain.setTargetAtTime(0,s,.1),hr.dg.gain.setTargetAtTime(0,s,.05);const e=bn,t=hr;setTimeout(()=>{try{e.sub.stop(),e.core.stop(),e.growl.stop(),e.exSrc.stop(),t.dn.stop()}catch{}},400),bn=null,hr=null}function nl(s,e,t,n,i,r,o){if(!bn)return;const a=be.currentTime,c=Math.min(1.25,Math.abs(s)/Math.max(1,e)),l=Math.min(3,Math.floor(c*3.8)),h=Math.min(1,c*3.8-l),u=46+l*12+h*34+(r?12:0)+(o?8:0);bn.sub.frequency.setTargetAtTime(u*.5,a,.05),bn.core.frequency.setTargetAtTime(u,a,.045),bn.growl.frequency.setTargetAtTime(u*1.005,a,.045);const f=240+c*240+t*90+(r?120:0);bn.lp1.frequency.setTargetAtTime(f,a,.06),bn.lp2.frequency.setTargetAtTime(f*1.25,a,.06),bn.exLp.frequency.setTargetAtTime(160+c*180+(r?80:0),a,.06),bn.g.gain.setTargetAtTime(.055+t*.075+c*.045+(r?.025:0),a,.08),hr.dg.gain.setTargetAtTime(n?.035+i*.012:0,a,.05),hr.df.frequency.setTargetAtTime(620+i*110,a,.06)}function rn(s,e={}){if(!be)return;const t=be.currentTime;switch(s){case"count":Gt(440,t,.28,"square",.18),Gt(880,t,.28,"sine",.08);break;case"go":Gt(880,t,.6,"square",.2),Gt(1320,t,.6,"sine",.1);break;case"box":[988,1319,1568,1976].forEach((n,i)=>Gt(n,t+i*.05,.12,"triangle",.12));break;case"tick":Gt(1200+Math.random()*400,t,.04,"square",.05);break;case"ready":Gt(660,t,.1,"triangle",.15),Gt(990,t+.08,.16,"triangle",.15);break;case"boost":ds(t,.55,160,780,.32,.7,"lowpass"),Gt(92,t,.32,"triangle",.22,In,1.8),Gt(184,t+.02,.26,"sine",.12,In,1.5);break;case"tier":Gt(e.tier===1?784:e.tier===2?988:1319,t,.12,"triangle",.1);break;case"hop":ds(t,.08,800,400,.08,1,"lowpass");break;case"land":ds(t,.15,300,80,.25,1,"lowpass");break;case"trick":Gt(1046,t,.08,"triangle",.12),Gt(1568,t+.07,.12,"triangle",.12);break;case"drop":Gt(300,t,.15,"triangle",.15,In,.6);break;case"bat":ds(t,.4,1800,600,.2,6),Gt(1400,t,.3,"sine",.06,In,.5);break;case"hit":ds(t,.45,2e3,200,.4,.7),Gt(520,t,.5,"square",.12,In,.3);break;case"wall":ds(t,.18,900,150,Math.min(.35,.1+(e.power||0)*.01),1);break;case"bump":ds(t,.1,600,200,.15,1);break;case"lap":[523,659,784].forEach((n,i)=>Gt(n,t+i*.08,.16,"triangle",.12));break;case"final":[587,698,880,1175].forEach((n,i)=>Gt(n,t+i*.1,.22,"triangle",.12));break;case"win":[523,659,784,1046,784,1046].forEach((n,i)=>Gt(n,t+i*.12,.25,"triangle",.13));break;case"ui":Gt(880,t,.05,"triangle",.08);break}}let $n=null,ci=null,Es=null,ys=0,Qn=null,Ms=0,Ji=0,Ii=120,ur=120,fr=null;const Ha=new Set,nr={menu:{bpm:84,drums:0,bass:.55,arp:0,pad:1,lead:0,bright:1100},race:{bpm:122,drums:1,bass:1,arp:.55,pad:.8,lead:0,bright:2200},final:{bpm:132,drums:1,bass:1,arp:.7,pad:.85,lead:.45,bright:2600}},ma=.5,Zi=s=>440*Math.pow(2,(s-69)/12),iS=[{root:38,ch:[62,65,69]},{root:34,ch:[58,62,65]},{root:36,ch:[60,64,67]},{root:33,ch:[57,60,64]},{root:38,ch:[62,65,69]},{root:34,ch:[58,62,65]},{root:36,ch:[60,64,67]},{root:33,ch:[57,60,64]}],sS=[74,0,72,0,70,0,72,69,74,0,77,0,76,0,72,0];function vp(){if($n||!be)return;$n=be.createGain(),$n.gain.value=0,ci=be.createBiquadFilter(),ci.type="lowpass",ci.frequency.value=2200,ci.Q.value=.6;const s=be.createBiquadFilter();s.type="highpass",s.frequency.value=32,s.Q.value=.7;const e=be.createDynamicsCompressor();e.threshold.value=-20,e.knee.value=18,e.ratio.value=3.5,e.attack.value=.01,e.release.value=.22;const t=be.createBiquadFilter();t.type="lowpass",t.frequency.value=7500,t.Q.value=.5,$n.connect(ci),ci.connect(s),s.connect(e),e.connect(t),t.connect(lr);const n=be.createConvolver(),i=be.createBuffer(2,Math.floor(be.sampleRate*1.8),be.sampleRate);for(let c=0;c<2;c++){const l=i.getChannelData(c);for(let h=0;h<l.length;h++)l[h]=(Math.random()*2-1)*Math.pow(1-h/l.length,2.6)}n.buffer=i;const r=be.createGain();r.gain.value=.28;const o=be.createBiquadFilter();o.type="lowpass",o.frequency.value=3200,n.connect(o),o.connect(r),r.connect($n),uh=n,fh=be.createBuffer(1,be.sampleRate,be.sampleRate);const a=fh.getChannelData(0);for(let c=0;c<a.length;c++)a[c]=Math.random()*2-1}let uh=null,fh=null;function Qh(s,e,t){const n={nodes:s,src:e,end:t};Ha.add(n),e.onended=()=>{Ha.delete(n);for(const i of s)try{i.disconnect()}catch{}}}function dh(s=.25){if(!be)return;const e=be.currentTime;for(const t of Ha)try{const n=t.nodes[0];n.gain.cancelScheduledValues(e),n.gain.setTargetAtTime(0,e,s/3),t.src.stop(e+s+.05)}catch{}}function Ri(s,e,t,n){const{type:i="triangle",peak:r=.1,a:o=.01,r:a=.08,cut:c=2e3,cutEnd:l=0,q:h=.7,detune:u=0,dest:f=$n,send:d=0,slide:p=0}=n,v=be.createGain(),g=be.createBiquadFilter();g.type="lowpass",g.Q.value=h,g.frequency.setValueAtTime(c,e),l&&g.frequency.exponentialRampToValueAtTime(l,e+t),v.gain.setValueAtTime(0,e),v.gain.linearRampToValueAtTime(r,e+o),v.gain.setValueAtTime(r,e+Math.max(o,t)),v.gain.linearRampToValueAtTime(0,e+Math.max(o,t)+a);const m=[];for(const S of u?[-u,u]:[0]){const x=be.createOscillator();x.type=i,x.frequency.setValueAtTime(s,e),p&&x.frequency.exponentialRampToValueAtTime(s*p,e+t),x.detune.value=S,x.connect(g),x.start(e),x.stop(e+Math.max(o,t)+a+.02),m.push(x)}g.connect(v),v.connect(f),d&&uh&&v.connect(uh),Qh([v,g,...m],m[0],e+t+a)}function il(s,e,t){const{peak:n=.1,type:i="highpass",freq:r=6e3,q:o=.7,a=.002}=t,c=be.createBufferSource();c.buffer=fh;const l=be.createBiquadFilter();l.type=i,l.frequency.value=r,l.Q.value=o;const h=be.createGain();h.gain.setValueAtTime(0,s),h.gain.linearRampToValueAtTime(n,s+a),h.gain.exponentialRampToValueAtTime(5e-4,s+e),h.gain.linearRampToValueAtTime(0,s+e+.02),c.connect(l),l.connect(h),h.connect($n),c.start(s),c.stop(s+e+.04),Qh([h,l],c,s+e)}function rS(s,e){const t=be.createOscillator();t.type="sine",t.frequency.setValueAtTime(120,s),t.frequency.exponentialRampToValueAtTime(44,s+.11);const n=be.createGain();n.gain.setValueAtTime(0,s),n.gain.linearRampToValueAtTime(.55*e,s+.004),n.gain.exponentialRampToValueAtTime(8e-4,s+.26),n.gain.linearRampToValueAtTime(0,s+.3),t.connect(n),n.connect($n),t.start(s),t.stop(s+.32),Qh([n],t,s+.3)}function oS(s,e,t){const n=60/Ii,i=n/4,r=Math.floor(s/16)%8,o=s%16,{root:a,ch:c}=iS[r];if(o===0){const l=(t.drums,n*4);for(const h of c)Ri(Zi(h),e,l*.92,{type:"sawtooth",peak:.028*t.pad,a:t.drums?.25:.9,r:t.drums?.35:1.2,cut:t.bright*.55,detune:7,send:1});for(const h of c)Ri(Zi(h-12),e,l*.92,{type:"triangle",peak:.03*t.pad,a:t.drums?.3:1,r:t.drums?.35:1.2,cut:900,send:.6})}if(!t.drums){(o===0||o===8)&&Ri(Zi(a),e,n*1.4,{type:"sine",peak:.16*t.bass,a:.03,r:.5,cut:400});return}if(o%4===0&&rS(e,t.drums),(o===4||o===12)&&(il(e,.14,{peak:.16*t.drums,type:"bandpass",freq:1900,q:.8}),Ri(185,e,.05,{type:"triangle",peak:.08*t.drums,a:.002,r:.03})),o%4===2&&il(e,.045,{peak:(o%8===2?.05:.04)*t.drums,type:"highpass",freq:6500}),t.lead&&o%2===1&&il(e,.03,{peak:.022,type:"highpass",freq:7500}),o%2===0){const l=o%4===2?12:0;Ri(Zi(a+l),e,i*1.5,{type:"sawtooth",peak:.13*t.bass,a:.006,r:.05,cut:520,cutEnd:260,detune:5}),Ri(Zi(a+l),e,i*1.5,{type:"sine",peak:.12*t.bass,a:.006,r:.05,cut:300})}if(t.arp){const h=c[[0,1,2,1,0,2,1,2][o%8]]+12;Ri(Zi(h),e,i*.9,{type:"triangle",peak:.035*t.arp*(o%4===0?1:.75),a:.004,r:.06,cut:t.bright,send:.5})}if(t.lead&&o%8===0){const l=sS[(r*2+o/8)%16];l&&Ri(Zi(l),e,n*1.6,{type:"triangle",peak:.045*t.lead,a:.04,r:.3,cut:2400,detune:4,send:1})}}function ga(s){if(s!==ys||!Qn||!be)return;Math.abs(Ii-ur)>.05?Ii+=(ur-Ii)*.08:Ii=ur;const e=be.currentTime+.18;for(Ji<be.currentTime-.05&&(Ji=be.currentTime+.02);Ji<e;)fr&&Ms%16===0&&(_p(fr,Ji),fr=null),oS(Ms,Ji,nr[Qn]),Ji+=60/Ii/4,Ms=(Ms+1)%128}function _p(s,e){Qn=s;const t=nr[s];ur=t.bpm,ci&&ci.frequency.setTargetAtTime(t.bright*1.6,e,.4)}function ph(){Es&&(clearInterval(Es),Es=null)}function Kr(s,e){if(!$n)return;const t=be.currentTime;$n.gain.cancelScheduledValues(t),$n.gain.setTargetAtTime(s,t,e)}function Ao(s="menu"){if(!be)return;if(s===!1&&(s="menu"),s===!0&&(s="final"),vp(),Qn&&Es){if(Qn===s){Kr(ma,.3);return}if(s==="final"&&Qn==="race"){_p("final",be.currentTime),cS(),Kr(ma,.3);return}ys++,ph(),dh(.3);const t=ys;Qn=s,Ii=ur=nr[s].bpm,Ms=0,Ji=be.currentTime+.35,fr=null,ci.frequency.setValueAtTime(nr[s].bright*1.6,be.currentTime),Kr(ma,.5),Es=setInterval(()=>ga(t),40),ga(t);return}ys++,ph(),dh(.2);const e=ys;Qn=s,Ii=ur=nr[s].bpm,Ms=0,Ji=be.currentTime+.06,fr=null,ci.frequency.setValueAtTime(nr[s].bright*1.6,be.currentTime),Kr(ma,.6),Es=setInterval(()=>ga(e),40),ga(e)}function aS(){if(ys++,ph(),fr=null,!be){Qn=null;return}Kr(0,.12),dh(.35),Qn=null}function cS(){const s=be.currentTime+.02;[62,65,69,74].forEach((e,t)=>Ri(Zi(e),s+t*.11,.22,{type:"triangle",peak:.07,a:.012,r:.35,cut:2600,detune:5,send:1}))}async function lS(){vp()}function hS(){return{mode:Qn,timer:!!Es,voices:Ha.size,gen:ys,bpm:+Ii.toFixed(1),step:Ms}}typeof window<"u"&&(window.__musicDebug=()=>hS());let xp=!0;function yp(s){xp=s}function kn(s){if(xp&&navigator.vibrate)try{navigator.vibrate(s)}catch{}}class uS{constructor(e){this.keys=new Set,this.touchSteer=0,this.touchDrift=!1,this.touchGas=!1,this.itemQueued=!1,this.pauseQueued=!1,this.usingTouch=matchMedia("(pointer: coarse)").matches,this.stickId=null,this.stickX0=0,this.gasIds=new Set,this.driftIds=new Set,addEventListener("keydown",t=>{(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," ","Space"].includes(t.key)||t.code==="Space")&&t.preventDefault(),!t.repeat&&(this.keys.add(t.code),(t.code==="KeyE"||t.code==="ControlLeft"||t.code==="ControlRight"||t.code==="KeyX")&&(this.itemQueued=!0),(t.code==="Escape"||t.code==="KeyP")&&(this.pauseQueued=!0),this.usingTouch=!1)}),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("blur",()=>{this.keys.clear(),this.releaseAll()}),addEventListener("visibilitychange",()=>{document.hidden&&this.releaseAll()}),this.root=e,this.buildTouch()}releaseAll(){if(this.touchSteer=0,this.stickId=null,this.touchGas=!1,this.touchDrift=!1,this.gasIds.clear(),this.driftIds.clear(),!this.touchEl)return;for(const n of this.touchEl.querySelectorAll(".tb.down"))n.classList.remove("down");const e=this.touchEl.querySelector(".stick-knob");e&&(e.style.transform="");const t=this.touchEl.querySelector(".stick-base");t&&(t.classList.remove("on"),this.homeStick(t))}homeStick(e){e.classList.contains("moved")&&(e.classList.remove("moved"),e.style.left="",e.style.top="",e.style.bottom="",e.style.margin="")}buildTouch(){const e=document.createElement("div");e.className="touch",e.innerHTML='<div class="stick-zone"><div class="stick-base"><i class="stick-arrow l"></i><i class="stick-arrow r"></i><div class="stick-knob"></div></div></div><div class="tbtns"><button class="tb tb-item" data-b="item"><i></i><span data-t="item"></span></button><button class="tb tb-drift" data-b="drift"><span data-t="drift"></span></button><button class="tb tb-gas" data-b="gas"><span data-t="gas"></span></button></div>',this.root.appendChild(e),this.touchEl=e;const t=e.querySelector(".stick-zone"),n=e.querySelector(".stick-base"),i=e.querySelector(".stick-knob"),r=46,o=3,a=h=>{const u=Math.abs(h);if(u<=o)return 0;const f=Math.min(1,(u-o)/(r-o)),d=f*f*(3-2*f);return Math.sign(h)*Math.min(1,.3*f+.7*d+.12*f*(1-f))},c=h=>{let u=h.clientX-this.stickX0;u>r?(this.stickX0=h.clientX-r,u=r):u<-r&&(this.stickX0=h.clientX+r,u=-r),this.touchSteer=a(u),i.style.transform="translateX("+u*1.05+"px)"};t.addEventListener("pointerdown",h=>{if(this.stickId!==null)return;this.stickId=h.pointerId,this.usingTouch=!0,h.preventDefault();try{t.setPointerCapture(h.pointerId)}catch{}const u=n.getBoundingClientRect(),f=u.left+u.width/2,d=u.top+u.height/2,p=Math.hypot(h.clientX-f,h.clientY-d)<=u.width/2+40;if(n.classList.add("on"),p)this.stickX0=f,c(h);else{const v=t.getBoundingClientRect(),g=Math.max(v.left+4,Math.min(v.right-u.width-4,h.clientX-u.width/2)),m=Math.max(v.top+4,Math.min(v.bottom-u.height-4,h.clientY-u.height/2));n.style.left=g-v.left+"px",n.style.top=m-v.top+"px",n.style.bottom="auto",n.style.margin="0",n.classList.add("moved"),this.stickX0=h.clientX,this.touchSteer=0}}),t.addEventListener("pointermove",h=>{h.pointerId===this.stickId&&c(h)});const l=h=>{h.pointerId===this.stickId&&(this.stickId=null,this.touchSteer=0,i.style.transform="",n.classList.remove("on"),this.homeStick(n))};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),t.addEventListener("lostpointercapture",l);for(const h of e.querySelectorAll(".tb")){const u=h.dataset.b;h.addEventListener("pointerdown",d=>{d.preventDefault();try{h.setPointerCapture(d.pointerId)}catch{}h.classList.add("down"),this.usingTouch=!0,u==="item"&&(this.itemQueued=!0),u==="drift"&&(this.driftIds.add(d.pointerId),this.touchDrift=!0),u==="gas"&&(this.gasIds.add(d.pointerId),this.touchGas=!0)});const f=d=>{u==="drift"?(this.driftIds.delete(d.pointerId),this.touchDrift=this.driftIds.size>0,this.touchDrift||h.classList.remove("down")):u==="gas"?(this.gasIds.delete(d.pointerId),this.touchGas=this.gasIds.size>0,this.touchGas||h.classList.remove("down")):h.classList.remove("down")};h.addEventListener("pointerup",f),h.addEventListener("pointercancel",f),h.addEventListener("lostpointercapture",f),h.addEventListener("contextmenu",d=>d.preventDefault())}}show(e){this.touchEl.classList.toggle("show",e&&this.usingTouch),e||this.releaseAll()}read(){const e=this.keys;let t=0;(e.has("ArrowLeft")||e.has("KeyA"))&&(t-=1),(e.has("ArrowRight")||e.has("KeyD"))&&(t+=1);const n=e.has("ArrowUp")||e.has("KeyW"),i=e.has("ArrowDown")||e.has("KeyS"),r=e.has("Space")||e.has("ShiftLeft")||e.has("ShiftRight")||this.touchDrift;this.usingTouch&&(t=this.touchSteer);const o=this.usingTouch?{steer:-t,throttle:this.touchGas?1:0,brake:0,drift:r,item:this.itemQueued,touch:!0}:{steer:-t,throttle:n?1:0,brake:i?1:0,drift:r,item:this.itemQueued,touch:!1};return this.itemQueued=!1,o}takePause(){const e=this.pauseQueued;return this.pauseQueued=!1,e}}const fS="modulepreload",dS=function(s,e){return new URL(s,e).href},Yf={},ps=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");i=o(t.map(h=>{if(h=dS(h,n),h in Yf)return;Yf[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const g=a[v];if(g.href===h&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":fS,u||(p.as="script"),p.crossOrigin="",p.href=h,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((v,g)=>{p.addEventListener("load",v),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Mp="eve-kart-demo-lang",So=[{id:"pl",short:"PL",name:"Polski",html:"pl"},{id:"en",short:"EN",name:"English",html:"en"},{id:"es",short:"ES",name:"Español",html:"es"},{id:"pt",short:"PT",name:"Português",html:"pt"},{id:"it",short:"IT",name:"Italiano",html:"it"},{id:"fr",short:"FR",name:"Français",html:"fr"},{id:"de",short:"DE",name:"Deutsch",html:"de"},{id:"ja",short:"JA",name:"日本語",html:"ja"},{id:"zh",short:"中文",name:"简体中文",html:"zh-Hans"}],pS=So.map(s=>s.id),Aa=s=>{const e=String(s||"").toLowerCase().replace("_","-").split("-")[0];return pS.includes(e)?e:null};function mS(){try{const s=Aa(new URLSearchParams(location.search).get("lang"));if(s)return s}catch{}try{const s=Aa(localStorage.getItem(Mp));if(s)return s}catch{}for(const s of[...navigator.languages||[],navigator.language||""]){const e=Aa(s);if(e)return e}return"en"}let ui=mS();const ro={},gS=Object.assign({"./locales/de.js":()=>ps(()=>import("./de-D-MEaYG4.js"),[],import.meta.url),"./locales/es.js":()=>ps(()=>import("./es-C1tmFLOX.js"),[],import.meta.url),"./locales/fr.js":()=>ps(()=>import("./fr-BoQqYxd0.js"),[],import.meta.url),"./locales/it.js":()=>ps(()=>import("./it-GULb2o06.js"),[],import.meta.url),"./locales/ja.js":()=>ps(()=>import("./ja-CkweecZm.js"),[],import.meta.url),"./locales/pt.js":()=>ps(()=>import("./pt-ByBPxX72.js"),[],import.meta.url),"./locales/zh.js":()=>ps(()=>import("./zh-DRxbC7vt.js"),[],import.meta.url)});function Sp(s){if(s==="pl"||s==="en"||ro[s])return Promise.resolve();const e=gS["./locales/"+s+".js"];return e?e().then(t=>{ro[s]=t.default}).catch(()=>{ro[s]={}}):Promise.resolve()}const Ga=()=>ui;function Ce(s,e){return{pl:s,en:e}}function vS(s,e){if(s==null)return"";let t;return typeof s=="string"?t=s:ui==="pl"?t=s.pl:ui==="en"?t=s.en:t=ro[ui]&&ro[ui][s.en]||s.en,t}const dt=(s,e)=>vS(_S[s]);async function bp(s,{syncUrl:e=!0}={}){if(s=Aa(s),!!s){await Sp(s),ui=s;try{localStorage.setItem(Mp,ui)}catch{}if(document.documentElement.lang=(So.find(t=>t.id===ui)||So[1]).html,document.title="Eve Kart — "+dt("demoTitle"),e){const t=new URL(location.href);t.searchParams.set("lang",ui),history.replaceState(null,"",t.pathname+t.search+t.hash)}}}function sl(s){switch(ui){case"en":return s+(s===1?"st":s===2?"nd":s===3?"rd":"th");case"fr":return s+(s===1?"er":"e");case"es":case"it":case"pt":return s+"º";case"ja":return s+"位";case"zh":return"第"+s+"名";default:return s+"."}}const _S={demoTitle:Ce("Demo · Crimson Cathedral","Demo · Crimson Cathedral"),subtitle:Ce("Wyścigi pod szkarłatnym księżycem","Racing under the crimson moon"),play:Ce("Graj","Race"),settings:Ce("Ustawienia","Settings"),back:Ce("Wstecz","Back"),tapToStart:Ce("Dotknij, aby zacząć","Tap to start"),chooseRacer:Ce("Wybierz kierowcę","Choose your racer"),comingSoon:Ce("Wkrótce","Coming soon"),moreSoon:Ce("Kolejne kierowczynie dołączą wkrótce","More racers are joining soon"),socials:Ce("Strona i profile","Website & socials"),speed:Ce("Prędkość","Speed"),accel:Ce("Przyspieszenie","Acceleration"),handling:Ce("Prowadzenie","Handling"),weight:Ce("Waga","Weight"),kart:Ce("Gokart","Kart"),homeTrack:Ce("Tor domowy","Home track"),evetag:Ce("Gotycka gitarzystka nocy","Gothic guitarist of the night"),difficulty:Ce("Poziom trudności","Difficulty"),easy:Ce("Łatwy","Easy"),normal:Ce("Normalny","Normal"),hard:Ce("Trudny","Hard"),startRace:Ce("Startuj","Start race"),laps3:Ce("3 okrążenia · 6 kierowców","3 laps · 6 racers"),loading:Ce("Ładowanie toru…","Loading track…"),tip1:Ce("Przytrzymaj drift w zakręcie, aż iskry zmienią kolor na fioletowy — puść, by dostać turbo.","Hold drift through a corner until the sparks turn purple, then let go for a turbo."),tip2:Ce("Na skoczni naciśnij drift w powietrzu — trik daje doładowanie przy lądowaniu.","Press drift in mid-air off the ramp: a trick gives you a boost when you land."),tip3:Ce("Kolczastą Różę zostawiasz za sobą. Widmowy Nietoperz sam goni rywala przed tobą.","The Thorn Rose is dropped behind you. The Spectral Bat chases the racer ahead of you."),tip4:Ce("Świecące strzałki na drodze dają krótkie przyspieszenie.","Glowing arrows on the road give you a quick boost."),lap:Ce("Okr.","Lap"),finalLap:Ce("Ostatnie okrążenie!","Final lap!"),wrongWay:Ce("Zły kierunek!","Wrong way!"),go:Ce("START!","GO!"),finish:Ce("Meta!","Finish!"),results:Ce("Wyniki","Results"),time:Ce("Czas","Time"),bestLap:Ce("Najlepsze okrążenie","Best lap"),victory:Ce("Zwycięstwo!","Victory!"),podium:Ce("Podium!","Podium!"),finished:Ce("Ukończono","Finished"),raceAgain:Ce("Jeszcze raz","Race again"),menu:Ce("Menu","Menu"),changeRacer:Ce("Zmień kierowcę","Change racer"),paused:Ce("Pauza","Paused"),resume:Ce("Wznów","Resume"),restart:Ce("Od nowa","Restart"),quit:Ce("Wyjdź do menu","Quit to menu"),language:Ce("Język","Language"),quality:Ce("Grafika","Graphics"),low:Ce("Niska","Low"),medium:Ce("Średnia","Medium"),high:Ce("Wysoka","High"),qualityHint:Ce("Niższa jakość = płynniej na słabszych telefonach. Zmiana obowiązuje od następnego wyścigu.","Lower = smoother on weaker phones. Applies from the next race."),haptics:Ce("Wibracje","Vibration"),on:Ce("Wł.","On"),off:Ce("Wył.","Off"),music:Ce("Muzyka","Music"),sfx:Ce("Efekty","Sound effects"),controls:Ce("Sterowanie","Controls"),ctrlKeys:Ce("Klawiatura: ←/→ lub A/D — skręt · ↑/W — gaz · ↓/S — hamulec · Spacja/Shift — drift · E/Ctrl — przedmiot · Esc — pauza","Keyboard: ←/→ or A/D steer · ↑/W gas · ↓/S brake · Space/Shift drift · E/Ctrl item · Esc pause"),ctrlTouch:Ce("Dotyk: lewy kciuk — okrągły drążek do skręcania · prawy kciuk — trzymaj GAZ, aby jechać (puść, aby zwolnić), DRIFT i PRZEDMIOT","Touch: left thumb uses the round joystick to steer · right thumb: hold GAS to drive (release to slow down), DRIFT and ITEM"),drift:Ce("DRIFT","DRIFT"),item:Ce("PRZEDMIOT","ITEM"),brake:Ce("HAMULEC","BRAKE"),gas:Ce("GAZ","GAS"),rotate:Ce("Obróć telefon poziomo","Turn your phone sideways"),playAnyway:Ce("Graj mimo to","Play anyway"),boost:Ce("Nocny Zryw","Night Rush"),thorns:Ce("Kolczasta Róża","Thorn Rose"),bat:Ce("Widmowy Nietoperz","Spectral Bat"),you:Ce("Ty","You"),dnf:Ce("w trasie","racing"),fullscreen:Ce("Pełny ekran","Fullscreen"),demoBadge:Ce("DEMO","DEMO")},xS={boost:'<svg viewBox="0 0 64 64"><defs><linearGradient id="ib" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff2d55"/><stop offset=".55" stop-color="#ff7a3a"/><stop offset="1" stop-color="#ffe08a"/></linearGradient></defs><path d="M33 3c3 12 17 18 17 35a18 18 0 0 1-36 0c0-9 5-14 8-18 1 7 4 10 8 10-3-10 0-20 3-27z" fill="url(#ib)" stroke="#3a0610" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 32c2 6 8 9 8 15a8 8 0 0 1-16 0c0-4 3-7 5-9 0 3 2 4 3 4-1-4-1-7 0-10z" fill="#fff4c8" opacity=".9"/></svg>',thorns:'<svg viewBox="0 0 64 64"><path d="M32 33c-2 10 3 18-2 28" stroke="#2f6a2a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M31 45l-8-4M31 53l8-3M30 39l6-3" stroke="#2f6a2a" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="21" r="16" fill="#7a0820" stroke="#2a0208" stroke-width="2"/><path d="M32 8c-8 2-11 10-6 16 5 5 13 2 14-5 1-5-3-9-8-11z" fill="#d0183e"/><path d="M25 19c2 6 10 7 14 1M18 23c3 9 15 13 25 6" stroke="#46030f" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="32" cy="18" r="3" fill="#ff5a7a"/></svg>',bat:'<svg viewBox="0 0 64 64"><path d="M32 24c-2 0-3.5-5-3.5-5L26 25C19 18 9 18 2 23c7 2 10 8 10 14 4-4 10-4 13 1 1-5 4-8 7-8s6 3 7 8c3-5 9-5 13-1 0-6 3-12 10-14-7-5-17-5-24 2l-2.5-6S34 24 32 24z" fill="#1c0a28" stroke="#c070ff" stroke-width="2.2" stroke-linejoin="round"/><circle cx="29.6" cy="28" r="1.8" fill="#ff2448"/><circle cx="34.4" cy="28" r="1.8" fill="#ff2448"/></svg>'},Kf={web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',fb:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1z"/></svg>',x:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.2 3h3l-6.6 7.5L22 21h-6.1l-4.8-6.3L5.6 21H2.6l7-8L2 3h6.2l4.3 5.7L18.2 3zm-1.1 16.2h1.7L7.1 4.7H5.3l11.8 14.5z"/></svg>'},yS=s=>s.socials&&s.socials.length?'<div class="socials"><div class="lbl" data-t="socials">'+dt("socials")+'</div><div class="soc-row">'+s.socials.map(e=>'<a class="soc-pill" href="'+e.url+'" target="_blank" rel="noopener noreferrer">'+(Kf[e.id]||Kf.web)+"<span>"+e.label+"</span></a>").join("")+"</div></div>":"",MS='<svg class="bat" viewBox="0 0 64 40"><path d="M32 14c-2 0-3.5-5-3.5-5L26 15C19 8 9 8 2 13c7 2 10 8 10 14 4-4 10-4 13 1 1-5 4-8 7-8s6 3 7 8c3-5 9-5 13-1 0-6 3-12 10-14-7-5-17-5-24 2l-2.5-6S34 14 32 14z"/></svg>',SS='<svg viewBox="0 0 60 80"><path d="M30 8c-9 0-14 7-14 15 0 6 2 10 5 13-8 3-14 10-15 22v14h48V58c-1-12-7-19-15-22 3-3 5-7 5-13 0-8-5-15-14-15z" fill="#ffffff22" stroke="#ffffff44"/><text x="30" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff66">?</text></svg>',qt=s=>'<span data-t="'+s+'">'+dt(s)+"</span>";function Ei(s){const e=document.createElement("div");return e.innerHTML=s.trim(),e.firstElementChild}function wp(s=document){for(const e of s.querySelectorAll("[data-t]"))e.textContent=dt(e.dataset.t)}const rl=s=>new URL("assets/"+s,document.baseURI).href;function bS(s,e){const t={};t.title=Ei('<section class="screen" id="title"><div class="col"><span class="badge" data-t="demoBadge">'+dt("demoBadge")+'</span><h1 class="logo">'+MS+'EVE KART<em>CRIMSON CATHEDRAL</em></h1><p class="sub" data-t="subtitle">'+dt("subtitle")+'</p><div class="row"><button class="btn primary" data-a="play">'+qt("play")+'</button><button class="btn ghost" data-a="settings">'+qt("settings")+'</button></div><div class="tload"><div class="loadbar"><i></i></div><div class="loadtxt" style="margin-top:6px">'+qt("loading")+'</div></div></div><div class="langs"></div></section>'),s.appendChild(t.title);const n=t.title.querySelector(".langs");for(const h of So){const u=Ei('<button data-l="'+h.id+'" title="'+h.name+'">'+h.short+"</button>");u.onclick=()=>e.lang(h.id),n.appendChild(u)}t.markLang=()=>{for(const u of s.querySelectorAll("[data-l]"))u.classList.toggle("on",u.dataset.l===Ga());const h=s.querySelector("#set-lang");h&&(h.value=Ga())},t.setLoad=h=>{for(const u of s.querySelectorAll(".loadbar i"))u.style.width=Math.round(h*100)+"%";t.title.querySelector(".tload").classList.toggle("hidden",h>=1)};const i=br[0],r=h=>'<span class="pips">'+[1,2,3,4,5].map(u=>'<i class="'+(u<=h?"on":"")+'"></i>').join("")+"</span>";t.select=Ei('<section class="screen" id="select"><div class="hdr"><button class="icon-btn" data-a="back" aria-label="back">‹</button><h2 data-t="chooseRacer">'+dt("chooseRacer")+'</h2></div><div class="sel-main"><div class="card"><img alt="Eve" src="'+rl("img/eve_select.webp")+'"><div class="nm">'+i.name+'<small data-t="evetag">'+dt("evetag")+'</small></div></div><div class="info"><div class="kv">'+qt("kart")+": <b>"+i.kart.name+'</b></div><div class="kv">'+qt("homeTrack")+": <b>Crimson Cathedral</b></div>"+["speed","accel","handling","weight"].map(h=>'<div class="stat">'+qt(h)+r(i.stats[h])+"</div>").join("")+yS(i)+'<div><div class="lbl" data-t="moreSoon">'+dt("moreSoon")+'</div><div class="slots">'+br.map((h,u)=>h.playable?'<div class="slot cur"><img alt="" src="'+rl("img/eve_select.webp")+'"></div>':'<div class="slot" style="border-color:'+h.colors.ui+'55">'+SS+'<span data-t="comingSoon">'+dt("comingSoon")+"</span></div>").join("")+'</div></div></div></div><div class="sel-foot"><div><div class="lbl" data-t="difficulty">'+dt("difficulty")+'</div><div class="seg" id="diff">'+["easy","normal","hard"].map(h=>'<button data-d="'+h+'">'+qt(h)+"</button>").join("")+'</div></div><div class="row"><span class="kv" data-t="laps3">'+dt("laps3")+'</span><button class="btn primary" data-a="start">'+qt("startRace")+" ›</button></div></div></section>"),s.appendChild(t.select),t.markDiff=h=>{for(const u of t.select.querySelectorAll("[data-d]"))u.classList.toggle("on",u.dataset.d===h)};for(const h of t.select.querySelectorAll("[data-d]"))h.onclick=()=>e.diff(h.dataset.d);for(const h of t.select.querySelectorAll(".soc-pill"))h.addEventListener("pointerdown",u=>u.stopPropagation()),h.addEventListener("click",u=>{u.stopPropagation(),e.click?.()});t.loading=Ei('<section class="screen" id="loading"><h3 data-t="loading">'+dt("loading")+'</h3><div class="loadbar"><i></i></div><p class="tip"></p></section>'),s.appendChild(t.loading),t.loading.style.background="linear-gradient(90deg, rgba(11,6,16,.92) 0%, rgba(11,6,16,.55) 45%, rgba(11,6,16,.25) 100%), linear-gradient(0deg, rgba(11,6,16,.9) 0%, rgba(11,6,16,0) 45%), url("+rl(innerWidth>1e3?"img/keyart.webp":"img/keyart_s.webp")+") center / cover no-repeat #0b0610",t.tip=()=>{const h="tip"+(1+Math.floor(Math.random()*4)),u=t.loading.querySelector(".tip");u.dataset.t=h,u.textContent=dt(h)},t.hud=Ei('<section class="screen" id="hud"><div class="tl"><div class="itembox"></div><div class="lapbox"><div class="lap"></div><div class="timer"></div></div></div><div class="tr"><canvas class="mini"></canvas><button class="icon-btn pausebtn" data-a="pause" aria-label="pause">❚❚</button></div><div class="posbig"></div><div class="speedo"><span class="kmh">0</span><small>KM/H</small><div class="bar"><i></i></div></div><div class="banner"></div><div class="count"></div><div class="wrong hidden" data-t="wrongWay">'+dt("wrongWay")+"</div></section>"),s.appendChild(t.hud);const o=h=>t.hud.querySelector(h);t.h={item:o(".itembox"),lap:o(".lap"),timer:o(".timer"),mini:o(".mini"),pos:o(".posbig"),kmh:o(".kmh"),bar:o(".speedo .bar i"),banner:o(".banner"),count:o(".count"),wrong:o(".wrong")};let a={};t.setHUD=h=>{if(h.lap!==a.lap&&(t.h.lap.innerHTML=dt("lap")+" <b>"+h.lap+"</b><small>/"+h.laps+"</small>"),h.time!==a.time&&(t.h.timer.textContent=h.time),h.pos!==a.pos){const f=sl(h.pos).match(/^(\D*)(\d+)(.*)$/);t.h.pos.innerHTML=(f[1]?"<small>"+f[1]+"</small>":"")+f[2]+"<small>"+f[3]+"</small>",a.pos&&(t.h.pos.classList.remove("bump"),t.h.pos.offsetWidth,t.h.pos.classList.add("bump"))}h.kmh!==a.kmh&&(t.h.kmh.textContent=h.kmh,t.h.bar.style.width=Math.min(100,h.kmh/1.5)+"%");const u=h.roulette?"roll":h.item||"";if(u!==a.itemKey||h.roulette&&Math.floor(h.rt*12)!==a.rf){const f=h.roulette?["boost","thorns","bat"][Math.floor(h.rt*12)%3]:h.item;t.h.item.innerHTML=f?xS[f]:"",t.h.item.classList.toggle("ready",!!h.item&&!h.roulette),a.rf=Math.floor(h.rt*12)}t.h.wrong.classList.toggle("hidden",!h.wrong),a={...h,itemKey:u,rf:a.rf}},t.resetHUD=()=>{a={}},t.banner=h=>{const u=t.h.banner;u.textContent=h,u.classList.remove("show"),u.offsetWidth,u.classList.add("show")},t.count=(h,u)=>{t.h.count.innerHTML=h?'<span class="'+(u?"go":"")+'">'+h+"</span>":""},t.results=Ei('<section class="screen" id="results"><div class="res"><h2></h2><div class="big"></div><div class="tbl"></div><div class="row" style="margin-top:6px"><button class="btn primary" data-a="again">'+qt("raceAgain")+'</button><button class="btn ghost" data-a="change">'+qt("changeRacer")+'</button><button class="btn ghost" data-a="menu">'+qt("menu")+"</button></div></div></section>"),s.appendChild(t.results),t.showResults=(h,u)=>{const f=t.results,d=h.findIndex(p=>p.me)+1;f.querySelector("h2").textContent=dt(d===1?"victory":d<=3?"podium":"finished"),f.querySelector(".big").textContent=sl(d)+" · "+dt("time")+" "+u.time+" · "+dt("bestLap")+" "+u.best,f.querySelector(".tbl").innerHTML=h.map((p,v)=>'<div class="tr-row'+(p.me?" me":"")+'" style="animation-delay:'+v*.07+'s"><b>'+sl(v+1)+'</b><span><i style="background:'+p.color+'"></i>'+p.name+'</span><span class="tm">'+p.time+"</span></div>").join("")},t.pause=Ei('<div class="overlay" id="pause"><div class="panel"><h2 data-t="paused">'+dt("paused")+'</h2><div class="btns"><button class="btn primary" data-a="resume">'+qt("resume")+'</button><button class="btn ghost" data-a="restart">'+qt("restart")+'</button><button class="btn ghost" data-a="settings">'+qt("settings")+'</button><button class="btn ghost" data-a="quit">'+qt("quit")+'</button></div><p class="hint" data-t="ctrlKeys">'+dt("ctrlKeys")+'</p><p class="hint" data-t="ctrlTouch">'+dt("ctrlTouch")+"</p></div></div>"),s.appendChild(t.pause),t.settings=Ei('<div class="overlay" id="settings"><div class="panel"><h2 data-t="settings">'+dt("settings")+'</h2><div class="set-row"><span data-t="language">'+dt("language")+'</span><select id="set-lang">'+So.map(h=>'<option value="'+h.id+'">'+h.name+"</option>").join("")+'</select></div><div class="set-row"><span data-t="quality">'+dt("quality")+'</span><div class="seg" id="set-q">'+["low","medium","high"].map(h=>'<button data-q="'+h+'">'+qt(h)+"</button>").join("")+'</div></div><p class="hint" data-t="qualityHint">'+dt("qualityHint")+'</p><div class="set-row"><span data-t="haptics">'+dt("haptics")+'</span><div class="seg" id="set-hap"><button data-h="1">'+qt("on")+'</button><button data-h="0">'+qt("off")+'</button></div></div><div class="set-row"><span data-t="music">'+dt("music")+'</span><input type="range" id="set-mus" min="0" max="1" step="0.05"></div><div class="set-row"><span data-t="sfx">'+dt("sfx")+'</span><input type="range" id="set-sfx" min="0" max="1" step="0.05"></div><div class="lbl" data-t="controls" style="margin-top:4px">'+dt("controls")+'</div><p class="hint" data-t="ctrlKeys">'+dt("ctrlKeys")+'</p><p class="hint" data-t="ctrlTouch">'+dt("ctrlTouch")+'</p><div class="btns"><button class="btn primary" data-a="closeSettings">'+qt("back")+"</button></div></div></div>"),s.appendChild(t.settings);const c=t.settings;c.querySelector("#set-lang").onchange=h=>e.lang(h.target.value);for(const h of c.querySelectorAll("[data-q]"))h.onclick=()=>e.set("quality",h.dataset.q);for(const h of c.querySelectorAll("[data-h]"))h.onclick=()=>e.set("haptics",h.dataset.h==="1");c.querySelector("#set-mus").oninput=h=>e.set("music",+h.target.value),c.querySelector("#set-sfx").oninput=h=>e.set("sfx",+h.target.value),t.syncSettings=h=>{for(const u of c.querySelectorAll("[data-q]"))u.classList.toggle("on",u.dataset.q===h.quality);for(const u of c.querySelectorAll("[data-h]"))u.classList.toggle("on",u.dataset.h==="1"==!!h.haptics);c.querySelector("#set-mus").value=h.music,c.querySelector("#set-sfx").value=h.sfx,t.markLang()},t.rotate=Ei('<div id="rotate"><svg viewBox="0 0 64 64" fill="none" stroke="#ff2d55" stroke-width="3"><rect x="20" y="6" width="24" height="44" rx="4"/><circle cx="32" cy="43" r="2"/></svg><span data-t="rotate">'+dt("rotate")+'</span><button class="btn primary" id="rot-dismiss" type="button" data-t="playAnyway">'+dt("playAnyway")+"</button></div>"),s.appendChild(t.rotate),t.setRotate=h=>t.rotate.classList.toggle("on",!!h);const l=h=>{h.stopPropagation(),e.dismissRotate?.()};return t.rotate.querySelector("#rot-dismiss").addEventListener("click",l),t.rotate.addEventListener("click",l),s.addEventListener("click",h=>{const u=h.target.closest("[data-a]");u&&(e.click?.(),e.action(u.dataset.a))}),t.show=h=>{for(const u of["title","select","loading","hud","results"])t[u].classList.toggle("on",u===h)},t.overlay=(h,u)=>t[h].classList.toggle("on",u),t}function Tp(s,e,t="medium"){const n=new Lh;n.environment=s,n.background=new ze(722448),n.fog=new Ih(722448,9,26);const i=hp(e),r=dp();i.userData.seat.add(r),Ja(i,b=>b.userData.keep);const o=new st;o.add(i),n.add(o);const a=new Se(new At(2.6,2.75,.18,64),new lt({color:1379096,roughness:.22,metalness:.4}));a.position.y=-.09,a.receiveShadow=!0,o.add(a);const c=new Se(new on(2.62,.035,8,96),new lt({color:0,emissive:16720968,emissiveIntensity:2.4}));c.rotation.x=Math.PI/2,c.position.y=.01,o.add(c);for(let b=0;b<24;b++){const T=b/24*Math.PI*2,C=new Se(new nt(.05,.02,.22),new lt({color:0,emissive:b%2?11685375:16720968,emissiveIntensity:1.6}));C.position.set(Math.cos(T)*2.35,.005,Math.sin(T)*2.35),C.rotation.y=-T,o.add(C)}const l=new Se(new ws(30,48),new lt({color:788240,roughness:.55,metalness:.2}));l.rotation.x=-Math.PI/2,l.position.y=-.18,l.receiveShadow=!0,n.add(l);const h=new lt({color:1839648,roughness:.8}),u=new _i;u.moveTo(-1.6,0),u.lineTo(-1.6,3.2),u.quadraticCurveTo(-1.5,5,0,6),u.quadraticCurveTo(1.5,5,1.6,3.2),u.lineTo(1.6,0),u.lineTo(1.3,0),u.lineTo(1.3,3.2),u.quadraticCurveTo(1.2,4.6,0,5.5),u.quadraticCurveTo(-1.2,4.6,-1.3,3.2),u.lineTo(-1.3,0);const f=new zi(u,{depth:.4,bevelEnabled:!1});for(let b=-2;b<=2;b++){const T=new Se(f,h),C=b*.42;T.position.set(Math.sin(C)*9,-.18,-Math.cos(C)*9),T.rotation.y=-C,n.add(T);const y=new Se(new Vt(2.4,5),new jt({color:b%2?3804240:5900828,transparent:!0,opacity:.55}));y.position.copy(T.position).multiplyScalar(1.02),y.position.y=2.4,y.rotation.y=-C,n.add(y)}n.add(new $d(6970024,1707024,.5));const d=new ba(16769256,60,20,.55,.6,1.4);d.position.set(3.5,5.5,4.5),d.castShadow=t!=="low";const p=t==="high"?1024:512;d.shadow.mapSize.set(p,p),d.shadow.bias=-4e-4,d.shadow.normalBias=.02,n.add(d),n.add(d.target);const v=new ba(16720968,80,20,.7,.7,1.4);v.position.set(-4.5,3.2,-3.5),n.add(v),n.add(v.target);const g=new ba(11030015,70,20,.7,.7,1.4);g.position.set(4.5,2.6,-4),n.add(g),n.add(g.target);const m=120,S=new Float32Array(m*3);for(let b=0;b<m;b++)S[b*3]=(Math.random()-.5)*14,S[b*3+1]=Math.random()*6,S[b*3+2]=(Math.random()-.5)*10-2;const x=new vt;x.setAttribute("position",new St(S,3));const _=new or(x,new rr({map:Oa(),size:.09,color:16738938,transparent:!0,depthWrite:!1,blending:Gn}));n.add(_);const w=new un(36,1,.1,100);return{scene:n,cam:w,dispose(){const b=new Set;n.traverse(T=>{T.geometry&&!b.has(T.geometry)&&(b.add(T.geometry),T.geometry.dispose());const C=Array.isArray(T.material)?T.material:T.material?[T.material]:[];for(const y of C)b.has(y)||(b.add(y),y.dispose());T.isLight&&T.shadow&&(T.shadow.map?.dispose(),T.shadow.mapPass?.dispose(),T.dispose?.())}),n.clear()},update(b,T){o.rotation.y=.9+b*.32,up(i,{speed:0,steer:Math.sin(b*.8)*.25,dt:0}),pp(r,{steer:Math.sin(b*.8)*.25,t:b,boost:0,drift:0,wheel:i.userData.body.userData.steer}),c.material.emissiveIntensity=2+Math.sin(b*2)*.5;const C=x.attributes.position.array;for(let A=0;A<m;A++)C[A*3+1]+=.004,C[A*3+1]>6&&(C[A*3+1]=0);x.attributes.position.needsUpdate=!0,w.aspect=T;const y=T>1.7?6.4:7.6;w.position.set(0,1.55,y);const M=T>1.3?-1.45*Math.min(1.4,T/1.6):0;w.lookAt(M,.55,0),w.updateProjectionMatrix()}}}const wS=(s,e,t)=>s.userData.isEve?pp(s,{...e,wheel:t}):U1(s,e),Ss=3,TS=Math.min(.3,+new URLSearchParams(location.search).get("dtcap")||.05),Ep="eve-kart-demo-settings",mh=new URLSearchParams(location.search),bo=matchMedia("(pointer: coarse)").matches;function ES(){if(!bo)return"high";const s=navigator.deviceMemory||4,e=navigator.hardwareConcurrency||4;return s<=3||e<=4?"low":"medium"}const Bt=Object.assign({quality:ES(),haptics:!0,music:.4,sfx:.8,diff:"normal"},(()=>{try{return JSON.parse(localStorage.getItem(Ep))||{}}catch{return{}}})());["low","medium","high"].includes(mh.get("q"))&&(Bt.quality=mh.get("q"));const Zf=()=>{try{localStorage.setItem(Ep,JSON.stringify(Bt))}catch{}};yp(Bt.haptics);Jh(Bt.music,Bt.sfx);const wr=aM["crimson-cathedral"],Lt=new cM(wr),Wa=X1(Lt),Xr=(s,e)=>{let t=s-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t},Ra=s=>{if(!isFinite(s)||s<=0)return"--:--.--";const e=Math.floor(s/60),t=s-e*60;return e+":"+(t<10?"0":"")+t.toFixed(2)},AS=s=>"#"+s.toString(16).padStart(6,"0"),P={state:"boot",phase:"idle",quality:null,renderer:null,scene:null,cam:null,post:null,world:null,fx:null,items:null,meshes:[],karts:[],ais:[],player:null,ranking:[],raceTime:0,countT:0,introT:0,finishT:0,paused:!1,attract:!1,shot:0,shotT:0,resScale:1,frameMs:16,showroom:null,showPost:null,buildPromise:null,buildProgress:0,lastBanner:""};window.__game=P;P.track=Lt;P.line=Wa;P.settings=Bt;const Ps=new uS(document.getElementById("ui"));window.__inp=Ps;const ht=bS(document.getElementById("ui"),{dismissRotate:()=>{gh=!0,eu(),Ap(),Oi(),setTimeout(Oi,250)},lang:async s=>{await bp(s),wp(),ht.markLang(),ht.resetHUD()},diff:s=>{Bt.diff=s,Zf(),ht.markDiff(s)},set:(s,e)=>{Bt[s]=e,Zf(),s==="haptics"&&(yp(e),e&&kn(30)),(s==="music"||s==="sfx")&&Jh(Bt.music,Bt.sfx),ht.syncSettings(Bt)},click:()=>{rn("ui")},action:s=>RS[s]?.()}),RS={play:()=>{Ap(),Qf()},settings:()=>{P.state,ht.syncSettings(Bt),ht.overlay("settings",!0)},closeSettings:()=>{ht.overlay("settings",!1)},back:()=>Ca(),start:()=>ol(),pause:()=>ir(!0),resume:()=>ir(!1),restart:()=>{ir(!1),ol()},quit:()=>{ir(!1),Ca()},again:()=>ol(),change:()=>Qf(),menu:()=>Ca()};function Ap(){if(bo)try{const s=document.documentElement;(s.requestFullscreen?s.requestFullscreen({navigationUI:"hide"}):Promise.resolve()).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})}catch{}}let wn=!1;function Rp(){wn||(wn=!0,Q1(),Jh(Bt.music,Bt.sfx),lS(wr.music?.bpm||132).then(()=>{(P.state==="title"||P.state==="select")&&Ao("menu")}))}addEventListener("pointerdown",Rp,{capture:!0});addEventListener("keydown",Rp,{capture:!0});function Cp(){if(P.showroom){try{P.showroom.dispose?.()}catch{}P.showroom=null,P.showPost=null}}function CS(s,e){s.addEventListener("webglcontextlost",t=>{t.preventDefault(),P.renderer===e&&!e.__eveRetired&&(P.contextLost=!0)},!1),s.addEventListener("webglcontextrestored",()=>{if(P.renderer!==e)return;bo&&(Bt.quality="low"),P.quality=null,P.buildPromise=null,Cp(),Zr++;const t=P.state;Pp(Bt.quality).then(()=>{P.contextLost=!1,Oi(),t==="select"?P.showroom=Tp(P.scene.environment,br[0].kart,bo?"low":P.quality):t==="title"&&P.karts.length===0&&(nu(!0),P.phase="race")}).catch(()=>{P.contextLost=!1})},!1)}let Zr=0;async function Pp(s){const e=++Zr;if(P.quality=s,await O1(),e!==Zr)return;R1(s),P.renderer&&(P.renderer.__eveRetired=!0,P.renderer.dispose(),P.renderer.forceContextLoss?.());const t=document.getElementById("gl"),n=t.cloneNode(!1);t.replaceWith(n);const i=T1(n,s);P.renderer=i,i.info.autoReset=!1,CS(n,i);const r=new Lh;r.environment=V1(i),P.scene=r,P.cam=new un(62,innerWidth/innerHeight,.1,1600);const a=await m1({track:Lt,def:wr,renderer:i,scene:r,quality:s,onProgress:f=>{P.buildProgress=f*.85,ht.setLoad(P.buildProgress)}});if(e!==Zr){i.__eveRetired=!0,i.dispose();return}P.world=a;const c=[],l=[br[0],...mp];for(let f=0;f<l.length;f++){const d=l[f],p=hp(d.kart),v=d.driver==="eve"?dp():N1(d.kart);if(p.userData.seat.add(v),Ja(p,g=>g.userData.keep),p.userData.driver=v,p.rotation.order="YXZ",p.traverse(g=>{(g.isMesh||g.isSkinnedMesh)&&(g.frustumCulled=!1,g.geometry&&(g.geometry.computeBoundingSphere(),g.geometry.computeBoundingBox()))}),r.add(p),c.push(p),P.buildProgress=.85+.1*(f+1)/l.length,ht.setLoad(P.buildProgress),await new Promise(g=>setTimeout(g,0)),e!==Zr){i.__eveRetired=!0,i.dispose();return}}P.meshes=c,P.fx=new q1(r,s),P.items=new $1(r,Lt,wr,P.fx,{play:LS}),P.post=new A1(i,r,P.cam,s),P.resScale=1,P.showroom=null,P.showPost=null;const h=P.items.roseProto.clone(),u=P.items.batProto.clone();r.add(h,u);try{i.compile(r,P.cam)}catch{}r.remove(h,u),P.buildProgress=1,ht.setLoad(1)}function $a(){return P.quality===Bt.quality&&P.buildPromise||(P.quality=Bt.quality,P.buildPromise=Pp(Bt.quality)),P.buildPromise}let gh=!1,ms=0;function PS(){if((screen.orientation&&typeof screen.orientation.type=="string"?screen.orientation.type:"").startsWith("landscape")||typeof window.orientation=="number"&&Math.abs(window.orientation)===90||window.matchMedia&&window.matchMedia("(orientation: landscape)").matches)return!0;const e=window.visualViewport?window.visualViewport.width:innerWidth,t=window.visualViewport?window.visualViewport.height:innerHeight;return e>=t*.98}function Jf(){return(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0)&&!PS()}function eu(){const s=Jf()&&!gh;ht?.setRotate?.(s),s&&!ms?ms=setInterval(()=>{(!Jf()||gh)&&(clearInterval(ms),ms=0,Oi())},300):!s&&ms&&(clearInterval(ms),ms=0)}function Oi(){eu(),P.post&&(P.post.resize(),tu(),P.fx?.setScale(innerHeight*P.renderer.getPixelRatio()),P.state==="race"&&P.track&&Dp())}let $f=0;function Ip(){Oi(),clearTimeout($f),$f=setTimeout(Oi,180)}addEventListener("resize",Oi);addEventListener("orientationchange",Ip);screen.orientation?.addEventListener?.("change",Ip);window.visualViewport?.addEventListener?.("resize",Oi);function tu(){const s=P.post.dpr*P.resScale;P.renderer.setPixelRatio(s),P.post.composer?(P.post.composer.setPixelRatio(s),P.post.composer.setSize(innerWidth,innerHeight)):P.renderer.setSize(innerWidth,innerHeight,!1),P.fx?.setScale(innerHeight*s)}function IS(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function nu(s){const e=Lt.length,t=wr.startU*e,n=[br[0],...mp],i=IS(s?7:Date.now()&65535);P.karts=n.map((c,l)=>new H1(Lt,c,{id:c.id,isPlayer:l===0&&!s})),[1,2,3,4,0,5].forEach((c,l)=>{const h=Math.floor(l/2),u=P.karts[c];u.reset(t-7-h*7-l%2*2.5,(l%2?1:-1)*3.4),u.color=AS(n[c].kart.glow),u.name=n[c].name}),P.player=P.karts[0];const o=Qc[s?"hard":Bt.diff]||Qc.normal;P.ais=P.karts.map((c,l)=>l===0&&!s?null:new Xf(c,Lt,Wa,o,i)),P.playerAuto=new Xf(P.player,Lt,Wa,Qc.normal,i);const a=P.items;for(const c of[...a.traps,...a.bats])P.scene.remove(c.m);a.traps.length=0,a.bats.length=0;for(const c of a.boxes)c.alive=1,c.t=0,c.grow=1;P.raceTime=0,P.time=0,P.finishT=0,P.ranking=[...P.karts],P.attract=s,P.startPress=-1,P.lastPos=0,P.resultsShown=!1,P.camInit=!1,P.camPlaced=!1,P.shot=0,P.shotT=0,Lp()}function Ca(){ht.overlay("pause",!1),$h(),Ps.show(!1),P.state="title",ht.show("title"),ht.markLang(),wn&&Ao("menu"),$a().then(()=>{P.state==="title"&&(nu(!0),P.phase="race")})}function Qf(){wn&&Ao("menu"),ht.overlay("pause",!1),$h(),Ps.show(!1),P.state="select",ht.show("select"),ht.markDiff(Bt.diff),$a().then(()=>{P.state!=="select"||P.contextLost||(P.showroom||(P.showroom=Tp(P.scene.environment,br[0].kart,bo?"low":P.quality)),P.renderer.setRenderTarget(null))})}async function ol(){ht.overlay("pause",!1),ht.overlay("settings",!1),P.state="loading",ht.tip(),ht.show("loading");const s=performance.now();await $a();const e=Math.max(0,900-(performance.now()-s));await new Promise(t=>setTimeout(t,e)),nu(!1),Cp(),P.post.resize(),tu(),P.renderer.setRenderTarget(null),P.state="race",P.phase="intro",P.introT=0,P.countT=3,P.lastCount=4,ht.resetHUD(),ht.count(""),ht.show("hud"),Ps.show(!0),Dp(),wn&&(aS(),nS())}function ir(s){P.state!=="race"||P.phase==="results"||(P.paused=s,ht.overlay("pause",s),eS(s))}document.addEventListener("visibilitychange",()=>{document.hidden&&P.state==="race"&&!P.paused&&ir(!0)});function LS(s,e){if(P.state!=="race"||!wn)return;if(e.isPlayer){rn(s),s==="hit"?kn([60,40,90]):s==="box"&&kn(15);return}const t=P.player;t&&(t.x-e.x)**2+(t.z-e.z)**2<1225&&rn(s,{})}function DS(){for(const s of P.karts)for(const e of s.events)if(e.type==="lap"&&e.lap>Ss&&!s.finished&&(s.finished=!0,s.finishTime=P.raceTime,s.isPlayer&&NS()),!(!s.isPlayer||!wn))switch(e.type){case"hop":rn("hop");break;case"driftTier":rn("tier",{tier:e.tier}),kn(18+e.tier*8);break;case"boost":rn("boost"),kn(30);break;case"land":e.air>.25&&(rn("land"),kn(25));break;case"trick":rn("trick");break;case"wall":rn("wall"),kn(Math.min(80,20+e.power*2));break;case"bump":rn("bump"),kn(20);break;case"hit":kn([60,40,90]);break;case"itemReady":rn("ready");break;case"lap":e.lap===Ss?(ht.banner(dt("finalLap")),rn("final"),Ao("final")):e.lap>1&&e.lap<=Ss&&(ht.banner(dt("lap")+" "+e.lap+"/"+Ss),rn("lap"));break}}function NS(){P.phase="finished",P.finishT=0,ht.banner(dt("finish")),Ps.show(!1),wn&&(rn("win"),kn([80,60,80,60,160]))}function US(){P.phase="results",P.resultsShown=!0,$h();const s=Lt.length,e=P.karts.map(i=>{let r=i.finishTime;if(!i.finished){const o=Ss*s-i.raceDist();r=P.raceTime+Math.max(0,o)/Math.max(12,i.maxV*.8)}return{k:i,tt:r,name:i.name,color:i.color,me:i===P.player,est:!i.finished}}).sort((i,r)=>i.tt-r.tt),t=P.player,n=t.lapTimes.length?Math.min(...t.lapTimes):0;ht.showResults(e.map(i=>({...i,time:Ra(i.tt)+(i.est?"*":"")})),{time:Ra(t.finishTime),best:Ra(n)}),P.lastResults=e.map(i=>({name:i.name,time:i.tt,est:i.est})),ht.show("results")}function Lp(){P.ranking=[...P.karts].sort((s,e)=>s.finished&&e.finished?s.finishTime-e.finishTime:s.finished?-1:e.finished?1:e.raceDist()-s.raceDist())}const FS={steer:0,throttle:0,brake:0,drift:!1,item:!1};function OS(s,e){if(P.phase==="race"||P.phase==="finished"||P.phase==="results"){P.raceTime+=s,P.time+=s;for(let n=0;n<P.karts.length;n++){const i=P.karts[n];let r;i.isPlayer&&!i.finished?r=e:i.isPlayer?r=P.playerAuto.think(s,P.karts,P.karts[1]):r=P.ais[n].think(s,P.karts,P.attract?P.karts[0]:P.player),r.item&&i.item&&i.roulette<=0&&P.items.useItem(i,P.karts,P.ranking),i.update(r,s,P.raceTime)}G1(P.karts),P.items.update(s,P.time,P.karts,P.ranking),Lp(),DS();for(let n=0;n<P.karts.length;n++){const i=P.karts[n],r=i.isPlayer&&!i.finished;if(i.stuckT=Math.abs(i.v)<2.5&&i.spin<=0||i.wrongWay>(r?2:0)?(i.stuckT||0)+s:0,i.stuckT>(r?4:3)){const o=i.proj.s,a=i.lap,c=i.nextCP,l=i.lapTimes,h=i.lapStart,u=i.finished,f=i.finishTime;i.reset(o,Wa[i.proj.i]),Object.assign(i,{lap:a,nextCP:c,lapTimes:l,lapStart:h,finished:u,finishTime:f}),i.stuckT=0}}}}new I;const Xa=new I,kt={x:0,y:0,z:0,yaw:0,fov:62};function BS(){const s=innerWidth/innerHeight;return s>1.9?54:s>1.5?60:66}function vh(s,e,t=0){const n=P.cam,i=Math.abs(s.v),r=Math.min(1,i/(s.maxV*1.25)),o=s.spin>0?s.vh:s.h+Xr(s.vh,s.h)*.28,a=Lt.heading(s.proj.i),c=s.wallRecover>0&&Math.abs(Xr(o,a))<Math.PI*.55?.28*Math.min(1,s.wallRecover*1.4):0,l=o+Xr(a,o)*c;P.camInit||(kt.yaw=l,P.camInit=!0);const h=Math.abs(Xr(l,kt.yaw)),u=s.wallRecover>0?11.5:s.drift?4.2:h>.35?9.5:6.8;kt.yaw+=Xr(l,kt.yaw)*Math.min(1,e*u);const f=5+r*.9+(s.boost>0?.6:0),d=1.95+r*.25;let p=kt.yaw+s.slip*.35,v=f,g=d;if(t>0){const y=t*t*(3-2*t);p+=y*Math.PI*.95,v=f+y*4,g=d+y*.8}const m=s.x-Math.sin(p)*v,S=s.z-Math.cos(p)*v,x=Lt.project(m,S,s.proj.i,{}),_=Lt.height(x.i,x.fr,Math.max(-Lt.wall,Math.min(Lt.wall,x.d))),w=Math.max(s.y+g,_+.9),b=t>0?1:Math.min(1,e*14);kt.x+=(m-kt.x)*b,kt.z+=(S-kt.z)*b,kt.y+=(w-kt.y)*Math.min(1,e*(t>0?30:8)),P.camPlaced||(kt.x=m,kt.y=w,kt.z=S,P.camPlaced=!0);const T=s.shake*.12;n.position.set(kt.x+(Math.random()-.5)*T,kt.y+(Math.random()-.5)*T,kt.z+(Math.random()-.5)*T),Xa.set(s.x+Math.sin(p)*4.5,s.y+1.05,s.z+Math.cos(p)*4.5),n.lookAt(Xa);const C=BS()+r*6+(s.boost>0?9:0);kt.fov+=(C-kt.fov)*Math.min(1,e*4),Math.abs(n.fov-kt.fov)>.05&&(n.fov=kt.fov,n.updateProjectionMatrix())}function zS(s,e,t){P.shotT+=e,P.shotT>6.5&&(P.shotT=0,P.shot=(P.shot+1)%4,P.camInit=!1,P.camPlaced=!1);const n=P.cam,i=s.h;if(P.shot===0){vh(s,e);return}let r,o,a;if(P.shot===1){const u=i+.9+P.shotT*.12;r=s.x+Math.sin(u)*5.2,a=s.z+Math.cos(u)*5.2,o=s.y+1.1}else if(P.shot===2){const u=i+2.6-P.shotT*.1;r=s.x+Math.sin(u)*6.5,a=s.z+Math.cos(u)*6.5,o=s.y+2.4}else{const u=i-1.3;r=s.x+Math.sin(u)*3.8,a=s.z+Math.cos(u)*3.8,o=s.y+.7}const c=Lt.project(r,a,s.proj.i,{}),l=Lt.height(c.i,c.fr,Math.max(-Lt.wall,Math.min(Lt.wall,c.d)));n.position.set(r,Math.max(o,l+.6),a),Xa.set(s.x,s.y+.8,s.z),n.lookAt(Xa);const h=P.shot===3?46:52;n.fov!==h&&(n.fov=h,n.updateProjectionMatrix())}const va=new I,ed={town:[.35,.3,.32],graveyard:[.32,.3,.26],moor:[.36,.32,.22],ramparts:[.34,.3,.3],forest:[.25,.28,.2]};function kS(s,e){const t=P.cam.position;for(let n=0;n<P.karts.length;n++){const i=P.karts[n],r=P.meshes[n],o=i.proj,a=Math.sin(Math.min(1,i.hop)*Math.PI)*.32*(i.hop>0?1:0);r.position.set(i.x,i.y+a,i.z);let c=i.h+i.slip*.55;i.spin>0&&(c+=(1.05-i.spin)/1.05*Math.PI*4),i.trick&&!i.onGround&&(c+=Math.min(1,i.trickT/.45)*Math.PI*2),r.rotation.y=c;const l=Lt.height(o.i,o.fr,o.d+.8),h=Lt.height(o.i,o.fr,o.d-.8),u=-Math.atan2(l-h,1.6),f=i.onGround?-Math.atan(Lt.f.ty[o.i]):Math.max(-.3,Math.min(.3,-i.vy*.02));r.rotation.x+=(f-r.rotation.x)*Math.min(1,s*10),r.rotation.z+=(u-r.rotation.z)*Math.min(1,s*10);const d=(t.x-i.x)**2+(t.z-i.z)**2<4900;if(r.visible=(t.x-i.x)**2+(t.z-i.z)**2<420*420,!d)continue;const p=Math.min(1,Math.abs(i.v)/30);up(r,{speed:i.v,steer:i.steerS,dt:s,roll:-i.steerS*.07*p-i.drift*.04,pitch:i.boost>0?-.03:0}),wS(r.userData.driver,{steer:i.steerS,t:e+n,boost:i.boost>0?1:0,drift:i.drift},r.userData.body.userData.steer);const v=P.fx,g=Math.sin(c),m=Math.cos(c),S=x=>{const _=x*.66,w=-.85;return[i.x+m*_+g*w,i.y+.12,i.z-g*_+m*w]};if(i.drift&&i.onGround){const x=i.driftTier;for(const _ of[-1,1]){const w=S(_);v.sparks(w[0],w[1],w[2],x,x?2:1,[-g,-m])}if(Math.random()<.5){const _=S(i.drift);v.dust(_[0],_[1],_[2],.42,.38,.44,.6)}}if(i.boost>0)for(const x of r.userData.exhausts||[])x.getWorldPosition(va),v.flame(va.x,va.y,va.z,-g*6,.6,-m*6,i.boostKind===3||i.boostKind===4?3:1);if(i.offroad&&Math.abs(i.v)>6&&Math.random()<.6){const x=ed[Lt.sectionAt?Lt.sectionAt(o.i):"town"]||ed.town,_=S(Math.random()<.5?-1:1);v.dust(_[0],_[1],_[2],x[0],x[1],x[2],1)}for(const x of i.events)if(x.type==="land"&&x.air>.3)for(let _=0;_<6;_++){const w=S(_%2?1:-1);v.dust(w[0],w[1],w[2],.4,.36,.4,1.3)}}}let _h=null,al=0;const Sn={minX:0,minZ:0,sc:1,pad:8};function Dp(){const s=ht.h.mini,e=Math.min(2,devicePixelRatio),t=s.clientWidth||120;s.width=s.height=Math.round(t*e);const n=Lt.f,i=Lt.N;let r=1e9,o=-1e9,a=1e9,c=-1e9;for(let g=0;g<i;g++)r=Math.min(r,n.x[g]),o=Math.max(o,n.x[g]),a=Math.min(a,n.z[g]),c=Math.max(c,n.z[g]);const l=10*e,h=(s.width-l*2)/Math.max(o-r,c-a);Object.assign(Sn,{minX:r,minZ:a,sc:h,pad:l,cx:(s.width-(o-r)*h)/2,cz:(s.height-(c-a)*h)/2,dpr:e});const u=document.createElement("canvas");u.width=s.width,u.height=s.height;const f=u.getContext("2d"),d=g=>[s.width-(Sn.cx+(n.x[g]-Sn.minX)*h),s.height-(Sn.cz+(n.z[g]-Sn.minZ)*h)];Sn.P=(g,m)=>[s.width-(Sn.cx+(g-Sn.minX)*h),s.height-(Sn.cz+(m-Sn.minZ)*h)],f.lineJoin="round",f.lineCap="round";for(const[g,m]of[[9*e,"rgba(0,0,0,.55)"],[6*e,"#3a2436"],[2.2*e,"#d9b9c6"]]){f.beginPath();for(let S=0;S<=i;S+=6){const x=d(S%i);S?f.lineTo(x[0],x[1]):f.moveTo(x[0],x[1])}f.closePath(),f.strokeStyle=m,f.lineWidth=g,f.stroke()}const p=Lt.idxAt(wr.startU*Lt.length),v=d(p);f.fillStyle="#fff",f.fillRect(v[0]-4*e,v[1]-1.5*e,8*e,3*e),_h=u}function VS(){const s=ht.h.mini;if(!_h)return;const e=s.getContext("2d");e.clearRect(0,0,s.width,s.height),e.drawImage(_h,0,0);const t=Sn.dpr;for(const r of P.karts){if(r===P.player)continue;const o=Sn.P(r.x,r.z);e.beginPath(),e.arc(o[0],o[1],3.6*t,0,7),e.fillStyle=r.color,e.fill(),e.lineWidth=1.2*t,e.strokeStyle="#000",e.stroke()}for(const r of P.items.bats){const o=Sn.P(r.x,r.z);e.fillStyle="#c070ff",e.fillRect(o[0]-2*t,o[1]-2*t,4*t,4*t)}const n=P.player,i=Sn.P(n.x,n.z);e.save(),e.translate(i[0],i[1]),e.rotate(-n.h+Math.PI),e.beginPath(),e.moveTo(0,-7*t),e.lineTo(5*t,5*t),e.lineTo(0,2.5*t),e.lineTo(-5*t,5*t),e.closePath(),e.fillStyle="#ff2d55",e.fill(),e.lineWidth=1.6*t,e.strokeStyle="#fff",e.stroke(),e.restore()}let td=performance.now(),cl=0,ll=0,hl=0;P.stats={frames:0,slow:0,worst:0,hist:[]};function Np(s){if(requestAnimationFrame(Np),P.contextLost)return;let e=(s-td)/1e3;td=s;const t=Math.min(TS,e);if(!P.renderer||!P.post||!P.world)return;const n=s/1e3;if(P.state==="select"&&P.showroom){P.showroom.update(n,innerWidth/innerHeight),P.renderer.info.reset(),P.post.renderDirect(P.showroom.scene,P.showroom.cam);return}if(P.karts.length===0)return;const i=P.paused;if(!i&&(P.state==="race"||P.state==="title"||P.state==="loading"||P.state==="select")){P.state==="race"&&Ps.takePause()&&P.phase!=="results"&&ir(!0);let a=FS;if(P.state==="race"){if(a=Ps.read(),P.phase==="intro")P.introT+=t,P.introT>2.2&&(P.phase="count",P.camInit=!1);else if(P.phase==="count"){const h=P.countT;P.countT-=t;const u=Math.ceil(P.countT);if(u!==P.lastCount&&u>=1&&(P.lastCount=u,ht.count(String(u)),wn&&rn("count"),kn(25)),a.throttle>0&&P.startPress<0&&(P.startPress=P.countT),a.throttle<=0&&(P.startPress=-1),wn&&nl(a.throttle?14:0,P.player.maxV,a.throttle,!1,0,!1,!1),P.countT<=0&&h>0){P.phase="race",ht.count(dt("go"),!0),setTimeout(()=>P.phase!=="count"&&ht.count(""),900),wn&&(rn("go"),Ao("race")),kn(60),P.startPress>0&&P.startPress<1&&P.player.giveBoost(1,2);for(let f=1;f<P.karts.length;f++)Math.random()<.35&&P.karts[f].giveBoost(.7,2)}}(P.phase==="finished"||P.phase==="results")&&(P.finishT+=t,P.phase==="finished"&&P.finishT>3.2&&US())}const c=Math.max(1,Math.ceil(t/(1/60))),l=t/c;for(let h=0;h<c;h++)OS(l,a);if(P.state==="race"&&P.phase==="race"&&wn){const h=P.player;nl(Math.abs(h.v),h.maxV,a.throttle,!!h.drift,h.driftTier,h.boost>0,!h.onGround)}if(P.state==="race"&&P.phase==="finished"&&wn){const h=P.player;nl(Math.abs(h.v),h.maxV,.5,!1,0,h.boost>0,!1)}}const r=P.attract?P.karts[0]:P.player;P.state==="race"&&P.phase==="intro"?vh(r,t,1-Math.min(1,P.introT/2.2)):P.state==="race"&&(P.phase==="count"||P.phase==="race"||P.phase==="finished")?i||vh(r,t):i||zS(r,t),kS(i?0:t,n),i||P.fx.update(t),P.world.update(n,P.cam.position,r);const o=P.state==="race"&&r.boost>0?Math.min(1,r.boost*2):0;if(P.boostFx=(P.boostFx||0)+(o-(P.boostFx||0))*Math.min(1,t*8),P.renderer.info.reset(),P.post.render(P.boostFx),P.state==="race"&&P.phase!=="results"){const a=P.player,c=P.ranking.indexOf(a)+1;ht.setHUD({lap:Math.max(1,Math.min(Ss,a.lap)),laps:Ss,time:Ra(P.phase==="race"?P.raceTime:a.finished?a.finishTime:0),pos:c,kmh:Math.round(Math.abs(a.v)*3.6*1.25),item:a.item,roulette:a.roulette>0,rt:n,wrong:a.wrongWay>1&&P.phase==="race"}),al-=t,al<=0&&(al=1/15,VS()),P.lastPos&&c<P.lastPos&&P.phase==="race"&&wn&&rn("tick"),P.lastPos=c}if(P.state==="race"&&P.phase==="race"&&!i){const a=e*1e3;if(P.stats.frames++,a>34&&P.stats.slow++,P.stats.worst=Math.max(P.stats.worst,a),P.stats.hist.length<4e3&&P.stats.hist.push(Math.round(a)),P.stats.frames%60===1){const c=P.renderer.info.render;P.stats.calls=Math.max(P.stats.calls||0,c.calls),P.stats.tris=Math.max(P.stats.tris||0,c.triangles)}if(cl+=a,ll++,hl+=e,hl>1&&!mh.has("fixedres")){const c=cl/ll;cl=ll=hl=0;const l=c>24?Math.max(.6,P.resScale*.88):c<15&&P.resScale<1?Math.min(1,P.resScale*1.06):P.resScale;l!==P.resScale&&(P.resScale=l,tu())}}}(async function(){await Sp(Ga()),await bp(Ga(),{syncUrl:!1}),wp(),ht.markLang(),ht.syncSettings(Bt),ht.markDiff(Bt.diff);const e=document.getElementById("boot");e.style.opacity="0",setTimeout(()=>e.remove(),600),eu(),requestAnimationFrame(Np),Ca(),await $a(),Oi()})();
