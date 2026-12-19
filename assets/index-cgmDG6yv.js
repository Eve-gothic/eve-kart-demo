(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const th="180",gp=0,Oh=1,vp=2,Of=1,Bf=2,wi=3,hi=0,an=1,We=2,Pi=0,ms=1,Gn=2,Bh=3,zh=4,_p=5,fs=100,xp=101,yp=102,Mp=103,Sp=104,bp=200,wp=201,Tp=202,Ep=203,Kc=204,Zc=205,Ap=206,Rp=207,Cp=208,Pp=209,Ip=210,Lp=211,Dp=212,Np=213,Up=214,Jc=0,$c=1,Qc=2,er=3,tl=4,el=5,nl=6,il=7,zf=0,Fp=1,Op=2,Yi=0,kf=1,Vf=2,Hf=3,eh=4,Gf=5,Wf=6,Xf=7,kh="attached",Bp="detached",qf=300,nr=301,ir=302,sl=303,rl=304,Ca=306,_s=1e3,ji=1001,pa=1002,vn=1003,jf=1004,Nr=1005,Ln=1006,na=1007,oi=1008,ui=1009,Yf=1010,Kf=1011,jr=1012,nh=1013,xs=1014,$n=1015,li=1016,ih=1017,sh=1018,Yr=1020,Zf=35902,Jf=35899,$f=1021,Qf=1022,Hn=1023,Kr=1026,Zr=1027,rh=1028,oh=1029,td=1030,ah=1031,ch=1033,ia=33776,sa=33777,ra=33778,oa=33779,ol=35840,al=35841,cl=35842,ll=35843,hl=36196,ul=37492,fl=37496,dl=37808,pl=37809,ml=37810,gl=37811,vl=37812,_l=37813,xl=37814,yl=37815,Ml=37816,Sl=37817,bl=37818,wl=37819,Tl=37820,El=37821,Al=36492,Rl=36494,Cl=36495,Pl=36283,Il=36284,Ll=36285,Dl=36286,Jr=2300,$r=2301,ka=2302,Vh=2400,Hh=2401,Gh=2402,zp=2500,kp=0,ed=1,Nl=2,Vp=3200,Hp=3201,nd=0,Gp=1,qi="",Ie="srgb",_n="srgb-linear",ma="linear",we="srgb",bs=7680,Wh=519,Wp=512,Xp=513,qp=514,id=515,jp=516,Yp=517,Kp=518,Zp=519,Ul=35044,po=35048,Xh="300 es",ai=2e3,ga=2001;class dr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qh=1234567;const Br=Math.PI/180,sr=180/Math.PI;function Wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function lh(s,t){return(s%t+t)%t}function Jp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function $p(s,t,e){return s!==t?(e-s)/(t-s):0}function zr(s,t,e){return(1-e)*s+e*t}function Qp(s,t,e,n){return zr(s,t,1-Math.exp(-e*n))}function tm(s,t=1){return t-Math.abs(lh(s,t*2)-t)}function em(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function nm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function im(s,t){return s+Math.floor(Math.random()*(t-s+1))}function sm(s,t){return s+Math.random()*(t-s)}function rm(s){return s*(.5-Math.random())}function om(s){s!==void 0&&(qh=s);let t=qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function am(s){return s*Br}function cm(s){return s*sr}function lm(s){return(s&s-1)===0&&s!==0}function hm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function um(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function fm(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Te(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const sd={DEG2RAD:Br,RAD2DEG:sr,generateUUID:Wn,clamp:ae,euclideanModulo:lh,mapLinear:Jp,inverseLerp:$p,lerp:zr,damp:Qp,pingpong:tm,smoothstep:em,smootherstep:nm,randInt:im,randFloat:sm,randFloatSpread:rm,seededRandom:om,degToRad:am,radToDeg:cm,isPowerOfTwo:lm,ceilPowerOfTwo:hm,floorPowerOfTwo:um,setQuaternionFromProperEuler:fm,normalize:Te,denormalize:Jn};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let g=1-a;const m=c*f+l*d+h*p+u*v,T=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const b=Math.sqrt(x),M=Math.atan2(b,m*T);g=Math.sin(g*M)/b,a=Math.sin(a*M)/b}const _=a*T;if(c=c*g+f*_,l=l*g+d*_,h=h*g+p*_,u=u*g+v*_,g===1-a){const b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Va=new I,jh=new tn;class re{constructor(t,e,n,i,r,o,a,c,l){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],T=i[1],x=i[4],_=i[7],b=i[2],M=i[5],S=i[8];return r[0]=o*v+a*T+c*b,r[3]=o*g+a*x+c*M,r[6]=o*m+a*_+c*S,r[1]=l*v+h*T+u*b,r[4]=l*g+h*x+u*M,r[7]=l*m+h*_+u*S,r[2]=f*v+d*T+p*b,r[5]=f*g+d*x+p*M,r[8]=f*m+d*_+p*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ha=new re;function rd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Qr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function dm(){const s=Qr("canvas");return s.style.display="block",s}const Yh={};function to(s){s in Yh||(Yh[s]=!0,console.warn(s))}function pm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Kh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){const s={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qi?ma:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return to("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return to("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_n]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:Kh,fromXYZ:Zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Kh,fromXYZ:Zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),s}const ge=mm();function Ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ws;class gm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=Qr("canvas")),ws.width=t.width,ws.height=t.height;const i=ws.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vm=0;class hh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ga(i[o].image)):r.push(Ga(i[o]))}else r=Ga(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ga(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?gm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _m=0;const Wa=new I;class Ye extends dr{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=ji,i=ji,r=Ln,o=oi,a=Hn,c=ui,l=Ye.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Wn(),this.name="",this.source=new hh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=qf;Ye.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,i=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(d+1)/2,b=(m+1)/2,M=(h+f)/4,S=(u+v)/4,C=(p+g)/4;return x>_&&x>b?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=M/n,r=S/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=C/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=S/r,i=C/r),this.set(n,i,r,e),this}let T=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(g-p)/T,this.y=(u-v)/T,this.z=(f-h)/T,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xm extends dr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Ye(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new hh(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends xm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class od extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ym extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ni{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),go.subVectors(this.max,yr),Ts.subVectors(t.a,yr),Es.subVectors(t.b,yr),As.subVectors(t.c,yr),Fi.subVectors(Es,Ts),Oi.subVectors(As,Es),Ji.subVectors(Ts,As);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-Ji.z,Ji.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,Ji.z,0,-Ji.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-Ji.y,Ji.x,0];return!Xa(e,Ts,Es,As,go)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,Ts,Es,As,go))?!1:(vo.crossVectors(Fi,Oi),e=[vo.x,vo.y,vo.z],Xa(e,Ts,Es,As,go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gi=[new I,new I,new I,new I,new I,new I,new I,new I],jn=new I,mo=new Ni,Ts=new I,Es=new I,As=new I,Fi=new I,Oi=new I,Ji=new I,yr=new I,go=new I,vo=new I,$i=new I;function Xa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$i.fromArray(s,r);const a=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),c=t.dot($i),l=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Mm=new Ni,Mr=new I,qa=new I;class fi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Mm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);const e=Mr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Mr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(qa)),this.expandByPoint(Mr.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const vi=new I,ja=new I,_o=new I,Bi=new I,Ya=new I,xo=new I,Ka=new I;class Pa{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ja.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(ja);const r=t.distanceTo(e)*.5,o=-this.direction.dot(_o),a=Bi.dot(this.direction),c=-Bi.dot(_o),l=Bi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ja).addScaledVector(_o,f),d}intersectSphere(t,e){vi.subVectors(t.center,this.origin);const n=vi.dot(this.direction),i=vi.dot(vi)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,i,r){Ya.subVectors(e,t),xo.subVectors(n,t),Ka.crossVectors(Ya,xo);let o=this.direction.dot(Ka),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);const c=a*this.direction.dot(xo.crossVectors(Bi,xo));if(c<0)return null;const l=a*this.direction.dot(Ya.cross(Bi));if(l<0||c+l>o)return null;const h=-a*Bi.dot(Ka);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,g){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,g)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sm,t,bm)}lookAt(t,e,n){const i=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),zi.crossVectors(n,Rn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),zi.crossVectors(n,Rn)),zi.normalize(),yo.crossVectors(Rn,zi),i[0]=zi.x,i[4]=yo.x,i[8]=Rn.x,i[1]=zi.y,i[5]=yo.y,i[9]=Rn.y,i[2]=zi.z,i[6]=yo.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],T=n[3],x=n[7],_=n[11],b=n[15],M=i[0],S=i[4],C=i[8],y=i[12],w=i[1],A=i[5],F=i[9],z=i[13],B=i[2],V=i[6],G=i[10],K=i[14],X=i[3],rt=i[7],ot=i[11],dt=i[15];return r[0]=o*M+a*w+c*B+l*X,r[4]=o*S+a*A+c*V+l*rt,r[8]=o*C+a*F+c*G+l*ot,r[12]=o*y+a*z+c*K+l*dt,r[1]=h*M+u*w+f*B+d*X,r[5]=h*S+u*A+f*V+d*rt,r[9]=h*C+u*F+f*G+d*ot,r[13]=h*y+u*z+f*K+d*dt,r[2]=p*M+v*w+g*B+m*X,r[6]=p*S+v*A+g*V+m*rt,r[10]=p*C+v*F+g*G+m*ot,r[14]=p*y+v*z+g*K+m*dt,r[3]=T*M+x*w+_*B+b*X,r[7]=T*S+x*A+_*V+b*rt,r[11]=T*C+x*F+_*G+b*ot,r[15]=T*y+x*z+_*K+b*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],T=u*g*l-v*f*l+v*c*d-a*g*d-u*c*m+a*f*m,x=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,_=h*v*l-p*u*l+p*a*d-o*v*d-h*a*m+o*u*m,b=p*u*c-h*v*c-p*a*f+o*v*f+h*a*g-o*u*g,M=e*T+n*x+i*_+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=T*S,t[1]=(v*f*r-u*g*r-v*i*d+n*g*d+u*i*m-n*f*m)*S,t[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*m+n*c*m)*S,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*S,t[4]=x*S,t[5]=(h*g*r-p*f*r+p*i*d-e*g*d-h*i*m+e*f*m)*S,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*m-e*c*m)*S,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*S,t[8]=_*S,t[9]=(p*u*r-h*v*r-p*n*d+e*v*d+h*n*m-e*u*m)*S,t[10]=(o*v*r-p*a*r+p*n*l-e*v*l-o*n*m+e*a*m)*S,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*S,t[12]=b*S,t[13]=(h*v*i-p*u*i+p*n*f-e*v*f-h*n*g+e*u*g)*S,t[14]=(p*a*i-o*v*i-p*n*c+e*v*c+o*n*g-e*a*g)*S,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,v=o*h,g=o*u,m=a*u,T=c*l,x=c*h,_=c*u,b=n.x,M=n.y,S=n.z;return i[0]=(1-(v+m))*b,i[1]=(d+_)*b,i[2]=(p-x)*b,i[3]=0,i[4]=(d-_)*M,i[5]=(1-(f+m))*M,i[6]=(g+T)*M,i[7]=0,i[8]=(p+x)*S,i[9]=(g-T)*S,i[10]=(1-(f+v))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Rs.set(i[0],i[1],i[2]).length();const o=Rs.set(i[4],i[5],i[6]).length(),a=Rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Yn.copy(this);const l=1/r,h=1/o,u=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ai,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===ai)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ga)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ai,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===ai)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===ga)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Rs=new I,Yn=new Ht,Sm=new I(0,0,0),bm=new I(1,1,1),zi=new I,yo=new I,Rn=new I,Jh=new Ht,$h=new tn;class Nn{constructor(t=0,e=0,n=0,i=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class ad{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wm=0;const Qh=new I,Cs=new tn,_i=new Ht,Mo=new I,Sr=new I,Tm=new I,Em=new tn,tu=new I(1,0,0),eu=new I(0,1,0),nu=new I(0,0,1),iu={type:"added"},Am={type:"removed"},Ps={type:"childadded",child:null},Za={type:"childremoved",child:null};class Re extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new I,e=new Nn,n=new tn,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new re}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ad,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(nu,t)}translateOnAxis(t,e){return Qh.copy(t).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Sr,Mo,this.up):_i.lookAt(Mo,Sr,this.up),this.quaternion.setFromRotationMatrix(_i),i&&(_i.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(_i),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Am),Za.child=t,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,Tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new I(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new I,xi=new I,Ja=new I,yi=new I,Is=new I,Ls=new I,su=new I,$a=new I,Qa=new I,tc=new I,ec=new Me,nc=new Me,ic=new Me;class Vn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Kn.subVectors(t,e),i.cross(Kn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Kn.subVectors(i,e),xi.subVectors(n,e),Ja.subVectors(t,e);const o=Kn.dot(Kn),a=Kn.dot(xi),c=Kn.dot(Ja),l=xi.dot(xi),h=xi.dot(Ja),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,n),ic.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ec,r.x),o.addScaledVector(nc,r.y),o.addScaledVector(ic,r.z),o}static isFrontFacing(t,e,n,i){return Kn.subVectors(n,e),xi.subVectors(t,e),Kn.cross(xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Kn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Vn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Is.subVectors(i,n),Ls.subVectors(r,n),$a.subVectors(t,n);const c=Is.dot($a),l=Ls.dot($a);if(c<=0&&l<=0)return e.copy(n);Qa.subVectors(t,i);const h=Is.dot(Qa),u=Ls.dot(Qa);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Is,o);tc.subVectors(t,r);const d=Is.dot(tc),p=Ls.dot(tc);if(p>=0&&d<=p)return e.copy(r);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ls,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return su.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(su,a);const m=1/(g+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Is,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},So={h:0,s:0,l:0};function sc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=lh(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sc(o,r,t+1/3),this.g=sc(o,r,t),this.b=sc(o,r,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ge.workingToColorSpace(ln.copy(this),t),Math.round(ae(ln.r*255,0,255))*65536+Math.round(ae(ln.g*255,0,255))*256+Math.round(ae(ln.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(ln.copy(this),e);const n=ln.r,i=ln.g,r=ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ie){ge.workingToColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,i=ln.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(So);const n=zr(ki.h,So.h,e),i=zr(ki.s,So.s,e),r=zr(ki.l,So.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Bt;Bt.NAMES=cd;let Rm=0;class Qn extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=ms,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Zc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kc&&(n.blendSrc=this.blendSrc),this.blendDst!==Zc&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class je extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new I,bo=new ht;let Cm=0;class Se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ul,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}}class ld extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hd extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Pm=0;const Bn=new Ht,rc=new Re,Ds=new I,Cn=new Ni,br=new Ni,Je=new I;class ve extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?hd:ld)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Cn.min,br.min),Cn.expandByPoint(Je),Je.addVectors(Cn.max,br.max),Cn.expandByPoint(Je)):(Cn.expandByPoint(br.min),Cn.expandByPoint(br.max))}Cn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Je.fromBufferAttribute(a,l),c&&(Ds.fromBufferAttribute(t,l),Je.add(Ds)),i=Math.max(i,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,u=new I,f=new ht,d=new ht,p=new ht,v=new I,g=new I;function m(C,y,w){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),a[C].add(v),a[y].add(v),a[w].add(v),c[C].add(g),c[y].add(g),c[w].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,y=T.length;C<y;++C){const w=T[C],A=w.start,F=w.count;for(let z=A,B=A+F;z<B;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new I,_=new I,b=new I,M=new I;function S(C){b.fromBufferAttribute(i,C),M.copy(b);const y=a[C];x.copy(y),x.sub(b.multiplyScalar(b.dot(y))).normalize(),_.crossVectors(M,y);const A=_.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,A)}for(let C=0,y=T.length;C<y;++C){const w=T[C],A=w.start,F=w.count;for(let z=A,B=A+F;z<B;z+=3)S(t.getX(z+0)),S(t.getX(z+1)),S(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ru=new Ht,Qi=new Pa,wo=new fi,ou=new I,To=new I,Eo=new I,Ao=new I,oc=new I,Ro=new I,au=new I,Co=new I;class St extends Re{constructor(t=new ve,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(oc.fromBufferAttribute(u,t),o?Ro.addScaledVector(oc,h):Ro.addScaledVector(oc.sub(e),h))}e.add(Ro)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(wo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(wo,ou)===null||Qi.origin.distanceToSquared(ou)>(t.far-t.near)**2))&&(ru.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(ru),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],T=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=T,b=x;_<b;_+=3){const M=a.getX(_),S=a.getX(_+1),C=a.getX(_+2);i=Po(this,m,t,n,l,h,u,M,S,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const T=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);i=Po(this,o,t,n,l,h,u,T,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],T=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=T,b=x;_<b;_+=3){const M=_,S=_+1,C=_+2;i=Po(this,m,t,n,l,h,u,M,S,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const T=g,x=g+1,_=g+2;i=Po(this,o,t,n,l,h,u,T,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Im(s,t,e,n,i,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===hi,a),c===null)return null;Co.copy(a),Co.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Co);return l<e.near||l>e.far?null:{distance:l,point:Co.clone(),object:s}}function Po(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,To),s.getVertexPosition(c,Eo),s.getVertexPosition(l,Ao);const h=Im(s,t,e,n,To,Eo,Ao,au);if(h){const u=new I;Vn.getBarycoord(au,To,Eo,Ao,u),i&&(h.uv=Vn.getInterpolatedAttribute(i,a,c,l,u,new ht)),r&&(h.uv1=Vn.getInterpolatedAttribute(r,a,c,l,u,new ht)),o&&(h.normal=Vn.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};Vn.getNormal(To,Eo,Ao,f.normal),h.face=f,h.barycoord=u}return h}class ne extends ve{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function p(v,g,m,T,x,_,b,M,S,C,y){const w=_/S,A=b/C,F=_/2,z=b/2,B=M/2,V=S+1,G=C+1;let K=0,X=0;const rt=new I;for(let ot=0;ot<G;ot++){const dt=ot*A-z;for(let Pt=0;Pt<V;Pt++){const zt=Pt*w-F;rt[v]=zt*T,rt[g]=dt*x,rt[m]=B,l.push(rt.x,rt.y,rt.z),rt[v]=0,rt[g]=0,rt[m]=M>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Pt/S),u.push(1-ot/C),K+=1}}for(let ot=0;ot<C;ot++)for(let dt=0;dt<S;dt++){const Pt=f+dt+V*ot,zt=f+dt+V*(ot+1),oe=f+(dt+1)+V*(ot+1),ce=f+(dt+1)+V*ot;c.push(Pt,zt,ce),c.push(zt,oe,ce),X+=6}a.addGroup(d,X,y),d+=X,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ne(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rr(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function gn(s){const t={};for(let e=0;e<s.length;e++){const n=rr(s[e]);for(const i in n)t[i]=n[i]}return t}function Lm(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ud(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const eo={clone:rr,merge:gn};var Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class fd extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vi=new I,cu=new ht,lu=new ht;class un extends fd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,cu,lu),e.subVectors(lu,cu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Br*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ns=-90,Us=1;class Um extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new un(Ns,Us,t,e);i.layers=this.layers,this.add(i);const r=new un(Ns,Us,t,e);r.layers=this.layers,this.add(r);const o=new un(Ns,Us,t,e);o.layers=this.layers,this.add(o);const a=new un(Ns,Us,t,e);a.layers=this.layers,this.add(a);const c=new un(Ns,Us,t,e);c.layers=this.layers,this.add(c);const l=new un(Ns,Us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class dd extends Ye{constructor(t=[],e=nr,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fm extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new dd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ne(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Pi});r.uniforms.tEquirect.value=e;const o=new St(i,r),a=e.minFilter;return e.minFilter===oi&&(e.minFilter=Ln),new Um(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class se extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Om={type:"move"};class ac{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class uh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new uh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new fh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class dh extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class pd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ul,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new I;class no{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new no(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fl extends Qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Fs;const wr=new I,Os=new I,Bs=new I,zs=new ht,Tr=new ht,md=new Ht,Io=new I,Er=new I,Lo=new I,hu=new ht,cc=new ht,uu=new ht;class fu extends Re{constructor(t=new Fl){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new ve;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pd(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new no(n,3,0,!1)),Fs.setAttribute("uv",new no(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),md.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Do(Io.set(-.5,-.5,0),Bs,o,Os,i,r),Do(Er.set(.5,-.5,0),Bs,o,Os,i,r),Do(Lo.set(.5,.5,0),Bs,o,Os,i,r),hu.set(0,0),cc.set(1,0),uu.set(1,1);let a=t.ray.intersectTriangle(Io,Er,Lo,!1,wr);if(a===null&&(Do(Er.set(-.5,.5,0),Bs,o,Os,i,r),cc.set(0,1),a=t.ray.intersectTriangle(Io,Lo,Er,!1,wr),a===null))return;const c=t.ray.origin.distanceTo(wr);c<t.near||c>t.far||e.push({distance:c,point:wr.clone(),uv:Vn.getInterpolation(wr,Io,Er,Lo,hu,cc,uu,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Do(s,t,e,n,i,r){zs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Tr.x=r*zs.x-i*zs.y,Tr.y=i*zs.x+r*zs.y):Tr.copy(zs),s.copy(t),s.x+=Tr.x,s.y+=Tr.y,s.applyMatrix4(md)}const du=new I,pu=new Me,mu=new Me,Bm=new I,gu=new Ht,No=new I,lc=new fi,vu=new Ht,hc=new Pa;class zm extends St{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kh,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ni),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,No),this.boundingSphere.expandByPoint(No)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lc.copy(this.boundingSphere),lc.applyMatrix4(i),t.ray.intersectsSphere(lc)!==!1&&(vu.copy(i).invert(),hc.copy(t.ray).applyMatrix4(vu),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,hc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;pu.fromBufferAttribute(i.attributes.skinIndex,t),mu.fromBufferAttribute(i.attributes.skinWeight,t),du.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=mu.getComponent(r);if(o!==0){const a=pu.getComponent(r);gu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Bm.copy(du).applyMatrix4(gu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class gd extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}}class vd extends Ye{constructor(t=null,e=1,n=1,i,r,o,a,c,l=vn,h=vn,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _u=new Ht,km=new Ht;class ph{constructor(t=[],e=[]){this.uuid=Wn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:km;_u.multiplyMatrices(a,e[r]),_u.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ph(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new vd(e,t,t,Hn,$n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new gd),this.bones.push(o),this.boneInverses.push(new Ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Ol extends Se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ks=new Ht,xu=new Ht,Uo=[],yu=new Ni,Vm=new Ht,Ar=new St,Rr=new fi;class mh extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),yu.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(yu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Rr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ks),xu.multiplyMatrices(n,ks),Ar.matrixWorld=xu,Ar.raycast(t,Uo);for(let o=0,a=Uo.length;o<a;o++){const c=Uo[o];c.instanceId=r,c.object=this,e.push(c)}Uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vd(new Float32Array(i*this.count),i,this.count,rh,$n));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const uc=new I,Hm=new I,Gm=new re;class hs{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=uc.subVectors(n,e).cross(Hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(uc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Gm.getNormalMatrix(t),i=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new fi,Wm=new ht(.5,.5),Fo=new I;class gh{constructor(t=new hs,e=new hs,n=new hs,i=new hs,r=new hs,o=new hs){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],T=r[12],x=r[13],_=r[14],b=r[15];if(i[0].setComponents(l-o,d-h,m-p,b-T).normalize(),i[1].setComponents(l+o,d+h,m+p,b+T).normalize(),i[2].setComponents(l+a,d+u,m+v,b+x).normalize(),i[3].setComponents(l-a,d-u,m-v,b-x).normalize(),n)i[4].setComponents(c,f,g,_).normalize(),i[5].setComponents(l-c,d-f,m-g,b-_).normalize();else if(i[4].setComponents(l-c,d-f,m-g,b-_).normalize(),e===ai)i[5].setComponents(l+c,d+f,m+g,b+_).normalize();else if(e===ga)i[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);const e=Wm.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Fo.x=i.normal.x>0?t.max.x:t.min.x,Fo.y=i.normal.y>0?t.max.y:t.min.y,Fo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _d extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const va=new I,_a=new I,Mu=new Ht,Cr=new Pa,Oo=new fi,fc=new I,Su=new I;class vh extends Re{constructor(t=new ve,e=new _d){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)va.fromBufferAttribute(e,i-1),_a.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=va.distanceTo(_a);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(i),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;Mu.copy(i).invert(),Cr.copy(t.ray).applyMatrix4(Mu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=h.getX(v),T=h.getX(v+1),x=Bo(this,t,Cr,c,m,T,v);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(d),m=Bo(this,t,Cr,c,v,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=Bo(this,t,Cr,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=Bo(this,t,Cr,c,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Bo(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(va.fromBufferAttribute(a,i),_a.fromBufferAttribute(a,r),e.distanceSqToSegment(va,_a,fc,Su)>n)return;fc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(fc);if(!(l<t.near||l>t.far))return{distance:l,point:Su.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const bu=new I,wu=new I;class Xm extends vh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)bu.fromBufferAttribute(e,i),wu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bu.distanceTo(wu);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qm extends vh{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Ks extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Tu=new Ht,Bl=new Pa,zo=new fi,ko=new I;class Zs extends Re{constructor(t=new ve,e=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(i),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;Tu.copy(i).invert(),Bl.copy(t.ray).applyMatrix4(Tu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const g=l.getX(p);ko.fromBufferAttribute(u,g),Eu(ko,g,c,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)ko.fromBufferAttribute(u,p),Eu(ko,p,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Eu(s,t,e,n,i,r,o){const a=Bl.distanceSqToPoint(s);if(a<e){const c=new I;Bl.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class di extends Ye{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xd extends Ye{constructor(t,e,n=xs,i,r,o,a=vn,c=vn,l,h=Kr,u=1){if(h!==Kr&&h!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yd extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class _h extends ve{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,v=i+1,g=new I,m=new I;for(let T=0;T<=p;T++){let x=0,_=0,b=0,M=0;if(T<=n){const y=T/n,w=y*Math.PI/2;_=-h-t*Math.cos(w),b=t*Math.sin(w),M=-t*Math.cos(w),x=y*u}else if(T<=n+r){const y=(T-n)/r;_=-h+y*e,b=t,M=0,x=u+y*f}else{const y=(T-n-r)/n,w=y*Math.PI/2;_=h+t*Math.sin(w),b=t*Math.cos(w),M=t*Math.sin(w),x=u+f+y*u}const S=Math.max(0,Math.min(1,x/d));let C=0;T===0?C=.5/i:T===p&&(C=-.5/i);for(let y=0;y<=i;y++){const w=y/i,A=w*Math.PI*2,F=Math.sin(A),z=Math.cos(A);m.x=-b*z,m.y=_,m.z=b*F,a.push(m.x,m.y,m.z),g.set(-b*z,M,b*F),g.normalize(),c.push(g.x,g.y,g.z),l.push(w+C,S)}if(T>0){const y=(T-1)*v;for(let w=0;w<i;w++){const A=y+w,F=y+w+1,z=T*v+w,B=T*v+w+1;o.push(A,F,z),o.push(F,B,z)}}}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _h(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class gs extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ae extends ve{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;T(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function T(){const _=new I,b=new I;let M=0;const S=(e-t)/n;for(let C=0;C<=r;C++){const y=[],w=C/r,A=w*(e-t)+t;for(let F=0;F<=i;F++){const z=F/i,B=z*c+a,V=Math.sin(B),G=Math.cos(B);b.x=A*V,b.y=-w*n+g,b.z=A*G,u.push(b.x,b.y,b.z),_.set(V,S,G).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-w),y.push(p++)}v.push(y)}for(let C=0;C<i;C++)for(let y=0;y<r;y++){const w=v[y][C],A=v[y+1][C],F=v[y+1][C+1],z=v[y][C+1];(t>0||y!==0)&&(h.push(w,A,z),M+=3),(e>0||y!==r-1)&&(h.push(A,F,z),M+=3)}l.addGroup(m,M,0),m+=M}function x(_){const b=p,M=new ht,S=new I;let C=0;const y=_===!0?t:e,w=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),p++;const A=p;for(let F=0;F<=i;F++){const B=F/i*c+a,V=Math.cos(B),G=Math.sin(B);S.x=y*G,S.y=g*w,S.z=y*V,u.push(S.x,S.y,S.z),f.push(0,w,0),M.x=V*.5+.5,M.y=G*.5*w+.5,d.push(M.x,M.y),p++}for(let F=0;F<i;F++){const z=b+F,B=A+F;_===!0?h.push(B,B+1,z):h.push(B+1,B,z),C+=3}l.addGroup(m,C,_===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wn extends Ae{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new wn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xh extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const x=new I,_=new I,b=new I;for(let M=0;M<e.length;M+=3)d(e[M+0],x),d(e[M+1],_),d(e[M+2],b),c(x,_,b,T)}function c(T,x,_,b){const M=b+1,S=[];for(let C=0;C<=M;C++){S[C]=[];const y=T.clone().lerp(_,C/M),w=x.clone().lerp(_,C/M),A=M-C;for(let F=0;F<=A;F++)F===0&&C===M?S[C][F]=y:S[C][F]=y.clone().lerp(w,F/A)}for(let C=0;C<M;C++)for(let y=0;y<2*(M-C)-1;y++){const w=Math.floor(y/2);y%2===0?(f(S[C][w+1]),f(S[C+1][w]),f(S[C][w])):(f(S[C][w+1]),f(S[C+1][w+1]),f(S[C+1][w]))}}function l(T){const x=new I;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(T),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const T=new I;for(let x=0;x<r.length;x+=3){T.x=r[x+0],T.y=r[x+1],T.z=r[x+2];const _=g(T)/2/Math.PI+.5,b=m(T)/Math.PI+.5;o.push(_,1-b)}p(),u()}function u(){for(let T=0;T<o.length;T+=6){const x=o[T+0],_=o[T+2],b=o[T+4],M=Math.max(x,_,b),S=Math.min(x,_,b);M>.9&&S<.1&&(x<.2&&(o[T+0]+=1),_<.2&&(o[T+2]+=1),b<.2&&(o[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function d(T,x){const _=T*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function p(){const T=new I,x=new I,_=new I,b=new I,M=new ht,S=new ht,C=new ht;for(let y=0,w=0;y<r.length;y+=9,w+=6){T.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),M.set(o[w+0],o[w+1]),S.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),b.copy(T).add(x).add(_).divideScalar(3);const A=g(b);v(M,w+0,T,A),v(S,w+2,x,A),v(C,w+4,_,A)}}function v(T,x,_,b){b<0&&T.x===1&&(o[x]=T.x-1),_.x===0&&_.z===0&&(o[x]=b/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function m(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xh(t.vertices,t.indices,t.radius,t.details)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ht:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],r=[],o=[],a=new I,c=new Ht;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ae(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class yh extends pi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class jm extends yh{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Mh(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Vo=new I,dc=new Mh,pc=new Mh,mc=new Mh;class Sh extends pi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Vo.subVectors(i[0],i[1]).add(i[0]),l=Vo);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Vo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Vo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),dc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,g),pc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,g),mc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),pc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),mc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(dc.calc(c),pc.calc(c),mc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Au(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Ym(s,t){const e=1-s;return e*e*t}function Km(s,t){return 2*(1-s)*s*t}function Zm(s,t){return s*s*t}function kr(s,t,e,n){return Ym(s,t)+Km(s,e)+Zm(s,n)}function Jm(s,t){const e=1-s;return e*e*e*t}function $m(s,t){const e=1-s;return 3*e*e*s*t}function Qm(s,t){return 3*(1-s)*s*s*t}function t0(s,t){return s*s*s*t}function Vr(s,t,e,n,i){return Jm(s,t)+$m(s,e)+Qm(s,n)+t0(s,i)}class Md extends pi{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(t,i.x,r.x,o.x,a.x),Vr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class e0 extends pi{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(t,i.x,r.x,o.x,a.x),Vr(t,i.y,r.y,o.y,a.y),Vr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sd extends pi{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class n0 extends pi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bd extends pi{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,i.x,r.x,o.x),kr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wd extends pi{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,i.x,r.x,o.x),kr(t,i.y,r.y,o.y),kr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Td extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Au(a,c.x,l.x,h.x,u.x),Au(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var xa=Object.freeze({__proto__:null,ArcCurve:jm,CatmullRomCurve3:Sh,CubicBezierCurve:Md,CubicBezierCurve3:e0,EllipseCurve:yh,LineCurve:Sd,LineCurve3:n0,QuadraticBezierCurve:bd,QuadraticBezierCurve3:wd,SplineCurve:Td});class i0 extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new xa[i.type]().fromJSON(i))}return this}}class ya extends i0{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Sd(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new bd(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Md(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Td(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new yh(t,e,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class mi extends ya{constructor(t){super(t),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ya().fromJSON(i))}return this}}function s0(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Ed(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=l0(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=s[f],p=s[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return io(r,o,e,a,c,l,0),o}function Ed(s,t,e,n,i){let r;if(i===y0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ru(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ru(o/n|0,s[o],s[o+1],r);return r&&or(r,r.next)&&(ro(r),r=r.next),r}function ys(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(or(e,e.next)||Oe(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function io(s,t,e,n,i,r,o){if(!s)return;!o&&r&&p0(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?o0(s,n,i,r):r0(s)){t.push(c.i,s.i,l.i),ro(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=a0(ys(s),t),io(s,t,e,n,i,r,2)):o===2&&c0(s,t,e,n,i,r):io(ys(s),t,e,n,i,r,1);break}}}function r0(s){const t=s.prev,e=s,n=s.next;if(Oe(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ur(i,a,r,c,o,l,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function o0(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Oe(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),v=Math.max(a,c,l),g=Math.max(h,u,f),m=zl(d,p,t,e,n),T=zl(v,g,t,e,n);let x=s.prevZ,_=s.nextZ;for(;x&&x.z>=m&&_&&_.z<=T;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Ur(a,h,c,u,l,f,x.x,x.y)&&Oe(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Ur(a,h,c,u,l,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Ur(a,h,c,u,l,f,x.x,x.y)&&Oe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=T;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Ur(a,h,c,u,l,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function a0(s,t){let e=s;do{const n=e.prev,i=e.next.next;!or(n,i)&&Rd(n,e,e.next,i)&&so(n,i)&&so(i,n)&&(t.push(n.i,e.i,i.i),ro(e),ro(e.next),e=s=i),e=e.next}while(e!==s);return ys(e)}function c0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&v0(o,a)){let c=Cd(o,a);o=ys(o,o.next),c=ys(c,c.next),io(o,t,e,n,i,r,0),io(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function l0(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Ed(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(g0(l))}i.sort(h0);for(let r=0;r<i.length;r++)e=u0(i[r],e);return e}function h0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function u0(s,t){const e=f0(s,t);if(!e)return t;const n=Cd(e,s);return ys(n,n.next),ys(e,e.next)}function f0(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(or(s,e))return e;do{if(or(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ad(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);so(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&d0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function d0(s,t){return Oe(s.prev,s,t.prev)<0&&Oe(t.next,s,s.next)<0}function p0(s,t,e,n){let i=s;do i.z===0&&(i.z=zl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,m0(i)}function m0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function zl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function g0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ad(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Ur(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Ad(s,t,e,n,i,r,o,a)}function v0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!_0(s,t)&&(so(s,t)&&so(t,s)&&x0(s,t)&&(Oe(s.prev,s,t.prev)||Oe(s,t.prev,t))||or(s,t)&&Oe(s.prev,s,s.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function or(s,t){return s.x===t.x&&s.y===t.y}function Rd(s,t,e,n){const i=Go(Oe(s,t,e)),r=Go(Oe(s,t,n)),o=Go(Oe(e,n,s)),a=Go(Oe(e,n,t));return!!(i!==r&&o!==a||i===0&&Ho(s,e,t)||r===0&&Ho(s,n,t)||o===0&&Ho(e,s,n)||a===0&&Ho(e,t,n))}function Ho(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Go(s){return s>0?1:s<0?-1:0}function _0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Rd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function so(s,t){return Oe(s.prev,s,s.next)<0?Oe(s,t,s.next)>=0&&Oe(s,s.prev,t)>=0:Oe(s,t,s.prev)<0||Oe(s,s.next,t)<0}function x0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Cd(s,t){const e=kl(s.i,s.x,s.y),n=kl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ru(s,t,e,n){const i=kl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ro(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function kl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function y0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class M0{static triangulate(t,e,n=2){return s0(t,e,n)}}class Ri{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ri.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Cu(t),Pu(n,t);let o=t.length;e.forEach(Cu);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Pu(n,e[c]);const a=M0.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Cu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Pu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ui extends ve{constructor(t=new mi([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Xt(i,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:S0;let x,_=!1,b,M,S,C;m&&(x=m.getSpacedPoints(h),_=!0,f=!1,b=m.computeFrenetFrames(h,!1),M=new I,S=new I,C=new I),f||(g=0,d=0,p=0,v=0);const y=a.extractPoints(l);let w=y.shape;const A=y.holes;if(!Ri.isClockWise(w)){w=w.reverse();for(let ct=0,st=A.length;ct<st;ct++){const tt=A[ct];Ri.isClockWise(tt)&&(A[ct]=tt.reverse())}}function z(ct){const tt=10000000000000001e-36;let nt=ct[0];for(let vt=1;vt<=ct.length;vt++){const ut=vt%ct.length,pt=ct[ut],Yt=pt.x-nt.x,Qt=pt.y-nt.y,L=Yt*Yt+Qt*Qt,E=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(nt.x),Math.abs(nt.y)),Y=tt*E*E;if(L<=Y){ct.splice(ut,1),vt--;continue}nt=pt}}z(w),A.forEach(z);const B=A.length,V=w;for(let ct=0;ct<B;ct++){const st=A[ct];w=w.concat(st)}function G(ct,st,tt){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(st,tt)}const K=w.length;function X(ct,st,tt){let nt,vt,ut;const pt=ct.x-st.x,Yt=ct.y-st.y,Qt=tt.x-ct.x,L=tt.y-ct.y,E=pt*pt+Yt*Yt,Y=pt*L-Yt*Qt;if(Math.abs(Y)>Number.EPSILON){const Z=Math.sqrt(E),ft=Math.sqrt(Qt*Qt+L*L),$=st.x-Yt/Z,bt=st.y+pt/Z,yt=tt.x-L/ft,Dt=tt.y+Qt/ft,Nt=((yt-$)*L-(Dt-bt)*Qt)/(pt*L-Yt*Qt);nt=$+pt*Nt-ct.x,vt=bt+Yt*Nt-ct.y;const mt=nt*nt+vt*vt;if(mt<=2)return new ht(nt,vt);ut=Math.sqrt(mt/2)}else{let Z=!1;pt>Number.EPSILON?Qt>Number.EPSILON&&(Z=!0):pt<-Number.EPSILON?Qt<-Number.EPSILON&&(Z=!0):Math.sign(Yt)===Math.sign(L)&&(Z=!0),Z?(nt=-Yt,vt=pt,ut=Math.sqrt(E)):(nt=pt,vt=Yt,ut=Math.sqrt(E/2))}return new ht(nt/ut,vt/ut)}const rt=[];for(let ct=0,st=V.length,tt=st-1,nt=ct+1;ct<st;ct++,tt++,nt++)tt===st&&(tt=0),nt===st&&(nt=0),rt[ct]=X(V[ct],V[tt],V[nt]);const ot=[];let dt,Pt=rt.concat();for(let ct=0,st=B;ct<st;ct++){const tt=A[ct];dt=[];for(let nt=0,vt=tt.length,ut=vt-1,pt=nt+1;nt<vt;nt++,ut++,pt++)ut===vt&&(ut=0),pt===vt&&(pt=0),dt[nt]=X(tt[nt],tt[ut],tt[pt]);ot.push(dt),Pt=Pt.concat(dt)}let zt;if(g===0)zt=Ri.triangulateShape(V,A);else{const ct=[],st=[];for(let tt=0;tt<g;tt++){const nt=tt/g,vt=d*Math.cos(nt*Math.PI/2),ut=p*Math.sin(nt*Math.PI/2)+v;for(let pt=0,Yt=V.length;pt<Yt;pt++){const Qt=G(V[pt],rt[pt],ut);Ut(Qt.x,Qt.y,-vt),nt===0&&ct.push(Qt)}for(let pt=0,Yt=B;pt<Yt;pt++){const Qt=A[pt];dt=ot[pt];const L=[];for(let E=0,Y=Qt.length;E<Y;E++){const Z=G(Qt[E],dt[E],ut);Ut(Z.x,Z.y,-vt),nt===0&&L.push(Z)}nt===0&&st.push(L)}}zt=Ri.triangulateShape(ct,st)}const oe=zt.length,ce=p+v;for(let ct=0;ct<K;ct++){const st=f?G(w[ct],Pt[ct],ce):w[ct];_?(S.copy(b.normals[0]).multiplyScalar(st.x),M.copy(b.binormals[0]).multiplyScalar(st.y),C.copy(x[0]).add(S).add(M),Ut(C.x,C.y,C.z)):Ut(st.x,st.y,0)}for(let ct=1;ct<=h;ct++)for(let st=0;st<K;st++){const tt=f?G(w[st],Pt[st],ce):w[st];_?(S.copy(b.normals[ct]).multiplyScalar(tt.x),M.copy(b.binormals[ct]).multiplyScalar(tt.y),C.copy(x[ct]).add(S).add(M),Ut(C.x,C.y,C.z)):Ut(tt.x,tt.y,u/h*ct)}for(let ct=g-1;ct>=0;ct--){const st=ct/g,tt=d*Math.cos(st*Math.PI/2),nt=p*Math.sin(st*Math.PI/2)+v;for(let vt=0,ut=V.length;vt<ut;vt++){const pt=G(V[vt],rt[vt],nt);Ut(pt.x,pt.y,u+tt)}for(let vt=0,ut=A.length;vt<ut;vt++){const pt=A[vt];dt=ot[vt];for(let Yt=0,Qt=pt.length;Yt<Qt;Yt++){const L=G(pt[Yt],dt[Yt],nt);_?Ut(L.x,L.y+x[h-1].y,x[h-1].x+tt):Ut(L.x,L.y,u+tt)}}}it(),lt();function it(){const ct=i.length/3;if(f){let st=0,tt=K*st;for(let nt=0;nt<oe;nt++){const vt=zt[nt];It(vt[2]+tt,vt[1]+tt,vt[0]+tt)}st=h+g*2,tt=K*st;for(let nt=0;nt<oe;nt++){const vt=zt[nt];It(vt[0]+tt,vt[1]+tt,vt[2]+tt)}}else{for(let st=0;st<oe;st++){const tt=zt[st];It(tt[2],tt[1],tt[0])}for(let st=0;st<oe;st++){const tt=zt[st];It(tt[0]+K*h,tt[1]+K*h,tt[2]+K*h)}}n.addGroup(ct,i.length/3-ct,0)}function lt(){const ct=i.length/3;let st=0;At(V,st),st+=V.length;for(let tt=0,nt=A.length;tt<nt;tt++){const vt=A[tt];At(vt,st),st+=vt.length}n.addGroup(ct,i.length/3-ct,1)}function At(ct,st){let tt=ct.length;for(;--tt>=0;){const nt=tt;let vt=tt-1;vt<0&&(vt=ct.length-1);for(let ut=0,pt=h+g*2;ut<pt;ut++){const Yt=K*ut,Qt=K*(ut+1),L=st+nt+Yt,E=st+vt+Yt,Y=st+vt+Qt,Z=st+nt+Qt;Gt(L,E,Y,Z)}}}function Ut(ct,st,tt){c.push(ct),c.push(st),c.push(tt)}function It(ct,st,tt){_e(ct),_e(st),_e(tt);const nt=i.length/3,vt=T.generateTopUV(n,i,nt-3,nt-2,nt-1);N(vt[0]),N(vt[1]),N(vt[2])}function Gt(ct,st,tt,nt){_e(ct),_e(st),_e(nt),_e(st),_e(tt),_e(nt);const vt=i.length/3,ut=T.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);N(ut[0]),N(ut[1]),N(ut[3]),N(ut[1]),N(ut[2]),N(ut[3])}function _e(ct){i.push(c[ct*3+0]),i.push(c[ct*3+1]),i.push(c[ct*3+2])}function N(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return b0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new xa[i.type]().fromJSON(i)),new Ui(n,t.options)}}const S0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new ht(r,o),new ht(a,c),new ht(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ht(o,1-c),new ht(l,1-u),new ht(f,1-p),new ht(v,1-m)]:[new ht(a,1-c),new ht(h,1-u),new ht(d,1-p),new ht(g,1-m)]}};function b0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class bh extends ve{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ae(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new I,f=new ht,d=new I,p=new I,v=new I;let g=0,m=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:g=t[T+1].x-t[T].x,m=t[T+1].y-t[T].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[T+1].x-t[T].x,m=t[T+1].y-t[T].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let T=0;T<=e;T++){const x=n+T*h*i,_=Math.sin(x),b=Math.cos(x);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*_,u.y=t[M].y,u.z=t[M].x*b,o.push(u.x,u.y,u.z),f.x=T/e,f.y=M/(t.length-1),a.push(f.x,f.y);const S=c[3*M+0]*_,C=c[3*M+1],y=c[3*M+0]*b;l.push(S,C,y)}}for(let T=0;T<e;T++)for(let x=0;x<t.length-1;x++){const _=x+T*t.length,b=_,M=_+t.length,S=_+t.length+1,C=_+1;r.push(b,M,C),r.push(S,C,M)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bh(t.points,t.segments,t.phiStart,t.phiLength)}}class oo extends xh{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oo(t.radius,t.detail)}}class Ve extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const T=m*f-o;for(let x=0;x<l;x++){const _=x*u-r;p.push(_,-T,0),v.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let T=0;T<a;T++){const x=T+l*m,_=T+l*(m+1),b=T+1+l*(m+1),M=T+1+l*m;d.push(x,_,M),d.push(_,b,M)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.widthSegments,t.heightSegments)}}class wh extends ve{constructor(t=new mi([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Xt(i,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function l(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const p=f.holes;Ri.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){const T=p[g];Ri.isClockWise(T)===!0&&(p[g]=T.reverse())}const v=Ri.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){const T=p[g];d=d.concat(T)}for(let g=0,m=d.length;g<m;g++){const T=d[g];i.push(T.x,T.y,0),r.push(0,0,1),o.push(T.x,T.y)}for(let g=0,m=v.length;g<m;g++){const T=v[g],x=T[0]+u,_=T[1]+u,b=T[2]+u;n.push(x,_,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return w0(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new wh(n,t.curveSegments)}}function w0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Xe extends ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const T=[],x=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const M=b/e;u.x=-t*Math.cos(i+M*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+M*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(M+_,1-x),T.push(l++)}h.push(T)}for(let m=0;m<n;m++)for(let T=0;T<e;T++){const x=h[m][T+1],_=h[m][T],b=h[m+1][T],M=h[m+1][T+1];(m!==0||o>0)&&d.push(x,_,M),(m!==n-1||c<Math.PI)&&d.push(_,b,M)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class on extends ve{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const v=p/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const v=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,T=(i+1)*d+p;o.push(v,g,T),o.push(g,m,T)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Th extends ve{constructor(t=new wd(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new ht;let h=new I;const u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),T(),m()}function g(x){h=t.getPointAt(x/e,h);const _=o.normals[x],b=o.binormals[x];for(let M=0;M<=i;M++){const S=M/i*Math.PI*2,C=Math.sin(S),y=-Math.cos(S);c.x=y*_.x+C*b.x,c.y=y*_.y+C*b.y,c.z=y*_.z+C*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){const b=(i+1)*(x-1)+(_-1),M=(i+1)*x+(_-1),S=(i+1)*x+_,C=(i+1)*(x-1)+_;p.push(b,M,C),p.push(M,S,C)}}function T(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)l.x=x/e,l.y=_/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Th(new xa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class T0 extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class le extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ti extends le{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class E0 extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class A0 extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Wo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function R0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function C0(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Iu(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let c=0;c!==t;++c)i[o++]=s[a+c]}return i}function Pd(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class ho{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class P0 extends ho{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hh:r=t,a=2*e-n;break;case Gh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hh:o=t,c=2*n-e;break;case Gh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,T=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,x=(-1-d)*g+(1.5+d)*v+.5*p,_=d*g-d*v;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+T*o[l+b]+x*o[c+b]+_*o[u+b];return r}}class I0 extends ho{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}}class L0 extends ho{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class ei{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wo(e,this.TimeBufferType),this.values=Wo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wo(t.times,Array),values:Wo(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new L0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new I0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new P0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case $r:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&R0(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ka,r=t.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=$r;class pr extends ei{constructor(t,e,n){super(t,e,n)}}pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Jr;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;class Id extends ei{constructor(t,e,n,i){super(t,e,n,i)}}Id.prototype.ValueTypeName="color";class ar extends ei{constructor(t,e,n,i){super(t,e,n,i)}}ar.prototype.ValueTypeName="number";class D0 extends ho{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e);let l=t*a;for(let h=l+a;l!==h;l+=4)tn.slerpFlat(r,0,o,l-a,o,l,c);return r}}class cr extends ei{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new D0(this.times,this.values,this.getValueSize(),t)}}cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;class mr extends ei{constructor(t,e,n){super(t,e,n)}}mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Jr;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;class lr extends ei{constructor(t,e,n,i){super(t,e,n,i)}}lr.prototype.ValueTypeName="vector";class N0{constructor(t="",e=-1,n=[],i=zp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(F0(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(ei.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=C0(c);c=Iu(c,1,h),l=Iu(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ar(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,v){if(d.length!==0){const g=[],m=[];Pd(d,g,m,p),g.length!==0&&v.push(new u(f,g,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let v=0;v<f[p].morphTargets.length;v++)d[f[p].morphTargets[v]]=-1;for(const v in d){const g=[],m=[];for(let T=0;T!==f[p].morphTargets.length;++T){const x=f[p];g.push(x.time),m.push(x.morphTarget===v?1:0)}i.push(new ar(".morphTargetInfluence["+v+"]",g,m))}c=d.length*o}else{const d=".bones["+e[u].name+"]";n(lr,d+".position",f,"pos",i),n(cr,d+".quaternion",f,"rot",i),n(lr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function U0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ar;case"vector":case"vector2":case"vector3":case"vector4":return lr;case"color":return Id;case"quaternion":return cr;case"bool":case"boolean":return pr;case"string":return mr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function F0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=U0(s.type);if(s.times===void 0){const e=[],n=[];Pd(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Ci={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class O0{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const B0=new O0;class gr{constructor(t){this.manager=t!==void 0?t:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}gr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Mi={};class z0 extends Error{constructor(t,e){super(t),this.response=e}}class Ld extends gr{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ci.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Mi[t]!==void 0){Mi[t].push({onLoad:e,onProgress:n,onError:i});return}Mi[t]=[],Mi[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Mi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const g=new ReadableStream({start(m){T();function T(){u.read().then(({done:x,value:_})=>{if(x)m.close();else{v+=_.byteLength;const b=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let M=0,S=h.length;M<S;M++){const C=h[M];C.onProgress&&C.onProgress(b)}m.enqueue(_),T()}},x=>{m.error(x)})}}});return new Response(g)}else throw new z0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ci.add(`file:${t}`,l);const h=Mi[t];delete Mi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Mi[t];if(h===void 0)throw this.manager.itemError(t),l;delete Mi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Vs=new WeakMap;class k0 extends gr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ci.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Vs.get(o);u===void 0&&(u=[],Vs.set(o,u)),u.push({onLoad:e,onError:i})}return o}const a=Qr("img");function c(){h(),e&&e(this);const u=Vs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Vs.delete(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),Ci.remove(`image:${t}`);const f=Vs.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ci.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class V0 extends gr{constructor(t){super(t)}load(t,e,n,i){const r=new Ye,o=new k0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Ia extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Dd extends Ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const gc=new Ht,Lu=new I,Du=new I;class Eh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gh,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Du),e.updateMatrixWorld(),gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class H0 extends Eh{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=sr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class aa extends Ia{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new H0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Nu=new Ht,Pr=new I,vc=new I;class G0 extends Eh{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pr),vc.copy(n.position),vc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vc),n.updateMatrixWorld(),i.makeTranslation(-Pr.x,-Pr.y,-Pr.z),Nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu,n.coordinateSystem,n.reversedDepth)}}class W0 extends Ia{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new G0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class La extends fd{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class X0 extends Eh{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vl extends Ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new X0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hr{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const _c=new WeakMap;class q0 extends gr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ci.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{if(_c.has(o)===!0)i&&i(_c.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(l),r.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ci.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),_c.set(c,l),Ci.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ci.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class j0 extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Y0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Ah="\\[\\]\\.:\\/",K0=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",Z0="[^"+Ah.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",Rh),$0=/(WCOD+)?/.source.replace("WCOD",Z0),Q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),eg=new RegExp("^"+J0+$0+Q0+tg+"$"),ng=["material","materials","bones","map"];class ig{constructor(t,e,n){const i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ee{constructor(t,e,n){this.path=e,this.parsedPath=n||Ee.parseTrackName(e),this.node=Ee.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ee.Composite(t,e,n):new Ee(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(t){const e=eg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=Ee.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[i];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ee.Composite=ig;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Uu(s,t,e,n){const i=sg(n);switch(e){case $f:return s*t;case rh:return s*t/i.components*i.byteLength;case oh:return s*t/i.components*i.byteLength;case td:return s*t*2/i.components*i.byteLength;case ah:return s*t*2/i.components*i.byteLength;case Qf:return s*t*3/i.components*i.byteLength;case Hn:return s*t*4/i.components*i.byteLength;case ch:return s*t*4/i.components*i.byteLength;case ia:case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ra:case oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(s,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(s,8)*Math.max(t,8)/2;case hl:case ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Pl:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ll:case Dl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sg(s){switch(s){case ui:case Yf:return{byteLength:1,components:1};case jr:case Kf:case li:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case xs:case nh:case $n:return{byteLength:4,components:1};case Zf:case Jf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:th}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=th);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function rg(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Pg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iv=`PhysicalMaterial material;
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
#endif`,sv=`struct PhysicalMaterial {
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
}`,rv=`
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mv=`#if defined( USE_POINTS_UV )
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
#endif`,gv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rv=`#ifdef USE_NORMALMAP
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
#endif`,Cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wv=`float getShadowMask() {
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
}`,Xv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,Kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qv=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,d_=`#define DISTANCE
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
}`,p_=`#define DISTANCE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,__=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,S_=`#define LAMBERT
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
}`,b_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,T_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,A_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,I_=`#define TOON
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
}`,L_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,F_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:og,alphahash_pars_fragment:ag,alphamap_fragment:cg,alphamap_pars_fragment:lg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:fg,aomap_pars_fragment:dg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:vg,bsdfs:_g,iridescence_fragment:xg,bumpmap_pars_fragment:yg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:wg,color_fragment:Tg,color_pars_fragment:Eg,color_pars_vertex:Ag,color_vertex:Rg,common:Cg,cube_uv_reflection_fragment:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Ug,colorspace_fragment:Fg,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:zg,envmap_pars_fragment:kg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:$g,envmap_vertex:Hg,fog_vertex:Gg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:jg,lightmap_pars_fragment:Yg,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:Zg,lights_pars_begin:Jg,lights_toon_fragment:Qg,lights_toon_pars_fragment:tv,lights_phong_fragment:ev,lights_phong_pars_fragment:nv,lights_physical_fragment:iv,lights_physical_pars_fragment:sv,lights_fragment_begin:rv,lights_fragment_maps:ov,lights_fragment_end:av,logdepthbuf_fragment:cv,logdepthbuf_pars_fragment:lv,logdepthbuf_pars_vertex:hv,logdepthbuf_vertex:uv,map_fragment:fv,map_pars_fragment:dv,map_particle_fragment:pv,map_particle_pars_fragment:mv,metalnessmap_fragment:gv,metalnessmap_pars_fragment:vv,morphinstance_vertex:_v,morphcolor_vertex:xv,morphnormal_vertex:yv,morphtarget_pars_vertex:Mv,morphtarget_vertex:Sv,normal_fragment_begin:bv,normal_fragment_maps:wv,normal_pars_fragment:Tv,normal_pars_vertex:Ev,normal_vertex:Av,normalmap_pars_fragment:Rv,clearcoat_normal_fragment_begin:Cv,clearcoat_normal_fragment_maps:Pv,clearcoat_pars_fragment:Iv,iridescence_pars_fragment:Lv,opaque_fragment:Dv,packing:Nv,premultiplied_alpha_fragment:Uv,project_vertex:Fv,dithering_fragment:Ov,dithering_pars_fragment:Bv,roughnessmap_fragment:zv,roughnessmap_pars_fragment:kv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Hv,shadowmap_vertex:Gv,shadowmask_pars_fragment:Wv,skinbase_vertex:Xv,skinning_pars_vertex:qv,skinning_vertex:jv,skinnormal_vertex:Yv,specularmap_fragment:Kv,specularmap_pars_fragment:Zv,tonemapping_fragment:Jv,tonemapping_pars_fragment:$v,transmission_fragment:Qv,transmission_pars_fragment:t_,uv_pars_fragment:e_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:o_,backgroundCube_vert:a_,backgroundCube_frag:c_,cube_vert:l_,cube_frag:h_,depth_vert:u_,depth_frag:f_,distanceRGBA_vert:d_,distanceRGBA_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:v_,linedashed_frag:__,meshbasic_vert:x_,meshbasic_frag:y_,meshlambert_vert:M_,meshlambert_frag:S_,meshmatcap_vert:b_,meshmatcap_frag:w_,meshnormal_vert:T_,meshnormal_frag:E_,meshphong_vert:A_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:I_,meshtoon_frag:L_,points_vert:D_,points_frag:N_,shadow_vert:U_,shadow_frag:F_,sprite_vert:O_,sprite_frag:B_},Tt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ri={basic:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:gn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:gn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:gn([Tt.points,Tt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:gn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:gn([Tt.common,Tt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:gn([Tt.sprite,Tt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:gn([Tt.common,Tt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:gn([Tt.lights,Tt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ri.physical={uniforms:gn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Xo={r:0,b:0,g:0},es=new Nn,z_=new Ht;function k_(s,t,e,n,i,r,o){const a=new Bt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const b=p(x);b===null?m(a,c):b&&b.isColor&&(m(b,1),_=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,_){const b=p(_);b&&(b.isCubeTexture||b.mapping===Ca)?(h===void 0&&(h=new St(new ne(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:rr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),es.copy(_.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(es)),h.material.toneMapped=ge.getTransfer(b.colorSpace)!==we,(u!==b||f!==b.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new St(new Ve(2,2),new $e({name:"BackgroundMaterial",uniforms:rr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ge.getTransfer(b.colorSpace)!==we,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(Xo,ud(s)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,_,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:g,dispose:T}}function V_(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(w,A,F,z,B){let V=!1;const G=u(z,F,A);r!==G&&(r=G,l(r.object)),V=d(w,z,F,B),V&&p(w,z,F,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(w,A,F,z),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,A,F){const z=F.wireframe===!0;let B=n[w.id];B===void 0&&(B={},n[w.id]=B);let V=B[A.id];V===void 0&&(V={},B[A.id]=V);let G=V[z];return G===void 0&&(G=f(c()),V[z]=G),G}function f(w){const A=[],F=[],z=[];for(let B=0;B<e;B++)A[B]=0,F[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:F,attributeDivisors:z,object:w,attributes:{},index:null}}function d(w,A,F,z){const B=r.attributes,V=A.attributes;let G=0;const K=F.getAttributes();for(const X in K)if(K[X].location>=0){const ot=B[X];let dt=V[X];if(dt===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(dt=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(dt=w.instanceColor)),ot===void 0||ot.attribute!==dt||dt&&ot.data!==dt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function p(w,A,F,z){const B={},V=A.attributes;let G=0;const K=F.getAttributes();for(const X in K)if(K[X].location>=0){let ot=V[X];ot===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(ot=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(ot=w.instanceColor));const dt={};dt.attribute=ot,ot&&ot.data&&(dt.data=ot.data),B[X]=dt,G++}r.attributes=B,r.attributesNum=G,r.index=z}function v(){const w=r.newAttributes;for(let A=0,F=w.length;A<F;A++)w[A]=0}function g(w){m(w,0)}function m(w,A){const F=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;F[w]=1,z[w]===0&&(s.enableVertexAttribArray(w),z[w]=1),B[w]!==A&&(s.vertexAttribDivisor(w,A),B[w]=A)}function T(){const w=r.newAttributes,A=r.enabledAttributes;for(let F=0,z=A.length;F<z;F++)A[F]!==w[F]&&(s.disableVertexAttribArray(F),A[F]=0)}function x(w,A,F,z,B,V,G){G===!0?s.vertexAttribIPointer(w,A,F,B,V):s.vertexAttribPointer(w,A,F,z,B,V)}function _(w,A,F,z){v();const B=z.attributes,V=F.getAttributes(),G=A.defaultAttributeValues;for(const K in V){const X=V[K];if(X.location>=0){let rt=B[K];if(rt===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),rt!==void 0){const ot=rt.normalized,dt=rt.itemSize,Pt=t.get(rt);if(Pt===void 0)continue;const zt=Pt.buffer,oe=Pt.type,ce=Pt.bytesPerElement,it=oe===s.INT||oe===s.UNSIGNED_INT||rt.gpuType===nh;if(rt.isInterleavedBufferAttribute){const lt=rt.data,At=lt.stride,Ut=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let It=0;It<X.locationSize;It++)m(X.location+It,lt.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let It=0;It<X.locationSize;It++)g(X.location+It);s.bindBuffer(s.ARRAY_BUFFER,zt);for(let It=0;It<X.locationSize;It++)x(X.location+It,dt/X.locationSize,oe,ot,At*ce,(Ut+dt/X.locationSize*It)*ce,it)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)m(X.location+lt,rt.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<X.locationSize;lt++)g(X.location+lt);s.bindBuffer(s.ARRAY_BUFFER,zt);for(let lt=0;lt<X.locationSize;lt++)x(X.location+lt,dt/X.locationSize,oe,ot,dt*ce,dt/X.locationSize*lt*ce,it)}}else if(G!==void 0){const ot=G[K];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(X.location,ot);break;case 3:s.vertexAttrib3fv(X.location,ot);break;case 4:s.vertexAttrib4fv(X.location,ot);break;default:s.vertexAttrib1fv(X.location,ot)}}}}T()}function b(){C();for(const w in n){const A=n[w];for(const F in A){const z=A[F];for(const B in z)h(z[B].object),delete z[B];delete A[F]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;const A=n[w.id];for(const F in A){const z=A[F];for(const B in z)h(z[B].object),delete z[B];delete A[F]}delete n[w.id]}function S(w){for(const A in n){const F=n[A];if(F[w.id]===void 0)continue;const z=F[w.id];for(const B in z)h(z[B].object),delete z[B];delete F[w.id]}}function C(){y(),o=!0,r!==i&&(r=i,l(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:g,disableUnusedAttributes:T}}function H_(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function G_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Hn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const C=S===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ui&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==$n&&!C)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:T,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:b,maxSamples:M}}function W_(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new hs,a=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{const T=r?0:n,x=T*4;let _=m.clippingState||null;c.value=_,_=h(p,f,x,d);for(let b=0;b!==x;++b)_[b]=e[b];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(T,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function X_(s){let t=new WeakMap;function e(o,a){return a===sl?o.mapping=nr:a===rl&&(o.mapping=ir),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===sl||a===rl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Fm(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const qs=4,Fu=[.125,.215,.35,.446,.526,.582],ds=20,xc=new La,Ou=new Bt;let yc=null,Mc=0,Sc=0,bc=!1;const us=(1+Math.sqrt(5))/2,Hs=1/us,Bu=[new I(-us,Hs,0),new I(us,Hs,0),new I(-Hs,0,us),new I(Hs,0,us),new I(0,us,-Hs),new I(0,us,Hs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],q_=new I;class Hl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=q_}=r;yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,Mc,Sc),this._renderer.xr.enabled=bc,t.scissorTest=!1,qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:li,format:Hn,colorSpace:_n,depthBuffer:!1},i=zu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j_(r)),this._blurMaterial=Y_(r,t,e)}return i}_compileMaterial(t){const e=new St(this._lodPlanes[0],t);this._renderer.compile(e,xc)}_sceneToCubeUV(t,e,n,i,r){const c=new un(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ou),u.toneMapping=Yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new je({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new St(new ne,v);let m=!1;const T=t.background;T?T.isColor&&(v.color.copy(T),t.background=null,m=!0):(v.color.copy(Ou),m=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const b=this._cubeSize;qo(i,_*b,x>2?b:0,b,b),u.setRenderTarget(i),m&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=T}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===nr||t.mapping===ir;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;qo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,xc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bu[(i-r-1)%Bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new St(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ds-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):ds;g>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ds}`);const m=[];let T=0;for(let S=0;S<ds;++S){const C=S/v,y=Math.exp(-C*C/2);m.push(y),S===0?T+=y:S<g&&(T+=2*y)}for(let S=0;S<m.length;S++)m[S]=m[S]/T;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-n;const _=this._sizeLods[i],b=3*_*(i>x-qs?i-x+qs:0),M=4*(this._cubeSize-_);qo(e,b,M,3*_,2*_),c.setRenderTarget(e),c.render(u,xc)}}function j_(s){const t=[],e=[],n=[];let i=s;const r=s-qs+1+Fu.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-qs?c=Fu[o-s+qs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,T=new Float32Array(v*p*d),x=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let M=0;M<d;M++){const S=M%3*2/3-1,C=M>2?0:-1,y=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];T.set(y,v*p*M),x.set(f,g*p*M);const w=[M,M,M,M,M,M];_.set(w,m*p*M)}const b=new ve;b.setAttribute("position",new Se(T,v)),b.setAttribute("uv",new Se(x,g)),b.setAttribute("faceIndex",new Se(_,m)),t.push(b),i>qs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zu(s,t,e){const n=new Xn(s,t,e);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Y_(s,t,e){const n=new Float32Array(ds),i=new I(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function ku(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Vu(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ch(){return`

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
	`}function K_(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===sl||c===rl,h=c===nr||c===ir;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hl(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Hl(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Z_(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&to("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function J_(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const T=d.array;v=d.version;for(let x=0,_=T.length;x<_;x+=3){const b=T[x+0],M=T[x+1],S=T[x+2];f.push(b,M,M,S,S,b)}}else if(p!==void 0){const T=p.array;v=p.version;for(let x=0,_=T.length/3-1;x<_;x+=3){const b=x+0,M=x+1,S=x+2;f.push(b,M,M,S,S,b)}}else return;const g=new(rd(f)?hd:ld)(f,1);g.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function $_(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let m=0;for(let T=0;T<p;T++)m+=d[T]*v[T];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Q_(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function tx(s,t,e){const n=new WeakMap,i=new Me;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let x=0;d===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const M=new Float32Array(_*b*4*u),S=new od(M,_,b,u);S.type=$n,S.needsUpdate=!0;const C=x*4;for(let w=0;w<u;w++){const A=g[w],F=m[w],z=T[w],B=_*b*4*w;for(let V=0;V<A.count;V++){const G=V*C;d===!0&&(i.fromBufferAttribute(A,V),M[B+G+0]=i.x,M[B+G+1]=i.y,M[B+G+2]=i.z,M[B+G+3]=0),p===!0&&(i.fromBufferAttribute(F,V),M[B+G+4]=i.x,M[B+G+5]=i.y,M[B+G+6]=i.z,M[B+G+7]=0),v===!0&&(i.fromBufferAttribute(z,V),M[B+G+8]=i.x,M[B+G+9]=i.y,M[B+G+10]=i.z,M[B+G+11]=z.itemSize===4?i.w:1)}}f={count:u,texture:S,size:new ht(_,b)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ex(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Ud=new Ye,Hu=new xd(1,1),Fd=new od,Od=new ym,Bd=new dd,Gu=[],Wu=[],Xu=new Float32Array(16),qu=new Float32Array(9),ju=new Float32Array(4);function vr(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Gu[i];if(r===void 0&&(r=new Float32Array(i),Gu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Da(s,t){let e=Wu[t];e===void 0&&(e=new Int32Array(t),Wu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function nx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ix(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function sx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function rx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function ox(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;ju.set(n),s.uniformMatrix2fv(this.addr,!1,ju),Ze(e,n)}}function ax(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;qu.set(n),s.uniformMatrix3fv(this.addr,!1,qu),Ze(e,n)}}function cx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Xu.set(n),s.uniformMatrix4fv(this.addr,!1,Xu),Ze(e,n)}}function lx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function hx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function ux(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function fx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function dx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function px(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function mx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function gx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function vx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Hu.compareFunction=id,r=Hu):r=Ud,e.setTexture2D(t||r,i)}function _x(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Od,i)}function xx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Bd,i)}function yx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Fd,i)}function Mx(s){switch(s){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return cx;case 5124:case 35670:return lx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return yx}}function Sx(s,t){s.uniform1fv(this.addr,t)}function bx(s,t){const e=vr(t,this.size,2);s.uniform2fv(this.addr,e)}function wx(s,t){const e=vr(t,this.size,3);s.uniform3fv(this.addr,e)}function Tx(s,t){const e=vr(t,this.size,4);s.uniform4fv(this.addr,e)}function Ex(s,t){const e=vr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ax(s,t){const e=vr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Rx(s,t){const e=vr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Cx(s,t){s.uniform1iv(this.addr,t)}function Px(s,t){s.uniform2iv(this.addr,t)}function Ix(s,t){s.uniform3iv(this.addr,t)}function Lx(s,t){s.uniform4iv(this.addr,t)}function Dx(s,t){s.uniform1uiv(this.addr,t)}function Nx(s,t){s.uniform2uiv(this.addr,t)}function Ux(s,t){s.uniform3uiv(this.addr,t)}function Fx(s,t){s.uniform4uiv(this.addr,t)}function Ox(s,t,e){const n=this.cache,i=t.length,r=Da(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Ud,r[o])}function Bx(s,t,e){const n=this.cache,i=t.length,r=Da(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Od,r[o])}function zx(s,t,e){const n=this.cache,i=t.length,r=Da(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Bd,r[o])}function kx(s,t,e){const n=this.cache,i=t.length,r=Da(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Fd,r[o])}function Vx(s){switch(s){case 5126:return Sx;case 35664:return bx;case 35665:return wx;case 35666:return Tx;case 35674:return Ex;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Nx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return kx}}class Hx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mx(e.type)}}class Gx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vx(e.type)}}class Wx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const wc=/(\w+)(\])?(\[|\.)?/g;function Yu(s,t){s.seq.push(t),s.map[t.id]=t}function Xx(s,t,e){const n=s.name,i=n.length;for(wc.lastIndex=0;;){const r=wc.exec(n),o=wc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Yu(e,l===void 0?new Hx(a,s,t):new Gx(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Wx(a),Yu(e,u)),e=u}}}class ca{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Xx(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Ku(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const qx=37297;let jx=0;function Yx(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Zu=new re;function Kx(s){ge._getMatrix(Zu,ge.workingColorSpace,s);const t=`mat3( ${Zu.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case ma:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ju(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yx(s.getShaderSource(t),a)}else return r}function Zx(s,t){const e=Kx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jx(s,t){let e;switch(t){case kf:e="Linear";break;case Vf:e="Reinhard";break;case Hf:e="Cineon";break;case eh:e="ACESFilmic";break;case Wf:e="AgX";break;case Xf:e="Neutral";break;case Gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jo=new I;function $x(){ge.getLuminanceCoefficients(jo);const s=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function ty(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ey(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Fr(s){return s!==""}function $u(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(s){return s.replace(ny,sy)}const iy=new Map;function sy(s,t){let e=ie[t];if(e===void 0){const n=iy.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gl(e)}const ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(s){return s.replace(ry,oy)}function oy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ef(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ay(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Of?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Bf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function cy(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case nr:case ir:t="ENVMAP_TYPE_CUBE";break;case Ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ly(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ir:t="ENVMAP_MODE_REFRACTION";break}return t}function hy(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case zf:t="ENVMAP_BLENDING_MULTIPLY";break;case Fp:t="ENVMAP_BLENDING_MIX";break;case Op:t="ENVMAP_BLENDING_ADD";break}return t}function uy(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fy(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=ay(e),l=cy(e),h=ly(e),u=hy(e),f=uy(e),d=Qx(e),p=ty(r),v=i.createProgram();let g,m,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fr).join(`
`),m.length>0&&(m+=`
`)):(g=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),m=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Yi?Jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Zx("linearToOutputTexel",e.outputColorSpace),$x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),o=Gl(o),o=$u(o,e),o=Qu(o,e),a=Gl(a),a=$u(a,e),a=Qu(a,e),o=tf(o),a=tf(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=T+g+o,_=T+m+a,b=Ku(i,i.VERTEX_SHADER,x),M=Ku(i,i.FRAGMENT_SHADER,_);i.attachShader(v,b),i.attachShader(v,M),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function S(A){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(v)||"",z=i.getShaderInfoLog(b)||"",B=i.getShaderInfoLog(M)||"",V=F.trim(),G=z.trim(),K=B.trim();let X=!0,rt=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,b,M);else{const ot=Ju(i,b,"vertex"),dt=Ju(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+ot+`
`+dt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||K==="")&&(rt=!1);rt&&(A.diagnostics={runnable:X,programLog:V,vertexShader:{log:G,prefix:g},fragmentShader:{log:K,prefix:m}})}i.deleteShader(b),i.deleteShader(M),C=new ca(i,v),y=ey(i,v)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(v,qx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=M,this}let dy=0;class py{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new my(t),e.set(t,n)),n}}class my{constructor(t){this.id=dy++,this.code=t,this.usedTimes=0}}function gy(s,t,e,n,i,r,o){const a=new ad,c=new py,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,w,A,F,z){const B=F.fog,V=z.geometry,G=y.isMeshStandardMaterial?F.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),X=K&&K.mapping===Ca?K.image.height:null,rt=p[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,dt=ot!==void 0?ot.length:0;let Pt=0;V.morphAttributes.position!==void 0&&(Pt=1),V.morphAttributes.normal!==void 0&&(Pt=2),V.morphAttributes.color!==void 0&&(Pt=3);let zt,oe,ce,it;if(rt){const xt=ri[rt];zt=xt.vertexShader,oe=xt.fragmentShader}else zt=y.vertexShader,oe=y.fragmentShader,c.update(y),ce=c.getVertexShaderID(y),it=c.getFragmentShaderID(y);const lt=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Ut=z.isInstancedMesh===!0,It=z.isBatchedMesh===!0,Gt=!!y.map,_e=!!y.matcap,N=!!K,ct=!!y.aoMap,st=!!y.lightMap,tt=!!y.bumpMap,nt=!!y.normalMap,vt=!!y.displacementMap,ut=!!y.emissiveMap,pt=!!y.metalnessMap,Yt=!!y.roughnessMap,Qt=y.anisotropy>0,L=y.clearcoat>0,E=y.dispersion>0,Y=y.iridescence>0,Z=y.sheen>0,ft=y.transmission>0,$=Qt&&!!y.anisotropyMap,bt=L&&!!y.clearcoatMap,yt=L&&!!y.clearcoatNormalMap,Dt=L&&!!y.clearcoatRoughnessMap,Nt=Y&&!!y.iridescenceMap,mt=Y&&!!y.iridescenceThicknessMap,Et=Z&&!!y.sheenColorMap,Wt=Z&&!!y.sheenRoughnessMap,Ft=!!y.specularMap,wt=!!y.specularColorMap,te=!!y.specularIntensityMap,H=ft&&!!y.transmissionMap,gt=ft&&!!y.thicknessMap,Mt=!!y.gradientMap,D=!!y.alphaMap,O=y.alphaTest>0,U=!!y.alphaHash,k=!!y.extensions;let W=Yi;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(W=s.toneMapping);const et={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:zt,fragmentShader:oe,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:it,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:It,batchingColor:It&&z._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&z.instanceColor!==null,instancingMorph:Ut&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:_n,alphaToCoverage:!!y.alphaToCoverage,map:Gt,matcap:_e,envMap:N,envMapMode:N&&K.mapping,envMapCubeUVHeight:X,aoMap:ct,lightMap:st,bumpMap:tt,normalMap:nt,displacementMap:f&&vt,emissiveMap:ut,normalMapObjectSpace:nt&&y.normalMapType===Gp,normalMapTangentSpace:nt&&y.normalMapType===nd,metalnessMap:pt,roughnessMap:Yt,anisotropy:Qt,anisotropyMap:$,clearcoat:L,clearcoatMap:bt,clearcoatNormalMap:yt,clearcoatRoughnessMap:Dt,dispersion:E,iridescence:Y,iridescenceMap:Nt,iridescenceThicknessMap:mt,sheen:Z,sheenColorMap:Et,sheenRoughnessMap:Wt,specularMap:Ft,specularColorMap:wt,specularIntensityMap:te,transmission:ft,transmissionMap:H,thicknessMap:gt,gradientMap:Mt,opaque:y.transparent===!1&&y.blending===ms&&y.alphaToCoverage===!1,alphaMap:D,alphaTest:O,alphaHash:U,combine:y.combine,mapUv:Gt&&v(y.map.channel),aoMapUv:ct&&v(y.aoMap.channel),lightMapUv:st&&v(y.lightMap.channel),bumpMapUv:tt&&v(y.bumpMap.channel),normalMapUv:nt&&v(y.normalMap.channel),displacementMapUv:vt&&v(y.displacementMap.channel),emissiveMapUv:ut&&v(y.emissiveMap.channel),metalnessMapUv:pt&&v(y.metalnessMap.channel),roughnessMapUv:Yt&&v(y.roughnessMap.channel),anisotropyMapUv:$&&v(y.anisotropyMap.channel),clearcoatMapUv:bt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:yt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&v(y.sheenRoughnessMap.channel),specularMapUv:Ft&&v(y.specularMap.channel),specularColorMapUv:wt&&v(y.specularColorMap.channel),specularIntensityMapUv:te&&v(y.specularIntensityMap.channel),transmissionMapUv:H&&v(y.transmissionMap.channel),thicknessMapUv:gt&&v(y.thicknessMap.channel),alphaMapUv:D&&v(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(nt||Qt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(Gt||D),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Pt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:W,decodeVideoTexture:Gt&&y.map.isVideoTexture===!0&&ge.getTransfer(y.map.colorSpace)===we,decodeVideoTextureEmissive:ut&&y.emissiveMap.isVideoTexture===!0&&ge.getTransfer(y.emissiveMap.colorSpace)===we,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===We,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:k&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&y.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function m(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const A in y.defines)w.push(A),w.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(T(w,y),x(w,y),w.push(s.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function T(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function x(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const w=p[y.type];let A;if(w){const F=ri[w];A=eo.clone(F.uniforms)}else A=y.uniforms;return A}function b(y,w){let A;for(let F=0,z=h.length;F<z;F++){const B=h[F];if(B.cacheKey===w){A=B,++A.usedTimes;break}}return A===void 0&&(A=new fy(s,w,y,r),h.push(A)),A}function M(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function S(y){c.remove(y)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:C}}function vy(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function _y(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function nf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function sf(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,p,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function c(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||_y),n.length>1&&n.sort(f||nf),i.length>1&&i.sort(f||nf)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function xy(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new sf,s.set(n,[o])):i>=r.length?(o=new sf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function yy(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Bt};break;case"SpotLight":e={position:new I,direction:new I,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function My(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Sy=0;function by(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function wy(s){const t=new yy,e=My(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,r=new Ht,o=new Ht;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,T=0,x=0,_=0,b=0,M=0,S=0;l.sort(by);for(let y=0,w=l.length;y<w;y++){const A=l[y],F=A.color,z=A.intensity,B=A.distance,V=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=F.r*z,u+=F.g*z,f+=F.b*z;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],z);S++}else if(A.isDirectionalLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const K=A.shadow,X=e.get(A);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=A.shadow.matrix,T++}n.directional[d]=G,d++}else if(A.isSpotLight){const G=t.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(F).multiplyScalar(z),G.distance=B,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[v]=G;const K=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,K.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[v]=K.matrix,A.castShadow){const X=e.get(A);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=V,_++}v++}else if(A.isRectAreaLight){const G=t.get(A);G.color.copy(F).multiplyScalar(z),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=G,g++}else if(A.isPointLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){const K=A.shadow,X=e.get(A);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,X.shadowCameraNear=K.camera.near,X.shadowCameraFar=K.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=A.shadow.matrix,x++}n.point[p]=G,p++}else if(A.isHemisphereLight){const G=t.get(A);G.skyColor.copy(A.color).multiplyScalar(z),G.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[m]=G,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==T||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=S,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=T,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=S,n.version=Sy++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,T=l.length;m<T;m++){const x=l[m];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function rf(s){const t=new wy(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ty(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new rf(s),t.set(i,[a])):r>=o.length?(a=new rf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ay=`uniform sampler2D shadow_pass;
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
}`;function Ry(s,t,e){let n=new gh;const i=new ht,r=new ht,o=new Me,a=new E0({depthPacking:Hp}),c=new A0,l={},h=e.maxTextureSize,u={[hi]:an,[an]:hi,[We]:We},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Ey,fragmentShader:Ay}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new ve;p.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new St(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let m=this.type;this.render=function(M,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const y=s.getRenderTarget(),w=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Pi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=m!==wi&&this.type===wi,B=m===wi&&this.type!==wi;for(let V=0,G=M.length;V<G;V++){const K=M[V],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const rt=X.getFrameExtents();if(i.multiply(rt),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/rt.x),i.x=r.x*rt.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/rt.y),i.y=r.y*rt.y,X.mapSize.y=r.y)),X.map===null||z===!0||B===!0){const dt=this.type!==wi?{minFilter:vn,magFilter:vn}:{};X.map!==null&&X.map.dispose(),X.map=new Xn(i.x,i.y,dt),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const ot=X.getViewportCount();for(let dt=0;dt<ot;dt++){const Pt=X.getViewport(dt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),F.viewport(o),X.updateMatrices(K,dt),n=X.getFrustum(),_(S,C,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===wi&&T(X,C),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(y,w,A)};function T(M,S){const C=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Xn(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(S,null,C,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(S,null,C,d,v,null)}function x(M,S,C,y){let w=null;const A=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)w=A;else if(w=C.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const F=w.uuid,z=S.uuid;let B=l[F];B===void 0&&(B={},l[F]=B);let V=B[z];V===void 0&&(V=w.clone(),B[z]=V,S.addEventListener("dispose",b)),w=V}if(w.visible=S.visible,w.wireframe=S.wireframe,y===wi?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:u[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const F=s.properties.get(w);F.light=C}return w}function _(M,S,C,y,w){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===wi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const z=t.update(M),B=M.material;if(Array.isArray(B)){const V=z.groups;for(let G=0,K=V.length;G<K;G++){const X=V[G],rt=B[X.materialIndex];if(rt&&rt.visible){const ot=x(M,rt,y,w);M.onBeforeShadow(s,M,S,C,z,ot,X),s.renderBufferDirect(C,null,z,ot,M,X),M.onAfterShadow(s,M,S,C,z,ot,X)}}}else if(B.visible){const V=x(M,B,y,w);M.onBeforeShadow(s,M,S,C,z,V,null),s.renderBufferDirect(C,null,z,V,M,null),M.onAfterShadow(s,M,S,C,z,V,null)}}const F=M.children;for(let z=0,B=F.length;z<B;z++)_(F[z],S,C,y,w)}function b(M){M.target.removeEventListener("dispose",b);for(const C in l){const y=l[C],w=M.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const Cy={[Jc]:$c,[Qc]:nl,[tl]:il,[er]:el,[$c]:Jc,[nl]:Qc,[il]:tl,[el]:er};function Py(s,t){function e(){let H=!1;const gt=new Me;let Mt=null;const D=new Me(0,0,0,0);return{setMask:function(O){Mt!==O&&!H&&(s.colorMask(O,O,O,O),Mt=O)},setLocked:function(O){H=O},setClear:function(O,U,k,W,et){et===!0&&(O*=W,U*=W,k*=W),gt.set(O,U,k,W),D.equals(gt)===!1&&(s.clearColor(O,U,k,W),D.copy(gt))},reset:function(){H=!1,Mt=null,D.set(-1,0,0,0)}}}function n(){let H=!1,gt=!1,Mt=null,D=null,O=null;return{setReversed:function(U){if(gt!==U){const k=t.get("EXT_clip_control");U?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),gt=U;const W=O;O=null,this.setClear(W)}},getReversed:function(){return gt},setTest:function(U){U?lt(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(U){Mt!==U&&!H&&(s.depthMask(U),Mt=U)},setFunc:function(U){if(gt&&(U=Cy[U]),D!==U){switch(U){case Jc:s.depthFunc(s.NEVER);break;case $c:s.depthFunc(s.ALWAYS);break;case Qc:s.depthFunc(s.LESS);break;case er:s.depthFunc(s.LEQUAL);break;case tl:s.depthFunc(s.EQUAL);break;case el:s.depthFunc(s.GEQUAL);break;case nl:s.depthFunc(s.GREATER);break;case il:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}D=U}},setLocked:function(U){H=U},setClear:function(U){O!==U&&(gt&&(U=1-U),s.clearDepth(U),O=U)},reset:function(){H=!1,Mt=null,D=null,O=null,gt=!1}}}function i(){let H=!1,gt=null,Mt=null,D=null,O=null,U=null,k=null,W=null,et=null;return{setTest:function(xt){H||(xt?lt(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(xt){gt!==xt&&!H&&(s.stencilMask(xt),gt=xt)},setFunc:function(xt,kt,ye){(Mt!==xt||D!==kt||O!==ye)&&(s.stencilFunc(xt,kt,ye),Mt=xt,D=kt,O=ye)},setOp:function(xt,kt,ye){(U!==xt||k!==kt||W!==ye)&&(s.stencilOp(xt,kt,ye),U=xt,k=kt,W=ye)},setLocked:function(xt){H=xt},setClear:function(xt){et!==xt&&(s.clearStencil(xt),et=xt)},reset:function(){H=!1,gt=null,Mt=null,D=null,O=null,U=null,k=null,W=null,et=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,T=null,x=null,_=null,b=null,M=null,S=new Bt(0,0,0),C=0,y=!1,w=null,A=null,F=null,z=null,B=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=K>=2);let rt=null,ot={};const dt=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),zt=new Me().fromArray(dt),oe=new Me().fromArray(Pt);function ce(H,gt,Mt,D){const O=new Uint8Array(4),U=s.createTexture();s.bindTexture(H,U),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let k=0;k<Mt;k++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,D,0,s.RGBA,s.UNSIGNED_BYTE,O):s.texImage2D(gt+k,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,O);return U}const it={};it[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),it[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),it[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(er),tt(!1),nt(Oh),lt(s.CULL_FACE),ct(Pi);function lt(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function At(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function Ut(H,gt){return u[H]!==gt?(s.bindFramebuffer(H,gt),u[H]=gt,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=gt),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function It(H,gt){let Mt=d,D=!1;if(H){Mt=f.get(gt),Mt===void 0&&(Mt=[],f.set(gt,Mt));const O=H.textures;if(Mt.length!==O.length||Mt[0]!==s.COLOR_ATTACHMENT0){for(let U=0,k=O.length;U<k;U++)Mt[U]=s.COLOR_ATTACHMENT0+U;Mt.length=O.length,D=!0}}else Mt[0]!==s.BACK&&(Mt[0]=s.BACK,D=!0);D&&s.drawBuffers(Mt)}function Gt(H){return p!==H?(s.useProgram(H),p=H,!0):!1}const _e={[fs]:s.FUNC_ADD,[xp]:s.FUNC_SUBTRACT,[yp]:s.FUNC_REVERSE_SUBTRACT};_e[Mp]=s.MIN,_e[Sp]=s.MAX;const N={[bp]:s.ZERO,[wp]:s.ONE,[Tp]:s.SRC_COLOR,[Kc]:s.SRC_ALPHA,[Ip]:s.SRC_ALPHA_SATURATE,[Cp]:s.DST_COLOR,[Ap]:s.DST_ALPHA,[Ep]:s.ONE_MINUS_SRC_COLOR,[Zc]:s.ONE_MINUS_SRC_ALPHA,[Pp]:s.ONE_MINUS_DST_COLOR,[Rp]:s.ONE_MINUS_DST_ALPHA,[Lp]:s.CONSTANT_COLOR,[Dp]:s.ONE_MINUS_CONSTANT_COLOR,[Np]:s.CONSTANT_ALPHA,[Up]:s.ONE_MINUS_CONSTANT_ALPHA};function ct(H,gt,Mt,D,O,U,k,W,et,xt){if(H===Pi){v===!0&&(At(s.BLEND),v=!1);return}if(v===!1&&(lt(s.BLEND),v=!0),H!==_p){if(H!==g||xt!==y){if((m!==fs||_!==fs)&&(s.blendEquation(s.FUNC_ADD),m=fs,_=fs),xt)switch(H){case ms:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gn:s.blendFunc(s.ONE,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ms:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}T=null,x=null,b=null,M=null,S.set(0,0,0),C=0,g=H,y=xt}return}O=O||gt,U=U||Mt,k=k||D,(gt!==m||O!==_)&&(s.blendEquationSeparate(_e[gt],_e[O]),m=gt,_=O),(Mt!==T||D!==x||U!==b||k!==M)&&(s.blendFuncSeparate(N[Mt],N[D],N[U],N[k]),T=Mt,x=D,b=U,M=k),(W.equals(S)===!1||et!==C)&&(s.blendColor(W.r,W.g,W.b,et),S.copy(W),C=et),g=H,y=!1}function st(H,gt){H.side===We?At(s.CULL_FACE):lt(s.CULL_FACE);let Mt=H.side===an;gt&&(Mt=!Mt),tt(Mt),H.blending===ms&&H.transparent===!1?ct(Pi):ct(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const D=H.stencilWrite;a.setTest(D),D&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ut(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function tt(H){w!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),w=H)}function nt(H){H!==gp?(lt(s.CULL_FACE),H!==A&&(H===Oh?s.cullFace(s.BACK):H===vp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),A=H}function vt(H){H!==F&&(G&&s.lineWidth(H),F=H)}function ut(H,gt,Mt){H?(lt(s.POLYGON_OFFSET_FILL),(z!==gt||B!==Mt)&&(s.polygonOffset(gt,Mt),z=gt,B=Mt)):At(s.POLYGON_OFFSET_FILL)}function pt(H){H?lt(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function Yt(H){H===void 0&&(H=s.TEXTURE0+V-1),rt!==H&&(s.activeTexture(H),rt=H)}function Qt(H,gt,Mt){Mt===void 0&&(rt===null?Mt=s.TEXTURE0+V-1:Mt=rt);let D=ot[Mt];D===void 0&&(D={type:void 0,texture:void 0},ot[Mt]=D),(D.type!==H||D.texture!==gt)&&(rt!==Mt&&(s.activeTexture(Mt),rt=Mt),s.bindTexture(H,gt||it[H]),D.type=H,D.texture=gt)}function L(){const H=ot[rt];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(H){zt.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),zt.copy(H))}function Wt(H){oe.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),oe.copy(H))}function Ft(H,gt){let Mt=l.get(gt);Mt===void 0&&(Mt=new WeakMap,l.set(gt,Mt));let D=Mt.get(H);D===void 0&&(D=s.getUniformBlockIndex(gt,H.name),Mt.set(H,D))}function wt(H,gt){const D=l.get(gt).get(H);c.get(gt)!==D&&(s.uniformBlockBinding(gt,D,H.__bindingPointIndex),c.set(gt,D))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},rt=null,ot={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,T=null,x=null,_=null,b=null,M=null,S=new Bt(0,0,0),C=0,y=!1,w=null,A=null,F=null,z=null,B=null,zt.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:At,bindFramebuffer:Ut,drawBuffers:It,useProgram:Gt,setBlending:ct,setMaterial:st,setFlipSided:tt,setCullFace:nt,setLineWidth:vt,setPolygonOffset:ut,setScissorTest:pt,activeTexture:Yt,bindTexture:Qt,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:Y,texImage2D:Nt,texImage3D:mt,updateUBOMapping:Ft,uniformBlockBinding:wt,texStorage2D:yt,texStorage3D:Dt,texSubImage2D:Z,texSubImage3D:ft,compressedTexSubImage2D:$,compressedTexSubImage3D:bt,scissor:Et,viewport:Wt,reset:te}}function Iy(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,E){return d?new OffscreenCanvas(L,E):Qr("canvas")}function v(L,E,Y){let Z=1;const ft=Qt(L);if((ft.width>Y||ft.height>Y)&&(Z=Y/Math.max(ft.width,ft.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const $=Math.floor(Z*ft.width),bt=Math.floor(Z*ft.height);u===void 0&&(u=p($,bt));const yt=E?p($,bt):u;return yt.width=$,yt.height=bt,yt.getContext("2d").drawImage(L,0,0,$,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+$+"x"+bt+")."),yt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(L,E,Y,Z,ft=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=E;if(E===s.RED&&(Y===s.FLOAT&&($=s.R32F),Y===s.HALF_FLOAT&&($=s.R16F),Y===s.UNSIGNED_BYTE&&($=s.R8)),E===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.R8UI),Y===s.UNSIGNED_SHORT&&($=s.R16UI),Y===s.UNSIGNED_INT&&($=s.R32UI),Y===s.BYTE&&($=s.R8I),Y===s.SHORT&&($=s.R16I),Y===s.INT&&($=s.R32I)),E===s.RG&&(Y===s.FLOAT&&($=s.RG32F),Y===s.HALF_FLOAT&&($=s.RG16F),Y===s.UNSIGNED_BYTE&&($=s.RG8)),E===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RG8UI),Y===s.UNSIGNED_SHORT&&($=s.RG16UI),Y===s.UNSIGNED_INT&&($=s.RG32UI),Y===s.BYTE&&($=s.RG8I),Y===s.SHORT&&($=s.RG16I),Y===s.INT&&($=s.RG32I)),E===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RGB8UI),Y===s.UNSIGNED_SHORT&&($=s.RGB16UI),Y===s.UNSIGNED_INT&&($=s.RGB32UI),Y===s.BYTE&&($=s.RGB8I),Y===s.SHORT&&($=s.RGB16I),Y===s.INT&&($=s.RGB32I)),E===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&($=s.RGBA16UI),Y===s.UNSIGNED_INT&&($=s.RGBA32UI),Y===s.BYTE&&($=s.RGBA8I),Y===s.SHORT&&($=s.RGBA16I),Y===s.INT&&($=s.RGBA32I)),E===s.RGB&&(Y===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),E===s.RGBA){const bt=ft?ma:ge.getTransfer(Z);Y===s.FLOAT&&($=s.RGBA32F),Y===s.HALF_FLOAT&&($=s.RGBA16F),Y===s.UNSIGNED_BYTE&&($=bt===we?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(L,E){let Y;return L?E===null||E===xs||E===Yr?Y=s.DEPTH24_STENCIL8:E===$n?Y=s.DEPTH32F_STENCIL8:E===jr&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xs||E===Yr?Y=s.DEPTH_COMPONENT24:E===$n?Y=s.DEPTH_COMPONENT32F:E===jr&&(Y=s.DEPTH_COMPONENT16),Y}function b(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==vn&&L.minFilter!==Ln?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function M(L){const E=L.target;E.removeEventListener("dispose",M),C(E),E.isVideoTexture&&h.delete(E)}function S(L){const E=L.target;E.removeEventListener("dispose",S),w(E)}function C(L){const E=n.get(L);if(E.__webglInit===void 0)return;const Y=L.source,Z=f.get(Y);if(Z){const ft=Z[E.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&y(L),Object.keys(Z).length===0&&f.delete(Y)}n.remove(L)}function y(L){const E=n.get(L);s.deleteTexture(E.__webglTexture);const Y=L.source,Z=f.get(Y);delete Z[E.__cacheKey],o.memory.textures--}function w(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let ft=0;ft<E.__webglFramebuffer[Z].length;ft++)s.deleteFramebuffer(E.__webglFramebuffer[Z][ft]);else s.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)s.deleteFramebuffer(E.__webglFramebuffer[Z]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Y=L.textures;for(let Z=0,ft=Y.length;Z<ft;Z++){const $=n.get(Y[Z]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(Y[Z])}n.remove(L)}let A=0;function F(){A=0}function z(){const L=A;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),A+=1,L}function B(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function V(L,E){const Y=n.get(L);if(L.isVideoTexture&&pt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(Y,L,E);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+E)}function G(L,E){const Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){it(Y,L,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+E)}function K(L,E){const Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){it(Y,L,E);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+E)}function X(L,E){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){lt(Y,L,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+E)}const rt={[_s]:s.REPEAT,[ji]:s.CLAMP_TO_EDGE,[pa]:s.MIRRORED_REPEAT},ot={[vn]:s.NEAREST,[jf]:s.NEAREST_MIPMAP_NEAREST,[Nr]:s.NEAREST_MIPMAP_LINEAR,[Ln]:s.LINEAR,[na]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},dt={[Wp]:s.NEVER,[Zp]:s.ALWAYS,[Xp]:s.LESS,[id]:s.LEQUAL,[qp]:s.EQUAL,[Kp]:s.GEQUAL,[jp]:s.GREATER,[Yp]:s.NOTEQUAL};function Pt(L,E){if(E.type===$n&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ln||E.magFilter===na||E.magFilter===Nr||E.magFilter===oi||E.minFilter===Ln||E.minFilter===na||E.minFilter===Nr||E.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,rt[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,rt[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,rt[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ot[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ot[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===vn||E.minFilter!==Nr&&E.minFilter!==oi||E.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function zt(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",M));const Z=E.source;let ft=f.get(Z);ft===void 0&&(ft={},f.set(Z,ft));const $=B(E);if($!==L.__cacheKey){ft[$]===void 0&&(ft[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ft[$].usedTimes++;const bt=ft[L.__cacheKey];bt!==void 0&&(ft[L.__cacheKey].usedTimes--,bt.usedTimes===0&&y(E)),L.__cacheKey=$,L.__webglTexture=ft[$].texture}return Y}function oe(L,E,Y){return Math.floor(Math.floor(L/Y)/E)}function ce(L,E,Y,Z){const $=L.updateRanges;if($.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,Y,Z,E.data);else{$.sort((mt,Et)=>mt.start-Et.start);let bt=0;for(let mt=1;mt<$.length;mt++){const Et=$[bt],Wt=$[mt],Ft=Et.start+Et.count,wt=oe(Wt.start,E.width,4),te=oe(Et.start,E.width,4);Wt.start<=Ft+1&&wt===te&&oe(Wt.start+Wt.count-1,E.width,4)===wt?Et.count=Math.max(Et.count,Wt.start+Wt.count-Et.start):(++bt,$[bt]=Wt)}$.length=bt+1;const yt=s.getParameter(s.UNPACK_ROW_LENGTH),Dt=s.getParameter(s.UNPACK_SKIP_PIXELS),Nt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let mt=0,Et=$.length;mt<Et;mt++){const Wt=$[mt],Ft=Math.floor(Wt.start/4),wt=Math.ceil(Wt.count/4),te=Ft%E.width,H=Math.floor(Ft/E.width),gt=wt,Mt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,te),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),e.texSubImage2D(s.TEXTURE_2D,0,te,H,gt,Mt,Y,Z,E.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,yt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Dt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Nt)}}function it(L,E,Y){let Z=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=s.TEXTURE_3D);const ft=zt(L,E),$=E.source;e.bindTexture(Z,L.__webglTexture,s.TEXTURE0+Y);const bt=n.get($);if($.version!==bt.__version||ft===!0){e.activeTexture(s.TEXTURE0+Y);const yt=ge.getPrimaries(ge.workingColorSpace),Dt=E.colorSpace===qi?null:ge.getPrimaries(E.colorSpace),Nt=E.colorSpace===qi||yt===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let mt=v(E.image,!1,i.maxTextureSize);mt=Yt(E,mt);const Et=r.convert(E.format,E.colorSpace),Wt=r.convert(E.type);let Ft=x(E.internalFormat,Et,Wt,E.colorSpace,E.isVideoTexture);Pt(Z,E);let wt;const te=E.mipmaps,H=E.isVideoTexture!==!0,gt=bt.__version===void 0||ft===!0,Mt=$.dataReady,D=b(E,mt);if(E.isDepthTexture)Ft=_(E.format===Zr,E.type),gt&&(H?e.texStorage2D(s.TEXTURE_2D,1,Ft,mt.width,mt.height):e.texImage2D(s.TEXTURE_2D,0,Ft,mt.width,mt.height,0,Et,Wt,null));else if(E.isDataTexture)if(te.length>0){H&&gt&&e.texStorage2D(s.TEXTURE_2D,D,Ft,te[0].width,te[0].height);for(let O=0,U=te.length;O<U;O++)wt=te[O],H?Mt&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,wt.width,wt.height,Et,Wt,wt.data):e.texImage2D(s.TEXTURE_2D,O,Ft,wt.width,wt.height,0,Et,Wt,wt.data);E.generateMipmaps=!1}else H?(gt&&e.texStorage2D(s.TEXTURE_2D,D,Ft,mt.width,mt.height),Mt&&ce(E,mt,Et,Wt)):e.texImage2D(s.TEXTURE_2D,0,Ft,mt.width,mt.height,0,Et,Wt,mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,D,Ft,te[0].width,te[0].height,mt.depth);for(let O=0,U=te.length;O<U;O++)if(wt=te[O],E.format!==Hn)if(Et!==null)if(H){if(Mt)if(E.layerUpdates.size>0){const k=Uu(wt.width,wt.height,E.format,E.type);for(const W of E.layerUpdates){const et=wt.data.subarray(W*k/wt.data.BYTES_PER_ELEMENT,(W+1)*k/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,W,wt.width,wt.height,1,Et,et)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,wt.width,wt.height,mt.depth,Et,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,O,Ft,wt.width,wt.height,mt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,wt.width,wt.height,mt.depth,Et,Wt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,O,Ft,wt.width,wt.height,mt.depth,0,Et,Wt,wt.data)}else{H&&gt&&e.texStorage2D(s.TEXTURE_2D,D,Ft,te[0].width,te[0].height);for(let O=0,U=te.length;O<U;O++)wt=te[O],E.format!==Hn?Et!==null?H?Mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,O,0,0,wt.width,wt.height,Et,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,O,Ft,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Mt&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,wt.width,wt.height,Et,Wt,wt.data):e.texImage2D(s.TEXTURE_2D,O,Ft,wt.width,wt.height,0,Et,Wt,wt.data)}else if(E.isDataArrayTexture)if(H){if(gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,D,Ft,mt.width,mt.height,mt.depth),Mt)if(E.layerUpdates.size>0){const O=Uu(mt.width,mt.height,E.format,E.type);for(const U of E.layerUpdates){const k=mt.data.subarray(U*O/mt.data.BYTES_PER_ELEMENT,(U+1)*O/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,U,mt.width,mt.height,1,Et,Wt,k)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Et,Wt,mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ft,mt.width,mt.height,mt.depth,0,Et,Wt,mt.data);else if(E.isData3DTexture)H?(gt&&e.texStorage3D(s.TEXTURE_3D,D,Ft,mt.width,mt.height,mt.depth),Mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Et,Wt,mt.data)):e.texImage3D(s.TEXTURE_3D,0,Ft,mt.width,mt.height,mt.depth,0,Et,Wt,mt.data);else if(E.isFramebufferTexture){if(gt)if(H)e.texStorage2D(s.TEXTURE_2D,D,Ft,mt.width,mt.height);else{let O=mt.width,U=mt.height;for(let k=0;k<D;k++)e.texImage2D(s.TEXTURE_2D,k,Ft,O,U,0,Et,Wt,null),O>>=1,U>>=1}}else if(te.length>0){if(H&&gt){const O=Qt(te[0]);e.texStorage2D(s.TEXTURE_2D,D,Ft,O.width,O.height)}for(let O=0,U=te.length;O<U;O++)wt=te[O],H?Mt&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,Et,Wt,wt):e.texImage2D(s.TEXTURE_2D,O,Ft,Et,Wt,wt);E.generateMipmaps=!1}else if(H){if(gt){const O=Qt(mt);e.texStorage2D(s.TEXTURE_2D,D,Ft,O.width,O.height)}Mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Wt,mt)}else e.texImage2D(s.TEXTURE_2D,0,Ft,Et,Wt,mt);g(E)&&m(Z),bt.__version=$.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function lt(L,E,Y){if(E.image.length!==6)return;const Z=zt(L,E),ft=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Y);const $=n.get(ft);if(ft.version!==$.__version||Z===!0){e.activeTexture(s.TEXTURE0+Y);const bt=ge.getPrimaries(ge.workingColorSpace),yt=E.colorSpace===qi?null:ge.getPrimaries(E.colorSpace),Dt=E.colorSpace===qi||bt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const Nt=E.isCompressedTexture||E.image[0].isCompressedTexture,mt=E.image[0]&&E.image[0].isDataTexture,Et=[];for(let U=0;U<6;U++)!Nt&&!mt?Et[U]=v(E.image[U],!0,i.maxCubemapSize):Et[U]=mt?E.image[U].image:E.image[U],Et[U]=Yt(E,Et[U]);const Wt=Et[0],Ft=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),te=x(E.internalFormat,Ft,wt,E.colorSpace),H=E.isVideoTexture!==!0,gt=$.__version===void 0||Z===!0,Mt=ft.dataReady;let D=b(E,Wt);Pt(s.TEXTURE_CUBE_MAP,E);let O;if(Nt){H&&gt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,D,te,Wt.width,Wt.height);for(let U=0;U<6;U++){O=Et[U].mipmaps;for(let k=0;k<O.length;k++){const W=O[k];E.format!==Hn?Ft!==null?H?Mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k,0,0,W.width,W.height,Ft,W.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k,te,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k,0,0,W.width,W.height,Ft,wt,W.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k,te,W.width,W.height,0,Ft,wt,W.data)}}}else{if(O=E.mipmaps,H&&gt){O.length>0&&D++;const U=Qt(Et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,D,te,U.width,U.height)}for(let U=0;U<6;U++)if(mt){H?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Et[U].width,Et[U].height,Ft,wt,Et[U].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,te,Et[U].width,Et[U].height,0,Ft,wt,Et[U].data);for(let k=0;k<O.length;k++){const et=O[k].image[U].image;H?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k+1,0,0,et.width,et.height,Ft,wt,et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k+1,te,et.width,et.height,0,Ft,wt,et.data)}}else{H?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Ft,wt,Et[U]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,te,Ft,wt,Et[U]);for(let k=0;k<O.length;k++){const W=O[k];H?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k+1,0,0,Ft,wt,W.image[U]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k+1,te,Ft,wt,W.image[U])}}}g(E)&&m(s.TEXTURE_CUBE_MAP),$.__version=ft.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function At(L,E,Y,Z,ft,$){const bt=r.convert(Y.format,Y.colorSpace),yt=r.convert(Y.type),Dt=x(Y.internalFormat,bt,yt,Y.colorSpace),Nt=n.get(E),mt=n.get(Y);if(mt.__renderTarget=E,!Nt.__hasExternalTextures){const Et=Math.max(1,E.width>>$),Wt=Math.max(1,E.height>>$);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,$,Dt,Et,Wt,E.depth,0,bt,yt,null):e.texImage2D(ft,$,Dt,Et,Wt,0,bt,yt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),ut(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,ft,mt.__webglTexture,0,vt(E)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,ft,mt.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(L,E,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){const Z=E.depthTexture,ft=Z&&Z.isDepthTexture?Z.type:null,$=_(E.stencilBuffer,ft),bt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=vt(E);ut(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,$,E.width,E.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,$,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,$,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,L)}else{const Z=E.textures;for(let ft=0;ft<Z.length;ft++){const $=Z[ft],bt=r.convert($.format,$.colorSpace),yt=r.convert($.type),Dt=x($.internalFormat,bt,yt,$.colorSpace),Nt=vt(E);Y&&ut(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,Dt,E.width,E.height):ut(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt,Dt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Dt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);const ft=Z.__webglTexture,$=vt(E);if(E.depthTexture.format===Kr)ut(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0);else if(E.depthTexture.format===Zr)ut(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Gt(L){const E=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const ft=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",ft)};Z.addEventListener("dispose",ft),E.__depthDisposeCallback=ft}E.__boundDepthTexture=Z}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const Z=L.texture.mipmaps;Z&&Z.length>0?It(E.__webglFramebuffer[0],L):It(E.__webglFramebuffer,L)}else if(Y){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=s.createRenderbuffer(),Ut(E.__webglDepthbuffer[Z],L,!1);else{const ft=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,$)}}else{const Z=L.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ut(E.__webglDepthbuffer,L,!1);else{const ft=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,$)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(L,E,Y){const Z=n.get(L);E!==void 0&&At(Z.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Gt(L)}function N(L){const E=L.texture,Y=n.get(L),Z=n.get(E);L.addEventListener("dispose",S);const ft=L.textures,$=L.isWebGLCubeRenderTarget===!0,bt=ft.length>1;if(bt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=E.version,o.memory.textures++),$){Y.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[yt]=[];for(let Dt=0;Dt<E.mipmaps.length;Dt++)Y.__webglFramebuffer[yt][Dt]=s.createFramebuffer()}else Y.__webglFramebuffer[yt]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let yt=0;yt<E.mipmaps.length;yt++)Y.__webglFramebuffer[yt]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(bt)for(let yt=0,Dt=ft.length;yt<Dt;yt++){const Nt=n.get(ft[yt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&ut(L)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let yt=0;yt<ft.length;yt++){const Dt=ft[yt];Y.__webglColorRenderbuffer[yt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[yt]);const Nt=r.convert(Dt.format,Dt.colorSpace),mt=r.convert(Dt.type),Et=x(Dt.internalFormat,Nt,mt,Dt.colorSpace,L.isXRRenderTarget===!0),Wt=vt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,Et,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Y.__webglColorRenderbuffer[yt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Ut(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,E);for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)At(Y.__webglFramebuffer[yt][Dt],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Dt);else At(Y.__webglFramebuffer[yt],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(E)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let yt=0,Dt=ft.length;yt<Dt;yt++){const Nt=ft[yt],mt=n.get(Nt);let Et=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Et=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Et,mt.__webglTexture),Pt(Et,Nt),At(Y.__webglFramebuffer,L,Nt,s.COLOR_ATTACHMENT0+yt,Et,0),g(Nt)&&m(Et)}e.unbindTexture()}else{let yt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,Z.__webglTexture),Pt(yt,E),E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)At(Y.__webglFramebuffer[Dt],L,E,s.COLOR_ATTACHMENT0,yt,Dt);else At(Y.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,yt,0);g(E)&&m(yt),e.unbindTexture()}L.depthBuffer&&Gt(L)}function ct(L){const E=L.textures;for(let Y=0,Z=E.length;Y<Z;Y++){const ft=E[Y];if(g(ft)){const $=T(L),bt=n.get(ft).__webglTexture;e.bindTexture($,bt),m($),e.unbindTexture()}}}const st=[],tt=[];function nt(L){if(L.samples>0){if(ut(L)===!1){const E=L.textures,Y=L.width,Z=L.height;let ft=s.COLOR_BUFFER_BIT;const $=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(L),yt=E.length>1;if(yt)for(let Nt=0;Nt<E.length;Nt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const Dt=L.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Nt=0;Nt<E.length;Nt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),yt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Nt]);const mt=n.get(E[Nt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,mt,0)}s.blitFramebuffer(0,0,Y,Z,0,0,Y,Z,ft,s.NEAREST),c===!0&&(st.length=0,tt.length=0,st.push(s.COLOR_ATTACHMENT0+Nt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(st.push($),tt.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,tt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),yt)for(let Nt=0;Nt<E.length;Nt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Nt]);const mt=n.get(E[Nt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function vt(L){return Math.min(i.maxSamples,L.samples)}function ut(L){const E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pt(L){const E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Yt(L,E){const Y=L.colorSpace,Z=L.format,ft=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==_n&&Y!==qi&&(ge.getTransfer(Y)===we?(Z!==Hn||ft!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=X,this.rebindTextures=_e,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ut}function Ly(s,t){function e(n,i=qi){let r;const o=ge.getTransfer(i);if(n===ui)return s.UNSIGNED_BYTE;if(n===ih)return s.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yf)return s.BYTE;if(n===Kf)return s.SHORT;if(n===jr)return s.UNSIGNED_SHORT;if(n===nh)return s.INT;if(n===xs)return s.UNSIGNED_INT;if(n===$n)return s.FLOAT;if(n===li)return s.HALF_FLOAT;if(n===$f)return s.ALPHA;if(n===Qf)return s.RGB;if(n===Hn)return s.RGBA;if(n===Kr)return s.DEPTH_COMPONENT;if(n===Zr)return s.DEPTH_STENCIL;if(n===rh)return s.RED;if(n===oh)return s.RED_INTEGER;if(n===td)return s.RG;if(n===ah)return s.RG_INTEGER;if(n===ch)return s.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===oa)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===cl||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===pl||n===ml||n===gl||n===vl||n===_l||n===xl||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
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

}`;class Uy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new yd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $e({vertexShader:Dy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fy extends dr{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new Uy,m={},T=e.getContextAttributes();let x=null,_=null;const b=[],M=[],S=new ht;let C=null;const y=new un;y.viewport=new Me;const w=new un;w.viewport=new Me;const A=[y,w],F=new j0;let z=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let lt=b[it];return lt===void 0&&(lt=new ac,b[it]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(it){let lt=b[it];return lt===void 0&&(lt=new ac,b[it]=lt),lt.getGripSpace()},this.getHand=function(it){let lt=b[it];return lt===void 0&&(lt=new ac,b[it]=lt),lt.getHandSpace()};function V(it){const lt=M.indexOf(it.inputSource);if(lt===-1)return;const At=b[lt];At!==void 0&&(At.update(it.inputSource,it.frame,l||o),At.dispatchEvent({type:it.type,data:it.inputSource}))}function G(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",K);for(let it=0;it<b.length;it++){const lt=M[it];lt!==null&&(M[it]=null,b[it].disconnect(lt))}z=null,B=null,g.reset();for(const it in m)delete m[it];t.setRenderTarget(x),d=null,f=null,u=null,i=null,_=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(it){if(i=it,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",G),i.addEventListener("inputsourceschange",K),T.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ut=null,It=null;T.depth&&(It=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=T.stencil?Zr:Kr,Ut=T.stencil?Yr:xs);const Gt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Gt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Xn(f.textureWidth,f.textureHeight,{format:Hn,type:ui,depthTexture:new xd(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const At={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,At),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(it){for(let lt=0;lt<it.removed.length;lt++){const At=it.removed[lt],Ut=M.indexOf(At);Ut>=0&&(M[Ut]=null,b[Ut].disconnect(At))}for(let lt=0;lt<it.added.length;lt++){const At=it.added[lt];let Ut=M.indexOf(At);if(Ut===-1){for(let Gt=0;Gt<b.length;Gt++)if(Gt>=M.length){M.push(At),Ut=Gt;break}else if(M[Gt]===null){M[Gt]=At,Ut=Gt;break}if(Ut===-1)break}const It=b[Ut];It&&It.connect(At)}}const X=new I,rt=new I;function ot(it,lt,At){X.setFromMatrixPosition(lt.matrixWorld),rt.setFromMatrixPosition(At.matrixWorld);const Ut=X.distanceTo(rt),It=lt.projectionMatrix.elements,Gt=At.projectionMatrix.elements,_e=It[14]/(It[10]-1),N=It[14]/(It[10]+1),ct=(It[9]+1)/It[5],st=(It[9]-1)/It[5],tt=(It[8]-1)/It[0],nt=(Gt[8]+1)/Gt[0],vt=_e*tt,ut=_e*nt,pt=Ut/(-tt+nt),Yt=pt*-tt;if(lt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Yt),it.translateZ(pt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),It[10]===-1)it.projectionMatrix.copy(lt.projectionMatrix),it.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Qt=_e+pt,L=N+pt,E=vt-Yt,Y=ut+(Ut-Yt),Z=ct*N/L*Qt,ft=st*N/L*Qt;it.projectionMatrix.makePerspective(E,Y,Z,ft,Qt,L),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function dt(it,lt){lt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(lt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(i===null)return;let lt=it.near,At=it.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),F.near=w.near=y.near=lt,F.far=w.far=y.far=At,(z!==F.near||B!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,B=F.far),F.layers.mask=it.layers.mask|6,y.layers.mask=F.layers.mask&3,w.layers.mask=F.layers.mask&5;const Ut=it.parent,It=F.cameras;dt(F,Ut);for(let Gt=0;Gt<It.length;Gt++)dt(It[Gt],Ut);It.length===2?ot(F,y,w):F.projectionMatrix.copy(y.projectionMatrix),Pt(it,F,Ut)};function Pt(it,lt,At){At===null?it.matrix.copy(lt.matrixWorld):(it.matrix.copy(At.matrixWorld),it.matrix.invert(),it.matrix.multiply(lt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(lt.projectionMatrix),it.projectionMatrixInverse.copy(lt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=sr*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(it){c=it,f!==null&&(f.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(it){return m[it]};let zt=null;function oe(it,lt){if(h=lt.getViewerPose(l||o),p=lt,h!==null){const At=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ut=!1;At.length!==F.cameras.length&&(F.cameras.length=0,Ut=!0);for(let N=0;N<At.length;N++){const ct=At[N];let st=null;if(d!==null)st=d.getViewport(ct);else{const nt=u.getViewSubImage(f,ct);st=nt.viewport,N===0&&(t.setRenderTargetTextures(_,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(_))}let tt=A[N];tt===void 0&&(tt=new un,tt.layers.enable(N),tt.viewport=new Me,A[N]=tt),tt.matrix.fromArray(ct.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ct.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(st.x,st.y,st.width,st.height),N===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ut===!0&&F.cameras.push(tt)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const N=u.getDepthInformation(At[0]);N&&N.isValid&&N.texture&&g.init(N,i.renderState)}if(It&&It.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let N=0;N<At.length;N++){const ct=At[N].camera;if(ct){let st=m[ct];st||(st=new yd,m[ct]=st);const tt=u.getCameraImage(ct);st.sourceTexture=tt}}}}for(let At=0;At<b.length;At++){const Ut=M[At],It=b[At];Ut!==null&&It!==void 0&&It.update(Ut,lt,l||o)}zt&&zt(it,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}const ce=new Nd;ce.setAnimationLoop(oe),this.setAnimationLoop=function(it){zt=it},this.dispose=function(){}}}const ns=new Nn,Oy=new Ht;function By(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ud(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,T,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,T,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const T=t.get(m),x=T.envMap,_=T.envMapRotation;x&&(g.envMap.value=x,ns.copy(_),ns.x*=-1,ns.y*=-1,ns.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(ns)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,T,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,T){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const T=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zy(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,x){const _=x.program;n.uniformBlockBinding(T,_)}function l(T,x){let _=i[T.id];_===void 0&&(p(T),_=h(T),i[T.id]=_,T.addEventListener("dispose",g));const b=x.program;n.updateUBOMapping(T,b);const M=t.render.frame;r[T.id]!==M&&(f(T),r[T.id]=M)}function h(T){const x=u();T.__bindingPointIndex=x;const _=s.createBuffer(),b=T.__size,M=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){const x=i[T.id],_=T.uniforms,b=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let M=0,S=_.length;M<S;M++){const C=Array.isArray(_[M])?_[M]:[_[M]];for(let y=0,w=C.length;y<w;y++){const A=C[y];if(d(A,M,y,b)===!0){const F=A.__offset,z=Array.isArray(A.value)?A.value:[A.value];let B=0;for(let V=0;V<z.length;V++){const G=z[V],K=v(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,F+B,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(T,x,_,b){const M=T.value,S=x+"_"+_;if(b[S]===void 0)return typeof M=="number"||typeof M=="boolean"?b[S]=M:b[S]=M.clone(),!0;{const C=b[S];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return b[S]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function p(T){const x=T.uniforms;let _=0;const b=16;for(let S=0,C=x.length;S<C;S++){const y=Array.isArray(x[S])?x[S]:[x[S]];for(let w=0,A=y.length;w<A;w++){const F=y[w],z=Array.isArray(F.value)?F.value:[F.value];for(let B=0,V=z.length;B<V;B++){const G=z[B],K=v(G),X=_%b,rt=X%K.boundary,ot=X+rt;_+=rt,ot!==0&&b-ot<K.storage&&(_+=b-ot),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=K.storage}}}const M=_%b;return M>0&&(_+=b-M),T.__size=_,T.__cache={},this}function v(T){const x={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(x.boundary=4,x.storage=4):T.isVector2?(x.boundary=8,x.storage=8):T.isVector3||T.isColor?(x.boundary=16,x.storage=12):T.isVector4?(x.boundary=16,x.storage=16):T.isMatrix3?(x.boundary=48,x.storage=48):T.isMatrix4?(x.boundary=64,x.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),x}function g(T){const x=T.target;x.removeEventListener("dispose",g);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function m(){for(const T in i)s.deleteBuffer(i[T]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class ky{constructor(t={}){const{canvas:e=dm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const T=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let b=!1;this._outputColorSpace=Ie;let M=0,S=0,C=null,y=-1,w=null;const A=new Me,F=new Me;let z=null;const B=new Bt(0);let V=0,G=e.width,K=e.height,X=1,rt=null,ot=null;const dt=new Me(0,0,G,K),Pt=new Me(0,0,G,K);let zt=!1;const oe=new gh;let ce=!1,it=!1;const lt=new Ht,At=new I,Ut=new Me,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function _e(){return C===null?X:1}let N=n;function ct(R,q){return e.getContext(R,q)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${th}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",O,!1),N===null){const q="webgl2";if(N=ct(q,R),N===null)throw ct(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let st,tt,nt,vt,ut,pt,Yt,Qt,L,E,Y,Z,ft,$,bt,yt,Dt,Nt,mt,Et,Wt,Ft,wt,te;function H(){st=new Z_(N),st.init(),Ft=new Ly(N,st),tt=new G_(N,st,t,Ft),nt=new Py(N,st),tt.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),vt=new Q_(N),ut=new vy,pt=new Iy(N,st,nt,ut,tt,Ft,vt),Yt=new X_(_),Qt=new K_(_),L=new rg(N),wt=new V_(N,L),E=new J_(N,L,vt,wt),Y=new ex(N,E,L,vt),mt=new tx(N,tt,pt),yt=new W_(ut),Z=new gy(_,Yt,Qt,st,tt,wt,yt),ft=new By(_,ut),$=new xy,bt=new Ty(st),Nt=new k_(_,Yt,Qt,nt,Y,d,c),Dt=new Ry(_,Y,tt),te=new zy(N,vt,tt,nt),Et=new H_(N,st,vt),Wt=new $_(N,st,vt),vt.programs=Z.programs,_.capabilities=tt,_.extensions=st,_.properties=ut,_.renderLists=$,_.shadowMap=Dt,_.state=nt,_.info=vt}H();const gt=new Fy(_,N);this.xr=gt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=st.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=st.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(G,K,!1))},this.getSize=function(R){return R.set(G,K)},this.setSize=function(R,q,J=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,K=q,e.width=Math.floor(R*X),e.height=Math.floor(q*X),J===!0&&(e.style.width=R+"px",e.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(G*X,K*X).floor()},this.setDrawingBufferSize=function(R,q,J){G=R,K=q,X=J,e.width=Math.floor(R*J),e.height=Math.floor(q*J),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(dt)},this.setViewport=function(R,q,J,Q){R.isVector4?dt.set(R.x,R.y,R.z,R.w):dt.set(R,q,J,Q),nt.viewport(A.copy(dt).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(Pt)},this.setScissor=function(R,q,J,Q){R.isVector4?Pt.set(R.x,R.y,R.z,R.w):Pt.set(R,q,J,Q),nt.scissor(F.copy(Pt).multiplyScalar(X).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(R){nt.setScissorTest(zt=R)},this.setOpaqueSort=function(R){rt=R},this.setTransparentSort=function(R){ot=R},this.getClearColor=function(R){return R.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,J=!0){let Q=0;if(R){let j=!1;if(C!==null){const _t=C.texture.format;j=_t===ch||_t===ah||_t===oh}if(j){const _t=C.texture.type,Ct=_t===ui||_t===xs||_t===jr||_t===Yr||_t===ih||_t===sh,Ot=Nt.getClearColor(),Lt=Nt.getClearAlpha(),Kt=Ot.r,ee=Ot.g,Vt=Ot.b;Ct?(p[0]=Kt,p[1]=ee,p[2]=Vt,p[3]=Lt,N.clearBufferuiv(N.COLOR,0,p)):(v[0]=Kt,v[1]=ee,v[2]=Vt,v[3]=Lt,N.clearBufferiv(N.COLOR,0,v))}else Q|=N.COLOR_BUFFER_BIT}q&&(Q|=N.DEPTH_BUFFER_BIT),J&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",O,!1),Nt.dispose(),$.dispose(),bt.dispose(),ut.dispose(),Yt.dispose(),Qt.dispose(),Y.dispose(),wt.dispose(),te.dispose(),Z.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",ye),gt.removeEventListener("sessionend",ue),fe.stop()};function Mt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=vt.autoReset,q=Dt.enabled,J=Dt.autoUpdate,Q=Dt.needsUpdate,j=Dt.type;H(),vt.autoReset=R,Dt.enabled=q,Dt.autoUpdate=J,Dt.needsUpdate=Q,Dt.type=j}function O(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function U(R){const q=R.target;q.removeEventListener("dispose",U),k(q)}function k(R){W(R),ut.remove(R)}function W(R){const q=ut.get(R).programs;q!==void 0&&(q.forEach(function(J){Z.releaseProgram(J)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,J,Q,j,_t){q===null&&(q=It);const Ct=j.isMesh&&j.matrixWorld.determinant()<0,Ot=Un(R,q,J,Q,j);nt.setMaterial(Q,Ct);let Lt=J.index,Kt=1;if(Q.wireframe===!0){if(Lt=E.getWireframeAttribute(J),Lt===void 0)return;Kt=2}const ee=J.drawRange,Vt=J.attributes.position;let me=ee.start*Kt,Ce=(ee.start+ee.count)*Kt;_t!==null&&(me=Math.max(me,_t.start*Kt),Ce=Math.min(Ce,(_t.start+_t.count)*Kt)),Lt!==null?(me=Math.max(me,0),Ce=Math.min(Ce,Lt.count)):Vt!=null&&(me=Math.max(me,0),Ce=Math.min(Ce,Vt.count));const ze=Ce-me;if(ze<0||ze===1/0)return;wt.setup(j,Q,Ot,J,Lt);let Ne,Pe=Et;if(Lt!==null&&(Ne=L.get(Lt),Pe=Wt,Pe.setIndex(Ne)),j.isMesh)Q.wireframe===!0?(nt.setLineWidth(Q.wireframeLinewidth*_e()),Pe.setMode(N.LINES)):Pe.setMode(N.TRIANGLES);else if(j.isLine){let qt=Q.linewidth;qt===void 0&&(qt=1),nt.setLineWidth(qt*_e()),j.isLineSegments?Pe.setMode(N.LINES):j.isLineLoop?Pe.setMode(N.LINE_LOOP):Pe.setMode(N.LINE_STRIP)}else j.isPoints?Pe.setMode(N.POINTS):j.isSprite&&Pe.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)to("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Pe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const qt=j._multiDrawStarts,Ue=j._multiDrawCounts,xe=j._multiDrawCount,En=Lt?L.get(Lt).bytesPerElement:1,Ss=ut.get(Q).currentProgram.getUniforms();for(let An=0;An<xe;An++)Ss.setValue(N,"_gl_DrawID",An),Pe.render(qt[An]/En,Ue[An])}else if(j.isInstancedMesh)Pe.renderInstances(me,ze,j.count);else if(J.isInstancedBufferGeometry){const qt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ue=Math.min(J.instanceCount,qt);Pe.renderInstances(me,ze,Ue)}else Pe.render(me,ze)};function et(R,q,J){R.transparent===!0&&R.side===We&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,Tn(R,q,J),R.side=hi,R.needsUpdate=!0,Tn(R,q,J),R.side=We):Tn(R,q,J)}this.compile=function(R,q,J=null){J===null&&(J=R),m=bt.get(J),m.init(q),x.push(m),J.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),R!==J&&R.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();const Q=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const _t=j.material;if(_t)if(Array.isArray(_t))for(let Ct=0;Ct<_t.length;Ct++){const Ot=_t[Ct];et(Ot,J,j),Q.add(Ot)}else et(_t,J,j),Q.add(_t)}),m=x.pop(),Q},this.compileAsync=function(R,q,J=null){const Q=this.compile(R,q,J);return new Promise(j=>{function _t(){if(Q.forEach(function(Ct){ut.get(Ct).currentProgram.isReady()&&Q.delete(Ct)}),Q.size===0){j(R);return}setTimeout(_t,10)}st.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let xt=null;function kt(R){xt&&xt(R)}function ye(){fe.stop()}function ue(){fe.start()}const fe=new Nd;fe.setAnimationLoop(kt),typeof self<"u"&&fe.setContext(self),this.setAnimationLoop=function(R){xt=R,gt.setAnimationLoop(R),R===null?fe.stop():fe.start()},gt.addEventListener("sessionstart",ye),gt.addEventListener("sessionend",ue),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(q),q=gt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,q,C),m=bt.get(R,x.length),m.init(q),x.push(m),lt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),oe.setFromProjectionMatrix(lt,ai,q.reversedDepth),it=this.localClippingEnabled,ce=yt.init(this.clippingPlanes,it),g=$.get(R,T.length),g.init(),T.push(g),gt.enabled===!0&&gt.isPresenting===!0){const _t=_.xr.getDepthSensingMesh();_t!==null&&be(_t,q,-1/0,_.sortObjects)}be(R,q,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(rt,ot),Gt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Gt&&Nt.addToRenderList(g,R),this.info.render.frame++,ce===!0&&yt.beginShadows();const J=m.state.shadowsArray;Dt.render(J,R,q),ce===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=g.opaque,j=g.transmissive;if(m.setupLights(),q.isArrayCamera){const _t=q.cameras;if(j.length>0)for(let Ct=0,Ot=_t.length;Ct<Ot;Ct++){const Lt=_t[Ct];fn(Q,j,R,Lt)}Gt&&Nt.render(R);for(let Ct=0,Ot=_t.length;Ct<Ot;Ct++){const Lt=_t[Ct];De(g,R,Lt,Lt.viewport)}}else j.length>0&&fn(Q,j,R,q),Gt&&Nt.render(R),De(g,R,q);C!==null&&S===0&&(pt.updateMultisampleRenderTarget(C),pt.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(_,R,q),wt.resetDefaultState(),y=-1,w=null,x.pop(),x.length>0?(m=x[x.length-1],ce===!0&&yt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function be(R,q,J,Q){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||oe.intersectsSprite(R)){Q&&Ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(lt);const Ct=Y.update(R),Ot=R.material;Ot.visible&&g.push(R,Ct,Ot,J,Ut.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||oe.intersectsObject(R))){const Ct=Y.update(R),Ot=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ut.copy(R.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ut.copy(Ct.boundingSphere.center)),Ut.applyMatrix4(R.matrixWorld).applyMatrix4(lt)),Array.isArray(Ot)){const Lt=Ct.groups;for(let Kt=0,ee=Lt.length;Kt<ee;Kt++){const Vt=Lt[Kt],me=Ot[Vt.materialIndex];me&&me.visible&&g.push(R,Ct,me,J,Ut.z,Vt)}}else Ot.visible&&g.push(R,Ct,Ot,J,Ut.z,null)}}const _t=R.children;for(let Ct=0,Ot=_t.length;Ct<Ot;Ct++)be(_t[Ct],q,J,Q)}function De(R,q,J,Q){const j=R.opaque,_t=R.transmissive,Ct=R.transparent;m.setupLightsView(J),ce===!0&&yt.setGlobalState(_.clippingPlanes,J),Q&&nt.viewport(A.copy(Q)),j.length>0&&dn(j,q,J),_t.length>0&&dn(_t,q,J),Ct.length>0&&dn(Ct,q,J),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function fn(R,q,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new Xn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?li:ui,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const _t=m.state.transmissionRenderTarget[Q.id],Ct=Q.viewport||A;_t.setSize(Ct.z*_.transmissionResolutionScale,Ct.w*_.transmissionResolutionScale);const Ot=_.getRenderTarget(),Lt=_.getActiveCubeFace(),Kt=_.getActiveMipmapLevel();_.setRenderTarget(_t),_.getClearColor(B),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Gt&&Nt.render(J);const ee=_.toneMapping;_.toneMapping=Yi;const Vt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),ce===!0&&yt.setGlobalState(_.clippingPlanes,Q),dn(R,J,Q),pt.updateMultisampleRenderTarget(_t),pt.updateRenderTargetMipmap(_t),st.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Ce=0,ze=q.length;Ce<ze;Ce++){const Ne=q[Ce],Pe=Ne.object,qt=Ne.geometry,Ue=Ne.material,xe=Ne.group;if(Ue.side===We&&Pe.layers.test(Q.layers)){const En=Ue.side;Ue.side=an,Ue.needsUpdate=!0,en(Pe,J,Q,qt,Ue,xe),Ue.side=En,Ue.needsUpdate=!0,me=!0}}me===!0&&(pt.updateMultisampleRenderTarget(_t),pt.updateRenderTargetMipmap(_t))}_.setRenderTarget(Ot,Lt,Kt),_.setClearColor(B,V),Vt!==void 0&&(Q.viewport=Vt),_.toneMapping=ee}function dn(R,q,J){const Q=q.isScene===!0?q.overrideMaterial:null;for(let j=0,_t=R.length;j<_t;j++){const Ct=R[j],Ot=Ct.object,Lt=Ct.geometry,Kt=Ct.group;let ee=Ct.material;ee.allowOverride===!0&&Q!==null&&(ee=Q),Ot.layers.test(J.layers)&&en(Ot,q,J,Lt,ee,Kt)}}function en(R,q,J,Q,j,_t){R.onBeforeRender(_,q,J,Q,j,_t),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(_,q,J,Q,R,_t),j.transparent===!0&&j.side===We&&j.forceSinglePass===!1?(j.side=an,j.needsUpdate=!0,_.renderBufferDirect(J,q,Q,j,R,_t),j.side=hi,j.needsUpdate=!0,_.renderBufferDirect(J,q,Q,j,R,_t),j.side=We):_.renderBufferDirect(J,q,Q,j,R,_t),R.onAfterRender(_,q,J,Q,j,_t)}function Tn(R,q,J){q.isScene!==!0&&(q=It);const Q=ut.get(R),j=m.state.lights,_t=m.state.shadowsArray,Ct=j.state.version,Ot=Z.getParameters(R,j.state,_t,q,J),Lt=Z.getProgramCacheKey(Ot);let Kt=Q.programs;Q.environment=R.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(R.isMeshStandardMaterial?Qt:Yt).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,Kt===void 0&&(R.addEventListener("dispose",U),Kt=new Map,Q.programs=Kt);let ee=Kt.get(Lt);if(ee!==void 0){if(Q.currentProgram===ee&&Q.lightsStateVersion===Ct)return sn(R,Ot),ee}else Ot.uniforms=Z.getUniforms(R),R.onBeforeCompile(Ot,_),ee=Z.acquireProgram(Ot,Lt),Kt.set(Lt,ee),Q.uniforms=Ot.uniforms;const Vt=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=yt.uniform),sn(R,Ot),Q.needsLights=ni(R),Q.lightsStateVersion=Ct,Q.needsLights&&(Vt.ambientLightColor.value=j.state.ambient,Vt.lightProbe.value=j.state.probe,Vt.directionalLights.value=j.state.directional,Vt.directionalLightShadows.value=j.state.directionalShadow,Vt.spotLights.value=j.state.spot,Vt.spotLightShadows.value=j.state.spotShadow,Vt.rectAreaLights.value=j.state.rectArea,Vt.ltc_1.value=j.state.rectAreaLTC1,Vt.ltc_2.value=j.state.rectAreaLTC2,Vt.pointLights.value=j.state.point,Vt.pointLightShadows.value=j.state.pointShadow,Vt.hemisphereLights.value=j.state.hemi,Vt.directionalShadowMap.value=j.state.directionalShadowMap,Vt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Vt.spotShadowMap.value=j.state.spotShadowMap,Vt.spotLightMatrix.value=j.state.spotLightMatrix,Vt.spotLightMap.value=j.state.spotLightMap,Vt.pointShadowMap.value=j.state.pointShadowMap,Vt.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.currentProgram=ee,Q.uniformsList=null,ee}function nn(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=ca.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function sn(R,q){const J=ut.get(R);J.outputColorSpace=q.outputColorSpace,J.batching=q.batching,J.batchingColor=q.batchingColor,J.instancing=q.instancing,J.instancingColor=q.instancingColor,J.instancingMorph=q.instancingMorph,J.skinning=q.skinning,J.morphTargets=q.morphTargets,J.morphNormals=q.morphNormals,J.morphColors=q.morphColors,J.morphTargetsCount=q.morphTargetsCount,J.numClippingPlanes=q.numClippingPlanes,J.numIntersection=q.numClipIntersection,J.vertexAlphas=q.vertexAlphas,J.vertexTangents=q.vertexTangents,J.toneMapping=q.toneMapping}function Un(R,q,J,Q,j){q.isScene!==!0&&(q=It),pt.resetTextureUnits();const _t=q.fog,Ct=Q.isMeshStandardMaterial?q.environment:null,Ot=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:_n,Lt=(Q.isMeshStandardMaterial?Qt:Yt).get(Q.envMap||Ct),Kt=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ee=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Vt=!!J.morphAttributes.position,me=!!J.morphAttributes.normal,Ce=!!J.morphAttributes.color;let ze=Yi;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ze=_.toneMapping);const Ne=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Pe=Ne!==void 0?Ne.length:0,qt=ut.get(Q),Ue=m.state.lights;if(ce===!0&&(it===!0||R!==w)){const pn=R===w&&Q.id===y;yt.setState(Q,R,pn)}let xe=!1;Q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ue.state.version||qt.outputColorSpace!==Ot||j.isBatchedMesh&&qt.batching===!1||!j.isBatchedMesh&&qt.batching===!0||j.isBatchedMesh&&qt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&qt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&qt.instancing===!1||!j.isInstancedMesh&&qt.instancing===!0||j.isSkinnedMesh&&qt.skinning===!1||!j.isSkinnedMesh&&qt.skinning===!0||j.isInstancedMesh&&qt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&qt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&qt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&qt.instancingMorph===!1&&j.morphTexture!==null||qt.envMap!==Lt||Q.fog===!0&&qt.fog!==_t||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==yt.numPlanes||qt.numIntersection!==yt.numIntersection)||qt.vertexAlphas!==Kt||qt.vertexTangents!==ee||qt.morphTargets!==Vt||qt.morphNormals!==me||qt.morphColors!==Ce||qt.toneMapping!==ze||qt.morphTargetsCount!==Pe)&&(xe=!0):(xe=!0,qt.__version=Q.version);let En=qt.currentProgram;xe===!0&&(En=Tn(Q,q,j));let Ss=!1,An=!1,xr=!1;const Fe=En.getUniforms(),Fn=qt.uniforms;if(nt.useProgram(En.program)&&(Ss=!0,An=!0,xr=!0),Q.id!==y&&(y=Q.id,An=!0),Ss||w!==R){nt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Fe.setValue(N,"projectionMatrix",R.projectionMatrix),Fe.setValue(N,"viewMatrix",R.matrixWorldInverse);const yn=Fe.map.cameraPosition;yn!==void 0&&yn.setValue(N,At.setFromMatrixPosition(R.matrixWorld)),tt.logarithmicDepthBuffer&&Fe.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Fe.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,An=!0,xr=!0)}if(j.isSkinnedMesh){Fe.setOptional(N,j,"bindMatrix"),Fe.setOptional(N,j,"bindMatrixInverse");const pn=j.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Fe.setValue(N,"boneTexture",pn.boneTexture,pt))}j.isBatchedMesh&&(Fe.setOptional(N,j,"batchingTexture"),Fe.setValue(N,"batchingTexture",j._matricesTexture,pt),Fe.setOptional(N,j,"batchingIdTexture"),Fe.setValue(N,"batchingIdTexture",j._indirectTexture,pt),Fe.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&Fe.setValue(N,"batchingColorTexture",j._colorsTexture,pt));const On=J.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&mt.update(j,J,En),(An||qt.receiveShadow!==j.receiveShadow)&&(qt.receiveShadow=j.receiveShadow,Fe.setValue(N,"receiveShadow",j.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Fn.envMap.value=Lt,Fn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(Fn.envMapIntensity.value=q.environmentIntensity),An&&(Fe.setValue(N,"toneMappingExposure",_.toneMappingExposure),qt.needsLights&&xn(Fn,xr),_t&&Q.fog===!0&&ft.refreshFogUniforms(Fn,_t),ft.refreshMaterialUniforms(Fn,Q,X,K,m.state.transmissionRenderTarget[R.id]),ca.upload(N,nn(qt),Fn,pt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ca.upload(N,nn(qt),Fn,pt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Fe.setValue(N,"center",j.center),Fe.setValue(N,"modelViewMatrix",j.modelViewMatrix),Fe.setValue(N,"normalMatrix",j.normalMatrix),Fe.setValue(N,"modelMatrix",j.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const pn=Q.uniformsGroups;for(let yn=0,za=pn.length;yn<za;yn++){const Zi=pn[yn];te.update(Zi,En),te.bind(Zi,En)}}return En}function xn(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function ni(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,q,J){const Q=ut.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ut.get(R.texture).__webglTexture=q,ut.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){const J=ut.get(R);J.__webglFramebuffer=q,J.__useDefaultFramebuffer=q===void 0};const Ki=N.createFramebuffer();this.setRenderTarget=function(R,q=0,J=0){C=R,M=q,S=J;let Q=!0,j=null,_t=!1,Ct=!1;if(R){const Lt=ut.get(R);if(Lt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(Lt.__webglFramebuffer===void 0)pt.setupRenderTarget(R);else if(Lt.__hasExternalTextures)pt.rebindTextures(R,ut.get(R.texture).__webglTexture,ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Vt=R.depthTexture;if(Lt.__boundDepthTexture!==Vt){if(Vt!==null&&ut.has(Vt)&&(R.width!==Vt.image.width||R.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(R)}}const Kt=R.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ct=!0);const ee=ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ee[q])?j=ee[q][J]:j=ee[q],_t=!0):R.samples>0&&pt.useMultisampledRTT(R)===!1?j=ut.get(R).__webglMultisampledFramebuffer:Array.isArray(ee)?j=ee[J]:j=ee,A.copy(R.viewport),F.copy(R.scissor),z=R.scissorTest}else A.copy(dt).multiplyScalar(X).floor(),F.copy(Pt).multiplyScalar(X).floor(),z=zt;if(J!==0&&(j=Ki),nt.bindFramebuffer(N.FRAMEBUFFER,j)&&Q&&nt.drawBuffers(R,j),nt.viewport(A),nt.scissor(F),nt.setScissorTest(z),_t){const Lt=ut.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Lt.__webglTexture,J)}else if(Ct){const Lt=q;for(let Kt=0;Kt<R.textures.length;Kt++){const ee=ut.get(R.textures[Kt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Kt,ee.__webglTexture,J,Lt)}}else if(R!==null&&J!==0){const Lt=ut.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Lt.__webglTexture,J)}y=-1},this.readRenderTargetPixels=function(R,q,J,Q,j,_t,Ct,Ot=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt){nt.bindFramebuffer(N.FRAMEBUFFER,Lt);try{const Kt=R.textures[Ot],ee=Kt.format,Vt=Kt.type;if(!tt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-Q&&J>=0&&J<=R.height-j&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot),N.readPixels(q,J,Q,j,Ft.convert(ee),Ft.convert(Vt),_t))}finally{const Kt=C!==null?ut.get(C).__webglFramebuffer:null;nt.bindFramebuffer(N.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(R,q,J,Q,j,_t,Ct,Ot=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt)if(q>=0&&q<=R.width-Q&&J>=0&&J<=R.height-j){nt.bindFramebuffer(N.FRAMEBUFFER,Lt);const Kt=R.textures[Ot],ee=Kt.format,Vt=Kt.type;if(!tt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const me=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,me),N.bufferData(N.PIXEL_PACK_BUFFER,_t.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot),N.readPixels(q,J,Q,j,Ft.convert(ee),Ft.convert(Vt),0);const Ce=C!==null?ut.get(C).__webglFramebuffer:null;nt.bindFramebuffer(N.FRAMEBUFFER,Ce);const ze=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await pm(N,ze,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,me),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_t),N.deleteBuffer(me),N.deleteSync(ze),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,J=0){const Q=Math.pow(2,-J),j=Math.floor(R.image.width*Q),_t=Math.floor(R.image.height*Q),Ct=q!==null?q.x:0,Ot=q!==null?q.y:0;pt.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Ct,Ot,j,_t),nt.unbindTexture()};const Ba=N.createFramebuffer(),mp=N.createFramebuffer();this.copyTextureToTexture=function(R,q,J=null,Q=null,j=0,_t=null){_t===null&&(j!==0?(to("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=j,j=0):_t=0);let Ct,Ot,Lt,Kt,ee,Vt,me,Ce,ze;const Ne=R.isCompressedTexture?R.mipmaps[_t]:R.image;if(J!==null)Ct=J.max.x-J.min.x,Ot=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,Kt=J.min.x,ee=J.min.y,Vt=J.isBox3?J.min.z:0;else{const On=Math.pow(2,-j);Ct=Math.floor(Ne.width*On),Ot=Math.floor(Ne.height*On),R.isDataArrayTexture?Lt=Ne.depth:R.isData3DTexture?Lt=Math.floor(Ne.depth*On):Lt=1,Kt=0,ee=0,Vt=0}Q!==null?(me=Q.x,Ce=Q.y,ze=Q.z):(me=0,Ce=0,ze=0);const Pe=Ft.convert(q.format),qt=Ft.convert(q.type);let Ue;q.isData3DTexture?(pt.setTexture3D(q,0),Ue=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(pt.setTexture2DArray(q,0),Ue=N.TEXTURE_2D_ARRAY):(pt.setTexture2D(q,0),Ue=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);const xe=N.getParameter(N.UNPACK_ROW_LENGTH),En=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ss=N.getParameter(N.UNPACK_SKIP_PIXELS),An=N.getParameter(N.UNPACK_SKIP_ROWS),xr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ne.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ne.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Kt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ee),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Vt);const Fe=R.isDataArrayTexture||R.isData3DTexture,Fn=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){const On=ut.get(R),pn=ut.get(q),yn=ut.get(On.__renderTarget),za=ut.get(pn.__renderTarget);nt.bindFramebuffer(N.READ_FRAMEBUFFER,yn.__webglFramebuffer),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,za.__webglFramebuffer);for(let Zi=0;Zi<Lt;Zi++)Fe&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.get(R).__webglTexture,j,Vt+Zi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.get(q).__webglTexture,_t,ze+Zi)),N.blitFramebuffer(Kt,ee,Ct,Ot,me,Ce,Ct,Ot,N.DEPTH_BUFFER_BIT,N.NEAREST);nt.bindFramebuffer(N.READ_FRAMEBUFFER,null),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||ut.has(R)){const On=ut.get(R),pn=ut.get(q);nt.bindFramebuffer(N.READ_FRAMEBUFFER,Ba),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,mp);for(let yn=0;yn<Lt;yn++)Fe?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,On.__webglTexture,j,Vt+yn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,On.__webglTexture,j),Fn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pn.__webglTexture,_t,ze+yn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pn.__webglTexture,_t),j!==0?N.blitFramebuffer(Kt,ee,Ct,Ot,me,Ce,Ct,Ot,N.COLOR_BUFFER_BIT,N.NEAREST):Fn?N.copyTexSubImage3D(Ue,_t,me,Ce,ze+yn,Kt,ee,Ct,Ot):N.copyTexSubImage2D(Ue,_t,me,Ce,Kt,ee,Ct,Ot);nt.bindFramebuffer(N.READ_FRAMEBUFFER,null),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Fn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Ue,_t,me,Ce,ze,Ct,Ot,Lt,Pe,qt,Ne.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(Ue,_t,me,Ce,ze,Ct,Ot,Lt,Pe,Ne.data):N.texSubImage3D(Ue,_t,me,Ce,ze,Ct,Ot,Lt,Pe,qt,Ne):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,_t,me,Ce,Ct,Ot,Pe,qt,Ne.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,_t,me,Ce,Ne.width,Ne.height,Pe,Ne.data):N.texSubImage2D(N.TEXTURE_2D,_t,me,Ce,Ct,Ot,Pe,qt,Ne);N.pixelStorei(N.UNPACK_ROW_LENGTH,xe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,En),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ss),N.pixelStorei(N.UNPACK_SKIP_ROWS,An),N.pixelStorei(N.UNPACK_SKIP_IMAGES,xr),_t===0&&q.generateMipmaps&&N.generateMipmap(Ue),nt.unbindTexture()},this.initRenderTarget=function(R){ut.get(R).__webglFramebuffer===void 0&&pt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?pt.setTextureCube(R,0):R.isData3DTexture?pt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?pt.setTexture2DArray(R,0):pt.setTexture2D(R,0),nt.unbindTexture()},this.resetState=function(){M=0,S=0,C=null,nt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}const Vy={"crimson-cathedral":{id:"crimson-cathedral",name:"Crimson Cathedral",owner:"eve",width:15,points:[[-70,0,0],[10,0,0],[80,2,0],[130,18,.5],[160,55,1.5],[158,105,2.5],[128,140,3],[132,185,3.5],[170,220,4.5],[168,268,6],[125,292,8],[70,280,10],[30,250,12],[-20,245,12],[-75,265,11],[-125,255,9],[-150,215,6],[-130,170,3.5],[-150,120,2],[-185,80,1],[-175,30,.5],[-135,4,0]],startU:.035,sections:[{from:.88,to:.115,type:"town"},{from:.115,to:.35,type:"graveyard"},{from:.35,to:.46,type:"moor"},{from:.46,to:.63,type:"ramparts"},{from:.63,to:.88,type:"forest"}],cathedral:{x:20,z:-62,rot:0},gates:[.635],jump:{u:.715,len:14,h:1.9},itemRows:[.1,.33,.56,.8],boostPads:[.15,.26,.43,.56,.78,.93],moonDir:[.92,.26,-.28],music:{bpm:132,key:"dm"}}};class Hy{constructor(t,e=2400){this.def=t,this.N=e,this.W=t.width,this.wall=t.width/2+5.5;const n=t.points.map(([a,c,l])=>new I(a,l,c));this.curve=new Sh(n,!0,"centripetal");const i=this.curve.getSpacedPoints(e);i.pop(),this.length=this.curve.getLength(),this.ds=this.length/e;const r=this.f={x:new Float32Array(e),y:new Float32Array(e),z:new Float32Array(e),tx:new Float32Array(e),tz:new Float32Array(e),ty:new Float32Array(e),k:new Float32Array(e),bank:new Float32Array(e)};for(let a=0;a<e;a++)r.x[a]=i[a].x,r.y[a]=i[a].y,r.z[a]=i[a].z;for(let a=0;a<e;a++){const c=(a-1+e)%e,l=(a+1)%e;let h=r.x[l]-r.x[c],u=r.z[l]-r.z[c];const f=Math.hypot(h,u);h/=f,u/=f,r.tx[a]=h,r.tz[a]=u,r.ty[a]=(r.y[l]-r.y[c])/(2*this.ds)}const o=new Float32Array(e);for(let a=0;a<e;a++){const c=(a-6+e)%e,l=(a+6)%e,h=r.tx[c]*r.tz[l]-r.tz[c]*r.tx[l],u=r.tx[c]*r.tx[l]+r.tz[c]*r.tz[l];o[a]=Math.atan2(h,u)/(12*this.ds)}for(let a=0;a<e;a++){let c=0;for(let l=-20;l<=20;l++)c+=o[(a+l+e)%e];r.k[a]=c/41}for(let a=0;a<e;a++)r.bank[a]=Math.max(-.12,Math.min(.12,-r.k[a]*2.2))}wrap(t){return(t%this.N+this.N)%this.N}rightX(t){return-this.f.tz[t]}rightZ(t){return this.f.tx[t]}project(t,e,n=-1,i={}){const r=this.f,o=this.N;let a=-1,c=1e18;if(n<0){for(let p=0;p<o;p+=3){const v=(r.x[p]-t)**2+(r.z[p]-e)**2;v<c&&(c=v,a=p)}n=a,c=1e18}for(let p=-30;p<=30;p++){const v=this.wrap(n+p),g=(r.x[v]-t)**2+(r.z[v]-e)**2;g<c&&(c=g,a=v)}const l=a,h=t-r.x[l],u=e-r.z[l],f=h*r.tx[l]+u*r.tz[l],d=h*-r.tz[l]+u*r.tx[l];return i.i=l,i.fr=f/this.ds,i.s=(l+i.fr)*this.ds,i.d=d,i}height(t,e,n){const i=this.f,r=this.wrap(t+(e>=0?1:-1)),o=Math.abs(e),a=i.y[t]+(i.y[r]-i.y[t])*o,c=i.bank[t],l=Math.max(-this.W/2-1,Math.min(this.W/2+1,n));return a+c*l+(this.jump?this.jump(t,n):0)}pos(t,e=0,n=new I){const i=t/this.ds,r=this.wrap(Math.floor(i)),o=i-Math.floor(i),a=this.wrap(r+1),c=this.f,l=c.x[r]+(c.x[a]-c.x[r])*o,h=c.z[r]+(c.z[a]-c.z[r])*o;return n.set(l+this.rightX(r)*e,this.height(r,o,e),h+this.rightZ(r)*e),n}heading(t){return Math.atan2(this.f.tx[t],this.f.tz[t])}idxAt(t){return this.wrap(Math.floor(t/this.ds))}}function uo(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Dn(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]}function qn(s,{srgb:t=!0,repeat:e=!0,aniso:n=8}={}){const i=new di(s);return t&&(i.colorSpace=Ie),e&&(i.wrapS=i.wrapT=_s),i.anisotropy=n,i.generateMipmaps=!0,i.minFilter=oi,i}function Gy(s,t=3){const e=s.width,n=s.height,i=s.getContext("2d").getImageData(0,0,e,n).data,[r,o]=Dn(e,n),a=o.createImageData(e,n),c=a.data,l=(h,u)=>i[((u+n)%n*e+(h+e)%e)*4]/255;for(let h=0;h<n;h++)for(let u=0;u<e;u++){const f=(l(u-1,h)-l(u+1,h))*t,d=(l(u,h-1)-l(u,h+1))*t,p=Math.hypot(f,d,1),v=(h*e+u)*4;c[v]=(f/p*.5+.5)*255,c[v+1]=(d/p*.5+.5)*255,c[v+2]=(1/p*.5+.5)*255,c[v+3]=255}return o.putImageData(a,0,0),r}function Wy(s=512){const t=uo(7),[e,n]=Dn(s),[i,r]=Dn(s),[o,a]=Dn(s);n.fillStyle="#1c181f",n.fillRect(0,0,s,s),r.fillStyle="#000",r.fillRect(0,0,s,s),a.fillStyle="rgb(235,235,235)",a.fillRect(0,0,s,s);const c=10,l=s/c,h=[];for(let p=0;p<c;p++){let v=p%2*l*.5-l;for(;v<s+l;){const g=l*(.75+t()*.55);h.push({x:v,y:p*l,w:g,h:l,tone:62+t()*40,pur:t()*10,wet:t(),rot:(t()-.5)*.12}),v+=g}}const u=(p,v,g,m,T)=>{p.beginPath(),p.roundRect(v.x+T+g,v.y+T+m,v.w-T*2,v.h-T*2,(v.h-T*2)*.42)};for(const p of h)for(const v of[-s,0,s])for(const g of[-s,0,s]){const T=n.createLinearGradient(p.x+v,p.y+g,p.x+v+p.w,p.y+g+p.h),x=p.tone;T.addColorStop(0,"rgb("+(x+p.pur+14)+","+(x+8)+","+(x+p.pur+20)+")"),T.addColorStop(1,"rgb("+(x+p.pur-14)+","+(x-18)+","+(x+p.pur-6)+")"),n.fillStyle=T,u(n,p,v,g,2.5),n.fill(),a.fillStyle="rgb("+Math.round(150+p.wet*75)+","+Math.round(150+p.wet*75)+","+Math.round(150+p.wet*75)+")",u(a,p,v,g,2.5+1),a.fill()}r.filter="blur("+Math.round(l*.14)+"px)",r.fillStyle="#fff";for(const p of h)for(const v of[-s,0,s])for(const g of[-s,0,s])u(r,p,v,g,l*.12),r.fill();r.filter="none";const f=n.getImageData(0,0,s,s),d=f.data;for(let p=0;p<d.length;p+=4){const v=(t()-.5)*16;d[p]+=v,d[p+1]+=v,d[p+2]+=v}return n.putImageData(f,0,0),{map:qn(e),normalMap:qn(Gy(i,2.6),{srgb:!1}),roughnessMap:qn(o,{srgb:!1})}}function Xy(s=256){const t=uo(11),[e,n]=Dn(s);n.fillStyle="#5a5a5a",n.fillRect(0,0,s,s);const i=6,r=s/i;for(let a=0;a<i;a++){let c=a%2*r-r;for(;c<s+r;){const l=r*(1.4+t()*.8),h=150+t()*60;n.fillStyle="rgb("+h+","+h+","+h+")";for(const u of[-s,0,s])n.fillRect(c+2+u,a*r+2,l-4,r-4);c+=l}}const o=n.getImageData(0,0,s,s);for(let a=0;a<o.data.length;a+=4){const c=(t()-.5)*30;o.data[a]+=c,o.data[a+1]+=c,o.data[a+2]+=c}return n.putImageData(o,0,0),qn(e,{srgb:!1})}function qy(s=256){const t=uo(5),[e,n]=Dn(s);n.fillStyle="#404040",n.fillRect(0,0,s,s);const i=8,r=s/i,o=s/8;for(let a=0;a<i;a++)for(let c=-1;c<9;c++){const l=c*o+a%2*o/2,h=140+t()*70,u=n.createLinearGradient(0,a*r,0,a*r+r);u.addColorStop(0,"rgb("+h+","+h+","+h+")"),u.addColorStop(1,"rgb("+h*.55+","+h*.55+","+h*.55+")"),n.fillStyle=u,n.beginPath(),n.moveTo(l+2,a*r),n.lineTo(l+o-2,a*r),n.lineTo(l+o-2,a*r+r*.7),n.quadraticCurveTo(l+o/2,a*r+r*1.1,l+2,a*r+r*.7),n.fill()}return qn(e,{srgb:!1})}function of(s=256,t=[30,34,26]){const e=uo(3),[n,i]=Dn(s),r=i.createImageData(s,s),o=r.data;for(let a=0;a<s;a++)for(let c=0;c<s;c++){const l=Math.sin(c*.11)*Math.sin(a*.13)*6+(e()-.5)*26,h=(a*s+c)*4;o[h]=t[0]+l,o[h+1]=t[1]+l,o[h+2]=t[2]+l*.8,o[h+3]=255}i.putImageData(r,0,0);for(let a=0;a<260;a++)i.fillStyle="rgba("+(e()<.5?"60,70,40":"20,16,22")+","+(.25+e()*.3)+")",i.beginPath(),i.arc(e()*s,e()*s,1+e()*5,0,7),i.fill();return qn(n)}function jy(){const[s,t]=Dn(64,256);for(let e=0;e<4;e++)t.fillStyle=e%2?"#e8dccd":"#a3122b",t.fillRect(0,e*64,64,64);return t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(0,0,6,256),t.fillRect(58,0,6,256),qn(s)}function zd(s="#ffb070",t=128){const[e,n]=Dn(t),i=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);return i.addColorStop(0,s),i.addColorStop(.25,s+"aa"),i.addColorStop(1,s+"00"),n.fillStyle=i,n.fillRect(0,0,t,t),qn(e,{repeat:!1})}function Ma(s=64){const[t,e]=Dn(s),n=e.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,s,s),qn(t,{repeat:!1,srgb:!1})}function Yy(s=512){const t=uo(9),[e,n]=Dn(s),i=s/2,r=n.createRadialGradient(i*.8,i*.75,i*.1,i,i,i);r.addColorStop(0,"#ffd2c8"),r.addColorStop(.45,"#ff6a64"),r.addColorStop(.85,"#c01a2c"),r.addColorStop(1,"#7a0a1c"),n.fillStyle=r,n.beginPath(),n.arc(i,i,i-2,0,7),n.fill(),n.save(),n.beginPath(),n.arc(i,i,i-2,0,7),n.clip();for(let o=0;o<46;o++){const a=t()*s,c=t()*s,l=6+t()*42,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,"rgba(90,0,20,0.35)"),h.addColorStop(.8,"rgba(120,10,30,0.18)"),h.addColorStop(1,"rgba(255,190,180,0.12)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,7),n.fill()}for(let o=0;o<7;o++)n.fillStyle="rgba(110,8,30,0.18)",n.beginPath(),n.ellipse(s*(.3+t()*.4),s*(.3+t()*.4),40+t()*70,30+t()*50,t()*3,0,7),n.fill();return n.restore(),qn(e,{repeat:!1})}function Ky(s=512){const[t,e]=Dn(s),n=s/2;e.fillStyle="#000",e.fillRect(0,0,s,s);const i=["#ff2448","#b24dff","#ff9a3c","#5a3cff","#ff4fa0","#ffd27a"];for(let r=0;r<3;r++){const o=[8,16,16][r],a=[n*.18,n*.42,n*.7][r],c=[n*.42,n*.7,n*.96][r];for(let l=0;l<o;l++){const h=l/o*Math.PI*2,u=(l+1)/o*Math.PI*2;e.fillStyle=i[(l+r*2)%i.length],e.beginPath(),e.arc(n,n,c-6,h+.03,u-.03),e.arc(n,n,a+6,u-.03,h+.03,!0),e.closePath(),e.fill()}}e.fillStyle="#ffd27a",e.beginPath(),e.arc(n,n,n*.14,0,7),e.fill(),e.strokeStyle="#0a0608",e.lineWidth=10;for(const r of[.18,.42,.7,.97])e.beginPath(),e.arc(n,n,n*r,0,7),e.stroke();return qn(t,{repeat:!1})}function af(s=64,t=160,e="#ff8a3c"){const[n,i]=Dn(s,t);return i.fillStyle="#000",i.fillRect(0,0,s,t),i.fillStyle=e,i.beginPath(),i.moveTo(6,t-4),i.lineTo(6,t*.35),i.quadraticCurveTo(6,6,s/2,4),i.quadraticCurveTo(s-6,6,s-6,t*.35),i.lineTo(s-6,t-4),i.fill(),i.strokeStyle="#000",i.lineWidth=4,i.beginPath(),i.moveTo(s/2,10),i.lineTo(s/2,t),i.moveTo(6,t*.6),i.lineTo(s-6,t*.6),i.stroke(),qn(n,{repeat:!1})}function fo(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ve;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=cf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const p=cf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function cf(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Se(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function lf(s,t){if(t===kp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Nl||t===ed){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Nl)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}let Js=null;const Sa={stone:null,tile:null};function Zy(s,t){Sa.stone=s,Sa.tile=t,Js&&(Js.userData.u.tStone.value=s,Js.userData.u.tTile.value=t)}function kd({side:s=hi,envMapIntensity:t=1.25}={}){const e=new le({vertexColors:!0,roughness:1,metalness:0,side:s,envMapIntensity:t}),n={tStone:{value:Sa.stone},tTile:{value:Sa.tile}};return e.userData.u=n,e.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 pbr; varying vec4 vPbr; varying vec3 vWP; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPbr = pbr;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vec4 wpX = modelMatrix * vec4(transformed, 1.0); vWP = wpX.xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vPbr; varying vec3 vWP; varying vec3 vWN; uniform sampler2D tStone; uniform sampler2D tTile;
float triS(sampler2D t, vec3 p, vec3 n, float sc){ vec3 w = pow(abs(n), vec3(4.0)); w /= max(w.x+w.y+w.z, 1e-4); return texture2D(t, p.zy*sc).r*w.x + texture2D(t, p.xz*sc).r*w.y + texture2D(t, p.xy*sc).r*w.z; }`).replace("#include <color_fragment>",`#include <color_fragment>
float emV = vPbr.z; vec3 emCol = diffuseColor.rgb; if (emV > 0.0) diffuseColor.rgb *= 0.08;
float dV = 1.0; if (vPbr.w > 0.5 && vPbr.w < 1.5) dV = triS(tStone, vWP, vWN, 0.32); else if (vPbr.w > 1.5) dV = triS(tTile, vWP, vWN, 0.5);
diffuseColor.rgb *= mix(1.0, dV * 1.35, step(0.5, vPbr.w));`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vPbr.x * mix(1.0, 0.75 + dV * 0.4, step(0.5, vPbr.w));").replace("#include <metalnessmap_fragment>","float metalnessFactor = vPbr.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += emCol * emV;`)},e}function Ph(){return Js||(Js=kd()),Js}let Tc=null;function Jy(){return Tc||(Tc=kd({side:We})),Tc}const Ir=new Bt;function Ti(s,t){const e=s.material;let n=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(const u of Object.keys(n.attributes))u!=="position"&&u!=="normal"&&n.deleteAttribute(u);if(n.applyMatrix4(t),t.determinant()<0){const u=n.attributes.position.array,f=n.attributes.normal.array;for(let d=0;d<u.length;d+=9)for(let p=0;p<3;p++){const v=u[d+3+p];u[d+3+p]=u[d+6+p],u[d+6+p]=v;const g=f[d+3+p];f[d+3+p]=f[d+6+p],f[d+6+p]=g}}const i=n.attributes.position.count,r=new Float32Array(i*3),o=new Float32Array(i*4);let a=0,c=e.roughness??.6,l=e.metalness??0;e.emissive&&e.emissiveIntensity>0&&e.emissive.r+e.emissive.g+e.emissive.b>.01?(Ir.copy(e.emissive),a=e.emissiveIntensity):Ir.copy(e.color||new Bt(1,1,1)),e.clearcoat&&(c*=.7);const h=e.userData?.detail??0;for(let u=0;u<i;u++)r[u*3]=Ir.r,r[u*3+1]=Ir.g,r[u*3+2]=Ir.b,o[u*4]=c,o[u*4+1]=l,o[u*4+2]=a,o[u*4+3]=h;return n.setAttribute("color",new Se(r,3)),n.setAttribute("pbr",new Se(o,4)),n}const $y=s=>s.isMesh&&!s.isSkinnedMesh&&!s.isInstancedMesh&&!s.material.map&&!s.material.transparent&&!s.material.bumpMap&&s.material.side!==We&&!s.userData.noBake;function Na(s,t=()=>!1){s.updateMatrixWorld(!0);const e=new Map,n=[],i=r=>{let o=r.parent;for(;o&&o!==s&&!t(o);)o=o.parent;return o||s};s.traverse(r=>{if(!$y(r))return;const o=i(r),a=new Ht().copy(o.matrixWorld).invert(),c=new Ht().multiplyMatrices(a,r.matrixWorld);e.has(o)||e.set(o,[]),e.get(o).push(Ti(r,c)),n.push(r)});for(const r of n)r.parent.remove(r);for(const[r,o]of e){const a=fo(o,!1);if(!a)continue;const c=new St(a,Ph());c.castShadow=!0,c.receiveShadow=!0,c.name="baked",r.add(c)}return s}class Vd extends gr{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new iM(e)}),this.register(function(e){return new sM(e)}),this.register(function(e){return new dM(e)}),this.register(function(e){return new pM(e)}),this.register(function(e){return new mM(e)}),this.register(function(e){return new oM(e)}),this.register(function(e){return new aM(e)}),this.register(function(e){return new cM(e)}),this.register(function(e){return new lM(e)}),this.register(function(e){return new nM(e)}),this.register(function(e){return new hM(e)}),this.register(function(e){return new rM(e)}),this.register(function(e){return new fM(e)}),this.register(function(e){return new uM(e)}),this.register(function(e){return new tM(e)}),this.register(function(e){return new gM(e)}),this.register(function(e){return new vM(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Hr.extractUrlBase(t);o=Hr.resolveURL(l,this.path)}else o=Hr.extractUrlBase(t);this.manager.itemStart(t);const a=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Ld(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Hd){try{o[pe.KHR_BINARY_GLTF]=new _M(t)}catch(u){i&&i(u);return}r=JSON.parse(o[pe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new IM(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case pe.KHR_MATERIALS_UNLIT:o[u]=new eM;break;case pe.KHR_DRACO_MESH_COMPRESSION:o[u]=new xM(r,this.dracoLoader);break;case pe.KHR_TEXTURE_TRANSFORM:o[u]=new yM;break;case pe.KHR_MESH_QUANTIZATION:o[u]=new MM;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function Qy(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const pe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class tM{constructor(t){this.parser=t,this.name=pe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let l;const h=new Bt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],_n);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Vl(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new W0(h),l.distance=u;break;case"spot":l=new aa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}}class eM{constructor(){this.name=pe.KHR_MATERIALS_UNLIT}getMaterialType(){return je}extendParams(t,e,n){const i=[];t.color=new Bt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],_n),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Ie))}return Promise.all(i)}}class nM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class iM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ht(a,a)}return Promise.all(r)}}class sM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class rM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class oM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Bt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],_n)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ie)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class aM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class cM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Bt().setRGB(a[0],a[1],a[2],_n),Promise.all(r)}}class lM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class hM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Bt().setRGB(a[0],a[1],a[2],_n),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ie)),Promise.all(r)}}class uM{constructor(t){this.parser=t,this.name=pe.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class fM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class dM{constructor(t){this.parser=t,this.name=pe.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class pM{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(t,o.source,c)}}class mM{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(t,o.source,c)}}class gM{constructor(t){this.name=pe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class vM{constructor(t){this.name=pe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const p of u){const v=new Ht,g=new I,m=new tn,T=new I(1,1,1),x=new mh(p.geometry,p.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,_),c.SCALE&&T.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,v.compose(g,m,T));for(const _ in c)if(_==="_COLOR_0"){const b=c[_];x.instanceColor=new Ol(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,c[_]);Re.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Hd="glTF",Lr=12,hf={JSON:1313821514,BIN:5130562};class _M{constructor(t){this.name=pe.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Lr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Hd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Lr,r=new DataView(t,Lr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===hf.JSON){const l=new Uint8Array(t,Lr+o,a);this.content=n.decode(l)}else if(c===hf.BIN){const l=Lr+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class xM{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=Wl[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Wl[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],d=$s[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const v=d.attributes[p],g=c[p];g!==void 0&&(v.normalized=g)}u(d)},a,l,_n,f)})})}}class yM{constructor(){this.name=pe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class MM{constructor(){this.name=pe.KHR_MESH_QUANTIZATION}}class Gd extends ho{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,p=t*l,v=p-l,g=-2*d+3*f,m=d-f,T=1-g,x=m-f+u;for(let _=0;_!==a;_++){const b=o[v+_+a],M=o[v+_+c]*h,S=o[p+_+a],C=o[p+_]*h;r[_]=T*b+x*M+g*S+m*C}return r}}const SM=new tn;class bM extends Gd{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return SM.fromArray(r).normalize().toArray(r),r}}const zn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},$s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},uf={9728:vn,9729:Ln,9984:jf,9985:na,9986:Nr,9987:oi},ff={33071:ji,33648:pa,10497:_s},Ec={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wM={CUBICSPLINE:void 0,LINEAR:$r,STEP:Jr},Ac={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function TM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new le({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hi})),s.DefaultMaterial}function is(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function si(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function EM(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,h=t.length;l<h;l++){const u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){const u=t[l];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function AM(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function RM(s){let t;const e=s.extensions&&s.extensions[pe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Rc(e.attributes):t=s.indices+":"+Rc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Rc(s.targets[n]);return t}function Rc(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Xl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function CM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const PM=new Ht;class IM{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Qy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new V0(this.options.manager):this.textureLoader=new q0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ld(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return is(r,a,i),si(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[pe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Hr.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ec[i.type],a=$s[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Se(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Ec[i.type],l=$s[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,g;if(d&&d!==u){const m=Math.floor(f/d),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let x=e.cache.get(T);x||(v=new l(a,m*d,i.count*d/h),x=new pd(v,d/h),e.cache.add(T,x)),g=new no(x,c,f%d/h,p)}else a===null?v=new l(i.count*c):v=new l(a,f,i.count*c),g=new Se(v,c,p);if(i.sparse!==void 0){const m=Ec.SCALAR,T=$s[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,b=new T(o[1],x,i.sparse.count*m),M=new l(o[2],_,i.sparse.count*c);a!==null&&(g=new Se(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,C=b.length;S<C;S++){const y=b[S];if(g.setX(y,M[S*c]),c>=2&&g.setY(y,M[S*c+1]),c>=3&&g.setZ(y,M[S*c+2]),c>=4&&g.setW(y,M[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=uf[f.magFilter]||Ln,h.minFilter=uf[f.minFilter]||oi,h.wrapS=ff[f.wrapS]||_s,h.wrapT=ff[f.wrapT]||_s,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==vn&&h.minFilter!==Ln,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;e.isImageBitmapLoader===!0&&(p=function(v){const g=new Ye(v);g.needsUpdate=!0,f(g)}),e.load(Hr.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),si(u,o),u.userData.mimeType=o.mimeType||CM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pe.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[pe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[pe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Ks,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new _d,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return le}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},c=r.extensions||{},l=[];if(c[pe.KHR_MATERIALS_UNLIT]){const u=i[pe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Bt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],_n),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,Ie)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=We);const h=r.alphaMode||Ac.OPAQUE;if(h===Ac.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ac.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==je&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ht(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==je&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==je){const u=r.emissiveFactor;a.emissive=new Bt().setRGB(u[0],u[1],u[2],_n)}return r.emissiveTexture!==void 0&&o!==je&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ie)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),si(u,r),e.associations.set(u,{materials:t}),r.extensions&&is(i,u,r),u})}createUniqueName(t){const e=Ee.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[pe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return df(c,a,e)})}const o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a],h=RM(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[pe.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=df(new ve,l,e),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?TM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const v=h[d],g=o[d];let m;const T=l[d];if(g.mode===zn.TRIANGLES||g.mode===zn.TRIANGLE_STRIP||g.mode===zn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new zm(v,T):new St(v,T),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===zn.TRIANGLE_STRIP?m.geometry=lf(m.geometry,ed):g.mode===zn.TRIANGLE_FAN&&(m.geometry=lf(m.geometry,Nl));else if(g.mode===zn.LINES)m=new Xm(v,T);else if(g.mode===zn.LINE_STRIP)m=new vh(v,T);else if(g.mode===zn.LINE_LOOP)m=new qm(v,T);else if(g.mode===zn.POINTS)m=new Zs(v,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&AM(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),si(m,r),g.extensions&&is(i,m,g),e.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&is(i,u[0],r),u[0];const f=new se;r.extensions&&is(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new un(sd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new La(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),si(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Ht;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new ph(a,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],p=i.samplers[d.sampler],v=d.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,T=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",T)),l.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let x=0,_=f.length;x<_;x++){const b=f[x],M=d[x],S=p[x],C=v[x],y=g[x];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const w=n._createAnimationTracks(b,M,S,C,y);if(w)for(let A=0;A<w.length;A++)m.push(w[A])}const T=new N0(r,void 0,m);return si(T,i),T})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,PM)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new gd:l.length>1?h=new se:l.length===1?h=l[0]:h=new Re,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),si(h,r),r.extensions&&is(n,h,r),r.matrix!==void 0){const u=new Ht;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new se;n.name&&(r.name=i.createUniqueName(n.name)),si(r,n),n.extensions&&is(e,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Qn||f instanceof Ye)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,c=[];Hi[r.path]===Hi.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Hi[r.path]){case Hi.weights:l=ar;break;case Hi.rotation:l=cr;break;case Hi.translation:case Hi.scale:l=lr;break;default:switch(n.itemSize){case 1:l=ar;break;case 2:case 3:default:l=lr;break}break}const h=i.interpolation!==void 0?wM[i.interpolation]:$r,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+Hi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Xl(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof cr?bM:Gd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function LM(s,t,e){const n=t.attributes,i=new Ni;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){const h=Xl($s[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=Xl($s[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new fi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function df(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Wl[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return ge.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ge.workingColorSpace}" not supported.`),si(s,t),LM(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?EM(s,t.targets,e):s})}const DM=new Vd,Cc=new Map;function NM(s){if(Cc.has(s))return Cc.get(s);const t=document.createElement("canvas");t.width=s.width,t.height=s.height;const e=t.getContext("2d",{willReadFrequently:!0});e.drawImage(s,0,0);const n={w:t.width,h:t.height,data:e.getImageData(0,0,t.width,t.height).data};return Cc.set(s,n),n}const Pc=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4));async function UM(s,{tint:t,rough:e=.8,metal:n=0,detail:i=0,emissiveMatch:r}={}){const o=await DM.loadAsync(s);o.scene.updateMatrixWorld(!0);const a=[];o.scene.traverse(l=>{if(!l.isMesh)return;let h=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();h.applyMatrix4(l.matrixWorld);const u=h.attributes.position.count,f=new Float32Array(u*3),d=new Float32Array(u*4),p=l.material,v=p.map&&p.map.image?NM(p.map.image):null,g=h.attributes.uv,m=p.color||new Bt(1,1,1);for(let T=0;T<u;T++){let x=m.r,_=m.g,b=m.b;if(v&&g){const S=Math.min(v.w-1,Math.max(0,Math.floor((g.getX(T)%1+1)%1*v.w))),y=(Math.min(v.h-1,Math.max(0,Math.floor((g.getY(T)%1+1)%1*v.h)))*v.w+S)*4;x*=Pc(v.data[y]),_*=Pc(v.data[y+1]),b*=Pc(v.data[y+2])}let M=0;r&&r(x,_,b,p.name)&&(M=2.2),t&&!M&&([x,_,b]=t(x,_,b,p.name)),f[T*3]=x,f[T*3+1]=_,f[T*3+2]=b,d[T*4]=e,d[T*4+1]=n,d[T*4+2]=M,d[T*4+3]=i}for(const T of Object.keys(h.attributes))T!=="position"&&T!=="normal"&&h.deleteAttribute(T);h.setAttribute("color",new Se(f,3)),h.setAttribute("pbr",new Se(d,4)),a.push(h)});const c=fo(a,!1);return c.computeBoundingBox(),{geo:c,size:c.boundingBox.getSize(new I),minY:c.boundingBox.min.y}}class pf{constructor(t=140){this.cell=t,this.chunks=new Map,this.count=0}addGeo(t,e){const n=new I().setFromMatrixPosition(e),i=Math.floor(n.x/this.cell)+","+Math.floor(n.z/this.cell);this.chunks.has(i)||this.chunks.set(i,[]);const r=t.clone();if(r.applyMatrix4(e),e.determinant()<0){const o=r.attributes.position.array,a=r.attributes.normal.array;for(let c=0;c<o.length;c+=9)for(let l=0;l<3;l++){let h=o[c+3+l];o[c+3+l]=o[c+6+l],o[c+6+l]=h,h=a[c+3+l],a[c+3+l]=a[c+6+l],a[c+6+l]=h}}this.chunks.get(i).push(r),this.count++}add(t,e,n,i,r=0,o=1,a){const c=new Ht().compose(new I(e,n,i),new tn().setFromEuler(new Nn(a?.rx||0,r,a?.rz||0)),typeof o=="number"?new I(o,o,o):o);this.addGeo(t.geo,c)}build(t,{castShadow:e=!1,material:n}={}){const i=[];for(const r of this.chunks.values()){const o=fo(r,!1);if(!o)continue;o.computeBoundingSphere();const a=new St(o,n||Ph());a.castShadow=e,a.receiveShadow=!0,a.matrixAutoUpdate=!1,t.add(a),i.push(a);for(const c of r)c.dispose()}return this.chunks.clear(),i}}function Wi(s,t=28,e={}){const n=[],i=[],r=t;for(const c of s){const l=c.n??3;for(let h=0;h<r;h++){const u=h/r*Math.PI*2,f=Math.cos(u),d=Math.sin(u);let p=Math.sign(f)*Math.pow(Math.abs(f),2/l)*c.w,v=Math.sign(d)*Math.pow(Math.abs(d),2/l)*c.h;v<0&&c.bot&&(v*=1-c.bot),v>0&&c.top&&(v*=1+c.top*(1-Math.abs(f))),n.push(p+(c.x||0),v+c.y,c.z)}}for(let c=0;c<s.length-1;c++)for(let l=0;l<r;l++){const h=c*r+l,u=c*r+(l+1)%r,f=(c+1)*r+l,d=(c+1)*r+(l+1)%r;i.push(h,f,u,u,f,d)}if(e.caps!==!1){const c=(l,h)=>{const u=s[l],f=n.length/3;n.push(u.x||0,u.y,u.z);for(let d=0;d<r;d++){const p=l*r+d,v=l*r+(d+1)%r;h?i.push(f,p,v):i.push(f,v,p)}};c(0,s[0].z<s[s.length-1].z),c(s.length-1,!(s[0].z<s[s.length-1].z))}const a=new ve;return a.setAttribute("position",new Xt(n,3)),a.setIndex(i),a.computeVertexNormals(),a}function Xi(s,t=4){const e=[],n=Object.keys(s[0]),i=r=>s[Math.max(0,Math.min(s.length-1,r))];for(let r=0;r<s.length-1;r++)for(let o=0;o<t;o++){const a=o/t,c={};for(const l of n){const h=i(r-1)[l]??s[r][l],u=s[r][l],f=i(r+1)[l]??u,d=i(r+2)[l]??f,p=a*a,v=p*a;c[l]=.5*(2*u+(-h+f)*a+(2*h-5*u+4*f-d)*p+(-h+3*u-3*f+d)*v)}e.push(c)}return e.push({...s[s.length-1]}),e}function mf(s,t=32){return new bh(s.map(([e,n])=>new ht(e,n)),t)}function Ei(s,t,e=40,n=8,i=!1){const r=new Sh(s.map(o=>new I(...o)),i);return new Th(r,e,t,n,i)}function Gr(s,t,e=.01,n=12,i=[]){const r=new mi;s.forEach(([a,c],l)=>l?r.lineTo(a,c):r.moveTo(a,c));for(const a of i){const c=new ya;a.forEach(([l,h],u)=>u?c.lineTo(l,h):c.moveTo(l,h)),r.holes.push(c)}const o=new Ui(r,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:3,curveSegments:n});return o.translate(0,0,-t/2),o.computeVertexNormals(),o}function Wr(s,t,e=.01,n=16){const i=new Ui(s,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e*.8,bevelSegments:3,curveSegments:n});return i.translate(0,0,-t/2),i.computeVertexNormals(),i}function at(s,t,e,n,i,r){const o=new St(s,t);return n&&o.position.set(...n),i&&o.rotation.set(...i),r&&(typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r)),o.castShadow=!0,o.receiveShadow=!0,e&&e.add(o),o}const Gi=(s,t=.85,e=0,n=0)=>{const i=new le({color:s,roughness:t,metalness:e});return i.userData.detail=n,i},Yo=(s,t=2.5)=>new le({color:0,emissive:s,emissiveIntensity:t}),Jt={stone:Gi(6972528,.85,0,1),stoneDark:Gi(4341064,.9,0,1),roof:Gi(2762547,.7,.15,2),roofCopper:Gi(3099208,.6,.4,2),iron:Gi(1578524,.45,.7),gold:Gi(16762976,.3,1),wood:Gi(2759188,.8),plaster:Gi(4866120,.9,0,1),warm:Yo(16752704,2.4),crimson:Yo(16719936,2.6),purple:Yo(10502399,2.2),candle:Yo(16765056,3)};function gf(s,t,e){const n=new mi;n.moveTo(-s/2,0),n.lineTo(s/2,0),n.lineTo(0,e),n.closePath();const i=new Ui(n,{depth:t,bevelEnabled:!1});return i.translate(0,0,-t/2),i}function Xr(s,t,e=0){const n=new mi;return n.moveTo(-s/2,0),n.lineTo(-s/2,t*.55),n.quadraticCurveTo(-s/2,t*.95,0,t),n.quadraticCurveTo(s/2,t*.95,s/2,t*.55),n.lineTo(s/2,0),n.closePath(),n}function ql(s,t,e=8){return new wn(s,t,e,1)}function la(s,t,e,n,i=1){at(new ne(.9*i,2.2*i,.9*i),Jt.stone,s,[t,e+1.1*i,n]),at(ql(.62*i,3.2*i,4),Jt.stone,s,[t,e+2.2*i+1.6*i,n],[0,Math.PI/4,0]),at(new Xe(.16*i,6,4),Jt.gold,s,[t,e+5.5*i,n])}function FM(){const s=new se,t=[],e=(n,i,r,o,a,c,l=0)=>t.push({tex:n,w:i,h:r,pos:[o,a,c],ry:l});at(new ne(22,26,64),Jt.stone,s,[0,13,-32]),at(gf(23.5,64.5,14),Jt.roof,s,[0,26,-32]);for(const n of[-1,1]){at(new ne(8,14,60),Jt.stone,s,[n*15,7,-32]),at(new ne(9,.8,61),Jt.roof,s,[n*15.2,15.3,-32],[0,0,n*-.38]);for(let i=0;i<7;i++){const r=-6-i*8.6;at(new ne(2,18,2.6),Jt.stone,s,[n*20,9,r]),la(s,n*20,18,r,.8),at(Ei([[n*20,15,r],[n*17,21,r],[n*13.5,23.5,r],[n*11,24,r]],.55,10,5),Jt.stone,s),i<6&&(e(null,2.4,6.5,n*19.05,6.5,r-4.3,n*Math.PI/2),e(null,2.2,7,n*11.05,19,r-4.3,n*Math.PI/2))}}at(new Ae(11,11,26,16,1,!1,Math.PI/2,Math.PI),Jt.stone,s,[0,13,-64]),at(new wn(11.6,12,16,1,!1,Math.PI/2,Math.PI),Jt.roof,s,[0,32,-64]),at(new Ae(4.2,4.6,10,8),Jt.stone,s,[0,37,-40]),at(ql(4.4,36,8),Jt.roofCopper,s,[0,60,-40],[0,Math.PI/8,0]),at(new Xe(.6,8,6),Jt.gold,s,[0,78.4,-40]),at(new ne(24,34,6),Jt.stone,s,[0,17,1]),at(gf(24,6,10),Jt.stone,s,[0,34,1]),la(s,0,43.5,1,1);for(let n=0;n<4;n++)at(Wr(Xr(9-n*1.3,13-n*1.4),.9,.1,8),n%2?Jt.stoneDark:Jt.stone,s,[0,0,4.1+.25-n*.5]);at(new wh(Xr(4.8,8.4)),Jt.warm,s,[0,0,2.6]),at(new on(6.3,.7,8,40),Jt.stone,s,[0,22,4.2]),e("rose",12.4,12.4,0,22,4.1,0);for(let n=-4;n<=4;n++)at(Wr(Xr(1.6,3.2),.6,.05,6),Jt.stoneDark,s,[n*2.3,30.5,4.1]);for(const n of[-1,1]){const i=n*15.5;at(new ne(11,46,11),Jt.stone,s,[i,23,0]);for(const[r,o]of[[-5.5,5.5],[5.5,5.5],[-5.5,-5.5],[5.5,-5.5]])at(new ne(1.8,46,1.8),Jt.stone,s,[i+r,23,o]),la(s,i+r,46,o,1.1);for(const[r,o,a]of[[0,5.55,0],[n*5.55,0,n*Math.PI/2]])e(null,2.4,9,i+r,37,o,a),e(null,2,6,i+r+0,22,o+0,a);at(new Ae(4.6,5.4,4,8),Jt.stone,s,[i,48,0],[0,Math.PI/8,0]),at(ql(5.2,30,8),Jt.roof,s,[i,65,0],[0,Math.PI/8,0]),at(new Xe(.55,8,6),Jt.gold,s,[i,80.3,0]),at(new ne(.25,3.2,.25),Jt.gold,s,[i,82,0]),at(new ne(1.6,.25,.25),Jt.gold,s,[i,82.5,0])}for(let n=0;n<4;n++)at(new ne(30-n*2,.5,4-n*.6),Jt.stoneDark,s,[0,.25+n*.5,6+1.8-n*.6]);return{group:s,glass:t}}function OM(s,t){const e=new se,n=new je({map:af(64,160,"#ff7a3c"),color:new Bt(2.2,1.6,1.4),fog:!0}),i=new je({map:af(64,160,"#ff2448"),color:new Bt(2.2,1.4,1.6),fog:!0}),r=new je({map:Ky(),color:new Bt(2.4,2,2.2),fog:!0});let o=0;for(const a of s){const c=new St(new Ve(a.w,a.h),a.tex==="rose"?r:o++%3?n:i);a.tex==="rose"&&(c.geometry=new gs(a.w/2,40)),c.position.set(...a.pos),c.rotation.y=a.ry,c.position.applyMatrix4(t),c.rotation.y+=Math.atan2(t.elements[8],t.elements[10]),e.add(c)}return e}function vf(s,t){const e=new se,n=s/2+1.6;for(const d of[-1,1])at(new ne(2.4,13,2.4),Jt.stone,e,[d*n,6.5,0]),at(new ne(3.2,1.2,3.2),Jt.stoneDark,e,[d*n,.6,0]),la(e,d*n,13,0,1),at(new ne(.2,.2,1.4),Jt.iron,e,[d*(n-1.3),8,.9]),at(new ne(.6,.9,.6),Jt.warm,e,[d*(n-1.3),7.4,1.5]);const i=Xr(n*2+2.4,17),r=Xr(n*2-2.4,15);i.holes.push(new ya(r.getPoints(24))),at(new Ui(i,{depth:1.6,bevelEnabled:!1,curveSegments:24}),Jt.stone,e,[0,0,-.8]);const o=r.getPoints(40).filter(d=>d.y>8).map(d=>[d.x,d.y+.15,.9]);o.length>2&&at(Ei(o,.12,60,5),Jt.crimson,e);const a=document.createElement("canvas");a.width=1024,a.height=192;const c=a.getContext("2d"),l=c.createLinearGradient(0,0,0,192);l.addColorStop(0,"#2a0712"),l.addColorStop(1,"#12030a"),c.fillStyle=l,c.fillRect(0,0,1024,192),c.fillStyle="#ff2d55",c.fillRect(0,0,1024,8),c.fillRect(0,184,1024,8);for(let d=0;d<32;d++)c.fillStyle=d%2?"#f2e6d8":"#111",c.fillRect(d*32,150,32,16),c.fillStyle=d%2?"#111":"#f2e6d8",c.fillRect(d*32,166,32,16);c.font="600 92px Cinzel, Georgia, serif",c.textAlign="center",c.textBaseline="middle",c.fillStyle="#ffe9ee",c.shadowColor="#ff2d55",c.shadowBlur=24,c.fillText(t,512,78);const h=new di(a);h.colorSpace=Ie,h.anisotropy=8;const u=new St(new Ve(n*1.5,n*1.5*192/1024),new le({map:h,emissive:16777215,emissiveMap:h,emissiveIntensity:.55,roughness:.8,side:We}));u.position.set(0,11.2,.95),e.add(u);const f=u.clone();return f.rotation.y=Math.PI,f.position.z=-.95,e.add(f),e}function BM(){const s=new se;return at(new Ae(.32,.42,.6,8),Jt.iron,s,[0,.3,0]),at(new Ae(.09,.13,5.4,8),Jt.iron,s,[0,3.2,0]),at(new on(.5,.05,5,16,Math.PI),Jt.iron,s,[.5,5.6,0],[0,0,0]),at(new Ae(.02,.02,.5,4),Jt.iron,s,[1,5.35,0]),at(new Ae(.34,.22,.14,6),Jt.iron,s,[1,5.05,0]),at(new Ae(.26,.2,.62,6),Jt.warm,s,[1,4.66,0]),at(new wn(.38,.4,6),Jt.iron,s,[1,5.3,0]),at(new Ae(.16,.24,.12,6),Jt.iron,s,[1,4.3,0]),s.userData.light=new I(1,4.66,0),s}function zM(s=16){const t=new se;at(new Ae(3.4,3.8,s,10),Jt.stone,t,[0,s/2,0]);for(let e=0;e<10;e++){const n=e/10*Math.PI*2;at(new ne(1.2,1.4,1),Jt.stone,t,[Math.cos(n)*3.6,s+.7,Math.sin(n)*3.6],[0,-n,0])}return at(new wn(4,7,10),Jt.roof,t,[0,s+4.5,0]),at(new ne(.9,2,.3),Jt.warm,t,[0,s*.65,3.6]),t}function kM(){const s=document.createElement("canvas");s.width=128,s.height=320;const t=s.getContext("2d");t.fillStyle="#7a0a1e",t.fillRect(0,0,128,320),t.beginPath(),t.moveTo(0,280),t.lineTo(64,320),t.lineTo(128,280),t.lineTo(128,330),t.lineTo(0,330),t.closePath(),t.globalCompositeOperation="destination-out",t.fill(),t.globalCompositeOperation="source-over",t.fillStyle="#ffd27a",t.fillRect(0,0,128,10),t.fillRect(8,0,6,280),t.fillRect(114,0,6,280),t.fillStyle="#120308",t.translate(64,140),t.beginPath(),t.moveTo(0,-12),t.bezierCurveTo(-20,-30,-44,-24,-54,-6),t.quadraticCurveTo(-40,-8,-36,6),t.quadraticCurveTo(-26,-2,-18,8),t.quadraticCurveTo(-8,4,0,22),t.quadraticCurveTo(8,4,18,8),t.quadraticCurveTo(26,-2,36,6),t.quadraticCurveTo(40,-8,54,-6),t.bezierCurveTo(44,-24,20,-30,0,-12),t.fill();const e=new di(s);return e.colorSpace=Ie,e}const hn=(s,t=.85,e=0,n=0)=>{const i=new le({color:s,roughness:t,metalness:e});return i.userData.detail=n,i},Ko=(s,t)=>new le({color:0,emissive:s,emissiveIntensity:t}),jt={stone:hn(6248807,.9,0,1),trim:hn(8090754,.85,0,1),dark:hn(3880514,.9,0,1),plaster:[hn(9076082,.95),hn(7169136,.95),hn(8020578,.95),hn(6183528,.95),hn(8747624,.95)],timber:hn(2233615,.8),timber2:hn(3087636,.75),roof:[hn(2827826,.7,.1,2),hn(3810856,.7,.1,2),hn(2437178,.65,.15,2)],iron:hn(1315352,.4,.8),pot:hn(5911592,.85),glassDark:hn(856088,.15,.5),warm:Ko(16754250,2),warm2:Ko(16760944,1.8),crimson:Ko(16724048,2.2),lantern:Ko(16765562,3.2)};function $t(s,t,e,n,i,r,o,a,c=0,l=0,h=0){const u=new St(new ne(t,e,n),i);return u.position.set(r,o,a),u.rotation.set(c,l,h),s.add(u),u}function Zn(s,t,e,n,i,r,o,a,c=.16){const l=n-t,h=i-e,u=Math.hypot(l,h);return $t(s,u+o*.3,o,c,a,(t+n)/2,(e+i)/2,r,0,0,Math.atan2(h,l))}function VM(s,t){const e=new mi;return e.moveTo(-s/2,0),e.lineTo(-s/2,t-s*.55),e.quadraticCurveTo(-s/2,t-s*.08,0,t),e.quadraticCurveTo(s/2,t-s*.08,s/2,t-s*.55),e.lineTo(s/2,0),e.closePath(),e}function Zo(s,t,e,n,i,r,o,a){const c=new Ui(VM(t,e),{depth:n,bevelEnabled:!1,curveSegments:5}),l=new St(c,i);return l.position.set(r,o,a),s.add(l),l}function Ic(s,t,e,n,i,r,o,a,c=0){const l=new mi;l.moveTo(-t/2,0),l.lineTo(t/2,0),l.lineTo(0,e),l.closePath();const h=new St(new Ui(l,{depth:n,bevelEnabled:!1}),i);return h.position.set(r,o,a),h.rotation.y=c,s.add(h),h}function Gs(s,t,e,n,i,r,o,a,c={}){const l=jt.timber2;if($t(s,r,o,.06,a?t()<.15?jt.crimson:t()<.5?jt.warm:jt.warm2:jt.glassDark,e,n,i-.02),$t(s,r+.2,.12,.14,l,e,n+o/2+.04,i),$t(s,r+.26,.12,.22,l,e,n-o/2-.05,i+.03),$t(s,.1,o+.1,.14,l,e-r/2-.04,n,i),$t(s,.1,o+.1,.14,l,e+r/2+.04,n,i),$t(s,.06,o,.1,l,e,n,i+.01),$t(s,r,.06,.1,l,e,n+o*.12,i+.01),c.shutters)for(const h of[-1,1]){const u=$t(s,r*.52,o*1.02,.06,c.shutterMat||l,e+h*(r/2+r*.3),n,i+.12,0,h*.35,0);$t(s,r*.5,.05,.08,l,u.position.x,n+o*.25,i+.15,0,h*.35,0),$t(s,r*.5,.05,.08,l,u.position.x,n-o*.25,i+.15,0,h*.35,0)}if(c.box){$t(s,r+.3,.28,.32,jt.timber,e,n-o/2-.26,i+.2);for(let h=0;h<4;h++)$t(s,.14,.16,.14,h%2?jt.crimson:jt.dark,e-r/2+.1+h*(r/3.2),n-o/2-.06,i+.2)}}function Lc(s,t,e,n,i,r,o,a=0,c=.45){const l=Math.atan2(r,i),h=Math.hypot(i+c,r+c*Math.tan(l)),u=.26;for(const f of[-1,1]){const d=f*(i+c)/2-f*0,p=n+r/2-c*Math.tan(l)/2+u*.5;e==="z"?$t(s,h,u,o,t,d*1,p,a,0,0,-f*l):$t(s,o,u,h,t,0,p,a+d,f*l,0,0)}return e==="z"?$t(s,.32,.3,o+.05,jt.dark,0,n+r+.16,a):$t(s,o+.05,.3,.32,jt.dark,0,n+r+.16,a),l}function Dc(s,t,e,n,i,r){const o=r-i;$t(s,.95,o,.75,jt.stone,e,i+o/2,n),$t(s,1.15,.18,.95,jt.trim,e,r+.09,n),$t(s,1.05,.12,.85,jt.dark,e,r-.35,n);const a=1+(t()<.6?1:0);for(let c=0;c<a;c++){const l=new St(new Ae(.13,.17,.55,8),jt.pot);l.position.set(e+(a>1?(c-.5)*.42:0),r+.45,n),s.add(l)}}function _f(s,t,e,n){$t(s,.08,.9,.08,jt.iron,t,e+.45,n);const i=new St(new wn(.12,.35,4),jt.iron);i.position.set(t,e+1,n),s.add(i);const r=new St(new oo(.11),jt.iron);r.position.set(t,e+.6,n),s.add(r)}function xf(s,t=8,e=9,n=9){const i=new se;t=Math.max(6.5,t);const r=jt.plaster[Math.floor(s()*jt.plaster.length)],o=jt.roof[Math.floor(s()*jt.roof.length)],a=3.5,c=n>11?2:1,l=(n-a)/c,h=.55,u=e/2,f=e/2+h;$t(i,t+.3,.45,e+.3,jt.dark,0,.22,0),$t(i,t,a,e,jt.stone,0,a/2,0);for(const M of[-1,1])for(let S=0;S<4;S++)$t(i,.5+S%2*.25,.7,.1,jt.trim,M*(t/2-.3-S%2*.12),.75+S*.82,u+.03);const d=(s()-.5)*t*.25;Zo(i,1.9,2.95,.12,jt.trim,d,.45,u-.02),Zo(i,1.45,2.6,.1,jt.timber,d,.45,u+.02);for(const M of[1.1,2])$t(i,1.2,.07,.06,jt.iron,d,M,u+.13);$t(i,.14,.14,.06,jt.iron,d+.42,1.55,u+.14),$t(i,2.2,.22,.7,jt.dark,d,.11,u+.35);{const M=d+1.35;$t(i,.06,.06,.45,jt.iron,M,2.75,u+.22);const S=$t(i,.22,.32,.22,jt.lantern,M,2.5,u+.42);S.userData.glow=!0;const C=new St(new wn(.2,.2,4),jt.iron);C.position.set(M,2.76,u+.42),C.rotation.y=Math.PI/4,i.add(C),$t(i,.26,.04,.26,jt.iron,M,2.33,u+.42)}for(const M of[-1,1]){const S=M*t*.3+d*.3;if(Math.abs(S-d)<1.8)continue;const C=s()<.75;Zo(i,1.6,2.2,.1,jt.trim,S,.9,u-.01),Zo(i,1.25,1.9,.06,C?s()<.2?jt.crimson:jt.warm:jt.glassDark,S,1.05,u+.04);for(let y=-1;y<=1;y++)$t(i,.05,1.7,.05,jt.iron,S+y*.33,1.95,u+.12);$t(i,1.3,.05,.05,jt.iron,S,2,u+.12),$t(i,1.8,.16,.36,jt.trim,S,.93,u+.12)}$t(i,t+.7,.36,.36,jt.timber,0,a+.02,f-.08);for(let M=-t/2;M<=t/2+.01;M+=t/Math.round(t/.75))$t(i,.2,.2,h+.1,jt.timber,M,a-.24,u+h/2);$t(i,t+.5,n-a,e+h,r,0,a+(n-a)/2,h/2);const p=Math.max(2,Math.round(t/2.7)),v=(t+.5)/p,g=-(t+.5)/2,m=jt.timber,T=.2,x=f+.04,_=t>8.6&&s()<.45?Math.floor(p/2):-1;for(let M=0;M<c;M++){const S=a+M*l,C=S+l,y=S+.95;Zn(i,g,S+.14,-g,S+.14,x,.26,m),Zn(i,g,y,-g,y,x,T,m);for(let w=0;w<=p;w++)Zn(i,g+w*v,S,g+w*v,C,x,w===0||w===p?.3:.22,m);for(let w=0;w<p;w++){const A=g+w*v,F=A+v,z=(A+F)/2;if(Zn(i,A+.12,S+.25,F-.12,y-.08,x,.16,m),Zn(i,A+.12,y-.08,F-.12,S+.25,x,.16,m),w===_)continue;const B=Math.min(1.25,v*.48),V=Math.min(1.55,l-1.6);for(const G of[-1,1])Zn(i,z+G*(B/2+.1),y+.1,G>0?F-.1:A+.1,y+.1+(v/2-B/2)*.9,x,.14,m);Gs(i,s,z,y+.15+V/2,x+.02,B,V,s()<.62,{shutters:s()<.4,box:M===0&&s()<.25})}for(const w of[-1,1]){const A=w*((t+.5)/2+.04);for(const F of[-e/2,f-.1])$t(i,.16,l,.24,m,A,(S+C)/2,F);$t(i,.14,.2,e+h,m,A,y,h/2),$t(i,.14,.24,e+h,m,A,S+.14,h/2),HM(i,A,S,C,-e/2,f,m)}}if(_>=0){const M=g+(_+.5)*v,S=a+.5,C=Math.min(l-.7,2.4),y=.7;$t(i,v*.9,.25,y+.1,jt.timber,M,S,x+y/2),$t(i,v*.9,C,y,r,M,S+C/2+.12,x+y/2),Gs(i,s,M,S+C/2+.25,x+y+.02,v*.6,C*.62,!0,{});for(const A of[-1,1])$t(i,.18,C,.18,jt.timber,M+A*v*.45,S+C/2+.12,x+y);const w=new St(new wn(v*.68,1.1,4,1),o);w.position.set(M,S+C+.65,x+y/2),w.rotation.y=Math.PI/4,w.scale.set(1,1,(y+.4)/(v*.9)),i.add(w);for(const A of[-1,1])Zn(i,M+A*v*.35,S-.9,M+A*v*.35,S,x+.05,.18,jt.timber)}if(s()<.55){const M=(t+.5)/2,S=M*(1.25+s()*.4),C=e+h+.9,y=n;$t(i,t+.5,.3,e+h,jt.timber,0,y+.05,h/2),Ic(i,t+.5,S,.2,r,0,y,f-.2),Ic(i,t+.5,S,.2,r,0,y,-e/2),Lc(i,o,"z",y,M,S,C,h/2);const w=f+.04;Zn(i,0,y,0,y+S*.8,w,.22,m),Zn(i,-M*.55,y+S*.45,M*.55,y+S*.45,w,.2,m);for(const A of[-1,1])Zn(i,A*M*.9,y+.1,0,y+S*.45,w,.16,m),Zn(i,A*(M+.5),y-.3,0,y+S+.35,f+.5,.3,jt.timber2,.12);Gs(i,s,0,y+S*.22+.1,w+.03,.8,Math.min(1.1,S*.28),s()<.7,{}),Gs(i,s,-M*.5,y+S*.22,w+.03,.55,.8,s()<.5,{}),Gs(i,s,M*.5,y+S*.22,w+.03,.55,.8,s()<.5,{}),_f(i,0,y+S+.3,f+.45),s()<.85&&Dc(i,s,(s()<.5?-1:1)*M*.45,-e*.15,y+S*.4,y+S+1+s()*.8)}else{const M=(e+h)/2,S=M*(1+s()*.35),C=t+1.4,y=n;$t(i,t+.5,.3,e+h,jt.timber,0,y+.05,h/2);for(const A of[-1,1])Ic(i,e+h,S,.2,r,A*((t+.5)/2-.1),y,-h/2*0,A*Math.PI/2).position.set(A*((t+.5)/2)-(A>0?.2:0),y,h/2);Lc(i,o,"x",y,M,S,C,h/2),$t(i,t+1.3,.22,.2,jt.timber2,0,y+.02,f+.48);const w=t>8?2:1;for(let A=0;A<w;A++){const F=w>1?(A-.5)*t*.45:0,z=h/2+M*.35,B=y+S*.35;$t(i,1.5,1.6,1.8,r,F,B+.8,z),Gs(i,s,F,B+.85,z+.92,.8,.95,s()<.7,{});for(const G of[-1,1])$t(i,.14,1.6,.14,m,F+G*.72,B+.8,z+.9);const V=new se;V.position.set(F,B+1.6,z),i.add(V),Lc(V,o,"z",0,.85,.75,2.1,0,.12),_f(i,F,B+2.45,z+1)}s()<.9&&Dc(i,s,(s()<.5?-1:1)*t*.32,h/2-M*.2,y+S*.3,y+S+1+s()*.8),t>9&&s()<.5&&Dc(i,s,(s()<.5?-1:1)*t*.12,h/2+M*.1,y+S*.5,y+S+.8)}return i}function HM(s,t,e,n,i,r,o){const a=(i+r)/2,c=(r-i)/2,l=Math.hypot(c,n-e);for(const h of[-1,1]){const u=$t(s,.14,l,.16,o,t,(e+n)/2,a+h*c/2);u.rotation.x=h*Math.atan2(c,n-e)*.9}}function yf(s=1,{tiers:t=8,detail:e=1,nBase:n=11}={}){let i=s*9301+49297;const r=()=>(i=i*16807%2147483647)/2147483647,o=[],a=[],c=[],l=(B,V,G=.85,K=0)=>{o.push(B[0],B[1],B[2]),a.push(V[0],V[1],V[2]),c.push(G,0,0,K)},h=(B,V,G,K,X,rt,ot,dt)=>{l(B,K,ot,dt),l(V,X,ot,dt),l(G,rt,ot,dt)},u=(B,V,G,K,X,rt,ot,dt,Pt,zt)=>{h(B,V,G,X,rt,ot,Pt,zt),h(B,G,K,X,ot,dt,Pt,zt)},f=10,d=[.075,.05,.045],p=[.11,.075,.065],v=6;for(let B=0;B<v;B++){const V=B/v*Math.PI*2,G=(B+1)/v*Math.PI*2,K=(X,rt,ot)=>[Math.cos(X)*ot,rt,Math.sin(X)*ot];u(K(V,-.3,.32),K(V,f*.75,.06),K(G,f*.75,.06),K(G,-.3,.32),d,p,p,d,.95,1),u(K(V,-.3,.55),K(V,.5,.3),K(G,.5,.3),K(G,-.3,.55),d,d,d,d,.95,1)}const g=[.006,.016,.02],m=[.016,.034,.04],T=[.04,.066,.075],x=f*.16,_=f*.97;for(let B=0;B<t;B++){const V=B/(t-1),G=x+(_-x)*Math.pow(V,.92),K=(1-V)*2.7+.45+r()*.25,X=Math.max(4,Math.round((n-V*n*.45)*e)),rt=r()*Math.PI*2;for(let ot=0;ot<X;ot++){const dt=rt+ot/X*Math.PI*2+(r()-.5)*.4,Pt=K*(.8+r()*.4),zt=.32+r()*.2+(1-V)*.12,oe=Math.cos(dt),ce=Math.sin(dt),it=-ce,lt=oe,At=(r()-.5)*.25,Ut=[0,.45,1].map((N,ct)=>{const st=N*Pt,tt=G+At*N-zt*Pt*N*N+.12*Math.sin(Math.PI*N)*Pt*.3,nt=Pt*(ct===0?.1:ct===1?.34:.015),vt=Pt*(ct===2?0:.09),ut=[oe*st,tt,ce*st];return{L:[ut[0]+it*nt,tt-vt*.6,ut[2]+lt*nt],Rr:[ut[0]-it*nt,tt-vt*.6,ut[2]-lt*nt],T:[ut[0],tt+vt*.4,ut[2]],U:[ut[0],tt-vt*1.1,ut[2]]}}),It=.8+r()*.4,Gt=N=>[N[0]*It,N[1]*It,N[2]*It],_e=[Gt(g),Gt(m),Gt(T)];for(let N=0;N<2;N++){const ct=Ut[N],st=Ut[N+1],tt=_e[N],nt=_e[N+1];u(ct.L,ct.T,st.T,st.L,tt,tt,nt,nt,.9,0),u(ct.T,ct.Rr,st.Rr,st.T,tt,tt,nt,nt,.9,0)}}}{const G=x+.2,K=_-.3;for(let X=0;X<8;X++){const rt=X/8*Math.PI*2,ot=(X+1)/8*Math.PI*2;h([Math.cos(rt)*1.55,G,Math.sin(rt)*1.55],[0,K,0],[Math.cos(ot)*1.55,G,Math.sin(ot)*1.55],g,m,g,.95,0)}}for(let B=0;B<5;B++){const V=B/5*Math.PI*2,G=(B+1)/5*Math.PI*2;h([Math.cos(V)*.22,_-.2,Math.sin(V)*.22],[0,f*1.04,0],[Math.cos(G)*.22,_-.2,Math.sin(G)*.22],m,T,m,.9,0)}const b=new ve;b.setAttribute("position",new Xt(o,3)),b.setAttribute("color",new Xt(a,3)),b.setAttribute("pbr",new Xt(c,4));const M=b.attributes.position.array,S=b.attributes.color.array,C=b.attributes.pbr.array,y=new I,w=new I,A=new I,F=new I,z=new I;for(let B=0;B<M.length;B+=9){y.fromArray(M,B),w.fromArray(M,B+3),A.fromArray(M,B+6),F.subVectors(w,y).cross(A.clone().sub(y)),z.copy(y).add(w).add(A).multiplyScalar(1/3);const V=new I(z.x,0,z.z),K=S[B/3*3+1]<g[1]*.8&&C[B/3*4+3]===0?V.multiplyScalar(.3).add(new I(0,-1,0)):V.add(new I(0,.6,0));if(F.dot(K)<0)for(let X=0;X<3;X++){const rt=M[B+3+X];M[B+3+X]=M[B+6+X],M[B+6+X]=rt}}b.computeVertexNormals();{const B=b.attributes.normal.array,V=new I,G=new I;for(let K=0;K<M.length/3;K++){if(C[K*4+3]!==0)continue;const X=M[K*3+1];G.set(M[K*3],0,M[K*3+2]);const rt=G.length();G.multiplyScalar(1/Math.max(rt,.001)),V.set(B[K*3],B[K*3+1],B[K*3+2]),V.y<0&&V.negate(),V.multiplyScalar(.25).add(G.multiplyScalar(.75)).add(new I(0,.55+.25*(X/f),0)).normalize(),B[K*3]=V.x,B[K*3+1]=V.y,B[K*3+2]=V.z}}return b.computeBoundingBox(),{geo:b,size:b.boundingBox.getSize(new I),minY:b.boundingBox.min.y}}function GM(s){const t=new se,e=new $e({side:an,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uMoon:{value:s.clone().normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:["uniform float uTime; uniform vec3 uMoon; varying vec3 vDir;","float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }","float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }","float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*n(p); p*=2.03; a*=.5; } return v; }","void main(){"," vec3 d = normalize(vDir); float y = d.y;"," vec3 zen = vec3(0.012,0.010,0.035), mid = vec3(0.05,0.022,0.09), hor = vec3(0.30,0.06,0.13);"," vec3 c = mix(hor, mid, smoothstep(0.0, 0.25, y)); c = mix(c, zen, smoothstep(0.25, 0.9, y));"," if (y < 0.0) c = mix(hor*0.6, vec3(0.02,0.012,0.03), smoothstep(0.0,-0.2,y));"," float md = max(dot(d, uMoon), 0.0);"," c += vec3(0.55,0.07,0.12)*pow(md, 60.0)*1.2 + vec3(0.35,0.05,0.12)*pow(md, 6.0)*0.35 + vec3(0.12,0.02,0.06)*pow(md,2.0)*0.2;"," vec2 sp = d.xz/(abs(y)+0.25);"," float cl = fbm(sp*1.4 + vec2(uTime*0.012, uTime*0.004)); cl = smoothstep(0.48, 0.85, cl) * smoothstep(0.0, 0.18, y);"," vec3 cloudCol = mix(vec3(0.05,0.03,0.08), vec3(0.55,0.12,0.2), pow(md, 4.0));"," vec2 st = d.xz/(y+1.0)*420.0; float s = h(floor(st)); float tw = 0.6+0.4*sin(uTime*2.0 + s*60.0);"," float star = step(0.9965, s) * smoothstep(0.05, 0.3, y) * tw * (1.0-cl);"," c += vec3(0.9,0.85,1.0)*star*1.4;"," c = mix(c, cloudCol, cl*0.85);"," gl_FragColor = vec4(c, 1.0);","}"].join(`
`)}),n=new St(new Xe(1200,48,24),e);n.renderOrder=-10,n.frustumCulled=!1,t.add(n);const i=s.clone().normalize(),r=new fu(new Fl({map:Yy(),fog:!1,depthWrite:!1,color:new Bt(1.6,1.25,1.25)}));r.scale.setScalar(150),r.position.copy(i).multiplyScalar(1e3),r.renderOrder=-9,t.add(r);const o=new fu(new Fl({map:zd("#ff3050"),fog:!1,depthWrite:!1,blending:Gn,opacity:.55}));return o.scale.setScalar(520),o.position.copy(i).multiplyScalar(1010),o.renderOrder=-9,t.add(o),t.userData.update=(a,c)=>{e.uniforms.uTime.value=a,t.position.copy(c)},t}const Jo=s=>new URL("assets/"+s,globalThis.__ASSET_BASE||document.baseURI).href;function WM({title:s,sub:t,tag:e,accent:n="#ff2448",accent2:i="#b24dff",imgUrl:r=null}){const o=document.createElement("canvas");o.width=768,o.height=384;const a=o.getContext("2d"),c=new di(o);c.colorSpace=Ie,c.anisotropy=4;const l=h=>{const u=a.createLinearGradient(0,0,768,384);u.addColorStop(0,"#0d0614"),u.addColorStop(.55,"#1b0a24"),u.addColorStop(1,"#2a0818"),a.fillStyle=u,a.fillRect(0,0,768,384),a.fillStyle="rgba(255,36,72,0.06)";for(let v=-384;v<768;v+=64)a.beginPath(),a.moveTo(v,0),a.lineTo(v+28,0),a.lineTo(v-160,384),a.lineTo(v-188,384),a.closePath(),a.fill();a.strokeStyle=n,a.lineWidth=8,a.strokeRect(12,12,744,360),a.strokeStyle="rgba(255,210,120,0.45)",a.lineWidth=2,a.strokeRect(24,24,720,336);let f=60,d=648;if(h){a.save(),a.beginPath(),a.rect(34,34,316,316),a.clip(),a.drawImage(h,34,34,316,316);const v=a.createLinearGradient(250,0,350,0);v.addColorStop(0,"rgba(13,6,20,0)"),v.addColorStop(1,"rgba(13,6,20,0.85)"),a.fillStyle=v,a.fillRect(34,34,316,316),a.restore(),a.strokeStyle=n,a.lineWidth=4,a.strokeRect(34,34,316,316),f=376,d=356}else a.save(),a.translate(150,192),a.fillStyle=n,a.beginPath(),a.moveTo(0,-24),a.lineTo(-10,-44),a.lineTo(-16,-18),a.bezierCurveTo(-50,-50,-98,-42,-130,-10),a.quadraticCurveTo(-104,-4,-96,18),a.quadraticCurveTo(-78,2,-58,16),a.quadraticCurveTo(-46,0,-32,20),a.quadraticCurveTo(-18,8,0,42),a.quadraticCurveTo(18,8,32,20),a.quadraticCurveTo(46,0,58,16),a.quadraticCurveTo(78,2,96,18),a.quadraticCurveTo(104,-4,130,-10),a.bezierCurveTo(98,-42,50,-50,16,-18),a.lineTo(10,-44),a.closePath(),a.fill(),a.restore(),f=300,d=420;a.fillStyle=n,a.fillRect(f,58,Math.min(240,d),34),a.fillStyle="#fff5f8",a.font="800 18px Inter, system-ui, sans-serif",a.textBaseline="middle",a.fillText(e,f+12,75,d-24),a.fillStyle="#ffffff",a.shadowColor=n,a.shadowBlur=18,a.font="900 50px Cinzel, Georgia, serif",a.fillText(s,f,165,d),a.shadowBlur=0;const p=a.createLinearGradient(f,0,f+d,0);p.addColorStop(0,n),p.addColorStop(1,i),a.fillStyle=p,a.fillRect(f,208,d*.85,5),a.fillStyle="#e8d8f0",a.font="700 26px Inter, system-ui, sans-serif",a.fillText(t,f,256,d),a.fillStyle="#ffd27a",a.font="600 19px Inter, system-ui, sans-serif",a.fillText("★  CRIMSON CATHEDRAL GP  ★",f,318,d),c.needsUpdate=!0};if(l(null),r){const h=new Image;h.crossOrigin="anonymous",h.onload=()=>l(h),h.src=r}return c}function Nc(s,t="#b3122e"){const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d");n.fillStyle="#180610",n.fillRect(0,0,512,128),n.fillStyle=t,n.fillRect(0,10,512,108),n.fillStyle="#14050c",n.fillRect(0,22,512,84),n.strokeStyle="#ffd27a",n.lineWidth=3,n.strokeRect(10,26,492,76),n.fillStyle="#fff5f8",n.font="900 40px Cinzel, Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.shadowColor="#ff2448",n.shadowBlur=12,n.fillText(s,256,65,468);const i=new di(e);return i.colorSpace=Ie,i.anisotropy=4,i}function XM(s,t,e="medium"){const n=new se,i=s.N,r=s.W,o=s.wall,a=(A,F=0)=>{const z=(Math.floor(A*i)%i+i)%i,B=s.pos(z*s.ds,F);return{i:z,x:B.x,y:s.height(z,0,F),z:B.z,h:s.heading(z)}},c=new le({color:1446428,roughness:.45,metalness:.78}),l=new le({color:4998484,roughness:.88,metalness:.05}),h=new le({color:16764768,roughness:.25,metalness:.92,emissive:3809792,emissiveIntensity:.35}),u=new le({color:0,emissive:16720968,emissiveIntensity:2.6}),f=new le({color:0,emissive:11685375,emissiveIntensity:2.3}),d=new le({color:0,emissive:16754760,emissiveIntensity:2.6}),p=[],v=[{u:.085,side:1,title:"EVE",sub:"eve-gothic.github.io",tag:"OFFICIAL SITE",accent:"#ff2448",accent2:"#b24dff",imgUrl:Jo("img/posters/eve_noir.webp")},{u:.195,side:-1,title:"VELVET REBELLION",sub:"SOVEREIGN · LIVE TOUR",tag:"NEW ALBUM",accent:"#d61c4e",accent2:"#ff7096",imgUrl:Jo("img/posters/eve_guitar.webp")},{u:.355,side:1,title:"EVE PODCAST",sub:"CALL EVE · NIGHT STORIES",tag:"LISTEN NOW",accent:"#b24dff",accent2:"#ff2448",imgUrl:Jo("img/posters/eve_mic.webp")},{u:.515,side:-1,title:"NOCTURNE",sub:"GOTHIC RACING EDITION",tag:"EVE KART GP",accent:"#ff2448",accent2:"#ffd27a",imgUrl:null},{u:.845,side:1,title:"CAFÉ NOCTURNE",sub:"BLACK COFFEE & CINNAMON",tag:"OPEN ALL NIGHT",accent:"#ff9a3c",accent2:"#ff2448",imgUrl:null},{u:.945,side:-1,title:"EVE",sub:"@EveGothicAI · IG · FB · X",tag:"FOLLOW EVE",accent:"#ff2448",accent2:"#b24dff",imgUrl:Jo("img/posters/eve_noir.webp")}],g=new Ae(.18,.22,6.2,8),m=new wn(.28,.9,6),T=new ne(8.8,4.6,.35),x=new Ve(8.2,4.1),_=new ne(8.9,.14,.42);for(const A of v){const F=a(A.u,A.side*(o+2.6)),z=new se;z.position.set(F.x,F.y-.15,F.z),z.rotation.y=F.h+Math.PI+A.side*.42;for(const dt of[-3.6,3.6]){const Pt=new St(g,c);Pt.position.set(dt,3.1,0),z.add(Pt);const zt=new St(m,h);zt.position.set(dt,6.65,0),z.add(zt)}const B=new St(T,c);B.position.set(0,4.5,0),z.add(B);const V=WM(A),G=new le({map:V,emissiveMap:V,emissive:16777215,emissiveIntensity:.72,roughness:.45,metalness:.05}),K=new St(x,G);K.position.set(0,4.5,.2),z.add(K);const X=new St(x,G);X.position.set(0,4.5,-.2),X.rotation.y=Math.PI,z.add(X);const rt=new St(_,A.accent==="#b24dff"?f:A.accent==="#ff9a3c"?d:u);rt.position.set(0,6.85,0),z.add(rt);const ot=new St(_,rt.material);ot.position.set(0,2.15,0),z.add(ot),n.add(z)}const b=r+2.6,M=9.2,S=e==="low"?5:7,C=new je({color:16720968,transparent:!0,opacity:.26,side:We,blending:Gn,depthWrite:!1}),y=new je({color:11685375,transparent:!0,opacity:.24,side:We,blending:Gn,depthWrite:!1});for(let A=0;A<S;A++){const F=.542+A/(S-1)*.072,z=a(F,0),B=new se;B.position.set(z.x,z.y-.2,z.z),B.rotation.y=z.h;for(const rt of[-1,1]){const ot=new St(new ne(1.6,M,1.8),l);ot.position.set(rt*(b/2),M/2,0),B.add(ot);const dt=new St(new Ve(1.1,5.2),A%2===0?C:y);if(dt.position.set(rt*(b/2-.84),4.6,0),dt.rotation.y=rt>0?-Math.PI/2:Math.PI/2,B.add(dt),e!=="low"){const zt=new St(new Ve(2.6,9.5),A%2===0?C:y);zt.position.set(rt*(b/2-2.8),3.6,0),zt.rotation.z=rt*.52,zt.rotation.y=Math.PI/2,B.add(zt)}const Pt=new St(new ne(b*.56,1.15,1.3),l);Pt.position.set(rt*(b*.25),M+1.15,0),Pt.rotation.z=rt*-.32,B.add(Pt)}const V=new St(new oo(.65,0),u);V.position.set(0,M+2.4,0),B.add(V);const G=new St(new Ae(.06,.06,2.2,6),c);G.position.set(0,M+.9,0),B.add(G);const K=new St(new on(.9,.08,6,16),c);K.position.set(0,M-.2,0),K.rotation.x=Math.PI/2,B.add(K);const X=new St(new Xe(.32,8,6),d);X.position.set(0,M-.2,0),B.add(X),n.add(B)}{const A=a(.415,-(o+10.5)),F=new se;F.position.set(A.x,A.y-.3,A.z),F.rotation.y=A.h+Math.PI*.52;const z=new St(new ne(18,1.8,10),l);z.position.set(0,.9,0),F.add(z);const B=new St(new ne(18.1,.22,.22),u);B.position.set(0,1.8,5.05),F.add(B);for(const ot of[-8.2,8.2]){const dt=new St(new ne(.7,10.5,.7),c);dt.position.set(ot,6.2,3.8),F.add(dt);const Pt=new St(new ne(2.4,5.2,2.2),new le({color:1051668,roughness:.7}));Pt.position.set(ot*.85,4.4,1.8),F.add(Pt);for(const zt of[3.2,5.2]){const oe=new St(new on(.65,.09,6,16),f);oe.position.set(ot*.85,zt,2.95),F.add(oe)}}const V=new St(new ne(17.4,.7,.7),c);V.position.set(0,11.2,3.8),F.add(V);const G=Nc("VELVET REBELLION","#a60e2a"),K=new St(new Ve(14.5,3.4),new le({map:G,emissiveMap:G,emissive:16777215,emissiveIntensity:.85,roughness:.4}));K.position.set(0,10.8,4.25),F.add(K);const X=new wn(3.2,22,12,1,!0);X.translate(0,-11,0);const rt=[];for(let ot=0;ot<4;ot++){const dt=new St(X,new je({color:ot%2===0?16720968:11685375,transparent:!0,opacity:.14,side:We,blending:Gn,depthWrite:!1}));dt.position.set(-5.4+ot*3.6,11,3.8),F.add(dt),rt.push({mesh:dt,phase:ot*1.4,dir:ot%2===0?1:-1})}p.push(ot=>{for(const dt of rt)dt.mesh.rotation.z=Math.sin(ot*1.3+dt.phase)*.55*dt.dir,dt.mesh.rotation.x=-.38+Math.cos(ot*.9+dt.phase)*.22}),n.add(F)}{const A=a(.965,o+6.5),F=new se;F.position.set(A.x,A.y-.2,A.z),F.rotation.y=A.h-Math.PI/2;const z=new St(new ne(11,6.2,6.5),new le({color:2497060,roughness:.85}));z.position.set(0,3.1,-1.5),F.add(z);for(const K of[-3.2,0,3.2]){const X=new St(new Ve(2.2,2.4),d);X.position.set(K,2.4,1.78),F.add(X)}const B=new St(new ne(11.2,.35,3.2),new le({color:9309990,roughness:.6}));B.position.set(0,4.1,3),B.rotation.x=.22,F.add(B);const V=Nc("CAFÉ NOCTURNE","#7a3410"),G=new St(new Ve(9.6,2.1),new le({map:V,emissiveMap:V,emissive:16777215,emissiveIntensity:.9}));G.position.set(0,5.5,1.82),F.add(G);for(const K of[-3.6,0,3.6]){const X=new St(new Ae(.65,.14,.95,10),c);X.position.set(K,.48,3.4),F.add(X);const rt=new St(new Xe(.16,6,6),d);rt.position.set(K,1.12,3.4),F.add(rt)}n.add(F)}if(t.jump){const A=a(t.jump.u+.008,0),F=new se;F.position.set(A.x,A.y+4.8,A.z),F.rotation.y=A.h;const z=new St(new on(4.6,.24,10,36),u),B=new St(new on(4,.12,8,32),h);F.add(z,B);for(let V=0;V<8;V++){const G=V/8*Math.PI*2,K=new St(new wn(.28,1.1,5),h);K.position.set(Math.cos(G)*5.05,Math.sin(G)*5.05,0),K.rotation.z=G-Math.PI/2,z.add(K)}p.push(V=>{z.rotation.z=V*.65,B.rotation.z=-V*.9}),n.add(F)}const w=[{u:.125,text:"GRAVEYARD SECTOR"},{u:.465,text:"CRIMSON RAMPARTS"},{u:.895,text:"FINAL STRETCH · EVE GP"}];for(const A of w){const F=a(A.u,0),z=new se;z.position.set(F.x,F.y-.15,F.z),z.rotation.y=F.h;for(const K of[-1,1]){const X=new St(new Ae(.22,.26,8.6,8),c);X.position.set(K*(r/2+1.1),4.3,0),z.add(X);const rt=new St(new Ae(.55,.28,.55,8),c);rt.position.set(K*(r/2+1.1),8.65,0),z.add(rt);const ot=new St(new oo(.45,0),d);ot.position.set(K*(r/2+1.1),9.2,0),z.add(ot),p.push(dt=>{ot.scale.y=.85+Math.sin(dt*9+K)*.28,ot.rotation.y=dt*3})}const B=Nc(A.text,"#8e0f28"),V=new le({map:B,emissiveMap:B,emissive:16777215,emissiveIntensity:.55,side:We}),G=new St(new Ve(r+1.2,2.2),V);G.position.set(0,7.2,0),z.add(G),n.add(z)}return{group:n,update(A){for(const F of p)F(A)}}}function qM(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}const ss=(s,t,e)=>{const n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)};function jM(s){s.updateMatrixWorld(!0);const t=[];s.traverse(n=>{n.isMesh&&!n.material.map&&t.push(Ti(n,n.matrixWorld))});const e=fo(t,!1);return e.computeBoundingBox(),{geo:e}}const YM=(s,t)=>t.from<=t.to?s>=t.from&&s<t.to:s>=t.from||s<t.to;async function KM({track:s,def:t,renderer:e,scene:n,quality:i="medium",onProgress:r=()=>{}}){const o=qM(1234),a=new se;n.add(a);const c=s.N,l=s.f,h=s.W,u=s.wall,f=i==="low"?.55:i==="medium"?.8:1;Zy(Xy(),qy());const d=D=>{const O=D/c;return(t.sections.find(U=>YM(O,U))||{type:"moor"}).type};if(t.jump){const D=Math.floor(t.jump.u*c),O=Math.floor(t.jump.len/s.ds);s.jumpRange=[D,D+O],s.jump=U=>{const k=U-D;if(k<0||k>O)return 0;const W=k/O;return t.jump.h*Math.pow(W,1.6)}}const p=[];let v=0,g=1;for(let D=0;D<c;D++){v+=s.ds;const O=d(D);if(v>=(O==="town"?19:O==="graveyard"?30:O==="forest"?46:O==="ramparts"?34:40)){if(v=0,g=-g,s.jumpRange&&D>s.jumpRange[0]-20&&D<s.jumpRange[1]+40)continue;const k=g*(h/2+3.1),W=s.pos(D*s.ds,k);p.push({x:W.x,y:W.y,z:W.z,h:s.heading(D),side:g,i:D,lx:W.x+s.rightX(D)*-g*1,lz:W.z+s.rightZ(D)*-g*1})}}const m=new Bt(1,.55,.25),T=(D,O,U)=>{let k=0,W=0,et=0;for(const xt of p){const kt=D-xt.lx,ye=O-xt.lz,ue=kt*kt+ye*ye;if(ue>240)continue;const fe=Math.pow(1-ue/240,2)*2.5;k+=m.r*fe,W+=m.g*fe,et+=m.b*fe}U[0]=k,U[1]=W,U[2]=et},x=Wy(i==="low"?256:512),_=Math.floor(c/2),b=(D,O,U,k,W,et,xt,kt=0,ye)=>{const ue=[],fe=[],be=[],De=[],fn=[0,0,0],dn=[];for(let nn=0;nn<=_;nn++){const sn=nn*2%c;dn.push(!ye||ye(sn));for(let Un=0;Un<=U;Un++){const xn=D+(O-D)*(Un/U),ni=l.x[sn]+s.rightX(sn)*xn,Ki=l.z[sn]+s.rightZ(sn)*xn,Ba=s.height(sn,0,xn)+kt;ue.push(ni,Ba,Ki),fe.push(xn*W,nn*2*s.ds*k),xt(ni,Ki,xn,sn,fn),be.push(fn[0],fn[1],fn[2])}}for(let nn=0;nn<_;nn++)if(!(!dn[nn]||!dn[nn+1]))for(let sn=0;sn<U;sn++){const Un=nn*(U+1)+sn,xn=Un+1,ni=Un+U+1,Ki=ni+1;O>D?De.push(Un,xn,ni,xn,Ki,ni):De.push(Un,ni,xn,xn,ni,Ki)}const en=new ve;en.setAttribute("position",new Xt(ue,3)),en.setAttribute("uv",new Xt(fe,2)),en.setAttribute("color",new Xt(be,3)),en.setIndex(De),en.computeVertexNormals();const Tn=new St(en,et);return Tn.receiveShadow=!0,a.add(Tn),Tn},M=new le({map:x.map,normalMap:x.normalMap,roughnessMap:x.roughnessMap,roughness:1,metalness:0,vertexColors:!0,envMapIntensity:.55});M.normalScale.set(1.1,1.1);const S=[0,0,0];b(-h/2,h/2,i==="low"?8:14,1/2.6,1/2.6,M,(D,O,U,k,W)=>{T(D,O,S);const xt=.42-ss(h/2-1.5,h/2,Math.abs(U))*.25;W[0]=xt*.9+S[0],W[1]=xt*.9+S[1],W[2]=xt*1.06+S[2]});{const D=document.createElement("canvas");D.width=256,D.height=32;const O=D.getContext("2d");for(let xt=0;xt<16;xt++)for(let kt=0;kt<2;kt++)O.fillStyle=(xt+kt)%2?"#eee":"#111",O.fillRect(xt*16,kt*16,16,16);const U=new di(D);U.colorSpace=Ie;const k=Math.floor(t.startU*c),W=s.pos(k*s.ds,0),et=new St(new Ve(h,2),new le({map:U,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3}));et.rotation.set(-Math.PI/2,0,0),et.rotation.z=s.heading(k)+Math.PI/2,et.position.set(W.x,W.y+.03,W.z),et.receiveShadow=!0,a.add(et),et.rotation.order="YXZ",et.rotation.set(-Math.PI/2,s.heading(k),0)}const C=new le({map:jy(),roughness:.55,vertexColors:!0}),y=D=>Math.abs(l.k[D])>.012;for(const D of[-1,1])b(D*h/2,D*(h/2+1.4),2,1/4,1,C,(O,U,k,W,et)=>{T(O,U,S),et[0]=.75+S[0],et[1]=.75+S[1],et[2]=.75+S[2]},.04,y);const w=new le({map:of(256,[34,30,30]),roughness:.95,vertexColors:!0});w.map.repeat.set(1,1);for(const D of[-1,1])b(D*h/2,D*(u+1.2),4,1/5,1/5,w,(O,U,k,W,et)=>{T(O,U,S),et[0]=.7+S[0],et[1]=.7+S[1],et[2]=.75+S[2]},-.02);r(.2),await new Promise(D=>setTimeout(D,0));const A=D=>{const O=[],U=[],k=[[0,-.6],[0,1],[.15,1.05],[.7,1.05],[.85,1],[.85,-.6]];for(let be=0;be<=_;be++){const De=be*2%c,dn=d(De)==="ramparts"&&D<0?4.2:1,en=s.height(De,0,D*(u+.4));for(const[Tn,nn]of k){const sn=D*(u+.4+Tn),Un=l.x[De]+s.rightX(De)*sn,xn=l.z[De]+s.rightZ(De)*sn;O.push(Un,en+(nn>0?nn*dn:nn),xn)}}const W=k.length;for(let be=0;be<_;be++)for(let De=0;De<W-1;De++){const fn=be*W+De,dn=fn+1,en=fn+W,Tn=en+1;D>0?U.push(fn,en,dn,dn,en,Tn):U.push(fn,dn,en,dn,Tn,en)}const et=new ve;et.setAttribute("position",new Xt(O,3)),et.setIndex(U);const xt=et.toNonIndexed();xt.computeVertexNormals();const kt=xt.attributes.position.count,ye=new Float32Array(kt*3),ue=new Float32Array(kt*4);for(let be=0;be<kt;be++){const De=xt.attributes.position.getX(be),fn=xt.attributes.position.getZ(be);T(De,fn,S),ye[be*3]=.17+S[0]*.55,ye[be*3+1]=.16+S[1]*.55,ye[be*3+2]=.2+S[2]*.55,ue[be*4]=.85,ue[be*4+3]=1}xt.setAttribute("color",new Se(ye,3)),xt.setAttribute("pbr",new Se(ue,4));const fe=new St(xt,Ph());fe.receiveShadow=!0,a.add(fe)};A(-1),A(1);const F=Array.from(l.x),z=Array.from(l.z),B=Math.min(...F)-320,V=Math.max(...F)+320,G=Math.min(...z)-320,K=Math.max(...z)+320,X=i==="low"?110:170,rt=Math.round(X*(K-G)/(V-B)),ot=[];for(let D=0;D<c;D+=6)ot.push(D);const dt=(D,O)=>Math.sin(D*.013+1.3)*Math.cos(O*.011)*.6+Math.sin(D*.031+O*.027)*.3+Math.sin(D*.07-O*.05)*.1,Pt=new Ve(V-B,K-G,X,rt);Pt.rotateX(-Math.PI/2),Pt.translate((B+V)/2,0,(G+K)/2);const zt=Pt.attributes.position,oe=new Float32Array(zt.count*3);for(let D=0;D<zt.count;D++){const O=zt.getX(D),U=zt.getZ(D);let k=1e18,W=0;for(const be of ot){const De=(l.x[be]-O)**2+(l.z[be]-U)**2;De<k&&(k=De,W=be)}const et=Math.sqrt(k),xt=l.y[W]-.35,kt=ss(u+4,u+70,et),ye=dt(O,U)*6+ss(80,300,et)*(18+dt(U,O)*26),ue=Math.min(xt,0)+ye-1+(l.y[W]>4?-l.y[W]*.25*ss(u,u+40,et):0);zt.setY(D,et<u+2?xt-.3:xt+(ue-xt)*kt),T(O,U,S);const fe=.5+.12*dt(O*3,U*3);oe[D*3]=fe*.9+S[0]*.6,oe[D*3+1]=fe*.95+S[1]*.6,oe[D*3+2]=fe*1.05+S[2]*.6}Pt.setAttribute("color",new Se(oe,3)),Pt.computeVertexNormals();const ce=of(256,[30,36,28]);ce.repeat.set((V-B)/12,(K-G)/12);const it=new St(Pt,new le({map:ce,vertexColors:!0,roughness:.95}));it.receiveShadow=!0,a.add(it);const lt=(D,O)=>{let U=1e18,k=0;for(const ue of ot){const fe=(l.x[ue]-D)**2+(l.z[ue]-O)**2;fe<U&&(U=fe,k=ue)}const W=Math.sqrt(U),et=l.y[k]-.35,xt=ss(u+4,u+70,W),kt=dt(D,O)*6+ss(80,300,W)*(18+dt(O,D)*26),ye=Math.min(et,0)+kt-1+(l.y[k]>4?-l.y[k]*.25*ss(u,u+40,W):0);return{y:W<u+2?et-.3:et+(ye-et)*xt,dist:W}};r(.35),await new Promise(D=>setTimeout(D,0));const At=new I(...t.moonDir).normalize(),Ut=GM(At);n.add(Ut),n.fog=new uh(1575970,i==="low"?.0042:.0036);const It=new Dd(6055080,1708054,.5);n.add(It);const Gt=new Vl(13812991,1.55);if(Gt.position.copy(At).multiplyScalar(80),n.add(Gt),n.add(Gt.target),i!=="low"){Gt.castShadow=!0;const D=i==="high"?2048:1024;Gt.shadow.mapSize.set(D,D);const O=Gt.shadow.camera;O.left=-38,O.right=38,O.top=38,O.bottom=-38,O.near=1,O.far=200,Gt.shadow.bias=-6e-4,Gt.shadow.normalBias=.04}const _e=new Vl(9067775,.6);_e.position.set(-At.x,.5,-At.z).multiplyScalar(60),n.add(_e);const N=new pf(160),ct=[],st=[],tt=(D,O,U,k=[1,.6,.3],W=1)=>{ct.push(D,O,U),st.push(k[0]*W,k[1]*W,k[2]*W)};{const D=t.cathedral,{group:O,glass:U}=FM(),k=lt(D.x,D.z).y,W=new Ht().compose(new I(D.x,k-.3,D.z),new tn().setFromEuler(new Nn(0,D.rot,0)),new I(1,1,1));O.updateMatrixWorld(!0),O.traverse(et=>{et.isMesh&&N.addGeo(Ti(et,et.matrixWorld),W)}),a.add(OM(U,W)),tt(D.x,k+22,D.z+5,[1,.25,.4],2.4);for(const et of[-1,1])tt(D.x+et*15.5,k+37,D.z+6,[1,.5,.25],1.2);tt(D.x,k+4,D.z+4,[1,.55,.25],2)}{const D=Math.floor(t.startU*c)-6,O=s.pos(D*s.ds,0),U=vf(h,"EVE · CRIMSON CATHEDRAL");U.position.set(O.x,s.height(D,0,0)-.1,O.z),U.rotation.y=s.heading(D),a.add(U),U.updateMatrixWorld(!0);const k=[];U.traverse(et=>{et.isMesh&&!et.material.map&&k.push(et)});for(const et of k)N.addGeo(Ti(et,et.matrixWorld),new Ht),et.parent.remove(et);const W=new I(s.rightX(D),0,s.rightZ(D));for(const et of[-1,1])tt(O.x+W.x*et*(h/2+.3),O.y+7.4,O.z+W.z*et*(h/2+.3),[1,.55,.25],1.6)}for(const D of t.gates||[]){const O=Math.floor(D*c),U=s.pos(O*s.ds,0),k=vf(h+2,"");k.scale.set(1,1.15,2.2),k.position.set(U.x,s.height(O,0,0)-.1,U.z),k.rotation.y=s.heading(O),k.updateMatrixWorld(!0),k.traverse(W=>{W.isMesh&&!W.material.map&&N.addGeo(Ti(W,W.matrixWorld),new Ht)});for(const W of[-1,1])for(const et of[-1,1]){const xt=s.pos((O+et*2)*s.ds,W*(h/2+.6));tt(xt.x,xt.y+7.4,xt.z,[1,.55,.25],1.4)}}const nt=jM(BM());for(const D of p){const O=D.h+(D.side>0?Math.PI/2:-Math.PI/2)+Math.PI;N.add(nt,D.x,D.y-.05,D.z,O+Math.PI,1),tt(D.lx,D.y+4.66,D.lz,[1,.58,.28],1.25)}r(.45),await new Promise(D=>setTimeout(D,0));const vt=D=>(O,U,k)=>[O*D,U*D,k*D],ut=D=>(O,U,k,W)=>{const et=(O+U+k)/3;return/wood|bark|trunk/i.test(W)?[et*.5,et*.38,et*.34]:[et*.22*D,et*.42*D,et*.4*D]},pt=(D,O,U)=>{const k=(D+O+U)/3;return[(k*.55+D*.25)*.6,(k*.5+O*.2)*.6,(k*.6+U*.3)*.62]},Yt={},Qt=D=>new URL("assets/kit/"+D,globalThis.__ASSET_BASE||document.baseURI).href,L=[["grave/gravestone-cross",{tint:pt}],["grave/gravestone-round",{tint:pt}],["grave/gravestone-decorative",{tint:pt}],["grave/gravestone-broken",{tint:pt}],["grave/gravestone-wide",{tint:pt}],["grave/gravestone-cross-large",{tint:pt}],["grave/crypt-large",{tint:(D,O,U)=>pt(D,O,U).map(k=>k*.55),detail:1}],["grave/crypt",{tint:(D,O,U)=>pt(D,O,U).map(k=>k*.55),detail:1}],["grave/iron-fence",{tint:vt(.35),rough:.5,metal:.6}],["grave/pine-crooked",{tint:ut(.9)}],["grave/pine-fall-crooked",{tint:(D,O,U)=>{const k=(D+O+U)/3;return[k*.35,k*.3,k*.3]}}],["grave/candle-multiple",{emissiveMatch:(D,O,U)=>D>.6&&O>.35&&U<.3}],["grave/lantern-candle",{emissiveMatch:(D,O,U)=>D>.6&&O>.35&&U<.3,tint:vt(.5)}],["grave/pillar-obelisk",{tint:pt}],["grave/cross-column",{tint:pt}],["grave/pumpkin-carved",{emissiveMatch:(D,O,U)=>D>.7&&O>.5&&U<.2}],["grave/rocks-tall",{tint:pt}],["grave/coffin-old",{tint:vt(.6)}],["grave/fire-basket",{emissiveMatch:(D,O,U)=>D>.6&&O>.25&&U<.2}],["nature/tree_pineTallA_detailed",{tint:(D,O,U)=>[D*.2,O*.27,U*.32]}],["nature/tree_pineTallC_detailed",{tint:(D,O,U)=>[D*.2,O*.27,U*.32]}],["nature/rock_tallA",{tint:pt}],["nature/rock_tallE",{tint:pt}],["nature/rock_largeC",{tint:pt}],["nature/stump_old",{tint:vt(.6)}],["nature/mushroom_redTall",{emissiveMatch:(D,O,U,k)=>/mushroom|red/i.test(k)&&D>.3&&O<.2}],["nature/plant_bushLarge",{tint:ut(1)}],["nature/log_large",{tint:vt(.6)}],["castle/tower-hexagon-base",{tint:pt,detail:1}],["castle/tower-hexagon-mid",{tint:pt,detail:1}],["castle/tower-hexagon-top",{tint:pt}],["castle/tower-hexagon-roof",{tint:(D,O,U)=>[D*.5,O*.15,U*.2]}],["castle/flag-banner-long",{tint:(D,O,U)=>[Math.max(D,.4)*.8,O*.15,U*.2]}]];let E=0;await Promise.all(L.map(async([D,O])=>{try{Yt[D.split("/")[1]]=await UM(Qt(D+".glb"),O)}catch(U){console.warn("prop",D,U)}r(.45+.3*(++E/L.length))}));{const D=i==="low"?.75:1,O=i==="low"?7:8;for(let U=0;U<3;U++)Yt["spruce"+U]=yf(11+U*7,{tiers:O,nBase:10,detail:D}),Yt["spruceLo"+U]=yf(11+U*7,{tiers:6,nBase:7,detail:D})}const Y=(D,O)=>O/Math.max(.01,D.size.y),Z=(D,O,U)=>{const k=s.project(D,O,-1);return Math.abs(k.d)>u+U},ft=new pf(160),$=(D,O,U,k,W=o()*Math.PI*2,et=.05)=>{D.startsWith("spruce")&&Z(O,U,22)&&(D=D.replace("spruce","spruceLo"));const xt=Yt[D];if(!xt)return!1;const kt=lt(O,U);return(D.startsWith("spruce")?ft:N).add(xt,O,kt.y-et,U,W,Y(xt,k)),!0},bt=(D,O)=>({x:l.x[D]+s.rightX(D)*O,z:l.z[D]+s.rightZ(D)*O});for(let D=0;D<c;D+=2){const O=d(D);for(const U of[-1,1])if(O==="graveyard"){if(o()<.42*f){const k=U*(u+2.5+o()*26),W=bt(D,k);Z(W.x,W.z,1.5)&&$(["gravestone-cross","gravestone-round","gravestone-decorative","gravestone-broken","gravestone-wide","gravestone-cross-large"][Math.floor(o()*6)],W.x,W.z,1.2+o()*.9,s.heading(D)+(o()-.5)*.6+(U>0?-Math.PI/2:Math.PI/2))}if(D%8===0){const k=bt(D,U*(u+1)),W=Yt["iron-fence"];W&&(lt(k.x,k.z),N.add(W,k.x,s.height(D,0,U*(u+1))+1,k.z,s.heading(D)+Math.PI/2,new I(s.ds*8/W.size.x*1.02,1.9,1.6)))}if(o()<.03*f){const k=bt(D,U*(u+12+o()*22));Z(k.x,k.z,6)&&$(o()<.5?"crypt-large":"crypt",k.x,k.z,6+o()*3,s.heading(D)+(U>0?-Math.PI/2:Math.PI/2))}if(o()<.05*f){const k=bt(D,U*(u+2+o()*10));if(Z(k.x,k.z,1)){$("candle-multiple",k.x,k.z,.6);const W=lt(k.x,k.z);tt(k.x,W.y+.5,k.z,[1,.6,.25],.5)}}if(o()<.06*f){const k=bt(D,U*(u+8+o()*40));Z(k.x,k.z,4)&&$(o()<.6?"pine-crooked":"pine-fall-crooked",k.x,k.z,9+o()*6)}if(o()<.012){const k=bt(D,U*(u+3+o()*6));if(Z(k.x,k.z,1)){$("pumpkin-carved",k.x,k.z,.9);const W=lt(k.x,k.z);tt(k.x,W.y+.5,k.z,[1,.5,.1],.7)}}if(o()<.02){const k=bt(D,U*(u+4+o()*20));Z(k.x,k.z,2)&&$(o()<.5?"pillar-obelisk":"cross-column",k.x,k.z,3+o()*2)}}else if(O==="forest"||O==="moor"){const k=O==="forest"?.55:.12;for(let W=0;W<2;W++)if(o()<k*f){const et=U*(u+2.5+Math.pow(o(),1.6)*60),xt=bt(D,et);Z(xt.x,xt.z,2)&&$(["spruce0","spruce1","spruce2","spruce0","pine-crooked","spruce1","spruce2"][Math.floor(o()*7)],xt.x,xt.z,10+o()*9)}if(o()<.08*f){const W=bt(D,U*(u+2+o()*18));Z(W.x,W.z,1.5)&&$(["rock_tallA","rock_tallE","rock_largeC","stump_old","log_large","plant_bushLarge"][Math.floor(o()*6)],W.x,W.z,1+o()*2.5)}if(O==="forest"&&o()<.05*f){const W=bt(D,U*(u+1.5+o()*6));if(Z(W.x,W.z,.8)){$("mushroom_redTall",W.x,W.z,.8+o()*.6);const et=lt(W.x,W.z);tt(W.x,et.y+.6,W.z,[.8,.2,1],.55)}}if(O==="moor"&&o()<.05*f){const W=bt(D,U*(u+3+o()*30));Z(W.x,W.z,1.5)&&$(["gravestone-broken","rocks-tall","gravestone-round"][Math.floor(o()*3)],W.x,W.z,1.2+o())}}else if(O==="town"){if(D%14===0&&o()<.92){const k=U*(u+8+o()*3),W=bt(D,k),et=t.cathedral;if(Math.hypot(W.x-et.x,W.z-(et.z-25))<62||!Z(W.x,W.z,4))continue;const xt=8+o()*6,kt=xf(o,8+o()*3,8+o()*3,xt),ye=lt(W.x,W.z);if(kt.position.set(W.x,ye.y-.2,W.z),kt.rotation.y=s.heading(D)+(U>0?-Math.PI/2:Math.PI/2),kt.updateMatrixWorld(!0),kt.traverse(ue=>{ue.isMesh&&N.addGeo(Ti(ue,ue.matrixWorld),new Ht)}),kt.traverse(ue=>{if(ue.isMesh&&ue.userData.glow){const fe=new I;ue.getWorldPosition(fe),tt(fe.x,fe.y,fe.z,[1,.55,.25],.55)}}),o()<.6*f){const ue=bt(D,U*(u+22+o()*6));if(Z(ue.x,ue.z,14)&&Math.hypot(ue.x-et.x,ue.z-(et.z-25))>62){const fe=xf(o,9,9,10+o()*6),be=lt(ue.x,ue.z);fe.position.set(ue.x,be.y-.2,ue.z),fe.rotation.y=kt.rotation.y,fe.updateMatrixWorld(!0),fe.traverse(De=>{De.isMesh&&N.addGeo(Ti(De,De.matrixWorld),new Ht)})}}}}else if(O==="ramparts"){if(U<0&&D%60===0){const k=bt(D,U*(u+4)),W=zM(14+o()*6),et=s.height(D,0,U*(u+1));W.position.set(k.x,et-1,k.z),W.rotation.y=s.heading(D),W.updateMatrixWorld(!0),W.traverse(xt=>{xt.isMesh&&N.addGeo(Ti(xt,xt.matrixWorld),new Ht)}),tt(k.x,et+9,k.z,[1,.55,.25],.9)}if(U<0&&D%4===0){const k=bt(D,U*(u+.8)),W=new ne(.85,1,s.ds*2.2),et=new St(W,Jt.stone);et.position.set(k.x,s.height(D,0,U*(u+.4))+4.4+.5,k.z),et.rotation.y=s.heading(D),et.updateMatrixWorld(!0),N.addGeo(Ti(et,et.matrixWorld),new Ht)}if(U>0&&o()<.08*f){const k=bt(D,U*(u+6+o()*40));Z(k.x,k.z,3)&&$(["spruce0","spruce1","spruce2","pine-crooked"][Math.floor(o()*4)],k.x,k.z,8+o()*8)}}}{const D=kM(),O=[];for(let U=0;U<c;U+=24){if(d(U)!=="ramparts")continue;const k=bt(U,-(u+0)),W=new Ve(1.6,4),et=new Ht().compose(new I(k.x,s.height(U,0,-u)+2.6,k.z),new tn().setFromEuler(new Nn(0,s.heading(U)+Math.PI/2,0)),new I(1,1,1));W.applyMatrix4(et),O.push(W)}if(O.length){const U=new St(fo(O),new le({map:D,transparent:!0,alphaTest:.5,side:We,roughness:.9,emissive:3342344}));a.add(U)}}{const D=(B+V)/2,O=(G+K)/2,U=Math.max(V-B,K-G)*.75,k=new Ae(U,U,1,96,1,!0),W=k.attributes.position;for(let xt=0;xt<W.count;xt++)if(W.getY(xt)>0){const kt=Math.atan2(W.getZ(xt),W.getX(xt));W.setY(xt,40+55*Math.abs(Math.sin(kt*3.1))*(.5+.5*Math.sin(kt*7.3+1))+20*Math.sin(kt*17))}else W.setY(xt,-20);k.computeVertexNormals();const et=new St(k,new je({color:1182232,side:an,fog:!1}));et.position.set(D,0,O),et.renderOrder=-5,a.add(et)}N.build(a,{castShadow:!1}),ft.build(a,{castShadow:!1,material:Jy()}),r(.85),await new Promise(D=>setTimeout(D,0));const yt=new ve;yt.setAttribute("position",new Xt(ct,3)),yt.setAttribute("color",new Xt(st,3));const Dt=new Zs(yt,new Ks({map:zd("#ffffff"),size:1.7,sizeAttenuation:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Gn,opacity:.75,fog:!1}));Dt.frustumCulled=!1,a.add(Dt);const Nt=new ve;Nt.setAttribute("position",new Xt([0,0,.4,-1.2,.1,-.1,0,0,-.3,0,0,.4,0,0,-.3,1.2,.1,-.1,0,0,.4,-.5,0,-.3,0,0,-.3,0,0,.4,0,0,-.3,.5,0,-.3],3));const mt=new je({color:328455,side:We}),Et={uTime:{value:0}};mt.onBeforeCompile=D=>{D.uniforms.uTime=Et.uTime,D.vertexShader=`uniform float uTime;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += abs(position.x) * sin(uTime*16.0 + float(gl_InstanceID)*1.7) * 0.9;`)};const Wt=i==="low"?14:30,Ft=new mh(Nt,mt,Wt);Ft.frustumCulled=!1,a.add(Ft);const wt=Array.from({length:Wt},(D,O)=>({r:20+o()*40,h:40+o()*40,sp:.2+o()*.35,ph:o()*6.28,cx:t.cathedral.x+(o()-.5)*30,cz:t.cathedral.z-30+(o()-.5)*30,s:.9+o()*.8})),te=new Re;let H=null;if(i!=="low"){const O=new Float32Array(1500),U=new Float32Array(500*3),k=new Float32Array(500);for(let kt=0;kt<500;kt++){const ye=Math.floor(o()*c),ue=bt(ye,(o()-.5)*2*(u+25));O[kt*3]=ue.x,O[kt*3+1]=l.y[ye]+.5+o()*6,O[kt*3+2]=ue.z;const fe=d(ye)==="forest";U[kt*3]=fe?.7:1,U[kt*3+1]=fe?.3:.45,U[kt*3+2]=fe?1:.2,k[kt]=o()*100}const W=new ve;W.setAttribute("position",new Se(O,3)),W.setAttribute("color",new Se(U,3)),W.setAttribute("seed",new Se(k,1));const et=new Ks({map:Ma(),size:.16,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Gn}),xt={uTime:{value:0}};et.onBeforeCompile=kt=>{kt.uniforms.uTime=xt.uTime,kt.vertexShader=`uniform float uTime; attribute float seed;
`+kt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += vec3(sin(uTime*0.5+seed)*1.5, sin(uTime*0.8+seed*1.3)*0.8, cos(uTime*0.4+seed)*1.5);`)},H=new Zs(W,et),H.userData.u=xt,H.frustumCulled=!1,a.add(H)}let gt=null;if(i==="high"||i==="medium"){const D=i==="high"?70:40,O=[];for(let k=0;k<D;k++){let W;do W=Math.floor(o()*c);while(!["graveyard","forest","moor"].includes(d(W)));const et=bt(W,(o()<.5?-1:1)*(u+2+o()*18));O.push(et.x,l.y[W]+1.2,et.z)}const U=new ve;U.setAttribute("position",new Xt(O,3)),gt=new Zs(U,new Ks({map:Ma(),size:26,sizeAttenuation:!0,color:6965888,transparent:!0,opacity:.16,depthWrite:!1})),gt.frustumCulled=!1,a.add(gt)}const Mt=XM(s,t,i);return a.add(Mt.group),r(1),{root:a,moonLight:Gt,moonDir:At,lamps:p,sky:Ut,update(D,O,U){Ut.userData.update(D,O),Mt.update(D),Et.uTime.value=D;for(let k=0;k<Wt;k++){const W=wt[k],et=D*W.sp+W.ph;te.position.set(W.cx+Math.cos(et)*W.r,W.h+Math.sin(et*2.3)*4,W.cz+Math.sin(et)*W.r),te.rotation.set(0,-et,Math.sin(et*3)*.3),te.scale.setScalar(W.s),te.updateMatrix(),Ft.setMatrixAt(k,te.matrix)}Ft.instanceMatrix.needsUpdate=!0,H&&(H.userData.u.uTime.value=D),U&&(Gt.target.position.copy(U),Gt.position.copy(U).addScaledVector(At,90))}}}const ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _r{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ZM=new La(-1,1,1,-1,0,1);class JM extends ve{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const $M=new JM;class Ih{constructor(t){this._mesh=new St($M,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ZM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Wd extends _r{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof $e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=eo.clone(t.uniforms),this.material=new $e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ih(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Mf extends _r{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class QM extends _r{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class t1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ht);this._width=n.width,this._height=n.height,e=new Xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wd(ha),this.copyPass.material.blending=Pi,this.clock=new Y0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Mf!==void 0&&(o instanceof Mf?n=!0:o instanceof QM&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class e1 extends _r{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Bt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const n1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class hr extends _r{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new Bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xn(r,o,{type:li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Xn(r,o,{type:li});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Xn(r,o,{type:li});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=n1;this.highPassUniforms=eo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=eo.clone(ha.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Bt,this._oldClearAlpha=1,this._basic=new je,this._fsQuad=new Ih(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=hr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=hr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new $e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new $e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}hr.BlurDirectionX=new ht(1,0);hr.BlurDirectionY=new ht(0,1);const $o={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class i1 extends _r{constructor(){super(),this.uniforms=eo.clone($o.uniforms),this.material=new T0({name:$o.name,uniforms:this.uniforms,vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader}),this._fsQuad=new Ih(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ge.getTransfer(this._outputColorSpace)===we&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===eh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}ie.opaque_fragment.includes("EVE_GUARD")||(ie.opaque_fragment=`// EVE_GUARD
outgoingLight = min(outgoingLight, vec3(4.0));
if (any(isnan(outgoingLight))) outgoingLight = vec3(0.0);
`+ie.opaque_fragment);const s1={uniforms:{tDiffuse:{value:null},uVig:{value:.9},uBoost:{value:0},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:["uniform sampler2D tDiffuse; uniform float uVig; uniform float uBoost; uniform float uTime; varying vec2 vUv;","void main(){"," vec2 c = vUv - 0.5; float r = length(c);"," vec2 uv = vUv - c * uBoost * 0.035 * r;"," vec3 col = texture2D(tDiffuse, uv).rgb;"," if (uBoost > 0.01) { col = mix(col, (texture2D(tDiffuse, uv - c*0.02*uBoost).rgb + texture2D(tDiffuse, uv - c*0.04*uBoost).rgb)*0.5, 0.5*uBoost*smoothstep(0.2,0.6,r)); }"," col *= mix(1.0, smoothstep(0.95, 0.25, r), uVig);"," col = mix(col, col*vec3(1.05,0.97,1.08), 0.25);"," gl_FragColor = vec4(col, 1.0);","}"].join(`
`)};function r1(s,t){const e=new ky({canvas:s,antialias:t!=="high"?t==="medium":!0,powerPreference:"high-performance",stencil:!1});return e.outputColorSpace=Ie,e.toneMapping=eh,e.toneMappingExposure=1.15,e.shadowMap.enabled=t!=="low",e.shadowMap.type=Bf,e}function o1(s){try{return s.capabilities.isWebGL2?!!s.extensions.has("EXT_color_buffer_float"):!!s.extensions.has("EXT_color_buffer_half_float")}catch{return!1}}class a1{constructor(t,e,n,i){if(this.r=t,this.scene=e,this.camera=n,this.q=i,i!=="low"&&!o1(t)&&(i="low",this.q="low",this.fallback="no-half-float"),this.dpr=Math.min(i==="low"?1:i==="medium"?1.3:1.75,devicePixelRatio),t.setPixelRatio(this.dpr),i!=="low"){const r=new Xn(1,1,{type:li,samples:i==="high"?4:0});this.composer=new t1(t,r),this.composer.addPass(new e1(e,n)),this.bloom=new hr(new ht(256,256),i==="high"?.85:.75,.55,.82),this.composer.addPass(this.bloom),this.composer.addPass(new i1),this.grade=new Wd(s1),this.composer.addPass(this.grade)}this.resize()}resize(){const t=innerWidth,e=innerHeight;this.r.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.composer&&(this.composer.setPixelRatio(this.dpr),this.composer.setSize(t,e),this.q==="medium"&&(this.bloom.resolution.set(t/2,e/2),this.bloom.setSize(Math.floor(t*this.dpr/2),Math.floor(e*this.dpr/2))))}render(t=0,e=0){const n=this.r;if(!n.getContext().isContextLost())if(this.composer)this.grade.uniforms.uBoost.value=t,this.composer.render(),n.setRenderTarget(null);else{n.setRenderTarget(null);const i=n.domElement;n.setViewport(0,0,i.width/n.getPixelRatio(),i.height/n.getPixelRatio()),n.setScissorTest(!1),n.render(this.scene,this.camera)}}renderDirect(t,e){const n=this.r;n.getContext().isContextLost()||(n.setRenderTarget(null),n.setScissorTest(!1),n.render(t,e))}dispose(){if(this.composer){for(const t of this.composer.passes)t.dispose?.();this.composer.renderTarget1?.dispose(),this.composer.renderTarget2?.dispose(),this.composer.dispose?.(),this.composer=null}}}let jl=!0;function c1(s){jl=s!=="low"}const Li=new Map;function vs(s,{metal:t=.55,rough:e=.32,clear:n=1,sheen:i}={}){const r="p"+s+t+e+n+jl;if(Li.has(r))return Li.get(r);const o=jl?new ti({color:s,metalness:t,roughness:e,clearcoat:n,clearcoatRoughness:.08,envMapIntensity:1.2}):new le({color:s,metalness:t,roughness:Math.max(.2,e-.05),envMapIntensity:1.3});return Li.set(r,o),o}function Qe(s,t=.6,e=0,n={}){const i="s"+s+t+e+JSON.stringify(n);if(Li.has(i))return Li.get(i);const r=new le({color:s,roughness:t,metalness:e,...n});return Li.set(i,r),r}function ao(s,t=2.5){const e="g"+s+t;if(Li.has(e))return Li.get(e);const n=new le({color:0,emissive:s,emissiveIntensity:t,roughness:.4});return Li.set(e,n),n}const Mn=()=>Qe(12104900,.34,1,{envMapIntensity:1.4}),l1=()=>Qe(1315350,.85,0),Qo=()=>Qe(1710112,.45,.3),ii={fr:.27,rr:.32,track:.66,fz:.82,rz:-.78};function Sf(s,t){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256),n.fillStyle=t,n.strokeStyle=t,n.lineJoin="round",s==="bat"?(n.translate(128,132),n.beginPath(),n.moveTo(0,-18),n.lineTo(-8,-34),n.lineTo(-12,-14),n.bezierCurveTo(-40,-40,-80,-36,-112,-10),n.quadraticCurveTo(-90,-6,-84,14),n.quadraticCurveTo(-70,0,-54,10),n.quadraticCurveTo(-44,-2,-30,14),n.quadraticCurveTo(-18,6,0,34),n.quadraticCurveTo(18,6,30,14),n.quadraticCurveTo(44,-2,54,10),n.quadraticCurveTo(70,0,84,14),n.quadraticCurveTo(90,-6,112,-10),n.bezierCurveTo(80,-36,40,-40,12,-14),n.lineTo(8,-34),n.closePath(),n.fill()):(n.font="bold 150px Georgia",n.textAlign="center",n.textBaseline="middle",n.fillText(s,128,140));const i=new di(e);return i.colorSpace=Ie,i.anisotropy=4,i}function h1(s,t,e,n){const i=new se,r=[],o=t/2,a=s*.62;r.push([a,-o*.92]);for(let p=0;p<=10;p++){const v=-Math.PI/2+p/10*Math.PI;r.push([s-.05+Math.cos(v)*.05,Math.sin(v)*o])}r.push([a,o*.92]);const c=mf(r.map(([p,v])=>[p,v]),36);at(c,l1(),i,null,[0,0,Math.PI/2]);for(const p of[-.32,0,.32])at(new on(s-.002,.008,4,40),Qe(591882,.95),i,[p*o,0,0],[0,Math.PI/2,0]);const l=vs(e.rim??e.accent,{metal:.85,rough:.25,clear:.6}),h=mf([[.001,.02],[a*.95,.005],[a*1.02,-.03],[a*.98,-o*.85]],32);at(h,l,i,[o*.55*1,0,0],[0,0,-Math.PI/2]);const f=[],d=e.rimStyle==="disc"?0:5;if(d){for(let p=0;p<d*2;p++){const v=p/(d*2)*Math.PI*2+Math.PI/2,g=p%2?a*.32:a*.9;f.push([Math.cos(v)*g,Math.sin(v)*g])}at(Gr(f,.03,.012,2),Mn(),i,[o*.62,0,0],[0,Math.PI/2,0])}else at(new Ae(a*.85,a*.85,.03,28),Mn(),i,[o*.6,0,0],[0,0,Math.PI/2]);return at(new Ae(a*.2,a*.24,.05,16),Qe(1118481,.3,.8),i,[o*.68,0,0],[0,0,Math.PI/2]),at(new Ae(a*.1,a*.1,.06,12),ao(e.glow,2.2),i,[o*.7,0,0],[0,0,Math.PI/2]),i}function u1(s,t){const e=new mi;e.moveTo(0,t*.5),e.bezierCurveTo(s*.25,t*1.05,s*.6,t*1.1,s*.92,t*1.35),e.lineTo(s,t*1.55),e.lineTo(s*.97,t*1.05);const n=[.97,.74,.5,.26,.04];for(let i=0;i<n.length-1;i++){const r=n[i]*s,o=n[i+1]*s,a=t*(.55-i*.06);e.quadraticCurveTo((r+o)/2,t*.1+i*t*.08-a*.15,o,t*(.32+i*.03))}return e.lineTo(0,t*.3),e.closePath(),e}function Xd(s){const t=new se;t.name="kart";const e=new se;e.name="body",e.userData.keep=!0,t.add(e);const n=vs(s.paint,{metal:.6,rough:.28}),i=vs(s.accent,{metal:.7,rough:.25}),r=vs(s.accent2??s.accent,{metal:.5,rough:.35}),o=ao(s.glow,3),a=ao(s.glow2??s.glow,2.6);at(Wi(Xi([{z:1.05,w:.18,h:.03,y:.15,n:4},{z:.6,w:.52,h:.04,y:.14,n:5},{z:-.6,w:.58,h:.04,y:.14,n:5},{z:-1.1,w:.5,h:.04,y:.16,n:5}],5),24),Qo(),e);const c=s.nose==="gothic";at(Wi(Xi([{z:1.32,w:c?.03:.12,h:.035,y:.26,n:2.4,top:0},{z:1.18,w:c?.13:.2,h:.07,y:.27,n:2.6,top:.2},{z:.95,w:.27,h:.11,y:.3,n:2.8,top:.35},{z:.62,w:.36,h:.15,y:.33,n:3.2,top:.4},{z:.3,w:.42,h:.18,y:.35,n:3.4,top:.35},{z:.08,w:.44,h:.13,y:.31,n:3.6,top:.1},{z:-.35,w:.44,h:.08,y:.25,n:4,top:0},{z:-.62,w:.42,h:.1,y:.27,n:4,top:.1},{z:-.9,w:.36,h:.16,y:.34,n:3.2,top:.2},{z:-1.14,w:.26,h:.12,y:.33,n:2.8,top:.1},{z:-1.22,w:.12,h:.06,y:.31,n:2.4,top:0}],5),36),n,e),at(Wi(Xi([{z:1.25,w:.012,h:.012,y:.3,n:2},{z:.95,w:.035,h:.035,y:.41,n:2},{z:.62,w:.045,h:.04,y:.5,n:2},{z:.32,w:.03,h:.03,y:.555,n:2}],6),12),i,e);const h=new se;e.add(h),at(Wi(Xi([{z:.55,w:.05,h:.05,y:.27,n:2.5},{z:.38,w:.12,h:.1,y:.28,n:3},{z:0,w:.15,h:.12,y:.29,n:3.4,top:.15},{z:-.45,w:.14,h:.11,y:.29,n:3.4},{z:-.68,w:.08,h:.07,y:.27,n:3}],5),24),r,h,[.5,0,0]),at(new on(.075,.018,8,20),Mn(),h,[.5,.29,.39],[0,0,0],[1.4,1,1]),at(new gs(.07,20),a,h,[.5,.29,.385],[0,Math.PI,0],[1.4,1,1]);const u=h.clone();u.scale.x=-1,e.add(u);for(const b of[1,-1])at(Ei([[.05*b,.3,1.24],[.22*b,.36,.95],[.36*b,.42,.55],[.43*b,.42,.2],[.45*b,.33,-.3],[.41*b,.38,-.85],[.25*b,.4,-1.14]],.012,48,6),o,e);for(const b of[1,-1]){const M=Gr([[0,0],[.13,.035],[.16,.07],[.03,.05]],.02,.006,4),S=at(M,o,e,[b*.11,.34,1.07],[-.25,b*.55,b*-.12]);b<0&&(S.scale.x=-1)}if(s.emblem){const b=new St(new Ve(.34,.34),new le({map:Sf(s.emblem,"#ffffff"),transparent:!0,emissive:s.glow,emissiveMap:Sf(s.emblem,"#ffffff"),emissiveIntensity:1.6,color:0,roughness:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));b.position.set(0,.425,.8),b.rotation.set(-Math.PI/2+.38,0,0),e.add(b)}at(Wi(Xi([{z:1.36,w:.62,h:.012,y:.16,n:6},{z:1.2,w:.7,h:.025,y:.17,n:6},{z:1.06,w:.66,h:.012,y:.19,n:6}],4),20),i,e);for(const b of[1,-1])at(Gr([[0,0],[.32,0],[.26,.12],[.1,.24],[.02,.1]],.025,.008,4),n,e,[b*.7,.13,1.04],[0,-Math.PI/2,0]);at(Ei([[-.62,.22,-1.2],[-.5,.24,-1.32],[.5,.24,-1.32],[.62,.22,-1.2]],.03,30,8),Mn(),e);const f=Qe(s.seat??3805006,.85,0),d=new mi;d.moveTo(-.24,0),d.lineTo(-.24,.22),d.quadraticCurveTo(-.22,.4,0,.5),d.quadraticCurveTo(.22,.4,.24,.22),d.lineTo(.24,0),d.closePath(),at(Wr(d,.08,.03,18),f,e,[0,.3,-.5],[-.22,0,0]),at(Wr(d,.05,.015,18),i,e,[0,.29,-.56],[-.22,0,0],[1.12,1.06,1]),at(Wi(Xi([{z:0,w:.22,h:.04,y:.3,n:4},{z:-.2,w:.25,h:.06,y:.31,n:4},{z:-.45,w:.24,h:.05,y:.31,n:4}],4),16),f,e);const p=new se;p.name="steer",p.userData.keep=!0,p.position.set(0,.62,.3),p.rotation.x=-.9,e.add(p),at(new on(.15,.022,10,32),Qe(1118228,.5),p),at(new Ae(.035,.035,.03,12),o,p,[0,0,0],[Math.PI/2,0,0]);for(const b of[0,2.1,4.2])at(new ne(.02,.15,.015),Mn(),p,[Math.sin(b)*.075,Math.cos(b)*.075,0],[0,0,-b]);at(new Ae(.02,.025,.3,8),Mn(),e,[0,.52,.42],[-.9+Math.PI/2,0,0]),e.userData.steer=p;const v=new se;v.position.set(0,.42,-.95),e.add(v),at(new ne(.36,.14,.22),Qe(1907234,.4,.8),v);for(let b=0;b<5;b++)at(new ne(.4,.012,.24),Mn(),v,[0,-.05+b*.03,0]);const g=[];for(const b of[1,-1]){const M=new se;M.position.set(b*.2,.47,-1.18),M.rotation.x=-.55,e.add(M),at(new Ae(.05,.04,.32,16,1,!0),Mn(),M,[0,0,0],[Math.PI/2,0,0]),at(new on(.05,.012,8,18),Mn(),M,[0,0,-.16]),at(new gs(.045,16),a,M,[0,0,-.14],[0,Math.PI,0]);const S=new Re;S.position.set(0,0,-.2),M.add(S),g.push(S)}t.userData.exhausts=g;const m=new se;m.position.set(0,.76,-1.27),e.add(m);for(const b of[1,-1])at(new Ae(.016,.022,.3,8),Mn(),m,[b*.14,-.15,.04],[.2,0,b*-.12]);if(s.spoiler==="batwing"){const b=u1(.8,.25);for(const M of[1,-1]){const S=at(Wr(b,.03,.01,10),r,m,[M*.05,-.1,0],[-.45,0,M*.06]);M<0&&(S.scale.x=-1);const C=new se;S.add(C);const y=o;for(const w of[.26,.5,.74])at(Ei([[.02,.17,.025],[w*.8,.25*1.12,.025]],.008,6,5),y,C);at(Ei([[0,.13,.025],[.2,.26,.025],[.48,.275,.025],[.74,.33,.025],[.8,.385,.025]],.011,24,5),y,C)}at(Gr([[0,-.05],[.07,0],[.05,.09],[0,.14],[-.05,.09],[-.07,0]],.07,.015,6),i,m,[0,-.06,0],[-.45,0,0]),at(new Xe(.026,12,8),o,m,[0,-.02,.06])}else{at(Wi(Xi([{z:.12,w:.62,h:.01,y:0,n:6},{z:0,w:.64,h:.03,y:.02,n:6},{z:-.12,w:.62,h:.012,y:.05,n:6}],4),18),i,m);for(const b of[1,-1])at(new ne(.02,.16,.3),n,m,[b*.64,0,0])}const T=[],x=(b,M,S,C)=>{const y=new se;y.position.set(b,S,M),t.add(y);const w=h1(S,C?.22:.3,s,C);b<0&&(w.scale.x=-1),w.userData.keep=!0,y.add(w),T.push({piv:y,w,r:S,front:C}),at(new Ae(.02,.02,Math.abs(b)-.3,6),Mn(),t,[b/2+Math.sign(b)*.15,S,M],[0,0,Math.PI/2])};x(ii.track,ii.fz,ii.fr,!0),x(-.66,ii.fz,ii.fr,!0),x(ii.track+.04,ii.rz,ii.rr,!1),x(-.66-.04,ii.rz,ii.rr,!1),t.userData.wheels=T,t.userData.body=e;for(const b of[1,-1]){const M=[[.3*b,.5,.36],[.4*b,.46,.12],[.44*b,.4,-.12],[.44*b,.35,-.38],[.41*b,.37,-.62]];at(Ei(M,.014,40,6),Mn(),e);for(let S=0;S<7;S++){const C=S/6,y=Math.min(3,Math.floor(C*4)),w=C*4-y,A=M[y],F=M[y+1];at(new Xe(.011,6,4),Mn(),e,[A[0]+(F[0]-A[0])*w,A[1]+(F[1]-A[1])*w+.012,A[2]+(F[2]-A[2])*w])}at(new ne(.04,.05,1.5),Qo(),e,[.5*b,.17,-.1]),at(Ei([[.47*b,.135,.62],[.52*b,.135,.1],[.52*b,.135,-.5],[.47*b,.14,-.9]],.009,24,5),a,e),at(Ei([[.05*b,.5,-.86],[.13*b,.56,-.9],[.16*b,.52,-1],[.12*b,.5,-1.08]],.008,20,5),o,e);for(let S=0;S<3;S++)at(new ne(.012,.08,.22),Qo(),e,[b*(.08+S*.11),.19,-1.16])}{const b=new se;b.position.set(0,.5,.45),b.rotation.x=.5,e.add(b),at(new ne(.34,.08,.06),Qo(),b);for(const M of[-1,0,1])at(new on(M?.03:.036,.006,6,16),Mn(),b,[M*.1,.01,-.032]),at(new gs(M?.027:.032,16),M?a:o,b,[M*.1,.01,-.031],[0,Math.PI,0])}if(s.emblem&&s.underglow!==!1){const b=document.createElement("canvas");b.width=b.height=64;const M=b.getContext("2d"),S=M.createRadialGradient(32,32,2,32,32,32);S.addColorStop(0,"rgba(255,255,255,0.9)"),S.addColorStop(.5,"rgba(255,255,255,0.35)"),S.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=S,M.fillRect(0,0,64,64);const C=new St(new Ve(1.5,2.9),new je({map:new di(b),color:s.glow,transparent:!0,opacity:.55,depthWrite:!1,blending:Gn}));C.rotation.x=-Math.PI/2,C.position.y=.03,C.renderOrder=1,C.name="underglow",t.add(C)}const _=new Re;return _.position.set(0,.36,-.28),e.add(_),t.userData.seat=_,t}function qd(s,{speed:t=0,steer:e=0,dt:n=.016,roll:i=0,pitch:r=0}){const o=s.userData;for(const a of o.wheels)a.w.rotation.x+=t/a.r*n,a.front&&(a.piv.rotation.y=e*.45);o.body.userData.steer&&(o.body.userData.steer.rotation.z=-e*1.2),o.body.rotation.z=i,o.body.rotation.x=r}function f1(s,t,e){const n=new se;return n.name="torso",n.userData.keep=!0,s.add(n),n.rotation.x=-.18,at(Wi(Xi([{z:0,w:.15,h:.11,y:.02,n:2.6},{z:0,w:.17,h:.12,y:.14,n:2.6},{z:0,w:.2,h:.12,y:.3,n:2.8},{z:0,w:.14,h:.09,y:.4,n:2.4}].map((i,r)=>({...i,z:i.y,y:0})),5),24),t,n,[0,0,0],[-Math.PI/2,0,0]),n}function ta(s,t,e,n,i,r){const o=new I(...t),a=new I(...e),c=o.distanceTo(a),l=new _h((n+i)/2,c,6,12),h=at(l,r,s);return h.position.copy(o).add(a).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new I(0,1,0),a.clone().sub(o).normalize()),h}function d1(s,t,e,n,i,r,o){const a=[.13,.28,.5],c=[-.13,.28,.5];for(const[l,h]of[[1,a],[-1,c]]){const u=[l*.2,.38,.02],f=[l*.26,.2,.26];ta(t,u,f,.06,.055,e),ta(t,f,h,.05,.045,e),at(new Xe(.062,14,10),e,t,u),at(new Xe(.05,12,8),i,t,h,null,[1,.85,1.2]),at(new on(.05,.012,6,14),n,t,[h[0],h[1],h[2]-.03],[.4,0,0]);const d=[l*.1,.02,0],p=[l*.14,.17,.36],v=[l*.12,0,.72];ta(t,d,p,.075,.065,r),ta(t,p,v,.06,.05,r),at(new ne(.11,.12,.2),o,t,[v[0],v[1]-.02,v[2]+.05])}}function p1(s){const t=new se;t.name="driver",t.userData.keep=!0;const e=vs(s.suit??s.paint,{metal:.1,rough:.55,clear:.2}),n=f1(t,e);at(new ne(.3,.04,.24),vs(s.accent,{metal:.2,rough:.5,clear:0}),n,[0,.26,.02]);const i=new se;i.name="head",i.userData.keep=!0,i.position.set(0,.66,.02),n.add(i);const r=vs(s.helmet??s.accent,{metal:.5,rough:.2});return at(new Xe(.22,32,22),r,i,null,null,[1,1.02,1.08]),at(new Xe(.205,32,16,-Math.PI*.32,Math.PI*.64,Math.PI*.36,Math.PI*.26),Qe(657938,.05,.9,{envMapIntensity:2}),i,[0,0,.035],null,[1.02,1.02,1.08]),at(new on(.2,.012,6,40,Math.PI),Qe(14540253,.3,.8),i,[0,.02,0],[0,Math.PI/2,0]),Object.assign(t.userData,{torso:n,head:i,earrings:[]}),d1(n,t,e,e,Qe(1447446,.6),e,Qe(1118481,.4)),t}function m1(s,{steer:t=0,t:e=0,boost:n=0,drift:i=0}){const r=s.userData;r.torso.rotation.z=-t*.16-i*.08,r.head.rotation.y=t*.35,r.head.rotation.z=-t*.08,r.head.rotation.x=-n*.08,r.hair&&(r.hair.rotation.x=-.03-n*.05+Math.sin(e*9)*.008);for(const o of r.earrings)o.rotation.x=.25+n*.3+Math.sin(e*7)*.12,o.rotation.z=t*.3}function g1(s){const t=new Map,e=new Map,n=s.clone();return jd(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=t.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function jd(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)jd(s.children[n],t.children[n],e)}let ba=null,Uc=null;function v1(){return Uc||(Uc=new Vd().loadAsync("./assets/models/eve.glb").then(s=>(ba=s.scene,ba))),Uc}const Fc=.97,_1=1.12;new I;new I;const x1=new tn,bf=new tn;function wa(s,t,e){s.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!1,!1);const n=s.getWorldPosition(new I),r=t.getWorldPosition(new I).sub(n).normalize(),o=x1.setFromUnitVectors(r,e.clone().normalize()),a=s.getWorldQuaternion(new tn),c=s.parent.getWorldQuaternion(new tn);s.quaternion.copy(c.invert().multiply(o.multiply(a))),s.updateWorldMatrix(!1,!0)}function Si(s,t,e){s.updateWorldMatrix(!0,!1);const n=s.getWorldQuaternion(new tn),i=s.parent.getWorldQuaternion(new tn);bf.setFromAxisAngle(t,e),s.quaternion.copy(i.invert().multiply(bf.multiply(n))),s.updateWorldMatrix(!1,!0)}function wf(s,t,e,n,i,r=1){const o=s.getWorldPosition(new I),a=t.getWorldPosition(new I),c=e.getWorldPosition(new I),l=o.distanceTo(a),h=a.distanceTo(c),u=Math.min(n.distanceTo(o),(l+h)*.999*r),f=n.clone().sub(o).normalize(),d=sd.clamp((l*l+u*u-h*h)/(2*l*u),-1,1),p=Math.acos(d),v=i.clone().sub(o);v.sub(f.clone().multiplyScalar(v.dot(f))).normalize();const g=o.clone().addScaledVector(f,Math.cos(p)*l).addScaledVector(v,Math.sin(p)*l);wa(s,t,g.clone().sub(o));const m=t.getWorldPosition(new I);wa(t,e,n.clone().sub(m))}function Yd(){if(!ba)throw new Error("eve.glb not loaded — call preloadEve() first");const s=new se;s.name="eve",s.userData.keep=!0,s.userData.isEve=!0;const t=g1(ba);t.scale.setScalar(Fc),s.add(t);const e={};t.traverse(i=>{i.isBone&&(e[i.name]=i),i.isMesh&&(i.userData.noBake=!0,i.castShadow=!0,i.frustumCulled=!1)}),t.position.set(0,-.932*Fc+.02,.046*Fc-.02),e.Head&&e.Head.scale.setScalar(_1);const n=s.userData;n.bones=e,n.model=t,n.rest={};for(const i in e)n.rest[i]=e[i].quaternion.clone();return n.earrings=[],t.traverse(i=>{/hoop_pivot/i.test(i.name)&&n.earrings.push(i)}),n.t=0,n.curlSign=1,s}const y1=["index","middle","ring","pinky"];function Kd(s,{steer:t=0,t:e=0,boost:n=0,drift:i=0,wheel:r=null}){var f,d;const o=s.userData,a=o.bones;if(!a)return;for(const p in a)a[p].quaternion.copy(o.rest[p]);s.updateWorldMatrix(!0,!0);const c=s.getWorldQuaternion(new tn),l=(p,v,g)=>new I(p,v,g).applyQuaternion(c),h=(p,v,g)=>s.localToWorld(new I(p,v,g)),u=-t*.13-i*.06;a.spine_01&&Si(a.spine_01,l(1,0,0),.1-n*.05),a.spine_02&&Si(a.spine_02,l(1,0,0),.14),a.spine_03&&(Si(a.spine_03,l(0,0,1),u),Si(a.spine_03,l(1,0,0),.06)),a.neck_01&&Si(a.neck_01,l(1,0,0),-.16),a.Head&&(Si(a.Head,l(0,1,0),t*.32),Si(a.Head,l(0,0,1),-t*.06));for(const[p,v]of[[1,"l"],[-1,"r"]]){const g=a["thigh_"+v],m=a["calf_"+v],T=a["foot_"+v];g&&(wf(g,m,T,h(p*.15,.06,.74),h(p*.3,.9,.4)),a["ball_"+v]&&wa(T,a["ball_"+v],l(0,.25,1)))}for(const[p,v]of[[1,"l"],[-1,"r"]]){const g=a["upperarm_"+v],m=a["lowerarm_"+v],T=a["hand_"+v];if(!g)continue;let x;if(r){const S=(p>0?.55:-.55)*Math.PI/2;x=r.localToWorld(new I(Math.sin(S)*.15*p*p,Math.cos(S)*.15,.02)),x=r.localToWorld(new I(p*.135,.05,.03))}else x=h(p*.14,.29,.56);wf(g,m,T,x,h(p*.6,-.2,-.1),1);const _=a["middle_01_"+v];_&&wa(T,_,l(-p*.25,.35,1));const b=a["index_01_"+v],M=a["pinky_01_"+v];if(b&&M){const S=M.getWorldPosition(new I).sub(b.getWorldPosition(new I)).normalize();for(const y of y1)for(let w=1;w<=3;w++){const A=a[y+"_0"+w+"_"+v];A&&Si(A,S,(w===1?.9:1)*p*o.curlSign)}const C=a["thumb_02_"+v];C&&Si(C,S,.4*p*o.curlSign)}}for(const p of o.earrings)p.rotation.x=((f=p.userData).rx??(f.rx=p.rotation.x))+Math.sin(e*7)*.1+n*.25,p.rotation.z=((d=p.userData).rz??(d.rz=p.rotation.z))+t*.35}function M1(s){const t=new dh,e=new St(new Xe(50,32,16),new $e({side:an,depthWrite:!1,uniforms:{},vertexShader:"varying vec3 vp; void main(){ vp = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vp; void main(){ vec3 d=normalize(vp); float h=d.y; vec3 top=vec3(0.10,0.07,0.20); vec3 hor=vec3(0.45,0.10,0.18); vec3 gr=vec3(0.03,0.02,0.04); vec3 c = h>0.? mix(hor,top,pow(h,0.6)) : mix(hor*0.4,gr,pow(-h,0.5)); gl_FragColor=vec4(c,1.); }"}));t.add(e);const n=(o,a,c,l)=>{const h=new St(new Ve(l[0],l[1]),new je({color:new Bt(o).multiplyScalar(a),side:We}));h.position.set(...c),h.lookAt(0,0,0),t.add(h)};n(16725328,7,[18,22,-14],[14,14]),n(11563263,3,[-25,10,10],[16,6]),n(16769216,2.2,[0,30,20],[24,4]),n(16744512,1.5,[10,-2,25],[10,3]);const i=new Hl(s),r=i.fromScene(t,.02);return i.dispose(),r.texture}const ur=[{id:"eve",name:"Eve",playable:!0,driver:"eve",track:"crimson-cathedral",tagline:{pl:"Gotycka gitarzystka nocy",en:"Gothic guitarist of the night"},stats:{speed:4,accel:3,handling:4,weight:3},kart:{name:"Nocturne",paint:1182488,accent:11735598,accent2:4002400,glow:16720968,glow2:11685375,rim:10358568,rimStyle:"star",spoiler:"batwing",nose:"gothic",emblem:"bat",seat:3805006},colors:{ui:"#ff2d55",ui2:"#b24dff"},socials:[{id:"web",label:"eve-gothic.github.io",url:"https://eve-gothic.github.io/"},{id:"ig",label:"Instagram",url:"https://www.instagram.com/eve.ai.digital.legacy/"},{id:"fb",label:"Facebook",url:"https://www.facebook.com/profile.php?id=61590647888748"},{id:"x",label:"X",url:"https://x.com/EveGothicAI"}]},{id:"slot2",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#ff7ab8"}},{id:"slot3",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#7a5cff"}},{id:"slot4",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#36d6c3"}},{id:"slot5",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#ffb347"}}],Zd=[{id:"r1",name:"Raven",driver:"helmet",stats:{speed:4,accel:3,handling:3,weight:3},kart:{paint:1911364,accent:5939455,glow:6730751,rim:2838410,spoiler:"wing",nose:"round",rimStyle:"disc",suit:2240847,helmet:9421567}},{id:"r2",name:"Thorn",driver:"helmet",stats:{speed:3,accel:4,handling:3,weight:2},kart:{paint:2112034,accent:8119146,glow:10223482,rim:3107628,spoiler:"wing",nose:"round",rimStyle:"star",suit:2506794,helmet:12055968}},{id:"r3",name:"Ember",driver:"helmet",stats:{speed:4,accel:2,handling:3,weight:4},kart:{paint:4857100,accent:16747050,glow:16752704,rim:9058834,spoiler:"wing",nose:"round",rimStyle:"disc",suit:5907472,helmet:16760944}},{id:"r4",name:"Wisp",driver:"helmet",stats:{speed:3,accel:3,handling:5,weight:2},kart:{paint:14210272,accent:10128639,glow:13154559,rim:7102402,spoiler:"wing",nose:"round",rimStyle:"star",suit:13157590,helmet:16777215}},{id:"r5",name:"Hex",driver:"helmet",stats:{speed:4,accel:3,handling:4,weight:3},kart:{paint:3804976,accent:16732088,glow:16739024,rim:9052010,spoiler:"wing",nose:"round",rimStyle:"disc",suit:4199482,helmet:16751320}}],Oc=30,rs={baseMax:27.5,offroad:.5,boostAdd:.42,driftTiers:[.75,1.5,2.35],driftBoost:[.55,.95,1.35]},Ws=16,os=(s,t)=>{let e=s-t;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e};class S1{constructor(t,e,{id:n,isPlayer:i=!1}={}){this.track=t,this.def=e,this.id=n,this.isPlayer=i;const r=e.stats||{speed:3,accel:3,handling:3,weight:3};this.maxV=rs.baseMax*(.9+r.speed*.035),this.accel=.5+r.accel*.075,this.turn=1.5+r.handling*.1,this.weight=.8+r.weight*.1,this.speedMul=1,this.reset(0,0)}reset(t,e){const n=this.track,i=n.pos(t,e),r=n.idxAt(t);this.x=i.x,this.z=i.z,this.y=i.y,this.vy=0,this.h=n.heading(r),this.vh=this.h,this.v=0,this.steerS=0,this.onGround=!0,this.air=0,this.trick=0,this.trickT=0,this.drift=0,this.driftCharge=0,this.driftTier=0,this.hop=0,this.slip=0,this.boost=0,this.boostKind=0,this.spin=0,this.invuln=0,this.shake=0,this.item=null,this.roulette=0,this.pending=null,this.proj=n.project(this.x,this.z,-1,{}),this.prevLapS=this.lapS(),this.lap=0,this.nextCP=Ws,this.finished=!1,this.finishTime=0,this.lastLapTime=0,this.lapStart=0,this.wrongWay=0,this.offroad=!1,this.wallRecover=0,this.events=[],this.lapTimes=[]}lapS(){const t=this.track.length,e=this.track.def.startU*t;return((this.proj.s-e)%t+t)%t}emit(t){this.events.push(t)}giveBoost(t,e=1){this.boost=Math.max(this.boost,t),this.boostKind=e,this.emit({type:"boost",kind:e})}hit(t="spin"){return this.invuln>0||this.spin>0?!1:(this.spin=1.05,this.v*=.35,this.drift=0,this.driftCharge=0,this.boost=0,this.shake=.7,this.emit({type:"hit",kind:t}),!0)}update(t,e,n){const i=this.track,r=i.f;this.events.length=0,this.boost>0&&(this.boost-=e),this.invuln>0&&(this.invuln-=e),this.shake>0&&(this.shake=Math.max(0,this.shake-e*1.6)),this.hop>0&&(this.hop=Math.max(0,this.hop-e*6)),this.wallRecover>0&&(this.wallRecover=Math.max(0,this.wallRecover-e));let o=t.steer,a=t.throttle,c=t.brake;this.spin>0&&(this.spin-=e,o=0,a=0,c=0,this.spin<=0&&(this.invuln=1)),this.finished&&!this.isPlayer&&(a=.6),this.steerS+=(o-this.steerS)*Math.min(1,e*(this.isPlayer?t.touch?15:7:8));const l=this.proj,h=Math.abs(l.d)>i.W/2+.4;this.offroad=h&&this.onGround;let u=this.maxV*this.speedMul;if(this.boost>0?u*=1+rs.boostAdd:this.offroad&&(u*=rs.offroad),this.onGround){if(a>0&&this.v>=-.5){const A=u*a;this.v<A?this.v+=(A-this.v)*this.accel*e+3.5*e:this.v+=(A-this.v)*Math.min(1,e*(this.offroad?2.2:.9))}else c>0?this.v>.5?this.v-=34*c*e:this.v=Math.max(-8,this.v-9*c*e):t.touch?(this.boost<=0&&(this.v-=Math.sign(this.v)*Math.min(Math.abs(this.v),(11+.4*Math.abs(this.v))*e)),Math.abs(this.v)<.35&&this.boost<=0&&(this.v=0)):this.v-=Math.sign(this.v)*Math.min(Math.abs(this.v),6*e);this.boost>0&&(this.v=Math.max(this.v,Math.min(u,this.v+40*e))),this.v-=r.ty[l.i]*Oc*.25*e}const f=this.onGround&&this.v>9&&this.spin<=0;if(t.drift&&!this.driftHeld&&this.onGround&&this.spin<=0&&(this.hop=1,this.emit({type:"hop"}),this.onGround),t.drift&&f&&!this.drift&&Math.abs(this.steerS)>.25&&this.hop<.95&&(this.drift=Math.sign(this.steerS),this.driftCharge=0,this.driftTier=0,this.emit({type:"driftStart"})),this.drift)if(!t.drift||this.v<6||this.spin>0||this.offroad&&this.v<12)this.driftTier>0&&this.spin<=0&&this.giveBoost(rs.driftBoost[this.driftTier-1],this.driftTier),this.emit({type:"driftEnd",tier:this.driftTier}),this.drift=0,this.driftCharge=0,this.driftTier=0;else{const A=(this.steerS*this.drift+1)/2;this.driftCharge+=e*(.75+.55*A);const F=this.driftCharge>rs.driftTiers[2]?3:this.driftCharge>rs.driftTiers[1]?2:this.driftCharge>rs.driftTiers[0]?1:0;F!==this.driftTier&&(this.driftTier=F,this.emit({type:"driftTier",tier:F}))}this.driftHeld=!!t.drift;const d=Math.abs(this.v),p=Math.min(1,d/7)*(1-.28*Math.min(1,d/(this.maxV*1.2)));let v;if(this.drift){const A=(this.steerS*this.drift+1)/2;v=this.drift*(.5+.62*A)*this.turn*1.08*p}else v=-0+this.steerS*this.turn*p*Math.sign(this.v||1);this.onGround||(v*=.35),this.spin>0&&(v=0),this.h+=v*e;const g=this.drift?3.2:this.offroad?7:11;this.vh+=os(this.h,this.vh)*Math.min(1,g*e),this.slip+=((this.drift?this.drift*.38:0)-this.slip)*Math.min(1,e*7);const m=this.x+Math.sin(this.vh)*this.v*e,T=this.z+Math.cos(this.vh)*this.v*e;this.x=m,this.z=T,i.project(this.x,this.z,l.i,l);const x=i.wall-.9;if(Math.abs(l.d)>x){const A=Math.sign(l.d),F=Math.abs(l.d)-x;this.x-=i.rightX(l.i)*A*(F+.12),this.z-=i.rightZ(l.i)*A*(F+.12);const z=i.heading(l.i);os(this.vh,z);const B=(Math.sin(this.vh)*i.rightX(l.i)+Math.cos(this.vh)*i.rightZ(l.i))*A*Math.sign(this.v||1),V=this.v>=-1?z:z+Math.PI;if(B>.02){const G=Math.min(1,B);this.v*=1-Math.min(.35,G*.55);const K=V+A*.08*Math.sign(this.v||1);this.vh+=os(K,this.vh),this.h+=os(K,this.h)*Math.min(1,.55+G*.55),this.wallRecover=.85,G>.15&&Math.abs(this.v)>5&&(this.emit({type:"wall",power:G*Math.abs(this.v)}),this.shake=Math.min(1,.22+G*.55)),this.drift&&G>.28&&(this.drift=0,this.driftCharge=0,this.driftTier=0)}else this.h+=os(V,this.h)*Math.min(1,e*4.5),this.vh+=os(this.h,this.vh)*Math.min(1,e*6),this.wallRecover=Math.max(this.wallRecover,.35);i.project(this.x,this.z,l.i,l)}const _=i.height(l.i,l.fr,l.d);if(this.onGround){const A=(_-this.y)/Math.max(e,1e-4);A<this.vy-Oc*e*1.5&&this.v>12?(this.onGround=!1,this.air=0,this.trick=0):(this.vy=A,this.y=_)}this.onGround||(this.air+=e,this.vy-=Oc*e,this.y+=this.vy*e,t.drift&&!this.trickHeld&&this.air>.05&&!this.trick&&(this.trick=1,this.trickT=0,this.emit({type:"trick"})),this.trick&&(this.trickT+=e),this.y<=_&&(this.y=_,this.onGround=!0,this.vy=0,this.emit({type:"land",air:this.air}),this.trick&&this.air>.3&&this.giveBoost(.75,4),this.trick=0,this.shake=Math.max(this.shake,Math.min(.5,this.air*.6)))),this.trickHeld=!!t.drift;const b=i.length,M=this.lapS(),S=this.prevLapS,C=b/Ws,y=Math.floor(M/C);S>b*.75&&M<b*.25?this.nextCP===Ws&&(this.lap++,this.nextCP=1,this.lap>1&&this.lapTimes.push(n-this.lapStart),this.lapStart=n,this.emit({type:"lap",lap:this.lap})):S<b*.25&&M>b*.75?this.nextCP===1&&this.lap>0&&(this.lap--,this.nextCP=Ws):y===this.nextCP&&this.nextCP<Ws&&this.nextCP++,this.prevLapS=M;const w=Math.cos(os(this.h,i.heading(l.i)));this.wrongWay=w<-.3&&Math.abs(this.v)>3?this.wrongWay+e:0}raceDist(){const t=this.track.length,e=this.lapS();return this.nextCP===Ws&&e>t*.5?this.lap*t-(t-e):(this.lap-1)*t+e}}function b1(s){for(let t=0;t<s.length;t++)for(let e=t+1;e<s.length;e++){const n=s[t],i=s[e],r=i.x-n.x,o=i.z-n.z,a=r*r+o*o;if(a>2.1*2.1||Math.abs(n.y-i.y)>1.5)continue;const c=Math.sqrt(a)||.01,l=2.1-c,h=r/c,u=o/c,f=i.weight/(n.weight+i.weight),d=1-f;n.x-=h*l*f,n.z-=u*l*f,i.x+=h*l*d,i.z+=u*l*d;const p=(n.v-i.v)*.25;n.v-=p*f*.8,i.v+=p*d*.8,l>.25&&(n.emit({type:"bump"}),i.emit({type:"bump"}),n.shake=Math.max(n.shake,.25),i.shake=Math.max(i.shake,.25))}}const Bc={easy:{speed:.8,skill:.5,items:.4,band:.12},normal:{speed:.9,skill:.75,items:.7,band:.1},hard:{speed:1,skill:.95,items:1,band:.05}},w1=(s,t)=>{let e=s-t;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e};function T1(s){const t=s.N,e=s.f,n=new Float32Array(t),i=s.W;for(let o=0;o<t;o++){let a=0;for(let c=-10;c<=40;c++)a+=e.k[s.wrap(o+c)];a/=51,n[o]=Math.max(-i*.36,Math.min(i*.36,a*260))}const r=new Float32Array(t);for(let o=0;o<t;o++){let a=0;for(let c=-25;c<=25;c++)a+=n[s.wrap(o+c)];r[o]=a/51}return r}class Tf{constructor(t,e,n,i,r){this.k=t,this.t=e,this.line=n,this.diff=i,this.R=r,this.offset=(r()-.5)*e.W*.35,this.offT=0,this.mistake=0,this.itemDelay=1+r()*3,this.driftWant=0,this.skill=i.skill*(.92+r()*.1)}think(t,e,n){const i=this.k,r=this.t,o=r.f,a=i.proj;this.offT-=t,this.offT<0&&(this.offT=2+this.R()*4,this.offset=(this.R()-.5)*r.W*.4);const c=i.raceDist()-n.raceDist();let l=1;const h=this.diff.band;n.finished||(c>40?l=1-h*Math.min(1,(c-40)/120):c<-30&&(l=1+h*Math.min(1.4,(-c-30)/100))),i.speedMul=this.diff.speed*l*(.97+this.skill*.04);const u=7+Math.abs(i.v)*.55,f=r.wrap(a.i+Math.round(u/r.ds));let d=this.line[f]+this.offset*.6;for(const w of e){if(w===i)continue;const A=w.raceDist()-i.raceDist();A>0&&A<9&&Math.abs(w.proj.d-d)<2.2&&(d+=(w.proj.d>d?-1:1)*2.6)}d=Math.max(-r.W/2+1.2,Math.min(r.W/2-1.2,d));const p=o.x[f]+r.rightX(f)*d,v=o.z[f]+r.rightZ(f)*d,g=Math.atan2(p-i.x,v-i.z);let m=w1(g,i.h);this.mistake>0?(this.mistake-=t,m+=.25):this.R()<t*(1-this.skill)*.12&&(this.mistake=.4+this.R()*.5);let T=Math.max(-1,Math.min(1,m*2.4)),x=0;for(let w=4;w<60;w+=4)x=Math.max(x,Math.abs(o.k[r.wrap(a.i+w)]));const _=Math.sqrt(19/Math.max(x,.001))*(.9+this.skill*.25);let b=1,M=0;i.v>_+2&&(b=0,M=Math.min(1,(i.v-_)/8));const S=Math.abs(o.k[a.i]);let C=!1;this.skill>.6&&S>.018&&i.v>14?this.driftWant=Math.min(1,this.driftWant+t*2):this.driftWant=Math.max(0,this.driftWant-t*3),this.driftWant>.5&&(C=!0),i.drift&&-Math.sign(o.k[a.i])!==i.drift&&S>.006&&(C=!1),i.drift&&(T=Math.max(-1,Math.min(1,m*3)));let y=!1;return i.item&&i.roulette<=0&&(this.itemDelay-=t,this.itemDelay<0&&this.R()<this.diff.items&&(i.item==="boost"?y=S<.008:i.item==="thorns"?y=e.some(w=>w!==i&&i.raceDist()-w.raceDist()>2&&i.raceDist()-w.raceDist()<25):i.item==="bat"&&(y=e.some(w=>w!==i&&w.raceDist()-i.raceDist()>5&&w.raceDist()-i.raceDist()<90)),y&&(this.itemDelay=2+this.R()*4)),this.itemDelay<-8&&(y=!0)),{steer:T,throttle:b,brake:M,drift:C,item:y}}}class Ef{constructor(t,e,n){this.max=t,this.n=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.grow=new Float32Array(t),this.drag=new Float32Array(t),this.grav=new Float32Array(t);const i=new ve;i.setAttribute("position",new Se(this.pos,3).setUsage(po)),i.setAttribute("color",new Se(this.col,3).setUsage(po)),i.setAttribute("size",new Se(this.size,1).setUsage(po)),i.setAttribute("alpha",new Se(this.alpha,1).setUsage(po)),this.geo=i;const r=new $e({uniforms:{map:{value:n},scale:{value:400}},transparent:!0,depthWrite:!1,blending:e?Gn:ms,vertexColors:!0,vertexShader:"attribute float size; attribute float alpha; varying vec3 vC; varying float vA; uniform float scale; void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = size*scale/(-mv.z); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, t.a*vA); if (gl_FragColor.a < 0.01) discard; }"});this.points=new Zs(i,r),this.points.frustumCulled=!1,this.points.renderOrder=5}spawn(t,e,n,i,r,o,a,c,l,h,u,{grow:f=0,drag:d=1.5,grav:p=0}={}){let v=this.n<this.max?this.n++:Math.floor(Math.random()*this.max);this.pos[v*3]=t,this.pos[v*3+1]=e,this.pos[v*3+2]=n,this.vel[v*3]=i,this.vel[v*3+1]=r,this.vel[v*3+2]=o,this.col[v*3]=a,this.col[v*3+1]=c,this.col[v*3+2]=l,this.size[v]=h,this.life[v]=u,this.maxLife[v]=u,this.grow[v]=f,this.drag[v]=d,this.grav[v]=p,this.alpha[v]=1}update(t){let e=0;for(;e<this.n;){if(this.life[e]-=t,this.life[e]<=0){this.n--,this.copy(this.n,e);continue}const n=Math.max(0,1-this.drag[e]*t);this.vel[e*3]*=n,this.vel[e*3+1]=this.vel[e*3+1]*n-this.grav[e]*t,this.vel[e*3+2]*=n,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t,this.size[e]+=this.grow[e]*t;const i=this.life[e]/this.maxLife[e];this.alpha[e]=Math.min(1,i*2.2),e++}for(let n=this.n;n<Math.min(this.n+8,this.max);n++)this.alpha[n]=0;this.geo.setDrawRange(0,this.n);for(const n of["position","color","size","alpha"])this.geo.attributes[n].needsUpdate=!0}copy(t,e){for(let n=0;n<3;n++)this.pos[e*3+n]=this.pos[t*3+n],this.vel[e*3+n]=this.vel[t*3+n],this.col[e*3+n]=this.col[t*3+n];this.size[e]=this.size[t],this.life[e]=this.life[t],this.maxLife[e]=this.maxLife[t],this.grow[e]=this.grow[t],this.drag[e]=this.drag[t],this.grav[e]=this.grav[t],this.alpha[e]=this.alpha[t]}}const Af=[[1,1,1],[.35,.65,1.6],[1.8,.75,.2],[1.4,.35,2],[1.9,.2,.35]];class E1{constructor(t,e){const n=Ma(),i=e==="low"?.5:1;this.add=new Ef(Math.round(1400*i),!0,n),this.smoke=new Ef(Math.round(500*i),!1,n),t.add(this.add.points),t.add(this.smoke.points),this.mul=i}setScale(t){this.add.points.material.uniforms.scale.value=t*.6,this.smoke.points.material.uniforms.scale.value=t*.6}sparks(t,e,n,i,r=2,o=[0,0]){const a=Af[i]||Af[0];for(let c=0;c<r*this.mul;c++)this.add.spawn(t,e,n,o[0]*4+(Math.random()-.5)*5,1.5+Math.random()*3.5,o[1]*4+(Math.random()-.5)*5,a[0],a[1],a[2],.16+Math.random()*.12,.25+Math.random()*.25,{drag:2,grav:14})}flame(t,e,n,i,r,o,a=1){const c=a===4?[1.6,.5,2]:a>=3?[1.5,.35,2.1]:[2,.55,.18];this.add.spawn(t,e,n,i+(Math.random()-.5),r+Math.random()*.5,o+(Math.random()-.5),c[0],c[1],c[2],.42+Math.random()*.2,.18+Math.random()*.1,{grow:-1.2,drag:3}),this.add.spawn(t,e,n,i*.6,r,o*.6,1.6,1.3,1.6,.18,.08,{drag:2})}dust(t,e,n,i=.5,r=.42,o=.4,a=1){this.smoke.spawn(t,e,n,(Math.random()-.5)*1.5,.6+Math.random(),(Math.random()-.5)*1.5,i,r,o,.6*a,.6+Math.random()*.4,{grow:2.2*a,drag:1.2})}burst(t,e,n,i,r=24,o=8,a=.3){for(let c=0;c<r*this.mul;c++){const l=Math.random()*Math.PI*2,h=(Math.random()-.3)*1.2;this.add.spawn(t,e,n,Math.cos(l)*o*Math.cos(h),Math.sin(h)*o+2,Math.sin(l)*o*Math.cos(h),i[0],i[1],i[2],a*(.6+Math.random()*.8),.4+Math.random()*.4,{drag:2.5,grav:6})}}update(t){this.add.update(t),this.smoke.update(t)}}const A1=["boost","thorns","bat"];function R1(s,t=Math.random){const e={boost:.2+.4*s,thorns:.55-.45*s,bat:.25+.15*s},n=e.boost+e.thorns+e.bat;let i=t()*n;for(const r of A1)if((i-=e[r])<=0)return r;return"boost"}function C1(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,256,256);e.addColorStop(0,"#5b1a8a"),e.addColorStop(1,"#a3122b"),t.fillStyle=e,t.fillRect(0,0,256,256),t.strokeStyle="#ffd27a",t.lineWidth=10,t.strokeRect(12,12,232,232),t.font="700 170px Cinzel, Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#fff",t.shadowColor="#ff2d55",t.shadowBlur=20,t.fillText("?",128,140);const n=new di(s);return n.colorSpace=Ie,n}function P1(){const s=new se,t=Qe(5899796,.45,.1),e=Qe(1443338,.5),n=Qe(989712,.6),i=Qe(2755086,.4);for(let r=0;r<3;r++)at(new on(.62-r*.08,.05,6,18),n,s,[0,.07+r*.03,0],[Math.PI/2,0,r]);for(let r=0;r<14;r++){const o=r/14*Math.PI*2;at(new wn(.045,.22,5),i,s,[Math.cos(o)*.62,.12,Math.sin(o)*.62],[.6*Math.sin(o*3),0,Math.cos(o)*.9])}for(let r=0;r<3;r++)for(let o=0;o<5+r;o++){const a=o/(5+r)*Math.PI*2+r,c=.08+r*.09;at(new Xe(.16-r*.02,10,6,0,Math.PI),r===2?e:t,s,[Math.cos(a)*c,.32-r*.06,Math.sin(a)*c],[.5+r*.35,-a+Math.PI/2,0],[1,1.2,.4])}return at(new Xe(.09,10,8),ao(16719936,1.6),s,[0,.38,0]),Na(s,()=>!1),s}function I1(){const s=new se,t=Qe(1182232,.4,.2);at(new Xe(.28,12,8),t,s,null,null,[1,.9,1.4]),at(new Xe(.2,12,8),t,s,[0,.12,.32]);for(const i of[-1,1])at(new wn(.07,.22,4),t,s,[i*.1,.32,.32]),at(new Xe(.04,8,6),ao(16720968,3),s,[i*.08,.16,.5]);const e=[[0,0],[.5,.25],[1.1,.35],[1.3,.1],[1,-.05],[.8,-.25],[.55,-.1],[.3,-.28],[.1,-.08]],n=[];for(const i of[-1,1]){const r=new se;r.position.set(i*.18,.05,0),s.add(r),r.userData.keep=!0,at(Gr(e,.03,.01,2),Qe(2755130,.5,.1,{emissive:3149898,emissiveIntensity:1}),r,[0,0,0],[Math.PI/2,0,0]),i<0&&(r.scale.x=-1),n.push(r)}return Na(s,i=>i.userData.keep),s.userData.wings=n,s.scale.setScalar(1.3),s}class L1{constructor(t,e,n,i,r){this.scene=t,this.t=e,this.fx=i,this.audio=r,this.boxes=[],this.traps=[],this.bats=[];const o=C1(),a=new le({map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:.9,roughness:.25,metalness:.2,transparent:!0,opacity:.92}),c=new ne(1.25,1.25,1.25),l=e.length,h=n.itemRows||[],u=5;this.boxMesh=new mh(c,a,h.length*u),this.boxMesh.frustumCulled=!1,t.add(this.boxMesh);for(const f of h)for(let d=0;d<u;d++){const p=(d-(u-1)/2)*(e.W/u)*.95,v=f*l,g=e.pos(v,p);this.boxes.push({x:g.x,y:g.y+1.3,z:g.z,s:v,d:p,alive:1,t:0,ph:Math.random()*6})}this.roseProto=P1(),this.batProto=I1(),this.dummy=new Re,this.pads=(n.boostPads||[]).map(f=>({s:f*l,d:0})),this.padMesh=this.buildPads()}buildPads(){const t=document.createElement("canvas");t.width=128,t.height=256;const e=t.getContext("2d");e.fillStyle="#1a0510",e.fillRect(0,0,128,256);for(let o=0;o<3;o++){const a=200-o*70,c=e.createLinearGradient(0,a,0,a-60);c.addColorStop(0,"#ff2d55"),c.addColorStop(1,"#ffb070"),e.fillStyle=c,e.beginPath(),e.moveTo(14,a),e.lineTo(64,a-55),e.lineTo(114,a),e.lineTo(114,a-22),e.lineTo(64,a-77),e.lineTo(14,a-22),e.closePath(),e.fill()}const n=new di(t);n.colorSpace=Ie;const i=new le({map:n,emissive:16777215,emissiveMap:n,emissiveIntensity:1.4,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2}),r=new se;for(const o of this.pads)for(const a of[-2.4,2.4]){const c=this.t.idxAt(o.s),l=this.t.pos(o.s,a),h=new St(new Ve(3.6,5.2),i);h.rotation.order="YXZ",h.rotation.set(-Math.PI/2,this.t.heading(c)+Math.PI,0),h.position.set(l.x,l.y+.05,l.z),r.add(h)}return this.scene.add(r),r}useItem(t,e,n){const i=t.item;if(!(!i||t.roulette>0)){if(t.item=null,i==="boost")t.giveBoost(1.7,5),this.audio?.play("boost",t);else if(i==="thorns"){const o=t.x+Math.sin(t.h)*-3.2,a=t.z+Math.cos(t.h)*-3.2,c=this.t.project(o,a,t.proj.i,{}),l=this.roseProto.clone(),h=this.t.height(c.i,c.fr,c.d);if(l.position.set(o,h,a),this.scene.add(l),this.traps.push({m:l,x:o,y:h,z:a,owner:t,arm:.4,life:60}),this.audio?.play("drop",t),this.traps.length>12){const u=this.traps.shift();this.scene.remove(u.m)}}else if(i==="bat"){const r=n.indexOf(t),o=r>0?n[r-1]:null,a=this.batProto.clone();a.userData.wings=[a.children.find(c=>c.userData.keep),a.children.filter(c=>c.userData.keep)[1]],this.scene.add(a),this.bats.push({m:a,s:t.proj.s+2.5,d:t.proj.d,y:t.y+1,owner:t,target:o,life:9,x:t.x,z:t.z,homing:!1}),this.audio?.play("bat",t)}}}update(t,e,n,i){const r=this.t,o=r.length;let a=0;for(const c of this.boxes){c.alive||(c.t+=t,c.t>3&&(c.alive=1,c.t=0,c.grow=0)),c.alive&&c.grow<1&&(c.grow=Math.min(1,(c.grow||0)+t*3));const l=c.alive?c.grow??1:1e-4;if(this.dummy.position.set(c.x,c.y+Math.sin(e*2.5+c.ph)*.18,c.z),this.dummy.rotation.set(e*.9+c.ph,e*1.3+c.ph,.4),this.dummy.scale.setScalar(l),this.dummy.updateMatrix(),this.boxMesh.setMatrixAt(a++,this.dummy.matrix),c.alive&&c.grow>=.5){for(const h of n)if((h.x-c.x)**2+(h.z-c.z)**2<4&&Math.abs(h.y+.7-c.y)<2){if(c.alive=0,c.t=0,this.fx.burst(c.x,c.y,c.z,[1.4,.4,1.8],20,7,.25),!h.item&&h.roulette<=0){const u=i.indexOf(h)/Math.max(1,n.length-1);h.roulette=h.isPlayer?1.5:1,h.pending=R1(u),this.audio?.play("box",h)}break}}}this.boxMesh.instanceMatrix.needsUpdate=!0;for(const c of n)c.roulette>0&&(c.roulette-=t,c.roulette<=0&&(c.item=c.pending,c.pending=null,c.emit({type:"itemReady",item:c.item})));for(const c of n)for(const l of this.pads)((c.proj.s-l.s)%o+o)%o<5.2&&Math.abs(c.proj.d)<4.3&&c.onGround&&c.boost<.9&&c.giveBoost(1.1,6);for(let c=this.traps.length-1;c>=0;c--){const l=this.traps[c];if(l.arm-=t,l.life-=t,l.m.rotation.y+=t*.6,l.life<=0){this.scene.remove(l.m),this.traps.splice(c,1);continue}if(!(l.arm>0)){for(const h of n)if((h.x-l.x)**2+(h.z-l.z)**2<1.5*1.5&&Math.abs(h.y-l.y)<1.5){h.hit("thorns")&&(this.fx.burst(l.x,l.y+.4,l.z,[1.6,.1,.25],26,6,.3),this.audio?.play("hit",h),h.hitBy=l.owner),this.scene.remove(l.m),this.traps.splice(c,1);break}}}for(let c=this.bats.length-1;c>=0;c--){const l=this.bats[c];l.life-=t;let h=l.target&&!l.target.finished?l.target:null;if(h&&((h.proj.s-l.s)%o+o)%o<22&&(l.homing=!0),l.homing&&h){const d=h.x-l.x,p=h.z-l.z,v=h.y+.8-l.y,g=Math.hypot(d,p)||1,m=52;if(l.x+=d/g*m*t,l.z+=p/g*m*t,l.y+=v*Math.min(1,t*6),l.m.rotation.y=Math.atan2(d,p),g<1.6){h.hit("bat")&&(this.audio?.play("hit",h),h.hitBy=l.owner),this.fx.burst(l.x,l.y,l.z,[1.2,.4,2],34,9,.35),this.scene.remove(l.m),this.bats.splice(c,1);continue}const T=r.project(l.x,l.z,r.idxAt(l.s),{});l.s=T.s}else{l.s+=46*t;const d=h?h.proj.d:l.d;l.d+=(d-l.d)*Math.min(1,t*2);const p=r.pos(l.s,l.d);l.x=p.x,l.z=p.z,l.y+=(p.y+1.2-l.y)*Math.min(1,t*5),l.m.rotation.y=r.heading(r.idxAt(l.s))}l.m.position.set(l.x,l.y+Math.sin(e*9)*.15,l.z);const u=Math.sin(e*26)*.7,f=l.m.children.filter(d=>d.userData.keep);f[0]&&(f[0].rotation.z=u),f[1]&&(f[1].rotation.z=-u),Math.random()<.8&&this.fx.add.spawn(l.x,l.y,l.z,0,.3,0,.9,.25,1.6,.35,.35,{grow:-.6,drag:1});for(const d of n)if(!(d===l.owner||d===h)&&(d.x-l.x)**2+(d.z-l.z)**2<1.4*1.4&&Math.abs(d.y+.8-l.y)<1.5){d.hit("bat")&&this.audio?.play("hit",d),this.fx.burst(l.x,l.y,l.z,[1.2,.4,2],30,8,.3),l.life=0;break}l.life<=0&&(this.scene.remove(l.m),this.bats.splice(c,1))}}}let Zt=null,Xs,Qs,In,bn=null,tr=null,Ai=null,Yl=null,Jd=null;const Ta={music:.55,sfx:.8};function D1(){if(Zt)return Zt.state==="suspended"&&Zt.resume(),Zt;const s=window.AudioContext||window.webkitAudioContext;return s?(Zt=new s({latencyHint:"interactive"}),Xs=Zt.createDynamicsCompressor(),Xs.threshold.value=-8,Xs.ratio.value=6,Xs.connect(Zt.destination),Qs=Zt.createGain(),Qs.gain.value=Ta.music,Qs.connect(Xs),In=Zt.createGain(),In.gain.value=Ta.sfx,In.connect(Xs),Zt):null}function Lh(s,t){Ta.music=s,Ta.sfx=t,Qs&&(Qs.gain.value=s,In.gain.value=t)}function N1(s){Zt&&(s?Zt.suspend():Zt.resume())}let zc=null;function Kl(){if(zc)return zc;const s=Zt.createBuffer(1,Zt.sampleRate*1.5,Zt.sampleRate),t=s.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return zc=s}function $d(s,t,e,n,i,r=1e-4){s.gain.cancelScheduledValues(t),s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(n,t+e),s.gain.exponentialRampToValueAtTime(r,t+e+i)}function Ge(s,t,e,n="square",i=.2,r=In,o=0){const a=Zt.createOscillator(),c=Zt.createGain();a.type=n,a.frequency.setValueAtTime(s,t),o&&a.frequency.exponentialRampToValueAtTime(Math.max(20,s*o),t+e),$d(c,t,.005,i,e),a.connect(c),c.connect(r),a.start(t),a.stop(t+e+.05)}function as(s,t,e,n,i=.3,r=1,o="bandpass"){const a=Zt.createBufferSource();a.buffer=Kl();const c=Zt.createBiquadFilter();c.type=o,c.Q.value=r,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(n,s+t);const l=Zt.createGain();$d(l,s,.01,i,t),a.connect(c),c.connect(l),l.connect(In),a.start(s),a.stop(s+t+.05)}function U1(s=2.4){const e=new Float32Array(512);for(let n=0;n<512;n++){const i=n*2/512-1;e[n]=Math.tanh(i*s)/Math.tanh(s)}return e}let kc=null;function F1(){if(!Zt||bn)return;kc||(kc=U1(2.2));const s=Zt.createOscillator();s.type="sine";const t=Zt.createOscillator();t.type="triangle";const e=Zt.createOscillator();e.type="sawtooth";const n=Zt.createGain();n.gain.value=.52;const i=Zt.createGain();i.gain.value=.55;const r=Zt.createGain();r.gain.value=.34;const o=Zt.createWaveShaper();o.curve=kc,o.oversample="2x";const a=Zt.createBiquadFilter();a.type="lowpass",a.frequency.value=320,a.Q.value=.7;const c=Zt.createBiquadFilter();c.type="lowpass",c.frequency.value=460,c.Q.value=.65;const l=Zt.createBufferSource();l.buffer=Kl(),l.loop=!0;const h=Zt.createBiquadFilter();h.type="lowpass",h.frequency.value=210,h.Q.value=.7;const u=Zt.createGain();u.gain.value=.14;const f=Zt.createGain();f.gain.value=0,s.connect(n),n.connect(f),t.connect(i),i.connect(a),e.connect(o),o.connect(r),r.connect(a),a.connect(c),c.connect(f),l.connect(h),h.connect(u),u.connect(f),f.connect(In),s.start(),t.start(),e.start(),l.start();const d=Zt.createBufferSource();d.buffer=Kl(),d.loop=!0;const p=Zt.createBiquadFilter();p.type="bandpass",p.frequency.value=680,p.Q.value=1.6;const v=Zt.createGain();v.gain.value=0,d.connect(p),p.connect(v),v.connect(In),d.start(),bn={sub:s,core:t,growl:e,exSrc:l,lp1:a,lp2:c,exLp:h,g:f},tr={dn:d,df:p,dg:v}}function Dh(){if(!bn)return;const s=Zt.currentTime;bn.g.gain.setTargetAtTime(0,s,.1),tr.dg.gain.setTargetAtTime(0,s,.05);const t=bn,e=tr;setTimeout(()=>{try{t.sub.stop(),t.core.stop(),t.growl.stop(),t.exSrc.stop(),e.dn.stop()}catch{}},400),bn=null,tr=null}function Vc(s,t,e,n,i,r,o){if(!bn)return;const a=Zt.currentTime,c=Math.min(1.25,Math.abs(s)/Math.max(1,t)),l=Math.min(3,Math.floor(c*3.8)),h=Math.min(1,c*3.8-l),u=46+l*12+h*34+(r?12:0)+(o?8:0);bn.sub.frequency.setTargetAtTime(u*.5,a,.05),bn.core.frequency.setTargetAtTime(u,a,.045),bn.growl.frequency.setTargetAtTime(u*1.005,a,.045);const f=240+c*240+e*90+(r?120:0);bn.lp1.frequency.setTargetAtTime(f,a,.06),bn.lp2.frequency.setTargetAtTime(f*1.25,a,.06),bn.exLp.frequency.setTargetAtTime(160+c*180+(r?80:0),a,.06),bn.g.gain.setTargetAtTime(.055+e*.075+c*.045+(r?.025:0),a,.08),tr.dg.gain.setTargetAtTime(n?.035+i*.012:0,a,.05),tr.df.frequency.setTargetAtTime(620+i*110,a,.06)}function rn(s,t={}){if(!Zt)return;const e=Zt.currentTime;switch(s){case"count":Ge(440,e,.28,"square",.18),Ge(880,e,.28,"sine",.08);break;case"go":Ge(880,e,.6,"square",.2),Ge(1320,e,.6,"sine",.1);break;case"box":[988,1319,1568,1976].forEach((n,i)=>Ge(n,e+i*.05,.12,"triangle",.12));break;case"tick":Ge(1200+Math.random()*400,e,.04,"square",.05);break;case"ready":Ge(660,e,.1,"triangle",.15),Ge(990,e+.08,.16,"triangle",.15);break;case"boost":as(e,.55,160,780,.32,.7,"lowpass"),Ge(92,e,.32,"triangle",.22,In,1.8),Ge(184,e+.02,.26,"sine",.12,In,1.5);break;case"tier":Ge(t.tier===1?784:t.tier===2?988:1319,e,.12,"triangle",.1);break;case"hop":as(e,.08,800,400,.08,1,"lowpass");break;case"land":as(e,.15,300,80,.25,1,"lowpass");break;case"trick":Ge(1046,e,.08,"triangle",.12),Ge(1568,e+.07,.12,"triangle",.12);break;case"drop":Ge(300,e,.15,"triangle",.15,In,.6);break;case"bat":as(e,.4,1800,600,.2,6),Ge(1400,e,.3,"sine",.06,In,.5);break;case"hit":as(e,.45,2e3,200,.4,.7),Ge(520,e,.5,"square",.12,In,.3);break;case"wall":as(e,.18,900,150,Math.min(.35,.1+(t.power||0)*.01),1);break;case"bump":as(e,.1,600,200,.15,1);break;case"lap":[523,659,784].forEach((n,i)=>Ge(n,e+i*.08,.16,"square",.1));break;case"final":[587,698,880,1175].forEach((n,i)=>Ge(n,e+i*.1,.22,"square",.12));break;case"win":[523,659,784,1046,784,1046].forEach((n,i)=>Ge(n,e+i*.12,.25,"square",.12));break;case"ui":Ge(880,e,.05,"triangle",.08);break}}const O1=s=>440*Math.pow(2,(s-69)/12);async function Rf(s,t){const n=60/s,i=32*n,r=44100,o=new OfflineAudioContext(2,Math.ceil(i*r),r),a=o.createDynamicsCompressor();a.threshold.value=-14,a.ratio.value=4,a.connect(o.destination);const c=o.createBuffer(1,r,r),l=c.getChannelData(0);for(let x=0;x<l.length;x++)l[x]=Math.random()*2-1;const h=o.createConvolver(),u=o.createBuffer(2,r*2,r);for(let x=0;x<2;x++){const _=u.getChannelData(x);for(let b=0;b<_.length;b++)_[b]=(Math.random()*2-1)*Math.pow(1-b/_.length,3)}h.buffer=u;const f=o.createGain();f.gain.value=.22,h.connect(f),f.connect(a);const d=x=>{const _=o.createOscillator(),b=o.createGain();_.frequency.setValueAtTime(140,x),_.frequency.exponentialRampToValueAtTime(42,x+.12),b.gain.setValueAtTime(.9,x),b.gain.exponentialRampToValueAtTime(.001,x+.3),_.connect(b),b.connect(a),_.start(x),_.stop(x+.32)},p=(x,_=.45)=>{const b=o.createBufferSource();b.buffer=c;const M=o.createBiquadFilter();M.type="highpass",M.frequency.value=1400;const S=o.createGain();S.gain.setValueAtTime(_,x),S.gain.exponentialRampToValueAtTime(.001,x+.18),b.connect(M),M.connect(S),S.connect(a),S.connect(h),b.start(x),b.stop(x+.2);const C=o.createOscillator(),y=o.createGain();C.frequency.value=190,y.gain.setValueAtTime(.25,x),y.gain.exponentialRampToValueAtTime(.001,x+.08),C.connect(y),y.connect(a),C.start(x),C.stop(x+.1)},v=(x,_=.1)=>{const b=o.createBufferSource();b.buffer=c;const M=o.createBiquadFilter();M.type="highpass",M.frequency.value=7e3;const S=o.createGain();S.gain.setValueAtTime(_,x),S.gain.exponentialRampToValueAtTime(.001,x+.05),b.connect(M),M.connect(S),S.connect(a),b.start(x),b.stop(x+.06)},g=(x,_,b,M,S,C,y=0,w=a,A=1)=>{const F=o.createBiquadFilter();F.type="lowpass",F.frequency.setValueAtTime(C*2,_),F.frequency.exponentialRampToValueAtTime(C,_+Math.min(b,.3)),F.Q.value=A;const z=o.createGain();z.gain.setValueAtTime(1e-4,_),z.gain.exponentialRampToValueAtTime(S,_+.01),z.gain.setValueAtTime(S,_+b*.8),z.gain.exponentialRampToValueAtTime(1e-4,_+b);for(const B of y?[-y,y]:[0]){const V=o.createOscillator();V.type=M,V.frequency.value=O1(x),V.detune.value=B,V.connect(F),V.start(_),V.stop(_+b+.02)}F.connect(z),z.connect(w)},m=[[50,[62,65,69]],[46,[58,62,65]],[48,[60,64,67]],[45,[57,60,64]]],T=[0,1,2,1,2,0,1,2];for(let x=0;x<8;x++){const[_,b]=m[x%4],M=x*4*n;for(let S=0;S<8;S++){const C=M+S*n/2;(S%4===0||t&&S===3||S===6&&x%2)&&d(C),(S===2||S===6)&&p(C),v(C,S%2?.06:.11),t&&v(C+n/4,.04),g(_-12+(S%2?12:0)*0,C,n/2*.9,"sawtooth",.22,420,6),g(b[T[S]]+12,C,n/2*.85,"square",.05,2400,0,a)}for(const S of b)g(S,M,4*n,"sawtooth",.035,1500,12,h);for(const S of b)g(S,M,4*n,"triangle",.05,2e3,0);for(const S of[0,1.5,3])g(_,M+S*n,n*.45,"sawtooth",.08,1800,9,a,2),g(_+7,M+S*n,n*.45,"sawtooth",.07,1800,9,a,2);if(t){const S=[74,72,77,76][x%4];g(S,M,n*1.5,"square",.06,3e3,5,h),g(S-2,M+n*2,n*1.5,"square",.05,3e3,5,h)}}return o.startRendering()}async function B1(s=132){if(!(!Zt||Yl))try{Yl=await Rf(s,!1),Jd=await Rf(s*1.06,!0)}catch(t){console.warn("music",t)}}function Ua(s=!1){if(!Zt)return;Fa();const t=s?Jd:Yl;if(!t)return;Ai=Zt.createBufferSource(),Ai.buffer=t,Ai.loop=!0;const e=Zt.createGain();e.gain.value=1e-4,e.gain.exponentialRampToValueAtTime(1,Zt.currentTime+.6),Ai.connect(e),e.connect(Qs),Ai.start(),Ai._g=e}function Fa(){if(Ai){const s=Ai;try{s._g.gain.setTargetAtTime(1e-4,Zt.currentTime,.15),s.stop(Zt.currentTime+.6)}catch{}Ai=null}}let Qd=!0;function tp(s){Qd=s}function kn(s){if(Qd&&navigator.vibrate)try{navigator.vibrate(s)}catch{}}class z1{constructor(t){this.keys=new Set,this.touchSteer=0,this.touchDrift=!1,this.touchGas=!1,this.itemQueued=!1,this.pauseQueued=!1,this.usingTouch=matchMedia("(pointer: coarse)").matches,this.stickId=null,this.stickX0=0,this.gasIds=new Set,this.driftIds=new Set,addEventListener("keydown",e=>{(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," ","Space"].includes(e.key)||e.code==="Space")&&e.preventDefault(),!e.repeat&&(this.keys.add(e.code),(e.code==="KeyE"||e.code==="ControlLeft"||e.code==="ControlRight"||e.code==="KeyX")&&(this.itemQueued=!0),(e.code==="Escape"||e.code==="KeyP")&&(this.pauseQueued=!0),this.usingTouch=!1)}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.releaseAll()}),addEventListener("visibilitychange",()=>{document.hidden&&this.releaseAll()}),this.root=t,this.buildTouch()}releaseAll(){if(this.touchSteer=0,this.stickId=null,this.touchGas=!1,this.touchDrift=!1,this.gasIds.clear(),this.driftIds.clear(),!this.touchEl)return;for(const n of this.touchEl.querySelectorAll(".tb.down"))n.classList.remove("down");const t=this.touchEl.querySelector(".stick-knob");t&&(t.style.transform="");const e=this.touchEl.querySelector(".stick-base");e&&(e.classList.remove("on"),this.homeStick(e))}homeStick(t){t.classList.contains("moved")&&(t.classList.remove("moved"),t.style.left="",t.style.top="",t.style.bottom="",t.style.margin="")}buildTouch(){const t=document.createElement("div");t.className="touch",t.innerHTML='<div class="stick-zone"><div class="stick-base"><i class="stick-arrow l"></i><i class="stick-arrow r"></i><div class="stick-knob"></div></div></div><div class="tbtns"><button class="tb tb-item" data-b="item"><i></i><span data-t="item"></span></button><button class="tb tb-drift" data-b="drift"><span data-t="drift"></span></button><button class="tb tb-gas" data-b="gas"><span data-t="gas"></span></button></div>',this.root.appendChild(t),this.touchEl=t;const e=t.querySelector(".stick-zone"),n=t.querySelector(".stick-base"),i=t.querySelector(".stick-knob"),r=46,o=3,a=h=>{const u=Math.abs(h);if(u<=o)return 0;const f=Math.min(1,(u-o)/(r-o)),d=f*f*(3-2*f);return Math.sign(h)*Math.min(1,.3*f+.7*d+.12*f*(1-f))},c=h=>{let u=h.clientX-this.stickX0;u>r?(this.stickX0=h.clientX-r,u=r):u<-r&&(this.stickX0=h.clientX+r,u=-r),this.touchSteer=a(u),i.style.transform="translateX("+u*1.05+"px)"};e.addEventListener("pointerdown",h=>{if(this.stickId!==null)return;this.stickId=h.pointerId,this.usingTouch=!0,h.preventDefault();try{e.setPointerCapture(h.pointerId)}catch{}const u=n.getBoundingClientRect(),f=u.left+u.width/2,d=u.top+u.height/2,p=Math.hypot(h.clientX-f,h.clientY-d)<=u.width/2+40;if(n.classList.add("on"),p)this.stickX0=f,c(h);else{const v=e.getBoundingClientRect(),g=Math.max(v.left+4,Math.min(v.right-u.width-4,h.clientX-u.width/2)),m=Math.max(v.top+4,Math.min(v.bottom-u.height-4,h.clientY-u.height/2));n.style.left=g-v.left+"px",n.style.top=m-v.top+"px",n.style.bottom="auto",n.style.margin="0",n.classList.add("moved"),this.stickX0=h.clientX,this.touchSteer=0}}),e.addEventListener("pointermove",h=>{h.pointerId===this.stickId&&c(h)});const l=h=>{h.pointerId===this.stickId&&(this.stickId=null,this.touchSteer=0,i.style.transform="",n.classList.remove("on"),this.homeStick(n))};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l),e.addEventListener("lostpointercapture",l);for(const h of t.querySelectorAll(".tb")){const u=h.dataset.b;h.addEventListener("pointerdown",d=>{d.preventDefault();try{h.setPointerCapture(d.pointerId)}catch{}h.classList.add("down"),this.usingTouch=!0,u==="item"&&(this.itemQueued=!0),u==="drift"&&(this.driftIds.add(d.pointerId),this.touchDrift=!0),u==="gas"&&(this.gasIds.add(d.pointerId),this.touchGas=!0)});const f=d=>{u==="drift"?(this.driftIds.delete(d.pointerId),this.touchDrift=this.driftIds.size>0,this.touchDrift||h.classList.remove("down")):u==="gas"?(this.gasIds.delete(d.pointerId),this.touchGas=this.gasIds.size>0,this.touchGas||h.classList.remove("down")):h.classList.remove("down")};h.addEventListener("pointerup",f),h.addEventListener("pointercancel",f),h.addEventListener("lostpointercapture",f),h.addEventListener("contextmenu",d=>d.preventDefault())}}show(t){this.touchEl.classList.toggle("show",t&&this.usingTouch),t||this.releaseAll()}read(){const t=this.keys;let e=0;(t.has("ArrowLeft")||t.has("KeyA"))&&(e-=1),(t.has("ArrowRight")||t.has("KeyD"))&&(e+=1);const n=t.has("ArrowUp")||t.has("KeyW"),i=t.has("ArrowDown")||t.has("KeyS"),r=t.has("Space")||t.has("ShiftLeft")||t.has("ShiftRight")||this.touchDrift;this.usingTouch&&(e=this.touchSteer);const o=this.usingTouch?{steer:-e,throttle:this.touchGas?1:0,brake:0,drift:r,item:this.itemQueued,touch:!0}:{steer:-e,throttle:n?1:0,brake:i?1:0,drift:r,item:this.itemQueued,touch:!1};return this.itemQueued=!1,o}takePause(){const t=this.pauseQueued;return this.pauseQueued=!1,t}}const k1="modulepreload",V1=function(s,t){return new URL(s,t).href},Cf={},cs=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let o=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");i=o(e.map(h=>{if(h=V1(h,n),h in Cf)return;Cf[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const g=a[v];if(g.href===h&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":k1,u||(p.as="script"),p.crossOrigin="",p.href=h,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((v,g)=>{p.addEventListener("load",v),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},ep="eve-kart-demo-lang",co=[{id:"pl",short:"PL",name:"Polski",html:"pl"},{id:"en",short:"EN",name:"English",html:"en"},{id:"es",short:"ES",name:"Español",html:"es"},{id:"pt",short:"PT",name:"Português",html:"pt"},{id:"it",short:"IT",name:"Italiano",html:"it"},{id:"fr",short:"FR",name:"Français",html:"fr"},{id:"de",short:"DE",name:"Deutsch",html:"de"},{id:"ja",short:"JA",name:"日本語",html:"ja"},{id:"zh",short:"中文",name:"简体中文",html:"zh-Hans"}],H1=co.map(s=>s.id),ua=s=>{const t=String(s||"").toLowerCase().replace("_","-").split("-")[0];return H1.includes(t)?t:null};function G1(){try{const s=ua(new URLSearchParams(location.search).get("lang"));if(s)return s}catch{}try{const s=ua(localStorage.getItem(ep));if(s)return s}catch{}for(const s of[...navigator.languages||[],navigator.language||""]){const t=ua(s);if(t)return t}return"en"}let ci=G1();const qr={},W1=Object.assign({"./locales/de.js":()=>cs(()=>import("./de-D-MEaYG4.js"),[],import.meta.url),"./locales/es.js":()=>cs(()=>import("./es-C1tmFLOX.js"),[],import.meta.url),"./locales/fr.js":()=>cs(()=>import("./fr-BoQqYxd0.js"),[],import.meta.url),"./locales/it.js":()=>cs(()=>import("./it-GULb2o06.js"),[],import.meta.url),"./locales/ja.js":()=>cs(()=>import("./ja-CkweecZm.js"),[],import.meta.url),"./locales/pt.js":()=>cs(()=>import("./pt-ByBPxX72.js"),[],import.meta.url),"./locales/zh.js":()=>cs(()=>import("./zh-DRxbC7vt.js"),[],import.meta.url)});function np(s){if(s==="pl"||s==="en"||qr[s])return Promise.resolve();const t=W1["./locales/"+s+".js"];return t?t().then(e=>{qr[s]=e.default}).catch(()=>{qr[s]={}}):Promise.resolve()}const Ea=()=>ci;function Rt(s,t){return{pl:s,en:t}}function X1(s,t){if(s==null)return"";let e;return typeof s=="string"?e=s:ci==="pl"?e=s.pl:ci==="en"?e=s.en:e=qr[ci]&&qr[ci][s.en]||s.en,e}const de=(s,t)=>X1(q1[s]);async function ip(s,{syncUrl:t=!0}={}){if(s=ua(s),!!s){await np(s),ci=s;try{localStorage.setItem(ep,ci)}catch{}if(document.documentElement.lang=(co.find(e=>e.id===ci)||co[1]).html,document.title="Eve Kart — "+de("demoTitle"),t){const e=new URL(location.href);e.searchParams.set("lang",ci),history.replaceState(null,"",e.pathname+e.search+e.hash)}}}function Hc(s){switch(ci){case"en":return s+(s===1?"st":s===2?"nd":s===3?"rd":"th");case"fr":return s+(s===1?"er":"e");case"es":case"it":case"pt":return s+"º";case"ja":return s+"位";case"zh":return"第"+s+"名";default:return s+"."}}const q1={demoTitle:Rt("Demo · Crimson Cathedral","Demo · Crimson Cathedral"),subtitle:Rt("Wyścigi pod szkarłatnym księżycem","Racing under the crimson moon"),play:Rt("Graj","Race"),settings:Rt("Ustawienia","Settings"),back:Rt("Wstecz","Back"),tapToStart:Rt("Dotknij, aby zacząć","Tap to start"),chooseRacer:Rt("Wybierz kierowcę","Choose your racer"),comingSoon:Rt("Wkrótce","Coming soon"),moreSoon:Rt("Kolejne kierowczynie dołączą wkrótce","More racers are joining soon"),socials:Rt("Strona i profile","Website & socials"),speed:Rt("Prędkość","Speed"),accel:Rt("Przyspieszenie","Acceleration"),handling:Rt("Prowadzenie","Handling"),weight:Rt("Waga","Weight"),kart:Rt("Gokart","Kart"),homeTrack:Rt("Tor domowy","Home track"),evetag:Rt("Gotycka gitarzystka nocy","Gothic guitarist of the night"),difficulty:Rt("Poziom trudności","Difficulty"),easy:Rt("Łatwy","Easy"),normal:Rt("Normalny","Normal"),hard:Rt("Trudny","Hard"),startRace:Rt("Startuj","Start race"),laps3:Rt("3 okrążenia · 6 kierowców","3 laps · 6 racers"),loading:Rt("Ładowanie toru…","Loading track…"),tip1:Rt("Przytrzymaj drift w zakręcie, aż iskry zmienią kolor na fioletowy — puść, by dostać turbo.","Hold drift through a corner until the sparks turn purple, then let go for a turbo."),tip2:Rt("Na skoczni naciśnij drift w powietrzu — trik daje doładowanie przy lądowaniu.","Press drift in mid-air off the ramp: a trick gives you a boost when you land."),tip3:Rt("Kolczastą Różę zostawiasz za sobą. Widmowy Nietoperz sam goni rywala przed tobą.","The Thorn Rose is dropped behind you. The Spectral Bat chases the racer ahead of you."),tip4:Rt("Świecące strzałki na drodze dają krótkie przyspieszenie.","Glowing arrows on the road give you a quick boost."),lap:Rt("Okr.","Lap"),finalLap:Rt("Ostatnie okrążenie!","Final lap!"),wrongWay:Rt("Zły kierunek!","Wrong way!"),go:Rt("START!","GO!"),finish:Rt("Meta!","Finish!"),results:Rt("Wyniki","Results"),time:Rt("Czas","Time"),bestLap:Rt("Najlepsze okrążenie","Best lap"),victory:Rt("Zwycięstwo!","Victory!"),podium:Rt("Podium!","Podium!"),finished:Rt("Ukończono","Finished"),raceAgain:Rt("Jeszcze raz","Race again"),menu:Rt("Menu","Menu"),changeRacer:Rt("Zmień kierowcę","Change racer"),paused:Rt("Pauza","Paused"),resume:Rt("Wznów","Resume"),restart:Rt("Od nowa","Restart"),quit:Rt("Wyjdź do menu","Quit to menu"),language:Rt("Język","Language"),quality:Rt("Grafika","Graphics"),low:Rt("Niska","Low"),medium:Rt("Średnia","Medium"),high:Rt("Wysoka","High"),qualityHint:Rt("Niższa jakość = płynniej na słabszych telefonach. Zmiana obowiązuje od następnego wyścigu.","Lower = smoother on weaker phones. Applies from the next race."),haptics:Rt("Wibracje","Vibration"),on:Rt("Wł.","On"),off:Rt("Wył.","Off"),music:Rt("Muzyka","Music"),sfx:Rt("Efekty","Sound effects"),controls:Rt("Sterowanie","Controls"),ctrlKeys:Rt("Klawiatura: ←/→ lub A/D — skręt · ↑/W — gaz · ↓/S — hamulec · Spacja/Shift — drift · E/Ctrl — przedmiot · Esc — pauza","Keyboard: ←/→ or A/D steer · ↑/W gas · ↓/S brake · Space/Shift drift · E/Ctrl item · Esc pause"),ctrlTouch:Rt("Dotyk: lewy kciuk — okrągły drążek do skręcania · prawy kciuk — trzymaj GAZ, aby jechać (puść, aby zwolnić), DRIFT i PRZEDMIOT","Touch: left thumb uses the round joystick to steer · right thumb: hold GAS to drive (release to slow down), DRIFT and ITEM"),drift:Rt("DRIFT","DRIFT"),item:Rt("PRZEDMIOT","ITEM"),brake:Rt("HAMULEC","BRAKE"),gas:Rt("GAZ","GAS"),rotate:Rt("Obróć telefon poziomo","Turn your phone sideways"),playAnyway:Rt("Graj mimo to","Play anyway"),boost:Rt("Nocny Zryw","Night Rush"),thorns:Rt("Kolczasta Róża","Thorn Rose"),bat:Rt("Widmowy Nietoperz","Spectral Bat"),you:Rt("Ty","You"),dnf:Rt("w trasie","racing"),fullscreen:Rt("Pełny ekran","Fullscreen"),demoBadge:Rt("DEMO","DEMO")},j1={boost:'<svg viewBox="0 0 64 64"><defs><linearGradient id="ib" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff2d55"/><stop offset=".55" stop-color="#ff7a3a"/><stop offset="1" stop-color="#ffe08a"/></linearGradient></defs><path d="M33 3c3 12 17 18 17 35a18 18 0 0 1-36 0c0-9 5-14 8-18 1 7 4 10 8 10-3-10 0-20 3-27z" fill="url(#ib)" stroke="#3a0610" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 32c2 6 8 9 8 15a8 8 0 0 1-16 0c0-4 3-7 5-9 0 3 2 4 3 4-1-4-1-7 0-10z" fill="#fff4c8" opacity=".9"/></svg>',thorns:'<svg viewBox="0 0 64 64"><path d="M32 33c-2 10 3 18-2 28" stroke="#2f6a2a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M31 45l-8-4M31 53l8-3M30 39l6-3" stroke="#2f6a2a" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="21" r="16" fill="#7a0820" stroke="#2a0208" stroke-width="2"/><path d="M32 8c-8 2-11 10-6 16 5 5 13 2 14-5 1-5-3-9-8-11z" fill="#d0183e"/><path d="M25 19c2 6 10 7 14 1M18 23c3 9 15 13 25 6" stroke="#46030f" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="32" cy="18" r="3" fill="#ff5a7a"/></svg>',bat:'<svg viewBox="0 0 64 64"><path d="M32 24c-2 0-3.5-5-3.5-5L26 25C19 18 9 18 2 23c7 2 10 8 10 14 4-4 10-4 13 1 1-5 4-8 7-8s6 3 7 8c3-5 9-5 13-1 0-6 3-12 10-14-7-5-17-5-24 2l-2.5-6S34 24 32 24z" fill="#1c0a28" stroke="#c070ff" stroke-width="2.2" stroke-linejoin="round"/><circle cx="29.6" cy="28" r="1.8" fill="#ff2448"/><circle cx="34.4" cy="28" r="1.8" fill="#ff2448"/></svg>'},Pf={web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',fb:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1z"/></svg>',x:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.2 3h3l-6.6 7.5L22 21h-6.1l-4.8-6.3L5.6 21H2.6l7-8L2 3h6.2l4.3 5.7L18.2 3zm-1.1 16.2h1.7L7.1 4.7H5.3l11.8 14.5z"/></svg>'},Y1=s=>s.socials&&s.socials.length?'<div class="socials"><div class="lbl" data-t="socials">'+de("socials")+'</div><div class="soc-row">'+s.socials.map(t=>'<a class="soc-pill" href="'+t.url+'" target="_blank" rel="noopener noreferrer">'+(Pf[t.id]||Pf.web)+"<span>"+t.label+"</span></a>").join("")+"</div></div>":"",K1='<svg class="bat" viewBox="0 0 64 40"><path d="M32 14c-2 0-3.5-5-3.5-5L26 15C19 8 9 8 2 13c7 2 10 8 10 14 4-4 10-4 13 1 1-5 4-8 7-8s6 3 7 8c3-5 9-5 13-1 0-6 3-12 10-14-7-5-17-5-24 2l-2.5-6S34 14 32 14z"/></svg>',Z1='<svg viewBox="0 0 60 80"><path d="M30 8c-9 0-14 7-14 15 0 6 2 10 5 13-8 3-14 10-15 22v14h48V58c-1-12-7-19-15-22 3-3 5-7 5-13 0-8-5-15-14-15z" fill="#ffffff22" stroke="#ffffff44"/><text x="30" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff66">?</text></svg>',qe=s=>'<span data-t="'+s+'">'+de(s)+"</span>";function bi(s){const t=document.createElement("div");return t.innerHTML=s.trim(),t.firstElementChild}function sp(s=document){for(const t of s.querySelectorAll("[data-t]"))t.textContent=de(t.dataset.t)}const Gc=s=>new URL("assets/"+s,document.baseURI).href;function J1(s,t){const e={};e.title=bi('<section class="screen" id="title"><div class="col"><span class="badge" data-t="demoBadge">'+de("demoBadge")+'</span><h1 class="logo">'+K1+'EVE KART<em>CRIMSON CATHEDRAL</em></h1><p class="sub" data-t="subtitle">'+de("subtitle")+'</p><div class="row"><button class="btn primary" data-a="play">'+qe("play")+'</button><button class="btn ghost" data-a="settings">'+qe("settings")+'</button></div><div class="tload"><div class="loadbar"><i></i></div><div class="loadtxt" style="margin-top:6px">'+qe("loading")+'</div></div></div><div class="langs"></div></section>'),s.appendChild(e.title);const n=e.title.querySelector(".langs");for(const h of co){const u=bi('<button data-l="'+h.id+'" title="'+h.name+'">'+h.short+"</button>");u.onclick=()=>t.lang(h.id),n.appendChild(u)}e.markLang=()=>{for(const u of s.querySelectorAll("[data-l]"))u.classList.toggle("on",u.dataset.l===Ea());const h=s.querySelector("#set-lang");h&&(h.value=Ea())},e.setLoad=h=>{for(const u of s.querySelectorAll(".loadbar i"))u.style.width=Math.round(h*100)+"%";e.title.querySelector(".tload").classList.toggle("hidden",h>=1)};const i=ur[0],r=h=>'<span class="pips">'+[1,2,3,4,5].map(u=>'<i class="'+(u<=h?"on":"")+'"></i>').join("")+"</span>";e.select=bi('<section class="screen" id="select"><div class="hdr"><button class="icon-btn" data-a="back" aria-label="back">‹</button><h2 data-t="chooseRacer">'+de("chooseRacer")+'</h2></div><div class="sel-main"><div class="card"><img alt="Eve" src="'+Gc("img/eve_select.webp")+'"><div class="nm">'+i.name+'<small data-t="evetag">'+de("evetag")+'</small></div></div><div class="info"><div class="kv">'+qe("kart")+": <b>"+i.kart.name+'</b></div><div class="kv">'+qe("homeTrack")+": <b>Crimson Cathedral</b></div>"+["speed","accel","handling","weight"].map(h=>'<div class="stat">'+qe(h)+r(i.stats[h])+"</div>").join("")+Y1(i)+'<div><div class="lbl" data-t="moreSoon">'+de("moreSoon")+'</div><div class="slots">'+ur.map((h,u)=>h.playable?'<div class="slot cur"><img alt="" src="'+Gc("img/eve_select.webp")+'"></div>':'<div class="slot" style="border-color:'+h.colors.ui+'55">'+Z1+'<span data-t="comingSoon">'+de("comingSoon")+"</span></div>").join("")+'</div></div></div></div><div class="sel-foot"><div><div class="lbl" data-t="difficulty">'+de("difficulty")+'</div><div class="seg" id="diff">'+["easy","normal","hard"].map(h=>'<button data-d="'+h+'">'+qe(h)+"</button>").join("")+'</div></div><div class="row"><span class="kv" data-t="laps3">'+de("laps3")+'</span><button class="btn primary" data-a="start">'+qe("startRace")+" ›</button></div></div></section>"),s.appendChild(e.select),e.markDiff=h=>{for(const u of e.select.querySelectorAll("[data-d]"))u.classList.toggle("on",u.dataset.d===h)};for(const h of e.select.querySelectorAll("[data-d]"))h.onclick=()=>t.diff(h.dataset.d);for(const h of e.select.querySelectorAll(".soc-pill"))h.addEventListener("pointerdown",u=>u.stopPropagation()),h.addEventListener("click",u=>{u.stopPropagation(),t.click?.()});e.loading=bi('<section class="screen" id="loading"><h3 data-t="loading">'+de("loading")+'</h3><div class="loadbar"><i></i></div><p class="tip"></p></section>'),s.appendChild(e.loading),e.loading.style.background="linear-gradient(90deg, rgba(11,6,16,.92) 0%, rgba(11,6,16,.55) 45%, rgba(11,6,16,.25) 100%), linear-gradient(0deg, rgba(11,6,16,.9) 0%, rgba(11,6,16,0) 45%), url("+Gc(innerWidth>1e3?"img/keyart.webp":"img/keyart_s.webp")+") center / cover no-repeat #0b0610",e.tip=()=>{const h="tip"+(1+Math.floor(Math.random()*4)),u=e.loading.querySelector(".tip");u.dataset.t=h,u.textContent=de(h)},e.hud=bi('<section class="screen" id="hud"><div class="tl"><div class="itembox"></div><div class="lapbox"><div class="lap"></div><div class="timer"></div></div></div><div class="tr"><canvas class="mini"></canvas><button class="icon-btn pausebtn" data-a="pause" aria-label="pause">❚❚</button></div><div class="posbig"></div><div class="speedo"><span class="kmh">0</span><small>KM/H</small><div class="bar"><i></i></div></div><div class="banner"></div><div class="count"></div><div class="wrong hidden" data-t="wrongWay">'+de("wrongWay")+"</div></section>"),s.appendChild(e.hud);const o=h=>e.hud.querySelector(h);e.h={item:o(".itembox"),lap:o(".lap"),timer:o(".timer"),mini:o(".mini"),pos:o(".posbig"),kmh:o(".kmh"),bar:o(".speedo .bar i"),banner:o(".banner"),count:o(".count"),wrong:o(".wrong")};let a={};e.setHUD=h=>{if(h.lap!==a.lap&&(e.h.lap.innerHTML=de("lap")+" <b>"+h.lap+"</b><small>/"+h.laps+"</small>"),h.time!==a.time&&(e.h.timer.textContent=h.time),h.pos!==a.pos){const f=Hc(h.pos).match(/^(\D*)(\d+)(.*)$/);e.h.pos.innerHTML=(f[1]?"<small>"+f[1]+"</small>":"")+f[2]+"<small>"+f[3]+"</small>",a.pos&&(e.h.pos.classList.remove("bump"),e.h.pos.offsetWidth,e.h.pos.classList.add("bump"))}h.kmh!==a.kmh&&(e.h.kmh.textContent=h.kmh,e.h.bar.style.width=Math.min(100,h.kmh/1.5)+"%");const u=h.roulette?"roll":h.item||"";if(u!==a.itemKey||h.roulette&&Math.floor(h.rt*12)!==a.rf){const f=h.roulette?["boost","thorns","bat"][Math.floor(h.rt*12)%3]:h.item;e.h.item.innerHTML=f?j1[f]:"",e.h.item.classList.toggle("ready",!!h.item&&!h.roulette),a.rf=Math.floor(h.rt*12)}e.h.wrong.classList.toggle("hidden",!h.wrong),a={...h,itemKey:u,rf:a.rf}},e.resetHUD=()=>{a={}},e.banner=h=>{const u=e.h.banner;u.textContent=h,u.classList.remove("show"),u.offsetWidth,u.classList.add("show")},e.count=(h,u)=>{e.h.count.innerHTML=h?'<span class="'+(u?"go":"")+'">'+h+"</span>":""},e.results=bi('<section class="screen" id="results"><div class="res"><h2></h2><div class="big"></div><div class="tbl"></div><div class="row" style="margin-top:6px"><button class="btn primary" data-a="again">'+qe("raceAgain")+'</button><button class="btn ghost" data-a="change">'+qe("changeRacer")+'</button><button class="btn ghost" data-a="menu">'+qe("menu")+"</button></div></div></section>"),s.appendChild(e.results),e.showResults=(h,u)=>{const f=e.results,d=h.findIndex(p=>p.me)+1;f.querySelector("h2").textContent=de(d===1?"victory":d<=3?"podium":"finished"),f.querySelector(".big").textContent=Hc(d)+" · "+de("time")+" "+u.time+" · "+de("bestLap")+" "+u.best,f.querySelector(".tbl").innerHTML=h.map((p,v)=>'<div class="tr-row'+(p.me?" me":"")+'" style="animation-delay:'+v*.07+'s"><b>'+Hc(v+1)+'</b><span><i style="background:'+p.color+'"></i>'+p.name+'</span><span class="tm">'+p.time+"</span></div>").join("")},e.pause=bi('<div class="overlay" id="pause"><div class="panel"><h2 data-t="paused">'+de("paused")+'</h2><div class="btns"><button class="btn primary" data-a="resume">'+qe("resume")+'</button><button class="btn ghost" data-a="restart">'+qe("restart")+'</button><button class="btn ghost" data-a="settings">'+qe("settings")+'</button><button class="btn ghost" data-a="quit">'+qe("quit")+'</button></div><p class="hint" data-t="ctrlKeys">'+de("ctrlKeys")+'</p><p class="hint" data-t="ctrlTouch">'+de("ctrlTouch")+"</p></div></div>"),s.appendChild(e.pause),e.settings=bi('<div class="overlay" id="settings"><div class="panel"><h2 data-t="settings">'+de("settings")+'</h2><div class="set-row"><span data-t="language">'+de("language")+'</span><select id="set-lang">'+co.map(h=>'<option value="'+h.id+'">'+h.name+"</option>").join("")+'</select></div><div class="set-row"><span data-t="quality">'+de("quality")+'</span><div class="seg" id="set-q">'+["low","medium","high"].map(h=>'<button data-q="'+h+'">'+qe(h)+"</button>").join("")+'</div></div><p class="hint" data-t="qualityHint">'+de("qualityHint")+'</p><div class="set-row"><span data-t="haptics">'+de("haptics")+'</span><div class="seg" id="set-hap"><button data-h="1">'+qe("on")+'</button><button data-h="0">'+qe("off")+'</button></div></div><div class="set-row"><span data-t="music">'+de("music")+'</span><input type="range" id="set-mus" min="0" max="1" step="0.05"></div><div class="set-row"><span data-t="sfx">'+de("sfx")+'</span><input type="range" id="set-sfx" min="0" max="1" step="0.05"></div><div class="lbl" data-t="controls" style="margin-top:4px">'+de("controls")+'</div><p class="hint" data-t="ctrlKeys">'+de("ctrlKeys")+'</p><p class="hint" data-t="ctrlTouch">'+de("ctrlTouch")+'</p><div class="btns"><button class="btn primary" data-a="closeSettings">'+qe("back")+"</button></div></div></div>"),s.appendChild(e.settings);const c=e.settings;c.querySelector("#set-lang").onchange=h=>t.lang(h.target.value);for(const h of c.querySelectorAll("[data-q]"))h.onclick=()=>t.set("quality",h.dataset.q);for(const h of c.querySelectorAll("[data-h]"))h.onclick=()=>t.set("haptics",h.dataset.h==="1");c.querySelector("#set-mus").oninput=h=>t.set("music",+h.target.value),c.querySelector("#set-sfx").oninput=h=>t.set("sfx",+h.target.value),e.syncSettings=h=>{for(const u of c.querySelectorAll("[data-q]"))u.classList.toggle("on",u.dataset.q===h.quality);for(const u of c.querySelectorAll("[data-h]"))u.classList.toggle("on",u.dataset.h==="1"==!!h.haptics);c.querySelector("#set-mus").value=h.music,c.querySelector("#set-sfx").value=h.sfx,e.markLang()},e.rotate=bi('<div id="rotate"><svg viewBox="0 0 64 64" fill="none" stroke="#ff2d55" stroke-width="3"><rect x="20" y="6" width="24" height="44" rx="4"/><circle cx="32" cy="43" r="2"/></svg><span data-t="rotate">'+de("rotate")+'</span><button class="btn primary" id="rot-dismiss" type="button" data-t="playAnyway">'+de("playAnyway")+"</button></div>"),s.appendChild(e.rotate),e.setRotate=h=>e.rotate.classList.toggle("on",!!h);const l=h=>{h.stopPropagation(),t.dismissRotate?.()};return e.rotate.querySelector("#rot-dismiss").addEventListener("click",l),e.rotate.addEventListener("click",l),s.addEventListener("click",h=>{const u=h.target.closest("[data-a]");u&&(t.click?.(),t.action(u.dataset.a))}),e.show=h=>{for(const u of["title","select","loading","hud","results"])e[u].classList.toggle("on",u===h)},e.overlay=(h,u)=>e[h].classList.toggle("on",u),e}function rp(s,t,e="medium"){const n=new dh;n.environment=s,n.background=new Bt(722448),n.fog=new fh(722448,9,26);const i=Xd(t),r=Yd();i.userData.seat.add(r),Na(i,M=>M.userData.keep);const o=new se;o.add(i),n.add(o);const a=new St(new Ae(2.6,2.75,.18,64),new le({color:1379096,roughness:.22,metalness:.4}));a.position.y=-.09,a.receiveShadow=!0,o.add(a);const c=new St(new on(2.62,.035,8,96),new le({color:0,emissive:16720968,emissiveIntensity:2.4}));c.rotation.x=Math.PI/2,c.position.y=.01,o.add(c);for(let M=0;M<24;M++){const S=M/24*Math.PI*2,C=new St(new ne(.05,.02,.22),new le({color:0,emissive:M%2?11685375:16720968,emissiveIntensity:1.6}));C.position.set(Math.cos(S)*2.35,.005,Math.sin(S)*2.35),C.rotation.y=-S,o.add(C)}const l=new St(new gs(30,48),new le({color:788240,roughness:.55,metalness:.2}));l.rotation.x=-Math.PI/2,l.position.y=-.18,l.receiveShadow=!0,n.add(l);const h=new le({color:1839648,roughness:.8}),u=new mi;u.moveTo(-1.6,0),u.lineTo(-1.6,3.2),u.quadraticCurveTo(-1.5,5,0,6),u.quadraticCurveTo(1.5,5,1.6,3.2),u.lineTo(1.6,0),u.lineTo(1.3,0),u.lineTo(1.3,3.2),u.quadraticCurveTo(1.2,4.6,0,5.5),u.quadraticCurveTo(-1.2,4.6,-1.3,3.2),u.lineTo(-1.3,0);const f=new Ui(u,{depth:.4,bevelEnabled:!1});for(let M=-2;M<=2;M++){const S=new St(f,h),C=M*.42;S.position.set(Math.sin(C)*9,-.18,-Math.cos(C)*9),S.rotation.y=-C,n.add(S);const y=new St(new Ve(2.4,5),new je({color:M%2?3804240:5900828,transparent:!0,opacity:.55}));y.position.copy(S.position).multiplyScalar(1.02),y.position.y=2.4,y.rotation.y=-C,n.add(y)}n.add(new Dd(6970024,1707024,.5));const d=new aa(16769256,60,20,.55,.6,1.4);d.position.set(3.5,5.5,4.5),d.castShadow=e!=="low";const p=e==="high"?1024:512;d.shadow.mapSize.set(p,p),d.shadow.bias=-4e-4,d.shadow.normalBias=.02,n.add(d),n.add(d.target);const v=new aa(16720968,80,20,.7,.7,1.4);v.position.set(-4.5,3.2,-3.5),n.add(v),n.add(v.target);const g=new aa(11030015,70,20,.7,.7,1.4);g.position.set(4.5,2.6,-4),n.add(g),n.add(g.target);const m=120,T=new Float32Array(m*3);for(let M=0;M<m;M++)T[M*3]=(Math.random()-.5)*14,T[M*3+1]=Math.random()*6,T[M*3+2]=(Math.random()-.5)*10-2;const x=new ve;x.setAttribute("position",new Se(T,3));const _=new Zs(x,new Ks({map:Ma(),size:.09,color:16738938,transparent:!0,depthWrite:!1,blending:Gn}));n.add(_);const b=new un(36,1,.1,100);return{scene:n,cam:b,dispose(){const M=new Set;n.traverse(S=>{S.geometry&&!M.has(S.geometry)&&(M.add(S.geometry),S.geometry.dispose());const C=Array.isArray(S.material)?S.material:S.material?[S.material]:[];for(const y of C)M.has(y)||(M.add(y),y.dispose());S.isLight&&S.shadow&&(S.shadow.map?.dispose(),S.shadow.mapPass?.dispose(),S.dispose?.())}),n.clear()},update(M,S){o.rotation.y=.9+M*.32,qd(i,{speed:0,steer:Math.sin(M*.8)*.25,dt:0}),Kd(r,{steer:Math.sin(M*.8)*.25,t:M,boost:0,drift:0,wheel:i.userData.body.userData.steer}),c.material.emissiveIntensity=2+Math.sin(M*2)*.5;const C=x.attributes.position.array;for(let A=0;A<m;A++)C[A*3+1]+=.004,C[A*3+1]>6&&(C[A*3+1]=0);x.attributes.position.needsUpdate=!0,b.aspect=S;const y=S>1.7?6.4:7.6;b.position.set(0,1.55,y);const w=S>1.3?-1.45*Math.min(1.4,S/1.6):0;b.lookAt(w,.55,0),b.updateProjectionMatrix()}}}const $1=(s,t,e)=>s.userData.isEve?Kd(s,{...t,wheel:e}):m1(s,t),ps=3,Q1=Math.min(.3,+new URLSearchParams(location.search).get("dtcap")||.05),op="eve-kart-demo-settings",Zl=new URLSearchParams(location.search),lo=matchMedia("(pointer: coarse)").matches;function tS(){if(!lo)return"high";const s=navigator.deviceMemory||4,t=navigator.hardwareConcurrency||4;return s<=3||t<=4?"low":"medium"}const Be=Object.assign({quality:tS(),haptics:!0,music:.55,sfx:.8,diff:"normal"},(()=>{try{return JSON.parse(localStorage.getItem(op))||{}}catch{return{}}})());["low","medium","high"].includes(Zl.get("q"))&&(Be.quality=Zl.get("q"));const If=()=>{try{localStorage.setItem(op,JSON.stringify(Be))}catch{}};tp(Be.haptics);Lh(Be.music,Be.sfx);const fr=Vy["crimson-cathedral"],Le=new Hy(fr),Aa=T1(Le),Dr=(s,t)=>{let e=s-t;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e},fa=s=>{if(!isFinite(s)||s<=0)return"--:--.--";const t=Math.floor(s/60),e=s-t*60;return t+":"+(e<10?"0":"")+e.toFixed(2)},eS=s=>"#"+s.toString(16).padStart(6,"0"),P={state:"boot",phase:"idle",quality:null,renderer:null,scene:null,cam:null,post:null,world:null,fx:null,items:null,meshes:[],karts:[],ais:[],player:null,ranking:[],raceTime:0,countT:0,introT:0,finishT:0,paused:!1,attract:!1,shot:0,shotT:0,resScale:1,frameMs:16,showroom:null,showPost:null,buildPromise:null,buildProgress:0,lastBanner:""};window.__game=P;P.track=Le;P.line=Aa;P.settings=Be;const Ms=new z1(document.getElementById("ui"));window.__inp=Ms;const he=J1(document.getElementById("ui"),{dismissRotate:()=>{Jl=!0,Nh(),ap(),Di(),setTimeout(Di,250)},lang:async s=>{await ip(s),sp(),he.markLang(),he.resetHUD()},diff:s=>{Be.diff=s,If(),he.markDiff(s)},set:(s,t)=>{Be[s]=t,If(),s==="haptics"&&(tp(t),t&&kn(30)),(s==="music"||s==="sfx")&&Lh(Be.music,Be.sfx),he.syncSettings(Be)},click:()=>{rn("ui")},action:s=>nS[s]?.()}),nS={play:()=>{ap(),Nf()},settings:()=>{P.state,he.syncSettings(Be),he.overlay("settings",!0)},closeSettings:()=>{he.overlay("settings",!1)},back:()=>da(),start:()=>Wc(),pause:()=>js(!0),resume:()=>js(!1),restart:()=>{js(!1),Wc()},quit:()=>{js(!1),da()},again:()=>Wc(),change:()=>Nf(),menu:()=>da()};function ap(){if(lo)try{const s=document.documentElement;(s.requestFullscreen?s.requestFullscreen({navigationUI:"hide"}):Promise.resolve()).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})}catch{}}let Pn=!1;function cp(){Pn||(Pn=!0,D1(),Lh(Be.music,Be.sfx),B1(fr.music?.bpm||132).then(()=>{(P.state==="title"||P.state==="select")&&Ua(!1)}))}addEventListener("pointerdown",cp,{capture:!0});addEventListener("keydown",cp,{capture:!0});function lp(){if(P.showroom){try{P.showroom.dispose?.()}catch{}P.showroom=null,P.showPost=null}}function iS(s,t){s.addEventListener("webglcontextlost",e=>{e.preventDefault(),P.renderer===t&&!t.__eveRetired&&(P.contextLost=!0)},!1),s.addEventListener("webglcontextrestored",()=>{if(P.renderer!==t)return;lo&&(Be.quality="low"),P.quality=null,P.buildPromise=null,lp(),Or++;const e=P.state;hp(Be.quality).then(()=>{P.contextLost=!1,Di(),e==="select"?P.showroom=rp(P.scene.environment,ur[0].kart,lo?"low":P.quality):e==="title"&&P.karts.length===0&&(Fh(!0),P.phase="race")}).catch(()=>{P.contextLost=!1})},!1)}let Or=0;async function hp(s){const t=++Or;if(P.quality=s,await v1(),t!==Or)return;c1(s),P.renderer&&(P.renderer.__eveRetired=!0,P.renderer.dispose(),P.renderer.forceContextLoss?.());const e=document.getElementById("gl"),n=e.cloneNode(!1);e.replaceWith(n);const i=r1(n,s);P.renderer=i,i.info.autoReset=!1,iS(n,i);const r=new dh;r.environment=M1(i),P.scene=r,P.cam=new un(62,innerWidth/innerHeight,.1,1600);const a=await KM({track:Le,def:fr,renderer:i,scene:r,quality:s,onProgress:f=>{P.buildProgress=f*.85,he.setLoad(P.buildProgress)}});if(t!==Or){i.__eveRetired=!0,i.dispose();return}P.world=a;const c=[],l=[ur[0],...Zd];for(let f=0;f<l.length;f++){const d=l[f],p=Xd(d.kart),v=d.driver==="eve"?Yd():p1(d.kart);if(p.userData.seat.add(v),Na(p,g=>g.userData.keep),p.userData.driver=v,p.rotation.order="YXZ",p.traverse(g=>{(g.isMesh||g.isSkinnedMesh)&&(g.frustumCulled=!1,g.geometry&&(g.geometry.computeBoundingSphere(),g.geometry.computeBoundingBox()))}),r.add(p),c.push(p),P.buildProgress=.85+.1*(f+1)/l.length,he.setLoad(P.buildProgress),await new Promise(g=>setTimeout(g,0)),t!==Or){i.__eveRetired=!0,i.dispose();return}}P.meshes=c,P.fx=new E1(r,s),P.items=new L1(r,Le,fr,P.fx,{play:oS}),P.post=new a1(i,r,P.cam,s),P.resScale=1,P.showroom=null,P.showPost=null;const h=P.items.roseProto.clone(),u=P.items.batProto.clone();r.add(h,u);try{i.compile(r,P.cam)}catch{}r.remove(h,u),P.buildProgress=1,he.setLoad(1)}function Oa(){return P.quality===Be.quality&&P.buildPromise||(P.quality=Be.quality,P.buildPromise=hp(Be.quality)),P.buildPromise}let Jl=!1,ls=0;function sS(){if((screen.orientation&&typeof screen.orientation.type=="string"?screen.orientation.type:"").startsWith("landscape")||typeof window.orientation=="number"&&Math.abs(window.orientation)===90||window.matchMedia&&window.matchMedia("(orientation: landscape)").matches)return!0;const t=window.visualViewport?window.visualViewport.width:innerWidth,e=window.visualViewport?window.visualViewport.height:innerHeight;return t>=e*.98}function Lf(){return(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0)&&!sS()}function Nh(){const s=Lf()&&!Jl;he?.setRotate?.(s),s&&!ls?ls=setInterval(()=>{(!Lf()||Jl)&&(clearInterval(ls),ls=0,Di())},300):!s&&ls&&(clearInterval(ls),ls=0)}function Di(){Nh(),P.post&&(P.post.resize(),Uh(),P.fx?.setScale(innerHeight*P.renderer.getPixelRatio()),P.state==="race"&&P.track&&dp())}let Df=0;function up(){Di(),clearTimeout(Df),Df=setTimeout(Di,180)}addEventListener("resize",Di);addEventListener("orientationchange",up);screen.orientation?.addEventListener?.("change",up);window.visualViewport?.addEventListener?.("resize",Di);function Uh(){const s=P.post.dpr*P.resScale;P.renderer.setPixelRatio(s),P.post.composer?(P.post.composer.setPixelRatio(s),P.post.composer.setSize(innerWidth,innerHeight)):P.renderer.setSize(innerWidth,innerHeight,!1),P.fx?.setScale(innerHeight*s)}function rS(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Fh(s){const t=Le.length,e=fr.startU*t,n=[ur[0],...Zd],i=rS(s?7:Date.now()&65535);P.karts=n.map((c,l)=>new S1(Le,c,{id:c.id,isPlayer:l===0&&!s})),[1,2,3,4,0,5].forEach((c,l)=>{const h=Math.floor(l/2),u=P.karts[c];u.reset(e-7-h*7-l%2*2.5,(l%2?1:-1)*3.4),u.color=eS(n[c].kart.glow),u.name=n[c].name}),P.player=P.karts[0];const o=Bc[s?"hard":Be.diff]||Bc.normal;P.ais=P.karts.map((c,l)=>l===0&&!s?null:new Tf(c,Le,Aa,o,i)),P.playerAuto=new Tf(P.player,Le,Aa,Bc.normal,i);const a=P.items;for(const c of[...a.traps,...a.bats])P.scene.remove(c.m);a.traps.length=0,a.bats.length=0;for(const c of a.boxes)c.alive=1,c.t=0,c.grow=1;P.raceTime=0,P.time=0,P.finishT=0,P.ranking=[...P.karts],P.attract=s,P.startPress=-1,P.lastPos=0,P.resultsShown=!1,P.camInit=!1,P.camPlaced=!1,P.shot=0,P.shotT=0,fp()}function da(){he.overlay("pause",!1),Dh(),Ms.show(!1),P.state="title",he.show("title"),he.markLang(),Pn&&(Fa(),Ua(!1)),Oa().then(()=>{P.state==="title"&&(Fh(!0),P.phase="race")})}function Nf(){he.overlay("pause",!1),Dh(),Ms.show(!1),P.state="select",he.show("select"),he.markDiff(Be.diff),Oa().then(()=>{P.state!=="select"||P.contextLost||(P.showroom||(P.showroom=rp(P.scene.environment,ur[0].kart,lo?"low":P.quality)),P.renderer.setRenderTarget(null))})}async function Wc(){he.overlay("pause",!1),he.overlay("settings",!1),P.state="loading",he.tip(),he.show("loading");const s=performance.now();await Oa();const t=Math.max(0,900-(performance.now()-s));await new Promise(e=>setTimeout(e,t)),Fh(!1),lp(),P.post.resize(),Uh(),P.renderer.setRenderTarget(null),P.state="race",P.phase="intro",P.introT=0,P.countT=3,P.lastCount=4,he.resetHUD(),he.count(""),he.show("hud"),Ms.show(!0),dp(),Pn&&(Fa(),F1())}function js(s){P.state!=="race"||P.phase==="results"||(P.paused=s,he.overlay("pause",s),N1(s))}document.addEventListener("visibilitychange",()=>{document.hidden&&P.state==="race"&&!P.paused&&js(!0)});function oS(s,t){if(P.state!=="race"||!Pn)return;if(t.isPlayer){rn(s),s==="hit"?kn([60,40,90]):s==="box"&&kn(15);return}const e=P.player;e&&(e.x-t.x)**2+(e.z-t.z)**2<1225&&rn(s,{})}function aS(){for(const s of P.karts)for(const t of s.events)if(t.type==="lap"&&t.lap>ps&&!s.finished&&(s.finished=!0,s.finishTime=P.raceTime,s.isPlayer&&cS()),!(!s.isPlayer||!Pn))switch(t.type){case"hop":rn("hop");break;case"driftTier":rn("tier",{tier:t.tier}),kn(18+t.tier*8);break;case"boost":rn("boost"),kn(30);break;case"land":t.air>.25&&(rn("land"),kn(25));break;case"trick":rn("trick");break;case"wall":rn("wall"),kn(Math.min(80,20+t.power*2));break;case"bump":rn("bump"),kn(20);break;case"hit":kn([60,40,90]);break;case"itemReady":rn("ready");break;case"lap":t.lap===ps?(he.banner(de("finalLap")),rn("final"),Fa(),setTimeout(()=>P.state==="race"&&Ua(!0),900)):t.lap>1&&t.lap<=ps&&(he.banner(de("lap")+" "+t.lap+"/"+ps),rn("lap"));break}}function cS(){P.phase="finished",P.finishT=0,he.banner(de("finish")),Ms.show(!1),Pn&&(rn("win"),kn([80,60,80,60,160]))}function lS(){P.phase="results",P.resultsShown=!0,Dh();const s=Le.length,t=P.karts.map(i=>{let r=i.finishTime;if(!i.finished){const o=ps*s-i.raceDist();r=P.raceTime+Math.max(0,o)/Math.max(12,i.maxV*.8)}return{k:i,tt:r,name:i.name,color:i.color,me:i===P.player,est:!i.finished}}).sort((i,r)=>i.tt-r.tt),e=P.player,n=e.lapTimes.length?Math.min(...e.lapTimes):0;he.showResults(t.map(i=>({...i,time:fa(i.tt)+(i.est?"*":"")})),{time:fa(e.finishTime),best:fa(n)}),P.lastResults=t.map(i=>({name:i.name,time:i.tt,est:i.est})),he.show("results")}function fp(){P.ranking=[...P.karts].sort((s,t)=>s.finished&&t.finished?s.finishTime-t.finishTime:s.finished?-1:t.finished?1:t.raceDist()-s.raceDist())}const hS={steer:0,throttle:0,brake:0,drift:!1,item:!1};function uS(s,t){if(P.phase==="race"||P.phase==="finished"||P.phase==="results"){P.raceTime+=s,P.time+=s;for(let n=0;n<P.karts.length;n++){const i=P.karts[n];let r;i.isPlayer&&!i.finished?r=t:i.isPlayer?r=P.playerAuto.think(s,P.karts,P.karts[1]):r=P.ais[n].think(s,P.karts,P.attract?P.karts[0]:P.player),r.item&&i.item&&i.roulette<=0&&P.items.useItem(i,P.karts,P.ranking),i.update(r,s,P.raceTime)}b1(P.karts),P.items.update(s,P.time,P.karts,P.ranking),fp(),aS();for(let n=0;n<P.karts.length;n++){const i=P.karts[n],r=i.isPlayer&&!i.finished;if(i.stuckT=Math.abs(i.v)<2.5&&i.spin<=0||i.wrongWay>(r?2:0)?(i.stuckT||0)+s:0,i.stuckT>(r?4:3)){const o=i.proj.s,a=i.lap,c=i.nextCP,l=i.lapTimes,h=i.lapStart,u=i.finished,f=i.finishTime;i.reset(o,Aa[i.proj.i]),Object.assign(i,{lap:a,nextCP:c,lapTimes:l,lapStart:h,finished:u,finishTime:f}),i.stuckT=0}}}}new I;const Ra=new I,ke={x:0,y:0,z:0,yaw:0,fov:62};function fS(){const s=innerWidth/innerHeight;return s>1.9?54:s>1.5?60:66}function $l(s,t,e=0){const n=P.cam,i=Math.abs(s.v),r=Math.min(1,i/(s.maxV*1.25)),o=s.spin>0?s.vh:s.h+Dr(s.vh,s.h)*.28,a=Le.heading(s.proj.i),c=s.wallRecover>0&&Math.abs(Dr(o,a))<Math.PI*.55?.28*Math.min(1,s.wallRecover*1.4):0,l=o+Dr(a,o)*c;P.camInit||(ke.yaw=l,P.camInit=!0);const h=Math.abs(Dr(l,ke.yaw)),u=s.wallRecover>0?11.5:s.drift?4.2:h>.35?9.5:6.8;ke.yaw+=Dr(l,ke.yaw)*Math.min(1,t*u);const f=5+r*.9+(s.boost>0?.6:0),d=1.95+r*.25;let p=ke.yaw+s.slip*.35,v=f,g=d;if(e>0){const y=e*e*(3-2*e);p+=y*Math.PI*.95,v=f+y*4,g=d+y*.8}const m=s.x-Math.sin(p)*v,T=s.z-Math.cos(p)*v,x=Le.project(m,T,s.proj.i,{}),_=Le.height(x.i,x.fr,Math.max(-Le.wall,Math.min(Le.wall,x.d))),b=Math.max(s.y+g,_+.9),M=e>0?1:Math.min(1,t*14);ke.x+=(m-ke.x)*M,ke.z+=(T-ke.z)*M,ke.y+=(b-ke.y)*Math.min(1,t*(e>0?30:8)),P.camPlaced||(ke.x=m,ke.y=b,ke.z=T,P.camPlaced=!0);const S=s.shake*.12;n.position.set(ke.x+(Math.random()-.5)*S,ke.y+(Math.random()-.5)*S,ke.z+(Math.random()-.5)*S),Ra.set(s.x+Math.sin(p)*4.5,s.y+1.05,s.z+Math.cos(p)*4.5),n.lookAt(Ra);const C=fS()+r*6+(s.boost>0?9:0);ke.fov+=(C-ke.fov)*Math.min(1,t*4),Math.abs(n.fov-ke.fov)>.05&&(n.fov=ke.fov,n.updateProjectionMatrix())}function dS(s,t,e){P.shotT+=t,P.shotT>6.5&&(P.shotT=0,P.shot=(P.shot+1)%4,P.camInit=!1,P.camPlaced=!1);const n=P.cam,i=s.h;if(P.shot===0){$l(s,t);return}let r,o,a;if(P.shot===1){const u=i+.9+P.shotT*.12;r=s.x+Math.sin(u)*5.2,a=s.z+Math.cos(u)*5.2,o=s.y+1.1}else if(P.shot===2){const u=i+2.6-P.shotT*.1;r=s.x+Math.sin(u)*6.5,a=s.z+Math.cos(u)*6.5,o=s.y+2.4}else{const u=i-1.3;r=s.x+Math.sin(u)*3.8,a=s.z+Math.cos(u)*3.8,o=s.y+.7}const c=Le.project(r,a,s.proj.i,{}),l=Le.height(c.i,c.fr,Math.max(-Le.wall,Math.min(Le.wall,c.d)));n.position.set(r,Math.max(o,l+.6),a),Ra.set(s.x,s.y+.8,s.z),n.lookAt(Ra);const h=P.shot===3?46:52;n.fov!==h&&(n.fov=h,n.updateProjectionMatrix())}const ea=new I,Uf={town:[.35,.3,.32],graveyard:[.32,.3,.26],moor:[.36,.32,.22],ramparts:[.34,.3,.3],forest:[.25,.28,.2]};function pS(s,t){const e=P.cam.position;for(let n=0;n<P.karts.length;n++){const i=P.karts[n],r=P.meshes[n],o=i.proj,a=Math.sin(Math.min(1,i.hop)*Math.PI)*.32*(i.hop>0?1:0);r.position.set(i.x,i.y+a,i.z);let c=i.h+i.slip*.55;i.spin>0&&(c+=(1.05-i.spin)/1.05*Math.PI*4),i.trick&&!i.onGround&&(c+=Math.min(1,i.trickT/.45)*Math.PI*2),r.rotation.y=c;const l=Le.height(o.i,o.fr,o.d+.8),h=Le.height(o.i,o.fr,o.d-.8),u=-Math.atan2(l-h,1.6),f=i.onGround?-Math.atan(Le.f.ty[o.i]):Math.max(-.3,Math.min(.3,-i.vy*.02));r.rotation.x+=(f-r.rotation.x)*Math.min(1,s*10),r.rotation.z+=(u-r.rotation.z)*Math.min(1,s*10);const d=(e.x-i.x)**2+(e.z-i.z)**2<4900;if(r.visible=(e.x-i.x)**2+(e.z-i.z)**2<420*420,!d)continue;const p=Math.min(1,Math.abs(i.v)/30);qd(r,{speed:i.v,steer:i.steerS,dt:s,roll:-i.steerS*.07*p-i.drift*.04,pitch:i.boost>0?-.03:0}),$1(r.userData.driver,{steer:i.steerS,t:t+n,boost:i.boost>0?1:0,drift:i.drift},r.userData.body.userData.steer);const v=P.fx,g=Math.sin(c),m=Math.cos(c),T=x=>{const _=x*.66,b=-.85;return[i.x+m*_+g*b,i.y+.12,i.z-g*_+m*b]};if(i.drift&&i.onGround){const x=i.driftTier;for(const _ of[-1,1]){const b=T(_);v.sparks(b[0],b[1],b[2],x,x?2:1,[-g,-m])}if(Math.random()<.5){const _=T(i.drift);v.dust(_[0],_[1],_[2],.42,.38,.44,.6)}}if(i.boost>0)for(const x of r.userData.exhausts||[])x.getWorldPosition(ea),v.flame(ea.x,ea.y,ea.z,-g*6,.6,-m*6,i.boostKind===3||i.boostKind===4?3:1);if(i.offroad&&Math.abs(i.v)>6&&Math.random()<.6){const x=Uf[Le.sectionAt?Le.sectionAt(o.i):"town"]||Uf.town,_=T(Math.random()<.5?-1:1);v.dust(_[0],_[1],_[2],x[0],x[1],x[2],1)}for(const x of i.events)if(x.type==="land"&&x.air>.3)for(let _=0;_<6;_++){const b=T(_%2?1:-1);v.dust(b[0],b[1],b[2],.4,.36,.4,1.3)}}}let Ql=null,Xc=0;const Sn={minX:0,minZ:0,sc:1,pad:8};function dp(){const s=he.h.mini,t=Math.min(2,devicePixelRatio),e=s.clientWidth||120;s.width=s.height=Math.round(e*t);const n=Le.f,i=Le.N;let r=1e9,o=-1e9,a=1e9,c=-1e9;for(let g=0;g<i;g++)r=Math.min(r,n.x[g]),o=Math.max(o,n.x[g]),a=Math.min(a,n.z[g]),c=Math.max(c,n.z[g]);const l=10*t,h=(s.width-l*2)/Math.max(o-r,c-a);Object.assign(Sn,{minX:r,minZ:a,sc:h,pad:l,cx:(s.width-(o-r)*h)/2,cz:(s.height-(c-a)*h)/2,dpr:t});const u=document.createElement("canvas");u.width=s.width,u.height=s.height;const f=u.getContext("2d"),d=g=>[s.width-(Sn.cx+(n.x[g]-Sn.minX)*h),s.height-(Sn.cz+(n.z[g]-Sn.minZ)*h)];Sn.P=(g,m)=>[s.width-(Sn.cx+(g-Sn.minX)*h),s.height-(Sn.cz+(m-Sn.minZ)*h)],f.lineJoin="round",f.lineCap="round";for(const[g,m]of[[9*t,"rgba(0,0,0,.55)"],[6*t,"#3a2436"],[2.2*t,"#d9b9c6"]]){f.beginPath();for(let T=0;T<=i;T+=6){const x=d(T%i);T?f.lineTo(x[0],x[1]):f.moveTo(x[0],x[1])}f.closePath(),f.strokeStyle=m,f.lineWidth=g,f.stroke()}const p=Le.idxAt(fr.startU*Le.length),v=d(p);f.fillStyle="#fff",f.fillRect(v[0]-4*t,v[1]-1.5*t,8*t,3*t),Ql=u}function mS(){const s=he.h.mini;if(!Ql)return;const t=s.getContext("2d");t.clearRect(0,0,s.width,s.height),t.drawImage(Ql,0,0);const e=Sn.dpr;for(const r of P.karts){if(r===P.player)continue;const o=Sn.P(r.x,r.z);t.beginPath(),t.arc(o[0],o[1],3.6*e,0,7),t.fillStyle=r.color,t.fill(),t.lineWidth=1.2*e,t.strokeStyle="#000",t.stroke()}for(const r of P.items.bats){const o=Sn.P(r.x,r.z);t.fillStyle="#c070ff",t.fillRect(o[0]-2*e,o[1]-2*e,4*e,4*e)}const n=P.player,i=Sn.P(n.x,n.z);t.save(),t.translate(i[0],i[1]),t.rotate(-n.h+Math.PI),t.beginPath(),t.moveTo(0,-7*e),t.lineTo(5*e,5*e),t.lineTo(0,2.5*e),t.lineTo(-5*e,5*e),t.closePath(),t.fillStyle="#ff2d55",t.fill(),t.lineWidth=1.6*e,t.strokeStyle="#fff",t.stroke(),t.restore()}let Ff=performance.now(),qc=0,jc=0,Yc=0;P.stats={frames:0,slow:0,worst:0,hist:[]};function pp(s){if(requestAnimationFrame(pp),P.contextLost)return;let t=(s-Ff)/1e3;Ff=s;const e=Math.min(Q1,t);if(!P.renderer||!P.post||!P.world)return;const n=s/1e3;if(P.state==="select"&&P.showroom){P.showroom.update(n,innerWidth/innerHeight),P.renderer.info.reset(),P.post.renderDirect(P.showroom.scene,P.showroom.cam);return}if(P.karts.length===0)return;const i=P.paused;if(!i&&(P.state==="race"||P.state==="title"||P.state==="loading"||P.state==="select")){P.state==="race"&&Ms.takePause()&&P.phase!=="results"&&js(!0);let a=hS;if(P.state==="race"){if(a=Ms.read(),P.phase==="intro")P.introT+=e,P.introT>2.2&&(P.phase="count",P.camInit=!1);else if(P.phase==="count"){const h=P.countT;P.countT-=e;const u=Math.ceil(P.countT);if(u!==P.lastCount&&u>=1&&(P.lastCount=u,he.count(String(u)),Pn&&rn("count"),kn(25)),a.throttle>0&&P.startPress<0&&(P.startPress=P.countT),a.throttle<=0&&(P.startPress=-1),Pn&&Vc(a.throttle?14:0,P.player.maxV,a.throttle,!1,0,!1,!1),P.countT<=0&&h>0){P.phase="race",he.count(de("go"),!0),setTimeout(()=>P.phase!=="count"&&he.count(""),900),Pn&&(rn("go"),Ua(!1)),kn(60),P.startPress>0&&P.startPress<1&&P.player.giveBoost(1,2);for(let f=1;f<P.karts.length;f++)Math.random()<.35&&P.karts[f].giveBoost(.7,2)}}(P.phase==="finished"||P.phase==="results")&&(P.finishT+=e,P.phase==="finished"&&P.finishT>3.2&&lS())}const c=Math.max(1,Math.ceil(e/(1/60))),l=e/c;for(let h=0;h<c;h++)uS(l,a);if(P.state==="race"&&P.phase==="race"&&Pn){const h=P.player;Vc(Math.abs(h.v),h.maxV,a.throttle,!!h.drift,h.driftTier,h.boost>0,!h.onGround)}if(P.state==="race"&&P.phase==="finished"&&Pn){const h=P.player;Vc(Math.abs(h.v),h.maxV,.5,!1,0,h.boost>0,!1)}}const r=P.attract?P.karts[0]:P.player;P.state==="race"&&P.phase==="intro"?$l(r,e,1-Math.min(1,P.introT/2.2)):P.state==="race"&&(P.phase==="count"||P.phase==="race"||P.phase==="finished")?i||$l(r,e):i||dS(r,e),pS(i?0:e,n),i||P.fx.update(e),P.world.update(n,P.cam.position,r);const o=P.state==="race"&&r.boost>0?Math.min(1,r.boost*2):0;if(P.boostFx=(P.boostFx||0)+(o-(P.boostFx||0))*Math.min(1,e*8),P.renderer.info.reset(),P.post.render(P.boostFx),P.state==="race"&&P.phase!=="results"){const a=P.player,c=P.ranking.indexOf(a)+1;he.setHUD({lap:Math.max(1,Math.min(ps,a.lap)),laps:ps,time:fa(P.phase==="race"?P.raceTime:a.finished?a.finishTime:0),pos:c,kmh:Math.round(Math.abs(a.v)*3.6*1.25),item:a.item,roulette:a.roulette>0,rt:n,wrong:a.wrongWay>1&&P.phase==="race"}),Xc-=e,Xc<=0&&(Xc=1/15,mS()),P.lastPos&&c<P.lastPos&&P.phase==="race"&&Pn&&rn("tick"),P.lastPos=c}if(P.state==="race"&&P.phase==="race"&&!i){const a=t*1e3;if(P.stats.frames++,a>34&&P.stats.slow++,P.stats.worst=Math.max(P.stats.worst,a),P.stats.hist.length<4e3&&P.stats.hist.push(Math.round(a)),P.stats.frames%60===1){const c=P.renderer.info.render;P.stats.calls=Math.max(P.stats.calls||0,c.calls),P.stats.tris=Math.max(P.stats.tris||0,c.triangles)}if(qc+=a,jc++,Yc+=t,Yc>1&&!Zl.has("fixedres")){const c=qc/jc;qc=jc=Yc=0;const l=c>24?Math.max(.6,P.resScale*.88):c<15&&P.resScale<1?Math.min(1,P.resScale*1.06):P.resScale;l!==P.resScale&&(P.resScale=l,Uh())}}}(async function(){await np(Ea()),await ip(Ea(),{syncUrl:!1}),sp(),he.markLang(),he.syncSettings(Be),he.markDiff(Be.diff);const t=document.getElementById("boot");t.style.opacity="0",setTimeout(()=>t.remove(),600),Nh(),requestAnimationFrame(pp),da(),await Oa(),Di()})();
