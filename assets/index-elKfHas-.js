(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jl="180",hp=0,Lh=1,up=2,If=1,Lf=2,wi=3,hi=0,an=1,Ge=2,Pi=0,ds=1,Gn=2,Dh=3,Nh=4,fp=5,hs=100,dp=101,pp=102,mp=103,gp=104,_p=200,vp=201,xp=202,yp=203,jc=204,Yc=205,Mp=206,Sp=207,bp=208,wp=209,Tp=210,Ep=211,Ap=212,Rp=213,Cp=214,Kc=0,Zc=1,Jc=2,Qs=3,$c=4,Qc=5,tl=6,el=7,Df=0,Pp=1,Ip=2,ji=0,Nf=1,Uf=2,Ff=3,$l=4,Of=5,Bf=6,zf=7,Uh="attached",Lp="detached",kf=300,tr=301,er=302,nl=303,il=304,Ea=306,gs=1e3,qi=1001,ua=1002,_n=1003,Hf=1004,Lr=1005,Ln=1006,Qo=1007,oi=1008,ui=1009,Vf=1010,Gf=1011,Wr=1012,Ql=1013,_s=1014,$n=1015,li=1016,th=1017,eh=1018,Xr=1020,Wf=35902,Xf=35899,qf=1021,jf=1022,Vn=1023,qr=1026,jr=1027,nh=1028,ih=1029,Yf=1030,sh=1031,rh=1033,ta=33776,ea=33777,na=33778,ia=33779,sl=35840,rl=35841,ol=35842,al=35843,cl=36196,ll=37492,hl=37496,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,_l=37814,vl=37815,xl=37816,yl=37817,Ml=37818,Sl=37819,bl=37820,wl=37821,Tl=36492,El=36494,Al=36495,Rl=36283,Cl=36284,Pl=36285,Il=36286,Yr=2300,Kr=2301,Ba=2302,Fh=2400,Oh=2401,Bh=2402,Dp=2500,Np=0,Kf=1,Ll=2,Up=3200,Fp=3201,Zf=0,Op=1,Xi="",Ie="srgb",vn="srgb-linear",fa="linear",we="srgb",Ms=7680,zh=519,Bp=512,zp=513,kp=514,Jf=515,Hp=516,Vp=517,Gp=518,Wp=519,Dl=35044,ho=35048,kh="300 es",ai=2e3,da=2001;class ur{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hh=1234567;const Ur=Math.PI/180,nr=180/Math.PI;function Wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function oh(s,t){return(s%t+t)%t}function Xp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function qp(s,t,e){return s!==t?(e-s)/(t-s):0}function Fr(s,t,e){return(1-e)*s+e*t}function jp(s,t,e,n){return Fr(s,t,1-Math.exp(-e*n))}function Yp(s,t=1){return t-Math.abs(oh(s,t*2)-t)}function Kp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Zp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Jp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function $p(s,t){return s+Math.random()*(t-s)}function Qp(s){return s*(.5-Math.random())}function tm(s){s!==void 0&&(Hh=s);let t=Hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function em(s){return s*Ur}function nm(s){return s*nr}function im(s){return(s&s-1)===0&&s!==0}function sm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function rm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function om(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Te(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const $f={DEG2RAD:Ur,RAD2DEG:nr,generateUUID:Wn,clamp:ae,euclideanModulo:oh,mapLinear:Xp,inverseLerp:qp,lerp:Fr,damp:jp,pingpong:Yp,smoothstep:Kp,smootherstep:Zp,randInt:Jp,randFloat:$p,randFloatSpread:Qp,seededRandom:tm,degToRad:em,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:rm,setQuaternionFromProperEuler:om,normalize:Te,denormalize:Jn};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==p){let g=1-a;const m=l*f+c*d+h*p+u*_,w=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const M=Math.sqrt(x),S=Math.atan2(M,m*w);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}const v=a*w;if(l=l*g+f*v,c=c*g+d*v,h=h*g+p*v,u=u*g+_*v,g===1-a){const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return za.copy(this).projectOnVector(t),this.sub(za)}reflect(t){return this.sub(za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const za=new P,Vh=new tn;class re{constructor(t,e,n,i,r,o,a,l,c){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=i[0],g=i[3],m=i[6],w=i[1],x=i[4],v=i[7],M=i[2],S=i[5],T=i[8];return r[0]=o*_+a*w+l*M,r[3]=o*g+a*x+l*S,r[6]=o*m+a*v+l*T,r[1]=c*_+h*w+u*M,r[4]=c*g+h*x+u*S,r[7]=c*m+h*v+u*T,r[2]=f*_+d*w+p*M,r[5]=f*g+d*x+p*S,r[8]=f*m+d*v+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ka.makeScale(t,e)),this}rotate(t){return this.premultiply(ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ka=new re;function Qf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function am(){const s=Zr("canvas");return s.style.display="block",s}const Gh={};function Jr(s){s in Gh||(Gh[s]=!0,console.warn(s))}function cm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Wh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lm(){const s={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?fa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[vn]:{primaries:t,whitePoint:n,transfer:fa,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),s}const ge=lm();function Ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ss;class hm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=Zr("canvas")),Ss.width=t.width,Ss.height=t.height;const i=Ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let um=0;class ah{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ha(i[o].image)):r.push(Ha(i[o]))}else r=Ha(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ha(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fm=0;const Va=new P;class Ye extends ur{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=qi,i=qi,r=Ln,o=oi,a=Vn,l=ui,c=Ye.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Wn(),this.name="",this.source=new ah(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=kf;Ye.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,i=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(d+1)/2,M=(m+1)/2,S=(h+f)/4,T=(u+_)/4,C=(p+g)/4;return x>v&&x>M?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=S/n,r=T/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=S/i,r=C/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=T/r,i=C/r),this.set(n,i,r,e),this}let w=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dm extends ur{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Ye(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ah(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends dm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class td extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pm extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),fo.subVectors(this.max,vr),bs.subVectors(t.a,vr),ws.subVectors(t.b,vr),Ts.subVectors(t.c,vr),Ui.subVectors(ws,bs),Fi.subVectors(Ts,ws),Zi.subVectors(bs,Ts);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-Zi.z,Zi.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,Zi.z,0,-Zi.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-Zi.y,Zi.x,0];return!Ga(e,bs,ws,Ts,fo)||(e=[1,0,0,0,1,0,0,0,1],!Ga(e,bs,ws,Ts,fo))?!1:(po.crossVectors(Ui,Fi),e=[po.x,po.y,po.z],Ga(e,bs,ws,Ts,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gi=[new P,new P,new P,new P,new P,new P,new P,new P],jn=new P,uo=new Di,bs=new P,ws=new P,Ts=new P,Ui=new P,Fi=new P,Zi=new P,vr=new P,fo=new P,po=new P,Ji=new P;function Ga(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ji.fromArray(s,r);const a=i.x*Math.abs(Ji.x)+i.y*Math.abs(Ji.y)+i.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const mm=new Di,xr=new P,Wa=new P;class fi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);const e=xr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Wa)),this.expandByPoint(xr.copy(t.center).sub(Wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const _i=new P,Xa=new P,mo=new P,Oi=new P,qa=new P,go=new P,ja=new P;class Aa{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xa.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(Xa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=Oi.dot(this.direction),l=-Oi.dot(mo),c=Oi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xa).addScaledVector(mo,f),d}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const n=_i.dot(this.direction),i=_i.dot(_i)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,i,r){qa.subVectors(e,t),go.subVectors(n,t),ja.crossVectors(qa,go);let o=this.direction.dot(ja),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,t);const l=a*this.direction.dot(go.crossVectors(Oi,go));if(l<0)return null;const c=a*this.direction.dot(qa.cross(Oi));if(c<0||l+c>o)return null;const h=-a*Oi.dot(ja);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,p,_,g){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,p,_,g)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,p,_,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gm,t,_m)}lookAt(t,e,n){const i=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Bi.crossVectors(n,Rn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Bi.crossVectors(n,Rn)),Bi.normalize(),_o.crossVectors(Rn,Bi),i[0]=Bi.x,i[4]=_o.x,i[8]=Rn.x,i[1]=Bi.y,i[5]=_o.y,i[9]=Rn.y,i[2]=Bi.z,i[6]=_o.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],w=n[3],x=n[7],v=n[11],M=n[15],S=i[0],T=i[4],C=i[8],y=i[12],b=i[1],R=i[5],F=i[9],z=i[13],B=i[2],H=i[6],G=i[10],K=i[14],X=i[3],rt=i[7],ot=i[11],dt=i[15];return r[0]=o*S+a*b+l*B+c*X,r[4]=o*T+a*R+l*H+c*rt,r[8]=o*C+a*F+l*G+c*ot,r[12]=o*y+a*z+l*K+c*dt,r[1]=h*S+u*b+f*B+d*X,r[5]=h*T+u*R+f*H+d*rt,r[9]=h*C+u*F+f*G+d*ot,r[13]=h*y+u*z+f*K+d*dt,r[2]=p*S+_*b+g*B+m*X,r[6]=p*T+_*R+g*H+m*rt,r[10]=p*C+_*F+g*G+m*ot,r[14]=p*y+_*z+g*K+m*dt,r[3]=w*S+x*b+v*B+M*X,r[7]=w*T+x*R+v*H+M*rt,r[11]=w*C+x*F+v*G+M*ot,r[15]=w*y+x*z+v*K+M*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],w=u*g*c-_*f*c+_*l*d-a*g*d-u*l*m+a*f*m,x=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,v=h*_*c-p*u*c+p*a*d-o*_*d-h*a*m+o*u*m,M=p*u*l-h*_*l-p*a*f+o*_*f+h*a*g-o*u*g,S=e*w+n*x+i*v+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return t[0]=w*T,t[1]=(_*f*r-u*g*r-_*i*d+n*g*d+u*i*m-n*f*m)*T,t[2]=(a*g*r-_*l*r+_*i*c-n*g*c-a*i*m+n*l*m)*T,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*T,t[4]=x*T,t[5]=(h*g*r-p*f*r+p*i*d-e*g*d-h*i*m+e*f*m)*T,t[6]=(p*l*r-o*g*r-p*i*c+e*g*c+o*i*m-e*l*m)*T,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*T,t[8]=v*T,t[9]=(p*u*r-h*_*r-p*n*d+e*_*d+h*n*m-e*u*m)*T,t[10]=(o*_*r-p*a*r+p*n*c-e*_*c-o*n*m+e*a*m)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*T,t[12]=M*T,t[13]=(h*_*i-p*u*i+p*n*f-e*_*f-h*n*g+e*u*g)*T,t[14]=(p*a*i-o*_*i-p*n*l+e*_*l+o*n*g-e*a*g)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,_=o*h,g=o*u,m=a*u,w=l*c,x=l*h,v=l*u,M=n.x,S=n.y,T=n.z;return i[0]=(1-(_+m))*M,i[1]=(d+v)*M,i[2]=(p-x)*M,i[3]=0,i[4]=(d-v)*S,i[5]=(1-(f+m))*S,i[6]=(g+w)*S,i[7]=0,i[8]=(p+x)*T,i[9]=(g-w)*T,i[10]=(1-(f+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Es.set(i[0],i[1],i[2]).length();const o=Es.set(i[4],i[5],i[6]).length(),a=Es.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Yn.copy(this);const c=1/r,h=1/o,u=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ai,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ai)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===da)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ai,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ai)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===da)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Es=new P,Yn=new Vt,gm=new P(0,0,0),_m=new P(1,1,1),Bi=new P,_o=new P,Rn=new P,qh=new Vt,jh=new tn;class Nn{constructor(t=0,e=0,n=0,i=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jh.setFromEuler(this),this.setFromQuaternion(jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class ed{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vm=0;const Yh=new P,As=new tn,vi=new Vt,vo=new P,yr=new P,xm=new P,ym=new tn,Kh=new P(1,0,0),Zh=new P(0,1,0),Jh=new P(0,0,1),$h={type:"added"},Mm={type:"removed"},Rs={type:"childadded",child:null},Ya={type:"childremoved",child:null};class Re extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new P,e=new Nn,n=new tn,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vt},normalMatrix:{value:new re}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ed,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Kh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(yr,vo,this.up):vi.lookAt(vo,yr,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),As.setFromRotationMatrix(vi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mm),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,ym,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new P(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new P,xi=new P,Ka=new P,yi=new P,Cs=new P,Ps=new P,Qh=new P,Za=new P,Ja=new P,$a=new P,Qa=new Me,tc=new Me,ec=new Me;class Hn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Kn.subVectors(t,e),i.cross(Kn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Kn.subVectors(i,e),xi.subVectors(n,e),Ka.subVectors(t,e);const o=Kn.dot(Kn),a=Kn.dot(xi),l=Kn.dot(Ka),c=xi.dot(xi),h=xi.dot(Ka),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Qa.setScalar(0),tc.setScalar(0),ec.setScalar(0),Qa.fromBufferAttribute(t,e),tc.fromBufferAttribute(t,n),ec.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Qa,r.x),o.addScaledVector(tc,r.y),o.addScaledVector(ec,r.z),o}static isFrontFacing(t,e,n,i){return Kn.subVectors(n,e),xi.subVectors(t,e),Kn.cross(xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Kn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Hn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Cs.subVectors(i,n),Ps.subVectors(r,n),Za.subVectors(t,n);const l=Cs.dot(Za),c=Ps.dot(Za);if(l<=0&&c<=0)return e.copy(n);Ja.subVectors(t,i);const h=Cs.dot(Ja),u=Ps.dot(Ja);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Cs,o);$a.subVectors(t,r);const d=Cs.dot($a),p=Ps.dot($a);if(p>=0&&d<=p)return e.copy(r);const _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ps,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Qh.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Qh,a);const m=1/(g+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(Cs,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},xo={h:0,s:0,l:0};function nc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=oh(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=nc(o,r,t+1/3),this.g=nc(o,r,t),this.b=nc(o,r,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ge.workingToColorSpace(ln.copy(this),t),Math.round(ae(ln.r*255,0,255))*65536+Math.round(ae(ln.g*255,0,255))*256+Math.round(ae(ln.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(ln.copy(this),e);const n=ln.r,i=ln.g,r=ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ie){ge.workingToColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,i=ln.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(xo);const n=Fr(zi.h,xo.h,e),i=Fr(zi.s,xo.s,e),r=Fr(zi.l,xo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Bt;Bt.NAMES=nd;let Sm=0;class Qn extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=ds,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=Yc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jc&&(n.blendSrc=this.blendSrc),this.blendDst!==Yc&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class je extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new P,yo=new ht;let bm=0;class Se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}}class id extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class sd extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wm=0;const Bn=new Vt,ic=new Re,Is=new P,Cn=new Di,Mr=new Di,Je=new P;class _e extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qf(t)?sd:id)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Cn.min,Mr.min),Cn.expandByPoint(Je),Je.addVectors(Cn.max,Mr.max),Cn.expandByPoint(Je)):(Cn.expandByPoint(Mr.min),Cn.expandByPoint(Mr.max))}Cn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&(Is.fromBufferAttribute(t,c),Je.add(Is)),i=Math.max(i,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;const c=new P,h=new P,u=new P,f=new ht,d=new ht,p=new ht,_=new P,g=new P;function m(C,y,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),p.sub(f);const R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[C].add(_),a[y].add(_),a[b].add(_),l[C].add(g),l[y].add(g),l[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,y=w.length;C<y;++C){const b=w[C],R=b.start,F=b.count;for(let z=R,B=R+F;z<B;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new P,v=new P,M=new P,S=new P;function T(C){M.fromBufferAttribute(i,C),S.copy(M);const y=a[C];x.copy(y),x.sub(M.multiplyScalar(M.dot(y))).normalize(),v.crossVectors(S,y);const R=v.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,R)}for(let C=0,y=w.length;C<y;++C){const b=w[C],R=b.start,F=b.count;for(let z=R,B=R+F;z<B;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tu=new Vt,$i=new Aa,Mo=new fi,eu=new P,So=new P,bo=new P,wo=new P,sc=new P,To=new P,nu=new P,Eo=new P;class St extends Re{constructor(t=new _e,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){To.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(sc.fromBufferAttribute(u,t),o?To.addScaledVector(sc,h):To.addScaledVector(sc.sub(e),h))}e.add(To)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Mo.containsPoint($i.origin)===!1&&($i.intersectSphere(Mo,eu)===null||$i.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(r).invert(),$i.copy(t.ray).applyMatrix4(tu),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=w,M=x;v<M;v+=3){const S=a.getX(v),T=a.getX(v+1),C=a.getX(v+2);i=Ao(this,m,t,n,c,h,u,S,T,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const w=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);i=Ao(this,o,t,n,c,h,u,w,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=w,M=x;v<M;v+=3){const S=v,T=v+1,C=v+2;i=Ao(this,m,t,n,c,h,u,S,T,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const w=g,x=g+1,v=g+2;i=Ao(this,o,t,n,c,h,u,w,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Tm(s,t,e,n,i,r,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===hi,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:s}}function Ao(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,So),s.getVertexPosition(l,bo),s.getVertexPosition(c,wo);const h=Tm(s,t,e,n,So,bo,wo,nu);if(h){const u=new P;Hn.getBarycoord(nu,So,bo,wo,u),i&&(h.uv=Hn.getInterpolatedAttribute(i,a,l,c,u,new ht)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,a,l,c,u,new ht)),o&&(h.normal=Hn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new P,materialIndex:0};Hn.getNormal(So,bo,wo,f.normal),h.face=f,h.barycoord=u}return h}class ne extends _e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function p(_,g,m,w,x,v,M,S,T,C,y){const b=v/T,R=M/C,F=v/2,z=M/2,B=S/2,H=T+1,G=C+1;let K=0,X=0;const rt=new P;for(let ot=0;ot<G;ot++){const dt=ot*R-z;for(let Pt=0;Pt<H;Pt++){const zt=Pt*b-F;rt[_]=zt*w,rt[g]=dt*x,rt[m]=B,c.push(rt.x,rt.y,rt.z),rt[_]=0,rt[g]=0,rt[m]=S>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Pt/T),u.push(1-ot/C),K+=1}}for(let ot=0;ot<C;ot++)for(let dt=0;dt<T;dt++){const Pt=f+dt+H*ot,zt=f+dt+H*(ot+1),oe=f+(dt+1)+H*(ot+1),ce=f+(dt+1)+H*ot;l.push(Pt,zt,ce),l.push(zt,oe,ce),X+=6}a.addGroup(d,X,y),d+=X,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ne(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ir(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function gn(s){const t={};for(let e=0;e<s.length;e++){const n=ir(s[e]);for(const i in n)t[i]=n[i]}return t}function Em(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const $r={clone:ir,merge:gn};var Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class od extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new P,iu=new ht,su=new ht;class un extends od{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ls=-90,Ds=1;class Cm extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new un(Ls,Ds,t,e);i.layers=this.layers,this.add(i);const r=new un(Ls,Ds,t,e);r.layers=this.layers,this.add(r);const o=new un(Ls,Ds,t,e);o.layers=this.layers,this.add(o);const a=new un(Ls,Ds,t,e);a.layers=this.layers,this.add(a);const l=new un(Ls,Ds,t,e);l.layers=this.layers,this.add(l);const c=new un(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ad extends Ye{constructor(t=[],e=tr,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pm extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ad(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ne(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Pi});r.uniforms.tEquirect.value=e;const o=new St(i,r),a=e.minFilter;return e.minFilter===oi&&(e.minFilter=Ln),new Cm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class se extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Im={type:"move"};class rc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ch{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new ch(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class lh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new lh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hh extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dl,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new P;class Qr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Nl extends Qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ns;const Sr=new P,Us=new P,Fs=new P,Os=new ht,br=new ht,ld=new Vt,Ro=new P,wr=new P,Co=new P,ru=new ht,oc=new ht,ou=new ht;class au extends Re{constructor(t=new Nl){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cd(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Qr(n,3,0,!1)),Ns.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),ld.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Fs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Po(Ro.set(-.5,-.5,0),Fs,o,Us,i,r),Po(wr.set(.5,-.5,0),Fs,o,Us,i,r),Po(Co.set(.5,.5,0),Fs,o,Us,i,r),ru.set(0,0),oc.set(1,0),ou.set(1,1);let a=t.ray.intersectTriangle(Ro,wr,Co,!1,Sr);if(a===null&&(Po(wr.set(-.5,.5,0),Fs,o,Us,i,r),oc.set(0,1),a=t.ray.intersectTriangle(Ro,Co,wr,!1,Sr),a===null))return;const l=t.ray.origin.distanceTo(Sr);l<t.near||l>t.far||e.push({distance:l,point:Sr.clone(),uv:Hn.getInterpolation(Sr,Ro,wr,Co,ru,oc,ou,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Po(s,t,e,n,i,r){Os.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(br.x=r*Os.x-i*Os.y,br.y=i*Os.x+r*Os.y):br.copy(Os),s.copy(t),s.x+=br.x,s.y+=br.y,s.applyMatrix4(ld)}const cu=new P,lu=new Me,hu=new Me,Lm=new P,uu=new Vt,Io=new P,ac=new fi,fu=new Vt,cc=new Aa;class Dm extends St{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uh,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Di),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Io),this.boundingBox.expandByPoint(Io)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Io),this.boundingSphere.expandByPoint(Io)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ac.copy(this.boundingSphere),ac.applyMatrix4(i),t.ray.intersectsSphere(ac)!==!1&&(fu.copy(i).invert(),cc.copy(t.ray).applyMatrix4(fu),!(this.boundingBox!==null&&cc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,cc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;lu.fromBufferAttribute(i.attributes.skinIndex,t),hu.fromBufferAttribute(i.attributes.skinWeight,t),cu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=hu.getComponent(r);if(o!==0){const a=lu.getComponent(r);uu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Lm.copy(cu).applyMatrix4(uu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class hd extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ud extends Ye{constructor(t=null,e=1,n=1,i,r,o,a,l,c=_n,h=_n,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const du=new Vt,Nm=new Vt;class uh{constructor(t=[],e=[]){this.uuid=Wn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:Nm;du.multiplyMatrices(a,e[r]),du.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new uh(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new ud(e,t,t,Vn,$n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new hd),this.bones.push(o),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Ul extends Se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bs=new Vt,pu=new Vt,Lo=[],mu=new Di,Um=new Vt,Tr=new St,Er=new fi;class fh extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ul(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Um)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),mu.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(mu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Er.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Bs),pu.multiplyMatrices(n,Bs),Tr.matrixWorld=pu,Tr.raycast(t,Lo);for(let o=0,a=Lo.length;o<a;o++){const l=Lo[o];l.instanceId=r,l.object=this,e.push(l)}Lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ul(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ud(new Float32Array(i*this.count),i,this.count,nh,$n));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const lc=new P,Fm=new P,Om=new re;class cs{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=lc.subVectors(n,e).cross(Fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(lc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Om.getNormalMatrix(t),i=this.coplanarPoint(lc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new fi,Bm=new ht(.5,.5),Do=new P;class dh{constructor(t=new cs,e=new cs,n=new cs,i=new cs,r=new cs,o=new cs){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],w=r[12],x=r[13],v=r[14],M=r[15];if(i[0].setComponents(c-o,d-h,m-p,M-w).normalize(),i[1].setComponents(c+o,d+h,m+p,M+w).normalize(),i[2].setComponents(c+a,d+u,m+_,M+x).normalize(),i[3].setComponents(c-a,d-u,m-_,M-x).normalize(),n)i[4].setComponents(l,f,g,v).normalize(),i[5].setComponents(c-l,d-f,m-g,M-v).normalize();else if(i[4].setComponents(c-l,d-f,m-g,M-v).normalize(),e===ai)i[5].setComponents(c+l,d+f,m+g,M+v).normalize();else if(e===da)i[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);const e=Bm.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Do.x=i.normal.x>0?t.max.x:t.min.x,Do.y=i.normal.y>0?t.max.y:t.min.y,Do.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fd extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const pa=new P,ma=new P,gu=new Vt,Ar=new Aa,No=new fi,hc=new P,_u=new P;class ph extends Re{constructor(t=new _e,e=new fd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)pa.fromBufferAttribute(e,i-1),ma.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=pa.distanceTo(ma);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;gu.copy(i).invert(),Ar.copy(t.ray).applyMatrix4(gu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){const m=h.getX(_),w=h.getX(_+1),x=Uo(this,t,Ar,l,m,w,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(p-1),g=h.getX(d),m=Uo(this,t,Ar,l,_,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){const m=Uo(this,t,Ar,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=Uo(this,t,Ar,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Uo(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(pa.fromBufferAttribute(a,i),ma.fromBufferAttribute(a,r),e.distanceSqToSegment(pa,ma,hc,_u)>n)return;hc.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(hc);if(!(c<t.near||c>t.far))return{distance:c,point:_u.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const vu=new P,xu=new P;class zm extends ph{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)vu.fromBufferAttribute(e,i),xu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+vu.distanceTo(xu);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class km extends ph{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class js extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yu=new Vt,Fl=new Aa,Fo=new fi,Oo=new P;class Ys extends Re{constructor(t=new _e,e=new js){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(i),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;yu.copy(i).invert(),Fl.copy(t.ray).applyMatrix4(yu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const g=c.getX(p);Oo.fromBufferAttribute(u,g),Mu(Oo,g,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)Oo.fromBufferAttribute(u,p),Mu(Oo,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Mu(s,t,e,n,i,r,o){const a=Fl.distanceSqToPoint(s);if(a<e){const l=new P;Fl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class di extends Ye{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dd extends Ye{constructor(t,e,n=_s,i,r,o,a=_n,l=_n,c,h=qr,u=1){if(h!==qr&&h!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ah(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class pd extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class mh extends _e{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,_=i+1,g=new P,m=new P;for(let w=0;w<=p;w++){let x=0,v=0,M=0,S=0;if(w<=n){const y=w/n,b=y*Math.PI/2;v=-h-t*Math.cos(b),M=t*Math.sin(b),S=-t*Math.cos(b),x=y*u}else if(w<=n+r){const y=(w-n)/r;v=-h+y*e,M=t,S=0,x=u+y*f}else{const y=(w-n-r)/n,b=y*Math.PI/2;v=h+t*Math.sin(b),M=t*Math.cos(b),S=t*Math.sin(b),x=u+f+y*u}const T=Math.max(0,Math.min(1,x/d));let C=0;w===0?C=.5/i:w===p&&(C=-.5/i);for(let y=0;y<=i;y++){const b=y/i,R=b*Math.PI*2,F=Math.sin(R),z=Math.cos(R);m.x=-M*z,m.y=v,m.z=M*F,a.push(m.x,m.y,m.z),g.set(-M*z,S,M*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(b+C,T)}if(w>0){const y=(w-1)*_;for(let b=0;b<i;b++){const R=y+b,F=y+b+1,z=w*_+b,B=w*_+b+1;o.push(R,F,z),o.push(F,B,z)}}}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mh(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ps extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new P,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ae extends _e{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const _=[],g=n/2;let m=0;w(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function w(){const v=new P,M=new P;let S=0;const T=(e-t)/n;for(let C=0;C<=r;C++){const y=[],b=C/r,R=b*(e-t)+t;for(let F=0;F<=i;F++){const z=F/i,B=z*l+a,H=Math.sin(B),G=Math.cos(B);M.x=R*H,M.y=-b*n+g,M.z=R*G,u.push(M.x,M.y,M.z),v.set(H,T,G).normalize(),f.push(v.x,v.y,v.z),d.push(z,1-b),y.push(p++)}_.push(y)}for(let C=0;C<i;C++)for(let y=0;y<r;y++){const b=_[y][C],R=_[y+1][C],F=_[y+1][C+1],z=_[y][C+1];(t>0||y!==0)&&(h.push(b,R,z),S+=3),(e>0||y!==r-1)&&(h.push(R,F,z),S+=3)}c.addGroup(m,S,0),m+=S}function x(v){const M=p,S=new ht,T=new P;let C=0;const y=v===!0?t:e,b=v===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;const R=p;for(let F=0;F<=i;F++){const B=F/i*l+a,H=Math.cos(B),G=Math.sin(B);T.x=y*G,T.y=g*b,T.z=y*H,u.push(T.x,T.y,T.z),f.push(0,b,0),S.x=H*.5+.5,S.y=G*.5*b+.5,d.push(S.x,S.y),p++}for(let F=0;F<i;F++){const z=M+F,B=R+F;v===!0?h.push(B,B+1,z):h.push(B+1,B,z),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wn extends Ae{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new wn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gh extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const x=new P,v=new P,M=new P;for(let S=0;S<e.length;S+=3)d(e[S+0],x),d(e[S+1],v),d(e[S+2],M),l(x,v,M,w)}function l(w,x,v,M){const S=M+1,T=[];for(let C=0;C<=S;C++){T[C]=[];const y=w.clone().lerp(v,C/S),b=x.clone().lerp(v,C/S),R=S-C;for(let F=0;F<=R;F++)F===0&&C===S?T[C][F]=y:T[C][F]=y.clone().lerp(b,F/R)}for(let C=0;C<S;C++)for(let y=0;y<2*(S-C)-1;y++){const b=Math.floor(y/2);y%2===0?(f(T[C][b+1]),f(T[C+1][b]),f(T[C][b])):(f(T[C][b+1]),f(T[C+1][b+1]),f(T[C+1][b]))}}function c(w){const x=new P;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(w),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const w=new P;for(let x=0;x<r.length;x+=3){w.x=r[x+0],w.y=r[x+1],w.z=r[x+2];const v=g(w)/2/Math.PI+.5,M=m(w)/Math.PI+.5;o.push(v,1-M)}p(),u()}function u(){for(let w=0;w<o.length;w+=6){const x=o[w+0],v=o[w+2],M=o[w+4],S=Math.max(x,v,M),T=Math.min(x,v,M);S>.9&&T<.1&&(x<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),M<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,x){const v=w*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function p(){const w=new P,x=new P,v=new P,M=new P,S=new ht,T=new ht,C=new ht;for(let y=0,b=0;y<r.length;y+=9,b+=6){w.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),S.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),M.copy(w).add(x).add(v).divideScalar(3);const R=g(M);_(S,b+0,w,R),_(T,b+2,x,R),_(C,b+4,v,R)}}function _(w,x,v,M){M<0&&w.x===1&&(o[x]=w.x-1),v.x===0&&v.z===0&&(o[x]=M/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gh(t.vertices,t.indices,t.radius,t.details)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ht:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,i=[],r=[],o=[],a=new P,l=new Vt;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ae(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _h extends pi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Hm extends _h{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function vh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Bo=new P,uc=new vh,fc=new vh,dc=new vh;class xh extends pi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Bo.subVectors(i[0],i[1]).add(i[0]),c=Bo);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Bo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),uc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,g),fc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,g),dc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),fc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),dc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(uc.calc(l),fc.calc(l),dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Su(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Vm(s,t){const e=1-s;return e*e*t}function Gm(s,t){return 2*(1-s)*s*t}function Wm(s,t){return s*s*t}function Or(s,t,e,n){return Vm(s,t)+Gm(s,e)+Wm(s,n)}function Xm(s,t){const e=1-s;return e*e*e*t}function qm(s,t){const e=1-s;return 3*e*e*s*t}function jm(s,t){return 3*(1-s)*s*s*t}function Ym(s,t){return s*s*s*t}function Br(s,t,e,n,i){return Xm(s,t)+qm(s,e)+jm(s,n)+Ym(s,i)}class md extends pi{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,i.x,r.x,o.x,a.x),Br(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Km extends pi{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,i.x,r.x,o.x,a.x),Br(t,i.y,r.y,o.y,a.y),Br(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gd extends pi{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zm extends pi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _d extends pi{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,i.x,r.x,o.x),Or(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vd extends pi{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,i.x,r.x,o.x),Or(t,i.y,r.y,o.y),Or(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xd extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Su(a,l.x,c.x,h.x,u.x),Su(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var ga=Object.freeze({__proto__:null,ArcCurve:Hm,CatmullRomCurve3:xh,CubicBezierCurve:md,CubicBezierCurve3:Km,EllipseCurve:_h,LineCurve:gd,LineCurve3:Zm,QuadraticBezierCurve:_d,QuadraticBezierCurve3:vd,SplineCurve:xd});class Jm extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ga[i.type]().fromJSON(i))}return this}}class _a extends Jm{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new gd(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new _d(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new md(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new xd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new _h(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class mi extends _a{constructor(t){super(t),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new _a().fromJSON(i))}return this}}function $m(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=yd(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=i0(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return to(r,o,e,a,l,c,0),o}function yd(s,t,e,n,i){let r;if(i===p0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=bu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=bu(o/n|0,s[o],s[o+1],r);return r&&sr(r,r.next)&&(no(r),r=r.next),r}function vs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function to(s,t,e,n,i,r,o){if(!s)return;!o&&r&&c0(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?t0(s,n,i,r):Qm(s)){t.push(l.i,s.i,c.i),no(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=e0(vs(s),t),to(s,t,e,n,i,r,2)):o===2&&n0(s,t,e,n,i,r):to(vs(s),t,e,n,i,r,1);break}}}function Qm(s){const t=s.prev,e=s,n=s.next;if(Oe(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Dr(i,a,r,l,o,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function t0(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Oe(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),_=Math.max(a,l,c),g=Math.max(h,u,f),m=Ol(d,p,t,e,n),w=Ol(_,g,t,e,n);let x=s.prevZ,v=s.nextZ;for(;x&&x.z>=m&&v&&v.z<=w;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Dr(a,h,l,u,c,f,x.x,x.y)&&Oe(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Dr(a,h,l,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Dr(a,h,l,u,c,f,x.x,x.y)&&Oe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=w;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Dr(a,h,l,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function e0(s,t){let e=s;do{const n=e.prev,i=e.next.next;!sr(n,i)&&Sd(n,e,e.next,i)&&eo(n,i)&&eo(i,n)&&(t.push(n.i,e.i,i.i),no(e),no(e.next),e=s=i),e=e.next}while(e!==s);return vs(e)}function n0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&u0(o,a)){let l=bd(o,a);o=vs(o,o.next),l=vs(l,l.next),to(o,t,e,n,i,r,0),to(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function i0(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=yd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(h0(c))}i.sort(s0);for(let r=0;r<i.length;r++)e=r0(i[r],e);return e}function s0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function r0(s,t){const e=o0(s,t);if(!e)return t;const n=bd(e,s);return vs(n,n.next),vs(e,e.next)}function o0(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(sr(s,e))return e;do{if(sr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Md(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);eo(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&a0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function a0(s,t){return Oe(s.prev,s,t.prev)<0&&Oe(t.next,s,s.next)<0}function c0(s,t,e,n){let i=s;do i.z===0&&(i.z=Ol(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,l0(i)}function l0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Ol(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function h0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Md(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Dr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Md(s,t,e,n,i,r,o,a)}function u0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!f0(s,t)&&(eo(s,t)&&eo(t,s)&&d0(s,t)&&(Oe(s.prev,s,t.prev)||Oe(s,t.prev,t))||sr(s,t)&&Oe(s.prev,s,s.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function sr(s,t){return s.x===t.x&&s.y===t.y}function Sd(s,t,e,n){const i=ko(Oe(s,t,e)),r=ko(Oe(s,t,n)),o=ko(Oe(e,n,s)),a=ko(Oe(e,n,t));return!!(i!==r&&o!==a||i===0&&zo(s,e,t)||r===0&&zo(s,n,t)||o===0&&zo(e,s,n)||a===0&&zo(e,t,n))}function zo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ko(s){return s>0?1:s<0?-1:0}function f0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Sd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function eo(s,t){return Oe(s.prev,s,s.next)<0?Oe(s,t,s.next)>=0&&Oe(s,s.prev,t)>=0:Oe(s,t,s.prev)<0||Oe(s,s.next,t)<0}function d0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function bd(s,t){const e=Bl(s.i,s.x,s.y),n=Bl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bu(s,t,e,n){const i=Bl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function no(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function p0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class m0{static triangulate(t,e,n=2){return $m(t,e,n)}}class Ri{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ri.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];wu(t),Tu(n,t);let o=t.length;e.forEach(wu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Tu(n,e[l]);const a=m0.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function wu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Tu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ni extends _e{constructor(t=new mi([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Xt(i,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:g0;let x,v=!1,M,S,T,C;m&&(x=m.getSpacedPoints(h),v=!0,f=!1,M=m.computeFrenetFrames(h,!1),S=new P,T=new P,C=new P),f||(g=0,d=0,p=0,_=0);const y=a.extractPoints(c);let b=y.shape;const R=y.holes;if(!Ri.isClockWise(b)){b=b.reverse();for(let ct=0,st=R.length;ct<st;ct++){const tt=R[ct];Ri.isClockWise(tt)&&(R[ct]=tt.reverse())}}function z(ct){const tt=10000000000000001e-36;let nt=ct[0];for(let _t=1;_t<=ct.length;_t++){const ut=_t%ct.length,pt=ct[ut],Yt=pt.x-nt.x,Qt=pt.y-nt.y,I=Yt*Yt+Qt*Qt,E=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(nt.x),Math.abs(nt.y)),Y=tt*E*E;if(I<=Y){ct.splice(ut,1),_t--;continue}nt=pt}}z(b),R.forEach(z);const B=R.length,H=b;for(let ct=0;ct<B;ct++){const st=R[ct];b=b.concat(st)}function G(ct,st,tt){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(st,tt)}const K=b.length;function X(ct,st,tt){let nt,_t,ut;const pt=ct.x-st.x,Yt=ct.y-st.y,Qt=tt.x-ct.x,I=tt.y-ct.y,E=pt*pt+Yt*Yt,Y=pt*I-Yt*Qt;if(Math.abs(Y)>Number.EPSILON){const Z=Math.sqrt(E),ft=Math.sqrt(Qt*Qt+I*I),$=st.x-Yt/Z,bt=st.y+pt/Z,yt=tt.x-I/ft,Dt=tt.y+Qt/ft,Nt=((yt-$)*I-(Dt-bt)*Qt)/(pt*I-Yt*Qt);nt=$+pt*Nt-ct.x,_t=bt+Yt*Nt-ct.y;const mt=nt*nt+_t*_t;if(mt<=2)return new ht(nt,_t);ut=Math.sqrt(mt/2)}else{let Z=!1;pt>Number.EPSILON?Qt>Number.EPSILON&&(Z=!0):pt<-Number.EPSILON?Qt<-Number.EPSILON&&(Z=!0):Math.sign(Yt)===Math.sign(I)&&(Z=!0),Z?(nt=-Yt,_t=pt,ut=Math.sqrt(E)):(nt=pt,_t=Yt,ut=Math.sqrt(E/2))}return new ht(nt/ut,_t/ut)}const rt=[];for(let ct=0,st=H.length,tt=st-1,nt=ct+1;ct<st;ct++,tt++,nt++)tt===st&&(tt=0),nt===st&&(nt=0),rt[ct]=X(H[ct],H[tt],H[nt]);const ot=[];let dt,Pt=rt.concat();for(let ct=0,st=B;ct<st;ct++){const tt=R[ct];dt=[];for(let nt=0,_t=tt.length,ut=_t-1,pt=nt+1;nt<_t;nt++,ut++,pt++)ut===_t&&(ut=0),pt===_t&&(pt=0),dt[nt]=X(tt[nt],tt[ut],tt[pt]);ot.push(dt),Pt=Pt.concat(dt)}let zt;if(g===0)zt=Ri.triangulateShape(H,R);else{const ct=[],st=[];for(let tt=0;tt<g;tt++){const nt=tt/g,_t=d*Math.cos(nt*Math.PI/2),ut=p*Math.sin(nt*Math.PI/2)+_;for(let pt=0,Yt=H.length;pt<Yt;pt++){const Qt=G(H[pt],rt[pt],ut);Ut(Qt.x,Qt.y,-_t),nt===0&&ct.push(Qt)}for(let pt=0,Yt=B;pt<Yt;pt++){const Qt=R[pt];dt=ot[pt];const I=[];for(let E=0,Y=Qt.length;E<Y;E++){const Z=G(Qt[E],dt[E],ut);Ut(Z.x,Z.y,-_t),nt===0&&I.push(Z)}nt===0&&st.push(I)}}zt=Ri.triangulateShape(ct,st)}const oe=zt.length,ce=p+_;for(let ct=0;ct<K;ct++){const st=f?G(b[ct],Pt[ct],ce):b[ct];v?(T.copy(M.normals[0]).multiplyScalar(st.x),S.copy(M.binormals[0]).multiplyScalar(st.y),C.copy(x[0]).add(T).add(S),Ut(C.x,C.y,C.z)):Ut(st.x,st.y,0)}for(let ct=1;ct<=h;ct++)for(let st=0;st<K;st++){const tt=f?G(b[st],Pt[st],ce):b[st];v?(T.copy(M.normals[ct]).multiplyScalar(tt.x),S.copy(M.binormals[ct]).multiplyScalar(tt.y),C.copy(x[ct]).add(T).add(S),Ut(C.x,C.y,C.z)):Ut(tt.x,tt.y,u/h*ct)}for(let ct=g-1;ct>=0;ct--){const st=ct/g,tt=d*Math.cos(st*Math.PI/2),nt=p*Math.sin(st*Math.PI/2)+_;for(let _t=0,ut=H.length;_t<ut;_t++){const pt=G(H[_t],rt[_t],nt);Ut(pt.x,pt.y,u+tt)}for(let _t=0,ut=R.length;_t<ut;_t++){const pt=R[_t];dt=ot[_t];for(let Yt=0,Qt=pt.length;Yt<Qt;Yt++){const I=G(pt[Yt],dt[Yt],nt);v?Ut(I.x,I.y+x[h-1].y,x[h-1].x+tt):Ut(I.x,I.y,u+tt)}}}it(),lt();function it(){const ct=i.length/3;if(f){let st=0,tt=K*st;for(let nt=0;nt<oe;nt++){const _t=zt[nt];It(_t[2]+tt,_t[1]+tt,_t[0]+tt)}st=h+g*2,tt=K*st;for(let nt=0;nt<oe;nt++){const _t=zt[nt];It(_t[0]+tt,_t[1]+tt,_t[2]+tt)}}else{for(let st=0;st<oe;st++){const tt=zt[st];It(tt[2],tt[1],tt[0])}for(let st=0;st<oe;st++){const tt=zt[st];It(tt[0]+K*h,tt[1]+K*h,tt[2]+K*h)}}n.addGroup(ct,i.length/3-ct,0)}function lt(){const ct=i.length/3;let st=0;At(H,st),st+=H.length;for(let tt=0,nt=R.length;tt<nt;tt++){const _t=R[tt];At(_t,st),st+=_t.length}n.addGroup(ct,i.length/3-ct,1)}function At(ct,st){let tt=ct.length;for(;--tt>=0;){const nt=tt;let _t=tt-1;_t<0&&(_t=ct.length-1);for(let ut=0,pt=h+g*2;ut<pt;ut++){const Yt=K*ut,Qt=K*(ut+1),I=st+nt+Yt,E=st+_t+Yt,Y=st+_t+Qt,Z=st+nt+Qt;Gt(I,E,Y,Z)}}}function Ut(ct,st,tt){l.push(ct),l.push(st),l.push(tt)}function It(ct,st,tt){ve(ct),ve(st),ve(tt);const nt=i.length/3,_t=w.generateTopUV(n,i,nt-3,nt-2,nt-1);N(_t[0]),N(_t[1]),N(_t[2])}function Gt(ct,st,tt,nt){ve(ct),ve(st),ve(nt),ve(st),ve(tt),ve(nt);const _t=i.length/3,ut=w.generateSideWallUV(n,i,_t-6,_t-3,_t-2,_t-1);N(ut[0]),N(ut[1]),N(ut[3]),N(ut[1]),N(ut[2]),N(ut[3])}function ve(ct){i.push(l[ct*3+0]),i.push(l[ct*3+1]),i.push(l[ct*3+2])}function N(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ga[i.type]().fromJSON(i)),new Ni(n,t.options)}}const g0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-u),new ht(f,1-p),new ht(_,1-m)]:[new ht(a,1-l),new ht(h,1-u),new ht(d,1-p),new ht(g,1-m)]}};function _0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class yh extends _e{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ae(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,f=new ht,d=new P,p=new P,_=new P;let g=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let w=0;w<=e;w++){const x=n+w*h*i,v=Math.sin(x),M=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*M,o.push(u.x,u.y,u.z),f.x=w/e,f.y=S/(t.length-1),a.push(f.x,f.y);const T=l[3*S+0]*v,C=l[3*S+1],y=l[3*S+0]*M;c.push(T,C,y)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){const v=x+w*t.length,M=v,S=v+t.length,T=v+t.length+1,C=v+1;r.push(M,S,C),r.push(T,C,S)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yh(t.points,t.segments,t.phiStart,t.phiLength)}}class io extends gh{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new io(t.radius,t.detail)}}class ke extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const w=m*f-o;for(let x=0;x<c;x++){const v=x*u-r;p.push(v,-w,0),_.push(0,0,1),g.push(x/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){const x=w+c*m,v=w+c*(m+1),M=w+1+c*(m+1),S=w+1+c*m;d.push(x,v,S),d.push(v,M,S)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.widthSegments,t.heightSegments)}}class Mh extends _e{constructor(t=new mi([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xt(i,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function c(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const p=f.holes;Ri.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){const w=p[g];Ri.isClockWise(w)===!0&&(p[g]=w.reverse())}const _=Ri.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){const w=p[g];d=d.concat(w)}for(let g=0,m=d.length;g<m;g++){const w=d[g];i.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let g=0,m=_.length;g<m;g++){const w=_[g],x=w[0]+u,v=w[1]+u,M=w[2]+u;n.push(x,v,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return v0(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Mh(n,t.curveSegments)}}function v0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Xe extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,f=new P,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const w=[],x=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){const S=M/e;u.x=-t*Math.cos(i+S*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+S*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(S+v,1-x),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){const x=h[m][w+1],v=h[m][w],M=h[m+1][w],S=h[m+1][w+1];(m!==0||o>0)&&d.push(x,v,S),(m!==n-1||l<Math.PI)&&d.push(v,M,S)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class on extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const _=p/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const _=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,w=(i+1)*d+p;o.push(_,g,w),o.push(g,m,w)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Sh extends _e{constructor(t=new vd(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,c=new ht;let h=new P;const u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function _(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),w(),m()}function g(x){h=t.getPointAt(x/e,h);const v=o.normals[x],M=o.binormals[x];for(let S=0;S<=i;S++){const T=S/i*Math.PI*2,C=Math.sin(T),y=-Math.cos(T);l.x=y*v.x+C*M.x,l.y=y*v.y+C*M.y,l.z=y*v.z+C*M.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let v=1;v<=i;v++){const M=(i+1)*(x-1)+(v-1),S=(i+1)*x+(v-1),T=(i+1)*x+v,C=(i+1)*(x-1)+v;p.push(M,S,C),p.push(S,T,C)}}function w(){for(let x=0;x<=e;x++)for(let v=0;v<=i;v++)c.x=x/e,c.y=v/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Sh(new ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class x0 extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class le extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zf,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ti extends le{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class y0 extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class M0 extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Ho(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function S0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function b0(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Eu(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function wd(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class ao{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class w0 extends ao{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:r=t,a=2*e-n;break;case Bh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:o=t,l=2*n-e;break;case Bh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,w=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,x=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+w*o[c+M]+x*o[l+M]+v*o[u+M];return r}}class T0 extends ao{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}}class E0 extends ao{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class ei{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new E0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new T0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new w0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case Kr:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&S0(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ba,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Kr;class fr extends ei{constructor(t,e,n){super(t,e,n)}}fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Yr;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;class Td extends ei{constructor(t,e,n,i){super(t,e,n,i)}}Td.prototype.ValueTypeName="color";class rr extends ei{constructor(t,e,n,i){super(t,e,n,i)}}rr.prototype.ValueTypeName="number";class A0 extends ao{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)tn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class or extends ei{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new A0(this.times,this.values,this.getValueSize(),t)}}or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;class dr extends ei{constructor(t,e,n){super(t,e,n)}}dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Yr;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;class ar extends ei{constructor(t,e,n,i){super(t,e,n,i)}}ar.prototype.ValueTypeName="vector";class R0{constructor(t="",e=-1,n=[],i=Dp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(P0(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(ei.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=b0(l);l=Eu(l,1,h),c=Eu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new rr(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,_){if(d.length!==0){const g=[],m=[];wd(d,g,m,p),g.length!==0&&_.push(new u(f,g,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let _=0;_<f[p].morphTargets.length;_++)d[f[p].morphTargets[_]]=-1;for(const _ in d){const g=[],m=[];for(let w=0;w!==f[p].morphTargets.length;++w){const x=f[p];g.push(x.time),m.push(x.morphTarget===_?1:0)}i.push(new rr(".morphTargetInfluence["+_+"]",g,m))}l=d.length*o}else{const d=".bones["+e[u].name+"]";n(ar,d+".position",f,"pos",i),n(or,d+".quaternion",f,"rot",i),n(ar,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function C0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rr;case"vector":case"vector2":case"vector3":case"vector4":return ar;case"color":return Td;case"quaternion":return or;case"bool":case"boolean":return fr;case"string":return dr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function P0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=C0(s.type);if(s.times===void 0){const e=[],n=[];wd(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Ci={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class I0{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const L0=new I0;class pr{constructor(t){this.manager=t!==void 0?t:L0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}pr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Mi={};class D0 extends Error{constructor(t,e){super(t),this.response=e}}class Ed extends pr{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ci.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Mi[t]!==void 0){Mi[t].push({onLoad:e,onProgress:n,onError:i});return}Mi[t]=[],Mi[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Mi[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const g=new ReadableStream({start(m){w();function w(){u.read().then(({done:x,value:v})=>{if(x)m.close();else{_+=v.byteLength;const M=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let S=0,T=h.length;S<T;S++){const C=h[S];C.onProgress&&C.onProgress(M)}m.enqueue(v),w()}},x=>{m.error(x)})}}});return new Response(g)}else throw new D0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ci.add(`file:${t}`,c);const h=Mi[t];delete Mi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Mi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Mi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const zs=new WeakMap;class N0 extends pr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ci.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=zs.get(o);u===void 0&&(u=[],zs.set(o,u)),u.push({onLoad:e,onError:i})}return o}const a=Zr("img");function l(){h(),e&&e(this);const u=zs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}zs.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Ci.remove(`image:${t}`);const f=zs.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ci.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class U0 extends pr{constructor(t){super(t)}load(t,e,n,i){const r=new Ye,o=new N0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Ra extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ad extends Ra{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const pc=new Vt,Au=new P,Ru=new P;class bh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dh,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Au.setFromMatrixPosition(t.matrixWorld),e.position.copy(Au),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class F0 extends bh{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=nr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class sa extends Ra{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new F0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Cu=new Vt,Rr=new P,mc=new P;class O0 extends bh{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rr),mc.copy(n.position),mc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mc),n.updateMatrixWorld(),i.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Cu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cu,n.coordinateSystem,n.reversedDepth)}}class B0 extends Ra{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new O0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ca extends od{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class z0 extends bh{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zl extends Ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new z0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zr{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const gc=new WeakMap;class k0 extends pr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ci.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{if(gc.has(o)===!0)i&&i(gc.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(c),r.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ci.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),gc.set(l,c),Ci.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ci.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class H0 extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class V0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const wh="\\[\\]\\.:\\/",G0=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",W0="[^"+wh.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",Th),q0=/(WCOD+)?/.source.replace("WCOD",W0),j0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),Y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),K0=new RegExp("^"+X0+q0+j0+Y0+"$"),Z0=["material","materials","bones","map"];class J0{constructor(t,e,n){const i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ee{constructor(t,e,n){this.path=e,this.parsedPath=n||Ee.parseTrackName(e),this.node=Ee.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ee.Composite(t,e,n):new Ee(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G0,"")}static parseTrackName(t){const e=K0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=Ee.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ee.Composite=J0;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Pu(s,t,e,n){const i=$0(n);switch(e){case qf:return s*t;case nh:return s*t/i.components*i.byteLength;case ih:return s*t/i.components*i.byteLength;case Yf:return s*t*2/i.components*i.byteLength;case sh:return s*t*2/i.components*i.byteLength;case jf:return s*t*3/i.components*i.byteLength;case Vn:return s*t*4/i.components*i.byteLength;case rh:return s*t*4/i.components*i.byteLength;case ta:case ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:case al:return Math.max(s,16)*Math.max(t,8)/4;case sl:case ol:return Math.max(s,8)*Math.max(t,8)/2;case cl:case ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Tl:case El:case Al:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Rl:case Cl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Pl:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $0(s){switch(s){case ui:case Vf:return{byteLength:1,components:1};case Wr:case Gf:case li:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case _s:case Ql:case $n:return{byteLength:4,components:1};case Wf:case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Q0(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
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
#endif`,lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,wg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tg=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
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
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,$g=`struct PhysicalMaterial {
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
}`,Qg=`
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S_=`#ifdef USE_NORMALMAP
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
#endif`,b_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B_=`float getShadowMask() {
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
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,H_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,ov=`#if DEPTH_PACKING == 3200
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
}`,av=`#define DISTANCE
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
}`,cv=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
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
}`,fv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define LAMBERT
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
}`,_v=`#define MATCAP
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
}`,vv=`#define MATCAP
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
}`,xv=`#define NORMAL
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
}`,yv=`#define NORMAL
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
}`,Mv=`#define PHONG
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
}`,Sv=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,wv=`#define STANDARD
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
}`,Tv=`#define TOON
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
}`,Ev=`#define TOON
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
}`,Av=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Pv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:tg,alphahash_pars_fragment:eg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:og,aomap_pars_fragment:ag,batching_pars_vertex:cg,batching_vertex:lg,begin_vertex:hg,beginnormal_vertex:ug,bsdfs:fg,iridescence_fragment:dg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:_g,clipping_planes_vertex:vg,color_fragment:xg,color_pars_fragment:yg,color_pars_vertex:Mg,color_vertex:Sg,common:bg,cube_uv_reflection_fragment:wg,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Ag,emissivemap_fragment:Rg,emissivemap_pars_fragment:Cg,colorspace_fragment:Pg,colorspace_pars_fragment:Ig,envmap_fragment:Lg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ng,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:qg,envmap_vertex:Fg,fog_vertex:Og,fog_pars_vertex:Bg,fog_fragment:zg,fog_pars_fragment:kg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Wg,lights_pars_begin:Xg,lights_toon_fragment:jg,lights_toon_pars_fragment:Yg,lights_phong_fragment:Kg,lights_phong_pars_fragment:Zg,lights_physical_fragment:Jg,lights_physical_pars_fragment:$g,lights_fragment_begin:Qg,lights_fragment_maps:t_,lights_fragment_end:e_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:o_,map_pars_fragment:a_,map_particle_fragment:c_,map_particle_pars_fragment:l_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:u_,morphinstance_vertex:f_,morphcolor_vertex:d_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:__,normal_fragment_maps:v_,normal_pars_fragment:x_,normal_pars_vertex:y_,normal_vertex:M_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:E_,opaque_fragment:A_,packing:R_,premultiplied_alpha_fragment:C_,project_vertex:P_,dithering_fragment:I_,dithering_pars_fragment:L_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:F_,shadowmap_vertex:O_,shadowmask_pars_fragment:B_,skinbase_vertex:z_,skinning_pars_vertex:k_,skinning_vertex:H_,skinnormal_vertex:V_,specularmap_fragment:G_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:j_,transmission_pars_fragment:Y_,uv_pars_fragment:K_,uv_pars_vertex:Z_,uv_vertex:J_,worldpos_vertex:$_,background_vert:Q_,background_frag:tv,backgroundCube_vert:ev,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:ov,distanceRGBA_vert:av,distanceRGBA_frag:cv,equirect_vert:lv,equirect_frag:hv,linedashed_vert:uv,linedashed_frag:fv,meshbasic_vert:dv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:_v,meshmatcap_frag:vv,meshnormal_vert:xv,meshnormal_frag:yv,meshphong_vert:Mv,meshphong_frag:Sv,meshphysical_vert:bv,meshphysical_frag:wv,meshtoon_vert:Tv,meshtoon_frag:Ev,points_vert:Av,points_frag:Rv,shadow_vert:Cv,shadow_frag:Pv,sprite_vert:Iv,sprite_frag:Lv},Tt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ri={basic:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:gn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:gn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:gn([Tt.points,Tt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:gn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:gn([Tt.common,Tt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:gn([Tt.sprite,Tt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:gn([Tt.common,Tt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:gn([Tt.lights,Tt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ri.physical={uniforms:gn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Vo={r:0,b:0,g:0},ts=new Nn,Dv=new Vt;function Nv(s,t,e,n,i,r,o){const a=new Bt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const M=p(x);M===null?m(a,l):M&&M.isColor&&(m(M,1),v=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,v){const M=p(v);M&&(M.isCubeTexture||M.mapping===Ea)?(h===void 0&&(h=new St(new ne(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:ir(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ts.copy(v.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(ts)),h.material.toneMapped=ge.getTransfer(M.colorSpace)!==we,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new St(new ke(2,2),new $e({name:"BackgroundMaterial",uniforms:ir(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ge.getTransfer(M.colorSpace)!==we,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,v){x.getRGB(Vo,rd(s)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,v,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:_,addToRenderList:g,dispose:w}}function Uv(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(b,R,F,z,B){let H=!1;const G=u(z,F,R);r!==G&&(r=G,c(r.object)),H=d(b,z,F,B),H&&p(b,z,F,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(b,R,F,z),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,R,F){const z=F.wireframe===!0;let B=n[b.id];B===void 0&&(B={},n[b.id]=B);let H=B[R.id];H===void 0&&(H={},B[R.id]=H);let G=H[z];return G===void 0&&(G=f(l()),H[z]=G),G}function f(b){const R=[],F=[],z=[];for(let B=0;B<e;B++)R[B]=0,F[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:z,object:b,attributes:{},index:null}}function d(b,R,F,z){const B=r.attributes,H=R.attributes;let G=0;const K=F.getAttributes();for(const X in K)if(K[X].location>=0){const ot=B[X];let dt=H[X];if(dt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),ot===void 0||ot.attribute!==dt||dt&&ot.data!==dt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function p(b,R,F,z){const B={},H=R.attributes;let G=0;const K=F.getAttributes();for(const X in K)if(K[X].location>=0){let ot=H[X];ot===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor));const dt={};dt.attribute=ot,ot&&ot.data&&(dt.data=ot.data),B[X]=dt,G++}r.attributes=B,r.attributesNum=G,r.index=z}function _(){const b=r.newAttributes;for(let R=0,F=b.length;R<F;R++)b[R]=0}function g(b){m(b,0)}function m(b,R){const F=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;F[b]=1,z[b]===0&&(s.enableVertexAttribArray(b),z[b]=1),B[b]!==R&&(s.vertexAttribDivisor(b,R),B[b]=R)}function w(){const b=r.newAttributes,R=r.enabledAttributes;for(let F=0,z=R.length;F<z;F++)R[F]!==b[F]&&(s.disableVertexAttribArray(F),R[F]=0)}function x(b,R,F,z,B,H,G){G===!0?s.vertexAttribIPointer(b,R,F,B,H):s.vertexAttribPointer(b,R,F,z,B,H)}function v(b,R,F,z){_();const B=z.attributes,H=F.getAttributes(),G=R.defaultAttributeValues;for(const K in H){const X=H[K];if(X.location>=0){let rt=B[K];if(rt===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor)),rt!==void 0){const ot=rt.normalized,dt=rt.itemSize,Pt=t.get(rt);if(Pt===void 0)continue;const zt=Pt.buffer,oe=Pt.type,ce=Pt.bytesPerElement,it=oe===s.INT||oe===s.UNSIGNED_INT||rt.gpuType===Ql;if(rt.isInterleavedBufferAttribute){const lt=rt.data,At=lt.stride,Ut=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let It=0;It<X.locationSize;It++)m(X.location+It,lt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let It=0;It<X.locationSize;It++)g(X.location+It);s.bindBuffer(s.ARRAY_BUFFER,zt);for(let It=0;It<X.locationSize;It++)x(X.location+It,dt/X.locationSize,oe,ot,At*ce,(Ut+dt/X.locationSize*It)*ce,it)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)m(X.location+lt,rt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<X.locationSize;lt++)g(X.location+lt);s.bindBuffer(s.ARRAY_BUFFER,zt);for(let lt=0;lt<X.locationSize;lt++)x(X.location+lt,dt/X.locationSize,oe,ot,dt*ce,dt/X.locationSize*lt*ce,it)}}else if(G!==void 0){const ot=G[K];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(X.location,ot);break;case 3:s.vertexAttrib3fv(X.location,ot);break;case 4:s.vertexAttrib4fv(X.location,ot);break;default:s.vertexAttrib1fv(X.location,ot)}}}}w()}function M(){C();for(const b in n){const R=n[b];for(const F in R){const z=R[F];for(const B in z)h(z[B].object),delete z[B];delete R[F]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;const R=n[b.id];for(const F in R){const z=R[F];for(const B in z)h(z[B].object),delete z[B];delete R[F]}delete n[b.id]}function T(b){for(const R in n){const F=n[R];if(F[b.id]===void 0)continue;const z=F[b.id];for(const B in z)h(z[B].object),delete z[B];delete F[b.id]}}function C(){y(),o=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function Fv(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*f[_];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ov(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Vn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ui&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==$n&&!C)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:M,maxSamples:S}}function Bv(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new cs,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const w=r?0:n,x=w*4;let v=m.clippingState||null;l.value=v,v=h(p,f,x,d);for(let M=0;M!==x;++M)v[M]=e[M];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=d+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,v=d;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(w,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function zv(s){let t=new WeakMap;function e(o,a){return a===nl?o.mapping=tr:a===il&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===nl||a===il)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Pm(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ws=4,Iu=[.125,.215,.35,.446,.526,.582],us=20,_c=new Ca,Lu=new Bt;let vc=null,xc=0,yc=0,Mc=!1;const ls=(1+Math.sqrt(5))/2,ks=1/ls,Du=[new P(-ls,ks,0),new P(ls,ks,0),new P(-ks,0,ls),new P(ks,0,ls),new P(0,ls,-ks),new P(0,ls,ks),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],kv=new P;class kl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=kv}=r;vc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vc,xc,yc),this._renderer.xr.enabled=Mc,t.scissorTest=!1,Go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:li,format:Vn,colorSpace:vn,depthBuffer:!1},i=Nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hv(r)),this._blurMaterial=Vv(r,t,e)}return i}_compileMaterial(t){const e=new St(this._lodPlanes[0],t);this._renderer.compile(e,_c)}_sceneToCubeUV(t,e,n,i,r){const l=new un(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Lu),u.toneMapping=ji,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new je({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new St(new ne,_);let m=!1;const w=t.background;w?w.isColor&&(_.color.copy(w),t.background=null,m=!0):(_.color.copy(Lu),m=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const M=this._cubeSize;Go(i,v*M,x>2?M:0,M,M),u.setRenderTarget(i),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===tr||t.mapping===er;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Go(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,_c)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Du[(i-r-1)%Du.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new St(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*us-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):us;g>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${us}`);const m=[];let w=0;for(let T=0;T<us;++T){const C=T/_,y=Math.exp(-C*C/2);m.push(y),T===0?w+=y:T<g&&(w+=2*y)}for(let T=0;T<m.length;T++)m[T]=m[T]/w;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-n;const v=this._sizeLods[i],M=3*v*(i>x-Ws?i-x+Ws:0),S=4*(this._cubeSize-v);Go(e,M,S,3*v,2*v),l.setRenderTarget(e),l.render(u,_c)}}function Hv(s){const t=[],e=[],n=[];let i=s;const r=s-Ws+1+Iu.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ws?l=Iu[o-s+Ws-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,_=3,g=2,m=1,w=new Float32Array(_*p*d),x=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let S=0;S<d;S++){const T=S%3*2/3-1,C=S>2?0:-1,y=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];w.set(y,_*p*S),x.set(f,g*p*S);const b=[S,S,S,S,S,S];v.set(b,m*p*S)}const M=new _e;M.setAttribute("position",new Se(w,_)),M.setAttribute("uv",new Se(x,g)),M.setAttribute("faceIndex",new Se(v,m)),t.push(M),i>Ws&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nu(s,t,e){const n=new Xn(s,t,e);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Vv(s,t,e){const n=new Float32Array(us),i=new P(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Uu(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Fu(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function Gv(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===nl||l===il,h=l===tr||l===er;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new kl(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new kl(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wv(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Jr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Xv(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,p=u.attributes.position;let _=0;if(d!==null){const w=d.array;_=d.version;for(let x=0,v=w.length;x<v;x+=3){const M=w[x+0],S=w[x+1],T=w[x+2];f.push(M,S,S,T,T,M)}}else if(p!==void 0){const w=p.array;_=p.version;for(let x=0,v=w.length/3-1;x<v;x+=3){const M=x+0,S=x+1,T=x+2;f.push(M,S,S,T,T,M)}}else return;const g=new(Qf(f)?sd:id)(f,1);g.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function qv(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,_){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let w=0;w<p;w++)m+=d[w]*_[w];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jv(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Yv(s,t,e){const n=new WeakMap,i=new Me;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let x=0;d===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const S=new Float32Array(v*M*4*u),T=new td(S,v,M,u);T.type=$n,T.needsUpdate=!0;const C=x*4;for(let b=0;b<u;b++){const R=g[b],F=m[b],z=w[b],B=v*M*4*b;for(let H=0;H<R.count;H++){const G=H*C;d===!0&&(i.fromBufferAttribute(R,H),S[B+G+0]=i.x,S[B+G+1]=i.y,S[B+G+2]=i.z,S[B+G+3]=0),p===!0&&(i.fromBufferAttribute(F,H),S[B+G+4]=i.x,S[B+G+5]=i.y,S[B+G+6]=i.z,S[B+G+7]=0),_===!0&&(i.fromBufferAttribute(z,H),S[B+G+8]=i.x,S[B+G+9]=i.y,S[B+G+10]=i.z,S[B+G+11]=z.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new ht(v,M)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Kv(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Cd=new Ye,Ou=new dd(1,1),Pd=new td,Id=new pm,Ld=new ad,Bu=[],zu=[],ku=new Float32Array(16),Hu=new Float32Array(9),Vu=new Float32Array(4);function mr(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Bu[i];if(r===void 0&&(r=new Float32Array(i),Bu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Pa(s,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Zv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Jv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function $v(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function Qv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function tx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Vu.set(n),s.uniformMatrix2fv(this.addr,!1,Vu),Ze(e,n)}}function ex(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Hu.set(n),s.uniformMatrix3fv(this.addr,!1,Hu),Ze(e,n)}}function nx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;ku.set(n),s.uniformMatrix4fv(this.addr,!1,ku),Ze(e,n)}}function ix(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function rx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function ox(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function ax(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function cx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function lx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function hx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function ux(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ou.compareFunction=Jf,r=Ou):r=Cd,e.setTexture2D(t||r,i)}function fx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Id,i)}function dx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ld,i)}function px(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Pd,i)}function mx(s){switch(s){case 5126:return Zv;case 35664:return Jv;case 35665:return $v;case 35666:return Qv;case 35674:return tx;case 35675:return ex;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ox;case 5125:return ax;case 36294:return cx;case 36295:return lx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}}function gx(s,t){s.uniform1fv(this.addr,t)}function _x(s,t){const e=mr(t,this.size,2);s.uniform2fv(this.addr,e)}function vx(s,t){const e=mr(t,this.size,3);s.uniform3fv(this.addr,e)}function xx(s,t){const e=mr(t,this.size,4);s.uniform4fv(this.addr,e)}function yx(s,t){const e=mr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Mx(s,t){const e=mr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Sx(s,t){const e=mr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function bx(s,t){s.uniform1iv(this.addr,t)}function wx(s,t){s.uniform2iv(this.addr,t)}function Tx(s,t){s.uniform3iv(this.addr,t)}function Ex(s,t){s.uniform4iv(this.addr,t)}function Ax(s,t){s.uniform1uiv(this.addr,t)}function Rx(s,t){s.uniform2uiv(this.addr,t)}function Cx(s,t){s.uniform3uiv(this.addr,t)}function Px(s,t){s.uniform4uiv(this.addr,t)}function Ix(s,t,e){const n=this.cache,i=t.length,r=Pa(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Cd,r[o])}function Lx(s,t,e){const n=this.cache,i=t.length,r=Pa(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Id,r[o])}function Dx(s,t,e){const n=this.cache,i=t.length,r=Pa(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Ld,r[o])}function Nx(s,t,e){const n=this.cache,i=t.length,r=Pa(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Pd,r[o])}function Ux(s){switch(s){case 5126:return gx;case 35664:return _x;case 35665:return vx;case 35666:return xx;case 35674:return yx;case 35675:return Mx;case 35676:return Sx;case 5124:case 35670:return bx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ex;case 5125:return Ax;case 36294:return Rx;case 36295:return Cx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Nx}}class Fx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mx(e.type)}}class Ox{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ux(e.type)}}class Bx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Sc=/(\w+)(\])?(\[|\.)?/g;function Gu(s,t){s.seq.push(t),s.map[t.id]=t}function zx(s,t,e){const n=s.name,i=n.length;for(Sc.lastIndex=0;;){const r=Sc.exec(n),o=Sc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Gu(e,c===void 0?new Fx(a,s,t):new Ox(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Bx(a),Gu(e,u)),e=u}}}class ra{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);zx(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Wu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const kx=37297;let Hx=0;function Vx(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Xu=new re;function Gx(s){ge._getMatrix(Xu,ge.workingColorSpace,s);const t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case fa:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function qu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Vx(s.getShaderSource(t),a)}else return r}function Wx(s,t){const e=Gx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xx(s,t){let e;switch(t){case Nf:e="Linear";break;case Uf:e="Reinhard";break;case Ff:e="Cineon";break;case $l:e="ACESFilmic";break;case Bf:e="AgX";break;case zf:e="Neutral";break;case Of:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wo=new P;function qx(){ge.getLuminanceCoefficients(Wo);const s=Wo.x.toFixed(4),t=Wo.y.toFixed(4),e=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Yx(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kx(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Nr(s){return s!==""}function ju(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(s){return s.replace(Zx,$x)}const Jx=new Map;function $x(s,t){let e=ie[t];if(e===void 0){const n=Jx.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hl(e)}const Qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(s){return s.replace(Qx,ty)}function ty(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function ey(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===If?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Lf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function ny(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function iy(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case er:t="ENVMAP_MODE_REFRACTION";break}return t}function sy(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Df:t="ENVMAP_BLENDING_MULTIPLY";break;case Pp:t="ENVMAP_BLENDING_MIX";break;case Ip:t="ENVMAP_BLENDING_ADD";break}return t}function ry(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function oy(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=ey(e),c=ny(e),h=iy(e),u=sy(e),f=ry(e),d=jx(e),p=Yx(r),_=i.createProgram();let g,m,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Nr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Nr).join(`
`),m.length>0&&(m+=`
`)):(g=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),m=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?ie.tonemapping_pars_fragment:"",e.toneMapping!==ji?Xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Wx("linearToOutputTexel",e.outputColorSpace),qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),o=Hl(o),o=ju(o,e),o=Yu(o,e),a=Hl(a),a=ju(a,e),a=Yu(a,e),o=Ku(o),a=Ku(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=w+g+o,v=w+m+a,M=Wu(i,i.VERTEX_SHADER,x),S=Wu(i,i.FRAGMENT_SHADER,v);i.attachShader(_,M),i.attachShader(_,S),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(R){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(_)||"",z=i.getShaderInfoLog(M)||"",B=i.getShaderInfoLog(S)||"",H=F.trim(),G=z.trim(),K=B.trim();let X=!0,rt=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,M,S);else{const ot=qu(i,M,"vertex"),dt=qu(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+ot+`
`+dt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||K==="")&&(rt=!1);rt&&(R.diagnostics={runnable:X,programLog:H,vertexShader:{log:G,prefix:g},fragmentShader:{log:K,prefix:m}})}i.deleteShader(M),i.deleteShader(S),C=new ra(i,_),y=Kx(i,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,kx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=S,this}let ay=0;class cy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ly(t),e.set(t,n)),n}}class ly{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}}function hy(s,t,e,n,i,r,o){const a=new ed,l=new cy,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,b,R,F,z){const B=F.fog,H=z.geometry,G=y.isMeshStandardMaterial?F.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),X=K&&K.mapping===Ea?K.image.height:null,rt=p[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const ot=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,dt=ot!==void 0?ot.length:0;let Pt=0;H.morphAttributes.position!==void 0&&(Pt=1),H.morphAttributes.normal!==void 0&&(Pt=2),H.morphAttributes.color!==void 0&&(Pt=3);let zt,oe,ce,it;if(rt){const xt=ri[rt];zt=xt.vertexShader,oe=xt.fragmentShader}else zt=y.vertexShader,oe=y.fragmentShader,l.update(y),ce=l.getVertexShaderID(y),it=l.getFragmentShaderID(y);const lt=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Ut=z.isInstancedMesh===!0,It=z.isBatchedMesh===!0,Gt=!!y.map,ve=!!y.matcap,N=!!K,ct=!!y.aoMap,st=!!y.lightMap,tt=!!y.bumpMap,nt=!!y.normalMap,_t=!!y.displacementMap,ut=!!y.emissiveMap,pt=!!y.metalnessMap,Yt=!!y.roughnessMap,Qt=y.anisotropy>0,I=y.clearcoat>0,E=y.dispersion>0,Y=y.iridescence>0,Z=y.sheen>0,ft=y.transmission>0,$=Qt&&!!y.anisotropyMap,bt=I&&!!y.clearcoatMap,yt=I&&!!y.clearcoatNormalMap,Dt=I&&!!y.clearcoatRoughnessMap,Nt=Y&&!!y.iridescenceMap,mt=Y&&!!y.iridescenceThicknessMap,Et=Z&&!!y.sheenColorMap,Wt=Z&&!!y.sheenRoughnessMap,Ft=!!y.specularMap,wt=!!y.specularColorMap,te=!!y.specularIntensityMap,V=ft&&!!y.transmissionMap,gt=ft&&!!y.thicknessMap,Mt=!!y.gradientMap,L=!!y.alphaMap,O=y.alphaTest>0,U=!!y.alphaHash,k=!!y.extensions;let W=ji;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(W=s.toneMapping);const et={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:zt,fragmentShader:oe,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:it,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:It,batchingColor:It&&z._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&z.instanceColor!==null,instancingMorph:Ut&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:vn,alphaToCoverage:!!y.alphaToCoverage,map:Gt,matcap:ve,envMap:N,envMapMode:N&&K.mapping,envMapCubeUVHeight:X,aoMap:ct,lightMap:st,bumpMap:tt,normalMap:nt,displacementMap:f&&_t,emissiveMap:ut,normalMapObjectSpace:nt&&y.normalMapType===Op,normalMapTangentSpace:nt&&y.normalMapType===Zf,metalnessMap:pt,roughnessMap:Yt,anisotropy:Qt,anisotropyMap:$,clearcoat:I,clearcoatMap:bt,clearcoatNormalMap:yt,clearcoatRoughnessMap:Dt,dispersion:E,iridescence:Y,iridescenceMap:Nt,iridescenceThicknessMap:mt,sheen:Z,sheenColorMap:Et,sheenRoughnessMap:Wt,specularMap:Ft,specularColorMap:wt,specularIntensityMap:te,transmission:ft,transmissionMap:V,thicknessMap:gt,gradientMap:Mt,opaque:y.transparent===!1&&y.blending===ds&&y.alphaToCoverage===!1,alphaMap:L,alphaTest:O,alphaHash:U,combine:y.combine,mapUv:Gt&&_(y.map.channel),aoMapUv:ct&&_(y.aoMap.channel),lightMapUv:st&&_(y.lightMap.channel),bumpMapUv:tt&&_(y.bumpMap.channel),normalMapUv:nt&&_(y.normalMap.channel),displacementMapUv:_t&&_(y.displacementMap.channel),emissiveMapUv:ut&&_(y.emissiveMap.channel),metalnessMapUv:pt&&_(y.metalnessMap.channel),roughnessMapUv:Yt&&_(y.roughnessMap.channel),anisotropyMapUv:$&&_(y.anisotropyMap.channel),clearcoatMapUv:bt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:yt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&_(y.sheenRoughnessMap.channel),specularMapUv:Ft&&_(y.specularMap.channel),specularColorMapUv:wt&&_(y.specularColorMap.channel),specularIntensityMapUv:te&&_(y.specularIntensityMap.channel),transmissionMapUv:V&&_(y.transmissionMap.channel),thicknessMapUv:gt&&_(y.thicknessMap.channel),alphaMapUv:L&&_(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(nt||Qt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(Gt||L),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:W,decodeVideoTexture:Gt&&y.map.isVideoTexture===!0&&ge.getTransfer(y.map.colorSpace)===we,decodeVideoTextureEmissive:ut&&y.emissiveMap.isVideoTexture===!0&&ge.getTransfer(y.emissiveMap.colorSpace)===we,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ge,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:k&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&y.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function m(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)b.push(R),b.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(w(b,y),x(b,y),b.push(s.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function w(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function x(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const b=p[y.type];let R;if(b){const F=ri[b];R=$r.clone(F.uniforms)}else R=y.uniforms;return R}function M(y,b){let R;for(let F=0,z=h.length;F<z;F++){const B=h[F];if(B.cacheKey===b){R=B,++R.usedTimes;break}}return R===void 0&&(R=new oy(s,b,y,r),h.push(R)),R}function S(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function uy(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function fy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ju(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function $u(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,p,_,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),t++,m}function a(u,f,d,p,_,g){const m=o(u,f,d,p,_,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,p,_,g){const m=o(u,f,d,p,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||fy),n.length>1&&n.sort(f||Ju),i.length>1&&i.sort(f||Ju)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function dy(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new $u,s.set(n,[o])):i>=r.length?(o=new $u,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function py(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Bt};break;case"SpotLight":e={position:new P,direction:new P,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function my(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let gy=0;function _y(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function vy(s){const t=new py,e=my(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new Vt,o=new Vt;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,w=0,x=0,v=0,M=0,S=0,T=0;c.sort(_y);for(let y=0,b=c.length;y<b;y++){const R=c[y],F=R.color,z=R.intensity,B=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=F.r*z,u+=F.g*z,f+=F.b*z;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],z);T++}else if(R.isDirectionalLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,X=e.get(R);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=R.shadow.matrix,w++}n.directional[d]=G,d++}else if(R.isSpotLight){const G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(F).multiplyScalar(z),G.distance=B,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[_]=G;const K=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,K.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[_]=K.matrix,R.castShadow){const X=e.get(R);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=H,v++}_++}else if(R.isRectAreaLight){const G=t.get(R);G.color.copy(F).multiplyScalar(z),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=G,g++}else if(R.isPointLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const K=R.shadow,X=e.get(R);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,X.shadowCameraNear=K.camera.near,X.shadowCameraFar=K.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=R.shadow.matrix,x++}n.point[p]=G,p++}else if(R.isHemisphereLight){const G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(z),G.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[m]=G,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==w||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,C.directionalLength=d,C.pointLength=p,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=w,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=T,n.version=gy++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0;const g=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){const x=c[m];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Qu(s){const t=new vy(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function xy(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Qu(s),t.set(i,[a])):r>=o.length?(a=new Qu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,My=`uniform sampler2D shadow_pass;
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
}`;function Sy(s,t,e){let n=new dh;const i=new ht,r=new ht,o=new Me,a=new y0({depthPacking:Fp}),l=new M0,c={},h=e.maxTextureSize,u={[hi]:an,[an]:hi,[Ge]:Ge},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:yy,fragmentShader:My}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new _e;p.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new St(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=If;let m=this.type;this.render=function(S,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const y=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Pi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=m!==wi&&this.type===wi,B=m===wi&&this.type!==wi;for(let H=0,G=S.length;H<G;H++){const K=S[H],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const rt=X.getFrameExtents();if(i.multiply(rt),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/rt.x),i.x=r.x*rt.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/rt.y),i.y=r.y*rt.y,X.mapSize.y=r.y)),X.map===null||z===!0||B===!0){const dt=this.type!==wi?{minFilter:_n,magFilter:_n}:{};X.map!==null&&X.map.dispose(),X.map=new Xn(i.x,i.y,dt),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const ot=X.getViewportCount();for(let dt=0;dt<ot;dt++){const Pt=X.getViewport(dt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),F.viewport(o),X.updateMatrices(K,dt),n=X.getFrustum(),v(T,C,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===wi&&w(X,C),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(y,b,R)};function w(S,T){const C=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Xn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,C,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,C,d,_,null)}function x(S,T,C,y){let b=null;const R=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)b=R;else if(b=C.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const F=b.uuid,z=T.uuid;let B=c[F];B===void 0&&(B={},c[F]=B);let H=B[z];H===void 0&&(H=b.clone(),B[z]=H,T.addEventListener("dispose",M)),b=H}if(b.visible=T.visible,b.wireframe=T.wireframe,y===wi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=s.properties.get(b);F.light=C}return b}function v(S,T,C,y,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===wi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const z=t.update(S),B=S.material;if(Array.isArray(B)){const H=z.groups;for(let G=0,K=H.length;G<K;G++){const X=H[G],rt=B[X.materialIndex];if(rt&&rt.visible){const ot=x(S,rt,y,b);S.onBeforeShadow(s,S,T,C,z,ot,X),s.renderBufferDirect(C,null,z,ot,S,X),S.onAfterShadow(s,S,T,C,z,ot,X)}}}else if(B.visible){const H=x(S,B,y,b);S.onBeforeShadow(s,S,T,C,z,H,null),s.renderBufferDirect(C,null,z,H,S,null),S.onAfterShadow(s,S,T,C,z,H,null)}}const F=S.children;for(let z=0,B=F.length;z<B;z++)v(F[z],T,C,y,b)}function M(S){S.target.removeEventListener("dispose",M);for(const C in c){const y=c[C],b=S.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const by={[Kc]:Zc,[Jc]:tl,[$c]:el,[Qs]:Qc,[Zc]:Kc,[tl]:Jc,[el]:$c,[Qc]:Qs};function wy(s,t){function e(){let V=!1;const gt=new Me;let Mt=null;const L=new Me(0,0,0,0);return{setMask:function(O){Mt!==O&&!V&&(s.colorMask(O,O,O,O),Mt=O)},setLocked:function(O){V=O},setClear:function(O,U,k,W,et){et===!0&&(O*=W,U*=W,k*=W),gt.set(O,U,k,W),L.equals(gt)===!1&&(s.clearColor(O,U,k,W),L.copy(gt))},reset:function(){V=!1,Mt=null,L.set(-1,0,0,0)}}}function n(){let V=!1,gt=!1,Mt=null,L=null,O=null;return{setReversed:function(U){if(gt!==U){const k=t.get("EXT_clip_control");U?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),gt=U;const W=O;O=null,this.setClear(W)}},getReversed:function(){return gt},setTest:function(U){U?lt(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(U){Mt!==U&&!V&&(s.depthMask(U),Mt=U)},setFunc:function(U){if(gt&&(U=by[U]),L!==U){switch(U){case Kc:s.depthFunc(s.NEVER);break;case Zc:s.depthFunc(s.ALWAYS);break;case Jc:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case $c:s.depthFunc(s.EQUAL);break;case Qc:s.depthFunc(s.GEQUAL);break;case tl:s.depthFunc(s.GREATER);break;case el:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}L=U}},setLocked:function(U){V=U},setClear:function(U){O!==U&&(gt&&(U=1-U),s.clearDepth(U),O=U)},reset:function(){V=!1,Mt=null,L=null,O=null,gt=!1}}}function i(){let V=!1,gt=null,Mt=null,L=null,O=null,U=null,k=null,W=null,et=null;return{setTest:function(xt){V||(xt?lt(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(xt){gt!==xt&&!V&&(s.stencilMask(xt),gt=xt)},setFunc:function(xt,kt,ye){(Mt!==xt||L!==kt||O!==ye)&&(s.stencilFunc(xt,kt,ye),Mt=xt,L=kt,O=ye)},setOp:function(xt,kt,ye){(U!==xt||k!==kt||W!==ye)&&(s.stencilOp(xt,kt,ye),U=xt,k=kt,W=ye)},setLocked:function(xt){V=xt},setClear:function(xt){et!==xt&&(s.clearStencil(xt),et=xt)},reset:function(){V=!1,gt=null,Mt=null,L=null,O=null,U=null,k=null,W=null,et=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,w=null,x=null,v=null,M=null,S=null,T=new Bt(0,0,0),C=0,y=!1,b=null,R=null,F=null,z=null,B=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=K>=2);let rt=null,ot={};const dt=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),zt=new Me().fromArray(dt),oe=new Me().fromArray(Pt);function ce(V,gt,Mt,L){const O=new Uint8Array(4),U=s.createTexture();s.bindTexture(V,U),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let k=0;k<Mt;k++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,L,0,s.RGBA,s.UNSIGNED_BYTE,O):s.texImage2D(gt+k,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,O);return U}const it={};it[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),it[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),it[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(Qs),tt(!1),nt(Lh),lt(s.CULL_FACE),ct(Pi);function lt(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function At(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function Ut(V,gt){return u[V]!==gt?(s.bindFramebuffer(V,gt),u[V]=gt,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=gt),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function It(V,gt){let Mt=d,L=!1;if(V){Mt=f.get(gt),Mt===void 0&&(Mt=[],f.set(gt,Mt));const O=V.textures;if(Mt.length!==O.length||Mt[0]!==s.COLOR_ATTACHMENT0){for(let U=0,k=O.length;U<k;U++)Mt[U]=s.COLOR_ATTACHMENT0+U;Mt.length=O.length,L=!0}}else Mt[0]!==s.BACK&&(Mt[0]=s.BACK,L=!0);L&&s.drawBuffers(Mt)}function Gt(V){return p!==V?(s.useProgram(V),p=V,!0):!1}const ve={[hs]:s.FUNC_ADD,[dp]:s.FUNC_SUBTRACT,[pp]:s.FUNC_REVERSE_SUBTRACT};ve[mp]=s.MIN,ve[gp]=s.MAX;const N={[_p]:s.ZERO,[vp]:s.ONE,[xp]:s.SRC_COLOR,[jc]:s.SRC_ALPHA,[Tp]:s.SRC_ALPHA_SATURATE,[bp]:s.DST_COLOR,[Mp]:s.DST_ALPHA,[yp]:s.ONE_MINUS_SRC_COLOR,[Yc]:s.ONE_MINUS_SRC_ALPHA,[wp]:s.ONE_MINUS_DST_COLOR,[Sp]:s.ONE_MINUS_DST_ALPHA,[Ep]:s.CONSTANT_COLOR,[Ap]:s.ONE_MINUS_CONSTANT_COLOR,[Rp]:s.CONSTANT_ALPHA,[Cp]:s.ONE_MINUS_CONSTANT_ALPHA};function ct(V,gt,Mt,L,O,U,k,W,et,xt){if(V===Pi){_===!0&&(At(s.BLEND),_=!1);return}if(_===!1&&(lt(s.BLEND),_=!0),V!==fp){if(V!==g||xt!==y){if((m!==hs||v!==hs)&&(s.blendEquation(s.FUNC_ADD),m=hs,v=hs),xt)switch(V){case ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gn:s.blendFunc(s.ONE,s.ONE);break;case Dh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}w=null,x=null,M=null,S=null,T.set(0,0,0),C=0,g=V,y=xt}return}O=O||gt,U=U||Mt,k=k||L,(gt!==m||O!==v)&&(s.blendEquationSeparate(ve[gt],ve[O]),m=gt,v=O),(Mt!==w||L!==x||U!==M||k!==S)&&(s.blendFuncSeparate(N[Mt],N[L],N[U],N[k]),w=Mt,x=L,M=U,S=k),(W.equals(T)===!1||et!==C)&&(s.blendColor(W.r,W.g,W.b,et),T.copy(W),C=et),g=V,y=!1}function st(V,gt){V.side===Ge?At(s.CULL_FACE):lt(s.CULL_FACE);let Mt=V.side===an;gt&&(Mt=!Mt),tt(Mt),V.blending===ds&&V.transparent===!1?ct(Pi):ct(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const L=V.stencilWrite;a.setTest(L),L&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ut(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function tt(V){b!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),b=V)}function nt(V){V!==hp?(lt(s.CULL_FACE),V!==R&&(V===Lh?s.cullFace(s.BACK):V===up?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),R=V}function _t(V){V!==F&&(G&&s.lineWidth(V),F=V)}function ut(V,gt,Mt){V?(lt(s.POLYGON_OFFSET_FILL),(z!==gt||B!==Mt)&&(s.polygonOffset(gt,Mt),z=gt,B=Mt)):At(s.POLYGON_OFFSET_FILL)}function pt(V){V?lt(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function Yt(V){V===void 0&&(V=s.TEXTURE0+H-1),rt!==V&&(s.activeTexture(V),rt=V)}function Qt(V,gt,Mt){Mt===void 0&&(rt===null?Mt=s.TEXTURE0+H-1:Mt=rt);let L=ot[Mt];L===void 0&&(L={type:void 0,texture:void 0},ot[Mt]=L),(L.type!==V||L.texture!==gt)&&(rt!==Mt&&(s.activeTexture(Mt),rt=Mt),s.bindTexture(V,gt||it[V]),L.type=V,L.texture=gt)}function I(){const V=ot[rt];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{s.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{s.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{s.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{s.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{s.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{s.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{s.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{s.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(V){zt.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),zt.copy(V))}function Wt(V){oe.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),oe.copy(V))}function Ft(V,gt){let Mt=c.get(gt);Mt===void 0&&(Mt=new WeakMap,c.set(gt,Mt));let L=Mt.get(V);L===void 0&&(L=s.getUniformBlockIndex(gt,V.name),Mt.set(V,L))}function wt(V,gt){const L=c.get(gt).get(V);l.get(gt)!==L&&(s.uniformBlockBinding(gt,L,V.__bindingPointIndex),l.set(gt,L))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},rt=null,ot={},u={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,w=null,x=null,v=null,M=null,S=null,T=new Bt(0,0,0),C=0,y=!1,b=null,R=null,F=null,z=null,B=null,zt.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:At,bindFramebuffer:Ut,drawBuffers:It,useProgram:Gt,setBlending:ct,setMaterial:st,setFlipSided:tt,setCullFace:nt,setLineWidth:_t,setPolygonOffset:ut,setScissorTest:pt,activeTexture:Yt,bindTexture:Qt,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:Y,texImage2D:Nt,texImage3D:mt,updateUBOMapping:Ft,uniformBlockBinding:wt,texStorage2D:yt,texStorage3D:Dt,texSubImage2D:Z,texSubImage3D:ft,compressedTexSubImage2D:$,compressedTexSubImage3D:bt,scissor:Et,viewport:Wt,reset:te}}function Ty(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return d?new OffscreenCanvas(I,E):Zr("canvas")}function _(I,E,Y){let Z=1;const ft=Qt(I);if((ft.width>Y||ft.height>Y)&&(Z=Y/Math.max(ft.width,ft.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const $=Math.floor(Z*ft.width),bt=Math.floor(Z*ft.height);u===void 0&&(u=p($,bt));const yt=E?p($,bt):u;return yt.width=$,yt.height=bt,yt.getContext("2d").drawImage(I,0,0,$,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+$+"x"+bt+")."),yt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(I,E,Y,Z,ft=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=E;if(E===s.RED&&(Y===s.FLOAT&&($=s.R32F),Y===s.HALF_FLOAT&&($=s.R16F),Y===s.UNSIGNED_BYTE&&($=s.R8)),E===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.R8UI),Y===s.UNSIGNED_SHORT&&($=s.R16UI),Y===s.UNSIGNED_INT&&($=s.R32UI),Y===s.BYTE&&($=s.R8I),Y===s.SHORT&&($=s.R16I),Y===s.INT&&($=s.R32I)),E===s.RG&&(Y===s.FLOAT&&($=s.RG32F),Y===s.HALF_FLOAT&&($=s.RG16F),Y===s.UNSIGNED_BYTE&&($=s.RG8)),E===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RG8UI),Y===s.UNSIGNED_SHORT&&($=s.RG16UI),Y===s.UNSIGNED_INT&&($=s.RG32UI),Y===s.BYTE&&($=s.RG8I),Y===s.SHORT&&($=s.RG16I),Y===s.INT&&($=s.RG32I)),E===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RGB8UI),Y===s.UNSIGNED_SHORT&&($=s.RGB16UI),Y===s.UNSIGNED_INT&&($=s.RGB32UI),Y===s.BYTE&&($=s.RGB8I),Y===s.SHORT&&($=s.RGB16I),Y===s.INT&&($=s.RGB32I)),E===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&($=s.RGBA16UI),Y===s.UNSIGNED_INT&&($=s.RGBA32UI),Y===s.BYTE&&($=s.RGBA8I),Y===s.SHORT&&($=s.RGBA16I),Y===s.INT&&($=s.RGBA32I)),E===s.RGB&&(Y===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),E===s.RGBA){const bt=ft?fa:ge.getTransfer(Z);Y===s.FLOAT&&($=s.RGBA32F),Y===s.HALF_FLOAT&&($=s.RGBA16F),Y===s.UNSIGNED_BYTE&&($=bt===we?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(I,E){let Y;return I?E===null||E===_s||E===Xr?Y=s.DEPTH24_STENCIL8:E===$n?Y=s.DEPTH32F_STENCIL8:E===Wr&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_s||E===Xr?Y=s.DEPTH_COMPONENT24:E===$n?Y=s.DEPTH_COMPONENT32F:E===Wr&&(Y=s.DEPTH_COMPONENT16),Y}function M(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==_n&&I.minFilter!==Ln?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){const E=I.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&h.delete(E)}function T(I){const E=I.target;E.removeEventListener("dispose",T),b(E)}function C(I){const E=n.get(I);if(E.__webglInit===void 0)return;const Y=I.source,Z=f.get(Y);if(Z){const ft=Z[E.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&y(I),Object.keys(Z).length===0&&f.delete(Y)}n.remove(I)}function y(I){const E=n.get(I);s.deleteTexture(E.__webglTexture);const Y=I.source,Z=f.get(Y);delete Z[E.__cacheKey],o.memory.textures--}function b(I){const E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let ft=0;ft<E.__webglFramebuffer[Z].length;ft++)s.deleteFramebuffer(E.__webglFramebuffer[Z][ft]);else s.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)s.deleteFramebuffer(E.__webglFramebuffer[Z]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Y=I.textures;for(let Z=0,ft=Y.length;Z<ft;Z++){const $=n.get(Y[Z]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(Y[Z])}n.remove(I)}let R=0;function F(){R=0}function z(){const I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function B(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function H(I,E){const Y=n.get(I);if(I.isVideoTexture&&pt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){const Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(Y,I,E);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+E)}function G(I,E){const Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){it(Y,I,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+E)}function K(I,E){const Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){it(Y,I,E);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+E)}function X(I,E){const Y=n.get(I);if(I.version>0&&Y.__version!==I.version){lt(Y,I,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+E)}const rt={[gs]:s.REPEAT,[qi]:s.CLAMP_TO_EDGE,[ua]:s.MIRRORED_REPEAT},ot={[_n]:s.NEAREST,[Hf]:s.NEAREST_MIPMAP_NEAREST,[Lr]:s.NEAREST_MIPMAP_LINEAR,[Ln]:s.LINEAR,[Qo]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},dt={[Bp]:s.NEVER,[Wp]:s.ALWAYS,[zp]:s.LESS,[Jf]:s.LEQUAL,[kp]:s.EQUAL,[Gp]:s.GEQUAL,[Hp]:s.GREATER,[Vp]:s.NOTEQUAL};function Pt(I,E){if(E.type===$n&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ln||E.magFilter===Qo||E.magFilter===Lr||E.magFilter===oi||E.minFilter===Ln||E.minFilter===Qo||E.minFilter===Lr||E.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,rt[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,rt[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,rt[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ot[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ot[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===_n||E.minFilter!==Lr&&E.minFilter!==oi||E.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function zt(I,E){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));const Z=E.source;let ft=f.get(Z);ft===void 0&&(ft={},f.set(Z,ft));const $=B(E);if($!==I.__cacheKey){ft[$]===void 0&&(ft[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ft[$].usedTimes++;const bt=ft[I.__cacheKey];bt!==void 0&&(ft[I.__cacheKey].usedTimes--,bt.usedTimes===0&&y(E)),I.__cacheKey=$,I.__webglTexture=ft[$].texture}return Y}function oe(I,E,Y){return Math.floor(Math.floor(I/Y)/E)}function ce(I,E,Y,Z){const $=I.updateRanges;if($.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,Y,Z,E.data);else{$.sort((mt,Et)=>mt.start-Et.start);let bt=0;for(let mt=1;mt<$.length;mt++){const Et=$[bt],Wt=$[mt],Ft=Et.start+Et.count,wt=oe(Wt.start,E.width,4),te=oe(Et.start,E.width,4);Wt.start<=Ft+1&&wt===te&&oe(Wt.start+Wt.count-1,E.width,4)===wt?Et.count=Math.max(Et.count,Wt.start+Wt.count-Et.start):(++bt,$[bt]=Wt)}$.length=bt+1;const yt=s.getParameter(s.UNPACK_ROW_LENGTH),Dt=s.getParameter(s.UNPACK_SKIP_PIXELS),Nt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let mt=0,Et=$.length;mt<Et;mt++){const Wt=$[mt],Ft=Math.floor(Wt.start/4),wt=Math.ceil(Wt.count/4),te=Ft%E.width,V=Math.floor(Ft/E.width),gt=wt,Mt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,te),s.pixelStorei(s.UNPACK_SKIP_ROWS,V),e.texSubImage2D(s.TEXTURE_2D,0,te,V,gt,Mt,Y,Z,E.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,yt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Dt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Nt)}}function it(I,E,Y){let Z=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=s.TEXTURE_3D);const ft=zt(I,E),$=E.source;e.bindTexture(Z,I.__webglTexture,s.TEXTURE0+Y);const bt=n.get($);if($.version!==bt.__version||ft===!0){e.activeTexture(s.TEXTURE0+Y);const yt=ge.getPrimaries(ge.workingColorSpace),Dt=E.colorSpace===Xi?null:ge.getPrimaries(E.colorSpace),Nt=E.colorSpace===Xi||yt===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let mt=_(E.image,!1,i.maxTextureSize);mt=Yt(E,mt);const Et=r.convert(E.format,E.colorSpace),Wt=r.convert(E.type);let Ft=x(E.internalFormat,Et,Wt,E.colorSpace,E.isVideoTexture);Pt(Z,E);let wt;const te=E.mipmaps,V=E.isVideoTexture!==!0,gt=bt.__version===void 0||ft===!0,Mt=$.dataReady,L=M(E,mt);if(E.isDepthTexture)Ft=v(E.format===jr,E.type),gt&&(V?e.texStorage2D(s.TEXTURE_2D,1,Ft,mt.width,mt.height):e.texImage2D(s.TEXTURE_2D,0,Ft,mt.width,mt.height,0,Et,Wt,null));else if(E.isDataTexture)if(te.length>0){V&&gt&&e.texStorage2D(s.TEXTURE_2D,L,Ft,te[0].width,te[0].height);for(let O=0,U=te.length;O<U;O++)wt=te[O],V?Mt&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,wt.width,wt.height,Et,Wt,wt.data):e.texImage2D(s.TEXTURE_2D,O,Ft,wt.width,wt.height,0,Et,Wt,wt.data);E.generateMipmaps=!1}else V?(gt&&e.texStorage2D(s.TEXTURE_2D,L,Ft,mt.width,mt.height),Mt&&ce(E,mt,Et,Wt)):e.texImage2D(s.TEXTURE_2D,0,Ft,mt.width,mt.height,0,Et,Wt,mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){V&&gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,L,Ft,te[0].width,te[0].height,mt.depth);for(let O=0,U=te.length;O<U;O++)if(wt=te[O],E.format!==Vn)if(Et!==null)if(V){if(Mt)if(E.layerUpdates.size>0){const k=Pu(wt.width,wt.height,E.format,E.type);for(const W of E.layerUpdates){const et=wt.data.subarray(W*k/wt.data.BYTES_PER_ELEMENT,(W+1)*k/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,W,wt.width,wt.height,1,Et,et)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,wt.width,wt.height,mt.depth,Et,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,O,Ft,wt.width,wt.height,mt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,wt.width,wt.height,mt.depth,Et,Wt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,O,Ft,wt.width,wt.height,mt.depth,0,Et,Wt,wt.data)}else{V&&gt&&e.texStorage2D(s.TEXTURE_2D,L,Ft,te[0].width,te[0].height);for(let O=0,U=te.length;O<U;O++)wt=te[O],E.format!==Vn?Et!==null?V?Mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,O,0,0,wt.width,wt.height,Et,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,O,Ft,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Mt&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,wt.width,wt.height,Et,Wt,wt.data):e.texImage2D(s.TEXTURE_2D,O,Ft,wt.width,wt.height,0,Et,Wt,wt.data)}else if(E.isDataArrayTexture)if(V){if(gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,L,Ft,mt.width,mt.height,mt.depth),Mt)if(E.layerUpdates.size>0){const O=Pu(mt.width,mt.height,E.format,E.type);for(const U of E.layerUpdates){const k=mt.data.subarray(U*O/mt.data.BYTES_PER_ELEMENT,(U+1)*O/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,U,mt.width,mt.height,1,Et,Wt,k)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Et,Wt,mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ft,mt.width,mt.height,mt.depth,0,Et,Wt,mt.data);else if(E.isData3DTexture)V?(gt&&e.texStorage3D(s.TEXTURE_3D,L,Ft,mt.width,mt.height,mt.depth),Mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Et,Wt,mt.data)):e.texImage3D(s.TEXTURE_3D,0,Ft,mt.width,mt.height,mt.depth,0,Et,Wt,mt.data);else if(E.isFramebufferTexture){if(gt)if(V)e.texStorage2D(s.TEXTURE_2D,L,Ft,mt.width,mt.height);else{let O=mt.width,U=mt.height;for(let k=0;k<L;k++)e.texImage2D(s.TEXTURE_2D,k,Ft,O,U,0,Et,Wt,null),O>>=1,U>>=1}}else if(te.length>0){if(V&&gt){const O=Qt(te[0]);e.texStorage2D(s.TEXTURE_2D,L,Ft,O.width,O.height)}for(let O=0,U=te.length;O<U;O++)wt=te[O],V?Mt&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,Et,Wt,wt):e.texImage2D(s.TEXTURE_2D,O,Ft,Et,Wt,wt);E.generateMipmaps=!1}else if(V){if(gt){const O=Qt(mt);e.texStorage2D(s.TEXTURE_2D,L,Ft,O.width,O.height)}Mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Wt,mt)}else e.texImage2D(s.TEXTURE_2D,0,Ft,Et,Wt,mt);g(E)&&m(Z),bt.__version=$.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function lt(I,E,Y){if(E.image.length!==6)return;const Z=zt(I,E),ft=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+Y);const $=n.get(ft);if(ft.version!==$.__version||Z===!0){e.activeTexture(s.TEXTURE0+Y);const bt=ge.getPrimaries(ge.workingColorSpace),yt=E.colorSpace===Xi?null:ge.getPrimaries(E.colorSpace),Dt=E.colorSpace===Xi||bt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const Nt=E.isCompressedTexture||E.image[0].isCompressedTexture,mt=E.image[0]&&E.image[0].isDataTexture,Et=[];for(let U=0;U<6;U++)!Nt&&!mt?Et[U]=_(E.image[U],!0,i.maxCubemapSize):Et[U]=mt?E.image[U].image:E.image[U],Et[U]=Yt(E,Et[U]);const Wt=Et[0],Ft=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),te=x(E.internalFormat,Ft,wt,E.colorSpace),V=E.isVideoTexture!==!0,gt=$.__version===void 0||Z===!0,Mt=ft.dataReady;let L=M(E,Wt);Pt(s.TEXTURE_CUBE_MAP,E);let O;if(Nt){V&&gt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,L,te,Wt.width,Wt.height);for(let U=0;U<6;U++){O=Et[U].mipmaps;for(let k=0;k<O.length;k++){const W=O[k];E.format!==Vn?Ft!==null?V?Mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k,0,0,W.width,W.height,Ft,W.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k,te,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k,0,0,W.width,W.height,Ft,wt,W.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k,te,W.width,W.height,0,Ft,wt,W.data)}}}else{if(O=E.mipmaps,V&&gt){O.length>0&&L++;const U=Qt(Et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,L,te,U.width,U.height)}for(let U=0;U<6;U++)if(mt){V?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Et[U].width,Et[U].height,Ft,wt,Et[U].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,te,Et[U].width,Et[U].height,0,Ft,wt,Et[U].data);for(let k=0;k<O.length;k++){const et=O[k].image[U].image;V?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k+1,0,0,et.width,et.height,Ft,wt,et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k+1,te,et.width,et.height,0,Ft,wt,et.data)}}else{V?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Ft,wt,Et[U]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,te,Ft,wt,Et[U]);for(let k=0;k<O.length;k++){const W=O[k];V?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k+1,0,0,Ft,wt,W.image[U]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k+1,te,Ft,wt,W.image[U])}}}g(E)&&m(s.TEXTURE_CUBE_MAP),$.__version=ft.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function At(I,E,Y,Z,ft,$){const bt=r.convert(Y.format,Y.colorSpace),yt=r.convert(Y.type),Dt=x(Y.internalFormat,bt,yt,Y.colorSpace),Nt=n.get(E),mt=n.get(Y);if(mt.__renderTarget=E,!Nt.__hasExternalTextures){const Et=Math.max(1,E.width>>$),Wt=Math.max(1,E.height>>$);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,$,Dt,Et,Wt,E.depth,0,bt,yt,null):e.texImage2D(ft,$,Dt,Et,Wt,0,bt,yt,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),ut(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,ft,mt.__webglTexture,0,_t(E)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,ft,mt.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(I,E,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){const Z=E.depthTexture,ft=Z&&Z.isDepthTexture?Z.type:null,$=v(E.stencilBuffer,ft),bt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=_t(E);ut(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,$,E.width,E.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,$,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,$,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,I)}else{const Z=E.textures;for(let ft=0;ft<Z.length;ft++){const $=Z[ft],bt=r.convert($.format,$.colorSpace),yt=r.convert($.type),Dt=x($.internalFormat,bt,yt,$.colorSpace),Nt=_t(E);Y&&ut(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,Dt,E.width,E.height):ut(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt,Dt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Dt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);const ft=Z.__webglTexture,$=_t(E);if(E.depthTexture.format===qr)ut(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0);else if(E.depthTexture.format===jr)ut(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Gt(I){const E=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const Z=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const ft=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",ft)};Z.addEventListener("dispose",ft),E.__depthDisposeCallback=ft}E.__boundDepthTexture=Z}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const Z=I.texture.mipmaps;Z&&Z.length>0?It(E.__webglFramebuffer[0],I):It(E.__webglFramebuffer,I)}else if(Y){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=s.createRenderbuffer(),Ut(E.__webglDepthbuffer[Z],I,!1);else{const ft=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,$)}}else{const Z=I.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ut(E.__webglDepthbuffer,I,!1);else{const ft=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,$)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(I,E,Y){const Z=n.get(I);E!==void 0&&At(Z.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Gt(I)}function N(I){const E=I.texture,Y=n.get(I),Z=n.get(E);I.addEventListener("dispose",T);const ft=I.textures,$=I.isWebGLCubeRenderTarget===!0,bt=ft.length>1;if(bt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=E.version,o.memory.textures++),$){Y.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[yt]=[];for(let Dt=0;Dt<E.mipmaps.length;Dt++)Y.__webglFramebuffer[yt][Dt]=s.createFramebuffer()}else Y.__webglFramebuffer[yt]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let yt=0;yt<E.mipmaps.length;yt++)Y.__webglFramebuffer[yt]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(bt)for(let yt=0,Dt=ft.length;yt<Dt;yt++){const Nt=n.get(ft[yt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&ut(I)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let yt=0;yt<ft.length;yt++){const Dt=ft[yt];Y.__webglColorRenderbuffer[yt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[yt]);const Nt=r.convert(Dt.format,Dt.colorSpace),mt=r.convert(Dt.type),Et=x(Dt.internalFormat,Nt,mt,Dt.colorSpace,I.isXRRenderTarget===!0),Wt=_t(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,Et,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Y.__webglColorRenderbuffer[yt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Ut(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,E);for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)At(Y.__webglFramebuffer[yt][Dt],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Dt);else At(Y.__webglFramebuffer[yt],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(E)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let yt=0,Dt=ft.length;yt<Dt;yt++){const Nt=ft[yt],mt=n.get(Nt);let Et=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Et=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Et,mt.__webglTexture),Pt(Et,Nt),At(Y.__webglFramebuffer,I,Nt,s.COLOR_ATTACHMENT0+yt,Et,0),g(Nt)&&m(Et)}e.unbindTexture()}else{let yt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(yt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,Z.__webglTexture),Pt(yt,E),E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)At(Y.__webglFramebuffer[Dt],I,E,s.COLOR_ATTACHMENT0,yt,Dt);else At(Y.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,yt,0);g(E)&&m(yt),e.unbindTexture()}I.depthBuffer&&Gt(I)}function ct(I){const E=I.textures;for(let Y=0,Z=E.length;Y<Z;Y++){const ft=E[Y];if(g(ft)){const $=w(I),bt=n.get(ft).__webglTexture;e.bindTexture($,bt),m($),e.unbindTexture()}}}const st=[],tt=[];function nt(I){if(I.samples>0){if(ut(I)===!1){const E=I.textures,Y=I.width,Z=I.height;let ft=s.COLOR_BUFFER_BIT;const $=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(I),yt=E.length>1;if(yt)for(let Nt=0;Nt<E.length;Nt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const Dt=I.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Nt=0;Nt<E.length;Nt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),yt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Nt]);const mt=n.get(E[Nt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,mt,0)}s.blitFramebuffer(0,0,Y,Z,0,0,Y,Z,ft,s.NEAREST),l===!0&&(st.length=0,tt.length=0,st.push(s.COLOR_ATTACHMENT0+Nt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(st.push($),tt.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,tt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),yt)for(let Nt=0;Nt<E.length;Nt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Nt]);const mt=n.get(E[Nt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function _t(I){return Math.min(i.maxSamples,I.samples)}function ut(I){const E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pt(I){const E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Yt(I,E){const Y=I.colorSpace,Z=I.format,ft=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==vn&&Y!==Xi&&(ge.getTransfer(Y)===we?(Z!==Vn||ft!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Qt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=X,this.rebindTextures=ve,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ut}function Ey(s,t){function e(n,i=Xi){let r;const o=ge.getTransfer(i);if(n===ui)return s.UNSIGNED_BYTE;if(n===th)return s.UNSIGNED_SHORT_4_4_4_4;if(n===eh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vf)return s.BYTE;if(n===Gf)return s.SHORT;if(n===Wr)return s.UNSIGNED_SHORT;if(n===Ql)return s.INT;if(n===_s)return s.UNSIGNED_INT;if(n===$n)return s.FLOAT;if(n===li)return s.HALF_FLOAT;if(n===qf)return s.ALPHA;if(n===jf)return s.RGB;if(n===Vn)return s.RGBA;if(n===qr)return s.DEPTH_COMPONENT;if(n===jr)return s.DEPTH_STENCIL;if(n===nh)return s.RED;if(n===ih)return s.RED_INTEGER;if(n===Yf)return s.RG;if(n===sh)return s.RG_INTEGER;if(n===rh)return s.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===ll||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===ll)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===vl||n===xl||n===yl||n===Ml||n===Sl||n===bl||n===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===El||n===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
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

}`;class Cy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new pd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $e({vertexShader:Ay,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Py extends ur{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new Cy,m={},w=e.getContextAttributes();let x=null,v=null;const M=[],S=[],T=new ht;let C=null;const y=new un;y.viewport=new Me;const b=new un;b.viewport=new Me;const R=[y,b],F=new H0;let z=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let lt=M[it];return lt===void 0&&(lt=new rc,M[it]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(it){let lt=M[it];return lt===void 0&&(lt=new rc,M[it]=lt),lt.getGripSpace()},this.getHand=function(it){let lt=M[it];return lt===void 0&&(lt=new rc,M[it]=lt),lt.getHandSpace()};function H(it){const lt=S.indexOf(it.inputSource);if(lt===-1)return;const At=M[lt];At!==void 0&&(At.update(it.inputSource,it.frame,c||o),At.dispatchEvent({type:it.type,data:it.inputSource}))}function G(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",K);for(let it=0;it<M.length;it++){const lt=S[it];lt!==null&&(S[it]=null,M[it].disconnect(lt))}z=null,B=null,g.reset();for(const it in m)delete m[it];t.setRenderTarget(x),d=null,f=null,u=null,i=null,v=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(it){if(i=it,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",G),i.addEventListener("inputsourceschange",K),w.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ut=null,It=null;w.depth&&(It=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=w.stencil?jr:qr,Ut=w.stencil?Xr:_s);const Gt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Gt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Xn(f.textureWidth,f.textureHeight,{format:Vn,type:ui,depthTexture:new dd(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const At={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,At),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(it){for(let lt=0;lt<it.removed.length;lt++){const At=it.removed[lt],Ut=S.indexOf(At);Ut>=0&&(S[Ut]=null,M[Ut].disconnect(At))}for(let lt=0;lt<it.added.length;lt++){const At=it.added[lt];let Ut=S.indexOf(At);if(Ut===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=S.length){S.push(At),Ut=Gt;break}else if(S[Gt]===null){S[Gt]=At,Ut=Gt;break}if(Ut===-1)break}const It=M[Ut];It&&It.connect(At)}}const X=new P,rt=new P;function ot(it,lt,At){X.setFromMatrixPosition(lt.matrixWorld),rt.setFromMatrixPosition(At.matrixWorld);const Ut=X.distanceTo(rt),It=lt.projectionMatrix.elements,Gt=At.projectionMatrix.elements,ve=It[14]/(It[10]-1),N=It[14]/(It[10]+1),ct=(It[9]+1)/It[5],st=(It[9]-1)/It[5],tt=(It[8]-1)/It[0],nt=(Gt[8]+1)/Gt[0],_t=ve*tt,ut=ve*nt,pt=Ut/(-tt+nt),Yt=pt*-tt;if(lt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Yt),it.translateZ(pt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),It[10]===-1)it.projectionMatrix.copy(lt.projectionMatrix),it.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Qt=ve+pt,I=N+pt,E=_t-Yt,Y=ut+(Ut-Yt),Z=ct*N/I*Qt,ft=st*N/I*Qt;it.projectionMatrix.makePerspective(E,Y,Z,ft,Qt,I),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function dt(it,lt){lt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(lt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(i===null)return;let lt=it.near,At=it.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),F.near=b.near=y.near=lt,F.far=b.far=y.far=At,(z!==F.near||B!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,B=F.far),F.layers.mask=it.layers.mask|6,y.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;const Ut=it.parent,It=F.cameras;dt(F,Ut);for(let Gt=0;Gt<It.length;Gt++)dt(It[Gt],Ut);It.length===2?ot(F,y,b):F.projectionMatrix.copy(y.projectionMatrix),Pt(it,F,Ut)};function Pt(it,lt,At){At===null?it.matrix.copy(lt.matrixWorld):(it.matrix.copy(At.matrixWorld),it.matrix.invert(),it.matrix.multiply(lt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(lt.projectionMatrix),it.projectionMatrixInverse.copy(lt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=nr*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(it){return m[it]};let zt=null;function oe(it,lt){if(h=lt.getViewerPose(c||o),p=lt,h!==null){const At=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ut=!1;At.length!==F.cameras.length&&(F.cameras.length=0,Ut=!0);for(let N=0;N<At.length;N++){const ct=At[N];let st=null;if(d!==null)st=d.getViewport(ct);else{const nt=u.getViewSubImage(f,ct);st=nt.viewport,N===0&&(t.setRenderTargetTextures(v,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(v))}let tt=R[N];tt===void 0&&(tt=new un,tt.layers.enable(N),tt.viewport=new Me,R[N]=tt),tt.matrix.fromArray(ct.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ct.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(st.x,st.y,st.width,st.height),N===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ut===!0&&F.cameras.push(tt)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const N=u.getDepthInformation(At[0]);N&&N.isValid&&N.texture&&g.init(N,i.renderState)}if(It&&It.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let N=0;N<At.length;N++){const ct=At[N].camera;if(ct){let st=m[ct];st||(st=new pd,m[ct]=st);const tt=u.getCameraImage(ct);st.sourceTexture=tt}}}}for(let At=0;At<M.length;At++){const Ut=S[At],It=M[At];Ut!==null&&It!==void 0&&It.update(Ut,lt,c||o)}zt&&zt(it,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}const ce=new Rd;ce.setAnimationLoop(oe),this.setAnimationLoop=function(it){zt=it},this.dispose=function(){}}}const es=new Nn,Iy=new Vt;function Ly(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,rd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,w,x,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,w,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const w=t.get(m),x=w.envMap,v=w.envMapRotation;x&&(g.envMap.value=x,es.copy(v),es.x*=-1,es.y*=-1,es.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),g.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(es)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,w,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,w){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const w=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Dy(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const v=x.program;n.uniformBlockBinding(w,v)}function c(w,x){let v=i[w.id];v===void 0&&(p(w),v=h(w),i[w.id]=v,w.addEventListener("dispose",g));const M=x.program;n.updateUBOMapping(w,M);const S=t.render.frame;r[w.id]!==S&&(f(w),r[w.id]=S)}function h(w){const x=u();w.__bindingPointIndex=x;const v=s.createBuffer(),M=w.__size,S=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const x=i[w.id],v=w.uniforms,M=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let S=0,T=v.length;S<T;S++){const C=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,b=C.length;y<b;y++){const R=C[y];if(d(R,S,y,M)===!0){const F=R.__offset,z=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let H=0;H<z.length;H++){const G=z[H],K=_(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,F+B,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(w,x,v,M){const S=w.value,T=x+"_"+v;if(M[T]===void 0)return typeof S=="number"||typeof S=="boolean"?M[T]=S:M[T]=S.clone(),!0;{const C=M[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return M[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function p(w){const x=w.uniforms;let v=0;const M=16;for(let T=0,C=x.length;T<C;T++){const y=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,R=y.length;b<R;b++){const F=y[b],z=Array.isArray(F.value)?F.value:[F.value];for(let B=0,H=z.length;B<H;B++){const G=z[B],K=_(G),X=v%M,rt=X%K.boundary,ot=X+rt;v+=rt,ot!==0&&M-ot<K.storage&&(v+=M-ot),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=K.storage}}}const S=v%M;return S>0&&(v+=M-S),w.__size=v,w.__cache={},this}function _(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function g(w){const x=w.target;x.removeEventListener("dispose",g);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function m(){for(const w in i)s.deleteBuffer(i[w]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class Ny{constructor(t={}){const{canvas:e=am(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=Ie;let S=0,T=0,C=null,y=-1,b=null;const R=new Me,F=new Me;let z=null;const B=new Bt(0);let H=0,G=e.width,K=e.height,X=1,rt=null,ot=null;const dt=new Me(0,0,G,K),Pt=new Me(0,0,G,K);let zt=!1;const oe=new dh;let ce=!1,it=!1;const lt=new Vt,At=new P,Ut=new Me,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function ve(){return C===null?X:1}let N=n;function ct(A,q){return e.getContext(A,q)}try{const A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jl}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",L,!1),e.addEventListener("webglcontextcreationerror",O,!1),N===null){const q="webgl2";if(N=ct(q,A),N===null)throw ct(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let st,tt,nt,_t,ut,pt,Yt,Qt,I,E,Y,Z,ft,$,bt,yt,Dt,Nt,mt,Et,Wt,Ft,wt,te;function V(){st=new Wv(N),st.init(),Ft=new Ey(N,st),tt=new Ov(N,st,t,Ft),nt=new wy(N,st),tt.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),_t=new jv(N),ut=new uy,pt=new Ty(N,st,nt,ut,tt,Ft,_t),Yt=new zv(v),Qt=new Gv(v),I=new Q0(N),wt=new Uv(N,I),E=new Xv(N,I,_t,wt),Y=new Kv(N,E,I,_t),mt=new Yv(N,tt,pt),yt=new Bv(ut),Z=new hy(v,Yt,Qt,st,tt,wt,yt),ft=new Ly(v,ut),$=new dy,bt=new xy(st),Nt=new Nv(v,Yt,Qt,nt,Y,d,l),Dt=new Sy(v,Y,tt),te=new Dy(N,_t,tt,nt),Et=new Fv(N,st,_t),Wt=new qv(N,st,_t),_t.programs=Z.programs,v.capabilities=tt,v.extensions=st,v.properties=ut,v.renderLists=$,v.shadowMap=Dt,v.state=nt,v.info=_t}V();const gt=new Py(v,N);this.xr=gt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=st.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=st.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(A){A!==void 0&&(X=A,this.setSize(G,K,!1))},this.getSize=function(A){return A.set(G,K)},this.setSize=function(A,q,J=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,K=q,e.width=Math.floor(A*X),e.height=Math.floor(q*X),J===!0&&(e.style.width=A+"px",e.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(G*X,K*X).floor()},this.setDrawingBufferSize=function(A,q,J){G=A,K=q,X=J,e.width=Math.floor(A*J),e.height=Math.floor(q*J),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(dt)},this.setViewport=function(A,q,J,Q){A.isVector4?dt.set(A.x,A.y,A.z,A.w):dt.set(A,q,J,Q),nt.viewport(R.copy(dt).multiplyScalar(X).round())},this.getScissor=function(A){return A.copy(Pt)},this.setScissor=function(A,q,J,Q){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,q,J,Q),nt.scissor(F.copy(Pt).multiplyScalar(X).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(A){nt.setScissorTest(zt=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){ot=A},this.getClearColor=function(A){return A.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,J=!0){let Q=0;if(A){let j=!1;if(C!==null){const vt=C.texture.format;j=vt===rh||vt===sh||vt===ih}if(j){const vt=C.texture.type,Rt=vt===ui||vt===_s||vt===Wr||vt===Xr||vt===th||vt===eh,Ot=Nt.getClearColor(),Lt=Nt.getClearAlpha(),Kt=Ot.r,ee=Ot.g,Ht=Ot.b;Rt?(p[0]=Kt,p[1]=ee,p[2]=Ht,p[3]=Lt,N.clearBufferuiv(N.COLOR,0,p)):(_[0]=Kt,_[1]=ee,_[2]=Ht,_[3]=Lt,N.clearBufferiv(N.COLOR,0,_))}else Q|=N.COLOR_BUFFER_BIT}q&&(Q|=N.DEPTH_BUFFER_BIT),J&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",L,!1),e.removeEventListener("webglcontextcreationerror",O,!1),Nt.dispose(),$.dispose(),bt.dispose(),ut.dispose(),Yt.dispose(),Qt.dispose(),Y.dispose(),wt.dispose(),te.dispose(),Z.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",ye),gt.removeEventListener("sessionend",ue),fe.stop()};function Mt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const A=_t.autoReset,q=Dt.enabled,J=Dt.autoUpdate,Q=Dt.needsUpdate,j=Dt.type;V(),_t.autoReset=A,Dt.enabled=q,Dt.autoUpdate=J,Dt.needsUpdate=Q,Dt.type=j}function O(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function U(A){const q=A.target;q.removeEventListener("dispose",U),k(q)}function k(A){W(A),ut.remove(A)}function W(A){const q=ut.get(A).programs;q!==void 0&&(q.forEach(function(J){Z.releaseProgram(J)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,J,Q,j,vt){q===null&&(q=It);const Rt=j.isMesh&&j.matrixWorld.determinant()<0,Ot=Un(A,q,J,Q,j);nt.setMaterial(Q,Rt);let Lt=J.index,Kt=1;if(Q.wireframe===!0){if(Lt=E.getWireframeAttribute(J),Lt===void 0)return;Kt=2}const ee=J.drawRange,Ht=J.attributes.position;let me=ee.start*Kt,Ce=(ee.start+ee.count)*Kt;vt!==null&&(me=Math.max(me,vt.start*Kt),Ce=Math.min(Ce,(vt.start+vt.count)*Kt)),Lt!==null?(me=Math.max(me,0),Ce=Math.min(Ce,Lt.count)):Ht!=null&&(me=Math.max(me,0),Ce=Math.min(Ce,Ht.count));const Be=Ce-me;if(Be<0||Be===1/0)return;wt.setup(j,Q,Ot,J,Lt);let Ne,Pe=Et;if(Lt!==null&&(Ne=I.get(Lt),Pe=Wt,Pe.setIndex(Ne)),j.isMesh)Q.wireframe===!0?(nt.setLineWidth(Q.wireframeLinewidth*ve()),Pe.setMode(N.LINES)):Pe.setMode(N.TRIANGLES);else if(j.isLine){let qt=Q.linewidth;qt===void 0&&(qt=1),nt.setLineWidth(qt*ve()),j.isLineSegments?Pe.setMode(N.LINES):j.isLineLoop?Pe.setMode(N.LINE_LOOP):Pe.setMode(N.LINE_STRIP)}else j.isPoints?Pe.setMode(N.POINTS):j.isSprite&&Pe.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Pe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const qt=j._multiDrawStarts,Ue=j._multiDrawCounts,xe=j._multiDrawCount,En=Lt?I.get(Lt).bytesPerElement:1,ys=ut.get(Q).currentProgram.getUniforms();for(let An=0;An<xe;An++)ys.setValue(N,"_gl_DrawID",An),Pe.render(qt[An]/En,Ue[An])}else if(j.isInstancedMesh)Pe.renderInstances(me,Be,j.count);else if(J.isInstancedBufferGeometry){const qt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ue=Math.min(J.instanceCount,qt);Pe.renderInstances(me,Be,Ue)}else Pe.render(me,Be)};function et(A,q,J){A.transparent===!0&&A.side===Ge&&A.forceSinglePass===!1?(A.side=an,A.needsUpdate=!0,Tn(A,q,J),A.side=hi,A.needsUpdate=!0,Tn(A,q,J),A.side=Ge):Tn(A,q,J)}this.compile=function(A,q,J=null){J===null&&(J=A),m=bt.get(J),m.init(q),x.push(m),J.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),A!==J&&A.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();const Q=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const vt=j.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){const Ot=vt[Rt];et(Ot,J,j),Q.add(Ot)}else et(vt,J,j),Q.add(vt)}),m=x.pop(),Q},this.compileAsync=function(A,q,J=null){const Q=this.compile(A,q,J);return new Promise(j=>{function vt(){if(Q.forEach(function(Rt){ut.get(Rt).currentProgram.isReady()&&Q.delete(Rt)}),Q.size===0){j(A);return}setTimeout(vt,10)}st.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let xt=null;function kt(A){xt&&xt(A)}function ye(){fe.stop()}function ue(){fe.start()}const fe=new Rd;fe.setAnimationLoop(kt),typeof self<"u"&&fe.setContext(self),this.setAnimationLoop=function(A){xt=A,gt.setAnimationLoop(A),A===null?fe.stop():fe.start()},gt.addEventListener("sessionstart",ye),gt.addEventListener("sessionend",ue),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(q),q=gt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,q,C),m=bt.get(A,x.length),m.init(q),x.push(m),lt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),oe.setFromProjectionMatrix(lt,ai,q.reversedDepth),it=this.localClippingEnabled,ce=yt.init(this.clippingPlanes,it),g=$.get(A,w.length),g.init(),w.push(g),gt.enabled===!0&&gt.isPresenting===!0){const vt=v.xr.getDepthSensingMesh();vt!==null&&be(vt,q,-1/0,v.sortObjects)}be(A,q,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(rt,ot),Gt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Gt&&Nt.addToRenderList(g,A),this.info.render.frame++,ce===!0&&yt.beginShadows();const J=m.state.shadowsArray;Dt.render(J,A,q),ce===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=g.opaque,j=g.transmissive;if(m.setupLights(),q.isArrayCamera){const vt=q.cameras;if(j.length>0)for(let Rt=0,Ot=vt.length;Rt<Ot;Rt++){const Lt=vt[Rt];fn(Q,j,A,Lt)}Gt&&Nt.render(A);for(let Rt=0,Ot=vt.length;Rt<Ot;Rt++){const Lt=vt[Rt];De(g,A,Lt,Lt.viewport)}}else j.length>0&&fn(Q,j,A,q),Gt&&Nt.render(A),De(g,A,q);C!==null&&T===0&&(pt.updateMultisampleRenderTarget(C),pt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,q),wt.resetDefaultState(),y=-1,b=null,x.pop(),x.length>0?(m=x[x.length-1],ce===!0&&yt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function be(A,q,J,Q){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||oe.intersectsSprite(A)){Q&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(lt);const Rt=Y.update(A),Ot=A.material;Ot.visible&&g.push(A,Rt,Ot,J,Ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||oe.intersectsObject(A))){const Rt=Y.update(A),Ot=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Ut.copy(Rt.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(lt)),Array.isArray(Ot)){const Lt=Rt.groups;for(let Kt=0,ee=Lt.length;Kt<ee;Kt++){const Ht=Lt[Kt],me=Ot[Ht.materialIndex];me&&me.visible&&g.push(A,Rt,me,J,Ut.z,Ht)}}else Ot.visible&&g.push(A,Rt,Ot,J,Ut.z,null)}}const vt=A.children;for(let Rt=0,Ot=vt.length;Rt<Ot;Rt++)be(vt[Rt],q,J,Q)}function De(A,q,J,Q){const j=A.opaque,vt=A.transmissive,Rt=A.transparent;m.setupLightsView(J),ce===!0&&yt.setGlobalState(v.clippingPlanes,J),Q&&nt.viewport(R.copy(Q)),j.length>0&&dn(j,q,J),vt.length>0&&dn(vt,q,J),Rt.length>0&&dn(Rt,q,J),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function fn(A,q,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new Xn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?li:ui,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const vt=m.state.transmissionRenderTarget[Q.id],Rt=Q.viewport||R;vt.setSize(Rt.z*v.transmissionResolutionScale,Rt.w*v.transmissionResolutionScale);const Ot=v.getRenderTarget(),Lt=v.getActiveCubeFace(),Kt=v.getActiveMipmapLevel();v.setRenderTarget(vt),v.getClearColor(B),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),Gt&&Nt.render(J);const ee=v.toneMapping;v.toneMapping=ji;const Ht=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),ce===!0&&yt.setGlobalState(v.clippingPlanes,Q),dn(A,J,Q),pt.updateMultisampleRenderTarget(vt),pt.updateRenderTargetMipmap(vt),st.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Ce=0,Be=q.length;Ce<Be;Ce++){const Ne=q[Ce],Pe=Ne.object,qt=Ne.geometry,Ue=Ne.material,xe=Ne.group;if(Ue.side===Ge&&Pe.layers.test(Q.layers)){const En=Ue.side;Ue.side=an,Ue.needsUpdate=!0,en(Pe,J,Q,qt,Ue,xe),Ue.side=En,Ue.needsUpdate=!0,me=!0}}me===!0&&(pt.updateMultisampleRenderTarget(vt),pt.updateRenderTargetMipmap(vt))}v.setRenderTarget(Ot,Lt,Kt),v.setClearColor(B,H),Ht!==void 0&&(Q.viewport=Ht),v.toneMapping=ee}function dn(A,q,J){const Q=q.isScene===!0?q.overrideMaterial:null;for(let j=0,vt=A.length;j<vt;j++){const Rt=A[j],Ot=Rt.object,Lt=Rt.geometry,Kt=Rt.group;let ee=Rt.material;ee.allowOverride===!0&&Q!==null&&(ee=Q),Ot.layers.test(J.layers)&&en(Ot,q,J,Lt,ee,Kt)}}function en(A,q,J,Q,j,vt){A.onBeforeRender(v,q,J,Q,j,vt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(v,q,J,Q,A,vt),j.transparent===!0&&j.side===Ge&&j.forceSinglePass===!1?(j.side=an,j.needsUpdate=!0,v.renderBufferDirect(J,q,Q,j,A,vt),j.side=hi,j.needsUpdate=!0,v.renderBufferDirect(J,q,Q,j,A,vt),j.side=Ge):v.renderBufferDirect(J,q,Q,j,A,vt),A.onAfterRender(v,q,J,Q,j,vt)}function Tn(A,q,J){q.isScene!==!0&&(q=It);const Q=ut.get(A),j=m.state.lights,vt=m.state.shadowsArray,Rt=j.state.version,Ot=Z.getParameters(A,j.state,vt,q,J),Lt=Z.getProgramCacheKey(Ot);let Kt=Q.programs;Q.environment=A.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(A.isMeshStandardMaterial?Qt:Yt).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Kt===void 0&&(A.addEventListener("dispose",U),Kt=new Map,Q.programs=Kt);let ee=Kt.get(Lt);if(ee!==void 0){if(Q.currentProgram===ee&&Q.lightsStateVersion===Rt)return sn(A,Ot),ee}else Ot.uniforms=Z.getUniforms(A),A.onBeforeCompile(Ot,v),ee=Z.acquireProgram(Ot,Lt),Kt.set(Lt,ee),Q.uniforms=Ot.uniforms;const Ht=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ht.clippingPlanes=yt.uniform),sn(A,Ot),Q.needsLights=ni(A),Q.lightsStateVersion=Rt,Q.needsLights&&(Ht.ambientLightColor.value=j.state.ambient,Ht.lightProbe.value=j.state.probe,Ht.directionalLights.value=j.state.directional,Ht.directionalLightShadows.value=j.state.directionalShadow,Ht.spotLights.value=j.state.spot,Ht.spotLightShadows.value=j.state.spotShadow,Ht.rectAreaLights.value=j.state.rectArea,Ht.ltc_1.value=j.state.rectAreaLTC1,Ht.ltc_2.value=j.state.rectAreaLTC2,Ht.pointLights.value=j.state.point,Ht.pointLightShadows.value=j.state.pointShadow,Ht.hemisphereLights.value=j.state.hemi,Ht.directionalShadowMap.value=j.state.directionalShadowMap,Ht.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ht.spotShadowMap.value=j.state.spotShadowMap,Ht.spotLightMatrix.value=j.state.spotLightMatrix,Ht.spotLightMap.value=j.state.spotLightMap,Ht.pointShadowMap.value=j.state.pointShadowMap,Ht.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.currentProgram=ee,Q.uniformsList=null,ee}function nn(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=ra.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function sn(A,q){const J=ut.get(A);J.outputColorSpace=q.outputColorSpace,J.batching=q.batching,J.batchingColor=q.batchingColor,J.instancing=q.instancing,J.instancingColor=q.instancingColor,J.instancingMorph=q.instancingMorph,J.skinning=q.skinning,J.morphTargets=q.morphTargets,J.morphNormals=q.morphNormals,J.morphColors=q.morphColors,J.morphTargetsCount=q.morphTargetsCount,J.numClippingPlanes=q.numClippingPlanes,J.numIntersection=q.numClipIntersection,J.vertexAlphas=q.vertexAlphas,J.vertexTangents=q.vertexTangents,J.toneMapping=q.toneMapping}function Un(A,q,J,Q,j){q.isScene!==!0&&(q=It),pt.resetTextureUnits();const vt=q.fog,Rt=Q.isMeshStandardMaterial?q.environment:null,Ot=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:vn,Lt=(Q.isMeshStandardMaterial?Qt:Yt).get(Q.envMap||Rt),Kt=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ee=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ht=!!J.morphAttributes.position,me=!!J.morphAttributes.normal,Ce=!!J.morphAttributes.color;let Be=ji;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Be=v.toneMapping);const Ne=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Pe=Ne!==void 0?Ne.length:0,qt=ut.get(Q),Ue=m.state.lights;if(ce===!0&&(it===!0||A!==b)){const pn=A===b&&Q.id===y;yt.setState(Q,A,pn)}let xe=!1;Q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ue.state.version||qt.outputColorSpace!==Ot||j.isBatchedMesh&&qt.batching===!1||!j.isBatchedMesh&&qt.batching===!0||j.isBatchedMesh&&qt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&qt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&qt.instancing===!1||!j.isInstancedMesh&&qt.instancing===!0||j.isSkinnedMesh&&qt.skinning===!1||!j.isSkinnedMesh&&qt.skinning===!0||j.isInstancedMesh&&qt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&qt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&qt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&qt.instancingMorph===!1&&j.morphTexture!==null||qt.envMap!==Lt||Q.fog===!0&&qt.fog!==vt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==yt.numPlanes||qt.numIntersection!==yt.numIntersection)||qt.vertexAlphas!==Kt||qt.vertexTangents!==ee||qt.morphTargets!==Ht||qt.morphNormals!==me||qt.morphColors!==Ce||qt.toneMapping!==Be||qt.morphTargetsCount!==Pe)&&(xe=!0):(xe=!0,qt.__version=Q.version);let En=qt.currentProgram;xe===!0&&(En=Tn(Q,q,j));let ys=!1,An=!1,_r=!1;const Fe=En.getUniforms(),Fn=qt.uniforms;if(nt.useProgram(En.program)&&(ys=!0,An=!0,_r=!0),Q.id!==y&&(y=Q.id,An=!0),ys||b!==A){nt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Fe.setValue(N,"projectionMatrix",A.projectionMatrix),Fe.setValue(N,"viewMatrix",A.matrixWorldInverse);const yn=Fe.map.cameraPosition;yn!==void 0&&yn.setValue(N,At.setFromMatrixPosition(A.matrixWorld)),tt.logarithmicDepthBuffer&&Fe.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Fe.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,An=!0,_r=!0)}if(j.isSkinnedMesh){Fe.setOptional(N,j,"bindMatrix"),Fe.setOptional(N,j,"bindMatrixInverse");const pn=j.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Fe.setValue(N,"boneTexture",pn.boneTexture,pt))}j.isBatchedMesh&&(Fe.setOptional(N,j,"batchingTexture"),Fe.setValue(N,"batchingTexture",j._matricesTexture,pt),Fe.setOptional(N,j,"batchingIdTexture"),Fe.setValue(N,"batchingIdTexture",j._indirectTexture,pt),Fe.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&Fe.setValue(N,"batchingColorTexture",j._colorsTexture,pt));const On=J.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&mt.update(j,J,En),(An||qt.receiveShadow!==j.receiveShadow)&&(qt.receiveShadow=j.receiveShadow,Fe.setValue(N,"receiveShadow",j.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Fn.envMap.value=Lt,Fn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(Fn.envMapIntensity.value=q.environmentIntensity),An&&(Fe.setValue(N,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&xn(Fn,_r),vt&&Q.fog===!0&&ft.refreshFogUniforms(Fn,vt),ft.refreshMaterialUniforms(Fn,Q,X,K,m.state.transmissionRenderTarget[A.id]),ra.upload(N,nn(qt),Fn,pt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ra.upload(N,nn(qt),Fn,pt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Fe.setValue(N,"center",j.center),Fe.setValue(N,"modelViewMatrix",j.modelViewMatrix),Fe.setValue(N,"normalMatrix",j.normalMatrix),Fe.setValue(N,"modelMatrix",j.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const pn=Q.uniformsGroups;for(let yn=0,Oa=pn.length;yn<Oa;yn++){const Ki=pn[yn];te.update(Ki,En),te.bind(Ki,En)}}return En}function xn(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function ni(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,q,J){const Q=ut.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ut.get(A.texture).__webglTexture=q,ut.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const J=ut.get(A);J.__webglFramebuffer=q,J.__useDefaultFramebuffer=q===void 0};const Yi=N.createFramebuffer();this.setRenderTarget=function(A,q=0,J=0){C=A,S=q,T=J;let Q=!0,j=null,vt=!1,Rt=!1;if(A){const Lt=ut.get(A);if(Lt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(Lt.__webglFramebuffer===void 0)pt.setupRenderTarget(A);else if(Lt.__hasExternalTextures)pt.rebindTextures(A,ut.get(A.texture).__webglTexture,ut.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ht=A.depthTexture;if(Lt.__boundDepthTexture!==Ht){if(Ht!==null&&ut.has(Ht)&&(A.width!==Ht.image.width||A.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(A)}}const Kt=A.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Rt=!0);const ee=ut.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ee[q])?j=ee[q][J]:j=ee[q],vt=!0):A.samples>0&&pt.useMultisampledRTT(A)===!1?j=ut.get(A).__webglMultisampledFramebuffer:Array.isArray(ee)?j=ee[J]:j=ee,R.copy(A.viewport),F.copy(A.scissor),z=A.scissorTest}else R.copy(dt).multiplyScalar(X).floor(),F.copy(Pt).multiplyScalar(X).floor(),z=zt;if(J!==0&&(j=Yi),nt.bindFramebuffer(N.FRAMEBUFFER,j)&&Q&&nt.drawBuffers(A,j),nt.viewport(R),nt.scissor(F),nt.setScissorTest(z),vt){const Lt=ut.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Lt.__webglTexture,J)}else if(Rt){const Lt=q;for(let Kt=0;Kt<A.textures.length;Kt++){const ee=ut.get(A.textures[Kt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Kt,ee.__webglTexture,J,Lt)}}else if(A!==null&&J!==0){const Lt=ut.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Lt.__webglTexture,J)}y=-1},this.readRenderTargetPixels=function(A,q,J,Q,j,vt,Rt,Ot=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt){nt.bindFramebuffer(N.FRAMEBUFFER,Lt);try{const Kt=A.textures[Ot],ee=Kt.format,Ht=Kt.type;if(!tt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-Q&&J>=0&&J<=A.height-j&&(A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot),N.readPixels(q,J,Q,j,Ft.convert(ee),Ft.convert(Ht),vt))}finally{const Kt=C!==null?ut.get(C).__webglFramebuffer:null;nt.bindFramebuffer(N.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(A,q,J,Q,j,vt,Rt,Ot=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt)if(q>=0&&q<=A.width-Q&&J>=0&&J<=A.height-j){nt.bindFramebuffer(N.FRAMEBUFFER,Lt);const Kt=A.textures[Ot],ee=Kt.format,Ht=Kt.type;if(!tt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const me=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,me),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot),N.readPixels(q,J,Q,j,Ft.convert(ee),Ft.convert(Ht),0);const Ce=C!==null?ut.get(C).__webglFramebuffer:null;nt.bindFramebuffer(N.FRAMEBUFFER,Ce);const Be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await cm(N,Be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,me),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.deleteBuffer(me),N.deleteSync(Be),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,J=0){const Q=Math.pow(2,-J),j=Math.floor(A.image.width*Q),vt=Math.floor(A.image.height*Q),Rt=q!==null?q.x:0,Ot=q!==null?q.y:0;pt.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Rt,Ot,j,vt),nt.unbindTexture()};const Fa=N.createFramebuffer(),lp=N.createFramebuffer();this.copyTextureToTexture=function(A,q,J=null,Q=null,j=0,vt=null){vt===null&&(j!==0?(Jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=j,j=0):vt=0);let Rt,Ot,Lt,Kt,ee,Ht,me,Ce,Be;const Ne=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(J!==null)Rt=J.max.x-J.min.x,Ot=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,Kt=J.min.x,ee=J.min.y,Ht=J.isBox3?J.min.z:0;else{const On=Math.pow(2,-j);Rt=Math.floor(Ne.width*On),Ot=Math.floor(Ne.height*On),A.isDataArrayTexture?Lt=Ne.depth:A.isData3DTexture?Lt=Math.floor(Ne.depth*On):Lt=1,Kt=0,ee=0,Ht=0}Q!==null?(me=Q.x,Ce=Q.y,Be=Q.z):(me=0,Ce=0,Be=0);const Pe=Ft.convert(q.format),qt=Ft.convert(q.type);let Ue;q.isData3DTexture?(pt.setTexture3D(q,0),Ue=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(pt.setTexture2DArray(q,0),Ue=N.TEXTURE_2D_ARRAY):(pt.setTexture2D(q,0),Ue=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);const xe=N.getParameter(N.UNPACK_ROW_LENGTH),En=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ys=N.getParameter(N.UNPACK_SKIP_PIXELS),An=N.getParameter(N.UNPACK_SKIP_ROWS),_r=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ne.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ne.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Kt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ee),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ht);const Fe=A.isDataArrayTexture||A.isData3DTexture,Fn=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const On=ut.get(A),pn=ut.get(q),yn=ut.get(On.__renderTarget),Oa=ut.get(pn.__renderTarget);nt.bindFramebuffer(N.READ_FRAMEBUFFER,yn.__webglFramebuffer),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Oa.__webglFramebuffer);for(let Ki=0;Ki<Lt;Ki++)Fe&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.get(A).__webglTexture,j,Ht+Ki),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.get(q).__webglTexture,vt,Be+Ki)),N.blitFramebuffer(Kt,ee,Rt,Ot,me,Ce,Rt,Ot,N.DEPTH_BUFFER_BIT,N.NEAREST);nt.bindFramebuffer(N.READ_FRAMEBUFFER,null),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||ut.has(A)){const On=ut.get(A),pn=ut.get(q);nt.bindFramebuffer(N.READ_FRAMEBUFFER,Fa),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,lp);for(let yn=0;yn<Lt;yn++)Fe?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,On.__webglTexture,j,Ht+yn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,On.__webglTexture,j),Fn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pn.__webglTexture,vt,Be+yn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pn.__webglTexture,vt),j!==0?N.blitFramebuffer(Kt,ee,Rt,Ot,me,Ce,Rt,Ot,N.COLOR_BUFFER_BIT,N.NEAREST):Fn?N.copyTexSubImage3D(Ue,vt,me,Ce,Be+yn,Kt,ee,Rt,Ot):N.copyTexSubImage2D(Ue,vt,me,Ce,Kt,ee,Rt,Ot);nt.bindFramebuffer(N.READ_FRAMEBUFFER,null),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Fn?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ue,vt,me,Ce,Be,Rt,Ot,Lt,Pe,qt,Ne.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(Ue,vt,me,Ce,Be,Rt,Ot,Lt,Pe,Ne.data):N.texSubImage3D(Ue,vt,me,Ce,Be,Rt,Ot,Lt,Pe,qt,Ne):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,vt,me,Ce,Rt,Ot,Pe,qt,Ne.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,vt,me,Ce,Ne.width,Ne.height,Pe,Ne.data):N.texSubImage2D(N.TEXTURE_2D,vt,me,Ce,Rt,Ot,Pe,qt,Ne);N.pixelStorei(N.UNPACK_ROW_LENGTH,xe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,En),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ys),N.pixelStorei(N.UNPACK_SKIP_ROWS,An),N.pixelStorei(N.UNPACK_SKIP_IMAGES,_r),vt===0&&q.generateMipmaps&&N.generateMipmap(Ue),nt.unbindTexture()},this.initRenderTarget=function(A){ut.get(A).__webglFramebuffer===void 0&&pt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pt.setTextureCube(A,0):A.isData3DTexture?pt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pt.setTexture2DArray(A,0):pt.setTexture2D(A,0),nt.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,nt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}const Uy={"crimson-cathedral":{id:"crimson-cathedral",name:"Crimson Cathedral",owner:"eve",width:15,points:[[-70,0,0],[10,0,0],[80,2,0],[130,18,.5],[160,55,1.5],[158,105,2.5],[128,140,3],[132,185,3.5],[170,220,4.5],[168,268,6],[125,292,8],[70,280,10],[30,250,12],[-20,245,12],[-75,265,11],[-125,255,9],[-150,215,6],[-130,170,3.5],[-150,120,2],[-185,80,1],[-175,30,.5],[-135,4,0]],startU:.035,sections:[{from:.88,to:.115,type:"town"},{from:.115,to:.35,type:"graveyard"},{from:.35,to:.46,type:"moor"},{from:.46,to:.63,type:"ramparts"},{from:.63,to:.88,type:"forest"}],cathedral:{x:20,z:-62,rot:0},gates:[.635],jump:{u:.715,len:14,h:1.9},itemRows:[.1,.33,.56,.8],boostPads:[.15,.26,.43,.56,.78,.93],moonDir:[.92,.26,-.28],music:{bpm:132,key:"dm"}}};class Fy{constructor(t,e=2400){this.def=t,this.N=e,this.W=t.width,this.wall=t.width/2+5.5;const n=t.points.map(([a,l,c])=>new P(a,c,l));this.curve=new xh(n,!0,"centripetal");const i=this.curve.getSpacedPoints(e);i.pop(),this.length=this.curve.getLength(),this.ds=this.length/e;const r=this.f={x:new Float32Array(e),y:new Float32Array(e),z:new Float32Array(e),tx:new Float32Array(e),tz:new Float32Array(e),ty:new Float32Array(e),k:new Float32Array(e),bank:new Float32Array(e)};for(let a=0;a<e;a++)r.x[a]=i[a].x,r.y[a]=i[a].y,r.z[a]=i[a].z;for(let a=0;a<e;a++){const l=(a-1+e)%e,c=(a+1)%e;let h=r.x[c]-r.x[l],u=r.z[c]-r.z[l];const f=Math.hypot(h,u);h/=f,u/=f,r.tx[a]=h,r.tz[a]=u,r.ty[a]=(r.y[c]-r.y[l])/(2*this.ds)}const o=new Float32Array(e);for(let a=0;a<e;a++){const l=(a-6+e)%e,c=(a+6)%e,h=r.tx[l]*r.tz[c]-r.tz[l]*r.tx[c],u=r.tx[l]*r.tx[c]+r.tz[l]*r.tz[c];o[a]=Math.atan2(h,u)/(12*this.ds)}for(let a=0;a<e;a++){let l=0;for(let c=-20;c<=20;c++)l+=o[(a+c+e)%e];r.k[a]=l/41}for(let a=0;a<e;a++)r.bank[a]=Math.max(-.12,Math.min(.12,-r.k[a]*2.2))}wrap(t){return(t%this.N+this.N)%this.N}rightX(t){return-this.f.tz[t]}rightZ(t){return this.f.tx[t]}project(t,e,n=-1,i={}){const r=this.f,o=this.N;let a=-1,l=1e18;if(n<0){for(let p=0;p<o;p+=3){const _=(r.x[p]-t)**2+(r.z[p]-e)**2;_<l&&(l=_,a=p)}n=a,l=1e18}for(let p=-30;p<=30;p++){const _=this.wrap(n+p),g=(r.x[_]-t)**2+(r.z[_]-e)**2;g<l&&(l=g,a=_)}const c=a,h=t-r.x[c],u=e-r.z[c],f=h*r.tx[c]+u*r.tz[c],d=h*-r.tz[c]+u*r.tx[c];return i.i=c,i.fr=f/this.ds,i.s=(c+i.fr)*this.ds,i.d=d,i}height(t,e,n){const i=this.f,r=this.wrap(t+(e>=0?1:-1)),o=Math.abs(e),a=i.y[t]+(i.y[r]-i.y[t])*o,l=i.bank[t],c=Math.max(-this.W/2-1,Math.min(this.W/2+1,n));return a+l*c+(this.jump?this.jump(t,n):0)}pos(t,e=0,n=new P){const i=t/this.ds,r=this.wrap(Math.floor(i)),o=i-Math.floor(i),a=this.wrap(r+1),l=this.f,c=l.x[r]+(l.x[a]-l.x[r])*o,h=l.z[r]+(l.z[a]-l.z[r])*o;return n.set(c+this.rightX(r)*e,this.height(r,o,e),h+this.rightZ(r)*e),n}heading(t){return Math.atan2(this.f.tx[t],this.f.tz[t])}idxAt(t){return this.wrap(Math.floor(t/this.ds))}}function co(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Dn(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]}function qn(s,{srgb:t=!0,repeat:e=!0,aniso:n=8}={}){const i=new di(s);return t&&(i.colorSpace=Ie),e&&(i.wrapS=i.wrapT=gs),i.anisotropy=n,i.generateMipmaps=!0,i.minFilter=oi,i}function Oy(s,t=3){const e=s.width,n=s.height,i=s.getContext("2d").getImageData(0,0,e,n).data,[r,o]=Dn(e,n),a=o.createImageData(e,n),l=a.data,c=(h,u)=>i[((u+n)%n*e+(h+e)%e)*4]/255;for(let h=0;h<n;h++)for(let u=0;u<e;u++){const f=(c(u-1,h)-c(u+1,h))*t,d=(c(u,h-1)-c(u,h+1))*t,p=Math.hypot(f,d,1),_=(h*e+u)*4;l[_]=(f/p*.5+.5)*255,l[_+1]=(d/p*.5+.5)*255,l[_+2]=(1/p*.5+.5)*255,l[_+3]=255}return o.putImageData(a,0,0),r}function By(s=512){const t=co(7),[e,n]=Dn(s),[i,r]=Dn(s),[o,a]=Dn(s);n.fillStyle="#1c181f",n.fillRect(0,0,s,s),r.fillStyle="#000",r.fillRect(0,0,s,s),a.fillStyle="rgb(235,235,235)",a.fillRect(0,0,s,s);const l=10,c=s/l,h=[];for(let p=0;p<l;p++){let _=p%2*c*.5-c;for(;_<s+c;){const g=c*(.75+t()*.55);h.push({x:_,y:p*c,w:g,h:c,tone:62+t()*40,pur:t()*10,wet:t(),rot:(t()-.5)*.12}),_+=g}}const u=(p,_,g,m,w)=>{p.beginPath(),p.roundRect(_.x+w+g,_.y+w+m,_.w-w*2,_.h-w*2,(_.h-w*2)*.42)};for(const p of h)for(const _ of[-s,0,s])for(const g of[-s,0,s]){const w=n.createLinearGradient(p.x+_,p.y+g,p.x+_+p.w,p.y+g+p.h),x=p.tone;w.addColorStop(0,"rgb("+(x+p.pur+14)+","+(x+8)+","+(x+p.pur+20)+")"),w.addColorStop(1,"rgb("+(x+p.pur-14)+","+(x-18)+","+(x+p.pur-6)+")"),n.fillStyle=w,u(n,p,_,g,2.5),n.fill(),a.fillStyle="rgb("+Math.round(150+p.wet*75)+","+Math.round(150+p.wet*75)+","+Math.round(150+p.wet*75)+")",u(a,p,_,g,2.5+1),a.fill()}r.filter="blur("+Math.round(c*.14)+"px)",r.fillStyle="#fff";for(const p of h)for(const _ of[-s,0,s])for(const g of[-s,0,s])u(r,p,_,g,c*.12),r.fill();r.filter="none";const f=n.getImageData(0,0,s,s),d=f.data;for(let p=0;p<d.length;p+=4){const _=(t()-.5)*16;d[p]+=_,d[p+1]+=_,d[p+2]+=_}return n.putImageData(f,0,0),{map:qn(e),normalMap:qn(Oy(i,2.6),{srgb:!1}),roughnessMap:qn(o,{srgb:!1})}}function zy(s=256){const t=co(11),[e,n]=Dn(s);n.fillStyle="#5a5a5a",n.fillRect(0,0,s,s);const i=6,r=s/i;for(let a=0;a<i;a++){let l=a%2*r-r;for(;l<s+r;){const c=r*(1.4+t()*.8),h=150+t()*60;n.fillStyle="rgb("+h+","+h+","+h+")";for(const u of[-s,0,s])n.fillRect(l+2+u,a*r+2,c-4,r-4);l+=c}}const o=n.getImageData(0,0,s,s);for(let a=0;a<o.data.length;a+=4){const l=(t()-.5)*30;o.data[a]+=l,o.data[a+1]+=l,o.data[a+2]+=l}return n.putImageData(o,0,0),qn(e,{srgb:!1})}function ky(s=256){const t=co(5),[e,n]=Dn(s);n.fillStyle="#404040",n.fillRect(0,0,s,s);const i=8,r=s/i,o=s/8;for(let a=0;a<i;a++)for(let l=-1;l<9;l++){const c=l*o+a%2*o/2,h=140+t()*70,u=n.createLinearGradient(0,a*r,0,a*r+r);u.addColorStop(0,"rgb("+h+","+h+","+h+")"),u.addColorStop(1,"rgb("+h*.55+","+h*.55+","+h*.55+")"),n.fillStyle=u,n.beginPath(),n.moveTo(c+2,a*r),n.lineTo(c+o-2,a*r),n.lineTo(c+o-2,a*r+r*.7),n.quadraticCurveTo(c+o/2,a*r+r*1.1,c+2,a*r+r*.7),n.fill()}return qn(e,{srgb:!1})}function tf(s=256,t=[30,34,26]){const e=co(3),[n,i]=Dn(s),r=i.createImageData(s,s),o=r.data;for(let a=0;a<s;a++)for(let l=0;l<s;l++){const c=Math.sin(l*.11)*Math.sin(a*.13)*6+(e()-.5)*26,h=(a*s+l)*4;o[h]=t[0]+c,o[h+1]=t[1]+c,o[h+2]=t[2]+c*.8,o[h+3]=255}i.putImageData(r,0,0);for(let a=0;a<260;a++)i.fillStyle="rgba("+(e()<.5?"60,70,40":"20,16,22")+","+(.25+e()*.3)+")",i.beginPath(),i.arc(e()*s,e()*s,1+e()*5,0,7),i.fill();return qn(n)}function Hy(){const[s,t]=Dn(64,256);for(let e=0;e<4;e++)t.fillStyle=e%2?"#e8dccd":"#a3122b",t.fillRect(0,e*64,64,64);return t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(0,0,6,256),t.fillRect(58,0,6,256),qn(s)}function Dd(s="#ffb070",t=128){const[e,n]=Dn(t),i=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);return i.addColorStop(0,s),i.addColorStop(.25,s+"aa"),i.addColorStop(1,s+"00"),n.fillStyle=i,n.fillRect(0,0,t,t),qn(e,{repeat:!1})}function va(s=64){const[t,e]=Dn(s),n=e.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,s,s),qn(t,{repeat:!1,srgb:!1})}function Vy(s=512){const t=co(9),[e,n]=Dn(s),i=s/2,r=n.createRadialGradient(i*.8,i*.75,i*.1,i,i,i);r.addColorStop(0,"#ffd2c8"),r.addColorStop(.45,"#ff6a64"),r.addColorStop(.85,"#c01a2c"),r.addColorStop(1,"#7a0a1c"),n.fillStyle=r,n.beginPath(),n.arc(i,i,i-2,0,7),n.fill(),n.save(),n.beginPath(),n.arc(i,i,i-2,0,7),n.clip();for(let o=0;o<46;o++){const a=t()*s,l=t()*s,c=6+t()*42,h=n.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,"rgba(90,0,20,0.35)"),h.addColorStop(.8,"rgba(120,10,30,0.18)"),h.addColorStop(1,"rgba(255,190,180,0.12)"),n.fillStyle=h,n.beginPath(),n.arc(a,l,c,0,7),n.fill()}for(let o=0;o<7;o++)n.fillStyle="rgba(110,8,30,0.18)",n.beginPath(),n.ellipse(s*(.3+t()*.4),s*(.3+t()*.4),40+t()*70,30+t()*50,t()*3,0,7),n.fill();return n.restore(),qn(e,{repeat:!1})}function Gy(s=512){const[t,e]=Dn(s),n=s/2;e.fillStyle="#000",e.fillRect(0,0,s,s);const i=["#ff2448","#b24dff","#ff9a3c","#5a3cff","#ff4fa0","#ffd27a"];for(let r=0;r<3;r++){const o=[8,16,16][r],a=[n*.18,n*.42,n*.7][r],l=[n*.42,n*.7,n*.96][r];for(let c=0;c<o;c++){const h=c/o*Math.PI*2,u=(c+1)/o*Math.PI*2;e.fillStyle=i[(c+r*2)%i.length],e.beginPath(),e.arc(n,n,l-6,h+.03,u-.03),e.arc(n,n,a+6,u-.03,h+.03,!0),e.closePath(),e.fill()}}e.fillStyle="#ffd27a",e.beginPath(),e.arc(n,n,n*.14,0,7),e.fill(),e.strokeStyle="#0a0608",e.lineWidth=10;for(const r of[.18,.42,.7,.97])e.beginPath(),e.arc(n,n,n*r,0,7),e.stroke();return qn(t,{repeat:!1})}function ef(s=64,t=160,e="#ff8a3c"){const[n,i]=Dn(s,t);return i.fillStyle="#000",i.fillRect(0,0,s,t),i.fillStyle=e,i.beginPath(),i.moveTo(6,t-4),i.lineTo(6,t*.35),i.quadraticCurveTo(6,6,s/2,4),i.quadraticCurveTo(s-6,6,s-6,t*.35),i.lineTo(s-6,t-4),i.fill(),i.strokeStyle="#000",i.lineWidth=4,i.beginPath(),i.moveTo(s/2,10),i.lineTo(s/2,t),i.moveTo(6,t*.6),i.lineTo(s-6,t*.6),i.stroke(),qn(n,{repeat:!1})}function lo(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new _e;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=nf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const p=nf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function nf(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Se(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function sf(s,t){if(t===Np)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Ll||t===Kf){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Ll)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}let Ks=null;const xa={stone:null,tile:null};function Wy(s,t){xa.stone=s,xa.tile=t,Ks&&(Ks.userData.u.tStone.value=s,Ks.userData.u.tTile.value=t)}function Nd({side:s=hi,envMapIntensity:t=1.25}={}){const e=new le({vertexColors:!0,roughness:1,metalness:0,side:s,envMapIntensity:t}),n={tStone:{value:xa.stone},tTile:{value:xa.tile}};return e.userData.u=n,e.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 pbr; varying vec4 vPbr; varying vec3 vWP; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPbr = pbr;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vec4 wpX = modelMatrix * vec4(transformed, 1.0); vWP = wpX.xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vPbr; varying vec3 vWP; varying vec3 vWN; uniform sampler2D tStone; uniform sampler2D tTile;
float triS(sampler2D t, vec3 p, vec3 n, float sc){ vec3 w = pow(abs(n), vec3(4.0)); w /= max(w.x+w.y+w.z, 1e-4); return texture2D(t, p.zy*sc).r*w.x + texture2D(t, p.xz*sc).r*w.y + texture2D(t, p.xy*sc).r*w.z; }`).replace("#include <color_fragment>",`#include <color_fragment>
float emV = vPbr.z; vec3 emCol = diffuseColor.rgb; if (emV > 0.0) diffuseColor.rgb *= 0.08;
float dV = 1.0; if (vPbr.w > 0.5 && vPbr.w < 1.5) dV = triS(tStone, vWP, vWN, 0.32); else if (vPbr.w > 1.5) dV = triS(tTile, vWP, vWN, 0.5);
diffuseColor.rgb *= mix(1.0, dV * 1.35, step(0.5, vPbr.w));`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vPbr.x * mix(1.0, 0.75 + dV * 0.4, step(0.5, vPbr.w));").replace("#include <metalnessmap_fragment>","float metalnessFactor = vPbr.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += emCol * emV;`)},e}function Ah(){return Ks||(Ks=Nd()),Ks}let bc=null;function Xy(){return bc||(bc=Nd({side:Ge})),bc}const Cr=new Bt;function Ti(s,t){const e=s.material;let n=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(const u of Object.keys(n.attributes))u!=="position"&&u!=="normal"&&n.deleteAttribute(u);if(n.applyMatrix4(t),t.determinant()<0){const u=n.attributes.position.array,f=n.attributes.normal.array;for(let d=0;d<u.length;d+=9)for(let p=0;p<3;p++){const _=u[d+3+p];u[d+3+p]=u[d+6+p],u[d+6+p]=_;const g=f[d+3+p];f[d+3+p]=f[d+6+p],f[d+6+p]=g}}const i=n.attributes.position.count,r=new Float32Array(i*3),o=new Float32Array(i*4);let a=0,l=e.roughness??.6,c=e.metalness??0;e.emissive&&e.emissiveIntensity>0&&e.emissive.r+e.emissive.g+e.emissive.b>.01?(Cr.copy(e.emissive),a=e.emissiveIntensity):Cr.copy(e.color||new Bt(1,1,1)),e.clearcoat&&(l*=.7);const h=e.userData?.detail??0;for(let u=0;u<i;u++)r[u*3]=Cr.r,r[u*3+1]=Cr.g,r[u*3+2]=Cr.b,o[u*4]=l,o[u*4+1]=c,o[u*4+2]=a,o[u*4+3]=h;return n.setAttribute("color",new Se(r,3)),n.setAttribute("pbr",new Se(o,4)),n}const qy=s=>s.isMesh&&!s.isSkinnedMesh&&!s.isInstancedMesh&&!s.material.map&&!s.material.transparent&&!s.material.bumpMap&&s.material.side!==Ge&&!s.userData.noBake;function Ia(s,t=()=>!1){s.updateMatrixWorld(!0);const e=new Map,n=[],i=r=>{let o=r.parent;for(;o&&o!==s&&!t(o);)o=o.parent;return o||s};s.traverse(r=>{if(!qy(r))return;const o=i(r),a=new Vt().copy(o.matrixWorld).invert(),l=new Vt().multiplyMatrices(a,r.matrixWorld);e.has(o)||e.set(o,[]),e.get(o).push(Ti(r,l)),n.push(r)});for(const r of n)r.parent.remove(r);for(const[r,o]of e){const a=lo(o,!1);if(!a)continue;const l=new St(a,Ah());l.castShadow=!0,l.receiveShadow=!0,l.name="baked",r.add(l)}return s}class Ud extends pr{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Jy(e)}),this.register(function(e){return new $y(e)}),this.register(function(e){return new aM(e)}),this.register(function(e){return new cM(e)}),this.register(function(e){return new lM(e)}),this.register(function(e){return new tM(e)}),this.register(function(e){return new eM(e)}),this.register(function(e){return new nM(e)}),this.register(function(e){return new iM(e)}),this.register(function(e){return new Zy(e)}),this.register(function(e){return new sM(e)}),this.register(function(e){return new Qy(e)}),this.register(function(e){return new oM(e)}),this.register(function(e){return new rM(e)}),this.register(function(e){return new Yy(e)}),this.register(function(e){return new hM(e)}),this.register(function(e){return new uM(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=zr.extractUrlBase(t);o=zr.resolveURL(c,this.path)}else o=zr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Ed(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Fd){try{o[pe.KHR_BINARY_GLTF]=new fM(t)}catch(u){i&&i(u);return}r=JSON.parse(o[pe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new TM(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case pe.KHR_MATERIALS_UNLIT:o[u]=new Ky;break;case pe.KHR_DRACO_MESH_COMPRESSION:o[u]=new dM(r,this.dracoLoader);break;case pe.KHR_TEXTURE_TRANSFORM:o[u]=new pM;break;case pe.KHR_MESH_QUANTIZATION:o[u]=new mM;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function jy(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const pe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Yy{constructor(t){this.parser=t,this.name=pe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new Bt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],vn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new zl(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new B0(h),c.distance=u;break;case"spot":c=new sa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class Ky{constructor(){this.name=pe.KHR_MATERIALS_UNLIT}getMaterialType(){return je}extendParams(t,e,n){const i=[];t.color=new Bt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],vn),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Ie))}return Promise.all(i)}}class Zy{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class Jy{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ht(a,a)}return Promise.all(r)}}class $y{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Qy{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class tM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Bt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],vn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ie)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class eM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class nM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Bt().setRGB(a[0],a[1],a[2],vn),Promise.all(r)}}class iM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class sM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Bt().setRGB(a[0],a[1],a[2],vn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ie)),Promise.all(r)}}class rM{constructor(t){this.parser=t,this.name=pe.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class oM{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class aM{constructor(t){this.parser=t,this.name=pe.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class cM{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class lM{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class hM{constructor(t){this.name=pe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class uM{constructor(t){this.name=pe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==zn.TRIANGLES&&c.mode!==zn.TRIANGLE_STRIP&&c.mode!==zn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const _=new Vt,g=new P,m=new tn,w=new P(1,1,1),x=new fh(p.geometry,p.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&w.fromBufferAttribute(l.SCALE,v),x.setMatrixAt(v,_.compose(g,m,w));for(const v in l)if(v==="_COLOR_0"){const M=l[v];x.instanceColor=new Ul(M.array,M.itemSize,M.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);Re.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Fd="glTF",Pr=12,rf={JSON:1313821514,BIN:5130562};class fM{constructor(t){this.name=pe.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Pr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Fd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Pr,r=new DataView(t,Pr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===rf.JSON){const c=new Uint8Array(t,Pr+o,a);this.content=n.decode(c)}else if(l===rf.BIN){const c=Pr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class dM{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Vl[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Vl[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],d=Zs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const _=d.attributes[p],g=l[p];g!==void 0&&(_.normalized=g)}u(d)},a,c,vn,f)})})}}class pM{constructor(){this.name=pe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class mM{constructor(){this.name=pe.KHR_MESH_QUANTIZATION}}class Od extends ao{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,p=t*c,_=p-c,g=-2*d+3*f,m=d-f,w=1-g,x=m-f+u;for(let v=0;v!==a;v++){const M=o[_+v+a],S=o[_+v+l]*h,T=o[p+v+a],C=o[p+v]*h;r[v]=w*M+x*S+g*T+m*C}return r}}const gM=new tn;class _M extends Od{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return gM.fromArray(r).normalize().toArray(r),r}}const zn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},of={9728:_n,9729:Ln,9984:Hf,9985:Qo,9986:Lr,9987:oi},af={33071:qi,33648:ua,10497:gs},wc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vM={CUBICSPLINE:void 0,LINEAR:Kr,STEP:Yr},Tc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new le({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hi})),s.DefaultMaterial}function ns(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function si(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function yM(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function MM(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function SM(s){let t;const e=s.extensions&&s.extensions[pe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ec(e.attributes):t=s.indices+":"+Ec(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Ec(s.targets[n]);return t}function Ec(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Gl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const wM=new Vt;class TM{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new jy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new U0(this.options.manager):this.textureLoader=new k0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ed(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ns(r,a,i),si(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[pe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(zr.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=wc[i.type],a=Zs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Se(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=wc[i.type],c=Zs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let _,g;if(d&&d!==u){const m=Math.floor(f/d),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let x=e.cache.get(w);x||(_=new c(a,m*d,i.count*d/h),x=new cd(_,d/h),e.cache.add(w,x)),g=new Qr(x,l,f%d/h,p)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),g=new Se(_,l,p);if(i.sparse!==void 0){const m=wc.SCALAR,w=Zs[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new w(o[1],x,i.sparse.count*m),S=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new Se(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,C=M.length;T<C;T++){const y=M[T];if(g.setX(y,S[T*l]),l>=2&&g.setY(y,S[T*l+1]),l>=3&&g.setZ(y,S[T*l+2]),l>=4&&g.setW(y,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=of[f.magFilter]||Ln,h.minFilter=of[f.minFilter]||oi,h.wrapS=af[f.wrapS]||gs,h.wrapT=af[f.wrapT]||gs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==_n&&h.minFilter!==Ln,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;e.isImageBitmapLoader===!0&&(p=function(_){const g=new Ye(_);g.needsUpdate=!0,f(g)}),e.load(zr.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),si(u,o),u.userData.mimeType=o.mimeType||bM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pe.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[pe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[pe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new js,Qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new fd,Qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return le}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[pe.KHR_MATERIALS_UNLIT]){const u=i[pe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Bt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],vn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ie)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ge);const h=r.alphaMode||Tc.OPAQUE;if(h===Tc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Tc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==je&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ht(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==je&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==je){const u=r.emissiveFactor;a.emissive=new Bt().setRGB(u[0],u[1],u[2],vn)}return r.emissiveTexture!==void 0&&o!==je&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ie)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),si(u,r),e.associations.set(u,{materials:t}),r.extensions&&ns(i,u,r),u})}createUniqueName(t){const e=Ee.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[pe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return cf(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=SM(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[pe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=cf(new _e,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?xM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const _=h[d],g=o[d];let m;const w=c[d];if(g.mode===zn.TRIANGLES||g.mode===zn.TRIANGLE_STRIP||g.mode===zn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Dm(_,w):new St(_,w),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===zn.TRIANGLE_STRIP?m.geometry=sf(m.geometry,Kf):g.mode===zn.TRIANGLE_FAN&&(m.geometry=sf(m.geometry,Ll));else if(g.mode===zn.LINES)m=new zm(_,w);else if(g.mode===zn.LINE_STRIP)m=new ph(_,w);else if(g.mode===zn.LINE_LOOP)m=new km(_,w);else if(g.mode===zn.POINTS)m=new Ys(_,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&MM(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),si(m,r),g.extensions&&ns(i,m,g),e.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&ns(i,u[0],r),u[0];const f=new se;r.extensions&&ns(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new un($f.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ca(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),si(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Vt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new uh(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],p=i.samplers[d.sampler],_=d.target,g=_.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,w=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",w)),c.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let x=0,v=f.length;x<v;x++){const M=f[x],S=d[x],T=p[x],C=_[x],y=g[x];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const b=n._createAnimationTracks(M,S,T,C,y);if(b)for(let R=0;R<b.length;R++)m.push(b[R])}const w=new R0(r,void 0,m);return si(w,i),w})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,wM)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new hd:c.length>1?h=new se:c.length===1?h=c[0]:h=new Re,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),si(h,r),r.extensions&&ns(n,h,r),r.matrix!==void 0){const u=new Vt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new se;n.name&&(r.name=i.createUniqueName(n.name)),si(r,n),n.extensions&&ns(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Qn||f instanceof Ye)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,l=[];Hi[r.path]===Hi.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Hi[r.path]){case Hi.weights:c=rr;break;case Hi.rotation:c=or;break;case Hi.translation:case Hi.scale:c=ar;break;default:switch(n.itemSize){case 1:c=rr;break;case 2:case 3:default:c=ar;break}break}const h=i.interpolation!==void 0?vM[i.interpolation]:Kr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const p=new c(l[f]+"."+Hi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Gl(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof or?_M:Od;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function EM(s,t,e){const n=t.attributes,i=new Di;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){const h=Gl(Zs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const _=Gl(Zs[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new fi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function cf(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=Vl[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return ge.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ge.workingColorSpace}" not supported.`),si(s,t),EM(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?yM(s,t.targets,e):s})}const AM=new Ud,Ac=new Map;function RM(s){if(Ac.has(s))return Ac.get(s);const t=document.createElement("canvas");t.width=s.width,t.height=s.height;const e=t.getContext("2d",{willReadFrequently:!0});e.drawImage(s,0,0);const n={w:t.width,h:t.height,data:e.getImageData(0,0,t.width,t.height).data};return Ac.set(s,n),n}const Rc=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4));async function CM(s,{tint:t,rough:e=.8,metal:n=0,detail:i=0,emissiveMatch:r}={}){const o=await AM.loadAsync(s);o.scene.updateMatrixWorld(!0);const a=[];o.scene.traverse(c=>{if(!c.isMesh)return;let h=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();h.applyMatrix4(c.matrixWorld);const u=h.attributes.position.count,f=new Float32Array(u*3),d=new Float32Array(u*4),p=c.material,_=p.map&&p.map.image?RM(p.map.image):null,g=h.attributes.uv,m=p.color||new Bt(1,1,1);for(let w=0;w<u;w++){let x=m.r,v=m.g,M=m.b;if(_&&g){const T=Math.min(_.w-1,Math.max(0,Math.floor((g.getX(w)%1+1)%1*_.w))),y=(Math.min(_.h-1,Math.max(0,Math.floor((g.getY(w)%1+1)%1*_.h)))*_.w+T)*4;x*=Rc(_.data[y]),v*=Rc(_.data[y+1]),M*=Rc(_.data[y+2])}let S=0;r&&r(x,v,M,p.name)&&(S=2.2),t&&!S&&([x,v,M]=t(x,v,M,p.name)),f[w*3]=x,f[w*3+1]=v,f[w*3+2]=M,d[w*4]=e,d[w*4+1]=n,d[w*4+2]=S,d[w*4+3]=i}for(const w of Object.keys(h.attributes))w!=="position"&&w!=="normal"&&h.deleteAttribute(w);h.setAttribute("color",new Se(f,3)),h.setAttribute("pbr",new Se(d,4)),a.push(h)});const l=lo(a,!1);return l.computeBoundingBox(),{geo:l,size:l.boundingBox.getSize(new P),minY:l.boundingBox.min.y}}class lf{constructor(t=140){this.cell=t,this.chunks=new Map,this.count=0}addGeo(t,e){const n=new P().setFromMatrixPosition(e),i=Math.floor(n.x/this.cell)+","+Math.floor(n.z/this.cell);this.chunks.has(i)||this.chunks.set(i,[]);const r=t.clone();if(r.applyMatrix4(e),e.determinant()<0){const o=r.attributes.position.array,a=r.attributes.normal.array;for(let l=0;l<o.length;l+=9)for(let c=0;c<3;c++){let h=o[l+3+c];o[l+3+c]=o[l+6+c],o[l+6+c]=h,h=a[l+3+c],a[l+3+c]=a[l+6+c],a[l+6+c]=h}}this.chunks.get(i).push(r),this.count++}add(t,e,n,i,r=0,o=1,a){const l=new Vt().compose(new P(e,n,i),new tn().setFromEuler(new Nn(a?.rx||0,r,a?.rz||0)),typeof o=="number"?new P(o,o,o):o);this.addGeo(t.geo,l)}build(t,{castShadow:e=!1,material:n}={}){const i=[];for(const r of this.chunks.values()){const o=lo(r,!1);if(!o)continue;o.computeBoundingSphere();const a=new St(o,n||Ah());a.castShadow=e,a.receiveShadow=!0,a.matrixAutoUpdate=!1,t.add(a),i.push(a);for(const l of r)l.dispose()}return this.chunks.clear(),i}}function Gi(s,t=28,e={}){const n=[],i=[],r=t;for(const l of s){const c=l.n??3;for(let h=0;h<r;h++){const u=h/r*Math.PI*2,f=Math.cos(u),d=Math.sin(u);let p=Math.sign(f)*Math.pow(Math.abs(f),2/c)*l.w,_=Math.sign(d)*Math.pow(Math.abs(d),2/c)*l.h;_<0&&l.bot&&(_*=1-l.bot),_>0&&l.top&&(_*=1+l.top*(1-Math.abs(f))),n.push(p+(l.x||0),_+l.y,l.z)}}for(let l=0;l<s.length-1;l++)for(let c=0;c<r;c++){const h=l*r+c,u=l*r+(c+1)%r,f=(l+1)*r+c,d=(l+1)*r+(c+1)%r;i.push(h,f,u,u,f,d)}if(e.caps!==!1){const l=(c,h)=>{const u=s[c],f=n.length/3;n.push(u.x||0,u.y,u.z);for(let d=0;d<r;d++){const p=c*r+d,_=c*r+(d+1)%r;h?i.push(f,p,_):i.push(f,_,p)}};l(0,s[0].z<s[s.length-1].z),l(s.length-1,!(s[0].z<s[s.length-1].z))}const a=new _e;return a.setAttribute("position",new Xt(n,3)),a.setIndex(i),a.computeVertexNormals(),a}function Wi(s,t=4){const e=[],n=Object.keys(s[0]),i=r=>s[Math.max(0,Math.min(s.length-1,r))];for(let r=0;r<s.length-1;r++)for(let o=0;o<t;o++){const a=o/t,l={};for(const c of n){const h=i(r-1)[c]??s[r][c],u=s[r][c],f=i(r+1)[c]??u,d=i(r+2)[c]??f,p=a*a,_=p*a;l[c]=.5*(2*u+(-h+f)*a+(2*h-5*u+4*f-d)*p+(-h+3*u-3*f+d)*_)}e.push(l)}return e.push({...s[s.length-1]}),e}function hf(s,t=32){return new yh(s.map(([e,n])=>new ht(e,n)),t)}function Ei(s,t,e=40,n=8,i=!1){const r=new xh(s.map(o=>new P(...o)),i);return new Sh(r,e,t,n,i)}function kr(s,t,e=.01,n=12,i=[]){const r=new mi;s.forEach(([a,l],c)=>c?r.lineTo(a,l):r.moveTo(a,l));for(const a of i){const l=new _a;a.forEach(([c,h],u)=>u?l.lineTo(c,h):l.moveTo(c,h)),r.holes.push(l)}const o=new Ni(r,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:3,curveSegments:n});return o.translate(0,0,-t/2),o.computeVertexNormals(),o}function Hr(s,t,e=.01,n=16){const i=new Ni(s,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e*.8,bevelSegments:3,curveSegments:n});return i.translate(0,0,-t/2),i.computeVertexNormals(),i}function at(s,t,e,n,i,r){const o=new St(s,t);return n&&o.position.set(...n),i&&o.rotation.set(...i),r&&(typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r)),o.castShadow=!0,o.receiveShadow=!0,e&&e.add(o),o}const Vi=(s,t=.85,e=0,n=0)=>{const i=new le({color:s,roughness:t,metalness:e});return i.userData.detail=n,i},Xo=(s,t=2.5)=>new le({color:0,emissive:s,emissiveIntensity:t}),Jt={stone:Vi(6972528,.85,0,1),stoneDark:Vi(4341064,.9,0,1),roof:Vi(2762547,.7,.15,2),roofCopper:Vi(3099208,.6,.4,2),iron:Vi(1578524,.45,.7),gold:Vi(16762976,.3,1),wood:Vi(2759188,.8),plaster:Vi(4866120,.9,0,1),warm:Xo(16752704,2.4),crimson:Xo(16719936,2.6),purple:Xo(10502399,2.2),candle:Xo(16765056,3)};function uf(s,t,e){const n=new mi;n.moveTo(-s/2,0),n.lineTo(s/2,0),n.lineTo(0,e),n.closePath();const i=new Ni(n,{depth:t,bevelEnabled:!1});return i.translate(0,0,-t/2),i}function Vr(s,t,e=0){const n=new mi;return n.moveTo(-s/2,0),n.lineTo(-s/2,t*.55),n.quadraticCurveTo(-s/2,t*.95,0,t),n.quadraticCurveTo(s/2,t*.95,s/2,t*.55),n.lineTo(s/2,0),n.closePath(),n}function Wl(s,t,e=8){return new wn(s,t,e,1)}function oa(s,t,e,n,i=1){at(new ne(.9*i,2.2*i,.9*i),Jt.stone,s,[t,e+1.1*i,n]),at(Wl(.62*i,3.2*i,4),Jt.stone,s,[t,e+2.2*i+1.6*i,n],[0,Math.PI/4,0]),at(new Xe(.16*i,6,4),Jt.gold,s,[t,e+5.5*i,n])}function PM(){const s=new se,t=[],e=(n,i,r,o,a,l,c=0)=>t.push({tex:n,w:i,h:r,pos:[o,a,l],ry:c});at(new ne(22,26,64),Jt.stone,s,[0,13,-32]),at(uf(23.5,64.5,14),Jt.roof,s,[0,26,-32]);for(const n of[-1,1]){at(new ne(8,14,60),Jt.stone,s,[n*15,7,-32]),at(new ne(9,.8,61),Jt.roof,s,[n*15.2,15.3,-32],[0,0,n*-.38]);for(let i=0;i<7;i++){const r=-6-i*8.6;at(new ne(2,18,2.6),Jt.stone,s,[n*20,9,r]),oa(s,n*20,18,r,.8),at(Ei([[n*20,15,r],[n*17,21,r],[n*13.5,23.5,r],[n*11,24,r]],.55,10,5),Jt.stone,s),i<6&&(e(null,2.4,6.5,n*19.05,6.5,r-4.3,n*Math.PI/2),e(null,2.2,7,n*11.05,19,r-4.3,n*Math.PI/2))}}at(new Ae(11,11,26,16,1,!1,Math.PI/2,Math.PI),Jt.stone,s,[0,13,-64]),at(new wn(11.6,12,16,1,!1,Math.PI/2,Math.PI),Jt.roof,s,[0,32,-64]),at(new Ae(4.2,4.6,10,8),Jt.stone,s,[0,37,-40]),at(Wl(4.4,36,8),Jt.roofCopper,s,[0,60,-40],[0,Math.PI/8,0]),at(new Xe(.6,8,6),Jt.gold,s,[0,78.4,-40]),at(new ne(24,34,6),Jt.stone,s,[0,17,1]),at(uf(24,6,10),Jt.stone,s,[0,34,1]),oa(s,0,43.5,1,1);for(let n=0;n<4;n++)at(Hr(Vr(9-n*1.3,13-n*1.4),.9,.1,8),n%2?Jt.stoneDark:Jt.stone,s,[0,0,4.1+.25-n*.5]);at(new Mh(Vr(4.8,8.4)),Jt.warm,s,[0,0,2.6]),at(new on(6.3,.7,8,40),Jt.stone,s,[0,22,4.2]),e("rose",12.4,12.4,0,22,4.1,0);for(let n=-4;n<=4;n++)at(Hr(Vr(1.6,3.2),.6,.05,6),Jt.stoneDark,s,[n*2.3,30.5,4.1]);for(const n of[-1,1]){const i=n*15.5;at(new ne(11,46,11),Jt.stone,s,[i,23,0]);for(const[r,o]of[[-5.5,5.5],[5.5,5.5],[-5.5,-5.5],[5.5,-5.5]])at(new ne(1.8,46,1.8),Jt.stone,s,[i+r,23,o]),oa(s,i+r,46,o,1.1);for(const[r,o,a]of[[0,5.55,0],[n*5.55,0,n*Math.PI/2]])e(null,2.4,9,i+r,37,o,a),e(null,2,6,i+r+0,22,o+0,a);at(new Ae(4.6,5.4,4,8),Jt.stone,s,[i,48,0],[0,Math.PI/8,0]),at(Wl(5.2,30,8),Jt.roof,s,[i,65,0],[0,Math.PI/8,0]),at(new Xe(.55,8,6),Jt.gold,s,[i,80.3,0]),at(new ne(.25,3.2,.25),Jt.gold,s,[i,82,0]),at(new ne(1.6,.25,.25),Jt.gold,s,[i,82.5,0])}for(let n=0;n<4;n++)at(new ne(30-n*2,.5,4-n*.6),Jt.stoneDark,s,[0,.25+n*.5,6+1.8-n*.6]);return{group:s,glass:t}}function IM(s,t){const e=new se,n=new je({map:ef(64,160,"#ff7a3c"),color:new Bt(2.2,1.6,1.4),fog:!0}),i=new je({map:ef(64,160,"#ff2448"),color:new Bt(2.2,1.4,1.6),fog:!0}),r=new je({map:Gy(),color:new Bt(2.4,2,2.2),fog:!0});let o=0;for(const a of s){const l=new St(new ke(a.w,a.h),a.tex==="rose"?r:o++%3?n:i);a.tex==="rose"&&(l.geometry=new ps(a.w/2,40)),l.position.set(...a.pos),l.rotation.y=a.ry,l.position.applyMatrix4(t),l.rotation.y+=Math.atan2(t.elements[8],t.elements[10]),e.add(l)}return e}function ff(s,t){const e=new se,n=s/2+1.6;for(const d of[-1,1])at(new ne(2.4,13,2.4),Jt.stone,e,[d*n,6.5,0]),at(new ne(3.2,1.2,3.2),Jt.stoneDark,e,[d*n,.6,0]),oa(e,d*n,13,0,1),at(new ne(.2,.2,1.4),Jt.iron,e,[d*(n-1.3),8,.9]),at(new ne(.6,.9,.6),Jt.warm,e,[d*(n-1.3),7.4,1.5]);const i=Vr(n*2+2.4,17),r=Vr(n*2-2.4,15);i.holes.push(new _a(r.getPoints(24))),at(new Ni(i,{depth:1.6,bevelEnabled:!1,curveSegments:24}),Jt.stone,e,[0,0,-.8]);const o=r.getPoints(40).filter(d=>d.y>8).map(d=>[d.x,d.y+.15,.9]);o.length>2&&at(Ei(o,.12,60,5),Jt.crimson,e);const a=document.createElement("canvas");a.width=1024,a.height=192;const l=a.getContext("2d"),c=l.createLinearGradient(0,0,0,192);c.addColorStop(0,"#2a0712"),c.addColorStop(1,"#12030a"),l.fillStyle=c,l.fillRect(0,0,1024,192),l.fillStyle="#ff2d55",l.fillRect(0,0,1024,8),l.fillRect(0,184,1024,8);for(let d=0;d<32;d++)l.fillStyle=d%2?"#f2e6d8":"#111",l.fillRect(d*32,150,32,16),l.fillStyle=d%2?"#111":"#f2e6d8",l.fillRect(d*32,166,32,16);l.font="600 92px Cinzel, Georgia, serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle="#ffe9ee",l.shadowColor="#ff2d55",l.shadowBlur=24,l.fillText(t,512,78);const h=new di(a);h.colorSpace=Ie,h.anisotropy=8;const u=new St(new ke(n*1.5,n*1.5*192/1024),new le({map:h,emissive:16777215,emissiveMap:h,emissiveIntensity:.55,roughness:.8,side:Ge}));u.position.set(0,11.2,.95),e.add(u);const f=u.clone();return f.rotation.y=Math.PI,f.position.z=-.95,e.add(f),e}function LM(){const s=new se;return at(new Ae(.32,.42,.6,8),Jt.iron,s,[0,.3,0]),at(new Ae(.09,.13,5.4,8),Jt.iron,s,[0,3.2,0]),at(new on(.5,.05,5,16,Math.PI),Jt.iron,s,[.5,5.6,0],[0,0,0]),at(new Ae(.02,.02,.5,4),Jt.iron,s,[1,5.35,0]),at(new Ae(.34,.22,.14,6),Jt.iron,s,[1,5.05,0]),at(new Ae(.26,.2,.62,6),Jt.warm,s,[1,4.66,0]),at(new wn(.38,.4,6),Jt.iron,s,[1,5.3,0]),at(new Ae(.16,.24,.12,6),Jt.iron,s,[1,4.3,0]),s.userData.light=new P(1,4.66,0),s}function DM(s=16){const t=new se;at(new Ae(3.4,3.8,s,10),Jt.stone,t,[0,s/2,0]);for(let e=0;e<10;e++){const n=e/10*Math.PI*2;at(new ne(1.2,1.4,1),Jt.stone,t,[Math.cos(n)*3.6,s+.7,Math.sin(n)*3.6],[0,-n,0])}return at(new wn(4,7,10),Jt.roof,t,[0,s+4.5,0]),at(new ne(.9,2,.3),Jt.warm,t,[0,s*.65,3.6]),t}function NM(){const s=document.createElement("canvas");s.width=128,s.height=320;const t=s.getContext("2d");t.fillStyle="#7a0a1e",t.fillRect(0,0,128,320),t.beginPath(),t.moveTo(0,280),t.lineTo(64,320),t.lineTo(128,280),t.lineTo(128,330),t.lineTo(0,330),t.closePath(),t.globalCompositeOperation="destination-out",t.fill(),t.globalCompositeOperation="source-over",t.fillStyle="#ffd27a",t.fillRect(0,0,128,10),t.fillRect(8,0,6,280),t.fillRect(114,0,6,280),t.fillStyle="#120308",t.translate(64,140),t.beginPath(),t.moveTo(0,-12),t.bezierCurveTo(-20,-30,-44,-24,-54,-6),t.quadraticCurveTo(-40,-8,-36,6),t.quadraticCurveTo(-26,-2,-18,8),t.quadraticCurveTo(-8,4,0,22),t.quadraticCurveTo(8,4,18,8),t.quadraticCurveTo(26,-2,36,6),t.quadraticCurveTo(40,-8,54,-6),t.bezierCurveTo(44,-24,20,-30,0,-12),t.fill();const e=new di(s);return e.colorSpace=Ie,e}const hn=(s,t=.85,e=0,n=0)=>{const i=new le({color:s,roughness:t,metalness:e});return i.userData.detail=n,i},qo=(s,t)=>new le({color:0,emissive:s,emissiveIntensity:t}),jt={stone:hn(6248807,.9,0,1),trim:hn(8090754,.85,0,1),dark:hn(3880514,.9,0,1),plaster:[hn(9076082,.95),hn(7169136,.95),hn(8020578,.95),hn(6183528,.95),hn(8747624,.95)],timber:hn(2233615,.8),timber2:hn(3087636,.75),roof:[hn(2827826,.7,.1,2),hn(3810856,.7,.1,2),hn(2437178,.65,.15,2)],iron:hn(1315352,.4,.8),pot:hn(5911592,.85),glassDark:hn(856088,.15,.5),warm:qo(16754250,2),warm2:qo(16760944,1.8),crimson:qo(16724048,2.2),lantern:qo(16765562,3.2)};function $t(s,t,e,n,i,r,o,a,l=0,c=0,h=0){const u=new St(new ne(t,e,n),i);return u.position.set(r,o,a),u.rotation.set(l,c,h),s.add(u),u}function Zn(s,t,e,n,i,r,o,a,l=.16){const c=n-t,h=i-e,u=Math.hypot(c,h);return $t(s,u+o*.3,o,l,a,(t+n)/2,(e+i)/2,r,0,0,Math.atan2(h,c))}function UM(s,t){const e=new mi;return e.moveTo(-s/2,0),e.lineTo(-s/2,t-s*.55),e.quadraticCurveTo(-s/2,t-s*.08,0,t),e.quadraticCurveTo(s/2,t-s*.08,s/2,t-s*.55),e.lineTo(s/2,0),e.closePath(),e}function jo(s,t,e,n,i,r,o,a){const l=new Ni(UM(t,e),{depth:n,bevelEnabled:!1,curveSegments:5}),c=new St(l,i);return c.position.set(r,o,a),s.add(c),c}function Cc(s,t,e,n,i,r,o,a,l=0){const c=new mi;c.moveTo(-t/2,0),c.lineTo(t/2,0),c.lineTo(0,e),c.closePath();const h=new St(new Ni(c,{depth:n,bevelEnabled:!1}),i);return h.position.set(r,o,a),h.rotation.y=l,s.add(h),h}function Hs(s,t,e,n,i,r,o,a,l={}){const c=jt.timber2;if($t(s,r,o,.06,a?t()<.15?jt.crimson:t()<.5?jt.warm:jt.warm2:jt.glassDark,e,n,i-.02),$t(s,r+.2,.12,.14,c,e,n+o/2+.04,i),$t(s,r+.26,.12,.22,c,e,n-o/2-.05,i+.03),$t(s,.1,o+.1,.14,c,e-r/2-.04,n,i),$t(s,.1,o+.1,.14,c,e+r/2+.04,n,i),$t(s,.06,o,.1,c,e,n,i+.01),$t(s,r,.06,.1,c,e,n+o*.12,i+.01),l.shutters)for(const h of[-1,1]){const u=$t(s,r*.52,o*1.02,.06,l.shutterMat||c,e+h*(r/2+r*.3),n,i+.12,0,h*.35,0);$t(s,r*.5,.05,.08,c,u.position.x,n+o*.25,i+.15,0,h*.35,0),$t(s,r*.5,.05,.08,c,u.position.x,n-o*.25,i+.15,0,h*.35,0)}if(l.box){$t(s,r+.3,.28,.32,jt.timber,e,n-o/2-.26,i+.2);for(let h=0;h<4;h++)$t(s,.14,.16,.14,h%2?jt.crimson:jt.dark,e-r/2+.1+h*(r/3.2),n-o/2-.06,i+.2)}}function Pc(s,t,e,n,i,r,o,a=0,l=.45){const c=Math.atan2(r,i),h=Math.hypot(i+l,r+l*Math.tan(c)),u=.26;for(const f of[-1,1]){const d=f*(i+l)/2-f*0,p=n+r/2-l*Math.tan(c)/2+u*.5;e==="z"?$t(s,h,u,o,t,d*1,p,a,0,0,-f*c):$t(s,o,u,h,t,0,p,a+d,f*c,0,0)}return e==="z"?$t(s,.32,.3,o+.05,jt.dark,0,n+r+.16,a):$t(s,o+.05,.3,.32,jt.dark,0,n+r+.16,a),c}function Ic(s,t,e,n,i,r){const o=r-i;$t(s,.95,o,.75,jt.stone,e,i+o/2,n),$t(s,1.15,.18,.95,jt.trim,e,r+.09,n),$t(s,1.05,.12,.85,jt.dark,e,r-.35,n);const a=1+(t()<.6?1:0);for(let l=0;l<a;l++){const c=new St(new Ae(.13,.17,.55,8),jt.pot);c.position.set(e+(a>1?(l-.5)*.42:0),r+.45,n),s.add(c)}}function df(s,t,e,n){$t(s,.08,.9,.08,jt.iron,t,e+.45,n);const i=new St(new wn(.12,.35,4),jt.iron);i.position.set(t,e+1,n),s.add(i);const r=new St(new io(.11),jt.iron);r.position.set(t,e+.6,n),s.add(r)}function pf(s,t=8,e=9,n=9){const i=new se;t=Math.max(6.5,t);const r=jt.plaster[Math.floor(s()*jt.plaster.length)],o=jt.roof[Math.floor(s()*jt.roof.length)],a=3.5,l=n>11?2:1,c=(n-a)/l,h=.55,u=e/2,f=e/2+h;$t(i,t+.3,.45,e+.3,jt.dark,0,.22,0),$t(i,t,a,e,jt.stone,0,a/2,0);for(const S of[-1,1])for(let T=0;T<4;T++)$t(i,.5+T%2*.25,.7,.1,jt.trim,S*(t/2-.3-T%2*.12),.75+T*.82,u+.03);const d=(s()-.5)*t*.25;jo(i,1.9,2.95,.12,jt.trim,d,.45,u-.02),jo(i,1.45,2.6,.1,jt.timber,d,.45,u+.02);for(const S of[1.1,2])$t(i,1.2,.07,.06,jt.iron,d,S,u+.13);$t(i,.14,.14,.06,jt.iron,d+.42,1.55,u+.14),$t(i,2.2,.22,.7,jt.dark,d,.11,u+.35);{const S=d+1.35;$t(i,.06,.06,.45,jt.iron,S,2.75,u+.22);const T=$t(i,.22,.32,.22,jt.lantern,S,2.5,u+.42);T.userData.glow=!0;const C=new St(new wn(.2,.2,4),jt.iron);C.position.set(S,2.76,u+.42),C.rotation.y=Math.PI/4,i.add(C),$t(i,.26,.04,.26,jt.iron,S,2.33,u+.42)}for(const S of[-1,1]){const T=S*t*.3+d*.3;if(Math.abs(T-d)<1.8)continue;const C=s()<.75;jo(i,1.6,2.2,.1,jt.trim,T,.9,u-.01),jo(i,1.25,1.9,.06,C?s()<.2?jt.crimson:jt.warm:jt.glassDark,T,1.05,u+.04);for(let y=-1;y<=1;y++)$t(i,.05,1.7,.05,jt.iron,T+y*.33,1.95,u+.12);$t(i,1.3,.05,.05,jt.iron,T,2,u+.12),$t(i,1.8,.16,.36,jt.trim,T,.93,u+.12)}$t(i,t+.7,.36,.36,jt.timber,0,a+.02,f-.08);for(let S=-t/2;S<=t/2+.01;S+=t/Math.round(t/.75))$t(i,.2,.2,h+.1,jt.timber,S,a-.24,u+h/2);$t(i,t+.5,n-a,e+h,r,0,a+(n-a)/2,h/2);const p=Math.max(2,Math.round(t/2.7)),_=(t+.5)/p,g=-(t+.5)/2,m=jt.timber,w=.2,x=f+.04,v=t>8.6&&s()<.45?Math.floor(p/2):-1;for(let S=0;S<l;S++){const T=a+S*c,C=T+c,y=T+.95;Zn(i,g,T+.14,-g,T+.14,x,.26,m),Zn(i,g,y,-g,y,x,w,m);for(let b=0;b<=p;b++)Zn(i,g+b*_,T,g+b*_,C,x,b===0||b===p?.3:.22,m);for(let b=0;b<p;b++){const R=g+b*_,F=R+_,z=(R+F)/2;if(Zn(i,R+.12,T+.25,F-.12,y-.08,x,.16,m),Zn(i,R+.12,y-.08,F-.12,T+.25,x,.16,m),b===v)continue;const B=Math.min(1.25,_*.48),H=Math.min(1.55,c-1.6);for(const G of[-1,1])Zn(i,z+G*(B/2+.1),y+.1,G>0?F-.1:R+.1,y+.1+(_/2-B/2)*.9,x,.14,m);Hs(i,s,z,y+.15+H/2,x+.02,B,H,s()<.62,{shutters:s()<.4,box:S===0&&s()<.25})}for(const b of[-1,1]){const R=b*((t+.5)/2+.04);for(const F of[-e/2,f-.1])$t(i,.16,c,.24,m,R,(T+C)/2,F);$t(i,.14,.2,e+h,m,R,y,h/2),$t(i,.14,.24,e+h,m,R,T+.14,h/2),FM(i,R,T,C,-e/2,f,m)}}if(v>=0){const S=g+(v+.5)*_,T=a+.5,C=Math.min(c-.7,2.4),y=.7;$t(i,_*.9,.25,y+.1,jt.timber,S,T,x+y/2),$t(i,_*.9,C,y,r,S,T+C/2+.12,x+y/2),Hs(i,s,S,T+C/2+.25,x+y+.02,_*.6,C*.62,!0,{});for(const R of[-1,1])$t(i,.18,C,.18,jt.timber,S+R*_*.45,T+C/2+.12,x+y);const b=new St(new wn(_*.68,1.1,4,1),o);b.position.set(S,T+C+.65,x+y/2),b.rotation.y=Math.PI/4,b.scale.set(1,1,(y+.4)/(_*.9)),i.add(b);for(const R of[-1,1])Zn(i,S+R*_*.35,T-.9,S+R*_*.35,T,x+.05,.18,jt.timber)}if(s()<.55){const S=(t+.5)/2,T=S*(1.25+s()*.4),C=e+h+.9,y=n;$t(i,t+.5,.3,e+h,jt.timber,0,y+.05,h/2),Cc(i,t+.5,T,.2,r,0,y,f-.2),Cc(i,t+.5,T,.2,r,0,y,-e/2),Pc(i,o,"z",y,S,T,C,h/2);const b=f+.04;Zn(i,0,y,0,y+T*.8,b,.22,m),Zn(i,-S*.55,y+T*.45,S*.55,y+T*.45,b,.2,m);for(const R of[-1,1])Zn(i,R*S*.9,y+.1,0,y+T*.45,b,.16,m),Zn(i,R*(S+.5),y-.3,0,y+T+.35,f+.5,.3,jt.timber2,.12);Hs(i,s,0,y+T*.22+.1,b+.03,.8,Math.min(1.1,T*.28),s()<.7,{}),Hs(i,s,-S*.5,y+T*.22,b+.03,.55,.8,s()<.5,{}),Hs(i,s,S*.5,y+T*.22,b+.03,.55,.8,s()<.5,{}),df(i,0,y+T+.3,f+.45),s()<.85&&Ic(i,s,(s()<.5?-1:1)*S*.45,-e*.15,y+T*.4,y+T+1+s()*.8)}else{const S=(e+h)/2,T=S*(1+s()*.35),C=t+1.4,y=n;$t(i,t+.5,.3,e+h,jt.timber,0,y+.05,h/2);for(const R of[-1,1])Cc(i,e+h,T,.2,r,R*((t+.5)/2-.1),y,-h/2*0,R*Math.PI/2).position.set(R*((t+.5)/2)-(R>0?.2:0),y,h/2);Pc(i,o,"x",y,S,T,C,h/2),$t(i,t+1.3,.22,.2,jt.timber2,0,y+.02,f+.48);const b=t>8?2:1;for(let R=0;R<b;R++){const F=b>1?(R-.5)*t*.45:0,z=h/2+S*.35,B=y+T*.35;$t(i,1.5,1.6,1.8,r,F,B+.8,z),Hs(i,s,F,B+.85,z+.92,.8,.95,s()<.7,{});for(const G of[-1,1])$t(i,.14,1.6,.14,m,F+G*.72,B+.8,z+.9);const H=new se;H.position.set(F,B+1.6,z),i.add(H),Pc(H,o,"z",0,.85,.75,2.1,0,.12),df(i,F,B+2.45,z+1)}s()<.9&&Ic(i,s,(s()<.5?-1:1)*t*.32,h/2-S*.2,y+T*.3,y+T+1+s()*.8),t>9&&s()<.5&&Ic(i,s,(s()<.5?-1:1)*t*.12,h/2+S*.1,y+T*.5,y+T+.8)}return i}function FM(s,t,e,n,i,r,o){const a=(i+r)/2,l=(r-i)/2,c=Math.hypot(l,n-e);for(const h of[-1,1]){const u=$t(s,.14,c,.16,o,t,(e+n)/2,a+h*l/2);u.rotation.x=h*Math.atan2(l,n-e)*.9}}function mf(s=1,{tiers:t=8,detail:e=1,nBase:n=11}={}){let i=s*9301+49297;const r=()=>(i=i*16807%2147483647)/2147483647,o=[],a=[],l=[],c=(B,H,G=.85,K=0)=>{o.push(B[0],B[1],B[2]),a.push(H[0],H[1],H[2]),l.push(G,0,0,K)},h=(B,H,G,K,X,rt,ot,dt)=>{c(B,K,ot,dt),c(H,X,ot,dt),c(G,rt,ot,dt)},u=(B,H,G,K,X,rt,ot,dt,Pt,zt)=>{h(B,H,G,X,rt,ot,Pt,zt),h(B,G,K,X,ot,dt,Pt,zt)},f=10,d=[.075,.05,.045],p=[.11,.075,.065],_=6;for(let B=0;B<_;B++){const H=B/_*Math.PI*2,G=(B+1)/_*Math.PI*2,K=(X,rt,ot)=>[Math.cos(X)*ot,rt,Math.sin(X)*ot];u(K(H,-.3,.32),K(H,f*.75,.06),K(G,f*.75,.06),K(G,-.3,.32),d,p,p,d,.95,1),u(K(H,-.3,.55),K(H,.5,.3),K(G,.5,.3),K(G,-.3,.55),d,d,d,d,.95,1)}const g=[.006,.016,.02],m=[.016,.034,.04],w=[.04,.066,.075],x=f*.16,v=f*.97;for(let B=0;B<t;B++){const H=B/(t-1),G=x+(v-x)*Math.pow(H,.92),K=(1-H)*2.7+.45+r()*.25,X=Math.max(4,Math.round((n-H*n*.45)*e)),rt=r()*Math.PI*2;for(let ot=0;ot<X;ot++){const dt=rt+ot/X*Math.PI*2+(r()-.5)*.4,Pt=K*(.8+r()*.4),zt=.32+r()*.2+(1-H)*.12,oe=Math.cos(dt),ce=Math.sin(dt),it=-ce,lt=oe,At=(r()-.5)*.25,Ut=[0,.45,1].map((N,ct)=>{const st=N*Pt,tt=G+At*N-zt*Pt*N*N+.12*Math.sin(Math.PI*N)*Pt*.3,nt=Pt*(ct===0?.1:ct===1?.34:.015),_t=Pt*(ct===2?0:.09),ut=[oe*st,tt,ce*st];return{L:[ut[0]+it*nt,tt-_t*.6,ut[2]+lt*nt],Rr:[ut[0]-it*nt,tt-_t*.6,ut[2]-lt*nt],T:[ut[0],tt+_t*.4,ut[2]],U:[ut[0],tt-_t*1.1,ut[2]]}}),It=.8+r()*.4,Gt=N=>[N[0]*It,N[1]*It,N[2]*It],ve=[Gt(g),Gt(m),Gt(w)];for(let N=0;N<2;N++){const ct=Ut[N],st=Ut[N+1],tt=ve[N],nt=ve[N+1];u(ct.L,ct.T,st.T,st.L,tt,tt,nt,nt,.9,0),u(ct.T,ct.Rr,st.Rr,st.T,tt,tt,nt,nt,.9,0)}}}{const G=x+.2,K=v-.3;for(let X=0;X<8;X++){const rt=X/8*Math.PI*2,ot=(X+1)/8*Math.PI*2;h([Math.cos(rt)*1.55,G,Math.sin(rt)*1.55],[0,K,0],[Math.cos(ot)*1.55,G,Math.sin(ot)*1.55],g,m,g,.95,0)}}for(let B=0;B<5;B++){const H=B/5*Math.PI*2,G=(B+1)/5*Math.PI*2;h([Math.cos(H)*.22,v-.2,Math.sin(H)*.22],[0,f*1.04,0],[Math.cos(G)*.22,v-.2,Math.sin(G)*.22],m,w,m,.9,0)}const M=new _e;M.setAttribute("position",new Xt(o,3)),M.setAttribute("color",new Xt(a,3)),M.setAttribute("pbr",new Xt(l,4));const S=M.attributes.position.array,T=M.attributes.color.array,C=M.attributes.pbr.array,y=new P,b=new P,R=new P,F=new P,z=new P;for(let B=0;B<S.length;B+=9){y.fromArray(S,B),b.fromArray(S,B+3),R.fromArray(S,B+6),F.subVectors(b,y).cross(R.clone().sub(y)),z.copy(y).add(b).add(R).multiplyScalar(1/3);const H=new P(z.x,0,z.z),K=T[B/3*3+1]<g[1]*.8&&C[B/3*4+3]===0?H.multiplyScalar(.3).add(new P(0,-1,0)):H.add(new P(0,.6,0));if(F.dot(K)<0)for(let X=0;X<3;X++){const rt=S[B+3+X];S[B+3+X]=S[B+6+X],S[B+6+X]=rt}}M.computeVertexNormals();{const B=M.attributes.normal.array,H=new P,G=new P;for(let K=0;K<S.length/3;K++){if(C[K*4+3]!==0)continue;const X=S[K*3+1];G.set(S[K*3],0,S[K*3+2]);const rt=G.length();G.multiplyScalar(1/Math.max(rt,.001)),H.set(B[K*3],B[K*3+1],B[K*3+2]),H.y<0&&H.negate(),H.multiplyScalar(.25).add(G.multiplyScalar(.75)).add(new P(0,.55+.25*(X/f),0)).normalize(),B[K*3]=H.x,B[K*3+1]=H.y,B[K*3+2]=H.z}}return M.computeBoundingBox(),{geo:M,size:M.boundingBox.getSize(new P),minY:M.boundingBox.min.y}}function OM(s){const t=new se,e=new $e({side:an,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uMoon:{value:s.clone().normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:["uniform float uTime; uniform vec3 uMoon; varying vec3 vDir;","float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }","float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }","float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*n(p); p*=2.03; a*=.5; } return v; }","void main(){"," vec3 d = normalize(vDir); float y = d.y;"," vec3 zen = vec3(0.012,0.010,0.035), mid = vec3(0.05,0.022,0.09), hor = vec3(0.30,0.06,0.13);"," vec3 c = mix(hor, mid, smoothstep(0.0, 0.25, y)); c = mix(c, zen, smoothstep(0.25, 0.9, y));"," if (y < 0.0) c = mix(hor*0.6, vec3(0.02,0.012,0.03), smoothstep(0.0,-0.2,y));"," float md = max(dot(d, uMoon), 0.0);"," c += vec3(0.55,0.07,0.12)*pow(md, 60.0)*1.2 + vec3(0.35,0.05,0.12)*pow(md, 6.0)*0.35 + vec3(0.12,0.02,0.06)*pow(md,2.0)*0.2;"," vec2 sp = d.xz/(abs(y)+0.25);"," float cl = fbm(sp*1.4 + vec2(uTime*0.012, uTime*0.004)); cl = smoothstep(0.48, 0.85, cl) * smoothstep(0.0, 0.18, y);"," vec3 cloudCol = mix(vec3(0.05,0.03,0.08), vec3(0.55,0.12,0.2), pow(md, 4.0));"," vec2 st = d.xz/(y+1.0)*420.0; float s = h(floor(st)); float tw = 0.6+0.4*sin(uTime*2.0 + s*60.0);"," float star = step(0.9965, s) * smoothstep(0.05, 0.3, y) * tw * (1.0-cl);"," c += vec3(0.9,0.85,1.0)*star*1.4;"," c = mix(c, cloudCol, cl*0.85);"," gl_FragColor = vec4(c, 1.0);","}"].join(`
`)}),n=new St(new Xe(1200,48,24),e);n.renderOrder=-10,n.frustumCulled=!1,t.add(n);const i=s.clone().normalize(),r=new au(new Nl({map:Vy(),fog:!1,depthWrite:!1,color:new Bt(1.6,1.25,1.25)}));r.scale.setScalar(150),r.position.copy(i).multiplyScalar(1e3),r.renderOrder=-9,t.add(r);const o=new au(new Nl({map:Dd("#ff3050"),fog:!1,depthWrite:!1,blending:Gn,opacity:.55}));return o.scale.setScalar(520),o.position.copy(i).multiplyScalar(1010),o.renderOrder=-9,t.add(o),t.userData.update=(a,l)=>{e.uniforms.uTime.value=a,t.position.copy(l)},t}const Yo=s=>new URL("assets/"+s,globalThis.__ASSET_BASE||document.baseURI).href;function BM({title:s,sub:t,tag:e,accent:n="#ff2448",accent2:i="#b24dff",imgUrl:r=null}){const o=document.createElement("canvas");o.width=768,o.height=384;const a=o.getContext("2d"),l=new di(o);l.colorSpace=Ie,l.anisotropy=4;const c=h=>{const u=a.createLinearGradient(0,0,768,384);u.addColorStop(0,"#0d0614"),u.addColorStop(.55,"#1b0a24"),u.addColorStop(1,"#2a0818"),a.fillStyle=u,a.fillRect(0,0,768,384),a.fillStyle="rgba(255,36,72,0.06)";for(let _=-384;_<768;_+=64)a.beginPath(),a.moveTo(_,0),a.lineTo(_+28,0),a.lineTo(_-160,384),a.lineTo(_-188,384),a.closePath(),a.fill();a.strokeStyle=n,a.lineWidth=8,a.strokeRect(12,12,744,360),a.strokeStyle="rgba(255,210,120,0.45)",a.lineWidth=2,a.strokeRect(24,24,720,336);let f=60,d=648;if(h){a.save(),a.beginPath(),a.rect(34,34,316,316),a.clip(),a.drawImage(h,34,34,316,316);const _=a.createLinearGradient(250,0,350,0);_.addColorStop(0,"rgba(13,6,20,0)"),_.addColorStop(1,"rgba(13,6,20,0.85)"),a.fillStyle=_,a.fillRect(34,34,316,316),a.restore(),a.strokeStyle=n,a.lineWidth=4,a.strokeRect(34,34,316,316),f=376,d=356}else a.save(),a.translate(150,192),a.fillStyle=n,a.beginPath(),a.moveTo(0,-24),a.lineTo(-10,-44),a.lineTo(-16,-18),a.bezierCurveTo(-50,-50,-98,-42,-130,-10),a.quadraticCurveTo(-104,-4,-96,18),a.quadraticCurveTo(-78,2,-58,16),a.quadraticCurveTo(-46,0,-32,20),a.quadraticCurveTo(-18,8,0,42),a.quadraticCurveTo(18,8,32,20),a.quadraticCurveTo(46,0,58,16),a.quadraticCurveTo(78,2,96,18),a.quadraticCurveTo(104,-4,130,-10),a.bezierCurveTo(98,-42,50,-50,16,-18),a.lineTo(10,-44),a.closePath(),a.fill(),a.restore(),f=300,d=420;a.fillStyle=n,a.fillRect(f,58,Math.min(240,d),34),a.fillStyle="#fff5f8",a.font="800 18px Inter, system-ui, sans-serif",a.textBaseline="middle",a.fillText(e,f+12,75,d-24),a.fillStyle="#ffffff",a.shadowColor=n,a.shadowBlur=18,a.font="900 50px Cinzel, Georgia, serif",a.fillText(s,f,165,d),a.shadowBlur=0;const p=a.createLinearGradient(f,0,f+d,0);p.addColorStop(0,n),p.addColorStop(1,i),a.fillStyle=p,a.fillRect(f,208,d*.85,5),a.fillStyle="#e8d8f0",a.font="700 26px Inter, system-ui, sans-serif",a.fillText(t,f,256,d),a.fillStyle="#ffd27a",a.font="600 19px Inter, system-ui, sans-serif",a.fillText("★  CRIMSON CATHEDRAL GP  ★",f,318,d),l.needsUpdate=!0};if(c(null),r){const h=new Image;h.crossOrigin="anonymous",h.onload=()=>c(h),h.src=r}return l}function Lc(s,t="#b3122e"){const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d");n.fillStyle="#180610",n.fillRect(0,0,512,128),n.fillStyle=t,n.fillRect(0,10,512,108),n.fillStyle="#14050c",n.fillRect(0,22,512,84),n.strokeStyle="#ffd27a",n.lineWidth=3,n.strokeRect(10,26,492,76),n.fillStyle="#fff5f8",n.font="900 40px Cinzel, Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.shadowColor="#ff2448",n.shadowBlur=12,n.fillText(s,256,65,468);const i=new di(e);return i.colorSpace=Ie,i.anisotropy=4,i}function zM(s,t,e="medium"){const n=new se,i=s.N,r=s.W,o=s.wall,a=(R,F=0)=>{const z=(Math.floor(R*i)%i+i)%i,B=s.pos(z*s.ds,F);return{i:z,x:B.x,y:s.height(z,0,F),z:B.z,h:s.heading(z)}},l=new le({color:1446428,roughness:.45,metalness:.78}),c=new le({color:4998484,roughness:.88,metalness:.05}),h=new le({color:16764768,roughness:.25,metalness:.92,emissive:3809792,emissiveIntensity:.35}),u=new le({color:0,emissive:16720968,emissiveIntensity:2.6}),f=new le({color:0,emissive:11685375,emissiveIntensity:2.3}),d=new le({color:0,emissive:16754760,emissiveIntensity:2.6}),p=[],_=[{u:.085,side:1,title:"EVE",sub:"eve-gothic.github.io",tag:"OFFICIAL SITE",accent:"#ff2448",accent2:"#b24dff",imgUrl:Yo("img/posters/eve_noir.webp")},{u:.195,side:-1,title:"VELVET REBELLION",sub:"SOVEREIGN · LIVE TOUR",tag:"NEW ALBUM",accent:"#d61c4e",accent2:"#ff7096",imgUrl:Yo("img/posters/eve_guitar.webp")},{u:.355,side:1,title:"EVE PODCAST",sub:"CALL EVE · NIGHT STORIES",tag:"LISTEN NOW",accent:"#b24dff",accent2:"#ff2448",imgUrl:Yo("img/posters/eve_mic.webp")},{u:.515,side:-1,title:"NOCTURNE",sub:"GOTHIC RACING EDITION",tag:"EVE KART GP",accent:"#ff2448",accent2:"#ffd27a",imgUrl:null},{u:.845,side:1,title:"CAFÉ NOCTURNE",sub:"BLACK COFFEE & CINNAMON",tag:"OPEN ALL NIGHT",accent:"#ff9a3c",accent2:"#ff2448",imgUrl:null},{u:.945,side:-1,title:"EVE",sub:"@EveGothicAI · IG · FB · X",tag:"FOLLOW EVE",accent:"#ff2448",accent2:"#b24dff",imgUrl:Yo("img/posters/eve_noir.webp")}],g=new Ae(.18,.22,6.2,8),m=new wn(.28,.9,6),w=new ne(8.8,4.6,.35),x=new ke(8.2,4.1),v=new ne(8.9,.14,.42);for(const R of _){const F=a(R.u,R.side*(o+2.6)),z=new se;z.position.set(F.x,F.y-.15,F.z),z.rotation.y=F.h+Math.PI+R.side*.42;for(const dt of[-3.6,3.6]){const Pt=new St(g,l);Pt.position.set(dt,3.1,0),z.add(Pt);const zt=new St(m,h);zt.position.set(dt,6.65,0),z.add(zt)}const B=new St(w,l);B.position.set(0,4.5,0),z.add(B);const H=BM(R),G=new le({map:H,emissiveMap:H,emissive:16777215,emissiveIntensity:.72,roughness:.45,metalness:.05}),K=new St(x,G);K.position.set(0,4.5,.2),z.add(K);const X=new St(x,G);X.position.set(0,4.5,-.2),X.rotation.y=Math.PI,z.add(X);const rt=new St(v,R.accent==="#b24dff"?f:R.accent==="#ff9a3c"?d:u);rt.position.set(0,6.85,0),z.add(rt);const ot=new St(v,rt.material);ot.position.set(0,2.15,0),z.add(ot),n.add(z)}const M=r+2.6,S=9.2,T=e==="low"?5:7,C=new je({color:16720968,transparent:!0,opacity:.26,side:Ge,blending:Gn,depthWrite:!1}),y=new je({color:11685375,transparent:!0,opacity:.24,side:Ge,blending:Gn,depthWrite:!1});for(let R=0;R<T;R++){const F=.542+R/(T-1)*.072,z=a(F,0),B=new se;B.position.set(z.x,z.y-.2,z.z),B.rotation.y=z.h;for(const rt of[-1,1]){const ot=new St(new ne(1.6,S,1.8),c);ot.position.set(rt*(M/2),S/2,0),B.add(ot);const dt=new St(new ke(1.1,5.2),R%2===0?C:y);if(dt.position.set(rt*(M/2-.84),4.6,0),dt.rotation.y=rt>0?-Math.PI/2:Math.PI/2,B.add(dt),e!=="low"){const zt=new St(new ke(2.6,9.5),R%2===0?C:y);zt.position.set(rt*(M/2-2.8),3.6,0),zt.rotation.z=rt*.52,zt.rotation.y=Math.PI/2,B.add(zt)}const Pt=new St(new ne(M*.56,1.15,1.3),c);Pt.position.set(rt*(M*.25),S+1.15,0),Pt.rotation.z=rt*-.32,B.add(Pt)}const H=new St(new io(.65,0),u);H.position.set(0,S+2.4,0),B.add(H);const G=new St(new Ae(.06,.06,2.2,6),l);G.position.set(0,S+.9,0),B.add(G);const K=new St(new on(.9,.08,6,16),l);K.position.set(0,S-.2,0),K.rotation.x=Math.PI/2,B.add(K);const X=new St(new Xe(.32,8,6),d);X.position.set(0,S-.2,0),B.add(X),n.add(B)}{const R=a(.415,-(o+10.5)),F=new se;F.position.set(R.x,R.y-.3,R.z),F.rotation.y=R.h+Math.PI*.52;const z=new St(new ne(18,1.8,10),c);z.position.set(0,.9,0),F.add(z);const B=new St(new ne(18.1,.22,.22),u);B.position.set(0,1.8,5.05),F.add(B);for(const ot of[-8.2,8.2]){const dt=new St(new ne(.7,10.5,.7),l);dt.position.set(ot,6.2,3.8),F.add(dt);const Pt=new St(new ne(2.4,5.2,2.2),new le({color:1051668,roughness:.7}));Pt.position.set(ot*.85,4.4,1.8),F.add(Pt);for(const zt of[3.2,5.2]){const oe=new St(new on(.65,.09,6,16),f);oe.position.set(ot*.85,zt,2.95),F.add(oe)}}const H=new St(new ne(17.4,.7,.7),l);H.position.set(0,11.2,3.8),F.add(H);const G=Lc("VELVET REBELLION","#a60e2a"),K=new St(new ke(14.5,3.4),new le({map:G,emissiveMap:G,emissive:16777215,emissiveIntensity:.85,roughness:.4}));K.position.set(0,10.8,4.25),F.add(K);const X=new wn(3.2,22,12,1,!0);X.translate(0,-11,0);const rt=[];for(let ot=0;ot<4;ot++){const dt=new St(X,new je({color:ot%2===0?16720968:11685375,transparent:!0,opacity:.14,side:Ge,blending:Gn,depthWrite:!1}));dt.position.set(-5.4+ot*3.6,11,3.8),F.add(dt),rt.push({mesh:dt,phase:ot*1.4,dir:ot%2===0?1:-1})}p.push(ot=>{for(const dt of rt)dt.mesh.rotation.z=Math.sin(ot*1.3+dt.phase)*.55*dt.dir,dt.mesh.rotation.x=-.38+Math.cos(ot*.9+dt.phase)*.22}),n.add(F)}{const R=a(.965,o+6.5),F=new se;F.position.set(R.x,R.y-.2,R.z),F.rotation.y=R.h-Math.PI/2;const z=new St(new ne(11,6.2,6.5),new le({color:2497060,roughness:.85}));z.position.set(0,3.1,-1.5),F.add(z);for(const K of[-3.2,0,3.2]){const X=new St(new ke(2.2,2.4),d);X.position.set(K,2.4,1.78),F.add(X)}const B=new St(new ne(11.2,.35,3.2),new le({color:9309990,roughness:.6}));B.position.set(0,4.1,3),B.rotation.x=.22,F.add(B);const H=Lc("CAFÉ NOCTURNE","#7a3410"),G=new St(new ke(9.6,2.1),new le({map:H,emissiveMap:H,emissive:16777215,emissiveIntensity:.9}));G.position.set(0,5.5,1.82),F.add(G);for(const K of[-3.6,0,3.6]){const X=new St(new Ae(.65,.14,.95,10),l);X.position.set(K,.48,3.4),F.add(X);const rt=new St(new Xe(.16,6,6),d);rt.position.set(K,1.12,3.4),F.add(rt)}n.add(F)}if(t.jump){const R=a(t.jump.u+.008,0),F=new se;F.position.set(R.x,R.y+4.8,R.z),F.rotation.y=R.h;const z=new St(new on(4.6,.24,10,36),u),B=new St(new on(4,.12,8,32),h);F.add(z,B);for(let H=0;H<8;H++){const G=H/8*Math.PI*2,K=new St(new wn(.28,1.1,5),h);K.position.set(Math.cos(G)*5.05,Math.sin(G)*5.05,0),K.rotation.z=G-Math.PI/2,z.add(K)}p.push(H=>{z.rotation.z=H*.65,B.rotation.z=-H*.9}),n.add(F)}const b=[{u:.125,text:"GRAVEYARD SECTOR"},{u:.465,text:"CRIMSON RAMPARTS"},{u:.895,text:"FINAL STRETCH · EVE GP"}];for(const R of b){const F=a(R.u,0),z=new se;z.position.set(F.x,F.y-.15,F.z),z.rotation.y=F.h;for(const K of[-1,1]){const X=new St(new Ae(.22,.26,8.6,8),l);X.position.set(K*(r/2+1.1),4.3,0),z.add(X);const rt=new St(new Ae(.55,.28,.55,8),l);rt.position.set(K*(r/2+1.1),8.65,0),z.add(rt);const ot=new St(new io(.45,0),d);ot.position.set(K*(r/2+1.1),9.2,0),z.add(ot),p.push(dt=>{ot.scale.y=.85+Math.sin(dt*9+K)*.28,ot.rotation.y=dt*3})}const B=Lc(R.text,"#8e0f28"),H=new le({map:B,emissiveMap:B,emissive:16777215,emissiveIntensity:.55,side:Ge}),G=new St(new ke(r+1.2,2.2),H);G.position.set(0,7.2,0),z.add(G),n.add(z)}return{group:n,update(R){for(const F of p)F(R)}}}function kM(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}const is=(s,t,e)=>{const n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)};function HM(s){s.updateMatrixWorld(!0);const t=[];s.traverse(n=>{n.isMesh&&!n.material.map&&t.push(Ti(n,n.matrixWorld))});const e=lo(t,!1);return e.computeBoundingBox(),{geo:e}}const VM=(s,t)=>t.from<=t.to?s>=t.from&&s<t.to:s>=t.from||s<t.to;async function GM({track:s,def:t,renderer:e,scene:n,quality:i="medium",onProgress:r=()=>{}}){const o=kM(1234),a=new se;n.add(a);const l=s.N,c=s.f,h=s.W,u=s.wall,f=i==="low"?.55:i==="medium"?.8:1;Wy(zy(),ky());const d=L=>{const O=L/l;return(t.sections.find(U=>VM(O,U))||{type:"moor"}).type};if(t.jump){const L=Math.floor(t.jump.u*l),O=Math.floor(t.jump.len/s.ds);s.jumpRange=[L,L+O],s.jump=U=>{const k=U-L;if(k<0||k>O)return 0;const W=k/O;return t.jump.h*Math.pow(W,1.6)}}const p=[];let _=0,g=1;for(let L=0;L<l;L++){_+=s.ds;const O=d(L);if(_>=(O==="town"?19:O==="graveyard"?30:O==="forest"?46:O==="ramparts"?34:40)){if(_=0,g=-g,s.jumpRange&&L>s.jumpRange[0]-20&&L<s.jumpRange[1]+40)continue;const k=g*(h/2+3.1),W=s.pos(L*s.ds,k);p.push({x:W.x,y:W.y,z:W.z,h:s.heading(L),side:g,i:L,lx:W.x+s.rightX(L)*-g*1,lz:W.z+s.rightZ(L)*-g*1})}}const m=new Bt(1,.55,.25),w=(L,O,U)=>{let k=0,W=0,et=0;for(const xt of p){const kt=L-xt.lx,ye=O-xt.lz,ue=kt*kt+ye*ye;if(ue>240)continue;const fe=Math.pow(1-ue/240,2)*2.5;k+=m.r*fe,W+=m.g*fe,et+=m.b*fe}U[0]=k,U[1]=W,U[2]=et},x=By(i==="low"?256:512),v=Math.floor(l/2),M=(L,O,U,k,W,et,xt,kt=0,ye)=>{const ue=[],fe=[],be=[],De=[],fn=[0,0,0],dn=[];for(let nn=0;nn<=v;nn++){const sn=nn*2%l;dn.push(!ye||ye(sn));for(let Un=0;Un<=U;Un++){const xn=L+(O-L)*(Un/U),ni=c.x[sn]+s.rightX(sn)*xn,Yi=c.z[sn]+s.rightZ(sn)*xn,Fa=s.height(sn,0,xn)+kt;ue.push(ni,Fa,Yi),fe.push(xn*W,nn*2*s.ds*k),xt(ni,Yi,xn,sn,fn),be.push(fn[0],fn[1],fn[2])}}for(let nn=0;nn<v;nn++)if(!(!dn[nn]||!dn[nn+1]))for(let sn=0;sn<U;sn++){const Un=nn*(U+1)+sn,xn=Un+1,ni=Un+U+1,Yi=ni+1;O>L?De.push(Un,xn,ni,xn,Yi,ni):De.push(Un,ni,xn,xn,ni,Yi)}const en=new _e;en.setAttribute("position",new Xt(ue,3)),en.setAttribute("uv",new Xt(fe,2)),en.setAttribute("color",new Xt(be,3)),en.setIndex(De),en.computeVertexNormals();const Tn=new St(en,et);return Tn.receiveShadow=!0,a.add(Tn),Tn},S=new le({map:x.map,normalMap:x.normalMap,roughnessMap:x.roughnessMap,roughness:1,metalness:0,vertexColors:!0,envMapIntensity:.55});S.normalScale.set(1.1,1.1);const T=[0,0,0];M(-h/2,h/2,i==="low"?8:14,1/2.6,1/2.6,S,(L,O,U,k,W)=>{w(L,O,T);const xt=.42-is(h/2-1.5,h/2,Math.abs(U))*.25;W[0]=xt*.9+T[0],W[1]=xt*.9+T[1],W[2]=xt*1.06+T[2]});{const L=document.createElement("canvas");L.width=256,L.height=32;const O=L.getContext("2d");for(let xt=0;xt<16;xt++)for(let kt=0;kt<2;kt++)O.fillStyle=(xt+kt)%2?"#eee":"#111",O.fillRect(xt*16,kt*16,16,16);const U=new di(L);U.colorSpace=Ie;const k=Math.floor(t.startU*l),W=s.pos(k*s.ds,0),et=new St(new ke(h,2),new le({map:U,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3}));et.rotation.set(-Math.PI/2,0,0),et.rotation.z=s.heading(k)+Math.PI/2,et.position.set(W.x,W.y+.03,W.z),et.receiveShadow=!0,a.add(et),et.rotation.order="YXZ",et.rotation.set(-Math.PI/2,s.heading(k),0)}const C=new le({map:Hy(),roughness:.55,vertexColors:!0}),y=L=>Math.abs(c.k[L])>.012;for(const L of[-1,1])M(L*h/2,L*(h/2+1.4),2,1/4,1,C,(O,U,k,W,et)=>{w(O,U,T),et[0]=.75+T[0],et[1]=.75+T[1],et[2]=.75+T[2]},.04,y);const b=new le({map:tf(256,[34,30,30]),roughness:.95,vertexColors:!0});b.map.repeat.set(1,1);for(const L of[-1,1])M(L*h/2,L*(u+1.2),4,1/5,1/5,b,(O,U,k,W,et)=>{w(O,U,T),et[0]=.7+T[0],et[1]=.7+T[1],et[2]=.75+T[2]},-.02);r(.2),await new Promise(L=>setTimeout(L,0));const R=L=>{const O=[],U=[],k=[[0,-.6],[0,1],[.15,1.05],[.7,1.05],[.85,1],[.85,-.6]];for(let be=0;be<=v;be++){const De=be*2%l,dn=d(De)==="ramparts"&&L<0?4.2:1,en=s.height(De,0,L*(u+.4));for(const[Tn,nn]of k){const sn=L*(u+.4+Tn),Un=c.x[De]+s.rightX(De)*sn,xn=c.z[De]+s.rightZ(De)*sn;O.push(Un,en+(nn>0?nn*dn:nn),xn)}}const W=k.length;for(let be=0;be<v;be++)for(let De=0;De<W-1;De++){const fn=be*W+De,dn=fn+1,en=fn+W,Tn=en+1;L>0?U.push(fn,en,dn,dn,en,Tn):U.push(fn,dn,en,dn,Tn,en)}const et=new _e;et.setAttribute("position",new Xt(O,3)),et.setIndex(U);const xt=et.toNonIndexed();xt.computeVertexNormals();const kt=xt.attributes.position.count,ye=new Float32Array(kt*3),ue=new Float32Array(kt*4);for(let be=0;be<kt;be++){const De=xt.attributes.position.getX(be),fn=xt.attributes.position.getZ(be);w(De,fn,T),ye[be*3]=.17+T[0]*.55,ye[be*3+1]=.16+T[1]*.55,ye[be*3+2]=.2+T[2]*.55,ue[be*4]=.85,ue[be*4+3]=1}xt.setAttribute("color",new Se(ye,3)),xt.setAttribute("pbr",new Se(ue,4));const fe=new St(xt,Ah());fe.receiveShadow=!0,a.add(fe)};R(-1),R(1);const F=Array.from(c.x),z=Array.from(c.z),B=Math.min(...F)-320,H=Math.max(...F)+320,G=Math.min(...z)-320,K=Math.max(...z)+320,X=i==="low"?110:170,rt=Math.round(X*(K-G)/(H-B)),ot=[];for(let L=0;L<l;L+=6)ot.push(L);const dt=(L,O)=>Math.sin(L*.013+1.3)*Math.cos(O*.011)*.6+Math.sin(L*.031+O*.027)*.3+Math.sin(L*.07-O*.05)*.1,Pt=new ke(H-B,K-G,X,rt);Pt.rotateX(-Math.PI/2),Pt.translate((B+H)/2,0,(G+K)/2);const zt=Pt.attributes.position,oe=new Float32Array(zt.count*3);for(let L=0;L<zt.count;L++){const O=zt.getX(L),U=zt.getZ(L);let k=1e18,W=0;for(const be of ot){const De=(c.x[be]-O)**2+(c.z[be]-U)**2;De<k&&(k=De,W=be)}const et=Math.sqrt(k),xt=c.y[W]-.35,kt=is(u+4,u+70,et),ye=dt(O,U)*6+is(80,300,et)*(18+dt(U,O)*26),ue=Math.min(xt,0)+ye-1+(c.y[W]>4?-c.y[W]*.25*is(u,u+40,et):0);zt.setY(L,et<u+2?xt-.3:xt+(ue-xt)*kt),w(O,U,T);const fe=.5+.12*dt(O*3,U*3);oe[L*3]=fe*.9+T[0]*.6,oe[L*3+1]=fe*.95+T[1]*.6,oe[L*3+2]=fe*1.05+T[2]*.6}Pt.setAttribute("color",new Se(oe,3)),Pt.computeVertexNormals();const ce=tf(256,[30,36,28]);ce.repeat.set((H-B)/12,(K-G)/12);const it=new St(Pt,new le({map:ce,vertexColors:!0,roughness:.95}));it.receiveShadow=!0,a.add(it);const lt=(L,O)=>{let U=1e18,k=0;for(const ue of ot){const fe=(c.x[ue]-L)**2+(c.z[ue]-O)**2;fe<U&&(U=fe,k=ue)}const W=Math.sqrt(U),et=c.y[k]-.35,xt=is(u+4,u+70,W),kt=dt(L,O)*6+is(80,300,W)*(18+dt(O,L)*26),ye=Math.min(et,0)+kt-1+(c.y[k]>4?-c.y[k]*.25*is(u,u+40,W):0);return{y:W<u+2?et-.3:et+(ye-et)*xt,dist:W}};r(.35),await new Promise(L=>setTimeout(L,0));const At=new P(...t.moonDir).normalize(),Ut=OM(At);n.add(Ut),n.fog=new ch(1575970,i==="low"?.0042:.0036);const It=new Ad(6055080,1708054,.5);n.add(It);const Gt=new zl(13812991,1.55);if(Gt.position.copy(At).multiplyScalar(80),n.add(Gt),n.add(Gt.target),i!=="low"){Gt.castShadow=!0;const L=i==="high"?2048:1024;Gt.shadow.mapSize.set(L,L);const O=Gt.shadow.camera;O.left=-38,O.right=38,O.top=38,O.bottom=-38,O.near=1,O.far=200,Gt.shadow.bias=-6e-4,Gt.shadow.normalBias=.04}const ve=new zl(9067775,.6);ve.position.set(-At.x,.5,-At.z).multiplyScalar(60),n.add(ve);const N=new lf(160),ct=[],st=[],tt=(L,O,U,k=[1,.6,.3],W=1)=>{ct.push(L,O,U),st.push(k[0]*W,k[1]*W,k[2]*W)};{const L=t.cathedral,{group:O,glass:U}=PM(),k=lt(L.x,L.z).y,W=new Vt().compose(new P(L.x,k-.3,L.z),new tn().setFromEuler(new Nn(0,L.rot,0)),new P(1,1,1));O.updateMatrixWorld(!0),O.traverse(et=>{et.isMesh&&N.addGeo(Ti(et,et.matrixWorld),W)}),a.add(IM(U,W)),tt(L.x,k+22,L.z+5,[1,.25,.4],2.4);for(const et of[-1,1])tt(L.x+et*15.5,k+37,L.z+6,[1,.5,.25],1.2);tt(L.x,k+4,L.z+4,[1,.55,.25],2)}{const L=Math.floor(t.startU*l)-6,O=s.pos(L*s.ds,0),U=ff(h,"EVE · CRIMSON CATHEDRAL");U.position.set(O.x,s.height(L,0,0)-.1,O.z),U.rotation.y=s.heading(L),a.add(U),U.updateMatrixWorld(!0);const k=[];U.traverse(et=>{et.isMesh&&!et.material.map&&k.push(et)});for(const et of k)N.addGeo(Ti(et,et.matrixWorld),new Vt),et.parent.remove(et);const W=new P(s.rightX(L),0,s.rightZ(L));for(const et of[-1,1])tt(O.x+W.x*et*(h/2+.3),O.y+7.4,O.z+W.z*et*(h/2+.3),[1,.55,.25],1.6)}for(const L of t.gates||[]){const O=Math.floor(L*l),U=s.pos(O*s.ds,0),k=ff(h+2,"");k.scale.set(1,1.15,2.2),k.position.set(U.x,s.height(O,0,0)-.1,U.z),k.rotation.y=s.heading(O),k.updateMatrixWorld(!0),k.traverse(W=>{W.isMesh&&!W.material.map&&N.addGeo(Ti(W,W.matrixWorld),new Vt)});for(const W of[-1,1])for(const et of[-1,1]){const xt=s.pos((O+et*2)*s.ds,W*(h/2+.6));tt(xt.x,xt.y+7.4,xt.z,[1,.55,.25],1.4)}}const nt=HM(LM());for(const L of p){const O=L.h+(L.side>0?Math.PI/2:-Math.PI/2)+Math.PI;N.add(nt,L.x,L.y-.05,L.z,O+Math.PI,1),tt(L.lx,L.y+4.66,L.lz,[1,.58,.28],1.25)}r(.45),await new Promise(L=>setTimeout(L,0));const _t=L=>(O,U,k)=>[O*L,U*L,k*L],ut=L=>(O,U,k,W)=>{const et=(O+U+k)/3;return/wood|bark|trunk/i.test(W)?[et*.5,et*.38,et*.34]:[et*.22*L,et*.42*L,et*.4*L]},pt=(L,O,U)=>{const k=(L+O+U)/3;return[(k*.55+L*.25)*.6,(k*.5+O*.2)*.6,(k*.6+U*.3)*.62]},Yt={},Qt=L=>new URL("assets/kit/"+L,globalThis.__ASSET_BASE||document.baseURI).href,I=[["grave/gravestone-cross",{tint:pt}],["grave/gravestone-round",{tint:pt}],["grave/gravestone-decorative",{tint:pt}],["grave/gravestone-broken",{tint:pt}],["grave/gravestone-wide",{tint:pt}],["grave/gravestone-cross-large",{tint:pt}],["grave/crypt-large",{tint:(L,O,U)=>pt(L,O,U).map(k=>k*.55),detail:1}],["grave/crypt",{tint:(L,O,U)=>pt(L,O,U).map(k=>k*.55),detail:1}],["grave/iron-fence",{tint:_t(.35),rough:.5,metal:.6}],["grave/pine-crooked",{tint:ut(.9)}],["grave/pine-fall-crooked",{tint:(L,O,U)=>{const k=(L+O+U)/3;return[k*.35,k*.3,k*.3]}}],["grave/candle-multiple",{emissiveMatch:(L,O,U)=>L>.6&&O>.35&&U<.3}],["grave/lantern-candle",{emissiveMatch:(L,O,U)=>L>.6&&O>.35&&U<.3,tint:_t(.5)}],["grave/pillar-obelisk",{tint:pt}],["grave/cross-column",{tint:pt}],["grave/pumpkin-carved",{emissiveMatch:(L,O,U)=>L>.7&&O>.5&&U<.2}],["grave/rocks-tall",{tint:pt}],["grave/coffin-old",{tint:_t(.6)}],["grave/fire-basket",{emissiveMatch:(L,O,U)=>L>.6&&O>.25&&U<.2}],["nature/tree_pineTallA_detailed",{tint:(L,O,U)=>[L*.2,O*.27,U*.32]}],["nature/tree_pineTallC_detailed",{tint:(L,O,U)=>[L*.2,O*.27,U*.32]}],["nature/rock_tallA",{tint:pt}],["nature/rock_tallE",{tint:pt}],["nature/rock_largeC",{tint:pt}],["nature/stump_old",{tint:_t(.6)}],["nature/mushroom_redTall",{emissiveMatch:(L,O,U,k)=>/mushroom|red/i.test(k)&&L>.3&&O<.2}],["nature/plant_bushLarge",{tint:ut(1)}],["nature/log_large",{tint:_t(.6)}],["castle/tower-hexagon-base",{tint:pt,detail:1}],["castle/tower-hexagon-mid",{tint:pt,detail:1}],["castle/tower-hexagon-top",{tint:pt}],["castle/tower-hexagon-roof",{tint:(L,O,U)=>[L*.5,O*.15,U*.2]}],["castle/flag-banner-long",{tint:(L,O,U)=>[Math.max(L,.4)*.8,O*.15,U*.2]}]];let E=0;await Promise.all(I.map(async([L,O])=>{try{Yt[L.split("/")[1]]=await CM(Qt(L+".glb"),O)}catch(U){console.warn("prop",L,U)}r(.45+.3*(++E/I.length))}));{const L=i==="low"?.75:1,O=i==="low"?7:8;for(let U=0;U<3;U++)Yt["spruce"+U]=mf(11+U*7,{tiers:O,nBase:10,detail:L}),Yt["spruceLo"+U]=mf(11+U*7,{tiers:6,nBase:7,detail:L})}const Y=(L,O)=>O/Math.max(.01,L.size.y),Z=(L,O,U)=>{const k=s.project(L,O,-1);return Math.abs(k.d)>u+U},ft=new lf(160),$=(L,O,U,k,W=o()*Math.PI*2,et=.05)=>{L.startsWith("spruce")&&Z(O,U,22)&&(L=L.replace("spruce","spruceLo"));const xt=Yt[L];if(!xt)return!1;const kt=lt(O,U);return(L.startsWith("spruce")?ft:N).add(xt,O,kt.y-et,U,W,Y(xt,k)),!0},bt=(L,O)=>({x:c.x[L]+s.rightX(L)*O,z:c.z[L]+s.rightZ(L)*O});for(let L=0;L<l;L+=2){const O=d(L);for(const U of[-1,1])if(O==="graveyard"){if(o()<.42*f){const k=U*(u+2.5+o()*26),W=bt(L,k);Z(W.x,W.z,1.5)&&$(["gravestone-cross","gravestone-round","gravestone-decorative","gravestone-broken","gravestone-wide","gravestone-cross-large"][Math.floor(o()*6)],W.x,W.z,1.2+o()*.9,s.heading(L)+(o()-.5)*.6+(U>0?-Math.PI/2:Math.PI/2))}if(L%8===0){const k=bt(L,U*(u+1)),W=Yt["iron-fence"];W&&(lt(k.x,k.z),N.add(W,k.x,s.height(L,0,U*(u+1))+1,k.z,s.heading(L)+Math.PI/2,new P(s.ds*8/W.size.x*1.02,1.9,1.6)))}if(o()<.03*f){const k=bt(L,U*(u+12+o()*22));Z(k.x,k.z,6)&&$(o()<.5?"crypt-large":"crypt",k.x,k.z,6+o()*3,s.heading(L)+(U>0?-Math.PI/2:Math.PI/2))}if(o()<.05*f){const k=bt(L,U*(u+2+o()*10));if(Z(k.x,k.z,1)){$("candle-multiple",k.x,k.z,.6);const W=lt(k.x,k.z);tt(k.x,W.y+.5,k.z,[1,.6,.25],.5)}}if(o()<.06*f){const k=bt(L,U*(u+8+o()*40));Z(k.x,k.z,4)&&$(o()<.6?"pine-crooked":"pine-fall-crooked",k.x,k.z,9+o()*6)}if(o()<.012){const k=bt(L,U*(u+3+o()*6));if(Z(k.x,k.z,1)){$("pumpkin-carved",k.x,k.z,.9);const W=lt(k.x,k.z);tt(k.x,W.y+.5,k.z,[1,.5,.1],.7)}}if(o()<.02){const k=bt(L,U*(u+4+o()*20));Z(k.x,k.z,2)&&$(o()<.5?"pillar-obelisk":"cross-column",k.x,k.z,3+o()*2)}}else if(O==="forest"||O==="moor"){const k=O==="forest"?.55:.12;for(let W=0;W<2;W++)if(o()<k*f){const et=U*(u+2.5+Math.pow(o(),1.6)*60),xt=bt(L,et);Z(xt.x,xt.z,2)&&$(["spruce0","spruce1","spruce2","spruce0","pine-crooked","spruce1","spruce2"][Math.floor(o()*7)],xt.x,xt.z,10+o()*9)}if(o()<.08*f){const W=bt(L,U*(u+2+o()*18));Z(W.x,W.z,1.5)&&$(["rock_tallA","rock_tallE","rock_largeC","stump_old","log_large","plant_bushLarge"][Math.floor(o()*6)],W.x,W.z,1+o()*2.5)}if(O==="forest"&&o()<.05*f){const W=bt(L,U*(u+1.5+o()*6));if(Z(W.x,W.z,.8)){$("mushroom_redTall",W.x,W.z,.8+o()*.6);const et=lt(W.x,W.z);tt(W.x,et.y+.6,W.z,[.8,.2,1],.55)}}if(O==="moor"&&o()<.05*f){const W=bt(L,U*(u+3+o()*30));Z(W.x,W.z,1.5)&&$(["gravestone-broken","rocks-tall","gravestone-round"][Math.floor(o()*3)],W.x,W.z,1.2+o())}}else if(O==="town"){if(L%14===0&&o()<.92){const k=U*(u+8+o()*3),W=bt(L,k),et=t.cathedral;if(Math.hypot(W.x-et.x,W.z-(et.z-25))<62||!Z(W.x,W.z,4))continue;const xt=8+o()*6,kt=pf(o,8+o()*3,8+o()*3,xt),ye=lt(W.x,W.z);if(kt.position.set(W.x,ye.y-.2,W.z),kt.rotation.y=s.heading(L)+(U>0?-Math.PI/2:Math.PI/2),kt.updateMatrixWorld(!0),kt.traverse(ue=>{ue.isMesh&&N.addGeo(Ti(ue,ue.matrixWorld),new Vt)}),kt.traverse(ue=>{if(ue.isMesh&&ue.userData.glow){const fe=new P;ue.getWorldPosition(fe),tt(fe.x,fe.y,fe.z,[1,.55,.25],.55)}}),o()<.6*f){const ue=bt(L,U*(u+22+o()*6));if(Z(ue.x,ue.z,14)&&Math.hypot(ue.x-et.x,ue.z-(et.z-25))>62){const fe=pf(o,9,9,10+o()*6),be=lt(ue.x,ue.z);fe.position.set(ue.x,be.y-.2,ue.z),fe.rotation.y=kt.rotation.y,fe.updateMatrixWorld(!0),fe.traverse(De=>{De.isMesh&&N.addGeo(Ti(De,De.matrixWorld),new Vt)})}}}}else if(O==="ramparts"){if(U<0&&L%60===0){const k=bt(L,U*(u+4)),W=DM(14+o()*6),et=s.height(L,0,U*(u+1));W.position.set(k.x,et-1,k.z),W.rotation.y=s.heading(L),W.updateMatrixWorld(!0),W.traverse(xt=>{xt.isMesh&&N.addGeo(Ti(xt,xt.matrixWorld),new Vt)}),tt(k.x,et+9,k.z,[1,.55,.25],.9)}if(U<0&&L%4===0){const k=bt(L,U*(u+.8)),W=new ne(.85,1,s.ds*2.2),et=new St(W,Jt.stone);et.position.set(k.x,s.height(L,0,U*(u+.4))+4.4+.5,k.z),et.rotation.y=s.heading(L),et.updateMatrixWorld(!0),N.addGeo(Ti(et,et.matrixWorld),new Vt)}if(U>0&&o()<.08*f){const k=bt(L,U*(u+6+o()*40));Z(k.x,k.z,3)&&$(["spruce0","spruce1","spruce2","pine-crooked"][Math.floor(o()*4)],k.x,k.z,8+o()*8)}}}{const L=NM(),O=[];for(let U=0;U<l;U+=24){if(d(U)!=="ramparts")continue;const k=bt(U,-(u+0)),W=new ke(1.6,4),et=new Vt().compose(new P(k.x,s.height(U,0,-u)+2.6,k.z),new tn().setFromEuler(new Nn(0,s.heading(U)+Math.PI/2,0)),new P(1,1,1));W.applyMatrix4(et),O.push(W)}if(O.length){const U=new St(lo(O),new le({map:L,transparent:!0,alphaTest:.5,side:Ge,roughness:.9,emissive:3342344}));a.add(U)}}{const L=(B+H)/2,O=(G+K)/2,U=Math.max(H-B,K-G)*.75,k=new Ae(U,U,1,96,1,!0),W=k.attributes.position;for(let xt=0;xt<W.count;xt++)if(W.getY(xt)>0){const kt=Math.atan2(W.getZ(xt),W.getX(xt));W.setY(xt,40+55*Math.abs(Math.sin(kt*3.1))*(.5+.5*Math.sin(kt*7.3+1))+20*Math.sin(kt*17))}else W.setY(xt,-20);k.computeVertexNormals();const et=new St(k,new je({color:1182232,side:an,fog:!1}));et.position.set(L,0,O),et.renderOrder=-5,a.add(et)}N.build(a,{castShadow:!1}),ft.build(a,{castShadow:!1,material:Xy()}),r(.85),await new Promise(L=>setTimeout(L,0));const yt=new _e;yt.setAttribute("position",new Xt(ct,3)),yt.setAttribute("color",new Xt(st,3));const Dt=new Ys(yt,new js({map:Dd("#ffffff"),size:1.7,sizeAttenuation:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Gn,opacity:.75,fog:!1}));Dt.frustumCulled=!1,a.add(Dt);const Nt=new _e;Nt.setAttribute("position",new Xt([0,0,.4,-1.2,.1,-.1,0,0,-.3,0,0,.4,0,0,-.3,1.2,.1,-.1,0,0,.4,-.5,0,-.3,0,0,-.3,0,0,.4,0,0,-.3,.5,0,-.3],3));const mt=new je({color:328455,side:Ge}),Et={uTime:{value:0}};mt.onBeforeCompile=L=>{L.uniforms.uTime=Et.uTime,L.vertexShader=`uniform float uTime;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += abs(position.x) * sin(uTime*16.0 + float(gl_InstanceID)*1.7) * 0.9;`)};const Wt=i==="low"?14:30,Ft=new fh(Nt,mt,Wt);Ft.frustumCulled=!1,a.add(Ft);const wt=Array.from({length:Wt},(L,O)=>({r:20+o()*40,h:40+o()*40,sp:.2+o()*.35,ph:o()*6.28,cx:t.cathedral.x+(o()-.5)*30,cz:t.cathedral.z-30+(o()-.5)*30,s:.9+o()*.8})),te=new Re;let V=null;if(i!=="low"){const O=new Float32Array(1500),U=new Float32Array(500*3),k=new Float32Array(500);for(let kt=0;kt<500;kt++){const ye=Math.floor(o()*l),ue=bt(ye,(o()-.5)*2*(u+25));O[kt*3]=ue.x,O[kt*3+1]=c.y[ye]+.5+o()*6,O[kt*3+2]=ue.z;const fe=d(ye)==="forest";U[kt*3]=fe?.7:1,U[kt*3+1]=fe?.3:.45,U[kt*3+2]=fe?1:.2,k[kt]=o()*100}const W=new _e;W.setAttribute("position",new Se(O,3)),W.setAttribute("color",new Se(U,3)),W.setAttribute("seed",new Se(k,1));const et=new js({map:va(),size:.16,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Gn}),xt={uTime:{value:0}};et.onBeforeCompile=kt=>{kt.uniforms.uTime=xt.uTime,kt.vertexShader=`uniform float uTime; attribute float seed;
`+kt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += vec3(sin(uTime*0.5+seed)*1.5, sin(uTime*0.8+seed*1.3)*0.8, cos(uTime*0.4+seed)*1.5);`)},V=new Ys(W,et),V.userData.u=xt,V.frustumCulled=!1,a.add(V)}let gt=null;if(i==="high"||i==="medium"){const L=i==="high"?70:40,O=[];for(let k=0;k<L;k++){let W;do W=Math.floor(o()*l);while(!["graveyard","forest","moor"].includes(d(W)));const et=bt(W,(o()<.5?-1:1)*(u+2+o()*18));O.push(et.x,c.y[W]+1.2,et.z)}const U=new _e;U.setAttribute("position",new Xt(O,3)),gt=new Ys(U,new js({map:va(),size:26,sizeAttenuation:!0,color:6965888,transparent:!0,opacity:.16,depthWrite:!1})),gt.frustumCulled=!1,a.add(gt)}const Mt=zM(s,t,i);return a.add(Mt.group),r(1),{root:a,moonLight:Gt,moonDir:At,lamps:p,sky:Ut,update(L,O,U){Ut.userData.update(L,O),Mt.update(L),Et.uTime.value=L;for(let k=0;k<Wt;k++){const W=wt[k],et=L*W.sp+W.ph;te.position.set(W.cx+Math.cos(et)*W.r,W.h+Math.sin(et*2.3)*4,W.cz+Math.sin(et)*W.r),te.rotation.set(0,-et,Math.sin(et*3)*.3),te.scale.setScalar(W.s),te.updateMatrix(),Ft.setMatrixAt(k,te.matrix)}Ft.instanceMatrix.needsUpdate=!0,V&&(V.userData.u.uTime.value=L),U&&(Gt.target.position.copy(U),Gt.position.copy(U).addScaledVector(At,90))}}}const aa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class gr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const WM=new Ca(-1,1,1,-1,0,1);class XM extends _e{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const qM=new XM;class Rh{constructor(t){this._mesh=new St(qM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,WM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Bd extends gr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof $e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$r.clone(t.uniforms),this.material=new $e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Rh(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class gf extends gr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class jM extends gr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class YM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ht);this._width=n.width,this._height=n.height,e=new Xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bd(aa),this.copyPass.material.blending=Pi,this.clock=new V0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}gf!==void 0&&(o instanceof gf?n=!0:o instanceof jM&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class KM extends gr{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Bt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const ZM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class cr extends gr{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new Bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xn(r,o,{type:li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Xn(r,o,{type:li});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Xn(r,o,{type:li});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=ZM;this.highPassUniforms=$r.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$r.clone(aa.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Bt,this._oldClearAlpha=1,this._basic=new je,this._fsQuad=new Rh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=cr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=cr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new $e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}cr.BlurDirectionX=new ht(1,0);cr.BlurDirectionY=new ht(0,1);const Ko={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class JM extends gr{constructor(){super(),this.uniforms=$r.clone(Ko.uniforms),this.material=new x0({name:Ko.name,uniforms:this.uniforms,vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader}),this._fsQuad=new Rh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ge.getTransfer(this._outputColorSpace)===we&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ff?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$l?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Of&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}ie.opaque_fragment.includes("EVE_GUARD")||(ie.opaque_fragment=`// EVE_GUARD
outgoingLight = min(outgoingLight, vec3(4.0));
if (any(isnan(outgoingLight))) outgoingLight = vec3(0.0);
`+ie.opaque_fragment);const $M={uniforms:{tDiffuse:{value:null},uVig:{value:.9},uBoost:{value:0},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:["uniform sampler2D tDiffuse; uniform float uVig; uniform float uBoost; uniform float uTime; varying vec2 vUv;","void main(){"," vec2 c = vUv - 0.5; float r = length(c);"," vec2 uv = vUv - c * uBoost * 0.035 * r;"," vec3 col = texture2D(tDiffuse, uv).rgb;"," if (uBoost > 0.01) { col = mix(col, (texture2D(tDiffuse, uv - c*0.02*uBoost).rgb + texture2D(tDiffuse, uv - c*0.04*uBoost).rgb)*0.5, 0.5*uBoost*smoothstep(0.2,0.6,r)); }"," col *= mix(1.0, smoothstep(0.95, 0.25, r), uVig);"," col = mix(col, col*vec3(1.05,0.97,1.08), 0.25);"," gl_FragColor = vec4(col, 1.0);","}"].join(`
`)};function QM(s,t){const e=new Ny({canvas:s,antialias:t!=="high"?t==="medium":!0,powerPreference:"high-performance",stencil:!1});return e.outputColorSpace=Ie,e.toneMapping=$l,e.toneMappingExposure=1.15,e.shadowMap.enabled=t!=="low",e.shadowMap.type=Lf,e}class zd{constructor(t,e,n,i){if(this.r=t,this.scene=e,this.camera=n,this.q=i,this.dpr=Math.min(i==="low"?1:i==="medium"?1.3:1.75,devicePixelRatio),t.setPixelRatio(this.dpr),i!=="low"){const r=new Xn(1,1,{type:li,samples:i==="high"?4:0});this.composer=new YM(t,r),this.composer.addPass(new KM(e,n)),this.bloom=new cr(new ht(256,256),i==="high"?.85:.75,.55,.82),this.composer.addPass(this.bloom),this.composer.addPass(new JM),this.grade=new Bd($M),this.composer.addPass(this.grade)}this.resize()}resize(){const t=innerWidth,e=innerHeight;this.r.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.composer&&(this.composer.setPixelRatio(this.dpr),this.composer.setSize(t,e),this.q==="medium"&&(this.bloom.resolution.set(t/2,e/2),this.bloom.setSize(Math.floor(t*this.dpr/2),Math.floor(e*this.dpr/2))))}render(t=0,e=0){this.composer?(this.grade.uniforms.uBoost.value=t,this.composer.render()):this.r.render(this.scene,this.camera)}}let Xl=!0;function t1(s){Xl=s!=="low"}const Li=new Map;function ms(s,{metal:t=.55,rough:e=.32,clear:n=1,sheen:i}={}){const r="p"+s+t+e+n+Xl;if(Li.has(r))return Li.get(r);const o=Xl?new ti({color:s,metalness:t,roughness:e,clearcoat:n,clearcoatRoughness:.08,envMapIntensity:1.2}):new le({color:s,metalness:t,roughness:Math.max(.2,e-.05),envMapIntensity:1.3});return Li.set(r,o),o}function Qe(s,t=.6,e=0,n={}){const i="s"+s+t+e+JSON.stringify(n);if(Li.has(i))return Li.get(i);const r=new le({color:s,roughness:t,metalness:e,...n});return Li.set(i,r),r}function so(s,t=2.5){const e="g"+s+t;if(Li.has(e))return Li.get(e);const n=new le({color:0,emissive:s,emissiveIntensity:t,roughness:.4});return Li.set(e,n),n}const Mn=()=>Qe(12104900,.34,1,{envMapIntensity:1.4}),e1=()=>Qe(1315350,.85,0),Zo=()=>Qe(1710112,.45,.3),ii={fr:.27,rr:.32,track:.66,fz:.82,rz:-.78};function _f(s,t){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256),n.fillStyle=t,n.strokeStyle=t,n.lineJoin="round",s==="bat"?(n.translate(128,132),n.beginPath(),n.moveTo(0,-18),n.lineTo(-8,-34),n.lineTo(-12,-14),n.bezierCurveTo(-40,-40,-80,-36,-112,-10),n.quadraticCurveTo(-90,-6,-84,14),n.quadraticCurveTo(-70,0,-54,10),n.quadraticCurveTo(-44,-2,-30,14),n.quadraticCurveTo(-18,6,0,34),n.quadraticCurveTo(18,6,30,14),n.quadraticCurveTo(44,-2,54,10),n.quadraticCurveTo(70,0,84,14),n.quadraticCurveTo(90,-6,112,-10),n.bezierCurveTo(80,-36,40,-40,12,-14),n.lineTo(8,-34),n.closePath(),n.fill()):(n.font="bold 150px Georgia",n.textAlign="center",n.textBaseline="middle",n.fillText(s,128,140));const i=new di(e);return i.colorSpace=Ie,i.anisotropy=4,i}function n1(s,t,e,n){const i=new se,r=[],o=t/2,a=s*.62;r.push([a,-o*.92]);for(let p=0;p<=10;p++){const _=-Math.PI/2+p/10*Math.PI;r.push([s-.05+Math.cos(_)*.05,Math.sin(_)*o])}r.push([a,o*.92]);const l=hf(r.map(([p,_])=>[p,_]),36);at(l,e1(),i,null,[0,0,Math.PI/2]);for(const p of[-.32,0,.32])at(new on(s-.002,.008,4,40),Qe(591882,.95),i,[p*o,0,0],[0,Math.PI/2,0]);const c=ms(e.rim??e.accent,{metal:.85,rough:.25,clear:.6}),h=hf([[.001,.02],[a*.95,.005],[a*1.02,-.03],[a*.98,-o*.85]],32);at(h,c,i,[o*.55*1,0,0],[0,0,-Math.PI/2]);const f=[],d=e.rimStyle==="disc"?0:5;if(d){for(let p=0;p<d*2;p++){const _=p/(d*2)*Math.PI*2+Math.PI/2,g=p%2?a*.32:a*.9;f.push([Math.cos(_)*g,Math.sin(_)*g])}at(kr(f,.03,.012,2),Mn(),i,[o*.62,0,0],[0,Math.PI/2,0])}else at(new Ae(a*.85,a*.85,.03,28),Mn(),i,[o*.6,0,0],[0,0,Math.PI/2]);return at(new Ae(a*.2,a*.24,.05,16),Qe(1118481,.3,.8),i,[o*.68,0,0],[0,0,Math.PI/2]),at(new Ae(a*.1,a*.1,.06,12),so(e.glow,2.2),i,[o*.7,0,0],[0,0,Math.PI/2]),i}function i1(s,t){const e=new mi;e.moveTo(0,t*.5),e.bezierCurveTo(s*.25,t*1.05,s*.6,t*1.1,s*.92,t*1.35),e.lineTo(s,t*1.55),e.lineTo(s*.97,t*1.05);const n=[.97,.74,.5,.26,.04];for(let i=0;i<n.length-1;i++){const r=n[i]*s,o=n[i+1]*s,a=t*(.55-i*.06);e.quadraticCurveTo((r+o)/2,t*.1+i*t*.08-a*.15,o,t*(.32+i*.03))}return e.lineTo(0,t*.3),e.closePath(),e}function kd(s){const t=new se;t.name="kart";const e=new se;e.name="body",e.userData.keep=!0,t.add(e);const n=ms(s.paint,{metal:.6,rough:.28}),i=ms(s.accent,{metal:.7,rough:.25}),r=ms(s.accent2??s.accent,{metal:.5,rough:.35}),o=so(s.glow,3),a=so(s.glow2??s.glow,2.6);at(Gi(Wi([{z:1.05,w:.18,h:.03,y:.15,n:4},{z:.6,w:.52,h:.04,y:.14,n:5},{z:-.6,w:.58,h:.04,y:.14,n:5},{z:-1.1,w:.5,h:.04,y:.16,n:5}],5),24),Zo(),e);const l=s.nose==="gothic";at(Gi(Wi([{z:1.32,w:l?.03:.12,h:.035,y:.26,n:2.4,top:0},{z:1.18,w:l?.13:.2,h:.07,y:.27,n:2.6,top:.2},{z:.95,w:.27,h:.11,y:.3,n:2.8,top:.35},{z:.62,w:.36,h:.15,y:.33,n:3.2,top:.4},{z:.3,w:.42,h:.18,y:.35,n:3.4,top:.35},{z:.08,w:.44,h:.13,y:.31,n:3.6,top:.1},{z:-.35,w:.44,h:.08,y:.25,n:4,top:0},{z:-.62,w:.42,h:.1,y:.27,n:4,top:.1},{z:-.9,w:.36,h:.16,y:.34,n:3.2,top:.2},{z:-1.14,w:.26,h:.12,y:.33,n:2.8,top:.1},{z:-1.22,w:.12,h:.06,y:.31,n:2.4,top:0}],5),36),n,e),at(Gi(Wi([{z:1.25,w:.012,h:.012,y:.3,n:2},{z:.95,w:.035,h:.035,y:.41,n:2},{z:.62,w:.045,h:.04,y:.5,n:2},{z:.32,w:.03,h:.03,y:.555,n:2}],6),12),i,e);const h=new se;e.add(h),at(Gi(Wi([{z:.55,w:.05,h:.05,y:.27,n:2.5},{z:.38,w:.12,h:.1,y:.28,n:3},{z:0,w:.15,h:.12,y:.29,n:3.4,top:.15},{z:-.45,w:.14,h:.11,y:.29,n:3.4},{z:-.68,w:.08,h:.07,y:.27,n:3}],5),24),r,h,[.5,0,0]),at(new on(.075,.018,8,20),Mn(),h,[.5,.29,.39],[0,0,0],[1.4,1,1]),at(new ps(.07,20),a,h,[.5,.29,.385],[0,Math.PI,0],[1.4,1,1]);const u=h.clone();u.scale.x=-1,e.add(u);for(const M of[1,-1])at(Ei([[.05*M,.3,1.24],[.22*M,.36,.95],[.36*M,.42,.55],[.43*M,.42,.2],[.45*M,.33,-.3],[.41*M,.38,-.85],[.25*M,.4,-1.14]],.012,48,6),o,e);for(const M of[1,-1]){const S=kr([[0,0],[.13,.035],[.16,.07],[.03,.05]],.02,.006,4),T=at(S,o,e,[M*.11,.34,1.07],[-.25,M*.55,M*-.12]);M<0&&(T.scale.x=-1)}if(s.emblem){const M=new St(new ke(.34,.34),new le({map:_f(s.emblem,"#ffffff"),transparent:!0,emissive:s.glow,emissiveMap:_f(s.emblem,"#ffffff"),emissiveIntensity:1.6,color:0,roughness:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));M.position.set(0,.425,.8),M.rotation.set(-Math.PI/2+.38,0,0),e.add(M)}at(Gi(Wi([{z:1.36,w:.62,h:.012,y:.16,n:6},{z:1.2,w:.7,h:.025,y:.17,n:6},{z:1.06,w:.66,h:.012,y:.19,n:6}],4),20),i,e);for(const M of[1,-1])at(kr([[0,0],[.32,0],[.26,.12],[.1,.24],[.02,.1]],.025,.008,4),n,e,[M*.7,.13,1.04],[0,-Math.PI/2,0]);at(Ei([[-.62,.22,-1.2],[-.5,.24,-1.32],[.5,.24,-1.32],[.62,.22,-1.2]],.03,30,8),Mn(),e);const f=Qe(s.seat??3805006,.85,0),d=new mi;d.moveTo(-.24,0),d.lineTo(-.24,.22),d.quadraticCurveTo(-.22,.4,0,.5),d.quadraticCurveTo(.22,.4,.24,.22),d.lineTo(.24,0),d.closePath(),at(Hr(d,.08,.03,18),f,e,[0,.3,-.5],[-.22,0,0]),at(Hr(d,.05,.015,18),i,e,[0,.29,-.56],[-.22,0,0],[1.12,1.06,1]),at(Gi(Wi([{z:0,w:.22,h:.04,y:.3,n:4},{z:-.2,w:.25,h:.06,y:.31,n:4},{z:-.45,w:.24,h:.05,y:.31,n:4}],4),16),f,e);const p=new se;p.name="steer",p.userData.keep=!0,p.position.set(0,.62,.3),p.rotation.x=-.9,e.add(p),at(new on(.15,.022,10,32),Qe(1118228,.5),p),at(new Ae(.035,.035,.03,12),o,p,[0,0,0],[Math.PI/2,0,0]);for(const M of[0,2.1,4.2])at(new ne(.02,.15,.015),Mn(),p,[Math.sin(M)*.075,Math.cos(M)*.075,0],[0,0,-M]);at(new Ae(.02,.025,.3,8),Mn(),e,[0,.52,.42],[-.9+Math.PI/2,0,0]),e.userData.steer=p;const _=new se;_.position.set(0,.42,-.95),e.add(_),at(new ne(.36,.14,.22),Qe(1907234,.4,.8),_);for(let M=0;M<5;M++)at(new ne(.4,.012,.24),Mn(),_,[0,-.05+M*.03,0]);const g=[];for(const M of[1,-1]){const S=new se;S.position.set(M*.2,.47,-1.18),S.rotation.x=-.55,e.add(S),at(new Ae(.05,.04,.32,16,1,!0),Mn(),S,[0,0,0],[Math.PI/2,0,0]),at(new on(.05,.012,8,18),Mn(),S,[0,0,-.16]),at(new ps(.045,16),a,S,[0,0,-.14],[0,Math.PI,0]);const T=new Re;T.position.set(0,0,-.2),S.add(T),g.push(T)}t.userData.exhausts=g;const m=new se;m.position.set(0,.76,-1.27),e.add(m);for(const M of[1,-1])at(new Ae(.016,.022,.3,8),Mn(),m,[M*.14,-.15,.04],[.2,0,M*-.12]);if(s.spoiler==="batwing"){const M=i1(.8,.25);for(const S of[1,-1]){const T=at(Hr(M,.03,.01,10),r,m,[S*.05,-.1,0],[-.45,0,S*.06]);S<0&&(T.scale.x=-1);const C=new se;T.add(C);const y=o;for(const b of[.26,.5,.74])at(Ei([[.02,.17,.025],[b*.8,.25*1.12,.025]],.008,6,5),y,C);at(Ei([[0,.13,.025],[.2,.26,.025],[.48,.275,.025],[.74,.33,.025],[.8,.385,.025]],.011,24,5),y,C)}at(kr([[0,-.05],[.07,0],[.05,.09],[0,.14],[-.05,.09],[-.07,0]],.07,.015,6),i,m,[0,-.06,0],[-.45,0,0]),at(new Xe(.026,12,8),o,m,[0,-.02,.06])}else{at(Gi(Wi([{z:.12,w:.62,h:.01,y:0,n:6},{z:0,w:.64,h:.03,y:.02,n:6},{z:-.12,w:.62,h:.012,y:.05,n:6}],4),18),i,m);for(const M of[1,-1])at(new ne(.02,.16,.3),n,m,[M*.64,0,0])}const w=[],x=(M,S,T,C)=>{const y=new se;y.position.set(M,T,S),t.add(y);const b=n1(T,C?.22:.3,s,C);M<0&&(b.scale.x=-1),b.userData.keep=!0,y.add(b),w.push({piv:y,w:b,r:T,front:C}),at(new Ae(.02,.02,Math.abs(M)-.3,6),Mn(),t,[M/2+Math.sign(M)*.15,T,S],[0,0,Math.PI/2])};x(ii.track,ii.fz,ii.fr,!0),x(-.66,ii.fz,ii.fr,!0),x(ii.track+.04,ii.rz,ii.rr,!1),x(-.66-.04,ii.rz,ii.rr,!1),t.userData.wheels=w,t.userData.body=e;for(const M of[1,-1]){const S=[[.3*M,.5,.36],[.4*M,.46,.12],[.44*M,.4,-.12],[.44*M,.35,-.38],[.41*M,.37,-.62]];at(Ei(S,.014,40,6),Mn(),e);for(let T=0;T<7;T++){const C=T/6,y=Math.min(3,Math.floor(C*4)),b=C*4-y,R=S[y],F=S[y+1];at(new Xe(.011,6,4),Mn(),e,[R[0]+(F[0]-R[0])*b,R[1]+(F[1]-R[1])*b+.012,R[2]+(F[2]-R[2])*b])}at(new ne(.04,.05,1.5),Zo(),e,[.5*M,.17,-.1]),at(Ei([[.47*M,.135,.62],[.52*M,.135,.1],[.52*M,.135,-.5],[.47*M,.14,-.9]],.009,24,5),a,e),at(Ei([[.05*M,.5,-.86],[.13*M,.56,-.9],[.16*M,.52,-1],[.12*M,.5,-1.08]],.008,20,5),o,e);for(let T=0;T<3;T++)at(new ne(.012,.08,.22),Zo(),e,[M*(.08+T*.11),.19,-1.16])}{const M=new se;M.position.set(0,.5,.45),M.rotation.x=.5,e.add(M),at(new ne(.34,.08,.06),Zo(),M);for(const S of[-1,0,1])at(new on(S?.03:.036,.006,6,16),Mn(),M,[S*.1,.01,-.032]),at(new ps(S?.027:.032,16),S?a:o,M,[S*.1,.01,-.031],[0,Math.PI,0])}if(s.emblem&&s.underglow!==!1){const M=document.createElement("canvas");M.width=M.height=64;const S=M.getContext("2d"),T=S.createRadialGradient(32,32,2,32,32,32);T.addColorStop(0,"rgba(255,255,255,0.9)"),T.addColorStop(.5,"rgba(255,255,255,0.35)"),T.addColorStop(1,"rgba(255,255,255,0)"),S.fillStyle=T,S.fillRect(0,0,64,64);const C=new St(new ke(1.5,2.9),new je({map:new di(M),color:s.glow,transparent:!0,opacity:.55,depthWrite:!1,blending:Gn}));C.rotation.x=-Math.PI/2,C.position.y=.03,C.renderOrder=1,C.name="underglow",t.add(C)}const v=new Re;return v.position.set(0,.36,-.28),e.add(v),t.userData.seat=v,t}function Hd(s,{speed:t=0,steer:e=0,dt:n=.016,roll:i=0,pitch:r=0}){const o=s.userData;for(const a of o.wheels)a.w.rotation.x+=t/a.r*n,a.front&&(a.piv.rotation.y=e*.45);o.body.userData.steer&&(o.body.userData.steer.rotation.z=-e*1.2),o.body.rotation.z=i,o.body.rotation.x=r}function s1(s,t,e){const n=new se;return n.name="torso",n.userData.keep=!0,s.add(n),n.rotation.x=-.18,at(Gi(Wi([{z:0,w:.15,h:.11,y:.02,n:2.6},{z:0,w:.17,h:.12,y:.14,n:2.6},{z:0,w:.2,h:.12,y:.3,n:2.8},{z:0,w:.14,h:.09,y:.4,n:2.4}].map((i,r)=>({...i,z:i.y,y:0})),5),24),t,n,[0,0,0],[-Math.PI/2,0,0]),n}function Jo(s,t,e,n,i,r){const o=new P(...t),a=new P(...e),l=o.distanceTo(a),c=new mh((n+i)/2,l,6,12),h=at(c,r,s);return h.position.copy(o).add(a).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new P(0,1,0),a.clone().sub(o).normalize()),h}function r1(s,t,e,n,i,r,o){const a=[.13,.28,.5],l=[-.13,.28,.5];for(const[c,h]of[[1,a],[-1,l]]){const u=[c*.2,.38,.02],f=[c*.26,.2,.26];Jo(t,u,f,.06,.055,e),Jo(t,f,h,.05,.045,e),at(new Xe(.062,14,10),e,t,u),at(new Xe(.05,12,8),i,t,h,null,[1,.85,1.2]),at(new on(.05,.012,6,14),n,t,[h[0],h[1],h[2]-.03],[.4,0,0]);const d=[c*.1,.02,0],p=[c*.14,.17,.36],_=[c*.12,0,.72];Jo(t,d,p,.075,.065,r),Jo(t,p,_,.06,.05,r),at(new ne(.11,.12,.2),o,t,[_[0],_[1]-.02,_[2]+.05])}}function o1(s){const t=new se;t.name="driver",t.userData.keep=!0;const e=ms(s.suit??s.paint,{metal:.1,rough:.55,clear:.2}),n=s1(t,e);at(new ne(.3,.04,.24),ms(s.accent,{metal:.2,rough:.5,clear:0}),n,[0,.26,.02]);const i=new se;i.name="head",i.userData.keep=!0,i.position.set(0,.66,.02),n.add(i);const r=ms(s.helmet??s.accent,{metal:.5,rough:.2});return at(new Xe(.22,32,22),r,i,null,null,[1,1.02,1.08]),at(new Xe(.205,32,16,-Math.PI*.32,Math.PI*.64,Math.PI*.36,Math.PI*.26),Qe(657938,.05,.9,{envMapIntensity:2}),i,[0,0,.035],null,[1.02,1.02,1.08]),at(new on(.2,.012,6,40,Math.PI),Qe(14540253,.3,.8),i,[0,.02,0],[0,Math.PI/2,0]),Object.assign(t.userData,{torso:n,head:i,earrings:[]}),r1(n,t,e,e,Qe(1447446,.6),e,Qe(1118481,.4)),t}function a1(s,{steer:t=0,t:e=0,boost:n=0,drift:i=0}){const r=s.userData;r.torso.rotation.z=-t*.16-i*.08,r.head.rotation.y=t*.35,r.head.rotation.z=-t*.08,r.head.rotation.x=-n*.08,r.hair&&(r.hair.rotation.x=-.03-n*.05+Math.sin(e*9)*.008);for(const o of r.earrings)o.rotation.x=.25+n*.3+Math.sin(e*7)*.12,o.rotation.z=t*.3}function c1(s){const t=new Map,e=new Map,n=s.clone();return Vd(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=t.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vd(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Vd(s.children[n],t.children[n],e)}let ya=null,Dc=null;function l1(){return Dc||(Dc=new Ud().loadAsync("./assets/models/eve.glb").then(s=>(ya=s.scene,ya))),Dc}const Nc=.97,h1=1.12;new P;new P;const u1=new tn,vf=new tn;function Ma(s,t,e){s.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!1,!1);const n=s.getWorldPosition(new P),r=t.getWorldPosition(new P).sub(n).normalize(),o=u1.setFromUnitVectors(r,e.clone().normalize()),a=s.getWorldQuaternion(new tn),l=s.parent.getWorldQuaternion(new tn);s.quaternion.copy(l.invert().multiply(o.multiply(a))),s.updateWorldMatrix(!1,!0)}function Si(s,t,e){s.updateWorldMatrix(!0,!1);const n=s.getWorldQuaternion(new tn),i=s.parent.getWorldQuaternion(new tn);vf.setFromAxisAngle(t,e),s.quaternion.copy(i.invert().multiply(vf.multiply(n))),s.updateWorldMatrix(!1,!0)}function xf(s,t,e,n,i,r=1){const o=s.getWorldPosition(new P),a=t.getWorldPosition(new P),l=e.getWorldPosition(new P),c=o.distanceTo(a),h=a.distanceTo(l),u=Math.min(n.distanceTo(o),(c+h)*.999*r),f=n.clone().sub(o).normalize(),d=$f.clamp((c*c+u*u-h*h)/(2*c*u),-1,1),p=Math.acos(d),_=i.clone().sub(o);_.sub(f.clone().multiplyScalar(_.dot(f))).normalize();const g=o.clone().addScaledVector(f,Math.cos(p)*c).addScaledVector(_,Math.sin(p)*c);Ma(s,t,g.clone().sub(o));const m=t.getWorldPosition(new P);Ma(t,e,n.clone().sub(m))}function Gd(){if(!ya)throw new Error("eve.glb not loaded — call preloadEve() first");const s=new se;s.name="eve",s.userData.keep=!0,s.userData.isEve=!0;const t=c1(ya);t.scale.setScalar(Nc),s.add(t);const e={};t.traverse(i=>{i.isBone&&(e[i.name]=i),i.isMesh&&(i.userData.noBake=!0,i.castShadow=!0,i.frustumCulled=!1)}),t.position.set(0,-.932*Nc+.02,.046*Nc-.02),e.Head&&e.Head.scale.setScalar(h1);const n=s.userData;n.bones=e,n.model=t,n.rest={};for(const i in e)n.rest[i]=e[i].quaternion.clone();return n.earrings=[],t.traverse(i=>{/hoop_pivot/i.test(i.name)&&n.earrings.push(i)}),n.t=0,n.curlSign=1,s}const f1=["index","middle","ring","pinky"];function Wd(s,{steer:t=0,t:e=0,boost:n=0,drift:i=0,wheel:r=null}){var f,d;const o=s.userData,a=o.bones;if(!a)return;for(const p in a)a[p].quaternion.copy(o.rest[p]);s.updateWorldMatrix(!0,!0);const l=s.getWorldQuaternion(new tn),c=(p,_,g)=>new P(p,_,g).applyQuaternion(l),h=(p,_,g)=>s.localToWorld(new P(p,_,g)),u=-t*.13-i*.06;a.spine_01&&Si(a.spine_01,c(1,0,0),.1-n*.05),a.spine_02&&Si(a.spine_02,c(1,0,0),.14),a.spine_03&&(Si(a.spine_03,c(0,0,1),u),Si(a.spine_03,c(1,0,0),.06)),a.neck_01&&Si(a.neck_01,c(1,0,0),-.16),a.Head&&(Si(a.Head,c(0,1,0),t*.32),Si(a.Head,c(0,0,1),-t*.06));for(const[p,_]of[[1,"l"],[-1,"r"]]){const g=a["thigh_"+_],m=a["calf_"+_],w=a["foot_"+_];g&&(xf(g,m,w,h(p*.15,.06,.74),h(p*.3,.9,.4)),a["ball_"+_]&&Ma(w,a["ball_"+_],c(0,.25,1)))}for(const[p,_]of[[1,"l"],[-1,"r"]]){const g=a["upperarm_"+_],m=a["lowerarm_"+_],w=a["hand_"+_];if(!g)continue;let x;if(r){const T=(p>0?.55:-.55)*Math.PI/2;x=r.localToWorld(new P(Math.sin(T)*.15*p*p,Math.cos(T)*.15,.02)),x=r.localToWorld(new P(p*.135,.05,.03))}else x=h(p*.14,.29,.56);xf(g,m,w,x,h(p*.6,-.2,-.1),1);const v=a["middle_01_"+_];v&&Ma(w,v,c(-p*.25,.35,1));const M=a["index_01_"+_],S=a["pinky_01_"+_];if(M&&S){const T=S.getWorldPosition(new P).sub(M.getWorldPosition(new P)).normalize();for(const y of f1)for(let b=1;b<=3;b++){const R=a[y+"_0"+b+"_"+_];R&&Si(R,T,(b===1?.9:1)*p*o.curlSign)}const C=a["thumb_02_"+_];C&&Si(C,T,.4*p*o.curlSign)}}for(const p of o.earrings)p.rotation.x=((f=p.userData).rx??(f.rx=p.rotation.x))+Math.sin(e*7)*.1+n*.25,p.rotation.z=((d=p.userData).rz??(d.rz=p.rotation.z))+t*.35}function d1(s){const t=new hh,e=new St(new Xe(50,32,16),new $e({side:an,depthWrite:!1,uniforms:{},vertexShader:"varying vec3 vp; void main(){ vp = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vp; void main(){ vec3 d=normalize(vp); float h=d.y; vec3 top=vec3(0.10,0.07,0.20); vec3 hor=vec3(0.45,0.10,0.18); vec3 gr=vec3(0.03,0.02,0.04); vec3 c = h>0.? mix(hor,top,pow(h,0.6)) : mix(hor*0.4,gr,pow(-h,0.5)); gl_FragColor=vec4(c,1.); }"}));t.add(e);const n=(o,a,l,c)=>{const h=new St(new ke(c[0],c[1]),new je({color:new Bt(o).multiplyScalar(a),side:Ge}));h.position.set(...l),h.lookAt(0,0,0),t.add(h)};n(16725328,7,[18,22,-14],[14,14]),n(11563263,3,[-25,10,10],[16,6]),n(16769216,2.2,[0,30,20],[24,4]),n(16744512,1.5,[10,-2,25],[10,3]);const i=new kl(s),r=i.fromScene(t,.02);return i.dispose(),r.texture}const ro=[{id:"eve",name:"Eve",playable:!0,driver:"eve",track:"crimson-cathedral",tagline:{pl:"Gotycka gitarzystka nocy",en:"Gothic guitarist of the night"},stats:{speed:4,accel:3,handling:4,weight:3},kart:{name:"Nocturne",paint:1182488,accent:11735598,accent2:4002400,glow:16720968,glow2:11685375,rim:10358568,rimStyle:"star",spoiler:"batwing",nose:"gothic",emblem:"bat",seat:3805006},colors:{ui:"#ff2d55",ui2:"#b24dff"},socials:[{id:"web",label:"eve-gothic.github.io",url:"https://eve-gothic.github.io/"},{id:"ig",label:"Instagram",url:"https://www.instagram.com/eve.ai.digital.legacy/"},{id:"fb",label:"Facebook",url:"https://www.facebook.com/profile.php?id=61590647888748"},{id:"x",label:"X",url:"https://x.com/EveGothicAI"}]},{id:"slot2",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#ff7ab8"}},{id:"slot3",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#7a5cff"}},{id:"slot4",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#36d6c3"}},{id:"slot5",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#ffb347"}}],Xd=[{id:"r1",name:"Raven",driver:"helmet",stats:{speed:4,accel:3,handling:3,weight:3},kart:{paint:1911364,accent:5939455,glow:6730751,rim:2838410,spoiler:"wing",nose:"round",rimStyle:"disc",suit:2240847,helmet:9421567}},{id:"r2",name:"Thorn",driver:"helmet",stats:{speed:3,accel:4,handling:3,weight:2},kart:{paint:2112034,accent:8119146,glow:10223482,rim:3107628,spoiler:"wing",nose:"round",rimStyle:"star",suit:2506794,helmet:12055968}},{id:"r3",name:"Ember",driver:"helmet",stats:{speed:4,accel:2,handling:3,weight:4},kart:{paint:4857100,accent:16747050,glow:16752704,rim:9058834,spoiler:"wing",nose:"round",rimStyle:"disc",suit:5907472,helmet:16760944}},{id:"r4",name:"Wisp",driver:"helmet",stats:{speed:3,accel:3,handling:5,weight:2},kart:{paint:14210272,accent:10128639,glow:13154559,rim:7102402,spoiler:"wing",nose:"round",rimStyle:"star",suit:13157590,helmet:16777215}},{id:"r5",name:"Hex",driver:"helmet",stats:{speed:4,accel:3,handling:4,weight:3},kart:{paint:3804976,accent:16732088,glow:16739024,rim:9052010,spoiler:"wing",nose:"round",rimStyle:"disc",suit:4199482,helmet:16751320}}],Uc=30,ss={baseMax:27.5,offroad:.5,boostAdd:.42,driftTiers:[.75,1.5,2.35],driftBoost:[.55,.95,1.35]},Vs=16,rs=(s,t)=>{let e=s-t;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e};class p1{constructor(t,e,{id:n,isPlayer:i=!1}={}){this.track=t,this.def=e,this.id=n,this.isPlayer=i;const r=e.stats||{speed:3,accel:3,handling:3,weight:3};this.maxV=ss.baseMax*(.9+r.speed*.035),this.accel=.5+r.accel*.075,this.turn=1.5+r.handling*.1,this.weight=.8+r.weight*.1,this.speedMul=1,this.reset(0,0)}reset(t,e){const n=this.track,i=n.pos(t,e),r=n.idxAt(t);this.x=i.x,this.z=i.z,this.y=i.y,this.vy=0,this.h=n.heading(r),this.vh=this.h,this.v=0,this.steerS=0,this.onGround=!0,this.air=0,this.trick=0,this.trickT=0,this.drift=0,this.driftCharge=0,this.driftTier=0,this.hop=0,this.slip=0,this.boost=0,this.boostKind=0,this.spin=0,this.invuln=0,this.shake=0,this.item=null,this.roulette=0,this.pending=null,this.proj=n.project(this.x,this.z,-1,{}),this.prevLapS=this.lapS(),this.lap=0,this.nextCP=Vs,this.finished=!1,this.finishTime=0,this.lastLapTime=0,this.lapStart=0,this.wrongWay=0,this.offroad=!1,this.wallRecover=0,this.events=[],this.lapTimes=[]}lapS(){const t=this.track.length,e=this.track.def.startU*t;return((this.proj.s-e)%t+t)%t}emit(t){this.events.push(t)}giveBoost(t,e=1){this.boost=Math.max(this.boost,t),this.boostKind=e,this.emit({type:"boost",kind:e})}hit(t="spin"){return this.invuln>0||this.spin>0?!1:(this.spin=1.05,this.v*=.35,this.drift=0,this.driftCharge=0,this.boost=0,this.shake=.7,this.emit({type:"hit",kind:t}),!0)}update(t,e,n){const i=this.track,r=i.f;this.events.length=0,this.boost>0&&(this.boost-=e),this.invuln>0&&(this.invuln-=e),this.shake>0&&(this.shake=Math.max(0,this.shake-e*1.6)),this.hop>0&&(this.hop=Math.max(0,this.hop-e*6)),this.wallRecover>0&&(this.wallRecover=Math.max(0,this.wallRecover-e));let o=t.steer,a=t.throttle,l=t.brake;this.spin>0&&(this.spin-=e,o=0,a=0,l=0,this.spin<=0&&(this.invuln=1)),this.finished&&!this.isPlayer&&(a=.6),this.steerS+=(o-this.steerS)*Math.min(1,e*(this.isPlayer?7:8));const c=this.proj,h=Math.abs(c.d)>i.W/2+.4;this.offroad=h&&this.onGround;let u=this.maxV*this.speedMul;if(this.boost>0?u*=1+ss.boostAdd:this.offroad&&(u*=ss.offroad),this.onGround){if(a>0&&this.v>=-.5){const R=u*a;this.v<R?this.v+=(R-this.v)*this.accel*e+3.5*e:this.v+=(R-this.v)*Math.min(1,e*(this.offroad?2.2:.9))}else l>0?this.v>.5?this.v-=34*l*e:this.v=Math.max(-8,this.v-9*l*e):this.v-=Math.sign(this.v)*Math.min(Math.abs(this.v),6*e);this.boost>0&&(this.v=Math.max(this.v,Math.min(u,this.v+40*e))),this.v-=r.ty[c.i]*Uc*.25*e}const f=this.onGround&&this.v>9&&this.spin<=0;if(t.drift&&!this.driftHeld&&this.onGround&&this.spin<=0&&(this.hop=1,this.emit({type:"hop"}),this.onGround),t.drift&&f&&!this.drift&&Math.abs(this.steerS)>.25&&this.hop<.95&&(this.drift=Math.sign(this.steerS),this.driftCharge=0,this.driftTier=0,this.emit({type:"driftStart"})),this.drift)if(!t.drift||this.v<6||this.spin>0||this.offroad&&this.v<12)this.driftTier>0&&this.spin<=0&&this.giveBoost(ss.driftBoost[this.driftTier-1],this.driftTier),this.emit({type:"driftEnd",tier:this.driftTier}),this.drift=0,this.driftCharge=0,this.driftTier=0;else{const R=(this.steerS*this.drift+1)/2;this.driftCharge+=e*(.75+.55*R);const F=this.driftCharge>ss.driftTiers[2]?3:this.driftCharge>ss.driftTiers[1]?2:this.driftCharge>ss.driftTiers[0]?1:0;F!==this.driftTier&&(this.driftTier=F,this.emit({type:"driftTier",tier:F}))}this.driftHeld=!!t.drift;const d=Math.abs(this.v),p=Math.min(1,d/7)*(1-.28*Math.min(1,d/(this.maxV*1.2)));let _;if(this.drift){const R=(this.steerS*this.drift+1)/2;_=this.drift*(.5+.62*R)*this.turn*1.08*p}else _=-0+this.steerS*this.turn*p*Math.sign(this.v||1);this.onGround||(_*=.35),this.spin>0&&(_=0),this.h+=_*e;const g=this.drift?3.2:this.offroad?7:11;this.vh+=rs(this.h,this.vh)*Math.min(1,g*e),this.slip+=((this.drift?this.drift*.38:0)-this.slip)*Math.min(1,e*7);const m=this.x+Math.sin(this.vh)*this.v*e,w=this.z+Math.cos(this.vh)*this.v*e;this.x=m,this.z=w,i.project(this.x,this.z,c.i,c);const x=i.wall-.9;if(Math.abs(c.d)>x){const R=Math.sign(c.d),F=Math.abs(c.d)-x;this.x-=i.rightX(c.i)*R*(F+.12),this.z-=i.rightZ(c.i)*R*(F+.12);const z=i.heading(c.i);rs(this.vh,z);const B=(Math.sin(this.vh)*i.rightX(c.i)+Math.cos(this.vh)*i.rightZ(c.i))*R*Math.sign(this.v||1),H=this.v>=-1?z:z+Math.PI;if(B>.02){const G=Math.min(1,B);this.v*=1-Math.min(.35,G*.55);const K=H+R*.08*Math.sign(this.v||1);this.vh+=rs(K,this.vh),this.h+=rs(K,this.h)*Math.min(1,.55+G*.55),this.wallRecover=.85,G>.15&&Math.abs(this.v)>5&&(this.emit({type:"wall",power:G*Math.abs(this.v)}),this.shake=Math.min(1,.22+G*.55)),this.drift&&G>.28&&(this.drift=0,this.driftCharge=0,this.driftTier=0)}else this.h+=rs(H,this.h)*Math.min(1,e*4.5),this.vh+=rs(this.h,this.vh)*Math.min(1,e*6),this.wallRecover=Math.max(this.wallRecover,.35);i.project(this.x,this.z,c.i,c)}const v=i.height(c.i,c.fr,c.d);if(this.onGround){const R=(v-this.y)/Math.max(e,1e-4);R<this.vy-Uc*e*1.5&&this.v>12?(this.onGround=!1,this.air=0,this.trick=0):(this.vy=R,this.y=v)}this.onGround||(this.air+=e,this.vy-=Uc*e,this.y+=this.vy*e,t.drift&&!this.trickHeld&&this.air>.05&&!this.trick&&(this.trick=1,this.trickT=0,this.emit({type:"trick"})),this.trick&&(this.trickT+=e),this.y<=v&&(this.y=v,this.onGround=!0,this.vy=0,this.emit({type:"land",air:this.air}),this.trick&&this.air>.3&&this.giveBoost(.75,4),this.trick=0,this.shake=Math.max(this.shake,Math.min(.5,this.air*.6)))),this.trickHeld=!!t.drift;const M=i.length,S=this.lapS(),T=this.prevLapS,C=M/Vs,y=Math.floor(S/C);T>M*.75&&S<M*.25?this.nextCP===Vs&&(this.lap++,this.nextCP=1,this.lap>1&&this.lapTimes.push(n-this.lapStart),this.lapStart=n,this.emit({type:"lap",lap:this.lap})):T<M*.25&&S>M*.75?this.nextCP===1&&this.lap>0&&(this.lap--,this.nextCP=Vs):y===this.nextCP&&this.nextCP<Vs&&this.nextCP++,this.prevLapS=S;const b=Math.cos(rs(this.h,i.heading(c.i)));this.wrongWay=b<-.3&&Math.abs(this.v)>3?this.wrongWay+e:0}raceDist(){const t=this.track.length,e=this.lapS();return this.nextCP===Vs&&e>t*.5?this.lap*t-(t-e):(this.lap-1)*t+e}}function m1(s){for(let t=0;t<s.length;t++)for(let e=t+1;e<s.length;e++){const n=s[t],i=s[e],r=i.x-n.x,o=i.z-n.z,a=r*r+o*o;if(a>2.1*2.1||Math.abs(n.y-i.y)>1.5)continue;const l=Math.sqrt(a)||.01,c=2.1-l,h=r/l,u=o/l,f=i.weight/(n.weight+i.weight),d=1-f;n.x-=h*c*f,n.z-=u*c*f,i.x+=h*c*d,i.z+=u*c*d;const p=(n.v-i.v)*.25;n.v-=p*f*.8,i.v+=p*d*.8,c>.25&&(n.emit({type:"bump"}),i.emit({type:"bump"}),n.shake=Math.max(n.shake,.25),i.shake=Math.max(i.shake,.25))}}const Fc={easy:{speed:.8,skill:.5,items:.4,band:.12},normal:{speed:.9,skill:.75,items:.7,band:.1},hard:{speed:1,skill:.95,items:1,band:.05}},g1=(s,t)=>{let e=s-t;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e};function _1(s){const t=s.N,e=s.f,n=new Float32Array(t),i=s.W;for(let o=0;o<t;o++){let a=0;for(let l=-10;l<=40;l++)a+=e.k[s.wrap(o+l)];a/=51,n[o]=Math.max(-i*.36,Math.min(i*.36,a*260))}const r=new Float32Array(t);for(let o=0;o<t;o++){let a=0;for(let l=-25;l<=25;l++)a+=n[s.wrap(o+l)];r[o]=a/51}return r}class yf{constructor(t,e,n,i,r){this.k=t,this.t=e,this.line=n,this.diff=i,this.R=r,this.offset=(r()-.5)*e.W*.35,this.offT=0,this.mistake=0,this.itemDelay=1+r()*3,this.driftWant=0,this.skill=i.skill*(.92+r()*.1)}think(t,e,n){const i=this.k,r=this.t,o=r.f,a=i.proj;this.offT-=t,this.offT<0&&(this.offT=2+this.R()*4,this.offset=(this.R()-.5)*r.W*.4);const l=i.raceDist()-n.raceDist();let c=1;const h=this.diff.band;n.finished||(l>40?c=1-h*Math.min(1,(l-40)/120):l<-30&&(c=1+h*Math.min(1.4,(-l-30)/100))),i.speedMul=this.diff.speed*c*(.97+this.skill*.04);const u=7+Math.abs(i.v)*.55,f=r.wrap(a.i+Math.round(u/r.ds));let d=this.line[f]+this.offset*.6;for(const b of e){if(b===i)continue;const R=b.raceDist()-i.raceDist();R>0&&R<9&&Math.abs(b.proj.d-d)<2.2&&(d+=(b.proj.d>d?-1:1)*2.6)}d=Math.max(-r.W/2+1.2,Math.min(r.W/2-1.2,d));const p=o.x[f]+r.rightX(f)*d,_=o.z[f]+r.rightZ(f)*d,g=Math.atan2(p-i.x,_-i.z);let m=g1(g,i.h);this.mistake>0?(this.mistake-=t,m+=.25):this.R()<t*(1-this.skill)*.12&&(this.mistake=.4+this.R()*.5);let w=Math.max(-1,Math.min(1,m*2.4)),x=0;for(let b=4;b<60;b+=4)x=Math.max(x,Math.abs(o.k[r.wrap(a.i+b)]));const v=Math.sqrt(19/Math.max(x,.001))*(.9+this.skill*.25);let M=1,S=0;i.v>v+2&&(M=0,S=Math.min(1,(i.v-v)/8));const T=Math.abs(o.k[a.i]);let C=!1;this.skill>.6&&T>.018&&i.v>14?this.driftWant=Math.min(1,this.driftWant+t*2):this.driftWant=Math.max(0,this.driftWant-t*3),this.driftWant>.5&&(C=!0),i.drift&&-Math.sign(o.k[a.i])!==i.drift&&T>.006&&(C=!1),i.drift&&(w=Math.max(-1,Math.min(1,m*3)));let y=!1;return i.item&&i.roulette<=0&&(this.itemDelay-=t,this.itemDelay<0&&this.R()<this.diff.items&&(i.item==="boost"?y=T<.008:i.item==="thorns"?y=e.some(b=>b!==i&&i.raceDist()-b.raceDist()>2&&i.raceDist()-b.raceDist()<25):i.item==="bat"&&(y=e.some(b=>b!==i&&b.raceDist()-i.raceDist()>5&&b.raceDist()-i.raceDist()<90)),y&&(this.itemDelay=2+this.R()*4)),this.itemDelay<-8&&(y=!0)),{steer:w,throttle:M,brake:S,drift:C,item:y}}}class Mf{constructor(t,e,n){this.max=t,this.n=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.grow=new Float32Array(t),this.drag=new Float32Array(t),this.grav=new Float32Array(t);const i=new _e;i.setAttribute("position",new Se(this.pos,3).setUsage(ho)),i.setAttribute("color",new Se(this.col,3).setUsage(ho)),i.setAttribute("size",new Se(this.size,1).setUsage(ho)),i.setAttribute("alpha",new Se(this.alpha,1).setUsage(ho)),this.geo=i;const r=new $e({uniforms:{map:{value:n},scale:{value:400}},transparent:!0,depthWrite:!1,blending:e?Gn:ds,vertexColors:!0,vertexShader:"attribute float size; attribute float alpha; varying vec3 vC; varying float vA; uniform float scale; void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = size*scale/(-mv.z); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, t.a*vA); if (gl_FragColor.a < 0.01) discard; }"});this.points=new Ys(i,r),this.points.frustumCulled=!1,this.points.renderOrder=5}spawn(t,e,n,i,r,o,a,l,c,h,u,{grow:f=0,drag:d=1.5,grav:p=0}={}){let _=this.n<this.max?this.n++:Math.floor(Math.random()*this.max);this.pos[_*3]=t,this.pos[_*3+1]=e,this.pos[_*3+2]=n,this.vel[_*3]=i,this.vel[_*3+1]=r,this.vel[_*3+2]=o,this.col[_*3]=a,this.col[_*3+1]=l,this.col[_*3+2]=c,this.size[_]=h,this.life[_]=u,this.maxLife[_]=u,this.grow[_]=f,this.drag[_]=d,this.grav[_]=p,this.alpha[_]=1}update(t){let e=0;for(;e<this.n;){if(this.life[e]-=t,this.life[e]<=0){this.n--,this.copy(this.n,e);continue}const n=Math.max(0,1-this.drag[e]*t);this.vel[e*3]*=n,this.vel[e*3+1]=this.vel[e*3+1]*n-this.grav[e]*t,this.vel[e*3+2]*=n,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t,this.size[e]+=this.grow[e]*t;const i=this.life[e]/this.maxLife[e];this.alpha[e]=Math.min(1,i*2.2),e++}for(let n=this.n;n<Math.min(this.n+8,this.max);n++)this.alpha[n]=0;this.geo.setDrawRange(0,this.n);for(const n of["position","color","size","alpha"])this.geo.attributes[n].needsUpdate=!0}copy(t,e){for(let n=0;n<3;n++)this.pos[e*3+n]=this.pos[t*3+n],this.vel[e*3+n]=this.vel[t*3+n],this.col[e*3+n]=this.col[t*3+n];this.size[e]=this.size[t],this.life[e]=this.life[t],this.maxLife[e]=this.maxLife[t],this.grow[e]=this.grow[t],this.drag[e]=this.drag[t],this.grav[e]=this.grav[t],this.alpha[e]=this.alpha[t]}}const Sf=[[1,1,1],[.35,.65,1.6],[1.8,.75,.2],[1.4,.35,2],[1.9,.2,.35]];class v1{constructor(t,e){const n=va(),i=e==="low"?.5:1;this.add=new Mf(Math.round(1400*i),!0,n),this.smoke=new Mf(Math.round(500*i),!1,n),t.add(this.add.points),t.add(this.smoke.points),this.mul=i}setScale(t){this.add.points.material.uniforms.scale.value=t*.6,this.smoke.points.material.uniforms.scale.value=t*.6}sparks(t,e,n,i,r=2,o=[0,0]){const a=Sf[i]||Sf[0];for(let l=0;l<r*this.mul;l++)this.add.spawn(t,e,n,o[0]*4+(Math.random()-.5)*5,1.5+Math.random()*3.5,o[1]*4+(Math.random()-.5)*5,a[0],a[1],a[2],.16+Math.random()*.12,.25+Math.random()*.25,{drag:2,grav:14})}flame(t,e,n,i,r,o,a=1){const l=a===4?[1.6,.5,2]:a>=3?[1.5,.35,2.1]:[2,.55,.18];this.add.spawn(t,e,n,i+(Math.random()-.5),r+Math.random()*.5,o+(Math.random()-.5),l[0],l[1],l[2],.42+Math.random()*.2,.18+Math.random()*.1,{grow:-1.2,drag:3}),this.add.spawn(t,e,n,i*.6,r,o*.6,1.6,1.3,1.6,.18,.08,{drag:2})}dust(t,e,n,i=.5,r=.42,o=.4,a=1){this.smoke.spawn(t,e,n,(Math.random()-.5)*1.5,.6+Math.random(),(Math.random()-.5)*1.5,i,r,o,.6*a,.6+Math.random()*.4,{grow:2.2*a,drag:1.2})}burst(t,e,n,i,r=24,o=8,a=.3){for(let l=0;l<r*this.mul;l++){const c=Math.random()*Math.PI*2,h=(Math.random()-.3)*1.2;this.add.spawn(t,e,n,Math.cos(c)*o*Math.cos(h),Math.sin(h)*o+2,Math.sin(c)*o*Math.cos(h),i[0],i[1],i[2],a*(.6+Math.random()*.8),.4+Math.random()*.4,{drag:2.5,grav:6})}}update(t){this.add.update(t),this.smoke.update(t)}}const x1=["boost","thorns","bat"];function y1(s,t=Math.random){const e={boost:.2+.4*s,thorns:.55-.45*s,bat:.25+.15*s},n=e.boost+e.thorns+e.bat;let i=t()*n;for(const r of x1)if((i-=e[r])<=0)return r;return"boost"}function M1(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,256,256);e.addColorStop(0,"#5b1a8a"),e.addColorStop(1,"#a3122b"),t.fillStyle=e,t.fillRect(0,0,256,256),t.strokeStyle="#ffd27a",t.lineWidth=10,t.strokeRect(12,12,232,232),t.font="700 170px Cinzel, Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#fff",t.shadowColor="#ff2d55",t.shadowBlur=20,t.fillText("?",128,140);const n=new di(s);return n.colorSpace=Ie,n}function S1(){const s=new se,t=Qe(5899796,.45,.1),e=Qe(1443338,.5),n=Qe(989712,.6),i=Qe(2755086,.4);for(let r=0;r<3;r++)at(new on(.62-r*.08,.05,6,18),n,s,[0,.07+r*.03,0],[Math.PI/2,0,r]);for(let r=0;r<14;r++){const o=r/14*Math.PI*2;at(new wn(.045,.22,5),i,s,[Math.cos(o)*.62,.12,Math.sin(o)*.62],[.6*Math.sin(o*3),0,Math.cos(o)*.9])}for(let r=0;r<3;r++)for(let o=0;o<5+r;o++){const a=o/(5+r)*Math.PI*2+r,l=.08+r*.09;at(new Xe(.16-r*.02,10,6,0,Math.PI),r===2?e:t,s,[Math.cos(a)*l,.32-r*.06,Math.sin(a)*l],[.5+r*.35,-a+Math.PI/2,0],[1,1.2,.4])}return at(new Xe(.09,10,8),so(16719936,1.6),s,[0,.38,0]),Ia(s,()=>!1),s}function b1(){const s=new se,t=Qe(1182232,.4,.2);at(new Xe(.28,12,8),t,s,null,null,[1,.9,1.4]),at(new Xe(.2,12,8),t,s,[0,.12,.32]);for(const i of[-1,1])at(new wn(.07,.22,4),t,s,[i*.1,.32,.32]),at(new Xe(.04,8,6),so(16720968,3),s,[i*.08,.16,.5]);const e=[[0,0],[.5,.25],[1.1,.35],[1.3,.1],[1,-.05],[.8,-.25],[.55,-.1],[.3,-.28],[.1,-.08]],n=[];for(const i of[-1,1]){const r=new se;r.position.set(i*.18,.05,0),s.add(r),r.userData.keep=!0,at(kr(e,.03,.01,2),Qe(2755130,.5,.1,{emissive:3149898,emissiveIntensity:1}),r,[0,0,0],[Math.PI/2,0,0]),i<0&&(r.scale.x=-1),n.push(r)}return Ia(s,i=>i.userData.keep),s.userData.wings=n,s.scale.setScalar(1.3),s}class w1{constructor(t,e,n,i,r){this.scene=t,this.t=e,this.fx=i,this.audio=r,this.boxes=[],this.traps=[],this.bats=[];const o=M1(),a=new le({map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:.9,roughness:.25,metalness:.2,transparent:!0,opacity:.92}),l=new ne(1.25,1.25,1.25),c=e.length,h=n.itemRows||[],u=5;this.boxMesh=new fh(l,a,h.length*u),this.boxMesh.frustumCulled=!1,t.add(this.boxMesh);for(const f of h)for(let d=0;d<u;d++){const p=(d-(u-1)/2)*(e.W/u)*.95,_=f*c,g=e.pos(_,p);this.boxes.push({x:g.x,y:g.y+1.3,z:g.z,s:_,d:p,alive:1,t:0,ph:Math.random()*6})}this.roseProto=S1(),this.batProto=b1(),this.dummy=new Re,this.pads=(n.boostPads||[]).map(f=>({s:f*c,d:0})),this.padMesh=this.buildPads()}buildPads(){const t=document.createElement("canvas");t.width=128,t.height=256;const e=t.getContext("2d");e.fillStyle="#1a0510",e.fillRect(0,0,128,256);for(let o=0;o<3;o++){const a=200-o*70,l=e.createLinearGradient(0,a,0,a-60);l.addColorStop(0,"#ff2d55"),l.addColorStop(1,"#ffb070"),e.fillStyle=l,e.beginPath(),e.moveTo(14,a),e.lineTo(64,a-55),e.lineTo(114,a),e.lineTo(114,a-22),e.lineTo(64,a-77),e.lineTo(14,a-22),e.closePath(),e.fill()}const n=new di(t);n.colorSpace=Ie;const i=new le({map:n,emissive:16777215,emissiveMap:n,emissiveIntensity:1.4,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2}),r=new se;for(const o of this.pads)for(const a of[-2.4,2.4]){const l=this.t.idxAt(o.s),c=this.t.pos(o.s,a),h=new St(new ke(3.6,5.2),i);h.rotation.order="YXZ",h.rotation.set(-Math.PI/2,this.t.heading(l)+Math.PI,0),h.position.set(c.x,c.y+.05,c.z),r.add(h)}return this.scene.add(r),r}useItem(t,e,n){const i=t.item;if(!(!i||t.roulette>0)){if(t.item=null,i==="boost")t.giveBoost(1.7,5),this.audio?.play("boost",t);else if(i==="thorns"){const o=t.x+Math.sin(t.h)*-3.2,a=t.z+Math.cos(t.h)*-3.2,l=this.t.project(o,a,t.proj.i,{}),c=this.roseProto.clone(),h=this.t.height(l.i,l.fr,l.d);if(c.position.set(o,h,a),this.scene.add(c),this.traps.push({m:c,x:o,y:h,z:a,owner:t,arm:.4,life:60}),this.audio?.play("drop",t),this.traps.length>12){const u=this.traps.shift();this.scene.remove(u.m)}}else if(i==="bat"){const r=n.indexOf(t),o=r>0?n[r-1]:null,a=this.batProto.clone();a.userData.wings=[a.children.find(l=>l.userData.keep),a.children.filter(l=>l.userData.keep)[1]],this.scene.add(a),this.bats.push({m:a,s:t.proj.s+2.5,d:t.proj.d,y:t.y+1,owner:t,target:o,life:9,x:t.x,z:t.z,homing:!1}),this.audio?.play("bat",t)}}}update(t,e,n,i){const r=this.t,o=r.length;let a=0;for(const l of this.boxes){l.alive||(l.t+=t,l.t>3&&(l.alive=1,l.t=0,l.grow=0)),l.alive&&l.grow<1&&(l.grow=Math.min(1,(l.grow||0)+t*3));const c=l.alive?l.grow??1:1e-4;if(this.dummy.position.set(l.x,l.y+Math.sin(e*2.5+l.ph)*.18,l.z),this.dummy.rotation.set(e*.9+l.ph,e*1.3+l.ph,.4),this.dummy.scale.setScalar(c),this.dummy.updateMatrix(),this.boxMesh.setMatrixAt(a++,this.dummy.matrix),l.alive&&l.grow>=.5){for(const h of n)if((h.x-l.x)**2+(h.z-l.z)**2<4&&Math.abs(h.y+.7-l.y)<2){if(l.alive=0,l.t=0,this.fx.burst(l.x,l.y,l.z,[1.4,.4,1.8],20,7,.25),!h.item&&h.roulette<=0){const u=i.indexOf(h)/Math.max(1,n.length-1);h.roulette=h.isPlayer?1.5:1,h.pending=y1(u),this.audio?.play("box",h)}break}}}this.boxMesh.instanceMatrix.needsUpdate=!0;for(const l of n)l.roulette>0&&(l.roulette-=t,l.roulette<=0&&(l.item=l.pending,l.pending=null,l.emit({type:"itemReady",item:l.item})));for(const l of n)for(const c of this.pads)((l.proj.s-c.s)%o+o)%o<5.2&&Math.abs(l.proj.d)<4.3&&l.onGround&&l.boost<.9&&l.giveBoost(1.1,6);for(let l=this.traps.length-1;l>=0;l--){const c=this.traps[l];if(c.arm-=t,c.life-=t,c.m.rotation.y+=t*.6,c.life<=0){this.scene.remove(c.m),this.traps.splice(l,1);continue}if(!(c.arm>0)){for(const h of n)if((h.x-c.x)**2+(h.z-c.z)**2<1.5*1.5&&Math.abs(h.y-c.y)<1.5){h.hit("thorns")&&(this.fx.burst(c.x,c.y+.4,c.z,[1.6,.1,.25],26,6,.3),this.audio?.play("hit",h),h.hitBy=c.owner),this.scene.remove(c.m),this.traps.splice(l,1);break}}}for(let l=this.bats.length-1;l>=0;l--){const c=this.bats[l];c.life-=t;let h=c.target&&!c.target.finished?c.target:null;if(h&&((h.proj.s-c.s)%o+o)%o<22&&(c.homing=!0),c.homing&&h){const d=h.x-c.x,p=h.z-c.z,_=h.y+.8-c.y,g=Math.hypot(d,p)||1,m=52;if(c.x+=d/g*m*t,c.z+=p/g*m*t,c.y+=_*Math.min(1,t*6),c.m.rotation.y=Math.atan2(d,p),g<1.6){h.hit("bat")&&(this.audio?.play("hit",h),h.hitBy=c.owner),this.fx.burst(c.x,c.y,c.z,[1.2,.4,2],34,9,.35),this.scene.remove(c.m),this.bats.splice(l,1);continue}const w=r.project(c.x,c.z,r.idxAt(c.s),{});c.s=w.s}else{c.s+=46*t;const d=h?h.proj.d:c.d;c.d+=(d-c.d)*Math.min(1,t*2);const p=r.pos(c.s,c.d);c.x=p.x,c.z=p.z,c.y+=(p.y+1.2-c.y)*Math.min(1,t*5),c.m.rotation.y=r.heading(r.idxAt(c.s))}c.m.position.set(c.x,c.y+Math.sin(e*9)*.15,c.z);const u=Math.sin(e*26)*.7,f=c.m.children.filter(d=>d.userData.keep);f[0]&&(f[0].rotation.z=u),f[1]&&(f[1].rotation.z=-u),Math.random()<.8&&this.fx.add.spawn(c.x,c.y,c.z,0,.3,0,.9,.25,1.6,.35,.35,{grow:-.6,drag:1});for(const d of n)if(!(d===c.owner||d===h)&&(d.x-c.x)**2+(d.z-c.z)**2<1.4*1.4&&Math.abs(d.y+.8-c.y)<1.5){d.hit("bat")&&this.audio?.play("hit",d),this.fx.burst(c.x,c.y,c.z,[1.2,.4,2],30,8,.3),c.life=0;break}c.life<=0&&(this.scene.remove(c.m),this.bats.splice(l,1))}}}let Zt=null,Gs,Js,In,bn=null,$s=null,Ai=null,ql=null,qd=null;const Sa={music:.55,sfx:.8};function T1(){if(Zt)return Zt.state==="suspended"&&Zt.resume(),Zt;const s=window.AudioContext||window.webkitAudioContext;return s?(Zt=new s({latencyHint:"interactive"}),Gs=Zt.createDynamicsCompressor(),Gs.threshold.value=-8,Gs.ratio.value=6,Gs.connect(Zt.destination),Js=Zt.createGain(),Js.gain.value=Sa.music,Js.connect(Gs),In=Zt.createGain(),In.gain.value=Sa.sfx,In.connect(Gs),Zt):null}function Ch(s,t){Sa.music=s,Sa.sfx=t,Js&&(Js.gain.value=s,In.gain.value=t)}function E1(s){Zt&&(s?Zt.suspend():Zt.resume())}let Oc=null;function jl(){if(Oc)return Oc;const s=Zt.createBuffer(1,Zt.sampleRate*1.5,Zt.sampleRate),t=s.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return Oc=s}function jd(s,t,e,n,i,r=1e-4){s.gain.cancelScheduledValues(t),s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(n,t+e),s.gain.exponentialRampToValueAtTime(r,t+e+i)}function Ve(s,t,e,n="square",i=.2,r=In,o=0){const a=Zt.createOscillator(),l=Zt.createGain();a.type=n,a.frequency.setValueAtTime(s,t),o&&a.frequency.exponentialRampToValueAtTime(Math.max(20,s*o),t+e),jd(l,t,.005,i,e),a.connect(l),l.connect(r),a.start(t),a.stop(t+e+.05)}function os(s,t,e,n,i=.3,r=1,o="bandpass"){const a=Zt.createBufferSource();a.buffer=jl();const l=Zt.createBiquadFilter();l.type=o,l.Q.value=r,l.frequency.setValueAtTime(e,s),l.frequency.exponentialRampToValueAtTime(n,s+t);const c=Zt.createGain();jd(c,s,.01,i,t),a.connect(l),l.connect(c),c.connect(In),a.start(s),a.stop(s+t+.05)}function A1(s=2.4){const e=new Float32Array(512);for(let n=0;n<512;n++){const i=n*2/512-1;e[n]=Math.tanh(i*s)/Math.tanh(s)}return e}let Bc=null;function R1(){if(!Zt||bn)return;Bc||(Bc=A1(2.2));const s=Zt.createOscillator();s.type="sine";const t=Zt.createOscillator();t.type="triangle";const e=Zt.createOscillator();e.type="sawtooth";const n=Zt.createGain();n.gain.value=.52;const i=Zt.createGain();i.gain.value=.55;const r=Zt.createGain();r.gain.value=.34;const o=Zt.createWaveShaper();o.curve=Bc,o.oversample="2x";const a=Zt.createBiquadFilter();a.type="lowpass",a.frequency.value=320,a.Q.value=.7;const l=Zt.createBiquadFilter();l.type="lowpass",l.frequency.value=460,l.Q.value=.65;const c=Zt.createBufferSource();c.buffer=jl(),c.loop=!0;const h=Zt.createBiquadFilter();h.type="lowpass",h.frequency.value=210,h.Q.value=.7;const u=Zt.createGain();u.gain.value=.14;const f=Zt.createGain();f.gain.value=0,s.connect(n),n.connect(f),t.connect(i),i.connect(a),e.connect(o),o.connect(r),r.connect(a),a.connect(l),l.connect(f),c.connect(h),h.connect(u),u.connect(f),f.connect(In),s.start(),t.start(),e.start(),c.start();const d=Zt.createBufferSource();d.buffer=jl(),d.loop=!0;const p=Zt.createBiquadFilter();p.type="bandpass",p.frequency.value=680,p.Q.value=1.6;const _=Zt.createGain();_.gain.value=0,d.connect(p),p.connect(_),_.connect(In),d.start(),bn={sub:s,core:t,growl:e,exSrc:c,lp1:a,lp2:l,exLp:h,g:f},$s={dn:d,df:p,dg:_}}function Ph(){if(!bn)return;const s=Zt.currentTime;bn.g.gain.setTargetAtTime(0,s,.1),$s.dg.gain.setTargetAtTime(0,s,.05);const t=bn,e=$s;setTimeout(()=>{try{t.sub.stop(),t.core.stop(),t.growl.stop(),t.exSrc.stop(),e.dn.stop()}catch{}},400),bn=null,$s=null}function zc(s,t,e,n,i,r,o){if(!bn)return;const a=Zt.currentTime,l=Math.min(1.25,Math.abs(s)/Math.max(1,t)),c=Math.min(3,Math.floor(l*3.8)),h=Math.min(1,l*3.8-c),u=46+c*12+h*34+(r?12:0)+(o?8:0);bn.sub.frequency.setTargetAtTime(u*.5,a,.05),bn.core.frequency.setTargetAtTime(u,a,.045),bn.growl.frequency.setTargetAtTime(u*1.005,a,.045);const f=240+l*240+e*90+(r?120:0);bn.lp1.frequency.setTargetAtTime(f,a,.06),bn.lp2.frequency.setTargetAtTime(f*1.25,a,.06),bn.exLp.frequency.setTargetAtTime(160+l*180+(r?80:0),a,.06),bn.g.gain.setTargetAtTime(.055+e*.075+l*.045+(r?.025:0),a,.08),$s.dg.gain.setTargetAtTime(n?.035+i*.012:0,a,.05),$s.df.frequency.setTargetAtTime(620+i*110,a,.06)}function rn(s,t={}){if(!Zt)return;const e=Zt.currentTime;switch(s){case"count":Ve(440,e,.28,"square",.18),Ve(880,e,.28,"sine",.08);break;case"go":Ve(880,e,.6,"square",.2),Ve(1320,e,.6,"sine",.1);break;case"box":[988,1319,1568,1976].forEach((n,i)=>Ve(n,e+i*.05,.12,"triangle",.12));break;case"tick":Ve(1200+Math.random()*400,e,.04,"square",.05);break;case"ready":Ve(660,e,.1,"triangle",.15),Ve(990,e+.08,.16,"triangle",.15);break;case"boost":os(e,.55,160,780,.32,.7,"lowpass"),Ve(92,e,.32,"triangle",.22,In,1.8),Ve(184,e+.02,.26,"sine",.12,In,1.5);break;case"tier":Ve(t.tier===1?784:t.tier===2?988:1319,e,.12,"triangle",.1);break;case"hop":os(e,.08,800,400,.08,1,"lowpass");break;case"land":os(e,.15,300,80,.25,1,"lowpass");break;case"trick":Ve(1046,e,.08,"triangle",.12),Ve(1568,e+.07,.12,"triangle",.12);break;case"drop":Ve(300,e,.15,"triangle",.15,In,.6);break;case"bat":os(e,.4,1800,600,.2,6),Ve(1400,e,.3,"sine",.06,In,.5);break;case"hit":os(e,.45,2e3,200,.4,.7),Ve(520,e,.5,"square",.12,In,.3);break;case"wall":os(e,.18,900,150,Math.min(.35,.1+(t.power||0)*.01),1);break;case"bump":os(e,.1,600,200,.15,1);break;case"lap":[523,659,784].forEach((n,i)=>Ve(n,e+i*.08,.16,"square",.1));break;case"final":[587,698,880,1175].forEach((n,i)=>Ve(n,e+i*.1,.22,"square",.12));break;case"win":[523,659,784,1046,784,1046].forEach((n,i)=>Ve(n,e+i*.12,.25,"square",.12));break;case"ui":Ve(880,e,.05,"triangle",.08);break}}const C1=s=>440*Math.pow(2,(s-69)/12);async function bf(s,t){const n=60/s,i=32*n,r=44100,o=new OfflineAudioContext(2,Math.ceil(i*r),r),a=o.createDynamicsCompressor();a.threshold.value=-14,a.ratio.value=4,a.connect(o.destination);const l=o.createBuffer(1,r,r),c=l.getChannelData(0);for(let x=0;x<c.length;x++)c[x]=Math.random()*2-1;const h=o.createConvolver(),u=o.createBuffer(2,r*2,r);for(let x=0;x<2;x++){const v=u.getChannelData(x);for(let M=0;M<v.length;M++)v[M]=(Math.random()*2-1)*Math.pow(1-M/v.length,3)}h.buffer=u;const f=o.createGain();f.gain.value=.22,h.connect(f),f.connect(a);const d=x=>{const v=o.createOscillator(),M=o.createGain();v.frequency.setValueAtTime(140,x),v.frequency.exponentialRampToValueAtTime(42,x+.12),M.gain.setValueAtTime(.9,x),M.gain.exponentialRampToValueAtTime(.001,x+.3),v.connect(M),M.connect(a),v.start(x),v.stop(x+.32)},p=(x,v=.45)=>{const M=o.createBufferSource();M.buffer=l;const S=o.createBiquadFilter();S.type="highpass",S.frequency.value=1400;const T=o.createGain();T.gain.setValueAtTime(v,x),T.gain.exponentialRampToValueAtTime(.001,x+.18),M.connect(S),S.connect(T),T.connect(a),T.connect(h),M.start(x),M.stop(x+.2);const C=o.createOscillator(),y=o.createGain();C.frequency.value=190,y.gain.setValueAtTime(.25,x),y.gain.exponentialRampToValueAtTime(.001,x+.08),C.connect(y),y.connect(a),C.start(x),C.stop(x+.1)},_=(x,v=.1)=>{const M=o.createBufferSource();M.buffer=l;const S=o.createBiquadFilter();S.type="highpass",S.frequency.value=7e3;const T=o.createGain();T.gain.setValueAtTime(v,x),T.gain.exponentialRampToValueAtTime(.001,x+.05),M.connect(S),S.connect(T),T.connect(a),M.start(x),M.stop(x+.06)},g=(x,v,M,S,T,C,y=0,b=a,R=1)=>{const F=o.createBiquadFilter();F.type="lowpass",F.frequency.setValueAtTime(C*2,v),F.frequency.exponentialRampToValueAtTime(C,v+Math.min(M,.3)),F.Q.value=R;const z=o.createGain();z.gain.setValueAtTime(1e-4,v),z.gain.exponentialRampToValueAtTime(T,v+.01),z.gain.setValueAtTime(T,v+M*.8),z.gain.exponentialRampToValueAtTime(1e-4,v+M);for(const B of y?[-y,y]:[0]){const H=o.createOscillator();H.type=S,H.frequency.value=C1(x),H.detune.value=B,H.connect(F),H.start(v),H.stop(v+M+.02)}F.connect(z),z.connect(b)},m=[[50,[62,65,69]],[46,[58,62,65]],[48,[60,64,67]],[45,[57,60,64]]],w=[0,1,2,1,2,0,1,2];for(let x=0;x<8;x++){const[v,M]=m[x%4],S=x*4*n;for(let T=0;T<8;T++){const C=S+T*n/2;(T%4===0||t&&T===3||T===6&&x%2)&&d(C),(T===2||T===6)&&p(C),_(C,T%2?.06:.11),t&&_(C+n/4,.04),g(v-12+(T%2?12:0)*0,C,n/2*.9,"sawtooth",.22,420,6),g(M[w[T]]+12,C,n/2*.85,"square",.05,2400,0,a)}for(const T of M)g(T,S,4*n,"sawtooth",.035,1500,12,h);for(const T of M)g(T,S,4*n,"triangle",.05,2e3,0);for(const T of[0,1.5,3])g(v,S+T*n,n*.45,"sawtooth",.08,1800,9,a,2),g(v+7,S+T*n,n*.45,"sawtooth",.07,1800,9,a,2);if(t){const T=[74,72,77,76][x%4];g(T,S,n*1.5,"square",.06,3e3,5,h),g(T-2,S+n*2,n*1.5,"square",.05,3e3,5,h)}}return o.startRendering()}async function P1(s=132){if(!(!Zt||ql))try{ql=await bf(s,!1),qd=await bf(s*1.06,!0)}catch(t){console.warn("music",t)}}function La(s=!1){if(!Zt)return;Da();const t=s?qd:ql;if(!t)return;Ai=Zt.createBufferSource(),Ai.buffer=t,Ai.loop=!0;const e=Zt.createGain();e.gain.value=1e-4,e.gain.exponentialRampToValueAtTime(1,Zt.currentTime+.6),Ai.connect(e),e.connect(Js),Ai.start(),Ai._g=e}function Da(){if(Ai){const s=Ai;try{s._g.gain.setTargetAtTime(1e-4,Zt.currentTime,.15),s.stop(Zt.currentTime+.6)}catch{}Ai=null}}let Yd=!0;function Kd(s){Yd=s}function kn(s){if(Yd&&navigator.vibrate)try{navigator.vibrate(s)}catch{}}class I1{constructor(t){this.keys=new Set,this.touchSteer=0,this.touchDrift=!1,this.touchBrake=!1,this.itemQueued=!1,this.pauseQueued=!1,this.usingTouch=matchMedia("(pointer: coarse)").matches,this.stickId=null,this.stickX0=0,addEventListener("keydown",e=>{(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," ","Space"].includes(e.key)||e.code==="Space")&&e.preventDefault(),!e.repeat&&(this.keys.add(e.code),(e.code==="KeyE"||e.code==="ControlLeft"||e.code==="ControlRight"||e.code==="KeyX")&&(this.itemQueued=!0),(e.code==="Escape"||e.code==="KeyP")&&(this.pauseQueued=!0),this.usingTouch=!1)}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>this.keys.clear()),this.root=t,this.buildTouch()}buildTouch(){const t=document.createElement("div");t.className="touch",t.innerHTML='<div class="stick-zone"><div class="stick-base"><div class="stick-knob"></div></div></div><div class="tbtns"><button class="tb tb-item" data-b="item"><i></i><span data-t="item"></span></button><button class="tb tb-brake" data-b="brake"><span data-t="brake"></span></button><button class="tb tb-drift" data-b="drift"><span data-t="drift"></span></button></div>',this.root.appendChild(t),this.touchEl=t;const e=t.querySelector(".stick-zone"),n=t.querySelector(".stick-base"),i=t.querySelector(".stick-knob"),r=60;e.addEventListener("pointerdown",a=>{this.stickId===null&&(this.stickId=a.pointerId,this.stickX0=a.clientX,this.stickY0=a.clientY,n.style.left=a.clientX+"px",n.style.top=a.clientY+"px",n.classList.add("on"),e.setPointerCapture(a.pointerId),this.usingTouch=!0,a.preventDefault())}),e.addEventListener("pointermove",a=>{if(a.pointerId!==this.stickId)return;const l=Math.max(-r,Math.min(r,a.clientX-this.stickX0));this.touchSteer=Math.sign(l)*Math.min(1,Math.pow(Math.abs(l)/r,.85)*1.05),i.style.transform="translateX("+l+"px)"}),this.dbg={};const o=a=>{this.dbg[a.type]=(this.dbg[a.type]||0)+1,a.pointerId===this.stickId&&(this.stickId=null,this.touchSteer=0,i.style.transform="",n.classList.remove("on"))};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o);for(const a of t.querySelectorAll(".tb")){const l=a.dataset.b;a.addEventListener("pointerdown",h=>{h.preventDefault(),a.setPointerCapture(h.pointerId),a.classList.add("down"),this.usingTouch=!0,l==="item"&&(this.itemQueued=!0),l==="drift"&&(this.touchDrift=!0),l==="brake"&&(this.touchBrake=!0)});const c=()=>{a.classList.remove("down"),l==="drift"&&(this.touchDrift=!1),l==="brake"&&(this.touchBrake=!1)};a.addEventListener("pointerup",c),a.addEventListener("pointercancel",c),a.addEventListener("lostpointercapture",c)}}show(t){this.touchEl.classList.toggle("show",t&&this.usingTouch)}read(){const t=this.keys;let e=0;(t.has("ArrowLeft")||t.has("KeyA"))&&(e-=1),(t.has("ArrowRight")||t.has("KeyD"))&&(e+=1);const n=t.has("ArrowUp")||t.has("KeyW"),i=t.has("ArrowDown")||t.has("KeyS"),r=t.has("Space")||t.has("ShiftLeft")||t.has("ShiftRight")||this.touchDrift;this.usingTouch&&(e=this.touchSteer);const o={steer:-e,throttle:this.usingTouch?this.touchBrake?0:1:n?1:0,brake:this.usingTouch?this.touchBrake?1:0:i?1:0,drift:r,item:this.itemQueued};return this.itemQueued=!1,o}takePause(){const t=this.pauseQueued;return this.pauseQueued=!1,t}}const L1="modulepreload",D1=function(s,t){return new URL(s,t).href},wf={},as=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let o=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");i=o(e.map(h=>{if(h=D1(h,n),h in wf)return;wf[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const g=a[_];if(g.href===h&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":L1,u||(p.as="script"),p.crossOrigin="",p.href=h,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((_,g)=>{p.addEventListener("load",_),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},Zd="eve-kart-demo-lang",oo=[{id:"pl",short:"PL",name:"Polski",html:"pl"},{id:"en",short:"EN",name:"English",html:"en"},{id:"es",short:"ES",name:"Español",html:"es"},{id:"pt",short:"PT",name:"Português",html:"pt"},{id:"it",short:"IT",name:"Italiano",html:"it"},{id:"fr",short:"FR",name:"Français",html:"fr"},{id:"de",short:"DE",name:"Deutsch",html:"de"},{id:"ja",short:"JA",name:"日本語",html:"ja"},{id:"zh",short:"中文",name:"简体中文",html:"zh-Hans"}],N1=oo.map(s=>s.id),ca=s=>{const t=String(s||"").toLowerCase().replace("_","-").split("-")[0];return N1.includes(t)?t:null};function U1(){try{const s=ca(new URLSearchParams(location.search).get("lang"));if(s)return s}catch{}try{const s=ca(localStorage.getItem(Zd));if(s)return s}catch{}for(const s of[...navigator.languages||[],navigator.language||""]){const t=ca(s);if(t)return t}return"en"}let ci=U1();const Gr={},F1=Object.assign({"./locales/de.js":()=>as(()=>import("./de-CdkYrQs8.js"),[],import.meta.url),"./locales/es.js":()=>as(()=>import("./es-1vpHSO3F.js"),[],import.meta.url),"./locales/fr.js":()=>as(()=>import("./fr-b8o0rzqg.js"),[],import.meta.url),"./locales/it.js":()=>as(()=>import("./it-fsypAF3k.js"),[],import.meta.url),"./locales/ja.js":()=>as(()=>import("./ja-CO1eUFCN.js"),[],import.meta.url),"./locales/pt.js":()=>as(()=>import("./pt-BXTjEBDI.js"),[],import.meta.url),"./locales/zh.js":()=>as(()=>import("./zh-BzHoisvy.js"),[],import.meta.url)});function Jd(s){if(s==="pl"||s==="en"||Gr[s])return Promise.resolve();const t=F1["./locales/"+s+".js"];return t?t().then(e=>{Gr[s]=e.default}).catch(()=>{Gr[s]={}}):Promise.resolve()}const ba=()=>ci;function Ct(s,t){return{pl:s,en:t}}function O1(s,t){if(s==null)return"";let e;return typeof s=="string"?e=s:ci==="pl"?e=s.pl:ci==="en"?e=s.en:e=Gr[ci]&&Gr[ci][s.en]||s.en,e}const de=(s,t)=>O1(B1[s]);async function $d(s,{syncUrl:t=!0}={}){if(s=ca(s),!!s){await Jd(s),ci=s;try{localStorage.setItem(Zd,ci)}catch{}if(document.documentElement.lang=(oo.find(e=>e.id===ci)||oo[1]).html,document.title="Eve Kart — "+de("demoTitle"),t){const e=new URL(location.href);e.searchParams.set("lang",ci),history.replaceState(null,"",e.pathname+e.search+e.hash)}}}function kc(s){switch(ci){case"en":return s+(s===1?"st":s===2?"nd":s===3?"rd":"th");case"fr":return s+(s===1?"er":"e");case"es":case"it":case"pt":return s+"º";case"ja":return s+"位";case"zh":return"第"+s+"名";default:return s+"."}}const B1={demoTitle:Ct("Demo · Crimson Cathedral","Demo · Crimson Cathedral"),subtitle:Ct("Wyścigi pod szkarłatnym księżycem","Racing under the crimson moon"),play:Ct("Graj","Race"),settings:Ct("Ustawienia","Settings"),back:Ct("Wstecz","Back"),tapToStart:Ct("Dotknij, aby zacząć","Tap to start"),chooseRacer:Ct("Wybierz kierowcę","Choose your racer"),comingSoon:Ct("Wkrótce","Coming soon"),moreSoon:Ct("Kolejne kierowczynie dołączą wkrótce","More racers are joining soon"),socials:Ct("Strona i profile","Website & socials"),speed:Ct("Prędkość","Speed"),accel:Ct("Przyspieszenie","Acceleration"),handling:Ct("Prowadzenie","Handling"),weight:Ct("Waga","Weight"),kart:Ct("Gokart","Kart"),homeTrack:Ct("Tor domowy","Home track"),evetag:Ct("Gotycka gitarzystka nocy","Gothic guitarist of the night"),difficulty:Ct("Poziom trudności","Difficulty"),easy:Ct("Łatwy","Easy"),normal:Ct("Normalny","Normal"),hard:Ct("Trudny","Hard"),startRace:Ct("Startuj","Start race"),laps3:Ct("3 okrążenia · 6 kierowców","3 laps · 6 racers"),loading:Ct("Ładowanie toru…","Loading track…"),tip1:Ct("Przytrzymaj drift w zakręcie, aż iskry zmienią kolor na fioletowy — puść, by dostać turbo.","Hold drift through a corner until the sparks turn purple, then let go for a turbo."),tip2:Ct("Na skoczni naciśnij drift w powietrzu — trik daje doładowanie przy lądowaniu.","Press drift in mid-air off the ramp: a trick gives you a boost when you land."),tip3:Ct("Kolczastą Różę zostawiasz za sobą. Widmowy Nietoperz sam goni rywala przed tobą.","The Thorn Rose is dropped behind you. The Spectral Bat chases the racer ahead of you."),tip4:Ct("Świecące strzałki na drodze dają krótkie przyspieszenie.","Glowing arrows on the road give you a quick boost."),lap:Ct("Okr.","Lap"),finalLap:Ct("Ostatnie okrążenie!","Final lap!"),wrongWay:Ct("Zły kierunek!","Wrong way!"),go:Ct("START!","GO!"),finish:Ct("Meta!","Finish!"),results:Ct("Wyniki","Results"),time:Ct("Czas","Time"),bestLap:Ct("Najlepsze okrążenie","Best lap"),victory:Ct("Zwycięstwo!","Victory!"),podium:Ct("Podium!","Podium!"),finished:Ct("Ukończono","Finished"),raceAgain:Ct("Jeszcze raz","Race again"),menu:Ct("Menu","Menu"),changeRacer:Ct("Zmień kierowcę","Change racer"),paused:Ct("Pauza","Paused"),resume:Ct("Wznów","Resume"),restart:Ct("Od nowa","Restart"),quit:Ct("Wyjdź do menu","Quit to menu"),language:Ct("Język","Language"),quality:Ct("Grafika","Graphics"),low:Ct("Niska","Low"),medium:Ct("Średnia","Medium"),high:Ct("Wysoka","High"),qualityHint:Ct("Niższa jakość = płynniej na słabszych telefonach. Zmiana obowiązuje od następnego wyścigu.","Lower = smoother on weaker phones. Applies from the next race."),haptics:Ct("Wibracje","Vibration"),on:Ct("Wł.","On"),off:Ct("Wył.","Off"),music:Ct("Muzyka","Music"),sfx:Ct("Efekty","Sound effects"),controls:Ct("Sterowanie","Controls"),ctrlKeys:Ct("Klawiatura: ←/→ lub A/D — skręt · ↑/W — gaz · ↓/S — hamulec · Spacja/Shift — drift · E/Ctrl — przedmiot · Esc — pauza","Keyboard: ←/→ or A/D steer · ↑/W gas · ↓/S brake · Space/Shift drift · E/Ctrl item · Esc pause"),ctrlTouch:Ct("Dotyk: lewy kciuk — przesuwaj, by skręcać (gaz jest automatyczny) · prawy kciuk — DRIFT, PRZEDMIOT i HAMULEC","Touch: left thumb slides to steer (gas is automatic) · right thumb: DRIFT, ITEM and BRAKE"),drift:Ct("DRIFT","DRIFT"),item:Ct("PRZEDMIOT","ITEM"),brake:Ct("HAMULEC","BRAKE"),rotate:Ct("Obróć telefon poziomo","Turn your phone sideways"),playAnyway:Ct("Graj mimo to","Play anyway"),boost:Ct("Nocny Zryw","Night Rush"),thorns:Ct("Kolczasta Róża","Thorn Rose"),bat:Ct("Widmowy Nietoperz","Spectral Bat"),you:Ct("Ty","You"),dnf:Ct("w trasie","racing"),fullscreen:Ct("Pełny ekran","Fullscreen"),demoBadge:Ct("DEMO","DEMO")},z1={boost:'<svg viewBox="0 0 64 64"><defs><linearGradient id="ib" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff2d55"/><stop offset=".55" stop-color="#ff7a3a"/><stop offset="1" stop-color="#ffe08a"/></linearGradient></defs><path d="M33 3c3 12 17 18 17 35a18 18 0 0 1-36 0c0-9 5-14 8-18 1 7 4 10 8 10-3-10 0-20 3-27z" fill="url(#ib)" stroke="#3a0610" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 32c2 6 8 9 8 15a8 8 0 0 1-16 0c0-4 3-7 5-9 0 3 2 4 3 4-1-4-1-7 0-10z" fill="#fff4c8" opacity=".9"/></svg>',thorns:'<svg viewBox="0 0 64 64"><path d="M32 33c-2 10 3 18-2 28" stroke="#2f6a2a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M31 45l-8-4M31 53l8-3M30 39l6-3" stroke="#2f6a2a" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="21" r="16" fill="#7a0820" stroke="#2a0208" stroke-width="2"/><path d="M32 8c-8 2-11 10-6 16 5 5 13 2 14-5 1-5-3-9-8-11z" fill="#d0183e"/><path d="M25 19c2 6 10 7 14 1M18 23c3 9 15 13 25 6" stroke="#46030f" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="32" cy="18" r="3" fill="#ff5a7a"/></svg>',bat:'<svg viewBox="0 0 64 64"><path d="M32 24c-2 0-3.5-5-3.5-5L26 25C19 18 9 18 2 23c7 2 10 8 10 14 4-4 10-4 13 1 1-5 4-8 7-8s6 3 7 8c3-5 9-5 13-1 0-6 3-12 10-14-7-5-17-5-24 2l-2.5-6S34 24 32 24z" fill="#1c0a28" stroke="#c070ff" stroke-width="2.2" stroke-linejoin="round"/><circle cx="29.6" cy="28" r="1.8" fill="#ff2448"/><circle cx="34.4" cy="28" r="1.8" fill="#ff2448"/></svg>'},Tf={web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',fb:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1z"/></svg>',x:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.2 3h3l-6.6 7.5L22 21h-6.1l-4.8-6.3L5.6 21H2.6l7-8L2 3h6.2l4.3 5.7L18.2 3zm-1.1 16.2h1.7L7.1 4.7H5.3l11.8 14.5z"/></svg>'},k1=s=>s.socials&&s.socials.length?'<div class="socials"><div class="lbl" data-t="socials">'+de("socials")+'</div><div class="soc-row">'+s.socials.map(t=>'<a class="soc-pill" href="'+t.url+'" target="_blank" rel="noopener noreferrer">'+(Tf[t.id]||Tf.web)+"<span>"+t.label+"</span></a>").join("")+"</div></div>":"",H1='<svg class="bat" viewBox="0 0 64 40"><path d="M32 14c-2 0-3.5-5-3.5-5L26 15C19 8 9 8 2 13c7 2 10 8 10 14 4-4 10-4 13 1 1-5 4-8 7-8s6 3 7 8c3-5 9-5 13-1 0-6 3-12 10-14-7-5-17-5-24 2l-2.5-6S34 14 32 14z"/></svg>',V1='<svg viewBox="0 0 60 80"><path d="M30 8c-9 0-14 7-14 15 0 6 2 10 5 13-8 3-14 10-15 22v14h48V58c-1-12-7-19-15-22 3-3 5-7 5-13 0-8-5-15-14-15z" fill="#ffffff22" stroke="#ffffff44"/><text x="30" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff66">?</text></svg>',qe=s=>'<span data-t="'+s+'">'+de(s)+"</span>";function bi(s){const t=document.createElement("div");return t.innerHTML=s.trim(),t.firstElementChild}function Qd(s=document){for(const t of s.querySelectorAll("[data-t]"))t.textContent=de(t.dataset.t)}const Hc=s=>new URL("assets/"+s,document.baseURI).href;function G1(s,t){const e={};e.title=bi('<section class="screen" id="title"><div class="col"><span class="badge" data-t="demoBadge">'+de("demoBadge")+'</span><h1 class="logo">'+H1+'EVE KART<em>CRIMSON CATHEDRAL</em></h1><p class="sub" data-t="subtitle">'+de("subtitle")+'</p><div class="row"><button class="btn primary" data-a="play">'+qe("play")+'</button><button class="btn ghost" data-a="settings">'+qe("settings")+'</button></div><div class="tload"><div class="loadbar"><i></i></div><div class="loadtxt" style="margin-top:6px">'+qe("loading")+'</div></div></div><div class="langs"></div></section>'),s.appendChild(e.title);const n=e.title.querySelector(".langs");for(const c of oo){const h=bi('<button data-l="'+c.id+'" title="'+c.name+'">'+c.short+"</button>");h.onclick=()=>t.lang(c.id),n.appendChild(h)}e.markLang=()=>{for(const h of s.querySelectorAll("[data-l]"))h.classList.toggle("on",h.dataset.l===ba());const c=s.querySelector("#set-lang");c&&(c.value=ba())},e.setLoad=c=>{for(const h of s.querySelectorAll(".loadbar i"))h.style.width=Math.round(c*100)+"%";e.title.querySelector(".tload").classList.toggle("hidden",c>=1)};const i=ro[0],r=c=>'<span class="pips">'+[1,2,3,4,5].map(h=>'<i class="'+(h<=c?"on":"")+'"></i>').join("")+"</span>";e.select=bi('<section class="screen" id="select"><div class="hdr"><button class="icon-btn" data-a="back" aria-label="back">‹</button><h2 data-t="chooseRacer">'+de("chooseRacer")+'</h2></div><div class="sel-main"><div class="card"><img alt="Eve" src="'+Hc("img/eve_select.webp")+'"><div class="nm">'+i.name+'<small data-t="evetag">'+de("evetag")+'</small></div></div><div class="info"><div class="kv">'+qe("kart")+": <b>"+i.kart.name+'</b></div><div class="kv">'+qe("homeTrack")+": <b>Crimson Cathedral</b></div>"+["speed","accel","handling","weight"].map(c=>'<div class="stat">'+qe(c)+r(i.stats[c])+"</div>").join("")+k1(i)+'<div><div class="lbl" data-t="moreSoon">'+de("moreSoon")+'</div><div class="slots">'+ro.map((c,h)=>c.playable?'<div class="slot cur"><img alt="" src="'+Hc("img/eve_select.webp")+'"></div>':'<div class="slot" style="border-color:'+c.colors.ui+'55">'+V1+'<span data-t="comingSoon">'+de("comingSoon")+"</span></div>").join("")+'</div></div></div></div><div class="sel-foot"><div><div class="lbl" data-t="difficulty">'+de("difficulty")+'</div><div class="seg" id="diff">'+["easy","normal","hard"].map(c=>'<button data-d="'+c+'">'+qe(c)+"</button>").join("")+'</div></div><div class="row"><span class="kv" data-t="laps3">'+de("laps3")+'</span><button class="btn primary" data-a="start">'+qe("startRace")+" ›</button></div></div></section>"),s.appendChild(e.select),e.markDiff=c=>{for(const h of e.select.querySelectorAll("[data-d]"))h.classList.toggle("on",h.dataset.d===c)};for(const c of e.select.querySelectorAll("[data-d]"))c.onclick=()=>t.diff(c.dataset.d);for(const c of e.select.querySelectorAll(".soc-pill"))c.addEventListener("pointerdown",h=>h.stopPropagation()),c.addEventListener("click",h=>{h.stopPropagation(),t.click?.()});e.loading=bi('<section class="screen" id="loading"><h3 data-t="loading">'+de("loading")+'</h3><div class="loadbar"><i></i></div><p class="tip"></p></section>'),s.appendChild(e.loading),e.loading.style.background="linear-gradient(90deg, rgba(11,6,16,.92) 0%, rgba(11,6,16,.55) 45%, rgba(11,6,16,.25) 100%), linear-gradient(0deg, rgba(11,6,16,.9) 0%, rgba(11,6,16,0) 45%), url("+Hc(innerWidth>1e3?"img/keyart.webp":"img/keyart_s.webp")+") center / cover no-repeat #0b0610",e.tip=()=>{const c="tip"+(1+Math.floor(Math.random()*4)),h=e.loading.querySelector(".tip");h.dataset.t=c,h.textContent=de(c)},e.hud=bi('<section class="screen" id="hud"><div class="tl"><div class="itembox"></div><div class="lapbox"><div class="lap"></div><div class="timer"></div></div></div><div class="tr"><canvas class="mini"></canvas><button class="icon-btn pausebtn" data-a="pause" aria-label="pause">❚❚</button></div><div class="posbig"></div><div class="speedo"><span class="kmh">0</span><small>KM/H</small><div class="bar"><i></i></div></div><div class="banner"></div><div class="count"></div><div class="wrong hidden" data-t="wrongWay">'+de("wrongWay")+"</div></section>"),s.appendChild(e.hud);const o=c=>e.hud.querySelector(c);e.h={item:o(".itembox"),lap:o(".lap"),timer:o(".timer"),mini:o(".mini"),pos:o(".posbig"),kmh:o(".kmh"),bar:o(".speedo .bar i"),banner:o(".banner"),count:o(".count"),wrong:o(".wrong")};let a={};e.setHUD=c=>{if(c.lap!==a.lap&&(e.h.lap.innerHTML=de("lap")+" <b>"+c.lap+"</b><small>/"+c.laps+"</small>"),c.time!==a.time&&(e.h.timer.textContent=c.time),c.pos!==a.pos){const u=kc(c.pos).match(/^(\D*)(\d+)(.*)$/);e.h.pos.innerHTML=(u[1]?"<small>"+u[1]+"</small>":"")+u[2]+"<small>"+u[3]+"</small>",a.pos&&(e.h.pos.classList.remove("bump"),e.h.pos.offsetWidth,e.h.pos.classList.add("bump"))}c.kmh!==a.kmh&&(e.h.kmh.textContent=c.kmh,e.h.bar.style.width=Math.min(100,c.kmh/1.5)+"%");const h=c.roulette?"roll":c.item||"";if(h!==a.itemKey||c.roulette&&Math.floor(c.rt*12)!==a.rf){const u=c.roulette?["boost","thorns","bat"][Math.floor(c.rt*12)%3]:c.item;e.h.item.innerHTML=u?z1[u]:"",e.h.item.classList.toggle("ready",!!c.item&&!c.roulette),a.rf=Math.floor(c.rt*12)}e.h.wrong.classList.toggle("hidden",!c.wrong),a={...c,itemKey:h,rf:a.rf}},e.resetHUD=()=>{a={}},e.banner=c=>{const h=e.h.banner;h.textContent=c,h.classList.remove("show"),h.offsetWidth,h.classList.add("show")},e.count=(c,h)=>{e.h.count.innerHTML=c?'<span class="'+(h?"go":"")+'">'+c+"</span>":""},e.results=bi('<section class="screen" id="results"><div class="res"><h2></h2><div class="big"></div><div class="tbl"></div><div class="row" style="margin-top:6px"><button class="btn primary" data-a="again">'+qe("raceAgain")+'</button><button class="btn ghost" data-a="change">'+qe("changeRacer")+'</button><button class="btn ghost" data-a="menu">'+qe("menu")+"</button></div></div></section>"),s.appendChild(e.results),e.showResults=(c,h)=>{const u=e.results,f=c.findIndex(d=>d.me)+1;u.querySelector("h2").textContent=de(f===1?"victory":f<=3?"podium":"finished"),u.querySelector(".big").textContent=kc(f)+" · "+de("time")+" "+h.time+" · "+de("bestLap")+" "+h.best,u.querySelector(".tbl").innerHTML=c.map((d,p)=>'<div class="tr-row'+(d.me?" me":"")+'" style="animation-delay:'+p*.07+'s"><b>'+kc(p+1)+'</b><span><i style="background:'+d.color+'"></i>'+d.name+'</span><span class="tm">'+d.time+"</span></div>").join("")},e.pause=bi('<div class="overlay" id="pause"><div class="panel"><h2 data-t="paused">'+de("paused")+'</h2><div class="btns"><button class="btn primary" data-a="resume">'+qe("resume")+'</button><button class="btn ghost" data-a="restart">'+qe("restart")+'</button><button class="btn ghost" data-a="settings">'+qe("settings")+'</button><button class="btn ghost" data-a="quit">'+qe("quit")+'</button></div><p class="hint" data-t="ctrlKeys">'+de("ctrlKeys")+'</p><p class="hint" data-t="ctrlTouch">'+de("ctrlTouch")+"</p></div></div>"),s.appendChild(e.pause),e.settings=bi('<div class="overlay" id="settings"><div class="panel"><h2 data-t="settings">'+de("settings")+'</h2><div class="set-row"><span data-t="language">'+de("language")+'</span><select id="set-lang">'+oo.map(c=>'<option value="'+c.id+'">'+c.name+"</option>").join("")+'</select></div><div class="set-row"><span data-t="quality">'+de("quality")+'</span><div class="seg" id="set-q">'+["low","medium","high"].map(c=>'<button data-q="'+c+'">'+qe(c)+"</button>").join("")+'</div></div><p class="hint" data-t="qualityHint">'+de("qualityHint")+'</p><div class="set-row"><span data-t="haptics">'+de("haptics")+'</span><div class="seg" id="set-hap"><button data-h="1">'+qe("on")+'</button><button data-h="0">'+qe("off")+'</button></div></div><div class="set-row"><span data-t="music">'+de("music")+'</span><input type="range" id="set-mus" min="0" max="1" step="0.05"></div><div class="set-row"><span data-t="sfx">'+de("sfx")+'</span><input type="range" id="set-sfx" min="0" max="1" step="0.05"></div><div class="lbl" data-t="controls" style="margin-top:4px">'+de("controls")+'</div><p class="hint" data-t="ctrlKeys">'+de("ctrlKeys")+'</p><p class="hint" data-t="ctrlTouch">'+de("ctrlTouch")+'</p><div class="btns"><button class="btn primary" data-a="closeSettings">'+qe("back")+"</button></div></div></div>"),s.appendChild(e.settings);const l=e.settings;l.querySelector("#set-lang").onchange=c=>t.lang(c.target.value);for(const c of l.querySelectorAll("[data-q]"))c.onclick=()=>t.set("quality",c.dataset.q);for(const c of l.querySelectorAll("[data-h]"))c.onclick=()=>t.set("haptics",c.dataset.h==="1");return l.querySelector("#set-mus").oninput=c=>t.set("music",+c.target.value),l.querySelector("#set-sfx").oninput=c=>t.set("sfx",+c.target.value),e.syncSettings=c=>{for(const h of l.querySelectorAll("[data-q]"))h.classList.toggle("on",h.dataset.q===c.quality);for(const h of l.querySelectorAll("[data-h]"))h.classList.toggle("on",h.dataset.h==="1"==!!c.haptics);l.querySelector("#set-mus").value=c.music,l.querySelector("#set-sfx").value=c.sfx,e.markLang()},e.rotate=bi('<div id="rotate"><svg viewBox="0 0 64 64" fill="none" stroke="#ff2d55" stroke-width="3"><rect x="20" y="6" width="24" height="44" rx="4"/><circle cx="32" cy="43" r="2"/></svg><span data-t="rotate">'+de("rotate")+'</span><button class="btn" id="rot-dismiss" type="button" data-t="playAnyway">'+de("playAnyway")+"</button></div>"),s.appendChild(e.rotate),e.setRotate=c=>e.rotate.classList.toggle("on",!!c),e.rotate.querySelector("#rot-dismiss").addEventListener("click",c=>{c.stopPropagation(),t.dismissRotate?.()}),s.addEventListener("click",c=>{const h=c.target.closest("[data-a]");h&&(t.click?.(),t.action(h.dataset.a))}),e.show=c=>{for(const h of["title","select","loading","hud","results"])e[h].classList.toggle("on",h===c)},e.overlay=(c,h)=>e[c].classList.toggle("on",h),e}function W1(s,t){const e=new hh;e.environment=s,e.background=new Bt(722448),e.fog=new lh(722448,9,26);const n=kd(t),i=Gd();n.userData.seat.add(i),Ia(n,v=>v.userData.keep);const r=new se;r.add(n),e.add(r);const o=new St(new Ae(2.6,2.75,.18,64),new le({color:1379096,roughness:.22,metalness:.4}));o.position.y=-.09,o.receiveShadow=!0,r.add(o);const a=new St(new on(2.62,.035,8,96),new le({color:0,emissive:16720968,emissiveIntensity:2.4}));a.rotation.x=Math.PI/2,a.position.y=.01,r.add(a);for(let v=0;v<24;v++){const M=v/24*Math.PI*2,S=new St(new ne(.05,.02,.22),new le({color:0,emissive:v%2?11685375:16720968,emissiveIntensity:1.6}));S.position.set(Math.cos(M)*2.35,.005,Math.sin(M)*2.35),S.rotation.y=-M,r.add(S)}const l=new St(new ps(30,48),new le({color:788240,roughness:.55,metalness:.2}));l.rotation.x=-Math.PI/2,l.position.y=-.18,l.receiveShadow=!0,e.add(l);const c=new le({color:1839648,roughness:.8}),h=new mi;h.moveTo(-1.6,0),h.lineTo(-1.6,3.2),h.quadraticCurveTo(-1.5,5,0,6),h.quadraticCurveTo(1.5,5,1.6,3.2),h.lineTo(1.6,0),h.lineTo(1.3,0),h.lineTo(1.3,3.2),h.quadraticCurveTo(1.2,4.6,0,5.5),h.quadraticCurveTo(-1.2,4.6,-1.3,3.2),h.lineTo(-1.3,0);const u=new Ni(h,{depth:.4,bevelEnabled:!1});for(let v=-2;v<=2;v++){const M=new St(u,c),S=v*.42;M.position.set(Math.sin(S)*9,-.18,-Math.cos(S)*9),M.rotation.y=-S,e.add(M);const T=new St(new ke(2.4,5),new je({color:v%2?3804240:5900828,transparent:!0,opacity:.55}));T.position.copy(M.position).multiplyScalar(1.02),T.position.y=2.4,T.rotation.y=-S,e.add(T)}e.add(new Ad(6970024,1707024,.5));const f=new sa(16769256,60,20,.55,.6,1.4);f.position.set(3.5,5.5,4.5),f.castShadow=!0,f.shadow.mapSize.set(1024,1024),f.shadow.bias=-4e-4,f.shadow.normalBias=.02,e.add(f),e.add(f.target);const d=new sa(16720968,80,20,.7,.7,1.4);d.position.set(-4.5,3.2,-3.5),e.add(d),e.add(d.target);const p=new sa(11030015,70,20,.7,.7,1.4);p.position.set(4.5,2.6,-4),e.add(p),e.add(p.target);const _=120,g=new Float32Array(_*3);for(let v=0;v<_;v++)g[v*3]=(Math.random()-.5)*14,g[v*3+1]=Math.random()*6,g[v*3+2]=(Math.random()-.5)*10-2;const m=new _e;m.setAttribute("position",new Se(g,3));const w=new Ys(m,new js({map:va(),size:.09,color:16738938,transparent:!0,depthWrite:!1,blending:Gn}));e.add(w);const x=new un(36,1,.1,100);return{scene:e,cam:x,update(v,M){r.rotation.y=.9+v*.32,Hd(n,{speed:0,steer:Math.sin(v*.8)*.25,dt:0}),Wd(i,{steer:Math.sin(v*.8)*.25,t:v,boost:0,drift:0,wheel:n.userData.body.userData.steer}),a.material.emissiveIntensity=2+Math.sin(v*2)*.5;const S=m.attributes.position.array;for(let y=0;y<_;y++)S[y*3+1]+=.004,S[y*3+1]>6&&(S[y*3+1]=0);m.attributes.position.needsUpdate=!0,x.aspect=M;const T=M>1.7?6.4:7.6;x.position.set(0,1.55,T);const C=M>1.3?-1.45*Math.min(1.4,M/1.6):0;x.lookAt(C,.55,0),x.updateProjectionMatrix()}}}const X1=(s,t,e)=>s.userData.isEve?Wd(s,{...t,wheel:e}):a1(s,t),fs=3,q1=Math.min(.3,+new URLSearchParams(location.search).get("dtcap")||.05),tp="eve-kart-demo-settings",Yl=new URLSearchParams(location.search),ep=matchMedia("(pointer: coarse)").matches;function j1(){if(!ep)return"high";const s=navigator.deviceMemory||4,t=navigator.hardwareConcurrency||4;return s<=3||t<=4?"low":"medium"}const We=Object.assign({quality:j1(),haptics:!0,music:.55,sfx:.8,diff:"normal"},(()=>{try{return JSON.parse(localStorage.getItem(tp))||{}}catch{return{}}})());["low","medium","high"].includes(Yl.get("q"))&&(We.quality=Yl.get("q"));const Ef=()=>{try{localStorage.setItem(tp,JSON.stringify(We))}catch{}};Kd(We.haptics);Ch(We.music,We.sfx);const lr=Uy["crimson-cathedral"],Le=new Fy(lr),wa=_1(Le),Ir=(s,t)=>{let e=s-t;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e},la=s=>{if(!isFinite(s)||s<=0)return"--:--.--";const t=Math.floor(s/60),e=s-t*60;return t+":"+(e<10?"0":"")+e.toFixed(2)},Y1=s=>"#"+s.toString(16).padStart(6,"0"),D={state:"boot",phase:"idle",quality:null,renderer:null,scene:null,cam:null,post:null,world:null,fx:null,items:null,meshes:[],karts:[],ais:[],player:null,ranking:[],raceTime:0,countT:0,introT:0,finishT:0,paused:!1,attract:!1,shot:0,shotT:0,resScale:1,frameMs:16,showroom:null,showPost:null,buildPromise:null,buildProgress:0,lastBanner:""};window.__game=D;D.track=Le;D.line=wa;D.settings=We;const xs=new I1(document.getElementById("ui"));window.__inp=xs;const he=G1(document.getElementById("ui"),{dismissRotate:()=>{ip=!0,Ih(),hr();try{screen.orientation?.lock?.("landscape")?.catch?.(()=>{})}catch{}},lang:async s=>{await $d(s),Qd(),he.markLang(),he.resetHUD()},diff:s=>{We.diff=s,Ef(),he.markDiff(s)},set:(s,t)=>{We[s]=t,Ef(),s==="haptics"&&(Kd(t),t&&kn(30)),(s==="music"||s==="sfx")&&Ch(We.music,We.sfx),he.syncSettings(We)},click:()=>{rn("ui")},action:s=>K1[s]?.()}),K1={play:()=>{Z1(),Rf()},settings:()=>{D.state,he.syncSettings(We),he.overlay("settings",!0)},closeSettings:()=>{he.overlay("settings",!1)},back:()=>ha(),start:()=>Vc(),pause:()=>Xs(!0),resume:()=>Xs(!1),restart:()=>{Xs(!1),Vc()},quit:()=>{Xs(!1),ha()},again:()=>Vc(),change:()=>Rf(),menu:()=>ha()};function Z1(){if(ep)try{const s=document.documentElement;(s.requestFullscreen?s.requestFullscreen({navigationUI:"hide"}):Promise.resolve()).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})}catch{}}let Pn=!1;function np(){Pn||(Pn=!0,T1(),Ch(We.music,We.sfx),P1(lr.music?.bpm||132).then(()=>{(D.state==="title"||D.state==="select")&&La(!1)}))}addEventListener("pointerdown",np,{capture:!0});addEventListener("keydown",np,{capture:!0});async function J1(s){await l1(),D.quality=s,t1(s),D.renderer&&(D.renderer.dispose(),D.renderer.forceContextLoss?.());const t=document.getElementById("gl"),e=t.cloneNode(!1);t.replaceWith(e);const n=QM(e,s);D.renderer=n,n.info.autoReset=!1;const i=new hh;i.environment=d1(n),D.scene=i,D.cam=new un(62,innerWidth/innerHeight,.1,1600);const r=c=>{D.buildProgress=c*.85,he.setLoad(D.buildProgress)};D.world=await GM({track:Le,def:lr,renderer:n,scene:i,quality:s,onProgress:r}),D.meshes=[];const o=[ro[0],...Xd];for(let c=0;c<o.length;c++){const h=o[c],u=kd(h.kart),f=h.driver==="eve"?Gd():o1(h.kart);u.userData.seat.add(f),Ia(u,d=>d.userData.keep),u.userData.driver=f,u.rotation.order="YXZ",i.add(u),D.meshes.push(u),D.buildProgress=.85+.1*(c+1)/o.length,he.setLoad(D.buildProgress),await new Promise(d=>setTimeout(d,0))}D.fx=new v1(i,s),D.items=new w1(i,Le,lr,D.fx,{play:tS}),D.post=new zd(n,i,D.cam,s),D.resScale=1,D.showroom=null,D.showPost=null;const a=D.items.roseProto.clone(),l=D.items.batProto.clone();i.add(a,l);try{n.compile(i,D.cam)}catch{}i.remove(a,l),D.buildProgress=1,he.setLoad(1)}function Na(){return D.quality===We.quality&&D.buildPromise||(D.buildPromise=J1(We.quality)),D.buildPromise}let ip=!1;function $1(){return(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0)&&innerHeight>innerWidth*1.05}function Ih(){const s=$1()&&!ip;he?.setRotate?.(s)}function hr(){Ih(),D.post&&(D.post.resize(),Ua(),D.fx?.setScale(innerHeight*D.renderer.getPixelRatio()),D.showPost&&D.showPost.resize(),D.state==="race"&&D.track&&ap())}let Af=0;function sp(){hr(),clearTimeout(Af),Af=setTimeout(hr,180)}addEventListener("resize",hr);addEventListener("orientationchange",sp);screen.orientation?.addEventListener?.("change",sp);window.visualViewport?.addEventListener?.("resize",hr);function Ua(){const s=D.post.dpr*D.resScale;D.renderer.setPixelRatio(s),D.post.composer?(D.post.composer.setPixelRatio(s),D.post.composer.setSize(innerWidth,innerHeight)):D.renderer.setSize(innerWidth,innerHeight,!1),D.fx?.setScale(innerHeight*s)}function Q1(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function rp(s){const t=Le.length,e=lr.startU*t,n=[ro[0],...Xd],i=Q1(s?7:Date.now()&65535);D.karts=n.map((l,c)=>new p1(Le,l,{id:l.id,isPlayer:c===0&&!s})),[1,2,3,4,0,5].forEach((l,c)=>{const h=Math.floor(c/2),u=D.karts[l];u.reset(e-7-h*7-c%2*2.5,(c%2?1:-1)*3.4),u.color=Y1(n[l].kart.glow),u.name=n[l].name}),D.player=D.karts[0];const o=Fc[s?"hard":We.diff]||Fc.normal;D.ais=D.karts.map((l,c)=>c===0&&!s?null:new yf(l,Le,wa,o,i)),D.playerAuto=new yf(D.player,Le,wa,Fc.normal,i);const a=D.items;for(const l of[...a.traps,...a.bats])D.scene.remove(l.m);a.traps.length=0,a.bats.length=0;for(const l of a.boxes)l.alive=1,l.t=0,l.grow=1;D.raceTime=0,D.time=0,D.finishT=0,D.ranking=[...D.karts],D.attract=s,D.startPress=-1,D.lastPos=0,D.resultsShown=!1,D.camInit=!1,D.camPlaced=!1,D.shot=0,D.shotT=0,op()}function ha(){he.overlay("pause",!1),Ph(),xs.show(!1),D.state="title",he.show("title"),he.markLang(),Pn&&(Da(),La(!1)),Na().then(()=>{D.state==="title"&&(rp(!0),D.phase="race")})}function Rf(){he.overlay("pause",!1),Ph(),xs.show(!1),D.state="select",he.show("select"),he.markDiff(We.diff),Na().then(()=>{D.showroom||(D.showroom=W1(D.scene.environment,ro[0].kart),D.showPost=new zd(D.renderer,D.showroom.scene,D.showroom.cam,D.quality==="low"?"low":"medium"),Ua())})}async function Vc(){he.overlay("pause",!1),he.overlay("settings",!1),D.state="loading",he.tip(),he.show("loading");const s=performance.now();await Na();const t=Math.max(0,900-(performance.now()-s));await new Promise(e=>setTimeout(e,t)),rp(!1),Ua(),D.state="race",D.phase="intro",D.introT=0,D.countT=3,D.lastCount=4,he.resetHUD(),he.count(""),he.show("hud"),xs.show(!0),ap(),Pn&&(Da(),R1())}function Xs(s){D.state!=="race"||D.phase==="results"||(D.paused=s,he.overlay("pause",s),E1(s))}document.addEventListener("visibilitychange",()=>{document.hidden&&D.state==="race"&&!D.paused&&Xs(!0)});function tS(s,t){if(D.state!=="race"||!Pn)return;if(t.isPlayer){rn(s),s==="hit"?kn([60,40,90]):s==="box"&&kn(15);return}const e=D.player;e&&(e.x-t.x)**2+(e.z-t.z)**2<1225&&rn(s,{})}function eS(){for(const s of D.karts)for(const t of s.events)if(t.type==="lap"&&t.lap>fs&&!s.finished&&(s.finished=!0,s.finishTime=D.raceTime,s.isPlayer&&nS()),!(!s.isPlayer||!Pn))switch(t.type){case"hop":rn("hop");break;case"driftTier":rn("tier",{tier:t.tier}),kn(18+t.tier*8);break;case"boost":rn("boost"),kn(30);break;case"land":t.air>.25&&(rn("land"),kn(25));break;case"trick":rn("trick");break;case"wall":rn("wall"),kn(Math.min(80,20+t.power*2));break;case"bump":rn("bump"),kn(20);break;case"hit":kn([60,40,90]);break;case"itemReady":rn("ready");break;case"lap":t.lap===fs?(he.banner(de("finalLap")),rn("final"),Da(),setTimeout(()=>D.state==="race"&&La(!0),900)):t.lap>1&&t.lap<=fs&&(he.banner(de("lap")+" "+t.lap+"/"+fs),rn("lap"));break}}function nS(){D.phase="finished",D.finishT=0,he.banner(de("finish")),xs.show(!1),Pn&&(rn("win"),kn([80,60,80,60,160]))}function iS(){D.phase="results",D.resultsShown=!0,Ph();const s=Le.length,t=D.karts.map(i=>{let r=i.finishTime;if(!i.finished){const o=fs*s-i.raceDist();r=D.raceTime+Math.max(0,o)/Math.max(12,i.maxV*.8)}return{k:i,tt:r,name:i.name,color:i.color,me:i===D.player,est:!i.finished}}).sort((i,r)=>i.tt-r.tt),e=D.player,n=e.lapTimes.length?Math.min(...e.lapTimes):0;he.showResults(t.map(i=>({...i,time:la(i.tt)+(i.est?"*":"")})),{time:la(e.finishTime),best:la(n)}),D.lastResults=t.map(i=>({name:i.name,time:i.tt,est:i.est})),he.show("results")}function op(){D.ranking=[...D.karts].sort((s,t)=>s.finished&&t.finished?s.finishTime-t.finishTime:s.finished?-1:t.finished?1:t.raceDist()-s.raceDist())}const sS={steer:0,throttle:0,brake:0,drift:!1,item:!1};function rS(s,t){if(D.phase==="race"||D.phase==="finished"||D.phase==="results"){D.raceTime+=s,D.time+=s;for(let n=0;n<D.karts.length;n++){const i=D.karts[n];let r;i.isPlayer&&!i.finished?r=t:i.isPlayer?r=D.playerAuto.think(s,D.karts,D.karts[1]):r=D.ais[n].think(s,D.karts,D.attract?D.karts[0]:D.player),r.item&&i.item&&i.roulette<=0&&D.items.useItem(i,D.karts,D.ranking),i.update(r,s,D.raceTime)}m1(D.karts),D.items.update(s,D.time,D.karts,D.ranking),op(),eS();for(let n=0;n<D.karts.length;n++){const i=D.karts[n],r=i.isPlayer&&!i.finished;if(i.stuckT=Math.abs(i.v)<2.5&&i.spin<=0||i.wrongWay>(r?2:0)?(i.stuckT||0)+s:0,i.stuckT>(r?4:3)){const o=i.proj.s,a=i.lap,l=i.nextCP,c=i.lapTimes,h=i.lapStart,u=i.finished,f=i.finishTime;i.reset(o,wa[i.proj.i]),Object.assign(i,{lap:a,nextCP:l,lapTimes:c,lapStart:h,finished:u,finishTime:f}),i.stuckT=0}}}}new P;const Ta=new P,ze={x:0,y:0,z:0,yaw:0,fov:62};function oS(){const s=innerWidth/innerHeight;return s>1.9?54:s>1.5?60:66}function Kl(s,t,e=0){const n=D.cam,i=Math.abs(s.v),r=Math.min(1,i/(s.maxV*1.25)),o=s.spin>0?s.vh:s.h+Ir(s.vh,s.h)*.28,a=Le.heading(s.proj.i),l=s.wallRecover>0&&Math.abs(Ir(o,a))<Math.PI*.55?.28*Math.min(1,s.wallRecover*1.4):0,c=o+Ir(a,o)*l;D.camInit||(ze.yaw=c,D.camInit=!0);const h=Math.abs(Ir(c,ze.yaw)),u=s.wallRecover>0?11.5:s.drift?4.2:h>.35?9.5:6.8;ze.yaw+=Ir(c,ze.yaw)*Math.min(1,t*u);const f=5+r*.9+(s.boost>0?.6:0),d=1.95+r*.25;let p=ze.yaw+s.slip*.35,_=f,g=d;if(e>0){const y=e*e*(3-2*e);p+=y*Math.PI*.95,_=f+y*4,g=d+y*.8}const m=s.x-Math.sin(p)*_,w=s.z-Math.cos(p)*_,x=Le.project(m,w,s.proj.i,{}),v=Le.height(x.i,x.fr,Math.max(-Le.wall,Math.min(Le.wall,x.d))),M=Math.max(s.y+g,v+.9),S=e>0?1:Math.min(1,t*14);ze.x+=(m-ze.x)*S,ze.z+=(w-ze.z)*S,ze.y+=(M-ze.y)*Math.min(1,t*(e>0?30:8)),D.camPlaced||(ze.x=m,ze.y=M,ze.z=w,D.camPlaced=!0);const T=s.shake*.12;n.position.set(ze.x+(Math.random()-.5)*T,ze.y+(Math.random()-.5)*T,ze.z+(Math.random()-.5)*T),Ta.set(s.x+Math.sin(p)*4.5,s.y+1.05,s.z+Math.cos(p)*4.5),n.lookAt(Ta);const C=oS()+r*6+(s.boost>0?9:0);ze.fov+=(C-ze.fov)*Math.min(1,t*4),Math.abs(n.fov-ze.fov)>.05&&(n.fov=ze.fov,n.updateProjectionMatrix())}function aS(s,t,e){D.shotT+=t,D.shotT>6.5&&(D.shotT=0,D.shot=(D.shot+1)%4,D.camInit=!1,D.camPlaced=!1);const n=D.cam,i=s.h;if(D.shot===0){Kl(s,t);return}let r,o,a;if(D.shot===1){const u=i+.9+D.shotT*.12;r=s.x+Math.sin(u)*5.2,a=s.z+Math.cos(u)*5.2,o=s.y+1.1}else if(D.shot===2){const u=i+2.6-D.shotT*.1;r=s.x+Math.sin(u)*6.5,a=s.z+Math.cos(u)*6.5,o=s.y+2.4}else{const u=i-1.3;r=s.x+Math.sin(u)*3.8,a=s.z+Math.cos(u)*3.8,o=s.y+.7}const l=Le.project(r,a,s.proj.i,{}),c=Le.height(l.i,l.fr,Math.max(-Le.wall,Math.min(Le.wall,l.d)));n.position.set(r,Math.max(o,c+.6),a),Ta.set(s.x,s.y+.8,s.z),n.lookAt(Ta);const h=D.shot===3?46:52;n.fov!==h&&(n.fov=h,n.updateProjectionMatrix())}const $o=new P,Cf={town:[.35,.3,.32],graveyard:[.32,.3,.26],moor:[.36,.32,.22],ramparts:[.34,.3,.3],forest:[.25,.28,.2]};function cS(s,t){const e=D.cam.position;for(let n=0;n<D.karts.length;n++){const i=D.karts[n],r=D.meshes[n],o=i.proj,a=Math.sin(Math.min(1,i.hop)*Math.PI)*.32*(i.hop>0?1:0);r.position.set(i.x,i.y+a,i.z);let l=i.h+i.slip*.55;i.spin>0&&(l+=(1.05-i.spin)/1.05*Math.PI*4),i.trick&&!i.onGround&&(l+=Math.min(1,i.trickT/.45)*Math.PI*2),r.rotation.y=l;const c=Le.height(o.i,o.fr,o.d+.8),h=Le.height(o.i,o.fr,o.d-.8),u=-Math.atan2(c-h,1.6),f=i.onGround?-Math.atan(Le.f.ty[o.i]):Math.max(-.3,Math.min(.3,-i.vy*.02));r.rotation.x+=(f-r.rotation.x)*Math.min(1,s*10),r.rotation.z+=(u-r.rotation.z)*Math.min(1,s*10);const d=(e.x-i.x)**2+(e.z-i.z)**2<4900;if(r.visible=(e.x-i.x)**2+(e.z-i.z)**2<420*420,!d)continue;const p=Math.min(1,Math.abs(i.v)/30);Hd(r,{speed:i.v,steer:i.steerS,dt:s,roll:-i.steerS*.07*p-i.drift*.04,pitch:i.boost>0?-.03:0}),X1(r.userData.driver,{steer:i.steerS,t:t+n,boost:i.boost>0?1:0,drift:i.drift},r.userData.body.userData.steer);const _=D.fx,g=Math.sin(l),m=Math.cos(l),w=x=>{const v=x*.66,M=-.85;return[i.x+m*v+g*M,i.y+.12,i.z-g*v+m*M]};if(i.drift&&i.onGround){const x=i.driftTier;for(const v of[-1,1]){const M=w(v);_.sparks(M[0],M[1],M[2],x,x?2:1,[-g,-m])}if(Math.random()<.5){const v=w(i.drift);_.dust(v[0],v[1],v[2],.42,.38,.44,.6)}}if(i.boost>0)for(const x of r.userData.exhausts||[])x.getWorldPosition($o),_.flame($o.x,$o.y,$o.z,-g*6,.6,-m*6,i.boostKind===3||i.boostKind===4?3:1);if(i.offroad&&Math.abs(i.v)>6&&Math.random()<.6){const x=Cf[Le.sectionAt?Le.sectionAt(o.i):"town"]||Cf.town,v=w(Math.random()<.5?-1:1);_.dust(v[0],v[1],v[2],x[0],x[1],x[2],1)}for(const x of i.events)if(x.type==="land"&&x.air>.3)for(let v=0;v<6;v++){const M=w(v%2?1:-1);_.dust(M[0],M[1],M[2],.4,.36,.4,1.3)}}}let Zl=null,Gc=0;const Sn={minX:0,minZ:0,sc:1,pad:8};function ap(){const s=he.h.mini,t=Math.min(2,devicePixelRatio),e=s.clientWidth||120;s.width=s.height=Math.round(e*t);const n=Le.f,i=Le.N;let r=1e9,o=-1e9,a=1e9,l=-1e9;for(let g=0;g<i;g++)r=Math.min(r,n.x[g]),o=Math.max(o,n.x[g]),a=Math.min(a,n.z[g]),l=Math.max(l,n.z[g]);const c=10*t,h=(s.width-c*2)/Math.max(o-r,l-a);Object.assign(Sn,{minX:r,minZ:a,sc:h,pad:c,cx:(s.width-(o-r)*h)/2,cz:(s.height-(l-a)*h)/2,dpr:t});const u=document.createElement("canvas");u.width=s.width,u.height=s.height;const f=u.getContext("2d"),d=g=>[s.width-(Sn.cx+(n.x[g]-Sn.minX)*h),s.height-(Sn.cz+(n.z[g]-Sn.minZ)*h)];Sn.P=(g,m)=>[s.width-(Sn.cx+(g-Sn.minX)*h),s.height-(Sn.cz+(m-Sn.minZ)*h)],f.lineJoin="round",f.lineCap="round";for(const[g,m]of[[9*t,"rgba(0,0,0,.55)"],[6*t,"#3a2436"],[2.2*t,"#d9b9c6"]]){f.beginPath();for(let w=0;w<=i;w+=6){const x=d(w%i);w?f.lineTo(x[0],x[1]):f.moveTo(x[0],x[1])}f.closePath(),f.strokeStyle=m,f.lineWidth=g,f.stroke()}const p=Le.idxAt(lr.startU*Le.length),_=d(p);f.fillStyle="#fff",f.fillRect(_[0]-4*t,_[1]-1.5*t,8*t,3*t),Zl=u}function lS(){const s=he.h.mini;if(!Zl)return;const t=s.getContext("2d");t.clearRect(0,0,s.width,s.height),t.drawImage(Zl,0,0);const e=Sn.dpr;for(const r of D.karts){if(r===D.player)continue;const o=Sn.P(r.x,r.z);t.beginPath(),t.arc(o[0],o[1],3.6*e,0,7),t.fillStyle=r.color,t.fill(),t.lineWidth=1.2*e,t.strokeStyle="#000",t.stroke()}for(const r of D.items.bats){const o=Sn.P(r.x,r.z);t.fillStyle="#c070ff",t.fillRect(o[0]-2*e,o[1]-2*e,4*e,4*e)}const n=D.player,i=Sn.P(n.x,n.z);t.save(),t.translate(i[0],i[1]),t.rotate(-n.h+Math.PI),t.beginPath(),t.moveTo(0,-7*e),t.lineTo(5*e,5*e),t.lineTo(0,2.5*e),t.lineTo(-5*e,5*e),t.closePath(),t.fillStyle="#ff2d55",t.fill(),t.lineWidth=1.6*e,t.strokeStyle="#fff",t.stroke(),t.restore()}let Pf=performance.now(),Wc=0,Xc=0,qc=0;D.stats={frames:0,slow:0,worst:0,hist:[]};function cp(s){requestAnimationFrame(cp);let t=(s-Pf)/1e3;Pf=s;const e=Math.min(q1,t);if(!D.renderer||!D.post||!D.world)return;const n=s/1e3;if(D.state==="select"&&D.showroom){D.showroom.update(n,innerWidth/innerHeight),D.renderer.info.reset(),D.showPost.render(0);return}if(D.karts.length===0)return;const i=D.paused;if(!i&&(D.state==="race"||D.state==="title"||D.state==="loading"||D.state==="select")){D.state==="race"&&xs.takePause()&&D.phase!=="results"&&Xs(!0);let a=sS;if(D.state==="race"){if(a=xs.read(),D.phase==="intro")D.introT+=e,D.introT>2.2&&(D.phase="count",D.camInit=!1);else if(D.phase==="count"){const h=D.countT;D.countT-=e;const u=Math.ceil(D.countT);if(u!==D.lastCount&&u>=1&&(D.lastCount=u,he.count(String(u)),Pn&&rn("count"),kn(25)),a.throttle>0&&D.startPress<0&&(D.startPress=D.countT),a.throttle<=0&&(D.startPress=-1),Pn&&zc(a.throttle?14:0,D.player.maxV,a.throttle,!1,0,!1,!1),D.countT<=0&&h>0){D.phase="race",he.count(de("go"),!0),setTimeout(()=>D.phase!=="count"&&he.count(""),900),Pn&&(rn("go"),La(!1)),kn(60),D.startPress>0&&D.startPress<1&&D.player.giveBoost(1,2);for(let f=1;f<D.karts.length;f++)Math.random()<.35&&D.karts[f].giveBoost(.7,2)}}(D.phase==="finished"||D.phase==="results")&&(D.finishT+=e,D.phase==="finished"&&D.finishT>3.2&&iS())}const l=Math.max(1,Math.ceil(e/(1/60))),c=e/l;for(let h=0;h<l;h++)rS(c,a);if(D.state==="race"&&D.phase==="race"&&Pn){const h=D.player;zc(Math.abs(h.v),h.maxV,a.throttle,!!h.drift,h.driftTier,h.boost>0,!h.onGround)}if(D.state==="race"&&D.phase==="finished"&&Pn){const h=D.player;zc(Math.abs(h.v),h.maxV,.5,!1,0,h.boost>0,!1)}}const r=D.attract?D.karts[0]:D.player;D.state==="race"&&D.phase==="intro"?Kl(r,e,1-Math.min(1,D.introT/2.2)):D.state==="race"&&(D.phase==="count"||D.phase==="race"||D.phase==="finished")?i||Kl(r,e):i||aS(r,e),cS(i?0:e,n),i||D.fx.update(e),D.world.update(n,D.cam.position,r);const o=D.state==="race"&&r.boost>0?Math.min(1,r.boost*2):0;if(D.boostFx=(D.boostFx||0)+(o-(D.boostFx||0))*Math.min(1,e*8),D.renderer.info.reset(),D.post.render(D.boostFx),D.state==="race"&&D.phase!=="results"){const a=D.player,l=D.ranking.indexOf(a)+1;he.setHUD({lap:Math.max(1,Math.min(fs,a.lap)),laps:fs,time:la(D.phase==="race"?D.raceTime:a.finished?a.finishTime:0),pos:l,kmh:Math.round(Math.abs(a.v)*3.6*1.25),item:a.item,roulette:a.roulette>0,rt:n,wrong:a.wrongWay>1&&D.phase==="race"}),Gc-=e,Gc<=0&&(Gc=1/15,lS()),D.lastPos&&l<D.lastPos&&D.phase==="race"&&Pn&&rn("tick"),D.lastPos=l}if(D.state==="race"&&D.phase==="race"&&!i){const a=t*1e3;if(D.stats.frames++,a>34&&D.stats.slow++,D.stats.worst=Math.max(D.stats.worst,a),D.stats.hist.length<4e3&&D.stats.hist.push(Math.round(a)),D.stats.frames%60===1){const l=D.renderer.info.render;D.stats.calls=Math.max(D.stats.calls||0,l.calls),D.stats.tris=Math.max(D.stats.tris||0,l.triangles)}if(Wc+=a,Xc++,qc+=t,qc>1&&!Yl.has("fixedres")){const l=Wc/Xc;Wc=Xc=qc=0;const c=l>24?Math.max(.6,D.resScale*.88):l<15&&D.resScale<1?Math.min(1,D.resScale*1.06):D.resScale;c!==D.resScale&&(D.resScale=c,Ua())}}}(async function(){await Jd(ba()),await $d(ba(),{syncUrl:!1}),Qd(),he.markLang(),he.syncSettings(We),he.markDiff(We.diff);const t=document.getElementById("boot");t.style.opacity="0",setTimeout(()=>t.remove(),600),Ih(),requestAnimationFrame(cp),ha(),await Na(),hr()})();
