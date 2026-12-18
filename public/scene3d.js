/* DEAD FILE 3D table, built from scene3d/index.js. Includes three.js (c) 2010-2026 three.js authors, MIT License. */
(()=>{var od=0,yh=1,ld=2;var Ns=1,cd=2,Cr=3,cs=0,mn=1,yn=2,Vi=0,hs=1,ei=2,Mh=3,Sh=4,hd=5;var Us=100,ud=101,dd=102,fd=103,pd=104,md=200,gd=201,xd=202,_d=203,bh=204,Eh=205,vd=206,yd=207,Md=208,Sd=209,bd=210,Ed=211,Td=212,wd=213,Ad=214,$o=0,Jo=1,Ko=2,dr=3,Qo=4,jo=5,el=6,tl=7,Rl=0,Rd=1,Cd=2,Ai=0,za=1,Ha=2,ka=3,Fs=4,Ga=5,Va=6,Wa=7;var Th=300,Os=301,Pr=302,Cl=303,Pl=304,Es=1e3,Mi=1001,nl=1002,wn=1003,Pd=1004;var Xa=1005;var Bn=1006,Il=1007;var Wi=1008;var Vn=1009,wh=1010,Ah=1011,Ir=1012,Ll=1013,pi=1014,ti=1015,Cn=1016,Dl=1017,Nl=1018,Bs=1020,Rh=35902,Ch=35899,Ph=1021,Ih=1022,Jn=1023,Bi=1026,Xi=1027,Ul=1028,Fl=1029,us=1030,Ol=1031;var Bl=1033,qa=33776,Ya=33777,Za=33778,$a=33779,zl=35840,Hl=35841,kl=35842,Gl=35843,Vl=36196,Wl=37492,Xl=37496,ql=37488,Yl=37489,Ja=37490,Zl=37491,$l=37808,Jl=37809,Kl=37810,Ql=37811,jl=37812,ec=37813,tc=37814,nc=37815,ic=37816,sc=37817,rc=37818,ac=37819,oc=37820,lc=37821,cc=36492,hc=36494,uc=36495,dc=36283,fc=36284,Ka=36285,pc=36286;var la=2300,il=2301,Yo=2302,oh=2303,lh=2400,ch=2401,hh=2402;var Id=3200;var Qa=0,Ld=1,qi="",On="srgb",ca="srgb-linear",ha="linear",kt="srgb";var Zo=7680;var Dd=519,Nd=512,Ud=513,Fd=514,Lh=515,Od=516,Bd=517,Dh=518,Nh=519,Uh=35044;var Fh="300 es",jn=2e3,fr=2001;function Qf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zd(){let i=ua("canvas");return i.style.display="block",i}var Su={},pr=null;function da(...i){let e="THREE."+i.shift();pr?pr("log",e,...i):console.log(e,...i)}function Hd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ft(...i){i=Hd(i);let e="THREE."+i.shift();if(pr)pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=Hd(i);let e="THREE."+i.shift();if(pr)pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bs(...i){let e=i.join(" ");e in Su||(Su[e]=!0,ft(...i))}function kd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gd={[$o]:$o,[Ko]:el,[Qo]:Qo,[dr]:jo,[Jo]:Jo,[el]:Ko,[tl]:tl,[jo]:dr},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,sa=Math.PI/180,Ts=180/Math.PI;function Yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function Oh(i,e){return(i%e+e)%e}function ep(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function tp(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function np(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function ip(i,e=1){return e-Math.abs(Oh(i,e*2)-e)}function sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function rp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ap(i,e){return i+Math.floor(Math.random()*(e-i+1))}function op(i,e){return i+Math.random()*(e-i)}function lp(i){return i*(.5-Math.random())}function cp(i){i!==void 0&&(bu=i);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hp(i){return i*sa}function up(i){return i*Ts}function dp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function fp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pp(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),c=a(t/2),o=r((e+n)/2),h=a((e+n)/2),g=r((e-n)/2),m=a((e-n)/2),p=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(l*h,c*g,c*m,l*o);break;case"YZY":i.set(c*m,l*h,c*g,l*o);break;case"ZXZ":i.set(c*g,c*m,l*h,l*o);break;case"XZX":i.set(l*h,c*_,c*p,l*o);break;case"YXY":i.set(c*p,l*h,c*_,l*o);break;case"ZYZ":i.set(c*_,c*p,l*h,l*o);break;default:ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zh(i,e){if(e.constructor===Float32Array)return i;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hh(i,e){if(e.constructor===Float32Array)return i;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var gc={DEG2RAD:sa,RAD2DEG:Ts,generateUUID:Yi,clamp:Rt,euclideanModulo:Oh,mapLinear:ep,inverseLerp:tp,lerp:ra,damp:np,pingpong:ip,smoothstep:sp,smootherstep:rp,randInt:ap,randFloat:op,randFloatSpread:lp,seededRandom:cp,degToRad:hp,radToDeg:up,isPowerOfTwo:dp,ceilPowerOfTwo:fp,floorPowerOfTwo:Bh,setQuaternionFromProperEuler:pp,normalize:Hh,denormalize:zh},qh=class qh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qh.prototype.isVector2=!0;var xe=qh,an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],o=n[s+1],h=n[s+2],g=n[s+3],m=r[a+0],p=r[a+1],_=r[a+2],A=r[a+3];if(g!==A||c!==m||o!==p||h!==_){let M=c*m+o*p+h*_+g*A;M<0&&(m=-m,p=-p,_=-_,A=-A,M=-M);let y=1-l;if(M<.9995){let w=Math.acos(M),L=Math.sin(w);y=Math.sin(y*w)/L,l=Math.sin(l*w)/L,c=c*y+m*l,o=o*y+p*l,h=h*y+_*l,g=g*y+A*l}else{c=c*y+m*l,o=o*y+p*l,h=h*y+_*l,g=g*y+A*l;let w=1/Math.sqrt(c*c+o*o+h*h+g*g);c*=w,o*=w,h*=w,g*=w}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],g=r[a],m=r[a+1],p=r[a+2],_=r[a+3];return e[t]=l*_+h*g+c*p-o*m,e[t+1]=c*_+h*m+o*g-l*p,e[t+2]=o*_+h*p+l*m-c*g,e[t+3]=h*_-l*g-c*m-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),g=l(r/2),m=c(n/2),p=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=m*h*g+o*p*_,this._y=o*p*g-m*h*_,this._z=o*h*_+m*p*g,this._w=o*h*g-m*p*_;break;case"YXZ":this._x=m*h*g+o*p*_,this._y=o*p*g-m*h*_,this._z=o*h*_-m*p*g,this._w=o*h*g+m*p*_;break;case"ZXY":this._x=m*h*g-o*p*_,this._y=o*p*g+m*h*_,this._z=o*h*_+m*p*g,this._w=o*h*g-m*p*_;break;case"ZYX":this._x=m*h*g-o*p*_,this._y=o*p*g+m*h*_,this._z=o*h*_-m*p*g,this._w=o*h*g+m*p*_;break;case"YZX":this._x=m*h*g+o*p*_,this._y=o*p*g+m*h*_,this._z=o*h*_-m*p*g,this._w=o*h*g-m*p*_;break;case"XZY":this._x=m*h*g-o*p*_,this._y=o*p*g-m*h*_,this._z=o*h*_+m*p*g,this._w=o*h*g+m*p*_;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],h=t[6],g=t[10],m=n+l+g;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-o)*p,this._z=(a-s)*p}else if(n>l&&n>g){let p=2*Math.sqrt(1+n-l-g);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+o)/p}else if(l>g){let p=2*Math.sqrt(1+l-n-g);this._w=(r-o)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+g-n-l);this._w=(a-s)/p,this._x=(r+o)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-s*l,this._w=a*h-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,t=Math.sin(t*o)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yh=class Yh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*n),h=2*(l*t-r*s),g=2*(r*n-a*t);return this.x=t+c*o+a*g-l*h,this.y=n+c*h+l*o-r*g,this.z=s+c*g+r*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yh.prototype.isVector3=!0;var G=Yh,Oc=new G,Eu=new an,Zh=class Zh{constructor(e,t,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o)}set(e,t,n,s,r,a,l,c,o){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],g=n[7],m=n[2],p=n[5],_=n[8],A=s[0],M=s[3],y=s[6],w=s[1],L=s[4],P=s[7],U=s[2],D=s[5],b=s[8];return r[0]=a*A+l*w+c*U,r[3]=a*M+l*L+c*D,r[6]=a*y+l*P+c*b,r[1]=o*A+h*w+g*U,r[4]=o*M+h*L+g*D,r[7]=o*y+h*P+g*b,r[2]=m*A+p*w+_*U,r[5]=m*M+p*L+_*D,r[8]=m*y+p*P+_*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8];return t*a*h-t*l*o-n*r*h+n*l*c+s*r*o-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],g=h*a-l*o,m=l*c-h*r,p=o*r-a*c,_=t*g+n*m+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/_;return e[0]=g*A,e[1]=(s*o-h*n)*A,e[2]=(l*n-s*a)*A,e[3]=m*A,e[4]=(h*t-s*c)*A,e[5]=(s*r-l*t)*A,e[6]=p*A,e[7]=(n*c-o*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zh.prototype.isMatrix3=!0;var xt=Zh,Bc=new xt,Tu=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){let i={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ca]:{primaries:e,whitePoint:n,transfer:ha,toXYZ:Tu,fromXYZ:wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:Tu,fromXYZ:wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var Nt=mp();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=ua("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gp=0,mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(zc(s[a].image)):r.push(zc(s[a]))}else r=zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var xp=0,Hc=new G,zn=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Bn,a=Wi,l=Jn,c=Vn,o=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Yi(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Th;zn.DEFAULT_ANISOTROPY=1;var $h=class $h{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,o=c[0],h=c[4],g=c[8],m=c[1],p=c[5],_=c[9],A=c[2],M=c[6],y=c[10];if(Math.abs(h-m)<.01&&Math.abs(g-A)<.01&&Math.abs(_-M)<.01){if(Math.abs(h+m)<.1&&Math.abs(g+A)<.1&&Math.abs(_+M)<.1&&Math.abs(o+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let L=(o+1)/2,P=(p+1)/2,U=(y+1)/2,D=(h+m)/4,b=(g+A)/4,C=(_+M)/4;return L>P&&L>U?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=D/n,r=b/n):P>U?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=D/s,r=C/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=b/r,s=C/r),this.set(n,s,r,t),this}let w=Math.sqrt((M-_)*(M-_)+(g-A)*(g-A)+(m-h)*(m-h));return Math.abs(w)<.001&&(w=1),this.x=(M-_)/w,this.y=(g-A)/w,this.z=(m-h)/w,this.w=Math.acos((o+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$h.prototype.isVector4=!0;var tn=$h,rl=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends zn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends zn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Al=class Al{constructor(e,t,n,s,r,a,l,c,o,h,g,m,p,_,A,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o,h,g,m,p,_,A,M)}set(e,t,n,s,r,a,l,c,o,h,g,m,p,_,A,M){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=r,y[5]=a,y[9]=l,y[13]=c,y[2]=o,y[6]=h,y[10]=g,y[14]=m,y[3]=p,y[7]=_,y[11]=A,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Al().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),a=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let m=a*h,p=a*g,_=l*h,A=l*g;t[0]=c*h,t[4]=-c*g,t[8]=o,t[1]=p+_*o,t[5]=m-A*o,t[9]=-l*c,t[2]=A-m*o,t[6]=_+p*o,t[10]=a*c}else if(e.order==="YXZ"){let m=c*h,p=c*g,_=o*h,A=o*g;t[0]=m+A*l,t[4]=_*l-p,t[8]=a*o,t[1]=a*g,t[5]=a*h,t[9]=-l,t[2]=p*l-_,t[6]=A+m*l,t[10]=a*c}else if(e.order==="ZXY"){let m=c*h,p=c*g,_=o*h,A=o*g;t[0]=m-A*l,t[4]=-a*g,t[8]=_+p*l,t[1]=p+_*l,t[5]=a*h,t[9]=A-m*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let m=a*h,p=a*g,_=l*h,A=l*g;t[0]=c*h,t[4]=_*o-p,t[8]=m*o+A,t[1]=c*g,t[5]=A*o+m,t[9]=p*o-_,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let m=a*c,p=a*o,_=l*c,A=l*o;t[0]=c*h,t[4]=A-m*g,t[8]=_*g+p,t[1]=g,t[5]=a*h,t[9]=-l*h,t[2]=-o*h,t[6]=p*g+_,t[10]=m-A*g}else if(e.order==="XZY"){let m=a*c,p=a*o,_=l*c,A=l*o;t[0]=c*h,t[4]=-g,t[8]=o*h,t[1]=m*g+A,t[5]=a*h,t[9]=p*g-_,t[2]=_*g-p,t[6]=l*h,t[10]=A*g+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_p,e,vp)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Qi.crossVectors(n,Xn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Qi.crossVectors(n,Xn)),Qi.normalize(),vo.crossVectors(Xn,Qi),s[0]=Qi.x,s[4]=vo.x,s[8]=Xn.x,s[1]=Qi.y,s[5]=vo.y,s[9]=Xn.y,s[2]=Qi.z,s[6]=vo.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],g=n[5],m=n[9],p=n[13],_=n[2],A=n[6],M=n[10],y=n[14],w=n[3],L=n[7],P=n[11],U=n[15],D=s[0],b=s[4],C=s[8],V=s[12],O=s[1],B=s[5],J=s[9],ne=s[13],H=s[2],te=s[6],ae=s[10],Q=s[14],be=s[3],$=s[7],Y=s[11],Me=s[15];return r[0]=a*D+l*O+c*H+o*be,r[4]=a*b+l*B+c*te+o*$,r[8]=a*C+l*J+c*ae+o*Y,r[12]=a*V+l*ne+c*Q+o*Me,r[1]=h*D+g*O+m*H+p*be,r[5]=h*b+g*B+m*te+p*$,r[9]=h*C+g*J+m*ae+p*Y,r[13]=h*V+g*ne+m*Q+p*Me,r[2]=_*D+A*O+M*H+y*be,r[6]=_*b+A*B+M*te+y*$,r[10]=_*C+A*J+M*ae+y*Y,r[14]=_*V+A*ne+M*Q+y*Me,r[3]=w*D+L*O+P*H+U*be,r[7]=w*b+L*B+P*te+U*$,r[11]=w*C+L*J+P*ae+U*Y,r[15]=w*V+L*ne+P*Q+U*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],h=e[2],g=e[6],m=e[10],p=e[14],_=e[3],A=e[7],M=e[11],y=e[15],w=c*p-o*m,L=l*p-o*g,P=l*m-c*g,U=a*p-o*h,D=a*m-c*h,b=a*g-l*h;return t*(A*w-M*L+y*P)-n*(_*w-M*U+y*D)+s*(_*L-A*U+y*b)-r*(_*P-A*D+M*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],h=e[10];return t*(a*h-l*o)-n*(r*h-l*c)+s*(r*o-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],g=e[9],m=e[10],p=e[11],_=e[12],A=e[13],M=e[14],y=e[15],w=t*l-n*a,L=t*c-s*a,P=t*o-r*a,U=n*c-s*l,D=n*o-r*l,b=s*o-r*c,C=h*A-g*_,V=h*M-m*_,O=h*y-p*_,B=g*M-m*A,J=g*y-p*A,ne=m*y-p*M,H=w*ne-L*J+P*B+U*O-D*V+b*C;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let te=1/H;return e[0]=(l*ne-c*J+o*B)*te,e[1]=(s*J-n*ne-r*B)*te,e[2]=(A*b-M*D+y*U)*te,e[3]=(m*D-g*b-p*U)*te,e[4]=(c*O-a*ne-o*V)*te,e[5]=(t*ne-s*O+r*V)*te,e[6]=(M*P-_*b-y*L)*te,e[7]=(h*b-m*P+p*L)*te,e[8]=(a*J-l*O+o*C)*te,e[9]=(n*O-t*J-r*C)*te,e[10]=(_*D-A*P+y*w)*te,e[11]=(g*P-h*D-p*w)*te,e[12]=(l*V-a*B-c*C)*te,e[13]=(t*B-n*V+s*C)*te,e[14]=(A*L-_*U-M*w)*te,e[15]=(h*U-g*L+m*w)*te,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,h=a+a,g=l+l,m=r*o,p=r*h,_=r*g,A=a*h,M=a*g,y=l*g,w=c*o,L=c*h,P=c*g,U=n.x,D=n.y,b=n.z;return s[0]=(1-(A+y))*U,s[1]=(p+P)*U,s[2]=(_-L)*U,s[3]=0,s[4]=(p-P)*D,s[5]=(1-(m+y))*D,s[6]=(M+w)*D,s[7]=0,s[8]=(_+L)*b,s[9]=(M-w)*b,s[10]=(1-(m+A))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Zs.set(s[0],s[1],s[2]).length(),l=Zs.set(s[4],s[5],s[6]).length(),c=Zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let o=1/a,h=1/l,g=1/c;return ci.elements[0]*=o,ci.elements[1]*=o,ci.elements[2]*=o,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=g,ci.elements[9]*=g,ci.elements[10]*=g,t.setFromRotationMatrix(ci),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=jn,c=!1){let o=this.elements,h=2*r/(t-e),g=2*r/(n-s),m=(t+e)/(t-e),p=(n+s)/(n-s),_,A;if(c)_=r/(a-r),A=a*r/(a-r);else if(l===jn)_=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(l===fr)_=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=m,o[12]=0,o[1]=0,o[5]=g,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=_,o[14]=A,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=jn,c=!1){let o=this.elements,h=2/(t-e),g=2/(n-s),m=-(t+e)/(t-e),p=-(n+s)/(n-s),_,A;if(c)_=1/(a-r),A=a/(a-r);else if(l===jn)_=-2/(a-r),A=-(a+r)/(a-r);else if(l===fr)_=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=m,o[1]=0,o[5]=g,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=_,o[14]=A,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Al.prototype.isMatrix4=!0;var Ft=Al,Zs=new G,ci=new Ft,_p=new G(0,0,0),vp=new G(1,1,1),Qi=new G,vo=new G,Xn=new G,Au=new Ft,Ru=new an,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],g=s[2],m=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Rt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yp=0,Cu=new G,$s=new an,Ii=new Ft,yo=new G,Zr=new G,Mp=new G,Sp=new an,Pu=new G(1,0,0),Iu=new G(0,1,0),Lu=new G(0,0,1),Du={type:"added"},bp={type:"removed"},Js={type:"childadded",child:null},kc={type:"childremoved",child:null},nn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new kn,n=new an,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new xt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Cu.copy(e).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yo.copy(e):yo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Zr,yo,this.up):Ii.lookAt(yo,Zr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Ii),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),Js.child=e,this.dispatchEvent(Js),Js.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,Mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let g=c[o];r(e.shapes,g)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),h=a(e.images),g=a(e.shapes),m=a(e.skeletons),p=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new G(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ep={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let A of e.hand.values()){let M=t.getJointPose(A,n),y=this._getHandJoint(o,A);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}let h=o.joints["index-finger-tip"],g=o.joints["thumb-tip"],m=h.position.distanceTo(g.position),p=.02,_=.005;o.inputState.pinching&&m>p+_?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&m<=p-_&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Nt.workingColorSpace){if(e=Oh(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gc(a,r,e+1/3),this.g=Gc(a,r,e),this.b=Gc(a,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=On){function n(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){let n=Vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return Nt.workingToColorSpace(Dn.copy(this),e),Math.round(Rt(Dn.r*255,0,255))*65536+Math.round(Rt(Dn.g*255,0,255))*256+Math.round(Rt(Dn.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let g=a-l;switch(o=h<=.5?g/(a+l):g/(2-a-l),a){case n:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-n)/g+2;break;case r:c=(n-s)/g+4;break}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=On){Nt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==On?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Mo);let n=ra(ji.h,Mo.h,t),s=ra(ji.s,Mo.s,t),r=ra(ji.l,Mo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new je;je.NAMES=Vd;var pa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ws=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new G,Li=new G,Vc=new G,Di=new G,Ks=new G,Qs=new G,Nu=new G,Wc=new G,Xc=new G,qc=new G,Yc=new tn,Zc=new tn,$c=new tn,Fi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),Li.subVectors(n,t),Vc.subVectors(e,t);let a=hi.dot(hi),l=hi.dot(Li),c=hi.dot(Vc),o=Li.dot(Li),h=Li.dot(Vc),g=a*o-l*l;if(g===0)return r.set(0,0,0),null;let m=1/g,p=(o*c-l*h)*m,_=(a*h-l*c)*m;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(l,Di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Yc.setScalar(0),Zc.setScalar(0),$c.setScalar(0),Yc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,n),$c.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yc,r.x),a.addScaledVector(Zc,r.y),a.addScaledVector($c,r.z),a}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),Li.subVectors(e,t),hi.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),hi.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Ks.subVectors(s,n),Qs.subVectors(r,n),Wc.subVectors(e,n);let c=Ks.dot(Wc),o=Qs.dot(Wc);if(c<=0&&o<=0)return t.copy(n);Xc.subVectors(e,s);let h=Ks.dot(Xc),g=Qs.dot(Xc);if(h>=0&&g<=h)return t.copy(s);let m=c*g-h*o;if(m<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ks,a);qc.subVectors(e,r);let p=Ks.dot(qc),_=Qs.dot(qc);if(_>=0&&p<=_)return t.copy(r);let A=p*o-c*_;if(A<=0&&o>=0&&_<=0)return l=o/(o-_),t.copy(n).addScaledVector(Qs,l);let M=h*_-p*g;if(M<=0&&g-h>=0&&p-_>=0)return Nu.subVectors(r,s),l=(g-h)/(g-h+(p-_)),t.copy(s).addScaledVector(Nu,l);let y=1/(M+A+m);return a=A*y,l=m*y,t.copy(n).addScaledVector(Ks,a).addScaledVector(Qs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),bo.subVectors(this.max,$r),js.subVectors(e.a,$r),er.subVectors(e.b,$r),tr.subVectors(e.c,$r),es.subVectors(er,js),ts.subVectors(tr,er),_s.subVectors(js,tr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-_s.z,_s.y,es.z,0,-es.x,ts.z,0,-ts.x,_s.z,0,-_s.x,-es.y,es.x,0,-ts.y,ts.x,0,-_s.y,_s.x,0];return!Jc(t,js,er,tr,bo)||(t=[1,0,0,0,1,0,0,0,1],!Jc(t,js,er,tr,bo))?!1:(Eo.crossVectors(es,ts),t=[Eo.x,Eo.y,Eo.z],Jc(t,js,er,tr,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new G,new G,new G,new G,new G,new G,new G,new G],ui=new G,So=new bi,js=new G,er=new G,tr=new G,es=new G,ts=new G,_s=new G,$r=new G,bo=new G,Eo=new G,vs=new G;function Jc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vs.fromArray(i,r);let l=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),c=e.dot(vs),o=t.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var pn=new G,To=new xe,Tp=0,xn=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hh(e,this.array)}};var ma=class extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ga=class extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},wp=new bi,Jr=new G,Kc=new G,zi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Kc)),this.expandByPoint(Jr.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ap=0,Qn=new Ft,Qc=new nn,nr=new G,qn=new bi,Kr=new bi,Tn=new G,jt=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?ga:ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Kr.setFromBufferAttribute(l),this.morphTargetsRelative?(Tn.addVectors(qn.min,Kr.min),qn.expandByPoint(Tn),Tn.addVectors(qn.max,Kr.max),qn.expandByPoint(Tn)):(qn.expandByPoint(Kr.min),qn.expandByPoint(Kr.max))}qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)Tn.fromBufferAttribute(l,o),c&&(nr.fromBufferAttribute(e,o),Tn.add(nr)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let V=0;V<n.count;V++)l[V]=new G,c[V]=new G;let h=new G,g=new G,m=new G,p=new xe,_=new xe,A=new xe,M=new G,y=new G;function w(V,O,B){o[V]=o[O]=o[B]=1,h.fromBufferAttribute(n,V),g.fromBufferAttribute(n,O),m.fromBufferAttribute(n,B),p.fromBufferAttribute(r,V),_.fromBufferAttribute(r,O),A.fromBufferAttribute(r,B),g.sub(h),m.sub(h),_.sub(p),A.sub(p);let J=1/(_.x*A.y-A.x*_.y);isFinite(J)&&(M.copy(g).multiplyScalar(A.y).addScaledVector(m,-_.y).multiplyScalar(J),y.copy(m).multiplyScalar(_.x).addScaledVector(g,-A.x).multiplyScalar(J),l[V].add(M),l[O].add(M),l[B].add(M),c[V].add(y),c[O].add(y),c[B].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let V=0,O=L.length;V<O;++V){let B=L[V],J=B.start,ne=B.count;for(let H=J,te=J+ne;H<te;H+=3)w(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let P=new G,U=new G,D=new G,b=new G;function C(V){D.fromBufferAttribute(s,V),b.copy(D);let O=l[V];P.copy(O),P.sub(D.multiplyScalar(D.dot(O))).normalize(),U.crossVectors(b,O);let J=U.dot(c[V])<0?-1:1;a.setXYZW(V,P.x,P.y,P.z,J)}for(let V=0,O=n.count;V<O;++V)o[V]&&C(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let s=new G,r=new G,a=new G,l=new G,c=new G,o=new G,h=new G,g=new G;if(e)for(let m=0,p=e.count;m<p;m+=3){let _=e.getX(m+0),A=e.getX(m+1),M=e.getX(m+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,M),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,A),o.fromBufferAttribute(n,M),l.add(h),c.add(h),o.add(h),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(M,o.x,o.y,o.z)}else for(let m=0,p=t.count;m<p;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(l,c){let o=l.array,h=l.itemSize,g=l.normalized,m=new o.constructor(c.length*h),p=0,_=0;for(let A=0,M=c.length;A<M;A++){l.isInterleavedBufferAttribute?p=c[A]*l.data.stride+l.offset:p=c[A]*h;for(let y=0;y<h;y++)m[_++]=o[p++]}return new xn(m,h,g)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=e(c,n);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,g=o.length;h<g;h++){let m=o[h],p=e(m,n);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let g=0,m=o.length;g<m;g++){let p=o[g];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(t))}let r=e.morphAttributes;for(let o in r){let h=[],g=r[o];for(let m=0,p=g.length;m<p;m++)h.push(g[m].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let g=a[o];this.addGroup(g.start,g.count,g.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new G,_r=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?mc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hh(e,this.data.array)}},jc=new G,Rp=new G,Cp=new xt,di=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jc.subVectors(n,t).cross(Rp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cp.getNormalMatrix(e),s=this.coplanarPoint(jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pp=0,fi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=hs,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=Eh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},As=class extends fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ir,Qr=new G,sr=new G,rr=new G,ar=new xe,jr=new xe,Wd=new Ft,wo=new G,ea=new G,Ao=new G,Fu=new xe,eh=new xe,Ou=new xe,vr=class extends nn{constructor(e=new As){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xa(t,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new _r(n,3,0,!1)),ir.setAttribute("uv",new _r(n,2,3,!1))}this.geometry=ir,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ro(wo.set(-.5,-.5,0),rr,a,sr,s,r),Ro(ea.set(.5,-.5,0),rr,a,sr,s,r),Ro(Ao.set(.5,.5,0),rr,a,sr,s,r),Fu.set(0,0),eh.set(1,0),Ou.set(1,1);let l=e.ray.intersectTriangle(wo,ea,Ao,!1,Qr);if(l===null&&(Ro(ea.set(-.5,.5,0),rr,a,sr,s,r),eh.set(0,1),l=e.ray.intersectTriangle(wo,Ao,ea,!1,Qr),l===null))return;let c=e.ray.origin.distanceTo(Qr);c<e.near||c>e.far||t.push({distance:c,point:Qr.clone(),uv:Fi.getInterpolation(Qr,wo,ea,Ao,Fu,eh,Ou,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ro(i,e,t,n,s,r){ar.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*ar.x-s*ar.y,jr.y=s*ar.x+r*ar.y):jr.copy(ar),i.copy(e),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(Wd)}var Ui=new G,th=new G,Co=new G,Po=new G,yr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){th.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),Po.copy(this.origin).sub(th);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Co),l=Po.dot(this.direction),c=-Po.dot(Co),o=Po.lengthSq(),h=Math.abs(1-a*a),g,m,p,_;if(h>0)if(g=a*c-l,m=a*l-c,_=r*h,g>=0)if(m>=-_)if(m<=_){let A=1/h;g*=A,m*=A,p=g*(g+a*m+2*l)+m*(a*g+m+2*c)+o}else m=r,g=Math.max(0,-(a*m+l)),p=-g*g+m*(m+2*c)+o;else m=-r,g=Math.max(0,-(a*m+l)),p=-g*g+m*(m+2*c)+o;else m<=-_?(g=Math.max(0,-(-a*r+l)),m=g>0?-r:Math.min(Math.max(-r,-c),r),p=-g*g+m*(m+2*c)+o):m<=_?(g=0,m=Math.min(Math.max(-r,-c),r),p=m*(m+2*c)+o):(g=Math.max(0,-(a*r+l)),m=g>0?r:Math.min(Math.max(-r,-c),r),p=-g*g+m*(m+2*c)+o);else m=a>0?-r:r,g=Math.max(0,-(a*m+l)),p=-g*g+m*(m+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(th).addScaledVector(Co,m),p}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,m=this.origin;return o>=0?(n=(e.min.x-m.x)*o,s=(e.max.x-m.x)*o):(n=(e.max.x-m.x)*o,s=(e.min.x-m.x)*o),h>=0?(r=(e.min.y-m.y)*h,a=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,a=(e.min.y-m.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(l=(e.min.z-m.z)*g,c=(e.max.z-m.z)*g):(l=(e.max.z-m.z)*g,c=(e.min.z-m.z)*g),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,g=e.x-a.x,m=e.y-a.y,p=e.z-a.z,_=t.x-a.x,A=t.y-a.y,M=t.z-a.z,y=n.x-a.x,w=n.y-a.y,L=n.z-a.z,P=Math.abs(c),U=Math.abs(o),D=Math.abs(h),b,C,V,O,B,J,ne,H,te,ae,Q,be;if(P>=U&&P>=D?(V=c,J=g,te=_,be=y,c>=0?(b=o,C=h,O=m,B=p,ne=A,H=M,ae=w,Q=L):(b=h,C=o,O=p,B=m,ne=M,H=A,ae=L,Q=w)):U>=D?(V=o,J=m,te=A,be=w,o>=0?(b=h,C=c,O=p,B=g,ne=M,H=_,ae=L,Q=y):(b=c,C=h,O=g,B=p,ne=_,H=M,ae=y,Q=L)):(V=h,J=p,te=M,be=L,h>=0?(b=c,C=o,O=g,B=m,ne=_,H=A,ae=y,Q=w):(b=o,C=c,O=m,B=g,ne=A,H=_,ae=w,Q=y)),V===0)return null;let $=b/V,Y=C/V,Me=1/V,qe=O-$*J,tt=B-Y*J,oe=ne-$*te,Be=H-Y*te,Ze=ae-$*be,ot=Q-Y*be,ke=Ze*Be-ot*oe,ht=qe*ot-tt*Ze,Et=oe*tt-Be*qe;if(s){if(ke<0||ht<0||Et<0)return null}else if((ke<0||ht<0||Et<0)&&(ke>0||ht>0||Et>0))return null;let nt=ke+ht+Et;if(nt===0)return null;let ct=Me*(ke*J+ht*te+Et*be);return(nt>0?ct<0:ct>0)?null:this.at(ct/nt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bu=new Ft,ys=new yr,Io=new zi,zu=new G,Lo=new G,Do=new G,No=new G,nh=new G,Uo=new G,Hu=new G,Fo=new G,fe=class extends nn{constructor(e=new jt,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Uo.set(0,0,0);for(let c=0,o=r.length;c<o;c++){let h=l[c],g=r[c];h!==0&&(nh.fromBufferAttribute(g,e),a?Uo.addScaledVector(nh,h):Uo.addScaledVector(nh.sub(t),h))}t.add(Uo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(Io.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Io,zu)===null||ys.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Bu.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,m=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,A=m.length;_<A;_++){let M=m[_],y=a[M.materialIndex],w=Math.max(M.start,p.start),L=Math.min(l.count,Math.min(M.start+M.count,p.start+p.count));for(let P=w,U=L;P<U;P+=3){let D=l.getX(P),b=l.getX(P+1),C=l.getX(P+2);s=Oo(this,y,e,n,o,h,g,D,b,C),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),A=Math.min(l.count,p.start+p.count);for(let M=_,y=A;M<y;M+=3){let w=l.getX(M),L=l.getX(M+1),P=l.getX(M+2);s=Oo(this,a,e,n,o,h,g,w,L,P),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,A=m.length;_<A;_++){let M=m[_],y=a[M.materialIndex],w=Math.max(M.start,p.start),L=Math.min(c.count,Math.min(M.start+M.count,p.start+p.count));for(let P=w,U=L;P<U;P+=3){let D=P,b=P+1,C=P+2;s=Oo(this,y,e,n,o,h,g,D,b,C),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),A=Math.min(c.count,p.start+p.count);for(let M=_,y=A;M<y;M+=3){let w=M,L=M+1,P=M+2;s=Oo(this,a,e,n,o,h,g,w,L,P),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}}};function Ip(i,e,t,n,s,r,a,l){let c;if(e.side===mn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===cs,l),c===null)return null;Fo.copy(l),Fo.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(Fo);return o<t.near||o>t.far?null:{distance:o,point:Fo.clone(),object:i}}function Oo(i,e,t,n,s,r,a,l,c,o){i.getVertexPosition(l,Lo),i.getVertexPosition(c,Do),i.getVertexPosition(o,No);let h=Ip(i,e,t,n,Lo,Do,No,Hu);if(h){let g=new G;Fi.getBarycoord(Hu,Lo,Do,No,g),s&&(h.uv=Fi.getInterpolatedAttribute(s,l,c,o,g,new xe)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,l,c,o,g,new xe)),a&&(h.normal=Fi.getInterpolatedAttribute(a,l,c,o,g,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:l,b:c,c:o,normal:new G,materialIndex:0};Fi.getNormal(Lo,Do,No,m.normal),h.face=m,h.barycoord=g}return h}var Rs=class extends zn{constructor(e=null,t=1,n=1,s,r,a,l,c,o=wn,h=wn,g,m){super(null,a,l,c,o,h,s,r,g,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends xn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new Ft,ku=new Ft,Bo=[],Gu=new bi,Lp=new Ft,ta=new fe,na=new zi,Hi=class extends fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Gu.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(Gu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),na.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),ku.multiplyMatrices(n,or),ta.matrixWorld=ku,ta.raycast(e,Bo);for(let a=0,l=Bo.length;a<l;a++){let c=Bo[a];c.instanceId=r,c.object=this,t.push(c)}Bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(s*this.count),s,this.count,Ul,ti));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ms=new zi,Dp=new xe(.5,.5),zo=new G,is=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],g=r[5],m=r[6],p=r[7],_=r[8],A=r[9],M=r[10],y=r[11],w=r[12],L=r[13],P=r[14],U=r[15];if(s[0].setComponents(o-a,p-h,y-_,U-w).normalize(),s[1].setComponents(o+a,p+h,y+_,U+w).normalize(),s[2].setComponents(o+l,p+g,y+A,U+L).normalize(),s[3].setComponents(o-l,p-g,y-A,U-L).normalize(),n)s[4].setComponents(c,m,M,P).normalize(),s[5].setComponents(o-c,p-m,y-M,U-P).normalize();else if(s[4].setComponents(o-c,p-m,y-M,U-P).normalize(),t===jn)s[5].setComponents(o+c,p+m,y+M,U+P).normalize();else if(t===fr)s[5].setComponents(c,m,M,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=Dp.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(zo.x=s.normal.x>0?e.max.x:e.min.x,zo.y=s.normal.y>0?e.max.y:e.min.y,zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vu=new Ft,ol=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new is),n[s].setFromProjectionMatrix(Vu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new is),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ll=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wu=new Ft,uh=new yr,Ho=new zi,ko=new G,_a=class extends nn{constructor(e=new jt,t=new ll){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,e.ray.intersectsSphere(Ho)===!1)return;Wu.copy(s).invert(),uh.copy(e.ray).applyMatrix4(Wu);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=n.index,g=n.attributes.position;if(o!==null){let m=Math.max(0,a.start),p=Math.min(o.count,a.start+a.count);for(let _=m,A=p;_<A;_++){let M=o.getX(_);ko.fromBufferAttribute(g,M),Xu(ko,M,c,s,e,t,this)}}else{let m=Math.max(0,a.start),p=Math.min(g.count,a.start+a.count);for(let _=m,A=p;_<A;_++)ko.fromBufferAttribute(g,_),Xu(ko,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Xu(i,e,t,n,s,r,a){let l=uh.distanceSqToPoint(i);if(l<t){let c=new G;uh.closestPointToPoint(i,c),c.applyMatrix4(n);let o=s.ray.origin.distanceTo(c);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var va=class extends zn{constructor(e=[],t=Os,n,s,r,a,l,c,o,h){super(e,t,n,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ei=class extends zn{constructor(e,t,n,s,r,a,l,c,o){super(e,t,n,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends zn{constructor(e,t,n=pi,s,r,a,l=wn,c=wn,o,h=Bi,g=1){if(h!==Bi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:g};super(m,s,r,a,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ya=class extends ki{constructor(e,t=pi,n=Os,s,r,a=wn,l=wn,c,o=Bi){let h={width:e,height:e,depth:1},g=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,c,o),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ma=class extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},An=class i extends jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],g=[],m=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(g,2));function _(A,M,y,w,L,P,U,D,b,C,V){let O=P/b,B=U/C,J=P/2,ne=U/2,H=D/2,te=b+1,ae=C+1,Q=0,be=0,$=new G;for(let Y=0;Y<ae;Y++){let Me=Y*B-ne;for(let qe=0;qe<te;qe++){let tt=qe*O-J;$[A]=tt*w,$[M]=Me*L,$[y]=H,o.push($.x,$.y,$.z),$[A]=0,$[M]=0,$[y]=D>0?1:-1,h.push($.x,$.y,$.z),g.push(qe/b),g.push(1-Y/C),Q+=1}}for(let Y=0;Y<C;Y++)for(let Me=0;Me<b;Me++){let qe=m+Me+te*Y,tt=m+Me+te*(Y+1),oe=m+(Me+1)+te*(Y+1),Be=m+(Me+1)+te*Y;c.push(qe,tt,Be),c.push(tt,oe,Be),be+=6}l.addGroup(p,be,V),p+=be,m+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ss=class i extends jt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],c=[],o=[],h=t/2,g=Math.PI/2*e,m=t,p=2*g+m,_=n*2+r,A=s+1,M=new G,y=new G;for(let w=0;w<=_;w++){let L=0,P=0,U=0,D=0;if(w<=n){let V=w/n,O=V*Math.PI/2;P=-h-e*Math.cos(O),U=e*Math.sin(O),D=-e*Math.cos(O),L=V*g}else if(w<=n+r){let V=(w-n)/r;P=-h+V*t,U=e,D=0,L=g+V*m}else{let V=(w-n-r)/n,O=V*Math.PI/2;P=h+e*Math.sin(O),U=e*Math.cos(O),D=e*Math.sin(O),L=g+m+V*g}let b=Math.max(0,Math.min(1,L/p)),C=0;w===0?C=.5/s:w===_&&(C=-.5/s);for(let V=0;V<=s;V++){let O=V/s,B=O*Math.PI*2,J=Math.sin(B),ne=Math.cos(B);y.x=-U*ne,y.y=P,y.z=U*J,l.push(y.x,y.y,y.z),M.set(-U*ne,D,U*J),M.normalize(),c.push(M.x,M.y,M.z),o.push(O+C,b)}if(w>0){let V=(w-1)*A;for(let O=0;O<s;O++){let B=V+O,J=V+O+1,ne=w*A+O,H=w*A+O+1;a.push(B,J,ne),a.push(J,H,ne)}}}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Gn=class i extends jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],o=new G,h=new xe;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let g=0,m=3;g<=t;g++,m+=3){let p=n+g/t*s;o.x=e*Math.cos(p),o.y=e*Math.sin(p),a.push(o.x,o.y,o.z),l.push(0,0,1),h.x=(a[m]/e+1)/2,h.y=(a[m+1]/e+1)/2,c.push(h.x,h.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yt=class i extends jt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],g=[],m=[],p=[],_=0,A=[],M=n/2,y=0;w(),a===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(h),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(p,2));function w(){let P=new G,U=new G,D=0,b=(t-e)/n;for(let C=0;C<=r;C++){let V=[],O=C/r,B=O*(t-e)+e;for(let J=0;J<=s;J++){let ne=J/s,H=ne*c+l,te=Math.sin(H),ae=Math.cos(H);U.x=B*te,U.y=-O*n+M,U.z=B*ae,g.push(U.x,U.y,U.z),P.set(te,b,ae).normalize(),m.push(P.x,P.y,P.z),p.push(ne,1-O),V.push(_++)}A.push(V)}for(let C=0;C<s;C++)for(let V=0;V<r;V++){let O=A[V][C],B=A[V+1][C],J=A[V+1][C+1],ne=A[V][C+1];(e>0||V!==0)&&(h.push(O,B,ne),D+=3),(t>0||V!==r-1)&&(h.push(B,J,ne),D+=3)}o.addGroup(y,D,0),y+=D}function L(P){let U=_,D=new xe,b=new G,C=0,V=P===!0?e:t,O=P===!0?1:-1;for(let J=1;J<=s;J++)g.push(0,M*O,0),m.push(0,O,0),p.push(.5,.5),_++;let B=_;for(let J=0;J<=s;J++){let H=J/s*c+l,te=Math.cos(H),ae=Math.sin(H);b.x=V*ae,b.y=M*O,b.z=V*te,g.push(b.x,b.y,b.z),m.push(0,O,0),D.x=te*.5+.5,D.y=ae*.5*O+.5,p.push(D.x,D.y),_++}for(let J=0;J<s;J++){let ne=U+J,H=B+J;P===!0?h.push(H,H+1,ne):h.push(H+1,H,ne),C+=3}o.addGroup(y,C,P===!0?1:2),y+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class i extends yt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],m=n[s+1]-h,p=(a-h)/m;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new xe:new G);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],l=new G,c=new Ft;for(let p=0;p<=e;p++){let _=p/e;s[p]=this.getTangentAt(_,new G)}r[0]=new G,a[0]=new G;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),g=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),g<=o&&(o=g,n.set(0,1,0)),m<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let _=Math.acos(Rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(l,_))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sr=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=c-this.aX,p=o-this.aY;c=m*h-p*g+this.aX,o=m*g+p*h+this.aY}return n.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cl=class extends Sr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let i=0,e=0,t=0,n=0;function s(r,a,l,c){i=r,e=l,t=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,h,g){let m=(a-r)/o-(l-r)/(o+h)+(l-a)/h,p=(l-a)/h-(c-a)/(h+g)+(c-l)/g;m*=h,p*=h,s(a,l,m,p)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var qu=new G,Yu=new G,ih=new kh,sh=new kh,rh=new kh,rs=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,h;this.closed||l>0?o=s[(l-1)%r]:(Yu.subVectors(s[0],s[1]).add(s[0]),o=Yu);let g=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(qu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(o.distanceToSquared(g),p),A=Math.pow(g.distanceToSquared(m),p),M=Math.pow(m.distanceToSquared(h),p);A<1e-4&&(A=1),_<1e-4&&(_=A),M<1e-4&&(M=A),ih.initNonuniformCatmullRom(o.x,g.x,m.x,h.x,_,A,M),sh.initNonuniformCatmullRom(o.y,g.y,m.y,h.y,_,A,M),rh.initNonuniformCatmullRom(o.z,g.z,m.z,h.z,_,A,M)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(o.x,g.x,m.x,h.x,this.tension),sh.initCatmullRom(o.y,g.y,m.y,h.y,this.tension),rh.initCatmullRom(o.z,g.z,m.z,h.z,this.tension));return n.set(ih.calc(c),sh.calc(c),rh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,c=i*l;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*l+r*i+t}function Np(i,e){let t=1-i;return t*t*e}function Up(i,e){return 2*(1-i)*i*e}function Fp(i,e){return i*i*e}function aa(i,e,t,n){return Np(i,e)+Up(i,t)+Fp(i,n)}function Op(i,e){let t=1-i;return t*t*t*e}function Bp(i,e){let t=1-i;return 3*t*t*i*e}function zp(i,e){return 3*(1-i)*i*i*e}function Hp(i,e){return i*i*i*e}function oa(i,e,t,n,s){return Op(i,e)+Bp(i,t)+zp(i,n)+Hp(i,s)}var Sa=class extends Yn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(oa(e,s.x,r.x,a.x,l.x),oa(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hl=class extends Yn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(oa(e,s.x,r.x,a.x,l.x),oa(e,s.y,r.y,a.y,l.y),oa(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Yn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Yn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends Yn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(e,s.x,r.x,a.x),aa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends Yn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(e,s.x,r.x,a.x),aa(e,s.y,r.y,a.y),aa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],h=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(Zu(l,c.x,o.x,h.x,g.x),Zu(l,c.y,o.y,h.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:rs,CubicBezierCurve:Sa,CubicBezierCurve3:hl,EllipseCurve:Sr,LineCurve:ba,LineCurve3:ul,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Ta,SplineCurve:wa}),fl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new dl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Aa=class extends fl{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ba(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ea(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Sa(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,s,r,a,l,c),this}absellipse(e,t,n,s,r,a,l,c){let o=new Sr(e,t,n,s,r,a,l,c);if(this.curves.length>0){let g=o.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ps=class extends Aa{constructor(e){super(e),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Aa().fromJSON(s))}return this}};function kp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,o;if(n&&(r=qp(i,e,r,t)),i.length>80*t){l=i[0],c=i[1];let h=l,g=c;for(let m=t;m<s;m+=t){let p=i[m],_=i[m+1];p<l&&(l=p),_<c&&(c=_),p>h&&(h=p),_>g&&(g=_)}o=Math.max(h-l,g-c),o=o!==0?32767/o:0}return Ra(r,a,t,l,c,o,0),a}function Xd(i,e,t,n,s){let r;if(s===i0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=$u(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=$u(a/n|0,i[a],i[a+1],r);return r&&br(r,r.next)&&(Pa(r),r=r.next),r}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(br(t,t.next)||rn(t.prev,t,t.next)===0)){if(Pa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ra(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Kp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,o=i.next;if(r?Vp(i,n,s,r):Gp(i)){e.push(c.i,i.i,o.i),Pa(i),i=o.next,l=o.next;continue}if(i=o,i===l){a?a===1?(i=Wp(Is(i),e),Ra(i,e,t,n,s,r,2)):a===2&&Xp(i,e,t,n,s,r):Ra(Is(i),e,t,n,s,r,1);break}}}function Gp(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,c=t.y,o=n.y,h=Math.min(s,r,a),g=Math.min(l,c,o),m=Math.max(s,r,a),p=Math.max(l,c,o),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=m&&_.y>=g&&_.y<=p&&ia(s,l,r,c,a,o,_.x,_.y)&&rn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Vp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(rn(s,r,a)>=0)return!1;let l=s.x,c=r.x,o=a.x,h=s.y,g=r.y,m=a.y,p=Math.min(l,c,o),_=Math.min(h,g,m),A=Math.max(l,c,o),M=Math.max(h,g,m),y=dh(p,_,e,t,n),w=dh(A,M,e,t,n),L=i.prevZ,P=i.nextZ;for(;L&&L.z>=y&&P&&P.z<=w;){if(L.x>=p&&L.x<=A&&L.y>=_&&L.y<=M&&L!==s&&L!==a&&ia(l,h,c,g,o,m,L.x,L.y)&&rn(L.prev,L,L.next)>=0||(L=L.prevZ,P.x>=p&&P.x<=A&&P.y>=_&&P.y<=M&&P!==s&&P!==a&&ia(l,h,c,g,o,m,P.x,P.y)&&rn(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;L&&L.z>=y;){if(L.x>=p&&L.x<=A&&L.y>=_&&L.y<=M&&L!==s&&L!==a&&ia(l,h,c,g,o,m,L.x,L.y)&&rn(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;P&&P.z<=w;){if(P.x>=p&&P.x<=A&&P.y>=_&&P.y<=M&&P!==s&&P!==a&&ia(l,h,c,g,o,m,P.x,P.y)&&rn(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function Wp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!br(n,s)&&Yd(n,t,t.next,s)&&Ca(n,s)&&Ca(s,n)&&(e.push(n.i,t.i,s.i),Pa(t),Pa(t.next),t=i=s),t=t.next}while(t!==i);return Is(t)}function Xp(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&e0(a,l)){let c=Zd(a,l);a=Is(a,a.next),c=Is(c,c.next),Ra(a,e,t,n,s,r,0),Ra(c,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function qp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,c=r<a-1?e[r+1]*n:i.length,o=Xd(i,l,c,n,!1);o===o.next&&(o.steiner=!0),s.push(jp(o))}s.sort(Yp);for(let r=0;r<s.length;r++)t=Zp(s[r],t);return t}function Yp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Zp(i,e){let t=$p(i,e);if(!t)return e;let n=Zd(t,i);return Is(n,n.next),Is(t,t.next)}function $p(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(br(i,t))return t;do{if(br(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let g=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,a=t.x<t.next.x?t:t.next,g===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,c=a.x,o=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&qd(s<o?n:r,s,c,o,s<o?r:n,s,t.x,t.y)){let g=Math.abs(s-t.y)/(n-t.x);Ca(t,i)&&(g<h||g===h&&(t.x>a.x||t.x===a.x&&Jp(a,t)))&&(a=t,h=g)}t=t.next}while(t!==l);return a}function Jp(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function Kp(i,e,t,n){let s=i;do s.z===0&&(s.z=dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qp(s)}function Qp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let o=0;o<t&&(l++,a=a.nextZ,!!a);o++);let c=t;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function qd(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function ia(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&qd(i,e,t,n,s,r,a,l)}function e0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!t0(i,e)&&(Ca(i,e)&&Ca(e,i)&&n0(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||br(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function br(i,e){return i.x===e.x&&i.y===e.y}function Yd(i,e,t,n){let s=Vo(rn(i,e,t)),r=Vo(rn(i,e,n)),a=Vo(rn(t,n,i)),l=Vo(rn(t,n,e));return!!(s!==r&&a!==l||s===0&&Go(i,t,e)||r===0&&Go(i,n,e)||a===0&&Go(t,i,n)||l===0&&Go(t,e,n))}function Go(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vo(i){return i>0?1:i<0?-1:0}function t0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ca(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function n0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zd(i,e){let t=fh(i.i,i.x,i.y),n=fh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $u(i,e,t,n){let s=fh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ph=class{static triangulate(e,t,n=2){return kp(e,t,n)}},Ss=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ju(e),Ku(n,e);let a=e.length;t.forEach(Ju);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Ku(n,t[c]);let l=ph.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function Ju(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ia=class i extends jt{constructor(e=new Ps([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,c=e.length;l<c;l++){let o=e[l];a(o)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(l){let c=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,M=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:s0,L,P=!1,U,D,b,C;if(y){L=y.getSpacedPoints(h),P=!0,m=!1;let pe=y.isCatmullRomCurve3?y.closed:!1;U=y.computeFrenetFrames(h,pe),D=new G,b=new G,C=new G}m||(M=0,p=0,_=0,A=0);let V=l.extractPoints(o),O=V.shape,B=V.holes;if(!Ss.isClockWise(O)){O=O.reverse();for(let pe=0,Ee=B.length;pe<Ee;pe++){let Te=B[pe];Ss.isClockWise(Te)&&(B[pe]=Te.reverse())}}function ne(pe){let Te=10000000000000001e-36,Ye=pe[0];for(let Ue=1;Ue<=pe.length;Ue++){let gt=Ue%pe.length,rt=pe[gt],Pt=rt.x-Ye.x,It=rt.y-Ye.y,Bt=Pt*Pt+It*It,X=Math.max(Math.abs(rt.x),Math.abs(rt.y),Math.abs(Ye.x),Math.abs(Ye.y)),on=Te*X*X;if(Bt<=on){pe.splice(gt,1),Ue--;continue}Ye=rt}}ne(O),B.forEach(ne);let H=B.length,te=O;for(let pe=0;pe<H;pe++){let Ee=B[pe];O=O.concat(Ee)}function ae(pe,Ee,Te){return Ee||mt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(Ee,Te)}let Q=O.length;function be(pe,Ee,Te){let Ye,Ue,gt,rt=pe.x-Ee.x,Pt=pe.y-Ee.y,It=Te.x-pe.x,Bt=Te.y-pe.y,X=rt*rt+Pt*Pt,on=rt*Bt-Pt*It;if(Math.abs(on)>Number.EPSILON){let Mt=Math.sqrt(X),Vt=Math.sqrt(It*It+Bt*Bt),ze=Ee.x-Pt/Mt,en=Ee.y+rt/Mt,ut=Te.x-Bt/Vt,at=Te.y+It/Vt,N=((ut-ze)*Bt-(at-en)*It)/(rt*Bt-Pt*It);Ye=ze+rt*N-pe.x,Ue=en+Pt*N-pe.y;let T=Ye*Ye+Ue*Ue;if(T<=2)return new xe(Ye,Ue);gt=Math.sqrt(T/2)}else{let Mt=!1;rt>Number.EPSILON?It>Number.EPSILON&&(Mt=!0):rt<-Number.EPSILON?It<-Number.EPSILON&&(Mt=!0):Math.sign(Pt)===Math.sign(Bt)&&(Mt=!0),Mt?(Ye=-Pt,Ue=rt,gt=Math.sqrt(X)):(Ye=rt,Ue=Pt,gt=Math.sqrt(X/2))}return new xe(Ye/gt,Ue/gt)}let $=[];for(let pe=0,Ee=te.length,Te=Ee-1,Ye=pe+1;pe<Ee;pe++,Te++,Ye++)Te===Ee&&(Te=0),Ye===Ee&&(Ye=0),$[pe]=be(te[pe],te[Te],te[Ye]);let Y=[],Me,qe=$.concat();for(let pe=0,Ee=H;pe<Ee;pe++){let Te=B[pe];Me=[];for(let Ye=0,Ue=Te.length,gt=Ue-1,rt=Ye+1;Ye<Ue;Ye++,gt++,rt++)gt===Ue&&(gt=0),rt===Ue&&(rt=0),Me[Ye]=be(Te[Ye],Te[gt],Te[rt]);Y.push(Me),qe=qe.concat(Me)}let tt;if(M===0)tt=Ss.triangulateShape(te,B);else{let pe=[],Ee=[];for(let Te=0;Te<M;Te++){let Ye=Te/M,Ue=p*Math.cos(Ye*Math.PI/2),gt=_*Math.sin(Ye*Math.PI/2)+A;for(let rt=0,Pt=te.length;rt<Pt;rt++){let It=ae(te[rt],$[rt],gt);ht(It.x,It.y,-Ue),Ye===0&&pe.push(It)}for(let rt=0,Pt=H;rt<Pt;rt++){let It=B[rt];Me=Y[rt];let Bt=[];for(let X=0,on=It.length;X<on;X++){let Mt=ae(It[X],Me[X],gt);ht(Mt.x,Mt.y,-Ue),Ye===0&&Bt.push(Mt)}Ye===0&&Ee.push(Bt)}}tt=Ss.triangulateShape(pe,Ee)}let oe=tt.length,Be=_+A;for(let pe=0;pe<Q;pe++){let Ee=m?ae(O[pe],qe[pe],Be):O[pe];P?(b.copy(U.normals[0]).multiplyScalar(Ee.x),D.copy(U.binormals[0]).multiplyScalar(Ee.y),C.copy(L[0]).add(b).add(D),ht(C.x,C.y,C.z)):ht(Ee.x,Ee.y,0)}for(let pe=1;pe<=h;pe++)for(let Ee=0;Ee<Q;Ee++){let Te=m?ae(O[Ee],qe[Ee],Be):O[Ee];P?(b.copy(U.normals[pe]).multiplyScalar(Te.x),D.copy(U.binormals[pe]).multiplyScalar(Te.y),C.copy(L[pe]).add(b).add(D),ht(C.x,C.y,C.z)):ht(Te.x,Te.y,g/h*pe)}for(let pe=M-1;pe>=0;pe--){let Ee=pe/M,Te=p*Math.cos(Ee*Math.PI/2),Ye=_*Math.sin(Ee*Math.PI/2)+A;for(let Ue=0,gt=te.length;Ue<gt;Ue++){let rt=ae(te[Ue],$[Ue],Ye);ht(rt.x,rt.y,g+Te)}for(let Ue=0,gt=B.length;Ue<gt;Ue++){let rt=B[Ue];Me=Y[Ue];for(let Pt=0,It=rt.length;Pt<It;Pt++){let Bt=ae(rt[Pt],Me[Pt],Ye);P?ht(Bt.x,Bt.y+L[h-1].y,L[h-1].x+Te):ht(Bt.x,Bt.y,g+Te)}}}Ze(),ot();function Ze(){let pe=s.length/3;if(m){let Ee=0,Te=Q*Ee;for(let Ye=0;Ye<oe;Ye++){let Ue=tt[Ye];Et(Ue[2]+Te,Ue[1]+Te,Ue[0]+Te)}Ee=h+M*2,Te=Q*Ee;for(let Ye=0;Ye<oe;Ye++){let Ue=tt[Ye];Et(Ue[0]+Te,Ue[1]+Te,Ue[2]+Te)}}else{for(let Ee=0;Ee<oe;Ee++){let Te=tt[Ee];Et(Te[2],Te[1],Te[0])}for(let Ee=0;Ee<oe;Ee++){let Te=tt[Ee];Et(Te[0]+Q*h,Te[1]+Q*h,Te[2]+Q*h)}}n.addGroup(pe,s.length/3-pe,0)}function ot(){let pe=s.length/3,Ee=0;ke(te,Ee),Ee+=te.length;for(let Te=0,Ye=B.length;Te<Ye;Te++){let Ue=B[Te];ke(Ue,Ee),Ee+=Ue.length}n.addGroup(pe,s.length/3-pe,1)}function ke(pe,Ee){let Te=pe.length;for(;--Te>=0;){let Ye=Te,Ue=Te-1;Ue<0&&(Ue=pe.length-1);for(let gt=0,rt=h+M*2;gt<rt;gt++){let Pt=Q*gt,It=Q*(gt+1),Bt=Ee+Ye+Pt,X=Ee+Ue+Pt,on=Ee+Ue+It,Mt=Ee+Ye+It;nt(Bt,X,on,Mt)}}}function ht(pe,Ee,Te){c.push(pe),c.push(Ee),c.push(Te)}function Et(pe,Ee,Te){ct(pe),ct(Ee),ct(Te);let Ye=s.length/3,Ue=w.generateTopUV(n,s,Ye-3,Ye-2,Ye-1);_t(Ue[0]),_t(Ue[1]),_t(Ue[2])}function nt(pe,Ee,Te,Ye){ct(pe),ct(Ee),ct(Ye),ct(Ee),ct(Te),ct(Ye);let Ue=s.length/3,gt=w.generateSideWallUV(n,s,Ue-6,Ue-3,Ue-2,Ue-1);_t(gt[0]),_t(gt[1]),_t(gt[3]),_t(gt[1]),_t(gt[2]),_t(gt[3])}function ct(pe){s.push(c[pe*3+0]),s.push(c[pe*3+1]),s.push(c[pe*3+2])}function _t(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return r0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new dl[s.type]().fromJSON(s)),new i(n,e.options)}},s0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],c=e[n*3+1],o=e[s*3],h=e[s*3+1];return[new xe(r,a),new xe(l,c),new xe(o,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],c=e[t*3+2],o=e[n*3],h=e[n*3+1],g=e[n*3+2],m=e[s*3],p=e[s*3+1],_=e[s*3+2],A=e[r*3],M=e[r*3+1],y=e[r*3+2];return Math.abs(l-h)<Math.abs(a-o)?[new xe(a,1-c),new xe(o,1-g),new xe(m,1-_),new xe(A,1-y)]:[new xe(l,1-c),new xe(h,1-g),new xe(p,1-_),new xe(M,1-y)]}};function r0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ti=class i extends jt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Rt(s,0,Math.PI*2);let r=[],a=[],l=[],c=[],o=[],h=1/t,g=new G,m=new xe,p=new G,_=new G,A=new G,M=0,y=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:M=e[w+1].x-e[w].x,y=e[w+1].y-e[w].y,p.x=y*1,p.y=-M,p.z=y*0,A.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:A.normalize(),c.push(A.x,A.y,A.z);break;default:M=e[w+1].x-e[w].x,y=e[w+1].y-e[w].y,p.x=y*1,p.y=-M,p.z=y*0,_.copy(p),p.x+=A.x,p.y+=A.y,p.z+=A.z,p.normalize(),c.push(p.x,p.y,p.z),A.copy(_)}for(let w=0;w<=t;w++){let L=n+w*h*s,P=Math.sin(L),U=Math.cos(L);for(let D=0;D<=e.length-1;D++){g.x=e[D].x*P,g.y=e[D].y,g.z=e[D].x*U,a.push(g.x,g.y,g.z),m.x=w/t,m.y=D/(e.length-1),l.push(m.x,m.y);let b=c[3*D+0]*P,C=c[3*D+1],V=c[3*D+0]*U;o.push(b,C,V)}}for(let w=0;w<t;w++)for(let L=0;L<e.length-1;L++){let P=L+w*e.length,U=P,D=P+e.length,b=P+e.length+1,C=P+1;r.push(U,D,C),r.push(b,C,D)}this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(l,2)),this.setAttribute("normal",new wt(o,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var wi=class i extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,g=e/l,m=t/c,p=[],_=[],A=[],M=[];for(let y=0;y<h;y++){let w=y*m-a;for(let L=0;L<o;L++){let P=L*g-r;_.push(P,-w,0),A.push(0,0,1),M.push(L/l),M.push(1-y/c)}}for(let y=0;y<c;y++)for(let w=0;w<l;w++){let L=w+o*y,P=w+o*(y+1),U=w+1+o*(y+1),D=w+1+o*y;p.push(L,P,D),p.push(P,U,D)}this.setIndex(p),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(A,3)),this.setAttribute("uv",new wt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Jt=class i extends jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,h=[],g=new G,m=new G,p=[],_=[],A=[],M=[];for(let y=0;y<=n;y++){let w=[],L=y/n,P=a+L*l,U=e*Math.cos(P),D=Math.sqrt(e*e-U*U),b=0;y===0&&a===0?b=.5/t:y===n&&c===Math.PI&&(b=-.5/t);for(let C=0;C<=t;C++){let V=C/t,O=s+V*r;g.x=-D*Math.cos(O),g.y=U,g.z=D*Math.sin(O),_.push(g.x,g.y,g.z),m.copy(g).normalize(),A.push(m.x,m.y,m.z),M.push(V+b,1-L),w.push(o++)}h.push(w)}for(let y=0;y<n;y++)for(let w=0;w<t;w++){let L=h[y][w+1],P=h[y][w],U=h[y+1][w],D=h[y+1][w+1];(y!==0||a>0)&&p.push(L,P,D),(y!==n-1||c<Math.PI)&&p.push(P,U,D)}this.setIndex(p),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(A,3)),this.setAttribute("uv",new wt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zn=class i extends jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],h=[],g=[],m=new G,p=new G,_=new G;for(let A=0;A<=n;A++){let M=a+A/n*l;for(let y=0;y<=s;y++){let w=y/s*r;p.x=(e+t*Math.cos(M))*Math.cos(w),p.y=(e+t*Math.cos(M))*Math.sin(w),p.z=t*Math.sin(M),o.push(p.x,p.y,p.z),m.x=e*Math.cos(w),m.y=e*Math.sin(w),_.subVectors(p,m).normalize(),h.push(_.x,_.y,_.z),g.push(y/s),g.push(A/n)}}for(let A=1;A<=n;A++)for(let M=1;M<=s;M++){let y=(s+1)*A+M-1,w=(s+1)*(A-1)+M-1,L=(s+1)*(A-1)+M,P=(s+1)*A+M;c.push(y,w,P),c.push(w,L,P)}this.setIndex(c),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ls=class i extends jt{constructor(e=new Ta(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new G,c=new G,o=new xe,h=new G,g=[],m=[],p=[],_=[];A(),this.setIndex(_),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(p,2));function A(){for(let L=0;L<t;L++)M(L);M(r===!1?t:0),w(),y()}function M(L){h=e.getPointAt(L/t,h);let P=a.normals[L],U=a.binormals[L];for(let D=0;D<=s;D++){let b=D/s*Math.PI*2,C=Math.sin(b),V=-Math.cos(b);c.x=V*P.x+C*U.x,c.y=V*P.y+C*U.y,c.z=V*P.z+C*U.z,c.normalize(),m.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,g.push(l.x,l.y,l.z)}}function y(){for(let L=1;L<=t;L++)for(let P=1;P<=s;P++){let U=(s+1)*(L-1)+(P-1),D=(s+1)*L+(P-1),b=(s+1)*L+P,C=(s+1)*(L-1)+P;_.push(U,D,C),_.push(D,b,C)}}function w(){for(let L=0;L<=t;L++)for(let P=0;P<=s;P++)o.x=L/t,o.y=P/s,p.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qu(s))s.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Nn(i){let e={};for(let t=0;t<i.length;t++){let n=zs(i[t]);for(let s in n)e[s]=n[s]}return e}function Qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Zi={clone:zs,merge:Nn},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=a0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Er=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},We=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ds=class extends We{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var La=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pl=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ml=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case ch:r=e,l=2*t-n;break;case hh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ch:a=e,c=2*n-t;break;case hh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),A=_*_,M=A*_,y=-m*M+2*m*A-m*_,w=(1+m)*M+(-1.5-2*m)*A+(-.5+m)*_+1,L=(-1-p)*M+(1.5+p)*A+.5*_,P=p*M-p*A;for(let U=0;U!==l;++U)r[U]=y*a[h+U]+w*a[o+U]+L*a[c+U]+P*a[g+U];return r}},xl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=(n-t)/(s-t),g=1-h;for(let m=0;m!==l;++m)r[m]=a[o+m]*g+a[c+m]*h;return r}},_l=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vl=class extends as{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this.inTangents,g=this.outTangents;if(!h||!g){let _=(n-t)/(s-t),A=1-_;for(let M=0;M!==l;++M)r[M]=a[o+M]*A+a[c+M]*_;return r}let m=l*2,p=e-1;for(let _=0;_!==l;++_){let A=a[o+_],M=a[c+_],y=p*m+_*2,w=g[y],L=g[y+1],P=e*m+_*2,U=h[P],D=h[P+1],b=h0(n,t,w,U,s);r[_]=$d(b,A,L,D,M)}return r}};function $d(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function c0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function h0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=$d(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=c0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var $n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Wo(e.settings)&&(n.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case il:t=this.InterpolantFactoryMethodLinear;break;case Yo:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Wo(this.settings)&&(ju(this.settings.inTangents,e),ju(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Wo(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){mt("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){mt("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&jf(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){mt("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yo,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=e[l],h=e[l+1];if(o!==h&&(l!==1||o!==e[0]))if(s)c=!0;else{let g=l*n,m=g-n,p=g+n;for(let _=0;_!==n;++_){let A=t[g+_];if(A!==t[m+_]||A!==t[p+_]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let g=l*n,m=a*n;for(let p=0;p!==n;++p)t[m+p]=t[g+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ju(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ed(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=il;var os=class extends $n{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=la;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};yl.prototype.ValueTypeName="color";var Ml=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Ml.prototype.ValueTypeName="number";var Sl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),o=e*l;for(let h=o+l;o!==h;o+=4)an.slerpFlat(r,0,a,o-l,a,o,c);return r}},Da=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends $n{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=la;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};bl.prototype.ValueTypeName="vector";var El=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,g){return o.push(h,g),this},this.removeHandler=function(h){let g=o.indexOf(h);return g!==-1&&o.splice(g,2),this},this.getHandler=function(h){for(let g=0,m=o.length;g<m;g+=2){let p=o[g],_=o[g+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jd=new El,Tl=class{constructor(e){this.manager=e!==void 0?e:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Na=class extends Tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ah=new Ft,td=new G,nd=new G,Ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ah,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===fr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xo=new G,qo=new an,yi=new G,Fa=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xo,qo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xo,qo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new G,id=new xe,sd=new xe,Rn=class extends Fa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,id,sd),t.subVectors(sd,id)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mh=class extends Ua{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ts*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wr=class extends Tr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new mh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},gh=class extends Ua{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Gi=class extends Tr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ar=class extends Fa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var cr=-90,hr=1,Rr=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(cr,hr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(cr,hr,e,t);r.layers=this.layers,this.add(r);let a=new Rn(cr,hr,e,t);a.layers=this.layers,this.add(a);let l=new Rn(cr,hr,e,t);l.layers=this.layers,this.add(l);let c=new Rn(cr,hr,e,t);c.layers=this.layers,this.add(c);let o=new Rn(cr,hr,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let o of t)this.remove(o);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,g=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(g,m,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},wl=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Oa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=u0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function u0(){this._document.hidden===!1&&this.reset()}var Vh="\\[\\]\\.:\\/",d0=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",f0="[^"+Vh.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",Wh),m0=/(WCOD+)?/.source.replace("WCOD",f0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),_0=new RegExp("^"+p0+m0+g0+x0+"$"),v0=["material","materials","bones","map"],xh=class{constructor(e,t,n){let s=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){let t=_0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=xh;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);var rd=new Ft,Ba=class{constructor(e,t,n=0,s=1/0){this.ray=new yr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(e,t=!0,n=[]){return _h(e,this,n,t),n.sort(ad),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_h(e[s],this,n,t);return n.sort(ad),n}};function ad(i,e){return i.distance-e.distance}function _h(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)_h(r[a],e,t,!0)}}var Jh=class Jh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Jh.prototype.isMatrix2=!0;var vh=Jh;function Xh(i,e,t,n){let s=y0(n);switch(t){case Ph:return i*e;case Ul:return i*e/s.components*s.byteLength;case Fl:return i*e/s.components*s.byteLength;case us:return i*e*2/s.components*s.byteLength;case Ol:return i*e*2/s.components*s.byteLength;case Ih:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case Bl:return i*e*4/s.components*s.byteLength;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Za:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case zl:case kl:return Math.max(i,8)*Math.max(e,8)/2;case Vl:case Wl:case ql:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xl:case Ja:case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cc:case hc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ka:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(i){switch(i){case Vn:case wh:return{byteLength:1,components:1};case Ir:case Ah:case Cn:return{byteLength:2,components:1};case Dl:case Nl:return{byteLength:2,components:4};case pi:case Ll:case ti:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function T0(i){let e=new WeakMap;function t(l,c){let o=l.array,h=l.usage,g=o.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,o,h),l.onUploadCallback();let p;if(o instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)p=i.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=i.SHORT;else if(o instanceof Uint32Array)p=i.UNSIGNED_INT;else if(o instanceof Int32Array)p=i.INT;else if(o instanceof Int8Array)p=i.BYTE;else if(o instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:m,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:g}}function n(l,c,o){let h=c.array,g=c.updateRanges;if(i.bindBuffer(o,l),g.length===0)i.bufferSubData(o,0,h);else{g.sort((p,_)=>p.start-_.start);let m=0;for(let p=1;p<g.length;p++){let _=g[m],A=g[p];A.start<=_.start+_.count+1?_.count=Math.max(_.count,A.start+A.count-_.start):(++m,g[m]=A)}g.length=m+1;for(let p=0,_=g.length;p<_;p++){let A=g[p];i.bufferSubData(o,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let o=e.get(l);if(o===void 0)e.set(l,t(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var w0=`#ifdef USE_ALPHAHASH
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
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
#endif`,H0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,J0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,bm=`uniform sampler2D dfgLUT;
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
}`,Em=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,$m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform float backgroundBlurriness;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,Ct={alphahash_fragment:w0,alphahash_pars_fragment:A0,alphamap_fragment:R0,alphamap_pars_fragment:C0,alphatest_fragment:P0,alphatest_pars_fragment:I0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:N0,batching_vertex:U0,begin_vertex:F0,beginnormal_vertex:O0,bsdfs:B0,iridescence_fragment:z0,bumpmap_pars_fragment:H0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:G0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:q0,color_pars_vertex:Y0,color_vertex:Z0,common:$0,defaultnormal_vertex:J0,displacementmap_pars_vertex:K0,displacementmap_vertex:Q0,emissivemap_fragment:j0,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:am,envmap_physical_pars_fragment:xm,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:_m,lights_toon_pars_fragment:vm,lights_phong_fragment:ym,lights_phong_pars_fragment:Mm,lights_physical_fragment:Sm,lights_physical_pars_fragment:bm,lights_fragment_begin:Em,lights_fragment_maps:Tm,lights_fragment_end:wm,lightprobes_pars_fragment:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Im,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Nm,map_particle_pars_fragment:Um,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Om,morphinstance_vertex:Bm,morphcolor_vertex:zm,morphnormal_vertex:Hm,morphtarget_pars_vertex:km,morphtarget_vertex:Gm,normal_fragment_begin:Vm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:$m,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:og,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:dg,skinning_vertex:fg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:_g,transmission_fragment:vg,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:Sg,uv_vertex:bg,worldpos_vertex:Eg,background_vert:Tg,background_frag:wg,backgroundCube_vert:Ag,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Pg,depth_vert:Ig,depth_frag:Lg,distance_vert:Dg,distance_frag:Ng,equirect_vert:Ug,equirect_frag:Fg,linedashed_vert:Og,linedashed_frag:Bg,meshbasic_vert:zg,meshbasic_frag:Hg,meshlambert_vert:kg,meshlambert_frag:Gg,meshmatcap_vert:Vg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:Zg,meshphysical_vert:$g,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:Qg,points_vert:jg,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Xe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Ci={basic:{uniforms:Nn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Nn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Nn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Nn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Nn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new je(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Nn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Nn([Xe.points,Xe.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Nn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Nn([Xe.common,Xe.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Nn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Nn([Xe.sprite,Xe.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:Nn([Xe.common,Xe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:Nn([Xe.lights,Xe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Ci.physical={uniforms:Nn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var xc={r:0,b:0,g:0},rx=new Ft,yf=new xt;yf.set(-1,0,0,0,1,0,0,0,1);function ax(i,e,t,n,s,r){let a=new je(0),l=s===!0?0:1,c,o,h=null,g=0,m=null;function p(w){let L=w.isScene===!0?w.background:null;if(L&&L.isTexture){let P=w.backgroundBlurriness>0;L=e.get(L,P)}return L}function _(w){let L=!1,P=p(w);P===null?M(a,l):P&&P.isColor&&(M(P,1),L=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(w,L){let P=p(L);P&&P.isCubeTexture?(o===void 0&&(o=new fe(new An(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:zs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(U,D,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=P,o.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(L.backgroundRotation)).transpose(),P.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(yf),o.material.toneMapped=Nt.getTransfer(P.colorSpace)!==kt,(h!==P||g!==P.version||m!==i.toneMapping)&&(o.material.needsUpdate=!0,h=P,g=P.version,m=i.toneMapping),o.layers.enableAll(),w.unshift(o,o.geometry,o.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new fe(new wi(2,2),new cn({name:"BackgroundMaterial",uniforms:zs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(P.colorSpace)!==kt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||g!==P.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=P,g=P.version,m=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function M(w,L){w.getRGB(xc,Gh(i)),t.buffers.color.setClear(xc.r,xc.g,xc.b,L,r)}function y(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,L=1){a.set(w),l=L,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,M(a,l)},render:_,addToRenderList:A,dispose:y}}function ox(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function l(B,J,ne,H,te){let ae=!1,Q=g(B,H,ne,J);r!==Q&&(r=Q,o(r.object)),ae=p(B,H,ne,te),ae&&_(B,H,ne,te),te!==null&&e.update(te,i.ELEMENT_ARRAY_BUFFER),(ae||a)&&(a=!1,P(B,J,ne,H),te!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function c(){return i.createVertexArray()}function o(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function g(B,J,ne,H){let te=H.wireframe===!0,ae=n[J.id];ae===void 0&&(ae={},n[J.id]=ae);let Q=B.isInstancedMesh===!0?B.id:0,be=ae[Q];be===void 0&&(be={},ae[Q]=be);let $=be[ne.id];$===void 0&&($={},be[ne.id]=$);let Y=$[te];return Y===void 0&&(Y=m(c()),$[te]=Y),Y}function m(B){let J=[],ne=[],H=[];for(let te=0;te<t;te++)J[te]=0,ne[te]=0,H[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ne,attributeDivisors:H,object:B,attributes:{},index:null}}function p(B,J,ne,H){let te=r.attributes,ae=J.attributes,Q=0,be=ne.getAttributes();for(let $ in be)if(be[$].location>=0){let Me=te[$],qe=ae[$];if(qe===void 0&&($==="instanceMatrix"&&B.instanceMatrix&&(qe=B.instanceMatrix),$==="instanceColor"&&B.instanceColor&&(qe=B.instanceColor)),Me===void 0||Me.attribute!==qe||qe&&Me.data!==qe.data)return!0;Q++}return r.attributesNum!==Q||r.index!==H}function _(B,J,ne,H){let te={},ae=J.attributes,Q=0,be=ne.getAttributes();for(let $ in be)if(be[$].location>=0){let Me=ae[$];Me===void 0&&($==="instanceMatrix"&&B.instanceMatrix&&(Me=B.instanceMatrix),$==="instanceColor"&&B.instanceColor&&(Me=B.instanceColor));let qe={};qe.attribute=Me,Me&&Me.data&&(qe.data=Me.data),te[$]=qe,Q++}r.attributes=te,r.attributesNum=Q,r.index=H}function A(){let B=r.newAttributes;for(let J=0,ne=B.length;J<ne;J++)B[J]=0}function M(B){y(B,0)}function y(B,J){let ne=r.newAttributes,H=r.enabledAttributes,te=r.attributeDivisors;ne[B]=1,H[B]===0&&(i.enableVertexAttribArray(B),H[B]=1),te[B]!==J&&(i.vertexAttribDivisor(B,J),te[B]=J)}function w(){let B=r.newAttributes,J=r.enabledAttributes;for(let ne=0,H=J.length;ne<H;ne++)J[ne]!==B[ne]&&(i.disableVertexAttribArray(ne),J[ne]=0)}function L(B,J,ne,H,te,ae,Q){Q===!0?i.vertexAttribIPointer(B,J,ne,te,ae):i.vertexAttribPointer(B,J,ne,H,te,ae)}function P(B,J,ne,H){A();let te=H.attributes,ae=ne.getAttributes(),Q=J.defaultAttributeValues;for(let be in ae){let $=ae[be];if($.location>=0){let Y=te[be];if(Y===void 0&&(be==="instanceMatrix"&&B.instanceMatrix&&(Y=B.instanceMatrix),be==="instanceColor"&&B.instanceColor&&(Y=B.instanceColor)),Y!==void 0){let Me=Y.normalized,qe=Y.itemSize,tt=e.get(Y);if(tt===void 0)continue;let oe=tt.buffer,Be=tt.type,Ze=tt.bytesPerElement,ot=Be===i.INT||Be===i.UNSIGNED_INT||Y.gpuType===Ll;if(Y.isInterleavedBufferAttribute){let ke=Y.data,ht=ke.isInterleavedBuffer===!0?ke.stride:ke.itemSize,Et=Y.offset;if(ke.isInstancedInterleavedBuffer||ke.isInstancedBufferAttribute){for(let nt=0;nt<$.locationSize;nt++)y($.location+nt,ke.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let nt=0;nt<$.locationSize;nt++)M($.location+nt);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let nt=0;nt<$.locationSize;nt++)L($.location+nt,qe/$.locationSize,Be,Me,ht*Ze,(Et+qe/$.locationSize*nt)*Ze,ot)}else{if(Y.isInstancedBufferAttribute){for(let ke=0;ke<$.locationSize;ke++)y($.location+ke,Y.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ke=0;ke<$.locationSize;ke++)M($.location+ke);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let ke=0;ke<$.locationSize;ke++)L($.location+ke,qe/$.locationSize,Be,Me,qe*Ze,qe/$.locationSize*ke*Ze,ot)}}else if(Q!==void 0){let Me=Q[be];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv($.location,Me);break;case 3:i.vertexAttrib3fv($.location,Me);break;case 4:i.vertexAttrib4fv($.location,Me);break;default:i.vertexAttrib1fv($.location,Me)}}}}w()}function U(){V();for(let B in n){let J=n[B];for(let ne in J){let H=J[ne];for(let te in H){let ae=H[te];for(let Q in ae)h(ae[Q].object),delete ae[Q];delete H[te]}}delete n[B]}}function D(B){if(n[B.id]===void 0)return;let J=n[B.id];for(let ne in J){let H=J[ne];for(let te in H){let ae=H[te];for(let Q in ae)h(ae[Q].object),delete ae[Q];delete H[te]}}delete n[B.id]}function b(B){for(let J in n){let ne=n[J];for(let H in ne){let te=ne[H];if(te[B.id]===void 0)continue;let ae=te[B.id];for(let Q in ae)h(ae[Q].object),delete ae[Q];delete te[B.id]}}}function C(B){for(let J in n){let ne=n[J],H=B.isInstancedMesh===!0?B.id:0,te=ne[H];if(te!==void 0){for(let ae in te){let Q=te[ae];for(let be in Q)h(Q[be].object),delete Q[be];delete te[ae]}delete ne[H],Object.keys(ne).length===0&&delete n[J]}}}function V(){O(),a=!0,r!==s&&(r=s,o(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:V,resetDefaultState:O,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfObject:C,releaseStatesOfProgram:b,initAttributes:A,enableAttribute:M,disableUnusedAttributes:w}}function lx(i,e,t){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),t.update(o,n,1)}function a(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),t.update(o,n,h))}function l(c,o,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let m=0;for(let p=0;p<h;p++)m+=o[p];t.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function cx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Jn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(b){let C=b===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Vn&&b!==ti&&!C&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",h=c(o);h!==o&&(ft("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:p,maxVertexTextures:_,maxTextureSize:A,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:w,maxVaryings:L,maxFragmentUniforms:P,maxSamples:U,samples:D}}function hx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new di,l=new xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let p=g.length!==0||m||n!==0||s;return s=m,n=g.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,m){t=h(g,m,0)},this.setState=function(g,m,p){let _=g.clippingPlanes,A=g.clipIntersection,M=g.clipShadows,y=i.get(g);if(!s||_===null||_.length===0||r&&!M)r?h(null):o();else{let w=r?0:n,L=w*4,P=y.clippingState||null;c.value=P,P=h(_,m,L,p);for(let U=0;U!==L;++U)P[U]=t[U];y.clippingState=P,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=w}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(g,m,p,_){let A=g!==null?g.length:0,M=null;if(A!==0){if(M=c.value,_!==!0||M===null){let y=p+A*4,w=m.matrixWorldInverse;l.getNormalMatrix(w),(M===null||M.length<y)&&(M=new Float32Array(y));for(let L=0,P=p;L!==A;++L,P+=4)a.copy(g[L]).applyMatrix4(w,l),a.normal.toArray(M,P),M[P+3]=a.constant}c.value=M,c.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,M}}var to=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Vi});r.uniforms.tEquirect.value=t;let a=new fe(s,r),l=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Bn),new Rr(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Kd=256,ux=3,dx=20,Mf=256,Sf=16,fx=3,px=new G,mx=new je,Dr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new fe(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=px}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,m=c.autoClearColor,p=c.autoClearDepth,_=c.autoClearStencil,A=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,A===null&&(e.background=c.getClearColor(mx));let M=new Rr(n,s,h);return M.position.copy(l),M.update(c,e),c.autoClear=g,c.autoClearColor=m,c.autoClearDepth=p,c.autoClearStencil=_,e.background=A,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kd,Bh(e))}_fromTexture(e,t){e.mapping===Os||e.mapping===Pr?this._setSize(e.image.length===0?Kd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qd(e,!1,!1),n=Math.log2(e)-ux;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Os||e.mapping===Pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gx(),this._integrationMaterial=xx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Sf);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-fx)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(Mf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Qd(i,e,t){return new to(i,{minFilter:Wi,generateMipmaps:e,type:Cn,colorSpace:ca,depthBuffer:t})}function no(i,e,t){return new cn({name:i,uniforms:e,vertexShader:Ct.cube_vert,fragmentShader:t,side:mn,blending:Vi,depthTest:!1,depthWrite:!1})}function gx(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mf}u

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
	`)}function xx(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sf}},`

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
	`)}function _x(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dx}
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
	`)}function jd(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ef(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(m,p=!1){return m==null?null:p?a(m):r(m)}function r(m){if(m&&m.isTexture){let p=m.mapping;if(p===Cl||p===Pl)if(e.has(m)){let _=e.get(m).texture;return l(_,m.mapping)}else{let _=m.image;if(_&&_.height>0){let A=new to(_.height);return A.fromEquirectangularTexture(i,m),e.set(m,A),m.addEventListener("dispose",o),l(A.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let p=m.mapping,_=p===Cl||p===Pl,A=p===Os||p===Pr;if(_||A){let M=t.get(m),y=M!==void 0?M.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==y)return n===null&&(n=new Dr(i)),M=_?n.fromEquirectangular(m,M):n.fromCubemap(m,M),M.texture.pmremVersion=m.pmremVersion,t.set(m,M),M.texture;if(M!==void 0)return M.texture;{let w=m.image;return _&&w&&w.height>0||A&&w&&c(w)?(n===null&&(n=new Dr(i)),M=_?n.fromEquirectangular(m):n.fromCubemap(m),M.texture.pmremVersion=m.pmremVersion,t.set(m,M),m.addEventListener("dispose",h),M.texture):null}}}return m}function l(m,p){return p===Cl?m.mapping=Os:p===Pl&&(m.mapping=Pr),m}function c(m){let p=0,_=6;for(let A=0;A<_;A++)m[A]!==void 0&&p++;return p===_}function o(m){let p=m.target;p.removeEventListener("dispose",o);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(m){let p=m.target;p.removeEventListener("dispose",h);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function yx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bs("WebGLRenderer: "+n+" extension not supported."),s}}}function Mx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(let M in _.attributes)e.remove(_.attributes[M]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let A=r.get(_);A&&(e.remove(A),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(_,A){return s[A.id]!==void 0||(A.addEventListener("dispose",l),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function h(_){let A=_.attributes;for(let M in A)e.update(A[M],i.ARRAY_BUFFER)}function g(_){let A=_.index,M=_.attributes.position,y=0;if(M===void 0)return;let w=A!==null?A.array.length:M.array.length/3-1,L=M.count>=65535?ga:ma,P=new L(Math.ceil(w/3)*6,1),U=P.array;if(A!==null){let b=A.array;y=A.version;for(let C=0,V=0;C<w;C+=3){let O=b[C+0],B=b[C+1],J=b[C+2];U[V++]=O,U[V++]=B,U[V++]=B,U[V++]=J,U[V++]=J,U[V++]=O}}else{y=M.version;for(let b=0,C=0;b<w;b+=3){let V=b+0,O=b+1,B=b+2;U[C++]=V,U[C++]=O,U[C++]=O,U[C++]=B,U[C++]=B,U[C++]=V}}P.version=y;let D=r.get(_);D&&e.remove(D),r.set(_,P)}function m(_){let A=r.get(_);if(A){let M=_.index;M!==null&&A.version<M.version&&g(_)}else g(_);return r.get(_)}function p(){for(let _ in s){let A=s[_].deref();A!==void 0&&c(A)}}return{get:o,update:h,getWireframeAttribute:m,dispose:p}}function Sx(i,e,t){let n;function s(g){n=g}let r,a;function l(g){r=g.type,a=g.bytesPerElement}function c(g,m){i.drawElements(n,m,r,g*a),t.update(m,n,1)}function o(g,m,p){p!==0&&(i.drawElementsInstanced(n,m,r,g*a,p),t.update(m,n,p))}function h(g,m,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,g,0,p);let A=0;for(let M=0;M<p;M++)A+=m[M];t.update(A,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function bx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,e,t){let n=new WeakMap,s=new tn;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=h!==void 0?h.length:0,m=n.get(l);if(m===void 0||m.count!==g){let V=function(){b.dispose(),n.delete(l),l.removeEventListener("dispose",V)};m!==void 0&&m.texture.dispose();let p=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,A=l.morphAttributes.color!==void 0,M=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],L=0;p===!0&&(L=1),_===!0&&(L=2),A===!0&&(L=3);let P=l.attributes.position.count*L,U=1;P>e.maxTextureSize&&(U=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let D=new Float32Array(P*U*4*g),b=new fa(D,P,U,g);b.type=ti,b.needsUpdate=!0;let C=L*4;for(let O=0;O<g;O++){let B=M[O],J=y[O],ne=w[O],H=P*U*4*O;for(let te=0;te<B.count;te++){let ae=te*C;p===!0&&(s.fromBufferAttribute(B,te),D[H+ae+0]=s.x,D[H+ae+1]=s.y,D[H+ae+2]=s.z,D[H+ae+3]=0),_===!0&&(s.fromBufferAttribute(J,te),D[H+ae+4]=s.x,D[H+ae+5]=s.y,D[H+ae+6]=s.z,D[H+ae+7]=0),A===!0&&(s.fromBufferAttribute(ne,te),D[H+ae+8]=s.x,D[H+ae+9]=s.y,D[H+ae+10]=s.z,D[H+ae+11]=ne.itemSize===4?s.w:1)}}m={count:g,texture:b,size:new xe(P,U)},n.set(l,m),l.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let A=0;A<o.length;A++)p+=o[A];let _=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Tx(i,e,t,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,g=o.geometry,m=e.get(o,g);if(r.get(m)!==h&&(e.update(m),r.set(m,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let p=o.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return m}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var wx={[za]:"LINEAR_TONE_MAPPING",[Ha]:"REINHARD_TONE_MAPPING",[ka]:"CINEON_TONE_MAPPING",[Fs]:"ACES_FILMIC_TONE_MAPPING",[Va]:"AGX_TONE_MAPPING",[Wa]:"NEUTRAL_TONE_MAPPING",[Ga]:"CUSTOM_TONE_MAPPING"};function Ax(i,e,t,n,s,r){let a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new jt;h.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new wt([0,2,0,0,2,0],2));let g=new Er({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new fe(h,g),p=new Ar(-1,1,1,-1,0,1),_=null,A=null,M=!1,y,w=null,L=[],P=!1;this.setSize=function(U,D){a.setSize(U,D),l!==null&&l.setSize(U,D),c!==null&&c.setSize(U,D);for(let b=0;b<L.length;b++){let C=L[b];C.setSize&&C.setSize(U,D)}},this.setEffects=function(U){L=U,P=L.length>0&&L[0].isRenderPass===!0;let D=a.width,b=a.height;L.length>0&&l===null&&(l=new _n(D,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),c=new _n(D,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&L.some(V=>V.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&o===null&&(o=new ki(D,b),r===!0&&(o.format=Xi,o.type=Bs)),a.dispose(),a.depthTexture=C?o:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let V=0;V<L.length;V++){let O=L[V];O.setSize&&O.setSize(D,b),C&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(o)}},this.begin=function(U,D){if(M||U.toneMapping===Ai&&L.length===0)return!1;if(w=D,D!==null){let b=D.width,C=D.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return P===!1&&U.setRenderTarget(a),y=U.toneMapping,U.toneMapping=Ai,!0},this.hasRenderPass=function(){return P},this.end=function(U,D){U.toneMapping=y,M=!0;let b=a,C=l;for(let V=0;V<L.length;V++){let O=L[V];O.enabled!==!1&&(O.render(U,C,b,D),O.needsSwap!==!1&&(b=C,C=C===l?c:l))}if(_!==U.outputColorSpace||A!==U.toneMapping){_=U.outputColorSpace,A=U.toneMapping,g.defines={},Nt.getTransfer(_)===kt&&(g.defines.SRGB_TRANSFER="");let V=wx[A];V&&(g.defines[V]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=b.texture,U.setRenderTarget(w),U.render(m,p),w=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),g.dispose()}}var bf=new zn,Ef=new ki(1,1),Tf=new ya(1),wf=new fa,Af=new al,Rf=new va,tf=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),af=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tf[s];if(r===void 0&&(r=new Float32Array(s),tf[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yc(i,e){let t=nf[e];t===void 0&&(t=new Int32Array(e),nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;af.set(n),i.uniformMatrix2fv(this.addr,!1,af),Sn(t,n)}}function Dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;rf.set(n),i.uniformMatrix3fv(this.addr,!1,rf),Sn(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;sf.set(n),i.uniformMatrix4fv(this.addr,!1,sf),Sn(t,n)}}function Ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function Mc(i){return i.version===0&&(i.compareFunction=Nh,i.needsUpdate=!0),i}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mc(Ef):r=bf,t.setTexture2D(e||r,s)}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Af,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mc(Tf):r=Rf,t.setTextureCube(e||r,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wf,s)}function Yx(i){switch(i){case 5126:return Rx;case 35664:return Cx;case 35665:return Px;case 35666:return Ix;case 35674:return Lx;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return Hx;case 36295:return kx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}function Zx(i,e){i.uniform1fv(this.addr,e)}function $x(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function Jx(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function Kx(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function Qx(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jx(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function e_(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function t_(i,e){i.uniform1iv(this.addr,e)}function n_(i,e){i.uniform2iv(this.addr,e)}function i_(i,e){i.uniform3iv(this.addr,e)}function s_(i,e){i.uniform4iv(this.addr,e)}function r_(i,e){i.uniform1uiv(this.addr,e)}function a_(i,e){i.uniform2uiv(this.addr,e)}function o_(i,e){i.uniform3uiv(this.addr,e)}function l_(i,e){i.uniform4uiv(this.addr,e)}function c_(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mc(Ef):a=bf;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function h_(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Af,r[a])}function u_(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mc(Tf):a=Rf;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function d_(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wf,r[a])}function f_(i){switch(i){case 5126:return Zx;case 35664:return $x;case 35665:return Jx;case 35666:return Kx;case 35674:return Qx;case 35675:return jx;case 35676:return e_;case 5124:case 35670:return t_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}var jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yx(t.type)}},eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function of(i,e){i.seq.push(e),i.map[e.id]=e}function p_(i,e,t){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),a=Kh.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){of(t,o===void 0?new jh(l,i,e):new eu(l,i,e));break}else{let g=t.map[l];g===void 0&&(g=new tu(l),of(t,g)),t=g}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);p_(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function lf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var m_=37297,g_=0;function x_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var cf=new xt;function __(i){Nt._getMatrix(cf,Nt.workingColorSpace,i);let e=`mat3( ${cf.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(i)){case ha:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+x_(i.getShaderSource(e),l)}else return r}function v_(i,e){let t=__(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y_={[za]:"Linear",[Ha]:"Reinhard",[ka]:"Cineon",[Fs]:"ACESFilmic",[Va]:"AgX",[Wa]:"Neutral",[Ga]:"Custom"};function M_(i,e){let t=y_[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _c=new G;function S_(){Nt.getLuminanceCoefficients(_c);let i=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function E_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function eo(i){return i!==""}function uf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function df(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(w_,A_)}function A_(i,e){let t=Ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nu(t)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(i){return i.replace(R_,C_)}function C_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var P_={[Ns]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function I_(i){return P_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L_={[Pr]:"ENVMAP_MODE_REFRACTION"};function D_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":L_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N_={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[Rd]:"ENVMAP_BLENDING_MIX",[Cd]:"ENVMAP_BLENDING_ADD"};function U_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":N_[i.combine]||"ENVMAP_BLENDING_NONE"}function F_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=I_(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=D_(t),g=U_(t),m=b_(t),p=E_(r),_=s.createProgram(),A,M,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(eo).join(`
`),A.length>0&&(A+=`
`),M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(eo).join(`
`),M.length>0&&(M+=`
`)):(A=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),M=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Ai?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,v_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),a=nu(a),a=uf(a,t),a=df(a,t),l=nu(l),l=uf(l,t),l=df(l,t),a=ff(a),l=ff(l),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,A=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,M=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let w=y+A+a,L=y+M+l,P=lf(s,s.VERTEX_SHADER,w),U=lf(s,s.FRAGMENT_SHADER,L);s.attachShader(_,P),s.attachShader(_,U),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(O){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",J=s.getShaderInfoLog(P)||"",ne=s.getShaderInfoLog(U)||"",H=B.trim(),te=J.trim(),ae=ne.trim(),Q=!0,be=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,U);else{let $=hf(s,P,"vertex"),Y=hf(s,U,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+H+`
`+$+`
`+Y)}else H!==""?ft("WebGLProgram: Program Info Log:",H):(te===""||ae==="")&&(be=!1);be&&(O.diagnostics={runnable:Q,programLog:H,vertexShader:{log:te,prefix:A},fragmentShader:{log:ae,prefix:M}})}s.deleteShader(P),s.deleteShader(U),b=new Lr(s,_),C=T_(s,_)}let b;this.getUniforms=function(){return b===void 0&&D(this),b};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(_,m_)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=U,this}var O_=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new su(e),t.set(e,n)),n}},su=class{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}};function B_(i){return i===us||i===Ja||i===Ka}function z_(i,e,t,n,s,r){let a=new gr,l=new iu,c=new Set,o=[],h=new Map,g=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function _(b,C,V,O,B,J){let ne=O.fog,H=B.geometry,te=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,ae=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,Q=e.get(b.envMap||te,ae),be=m[b.type],$=n.precision;b.precision!==null&&($=n.getMaxPrecision(b.precision),$!==b.precision&&ft("WebGLProgram.getParameters:",b.precision,"not supported, using",$,"instead."));let Y=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Me=Y!==void 0?Y.length:0,qe=0;H.morphAttributes.position!==void 0&&(qe=1),H.morphAttributes.normal!==void 0&&(qe=2),H.morphAttributes.color!==void 0&&(qe=3);let tt,oe,Be,Ze;if(be){let Ve=Ci[be];tt=Ve.vertexShader,oe=Ve.fragmentShader}else{tt=b.vertexShader,oe=b.fragmentShader;let Ve=l.getVertexShaderStage(b),Gt=l.getFragmentShaderStage(b);l.update(b,Ve,Gt),Be=Ve.id,Ze=Gt.id}let ot=i.getRenderTarget(),ke=i.state.buffers.depth.getReversed(),ht=B.isInstancedMesh===!0,Et=B.isBatchedMesh===!0,nt=!!b.map,ct=!!b.matcap,_t=!!Q,pe=_t&&Q.isPMREMTexture===!0,Ee=!!b.aoMap,Te=!!b.lightMap,Ye=!!b.bumpMap&&b.wireframe===!1,Ue=!!b.normalMap,gt=!!b.displacementMap,rt=!!b.emissiveMap,Pt=!!b.metalnessMap,It=!!b.roughnessMap,Bt=b.anisotropy>0,X=b.clearcoat>0,on=b.diffuseRoughness>0,Mt=b.dispersion>0,Vt=b.retroreflectivity>0,ze=b.iridescence>0,en=b.sheen>0,ut=b.transmission>0,at=Bt&&!!b.anisotropyMap,N=X&&!!b.clearcoatMap,T=X&&!!b.clearcoatNormalMap,j=X&&!!b.clearcoatRoughnessMap,we=on&&!!b.diffuseRoughnessMap,_e=ze&&!!b.iridescenceMap,Ie=ze&&!!b.iridescenceThicknessMap,Oe=en&&!!b.sheenColorMap,le=en&&!!b.sheenRoughnessMap,me=!!b.specularMap,De=!!b.specularColorMap,z=!!b.specularIntensityMap,ge=ut&&!!b.transmissionMap,ce=ut&&!!b.thicknessMap,Fe=!!b.gradientMap,Pe=!!b.alphaMap,Ne=b.alphaTest>0,lt=!!b.alphaHash,St=!!b.extensions,Re=Ai;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Re=i.toneMapping);let st=pe?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,vt={shaderID:be,shaderType:b.type,shaderName:b.name,vertexShader:tt,fragmentShader:oe,defines:b.defines,customVertexShaderID:Be,customFragmentShaderID:Ze,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:$,batching:Et,batchingColor:Et&&B._colorsTexture!==null,instancing:ht,instancingColor:ht&&B.instanceColor!==null,instancingMorph:ht&&B.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:nt,matcap:ct,envMap:_t,envMapMode:_t&&Q.mapping,envMapPMREM:pe,envMapMaxLod:pe?st.length-1:null,envMapSize:pe?st[0].width:null,aoMap:Ee,lightMap:Te,bumpMap:Ye,normalMap:Ue,displacementMap:gt,emissiveMap:rt,normalMapObjectSpace:Ue&&b.normalMapType===Ld,normalMapTangentSpace:Ue&&b.normalMapType===Qa,packedNormalMap:Ue&&b.normalMapType===Qa&&B_(b.normalMap.format),metalnessMap:Pt,roughnessMap:It,anisotropy:Bt,anisotropyMap:at,clearcoat:X,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:on,diffuseRoughnessMap:we,dispersion:Mt,retroreflection:Vt,iridescence:ze,iridescenceMap:_e,iridescenceThicknessMap:Ie,sheen:en,sheenColorMap:Oe,sheenRoughnessMap:le,specularMap:me,specularColorMap:De,specularIntensityMap:z,transmission:ut,transmissionMap:ge,thicknessMap:ce,gradientMap:Fe,opaque:b.transparent===!1&&b.blending===hs&&b.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ne,alphaHash:lt,combine:b.combine,mapUv:nt&&p(b.map.channel),aoMapUv:Ee&&p(b.aoMap.channel),lightMapUv:Te&&p(b.lightMap.channel),bumpMapUv:Ye&&p(b.bumpMap.channel),normalMapUv:Ue&&p(b.normalMap.channel),displacementMapUv:gt&&p(b.displacementMap.channel),emissiveMapUv:rt&&p(b.emissiveMap.channel),metalnessMapUv:Pt&&p(b.metalnessMap.channel),roughnessMapUv:It&&p(b.roughnessMap.channel),anisotropyMapUv:at&&p(b.anisotropyMap.channel),clearcoatMapUv:N&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:le&&p(b.sheenRoughnessMap.channel),specularMapUv:me&&p(b.specularMap.channel),specularColorMapUv:De&&p(b.specularColorMap.channel),specularIntensityMapUv:z&&p(b.specularIntensityMap.channel),transmissionMapUv:ge&&p(b.transmissionMap.channel),thicknessMapUv:ce&&p(b.thicknessMap.channel),alphaMapUv:Pe&&p(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ue||Bt),vertexNormals:!!H.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(nt||Pe),fog:!!ne,useFog:b.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||H.attributes.normal===void 0&&Ue===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ke,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:qe,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:J.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:nt&&b.map.isVideoTexture===!0&&Nt.getTransfer(b.map.colorSpace)===kt,decodeVideoTextureEmissive:rt&&b.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(b.emissiveMap.colorSpace)===kt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yn,flipSided:b.side===mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:St&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&b.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function A(b){let C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(let V in b.defines)C.push(V),C.push(b.defines[V]);return b.isRawShaderMaterial===!1&&(M(C,b),y(C,b),C.push(i.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function M(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapPMREM),b.push(C.envMapMaxLod),b.push(C.envMapSize),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.diffuseRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.numSunLights),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numSunLightShadows),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.numLightProbeGrids),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function y(b,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function w(b){let C=m[b.type],V;if(C){let O=Ci[C];V=Zi.clone(O.uniforms)}else V=b.uniforms;return V}function L(b,C){let V=h.get(C);return V!==void 0?++V.usedTimes:(V=new F_(i,C,b,s),o.push(V),h.set(C,V)),V}function P(b){if(--b.usedTimes===0){let C=o.indexOf(b);o[C]=o[o.length-1],o.pop(),h.delete(b.cacheKey),b.destroy()}}function U(b){l.remove(b)}function D(){l.dispose()}return{getParameters:_,getProgramCacheKey:A,getUniforms:w,acquireProgram:L,releaseProgram:P,releaseShaderCache:U,programs:o,dispose:D}}function H_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function k_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m){let p=0;return m.isInstancedMesh&&(p+=2),m.isSkinnedMesh&&(p+=1),p}function l(m,p,_,A,M,y){let w=i[e];return w===void 0?(w={id:m.id,object:m,geometry:p,material:_,materialVariant:a(m),groupOrder:A,renderOrder:m.renderOrder,z:M,group:y},i[e]=w):(w.id=m.id,w.object=m,w.geometry=p,w.material=_,w.materialVariant=a(m),w.groupOrder=A,w.renderOrder=m.renderOrder,w.z=M,w.group=y),e++,w}function c(m,p,_,A,M,y,w){w.reversedDepth===!0&&(M=-M);let L=l(m,p,_,A,M,y);_.transmission>0?n.push(L):_.transparent===!0?s.push(L):t.push(L)}function o(m,p,_,A,M,y){let w=l(m,p,_,A,M,y);_.transmission>0?n.unshift(w):_.transparent===!0?s.unshift(w):t.unshift(w)}function h(m,p){t.length>1&&t.sort(m||k_),n.length>1&&n.sort(p||mf),s.length>1&&s.sort(p||mf)}function g(){for(let m=e,p=i.length;m<p;m++){let _=i[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:g,sort:h}}function G_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gf,i.set(n,[a])):s>=r.length?(a=new gf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function V_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new je};break;case"SpotLight":t={position:new G,direction:new G,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var X_=0;function q_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Y_(i){let e=new V_,t=W_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new G);let s=new G,r=new Ft,a=new Ft;function l(o){let h=0,g=0,m=0;for(let J=0;J<9;J++)n.probe[J].set(0,0,0);let p=0,_=0,A=0,M=0,y=0,w=0,L=0,P=0,U=0,D=0,b=0,C=0,V=0,O=0;o.sort(q_);for(let J=0,ne=o.length;J<ne;J++){let H=o[J],te=H.color,ae=H.intensity,Q=H.distance,be=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===us?be=H.shadow.map.texture:be=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=te.r*ae,g+=te.g*ae,m+=te.b*ae;else if(H.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(H.sh.coefficients[$],ae);O++}else if(H.isSunLight){let $=e.get(H);if($.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let Y=H.shadow,Me=t.get(H);Me.shadowIntensity=Y.intensity,Me.shadowBias=Y.bias,Me.shadowNormalBias=Y.normalBias,Me.shadowRadius=Y.radius,Me.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[_]=Me,n.sunShadowMap[_]=be;let qe=Y.getViewportCount();for(let tt=0;tt<qe;tt++)n.sunShadowMatrix[A+tt]=Y.getMatrix(tt),n.sunShadowCascade[A+tt]=Y._cascadeData[tt];A+=qe,_++}n.sun[p]=$,p++}else if(H.isDirectionalLight){let $=e.get(H);if($.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let Y=H.shadow,Me=t.get(H);Me.shadowIntensity=Y.intensity,Me.shadowBias=Y.bias,Me.shadowNormalBias=Y.normalBias,Me.shadowRadius=Y.radius,Me.shadowMapSize=Y.mapSize,n.directionalShadow[M]=Me,n.directionalShadowMap[M]=be,n.directionalShadowMatrix[M]=H.shadow.matrix,U++}n.directional[M]=$,M++}else if(H.isSpotLight){let $=e.get(H);$.position.setFromMatrixPosition(H.matrixWorld),$.color.copy(te).multiplyScalar(ae),$.distance=Q,$.coneCos=Math.cos(H.angle),$.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),$.decay=H.decay,n.spot[w]=$;let Y=H.shadow;if(H.map&&(n.spotLightMap[C]=H.map,C++,Y.updateMatrices(H),H.castShadow&&V++),n.spotLightMatrix[w]=Y.matrix,H.castShadow){let Me=t.get(H);Me.shadowIntensity=Y.intensity,Me.shadowBias=Y.bias,Me.shadowNormalBias=Y.normalBias,Me.shadowRadius=Y.radius,Me.shadowMapSize=Y.mapSize,n.spotShadow[w]=Me,n.spotShadowMap[w]=be,b++}w++}else if(H.isRectAreaLight){let $=e.get(H);$.color.copy(te).multiplyScalar(ae),$.halfWidth.set(H.width*.5,0,0),$.halfHeight.set(0,H.height*.5,0),n.rectArea[L]=$,L++}else if(H.isPointLight){let $=e.get(H);if($.color.copy(H.color).multiplyScalar(H.intensity),$.distance=H.distance,$.decay=H.decay,H.castShadow){let Y=H.shadow,Me=t.get(H);Me.shadowIntensity=Y.intensity,Me.shadowBias=Y.bias,Me.shadowNormalBias=Y.normalBias,Me.shadowRadius=Y.radius,Me.shadowMapSize=Y.mapSize,Me.shadowCameraNear=Y.camera.near,Me.shadowCameraFar=Y.camera.far,n.pointShadow[y]=Me,n.pointShadowMap[y]=be,n.pointShadowMatrix[y]=H.shadow.matrix,D++}n.point[y]=$,y++}else if(H.isHemisphereLight){let $=e.get(H);$.skyColor.copy(H.color).multiplyScalar(ae),$.groundColor.copy(H.groundColor).multiplyScalar(ae),n.hemi[P]=$,P++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=m;let B=n.hash;(B.sunLength!==p||B.directionalLength!==M||B.pointLength!==y||B.spotLength!==w||B.rectAreaLength!==L||B.hemiLength!==P||B.numSunShadows!==_||B.numDirectionalShadows!==U||B.numPointShadows!==D||B.numSpotShadows!==b||B.numSpotMaps!==C||B.numLightProbes!==O)&&(n.sun.length=p,n.directional.length=M,n.spot.length=w,n.rectArea.length=L,n.point.length=y,n.hemi.length=P,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+C-V,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=V,n.numLightProbes=O,B.sunLength=p,B.directionalLength=M,B.pointLength=y,B.spotLength=w,B.rectAreaLength=L,B.hemiLength=P,B.numSunShadows=_,B.numDirectionalShadows=U,B.numPointShadows=D,B.numSpotShadows=b,B.numSpotMaps=C,B.numLightProbes=O,n.version=X_++)}function c(o,h){let g=0,m=0,p=0,_=0,A=0,M=0,y=h.matrixWorldInverse;for(let w=0,L=o.length;w<L;w++){let P=o[w];if(P.isSunLight){let U=n.sun[g];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(y),g++}else if(P.isDirectionalLight){let U=n.directional[m];U.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(y),m++}else if(P.isSpotLight){let U=n.spot[_];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(y),U.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(y),_++}else if(P.isRectAreaLight){let U=n.rectArea[A];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(y),a.identity(),r.copy(P.matrixWorld),r.premultiply(y),a.extractRotation(r),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),A++}else if(P.isPointLight){let U=n.point[p];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(y),p++}else if(P.isHemisphereLight){let U=n.hemi[M];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(y),M++}}}return{setup:l,setupView:c,state:n}}function xf(i){let e=new Y_(i),t=[],n=[],s=[];function r(g){h.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function l(g){n.push(g)}function c(){e.setup(t),s.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function o(g){e.setupView(t,g)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Z_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new xf(i),e.set(s,[l])):r>=a.length?(l=new xf(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var $_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`,K_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Q_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],_f=new Ft,ja=new G,Qh=new G;function j_(i,e,t){let n=new is,s=new xe,r=new xe,a=new tn,l=new pl,c=new ml,o={},h=t.maxTextureSize,g={[cs]:mn,[mn]:cs,[yn]:yn},m=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:$_,fragmentShader:J_}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let _=new jt;_.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new fe(_,m),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let y=this.type;this.render=function(D,b,C){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||D.length===0)return;this.type===cd&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let V=i.getRenderTarget(),O=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Vi),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let ne=y!==this.type;ne&&b.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(te=>te.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,te=D.length;H<te;H++){let ae=D[H],Q=ae.shadow;if(Q===void 0){ft("WebGLShadowMap:",ae,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let be=Q.getFrameExtents();s.multiply(be),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/be.x),s.x=r.x*be.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/be.y),s.y=r.y*be.y,Q.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=$,Q.map===null||ne===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Cr){if(ae.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new _n(s.x,s.y,{format:us,type:Cn,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),Q.map.texture.name=ae.name+".shadowMap",Q.map.depthTexture=new ki(s.x,s.y,ti),Q.map.depthTexture.name=ae.name+".shadowMapDepth",Q.map.depthTexture.format=Bi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=wn,Q.map.depthTexture.magFilter=wn}else ae.isPointLight?(Q.map=new to(s.x),Q.map.depthTexture=new ya(s.x,pi)):(Q.map=new _n(s.x,s.y),Q.map.depthTexture=new ki(s.x,s.y,pi)),Q.map.depthTexture.name=ae.name+".shadowMap",Q.map.depthTexture.format=Bi,this.type===Ns?(Q.map.depthTexture.compareFunction=$?Dh:Lh,Q.map.depthTexture.minFilter=Bn,Q.map.depthTexture.magFilter=Bn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=wn,Q.map.depthTexture.magFilter=wn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let Y=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ae.isPointLight!==!0&&Q.updateMatrices(ae,C);let Me=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:C.layers;for(let qe=0;qe<Y;qe++){let tt=Q.getCamera(qe);if(ae.isPointLight){let oe=Q.camera,Be=Q.matrix,Ze=ae.distance||oe.far;Ze!==oe.far&&(oe.far=Ze,oe.updateProjectionMatrix()),ja.setFromMatrixPosition(ae.matrixWorld),oe.position.copy(ja),Qh.copy(oe.position),Qh.add(K_[qe]),oe.up.copy(Q_[qe]),oe.lookAt(Qh),oe.updateMatrixWorld(),Be.makeTranslation(-ja.x,-ja.y,-ja.z),_f.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(_f,oe.coordinateSystem,oe.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,qe),i.clear();else{qe===0&&(i.setRenderTarget(Q.map),i.clear());let oe=Q.getViewport(qe);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),J.viewport(a)}n=Q.getFrustum(qe),P(b,C,tt,ae,Me,this.type)}Q.isPointLightShadow!==!0&&this.type===Cr&&w(Q,C),Q.needsUpdate=!1}y=this.type,M.needsUpdate=!1,i.setRenderTarget(V,O,B)};function w(D,b){let C=e.update(A);m.defines.VSM_SAMPLES!==D.blurSamples&&(m.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null?D.mapPass=new _n(s.x,s.y,{format:us,type:Cn}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),m.uniforms.shadow_pass.value=D.map.depthTexture,m.uniforms.resolution.value.set(D.map.width,D.map.height),m.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(b,null,C,m,A,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value.set(D.map.width,D.map.height),p.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(b,null,C,p,A,null)}function L(D,b,C,V){let O=null,B=C.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(B!==void 0)O=B;else if(O=C.isPointLight===!0?c:l,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let J=O.uuid,ne=b.uuid,H=o[J];H===void 0&&(H={},o[J]=H);let te=H[ne];te===void 0&&(te=O.clone(),H[ne]=te,b.addEventListener("dispose",U)),O=te}if(O.visible=b.visible,O.wireframe=b.wireframe,V===Cr?O.side=b.shadowSide!==null?b.shadowSide:b.side:O.side=b.shadowSide!==null?b.shadowSide:g[b.side],O.alphaMap=b.alphaMap,O.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,O.map=b.map,O.clipShadows=b.clipShadows,O.clippingPlanes=b.clippingPlanes,O.clipIntersection=b.clipIntersection,O.displacementMap=b.displacementMap,O.displacementScale=b.displacementScale,O.displacementBias=b.displacementBias,O.wireframeLinewidth=b.wireframeLinewidth,O.linewidth=b.linewidth,C.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let J=i.properties.get(O);J.light=C}return O}function P(D,b,C,V,O,B){if(D.visible===!1)return;if(D.layers.test(O)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&B===Cr)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,D.matrixWorld);let H=e.update(D),te=D.material;if(Array.isArray(te)){let ae=H.groups;for(let Q=0,be=ae.length;Q<be;Q++){let $=ae[Q],Y=te[$.materialIndex];if(Y&&Y.visible){let Me=L(D,Y,V,B);D.onBeforeShadow(i,D,b,C,H,Me,$),i.renderBufferDirect(C,null,H,Me,D,$),D.onAfterShadow(i,D,b,C,H,Me,$)}}}else if(te.visible){let ae=L(D,te,V,B);D.onBeforeShadow(i,D,b,C,H,ae,null),i.renderBufferDirect(C,null,H,ae,D,null),D.onAfterShadow(i,D,b,C,H,ae,null)}}let ne=D.children;for(let H=0,te=ne.length;H<te;H++)P(ne[H],b,C,V,O,B)}function U(D){D.target.removeEventListener("dispose",U);for(let C in o){let V=o[C],O=D.target.uuid;O in V&&(V[O].dispose(),delete V[O])}}}function ev(i,e){function t(){let z=!1,ge=new tn,ce=null,Fe=new tn(0,0,0,0);return{setMask:function(Pe){ce!==Pe&&!z&&(i.colorMask(Pe,Pe,Pe,Pe),ce=Pe)},setLocked:function(Pe){z=Pe},setClear:function(Pe,Ne,lt,St,Re){Re===!0&&(Pe*=St,Ne*=St,lt*=St),ge.set(Pe,Ne,lt,St),Fe.equals(ge)===!1&&(i.clearColor(Pe,Ne,lt,St),Fe.copy(ge))},reset:function(){z=!1,ce=null,Fe.set(-1,0,0,0)}}}function n(){let z=!1,ge=!1,ce=null,Fe=null,Pe=null;return{setReversed:function(Ne){if(ge!==Ne){let lt=e.get("EXT_clip_control");Ne?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),ge=Ne;let St=Pe;Pe=null,this.setClear(St)}},getReversed:function(){return ge},setTest:function(Ne){Ne?ke(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Ne){ce!==Ne&&!z&&(i.depthMask(Ne),ce=Ne)},setFunc:function(Ne){if(ge&&(Ne=Gd[Ne]),Fe!==Ne){switch(Ne){case $o:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=Ne}},setLocked:function(Ne){z=Ne},setClear:function(Ne){Pe!==Ne&&(Pe=Ne,ge&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){z=!1,ce=null,Fe=null,Pe=null,ge=!1}}}function s(){let z=!1,ge=null,ce=null,Fe=null,Pe=null,Ne=null,lt=null,St=null,Re=null;return{setTest:function(st){z||(st?ke(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(st){ge!==st&&!z&&(i.stencilMask(st),ge=st)},setFunc:function(st,vt,Ve){(ce!==st||Fe!==vt||Pe!==Ve)&&(i.stencilFunc(st,vt,Ve),ce=st,Fe=vt,Pe=Ve)},setOp:function(st,vt,Ve){(Ne!==st||lt!==vt||St!==Ve)&&(i.stencilOp(st,vt,Ve),Ne=st,lt=vt,St=Ve)},setLocked:function(st){z=st},setClear:function(st){Re!==st&&(i.clearStencil(st),Re=st)},reset:function(){z=!1,ge=null,ce=null,Fe=null,Pe=null,Ne=null,lt=null,St=null,Re=null}}}let r=new t,a=new n,l=new s,c={},o=new WeakMap,h={},g={},m={},p=new WeakMap,_=[],A=null,M=!1,y=null,w=null,L=null,P=null,U=null,D=null,b=null,C=new je(0,0,0),V=0,O=!1,B=null,J=null,ne=null,H=null,te=null,ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,be=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(be=parseFloat(/^WebGL (\d)/.exec($)[1]),Q=be>=1):$.indexOf("OpenGL ES")!==-1&&(be=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Q=be>=2);let Y=null,Me={},qe=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),oe=new tn().fromArray(qe),Be=new tn().fromArray(tt);function Ze(z,ge,ce,Fe){let Pe=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(z,Ne),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let lt=0;lt<ce;lt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ge+lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ne}let ot={};ot[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ke(i.DEPTH_TEST),a.setFunc(dr),Ye(!1),Ue(yh),ke(i.CULL_FACE),Ee(Vi);function ke(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ht(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Et(z,ge){return m[z]!==ge?(i.bindFramebuffer(z,ge),m[z]=ge,z===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=ge),z===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function nt(z,ge){let ce=_,Fe=!1;if(z){ce=p.get(ge),ce===void 0&&(ce=[],p.set(ge,ce));let Pe=z.textures;if(ce.length!==Pe.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,lt=Pe.length;Ne<lt;Ne++)ce[Ne]=i.COLOR_ATTACHMENT0+Ne;ce.length=Pe.length,Fe=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(ce)}function ct(z){return A!==z?(i.useProgram(z),A=z,!0):!1}let _t={[Us]:i.FUNC_ADD,[ud]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};_t[fd]=i.MIN,_t[pd]=i.MAX;let pe={[md]:i.ZERO,[gd]:i.ONE,[xd]:i.SRC_COLOR,[bh]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[Md]:i.DST_COLOR,[vd]:i.DST_ALPHA,[_d]:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,[Sd]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[Ed]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[wd]:i.CONSTANT_ALPHA,[Ad]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(z,ge,ce,Fe,Pe,Ne,lt,St,Re,st){if(z===Vi){M===!0&&(ht(i.BLEND),M=!1);return}if(M===!1&&(ke(i.BLEND),M=!0),z!==hd){if(z!==y||st!==O){if((w!==Us||U!==Us)&&(i.blendEquation(i.FUNC_ADD),w=Us,U=Us),st)switch(z){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",z);break}else switch(z){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mh:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",z);break}L=null,P=null,D=null,b=null,C.set(0,0,0),V=0,y=z,O=st}return}Pe=Pe||ge,Ne=Ne||ce,lt=lt||Fe,(ge!==w||Pe!==U)&&(i.blendEquationSeparate(_t[ge],_t[Pe]),w=ge,U=Pe),(ce!==L||Fe!==P||Ne!==D||lt!==b)&&(i.blendFuncSeparate(pe[ce],pe[Fe],pe[Ne],pe[lt]),L=ce,P=Fe,D=Ne,b=lt),(St.equals(C)===!1||Re!==V)&&(i.blendColor(St.r,St.g,St.b,Re),C.copy(St),V=Re),y=z,O=!1}function Te(z,ge){z.side===yn?ht(i.CULL_FACE):ke(i.CULL_FACE);let ce=z.side===mn;ge&&(ce=!ce),Ye(ce),z.blending===hs&&z.transparent===!1?Ee(Vi):Ee(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Fe=z.stencilWrite;l.setTest(Fe),Fe&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),rt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ke(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(z){B!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),B=z)}function Ue(z){z!==od?(ke(i.CULL_FACE),z!==J&&(z===yh?i.cullFace(i.BACK):z===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),J=z}function gt(z){z!==ne&&(Q&&i.lineWidth(z),ne=z)}function rt(z,ge,ce){z?(ke(i.POLYGON_OFFSET_FILL),(H!==ge||te!==ce)&&(H=ge,te=ce,a.getReversed()&&(ge=-ge,ce=-ce),i.polygonOffset(ge,ce))):ht(i.POLYGON_OFFSET_FILL)}function Pt(z){z?ke(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function It(z){z===void 0&&(z=i.TEXTURE0+ae-1),Y!==z&&(i.activeTexture(z),Y=z)}function Bt(z,ge,ce){ce===void 0&&(Y===null?ce=i.TEXTURE0+ae-1:ce=Y);let Fe=Me[ce];Fe===void 0&&(Fe={type:void 0,texture:void 0},Me[ce]=Fe),(Fe.type!==z||Fe.texture!==ge)&&(Y!==ce&&(i.activeTexture(ce),Y=ce),i.bindTexture(z,ge||ot[z]),Fe.type=z,Fe.texture=ge)}function X(){let z=Me[Y];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function on(){try{i.compressedTexImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function Vt(){try{i.texSubImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function ze(){try{i.texSubImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function en(){try{i.compressedTexSubImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function ut(){try{i.compressedTexSubImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function at(){try{i.texStorage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function N(){try{i.texStorage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function T(){try{i.texImage2D(...arguments)}catch(z){mt("WebGLState:",z)}}function j(){try{i.texImage3D(...arguments)}catch(z){mt("WebGLState:",z)}}function we(z){return g[z]!==void 0?g[z]:i.getParameter(z)}function _e(z,ge){g[z]!==ge&&(i.pixelStorei(z,ge),g[z]=ge)}function Ie(z){oe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),oe.copy(z))}function Oe(z){Be.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Be.copy(z))}function le(z,ge){let ce=o.get(ge);ce===void 0&&(ce=new WeakMap,o.set(ge,ce));let Fe=ce.get(z);Fe===void 0&&(Fe=i.getUniformBlockIndex(ge,z.name),i.uniformBlockBinding(ge,Fe,Fe),ce.set(z,Fe))}function me(z,ge,ce){let Pe=o.get(ge).get(z);c[Pe]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,ce),c[Pe]=ce)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},Y=null,Me={},m={},c={},p=new WeakMap,_=[],A=null,M=!1,y=null,w=null,L=null,P=null,U=null,D=null,b=null,C=new je(0,0,0),V=0,O=!1,B=null,J=null,ne=null,H=null,te=null,oe.set(0,0,i.canvas.width,i.canvas.height),Be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ke,disable:ht,bindFramebuffer:Et,drawBuffers:nt,useProgram:ct,setBlending:Ee,setMaterial:Te,setFlipSided:Ye,setCullFace:Ue,setLineWidth:gt,setPolygonOffset:rt,setScissorTest:Pt,activeTexture:It,bindTexture:Bt,unbindTexture:X,compressedTexImage2D:on,compressedTexImage3D:Mt,texImage2D:T,texImage3D:j,pixelStorei:_e,getParameter:we,updateUBOMapping:le,uniformBlockBinding:me,texStorage2D:at,texStorage3D:N,texSubImage2D:Vt,texSubImage3D:ze,compressedTexSubImage2D:en,compressedTexSubImage3D:ut,scissor:Ie,viewport:Oe,reset:De}}function tv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new xe,h=new WeakMap,g=new Set,m,p=new WeakMap,_=new Set,A=new FinalizationRegistry(N=>_.delete(N)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,T){return M?new OffscreenCanvas(N,T):ua("canvas")}function w(N,T,j){let we=1,_e=at(N);if((_e.width>j||_e.height>j)&&(we=j/Math.max(_e.width,_e.height)),we<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ie=Math.floor(we*_e.width),Oe=Math.floor(we*_e.height);m===void 0&&(m=y(Ie,Oe));let le=T?y(Ie,Oe):m;return le.width=Ie,le.height=Oe,le.getContext("2d").drawImage(N,0,0,Ie,Oe),ft("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Ie+"x"+Oe+")."),le}else return"data"in N&&ft("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),N;return N}function L(N){return N.generateMipmaps}function P(N){i.generateMipmap(N)}function U(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(N,T,j,we,_e,Ie=!1){if(N!==null){if(i[N]!==void 0)return i[N];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Oe;we&&(Oe=e.get("EXT_texture_norm16"),Oe||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=T;if(T===i.RED&&(j===i.FLOAT&&(le=i.R32F),j===i.HALF_FLOAT&&(le=i.R16F),j===i.UNSIGNED_BYTE&&(le=i.R8),j===i.UNSIGNED_SHORT&&Oe&&(le=Oe.R16_EXT),j===i.SHORT&&Oe&&(le=Oe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(le=i.R8UI),j===i.UNSIGNED_SHORT&&(le=i.R16UI),j===i.UNSIGNED_INT&&(le=i.R32UI),j===i.BYTE&&(le=i.R8I),j===i.SHORT&&(le=i.R16I),j===i.INT&&(le=i.R32I)),T===i.RG&&(j===i.FLOAT&&(le=i.RG32F),j===i.HALF_FLOAT&&(le=i.RG16F),j===i.UNSIGNED_BYTE&&(le=i.RG8),j===i.UNSIGNED_SHORT&&Oe&&(le=Oe.RG16_EXT),j===i.SHORT&&Oe&&(le=Oe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(le=i.RG8UI),j===i.UNSIGNED_SHORT&&(le=i.RG16UI),j===i.UNSIGNED_INT&&(le=i.RG32UI),j===i.BYTE&&(le=i.RG8I),j===i.SHORT&&(le=i.RG16I),j===i.INT&&(le=i.RG32I)),T===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(le=i.RGB8UI),j===i.UNSIGNED_SHORT&&(le=i.RGB16UI),j===i.UNSIGNED_INT&&(le=i.RGB32UI),j===i.BYTE&&(le=i.RGB8I),j===i.SHORT&&(le=i.RGB16I),j===i.INT&&(le=i.RGB32I)),T===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),j===i.UNSIGNED_INT&&(le=i.RGBA32UI),j===i.BYTE&&(le=i.RGBA8I),j===i.SHORT&&(le=i.RGBA16I),j===i.INT&&(le=i.RGBA32I)),T===i.RGB&&(j===i.UNSIGNED_SHORT&&Oe&&(le=Oe.RGB16_EXT),j===i.SHORT&&Oe&&(le=Oe.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),T===i.RGBA){let me=Ie?ha:Nt.getTransfer(_e);j===i.FLOAT&&(le=i.RGBA32F),j===i.HALF_FLOAT&&(le=i.RGBA16F),j===i.UNSIGNED_BYTE&&(le=me===kt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Oe&&(le=Oe.RGBA16_EXT),j===i.SHORT&&Oe&&(le=Oe.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function b(N,T){let j;return N?T===null||T===pi||T===Bs?j=i.DEPTH24_STENCIL8:T===ti?j=i.DEPTH32F_STENCIL8:T===Ir&&(j=i.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===pi||T===Bs?j=i.DEPTH_COMPONENT24:T===ti?j=i.DEPTH_COMPONENT32F:T===Ir&&(j=i.DEPTH_COMPONENT16),j}function C(N,T){return L(N)===!0||N.isFramebufferTexture&&N.minFilter!==wn&&N.minFilter!==Bn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function V(N){let T=new WeakRef(N);n.get(N).__ref=T,_.add(T),A.register(N,T,T)}function O(N){let T=n.get(N).__ref;T!==void 0&&(_.delete(T),A.unregister(T))}function B(N){ne(N.target)}function J(N){H(N.target)}function ne(N){N.removeEventListener("dispose",B),O(N),ae(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&g.delete(N)}function H(N){N.removeEventListener("dispose",J),O(N),be(N)}function te(){for(let N of _){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):ne(T))}_.clear(),g.clear()}function ae(N){let T=n.get(N);if(T.__webglInit===void 0)return;let j=N.source,we=p.get(j);if(we){let _e=we[T.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&Q(N),Object.keys(we).length===0&&p.delete(j)}n.remove(N)}function Q(N){let T=n.get(N);i.deleteTexture(T.__webglTexture);let j=N.source,we=p.get(j);delete we[T.__cacheKey],a.memory.textures--}function be(N){let T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=N.depthTexture;if(j&&j.renderTarget===N&&ne(j),N.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(T.__webglFramebuffer[_e]))for(let Ie=0;Ie<T.__webglFramebuffer[_e].length;Ie++)i.deleteFramebuffer(T.__webglFramebuffer[_e][Ie]);else i.deleteFramebuffer(T.__webglFramebuffer[_e]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[_e])}else{if(Array.isArray(T.__webglFramebuffer))for(let _e=0;_e<T.__webglFramebuffer.length;_e++)i.deleteFramebuffer(T.__webglFramebuffer[_e]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _e=0;_e<T.__webglColorRenderbuffer.length;_e++)T.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[_e]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let we=N.textures;for(let _e=0,Ie=we.length;_e<Ie;_e++){let Oe=n.get(we[_e]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),a.memory.textures--),n.remove(we[_e])}n.remove(N)}let $=0;function Y(){$=0}function Me(){return $}function qe(N){$=N}function tt(){let N=$;return N>=s.maxTextures&&ft("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,N}function oe(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function Be(N,T){let j=n.get(N);if(N.isVideoTexture&&en(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let we=N.image;if(we===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(j,N,T);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+T)}function Ze(N,T){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){Te(j,N,T);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+T)}function ot(N,T){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){Te(j,N,T);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+T)}function ke(N,T){let j=n.get(N);if(N.version>0&&j.__version!==N.version){Ye(j,N,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+T)}let ht={[Es]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},Et={[wn]:i.NEAREST,[Pd]:i.NEAREST_MIPMAP_NEAREST,[Xa]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},nt={[Nd]:i.NEVER,[Nh]:i.ALWAYS,[Ud]:i.LESS,[Lh]:i.LEQUAL,[Fd]:i.EQUAL,[Dh]:i.GEQUAL,[Od]:i.GREATER,[Bd]:i.NOTEQUAL};function ct(N,T){if(T.type===ti&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Bn||T.magFilter===Il||T.magFilter===Xa||T.magFilter===Wi||T.minFilter===Bn||T.minFilter===Il||T.minFilter===Xa||T.minFilter===Wi)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,ht[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ht[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ht[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Et[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Et[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,nt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wn||T.minFilter!==Xa&&T.minFilter!==Wi||T.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function _t(N,T){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",B),V(T));let we=T.source,_e=p.get(we);_e===void 0&&(_e={},p.set(we,_e));let Ie=oe(T);if(Ie!==N.__cacheKey){_e[Ie]===void 0&&(_e[Ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),_e[Ie].usedTimes++;let Oe=_e[N.__cacheKey];Oe!==void 0&&(_e[N.__cacheKey].usedTimes--,Oe.usedTimes===0&&Q(T)),N.__cacheKey=Ie,N.__webglTexture=_e[Ie].texture}return j}function pe(N,T,j){return Math.floor(Math.floor(N/j)/T)}function Ee(N,T,j,we){let Ie=N.updateRanges;if(Ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,j,we,T.data);else{Ie.sort((z,ge)=>z.start-ge.start);let Oe=0;for(let z=1;z<Ie.length;z++){let ge=Ie[Oe],ce=Ie[z],Fe=ge.start+ge.count,Pe=pe(ce.start,T.width,4),Ne=pe(ge.start,T.width,4);ce.start<=Fe+1&&Pe===Ne&&pe(ce.start+ce.count-1,T.width,4)===Pe?ge.count=Math.max(ge.count,ce.start+ce.count-ge.start):(++Oe,Ie[Oe]=ce)}Ie.length=Oe+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),me=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let z=0,ge=Ie.length;z<ge;z++){let ce=Ie[z],Fe=Math.floor(ce.start/4),Pe=Math.ceil(ce.count/4),Ne=Fe%T.width,lt=Math.floor(Fe/T.width),St=Pe,Re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,lt),t.texSubImage2D(i.TEXTURE_2D,0,Ne,lt,St,Re,j,we,T.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function Te(N,T,j){let we=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(we=i.TEXTURE_3D);let _e=_t(N,T),Ie=T.source;t.bindTexture(we,N.__webglTexture,i.TEXTURE0+j);let Oe=n.get(Ie);if(Ie.version!==Oe.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Re=Nt.getPrimaries(Nt.workingColorSpace),st=T.colorSpace===qi?null:Nt.getPrimaries(T.colorSpace),vt=T.colorSpace===qi||Re===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let me=w(T.image,!1,s.maxTextureSize);me=ut(T,me);let De=r.convert(T.format,T.colorSpace),z=r.convert(T.type),ge=D(T.internalFormat,De,z,T.normalized,T.colorSpace,T.isVideoTexture);ct(we,T);let ce,Fe=T.mipmaps,Pe=T.isVideoTexture!==!0,Ne=Oe.__version===void 0||_e===!0,lt=Ie.dataReady,St=C(T,me);if(T.isDepthTexture)ge=b(T.format===Xi,T.type),Ne&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,ge,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,ge,me.width,me.height,0,De,z,null));else if(T.isDataTexture)if(Fe.length>0){Pe&&Ne&&t.texStorage2D(i.TEXTURE_2D,St,ge,Fe[0].width,Fe[0].height);for(let Re=0,st=Fe.length;Re<st;Re++)ce=Fe[Re],Pe?lt&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,ce.width,ce.height,De,z,ce.data):t.texImage2D(i.TEXTURE_2D,Re,ge,ce.width,ce.height,0,De,z,ce.data);T.generateMipmaps=!1}else Pe?(Ne&&t.texStorage2D(i.TEXTURE_2D,St,ge,me.width,me.height),lt&&Ee(T,me,De,z)):t.texImage2D(i.TEXTURE_2D,0,ge,me.width,me.height,0,De,z,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Pe&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,St,ge,Fe[0].width,Fe[0].height,me.depth);for(let Re=0,st=Fe.length;Re<st;Re++)if(ce=Fe[Re],T.format!==Jn)if(De!==null)if(Pe){if(lt)if(T.layerUpdates.size>0){let vt=Xh(ce.width,ce.height,T.format,T.type);for(let Ve of T.layerUpdates){let Gt=ce.data.subarray(Ve*vt/ce.data.BYTES_PER_ELEMENT,(Ve+1)*vt/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,Ve,ce.width,ce.height,1,De,Gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,ce.width,ce.height,me.depth,De,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,ge,ce.width,ce.height,me.depth,0,ce.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?lt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,ce.width,ce.height,me.depth,De,z,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,ge,ce.width,ce.height,me.depth,0,De,z,ce.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Pe&&Ne&&t.texStorage2D(i.TEXTURE_2D,St,ge,Fe[0].width,Fe[0].height);for(let Re=0,st=Fe.length;Re<st;Re++)ce=Fe[Re],T.format!==Jn?De!==null?Pe?lt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,ce.width,ce.height,De,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,ge,ce.width,ce.height,0,ce.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?lt&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,ce.width,ce.height,De,z,ce.data):t.texImage2D(i.TEXTURE_2D,Re,ge,ce.width,ce.height,0,De,z,ce.data)}else if(T.isDataArrayTexture)if(Pe){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,St,ge,me.width,me.height,me.depth),lt)if(T.layerUpdates.size>0){let Re=Xh(me.width,me.height,T.format,T.type);for(let st of T.layerUpdates){let vt=me.data.subarray(st*Re/me.data.BYTES_PER_ELEMENT,(st+1)*Re/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,me.width,me.height,1,De,z,vt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,De,z,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,me.width,me.height,me.depth,0,De,z,me.data);else if(T.isData3DTexture)Pe?(Ne&&t.texStorage3D(i.TEXTURE_3D,St,ge,me.width,me.height,me.depth),lt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,De,z,me.data)):t.texImage3D(i.TEXTURE_3D,0,ge,me.width,me.height,me.depth,0,De,z,me.data);else if(T.isFramebufferTexture){if(Ne)if(Pe)t.texStorage2D(i.TEXTURE_2D,St,ge,me.width,me.height);else{let Re=me.width,st=me.height;for(let vt=0;vt<St;vt++)t.texImage2D(i.TEXTURE_2D,vt,ge,Re,st,0,De,z,null),Re>>=1,st>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Re=i.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),me.parentNode!==Re){Re.appendChild(me),g.add(T),Re.onpaint=st=>{let vt=st.changedElements;for(let Ve of g)vt.includes(Ve.image)&&(Ve.needsUpdate=!0)},Re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,me);else{let vt=i.RGBA,Ve=i.RGBA,Gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,vt,Ve,Gt,me)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Fe.length>0){if(Pe&&Ne){let Re=at(Fe[0]);t.texStorage2D(i.TEXTURE_2D,St,ge,Re.width,Re.height)}for(let Re=0,st=Fe.length;Re<st;Re++)ce=Fe[Re],Pe?lt&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,De,z,ce):t.texImage2D(i.TEXTURE_2D,Re,ge,De,z,ce);T.generateMipmaps=!1}else if(Pe){if(Ne){let Re=at(me);t.texStorage2D(i.TEXTURE_2D,St,ge,Re.width,Re.height)}lt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,z,me)}else t.texImage2D(i.TEXTURE_2D,0,ge,De,z,me);L(T)&&T.mipmapsAutoUpdate===!0&&P(we),Oe.__version=Ie.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ye(N,T,j){if(T.image.length!==6)return;let we=_t(N,T),_e=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+j);let Ie=n.get(_e);if(_e.version!==Ie.__version||we===!0){t.activeTexture(i.TEXTURE0+j);let Oe=Nt.getPrimaries(Nt.workingColorSpace),le=T.colorSpace===qi?null:Nt.getPrimaries(T.colorSpace),me=T.colorSpace===qi||Oe===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let De=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let Ve=0;Ve<6;Ve++)!De&&!z?ge[Ve]=w(T.image[Ve],!0,s.maxCubemapSize):ge[Ve]=z?T.image[Ve].image:T.image[Ve],ge[Ve]=ut(T,ge[Ve]);let ce=ge[0],Fe=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),Ne=D(T.internalFormat,Fe,Pe,T.normalized,T.colorSpace),lt=T.isVideoTexture!==!0,St=Ie.__version===void 0||we===!0,Re=_e.dataReady,st=C(T,ce);ct(i.TEXTURE_CUBE_MAP,T);let vt;if(T.isDepthTexture){if(Ne=b(T.format===Xi,T.type),St)if(lt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ne,ce.width,ce.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ne,ce.width,ce.height,0,Fe,Pe,null)}else if(De){lt&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Ne,ce.width,ce.height);for(let Ve=0;Ve<6;Ve++){vt=ge[Ve].mipmaps;for(let Gt=0;Gt<vt.length;Gt++){let hn=vt[Gt];T.format!==Jn?Fe!==null?lt?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Gt,0,0,hn.width,hn.height,Fe,hn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Gt,Ne,hn.width,hn.height,0,hn.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Gt,0,0,hn.width,hn.height,Fe,Pe,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Gt,Ne,hn.width,hn.height,0,Fe,Pe,hn.data)}}}else{if(vt=T.mipmaps,lt&&St){vt.length>0&&st++;let Ve=at(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Ne,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(z){lt?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,ge[Ve].width,ge[Ve].height,Fe,Pe,ge[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ne,ge[Ve].width,ge[Ve].height,0,Fe,Pe,ge[Ve].data);for(let Gt=0;Gt<vt.length;Gt++){let mi=vt[Gt].image[Ve].image;lt?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Gt+1,0,0,mi.width,mi.height,Fe,Pe,mi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Gt+1,Ne,mi.width,mi.height,0,Fe,Pe,mi.data)}}else{lt?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Fe,Pe,ge[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ne,Fe,Pe,ge[Ve]);for(let Gt=0;Gt<vt.length;Gt++){let hn=vt[Gt];lt?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Gt+1,0,0,Fe,Pe,hn.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Gt+1,Ne,Fe,Pe,hn.image[Ve])}}}L(T)&&T.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),Ie.__version=_e.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ue(N,T,j,we,_e,Ie){let Oe=r.convert(j.format,j.colorSpace),le=r.convert(j.type),me=D(j.internalFormat,Oe,le,j.normalized,j.colorSpace),De=n.get(T),z=n.get(j);if(z.__renderTarget=T,!De.__hasExternalTextures){let ge=Math.max(1,T.width>>Ie),ce=Math.max(1,T.height>>Ie);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Ie,me,ge,ce,T.depth,0,Oe,le,null):t.texImage2D(_e,Ie,me,ge,ce,0,Oe,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ze(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,_e,z.__webglTexture,0,Vt(T)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,_e,z.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(N,T,j){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){let we=T.depthTexture,_e=we&&we.isDepthTexture?we.type:null,Ie=b(T.stencilBuffer,_e),Oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ze(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(T),Ie,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(T),Ie,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,N)}else{let we=T.textures;for(let _e=0;_e<we.length;_e++){let Ie=we[_e],Oe=r.convert(Ie.format,Ie.colorSpace),le=r.convert(Ie.type),me=D(Ie.internalFormat,Oe,le,Ie.normalized,Ie.colorSpace);ze(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(T),me,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(T),me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,me,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(N,T,j){let we=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(T.depthTexture);_e.__renderTarget=T;let Ie=we?T.depthTexture.image[0]:T.depthTexture.image;(!_e.__webglTexture||Ie.width!==T.width||Ie.height!==T.height)&&(Ie.width=T.width,Ie.height=T.height,T.depthTexture.needsUpdate=!0),we?ke(T.depthTexture,0):Be(T.depthTexture,0);let Oe=_e.__webglTexture,le=Vt(T),me=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,De=T.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Bi)ze(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,me,Oe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,De,me,Oe,0);else if(T.depthTexture.format===Xi)ze(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,me,Oe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,De,me,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(N){let T=n.get(N),j=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let we=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),we){let _e=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,we.removeEventListener("dispose",_e)};we.addEventListener("dispose",_e),T.__depthDisposeCallback=_e}T.__boundDepthTexture=we}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let we=0;we<6;we++)rt(T.__webglFramebuffer[we],N,we);else N.texture.mipmaps.length>0?rt(T.__webglFramebuffer[0],N,0):rt(T.__webglFramebuffer,N,0);else if(j){T.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[we]),T.__webglDepthbuffer[we]===void 0)T.__webglDepthbuffer[we]=i.createRenderbuffer(),gt(T.__webglDepthbuffer[we],N,!1);else{let _e=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Ie)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),gt(T.__webglDepthbuffer,N,!1);else{let _e=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(N,T,j){let we=n.get(N);T!==void 0&&Ue(we.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Pt(N)}function Bt(N){let T=N.texture,j=n.get(N),we=n.get(T);N.addEventListener("dispose",J),V(N);let _e=N.textures,Ie=N.isWebGLCubeRenderTarget===!0,Oe=_e.length>1;if(Oe||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=T.version,a.memory.textures++),Ie){j.__webglFramebuffer=[];for(let le=0;le<6;le++)if(T.mipmaps.length>0){j.__webglFramebuffer[le]=[];for(let me=0;me<T.mipmaps.length;me++)j.__webglFramebuffer[le][me]=i.createFramebuffer()}else j.__webglFramebuffer[le]=i.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let le=0;le<T.mipmaps.length;le++)j.__webglFramebuffer[le]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let le=0,me=_e.length;le<me;le++){let De=n.get(_e[le]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ze(N)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let le=0;le<_e.length;le++){let me=_e[le];j.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[le]);let De=r.convert(me.format,me.colorSpace),z=r.convert(me.type),ge=D(me.internalFormat,De,z,me.normalized,me.colorSpace,N.isXRRenderTarget===!0),ce=Vt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,ge,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,j.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),ct(i.TEXTURE_CUBE_MAP,T);for(let le=0;le<6;le++)if(T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)Ue(j.__webglFramebuffer[le][me],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,me);else Ue(j.__webglFramebuffer[le],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);L(T)?P(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let le=0,me=_e.length;le<me;le++){let De=_e[le],z=n.get(De),ge=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ge=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,z.__webglTexture),ct(ge,De),Ue(j.__webglFramebuffer,N,De,i.COLOR_ATTACHMENT0+le,ge,0),L(De)&&P(ge)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(le=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,we.__webglTexture),ct(le,T),T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)Ue(j.__webglFramebuffer[me],N,T,i.COLOR_ATTACHMENT0,le,me);else Ue(j.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,le,0);L(T)?P(le):T.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Pt(N)}function X(N){let T=N.textures;for(let j=0,we=T.length;j<we;j++){let _e=T[j];if(L(_e)&&_e.mipmapsAutoUpdate===!0){let Ie=U(N),Oe=n.get(_e).__webglTexture;t.bindTexture(Ie,Oe),P(Ie),t.unbindTexture()}}}let on=[];function Mt(N){if(N.samples>0){if(ze(N)===!1){let T=N.textures,j=N.width,we=N.height,_e=i.COLOR_BUFFER_BIT,Ie=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(N),le=T.length>1;if(le)for(let De=0;De<T.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let De=0;De<T.length;De++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);let z=n.get(T[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,j,we,0,0,j,we,_e,i.NEAREST),c===!0&&(on.length=0,on.push(i.COLOR_ATTACHMENT0+De),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&on.push(Ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,on))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let De=0;De<T.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);let z=n.get(T[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Vt(N){return Math.min(s.maxSamples,N.samples)}function ze(N){let T=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function en(N){let T=a.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function ut(N,T){let j=N.colorSpace,we=N.format,_e=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==ca&&j!==qi&&(Nt.getTransfer(j)===kt?(we!==Jn||_e!==Vn)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",j)),T}function at(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(o.width=N.naturalWidth||N.width,o.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(o.width=N.displayWidth,o.height=N.displayHeight):(o.width=N.width,o.height=N.height),o}this.allocateTextureUnit=tt,this.resetTextureUnits=Y,this.getTextureUnits=Me,this.setTextureUnits=qe,this.setTexture2D=Be,this.setTexture2DArray=Ze,this.setTexture3D=ot,this.setTextureCube=ke,this.rebindTextures=It,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=ze,this.dispose=te}function nv(i,e){function t(n,s=qi){let r,a=Nt.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Ah)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Ih)return i.RGB;if(n===Jn)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Ul)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===us)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===qa||n===Ya||n===Za||n===$a)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===Hl||n===kl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Ja||n===Zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Wl)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ql)return r.COMPRESSED_R11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ja)return r.COMPRESSED_RG11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$l||n===Jl||n===Kl||n===Ql||n===jl||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$l)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cc||n===hc||n===uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cc)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===fc||n===Ka||n===pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,g=null,m=null,p=null,_=null,A=typeof XRWebGLBinding<"u",M=new ru,y={},w=t.getContextAttributes(),L=null,P=null,U=[],D=[],b=new xe,C=null,V=null,O=new Rn;O.viewport=new tn;let B=new Rn;B.viewport=new tn;let J=[O,B],ne=new wl,H=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Be=U[oe];return Be===void 0&&(Be=new xr,U[oe]=Be),Be.getTargetRaySpace()},this.getControllerGrip=function(oe){let Be=U[oe];return Be===void 0&&(Be=new xr,U[oe]=Be),Be.getGripSpace()},this.getHand=function(oe){let Be=U[oe];return Be===void 0&&(Be=new xr,U[oe]=Be),Be.getHandSpace()};function ae(oe){let Be=D.indexOf(oe.inputSource);if(Be===-1)return;let Ze=U[Be];Ze!==void 0&&(Ze.update(oe.inputSource,oe.frame,o||a),Ze.dispatchEvent({type:oe.type,data:oe.inputSource}))}function Q(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",be);for(let oe=0;oe<U.length;oe++){let Be=D[oe];Be!==null&&(D[oe]=null,U[oe].disconnect(Be))}H=null,te=null,M.reset();for(let oe in y)delete y[oe];if(e.setRenderTarget(L),p=null,m=null,g=null,s=null,P=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(b.width,b.height,!1),V!==null){let oe=V.camera;oe.fov=V.fov,oe.zoom=V.zoom,oe.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){l=oe,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(oe){o=oe},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return g===null&&A&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",be),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(b),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ze=null,ot=null,ke=null;w.depth&&(ke=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ze=w.stencil?Xi:Bi,ot=w.stencil?Bs:pi);let ht={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};g=this.getBinding(),m=g.createProjectionLayer(ht),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),P=new _n(m.textureWidth,m.textureHeight,{format:Jn,type:Vn,depthTexture:new ki(m.textureWidth,m.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Ze),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Ze={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ze),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),P=new _n(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function be(oe){for(let Be=0;Be<oe.removed.length;Be++){let Ze=oe.removed[Be],ot=D.indexOf(Ze);ot>=0&&(D[ot]=null,U[ot].disconnect(Ze))}for(let Be=0;Be<oe.added.length;Be++){let Ze=oe.added[Be],ot=D.indexOf(Ze);if(ot===-1){for(let ht=0;ht<U.length;ht++)if(ht>=D.length){D.push(Ze),ot=ht;break}else if(D[ht]===null){D[ht]=Ze,ot=ht;break}if(ot===-1)break}let ke=U[ot];ke&&ke.connect(Ze)}}function $(oe,Be){Be===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Be.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Be=oe.near,Ze=oe.far;M.texture!==null&&(M.depthNear>0&&(Be=M.depthNear),M.depthFar>0&&(Ze=M.depthFar)),ne.near=B.near=O.near=Be,ne.far=B.far=O.far=Ze,(H!==ne.near||te!==ne.far)&&(s.updateRenderState({depthNear:ne.near,depthFar:ne.far}),H=ne.near,te=ne.far),ne.layers.mask=oe.layers.mask|6,O.layers.mask=ne.layers.mask&-5,B.layers.mask=ne.layers.mask&-3;let ot=oe.parent,ke=ne.cameras;$(ne,ot);for(let ht=0;ht<ke.length;ht++)$(ke[ht],ot);ne.projectionMatrix.copy(O.projectionMatrix),ne.projectionMatrixInverse.copy(O.projectionMatrixInverse),V===null&&oe.isPerspectiveCamera&&(V={camera:oe,fov:oe.fov,zoom:oe.zoom}),Y(oe,ne,ot)};function Y(oe,Be,Ze){Ze===null?oe.matrix.copy(Be.matrixWorld):(oe.matrix.copy(Ze.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Be.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Be.projectionMatrix),oe.projectionMatrixInverse.copy(Be.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Ts*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(m===null&&p===null))return c},this.setFoveation=function(oe){c=oe,m!==null&&(m.fixedFoveation=oe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=oe)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(ne)},this.getCameraTexture=function(oe){return y[oe]};let Me=null;function qe(oe,Be){if(h=Be.getViewerPose(o||a),_=Be,h!==null){let Ze=h.views;p!==null&&(e.setRenderTargetFramebuffer(P,p.framebuffer),e.setRenderTarget(P));let ot=!1;Ze.length!==ne.cameras.length&&(ne.cameras.length=0,ot=!0);for(let nt=0;nt<Ze.length;nt++){let ct=Ze[nt],_t=null;if(p!==null)_t=p.getViewport(ct);else{let Ee=g.getViewSubImage(m,ct);_t=Ee.viewport,nt===0&&(e.setRenderTargetTextures(P,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(P))}let pe=J[nt];pe===void 0&&(pe=new Rn,pe.layers.enable(nt),pe.viewport=new tn,J[nt]=pe),pe.matrix.fromArray(ct.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(ct.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(_t.x,_t.y,_t.width,_t.height),nt===0&&(ne.matrix.copy(pe.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),ot===!0&&ne.cameras.push(pe)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){g=n.getBinding();let nt=g.getDepthInformation(Ze[0]);nt&&nt.isValid&&nt.texture&&M.init(nt,s.renderState)}if(ke&&ke.includes("camera-access")&&A){e.state.unbindTexture(),g=n.getBinding();for(let nt=0;nt<Ze.length;nt++){let ct=Ze[nt].camera;if(ct){let _t=y[ct];_t||(_t=new Ma,y[ct]=_t);let pe=g.getCameraImage(ct);_t.sourceTexture=pe}}}}for(let Ze=0;Ze<U.length;Ze++){let ot=D[Ze],ke=U[Ze];ot!==null&&ke!==void 0&&ke.update(ot,Be,o||a)}Me&&Me(oe,Be),Be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Be}),_=null}let tt=new vf;tt.setAnimationLoop(qe),this.setAnimationLoop=function(oe){Me=oe},this.dispose=function(){}}},rv=new Ft,Cf=new xt;Cf.set(-1,0,0,0,1,0,0,0,1);function av(i,e){function t(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function n(M,y){y.color.getRGB(M.fogColor.value,Gh(i)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function s(M,y,w,L,P){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(M,y):y.isMeshLambertMaterial?(r(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(M,y),g(M,y)):y.isMeshPhongMaterial?(r(M,y),h(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(M,y),m(M,y),y.isMeshPhysicalMaterial&&p(M,y,P)):y.isMeshMatcapMaterial?(r(M,y),_(M,y)):y.isMeshDepthMaterial?r(M,y):y.isMeshDistanceMaterial?(r(M,y),A(M,y)):y.isMeshNormalMaterial?r(M,y):y.isLineBasicMaterial?(a(M,y),y.isLineDashedMaterial&&l(M,y)):y.isPointsMaterial?c(M,y,w,L):y.isSpriteMaterial?o(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,t(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,t(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===mn&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,t(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===mn&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,t(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,t(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);let w=e.get(y),L=w.envMap,P=w.envMapRotation;L&&(M.envMap.value=L,M.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(P)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(Cf),M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,M.aoMapTransform))}function a(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,t(y.map,M.mapTransform))}function l(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function c(M,y,w,L){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*w,M.scale.value=L*.5,y.map&&(M.map.value=y.map,t(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function o(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,t(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function h(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function g(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function m(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function p(M,y,w){M.ior.value=y.ior,y.diffuseRoughness>0&&(M.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===mn&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.retroreflectivity>0&&(M.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=w.texture,M.transmissionSamplerSize.value.set(w.width,w.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,M.specularIntensityMapTransform))}function _(M,y){y.matcap&&(M.matcap.value=y.matcap)}function A(M,y){let w=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(w.matrixWorld),M.nearDistance.value=w.shadow.camera.near,M.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,e,t,n){let s={},r={};function a(w,L){let P=L.program;n.uniformBlockBinding(w,P,s[w.id])}function l(w,L){let P=s[w.id];P===void 0&&(_(w),P=c(w),s[w.id]=P,w.addEventListener("dispose",M));let U=L.program;n.updateUBOMapping(w,U);let D=e.render.frame;r[w.id]!==D&&(o(w),r[w.id]=D)}function c(w){let L=i.createBuffer(),P=w.__size,U=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,P,U),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function o(w){let L=s[w.id],P=w.uniforms,U=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let D=0,b=P.length;D<b;D++){let C=P[D];if(Array.isArray(C))for(let V=0,O=C.length;V<O;V++)h(C[V],D,V,U);else h(C,D,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,L,P,U){if(m(w,L,P,U)===!0){let D=w.__offset,b=w.value;if(Array.isArray(b)){let C=0;for(let V=0;V<b.length;V++){let O=b[V],B=A(O,!0);g(O,w.__data,C),C+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else g(b,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,w.__data)}}function g(w,L,P){typeof w=="number"||typeof w=="boolean"?L[P]=w:w.isMatrix3?(L[P]=w.elements[0],L[P+1]=w.elements[1],L[P+2]=w.elements[2],L[P+3]=0,L[P+4]=w.elements[3],L[P+5]=w.elements[4],L[P+6]=w.elements[5],L[P+7]=0,L[P+8]=w.elements[6],L[P+9]=w.elements[7],L[P+10]=w.elements[8],L[P+11]=0):ArrayBuffer.isView(w)?L.set(w.subarray(0,L.length-P),P):w.toArray(L,P)}function m(w,L,P,U){let D=w.value,b=L+"_"+P;if(Array.isArray(D)){U[b]===void 0&&(U[b]=[]);let C=U[b],V=!1;for(let O=0;O<D.length;O++)p(D[O],C,O)===!0&&(V=!0);return V}return p(D,U,b)}function p(w,L,P){if(L[P]===void 0)return typeof w=="number"||typeof w=="boolean"?L[P]=w:ArrayBuffer.isView(w)?L[P]=w.slice():L[P]=w.clone(),!0;{let U=L[P];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return L[P]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(U.equals(w)===!1)return U.copy(w),!0}}return!1}function _(w){let L=w.uniforms,P=0,U=16;for(let b=0,C=L.length;b<C;b++){let V=Array.isArray(L[b])?L[b]:[L[b]];for(let O=0,B=V.length;O<B;O++){let J=V[O],ne=Array.isArray(J.value)?J.value:[J.value],H=Array.isArray(L[b])||Array.isArray(J.value),te=P;for(let Q=0,be=ne.length;Q<be;Q++){let $=ne[Q],Y=A($,H),Me=P%U,qe=Me%Y.boundary,tt=Me+qe;P+=qe,tt!==0&&U-tt<Y.storage&&(P+=U-tt),Q===0&&(te=P),P+=Y.storage}let ae=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new ae((P-te)/Float32Array.BYTES_PER_ELEMENT),J.__offset=te}}let D=P%U;return D>0&&(P+=U-D),w.__size=P,w.__cache={},this}function A(w,L){let P={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(P.boundary=4,P.storage=4):w.isVector2?(P.boundary=8,P.storage=8):w.isVector3||w.isColor?(P.boundary=16,P.storage=12):w.isVector4?(P.boundary=16,P.storage=16):w.isMatrix3?(P.boundary=16,P.storage=48):w.isMatrix4?(P.boundary=16,P.storage=64):w.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(P.boundary=16,P.storage=w.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",w),L===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function M(w){let L=w.target;L.removeEventListener("dispose",M),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function y(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:l,dispose:y}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function cv(){return Ri===null&&(Ri=new Rs(lv,16,16,us,Cn),Ri.name="DFG_LUT",Ri.minFilter=Bn,Ri.magFilter=Bn,Ri.wrapS=Mi,Ri.wrapT=Mi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var vc=class{constructor(e={}){let{canvas:t=zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:p=Vn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let A=p,M=new Set([Bl,Ol,Fl]),y=new Set([Vn,pi,Ir,Bs,Dl,Nl]),w=new Uint32Array(4),L=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[]},U=null,D=null,b=[],C=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,B=!1,J=null,ne=null,H=null,te=null;this._outputColorSpace=On;let ae=0,Q=0,be=null,$=-1,Y=null,Me=new tn,qe=new tn,tt=null,oe=new je(0),Be=0,Ze=t.width,ot=t.height,ke=1,ht=null,Et=null,nt=new tn(0,0,Ze,ot),ct=new tn(0,0,Ze,ot),_t=!1,pe=new is,Ee=new ol,Te=!1,Ye=!1,Ue=new Ft,gt=new G,rt=new tn,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Bt(){return be===null?ke:1}let X=n;function on(R,W){return t.getContext(R,W)}let Mt,Vt,ze,en,ut,at,N,T,j,we,_e,Ie,Oe,le,me,De,z,ge,ce,Fe,Pe,Ne,lt;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),X===null){let W="webgl2";if(X=on(W,R),X===null)throw on(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}St()}catch(R){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),mt("WebGLRenderer: "+R.message),R}function St(){Mt=new yx(X),Mt.init(),Pe=new nv(X,Mt),Vt=new cx(X,Mt,e,Pe),ze=new ev(X,Mt),Vt.reversedDepthBuffer&&m&&ze.buffers.depth.setReversed(!0),ne=X.createFramebuffer(),H=X.createFramebuffer(),te=X.createFramebuffer(),en=new bx(X),ut=new H_,at=new tv(X,Mt,ze,ut,Vt,Pe,en),N=new vx(O),T=new T0(X),Ne=new ox(X,T),j=new Mx(X,T,en,Ne),we=new Tx(X,j,T,Ne,en),ge=new Ex(X,Vt,at),me=new hx(ut),_e=new z_(O,N,Mt,Vt,Ne,me),Ie=new av(O,ut),Oe=new G_,le=new Z_(Mt),z=new ax(O,N,ze,we,_,c),De=new j_(O,we,Vt),lt=new ov(X,en,Vt,ze),ce=new lx(X,Mt,en),Fe=new Sx(X,Mt,en),en.programs=_e.programs,O.capabilities=Vt,O.extensions=Mt,O.properties=ut,O.renderLists=Oe,O.shadowMap=De,O.state=ze,O.info=en}A!==Vn&&(V=new Ax(A,t.width,t.height,l,s,r));let Re=new au(O,X);this.xr=Re,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=Mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ke},this.setPixelRatio=function(R){R!==void 0&&(ke=R,this.setSize(Ze,ot,!1))},this.getSize=function(R){return R.set(Ze,ot)},this.setSize=function(R,W,re=!0){if(Re.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Ze=R,ot=W,t.width=Math.floor(R*ke),t.height=Math.floor(W*ke),re===!0&&(t.style.width=R+"px",t.style.height=W+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Ze*ke,ot*ke).floor()},this.setDrawingBufferSize=function(R,W,re){Ze=R,ot=W,ke=re,t.width=Math.floor(R*re),t.height=Math.floor(W*re),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(A===Vn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Me)},this.getViewport=function(R){return R.copy(nt)},this.setViewport=function(R,W,re,K){R.isVector4?nt.set(R.x,R.y,R.z,R.w):nt.set(R,W,re,K),ze.viewport(Me.copy(nt).multiplyScalar(Bt()).round())},this.getScissor=function(R){return R.copy(ct)},this.setScissor=function(R,W,re,K){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,W,re,K),ze.scissor(qe.copy(ct).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(R){ze.setScissorTest(_t=R)},this.setOpaqueSort=function(R){ht=R},this.setTransparentSort=function(R){Et=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,re=!0){let K=0;if(R){let ee=!1;if(be!==null){let He=be.texture.format;ee=M.has(He)}if(ee){let He=be.texture.type,Ke=y.has(He),Ae=z.getClearColor(),Ge=z.getClearAlpha(),et=Ae.r,pt=Ae.g,Tt=Ae.b;Ke?(w[0]=et,w[1]=pt,w[2]=Tt,w[3]=Ge,X.clearBufferuiv(X.COLOR,0,w)):(L[0]=et,L[1]=pt,L[2]=Tt,L[3]=Ge,X.clearBufferiv(X.COLOR,0,L))}else K|=X.COLOR_BUFFER_BIT}W&&(K|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(K|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&X.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),J=R},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),z.dispose(),Oe.dispose(),le.dispose(),at.dispose(),ut.dispose(),N.dispose(),we.dispose(),j.dispose(),Ne.dispose(),lt.dispose(),_e.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",oo),Re.removeEventListener("sessionend",lo),gi.stop()};function st(R){R.preventDefault(),da("WebGLRenderer: Context Lost."),B=!0}function vt(){da("WebGLRenderer: Context Restored."),B=!1;let R=en.autoReset,W=De.enabled,re=De.autoUpdate,K=De.needsUpdate,ee=De.type;St(),en.autoReset=R,De.enabled=W,De.autoUpdate=re,De.needsUpdate=K,De.type=ee}function Ve(R){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Gt(R){let W=R.target;W.removeEventListener("dispose",Gt),hn(W)}function hn(R){mi(R),ut.remove(R)}function mi(R){let W=ut.get(R).programs;W!==void 0&&(W.forEach(function(re){_e.releaseProgram(re)}),R.isShaderMaterial&&_e.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,re,K,ee,He){W===null&&(W=Pt);let Ke=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ae=Ac(R,W,re,K,ee);ze.setMaterial(K,Ke);let Ge=re.index,et=1;if(K.wireframe===!0){if(Ge=j.getWireframeAttribute(re),Ge===void 0)return;et=2}let pt=re.drawRange,Tt=re.attributes.position,$e=pt.start*et,Lt=(pt.start+pt.count)*et;He!==null&&($e=Math.max($e,He.start*et),Lt=Math.min(Lt,(He.start+He.count)*et)),Ge!==null?($e=Math.max($e,0),Lt=Math.min(Lt,Ge.count)):Tt!=null&&($e=Math.max($e,0),Lt=Math.min(Lt,Tt.count));let ln=Lt-$e;if(ln<0||ln===1/0)return;Ne.setup(ee,K,Ae,re,Ge);let Wt,Xt=ce;if(Ge!==null&&(Wt=T.get(Ge),Xt=Fe,Xt.setIndex(Wt)),ee.isMesh)K.wireframe===!0?(ze.setLineWidth(K.wireframeLinewidth*Bt()),Xt.setMode(X.LINES)):Xt.setMode(X.TRIANGLES);else if(ee.isLine){let un=K.linewidth;un===void 0&&(un=1),ze.setLineWidth(un*Bt()),ee.isLineSegments?Xt.setMode(X.LINES):ee.isLineLoop?Xt.setMode(X.LINE_LOOP):Xt.setMode(X.LINE_STRIP)}else ee.isPoints?Xt.setMode(X.POINTS):ee.isSprite&&Xt.setMode(X.TRIANGLES);if(ee.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Xt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let un=ee._multiDrawStarts,Je=ee._multiDrawCounts,bn=ee._multiDrawCount,zt=Ge?T.get(Ge).bytesPerElement:1,ii=ut.get(K).currentProgram.getUniforms();for(let En=0;En<bn;En++)ii.setValue(X,"_gl_DrawID",En),Xt.render(un[En]/zt,Je[En])}else if(ee.isInstancedMesh)Xt.renderInstances($e,ln,ee.count);else if(re.isInstancedBufferGeometry){let un=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Je=Math.min(re.instanceCount,un);Xt.renderInstances($e,ln,Je)}else Xt.render($e,ln)};function ao(R,W,re,K){J!==null&&R.isNodeMaterial&&J.setObject(K,R),Te===!0&&me.setState(R,re,!1),R.transparent===!0&&R.side===yn&&R.forceSinglePass===!1?(R.side=mn,R.needsUpdate=!0,ps(R,W,K),R.side=cs,R.needsUpdate=!0,ps(R,W,K),R.side=yn):ps(R,W,K)}this.compile=function(R,W,re=null){re===null&&(re=R),J!==null&&J.renderStart(R,W,re),D=le.get(re),D.init(W),C.push(D),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(D.pushLight(ee),ee.castShadow&&D.pushShadow(ee))}),R!==re&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(D.pushLight(ee),ee.castShadow&&D.pushShadow(ee))}),D.setupLights(),J!==null&&J.updateLights(D.state.lightsArray),Ye=this.localClippingEnabled,Te=me.init(this.clippingPlanes,Ye),Te===!0&&me.setGlobalState(this.clippingPlanes,W),J!==null&&De.render(D.state.shadowsArray,re,W);let K=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let He=ee.material;if(He)if(Array.isArray(He))for(let Ke=0;Ke<He.length;Ke++){let Ae=He[Ke];ao(Ae,re,W,ee),K.add(Ae)}else ao(He,re,W,ee),K.add(He)}),D=C.pop(),J!==null&&J.renderEnd(),K},this.compileAsync=function(R,W,re=null){let K=this.compile(R,W,re);return new Promise(ee=>{function He(){if(K.forEach(function(Ke){let Ge=ut.get(Ke).currentProgram;(Ge===void 0||Ge.isReady())&&K.delete(Ke)}),K.size===0){ee(R);return}setTimeout(He,10)}Mt.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let fs=null;function Hs(R){fs&&fs(R)}function oo(){gi.stop()}function lo(){gi.start()}let gi=new vf;gi.setAnimationLoop(Hs),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(R){fs=R,Re.setAnimationLoop(R),R===null?gi.stop():gi.start()},Re.addEventListener("sessionstart",oo),Re.addEventListener("sessionend",lo),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;J!==null&&J.renderStart(R,W);let re=Re.enabled===!0&&Re.isPresenting===!0,K=V!==null&&(be===null||re)&&V.begin(O,be);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(W),W=Re.getCamera()),R.isScene===!0&&R.onBeforeRender(O,R,W,be),D=le.get(R,C.length),D.init(W),D.state.textureUnits=at.getTextureUnits(),C.push(D),Ue.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ee.setFromArrayCamera(W):pe.setFromProjectionMatrix(Ue,jn,W.reversedDepth),Ye=this.localClippingEnabled,Te=me.init(this.clippingPlanes,Ye),U=Oe.get(R,b.length),U.init(),b.push(U),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let Ke=O.xr.getDepthSensingMesh();Ke!==null&&zr(Ke,W,-1/0,O.sortObjects)}zr(R,W,0,O.sortObjects),U.finish(),J!==null&&J.updateLights(D.state.lightsArray),O.sortObjects===!0&&U.sort(ht,Et),It=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,It&&z.addToRenderList(U,R),this.info.autoReset===!0&&this.info.reset(),Te===!0&&me.beginShadows();let ee=D.state.shadowsArray;if(De.render(ee,R,W),Te===!0&&me.endShadows(),(K&&V.hasRenderPass())===!1){let Ke=U.opaque,Ae=U.transmissive;if(D.setupLights(),W.isArrayCamera){let Ge=W.cameras;if(Ae.length>0)for(let et=0,pt=Ge.length;et<pt;et++){let Tt=Ge[et];co(Ke,Ae,R,Tt)}It&&z.render(R);for(let et=0,pt=Ge.length;et<pt;et++){let Tt=Ge[et];Hr(U,R,Tt,Tt.viewport)}}else Ae.length>0&&co(Ke,Ae,R,W),It&&z.render(R),Hr(U,R,W)}be!==null&&Q===0&&(at.updateMultisampleRenderTarget(be),at.updateRenderTargetMipmap(be)),K&&V.end(O),R.isScene===!0&&R.onAfterRender(O,R,W),Ne.resetDefaultState(),$=-1,Y=null,C.pop(),C.length>0?(D=C[C.length-1],at.setTextureUnits(D.state.textureUnits),Te===!0&&me.setGlobalState(O.clippingPlanes,D.state.camera)):D=null,b.pop(),b.length>0?U=b[b.length-1]:U=null,J!==null&&J.renderEnd()};function zr(R,W,re,K){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)D.pushLight(R),R.castShadow&&D.pushShadow(R);else if(R.isSprite){let Ke=W.isArrayCamera?Ee:pe;if(!R.frustumCulled||R.intersectsFrustum(Ke)){K&&rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ue);let Ae=we.update(R),Ge=R.material;Ge.visible&&U.push(R,Ae,Ge,re,rt.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Ke=W.isArrayCamera?Ee:pe;if(!R.frustumCulled||R.intersectsFrustum(Ke)){let Ae=we.update(R),Ge=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),rt.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),rt.copy(Ae.boundingSphere.center)),rt.applyMatrix4(R.matrixWorld).applyMatrix4(Ue)),Array.isArray(Ge)){let et=Ae.groups;for(let pt=0,Tt=et.length;pt<Tt;pt++){let $e=et[pt],Lt=Ge[$e.materialIndex];Lt&&Lt.visible&&U.push(R,Ae,Lt,re,rt.z,$e,W)}}else Ge.visible&&U.push(R,Ae,Ge,re,rt.z,null,W)}}}let He=R.children;for(let Ke=0,Ae=He.length;Ke<Ae;Ke++)zr(He[Ke],W,re,K)}function Hr(R,W,re,K){let{opaque:ee,transmissive:He,transparent:Ke}=R;D.setupLightsView(re),Te===!0&&me.setGlobalState(O.clippingPlanes,re),K&&ze.viewport(Me.copy(K)),ee.length>0&&xi(ee,W,re),He.length>0&&xi(He,W,re),Ke.length>0&&xi(Ke,W,re),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function co(R,W,re,K){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[K.id]===void 0){let $e=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[K.id]=new _n(1,1,{generateMipmaps:!0,type:$e?Cn:Vn,minFilter:Wi,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let He=D.state.transmissionRenderTarget[K.id],Ke=K.viewport||Me;He.setSize(Ke.z*O.transmissionResolutionScale,Ke.w*O.transmissionResolutionScale);let Ae=O.getRenderTarget(),Ge=O.getActiveCubeFace(),et=O.getActiveMipmapLevel();O.setRenderTarget(He),O.getClearColor(oe),Be=O.getClearAlpha(),Be<1&&O.setClearColor(16777215,.5),O.clear(),It&&z.render(re);let pt=O.toneMapping;O.toneMapping=Ai;let Tt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),D.setupLightsView(K),Te===!0&&me.setGlobalState(O.clippingPlanes,K),xi(R,re,K),at.updateMultisampleRenderTarget(He),at.updateRenderTargetMipmap(He),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Lt=0,ln=W.length;Lt<ln;Lt++){let Wt=W[Lt],{object:Xt,geometry:un,material:Je,group:bn}=Wt;if(Je.side===yn&&Xt.layers.test(K.layers)){let zt=Je.side;Je.side=mn,Je.needsUpdate=!0,ho(Xt,re,K,un,Je,bn),Je.side=zt,Je.needsUpdate=!0,$e=!0}}$e===!0&&(at.updateMultisampleRenderTarget(He),at.updateRenderTargetMipmap(He))}O.setRenderTarget(Ae,Ge,et),O.setClearColor(oe,Be),Tt!==void 0&&(K.viewport=Tt),O.toneMapping=pt}function xi(R,W,re){let K=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,He=R.length;ee<He;ee++){let Ke=R[ee],{object:Ae,geometry:Ge,group:et}=Ke,pt=Ke.material;pt.allowOverride===!0&&K!==null&&(pt=K),Ae.layers.test(re.layers)&&ho(Ae,W,re,Ge,pt,et)}}function ho(R,W,re,K,ee,He){J!==null&&ee.isNodeMaterial&&J.setObject(R,ee),R.onBeforeRender(O,W,re,K,ee,He),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(O,W,re,K,R,He),ee.transparent===!0&&ee.side===yn&&ee.forceSinglePass===!1?(ee.side=mn,ee.needsUpdate=!0,O.renderBufferDirect(re,W,K,ee,R,He),ee.side=cs,ee.needsUpdate=!0,O.renderBufferDirect(re,W,K,ee,R,He),ee.side=yn):O.renderBufferDirect(re,W,K,ee,R,He),R.onAfterRender(O,W,re,K,ee,He)}function kr(R){let W=0;for(let re of R)re.texture!==null&&W++;return W}function ps(R,W,re){W.isScene!==!0&&(W=Pt);let K=ut.get(R),ee=D.state.lights,He=D.state.shadowsArray,Ke=ee.state.version,Ae=_e.getParameters(R,ee.state,He,W,re,D.state.lightProbeGridArray),Ge=_e.getProgramCacheKey(Ae),et=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;let pt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=N.get(R.envMap||K.environment,pt),K.envMapRotation=K.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,et===void 0&&(R.addEventListener("dispose",Gt),et=new Map,K.programs=et,K.programVariants=new Map);let Tt=et.get(Ge);if(Tt!==void 0){if(K.currentProgram===Tt&&K.lightsStateVersion===Ke)return fo(R,Ae),Tt}else Ae.uniforms=_e.getUniforms(R),J!==null&&R.isNodeMaterial&&J.build(R,re,Ae),R.onBeforeCompile(Ae,O),Tt=_e.acquireProgram(Ae,Ge),et.set(Ge,Tt),K.uniforms=Ae.uniforms;let $e=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($e.clippingPlanes=me.uniform),fo(R,Ae),K.needsLights=Cc(R),K.lightsStateVersion=Ke,K.needsLights&&($e.ambientLightColor.value=ee.state.ambient,$e.lightProbe.value=ee.state.probe,$e.sunLights.value=ee.state.sun,$e.sunLightShadows.value=ee.state.sunShadow,$e.directionalLights.value=ee.state.directional,$e.directionalLightShadows.value=ee.state.directionalShadow,$e.spotLights.value=ee.state.spot,$e.spotLightShadows.value=ee.state.spotShadow,$e.rectAreaLights.value=ee.state.rectArea,$e.ltc_1.value=ee.state.rectAreaLTC1,$e.ltc_2.value=ee.state.rectAreaLTC2,$e.pointLights.value=ee.state.point,$e.pointLightShadows.value=ee.state.pointShadow,$e.hemisphereLights.value=ee.state.hemi,$e.sunShadowMatrix.value=ee.state.sunShadowMatrix,$e.sunShadowCascade.value=ee.state.sunShadowCascade,$e.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,$e.spotLightMatrix.value=ee.state.spotLightMatrix,$e.spotLightMap.value=ee.state.spotLightMap,$e.pointShadowMatrix.value=ee.state.pointShadowMatrix),K.numLightProbeGrids=kr(D.state.lightProbeGridArray),K.currentProgram=Tt,K.uniformsList=null,Tt}function uo(R,W,re,K,ee){let He=ut.get(R),Ke=He.currentProgram.id+","+K+","+ee,Ae=He.programVariants.get(Ke);return Ae===void 0?(Ae=ps(R,W,re),He.programVariants.set(Ke,Ae)):(He.currentProgram=Ae,He.uniformsList=null,He.outputColorSpace=K,He.toneMapping=ee),Ae}function ks(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Lr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function fo(R,W){let re=ut.get(R);re.outputColorSpace=W.outputColorSpace,re.batching=W.batching,re.batchingColor=W.batchingColor,re.instancing=W.instancing,re.instancingColor=W.instancingColor,re.instancingMorph=W.instancingMorph,re.skinning=W.skinning,re.morphTargets=W.morphTargets,re.morphNormals=W.morphNormals,re.morphColors=W.morphColors,re.morphTargetsCount=W.morphTargetsCount,re.numClippingPlanes=W.numClippingPlanes,re.numIntersection=W.numClipIntersection,re.vertexAlphas=W.vertexAlphas,re.vertexTangents=W.vertexTangents,re.toneMapping=W.toneMapping}function Ac(R,W,re,K,ee){W.isScene!==!0&&(W=Pt),at.resetTextureUnits();let He=W.fog,Ke=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,Ae=be===null?O.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Nt.workingColorSpace,Ge=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,et=N.get(K.envMap||Ke,Ge),pt=K.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Tt=!!re.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),$e=!!re.morphAttributes.position,Lt=!!re.morphAttributes.normal,ln=!!re.morphAttributes.color,Wt=Ai;K.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Wt=O.toneMapping);let Xt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,un=Xt!==void 0?Xt.length:0,Je=ut.get(K),bn=D.state.lights;if(Te===!0&&(Ye===!0||R!==Y)){let Kt=R===Y&&K.id===$;me.setState(K,R,Kt)}let zt=!1,ii=!1;K.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==bn.state.version||ee.isBatchedMesh&&Je.batching===!1||!ee.isBatchedMesh&&Je.batching===!0||ee.isBatchedMesh&&Je.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Je.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Je.instancing===!1||!ee.isInstancedMesh&&Je.instancing===!0||ee.isSkinnedMesh&&Je.skinning===!1||!ee.isSkinnedMesh&&Je.skinning===!0||ee.isInstancedMesh&&Je.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Je.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Je.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Je.instancingMorph===!1&&ee.morphTexture!==null||Je.envMap!==et||K.fog===!0&&Je.fog!==He||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==me.numPlanes||Je.numIntersection!==me.numIntersection)||Je.vertexAlphas!==pt||Je.vertexTangents!==Tt||Je.morphTargets!==$e||Je.morphNormals!==Lt||Je.morphColors!==ln||Je.morphTargetsCount!==un||Je.numLightProbeGrids!==kr(D.state.lightProbeGridArray)?zt=!0:(Je.outputColorSpace!==Ae||Je.toneMapping!==Wt)&&(ii=!0):(zt=!0,Je.__version=K.version);let En=Je.currentProgram;(zt===!0||ii===!0)&&(En=ii===!0?uo(K,W,ee,Ae,Wt):ps(K,W,ee),J&&K.isNodeMaterial&&J.onUpdateProgram(K,En,Je));let ms=!1,_i=!1,Pi=!1,Ot=En.getUniforms(),gn=Je.uniforms;if(ze.useProgram(En.program)&&(ms=!0,_i=!0,Pi=!0),K.id!==$&&($=K.id,_i=!0),ms||Y!==R){ze.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ot.setValue(X,"projectionMatrix",R.projectionMatrix),Ot.setValue(X,"viewMatrix",R.matrixWorldInverse);let dn=Ot.map.cameraPosition;dn!==void 0&&dn.setValue(X,gt.setFromMatrixPosition(R.matrixWorld)),Vt.logarithmicDepthBuffer&&Ot.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ot.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,_i=!0,Pi=!0)}if(Je.needsLights&&(bn.state.sunShadowMap.length>0&&Ot.setValue(X,"sunShadowMap",bn.state.sunShadowMap,at),bn.state.directionalShadowMap.length>0&&Ot.setValue(X,"directionalShadowMap",bn.state.directionalShadowMap,at),bn.state.spotShadowMap.length>0&&Ot.setValue(X,"spotShadowMap",bn.state.spotShadowMap,at),bn.state.pointShadowMap.length>0&&Ot.setValue(X,"pointShadowMap",bn.state.pointShadowMap,at)),ee.isSkinnedMesh){Ot.setOptional(X,ee,"bindMatrix"),Ot.setOptional(X,ee,"bindMatrixInverse");let Kt=ee.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Ot.setValue(X,"boneTexture",Kt.boneTexture,at))}ee.isBatchedMesh&&(Ot.setOptional(X,ee,"batchingTexture"),Ot.setValue(X,"batchingTexture",ee._matricesTexture,at),Ot.setOptional(X,ee,"batchingIdTexture"),Ot.setValue(X,"batchingIdTexture",ee._indirectTexture,at),Ot.setOptional(X,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ot.setValue(X,"batchingColorTexture",ee._colorsTexture,at));let Wn=re.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ge.update(ee,re,En),(_i||Je.receiveShadow!==ee.receiveShadow)&&(Je.receiveShadow=ee.receiveShadow,Ot.setValue(X,"receiveShadow",ee.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(gn.envMapIntensity.value=W.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=cv()),_i){if(Ot.setValue(X,"toneMappingExposure",O.toneMappingExposure),Je.needsLights&&Rc(gn,Pi),He&&K.fog===!0&&Ie.refreshFogUniforms(gn,He),Ie.refreshMaterialUniforms(gn,K,ke,ot,D.state.transmissionRenderTarget[R.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Kt=P,dn=0;for(let si of D.state.lightProbeGridArray)si.texture!==null&&(Kt.textures[dn]=si.texture,Kt.min[dn]=si.boundingBox.min,Kt.max[dn]=si.boundingBox.max,Kt.resolution[dn]=si.resolution,dn++);for(let si in Kt)Kt[si].length=dn;gn.probesSH.value=Kt.textures,gn.probesMin.value=Kt.min,gn.probesMax.value=Kt.max,gn.probesResolution.value=Kt.resolution}Lr.upload(X,ks(Je),gn,at)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Lr.upload(X,ks(Je),gn,at),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ot.setValue(X,"center",ee.center),Ot.setValue(X,"modelViewMatrix",ee.modelViewMatrix),Ot.setValue(X,"normalMatrix",ee.normalMatrix),Ot.setValue(X,"modelMatrix",ee.matrixWorld),K.uniformsGroups!==void 0){let Kt=K.uniformsGroups;for(let dn=0,si=Kt.length;dn<si;dn++){let po=Kt[dn];lt.update(po,En),lt.bind(po,En)}}return En}function Rc(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Cc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return be},this.setRenderTargetTextures=function(R,W,re){let K=ut.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ut.get(R.texture).__webglTexture=W,ut.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:re,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let re=ut.get(R);re.__webglFramebuffer=W,re.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,re=0){be=R,ae=W,Q=re;let K=null,ee=!1,He=!1;if(R){let Ae=ut.get(R);if(Ae.__useDefaultFramebuffer!==void 0){ze.bindFramebuffer(X.FRAMEBUFFER,Ae.__webglFramebuffer),Me.copy(R.viewport),qe.copy(R.scissor),tt=R.scissorTest,ze.viewport(Me),ze.scissor(qe),ze.setScissorTest(tt),$=-1;return}else if(Ae.__webglFramebuffer===void 0)at.setupRenderTarget(R);else if(Ae.__hasExternalTextures)at.rebindTextures(R,ut.get(R.texture).__webglTexture,ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let pt=R.depthTexture;if(Ae.__boundDepthTexture!==pt){if(pt!==null&&ut.has(pt)&&(R.width!==pt.image.width||R.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(R)}}let Ge=R.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(He=!0);let et=ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[W])?K=et[W][re]:K=et[W],ee=!0):R.samples>0&&at.useMultisampledRTT(R)===!1?K=ut.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?K=et[re]:K=et,Me.copy(R.viewport),qe.copy(R.scissor),tt=R.scissorTest}else Me.copy(nt).multiplyScalar(ke).floor(),qe.copy(ct).multiplyScalar(ke).floor(),tt=_t;if(re!==0&&(K=ne),ze.bindFramebuffer(X.FRAMEBUFFER,K)&&ze.drawBuffers(R,K),ze.viewport(Me),ze.scissor(qe),ze.setScissorTest(tt),ee){let Ae=ut.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae.__webglTexture,re)}else if(He){let Ae=W;for(let Ge=0;Ge<R.textures.length;Ge++){let et=ut.get(R.textures[Ge]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ge,et.__webglTexture,re,Ae)}}else if(R!==null&&re!==0){let Ae=ut.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ae.__webglTexture,re)}$=-1};function Gs(R){let W=ut.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=Vt.textureFormatReadable(R.format),W.__typeReadable=Vt.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,re,K,ee,He,Ke,Ae=0){if(!(R&&R.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ge=Ge[Ke],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){ze.bindFramebuffer(X.FRAMEBUFFER,Ge);try{let et=R.textures[Ae],pt=et.format,Tt=et.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ae);let $e=Gs(et);if($e.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-K&&re>=0&&re<=R.height-ee&&X.readPixels(W,re,K,ee,Pe.convert(pt),Pe.convert(Tt),He)}finally{let et=be!==null?ut.get(be).__webglFramebuffer:null;ze.bindFramebuffer(X.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(R,W,re,K,ee,He,Ke,Ae=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ge=Ge[Ke],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(W>=0&&W<=R.width-K&&re>=0&&re<=R.height-ee){ze.bindFramebuffer(X.FRAMEBUFFER,Ge);let et=R.textures[Ae],pt=et.format,Tt=et.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ae);let $e=Gs(et);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Lt),X.bufferData(X.PIXEL_PACK_BUFFER,He.byteLength,X.STREAM_READ),X.readPixels(W,re,K,ee,Pe.convert(pt),Pe.convert(Tt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let ln=be!==null?ut.get(be).__webglFramebuffer:null;ze.bindFramebuffer(X.FRAMEBUFFER,ln);let Wt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await kd(X,Wt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Lt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,He),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Lt),X.deleteSync(Wt),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,re=0){let K=Math.pow(2,-re),ee=Math.floor(R.image.width*K),He=Math.floor(R.image.height*K),Ke=W!==null?W.x:0,Ae=W!==null?W.y:0;at.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,re,0,0,Ke,Ae,ee,He),ze.unbindTexture()},this.copyTextureToTexture=function(R,W,re=null,K=null,ee=0,He=0){let Ke,Ae,Ge,et,pt,Tt,$e,Lt,ln,Wt=R.isCompressedTexture?R.mipmaps[He]:R.image;if(re!==null)Ke=re.max.x-re.min.x,Ae=re.max.y-re.min.y,Ge=re.isBox3?re.max.z-re.min.z:1,et=re.min.x,pt=re.min.y,Tt=re.isBox3?re.min.z:0;else{let Ot=Math.pow(2,-ee);Ke=Math.floor(Wt.width*Ot),Ae=Math.floor(Wt.height*Ot),R.isDataArrayTexture?Ge=Wt.depth:R.isData3DTexture?Ge=Math.floor(Wt.depth*Ot):Ge=1,et=0,pt=0,Tt=0}K!==null?($e=K.x,Lt=K.y,ln=K.z):($e=0,Lt=0,ln=0);let Xt=Pe.convert(W.format),un=Pe.convert(W.type),Je;W.isData3DTexture?(at.setTexture3D(W,0),Je=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(at.setTexture2DArray(W,0),Je=X.TEXTURE_2D_ARRAY):(at.setTexture2D(W,0),Je=X.TEXTURE_2D),ze.activeTexture(X.TEXTURE0),ze.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),ze.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),ze.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let bn=ze.getParameter(X.UNPACK_ROW_LENGTH),zt=ze.getParameter(X.UNPACK_IMAGE_HEIGHT),ii=ze.getParameter(X.UNPACK_SKIP_PIXELS),En=ze.getParameter(X.UNPACK_SKIP_ROWS),ms=ze.getParameter(X.UNPACK_SKIP_IMAGES);ze.pixelStorei(X.UNPACK_ROW_LENGTH,Wt.width),ze.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Wt.height),ze.pixelStorei(X.UNPACK_SKIP_PIXELS,et),ze.pixelStorei(X.UNPACK_SKIP_ROWS,pt),ze.pixelStorei(X.UNPACK_SKIP_IMAGES,Tt);let _i=R.isDataArrayTexture||R.isData3DTexture,Pi=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Ot=ut.get(R),gn=ut.get(W),Wn=ut.get(Ot.__renderTarget),Kt=ut.get(gn.__renderTarget);ze.bindFramebuffer(X.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let dn=0;dn<Ge;dn++)_i&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ut.get(R).__webglTexture,ee,Tt+dn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ut.get(W).__webglTexture,He,ln+dn)),X.blitFramebuffer(et,pt,et+Ke,pt+Ae,$e,Lt,$e+Ke,Lt+Ae,X.DEPTH_BUFFER_BIT,X.NEAREST);ze.bindFramebuffer(X.READ_FRAMEBUFFER,null),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||ut.has(R)){let Ot=ut.get(R),gn=ut.get(W);ze.bindFramebuffer(X.READ_FRAMEBUFFER,H),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,te);for(let Wn=0;Wn<Ge;Wn++)_i?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ot.__webglTexture,ee,Tt+Wn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ot.__webglTexture,ee),Pi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,gn.__webglTexture,He,ln+Wn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,gn.__webglTexture,He),ee!==0?X.blitFramebuffer(et,pt,et+Ke,pt+Ae,$e,Lt,$e+Ke,Lt+Ae,X.COLOR_BUFFER_BIT,X.NEAREST):Pi?X.copyTexSubImage3D(Je,He,$e,Lt,ln+Wn,et,pt,Ke,Ae):X.copyTexSubImage2D(Je,He,$e,Lt,et,pt,Ke,Ae);ze.bindFramebuffer(X.READ_FRAMEBUFFER,null),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Pi?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Je,He,$e,Lt,ln,Ke,Ae,Ge,Xt,un,Wt.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Je,He,$e,Lt,ln,Ke,Ae,Ge,Xt,Wt.data):X.texSubImage3D(Je,He,$e,Lt,ln,Ke,Ae,Ge,Xt,un,Wt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,He,$e,Lt,Ke,Ae,Xt,un,Wt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,He,$e,Lt,Wt.width,Wt.height,Xt,Wt.data):X.texSubImage2D(X.TEXTURE_2D,He,$e,Lt,Ke,Ae,Xt,un,Wt);ze.pixelStorei(X.UNPACK_ROW_LENGTH,bn),ze.pixelStorei(X.UNPACK_IMAGE_HEIGHT,zt),ze.pixelStorei(X.UNPACK_SKIP_PIXELS,ii),ze.pixelStorei(X.UNPACK_SKIP_ROWS,En),ze.pixelStorei(X.UNPACK_SKIP_IMAGES,ms),He===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Je),ze.unbindTexture()},this.initRenderTarget=function(R){ut.get(R).__webglFramebuffer===void 0&&at.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?at.setTextureCube(R,0):R.isData3DTexture?at.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?at.setTexture2DArray(R,0):at.setTexture2D(R,0),ze.unbindTexture()},this.resetState=function(){ae=0,Q=0,be=null,ze.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var Ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},uv=new Ar(-1,1,1,-1,0,1),ou=class extends jt{constructor(){super(),this.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wt([0,2,0,0,2,0],2))}},dv=new ou,ds=class{constructor(e){this._mesh=new fe(dv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Fr=class extends Kn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zi.clone(e.uniforms),this.material=new cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ds(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var io=class extends Kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Sc=class extends Kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var bc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new xe);this._width=n.width,this._height=n.height,t=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fr(Ur),this.copyPass.material.blending=Vi,this.timer=new Oa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}io!==void 0&&(a instanceof io?n=!0:a instanceof Sc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ec=class extends Kn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new je}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Pf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Or=class i extends Kn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,a,{type:Cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let g=new _n(r,a,{type:Cn,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+h,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);let m=new _n(r,a,{type:Cn,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+h,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let l=Pf;this.highPassUniforms=Zi.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new xe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let o=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=o,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zi.clone(Ur.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:Ur.vertexShader,fragmentShader:Ur.fragmentShader,premultipliedAlpha:!0,blending:ei,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new je,this._oldClearAlpha=1,this._basic=new vn,this._fsQuad=new ds(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let l=t[a],c=a+1<e?t[a+1]:0,o=l+c;s.push((a*l+(a+1)*c)/o),r.push(o)}return new cn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Or.BlurDirectionX=new xe(1,0);Or.BlurDirectionY=new xe(0,1);var so={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Tc=class extends Kn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Zi.clone(so.uniforms),this.material=new Er({name:so.name,uniforms:this.uniforms,vertexShader:so.vertexShader,fragmentShader:so.fragmentShader}),this._fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Nt.getTransfer(this._outputColorSpace)===kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===za?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Va?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ga&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wc=class extends ws{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new An;e.deleteAttribute("uv");let t=new We({side:mn}),n=new We,s=new Gi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new fe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Hi(e,n,6),l=new nn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);let c=new fe(e,Br(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let o=new fe(e,Br(50));o.position.set(-16.109,18.021,-8.207),o.scale.set(.1,2.425,2.751),this.add(o);let h=new fe(e,Br(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let g=new fe(e,Br(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new fe(e,Br(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new fe(e,Br(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Br(i){return new La({color:0,emissive:16777215,emissiveIntensity:i})}var ro=new G;function ni(i,e,t,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;ro.copy(e),ro[n]=0,ro.normalize();let o=.5*a/(a+l),h=1-ro.angleTo(i)/c;return Math.sign(ro[t])===1?h*o:l/(a+l)+o+o*(1-h)}var $i=class i extends An{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new G,o=new G,h=new G(e,t,n).divideScalar(2).subScalar(r),g=this.attributes.position.array,m=this.attributes.normal.array,p=this.attributes.uv.array,_=g.length/6,A=new G,M=.5/a;for(let y=0,w=0;y<g.length;y+=3,w+=2)switch(c.fromArray(g,y),o.copy(c),o.x-=Math.sign(o.x)*M,o.y-=Math.sign(o.y)*M,o.z-=Math.sign(o.z)*M,o.normalize(),g[y+0]=h.x*Math.sign(c.x)+o.x*r,g[y+1]=h.y*Math.sign(c.y)+o.y*r,g[y+2]=h.z*Math.sign(c.z)+o.z*r,m[y+0]=o.x,m[y+1]=o.y,m[y+2]=o.z,Math.floor(y/_)){case 0:A.set(1,0,0),p[w+0]=ni(A,o,"z","y",r,n),p[w+1]=1-ni(A,o,"y","z",r,t);break;case 1:A.set(-1,0,0),p[w+0]=1-ni(A,o,"z","y",r,n),p[w+1]=1-ni(A,o,"y","z",r,t);break;case 2:A.set(0,1,0),p[w+0]=1-ni(A,o,"x","z",r,e),p[w+1]=ni(A,o,"z","x",r,n);break;case 3:A.set(0,-1,0),p[w+0]=1-ni(A,o,"x","z",r,e),p[w+1]=1-ni(A,o,"z","x",r,n);break;case 4:A.set(0,0,1),p[w+0]=1-ni(A,o,"x","y",r,e),p[w+1]=1-ni(A,o,"y","x",r,t);break;case 5:A.set(0,0,-1),p[w+0]=ni(A,o,"x","y",r,e),p[w+1]=1-ni(A,o,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Lf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,c=new jt;c.morphTargetsRelative=l;let o=0;for(let h=0;h<i.length;++h){let g=i[h],m=0,p=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in g.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(g.attributes[_]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in g.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(g.morphAttributes[_]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=g.index.count;else if(g.attributes.position!==void 0)_=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,_,h),o+=_}}if(t){let h=0,g=[];for(let m=0;m<i.length;++m){let p=i[m].index;for(let _=0;_<p.count;++_)g.push(p.getX(_)+h);h+=i[m].attributes.position.count}c.setIndex(g)}for(let h in r){let g=If(r[h]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,g)}for(let h in a){let g=a[h][0].length;if(g!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let m=0;m<g;++m){let p=[];for(let A=0;A<a[h].length;++A)p.push(a[h][A][m]);let _=If(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}}return c}function If(i){let e,t,n,s=-1,r=0;for(let o=0;o<i.length;++o){let h=i[o];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new xn(a,t,n),c=0;for(let o=0;o<i.length;++o){let h=i[o];if(h.isInterleavedBufferAttribute){let g=c/t;for(let m=0,p=h.count;m<p;m++)for(let _=0;_<t;_++){let A=h.getComponent(m,_);l.setComponent(m+g,_,A)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var Df=window.Scene;function fv(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}Df&&fv()&&!new URLSearchParams(location.search).has("flat")&&(window.Scene=pv());function pv(){let a=matchMedia("(prefers-reduced-motion: reduce)").matches,l=new G(0,1,0),c=(u,f,v,x)=>u+(f-u)*(1-Math.exp(-v*x)),o=(u,f)=>u+Math.random()*(f-u),h=(u=0,f=0,v=0)=>new G(u,f,v),g=(u,f,v,x)=>u.lerp(f,1-Math.exp(-v*x)),m,p,_,A,M,y,w,L,P,U,D,b,C=null,V=null,O={},B=new Map,J=[],ne=0,H=null,te=0,ae=0,Q={x:0,z:0,vx:0,vz:0},be=0,$={yaw:0,pitch:0,mx:0,my:0,deadT:-1},Y,Me,qe,tt,oe,Be=0,Ze,ot,ke=[],ht=[],Et=(u,f)=>{let v=document.createElement("canvas");return v.width=u,v.height=f,[v,v.getContext("2d")]};function nt(u,{color:f=!0,repeat:v=0}={}){let x=new Ei(u);return f&&(x.colorSpace=On),x.anisotropy=8,v&&(x.wrapS=x.wrapT=Es,x.repeat.set(v,v)),x}function ct(u,f,v,x,d){let E=u.createRadialGradient(f,v,0,f,v,x);E.addColorStop(0,d),E.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=E,u.beginPath(),u.arc(f,v,x,0,Math.PI*2),u.fill()}function _t(u,f,v,x,d){u.fillStyle=d,u.beginPath(),u.arc(f,v,x,0,Math.PI*2),u.fill();for(let E=0;E<14;E++){let I=o(0,Math.PI*2),k=o(x*.8,x*2.6);u.beginPath(),u.arc(f+Math.cos(I)*k,v+Math.sin(I)*k,o(x*.08,x*.3),0,Math.PI*2),u.fill()}}function pe(u,f,v,x,d=3,E="rgba(90,6,10,.92)"){u.strokeStyle=E,u.lineCap="round";let I=f,k=v;for(let F=0;F<6;F++){u.lineWidth=d*(1-F/8);let S=I+o(-1.5,1.5),q=k+x/6;u.beginPath(),u.moveTo(I,k),u.lineTo(S,q),u.stroke(),I=S,k=q}u.fillStyle=E,u.beginPath(),u.arc(I,k,d*.9,0,Math.PI*2),u.fill()}let Ee=(u,f,v,x,d)=>{u.beginPath(),u.moveTo(f,v),u.lineTo(x,d),u.stroke()};function Te(u,f,v,x,d){for(let k=0;k<x;k++)ct(u,o(0,f),o(0,v),o(f*.02,f*.12),`rgba(0,0,0,${o(d*.4,d)})`);let E=u.getImageData(0,0,f,v),I=E.data;for(let k=0;k<I.length;k+=4){let F=o(-14,14);I[k]+=F,I[k+1]+=F,I[k+2]+=F}u.putImageData(E,0,0)}function Ye(u){let[f,v]=Et(128,128),x=v.createRadialGradient(64,64,0,64,64,64);return u.forEach(([d,E])=>x.addColorStop(d,E)),v.fillStyle=x,v.fillRect(0,0,128,128),nt(f)}function Ue(){let[u,f]=Et(256,256);f.fillStyle="#fff",f.beginPath();for(let x=0;x<=40;x++){let d=x/40*Math.PI*2,E=92+Math.sin(d*3)*10+Math.sin(d*7+1)*6+o(-6,6),I=128+Math.cos(d)*E,k=128+Math.sin(d)*E;x?f.lineTo(I,k):f.moveTo(I,k)}f.fill();for(let x=0;x<18;x++){let d=o(0,6.3),E=o(100,122);f.beginPath(),f.arc(128+Math.cos(d)*E,128+Math.sin(d)*E,o(3,9),0,7),f.fill()}return new Ei(u)}function gt(u){let[x,d]=Et(1024,512),E=1024*.25,I=512*.47,k=Z=>{d.fillStyle=Z,d.fillRect(0,0,1024,512)},F=(Z,se,he,Se,Ce,Qe=0)=>{d.save(),d.translate(Z,se),d.rotate(Qe),d.fillStyle=Ce,d.beginPath(),d.ellipse(0,0,he,Se,0,0,Math.PI*2),d.fill(),d.restore()},S=(Z,se,he,Se,Ce,Qe)=>{d.strokeStyle=se,d.lineWidth=1.4;for(let ue=0;ue<Z;ue++){let de=o(he,Se),ve=o(Ce,Qe);d.beginPath(),d.moveTo(de,ve);for(let ye=0;ye<12;ye++)de+=o(-14,14),ve+=o(-12,12),d.lineTo(de,ve);d.stroke()}},q=(Z,se,he,Se,Ce,Qe)=>{d.strokeStyle=Qe,d.lineWidth=2;let ue=-(Se-se),de=he-Z,ve=Math.hypot(ue,de)||1;for(let ye=0;ye<=Ce;ye++){let Le=ye/Ce,it=Z+(he-Z)*Le,dt=se+(Se-se)*Le;Ee(d,it-ue/ve*6,dt-de/ve*6,it+ue/ve*6,dt+de/ve*6)}Ee(d,Z,se,he,Se)},ie=(Z,se,he,Se,Ce,Qe)=>{d.beginPath(),d.moveTo(Z,se),d.quadraticCurveTo(he,Se,Ce,Qe),d.stroke()};if(u==="grin"){k("#cfc6b4");let Z=d.createLinearGradient(0,512*.3,0,512);Z.addColorStop(0,"rgba(255,250,240,.1)"),Z.addColorStop(1,"rgba(70,55,40,.35)"),d.fillStyle=Z,d.fillRect(0,0,1024,512),Te(d,1024,512,22,.22),S(9,"rgba(40,30,24,.8)",E-110,E+110,512*.2,512*.85);for(let ve of[-1,1]){let ye=E+ve*1024*.046,Le=I+4;ct(d,ye,Le+6,1024*.06,"rgba(40,22,16,.55)");let it=d.createRadialGradient(0,0,2,0,0,1024*.034);it.addColorStop(0,"#000"),it.addColorStop(.72,"#050202"),it.addColorStop(1,"rgba(30,14,10,0)"),d.save(),d.translate(ye,Le),d.rotate(ve*.28),d.scale(1,1.55),d.fillStyle=it,d.beginPath(),d.arc(0,0,1024*.034,0,Math.PI*2),d.fill(),d.restore(),pe(d,ye+o(-4,4),Le+512*.075,o(40,90),3,"rgba(30,18,14,.6)")}for(let ve of[-1,1])F(E+ve*9,512*.6,3,9,"#120806",ve*.3);let se=E-1024*.082,he=E+1024*.082,Se=512*.625,Ce=512*.715,Qe=512*.83;d.fillStyle="#140705",d.beginPath(),d.moveTo(se,Se),d.quadraticCurveTo(E,Ce,he,Se),d.quadraticCurveTo(E,Qe,se,Se),d.fill();let ue=(ve,ye)=>(1-ve)*(1-ve)*Se+2*(1-ve)*ve*ye+ve*ve*Se,de=(ve,ye,Le,it,dt)=>{d.fillStyle=`rgb(${o(185,215)|0},${o(170,196)|0},${o(120,150)|0})`,d.beginPath(),d.moveTo(ve-Le/2,ye),d.lineTo(ve+Le/2,ye),d.lineTo(ve+o(-1,1),ye+(dt?-it:it)),d.closePath(),d.fill(),d.strokeStyle="rgba(40,20,10,.7)",d.lineWidth=1,d.stroke()};for(let ve=1;ve<24;ve++){let ye=ve/24;de(se+(he-se)*ye,ue(ye,Ce)-1,(he-se)/24*.95,o(9,15)*Math.sin(ye*Math.PI)+3,!1)}for(let ve=1;ve<22;ve++){let ye=ve/22;de(se+(he-se)*ye,ue(ye,Qe)+1,(he-se)/22*.95,o(8,13)*Math.sin(ye*Math.PI)+3,!0)}d.strokeStyle="rgba(90,20,18,.85)",d.lineWidth=3,ie(se,Se,E,Ce,he,Se),ie(se,Se,E,Qe,he,Se),q(se-28,Se-16,se+2,Se,4,"rgba(30,14,10,.9)"),q(he-2,Se,he+28,Se-16,4,"rgba(30,14,10,.9)"),d.fillStyle="#1a1614",d.fillRect(1024*.47,0,1024*.53,512),d.fillRect(0,0,1024*.03,512)}else if(u==="smiler"){k("#d2b76f");for(let[ue,de,ve]of[[E-75,512*.5,64],[E+75,512*.5,64],[E,512*.88,100],[E-120,512*.64,58],[E+120,512*.64,58],[E,512*.3,44]])ct(d,ue,de,ve,"rgba(120,40,130,.55)");ct(d,E-30,512*.37,60,"rgba(255,245,170,.35)"),ct(d,E+44,512*.57,40,"rgba(255,245,170,.3)"),Te(d,1024,512,14,.2);for(let ue of[-1,1]){let de=E+ue*1024*.04,ve=I+6;ct(d,de,ve,46,"rgba(45,8,55,.8)"),F(de,ve,1024*.02,512*.012,"#e4dcc0",ue*.1),d.strokeStyle="#0c0606",d.lineWidth=5,d.beginPath(),d.ellipse(de,ve-2,1024*.022,512*.016,ue*.1,Math.PI*1.05,Math.PI*1.95),d.stroke(),d.strokeStyle="rgba(50,14,50,.8)",d.lineWidth=3,ie(de-22,ve+13,de,ve+24,de+22,ve+13),d.strokeStyle="#140a08",d.lineWidth=4,ie(de-ue*26,ve-32,de,ve-52,de+ue*26,ve-26)}d.strokeStyle="rgba(60,20,50,.7)",d.lineWidth=3,Ee(d,E-4,512*.5,E-9,512*.585);for(let ue of[-1,1])F(E+ue*10,512*.6,7,4,"rgba(30,8,16,.9)");let Z=E-1024*.086,se=E+1024*.086,he=512*.62,Se=512*.69,Ce=512*.79,Qe=()=>{d.beginPath(),d.moveTo(Z,he),d.quadraticCurveTo(E,Se,se,he),d.quadraticCurveTo(E,Ce,Z,he),d.closePath()};Qe(),d.fillStyle="#240a0e",d.fill(),d.save(),Qe(),d.clip(),d.fillStyle="#ebe1c2",d.beginPath(),d.moveTo(Z,he),d.quadraticCurveTo(E,Se,se,he),d.lineTo(se,he+18),d.quadraticCurveTo(E,Se+18,Z,he+18),d.closePath(),d.fill(),d.beginPath(),d.moveTo(Z,he),d.quadraticCurveTo(E,Ce,se,he),d.lineTo(se,he-14),d.quadraticCurveTo(E,Ce-14,Z,he-14),d.closePath(),d.fill(),d.strokeStyle="rgba(60,20,20,.85)",d.lineWidth=1.8;for(let ue=Z+6;ue<se;ue+=10)Ee(d,ue,512*.55,ue+.5,512*.85);d.restore(),d.strokeStyle="#5a1830",d.lineWidth=5,ie(Z,he,E,Se,se,he),ie(Z,he,E,Ce,se,he),d.strokeStyle="rgba(60,14,60,.85)",d.lineWidth=6;for(let ue of[-1,1])ie(E+ue*20,512*.585,E+ue*70,512*.6,(ue<0?Z:se)+ue*10,he-18);ct(d,E,512*.84,26,"rgba(60,14,60,.5)"),d.fillStyle="#060505",d.beginPath(),d.moveTo(0,0),d.lineTo(1024,0),d.lineTo(1024,512*.2);for(let ue=1024;ue>=0;ue-=12)d.lineTo(ue,512*(.2+(Math.abs(ue-E)<1024*.1?.15:Math.abs(ue-E)<1024*.14?.1:.02))+o(-6,10));d.closePath(),d.fill(),d.fillRect(1024*.42,0,1024*.6,512),d.fillRect(0,0,1024*.08,512)}else if(u==="officer"){k("#1c1814"),Te(d,1024,512,40,.5);for(let Z=0;Z<12;Z++)d.strokeStyle=`rgba(255,240,220,${o(.03,.07)})`,d.lineWidth=o(1,3),Ee(d,o(0,1024),o(0,512),o(0,1024),o(0,512));for(let Z of[E-1024*.09,E+1024*.09,E])q(Z,512*.22,Z+o(-6,6),512*.9,18,"rgba(120,100,80,.5)");_t(d,E+60,512*.62,9,"rgba(70,6,8,.8)")}else if(u==="plague"){k("#221d18"),Te(d,1024,512,30,.45),F(E,512*.56,1024*.095,512*.3,"#9e8f74"),Te(d,1024,512,10,.2),d.strokeStyle="rgba(50,38,26,.9)",d.lineWidth=2,d.beginPath(),d.ellipse(E,512*.56,1024*.095,512*.3,0,0,Math.PI*2),d.stroke();for(let Z=0;Z<Math.PI*2;Z+=.2){let se=E+Math.cos(Z)*1024*.095,he=512*.56+Math.sin(Z)*512*.3;Ee(d,se-4,he-4,se+4,he+4)}}else if(u==="gp5"){k("#8b877d");for(let Z=0;Z<512;Z+=o(5,11)){d.strokeStyle=`rgba(${Math.random()<.5?"30,28,24":"200,196,186"},${o(.08,.2)})`,d.lineWidth=o(1,3),d.beginPath();for(let se=0;se<=1024;se+=32)d.lineTo(se,Z+Math.sin(se*.02+Z)*4);d.stroke()}Te(d,1024,512,34,.38),d.strokeStyle="rgba(30,28,24,.5)",d.lineWidth=4,d.beginPath(),d.ellipse(E,512*.58,1024*.105,512*.3,0,0,Math.PI*2),d.stroke(),_t(d,E-70,512*.7,8,"rgba(70,8,8,.7)")}else if(u==="sack"){k("#6f5a3e");for(let se=0;se<512;se+=3)d.fillStyle=`rgba(${Math.random()<.5?"38,26,14":"170,140,98"},${o(.05,.16)})`,d.fillRect(0,se,1024,1.5);for(let se=0;se<1024;se+=3)d.fillStyle=`rgba(${Math.random()<.5?"38,26,14":"170,140,98"},${o(.05,.14)})`,d.fillRect(se,0,1.5,512);Te(d,1024,512,44,.5),d.save(),d.globalAlpha=.32,d.fillStyle="#24160c",d.font="700 70px 'IBM Plex Mono', monospace",d.fillText("No 7",1024*.6,512*.5),d.font="700 38px 'IBM Plex Mono', monospace",d.fillText("FEED  50 KG",1024*.57,512*.62),d.restore();for(let se of[-1,1]){let he=E+se*1024*.045,Se=I+2,Ce=1024*.024;for(let Qe=0;Qe<2;Qe++)pe(d,he+o(-8,8),Se+22,o(60,130),o(3,6),"rgba(48,18,8,.55)");d.fillStyle="#040302",d.beginPath();for(let Qe=0;Qe<=22;Qe++){let ue=Qe/22*Math.PI*2,de=Ce*(1+o(-.22,.22));Qe?d.lineTo(he+Math.cos(ue)*de,Se+Math.sin(ue)*de*.82):d.moveTo(he+Math.cos(ue)*de,Se+Math.sin(ue)*de*.82)}d.fill(),d.strokeStyle="rgba(40,26,12,.85)",d.lineWidth=1.3;for(let Qe=0;Qe<30;Qe++){let ue=o(0,6.3);Ee(d,he+Math.cos(ue)*Ce,Se+Math.sin(ue)*Ce*.8,he+Math.cos(ue)*(Ce+o(4,13)),Se+Math.sin(ue)*(Ce*.8+o(3,11)))}}let Z=512*.68;d.strokeStyle="#140a04",d.lineWidth=3,Ee(d,E-1024*.052,Z,E+1024*.052,Z+2);for(let se=0;se<9;se++){let he=E-46.08+se*1024*.0112;d.lineWidth=3.4,Ee(d,he-6,Z-10,he+6,Z+10),Ee(d,he+6,Z-10,he-6,Z+10)}ct(d,E,Z+12,46,"rgba(70,10,8,.45)"),pe(d,E+10,Z+8,130,5,"rgba(70,10,8,.72)"),pe(d,E-24,Z+8,80,4,"rgba(70,10,8,.6)")}else if(u==="bandage"){k("#958a72");for(let he=0;he<46;he++){let Se=o(-20,522),Ce=o(10,46)*(Math.random()<.5?-1:1),Qe=o(0,6.3),ue=o(16,30);d.lineCap="butt",d.strokeStyle=`rgba(${o(150,200)|0},${o(140,185)|0},${o(110,150)|0},${o(.35,.7)})`,d.lineWidth=ue,d.beginPath();for(let de=-20;de<=1044;de+=16)d.lineTo(de,Se+Math.sin(de/1024*Math.PI*2+Qe)*Ce);d.stroke(),d.strokeStyle=`rgba(40,32,22,${o(.18,.35)})`,d.lineWidth=1.6,d.beginPath();for(let de=-20;de<=1044;de+=16)d.lineTo(de,Se+ue/2+Math.sin(de/1024*Math.PI*2+Qe)*Ce);d.stroke()}for(let he=0;he<6e3;he++)d.fillStyle=`rgba(70,60,40,${o(.04,.12)})`,d.fillRect(o(0,1024),o(0,512),1,1);Te(d,1024,512,30,.32),ct(d,E-120,512*.3,80,"rgba(120,80,30,.3)"),ct(d,E+160,512*.62,70,"rgba(120,80,30,.3)");let Z=E+1024*.045;ct(d,Z,I,60,"rgba(110,34,14,.5)"),ct(d,Z,I+4,30,"rgba(96,10,10,.75)"),pe(d,Z+4,I+26,120,4,"rgba(96,12,10,.7)");let se=E-1024*.045;F(se,I+2,1024*.032,512*.036,"#3a2016"),F(se,I+2,1024*.023,512*.026,"#0e0605"),F(E,512*.69,1024*.032,512*.013,"#160604"),ct(d,E,512*.71,34,"rgba(90,14,12,.5)"),pe(d,E-6,512*.7,100,4,"rgba(90,10,10,.8)")}else if(u==="porcelain"){k("#c9bfb0");let Z=d.createLinearGradient(0,512*.2,0,512);Z.addColorStop(0,"rgba(255,255,255,.06)"),Z.addColorStop(1,"rgba(70,60,50,.4)"),d.fillStyle=Z,d.fillRect(0,0,1024,512),Te(d,1024,512,10,.12);for(let de of[-1,1])ct(d,E+de*1024*.06,512*.6,44,"rgba(186,84,86,.36)");d.strokeStyle="rgba(70,40,30,.85)",d.lineWidth=2.5;for(let de of[-1,1])ie(E+de*1024*.022,I-30,E+de*1024*.048,I-46,E+de*1024*.076,I-28);for(let de of[-1,1]){let ve=E+de*1024*.046,ye=I+4;F(ve,ye,1024*.026,512*.031,"#000"),d.strokeStyle="rgba(40,20,20,.9)",d.lineWidth=2;for(let Le=0;Le<7;Le++){let it=Math.PI*(1.1+Le*.13);Ee(d,ve+Math.cos(it)*1024*.026,ye+Math.sin(it)*512*.031,ve+Math.cos(it)*(1024*.026+10),ye+Math.sin(it)*(512*.031+10))}pe(d,ve+o(-3,3),ye+512*.03,o(40,90),2.6,"rgba(22,14,14,.72)")}let se=E,he=512*.68;d.fillStyle="#962a30",d.beginPath(),d.moveTo(se-30,he),d.quadraticCurveTo(se-14,he-13,se,he-5),d.quadraticCurveTo(se+14,he-13,se+30,he),d.quadraticCurveTo(se,he+17,se-30,he),d.fill(),d.strokeStyle="#3a0a0c",d.lineWidth=2,Ee(d,se-26,he,se+26,he),d.strokeStyle="rgba(30,24,20,.9)",d.lineWidth=2.2;let Se=E+1024*.09,Ce=512*.22;d.beginPath(),d.moveTo(Se,Ce);for(let de=0;de<14;de++)Se-=o(4,16),Ce+=o(9,21),d.lineTo(Se,Ce);d.stroke();let Qe=E+1024*.072,ue=512*.38;d.fillStyle="#050403",d.beginPath(),d.moveTo(Qe,ue),d.lineTo(Qe+28,ue+9),d.lineTo(Qe+31,ue+42),d.lineTo(Qe+8,ue+60),d.lineTo(Qe-11,ue+31),d.closePath(),d.fill(),S(6,"rgba(40,30,24,.5)",E-120,E+120,512*.2,512*.85),d.fillStyle="#140e0a",d.fillRect(1024*.45,0,1024*.55,512),d.fillRect(0,0,1024*.05,512),d.beginPath(),d.moveTo(0,0),d.lineTo(1024,0),d.lineTo(1024,512*.16);for(let de=1024;de>=0;de-=16)d.lineTo(de,512*(.16+(Math.abs(de-E)<1024*.12?.02+Math.abs(de-E)/1024*.4:.07))+o(-4,6));d.closePath(),d.fill()}else k("#2a2622"),Te(d,1024,512,20,.3);return x}function rt(u,f){let[v,x]=Et(512,512);x.fillStyle=u,x.fillRect(0,0,512,512);for(let d=0;d<3e3;d++)x.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${o(.02,.06)})`,x.fillRect(o(0,512),o(0,512),o(1,3),o(4,14));for(let d=0;d<26;d++){let E=o(0,512),I=o(6,30),k=o(-100,300),F=x.createLinearGradient(0,k,0,k+o(140,380));F.addColorStop(0,"rgba(0,0,0,0)"),F.addColorStop(.3,`rgba(0,0,0,${o(.12,.3)})`),F.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=F,x.fillRect(E,k,I,400)}if(Te(x,512,512,22,.45),f)for(let d=0;d<5;d++){let E=o(40,470),I=o(60,420);ct(x,E,I,o(14,40),`rgba(${o(40,62)|0},${o(6,12)|0},6,${o(.4,.7)})`);for(let k=0;k<3;k++)pe(x,E+o(-14,14),I,o(40,140),o(2,5),`rgba(48,8,6,${o(.35,.6)})`)}return nt(v,{repeat:2})}function Pt(){let[u,f]=Et(2048,2048);f.fillStyle="#2a1a10",f.fillRect(0,0,2048,2048);for(let v=0;v<9;v++){let x=v*2048/9;f.fillStyle=`rgba(${o(0,30)|0},${o(0,16)|0},0,${o(.15,.4)})`,f.fillRect(x,0,2048/9,2048);for(let d=0;d<40;d++){f.strokeStyle=`rgba(${o(60,110)|0},${o(35,60)|0},${o(15,30)|0},${o(.08,.22)})`,f.lineWidth=o(1,4);let E=x+o(0,2048/9),I=o(2,12),k=o(.002,.008);f.beginPath();for(let F=0;F<=2048;F+=16)f.lineTo(E+Math.sin(F*k+d)*I,F);f.stroke()}f.fillStyle="rgba(0,0,0,.7)",f.fillRect(x,0,3,2048)}Te(f,2048,2048,60,.45);for(let v=0;v<160;v++){f.strokeStyle=`rgba(200,170,130,${o(.04,.12)})`,f.lineWidth=o(.5,1.5);let x=o(0,2048),d=o(0,2048),E=o(0,6.3),I=o(30,200);Ee(f,x,d,x+Math.cos(E)*I,d+Math.sin(E)*I)}for(let v=0;v<5;v++)f.strokeStyle=`rgba(0,0,0,${o(.25,.4)})`,f.lineWidth=o(6,12),f.beginPath(),f.arc(o(400,1600),o(400,1600),o(40,60),0,7),f.stroke();for(let v=0;v<10;v++)_t(f,o(300,1750),o(300,1750),o(10,26),`rgba(${o(40,70)|0},4,6,${o(.4,.75)})`);return nt(u)}function It(u,f){let[v,x]=Et(1024,1024);x.fillStyle=u,x.fillRect(0,0,1024,1024),Te(x,1024,1024,f,.55);for(let d=0;d<14;d++)pe(x,o(0,1024),o(0,300),o(200,700),o(4,14),`rgba(0,0,0,${o(.15,.35)})`);return nt(v,{repeat:3})}function Bt(u,f,v){let[x,d]=Et(640,380),E=d.createLinearGradient(0,0,640,380);if(E.addColorStop(0,"#b4a991"),E.addColorStop(1,"#8a7e68"),d.fillStyle=E,d.fillRect(0,0,640,380),Te(d,640,380,10,.2),d.fillStyle="#9c907a",d.beginPath(),d.moveTo(560,0),d.lineTo(640,80),d.lineTo(560,80),d.closePath(),d.fill(),d.strokeStyle="#3a332a",d.lineWidth=6,d.beginPath(),d.moveTo(50,90),d.lineTo(100,90),d.lineTo(126,116),d.lineTo(126,200),d.lineTo(50,200),d.closePath(),d.stroke(),d.fillStyle="#1d1814",d.font="600 46px 'IBM Plex Mono', monospace",u&&u.sealed)d.fillText("? ? ? ? ?",160,150),d.fillStyle="#4b4236",d.font="400 30px 'IBM Plex Mono', monospace",d.fillText("sealed by the gun",160,206),d.strokeStyle="rgba(40,30,22,.5)",d.lineWidth=3,Ee(d,0,250,640,250),f||(d.fillStyle="#5e0a0e",ct(d,470,300,46,"#5e0a0e"),d.fillStyle="#7d1016",d.beginPath(),d.arc(470,300,34,0,Math.PI*2),d.fill(),d.strokeStyle="#3b0508",d.lineWidth=4,d.beginPath(),d.arc(470,300,22,0,Math.PI*2),d.stroke(),d.fillStyle="#3b0508",d.font="700 30px 'IBM Plex Mono', monospace",d.textAlign="center",d.fillText("X",470,311),d.textAlign="left");else{let I=u?u.name:"";d.fillText(I.length>17?I.slice(0,16)+"\u2026":I,160,150),d.fillStyle="#4b4236",d.font="400 32px 'IBM Plex Mono', monospace",d.fillText(u?X(u.size):"",160,206)}return f&&(d.save(),d.translate(330,290),d.rotate(-.15),d.strokeStyle=v?"#6d665d":"#c8121e",d.lineWidth=9,d.strokeRect(-190,-48,380,96),d.fillStyle=v?"#6d665d":"#c8121e",d.font="700 62px 'IBM Plex Mono', monospace",d.textAlign="center",d.fillText(f.toUpperCase(),0,22),d.restore()),x}function X(u){if(u==null||!(u>=0))return"";let f=["bytes","KB","MB","GB","TB"],v=u,x=0;for(;v>=1024&&x<f.length-1;)v/=1024,x++;return(x?v.toFixed(v<10?1:0):v)+" "+f[x]}function on(u,f){let v=(Z,se)=>{let he=new Float32Array((Z+1)*(se+1));for(let Se=0;Se<he.length;Se++)he[Se]=Math.random();return{g:he,gw:Z,gh:se}},x=v(9,5),d=v(24,13),E=({g:Z,gw:se,gh:he},Se,Ce)=>{let Qe=Se*se,ue=Ce*he,de=Math.floor(Qe),ve=Math.floor(ue),ye=Qe-de,Le=ue-ve,it=ye*ye*(3-2*ye),dt=Le*Le*(3-2*Le),At=ve*(se+1)+de,$t=Z[At],qt=Z[At+1],Ut=Z[At+se+1],sn=Z[At+se+2];return $t+(qt-$t)*it+(Ut-$t)*dt+($t-qt-Ut+sn)*it*dt},I={x:Math.random()<.5?.08:.92,y:.1},k=new Float32Array(u*f),F=9,S=-9;for(let Z=0;Z<f;Z++)for(let se=0;se<u;se++){let he=Math.min(.999,se/u),Se=Math.min(.999,Z/f),Ce=E(x,he,Se)*.32+E(d,he,Se)*.14+Math.hypot((he-I.x)*1.3,Se-I.y)*.95;k[Z*u+se]=Ce,Ce<F&&(F=Ce),Ce>S&&(S=Ce)}let q=new Uint8Array(u*f*4);for(let Z=0;Z<k.length;Z++)k[Z]=(k[Z]-F)/(S-F),q[Z*4]=q[Z*4+1]=q[Z*4+2]=k[Z]*255,q[Z*4+3]=255;let ie=new Rs(q,u,f,Jn);return ie.needsUpdate=!0,ie.flipY=!1,{tex:ie,field:k,w:u,h:f}}class Mt{constructor(f,v,x){this.max=f,this.list=[],this.geo=new jt,this.pos=new Float32Array(f*3),this.col=new Float32Array(f*3),this.alp=new Float32Array(f),this.siz=new Float32Array(f),this.geo.setAttribute("position",new xn(this.pos,3)),this.geo.setAttribute("aColor",new xn(this.col,3)),this.geo.setAttribute("aAlpha",new xn(this.alp,1)),this.geo.setAttribute("aSize",new xn(this.siz,1)),this.mat=new cn({uniforms:{uTex:{value:x},uScale:{value:500}},vertexShader:`attribute vec3 aColor; attribute float aAlpha; attribute float aSize; varying vec3 vC; varying float vA; uniform float uScale;
          void main(){ vC = aColor; vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uTex; varying vec3 vC; varying float vA;
          void main(){ float a = texture2D(uTex, gl_PointCoord).a * vA; if (a < 0.004) discard; gl_FragColor = vec4(vC, a); }`,transparent:!0,depthWrite:!1,blending:v?ei:hs}),this.points=new _a(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=v?3:2,p.add(this.points)}add(f){this.list.length<this.max&&this.list.push(f)}step(f,v){let x=this.list;for(let d=x.length-1;d>=0;d--){let E=x[d];E.t+=f,(v(E,f)===!1||E.t>E.life)&&x.splice(d,1)}for(let d=0;d<x.length;d++){let E=x[d],I=E.t/E.life;this.pos[d*3]=E.x,this.pos[d*3+1]=E.y,this.pos[d*3+2]=E.z;let k=E.color(I);this.col[d*3]=k[0],this.col[d*3+1]=k[1],this.col[d*3+2]=k[2],this.alp[d]=E.alpha(I),this.siz[d]=E.size(I)}this.geo.setDrawRange(0,x.length);for(let d of["position","aColor","aAlpha","aSize"])this.geo.attributes[d].needsUpdate=!0}}function Vt(){p.fog=new pa(328707,.13),p.background=new je(197122);let u=new fe(new wi(14,14),new We({map:It("#2a2723",70),roughness:.95}));u.rotation.x=-Math.PI/2,u.receiveShadow=!0,p.add(u);let f=new We({map:It("#26231f",50),roughness:1,side:mn}),v=new fe(new An(7,4.2,7),f);v.position.y=2.1,v.receiveShadow=!0,p.add(v);let x=new We({map:Pt(),roughness:.55,metalness:.05}),d=new fe(new yt(.78,.78,.05,96),x);d.position.y=.76-.025,d.receiveShadow=!0,d.castShadow=!0,p.add(d);let E=new fe(new Zn(.78,.026,12,120),new We({color:1708042,roughness:.5}));E.rotation.x=Math.PI/2,E.position.y=.76-.026,p.add(E);let I=new fe(new yt(.09,.32,.76-.05,24),new We({color:1182728,roughness:.7}));I.position.y=(.76-.05)/2,I.castShadow=!0,p.add(I),P=new Ht,P.position.set(0,4.1,0),p.add(P);let k=new fe(new yt(.004,.004,1.9,6),new We({color:657930}));k.position.y=-.95,P.add(k);let F=new Ht;F.position.y=-1.95,P.add(F);let S=new We({color:1842458,metalness:.7,roughness:.45,side:yn}),q=new fe(new yt(.05,.25,.17,40,1,!0),S);F.add(q);let ie=new fe(new yt(.048,.245,.165,40,1,!0),new vn({color:7035454,side:mn}));F.add(ie),D=new vn({color:new je(4,3.1,2)});let Z=new fe(new Jt(.04,20,16),D);Z.position.y=-.06,F.add(Z),U=new wr(16766624,9,0,1.12,.75,1.4),U.position.set(0,-.07,0),U.castShadow=!0,U.shadow.mapSize.set(2048,2048),U.shadow.bias=-4e-4,U.shadow.normalBias=.02,U.shadow.camera.near=.1,U.shadow.camera.far=6,F.add(U),ot=new fe(new Cs(1.08,1.4,48,1,!0),new cn({uniforms:{uOp:{value:.06}},vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = position.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform float uOp; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float h = clamp(0.5 + vY / 1.4, 0.0, 1.0); float f = pow(abs(dot(vN, vV)), 1.5); gl_FragColor = vec4(vec3(1.0, 0.82, 0.6) * uOp * h * h * f, 1.0); }",transparent:!0,blending:ei,depthWrite:!1,side:yn})),ot.position.y=-.07-.7,F.add(ot);let se=new nn;se.position.set(0,-2,0),F.add(se),U.target=se,b=new Na(3816008,1707528,.55),p.add(b);let he=new wr(16764826,4,0,1.45,1,1.3);he.position.set(0,-.07,0),F.add(he);let Se=new nn;Se.position.set(0,-2,0),F.add(Se),he.target=Se}function ze(){let u=new Ht,f=new We({color:2829102,metalness:.92,roughness:.3,envMapIntensity:.6}),v=new We({color:3809811,roughness:.55,envMapIntensity:.3}),x=(ve,ye,Le,it,dt)=>{let At=new fe(ve,ye);return At.position.set(Le,it,dt),At.castShadow=!0,u.add(At),At},d=ve=>{let ye=new Ps;return ve.forEach(([Le,it],dt)=>dt?ye.lineTo(Le,it):ye.moveTo(Le,it)),ye},E=(ve,ye)=>{let Le=new Ia(ve,{depth:ye,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2,curveSegments:8});return Le.translate(0,0,-ye/2),Le};x(E(d([[-.034,.046],[.056,.046],[.06,.014],[.022,0],[.006,-.012],[-.006,-.01],[-.03,.012]]),.02),f,0,0,0);let I=new Ps;I.moveTo(-.03,.012),I.lineTo(0,0),I.bezierCurveTo(.006,-.04,0,-.08,-.014,-.102),I.lineTo(-.048,-.098),I.bezierCurveTo(-.054,-.06,-.046,-.02,-.03,.012),x(E(I,.026),v,0,0,0);let k=x(new yt(.0095,.0095,.135,20),f,.122,.034,0);k.rotation.z=Math.PI/2,x(new An(.11,.012,.016),f,.114,.02,0),x(new An(.004,.006,.004),f,.186,.046,0);let F=x(new yt(.021,.021,.042,24),f,.032,.03,0);F.rotation.z=Math.PI/2;for(let ve=0;ve<6;ve++){let ye=new fe(new An(.03,.004,.006),new We({color:1118482,metalness:.8,roughness:.5})),Le=ve/6*Math.PI*2;ye.position.set(.032,.03+Math.cos(Le)*.02,Math.sin(Le)*.02),ye.rotation.x=Le,u.add(ye)}let S=x(new Zn(.016,.0028,8,18,Math.PI),f,.014,-.004,0);S.rotation.z=Math.PI,x(new An(.004,.018,.006),f,.012,-.006,0).rotation.z=.3;let q=new Ht;q.position.set(-.03,.044,0),u.add(q);let ie=new fe(new An(.008,.026,.008),f);ie.position.set(-.004,.01,0),ie.rotation.z=.5,ie.castShadow=!0,q.add(ie);let Z=new nn;Z.position.set(.19,.034,0),u.add(Z);let se=new fe(new Gn(.006,16),new vn({color:0}));se.position.set(.1905,.034,0),se.rotation.y=Math.PI/2,u.add(se);let he=new vr(new As({map:en(),color:16777215,blending:ei,depthWrite:!1,transparent:!0,opacity:0}));he.scale.set(.3,.3,1),Z.add(he);let Se=new Gi(16756832,0,5,2);Z.add(Se);let Ce=we(!0);Ce.remove(Ce.getObjectByName("cuff"));{let ve=h(0,0,1),ye=h(.9,-.42,0).normalize(),Le=new G().crossVectors(ve,ye);Ce.quaternion.setFromRotationMatrix(new Ft().makeBasis(Le,ve,ye)),Ce.position.set(-.03,-.035,.024)}u.add(Ce),u.position.set(0,.76+.016,0),u.quaternion.setFromEuler(new kn(Math.PI/2,.4,0)),p.add(u);let Qe=new vn({color:new je(3,.1,.1),transparent:!0,opacity:.7,depthWrite:!1,blending:ei}),ue=new fe(new yt(.0012,.0012,1,6),Qe);ue.visible=!1,p.add(ue);let de=new vr(new As({map:Ye([[0,"rgba(255,60,60,1)"],[.3,"rgba(255,30,30,.6)"],[1,"rgba(255,0,0,0)"]]),color:16777215,blending:ei,depthWrite:!1,transparent:!0}));return de.scale.set(.05,.05,1),de.visible=!1,p.add(de),{g:u,hammer:q,muzzle:Z,flash:he,flashLight:Se,fist:Ce,laser:ue,dot:de,pos:h(0,.76+.016,0),quat:new an,holder:null,slideFrom:null,target:h(0,.76+.016,0),yaw:.4,tyaw:.4,flashT:0,hammerVal:0,dropped:!1}}function en(){let[u,f]=Et(256,256),v=f.createRadialGradient(128,128,0,128,128,128);v.addColorStop(0,"rgba(255,255,240,1)"),v.addColorStop(.2,"rgba(255,210,120,.9)"),v.addColorStop(1,"rgba(255,100,20,0)"),f.fillStyle=v,f.fillRect(0,0,256,256),f.fillStyle="rgba(255,240,200,.9)";for(let x=0;x<9;x++){let d=x/9*Math.PI*2;f.beginPath(),f.moveTo(128,128),f.lineTo(128+Math.cos(d-.08)*128,128+Math.sin(d-.08)*128),f.lineTo(128+Math.cos(d+.08)*128,128+Math.sin(d+.08)*128),f.fill()}return nt(u)}function ut(u,f,v,x=2){let[d,E]=Et(u,f);E.fillStyle="#808080",E.fillRect(0,0,u,f),v(E,u,f);let I=E.getImageData(0,0,u,f).data,k=E.createImageData(u,f),F=k.data,S=(ie,Z)=>I[((Z+f)%f*u+(ie+u)%u)*4]/255;for(let ie=0;ie<f;ie++)for(let Z=0;Z<u;Z++){let se=(S(Z+1,ie)-S(Z-1,ie))*x,he=(S(Z,ie+1)-S(Z,ie-1))*x,Se=Math.hypot(se,he,1),Ce=(ie*u+Z)*4;F[Ce]=(-se/Se*.5+.5)*255,F[Ce+1]=(-he/Se*.5+.5)*255,F[Ce+2]=(1/Se*.5+.5)*255,F[Ce+3]=255}E.putImageData(k,0,0);let q=new Ei(d);return q.wrapS=q.wrapT=Es,q}let at=ut(512,512,(u,f,v)=>{for(let x=0;x<v;x+=2)u.fillStyle=`rgba(255,255,255,${o(.05,.14)})`,u.fillRect(0,x,f,1);for(let x=0;x<f;x+=2)u.fillStyle=`rgba(0,0,0,${o(.05,.12)})`,u.fillRect(x,0,1,v);for(let x=0;x<34;x++){let d=u.createLinearGradient(-20,0,20,0);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(.5,Math.random()<.5?"rgba(255,255,255,.4)":"rgba(0,0,0,.4)"),d.addColorStop(1,"rgba(0,0,0,0)"),u.save(),u.translate(o(0,f),o(0,v)),u.rotate(o(-.35,.35)),u.fillStyle=d,u.fillRect(-20,-v*.35,40,v*.7),u.restore()}},3);at.repeat.set(3,2);let N=ut(256,256,(u,f,v)=>{for(let x=0;x<110;x++){u.strokeStyle=Math.random()<.5?"rgba(255,255,255,.45)":"rgba(0,0,0,.45)",u.lineWidth=o(1,3);let d=o(0,f),E=o(0,v),I=o(-.4,.4);Ee(u,d,E,d+Math.cos(I)*o(10,40),E+Math.sin(I)*o(4,12))}},2.5),T=new We({color:1117966,roughness:.36,metalness:.04,normalMap:N,normalScale:new xe(.7,.7)}),j=new We({color:11773334,roughness:.6,normalMap:N,normalScale:new xe(.3,.3)});function we(u,f=T,v=!1){let x=new Ht,d=new fe(new $i(v?.066:.078,v?.02:.026,v?.078:.082,3,v?.009:.011),f);d.castShadow=!0,x.add(d);let E=new fe(v?new yt(.016,.02,.08,14):new yt(.031,.035,.055,18),f);E.rotation.x=Math.PI/2,E.position.z=v?-.07:-.058,E.castShadow=!0,E.name="cuff",x.add(E);let I=v?[-.023,-.0075,.0075,.023]:[-.027,-.009,.009,.027],k=v?[.047,.058,.06,.052]:[.037,.045,.047,.043],F=u?[1.25,1.35,.95]:[.2,.3,.2],S=[];I.forEach((ie,Z)=>{let se=new Ht;se.position.set(ie,-.002,v?.036:.039),x.add(se);let he=v?.0066:.0092,Se=[];[.45,.32,.23].forEach((Ce,Qe)=>{let ue=new Ht;ue.rotation.x=F[Qe],se.add(ue),Se.push(ue);let de=k[Z]*Ce,ve=new fe(new ss(he,Math.max(.001,de-he),3,8),f);ve.rotation.x=Math.PI/2,ve.position.z=de/2,ve.castShadow=!0,ue.add(ve),v&&ue.add(new fe(new Jt(he*1.32,8,6),f));let ye=new Ht;ye.position.z=de,ue.add(ye),se=ye,he*=.88}),S.push(Se)});let q=new Ht;q.position.set(v?.036:.04,-.006,-.008),q.rotation.set(u?.5:.25,u?.9:.75,0),x.add(q);for(let[ie,Z]of[[v?.034:.03,0],[v?.03:.026,u?.6:.25]]){let se=new Ht;se.rotation.x=Z,q.add(se);let he=v?.0078:.0105,Se=new fe(new ss(he,ie-he,3,8),f);Se.rotation.x=Math.PI/2,Se.position.z=ie/2,se.add(Se);let Ce=new Ht;Ce.position.z=ie,se.add(Ce),q=Ce}return x.userData.fingers=S,x}function _e(u,f,v,x,d){let E=u.userData.fingers;E&&E.forEach((I,k)=>{let F=v>0?Math.pow(Math.max(0,Math.sin(x*9+d-(3-k)*.85)),6)*v:0;I[0].rotation.x=.2+f*1.05-F*.75,I[1].rotation.x=.3+f*1.1-F*.2,I[2].rotation.x=.2+f*.75})}let Ie=[[-.03,.17,.12,0,1],[.08,.162,.112,0,1],[.18,.15,.1,.006,1.02],[.28,.156,.104,.014,1.08],[.36,.17,.106,.022,1.18],[.42,.188,.098,.03,1.22],[.455,.178,.084,.036,1.15],[.482,.122,.07,.042,1.05],[.505,.07,.058,.046,1],[.53,.062,.054,.047,1]];function Oe(u){let f=Ie,v=f.length;if(u<=f[0][0])return f[0];if(u>=f[v-1][0])return f[v-1];let x=0;for(;f[x+1][0]<u;)x++;let d=(u-f[x][0])/(f[x+1][0]-f[x][0]),E=f[Math.max(0,x-1)],I=f[x],k=f[x+1],F=f[Math.min(v-1,x+2)],S=q=>.5*(2*I[q]+(-E[q]+k[q])*d+(2*E[q]-5*I[q]+4*k[q]-F[q])*d*d+(-E[q]+3*I[q]-3*k[q]+F[q])*d*d*d);return[u,S(1),S(2),S(3),S(4)]}function le(u,f,v=0){let[,x,d,E,I]=Oe(f),k=Math.sin(u),F=Math.cos(u),S=.78,q=Math.sign(k)*Math.pow(Math.abs(k),S)*(x+v),ie=Math.sign(F)*Math.pow(Math.abs(F),S)*(d+v);return F<0?ie*=I:ie*=1-.1*Math.exp(-(((f-.3)/.09)**2)),h(q,f,E+ie)}function me(u){let x=Ie[0][0],d=Ie[Ie.length-1][0],E=[],I=[],k=[];for(let S=0;S<=48;S++){let q=x+(d-x)*S/48,ie=Oe(q)[3];for(let Z=0;Z<=64;Z++){let se=-Math.PI+2*Math.PI*Z/64,he=le(se,q),Se=Math.max(0,Math.min(1,(.44-q)/.44)),Ce=(Math.sin(se*9+u)*.0065+Math.sin(se*15+u*2.1+q*6)*.003)*Se;Ce+=Math.sin(q*130+se*3+u)*.0025*Math.exp(-(((q-.13)/.07)**2))*Math.max(0,Math.cos(se));let Qe=h(he.x,0,he.z-ie).normalize();he.addScaledVector(Qe,Ce),E.push(he.x,he.y,he.z),I.push(Z/64,S/48)}}for(let S=0;S<48;S++)for(let q=0;q<64;q++){let ie=S*65+q,Z=ie+64+1;k.push(ie,ie+1,Z,Z,ie+1,Z+1)}let F=new jt;return F.setAttribute("position",new wt(E,3)),F.setAttribute("uv",new wt(I,2)),F.setIndex(k),F.computeVertexNormals(),F}function De(u,f,v,x,d){let E=[new xe(5e-4,-v/2-u*.35)],I=18;for(let S=0;S<=I;S++){let q=S/I,ie=u+(f-u)*q;S===0&&(ie*=.75),S===I&&(ie*=.8),d&&q>.84&&S<I&&(ie*=1.1),E.push(new xe(ie,-v/2+v*q))}E.push(new xe(5e-4,v/2+f*.3));let k=new Ti(E,22),F=k.attributes.position;for(let S=0;S<F.count;S++){let q=F.getX(S),ie=F.getY(S),Z=F.getZ(S),se=Math.atan2(q,Z),he=(ie+v/2)/v,Se=1+Math.sin(ie*75+se*2+x)*.03*(.3+he)+Math.sin(se*5+x)*.018;F.setXYZ(S,q*Se,ie,Z*Se)}return k.computeVertexNormals(),k}function z(){let u=new Jt(.13,40,28,Math.PI/2+.95,Math.PI*2-1.9,0,Math.PI*.7),f=u.attributes.position;for(let v=0;v<f.count;v++){let x=h(f.getX(v),f.getY(v),f.getZ(v));x.multiplyScalar(1+Math.sin(x.x*60+x.y*25)*.025+Math.sin(x.y*70)*.015),f.setXYZ(v,x.x,x.y*1.14+.05,x.z-.012)}return u.computeVertexNormals(),u}function ge(u){let f=[[.205,.4],[.195,.44],[.165,.47],[.125,.5],[.098,.53],[.088,.57],[.085,.6]],v=new Ti(f.map(([d,E])=>new xe(d,E)),56),x=v.attributes.position;for(let d=0;d<x.count;d++){let E=x.getX(d),I=x.getY(d),k=x.getZ(d),F=Math.atan2(E,k),S=1+Math.sin(F*11+u)*.04+Math.sin(F*5+I*30)*.02;x.setXYZ(d,E*S,I,k*S*.76+.04)}return v.computeVertexNormals(),v}function ce(){let u=[[.001,0],[.034,.003],[.036,.02],[.032,.06],[.024,.11],[.015,.16],[.007,.2],[.001,.225]],f=new Ti(u.map(([x,d])=>new xe(x,d)),28),v=f.attributes.position;for(let x=0;x<v.count;x++){let d=v.getX(x),E=v.getY(x),I=v.getZ(x),k=E/.225;v.setXYZ(x,d*.82,-I-.11*k*k-.01*k,E)}return f.computeVertexNormals(),f}function Fe(){let[u,f]=Et(256,256);f.fillStyle="#a2937a",f.fillRect(0,0,256,256),Te(f,256,256,16,.3),f.strokeStyle="rgba(40,30,20,.9)",f.lineWidth=2,Ee(f,128,0,128,256);for(let v=6;v<256;v+=12)Ee(f,122,v,134,v+5);for(let v of[64,192])f.strokeStyle="rgba(50,38,26,.6)",Ee(f,v,0,v,256);f.fillStyle="#4a3c2a";for(let v=0;v<256;v+=32)f.beginPath(),f.arc(v+16,14,4,0,Math.PI*2),f.fill();return u}function Pe(u,f={}){let v=[],x=(d,E,I,k,F)=>{let S=[],q=Math.min(I,.64);for(let ie=0;ie<=6;ie++)S.push(u(d+o(-.004,.004),E+(q-E)*ie/6,.0035+ie*4e-4));if(k>0){let ie=S[S.length-1].clone();for(let Z=1;Z<=3;Z++)S.push(ie.clone().add(h(ie.x*.05*Z+o(-.004,.004),-k*Z/3,(ie.z-0)*.05*Z)))}v.push(new Ls(new rs(S),12,F,4,!1))};if(f.parted){for(let d=0;d<70;d++){let E=Math.random()<.5?-1:1;x(.25+E*o(.1,.16),o(.02,.06),o(.34,.5),0,o(.0032,.0046))}for(let d=0;d<120;d++)x(o(.4,1.1)%1,o(.02,.1),o(.56,.66),0,o(.0035,.0055))}else{for(let d=0;d<46;d++)x(.25+o(-.09,.09),o(.02,.08),o(.36,.42),0,o(.0042,.0058));for(let d=0;d<7;d++)x(.25+o(-.05,.05),o(.03,.08),o(.5,.6),0,o(.0025,.0035));for(let d=0;d<110;d++)x(o(.36,1.14)%1,o(.02,.12),o(.58,.66),0,o(.004,.006))}return new fe(Lf(v),new We({color:f.color||460294,roughness:.42,metalness:.1}))}function Ne(){let u=new Ht,f=new We({color:592140,roughness:.32,metalness:.15,envMapIntensity:1,normalMap:at,normalScale:new xe(.4,.4)}),v=new fe(new Jt(1,20,14),f);v.scale.set(.032,.034,.058),v.position.set(0,.05,-.005),v.rotation.x=-.45,v.castShadow=!0,u.add(v);let x=new fe(new Cs(.02,.075,4),f);x.scale.set(1,1,.3),x.position.set(0,.03,-.062),x.rotation.x=Math.PI/2-.5,u.add(x);let d=[-1,1].map(S=>{let q=new Ht;q.position.set(S*.027,.066,.008),u.add(q);let ie=new fe(new Jt(1,12,8),f);return ie.scale.set(.008,.026,.056),ie.position.set(S*.004,-.012,-.022),ie.rotation.x=-.45,q.add(ie),q}),E=new Ht;E.position.set(0,.088,.042),u.add(E),E.add(new fe(new Jt(.022,16,12),f));let I=new fe(new Cs(.0075,.036,8),new We({color:1842207,roughness:.4,metalness:.3}));I.rotation.x=Math.PI/2,I.position.set(0,-.004,.032),E.add(I);let k=new vn({color:new je(4,.12,.08)});for(let S of[-1,1]){let q=new fe(new Jt(.0034,8,6),k);q.position.set(S*.0135,.006,.012),E.add(q)}let F=new We({color:1381655,roughness:.6});for(let S of[-1,1]){let q=new fe(new yt(.0022,.0022,.03,6),F);q.position.set(S*.01,.015,0),u.add(q)}return u.userData={headG:E,wings:d,next:0,yaw:0,tyaw:0,pitch:0,tpitch:0,flap:0},u}function lt(u,f,v){let x=u.crow.userData;if(x.next-=f,x.next<=0){x.next=o(.35,2);let E=o(-1.5,1.5);if(Math.random()<.45&&V&&B.get(V)){let I=u.crow.worldToLocal(_.position.clone());E=Math.atan2(I.x,I.z)}x.tyaw=Math.max(-2,Math.min(2,E)),x.tpitch=u.dead?o(.5,1):o(-.35,.25)}x.yaw=c(x.yaw,x.tyaw,28,f),x.pitch=c(x.pitch,x.tpitch,28,f),x.headG.rotation.set(x.pitch,x.yaw,0,"YXZ"),x.flap=Math.max(0,x.flap-f);let d=x.flap>0?Math.sin(v*38)*.9*Math.min(1,x.flap*2):0;x.wings[0].rotation.z=-.08-d,x.wings[1].rotation.z=.08+d,u.crow.position.y=.458+(x.flap>0?Math.abs(Math.sin(v*19))*.025:0)}let St=(()=>{let u=new yt(.012,.012,1,12,4,!0),f=u.attributes.position;for(let v=0;v<f.count;v++){let x=1+.18*Math.abs(Math.sin((f.getY(v)+.5)*Math.PI*2));f.setX(v,f.getX(v)*x),f.setZ(v,f.getZ(v)*x)}return u.computeVertexNormals(),u})();function Re(u){let f=u.head.localToWorld(u.hoseStart.clone()),v=u.torso.localToWorld(u.hoseEnd.clone()),x=h(0,0,1).applyQuaternion(u.torso.getWorldQuaternion(new an)),d=f.clone().add(h(0,-.08,0)).addScaledVector(x,.05),E=v.clone().add(h(0,.12,0)).addScaledVector(x,.07),I=F=>{let S=1-F;return f.clone().multiplyScalar(S*S*S).addScaledVector(d,3*S*S*F).addScaledVector(E,3*S*F*F).addScaledVector(v,F*F*F)},k=I(0);u.hose.forEach((F,S)=>{let q=I((S+1)/u.hose.length);Ji(F,k,q),F.scale.set(1,k.distanceTo(q)*1.08,1),F.visible=u.op>.3,k=q})}let st=["grin","smiler","officer","plague","gp5","sack","bandage","porcelain"],vt={ash:"#1c1a18",oxblood:"#2c0d0f",olive:"#2b2c1d",rust:"#30190f",bone:"#58534a",night:"#0f111a"},Ve={grin:{coat:"#141211",hood:"#0f0d0c",bare:!0,sc:[.93,1.17,.99],disp:.16,base:.76,chin:.22,rough:.55,habit:"smoke"},smiler:{coat:"#1b191c",sc:[.94,1.2,1.04],disp:.03,base:.62,nose:.1,chin:.18,rough:.6,habit:"drink"},officer:{coat:"#201f1b",sc:[.98,1.12,1.05],disp:.02,base:.1,rough:.5,habit:"both"},plague:{coat:"#121010",hood:"#131110",sc:[.95,1.15,1.02],disp:0,rough:.7,habit:"none"},gp5:{coat:"#37372a",hood:"#34342a",sc:[1.02,1.14,1.08],disp:.035,base:.5,rough:.45,habit:"drink"},sack:{coat:"#30190f",sc:[1.02,1.17,1.06],disp:.07,base:.4,chin:.1,rough:.97,habit:"drink"},bandage:{coat:"#58534a",sc:[.94,1.17,1.02],disp:.04,base:.52,chin:.16,nose:.05,rough:.92,habit:"smoke"},porcelain:{coat:"#2c0d0f",sc:[.92,1.13,.98],disp:.075,base:.66,nose:.05,chin:.18,rough:.38,habit:"none"}};function Gt(u){let f=new Set([...B.values()].map(x=>x.look)),v=0;for(let x of String(u))v=v*31+x.charCodeAt(0)>>>0;for(let x=0;x<st.length;x++){let d=st[(v+x)%st.length];if(!f.has(d))return d}return st[v%st.length]}function hn(u,f){let v=u.look||{},x=st.includes(v.mask)?v.mask:f?f.look:Gt(u.id),d=["none","smoke","drink","both"].includes(v.habit)?v.habit:Ve[x].habit;return{mask:x,coat:vt[v.coat]?v.coat:null,habit:d,key:`${x}|${v.coat||""}|${d}`}}class mi{constructor(f,v,x){this.id=f,this.isMe=x,this.look=v.mask,this.lookKey=v.key,this.habit=v.habit;let d=Ve[this.look];this.st=d,this.seed=o(0,100),this.root=new Ht,p.add(this.root),this.angle=0,this.tangle=0,this.lean=.24,this.roll=0,this.yaw=0,this.headP=.3,this.headY=0,this.headR=0,this.hold=0,this.holdTarget=0,this.holdRamp=0,this.breath=o(0,6),this.dead=!1,this.deadT=0,this.shut=0,this.wide=0,this.snap=h(),this.hand=null,this.gunAxis=h(0,0,1),this.alive=!0,this.gone=!1,this.op=1;let E=new We({map:rt(v.coat?vt[v.coat]:d.coat,!0),normalMap:at,normalScale:new xe(1.9,1.9),roughness:.93,side:yn});this.coat=E,this.handMat=d.bare?j:T,this.chair=Hr(),this.root.add(this.chair),this.torso=new Ht,this.torso.position.set(0,.5,-.05),this.root.add(this.torso);let I=[],k=me(this.seed),F=new fe(k,E);F.castShadow=!0,F.receiveShadow=!0,this.torso.add(F),I.push(F);for(let ie of[-1,1]){let Z=new fe(new Jt(.056,24,16),E);Z.scale.set(.95,.85,1.1),Z.position.set(ie*.165,.418,.032),Z.castShadow=!0,this.torso.add(Z),I.push(Z)}[this.soakCanvas]=Et(256,256),this.soakTex=new Ei(this.soakCanvas),this.soak=new fe(k,new We({color:3802121,roughness:.24,metalness:.05,transparent:!0,alphaMap:this.soakTex,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})),this.soak.scale.setScalar(1.004),this.soak.visible=!1,this.torso.add(this.soak);let S=this.look==="porcelain"?new We({color:13616824,roughness:.3}):this.look==="bandage"?new We({color:10392442,roughness:.95,normalMap:at}):d.bare?j:this.look==="smiler"?new We({color:10257496,roughness:.6}):new We({color:1380622,roughness:.8}),q=new fe(new yt(.04,.047,.11,16),S);q.position.set(0,.55,.048),this.torso.add(q),I.push(q),this.head=new Ht,this.head.position.set(0,.6,.05),this.torso.add(this.head),I.push(this.head),this.buildHead(),this.dress(I),this.bodyParts=I;for(let ie of[-1,1]){let Z=new fe(new ss(.07,.34,4,10),E);Z.rotation.x=Math.PI/2,Z.position.set(ie*.1,.5,.15),Z.castShadow=!0,this.root.add(Z);let se=new fe(new ss(.055,.38,4,10),E);se.position.set(ie*.1,.26,.34),this.root.add(se)}this.arms=[0,1].map(ie=>{let Z=new fe(De(.05,.041,.31,this.seed+ie*3),E),se=new fe(De(x?.037:.042,x?.031:.034,.29*.9,this.seed*2+ie,!0),E),he=new fe(new Jt(x?.036:.042,16,12),E);Z.castShadow=se.castShadow=he.castShadow=!0;let Se=we(!1,this.handMat,!!d.bare);return p.add(Z,se,he,Se),{up:Z,fo:se,elbowBall:he,flat:Se,hand:h(),elbow:h(),handT:h(),init:!1,curl:0}}),this.paperMat=null,this.paper=null,this.paperInfo="",this.poolParts=[],this.poolLobes=null,this.poolR=0,this.label=document.createElement("div"),this.label.className="sc3-label",this.label.dataset.id=f,this.label.innerHTML="<b></b><span></span><i><em></em></i>",L.appendChild(this.label),this.bodyShown=!0,this.props=zr(this)}buildHead(){let f=this.head,v=this.look,x=this.st;this.pupils=[];let d=.094,E=h(...x.sc),I=(ue,de,ve=0)=>{let ye=ue*Math.PI*2,Le=de*Math.PI;return h(-Math.cos(ye)*Math.sin(Le),Math.cos(Le),Math.sin(ye)*Math.sin(Le)).multiply(E).multiplyScalar(d+ve).add(h(0,.05,0))},k=ue=>ue.clone().sub(h(0,.05,0)).normalize();this.maskCanvas=gt(v),this.maskTex=nt(this.maskCanvas);let F=this.maskCanvas.width,S=this.maskCanvas.height,q=x.disp?this.maskCanvas.getContext("2d").getImageData(0,0,F,S).data:null,ie=(ue,de)=>{let ve=Math.min(F-1,Math.max(0,Math.round(ue*F))),ye=Math.min(S-1,Math.max(0,Math.round(de*S))),Le=(ye*F+ve)*4;return(q[Le]*.3+q[Le+1]*.59+q[Le+2]*.11)/255},Z=new Jt(d,80,60),se=Z.attributes.position,he=Z.attributes.uv;for(let ue=0;ue<se.count;ue++){let de=h(se.getX(ue),se.getY(ue),se.getZ(ue)),ve=he.getX(ue),ye=1-he.getY(ue),Le=ve-.25;Le>.5&&(Le-=1),Le<-.5&&(Le+=1);let it=1,dt=Math.max(0,1-Math.abs(Le)/.16)*(ye>.28&&ye<.9?1:0);if(q&&dt>0&&(it+=Math.max(-.2,Math.min(.03,(ie(ve,ye)-x.base)*x.disp))*Math.min(1,dt*2)),x.nose&&(it+=x.nose*Math.exp(-((Le/.02)**2)-((ye-.565)/.055)**2)),v==="gp5"&&(it+=Math.sin(ye*90+Math.sin(ve*40)*2)*.008),v==="sack"&&(it+=Math.sin(ve*37+ye*9)*.014+Math.sin(ve*13-ye*23)*.012+Math.max(0,.18-ye)*.12*Math.sin(ve*6.28*2+1)),v==="bandage"&&(it+=Math.abs(Math.sin(ye*70+ve*3))*.01),de.multiplyScalar(it).multiply(E),x.chin&&ye>.68){let At=Math.min(1,(ye-.68)/.3);de.x*=1-x.chin*At,de.z*=1-x.chin*.3*At}se.setXYZ(ue,de.x,de.y+.05,de.z)}Z.computeVertexNormals(),this.maskMat=new We({map:this.maskTex,roughness:x.rough,bumpMap:this.maskTex,bumpScale:1.2,envMapIntensity:.3});let Se=new fe(Z,this.maskMat);Se.castShadow=!0,f.add(Se);let Ce=(ue,de,ve,ye="y")=>(ue.position.copy(de),ve&&ue.quaternion.setFromUnitVectors(ye==="y"?l:h(0,0,1),ve),ue.castShadow=!0,f.add(ue),ue),Qe=()=>Ce(new fe(z(),new We({color:x.hood,roughness:.95,normalMap:at,side:yn})),h());if(this.mouth=I(.25,.68,-.004),v==="grin"){Qe();let ue=new vn({color:new je(2.4,2.2,1.9)});for(let it of[-1,1]){let dt=I(.25+it*.046,.478,-.017),At=Ce(new fe(new Jt(.0026,8,6),ue),dt);this.pupils.push({m:At,base:dt})}let de=new Ht,ve=new fe(new yt(.003,.003,.036,10),new We({color:10393482,roughness:.95}));ve.position.y=.031,de.add(ve);let ye=new fe(new yt(.0031,.0031,.013,10),new We({color:9068596,roughness:.8}));ye.position.y=.0065,de.add(ye);let Le=new fe(new yt(.0031,.0031,.004,10),new vn({color:new je(3,.9,.2)}));Le.position.y=.051,de.add(Le),de.position.copy(I(.25+.062,.655,-.006)),de.quaternion.setFromUnitVectors(l,h(.45,-.4,1).normalize()),f.add(de),this.cig={g:de,ember:Le,tip:h(0,.054,0),puff:0},de.visible=this.habit==="smoke"||this.habit==="both"}if(v==="smiler"){let ue=new We({color:1313286,roughness:.15});for(let de of[-1,1]){let ve=I(.25+de*.04+.006,.482,.0015),ye=Ce(new fe(new Jt(.0058,12,8),ue),ve);ye.scale.set(1,.85,.45),this.pupils.push({m:ye,base:ve})}f.add(Pe(I))}if(v==="officer"){let ue=new We({color:9202218,metalness:1,roughness:.32}),de=new We({color:1315086,roughness:.55}),ve=new We({color:723206,metalness:.9,roughness:.06,emissive:new je(.26,.15,.02),envMapIntensity:1.4});for(let fn of[-1,1]){let Pn=I(.25+fn*.043,.462),Dt=k(Pn);Ce(new fe(new yt(.026,.029,.022,28,1,!0),de),Pn.clone().addScaledVector(Dt,.008),Dt),Ce(new fe(new Zn(.025,.0055,10,32),ue),Pn.clone().addScaledVector(Dt,.019),Dt,"z"),Ce(new fe(new Gn(.0245,32),ve),Pn.clone().addScaledVector(Dt,.017),Dt,"z")}let ye=I(.25,.7),Le=h(0,-.55,1).normalize();Ce(new fe(new yt(.022,.03,.03,24),de),ye.clone().addScaledVector(Le,.008),Le),Ce(new fe(new yt(.031,.031,.072,28),new We({color:3881516,metalness:.55,roughness:.45})),ye.clone().addScaledVector(Le,.055),Le);for(let fn of[.03,.055,.08])Ce(new fe(new Zn(.031,.0028,6,28),ue),ye.clone().addScaledVector(Le,fn),Le,"z");for(let fn of[.462,.37]){let Pn=new fe(new Zn(1,.042,6,48),de),Dt=I(.75,fn);Pn.scale.set(d*E.x*Math.sin(fn*Math.PI)*1.02,d*E.z*Math.sin(fn*Math.PI)*1.02,.09),Pn.rotation.x=Math.PI/2,Pn.position.set(0,Dt.y,0),f.add(Pn)}let it=new We({color:1973529,roughness:.75,normalMap:at,normalScale:new xe(.6,.6)}),dt=new Ht;dt.position.set(0,.05+d*E.y*.55,.004),dt.rotation.x=.1,f.add(dt);let At=new fe(new yt(.081,.08,.034,40),new We({color:855051,roughness:.6}));At.scale.z=1.08,dt.add(At);let $t=new fe(new yt(.104,.083,.04,40),it);$t.position.y=.036,$t.scale.z=1.12,dt.add($t);let qt=new fe(new yt(.104,.104,.006,40),it);qt.position.y=.058,qt.scale.z=1.12,dt.add(qt);let Ut=new fe(new yt(.085,.085,.005,32,1,!1,-Math.PI/2,Math.PI),new We({color:328965,roughness:.15,metalness:.2}));Ut.scale.z=.75,Ut.position.set(0,-.016,.03),Ut.rotation.x=.32,dt.add(Ut);let sn=new fe(new Gn(.012,5),new We({color:11569722,metalness:1,roughness:.25,emissive:new je(.12,.08,.01)}));sn.position.set(0,.03,.103),sn.rotation.x=-.25,dt.add(sn);for(let fn of[At,$t,qt,Ut])fn.castShadow=!0;this.mouth=I(.25,.8,.01)}if(v==="plague"){Qe();let ue=new We({map:nt(Fe()),roughness:.6,envMapIntensity:.4});Ce(new fe(ce(),ue),I(.25,.6,-.012));let de=new We({color:10131084,metalness:1,roughness:.3}),ve=new We({color:328965,metalness:.9,roughness:.04,envMapIntensity:1.6});for(let $t of[-1,1]){let qt=I(.25+$t*.044,.45),Ut=k(qt);Ce(new fe(new Zn(.02,.0045,10,28),de),qt.clone().addScaledVector(Ut,.006),Ut,"z"),Ce(new fe(new Gn(.0195,28),ve),qt.clone().addScaledVector(Ut,.005),Ut,"z")}let ye=new We({color:723466,roughness:.85,normalMap:at,normalScale:new xe(.4,.4)}),Le=new Ht;Le.position.set(0,.05+d*E.y*.72,0),Le.rotation.x=.08,f.add(Le);let it=new fe(new yt(.175,.175,.005,48),ye);Le.add(it);let dt=new fe(new yt(.083,.094,.1,40),ye);dt.position.y=.05,Le.add(dt);let At=new fe(new yt(.0955,.0955,.018,40),new We({color:1906708,roughness:.6}));At.position.y=.012,Le.add(At);for(let $t of[it,dt])$t.castShadow=!0,$t.receiveShadow=!0;this.mouth=I(.25,.8,.01)}if(v==="gp5"){Qe();let ue=new We({color:9342344,metalness:.9,roughness:.35}),de=new We({color:790540,metalness:.8,roughness:.04,envMapIntensity:1.6}),ve=new vn({color:new je(1.5,1.5,1.4)});for(let it of[-1,1]){let dt=I(.25+it*.046,.462),At=k(dt);Ce(new fe(new yt(.027,.03,.016,32,1,!0),ue),dt.clone().addScaledVector(At,.006),At),Ce(new fe(new Zn(.027,.0036,8,32),ue),dt.clone().addScaledVector(At,.014),At,"z"),Ce(new fe(new Gn(.0265,32),de),dt.clone().addScaledVector(At,.012),At,"z");let $t=dt.clone().addScaledVector(At,.002),qt=Ce(new fe(new Jt(.0024,8,6),ve),$t);this.pupils.push({m:qt,base:$t})}let ye=I(.25,.68),Le=h(0,-.45,1).normalize();Ce(new fe(new yt(.021,.028,.036,24),new We({color:2763304,metalness:.6,roughness:.4})),ye.clone().addScaledVector(Le,.012),Le),Ce(new fe(new Zn(.021,.003,6,24),ue),ye.clone().addScaledVector(Le,.03),Le,"z"),this.hoseStart=ye.clone().addScaledVector(Le,.02).add(h(0,-.012,0)),this.mouth=I(.25,.8,.01)}if(v==="sack"){let ue=new vn({color:new je(1.3,1.2,1.1)});for(let it of[-1,1]){let dt=I(.25+it*.045,.474,-.008),At=Ce(new fe(new Jt(.0022,8,6),ue),dt);this.pupils.push({m:At,base:dt})}let de=new We({color:5916208,roughness:.9,normalMap:at}),ve=new fe(new Zn(.052,.0075,8,32),de);ve.rotation.x=Math.PI/2-.15,ve.position.set(0,-.045,.004),ve.castShadow=!0,f.add(ve);let ye=new fe(new Jt(.014,10,8),de);ye.position.set(-.04,-.05,.03),f.add(ye);for(let it of[-1,1]){let dt=new fe(new yt(.0055,.004,.09,6),de);dt.position.set(-.044+it*.008,-.095,.034),dt.rotation.z=it*.12,f.add(dt)}let Le=new fe(new Ti([[.05,0],[.066,-.022],[.085,-.045],[.098,-.06]].map(([it,dt])=>new xe(it,dt)),28),new We({color:3812380,roughness:.98,normalMap:at,normalScale:new xe(2,2),side:yn}));Le.position.y=-.04,Le.castShadow=!0,f.add(Le)}if(v==="bandage"){let ue=new fe(new Jt(.0135,20,14),new We({map:nt(ao()),roughness:.12,envMapIntensity:1.2}));ue.position.copy(I(.25-.045,.474,-.008)),f.add(ue),this.eyeball=ue}if(v==="porcelain"){let ue=new vn({color:new je(.9,.85,.8)});for(let ye of[-1,1]){let Le=I(.25+ye*.046,.478,-.014),it=Ce(new fe(new Jt(.0022,8,6),ue),Le);this.pupils.push({m:it,base:Le})}f.add(Pe(I,{parted:!0,color:1839885}));let de=new We({color:2753800,roughness:.7}),ve=new Ht;ve.position.copy(I(.14,.17,.004)),f.add(ve);for(let ye of[-1,1]){let Le=new fe(new Jt(.022,12,8),de);Le.scale.set(1,.55,.35),Le.position.x=ye*.02,ve.add(Le)}ve.add(new fe(new Jt(.008,8,6),de)),ve.quaternion.setFromUnitVectors(h(0,0,1),k(ve.position))}this.temple=h(-.098,.07,.01),this.headC=h(0,.055,0)}dress(f){let v=this.st,x=this.torso,d=(I,k)=>(k&&I.position.copy(k),I.castShadow=!0,x.add(I),f.push(I),I),E=(I,k,F,S,q,ie)=>d(new fe(new yt(I,k,F,32,1,!0,S,Math.PI*2-S*2),q),h(0,ie,.047));if(v.hood&&d(new fe(ge(this.seed),new We({color:v.hood,roughness:.95,normalMap:at,normalScale:new xe(1.4,1.4),side:yn}))),this.look==="smiler"&&(E(.058,.063,.04,.35,new We({color:9406845,roughness:.8,side:yn}),.528),E(.082,.073,.05,.6,this.coat,.515)),this.look==="officer"){E(.072,.068,.062,.32,this.coat,.532);let I=new We({color:9202218,metalness:1,roughness:.3});for(let F of[.16,.24,.32,.4])for(let S of[-.4,.4])d(new fe(new Jt(.0085,12,8),I),le(S,F,.003));for(let F of[-1,1]){let S=d(new fe(new $i(.08,.01,.05,2,.004),this.coat),h(F*.135,.468,.036));S.rotation.z=-F*.36,d(new fe(new Jt(.006,8,6),I),h(F*.105,.48,.05))}let k=[];for(let F=0;F<32;F++)k.push(le(-Math.PI+Math.PI*2*F/32,.19,.006));d(new fe(new Ls(new rs(k,!0),64,.011,5,!0),new We({color:1511692,roughness:.5}))),d(new fe(new $i(.04,.03,.012,2,.003),I),le(0,.19,.014))}if(this.look==="plague"){let I=[];for(let k=0;k<=14;k++){let F=k/14;I.push(le(1.45-2.3*F,.47-.4*F,.009))}d(new fe(new Ls(new rs(I),40,.009,5,!1),new We({color:3810324,roughness:.55}))),d(new fe(new $i(.026,.03,.01,2,.003),new We({color:10131084,metalness:1,roughness:.3})),le(.25,.28,.014)),this.crow=d(Ne(),h(.15,.458,.012))}if(this.look==="gp5"){let I=d(new fe(new $i(.1,.12,.05,2,.012),new We({color:4013100,roughness:.95,normalMap:at})),le(.55,.16,.03));I.rotation.y=.5,this.hoseEnd=I.position.clone().add(h(0,.06,0));let k=new We({color:5592140,roughness:.5,metalness:.1});this.hose=Array.from({length:14},()=>{let F=new fe(St,k);return F.castShadow=!0,p.add(F),F})}}animate(f,v){if(this.cig&&this.cig.g.visible){let x=this.cig;if(x.ember.material.color.setRGB(1.5+Math.sin(v*7+this.seed)*.5+(Math.random()<.04?1.2:0),.38,.06),x.puff-=f,x.puff<=0&&!a&&this.op>.3){x.puff=this.dead?.4:.17;let d=x.g.localToWorld(x.tip.clone());tt.add({x:d.x,y:d.y,z:d.z,vx:o(-.01,.01),vy:o(.03,.07),vz:o(-.01,.01),t:0,life:o(2.2,3.6),drag:.3,rise:.015,color:()=>[.46,.46,.48],alpha:E=>.13*Math.min(1,E*6)*(1-E),size:E=>.006+E*.07})}}this.crow&&lt(this,f,v),this.hose&&Re(this)}bloodyMask(f,v){let x=this.maskCanvas.getContext("2d"),d=this.maskCanvas.width,E=this.maskCanvas.height,I=f.clone().normalize(),k=(Math.atan2(I.z,-I.x)/(Math.PI*2)+1)%1,F=Math.acos(Math.max(-1,Math.min(1,I.y)))/Math.PI;for(let ie=0;ie<4;ie++)_t(x,k*d+o(-60,60),F*E+o(-40,40),o(14,34),`rgba(${o(80,130)|0},4,8,.95)`);for(let ie=0;ie<6;ie++)pe(x,k*d+o(-60,60),F*E+o(-20,30),o(60,180),o(3,7));let S=d*.25,q=E*.68;if(v){_t(x,S,q,20,"rgba(100,4,10,.95)");for(let ie=0;ie<8;ie++)pe(x,S+o(-55,55),q+o(0,14),o(80,190),o(3,8),"rgba(92,4,10,.95)")}else _t(x,S+o(-30,30),E*.55,18,"rgba(110,6,10,.9)");this.maskDrips=Array.from({length:10},()=>v||Math.random()<.4?{x:S+o(-50,50),y:q+o(0,10),len:0,max:o(90,230),w:o(3,7),speed:o(18,45)}:{x:k*d+o(-70,70),y:F*E+o(-10,40),len:0,max:o(80,230),w:o(2.5,6),speed:o(18,45)}),this.maskDripT=0,this.maskTex.needsUpdate=!0}worldOf(f,v=this.torso){return v.localToWorld(f.clone())}headWorld(){return this.head.localToWorld(this.headC.clone())}}function ao(){let[u,f]=Et(256,128);f.fillStyle="#d9cdb8",f.fillRect(0,0,256,128),ct(f,128,64,120,"rgba(160,40,30,.25)"),f.lineCap="round";for(let x=0;x<46;x++){let d=o(0,Math.PI*2),E=o(20,26),I=128+Math.cos(d)*E,k=64+Math.sin(d)*E*.9;f.strokeStyle=`rgba(${o(120,170)|0},${o(10,30)|0},${o(10,30)|0},${o(.4,.9)})`,f.lineWidth=o(.6,1.8),f.beginPath(),f.moveTo(I,k);for(let F=0;F<7;F++)d+=o(-.4,.4),E+=o(6,14),I=128+Math.cos(d)*E,k=64+Math.sin(d)*E*.9,f.lineTo(I,k);f.stroke()}let v=f.createRadialGradient(128,64,2,128,64,17);return v.addColorStop(0,"#2d2418"),v.addColorStop(.55,"#5d5040"),v.addColorStop(.9,"#2a2016"),v.addColorStop(1,"rgba(40,30,20,0)"),f.fillStyle=v,f.beginPath(),f.ellipse(128,64,17,16,0,0,Math.PI*2),f.fill(),f.fillStyle="#050403",f.beginPath(),f.ellipse(128,64,7,6.5,0,0,Math.PI*2),f.fill(),u}let fs=new Ds({color:8359818,roughness:.03,metalness:0,transparent:!0,opacity:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.4,specularIntensity:1,side:yn,depthWrite:!1}),Hs=new Ds({color:9346212,roughness:.02,transparent:!0,opacity:.14,envMapIntensity:1.2,depthWrite:!1});function oo(){let[u,f]=Et(512,160);f.fillStyle="#9c927f",f.fillRect(0,0,512,160),Te(f,512,160,18,.45),f.fillStyle="#6a0c10",f.fillRect(0,0,512,22),f.fillRect(0,138,512,22),f.fillStyle="#1a1410",f.font="700 64px 'IBM Plex Mono', monospace",f.textAlign="center";for(let v of[128,384])f.fillText("\u0412\u041E\u0414\u041A\u0410",v,100);f.font="500 20px 'IBM Plex Mono', monospace";for(let v of[128,384])f.fillText("40 %  0,5 L",v,128);return ct(f,300,60,40,"rgba(90,60,30,.35)"),u}function lo(){let[u,f]=Et(256,256);return f.fillStyle="#16120f",f.fillRect(0,0,256,256),Te(f,256,256,8,.3),f.fillStyle="#e8e2d6",f.fillRect(20,60,216,120),f.fillStyle="#0a0807",f.font="700 44px 'IBM Plex Mono', monospace",f.textAlign="center",f.fillText("SMOKING",128,112),f.fillText("KILLS",128,160),f.fillStyle="#8e1016",f.fillRect(20,196,216,10),u}function gi(){let u=new Ht,f=new fe(new yt(.0029,.0029,.046,8),new We({color:12432806,roughness:.9}));f.rotation.x=Math.PI/2,f.position.z=.023,u.add(f);let v=new fe(new yt(.003,.003,.016,8),new We({color:10119738,roughness:.8}));v.rotation.x=Math.PI/2,v.position.z=-.008,u.add(v);let x=new fe(new yt(.003,.0029,.004,8),new vn({color:new je(2,.5,.1)}));return x.rotation.x=Math.PI/2,x.position.z=.048,u.add(x),u.userData={ember:x,tip:h(0,0,.05),puff:0,glow:0},u}function zr(u){let f=u.habit,v={root:u.root,spots:{}};if(f==="none")return v;let x=u.isMe,d=(E,I,k)=>(E.position.set(I,.76,k),u.root.add(E),v.spots[E.uuid]=h(I,.76,k),E);if(f==="drink"||f==="both"){let E=[[0,0],[.021,0],[.024,.004],[.026,.062],[.0238,.062],[.0215,.01],[0,.01]],I=new Ht,k=new fe(new Ti(E.map(([Se,Ce])=>new xe(Se,Ce)),24),fs);k.renderOrder=4,I.add(k);let F=new fe(new yt(.0228,.0212,1,20),Hs);F.renderOrder=3,I.add(F),v.glass=d(I,x?.34:.24,x?.52:.5),v.glassLiq=F,v.glassLevel=o(0,.6);let S=[[0,0],[.036,0],[.039,.006],[.039,.19],[.033,.22],[.016,.25],[.0135,.27],[.0135,.3],[.0155,.305],[.0155,.312],[0,.312]],q=new Ht,ie=new fe(new Ti(S.map(([Se,Ce])=>new xe(Se,Ce)),28),fs);ie.renderOrder=4,q.add(ie);let Z=new fe(new yt(.035,.035,1,24),Hs);Z.renderOrder=3,q.add(Z);let se=new fe(new yt(.0396,.0396,.085,28,1,!0),new We({map:nt(oo()),roughness:.8}));se.position.y=.1,q.add(se);let he=new fe(new yt(.0158,.0158,.02,16),new We({color:9079430,metalness:1,roughness:.35}));he.position.y=.3,q.add(he);for(let Se of[ie,se,he])Se.castShadow=!0;v.bottle=d(q,x?.5:.36,x?.5:.6),v.bottleLiq=Z,v.bottleLevel=o(.35,.9),v.cap=he,v.byaw=q.rotation.y=o(0,6.3)}if(f==="smoke"||f==="both"){let E=new Ht;v.trayOnly=u.look==="grin";let I=new fe(new yt(.052,.046,.016,28),new We({color:1710620,metalness:.6,roughness:.35}));I.position.y=.008,I.castShadow=!0,E.add(I);let k=new fe(new Gn(.04,20),new We({color:3815478,roughness:1}));k.rotation.x=-Math.PI/2,k.position.y=.0165,E.add(k);for(let S=0;S<5;S++){let q=gi();q.scale.set(1,1,o(.3,.55)),q.userData.ember.visible=!1,q.position.set(Math.cos(S*1.3)*.022,.019,Math.sin(S*1.3)*.022),q.rotation.y=S*1.3+o(-.3,.3),E.add(q)}v.tray=d(E,x?-.4:-.3,.55);let F=new fe(new $i(.056,.022,.088,2,.004),new We({map:nt(lo()),roughness:.6}));F.castShadow=!0,v.pack=d(F,x?-.5:-.38,x?.46:.47),F.position.y+=.011,F.rotation.y=o(-.6,.6),v.trayOnly||(v.cig=gi(),v.cig.position.set(-.004,-.004,.052),v.cig.rotation.set(.15,-.35,0),u.arms[1].flat.add(v.cig))}return v}function Hr(){let u=new Ht,f=new We({color:1708556,roughness:.75}),v=(x,d,E,I,k,F)=>{let S=new fe(new An(x,d,E),f);return S.position.set(I,k,F),S.castShadow=!0,S.receiveShadow=!0,u.add(S),S};v(.46,.04,.44,0,.46,0);for(let x of[-.2,.2])for(let d of[-.19,.19])v(.035,.46,.035,x,.23,d);for(let x of[-.2,.2])v(.04,.6,.035,x,.78,-.2);return v(.44,.09,.03,0,1.02,-.2),v(.44,.05,.025,0,.8,-.2),u}function co(u,f){let v=Math.PI/2,x={1:[-Math.PI/2],2:[-Math.PI/2-.62,-Math.PI/2+.62],3:[Math.PI+.62,-Math.PI/2,-.62]};if(f>=0)return[v,...x[u-1]||[]];let d=Math.PI*2/Math.max(2,u);return Array.from({length:u},(E,I)=>v+d*I+(u===2?Math.PI/2:d/2))}let xi=[];function ho(u,f,v){if(C=u,V=f,O=v||{},!C)return;let x=C.phase==="lobby",d=C.players.find(S=>S.id===V),E=C.players.slice().sort((S,q)=>d?(S.seat-d.seat+4)%4-(q.seat-d.seat+4)%4:S.seat-q.seat),I=x?Math.max(0,Math.min(4,Math.max(2,E.length+(E.length<4?1:0)))-E.length):0,k=co(E.length+I,d?0:-1),F=new Set;E.forEach((S,q)=>{let ie=B.get(S.id),Z=hn(S,ie),se=null;ie&&ie.lookKey!==Z.key&&(se=ie.angle,uo(ie),B.delete(S.id),ie=null),ie||(ie=new mi(S.id,Z,S.id===V),ie.angle=ie.tangle=se??k[q],B.set(S.id,ie)),ie.tangle=k[q],ie.p=S,ie.gone=!!S.gone,S.fate==="shot"&&!ie.dead&&re(ie,!0),S.fate!=="shot"&&ie.dead&&x&&K(ie),kr(ie),F.add(S.id)});for(let[S,q]of B)F.has(S)||(uo(q),B.delete(S));for(;xi.length>I;)p.remove(xi.pop());for(;xi.length<I;){let S=Hr();p.add(S),xi.push(S)}xi.forEach((S,q)=>{let ie=k[E.length+q];S.position.set(Math.cos(ie)*1.12,0,Math.sin(ie)*1.12),S.lookAt(0,0,0)})}function kr(u){let f=u.p,v=f.file,d=(O.labels&&O.labels[f.id]||{}).stamp,E=v?`${v.name}|${v.size}|${d?d[0]:""}`:"";if(E===u.paperInfo)return;if(u.paperInfo=E,!v){u.paper&&(u.paper.visible=!1);return}let I=Bt(v,d&&d[0],d&&d[1]==="calm");if(u.paper)u.paper.material.map.image=I,u.paper.material.map.needsUpdate=!0;else{let{tex:k,field:F,w:S,h:q}=on(128,76),ie={uBurn:{value:0},uNoise:{value:k}},Z=new We({map:nt(I),roughness:.85,polygonOffset:!0,polygonOffsetFactor:-1});Z.onBeforeCompile=se=>{se.uniforms.uBurn=ie.uBurn,se.uniforms.uNoise=ie.uNoise,se.fragmentShader=`uniform float uBurn;
uniform sampler2D uNoise;
`+se.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float bn = texture2D(uNoise, vec2(vMapUv.x, 1.0 - vMapUv.y)).r;
            if (uBurn > 0.0 && bn < uBurn) discard;
            float be = bn - uBurn;
            diffuseColor.rgb *= mix(0.06, 1.0, uBurn > 0.0 ? smoothstep(0.035, 0.13, be) : 1.0);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
            totalEmissiveRadiance += vec3(1.0, 0.42, 0.08) * (1.0 - smoothstep(0.0, 0.035, be)) * 5.0 * step(0.0001, uBurn);`)},Z.customProgramCacheKey=()=>"df-burn",u.paper=new fe(new wi(.27,.16),Z),u.paper.rotation.x=-Math.PI/2,u.paper.receiveShadow=!0,u.paperU=ie,u.paperField={field:F,w:S,h:q},p.add(u.paper)}u.paper.visible=!0}function ps(u){let f=new Set([T,j,fs,Hs,at,N,St]);u.traverse(v=>{if(!(!v.isMesh&&!v.isPoints)){v.geometry&&!f.has(v.geometry)&&v.geometry.dispose();for(let x of[].concat(v.material||[]))if(!f.has(x)){for(let d of["map","alphaMap","bumpMap","emissiveMap","roughnessMap"])x[d]&&!f.has(x[d])&&x[d].dispose();x.dispose()}}})}function uo(u){p.remove(u.root);let f=[u.root,...u.poolParts,...u.hose||[],...u.arms.flatMap(v=>[v.up,v.fo,v.flat,v.elbowBall])];u.run&&f.push(u.run,u.floorPool),u.paper&&f.push(u.paper),u.ash&&f.push(u.ash);for(let v of f)p.remove(v),ps(v);u.label.remove();for(let v of u.says||[])v.el.remove();u.act&&(u.act=null),Y.holder===u&&mo()}let ks=()=>C&&(C.phase==="turn"||C.phase==="suspense"||C.phase==="aftermath"&&!O.bangId)?C.turnId:null;function fo(u,f){let v=B.get(u);v&&(v.holdTarget=f?1:0,v.holdRamp=f?1300:180)}function Ac(u,f){let v=B.get(u);v&&(v.hold=f,v.holdTarget=f,v.holdRamp=0)}function Rc(u){let f=B.get(u);f&&(f.holdTarget=1,f.holdRamp=120)}function Cc(u,f){for(let v of[u,f]){let x=B.get(v);x&&(x.shut=.45,x.hold=0,x.holdTarget=0,x.snap.add(h(0,0,-.05)))}(u===V||f===V)&&(te=Math.max(te,.35)),be=.35,lu(Gs(),4)}function Gs(){return Y.muzzle.getWorldPosition(h())}function R(){let u=Y.muzzle.getWorldPosition(h()),f=Y.g.localToWorld(h(.1,.034,0));return u.sub(f).normalize()}function W(u,f){let v=B.get(f),x=B.get(u)||v;x&&(x.hold=0,x.holdTarget=0),Y.flashT=1;let d=Gs(),E=R();lu(d,14);for(let q=0;q<24;q++)qe.add(po(d,E));if(te=1,ae=1,be=.8,Q.vx+=E.z*1.4+o(-.5,.5),Q.vz+=-E.x*1.4+o(-.5,.5),!v)return;let I=v.headWorld(),k=u===f,F=k&&!v.isMe?v.head.localToWorld(v.mouth.clone()):I.clone().addScaledVector(E,-.09);v.wound=v.head.worldToLocal(F.clone()),v.isMe?(Lt(),Wt(I.clone().addScaledVector(E,.3),E,!0)):Wt(I.clone().addScaledVector(E,.06),E);let S=v.head.worldToLocal(I.clone().addScaledVector(E,.2)).sub(v.headC);v.bloodyMask(S,k),Kt(v,k);for(let q of B.values())q.crow&&(q.crow.userData.flap=1.4);v.snapV=(v.snapV||h()).copy(E).multiplyScalar(7),re(v,!1),f===V&&($.deadT=0),window.SFX&&SFX.splat&&setTimeout(()=>SFX.splat(),90)}function re(u,f){u.dead=!0,u.deadT=f?5:0,u.thud=!!f,f&&(u.lean=.92,u.headP=1.15),Y.holder===u&&setTimeout(()=>{Y.holder===u&&(mo(),Uf(u))},f?0:140)}function K(u){for(let f of u.poolParts)f.visible=!1;u.poolLobes=null,u.wound=null,u.soakOn=!1,u.soak.visible=!1,u.soakCanvas.getContext("2d").clearRect(0,0,256,256),u.soakTex.needsUpdate=!0,u.dead=!1,u.poolR=0,u.beats=void 0,u.lean=.24,u.snap.set(0,0,0),u.snapV&&u.snapV.set(0,0,0),u.deadT=0,u.maskDrips=null,u.runDir=null,u.runT=0,u.run&&(u.run.visible=!1),u.floorPool&&u.floorPool.scale.setScalar(.001),u.maskCanvas=gt(u.look),u.maskTex.image=u.maskCanvas,u.maskTex.needsUpdate=!0,u.paperU&&(u.paperU.uBurn.value=0),u.ash&&(u.ash.visible=!1),u.burned=!1,u.isMe&&($.deadT=-1)}function ee(u){let f=B.get(u);if(!f||!f.paper||f.burned)return;f.burned=!0;let v=ht.find(x=>!x.userData.busy)||null;v&&(v.userData.busy=!0),ke.push({f,t:0,dur:3.8,light:v}),window.SFX&&SFX.burn&&SFX.burn(3.8)}function He(){for(let u of B.values())K(u);Ae.length=0,qe.list.length=0,tt.list.length=0,Be=0,oe.count=0;for(let u of et)u.count=0,u.instanceMatrix.needsUpdate=!0;for(let u of ht)u.intensity=0,u.userData.busy=!1;ke.length=0,mo(),Y.dropped=!1,$.deadT=-1}function Ke(u,f){let v=B.get(f),x=B.get(u);if(!v||!x)return;let d=new vn({color:new je(1.4,1.6,1.8),transparent:!0,opacity:0,depthWrite:!1,blending:ei}),E=x.head.clone(!0);E.traverse(q=>{q.isMesh&&(q.material=d)}),p.add(E);let I=v.headWorld(),k=h(Math.cos(v.angle),0,Math.sin(v.angle));E.position.copy(I).addScaledVector(k,.35).add(h(0,.05,0)),E.lookAt(I.x,I.y,I.z),E.scale.setScalar(1.3);let F=performance.now();v.haunted=2.6;let S=()=>{let q=(performance.now()-F)/2600;if(q>=1){p.remove(E);return}d.opacity=(q<.15?q/.15:q>.75?(1-q)/.25:1)*(.22+.08*Math.sin(q*70)),E.position.y+=6e-4,requestAnimationFrame(S)};S()}let Ae=[],Ge=null,et=[],pt=null,Tt=null,$e=[];function Lt(){pt||(pt=Et(512,512)[0],Tt=new Ei(pt),M&&(M.uniforms.tLens.value=Tt));let u=pt.getContext("2d");u.clearRect(0,0,512,512),u.filter="blur(1.2px)",$e=[];let f=Math.random()<.5?1:-1;for(let v=0;v<5;v++){let x=256+f*o(30,250),d=o(30,360),E=o(9,30),I=o(0,Math.PI*2);for(let F=0;F<160;F++){let S=I+o(-1,1),q=Math.pow(Math.random(),1.7),ie=E*(.7+q*3.6);u.fillStyle=`rgba(${o(110,180)|0},0,0,${o(.3,.9)})`,u.beginPath(),u.arc(x+Math.cos(S)*ie,d+Math.sin(S)*ie,.4+o(.3,2.4)*(1-q*.8),0,Math.PI*2),u.fill()}u.fillStyle=`rgba(${o(110,160)|0},0,0,${o(.82,.95)})`,u.beginPath();let k=o(0,6);for(let F=0;F<=48;F++){let S=F/48*Math.PI*2,q=E*(.8+.16*Math.sin(S*3+k)+.08*Math.sin(S*7+k*2))*(1+.6*Math.max(0,Math.cos(S-I))**3);F?u.lineTo(x+Math.cos(S)*q,d+Math.sin(S)*q):u.moveTo(x+Math.cos(S)*q,d+Math.sin(S)*q)}u.fill();for(let F=0;F<4;F++){let S=I+o(-.5,.5),q=E*o(1.4,2.6),ie=o(1.5,4);u.beginPath(),u.ellipse(x+Math.cos(S)*q,d+Math.sin(S)*q,ie*o(2,4),ie,S,0,Math.PI*2),u.fill()}if(E>15)for(let F=0;F<(E>24?2:1);F++)$e.push({x:x+o(-E,E)*.5,y:d+E*.4,len:0,max:o(70,280),w:o(2.2,4.8),sp:o(90,220)})}u.filter="none",Tt.needsUpdate=!0}function ln(u){if(!$e.length)return;let f=pt.getContext("2d");f.strokeStyle="rgba(130,0,0,.95)",f.fillStyle="rgba(130,0,0,.95)",f.lineCap="round";let v=!1;for(let x of $e){if(x.len>=x.max)continue;let d=Math.min(x.max-x.len,u*x.sp*(1-x.len/x.max*.7));x.x0===void 0&&(x.x0=x.x,x.ph=o(0,6));let E=x.w*(1-x.len/x.max*.55),I=x.x0+Math.sin((x.len+d)*.035+x.ph)*2.5;f.lineWidth=E,f.beginPath(),f.moveTo(x.x,x.y+x.len),x.len+=d,f.lineTo(I,x.y+x.len),f.stroke(),x.x=I,v=!0,x.len>=x.max&&(f.beginPath(),f.ellipse(x.x,x.y+x.len+E*.3,E*.75,E,0,0,Math.PI*2),f.fill())}v?Tt.needsUpdate=!0:$e=[]}function Wt(u,f,v){let x=a?60:640;for(let d=0;d<x;d++){let E=Math.random()<.82?.45:1.2,I=f.clone().add(h(o(-E,E),o(-E*.5,E),o(-E,E))).normalize(),k=o(1.2,6.5)*(Math.random()<.15?.4:1);Ae.push({x:u.x,y:u.y,z:u.z,vx:I.x*k,vy:I.y*k+o(0,1),vz:I.z*k,t:0,r:Math.random()<.8?o(.002,.006):o(.007,.013)})}for(let d=0;d<90;d++){let E=f.clone().add(h(o(-.6,.6),o(-.4,.5),o(-.6,.6))).normalize();tt.add({x:u.x,y:u.y,z:u.z,vx:E.x*o(.5,3.2),vy:E.y*o(.3,1.6),vz:E.z*o(.5,3.2),t:0,life:o(.4,1.1),drag:6,rise:-.25,color:()=>[.42,.008,.016],alpha:I=>.34*(1-I),size:I=>.014+I*.09})}for(let d=0;d<(v?0:40);d++){let E=f.clone().multiplyScalar(-1).add(h(o(-.5,.5),o(-.3,.5),o(-.5,.5))).normalize(),I=o(.6,2.2);Ae.push({x:u.x-f.x*.08,y:u.y-f.y*.08,z:u.z-f.z*.08,vx:E.x*I,vy:E.y*I,vz:E.z*I,t:0,r:o(.001,.003)})}}function Xt(){let[u,f]=Et(256,256);f.fillStyle="#fff",f.strokeStyle="#fff";let v=96,x=128;f.beginPath();for(let d=0;d<=30;d++){let E=d/30*Math.PI*2,I=34+o(-9,9)+Math.sin(E*5)*6,k=v+Math.cos(E)*I*1.15,F=x+Math.sin(E)*I;d?f.lineTo(k,F):f.moveTo(k,F)}f.fill();for(let d=0;d<8;d++){let E=o(-.45,.45),I=o(48,118),k=o(2.5,10),F=v+Math.cos(E)*I,S=x+Math.sin(E)*I;f.lineWidth=k*.65,Ee(f,v+Math.cos(E)*26,x+Math.sin(E)*26,F,S),f.beginPath(),f.ellipse(F,S,k*1.7,k,E,0,Math.PI*2),f.fill()}for(let d=0;d<26;d++){let E=o(-1.2,1.2),I=o(40,125);f.beginPath(),f.arc(v+Math.cos(E)*I,x+Math.sin(E)*I,o(.8,3.5),0,Math.PI*2),f.fill()}return new Ei(u)}let un=new Ft,Je=new an,bn=h(),zt=h(),ii=h(),En=h(0,0,1);function ms(u,f,v,x,d,E){let I=et[Math.random()*et.length|0];if(!I||I.count>=I.instanceMatrix.count)return;let k=Math.hypot(x,d),F=E*o(4.5,9)*(f>.1?1:1.4);Je.setFromAxisAngle(l,Math.atan2(-d,x)).multiply(new an().setFromAxisAngle(h(1,0,0),-Math.PI/2)),un.compose(zt.set(u,f+.0012+I.count*15e-7,v),Je,bn.set(F*(1+Math.min(1.5,k*.25)),F,1)),I.setMatrixAt(I.count++,un),I.instanceMatrix.needsUpdate=!0}function _i(u){for(let v=Ae.length-1;v>=0;v--){let x=Ae[v];x.t+=u,x.vy-=9.8*u,x.x+=x.vx*u,x.y+=x.vy*u,x.z+=x.vz*u;let d=Math.hypot(x.x,x.z);if(x.y<=.76+.002&&d<.78&&x.vy<0){ms(x.x,.76,x.z,x.vx,x.vz,x.r),Ae.splice(v,1);continue}if(x.y<=.002){ms(x.x,0,x.z,x.vx,x.vz,x.r),x.drip&&window.SFX&&SFX.drip&&SFX.drip(),Ae.splice(v,1);continue}x.t>4&&Ae.splice(v,1)}let f=0;for(let v of Ae){if(f>=Ge.instanceMatrix.count)break;ii.set(v.vx,v.vy,v.vz);let x=ii.length();Je.setFromUnitVectors(En,ii.normalize()),Ge.setMatrixAt(f++,un.compose(zt.set(v.x,v.y,v.z),Je,bn.set(v.r,v.r,v.r*(1+Math.min(7,x*.9)))))}Ge.count=f,Ge.instanceMatrix.needsUpdate=!0}function Pi(u,f){if(!u.poolAt||!u.runDir)return;u.runT+=f,u.run||(u.run=new fe(new wi(1,1),new We({color:4588043,roughness:.06,envMapIntensity:1.2,transparent:!0,alphaMap:Ue(),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),u.floorPool=new fe(new Gn(1,40),new We({color:3801353,roughness:.08,envMapIntensity:1.2,transparent:!0,alphaMap:Ue(),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),u.floorPool.rotation.x=-Math.PI/2,u.floorPool.scale.setScalar(.001),p.add(u.run,u.floorPool));let v=Math.hypot(u.poolAt.x,u.poolAt.z),x=Math.max(0,.78-v),d=Math.max(0,Math.min(1,(u.runT-2.5)/5)),E=x*d+.001,I=u.poolAt.clone().setY(.76+.0022).addScaledVector(u.runDir,E/2);if(u.run.position.copy(I),u.run.quaternion.setFromAxisAngle(l,Math.atan2(-u.runDir.z,u.runDir.x)).multiply(new an().setFromAxisAngle(h(1,0,0),-Math.PI/2)),u.run.scale.set(E,.045,1),u.run.visible=!0,d>=1){let k=h(u.runDir.x*.785,.75,u.runDir.z*.785);u.dripT=(u.dripT||0)-f;let F=Math.max(.25,.3+(u.runT-7.5)*.06);u.dripT<=0&&u.runT<40&&(u.dripT=o(F,F*2),Ae.push({x:k.x,y:k.y,z:k.z,vx:u.runDir.x*.05,vy:0,vz:u.runDir.z*.05,t:0,r:o(.003,.005),drip:!0}));let S=Math.min(1,(u.runT-7.5)/20);u.floorPool.position.set(k.x+u.runDir.x*.02,.002,k.z+u.runDir.z*.02),u.floorPool.scale.set(.01+S*.16,.01+S*.12,1)}}function Ot(u,f){if(a||u.beats===void 0||u.beats>=7||!u.poolAt||(u.pulseT-=f,u.pulseT>0))return;u.beats++,u.pulseT=.62+u.beats*.12;let v=u.head.localToWorld((u.wound||u.temple).clone()),x=v.clone().sub(u.headWorld()).setY(0).normalize(),d=1-u.beats/8;for(let E=0;E<26*d+6;E++){let I=x.clone().add(h(o(-.35,.35),o(.3,.9),o(-.35,.35))).normalize(),k=o(.5,1.7)*d;Ae.push({x:v.x,y:v.y,z:v.z,vx:I.x*k,vy:I.y*k,vz:I.z*k,t:0,r:o(.002,.005)})}window.SFX&&SFX.drip&&u.beats<4&&SFX.drip()}function gn(u){if(!u.poolParts.length){let v=[4194826,4850444,3670280,4522506,1966339];for(let x=0;x<5;x++){let d=new fe(new Gn(1,40),new Ds({color:v[x],roughness:x===4?.22:.1,metalness:0,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.3,transparent:!0,alphaMap:Ue(),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-x,polygonOffsetUnits:-2-x}));d.rotation.x=-Math.PI/2,d.renderOrder=1+x,d.receiveShadow=!0,p.add(d),u.poolParts.push(d)}}let f=[[-.07,0,.19,.15,2],[-.16,.03,.13,.1,3.5],[-.05,.13,.11,.08,4.5],[.03,-.11,.09,.07,6],[-.1,0,.085,.065,8]];u.poolLobes=f.map(([v,x,d,E,I])=>({a:v*o(.7,1.3),b:x*o(.6,1.4),rx:d*o(.85,1.15),ry:E*o(.85,1.15),tau:I,rot:o(0,6.3)})),u.poolT=0;for(let v of u.poolParts)v.visible=!0,v.scale.setScalar(.001)}function Wn(u,f){if(!u.poolLobes||!u.poolAt)return;u.poolT+=f;let v=h(-u.runDir.z,0,u.runDir.x);u.poolLobes.forEach((x,d)=>{let E=u.poolParts[d],I=1-Math.exp(-u.poolT/x.tau);E.position.set(u.poolAt.x+u.runDir.x*x.a+v.x*x.b,.76+.002+d*3e-4,u.poolAt.z+u.runDir.z*x.a+v.z*x.b),E.scale.set(.01+x.rx*I,.01+x.ry*I,1),E.rotation.z=x.rot})}function Kt(u,f){u.isMe||a||(u.soakCanvas.getContext("2d").clearRect(0,0,256,256),u.soak.visible=!0,u.soakOn=!0,u.soakT=0,u.soakTick=0,u.soakStreams=Array.from({length:f?12:8},()=>({x:128+o(-48,48),y:o(28,50),len:0,max:o(50,175),w:o(3,10),speed:o(14,42)})))}function dn(u,f){if(!u.soakOn||(u.soakT+=f,u.soakT>18))return;let v=u.soakCanvas.getContext("2d");v.strokeStyle="rgba(255,255,255,.9)",v.lineCap="round";for(let E of u.soakStreams)E.len>=E.max||(v.lineWidth=E.w*(1-E.len/E.max*.45),E.x0===void 0&&(E.x0=E.x,E.ph=o(0,6)),v.beginPath(),v.moveTo(E.x,E.y+E.len),E.len+=f*E.speed*(1-E.len/E.max*.6),E.x=E.x0+Math.sin(E.len*.05+E.ph)*2,v.lineTo(E.x,E.y+E.len),v.stroke());let x=Math.min(64,10+u.soakT*7),d=v.createRadialGradient(128,36,0,128,36,x);d.addColorStop(0,"rgba(255,255,255,.22)"),d.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=d,v.beginPath(),v.ellipse(128,36,x*1.3,x,0,0,Math.PI*2),v.fill(),u.soakTick+=f,u.soakTick>.15&&(u.soakTick=0,u.soakTex.needsUpdate=!0)}function si(u,f){if(u.maskDripT=(u.maskDripT||0)+f,u.maskDripT>9||a)return;let v=u.maskCanvas.getContext("2d"),x=!1;for(let d of u.maskDrips){if(d.len>=d.max)continue;let E=f*d.speed;v.strokeStyle="rgba(92,4,10,.95)",v.lineCap="round",v.lineWidth=d.w,d.x0===void 0&&(d.x0=d.x,d.ph=o(0,6)),v.beginPath(),v.moveTo(d.x,d.y+d.len),d.len+=E,d.x=d.x0+Math.sin(d.len*.04+d.ph)*2.2,v.lineTo(d.x,d.y+d.len),v.stroke(),x=!0}u.maskTick=(u.maskTick||0)+f,x&&u.maskTick>.12&&(u.maskTick=0,u.maskTex.needsUpdate=!0)}function po(u,f){let v=f.clone().add(h(o(-.4,.4),o(-.4,.4),o(-.4,.4))).normalize(),x=o(2,6);return{x:u.x,y:u.y,z:u.z,vx:v.x*x,vy:v.y*x,vz:v.z*x,t:0,life:o(.1,.3),drag:3,rise:0,color:()=>[1,.7,.3],alpha:d=>1-d,size:()=>.012}}function lu(u,f){if(!a)for(let v=0;v<f;v++)tt.add({x:u.x,y:u.y,z:u.z,vx:o(-.1,.1),vy:o(.05,.25),vz:o(-.1,.1),t:0,life:o(1.2,2.4),drag:1,rise:.12,color:()=>[.18,.17,.16],alpha:x=>.28*(1-x),size:x=>.05+x*.25})}function mv(u,f,v,x=.76+.0015){if(Be>=oe.instanceMatrix.count)return;let d=new Ft().compose(h(u,x+Be*2e-6,f),new an().setFromEuler(new kn(-Math.PI/2,0,o(0,6.3))),h(v*o(1,1.8),v,1));oe.setMatrixAt(Be++,d),oe.count=Be,oe.instanceMatrix.needsUpdate=!0}function Nf(u){_i(u);let f=(v,x)=>{let d=Math.exp(-(v.drag||0)*x);return v.vx*=d,v.vy*=d,v.vz*=d,v.vy+=(v.rise||0)*x,v.x+=v.vx*x,v.y+=v.vy*x,v.z+=v.vz*x,!0};qe.step(u,f),tt.step(u,f);for(let v=ke.length-1;v>=0;v--){let x=ke[v],d=x.f;x.t+=u;let E=x.t/x.dur;d.paperU.uBurn.value=Math.min(1.2,E*1.12);let{field:I,w:k,h:F}=d.paperField,S=d.paperU.uBurn.value,q=0;for(let Z=0;Z<80;Z++){let se=Math.random()*I.length|0,he=I[se]-S;if(he<0||he>.05)continue;q++;let Se=se%k/k,Ce=Math.floor(se/k)/F,Qe=d.paper.localToWorld(h((Se-.5)*.27,(.5-Ce)*.16,.002));Math.random()<.7&&qe.add({x:Qe.x,y:Qe.y,z:Qe.z,vx:o(-.03,.03),vy:o(.12,.3),vz:o(-.03,.03),t:0,life:o(.35,.8),drag:.5,rise:.25,color:ue=>ue<.3?[1,.78,.4]:ue<.65?[1,.42,.1]:[.6,.12,.03],alpha:ue=>.85*(1-ue),size:ue=>.05*(1-ue*.6)}),Math.random()<.14&&qe.add({x:Qe.x,y:Qe.y,z:Qe.z,vx:o(-.08,.08),vy:o(.2,.5),vz:o(-.08,.08),t:0,life:o(1,2.4),drag:.3,rise:.05,color:()=>[1,.6,.2],alpha:ue=>(1-ue)*o(.5,1),size:()=>.006}),Math.random()<.1&&tt.add({x:Qe.x,y:Qe.y+.05,z:Qe.z,vx:o(-.03,.03),vy:o(.1,.2),vz:o(-.03,.03),t:0,life:o(1.8,3),drag:.4,rise:.06,color:()=>[.1,.09,.08],alpha:ue=>.35*(1-ue),size:ue=>.06+ue*.3})}let ie=d.paper.getWorldPosition(h());x.light&&(x.light.position.set(ie.x,ie.y+.12,ie.z),x.light.intensity=Math.min(4,q*.18)*o(.75,1.25)),S>=1.15&&(x.light&&(x.light.intensity=0,x.light.userData.busy=!1),ke.splice(v,1),d.ash||(d.ash=new fe(new Gn(.13,24),new We({color:789258,roughness:1,transparent:!0,alphaMap:Ue(),polygonOffset:!0,polygonOffsetFactor:-1})),d.ash.rotation.x=-Math.PI/2,d.ash.scale.set(1,.6,1),p.add(d.ash)),d.ash.position.copy(ie).setY(.76+.001),d.ash.visible=!0)}}function cu(u,f,v,x,d){let E=f.clone().sub(u),I=E.length()||1e-4,k=E.clone().divideScalar(I);I=Math.max(Math.abs(v-x)+.01,Math.min(v+x-.005,I));let F=(v*v-x*x+I*I)/(2*I),S=Math.sqrt(Math.max(0,v*v-F*F)),q=d.clone().addScaledVector(k,-d.dot(k)).normalize(),ie=u.clone().addScaledVector(k,F).addScaledVector(q,S),Z=u.clone().addScaledVector(k,I);return{E:ie,H:Z}}function Ji(u,f,v){u.position.copy(f).add(v).multiplyScalar(.5),u.quaternion.setFromUnitVectors(l,v.clone().sub(f).normalize())}function Pc(u,f){let v=u.clone().normalize(),x=new G().crossVectors(v,f).normalize(),d=new G().crossVectors(x,v).normalize();return new an().setFromRotationMatrix(new Ft().makeBasis(v,d,x))}function mo(){if(Y.holder){Y.pos.copy(Y.g.position);let u=h(1,0,0).applyQuaternion(Y.g.quaternion);Y.yaw=Math.atan2(-u.z,u.x)}Y.holder=null}function Uf(u){let f=h(Math.cos(u.angle),0,Math.sin(u.angle));Y.target.set(f.x*.45+o(-.06,.06),.76+.016,f.z*.45+o(-.06,.06)),Y.tyaw=o(0,6.3),Y.dropped=!0}let ri=!1,Gr=u=>(u=Math.max(0,Math.min(1,u)),u*u*(3-2*u)),vi=(u,f,v)=>u.clone().lerp(f,Gr(v));function Ki(u,f){let v=u.clone().normalize(),x=f.clone().addScaledVector(v,-f.dot(v)).normalize(),d=new G().crossVectors(x,v);return new an().setFromRotationMatrix(new Ft().makeBasis(d,x,v))}let Ic=(u,f,v)=>h(Math.sin(f*31+u.seed)+Math.sin(f*17.3+u.seed*2)*.6,Math.sin(f*27+u.seed*3)+Math.sin(f*13.1)*.5,Math.sin(f*35+u.seed*5)).multiplyScalar(v),Vr=()=>{let u=_.quaternion;return{R:h(1,0,0).applyQuaternion(u),U:h(0,1,0).applyQuaternion(u),F:h(0,0,-1).applyQuaternion(u)}},Vs={gasp:["oh\u2014","oh god","no. no no no","wait\u2014","oh no","please\u2014"],plead:["please","not me","i have a family","put it down","please. please.","i don't want to die","it was just a file","mama","i'm sorry","don't","look at me. please"],relief:["oh god. oh god.","(sobbing)","i can't. i can't.","it clicked","(shaking)"],self:["forgive me","come on. come on.","please be empty","(praying)","i'm sorry"]};function Lc(u,f,v=""){if(!u||u.isMe||!L)return;for(u.says=u.says||[];u.says.length>1;)u.says.shift().el.remove();let x=document.createElement("div");x.className="sc3-say"+(v?" "+v:""),x.textContent=f,L.appendChild(x),u.says.push({el:x,t:0})}let Ff=u=>({f0:u.vpitch||(u.vpitch=98+u.seed%1*70),muffled:["officer","plague","gp5","sack","bandage"].includes(u.look),pan:u.pan||0});function go(u,f){window.SFX&&SFX.voice&&!u.isMe&&SFX.voice(f,Ff(u))}function Of(u){u.panic=Math.floor(o(0,3)),u.away=Math.random()<.5?-1:1,u.sobT=o(1.2,2.2),u.pleadT=o(2.4,4),u.noT=.9,u.heave=1,u.act&&Ws(u),go(u,"gasp"),Lc(u,Vs.gasp[Math.random()*Vs.gasp.length|0])}function Bf(u,f){u.fear<.5||u.dead||(u.noT=Math.max(0,(u.noT||0)-f),u.sobT-=f,u.pleadT-=f,u.sobT<=0&&(u.sobT=o(.9,2.1),u.heave=1,Math.random()<.7&&go(u,"sob")),u.pleadT<=0&&(u.pleadT=o(3.2,5.5),u.noT=Math.random()<.5?.8:0,Lc(u,Vs.plead[Math.random()*Vs.plead.length|0]),go(u,Math.random()<.5?"plead":"whimper")))}function zf(u,f,v,x){let d=()=>Ic(u,x+o(0,.001),.0035+u.fear*.003);if(u.isMe&&!ri){let{R:I,U:k,F}=Vr(),S=_.position.clone().addScaledVector(F,.44).addScaledVector(k,-.13+Math.sin(x*2.6)*.006),q=Ki(k.clone().addScaledVector(F,.35),F.clone().negate());return{L:S.clone().addScaledVector(I,-.21).add(d()),R:S.clone().addScaledVector(I,.21).add(d()),qL:q,qR:q}}if(u.panic===1){let I=Ki(l.clone().addScaledVector(f,.2),f);return{L:u.head.localToWorld(h(.045,.04,.1)).add(d()),R:u.head.localToWorld(h(-.045,.04,.1)).add(d()),qL:I,qR:I}}if(u.panic===2)return{L:u.head.localToWorld(h(0,-.005,.105)).add(d()),qL:Ki(v.clone().negate().addScaledVector(l,.3),f),R:u.root.localToWorld(h(-.1,.76+.34,.34)).add(d()),qR:Ki(l.clone().addScaledVector(f,.5),f.clone().negate())};let E=Ki(l.clone().addScaledVector(f,.15),f.clone().negate());return{L:u.root.localToWorld(h(.22,.76+.36,.18)).add(d()),R:u.root.localToWorld(h(-.22,.76+.36,.18)).add(d()),qL:E,qR:E}}function Dc(u,f){let v=u.props;return!v||u.dead||(f==="drink"&&!v.glass&&(f=v.cig?"smoke":null),f==="smoke"&&!v.cig&&(f=v.glass?"drink":null),!f)||(f==="drink"&&v.glassLevel<.15&&v.bottleLevel>.06&&(f="pour"),u.act&&u.act.kind===f)?!1:(u.act&&Ws(u),u.act={kind:f,t:0,then:f==="pour"?"drink":null},!0)}function Ws(u){let f=u.props,v=u.act;if(u.act=null,!!f){v&&v.pourStream&&(v.pourStream.visible=!1);for(let x of["glass","bottle"])if(f[x]){let d=f.spots[f[x].uuid];f[x].position.copy(d),f[x].quaternion.identity(),x==="bottle"&&(f[x].rotation.y=f.byaw||0),f.held=null}}}let Hf=u=>u.habit==="both"?Math.random()<.5?"drink":"smoke":u.habit==="drink"?"drink":"smoke",gs=null;function kf(u,f,v,x,d,E){let I=u.act,k=u.props;I.t+=f;let F=I.t,S=u.isMe&&!ri,q=S?Vr():null,ie=S?_.position.clone().addScaledVector(q.U,-.075).addScaledVector(q.F,.04):u.head.localToWorld(u.mouth.clone()),Z=S?q.F.clone():h(0,0,1).applyQuaternion(u.head.getWorldQuaternion(new an)),se=S?q.R.clone().negate():d.clone().negate(),he=it=>u.root.localToWorld(k.spots[it.uuid].clone()),Se=Ki(x.clone().addScaledVector(se,-.25),se),Ce=h(0,0,1).applyQuaternion(Se),Qe=h(0,1,0).applyQuaternion(Se),ue=Ce.clone().multiplyScalar(.034).addScaledVector(Qe,-.03),de=E.clone(),ve=Se,ye=.15,Le=4;if(I.kind==="drink"||I.kind==="pour"){let it=I.kind==="pour",dt=it?k.bottle:k.glass,At=he(dt),$t=it?.15:.035,qt=At.clone().add(h(0,$t,0)).sub(ue);if(it){let Ut=he(k.glass),sn=Ut.clone().add(h(0,.2,0)).addScaledVector(se,.05).sub(ue);Le=3.5,F<.7?(de=vi(E,qt,F/.7),ye=.2+F):F<1.3?(de=vi(qt,sn,(F-.7)/.6),ye=.85):F<2.4?(de=sn,ye=.85):F<3?(de=vi(sn,qt,(F-2.4)/.6),ye=.85):(de=vi(qt,E,(F-3)/.5),ye=.85-(F-3)*1.4);let fn=F>=.7&&F<3,Pn=F<1.3?0:F<1.6?Gr((F-1.3)/.3)*1.9:F<2.2?1.9:F<2.4?(1-Gr((F-2.2)/.2))*1.9:0;if(fn)if(I.grabbed||(I.grabbed=!0,window.SFX&&SFX.clink&&SFX.clink(.25)),I.hold={m:k.bottle,tilt:Pn,axis:se.clone().cross(l).normalize(),down:-.15},Pn>1.6){I.poured||(I.poured=!0,window.SFX&&SFX.pour&&SFX.pour(.8)),k.glassLevel=Math.min(.85,k.glassLevel+f*.9),k.bottleLevel=Math.max(0,k.bottleLevel-f*.12);let Dt=k.bottle.localToWorld(h(0,.3,0)),Yt=he(k.glass).add(h(0,.04,0));gs||(gs=new fe(new yt(.0022,.0016,1,6),Hs),p.add(gs)),Ji(gs,Dt,Yt),gs.scale.set(1,Dt.distanceTo(Yt),1),gs.visible=!0,I.pourStream=gs}else I.pourStream&&(I.pourStream.visible=!1);else I.hold=null,I.grabbed&&!I.down&&(I.down=!0,Ws(u),u.act=I,window.SFX&&SFX.glassDown&&SFX.glassDown(.5))}else{let Ut=ie.clone().addScaledVector(Z,S?.07:.045).add(h(0,-.035,0)).sub(ue);Le=3.7,F<.7?(de=vi(E,qt,F/.7),ye=.2+F):F<1.5?(de=vi(qt,Ut,(F-.7)/.8),ye=.8):F<2.6?(de=Ut,ye=.8):F<3.2?(de=vi(Ut,qt,(F-2.6)/.6),ye=.8):(de=vi(qt,E,(F-3.2)/.5),ye=.8-(F-3.2)*1.4),I.tilt=F<1.4?0:F<1.9?Gr((F-1.4)/.5):F<2.4?1:F<2.8?1-Gr((F-2.4)/.4):0,F>=.7&&F<3.2?(I.grabbed||(I.grabbed=!0,window.SFX&&SFX.clink&&SFX.clink(.2)),I.hold={m:k.glass,tilt:I.tilt*1.5,axis:se.clone().cross(l).normalize().negate(),down:-.03},I.tilt>.9&&!I.gulped&&(I.gulped=!0,k.glassLevel=0,window.SFX&&SFX.gulp&&SFX.gulp(S?.7:.35))):(I.hold=null,I.grabbed&&!I.down&&(I.down=!0,Ws(u),u.act=I,window.SFX&&SFX.glassDown&&SFX.glassDown(S?.8:.45)))}}else if(I.kind==="smoke"){let it=ie.clone().addScaledVector(Z,S?.075:.1).add(h(0,-.01,0)),dt=ie.clone().sub(it).normalize(),At=Ki(dt,l);if(Le=4.8,F<.9?(de=vi(E,it,F/.9),ve=At):F<2.2?(de=it,ve=At,k.cig.userData.glow=1,I.drag||(I.drag=!0,window.SFX&&SFX.drag&&SFX.drag(S?.6:.25))):F<3?(de=vi(it,E,(F-2.2)/.8),ve=At):ve=null,F>2.6&&F<4.4&&!a&&(I.puffT=(I.puffT||0)-f,I.puffT<=0)){I.puffT=.035,I.exhaled||(I.exhaled=!0,window.SFX&&SFX.exhale&&SFX.exhale(S?.5:.2));let $t=(F-2.6)/1.8,qt=Z.clone().add(h(0,S?-.15:.1,0)).normalize(),Ut=S?_.position.clone().addScaledVector(q.F,.12).addScaledVector(q.U,-.06):ie;tt.add({x:Ut.x,y:Ut.y,z:Ut.z,vx:qt.x*o(.12,.3)*(1-$t)+o(-.02,.02),vy:qt.y*.2+o(0,.04),vz:qt.z*o(.12,.3)*(1-$t)+o(-.02,.02),t:0,life:o(2,3.4),drag:.9,rise:.03,color:()=>[.5,.5,.52],alpha:sn=>.16*Math.min(1,sn*5)*(1-sn),size:sn=>.02+sn*.14})}ye=.3}return I.t>=Le&&(Ws(u),I.then&&Dc(u,I.then)),{pos:de,q:ve,curl:ye,tilt:I.tilt||0}}function Gf(u,f,v){let x=u.props;if(x){if(x.glassLiq){let d=.05*x.glassLevel;x.glassLiq.visible=x.glassLevel>.02,x.glassLiq.scale.y=Math.max(1e-4,d),x.glassLiq.position.y=.011+d/2;let E=.18*x.bottleLevel;x.bottleLiq.visible=x.bottleLevel>.01,x.bottleLiq.scale.y=Math.max(1e-4,E),x.bottleLiq.position.y=.007+E/2}if(x.cig){let d=x.cig.userData;if(x.cig.visible=u.op>.3,d.glow=Math.max(0,d.glow-f*1.2),d.ember.material.color.setRGB(1.1+d.glow*2.8+Math.sin(v*5+u.seed)*.2,.28+d.glow*.5,.05),d.puff-=f,d.puff<=0&&!a&&u.op>.3){d.puff=u.dead?.45:.2;let E=x.cig.localToWorld(d.tip.clone());tt.add({x:E.x,y:E.y,z:E.z,vx:o(-.006,.006),vy:o(.03,.06),vz:o(-.006,.006),t:0,life:o(2.4,3.8),drag:.25,rise:.012,color:()=>[.5,.5,.53],alpha:I=>.12*Math.min(1,I*6)*(1-I),size:I=>.004+I*.06})}}}}function Vf(u){if(!C)return;let f=performance.now()/1e3,v=ks(),x=v?B.get(v):null,d=C.aimId?B.get(C.aimId):null,E=C.phase,I=E==="turn"||E==="suspense";if(Y.holder&&Y.holder!==x&&!Y.holder.dead&&mo(),!x&&!Y.holder&&!Y.dropped&&(Y.target.set(0,.76+.016,0),Y.tyaw=.4),x&&Y.holder!==x&&!x.dead){let S=h(Math.cos(x.angle),0,Math.sin(x.angle));Y.target.set(S.x*.6-S.z*.1,.76+.016,S.z*.6+S.x*.1),Y.tyaw=-x.angle+Math.PI,Y.dropped=!1}for(let S of B.values()){S.angle+=(S.tangle-S.angle)*(1-Math.exp(-4*u)),S.root.position.set(Math.cos(S.angle)*1.12,0,Math.sin(S.angle)*1.12),S.root.lookAt(0,0,0);let q=S===x,ie=I&&d===S&&x&&x!==S,Z=!!ie&&!S.dead;Z&&!S.wasTargeted&&Of(S),!Z&&S.wasTargeted&&!S.dead&&E==="aftermath"&&(S.relief=2.4,Math.random()<.8&&(go(S,"relief"),Lc(S,Vs.relief[Math.random()*Vs.relief.length|0],"soft"))),S.wasTargeted=Z,S.fear=c(S.fear||0,Z?1:0,Z?6:1.4,u),S.relief=Math.max(0,(S.relief||0)-u),S.heave=Math.max(0,(S.heave||0)-u*3.2),Bf(S,u),S.holdRamp&&(S.hold=c(S.hold,S.holdTarget,S.holdTarget>S.hold?1e3/S.holdRamp*1.6:12,u)),S.breath+=u*Math.PI*2*(.22+ne*.5+(q?.25:0));let se=Math.sin(S.breath),he=.24+se*.014,Se=.4,Ce=0,Qe=0,ue=V&&B.get(V)&&!S.isMe?_.position.clone():null,de;if(S.isMe&&ri?de=_.position.clone():ie?de=x.isMe?ue||_.position.clone():x.headWorld():q?de=d&&d!==S?d.headWorld():ue:x&&d&&d!==x&&I?de=d.isMe?ue:d.headWorld():x&&!x.isMe?de=ue?ue.lerp(x.headWorld(),.55):x.headWorld():de=ue||(x?x.headWorld():Y.g.position),de){let bt=S.root.worldToLocal(de.clone());Qe=Math.max(-1.1,Math.min(1.1,Math.atan2(bt.x,bt.z))),Ce=Qe*.25}if(!S.dead&&!a&&(Qe+=Math.sin(f*.41+S.seed)*.07,Se+=Math.sin(f*.27+S.seed*1.7)*.035,q||(he+=Math.sin(f*1.5+S.seed)*.045*ne)),S.dead?(he=.92,Se=1.15,Ce=S.yaw,Qe=0):q&&(!d||d===S)&&E!=="aftermath"?(Se=.02+S.hold*.05,he=.26):q?(Se=.05,he=.1):ie&&(Se=0,he=.05),!S.dead&&S.fear>.01&&(he+=(-.13-he)*S.fear,Qe+=S.away*.55*S.fear+(S.noT>0?Math.sin(f*11)*.3*S.fear:0),Se+=((S.panic===1?.5:S.panic===2?.2:-.1)-Se)*S.fear),!S.dead&&S.relief>0){let bt=Math.min(1,S.relief);Se+=.4*bt,he+=.16*bt}if(S.act&&S.act.tilt&&(Se-=S.act.tilt*.6),S.isMe&&ri&&!S.dead&&(Se=.1+Math.sin(f*.3)*.03,he=.14+se*.01),S.lean=c(S.lean,he,S.dead?3.2:4,u),S.yaw=c(S.yaw,Ce,3,u),S.headP=c(S.headP,Se,4,u),S.headY=c(S.headY,Qe*.75,4,u),S.snapV=S.snapV||h(),S.snapV.addScaledVector(S.snap,-140*u).multiplyScalar(Math.exp(-9*u)),S.snap.addScaledVector(S.snapV,u),!S.dead&&!a&&Math.random()<u*(.03+ne*.35)&&S.snapV.add(h(o(-.6,.6),o(-.3,.3),o(-.6,.6))),S.dead){S.deadT+=u;for(let bt of[2.3,3.9])S.deadT-u<bt&&S.deadT>=bt&&!a&&(S.snapV.add(h(o(-1,1),.4,o(-1,1))),S.twitch=.18)}if(S.twitch=Math.max(0,(S.twitch||0)-u),S.dead&&!S.thud&&S.lean>.86&&(S.thud=!0,window.SFX&&SFX.thud&&SFX.thud(),S.poolAt=S.headWorld(),S.runT=0,S.pulseT=0,S.beats=0,S.runDir=h(S.poolAt.x,0,S.poolAt.z).normalize(),gn(S),!a))for(let bt=0;bt<110;bt++){let Zt=o(0,Math.PI*2),Un=o(.25,1.3);Ae.push({x:S.poolAt.x,y:.76+.03,z:S.poolAt.z,vx:Math.cos(Zt)*Un,vy:o(.4,1.4),vz:Math.sin(Zt)*Un,t:0,r:o(.002,.006)})}S.dead&&S.thud&&(S.poolR=Math.min(1,S.poolR+u/3.5),Pi(S,u),Ot(S,u)),S.dead&&S.maskDrips&&si(S,u),S.dead&&dn(S,u),Wn(S,u);let ve=a?0:(q?S.hold*.006+(E==="suspense"?.004:0):0)+S.fear*.009+(S.haunted>0?.01:0);S.haunted=Math.max(0,(S.haunted||0)-u),S.torso.rotation.set(S.lean+S.snap.y*.3,S.yaw,S.dead?.22:Math.sin(S.breath*.5)*.01);let ye=Ic(S,f,ve);S.torso.position.set(ye.x,.5+se*.003+S.heave*.012,-.05+ye.z);let Le=S.root.worldToLocal(S.root.position.clone().add(S.snap)).sub(S.root.worldToLocal(S.root.position.clone()));S.head.rotation.set(S.headP+Le.z*1.2,S.headY-Le.x*1.2,S.dead?.3:.08),S.root.updateMatrixWorld(!0),S.animate(u,f),S.shut=Math.max(0,S.shut-u);let it=q&&E==="suspense"&&(!d||d===S)||S.shut>0;S.wide=c(S.wide,ie?1:0,6,u);let dt=de?S.head.worldToLocal(de.clone()):h(0,-.4,1);for(let bt of S.pupils){let Zt=dt.clone().sub(bt.base).normalize();bt.m.position.copy(bt.base).add(h(Zt.x*.006,Zt.y*.004,0)),bt.m.visible=!S.dead&&!it,bt.m.scale.setScalar(1-S.wide*.4)}S.eyeball&&(de&&S.eyeball.lookAt(de),S.eyeball.rotateY(-Math.PI/2),S.eyeball.visible=!it||S.dead);let At=se*.004+S.fear*.016+S.heave*.02,$t=S.worldOf(h(-.165,.425+At,.03)),qt=S.worldOf(h(.165,.425+At,.03)),Ut=h(0,0,1).applyQuaternion(S.root.quaternion),sn=h(-1,0,0).applyQuaternion(S.root.quaternion),fn=S.isMe&&!ri,Pn=bt=>S.root.localToWorld(h(bt*(S.isMe?.2:.15),.76+.02,S.isMe?.56:.42)),Dt=S.arms[0],Yt=S.arms[1],ai=Pn(-1),Xr=Ut.clone(),qr=l.clone(),qs=Y.holder===S,Yr=q&&(!d||d===S)&&E!=="aftermath"&&!S.dead;if(S.dead)ai=S.root.localToWorld(h(-.3+(S.twitch>0?.04:0),.76+.02+(S.twitch>0?.03:0),.55));else if(q&&!qs)ai=Y.g.position.clone().add(h(0,.03,0));else if(q&&E==="aftermath")ai=Pn(-1).add(h(0,.04,0)),Xr=Ut.clone();else if(Yr){let bt,Zt;if(fn){let{R:Un,U:xs,F:_o}=Vr();bt=_.position.clone().addScaledVector(xs,-.08).addScaledVector(_o,.03),Zt=_o.clone().multiplyScalar(-.8).addScaledVector(xs,.55).addScaledVector(Un,.04).normalize()}else bt=S.head.localToWorld(S.mouth.clone()),Zt=Ut.clone().multiplyScalar(-.84).addScaledVector(sn,-.42).addScaledVector(l,.3).normalize();Xr=Zt,qr=l.clone().addScaledVector(Zt,-l.dot(Zt)).normalize(),ai=bt.clone().addScaledVector(Zt,-.21).addScaledVector(qr,-.066)}else if(q){let bt=d.headWorld();if(fn){let{R:Zt,U:Un,F:xs}=Vr();ai=_.position.clone().addScaledVector(xs,.48).addScaledVector(Zt,.15).addScaledVector(Un,-.11),Xr=bt.clone().sub(ai.clone().addScaledVector(Un,.066)).normalize(),qr=Un.clone()}else{let Zt=bt.clone().sub($t),Un=Zt.length();Zt.normalize(),Xr=Zt,qr=l.clone(),ai=$t.clone().addScaledVector(Zt,Math.min(.31+.29-.07,Math.max(.22,Un-.56)))}}qs&&S.hold>0&&!a&&ai.add(Ic(S,f,S.hold*.004));let In=S.fear>.04&&!S.dead&&!q?zf(S,Ut,sn,f):null;In&&(ai=In.R),Dt.init||(Dt.hand.copy(ai),Dt.init=!0);let Jf=q&&!qs?7:In?9:6.5;g(Dt.hand,ai,Jf,u),S.gunAxis.lerp(Xr,1-Math.exp(-9*u)).normalize(),S.gunUp=(S.gunUp||l.clone()).lerp(qr,1-Math.exp(-9*u)).normalize();let Kf=l.clone().multiplyScalar(-1).addScaledVector(sn,.7).addScaledVector(Ut,-.4),xu=fn?_.position.clone().add(h(0,-.3,0)).addScaledVector(sn,.24).addScaledVector(Ut,-.1):$t,Hn=cu(xu,Dt.hand,.31,.29,Kf);if(Ji(Dt.up,xu,Hn.E),Ji(Dt.fo,Hn.E,Hn.E.clone().lerp(Hn.H,.88)),Dt.elbowBall.position.copy(Hn.E),fn&&qs&&!Yr){let{R:bt,U:Zt}=Vr(),Un=Hn.H.clone().addScaledVector(S.gunAxis,-.3).addScaledVector(Zt,-.34).addScaledVector(bt,.13);Ji(Dt.fo,Un,Un.clone().lerp(Hn.H,.9))}Dt.flat.visible=!qs,Dt.flat.position.copy(Hn.H),Dt.flat.quaternion.copy(Pc(Hn.H.clone().sub(Hn.E).setY(0).lengthSq()>1e-6?Hn.H.clone().sub(Hn.E).setY(0):Ut,l)),Dt.flat.rotateY(Math.PI/2),Dt.qk=c(Dt.qk||0,In?1:0,8,u),In&&(Dt.lastQ=In.qR),Dt.qk>.001&&Dt.lastQ&&Dt.flat.quaternion.slerp(Dt.lastQ,Math.min(1,Dt.qk)),Dt.H=Hn.H,q&&!qs&&!S.dead&&Hn.H.distanceTo(Y.g.position)<.07&&Y.g.position.distanceTo(Y.target)<.03&&(Y.holder=S,window.SFX&&SFX.clack&&SFX.clack());let Nc=!S.dead&&!In&&!(q&&(E!=="turn"||S.hold>.05))&&S.op>.5;S.act&&!Nc&&Ws(S),!S.isMe&&Nc&&S.habit!=="none"&&S.props&&(S.nextAct=(S.nextAct===void 0?o(2,9):S.nextAct)-u*(1+ne*1.5),!S.act&&S.nextAct<=0&&(S.nextAct=o(8,18),Dc(S,Hf(S))));let xo=!!(S.props&&S.props.cig)&&!S.dead,_u=S.dead?S.root.localToWorld(h(.3,.76+.02,.52)):Yr?S.root.localToWorld(h(S.isMe?.22:.17,.76+.03,S.isMe?.5:.37)):xo&&!fn?S.root.localToWorld(h(.17,.76+.1,.4)):Pn(1),oi=S.act&&Nc?kf(S,u,f,Ut,sn,_u):null,vu=In?In.L:oi?oi.pos:_u;Yt.init||(Yt.hand.copy(vu),Yt.init=!0),g(Yt.hand,vu,oi?14:In?9:5,u);let yu=fn?_.position.clone().add(h(0,-.3,0)).addScaledVector(sn,-.24).addScaledVector(Ut,-.1):qt,li=cu(yu,Yt.hand,.31,.29,l.clone().multiplyScalar(-1).addScaledVector(sn,-.7).addScaledVector(Ut,-.4));Ji(Yt.up,yu,li.E),Ji(Yt.fo,li.E,li.E.clone().lerp(li.H,.88)),Yt.elbowBall.position.copy(li.E),Yt.flat.position.copy(li.H),Yt.flat.quaternion.copy(Pc(li.H.clone().sub(li.E).setY(0).lengthSq()>1e-6?li.H.clone().sub(li.E).setY(0):Ut,l)),Yt.flat.rotateY(Math.PI/2);let Uc=In?In.qL:oi&&oi.q?oi.q:xo&&!Yr&&!fn?Ki(l.clone().multiplyScalar(.75).addScaledVector(Ut,.6),Ut.clone().multiplyScalar(-.7).addScaledVector(l,.7)):null;if(Yt.qk=c(Yt.qk||0,Uc?1:0,oi?12:8,u),Uc&&(Yt.lastQ=Uc),Yt.qk>.001&&Yt.lastQ&&Yt.flat.quaternion.slerp(Yt.lastQ,Math.min(1,Yt.qk)),S.act&&S.act.hold){let bt=S.act.hold,Zt=Yt.flat.quaternion,Un=li.H.clone().addScaledVector(h(0,0,1).applyQuaternion(Zt),.034).addScaledVector(h(0,1,0).applyQuaternion(Zt),-.03),xs=new an().setFromAxisAngle(bt.axis.clone().normalize(),bt.tilt),_o=Un.add(h(0,bt.down,0).applyQuaternion(xs));bt.m.position.copy(S.root.worldToLocal(_o)),bt.m.quaternion.copy(S.root.quaternion.clone().invert().multiply(xs))}let Fc=!S.isMe||ri;if(S.bodyShown!==Fc){for(let bt of S.bodyParts)bt.visible=Fc;S.bodyShown=Fc}for(let bt of S.arms)bt.up.visible=bt.elbowBall.visible=S.op>.3&&!fn,bt.fo.visible=S.op>.3;let Mu=S.dead?0:Math.min(1,ne*1.3)*(.6+.4*Math.sin(f*.7+S.seed));if(Dt.curl=c(Dt.curl,S.dead?.4:In?.05:0,6,u),_e(Dt.flat,Dt.curl,q||In?0:Mu,f,S.seed),Yt.curl=c(Yt.curl,oi?oi.curl:In?.05:Yr||q&&E==="suspense"?1:S.dead?.4:xo?.35:0,oi?12:6,u),_e(Yt.flat,Yt.curl,q||In||oi||xo?0:Mu,f,S.seed+1.3),Gf(S,u,f),S.paper){let bt=h(Math.cos(S.angle),0,Math.sin(S.angle)),Zt=S.isMe?.3:.47;S.paper.position.set(bt.x*Zt,.76+.0025,bt.z*Zt),S.paper.rotation.set(-Math.PI/2,0,Math.PI/2-S.angle+.06)}S.op=c(S.op,S.gone&&!S.dead?.2:1,3,u)}Y.flashT=Math.max(0,Y.flashT-u*11),Y.flash.material.opacity=Y.flashT,Y.flash.material.rotation=o(0,6.3),Y.flashLight.intensity=Y.flashT*30;let k=Y.holder;if(Y.fist.visible=!!k,k&&Y.fistMat!==k.handMat&&(Y.fist.traverse(S=>{S.isMesh&&(S.material=k.handMat)}),Y.fistMat=k.handMat),k){let S=k.arms[0].H||k.arms[0].hand,q=Pc(k.gunAxis,k.gunUp||l),ie=h(-.02,-.032,0).applyQuaternion(q);Y.g.position.copy(S).sub(ie),Y.g.quaternion.copy(q),Y.hammerVal=k.hold}else{g(Y.g.position,Y.target,4.5,u),Y.yaw+=Math.atan2(Math.sin(Y.tyaw-Y.yaw),Math.cos(Y.tyaw-Y.yaw))*(1-Math.exp(-4*u));let S=new an().setFromEuler(new kn(Math.PI/2,0,0));Y.g.quaternion.copy(new an().setFromAxisAngle(l,Y.yaw).multiply(S)),Y.hammerVal=c(Y.hammerVal,0,10,u)}Y.hammer.rotation.z=Y.hammerVal*.9;let F=k&&d&&d!==k&&I;if(Y.laser.visible=Y.dot.visible=!!F,F){let S=Gs(),q=d.isMe?_.position.clone():d.headWorld();if(d.isMe){let ie=q.clone().sub(S);q=S.clone().addScaledVector(ie.normalize(),Math.max(.05,S.distanceTo(_.position)-.35)),Y.dot.visible=!1}Ji(Y.laser,S,q),Y.laser.scale.set(1,S.distanceTo(q),1),Y.dot.position.copy(q).add(h(o(-1,1),o(-1,1),o(-1,1)).multiplyScalar(k.hold*.006))}Nf(u)}let Wr=null,Xs=null;function Wf(u){if(Wr){_.position.copy(Wr.pos),_.lookAt(Wr.look),_.fov=Wr.fov||30,_.updateProjectionMatrix();return}let f=V&&B.get(V),v=ks()?B.get(ks()):null,x,d;if(Xs||(Xs=new Gi(16769728,0,2.2,1.6),p.add(Xs)),Xs.intensity=c(Xs.intensity,f&&ri?1.6:0,4,u),f&&ri){let S=f.headWorld(),q=h(Math.cos(f.angle),0,Math.sin(f.angle));x=S.clone().addScaledVector(q,-.95).add(h(0,-.02,0)),d=S.clone().add(h(0,-.13,0)),Xs.position.copy(S).addScaledVector(q,-.55).add(h(.25,.1,0))}else if(f){x=f.headWorld().clone();let q=h(Math.cos(f.angle),0,Math.sin(f.angle));d=h(0,.9,0).addScaledVector(q,-.3);let ie=C&&C.aimId?B.get(C.aimId):null,Z=v===f?ie&&ie!==f?ie.headWorld():null:v?v.headWorld():null;Z&&d.lerp(Z,.45),v===f&&(!ie||ie===f)&&C&&(C.phase==="turn"||C.phase==="suspense")&&d.lerp(x.clone().addScaledVector(q,-.4).add(h(0,-.3,0)),.6)}else x=h(0,1.85,2.45),d=h(0,.76,0);$.look=$.look?g($.look,d,3,u):d.clone(),$.pos=$.pos?g($.pos,x,6,u):x.clone(),_.position.copy($.pos),_.lookAt($.look),$.yaw=c($.yaw,$.mx*.08,4,u),$.pitch=c($.pitch,$.my*.05,4,u),_.rotateY(-$.yaw),_.rotateX(-$.pitch),$.tilt=c($.tilt||0,f&&f.act&&!ri&&f.act.tilt||0,7,u),$.tilt>.001&&_.rotateX($.tilt*.3);let E=performance.now()/1e3,I=C&&f&&C.aimId===V&&C.turnId!==V&&(C.phase==="turn"||C.phase==="suspense"),k=(I?.6:0)+(f&&f.hold)*.5+(C&&C.phase==="suspense"&&(C.turnId===V||I)?.5:0);if(!a){_.position.y+=Math.sin(E*(1.3+ne*2))*.004;let S=te*.03+k*.003;_.rotateZ(o(-S,S)),_.rotateX(o(-S,S)*.6)}if(te=Math.max(0,te-u*1.8),$.deadT>=0&&f){$.deadT+=u;let S=Math.min(1,$.deadT/1.1),q=S*S*(3-2*S);_.position.y-=q*.36,_.position.addScaledVector(h(-Math.cos(f.angle),0,-Math.sin(f.angle)),q*.28),_.rotateZ(q*1.25),_.rotateX(-q*.5)}let F=ri&&f?40:55-(f?f.hold*6:0)-(I?4:0);_.fov=c(_.fov,F,5,u),_.updateProjectionMatrix()}function hu(){if(C)for(let u of B.values()){let f=u.p;if(!f)continue;let v=O.labels&&O.labels[f.id]||{},x=[f.id===C.hostId?"host":"",f.id===V?"you":""].filter(Boolean).join(" \xB7 ");u.label.querySelector("b").textContent=f.name.toUpperCase()+(x?`  ${x}`:""),u.label.querySelector("span").textContent=v.state||"",u.label.classList.toggle("turn",!!v.turn),u.label.classList.toggle("dead",f.fate==="shot"),u.label.querySelector("i").style.display=v.turn&&C.phase==="turn"?"":"none",O.canAim&&f.alive&&(f.id!==V||C.aimId!==V)?u.label.dataset.aimable="1":delete u.label.dataset.aimable,kr(u)}}function Xf(u=0){let f=w.clientWidth,v=w.clientHeight;for(let x of B.values()){if(x.says&&x.says.length){let k=x.headWorld().add(h(0,.12,0)).project(_);x.says.forEach((F,S)=>{if(F.t+=u,F.t>3.2){F.el.remove(),F.dead=!0;return}F.el.style.display=k.z<1&&k.z>-1?"":"none",F.el.style.opacity=String(Math.min(1,F.t*5)*Math.min(1,(3.2-F.t)*1.6)),F.el.style.transform=`translate(${((k.x+1)/2*f).toFixed(1)}px, ${((1-k.y)/2*v-(x.says.length-1-S)*22).toFixed(1)}px) translate(-50%, -100%)`}),x.says=x.says.filter(F=>!F.dead)}if(x.isMe){x.label.style.display="none";continue}let d=x.headWorld().add(h(0,.27,0)).project(_),E=d.z<1&&d.z>-1;x.pan=Math.max(-1,Math.min(1,d.x*(d.z<1?1:-1))),x.label.style.display=E?"":"none",x.label.style.transform=`translate(${((d.x+1)/2*f).toFixed(1)}px, ${((1-d.y)/2*v).toFixed(1)}px) translate(-50%, -100%)`;let I=x.label.querySelector("em");I&&H!==null&&C&&C.turnId===x.id&&(I.style.transform=`scaleX(${H})`)}}function uu(u){let f=w.getBoundingClientRect(),v=u.clone().project(_);return{x:f.left+(v.x+1)/2*f.width,y:f.top+(1-v.y)/2*f.height}}function qf(u){let f=B.get(u);if(!f||!w)return null;if(f.isMe){let v=w.getBoundingClientRect();return{x:v.left+v.width/2,y:v.bottom-40}}return uu(f.headWorld().add(h(0,.33,0)))}function Yf(u){let f=B.get(u);if(!f||!w)return null;let v=h(Math.cos(f.angle),0,Math.sin(f.angle)),x=f.isMe?.3:.47;return uu(h(v.x*x,.76,v.z*x))}let Zf={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.03},uVig:{value:.25},uAb:{value:0},uRed:{value:0},tLens:{value:null},uLens:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse, tLens; uniform float uTime, uGrain, uVig, uAb, uRed, uLens; varying vec2 vUv;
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
      }`},du=performance.now();function fu(u){requestAnimationFrame(fu);let f=Math.min(.1,(u-du)/1e3);if(du=u,!w||!w.offsetParent)return;Vf(f),Wf(f),Q.vx+=(-9.8/1.95*Q.x-.35*Q.vx)*f,Q.vz+=(-9.8/1.95*Q.z-.35*Q.vz)*f,Q.x+=Q.vx*f,Q.z+=Q.vz*f,P.rotation.set(Q.x,0,Q.z),be=Math.max(0,be-f*2.5),!a&&ne>.45&&Math.random()<f*.6&&(be=.4);let v=be>0&&Math.random()<.5?.25:1;U.intensity=9*v,ot&&(ot.material.uniforms.uOp.value=.06*v),Ze&&Ze.step(f,E=>{E.ph+=f*.4,E.x+=Math.sin(E.ph*1.3)*f*.01,E.z+=Math.cos(E.ph*.9)*f*.01,E.y+=Math.sin(E.ph*.7)*f*.006+Q.vx*f*.02;let I=.08+(2.05-E.y)*.78,k=Math.hypot(E.x,E.z);return E.lit=Math.max(0,1-k/Math.max(.05,I))*v,!0}),D.color.setRGB(4*v,3.1*v,2*v),ae=Math.max(0,ae-f*1.5);let x=V&&B.get(V),d=C&&x&&C.aimId===V&&C.turnId!==V&&(C.phase==="turn"||C.phase==="suspense");M.uniforms.uTime.value=u/1e3,M.uniforms.uAb.value=ae*1.2+(x?x.hold*.3:0),M.uniforms.uLens.value=$.deadT>=0&&Tt?Math.min(1,$.deadT*10):0,M.uniforms.uLens.value>0&&ln(f),M.uniforms.uRed.value=c(M.uniforms.uRed.value,d?.35:x&&x.dead?.6:0,3,f),M.uniforms.uVig.value=.25+ne*.35+(x?x.hold*.4:0),y.strength=.28+Y.flashT*1.4,A.render(),Xf(f)}function pu(){let u=Math.max(1,w.clientWidth),f=Math.max(1,w.clientHeight);m.setSize(u,f,!1),A.setSize(u,f),_.aspect=u/f,_.updateProjectionMatrix();let v=f/(2*Math.tan(gc.degToRad(_.fov)/2));for(let x of[Me,qe,tt])x.mat.uniforms.uScale.value=v}function $f(u){w=u,m=new vc({antialias:!0,powerPreference:"high-performance"}),m.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),m.shadowMap.enabled=!0,m.shadowMap.type=Ns,m.toneMapping=Fs,m.toneMappingExposure=.85,m.domElement.className="sc3-canvas",w.appendChild(m.domElement),L=document.createElement("div"),L.className="sc3-labels",w.appendChild(L),p=new ws;let f=new Dr(m);p.environment=f.fromScene(new wc,.04).texture,p.environmentIntensity=.12,_=new Rn(55,1,.03,30),_.position.set(0,1.2,1.4),Vt(),Y=ze();let v=Ye([[0,"rgba(255,255,255,1)"],[.45,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]),x=Ye([[0,"rgba(255,255,255,1)"],[.7,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]]);Me=new Mt(1400,!1,x),tt=new Mt(900,!1,v),qe=new Mt(1200,!0,v),oe=new Hi(new Gn(1,14),new We({color:4719115,roughness:.2,transparent:!0,alphaMap:Ue(),metalness:.05,polygonOffset:!0,polygonOffsetFactor:-2}),900),oe.count=0,oe.frustumCulled=!1,p.add(oe);for(let d=0;d<2;d++){let E=new Gi(16747056,0,3.5,2);E.userData.busy=!1,p.add(E),ht.push(E)}Ge=new Hi(new Jt(1,10,8),new We({color:721e4,roughness:.1,metalness:0,envMapIntensity:1.2}),1400),Ge.count=0,Ge.frustumCulled=!1,p.add(Ge);for(let d=0;d<4;d++){let E=new Hi(new wi(1,1),new We({color:5243660,roughness:.1,metalness:0,envMapIntensity:1.2,transparent:!0,alphaMap:Xt(),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),400);E.count=0,E.frustumCulled=!1,p.add(E),et.push(E)}Ze=new Mt(420,!0,v);for(let d=0;d<420;d++){let E=o(0,Math.PI*2),I=Math.sqrt(Math.random())*.95;Ze.add({x:Math.cos(E)*I,y:o(.85,2.05),z:Math.sin(E)*I,vx:0,vy:0,vz:0,t:0,life:1e9,ph:o(0,6.3),lit:0,sz:o(.004,.009),color:()=>[1,.85,.65],alpha(){return .5*this.lit*(.6+.4*Math.sin(this.ph*3))},size(){return this.sz}})}A=new bc(m),A.addPass(new Ec(p,_)),y=new Or(new xe(256,256),.28,.5,.92),A.addPass(y),M=new Fr(Zf),A.addPass(M),A.addPass(new Tc),new ResizeObserver(pu).observe(w),pu(),w.addEventListener("pointermove",d=>{let E=w.getBoundingClientRect();$.mx=((d.clientX-E.left)/E.width-.5)*2,$.my=((d.clientY-E.top)/E.height-.5)*2,w.style.cursor=gu(d)?"crosshair":""}),w.addEventListener("pointerleave",()=>{$.mx=$.my=0}),w.addEventListener("click",d=>{let E=gu(d);E&&E.label.click()}),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{for(let d of B.values())d.paperInfo=null;hu()}),requestAnimationFrame(fu)}let mu=new Ba;function gu(u){if(!O.canAim)return null;let f=w.getBoundingClientRect();mu.setFromCamera(new xe((u.clientX-f.left)/f.width*2-1,-((u.clientY-f.top)/f.height)*2+1),_);let v=null,x=1e9;for(let d of B.values()){if(!d.p||!d.p.alive||d.isMe||!d.label.dataset.aimable)continue;let E=d.headWorld().add(h(0,-.2,0)),I=mu.ray.distanceToPoint(E);I<.3&&I<x&&(x=I,v=d)}return v}return{mount:$f,sync:ho,renderPlates:hu,holdAnim:fo,holdProgress:Ac,pull:Rc,click:Cc,bang:W,burn:ee,reset:He,haunt:Ke,anchor:qf,paperRect:Yf,act:(u,f)=>{let v=B.get(u);return!v||v.dead||v.fear>.1?!1:Dc(v,f)},habit:u=>{let f=B.get(u);return f?f.habit:null},mirror:u=>{ri=!!u},looks:()=>st.slice(),burnAlone:(...u)=>Df.burnAlone(...u),mood:u=>{ne=u},timer:u=>{H=u},is3D:!0,deathDelay:1500,debugCam:u=>{Wr=u?{pos:h(...u.pos),look:h(...u.look),fov:u.fov}:null},heads:()=>[...B.values()].map(u=>({id:u.id,look:u.look,head:u.headWorld().toArray().map(f=>+f.toFixed(3)),out:[Math.cos(u.angle),0,Math.sin(u.angle)]})),pools:()=>[...B.values()].map(u=>({id:u.id,dead:u.dead,thud:!!u.thud,lobes:!!u.poolLobes,parts:u.poolParts.map(f=>[f.visible,+f.scale.x.toFixed(3),f.position.toArray().map(v=>+v.toFixed(2))]),soak:u.soakOn,lean:+u.lean.toFixed(2)})),debug:()=>({holder:Y.holder&&Y.holder.id,gun:Y.g.position.toArray().map(u=>+u.toFixed(3)),target:Y.target.toArray().map(u=>+u.toFixed(3)),hands:[...B.values()].map(u=>({id:u.id,H:u.arms[0].H?u.arms[0].H.toArray().map(f=>+f.toFixed(3)):null,hand:u.arms[0].hand.toArray().map(f=>+f.toFixed(3))}))})}}})();
