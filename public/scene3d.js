/* DEAD FILE 3D table, built from scene3d/index.js. Includes three.js (c) 2010-2026 three.js authors, MIT License. */
(()=>{var Du=0,Zc=1,Nu=2;var Rs=1,Uu=2,xr=3,rs=0,dn=1,wn=2,Fi=0,as=1,jn=2,Jc=3,$c=4,Fu=5;var Cs=100,Ou=101,Bu=102,zu=103,Hu=104,ku=200,Gu=201,Vu=202,Wu=203,Kc=204,Qc=205,Xu=206,qu=207,Yu=208,Zu=209,Ju=210,$u=211,Ku=212,Qu=213,ju=214,Lo=0,Do=1,No=2,tr=3,Uo=4,Fo=5,Oo=6,Bo=7,ul=0,ed=1,td=2,xi=0,ba=1,Ea=2,Ta=3,Ps=4,wa=5,Aa=6,Ra=7;var jc=300,Is=301,vr=302,dl=303,fl=304,xs=1e3,fi=1001,zo=1002,Mn=1003,nd=1004;var Ca=1005;var Un=1006,pl=1007;var Oi=1008;var kn=1009,eh=1010,th=1011,yr=1012,ml=1013,li=1014,ei=1015,An=1016,gl=1017,_l=1018,Ls=1020,nh=35902,ih=35899,sh=1021,rh=1022,Zn=1023,Li=1026,Bi=1027,xl=1028,vl=1029,os=1030,yl=1031;var Ml=1033,Pa=33776,Ia=33777,La=33778,Da=33779,Sl=35840,bl=35841,El=35842,Tl=35843,wl=36196,Al=37492,Rl=37496,Cl=37488,Pl=37489,Na=37490,Il=37491,Ll=37808,Dl=37809,Nl=37810,Ul=37811,Fl=37812,Ol=37813,Bl=37814,zl=37815,Hl=37816,kl=37817,Gl=37818,Vl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,Zl=36495,Jl=36283,$l=36284,Ua=36285,Kl=36286;var Xr=2300,Ho=2301,Po=2302,Uc=2303,Fc=2400,Oc=2401,Bc=2402;var id=3200;var Fa=0,sd=1,zi="",Nn="srgb",qr="srgb-linear",Yr="linear",Ot="srgb";var Io=7680;var rd=519,ad=512,od=513,ld=514,ah=515,cd=516,hd=517,oh=518,lh=519,ch=35044;var hh="300 es",Kn=2e3,nr=2001;function pf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=Zr("canvas");return i.style.display="block",i}var Zh={},ir=null;function Jr(...i){let e="THREE."+i.shift();ir?ir("log",e,...i):console.log(e,...i)}function dd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ct(...i){i=dd(i);let e="THREE."+i.shift();if(ir)ir("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=dd(i);let e="THREE."+i.shift();if(ir)ir("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _s(...i){let e=i.join(" ");e in Zh||(Zh[e]=!0,ct(...i))}function fd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pd={[Lo]:Lo,[No]:Oo,[Uo]:Uo,[tr]:Fo,[Do]:Do,[Oo]:No,[Bo]:Bo,[Fo]:tr},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,kr=Math.PI/180,vs=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function uh(i,e){return(i%e+e)%e}function gf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _f(i,e,t){return i!==e?(t-i)/(e-i):0}function Gr(i,e,t){return(1-t)*i+t*e}function xf(i,e,t,n){return Gr(i,e,1-Math.exp(-t*n))}function vf(i,e=1){return e-Math.abs(uh(i,e*2)-e)}function yf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bf(i,e){return i+Math.random()*(e-i)}function Ef(i){return i*(.5-Math.random())}function Tf(i){i!==void 0&&(Jh=i);let e=Jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wf(i){return i*kr}function Af(i){return i*vs}function Rf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pf(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),c=a(t/2),o=r((e+n)/2),h=a((e+n)/2),m=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(l*h,c*m,c*f,l*o);break;case"YZY":i.set(c*f,l*h,c*m,l*o);break;case"ZXZ":i.set(c*m,c*f,l*h,l*o);break;case"XZX":i.set(l*h,c*g,c*u,l*o);break;case"YXY":i.set(c*u,l*h,c*g,l*o);break;case"ZYZ":i.set(c*g,c*u,l*h,l*o);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fh(i,e){if(e.constructor===Float32Array)return i;let t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ph(i,e){if(e.constructor===Float32Array)return i;let t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var jl={DEG2RAD:kr,RAD2DEG:vs,generateUUID:Hi,clamp:bt,euclideanModulo:uh,mapLinear:gf,inverseLerp:_f,lerp:Gr,damp:xf,pingpong:vf,smoothstep:yf,smootherstep:Mf,randInt:Sf,randFloat:bf,randFloatSpread:Ef,seededRandom:Tf,degToRad:wf,radToDeg:Af,isPowerOfTwo:Rf,ceilPowerOfTwo:Cf,floorPowerOfTwo:dh,setQuaternionFromProperEuler:Pf,normalize:ph,denormalize:fh},yh=class yh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yh.prototype.isVector2=!0;var fe=yh,hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],o=n[s+1],h=n[s+2],m=n[s+3],f=r[a+0],u=r[a+1],g=r[a+2],T=r[a+3];if(m!==T||c!==f||o!==u||h!==g){let x=c*f+o*u+h*g+m*T;x<0&&(f=-f,u=-u,g=-g,T=-T,x=-x);let _=1-l;if(x<.9995){let E=Math.acos(x),I=Math.sin(E);_=Math.sin(_*E)/I,l=Math.sin(l*E)/I,c=c*_+f*l,o=o*_+u*l,h=h*_+g*l,m=m*_+T*l}else{c=c*_+f*l,o=o*_+u*l,h=h*_+g*l,m=m*_+T*l;let E=1/Math.sqrt(c*c+o*o+h*h+m*m);c*=E,o*=E,h*=E,m*=E}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],m=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=l*g+h*m+c*u-o*f,e[t+1]=c*g+h*f+o*m-l*u,e[t+2]=o*g+h*u+l*f-c*m,e[t+3]=h*g-l*m-c*f-o*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),m=l(r/2),f=c(n/2),u=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*m+o*u*g,this._y=o*u*m-f*h*g,this._z=o*h*g+f*u*m,this._w=o*h*m-f*u*g;break;case"YXZ":this._x=f*h*m+o*u*g,this._y=o*u*m-f*h*g,this._z=o*h*g-f*u*m,this._w=o*h*m+f*u*g;break;case"ZXY":this._x=f*h*m-o*u*g,this._y=o*u*m+f*h*g,this._z=o*h*g+f*u*m,this._w=o*h*m-f*u*g;break;case"ZYX":this._x=f*h*m-o*u*g,this._y=o*u*m+f*h*g,this._z=o*h*g-f*u*m,this._w=o*h*m+f*u*g;break;case"YZX":this._x=f*h*m+o*u*g,this._y=o*u*m+f*h*g,this._z=o*h*g-f*u*m,this._w=o*h*m-f*u*g;break;case"XZY":this._x=f*h*m-o*u*g,this._y=o*u*m-f*h*g,this._z=o*h*g+f*u*m,this._w=o*h*m+f*u*g;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],h=t[6],m=t[10],f=n+l+m;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-o)*u,this._z=(a-s)*u}else if(n>l&&n>m){let u=2*Math.sqrt(1+n-l-m);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+o)/u}else if(l>m){let u=2*Math.sqrt(1+l-n-m);this._w=(r-o)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+m-n-l);this._w=(a-s)/u,this._x=(r+o)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-s*l,this._w=a*h-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,t=Math.sin(t*o)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mh=class Mh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($h.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($h.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*n),h=2*(l*t-r*s),m=2*(r*n-a*t);return this.x=t+c*o+a*m-l*h,this.y=n+c*h+l*o-r*m,this.z=s+c*m+r*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mh.prototype.isVector3=!0;var k=Mh,uc=new k,$h=new hn,Sh=class Sh{constructor(e,t,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o)}set(e,t,n,s,r,a,l,c,o){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],m=n[7],f=n[2],u=n[5],g=n[8],T=s[0],x=s[3],_=s[6],E=s[1],I=s[4],P=s[7],N=s[2],L=s[5],M=s[8];return r[0]=a*T+l*E+c*N,r[3]=a*x+l*I+c*L,r[6]=a*_+l*P+c*M,r[1]=o*T+h*E+m*N,r[4]=o*x+h*I+m*L,r[7]=o*_+h*P+m*M,r[2]=f*T+u*E+g*N,r[5]=f*x+u*I+g*L,r[8]=f*_+u*P+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8];return t*a*h-t*l*o-n*r*h+n*l*c+s*r*o-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],m=h*a-l*o,f=l*c-h*r,u=o*r-a*c,g=t*m+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/g;return e[0]=m*T,e[1]=(s*o-h*n)*T,e[2]=(l*n-s*a)*T,e[3]=f*T,e[4]=(h*t-s*c)*T,e[5]=(s*r-l*t)*T,e[6]=u*T,e[7]=(n*c-o*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;var pt=Sh,dc=new pt,Kh=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){let i={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ot&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qr]:{primaries:e,whitePoint:n,transfer:Yr,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var Ct=If();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=Zr("canvas")),Fs.width=e.width,Fs.height=e.height;let s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lf=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(fc(s[a].image)):r.push(fc(s[a]))}else r=fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var Df=0,pc=new k,Fn=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=Un,a=Oi,l=Zn,c=kn,o=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Hi(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=jc;Fn.DEFAULT_ANISOTROPY=1;var bh=class bh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,o=c[0],h=c[4],m=c[8],f=c[1],u=c[5],g=c[9],T=c[2],x=c[6],_=c[10];if(Math.abs(h-f)<.01&&Math.abs(m-T)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(m+T)<.1&&Math.abs(g+x)<.1&&Math.abs(o+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(o+1)/2,P=(u+1)/2,N=(_+1)/2,L=(h+f)/4,M=(m+T)/4,A=(g+x)/4;return I>P&&I>N?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=L/n,r=M/n):P>N?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=L/s,r=A/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=M/r,s=A/r),this.set(n,s,r,t),this}let E=Math.sqrt((x-g)*(x-g)+(m-T)*(m-T)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(x-g)/E,this.y=(m-T)/E,this.z=(f-h)/E,this.w=Math.acos((o+u+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bh.prototype.isVector4=!0;var jt=bh,Go=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var hl=class hl{constructor(e,t,n,s,r,a,l,c,o,h,m,f,u,g,T,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o,h,m,f,u,g,T,x)}set(e,t,n,s,r,a,l,c,o,h,m,f,u,g,T,x){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=l,_[13]=c,_[2]=o,_[6]=h,_[10]=m,_[14]=f,_[3]=u,_[7]=g,_[11]=T,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*m,g=l*h,T=l*m;t[0]=c*h,t[4]=-c*m,t[8]=o,t[1]=u+g*o,t[5]=f-T*o,t[9]=-l*c,t[2]=T-f*o,t[6]=g+u*o,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,u=c*m,g=o*h,T=o*m;t[0]=f+T*l,t[4]=g*l-u,t[8]=a*o,t[1]=a*m,t[5]=a*h,t[9]=-l,t[2]=u*l-g,t[6]=T+f*l,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,u=c*m,g=o*h,T=o*m;t[0]=f-T*l,t[4]=-a*m,t[8]=g+u*l,t[1]=u+g*l,t[5]=a*h,t[9]=T-f*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,u=a*m,g=l*h,T=l*m;t[0]=c*h,t[4]=g*o-u,t[8]=f*o+T,t[1]=c*m,t[5]=T*o+f,t[9]=u*o-g,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,u=a*o,g=l*c,T=l*o;t[0]=c*h,t[4]=T-f*m,t[8]=g*m+u,t[1]=m,t[5]=a*h,t[9]=-l*h,t[2]=-o*h,t[6]=u*m+g,t[10]=f-T*m}else if(e.order==="XZY"){let f=a*c,u=a*o,g=l*c,T=l*o;t[0]=c*h,t[4]=-m,t[8]=o*h,t[1]=f*m+T,t[5]=a*h,t[9]=u*m-g,t[2]=g*m-u,t[6]=l*h,t[10]=T*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nf,e,Uf)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Yi.crossVectors(n,Vn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Yi.crossVectors(n,Vn)),Yi.normalize(),to.crossVectors(Vn,Yi),s[0]=Yi.x,s[4]=to.x,s[8]=Vn.x,s[1]=Yi.y,s[5]=to.y,s[9]=Vn.y,s[2]=Yi.z,s[6]=to.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],m=n[5],f=n[9],u=n[13],g=n[2],T=n[6],x=n[10],_=n[14],E=n[3],I=n[7],P=n[11],N=n[15],L=s[0],M=s[4],A=s[8],H=s[12],U=s[1],O=s[5],Z=s[9],te=s[13],z=s[2],ee=s[6],ie=s[10],$=s[14],xe=s[3],J=s[7],W=s[11],me=s[15];return r[0]=a*L+l*U+c*z+o*xe,r[4]=a*M+l*O+c*ee+o*J,r[8]=a*A+l*Z+c*ie+o*W,r[12]=a*H+l*te+c*$+o*me,r[1]=h*L+m*U+f*z+u*xe,r[5]=h*M+m*O+f*ee+u*J,r[9]=h*A+m*Z+f*ie+u*W,r[13]=h*H+m*te+f*$+u*me,r[2]=g*L+T*U+x*z+_*xe,r[6]=g*M+T*O+x*ee+_*J,r[10]=g*A+T*Z+x*ie+_*W,r[14]=g*H+T*te+x*$+_*me,r[3]=E*L+I*U+P*z+N*xe,r[7]=E*M+I*O+P*ee+N*J,r[11]=E*A+I*Z+P*ie+N*W,r[15]=E*H+I*te+P*$+N*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],h=e[2],m=e[6],f=e[10],u=e[14],g=e[3],T=e[7],x=e[11],_=e[15],E=c*u-o*f,I=l*u-o*m,P=l*f-c*m,N=a*u-o*h,L=a*f-c*h,M=a*m-l*h;return t*(T*E-x*I+_*P)-n*(g*E-x*N+_*L)+s*(g*I-T*N+_*M)-r*(g*P-T*L+x*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],h=e[10];return t*(a*h-l*o)-n*(r*h-l*c)+s*(r*o-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],m=e[9],f=e[10],u=e[11],g=e[12],T=e[13],x=e[14],_=e[15],E=t*l-n*a,I=t*c-s*a,P=t*o-r*a,N=n*c-s*l,L=n*o-r*l,M=s*o-r*c,A=h*T-m*g,H=h*x-f*g,U=h*_-u*g,O=m*x-f*T,Z=m*_-u*T,te=f*_-u*x,z=E*te-I*Z+P*O+N*U-L*H+M*A;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ee=1/z;return e[0]=(l*te-c*Z+o*O)*ee,e[1]=(s*Z-n*te-r*O)*ee,e[2]=(T*M-x*L+_*N)*ee,e[3]=(f*L-m*M-u*N)*ee,e[4]=(c*U-a*te-o*H)*ee,e[5]=(t*te-s*U+r*H)*ee,e[6]=(x*P-g*M-_*I)*ee,e[7]=(h*M-f*P+u*I)*ee,e[8]=(a*Z-l*U+o*A)*ee,e[9]=(n*U-t*Z-r*A)*ee,e[10]=(g*L-T*P+_*E)*ee,e[11]=(m*P-h*L-u*E)*ee,e[12]=(l*H-a*O-c*A)*ee,e[13]=(t*O-n*H+s*A)*ee,e[14]=(T*I-g*N-x*E)*ee,e[15]=(h*N-m*I+f*E)*ee,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,h=a+a,m=l+l,f=r*o,u=r*h,g=r*m,T=a*h,x=a*m,_=l*m,E=c*o,I=c*h,P=c*m,N=n.x,L=n.y,M=n.z;return s[0]=(1-(T+_))*N,s[1]=(u+P)*N,s[2]=(g-I)*N,s[3]=0,s[4]=(u-P)*L,s[5]=(1-(f+_))*L,s[6]=(x+E)*L,s[7]=0,s[8]=(g+I)*M,s[9]=(x-E)*M,s[10]=(1-(f+T))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),l=Os.set(s[4],s[5],s[6]).length(),c=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let o=1/a,h=1/l,m=1/c;return ii.elements[0]*=o,ii.elements[1]*=o,ii.elements[2]*=o,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=m,ii.elements[9]*=m,ii.elements[10]*=m,t.setFromRotationMatrix(ii),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=Kn,c=!1){let o=this.elements,h=2*r/(t-e),m=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),g,T;if(c)g=r/(a-r),T=a*r/(a-r);else if(l===Kn)g=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(l===nr)g=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=m,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=T,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Kn,c=!1){let o=this.elements,h=2/(t-e),m=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s),g,T;if(c)g=1/(a-r),T=a/(a-r);else if(l===Kn)g=-2/(a-r),T=-(a+r)/(a-r);else if(l===nr)g=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=m,o[9]=0,o[13]=u,o[2]=0,o[6]=0,o[10]=g,o[14]=T,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};hl.prototype.isMatrix4=!0;var Lt=hl,Os=new k,ii=new Lt,Nf=new k(0,0,0),Uf=new k(1,1,1),Yi=new k,to=new k,Vn=new k,jh=new Lt,eu=new hn,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],m=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-bt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eu.setFromEuler(this),this.setFromQuaternion(eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ff=0,tu=new k,Bs=new hn,Ti=new Lt,no=new k,Ir=new k,Of=new k,Bf=new hn,nu=new k(1,0,0),iu=new k(0,1,0),su=new k(0,0,1),ru={type:"added"},zf={type:"removed"},zs={type:"childadded",child:null},mc={type:"childremoved",child:null},en=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Hn,n=new hn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new pt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,t){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Ir,no,this.up):Ti.lookAt(no,Ir,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ru),zs.child=e,this.dispatchEvent(zs),zs.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zf),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ru),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,Of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Bf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let m=c[o];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),h=a(e.images),m=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new k(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hf={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let T of e.hand.values()){let x=t.getJointPose(T,n),_=this._getHandJoint(o,T);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let h=o.joints["index-finger-tip"],m=o.joints["thumb-tip"],f=h.position.distanceTo(m.position),u=.02,g=.005;o.inputState.pinching&&f>u+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&f<=u-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Hf)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},io={h:0,s:0,l:0};function gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=uh(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gc(a,r,e+1/3),this.g=gc(a,r,e),this.b=gc(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return Ct.workingToColorSpace(Cn.copy(this),e),Math.round(bt(Cn.r*255,0,255))*65536+Math.round(bt(Cn.g*255,0,255))*256+Math.round(bt(Cn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let m=a-l;switch(o=h<=.5?m/(a+l):m/(2-a-l),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Nn){Ct.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(io);let n=Gr(Zi.h,io.h,t),s=Gr(Zi.s,io.s,t),r=Gr(Zi.l,io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new je;je.NAMES=md;var Kr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ys=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new k,wi=new k,_c=new k,Ai=new k,Hs=new k,ks=new k,au=new k,xc=new k,vc=new k,yc=new k,Mc=new jt,Sc=new jt,bc=new jt,Pi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),wi.subVectors(n,t),_c.subVectors(e,t);let a=si.dot(si),l=si.dot(wi),c=si.dot(_c),o=wi.dot(wi),h=wi.dot(_c),m=a*o-l*l;if(m===0)return r.set(0,0,0),null;let f=1/m,u=(o*c-l*h)*f,g=(a*h-l*c)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(a,Ai.y),c.addScaledVector(l,Ai.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(Sc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),wi.subVectors(e,t),si.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),si.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Hs.subVectors(s,n),ks.subVectors(r,n),xc.subVectors(e,n);let c=Hs.dot(xc),o=ks.dot(xc);if(c<=0&&o<=0)return t.copy(n);vc.subVectors(e,s);let h=Hs.dot(vc),m=ks.dot(vc);if(h>=0&&m<=h)return t.copy(s);let f=c*m-h*o;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Hs,a);yc.subVectors(e,r);let u=Hs.dot(yc),g=ks.dot(yc);if(g>=0&&u<=g)return t.copy(r);let T=u*o-c*g;if(T<=0&&o>=0&&g<=0)return l=o/(o-g),t.copy(n).addScaledVector(ks,l);let x=h*g-u*m;if(x<=0&&m-h>=0&&u-g>=0)return au.subVectors(r,s),l=(m-h)/(m-h+(u-g)),t.copy(s).addScaledVector(au,l);let _=1/(x+T+f);return a=T*_,l=f*_,t.copy(n).addScaledVector(Hs,a).addScaledVector(ks,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),ro.subVectors(this.max,Lr),Gs.subVectors(e.a,Lr),Vs.subVectors(e.b,Lr),Ws.subVectors(e.c,Lr),Ji.subVectors(Vs,Gs),$i.subVectors(Ws,Vs),ds.subVectors(Gs,Ws);let t=[0,-Ji.z,Ji.y,0,-$i.z,$i.y,0,-ds.z,ds.y,Ji.z,0,-Ji.x,$i.z,0,-$i.x,ds.z,0,-ds.x,-Ji.y,Ji.x,0,-$i.y,$i.x,0,-ds.y,ds.x,0];return!Ec(t,Gs,Vs,Ws,ro)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Gs,Vs,Ws,ro))?!1:(ao.crossVectors(Ji,$i),t=[ao.x,ao.y,ao.z],Ec(t,Gs,Vs,Ws,ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new k,new k,new k,new k,new k,new k,new k,new k],ri=new k,so=new mi,Gs=new k,Vs=new k,Ws=new k,Ji=new k,$i=new k,ds=new k,Lr=new k,ro=new k,ao=new k,fs=new k;function Ec(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let l=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=e.dot(fs),o=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var cn=new k,oo=new fe,kf=0,pn=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?Ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ph(e,this.array)}};var Qr=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jr=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gf=new mi,Dr=new k,Tc=new k,Di=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Tc)),this.expandByPoint(Dr.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vf=0,$n=new Lt,wc=new en,Xs=new k,Wn=new mi,Nr=new mi,yn=new k,$t=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pf(e)?jr:Qr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Nr.setFromBufferAttribute(l),this.morphTargetsRelative?(yn.addVectors(Wn.min,Nr.min),Wn.expandByPoint(yn),yn.addVectors(Wn.max,Nr.max),Wn.expandByPoint(yn)):(Wn.expandByPoint(Nr.min),Wn.expandByPoint(Nr.max))}Wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)yn.fromBufferAttribute(l,o),c&&(Xs.fromBufferAttribute(e,o),yn.add(Xs)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let H=0;H<n.count;H++)l[H]=new k,c[H]=new k;let h=new k,m=new k,f=new k,u=new fe,g=new fe,T=new fe,x=new k,_=new k;function E(H,U,O){o[H]=o[U]=o[O]=1,h.fromBufferAttribute(n,H),m.fromBufferAttribute(n,U),f.fromBufferAttribute(n,O),u.fromBufferAttribute(r,H),g.fromBufferAttribute(r,U),T.fromBufferAttribute(r,O),m.sub(h),f.sub(h),g.sub(u),T.sub(u);let Z=1/(g.x*T.y-T.x*g.y);isFinite(Z)&&(x.copy(m).multiplyScalar(T.y).addScaledVector(f,-g.y).multiplyScalar(Z),_.copy(f).multiplyScalar(g.x).addScaledVector(m,-T.x).multiplyScalar(Z),l[H].add(x),l[U].add(x),l[O].add(x),c[H].add(_),c[U].add(_),c[O].add(_))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let H=0,U=I.length;H<U;++H){let O=I[H],Z=O.start,te=O.count;for(let z=Z,ee=Z+te;z<ee;z+=3)E(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let P=new k,N=new k,L=new k,M=new k;function A(H){L.fromBufferAttribute(s,H),M.copy(L);let U=l[H];P.copy(U),P.sub(L.multiplyScalar(L.dot(U))).normalize(),N.crossVectors(M,U);let Z=N.dot(c[H])<0?-1:1;a.setXYZW(H,P.x,P.y,P.z,Z)}for(let H=0,U=n.count;H<U;++H)o[H]&&A(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,l=new k,c=new k,o=new k,h=new k,m=new k;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),T=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,x),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,T),o.fromBufferAttribute(n,x),l.add(h),c.add(h),o.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(x,o.x,o.y,o.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(l,c){let o=l.array,h=l.itemSize,m=l.normalized,f=new o.constructor(c.length*h),u=0,g=0;for(let T=0,x=c.length;T<x;T++){l.isInterleavedBufferAttribute?u=c[T]*l.data.stride+l.offset:u=c[T]*h;for(let _=0;_<h;_++)f[g++]=o[u++]}return new pn(f,h,m)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=e(c,n);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,m=o.length;h<m;h++){let f=o[h],u=e(f,n);c.push(u)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let m=0,f=o.length;m<f;m++){let u=o[m];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(t))}let r=e.morphAttributes;for(let o in r){let h=[],m=r[o];for(let f=0,u=m.length;f<u;f++)h.push(m[f].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let m=a[o];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ou(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ou(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ou(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new k,or=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ql(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ph(e,this.data.array)}},Ac=new k,Wf=new k,Xf=new pt,ai=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ac.subVectors(n,t).cross(Wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xf.getNormalMatrix(e),s=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qf=0,oi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=as,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Qc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ms=class extends oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qs,Ur=new k,Ys=new k,Zs=new k,Js=new fe,Fr=new fe,gd=new Lt,lo=new k,Or=new k,co=new k,lu=new fe,Rc=new fe,cu=new fe,lr=class extends en{constructor(e=new Ms){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new $t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ea(t,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new or(n,3,0,!1)),qs.setAttribute("uv",new or(n,2,3,!1))}this.geometry=qs,this.material=e,this.center=new fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ho(lo.set(-.5,-.5,0),Zs,a,Ys,s,r),ho(Or.set(.5,-.5,0),Zs,a,Ys,s,r),ho(co.set(.5,.5,0),Zs,a,Ys,s,r),lu.set(0,0),Rc.set(1,0),cu.set(1,1);let l=e.ray.intersectTriangle(lo,Or,co,!1,Ur);if(l===null&&(ho(Or.set(-.5,.5,0),Zs,a,Ys,s,r),Rc.set(0,1),l=e.ray.intersectTriangle(lo,co,Or,!1,Ur),l===null))return;let c=e.ray.origin.distanceTo(Ur);c<e.near||c>e.far||t.push({distance:c,point:Ur.clone(),uv:Pi.getInterpolation(Ur,lo,Or,co,lu,Rc,cu,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ho(i,e,t,n,s,r){Js.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Fr.x=r*Js.x-s*Js.y,Fr.y=s*Js.x+r*Js.y):Fr.copy(Js),i.copy(e),i.x+=Fr.x,i.y+=Fr.y,i.applyMatrix4(gd)}var Ci=new k,Cc=new k,uo=new k,fo=new k,cr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cc.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),fo.copy(this.origin).sub(Cc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(uo),l=fo.dot(this.direction),c=-fo.dot(uo),o=fo.lengthSq(),h=Math.abs(1-a*a),m,f,u,g;if(h>0)if(m=a*c-l,f=a*l-c,g=r*h,m>=0)if(f>=-g)if(f<=g){let T=1/h;m*=T,f*=T,u=m*(m+a*f+2*l)+f*(a*m+f+2*c)+o}else f=r,m=Math.max(0,-(a*f+l)),u=-m*m+f*(f+2*c)+o;else f=-r,m=Math.max(0,-(a*f+l)),u=-m*m+f*(f+2*c)+o;else f<=-g?(m=Math.max(0,-(-a*r+l)),f=m>0?-r:Math.min(Math.max(-r,-c),r),u=-m*m+f*(f+2*c)+o):f<=g?(m=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+o):(m=Math.max(0,-(a*r+l)),f=m>0?r:Math.min(Math.max(-r,-c),r),u=-m*m+f*(f+2*c)+o);else f=a>0?-r:r,m=Math.max(0,-(a*f+l)),u=-m*m+f*(f+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Cc).addScaledVector(uo,f),u}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,f=this.origin;return o>=0?(n=(e.min.x-f.x)*o,s=(e.max.x-f.x)*o):(n=(e.max.x-f.x)*o,s=(e.min.x-f.x)*o),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(l=(e.min.z-f.z)*m,c=(e.max.z-f.z)*m):(l=(e.max.z-f.z)*m,c=(e.min.z-f.z)*m),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,m=e.x-a.x,f=e.y-a.y,u=e.z-a.z,g=t.x-a.x,T=t.y-a.y,x=t.z-a.z,_=n.x-a.x,E=n.y-a.y,I=n.z-a.z,P=Math.abs(c),N=Math.abs(o),L=Math.abs(h),M,A,H,U,O,Z,te,z,ee,ie,$,xe;if(P>=N&&P>=L?(H=c,Z=m,ee=g,xe=_,c>=0?(M=o,A=h,U=f,O=u,te=T,z=x,ie=E,$=I):(M=h,A=o,U=u,O=f,te=x,z=T,ie=I,$=E)):N>=L?(H=o,Z=f,ee=T,xe=E,o>=0?(M=h,A=c,U=u,O=m,te=x,z=g,ie=I,$=_):(M=c,A=h,U=m,O=u,te=g,z=x,ie=_,$=I)):(H=h,Z=u,ee=x,xe=I,h>=0?(M=c,A=o,U=m,O=f,te=g,z=T,ie=_,$=E):(M=o,A=c,U=f,O=m,te=T,z=g,ie=E,$=_)),H===0)return null;let J=M/H,W=A/H,me=1/H,ke=U-J*Z,et=O-W*Z,re=te-J*ee,Ne=z-W*ee,Xe=ie-J*xe,st=$-W*xe,Oe=Xe*Ne-st*re,at=ke*st-et*Xe,Tt=re*et-Ne*ke;if(s){if(Oe<0||at<0||Tt<0)return null}else if((Oe<0||at<0||Tt<0)&&(Oe>0||at>0||Tt>0))return null;let tt=Oe+at+Tt;if(tt===0)return null;let ut=me*(Oe*Z+at*ee+Tt*xe);return(tt>0?ut<0:ut>0)?null:this.at(ut/tt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hu=new Lt,ps=new cr,po=new Di,uu=new k,mo=new k,go=new k,_o=new k,Pc=new k,xo=new k,du=new k,vo=new k,ge=class extends en{constructor(e=new $t,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){xo.set(0,0,0);for(let c=0,o=r.length;c<o;c++){let h=l[c],m=r[c];h!==0&&(Pc.fromBufferAttribute(m,e),a?xo.addScaledVector(Pc,h):xo.addScaledVector(Pc.sub(t),h))}t.add(xo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(po.containsPoint(ps.origin)===!1&&(ps.intersectSphere(po,uu)===null||ps.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(hu.copy(r).invert(),ps.copy(e.ray).applyMatrix4(hu),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,f=r.groups,u=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,T=f.length;g<T;g++){let x=f[g],_=a[x.materialIndex],E=Math.max(x.start,u.start),I=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let P=E,N=I;P<N;P+=3){let L=l.getX(P),M=l.getX(P+1),A=l.getX(P+2);s=yo(this,_,e,n,o,h,m,L,M,A),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),T=Math.min(l.count,u.start+u.count);for(let x=g,_=T;x<_;x+=3){let E=l.getX(x),I=l.getX(x+1),P=l.getX(x+2);s=yo(this,a,e,n,o,h,m,E,I,P),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,T=f.length;g<T;g++){let x=f[g],_=a[x.materialIndex],E=Math.max(x.start,u.start),I=Math.min(c.count,Math.min(x.start+x.count,u.start+u.count));for(let P=E,N=I;P<N;P+=3){let L=P,M=P+1,A=P+2;s=yo(this,_,e,n,o,h,m,L,M,A),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),T=Math.min(c.count,u.start+u.count);for(let x=g,_=T;x<_;x+=3){let E=x,I=x+1,P=x+2;s=yo(this,a,e,n,o,h,m,E,I,P),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Yf(i,e,t,n,s,r,a,l){let c;if(e.side===dn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===rs,l),c===null)return null;vo.copy(l),vo.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(vo);return o<t.near||o>t.far?null:{distance:o,point:vo.clone(),object:i}}function yo(i,e,t,n,s,r,a,l,c,o){i.getVertexPosition(l,mo),i.getVertexPosition(c,go),i.getVertexPosition(o,_o);let h=Yf(i,e,t,n,mo,go,_o,du);if(h){let m=new k;Pi.getBarycoord(du,mo,go,_o,m),s&&(h.uv=Pi.getInterpolatedAttribute(s,l,c,o,m,new fe)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,l,c,o,m,new fe)),a&&(h.normal=Pi.getInterpolatedAttribute(a,l,c,o,m,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:c,c:o,normal:new k,materialIndex:0};Pi.getNormal(mo,go,_o,f.normal),h.face=f,h.barycoord=m}return h}var Ss=class extends Fn{constructor(e=null,t=1,n=1,s,r,a,l,c,o=Mn,h=Mn,m,f){super(null,a,l,c,o,h,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new Lt,fu=new Lt,Mo=[],pu=new mi,Zf=new Lt,Br=new ge,zr=new Di,Ni=class extends ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),pu.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(pu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),zr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),fu.multiplyMatrices(n,$s),Br.matrixWorld=fu,Br.raycast(e,Mo);for(let a=0,l=Mo.length;a<l;a++){let c=Mo[a];c.instanceId=r,c.object=this,t.push(c)}Mo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(s*this.count),s,this.count,xl,ei));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ms=new Di,Jf=new fe(.5,.5),So=new k,Qi=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],m=r[5],f=r[6],u=r[7],g=r[8],T=r[9],x=r[10],_=r[11],E=r[12],I=r[13],P=r[14],N=r[15];if(s[0].setComponents(o-a,u-h,_-g,N-E).normalize(),s[1].setComponents(o+a,u+h,_+g,N+E).normalize(),s[2].setComponents(o+l,u+m,_+T,N+I).normalize(),s[3].setComponents(o-l,u-m,_-T,N-I).normalize(),n)s[4].setComponents(c,f,x,P).normalize(),s[5].setComponents(o-c,u-f,_-x,N-P).normalize();else if(s[4].setComponents(o-c,u-f,_-x,N-P).normalize(),t===Kn)s[5].setComponents(o+c,u+f,_+x,N+P).normalize();else if(t===nr)s[5].setComponents(c,f,x,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=Jf.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(So.x=s.normal.x>0?e.max.x:e.min.x,So.y=s.normal.y>0?e.max.y:e.min.y,So.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mu=new Lt,Wo=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(mu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Xo=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gu=new Lt,zc=new cr,bo=new Di,Eo=new k,ta=class extends en{constructor(e=new $t,t=new Xo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;gu.copy(s).invert(),zc.copy(e.ray).applyMatrix4(gu);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=n.index,m=n.attributes.position;if(o!==null){let f=Math.max(0,a.start),u=Math.min(o.count,a.start+a.count);for(let g=f,T=u;g<T;g++){let x=o.getX(g);Eo.fromBufferAttribute(m,x),_u(Eo,x,c,s,e,t,this)}}else{let f=Math.max(0,a.start),u=Math.min(m.count,a.start+a.count);for(let g=f,T=u;g<T;g++)Eo.fromBufferAttribute(m,g),_u(Eo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function _u(i,e,t,n,s,r,a){let l=zc.distanceSqToPoint(i);if(l<t){let c=new k;zc.closestPointToPoint(i,c),c.applyMatrix4(n);let o=s.ray.origin.distanceTo(c);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var na=class extends Fn{constructor(e=[],t=Is,n,s,r,a,l,c,o,h){super(e,t,n,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gi=class extends Fn{constructor(e,t,n,s,r,a,l,c,o){super(e,t,n,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends Fn{constructor(e,t,n=li,s,r,a,l=Mn,c=Mn,o,h=Li,m=1){if(h!==Li&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,s,r,a,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ia=class extends Ui{constructor(e,t=li,n=Is,s,r,a=Mn,l=Mn,c,o=Li){let h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,c,o),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sa=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],m=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(m,2));function g(T,x,_,E,I,P,N,L,M,A,H){let U=P/M,O=N/A,Z=P/2,te=N/2,z=L/2,ee=M+1,ie=A+1,$=0,xe=0,J=new k;for(let W=0;W<ie;W++){let me=W*O-te;for(let ke=0;ke<ee;ke++){let et=ke*U-Z;J[T]=et*E,J[x]=me*I,J[_]=z,o.push(J.x,J.y,J.z),J[T]=0,J[x]=0,J[_]=L>0?1:-1,h.push(J.x,J.y,J.z),m.push(ke/M),m.push(1-W/A),$+=1}}for(let W=0;W<A;W++)for(let me=0;me<M;me++){let ke=f+me+ee*W,et=f+me+ee*(W+1),re=f+(me+1)+ee*(W+1),Ne=f+(me+1)+ee*W;c.push(ke,et,Ne),c.push(et,re,Ne),xe+=6}l.addGroup(u,xe,H),u+=xe,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ji=class i extends $t{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],c=[],o=[],h=t/2,m=Math.PI/2*e,f=t,u=2*m+f,g=n*2+r,T=s+1,x=new k,_=new k;for(let E=0;E<=g;E++){let I=0,P=0,N=0,L=0;if(E<=n){let H=E/n,U=H*Math.PI/2;P=-h-e*Math.cos(U),N=e*Math.sin(U),L=-e*Math.cos(U),I=H*m}else if(E<=n+r){let H=(E-n)/r;P=-h+H*t,N=e,L=0,I=m+H*f}else{let H=(E-n-r)/n,U=H*Math.PI/2;P=h+e*Math.sin(U),N=e*Math.cos(U),L=e*Math.sin(U),I=m+f+H*m}let M=Math.max(0,Math.min(1,I/u)),A=0;E===0?A=.5/s:E===g&&(A=-.5/s);for(let H=0;H<=s;H++){let U=H/s,O=U*Math.PI*2,Z=Math.sin(O),te=Math.cos(O);_.x=-N*te,_.y=P,_.z=N*Z,l.push(_.x,_.y,_.z),x.set(-N*te,L,N*Z),x.normalize(),c.push(x.x,x.y,x.z),o.push(U+A,M)}if(E>0){let H=(E-1)*T;for(let U=0;U<s;U++){let O=H+U,Z=H+U+1,te=E*T+U,z=E*T+U+1;a.push(O,Z,te),a.push(Z,z,te)}}}this.setIndex(a),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Xn=class i extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],o=new k,h=new fe;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){let u=n+m/t*s;o.x=e*Math.cos(u),o.y=e*Math.sin(u),a.push(o.x,o.y,o.z),l.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nt=class i extends $t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],f=[],u=[],g=0,T=[],x=n/2,_=0;E(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(u,2));function E(){let P=new k,N=new k,L=0,M=(t-e)/n;for(let A=0;A<=r;A++){let H=[],U=A/r,O=U*(t-e)+e;for(let Z=0;Z<=s;Z++){let te=Z/s,z=te*c+l,ee=Math.sin(z),ie=Math.cos(z);N.x=O*ee,N.y=-U*n+x,N.z=O*ie,m.push(N.x,N.y,N.z),P.set(ee,M,ie).normalize(),f.push(P.x,P.y,P.z),u.push(te,1-U),H.push(g++)}T.push(H)}for(let A=0;A<s;A++)for(let H=0;H<r;H++){let U=T[H][A],O=T[H+1][A],Z=T[H+1][A+1],te=T[H][A+1];(e>0||H!==0)&&(h.push(U,O,te),L+=3),(t>0||H!==r-1)&&(h.push(O,Z,te),L+=3)}o.addGroup(_,L,0),_+=L}function I(P){let N=g,L=new fe,M=new k,A=0,H=P===!0?e:t,U=P===!0?1:-1;for(let Z=1;Z<=s;Z++)m.push(0,x*U,0),f.push(0,U,0),u.push(.5,.5),g++;let O=g;for(let Z=0;Z<=s;Z++){let z=Z/s*c+l,ee=Math.cos(z),ie=Math.sin(z);M.x=H*ie,M.y=x*U,M.z=H*ee,m.push(M.x,M.y,M.z),f.push(0,U,0),L.x=ee*.5+.5,L.y=ie*.5*U+.5,u.push(L.x,L.y),g++}for(let Z=0;Z<s;Z++){let te=N+Z,z=O+Z;P===!0?h.push(z,z+1,te):h.push(z+1,z,te),A+=3}o.addGroup(_,A,P===!0?1:2),_+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bs=class i extends Nt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new fe:new k);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],l=new k,c=new Lt;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),m<=o&&(o=m,n.set(0,1,0)),f<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),l.crossVectors(s[u-1],s[u]),l.length()>Number.EPSILON){l.normalize();let g=Math.acos(bt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(l,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(bt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=c-this.aX,u=o-this.aY;c=f*h-u*m+this.aX,o=f*m+u*h+this.aY}return n.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qo=class extends ur{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,e=0,t=0,n=0;function s(r,a,l,c){i=r,e=l,t=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,h,m){let f=(a-r)/o-(l-r)/(o+h)+(l-a)/h,u=(l-a)/h-(c-a)/(h+m)+(c-l)/m;f*=h,u*=h,s(a,l,f,u)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var xu=new k,vu=new k,Ic=new mh,Lc=new mh,Dc=new mh,es=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,h;this.closed||l>0?o=s[(l-1)%r]:(vu.subVectors(s[0],s[1]).add(s[0]),o=vu);let m=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(xu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(m),u),T=Math.pow(m.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(h),u);T<1e-4&&(T=1),g<1e-4&&(g=T),x<1e-4&&(x=T),Ic.initNonuniformCatmullRom(o.x,m.x,f.x,h.x,g,T,x),Lc.initNonuniformCatmullRom(o.y,m.y,f.y,h.y,g,T,x),Dc.initNonuniformCatmullRom(o.z,m.z,f.z,h.z,g,T,x)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(o.x,m.x,f.x,h.x,this.tension),Lc.initCatmullRom(o.y,m.y,f.y,h.y,this.tension),Dc.initCatmullRom(o.z,m.z,f.z,h.z,this.tension));return n.set(Ic.calc(c),Lc.calc(c),Dc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,c=i*l;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*l+r*i+t}function $f(i,e){let t=1-i;return t*t*e}function Kf(i,e){return 2*(1-i)*i*e}function Qf(i,e){return i*i*e}function Vr(i,e,t,n){return $f(i,e)+Kf(i,t)+Qf(i,n)}function jf(i,e){let t=1-i;return t*t*t*e}function ep(i,e){let t=1-i;return 3*t*t*i*e}function tp(i,e){return 3*(1-i)*i*i*e}function np(i,e){return i*i*i*e}function Wr(i,e,t,n,s){return jf(i,e)+ep(i,t)+tp(i,n)+np(i,s)}var ra=class extends qn{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Wr(e,s.x,r.x,a.x,l.x),Wr(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yo=class extends qn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Wr(e,s.x,r.x,a.x,l.x),Wr(e,s.y,r.y,a.y,l.y),Wr(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},aa=class extends qn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends qn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends qn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends qn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y),Vr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(yu(l,c.x,o.x,h.x,m.x),yu(l,c.y,o.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},Jo=Object.freeze({__proto__:null,ArcCurve:qo,CatmullRomCurve3:es,CubicBezierCurve:ra,CubicBezierCurve3:Yo,EllipseCurve:ur,LineCurve:aa,LineCurve3:Zo,QuadraticBezierCurve:oa,QuadraticBezierCurve3:la,SplineCurve:ca}),$o=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ha=class extends $o{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new aa(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new oa(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new ra(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,s,r,a,l,c),this}absellipse(e,t,n,s,r,a,l,c){let o=new ur(e,t,n,s,r,a,l,c);if(this.curves.length>0){let m=o.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Es=class extends ha{constructor(e){super(e),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ha().fromJSON(s))}return this}};function ip(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_d(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,o;if(n&&(r=lp(i,e,r,t)),i.length>80*t){l=i[0],c=i[1];let h=l,m=c;for(let f=t;f<s;f+=t){let u=i[f],g=i[f+1];u<l&&(l=u),g<c&&(c=g),u>h&&(h=u),g>m&&(m=g)}o=Math.max(h-l,m-c),o=o!==0?32767/o:0}return ua(r,a,t,l,c,o,0),a}function _d(i,e,t,n,s){let r;if(s===vp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Mu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Mu(a/n|0,i[a],i[a+1],r);return r&&dr(r,r.next)&&(fa(r),r=r.next),r}function Ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(dr(t,t.next)||tn(t.prev,t,t.next)===0)){if(fa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ua(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,o=i.next;if(r?rp(i,n,s,r):sp(i)){e.push(c.i,i.i,o.i),fa(i),i=o.next,l=o.next;continue}if(i=o,i===l){a?a===1?(i=ap(Ts(i),e),ua(i,e,t,n,s,r,2)):a===2&&op(i,e,t,n,s,r):ua(Ts(i),e,t,n,s,r,1);break}}}function sp(i){let e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,c=t.y,o=n.y,h=Math.min(s,r,a),m=Math.min(l,c,o),f=Math.max(s,r,a),u=Math.max(l,c,o),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=m&&g.y<=u&&Hr(s,l,r,c,a,o,g.x,g.y)&&tn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;let l=s.x,c=r.x,o=a.x,h=s.y,m=r.y,f=a.y,u=Math.min(l,c,o),g=Math.min(h,m,f),T=Math.max(l,c,o),x=Math.max(h,m,f),_=Hc(u,g,e,t,n),E=Hc(T,x,e,t,n),I=i.prevZ,P=i.nextZ;for(;I&&I.z>=_&&P&&P.z<=E;){if(I.x>=u&&I.x<=T&&I.y>=g&&I.y<=x&&I!==s&&I!==a&&Hr(l,h,c,m,o,f,I.x,I.y)&&tn(I.prev,I,I.next)>=0||(I=I.prevZ,P.x>=u&&P.x<=T&&P.y>=g&&P.y<=x&&P!==s&&P!==a&&Hr(l,h,c,m,o,f,P.x,P.y)&&tn(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;I&&I.z>=_;){if(I.x>=u&&I.x<=T&&I.y>=g&&I.y<=x&&I!==s&&I!==a&&Hr(l,h,c,m,o,f,I.x,I.y)&&tn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;P&&P.z<=E;){if(P.x>=u&&P.x<=T&&P.y>=g&&P.y<=x&&P!==s&&P!==a&&Hr(l,h,c,m,o,f,P.x,P.y)&&tn(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function ap(i,e){let t=i;do{let n=t.prev,s=t.next.next;!dr(n,s)&&vd(n,t,t.next,s)&&da(n,s)&&da(s,n)&&(e.push(n.i,t.i,s.i),fa(t),fa(t.next),t=i=s),t=t.next}while(t!==i);return Ts(t)}function op(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&gp(a,l)){let c=yd(a,l);a=Ts(a,a.next),c=Ts(c,c.next),ua(a,e,t,n,s,r,0),ua(c,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function lp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,c=r<a-1?e[r+1]*n:i.length,o=_d(i,l,c,n,!1);o===o.next&&(o.steiner=!0),s.push(mp(o))}s.sort(cp);for(let r=0;r<s.length;r++)t=hp(s[r],t);return t}function cp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function hp(i,e){let t=up(i,e);if(!t)return e;let n=yd(t,i);return Ts(n,n.next),Ts(t,t.next)}function up(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(dr(i,t))return t;do{if(dr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>r&&(r=m,a=t.x<t.next.x?t:t.next,m===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,c=a.x,o=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&xd(s<o?n:r,s,c,o,s<o?r:n,s,t.x,t.y)){let m=Math.abs(s-t.y)/(n-t.x);da(t,i)&&(m<h||m===h&&(t.x>a.x||t.x===a.x&&dp(a,t)))&&(a=t,h=m)}t=t.next}while(t!==l);return a}function dp(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function fp(i,e,t,n){let s=i;do s.z===0&&(s.z=Hc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pp(s)}function pp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let o=0;o<t&&(l++,a=a.nextZ,!!a);o++);let c=t;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Hc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function mp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xd(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function Hr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&xd(i,e,t,n,s,r,a,l)}function gp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_p(i,e)&&(da(i,e)&&da(e,i)&&xp(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||dr(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function dr(i,e){return i.x===e.x&&i.y===e.y}function vd(i,e,t,n){let s=wo(tn(i,e,t)),r=wo(tn(i,e,n)),a=wo(tn(t,n,i)),l=wo(tn(t,n,e));return!!(s!==r&&a!==l||s===0&&To(i,t,e)||r===0&&To(i,n,e)||a===0&&To(t,i,n)||l===0&&To(t,e,n))}function To(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wo(i){return i>0?1:i<0?-1:0}function _p(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function da(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function xp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yd(i,e){let t=kc(i.i,i.x,i.y),n=kc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Mu(i,e,t,n){let s=kc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Gc=class{static triangulate(e,t,n=2){return ip(e,t,n)}},gs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Su(e),bu(n,e);let a=e.length;t.forEach(Su);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,bu(n,t[c]);let l=Gc.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function Su(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pa=class i extends $t{constructor(e=new Es([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,c=e.length;l<c;l++){let o=e[l];a(o)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function a(l){let c=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:yp,I,P=!1,N,L,M,A;if(_){I=_.getSpacedPoints(h),P=!0,f=!1;let ue=_.isCatmullRomCurve3?_.closed:!1;N=_.computeFrenetFrames(h,ue),L=new k,M=new k,A=new k}f||(x=0,u=0,g=0,T=0);let H=l.extractPoints(o),U=H.shape,O=H.holes;if(!gs.isClockWise(U)){U=U.reverse();for(let ue=0,ye=O.length;ue<ye;ue++){let Me=O[ue];gs.isClockWise(Me)&&(O[ue]=Me.reverse())}}function te(ue){let Me=10000000000000001e-36,We=ue[0];for(let Pe=1;Pe<=ue.length;Pe++){let ft=Pe%ue.length,nt=ue[ft],wt=nt.x-We.x,At=nt.y-We.y,Dt=wt*wt+At*At,V=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(We.x),Math.abs(We.y)),nn=Me*V*V;if(Dt<=nn){ue.splice(ft,1),Pe--;continue}We=nt}}te(U),O.forEach(te);let z=O.length,ee=U;for(let ue=0;ue<z;ue++){let ye=O[ue];U=U.concat(ye)}function ie(ue,ye,Me){return ye||ht("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(ye,Me)}let $=U.length;function xe(ue,ye,Me){let We,Pe,ft,nt=ue.x-ye.x,wt=ue.y-ye.y,At=Me.x-ue.x,Dt=Me.y-ue.y,V=nt*nt+wt*wt,nn=nt*Dt-wt*At;if(Math.abs(nn)>Number.EPSILON){let gt=Math.sqrt(V),Ht=Math.sqrt(At*At+Dt*Dt),Ue=ye.x-wt/gt,Kt=ye.y+nt/gt,ot=Me.x-Dt/Ht,lt=Me.y+At/Ht,D=((ot-Ue)*Dt-(lt-Kt)*At)/(nt*Dt-wt*At);We=Ue+nt*D-ue.x,Pe=Kt+wt*D-ue.y;let b=We*We+Pe*Pe;if(b<=2)return new fe(We,Pe);ft=Math.sqrt(b/2)}else{let gt=!1;nt>Number.EPSILON?At>Number.EPSILON&&(gt=!0):nt<-Number.EPSILON?At<-Number.EPSILON&&(gt=!0):Math.sign(wt)===Math.sign(Dt)&&(gt=!0),gt?(We=-wt,Pe=nt,ft=Math.sqrt(V)):(We=nt,Pe=wt,ft=Math.sqrt(V/2))}return new fe(We/ft,Pe/ft)}let J=[];for(let ue=0,ye=ee.length,Me=ye-1,We=ue+1;ue<ye;ue++,Me++,We++)Me===ye&&(Me=0),We===ye&&(We=0),J[ue]=xe(ee[ue],ee[Me],ee[We]);let W=[],me,ke=J.concat();for(let ue=0,ye=z;ue<ye;ue++){let Me=O[ue];me=[];for(let We=0,Pe=Me.length,ft=Pe-1,nt=We+1;We<Pe;We++,ft++,nt++)ft===Pe&&(ft=0),nt===Pe&&(nt=0),me[We]=xe(Me[We],Me[ft],Me[nt]);W.push(me),ke=ke.concat(me)}let et;if(x===0)et=gs.triangulateShape(ee,O);else{let ue=[],ye=[];for(let Me=0;Me<x;Me++){let We=Me/x,Pe=u*Math.cos(We*Math.PI/2),ft=g*Math.sin(We*Math.PI/2)+T;for(let nt=0,wt=ee.length;nt<wt;nt++){let At=ie(ee[nt],J[nt],ft);at(At.x,At.y,-Pe),We===0&&ue.push(At)}for(let nt=0,wt=z;nt<wt;nt++){let At=O[nt];me=W[nt];let Dt=[];for(let V=0,nn=At.length;V<nn;V++){let gt=ie(At[V],me[V],ft);at(gt.x,gt.y,-Pe),We===0&&Dt.push(gt)}We===0&&ye.push(Dt)}}et=gs.triangulateShape(ue,ye)}let re=et.length,Ne=g+T;for(let ue=0;ue<$;ue++){let ye=f?ie(U[ue],ke[ue],Ne):U[ue];P?(M.copy(N.normals[0]).multiplyScalar(ye.x),L.copy(N.binormals[0]).multiplyScalar(ye.y),A.copy(I[0]).add(M).add(L),at(A.x,A.y,A.z)):at(ye.x,ye.y,0)}for(let ue=1;ue<=h;ue++)for(let ye=0;ye<$;ye++){let Me=f?ie(U[ye],ke[ye],Ne):U[ye];P?(M.copy(N.normals[ue]).multiplyScalar(Me.x),L.copy(N.binormals[ue]).multiplyScalar(Me.y),A.copy(I[ue]).add(M).add(L),at(A.x,A.y,A.z)):at(Me.x,Me.y,m/h*ue)}for(let ue=x-1;ue>=0;ue--){let ye=ue/x,Me=u*Math.cos(ye*Math.PI/2),We=g*Math.sin(ye*Math.PI/2)+T;for(let Pe=0,ft=ee.length;Pe<ft;Pe++){let nt=ie(ee[Pe],J[Pe],We);at(nt.x,nt.y,m+Me)}for(let Pe=0,ft=O.length;Pe<ft;Pe++){let nt=O[Pe];me=W[Pe];for(let wt=0,At=nt.length;wt<At;wt++){let Dt=ie(nt[wt],me[wt],We);P?at(Dt.x,Dt.y+I[h-1].y,I[h-1].x+Me):at(Dt.x,Dt.y,m+Me)}}}Xe(),st();function Xe(){let ue=s.length/3;if(f){let ye=0,Me=$*ye;for(let We=0;We<re;We++){let Pe=et[We];Tt(Pe[2]+Me,Pe[1]+Me,Pe[0]+Me)}ye=h+x*2,Me=$*ye;for(let We=0;We<re;We++){let Pe=et[We];Tt(Pe[0]+Me,Pe[1]+Me,Pe[2]+Me)}}else{for(let ye=0;ye<re;ye++){let Me=et[ye];Tt(Me[2],Me[1],Me[0])}for(let ye=0;ye<re;ye++){let Me=et[ye];Tt(Me[0]+$*h,Me[1]+$*h,Me[2]+$*h)}}n.addGroup(ue,s.length/3-ue,0)}function st(){let ue=s.length/3,ye=0;Oe(ee,ye),ye+=ee.length;for(let Me=0,We=O.length;Me<We;Me++){let Pe=O[Me];Oe(Pe,ye),ye+=Pe.length}n.addGroup(ue,s.length/3-ue,1)}function Oe(ue,ye){let Me=ue.length;for(;--Me>=0;){let We=Me,Pe=Me-1;Pe<0&&(Pe=ue.length-1);for(let ft=0,nt=h+x*2;ft<nt;ft++){let wt=$*ft,At=$*(ft+1),Dt=ye+We+wt,V=ye+Pe+wt,nn=ye+Pe+At,gt=ye+We+At;tt(Dt,V,nn,gt)}}}function at(ue,ye,Me){c.push(ue),c.push(ye),c.push(Me)}function Tt(ue,ye,Me){ut(ue),ut(ye),ut(Me);let We=s.length/3,Pe=E.generateTopUV(n,s,We-3,We-2,We-1);mt(Pe[0]),mt(Pe[1]),mt(Pe[2])}function tt(ue,ye,Me,We){ut(ue),ut(ye),ut(We),ut(ye),ut(Me),ut(We);let Pe=s.length/3,ft=E.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);mt(ft[0]),mt(ft[1]),mt(ft[3]),mt(ft[1]),mt(ft[2]),mt(ft[3])}function ut(ue){s.push(c[ue*3+0]),s.push(c[ue*3+1]),s.push(c[ue*3+2])}function mt(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Mp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jo[s.type]().fromJSON(s)),new i(n,e.options)}},yp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],c=e[n*3+1],o=e[s*3],h=e[s*3+1];return[new fe(r,a),new fe(l,c),new fe(o,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],c=e[t*3+2],o=e[n*3],h=e[n*3+1],m=e[n*3+2],f=e[s*3],u=e[s*3+1],g=e[s*3+2],T=e[r*3],x=e[r*3+1],_=e[r*3+2];return Math.abs(l-h)<Math.abs(a-o)?[new fe(a,1-c),new fe(o,1-m),new fe(f,1-g),new fe(T,1-_)]:[new fe(l,1-c),new fe(h,1-m),new fe(u,1-g),new fe(x,1-_)]}};function Mp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ws=class i extends $t{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=bt(s,0,Math.PI*2);let r=[],a=[],l=[],c=[],o=[],h=1/t,m=new k,f=new fe,u=new k,g=new k,T=new k,x=0,_=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:x=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,u.x=_*1,u.y=-x,u.z=_*0,T.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:T.normalize(),c.push(T.x,T.y,T.z);break;default:x=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,u.x=_*1,u.y=-x,u.z=_*0,g.copy(u),u.x+=T.x,u.y+=T.y,u.z+=T.z,u.normalize(),c.push(u.x,u.y,u.z),T.copy(g)}for(let E=0;E<=t;E++){let I=n+E*h*s,P=Math.sin(I),N=Math.cos(I);for(let L=0;L<=e.length-1;L++){m.x=e[L].x*P,m.y=e[L].y,m.z=e[L].x*N,a.push(m.x,m.y,m.z),f.x=E/t,f.y=L/(e.length-1),l.push(f.x,f.y);let M=c[3*L+0]*P,A=c[3*L+1],H=c[3*L+0]*N;o.push(M,A,H)}}for(let E=0;E<t;E++)for(let I=0;I<e.length-1;I++){let P=I+E*e.length,N=P,L=P+e.length,M=P+e.length+1,A=P+1;r.push(N,L,A),r.push(M,A,L)}this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("uv",new yt(l,2)),this.setAttribute("normal",new yt(o,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var _i=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,m=e/l,f=t/c,u=[],g=[],T=[],x=[];for(let _=0;_<h;_++){let E=_*f-a;for(let I=0;I<o;I++){let P=I*m-r;g.push(P,-E,0),T.push(0,0,1),x.push(I/l),x.push(1-_/c)}}for(let _=0;_<c;_++)for(let E=0;E<l;E++){let I=E+o*_,P=E+o*(_+1),N=E+1+o*(_+1),L=E+1+o*_;u.push(I,P,L),u.push(P,N,L)}this.setIndex(u),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(T,3)),this.setAttribute("uv",new yt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var un=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,h=[],m=new k,f=new k,u=[],g=[],T=[],x=[];for(let _=0;_<=n;_++){let E=[],I=_/n,P=a+I*l,N=e*Math.cos(P),L=Math.sqrt(e*e-N*N),M=0;_===0&&a===0?M=.5/t:_===n&&c===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let H=A/t,U=s+H*r;m.x=-L*Math.cos(U),m.y=N,m.z=L*Math.sin(U),g.push(m.x,m.y,m.z),f.copy(m).normalize(),T.push(f.x,f.y,f.z),x.push(H+M,1-I),E.push(o++)}h.push(E)}for(let _=0;_<n;_++)for(let E=0;E<t;E++){let I=h[_][E+1],P=h[_][E],N=h[_+1][E],L=h[_+1][E+1];(_!==0||a>0)&&u.push(I,P,L),(_!==n-1||c<Math.PI)&&u.push(P,N,L)}this.setIndex(u),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(T,3)),this.setAttribute("uv",new yt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qn=class i extends $t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],h=[],m=[],f=new k,u=new k,g=new k;for(let T=0;T<=n;T++){let x=a+T/n*l;for(let _=0;_<=s;_++){let E=_/s*r;u.x=(e+t*Math.cos(x))*Math.cos(E),u.y=(e+t*Math.cos(x))*Math.sin(E),u.z=t*Math.sin(x),o.push(u.x,u.y,u.z),f.x=e*Math.cos(E),f.y=e*Math.sin(E),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),m.push(_/s),m.push(T/n)}}for(let T=1;T<=n;T++)for(let x=1;x<=s;x++){let _=(s+1)*T+x-1,E=(s+1)*(T-1)+x-1,I=(s+1)*(T-1)+x,P=(s+1)*T+x;c.push(_,E,P),c.push(E,I,P)}this.setIndex(c),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var As=class i extends $t{constructor(e=new la(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new k,c=new k,o=new fe,h=new k,m=[],f=[],u=[],g=[];T(),this.setIndex(g),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(u,2));function T(){for(let I=0;I<t;I++)x(I);x(r===!1?t:0),E(),_()}function x(I){h=e.getPointAt(I/t,h);let P=a.normals[I],N=a.binormals[I];for(let L=0;L<=s;L++){let M=L/s*Math.PI*2,A=Math.sin(M),H=-Math.cos(M);c.x=H*P.x+A*N.x,c.y=H*P.y+A*N.y,c.z=H*P.z+A*N.z,c.normalize(),f.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,m.push(l.x,l.y,l.z)}}function _(){for(let I=1;I<=t;I++)for(let P=1;P<=s;P++){let N=(s+1)*(I-1)+(P-1),L=(s+1)*I+(P-1),M=(s+1)*I+P,A=(s+1)*(I-1)+P;g.push(N,L,A),g.push(L,M,A)}}function E(){for(let I=0;I<=t;I++)for(let P=0;P<=s;P++)o.x=I/t,o.y=P/s,u.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Jo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Eu(s))s.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var ki={clone:Ds,merge:In},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fr=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ke=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ma=class extends Ke{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ga=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ko=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Oc:r=e,l=2*t-n;break;case Bc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oc:a=e,c=2*n-t;break;case Bc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),T=g*g,x=T*g,_=-f*x+2*f*T-f*g,E=(1+f)*x+(-1.5-2*f)*T+(-.5+f)*g+1,I=(-1-u)*x+(1.5+u)*T+.5*g,P=u*x-u*T;for(let N=0;N!==l;++N)r[N]=_*a[h+N]+E*a[o+N]+I*a[c+N]+P*a[m+N];return r}},el=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=(n-t)/(s-t),m=1-h;for(let f=0;f!==l;++f)r[f]=a[o+f]*m+a[c+f]*h;return r}},tl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nl=class extends ts{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this.inTangents,m=this.outTangents;if(!h||!m){let g=(n-t)/(s-t),T=1-g;for(let x=0;x!==l;++x)r[x]=a[o+x]*T+a[c+x]*g;return r}let f=l*2,u=e-1;for(let g=0;g!==l;++g){let T=a[o+g],x=a[c+g],_=u*f+g*2,E=m[_],I=m[_+1],P=e*f+g*2,N=h[P],L=h[P+1],M=wp(n,t,E,N,s);r[g]=Md(M,T,I,L,x)}return r}};function Md(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Tp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Md(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=Tp(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ao(e.settings)&&(n.settings={inTangents:Ks(e.settings.inTangents,Array),outTangents:Ks(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case Uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ao(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ao(this.settings)&&(wu(this.settings.inTangents,e),wu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ht("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){ht("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&mf(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){ht("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=e[l],h=e[l+1];if(o!==h&&(l!==1||o!==e[0]))if(s)c=!0;else{let m=l*n,f=m-n,u=m+n;for(let g=0;g!==n;++g){let T=t[m+g];if(T!==t[f+g]||T!==t[u+g]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let m=l*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[m+u]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Ho;var ns=class extends Yn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Xr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),o=e*l;for(let h=o+l;o!==h;o+=4)hn.slerpFlat(r,0,a,o-l,a,o,c);return r}},_a=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Yn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Xr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="vector";var ol=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,m){return o.push(h,m),this},this.removeHandler=function(h){let m=o.indexOf(h);return m!==-1&&o.splice(m,2),this},this.getHandler=function(h){for(let m=0,f=o.length;m<f;m+=2){let u=o[m],g=o[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sd=new ol,ll=class{constructor(e){this.manager=e!==void 0?e:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xa=class extends pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nc=new Lt,Au=new k,Ru=new k,va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Au.setFromMatrixPosition(e.matrixWorld),t.position.copy(Au),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(Nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ro=new k,Co=new hn,di=new k,ya=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ro,Co,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ro,Co,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new k,Cu=new fe,Pu=new fe,Tn=class extends ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,Cu,Pu),t.subVectors(Pu,Cu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vc=class extends va{constructor(){super(new Tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mr=class extends pr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wc=class extends va{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},ss=class extends pr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gr=class extends ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qs=-90,js=1,_r=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Qs,js,e,t);s.layers=this.layers,this.add(s);let r=new Tn(Qs,js,e,t);r.layers=this.layers,this.add(r);let a=new Tn(Qs,js,e,t);a.layers=this.layers,this.add(a);let l=new Tn(Qs,js,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Qs,js,e,t);c.layers=this.layers,this.add(c);let o=new Tn(Qs,js,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let o of t)this.remove(o);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cl=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ma=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ap.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ap(){this._document.hidden===!1&&this.reset()}var _h="\\[\\]\\.:\\/",Rp=new RegExp("["+_h+"]","g"),xh="[^"+_h+"]",Cp="[^"+_h.replace("\\.","")+"]",Pp=/((?:WC+[\/:])*)/.source.replace("WC",xh),Ip=/(WCOD+)?/.source.replace("WCOD",Cp),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Np=new RegExp("^"+Pp+Ip+Lp+Dp+"$"),Up=["material","materials","bones","map"],Xc=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rp,"")}static parseTrackName(e){let t=Np.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Xc;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ix=new Float32Array(1);var Iu=new Lt,Sa=class{constructor(e,t,n=0,s=1/0){this.ray=new cr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Iu),this}intersectObject(e,t=!0,n=[]){return qc(e,this,n,t),n.sort(Lu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)qc(e[s],this,n,t);return n.sort(Lu),n}};function Lu(i,e){return i.distance-e.distance}function qc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)qc(r[a],e,t,!0)}}var Eh=class Eh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Eh.prototype.isMatrix2=!0;var Yc=Eh;function vh(i,e,t,n){let s=Fp(n);switch(t){case sh:return i*e;case xl:return i*e/s.components*s.byteLength;case vl:return i*e/s.components*s.byteLength;case os:return i*e*2/s.components*s.byteLength;case yl:return i*e*2/s.components*s.byteLength;case rh:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case Ml:return i*e*4/s.components*s.byteLength;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:case Tl:return Math.max(i,16)*Math.max(e,8)/4;case Sl:case El:return Math.max(i,8)*Math.max(e,8)/2;case wl:case Al:case Cl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Na:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ql:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ua:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fp(i){switch(i){case kn:case eh:return{byteLength:1,components:1};case yr:case th:case An:return{byteLength:2,components:1};case gl:case _l:return{byteLength:2,components:4};case li:case ml:case ei:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Wd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kp(i){let e=new WeakMap;function t(l,c){let o=l.array,h=l.usage,m=o.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,o,h),l.onUploadCallback();let u;if(o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:f,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:m}}function n(l,c,o){let h=c.array,m=c.updateRanges;if(i.bindBuffer(o,l),m.length===0)i.bufferSubData(o,0,h);else{m.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<m.length;u++){let g=m[f],T=m[u];T.start<=g.start+g.count+1?g.count=Math.max(g.count,T.start+T.count-g.start):(++f,m[f]=T)}m.length=f+1;for(let u=0,g=m.length;u<g;u++){let T=m[u];i.bufferSubData(o,T.start*h.BYTES_PER_ELEMENT,h,T.start,T.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let o=e.get(l);if(o===void 0)e.set(l,t(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,um=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Dm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,zm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hm=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,km=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,w0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rg=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,lg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cg=`#define PHONG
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
}`,hg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ug=`#define STANDARD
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
}`,dg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,fg=`#define TOON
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
}`,pg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,xg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,vg=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Gp,alphahash_pars_fragment:Vp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:Jp,batching_pars_vertex:$p,batching_vertex:Kp,begin_vertex:Qp,beginnormal_vertex:jp,bsdfs:em,iridescence_fragment:tm,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:am,color_fragment:om,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,defaultnormal_vertex:dm,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:_m,colorspace_pars_fragment:xm,envmap_fragment:vm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Mm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Dm,envmap_vertex:bm,fog_vertex:Em,fog_pars_vertex:Tm,fog_fragment:wm,fog_pars_fragment:Am,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Im,lights_pars_begin:Lm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Um,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:Hm,lights_fragment_maps:km,lights_fragment_end:Gm,lightprobes_pars_fragment:Vm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:$m,map_particle_pars_fragment:Km,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:jm,morphinstance_vertex:e0,morphcolor_vertex:t0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:a0,normal_pars_fragment:o0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:d0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:_0,project_vertex:x0,dithering_fragment:v0,dithering_pars_fragment:y0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:E0,shadowmap_vertex:T0,shadowmask_pars_fragment:w0,skinbase_vertex:A0,skinning_pars_vertex:R0,skinning_vertex:C0,skinnormal_vertex:P0,specularmap_fragment:I0,specularmap_pars_fragment:L0,tonemapping_fragment:D0,tonemapping_pars_fragment:N0,transmission_fragment:U0,transmission_pars_fragment:F0,uv_pars_fragment:O0,uv_pars_vertex:B0,uv_vertex:z0,worldpos_vertex:H0,background_vert:k0,background_frag:G0,backgroundCube_vert:V0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:Z0,distance_vert:J0,distance_frag:$0,equirect_vert:K0,equirect_frag:Q0,linedashed_vert:j0,linedashed_frag:eg,meshbasic_vert:tg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:ag,meshnormal_vert:og,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:dg,meshtoon_vert:fg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:_g,shadow_frag:xg,sprite_vert:vg,sprite_frag:yg},He={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},yi={basic:{uniforms:In([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:In([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:In([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:In([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:In([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new je(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:In([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:In([He.points,He.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:In([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:In([He.common,He.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:In([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:In([He.sprite,He.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:In([He.common,He.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:In([He.lights,He.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};yi.physical={uniforms:In([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var ec={r:0,b:0,g:0},Mg=new Lt,Xd=new pt;Xd.set(-1,0,0,0,1,0,0,0,1);function Sg(i,e,t,n,s,r){let a=new je(0),l=s===!0?0:1,c,o,h=null,m=0,f=null;function u(E){let I=E.isScene===!0?E.background:null;if(I&&I.isTexture){let P=E.backgroundBlurriness>0;I=e.get(I,P)}return I}function g(E){let I=!1,P=u(E);P===null?x(a,l):P&&P.isColor&&(x(P,1),I=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(E,I){let P=u(I);P&&P.isCubeTexture?(o===void 0&&(o=new ge(new Sn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ds(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(N,L,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=P,o.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(I.backgroundRotation)).transpose(),P.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Xd),o.material.toneMapped=Ct.getTransfer(P.colorSpace)!==Ot,(h!==P||m!==P.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=P,m=P.version,f=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new ge(new _i(2,2),new an({name:"BackgroundMaterial",uniforms:Ds(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(P.colorSpace)!==Ot,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||m!==P.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=P,m=P.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function x(E,I){E.getRGB(ec,gh(i)),t.buffers.color.setClear(ec.r,ec.g,ec.b,I,r)}function _(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,I=1){a.set(E),l=I,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,x(a,l)},render:g,addToRenderList:T,dispose:_}}function bg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(O,Z,te,z,ee){let ie=!1,$=m(O,z,te,Z);r!==$&&(r=$,o(r.object)),ie=u(O,z,te,ee),ie&&g(O,z,te,ee),ee!==null&&e.update(ee,i.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,P(O,Z,te,z),ee!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function c(){return i.createVertexArray()}function o(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function m(O,Z,te,z){let ee=z.wireframe===!0,ie=n[Z.id];ie===void 0&&(ie={},n[Z.id]=ie);let $=O.isInstancedMesh===!0?O.id:0,xe=ie[$];xe===void 0&&(xe={},ie[$]=xe);let J=xe[te.id];J===void 0&&(J={},xe[te.id]=J);let W=J[ee];return W===void 0&&(W=f(c()),J[ee]=W),W}function f(O){let Z=[],te=[],z=[];for(let ee=0;ee<t;ee++)Z[ee]=0,te[ee]=0,z[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:te,attributeDivisors:z,object:O,attributes:{},index:null}}function u(O,Z,te,z){let ee=r.attributes,ie=Z.attributes,$=0,xe=te.getAttributes();for(let J in xe)if(xe[J].location>=0){let me=ee[J],ke=ie[J];if(ke===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(ke=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(ke=O.instanceColor)),me===void 0||me.attribute!==ke||ke&&me.data!==ke.data)return!0;$++}return r.attributesNum!==$||r.index!==z}function g(O,Z,te,z){let ee={},ie=Z.attributes,$=0,xe=te.getAttributes();for(let J in xe)if(xe[J].location>=0){let me=ie[J];me===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(me=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(me=O.instanceColor));let ke={};ke.attribute=me,me&&me.data&&(ke.data=me.data),ee[J]=ke,$++}r.attributes=ee,r.attributesNum=$,r.index=z}function T(){let O=r.newAttributes;for(let Z=0,te=O.length;Z<te;Z++)O[Z]=0}function x(O){_(O,0)}function _(O,Z){let te=r.newAttributes,z=r.enabledAttributes,ee=r.attributeDivisors;te[O]=1,z[O]===0&&(i.enableVertexAttribArray(O),z[O]=1),ee[O]!==Z&&(i.vertexAttribDivisor(O,Z),ee[O]=Z)}function E(){let O=r.newAttributes,Z=r.enabledAttributes;for(let te=0,z=Z.length;te<z;te++)Z[te]!==O[te]&&(i.disableVertexAttribArray(te),Z[te]=0)}function I(O,Z,te,z,ee,ie,$){$===!0?i.vertexAttribIPointer(O,Z,te,ee,ie):i.vertexAttribPointer(O,Z,te,z,ee,ie)}function P(O,Z,te,z){T();let ee=z.attributes,ie=te.getAttributes(),$=Z.defaultAttributeValues;for(let xe in ie){let J=ie[xe];if(J.location>=0){let W=ee[xe];if(W===void 0&&(xe==="instanceMatrix"&&O.instanceMatrix&&(W=O.instanceMatrix),xe==="instanceColor"&&O.instanceColor&&(W=O.instanceColor)),W!==void 0){let me=W.normalized,ke=W.itemSize,et=e.get(W);if(et===void 0)continue;let re=et.buffer,Ne=et.type,Xe=et.bytesPerElement,st=Ne===i.INT||Ne===i.UNSIGNED_INT||W.gpuType===ml;if(W.isInterleavedBufferAttribute){let Oe=W.data,at=Oe.isInterleavedBuffer===!0?Oe.stride:Oe.itemSize,Tt=W.offset;if(Oe.isInstancedInterleavedBuffer||Oe.isInstancedBufferAttribute){for(let tt=0;tt<J.locationSize;tt++)_(J.location+tt,Oe.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let tt=0;tt<J.locationSize;tt++)x(J.location+tt);i.bindBuffer(i.ARRAY_BUFFER,re);for(let tt=0;tt<J.locationSize;tt++)I(J.location+tt,ke/J.locationSize,Ne,me,at*Xe,(Tt+ke/J.locationSize*tt)*Xe,st)}else{if(W.isInstancedBufferAttribute){for(let Oe=0;Oe<J.locationSize;Oe++)_(J.location+Oe,W.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Oe=0;Oe<J.locationSize;Oe++)x(J.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Oe=0;Oe<J.locationSize;Oe++)I(J.location+Oe,ke/J.locationSize,Ne,me,ke*Xe,ke/J.locationSize*Oe*Xe,st)}}else if($!==void 0){let me=$[xe];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(J.location,me);break;case 3:i.vertexAttrib3fv(J.location,me);break;case 4:i.vertexAttrib4fv(J.location,me);break;default:i.vertexAttrib1fv(J.location,me)}}}}E()}function N(){H();for(let O in n){let Z=n[O];for(let te in Z){let z=Z[te];for(let ee in z){let ie=z[ee];for(let $ in ie)h(ie[$].object),delete ie[$];delete z[ee]}}delete n[O]}}function L(O){if(n[O.id]===void 0)return;let Z=n[O.id];for(let te in Z){let z=Z[te];for(let ee in z){let ie=z[ee];for(let $ in ie)h(ie[$].object),delete ie[$];delete z[ee]}}delete n[O.id]}function M(O){for(let Z in n){let te=n[Z];for(let z in te){let ee=te[z];if(ee[O.id]===void 0)continue;let ie=ee[O.id];for(let $ in ie)h(ie[$].object),delete ie[$];delete ee[O.id]}}}function A(O){for(let Z in n){let te=n[Z],z=O.isInstancedMesh===!0?O.id:0,ee=te[z];if(ee!==void 0){for(let ie in ee){let $=ee[ie];for(let xe in $)h($[xe].object),delete $[xe];delete ee[ie]}delete te[z],Object.keys(te).length===0&&delete n[Z]}}}function H(){U(),a=!0,r!==s&&(r=s,o(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:H,resetDefaultState:U,dispose:N,releaseStatesOfGeometry:L,releaseStatesOfObject:A,releaseStatesOfProgram:M,initAttributes:T,enableAttribute:x,disableUnusedAttributes:E}}function Eg(i,e,t){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),t.update(o,n,1)}function a(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),t.update(o,n,h))}function l(c,o,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let f=0;for(let u=0;u<h;u++)f+=o[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Tg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Zn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){let A=M===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==kn&&M!==ei&&!A&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",h=c(o);h!==o&&(ct("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:g,maxTextureSize:T,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:E,maxVaryings:I,maxFragmentUniforms:P,maxSamples:N,samples:L}}function wg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ai,l=new pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let u=m.length!==0||f||n!==0||s;return s=f,n=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=h(m,f,0)},this.setState=function(m,f,u){let g=m.clippingPlanes,T=m.clipIntersection,x=m.clipShadows,_=i.get(m);if(!s||g===null||g.length===0||r&&!x)r?h(null):o();else{let E=r?0:n,I=E*4,P=_.clippingState||null;c.value=P,P=h(g,f,I,u);for(let N=0;N!==I;++N)P[N]=t[N];_.clippingState=P,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=E}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,f,u,g){let T=m!==null?m.length:0,x=null;if(T!==0){if(x=c.value,g!==!0||x===null){let _=u+T*4,E=f.matrixWorldInverse;l.getNormalMatrix(E),(x===null||x.length<_)&&(x=new Float32Array(_));for(let I=0,P=u;I!==T;++I,P+=4)a.copy(m[I]).applyMatrix4(E,l),a.normal.toArray(x,P),x[P+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}var za=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Fi});r.uniforms.tEquirect.value=t;let a=new ge(s,r),l=t.minFilter;return t.minFilter===Oi&&(t.minFilter=Un),new _r(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},bd=256,Ag=3,Rg=20,qd=256,Yd=16,Cg=3,Pg=new k,Ig=new je,Sr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new ge(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Pg}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,f=c.autoClearColor,u=c.autoClearDepth,g=c.autoClearStencil,T=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(e.background=c.getClearColor(Ig));let x=new _r(n,s,h);return x.position.copy(l),x.update(c,e),c.autoClear=m,c.autoClearColor=f,c.autoClearDepth=u,c.autoClearStencil=g,e.background=T,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bd,dh(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===vr?this._setSize(e.image.length===0?bd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ed(e,!1,!1),n=Math.log2(e)-Ag;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ed(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Is||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Td()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lg(),this._integrationMaterial=Dg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Yd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Cg)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(qd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ng());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ed(i,e,t){return new za(i,{minFilter:Oi,generateMipmaps:e,type:An,colorSpace:qr,depthBuffer:t})}function Ha(i,e,t){return new an({name:i,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:dn,blending:Fi,depthTest:!1,depthWrite:!1})}function Lg(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dg(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ng(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Td(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wd(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ug(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===dl||u===fl)if(e.has(f)){let g=e.get(f).texture;return l(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let T=new za(g.height);return T.fromEquirectangularTexture(i,f),e.set(f,T),f.addEventListener("dispose",o),l(T.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===dl||u===fl,T=u===Is||u===vr;if(g||T){let x=t.get(f),_=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new Sr(i)),x=g?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let E=f.image;return g&&E&&E.height>0||T&&E&&c(E)?(n===null&&(n=new Sr(i)),x=g?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function l(f,u){return u===dl?f.mapping=Is:u===fl&&(f.mapping=vr),f}function c(f){let u=0,g=6;for(let T=0;T<g;T++)f[T]!==void 0&&u++;return u===g}function o(f){let u=f.target;u.removeEventListener("dispose",o);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Fg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("WebGLRenderer: "+n+" extension not supported."),s}}}function Og(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let T=r.get(g);T&&(e.remove(T),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(g,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function h(g){let T=g.attributes;for(let x in T)e.update(T[x],i.ARRAY_BUFFER)}function m(g){let T=g.index,x=g.attributes.position,_=0;if(x===void 0)return;let E=T!==null?T.array.length:x.array.length/3-1,I=x.count>=65535?jr:Qr,P=new I(Math.ceil(E/3)*6,1),N=P.array;if(T!==null){let M=T.array;_=T.version;for(let A=0,H=0;A<E;A+=3){let U=M[A+0],O=M[A+1],Z=M[A+2];N[H++]=U,N[H++]=O,N[H++]=O,N[H++]=Z,N[H++]=Z,N[H++]=U}}else{_=x.version;for(let M=0,A=0;M<E;M+=3){let H=M+0,U=M+1,O=M+2;N[A++]=H,N[A++]=U,N[A++]=U,N[A++]=O,N[A++]=O,N[A++]=H}}P.version=_;let L=r.get(g);L&&e.remove(L),r.set(g,P)}function f(g){let T=r.get(g);if(T){let x=g.index;x!==null&&T.version<x.version&&m(g)}else m(g);return r.get(g)}function u(){for(let g in s){let T=s[g].deref();T!==void 0&&c(T)}}return{get:o,update:h,getWireframeAttribute:f,dispose:u}}function Bg(i,e,t){let n;function s(m){n=m}let r,a;function l(m){r=m.type,a=m.bytesPerElement}function c(m,f){i.drawElements(n,f,r,m*a),t.update(f,n,1)}function o(m,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,m*a,u),t.update(f,n,u))}function h(m,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,u);let T=0;for(let x=0;x<u;x++)T+=f[x];t.update(T,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function zg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hg(i,e,t){let n=new WeakMap,s=new jt;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==m){let H=function(){M.dispose(),n.delete(l),l.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let u=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],I=0;u===!0&&(I=1),g===!0&&(I=2),T===!0&&(I=3);let P=l.attributes.position.count*I,N=1;P>e.maxTextureSize&&(N=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let L=new Float32Array(P*N*4*m),M=new $r(L,P,N,m);M.type=ei,M.needsUpdate=!0;let A=I*4;for(let U=0;U<m;U++){let O=x[U],Z=_[U],te=E[U],z=P*N*4*U;for(let ee=0;ee<O.count;ee++){let ie=ee*A;u===!0&&(s.fromBufferAttribute(O,ee),L[z+ie+0]=s.x,L[z+ie+1]=s.y,L[z+ie+2]=s.z,L[z+ie+3]=0),g===!0&&(s.fromBufferAttribute(Z,ee),L[z+ie+4]=s.x,L[z+ie+5]=s.y,L[z+ie+6]=s.z,L[z+ie+7]=0),T===!0&&(s.fromBufferAttribute(te,ee),L[z+ie+8]=s.x,L[z+ie+9]=s.y,L[z+ie+10]=s.z,L[z+ie+11]=te.itemSize===4?s.w:1)}}f={count:m,texture:M,size:new fe(P,N)},n.set(l,f),l.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let T=0;T<o.length;T++)u+=o[T];let g=l.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function kg(i,e,t,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,m=o.geometry,f=e.get(o,m);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let u=o.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var Gg={[ba]:"LINEAR_TONE_MAPPING",[Ea]:"REINHARD_TONE_MAPPING",[Ta]:"CINEON_TONE_MAPPING",[Ps]:"ACES_FILMIC_TONE_MAPPING",[Aa]:"AGX_TONE_MAPPING",[Ra]:"NEUTRAL_TONE_MAPPING",[wa]:"CUSTOM_TONE_MAPPING"};function Vg(i,e,t,n,s,r){let a=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new $t;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let m=new fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ge(h,m),u=new gr(-1,1,1,-1,0,1),g=null,T=null,x=!1,_,E=null,I=[],P=!1;this.setSize=function(N,L){a.setSize(N,L),l!==null&&l.setSize(N,L),c!==null&&c.setSize(N,L);for(let M=0;M<I.length;M++){let A=I[M];A.setSize&&A.setSize(N,L)}},this.setEffects=function(N){I=N,P=I.length>0&&I[0].isRenderPass===!0;let L=a.width,M=a.height;I.length>0&&l===null&&(l=new mn(L,M,{type:An,depthBuffer:!1,stencilBuffer:!1}),c=new mn(L,M,{type:An,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&I.some(H=>H.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&o===null&&(o=new Ui(L,M),r===!0&&(o.format=Bi,o.type=Ls)),a.dispose(),a.depthTexture=A?o:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let H=0;H<I.length;H++){let U=I[H];U.setSize&&U.setSize(L,M),A&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(o)}},this.begin=function(N,L){if(x||N.toneMapping===xi&&I.length===0)return!1;if(E=L,L!==null){let M=L.width,A=L.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return P===!1&&N.setRenderTarget(a),_=N.toneMapping,N.toneMapping=xi,!0},this.hasRenderPass=function(){return P},this.end=function(N,L){N.toneMapping=_,x=!0;let M=a,A=l;for(let H=0;H<I.length;H++){let U=I[H];U.enabled!==!1&&(U.render(N,A,M,L),U.needsSwap!==!1&&(M=A,A=A===l?c:l))}if(g!==N.outputColorSpace||T!==N.toneMapping){g=N.outputColorSpace,T=N.toneMapping,m.defines={},Ct.getTransfer(g)===Ot&&(m.defines.SRGB_TRANSFER="");let H=Gg[T];H&&(m.defines[H]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=M.texture,N.setRenderTarget(E),N.render(f,u),E=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var Zd=new Fn,Jd=new Ui(1,1),$d=new ia(1),Kd=new $r,Qd=new Vo,jd=new na,Ad=[],Rd=[],Cd=new Float32Array(16),Pd=new Float32Array(9),Id=new Float32Array(4);function br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ic(i,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),_n(t,n)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;Pd.set(n),i.uniformMatrix3fv(this.addr,!1,Pd),_n(t,n)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),_n(t,n)}}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function t_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function sc(i){return i.version===0&&(i.compareFunction=lh,i.needsUpdate=!0),i}function r_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sc(Jd):r=Zd,t.setTexture2D(e||r,s)}function a_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qd,s)}function o_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sc($d):r=jd,t.setTextureCube(e||r,s)}function l_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kd,s)}function c_(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return $g;case 5124:case 35670:return Kg;case 35667:case 35671:return Qg;case 35668:case 35672:return jg;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}function h_(i,e){i.uniform1fv(this.addr,e)}function u_(i,e){let t=br(e,this.size,2);i.uniform2fv(this.addr,t)}function d_(i,e){let t=br(e,this.size,3);i.uniform3fv(this.addr,t)}function f_(i,e){let t=br(e,this.size,4);i.uniform4fv(this.addr,t)}function p_(i,e){let t=br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m_(i,e){let t=br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g_(i,e){let t=br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function __(i,e){i.uniform1iv(this.addr,e)}function x_(i,e){i.uniform2iv(this.addr,e)}function v_(i,e){i.uniform3iv(this.addr,e)}function y_(i,e){i.uniform4iv(this.addr,e)}function M_(i,e){i.uniform1uiv(this.addr,e)}function S_(i,e){i.uniform2uiv(this.addr,e)}function b_(i,e){i.uniform3uiv(this.addr,e)}function E_(i,e){i.uniform4uiv(this.addr,e)}function T_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sc(Jd):a=Zd;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function w_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qd,r[a])}function A_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sc($d):a=jd;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function R_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kd,r[a])}function C_(i){switch(i){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return __;case 35667:case 35671:return x_;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return M_;case 36294:return S_;case 36295:return b_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}var Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}},Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C_(t.type)}},Ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Ld(i,e){i.seq.push(e),i.map[e.id]=e}function P_(i,e,t){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),a=Th.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){Ld(t,o===void 0?new Ah(l,i,e):new Rh(l,i,e));break}else{let m=t.map[l];m===void 0&&(m=new Ch(l),Ld(t,m)),t=m}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);P_(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Dd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var I_=37297,L_=0;function D_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Nd=new pt;function N_(i){Ct._getMatrix(Nd,Ct.workingColorSpace,i);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case Yr:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ud(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+D_(i.getShaderSource(e),l)}else return r}function U_(i,e){let t=N_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F_={[ba]:"Linear",[Ea]:"Reinhard",[Ta]:"Cineon",[Ps]:"ACESFilmic",[Aa]:"AgX",[Ra]:"Neutral",[wa]:"Custom"};function O_(i,e){let t=F_[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tc=new k;function B_(){Ct.getLuminanceCoefficients(tc);let i=tc.x.toFixed(4),e=tc.y.toFixed(4),t=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function H_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Ba(i){return i!==""}function Fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(G_,V_)}function V_(i,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ph(t)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(W_,X_)}function X_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var q_={[Rs]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function Y_(i){return q_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z_={[vr]:"ENVMAP_MODE_REFRACTION"};function J_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $_={[ul]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function K_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$_[i.combine]||"ENVMAP_BLENDING_NONE"}function Q_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=Y_(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J_(t),m=K_(t),f=z_(t),u=H_(r),g=s.createProgram(),T,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ba).join(`
`),T.length>0&&(T+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ba).join(`
`),x.length>0&&(x+=`
`)):(T=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),x=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?Et.tonemapping_pars_fragment:"",t.toneMapping!==xi?O_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,U_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),a=Ph(a),a=Fd(a,t),a=Od(a,t),l=Ph(l),l=Fd(l,t),l=Od(l,t),a=Bd(a),l=Bd(l),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,x=["#define varying in",t.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let E=_+T+a,I=_+x+l,P=Dd(s,s.VERTEX_SHADER,E),N=Dd(s,s.FRAGMENT_SHADER,I);s.attachShader(g,P),s.attachShader(g,N),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(U){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",Z=s.getShaderInfoLog(P)||"",te=s.getShaderInfoLog(N)||"",z=O.trim(),ee=Z.trim(),ie=te.trim(),$=!0,xe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,P,N);else{let J=Ud(s,P,"vertex"),W=Ud(s,N,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+z+`
`+J+`
`+W)}else z!==""?ct("WebGLProgram: Program Info Log:",z):(ee===""||ie==="")&&(xe=!1);xe&&(U.diagnostics={runnable:$,programLog:z,vertexShader:{log:ee,prefix:T},fragmentShader:{log:ie,prefix:x}})}s.deleteShader(P),s.deleteShader(N),M=new Mr(s,g),A=k_(s,g)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let A;this.getAttributes=function(){return A===void 0&&L(this),A};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(g,I_)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=N,this}var j_=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=j_++,this.code=e,this.usedTimes=0}};function ex(i){return i===os||i===Na||i===Ua}function tx(i,e,t,n,s,r){let a=new rr,l=new Ih,c=new Set,o=[],h=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,A,H,U,O,Z){let te=U.fog,z=O.geometry,ee=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,ie=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,$=e.get(M.envMap||ee,ie),xe=f[M.type],J=n.precision;M.precision!==null&&(J=n.getMaxPrecision(M.precision),J!==M.precision&&ct("WebGLProgram.getParameters:",M.precision,"not supported, using",J,"instead."));let W=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,me=W!==void 0?W.length:0,ke=0;z.morphAttributes.position!==void 0&&(ke=1),z.morphAttributes.normal!==void 0&&(ke=2),z.morphAttributes.color!==void 0&&(ke=3);let et,re,Ne,Xe;if(xe){let ze=yi[xe];et=ze.vertexShader,re=ze.fragmentShader}else{et=M.vertexShader,re=M.fragmentShader;let ze=l.getVertexShaderStage(M),Bt=l.getFragmentShaderStage(M);l.update(M,ze,Bt),Ne=ze.id,Xe=Bt.id}let st=i.getRenderTarget(),Oe=i.state.buffers.depth.getReversed(),at=O.isInstancedMesh===!0,Tt=O.isBatchedMesh===!0,tt=!!M.map,ut=!!M.matcap,mt=!!$,ue=mt&&$.isPMREMTexture===!0,ye=!!M.aoMap,Me=!!M.lightMap,We=!!M.bumpMap&&M.wireframe===!1,Pe=!!M.normalMap,ft=!!M.displacementMap,nt=!!M.emissiveMap,wt=!!M.metalnessMap,At=!!M.roughnessMap,Dt=M.anisotropy>0,V=M.clearcoat>0,nn=M.diffuseRoughness>0,gt=M.dispersion>0,Ht=M.retroreflectivity>0,Ue=M.iridescence>0,Kt=M.sheen>0,ot=M.transmission>0,lt=Dt&&!!M.anisotropyMap,D=V&&!!M.clearcoatMap,b=V&&!!M.clearcoatNormalMap,Q=V&&!!M.clearcoatRoughnessMap,ve=nn&&!!M.diffuseRoughnessMap,de=Ue&&!!M.iridescenceMap,we=Ue&&!!M.iridescenceThicknessMap,Le=Kt&&!!M.sheenColorMap,oe=Kt&&!!M.sheenRoughnessMap,ce=!!M.specularMap,Ae=!!M.specularColorMap,B=!!M.specularIntensityMap,he=ot&&!!M.transmissionMap,le=ot&&!!M.thicknessMap,Ie=!!M.gradientMap,Te=!!M.alphaMap,Re=M.alphaTest>0,rt=!!M.alphaHash,vt=!!M.extensions,Se=xi;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Se=i.toneMapping);let it=ue?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,_t={shaderID:xe,shaderType:M.type,shaderName:M.name,vertexShader:et,fragmentShader:re,defines:M.defines,customVertexShaderID:Ne,customFragmentShaderID:Xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:J,batching:Tt,batchingColor:Tt&&O._colorsTexture!==null,instancing:at,instancingColor:at&&O.instanceColor!==null,instancingMorph:at&&O.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:tt,matcap:ut,envMap:mt,envMapMode:mt&&$.mapping,envMapPMREM:ue,envMapMaxLod:ue?it.length-1:null,envMapSize:ue?it[0].width:null,aoMap:ye,lightMap:Me,bumpMap:We,normalMap:Pe,displacementMap:ft,emissiveMap:nt,normalMapObjectSpace:Pe&&M.normalMapType===sd,normalMapTangentSpace:Pe&&M.normalMapType===Fa,packedNormalMap:Pe&&M.normalMapType===Fa&&ex(M.normalMap.format),metalnessMap:wt,roughnessMap:At,anisotropy:Dt,anisotropyMap:lt,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:Q,diffuseRoughness:nn,diffuseRoughnessMap:ve,dispersion:gt,retroreflection:Ht,iridescence:Ue,iridescenceMap:de,iridescenceThicknessMap:we,sheen:Kt,sheenColorMap:Le,sheenRoughnessMap:oe,specularMap:ce,specularColorMap:Ae,specularIntensityMap:B,transmission:ot,transmissionMap:he,thicknessMap:le,gradientMap:Ie,opaque:M.transparent===!1&&M.blending===as&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:Re,alphaHash:rt,combine:M.combine,mapUv:tt&&u(M.map.channel),aoMapUv:ye&&u(M.aoMap.channel),lightMapUv:Me&&u(M.lightMap.channel),bumpMapUv:We&&u(M.bumpMap.channel),normalMapUv:Pe&&u(M.normalMap.channel),displacementMapUv:ft&&u(M.displacementMap.channel),emissiveMapUv:nt&&u(M.emissiveMap.channel),metalnessMapUv:wt&&u(M.metalnessMap.channel),roughnessMapUv:At&&u(M.roughnessMap.channel),anisotropyMapUv:lt&&u(M.anisotropyMap.channel),clearcoatMapUv:D&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:de&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:we&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:oe&&u(M.sheenRoughnessMap.channel),specularMapUv:ce&&u(M.specularMap.channel),specularColorMapUv:Ae&&u(M.specularColorMap.channel),specularIntensityMapUv:B&&u(M.specularIntensityMap.channel),transmissionMapUv:he&&u(M.transmissionMap.channel),thicknessMapUv:le&&u(M.thicknessMap.channel),alphaMapUv:Te&&u(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Pe||Dt),vertexNormals:!!z.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(tt||Te),fog:!!te,useFog:M.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||z.attributes.normal===void 0&&Pe===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Oe,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ke,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:Z.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:tt&&M.map.isVideoTexture===!0&&Ct.getTransfer(M.map.colorSpace)===Ot,decodeVideoTextureEmissive:nt&&M.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(M.emissiveMap.colorSpace)===Ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wn,flipSided:M.side===dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:vt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&M.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function T(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let H in M.defines)A.push(H),A.push(M.defines[H]);return M.isRawShaderMaterial===!1&&(x(A,M),_(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function x(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapPMREM),M.push(A.envMapMaxLod),M.push(A.envMapSize),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.diffuseRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.numSunLights),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numSunLightShadows),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.numLightProbeGrids),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function _(M,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function E(M){let A=f[M.type],H;if(A){let U=yi[A];H=ki.clone(U.uniforms)}else H=M.uniforms;return H}function I(M,A){let H=h.get(A);return H!==void 0?++H.usedTimes:(H=new Q_(i,A,M,s),o.push(H),h.set(A,H)),H}function P(M){if(--M.usedTimes===0){let A=o.indexOf(M);o[A]=o[o.length-1],o.pop(),h.delete(M.cacheKey),M.destroy()}}function N(M){l.remove(M)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:T,getUniforms:E,acquireProgram:I,releaseProgram:P,releaseShaderCache:N,programs:o,dispose:L}}function nx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ix(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function l(f,u,g,T,x,_){let E=i[e];return E===void 0?(E={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:T,renderOrder:f.renderOrder,z:x,group:_},i[e]=E):(E.id=f.id,E.object=f,E.geometry=u,E.material=g,E.materialVariant=a(f),E.groupOrder=T,E.renderOrder=f.renderOrder,E.z=x,E.group=_),e++,E}function c(f,u,g,T,x,_,E){E.reversedDepth===!0&&(x=-x);let I=l(f,u,g,T,x,_);g.transmission>0?n.push(I):g.transparent===!0?s.push(I):t.push(I)}function o(f,u,g,T,x,_){let E=l(f,u,g,T,x,_);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):t.unshift(E)}function h(f,u){t.length>1&&t.sort(f||ix),n.length>1&&n.sort(u||Hd),s.length>1&&s.sort(u||Hd)}function m(){for(let f=e,u=i.length;f<u;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:m,sort:h}}function sx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new kd,i.set(n,[a])):s>=r.length?(a=new kd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function rx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new je};break;case"SpotLight":t={position:new k,direction:new k,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function ax(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ox=0;function lx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cx(i){let e=new rx,t=ax(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new k);let s=new k,r=new Lt,a=new Lt;function l(o){let h=0,m=0,f=0;for(let Z=0;Z<9;Z++)n.probe[Z].set(0,0,0);let u=0,g=0,T=0,x=0,_=0,E=0,I=0,P=0,N=0,L=0,M=0,A=0,H=0,U=0;o.sort(lx);for(let Z=0,te=o.length;Z<te;Z++){let z=o[Z],ee=z.color,ie=z.intensity,$=z.distance,xe=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===os?xe=z.shadow.map.texture:xe=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=ee.r*ie,m+=ee.g*ie,f+=ee.b*ie;else if(z.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(z.sh.coefficients[J],ie);U++}else if(z.isSunLight){let J=e.get(z);if(J.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let W=z.shadow,me=t.get(z);me.shadowIntensity=W.intensity,me.shadowBias=W.bias,me.shadowNormalBias=W.normalBias,me.shadowRadius=W.radius,me.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=me,n.sunShadowMap[g]=xe;let ke=W.getViewportCount();for(let et=0;et<ke;et++)n.sunShadowMatrix[T+et]=W.getMatrix(et),n.sunShadowCascade[T+et]=W._cascadeData[et];T+=ke,g++}n.sun[u]=J,u++}else if(z.isDirectionalLight){let J=e.get(z);if(J.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let W=z.shadow,me=t.get(z);me.shadowIntensity=W.intensity,me.shadowBias=W.bias,me.shadowNormalBias=W.normalBias,me.shadowRadius=W.radius,me.shadowMapSize=W.mapSize,n.directionalShadow[x]=me,n.directionalShadowMap[x]=xe,n.directionalShadowMatrix[x]=z.shadow.matrix,N++}n.directional[x]=J,x++}else if(z.isSpotLight){let J=e.get(z);J.position.setFromMatrixPosition(z.matrixWorld),J.color.copy(ee).multiplyScalar(ie),J.distance=$,J.coneCos=Math.cos(z.angle),J.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),J.decay=z.decay,n.spot[E]=J;let W=z.shadow;if(z.map&&(n.spotLightMap[A]=z.map,A++,W.updateMatrices(z),z.castShadow&&H++),n.spotLightMatrix[E]=W.matrix,z.castShadow){let me=t.get(z);me.shadowIntensity=W.intensity,me.shadowBias=W.bias,me.shadowNormalBias=W.normalBias,me.shadowRadius=W.radius,me.shadowMapSize=W.mapSize,n.spotShadow[E]=me,n.spotShadowMap[E]=xe,M++}E++}else if(z.isRectAreaLight){let J=e.get(z);J.color.copy(ee).multiplyScalar(ie),J.halfWidth.set(z.width*.5,0,0),J.halfHeight.set(0,z.height*.5,0),n.rectArea[I]=J,I++}else if(z.isPointLight){let J=e.get(z);if(J.color.copy(z.color).multiplyScalar(z.intensity),J.distance=z.distance,J.decay=z.decay,z.castShadow){let W=z.shadow,me=t.get(z);me.shadowIntensity=W.intensity,me.shadowBias=W.bias,me.shadowNormalBias=W.normalBias,me.shadowRadius=W.radius,me.shadowMapSize=W.mapSize,me.shadowCameraNear=W.camera.near,me.shadowCameraFar=W.camera.far,n.pointShadow[_]=me,n.pointShadowMap[_]=xe,n.pointShadowMatrix[_]=z.shadow.matrix,L++}n.point[_]=J,_++}else if(z.isHemisphereLight){let J=e.get(z);J.skyColor.copy(z.color).multiplyScalar(ie),J.groundColor.copy(z.groundColor).multiplyScalar(ie),n.hemi[P]=J,P++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=f;let O=n.hash;(O.sunLength!==u||O.directionalLength!==x||O.pointLength!==_||O.spotLength!==E||O.rectAreaLength!==I||O.hemiLength!==P||O.numSunShadows!==g||O.numDirectionalShadows!==N||O.numPointShadows!==L||O.numSpotShadows!==M||O.numSpotMaps!==A||O.numLightProbes!==U)&&(n.sun.length=u,n.directional.length=x,n.spot.length=E,n.rectArea.length=I,n.point.length=_,n.hemi.length=P,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+A-H,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=U,O.sunLength=u,O.directionalLength=x,O.pointLength=_,O.spotLength=E,O.rectAreaLength=I,O.hemiLength=P,O.numSunShadows=g,O.numDirectionalShadows=N,O.numPointShadows=L,O.numSpotShadows=M,O.numSpotMaps=A,O.numLightProbes=U,n.version=ox++)}function c(o,h){let m=0,f=0,u=0,g=0,T=0,x=0,_=h.matrixWorldInverse;for(let E=0,I=o.length;E<I;E++){let P=o[E];if(P.isSunLight){let N=n.sun[m];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(_),m++}else if(P.isDirectionalLight){let N=n.directional[f];N.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(_),f++}else if(P.isSpotLight){let N=n.spot[g];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(_),N.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(_),g++}else if(P.isRectAreaLight){let N=n.rectArea[T];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(_),a.identity(),r.copy(P.matrixWorld),r.premultiply(_),a.extractRotation(r),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),T++}else if(P.isPointLight){let N=n.point[u];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(_),u++}else if(P.isHemisphereLight){let N=n.hemi[x];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(_),x++}}}return{setup:l,setupView:c,state:n}}function Gd(i){let e=new cx(i),t=[],n=[],s=[];function r(m){h.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){n.push(m)}function c(){e.setup(t),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function o(m){e.setupView(t,m)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function hx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Gd(i),e.set(s,[l])):r>=a.length?(l=new Gd(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fx=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],px=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Vd=new Lt,Oa=new k,wh=new k;function mx(i,e,t){let n=new Qi,s=new fe,r=new fe,a=new jt,l=new Ko,c=new Qo,o={},h=t.maxTextureSize,m={[rs]:dn,[dn]:rs,[wn]:wn},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:ux,fragmentShader:dx}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new ge(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let _=this.type;this.render=function(L,M,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;this.type===Uu&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let H=i.getRenderTarget(),U=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Fi),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let te=_!==this.type;te&&M.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(ee=>ee.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,ee=L.length;z<ee;z++){let ie=L[z],$=ie.shadow;if($===void 0){ct("WebGLShadowMap:",ie,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let xe=$.getFrameExtents();s.multiply(xe),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/xe.x),s.x=r.x*xe.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/xe.y),s.y=r.y*xe.y,$.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=J,$.map===null||te===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===xr){if(ie.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new mn(s.x,s.y,{format:os,type:An,minFilter:Un,magFilter:Un,generateMipmaps:!1}),$.map.texture.name=ie.name+".shadowMap",$.map.depthTexture=new Ui(s.x,s.y,ei),$.map.depthTexture.name=ie.name+".shadowMapDepth",$.map.depthTexture.format=Li,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Mn,$.map.depthTexture.magFilter=Mn}else ie.isPointLight?($.map=new za(s.x),$.map.depthTexture=new ia(s.x,li)):($.map=new mn(s.x,s.y),$.map.depthTexture=new Ui(s.x,s.y,li)),$.map.depthTexture.name=ie.name+".shadowMap",$.map.depthTexture.format=Li,this.type===Rs?($.map.depthTexture.compareFunction=J?oh:ah,$.map.depthTexture.minFilter=Un,$.map.depthTexture.magFilter=Un):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Mn,$.map.depthTexture.magFilter=Mn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let W=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ie.isPointLight!==!0&&$.updateMatrices(ie,A);let me=($.camera.layers.mask&4294967294)!==0?$.camera.layers:A.layers;for(let ke=0;ke<W;ke++){let et=$.getCamera(ke);if(ie.isPointLight){let re=$.camera,Ne=$.matrix,Xe=ie.distance||re.far;Xe!==re.far&&(re.far=Xe,re.updateProjectionMatrix()),Oa.setFromMatrixPosition(ie.matrixWorld),re.position.copy(Oa),wh.copy(re.position),wh.add(fx[ke]),re.up.copy(px[ke]),re.lookAt(wh),re.updateMatrixWorld(),Ne.makeTranslation(-Oa.x,-Oa.y,-Oa.z),Vd.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Vd,re.coordinateSystem,re.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,ke),i.clear();else{ke===0&&(i.setRenderTarget($.map),i.clear());let re=$.getViewport(ke);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),Z.viewport(a)}n=$.getFrustum(ke),P(M,A,et,ie,me,this.type)}$.isPointLightShadow!==!0&&this.type===xr&&E($,A),$.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(H,U,O)};function E(L,M){let A=e.update(T);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,u.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),L.mapPass===null?L.mapPass=new mn(s.x,s.y,{format:os,type:An}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),f.uniforms.shadow_pass.value=L.map.depthTexture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(M,null,A,f,T,null),u.uniforms.shadow_pass.value=L.mapPass.texture,u.uniforms.resolution.value.set(L.map.width,L.map.height),u.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(M,null,A,u,T,null)}function I(L,M,A,H){let U=null,O=A.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(O!==void 0)U=O;else if(U=A.isPointLight===!0?c:l,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let Z=U.uuid,te=M.uuid,z=o[Z];z===void 0&&(z={},o[Z]=z);let ee=z[te];ee===void 0&&(ee=U.clone(),z[te]=ee,M.addEventListener("dispose",N)),U=ee}if(U.visible=M.visible,U.wireframe=M.wireframe,H===xr?U.side=M.shadowSide!==null?M.shadowSide:M.side:U.side=M.shadowSide!==null?M.shadowSide:m[M.side],U.alphaMap=M.alphaMap,U.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,U.map=M.map,U.clipShadows=M.clipShadows,U.clippingPlanes=M.clippingPlanes,U.clipIntersection=M.clipIntersection,U.displacementMap=M.displacementMap,U.displacementScale=M.displacementScale,U.displacementBias=M.displacementBias,U.wireframeLinewidth=M.wireframeLinewidth,U.linewidth=M.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Z=i.properties.get(U);Z.light=A}return U}function P(L,M,A,H,U,O){if(L.visible===!1)return;if(L.layers.test(U)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&O===xr)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,L.matrixWorld);let z=e.update(L),ee=L.material;if(Array.isArray(ee)){let ie=z.groups;for(let $=0,xe=ie.length;$<xe;$++){let J=ie[$],W=ee[J.materialIndex];if(W&&W.visible){let me=I(L,W,H,O);L.onBeforeShadow(i,L,M,A,z,me,J),i.renderBufferDirect(A,null,z,me,L,J),L.onAfterShadow(i,L,M,A,z,me,J)}}}else if(ee.visible){let ie=I(L,ee,H,O);L.onBeforeShadow(i,L,M,A,z,ie,null),i.renderBufferDirect(A,null,z,ie,L,null),L.onAfterShadow(i,L,M,A,z,ie,null)}}let te=L.children;for(let z=0,ee=te.length;z<ee;z++)P(te[z],M,A,H,U,O)}function N(L){L.target.removeEventListener("dispose",N);for(let A in o){let H=o[A],U=L.target.uuid;U in H&&(H[U].dispose(),delete H[U])}}}function gx(i,e){function t(){let B=!1,he=new jt,le=null,Ie=new jt(0,0,0,0);return{setMask:function(Te){le!==Te&&!B&&(i.colorMask(Te,Te,Te,Te),le=Te)},setLocked:function(Te){B=Te},setClear:function(Te,Re,rt,vt,Se){Se===!0&&(Te*=vt,Re*=vt,rt*=vt),he.set(Te,Re,rt,vt),Ie.equals(he)===!1&&(i.clearColor(Te,Re,rt,vt),Ie.copy(he))},reset:function(){B=!1,le=null,Ie.set(-1,0,0,0)}}}function n(){let B=!1,he=!1,le=null,Ie=null,Te=null;return{setReversed:function(Re){if(he!==Re){let rt=e.get("EXT_clip_control");Re?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),he=Re;let vt=Te;Te=null,this.setClear(vt)}},getReversed:function(){return he},setTest:function(Re){Re?Oe(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(Re){le!==Re&&!B&&(i.depthMask(Re),le=Re)},setFunc:function(Re){if(he&&(Re=pd[Re]),Ie!==Re){switch(Re){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Re}},setLocked:function(Re){B=Re},setClear:function(Re){Te!==Re&&(Te=Re,he&&(Re=1-Re),i.clearDepth(Re))},reset:function(){B=!1,le=null,Ie=null,Te=null,he=!1}}}function s(){let B=!1,he=null,le=null,Ie=null,Te=null,Re=null,rt=null,vt=null,Se=null;return{setTest:function(it){B||(it?Oe(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(it){he!==it&&!B&&(i.stencilMask(it),he=it)},setFunc:function(it,_t,ze){(le!==it||Ie!==_t||Te!==ze)&&(i.stencilFunc(it,_t,ze),le=it,Ie=_t,Te=ze)},setOp:function(it,_t,ze){(Re!==it||rt!==_t||vt!==ze)&&(i.stencilOp(it,_t,ze),Re=it,rt=_t,vt=ze)},setLocked:function(it){B=it},setClear:function(it){Se!==it&&(i.clearStencil(it),Se=it)},reset:function(){B=!1,he=null,le=null,Ie=null,Te=null,Re=null,rt=null,vt=null,Se=null}}}let r=new t,a=new n,l=new s,c={},o=new WeakMap,h={},m={},f={},u=new WeakMap,g=[],T=null,x=!1,_=null,E=null,I=null,P=null,N=null,L=null,M=null,A=new je(0,0,0),H=0,U=!1,O=null,Z=null,te=null,z=null,ee=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,xe=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(xe=parseFloat(/^WebGL (\d)/.exec(J)[1]),$=xe>=1):J.indexOf("OpenGL ES")!==-1&&(xe=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),$=xe>=2);let W=null,me={},ke=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),re=new jt().fromArray(ke),Ne=new jt().fromArray(et);function Xe(B,he,le,Ie){let Te=new Uint8Array(4),Re=i.createTexture();i.bindTexture(B,Re),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<le;rt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(he+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Re}let st={};st[i.TEXTURE_2D]=Xe(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=Xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=Xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=Xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Oe(i.DEPTH_TEST),a.setFunc(tr),We(!1),Pe(Zc),Oe(i.CULL_FACE),ye(Fi);function Oe(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function at(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Tt(B,he){return f[B]!==he?(i.bindFramebuffer(B,he),f[B]=he,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=he),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=he),!0):!1}function tt(B,he){let le=g,Ie=!1;if(B){le=u.get(he),le===void 0&&(le=[],u.set(he,le));let Te=B.textures;if(le.length!==Te.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,rt=Te.length;Re<rt;Re++)le[Re]=i.COLOR_ATTACHMENT0+Re;le.length=Te.length,Ie=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(le)}function ut(B){return T!==B?(i.useProgram(B),T=B,!0):!1}let mt={[Cs]:i.FUNC_ADD,[Ou]:i.FUNC_SUBTRACT,[Bu]:i.FUNC_REVERSE_SUBTRACT};mt[zu]=i.MIN,mt[Hu]=i.MAX;let ue={[ku]:i.ZERO,[Gu]:i.ONE,[Vu]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[Ju]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[Xu]:i.DST_ALPHA,[Wu]:i.ONE_MINUS_SRC_COLOR,[Qc]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[qu]:i.ONE_MINUS_DST_ALPHA,[$u]:i.CONSTANT_COLOR,[Ku]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[ju]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(B,he,le,Ie,Te,Re,rt,vt,Se,it){if(B===Fi){x===!0&&(at(i.BLEND),x=!1);return}if(x===!1&&(Oe(i.BLEND),x=!0),B!==Fu){if(B!==_||it!==U){if((E!==Cs||N!==Cs)&&(i.blendEquation(i.FUNC_ADD),E=Cs,N=Cs),it)switch(B){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",B);break}else switch(B){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",B);break}I=null,P=null,L=null,M=null,A.set(0,0,0),H=0,_=B,U=it}return}Te=Te||he,Re=Re||le,rt=rt||Ie,(he!==E||Te!==N)&&(i.blendEquationSeparate(mt[he],mt[Te]),E=he,N=Te),(le!==I||Ie!==P||Re!==L||rt!==M)&&(i.blendFuncSeparate(ue[le],ue[Ie],ue[Re],ue[rt]),I=le,P=Ie,L=Re,M=rt),(vt.equals(A)===!1||Se!==H)&&(i.blendColor(vt.r,vt.g,vt.b,Se),A.copy(vt),H=Se),_=B,U=!1}function Me(B,he){B.side===wn?at(i.CULL_FACE):Oe(i.CULL_FACE);let le=B.side===dn;he&&(le=!le),We(le),B.blending===as&&B.transparent===!1?ye(Fi):ye(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ie=B.stencilWrite;l.setTest(Ie),Ie&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),nt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Oe(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(B){O!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),O=B)}function Pe(B){B!==Du?(Oe(i.CULL_FACE),B!==Z&&(B===Zc?i.cullFace(i.BACK):B===Nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),Z=B}function ft(B){B!==te&&($&&i.lineWidth(B),te=B)}function nt(B,he,le){B?(Oe(i.POLYGON_OFFSET_FILL),(z!==he||ee!==le)&&(z=he,ee=le,a.getReversed()&&(he=-he,le=-le),i.polygonOffset(he,le))):at(i.POLYGON_OFFSET_FILL)}function wt(B){B?Oe(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function At(B){B===void 0&&(B=i.TEXTURE0+ie-1),W!==B&&(i.activeTexture(B),W=B)}function Dt(B,he,le){le===void 0&&(W===null?le=i.TEXTURE0+ie-1:le=W);let Ie=me[le];Ie===void 0&&(Ie={type:void 0,texture:void 0},me[le]=Ie),(Ie.type!==B||Ie.texture!==he)&&(W!==le&&(i.activeTexture(le),W=le),i.bindTexture(B,he||st[B]),Ie.type=B,Ie.texture=he)}function V(){let B=me[W];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function nn(){try{i.compressedTexImage2D(...arguments)}catch(B){ht("WebGLState:",B)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(B){ht("WebGLState:",B)}}function Ht(){try{i.texSubImage2D(...arguments)}catch(B){ht("WebGLState:",B)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(B){ht("WebGLState:",B)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ht("WebGLState:",B)}}function ot(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ht("WebGLState:",B)}}function lt(){try{i.texStorage2D(...arguments)}catch(B){ht("WebGLState:",B)}}function D(){try{i.texStorage3D(...arguments)}catch(B){ht("WebGLState:",B)}}function b(){try{i.texImage2D(...arguments)}catch(B){ht("WebGLState:",B)}}function Q(){try{i.texImage3D(...arguments)}catch(B){ht("WebGLState:",B)}}function ve(B){return m[B]!==void 0?m[B]:i.getParameter(B)}function de(B,he){m[B]!==he&&(i.pixelStorei(B,he),m[B]=he)}function we(B){re.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),re.copy(B))}function Le(B){Ne.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Ne.copy(B))}function oe(B,he){let le=o.get(he);le===void 0&&(le=new WeakMap,o.set(he,le));let Ie=le.get(B);Ie===void 0&&(Ie=i.getUniformBlockIndex(he,B.name),i.uniformBlockBinding(he,Ie,Ie),le.set(B,Ie))}function ce(B,he,le){let Te=o.get(he).get(B);c[Te]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,le),c[Te]=le)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},W=null,me={},f={},c={},u=new WeakMap,g=[],T=null,x=!1,_=null,E=null,I=null,P=null,N=null,L=null,M=null,A=new je(0,0,0),H=0,U=!1,O=null,Z=null,te=null,z=null,ee=null,re.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Oe,disable:at,bindFramebuffer:Tt,drawBuffers:tt,useProgram:ut,setBlending:ye,setMaterial:Me,setFlipSided:We,setCullFace:Pe,setLineWidth:ft,setPolygonOffset:nt,setScissorTest:wt,activeTexture:At,bindTexture:Dt,unbindTexture:V,compressedTexImage2D:nn,compressedTexImage3D:gt,texImage2D:b,texImage3D:Q,pixelStorei:de,getParameter:ve,updateUBOMapping:oe,uniformBlockBinding:ce,texStorage2D:lt,texStorage3D:D,texSubImage2D:Ht,texSubImage3D:Ue,compressedTexSubImage2D:Kt,compressedTexSubImage3D:ot,scissor:we,viewport:Le,reset:Ae}}function _x(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new fe,h=new WeakMap,m=new Set,f,u=new WeakMap,g=new Set,T=new FinalizationRegistry(D=>g.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,b){return x?new OffscreenCanvas(D,b):Zr("canvas")}function E(D,b,Q){let ve=1,de=lt(D);if((de.width>Q||de.height>Q)&&(ve=Q/Math.max(de.width,de.height)),ve<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let we=Math.floor(ve*de.width),Le=Math.floor(ve*de.height);f===void 0&&(f=_(we,Le));let oe=b?_(we,Le):f;return oe.width=we,oe.height=Le,oe.getContext("2d").drawImage(D,0,0,we,Le),ct("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+we+"x"+Le+")."),oe}else return"data"in D&&ct("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function I(D){return D.generateMipmaps}function P(D){i.generateMipmap(D)}function N(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(D,b,Q,ve,de,we=!1){if(D!==null){if(i[D]!==void 0)return i[D];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Le;ve&&(Le=e.get("EXT_texture_norm16"),Le||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=b;if(b===i.RED&&(Q===i.FLOAT&&(oe=i.R32F),Q===i.HALF_FLOAT&&(oe=i.R16F),Q===i.UNSIGNED_BYTE&&(oe=i.R8),Q===i.UNSIGNED_SHORT&&Le&&(oe=Le.R16_EXT),Q===i.SHORT&&Le&&(oe=Le.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.R8UI),Q===i.UNSIGNED_SHORT&&(oe=i.R16UI),Q===i.UNSIGNED_INT&&(oe=i.R32UI),Q===i.BYTE&&(oe=i.R8I),Q===i.SHORT&&(oe=i.R16I),Q===i.INT&&(oe=i.R32I)),b===i.RG&&(Q===i.FLOAT&&(oe=i.RG32F),Q===i.HALF_FLOAT&&(oe=i.RG16F),Q===i.UNSIGNED_BYTE&&(oe=i.RG8),Q===i.UNSIGNED_SHORT&&Le&&(oe=Le.RG16_EXT),Q===i.SHORT&&Le&&(oe=Le.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Q===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Q===i.UNSIGNED_INT&&(oe=i.RG32UI),Q===i.BYTE&&(oe=i.RG8I),Q===i.SHORT&&(oe=i.RG16I),Q===i.INT&&(oe=i.RG32I)),b===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),Q===i.UNSIGNED_INT&&(oe=i.RGB32UI),Q===i.BYTE&&(oe=i.RGB8I),Q===i.SHORT&&(oe=i.RGB16I),Q===i.INT&&(oe=i.RGB32I)),b===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),Q===i.UNSIGNED_INT&&(oe=i.RGBA32UI),Q===i.BYTE&&(oe=i.RGBA8I),Q===i.SHORT&&(oe=i.RGBA16I),Q===i.INT&&(oe=i.RGBA32I)),b===i.RGB&&(Q===i.UNSIGNED_SHORT&&Le&&(oe=Le.RGB16_EXT),Q===i.SHORT&&Le&&(oe=Le.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),b===i.RGBA){let ce=we?Yr:Ct.getTransfer(de);Q===i.FLOAT&&(oe=i.RGBA32F),Q===i.HALF_FLOAT&&(oe=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(oe=ce===Ot?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Le&&(oe=Le.RGBA16_EXT),Q===i.SHORT&&Le&&(oe=Le.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function M(D,b){let Q;return D?b===null||b===li||b===Ls?Q=i.DEPTH24_STENCIL8:b===ei?Q=i.DEPTH32F_STENCIL8:b===yr&&(Q=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===li||b===Ls?Q=i.DEPTH_COMPONENT24:b===ei?Q=i.DEPTH_COMPONENT32F:b===yr&&(Q=i.DEPTH_COMPONENT16),Q}function A(D,b){return I(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mn&&D.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function H(D){let b=new WeakRef(D);n.get(D).__ref=b,g.add(b),T.register(D,b,b)}function U(D){let b=n.get(D).__ref;b!==void 0&&(g.delete(b),T.unregister(b))}function O(D){te(D.target)}function Z(D){z(D.target)}function te(D){D.removeEventListener("dispose",O),U(D),ie(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&m.delete(D)}function z(D){D.removeEventListener("dispose",Z),U(D),xe(D)}function ee(){for(let D of g){let b=D.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):te(b))}g.clear(),m.clear()}function ie(D){let b=n.get(D);if(b.__webglInit===void 0)return;let Q=D.source,ve=u.get(Q);if(ve){let de=ve[b.__cacheKey];de.usedTimes--,de.usedTimes===0&&$(D),Object.keys(ve).length===0&&u.delete(Q)}n.remove(D)}function $(D){let b=n.get(D);i.deleteTexture(b.__webglTexture);let Q=D.source,ve=u.get(Q);delete ve[b.__cacheKey],a.memory.textures--}function xe(D){let b=n.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Q=D.depthTexture;if(Q&&Q.renderTarget===D&&te(Q),D.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(b.__webglFramebuffer[de]))for(let we=0;we<b.__webglFramebuffer[de].length;we++)i.deleteFramebuffer(b.__webglFramebuffer[de][we]);else i.deleteFramebuffer(b.__webglFramebuffer[de]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[de])}else{if(Array.isArray(b.__webglFramebuffer))for(let de=0;de<b.__webglFramebuffer.length;de++)i.deleteFramebuffer(b.__webglFramebuffer[de]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let de=0;de<b.__webglColorRenderbuffer.length;de++)b.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[de]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ve=D.textures;for(let de=0,we=ve.length;de<we;de++){let Le=n.get(ve[de]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(ve[de])}n.remove(D)}let J=0;function W(){J=0}function me(){return J}function ke(D){J=D}function et(){let D=J;return D>=s.maxTextures&&ct("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,D}function re(D){let b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function Ne(D,b){let Q=n.get(D);if(D.isVideoTexture&&Kt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Q.__version!==D.version){let ve=D.image;if(ve===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(Q,D,b);return}}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+b)}function Xe(D,b){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){Me(Q,D,b);return}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+b)}function st(D,b){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){Me(Q,D,b);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+b)}function Oe(D,b){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){We(Q,D,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+b)}let at={[xs]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},Tt={[Mn]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[Ca]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},tt={[ad]:i.NEVER,[lh]:i.ALWAYS,[od]:i.LESS,[ah]:i.LEQUAL,[ld]:i.EQUAL,[oh]:i.GEQUAL,[cd]:i.GREATER,[hd]:i.NOTEQUAL};function ut(D,b){if(b.type===ei&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===pl||b.magFilter===Ca||b.magFilter===Oi||b.minFilter===Un||b.minFilter===pl||b.minFilter===Ca||b.minFilter===Oi)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,at[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,at[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,at[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Tt[b.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Tt[b.minFilter]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,tt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Mn||b.minFilter!==Ca&&b.minFilter!==Oi||b.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function mt(D,b){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",O),H(b));let ve=b.source,de=u.get(ve);de===void 0&&(de={},u.set(ve,de));let we=re(b);if(we!==D.__cacheKey){de[we]===void 0&&(de[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),de[we].usedTimes++;let Le=de[D.__cacheKey];Le!==void 0&&(de[D.__cacheKey].usedTimes--,Le.usedTimes===0&&$(b)),D.__cacheKey=we,D.__webglTexture=de[we].texture}return Q}function ue(D,b,Q){return Math.floor(Math.floor(D/Q)/b)}function ye(D,b,Q,ve){let we=D.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Q,ve,b.data);else{we.sort((B,he)=>B.start-he.start);let Le=0;for(let B=1;B<we.length;B++){let he=we[Le],le=we[B],Ie=he.start+he.count,Te=ue(le.start,b.width,4),Re=ue(he.start,b.width,4);le.start<=Ie+1&&Te===Re&&ue(le.start+le.count-1,b.width,4)===Te?he.count=Math.max(he.count,le.start+le.count-he.start):(++Le,we[Le]=le)}we.length=Le+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let B=0,he=we.length;B<he;B++){let le=we[B],Ie=Math.floor(le.start/4),Te=Math.ceil(le.count/4),Re=Ie%b.width,rt=Math.floor(Ie/b.width),vt=Te,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,rt),t.texSubImage2D(i.TEXTURE_2D,0,Re,rt,vt,Se,Q,ve,b.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Me(D,b,Q){let ve=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ve=i.TEXTURE_3D);let de=mt(D,b),we=b.source;t.bindTexture(ve,D.__webglTexture,i.TEXTURE0+Q);let Le=n.get(we);if(we.version!==Le.__version||de===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Se=Ct.getPrimaries(Ct.workingColorSpace),it=b.colorSpace===zi?null:Ct.getPrimaries(b.colorSpace),_t=b.colorSpace===zi||Se===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ce=E(b.image,!1,s.maxTextureSize);ce=ot(b,ce);let Ae=r.convert(b.format,b.colorSpace),B=r.convert(b.type),he=L(b.internalFormat,Ae,B,b.normalized,b.colorSpace,b.isVideoTexture);ut(ve,b);let le,Ie=b.mipmaps,Te=b.isVideoTexture!==!0,Re=Le.__version===void 0||de===!0,rt=we.dataReady,vt=A(b,ce);if(b.isDepthTexture)he=M(b.format===Bi,b.type),Re&&(Te?t.texStorage2D(i.TEXTURE_2D,1,he,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,Ae,B,null));else if(b.isDataTexture)if(Ie.length>0){Te&&Re&&t.texStorage2D(i.TEXTURE_2D,vt,he,Ie[0].width,Ie[0].height);for(let Se=0,it=Ie.length;Se<it;Se++)le=Ie[Se],Te?rt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,le.width,le.height,Ae,B,le.data):t.texImage2D(i.TEXTURE_2D,Se,he,le.width,le.height,0,Ae,B,le.data);b.generateMipmaps=!1}else Te?(Re&&t.texStorage2D(i.TEXTURE_2D,vt,he,ce.width,ce.height),rt&&ye(b,ce,Ae,B)):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,Ae,B,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Te&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,vt,he,Ie[0].width,Ie[0].height,ce.depth);for(let Se=0,it=Ie.length;Se<it;Se++)if(le=Ie[Se],b.format!==Zn)if(Ae!==null)if(Te){if(rt)if(b.layerUpdates.size>0){let _t=vh(le.width,le.height,b.format,b.type);for(let ze of b.layerUpdates){let Bt=le.data.subarray(ze*_t/le.data.BYTES_PER_ELEMENT,(ze+1)*_t/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,ze,le.width,le.height,1,Ae,Bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,le.width,le.height,ce.depth,Ae,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,he,le.width,le.height,ce.depth,0,le.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?rt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,le.width,le.height,ce.depth,Ae,B,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,he,le.width,le.height,ce.depth,0,Ae,B,le.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Te&&Re&&t.texStorage2D(i.TEXTURE_2D,vt,he,Ie[0].width,Ie[0].height);for(let Se=0,it=Ie.length;Se<it;Se++)le=Ie[Se],b.format!==Zn?Ae!==null?Te?rt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,le.width,le.height,Ae,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,he,le.width,le.height,0,le.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?rt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,le.width,le.height,Ae,B,le.data):t.texImage2D(i.TEXTURE_2D,Se,he,le.width,le.height,0,Ae,B,le.data)}else if(b.isDataArrayTexture)if(Te){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,vt,he,ce.width,ce.height,ce.depth),rt)if(b.layerUpdates.size>0){let Se=vh(ce.width,ce.height,b.format,b.type);for(let it of b.layerUpdates){let _t=ce.data.subarray(it*Se/ce.data.BYTES_PER_ELEMENT,(it+1)*Se/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ce.width,ce.height,1,Ae,B,_t)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ae,B,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,ce.width,ce.height,ce.depth,0,Ae,B,ce.data);else if(b.isData3DTexture)Te?(Re&&t.texStorage3D(i.TEXTURE_3D,vt,he,ce.width,ce.height,ce.depth),rt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ae,B,ce.data)):t.texImage3D(i.TEXTURE_3D,0,he,ce.width,ce.height,ce.depth,0,Ae,B,ce.data);else if(b.isFramebufferTexture){if(Re)if(Te)t.texStorage2D(i.TEXTURE_2D,vt,he,ce.width,ce.height);else{let Se=ce.width,it=ce.height;for(let _t=0;_t<vt;_t++)t.texImage2D(i.TEXTURE_2D,_t,he,Se,it,0,Ae,B,null),Se>>=1,it>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Se=i.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),ce.parentNode!==Se){Se.appendChild(ce),m.add(b),Se.onpaint=it=>{let _t=it.changedElements;for(let ze of m)_t.includes(ze.image)&&(ze.needsUpdate=!0)},Se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let _t=i.RGBA,ze=i.RGBA,Bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,_t,ze,Bt,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Te&&Re){let Se=lt(Ie[0]);t.texStorage2D(i.TEXTURE_2D,vt,he,Se.width,Se.height)}for(let Se=0,it=Ie.length;Se<it;Se++)le=Ie[Se],Te?rt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ae,B,le):t.texImage2D(i.TEXTURE_2D,Se,he,Ae,B,le);b.generateMipmaps=!1}else if(Te){if(Re){let Se=lt(ce);t.texStorage2D(i.TEXTURE_2D,vt,he,Se.width,Se.height)}rt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,B,ce)}else t.texImage2D(i.TEXTURE_2D,0,he,Ae,B,ce);I(b)&&b.mipmapsAutoUpdate===!0&&P(ve),Le.__version=we.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function We(D,b,Q){if(b.image.length!==6)return;let ve=mt(D,b),de=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Q);let we=n.get(de);if(de.version!==we.__version||ve===!0){t.activeTexture(i.TEXTURE0+Q);let Le=Ct.getPrimaries(Ct.workingColorSpace),oe=b.colorSpace===zi?null:Ct.getPrimaries(b.colorSpace),ce=b.colorSpace===zi||Le===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ae=b.isCompressedTexture||b.image[0].isCompressedTexture,B=b.image[0]&&b.image[0].isDataTexture,he=[];for(let ze=0;ze<6;ze++)!Ae&&!B?he[ze]=E(b.image[ze],!0,s.maxCubemapSize):he[ze]=B?b.image[ze].image:b.image[ze],he[ze]=ot(b,he[ze]);let le=he[0],Ie=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),Re=L(b.internalFormat,Ie,Te,b.normalized,b.colorSpace),rt=b.isVideoTexture!==!0,vt=we.__version===void 0||ve===!0,Se=de.dataReady,it=A(b,le);ut(i.TEXTURE_CUBE_MAP,b);let _t;if(b.isDepthTexture){if(Re=M(b.format===Bi,b.type),vt)if(rt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,le.width,le.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Re,le.width,le.height,0,Ie,Te,null)}else if(Ae){rt&&vt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Re,le.width,le.height);for(let ze=0;ze<6;ze++){_t=he[ze].mipmaps;for(let Bt=0;Bt<_t.length;Bt++){let rn=_t[Bt];b.format!==Zn?Ie!==null?rt?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Bt,0,0,rn.width,rn.height,Ie,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Bt,Re,rn.width,rn.height,0,rn.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Bt,0,0,rn.width,rn.height,Ie,Te,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Bt,Re,rn.width,rn.height,0,Ie,Te,rn.data)}}}else{if(_t=b.mipmaps,rt&&vt){_t.length>0&&it++;let ze=lt(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Re,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(B){rt?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,he[ze].width,he[ze].height,Ie,Te,he[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Re,he[ze].width,he[ze].height,0,Ie,Te,he[ze].data);for(let Bt=0;Bt<_t.length;Bt++){let ci=_t[Bt].image[ze].image;rt?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Bt+1,0,0,ci.width,ci.height,Ie,Te,ci.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Bt+1,Re,ci.width,ci.height,0,Ie,Te,ci.data)}}else{rt?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ie,Te,he[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Re,Ie,Te,he[ze]);for(let Bt=0;Bt<_t.length;Bt++){let rn=_t[Bt];rt?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Bt+1,0,0,Ie,Te,rn.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Bt+1,Re,Ie,Te,rn.image[ze])}}}I(b)&&b.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),we.__version=de.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Pe(D,b,Q,ve,de,we){let Le=r.convert(Q.format,Q.colorSpace),oe=r.convert(Q.type),ce=L(Q.internalFormat,Le,oe,Q.normalized,Q.colorSpace),Ae=n.get(b),B=n.get(Q);if(B.__renderTarget=b,!Ae.__hasExternalTextures){let he=Math.max(1,b.width>>we),le=Math.max(1,b.height>>we);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,we,ce,he,le,b.depth,0,Le,oe,null):t.texImage2D(de,we,ce,he,le,0,Le,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ue(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,de,B.__webglTexture,0,Ht(b)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,de,B.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(D,b,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){let ve=b.depthTexture,de=ve&&ve.isDepthTexture?ve.type:null,we=M(b.stencilBuffer,de),Le=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ue(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(b),we,b.width,b.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(b),we,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,we,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,D)}else{let ve=b.textures;for(let de=0;de<ve.length;de++){let we=ve[de],Le=r.convert(we.format,we.colorSpace),oe=r.convert(we.type),ce=L(we.internalFormat,Le,oe,we.normalized,we.colorSpace);Ue(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(b),ce,b.width,b.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(b),ce,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ce,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(D,b,Q){let ve=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(b.depthTexture);de.__renderTarget=b;let we=ve?b.depthTexture.image[0]:b.depthTexture.image;(!de.__webglTexture||we.width!==b.width||we.height!==b.height)&&(we.width=b.width,we.height=b.height,b.depthTexture.needsUpdate=!0),ve?Oe(b.depthTexture,0):Ne(b.depthTexture,0);let Le=de.__webglTexture,oe=Ht(b),ce=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Ae=b.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Li)Ue(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ce,Le,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ce,Le,0);else if(b.depthTexture.format===Bi)Ue(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ce,Le,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ce,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(D){let b=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){let ve=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ve){let de=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ve.removeEventListener("dispose",de)};ve.addEventListener("dispose",de),b.__depthDisposeCallback=de}b.__boundDepthTexture=ve}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(Q)for(let ve=0;ve<6;ve++)nt(b.__webglFramebuffer[ve],D,ve);else D.texture.mipmaps.length>0?nt(b.__webglFramebuffer[0],D,0):nt(b.__webglFramebuffer,D,0);else if(Q){b.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ve]),b.__webglDepthbuffer[ve]===void 0)b.__webglDepthbuffer[ve]=i.createRenderbuffer(),ft(b.__webglDepthbuffer[ve],D,!1);else{let de=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=b.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,we)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ft(b.__webglDepthbuffer,D,!1);else{let de=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(D,b,Q){let ve=n.get(D);b!==void 0&&Pe(ve.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&wt(D)}function Dt(D){let b=D.texture,Q=n.get(D),ve=n.get(b);D.addEventListener("dispose",Z),H(D);let de=D.textures,we=D.isWebGLCubeRenderTarget===!0,Le=de.length>1;if(Le||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=b.version,a.memory.textures++),we){Q.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps.length>0){Q.__webglFramebuffer[oe]=[];for(let ce=0;ce<b.mipmaps.length;ce++)Q.__webglFramebuffer[oe][ce]=i.createFramebuffer()}else Q.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Q.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)Q.__webglFramebuffer[oe]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Le)for(let oe=0,ce=de.length;oe<ce;oe++){let Ae=n.get(de[oe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Ue(D)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let oe=0;oe<de.length;oe++){let ce=de[oe];Q.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[oe]);let Ae=r.convert(ce.format,ce.colorSpace),B=r.convert(ce.type),he=L(ce.internalFormat,Ae,B,ce.normalized,ce.colorSpace,D.isXRRenderTarget===!0),le=Ht(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,he,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Q.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(Q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),ut(i.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)Pe(Q.__webglFramebuffer[oe][ce],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else Pe(Q.__webglFramebuffer[oe],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);I(b)?P(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let oe=0,ce=de.length;oe<ce;oe++){let Ae=de[oe],B=n.get(Ae),he=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(he=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,B.__webglTexture),ut(he,Ae),Pe(Q.__webglFramebuffer,D,Ae,i.COLOR_ATTACHMENT0+oe,he,0),I(Ae)&&P(he)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,ve.__webglTexture),ut(oe,b),b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)Pe(Q.__webglFramebuffer[ce],D,b,i.COLOR_ATTACHMENT0,oe,ce);else Pe(Q.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,oe,0);I(b)?P(oe):b.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&wt(D)}function V(D){let b=D.textures;for(let Q=0,ve=b.length;Q<ve;Q++){let de=b[Q];if(I(de)&&de.mipmapsAutoUpdate===!0){let we=N(D),Le=n.get(de).__webglTexture;t.bindTexture(we,Le),P(we),t.unbindTexture()}}}let nn=[];function gt(D){if(D.samples>0){if(Ue(D)===!1){let b=D.textures,Q=D.width,ve=D.height,de=i.COLOR_BUFFER_BIT,we=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(D),oe=b.length>1;if(oe)for(let Ae=0;Ae<b.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ae=0;Ae<b.length;Ae++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ae]);let B=n.get(b[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Q,ve,0,0,Q,ve,de,i.NEAREST),c===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+Ae),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&nn.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ae=0;Ae<b.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ae]);let B=n.get(b[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ht(D){return Math.min(s.maxSamples,D.samples)}function Ue(D){let b=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Kt(D){let b=a.render.frame;h.get(D)!==b&&(h.set(D,b),D.update())}function ot(D,b){let Q=D.colorSpace,ve=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==qr&&Q!==zi&&(Ct.getTransfer(Q)===Ot?(ve!==Zn||de!==kn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",Q)),b}function lt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(o.width=D.naturalWidth||D.width,o.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(o.width=D.displayWidth,o.height=D.displayHeight):(o.width=D.width,o.height=D.height),o}this.allocateTextureUnit=et,this.resetTextureUnits=W,this.getTextureUnits=me,this.setTextureUnits=ke,this.setTexture2D=Ne,this.setTexture2DArray=Xe,this.setTexture3D=st,this.setTextureCube=Oe,this.rebindTextures=At,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ue,this.dispose=ee}function xx(i,e){function t(n,s=zi){let r,a=Ct.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===th)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===Zn)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===xl)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===os)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===Pa||n===Ia||n===La||n===Da)if(a===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===bl||n===El||n===Tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Al||n===Rl||n===Cl||n===Pl||n===Na||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Al)return a===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Hl||n===kl||n===Gl||n===Vl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Yl||n===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return a===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===$l||n===Ua||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:vx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,m=null,f=null,u=null,g=null,T=typeof XRWebGLBinding<"u",x=new Dh,_={},E=t.getContextAttributes(),I=null,P=null,N=[],L=[],M=new fe,A=null,H=null,U=new Tn;U.viewport=new jt;let O=new Tn;O.viewport=new jt;let Z=[U,O],te=new cl,z=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Ne=N[re];return Ne===void 0&&(Ne=new ar,N[re]=Ne),Ne.getTargetRaySpace()},this.getControllerGrip=function(re){let Ne=N[re];return Ne===void 0&&(Ne=new ar,N[re]=Ne),Ne.getGripSpace()},this.getHand=function(re){let Ne=N[re];return Ne===void 0&&(Ne=new ar,N[re]=Ne),Ne.getHandSpace()};function ie(re){let Ne=L.indexOf(re.inputSource);if(Ne===-1)return;let Xe=N[Ne];Xe!==void 0&&(Xe.update(re.inputSource,re.frame,o||a),Xe.dispatchEvent({type:re.type,data:re.inputSource}))}function $(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",xe);for(let re=0;re<N.length;re++){let Ne=L[re];Ne!==null&&(L[re]=null,N[re].disconnect(Ne))}z=null,ee=null,x.reset();for(let re in _)delete _[re];if(e.setRenderTarget(I),u=null,f=null,m=null,s=null,P=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(M.width,M.height,!1),H!==null){let re=H.camera;re.fov=H.fov,re.zoom=H.zoom,re.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){l=re,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(re){o=re},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",$),s.addEventListener("inputsourceschange",xe),E.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(M),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xe=null,st=null,Oe=null;E.depth&&(Oe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Xe=E.stencil?Bi:Li,st=E.stencil?Ls:li);let at={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(at),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),P=new mn(f.textureWidth,f.textureHeight,{format:Zn,type:kn,depthTexture:new Ui(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,Xe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Xe={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Xe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),P=new mn(u.framebufferWidth,u.framebufferHeight,{format:Zn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function xe(re){for(let Ne=0;Ne<re.removed.length;Ne++){let Xe=re.removed[Ne],st=L.indexOf(Xe);st>=0&&(L[st]=null,N[st].disconnect(Xe))}for(let Ne=0;Ne<re.added.length;Ne++){let Xe=re.added[Ne],st=L.indexOf(Xe);if(st===-1){for(let at=0;at<N.length;at++)if(at>=L.length){L.push(Xe),st=at;break}else if(L[at]===null){L[at]=Xe,st=at;break}if(st===-1)break}let Oe=N[st];Oe&&Oe.connect(Xe)}}function J(re,Ne){Ne===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Ne.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Ne=re.near,Xe=re.far;x.texture!==null&&(x.depthNear>0&&(Ne=x.depthNear),x.depthFar>0&&(Xe=x.depthFar)),te.near=O.near=U.near=Ne,te.far=O.far=U.far=Xe,(z!==te.near||ee!==te.far)&&(s.updateRenderState({depthNear:te.near,depthFar:te.far}),z=te.near,ee=te.far),te.layers.mask=re.layers.mask|6,U.layers.mask=te.layers.mask&-5,O.layers.mask=te.layers.mask&-3;let st=re.parent,Oe=te.cameras;J(te,st);for(let at=0;at<Oe.length;at++)J(Oe[at],st);te.projectionMatrix.copy(U.projectionMatrix),te.projectionMatrixInverse.copy(U.projectionMatrixInverse),H===null&&re.isPerspectiveCamera&&(H={camera:re,fov:re.fov,zoom:re.zoom}),W(re,te,st)};function W(re,Ne,Xe){Xe===null?re.matrix.copy(Ne.matrixWorld):(re.matrix.copy(Xe.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ne.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ne.projectionMatrix),re.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=vs*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(re){c=re,f!==null&&(f.fixedFoveation=re),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=re)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(te)},this.getCameraTexture=function(re){return _[re]};let me=null;function ke(re,Ne){if(h=Ne.getViewerPose(o||a),g=Ne,h!==null){let Xe=h.views;u!==null&&(e.setRenderTargetFramebuffer(P,u.framebuffer),e.setRenderTarget(P));let st=!1;Xe.length!==te.cameras.length&&(te.cameras.length=0,st=!0);for(let tt=0;tt<Xe.length;tt++){let ut=Xe[tt],mt=null;if(u!==null)mt=u.getViewport(ut);else{let ye=m.getViewSubImage(f,ut);mt=ye.viewport,tt===0&&(e.setRenderTargetTextures(P,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(P))}let ue=Z[tt];ue===void 0&&(ue=new Tn,ue.layers.enable(tt),ue.viewport=new jt,Z[tt]=ue),ue.matrix.fromArray(ut.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ut.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(mt.x,mt.y,mt.width,mt.height),tt===0&&(te.matrix.copy(ue.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),st===!0&&te.cameras.push(ue)}let Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){m=n.getBinding();let tt=m.getDepthInformation(Xe[0]);tt&&tt.isValid&&tt.texture&&x.init(tt,s.renderState)}if(Oe&&Oe.includes("camera-access")&&T){e.state.unbindTexture(),m=n.getBinding();for(let tt=0;tt<Xe.length;tt++){let ut=Xe[tt].camera;if(ut){let mt=_[ut];mt||(mt=new sa,_[ut]=mt);let ue=m.getCameraImage(ut);mt.sourceTexture=ue}}}}for(let Xe=0;Xe<N.length;Xe++){let st=L[Xe],Oe=N[Xe];st!==null&&Oe!==void 0&&Oe.update(st,Ne,o||a)}me&&me(re,Ne),Ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ne}),g=null}let et=new Wd;et.setAnimationLoop(ke),this.setAnimationLoop=function(re){me=re},this.dispose=function(){}}},Mx=new Lt,ef=new pt;ef.set(-1,0,0,0,1,0,0,0,1);function Sx(i,e){function t(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,gh(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,E,I,P){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),m(x,_)):_.isMeshPhongMaterial?(r(x,_),h(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),f(x,_),_.isMeshPhysicalMaterial&&u(x,_,P)):_.isMeshMatcapMaterial?(r(x,_),g(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),T(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(a(x,_),_.isLineDashedMaterial&&l(x,_)):_.isPointsMaterial?c(x,_,E,I):_.isSpriteMaterial?o(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,t(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===dn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,t(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===dn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,t(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,t(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let E=e.get(_),I=E.envMap,P=E.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(P)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ef),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,x.aoMapTransform))}function a(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform))}function l(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function c(x,_,E,I){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*E,x.scale.value=I*.5,_.map&&(x.map.value=_.map,t(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function o(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function m(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function f(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function u(x,_,E){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===dn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=E.texture,x.transmissionSamplerSize.value.set(E.width,E.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,_){_.matcap&&(x.matcap.value=_.matcap)}function T(x,_){let E=e.get(_).light;x.referencePosition.value.setFromMatrixPosition(E.matrixWorld),x.nearDistance.value=E.shadow.camera.near,x.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bx(i,e,t,n){let s={},r={};function a(E,I){let P=I.program;n.uniformBlockBinding(E,P,s[E.id])}function l(E,I){let P=s[E.id];P===void 0&&(g(E),P=c(E),s[E.id]=P,E.addEventListener("dispose",x));let N=I.program;n.updateUBOMapping(E,N);let L=e.render.frame;r[E.id]!==L&&(o(E),r[E.id]=L)}function c(E){let I=i.createBuffer(),P=E.__size,N=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,P,N),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function o(E){let I=s[E.id],P=E.uniforms,N=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let L=0,M=P.length;L<M;L++){let A=P[L];if(Array.isArray(A))for(let H=0,U=A.length;H<U;H++)h(A[H],L,H,N);else h(A,L,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,I,P,N){if(f(E,I,P,N)===!0){let L=E.__offset,M=E.value;if(Array.isArray(M)){let A=0;for(let H=0;H<M.length;H++){let U=M[H],O=T(U,!0);m(U,E.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else m(M,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}function m(E,I,P){typeof E=="number"||typeof E=="boolean"?I[P]=E:E.isMatrix3?(I[P]=E.elements[0],I[P+1]=E.elements[1],I[P+2]=E.elements[2],I[P+3]=0,I[P+4]=E.elements[3],I[P+5]=E.elements[4],I[P+6]=E.elements[5],I[P+7]=0,I[P+8]=E.elements[6],I[P+9]=E.elements[7],I[P+10]=E.elements[8],I[P+11]=0):ArrayBuffer.isView(E)?I.set(E.subarray(0,I.length-P),P):E.toArray(I,P)}function f(E,I,P,N){let L=E.value,M=I+"_"+P;if(Array.isArray(L)){N[M]===void 0&&(N[M]=[]);let A=N[M],H=!1;for(let U=0;U<L.length;U++)u(L[U],A,U)===!0&&(H=!0);return H}return u(L,N,M)}function u(E,I,P){if(I[P]===void 0)return typeof E=="number"||typeof E=="boolean"?I[P]=E:ArrayBuffer.isView(E)?I[P]=E.slice():I[P]=E.clone(),!0;{let N=I[P];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return I[P]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(N.equals(E)===!1)return N.copy(E),!0}}return!1}function g(E){let I=E.uniforms,P=0,N=16;for(let M=0,A=I.length;M<A;M++){let H=Array.isArray(I[M])?I[M]:[I[M]];for(let U=0,O=H.length;U<O;U++){let Z=H[U],te=Array.isArray(Z.value)?Z.value:[Z.value],z=Array.isArray(I[M])||Array.isArray(Z.value),ee=P;for(let $=0,xe=te.length;$<xe;$++){let J=te[$],W=T(J,z),me=P%N,ke=me%W.boundary,et=me+ke;P+=ke,et!==0&&N-et<W.storage&&(P+=N-et),$===0&&(ee=P),P+=W.storage}let ie=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new ie((P-ee)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=ee}}let L=P%N;return L>0&&(P+=N-L),E.__size=P,E.__cache={},this}function T(E,I){let P={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(P.boundary=4,P.storage=4):E.isVector2?(P.boundary=8,P.storage=8):E.isVector3||E.isColor?(P.boundary=16,P.storage=12):E.isVector4?(P.boundary=16,P.storage=16):E.isMatrix3?(P.boundary=16,P.storage=48):E.isMatrix4?(P.boundary=16,P.storage=64):E.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(P.boundary=16,P.storage=E.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",E),I===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function x(E){let I=E.target;I.removeEventListener("dispose",x),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function _(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:l,dispose:_}}var Ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Tx(){return vi===null&&(vi=new Ss(Ex,16,16,os,An),vi.name="DFG_LUT",vi.minFilter=Un,vi.magFilter=Un,vi.wrapS=fi,vi.wrapT=fi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var nc=class{constructor(e={}){let{canvas:t=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:u=kn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let T=u,x=new Set([Ml,yl,vl]),_=new Set([kn,li,yr,Ls,gl,_l]),E=new Uint32Array(4),I=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[]},N=null,L=null,M=[],A=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,O=!1,Z=null,te=null,z=null,ee=null;this._outputColorSpace=Nn;let ie=0,$=0,xe=null,J=-1,W=null,me=new jt,ke=new jt,et=null,re=new je(0),Ne=0,Xe=t.width,st=t.height,Oe=1,at=null,Tt=null,tt=new jt(0,0,Xe,st),ut=new jt(0,0,Xe,st),mt=!1,ue=new Qi,ye=new Wo,Me=!1,We=!1,Pe=new Lt,ft=new k,nt=new jt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Dt(){return xe===null?Oe:1}let V=n;function nn(w,G){return t.getContext(w,G)}let gt,Ht,Ue,Kt,ot,lt,D,b,Q,ve,de,we,Le,oe,ce,Ae,B,he,le,Ie,Te,Re,rt;try{let w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",_t,!1),t.addEventListener("webglcontextcreationerror",ze,!1),V===null){let G="webgl2";if(V=nn(G,w),V===null)throw nn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(w){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),ht("WebGLRenderer: "+w.message),w}function vt(){gt=new Fg(V),gt.init(),Te=new xx(V,gt),Ht=new Tg(V,gt,e,Te),Ue=new gx(V,gt),Ht.reversedDepthBuffer&&f&&Ue.buffers.depth.setReversed(!0),te=V.createFramebuffer(),z=V.createFramebuffer(),ee=V.createFramebuffer(),Kt=new zg(V),ot=new nx,lt=new _x(V,gt,Ue,ot,Ht,Te,Kt),D=new Ug(U),b=new kp(V),Re=new bg(V,b),Q=new Og(V,b,Kt,Re),ve=new kg(V,Q,b,Re,Kt),he=new Hg(V,Ht,lt),ce=new wg(ot),de=new tx(U,D,gt,Ht,Re,ce),we=new Sx(U,ot),Le=new sx,oe=new hx(gt),B=new Sg(U,D,Ue,ve,g,c),Ae=new mx(U,ve,Ht),rt=new bx(V,Kt,Ht,Ue),le=new Eg(V,gt,Kt),Ie=new Bg(V,gt,Kt),Kt.programs=de.programs,U.capabilities=Ht,U.extensions=gt,U.properties=ot,U.renderLists=Le,U.shadowMap=Ae,U.state=Ue,U.info=Kt}T!==kn&&(H=new Vg(T,t.width,t.height,l,s,r));let Se=new Nh(U,V);this.xr=Se,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Oe},this.setPixelRatio=function(w){w!==void 0&&(Oe=w,this.setSize(Xe,st,!1))},this.getSize=function(w){return w.set(Xe,st)},this.setSize=function(w,G,ne=!0){if(Se.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=w,st=G,t.width=Math.floor(w*Oe),t.height=Math.floor(G*Oe),ne===!0&&(t.style.width=w+"px",t.style.height=G+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(Xe*Oe,st*Oe).floor()},this.setDrawingBufferSize=function(w,G,ne){Xe=w,st=G,Oe=ne,t.width=Math.floor(w*ne),t.height=Math.floor(G*ne),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(T===kn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(me)},this.getViewport=function(w){return w.copy(tt)},this.setViewport=function(w,G,ne,K){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,G,ne,K),Ue.viewport(me.copy(tt).multiplyScalar(Dt()).round())},this.getScissor=function(w){return w.copy(ut)},this.setScissor=function(w,G,ne,K){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,G,ne,K),Ue.scissor(ke.copy(ut).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(w){Ue.setScissorTest(mt=w)},this.setOpaqueSort=function(w){at=w},this.setTransparentSort=function(w){Tt=w},this.getClearColor=function(w){return w.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,ne=!0){let K=0;if(w){let j=!1;if(xe!==null){let De=xe.texture.format;j=x.has(De)}if(j){let De=xe.texture.type,Ze=_.has(De),Ce=B.getClearColor(),Be=B.getClearAlpha(),Qe=Ce.r,dt=Ce.g,Mt=Ce.b;Ze?(E[0]=Qe,E[1]=dt,E[2]=Mt,E[3]=Be,V.clearBufferuiv(V.COLOR,0,E)):(I[0]=Qe,I[1]=dt,I[2]=Mt,I[3]=Be,V.clearBufferiv(V.COLOR,0,I))}else K|=V.COLOR_BUFFER_BIT}G&&(K|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),Z=w},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),B.dispose(),Le.dispose(),oe.dispose(),lt.dispose(),ot.dispose(),D.dispose(),ve.dispose(),Q.dispose(),Re.dispose(),rt.dispose(),de.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Xa),Se.removeEventListener("sessionend",Ns),Mi.stop()};function it(w){w.preventDefault(),Jr("WebGLRenderer: Context Lost."),O=!0}function _t(){Jr("WebGLRenderer: Context Restored."),O=!1;let w=Kt.autoReset,G=Ae.enabled,ne=Ae.autoUpdate,K=Ae.needsUpdate,j=Ae.type;vt(),Kt.autoReset=w,Ae.enabled=G,Ae.autoUpdate=ne,Ae.needsUpdate=K,Ae.type=j}function ze(w){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Bt(w){let G=w.target;G.removeEventListener("dispose",Bt),rn(G)}function rn(w){ci(w),ot.remove(w)}function ci(w){let G=ot.get(w).programs;G!==void 0&&(G.forEach(function(ne){de.releaseProgram(ne)}),w.isShaderMaterial&&de.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,ne,K,j,De){G===null&&(G=wt);let Ze=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ce=hc(w,G,ne,K,j);Ue.setMaterial(K,Ze);let Be=ne.index,Qe=1;if(K.wireframe===!0){if(Be=Q.getWireframeAttribute(ne),Be===void 0)return;Qe=2}let dt=ne.drawRange,Mt=ne.attributes.position,Je=dt.start*Qe,Rt=(dt.start+dt.count)*Qe;De!==null&&(Je=Math.max(Je,De.start*Qe),Rt=Math.min(Rt,(De.start+De.count)*Qe)),Be!==null?(Je=Math.max(Je,0),Rt=Math.min(Rt,Be.count)):Mt!=null&&(Je=Math.max(Je,0),Rt=Math.min(Rt,Mt.count));let sn=Rt-Je;if(sn<0||sn===1/0)return;Re.setup(j,K,Ce,ne,Be);let Vt,kt=le;if(Be!==null&&(Vt=b.get(Be),kt=Ie,kt.setIndex(Vt)),j.isMesh)K.wireframe===!0?(Ue.setLineWidth(K.wireframeLinewidth*Dt()),kt.setMode(V.LINES)):kt.setMode(V.TRIANGLES);else if(j.isLine){let xn=K.linewidth;xn===void 0&&(xn=1),Ue.setLineWidth(xn*Dt()),j.isLineSegments?kt.setMode(V.LINES):j.isLineLoop?kt.setMode(V.LINE_LOOP):kt.setMode(V.LINE_STRIP)}else j.isPoints?kt.setMode(V.POINTS):j.isSprite&&kt.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))kt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let xn=j._multiDrawStarts,$e=j._multiDrawCounts,bn=j._multiDrawCount,Ut=Be?b.get(Be).bytesPerElement:1,Si=ot.get(K).currentProgram.getUniforms();for(let vn=0;vn<bn;vn++)Si.setValue(V,"_gl_DrawID",vn),kt.render(xn[vn]/Ut,$e[vn])}else if(j.isInstancedMesh)kt.renderInstances(Je,sn,j.count);else if(ne.isInstancedBufferGeometry){let xn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,$e=Math.min(ne.instanceCount,xn);kt.renderInstances(Je,sn,$e)}else kt.render(Je,sn)};function Gi(w,G,ne,K){Z!==null&&w.isNodeMaterial&&Z.setObject(K,w),Me===!0&&ce.setState(w,ne,!1),w.transparent===!0&&w.side===wn&&w.forceSinglePass===!1?(w.side=dn,w.needsUpdate=!0,Wi(w,G,K),w.side=rs,w.needsUpdate=!0,Wi(w,G,K),w.side=wn):Wi(w,G,K)}this.compile=function(w,G,ne=null){ne===null&&(ne=w),Z!==null&&Z.renderStart(w,G,ne),L=oe.get(ne),L.init(G),A.push(L),ne.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(L.pushLight(j),j.castShadow&&L.pushShadow(j))}),w!==ne&&w.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(L.pushLight(j),j.castShadow&&L.pushShadow(j))}),L.setupLights(),Z!==null&&Z.updateLights(L.state.lightsArray),We=this.localClippingEnabled,Me=ce.init(this.clippingPlanes,We),Me===!0&&ce.setGlobalState(this.clippingPlanes,G),Z!==null&&Ae.render(L.state.shadowsArray,ne,G);let K=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let De=j.material;if(De)if(Array.isArray(De))for(let Ze=0;Ze<De.length;Ze++){let Ce=De[Ze];Gi(Ce,ne,G,j),K.add(Ce)}else Gi(De,ne,G,j),K.add(De)}),L=A.pop(),Z!==null&&Z.renderEnd(),K},this.compileAsync=function(w,G,ne=null){let K=this.compile(w,G,ne);return new Promise(j=>{function De(){if(K.forEach(function(Ze){let Be=ot.get(Ze).currentProgram;(Be===void 0||Be.isReady())&&K.delete(Ze)}),K.size===0){j(w);return}setTimeout(De,10)}gt.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Rr=null;function Wa(w){Rr&&Rr(w)}function Xa(){Mi.stop()}function Ns(){Mi.start()}let Mi=new Wd;Mi.setAnimationLoop(Wa),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(w){Rr=w,Se.setAnimationLoop(w),w===null?Mi.stop():Mi.start()},Se.addEventListener("sessionstart",Xa),Se.addEventListener("sessionend",Ns),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;Z!==null&&Z.renderStart(w,G);let ne=Se.enabled===!0&&Se.isPresenting===!0,K=H!==null&&(xe===null||ne)&&H.begin(U,xe);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(G),G=Se.getCamera()),w.isScene===!0&&w.onBeforeRender(U,w,G,xe),L=oe.get(w,A.length),L.init(G),L.state.textureUnits=lt.getTextureUnits(),A.push(L),Pe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ye.setFromArrayCamera(G):ue.setFromProjectionMatrix(Pe,Kn,G.reversedDepth),We=this.localClippingEnabled,Me=ce.init(this.clippingPlanes,We),N=Le.get(w,M.length),N.init(),M.push(N),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let Ze=U.xr.getDepthSensingMesh();Ze!==null&&Cr(Ze,G,-1/0,U.sortObjects)}Cr(w,G,0,U.sortObjects),N.finish(),Z!==null&&Z.updateLights(L.state.lightsArray),U.sortObjects===!0&&N.sort(at,Tt),At=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,At&&B.addToRenderList(N,w),this.info.autoReset===!0&&this.info.reset(),Me===!0&&ce.beginShadows();let j=L.state.shadowsArray;if(Ae.render(j,w,G),Me===!0&&ce.endShadows(),(K&&H.hasRenderPass())===!1){let Ze=N.opaque,Ce=N.transmissive;if(L.setupLights(),G.isArrayCamera){let Be=G.cameras;if(Ce.length>0)for(let Qe=0,dt=Be.length;Qe<dt;Qe++){let Mt=Be[Qe];Ya(Ze,Ce,w,Mt)}At&&B.render(w);for(let Qe=0,dt=Be.length;Qe<dt;Qe++){let Mt=Be[Qe];qa(N,w,Mt,Mt.viewport)}}else Ce.length>0&&Ya(Ze,Ce,w,G),At&&B.render(w),qa(N,w,G)}xe!==null&&$===0&&(lt.updateMultisampleRenderTarget(xe),lt.updateRenderTargetMipmap(xe)),K&&H.end(U),w.isScene===!0&&w.onAfterRender(U,w,G),Re.resetDefaultState(),J=-1,W=null,A.pop(),A.length>0?(L=A[A.length-1],lt.setTextureUnits(L.state.textureUnits),Me===!0&&ce.setGlobalState(U.clippingPlanes,L.state.camera)):L=null,M.pop(),M.length>0?N=M[M.length-1]:N=null,Z!==null&&Z.renderEnd()};function Cr(w,G,ne,K){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)ne=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)L.pushLight(w),w.castShadow&&L.pushShadow(w);else if(w.isSprite){let Ze=G.isArrayCamera?ye:ue;if(!w.frustumCulled||w.intersectsFrustum(Ze)){K&&nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Pe);let Ce=ve.update(w),Be=w.material;Be.visible&&N.push(w,Ce,Be,ne,nt.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let Ze=G.isArrayCamera?ye:ue;if(!w.frustumCulled||w.intersectsFrustum(Ze)){let Ce=ve.update(w),Be=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),nt.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),nt.copy(Ce.boundingSphere.center)),nt.applyMatrix4(w.matrixWorld).applyMatrix4(Pe)),Array.isArray(Be)){let Qe=Ce.groups;for(let dt=0,Mt=Qe.length;dt<Mt;dt++){let Je=Qe[dt],Rt=Be[Je.materialIndex];Rt&&Rt.visible&&N.push(w,Ce,Rt,ne,nt.z,Je,G)}}else Be.visible&&N.push(w,Ce,Be,ne,nt.z,null,G)}}}let De=w.children;for(let Ze=0,Ce=De.length;Ze<Ce;Ze++)Cr(De[Ze],G,ne,K)}function qa(w,G,ne,K){let{opaque:j,transmissive:De,transparent:Ze}=w;L.setupLightsView(ne),Me===!0&&ce.setGlobalState(U.clippingPlanes,ne),K&&Ue.viewport(me.copy(K)),j.length>0&&Vi(j,G,ne),De.length>0&&Vi(De,G,ne),Ze.length>0&&Vi(Ze,G,ne),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Ya(w,G,ne,K){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[K.id]===void 0){let Je=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[K.id]=new mn(1,1,{generateMipmaps:!0,type:Je?An:kn,minFilter:Oi,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let De=L.state.transmissionRenderTarget[K.id],Ze=K.viewport||me;De.setSize(Ze.z*U.transmissionResolutionScale,Ze.w*U.transmissionResolutionScale);let Ce=U.getRenderTarget(),Be=U.getActiveCubeFace(),Qe=U.getActiveMipmapLevel();U.setRenderTarget(De),U.getClearColor(re),Ne=U.getClearAlpha(),Ne<1&&U.setClearColor(16777215,.5),U.clear(),At&&B.render(ne);let dt=U.toneMapping;U.toneMapping=xi;let Mt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),L.setupLightsView(K),Me===!0&&ce.setGlobalState(U.clippingPlanes,K),Vi(w,ne,K),lt.updateMultisampleRenderTarget(De),lt.updateRenderTargetMipmap(De),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Rt=0,sn=G.length;Rt<sn;Rt++){let Vt=G[Rt],{object:kt,geometry:xn,material:$e,group:bn}=Vt;if($e.side===wn&&kt.layers.test(K.layers)){let Ut=$e.side;$e.side=dn,$e.needsUpdate=!0,Za(kt,ne,K,xn,$e,bn),$e.side=Ut,$e.needsUpdate=!0,Je=!0}}Je===!0&&(lt.updateMultisampleRenderTarget(De),lt.updateRenderTargetMipmap(De))}U.setRenderTarget(Ce,Be,Qe),U.setClearColor(re,Ne),Mt!==void 0&&(K.viewport=Mt),U.toneMapping=dt}function Vi(w,G,ne){let K=G.isScene===!0?G.overrideMaterial:null;for(let j=0,De=w.length;j<De;j++){let Ze=w[j],{object:Ce,geometry:Be,group:Qe}=Ze,dt=Ze.material;dt.allowOverride===!0&&K!==null&&(dt=K),Ce.layers.test(ne.layers)&&Za(Ce,G,ne,Be,dt,Qe)}}function Za(w,G,ne,K,j,De){Z!==null&&j.isNodeMaterial&&Z.setObject(w,j),w.onBeforeRender(U,G,ne,K,j,De),w.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(U,G,ne,K,w,De),j.transparent===!0&&j.side===wn&&j.forceSinglePass===!1?(j.side=dn,j.needsUpdate=!0,U.renderBufferDirect(ne,G,K,j,w,De),j.side=rs,j.needsUpdate=!0,U.renderBufferDirect(ne,G,K,j,w,De),j.side=wn):U.renderBufferDirect(ne,G,K,j,w,De),w.onAfterRender(U,G,ne,K,j,De)}function Ja(w){let G=0;for(let ne of w)ne.texture!==null&&G++;return G}function Wi(w,G,ne){G.isScene!==!0&&(G=wt);let K=ot.get(w),j=L.state.lights,De=L.state.shadowsArray,Ze=j.state.version,Ce=de.getParameters(w,j.state,De,G,ne,L.state.lightProbeGridArray),Be=de.getProgramCacheKey(Ce),Qe=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;let dt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=D.get(w.envMap||K.environment,dt),K.envMapRotation=K.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Qe===void 0&&(w.addEventListener("dispose",Bt),Qe=new Map,K.programs=Qe,K.programVariants=new Map);let Mt=Qe.get(Be);if(Mt!==void 0){if(K.currentProgram===Mt&&K.lightsStateVersion===Ze)return Qa(w,Ce),Mt}else Ce.uniforms=de.getUniforms(w),Z!==null&&w.isNodeMaterial&&Z.build(w,ne,Ce),w.onBeforeCompile(Ce,U),Mt=de.acquireProgram(Ce,Be),Qe.set(Be,Mt),K.uniforms=Ce.uniforms;let Je=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Je.clippingPlanes=ce.uniform),Qa(w,Ce),K.needsLights=hi(w),K.lightsStateVersion=Ze,K.needsLights&&(Je.ambientLightColor.value=j.state.ambient,Je.lightProbe.value=j.state.probe,Je.sunLights.value=j.state.sun,Je.sunLightShadows.value=j.state.sunShadow,Je.directionalLights.value=j.state.directional,Je.directionalLightShadows.value=j.state.directionalShadow,Je.spotLights.value=j.state.spot,Je.spotLightShadows.value=j.state.spotShadow,Je.rectAreaLights.value=j.state.rectArea,Je.ltc_1.value=j.state.rectAreaLTC1,Je.ltc_2.value=j.state.rectAreaLTC2,Je.pointLights.value=j.state.point,Je.pointLightShadows.value=j.state.pointShadow,Je.hemisphereLights.value=j.state.hemi,Je.sunShadowMatrix.value=j.state.sunShadowMatrix,Je.sunShadowCascade.value=j.state.sunShadowCascade,Je.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Je.spotLightMatrix.value=j.state.spotLightMatrix,Je.spotLightMap.value=j.state.spotLightMap,Je.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=Ja(L.state.lightProbeGridArray),K.currentProgram=Mt,K.uniformsList=null,Mt}function $a(w,G,ne,K,j){let De=ot.get(w),Ze=De.currentProgram.id+","+K+","+j,Ce=De.programVariants.get(Ze);return Ce===void 0?(Ce=Wi(w,G,ne),De.programVariants.set(Ze,Ce)):(De.currentProgram=Ce,De.uniformsList=null,De.outputColorSpace=K,De.toneMapping=j),Ce}function Ka(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=Mr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Qa(w,G){let ne=ot.get(w);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function hc(w,G,ne,K,j){G.isScene!==!0&&(G=wt),lt.resetTextureUnits();let De=G.fog,Ze=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,Ce=xe===null?U.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Ct.workingColorSpace,Be=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Qe=D.get(K.envMap||Ze,Be),dt=K.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Mt=!!ne.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Je=!!ne.morphAttributes.position,Rt=!!ne.morphAttributes.normal,sn=!!ne.morphAttributes.color,Vt=xi;K.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Vt=U.toneMapping);let kt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,xn=kt!==void 0?kt.length:0,$e=ot.get(K),bn=L.state.lights;if(Me===!0&&(We===!0||w!==W)){let Wt=w===W&&K.id===J;ce.setState(K,w,Wt)}let Ut=!1,Si=!1;K.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==bn.state.version||j.isBatchedMesh&&$e.batching===!1||!j.isBatchedMesh&&$e.batching===!0||j.isBatchedMesh&&$e.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&$e.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&$e.instancing===!1||!j.isInstancedMesh&&$e.instancing===!0||j.isSkinnedMesh&&$e.skinning===!1||!j.isSkinnedMesh&&$e.skinning===!0||j.isInstancedMesh&&$e.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&$e.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&$e.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&$e.instancingMorph===!1&&j.morphTexture!==null||$e.envMap!==Qe||K.fog===!0&&$e.fog!==De||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ce.numPlanes||$e.numIntersection!==ce.numIntersection)||$e.vertexAlphas!==dt||$e.vertexTangents!==Mt||$e.morphTargets!==Je||$e.morphNormals!==Rt||$e.morphColors!==sn||$e.morphTargetsCount!==xn||$e.numLightProbeGrids!==Ja(L.state.lightProbeGridArray)?Ut=!0:($e.outputColorSpace!==Ce||$e.toneMapping!==Vt)&&(Si=!0):(Ut=!0,$e.__version=K.version);let vn=$e.currentProgram;(Ut===!0||Si===!0)&&(vn=Si===!0?$a(K,G,j,Ce,Vt):Wi(K,G,j),Z&&K.isNodeMaterial&&Z.onUpdateProgram(K,vn,$e));let us=!1,bi=!1,Ei=!1,Pt=vn.getUniforms(),Yt=$e.uniforms;if(Ue.useProgram(vn.program)&&(us=!0,bi=!0,Ei=!0),K.id!==J&&(J=K.id,bi=!0),us||W!==w){Ue.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Pt.setValue(V,"projectionMatrix",w.projectionMatrix),Pt.setValue(V,"viewMatrix",w.matrixWorldInverse);let on=Pt.map.cameraPosition;on!==void 0&&on.setValue(V,ft.setFromMatrixPosition(w.matrixWorld)),Ht.logarithmicDepthBuffer&&Pt.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Pt.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,bi=!0,Ei=!0)}if($e.needsLights&&(bn.state.sunShadowMap.length>0&&Pt.setValue(V,"sunShadowMap",bn.state.sunShadowMap,lt),bn.state.directionalShadowMap.length>0&&Pt.setValue(V,"directionalShadowMap",bn.state.directionalShadowMap,lt),bn.state.spotShadowMap.length>0&&Pt.setValue(V,"spotShadowMap",bn.state.spotShadowMap,lt),bn.state.pointShadowMap.length>0&&Pt.setValue(V,"pointShadowMap",bn.state.pointShadowMap,lt)),j.isSkinnedMesh){Pt.setOptional(V,j,"bindMatrix"),Pt.setOptional(V,j,"bindMatrixInverse");let Wt=j.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Pt.setValue(V,"boneTexture",Wt.boneTexture,lt))}j.isBatchedMesh&&(Pt.setOptional(V,j,"batchingTexture"),Pt.setValue(V,"batchingTexture",j._matricesTexture,lt),Pt.setOptional(V,j,"batchingIdTexture"),Pt.setValue(V,"batchingIdTexture",j._indirectTexture,lt),Pt.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&Pt.setValue(V,"batchingColorTexture",j._colorsTexture,lt));let Ln=ne.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&he.update(j,ne,vn),(bi||$e.receiveShadow!==j.receiveShadow)&&($e.receiveShadow=j.receiveShadow,Pt.setValue(V,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(Yt.envMapIntensity.value=G.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Tx()),bi){if(Pt.setValue(V,"toneMappingExposure",U.toneMappingExposure),$e.needsLights&&On(Yt,Ei),De&&K.fog===!0&&we.refreshFogUniforms(Yt,De),we.refreshMaterialUniforms(Yt,K,Oe,st,L.state.transmissionRenderTarget[w.id]),$e.needsLights&&$e.numLightProbeGrids>0){let Wt=P,on=0;for(let ni of L.state.lightProbeGridArray)ni.texture!==null&&(Wt.textures[on]=ni.texture,Wt.min[on]=ni.boundingBox.min,Wt.max[on]=ni.boundingBox.max,Wt.resolution[on]=ni.resolution,on++);for(let ni in Wt)Wt[ni].length=on;Yt.probesSH.value=Wt.textures,Yt.probesMin.value=Wt.min,Yt.probesMax.value=Wt.max,Yt.probesResolution.value=Wt.resolution}Mr.upload(V,Ka($e),Yt,lt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Mr.upload(V,Ka($e),Yt,lt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Pt.setValue(V,"center",j.center),Pt.setValue(V,"modelViewMatrix",j.modelViewMatrix),Pt.setValue(V,"normalMatrix",j.normalMatrix),Pt.setValue(V,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Wt=K.uniformsGroups;for(let on=0,ni=Wt.length;on<ni;on++){let Xi=Wt[on];rt.update(Xi,vn),rt.bind(Xi,vn)}}return vn}function On(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function hi(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return xe},this.setRenderTargetTextures=function(w,G,ne){let K=ot.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ot.get(w.texture).__webglTexture=G,ot.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ne,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let ne=ot.get(w);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,ne=0){xe=w,ie=G,$=ne;let K=null,j=!1,De=!1;if(w){let Ce=ot.get(w);if(Ce.__useDefaultFramebuffer!==void 0){Ue.bindFramebuffer(V.FRAMEBUFFER,Ce.__webglFramebuffer),me.copy(w.viewport),ke.copy(w.scissor),et=w.scissorTest,Ue.viewport(me),Ue.scissor(ke),Ue.setScissorTest(et),J=-1;return}else if(Ce.__webglFramebuffer===void 0)lt.setupRenderTarget(w);else if(Ce.__hasExternalTextures)lt.rebindTextures(w,ot.get(w.texture).__webglTexture,ot.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let dt=w.depthTexture;if(Ce.__boundDepthTexture!==dt){if(dt!==null&&ot.has(dt)&&(w.width!==dt.image.width||w.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(De=!0);let Qe=ot.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Qe[G])?K=Qe[G][ne]:K=Qe[G],j=!0):w.samples>0&&lt.useMultisampledRTT(w)===!1?K=ot.get(w).__webglMultisampledFramebuffer:Array.isArray(Qe)?K=Qe[ne]:K=Qe,me.copy(w.viewport),ke.copy(w.scissor),et=w.scissorTest}else me.copy(tt).multiplyScalar(Oe).floor(),ke.copy(ut).multiplyScalar(Oe).floor(),et=mt;if(ne!==0&&(K=te),Ue.bindFramebuffer(V.FRAMEBUFFER,K)&&Ue.drawBuffers(w,K),Ue.viewport(me),Ue.scissor(ke),Ue.setScissorTest(et),j){let Ce=ot.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ce.__webglTexture,ne)}else if(De){let Ce=G;for(let Be=0;Be<w.textures.length;Be++){let Qe=ot.get(w.textures[Be]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Be,Qe.__webglTexture,ne,Ce)}}else if(w!==null&&ne!==0){let Ce=ot.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ce.__webglTexture,ne)}J=-1};function hs(w){let G=ot.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=Ht.textureFormatReadable(w.format),G.__typeReadable=Ht.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,ne,K,j,De,Ze,Ce=0){if(!(w&&w.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ze!==void 0&&(Be=Be[Ze],Array.isArray(Be)&&(Be=Be[0])),Be){Ue.bindFramebuffer(V.FRAMEBUFFER,Be);try{let Qe=w.textures[Ce],dt=Qe.format,Mt=Qe.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ce);let Je=hs(Qe);if(Je.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-K&&ne>=0&&ne<=w.height-j&&V.readPixels(G,ne,K,j,Te.convert(dt),Te.convert(Mt),De)}finally{let Qe=xe!==null?ot.get(xe).__webglFramebuffer:null;Ue.bindFramebuffer(V.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(w,G,ne,K,j,De,Ze,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ze!==void 0&&(Be=Be[Ze],Array.isArray(Be)&&(Be=Be[0])),Be)if(G>=0&&G<=w.width-K&&ne>=0&&ne<=w.height-j){Ue.bindFramebuffer(V.FRAMEBUFFER,Be);let Qe=w.textures[Ce],dt=Qe.format,Mt=Qe.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ce);let Je=hs(Qe);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Rt),V.bufferData(V.PIXEL_PACK_BUFFER,De.byteLength,V.STREAM_READ),V.readPixels(G,ne,K,j,Te.convert(dt),Te.convert(Mt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let sn=xe!==null?ot.get(xe).__webglFramebuffer:null;Ue.bindFramebuffer(V.FRAMEBUFFER,sn);let Vt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await fd(V,Vt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Rt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,De),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Rt),V.deleteSync(Vt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,ne=0){let K=Math.pow(2,-ne),j=Math.floor(w.image.width*K),De=Math.floor(w.image.height*K),Ze=G!==null?G.x:0,Ce=G!==null?G.y:0;lt.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,ne,0,0,Ze,Ce,j,De),Ue.unbindTexture()},this.copyTextureToTexture=function(w,G,ne=null,K=null,j=0,De=0){let Ze,Ce,Be,Qe,dt,Mt,Je,Rt,sn,Vt=w.isCompressedTexture?w.mipmaps[De]:w.image;if(ne!==null)Ze=ne.max.x-ne.min.x,Ce=ne.max.y-ne.min.y,Be=ne.isBox3?ne.max.z-ne.min.z:1,Qe=ne.min.x,dt=ne.min.y,Mt=ne.isBox3?ne.min.z:0;else{let Pt=Math.pow(2,-j);Ze=Math.floor(Vt.width*Pt),Ce=Math.floor(Vt.height*Pt),w.isDataArrayTexture?Be=Vt.depth:w.isData3DTexture?Be=Math.floor(Vt.depth*Pt):Be=1,Qe=0,dt=0,Mt=0}K!==null?(Je=K.x,Rt=K.y,sn=K.z):(Je=0,Rt=0,sn=0);let kt=Te.convert(G.format),xn=Te.convert(G.type),$e;G.isData3DTexture?(lt.setTexture3D(G,0),$e=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(lt.setTexture2DArray(G,0),$e=V.TEXTURE_2D_ARRAY):(lt.setTexture2D(G,0),$e=V.TEXTURE_2D),Ue.activeTexture(V.TEXTURE0),Ue.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),Ue.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ue.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let bn=Ue.getParameter(V.UNPACK_ROW_LENGTH),Ut=Ue.getParameter(V.UNPACK_IMAGE_HEIGHT),Si=Ue.getParameter(V.UNPACK_SKIP_PIXELS),vn=Ue.getParameter(V.UNPACK_SKIP_ROWS),us=Ue.getParameter(V.UNPACK_SKIP_IMAGES);Ue.pixelStorei(V.UNPACK_ROW_LENGTH,Vt.width),Ue.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Vt.height),Ue.pixelStorei(V.UNPACK_SKIP_PIXELS,Qe),Ue.pixelStorei(V.UNPACK_SKIP_ROWS,dt),Ue.pixelStorei(V.UNPACK_SKIP_IMAGES,Mt);let bi=w.isDataArrayTexture||w.isData3DTexture,Ei=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let Pt=ot.get(w),Yt=ot.get(G),Ln=ot.get(Pt.__renderTarget),Wt=ot.get(Yt.__renderTarget);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let on=0;on<Be;on++)bi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ot.get(w).__webglTexture,j,Mt+on),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ot.get(G).__webglTexture,De,sn+on)),V.blitFramebuffer(Qe,dt,Qe+Ze,dt+Ce,Je,Rt,Je+Ze,Rt+Ce,V.DEPTH_BUFFER_BIT,V.NEAREST);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||w.isRenderTargetTexture||ot.has(w)){let Pt=ot.get(w),Yt=ot.get(G);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,z),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,ee);for(let Ln=0;Ln<Be;Ln++)bi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.__webglTexture,j,Mt+Ln):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,j),Ei?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.__webglTexture,De,sn+Ln):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Yt.__webglTexture,De),j!==0?V.blitFramebuffer(Qe,dt,Qe+Ze,dt+Ce,Je,Rt,Je+Ze,Rt+Ce,V.COLOR_BUFFER_BIT,V.NEAREST):Ei?V.copyTexSubImage3D($e,De,Je,Rt,sn+Ln,Qe,dt,Ze,Ce):V.copyTexSubImage2D($e,De,Je,Rt,Qe,dt,Ze,Ce);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ei?w.isDataTexture||w.isData3DTexture?V.texSubImage3D($e,De,Je,Rt,sn,Ze,Ce,Be,kt,xn,Vt.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D($e,De,Je,Rt,sn,Ze,Ce,Be,kt,Vt.data):V.texSubImage3D($e,De,Je,Rt,sn,Ze,Ce,Be,kt,xn,Vt):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,De,Je,Rt,Ze,Ce,kt,xn,Vt.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,De,Je,Rt,Vt.width,Vt.height,kt,Vt.data):V.texSubImage2D(V.TEXTURE_2D,De,Je,Rt,Ze,Ce,kt,xn,Vt);Ue.pixelStorei(V.UNPACK_ROW_LENGTH,bn),Ue.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ut),Ue.pixelStorei(V.UNPACK_SKIP_PIXELS,Si),Ue.pixelStorei(V.UNPACK_SKIP_ROWS,vn),Ue.pixelStorei(V.UNPACK_SKIP_IMAGES,us),De===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap($e),Ue.unbindTexture()},this.initRenderTarget=function(w){ot.get(w).__webglFramebuffer===void 0&&lt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?lt.setTextureCube(w,0):w.isData3DTexture?lt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?lt.setTexture2DArray(w,0):lt.setTexture2D(w,0),Ue.unbindTexture()},this.resetState=function(){ie=0,$=0,xe=null,Ue.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var Er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Jn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ax=new gr(-1,1,1,-1,0,1),Uh=class extends $t{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}},Rx=new Uh,ls=class{constructor(e){this._mesh=new ge(Rx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ax)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Tr=class extends Jn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ki.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ls(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ka=class extends Jn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rc=class extends Jn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ac=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new fe);this._width=n.width,this._height=n.height,t=new mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tr(Er),this.copyPass.material.blending=Fi,this.timer=new Ma}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}ka!==void 0&&(a instanceof ka?n=!0:a instanceof rc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var oc=class extends Jn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new je}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var tf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var wr=class i extends Jn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new mn(r,a,{type:An,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let m=new mn(r,a,{type:An,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+h,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let f=new mn(r,a,{type:An,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let l=tf;this.highPassUniforms=ki.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let o=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=o,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ki.clone(Er.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:Er.vertexShader,fragmentShader:Er.fragmentShader,premultipliedAlpha:!0,blending:jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new je,this._oldClearAlpha=1,this._basic=new Pn,this._fsQuad=new ls(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new fe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let l=t[a],c=a+1<e?t[a+1]:0,o=l+c;s.push((a*l+(a+1)*c)/o),r.push(o)}return new an({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};wr.BlurDirectionX=new fe(1,0);wr.BlurDirectionY=new fe(0,1);var Ga={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var lc=class extends Jn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ki.clone(Ga.uniforms),this.material=new fr({name:Ga.name,uniforms:this.uniforms,vertexShader:Ga.vertexShader,fragmentShader:Ga.fragmentShader}),this._fsQuad=new ls(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ba?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ta?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ps?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===wa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var cc=class extends ys{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Sn;e.deleteAttribute("uv");let t=new Ke({side:dn}),n=new Ke,s=new ss(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ge(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ni(e,n,6),l=new en;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);let c=new ge(e,Ar(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let o=new ge(e,Ar(50));o.position.set(-16.109,18.021,-8.207),o.scale.set(.1,2.425,2.751),this.add(o);let h=new ge(e,Ar(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let m=new ge(e,Ar(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let f=new ge(e,Ar(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new ge(e,Ar(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ar(i){return new ga({color:0,emissive:16777215,emissiveIntensity:i})}var Va=new k;function ti(i,e,t,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;Va.copy(e),Va[n]=0,Va.normalize();let o=.5*a/(a+l),h=1-Va.angleTo(i)/c;return Math.sign(Va[t])===1?h*o:l/(a+l)+o+o*(1-h)}var cs=class i extends Sn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new k,o=new k,h=new k(e,t,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=m.length/6,T=new k,x=.5/a;for(let _=0,E=0;_<m.length;_+=3,E+=2)switch(c.fromArray(m,_),o.copy(c),o.x-=Math.sign(o.x)*x,o.y-=Math.sign(o.y)*x,o.z-=Math.sign(o.z)*x,o.normalize(),m[_+0]=h.x*Math.sign(c.x)+o.x*r,m[_+1]=h.y*Math.sign(c.y)+o.y*r,m[_+2]=h.z*Math.sign(c.z)+o.z*r,f[_+0]=o.x,f[_+1]=o.y,f[_+2]=o.z,Math.floor(_/g)){case 0:T.set(1,0,0),u[E+0]=ti(T,o,"z","y",r,n),u[E+1]=1-ti(T,o,"y","z",r,t);break;case 1:T.set(-1,0,0),u[E+0]=1-ti(T,o,"z","y",r,n),u[E+1]=1-ti(T,o,"y","z",r,t);break;case 2:T.set(0,1,0),u[E+0]=1-ti(T,o,"x","z",r,e),u[E+1]=ti(T,o,"z","x",r,n);break;case 3:T.set(0,-1,0),u[E+0]=1-ti(T,o,"x","z",r,e),u[E+1]=1-ti(T,o,"z","x",r,n);break;case 4:T.set(0,0,1),u[E+0]=1-ti(T,o,"x","y",r,e),u[E+1]=1-ti(T,o,"y","x",r,t);break;case 5:T.set(0,0,-1),u[E+0]=ti(T,o,"x","y",r,e),u[E+1]=1-ti(T,o,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function sf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,c=new $t;c.morphTargetsRelative=l;let o=0;for(let h=0;h<i.length;++h){let m=i[h],f=0,u=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in m.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(m.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in m.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(m.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=m.index.count;else if(m.attributes.position!==void 0)g=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,g,h),o+=g}}if(t){let h=0,m=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let g=0;g<u.count;++g)m.push(u.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(m)}for(let h in r){let m=nf(r[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,m)}for(let h in a){let m=a[h][0].length;if(m!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<m;++f){let u=[];for(let T=0;T<a[h].length;++T)u.push(a[h][T][f]);let g=nf(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function nf(i){let e,t,n,s=-1,r=0;for(let o=0;o<i.length;++o){let h=i[o];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new pn(a,t,n),c=0;for(let o=0;o<i.length;++o){let h=i[o];if(h.isInterleavedBufferAttribute){let m=c/t;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<t;g++){let T=h.getComponent(f,g);l.setComponent(f+m,g,T)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var rf=window.Scene;function Cx(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}rf&&Cx()&&!new URLSearchParams(location.search).has("flat")&&(window.Scene=Px());function Px(){let a=matchMedia("(prefers-reduced-motion: reduce)").matches,l=new k(0,1,0),c=(d,y,S,v)=>d+(y-d)*(1-Math.exp(-S*v)),o=(d,y)=>d+Math.random()*(y-d),h=(d=0,y=0,S=0)=>new k(d,y,S),m=(d,y,S,v)=>d.lerp(y,1-Math.exp(-S*v)),f,u,g,T,x,_,E,I,P,N,L,M,A=null,H=null,U={},O=new Map,Z=[],te=0,z=null,ee=0,ie=0,$={x:0,z:0,vx:0,vz:0},xe=0,J={yaw:0,pitch:0,mx:0,my:0,deadT:-1},W,me,ke,et,re,Ne=0,Xe,st,Oe=[],at=[],Tt=(d,y)=>{let S=document.createElement("canvas");return S.width=d,S.height=y,[S,S.getContext("2d")]};function tt(d,{color:y=!0,repeat:S=0}={}){let v=new gi(d);return y&&(v.colorSpace=Nn),v.anisotropy=8,S&&(v.wrapS=v.wrapT=xs,v.repeat.set(S,S)),v}function ut(d,y,S,v,p){let C=d.createRadialGradient(y,S,0,y,S,v);C.addColorStop(0,p),C.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=C,d.beginPath(),d.arc(y,S,v,0,Math.PI*2),d.fill()}function mt(d,y,S,v,p){d.fillStyle=p,d.beginPath(),d.arc(y,S,v,0,Math.PI*2),d.fill();for(let C=0;C<14;C++){let F=o(0,Math.PI*2),X=o(v*.8,v*2.6);d.beginPath(),d.arc(y+Math.cos(F)*X,S+Math.sin(F)*X,o(v*.08,v*.3),0,Math.PI*2),d.fill()}}function ue(d,y,S,v,p=3,C="rgba(90,6,10,.92)"){d.strokeStyle=C,d.lineCap="round";let F=y,X=S;for(let Y=0;Y<6;Y++){d.lineWidth=p*(1-Y/8);let R=F+o(-1.5,1.5),q=X+v/6;d.beginPath(),d.moveTo(F,X),d.lineTo(R,q),d.stroke(),F=R,X=q}d.fillStyle=C,d.beginPath(),d.arc(F,X,p*.9,0,Math.PI*2),d.fill()}let ye=(d,y,S,v,p)=>{d.beginPath(),d.moveTo(y,S),d.lineTo(v,p),d.stroke()};function Me(d,y,S,v,p){for(let X=0;X<v;X++)ut(d,o(0,y),o(0,S),o(y*.02,y*.12),`rgba(0,0,0,${o(p*.4,p)})`);let C=d.getImageData(0,0,y,S),F=C.data;for(let X=0;X<F.length;X+=4){let Y=o(-14,14);F[X]+=Y,F[X+1]+=Y,F[X+2]+=Y}d.putImageData(C,0,0)}function We(d){let[y,S]=Tt(128,128),v=S.createRadialGradient(64,64,0,64,64,64);return d.forEach(([p,C])=>v.addColorStop(p,C)),S.fillStyle=v,S.fillRect(0,0,128,128),tt(y)}function Pe(){let[d,y]=Tt(256,256);y.fillStyle="#fff",y.beginPath();for(let v=0;v<=40;v++){let p=v/40*Math.PI*2,C=92+Math.sin(p*3)*10+Math.sin(p*7+1)*6+o(-6,6),F=128+Math.cos(p)*C,X=128+Math.sin(p)*C;v?y.lineTo(F,X):y.moveTo(F,X)}y.fill();for(let v=0;v<18;v++){let p=o(0,6.3),C=o(100,122);y.beginPath(),y.arc(128+Math.cos(p)*C,128+Math.sin(p)*C,o(3,9),0,7),y.fill()}return new gi(d)}function ft(d){let[v,p]=Tt(1024,512),C=1024*.25,F=512*.47,X=ae=>{p.fillStyle=ae,p.fillRect(0,0,1024,512)},Y=(ae,pe,be,Ge,Ve,xt=0)=>{p.save(),p.translate(ae,pe),p.rotate(xt),p.fillStyle=Ve,p.beginPath(),p.ellipse(0,0,be,Ge,0,0,Math.PI*2),p.fill(),p.restore()},R=(ae,pe,be,Ge,Ve,xt)=>{p.strokeStyle=pe,p.lineWidth=1.4;for(let _e=0;_e<ae;_e++){let qe=o(be,Ge),Ee=o(Ve,xt);p.beginPath(),p.moveTo(qe,Ee);for(let Fe=0;Fe<12;Fe++)qe+=o(-14,14),Ee+=o(-12,12),p.lineTo(qe,Ee);p.stroke()}},q=(ae,pe,be,Ge,Ve,xt)=>{p.strokeStyle=xt,p.lineWidth=2;let _e=-(Ge-pe),qe=be-ae,Ee=Math.hypot(_e,qe)||1;for(let Fe=0;Fe<=Ve;Fe++){let Ye=Fe/Ve,It=ae+(be-ae)*Ye,St=pe+(Ge-pe)*Ye;ye(p,It-_e/Ee*6,St-qe/Ee*6,It+_e/Ee*6,St+qe/Ee*6)}ye(p,ae,pe,be,Ge)},se=(ae,pe,be,Ge,Ve,xt)=>{p.beginPath(),p.moveTo(ae,pe),p.quadraticCurveTo(be,Ge,Ve,xt),p.stroke()};if(d==="grin"){X("#cfc6b4");let ae=p.createLinearGradient(0,512*.3,0,512);ae.addColorStop(0,"rgba(255,250,240,.1)"),ae.addColorStop(1,"rgba(70,55,40,.35)"),p.fillStyle=ae,p.fillRect(0,0,1024,512),Me(p,1024,512,22,.22),R(9,"rgba(40,30,24,.8)",C-110,C+110,512*.2,512*.85);for(let Ee of[-1,1]){let Fe=C+Ee*1024*.046,Ye=F+4;ut(p,Fe,Ye+6,1024*.06,"rgba(40,22,16,.55)");let It=p.createRadialGradient(0,0,2,0,0,1024*.034);It.addColorStop(0,"#000"),It.addColorStop(.72,"#050202"),It.addColorStop(1,"rgba(30,14,10,0)"),p.save(),p.translate(Fe,Ye),p.rotate(Ee*.28),p.scale(1,1.55),p.fillStyle=It,p.beginPath(),p.arc(0,0,1024*.034,0,Math.PI*2),p.fill(),p.restore(),ue(p,Fe+o(-4,4),Ye+512*.075,o(40,90),3,"rgba(30,18,14,.6)")}for(let Ee of[-1,1])Y(C+Ee*9,512*.6,3,9,"#120806",Ee*.3);let pe=C-1024*.082,be=C+1024*.082,Ge=512*.625,Ve=512*.715,xt=512*.83;p.fillStyle="#140705",p.beginPath(),p.moveTo(pe,Ge),p.quadraticCurveTo(C,Ve,be,Ge),p.quadraticCurveTo(C,xt,pe,Ge),p.fill();let _e=(Ee,Fe)=>(1-Ee)*(1-Ee)*Ge+2*(1-Ee)*Ee*Fe+Ee*Ee*Ge,qe=(Ee,Fe,Ye,It,St)=>{p.fillStyle=`rgb(${o(185,215)|0},${o(170,196)|0},${o(120,150)|0})`,p.beginPath(),p.moveTo(Ee-Ye/2,Fe),p.lineTo(Ee+Ye/2,Fe),p.lineTo(Ee+o(-1,1),Fe+(St?-It:It)),p.closePath(),p.fill(),p.strokeStyle="rgba(40,20,10,.7)",p.lineWidth=1,p.stroke()};for(let Ee=1;Ee<24;Ee++){let Fe=Ee/24;qe(pe+(be-pe)*Fe,_e(Fe,Ve)-1,(be-pe)/24*.95,o(9,15)*Math.sin(Fe*Math.PI)+3,!1)}for(let Ee=1;Ee<22;Ee++){let Fe=Ee/22;qe(pe+(be-pe)*Fe,_e(Fe,xt)+1,(be-pe)/22*.95,o(8,13)*Math.sin(Fe*Math.PI)+3,!0)}p.strokeStyle="rgba(90,20,18,.85)",p.lineWidth=3,se(pe,Ge,C,Ve,be,Ge),se(pe,Ge,C,xt,be,Ge),q(pe-28,Ge-16,pe+2,Ge,4,"rgba(30,14,10,.9)"),q(be-2,Ge,be+28,Ge-16,4,"rgba(30,14,10,.9)"),p.fillStyle="#1a1614",p.fillRect(1024*.47,0,1024*.53,512),p.fillRect(0,0,1024*.03,512)}else if(d==="smiler"){X("#d2b76f");for(let[_e,qe,Ee]of[[C-75,512*.5,64],[C+75,512*.5,64],[C,512*.88,100],[C-120,512*.64,58],[C+120,512*.64,58],[C,512*.3,44]])ut(p,_e,qe,Ee,"rgba(120,40,130,.55)");ut(p,C-30,512*.37,60,"rgba(255,245,170,.35)"),ut(p,C+44,512*.57,40,"rgba(255,245,170,.3)"),Me(p,1024,512,14,.2);for(let _e of[-1,1]){let qe=C+_e*1024*.04,Ee=F+6;ut(p,qe,Ee,46,"rgba(45,8,55,.8)"),Y(qe,Ee,1024*.02,512*.012,"#e4dcc0",_e*.1),p.strokeStyle="#0c0606",p.lineWidth=5,p.beginPath(),p.ellipse(qe,Ee-2,1024*.022,512*.016,_e*.1,Math.PI*1.05,Math.PI*1.95),p.stroke(),p.strokeStyle="rgba(50,14,50,.8)",p.lineWidth=3,se(qe-22,Ee+13,qe,Ee+24,qe+22,Ee+13),p.strokeStyle="#140a08",p.lineWidth=4,se(qe-_e*26,Ee-32,qe,Ee-52,qe+_e*26,Ee-26)}p.strokeStyle="rgba(60,20,50,.7)",p.lineWidth=3,ye(p,C-4,512*.5,C-9,512*.585);for(let _e of[-1,1])Y(C+_e*10,512*.6,7,4,"rgba(30,8,16,.9)");let ae=C-1024*.086,pe=C+1024*.086,be=512*.62,Ge=512*.69,Ve=512*.79,xt=()=>{p.beginPath(),p.moveTo(ae,be),p.quadraticCurveTo(C,Ge,pe,be),p.quadraticCurveTo(C,Ve,ae,be),p.closePath()};xt(),p.fillStyle="#240a0e",p.fill(),p.save(),xt(),p.clip(),p.fillStyle="#ebe1c2",p.beginPath(),p.moveTo(ae,be),p.quadraticCurveTo(C,Ge,pe,be),p.lineTo(pe,be+18),p.quadraticCurveTo(C,Ge+18,ae,be+18),p.closePath(),p.fill(),p.beginPath(),p.moveTo(ae,be),p.quadraticCurveTo(C,Ve,pe,be),p.lineTo(pe,be-14),p.quadraticCurveTo(C,Ve-14,ae,be-14),p.closePath(),p.fill(),p.strokeStyle="rgba(60,20,20,.85)",p.lineWidth=1.8;for(let _e=ae+6;_e<pe;_e+=10)ye(p,_e,512*.55,_e+.5,512*.85);p.restore(),p.strokeStyle="#5a1830",p.lineWidth=5,se(ae,be,C,Ge,pe,be),se(ae,be,C,Ve,pe,be),p.strokeStyle="rgba(60,14,60,.85)",p.lineWidth=6;for(let _e of[-1,1])se(C+_e*20,512*.585,C+_e*70,512*.6,(_e<0?ae:pe)+_e*10,be-18);ut(p,C,512*.84,26,"rgba(60,14,60,.5)"),p.fillStyle="#060505",p.beginPath(),p.moveTo(0,0),p.lineTo(1024,0),p.lineTo(1024,512*.2);for(let _e=1024;_e>=0;_e-=12)p.lineTo(_e,512*(.2+(Math.abs(_e-C)<1024*.1?.15:Math.abs(_e-C)<1024*.14?.1:.02))+o(-6,10));p.closePath(),p.fill(),p.fillRect(1024*.42,0,1024*.6,512),p.fillRect(0,0,1024*.08,512)}else if(d==="officer"){X("#1c1814"),Me(p,1024,512,40,.5);for(let ae=0;ae<12;ae++)p.strokeStyle=`rgba(255,240,220,${o(.03,.07)})`,p.lineWidth=o(1,3),ye(p,o(0,1024),o(0,512),o(0,1024),o(0,512));for(let ae of[C-1024*.09,C+1024*.09,C])q(ae,512*.22,ae+o(-6,6),512*.9,18,"rgba(120,100,80,.5)");mt(p,C+60,512*.62,9,"rgba(70,6,8,.8)")}else if(d==="plague"){X("#221d18"),Me(p,1024,512,30,.45),Y(C,512*.56,1024*.095,512*.3,"#9e8f74"),Me(p,1024,512,10,.2),p.strokeStyle="rgba(50,38,26,.9)",p.lineWidth=2,p.beginPath(),p.ellipse(C,512*.56,1024*.095,512*.3,0,0,Math.PI*2),p.stroke();for(let ae=0;ae<Math.PI*2;ae+=.2){let pe=C+Math.cos(ae)*1024*.095,be=512*.56+Math.sin(ae)*512*.3;ye(p,pe-4,be-4,pe+4,be+4)}}else if(d==="gp5"){X("#8b877d");for(let ae=0;ae<512;ae+=o(5,11)){p.strokeStyle=`rgba(${Math.random()<.5?"30,28,24":"200,196,186"},${o(.08,.2)})`,p.lineWidth=o(1,3),p.beginPath();for(let pe=0;pe<=1024;pe+=32)p.lineTo(pe,ae+Math.sin(pe*.02+ae)*4);p.stroke()}Me(p,1024,512,34,.38),p.strokeStyle="rgba(30,28,24,.5)",p.lineWidth=4,p.beginPath(),p.ellipse(C,512*.58,1024*.105,512*.3,0,0,Math.PI*2),p.stroke(),mt(p,C-70,512*.7,8,"rgba(70,8,8,.7)")}else X("#2a2622"),Me(p,1024,512,20,.3);return v}function nt(d,y){let[S,v]=Tt(512,512);v.fillStyle=d,v.fillRect(0,0,512,512);for(let p=0;p<3e3;p++)v.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${o(.02,.06)})`,v.fillRect(o(0,512),o(0,512),o(1,3),o(4,14));for(let p=0;p<26;p++){let C=o(0,512),F=o(6,30),X=o(-100,300),Y=v.createLinearGradient(0,X,0,X+o(140,380));Y.addColorStop(0,"rgba(0,0,0,0)"),Y.addColorStop(.3,`rgba(0,0,0,${o(.12,.3)})`),Y.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=Y,v.fillRect(C,X,F,400)}if(Me(v,512,512,22,.45),y)for(let p=0;p<5;p++){let C=o(40,470),F=o(60,420);ut(v,C,F,o(14,40),`rgba(${o(40,62)|0},${o(6,12)|0},6,${o(.4,.7)})`);for(let X=0;X<3;X++)ue(v,C+o(-14,14),F,o(40,140),o(2,5),`rgba(48,8,6,${o(.35,.6)})`)}return tt(S,{repeat:2})}function wt(){let[d,y]=Tt(2048,2048);y.fillStyle="#2a1a10",y.fillRect(0,0,2048,2048);for(let S=0;S<9;S++){let v=S*2048/9;y.fillStyle=`rgba(${o(0,30)|0},${o(0,16)|0},0,${o(.15,.4)})`,y.fillRect(v,0,2048/9,2048);for(let p=0;p<40;p++){y.strokeStyle=`rgba(${o(60,110)|0},${o(35,60)|0},${o(15,30)|0},${o(.08,.22)})`,y.lineWidth=o(1,4);let C=v+o(0,2048/9),F=o(2,12),X=o(.002,.008);y.beginPath();for(let Y=0;Y<=2048;Y+=16)y.lineTo(C+Math.sin(Y*X+p)*F,Y);y.stroke()}y.fillStyle="rgba(0,0,0,.7)",y.fillRect(v,0,3,2048)}Me(y,2048,2048,60,.45);for(let S=0;S<160;S++){y.strokeStyle=`rgba(200,170,130,${o(.04,.12)})`,y.lineWidth=o(.5,1.5);let v=o(0,2048),p=o(0,2048),C=o(0,6.3),F=o(30,200);ye(y,v,p,v+Math.cos(C)*F,p+Math.sin(C)*F)}for(let S=0;S<5;S++)y.strokeStyle=`rgba(0,0,0,${o(.25,.4)})`,y.lineWidth=o(6,12),y.beginPath(),y.arc(o(400,1600),o(400,1600),o(40,60),0,7),y.stroke();for(let S=0;S<10;S++)mt(y,o(300,1750),o(300,1750),o(10,26),`rgba(${o(40,70)|0},4,6,${o(.4,.75)})`);return tt(d)}function At(d,y){let[S,v]=Tt(1024,1024);v.fillStyle=d,v.fillRect(0,0,1024,1024),Me(v,1024,1024,y,.55);for(let p=0;p<14;p++)ue(v,o(0,1024),o(0,300),o(200,700),o(4,14),`rgba(0,0,0,${o(.15,.35)})`);return tt(S,{repeat:3})}function Dt(d,y,S){let[v,p]=Tt(640,380),C=p.createLinearGradient(0,0,640,380);if(C.addColorStop(0,"#b4a991"),C.addColorStop(1,"#8a7e68"),p.fillStyle=C,p.fillRect(0,0,640,380),Me(p,640,380,10,.2),p.fillStyle="#9c907a",p.beginPath(),p.moveTo(560,0),p.lineTo(640,80),p.lineTo(560,80),p.closePath(),p.fill(),p.strokeStyle="#3a332a",p.lineWidth=6,p.beginPath(),p.moveTo(50,90),p.lineTo(100,90),p.lineTo(126,116),p.lineTo(126,200),p.lineTo(50,200),p.closePath(),p.stroke(),p.fillStyle="#1d1814",p.font="600 46px 'IBM Plex Mono', monospace",d&&d.sealed)p.fillText("? ? ? ? ?",160,150),p.fillStyle="#4b4236",p.font="400 30px 'IBM Plex Mono', monospace",p.fillText("sealed by the gun",160,206),p.strokeStyle="rgba(40,30,22,.5)",p.lineWidth=3,ye(p,0,250,640,250),y||(p.fillStyle="#5e0a0e",ut(p,470,300,46,"#5e0a0e"),p.fillStyle="#7d1016",p.beginPath(),p.arc(470,300,34,0,Math.PI*2),p.fill(),p.strokeStyle="#3b0508",p.lineWidth=4,p.beginPath(),p.arc(470,300,22,0,Math.PI*2),p.stroke(),p.fillStyle="#3b0508",p.font="700 30px 'IBM Plex Mono', monospace",p.textAlign="center",p.fillText("X",470,311),p.textAlign="left");else{let F=d?d.name:"";p.fillText(F.length>17?F.slice(0,16)+"\u2026":F,160,150),p.fillStyle="#4b4236",p.font="400 32px 'IBM Plex Mono', monospace",p.fillText(d?V(d.size):"",160,206)}return y&&(p.save(),p.translate(330,290),p.rotate(-.15),p.strokeStyle=S?"#6d665d":"#c8121e",p.lineWidth=9,p.strokeRect(-190,-48,380,96),p.fillStyle=S?"#6d665d":"#c8121e",p.font="700 62px 'IBM Plex Mono', monospace",p.textAlign="center",p.fillText(y.toUpperCase(),0,22),p.restore()),v}function V(d){if(d==null||!(d>=0))return"";let y=["bytes","KB","MB","GB","TB"],S=d,v=0;for(;S>=1024&&v<y.length-1;)S/=1024,v++;return(v?S.toFixed(S<10?1:0):S)+" "+y[v]}function nn(d,y){let S=(ae,pe)=>{let be=new Float32Array((ae+1)*(pe+1));for(let Ge=0;Ge<be.length;Ge++)be[Ge]=Math.random();return{g:be,gw:ae,gh:pe}},v=S(9,5),p=S(24,13),C=({g:ae,gw:pe,gh:be},Ge,Ve)=>{let xt=Ge*pe,_e=Ve*be,qe=Math.floor(xt),Ee=Math.floor(_e),Fe=xt-qe,Ye=_e-Ee,It=Fe*Fe*(3-2*Fe),St=Ye*Ye*(3-2*Ye),zt=Ee*(pe+1)+qe,Xt=ae[zt],fn=ae[zt+1],En=ae[zt+pe+1],Qt=ae[zt+pe+2];return Xt+(fn-Xt)*It+(En-Xt)*St+(Xt-fn-En+Qt)*It*St},F={x:Math.random()<.5?.08:.92,y:.1},X=new Float32Array(d*y),Y=9,R=-9;for(let ae=0;ae<y;ae++)for(let pe=0;pe<d;pe++){let be=Math.min(.999,pe/d),Ge=Math.min(.999,ae/y),Ve=C(v,be,Ge)*.32+C(p,be,Ge)*.14+Math.hypot((be-F.x)*1.3,Ge-F.y)*.95;X[ae*d+pe]=Ve,Ve<Y&&(Y=Ve),Ve>R&&(R=Ve)}let q=new Uint8Array(d*y*4);for(let ae=0;ae<X.length;ae++)X[ae]=(X[ae]-Y)/(R-Y),q[ae*4]=q[ae*4+1]=q[ae*4+2]=X[ae]*255,q[ae*4+3]=255;let se=new Ss(q,d,y,Zn);return se.needsUpdate=!0,se.flipY=!1,{tex:se,field:X,w:d,h:y}}class gt{constructor(y,S,v){this.max=y,this.list=[],this.geo=new $t,this.pos=new Float32Array(y*3),this.col=new Float32Array(y*3),this.alp=new Float32Array(y),this.siz=new Float32Array(y),this.geo.setAttribute("position",new pn(this.pos,3)),this.geo.setAttribute("aColor",new pn(this.col,3)),this.geo.setAttribute("aAlpha",new pn(this.alp,1)),this.geo.setAttribute("aSize",new pn(this.siz,1)),this.mat=new an({uniforms:{uTex:{value:v},uScale:{value:500}},vertexShader:`attribute vec3 aColor; attribute float aAlpha; attribute float aSize; varying vec3 vC; varying float vA; uniform float uScale;
          void main(){ vC = aColor; vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uTex; varying vec3 vC; varying float vA;
          void main(){ float a = texture2D(uTex, gl_PointCoord).a * vA; if (a < 0.004) discard; gl_FragColor = vec4(vC, a); }`,transparent:!0,depthWrite:!1,blending:S?jn:as}),this.points=new ta(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=S?3:2,u.add(this.points)}add(y){this.list.length<this.max&&this.list.push(y)}step(y,S){let v=this.list;for(let p=v.length-1;p>=0;p--){let C=v[p];C.t+=y,(S(C,y)===!1||C.t>C.life)&&v.splice(p,1)}for(let p=0;p<v.length;p++){let C=v[p],F=C.t/C.life;this.pos[p*3]=C.x,this.pos[p*3+1]=C.y,this.pos[p*3+2]=C.z;let X=C.color(F);this.col[p*3]=X[0],this.col[p*3+1]=X[1],this.col[p*3+2]=X[2],this.alp[p]=C.alpha(F),this.siz[p]=C.size(F)}this.geo.setDrawRange(0,v.length);for(let p of["position","aColor","aAlpha","aSize"])this.geo.attributes[p].needsUpdate=!0}}function Ht(){u.fog=new Kr(328707,.13),u.background=new je(197122);let d=new ge(new _i(14,14),new Ke({map:At("#2a2723",70),roughness:.95}));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,u.add(d);let y=new Ke({map:At("#26231f",50),roughness:1,side:dn}),S=new ge(new Sn(7,4.2,7),y);S.position.y=2.1,S.receiveShadow=!0,u.add(S);let v=new Ke({map:wt(),roughness:.55,metalness:.05}),p=new ge(new Nt(.78,.78,.05,96),v);p.position.y=.76-.025,p.receiveShadow=!0,p.castShadow=!0,u.add(p);let C=new ge(new Qn(.78,.026,12,120),new Ke({color:1708042,roughness:.5}));C.rotation.x=Math.PI/2,C.position.y=.76-.026,u.add(C);let F=new ge(new Nt(.09,.32,.76-.05,24),new Ke({color:1182728,roughness:.7}));F.position.y=(.76-.05)/2,F.castShadow=!0,u.add(F),P=new Gt,P.position.set(0,4.1,0),u.add(P);let X=new ge(new Nt(.004,.004,1.9,6),new Ke({color:657930}));X.position.y=-.95,P.add(X);let Y=new Gt;Y.position.y=-1.95,P.add(Y);let R=new Ke({color:1842458,metalness:.7,roughness:.45,side:wn}),q=new ge(new Nt(.05,.25,.17,40,1,!0),R);Y.add(q);let se=new ge(new Nt(.048,.245,.165,40,1,!0),new Pn({color:7035454,side:dn}));Y.add(se),L=new Pn({color:new je(4,3.1,2)});let ae=new ge(new un(.04,20,16),L);ae.position.y=-.06,Y.add(ae),N=new mr(16766624,9,0,1.12,.75,1.4),N.position.set(0,-.07,0),N.castShadow=!0,N.shadow.mapSize.set(2048,2048),N.shadow.bias=-4e-4,N.shadow.normalBias=.02,N.shadow.camera.near=.1,N.shadow.camera.far=6,Y.add(N),st=new ge(new bs(1.08,1.4,48,1,!0),new an({uniforms:{uOp:{value:.06}},vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = position.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform float uOp; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float h = clamp(0.5 + vY / 1.4, 0.0, 1.0); float f = pow(abs(dot(vN, vV)), 1.5); gl_FragColor = vec4(vec3(1.0, 0.82, 0.6) * uOp * h * h * f, 1.0); }",transparent:!0,blending:jn,depthWrite:!1,side:wn})),st.position.y=-.07-.7,Y.add(st);let pe=new en;pe.position.set(0,-2,0),Y.add(pe),N.target=pe,M=new xa(3816008,1707528,.55),u.add(M);let be=new mr(16764826,4,0,1.45,1,1.3);be.position.set(0,-.07,0),Y.add(be);let Ge=new en;Ge.position.set(0,-2,0),Y.add(Ge),be.target=Ge}function Ue(){let d=new Gt,y=new Ke({color:2829102,metalness:.92,roughness:.3,envMapIntensity:.6}),S=new Ke({color:3809811,roughness:.55,envMapIntensity:.3}),v=(Ee,Fe,Ye,It,St)=>{let zt=new ge(Ee,Fe);return zt.position.set(Ye,It,St),zt.castShadow=!0,d.add(zt),zt},p=Ee=>{let Fe=new Es;return Ee.forEach(([Ye,It],St)=>St?Fe.lineTo(Ye,It):Fe.moveTo(Ye,It)),Fe},C=(Ee,Fe)=>{let Ye=new pa(Ee,{depth:Fe,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2,curveSegments:8});return Ye.translate(0,0,-Fe/2),Ye};v(C(p([[-.034,.046],[.056,.046],[.06,.014],[.022,0],[.006,-.012],[-.006,-.01],[-.03,.012]]),.02),y,0,0,0);let F=new Es;F.moveTo(-.03,.012),F.lineTo(0,0),F.bezierCurveTo(.006,-.04,0,-.08,-.014,-.102),F.lineTo(-.048,-.098),F.bezierCurveTo(-.054,-.06,-.046,-.02,-.03,.012),v(C(F,.026),S,0,0,0);let X=v(new Nt(.0095,.0095,.135,20),y,.122,.034,0);X.rotation.z=Math.PI/2,v(new Sn(.11,.012,.016),y,.114,.02,0),v(new Sn(.004,.006,.004),y,.186,.046,0);let Y=v(new Nt(.021,.021,.042,24),y,.032,.03,0);Y.rotation.z=Math.PI/2;for(let Ee=0;Ee<6;Ee++){let Fe=new ge(new Sn(.03,.004,.006),new Ke({color:1118482,metalness:.8,roughness:.5})),Ye=Ee/6*Math.PI*2;Fe.position.set(.032,.03+Math.cos(Ye)*.02,Math.sin(Ye)*.02),Fe.rotation.x=Ye,d.add(Fe)}let R=v(new Qn(.016,.0028,8,18,Math.PI),y,.014,-.004,0);R.rotation.z=Math.PI,v(new Sn(.004,.018,.006),y,.012,-.006,0).rotation.z=.3;let q=new Gt;q.position.set(-.03,.044,0),d.add(q);let se=new ge(new Sn(.008,.026,.008),y);se.position.set(-.004,.01,0),se.rotation.z=.5,se.castShadow=!0,q.add(se);let ae=new en;ae.position.set(.19,.034,0),d.add(ae);let pe=new ge(new Xn(.006,16),new Pn({color:0}));pe.position.set(.1905,.034,0),pe.rotation.y=Math.PI/2,d.add(pe);let be=new lr(new Ms({map:Kt(),color:16777215,blending:jn,depthWrite:!1,transparent:!0,opacity:0}));be.scale.set(.3,.3,1),ae.add(be);let Ge=new ss(16756832,0,5,2);ae.add(Ge);let Ve=ve(!0);Ve.remove(Ve.getObjectByName("cuff"));{let Ee=h(0,0,1),Fe=h(.9,-.42,0).normalize(),Ye=new k().crossVectors(Ee,Fe);Ve.quaternion.setFromRotationMatrix(new Lt().makeBasis(Ye,Ee,Fe)),Ve.position.set(-.03,-.035,.024)}d.add(Ve),d.position.set(0,.76+.016,0),d.quaternion.setFromEuler(new Hn(Math.PI/2,.4,0)),u.add(d);let xt=new Pn({color:new je(3,.1,.1),transparent:!0,opacity:.7,depthWrite:!1,blending:jn}),_e=new ge(new Nt(.0012,.0012,1,6),xt);_e.visible=!1,u.add(_e);let qe=new lr(new Ms({map:We([[0,"rgba(255,60,60,1)"],[.3,"rgba(255,30,30,.6)"],[1,"rgba(255,0,0,0)"]]),color:16777215,blending:jn,depthWrite:!1,transparent:!0}));return qe.scale.set(.05,.05,1),qe.visible=!1,u.add(qe),{g:d,hammer:q,muzzle:ae,flash:be,flashLight:Ge,fist:Ve,laser:_e,dot:qe,pos:h(0,.76+.016,0),quat:new hn,holder:null,slideFrom:null,target:h(0,.76+.016,0),yaw:.4,tyaw:.4,flashT:0,hammerVal:0,dropped:!1}}function Kt(){let[d,y]=Tt(256,256),S=y.createRadialGradient(128,128,0,128,128,128);S.addColorStop(0,"rgba(255,255,240,1)"),S.addColorStop(.2,"rgba(255,210,120,.9)"),S.addColorStop(1,"rgba(255,100,20,0)"),y.fillStyle=S,y.fillRect(0,0,256,256),y.fillStyle="rgba(255,240,200,.9)";for(let v=0;v<9;v++){let p=v/9*Math.PI*2;y.beginPath(),y.moveTo(128,128),y.lineTo(128+Math.cos(p-.08)*128,128+Math.sin(p-.08)*128),y.lineTo(128+Math.cos(p+.08)*128,128+Math.sin(p+.08)*128),y.fill()}return tt(d)}function ot(d,y,S,v=2){let[p,C]=Tt(d,y);C.fillStyle="#808080",C.fillRect(0,0,d,y),S(C,d,y);let F=C.getImageData(0,0,d,y).data,X=C.createImageData(d,y),Y=X.data,R=(se,ae)=>F[((ae+y)%y*d+(se+d)%d)*4]/255;for(let se=0;se<y;se++)for(let ae=0;ae<d;ae++){let pe=(R(ae+1,se)-R(ae-1,se))*v,be=(R(ae,se+1)-R(ae,se-1))*v,Ge=Math.hypot(pe,be,1),Ve=(se*d+ae)*4;Y[Ve]=(-pe/Ge*.5+.5)*255,Y[Ve+1]=(-be/Ge*.5+.5)*255,Y[Ve+2]=(1/Ge*.5+.5)*255,Y[Ve+3]=255}C.putImageData(X,0,0);let q=new gi(p);return q.wrapS=q.wrapT=xs,q}let lt=ot(512,512,(d,y,S)=>{for(let v=0;v<S;v+=2)d.fillStyle=`rgba(255,255,255,${o(.05,.14)})`,d.fillRect(0,v,y,1);for(let v=0;v<y;v+=2)d.fillStyle=`rgba(0,0,0,${o(.05,.12)})`,d.fillRect(v,0,1,S);for(let v=0;v<34;v++){let p=d.createLinearGradient(-20,0,20,0);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(.5,Math.random()<.5?"rgba(255,255,255,.4)":"rgba(0,0,0,.4)"),p.addColorStop(1,"rgba(0,0,0,0)"),d.save(),d.translate(o(0,y),o(0,S)),d.rotate(o(-.35,.35)),d.fillStyle=p,d.fillRect(-20,-S*.35,40,S*.7),d.restore()}},3);lt.repeat.set(3,2);let D=ot(256,256,(d,y,S)=>{for(let v=0;v<110;v++){d.strokeStyle=Math.random()<.5?"rgba(255,255,255,.45)":"rgba(0,0,0,.45)",d.lineWidth=o(1,3);let p=o(0,y),C=o(0,S),F=o(-.4,.4);ye(d,p,C,p+Math.cos(F)*o(10,40),C+Math.sin(F)*o(4,12))}},2.5),b=new Ke({color:1117966,roughness:.36,metalness:.04,normalMap:D,normalScale:new fe(.7,.7)}),Q=new Ke({color:11773334,roughness:.6,normalMap:D,normalScale:new fe(.3,.3)});function ve(d,y=b,S=!1){let v=new Gt,p=new ge(new cs(S?.066:.078,S?.02:.026,S?.078:.082,3,S?.009:.011),y);p.castShadow=!0,v.add(p);let C=new ge(S?new Nt(.016,.02,.08,14):new Nt(.031,.035,.055,18),y);C.rotation.x=Math.PI/2,C.position.z=S?-.07:-.058,C.castShadow=!0,C.name="cuff",v.add(C);let F=S?[-.023,-.0075,.0075,.023]:[-.027,-.009,.009,.027],X=S?[.047,.058,.06,.052]:[.037,.045,.047,.043],Y=d?[1.25,1.35,.95]:[.2,.3,.2],R=[];F.forEach((se,ae)=>{let pe=new Gt;pe.position.set(se,-.002,S?.036:.039),v.add(pe);let be=S?.0066:.0092,Ge=[];[.45,.32,.23].forEach((Ve,xt)=>{let _e=new Gt;_e.rotation.x=Y[xt],pe.add(_e),Ge.push(_e);let qe=X[ae]*Ve,Ee=new ge(new ji(be,Math.max(.001,qe-be),3,8),y);Ee.rotation.x=Math.PI/2,Ee.position.z=qe/2,Ee.castShadow=!0,_e.add(Ee),S&&_e.add(new ge(new un(be*1.32,8,6),y));let Fe=new Gt;Fe.position.z=qe,_e.add(Fe),pe=Fe,be*=.88}),R.push(Ge)});let q=new Gt;q.position.set(S?.036:.04,-.006,-.008),q.rotation.set(d?.5:.25,d?.9:.75,0),v.add(q);for(let[se,ae]of[[S?.034:.03,0],[S?.03:.026,d?.6:.25]]){let pe=new Gt;pe.rotation.x=ae,q.add(pe);let be=S?.0078:.0105,Ge=new ge(new ji(be,se-be,3,8),y);Ge.rotation.x=Math.PI/2,Ge.position.z=se/2,pe.add(Ge);let Ve=new Gt;Ve.position.z=se,pe.add(Ve),q=Ve}return v.userData.fingers=R,v}function de(d,y,S,v,p){let C=d.userData.fingers;C&&C.forEach((F,X)=>{let Y=S>0?Math.pow(Math.max(0,Math.sin(v*9+p-(3-X)*.85)),6)*S:0;F[0].rotation.x=.2+y*1.05-Y*.75,F[1].rotation.x=.3+y*1.1-Y*.2,F[2].rotation.x=.2+y*.75})}let we=[[-.03,.17,.12,0,1],[.08,.162,.112,0,1],[.18,.15,.1,.006,1.02],[.28,.156,.104,.014,1.08],[.36,.17,.106,.022,1.18],[.42,.188,.098,.03,1.22],[.455,.178,.084,.036,1.15],[.482,.122,.07,.042,1.05],[.505,.07,.058,.046,1],[.53,.062,.054,.047,1]];function Le(d){let y=we,S=y.length;if(d<=y[0][0])return y[0];if(d>=y[S-1][0])return y[S-1];let v=0;for(;y[v+1][0]<d;)v++;let p=(d-y[v][0])/(y[v+1][0]-y[v][0]),C=y[Math.max(0,v-1)],F=y[v],X=y[v+1],Y=y[Math.min(S-1,v+2)],R=q=>.5*(2*F[q]+(-C[q]+X[q])*p+(2*C[q]-5*F[q]+4*X[q]-Y[q])*p*p+(-C[q]+3*F[q]-3*X[q]+Y[q])*p*p*p);return[d,R(1),R(2),R(3),R(4)]}function oe(d,y,S=0){let[,v,p,C,F]=Le(y),X=Math.sin(d),Y=Math.cos(d),R=.78,q=Math.sign(X)*Math.pow(Math.abs(X),R)*(v+S),se=Math.sign(Y)*Math.pow(Math.abs(Y),R)*(p+S);return Y<0?se*=F:se*=1-.1*Math.exp(-(((y-.3)/.09)**2)),h(q,y,C+se)}function ce(d){let v=we[0][0],p=we[we.length-1][0],C=[],F=[],X=[];for(let R=0;R<=48;R++){let q=v+(p-v)*R/48,se=Le(q)[3];for(let ae=0;ae<=64;ae++){let pe=-Math.PI+2*Math.PI*ae/64,be=oe(pe,q),Ge=Math.max(0,Math.min(1,(.44-q)/.44)),Ve=(Math.sin(pe*9+d)*.0065+Math.sin(pe*15+d*2.1+q*6)*.003)*Ge;Ve+=Math.sin(q*130+pe*3+d)*.0025*Math.exp(-(((q-.13)/.07)**2))*Math.max(0,Math.cos(pe));let xt=h(be.x,0,be.z-se).normalize();be.addScaledVector(xt,Ve),C.push(be.x,be.y,be.z),F.push(ae/64,R/48)}}for(let R=0;R<48;R++)for(let q=0;q<64;q++){let se=R*65+q,ae=se+64+1;X.push(se,se+1,ae,ae,se+1,ae+1)}let Y=new $t;return Y.setAttribute("position",new yt(C,3)),Y.setAttribute("uv",new yt(F,2)),Y.setIndex(X),Y.computeVertexNormals(),Y}function Ae(d,y,S,v,p){let C=[new fe(5e-4,-S/2-d*.35)],F=18;for(let R=0;R<=F;R++){let q=R/F,se=d+(y-d)*q;R===0&&(se*=.75),R===F&&(se*=.8),p&&q>.84&&R<F&&(se*=1.1),C.push(new fe(se,-S/2+S*q))}C.push(new fe(5e-4,S/2+y*.3));let X=new ws(C,22),Y=X.attributes.position;for(let R=0;R<Y.count;R++){let q=Y.getX(R),se=Y.getY(R),ae=Y.getZ(R),pe=Math.atan2(q,ae),be=(se+S/2)/S,Ge=1+Math.sin(se*75+pe*2+v)*.03*(.3+be)+Math.sin(pe*5+v)*.018;Y.setXYZ(R,q*Ge,se,ae*Ge)}return X.computeVertexNormals(),X}function B(){let d=new un(.13,40,28,Math.PI/2+.95,Math.PI*2-1.9,0,Math.PI*.7),y=d.attributes.position;for(let S=0;S<y.count;S++){let v=h(y.getX(S),y.getY(S),y.getZ(S));v.multiplyScalar(1+Math.sin(v.x*60+v.y*25)*.025+Math.sin(v.y*70)*.015),y.setXYZ(S,v.x,v.y*1.14+.05,v.z-.012)}return d.computeVertexNormals(),d}function he(d){let y=[[.205,.4],[.195,.44],[.165,.47],[.125,.5],[.098,.53],[.088,.57],[.085,.6]],S=new ws(y.map(([p,C])=>new fe(p,C)),56),v=S.attributes.position;for(let p=0;p<v.count;p++){let C=v.getX(p),F=v.getY(p),X=v.getZ(p),Y=Math.atan2(C,X),R=1+Math.sin(Y*11+d)*.04+Math.sin(Y*5+F*30)*.02;v.setXYZ(p,C*R,F,X*R*.76+.04)}return S.computeVertexNormals(),S}function le(){let d=[[.001,0],[.034,.003],[.036,.02],[.032,.06],[.024,.11],[.015,.16],[.007,.2],[.001,.225]],y=new ws(d.map(([v,p])=>new fe(v,p)),28),S=y.attributes.position;for(let v=0;v<S.count;v++){let p=S.getX(v),C=S.getY(v),F=S.getZ(v),X=C/.225;S.setXYZ(v,p*.82,-F-.11*X*X-.01*X,C)}return y.computeVertexNormals(),y}function Ie(){let[d,y]=Tt(256,256);y.fillStyle="#a2937a",y.fillRect(0,0,256,256),Me(y,256,256,16,.3),y.strokeStyle="rgba(40,30,20,.9)",y.lineWidth=2,ye(y,128,0,128,256);for(let S=6;S<256;S+=12)ye(y,122,S,134,S+5);for(let S of[64,192])y.strokeStyle="rgba(50,38,26,.6)",ye(y,S,0,S,256);y.fillStyle="#4a3c2a";for(let S=0;S<256;S+=32)y.beginPath(),y.arc(S+16,14,4,0,Math.PI*2),y.fill();return d}function Te(d){let y=[],S=(v,p,C,F,X)=>{let Y=[],R=Math.min(C,.64);for(let q=0;q<=6;q++)Y.push(d(v+o(-.004,.004),p+(R-p)*q/6,.0035+q*4e-4));if(F>0){let q=Y[Y.length-1].clone();for(let se=1;se<=3;se++)Y.push(q.clone().add(h(q.x*.05*se+o(-.004,.004),-F*se/3,(q.z-0)*.05*se)))}y.push(new As(new es(Y),12,X,4,!1))};for(let v=0;v<46;v++)S(.25+o(-.09,.09),o(.02,.08),o(.36,.42),0,o(.0042,.0058));for(let v=0;v<7;v++)S(.25+o(-.05,.05),o(.03,.08),o(.5,.6),0,o(.0025,.0035));for(let v=0;v<110;v++)S(o(.36,1.14)%1,o(.02,.12),o(.58,.66),0,o(.004,.006));return new ge(sf(y),new Ke({color:460294,roughness:.42,metalness:.1}))}function Re(){let d=new Gt,y=new Ke({color:592140,roughness:.32,metalness:.15,envMapIntensity:1,normalMap:lt,normalScale:new fe(.4,.4)}),S=new ge(new un(1,20,14),y);S.scale.set(.032,.034,.058),S.position.set(0,.05,-.005),S.rotation.x=-.45,S.castShadow=!0,d.add(S);let v=new ge(new bs(.02,.075,4),y);v.scale.set(1,1,.3),v.position.set(0,.03,-.062),v.rotation.x=Math.PI/2-.5,d.add(v);let p=[-1,1].map(R=>{let q=new Gt;q.position.set(R*.027,.066,.008),d.add(q);let se=new ge(new un(1,12,8),y);return se.scale.set(.008,.026,.056),se.position.set(R*.004,-.012,-.022),se.rotation.x=-.45,q.add(se),q}),C=new Gt;C.position.set(0,.088,.042),d.add(C),C.add(new ge(new un(.022,16,12),y));let F=new ge(new bs(.0075,.036,8),new Ke({color:1842207,roughness:.4,metalness:.3}));F.rotation.x=Math.PI/2,F.position.set(0,-.004,.032),C.add(F);let X=new Pn({color:new je(4,.12,.08)});for(let R of[-1,1]){let q=new ge(new un(.0034,8,6),X);q.position.set(R*.0135,.006,.012),C.add(q)}let Y=new Ke({color:1381655,roughness:.6});for(let R of[-1,1]){let q=new ge(new Nt(.0022,.0022,.03,6),Y);q.position.set(R*.01,.015,0),d.add(q)}return d.userData={headG:C,wings:p,next:0,yaw:0,tyaw:0,pitch:0,tpitch:0,flap:0},d}function rt(d,y,S){let v=d.crow.userData;if(v.next-=y,v.next<=0){v.next=o(.35,2);let C=o(-1.5,1.5);if(Math.random()<.45&&H&&O.get(H)){let F=d.crow.worldToLocal(g.position.clone());C=Math.atan2(F.x,F.z)}v.tyaw=Math.max(-2,Math.min(2,C)),v.tpitch=d.dead?o(.5,1):o(-.35,.25)}v.yaw=c(v.yaw,v.tyaw,28,y),v.pitch=c(v.pitch,v.tpitch,28,y),v.headG.rotation.set(v.pitch,v.yaw,0,"YXZ"),v.flap=Math.max(0,v.flap-y);let p=v.flap>0?Math.sin(S*38)*.9*Math.min(1,v.flap*2):0;v.wings[0].rotation.z=-.08-p,v.wings[1].rotation.z=.08+p,d.crow.position.y=.458+(v.flap>0?Math.abs(Math.sin(S*19))*.025:0)}let vt=(()=>{let d=new Nt(.012,.012,1,12,4,!0),y=d.attributes.position;for(let S=0;S<y.count;S++){let v=1+.18*Math.abs(Math.sin((y.getY(S)+.5)*Math.PI*2));y.setX(S,y.getX(S)*v),y.setZ(S,y.getZ(S)*v)}return d.computeVertexNormals(),d})();function Se(d){let y=d.head.localToWorld(d.hoseStart.clone()),S=d.torso.localToWorld(d.hoseEnd.clone()),v=h(0,0,1).applyQuaternion(d.torso.getWorldQuaternion(new hn)),p=y.clone().add(h(0,-.08,0)).addScaledVector(v,.05),C=S.clone().add(h(0,.12,0)).addScaledVector(v,.07),F=Y=>{let R=1-Y;return y.clone().multiplyScalar(R*R*R).addScaledVector(p,3*R*R*Y).addScaledVector(C,3*R*Y*Y).addScaledVector(S,Y*Y*Y)},X=F(0);d.hose.forEach((Y,R)=>{let q=F((R+1)/d.hose.length);Yt(Y,X,q),Y.scale.set(1,X.distanceTo(q)*1.08,1),Y.visible=d.op>.3,X=q})}let it=["grin","smiler","officer","plague","gp5"],_t={grin:{coat:"#141211",hood:"#0f0d0c",bare:!0,sc:[.93,1.17,.99],disp:.16,base:.76,chin:.22,rough:.55},smiler:{coat:"#1b191c",sc:[.94,1.2,1.04],disp:.03,base:.62,nose:.1,chin:.18,rough:.6},officer:{coat:"#201f1b",sc:[.98,1.12,1.05],disp:.02,base:.1,rough:.5},plague:{coat:"#121010",hood:"#131110",sc:[.95,1.15,1.02],disp:0,rough:.7},gp5:{coat:"#37372a",hood:"#34342a",sc:[1.02,1.14,1.08],disp:.035,base:.5,rough:.45},me:{coat:"#1c1a18",sc:[.95,1.2,1.06],disp:0,rough:.6}};function ze(d){let y=new Set([...O.values()].map(v=>v.look)),S=0;for(let v of String(d))S=S*31+v.charCodeAt(0)>>>0;for(let v=0;v<it.length;v++){let p=it[(S+v)%it.length];if(!y.has(p))return p}return it[S%it.length]}class Bt{constructor(y,S,v){this.id=y,this.isMe=v,this.look=v?"me":S;let p=_t[this.look];this.st=p,this.seed=o(0,100),this.root=new Gt,u.add(this.root),this.angle=0,this.tangle=0,this.lean=.24,this.roll=0,this.yaw=0,this.headP=.3,this.headY=0,this.headR=0,this.hold=0,this.holdTarget=0,this.holdRamp=0,this.breath=o(0,6),this.dead=!1,this.deadT=0,this.shut=0,this.wide=0,this.snap=h(),this.hand=null,this.gunAxis=h(0,0,1),this.alive=!0,this.gone=!1,this.op=1;let C=new Ke({map:nt(p.coat,!0),normalMap:lt,normalScale:new fe(1.9,1.9),roughness:.93,side:wn});this.coat=C,this.handMat=p.bare?Q:b,this.chair=rn(),this.root.add(this.chair),this.torso=new Gt,this.torso.position.set(0,.5,-.05),this.root.add(this.torso);let F=[],X=ce(this.seed),Y=new ge(X,C);Y.castShadow=!0,Y.receiveShadow=!0,this.torso.add(Y),F.push(Y);for(let se of[-1,1]){let ae=new ge(new un(.056,24,16),C);ae.scale.set(.95,.85,1.1),ae.position.set(se*.165,.418,.032),ae.castShadow=!0,this.torso.add(ae),F.push(ae)}[this.soakCanvas]=Tt(256,256),this.soakTex=new gi(this.soakCanvas),this.soak=new ge(X,new Ke({color:3802121,roughness:.24,metalness:.05,transparent:!0,alphaMap:this.soakTex,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})),this.soak.scale.setScalar(1.004),this.soak.visible=!1,this.torso.add(this.soak);let R=p.bare?Q:this.look==="smiler"?new Ke({color:10257496,roughness:.6}):new Ke({color:1380622,roughness:.8}),q=new ge(new Nt(.04,.047,.11,16),R);q.position.set(0,.55,.048),this.torso.add(q),F.push(q),this.head=new Gt,this.head.position.set(0,.6,.05),this.torso.add(this.head),F.push(this.head),this.buildHead(),this.dress(F),this.bodyParts=F;for(let se of[-1,1]){let ae=new ge(new ji(.07,.34,4,10),C);ae.rotation.x=Math.PI/2,ae.position.set(se*.1,.5,.15),ae.castShadow=!0,this.root.add(ae);let pe=new ge(new ji(.055,.38,4,10),C);pe.position.set(se*.1,.26,.34),this.root.add(pe)}if(this.arms=[0,1].map(se=>{let ae=new ge(Ae(.05,.041,.31,this.seed+se*3),C),pe=new ge(Ae(v?.037:.042,v?.031:.034,.29*.9,this.seed*2+se,!0),C),be=new ge(new un(v?.036:.042,16,12),C);ae.castShadow=pe.castShadow=be.castShadow=!0;let Ge=ve(!1,this.handMat,!!p.bare);return u.add(ae,pe,be,Ge),{up:ae,fo:pe,elbowBall:be,flat:Ge,hand:h(),elbow:h(),handT:h(),init:!1,curl:0}}),this.paperMat=null,this.paper=null,this.paperInfo="",this.poolParts=[],this.poolLobes=null,this.poolR=0,this.label=document.createElement("div"),this.label.className="sc3-label",this.label.dataset.id=y,this.label.innerHTML="<b></b><span></span><i><em></em></i>",I.appendChild(this.label),v)for(let se of this.bodyParts)se.visible=!1}buildHead(){let y=this.head,S=this.look,v=this.st;this.pupils=[];let p=.094,C=h(...v.sc),F=(_e,qe,Ee=0)=>{let Fe=_e*Math.PI*2,Ye=qe*Math.PI;return h(-Math.cos(Fe)*Math.sin(Ye),Math.cos(Ye),Math.sin(Fe)*Math.sin(Ye)).multiply(C).multiplyScalar(p+Ee).add(h(0,.05,0))},X=_e=>_e.clone().sub(h(0,.05,0)).normalize();this.maskCanvas=ft(S),this.maskTex=tt(this.maskCanvas);let Y=this.maskCanvas.width,R=this.maskCanvas.height,q=v.disp?this.maskCanvas.getContext("2d").getImageData(0,0,Y,R).data:null,se=(_e,qe)=>{let Ee=Math.min(Y-1,Math.max(0,Math.round(_e*Y))),Fe=Math.min(R-1,Math.max(0,Math.round(qe*R))),Ye=(Fe*Y+Ee)*4;return(q[Ye]*.3+q[Ye+1]*.59+q[Ye+2]*.11)/255},ae=new un(p,80,60),pe=ae.attributes.position,be=ae.attributes.uv;for(let _e=0;_e<pe.count;_e++){let qe=h(pe.getX(_e),pe.getY(_e),pe.getZ(_e)),Ee=be.getX(_e),Fe=1-be.getY(_e),Ye=Ee-.25;Ye>.5&&(Ye-=1),Ye<-.5&&(Ye+=1);let It=1,St=Math.max(0,1-Math.abs(Ye)/.16)*(Fe>.28&&Fe<.9?1:0);if(q&&St>0&&(It+=Math.max(-.2,Math.min(.03,(se(Ee,Fe)-v.base)*v.disp))*Math.min(1,St*2)),v.nose&&(It+=v.nose*Math.exp(-((Ye/.02)**2)-((Fe-.565)/.055)**2)),S==="gp5"&&(It+=Math.sin(Fe*90+Math.sin(Ee*40)*2)*.008),qe.multiplyScalar(It).multiply(C),v.chin&&Fe>.68){let zt=Math.min(1,(Fe-.68)/.3);qe.x*=1-v.chin*zt,qe.z*=1-v.chin*.3*zt}pe.setXYZ(_e,qe.x,qe.y+.05,qe.z)}ae.computeVertexNormals(),this.maskMat=new Ke({map:this.maskTex,roughness:v.rough,bumpMap:this.maskTex,bumpScale:1.2,envMapIntensity:.3});let Ge=new ge(ae,this.maskMat);Ge.castShadow=!0,y.add(Ge);let Ve=(_e,qe,Ee,Fe="y")=>(_e.position.copy(qe),Ee&&_e.quaternion.setFromUnitVectors(Fe==="y"?l:h(0,0,1),Ee),_e.castShadow=!0,y.add(_e),_e),xt=()=>Ve(new ge(B(),new Ke({color:v.hood,roughness:.95,normalMap:lt,side:wn})),h());if(this.mouth=F(.25,.68,-.004),S==="grin"){xt();let _e=new Pn({color:new je(2.4,2.2,1.9)});for(let It of[-1,1]){let St=F(.25+It*.046,.478,-.017),zt=Ve(new ge(new un(.0026,8,6),_e),St);this.pupils.push({m:zt,base:St})}let qe=new Gt,Ee=new ge(new Nt(.003,.003,.036,10),new Ke({color:10393482,roughness:.95}));Ee.position.y=.031,qe.add(Ee);let Fe=new ge(new Nt(.0031,.0031,.013,10),new Ke({color:9068596,roughness:.8}));Fe.position.y=.0065,qe.add(Fe);let Ye=new ge(new Nt(.0031,.0031,.004,10),new Pn({color:new je(3,.9,.2)}));Ye.position.y=.051,qe.add(Ye),qe.position.copy(F(.25+.062,.655,-.006)),qe.quaternion.setFromUnitVectors(l,h(.45,-.4,1).normalize()),y.add(qe),this.cig={g:qe,ember:Ye,tip:h(0,.054,0),puff:0}}if(S==="smiler"){let _e=new Ke({color:1313286,roughness:.15});for(let qe of[-1,1]){let Ee=F(.25+qe*.04+.006,.482,.0015),Fe=Ve(new ge(new un(.0058,12,8),_e),Ee);Fe.scale.set(1,.85,.45),this.pupils.push({m:Fe,base:Ee})}y.add(Te(F))}if(S==="officer"){let _e=new Ke({color:9202218,metalness:1,roughness:.32}),qe=new Ke({color:1315086,roughness:.55}),Ee=new Ke({color:723206,metalness:.9,roughness:.06,emissive:new je(.26,.15,.02),envMapIntensity:1.4});for(let Zt of[-1,1]){let ln=F(.25+Zt*.043,.462),Bn=X(ln);Ve(new ge(new Nt(.026,.029,.022,28,1,!0),qe),ln.clone().addScaledVector(Bn,.008),Bn),Ve(new ge(new Qn(.025,.0055,10,32),_e),ln.clone().addScaledVector(Bn,.019),Bn,"z"),Ve(new ge(new Xn(.0245,32),Ee),ln.clone().addScaledVector(Bn,.017),Bn,"z")}let Fe=F(.25,.7),Ye=h(0,-.55,1).normalize();Ve(new ge(new Nt(.022,.03,.03,24),qe),Fe.clone().addScaledVector(Ye,.008),Ye),Ve(new ge(new Nt(.031,.031,.072,28),new Ke({color:3881516,metalness:.55,roughness:.45})),Fe.clone().addScaledVector(Ye,.055),Ye);for(let Zt of[.03,.055,.08])Ve(new ge(new Qn(.031,.0028,6,28),_e),Fe.clone().addScaledVector(Ye,Zt),Ye,"z");for(let Zt of[.462,.37]){let ln=new ge(new Qn(1,.042,6,48),qe),Bn=F(.75,Zt);ln.scale.set(p*C.x*Math.sin(Zt*Math.PI)*1.02,p*C.z*Math.sin(Zt*Math.PI)*1.02,.09),ln.rotation.x=Math.PI/2,ln.position.set(0,Bn.y,0),y.add(ln)}let It=new Ke({color:1973529,roughness:.75,normalMap:lt,normalScale:new fe(.6,.6)}),St=new Gt;St.position.set(0,.05+p*C.y*.55,.004),St.rotation.x=.1,y.add(St);let zt=new ge(new Nt(.081,.08,.034,40),new Ke({color:855051,roughness:.6}));zt.scale.z=1.08,St.add(zt);let Xt=new ge(new Nt(.104,.083,.04,40),It);Xt.position.y=.036,Xt.scale.z=1.12,St.add(Xt);let fn=new ge(new Nt(.104,.104,.006,40),It);fn.position.y=.058,fn.scale.z=1.12,St.add(fn);let En=new ge(new Nt(.085,.085,.005,32,1,!1,-Math.PI/2,Math.PI),new Ke({color:328965,roughness:.15,metalness:.2}));En.scale.z=.75,En.position.set(0,-.016,.03),En.rotation.x=.32,St.add(En);let Qt=new ge(new Xn(.012,5),new Ke({color:11569722,metalness:1,roughness:.25,emissive:new je(.12,.08,.01)}));Qt.position.set(0,.03,.103),Qt.rotation.x=-.25,St.add(Qt);for(let Zt of[zt,Xt,fn,En])Zt.castShadow=!0;this.mouth=F(.25,.8,.01)}if(S==="plague"){xt();let _e=new Ke({map:tt(Ie()),roughness:.6,envMapIntensity:.4});Ve(new ge(le(),_e),F(.25,.6,-.012));let qe=new Ke({color:10131084,metalness:1,roughness:.3}),Ee=new Ke({color:328965,metalness:.9,roughness:.04,envMapIntensity:1.6});for(let Xt of[-1,1]){let fn=F(.25+Xt*.044,.45),En=X(fn);Ve(new ge(new Qn(.02,.0045,10,28),qe),fn.clone().addScaledVector(En,.006),En,"z"),Ve(new ge(new Xn(.0195,28),Ee),fn.clone().addScaledVector(En,.005),En,"z")}let Fe=new Ke({color:723466,roughness:.85,normalMap:lt,normalScale:new fe(.4,.4)}),Ye=new Gt;Ye.position.set(0,.05+p*C.y*.72,0),Ye.rotation.x=.08,y.add(Ye);let It=new ge(new Nt(.175,.175,.005,48),Fe);Ye.add(It);let St=new ge(new Nt(.083,.094,.1,40),Fe);St.position.y=.05,Ye.add(St);let zt=new ge(new Nt(.0955,.0955,.018,40),new Ke({color:1906708,roughness:.6}));zt.position.y=.012,Ye.add(zt);for(let Xt of[It,St])Xt.castShadow=!0,Xt.receiveShadow=!0;this.mouth=F(.25,.8,.01)}if(S==="gp5"){xt();let _e=new Ke({color:9342344,metalness:.9,roughness:.35}),qe=new Ke({color:790540,metalness:.8,roughness:.04,envMapIntensity:1.6}),Ee=new Pn({color:new je(1.5,1.5,1.4)});for(let It of[-1,1]){let St=F(.25+It*.046,.462),zt=X(St);Ve(new ge(new Nt(.027,.03,.016,32,1,!0),_e),St.clone().addScaledVector(zt,.006),zt),Ve(new ge(new Qn(.027,.0036,8,32),_e),St.clone().addScaledVector(zt,.014),zt,"z"),Ve(new ge(new Xn(.0265,32),qe),St.clone().addScaledVector(zt,.012),zt,"z");let Xt=St.clone().addScaledVector(zt,.002),fn=Ve(new ge(new un(.0024,8,6),Ee),Xt);this.pupils.push({m:fn,base:Xt})}let Fe=F(.25,.68),Ye=h(0,-.45,1).normalize();Ve(new ge(new Nt(.021,.028,.036,24),new Ke({color:2763304,metalness:.6,roughness:.4})),Fe.clone().addScaledVector(Ye,.012),Ye),Ve(new ge(new Qn(.021,.003,6,24),_e),Fe.clone().addScaledVector(Ye,.03),Ye,"z"),this.hoseStart=Fe.clone().addScaledVector(Ye,.02).add(h(0,-.012,0)),this.mouth=F(.25,.8,.01)}this.temple=h(-.098,.07,.01),this.headC=h(0,.055,0)}dress(y){let S=this.st,v=this.torso,p=(F,X)=>(X&&F.position.copy(X),F.castShadow=!0,v.add(F),y.push(F),F),C=(F,X,Y,R,q,se)=>p(new ge(new Nt(F,X,Y,32,1,!0,R,Math.PI*2-R*2),q),h(0,se,.047));if(S.hood&&p(new ge(he(this.seed),new Ke({color:S.hood,roughness:.95,normalMap:lt,normalScale:new fe(1.4,1.4),side:wn}))),this.look==="smiler"&&(C(.058,.063,.04,.35,new Ke({color:9406845,roughness:.8,side:wn}),.528),C(.082,.073,.05,.6,this.coat,.515)),this.look==="officer"){C(.072,.068,.062,.32,this.coat,.532);let F=new Ke({color:9202218,metalness:1,roughness:.3});for(let Y of[.16,.24,.32,.4])for(let R of[-.4,.4])p(new ge(new un(.0085,12,8),F),oe(R,Y,.003));for(let Y of[-1,1]){let R=p(new ge(new cs(.08,.01,.05,2,.004),this.coat),h(Y*.135,.468,.036));R.rotation.z=-Y*.36,p(new ge(new un(.006,8,6),F),h(Y*.105,.48,.05))}let X=[];for(let Y=0;Y<32;Y++)X.push(oe(-Math.PI+Math.PI*2*Y/32,.19,.006));p(new ge(new As(new es(X,!0),64,.011,5,!0),new Ke({color:1511692,roughness:.5}))),p(new ge(new cs(.04,.03,.012,2,.003),F),oe(0,.19,.014))}if(this.look==="plague"){let F=[];for(let X=0;X<=14;X++){let Y=X/14;F.push(oe(1.45-2.3*Y,.47-.4*Y,.009))}p(new ge(new As(new es(F),40,.009,5,!1),new Ke({color:3810324,roughness:.55}))),p(new ge(new cs(.026,.03,.01,2,.003),new Ke({color:10131084,metalness:1,roughness:.3})),oe(.25,.28,.014)),this.crow=p(Re(),h(.15,.458,.012))}if(this.look==="gp5"){let F=p(new ge(new cs(.1,.12,.05,2,.012),new Ke({color:4013100,roughness:.95,normalMap:lt})),oe(.55,.16,.03));F.rotation.y=.5,this.hoseEnd=F.position.clone().add(h(0,.06,0));let X=new Ke({color:5592140,roughness:.5,metalness:.1});this.hose=Array.from({length:14},()=>{let Y=new ge(vt,X);return Y.castShadow=!0,u.add(Y),Y})}}animate(y,S){if(this.cig){let v=this.cig;if(v.ember.material.color.setRGB(1.5+Math.sin(S*7+this.seed)*.5+(Math.random()<.04?1.2:0),.38,.06),v.puff-=y,v.puff<=0&&!a&&this.op>.3){v.puff=this.dead?.4:.17;let p=v.g.localToWorld(v.tip.clone());et.add({x:p.x,y:p.y,z:p.z,vx:o(-.01,.01),vy:o(.03,.07),vz:o(-.01,.01),t:0,life:o(2.2,3.6),drag:.3,rise:.015,color:()=>[.46,.46,.48],alpha:C=>.13*Math.min(1,C*6)*(1-C),size:C=>.006+C*.07})}}this.crow&&rt(this,y,S),this.hose&&Se(this)}bloodyMask(y,S){let v=this.maskCanvas.getContext("2d"),p=this.maskCanvas.width,C=this.maskCanvas.height,F=y.clone().normalize(),X=(Math.atan2(F.z,-F.x)/(Math.PI*2)+1)%1,Y=Math.acos(Math.max(-1,Math.min(1,F.y)))/Math.PI;for(let se=0;se<4;se++)mt(v,X*p+o(-60,60),Y*C+o(-40,40),o(14,34),`rgba(${o(80,130)|0},4,8,.95)`);for(let se=0;se<6;se++)ue(v,X*p+o(-60,60),Y*C+o(-20,30),o(60,180),o(3,7));let R=p*.25,q=C*.68;if(S){mt(v,R,q,20,"rgba(100,4,10,.95)");for(let se=0;se<8;se++)ue(v,R+o(-55,55),q+o(0,14),o(80,190),o(3,8),"rgba(92,4,10,.95)")}else mt(v,R+o(-30,30),C*.55,18,"rgba(110,6,10,.9)");this.maskDrips=Array.from({length:10},()=>S||Math.random()<.4?{x:R+o(-50,50),y:q+o(0,10),len:0,max:o(90,230),w:o(3,7),speed:o(18,45)}:{x:X*p+o(-70,70),y:Y*C+o(-10,40),len:0,max:o(80,230),w:o(2.5,6),speed:o(18,45)}),this.maskDripT=0,this.maskTex.needsUpdate=!0}worldOf(y,S=this.torso){return S.localToWorld(y.clone())}headWorld(){return this.head.localToWorld(this.headC.clone())}}function rn(){let d=new Gt,y=new Ke({color:1708556,roughness:.75}),S=(v,p,C,F,X,Y)=>{let R=new ge(new Sn(v,p,C),y);return R.position.set(F,X,Y),R.castShadow=!0,R.receiveShadow=!0,d.add(R),R};S(.46,.04,.44,0,.46,0);for(let v of[-.2,.2])for(let p of[-.19,.19])S(.035,.46,.035,v,.23,p);for(let v of[-.2,.2])S(.04,.6,.035,v,.78,-.2);return S(.44,.09,.03,0,1.02,-.2),S(.44,.05,.025,0,.8,-.2),d}function ci(d,y){let S=Math.PI/2,v={1:[-Math.PI/2],2:[-Math.PI/2-.62,-Math.PI/2+.62],3:[Math.PI+.62,-Math.PI/2,-.62]};if(y>=0)return[S,...v[d-1]||[]];let p=Math.PI*2/Math.max(2,d);return Array.from({length:d},(C,F)=>S+p*F+(d===2?Math.PI/2:p/2))}let Gi=[];function Rr(d,y,S){if(A=d,H=y,U=S||{},!A)return;let v=A.phase==="lobby",p=A.players.find(R=>R.id===H),C=A.players.slice().sort((R,q)=>p?(R.seat-p.seat+4)%4-(q.seat-p.seat+4)%4:R.seat-q.seat),F=v?Math.max(0,Math.min(4,Math.max(2,C.length+(C.length<4?1:0)))-C.length):0,X=ci(C.length+F,p?0:-1),Y=new Set;C.forEach((R,q)=>{let se=O.get(R.id);se||(se=new Bt(R.id,ze(R.id),R.id===H),se.angle=se.tangle=X[q],O.set(R.id,se)),se.tangle=X[q],se.p=R,se.gone=!!R.gone,R.fate==="shot"&&!se.dead&&Wi(se,!0),R.fate!=="shot"&&se.dead&&v&&$a(se),Wa(se),Y.add(R.id)});for(let[R,q]of O)Y.has(R)||(Xa(q),O.delete(R));for(;Gi.length>F;)u.remove(Gi.pop());for(;Gi.length<F;){let R=rn();u.add(R),Gi.push(R)}Gi.forEach((R,q)=>{let se=X[C.length+q];R.position.set(Math.cos(se)*1.12,0,Math.sin(se)*1.12),R.lookAt(0,0,0)})}function Wa(d){let y=d.p,S=y.file,p=(U.labels&&U.labels[y.id]||{}).stamp,C=S?`${S.name}|${S.size}|${p?p[0]:""}`:"";if(C===d.paperInfo)return;if(d.paperInfo=C,!S){d.paper&&(d.paper.visible=!1);return}let F=Dt(S,p&&p[0],p&&p[1]==="calm");if(d.paper)d.paper.material.map.image=F,d.paper.material.map.needsUpdate=!0;else{let{tex:X,field:Y,w:R,h:q}=nn(128,76),se={uBurn:{value:0},uNoise:{value:X}},ae=new Ke({map:tt(F),roughness:.85,polygonOffset:!0,polygonOffsetFactor:-1});ae.onBeforeCompile=pe=>{pe.uniforms.uBurn=se.uBurn,pe.uniforms.uNoise=se.uNoise,pe.fragmentShader=`uniform float uBurn;
uniform sampler2D uNoise;
`+pe.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float bn = texture2D(uNoise, vec2(vMapUv.x, 1.0 - vMapUv.y)).r;
            if (uBurn > 0.0 && bn < uBurn) discard;
            float be = bn - uBurn;
            diffuseColor.rgb *= mix(0.06, 1.0, uBurn > 0.0 ? smoothstep(0.035, 0.13, be) : 1.0);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
            totalEmissiveRadiance += vec3(1.0, 0.42, 0.08) * (1.0 - smoothstep(0.0, 0.035, be)) * 5.0 * step(0.0001, uBurn);`)},ae.customProgramCacheKey=()=>"df-burn",d.paper=new ge(new _i(.27,.16),ae),d.paper.rotation.x=-Math.PI/2,d.paper.receiveShadow=!0,d.paperU=se,d.paperField={field:Y,w:R,h:q},u.add(d.paper)}d.paper.visible=!0}function Xa(d){u.remove(d.root);for(let y of d.poolParts)u.remove(y);if(d.hose)for(let y of d.hose)u.remove(y);d.run&&u.remove(d.run,d.floorPool);for(let y of d.arms)u.remove(y.up,y.fo,y.flat,y.elbowBall);d.paper&&u.remove(d.paper),d.ash&&u.remove(d.ash),d.label.remove(),W.holder===d&&Wt()}let Ns=()=>A&&(A.phase==="turn"||A.phase==="suspense"||A.phase==="aftermath"&&!U.bangId)?A.turnId:null;function Mi(d,y){let S=O.get(d);S&&(S.holdTarget=y?1:0,S.holdRamp=y?1300:180)}function Cr(d,y){let S=O.get(d);S&&(S.hold=y,S.holdTarget=y,S.holdRamp=0)}function qa(d){let y=O.get(d);y&&(y.holdTarget=1,y.holdRamp=120)}function Ya(d,y){for(let S of[d,y]){let v=O.get(S);v&&(v.shut=.45,v.hold=0,v.holdTarget=0,v.snap.add(h(0,0,-.05)))}(d===H||y===H)&&(ee=Math.max(ee,.35)),xe=.35,us(Vi(),4)}function Vi(){return W.muzzle.getWorldPosition(h())}function Za(){let d=W.muzzle.getWorldPosition(h()),y=W.g.localToWorld(h(.1,.034,0));return d.sub(y).normalize()}function Ja(d,y){let S=O.get(y),v=O.get(d)||S;v&&(v.hold=0,v.holdTarget=0),W.flashT=1;let p=Vi(),C=Za();us(p,14);for(let q=0;q<24;q++)ke.add(vn(p,C));if(ee=1,ie=1,xe=.8,$.vx+=C.z*1.4+o(-.5,.5),$.vz+=-C.x*1.4+o(-.5,.5),!S)return;let F=S.headWorld(),X=d===y,Y=X&&!S.isMe?S.head.localToWorld(S.mouth.clone()):F.clone().addScaledVector(C,-.09);S.wound=S.head.worldToLocal(Y.clone()),S.isMe?(K(),De(F.clone().addScaledVector(C,.3),C,!0)):De(F.clone().addScaledVector(C,.06),C);let R=S.head.worldToLocal(F.clone().addScaledVector(C,.2)).sub(S.headC);S.bloodyMask(R,X),bn(S,X);for(let q of O.values())q.crow&&(q.crow.userData.flap=1.4);S.snapV=(S.snapV||h()).copy(C).multiplyScalar(7),Wi(S,!1),y===H&&(J.deadT=0),window.SFX&&SFX.splat&&setTimeout(()=>SFX.splat(),90)}function Wi(d,y){d.dead=!0,d.deadT=y?5:0,d.thud=!!y,y&&(d.lean=.92,d.headP=1.15),W.holder===d&&setTimeout(()=>{W.holder===d&&(Wt(),on(d))},y?0:140)}function $a(d){for(let y of d.poolParts)y.visible=!1;d.poolLobes=null,d.wound=null,d.soakOn=!1,d.soak.visible=!1,d.soakCanvas.getContext("2d").clearRect(0,0,256,256),d.soakTex.needsUpdate=!0,d.dead=!1,d.poolR=0,d.beats=void 0,d.lean=.24,d.snap.set(0,0,0),d.snapV&&d.snapV.set(0,0,0),d.deadT=0,d.maskDrips=null,d.runDir=null,d.runT=0,d.run&&(d.run.visible=!1),d.floorPool&&d.floorPool.scale.setScalar(.001),d.maskCanvas=ft(d.look),d.maskTex.image=d.maskCanvas,d.maskTex.needsUpdate=!0,d.paperU&&(d.paperU.uBurn.value=0),d.ash&&(d.ash.visible=!1),d.burned=!1,d.isMe&&(J.deadT=-1)}function Ka(d){let y=O.get(d);if(!y||!y.paper||y.burned)return;y.burned=!0;let S=at.find(v=>!v.userData.busy)||null;S&&(S.userData.busy=!0),Oe.push({f:y,t:0,dur:3.8,light:S}),window.SFX&&SFX.burn&&SFX.burn(3.8)}function Qa(){for(let d of O.values())$a(d);On.length=0,ke.list.length=0,et.list.length=0,Ne=0,re.count=0;for(let d of hs)d.count=0,d.instanceMatrix.needsUpdate=!0;for(let d of at)d.intensity=0,d.userData.busy=!1;Oe.length=0,Wt(),W.dropped=!1,J.deadT=-1}function hc(d,y){let S=O.get(y),v=O.get(d);if(!S||!v)return;let p=new Pn({color:new je(1.4,1.6,1.8),transparent:!0,opacity:0,depthWrite:!1,blending:jn}),C=v.head.clone(!0);C.traverse(q=>{q.isMesh&&(q.material=p)}),u.add(C);let F=S.headWorld(),X=h(Math.cos(S.angle),0,Math.sin(S.angle));C.position.copy(F).addScaledVector(X,.35).add(h(0,.05,0)),C.lookAt(F.x,F.y,F.z),C.scale.setScalar(1.3);let Y=performance.now();S.haunted=2.6;let R=()=>{let q=(performance.now()-Y)/2600;if(q>=1){u.remove(C);return}p.opacity=(q<.15?q/.15:q>.75?(1-q)/.25:1)*(.22+.08*Math.sin(q*70)),C.position.y+=6e-4,requestAnimationFrame(R)};R()}let On=[],hi=null,hs=[],w=null,G=null,ne=[];function K(){w||(w=Tt(512,512)[0],G=new gi(w),x&&(x.uniforms.tLens.value=G));let d=w.getContext("2d");d.clearRect(0,0,512,512),d.filter="blur(1.2px)",ne=[];let y=Math.random()<.5?1:-1;for(let S=0;S<5;S++){let v=256+y*o(30,250),p=o(30,360),C=o(9,30),F=o(0,Math.PI*2);for(let Y=0;Y<160;Y++){let R=F+o(-1,1),q=Math.pow(Math.random(),1.7),se=C*(.7+q*3.6);d.fillStyle=`rgba(${o(110,180)|0},0,0,${o(.3,.9)})`,d.beginPath(),d.arc(v+Math.cos(R)*se,p+Math.sin(R)*se,.4+o(.3,2.4)*(1-q*.8),0,Math.PI*2),d.fill()}d.fillStyle=`rgba(${o(110,160)|0},0,0,${o(.82,.95)})`,d.beginPath();let X=o(0,6);for(let Y=0;Y<=48;Y++){let R=Y/48*Math.PI*2,q=C*(.8+.16*Math.sin(R*3+X)+.08*Math.sin(R*7+X*2))*(1+.6*Math.max(0,Math.cos(R-F))**3);Y?d.lineTo(v+Math.cos(R)*q,p+Math.sin(R)*q):d.moveTo(v+Math.cos(R)*q,p+Math.sin(R)*q)}d.fill();for(let Y=0;Y<4;Y++){let R=F+o(-.5,.5),q=C*o(1.4,2.6),se=o(1.5,4);d.beginPath(),d.ellipse(v+Math.cos(R)*q,p+Math.sin(R)*q,se*o(2,4),se,R,0,Math.PI*2),d.fill()}if(C>15)for(let Y=0;Y<(C>24?2:1);Y++)ne.push({x:v+o(-C,C)*.5,y:p+C*.4,len:0,max:o(70,280),w:o(2.2,4.8),sp:o(90,220)})}d.filter="none",G.needsUpdate=!0}function j(d){if(!ne.length)return;let y=w.getContext("2d");y.strokeStyle="rgba(130,0,0,.95)",y.fillStyle="rgba(130,0,0,.95)",y.lineCap="round";let S=!1;for(let v of ne){if(v.len>=v.max)continue;let p=Math.min(v.max-v.len,d*v.sp*(1-v.len/v.max*.7));v.x0===void 0&&(v.x0=v.x,v.ph=o(0,6));let C=v.w*(1-v.len/v.max*.55),F=v.x0+Math.sin((v.len+p)*.035+v.ph)*2.5;y.lineWidth=C,y.beginPath(),y.moveTo(v.x,v.y+v.len),v.len+=p,y.lineTo(F,v.y+v.len),y.stroke(),v.x=F,S=!0,v.len>=v.max&&(y.beginPath(),y.ellipse(v.x,v.y+v.len+C*.3,C*.75,C,0,0,Math.PI*2),y.fill())}S?G.needsUpdate=!0:ne=[]}function De(d,y,S){let v=a?60:640;for(let p=0;p<v;p++){let C=Math.random()<.82?.45:1.2,F=y.clone().add(h(o(-C,C),o(-C*.5,C),o(-C,C))).normalize(),X=o(1.2,6.5)*(Math.random()<.15?.4:1);On.push({x:d.x,y:d.y,z:d.z,vx:F.x*X,vy:F.y*X+o(0,1),vz:F.z*X,t:0,r:Math.random()<.8?o(.002,.006):o(.007,.013)})}for(let p=0;p<90;p++){let C=y.clone().add(h(o(-.6,.6),o(-.4,.5),o(-.6,.6))).normalize();et.add({x:d.x,y:d.y,z:d.z,vx:C.x*o(.5,3.2),vy:C.y*o(.3,1.6),vz:C.z*o(.5,3.2),t:0,life:o(.4,1.1),drag:6,rise:-.25,color:()=>[.42,.008,.016],alpha:F=>.34*(1-F),size:F=>.014+F*.09})}for(let p=0;p<(S?0:40);p++){let C=y.clone().multiplyScalar(-1).add(h(o(-.5,.5),o(-.3,.5),o(-.5,.5))).normalize(),F=o(.6,2.2);On.push({x:d.x-y.x*.08,y:d.y-y.y*.08,z:d.z-y.z*.08,vx:C.x*F,vy:C.y*F,vz:C.z*F,t:0,r:o(.001,.003)})}}function Ze(){let[d,y]=Tt(256,256);y.fillStyle="#fff",y.strokeStyle="#fff";let S=96,v=128;y.beginPath();for(let p=0;p<=30;p++){let C=p/30*Math.PI*2,F=34+o(-9,9)+Math.sin(C*5)*6,X=S+Math.cos(C)*F*1.15,Y=v+Math.sin(C)*F;p?y.lineTo(X,Y):y.moveTo(X,Y)}y.fill();for(let p=0;p<8;p++){let C=o(-.45,.45),F=o(48,118),X=o(2.5,10),Y=S+Math.cos(C)*F,R=v+Math.sin(C)*F;y.lineWidth=X*.65,ye(y,S+Math.cos(C)*26,v+Math.sin(C)*26,Y,R),y.beginPath(),y.ellipse(Y,R,X*1.7,X,C,0,Math.PI*2),y.fill()}for(let p=0;p<26;p++){let C=o(-1.2,1.2),F=o(40,125);y.beginPath(),y.arc(S+Math.cos(C)*F,v+Math.sin(C)*F,o(.8,3.5),0,Math.PI*2),y.fill()}return new gi(d)}let Ce=new Lt,Be=new hn,Qe=h(),dt=h(),Mt=h(),Je=h(0,0,1);function Rt(d,y,S,v,p,C){let F=hs[Math.random()*hs.length|0];if(!F||F.count>=F.instanceMatrix.count)return;let X=Math.hypot(v,p),Y=C*o(4.5,9)*(y>.1?1:1.4);Be.setFromAxisAngle(l,Math.atan2(-p,v)).multiply(new hn().setFromAxisAngle(h(1,0,0),-Math.PI/2)),Ce.compose(dt.set(d,y+.0012+F.count*15e-7,S),Be,Qe.set(Y*(1+Math.min(1.5,X*.25)),Y,1)),F.setMatrixAt(F.count++,Ce),F.instanceMatrix.needsUpdate=!0}function sn(d){for(let S=On.length-1;S>=0;S--){let v=On[S];v.t+=d,v.vy-=9.8*d,v.x+=v.vx*d,v.y+=v.vy*d,v.z+=v.vz*d;let p=Math.hypot(v.x,v.z);if(v.y<=.76+.002&&p<.78&&v.vy<0){Rt(v.x,.76,v.z,v.vx,v.vz,v.r),On.splice(S,1);continue}if(v.y<=.002){Rt(v.x,0,v.z,v.vx,v.vz,v.r),v.drip&&window.SFX&&SFX.drip&&SFX.drip(),On.splice(S,1);continue}v.t>4&&On.splice(S,1)}let y=0;for(let S of On){if(y>=hi.instanceMatrix.count)break;Mt.set(S.vx,S.vy,S.vz);let v=Mt.length();Be.setFromUnitVectors(Je,Mt.normalize()),hi.setMatrixAt(y++,Ce.compose(dt.set(S.x,S.y,S.z),Be,Qe.set(S.r,S.r,S.r*(1+Math.min(7,v*.9)))))}hi.count=y,hi.instanceMatrix.needsUpdate=!0}function Vt(d,y){if(!d.poolAt||!d.runDir)return;d.runT+=y,d.run||(d.run=new ge(new _i(1,1),new Ke({color:4588043,roughness:.06,envMapIntensity:1.2,transparent:!0,alphaMap:Pe(),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d.floorPool=new ge(new Xn(1,40),new Ke({color:3801353,roughness:.08,envMapIntensity:1.2,transparent:!0,alphaMap:Pe(),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),d.floorPool.rotation.x=-Math.PI/2,d.floorPool.scale.setScalar(.001),u.add(d.run,d.floorPool));let S=Math.hypot(d.poolAt.x,d.poolAt.z),v=Math.max(0,.78-S),p=Math.max(0,Math.min(1,(d.runT-2.5)/5)),C=v*p+.001,F=d.poolAt.clone().setY(.76+.0022).addScaledVector(d.runDir,C/2);if(d.run.position.copy(F),d.run.quaternion.setFromAxisAngle(l,Math.atan2(-d.runDir.z,d.runDir.x)).multiply(new hn().setFromAxisAngle(h(1,0,0),-Math.PI/2)),d.run.scale.set(C,.045,1),d.run.visible=!0,p>=1){let X=h(d.runDir.x*.785,.75,d.runDir.z*.785);d.dripT=(d.dripT||0)-y;let Y=Math.max(.25,.3+(d.runT-7.5)*.06);d.dripT<=0&&d.runT<40&&(d.dripT=o(Y,Y*2),On.push({x:X.x,y:X.y,z:X.z,vx:d.runDir.x*.05,vy:0,vz:d.runDir.z*.05,t:0,r:o(.003,.005),drip:!0}));let R=Math.min(1,(d.runT-7.5)/20);d.floorPool.position.set(X.x+d.runDir.x*.02,.002,X.z+d.runDir.z*.02),d.floorPool.scale.set(.01+R*.16,.01+R*.12,1)}}function kt(d,y){if(a||d.beats===void 0||d.beats>=7||!d.poolAt||(d.pulseT-=y,d.pulseT>0))return;d.beats++,d.pulseT=.62+d.beats*.12;let S=d.head.localToWorld((d.wound||d.temple).clone()),v=S.clone().sub(d.headWorld()).setY(0).normalize(),p=1-d.beats/8;for(let C=0;C<26*p+6;C++){let F=v.clone().add(h(o(-.35,.35),o(.3,.9),o(-.35,.35))).normalize(),X=o(.5,1.7)*p;On.push({x:S.x,y:S.y,z:S.z,vx:F.x*X,vy:F.y*X,vz:F.z*X,t:0,r:o(.002,.005)})}window.SFX&&SFX.drip&&d.beats<4&&SFX.drip()}function xn(d){if(!d.poolParts.length){let S=[4194826,4850444,3670280,4522506,1966339];for(let v=0;v<5;v++){let p=new ge(new Xn(1,40),new ma({color:S[v],roughness:v===4?.22:.1,metalness:0,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.3,transparent:!0,alphaMap:Pe(),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-v,polygonOffsetUnits:-2-v}));p.rotation.x=-Math.PI/2,p.renderOrder=1+v,p.receiveShadow=!0,u.add(p),d.poolParts.push(p)}}let y=[[-.07,0,.19,.15,2],[-.16,.03,.13,.1,3.5],[-.05,.13,.11,.08,4.5],[.03,-.11,.09,.07,6],[-.1,0,.085,.065,8]];d.poolLobes=y.map(([S,v,p,C,F])=>({a:S*o(.7,1.3),b:v*o(.6,1.4),rx:p*o(.85,1.15),ry:C*o(.85,1.15),tau:F,rot:o(0,6.3)})),d.poolT=0;for(let S of d.poolParts)S.visible=!0,S.scale.setScalar(.001)}function $e(d,y){if(!d.poolLobes||!d.poolAt)return;d.poolT+=y;let S=h(-d.runDir.z,0,d.runDir.x);d.poolLobes.forEach((v,p)=>{let C=d.poolParts[p],F=1-Math.exp(-d.poolT/v.tau);C.position.set(d.poolAt.x+d.runDir.x*v.a+S.x*v.b,.76+.002+p*3e-4,d.poolAt.z+d.runDir.z*v.a+S.z*v.b),C.scale.set(.01+v.rx*F,.01+v.ry*F,1),C.rotation.z=v.rot})}function bn(d,y){d.isMe||a||(d.soakCanvas.getContext("2d").clearRect(0,0,256,256),d.soak.visible=!0,d.soakOn=!0,d.soakT=0,d.soakTick=0,d.soakStreams=Array.from({length:y?12:8},()=>({x:128+o(-48,48),y:o(28,50),len:0,max:o(50,175),w:o(3,10),speed:o(14,42)})))}function Ut(d,y){if(!d.soakOn||(d.soakT+=y,d.soakT>18))return;let S=d.soakCanvas.getContext("2d");S.strokeStyle="rgba(255,255,255,.9)",S.lineCap="round";for(let C of d.soakStreams)C.len>=C.max||(S.lineWidth=C.w*(1-C.len/C.max*.45),C.x0===void 0&&(C.x0=C.x,C.ph=o(0,6)),S.beginPath(),S.moveTo(C.x,C.y+C.len),C.len+=y*C.speed*(1-C.len/C.max*.6),C.x=C.x0+Math.sin(C.len*.05+C.ph)*2,S.lineTo(C.x,C.y+C.len),S.stroke());let v=Math.min(64,10+d.soakT*7),p=S.createRadialGradient(128,36,0,128,36,v);p.addColorStop(0,"rgba(255,255,255,.22)"),p.addColorStop(1,"rgba(255,255,255,0)"),S.fillStyle=p,S.beginPath(),S.ellipse(128,36,v*1.3,v,0,0,Math.PI*2),S.fill(),d.soakTick+=y,d.soakTick>.15&&(d.soakTick=0,d.soakTex.needsUpdate=!0)}function Si(d,y){if(d.maskDripT=(d.maskDripT||0)+y,d.maskDripT>9||a)return;let S=d.maskCanvas.getContext("2d"),v=!1;for(let p of d.maskDrips){if(p.len>=p.max)continue;let C=y*p.speed;S.strokeStyle="rgba(92,4,10,.95)",S.lineCap="round",S.lineWidth=p.w,p.x0===void 0&&(p.x0=p.x,p.ph=o(0,6)),S.beginPath(),S.moveTo(p.x,p.y+p.len),p.len+=C,p.x=p.x0+Math.sin(p.len*.04+p.ph)*2.2,S.lineTo(p.x,p.y+p.len),S.stroke(),v=!0}d.maskTick=(d.maskTick||0)+y,v&&d.maskTick>.12&&(d.maskTick=0,d.maskTex.needsUpdate=!0)}function vn(d,y){let S=y.clone().add(h(o(-.4,.4),o(-.4,.4),o(-.4,.4))).normalize(),v=o(2,6);return{x:d.x,y:d.y,z:d.z,vx:S.x*v,vy:S.y*v,vz:S.z*v,t:0,life:o(.1,.3),drag:3,rise:0,color:()=>[1,.7,.3],alpha:p=>1-p,size:()=>.012}}function us(d,y){if(!a)for(let S=0;S<y;S++)et.add({x:d.x,y:d.y,z:d.z,vx:o(-.1,.1),vy:o(.05,.25),vz:o(-.1,.1),t:0,life:o(1.2,2.4),drag:1,rise:.12,color:()=>[.18,.17,.16],alpha:v=>.28*(1-v),size:v=>.05+v*.25})}function bi(d,y,S,v=.76+.0015){if(Ne>=re.instanceMatrix.count)return;let p=new Lt().compose(h(d,v+Ne*2e-6,y),new hn().setFromEuler(new Hn(-Math.PI/2,0,o(0,6.3))),h(S*o(1,1.8),S,1));re.setMatrixAt(Ne++,p),re.count=Ne,re.instanceMatrix.needsUpdate=!0}function Ei(d){sn(d);let y=(S,v)=>{let p=Math.exp(-(S.drag||0)*v);return S.vx*=p,S.vy*=p,S.vz*=p,S.vy+=(S.rise||0)*v,S.x+=S.vx*v,S.y+=S.vy*v,S.z+=S.vz*v,!0};ke.step(d,y),et.step(d,y);for(let S=Oe.length-1;S>=0;S--){let v=Oe[S],p=v.f;v.t+=d;let C=v.t/v.dur;p.paperU.uBurn.value=Math.min(1.2,C*1.12);let{field:F,w:X,h:Y}=p.paperField,R=p.paperU.uBurn.value,q=0;for(let ae=0;ae<80;ae++){let pe=Math.random()*F.length|0,be=F[pe]-R;if(be<0||be>.05)continue;q++;let Ge=pe%X/X,Ve=Math.floor(pe/X)/Y,xt=p.paper.localToWorld(h((Ge-.5)*.27,(.5-Ve)*.16,.002));Math.random()<.7&&ke.add({x:xt.x,y:xt.y,z:xt.z,vx:o(-.03,.03),vy:o(.12,.3),vz:o(-.03,.03),t:0,life:o(.35,.8),drag:.5,rise:.25,color:_e=>_e<.3?[1,.78,.4]:_e<.65?[1,.42,.1]:[.6,.12,.03],alpha:_e=>.85*(1-_e),size:_e=>.05*(1-_e*.6)}),Math.random()<.14&&ke.add({x:xt.x,y:xt.y,z:xt.z,vx:o(-.08,.08),vy:o(.2,.5),vz:o(-.08,.08),t:0,life:o(1,2.4),drag:.3,rise:.05,color:()=>[1,.6,.2],alpha:_e=>(1-_e)*o(.5,1),size:()=>.006}),Math.random()<.1&&et.add({x:xt.x,y:xt.y+.05,z:xt.z,vx:o(-.03,.03),vy:o(.1,.2),vz:o(-.03,.03),t:0,life:o(1.8,3),drag:.4,rise:.06,color:()=>[.1,.09,.08],alpha:_e=>.35*(1-_e),size:_e=>.06+_e*.3})}let se=p.paper.getWorldPosition(h());v.light&&(v.light.position.set(se.x,se.y+.12,se.z),v.light.intensity=Math.min(4,q*.18)*o(.75,1.25)),R>=1.15&&(v.light&&(v.light.intensity=0,v.light.userData.busy=!1),Oe.splice(S,1),p.ash||(p.ash=new ge(new Xn(.13,24),new Ke({color:789258,roughness:1,transparent:!0,alphaMap:Pe(),polygonOffset:!0,polygonOffsetFactor:-1})),p.ash.rotation.x=-Math.PI/2,p.ash.scale.set(1,.6,1),u.add(p.ash)),p.ash.position.copy(se).setY(.76+.001),p.ash.visible=!0)}}function Pt(d,y,S,v,p){let C=y.clone().sub(d),F=C.length()||1e-4,X=C.clone().divideScalar(F);F=Math.max(Math.abs(S-v)+.01,Math.min(S+v-.005,F));let Y=(S*S-v*v+F*F)/(2*F),R=Math.sqrt(Math.max(0,S*S-Y*Y)),q=p.clone().addScaledVector(X,-p.dot(X)).normalize(),se=d.clone().addScaledVector(X,Y).addScaledVector(q,R),ae=d.clone().addScaledVector(X,F);return{E:se,H:ae}}function Yt(d,y,S){d.position.copy(y).add(S).multiplyScalar(.5),d.quaternion.setFromUnitVectors(l,S.clone().sub(y).normalize())}function Ln(d,y){let S=d.clone().normalize(),v=new k().crossVectors(S,y).normalize(),p=new k().crossVectors(v,S).normalize();return new hn().setFromRotationMatrix(new Lt().makeBasis(S,p,v))}function Wt(){if(W.holder){W.pos.copy(W.g.position);let d=h(1,0,0).applyQuaternion(W.g.quaternion);W.yaw=Math.atan2(-d.z,d.x)}W.holder=null}function on(d){let y=h(Math.cos(d.angle),0,Math.sin(d.angle));W.target.set(y.x*.45+o(-.06,.06),.76+.016,y.z*.45+o(-.06,.06)),W.tyaw=o(0,6.3),W.dropped=!0}function ni(d){if(!A)return;let y=performance.now()/1e3,S=Ns(),v=S?O.get(S):null,p=A.aimId?O.get(A.aimId):null,C=A.phase,F=C==="turn"||C==="suspense";if(W.holder&&W.holder!==v&&!W.holder.dead&&Wt(),!v&&!W.holder&&!W.dropped&&(W.target.set(0,.76+.016,0),W.tyaw=.4),v&&W.holder!==v&&!v.dead){let R=h(Math.cos(v.angle),0,Math.sin(v.angle));W.target.set(R.x*.6-R.z*.1,.76+.016,R.z*.6+R.x*.1),W.tyaw=-v.angle+Math.PI,W.dropped=!1}for(let R of O.values()){R.angle+=(R.tangle-R.angle)*(1-Math.exp(-4*d)),R.root.position.set(Math.cos(R.angle)*1.12,0,Math.sin(R.angle)*1.12),R.root.lookAt(0,0,0);let q=R===v,se=F&&p===R&&v&&v!==R;R.holdRamp&&(R.hold=c(R.hold,R.holdTarget,R.holdTarget>R.hold?1e3/R.holdRamp*1.6:12,d)),R.breath+=d*Math.PI*2*(.22+te*.5+(q?.25:0));let ae=Math.sin(R.breath),pe=.24+ae*.014,be=.4,Ge=0,Ve=0,xt=H&&O.get(H)&&!R.isMe?g.position.clone():null,_e;if(q?_e=p&&p!==R?p.headWorld():xt:v&&p&&p!==v&&F?_e=p.isMe?xt:p.headWorld():v&&!v.isMe?_e=xt?xt.lerp(v.headWorld(),.55):v.headWorld():_e=xt||(v?v.headWorld():W.g.position),_e){let Ft=R.root.worldToLocal(_e.clone());Ve=Math.max(-1.1,Math.min(1.1,Math.atan2(Ft.x,Ft.z))),Ge=Ve*.25}if(!R.dead&&!a&&(Ve+=Math.sin(y*.41+R.seed)*.07,be+=Math.sin(y*.27+R.seed*1.7)*.035,q||(pe+=Math.sin(y*1.5+R.seed)*.045*te)),R.dead?(pe=.92,be=1.15,Ge=R.yaw,Ve=0):q&&(!p||p===R)&&C!=="aftermath"?(be=.02+R.hold*.05,pe=.26):q?(be=.05,pe=.1):se&&(be=0,pe=.05),R.lean=c(R.lean,pe,R.dead?3.2:4,d),R.yaw=c(R.yaw,Ge,3,d),R.headP=c(R.headP,be,4,d),R.headY=c(R.headY,Ve*.75,4,d),R.snapV=R.snapV||h(),R.snapV.addScaledVector(R.snap,-140*d).multiplyScalar(Math.exp(-9*d)),R.snap.addScaledVector(R.snapV,d),!R.dead&&!a&&Math.random()<d*(.03+te*.35)&&R.snapV.add(h(o(-.6,.6),o(-.3,.3),o(-.6,.6))),R.dead){R.deadT+=d;for(let Ft of[2.3,3.9])R.deadT-d<Ft&&R.deadT>=Ft&&!a&&(R.snapV.add(h(o(-1,1),.4,o(-1,1))),R.twitch=.18)}if(R.twitch=Math.max(0,(R.twitch||0)-d),R.dead&&!R.thud&&R.lean>.86&&(R.thud=!0,window.SFX&&SFX.thud&&SFX.thud(),R.poolAt=R.headWorld(),R.runT=0,R.pulseT=0,R.beats=0,R.runDir=h(R.poolAt.x,0,R.poolAt.z).normalize(),xn(R),!a))for(let Ft=0;Ft<110;Ft++){let qt=o(0,Math.PI*2),Gn=o(.25,1.3);On.push({x:R.poolAt.x,y:.76+.03,z:R.poolAt.z,vx:Math.cos(qt)*Gn,vy:o(.4,1.4),vz:Math.sin(qt)*Gn,t:0,r:o(.002,.006)})}R.dead&&R.thud&&(R.poolR=Math.min(1,R.poolR+d/3.5),Vt(R,d),kt(R,d)),R.dead&&R.maskDrips&&Si(R,d),R.dead&&Ut(R,d),$e(R,d);let qe=a?0:(q?R.hold*.006+(C==="suspense"?.004:0):0)+(se?.006:0)+(R.haunted>0?.01:0);R.haunted=Math.max(0,(R.haunted||0)-d),R.torso.rotation.set(R.lean+R.snap.y*.3,R.yaw,R.dead?.22:Math.sin(R.breath*.5)*.01),R.torso.position.set(o(-qe,qe),.5+ae*.003,-.05+o(-qe,qe));let Ee=R.root.worldToLocal(R.root.position.clone().add(R.snap)).sub(R.root.worldToLocal(R.root.position.clone()));R.head.rotation.set(R.headP+Ee.z*1.2,R.headY-Ee.x*1.2,R.dead?.3:.08),R.root.updateMatrixWorld(!0),R.animate(d,y),R.shut=Math.max(0,R.shut-d);let Fe=q&&C==="suspense"&&(!p||p===R)||R.shut>0;R.wide=c(R.wide,se?1:0,6,d);let Ye=_e?R.head.worldToLocal(_e.clone()):h(0,-.4,1);for(let Ft of R.pupils){let qt=Ye.clone().sub(Ft.base).normalize();Ft.m.position.copy(Ft.base).add(h(qt.x*.006,qt.y*.004,0)),Ft.m.visible=!R.dead&&!Fe,Ft.m.scale.setScalar(1-R.wide*.4)}R.eyeball&&(_e&&R.eyeball.lookAt(_e),R.eyeball.rotateY(-Math.PI/2),R.eyeball.visible=!Fe||R.dead);let It=ae*.004+(se?.014:0),St=R.worldOf(h(-.165,.425+It,.03)),zt=R.worldOf(h(.165,.425+It,.03)),Xt=h(0,0,1).applyQuaternion(R.root.quaternion),fn=h(-1,0,0).applyQuaternion(R.root.quaternion),En=Ft=>R.root.localToWorld(h(Ft*(R.isMe?.2:.15),.76+.02,R.isMe?.56:.42)),Qt=R.arms[0],Zt=R.arms[1],ln=En(-1),Bn=Xt.clone(),Pr=l.clone(),Us=W.holder===R,ja=q&&(!p||p===R)&&C!=="aftermath"&&!R.dead;if(R.dead)ln=R.root.localToWorld(h(-.3+(R.twitch>0?.04:0),.76+.02+(R.twitch>0?.03:0),.55));else if(q&&!Us)ln=W.g.position.clone().add(h(0,.03,0));else if(q&&C==="aftermath")ln=En(-1).add(h(0,.04,0)),Bn=Xt.clone();else if(ja){let Ft,qt;if(R.isMe){let Gn=g,qi=h(1,0,0).applyQuaternion(Gn.quaternion),eo=h(0,1,0).applyQuaternion(Gn.quaternion),Yh=h(0,0,-1).applyQuaternion(Gn.quaternion);Ft=Gn.position.clone().addScaledVector(eo,-.08).addScaledVector(Yh,.03),qt=Yh.clone().multiplyScalar(-.8).addScaledVector(eo,.55).addScaledVector(qi,.04).normalize()}else Ft=R.head.localToWorld(R.mouth.clone()),qt=Xt.clone().multiplyScalar(-.84).addScaledVector(fn,-.42).addScaledVector(l,.3).normalize();Bn=qt,Pr=l.clone().addScaledVector(qt,-l.dot(qt)).normalize(),ln=Ft.clone().addScaledVector(qt,-.21).addScaledVector(Pr,-.066)}else if(q){let Ft=p.headWorld();if(R.isMe){let qt=g,Gn=h(1,0,0).applyQuaternion(qt.quaternion),qi=h(0,1,0).applyQuaternion(qt.quaternion),eo=h(0,0,-1).applyQuaternion(qt.quaternion);ln=qt.position.clone().addScaledVector(eo,.48).addScaledVector(Gn,.15).addScaledVector(qi,-.11),Bn=Ft.clone().sub(ln.clone().addScaledVector(qi,.066)).normalize(),Pr=qi.clone()}else{let qt=Ft.clone().sub(St),Gn=qt.length();qt.normalize(),Bn=qt,Pr=l.clone(),ln=St.clone().addScaledVector(qt,Math.min(.31+.29-.07,Math.max(.22,Gn-.56)))}}Us&&R.hold>0&&!a&&ln.add(h(o(-1,1),o(-1,1),o(-1,1)).multiplyScalar(R.hold*.004)),Qt.init||(Qt.hand.copy(ln),Qt.init=!0);let df=q&&!Us?7:6.5;m(Qt.hand,ln,df,d),R.gunAxis.lerp(Bn,1-Math.exp(-9*d)).normalize(),R.gunUp=(R.gunUp||l.clone()).lerp(Pr,1-Math.exp(-9*d)).normalize();let ff=l.clone().multiplyScalar(-1).addScaledVector(fn,.7).addScaledVector(Xt,-.4),Vh=R.isMe?g.position.clone().add(h(0,-.3,0)).addScaledVector(fn,.24).addScaledVector(Xt,-.1):St,zn=Pt(Vh,Qt.hand,.31,.29,ff);if(Yt(Qt.up,Vh,zn.E),Yt(Qt.fo,zn.E,zn.E.clone().lerp(zn.H,.88)),Qt.elbowBall.position.copy(zn.E),R.isMe&&Us&&!ja){let Ft=g.quaternion,qt=h(1,0,0).applyQuaternion(Ft),Gn=h(0,1,0).applyQuaternion(Ft),qi=zn.H.clone().addScaledVector(R.gunAxis,-.3).addScaledVector(Gn,-.34).addScaledVector(qt,.13);Yt(Qt.fo,qi,qi.clone().lerp(zn.H,.9))}Qt.flat.visible=!Us,Qt.flat.position.copy(zn.H),Qt.flat.quaternion.copy(Ln(zn.H.clone().sub(zn.E).setY(0).lengthSq()>1e-6?zn.H.clone().sub(zn.E).setY(0):Xt,l)),Qt.flat.rotateY(Math.PI/2),Qt.H=zn.H,q&&!Us&&!R.dead&&zn.H.distanceTo(W.g.position)<.07&&W.g.position.distanceTo(W.target)<.03&&(W.holder=R,window.SFX&&SFX.clack&&SFX.clack());let Wh=R.dead?R.root.localToWorld(h(.3,.76+.02,.52)):se&&!R.isMe?R.head.localToWorld(h(.06,.02,.2)):ja?R.root.localToWorld(h(R.isMe?.22:.17,.76+.03,R.isMe?.5:.37)):En(1);Zt.init||(Zt.hand.copy(Wh),Zt.init=!0),m(Zt.hand,Wh,5,d);let Xh=R.isMe?g.position.clone().add(h(0,-.3,0)).addScaledVector(fn,-.24).addScaledVector(Xt,-.1):zt,ui=Pt(Xh,Zt.hand,.31,.29,l.clone().multiplyScalar(-1).addScaledVector(fn,-.7).addScaledVector(Xt,-.4));Yt(Zt.up,Xh,ui.E),Yt(Zt.fo,ui.E,ui.E.clone().lerp(ui.H,.88)),Zt.elbowBall.position.copy(ui.E),Zt.flat.position.copy(ui.H),Zt.flat.quaternion.copy(Ln(ui.H.clone().sub(ui.E).setY(0).lengthSq()>1e-6?ui.H.clone().sub(ui.E).setY(0):Xt,l)),Zt.flat.rotateY(Math.PI/2);for(let Ft of R.arms)Ft.up.visible=Ft.elbowBall.visible=R.op>.3&&!R.isMe,Ft.fo.visible=R.op>.3;let qh=R.dead?0:Math.min(1,te*1.3)*(.6+.4*Math.sin(y*.7+R.seed));if(Qt.curl=c(Qt.curl,R.dead?.4:0,6,d),de(Qt.flat,Qt.curl,q?0:qh,y,R.seed),Zt.curl=c(Zt.curl,ja||q&&C==="suspense"?1:R.dead?.4:0,6,d),de(Zt.flat,Zt.curl,q||se?0:qh,y,R.seed+1.3),R.paper){let Ft=h(Math.cos(R.angle),0,Math.sin(R.angle)),qt=R.isMe?.3:.47;R.paper.position.set(Ft.x*qt,.76+.0025,Ft.z*qt),R.paper.rotation.set(-Math.PI/2,0,Math.PI/2-R.angle+.06)}R.op=c(R.op,R.gone&&!R.dead?.2:1,3,d)}W.flashT=Math.max(0,W.flashT-d*11),W.flash.material.opacity=W.flashT,W.flash.material.rotation=o(0,6.3),W.flashLight.intensity=W.flashT*30;let X=W.holder;if(W.fist.visible=!!X,X&&W.fistMat!==X.handMat&&(W.fist.traverse(R=>{R.isMesh&&(R.material=X.handMat)}),W.fistMat=X.handMat),X){let R=X.arms[0].H||X.arms[0].hand,q=Ln(X.gunAxis,X.gunUp||l),se=h(-.02,-.032,0).applyQuaternion(q);W.g.position.copy(R).sub(se),W.g.quaternion.copy(q),W.hammerVal=X.hold}else{m(W.g.position,W.target,4.5,d),W.yaw+=Math.atan2(Math.sin(W.tyaw-W.yaw),Math.cos(W.tyaw-W.yaw))*(1-Math.exp(-4*d));let R=new hn().setFromEuler(new Hn(Math.PI/2,0,0));W.g.quaternion.copy(new hn().setFromAxisAngle(l,W.yaw).multiply(R)),W.hammerVal=c(W.hammerVal,0,10,d)}W.hammer.rotation.z=W.hammerVal*.9;let Y=X&&p&&p!==X&&F;if(W.laser.visible=W.dot.visible=!!Y,Y){let R=Vi(),q=p.isMe?g.position.clone():p.headWorld();if(p.isMe){let se=q.clone().sub(R);q=R.clone().addScaledVector(se.normalize(),Math.max(.05,R.distanceTo(g.position)-.35)),W.dot.visible=!1}Yt(W.laser,R,q),W.laser.scale.set(1,R.distanceTo(q),1),W.dot.position.copy(q).add(h(o(-1,1),o(-1,1),o(-1,1)).multiplyScalar(X.hold*.006))}Ei(d)}let Xi=null;function af(d){if(Xi){g.position.copy(Xi.pos),g.lookAt(Xi.look),g.fov=Xi.fov||30,g.updateProjectionMatrix();return}let y=H&&O.get(H),S=Ns()?O.get(Ns()):null,v,p;if(y){v=y.headWorld().clone();let q=h(Math.cos(y.angle),0,Math.sin(y.angle));p=h(0,.9,0).addScaledVector(q,-.3);let se=A&&A.aimId?O.get(A.aimId):null,ae=S===y?se&&se!==y?se.headWorld():null:S?S.headWorld():null;ae&&p.lerp(ae,.45),S===y&&(!se||se===y)&&A&&(A.phase==="turn"||A.phase==="suspense")&&p.lerp(v.clone().addScaledVector(q,-.4).add(h(0,-.3,0)),.6)}else v=h(0,1.85,2.45),p=h(0,.76,0);J.look=J.look?m(J.look,p,3,d):p.clone(),J.pos=J.pos?m(J.pos,v,6,d):v.clone(),g.position.copy(J.pos),g.lookAt(J.look),J.yaw=c(J.yaw,J.mx*.08,4,d),J.pitch=c(J.pitch,J.my*.05,4,d),g.rotateY(-J.yaw),g.rotateX(-J.pitch);let C=performance.now()/1e3,F=A&&y&&A.aimId===H&&A.turnId!==H&&(A.phase==="turn"||A.phase==="suspense"),X=(F?.6:0)+(y&&y.hold)*.5+(A&&A.phase==="suspense"&&(A.turnId===H||F)?.5:0);if(!a){g.position.y+=Math.sin(C*(1.3+te*2))*.004;let R=ee*.03+X*.003;g.rotateZ(o(-R,R)),g.rotateX(o(-R,R)*.6)}if(ee=Math.max(0,ee-d*1.8),J.deadT>=0&&y){J.deadT+=d;let R=Math.min(1,J.deadT/1.1),q=R*R*(3-2*R);g.position.y-=q*.36,g.position.addScaledVector(h(-Math.cos(y.angle),0,-Math.sin(y.angle)),q*.28),g.rotateZ(q*1.25),g.rotateX(-q*.5)}let Y=55-(y?y.hold*6:0)-(F?4:0);g.fov=c(g.fov,Y,5,d),g.updateProjectionMatrix()}function Fh(){if(A)for(let d of O.values()){let y=d.p;if(!y)continue;let S=U.labels&&U.labels[y.id]||{},v=[y.id===A.hostId?"host":"",y.id===H?"you":""].filter(Boolean).join(" \xB7 ");d.label.querySelector("b").textContent=y.name.toUpperCase()+(v?`  ${v}`:""),d.label.querySelector("span").textContent=S.state||"",d.label.classList.toggle("turn",!!S.turn),d.label.classList.toggle("dead",y.fate==="shot"),d.label.querySelector("i").style.display=S.turn&&A.phase==="turn"?"":"none",U.canAim&&y.alive&&(y.id!==H||A.aimId!==H)?d.label.dataset.aimable="1":delete d.label.dataset.aimable,Wa(d)}}function of(){let d=E.clientWidth,y=E.clientHeight;for(let S of O.values()){if(S.isMe){S.label.style.display="none";continue}let v=S.headWorld().add(h(0,.27,0)).project(g),p=v.z<1&&v.z>-1;S.label.style.display=p?"":"none",S.label.style.transform=`translate(${((v.x+1)/2*d).toFixed(1)}px, ${((1-v.y)/2*y).toFixed(1)}px) translate(-50%, -100%)`;let C=S.label.querySelector("em");C&&z!==null&&A&&A.turnId===S.id&&(C.style.transform=`scaleX(${z})`)}}function Oh(d){let y=E.getBoundingClientRect(),S=d.clone().project(g);return{x:y.left+(S.x+1)/2*y.width,y:y.top+(1-S.y)/2*y.height}}function lf(d){let y=O.get(d);if(!y||!E)return null;if(y.isMe){let S=E.getBoundingClientRect();return{x:S.left+S.width/2,y:S.bottom-40}}return Oh(y.headWorld().add(h(0,.33,0)))}function cf(d){let y=O.get(d);if(!y||!E)return null;let S=h(Math.cos(y.angle),0,Math.sin(y.angle)),v=y.isMe?.3:.47;return Oh(h(S.x*v,.76,S.z*v))}let hf={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.03},uVig:{value:.25},uAb:{value:0},uRed:{value:0},tLens:{value:null},uLens:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse, tLens; uniform float uTime, uGrain, uVig, uAb, uRed, uLens; varying vec2 vUv;
      float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime * 3.7) * 43758.5453); }
      void main(){
        vec2 c = vUv - 0.5;
        float ab = uAb * 0.04 * dot(c, c) * 4.0;
        vec3 col = vec3(texture2D(tDiffuse, vUv + c * ab).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - c * ab).b);
        float v = smoothstep(0.95, 0.25, length(c) * (1.0 + uVig));
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        float mx = max(col.r, 1e-4), red = smoothstep(0.72, 0.93, (col.r - max(col.g, col.b)) / mx);
        col = mix(vec3(lum), col, mix(0.6, 1.1, red));
        col.r *= 1.0 + red * 0.06;
        col += vec3(-0.012, 0.0, 0.016) * (1.0 - smoothstep(0.0, 0.25, lum));
        col *= mix(vec3(1.0), vec3(1.07, 1.0, 0.88), smoothstep(0.3, 0.9, lum));
        col *= mix(0.08, 1.0, v);
        col = mix(col, col * vec3(1.5, 0.45, 0.4), uRed);
        if (uLens > 0.0) { float m = texture2D(tLens, vUv).a; vec3 bl = mix(vec3(0.3, 0.0, 0.016), vec3(0.11, 0.0, 0.006), smoothstep(0.55, 1.0, m)); col = mix(col, bl + col * vec3(0.45, 0.03, 0.03), m * 0.92 * uLens); }
        col += (rnd(vUv * 900.0) - 0.5) * uGrain;
        gl_FragColor = vec4(col, 1.0);
      }`},Bh=performance.now();function zh(d){requestAnimationFrame(zh);let y=Math.min(.1,(d-Bh)/1e3);if(Bh=d,!E||!E.offsetParent)return;ni(y),af(y),$.vx+=(-9.8/1.95*$.x-.35*$.vx)*y,$.vz+=(-9.8/1.95*$.z-.35*$.vz)*y,$.x+=$.vx*y,$.z+=$.vz*y,P.rotation.set($.x,0,$.z),xe=Math.max(0,xe-y*2.5),!a&&te>.45&&Math.random()<y*.6&&(xe=.4);let S=xe>0&&Math.random()<.5?.25:1;N.intensity=9*S,st&&(st.material.uniforms.uOp.value=.06*S),Xe&&Xe.step(y,C=>{C.ph+=y*.4,C.x+=Math.sin(C.ph*1.3)*y*.01,C.z+=Math.cos(C.ph*.9)*y*.01,C.y+=Math.sin(C.ph*.7)*y*.006+$.vx*y*.02;let F=.08+(2.05-C.y)*.78,X=Math.hypot(C.x,C.z);return C.lit=Math.max(0,1-X/Math.max(.05,F))*S,!0}),L.color.setRGB(4*S,3.1*S,2*S),ie=Math.max(0,ie-y*1.5);let v=H&&O.get(H),p=A&&v&&A.aimId===H&&A.turnId!==H&&(A.phase==="turn"||A.phase==="suspense");x.uniforms.uTime.value=d/1e3,x.uniforms.uAb.value=ie*1.2+(v?v.hold*.3:0),x.uniforms.uLens.value=J.deadT>=0&&G?Math.min(1,J.deadT*10):0,x.uniforms.uLens.value>0&&j(y),x.uniforms.uRed.value=c(x.uniforms.uRed.value,p?.35:v&&v.dead?.6:0,3,y),x.uniforms.uVig.value=.25+te*.35+(v?v.hold*.4:0),_.strength=.28+W.flashT*1.4,T.render(),of()}function Hh(){let d=Math.max(1,E.clientWidth),y=Math.max(1,E.clientHeight);f.setSize(d,y,!1),T.setSize(d,y),g.aspect=d/y,g.updateProjectionMatrix();let S=y/(2*Math.tan(jl.degToRad(g.fov)/2));for(let v of[me,ke,et])v.mat.uniforms.uScale.value=S}function uf(d){E=d,f=new nc({antialias:!0,powerPreference:"high-performance"}),f.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),f.shadowMap.enabled=!0,f.shadowMap.type=Rs,f.toneMapping=Ps,f.toneMappingExposure=.85,f.domElement.className="sc3-canvas",E.appendChild(f.domElement),I=document.createElement("div"),I.className="sc3-labels",E.appendChild(I),u=new ys;let y=new Sr(f);u.environment=y.fromScene(new cc,.04).texture,u.environmentIntensity=.12,g=new Tn(55,1,.03,30),g.position.set(0,1.2,1.4),Ht(),W=Ue();let S=We([[0,"rgba(255,255,255,1)"],[.45,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]),v=We([[0,"rgba(255,255,255,1)"],[.7,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]]);me=new gt(1400,!1,v),et=new gt(900,!1,S),ke=new gt(1200,!0,S),re=new Ni(new Xn(1,14),new Ke({color:4719115,roughness:.2,transparent:!0,alphaMap:Pe(),metalness:.05,polygonOffset:!0,polygonOffsetFactor:-2}),900),re.count=0,re.frustumCulled=!1,u.add(re);for(let p=0;p<2;p++){let C=new ss(16747056,0,3.5,2);C.userData.busy=!1,u.add(C),at.push(C)}hi=new Ni(new un(1,10,8),new Ke({color:721e4,roughness:.1,metalness:0,envMapIntensity:1.2}),1400),hi.count=0,hi.frustumCulled=!1,u.add(hi);for(let p=0;p<4;p++){let C=new Ni(new _i(1,1),new Ke({color:5243660,roughness:.1,metalness:0,envMapIntensity:1.2,transparent:!0,alphaMap:Ze(),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),400);C.count=0,C.frustumCulled=!1,u.add(C),hs.push(C)}Xe=new gt(420,!0,S);for(let p=0;p<420;p++){let C=o(0,Math.PI*2),F=Math.sqrt(Math.random())*.95;Xe.add({x:Math.cos(C)*F,y:o(.85,2.05),z:Math.sin(C)*F,vx:0,vy:0,vz:0,t:0,life:1e9,ph:o(0,6.3),lit:0,sz:o(.004,.009),color:()=>[1,.85,.65],alpha(){return .5*this.lit*(.6+.4*Math.sin(this.ph*3))},size(){return this.sz}})}T=new ac(f),T.addPass(new oc(u,g)),_=new wr(new fe(256,256),.28,.5,.92),T.addPass(_),x=new Tr(hf),T.addPass(x),T.addPass(new lc),new ResizeObserver(Hh).observe(E),Hh(),E.addEventListener("pointermove",p=>{let C=E.getBoundingClientRect();J.mx=((p.clientX-C.left)/C.width-.5)*2,J.my=((p.clientY-C.top)/C.height-.5)*2,E.style.cursor=Gh(p)?"crosshair":""}),E.addEventListener("pointerleave",()=>{J.mx=J.my=0}),E.addEventListener("click",p=>{let C=Gh(p);C&&C.label.click()}),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{for(let p of O.values())p.paperInfo=null;Fh()}),requestAnimationFrame(zh)}let kh=new Sa;function Gh(d){if(!U.canAim)return null;let y=E.getBoundingClientRect();kh.setFromCamera(new fe((d.clientX-y.left)/y.width*2-1,-((d.clientY-y.top)/y.height)*2+1),g);let S=null,v=1e9;for(let p of O.values()){if(!p.p||!p.p.alive||p.isMe||!p.label.dataset.aimable)continue;let C=p.headWorld().add(h(0,-.2,0)),F=kh.ray.distanceToPoint(C);F<.3&&F<v&&(v=F,S=p)}return S}return{mount:uf,sync:Rr,renderPlates:Fh,holdAnim:Mi,holdProgress:Cr,pull:qa,click:Ya,bang:Ja,burn:Ka,reset:Qa,haunt:hc,anchor:lf,paperRect:cf,burnAlone:(...d)=>rf.burnAlone(...d),mood:d=>{te=d},timer:d=>{z=d},is3D:!0,deathDelay:1500,debugCam:d=>{Xi=d?{pos:h(...d.pos),look:h(...d.look),fov:d.fov}:null},heads:()=>[...O.values()].map(d=>({id:d.id,look:d.look,head:d.headWorld().toArray().map(y=>+y.toFixed(3)),out:[Math.cos(d.angle),0,Math.sin(d.angle)]})),pools:()=>[...O.values()].map(d=>({id:d.id,dead:d.dead,thud:!!d.thud,lobes:!!d.poolLobes,parts:d.poolParts.map(y=>[y.visible,+y.scale.x.toFixed(3),y.position.toArray().map(S=>+S.toFixed(2))]),soak:d.soakOn,lean:+d.lean.toFixed(2)})),debug:()=>({holder:W.holder&&W.holder.id,gun:W.g.position.toArray().map(d=>+d.toFixed(3)),target:W.target.toArray().map(d=>+d.toFixed(3)),hands:[...O.values()].map(d=>({id:d.id,H:d.arms[0].H?d.arms[0].H.toArray().map(y=>+y.toFixed(3)):null,hand:d.arms[0].hand.toArray().map(y=>+y.toFixed(3))}))})}}})();
