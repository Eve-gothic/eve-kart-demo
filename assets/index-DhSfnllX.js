(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pl="180",Ud=0,lh=1,Fd=2,tf=1,nf=2,pi=3,ii=0,Jt=1,nn=2,xi=0,rs=1,Oi=2,hh=3,uh=4,Od=5,ns=100,Bd=101,zd=102,kd=103,Hd=104,Vd=200,Gd=201,Wd=202,Xd=203,Ec=204,Ac=205,qd=206,jd=207,Yd=208,Kd=209,Zd=210,Jd=211,$d=212,Qd=213,ep=214,Rc=0,Cc=1,Pc=2,qs=3,Ic=4,Lc=5,Dc=6,Nc=7,sf=0,tp=1,np=2,Fi=0,rf=1,of=2,af=3,Il=4,cf=5,lf=6,hf=7,fh="attached",ip="detached",uf=300,js=301,Ys=302,Uc=303,Fc=304,da=306,Bi=1e3,Ui=1001,Qo=1002,hn=1003,ff=1004,Tr=1005,bn=1006,Ho=1007,Qn=1008,si=1009,df=1010,pf=1011,Fr=1012,Ll=1013,as=1014,Wn=1015,ni=1016,Dl=1017,Nl=1018,Or=1020,mf=35902,gf=35899,_f=1021,vf=1022,Nn=1023,Br=1026,zr=1027,Ul=1028,Fl=1029,xf=1030,Ol=1031,Bl=1033,Vo=33776,Go=33777,Wo=33778,Xo=33779,Oc=35840,Bc=35841,zc=35842,kc=35843,Hc=36196,Vc=37492,Gc=37496,Wc=37808,Xc=37809,qc=37810,jc=37811,Yc=37812,Kc=37813,Zc=37814,Jc=37815,$c=37816,Qc=37817,el=37818,tl=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,cl=36284,ll=36285,hl=36286,kr=2300,Hr=2301,wa=2302,dh=2400,ph=2401,mh=2402,sp=2500,rp=0,yf=1,ul=2,op=3200,ap=3201,Mf=0,cp=1,Ni="",At="srgb",un="srgb-linear",ea="linear",yt="srgb",ds=7680,gh=519,lp=512,hp=513,up=514,Sf=515,fp=516,dp=517,pp=518,mp=519,fl=35044,to=35048,_h="300 es",ei=2e3,ta=2001;class sr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vh=1234567;const Ar=Math.PI/180,Ks=180/Math.PI;function Fn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[s&255]+Qt[s>>8&255]+Qt[s>>16&255]+Qt[s>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function nt(s,e,t){return Math.max(e,Math.min(t,s))}function zl(s,e){return(s%e+e)%e}function gp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function _p(s,e,t){return s!==e?(t-s)/(e-s):0}function Rr(s,e,t){return(1-t)*s+t*e}function vp(s,e,t,n){return Rr(s,e,1-Math.exp(-t*n))}function xp(s,e=1){return e-Math.abs(zl(s,e*2)-e)}function yp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Mp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Sp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function bp(s,e){return s+Math.random()*(e-s)}function Tp(s){return s*(.5-Math.random())}function wp(s){s!==void 0&&(vh=s);let e=vh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ep(s){return s*Ar}function Ap(s){return s*Ks}function Rp(s){return(s&s-1)===0&&s!==0}function Cp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ip(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Gn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Lp={DEG2RAD:Ar,RAD2DEG:Ks,generateUUID:Fn,clamp:nt,euclideanModulo:zl,mapLinear:gp,inverseLerp:_p,lerp:Rr,damp:vp,pingpong:xp,smoothstep:yp,smootherstep:Mp,randInt:Sp,randFloat:bp,randFloatSpread:Tp,seededRandom:wp,degToRad:Ep,radToDeg:Ap,isPowerOfTwo:Rp,ceilPowerOfTwo:Cp,floorPowerOfTwo:Pp,setQuaternionFromProperEuler:Ip,normalize:Mt,denormalize:Gn};class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==p){let g=1-a;const m=c*d+l*f+h*p+u*_,M=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const S=Math.sqrt(x),E=Math.atan2(S,m*M);g=Math.sin(g*E)/S,a=Math.sin(a*E)/S}const v=a*M;if(c=c*g+d*v,l=l*g+f*v,h=h*g+p*v,u=u*g+_*v,g===1-a){const S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-a*f,e[t+2]=l*p+h*f+a*d-c*u,e[t+3]=h*p-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ea.copy(this).projectOnVector(e),this.sub(Ea)}reflect(e){return this.sub(Ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ea=new I,xh=new qn;class et{constructor(e,t,n,i,r,o,a,c,l){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],g=i[3],m=i[6],M=i[1],x=i[4],v=i[7],S=i[2],E=i[5],A=i[8];return r[0]=o*_+a*M+c*S,r[3]=o*g+a*x+c*E,r[6]=o*m+a*v+c*A,r[1]=l*_+h*M+u*S,r[4]=l*g+h*x+u*E,r[7]=l*m+h*v+u*A,r[2]=d*_+f*M+p*S,r[5]=d*g+f*x+p*E,r[8]=d*m+f*v+p*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Aa=new et;function bf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dp(){const s=Vr("canvas");return s.style.display="block",s}const yh={};function Gr(s){s in yh||(yh[s]=!0,console.warn(s))}function Np(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Mh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){const s={enabled:!0,workingColorSpace:un,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ni?ea:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[un]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),s}const ut=Up();function yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ps;class Fp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=Vr("canvas")),ps.width=e.width,ps.height=e.height;const i=ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Op=0;class kl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ra(i[o].image)):r.push(Ra(i[o]))}else r=Ra(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ra(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bp=0;const Ca=new I;class Gt extends sr{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=Ui,i=Ui,r=bn,o=Qn,a=Nn,c=si,l=Gt.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Fn(),this.name="",this.source=new kl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bi:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bi:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=uf;Gt.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,n=0,i=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,v=(f+1)/2,S=(m+1)/2,E=(h+d)/4,A=(u+_)/4,F=(p+g)/4;return x>v&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=A/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=F/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=A/r,i=F/r),this.set(n,i,r,t),this}let M=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zp extends sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new Gt(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new kl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends zp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Tf extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kp extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),io.subVectors(this.max,ur),ms.subVectors(e.a,ur),gs.subVectors(e.b,ur),_s.subVectors(e.c,ur),Ti.subVectors(gs,ms),wi.subVectors(_s,gs),Gi.subVectors(ms,_s);let t=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-Gi.z,Gi.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,Gi.z,0,-Gi.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-Gi.y,Gi.x,0];return!Pa(t,ms,gs,_s,io)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,ms,gs,_s,io))?!1:(so.crossVectors(Ti,wi),t=[so.x,so.y,so.z],Pa(t,ms,gs,_s,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ai=[new I,new I,new I,new I,new I,new I,new I,new I],zn=new I,no=new Si,ms=new I,gs=new I,_s=new I,Ti=new I,wi=new I,Gi=new I,ur=new I,io=new I,so=new I,Wi=new I;function Pa(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Wi.fromArray(s,r);const a=i.x*Math.abs(Wi.x)+i.y*Math.abs(Wi.y)+i.z*Math.abs(Wi.z),c=e.dot(Wi),l=t.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Hp=new Si,fr=new I,Ia=new I;class ri{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Hp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);const t=fr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(fr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(Ia)),this.expandByPoint(fr.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ci=new I,La=new I,ro=new I,Ei=new I,Da=new I,oo=new I,Na=new I;class pa{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){La.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(La);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ro),a=Ei.dot(this.direction),c=-Ei.dot(ro),l=Ei.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(La).addScaledVector(ro,d),f}intersectSphere(e,t){ci.subVectors(e.center,this.origin);const n=ci.dot(this.direction),i=ci.dot(ci)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,i,r){Da.subVectors(t,e),oo.subVectors(n,e),Na.crossVectors(Da,oo);let o=this.direction.dot(Na),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);const c=a*this.direction.dot(oo.crossVectors(Ei,oo));if(c<0)return null;const l=a*this.direction.dot(Da.cross(Ei));if(l<0||c+l>o)return null;const h=-a*Ei.dot(Na);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,p,_,g){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,p,_,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),o=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*h,f=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){const d=o*c,f=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Gp)}lookAt(e,t,n){const i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ai.crossVectors(n,xn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ai.crossVectors(n,xn)),Ai.normalize(),ao.crossVectors(xn,Ai),i[0]=Ai.x,i[4]=ao.x,i[8]=xn.x,i[1]=Ai.y,i[5]=ao.y,i[9]=xn.y,i[2]=Ai.z,i[6]=ao.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],M=n[3],x=n[7],v=n[11],S=n[15],E=i[0],A=i[4],F=i[8],T=i[12],b=i[1],N=i[5],k=i[9],X=i[13],J=i[2],K=i[6],Y=i[10],ce=i[14],Q=i[3],_e=i[7],Me=i[11],Ee=i[15];return r[0]=o*E+a*b+c*J+l*Q,r[4]=o*A+a*N+c*K+l*_e,r[8]=o*F+a*k+c*Y+l*Me,r[12]=o*T+a*X+c*ce+l*Ee,r[1]=h*E+u*b+d*J+f*Q,r[5]=h*A+u*N+d*K+f*_e,r[9]=h*F+u*k+d*Y+f*Me,r[13]=h*T+u*X+d*ce+f*Ee,r[2]=p*E+_*b+g*J+m*Q,r[6]=p*A+_*N+g*K+m*_e,r[10]=p*F+_*k+g*Y+m*Me,r[14]=p*T+_*X+g*ce+m*Ee,r[3]=M*E+x*b+v*J+S*Q,r[7]=M*A+x*N+v*K+S*_e,r[11]=M*F+x*k+v*Y+S*Me,r[15]=M*T+x*X+v*ce+S*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],M=u*g*l-_*d*l+_*c*f-a*g*f-u*c*m+a*d*m,x=p*d*l-h*g*l-p*c*f+o*g*f+h*c*m-o*d*m,v=h*_*l-p*u*l+p*a*f-o*_*f-h*a*m+o*u*m,S=p*u*c-h*_*c-p*a*d+o*_*d+h*a*g-o*u*g,E=t*M+n*x+i*v+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=M*A,e[1]=(_*d*r-u*g*r-_*i*f+n*g*f+u*i*m-n*d*m)*A,e[2]=(a*g*r-_*c*r+_*i*l-n*g*l-a*i*m+n*c*m)*A,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*A,e[4]=x*A,e[5]=(h*g*r-p*d*r+p*i*f-t*g*f-h*i*m+t*d*m)*A,e[6]=(p*c*r-o*g*r-p*i*l+t*g*l+o*i*m-t*c*m)*A,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*A,e[8]=v*A,e[9]=(p*u*r-h*_*r-p*n*f+t*_*f+h*n*m-t*u*m)*A,e[10]=(o*_*r-p*a*r+p*n*l-t*_*l-o*n*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*A,e[12]=S*A,e[13]=(h*_*i-p*u*i+p*n*d-t*_*d-h*n*g+t*u*g)*A,e[14]=(p*a*i-o*_*i-p*n*c+t*_*c+o*n*g-t*a*g)*A,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,_=o*h,g=o*u,m=a*u,M=c*l,x=c*h,v=c*u,S=n.x,E=n.y,A=n.z;return i[0]=(1-(_+m))*S,i[1]=(f+v)*S,i[2]=(p-x)*S,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+m))*E,i[6]=(g+M)*E,i[7]=0,i[8]=(p+x)*A,i[9]=(g-M)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=vs.set(i[0],i[1],i[2]).length();const o=vs.set(i[4],i[5],i[6]).length(),a=vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],kn.copy(this);const l=1/r,h=1/o,u=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ei,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===ei)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ta)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ei,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i);let p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===ei)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===ta)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const vs=new I,kn=new ze,Vp=new I(0,0,0),Gp=new I(1,1,1),Ai=new I,ao=new I,xn=new I,bh=new ze,Th=new qn;class En{constructor(e=0,t=0,n=0,i=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class wf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wp=0;const wh=new I,xs=new qn,li=new ze,co=new I,dr=new I,Xp=new I,qp=new qn,Eh=new I(1,0,0),Ah=new I(0,1,0),Rh=new I(0,0,1),Ch={type:"added"},jp={type:"removed"},ys={type:"childadded",child:null},Ua={type:"childremoved",child:null};class bt extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new I,t=new En,n=new qn,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ze},normalMatrix:{value:new et}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Eh,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return wh.copy(e).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eh,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(dr,co,this.up):li.lookAt(co,dr,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(li),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ch),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jp),Ua.child=e,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ch),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,Xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}bt.DEFAULT_UP=new I(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new I,hi=new I,Fa=new I,ui=new I,Ms=new I,Ss=new I,Ph=new I,Oa=new I,Ba=new I,za=new I,ka=new gt,Ha=new gt,Va=new gt;class Dn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hn.subVectors(e,t),i.cross(Hn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Hn.subVectors(i,t),hi.subVectors(n,t),Fa.subVectors(e,t);const o=Hn.dot(Hn),a=Hn.dot(hi),c=Hn.dot(Fa),l=hi.dot(hi),h=hi.dot(Fa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return ka.setScalar(0),Ha.setScalar(0),Va.setScalar(0),ka.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,n),Va.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ka,r.x),o.addScaledVector(Ha,r.y),o.addScaledVector(Va,r.z),o}static isFrontFacing(e,t,n,i){return Hn.subVectors(n,t),hi.subVectors(e,t),Hn.cross(hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Hn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Dn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ms.subVectors(i,n),Ss.subVectors(r,n),Oa.subVectors(e,n);const c=Ms.dot(Oa),l=Ss.dot(Oa);if(c<=0&&l<=0)return t.copy(n);Ba.subVectors(e,i);const h=Ms.dot(Ba),u=Ss.dot(Ba);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ms,o);za.subVectors(e,r);const f=Ms.dot(za),p=Ss.dot(za);if(p>=0&&f<=p)return t.copy(r);const _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ss,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ph.subVectors(r,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Ph,a);const m=1/(g+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(Ms,o).addScaledVector(Ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ga(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=zl(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ga(o,r,e+1/3),this.g=Ga(o,r,e),this.b=Ga(o,r,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){const n=Ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return ut.workingToColorSpace(en.copy(this),e),Math.round(nt(en.r*255,0,255))*65536+Math.round(nt(en.g*255,0,255))*256+Math.round(nt(en.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(en.copy(this),t);const n=en.r,i=en.g,r=en.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=At){ut.workingToColorSpace(en.copy(this),e);const t=en.r,n=en.g,i=en.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(lo);const n=Rr(Ri.h,lo.h,t),i=Rr(Ri.s,lo.s,t),r=Rr(Ri.l,lo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new De;De.NAMES=Ef;let Yp=0;class Xn extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=rs,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Ac,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ec&&(n.blendSrc=this.blendSrc),this.blendDst!==Ac&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ln extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ot=new I,ho=new ae;let Kp=0;class _t{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fl&&(e.usage=this.usage),e}}class Af extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Rf extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class qe extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Zp=0;const Cn=new ze,Wa=new bt,bs=new I,yn=new Si,pr=new Si,qt=new I;class pt extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bf(e)?Rf:Af)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(yn.min,pr.min),yn.expandByPoint(qt),qt.addVectors(yn.max,pr.max),yn.expandByPoint(qt)):(yn.expandByPoint(pr.min),yn.expandByPoint(pr.max))}yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qt.fromBufferAttribute(a,l),c&&(bs.fromBufferAttribute(e,l),qt.add(bs)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new I,c[F]=new I;const l=new I,h=new I,u=new I,d=new ae,f=new ae,p=new ae,_=new I,g=new I;function m(F,T,b){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,F),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),p.sub(d);const N=1/(f.x*p.y-p.x*f.y);isFinite(N)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(N),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(N),a[F].add(_),a[T].add(_),a[b].add(_),c[F].add(g),c[T].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let F=0,T=M.length;F<T;++F){const b=M[F],N=b.start,k=b.count;for(let X=N,J=N+k;X<J;X+=3)m(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const x=new I,v=new I,S=new I,E=new I;function A(F){S.fromBufferAttribute(i,F),E.copy(S);const T=a[F];x.copy(T),x.sub(S.multiplyScalar(S.dot(T))).normalize(),v.crossVectors(E,T);const N=v.dot(c[F])<0?-1:1;o.setXYZW(F,x.x,x.y,x.z,N)}for(let F=0,T=M.length;F<T;++F){const b=M[F],N=b.start,k=b.count;for(let X=N,J=N+k;X<J;X+=3)A(e.getX(X+0)),A(e.getX(X+1)),A(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new _t(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ih=new ze,Xi=new pa,uo=new ri,Lh=new I,fo=new I,po=new I,mo=new I,Xa=new I,go=new I,Dh=new I,_o=new I;class ot extends bt{constructor(e=new pt,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Xa.fromBufferAttribute(u,e),o?go.addScaledVector(Xa,h):go.addScaledVector(Xa.sub(t),h))}t.add(go)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(uo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(uo,Lh)===null||Xi.origin.distanceToSquared(Lh)>(e.far-e.near)**2))&&(Ih.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,S=x;v<S;v+=3){const E=a.getX(v),A=a.getX(v+1),F=a.getX(v+2);i=vo(this,m,e,n,l,h,u,E,A,F),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const M=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);i=vo(this,o,e,n,l,h,u,M,x,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,S=x;v<S;v+=3){const E=v,A=v+1,F=v+2;i=vo(this,m,e,n,l,h,u,E,A,F),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const M=g,x=g+1,v=g+2;i=vo(this,o,e,n,l,h,u,M,x,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Jp(s,e,t,n,i,r,o,a){let c;if(e.side===Jt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ii,a),c===null)return null;_o.copy(a),_o.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(_o);return l<t.near||l>t.far?null:{distance:l,point:_o.clone(),object:s}}function vo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,fo),s.getVertexPosition(c,po),s.getVertexPosition(l,mo);const h=Jp(s,e,t,n,fo,po,mo,Dh);if(h){const u=new I;Dn.getBarycoord(Dh,fo,po,mo,u),i&&(h.uv=Dn.getInterpolatedAttribute(i,a,c,l,u,new ae)),r&&(h.uv1=Dn.getInterpolatedAttribute(r,a,c,l,u,new ae)),o&&(h.normal=Dn.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new I,materialIndex:0};Dn.getNormal(fo,po,mo,d.normal),h.face=d,h.barycoord=u}return h}class it extends pt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(u,2));function p(_,g,m,M,x,v,S,E,A,F,T){const b=v/A,N=S/F,k=v/2,X=S/2,J=E/2,K=A+1,Y=F+1;let ce=0,Q=0;const _e=new I;for(let Me=0;Me<Y;Me++){const Ee=Me*N-X;for(let Ve=0;Ve<K;Ve++){const tt=Ve*b-k;_e[_]=tt*M,_e[g]=Ee*x,_e[m]=J,l.push(_e.x,_e.y,_e.z),_e[_]=0,_e[g]=0,_e[m]=E>0?1:-1,h.push(_e.x,_e.y,_e.z),u.push(Ve/A),u.push(1-Me/F),ce+=1}}for(let Me=0;Me<F;Me++)for(let Ee=0;Ee<A;Ee++){const Ve=d+Ee+K*Me,tt=d+Ee+K*(Me+1),ft=d+(Ee+1)+K*(Me+1),at=d+(Ee+1)+K*Me;c.push(Ve,tt,at),c.push(tt,ft,at),Q+=6}a.addGroup(f,Q,T),f+=Q,d+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new it(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function cn(s){const e={};for(let t=0;t<s.length;t++){const n=Zs(s[t]);for(const i in n)e[i]=n[i]}return e}function $p(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Cf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Wr={clone:Zs,merge:cn};var Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jt extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Pf extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new I,Nh=new ae,Uh=new ae;class tn extends Pf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Nh,Uh),t.subVectors(Uh,Nh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ts=-90,ws=1;class tm extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new tn(Ts,ws,e,t);i.layers=this.layers,this.add(i);const r=new tn(Ts,ws,e,t);r.layers=this.layers,this.add(r);const o=new tn(Ts,ws,e,t);o.layers=this.layers,this.add(o);const a=new tn(Ts,ws,e,t);a.layers=this.layers,this.add(a);const c=new tn(Ts,ws,e,t);c.layers=this.layers,this.add(c);const l=new tn(Ts,ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class If extends Gt{constructor(e=[],t=js,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nm extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new If(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new it(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:xi});r.uniforms.tEquirect.value=t;const o=new ot(i,r),a=t.minFilter;return t.minFilter===Qn&&(t.minFilter=bn),new tm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class ht extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const im={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(im)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Hl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new Hl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=n}clone(){return new Vl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gl extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Lf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new I;class Xr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Xr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class dl extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Es;const mr=new I,As=new I,Rs=new I,Cs=new ae,gr=new ae,Df=new ze,xo=new I,_r=new I,yo=new I,Fh=new ae,ja=new ae,Oh=new ae;class Bh extends bt{constructor(e=new dl){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lf(t,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Xr(n,3,0,!1)),Es.setAttribute("uv",new Xr(n,2,3,!1))}this.geometry=Es,this.material=e,this.center=new ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),Df.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Rs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Mo(xo.set(-.5,-.5,0),Rs,o,As,i,r),Mo(_r.set(.5,-.5,0),Rs,o,As,i,r),Mo(yo.set(.5,.5,0),Rs,o,As,i,r),Fh.set(0,0),ja.set(1,0),Oh.set(1,1);let a=e.ray.intersectTriangle(xo,_r,yo,!1,mr);if(a===null&&(Mo(_r.set(-.5,.5,0),Rs,o,As,i,r),ja.set(0,1),a=e.ray.intersectTriangle(xo,yo,_r,!1,mr),a===null))return;const c=e.ray.origin.distanceTo(mr);c<e.near||c>e.far||t.push({distance:c,point:mr.clone(),uv:Dn.getInterpolation(mr,xo,_r,yo,Fh,ja,Oh,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Mo(s,e,t,n,i,r){Cs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(gr.x=r*Cs.x-i*Cs.y,gr.y=i*Cs.x+r*Cs.y):gr.copy(Cs),s.copy(e),s.x+=gr.x,s.y+=gr.y,s.applyMatrix4(Df)}const zh=new I,kh=new gt,Hh=new gt,sm=new I,Vh=new ze,So=new I,Ya=new ri,Gh=new ze,Ka=new pa;class rm extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fh,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,So),this.boundingBox.expandByPoint(So)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,So),this.boundingSphere.expandByPoint(So)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(i),e.ray.intersectsSphere(Ya)!==!1&&(Gh.copy(i).invert(),Ka.copy(e.ray).applyMatrix4(Gh),!(this.boundingBox!==null&&Ka.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ka)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;kh.fromBufferAttribute(i.attributes.skinIndex,e),Hh.fromBufferAttribute(i.attributes.skinWeight,e),zh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Hh.getComponent(r);if(o!==0){const a=kh.getComponent(r);Vh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(sm.copy(zh).applyMatrix4(Vh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Nf extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Uf extends Gt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=hn,h=hn,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wh=new ze,om=new ze;class Wl{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:om;Wh.multiplyMatrices(a,t[r]),Wh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Wl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Uf(t,e,e,Nn,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Nf),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class pl extends _t{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ps=new ze,Xh=new ze,bo=[],qh=new Si,am=new ze,vr=new ot,xr=new ri;class Xl extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,am)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),qh.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(qh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),xr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ps),Xh.multiplyMatrices(n,Ps),vr.matrixWorld=Xh,vr.raycast(e,bo);for(let o=0,a=bo.length;o<a;o++){const c=bo[o];c.instanceId=r,c.object=this,t.push(c)}bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uf(new Float32Array(i*this.count),i,this.count,Ul,Wn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Za=new I,cm=new I,lm=new et;class es{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Za.subVectors(n,t).cross(cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Za),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lm.getNormalMatrix(e),i=this.coplanarPoint(Za).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new ri,hm=new ae(.5,.5),To=new I;class ql{constructor(e=new es,t=new es,n=new es,i=new es,r=new es,o=new es){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],M=r[12],x=r[13],v=r[14],S=r[15];if(i[0].setComponents(l-o,f-h,m-p,S-M).normalize(),i[1].setComponents(l+o,f+h,m+p,S+M).normalize(),i[2].setComponents(l+a,f+u,m+_,S+x).normalize(),i[3].setComponents(l-a,f-u,m-_,S-x).normalize(),n)i[4].setComponents(c,d,g,v).normalize(),i[5].setComponents(l-c,f-d,m-g,S-v).normalize();else if(i[4].setComponents(l-c,f-d,m-g,S-v).normalize(),t===ei)i[5].setComponents(l+c,f+d,m+g,S+v).normalize();else if(t===ta)i[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);const t=hm.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(To.x=i.normal.x>0?e.max.x:e.min.x,To.y=i.normal.y>0?e.max.y:e.min.y,To.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ff extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const na=new I,ia=new I,jh=new ze,yr=new pa,wo=new ri,Ja=new I,Yh=new I;class jl extends bt{constructor(e=new pt,t=new Ff){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)na.fromBufferAttribute(t,i-1),ia.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=na.distanceTo(ia);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;jh.copy(i).invert(),yr.copy(e.ray).applyMatrix4(jh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=l){const m=h.getX(_),M=h.getX(_+1),x=Eo(this,e,yr,c,m,M,_);x&&t.push(x)}if(this.isLineLoop){const _=h.getX(p-1),g=h.getX(f),m=Eo(this,e,yr,c,_,g,p-1);m&&t.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=l){const m=Eo(this,e,yr,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Eo(this,e,yr,c,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Eo(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(na.fromBufferAttribute(a,i),ia.fromBufferAttribute(a,r),t.distanceSqToSegment(na,ia,Ja,Yh)>n)return;Ja.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ja);if(!(l<e.near||l>e.far))return{distance:l,point:Yh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Kh=new I,Zh=new I;class um extends jl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Kh.fromBufferAttribute(t,i),Zh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Kh.distanceTo(Zh);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fm extends jl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Hs extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Jh=new ze,ml=new pa,Ao=new ri,Ro=new I;class Vs extends bt{constructor(e=new pt,t=new Hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(i),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;Jh.copy(i).invert(),ml.copy(e.ray).applyMatrix4(Jh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,_=f;p<_;p++){const g=l.getX(p);Ro.fromBufferAttribute(u,g),$h(Ro,g,c,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Ro.fromBufferAttribute(u,p),$h(Ro,p,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $h(s,e,t,n,i,r,o){const a=ml.distanceSqToPoint(s);if(a<t){const c=new I;ml.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class bi extends Gt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Of extends Gt{constructor(e,t,n=as,i,r,o,a=hn,c=hn,l,h=Br,u=1){if(h!==Br&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Bf extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yl extends pt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,_=i+1,g=new I,m=new I;for(let M=0;M<=p;M++){let x=0,v=0,S=0,E=0;if(M<=n){const T=M/n,b=T*Math.PI/2;v=-h-e*Math.cos(b),S=e*Math.sin(b),E=-e*Math.cos(b),x=T*u}else if(M<=n+r){const T=(M-n)/r;v=-h+T*t,S=e,E=0,x=u+T*d}else{const T=(M-n-r)/n,b=T*Math.PI/2;v=h+e*Math.sin(b),S=e*Math.cos(b),E=e*Math.sin(b),x=u+d+T*u}const A=Math.max(0,Math.min(1,x/f));let F=0;M===0?F=.5/i:M===p&&(F=-.5/i);for(let T=0;T<=i;T++){const b=T/i,N=b*Math.PI*2,k=Math.sin(N),X=Math.cos(N);m.x=-S*X,m.y=v,m.z=S*k,a.push(m.x,m.y,m.z),g.set(-S*X,E,S*k),g.normalize(),c.push(g.x,g.y,g.z),l.push(b+F,A)}if(M>0){const T=(M-1)*_;for(let b=0;b<i;b++){const N=T+b,k=T+b+1,X=M*_+b,J=M*_+b+1;o.push(N,k,X),o.push(k,J,X)}}}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Js extends pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new I,h=new ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class It extends pt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const _=[],g=n/2;let m=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2));function M(){const v=new I,S=new I;let E=0;const A=(t-e)/n;for(let F=0;F<=r;F++){const T=[],b=F/r,N=b*(t-e)+e;for(let k=0;k<=i;k++){const X=k/i,J=X*c+a,K=Math.sin(J),Y=Math.cos(J);S.x=N*K,S.y=-b*n+g,S.z=N*Y,u.push(S.x,S.y,S.z),v.set(K,A,Y).normalize(),d.push(v.x,v.y,v.z),f.push(X,1-b),T.push(p++)}_.push(T)}for(let F=0;F<i;F++)for(let T=0;T<r;T++){const b=_[T][F],N=_[T+1][F],k=_[T+1][F+1],X=_[T][F+1];(e>0||T!==0)&&(h.push(b,N,X),E+=3),(t>0||T!==r-1)&&(h.push(N,k,X),E+=3)}l.addGroup(m,E,0),m+=E}function x(v){const S=p,E=new ae,A=new I;let F=0;const T=v===!0?e:t,b=v===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),p++;const N=p;for(let k=0;k<=i;k++){const J=k/i*c+a,K=Math.cos(J),Y=Math.sin(J);A.x=T*Y,A.y=g*b,A.z=T*K,u.push(A.x,A.y,A.z),d.push(0,b,0),E.x=K*.5+.5,E.y=Y*.5*b+.5,f.push(E.x,E.y),p++}for(let k=0;k<i;k++){const X=S+k,J=N+k;v===!0?h.push(J,J+1,X):h.push(J+1,J,X),F+=3}l.addGroup(m,F,v===!0?1:2),m+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zi extends It{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new zi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ae:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,i=[],r=[],o=[],a=new I,c=new ze;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(nt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Kl extends oi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ae){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class dm extends Kl{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Zl(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Co=new I,$a=new Zl,Qa=new Zl,ec=new Zl;class Jl extends oi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Co.subVectors(i[0],i[1]).add(i[0]),l=Co);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Co.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Co),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),$a.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,_,g),Qa.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,_,g),ec.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&($a.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Qa.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ec.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set($a.calc(c),Qa.calc(c),ec.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Qh(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function pm(s,e){const t=1-s;return t*t*e}function mm(s,e){return 2*(1-s)*s*e}function gm(s,e){return s*s*e}function Cr(s,e,t,n){return pm(s,e)+mm(s,t)+gm(s,n)}function _m(s,e){const t=1-s;return t*t*t*e}function vm(s,e){const t=1-s;return 3*t*t*s*e}function xm(s,e){return 3*(1-s)*s*s*e}function ym(s,e){return s*s*s*e}function Pr(s,e,t,n,i){return _m(s,e)+vm(s,t)+xm(s,n)+ym(s,i)}class zf extends oi{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,i.x,r.x,o.x,a.x),Pr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Mm extends oi{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,i.x,r.x,o.x,a.x),Pr(e,i.y,r.y,o.y,a.y),Pr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kf extends oi{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sm extends oi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hf extends oi{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,i.x,r.x,o.x),Cr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vf extends oi{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,i.x,r.x,o.x),Cr(e,i.y,r.y,o.y),Cr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gf extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Qh(a,c.x,l.x,h.x,u.x),Qh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var sa=Object.freeze({__proto__:null,ArcCurve:dm,CatmullRomCurve3:Jl,CubicBezierCurve:zf,CubicBezierCurve3:Mm,EllipseCurve:Kl,LineCurve:kf,LineCurve3:Sm,QuadraticBezierCurve:Hf,QuadraticBezierCurve3:Vf,SplineCurve:Gf});class bm extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new sa[i.type]().fromJSON(i))}return this}}class ra extends bm{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new kf(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Hf(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new zf(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Gf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new Kl(e,t,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ki extends ra{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new ra().fromJSON(i))}return this}}function Tm(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Wf(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Cm(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){const f=s[d],p=s[d+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return qr(r,o,t,a,c,l,0),o}function Wf(s,e,t,n,i){let r;if(i===km(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=eu(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=eu(o/n|0,s[o],s[o+1],r);return r&&$s(r,r.next)&&(Yr(r),r=r.next),r}function cs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&($s(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Yr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Nm(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?Em(s,n,i,r):wm(s)){e.push(c.i,s.i,l.i),Yr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Am(cs(s),e),qr(s,e,t,n,i,r,2)):o===2&&Rm(s,e,t,n,i,r):qr(cs(s),e,t,n,i,r,1);break}}}function wm(s){const e=s.prev,t=s,n=s.next;if(Nt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&wr(i,a,r,c,o,l,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Em(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Nt(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(h,u,d),_=Math.max(a,c,l),g=Math.max(h,u,d),m=gl(f,p,e,t,n),M=gl(_,g,e,t,n);let x=s.prevZ,v=s.nextZ;for(;x&&x.z>=m&&v&&v.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&wr(a,h,c,u,l,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&wr(a,h,c,u,l,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&wr(a,h,c,u,l,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&wr(a,h,c,u,l,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Am(s,e){let t=s;do{const n=t.prev,i=t.next.next;!$s(n,i)&&qf(n,t,t.next,i)&&jr(n,i)&&jr(i,n)&&(e.push(n.i,t.i,i.i),Yr(t),Yr(t.next),t=s=i),t=t.next}while(t!==s);return cs(t)}function Rm(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Om(o,a)){let c=jf(o,a);o=cs(o,o.next),c=cs(c,c.next),qr(o,e,t,n,i,r,0),qr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Cm(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Wf(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Fm(l))}i.sort(Pm);for(let r=0;r<i.length;r++)t=Im(i[r],t);return t}function Pm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Im(s,e){const t=Lm(s,e);if(!t)return e;const n=jf(t,s);return cs(n,n.next),cs(t,t.next)}function Lm(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if($s(s,t))return t;do{if($s(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Xf(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){const u=Math.abs(i-t.y)/(n-t.x);jr(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Dm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Dm(s,e){return Nt(s.prev,s,e.prev)<0&&Nt(e.next,s,s.next)<0}function Nm(s,e,t,n){let i=s;do i.z===0&&(i.z=gl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Um(i)}function Um(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function gl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Fm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Xf(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function wr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Xf(s,e,t,n,i,r,o,a)}function Om(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Bm(s,e)&&(jr(s,e)&&jr(e,s)&&zm(s,e)&&(Nt(s.prev,s,e.prev)||Nt(s,e.prev,e))||$s(s,e)&&Nt(s.prev,s,s.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function $s(s,e){return s.x===e.x&&s.y===e.y}function qf(s,e,t,n){const i=Io(Nt(s,e,t)),r=Io(Nt(s,e,n)),o=Io(Nt(t,n,s)),a=Io(Nt(t,n,e));return!!(i!==r&&o!==a||i===0&&Po(s,t,e)||r===0&&Po(s,n,e)||o===0&&Po(t,s,n)||a===0&&Po(t,e,n))}function Po(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Io(s){return s>0?1:s<0?-1:0}function Bm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&qf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function jr(s,e){return Nt(s.prev,s,s.next)<0?Nt(s,e,s.next)>=0&&Nt(s,s.prev,e)>=0:Nt(s,e,s.prev)<0||Nt(s,s.next,e)<0}function zm(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function jf(s,e){const t=_l(s.i,s.x,s.y),n=_l(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function eu(s,e,t,n){const i=_l(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Yr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _l(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function km(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Hm{static triangulate(e,t,n=2){return Tm(e,t,n)}}class _i{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return _i.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];tu(e),nu(n,e);let o=e.length;t.forEach(tu);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,nu(n,t[c]);const a=Hm.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function tu(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function nu(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class us extends pt{constructor(e=new ki([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new qe(i,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Vm;let x,v=!1,S,E,A,F;m&&(x=m.getSpacedPoints(h),v=!0,d=!1,S=m.computeFrenetFrames(h,!1),E=new I,A=new I,F=new I),d||(g=0,f=0,p=0,_=0);const T=a.extractPoints(l);let b=T.shape;const N=T.holes;if(!_i.isClockWise(b)){b=b.reverse();for(let le=0,re=N.length;le<re;le++){const te=N[le];_i.isClockWise(te)&&(N[le]=te.reverse())}}function X(le){const te=10000000000000001e-36;let ie=le[0];for(let ge=1;ge<=le.length;ge++){const fe=ge%le.length,ue=le[fe],je=ue.x-ie.x,Ye=ue.y-ie.y,C=je*je+Ye*Ye,y=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(ie.x),Math.abs(ie.y)),G=te*y*y;if(C<=G){le.splice(fe,1),ge--;continue}ie=ue}}X(b),N.forEach(X);const J=N.length,K=b;for(let le=0;le<J;le++){const re=N[le];b=b.concat(re)}function Y(le,re,te){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(re,te)}const ce=b.length;function Q(le,re,te){let ie,ge,fe;const ue=le.x-re.x,je=le.y-re.y,Ye=te.x-le.x,C=te.y-le.y,y=ue*ue+je*je,G=ue*C-je*Ye;if(Math.abs(G)>Number.EPSILON){const q=Math.sqrt(y),se=Math.sqrt(Ye*Ye+C*C),j=re.x-je/q,Re=re.y+ue/q,me=te.x-C/se,Ce=te.y+Ye/se,Pe=((me-j)*C-(Ce-Re)*Ye)/(ue*C-je*Ye);ie=j+ue*Pe-le.x,ge=Re+je*Pe-le.y;const de=ie*ie+ge*ge;if(de<=2)return new ae(ie,ge);fe=Math.sqrt(de/2)}else{let q=!1;ue>Number.EPSILON?Ye>Number.EPSILON&&(q=!0):ue<-Number.EPSILON?Ye<-Number.EPSILON&&(q=!0):Math.sign(je)===Math.sign(C)&&(q=!0),q?(ie=-je,ge=ue,fe=Math.sqrt(y)):(ie=ue,ge=je,fe=Math.sqrt(y/2))}return new ae(ie/fe,ge/fe)}const _e=[];for(let le=0,re=K.length,te=re-1,ie=le+1;le<re;le++,te++,ie++)te===re&&(te=0),ie===re&&(ie=0),_e[le]=Q(K[le],K[te],K[ie]);const Me=[];let Ee,Ve=_e.concat();for(let le=0,re=J;le<re;le++){const te=N[le];Ee=[];for(let ie=0,ge=te.length,fe=ge-1,ue=ie+1;ie<ge;ie++,fe++,ue++)fe===ge&&(fe=0),ue===ge&&(ue=0),Ee[ie]=Q(te[ie],te[fe],te[ue]);Me.push(Ee),Ve=Ve.concat(Ee)}let tt;if(g===0)tt=_i.triangulateShape(K,N);else{const le=[],re=[];for(let te=0;te<g;te++){const ie=te/g,ge=f*Math.cos(ie*Math.PI/2),fe=p*Math.sin(ie*Math.PI/2)+_;for(let ue=0,je=K.length;ue<je;ue++){const Ye=Y(K[ue],_e[ue],fe);Ne(Ye.x,Ye.y,-ge),ie===0&&le.push(Ye)}for(let ue=0,je=J;ue<je;ue++){const Ye=N[ue];Ee=Me[ue];const C=[];for(let y=0,G=Ye.length;y<G;y++){const q=Y(Ye[y],Ee[y],fe);Ne(q.x,q.y,-ge),ie===0&&C.push(q)}ie===0&&re.push(C)}}tt=_i.triangulateShape(le,re)}const ft=tt.length,at=p+_;for(let le=0;le<ce;le++){const re=d?Y(b[le],Ve[le],at):b[le];v?(A.copy(S.normals[0]).multiplyScalar(re.x),E.copy(S.binormals[0]).multiplyScalar(re.y),F.copy(x[0]).add(A).add(E),Ne(F.x,F.y,F.z)):Ne(re.x,re.y,0)}for(let le=1;le<=h;le++)for(let re=0;re<ce;re++){const te=d?Y(b[re],Ve[re],at):b[re];v?(A.copy(S.normals[le]).multiplyScalar(te.x),E.copy(S.binormals[le]).multiplyScalar(te.y),F.copy(x[le]).add(A).add(E),Ne(F.x,F.y,F.z)):Ne(te.x,te.y,u/h*le)}for(let le=g-1;le>=0;le--){const re=le/g,te=f*Math.cos(re*Math.PI/2),ie=p*Math.sin(re*Math.PI/2)+_;for(let ge=0,fe=K.length;ge<fe;ge++){const ue=Y(K[ge],_e[ge],ie);Ne(ue.x,ue.y,u+te)}for(let ge=0,fe=N.length;ge<fe;ge++){const ue=N[ge];Ee=Me[ge];for(let je=0,Ye=ue.length;je<Ye;je++){const C=Y(ue[je],Ee[je],ie);v?Ne(C.x,C.y+x[h-1].y,x[h-1].x+te):Ne(C.x,C.y,u+te)}}}ne(),oe();function ne(){const le=i.length/3;if(d){let re=0,te=ce*re;for(let ie=0;ie<ft;ie++){const ge=tt[ie];Ie(ge[2]+te,ge[1]+te,ge[0]+te)}re=h+g*2,te=ce*re;for(let ie=0;ie<ft;ie++){const ge=tt[ie];Ie(ge[0]+te,ge[1]+te,ge[2]+te)}}else{for(let re=0;re<ft;re++){const te=tt[re];Ie(te[2],te[1],te[0])}for(let re=0;re<ft;re++){const te=tt[re];Ie(te[0]+ce*h,te[1]+ce*h,te[2]+ce*h)}}n.addGroup(le,i.length/3-le,0)}function oe(){const le=i.length/3;let re=0;be(K,re),re+=K.length;for(let te=0,ie=N.length;te<ie;te++){const ge=N[te];be(ge,re),re+=ge.length}n.addGroup(le,i.length/3-le,1)}function be(le,re){let te=le.length;for(;--te>=0;){const ie=te;let ge=te-1;ge<0&&(ge=le.length-1);for(let fe=0,ue=h+g*2;fe<ue;fe++){const je=ce*fe,Ye=ce*(fe+1),C=re+ie+je,y=re+ge+je,G=re+ge+Ye,q=re+ie+Ye;We(C,y,G,q)}}}function Ne(le,re,te){c.push(le),c.push(re),c.push(te)}function Ie(le,re,te){vt(le),vt(re),vt(te);const ie=i.length/3,ge=M.generateTopUV(n,i,ie-3,ie-2,ie-1);D(ge[0]),D(ge[1]),D(ge[2])}function We(le,re,te,ie){vt(le),vt(re),vt(ie),vt(re),vt(te),vt(ie);const ge=i.length/3,fe=M.generateSideWallUV(n,i,ge-6,ge-3,ge-2,ge-1);D(fe[0]),D(fe[1]),D(fe[3]),D(fe[1]),D(fe[2]),D(fe[3])}function vt(le){i.push(c[le*3+0]),i.push(c[le*3+1]),i.push(c[le*3+2])}function D(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new sa[i.type]().fromJSON(i)),new us(n,e.options)}}const Vm={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ae(r,o),new ae(a,c),new ae(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ae(o,1-c),new ae(l,1-u),new ae(d,1-p),new ae(_,1-m)]:[new ae(a,1-c),new ae(h,1-u),new ae(f,1-p),new ae(g,1-m)]}};function Gm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class $l extends pt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=nt(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new I,d=new ae,f=new I,p=new I,_=new I;let g=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(p)}for(let M=0;M<=t;M++){const x=n+M*h*i,v=Math.sin(x),S=Math.cos(x);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*v,u.y=e[E].y,u.z=e[E].x*S,o.push(u.x,u.y,u.z),d.x=M/t,d.y=E/(e.length-1),a.push(d.x,d.y);const A=c[3*E+0]*v,F=c[3*E+1],T=c[3*E+0]*S;l.push(A,F,T)}}for(let M=0;M<t;M++)for(let x=0;x<e.length-1;x++){const v=x+M*e.length,S=v,E=v+e.length,A=v+e.length+1,F=v+1;r.push(S,E,F),r.push(A,F,E)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $l(e.points,e.segments,e.phiStart,e.phiLength)}}class Tn extends pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const M=m*d-o;for(let x=0;x<l;x++){const v=x*u-r;p.push(v,-M,0),_.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const x=M+l*m,v=M+l*(m+1),S=M+1+l*(m+1),E=M+1+l*m;f.push(x,v,E),f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ql extends pt{constructor(e=new ki([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new qe(i,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2));function l(h){const u=i.length/3,d=h.extractPoints(t);let f=d.shape;const p=d.holes;_i.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){const M=p[g];_i.isClockWise(M)===!0&&(p[g]=M.reverse())}const _=_i.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){const M=p[g];f=f.concat(M)}for(let g=0,m=f.length;g<m;g++){const M=f[g];i.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,m=_.length;g<m;g++){const M=_[g],x=M[0]+u,v=M[1]+u,S=M[2]+u;n.push(x,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Wm(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new Ql(n,e.curveSegments)}}function Wm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Ut extends pt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new I,d=new I,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const M=[],x=m/n;let v=0;m===0&&o===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const E=S/t;u.x=-e*Math.cos(i+E*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+E*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(E+v,1-x),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){const x=h[m][M+1],v=h[m][M],S=h[m+1][M],E=h[m+1][M+1];(m!==0||o>0)&&f.push(x,v,E),(m!==n-1||c<Math.PI)&&f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class sn extends pt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const _=p/i*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const _=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,M=(i+1)*f+p;o.push(_,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class eh extends pt{constructor(e=new Vf(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new ae;let h=new I;const u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2));function _(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),M(),m()}function g(x){h=e.getPointAt(x/t,h);const v=o.normals[x],S=o.binormals[x];for(let E=0;E<=i;E++){const A=E/i*Math.PI*2,F=Math.sin(A),T=-Math.cos(A);c.x=T*v.x+F*S.x,c.y=T*v.y+F*S.y,c.z=T*v.z+F*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=t;x++)for(let v=1;v<=i;v++){const S=(i+1)*(x-1)+(v-1),E=(i+1)*x+(v-1),A=(i+1)*x+v,F=(i+1)*(x-1)+v;p.push(S,E,F),p.push(E,A,F)}}function M(){for(let x=0;x<=t;x++)for(let v=0;v<=i;v++)l.x=x/t,l.y=v/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new eh(new sa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Xm extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Rt extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mf,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jn extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class qm extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jm extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Lo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ym(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Km(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function iu(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Yf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class $r{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Zm extends $r{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ph:r=e,a=2*t-n;break;case mh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ph:o=e,c=2*n-t;break;case mh:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,M=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,x=(-1-f)*g+(1.5+f)*_+.5*p,v=f*g-f*_;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+M*o[l+S]+x*o[c+S]+v*o[u+S];return r}}class Jm extends $r{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}}class $m extends $r{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Yn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lo(t,this.TimeBufferType),this.values=Lo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Lo(e.times,Array),values:Lo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $m(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Ym(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wa,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Hr;class rr extends Yn{constructor(e,t,n){super(e,t,n)}}rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=kr;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;class Kf extends Yn{constructor(e,t,n,i){super(e,t,n,i)}}Kf.prototype.ValueTypeName="color";class Qs extends Yn{constructor(e,t,n,i){super(e,t,n,i)}}Qs.prototype.ValueTypeName="number";class Qm extends $r{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)qn.slerpFlat(r,0,o,l-a,o,l,c);return r}}class er extends Yn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qm(this.times,this.values,this.getValueSize(),e)}}er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;class or extends Yn{constructor(e,t,n){super(e,t,n)}}or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=kr;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;class tr extends Yn{constructor(e,t,n,i){super(e,t,n,i)}}tr.prototype.ValueTypeName="vector";class e0{constructor(e="",t=-1,n=[],i=sp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(n0(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Yn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=Km(c);c=iu(c,1,h),l=iu(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Qs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,_){if(f.length!==0){const g=[],m=[];Yf(f,g,m,p),g.length!==0&&_.push(new u(d,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let _=0;_<d[p].morphTargets.length;_++)f[d[p].morphTargets[_]]=-1;for(const _ in f){const g=[],m=[];for(let M=0;M!==d[p].morphTargets.length;++M){const x=d[p];g.push(x.time),m.push(x.morphTarget===_?1:0)}i.push(new Qs(".morphTargetInfluence["+_+"]",g,m))}c=f.length*o}else{const f=".bones["+t[u].name+"]";n(tr,f+".position",d,"pos",i),n(er,f+".quaternion",d,"rot",i),n(tr,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function t0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qs;case"vector":case"vector2":case"vector3":case"vector4":return tr;case"color":return Kf;case"quaternion":return er;case"bool":case"boolean":return rr;case"string":return or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function n0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=t0(s.type);if(s.times===void 0){const t=[],n=[];Yf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const vi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class i0{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const s0=new i0;class ar{constructor(e){this.manager=e!==void 0?e:s0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ar.DEFAULT_MATERIAL_NAME="__DEFAULT";const fi={};class r0 extends Error{constructor(e,t){super(e),this.response=t}}class Zf extends ar{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=vi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:i});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=fi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let _=0;const g=new ReadableStream({start(m){M();function M(){u.read().then(({done:x,value:v})=>{if(x)m.close();else{_+=v.byteLength;const S=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let E=0,A=h.length;E<A;E++){const F=h[E];F.onProgress&&F.onProgress(S)}m.enqueue(v),M()}},x=>{m.error(x)})}}});return new Response(g)}else throw new r0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{vi.add(`file:${e}`,l);const h=fi[e];delete fi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=fi[e];if(h===void 0)throw this.manager.itemError(e),l;delete fi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Is=new WeakMap;class o0 extends ar{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=vi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Is.get(o);u===void 0&&(u=[],Is.set(o,u)),u.push({onLoad:t,onError:i})}return o}const a=Vr("img");function c(){h(),t&&t(this);const u=Is.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Is.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),vi.remove(`image:${e}`);const d=Is.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}Is.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class a0 extends ar{constructor(e){super(e)}load(e,t,n,i){const r=new Gt,o=new o0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ma extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Jf extends ma{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const tc=new ze,su=new I,ru=new I;class th{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ql,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;su.setFromMatrixPosition(e.matrixWorld),t.position.copy(su),ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ru),t.updateMatrixWorld(),tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class c0 extends th{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ks*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class qo extends ma{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new c0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ou=new ze,Mr=new I,nc=new I;class l0 extends th{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),nc.copy(n.position),nc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nc),n.updateMatrixWorld(),i.makeTranslation(-Mr.x,-Mr.y,-Mr.z),ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou,n.coordinateSystem,n.reversedDepth)}}class h0 extends ma{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new l0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ga extends Pf{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class u0 extends th{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vl extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new u0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ir{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const ic=new WeakMap;class f0 extends ar{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=vi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(ic.has(o)===!0)i&&i(ic.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return vi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ic.set(c,l),vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class d0 extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class p0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const nh="\\[\\]\\.:\\/",m0=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",g0="[^"+nh.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",ih),v0=/(WCOD+)?/.source.replace("WCOD",g0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),M0=new RegExp("^"+_0+v0+x0+y0+"$"),S0=["material","materials","bones","map"];class b0{constructor(e,t,n){const i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class St{constructor(e,t,n){this.path=t,this.parsedPath=n||St.parseTrackName(t),this.node=St.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new St.Composite(e,t,n):new St(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(e){const t=M0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=St.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}St.Composite=b0;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function au(s,e,t,n){const i=T0(n);switch(t){case _f:return s*e;case Ul:return s*e/i.components*i.byteLength;case Fl:return s*e/i.components*i.byteLength;case xf:return s*e*2/i.components*i.byteLength;case Ol:return s*e*2/i.components*i.byteLength;case vf:return s*e*3/i.components*i.byteLength;case Nn:return s*e*4/i.components*i.byteLength;case Bl:return s*e*4/i.components*i.byteLength;case Vo:case Go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wo:case Xo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bc:case kc:return Math.max(s,16)*Math.max(e,8)/4;case Oc:case zc:return Math.max(s,8)*Math.max(e,8)/2;case Hc:case Vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Gc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case qc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case jc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case sl:case rl:case ol:return Math.ceil(s/4)*Math.ceil(e/4)*16;case al:case cl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ll:case hl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T0(s){switch(s){case si:case df:return{byteLength:1,components:1};case Fr:case pf:case ni:return{byteLength:2,components:1};case Dl:case Nl:return{byteLength:2,components:4};case as:case Ll:case Wn:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $f(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function w0(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,R0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N0=`#ifdef USE_BATCHING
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
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,K0=`#define PI 3.141592653589793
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
} // validated`,Z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J0=`vec3 transformedNormal = objectNormal;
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
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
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
#endif`,Tg=`struct PhysicalMaterial {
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
}`,wg=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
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
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v_=`#ifndef saturate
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
#endif`,T_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w_=`varying vec2 vUv;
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
}`,H_=`#define LAMBERT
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
}`,V_=`#define LAMBERT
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,nv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,sv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:E0,alphahash_pars_fragment:A0,alphamap_fragment:R0,alphamap_pars_fragment:C0,alphatest_fragment:P0,alphatest_pars_fragment:I0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:N0,batching_vertex:U0,begin_vertex:F0,beginnormal_vertex:O0,bsdfs:B0,iridescence_fragment:z0,bumpmap_pars_fragment:k0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:q0,color_pars_vertex:j0,color_vertex:Y0,common:K0,cube_uv_reflection_fragment:Z0,defaultnormal_vertex:J0,displacementmap_pars_vertex:$0,displacementmap_vertex:Q0,emissivemap_fragment:eg,emissivemap_pars_fragment:tg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:rg,envmap_pars_fragment:og,envmap_pars_vertex:ag,envmap_physical_pars_fragment:vg,envmap_vertex:cg,fog_vertex:lg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:fg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:_g,lights_toon_fragment:xg,lights_toon_pars_fragment:yg,lights_phong_fragment:Mg,lights_phong_pars_fragment:Sg,lights_physical_fragment:bg,lights_physical_pars_fragment:Tg,lights_fragment_begin:wg,lights_fragment_maps:Eg,lights_fragment_end:Ag,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Ig,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ng,map_particle_pars_fragment:Ug,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Og,morphinstance_vertex:Bg,morphcolor_vertex:zg,morphnormal_vertex:kg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Vg,normal_fragment_begin:Gg,normal_fragment_maps:Wg,normal_pars_fragment:Xg,normal_pars_vertex:qg,normal_vertex:jg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:$g,opaque_fragment:Qg,packing:e_,premultiplied_alpha_fragment:t_,project_vertex:n_,dithering_fragment:i_,dithering_pars_fragment:s_,roughnessmap_fragment:r_,roughnessmap_pars_fragment:o_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:c_,shadowmap_vertex:l_,shadowmask_pars_fragment:h_,skinbase_vertex:u_,skinning_pars_vertex:f_,skinning_vertex:d_,skinnormal_vertex:p_,specularmap_fragment:m_,specularmap_pars_fragment:g_,tonemapping_fragment:__,tonemapping_pars_fragment:v_,transmission_fragment:x_,transmission_pars_fragment:y_,uv_pars_fragment:M_,uv_pars_vertex:S_,uv_vertex:b_,worldpos_vertex:T_,background_vert:w_,background_frag:E_,backgroundCube_vert:A_,backgroundCube_frag:R_,cube_vert:C_,cube_frag:P_,depth_vert:I_,depth_frag:L_,distanceRGBA_vert:D_,distanceRGBA_frag:N_,equirect_vert:U_,equirect_frag:F_,linedashed_vert:O_,linedashed_frag:B_,meshbasic_vert:z_,meshbasic_frag:k_,meshlambert_vert:H_,meshlambert_frag:V_,meshmatcap_vert:G_,meshmatcap_frag:W_,meshnormal_vert:X_,meshnormal_frag:q_,meshphong_vert:j_,meshphong_frag:Y_,meshphysical_vert:K_,meshphysical_frag:Z_,meshtoon_vert:J_,meshtoon_frag:$_,points_vert:Q_,points_frag:ev,shadow_vert:tv,shadow_frag:nv,sprite_vert:iv,sprite_frag:sv},ye={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},$n={basic:{uniforms:cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new De(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:cn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:cn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new De(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:cn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:cn([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:cn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:cn([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:cn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:cn([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:cn([ye.common,ye.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:cn([ye.lights,ye.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};$n.physical={uniforms:cn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Do={r:0,b:0,g:0},ji=new En,rv=new ze;function ov(s,e,t,n,i,r,o){const a=new De(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const S=p(x);S===null?m(a,c):S&&S.isColor&&(m(S,1),v=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,v){const S=p(v);S&&(S.isCubeTexture||S.mapping===da)?(h===void 0&&(h=new ot(new it(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Zs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ji.copy(v.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(ji)),h.material.toneMapped=ut.getTransfer(S.colorSpace)!==yt,(u!==S||d!==S.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ot(new Tn(2,2),new jt({name:"BackgroundMaterial",uniforms:Zs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==yt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,v){x.getRGB(Do,Cf(s)),n.buffers.color.setClear(Do.r,Do.g,Do.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:_,addToRenderList:g,dispose:M}}function av(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(b,N,k,X,J){let K=!1;const Y=u(X,k,N);r!==Y&&(r=Y,l(r.object)),K=f(b,X,k,J),K&&p(b,X,k,J),J!==null&&e.update(J,s.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(b,N,k,X),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,N,k){const X=k.wireframe===!0;let J=n[b.id];J===void 0&&(J={},n[b.id]=J);let K=J[N.id];K===void 0&&(K={},J[N.id]=K);let Y=K[X];return Y===void 0&&(Y=d(c()),K[X]=Y),Y}function d(b){const N=[],k=[],X=[];for(let J=0;J<t;J++)N[J]=0,k[J]=0,X[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:X,object:b,attributes:{},index:null}}function f(b,N,k,X){const J=r.attributes,K=N.attributes;let Y=0;const ce=k.getAttributes();for(const Q in ce)if(ce[Q].location>=0){const Me=J[Q];let Ee=K[Q];if(Ee===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(Ee=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(Ee=b.instanceColor)),Me===void 0||Me.attribute!==Ee||Ee&&Me.data!==Ee.data)return!0;Y++}return r.attributesNum!==Y||r.index!==X}function p(b,N,k,X){const J={},K=N.attributes;let Y=0;const ce=k.getAttributes();for(const Q in ce)if(ce[Q].location>=0){let Me=K[Q];Me===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor));const Ee={};Ee.attribute=Me,Me&&Me.data&&(Ee.data=Me.data),J[Q]=Ee,Y++}r.attributes=J,r.attributesNum=Y,r.index=X}function _(){const b=r.newAttributes;for(let N=0,k=b.length;N<k;N++)b[N]=0}function g(b){m(b,0)}function m(b,N){const k=r.newAttributes,X=r.enabledAttributes,J=r.attributeDivisors;k[b]=1,X[b]===0&&(s.enableVertexAttribArray(b),X[b]=1),J[b]!==N&&(s.vertexAttribDivisor(b,N),J[b]=N)}function M(){const b=r.newAttributes,N=r.enabledAttributes;for(let k=0,X=N.length;k<X;k++)N[k]!==b[k]&&(s.disableVertexAttribArray(k),N[k]=0)}function x(b,N,k,X,J,K,Y){Y===!0?s.vertexAttribIPointer(b,N,k,J,K):s.vertexAttribPointer(b,N,k,X,J,K)}function v(b,N,k,X){_();const J=X.attributes,K=k.getAttributes(),Y=N.defaultAttributeValues;for(const ce in K){const Q=K[ce];if(Q.location>=0){let _e=J[ce];if(_e===void 0&&(ce==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),ce==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor)),_e!==void 0){const Me=_e.normalized,Ee=_e.itemSize,Ve=e.get(_e);if(Ve===void 0)continue;const tt=Ve.buffer,ft=Ve.type,at=Ve.bytesPerElement,ne=ft===s.INT||ft===s.UNSIGNED_INT||_e.gpuType===Ll;if(_e.isInterleavedBufferAttribute){const oe=_e.data,be=oe.stride,Ne=_e.offset;if(oe.isInstancedInterleavedBuffer){for(let Ie=0;Ie<Q.locationSize;Ie++)m(Q.location+Ie,oe.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ie=0;Ie<Q.locationSize;Ie++)g(Q.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let Ie=0;Ie<Q.locationSize;Ie++)x(Q.location+Ie,Ee/Q.locationSize,ft,Me,be*at,(Ne+Ee/Q.locationSize*Ie)*at,ne)}else{if(_e.isInstancedBufferAttribute){for(let oe=0;oe<Q.locationSize;oe++)m(Q.location+oe,_e.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let oe=0;oe<Q.locationSize;oe++)g(Q.location+oe);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let oe=0;oe<Q.locationSize;oe++)x(Q.location+oe,Ee/Q.locationSize,ft,Me,Ee*at,Ee/Q.locationSize*oe*at,ne)}}else if(Y!==void 0){const Me=Y[ce];if(Me!==void 0)switch(Me.length){case 2:s.vertexAttrib2fv(Q.location,Me);break;case 3:s.vertexAttrib3fv(Q.location,Me);break;case 4:s.vertexAttrib4fv(Q.location,Me);break;default:s.vertexAttrib1fv(Q.location,Me)}}}}M()}function S(){F();for(const b in n){const N=n[b];for(const k in N){const X=N[k];for(const J in X)h(X[J].object),delete X[J];delete N[k]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const N=n[b.id];for(const k in N){const X=N[k];for(const J in X)h(X[J].object),delete X[J];delete N[k]}delete n[b.id]}function A(b){for(const N in n){const k=n[N];if(k[b.id]===void 0)continue;const X=k[b.id];for(const J in X)h(X[J].object),delete X[J];delete k[b.id]}}function F(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:F,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function cv(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Nn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const F=A===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==si&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Wn&&!F)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:S,maxSamples:E}}function hv(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new es,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,x=M*4;let v=m.clippingState||null;c.value=v,v=h(p,d,x,f);for(let S=0;S!==x;++S)v[S]=t[S];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,p!==!0||g===null){const m=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function uv(s){let e=new WeakMap;function t(o,a){return a===Uc?o.mapping=js:a===Fc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Uc||a===Fc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new nm(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Os=4,cu=[.125,.215,.35,.446,.526,.582],is=20,sc=new ga,lu=new De;let rc=null,oc=0,ac=0,cc=!1;const ts=(1+Math.sqrt(5))/2,Ls=1/ts,hu=[new I(-ts,Ls,0),new I(ts,Ls,0),new I(-Ls,0,ts),new I(Ls,0,ts),new I(0,ts,-Ls),new I(0,ts,Ls),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],fv=new I;class xl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=fv}=r;rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rc,oc,ac),this._renderer.xr.enabled=cc,e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:ni,format:Nn,colorSpace:un,depthBuffer:!1},i=uu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dv(r)),this._blurMaterial=pv(r,e,t)}return i}_compileMaterial(e){const t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,sc)}_sceneToCubeUV(e,t,n,i,r){const c=new tn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(lu),u.toneMapping=Fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new ln({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new ot(new it,_);let m=!1;const M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,m=!0):(_.color.copy(lu),m=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const S=this._cubeSize;No(i,v*S,x>2?S:0,S,S),u.setRenderTarget(i),m&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===js||e.mapping===Ys;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;No(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,sc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hu[(i-r-1)%hu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ot(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):is;g>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${is}`);const m=[];let M=0;for(let A=0;A<is;++A){const F=A/_,T=Math.exp(-F*F/2);m.push(T),A===0?M+=T:A<g&&(M+=2*T)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;const v=this._sizeLods[i],S=3*v*(i>x-Os?i-x+Os:0),E=4*(this._cubeSize-v);No(t,S,E,3*v,2*v),c.setRenderTarget(t),c.render(u,sc)}}function dv(s){const e=[],t=[],n=[];let i=s;const r=s-Os+1+cu.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Os?c=cu[o-s+Os-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,_=3,g=2,m=1,M=new Float32Array(_*p*f),x=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,F=E>2?0:-1,T=[A,F,0,A+2/3,F,0,A+2/3,F+1,0,A,F,0,A+2/3,F+1,0,A,F+1,0];M.set(T,_*p*E),x.set(d,g*p*E);const b=[E,E,E,E,E,E];v.set(b,m*p*E)}const S=new pt;S.setAttribute("position",new _t(M,_)),S.setAttribute("uv",new _t(x,g)),S.setAttribute("faceIndex",new _t(v,m)),e.push(S),i>Os&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uu(s,e,t){const n=new On(s,e,t);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function pv(s,e,t){const n=new Float32Array(is),i=new I(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sh(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function fu(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function du(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function mv(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Uc||c===Fc,h=c===js||c===Ys;if(l||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new xl(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new xl(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function gv(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function _v(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,p=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let x=0,v=M.length;x<v;x+=3){const S=M[x+0],E=M[x+1],A=M[x+2];d.push(S,E,E,A,A,S)}}else if(p!==void 0){const M=p.array;_=p.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const S=x+0,E=x+1,A=x+2;d.push(S,E,E,A,A,S)}}else return;const g=new(bf(d)?Rf:Af)(d,1);g.version=_;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function vv(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,_){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*_[M];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function yv(s,e,t){const n=new WeakMap,i=new gt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let T=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const E=new Float32Array(v*S*4*u),A=new Tf(E,v,S,u);A.type=Wn,A.needsUpdate=!0;const F=x*4;for(let b=0;b<u;b++){const N=g[b],k=m[b],X=M[b],J=v*S*4*b;for(let K=0;K<N.count;K++){const Y=K*F;f===!0&&(i.fromBufferAttribute(N,K),E[J+Y+0]=i.x,E[J+Y+1]=i.y,E[J+Y+2]=i.z,E[J+Y+3]=0),p===!0&&(i.fromBufferAttribute(k,K),E[J+Y+4]=i.x,E[J+Y+5]=i.y,E[J+Y+6]=i.z,E[J+Y+7]=0),_===!0&&(i.fromBufferAttribute(X,K),E[J+Y+8]=i.x,E[J+Y+9]=i.y,E[J+Y+10]=i.z,E[J+Y+11]=X.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new ae(v,S)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Mv(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Qf=new Gt,pu=new Of(1,1),ed=new Tf,td=new kp,nd=new If,mu=[],gu=[],_u=new Float32Array(16),vu=new Float32Array(9),xu=new Float32Array(4);function cr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=mu[i];if(r===void 0&&(r=new Float32Array(i),mu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Xt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function _a(s,e){let t=gu[e];t===void 0&&(t=new Int32Array(e),gu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Sv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function bv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2fv(this.addr,e),Xt(t,e)}}function Tv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;s.uniform3fv(this.addr,e),Xt(t,e)}}function wv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4fv(this.addr,e),Xt(t,e)}}function Ev(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;xu.set(n),s.uniformMatrix2fv(this.addr,!1,xu),Xt(t,n)}}function Av(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;vu.set(n),s.uniformMatrix3fv(this.addr,!1,vu),Xt(t,n)}}function Rv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;_u.set(n),s.uniformMatrix4fv(this.addr,!1,_u),Xt(t,n)}}function Cv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Pv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2iv(this.addr,e),Xt(t,e)}}function Iv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3iv(this.addr,e),Xt(t,e)}}function Lv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4iv(this.addr,e),Xt(t,e)}}function Dv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Nv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2uiv(this.addr,e),Xt(t,e)}}function Uv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3uiv(this.addr,e),Xt(t,e)}}function Fv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4uiv(this.addr,e),Xt(t,e)}}function Ov(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(pu.compareFunction=Sf,r=pu):r=Qf,t.setTexture2D(e||r,i)}function Bv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||td,i)}function zv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||nd,i)}function kv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ed,i)}function Hv(s){switch(s){case 5126:return Sv;case 35664:return bv;case 35665:return Tv;case 35666:return wv;case 35674:return Ev;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return kv}}function Vv(s,e){s.uniform1fv(this.addr,e)}function Gv(s,e){const t=cr(e,this.size,2);s.uniform2fv(this.addr,t)}function Wv(s,e){const t=cr(e,this.size,3);s.uniform3fv(this.addr,t)}function Xv(s,e){const t=cr(e,this.size,4);s.uniform4fv(this.addr,t)}function qv(s,e){const t=cr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function jv(s,e){const t=cr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Yv(s,e){const t=cr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Kv(s,e){s.uniform1iv(this.addr,e)}function Zv(s,e){s.uniform2iv(this.addr,e)}function Jv(s,e){s.uniform3iv(this.addr,e)}function $v(s,e){s.uniform4iv(this.addr,e)}function Qv(s,e){s.uniform1uiv(this.addr,e)}function ex(s,e){s.uniform2uiv(this.addr,e)}function tx(s,e){s.uniform3uiv(this.addr,e)}function nx(s,e){s.uniform4uiv(this.addr,e)}function ix(s,e,t){const n=this.cache,i=e.length,r=_a(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Qf,r[o])}function sx(s,e,t){const n=this.cache,i=e.length,r=_a(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||td,r[o])}function rx(s,e,t){const n=this.cache,i=e.length,r=_a(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||nd,r[o])}function ox(s,e,t){const n=this.cache,i=e.length,r=_a(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ed,r[o])}function ax(s){switch(s){case 5126:return Vv;case 35664:return Gv;case 35665:return Wv;case 35666:return Xv;case 35674:return qv;case 35675:return jv;case 35676:return Yv;case 5124:case 35670:return Kv;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return $v;case 5125:return Qv;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}class cx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hv(t.type)}}class lx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ax(t.type)}}class hx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const lc=/(\w+)(\])?(\[|\.)?/g;function yu(s,e){s.seq.push(e),s.map[e.id]=e}function ux(s,e,t){const n=s.name,i=n.length;for(lc.lastIndex=0;;){const r=lc.exec(n),o=lc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){yu(t,l===void 0?new cx(a,s,e):new lx(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new hx(a),yu(t,u)),t=u}}}class jo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);ux(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Mu(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const fx=37297;let dx=0;function px(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Su=new et;function mx(s){ut._getMatrix(Su,ut.workingColorSpace,s);const e=`mat3( ${Su.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case ea:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function bu(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+px(s.getShaderSource(e),a)}else return r}function gx(s,e){const t=mx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _x(s,e){let t;switch(e){case rf:t="Linear";break;case of:t="Reinhard";break;case af:t="Cineon";break;case Il:t="ACESFilmic";break;case lf:t="AgX";break;case hf:t="Neutral";break;case cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Uo=new I;function vx(){ut.getLuminanceCoefficients(Uo);const s=Uo.x.toFixed(4),e=Uo.y.toFixed(4),t=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function yx(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mx(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Er(s){return s!==""}function Tu(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(s){return s.replace(Sx,Tx)}const bx=new Map;function Tx(s,e){let t=Je[e];if(t===void 0){const n=bx.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yl(t)}const wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(s){return s.replace(wx,Ex)}function Ex(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Au(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Ax(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===tf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===nf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function Rx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case js:case Ys:e="ENVMAP_TYPE_CUBE";break;case da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ys:e="ENVMAP_MODE_REFRACTION";break}return e}function Px(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sf:e="ENVMAP_BLENDING_MULTIPLY";break;case tp:e="ENVMAP_BLENDING_MIX";break;case np:e="ENVMAP_BLENDING_ADD";break}return e}function Ix(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lx(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Ax(t),l=Rx(t),h=Cx(t),u=Px(t),d=Ix(t),f=xx(t),p=yx(r),_=i.createProgram();let g,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Er).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Er).join(`
`),m.length>0&&(m+=`
`)):(g=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),m=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Fi?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,gx("linearToOutputTexel",t.outputColorSpace),vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Er).join(`
`)),o=yl(o),o=Tu(o,t),o=wu(o,t),a=yl(a),a=Tu(a,t),a=wu(a,t),o=Eu(o),a=Eu(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=M+g+o,v=M+m+a,S=Mu(i,i.VERTEX_SHADER,x),E=Mu(i,i.FRAGMENT_SHADER,v);i.attachShader(_,S),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(N){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(_)||"",X=i.getShaderInfoLog(S)||"",J=i.getShaderInfoLog(E)||"",K=k.trim(),Y=X.trim(),ce=J.trim();let Q=!0,_e=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,S,E);else{const Me=bu(i,S,"vertex"),Ee=bu(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+K+`
`+Me+`
`+Ee)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Y===""||ce==="")&&(_e=!1);_e&&(N.diagnostics={runnable:Q,programLog:K,vertexShader:{log:Y,prefix:g},fragmentShader:{log:ce,prefix:m}})}i.deleteShader(S),i.deleteShader(E),F=new jo(i,_),T=Mx(i,_)}let F;this.getUniforms=function(){return F===void 0&&A(this),F};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,fx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}let Dx=0;class Nx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ux(e),t.set(e,n)),n}}class Ux{constructor(e){this.id=Dx++,this.code=e,this.usedTimes=0}}function Fx(s,e,t,n,i,r,o){const a=new wf,c=new Nx,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,b,N,k,X){const J=k.fog,K=X.geometry,Y=T.isMeshStandardMaterial?k.environment:null,ce=(T.isMeshStandardMaterial?t:e).get(T.envMap||Y),Q=ce&&ce.mapping===da?ce.image.height:null,_e=p[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const Me=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ee=Me!==void 0?Me.length:0;let Ve=0;K.morphAttributes.position!==void 0&&(Ve=1),K.morphAttributes.normal!==void 0&&(Ve=2),K.morphAttributes.color!==void 0&&(Ve=3);let tt,ft,at,ne;if(_e){const ke=$n[_e];tt=ke.vertexShader,ft=ke.fragmentShader}else tt=T.vertexShader,ft=T.fragmentShader,c.update(T),at=c.getVertexShaderID(T),ne=c.getFragmentShaderID(T);const oe=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),Ne=X.isInstancedMesh===!0,Ie=X.isBatchedMesh===!0,We=!!T.map,vt=!!T.matcap,D=!!ce,le=!!T.aoMap,re=!!T.lightMap,te=!!T.bumpMap,ie=!!T.normalMap,ge=!!T.displacementMap,fe=!!T.emissiveMap,ue=!!T.metalnessMap,je=!!T.roughnessMap,Ye=T.anisotropy>0,C=T.clearcoat>0,y=T.dispersion>0,G=T.iridescence>0,q=T.sheen>0,se=T.transmission>0,j=Ye&&!!T.anisotropyMap,Re=C&&!!T.clearcoatMap,me=C&&!!T.clearcoatNormalMap,Ce=C&&!!T.clearcoatRoughnessMap,Pe=G&&!!T.iridescenceMap,de=G&&!!T.iridescenceThicknessMap,xe=q&&!!T.sheenColorMap,Oe=q&&!!T.sheenRoughnessMap,Ue=!!T.specularMap,ve=!!T.specularColorMap,Xe=!!T.specularIntensityMap,z=se&&!!T.transmissionMap,R=se&&!!T.thicknessMap,O=!!T.gradientMap,B=!!T.alphaMap,U=T.alphaTest>0,L=!!T.alphaHash,W=!!T.extensions;let he=Fi;T.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(he=s.toneMapping);const Te={shaderID:_e,shaderType:T.type,shaderName:T.name,vertexShader:tt,fragmentShader:ft,defines:T.defines,customVertexShaderID:at,customFragmentShaderID:ne,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Ie,batchingColor:Ie&&X._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&X.instanceColor!==null,instancingMorph:Ne&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:un,alphaToCoverage:!!T.alphaToCoverage,map:We,matcap:vt,envMap:D,envMapMode:D&&ce.mapping,envMapCubeUVHeight:Q,aoMap:le,lightMap:re,bumpMap:te,normalMap:ie,displacementMap:d&&ge,emissiveMap:fe,normalMapObjectSpace:ie&&T.normalMapType===cp,normalMapTangentSpace:ie&&T.normalMapType===Mf,metalnessMap:ue,roughnessMap:je,anisotropy:Ye,anisotropyMap:j,clearcoat:C,clearcoatMap:Re,clearcoatNormalMap:me,clearcoatRoughnessMap:Ce,dispersion:y,iridescence:G,iridescenceMap:Pe,iridescenceThicknessMap:de,sheen:q,sheenColorMap:xe,sheenRoughnessMap:Oe,specularMap:Ue,specularColorMap:ve,specularIntensityMap:Xe,transmission:se,transmissionMap:z,thicknessMap:R,gradientMap:O,opaque:T.transparent===!1&&T.blending===rs&&T.alphaToCoverage===!1,alphaMap:B,alphaTest:U,alphaHash:L,combine:T.combine,mapUv:We&&_(T.map.channel),aoMapUv:le&&_(T.aoMap.channel),lightMapUv:re&&_(T.lightMap.channel),bumpMapUv:te&&_(T.bumpMap.channel),normalMapUv:ie&&_(T.normalMap.channel),displacementMapUv:ge&&_(T.displacementMap.channel),emissiveMapUv:fe&&_(T.emissiveMap.channel),metalnessMapUv:ue&&_(T.metalnessMap.channel),roughnessMapUv:je&&_(T.roughnessMap.channel),anisotropyMapUv:j&&_(T.anisotropyMap.channel),clearcoatMapUv:Re&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:me&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(T.sheenRoughnessMap.channel),specularMapUv:Ue&&_(T.specularMap.channel),specularColorMapUv:ve&&_(T.specularColorMap.channel),specularIntensityMapUv:Xe&&_(T.specularIntensityMap.channel),transmissionMapUv:z&&_(T.transmissionMap.channel),thicknessMapUv:R&&_(T.thicknessMap.channel),alphaMapUv:B&&_(T.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ie||Ye),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!K.attributes.uv&&(We||B),fog:!!J,useFog:T.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:X.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ve,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:We&&T.map.isVideoTexture===!0&&ut.getTransfer(T.map.colorSpace)===yt,decodeVideoTextureEmissive:fe&&T.emissiveMap.isVideoTexture===!0&&ut.getTransfer(T.emissiveMap.colorSpace)===yt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===nn,flipSided:T.side===Jt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:W&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(W&&T.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function m(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const N in T.defines)b.push(N),b.push(T.defines[N]);return T.isRawShaderMaterial===!1&&(M(b,T),x(b,T),b.push(s.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function M(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function x(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){const b=p[T.type];let N;if(b){const k=$n[b];N=Wr.clone(k.uniforms)}else N=T.uniforms;return N}function S(T,b){let N;for(let k=0,X=h.length;k<X;k++){const J=h[k];if(J.cacheKey===b){N=J,++N.usedTimes;break}}return N===void 0&&(N=new Lx(s,b,T,r),h.push(N)),N}function E(T){if(--T.usedTimes===0){const b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function A(T){c.remove(T)}function F(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:S,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:F}}function Ox(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Bx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ru(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Cu(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,p,_,g){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function a(u,d,f,p,_,g){const m=o(u,d,f,p,_,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function c(u,d,f,p,_,g){const m=o(u,d,f,p,_,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||Bx),n.length>1&&n.sort(d||Ru),i.length>1&&i.sort(d||Ru)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function zx(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Cu,s.set(n,[o])):i>=r.length?(o=new Cu,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function kx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new De};break;case"SpotLight":t={position:new I,direction:new I,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Hx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Vx=0;function Gx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Wx(s){const e=new kx,t=Hx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,r=new ze,o=new ze;function a(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,M=0,x=0,v=0,S=0,E=0,A=0;l.sort(Gx);for(let T=0,b=l.length;T<b;T++){const N=l[T],k=N.color,X=N.intensity,J=N.distance,K=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=k.r*X,u+=k.g*X,d+=k.b*X;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(N.sh.coefficients[Y],X);A++}else if(N.isDirectionalLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ce=N.shadow,Q=t.get(N);Q.shadowIntensity=ce.intensity,Q.shadowBias=ce.bias,Q.shadowNormalBias=ce.normalBias,Q.shadowRadius=ce.radius,Q.shadowMapSize=ce.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=N.shadow.matrix,M++}n.directional[f]=Y,f++}else if(N.isSpotLight){const Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(k).multiplyScalar(X),Y.distance=J,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[_]=Y;const ce=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,ce.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[_]=ce.matrix,N.castShadow){const Q=t.get(N);Q.shadowIntensity=ce.intensity,Q.shadowBias=ce.bias,Q.shadowNormalBias=ce.normalBias,Q.shadowRadius=ce.radius,Q.shadowMapSize=ce.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=K,v++}_++}else if(N.isRectAreaLight){const Y=e.get(N);Y.color.copy(k).multiplyScalar(X),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=Y,g++}else if(N.isPointLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){const ce=N.shadow,Q=t.get(N);Q.shadowIntensity=ce.intensity,Q.shadowBias=ce.bias,Q.shadowNormalBias=ce.normalBias,Q.shadowRadius=ce.radius,Q.shadowMapSize=ce.mapSize,Q.shadowCameraNear=ce.camera.near,Q.shadowCameraFar=ce.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=N.shadow.matrix,x++}n.point[p]=Y,p++}else if(N.isHemisphereLight){const Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar(X),Y.groundColor.copy(N.groundColor).multiplyScalar(X),n.hemi[m]=Y,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const F=n.hash;(F.directionalLength!==f||F.pointLength!==p||F.spotLength!==_||F.rectAreaLength!==g||F.hemiLength!==m||F.numDirectionalShadows!==M||F.numPointShadows!==x||F.numSpotShadows!==v||F.numSpotMaps!==S||F.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,F.directionalLength=f,F.pointLength=p,F.spotLength=_,F.rectAreaLength=g,F.hemiLength=m,F.numDirectionalShadows=M,F.numPointShadows=x,F.numSpotShadows=v,F.numSpotMaps=S,F.numLightProbes=A,n.version=Vx++)}function c(l,h){let u=0,d=0,f=0,p=0,_=0;const g=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const x=l[m];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Pu(s){const e=new Wx(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Xx(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Pu(s),e.set(i,[a])):r>=o.length?(a=new Pu(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jx=`uniform sampler2D shadow_pass;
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
}`;function Yx(s,e,t){let n=new ql;const i=new ae,r=new ae,o=new gt,a=new qm({depthPacking:ap}),c=new jm,l={},h=t.maxTextureSize,u={[ii]:Jt,[Jt]:ii,[nn]:nn},d=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:qx,fragmentShader:jx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new pt;p.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ot(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tf;let m=this.type;this.render=function(E,A,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const T=s.getRenderTarget(),b=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),k=s.state;k.setBlending(xi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const X=m!==pi&&this.type===pi,J=m===pi&&this.type!==pi;for(let K=0,Y=E.length;K<Y;K++){const ce=E[K],Q=ce.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);const _e=Q.getFrameExtents();if(i.multiply(_e),r.copy(Q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/_e.x),i.x=r.x*_e.x,Q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/_e.y),i.y=r.y*_e.y,Q.mapSize.y=r.y)),Q.map===null||X===!0||J===!0){const Ee=this.type!==pi?{minFilter:hn,magFilter:hn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new On(i.x,i.y,Ee),Q.map.texture.name=ce.name+".shadowMap",Q.camera.updateProjectionMatrix()}s.setRenderTarget(Q.map),s.clear();const Me=Q.getViewportCount();for(let Ee=0;Ee<Me;Ee++){const Ve=Q.getViewport(Ee);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),k.viewport(o),Q.updateMatrices(ce,Ee),n=Q.getFrustum(),v(A,F,Q.camera,ce,this.type)}Q.isPointLightShadow!==!0&&this.type===pi&&M(Q,F),Q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(T,b,N)};function M(E,A){const F=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new On(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,F,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,F,f,_,null)}function x(E,A,F,T){let b=null;const N=F.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)b=N;else if(b=F.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const k=b.uuid,X=A.uuid;let J=l[k];J===void 0&&(J={},l[k]=J);let K=J[X];K===void 0&&(K=b.clone(),J[X]=K,A.addEventListener("dispose",S)),b=K}if(b.visible=A.visible,b.wireframe=A.wireframe,T===pi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=s.properties.get(b);k.light=F}return b}function v(E,A,F,T,b){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===pi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld);const X=e.update(E),J=E.material;if(Array.isArray(J)){const K=X.groups;for(let Y=0,ce=K.length;Y<ce;Y++){const Q=K[Y],_e=J[Q.materialIndex];if(_e&&_e.visible){const Me=x(E,_e,T,b);E.onBeforeShadow(s,E,A,F,X,Me,Q),s.renderBufferDirect(F,null,X,Me,E,Q),E.onAfterShadow(s,E,A,F,X,Me,Q)}}}else if(J.visible){const K=x(E,J,T,b);E.onBeforeShadow(s,E,A,F,X,K,null),s.renderBufferDirect(F,null,X,K,E,null),E.onAfterShadow(s,E,A,F,X,K,null)}}const k=E.children;for(let X=0,J=k.length;X<J;X++)v(k[X],A,F,T,b)}function S(E){E.target.removeEventListener("dispose",S);for(const F in l){const T=l[F],b=E.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const Kx={[Rc]:Cc,[Pc]:Dc,[Ic]:Nc,[qs]:Lc,[Cc]:Rc,[Dc]:Pc,[Nc]:Ic,[Lc]:qs};function Zx(s,e){function t(){let z=!1;const R=new gt;let O=null;const B=new gt(0,0,0,0);return{setMask:function(U){O!==U&&!z&&(s.colorMask(U,U,U,U),O=U)},setLocked:function(U){z=U},setClear:function(U,L,W,he,Te){Te===!0&&(U*=he,L*=he,W*=he),R.set(U,L,W,he),B.equals(R)===!1&&(s.clearColor(U,L,W,he),B.copy(R))},reset:function(){z=!1,O=null,B.set(-1,0,0,0)}}}function n(){let z=!1,R=!1,O=null,B=null,U=null;return{setReversed:function(L){if(R!==L){const W=e.get("EXT_clip_control");L?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),R=L;const he=U;U=null,this.setClear(he)}},getReversed:function(){return R},setTest:function(L){L?oe(s.DEPTH_TEST):be(s.DEPTH_TEST)},setMask:function(L){O!==L&&!z&&(s.depthMask(L),O=L)},setFunc:function(L){if(R&&(L=Kx[L]),B!==L){switch(L){case Rc:s.depthFunc(s.NEVER);break;case Cc:s.depthFunc(s.ALWAYS);break;case Pc:s.depthFunc(s.LESS);break;case qs:s.depthFunc(s.LEQUAL);break;case Ic:s.depthFunc(s.EQUAL);break;case Lc:s.depthFunc(s.GEQUAL);break;case Dc:s.depthFunc(s.GREATER);break;case Nc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}B=L}},setLocked:function(L){z=L},setClear:function(L){U!==L&&(R&&(L=1-L),s.clearDepth(L),U=L)},reset:function(){z=!1,O=null,B=null,U=null,R=!1}}}function i(){let z=!1,R=null,O=null,B=null,U=null,L=null,W=null,he=null,Te=null;return{setTest:function(ke){z||(ke?oe(s.STENCIL_TEST):be(s.STENCIL_TEST))},setMask:function(ke){R!==ke&&!z&&(s.stencilMask(ke),R=ke)},setFunc:function(ke,Ze,Qe){(O!==ke||B!==Ze||U!==Qe)&&(s.stencilFunc(ke,Ze,Qe),O=ke,B=Ze,U=Qe)},setOp:function(ke,Ze,Qe){(L!==ke||W!==Ze||he!==Qe)&&(s.stencilOp(ke,Ze,Qe),L=ke,W=Ze,he=Qe)},setLocked:function(ke){z=ke},setClear:function(ke){Te!==ke&&(s.clearStencil(ke),Te=ke)},reset:function(){z=!1,R=null,O=null,B=null,U=null,L=null,W=null,he=null,Te=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,M=null,x=null,v=null,S=null,E=null,A=new De(0,0,0),F=0,T=!1,b=null,N=null,k=null,X=null,J=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ce=0;const Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=ce>=1):Q.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=ce>=2);let _e=null,Me={};const Ee=s.getParameter(s.SCISSOR_BOX),Ve=s.getParameter(s.VIEWPORT),tt=new gt().fromArray(Ee),ft=new gt().fromArray(Ve);function at(z,R,O,B){const U=new Uint8Array(4),L=s.createTexture();s.bindTexture(z,L),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let W=0;W<O;W++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(R,0,s.RGBA,1,1,B,0,s.RGBA,s.UNSIGNED_BYTE,U):s.texImage2D(R+W,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,U);return L}const ne={};ne[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),ne[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ne[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(s.DEPTH_TEST),o.setFunc(qs),te(!1),ie(lh),oe(s.CULL_FACE),le(xi);function oe(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function be(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function Ne(z,R){return u[z]!==R?(s.bindFramebuffer(z,R),u[z]=R,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=R),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=R),!0):!1}function Ie(z,R){let O=f,B=!1;if(z){O=d.get(R),O===void 0&&(O=[],d.set(R,O));const U=z.textures;if(O.length!==U.length||O[0]!==s.COLOR_ATTACHMENT0){for(let L=0,W=U.length;L<W;L++)O[L]=s.COLOR_ATTACHMENT0+L;O.length=U.length,B=!0}}else O[0]!==s.BACK&&(O[0]=s.BACK,B=!0);B&&s.drawBuffers(O)}function We(z){return p!==z?(s.useProgram(z),p=z,!0):!1}const vt={[ns]:s.FUNC_ADD,[Bd]:s.FUNC_SUBTRACT,[zd]:s.FUNC_REVERSE_SUBTRACT};vt[kd]=s.MIN,vt[Hd]=s.MAX;const D={[Vd]:s.ZERO,[Gd]:s.ONE,[Wd]:s.SRC_COLOR,[Ec]:s.SRC_ALPHA,[Zd]:s.SRC_ALPHA_SATURATE,[Yd]:s.DST_COLOR,[qd]:s.DST_ALPHA,[Xd]:s.ONE_MINUS_SRC_COLOR,[Ac]:s.ONE_MINUS_SRC_ALPHA,[Kd]:s.ONE_MINUS_DST_COLOR,[jd]:s.ONE_MINUS_DST_ALPHA,[Jd]:s.CONSTANT_COLOR,[$d]:s.ONE_MINUS_CONSTANT_COLOR,[Qd]:s.CONSTANT_ALPHA,[ep]:s.ONE_MINUS_CONSTANT_ALPHA};function le(z,R,O,B,U,L,W,he,Te,ke){if(z===xi){_===!0&&(be(s.BLEND),_=!1);return}if(_===!1&&(oe(s.BLEND),_=!0),z!==Od){if(z!==g||ke!==T){if((m!==ns||v!==ns)&&(s.blendEquation(s.FUNC_ADD),m=ns,v=ns),ke)switch(z){case rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oi:s.blendFunc(s.ONE,s.ONE);break;case hh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case uh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,x=null,S=null,E=null,A.set(0,0,0),F=0,g=z,T=ke}return}U=U||R,L=L||O,W=W||B,(R!==m||U!==v)&&(s.blendEquationSeparate(vt[R],vt[U]),m=R,v=U),(O!==M||B!==x||L!==S||W!==E)&&(s.blendFuncSeparate(D[O],D[B],D[L],D[W]),M=O,x=B,S=L,E=W),(he.equals(A)===!1||Te!==F)&&(s.blendColor(he.r,he.g,he.b,Te),A.copy(he),F=Te),g=z,T=!1}function re(z,R){z.side===nn?be(s.CULL_FACE):oe(s.CULL_FACE);let O=z.side===Jt;R&&(O=!O),te(O),z.blending===rs&&z.transparent===!1?le(xi):le(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const B=z.stencilWrite;a.setTest(B),B&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),fe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):be(s.SAMPLE_ALPHA_TO_COVERAGE)}function te(z){b!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),b=z)}function ie(z){z!==Ud?(oe(s.CULL_FACE),z!==N&&(z===lh?s.cullFace(s.BACK):z===Fd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):be(s.CULL_FACE),N=z}function ge(z){z!==k&&(Y&&s.lineWidth(z),k=z)}function fe(z,R,O){z?(oe(s.POLYGON_OFFSET_FILL),(X!==R||J!==O)&&(s.polygonOffset(R,O),X=R,J=O)):be(s.POLYGON_OFFSET_FILL)}function ue(z){z?oe(s.SCISSOR_TEST):be(s.SCISSOR_TEST)}function je(z){z===void 0&&(z=s.TEXTURE0+K-1),_e!==z&&(s.activeTexture(z),_e=z)}function Ye(z,R,O){O===void 0&&(_e===null?O=s.TEXTURE0+K-1:O=_e);let B=Me[O];B===void 0&&(B={type:void 0,texture:void 0},Me[O]=B),(B.type!==z||B.texture!==R)&&(_e!==O&&(s.activeTexture(O),_e=O),s.bindTexture(z,R||ne[z]),B.type=z,B.texture=R)}function C(){const z=Me[_e];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(z){tt.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),tt.copy(z))}function Oe(z){ft.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),ft.copy(z))}function Ue(z,R){let O=l.get(R);O===void 0&&(O=new WeakMap,l.set(R,O));let B=O.get(z);B===void 0&&(B=s.getUniformBlockIndex(R,z.name),O.set(z,B))}function ve(z,R){const B=l.get(R).get(z);c.get(R)!==B&&(s.uniformBlockBinding(R,B,z.__bindingPointIndex),c.set(R,B))}function Xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},_e=null,Me={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,M=null,x=null,v=null,S=null,E=null,A=new De(0,0,0),F=0,T=!1,b=null,N=null,k=null,X=null,J=null,tt.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:be,bindFramebuffer:Ne,drawBuffers:Ie,useProgram:We,setBlending:le,setMaterial:re,setFlipSided:te,setCullFace:ie,setLineWidth:ge,setPolygonOffset:fe,setScissorTest:ue,activeTexture:je,bindTexture:Ye,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:G,texImage2D:Pe,texImage3D:de,updateUBOMapping:Ue,uniformBlockBinding:ve,texStorage2D:me,texStorage3D:Ce,texSubImage2D:q,texSubImage3D:se,compressedTexSubImage2D:j,compressedTexSubImage3D:Re,scissor:xe,viewport:Oe,reset:Xe}}function Jx(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,y){return f?new OffscreenCanvas(C,y):Vr("canvas")}function _(C,y,G){let q=1;const se=Ye(C);if((se.width>G||se.height>G)&&(q=G/Math.max(se.width,se.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(q*se.width),Re=Math.floor(q*se.height);u===void 0&&(u=p(j,Re));const me=y?p(j,Re):u;return me.width=j,me.height=Re,me.getContext("2d").drawImage(C,0,0,j,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+j+"x"+Re+")."),me}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){s.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,y,G,q,se=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=y;if(y===s.RED&&(G===s.FLOAT&&(j=s.R32F),G===s.HALF_FLOAT&&(j=s.R16F),G===s.UNSIGNED_BYTE&&(j=s.R8)),y===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.R8UI),G===s.UNSIGNED_SHORT&&(j=s.R16UI),G===s.UNSIGNED_INT&&(j=s.R32UI),G===s.BYTE&&(j=s.R8I),G===s.SHORT&&(j=s.R16I),G===s.INT&&(j=s.R32I)),y===s.RG&&(G===s.FLOAT&&(j=s.RG32F),G===s.HALF_FLOAT&&(j=s.RG16F),G===s.UNSIGNED_BYTE&&(j=s.RG8)),y===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RG8UI),G===s.UNSIGNED_SHORT&&(j=s.RG16UI),G===s.UNSIGNED_INT&&(j=s.RG32UI),G===s.BYTE&&(j=s.RG8I),G===s.SHORT&&(j=s.RG16I),G===s.INT&&(j=s.RG32I)),y===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGB8UI),G===s.UNSIGNED_SHORT&&(j=s.RGB16UI),G===s.UNSIGNED_INT&&(j=s.RGB32UI),G===s.BYTE&&(j=s.RGB8I),G===s.SHORT&&(j=s.RGB16I),G===s.INT&&(j=s.RGB32I)),y===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),G===s.UNSIGNED_INT&&(j=s.RGBA32UI),G===s.BYTE&&(j=s.RGBA8I),G===s.SHORT&&(j=s.RGBA16I),G===s.INT&&(j=s.RGBA32I)),y===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),y===s.RGBA){const Re=se?ea:ut.getTransfer(q);G===s.FLOAT&&(j=s.RGBA32F),G===s.HALF_FLOAT&&(j=s.RGBA16F),G===s.UNSIGNED_BYTE&&(j=Re===yt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(C,y){let G;return C?y===null||y===as||y===Or?G=s.DEPTH24_STENCIL8:y===Wn?G=s.DEPTH32F_STENCIL8:y===Fr&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===as||y===Or?G=s.DEPTH_COMPONENT24:y===Wn?G=s.DEPTH_COMPONENT32F:y===Fr&&(G=s.DEPTH_COMPONENT16),G}function S(C,y){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==bn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function E(C){const y=C.target;y.removeEventListener("dispose",E),F(y),y.isVideoTexture&&h.delete(y)}function A(C){const y=C.target;y.removeEventListener("dispose",A),b(y)}function F(C){const y=n.get(C);if(y.__webglInit===void 0)return;const G=C.source,q=d.get(G);if(q){const se=q[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(C),Object.keys(q).length===0&&d.delete(G)}n.remove(C)}function T(C){const y=n.get(C);s.deleteTexture(y.__webglTexture);const G=C.source,q=d.get(G);delete q[y.__cacheKey],o.memory.textures--}function b(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let se=0;se<y.__webglFramebuffer[q].length;se++)s.deleteFramebuffer(y.__webglFramebuffer[q][se]);else s.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)s.deleteFramebuffer(y.__webglFramebuffer[q]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=C.textures;for(let q=0,se=G.length;q<se;q++){const j=n.get(G[q]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[q])}n.remove(C)}let N=0;function k(){N=0}function X(){const C=N;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),N+=1,C}function J(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function K(C,y){const G=n.get(C);if(C.isVideoTexture&&ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,C,y);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+y)}function Y(C,y){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ne(G,C,y);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+y)}function ce(C,y){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ne(G,C,y);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+y)}function Q(C,y){const G=n.get(C);if(C.version>0&&G.__version!==C.version){oe(G,C,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+y)}const _e={[Bi]:s.REPEAT,[Ui]:s.CLAMP_TO_EDGE,[Qo]:s.MIRRORED_REPEAT},Me={[hn]:s.NEAREST,[ff]:s.NEAREST_MIPMAP_NEAREST,[Tr]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[Ho]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},Ee={[lp]:s.NEVER,[mp]:s.ALWAYS,[hp]:s.LESS,[Sf]:s.LEQUAL,[up]:s.EQUAL,[pp]:s.GEQUAL,[fp]:s.GREATER,[dp]:s.NOTEQUAL};function Ve(C,y){if(y.type===Wn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===bn||y.magFilter===Ho||y.magFilter===Tr||y.magFilter===Qn||y.minFilter===bn||y.minFilter===Ho||y.minFilter===Tr||y.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,_e[y.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,_e[y.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,_e[y.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Me[y.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Me[y.minFilter]),y.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ee[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===hn||y.minFilter!==Tr&&y.minFilter!==Qn||y.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function tt(C,y){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",E));const q=y.source;let se=d.get(q);se===void 0&&(se={},d.set(q,se));const j=J(y);if(j!==C.__cacheKey){se[j]===void 0&&(se[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),se[j].usedTimes++;const Re=se[C.__cacheKey];Re!==void 0&&(se[C.__cacheKey].usedTimes--,Re.usedTimes===0&&T(y)),C.__cacheKey=j,C.__webglTexture=se[j].texture}return G}function ft(C,y,G){return Math.floor(Math.floor(C/G)/y)}function at(C,y,G,q){const j=C.updateRanges;if(j.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,G,q,y.data);else{j.sort((de,xe)=>de.start-xe.start);let Re=0;for(let de=1;de<j.length;de++){const xe=j[Re],Oe=j[de],Ue=xe.start+xe.count,ve=ft(Oe.start,y.width,4),Xe=ft(xe.start,y.width,4);Oe.start<=Ue+1&&ve===Xe&&ft(Oe.start+Oe.count-1,y.width,4)===ve?xe.count=Math.max(xe.count,Oe.start+Oe.count-xe.start):(++Re,j[Re]=Oe)}j.length=Re+1;const me=s.getParameter(s.UNPACK_ROW_LENGTH),Ce=s.getParameter(s.UNPACK_SKIP_PIXELS),Pe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let de=0,xe=j.length;de<xe;de++){const Oe=j[de],Ue=Math.floor(Oe.start/4),ve=Math.ceil(Oe.count/4),Xe=Ue%y.width,z=Math.floor(Ue/y.width),R=ve,O=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Xe),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),t.texSubImage2D(s.TEXTURE_2D,0,Xe,z,R,O,G,q,y.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,me),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),s.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function ne(C,y,G){let q=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=s.TEXTURE_3D);const se=tt(C,y),j=y.source;t.bindTexture(q,C.__webglTexture,s.TEXTURE0+G);const Re=n.get(j);if(j.version!==Re.__version||se===!0){t.activeTexture(s.TEXTURE0+G);const me=ut.getPrimaries(ut.workingColorSpace),Ce=y.colorSpace===Ni?null:ut.getPrimaries(y.colorSpace),Pe=y.colorSpace===Ni||me===Ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let de=_(y.image,!1,i.maxTextureSize);de=je(y,de);const xe=r.convert(y.format,y.colorSpace),Oe=r.convert(y.type);let Ue=x(y.internalFormat,xe,Oe,y.colorSpace,y.isVideoTexture);Ve(q,y);let ve;const Xe=y.mipmaps,z=y.isVideoTexture!==!0,R=Re.__version===void 0||se===!0,O=j.dataReady,B=S(y,de);if(y.isDepthTexture)Ue=v(y.format===zr,y.type),R&&(z?t.texStorage2D(s.TEXTURE_2D,1,Ue,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,Ue,de.width,de.height,0,xe,Oe,null));else if(y.isDataTexture)if(Xe.length>0){z&&R&&t.texStorage2D(s.TEXTURE_2D,B,Ue,Xe[0].width,Xe[0].height);for(let U=0,L=Xe.length;U<L;U++)ve=Xe[U],z?O&&t.texSubImage2D(s.TEXTURE_2D,U,0,0,ve.width,ve.height,xe,Oe,ve.data):t.texImage2D(s.TEXTURE_2D,U,Ue,ve.width,ve.height,0,xe,Oe,ve.data);y.generateMipmaps=!1}else z?(R&&t.texStorage2D(s.TEXTURE_2D,B,Ue,de.width,de.height),O&&at(y,de,xe,Oe)):t.texImage2D(s.TEXTURE_2D,0,Ue,de.width,de.height,0,xe,Oe,de.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){z&&R&&t.texStorage3D(s.TEXTURE_2D_ARRAY,B,Ue,Xe[0].width,Xe[0].height,de.depth);for(let U=0,L=Xe.length;U<L;U++)if(ve=Xe[U],y.format!==Nn)if(xe!==null)if(z){if(O)if(y.layerUpdates.size>0){const W=au(ve.width,ve.height,y.format,y.type);for(const he of y.layerUpdates){const Te=ve.data.subarray(he*W/ve.data.BYTES_PER_ELEMENT,(he+1)*W/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,U,0,0,he,ve.width,ve.height,1,xe,Te)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,U,0,0,0,ve.width,ve.height,de.depth,xe,ve.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,U,Ue,ve.width,ve.height,de.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,U,0,0,0,ve.width,ve.height,de.depth,xe,Oe,ve.data):t.texImage3D(s.TEXTURE_2D_ARRAY,U,Ue,ve.width,ve.height,de.depth,0,xe,Oe,ve.data)}else{z&&R&&t.texStorage2D(s.TEXTURE_2D,B,Ue,Xe[0].width,Xe[0].height);for(let U=0,L=Xe.length;U<L;U++)ve=Xe[U],y.format!==Nn?xe!==null?z?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,U,0,0,ve.width,ve.height,xe,ve.data):t.compressedTexImage2D(s.TEXTURE_2D,U,Ue,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?O&&t.texSubImage2D(s.TEXTURE_2D,U,0,0,ve.width,ve.height,xe,Oe,ve.data):t.texImage2D(s.TEXTURE_2D,U,Ue,ve.width,ve.height,0,xe,Oe,ve.data)}else if(y.isDataArrayTexture)if(z){if(R&&t.texStorage3D(s.TEXTURE_2D_ARRAY,B,Ue,de.width,de.height,de.depth),O)if(y.layerUpdates.size>0){const U=au(de.width,de.height,y.format,y.type);for(const L of y.layerUpdates){const W=de.data.subarray(L*U/de.data.BYTES_PER_ELEMENT,(L+1)*U/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,L,de.width,de.height,1,xe,Oe,W)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,xe,Oe,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ue,de.width,de.height,de.depth,0,xe,Oe,de.data);else if(y.isData3DTexture)z?(R&&t.texStorage3D(s.TEXTURE_3D,B,Ue,de.width,de.height,de.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,xe,Oe,de.data)):t.texImage3D(s.TEXTURE_3D,0,Ue,de.width,de.height,de.depth,0,xe,Oe,de.data);else if(y.isFramebufferTexture){if(R)if(z)t.texStorage2D(s.TEXTURE_2D,B,Ue,de.width,de.height);else{let U=de.width,L=de.height;for(let W=0;W<B;W++)t.texImage2D(s.TEXTURE_2D,W,Ue,U,L,0,xe,Oe,null),U>>=1,L>>=1}}else if(Xe.length>0){if(z&&R){const U=Ye(Xe[0]);t.texStorage2D(s.TEXTURE_2D,B,Ue,U.width,U.height)}for(let U=0,L=Xe.length;U<L;U++)ve=Xe[U],z?O&&t.texSubImage2D(s.TEXTURE_2D,U,0,0,xe,Oe,ve):t.texImage2D(s.TEXTURE_2D,U,Ue,xe,Oe,ve);y.generateMipmaps=!1}else if(z){if(R){const U=Ye(de);t.texStorage2D(s.TEXTURE_2D,B,Ue,U.width,U.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,Oe,de)}else t.texImage2D(s.TEXTURE_2D,0,Ue,xe,Oe,de);g(y)&&m(q),Re.__version=j.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function oe(C,y,G){if(y.image.length!==6)return;const q=tt(C,y),se=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);const j=n.get(se);if(se.version!==j.__version||q===!0){t.activeTexture(s.TEXTURE0+G);const Re=ut.getPrimaries(ut.workingColorSpace),me=y.colorSpace===Ni?null:ut.getPrimaries(y.colorSpace),Ce=y.colorSpace===Ni||Re===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=y.isCompressedTexture||y.image[0].isCompressedTexture,de=y.image[0]&&y.image[0].isDataTexture,xe=[];for(let L=0;L<6;L++)!Pe&&!de?xe[L]=_(y.image[L],!0,i.maxCubemapSize):xe[L]=de?y.image[L].image:y.image[L],xe[L]=je(y,xe[L]);const Oe=xe[0],Ue=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),Xe=x(y.internalFormat,Ue,ve,y.colorSpace),z=y.isVideoTexture!==!0,R=j.__version===void 0||q===!0,O=se.dataReady;let B=S(y,Oe);Ve(s.TEXTURE_CUBE_MAP,y);let U;if(Pe){z&&R&&t.texStorage2D(s.TEXTURE_CUBE_MAP,B,Xe,Oe.width,Oe.height);for(let L=0;L<6;L++){U=xe[L].mipmaps;for(let W=0;W<U.length;W++){const he=U[W];y.format!==Nn?Ue!==null?z?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,W,0,0,he.width,he.height,Ue,he.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,W,Xe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,W,0,0,he.width,he.height,Ue,ve,he.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,W,Xe,he.width,he.height,0,Ue,ve,he.data)}}}else{if(U=y.mipmaps,z&&R){U.length>0&&B++;const L=Ye(xe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,B,Xe,L.width,L.height)}for(let L=0;L<6;L++)if(de){z?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,xe[L].width,xe[L].height,Ue,ve,xe[L].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Xe,xe[L].width,xe[L].height,0,Ue,ve,xe[L].data);for(let W=0;W<U.length;W++){const Te=U[W].image[L].image;z?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,W+1,0,0,Te.width,Te.height,Ue,ve,Te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,W+1,Xe,Te.width,Te.height,0,Ue,ve,Te.data)}}else{z?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,Ue,ve,xe[L]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Xe,Ue,ve,xe[L]);for(let W=0;W<U.length;W++){const he=U[W];z?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,W+1,0,0,Ue,ve,he.image[L]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,W+1,Xe,Ue,ve,he.image[L])}}}g(y)&&m(s.TEXTURE_CUBE_MAP),j.__version=se.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function be(C,y,G,q,se,j){const Re=r.convert(G.format,G.colorSpace),me=r.convert(G.type),Ce=x(G.internalFormat,Re,me,G.colorSpace),Pe=n.get(y),de=n.get(G);if(de.__renderTarget=y,!Pe.__hasExternalTextures){const xe=Math.max(1,y.width>>j),Oe=Math.max(1,y.height>>j);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,j,Ce,xe,Oe,y.depth,0,Re,me,null):t.texImage2D(se,j,Ce,xe,Oe,0,Re,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),fe(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,se,de.__webglTexture,0,ge(y)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,se,de.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(C,y,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),y.depthBuffer){const q=y.depthTexture,se=q&&q.isDepthTexture?q.type:null,j=v(y.stencilBuffer,se),Re=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=ge(y);fe(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,j,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,j,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,j,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,C)}else{const q=y.textures;for(let se=0;se<q.length;se++){const j=q[se],Re=r.convert(j.format,j.colorSpace),me=r.convert(j.type),Ce=x(j.internalFormat,Re,me,j.colorSpace),Pe=ge(y);G&&fe(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,Ce,y.width,y.height):fe(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,Ce,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const se=q.__webglTexture,j=ge(y);if(y.depthTexture.format===Br)fe(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(y.depthTexture.format===zr)fe(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function We(C){const y=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",se)};q.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=q}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const q=C.texture.mipmaps;q&&q.length>0?Ie(y.__webglFramebuffer[0],C):Ie(y.__webglFramebuffer,C)}else if(G){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=s.createRenderbuffer(),Ne(y.__webglDepthbuffer[q],C,!1);else{const se=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,j)}}else{const q=C.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ne(y.__webglDepthbuffer,C,!1);else{const se=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,j)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function vt(C,y,G){const q=n.get(C);y!==void 0&&be(q.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&We(C)}function D(C){const y=C.texture,G=n.get(C),q=n.get(y);C.addEventListener("dispose",A);const se=C.textures,j=C.isWebGLCubeRenderTarget===!0,Re=se.length>1;if(Re||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=y.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let me=0;me<6;me++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[me]=[];for(let Ce=0;Ce<y.mipmaps.length;Ce++)G.__webglFramebuffer[me][Ce]=s.createFramebuffer()}else G.__webglFramebuffer[me]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let me=0;me<y.mipmaps.length;me++)G.__webglFramebuffer[me]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Re)for(let me=0,Ce=se.length;me<Ce;me++){const Pe=n.get(se[me]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&fe(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let me=0;me<se.length;me++){const Ce=se[me];G.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[me]);const Pe=r.convert(Ce.format,Ce.colorSpace),de=r.convert(Ce.type),xe=x(Ce.internalFormat,Pe,de,Ce.colorSpace,C.isXRRenderTarget===!0),Oe=ge(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,xe,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,G.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Ne(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Ve(s.TEXTURE_CUBE_MAP,y);for(let me=0;me<6;me++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)be(G.__webglFramebuffer[me][Ce],C,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ce);else be(G.__webglFramebuffer[me],C,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(y)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let me=0,Ce=se.length;me<Ce;me++){const Pe=se[me],de=n.get(Pe);let xe=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xe=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(xe,de.__webglTexture),Ve(xe,Pe),be(G.__webglFramebuffer,C,Pe,s.COLOR_ATTACHMENT0+me,xe,0),g(Pe)&&m(xe)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,q.__webglTexture),Ve(me,y),y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)be(G.__webglFramebuffer[Ce],C,y,s.COLOR_ATTACHMENT0,me,Ce);else be(G.__webglFramebuffer,C,y,s.COLOR_ATTACHMENT0,me,0);g(y)&&m(me),t.unbindTexture()}C.depthBuffer&&We(C)}function le(C){const y=C.textures;for(let G=0,q=y.length;G<q;G++){const se=y[G];if(g(se)){const j=M(C),Re=n.get(se).__webglTexture;t.bindTexture(j,Re),m(j),t.unbindTexture()}}}const re=[],te=[];function ie(C){if(C.samples>0){if(fe(C)===!1){const y=C.textures,G=C.width,q=C.height;let se=s.COLOR_BUFFER_BIT;const j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(C),me=y.length>1;if(me)for(let Pe=0;Pe<y.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Ce=C.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Pe=0;Pe<y.length;Pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const de=n.get(y[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,de,0)}s.blitFramebuffer(0,0,G,q,0,0,G,q,se,s.NEAREST),c===!0&&(re.length=0,te.length=0,re.push(s.COLOR_ATTACHMENT0+Pe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(re.push(j),te.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,te)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let Pe=0;Pe<y.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const de=n.get(y[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,de,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const y=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function ge(C){return Math.min(i.maxSamples,C.samples)}function fe(C){const y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ue(C){const y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function je(C,y){const G=C.colorSpace,q=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==un&&G!==Ni&&(ut.getTransfer(G)===yt?(q!==Nn||se!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function Ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=Y,this.setTexture3D=ce,this.setTextureCube=Q,this.rebindTextures=vt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=be,this.useMultisampledRTT=fe}function $x(s,e){function t(n,i=Ni){let r;const o=ut.getTransfer(i);if(n===si)return s.UNSIGNED_BYTE;if(n===Dl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===df)return s.BYTE;if(n===pf)return s.SHORT;if(n===Fr)return s.UNSIGNED_SHORT;if(n===Ll)return s.INT;if(n===as)return s.UNSIGNED_INT;if(n===Wn)return s.FLOAT;if(n===ni)return s.HALF_FLOAT;if(n===_f)return s.ALPHA;if(n===vf)return s.RGB;if(n===Nn)return s.RGBA;if(n===Br)return s.DEPTH_COMPONENT;if(n===zr)return s.DEPTH_STENCIL;if(n===Ul)return s.RED;if(n===Fl)return s.RED_INTEGER;if(n===xf)return s.RG;if(n===Ol)return s.RG_INTEGER;if(n===Bl)return s.RGBA_INTEGER;if(n===Vo||n===Go||n===Wo||n===Xo)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===Bc||n===zc||n===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Vc||n===Gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Vc)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===jc||n===Yc||n===Kc||n===Zc||n===Jc||n===$c||n===Qc||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===cl||n===ll||n===hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`;class ty{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Bf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new jt({vertexShader:Qx,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ny extends sr{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null;const _=typeof XRWebGLBinding<"u",g=new ty,m={},M=t.getContextAttributes();let x=null,v=null;const S=[],E=[],A=new ae;let F=null;const T=new tn;T.viewport=new gt;const b=new tn;b.viewport=new gt;const N=[T,b],k=new d0;let X=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let oe=S[ne];return oe===void 0&&(oe=new qa,S[ne]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ne){let oe=S[ne];return oe===void 0&&(oe=new qa,S[ne]=oe),oe.getGripSpace()},this.getHand=function(ne){let oe=S[ne];return oe===void 0&&(oe=new qa,S[ne]=oe),oe.getHandSpace()};function K(ne){const oe=E.indexOf(ne.inputSource);if(oe===-1)return;const be=S[oe];be!==void 0&&(be.update(ne.inputSource,ne.frame,l||o),be.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Y(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",ce);for(let ne=0;ne<S.length;ne++){const oe=E[ne];oe!==null&&(E[ne]=null,S[ne].disconnect(oe))}X=null,J=null,g.reset();for(const ne in m)delete m[ne];e.setRenderTarget(x),f=null,d=null,u=null,i=null,v=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",ce),M.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ne=null,Ie=null;M.depth&&(Ie=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=M.stencil?zr:Br,Ne=M.stencil?Or:as);const We={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new On(d.textureWidth,d.textureHeight,{format:Nn,type:si,depthTexture:new Of(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new On(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),at.setContext(i),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(ne){for(let oe=0;oe<ne.removed.length;oe++){const be=ne.removed[oe],Ne=E.indexOf(be);Ne>=0&&(E[Ne]=null,S[Ne].disconnect(be))}for(let oe=0;oe<ne.added.length;oe++){const be=ne.added[oe];let Ne=E.indexOf(be);if(Ne===-1){for(let We=0;We<S.length;We++)if(We>=E.length){E.push(be),Ne=We;break}else if(E[We]===null){E[We]=be,Ne=We;break}if(Ne===-1)break}const Ie=S[Ne];Ie&&Ie.connect(be)}}const Q=new I,_e=new I;function Me(ne,oe,be){Q.setFromMatrixPosition(oe.matrixWorld),_e.setFromMatrixPosition(be.matrixWorld);const Ne=Q.distanceTo(_e),Ie=oe.projectionMatrix.elements,We=be.projectionMatrix.elements,vt=Ie[14]/(Ie[10]-1),D=Ie[14]/(Ie[10]+1),le=(Ie[9]+1)/Ie[5],re=(Ie[9]-1)/Ie[5],te=(Ie[8]-1)/Ie[0],ie=(We[8]+1)/We[0],ge=vt*te,fe=vt*ie,ue=Ne/(-te+ie),je=ue*-te;if(oe.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(je),ne.translateZ(ue),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Ie[10]===-1)ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const Ye=vt+ue,C=D+ue,y=ge-je,G=fe+(Ne-je),q=le*D/C*Ye,se=re*D/C*Ye;ne.projectionMatrix.makePerspective(y,G,q,se,Ye,C),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function Ee(ne,oe){oe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(oe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let oe=ne.near,be=ne.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(be=g.depthFar)),k.near=b.near=T.near=oe,k.far=b.far=T.far=be,(X!==k.near||J!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),X=k.near,J=k.far),k.layers.mask=ne.layers.mask|6,T.layers.mask=k.layers.mask&3,b.layers.mask=k.layers.mask&5;const Ne=ne.parent,Ie=k.cameras;Ee(k,Ne);for(let We=0;We<Ie.length;We++)Ee(Ie[We],Ne);Ie.length===2?Me(k,T,b):k.projectionMatrix.copy(T.projectionMatrix),Ve(ne,k,Ne)};function Ve(ne,oe,be){be===null?ne.matrix.copy(oe.matrixWorld):(ne.matrix.copy(be.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(oe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Ks*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ne){c=ne,d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(ne){return m[ne]};let tt=null;function ft(ne,oe){if(h=oe.getViewerPose(l||o),p=oe,h!==null){const be=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ne=!1;be.length!==k.cameras.length&&(k.cameras.length=0,Ne=!0);for(let D=0;D<be.length;D++){const le=be[D];let re=null;if(f!==null)re=f.getViewport(le);else{const ie=u.getViewSubImage(d,le);re=ie.viewport,D===0&&(e.setRenderTargetTextures(v,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(v))}let te=N[D];te===void 0&&(te=new tn,te.layers.enable(D),te.viewport=new gt,N[D]=te),te.matrix.fromArray(le.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(le.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(re.x,re.y,re.width,re.height),D===0&&(k.matrix.copy(te.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ne===!0&&k.cameras.push(te)}const Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const D=u.getDepthInformation(be[0]);D&&D.isValid&&D.texture&&g.init(D,i.renderState)}if(Ie&&Ie.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<be.length;D++){const le=be[D].camera;if(le){let re=m[le];re||(re=new Bf,m[le]=re);const te=u.getCameraImage(le);re.sourceTexture=te}}}}for(let be=0;be<S.length;be++){const Ne=E[be],Ie=S[be];Ne!==null&&Ie!==void 0&&Ie.update(Ne,oe,l||o)}tt&&tt(ne,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}const at=new $f;at.setAnimationLoop(ft),this.setAnimationLoop=function(ne){tt=ne},this.dispose=function(){}}}const Yi=new En,iy=new ze;function sy(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Cf(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,x,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,M,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=e.get(m),x=M.envMap,v=M.envMapRotation;x&&(g.envMap.value=x,Yi.copy(v),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),g.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(Yi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=x*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ry(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function l(M,x){let v=i[M.id];v===void 0&&(p(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",g));const S=x.program;n.updateUBOMapping(M,S);const E=e.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){const x=u();M.__bindingPointIndex=x;const v=s.createBuffer(),S=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,S,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const x=i[M.id],v=M.uniforms,S=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,A=v.length;E<A;E++){const F=Array.isArray(v[E])?v[E]:[v[E]];for(let T=0,b=F.length;T<b;T++){const N=F[T];if(f(N,E,T,S)===!0){const k=N.__offset,X=Array.isArray(N.value)?N.value:[N.value];let J=0;for(let K=0;K<X.length;K++){const Y=X[K],ce=_(Y);typeof Y=="number"||typeof Y=="boolean"?(N.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,k+J,N.__data)):Y.isMatrix3?(N.__data[0]=Y.elements[0],N.__data[1]=Y.elements[1],N.__data[2]=Y.elements[2],N.__data[3]=0,N.__data[4]=Y.elements[3],N.__data[5]=Y.elements[4],N.__data[6]=Y.elements[5],N.__data[7]=0,N.__data[8]=Y.elements[6],N.__data[9]=Y.elements[7],N.__data[10]=Y.elements[8],N.__data[11]=0):(Y.toArray(N.__data,J),J+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,x,v,S){const E=M.value,A=x+"_"+v;if(S[A]===void 0)return typeof E=="number"||typeof E=="boolean"?S[A]=E:S[A]=E.clone(),!0;{const F=S[A];if(typeof E=="number"||typeof E=="boolean"){if(F!==E)return S[A]=E,!0}else if(F.equals(E)===!1)return F.copy(E),!0}return!1}function p(M){const x=M.uniforms;let v=0;const S=16;for(let A=0,F=x.length;A<F;A++){const T=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,N=T.length;b<N;b++){const k=T[b],X=Array.isArray(k.value)?k.value:[k.value];for(let J=0,K=X.length;J<K;J++){const Y=X[J],ce=_(Y),Q=v%S,_e=Q%ce.boundary,Me=Q+_e;v+=_e,Me!==0&&S-Me<ce.storage&&(v+=S-Me),k.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=ce.storage}}}const E=v%S;return E>0&&(v+=S-E),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){const x=M.target;x.removeEventListener("dispose",g);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function m(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class oy{constructor(e={}){const{canvas:t=Dp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let S=!1;this._outputColorSpace=At;let E=0,A=0,F=null,T=-1,b=null;const N=new gt,k=new gt;let X=null;const J=new De(0);let K=0,Y=t.width,ce=t.height,Q=1,_e=null,Me=null;const Ee=new gt(0,0,Y,ce),Ve=new gt(0,0,Y,ce);let tt=!1;const ft=new ql;let at=!1,ne=!1;const oe=new ze,be=new I,Ne=new gt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function vt(){return F===null?Q:1}let D=n;function le(w,H){return t.getContext(w,H)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pl}`),t.addEventListener("webglcontextlost",O,!1),t.addEventListener("webglcontextrestored",B,!1),t.addEventListener("webglcontextcreationerror",U,!1),D===null){const H="webgl2";if(D=le(H,w),D===null)throw le(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let re,te,ie,ge,fe,ue,je,Ye,C,y,G,q,se,j,Re,me,Ce,Pe,de,xe,Oe,Ue,ve,Xe;function z(){re=new gv(D),re.init(),Ue=new $x(D,re),te=new lv(D,re,e,Ue),ie=new Zx(D,re),te.reversedDepthBuffer&&d&&ie.buffers.depth.setReversed(!0),ge=new xv(D),fe=new Ox,ue=new Jx(D,re,ie,fe,te,Ue,ge),je=new uv(v),Ye=new mv(v),C=new w0(D),ve=new av(D,C),y=new _v(D,C,ge,ve),G=new Mv(D,y,C,ge),de=new yv(D,te,ue),me=new hv(fe),q=new Fx(v,je,Ye,re,te,ve,me),se=new sy(v,fe),j=new zx,Re=new Xx(re),Pe=new ov(v,je,Ye,ie,G,f,c),Ce=new Yx(v,G,te),Xe=new ry(D,ge,te,ie),xe=new cv(D,re,ge),Oe=new vv(D,re,ge),ge.programs=q.programs,v.capabilities=te,v.extensions=re,v.properties=fe,v.renderLists=j,v.shadowMap=Ce,v.state=ie,v.info=ge}z();const R=new ny(v,D);this.xr=R,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=re.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=re.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(Y,ce,!1))},this.getSize=function(w){return w.set(Y,ce)},this.setSize=function(w,H,Z=!0){if(R.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,ce=H,t.width=Math.floor(w*Q),t.height=Math.floor(H*Q),Z===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(Y*Q,ce*Q).floor()},this.setDrawingBufferSize=function(w,H,Z){Y=w,ce=H,Q=Z,t.width=Math.floor(w*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(Ee)},this.setViewport=function(w,H,Z,$){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,H,Z,$),ie.viewport(N.copy(Ee).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(Ve)},this.setScissor=function(w,H,Z,$){w.isVector4?Ve.set(w.x,w.y,w.z,w.w):Ve.set(w,H,Z,$),ie.scissor(k.copy(Ve).multiplyScalar(Q).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(w){ie.setScissorTest(tt=w)},this.setOpaqueSort=function(w){_e=w},this.setTransparentSort=function(w){Me=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,Z=!0){let $=0;if(w){let V=!1;if(F!==null){const pe=F.texture.format;V=pe===Bl||pe===Ol||pe===Fl}if(V){const pe=F.texture.type,Se=pe===si||pe===as||pe===Fr||pe===Or||pe===Dl||pe===Nl,Le=Pe.getClearColor(),Ae=Pe.getClearAlpha(),Ge=Le.r,Ke=Le.g,Be=Le.b;Se?(p[0]=Ge,p[1]=Ke,p[2]=Be,p[3]=Ae,D.clearBufferuiv(D.COLOR,0,p)):(_[0]=Ge,_[1]=Ke,_[2]=Be,_[3]=Ae,D.clearBufferiv(D.COLOR,0,_))}else $|=D.COLOR_BUFFER_BIT}H&&($|=D.DEPTH_BUFFER_BIT),Z&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",O,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",U,!1),Pe.dispose(),j.dispose(),Re.dispose(),fe.dispose(),je.dispose(),Ye.dispose(),G.dispose(),ve.dispose(),Xe.dispose(),q.dispose(),R.dispose(),R.removeEventListener("sessionstart",Qe),R.removeEventListener("sessionend",xt),mt.stop()};function O(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const w=ge.autoReset,H=Ce.enabled,Z=Ce.autoUpdate,$=Ce.needsUpdate,V=Ce.type;z(),ge.autoReset=w,Ce.enabled=H,Ce.autoUpdate=Z,Ce.needsUpdate=$,Ce.type=V}function U(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function L(w){const H=w.target;H.removeEventListener("dispose",L),W(H)}function W(w){he(w),fe.remove(w)}function he(w){const H=fe.get(w).programs;H!==void 0&&(H.forEach(function(Z){q.releaseProgram(Z)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,Z,$,V,pe){H===null&&(H=Ie);const Se=V.isMesh&&V.matrixWorld.determinant()<0,Le=Kn(w,H,Z,$,V);ie.setMaterial($,Se);let Ae=Z.index,Ge=1;if($.wireframe===!0){if(Ae=y.getWireframeAttribute(Z),Ae===void 0)return;Ge=2}const Ke=Z.drawRange,Be=Z.attributes.position;let ct=Ke.start*Ge,Tt=(Ke.start+Ke.count)*Ge;pe!==null&&(ct=Math.max(ct,pe.start*Ge),Tt=Math.min(Tt,(pe.start+pe.count)*Ge)),Ae!==null?(ct=Math.max(ct,0),Tt=Math.min(Tt,Ae.count)):Be!=null&&(ct=Math.max(ct,0),Tt=Math.min(Tt,Be.count));const Ft=Tt-ct;if(Ft<0||Ft===1/0)return;ve.setup(V,$,Le,Z,Ae);let Pt,wt=xe;if(Ae!==null&&(Pt=C.get(Ae),wt=Oe,wt.setIndex(Pt)),V.isMesh)$.wireframe===!0?(ie.setLineWidth($.wireframeLinewidth*vt()),wt.setMode(D.LINES)):wt.setMode(D.TRIANGLES);else if(V.isLine){let He=$.linewidth;He===void 0&&(He=1),ie.setLineWidth(He*vt()),V.isLineSegments?wt.setMode(D.LINES):V.isLineLoop?wt.setMode(D.LINE_LOOP):wt.setMode(D.LINE_STRIP)}else V.isPoints?wt.setMode(D.POINTS):V.isSprite&&wt.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))wt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const He=V._multiDrawStarts,Lt=V._multiDrawCounts,dt=V._multiDrawCount,_n=Ae?C.get(Ae).bytesPerElement:1,fs=fe.get($).currentProgram.getUniforms();for(let vn=0;vn<dt;vn++)fs.setValue(D,"_gl_DrawID",vn),wt.render(He[vn]/_n,Lt[vn])}else if(V.isInstancedMesh)wt.renderInstances(ct,Ft,V.count);else if(Z.isInstancedBufferGeometry){const He=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Lt=Math.min(Z.instanceCount,He);wt.renderInstances(ct,Ft,Lt)}else wt.render(ct,Ft)};function Te(w,H,Z){w.transparent===!0&&w.side===nn&&w.forceSinglePass===!1?(w.side=Jt,w.needsUpdate=!0,kt(w,H,Z),w.side=ii,w.needsUpdate=!0,kt(w,H,Z),w.side=nn):kt(w,H,Z)}this.compile=function(w,H,Z=null){Z===null&&(Z=w),m=Re.get(Z),m.init(H),x.push(m),Z.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),w!==Z&&w.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const $=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const pe=V.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){const Le=pe[Se];Te(Le,Z,V),$.add(Le)}else Te(pe,Z,V),$.add(pe)}),m=x.pop(),$},this.compileAsync=function(w,H,Z=null){const $=this.compile(w,H,Z);return new Promise(V=>{function pe(){if($.forEach(function(Se){fe.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){V(w);return}setTimeout(pe,10)}re.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ke=null;function Ze(w){ke&&ke(w)}function Qe(){mt.stop()}function xt(){mt.start()}const mt=new $f;mt.setAnimationLoop(Ze),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(w){ke=w,R.setAnimationLoop(w),w===null?mt.stop():mt.start()},R.addEventListener("sessionstart",Qe),R.addEventListener("sessionend",xt),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(R.cameraAutoUpdate===!0&&R.updateCamera(H),H=R.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,H,F),m=Re.get(w,x.length),m.init(H),x.push(m),oe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ft.setFromProjectionMatrix(oe,ei,H.reversedDepth),ne=this.localClippingEnabled,at=me.init(this.clippingPlanes,ne),g=j.get(w,M.length),g.init(),M.push(g),R.enabled===!0&&R.isPresenting===!0){const pe=v.xr.getDepthSensingMesh();pe!==null&&$t(pe,H,-1/0,v.sortObjects)}$t(w,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(_e,Me),We=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,We&&Pe.addToRenderList(g,w),this.info.render.frame++,at===!0&&me.beginShadows();const Z=m.state.shadowsArray;Ce.render(Z,w,H),at===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,V=g.transmissive;if(m.setupLights(),H.isArrayCamera){const pe=H.cameras;if(V.length>0)for(let Se=0,Le=pe.length;Se<Le;Se++){const Ae=pe[Se];Yt($,V,w,Ae)}We&&Pe.render(w);for(let Se=0,Le=pe.length;Se<Le;Se++){const Ae=pe[Se];pn(g,w,Ae,Ae.viewport)}}else V.length>0&&Yt($,V,w,H),We&&Pe.render(w),pn(g,w,H);F!==null&&A===0&&(ue.updateMultisampleRenderTarget(F),ue.updateRenderTargetMipmap(F)),w.isScene===!0&&w.onAfterRender(v,w,H),ve.resetDefaultState(),T=-1,b=null,x.pop(),x.length>0?(m=x[x.length-1],at===!0&&me.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function $t(w,H,Z,$){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ft.intersectsSprite(w)){$&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(oe);const Se=G.update(w),Le=w.material;Le.visible&&g.push(w,Se,Le,Z,Ne.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ft.intersectsObject(w))){const Se=G.update(w),Le=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ne.copy(Se.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(oe)),Array.isArray(Le)){const Ae=Se.groups;for(let Ge=0,Ke=Ae.length;Ge<Ke;Ge++){const Be=Ae[Ge],ct=Le[Be.materialIndex];ct&&ct.visible&&g.push(w,Se,ct,Z,Ne.z,Be)}}else Le.visible&&g.push(w,Se,Le,Z,Ne.z,null)}}const pe=w.children;for(let Se=0,Le=pe.length;Se<Le;Se++)$t(pe[Se],H,Z,$)}function pn(w,H,Z,$){const V=w.opaque,pe=w.transmissive,Se=w.transparent;m.setupLightsView(Z),at===!0&&me.setGlobalState(v.clippingPlanes,Z),$&&ie.viewport(N.copy($)),V.length>0&&mn(V,H,Z),pe.length>0&&mn(pe,H,Z),Se.length>0&&mn(Se,H,Z),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Yt(w,H,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new On(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?ni:si,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const pe=m.state.transmissionRenderTarget[$.id],Se=$.viewport||N;pe.setSize(Se.z*v.transmissionResolutionScale,Se.w*v.transmissionResolutionScale);const Le=v.getRenderTarget(),Ae=v.getActiveCubeFace(),Ge=v.getActiveMipmapLevel();v.setRenderTarget(pe),v.getClearColor(J),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),We&&Pe.render(Z);const Ke=v.toneMapping;v.toneMapping=Fi;const Be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),at===!0&&me.setGlobalState(v.clippingPlanes,$),mn(w,Z,$),ue.updateMultisampleRenderTarget(pe),ue.updateRenderTargetMipmap(pe),re.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Tt=0,Ft=H.length;Tt<Ft;Tt++){const Pt=H[Tt],wt=Pt.object,He=Pt.geometry,Lt=Pt.material,dt=Pt.group;if(Lt.side===nn&&wt.layers.test($.layers)){const _n=Lt.side;Lt.side=Jt,Lt.needsUpdate=!0,Kt(wt,Z,$,He,Lt,dt),Lt.side=_n,Lt.needsUpdate=!0,ct=!0}}ct===!0&&(ue.updateMultisampleRenderTarget(pe),ue.updateRenderTargetMipmap(pe))}v.setRenderTarget(Le,Ae,Ge),v.setClearColor(J,K),Be!==void 0&&($.viewport=Be),v.toneMapping=Ke}function mn(w,H,Z){const $=H.isScene===!0?H.overrideMaterial:null;for(let V=0,pe=w.length;V<pe;V++){const Se=w[V],Le=Se.object,Ae=Se.geometry,Ge=Se.group;let Ke=Se.material;Ke.allowOverride===!0&&$!==null&&(Ke=$),Le.layers.test(Z.layers)&&Kt(Le,H,Z,Ae,Ke,Ge)}}function Kt(w,H,Z,$,V,pe){w.onBeforeRender(v,H,Z,$,V,pe),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(v,H,Z,$,w,pe),V.transparent===!0&&V.side===nn&&V.forceSinglePass===!1?(V.side=Jt,V.needsUpdate=!0,v.renderBufferDirect(Z,H,$,V,w,pe),V.side=ii,V.needsUpdate=!0,v.renderBufferDirect(Z,H,$,V,w,pe),V.side=nn):v.renderBufferDirect(Z,H,$,V,w,pe),w.onAfterRender(v,H,Z,$,V,pe)}function kt(w,H,Z){H.isScene!==!0&&(H=Ie);const $=fe.get(w),V=m.state.lights,pe=m.state.shadowsArray,Se=V.state.version,Le=q.getParameters(w,V.state,pe,H,Z),Ae=q.getProgramCacheKey(Le);let Ge=$.programs;$.environment=w.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(w.isMeshStandardMaterial?Ye:je).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",L),Ge=new Map,$.programs=Ge);let Ke=Ge.get(Ae);if(Ke!==void 0){if($.currentProgram===Ke&&$.lightsStateVersion===Se)return rn(w,Le),Ke}else Le.uniforms=q.getUniforms(w),w.onBeforeCompile(Le,v),Ke=q.acquireProgram(Le,Ae),Ge.set(Ae,Ke),$.uniforms=Le.uniforms;const Be=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Be.clippingPlanes=me.uniform),rn(w,Le),$.needsLights=ba(w),$.lightsStateVersion=Se,$.needsLights&&(Be.ambientLightColor.value=V.state.ambient,Be.lightProbe.value=V.state.probe,Be.directionalLights.value=V.state.directional,Be.directionalLightShadows.value=V.state.directionalShadow,Be.spotLights.value=V.state.spot,Be.spotLightShadows.value=V.state.spotShadow,Be.rectAreaLights.value=V.state.rectArea,Be.ltc_1.value=V.state.rectAreaLTC1,Be.ltc_2.value=V.state.rectAreaLTC2,Be.pointLights.value=V.state.point,Be.pointLightShadows.value=V.state.pointShadow,Be.hemisphereLights.value=V.state.hemi,Be.directionalShadowMap.value=V.state.directionalShadowMap,Be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Be.spotShadowMap.value=V.state.spotShadowMap,Be.spotLightMatrix.value=V.state.spotLightMatrix,Be.spotLightMap.value=V.state.spotLightMap,Be.pointShadowMap.value=V.state.pointShadowMap,Be.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Ke,$.uniformsList=null,Ke}function gn(w){if(w.uniformsList===null){const H=w.currentProgram.getUniforms();w.uniformsList=jo.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function rn(w,H){const Z=fe.get(w);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Kn(w,H,Z,$,V){H.isScene!==!0&&(H=Ie),ue.resetTextureUnits();const pe=H.fog,Se=$.isMeshStandardMaterial?H.environment:null,Le=F===null?v.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:un,Ae=($.isMeshStandardMaterial?Ye:je).get($.envMap||Se),Ge=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ke=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Be=!!Z.morphAttributes.position,ct=!!Z.morphAttributes.normal,Tt=!!Z.morphAttributes.color;let Ft=Fi;$.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ft=v.toneMapping);const Pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,wt=Pt!==void 0?Pt.length:0,He=fe.get($),Lt=m.state.lights;if(at===!0&&(ne===!0||w!==b)){const on=w===b&&$.id===T;me.setState($,w,on)}let dt=!1;$.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Lt.state.version||He.outputColorSpace!==Le||V.isBatchedMesh&&He.batching===!1||!V.isBatchedMesh&&He.batching===!0||V.isBatchedMesh&&He.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&He.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&He.instancing===!1||!V.isInstancedMesh&&He.instancing===!0||V.isSkinnedMesh&&He.skinning===!1||!V.isSkinnedMesh&&He.skinning===!0||V.isInstancedMesh&&He.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&He.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&He.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&He.instancingMorph===!1&&V.morphTexture!==null||He.envMap!==Ae||$.fog===!0&&He.fog!==pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==me.numPlanes||He.numIntersection!==me.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==Ke||He.morphTargets!==Be||He.morphNormals!==ct||He.morphColors!==Tt||He.toneMapping!==Ft||He.morphTargetsCount!==wt)&&(dt=!0):(dt=!0,He.__version=$.version);let _n=He.currentProgram;dt===!0&&(_n=kt($,H,V));let fs=!1,vn=!1,hr=!1;const Dt=_n.getUniforms(),An=He.uniforms;if(ie.useProgram(_n.program)&&(fs=!0,vn=!0,hr=!0),$.id!==T&&(T=$.id,vn=!0),fs||b!==w){ie.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Dt.setValue(D,"projectionMatrix",w.projectionMatrix),Dt.setValue(D,"viewMatrix",w.matrixWorldInverse);const fn=Dt.map.cameraPosition;fn!==void 0&&fn.setValue(D,be.setFromMatrixPosition(w.matrixWorld)),te.logarithmicDepthBuffer&&Dt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Dt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,vn=!0,hr=!0)}if(V.isSkinnedMesh){Dt.setOptional(D,V,"bindMatrix"),Dt.setOptional(D,V,"bindMatrixInverse");const on=V.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Dt.setValue(D,"boneTexture",on.boneTexture,ue))}V.isBatchedMesh&&(Dt.setOptional(D,V,"batchingTexture"),Dt.setValue(D,"batchingTexture",V._matricesTexture,ue),Dt.setOptional(D,V,"batchingIdTexture"),Dt.setValue(D,"batchingIdTexture",V._indirectTexture,ue),Dt.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&Dt.setValue(D,"batchingColorTexture",V._colorsTexture,ue));const Rn=Z.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&de.update(V,Z,_n),(vn||He.receiveShadow!==V.receiveShadow)&&(He.receiveShadow=V.receiveShadow,Dt.setValue(D,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(An.envMap.value=Ae,An.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(An.envMapIntensity.value=H.environmentIntensity),vn&&(Dt.setValue(D,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&Hi(An,hr),pe&&$.fog===!0&&se.refreshFogUniforms(An,pe),se.refreshMaterialUniforms(An,$,Q,ce,m.state.transmissionRenderTarget[w.id]),jo.upload(D,gn(He),An,ue)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(jo.upload(D,gn(He),An,ue),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Dt.setValue(D,"center",V.center),Dt.setValue(D,"modelViewMatrix",V.modelViewMatrix),Dt.setValue(D,"normalMatrix",V.normalMatrix),Dt.setValue(D,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const on=$.uniformsGroups;for(let fn=0,Ta=on.length;fn<Ta;fn++){const Vi=on[fn];Xe.update(Vi,_n),Xe.bind(Vi,_n)}}return _n}function Hi(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function ba(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(w,H,Z){const $=fe.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),fe.get(w.texture).__webglTexture=H,fe.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){const Z=fe.get(w);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};const Ld=D.createFramebuffer();this.setRenderTarget=function(w,H=0,Z=0){F=w,E=H,A=Z;let $=!0,V=null,pe=!1,Se=!1;if(w){const Ae=fe.get(w);if(Ae.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(Ae.__webglFramebuffer===void 0)ue.setupRenderTarget(w);else if(Ae.__hasExternalTextures)ue.rebindTextures(w,fe.get(w.texture).__webglTexture,fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Be=w.depthTexture;if(Ae.__boundDepthTexture!==Be){if(Be!==null&&fe.has(Be)&&(w.width!==Be.image.width||w.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(w)}}const Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Se=!0);const Ke=fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[H])?V=Ke[H][Z]:V=Ke[H],pe=!0):w.samples>0&&ue.useMultisampledRTT(w)===!1?V=fe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?V=Ke[Z]:V=Ke,N.copy(w.viewport),k.copy(w.scissor),X=w.scissorTest}else N.copy(Ee).multiplyScalar(Q).floor(),k.copy(Ve).multiplyScalar(Q).floor(),X=tt;if(Z!==0&&(V=Ld),ie.bindFramebuffer(D.FRAMEBUFFER,V)&&$&&ie.drawBuffers(w,V),ie.viewport(N),ie.scissor(k),ie.setScissorTest(X),pe){const Ae=fe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ae.__webglTexture,Z)}else if(Se){const Ae=H;for(let Ge=0;Ge<w.textures.length;Ge++){const Ke=fe.get(w.textures[Ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ge,Ke.__webglTexture,Z,Ae)}}else if(w!==null&&Z!==0){const Ae=fe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ae.__webglTexture,Z)}T=-1},this.readRenderTargetPixels=function(w,H,Z,$,V,pe,Se,Le=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae){ie.bindFramebuffer(D.FRAMEBUFFER,Ae);try{const Ge=w.textures[Le],Ke=Ge.format,Be=Ge.type;if(!te.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-$&&Z>=0&&Z<=w.height-V&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Le),D.readPixels(H,Z,$,V,Ue.convert(Ke),Ue.convert(Be),pe))}finally{const Ge=F!==null?fe.get(F).__webglFramebuffer:null;ie.bindFramebuffer(D.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,H,Z,$,V,pe,Se,Le=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae)if(H>=0&&H<=w.width-$&&Z>=0&&Z<=w.height-V){ie.bindFramebuffer(D.FRAMEBUFFER,Ae);const Ge=w.textures[Le],Ke=Ge.format,Be=Ge.type;if(!te.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Le),D.readPixels(H,Z,$,V,Ue.convert(Ke),Ue.convert(Be),0);const Tt=F!==null?fe.get(F).__webglFramebuffer:null;ie.bindFramebuffer(D.FRAMEBUFFER,Tt);const Ft=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Np(D,Ft,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.deleteBuffer(ct),D.deleteSync(Ft),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,Z=0){const $=Math.pow(2,-Z),V=Math.floor(w.image.width*$),pe=Math.floor(w.image.height*$),Se=H!==null?H.x:0,Le=H!==null?H.y:0;ue.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Se,Le,V,pe),ie.unbindTexture()};const Dd=D.createFramebuffer(),Nd=D.createFramebuffer();this.copyTextureToTexture=function(w,H,Z=null,$=null,V=0,pe=null){pe===null&&(V!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=V,V=0):pe=0);let Se,Le,Ae,Ge,Ke,Be,ct,Tt,Ft;const Pt=w.isCompressedTexture?w.mipmaps[pe]:w.image;if(Z!==null)Se=Z.max.x-Z.min.x,Le=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,Ge=Z.min.x,Ke=Z.min.y,Be=Z.isBox3?Z.min.z:0;else{const Rn=Math.pow(2,-V);Se=Math.floor(Pt.width*Rn),Le=Math.floor(Pt.height*Rn),w.isDataArrayTexture?Ae=Pt.depth:w.isData3DTexture?Ae=Math.floor(Pt.depth*Rn):Ae=1,Ge=0,Ke=0,Be=0}$!==null?(ct=$.x,Tt=$.y,Ft=$.z):(ct=0,Tt=0,Ft=0);const wt=Ue.convert(H.format),He=Ue.convert(H.type);let Lt;H.isData3DTexture?(ue.setTexture3D(H,0),Lt=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ue.setTexture2DArray(H,0),Lt=D.TEXTURE_2D_ARRAY):(ue.setTexture2D(H,0),Lt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);const dt=D.getParameter(D.UNPACK_ROW_LENGTH),_n=D.getParameter(D.UNPACK_IMAGE_HEIGHT),fs=D.getParameter(D.UNPACK_SKIP_PIXELS),vn=D.getParameter(D.UNPACK_SKIP_ROWS),hr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Be);const Dt=w.isDataArrayTexture||w.isData3DTexture,An=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){const Rn=fe.get(w),on=fe.get(H),fn=fe.get(Rn.__renderTarget),Ta=fe.get(on.__renderTarget);ie.bindFramebuffer(D.READ_FRAMEBUFFER,fn.__webglFramebuffer),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ta.__webglFramebuffer);for(let Vi=0;Vi<Ae;Vi++)Dt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fe.get(w).__webglTexture,V,Be+Vi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fe.get(H).__webglTexture,pe,Ft+Vi)),D.blitFramebuffer(Ge,Ke,Se,Le,ct,Tt,Se,Le,D.DEPTH_BUFFER_BIT,D.NEAREST);ie.bindFramebuffer(D.READ_FRAMEBUFFER,null),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||fe.has(w)){const Rn=fe.get(w),on=fe.get(H);ie.bindFramebuffer(D.READ_FRAMEBUFFER,Dd),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,Nd);for(let fn=0;fn<Ae;fn++)Dt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rn.__webglTexture,V,Be+fn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rn.__webglTexture,V),An?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,pe,Ft+fn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,pe),V!==0?D.blitFramebuffer(Ge,Ke,Se,Le,ct,Tt,Se,Le,D.COLOR_BUFFER_BIT,D.NEAREST):An?D.copyTexSubImage3D(Lt,pe,ct,Tt,Ft+fn,Ge,Ke,Se,Le):D.copyTexSubImage2D(Lt,pe,ct,Tt,Ge,Ke,Se,Le);ie.bindFramebuffer(D.READ_FRAMEBUFFER,null),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else An?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Lt,pe,ct,Tt,Ft,Se,Le,Ae,wt,He,Pt.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(Lt,pe,ct,Tt,Ft,Se,Le,Ae,wt,Pt.data):D.texSubImage3D(Lt,pe,ct,Tt,Ft,Se,Le,Ae,wt,He,Pt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,ct,Tt,Se,Le,wt,He,Pt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,ct,Tt,Pt.width,Pt.height,wt,Pt.data):D.texSubImage2D(D.TEXTURE_2D,pe,ct,Tt,Se,Le,wt,He,Pt);D.pixelStorei(D.UNPACK_ROW_LENGTH,dt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_n),D.pixelStorei(D.UNPACK_SKIP_PIXELS,fs),D.pixelStorei(D.UNPACK_SKIP_ROWS,vn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,hr),pe===0&&H.generateMipmaps&&D.generateMipmap(Lt),ie.unbindTexture()},this.initRenderTarget=function(w){fe.get(w).__webglFramebuffer===void 0&&ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ue.setTextureCube(w,0):w.isData3DTexture?ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ue.setTexture2DArray(w,0):ue.setTexture2D(w,0),ie.unbindTexture()},this.resetState=function(){E=0,A=0,F=null,ie.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const ay={"crimson-cathedral":{id:"crimson-cathedral",name:"Crimson Cathedral",owner:"eve",width:15,points:[[-70,0,0],[10,0,0],[80,2,0],[130,18,.5],[160,55,1.5],[158,105,2.5],[128,140,3],[132,185,3.5],[170,220,4.5],[168,268,6],[125,292,8],[70,280,10],[30,250,12],[-20,245,12],[-75,265,11],[-125,255,9],[-150,215,6],[-130,170,3.5],[-150,120,2],[-185,80,1],[-175,30,.5],[-135,4,0]],startU:.035,sections:[{from:.88,to:.115,type:"town"},{from:.115,to:.35,type:"graveyard"},{from:.35,to:.46,type:"moor"},{from:.46,to:.63,type:"ramparts"},{from:.63,to:.88,type:"forest"}],cathedral:{x:20,z:-62,rot:0},gates:[.635],jump:{u:.715,len:13,h:1.5},itemRows:[.1,.33,.56,.8],boostPads:[.25,.505,.93],moonDir:[.92,.26,-.28],music:{bpm:132,key:"dm"}}};class cy{constructor(e,t=2400){this.def=e,this.N=t,this.W=e.width,this.wall=e.width/2+5.5;const n=e.points.map(([a,c,l])=>new I(a,l,c));this.curve=new Jl(n,!0,"centripetal");const i=this.curve.getSpacedPoints(t);i.pop(),this.length=this.curve.getLength(),this.ds=this.length/t;const r=this.f={x:new Float32Array(t),y:new Float32Array(t),z:new Float32Array(t),tx:new Float32Array(t),tz:new Float32Array(t),ty:new Float32Array(t),k:new Float32Array(t),bank:new Float32Array(t)};for(let a=0;a<t;a++)r.x[a]=i[a].x,r.y[a]=i[a].y,r.z[a]=i[a].z;for(let a=0;a<t;a++){const c=(a-1+t)%t,l=(a+1)%t;let h=r.x[l]-r.x[c],u=r.z[l]-r.z[c];const d=Math.hypot(h,u);h/=d,u/=d,r.tx[a]=h,r.tz[a]=u,r.ty[a]=(r.y[l]-r.y[c])/(2*this.ds)}const o=new Float32Array(t);for(let a=0;a<t;a++){const c=(a-6+t)%t,l=(a+6)%t,h=r.tx[c]*r.tz[l]-r.tz[c]*r.tx[l],u=r.tx[c]*r.tx[l]+r.tz[c]*r.tz[l];o[a]=Math.atan2(h,u)/(12*this.ds)}for(let a=0;a<t;a++){let c=0;for(let l=-20;l<=20;l++)c+=o[(a+l+t)%t];r.k[a]=c/41}for(let a=0;a<t;a++)r.bank[a]=Math.max(-.12,Math.min(.12,-r.k[a]*2.2))}wrap(e){return(e%this.N+this.N)%this.N}rightX(e){return-this.f.tz[e]}rightZ(e){return this.f.tx[e]}project(e,t,n=-1,i={}){const r=this.f,o=this.N;let a=-1,c=1e18;if(n<0){for(let p=0;p<o;p+=3){const _=(r.x[p]-e)**2+(r.z[p]-t)**2;_<c&&(c=_,a=p)}n=a,c=1e18}for(let p=-30;p<=30;p++){const _=this.wrap(n+p),g=(r.x[_]-e)**2+(r.z[_]-t)**2;g<c&&(c=g,a=_)}const l=a,h=e-r.x[l],u=t-r.z[l],d=h*r.tx[l]+u*r.tz[l],f=h*-r.tz[l]+u*r.tx[l];return i.i=l,i.fr=d/this.ds,i.s=(l+i.fr)*this.ds,i.d=f,i}height(e,t,n){const i=this.f,r=this.wrap(e+(t>=0?1:-1)),o=Math.abs(t),a=i.y[e]+(i.y[r]-i.y[e])*o,c=i.bank[e],l=Math.max(-this.W/2-1,Math.min(this.W/2+1,n));return a+c*l+(this.jump?this.jump(e,n):0)}pos(e,t=0,n=new I){const i=e/this.ds,r=this.wrap(Math.floor(i)),o=i-Math.floor(i),a=this.wrap(r+1),c=this.f,l=c.x[r]+(c.x[a]-c.x[r])*o,h=c.z[r]+(c.z[a]-c.z[r])*o;return n.set(l+this.rightX(r)*t,this.height(r,o,t),h+this.rightZ(r)*t),n}heading(e){return Math.atan2(this.f.tx[e],this.f.tz[e])}idxAt(e){return this.wrap(Math.floor(e/this.ds))}}function Qr(s){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function wn(s,e=s){const t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d",{willReadFrequently:!0})]}function Bn(s,{srgb:e=!0,repeat:t=!0,aniso:n=8}={}){const i=new bi(s);return e&&(i.colorSpace=At),t&&(i.wrapS=i.wrapT=Bi),i.anisotropy=n,i.generateMipmaps=!0,i.minFilter=Qn,i}function ly(s,e=3){const t=s.width,n=s.height,i=s.getContext("2d").getImageData(0,0,t,n).data,[r,o]=wn(t,n),a=o.createImageData(t,n),c=a.data,l=(h,u)=>i[((u+n)%n*t+(h+t)%t)*4]/255;for(let h=0;h<n;h++)for(let u=0;u<t;u++){const d=(l(u-1,h)-l(u+1,h))*e,f=(l(u,h-1)-l(u,h+1))*e,p=Math.hypot(d,f,1),_=(h*t+u)*4;c[_]=(d/p*.5+.5)*255,c[_+1]=(f/p*.5+.5)*255,c[_+2]=(1/p*.5+.5)*255,c[_+3]=255}return o.putImageData(a,0,0),r}function hy(s=512){const e=Qr(7),[t,n]=wn(s),[i,r]=wn(s),[o,a]=wn(s);n.fillStyle="#1c181f",n.fillRect(0,0,s,s),r.fillStyle="#000",r.fillRect(0,0,s,s),a.fillStyle="rgb(235,235,235)",a.fillRect(0,0,s,s);const c=10,l=s/c,h=[];for(let p=0;p<c;p++){let _=p%2*l*.5-l;for(;_<s+l;){const g=l*(.75+e()*.55);h.push({x:_,y:p*l,w:g,h:l,tone:62+e()*40,pur:e()*10,wet:e(),rot:(e()-.5)*.12}),_+=g}}const u=(p,_,g,m,M)=>{p.beginPath(),p.roundRect(_.x+M+g,_.y+M+m,_.w-M*2,_.h-M*2,(_.h-M*2)*.42)};for(const p of h)for(const _ of[-s,0,s])for(const g of[-s,0,s]){const M=n.createLinearGradient(p.x+_,p.y+g,p.x+_+p.w,p.y+g+p.h),x=p.tone;M.addColorStop(0,"rgb("+(x+p.pur+14)+","+(x+8)+","+(x+p.pur+20)+")"),M.addColorStop(1,"rgb("+(x+p.pur-14)+","+(x-18)+","+(x+p.pur-6)+")"),n.fillStyle=M,u(n,p,_,g,2.5),n.fill(),a.fillStyle="rgb("+Math.round(150+p.wet*75)+","+Math.round(150+p.wet*75)+","+Math.round(150+p.wet*75)+")",u(a,p,_,g,2.5+1),a.fill()}r.filter="blur("+Math.round(l*.14)+"px)",r.fillStyle="#fff";for(const p of h)for(const _ of[-s,0,s])for(const g of[-s,0,s])u(r,p,_,g,l*.12),r.fill();r.filter="none";const d=n.getImageData(0,0,s,s),f=d.data;for(let p=0;p<f.length;p+=4){const _=(e()-.5)*16;f[p]+=_,f[p+1]+=_,f[p+2]+=_}return n.putImageData(d,0,0),{map:Bn(t),normalMap:Bn(ly(i,2.6),{srgb:!1}),roughnessMap:Bn(o,{srgb:!1})}}function uy(s=256){const e=Qr(11),[t,n]=wn(s);n.fillStyle="#5a5a5a",n.fillRect(0,0,s,s);const i=6,r=s/i;for(let a=0;a<i;a++){let c=a%2*r-r;for(;c<s+r;){const l=r*(1.4+e()*.8),h=150+e()*60;n.fillStyle="rgb("+h+","+h+","+h+")";for(const u of[-s,0,s])n.fillRect(c+2+u,a*r+2,l-4,r-4);c+=l}}const o=n.getImageData(0,0,s,s);for(let a=0;a<o.data.length;a+=4){const c=(e()-.5)*30;o.data[a]+=c,o.data[a+1]+=c,o.data[a+2]+=c}return n.putImageData(o,0,0),Bn(t,{srgb:!1})}function fy(s=256){const e=Qr(5),[t,n]=wn(s);n.fillStyle="#404040",n.fillRect(0,0,s,s);const i=8,r=s/i,o=s/8;for(let a=0;a<i;a++)for(let c=-1;c<9;c++){const l=c*o+a%2*o/2,h=140+e()*70,u=n.createLinearGradient(0,a*r,0,a*r+r);u.addColorStop(0,"rgb("+h+","+h+","+h+")"),u.addColorStop(1,"rgb("+h*.55+","+h*.55+","+h*.55+")"),n.fillStyle=u,n.beginPath(),n.moveTo(l+2,a*r),n.lineTo(l+o-2,a*r),n.lineTo(l+o-2,a*r+r*.7),n.quadraticCurveTo(l+o/2,a*r+r*1.1,l+2,a*r+r*.7),n.fill()}return Bn(t,{srgb:!1})}function Iu(s=256,e=[30,34,26]){const t=Qr(3),[n,i]=wn(s),r=i.createImageData(s,s),o=r.data;for(let a=0;a<s;a++)for(let c=0;c<s;c++){const l=Math.sin(c*.11)*Math.sin(a*.13)*6+(t()-.5)*26,h=(a*s+c)*4;o[h]=e[0]+l,o[h+1]=e[1]+l,o[h+2]=e[2]+l*.8,o[h+3]=255}i.putImageData(r,0,0);for(let a=0;a<260;a++)i.fillStyle="rgba("+(t()<.5?"60,70,40":"20,16,22")+","+(.25+t()*.3)+")",i.beginPath(),i.arc(t()*s,t()*s,1+t()*5,0,7),i.fill();return Bn(n)}function dy(){const[s,e]=wn(64,256);for(let t=0;t<4;t++)e.fillStyle=t%2?"#e8dccd":"#a3122b",e.fillRect(0,t*64,64,64);return e.fillStyle="rgba(0,0,0,0.25)",e.fillRect(0,0,6,256),e.fillRect(58,0,6,256),Bn(s)}function id(s="#ffb070",e=128){const[t,n]=wn(e),i=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return i.addColorStop(0,s),i.addColorStop(.25,s+"aa"),i.addColorStop(1,s+"00"),n.fillStyle=i,n.fillRect(0,0,e,e),Bn(t,{repeat:!1})}function oa(s=64){const[e,t]=wn(s),n=t.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,s,s),Bn(e,{repeat:!1,srgb:!1})}function py(s=512){const e=Qr(9),[t,n]=wn(s),i=s/2,r=n.createRadialGradient(i*.8,i*.75,i*.1,i,i,i);r.addColorStop(0,"#ffd2c8"),r.addColorStop(.45,"#ff6a64"),r.addColorStop(.85,"#c01a2c"),r.addColorStop(1,"#7a0a1c"),n.fillStyle=r,n.beginPath(),n.arc(i,i,i-2,0,7),n.fill(),n.save(),n.beginPath(),n.arc(i,i,i-2,0,7),n.clip();for(let o=0;o<46;o++){const a=e()*s,c=e()*s,l=6+e()*42,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,"rgba(90,0,20,0.35)"),h.addColorStop(.8,"rgba(120,10,30,0.18)"),h.addColorStop(1,"rgba(255,190,180,0.12)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,7),n.fill()}for(let o=0;o<7;o++)n.fillStyle="rgba(110,8,30,0.18)",n.beginPath(),n.ellipse(s*(.3+e()*.4),s*(.3+e()*.4),40+e()*70,30+e()*50,e()*3,0,7),n.fill();return n.restore(),Bn(t,{repeat:!1})}function my(s=512){const[e,t]=wn(s),n=s/2;t.fillStyle="#000",t.fillRect(0,0,s,s);const i=["#ff2448","#b24dff","#ff9a3c","#5a3cff","#ff4fa0","#ffd27a"];for(let r=0;r<3;r++){const o=[8,16,16][r],a=[n*.18,n*.42,n*.7][r],c=[n*.42,n*.7,n*.96][r];for(let l=0;l<o;l++){const h=l/o*Math.PI*2,u=(l+1)/o*Math.PI*2;t.fillStyle=i[(l+r*2)%i.length],t.beginPath(),t.arc(n,n,c-6,h+.03,u-.03),t.arc(n,n,a+6,u-.03,h+.03,!0),t.closePath(),t.fill()}}t.fillStyle="#ffd27a",t.beginPath(),t.arc(n,n,n*.14,0,7),t.fill(),t.strokeStyle="#0a0608",t.lineWidth=10;for(const r of[.18,.42,.7,.97])t.beginPath(),t.arc(n,n,n*r,0,7),t.stroke();return Bn(e,{repeat:!1})}function Lu(s=64,e=160,t="#ff8a3c"){const[n,i]=wn(s,e);return i.fillStyle="#000",i.fillRect(0,0,s,e),i.fillStyle=t,i.beginPath(),i.moveTo(6,e-4),i.lineTo(6,e*.35),i.quadraticCurveTo(6,6,s/2,4),i.quadraticCurveTo(s-6,6,s-6,e*.35),i.lineTo(s-6,e-4),i.fill(),i.strokeStyle="#000",i.lineWidth=4,i.beginPath(),i.moveTo(s/2,10),i.lineTo(s/2,e),i.moveTo(6,e*.6),i.lineTo(s-6,e*.6),i.stroke(),Bn(n,{repeat:!1})}function eo(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new pt;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Du(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const p=Du(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Du(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new _t(o,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Nu(s,e){if(e===rp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ul||e===yf){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===ul)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}let Gs=null;const aa={stone:null,tile:null};function gy(s,e){aa.stone=s,aa.tile=e,Gs&&(Gs.userData.u.tStone.value=s,Gs.userData.u.tTile.value=e)}function _y({side:s=ii,envMapIntensity:e=1.25}={}){const t=new Rt({vertexColors:!0,roughness:1,metalness:0,side:s,envMapIntensity:e}),n={tStone:{value:aa.stone},tTile:{value:aa.tile}};return t.userData.u=n,t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 pbr; varying vec4 vPbr; varying vec3 vWP; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPbr = pbr;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vec4 wpX = modelMatrix * vec4(transformed, 1.0); vWP = wpX.xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vPbr; varying vec3 vWP; varying vec3 vWN; uniform sampler2D tStone; uniform sampler2D tTile;
float triS(sampler2D t, vec3 p, vec3 n, float sc){ vec3 w = pow(abs(n), vec3(4.0)); w /= max(w.x+w.y+w.z, 1e-4); return texture2D(t, p.zy*sc).r*w.x + texture2D(t, p.xz*sc).r*w.y + texture2D(t, p.xy*sc).r*w.z; }`).replace("#include <color_fragment>",`#include <color_fragment>
float emV = vPbr.z; vec3 emCol = diffuseColor.rgb; if (emV > 0.0) diffuseColor.rgb *= 0.08;
float dV = 1.0; if (vPbr.w > 0.5 && vPbr.w < 1.5) dV = triS(tStone, vWP, vWN, 0.32); else if (vPbr.w > 1.5) dV = triS(tTile, vWP, vWN, 0.5);
diffuseColor.rgb *= mix(1.0, dV * 1.35, step(0.5, vPbr.w));`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vPbr.x * mix(1.0, 0.75 + dV * 0.4, step(0.5, vPbr.w));").replace("#include <metalnessmap_fragment>","float metalnessFactor = vPbr.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += emCol * emV;`)},t}function rh(){return Gs||(Gs=_y()),Gs}const Sr=new De;function mi(s,e){const t=s.material;let n=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(const u of Object.keys(n.attributes))u!=="position"&&u!=="normal"&&n.deleteAttribute(u);if(n.applyMatrix4(e),e.determinant()<0){const u=n.attributes.position.array,d=n.attributes.normal.array;for(let f=0;f<u.length;f+=9)for(let p=0;p<3;p++){const _=u[f+3+p];u[f+3+p]=u[f+6+p],u[f+6+p]=_;const g=d[f+3+p];d[f+3+p]=d[f+6+p],d[f+6+p]=g}}const i=n.attributes.position.count,r=new Float32Array(i*3),o=new Float32Array(i*4);let a=0,c=t.roughness??.6,l=t.metalness??0;t.emissive&&t.emissiveIntensity>0&&t.emissive.r+t.emissive.g+t.emissive.b>.01?(Sr.copy(t.emissive),a=t.emissiveIntensity):Sr.copy(t.color||new De(1,1,1)),t.clearcoat&&(c*=.7);const h=t.userData?.detail??0;for(let u=0;u<i;u++)r[u*3]=Sr.r,r[u*3+1]=Sr.g,r[u*3+2]=Sr.b,o[u*4]=c,o[u*4+1]=l,o[u*4+2]=a,o[u*4+3]=h;return n.setAttribute("color",new _t(r,3)),n.setAttribute("pbr",new _t(o,4)),n}const vy=s=>s.isMesh&&!s.isInstancedMesh&&!s.material.map&&!s.material.transparent&&!s.material.bumpMap&&s.material.side!==nn&&!s.userData.noBake;function va(s,e=()=>!1){s.updateMatrixWorld(!0);const t=new Map,n=[],i=r=>{let o=r.parent;for(;o&&o!==s&&!e(o);)o=o.parent;return o||s};s.traverse(r=>{if(!vy(r))return;const o=i(r),a=new ze().copy(o.matrixWorld).invert(),c=new ze().multiplyMatrices(a,r.matrixWorld);t.has(o)||t.set(o,[]),t.get(o).push(mi(r,c)),n.push(r)});for(const r of n)r.parent.remove(r);for(const[r,o]of t){const a=eo(o,!1);if(!a)continue;const c=new ot(a,rh());c.castShadow=!0,c.receiveShadow=!0,c.name="baked",r.add(c)}return s}class xy extends ar{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ty(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new Ry(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new Py(t)}),this.register(function(t){return new by(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new Oy(t)}),this.register(function(t){return new By(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Ir.extractUrlBase(e);o=Ir.resolveURL(l,this.path)}else o=Ir.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Zf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===sd){try{o[rt.KHR_BINARY_GLTF]=new zy(e)}catch(u){i&&i(u);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new $y(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:o[u]=new Sy;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[u]=new ky(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[u]=new Hy;break;case rt.KHR_MESH_QUANTIZATION:o[u]=new Vy;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function yy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class My{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new De(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],un);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new vl(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new h0(h),l.distance=u;break;case"spot":l=new qo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Jn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Sy{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return ln}extendParams(e,t,n){const i=[];e.color=new De(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],un),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(i)}}class by{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Ty{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}}class wy{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Ey{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Ay{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],un)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,At)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Ry{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Cy{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(a[0],a[1],a[2],un),Promise.all(r)}}class Py{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Iy{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(a[0],a[1],a[2],un),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,At)),Promise.all(r)}}class Ly{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Dy{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Ny{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Uy{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Fy{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Oy{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class By{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const p of u){const _=new ze,g=new I,m=new qn,M=new I(1,1,1),x=new Xl(p.geometry,p.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,v),c.SCALE&&M.fromBufferAttribute(c.SCALE,v),x.setMatrixAt(v,_.compose(g,m,M));for(const v in c)if(v==="_COLOR_0"){const S=c[v];x.instanceColor=new pl(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,c[v]);bt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const sd="glTF",br=12,Uu={JSON:1313821514,BIN:5130562};class zy{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,br),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-br,r=new DataView(e,br);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Uu.JSON){const l=new Uint8Array(e,br+o,a);this.content=n.decode(l)}else if(c===Uu.BIN){const l=br+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ky{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=Ml[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Ml[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Ws[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const _=f.attributes[p],g=c[p];g!==void 0&&(_.normalized=g)}u(f)},a,l,un,d)})})}}class Hy{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Vy{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class rd extends $r{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*l,_=p-l,g=-2*f+3*d,m=f-d,M=1-g,x=m-d+u;for(let v=0;v!==a;v++){const S=o[_+v+a],E=o[_+v+c]*h,A=o[p+v+a],F=o[p+v]*h;r[v]=M*S+x*E+g*A+m*F}return r}}const Gy=new qn;class Wy extends rd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Gy.fromArray(r).normalize().toArray(r),r}}const Pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ws={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fu={9728:hn,9729:bn,9984:ff,9985:Ho,9986:Tr,9987:Qn},Ou={33071:Ui,33648:Qo,10497:Bi},hc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ml={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xy={CUBICSPLINE:void 0,LINEAR:Hr,STEP:kr},uc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),s.DefaultMaterial}function Ki(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Jn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Yy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ky(s){let e;const t=s.extensions&&s.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+fc(t.attributes):e=s.indices+":"+fc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+fc(s.targets[n]);return e}function fc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Sl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Jy=new ze;class $y{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new a0(this.options.manager):this.textureLoader=new f0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ki(r,a,i),Jn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Ir.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=hc[i.type],a=Ws[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new _t(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=hc[i.type],l=Ws[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let _,g;if(f&&f!==u){const m=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let x=t.cache.get(M);x||(_=new l(a,m*f,i.count*f/h),x=new Lf(_,f/h),t.cache.add(M,x)),g=new Xr(x,c,d%f/h,p)}else a===null?_=new l(i.count*c):_=new l(a,d,i.count*c),g=new _t(_,c,p);if(i.sparse!==void 0){const m=hc.SCALAR,M=Ws[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,S=new M(o[1],x,i.sparse.count*m),E=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new _t(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,F=S.length;A<F;A++){const T=S[A];if(g.setX(T,E[A*c]),c>=2&&g.setY(T,E[A*c+1]),c>=3&&g.setZ(T,E[A*c+2]),c>=4&&g.setW(T,E[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Fu[d.magFilter]||bn,h.minFilter=Fu[d.minFilter]||Qn,h.wrapS=Ou[d.wrapS]||Bi,h.wrapT=Ou[d.wrapT]||Bi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==hn&&h.minFilter!==bn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(_){const g=new Gt(_);g.needsUpdate=!0,d(g)}),t.load(Ir.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Jn(u,o),u.userData.mimeType=o.mimeType||Zy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Hs,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Ff,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){const u=i[rt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],un),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,At)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=nn);const h=r.alphaMode||uc.OPAQUE;if(h===uc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===uc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ln&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ln&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ln){const u=r.emissiveFactor;a.emissive=new De().setRGB(u[0],u[1],u[2],un)}return r.emissiveTexture!==void 0&&o!==ln&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,At)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Jn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ki(i,u,r),u})}createUniqueName(e){const t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Bu(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=Ky(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Bu(new pt,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?qy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const _=h[f],g=o[f];let m;const M=l[f];if(g.mode===Pn.TRIANGLES||g.mode===Pn.TRIANGLE_STRIP||g.mode===Pn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new rm(_,M):new ot(_,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Pn.TRIANGLE_STRIP?m.geometry=Nu(m.geometry,yf):g.mode===Pn.TRIANGLE_FAN&&(m.geometry=Nu(m.geometry,ul));else if(g.mode===Pn.LINES)m=new um(_,M);else if(g.mode===Pn.LINE_STRIP)m=new jl(_,M);else if(g.mode===Pn.LINE_LOOP)m=new fm(_,M);else if(g.mode===Pn.POINTS)m=new Vs(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Yy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Jn(m,r),g.extensions&&Ki(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ki(i,u[0],r),u[0];const d=new ht;r.extensions&&Ki(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(Lp.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ga(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Jn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const d=new ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Wl(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],_=f.target,g=_.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,M=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",M)),l.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let x=0,v=d.length;x<v;x++){const S=d[x],E=f[x],A=p[x],F=_[x],T=g[x];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const b=n._createAnimationTracks(S,E,A,F,T);if(b)for(let N=0;N<b.length;N++)m.push(b[N])}const M=new e0(r,void 0,m);return Jn(M,i),M})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Jy)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Nf:l.length>1?h=new ht:l.length===1?h=l[0]:h=new bt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Jn(h,r),r.extensions&&Ki(n,h,r),r.matrix!==void 0){const u=new ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new ht;n.name&&(r.name=i.createUniqueName(n.name)),Jn(r,n),n.extensions&&Ki(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Xn||d instanceof Gt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];Pi[r.path]===Pi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Pi[r.path]){case Pi.weights:l=Qs;break;case Pi.rotation:l=er;break;case Pi.translation:case Pi.scale:l=tr;break;default:switch(n.itemSize){case 1:l=Qs;break;case 2:case 3:default:l=tr;break}break}const h=i.interpolation!==void 0?Xy[i.interpolation]:Hr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const p=new l(c[d]+"."+Pi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Sl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof er?Wy:rd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Qy(s,e,t){const n=e.attributes,i=new Si;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){const h=Sl(Ws[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const _=Sl(Ws[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new ri;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Bu(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Ml[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ut.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Jn(s,e),Qy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?jy(s,e.targets,t):s})}const eM=new xy,dc=new Map;function tM(s){if(dc.has(s))return dc.get(s);const e=document.createElement("canvas");e.width=s.width,e.height=s.height;const t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(s,0,0);const n={w:e.width,h:e.height,data:t.getImageData(0,0,e.width,e.height).data};return dc.set(s,n),n}const pc=s=>(s/=255,s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4));async function nM(s,{tint:e,rough:t=.8,metal:n=0,detail:i=0,emissiveMatch:r}={}){const o=await eM.loadAsync(s);o.scene.updateMatrixWorld(!0);const a=[];o.scene.traverse(l=>{if(!l.isMesh)return;let h=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();h.applyMatrix4(l.matrixWorld);const u=h.attributes.position.count,d=new Float32Array(u*3),f=new Float32Array(u*4),p=l.material,_=p.map&&p.map.image?tM(p.map.image):null,g=h.attributes.uv,m=p.color||new De(1,1,1);for(let M=0;M<u;M++){let x=m.r,v=m.g,S=m.b;if(_&&g){const A=Math.min(_.w-1,Math.max(0,Math.floor((g.getX(M)%1+1)%1*_.w))),T=(Math.min(_.h-1,Math.max(0,Math.floor((g.getY(M)%1+1)%1*_.h)))*_.w+A)*4;x*=pc(_.data[T]),v*=pc(_.data[T+1]),S*=pc(_.data[T+2])}let E=0;r&&r(x,v,S,p.name)&&(E=2.2),e&&!E&&([x,v,S]=e(x,v,S,p.name)),d[M*3]=x,d[M*3+1]=v,d[M*3+2]=S,f[M*4]=t,f[M*4+1]=n,f[M*4+2]=E,f[M*4+3]=i}for(const M of Object.keys(h.attributes))M!=="position"&&M!=="normal"&&h.deleteAttribute(M);h.setAttribute("color",new _t(d,3)),h.setAttribute("pbr",new _t(f,4)),a.push(h)});const c=eo(a,!1);return c.computeBoundingBox(),{geo:c,size:c.boundingBox.getSize(new I),minY:c.boundingBox.min.y}}class iM{constructor(e=140){this.cell=e,this.chunks=new Map,this.count=0}addGeo(e,t){const n=new I().setFromMatrixPosition(t),i=Math.floor(n.x/this.cell)+","+Math.floor(n.z/this.cell);this.chunks.has(i)||this.chunks.set(i,[]);const r=e.clone();if(r.applyMatrix4(t),t.determinant()<0){const o=r.attributes.position.array,a=r.attributes.normal.array;for(let c=0;c<o.length;c+=9)for(let l=0;l<3;l++){let h=o[c+3+l];o[c+3+l]=o[c+6+l],o[c+6+l]=h,h=a[c+3+l],a[c+3+l]=a[c+6+l],a[c+6+l]=h}}this.chunks.get(i).push(r),this.count++}add(e,t,n,i,r=0,o=1,a){const c=new ze().compose(new I(t,n,i),new qn().setFromEuler(new En(a?.rx||0,r,a?.rz||0)),typeof o=="number"?new I(o,o,o):o);this.addGeo(e.geo,c)}build(e,{castShadow:t=!1,material:n}={}){const i=[];for(const r of this.chunks.values()){const o=eo(r,!1);if(!o)continue;o.computeBoundingSphere();const a=new ot(o,n||rh());a.castShadow=t,a.receiveShadow=!0,a.matrixAutoUpdate=!1,e.add(a),i.push(a);for(const c of r)c.dispose()}return this.chunks.clear(),i}}function Li(s,e=28,t={}){const n=[],i=[],r=e;for(const c of s){const l=c.n??3;for(let h=0;h<r;h++){const u=h/r*Math.PI*2,d=Math.cos(u),f=Math.sin(u);let p=Math.sign(d)*Math.pow(Math.abs(d),2/l)*c.w,_=Math.sign(f)*Math.pow(Math.abs(f),2/l)*c.h;_<0&&c.bot&&(_*=1-c.bot),_>0&&c.top&&(_*=1+c.top*(1-Math.abs(d))),n.push(p+(c.x||0),_+c.y,c.z)}}for(let c=0;c<s.length-1;c++)for(let l=0;l<r;l++){const h=c*r+l,u=c*r+(l+1)%r,d=(c+1)*r+l,f=(c+1)*r+(l+1)%r;i.push(h,d,u,u,d,f)}if(t.caps!==!1){const c=(l,h)=>{const u=s[l],d=n.length/3;n.push(u.x||0,u.y,u.z);for(let f=0;f<r;f++){const p=l*r+f,_=l*r+(f+1)%r;h?i.push(d,p,_):i.push(d,_,p)}};c(0,s[0].z<s[s.length-1].z),c(s.length-1,!(s[0].z<s[s.length-1].z))}const a=new pt;return a.setAttribute("position",new qe(n,3)),a.setIndex(i),a.computeVertexNormals(),a}function Di(s,e=4){const t=[],n=Object.keys(s[0]),i=r=>s[Math.max(0,Math.min(s.length-1,r))];for(let r=0;r<s.length-1;r++)for(let o=0;o<e;o++){const a=o/e,c={};for(const l of n){const h=i(r-1)[l]??s[r][l],u=s[r][l],d=i(r+1)[l]??u,f=i(r+2)[l]??d,p=a*a,_=p*a;c[l]=.5*(2*u+(-h+d)*a+(2*h-5*u+4*d-f)*p+(-h+3*u-3*d+f)*_)}t.push(c)}return t.push({...s[s.length-1]}),t}function sM(s,e,t,{closedU:n=!1}={}){const i=[],r=[],o=[],a=n?e:e+1;for(let l=0;l<=t;l++)for(let h=0;h<a;h++){const u=s(h/e,l/t);i.push(u[0],u[1],u[2]),r.push(h/e,l/t)}for(let l=0;l<t;l++)for(let h=0;h<e;h++){const u=n?(h+1)%e:h+1,d=l*a+h,f=l*a+u,p=(l+1)*a+h,_=(l+1)*a+u;o.push(d,f,p,f,_,p)}const c=new pt;return c.setAttribute("position",new qe(i,3)),c.setAttribute("uv",new qe(r,2)),c.setIndex(o),c.computeVertexNormals(),c}function zu(s,e=32){return new $l(s.map(([t,n])=>new ae(t,n)),e)}function Bs(s,e,t=40,n=8,i=!1){const r=new Jl(s.map(o=>new I(...o)),i);return new eh(r,t,e,n,i)}function Lr(s,e,t=.01,n=12,i=[]){const r=new ki;s.forEach(([a,c],l)=>l?r.lineTo(a,c):r.moveTo(a,c));for(const a of i){const c=new ra;a.forEach(([l,h],u)=>u?c.lineTo(l,h):c.moveTo(l,h)),r.holes.push(c)}const o=new us(r,{depth:e,bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelSegments:3,curveSegments:n});return o.translate(0,0,-e/2),o.computeVertexNormals(),o}function Dr(s,e,t=.01,n=16){const i=new us(s,{depth:e,bevelEnabled:t>0,bevelThickness:t,bevelSize:t*.8,bevelSegments:3,curveSegments:n});return i.translate(0,0,-e/2),i.computeVertexNormals(),i}function ee(s,e,t,n,i,r){const o=new ot(s,e);return n&&o.position.set(...n),i&&o.rotation.set(...i),r&&(typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r)),o.castShadow=!0,o.receiveShadow=!0,t&&t.add(o),o}const Mn=(s,e,t)=>{const n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)},Ii=(s,e=.85,t=0,n=0)=>{const i=new Rt({color:s,roughness:e,metalness:t});return i.userData.detail=n,i},Fo=(s,e=2.5)=>new Rt({color:0,emissive:s,emissiveIntensity:e}),Fe={stone:Ii(6972528,.85,0,1),stoneDark:Ii(4341064,.9,0,1),roof:Ii(2762547,.7,.15,2),roofCopper:Ii(3099208,.6,.4,2),iron:Ii(1578524,.45,.7),gold:Ii(16762976,.3,1),wood:Ii(2759188,.8),plaster:Ii(4866120,.9,0,1),warm:Fo(16752704,2.4),crimson:Fo(16719936,2.6),purple:Fo(10502399,2.2),candle:Fo(16765056,3)};function bl(s,e,t){const n=new ki;n.moveTo(-s/2,0),n.lineTo(s/2,0),n.lineTo(0,t),n.closePath();const i=new us(n,{depth:e,bevelEnabled:!1});return i.translate(0,0,-e/2),i}function Nr(s,e,t=0){const n=new ki;return n.moveTo(-s/2,0),n.lineTo(-s/2,e*.55),n.quadraticCurveTo(-s/2,e*.95,0,e),n.quadraticCurveTo(s/2,e*.95,s/2,e*.55),n.lineTo(s/2,0),n.closePath(),n}function Tl(s,e,t=8){return new zi(s,e,t,1)}function Yo(s,e,t,n,i=1){ee(new it(.9*i,2.2*i,.9*i),Fe.stone,s,[e,t+1.1*i,n]),ee(Tl(.62*i,3.2*i,4),Fe.stone,s,[e,t+2.2*i+1.6*i,n],[0,Math.PI/4,0]),ee(new Ut(.16*i,6,4),Fe.gold,s,[e,t+5.5*i,n])}function rM(){const s=new ht,e=[],t=(n,i,r,o,a,c,l=0)=>e.push({tex:n,w:i,h:r,pos:[o,a,c],ry:l});ee(new it(22,26,64),Fe.stone,s,[0,13,-32]),ee(bl(23.5,64.5,14),Fe.roof,s,[0,26,-32]);for(const n of[-1,1]){ee(new it(8,14,60),Fe.stone,s,[n*15,7,-32]),ee(new it(9,.8,61),Fe.roof,s,[n*15.2,15.3,-32],[0,0,n*-.38]);for(let i=0;i<7;i++){const r=-6-i*8.6;ee(new it(2,18,2.6),Fe.stone,s,[n*20,9,r]),Yo(s,n*20,18,r,.8),ee(Bs([[n*20,15,r],[n*17,21,r],[n*13.5,23.5,r],[n*11,24,r]],.55,10,5),Fe.stone,s),i<6&&(t(null,2.4,6.5,n*19.05,6.5,r-4.3,n*Math.PI/2),t(null,2.2,7,n*11.05,19,r-4.3,n*Math.PI/2))}}ee(new It(11,11,26,16,1,!1,Math.PI/2,Math.PI),Fe.stone,s,[0,13,-64]),ee(new zi(11.6,12,16,1,!1,Math.PI/2,Math.PI),Fe.roof,s,[0,32,-64]),ee(new It(4.2,4.6,10,8),Fe.stone,s,[0,37,-40]),ee(Tl(4.4,36,8),Fe.roofCopper,s,[0,60,-40],[0,Math.PI/8,0]),ee(new Ut(.6,8,6),Fe.gold,s,[0,78.4,-40]),ee(new it(24,34,6),Fe.stone,s,[0,17,1]),ee(bl(24,6,10),Fe.stone,s,[0,34,1]),Yo(s,0,43.5,1,1);for(let n=0;n<4;n++)ee(Dr(Nr(9-n*1.3,13-n*1.4),.9,.1,8),n%2?Fe.stoneDark:Fe.stone,s,[0,0,4.1+.25-n*.5]);ee(new Ql(Nr(4.8,8.4)),Fe.warm,s,[0,0,2.6]),ee(new sn(6.3,.7,8,40),Fe.stone,s,[0,22,4.2]),t("rose",12.4,12.4,0,22,4.1,0);for(let n=-4;n<=4;n++)ee(Dr(Nr(1.6,3.2),.6,.05,6),Fe.stoneDark,s,[n*2.3,30.5,4.1]);for(const n of[-1,1]){const i=n*15.5;ee(new it(11,46,11),Fe.stone,s,[i,23,0]);for(const[r,o]of[[-5.5,5.5],[5.5,5.5],[-5.5,-5.5],[5.5,-5.5]])ee(new it(1.8,46,1.8),Fe.stone,s,[i+r,23,o]),Yo(s,i+r,46,o,1.1);for(const[r,o,a]of[[0,5.55,0],[n*5.55,0,n*Math.PI/2]])t(null,2.4,9,i+r,37,o,a),t(null,2,6,i+r+0,22,o+0,a);ee(new It(4.6,5.4,4,8),Fe.stone,s,[i,48,0],[0,Math.PI/8,0]),ee(Tl(5.2,30,8),Fe.roof,s,[i,65,0],[0,Math.PI/8,0]),ee(new Ut(.55,8,6),Fe.gold,s,[i,80.3,0]),ee(new it(.25,3.2,.25),Fe.gold,s,[i,82,0]),ee(new it(1.6,.25,.25),Fe.gold,s,[i,82.5,0])}for(let n=0;n<4;n++)ee(new it(30-n*2,.5,4-n*.6),Fe.stoneDark,s,[0,.25+n*.5,6+1.8-n*.6]);return{group:s,glass:e}}function oM(s,e){const t=new ht,n=new ln({map:Lu(64,160,"#ff7a3c"),color:new De(2.2,1.6,1.4),fog:!0}),i=new ln({map:Lu(64,160,"#ff2448"),color:new De(2.2,1.4,1.6),fog:!0}),r=new ln({map:my(),color:new De(2.4,2,2.2),fog:!0});let o=0;for(const a of s){const c=new ot(new Tn(a.w,a.h),a.tex==="rose"?r:o++%3?n:i);a.tex==="rose"&&(c.geometry=new Js(a.w/2,40)),c.position.set(...a.pos),c.rotation.y=a.ry,c.position.applyMatrix4(e),c.rotation.y+=Math.atan2(e.elements[8],e.elements[10]),t.add(c)}return t}function ku(s,e){const t=new ht,n=s/2+1.6;for(const f of[-1,1])ee(new it(2.4,13,2.4),Fe.stone,t,[f*n,6.5,0]),ee(new it(3.2,1.2,3.2),Fe.stoneDark,t,[f*n,.6,0]),Yo(t,f*n,13,0,1),ee(new it(.2,.2,1.4),Fe.iron,t,[f*(n-1.3),8,.9]),ee(new it(.6,.9,.6),Fe.warm,t,[f*(n-1.3),7.4,1.5]);const i=Nr(n*2+2.4,17),r=Nr(n*2-2.4,15);i.holes.push(new ra(r.getPoints(24))),ee(new us(i,{depth:1.6,bevelEnabled:!1,curveSegments:24}),Fe.stone,t,[0,0,-.8]);const o=r.getPoints(40).filter(f=>f.y>8).map(f=>[f.x,f.y+.15,.9]);o.length>2&&ee(Bs(o,.12,60,5),Fe.crimson,t);const a=document.createElement("canvas");a.width=1024,a.height=192;const c=a.getContext("2d"),l=c.createLinearGradient(0,0,0,192);l.addColorStop(0,"#2a0712"),l.addColorStop(1,"#12030a"),c.fillStyle=l,c.fillRect(0,0,1024,192),c.fillStyle="#ff2d55",c.fillRect(0,0,1024,8),c.fillRect(0,184,1024,8);for(let f=0;f<32;f++)c.fillStyle=f%2?"#f2e6d8":"#111",c.fillRect(f*32,150,32,16),c.fillStyle=f%2?"#111":"#f2e6d8",c.fillRect(f*32,166,32,16);c.font="600 92px Cinzel, Georgia, serif",c.textAlign="center",c.textBaseline="middle",c.fillStyle="#ffe9ee",c.shadowColor="#ff2d55",c.shadowBlur=24,c.fillText(e,512,78);const h=new bi(a);h.colorSpace=At,h.anisotropy=8;const u=new ot(new Tn(n*1.5,n*1.5*192/1024),new Rt({map:h,emissive:16777215,emissiveMap:h,emissiveIntensity:.55,roughness:.8,side:nn}));u.position.set(0,11.2,.95),t.add(u);const d=u.clone();return d.rotation.y=Math.PI,d.position.z=-.95,t.add(d),t}function aM(){const s=new ht;return ee(new It(.32,.42,.6,8),Fe.iron,s,[0,.3,0]),ee(new It(.09,.13,5.4,8),Fe.iron,s,[0,3.2,0]),ee(new sn(.5,.05,5,16,Math.PI),Fe.iron,s,[.5,5.6,0],[0,0,0]),ee(new It(.02,.02,.5,4),Fe.iron,s,[1,5.35,0]),ee(new It(.34,.22,.14,6),Fe.iron,s,[1,5.05,0]),ee(new It(.26,.2,.62,6),Fe.warm,s,[1,4.66,0]),ee(new zi(.38,.4,6),Fe.iron,s,[1,5.3,0]),ee(new It(.16,.24,.12,6),Fe.iron,s,[1,4.3,0]),s.userData.light=new I(1,4.66,0),s}function Hu(s,e=8,t=9,n=9){const i=new ht,r=s()<.5?Fe.plaster:Fe.stone;ee(new it(e,n,t),r,i,[0,n/2,0]);const o=e*(.8+s()*.3);ee(bl(e+.8,t+.8,o),Fe.roof,i,[0,n,0],[0,Math.PI/2*(s()<.3?1:0),0]);for(const a of[n*.48,n*.98])ee(new it(e+.1,.3,t+.1),Fe.wood,i,[0,a,0]);for(let a=0;a<2;a++)for(let c=-1;c<=1;c++){if(s()<.25)continue;const l=s()<.6,h=n*(.25+a*.48);ee(new it(1.1,1.7,.2),l?s()<.2?Fe.crimson:Fe.warm:Fe.iron,i,[c*e*.3,h,t/2+.02]),ee(new it(1.4,.18,.4),Fe.stoneDark,i,[c*e*.3,h-.95,t/2+.1])}return ee(new it(1.6,2.6,.2),Fe.wood,i,[0,1.3,t/2+.03]),s()<.7&&ee(new it(1,3,1),Fe.stoneDark,i,[e*.25,n+o*.6,-t*.2]),i}function cM(s=16){const e=new ht;ee(new It(3.4,3.8,s,10),Fe.stone,e,[0,s/2,0]);for(let t=0;t<10;t++){const n=t/10*Math.PI*2;ee(new it(1.2,1.4,1),Fe.stone,e,[Math.cos(n)*3.6,s+.7,Math.sin(n)*3.6],[0,-n,0])}return ee(new zi(4,7,10),Fe.roof,e,[0,s+4.5,0]),ee(new it(.9,2,.3),Fe.warm,e,[0,s*.65,3.6]),e}function lM(){const s=document.createElement("canvas");s.width=128,s.height=320;const e=s.getContext("2d");e.fillStyle="#7a0a1e",e.fillRect(0,0,128,320),e.beginPath(),e.moveTo(0,280),e.lineTo(64,320),e.lineTo(128,280),e.lineTo(128,330),e.lineTo(0,330),e.closePath(),e.globalCompositeOperation="destination-out",e.fill(),e.globalCompositeOperation="source-over",e.fillStyle="#ffd27a",e.fillRect(0,0,128,10),e.fillRect(8,0,6,280),e.fillRect(114,0,6,280),e.fillStyle="#120308",e.translate(64,140),e.beginPath(),e.moveTo(0,-12),e.bezierCurveTo(-20,-30,-44,-24,-54,-6),e.quadraticCurveTo(-40,-8,-36,6),e.quadraticCurveTo(-26,-2,-18,8),e.quadraticCurveTo(-8,4,0,22),e.quadraticCurveTo(8,4,18,8),e.quadraticCurveTo(26,-2,36,6),e.quadraticCurveTo(40,-8,54,-6),e.bezierCurveTo(44,-24,20,-30,0,-12),e.fill();const t=new bi(s);return t.colorSpace=At,t}function hM(s){const e=new ht,t=new jt({side:Jt,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uMoon:{value:s.clone().normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:["uniform float uTime; uniform vec3 uMoon; varying vec3 vDir;","float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }","float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }","float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*n(p); p*=2.03; a*=.5; } return v; }","void main(){"," vec3 d = normalize(vDir); float y = d.y;"," vec3 zen = vec3(0.012,0.010,0.035), mid = vec3(0.05,0.022,0.09), hor = vec3(0.30,0.06,0.13);"," vec3 c = mix(hor, mid, smoothstep(0.0, 0.25, y)); c = mix(c, zen, smoothstep(0.25, 0.9, y));"," if (y < 0.0) c = mix(hor*0.6, vec3(0.02,0.012,0.03), smoothstep(0.0,-0.2,y));"," float md = max(dot(d, uMoon), 0.0);"," c += vec3(0.55,0.07,0.12)*pow(md, 60.0)*1.2 + vec3(0.35,0.05,0.12)*pow(md, 6.0)*0.35 + vec3(0.12,0.02,0.06)*pow(md,2.0)*0.2;"," vec2 sp = d.xz/(abs(y)+0.25);"," float cl = fbm(sp*1.4 + vec2(uTime*0.012, uTime*0.004)); cl = smoothstep(0.48, 0.85, cl) * smoothstep(0.0, 0.18, y);"," vec3 cloudCol = mix(vec3(0.05,0.03,0.08), vec3(0.55,0.12,0.2), pow(md, 4.0));"," vec2 st = d.xz/(y+1.0)*420.0; float s = h(floor(st)); float tw = 0.6+0.4*sin(uTime*2.0 + s*60.0);"," float star = step(0.9965, s) * smoothstep(0.05, 0.3, y) * tw * (1.0-cl);"," c += vec3(0.9,0.85,1.0)*star*1.4;"," c = mix(c, cloudCol, cl*0.85);"," gl_FragColor = vec4(c, 1.0);","}"].join(`
`)}),n=new ot(new Ut(1200,48,24),t);n.renderOrder=-10,n.frustumCulled=!1,e.add(n);const i=s.clone().normalize(),r=new Bh(new dl({map:py(),fog:!1,depthWrite:!1,color:new De(1.6,1.25,1.25)}));r.scale.setScalar(150),r.position.copy(i).multiplyScalar(1e3),r.renderOrder=-9,e.add(r);const o=new Bh(new dl({map:id("#ff3050"),fog:!1,depthWrite:!1,blending:Oi,opacity:.55}));return o.scale.setScalar(520),o.position.copy(i).multiplyScalar(1010),o.renderOrder=-9,e.add(o),e.userData.update=(a,c)=>{t.uniforms.uTime.value=a,e.position.copy(c)},e}function uM(s){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}const Zi=(s,e,t)=>{const n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)};function fM(s){s.updateMatrixWorld(!0);const e=[];s.traverse(n=>{n.isMesh&&!n.material.map&&e.push(mi(n,n.matrixWorld))});const t=eo(e,!1);return t.computeBoundingBox(),{geo:t}}const dM=(s,e)=>e.from<=e.to?s>=e.from&&s<e.to:s>=e.from||s<e.to;async function pM({track:s,def:e,renderer:t,scene:n,quality:i="medium",onProgress:r=()=>{}}){const o=uM(1234),a=new ht;n.add(a);const c=s.N,l=s.f,h=s.W,u=s.wall,d=i==="low"?.55:i==="medium"?.8:1;gy(uy(),fy());const f=R=>{const O=R/c;return(e.sections.find(B=>dM(O,B))||{type:"moor"}).type};if(e.jump){const R=Math.floor(e.jump.u*c),O=Math.floor(e.jump.len/s.ds);s.jumpRange=[R,R+O],s.jump=B=>{const U=B-R;if(U<0||U>O)return 0;const L=U/O;return e.jump.h*Math.pow(L,1.6)}}const p=[];let _=0,g=1;for(let R=0;R<c;R++){_+=s.ds;const O=f(R);if(_>=(O==="town"?19:O==="graveyard"?30:O==="forest"?46:O==="ramparts"?34:40)){if(_=0,g=-g,s.jumpRange&&R>s.jumpRange[0]-20&&R<s.jumpRange[1]+40)continue;const U=g*(h/2+3.1),L=s.pos(R*s.ds,U);p.push({x:L.x,y:L.y,z:L.z,h:s.heading(R),side:g,i:R,lx:L.x+s.rightX(R)*-g*1,lz:L.z+s.rightZ(R)*-g*1})}}const m=new De(1,.55,.25),M=(R,O,B)=>{let U=0,L=0,W=0;for(const he of p){const Te=R-he.lx,ke=O-he.lz,Ze=Te*Te+ke*ke;if(Ze>240)continue;const Qe=Math.pow(1-Ze/240,2)*2.5;U+=m.r*Qe,L+=m.g*Qe,W+=m.b*Qe}B[0]=U,B[1]=L,B[2]=W},x=hy(i==="low"?256:512),v=Math.floor(c/2),S=(R,O,B,U,L,W,he,Te=0,ke)=>{const Ze=[],Qe=[],xt=[],mt=[],$t=[0,0,0],pn=[];for(let Kt=0;Kt<=v;Kt++){const kt=Kt*2%c;pn.push(!ke||ke(kt));for(let gn=0;gn<=B;gn++){const rn=R+(O-R)*(gn/B),Kn=l.x[kt]+s.rightX(kt)*rn,Hi=l.z[kt]+s.rightZ(kt)*rn,ba=s.height(kt,0,rn)+Te;Ze.push(Kn,ba,Hi),Qe.push(rn*L,Kt*2*s.ds*U),he(Kn,Hi,rn,kt,$t),xt.push($t[0],$t[1],$t[2])}}for(let Kt=0;Kt<v;Kt++)if(!(!pn[Kt]||!pn[Kt+1]))for(let kt=0;kt<B;kt++){const gn=Kt*(B+1)+kt,rn=gn+1,Kn=gn+B+1,Hi=Kn+1;O>R?mt.push(gn,rn,Kn,rn,Hi,Kn):mt.push(gn,Kn,rn,rn,Kn,Hi)}const Yt=new pt;Yt.setAttribute("position",new qe(Ze,3)),Yt.setAttribute("uv",new qe(Qe,2)),Yt.setAttribute("color",new qe(xt,3)),Yt.setIndex(mt),Yt.computeVertexNormals();const mn=new ot(Yt,W);return mn.receiveShadow=!0,a.add(mn),mn},E=new Rt({map:x.map,normalMap:x.normalMap,roughnessMap:x.roughnessMap,roughness:1,metalness:0,vertexColors:!0,envMapIntensity:.55});E.normalScale.set(1.1,1.1);const A=[0,0,0];S(-h/2,h/2,i==="low"?8:14,1/2.6,1/2.6,E,(R,O,B,U,L)=>{M(R,O,A);const he=.42-Zi(h/2-1.5,h/2,Math.abs(B))*.25;L[0]=he*.9+A[0],L[1]=he*.9+A[1],L[2]=he*1.06+A[2]});{const R=document.createElement("canvas");R.width=256,R.height=32;const O=R.getContext("2d");for(let he=0;he<16;he++)for(let Te=0;Te<2;Te++)O.fillStyle=(he+Te)%2?"#eee":"#111",O.fillRect(he*16,Te*16,16,16);const B=new bi(R);B.colorSpace=At;const U=Math.floor(e.startU*c),L=s.pos(U*s.ds,0),W=new ot(new Tn(h,2),new Rt({map:B,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3}));W.rotation.set(-Math.PI/2,0,0),W.rotation.z=s.heading(U)+Math.PI/2,W.position.set(L.x,L.y+.03,L.z),W.receiveShadow=!0,a.add(W),W.rotation.order="YXZ",W.rotation.set(-Math.PI/2,s.heading(U),0)}const F=new Rt({map:dy(),roughness:.55,vertexColors:!0}),T=R=>Math.abs(l.k[R])>.012;for(const R of[-1,1])S(R*h/2,R*(h/2+1.4),2,1/4,1,F,(O,B,U,L,W)=>{M(O,B,A),W[0]=.75+A[0],W[1]=.75+A[1],W[2]=.75+A[2]},.04,T);const b=new Rt({map:Iu(256,[34,30,30]),roughness:.95,vertexColors:!0});b.map.repeat.set(1,1);for(const R of[-1,1])S(R*h/2,R*(u+1.2),4,1/5,1/5,b,(O,B,U,L,W)=>{M(O,B,A),W[0]=.7+A[0],W[1]=.7+A[1],W[2]=.75+A[2]},-.02);r(.2),await new Promise(R=>setTimeout(R,0));const N=R=>{const O=[],B=[],U=[[0,-.6],[0,1],[.15,1.05],[.7,1.05],[.85,1],[.85,-.6]];for(let xt=0;xt<=v;xt++){const mt=xt*2%c,pn=f(mt)==="ramparts"&&R<0?4.2:1,Yt=s.height(mt,0,R*(u+.4));for(const[mn,Kt]of U){const kt=R*(u+.4+mn),gn=l.x[mt]+s.rightX(mt)*kt,rn=l.z[mt]+s.rightZ(mt)*kt;O.push(gn,Yt+(Kt>0?Kt*pn:Kt),rn)}}const L=U.length;for(let xt=0;xt<v;xt++)for(let mt=0;mt<L-1;mt++){const $t=xt*L+mt,pn=$t+1,Yt=$t+L,mn=Yt+1;R>0?B.push($t,Yt,pn,pn,Yt,mn):B.push($t,pn,Yt,pn,mn,Yt)}const W=new pt;W.setAttribute("position",new qe(O,3)),W.setIndex(B);const he=W.toNonIndexed();he.computeVertexNormals();const Te=he.attributes.position.count,ke=new Float32Array(Te*3),Ze=new Float32Array(Te*4);for(let xt=0;xt<Te;xt++){const mt=he.attributes.position.getX(xt),$t=he.attributes.position.getZ(xt);M(mt,$t,A),ke[xt*3]=.17+A[0]*.55,ke[xt*3+1]=.16+A[1]*.55,ke[xt*3+2]=.2+A[2]*.55,Ze[xt*4]=.85,Ze[xt*4+3]=1}he.setAttribute("color",new _t(ke,3)),he.setAttribute("pbr",new _t(Ze,4));const Qe=new ot(he,rh());Qe.receiveShadow=!0,a.add(Qe)};N(-1),N(1);const k=Array.from(l.x),X=Array.from(l.z),J=Math.min(...k)-320,K=Math.max(...k)+320,Y=Math.min(...X)-320,ce=Math.max(...X)+320,Q=i==="low"?110:170,_e=Math.round(Q*(ce-Y)/(K-J)),Me=[];for(let R=0;R<c;R+=6)Me.push(R);const Ee=(R,O)=>Math.sin(R*.013+1.3)*Math.cos(O*.011)*.6+Math.sin(R*.031+O*.027)*.3+Math.sin(R*.07-O*.05)*.1,Ve=new Tn(K-J,ce-Y,Q,_e);Ve.rotateX(-Math.PI/2),Ve.translate((J+K)/2,0,(Y+ce)/2);const tt=Ve.attributes.position,ft=new Float32Array(tt.count*3);for(let R=0;R<tt.count;R++){const O=tt.getX(R),B=tt.getZ(R);let U=1e18,L=0;for(const xt of Me){const mt=(l.x[xt]-O)**2+(l.z[xt]-B)**2;mt<U&&(U=mt,L=xt)}const W=Math.sqrt(U),he=l.y[L]-.35,Te=Zi(u+4,u+70,W),ke=Ee(O,B)*6+Zi(80,300,W)*(18+Ee(B,O)*26),Ze=Math.min(he,0)+ke-1+(l.y[L]>4?-l.y[L]*.25*Zi(u,u+40,W):0);tt.setY(R,W<u+2?he-.3:he+(Ze-he)*Te),M(O,B,A);const Qe=.5+.12*Ee(O*3,B*3);ft[R*3]=Qe*.9+A[0]*.6,ft[R*3+1]=Qe*.95+A[1]*.6,ft[R*3+2]=Qe*1.05+A[2]*.6}Ve.setAttribute("color",new _t(ft,3)),Ve.computeVertexNormals();const at=Iu(256,[30,36,28]);at.repeat.set((K-J)/12,(ce-Y)/12);const ne=new ot(Ve,new Rt({map:at,vertexColors:!0,roughness:.95}));ne.receiveShadow=!0,a.add(ne);const oe=(R,O)=>{let B=1e18,U=0;for(const Ze of Me){const Qe=(l.x[Ze]-R)**2+(l.z[Ze]-O)**2;Qe<B&&(B=Qe,U=Ze)}const L=Math.sqrt(B),W=l.y[U]-.35,he=Zi(u+4,u+70,L),Te=Ee(R,O)*6+Zi(80,300,L)*(18+Ee(O,R)*26),ke=Math.min(W,0)+Te-1+(l.y[U]>4?-l.y[U]*.25*Zi(u,u+40,L):0);return{y:L<u+2?W-.3:W+(ke-W)*he,dist:L}};r(.35),await new Promise(R=>setTimeout(R,0));const be=new I(...e.moonDir).normalize(),Ne=hM(be);n.add(Ne),n.fog=new Hl(1575970,i==="low"?.0042:.0036);const Ie=new Jf(6055080,1708054,.5);n.add(Ie);const We=new vl(13812991,1.55);if(We.position.copy(be).multiplyScalar(80),n.add(We),n.add(We.target),i!=="low"){We.castShadow=!0;const R=i==="high"?2048:1024;We.shadow.mapSize.set(R,R);const O=We.shadow.camera;O.left=-38,O.right=38,O.top=38,O.bottom=-38,O.near=1,O.far=200,We.shadow.bias=-6e-4,We.shadow.normalBias=.04}const vt=new vl(9067775,.6);vt.position.set(-be.x,.5,-be.z).multiplyScalar(60),n.add(vt);const D=new iM(160),le=[],re=[],te=(R,O,B,U=[1,.6,.3],L=1)=>{le.push(R,O,B),re.push(U[0]*L,U[1]*L,U[2]*L)};{const R=e.cathedral,{group:O,glass:B}=rM(),U=oe(R.x,R.z).y,L=new ze().compose(new I(R.x,U-.3,R.z),new qn().setFromEuler(new En(0,R.rot,0)),new I(1,1,1));O.updateMatrixWorld(!0),O.traverse(W=>{W.isMesh&&D.addGeo(mi(W,W.matrixWorld),L)}),a.add(oM(B,L)),te(R.x,U+22,R.z+5,[1,.25,.4],2.4);for(const W of[-1,1])te(R.x+W*15.5,U+37,R.z+6,[1,.5,.25],1.2);te(R.x,U+4,R.z+4,[1,.55,.25],2)}{const R=Math.floor(e.startU*c)-6,O=s.pos(R*s.ds,0),B=ku(h,"EVE · CRIMSON CATHEDRAL");B.position.set(O.x,s.height(R,0,0)-.1,O.z),B.rotation.y=s.heading(R),a.add(B),B.updateMatrixWorld(!0);const U=[];B.traverse(W=>{W.isMesh&&!W.material.map&&U.push(W)});for(const W of U)D.addGeo(mi(W,W.matrixWorld),new ze),W.parent.remove(W);const L=new I(s.rightX(R),0,s.rightZ(R));for(const W of[-1,1])te(O.x+L.x*W*(h/2+.3),O.y+7.4,O.z+L.z*W*(h/2+.3),[1,.55,.25],1.6)}for(const R of e.gates||[]){const O=Math.floor(R*c),B=s.pos(O*s.ds,0),U=ku(h+2,"");U.scale.set(1,1.15,2.2),U.position.set(B.x,s.height(O,0,0)-.1,B.z),U.rotation.y=s.heading(O),U.updateMatrixWorld(!0),U.traverse(L=>{L.isMesh&&!L.material.map&&D.addGeo(mi(L,L.matrixWorld),new ze)});for(const L of[-1,1])for(const W of[-1,1]){const he=s.pos((O+W*2)*s.ds,L*(h/2+.6));te(he.x,he.y+7.4,he.z,[1,.55,.25],1.4)}}const ie=fM(aM());for(const R of p){const O=R.h+(R.side>0?Math.PI/2:-Math.PI/2)+Math.PI;D.add(ie,R.x,R.y-.05,R.z,O+Math.PI,1),te(R.lx,R.y+4.66,R.lz,[1,.58,.28],1.25)}r(.45),await new Promise(R=>setTimeout(R,0));const ge=R=>(O,B,U)=>[O*R,B*R,U*R],fe=R=>(O,B,U,L)=>{const W=(O+B+U)/3;return/wood|bark|trunk/i.test(L)?[W*.5,W*.38,W*.34]:[W*.22*R,W*.42*R,W*.4*R]},ue=(R,O,B)=>{const U=(R+O+B)/3;return[(U*.55+R*.25)*.6,(U*.5+O*.2)*.6,(U*.6+B*.3)*.62]},je={},Ye=R=>new URL("assets/kit/"+R,globalThis.__ASSET_BASE||document.baseURI).href,C=[["grave/gravestone-cross",{tint:ue}],["grave/gravestone-round",{tint:ue}],["grave/gravestone-decorative",{tint:ue}],["grave/gravestone-broken",{tint:ue}],["grave/gravestone-wide",{tint:ue}],["grave/gravestone-cross-large",{tint:ue}],["grave/crypt-large",{tint:(R,O,B)=>ue(R,O,B).map(U=>U*.55),detail:1}],["grave/crypt",{tint:(R,O,B)=>ue(R,O,B).map(U=>U*.55),detail:1}],["grave/iron-fence",{tint:ge(.35),rough:.5,metal:.6}],["grave/pine-crooked",{tint:fe(.9)}],["grave/pine-fall-crooked",{tint:(R,O,B)=>{const U=(R+O+B)/3;return[U*.35,U*.3,U*.3]}}],["grave/candle-multiple",{emissiveMatch:(R,O,B)=>R>.6&&O>.35&&B<.3}],["grave/lantern-candle",{emissiveMatch:(R,O,B)=>R>.6&&O>.35&&B<.3,tint:ge(.5)}],["grave/pillar-obelisk",{tint:ue}],["grave/cross-column",{tint:ue}],["grave/pumpkin-carved",{emissiveMatch:(R,O,B)=>R>.7&&O>.5&&B<.2}],["grave/rocks-tall",{tint:ue}],["grave/coffin-old",{tint:ge(.6)}],["grave/fire-basket",{emissiveMatch:(R,O,B)=>R>.6&&O>.25&&B<.2}],["nature/tree_pineTallA_detailed",{tint:(R,O,B)=>[R*.2,O*.27,B*.32]}],["nature/tree_pineTallC_detailed",{tint:(R,O,B)=>[R*.2,O*.27,B*.32]}],["nature/rock_tallA",{tint:ue}],["nature/rock_tallE",{tint:ue}],["nature/rock_largeC",{tint:ue}],["nature/stump_old",{tint:ge(.6)}],["nature/mushroom_redTall",{emissiveMatch:(R,O,B,U)=>/mushroom|red/i.test(U)&&R>.3&&O<.2}],["nature/plant_bushLarge",{tint:fe(1)}],["nature/log_large",{tint:ge(.6)}],["castle/tower-hexagon-base",{tint:ue,detail:1}],["castle/tower-hexagon-mid",{tint:ue,detail:1}],["castle/tower-hexagon-top",{tint:ue}],["castle/tower-hexagon-roof",{tint:(R,O,B)=>[R*.5,O*.15,B*.2]}],["castle/flag-banner-long",{tint:(R,O,B)=>[Math.max(R,.4)*.8,O*.15,B*.2]}]];let y=0;await Promise.all(C.map(async([R,O])=>{try{je[R.split("/")[1]]=await nM(Ye(R+".glb"),O)}catch(B){console.warn("prop",R,B)}r(.45+.3*(++y/C.length))}));const G=(R,O)=>O/Math.max(.01,R.size.y),q=(R,O,B)=>{const U=s.project(R,O,-1);return Math.abs(U.d)>u+B},se=(R,O,B,U,L=o()*Math.PI*2,W=.05)=>{const he=je[R];if(!he)return!1;const Te=oe(O,B);return D.add(he,O,Te.y-W,B,L,G(he,U)),!0},j=(R,O)=>({x:l.x[R]+s.rightX(R)*O,z:l.z[R]+s.rightZ(R)*O});for(let R=0;R<c;R+=2){const O=f(R);for(const B of[-1,1])if(O==="graveyard"){if(o()<.42*d){const U=B*(u+2.5+o()*26),L=j(R,U);q(L.x,L.z,1.5)&&se(["gravestone-cross","gravestone-round","gravestone-decorative","gravestone-broken","gravestone-wide","gravestone-cross-large"][Math.floor(o()*6)],L.x,L.z,1.2+o()*.9,s.heading(R)+(o()-.5)*.6+(B>0?-Math.PI/2:Math.PI/2))}if(R%8===0){const U=j(R,B*(u+1)),L=je["iron-fence"];L&&(oe(U.x,U.z),D.add(L,U.x,s.height(R,0,B*(u+1))+1,U.z,s.heading(R)+Math.PI/2,new I(s.ds*8/L.size.x*1.02,1.9,1.6)))}if(o()<.03*d){const U=j(R,B*(u+12+o()*22));q(U.x,U.z,6)&&se(o()<.5?"crypt-large":"crypt",U.x,U.z,6+o()*3,s.heading(R)+(B>0?-Math.PI/2:Math.PI/2))}if(o()<.05*d){const U=j(R,B*(u+2+o()*10));if(q(U.x,U.z,1)){se("candle-multiple",U.x,U.z,.6);const L=oe(U.x,U.z);te(U.x,L.y+.5,U.z,[1,.6,.25],.5)}}if(o()<.06*d){const U=j(R,B*(u+8+o()*40));q(U.x,U.z,4)&&se(o()<.6?"pine-crooked":"pine-fall-crooked",U.x,U.z,9+o()*6)}if(o()<.012){const U=j(R,B*(u+3+o()*6));if(q(U.x,U.z,1)){se("pumpkin-carved",U.x,U.z,.9);const L=oe(U.x,U.z);te(U.x,L.y+.5,U.z,[1,.5,.1],.7)}}if(o()<.02){const U=j(R,B*(u+4+o()*20));q(U.x,U.z,2)&&se(o()<.5?"pillar-obelisk":"cross-column",U.x,U.z,3+o()*2)}}else if(O==="forest"||O==="moor"){const U=O==="forest"?.55:.12;for(let L=0;L<2;L++)if(o()<U*d){const W=B*(u+2.5+Math.pow(o(),1.6)*60),he=j(R,W);q(he.x,he.z,2)&&se(["tree_pineTallA_detailed","tree_pineTallC_detailed","tree_pineTallA_detailed","tree_pineTallC_detailed","pine-crooked","pine-fall-crooked","tree_pineTallA_detailed"][Math.floor(o()*7)],he.x,he.z,10+o()*9)}if(o()<.08*d){const L=j(R,B*(u+2+o()*18));q(L.x,L.z,1.5)&&se(["rock_tallA","rock_tallE","rock_largeC","stump_old","log_large","plant_bushLarge"][Math.floor(o()*6)],L.x,L.z,1+o()*2.5)}if(O==="forest"&&o()<.05*d){const L=j(R,B*(u+1.5+o()*6));if(q(L.x,L.z,.8)){se("mushroom_redTall",L.x,L.z,.8+o()*.6);const W=oe(L.x,L.z);te(L.x,W.y+.6,L.z,[.8,.2,1],.55)}}if(O==="moor"&&o()<.05*d){const L=j(R,B*(u+3+o()*30));q(L.x,L.z,1.5)&&se(["gravestone-broken","rocks-tall","gravestone-round"][Math.floor(o()*3)],L.x,L.z,1.2+o())}}else if(O==="town"){if(R%14===0&&o()<.92){const U=B*(u+8+o()*3),L=j(R,U),W=e.cathedral;if(Math.hypot(L.x-W.x,L.z-(W.z-25))<62||!q(L.x,L.z,4))continue;const he=8+o()*6,Te=Hu(o,8+o()*3,8+o()*3,he),ke=oe(L.x,L.z);if(Te.position.set(L.x,ke.y-.2,L.z),Te.rotation.y=s.heading(R)+(B>0?-Math.PI/2:Math.PI/2),Te.updateMatrixWorld(!0),Te.traverse(Ze=>{Ze.isMesh&&D.addGeo(mi(Ze,Ze.matrixWorld),new ze)}),Te.traverse(Ze=>{if(Ze.isMesh&&Ze.material.emissive&&Ze.material.emissiveIntensity>1){const Qe=new I;Ze.getWorldPosition(Qe),te(Qe.x,Qe.y,Qe.z,[1,.55,.25],.55)}}),o()<.6*d){const Ze=j(R,B*(u+22+o()*6));if(q(Ze.x,Ze.z,14)&&Math.hypot(Ze.x-W.x,Ze.z-(W.z-25))>62){const Qe=Hu(o,9,9,10+o()*6),xt=oe(Ze.x,Ze.z);Qe.position.set(Ze.x,xt.y-.2,Ze.z),Qe.rotation.y=Te.rotation.y,Qe.updateMatrixWorld(!0),Qe.traverse(mt=>{mt.isMesh&&D.addGeo(mi(mt,mt.matrixWorld),new ze)})}}}}else if(O==="ramparts"){if(B<0&&R%60===0){const U=j(R,B*(u+4)),L=cM(14+o()*6),W=s.height(R,0,B*(u+1));L.position.set(U.x,W-1,U.z),L.rotation.y=s.heading(R),L.updateMatrixWorld(!0),L.traverse(he=>{he.isMesh&&D.addGeo(mi(he,he.matrixWorld),new ze)}),te(U.x,W+9,U.z,[1,.55,.25],.9)}if(B<0&&R%4===0){const U=j(R,B*(u+.8)),L=new it(.85,1,s.ds*2.2),W=new ot(L,Fe.stone);W.position.set(U.x,s.height(R,0,B*(u+.4))+4.4+.5,U.z),W.rotation.y=s.heading(R),W.updateMatrixWorld(!0),D.addGeo(mi(W,W.matrixWorld),new ze)}if(B>0&&o()<.08*d){const U=j(R,B*(u+6+o()*40));q(U.x,U.z,3)&&se(["tree_pineTallA_detailed","tree_pineTallC_detailed","pine-crooked"][Math.floor(o()*3)],U.x,U.z,8+o()*8)}}}{const R=lM(),O=[];for(let B=0;B<c;B+=24){if(f(B)!=="ramparts")continue;const U=j(B,-(u+0)),L=new Tn(1.6,4),W=new ze().compose(new I(U.x,s.height(B,0,-u)+2.6,U.z),new qn().setFromEuler(new En(0,s.heading(B)+Math.PI/2,0)),new I(1,1,1));L.applyMatrix4(W),O.push(L)}if(O.length){const B=new ot(eo(O),new Rt({map:R,transparent:!0,alphaTest:.5,side:nn,roughness:.9,emissive:3342344}));a.add(B)}}{const R=(J+K)/2,O=(Y+ce)/2,B=Math.max(K-J,ce-Y)*.75,U=new It(B,B,1,96,1,!0),L=U.attributes.position;for(let he=0;he<L.count;he++)if(L.getY(he)>0){const Te=Math.atan2(L.getZ(he),L.getX(he));L.setY(he,40+55*Math.abs(Math.sin(Te*3.1))*(.5+.5*Math.sin(Te*7.3+1))+20*Math.sin(Te*17))}else L.setY(he,-20);U.computeVertexNormals();const W=new ot(U,new ln({color:1182232,side:Jt,fog:!1}));W.position.set(R,0,O),W.renderOrder=-5,a.add(W)}D.build(a,{castShadow:!1}),r(.85),await new Promise(R=>setTimeout(R,0));const Re=new pt;Re.setAttribute("position",new qe(le,3)),Re.setAttribute("color",new qe(re,3));const me=new Vs(Re,new Hs({map:id("#ffffff"),size:1.7,sizeAttenuation:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Oi,opacity:.75,fog:!1}));me.frustumCulled=!1,a.add(me);const Ce=new pt;Ce.setAttribute("position",new qe([0,0,.4,-1.2,.1,-.1,0,0,-.3,0,0,.4,0,0,-.3,1.2,.1,-.1,0,0,.4,-.5,0,-.3,0,0,-.3,0,0,.4,0,0,-.3,.5,0,-.3],3));const Pe=new ln({color:328455,side:nn}),de={uTime:{value:0}};Pe.onBeforeCompile=R=>{R.uniforms.uTime=de.uTime,R.vertexShader=`uniform float uTime;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += abs(position.x) * sin(uTime*16.0 + float(gl_InstanceID)*1.7) * 0.9;`)};const xe=i==="low"?14:30,Oe=new Xl(Ce,Pe,xe);Oe.frustumCulled=!1,a.add(Oe);const Ue=Array.from({length:xe},(R,O)=>({r:20+o()*40,h:40+o()*40,sp:.2+o()*.35,ph:o()*6.28,cx:e.cathedral.x+(o()-.5)*30,cz:e.cathedral.z-30+(o()-.5)*30,s:.9+o()*.8})),ve=new bt;let Xe=null;if(i!=="low"){const O=new Float32Array(1500),B=new Float32Array(500*3),U=new Float32Array(500);for(let Te=0;Te<500;Te++){const ke=Math.floor(o()*c),Ze=j(ke,(o()-.5)*2*(u+25));O[Te*3]=Ze.x,O[Te*3+1]=l.y[ke]+.5+o()*6,O[Te*3+2]=Ze.z;const Qe=f(ke)==="forest";B[Te*3]=Qe?.7:1,B[Te*3+1]=Qe?.3:.45,B[Te*3+2]=Qe?1:.2,U[Te]=o()*100}const L=new pt;L.setAttribute("position",new _t(O,3)),L.setAttribute("color",new _t(B,3)),L.setAttribute("seed",new _t(U,1));const W=new Hs({map:oa(),size:.16,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Oi}),he={uTime:{value:0}};W.onBeforeCompile=Te=>{Te.uniforms.uTime=he.uTime,Te.vertexShader=`uniform float uTime; attribute float seed;
`+Te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += vec3(sin(uTime*0.5+seed)*1.5, sin(uTime*0.8+seed*1.3)*0.8, cos(uTime*0.4+seed)*1.5);`)},Xe=new Vs(L,W),Xe.userData.u=he,Xe.frustumCulled=!1,a.add(Xe)}let z=null;if(i==="high"||i==="medium"){const R=i==="high"?70:40,O=[];for(let U=0;U<R;U++){let L;do L=Math.floor(o()*c);while(!["graveyard","forest","moor"].includes(f(L)));const W=j(L,(o()<.5?-1:1)*(u+2+o()*18));O.push(W.x,l.y[L]+1.2,W.z)}const B=new pt;B.setAttribute("position",new qe(O,3)),z=new Vs(B,new Hs({map:oa(),size:26,sizeAttenuation:!0,color:6965888,transparent:!0,opacity:.16,depthWrite:!1})),z.frustumCulled=!1,a.add(z)}return r(1),{root:a,moonLight:We,moonDir:be,lamps:p,sky:Ne,update(R,O,B){Ne.userData.update(R,O),de.uTime.value=R;for(let U=0;U<xe;U++){const L=Ue[U],W=R*L.sp+L.ph;ve.position.set(L.cx+Math.cos(W)*L.r,L.h+Math.sin(W*2.3)*4,L.cz+Math.sin(W)*L.r),ve.rotation.set(0,-W,Math.sin(W*3)*.3),ve.scale.setScalar(L.s),ve.updateMatrix(),Oe.setMatrixAt(U,ve.matrix)}Oe.instanceMatrix.needsUpdate=!0,Xe&&(Xe.userData.u.uTime.value=R),B&&(We.target.position.copy(B),We.position.copy(B).addScaledVector(be,90))}}}const Ko={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class lr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const mM=new ga(-1,1,1,-1,0,1);class gM extends pt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}}const _M=new gM;class oh{constructor(e){this._mesh=new ot(_M,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class od extends lr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wr.clone(e.uniforms),this.material=new jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new oh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Vu extends lr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class vM extends lr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class xM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new On(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ni}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new od(Ko),this.copyPass.material.blending=xi,this.clock=new p0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Vu!==void 0&&(o instanceof Vu?n=!0:o instanceof vM&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class yM extends lr{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new De}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const MM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class nr extends lr{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new On(r,o,{type:ni}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new On(r,o,{type:ni});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new On(r,o,{type:ni});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=MM;this.highPassUniforms=Wr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wr.clone(Ko.uniforms),this.blendMaterial=new jt({uniforms:this.copyUniforms,vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader,blending:Oi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new ln,this._fsQuad=new oh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=nr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=nr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}nr.BlurDirectionX=new ae(1,0);nr.BlurDirectionY=new ae(0,1);const Oo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class SM extends lr{constructor(){super(),this.uniforms=Wr.clone(Oo.uniforms),this.material=new Xm({name:Oo.name,uniforms:this.uniforms,vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader}),this._fsQuad=new oh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===of?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===af?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Il?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===cf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}Je.opaque_fragment.includes("EVE_GUARD")||(Je.opaque_fragment=`// EVE_GUARD
outgoingLight = min(outgoingLight, vec3(4.0));
if (any(isnan(outgoingLight))) outgoingLight = vec3(0.0);
`+Je.opaque_fragment);const bM={uniforms:{tDiffuse:{value:null},uVig:{value:.9},uBoost:{value:0},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:["uniform sampler2D tDiffuse; uniform float uVig; uniform float uBoost; uniform float uTime; varying vec2 vUv;","void main(){"," vec2 c = vUv - 0.5; float r = length(c);"," vec2 uv = vUv - c * uBoost * 0.035 * r;"," vec3 col = texture2D(tDiffuse, uv).rgb;"," if (uBoost > 0.01) { col = mix(col, (texture2D(tDiffuse, uv - c*0.02*uBoost).rgb + texture2D(tDiffuse, uv - c*0.04*uBoost).rgb)*0.5, 0.5*uBoost*smoothstep(0.2,0.6,r)); }"," col *= mix(1.0, smoothstep(0.95, 0.25, r), uVig);"," col = mix(col, col*vec3(1.05,0.97,1.08), 0.25);"," gl_FragColor = vec4(col, 1.0);","}"].join(`
`)};function TM(s,e){const t=new oy({canvas:s,antialias:e!=="high"?e==="medium":!0,powerPreference:"high-performance",stencil:!1});return t.outputColorSpace=At,t.toneMapping=Il,t.toneMappingExposure=1.15,t.shadowMap.enabled=e!=="low",t.shadowMap.type=nf,t}class ad{constructor(e,t,n,i){if(this.r=e,this.scene=t,this.camera=n,this.q=i,this.dpr=Math.min(i==="low"?1:i==="medium"?1.3:1.75,devicePixelRatio),e.setPixelRatio(this.dpr),i!=="low"){const r=new On(1,1,{type:ni,samples:i==="high"?4:0});this.composer=new xM(e,r),this.composer.addPass(new yM(t,n)),this.bloom=new nr(new ae(256,256),i==="high"?.85:.75,.55,.82),this.composer.addPass(this.bloom),this.composer.addPass(new SM),this.grade=new od(bM),this.composer.addPass(this.grade)}this.resize()}resize(){const e=innerWidth,t=innerHeight;this.r.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.composer&&(this.composer.setPixelRatio(this.dpr),this.composer.setSize(e,t),this.q==="medium"&&(this.bloom.resolution.set(e/2,t/2),this.bloom.setSize(Math.floor(e*this.dpr/2),Math.floor(t*this.dpr/2))))}render(e=0,t=0){this.composer?(this.grade.uniforms.uBoost.value=e,this.composer.render()):this.r.render(this.scene,this.camera)}}let wl=!0;function wM(s){wl=s!=="low"}const Mi=new Map;function os(s,{metal:e=.55,rough:t=.32,clear:n=1,sheen:i}={}){const r="p"+s+e+t+n+wl;if(Mi.has(r))return Mi.get(r);const o=wl?new jn({color:s,metalness:e,roughness:t,clearcoat:n,clearcoatRoughness:.08,envMapIntensity:1.2}):new Rt({color:s,metalness:e,roughness:Math.max(.2,t-.05),envMapIntensity:1.3});return Mi.set(r,o),o}function Et(s,e=.6,t=0,n={}){const i="s"+s+e+t+JSON.stringify(n);if(Mi.has(i))return Mi.get(i);const r=new Rt({color:s,roughness:e,metalness:t,...n});return Mi.set(i,r),r}function Kr(s,e=2.5){const t="g"+s+e;if(Mi.has(t))return Mi.get(t);const n=new Rt({color:0,emissive:s,emissiveIntensity:e,roughness:.4});return Mi.set(t,n),n}const Vn=()=>Et(12104900,.34,1,{envMapIntensity:1.4}),Gu=()=>Et(16766830,.2,1,{envMapIntensity:1.8}),Ds=()=>Et(15921910,.3,1,{envMapIntensity:1.6}),EM=()=>Et(1315350,.85,0),AM=()=>Et(1710112,.45,.3),Zn={fr:.27,rr:.32,track:.66,fz:.82,rz:-.78};function Wu(s,e){const t=document.createElement("canvas");t.width=t.height=256;const n=t.getContext("2d");n.clearRect(0,0,256,256),n.fillStyle=e,n.strokeStyle=e,n.lineJoin="round",s==="bat"?(n.translate(128,132),n.beginPath(),n.moveTo(0,-18),n.lineTo(-8,-34),n.lineTo(-12,-14),n.bezierCurveTo(-40,-40,-80,-36,-112,-10),n.quadraticCurveTo(-90,-6,-84,14),n.quadraticCurveTo(-70,0,-54,10),n.quadraticCurveTo(-44,-2,-30,14),n.quadraticCurveTo(-18,6,0,34),n.quadraticCurveTo(18,6,30,14),n.quadraticCurveTo(44,-2,54,10),n.quadraticCurveTo(70,0,84,14),n.quadraticCurveTo(90,-6,112,-10),n.bezierCurveTo(80,-36,40,-40,12,-14),n.lineTo(8,-34),n.closePath(),n.fill()):(n.font="bold 150px Georgia",n.textAlign="center",n.textBaseline="middle",n.fillText(s,128,140));const i=new bi(t);return i.colorSpace=At,i.anisotropy=4,i}function RM(s,e,t,n){const i=new ht,r=[],o=e/2,a=s*.62;r.push([a,-o*.92]);for(let p=0;p<=10;p++){const _=-Math.PI/2+p/10*Math.PI;r.push([s-.05+Math.cos(_)*.05,Math.sin(_)*o])}r.push([a,o*.92]);const c=zu(r.map(([p,_])=>[p,_]).reverse(),36);ee(c,EM(),i,null,[0,0,Math.PI/2]);for(const p of[-.32,0,.32])ee(new sn(s-.002,.008,4,40),Et(591882,.95),i,[p*o,0,0],[0,Math.PI/2,0]);const l=os(t.rim??t.accent,{metal:.85,rough:.25,clear:.6}),h=zu([[.001,.02],[a*.95,.005],[a*1.02,-.03],[a*.98,-o*.85]],32);ee(h,l,i,[o*.55*1,0,0],[0,0,-Math.PI/2]);const d=[],f=t.rimStyle==="disc"?0:5;if(f){for(let p=0;p<f*2;p++){const _=p/(f*2)*Math.PI*2+Math.PI/2,g=p%2?a*.32:a*.9;d.push([Math.cos(_)*g,Math.sin(_)*g])}ee(Lr(d,.03,.012,2),Vn(),i,[o*.62,0,0],[0,Math.PI/2,0])}else ee(new It(a*.85,a*.85,.03,28),Vn(),i,[o*.6,0,0],[0,0,Math.PI/2]);return ee(new It(a*.2,a*.24,.05,16),Et(1118481,.3,.8),i,[o*.68,0,0],[0,0,Math.PI/2]),ee(new It(a*.1,a*.1,.06,12),Kr(t.glow,2.2),i,[o*.7,0,0],[0,0,Math.PI/2]),i}function CM(s,e){const t=new ki;t.moveTo(0,e*.5),t.bezierCurveTo(s*.25,e*1.05,s*.6,e*1.1,s*.92,e*1.35),t.lineTo(s,e*1.55),t.lineTo(s*.97,e*1.05);const n=[.97,.74,.5,.26,.04];for(let i=0;i<n.length-1;i++){const r=n[i]*s,o=n[i+1]*s,a=e*(.55-i*.06);t.quadraticCurveTo((r+o)/2,e*.1+i*e*.08-a*.15,o,e*(.32+i*.03))}return t.lineTo(0,e*.3),t.closePath(),t}function cd(s){const e=new ht;e.name="kart";const t=new ht;t.name="body",t.userData.keep=!0,e.add(t);const n=os(s.paint,{metal:.6,rough:.28}),i=os(s.accent,{metal:.7,rough:.25}),r=os(s.accent2??s.accent,{metal:.5,rough:.35}),o=Kr(s.glow,3),a=Kr(s.glow2??s.glow,2.6);ee(Li(Di([{z:1.05,w:.18,h:.03,y:.15,n:4},{z:.6,w:.52,h:.04,y:.14,n:5},{z:-.6,w:.58,h:.04,y:.14,n:5},{z:-1.1,w:.5,h:.04,y:.16,n:5}],5),24),AM(),t);const c=s.nose==="gothic";ee(Li(Di([{z:1.32,w:c?.03:.12,h:.035,y:.26,n:2.4,top:0},{z:1.18,w:c?.13:.2,h:.07,y:.27,n:2.6,top:.2},{z:.95,w:.27,h:.11,y:.3,n:2.8,top:.35},{z:.62,w:.36,h:.15,y:.33,n:3.2,top:.4},{z:.3,w:.42,h:.18,y:.35,n:3.4,top:.35},{z:.08,w:.44,h:.13,y:.31,n:3.6,top:.1},{z:-.35,w:.44,h:.08,y:.25,n:4,top:0},{z:-.62,w:.42,h:.1,y:.27,n:4,top:.1},{z:-.9,w:.36,h:.16,y:.34,n:3.2,top:.2},{z:-1.14,w:.26,h:.12,y:.33,n:2.8,top:.1},{z:-1.22,w:.12,h:.06,y:.31,n:2.4,top:0}],5),36),n,t),ee(Li(Di([{z:1.25,w:.012,h:.012,y:.3,n:2},{z:.95,w:.035,h:.035,y:.41,n:2},{z:.62,w:.045,h:.04,y:.5,n:2},{z:.32,w:.03,h:.03,y:.555,n:2}],6),12),i,t);const h=new ht;t.add(h),ee(Li(Di([{z:.55,w:.05,h:.05,y:.27,n:2.5},{z:.38,w:.12,h:.1,y:.28,n:3},{z:0,w:.15,h:.12,y:.29,n:3.4,top:.15},{z:-.45,w:.14,h:.11,y:.29,n:3.4},{z:-.68,w:.08,h:.07,y:.27,n:3}],5),24),r,h,[.5,0,0]),ee(new sn(.075,.018,8,20),Vn(),h,[.5,.29,.39],[0,0,0],[1.4,1,1]),ee(new Js(.07,20),a,h,[.5,.29,.385],[0,Math.PI,0],[1.4,1,1]);const u=h.clone();u.scale.x=-1,t.add(u);for(const S of[1,-1])ee(Bs([[.05*S,.3,1.24],[.22*S,.36,.95],[.36*S,.42,.55],[.43*S,.42,.2],[.45*S,.33,-.3],[.41*S,.38,-.85],[.25*S,.4,-1.14]],.012,48,6),o,t);for(const S of[1,-1]){const E=Lr([[0,0],[.13,.035],[.16,.07],[.03,.05]],.02,.006,4),A=ee(E,o,t,[S*.11,.34,1.07],[-.25,S*.55,S*-.12]);S<0&&(A.scale.x=-1)}if(s.emblem){const S=new ot(new Tn(.34,.34),new Rt({map:Wu(s.emblem,"#ffffff"),transparent:!0,emissive:s.glow,emissiveMap:Wu(s.emblem,"#ffffff"),emissiveIntensity:1.6,color:0,roughness:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));S.position.set(0,.425,.8),S.rotation.set(-Math.PI/2+.38,0,0),t.add(S)}ee(Li(Di([{z:1.36,w:.62,h:.012,y:.16,n:6},{z:1.2,w:.7,h:.025,y:.17,n:6},{z:1.06,w:.66,h:.012,y:.19,n:6}],4),20),i,t);for(const S of[1,-1])ee(Lr([[0,0],[.32,0],[.26,.12],[.1,.24],[.02,.1]],.025,.008,4),n,t,[S*.7,.13,1.04],[0,-Math.PI/2,0]);ee(Bs([[-.62,.22,-1.2],[-.5,.24,-1.32],[.5,.24,-1.32],[.62,.22,-1.2]],.03,30,8),Vn(),t);const d=Et(s.seat??3805006,.85,0),f=new ki;f.moveTo(-.24,0),f.lineTo(-.24,.22),f.quadraticCurveTo(-.22,.4,0,.5),f.quadraticCurveTo(.22,.4,.24,.22),f.lineTo(.24,0),f.closePath(),ee(Dr(f,.08,.03,18),d,t,[0,.3,-.5],[-.22,0,0]),ee(Dr(f,.05,.015,18),i,t,[0,.29,-.56],[-.22,0,0],[1.12,1.06,1]),ee(Li(Di([{z:0,w:.22,h:.04,y:.3,n:4},{z:-.2,w:.25,h:.06,y:.31,n:4},{z:-.45,w:.24,h:.05,y:.31,n:4}],4),16),d,t);const p=new ht;p.name="steer",p.userData.keep=!0,p.position.set(0,.62,.3),p.rotation.x=-.9,t.add(p),ee(new sn(.15,.022,10,32),Et(1118228,.5),p),ee(new It(.035,.035,.03,12),o,p,[0,0,0],[Math.PI/2,0,0]);for(const S of[0,2.1,4.2])ee(new it(.02,.15,.015),Vn(),p,[Math.sin(S)*.075,Math.cos(S)*.075,0],[0,0,-S]);ee(new It(.02,.025,.3,8),Vn(),t,[0,.52,.42],[-.9+Math.PI/2,0,0]),t.userData.steer=p;const _=new ht;_.position.set(0,.42,-.95),t.add(_),ee(new it(.36,.14,.22),Et(1907234,.4,.8),_);for(let S=0;S<5;S++)ee(new it(.4,.012,.24),Vn(),_,[0,-.05+S*.03,0]);const g=[];for(const S of[1,-1]){const E=new ht;E.position.set(S*.2,.47,-1.18),E.rotation.x=-.55,t.add(E),ee(new It(.05,.04,.32,16,1,!0),Vn(),E,[0,0,0],[Math.PI/2,0,0]),ee(new sn(.05,.012,8,18),Vn(),E,[0,0,-.16]),ee(new Js(.045,16),a,E,[0,0,-.14],[0,Math.PI,0]);const A=new bt;A.position.set(0,0,-.2),E.add(A),g.push(A)}e.userData.exhausts=g;const m=new ht;m.position.set(0,.92,-1.2),t.add(m);for(const S of[1,-1])ee(new It(.018,.022,.42,8),Vn(),m,[S*.14,-.2,.04],[.2,0,S*-.12]);if(s.spoiler==="batwing"){const S=CM(.8,.25);for(const E of[1,-1]){const A=ee(Dr(S,.03,.01,10),r,m,[E*.05,-.1,0],[-.45,0,E*.06]);E<0&&(A.scale.x=-1);const F=new ht;A.add(F);const T=o;for(const b of[.26,.5,.74])ee(Bs([[.02,.17,.025],[b*.8,.25*1.12,.025]],.008,6,5),T,F);ee(Bs([[0,.13,.025],[.2,.26,.025],[.48,.275,.025],[.74,.33,.025],[.8,.385,.025]],.011,24,5),T,F)}ee(Lr([[0,-.05],[.07,0],[.05,.09],[0,.14],[-.05,.09],[-.07,0]],.07,.015,6),i,m,[0,-.06,0],[-.45,0,0]),ee(new Ut(.026,12,8),o,m,[0,-.02,.06])}else{ee(Li(Di([{z:.12,w:.62,h:.01,y:0,n:6},{z:0,w:.64,h:.03,y:.02,n:6},{z:-.12,w:.62,h:.012,y:.05,n:6}],4),18),i,m);for(const S of[1,-1])ee(new it(.02,.16,.3),n,m,[S*.64,0,0])}const M=[],x=(S,E,A,F)=>{const T=new ht;T.position.set(S,A,E),e.add(T);const b=RM(A,F?.22:.3,s,F);S<0&&(b.scale.x=-1),b.userData.keep=!0,T.add(b),M.push({piv:T,w:b,r:A,front:F}),ee(new It(.02,.02,Math.abs(S)-.3,6),Vn(),e,[S/2+Math.sign(S)*.15,A,E],[0,0,Math.PI/2])};x(Zn.track,Zn.fz,Zn.fr,!0),x(-.66,Zn.fz,Zn.fr,!0),x(Zn.track+.04,Zn.rz,Zn.rr,!1),x(-.66-.04,Zn.rz,Zn.rr,!1),e.userData.wheels=M,e.userData.body=t;const v=new bt;return v.position.set(0,.36,-.28),t.add(v),e.userData.seat=v,e}function ld(s,{speed:e=0,steer:t=0,dt:n=.016,roll:i=0,pitch:r=0}){const o=s.userData;for(const a of o.wheels)a.w.rotation.x+=e/a.r*n,a.front&&(a.piv.rotation.y=t*.45);o.body.userData.steer&&(o.body.userData.steer.rotation.z=-t*1.2),o.body.rotation.z=i,o.body.rotation.x=r}const ls=Math.PI/180;function hd(s,e,t){const n=e*ls,i=t*ls;return new I(s*Math.sin(n)*Math.sin(i),s*Math.cos(n),s*Math.sin(n)*Math.cos(i))}function PM(s={}){const t=document.createElement("canvas");t.width=t.height=1024;const n=t.getContext("2d"),i=h=>(h+70)/140*1024,r=h=>(h-50)/80*1024;n.fillStyle="#e4ae92",n.fillRect(0,0,1024,1024);for(const h of[-1,1]){const u=n.createRadialGradient(i(h*52),r(112),0,i(h*52),r(112),160);u.addColorStop(0,"rgba(150,80,70,0.18)"),u.addColorStop(1,"rgba(150,80,70,0)"),n.fillStyle=u,n.fillRect(0,0,1024,1024)}for(const h of[-1,1]){const u=n.createRadialGradient(i(h*34),r(104),0,i(h*34),r(104),90);u.addColorStop(0,"rgba(214,92,96,0.32)"),u.addColorStop(1,"rgba(214,92,96,0)"),n.fillStyle=u,n.fillRect(0,0,1024,1024)}for(const h of[-1,1]){const u=i(h*24),d=r(90),f=138,p=74,_=n.createRadialGradient(u,d-14,10,u,d-10,120);_.addColorStop(0,"rgba(40,14,48,0.75)"),_.addColorStop(.55,"rgba(70,24,70,0.35)"),_.addColorStop(1,"rgba(70,24,70,0)"),n.fillStyle=_,n.beginPath(),n.ellipse(u,d-8,130,84,0,0,Math.PI*2),n.fill(),n.save(),n.translate(u,d),n.scale(h,1),n.beginPath(),n.moveTo(-f/2,6),n.bezierCurveTo(-f*.25,-p*.75,f*.3,-p*.8,f/2,-10),n.bezierCurveTo(f*.28,p*.62,-f*.25,p*.55,-f/2,6),n.closePath(),n.fillStyle="#f6eee8",n.fill(),n.save(),n.clip();const g=n.createRadialGradient(4,-2,4,4,-2,34);g.addColorStop(0,"#7a4a22"),g.addColorStop(.6,"#4a2810"),g.addColorStop(1,"#1c0d05"),n.fillStyle=g,n.beginPath(),n.arc(4,-2,33,0,Math.PI*2),n.fill(),n.fillStyle="#070304",n.beginPath(),n.arc(4,-2,14,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.95)",n.beginPath(),n.arc(-8,-14,8,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.6)",n.beginPath(),n.arc(16,8,4,0,Math.PI*2),n.fill(),n.fillStyle="rgba(30,10,20,0.35)",n.fillRect(-f,-p,2*f,22),n.restore(),n.lineCap="round",n.lineJoin="round",n.strokeStyle="#08040a",n.fillStyle="#08040a",n.beginPath(),n.moveTo(-f/2-4,8),n.bezierCurveTo(-f*.25,-p*.82,f*.3,-p*.88,f/2+6,-12),n.lineTo(f/2+44,-38),n.lineTo(f/2+2,-2),n.bezierCurveTo(f*.3,-p*.66,-f*.25,-p*.6,-f/2-4,8),n.fill(),n.lineWidth=9,n.beginPath(),n.moveTo(-f/2-4,8),n.bezierCurveTo(-f*.25,-p*.82,f*.3,-p*.88,f/2+6,-12),n.stroke(),n.lineWidth=5,n.beginPath(),n.moveTo(-f/2+4,10),n.bezierCurveTo(-f*.2,p*.62,f*.28,p*.6,f/2+4,-6),n.stroke(),n.lineWidth=5;for(let m=0;m<6;m++){const M=.35+m*.13,x=-f/2+M*f,v=-p*.62*Math.sin(M*Math.PI)-8;n.beginPath(),n.moveTo(x,v),n.lineTo(x+10+m*3,v-16-m),n.stroke()}n.beginPath(),n.moveTo(-f*.6,-p*1.1),n.bezierCurveTo(-f*.2,-p*1.75,f*.35,-p*1.85,f*.72,-p*1.25),n.bezierCurveTo(f*.32,-p*1.55,-f*.15,-p*1.45,-f*.6,-p*.92),n.closePath(),n.fillStyle="#120a0c",n.fill(),n.restore()}n.strokeStyle="rgba(120,60,50,0.45)",n.lineWidth=5,n.lineCap="round",n.beginPath(),n.moveTo(i(-6),r(105.5)),n.quadraticCurveTo(i(0),r(108.5),i(6),r(105.5)),n.stroke();for(const h of[-1,1])n.fillStyle="rgba(110,50,45,0.5)",n.beginPath(),n.ellipse(i(h*3.2),r(105.2),7,4,0,0,Math.PI*2),n.fill();const o=i(0),a=r(116.5),c=96;n.fillStyle="#9c0f22",n.beginPath(),n.moveTo(o-c,a),n.bezierCurveTo(o-c*.55,a-30,o-c*.2,a-34,o,a-20),n.bezierCurveTo(o+c*.2,a-34,o+c*.55,a-30,o+c,a),n.bezierCurveTo(o+c*.55,a+58,o-c*.55,a+58,o-c,a),n.closePath(),n.fill(),n.strokeStyle="#4a0510",n.lineWidth=5,n.beginPath(),n.moveTo(o-c+6,a+1),n.bezierCurveTo(o-30,a+8,o+30,a+8,o+c-6,a+1),n.stroke(),n.fillStyle="rgba(255,190,200,0.45)",n.beginPath(),n.ellipse(o+12,a+20,30,8,0,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(90,30,30,0.5)",n.lineWidth=4;for(const h of[-1,1])n.beginPath(),n.moveTo(o+h*(c-2),a+1),n.quadraticCurveTo(o+h*(c+10),a-6,o+h*(c+14),a-14),n.stroke();const l=new bi(t);return l.colorSpace=At,l.anisotropy=8,l}function IM(){const s=document.createElement("canvas");s.width=512,s.height=256;const e=s.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,512,256);for(let n=0;n<900;n++){const i=Math.random()*512,r=70+Math.random()*120;e.strokeStyle="rgb("+r+","+r+","+r+")",e.lineWidth=1+Math.random()*2.2,e.beginPath(),e.moveTo(i,0),e.bezierCurveTo(i+6,80,i-6,170,i+(Math.random()-.5)*10,256),e.stroke()}const t=new bi(s);return t.wrapS=Bi,t}function Fs(s,e,t){const n=hd(1,e,t);let i=n.x*.92,r=n.y*1.06,o=n.z*.95;e>95&&(r*=1-.13*Mn(95,175,e));const a=Mn(96,150,e);i*=1-.2*a,o*=1-.05*a,e>100&&(r-=.015*Mn(100,150,e)*Math.max(0,Math.cos(t*ls)));const c=(u,d,f,p)=>Math.exp(-(((t-u)/f)**2)-((e-d)/p)**2),l=Math.max(0,Math.cos(t*ls));let h=0;return h+=.05*Math.exp(-((t/6)**2))*Mn(86,101,e)*(1-Mn(103,108,e)),h+=.035*c(0,103,8,3.5),h-=.018*(c(24,90,10,6)+c(-24,90,10,6)),h+=.02*(c(40,98,14,8)+c(-40,98,14,8)),h+=.022*c(0,118,13,4.5),h+=.012*c(0,140,16,8),o+=h*l,new I(i*s,r*s,o*s)}function mc(s,e,t,n=0){const i=Fs(s,e,t);if(n){const r=Fs(s,e+.5,t).sub(Fs(s,e-.5,t)).cross(Fs(s,e,t+.5).sub(Fs(s,e,t-.5))).normalize();i.addScaledVector(r,-n)}return i}function LM(s){const e=new Ut(1,72,54),t=e.attributes.position,n=e.attributes.uv,i=new I;for(let r=0;r<t.count;r++){i.fromBufferAttribute(t,r).normalize();const o=Math.acos(Math.max(-1,Math.min(1,i.y)))/ls,a=Math.atan2(i.x,i.z)/ls,c=Fs(s,o,a);t.setXYZ(r,c.x,c.y,c.z),n.setXY(r,Math.max(0,Math.min(1,(a+70)/140)),Math.max(0,Math.min(1,1-(o-50)/80)))}return e.computeVertexNormals(),e}function DM(s){const e=r=>1-Math.abs((r%2+2)%2-1),t=r=>{const o=Math.abs(r),a=72+3.2*e(r/6.5)+2.2*e(r/3.7+.4)-3*Math.exp(-(((r+9)/4)**2))+6*Mn(22,44,Math.abs(r)),c=124+4*e(r/5.5)+3*e(r/3.1),l=84,h=121+4*e(r/6)+3*e(r/3.3+.5);let u=a;return u+=(c-a)*Mn(40,52,o),u+=(l-c)*Mn(66,78,o),u+=(h-l)*Mn(90,101,o),u};return sM((r,o)=>{const a=-180+r*360,c=t(a),l=Math.max(.5,o*c),h=Math.abs(a);let u=s*(1.1+.05*Math.cos(l*ls));u+=s*.09*Mn(80,125,l),h<50&&(u+=s*.02*Mn(55,74,l)),u-=s*.07*Mn(.9,1,o)*(l>90?1:.4);const d=hd(u,l,a);return h>38&&h<70&&(d.z+=s*.06*Mn(90,125,l)),[d.x,d.y,d.z]},160,28,{closedU:!1})}function NM(){return Et(14459779,.55,0)}function ud(s,e,t){const n=new ht;return n.name="torso",n.userData.keep=!0,s.add(n),n.rotation.x=-.18,ee(Li(Di([{z:0,w:.15,h:.11,y:.02,n:2.6},{z:0,w:.17,h:.12,y:.14,n:2.6},{z:0,w:.2,h:.12,y:.3,n:2.8},{z:0,w:.14,h:.09,y:.4,n:2.4}].map((i,r)=>({...i,z:i.y,y:0})),5),24),e,n,[0,0,0],[-Math.PI/2,0,0]),n}function Bo(s,e,t,n,i,r){const o=new I(...e),a=new I(...t),c=o.distanceTo(a),l=new Yl((n+i)/2,c,6,12),h=ee(l,r,s);return h.position.copy(o).add(a).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new I(0,1,0),a.clone().sub(o).normalize()),h}function fd(s,e,t,n,i,r,o){const a=[.13,.28,.5],c=[-.13,.28,.5];for(const[l,h]of[[1,a],[-1,c]]){const u=[l*.2,.38,.02],d=[l*.26,.2,.26];Bo(e,u,d,.06,.055,t),Bo(e,d,h,.05,.045,t),ee(new Ut(.062,14,10),t,e,u),ee(new Ut(.05,12,8),i,e,h,null,[1,.85,1.2]),ee(new sn(.05,.012,6,14),n,e,[h[0],h[1],h[2]-.03],[.4,0,0]);const f=[l*.1,.02,0],p=[l*.14,.17,.36],_=[l*.12,0,.72];Bo(e,f,p,.075,.065,r),Bo(e,p,_,.06,.05,r),ee(new it(.11,.12,.2),o,e,[_[0],_[1]-.02,_[2]+.05])}}function dd(){const s=new ht;s.name="eve",s.userData.keep=!0,s.scale.setScalar(1.08);const e=NM(),t=Et(1183766,.4,.2,{envMapIntensity:1.2}),n=Et(1838882,.8,0),i=ud(s,t);ee(new it(.012,.3,.012),Ds(),i,[.04,.2,.13],[.05,0,.1]);for(const d of[1,-1])ee(new it(.09,.2,.02),Et(1446682,.28,.3),i,[d*.08,.3,.115],[-.2,d*.35,d*.25]),ee(new Ut(.012,8,6),Ds(),i,[d*.15,.36,.09]);ee(new Ut(.1,16,10,0,Math.PI*2,0,Math.PI/2),n,i,[0,.34,.07],[.5,0,0],[1,.6,.6]),ee(new It(.062,.07,.1,16),e,i,[0,.47,0]),ee(new It(.068,.072,.07,20),n,i,[0,.45,0]),ee(new sn(.08,.006,6,30),Ds(),i,[0,.42,.03],[Math.PI/2+.35,0,0]),ee(new sn(.095,.005,6,30),Ds(),i,[0,.4,.04],[Math.PI/2+.45,0,0]);const r=.2,o=new ht;o.name="head",o.userData.keep=!0,o.position.set(0,.68,.02),o.scale.setScalar(1.1),i.add(o);const a=new Rt({map:PM(),roughness:.52,metalness:0});ee(LM(r),a,o);const c=mc(r,106.2,0,0);ee(new sn(r*.055,r*.011,8,22),Ds(),o,[c.x,c.y-r*.035,c.z-r*.01],[.35,0,0]);for(const d of[-1,1]){const f=mc(r,124.5,d*12,r*.012);ee(new Ut(r*.026,12,8),Ds(),o,[f.x,f.y,f.z])}const l=[];for(const d of[-1,1]){const f=mc(r,97,d*86,0);ee(new Ut(r*.15,14,10),e,o,[f.x,f.y,f.z],null,[.4,.95,.65]),ee(new Ut(r*.025,8,6),Gu(),o,[f.x*1,f.y+r*.13,f.z-r*.02]);const p=new ht;p.userData.keep=!0,p.position.set(f.x*1.03,f.y-r*.15,f.z+r*.01),o.add(p),ee(new sn(r*.32,r*.048,10,40),Gu(),p,[0,-r*.3,0],[0,Math.PI/2+d*.6,0]),l.push(p)}const h=new Rt({color:789008,roughness:.42,metalness:.1,bumpMap:IM(),bumpScale:.6,side:nn,envMapIntensity:1.5}),u=ee(DM(r),h,o,[0,.006,-.006],null,[.93,1.04,.97]);return u.name="hair",Object.assign(s.userData,{torso:i,head:o,hair:u,earrings:l}),fd(i,s,t,e,Et(1052688,.6),Et(1118229,.5,.1),Et(789006,.3,.3)),s}function UM(s){const e=new ht;e.name="driver",e.userData.keep=!0;const t=os(s.suit??s.paint,{metal:.1,rough:.55,clear:.2}),n=ud(e,t);ee(new it(.3,.04,.24),os(s.accent,{metal:.2,rough:.5,clear:0}),n,[0,.26,.02]);const i=new ht;i.name="head",i.userData.keep=!0,i.position.set(0,.66,.02),n.add(i);const r=os(s.helmet??s.accent,{metal:.5,rough:.2});return ee(new Ut(.22,32,22),r,i,null,null,[1,1.02,1.08]),ee(new Ut(.205,32,16,-Math.PI*.32,Math.PI*.64,Math.PI*.36,Math.PI*.26),Et(657938,.05,.9,{envMapIntensity:2}),i,[0,0,.035],null,[1.02,1.02,1.08]),ee(new sn(.2,.012,6,40,Math.PI),Et(14540253,.3,.8),i,[0,.02,0],[0,Math.PI/2,0]),Object.assign(e.userData,{torso:n,head:i,earrings:[]}),fd(n,e,t,t,Et(1447446,.6),t,Et(1118481,.4)),e}function pd(s,{steer:e=0,t=0,boost:n=0,drift:i=0}){const r=s.userData;r.torso.rotation.z=-e*.16-i*.08,r.head.rotation.y=e*.35,r.head.rotation.z=-e*.08,r.head.rotation.x=-n*.08,r.hair&&(r.hair.rotation.x=-.03-n*.05+Math.sin(t*9)*.008);for(const o of r.earrings)o.rotation.x=.25+n*.3+Math.sin(t*7)*.12,o.rotation.z=e*.3}function FM(s){const e=new Gl,t=new ot(new Ut(50,32,16),new jt({side:Jt,depthWrite:!1,uniforms:{},vertexShader:"varying vec3 vp; void main(){ vp = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vp; void main(){ vec3 d=normalize(vp); float h=d.y; vec3 top=vec3(0.10,0.07,0.20); vec3 hor=vec3(0.45,0.10,0.18); vec3 gr=vec3(0.03,0.02,0.04); vec3 c = h>0.? mix(hor,top,pow(h,0.6)) : mix(hor*0.4,gr,pow(-h,0.5)); gl_FragColor=vec4(c,1.); }"}));e.add(t);const n=(o,a,c,l)=>{const h=new ot(new Tn(l[0],l[1]),new ln({color:new De(o).multiplyScalar(a),side:nn}));h.position.set(...c),h.lookAt(0,0,0),e.add(h)};n(16725328,7,[18,22,-14],[14,14]),n(11563263,3,[-25,10,10],[16,6]),n(16769216,2.2,[0,30,20],[24,4]),n(16744512,1.5,[10,-2,25],[10,3]);const i=new xl(s),r=i.fromScene(e,.02);return i.dispose(),r.texture}const Zr=[{id:"eve",name:"Eve",playable:!0,driver:"eve",track:"crimson-cathedral",tagline:{pl:"Gotycka gitarzystka nocy",en:"Gothic guitarist of the night"},stats:{speed:4,accel:3,handling:4,weight:3},kart:{name:"Nocturne",paint:1182488,accent:11735598,accent2:4002400,glow:16720968,glow2:11685375,rim:10358568,rimStyle:"star",spoiler:"batwing",nose:"gothic",emblem:"bat",seat:3805006},colors:{ui:"#ff2d55",ui2:"#b24dff"}},{id:"slot2",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#ff7ab8"}},{id:"slot3",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#7a5cff"}},{id:"slot4",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#36d6c3"}},{id:"slot5",name:"???",playable:!1,comingSoon:!0,colors:{ui:"#ffb347"}}],md=[{id:"r1",name:"Raven",driver:"helmet",stats:{speed:4,accel:3,handling:3,weight:3},kart:{paint:1911364,accent:5939455,glow:6730751,rim:2838410,spoiler:"wing",nose:"round",rimStyle:"disc",suit:2240847,helmet:9421567}},{id:"r2",name:"Thorn",driver:"helmet",stats:{speed:3,accel:4,handling:3,weight:2},kart:{paint:2112034,accent:8119146,glow:10223482,rim:3107628,spoiler:"wing",nose:"round",rimStyle:"star",suit:2506794,helmet:12055968}},{id:"r3",name:"Ember",driver:"helmet",stats:{speed:4,accel:2,handling:3,weight:4},kart:{paint:4857100,accent:16747050,glow:16752704,rim:9058834,spoiler:"wing",nose:"round",rimStyle:"disc",suit:5907472,helmet:16760944}},{id:"r4",name:"Wisp",driver:"helmet",stats:{speed:3,accel:3,handling:5,weight:2},kart:{paint:14210272,accent:10128639,glow:13154559,rim:7102402,spoiler:"wing",nose:"round",rimStyle:"star",suit:13157590,helmet:16777215}},{id:"r5",name:"Hex",driver:"helmet",stats:{speed:4,accel:3,handling:4,weight:3},kart:{paint:3804976,accent:16732088,glow:16739024,rim:9052010,spoiler:"wing",nose:"round",rimStyle:"disc",suit:4199482,helmet:16751320}}],gc=30,Ji={baseMax:27.5,offroad:.5,boostAdd:.42,driftTiers:[.75,1.5,2.35],driftBoost:[.55,.95,1.35]},Ns=16,zo=(s,e)=>{let t=s-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t};class OM{constructor(e,t,{id:n,isPlayer:i=!1}={}){this.track=e,this.def=t,this.id=n,this.isPlayer=i;const r=t.stats||{speed:3,accel:3,handling:3,weight:3};this.maxV=Ji.baseMax*(.9+r.speed*.035),this.accel=.5+r.accel*.075,this.turn=1.5+r.handling*.1,this.weight=.8+r.weight*.1,this.speedMul=1,this.reset(0,0)}reset(e,t){const n=this.track,i=n.pos(e,t),r=n.idxAt(e);this.x=i.x,this.z=i.z,this.y=i.y,this.vy=0,this.h=n.heading(r),this.vh=this.h,this.v=0,this.steerS=0,this.onGround=!0,this.air=0,this.trick=0,this.trickT=0,this.drift=0,this.driftCharge=0,this.driftTier=0,this.hop=0,this.slip=0,this.boost=0,this.boostKind=0,this.spin=0,this.invuln=0,this.shake=0,this.item=null,this.roulette=0,this.pending=null,this.proj=n.project(this.x,this.z,-1,{}),this.prevLapS=this.lapS(),this.lap=0,this.nextCP=Ns,this.finished=!1,this.finishTime=0,this.lastLapTime=0,this.lapStart=0,this.wrongWay=0,this.offroad=!1,this.events=[],this.lapTimes=[]}lapS(){const e=this.track.length,t=this.track.def.startU*e;return((this.proj.s-t)%e+e)%e}emit(e){this.events.push(e)}giveBoost(e,t=1){this.boost=Math.max(this.boost,e),this.boostKind=t,this.emit({type:"boost",kind:t})}hit(e="spin"){return this.invuln>0||this.spin>0?!1:(this.spin=1.05,this.v*=.35,this.drift=0,this.driftCharge=0,this.boost=0,this.shake=.7,this.emit({type:"hit",kind:e}),!0)}update(e,t,n){const i=this.track,r=i.f;this.events.length=0,this.boost>0&&(this.boost-=t),this.invuln>0&&(this.invuln-=t),this.shake>0&&(this.shake=Math.max(0,this.shake-t*1.6)),this.hop>0&&(this.hop=Math.max(0,this.hop-t*6));let o=e.steer,a=e.throttle,c=e.brake;this.spin>0&&(this.spin-=t,o=0,a=0,c=0,this.spin<=0&&(this.invuln=1)),this.finished&&!this.isPlayer&&(a=.6),this.steerS+=(o-this.steerS)*Math.min(1,t*(this.isPlayer?7:8));const l=this.proj,h=Math.abs(l.d)>i.W/2+.4;this.offroad=h&&this.onGround;let u=this.maxV*this.speedMul;if(this.boost>0?u*=1+Ji.boostAdd:this.offroad&&(u*=Ji.offroad),this.onGround){if(a>0&&this.v>=-.5){const N=u*a;this.v<N?this.v+=(N-this.v)*this.accel*t+3.5*t:this.v+=(N-this.v)*Math.min(1,t*(this.offroad?2.2:.9))}else c>0?this.v>.5?this.v-=34*c*t:this.v=Math.max(-8,this.v-9*c*t):this.v-=Math.sign(this.v)*Math.min(Math.abs(this.v),6*t);this.boost>0&&(this.v=Math.max(this.v,Math.min(u,this.v+40*t))),this.v-=r.ty[l.i]*gc*.25*t}const d=this.onGround&&this.v>9&&this.spin<=0;if(e.drift&&!this.driftHeld&&this.onGround&&this.spin<=0&&(this.hop=1,this.emit({type:"hop"}),this.onGround),e.drift&&d&&!this.drift&&Math.abs(this.steerS)>.25&&this.hop<.95&&(this.drift=Math.sign(this.steerS),this.driftCharge=0,this.driftTier=0,this.emit({type:"driftStart"})),this.drift)if(!e.drift||this.v<6||this.spin>0||this.offroad&&this.v<12)this.driftTier>0&&this.spin<=0&&this.giveBoost(Ji.driftBoost[this.driftTier-1],this.driftTier),this.emit({type:"driftEnd",tier:this.driftTier}),this.drift=0,this.driftCharge=0,this.driftTier=0;else{const N=(this.steerS*this.drift+1)/2;this.driftCharge+=t*(.75+.55*N);const k=this.driftCharge>Ji.driftTiers[2]?3:this.driftCharge>Ji.driftTiers[1]?2:this.driftCharge>Ji.driftTiers[0]?1:0;k!==this.driftTier&&(this.driftTier=k,this.emit({type:"driftTier",tier:k}))}this.driftHeld=!!e.drift;const f=Math.abs(this.v),p=Math.min(1,f/7)*(1-.28*Math.min(1,f/(this.maxV*1.2)));let _;if(this.drift){const N=(this.steerS*this.drift+1)/2;_=this.drift*(.5+.62*N)*this.turn*1.08*p}else _=-0+this.steerS*this.turn*p*Math.sign(this.v||1);this.onGround||(_*=.35),this.spin>0&&(_=0),this.h+=_*t;const g=this.drift?3.2:this.offroad?7:11;this.vh+=zo(this.h,this.vh)*Math.min(1,g*t),this.slip+=((this.drift?this.drift*.38:0)-this.slip)*Math.min(1,t*7);const m=this.x+Math.sin(this.vh)*this.v*t,M=this.z+Math.cos(this.vh)*this.v*t;this.x=m,this.z=M,i.project(this.x,this.z,l.i,l);const x=i.wall-.9;if(Math.abs(l.d)>x){const N=Math.sign(l.d),k=Math.abs(l.d)-x;this.x-=i.rightX(l.i)*N*k,this.z-=i.rightZ(l.i)*N*k;const X=i.heading(l.i),J=zo(this.vh,X),K=(Math.sin(this.vh)*i.rightX(l.i)+Math.cos(this.vh)*i.rightZ(l.i))*N*Math.sign(this.v||1);if(K>.02){const Y=Math.min(1,K);this.v*=1-Math.min(.5,Y*.85);const ce=Math.abs(J)<Math.PI/2?X:X+Math.PI;this.vh=ce+N*.06*Math.sign(this.v),this.h+=zo(ce,this.h)*Math.min(1,Y*1.2),Y>.15&&Math.abs(this.v)>5&&(this.emit({type:"wall",power:Y*Math.abs(this.v)}),this.shake=Math.min(1,.25+Y*.6)),this.drift&&Y>.3&&(this.drift=0,this.driftCharge=0,this.driftTier=0)}i.project(this.x,this.z,l.i,l)}const v=i.height(l.i,l.fr,l.d);if(this.onGround){const N=(v-this.y)/Math.max(t,1e-4);N<this.vy-gc*t*1.5&&this.v>12?(this.onGround=!1,this.air=0,this.trick=0):(this.vy=N,this.y=v)}this.onGround||(this.air+=t,this.vy-=gc*t,this.y+=this.vy*t,e.drift&&!this.trickHeld&&this.air>.05&&!this.trick&&(this.trick=1,this.trickT=0,this.emit({type:"trick"})),this.trick&&(this.trickT+=t),this.y<=v&&(this.y=v,this.onGround=!0,this.vy=0,this.emit({type:"land",air:this.air}),this.trick&&this.air>.3&&this.giveBoost(.75,4),this.trick=0,this.shake=Math.max(this.shake,Math.min(.5,this.air*.6)))),this.trickHeld=!!e.drift;const S=i.length,E=this.lapS(),A=this.prevLapS,F=S/Ns,T=Math.floor(E/F);A>S*.75&&E<S*.25?this.nextCP===Ns&&(this.lap++,this.nextCP=1,this.lap>1&&this.lapTimes.push(n-this.lapStart),this.lapStart=n,this.emit({type:"lap",lap:this.lap})):A<S*.25&&E>S*.75?this.nextCP===1&&this.lap>0&&(this.lap--,this.nextCP=Ns):T===this.nextCP&&this.nextCP<Ns&&this.nextCP++,this.prevLapS=E;const b=Math.cos(zo(this.h,i.heading(l.i)));this.wrongWay=b<-.3&&Math.abs(this.v)>3?this.wrongWay+t:0}raceDist(){const e=this.track.length,t=this.lapS();return this.nextCP===Ns&&t>e*.5?this.lap*e-(e-t):(this.lap-1)*e+t}}function BM(s){for(let e=0;e<s.length;e++)for(let t=e+1;t<s.length;t++){const n=s[e],i=s[t],r=i.x-n.x,o=i.z-n.z,a=r*r+o*o;if(a>2.1*2.1||Math.abs(n.y-i.y)>1.5)continue;const c=Math.sqrt(a)||.01,l=2.1-c,h=r/c,u=o/c,d=i.weight/(n.weight+i.weight),f=1-d;n.x-=h*l*d,n.z-=u*l*d,i.x+=h*l*f,i.z+=u*l*f;const p=(n.v-i.v)*.25;n.v-=p*d*.8,i.v+=p*f*.8,l>.25&&(n.emit({type:"bump"}),i.emit({type:"bump"}),n.shake=Math.max(n.shake,.25),i.shake=Math.max(i.shake,.25))}}const _c={easy:{speed:.8,skill:.5,items:.4,band:.12},normal:{speed:.9,skill:.75,items:.7,band:.1},hard:{speed:1,skill:.95,items:1,band:.05}},zM=(s,e)=>{let t=s-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t};function kM(s){const e=s.N,t=s.f,n=new Float32Array(e),i=s.W;for(let o=0;o<e;o++){let a=0;for(let c=-10;c<=40;c++)a+=t.k[s.wrap(o+c)];a/=51,n[o]=Math.max(-i*.36,Math.min(i*.36,a*260))}const r=new Float32Array(e);for(let o=0;o<e;o++){let a=0;for(let c=-25;c<=25;c++)a+=n[s.wrap(o+c)];r[o]=a/51}return r}class Xu{constructor(e,t,n,i,r){this.k=e,this.t=t,this.line=n,this.diff=i,this.R=r,this.offset=(r()-.5)*t.W*.35,this.offT=0,this.mistake=0,this.itemDelay=1+r()*3,this.driftWant=0,this.skill=i.skill*(.92+r()*.1)}think(e,t,n){const i=this.k,r=this.t,o=r.f,a=i.proj;this.offT-=e,this.offT<0&&(this.offT=2+this.R()*4,this.offset=(this.R()-.5)*r.W*.4);const c=i.raceDist()-n.raceDist();let l=1;const h=this.diff.band;n.finished||(c>40?l=1-h*Math.min(1,(c-40)/120):c<-30&&(l=1+h*Math.min(1.4,(-c-30)/100))),i.speedMul=this.diff.speed*l*(.97+this.skill*.04);const u=7+Math.abs(i.v)*.55,d=r.wrap(a.i+Math.round(u/r.ds));let f=this.line[d]+this.offset*.6;for(const b of t){if(b===i)continue;const N=b.raceDist()-i.raceDist();N>0&&N<9&&Math.abs(b.proj.d-f)<2.2&&(f+=(b.proj.d>f?-1:1)*2.6)}f=Math.max(-r.W/2+1.2,Math.min(r.W/2-1.2,f));const p=o.x[d]+r.rightX(d)*f,_=o.z[d]+r.rightZ(d)*f,g=Math.atan2(p-i.x,_-i.z);let m=zM(g,i.h);this.mistake>0?(this.mistake-=e,m+=.25):this.R()<e*(1-this.skill)*.12&&(this.mistake=.4+this.R()*.5);let M=Math.max(-1,Math.min(1,m*2.4)),x=0;for(let b=4;b<60;b+=4)x=Math.max(x,Math.abs(o.k[r.wrap(a.i+b)]));const v=Math.sqrt(19/Math.max(x,.001))*(.9+this.skill*.25);let S=1,E=0;i.v>v+2&&(S=0,E=Math.min(1,(i.v-v)/8));const A=Math.abs(o.k[a.i]);let F=!1;this.skill>.6&&A>.018&&i.v>14?this.driftWant=Math.min(1,this.driftWant+e*2):this.driftWant=Math.max(0,this.driftWant-e*3),this.driftWant>.5&&(F=!0),i.drift&&-Math.sign(o.k[a.i])!==i.drift&&A>.006&&(F=!1),i.drift&&(M=Math.max(-1,Math.min(1,m*3)));let T=!1;return i.item&&i.roulette<=0&&(this.itemDelay-=e,this.itemDelay<0&&this.R()<this.diff.items&&(i.item==="boost"?T=A<.008:i.item==="thorns"?T=t.some(b=>b!==i&&i.raceDist()-b.raceDist()>2&&i.raceDist()-b.raceDist()<25):i.item==="bat"&&(T=t.some(b=>b!==i&&b.raceDist()-i.raceDist()>5&&b.raceDist()-i.raceDist()<90)),T&&(this.itemDelay=2+this.R()*4)),this.itemDelay<-8&&(T=!0)),{steer:M,throttle:S,brake:E,drift:F,item:T}}}class qu{constructor(e,t,n){this.max=e,this.n=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e);const i=new pt;i.setAttribute("position",new _t(this.pos,3).setUsage(to)),i.setAttribute("color",new _t(this.col,3).setUsage(to)),i.setAttribute("size",new _t(this.size,1).setUsage(to)),i.setAttribute("alpha",new _t(this.alpha,1).setUsage(to)),this.geo=i;const r=new jt({uniforms:{map:{value:n},scale:{value:400}},transparent:!0,depthWrite:!1,blending:t?Oi:rs,vertexColors:!0,vertexShader:"attribute float size; attribute float alpha; varying vec3 vC; varying float vA; uniform float scale; void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = size*scale/(-mv.z); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, t.a*vA); if (gl_FragColor.a < 0.01) discard; }"});this.points=new Vs(i,r),this.points.frustumCulled=!1,this.points.renderOrder=5}spawn(e,t,n,i,r,o,a,c,l,h,u,{grow:d=0,drag:f=1.5,grav:p=0}={}){let _=this.n<this.max?this.n++:Math.floor(Math.random()*this.max);this.pos[_*3]=e,this.pos[_*3+1]=t,this.pos[_*3+2]=n,this.vel[_*3]=i,this.vel[_*3+1]=r,this.vel[_*3+2]=o,this.col[_*3]=a,this.col[_*3+1]=c,this.col[_*3+2]=l,this.size[_]=h,this.life[_]=u,this.maxLife[_]=u,this.grow[_]=d,this.drag[_]=f,this.grav[_]=p,this.alpha[_]=1}update(e){let t=0;for(;t<this.n;){if(this.life[t]-=e,this.life[t]<=0){this.n--,this.copy(this.n,t);continue}const n=Math.max(0,1-this.drag[t]*e);this.vel[t*3]*=n,this.vel[t*3+1]=this.vel[t*3+1]*n-this.grav[t]*e,this.vel[t*3+2]*=n,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,this.size[t]+=this.grow[t]*e;const i=this.life[t]/this.maxLife[t];this.alpha[t]=Math.min(1,i*2.2),t++}for(let n=this.n;n<Math.min(this.n+8,this.max);n++)this.alpha[n]=0;this.geo.setDrawRange(0,this.n);for(const n of["position","color","size","alpha"])this.geo.attributes[n].needsUpdate=!0}copy(e,t){for(let n=0;n<3;n++)this.pos[t*3+n]=this.pos[e*3+n],this.vel[t*3+n]=this.vel[e*3+n],this.col[t*3+n]=this.col[e*3+n];this.size[t]=this.size[e],this.life[t]=this.life[e],this.maxLife[t]=this.maxLife[e],this.grow[t]=this.grow[e],this.drag[t]=this.drag[e],this.grav[t]=this.grav[e],this.alpha[t]=this.alpha[e]}}const ju=[[1,1,1],[.35,.65,1.6],[1.8,.75,.2],[1.4,.35,2],[1.9,.2,.35]];class HM{constructor(e,t){const n=oa(),i=t==="low"?.5:1;this.add=new qu(Math.round(1400*i),!0,n),this.smoke=new qu(Math.round(500*i),!1,n),e.add(this.add.points),e.add(this.smoke.points),this.mul=i}setScale(e){this.add.points.material.uniforms.scale.value=e*.6,this.smoke.points.material.uniforms.scale.value=e*.6}sparks(e,t,n,i,r=2,o=[0,0]){const a=ju[i]||ju[0];for(let c=0;c<r*this.mul;c++)this.add.spawn(e,t,n,o[0]*4+(Math.random()-.5)*5,1.5+Math.random()*3.5,o[1]*4+(Math.random()-.5)*5,a[0],a[1],a[2],.16+Math.random()*.12,.25+Math.random()*.25,{drag:2,grav:14})}flame(e,t,n,i,r,o,a=1){const c=a===4?[1.6,.5,2]:a>=3?[1.5,.35,2.1]:[2,.55,.18];this.add.spawn(e,t,n,i+(Math.random()-.5),r+Math.random()*.5,o+(Math.random()-.5),c[0],c[1],c[2],.42+Math.random()*.2,.18+Math.random()*.1,{grow:-1.2,drag:3}),this.add.spawn(e,t,n,i*.6,r,o*.6,1.6,1.3,1.6,.18,.08,{drag:2})}dust(e,t,n,i=.5,r=.42,o=.4,a=1){this.smoke.spawn(e,t,n,(Math.random()-.5)*1.5,.6+Math.random(),(Math.random()-.5)*1.5,i,r,o,.6*a,.6+Math.random()*.4,{grow:2.2*a,drag:1.2})}burst(e,t,n,i,r=24,o=8,a=.3){for(let c=0;c<r*this.mul;c++){const l=Math.random()*Math.PI*2,h=(Math.random()-.3)*1.2;this.add.spawn(e,t,n,Math.cos(l)*o*Math.cos(h),Math.sin(h)*o+2,Math.sin(l)*o*Math.cos(h),i[0],i[1],i[2],a*(.6+Math.random()*.8),.4+Math.random()*.4,{drag:2.5,grav:6})}}update(e){this.add.update(e),this.smoke.update(e)}}const VM=["boost","thorns","bat"];function GM(s,e=Math.random){const t={boost:.2+.4*s,thorns:.55-.45*s,bat:.25+.15*s},n=t.boost+t.thorns+t.bat;let i=e()*n;for(const r of VM)if((i-=t[r])<=0)return r;return"boost"}function WM(){const s=document.createElement("canvas");s.width=s.height=256;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,256,256);t.addColorStop(0,"#5b1a8a"),t.addColorStop(1,"#a3122b"),e.fillStyle=t,e.fillRect(0,0,256,256),e.strokeStyle="#ffd27a",e.lineWidth=10,e.strokeRect(12,12,232,232),e.font="700 170px Cinzel, Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff",e.shadowColor="#ff2d55",e.shadowBlur=20,e.fillText("?",128,140);const n=new bi(s);return n.colorSpace=At,n}function XM(){const s=new ht,e=Et(5899796,.45,.1),t=Et(1443338,.5),n=Et(989712,.6),i=Et(2755086,.4);for(let r=0;r<3;r++)ee(new sn(.62-r*.08,.05,6,18),n,s,[0,.07+r*.03,0],[Math.PI/2,0,r]);for(let r=0;r<14;r++){const o=r/14*Math.PI*2;ee(new zi(.045,.22,5),i,s,[Math.cos(o)*.62,.12,Math.sin(o)*.62],[.6*Math.sin(o*3),0,Math.cos(o)*.9])}for(let r=0;r<3;r++)for(let o=0;o<5+r;o++){const a=o/(5+r)*Math.PI*2+r,c=.08+r*.09;ee(new Ut(.16-r*.02,10,6,0,Math.PI),r===2?t:e,s,[Math.cos(a)*c,.32-r*.06,Math.sin(a)*c],[.5+r*.35,-a+Math.PI/2,0],[1,1.2,.4])}return ee(new Ut(.09,10,8),Kr(16719936,1.6),s,[0,.38,0]),va(s,()=>!1),s}function qM(){const s=new ht,e=Et(1182232,.4,.2);ee(new Ut(.28,12,8),e,s,null,null,[1,.9,1.4]),ee(new Ut(.2,12,8),e,s,[0,.12,.32]);for(const i of[-1,1])ee(new zi(.07,.22,4),e,s,[i*.1,.32,.32]),ee(new Ut(.04,8,6),Kr(16720968,3),s,[i*.08,.16,.5]);const t=[[0,0],[.5,.25],[1.1,.35],[1.3,.1],[1,-.05],[.8,-.25],[.55,-.1],[.3,-.28],[.1,-.08]],n=[];for(const i of[-1,1]){const r=new ht;r.position.set(i*.18,.05,0),s.add(r),r.userData.keep=!0,ee(Lr(t,.03,.01,2),Et(2755130,.5,.1,{emissive:3149898,emissiveIntensity:1}),r,[0,0,0],[Math.PI/2,0,0]),i<0&&(r.scale.x=-1),n.push(r)}return va(s,i=>i.userData.keep),s.userData.wings=n,s.scale.setScalar(1.3),s}class jM{constructor(e,t,n,i,r){this.scene=e,this.t=t,this.fx=i,this.audio=r,this.boxes=[],this.traps=[],this.bats=[];const o=WM(),a=new Rt({map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:.9,roughness:.25,metalness:.2,transparent:!0,opacity:.92}),c=new it(1.25,1.25,1.25),l=t.length,h=n.itemRows||[],u=5;this.boxMesh=new Xl(c,a,h.length*u),this.boxMesh.frustumCulled=!1,e.add(this.boxMesh);for(const d of h)for(let f=0;f<u;f++){const p=(f-(u-1)/2)*(t.W/u)*.95,_=d*l,g=t.pos(_,p);this.boxes.push({x:g.x,y:g.y+1.3,z:g.z,s:_,d:p,alive:1,t:0,ph:Math.random()*6})}this.roseProto=XM(),this.batProto=qM(),this.dummy=new bt,this.pads=(n.boostPads||[]).map(d=>({s:d*l,d:0})),this.padMesh=this.buildPads()}buildPads(){const e=document.createElement("canvas");e.width=128,e.height=256;const t=e.getContext("2d");t.fillStyle="#1a0510",t.fillRect(0,0,128,256);for(let o=0;o<3;o++){const a=200-o*70,c=t.createLinearGradient(0,a,0,a-60);c.addColorStop(0,"#ff2d55"),c.addColorStop(1,"#ffb070"),t.fillStyle=c,t.beginPath(),t.moveTo(14,a),t.lineTo(64,a-55),t.lineTo(114,a),t.lineTo(114,a-22),t.lineTo(64,a-77),t.lineTo(14,a-22),t.closePath(),t.fill()}const n=new bi(e);n.colorSpace=At;const i=new Rt({map:n,emissive:16777215,emissiveMap:n,emissiveIntensity:1.4,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2}),r=new ht;for(const o of this.pads)for(const a of[-2.4,2.4]){const c=this.t.idxAt(o.s),l=this.t.pos(o.s,a),h=new ot(new Tn(3.6,5.2),i);h.rotation.order="YXZ",h.rotation.set(-Math.PI/2,this.t.heading(c)+Math.PI,0),h.position.set(l.x,l.y+.05,l.z),r.add(h)}return this.scene.add(r),r}useItem(e,t,n){const i=e.item;if(!(!i||e.roulette>0)){if(e.item=null,i==="boost")e.giveBoost(1.7,5),this.audio?.play("boost",e);else if(i==="thorns"){const o=e.x+Math.sin(e.h)*-3.2,a=e.z+Math.cos(e.h)*-3.2,c=this.t.project(o,a,e.proj.i,{}),l=this.roseProto.clone(),h=this.t.height(c.i,c.fr,c.d);if(l.position.set(o,h,a),this.scene.add(l),this.traps.push({m:l,x:o,y:h,z:a,owner:e,arm:.4,life:60}),this.audio?.play("drop",e),this.traps.length>12){const u=this.traps.shift();this.scene.remove(u.m)}}else if(i==="bat"){const r=n.indexOf(e),o=r>0?n[r-1]:null,a=this.batProto.clone();a.userData.wings=[a.children.find(c=>c.userData.keep),a.children.filter(c=>c.userData.keep)[1]],this.scene.add(a),this.bats.push({m:a,s:e.proj.s+2.5,d:e.proj.d,y:e.y+1,owner:e,target:o,life:9,x:e.x,z:e.z,homing:!1}),this.audio?.play("bat",e)}}}update(e,t,n,i){const r=this.t,o=r.length;let a=0;for(const c of this.boxes){c.alive||(c.t+=e,c.t>3&&(c.alive=1,c.t=0,c.grow=0)),c.alive&&c.grow<1&&(c.grow=Math.min(1,(c.grow||0)+e*3));const l=c.alive?c.grow??1:1e-4;if(this.dummy.position.set(c.x,c.y+Math.sin(t*2.5+c.ph)*.18,c.z),this.dummy.rotation.set(t*.9+c.ph,t*1.3+c.ph,.4),this.dummy.scale.setScalar(l),this.dummy.updateMatrix(),this.boxMesh.setMatrixAt(a++,this.dummy.matrix),c.alive&&c.grow>=.5){for(const h of n)if((h.x-c.x)**2+(h.z-c.z)**2<4&&Math.abs(h.y+.7-c.y)<2){if(c.alive=0,c.t=0,this.fx.burst(c.x,c.y,c.z,[1.4,.4,1.8],20,7,.25),!h.item&&h.roulette<=0){const u=i.indexOf(h)/Math.max(1,n.length-1);h.roulette=h.isPlayer?1.5:1,h.pending=GM(u),this.audio?.play("box",h)}break}}}this.boxMesh.instanceMatrix.needsUpdate=!0;for(const c of n)c.roulette>0&&(c.roulette-=e,c.roulette<=0&&(c.item=c.pending,c.pending=null,c.emit({type:"itemReady",item:c.item})));for(const c of n)for(const l of this.pads)((c.proj.s-l.s)%o+o)%o<5.2&&Math.abs(c.proj.d)<4.3&&c.onGround&&c.boost<.9&&c.giveBoost(1.1,6);for(let c=this.traps.length-1;c>=0;c--){const l=this.traps[c];if(l.arm-=e,l.life-=e,l.m.rotation.y+=e*.6,l.life<=0){this.scene.remove(l.m),this.traps.splice(c,1);continue}if(!(l.arm>0)){for(const h of n)if((h.x-l.x)**2+(h.z-l.z)**2<1.5*1.5&&Math.abs(h.y-l.y)<1.5){h.hit("thorns")&&(this.fx.burst(l.x,l.y+.4,l.z,[1.6,.1,.25],26,6,.3),this.audio?.play("hit",h),h.hitBy=l.owner),this.scene.remove(l.m),this.traps.splice(c,1);break}}}for(let c=this.bats.length-1;c>=0;c--){const l=this.bats[c];l.life-=e;let h=l.target&&!l.target.finished?l.target:null;if(h&&((h.proj.s-l.s)%o+o)%o<22&&(l.homing=!0),l.homing&&h){const f=h.x-l.x,p=h.z-l.z,_=h.y+.8-l.y,g=Math.hypot(f,p)||1,m=52;if(l.x+=f/g*m*e,l.z+=p/g*m*e,l.y+=_*Math.min(1,e*6),l.m.rotation.y=Math.atan2(f,p),g<1.6){h.hit("bat")&&(this.audio?.play("hit",h),h.hitBy=l.owner),this.fx.burst(l.x,l.y,l.z,[1.2,.4,2],34,9,.35),this.scene.remove(l.m),this.bats.splice(c,1);continue}const M=r.project(l.x,l.z,r.idxAt(l.s),{});l.s=M.s}else{l.s+=46*e;const f=h?h.proj.d:l.d;l.d+=(f-l.d)*Math.min(1,e*2);const p=r.pos(l.s,l.d);l.x=p.x,l.z=p.z,l.y+=(p.y+1.2-l.y)*Math.min(1,e*5),l.m.rotation.y=r.heading(r.idxAt(l.s))}l.m.position.set(l.x,l.y+Math.sin(t*9)*.15,l.z);const u=Math.sin(t*26)*.7,d=l.m.children.filter(f=>f.userData.keep);d[0]&&(d[0].rotation.z=u),d[1]&&(d[1].rotation.z=-u),Math.random()<.8&&this.fx.add.spawn(l.x,l.y,l.z,0,.3,0,.9,.25,1.6,.35,.35,{grow:-.6,drag:1});for(const f of n)if(!(f===l.owner||f===h)&&(f.x-l.x)**2+(f.z-l.z)**2<1.4*1.4&&Math.abs(f.y+.8-l.y)<1.5){f.hit("bat")&&this.audio?.play("hit",f),this.fx.burst(l.x,l.y,l.z,[1.2,.4,2],30,8,.3),l.life=0;break}l.life<=0&&(this.scene.remove(l.m),this.bats.splice(c,1))}}}let $e=null,Us,Xs,Un,In=null,ca=null,gi=null,El=null,gd=null;const la={music:.55,sfx:.8};function YM(){if($e)return $e.state==="suspended"&&$e.resume(),$e;const s=window.AudioContext||window.webkitAudioContext;return s?($e=new s({latencyHint:"interactive"}),Us=$e.createDynamicsCompressor(),Us.threshold.value=-8,Us.ratio.value=6,Us.connect($e.destination),Xs=$e.createGain(),Xs.gain.value=la.music,Xs.connect(Us),Un=$e.createGain(),Un.gain.value=la.sfx,Un.connect(Us),$e):null}function ah(s,e){la.music=s,la.sfx=e,Xs&&(Xs.gain.value=s,Un.gain.value=e)}function KM(s){$e&&(s?$e.suspend():$e.resume())}let vc=null;function _d(){if(vc)return vc;const s=$e.createBuffer(1,$e.sampleRate*1.5,$e.sampleRate),e=s.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;return vc=s}function vd(s,e,t,n,i,r=1e-4){s.gain.cancelScheduledValues(e),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(n,e+t),s.gain.exponentialRampToValueAtTime(r,e+t+i)}function Ht(s,e,t,n="square",i=.2,r=Un,o=0){const a=$e.createOscillator(),c=$e.createGain();a.type=n,a.frequency.setValueAtTime(s,e),o&&a.frequency.exponentialRampToValueAtTime(Math.max(20,s*o),e+t),vd(c,e,.005,i,t),a.connect(c),c.connect(r),a.start(e),a.stop(e+t+.05)}function $i(s,e,t,n,i=.3,r=1,o="bandpass"){const a=$e.createBufferSource();a.buffer=_d();const c=$e.createBiquadFilter();c.type=o,c.Q.value=r,c.frequency.setValueAtTime(t,s),c.frequency.exponentialRampToValueAtTime(n,s+e);const l=$e.createGain();vd(l,s,.01,i,e),a.connect(c),c.connect(l),l.connect(Un),a.start(s),a.stop(s+e+.05)}function ZM(){if(!$e||In)return;const s=$e.createOscillator(),e=$e.createOscillator(),t=$e.createOscillator();s.type="sawtooth",e.type="square",t.type="sine";const n=$e.createBiquadFilter();n.type="lowpass",n.frequency.value=600,n.Q.value=3;const i=$e.createGain();i.gain.value=0;const r=$e.createGain();r.gain.value=.35;const o=$e.createGain();o.gain.value=.6,s.connect(n),e.connect(r),r.connect(n),t.connect(o),o.connect(i),n.connect(i),i.connect(Un),s.start(),e.start(),t.start();const a=$e.createBufferSource();a.buffer=_d(),a.loop=!0;const c=$e.createBiquadFilter();c.type="bandpass",c.frequency.value=2600,c.Q.value=4;const l=$e.createGain();l.gain.value=0,a.connect(c),c.connect(l),l.connect(Un),a.start(),In={o1:s,o2:e,o3:t,lp:n,g:i},ca={df:c,dg:l}}function ch(){if(!In)return;const s=$e.currentTime;In.g.gain.setTargetAtTime(0,s,.1),ca.dg.gain.setTargetAtTime(0,s,.05);const e=In;setTimeout(()=>{try{e.o1.stop(),e.o2.stop(),e.o3.stop()}catch{}},400),In=null}function xc(s,e,t,n,i,r,o){if(!In)return;const a=$e.currentTime,c=Math.min(1.3,Math.abs(s)/e),l=Math.min(3,Math.floor(c*4)),h=c*4-l,u=55+l*14+h*70+(r?30:0)+(o?40:0);In.o1.frequency.setTargetAtTime(u,a,.04),In.o2.frequency.setTargetAtTime(u*.5,a,.04),In.o3.frequency.setTargetAtTime(u*.5,a,.04),In.lp.frequency.setTargetAtTime(380+c*1300+t*500+(r?900:0),a,.05),In.g.gain.setTargetAtTime(.05+t*.09+c*.05,a,.08),ca.dg.gain.setTargetAtTime(n?.05+i*.015:0,a,.04),ca.df.frequency.setTargetAtTime(2200+i*500,a,.05)}function Zt(s,e={}){if(!$e)return;const t=$e.currentTime;switch(s){case"count":Ht(440,t,.28,"square",.18),Ht(880,t,.28,"sine",.08);break;case"go":Ht(880,t,.6,"square",.2),Ht(1320,t,.6,"sine",.1);break;case"box":[988,1319,1568,1976].forEach((n,i)=>Ht(n,t+i*.05,.12,"triangle",.12));break;case"tick":Ht(1200+Math.random()*400,t,.04,"square",.05);break;case"ready":Ht(660,t,.1,"triangle",.15),Ht(990,t+.08,.16,"triangle",.15);break;case"boost":$i(t,.7,400,3e3,.35,.8),Ht(110,t,.35,"sawtooth",.15,Un,2.5);break;case"tier":Ht(e.tier===1?784:e.tier===2?988:1319,t,.12,"triangle",.1);break;case"hop":$i(t,.08,800,400,.08,1,"lowpass");break;case"land":$i(t,.15,300,80,.25,1,"lowpass");break;case"trick":Ht(1046,t,.08,"triangle",.12),Ht(1568,t+.07,.12,"triangle",.12);break;case"drop":Ht(300,t,.15,"triangle",.15,Un,.6);break;case"bat":$i(t,.4,1800,600,.2,6),Ht(1400,t,.3,"sine",.06,Un,.5);break;case"hit":$i(t,.45,2e3,200,.4,.7),Ht(520,t,.5,"square",.12,Un,.3);break;case"wall":$i(t,.18,900,150,Math.min(.35,.1+(e.power||0)*.01),1);break;case"bump":$i(t,.1,600,200,.15,1);break;case"lap":[523,659,784].forEach((n,i)=>Ht(n,t+i*.08,.16,"square",.1));break;case"final":[587,698,880,1175].forEach((n,i)=>Ht(n,t+i*.1,.22,"square",.12));break;case"win":[523,659,784,1046,784,1046].forEach((n,i)=>Ht(n,t+i*.12,.25,"square",.12));break;case"ui":Ht(880,t,.05,"triangle",.08);break}}const JM=s=>440*Math.pow(2,(s-69)/12);async function Yu(s,e){const n=60/s,i=32*n,r=44100,o=new OfflineAudioContext(2,Math.ceil(i*r),r),a=o.createDynamicsCompressor();a.threshold.value=-14,a.ratio.value=4,a.connect(o.destination);const c=o.createBuffer(1,r,r),l=c.getChannelData(0);for(let x=0;x<l.length;x++)l[x]=Math.random()*2-1;const h=o.createConvolver(),u=o.createBuffer(2,r*2,r);for(let x=0;x<2;x++){const v=u.getChannelData(x);for(let S=0;S<v.length;S++)v[S]=(Math.random()*2-1)*Math.pow(1-S/v.length,3)}h.buffer=u;const d=o.createGain();d.gain.value=.22,h.connect(d),d.connect(a);const f=x=>{const v=o.createOscillator(),S=o.createGain();v.frequency.setValueAtTime(140,x),v.frequency.exponentialRampToValueAtTime(42,x+.12),S.gain.setValueAtTime(.9,x),S.gain.exponentialRampToValueAtTime(.001,x+.3),v.connect(S),S.connect(a),v.start(x),v.stop(x+.32)},p=(x,v=.45)=>{const S=o.createBufferSource();S.buffer=c;const E=o.createBiquadFilter();E.type="highpass",E.frequency.value=1400;const A=o.createGain();A.gain.setValueAtTime(v,x),A.gain.exponentialRampToValueAtTime(.001,x+.18),S.connect(E),E.connect(A),A.connect(a),A.connect(h),S.start(x),S.stop(x+.2);const F=o.createOscillator(),T=o.createGain();F.frequency.value=190,T.gain.setValueAtTime(.25,x),T.gain.exponentialRampToValueAtTime(.001,x+.08),F.connect(T),T.connect(a),F.start(x),F.stop(x+.1)},_=(x,v=.1)=>{const S=o.createBufferSource();S.buffer=c;const E=o.createBiquadFilter();E.type="highpass",E.frequency.value=7e3;const A=o.createGain();A.gain.setValueAtTime(v,x),A.gain.exponentialRampToValueAtTime(.001,x+.05),S.connect(E),E.connect(A),A.connect(a),S.start(x),S.stop(x+.06)},g=(x,v,S,E,A,F,T=0,b=a,N=1)=>{const k=o.createBiquadFilter();k.type="lowpass",k.frequency.setValueAtTime(F*2,v),k.frequency.exponentialRampToValueAtTime(F,v+Math.min(S,.3)),k.Q.value=N;const X=o.createGain();X.gain.setValueAtTime(1e-4,v),X.gain.exponentialRampToValueAtTime(A,v+.01),X.gain.setValueAtTime(A,v+S*.8),X.gain.exponentialRampToValueAtTime(1e-4,v+S);for(const J of T?[-T,T]:[0]){const K=o.createOscillator();K.type=E,K.frequency.value=JM(x),K.detune.value=J,K.connect(k),K.start(v),K.stop(v+S+.02)}k.connect(X),X.connect(b)},m=[[50,[62,65,69]],[46,[58,62,65]],[48,[60,64,67]],[45,[57,60,64]]],M=[0,1,2,1,2,0,1,2];for(let x=0;x<8;x++){const[v,S]=m[x%4],E=x*4*n;for(let A=0;A<8;A++){const F=E+A*n/2;(A%4===0||e&&A===3||A===6&&x%2)&&f(F),(A===2||A===6)&&p(F),_(F,A%2?.06:.11),e&&_(F+n/4,.04),g(v-12+(A%2?12:0)*0,F,n/2*.9,"sawtooth",.22,420,6),g(S[M[A]]+12,F,n/2*.85,"square",.05,2400,0,a)}for(const A of S)g(A,E,4*n,"sawtooth",.035,1500,12,h);for(const A of S)g(A,E,4*n,"triangle",.05,2e3,0);for(const A of[0,1.5,3])g(v,E+A*n,n*.45,"sawtooth",.08,1800,9,a,2),g(v+7,E+A*n,n*.45,"sawtooth",.07,1800,9,a,2);if(e){const A=[74,72,77,76][x%4];g(A,E,n*1.5,"square",.06,3e3,5,h),g(A-2,E+n*2,n*1.5,"square",.05,3e3,5,h)}}return o.startRendering()}async function $M(s=132){if(!(!$e||El))try{El=await Yu(s,!1),gd=await Yu(s*1.06,!0)}catch(e){console.warn("music",e)}}function xa(s=!1){if(!$e)return;ya();const e=s?gd:El;if(!e)return;gi=$e.createBufferSource(),gi.buffer=e,gi.loop=!0;const t=$e.createGain();t.gain.value=1e-4,t.gain.exponentialRampToValueAtTime(1,$e.currentTime+.6),gi.connect(t),t.connect(Xs),gi.start(),gi._g=t}function ya(){if(gi){const s=gi;try{s._g.gain.setTargetAtTime(1e-4,$e.currentTime,.15),s.stop($e.currentTime+.6)}catch{}gi=null}}let xd=!0;function yd(s){xd=s}function Ln(s){if(xd&&navigator.vibrate)try{navigator.vibrate(s)}catch{}}class QM{constructor(e){this.keys=new Set,this.touchSteer=0,this.touchDrift=!1,this.touchBrake=!1,this.itemQueued=!1,this.pauseQueued=!1,this.usingTouch=matchMedia("(pointer: coarse)").matches,this.stickId=null,this.stickX0=0,addEventListener("keydown",t=>{(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," ","Space"].includes(t.key)||t.code==="Space")&&t.preventDefault(),!t.repeat&&(this.keys.add(t.code),(t.code==="KeyE"||t.code==="ControlLeft"||t.code==="ControlRight"||t.code==="KeyX")&&(this.itemQueued=!0),(t.code==="Escape"||t.code==="KeyP")&&(this.pauseQueued=!0),this.usingTouch=!1)}),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("blur",()=>this.keys.clear()),this.root=e,this.buildTouch()}buildTouch(){const e=document.createElement("div");e.className="touch",e.innerHTML='<div class="stick-zone"><div class="stick-base"><div class="stick-knob"></div></div></div><div class="tbtns"><button class="tb tb-item" data-b="item"><i></i><span data-t="item"></span></button><button class="tb tb-brake" data-b="brake"><span data-t="brake"></span></button><button class="tb tb-drift" data-b="drift"><span data-t="drift"></span></button></div>',this.root.appendChild(e),this.touchEl=e;const t=e.querySelector(".stick-zone"),n=e.querySelector(".stick-base"),i=e.querySelector(".stick-knob"),r=60;t.addEventListener("pointerdown",a=>{this.stickId===null&&(this.stickId=a.pointerId,this.stickX0=a.clientX,this.stickY0=a.clientY,n.style.left=a.clientX+"px",n.style.top=a.clientY+"px",n.classList.add("on"),t.setPointerCapture(a.pointerId),this.usingTouch=!0,a.preventDefault())}),t.addEventListener("pointermove",a=>{if(a.pointerId!==this.stickId)return;const c=Math.max(-r,Math.min(r,a.clientX-this.stickX0));this.touchSteer=Math.sign(c)*Math.min(1,Math.pow(Math.abs(c)/r,.85)*1.05),i.style.transform="translateX("+c+"px)"}),this.dbg={};const o=a=>{this.dbg[a.type]=(this.dbg[a.type]||0)+1,a.pointerId===this.stickId&&(this.stickId=null,this.touchSteer=0,i.style.transform="",n.classList.remove("on"))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o);for(const a of e.querySelectorAll(".tb")){const c=a.dataset.b;a.addEventListener("pointerdown",h=>{h.preventDefault(),a.setPointerCapture(h.pointerId),a.classList.add("down"),this.usingTouch=!0,c==="item"&&(this.itemQueued=!0),c==="drift"&&(this.touchDrift=!0),c==="brake"&&(this.touchBrake=!0)});const l=()=>{a.classList.remove("down"),c==="drift"&&(this.touchDrift=!1),c==="brake"&&(this.touchBrake=!1)};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l)}}show(e){this.touchEl.classList.toggle("show",e&&this.usingTouch)}read(){const e=this.keys;let t=0;(e.has("ArrowLeft")||e.has("KeyA"))&&(t-=1),(e.has("ArrowRight")||e.has("KeyD"))&&(t+=1);const n=e.has("ArrowUp")||e.has("KeyW"),i=e.has("ArrowDown")||e.has("KeyS"),r=e.has("Space")||e.has("ShiftLeft")||e.has("ShiftRight")||this.touchDrift;this.usingTouch&&(t=this.touchSteer);const o={steer:-t,throttle:this.usingTouch?this.touchBrake?0:1:n?1:0,brake:this.usingTouch?this.touchBrake?1:0:i?1:0,drift:r,item:this.itemQueued};return this.itemQueued=!1,o}takePause(){const e=this.pauseQueued;return this.pauseQueued=!1,e}}const e1="modulepreload",t1=function(s,e){return new URL(s,e).href},Ku={},Qi=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");i=o(t.map(h=>{if(h=t1(h,n),h in Ku)return;Ku[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const g=a[_];if(g.href===h&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":e1,u||(p.as="script"),p.crossOrigin="",p.href=h,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((_,g)=>{p.addEventListener("load",_),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Md="eve-kart-demo-lang",Jr=[{id:"pl",short:"PL",name:"Polski",html:"pl"},{id:"en",short:"EN",name:"English",html:"en"},{id:"es",short:"ES",name:"Español",html:"es"},{id:"pt",short:"PT",name:"Português",html:"pt"},{id:"it",short:"IT",name:"Italiano",html:"it"},{id:"fr",short:"FR",name:"Français",html:"fr"},{id:"de",short:"DE",name:"Deutsch",html:"de"},{id:"ja",short:"JA",name:"日本語",html:"ja"},{id:"zh",short:"中文",name:"简体中文",html:"zh-Hans"}],n1=Jr.map(s=>s.id),Zo=s=>{const e=String(s||"").toLowerCase().replace("_","-").split("-")[0];return n1.includes(e)?e:null};function i1(){try{const s=Zo(new URLSearchParams(location.search).get("lang"));if(s)return s}catch{}try{const s=Zo(localStorage.getItem(Md));if(s)return s}catch{}for(const s of[...navigator.languages||[],navigator.language||""]){const e=Zo(s);if(e)return e}return"en"}let ti=i1();const Ur={},s1=Object.assign({"./locales/de.js":()=>Qi(()=>import("./de-Bykvg0ZG.js"),[],import.meta.url),"./locales/es.js":()=>Qi(()=>import("./es-BEmhv2v2.js"),[],import.meta.url),"./locales/fr.js":()=>Qi(()=>import("./fr-JQS14bdG.js"),[],import.meta.url),"./locales/it.js":()=>Qi(()=>import("./it-Bgws7Aiy.js"),[],import.meta.url),"./locales/ja.js":()=>Qi(()=>import("./ja-Cw8DH2Ky.js"),[],import.meta.url),"./locales/pt.js":()=>Qi(()=>import("./pt-9AeCmnm9.js"),[],import.meta.url),"./locales/zh.js":()=>Qi(()=>import("./zh-C9u-2jEb.js"),[],import.meta.url)});function Sd(s){if(s==="pl"||s==="en"||Ur[s])return Promise.resolve();const e=s1["./locales/"+s+".js"];return e?e().then(t=>{Ur[s]=t.default}).catch(()=>{Ur[s]={}}):Promise.resolve()}const ha=()=>ti;function we(s,e){return{pl:s,en:e}}function r1(s,e){if(s==null)return"";let t;return typeof s=="string"?t=s:ti==="pl"?t=s.pl:ti==="en"?t=s.en:t=Ur[ti]&&Ur[ti][s.en]||s.en,t}const lt=(s,e)=>r1(o1[s]);async function bd(s,{syncUrl:e=!0}={}){if(s=Zo(s),!!s){await Sd(s),ti=s;try{localStorage.setItem(Md,ti)}catch{}if(document.documentElement.lang=(Jr.find(t=>t.id===ti)||Jr[1]).html,document.title="Eve Kart — "+lt("demoTitle"),e){const t=new URL(location.href);t.searchParams.set("lang",ti),history.replaceState(null,"",t.pathname+t.search+t.hash)}}}function yc(s){switch(ti){case"en":return s+(s===1?"st":s===2?"nd":s===3?"rd":"th");case"fr":return s+(s===1?"er":"e");case"es":case"it":case"pt":return s+"º";case"ja":return s+"位";case"zh":return"第"+s+"名";default:return s+"."}}const o1={demoTitle:we("Demo · Crimson Cathedral","Demo · Crimson Cathedral"),subtitle:we("Wyścigi pod szkarłatnym księżycem","Racing under the crimson moon"),play:we("Graj","Race"),settings:we("Ustawienia","Settings"),back:we("Wstecz","Back"),tapToStart:we("Dotknij, aby zacząć","Tap to start"),chooseRacer:we("Wybierz kierowcę","Choose your racer"),comingSoon:we("Wkrótce","Coming soon"),moreSoon:we("Kolejne kierowczynie dołączą wkrótce","More racers are joining soon"),speed:we("Prędkość","Speed"),accel:we("Przyspieszenie","Acceleration"),handling:we("Prowadzenie","Handling"),weight:we("Waga","Weight"),kart:we("Gokart","Kart"),homeTrack:we("Tor domowy","Home track"),evetag:we("Gotycka gitarzystka nocy","Gothic guitarist of the night"),difficulty:we("Poziom trudności","Difficulty"),easy:we("Łatwy","Easy"),normal:we("Normalny","Normal"),hard:we("Trudny","Hard"),startRace:we("Startuj","Start race"),laps3:we("3 okrążenia · 6 kierowców","3 laps · 6 racers"),loading:we("Ładowanie toru…","Loading track…"),tip1:we("Przytrzymaj drift w zakręcie, aż iskry zmienią kolor na fioletowy — puść, by dostać turbo.","Hold drift through a corner until the sparks turn purple, then let go for a turbo."),tip2:we("Na skoczni naciśnij drift w powietrzu — trik daje doładowanie przy lądowaniu.","Press drift in mid-air off the ramp: a trick gives you a boost when you land."),tip3:we("Kolczastą Różę zostawiasz za sobą. Widmowy Nietoperz sam goni rywala przed tobą.","The Thorn Rose is dropped behind you. The Spectral Bat chases the racer ahead of you."),tip4:we("Świecące strzałki na drodze dają krótkie przyspieszenie.","Glowing arrows on the road give you a quick boost."),lap:we("Okr.","Lap"),finalLap:we("Ostatnie okrążenie!","Final lap!"),wrongWay:we("Zły kierunek!","Wrong way!"),go:we("START!","GO!"),finish:we("Meta!","Finish!"),results:we("Wyniki","Results"),time:we("Czas","Time"),bestLap:we("Najlepsze okrążenie","Best lap"),victory:we("Zwycięstwo!","Victory!"),podium:we("Podium!","Podium!"),finished:we("Ukończono","Finished"),raceAgain:we("Jeszcze raz","Race again"),menu:we("Menu","Menu"),changeRacer:we("Zmień kierowcę","Change racer"),paused:we("Pauza","Paused"),resume:we("Wznów","Resume"),restart:we("Od nowa","Restart"),quit:we("Wyjdź do menu","Quit to menu"),language:we("Język","Language"),quality:we("Grafika","Graphics"),low:we("Niska","Low"),medium:we("Średnia","Medium"),high:we("Wysoka","High"),qualityHint:we("Niższa jakość = płynniej na słabszych telefonach. Zmiana obowiązuje od następnego wyścigu.","Lower = smoother on weaker phones. Applies from the next race."),haptics:we("Wibracje","Vibration"),on:we("Wł.","On"),off:we("Wył.","Off"),music:we("Muzyka","Music"),sfx:we("Efekty","Sound effects"),controls:we("Sterowanie","Controls"),ctrlKeys:we("Klawiatura: ←/→ lub A/D — skręt · ↑/W — gaz · ↓/S — hamulec · Spacja/Shift — drift · E/Ctrl — przedmiot · Esc — pauza","Keyboard: ←/→ or A/D steer · ↑/W gas · ↓/S brake · Space/Shift drift · E/Ctrl item · Esc pause"),ctrlTouch:we("Dotyk: lewy kciuk — przesuwaj, by skręcać (gaz jest automatyczny) · prawy kciuk — DRIFT, PRZEDMIOT i HAMULEC","Touch: left thumb slides to steer (gas is automatic) · right thumb: DRIFT, ITEM and BRAKE"),drift:we("DRIFT","DRIFT"),item:we("PRZEDMIOT","ITEM"),brake:we("HAMULEC","BRAKE"),rotate:we("Obróć telefon poziomo","Turn your phone sideways"),boost:we("Nocny Zryw","Night Rush"),thorns:we("Kolczasta Róża","Thorn Rose"),bat:we("Widmowy Nietoperz","Spectral Bat"),you:we("Ty","You"),dnf:we("w trasie","racing"),fullscreen:we("Pełny ekran","Fullscreen"),demoBadge:we("DEMO","DEMO")},a1={boost:'<svg viewBox="0 0 64 64"><defs><linearGradient id="ib" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff2d55"/><stop offset=".55" stop-color="#ff7a3a"/><stop offset="1" stop-color="#ffe08a"/></linearGradient></defs><path d="M33 3c3 12 17 18 17 35a18 18 0 0 1-36 0c0-9 5-14 8-18 1 7 4 10 8 10-3-10 0-20 3-27z" fill="url(#ib)" stroke="#3a0610" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 32c2 6 8 9 8 15a8 8 0 0 1-16 0c0-4 3-7 5-9 0 3 2 4 3 4-1-4-1-7 0-10z" fill="#fff4c8" opacity=".9"/></svg>',thorns:'<svg viewBox="0 0 64 64"><path d="M32 33c-2 10 3 18-2 28" stroke="#2f6a2a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M31 45l-8-4M31 53l8-3M30 39l6-3" stroke="#2f6a2a" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="21" r="16" fill="#7a0820" stroke="#2a0208" stroke-width="2"/><path d="M32 8c-8 2-11 10-6 16 5 5 13 2 14-5 1-5-3-9-8-11z" fill="#d0183e"/><path d="M25 19c2 6 10 7 14 1M18 23c3 9 15 13 25 6" stroke="#46030f" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="32" cy="18" r="3" fill="#ff5a7a"/></svg>',bat:'<svg viewBox="0 0 64 64"><path d="M32 24c-2 0-3.5-5-3.5-5L26 25C19 18 9 18 2 23c7 2 10 8 10 14 4-4 10-4 13 1 1-5 4-8 7-8s6 3 7 8c3-5 9-5 13-1 0-6 3-12 10-14-7-5-17-5-24 2l-2.5-6S34 24 32 24z" fill="#1c0a28" stroke="#c070ff" stroke-width="2.2" stroke-linejoin="round"/><circle cx="29.6" cy="28" r="1.8" fill="#ff2448"/><circle cx="34.4" cy="28" r="1.8" fill="#ff2448"/></svg>'},c1='<svg class="bat" viewBox="0 0 64 40"><path d="M32 14c-2 0-3.5-5-3.5-5L26 15C19 8 9 8 2 13c7 2 10 8 10 14 4-4 10-4 13 1 1-5 4-8 7-8s6 3 7 8c3-5 9-5 13-1 0-6 3-12 10-14-7-5-17-5-24 2l-2.5-6S34 14 32 14z"/></svg>',l1='<svg viewBox="0 0 60 80"><path d="M30 8c-9 0-14 7-14 15 0 6 2 10 5 13-8 3-14 10-15 22v14h48V58c-1-12-7-19-15-22 3-3 5-7 5-13 0-8-5-15-14-15z" fill="#ffffff22" stroke="#ffffff44"/><text x="30" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff66">?</text></svg>',Vt=s=>'<span data-t="'+s+'">'+lt(s)+"</span>";function di(s){const e=document.createElement("div");return e.innerHTML=s.trim(),e.firstElementChild}function Td(s=document){for(const e of s.querySelectorAll("[data-t]"))e.textContent=lt(e.dataset.t)}const Zu=s=>new URL("assets/"+s,document.baseURI).href;function h1(s,e){const t={};t.title=di('<section class="screen" id="title"><div class="col"><span class="badge" data-t="demoBadge">'+lt("demoBadge")+'</span><h1 class="logo">'+c1+'EVE KART<em>CRIMSON CATHEDRAL</em></h1><p class="sub" data-t="subtitle">'+lt("subtitle")+'</p><div class="row"><button class="btn primary" data-a="play">'+Vt("play")+'</button><button class="btn ghost" data-a="settings">'+Vt("settings")+'</button></div><div class="tload"><div class="loadbar"><i></i></div><div class="loadtxt" style="margin-top:6px">'+Vt("loading")+'</div></div></div><div class="langs"></div></section>'),s.appendChild(t.title);const n=t.title.querySelector(".langs");for(const l of Jr){const h=di('<button data-l="'+l.id+'" title="'+l.name+'">'+l.short+"</button>");h.onclick=()=>e.lang(l.id),n.appendChild(h)}t.markLang=()=>{for(const h of s.querySelectorAll("[data-l]"))h.classList.toggle("on",h.dataset.l===ha());const l=s.querySelector("#set-lang");l&&(l.value=ha())},t.setLoad=l=>{for(const h of s.querySelectorAll(".loadbar i"))h.style.width=Math.round(l*100)+"%";t.title.querySelector(".tload").classList.toggle("hidden",l>=1)};const i=Zr[0],r=l=>'<span class="pips">'+[1,2,3,4,5].map(h=>'<i class="'+(h<=l?"on":"")+'"></i>').join("")+"</span>";t.select=di('<section class="screen" id="select"><div class="hdr"><button class="icon-btn" data-a="back" aria-label="back">‹</button><h2 data-t="chooseRacer">'+lt("chooseRacer")+'</h2></div><div class="sel-main"><div class="card"><img alt="Eve" src="'+Zu("img/eve_select.webp")+'"><div class="nm">'+i.name+'<small data-t="evetag">'+lt("evetag")+'</small></div></div><div class="info"><div class="kv">'+Vt("kart")+": <b>"+i.kart.name+'</b></div><div class="kv">'+Vt("homeTrack")+": <b>Crimson Cathedral</b></div>"+["speed","accel","handling","weight"].map(l=>'<div class="stat">'+Vt(l)+r(i.stats[l])+"</div>").join("")+'<div><div class="lbl" data-t="moreSoon">'+lt("moreSoon")+'</div><div class="slots">'+Zr.map((l,h)=>l.playable?'<div class="slot cur"><img alt="" src="'+Zu("img/eve_select.webp")+'"></div>':'<div class="slot" style="border-color:'+l.colors.ui+'55">'+l1+'<span data-t="comingSoon">'+lt("comingSoon")+"</span></div>").join("")+'</div></div></div></div><div class="sel-foot"><div><div class="lbl" data-t="difficulty">'+lt("difficulty")+'</div><div class="seg" id="diff">'+["easy","normal","hard"].map(l=>'<button data-d="'+l+'">'+Vt(l)+"</button>").join("")+'</div></div><div class="row"><span class="kv" data-t="laps3">'+lt("laps3")+'</span><button class="btn primary" data-a="start">'+Vt("startRace")+" ›</button></div></div></section>"),s.appendChild(t.select),t.markDiff=l=>{for(const h of t.select.querySelectorAll("[data-d]"))h.classList.toggle("on",h.dataset.d===l)};for(const l of t.select.querySelectorAll("[data-d]"))l.onclick=()=>e.diff(l.dataset.d);t.loading=di('<section class="screen" id="loading"><h3 data-t="loading">'+lt("loading")+'</h3><div class="loadbar"><i></i></div><p class="tip"></p></section>'),s.appendChild(t.loading),t.tip=()=>{const l="tip"+(1+Math.floor(Math.random()*4)),h=t.loading.querySelector(".tip");h.dataset.t=l,h.textContent=lt(l)},t.hud=di('<section class="screen" id="hud"><div class="tl"><div class="itembox"></div><div class="lapbox"><div class="lap"></div><div class="timer"></div></div></div><div class="tr"><canvas class="mini"></canvas><button class="icon-btn pausebtn" data-a="pause" aria-label="pause">❚❚</button></div><div class="posbig"></div><div class="speedo"><span class="kmh">0</span><small>KM/H</small><div class="bar"><i></i></div></div><div class="banner"></div><div class="count"></div><div class="wrong hidden" data-t="wrongWay">'+lt("wrongWay")+"</div></section>"),s.appendChild(t.hud);const o=l=>t.hud.querySelector(l);t.h={item:o(".itembox"),lap:o(".lap"),timer:o(".timer"),mini:o(".mini"),pos:o(".posbig"),kmh:o(".kmh"),bar:o(".speedo .bar i"),banner:o(".banner"),count:o(".count"),wrong:o(".wrong")};let a={};t.setHUD=l=>{if(l.lap!==a.lap&&(t.h.lap.innerHTML=lt("lap")+" <b>"+l.lap+"</b><small>/"+l.laps+"</small>"),l.time!==a.time&&(t.h.timer.textContent=l.time),l.pos!==a.pos){const u=yc(l.pos).match(/^(\D*)(\d+)(.*)$/);t.h.pos.innerHTML=(u[1]?"<small>"+u[1]+"</small>":"")+u[2]+"<small>"+u[3]+"</small>",a.pos&&(t.h.pos.classList.remove("bump"),t.h.pos.offsetWidth,t.h.pos.classList.add("bump"))}l.kmh!==a.kmh&&(t.h.kmh.textContent=l.kmh,t.h.bar.style.width=Math.min(100,l.kmh/1.5)+"%");const h=l.roulette?"roll":l.item||"";if(h!==a.itemKey||l.roulette&&Math.floor(l.rt*12)!==a.rf){const u=l.roulette?["boost","thorns","bat"][Math.floor(l.rt*12)%3]:l.item;t.h.item.innerHTML=u?a1[u]:"",t.h.item.classList.toggle("ready",!!l.item&&!l.roulette),a.rf=Math.floor(l.rt*12)}t.h.wrong.classList.toggle("hidden",!l.wrong),a={...l,itemKey:h,rf:a.rf}},t.resetHUD=()=>{a={}},t.banner=l=>{const h=t.h.banner;h.textContent=l,h.classList.remove("show"),h.offsetWidth,h.classList.add("show")},t.count=(l,h)=>{t.h.count.innerHTML=l?'<span class="'+(h?"go":"")+'">'+l+"</span>":""},t.results=di('<section class="screen" id="results"><div class="res"><h2></h2><div class="big"></div><div class="tbl"></div><div class="row" style="margin-top:6px"><button class="btn primary" data-a="again">'+Vt("raceAgain")+'</button><button class="btn ghost" data-a="change">'+Vt("changeRacer")+'</button><button class="btn ghost" data-a="menu">'+Vt("menu")+"</button></div></div></section>"),s.appendChild(t.results),t.showResults=(l,h)=>{const u=t.results,d=l.findIndex(f=>f.me)+1;u.querySelector("h2").textContent=lt(d===1?"victory":d<=3?"podium":"finished"),u.querySelector(".big").textContent=yc(d)+" · "+lt("time")+" "+h.time+" · "+lt("bestLap")+" "+h.best,u.querySelector(".tbl").innerHTML=l.map((f,p)=>'<div class="tr-row'+(f.me?" me":"")+'" style="animation-delay:'+p*.07+'s"><b>'+yc(p+1)+'</b><span><i style="background:'+f.color+'"></i>'+f.name+'</span><span class="tm">'+f.time+"</span></div>").join("")},t.pause=di('<div class="overlay" id="pause"><div class="panel"><h2 data-t="paused">'+lt("paused")+'</h2><div class="btns"><button class="btn primary" data-a="resume">'+Vt("resume")+'</button><button class="btn ghost" data-a="restart">'+Vt("restart")+'</button><button class="btn ghost" data-a="settings">'+Vt("settings")+'</button><button class="btn ghost" data-a="quit">'+Vt("quit")+'</button></div><p class="hint" data-t="ctrlKeys">'+lt("ctrlKeys")+'</p><p class="hint" data-t="ctrlTouch">'+lt("ctrlTouch")+"</p></div></div>"),s.appendChild(t.pause),t.settings=di('<div class="overlay" id="settings"><div class="panel"><h2 data-t="settings">'+lt("settings")+'</h2><div class="set-row"><span data-t="language">'+lt("language")+'</span><select id="set-lang">'+Jr.map(l=>'<option value="'+l.id+'">'+l.name+"</option>").join("")+'</select></div><div class="set-row"><span data-t="quality">'+lt("quality")+'</span><div class="seg" id="set-q">'+["low","medium","high"].map(l=>'<button data-q="'+l+'">'+Vt(l)+"</button>").join("")+'</div></div><p class="hint" data-t="qualityHint">'+lt("qualityHint")+'</p><div class="set-row"><span data-t="haptics">'+lt("haptics")+'</span><div class="seg" id="set-hap"><button data-h="1">'+Vt("on")+'</button><button data-h="0">'+Vt("off")+'</button></div></div><div class="set-row"><span data-t="music">'+lt("music")+'</span><input type="range" id="set-mus" min="0" max="1" step="0.05"></div><div class="set-row"><span data-t="sfx">'+lt("sfx")+'</span><input type="range" id="set-sfx" min="0" max="1" step="0.05"></div><div class="lbl" data-t="controls" style="margin-top:4px">'+lt("controls")+'</div><p class="hint" data-t="ctrlKeys">'+lt("ctrlKeys")+'</p><p class="hint" data-t="ctrlTouch">'+lt("ctrlTouch")+'</p><div class="btns"><button class="btn primary" data-a="closeSettings">'+Vt("back")+"</button></div></div></div>"),s.appendChild(t.settings);const c=t.settings;c.querySelector("#set-lang").onchange=l=>e.lang(l.target.value);for(const l of c.querySelectorAll("[data-q]"))l.onclick=()=>e.set("quality",l.dataset.q);for(const l of c.querySelectorAll("[data-h]"))l.onclick=()=>e.set("haptics",l.dataset.h==="1");return c.querySelector("#set-mus").oninput=l=>e.set("music",+l.target.value),c.querySelector("#set-sfx").oninput=l=>e.set("sfx",+l.target.value),t.syncSettings=l=>{for(const h of c.querySelectorAll("[data-q]"))h.classList.toggle("on",h.dataset.q===l.quality);for(const h of c.querySelectorAll("[data-h]"))h.classList.toggle("on",h.dataset.h==="1"==!!l.haptics);c.querySelector("#set-mus").value=l.music,c.querySelector("#set-sfx").value=l.sfx,t.markLang()},t.rotate=di('<div id="rotate"><svg viewBox="0 0 64 64" fill="none" stroke="#ff2d55" stroke-width="3"><rect x="20" y="6" width="24" height="44" rx="4"/><circle cx="32" cy="43" r="2"/></svg><span data-t="rotate">'+lt("rotate")+"</span></div>"),s.appendChild(t.rotate),s.addEventListener("click",l=>{const h=l.target.closest("[data-a]");h&&(e.click?.(),e.action(h.dataset.a))}),t.show=l=>{for(const h of["title","select","loading","hud","results"])t[h].classList.toggle("on",h===l)},t.overlay=(l,h)=>t[l].classList.toggle("on",h),t}function u1(s,e){const t=new Gl;t.environment=s,t.background=new De(722448),t.fog=new Vl(722448,9,26);const n=cd(e),i=dd();n.userData.seat.add(i),va(n,v=>v.userData.keep);const r=new ht;r.add(n),t.add(r);const o=new ot(new It(2.6,2.75,.18,64),new Rt({color:1379096,roughness:.22,metalness:.4}));o.position.y=-.09,o.receiveShadow=!0,r.add(o);const a=new ot(new sn(2.62,.035,8,96),new Rt({color:0,emissive:16720968,emissiveIntensity:2.4}));a.rotation.x=Math.PI/2,a.position.y=.01,r.add(a);for(let v=0;v<24;v++){const S=v/24*Math.PI*2,E=new ot(new it(.05,.02,.22),new Rt({color:0,emissive:v%2?11685375:16720968,emissiveIntensity:1.6}));E.position.set(Math.cos(S)*2.35,.005,Math.sin(S)*2.35),E.rotation.y=-S,r.add(E)}const c=new ot(new Js(30,48),new Rt({color:788240,roughness:.55,metalness:.2}));c.rotation.x=-Math.PI/2,c.position.y=-.18,c.receiveShadow=!0,t.add(c);const l=new Rt({color:1839648,roughness:.8}),h=new ki;h.moveTo(-1.6,0),h.lineTo(-1.6,3.2),h.quadraticCurveTo(-1.5,5,0,6),h.quadraticCurveTo(1.5,5,1.6,3.2),h.lineTo(1.6,0),h.lineTo(1.3,0),h.lineTo(1.3,3.2),h.quadraticCurveTo(1.2,4.6,0,5.5),h.quadraticCurveTo(-1.2,4.6,-1.3,3.2),h.lineTo(-1.3,0);const u=new us(h,{depth:.4,bevelEnabled:!1});for(let v=-2;v<=2;v++){const S=new ot(u,l),E=v*.42;S.position.set(Math.sin(E)*9,-.18,-Math.cos(E)*9),S.rotation.y=-E,t.add(S);const A=new ot(new Tn(2.4,5),new ln({color:v%2?3804240:5900828,transparent:!0,opacity:.55}));A.position.copy(S.position).multiplyScalar(1.02),A.position.y=2.4,A.rotation.y=-E,t.add(A)}t.add(new Jf(6970024,1707024,.5));const d=new qo(16769256,60,20,.55,.6,1.4);d.position.set(3.5,5.5,4.5),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),d.shadow.bias=-4e-4,d.shadow.normalBias=.02,t.add(d),t.add(d.target);const f=new qo(16720968,80,20,.7,.7,1.4);f.position.set(-4.5,3.2,-3.5),t.add(f),t.add(f.target);const p=new qo(11030015,70,20,.7,.7,1.4);p.position.set(4.5,2.6,-4),t.add(p),t.add(p.target);const _=120,g=new Float32Array(_*3);for(let v=0;v<_;v++)g[v*3]=(Math.random()-.5)*14,g[v*3+1]=Math.random()*6,g[v*3+2]=(Math.random()-.5)*10-2;const m=new pt;m.setAttribute("position",new _t(g,3));const M=new Vs(m,new Hs({map:oa(),size:.09,color:16738938,transparent:!0,depthWrite:!1,blending:Oi}));t.add(M);const x=new tn(36,1,.1,100);return{scene:t,cam:x,update(v,S){r.rotation.y=.9+v*.32,ld(n,{speed:0,steer:Math.sin(v*.8)*.25,dt:0}),pd(i,{steer:Math.sin(v*.8)*.25,t:v,boost:0,drift:0}),a.material.emissiveIntensity=2+Math.sin(v*2)*.5;const E=m.attributes.position.array;for(let T=0;T<_;T++)E[T*3+1]+=.004,E[T*3+1]>6&&(E[T*3+1]=0);m.attributes.position.needsUpdate=!0,x.aspect=S;const A=S>1.7?6.4:7.6;x.position.set(0,1.55,A);const F=S>1.3?-1.45*Math.min(1.4,S/1.6):0;x.lookAt(F,.55,0),x.updateProjectionMatrix()}}}const ss=3,f1=Math.min(.3,+new URLSearchParams(location.search).get("dtcap")||.05),wd="eve-kart-demo-settings",Al=new URLSearchParams(location.search),Ed=matchMedia("(pointer: coarse)").matches;function d1(){if(!Ed)return"high";const s=navigator.deviceMemory||4,e=navigator.hardwareConcurrency||4;return s<=3||e<=4?"low":"medium"}const zt=Object.assign({quality:d1(),haptics:!0,music:.55,sfx:.8,diff:"normal"},(()=>{try{return JSON.parse(localStorage.getItem(wd))||{}}catch{return{}}})());["low","medium","high"].includes(Al.get("q"))&&(zt.quality=Al.get("q"));const Ju=()=>{try{localStorage.setItem(wd,JSON.stringify(zt))}catch{}};yd(zt.haptics);ah(zt.music,zt.sfx);const ir=ay["crimson-cathedral"],Ct=new cy(ir),ua=kM(Ct),p1=(s,e)=>{let t=s-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t},Jo=s=>{if(!isFinite(s)||s<=0)return"--:--.--";const e=Math.floor(s/60),t=s-e*60;return e+":"+(t<10?"0":"")+t.toFixed(2)},m1=s=>"#"+s.toString(16).padStart(6,"0"),P={state:"boot",phase:"idle",quality:null,renderer:null,scene:null,cam:null,post:null,world:null,fx:null,items:null,meshes:[],karts:[],ais:[],player:null,ranking:[],raceTime:0,countT:0,introT:0,finishT:0,paused:!1,attract:!1,shot:0,shotT:0,resScale:1,frameMs:16,showroom:null,showPost:null,buildPromise:null,buildProgress:0,lastBanner:""};window.__game=P;P.track=Ct;P.line=ua;P.settings=zt;const hs=new QM(document.getElementById("ui"));window.__inp=hs;const st=h1(document.getElementById("ui"),{lang:async s=>{await bd(s),Td(),st.markLang(),st.resetHUD()},diff:s=>{zt.diff=s,Ju(),st.markDiff(s)},set:(s,e)=>{zt[s]=e,Ju(),s==="haptics"&&(yd(e),e&&Ln(30)),(s==="music"||s==="sfx")&&ah(zt.music,zt.sfx),st.syncSettings(zt)},click:()=>{Zt("ui")},action:s=>g1[s]?.()}),g1={play:()=>{_1(),$u()},settings:()=>{P.state,st.syncSettings(zt),st.overlay("settings",!0)},closeSettings:()=>{st.overlay("settings",!1)},back:()=>$o(),start:()=>Mc(),pause:()=>zs(!0),resume:()=>zs(!1),restart:()=>{zs(!1),Mc()},quit:()=>{zs(!1),$o()},again:()=>Mc(),change:()=>$u(),menu:()=>$o()};function _1(){if(Ed)try{const s=document.documentElement;(s.requestFullscreen?s.requestFullscreen({navigationUI:"hide"}):Promise.resolve()).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})}catch{}}let Sn=!1;function Ad(){Sn||(Sn=!0,YM(),ah(zt.music,zt.sfx),$M(ir.music?.bpm||132).then(()=>{(P.state==="title"||P.state==="select")&&xa(!1)}))}addEventListener("pointerdown",Ad,{capture:!0});addEventListener("keydown",Ad,{capture:!0});async function v1(s){P.quality=s,wM(s),P.renderer&&(P.renderer.dispose(),P.renderer.forceContextLoss?.());const e=document.getElementById("gl"),t=e.cloneNode(!1);e.replaceWith(t);const n=TM(t,s);P.renderer=n,n.info.autoReset=!1;const i=new Gl;i.environment=FM(n),P.scene=i,P.cam=new tn(62,innerWidth/innerHeight,.1,1600);const r=l=>{P.buildProgress=l*.85,st.setLoad(P.buildProgress)};P.world=await pM({track:Ct,def:ir,renderer:n,scene:i,quality:s,onProgress:r}),P.meshes=[];const o=[Zr[0],...md];for(let l=0;l<o.length;l++){const h=o[l],u=cd(h.kart),d=h.driver==="eve"?dd():UM(h.kart);u.userData.seat.add(d),va(u,f=>f.userData.keep),u.userData.driver=d,u.rotation.order="YXZ",i.add(u),P.meshes.push(u),P.buildProgress=.85+.1*(l+1)/o.length,st.setLoad(P.buildProgress),await new Promise(f=>setTimeout(f,0))}P.fx=new HM(i,s),P.items=new jM(i,Ct,ir,P.fx,{play:y1}),P.post=new ad(n,i,P.cam,s),P.resScale=1,P.showroom=null,P.showPost=null;const a=P.items.roseProto.clone(),c=P.items.batProto.clone();i.add(a,c);try{n.compile(i,P.cam)}catch{}i.remove(a,c),P.buildProgress=1,st.setLoad(1)}function Ma(){return P.quality===zt.quality&&P.buildPromise||(P.buildPromise=v1(zt.quality)),P.buildPromise}function Rd(){P.post&&(P.post.resize(),Sa(),P.fx?.setScale(innerHeight*P.renderer.getPixelRatio()),P.showPost&&P.showPost.resize())}addEventListener("resize",Rd);function Sa(){const s=P.post.dpr*P.resScale;P.renderer.setPixelRatio(s),P.post.composer?(P.post.composer.setPixelRatio(s),P.post.composer.setSize(innerWidth,innerHeight)):P.renderer.setSize(innerWidth,innerHeight,!1),P.fx?.setScale(innerHeight*s)}function x1(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Cd(s){const e=Ct.length,t=ir.startU*e,n=[Zr[0],...md],i=x1(s?7:Date.now()&65535);P.karts=n.map((c,l)=>new OM(Ct,c,{id:c.id,isPlayer:l===0&&!s})),[1,2,3,4,0,5].forEach((c,l)=>{const h=Math.floor(l/2),u=P.karts[c];u.reset(t-7-h*7-l%2*2.5,(l%2?1:-1)*3.4),u.color=m1(n[c].kart.glow),u.name=n[c].name}),P.player=P.karts[0];const o=_c[s?"hard":zt.diff]||_c.normal;P.ais=P.karts.map((c,l)=>l===0&&!s?null:new Xu(c,Ct,ua,o,i)),P.playerAuto=new Xu(P.player,Ct,ua,_c.normal,i);const a=P.items;for(const c of[...a.traps,...a.bats])P.scene.remove(c.m);a.traps.length=0,a.bats.length=0;for(const c of a.boxes)c.alive=1,c.t=0,c.grow=1;P.raceTime=0,P.time=0,P.finishT=0,P.ranking=[...P.karts],P.attract=s,P.startPress=-1,P.lastPos=0,P.resultsShown=!1,P.camInit=!1,P.camPlaced=!1,P.shot=0,P.shotT=0,Pd()}function $o(){st.overlay("pause",!1),ch(),hs.show(!1),P.state="title",st.show("title"),st.markLang(),Sn&&(ya(),xa(!1)),Ma().then(()=>{P.state==="title"&&(Cd(!0),P.phase="race")})}function $u(){st.overlay("pause",!1),ch(),hs.show(!1),P.state="select",st.show("select"),st.markDiff(zt.diff),Ma().then(()=>{P.showroom||(P.showroom=u1(P.scene.environment,Zr[0].kart),P.showPost=new ad(P.renderer,P.showroom.scene,P.showroom.cam,P.quality==="low"?"low":"medium"),Sa())})}async function Mc(){st.overlay("pause",!1),st.overlay("settings",!1),P.state="loading",st.tip(),st.show("loading");const s=performance.now();await Ma();const e=Math.max(0,900-(performance.now()-s));await new Promise(t=>setTimeout(t,e)),Cd(!1),Sa(),P.state="race",P.phase="intro",P.introT=0,P.countT=3,P.lastCount=4,st.resetHUD(),st.count(""),st.show("hud"),hs.show(!0),C1(),Sn&&(ya(),ZM())}function zs(s){P.state!=="race"||P.phase==="results"||(P.paused=s,st.overlay("pause",s),KM(s))}document.addEventListener("visibilitychange",()=>{document.hidden&&P.state==="race"&&!P.paused&&zs(!0)});function y1(s,e){if(P.state!=="race"||!Sn)return;if(e.isPlayer){Zt(s),s==="hit"?Ln([60,40,90]):s==="box"&&Ln(15);return}const t=P.player;t&&(t.x-e.x)**2+(t.z-e.z)**2<1225&&Zt(s,{})}function M1(){for(const s of P.karts)for(const e of s.events)if(e.type==="lap"&&e.lap>ss&&!s.finished&&(s.finished=!0,s.finishTime=P.raceTime,s.isPlayer&&S1()),!(!s.isPlayer||!Sn))switch(e.type){case"hop":Zt("hop");break;case"driftTier":Zt("tier",{tier:e.tier}),Ln(18+e.tier*8);break;case"boost":Zt("boost"),Ln(30);break;case"land":e.air>.25&&(Zt("land"),Ln(25));break;case"trick":Zt("trick");break;case"wall":Zt("wall"),Ln(Math.min(80,20+e.power*2));break;case"bump":Zt("bump"),Ln(20);break;case"hit":Ln([60,40,90]);break;case"itemReady":Zt("ready");break;case"lap":e.lap===ss?(st.banner(lt("finalLap")),Zt("final"),ya(),setTimeout(()=>P.state==="race"&&xa(!0),900)):e.lap>1&&e.lap<=ss&&(st.banner(lt("lap")+" "+e.lap+"/"+ss),Zt("lap"));break}}function S1(){P.phase="finished",P.finishT=0,st.banner(lt("finish")),hs.show(!1),Sn&&(Zt("win"),Ln([80,60,80,60,160]))}function b1(){P.phase="results",P.resultsShown=!0,ch();const s=Ct.length,e=P.karts.map(i=>{let r=i.finishTime;if(!i.finished){const o=ss*s-i.raceDist();r=P.raceTime+Math.max(0,o)/Math.max(12,i.maxV*.8)}return{k:i,tt:r,name:i.name,color:i.color,me:i===P.player,est:!i.finished}}).sort((i,r)=>i.tt-r.tt),t=P.player,n=t.lapTimes.length?Math.min(...t.lapTimes):0;st.showResults(e.map(i=>({...i,time:Jo(i.tt)+(i.est?"*":"")})),{time:Jo(t.finishTime),best:Jo(n)}),P.lastResults=e.map(i=>({name:i.name,time:i.tt,est:i.est})),st.show("results")}function Pd(){P.ranking=[...P.karts].sort((s,e)=>s.finished&&e.finished?s.finishTime-e.finishTime:s.finished?-1:e.finished?1:e.raceDist()-s.raceDist())}const T1={steer:0,throttle:0,brake:0,drift:!1,item:!1};function w1(s,e){if(P.phase==="race"||P.phase==="finished"||P.phase==="results"){P.raceTime+=s,P.time+=s;for(let n=0;n<P.karts.length;n++){const i=P.karts[n];let r;i.isPlayer&&!i.finished?r=e:i.isPlayer?r=P.playerAuto.think(s,P.karts,P.karts[1]):r=P.ais[n].think(s,P.karts,P.attract?P.karts[0]:P.player),r.item&&i.item&&i.roulette<=0&&P.items.useItem(i,P.karts,P.ranking),i.update(r,s,P.raceTime)}BM(P.karts),P.items.update(s,P.time,P.karts,P.ranking),Pd(),M1();for(let n=0;n<P.karts.length;n++){const i=P.karts[n],r=i.isPlayer&&!i.finished;if(i.stuckT=Math.abs(i.v)<2.5&&i.spin<=0||i.wrongWay>(r?2:0)?(i.stuckT||0)+s:0,i.stuckT>(r?4:3)){const o=i.proj.s,a=i.lap,c=i.nextCP,l=i.lapTimes,h=i.lapStart,u=i.finished,d=i.finishTime;i.reset(o,ua[i.proj.i]),Object.assign(i,{lap:a,nextCP:c,lapTimes:l,lapStart:h,finished:u,finishTime:d}),i.stuckT=0}}}}new I;const fa=new I,Bt={x:0,y:0,z:0,yaw:0,fov:62};function E1(){const s=innerWidth/innerHeight;return s>1.9?54:s>1.5?60:66}function Rl(s,e,t=0){const n=P.cam,i=Math.abs(s.v),r=Math.min(1,i/(s.maxV*1.25)),o=s.spin>0?s.vh:s.h*.65+s.vh*.35;P.camInit||(Bt.yaw=o,P.camInit=!0),Bt.yaw+=p1(o,Bt.yaw)*Math.min(1,e*(s.drift?3.2:5));const a=5+r*.9+(s.boost>0?.6:0),c=1.95+r*.25;let l=Bt.yaw+s.slip*.35,h=a,u=c;if(t>0){const v=t*t*(3-2*t);l+=v*Math.PI*.95,h=a+v*4,u=c+v*.8}const d=s.x-Math.sin(l)*h,f=s.z-Math.cos(l)*h,p=Ct.project(d,f,s.proj.i,{}),_=Ct.height(p.i,p.fr,Math.max(-Ct.wall,Math.min(Ct.wall,p.d))),g=Math.max(s.y+u,_+.9),m=t>0?1:Math.min(1,e*14);Bt.x+=(d-Bt.x)*m,Bt.z+=(f-Bt.z)*m,Bt.y+=(g-Bt.y)*Math.min(1,e*(t>0?30:8)),P.camPlaced||(Bt.x=d,Bt.y=g,Bt.z=f,P.camPlaced=!0);const M=s.shake*.12;n.position.set(Bt.x+(Math.random()-.5)*M,Bt.y+(Math.random()-.5)*M,Bt.z+(Math.random()-.5)*M),fa.set(s.x+Math.sin(l)*4.5,s.y+1.05,s.z+Math.cos(l)*4.5),n.lookAt(fa);const x=E1()+r*6+(s.boost>0?9:0);Bt.fov+=(x-Bt.fov)*Math.min(1,e*4),Math.abs(n.fov-Bt.fov)>.05&&(n.fov=Bt.fov,n.updateProjectionMatrix())}function A1(s,e,t){P.shotT+=e,P.shotT>6.5&&(P.shotT=0,P.shot=(P.shot+1)%4,P.camInit=!1,P.camPlaced=!1);const n=P.cam,i=s.h;if(P.shot===0){Rl(s,e);return}let r,o,a;if(P.shot===1){const u=i+.9+P.shotT*.12;r=s.x+Math.sin(u)*5.2,a=s.z+Math.cos(u)*5.2,o=s.y+1.1}else if(P.shot===2){const u=i+2.6-P.shotT*.1;r=s.x+Math.sin(u)*6.5,a=s.z+Math.cos(u)*6.5,o=s.y+2.4}else{const u=i-1.3;r=s.x+Math.sin(u)*3.8,a=s.z+Math.cos(u)*3.8,o=s.y+.7}const c=Ct.project(r,a,s.proj.i,{}),l=Ct.height(c.i,c.fr,Math.max(-Ct.wall,Math.min(Ct.wall,c.d)));n.position.set(r,Math.max(o,l+.6),a),fa.set(s.x,s.y+.8,s.z),n.lookAt(fa);const h=P.shot===3?46:52;n.fov!==h&&(n.fov=h,n.updateProjectionMatrix())}const ko=new I,Qu={town:[.35,.3,.32],graveyard:[.32,.3,.26],moor:[.36,.32,.22],ramparts:[.34,.3,.3],forest:[.25,.28,.2]};function R1(s,e){const t=P.cam.position;for(let n=0;n<P.karts.length;n++){const i=P.karts[n],r=P.meshes[n],o=i.proj,a=Math.sin(Math.min(1,i.hop)*Math.PI)*.32*(i.hop>0?1:0);r.position.set(i.x,i.y+a,i.z);let c=i.h+i.slip*.55;i.spin>0&&(c+=(1.05-i.spin)/1.05*Math.PI*4),i.trick&&!i.onGround&&(c+=Math.min(1,i.trickT/.45)*Math.PI*2),r.rotation.y=c;const l=Ct.height(o.i,o.fr,o.d+.8),h=Ct.height(o.i,o.fr,o.d-.8),u=-Math.atan2(l-h,1.6),d=i.onGround?-Math.atan(Ct.f.ty[o.i]):Math.max(-.3,Math.min(.3,-i.vy*.02));r.rotation.x+=(d-r.rotation.x)*Math.min(1,s*10),r.rotation.z+=(u-r.rotation.z)*Math.min(1,s*10);const f=(t.x-i.x)**2+(t.z-i.z)**2<4900;if(r.visible=(t.x-i.x)**2+(t.z-i.z)**2<420*420,!f)continue;const p=Math.min(1,Math.abs(i.v)/30);ld(r,{speed:i.v,steer:i.steerS,dt:s,roll:-i.steerS*.07*p-i.drift*.04,pitch:i.boost>0?-.03:0}),pd(r.userData.driver,{steer:i.steerS,t:e+n,boost:i.boost>0?1:0,drift:i.drift});const _=P.fx,g=Math.sin(c),m=Math.cos(c),M=x=>{const v=x*.66,S=-.85;return[i.x+m*v+g*S,i.y+.12,i.z-g*v+m*S]};if(i.drift&&i.onGround){const x=i.driftTier;for(const v of[-1,1]){const S=M(v);_.sparks(S[0],S[1],S[2],x,x?2:1,[-g,-m])}if(Math.random()<.5){const v=M(i.drift);_.dust(v[0],v[1],v[2],.42,.38,.44,.6)}}if(i.boost>0)for(const x of r.userData.exhausts||[])x.getWorldPosition(ko),_.flame(ko.x,ko.y,ko.z,-g*6,.6,-m*6,i.boostKind===3||i.boostKind===4?3:1);if(i.offroad&&Math.abs(i.v)>6&&Math.random()<.6){const x=Qu[Ct.sectionAt?Ct.sectionAt(o.i):"town"]||Qu.town,v=M(Math.random()<.5?-1:1);_.dust(v[0],v[1],v[2],x[0],x[1],x[2],1)}for(const x of i.events)if(x.type==="land"&&x.air>.3)for(let v=0;v<6;v++){const S=M(v%2?1:-1);_.dust(S[0],S[1],S[2],.4,.36,.4,1.3)}}}let Cl=null,Sc=0;const dn={minX:0,minZ:0,sc:1,pad:8};function C1(){const s=st.h.mini,e=Math.min(2,devicePixelRatio),t=s.clientWidth||120;s.width=s.height=Math.round(t*e);const n=Ct.f,i=Ct.N;let r=1e9,o=-1e9,a=1e9,c=-1e9;for(let g=0;g<i;g++)r=Math.min(r,n.x[g]),o=Math.max(o,n.x[g]),a=Math.min(a,n.z[g]),c=Math.max(c,n.z[g]);const l=10*e,h=(s.width-l*2)/Math.max(o-r,c-a);Object.assign(dn,{minX:r,minZ:a,sc:h,pad:l,cx:(s.width-(o-r)*h)/2,cz:(s.height-(c-a)*h)/2,dpr:e});const u=document.createElement("canvas");u.width=s.width,u.height=s.height;const d=u.getContext("2d"),f=g=>[s.width-(dn.cx+(n.x[g]-dn.minX)*h),s.height-(dn.cz+(n.z[g]-dn.minZ)*h)];dn.P=(g,m)=>[s.width-(dn.cx+(g-dn.minX)*h),s.height-(dn.cz+(m-dn.minZ)*h)],d.lineJoin="round",d.lineCap="round";for(const[g,m]of[[9*e,"rgba(0,0,0,.55)"],[6*e,"#3a2436"],[2.2*e,"#d9b9c6"]]){d.beginPath();for(let M=0;M<=i;M+=6){const x=f(M%i);M?d.lineTo(x[0],x[1]):d.moveTo(x[0],x[1])}d.closePath(),d.strokeStyle=m,d.lineWidth=g,d.stroke()}const p=Ct.idxAt(ir.startU*Ct.length),_=f(p);d.fillStyle="#fff",d.fillRect(_[0]-4*e,_[1]-1.5*e,8*e,3*e),Cl=u}function P1(){const s=st.h.mini;if(!Cl)return;const e=s.getContext("2d");e.clearRect(0,0,s.width,s.height),e.drawImage(Cl,0,0);const t=dn.dpr;for(const r of P.karts){if(r===P.player)continue;const o=dn.P(r.x,r.z);e.beginPath(),e.arc(o[0],o[1],3.6*t,0,7),e.fillStyle=r.color,e.fill(),e.lineWidth=1.2*t,e.strokeStyle="#000",e.stroke()}for(const r of P.items.bats){const o=dn.P(r.x,r.z);e.fillStyle="#c070ff",e.fillRect(o[0]-2*t,o[1]-2*t,4*t,4*t)}const n=P.player,i=dn.P(n.x,n.z);e.save(),e.translate(i[0],i[1]),e.rotate(-n.h+Math.PI),e.beginPath(),e.moveTo(0,-7*t),e.lineTo(5*t,5*t),e.lineTo(0,2.5*t),e.lineTo(-5*t,5*t),e.closePath(),e.fillStyle="#ff2d55",e.fill(),e.lineWidth=1.6*t,e.strokeStyle="#fff",e.stroke(),e.restore()}let ef=performance.now(),bc=0,Tc=0,wc=0;P.stats={frames:0,slow:0,worst:0,hist:[]};function Id(s){requestAnimationFrame(Id);let e=(s-ef)/1e3;ef=s;const t=Math.min(f1,e);if(!P.renderer||!P.post||!P.world)return;const n=s/1e3;if(P.state==="select"&&P.showroom){P.showroom.update(n,innerWidth/innerHeight),P.renderer.info.reset(),P.showPost.render(0);return}if(P.karts.length===0)return;const i=P.paused;if(!i&&(P.state==="race"||P.state==="title"||P.state==="loading"||P.state==="select")){P.state==="race"&&hs.takePause()&&P.phase!=="results"&&zs(!0);let a=T1;if(P.state==="race"){if(a=hs.read(),P.phase==="intro")P.introT+=t,P.introT>2.2&&(P.phase="count",P.camInit=!1);else if(P.phase==="count"){const h=P.countT;P.countT-=t;const u=Math.ceil(P.countT);if(u!==P.lastCount&&u>=1&&(P.lastCount=u,st.count(String(u)),Sn&&Zt("count"),Ln(25)),a.throttle>0&&P.startPress<0&&(P.startPress=P.countT),a.throttle<=0&&(P.startPress=-1),Sn&&xc(a.throttle?14:0,P.player.maxV,a.throttle,!1,0,!1,!1),P.countT<=0&&h>0){P.phase="race",st.count(lt("go"),!0),setTimeout(()=>P.phase!=="count"&&st.count(""),900),Sn&&(Zt("go"),xa(!1)),Ln(60),P.startPress>0&&P.startPress<1&&P.player.giveBoost(1,2);for(let d=1;d<P.karts.length;d++)Math.random()<.35&&P.karts[d].giveBoost(.7,2)}}(P.phase==="finished"||P.phase==="results")&&(P.finishT+=t,P.phase==="finished"&&P.finishT>3.2&&b1())}const c=Math.max(1,Math.ceil(t/(1/60))),l=t/c;for(let h=0;h<c;h++)w1(l,a);if(P.state==="race"&&P.phase==="race"&&Sn){const h=P.player;xc(Math.abs(h.v),h.maxV,a.throttle,!!h.drift,h.driftTier,h.boost>0,!h.onGround)}if(P.state==="race"&&P.phase==="finished"&&Sn){const h=P.player;xc(Math.abs(h.v),h.maxV,.5,!1,0,h.boost>0,!1)}}const r=P.attract?P.karts[0]:P.player;P.state==="race"&&P.phase==="intro"?Rl(r,t,1-Math.min(1,P.introT/2.2)):P.state==="race"&&(P.phase==="count"||P.phase==="race"||P.phase==="finished")?i||Rl(r,t):i||A1(r,t),R1(i?0:t,n),i||P.fx.update(t),P.world.update(n,P.cam.position,r);const o=P.state==="race"&&r.boost>0?Math.min(1,r.boost*2):0;if(P.boostFx=(P.boostFx||0)+(o-(P.boostFx||0))*Math.min(1,t*8),P.renderer.info.reset(),P.post.render(P.boostFx),P.state==="race"&&P.phase!=="results"){const a=P.player,c=P.ranking.indexOf(a)+1;st.setHUD({lap:Math.max(1,Math.min(ss,a.lap)),laps:ss,time:Jo(P.phase==="race"?P.raceTime:a.finished?a.finishTime:0),pos:c,kmh:Math.round(Math.abs(a.v)*3.6*1.25),item:a.item,roulette:a.roulette>0,rt:n,wrong:a.wrongWay>1&&P.phase==="race"}),Sc-=t,Sc<=0&&(Sc=1/15,P1()),P.lastPos&&c<P.lastPos&&P.phase==="race"&&Sn&&Zt("tick"),P.lastPos=c}if(P.state==="race"&&P.phase==="race"&&!i){const a=e*1e3;if(P.stats.frames++,a>34&&P.stats.slow++,P.stats.worst=Math.max(P.stats.worst,a),P.stats.hist.length<4e3&&P.stats.hist.push(Math.round(a)),P.stats.frames%60===1){const c=P.renderer.info.render;P.stats.calls=Math.max(P.stats.calls||0,c.calls),P.stats.tris=Math.max(P.stats.tris||0,c.triangles)}if(bc+=a,Tc++,wc+=e,wc>1&&!Al.has("fixedres")){const c=bc/Tc;bc=Tc=wc=0;const l=c>24?Math.max(.6,P.resScale*.88):c<15&&P.resScale<1?Math.min(1,P.resScale*1.06):P.resScale;l!==P.resScale&&(P.resScale=l,Sa())}}}(async function(){await Sd(ha()),await bd(ha(),{syncUrl:!1}),Td(),st.markLang(),st.syncSettings(zt),st.markDiff(zt.diff);const e=document.getElementById("boot");e.style.opacity="0",setTimeout(()=>e.remove(),600),$o(),await Ma(),Rd(),requestAnimationFrame(Id)})();
