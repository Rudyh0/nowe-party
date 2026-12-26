import{a as Tf,b as Uo,c as Do,d as Wa,g as _c}from"./chunk-34SVPEU5.js";var oe={};Tf(oe,{AdditiveBlending:()=>dn,BackSide:()=>ei,BatchedMesh:()=>Xp,Box3:()=>mi,BoxGeometry:()=>Dr,BufferAttribute:()=>Bt,BufferGeometry:()=>Mt,CanvasTexture:()=>Th,CapsuleGeometry:()=>Eh,CatmullRomCurve3:()=>Bu,CircleGeometry:()=>wh,Color:()=>$e,ConeGeometry:()=>Yp,CubeCamera:()=>co,CustomBlending:()=>Zs,CylinderGeometry:()=>Tn,DataTexture:()=>pr,DataUtils:()=>Zm,DepthTexture:()=>$r,DirectionalLight:()=>Xm,DoubleSide:()=>Ei,DynamicDrawUsage:()=>xh,EdgesGeometry:()=>Jp,Euler:()=>Ri,ExtrudeGeometry:()=>Ih,Float32BufferAttribute:()=>Qe,Fog:()=>bp,FrontSide:()=>mr,Frustum:()=>Zr,Group:()=>Ir,HalfFloatType:()=>zi,HemisphereLight:()=>Hm,IcosahedronGeometry:()=>Rm,InstancedBufferAttribute:()=>qs,InstancedBufferGeometry:()=>ld,InstancedMesh:()=>bu,LatheGeometry:()=>so,Line:()=>Ru,LineBasicMaterial:()=>wu,LineSegments:()=>qp,LinearFilter:()=>qt,LinearMipmapLinearFilter:()=>gr,LinearSRGBColorSpace:()=>mn,Matrix3:()=>tt,Matrix4:()=>it,Mesh:()=>Ct,MeshBasicMaterial:()=>bn,MeshDepthMaterial:()=>wn,MeshLambertMaterial:()=>lo,MeshStandardMaterial:()=>Ki,NearestFilter:()=>Lt,NearestMipmapLinearFilter:()=>Al,NeutralToneMapping:()=>fh,NoBlending:()=>Yr,NoColorSpace:()=>hr,NoToneMapping:()=>Ji,NormalBlending:()=>Ca,Object3D:()=>kt,OctahedronGeometry:()=>Am,OneFactor:()=>Qs,OneMinusSrcAlphaFactor:()=>Sn,OrthographicCamera:()=>Dh,PCFShadowMap:()=>hn,PMREMGenerator:()=>ch,Path:()=>oh,PerspectiveCamera:()=>yi,PlaneGeometry:()=>En,PointLight:()=>od,Points:()=>Cu,PointsMaterial:()=>Au,QuadraticBezierCurve3:()=>Ph,Quaternion:()=>Bi,REVISION:()=>Rf,RGBAFormat:()=>pi,RGFormat:()=>Ur,RedFormat:()=>eo,RepeatWrapping:()=>Kr,RingGeometry:()=>Cm,RoomEnvironment:()=>zh,RoundedBoxGeometry:()=>Oh,SRGBColorSpace:()=>si,Scene:()=>gu,ShaderChunk:()=>at,ShaderMaterial:()=>Fi,ShadowMaterial:()=>Um,Shape:()=>no,ShapeGeometry:()=>Pm,Skeleton:()=>bh,SkinnedMesh:()=>Sh,Sphere:()=>Wt,SphereGeometry:()=>oo,SplineCurve:()=>Lh,SpotLight:()=>Vm,Sprite:()=>Mh,SpriteMaterial:()=>ro,SrcAlphaFactor:()=>Mn,TetrahedronGeometry:()=>Im,TorusGeometry:()=>Nh,TubeGeometry:()=>Nm,UnsignedIntType:()=>wi,Vector2:()=>ce,Vector3:()=>I,Vector4:()=>xt,WebGLCubeRenderTarget:()=>uo,WebGLRenderTarget:()=>Oi,WebGLRenderer:()=>Jx,ZeroFactor:()=>$s});var Ef=Object.defineProperty,wf=(e,t)=>{for(var i in t)Ef(e,i,{get:t[i],enumerable:!0})},Rf="188",Af=0,xc=1,Cf=2,hn=1,Pf=2,sn=3,mr=0,ei=1,Ei=2,Yr=0,Ca=1,dn=2,yc=3,Mc=4,Zs=5,Ra=100,Lf=101,If=102,Nf=103,Uf=104,$s=200,Qs=201,Df=202,Of=203,Mn=204,Sn=205,zf=206,Ff=207,Bf=208,kf=209,Hf=210,Gf=211,Vf=212,Wf=213,jf=214,yl=0,Ml=1,Sl=2,fn=3,bl=4,Tl=5,El=6,wl=7,dh=0,Xf=1,qf=2,Ji=0,V0=1,W0=2,j0=3,X0=4,q0=5,Y0=6,fh=7,Sc="attached",Yf="detached",J0=300,Nr=301,Jr=302,Ps=303,Ls=304,Kr=1e3,ur=1001,Rl=1002,Lt=1003,Oo=1004,Al=1005,qt=1006,Jf=1007,gr=1008,Mi=1009,K0=1010,Z0=1011,pn=1012,ph=1013,wi=1014,oi=1015,zi=1016,mh=1017,gh=1018,La=1020,$0=35902,Q0=35899,eu=1021,tu=1022,pi=1023,vr=1026,lr=1027,eo=1028,to=1029,Ur=1030,vh=1031,_h=1033,Is=33776,Ns=33777,Us=33778,Ds=33779,Cl=35840,Pl=35841,Ll=35842,Il=35843,Nl=36196,Ul=37492,Dl=37496,Ol=37488,zl=37489,Bs=37490,Fl=37491,Bl=37808,kl=37809,Hl=37810,Gl=37811,Vl=37812,Wl=37813,jl=37814,Xl=37815,ql=37816,Yl=37817,Jl=37818,Kl=37819,Zl=37820,$l=37821,Ql=36492,eh=36494,th=36495,ih=36283,rh=36284,ks=36285,ah=36286,Kf=3200,Hs=0,Zf=1,hr="",si="srgb",mn="srgb-linear",Gs="linear",yt="srgb",zo=7680,$f=519,Qf=512,ep=513,tp=514,iu=515,ip=516,rp=517,ru=518,au=519,nu=35044,xh=35048,bc="300 es",Di=2e3,gn=2001;function ap(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Tc(e,t){let i=e.length;for(e.push(t);i>0;){let r=i-1>>1;if(e[r]<=t)break;e[i]=e[r],i=r}e[i]=t}function Ec(e){let t=e[0],i=e.pop(),r=e.length;if(r===0)return t;let a=0,n;for(;(n=2*a+1)<r&&(n+1<r&&e[n+1]<e[n]&&n++,!(e[n]>=i));)e[a]=e[n],a=n;return e[a]=i,t}var np={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(np.Float16Array=Float16Array);function Vs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function sp(){let e=Vs("canvas");return e.style.display="block",e}var wc={},Ia=null;function Ws(...e){let t="THREE."+e.shift();Ia?Ia("log",t,...e):console.log(t,...e)}function su(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Xe(...e){e=su(e);let t="THREE."+e.shift();if(Ia)Ia("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function mt(...e){e=su(e);let t="THREE."+e.shift();if(Ia)Ia("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function dr(...e){let t=e.join(" ");t in wc||(wc[t]=!0,Xe(...e))}function op(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var lp={[yl]:yl,[Sl]:El,[bl]:bl,[fn]:Tl,[Ml]:Ml,[El]:Sl,[wl]:wl,[Tl]:fn},ea=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Os=Math.PI/180,js=180/Math.PI;function _r(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Zt[e&255]+Zt[e>>8&255]+Zt[e>>16&255]+Zt[e>>24&255]+"-"+Zt[t&255]+Zt[t>>8&255]+"-"+Zt[t>>16&15|64]+Zt[t>>24&255]+"-"+Zt[i&63|128]+Zt[i>>8&255]+"-"+Zt[i>>16&255]+Zt[i>>24&255]+Zt[r&255]+Zt[r>>8&255]+Zt[r>>16&255]+Zt[r>>24&255]).toLowerCase()}function ot(e,t,i){return Math.max(t,Math.min(i,e))}function hp(e,t){return(e%t+t)%t}function Fo(e,t,i){return(1-i)*e+i*t}function nh(e){return Math.pow(2,Math.floor(Math.log2(e)))}function io(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ou(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=io(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function lu(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=io(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],d=a[n+0],u=a[n+1],f=a[n+2],p=a[n+3];if(c!==p||o!==d||l!==u||h!==f){let _=o*d+l*u+h*f+c*p;_<0&&(d=-d,u=-u,f=-f,p=-p,_=-_);let g=1-s;if(_<.9995){let v=Math.acos(_),x=Math.sin(v);g=Math.sin(g*v)/x,s=Math.sin(s*v)/x,o=o*g+d*s,l=l*g+u*s,h=h*g+f*s,c=c*g+p*s}else{o=o*g+d*s,l=l*g+u*s,h=h*g+f*s,c=c*g+p*s;let v=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=v,l*=v,h*=v,c*=v}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],d=a[n+1],u=a[n+2],f=a[n+3];return e[t]=s*f+h*c+o*u-l*d,e[t+1]=o*f+h*d+l*c-s*u,e[t+2]=l*f+h*u+s*d-o*c,e[t+3]=h*f-s*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),d=o(i/2),u=o(r/2),f=o(a/2);switch(n){case"XYZ":this._x=d*h*c+l*u*f,this._y=l*u*c-d*h*f,this._z=l*h*f+d*u*c,this._w=l*h*c-d*u*f;break;case"YXZ":this._x=d*h*c+l*u*f,this._y=l*u*c-d*h*f,this._z=l*h*f-d*u*c,this._w=l*h*c+d*u*f;break;case"ZXY":this._x=d*h*c-l*u*f,this._y=l*u*c+d*h*f,this._z=l*h*f+d*u*c,this._w=l*h*c-d*u*f;break;case"ZYX":this._x=d*h*c-l*u*f,this._y=l*u*c+d*h*f,this._z=l*h*f-d*u*c,this._w=l*h*c+d*u*f;break;case"YZX":this._x=d*h*c+l*u*f,this._y=l*u*c+d*h*f,this._z=l*h*f-d*u*c,this._w=l*h*c-d*u*f;break;case"XZY":this._x=d*h*c-l*u*f,this._y=l*u*c-d*h*f,this._z=l*h*f+d*u*c,this._w=l*h*c+d*u*f;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=i+s+c;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-o)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>s&&i>c){let u=2*Math.sqrt(1+i-s-c);this._w=(h-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(s>c){let u=2*Math.sqrt(1+s-i-c);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-i-s);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(o+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*r-s*i),h=2*(s*t-a*r),c=2*(a*i-n*t);return this.x=t+o*l+n*c-s*h,this.y=i+o*h+s*l-a*c,this.z=r+o*c+a*h-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=r*o-a*s,this.y=a*n-i*o,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new I,Rc=new Bi,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,o,l)}set(e,t,i,r,a,n,s,o,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=s,h[3]=t,h[4]=a,h[5]=o,h[6]=i,h[7]=n,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],o=i[6],l=i[1],h=i[4],c=i[7],d=i[2],u=i[5],f=i[8],p=r[0],_=r[3],g=r[6],v=r[1],x=r[4],M=r[7],y=r[2],b=r[5],w=r[8];return a[0]=n*p+s*v+o*y,a[3]=n*_+s*x+o*b,a[6]=n*g+s*M+o*w,a[1]=l*p+h*v+c*y,a[4]=l*_+h*x+c*b,a[7]=l*g+h*M+c*w,a[2]=d*p+u*v+f*y,a[5]=d*_+u*x+f*b,a[8]=d*g+u*M+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8];return t*n*h-t*s*l-i*a*h+i*s*o+r*a*l-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8],c=h*n-s*l,d=s*o-h*a,u=l*a-n*o,f=t*c+i*d+r*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/f;return e[0]=c*p,e[1]=(r*l-h*i)*p,e[2]=(s*i-r*n)*p,e[3]=d*p,e[4]=(h*t-r*o)*p,e[5]=(r*a-s*t)*p,e[6]=u*p,e[7]=(i*o-l*t)*p,e[8]=(n*t-i*a)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*n+l*s)+n+e,-r*l,r*o,-r*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ko.makeScale(e,t)),this}rotate(e){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ko.makeRotation(-e)),this}translate(e,t){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ko=new tt,Ac=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let e={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===yt&&(a.r=fr(a.r),a.g=fr(a.g),a.b=fr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===yt&&(a.r=Pa(a.r),a.g=Pa(a.g),a.b=Pa(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===hr?Gs:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mn]:{primaries:t,whitePoint:r,transfer:Gs,toXYZ:Ac,fromXYZ:Cc,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:Ac,fromXYZ:Cc,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),e}var ht=cp();function fr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Pa(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ha,up=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ha===void 0&&(ha=Vs("canvas")),ha.width=e.width,ha.height=e.height;let r=ha.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ha}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=fr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fr(t[i]/255)*255):t[i]=fr(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dp=0,yh=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Ho(r[n].image)):a.push(Ho(r[n]))}else a=Ho(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Ho(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?up.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var fp=0,Go=new I,Ai=class zs extends ea{constructor(t=zs.DEFAULT_IMAGE,i=zs.DEFAULT_MAPPING,r=ur,a=ur,n=qt,s=gr,o=pi,l=Mi,h=zs.DEFAULT_ANISOTROPY,c=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=_r(),this.name="",this.source=new yh(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Xe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Xe(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==J0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kr:t.x=t.x-Math.floor(t.x);break;case ur:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kr:t.y=t.y-Math.floor(t.y);break;case ur:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null;Ai.DEFAULT_MAPPING=J0;Ai.DEFAULT_ANISOTROPY=1;var xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=e.elements,s=n[0],o=n[4],l=n[8],h=n[1],c=n[5],d=n[9],u=n[2],f=n[6],p=n[10];if(Math.abs(o-h)<.01&&Math.abs(l-u)<.01&&Math.abs(d-f)<.01){if(Math.abs(o+h)<.1&&Math.abs(l+u)<.1&&Math.abs(d+f)<.1&&Math.abs(s+c+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(s+1)/2,v=(c+1)/2,x=(p+1)/2,M=(o+h)/4,y=(l+u)/4,b=(d+f)/4;return g>v&&g>x?g<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(g),r=M/i,a=y/i):v>x?v<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(v),i=M/r,a=b/r):x<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(x),i=y/a,r=b/a),this.set(i,r,a,t),this}let _=Math.sqrt((f-d)*(f-d)+(l-u)*(l-u)+(h-o)*(h-o));return Math.abs(_)<.001&&(_=1),this.x=(f-d)/_,this.y=(l-u)/_,this.z=(h-o)/_,this.w=Math.acos((s+c+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pp=class extends ea{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Ai({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new yh(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends pp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},hu=class extends Ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mp=class extends Ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},it=class cu{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,o,l,h,c,d,u,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,d,u,f,p,_,g)}set(t,i,r,a,n,s,o,l,h,c,d,u,f,p,_,g){let v=this.elements;return v[0]=t,v[4]=i,v[8]=r,v[12]=a,v[1]=n,v[5]=s,v[9]=o,v[13]=l,v[2]=h,v[6]=c,v[10]=d,v[14]=u,v[3]=f,v[7]=p,v[11]=_,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cu().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/ca.setFromMatrixColumn(t,0).length(),n=1/ca.setFromMatrixColumn(t,1).length(),s=1/ca.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*c,f=s*d,p=o*c,_=o*d;i[0]=l*c,i[4]=-l*d,i[8]=h,i[1]=f+p*h,i[5]=u-_*h,i[9]=-o*l,i[2]=_-u*h,i[6]=p+f*h,i[10]=s*l}else if(t.order==="YXZ"){let u=l*c,f=l*d,p=h*c,_=h*d;i[0]=u+_*o,i[4]=p*o-f,i[8]=s*h,i[1]=s*d,i[5]=s*c,i[9]=-o,i[2]=f*o-p,i[6]=_+u*o,i[10]=s*l}else if(t.order==="ZXY"){let u=l*c,f=l*d,p=h*c,_=h*d;i[0]=u-_*o,i[4]=-s*d,i[8]=p+f*o,i[1]=f+p*o,i[5]=s*c,i[9]=_-u*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let u=s*c,f=s*d,p=o*c,_=o*d;i[0]=l*c,i[4]=p*h-f,i[8]=u*h+_,i[1]=l*d,i[5]=_*h+u,i[9]=f*h-p,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let u=s*l,f=s*h,p=o*l,_=o*h;i[0]=l*c,i[4]=_-u*d,i[8]=p*d+f,i[1]=d,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=f*d+p,i[10]=u-_*d}else if(t.order==="XZY"){let u=s*l,f=s*h,p=o*l,_=o*h;i[0]=l*c,i[4]=-d,i[8]=h*c,i[1]=u*d+_,i[5]=s*c,i[9]=f*d-p,i[2]=p*d-f,i[6]=o*c,i[10]=_*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,vp)}lookAt(t,i,r){let a=this.elements;return _i.subVectors(t,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Rr.crossVectors(r,_i),Rr.lengthSq()===0&&(Math.abs(r.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Rr.crossVectors(r,_i)),Rr.normalize(),Vn.crossVectors(_i,Rr),a[0]=Rr.x,a[4]=Vn.x,a[8]=_i.x,a[1]=Rr.y,a[5]=Vn.y,a[9]=_i.y,a[2]=Rr.z,a[6]=Vn.z,a[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],d=r[5],u=r[9],f=r[13],p=r[2],_=r[6],g=r[10],v=r[14],x=r[3],M=r[7],y=r[11],b=r[15],w=a[0],m=a[4],S=a[8],A=a[12],R=a[1],P=a[5],N=a[9],U=a[13],F=a[2],H=a[6],j=a[10],B=a[14],Q=a[3],X=a[7],Y=a[11],Me=a[15];return n[0]=s*w+o*R+l*F+h*Q,n[4]=s*m+o*P+l*H+h*X,n[8]=s*S+o*N+l*j+h*Y,n[12]=s*A+o*U+l*B+h*Me,n[1]=c*w+d*R+u*F+f*Q,n[5]=c*m+d*P+u*H+f*X,n[9]=c*S+d*N+u*j+f*Y,n[13]=c*A+d*U+u*B+f*Me,n[2]=p*w+_*R+g*F+v*Q,n[6]=p*m+_*P+g*H+v*X,n[10]=p*S+_*N+g*j+v*Y,n[14]=p*A+_*U+g*B+v*Me,n[3]=x*w+M*R+y*F+b*Q,n[7]=x*m+M*P+y*H+b*X,n[11]=x*S+M*N+y*j+b*Y,n[15]=x*A+M*U+y*B+b*Me,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],g=t[11],v=t[15],x=l*f-h*u,M=o*f-h*d,y=o*u-l*d,b=s*f-h*c,w=s*u-l*c,m=s*d-o*c;return i*(_*x-g*M+v*y)-r*(p*x-g*b+v*w)+a*(p*M-_*b+v*m)-n*(p*y-_*w+g*m)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(s*c-o*h)-r*(n*c-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],g=t[14],v=t[15],x=i*o-r*s,M=i*l-a*s,y=i*h-n*s,b=r*l-a*o,w=r*h-n*o,m=a*h-n*l,S=c*_-d*p,A=c*g-u*p,R=c*v-f*p,P=d*g-u*_,N=d*v-f*_,U=u*v-f*g,F=x*U-M*N+y*P+b*R-w*A+m*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return t[0]=(o*U-l*N+h*P)*H,t[1]=(a*N-r*U-n*P)*H,t[2]=(_*m-g*w+v*b)*H,t[3]=(u*w-d*m-f*b)*H,t[4]=(l*R-s*U-h*A)*H,t[5]=(i*U-a*R+n*A)*H,t[6]=(g*y-p*m-v*M)*H,t[7]=(c*m-u*y+f*M)*H,t[8]=(s*N-o*R+h*S)*H,t[9]=(r*R-i*N-n*S)*H,t[10]=(p*w-_*y+v*x)*H,t[11]=(d*y-c*w-f*x)*H,t[12]=(o*A-s*P-l*S)*H,t[13]=(i*P-r*A+a*S)*H,t[14]=(_*M-p*b-g*x)*H,t[15]=(c*b-d*M+u*x)*H,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,d=o+o,u=n*h,f=n*c,p=n*d,_=s*c,g=s*d,v=o*d,x=l*h,M=l*c,y=l*d,b=r.x,w=r.y,m=r.z;return a[0]=(1-(_+v))*b,a[1]=(f+y)*b,a[2]=(p-M)*b,a[3]=0,a[4]=(f-y)*w,a[5]=(1-(u+v))*w,a[6]=(g+x)*w,a[7]=0,a[8]=(p+M)*m,a[9]=(g-x)*m,a[10]=(1-(u+_))*m,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=ca.set(a[0],a[1],a[2]).length(),o=ca.set(a[4],a[5],a[6]).length(),l=ca.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Li.copy(this);let h=1/s,c=1/o,d=1/l;return Li.elements[0]*=h,Li.elements[1]*=h,Li.elements[2]*=h,Li.elements[4]*=c,Li.elements[5]*=c,Li.elements[6]*=c,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,i.setFromRotationMatrix(Li),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=Di,l=!1){let h=this.elements,c=2*n/(i-t),d=2*n/(r-a),u=(i+t)/(i-t),f=(r+a)/(r-a),p,_;if(l)p=n/(s-n),_=s*n/(s-n);else if(o===Di)p=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===gn)p=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Di,l=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),f=-(r+a)/(r-a),p,_;if(l)p=1/(s-n),_=s/(s-n);else if(o===Di)p=-2/(s-n),_=-(s+n)/(s-n);else if(o===gn)p=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},ca=new I,Li=new it,gp=new I(0,0,0),vp=new I(1,1,1),Rr=new I,Vn=new I,_i=new I,Pc=new it,Lc=new Bi,Ri=class uu{constructor(t=0,i=0,r=0,a=uu.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],u=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pc,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Lc.setFromEuler(this),this.setFromQuaternion(Lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var du=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_p=0,Ic=new I,ua=new Bi,rr=new it,Wn=new I,ja=new I,xp=new I,yp=new Bi,Nc=new I(1,0,0),Uc=new I(0,1,0),Dc=new I(0,0,1),Oc={type:"added"},Mp={type:"removed"},da={type:"childadded",child:null},Vo={type:"childremoved",child:null},Wo=!0,jo=!0,kt=class fu extends ea{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fu.DEFAULT_UP.clone();let t=new I,i=new Ri,r=new Bi,a=new I(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new it},normalMatrix:{value:new tt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Wo,this.matrixWorldAutoUpdate=jo,this.matrixWorldNeedsUpdate=!1,this.layers=new du,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ua.setFromAxisAngle(t,i),this.quaternion.multiply(ua),this}rotateOnWorldAxis(t,i){return ua.setFromAxisAngle(t,i),this.quaternion.premultiply(ua),this}rotateX(t){return this.rotateOnAxis(Nc,t)}rotateY(t){return this.rotateOnAxis(Uc,t)}rotateZ(t){return this.rotateOnAxis(Dc,t)}translateOnAxis(t,i){return Ic.copy(t).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Nc,t)}translateY(t){return this.translateOnAxis(Uc,t)}translateZ(t){return this.translateOnAxis(Dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Wn.copy(t):Wn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(ja,Wn,this.up):rr.lookAt(Wn,ja,this.up),this.quaternion.setFromRotationMatrix(rr),a&&(rr.extractRotation(a.matrixWorld),ua.setFromRotationMatrix(rr),this.quaternion.premultiply(ua.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(mt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oc),da.child=t,this.dispatchEvent(da),da.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Mp),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(rr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oc),da.child=t,this.dispatchEvent(da),da.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),d=s(t.shapes),u=s(t.skeletons),f=s(t.animations),p=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),f.length>0&&(r.animations=f),p.length>0&&(r.nodes=p)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){dr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){dr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo=t}};kt.DEFAULT_UP=new I(0,1,0);var Ir=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},Xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let p of e.hand.values()){let _=t.getJointPose(p,i),g=this._getHandJoint(l,p);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=.02,f=.005;l.inputState.pinching&&d>u+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ir;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function qo(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=hp(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=qo(n,a,e+1/3),this.g=qo(n,a,e),this.b=qo(n,a,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=si){function i(a){a!==void 0&&parseFloat(a)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){let i=pu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return ht.workingToColorSpace($t.copy(this),e),Math.round(ot($t.r*255,0,255))*65536+Math.round(ot($t.g*255,0,255))*256+Math.round(ot($t.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace($t.copy(this),t);let i=$t.r,r=$t.g,a=$t.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=si){ht.workingToColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,r=$t.b;return e!==si?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Gr),Ii.s===0&&(Ii.h=Gr.h),Gr.s===0&&(Gr.h=Ii.h);let i=Fo(Ii.h,Gr.h,t),r=Fo(Ii.s,Gr.s,t),a=Fo(Ii.l,Gr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new $e;$e.NAMES=pu;var bp=class mu{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new $e(t),this.near=i,this.far=r}clone(){return new mu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gu=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new I,ar=new I,Yo=new I,nr=new I,fa=new I,pa=new I,zc=new I,Jo=new I,Ko=new I,Zo=new I,$o=new xt,Qo=new xt,el=new xt,Xs=class Aa{constructor(t=new I,i=new I,r=new I){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ni.subVectors(t,i),a.cross(Ni);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Ni.subVectors(a,i),ar.subVectors(r,i),Yo.subVectors(t,i);let s=Ni.dot(Ni),o=Ni.dot(ar),l=Ni.dot(Yo),h=ar.dot(ar),c=ar.dot(Yo),d=s*h-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,f=(h*l-o*c)*u,p=(s*c-o*l)*u;return n.set(1-f-p,p,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,nr.x),l.addScaledVector(s,nr.y),l.addScaledVector(o,nr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return $o.setScalar(0),Qo.setScalar(0),el.setScalar(0),$o.fromBufferAttribute(t,i),Qo.fromBufferAttribute(t,r),el.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector($o,n.x),s.addScaledVector(Qo,n.y),s.addScaledVector(el,n.z),s}static isFrontFacing(t,i,r,a){return Ni.subVectors(r,i),ar.subVectors(t,i),Ni.cross(ar).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Ni.cross(ar).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Aa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Aa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Aa.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Aa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Aa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;fa.subVectors(a,r),pa.subVectors(n,r),Jo.subVectors(t,r);let l=fa.dot(Jo),h=pa.dot(Jo);if(l<=0&&h<=0)return i.copy(r);Ko.subVectors(t,a);let c=fa.dot(Ko),d=pa.dot(Ko);if(c>=0&&d<=c)return i.copy(a);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),i.copy(r).addScaledVector(fa,s);Zo.subVectors(t,n);let f=fa.dot(Zo),p=pa.dot(Zo);if(p>=0&&f<=p)return i.copy(n);let _=f*h-l*p;if(_<=0&&h>=0&&p<=0)return o=h/(h-p),i.copy(r).addScaledVector(pa,o);let g=c*p-f*d;if(g<=0&&d-c>=0&&f-p>=0)return zc.subVectors(n,a),o=(d-c)/(d-c+(f-p)),i.copy(a).addScaledVector(zc,o);let v=1/(g+_+u);return s=_*v,o=u*v,i.copy(r).addScaledVector(fa,s).addScaledVector(pa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ui):Ui.fromBufferAttribute(a,n),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jn.copy(i.boundingBox)),jn.applyMatrix4(e.matrixWorld),this.union(jn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xa),Xn.subVectors(this.max,Xa),ma.subVectors(e.a,Xa),ga.subVectors(e.b,Xa),va.subVectors(e.c,Xa),!tl(Tp,ma,ga,va,Xn)))return!1;Ar.subVectors(ga,ma),Cr.subVectors(va,ga),Vr.subVectors(ma,va);let t=[0,-Ar.z,Ar.y,0,-Cr.z,Cr.y,0,-Vr.z,Vr.y,Ar.z,0,-Ar.x,Cr.z,0,-Cr.x,Vr.z,0,-Vr.x,-Ar.y,Ar.x,0,-Cr.y,Cr.x,0,-Vr.y,Vr.x,0];return tl(t,ma,ga,va,Xn)?(qn.crossVectors(Ar,Cr),t=[qn.x,qn.y,qn.z],tl(t,ma,ga,va,Xn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sr=[new I,new I,new I,new I,new I,new I,new I,new I],Ui=new I,jn=new mi,ma=new I,ga=new I,va=new I,Ar=new I,Cr=new I,Vr=new I,Xa=new I,Xn=new I,qn=new I,Wr=new I,Tp=[1,0,0,0,1,0,0,0,1];function tl(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Wr.fromArray(e,n);let o=a.x*Math.abs(Wr.x)+a.y*Math.abs(Wr.y)+a.z*Math.abs(Wr.z),l=t.dot(Wr),h=i.dot(Wr),c=r.dot(Wr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Ot=new I,Yn=new ce,Ep=0,Bt=class extends ea{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nu,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?io(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix3(e),this.setXY(t,Yn.x,Yn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ou(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lu(e,this.array)}},vu=class extends Bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},_u=class extends Bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Qe=class extends Bt{constructor(e,t,i){super(new Float32Array(e),t,i)}},wp=new mi,qa=new I,il=new I,Wt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qa.subVectors(e,this.center);let t=qa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(qa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qa.copy(e.center).add(il)),this.expandByPoint(qa.copy(e.center).sub(il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rp=0,bi=new it,rl=new kt,_a=new I,xi=new mi,Ya=new mi,Vi=new I,Jn=new I,Kn=new I,Mt=class xu extends ea{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ap(t)?_u:vu)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new tt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,i,r){return bi.makeTranslation(t,i,r),this.applyMatrix4(bi),this}scale(t,i,r){return bi.makeScale(t,i,r),this.applyMatrix4(bi),this}lookAt(t){return rl.lookAt(t),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Qe(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];xi.setFromBufferAttribute(n),this.morphTargetsRelative?(Jn.addVectors(this.boundingBox.min,xi.min),Kn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Jn),this.boundingBox.expandByPoint(Kn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let r=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Ya.setFromBufferAttribute(o),this.morphTargetsRelative?(Jn.addVectors(xi.min,Ya.min),Kn.addVectors(xi.max,Ya.max),xi.expandByPoint(Jn),xi.expandByPoint(Kn)):(xi.expandByPoint(Ya.min),xi.expandByPoint(Ya.max))}xi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Vi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Vi));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Vi.fromBufferAttribute(o,h),l&&(_a.fromBufferAttribute(t,h),Vi.add(_a)),a=Math.max(a,r.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Bt(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(r.count);for(let A=0;A<r.count;A++)o[A]=new I,l[A]=new I;let c=new I,d=new I,u=new I,f=new ce,p=new ce,_=new ce,g=new I,v=new I;function x(A,R,P){h[A]=h[R]=h[P]=1,c.fromBufferAttribute(r,A),d.fromBufferAttribute(r,R),u.fromBufferAttribute(r,P),f.fromBufferAttribute(n,A),p.fromBufferAttribute(n,R),_.fromBufferAttribute(n,P),d.sub(c),u.sub(c),p.sub(f),_.sub(f);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(N),v.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(N),o[A].add(g),o[R].add(g),o[P].add(g),l[A].add(v),l[R].add(v),l[P].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,R=M.length;A<R;++A){let P=M[A],N=P.start,U=P.count;for(let F=N,H=Math.min(t.count,N+U);F<H;F+=3)x(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new I,b=new I,w=new I,m=new I;function S(A){w.fromBufferAttribute(a,A),m.copy(w);let R=o[A];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),b.crossVectors(m,R);let P=b.dot(l[A])<0?-1:1;s.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,R=r.count;A<R;++A)h[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Bt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,f=r.count;u<f;u++)r.setXYZ(u,0,0,0);let a=new I,n=new I,s=new I,o=new I,l=new I,h=new I,c=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);a.fromBufferAttribute(i,p),n.fromBufferAttribute(i,_),s.fromBufferAttribute(i,g),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),o.fromBufferAttribute(r,p),l.fromBufferAttribute(r,_),h.fromBufferAttribute(r,g),o.add(c),l.add(c),h.add(c),r.setXYZ(p,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,f=i.count;u<f;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Vi.fromBufferAttribute(t,i),Vi.normalize(),t.setXYZ(i,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*c;for(let v=0;v<c;v++)u[p++]=h[f++]}return new Bt(u,c,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new xu,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=t(u,r);l.push(f)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],d=n[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ap=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=_r()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Fc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=_r()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var ai=new I,Bc=class yu{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a,this._normalizationScale=t!==void 0?io(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)ai.fromBufferAttribute(this,i),ai.applyMatrix4(t),this.setXYZ(i,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ai.fromBufferAttribute(this,i),ai.applyNormalMatrix(t),this.setXYZ(i,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ai.fromBufferAttribute(this,i),ai.transformDirection(t),this.setXYZ(i,ai.x,ai.y,ai.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a),n=this._normalize(n)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){Ws("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new Bt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new yu(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ws("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):ou(t,this.data.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):lu(t,this.data.array)}},al=new I,Cp=new I,Pp=new tt,Lr=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=al.subVectors(i,t).cross(Cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(al),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pp.getNormalMatrix(e),r=this.coplanarPoint(al).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lp=0,Zi=class extends ea{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=Ca,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mn,this.blendDst=Sn,this.blendEquation=Ra,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=fn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Lr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ro=class extends Zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xa,Ja=new I,ya=new I,Ma=new I,Sa=new ce,Ka=new ce,Mu=new it,Zn=new I,Za=new I,$n=new I,kc=new ce,nl=new ce,Hc=new ce,Mh=class extends kt{constructor(e=new ro){if(super(),this.isSprite=!0,this.type="Sprite",xa===void 0){xa=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ap(t,5);xa.setIndex([0,1,2,0,2,3]),xa.setAttribute("position",new Bc(i,3,0,!1)),xa.setAttribute("uv",new Bc(i,2,3,!1))}this.geometry=xa,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ya.setFromMatrixScale(this.matrixWorld),Mu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ma.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ya.multiplyScalar(-Ma.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;Qn(Zn.set(-.5,-.5,0),Ma,n,ya,r,a),Qn(Za.set(.5,-.5,0),Ma,n,ya,r,a),Qn($n.set(.5,.5,0),Ma,n,ya,r,a),kc.set(0,0),nl.set(1,0),Hc.set(1,1);let s=e.ray.intersectTriangle(Zn,Za,$n,!1,Ja);if(s===null&&(Qn(Za.set(-.5,.5,0),Ma,n,ya,r,a),nl.set(0,1),s=e.ray.intersectTriangle(Zn,$n,Za,!1,Ja),s===null))return;let o=e.ray.origin.distanceTo(Ja);o<e.near||o>e.far||t.push({distance:o,point:Ja.clone(),uv:Xs.getInterpolation(Ja,Zn,Za,$n,kc,nl,Hc,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Qn(e,t,i,r,a,n){Sa.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(Ka.x=n*Sa.x-a*Sa.y,Ka.y=a*Sa.x+n*Sa.y):Ka.copy(Sa),e.copy(t),e.x+=Ka.x,e.y+=Ka.y,e.applyMatrix4(Mu)}var or=new I,sl=new I,es=new I,ts=new I,ao=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(or.copy(this.origin).addScaledVector(this.direction,t),or.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){sl.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(sl);let a=e.distanceTo(t)*.5,n=-this.direction.dot(es),s=ts.dot(this.direction),o=-ts.dot(es),l=ts.lengthSq(),h=Math.abs(1-n*n),c,d,u,f;if(h>0)if(c=n*o-s,d=n*s-o,f=a*h,c>=0)if(d>=-f)if(d<=f){let p=1/h;c*=p,d*=p,u=c*(c+n*d+2*s)+d*(n*c+d+2*o)+l}else d=a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;else d<=-f?(c=Math.max(0,-(-n*a+s)),d=c>0?-a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l):d<=f?(c=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(c=Math.max(0,-(n*a+s)),d=c>0?a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l);else d=n>0?-a:a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(sl).addScaledVector(es,d),u}intersectSphere(e,t){if(e.radius<0)return null;or.subVectors(e.center,this.origin);let i=or.dot(this.direction),r=or.dot(or)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,or)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,c=e.x-n.x,d=e.y-n.y,u=e.z-n.z,f=t.x-n.x,p=t.y-n.y,_=t.z-n.z,g=i.x-n.x,v=i.y-n.y,x=i.z-n.z,M=Math.abs(o),y=Math.abs(l),b=Math.abs(h),w,m,S,A,R,P,N,U,F,H,j,B;if(M>=y&&M>=b?(S=o,P=c,F=f,B=g,o>=0?(w=l,m=h,A=d,R=u,N=p,U=_,H=v,j=x):(w=h,m=l,A=u,R=d,N=_,U=p,H=x,j=v)):y>=b?(S=l,P=d,F=p,B=v,l>=0?(w=h,m=o,A=u,R=c,N=_,U=f,H=x,j=g):(w=o,m=h,A=c,R=u,N=f,U=_,H=g,j=x)):(S=h,P=u,F=_,B=x,h>=0?(w=o,m=l,A=c,R=d,N=f,U=p,H=g,j=v):(w=l,m=o,A=d,R=c,N=p,U=f,H=v,j=g)),S===0)return null;let Q=w/S,X=m/S,Y=1/S,Me=A-Q*P,Pe=R-X*P,K=N-Q*F,k=U-X*F,J=H-Q*B,ie=j-X*B,ae=J*k-ie*K,Z=Me*ie-Pe*J,ve=K*Pe-k*Me;if(r){if(ae<0||Z<0||ve<0)return null}else if((ae<0||Z<0||ve<0)&&(ae>0||Z>0||ve>0))return null;let Be=ae+Z+ve;if(Be===0)return null;let _e=Y*(ae*P+Z*F+ve*B);return(Be>0?_e<0:_e>0)?null:this.at(_e/Be,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gc=new it,jr=new ao,is=new Wt,Vc=new I,rs=new I,as=new I,ns=new I,Wc=new I,jc=new I,Xc=new I,ss=new ce,os=new ce,ls=new ce,ol=new xt,hs=new xt,qc=new I,cs=new I,Ct=class extends kt{constructor(e=new Mt,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){hs.setScalar(0);for(let l=0,h=n.length;l<h;l++){let c=o[l];c!==0&&(ol.fromBufferAttribute(n[l],t),s?hs.addScaledVector(ol,c):hs.addScaledVector(ol.sub(i),c))}i.add(hs)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),is.copy(i.boundingSphere),is.applyMatrix4(a),jr.copy(e.ray).recast(e.near),!(is.containsPoint(jr.origin)===!1&&(jr.intersectSphere(is,Vc)===null||jr.origin.distanceToSquared(Vc)>(e.far-e.near)**2))&&(Gc.copy(a).invert(),jr.copy(e.ray).applyMatrix4(Gc),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,p=d.length;f<p;f++){let _=d[f],g=n[_.materialIndex],v=Math.max(_.start,u.start),x=Math.min(s.count,Math.min(_.start+_.count,u.start+u.count));for(let M=v,y=x;M<y;M+=3){let b=s.getX(M),w=s.getX(M+1),m=s.getX(M+2);r=us(this,g,e,i,l,h,c,b,w,m),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let f=Math.max(0,u.start),p=Math.min(s.count,u.start+u.count);for(let _=f,g=p;_<g;_+=3){let v=s.getX(_),x=s.getX(_+1),M=s.getX(_+2);r=us(this,n,e,i,l,h,c,v,x,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,p=d.length;f<p;f++){let _=d[f],g=n[_.materialIndex],v=Math.max(_.start,u.start),x=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let M=v,y=x;M<y;M+=3){let b=M,w=M+1,m=M+2;r=us(this,g,e,i,l,h,c,b,w,m),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let f=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let _=f,g=p;_<g;_+=3){let v=_,x=_+1,M=_+2;r=us(this,n,e,i,l,h,c,v,x,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function Ip(e,t,i,r,a,n,s,o){let l;if(t.side===ei?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===mr,o),l===null)return null;cs.copy(o),cs.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(cs);return h<i.near||h>i.far?null:{distance:h,point:cs.clone(),object:e}}function us(e,t,i,r,a,n,s,o,l,h){e.getVertexAttribute("position",o,rs),e.getVertexAttribute("position",l,as),e.getVertexAttribute("position",h,ns);let c=Ip(e,t,i,r,rs,as,ns,qc);if(c){let d=new I;Xs.getBarycoord(qc,rs,as,ns,d),a&&(e.getVertexAttribute("uv",o,ss),e.getVertexAttribute("uv",l,os),e.getVertexAttribute("uv",h,ls),c.uv=new ce().addScaledVector(ss,d.x).addScaledVector(os,d.y).addScaledVector(ls,d.z)),n&&(e.getVertexAttribute("uv1",o,ss),e.getVertexAttribute("uv1",l,os),e.getVertexAttribute("uv1",h,ls),c.uv1=new ce().addScaledVector(ss,d.x).addScaledVector(os,d.y).addScaledVector(ls,d.z)),s&&(e.getVertexAttribute("normal",o,Wc),e.getVertexAttribute("normal",l,jc),e.getVertexAttribute("normal",h,Xc),c.normal=new I().addScaledVector(Wc,d.x).addScaledVector(jc,d.y).addScaledVector(Xc,d.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new I,materialIndex:0};Xs.getNormal(rs,as,ns,u.normal),c.face=u,c.barycoord=d}return c}var $a=new xt,Yc=new xt,Jc=new xt,Kc=new xt,Qa=new xt,ds=new I,ll=new Wt,Zc=new it,hl=new ao,Sh=class extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sc,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ds),this.boundingBox.expandByPoint(ds)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ds),this.boundingSphere.expandByPoint(ds)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(r),e.ray.intersectsSphere(ll)!==!1&&(Zc.copy(r).invert(),hl.copy(e.ray).applyMatrix4(Zc),!(this.boundingBox!==null&&hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hl)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Qa.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Qa),i.x=Qa.x,i.y=Qa.y,i.z=Qa.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Yc.fromBufferAttribute(r.attributes.skinIndex,e),Jc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?($a.copy(t),t.set(0,0,0,0)):($a.set(t.x,t.y,t.z,1),t.set(0,0,0)),$a.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let n=Jc.getComponent(a);if(n!==0){let s=Yc.getComponent(a);Kc.copy($a).applyMatrix4(i.boneInverses[s]).applyMatrix4(i.bones[s].matrixWorld),t.addScaledVector(Kc,n)}}return t.isVector4&&(t.w=$a.w),t.applyMatrix4(this.bindMatrixInverse)}},Np=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pr=class extends Ai{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Lt,h=Lt,c,d){super(null,n,s,o,l,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$c=new it,Up=new it,bh=class Su{constructor(t=[],i=[]){this.uuid=_r(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new it;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let o=t[n]?t[n].matrixWorld:Up;$c.multiplyMatrices(o,i[n]),$c.toArray(r,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Su(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new pr(i,t,t,pi,oi);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let n=t.bones[r],s=i[n];s===void 0&&(Xe("Skeleton: No bone found with UUID:",n),s=new Np),this.bones.push(s),this.boneInverses.push(new it().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,n=i.length;a<n;a++){let s=i[a];t.bones.push(s.uuid);let o=r[a];t.boneInverses.push(o.toArray())}return t}},qs=class extends Bt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ba=new it,Qc=new it,fs=[],e0=new mi,Dp=new it,en=new Ct,tn=new Wt,bu=class extends Ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Dp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ba),e0.copy(e.boundingBox).applyMatrix4(ba),this.boundingBox.union(e0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ba),tn.copy(e.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(tn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(en.geometry=this.geometry,en.material=this.material,en.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tn.copy(this.boundingSphere),tn.applyMatrix4(i),e.ray.intersectsSphere(tn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ba),Qc.multiplyMatrices(i,ba),en.matrixWorld=Qc,en.raycast(e,fs);for(let n=0,s=fs.length;n<s;n++){let o=fs[n];o.instanceId=a,o.object=this,t.push(o)}fs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(r*this.count),r,this.count,eo,oi));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xr=new Wt,Op=new ce(.5,.5),ps=new I,Zr=class{constructor(e=new Lr,t=new Lr,i=new Lr,r=new Lr,a=new Lr,n=new Lr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],u=a[7],f=a[8],p=a[9],_=a[10],g=a[11],v=a[12],x=a[13],M=a[14],y=a[15];if(r[0].setComponents(l-n,u-h,g-f,y-v).normalize(),r[1].setComponents(l+n,u+h,g+f,y+v).normalize(),r[2].setComponents(l+s,u+c,g+p,y+x).normalize(),r[3].setComponents(l-s,u-c,g-p,y-x).normalize(),i)r[4].setComponents(o,d,_,M).normalize(),r[5].setComponents(l-o,u-d,g-_,y-M).normalize();else if(r[4].setComponents(l-o,u-d,g-_,y-M).normalize(),t===Di)r[5].setComponents(l+o,u+d,g+_,y+M).normalize();else if(t===gn)r[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){Xr.center.set(0,0,0);let t=Op.distanceTo(e.center);return Xr.radius=.7071067811865476+t,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ps.x=r.normal.x>0?e.max.x:e.min.x,ps.y=r.normal.y>0?e.max.y:e.min.y,ps.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ps)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},t0=new it,Tu=class Eu{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];t0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Zr),r[a].setFromProjectionMatrix(t0,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Zr),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Eu().copy(this)}};function zp(e,t){return e-t}function Fp(e,t){return e.z-t.z}function Bp(e,t){return t.z-e.z}var kp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},fi=new it,Hp=new $e(1,1,1),Gp=new Zr,Vp=new Tu,ms=new mi,Wi=new Wt,cl=new I,i0=new I,r0=new I,Wp=new I,ul=new kp,Qt=new Ct,gs=[];function jp(e,t,i=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let a=e.count;for(let n=0;n<a;n++)for(let s=0;s<r;s++)t.setComponent(n+i,s,e.getComponent(n,s))}else t.array.set(e.array,i*r);t.needsUpdate=!0}function ji(e,t){if(e.constructor!==t.constructor){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++)t[r]=e[r]}else{let i=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,i))}}var Xp=class extends Ct{constructor(e,t,i=t*2,r){super(new Mt,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,i=t[e-1];return i===void 0&&(i=this._createIndirectTexture(),t[e-1]=i),i}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new pr(t,e,e,to,wi)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new pr(t,e,e,pi,oi);this._matricesTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new pr(t,e,e,pi,oi);i.colorSpace=ht.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let n=e.getAttribute(a),{array:s,itemSize:o,normalized:l}=n,h=new s.constructor(i*o),c=new Bt(h,o,l);t.setAttribute(a,c)}if(e.getIndex()!==null){let a=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new Bt(a,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),a=t.getAttribute(i);if(r.itemSize!==a.itemSize||r.normalized!==a.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,fi),this.getBoundingBoxAt(a,ms).applyMatrix4(fi),e.union(ms)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,fi),this.getBoundingSphereAt(a,Wi).applyMatrix4(fi),e.union(Wi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=Ec(this._availableInstanceIds),this._instanceInfo[i]=t):(i=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;fi.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Hp.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},a=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let n=e.getIndex();if(n!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?n.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let s;return this._availableGeometryIds.length>0?(s=Ec(this._availableGeometryIds),a[s]=r):(s=this._geometryCount,this._geometryCount++,a.push(r)),this.setGeometryAt(s,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,s}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,a=i.getIndex(),n=t.getIndex(),s=this._geometryInfo[e];if(r&&n.count>s.reservedIndexCount||t.attributes.position.count>s.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let o=s.vertexStart,l=s.reservedVertexCount;s.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let c=t.getAttribute(h),d=i.getAttribute(h);jp(c,d,o);let u=c.itemSize;for(let f=c.count,p=l;f<p;f++){let _=o+f;for(let g=0;g<u;g++)d.setComponent(_,g,0)}d.needsUpdate=!0,d.addUpdateRange(o*u,l*u)}if(r){let h=s.indexStart,c=s.reservedIndexCount;s.indexCount=t.getIndex().count;for(let d=0;d<n.count;d++)a.setX(h+d,o+n.getX(d));for(let d=n.count,u=c;d<u;d++)a.setX(h+d,o);a.needsUpdate=!0,a.addUpdateRange(h,s.reservedIndexCount)}return s.start=r?s.indexStart:s.vertexStart,s.count=r?s.indexCount:s.vertexCount,s.boundingBox=null,t.boundingBox!==null&&(s.boundingBox=t.boundingBox.clone()),s.boundingSphere=null,t.boundingSphere!==null&&(s.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,a=i.length;r<a;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,Tc(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,Tc(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((n,s)=>s).sort((n,s)=>i[n].vertexStart-i[s].vertexStart),a=this.geometry;for(let n=0,s=i.length;n<s;n++){let o=r[n],l=i[o];if(l.active!==!1){if(a.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:c,reservedIndexCount:d}=l,u=a.index,f=u.array,p=e-c;for(let _=h;_<h+d;_++)f[_]=f[_]+p;u.array.copyWithin(t,h,h+d),u.addUpdateRange(t,d),u.needsUpdate=!0,l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:c}=l,d=a.attributes;for(let u in d){let f=d[u],{array:p,itemSize:_}=f;p.copyWithin(e*_,h*_,(h+c)*_),f.addUpdateRange(e*_,c*_),f.needsUpdate=!0}l.vertexStart=e}e+=l.reservedVertexCount,l.start=a.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let a=new mi,n=i.index,s=i.attributes.position;for(let o=r.start,l=r.start+r.count;o<l;o++){let h=o;n&&(h=n.getX(h)),a.expandByPoint(cl.fromBufferAttribute(s,h))}r.boundingBox=a}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let a=new Wt;this.getBoundingBoxAt(e,ms),ms.getCenter(a.center);let n=i.index,s=i.attributes.position,o=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let c=l;n&&(c=n.getX(c)),cl.fromBufferAttribute(s,c),o=Math.max(o,a.center.distanceToSquared(cl))}a.radius=Math.sqrt(o),r.boundingSphere=a}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(zp);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),a=new Int32Array(e);ji(this._multiDrawCounts,r),ji(this._multiDrawStarts,a),this._multiDrawCounts=r,this._multiDrawStarts=a;let n=new Int32Array(e),s=new Int32Array(e),o=new Int32Array(e);ji(this._mergedDrawCounts,n),ji(this._mergedDrawStarts,s),ji(this._mergedDrawInstanceCounts,o),this._mergedDrawCounts=n,this._mergedDrawStarts=s,this._mergedDrawInstanceCounts=o,this._maxInstanceCount=e;let l=this._indirectTexture,h=this._matricesTexture,c=this._colorsTexture;l.dispose(),this._indirectTexture=this._createIndirectTexture(),ji(l.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),ji(h.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),ji(c.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(n=>n.active);if(Math.max(...i.map(n=>n.vertexStart+n.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(n=>n.indexStart+n.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Mt,this._initializeGeometry(r));let a=this.geometry;r.index&&ji(r.index.array,a.index.array);for(let n in r.attributes)ji(r.attributes[n].array,a.attributes[n].array);this._visibilityChanged=!0}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,a=this.matrixWorld,n=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Wi.copy(this.boundingSphere),Wi.applyMatrix4(a),e.ray.intersectsSphere(Wi)!==!1){Qt.material=this.material,Qt.geometry.index=n.index,Qt.geometry.attributes=n.attributes,Qt.geometry.boundingBox===null&&(Qt.geometry.boundingBox=new mi),Qt.geometry.boundingSphere===null&&(Qt.geometry.boundingSphere=new Wt);for(let s=0,o=i.length;s<o;s++){if(!i[s].visible||!i[s].active)continue;let l=i[s].geometryIndex,h=r[l];Qt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(s,Qt.matrixWorld).premultiply(a),this.getBoundingBoxAt(l,Qt.geometry.boundingBox),this.getBoundingSphereAt(l,Qt.geometry.boundingSphere),Qt.raycast(e,gs);for(let c=0,d=gs.length;c<d;c++){let u=gs[c];u.object=this,u.batchId=s,t.push(u)}gs.length=0}Qt.material=null,Qt.geometry.index=null,Qt.geometry.attributes={},Qt.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(i=>({...i,boundingBox:i.boundingBox!==null?i.boundingBox.clone():null,boundingSphere:i.boundingSphere!==null?i.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(i=>({...i})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,i,r="multiDraw",a=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let n=t.getIndex(),s=n===null?1:n.array.BYTES_PER_ELEMENT,o=1;i.wireframe&&(o=2,s=t.attributes.position.count>65535?4:2);let l=this._instanceInfo,h=this._multiDrawStarts,c=this._multiDrawCounts,d=this._mergedDrawStarts,u=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,p=this._geometryInfo,_=this.perObjectFrustumCulled,g=a.image.data,v=e.isArrayCamera?Vp:Gp;_&&(e.isArrayCamera?v.setFromArrayCamera(e):(fi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(fi,e.coordinateSystem,e.reversedDepth)));let x=0,M=0;if(this.sortObjects){fi.copy(this.matrixWorld).invert(),i0.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fi),r0.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(fi);for(let w=0,m=l.length;w<m;w++)if(l[w].visible&&l[w].active){let S=l[w].geometryIndex;this.getMatrixAt(w,fi),this.getBoundingSphereAt(S,Wi).applyMatrix4(fi);let A=!1;if(_&&(A=!v.intersectsSphere(Wi)),!A){let R=p[S],P=Wp.subVectors(Wi.center,i0).dot(r0);ul.push(R.start,R.count,P,w)}}let y=ul.list,b=this.customSort;b===null?y.sort(i.transparent?Bp:Fp):b.call(this,y,e);for(let w=0,m=y.length;w<m;w++){let S=y[w],A=S.start*s*o,R=S.count*o;r==="merged"?M>0&&d[M-1]===A&&u[M-1]===R?f[M-1]++:(d[M]=A,u[M]=R,f[M]=1,M++):(h[x]=A,c[x]=R),g[x]=S.index,x++}ul.reset()}else for(let y=0,b=l.length;y<b;y++)if(l[y].visible&&l[y].active){let w=l[y].geometryIndex,m=!1;if(_&&(this.getMatrixAt(y,fi),this.getBoundingSphereAt(w,Wi).applyMatrix4(fi),m=!v.intersectsSphere(Wi)),!m){let S=p[w],A=S.start*s*o,R=S.count*o;r==="merged"?M>0&&d[M-1]===A&&u[M-1]===R?f[M-1]++:(d[M]=A,u[M]=R,f[M]=1,M++):(h[x]=A,c[x]=R),g[x]=y,x++}}a.needsUpdate=!0,this._multiDrawCount=x,this._mergedDrawCount=M,this._multiDrawBytesPerElement=s,this._visibilityChanged=!1}onBeforeRender(e,t,i,r,a){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,r,a)}onBeforeShadow(e,t,i,r,a,n){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,a,n)}},wu=class extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ys=new I,Js=new I,a0=new it,rn=new ao,vs=new Wt,dl=new I,n0=new I,Ru=class extends kt{constructor(e=new Mt,t=new wu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Ys.fromBufferAttribute(t,r-1),Js.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ys.distanceTo(Js);e.setAttribute("lineDistance",new Qe(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vs.copy(i.boundingSphere),vs.applyMatrix4(r),vs.radius+=a,e.ray.intersectsSphere(vs)===!1)return;a0.copy(r).invert(),rn.copy(e.ray).applyMatrix4(a0);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let d=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let f=d,p=u-1;f<p;f+=l){let _=h.getX(f),g=h.getX(f+1),v=_s(this,e,rn,o,_,g,f);v&&t.push(v)}if(this.isLineLoop){let f=h.getX(u-1),p=h.getX(d),_=_s(this,e,rn,o,f,p,u-1);_&&t.push(_)}}else{let d=Math.max(0,n.start),u=Math.min(c.count,n.start+n.count);for(let f=d,p=u-1;f<p;f+=l){let _=_s(this,e,rn,o,f,f+1,f);_&&t.push(_)}if(this.isLineLoop){let f=_s(this,e,rn,o,u-1,d,u-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function _s(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(Ys.fromBufferAttribute(o,a),Js.fromBufferAttribute(o,n),i.distanceSqToSegment(Ys,Js,dl,n0)>r)return;dl.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(dl);if(!(l<t.near||l>t.far))return{distance:l,point:n0.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var s0=new I,o0=new I,qp=class extends Ru{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)s0.fromBufferAttribute(t,r),o0.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+s0.distanceTo(o0);e.setAttribute("lineDistance",new Qe(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Au=class extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},l0=new it,sh=new ao,xs=new Wt,ys=new I,Cu=class extends kt{constructor(e=new Mt,t=new Au){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xs.copy(i.boundingSphere),xs.applyMatrix4(r),xs.radius+=a,e.ray.intersectsSphere(xs)===!1)return;l0.copy(r).invert(),sh.copy(e.ray).applyMatrix4(l0);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=c,f=d;u<f;u++){let p=l.getX(u);ys.fromBufferAttribute(h,p),h0(ys,p,o,r,e,t,this)}}else{let c=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let u=c,f=d;u<f;u++)ys.fromBufferAttribute(h,u),h0(ys,u,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function h0(e,t,i,r,a,n,s){let o=sh.distanceSqToPoint(e);if(o<i){let l=new I;sh.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Pu=class extends Ai{constructor(e=[],t=Nr,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Th=class extends Ai{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$r=class extends Ai{constructor(e,t,i=wi,r,a,n,s=Lt,o=Lt,l,h=vr,c=1){if(h!==vr&&h!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Lu=class extends $r{constructor(e,t=wi,i=Nr,r,a,n=Lt,s=Lt,o,l=vr){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Iu=class extends Ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dr=class Nu extends Mt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],d=[],u=0,f=0;p("z","y","x",-1,-1,r,i,t,s,n,0),p("z","y","x",1,-1,r,i,-t,s,n,1),p("x","z","y",1,1,t,r,i,a,s,2),p("x","z","y",1,-1,t,r,-i,a,s,3),p("x","y","z",1,-1,t,i,r,a,n,4),p("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(d,2));function p(_,g,v,x,M,y,b,w,m,S,A){let R=y/m,P=b/S,N=y/2,U=b/2,F=w/2,H=m+1,j=S+1,B=0,Q=0,X=new I;for(let Y=0;Y<j;Y++){let Me=Y*P-U;for(let Pe=0;Pe<H;Pe++){let K=Pe*R-N;X[_]=K*x,X[g]=Me*M,X[v]=F,h.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[v]=w>0?1:-1,c.push(X.x,X.y,X.z),d.push(Pe/m),d.push(1-Y/S),B+=1}}for(let Y=0;Y<S;Y++)for(let Me=0;Me<m;Me++){let Pe=u+Me+H*Y,K=u+Me+H*(Y+1),k=u+(Me+1)+H*(Y+1),J=u+(Me+1)+H*Y;l.push(Pe,K,J),l.push(K,k,J),Q+=6}o.addGroup(f,Q,A),f+=Q,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Eh=class Uu extends Mt{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],c=i/2,d=Math.PI/2*t,u=i,f=2*d+u,p=r*2+n,_=a+1,g=new I,v=new I;for(let x=0;x<=p;x++){let M=0,y=0,b=0,w=0;if(x<=r){let A=x/r,R=A*Math.PI/2;y=-c-t*Math.cos(R),b=t*Math.sin(R),w=-t*Math.cos(R),M=A*d}else if(x<=r+n){let A=(x-r)/n;y=-c+A*i,b=t,w=0,M=d+A*u}else{let A=(x-r-n)/r,R=A*Math.PI/2;y=c+t*Math.sin(R),b=t*Math.cos(R),w=t*Math.sin(R),M=d+u+A*d}let m=Math.max(0,Math.min(1,M/f)),S=0;x===0?S=-.5/a:x===p&&(S=.5/a);for(let A=0;A<=a;A++){let R=A/a,P=R*Math.PI*2,N=Math.sin(P),U=Math.cos(P);v.x=-b*U,v.y=y,v.z=b*N,o.push(v.x,v.y,v.z),g.set(-b*U,w,b*N),g.normalize(),l.push(g.x,g.y,g.z),h.push(R+S,m)}if(x>0){let A=(x-1)*_;for(let R=0;R<a;R++){let P=A+R,N=A+R+1,U=x*_+R,F=x*_+R+1;s.push(P,N,U),s.push(N,F,U)}}}this.setIndex(s),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uu(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},wh=class Du extends Mt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new I,c=new ce;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let f=r+d/i*a;h.x=t*Math.cos(f),h.y=t*Math.sin(f),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[u]/t+1)/2,c.y=(s[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Du(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class Ou extends Mt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],d=[],u=[],f=[],p=0,_=[],g=r/2,v=0;x(),s===!1&&(t>0&&M(!0),i>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(f,2));function x(){let y=new I,b=new I,w=0,m=(i-t)/r;for(let S=0;S<=n;S++){let A=[],R=S/n,P=R*(i-t)+t;for(let N=0;N<=a;N++){let U=N/a,F=U*l+o,H=Math.sin(F),j=Math.cos(F);b.x=P*H,b.y=-R*r+g,b.z=P*j,d.push(b.x,b.y,b.z),y.set(H,m,j).normalize(),u.push(y.x,y.y,y.z),f.push(U,1-R),A.push(p++)}_.push(A)}for(let S=0;S<a;S++)for(let A=0;A<n;A++){let R=_[A][S],P=_[A+1][S],N=_[A+1][S+1],U=_[A][S+1];(t>0||A!==0)&&(c.push(R,P,U),w+=3),(i>0||A!==n-1)&&(c.push(P,N,U),w+=3)}h.addGroup(v,w,0),v+=w}function M(y){let b=p,w=new ce,m=new I,S=0,A=y===!0?t:i,R=y===!0?1:-1;for(let N=1;N<=a;N++)d.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),p++;let P=p;for(let N=0;N<=a;N++){let U=N/a*l+o,F=Math.cos(U),H=Math.sin(U);m.x=A*H,m.y=g*R,m.z=A*F,d.push(m.x,m.y,m.z),u.push(0,R,0),w.x=F*.5+.5,w.y=H*.5*R+.5,f.push(w.x,w.y),p++}for(let N=0;N<a;N++){let U=b+N,F=P+N;y===!0?c.push(F,F+1,U):c.push(F+1,F,U),S+=3}h.addGroup(v,S,y===!0?1:2),v+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yp=class zu extends Tn{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new zu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rh=class Fu extends Mt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),c(),this.setAttribute("position",new Qe(n,3)),this.setAttribute("normal",new Qe(n.slice(),3)),this.setAttribute("uv",new Qe(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new I,y=new I,b=new I;for(let w=0;w<i.length;w+=3)f(i[w+0],M),f(i[w+1],y),f(i[w+2],b),l(M,y,b,x)}function l(x,M,y,b){let w=b+1,m=[];for(let S=0;S<=w;S++){m[S]=[];let A=x.clone().lerp(y,S/w),R=M.clone().lerp(y,S/w),P=w-S;for(let N=0;N<=P;N++)N===0&&S===w?m[S][N]=A:m[S][N]=A.clone().lerp(R,N/P)}for(let S=0;S<w;S++)for(let A=0;A<2*(w-S)-1;A++){let R=Math.floor(A/2);A%2===0?(u(m[S][R+1]),u(m[S+1][R]),u(m[S][R])):(u(m[S][R+1]),u(m[S+1][R+1]),u(m[S+1][R]))}}function h(x){let M=new I;for(let y=0;y<n.length;y+=3)M.x=n[y+0],M.y=n[y+1],M.z=n[y+2],M.normalize().multiplyScalar(x),n[y+0]=M.x,n[y+1]=M.y,n[y+2]=M.z}function c(){let x=new I;for(let M=0;M<n.length;M+=3){x.x=n[M+0],x.y=n[M+1],x.z=n[M+2];let y=g(x)/2/Math.PI+.5,b=v(x)/Math.PI+.5;s.push(y,1-b)}p(),d()}function d(){for(let x=0;x<s.length;x+=6){let M=s[x+0],y=s[x+2],b=s[x+4],w=Math.max(M,y,b),m=Math.min(M,y,b);w>.9&&m<.1&&(M<.2&&(s[x+0]+=1),y<.2&&(s[x+2]+=1),b<.2&&(s[x+4]+=1))}}function u(x){n.push(x.x,x.y,x.z)}function f(x,M){let y=x*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let x=new I,M=new I,y=new I,b=new I,w=new ce,m=new ce,S=new ce;for(let A=0,R=0;A<n.length;A+=9,R+=6){x.set(n[A+0],n[A+1],n[A+2]),M.set(n[A+3],n[A+4],n[A+5]),y.set(n[A+6],n[A+7],n[A+8]),w.set(s[R+0],s[R+1]),m.set(s[R+2],s[R+3]),S.set(s[R+4],s[R+5]),b.copy(x).add(M).add(y).divideScalar(3);let P=g(b);_(w,R+0,x,P),_(m,R+2,M,P),_(S,R+4,y,P)}}function _(x,M,y,b){b<0&&x.x===1&&(s[M]=x.x-1),y.x===0&&y.z===0&&(s[M]=b/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function v(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fu(t.vertices,t.indices,t.radius,t.detail)}},Ms=new I,Ss=new I,fl=new I,bs=new Xs,Jp=class extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Os*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),c=new Map,d=[];for(let u=0;u<s;u+=3){a?(o[0]=a.getX(u),o[1]=a.getX(u+1),o[2]=a.getX(u+2)):(o[0]=u,o[1]=u+1,o[2]=u+2);let{a:f,b:p,c:_}=bs;if(f.fromBufferAttribute(n,o[0]),p.fromBufferAttribute(n,o[1]),_.fromBufferAttribute(n,o[2]),bs.getNormal(fl),h[0]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,h[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let g=0;g<3;g++){let v=(g+1)%3,x=h[g],M=h[v],y=bs[l[g]],b=bs[l[v]],w=`${x}_${M}`,m=`${M}_${x}`,S=c.get(m);S?(fl.dot(S.normal)<=r&&(d.push(y.x,y.y,y.z),d.push(b.x,b.y,b.z)),c.set(m,null)):c.has(w)||c.set(w,{index0:o[g],index1:o[v],normal:fl.clone()})}}for(let u of c.values())if(u){let{index0:f,index1:p}=u;Ms.fromBufferAttribute(n,f),Ss.fromBufferAttribute(n,p),d.push(Ms.x,Ms.y,Ms.z),d.push(Ss.x,Ss.y,Ss.z)}this.setAttribute("position",new Qe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},vn={};wf(vn,{ArcCurve:()=>Kp,CatmullRomCurve3:()=>Bu,CubicBezierCurve:()=>ku,CubicBezierCurve3:()=>am,EllipseCurve:()=>Ah,LineCurve:()=>Hu,LineCurve3:()=>nm,QuadraticBezierCurve:()=>Gu,QuadraticBezierCurve3:()=>Ph,SplineCurve:()=>Lh});var $i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,d=(n-h)/c;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new ce:new I);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,r=[],a=[],n=[],s=new I,o=new it;for(let u=0;u<=e;u++){let f=u/e;r[u]=this.getTangentAt(f,new I)}a[0]=new I,n[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(r[u-1],r[u]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(ot(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(s,f))}n[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos(ot(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(u=-u);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],u*f)),n[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ah=class extends $i{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new ce){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*h-u*c+this.aX,l=d*c+u*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kp=class extends Ah{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,d){let u=(s-n)/h-(o-n)/(h+c)+(o-s)/c,f=(o-s)/c-(l-s)/(c+d)+(l-o)/d;u*=c,f*=c,a(s,o,u,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var c0=new I,u0=new I,pl=new Ch,ml=new Ch,gl=new Ch,Bu=class extends $i{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(u0.subVectors(r[0],r[1]).add(r[0]),l=u0);let c=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(c0.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=c0),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(c),u),p=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(h),u);p<1e-4&&(p=1),f<1e-4&&(f=p),_<1e-4&&(_=p),pl.initNonuniformCatmullRom(l.x,c.x,d.x,h.x,f,p,_),ml.initNonuniformCatmullRom(l.y,c.y,d.y,h.y,f,p,_),gl.initNonuniformCatmullRom(l.z,c.z,d.z,h.z,f,p,_)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(l.x,c.x,d.x,h.x,this.tension),ml.initCatmullRom(l.y,c.y,d.y,h.y,this.tension),gl.initCatmullRom(l.z,c.z,d.z,h.z,this.tension));return i.set(pl.calc(o),ml.calc(o),gl.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function d0(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Zp(e,t){let i=1-e;return i*i*t}function $p(e,t){return 2*(1-e)*e*t}function Qp(e,t){return e*e*t}function cn(e,t,i,r){return Zp(e,t)+$p(e,i)+Qp(e,r)}function em(e,t){let i=1-e;return i*i*i*t}function tm(e,t){let i=1-e;return 3*i*i*e*t}function im(e,t){return 3*(1-e)*e*e*t}function rm(e,t){return e*e*e*t}function un(e,t,i,r,a){return em(e,t)+tm(e,i)+im(e,r)+rm(e,a)}var ku=class extends $i{constructor(e=new ce,t=new ce,i=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ce){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(un(e,r.x,a.x,n.x,s.x),un(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},am=class extends $i{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(un(e,r.x,a.x,n.x,s.x),un(e,r.y,a.y,n.y,s.y),un(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hu=class extends $i{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nm=class extends $i{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gu=class extends $i{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(cn(e,r.x,a.x,n.x),cn(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ph=class extends $i{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(cn(e,r.x,a.x,n.x),cn(e,r.y,a.y,n.y),cn(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lh=class extends $i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(d0(s,o.x,l.x,h.x,c.x),d0(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ce().fromArray(r))}return this}},sm=class extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vn[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new vn[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},oh=class extends sm{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Hu(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Gu(this.currentPoint.clone(),new ce(e,t),new ce(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new ku(this.currentPoint.clone(),new ce(e,t),new ce(i,r),new ce(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Lh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new Ah(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},no=class extends oh{constructor(e){super(e),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new oh().fromJSON(r))}return this}};function om(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=Vu(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=dm(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let c=o,d=l;for(let u=i;u<a;u+=i){let f=e[u],p=e[u+1];f<o&&(o=f),p<l&&(l=p),f>c&&(c=f),p>d&&(d=p)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return _n(n,s,i,o,l,h,0),s}function Vu(e,t,i,r,a){let n;if(a===bm(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=f0(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=f0(s/r|0,e[s],e[s+1],n);return n&&Na(n,n.next)&&(yn(n),n=n.next),n}function Qr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Na(i,i.next)||It(i.prev,i,i.next)===0)){if(yn(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function _n(e,t,i,r,a,n,s){if(!e)return;!s&&n&&vm(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?hm(e,r,a,n):lm(e)){t.push(l.i,e.i,h.i),yn(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=cm(Qr(e),t),_n(e,t,i,r,a,n,2)):s===2&&um(e,t,i,r,a,n):_n(Qr(e),t,i,r,a,n,1);break}}}function lm(e){let t=e.prev,i=e,r=e.next;if(It(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(a,n,s),d=Math.min(o,l,h),u=Math.max(a,n,s),f=Math.max(o,l,h),p=r.next;for(;p!==t;){if(p.x>=c&&p.x<=u&&p.y>=d&&p.y<=f&&on(a,o,n,l,s,h,p.x,p.y)&&It(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hm(e,t,i,r){let a=e.prev,n=e,s=e.next;if(It(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,d=n.y,u=s.y,f=Math.min(o,l,h),p=Math.min(c,d,u),_=Math.max(o,l,h),g=Math.max(c,d,u),v=lh(f,p,t,i,r),x=lh(_,g,t,i,r),M=e.prevZ,y=e.nextZ;for(;M&&M.z>=v&&y&&y.z<=x;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==a&&M!==s&&on(o,c,l,d,h,u,M.x,M.y)&&It(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==a&&y!==s&&on(o,c,l,d,h,u,y.x,y.y)&&It(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=v;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==a&&M!==s&&on(o,c,l,d,h,u,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==a&&y!==s&&on(o,c,l,d,h,u,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cm(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Na(r,a)&&ju(r,i,i.next,a)&&xn(r,a)&&xn(a,r)&&(t.push(r.i,i.i,a.i),yn(i),yn(i.next),i=e=a),i=i.next}while(i!==e);return Qr(i)}function um(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ym(s,o)){let l=Xu(s,o);s=Qr(s,s.next),l=Qr(l,l.next),_n(s,t,i,r,a,n,0),_n(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function dm(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=Vu(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(xm(h))}a.sort(fm);for(let n=0;n<a.length;n++)i=pm(a[n],i);return i}function fm(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function pm(e,t){let i=mm(e,t);if(!i)return t;let r=Xu(i,e);return Qr(r,r.next),Qr(i,i.next)}function mm(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(Na(e,i))return i;do{if(Na(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&Wu(a<h?r:n,a,l,h,a<h?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);xn(i,e)&&(d<c||d===c&&(i.x>s.x||i.x===s.x&&gm(s,i)))&&(s=i,c=d)}i=i.next}while(i!==o);return s}function gm(e,t){return It(e.prev,e,t.prev)<0&&It(t.next,e,e.next)<0}function vm(e,t,i,r){let a=e;do a.z===0&&(a.z=lh(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,_m(a)}function _m(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function lh(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function xm(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Wu(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function on(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&Wu(e,t,i,r,a,n,s,o)}function ym(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Mm(e,t)&&(xn(e,t)&&xn(t,e)&&Sm(e,t)&&(It(e.prev,e,t.prev)||It(e,t.prev,t))||Na(e,t)&&It(e.prev,e,e.next)>0&&It(t.prev,t,t.next)>0)}function It(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Na(e,t){return e.x===t.x&&e.y===t.y}function ju(e,t,i,r){let a=Es(It(e,t,i)),n=Es(It(e,t,r)),s=Es(It(i,r,e)),o=Es(It(i,r,t));return!!(a!==n&&s!==o||a===0&&Ts(e,i,t)||n===0&&Ts(e,r,t)||s===0&&Ts(i,e,r)||o===0&&Ts(i,t,r))}function Ts(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Es(e){return e>0?1:e<0?-1:0}function Mm(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&ju(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function xn(e,t){return It(e.prev,e,e.next)<0?It(e,t,e.next)>=0&&It(e,e.prev,t)>=0:It(e,t,e.prev)<0||It(e,e.next,t)<0}function Sm(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Xu(e,t){let i=hh(e.i,e.x,e.y),r=hh(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function f0(e,t,i,r){let a=hh(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function yn(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function hh(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bm(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Tm=class{static triangulate(e,t,i=2){return om(e,t,i)}},qr=class qu{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return qu.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];p0(t),m0(r,t);let s=t.length;i.forEach(p0);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,m0(r,i[l]);let o=Tm.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function p0(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function m0(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Ih=class Yu extends Mt{constructor(t=new no([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,u=i.bevelEnabled!==void 0?i.bevelEnabled:!0,f=i.bevelThickness!==void 0?i.bevelThickness:.2,p=i.bevelSize!==void 0?i.bevelSize:f-.1,_=i.bevelOffset!==void 0?i.bevelOffset:0,g=i.bevelSegments!==void 0?i.bevelSegments:3,v=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:Em,M,y=!1,b,w,m,S;if(v){M=v.getSpacedPoints(c),y=!0,u=!1;let ee=v.isCatmullRomCurve3?v.closed:!1;b=v.computeFrenetFrames(c,ee),w=new I,m=new I,S=new I}u||(g=0,f=0,p=0,_=0);let A=o.extractPoints(h),R=A.shape,P=A.holes;!qr.isClockWise(R)&&(R=R.reverse());for(let ee=0,te=P.length;ee<te;ee++){let re=P[ee];qr.isClockWise(re)&&(P[ee]=re.reverse())}function N(ee){let te=10000000000000001e-36,re=ee[0];for(let de=1;de<=ee.length;de++){let xe=de%ee.length,ge=ee[xe],De=ge.x-re.x,Oe=ge.y-re.y,Ue=De*De+Oe*Oe,qe=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(re.x),Math.abs(re.y)),D=te*qe*qe;if(Ue<=D){ee.splice(xe,1),de--;continue}re=ge}}N(R),P.forEach(N);let U=P.length,F=R;for(let ee=0;ee<U;ee++){let te=P[ee];R=R.concat(te)}function H(ee,te,re){return te||mt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(te,re)}let j=R.length;function B(ee,te,re){let de,xe,ge,De=ee.x-te.x,Oe=ee.y-te.y,Ue=re.x-ee.x,qe=re.y-ee.y,D=De*De+Oe*Oe,Rt=De*qe-Oe*Ue;if(Math.abs(Rt)>Number.EPSILON){let Ke=Math.sqrt(D),nt=Math.sqrt(Ue*Ue+qe*qe),fe=te.x-Oe/Ke,dt=te.y+De/Ke,He=re.x-qe/nt,et=re.y+Ue/nt,Ft=((He-fe)*qe-(et-dt)*Ue)/(De*qe-Oe*Ue);de=fe+De*Ft-ee.x,xe=dt+Oe*Ft-ee.y;let C=de*de+xe*xe;if(C<=2)return new ce(de,xe);ge=Math.sqrt(C/2)}else{let Ke=!1;De>Number.EPSILON?Ue>Number.EPSILON&&(Ke=!0):De<-Number.EPSILON?Ue<-Number.EPSILON&&(Ke=!0):Math.sign(Oe)===Math.sign(qe)&&(Ke=!0),Ke?(de=-Oe,xe=De,ge=Math.sqrt(D)):(de=De,xe=Oe,ge=Math.sqrt(D/2))}return new ce(de/ge,xe/ge)}let Q=[];for(let ee=0,te=F.length,re=te-1,de=ee+1;ee<te;ee++,re++,de++)re===te&&(re=0),de===te&&(de=0),Q[ee]=B(F[ee],F[re],F[de]);let X=[],Y,Me=Q.concat();for(let ee=0,te=U;ee<te;ee++){let re=P[ee];Y=[];for(let de=0,xe=re.length,ge=xe-1,De=de+1;de<xe;de++,ge++,De++)ge===xe&&(ge=0),De===xe&&(De=0),Y[de]=B(re[de],re[ge],re[De]);X.push(Y),Me=Me.concat(Y)}let Pe;if(g===0)Pe=qr.triangulateShape(F,P);else{let ee=[],te=[];for(let re=0;re<g;re++){let de=re/g,xe=f*Math.cos(de*Math.PI/2),ge=p*Math.sin(de*Math.PI/2)+_;for(let De=0,Oe=F.length;De<Oe;De++){let Ue=H(F[De],Q[De],ge);Z(Ue.x,Ue.y,-xe),de===0&&ee.push(Ue)}for(let De=0,Oe=U;De<Oe;De++){let Ue=P[De];Y=X[De];let qe=[];for(let D=0,Rt=Ue.length;D<Rt;D++){let Ke=H(Ue[D],Y[D],ge);Z(Ke.x,Ke.y,-xe),de===0&&qe.push(Ke)}de===0&&te.push(qe)}}Pe=qr.triangulateShape(ee,te)}let K=Pe.length,k=p+_;for(let ee=0;ee<j;ee++){let te=u?H(R[ee],Me[ee],k):R[ee];y?(m.copy(b.normals[0]).multiplyScalar(te.x),w.copy(b.binormals[0]).multiplyScalar(te.y),S.copy(M[0]).add(m).add(w),Z(S.x,S.y,S.z)):Z(te.x,te.y,0)}for(let ee=1;ee<=c;ee++)for(let te=0;te<j;te++){let re=u?H(R[te],Me[te],k):R[te];y?(m.copy(b.normals[ee]).multiplyScalar(re.x),w.copy(b.binormals[ee]).multiplyScalar(re.y),S.copy(M[ee]).add(m).add(w),Z(S.x,S.y,S.z)):Z(re.x,re.y,d/c*ee)}for(let ee=g-1;ee>=0;ee--){let te=ee/g,re=f*Math.cos(te*Math.PI/2),de=p*Math.sin(te*Math.PI/2)+_;for(let xe=0,ge=F.length;xe<ge;xe++){let De=H(F[xe],Q[xe],de);Z(De.x,De.y,d+re)}for(let xe=0,ge=P.length;xe<ge;xe++){let De=P[xe];Y=X[xe];for(let Oe=0,Ue=De.length;Oe<Ue;Oe++){let qe=H(De[Oe],Y[Oe],de);y?Z(qe.x,qe.y+M[c-1].y,M[c-1].x+re):Z(qe.x,qe.y,d+re)}}}J(),ie();function J(){let ee=a.length/3;if(u){let te=0,re=j*te;for(let de=0;de<K;de++){let xe=Pe[de];ve(xe[2]+re,xe[1]+re,xe[0]+re)}te=c+g*2,re=j*te;for(let de=0;de<K;de++){let xe=Pe[de];ve(xe[0]+re,xe[1]+re,xe[2]+re)}}else{for(let te=0;te<K;te++){let re=Pe[te];ve(re[2],re[1],re[0])}for(let te=0;te<K;te++){let re=Pe[te];ve(re[0]+j*c,re[1]+j*c,re[2]+j*c)}}r.addGroup(ee,a.length/3-ee,0)}function ie(){let ee=a.length/3,te=0;ae(F,te),te+=F.length;for(let re=0,de=P.length;re<de;re++){let xe=P[re];ae(xe,te),te+=xe.length}r.addGroup(ee,a.length/3-ee,1)}function ae(ee,te){let re=ee.length;for(;--re>=0;){let de=re,xe=re-1;xe<0&&(xe=ee.length-1);for(let ge=0,De=c+g*2;ge<De;ge++){let Oe=j*ge,Ue=j*(ge+1),qe=te+de+Oe,D=te+xe+Oe,Rt=te+xe+Ue,Ke=te+de+Ue;Be(qe,D,Rt,Ke)}}}function Z(ee,te,re){l.push(ee),l.push(te),l.push(re)}function ve(ee,te,re){_e(ee),_e(te),_e(re);let de=a.length/3,xe=x.generateTopUV(r,a,de-3,de-2,de-1);rt(xe[0]),rt(xe[1]),rt(xe[2])}function Be(ee,te,re,de){_e(ee),_e(te),_e(de),_e(te),_e(re),_e(de);let xe=a.length/3,ge=x.generateSideWallUV(r,a,xe-6,xe-3,xe-2,xe-1);rt(ge[0]),rt(ge[1]),rt(ge[3]),rt(ge[1]),rt(ge[2]),rt(ge[3])}function _e(ee){a.push(l[ee*3+0]),a.push(l[ee*3+1]),a.push(l[ee*3+2])}function rt(ee){n.push(ee.x),n.push(ee.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return wm(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new vn[a.type]().fromJSON(a)),new Yu(r,t.options)}},Em={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new ce(n,s),new ce(o,l),new ce(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],d=t[r*3+2],u=t[a*3],f=t[a*3+1],p=t[a*3+2],_=t[n*3],g=t[n*3+1],v=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new ce(s,1-l),new ce(h,1-d),new ce(u,1-p),new ce(_,1-v)]:[new ce(o,1-l),new ce(c,1-d),new ce(f,1-p),new ce(g,1-v)]}};function wm(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var Rm=class Ju extends Rh{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Ju(t.radius,t.detail)}},so=class Ku extends Mt{constructor(t=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=ot(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,d=new I,u=new ce,f=new I,p=new I,_=new I,g=0,v=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,v=t[x+1].y-t[x].y,f.x=v*1,f.y=-g,f.z=v*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,v=t[x+1].y-t[x].y,f.x=v*1,f.y=-g,f.z=v*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=i;x++){let M=r+x*c*a,y=Math.sin(M),b=Math.cos(M);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*y,d.y=t[w].y,d.z=t[w].x*b,s.push(d.x,d.y,d.z),u.x=x/i,u.y=w/(t.length-1),o.push(u.x,u.y);let m=l[3*w+0]*y,S=l[3*w+1],A=l[3*w+0]*b;h.push(m,S,A)}}for(let x=0;x<i;x++)for(let M=0;M<t.length-1;M++){let y=M+x*t.length,b=y,w=y+t.length,m=y+t.length+1,S=y+1;n.push(b,w,S),n.push(m,S,w)}this.setIndex(n),this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(o,2)),this.setAttribute("normal",new Qe(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ku(t.points,t.segments,t.phiStart,t.phiLength)}},Am=class Zu extends Rh{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Zu(t.radius,t.detail)}},En=class $u extends Mt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,d=t/o,u=i/l,f=[],p=[],_=[],g=[];for(let v=0;v<c;v++){let x=v*u-s;for(let M=0;M<h;M++){let y=M*d-n;p.push(y,-x,0),_.push(0,0,1),g.push(M/o),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let M=x+h*v,y=x+h*(v+1),b=x+1+h*(v+1),w=x+1+h*v;f.push(M,y,w),f.push(y,b,w)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $u(t.width,t.height,t.widthSegments,t.heightSegments)}},Cm=class Qu extends Mt{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],d=t,u=(i-t)/a,f=new I,p=new ce;for(let _=0;_<=a;_++){for(let g=0;g<=r;g++){let v=n+g/r*s;f.x=d*Math.cos(v),f.y=d*Math.sin(v),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/i+1)/2,p.y=(f.y/i+1)/2,c.push(p.x,p.y)}d+=u}for(let _=0;_<a;_++){let g=_*(r+1);for(let v=0;v<r;v++){let x=v+g,M=x,y=x+r+1,b=x+r+2,w=x+1;o.push(M,y,w),o.push(y,b,w)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Pm=class ed extends Mt{constructor(t=new no([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(n,3)),this.setAttribute("uv",new Qe(s,2));function h(c){let d=a.length/3,u=c.extractPoints(i),f=u.shape,p=u.holes;qr.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,v=p.length;g<v;g++){let x=p[g];qr.isClockWise(x)===!0&&(p[g]=x.reverse())}let _=qr.triangulateShape(f,p);for(let g=0,v=p.length;g<v;g++){let x=p[g];f=f.concat(x)}for(let g=0,v=f.length;g<v;g++){let x=f[g];a.push(x.x,x.y,0),n.push(0,0,1),s.push(x.x,x.y)}for(let g=0,v=_.length;g<v;g++){let x=_[g],M=x[0]+d,y=x[1]+d,b=x[2]+d;r.push(M,y,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return Lm(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new ed(r,t.curveSegments)}};function Lm(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var oo=class td extends Mt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],d=new I,u=new I,f=[],p=[],_=[],g=[];for(let v=0;v<=r;v++){let x=[],M=v/r,y=s+M*o,b=t*Math.cos(y),w=Math.sqrt(t*t-b*b),m=0;v===0&&s===0?m=.5/i:v===r&&l===Math.PI&&(m=-.5/i);for(let S=0;S<=i;S++){let A=S/i,R=a+A*n;d.x=-w*Math.cos(R),d.y=b,d.z=w*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(A+m,1-M),x.push(h++)}c.push(x)}for(let v=0;v<r;v++)for(let x=0;x<i;x++){let M=c[v][x+1],y=c[v][x],b=c[v+1][x],w=c[v+1][x+1];(v!==0||s>0)&&f.push(M,y,w),(v!==r-1||l<Math.PI)&&f.push(y,b,w)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new td(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Im=class id extends Rh{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new id(t.radius,t.detail)}},Nh=class rd extends Mt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=new I,f=new I,p=new I;for(let _=0;_<=r;_++){let g=s+_/r*o;for(let v=0;v<=a;v++){let x=v/a*n;f.x=(t+i*Math.cos(g))*Math.cos(x),f.y=(t+i*Math.cos(g))*Math.sin(x),f.z=i*Math.sin(g),h.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),c.push(p.x,p.y,p.z),d.push(v/a),d.push(_/r)}}for(let _=1;_<=r;_++)for(let g=1;g<=a;g++){let v=(a+1)*_+g-1,x=(a+1)*(_-1)+g-1,M=(a+1)*(_-1)+g,y=(a+1)*_+g;l.push(v,x,y),l.push(x,M,y)}this.setIndex(l),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rd(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Nm=class ad extends Mt{constructor(t=new Ph(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new I,l=new I,h=new ce,c=new I,d=[],u=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(f,2));function _(){for(let M=0;M<i;M++)g(M);g(n===!1?i:0),x(),v()}function g(M){c=t.getPointAt(M/i,c);let y=s.normals[M],b=s.binormals[M];for(let w=0;w<=a;w++){let m=w/a*Math.PI*2,S=Math.sin(m),A=-Math.cos(m);l.x=A*y.x+S*b.x,l.y=A*y.y+S*b.y,l.z=A*y.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,d.push(o.x,o.y,o.z)}}function v(){for(let M=1;M<=i;M++)for(let y=1;y<=a;y++){let b=(a+1)*(M-1)+(y-1),w=(a+1)*M+(y-1),m=(a+1)*M+y,S=(a+1)*(M-1)+y;p.push(b,w,S),p.push(w,m,S)}}function x(){for(let M=0;M<=i;M++)for(let y=0;y<=a;y++)h.x=M/i,h.y=y/a,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ad(new vn[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Um=class extends Zi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ua(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(g0(a))a.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(g0(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function ni(e){let t={};for(let i=0;i<e.length;i++){let r=Ua(e[i]);for(let a in r)t[a]=r[a]}return t}function g0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Dm(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function nd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ht.workingColorSpace}var Om={clone:Ua,merge:ni},zm=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`,Fm=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`,Fi=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ua(e.uniforms),this.uniformsGroups=Dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(r.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(r.value);break;case"v3":this.uniforms[i].value=new I().fromArray(r.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new it().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bm=class extends Fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ki=class extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hs,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lo=class extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hs,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=dh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},km=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ho=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hm=class extends ho{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vl=new it,v0=new I,_0=new I,Uh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;v0.setFromMatrixPosition(e.matrixWorld),t.position.copy(v0),_0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(vl,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===gn||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ws=new I,Rs=new Bi,Xi=new I,sd=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ws,Rs,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ws,Rs,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ws,Rs,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ws,Rs,Xi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Pr=new I,x0=new ce,y0=new ce,yi=class extends sd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,t){return this.getViewBounds(e,x0,y0),t.subVectors(y0,x0)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Os*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gm=class extends Uh{constructor(){super(new yi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=js*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Vm=class extends ho{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new Gm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wm=class extends Uh{constructor(){super(new yi(90,1,.5,500)),this.isPointLightShadow=!0}},od=class extends ho{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Wm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Dh=class extends sd{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jm=class extends Uh{constructor(){super(new Dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xm=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new jm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ld=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ta=-90,Ea=1,co=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yi(Ta,Ea,e,t);r.layers=this.layers,this.add(r);let a=new yi(Ta,Ea,e,t);a.layers=this.layers,this.add(a);let n=new yi(Ta,Ea,e,t);n.layers=this.layers,this.add(n);let s=new yi(Ta,Ea,e,t);s.layers=this.layers,this.add(s);let o=new yi(Ta,Ea,e,t);o.layers=this.layers,this.add(o);let l=new yi(Ta,Ea,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===gn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let p=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=p,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},qm=class extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cr=Ym();function Ym(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,n[l]=h|c}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}function Jm(e){Math.abs(e)>65504&&Xe("DataUtils.toHalfFloat(): Value out of range."),e=ot(e,-65504,65504),cr.floatView[0]=e;let t=cr.uint32View[0],i=t>>23&511;return cr.baseTable[i]+((t&8388607)>>cr.shiftTable[i])}function Km(e){let t=e>>10;return cr.uint32View[0]=cr.mantissaTable[cr.offsetTable[t]+(e&1023)]+cr.exponentTable[t],cr.floatView[0]}var Zm=class{static toHalfFloat(e){return Jm(e)}static fromHalfFloat(e){return Km(e)}};function M0(e,t,i,r){let a=$m(r);switch(i){case eu:return e*t;case eo:return e*t/a.components*a.byteLength;case to:return e*t/a.components*a.byteLength;case Ur:return e*t*2/a.components*a.byteLength;case vh:return e*t*2/a.components*a.byteLength;case tu:return e*t*3/a.components*a.byteLength;case pi:return e*t*4/a.components*a.byteLength;case _h:return e*t*4/a.components*a.byteLength;case Is:case Ns:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Us:case Ds:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Il:return Math.max(e,16)*Math.max(t,8)/4;case Cl:case Ll:return Math.max(e,8)*Math.max(t,8)/2;case Nl:case Ul:case Ol:case zl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Bs:case Fl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ql:case eh:case th:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ih:case rh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ks:case ah:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function $m(e){switch(e){case Mi:case K0:return{byteLength:1,components:1};case pn:case Z0:case zi:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case wi:case ph:case oi:return{byteLength:4,components:1};case $0:case Q0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hd(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Qm(e){let t=new WeakMap;function i(l,h){let c=l.array,d=l.usage,u=c.byteLength,f=e.createBuffer();e.bindBuffer(h,f),e.bufferData(h,c,d),l.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,c){let d=h.array,u=h.updateRanges;if(e.bindBuffer(c,l),u.length===0)e.bufferSubData(c,0,d);else{u.sort(a);let f=0;for(let p=1;p<u.length;p++){let _=u[f],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let g=u[p];e.bufferSubData(c,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,i(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,l,h),c.version=l.version}}return{get:n,remove:s,update:o}}var eg=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`,tg=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (ατ)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids ατ == 0. Could also do ατ =1-ατ
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`,ig=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`,rg=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`,ag=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`,ng=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`,sg=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;

	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif

	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif

	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( STANDARD )

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );

		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );

		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );

	#endif

#endif
`,og=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`,lg=`
#ifdef USE_BATCHING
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

#endif
`,hg=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`,cg=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`,ug=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`,dg=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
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

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`,fg=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/publication/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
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

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`,pg=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`,mg=`
#if NUM_CLIPPING_PLANES > 0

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

#endif
`,gg=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`,vg=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`,_g=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`,xg=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`,yg=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`,Mg=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`,Sg=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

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

#endif
`,bg=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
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

#define inverseTransformDirection transformDirectionByInverseViewMatrix // @deprecated r185

vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );

}

vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`,Tg=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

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

#endif
`,Eg=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`,wg=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`,Rg=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`,Ag=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`,Cg=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`,Pg=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`,Lg=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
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

#endif
`,Ig=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;

	#ifdef ENVMAP_TYPE_PMREM

		// Invert PMREMGenerator.lodToRoughness(). Matches Filament's perceptualRoughnessToLod().
		// https://github.com/google/filament/blob/main/shaders/src/surface_light_indirect.fs
		float roughnessToMip( const in float roughness ) {

			float r = clamp( roughness, 0.0, 1.0 );

			return ENVMAP_MAX_LOD * r * ( 2.0 - r );

		}

	#endif

#endif
`,Ng=`
#ifdef USE_ENVMAP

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

#endif
`,Ug=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`,Dg=`
#ifdef USE_ENVMAP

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

#endif
`,Og=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`,zg=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`,Fg=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`,Bg=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`,kg=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( textureLod( gradientMap, coord, 0.0 ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`,Hg=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`,Gg=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`,Vg=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`,Wg=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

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

	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {

		// GGX prefiltering of a sharp sky/ground horizon: Student-t marginal at low roughness, cosine irradiance at roughness = 1
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );

		// Box filtered over the pixel footprint, so the horizon doesn't alias on smooth surfaces
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );

		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;

	}

#endif

// Physical materials reflect ambient and hemisphere lights as a distant environment, looked up like getIBLRadiance()
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {

	// A uniform environment reflects its irradiance / PI at any roughness
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;

	#if ( NUM_HEMI_LIGHTS > 0 )

		// Mixing the lookup with the normal is more accurate for rough objects, see getIBLRadiance()
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );

		}
		#pragma unroll_loop_end

	#endif

	return radiance;

}

#include <lightprobes_pars_fragment>
`,jg=`
#ifdef USE_ANISOTROPY

	// https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );

		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

	}

#endif

#ifdef USE_ENVMAP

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

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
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

				// The retroreflective lobe returns light toward its source, so the environment is sampled along the view direction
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

				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

		#ifdef USE_RETROREFLECTION

			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

				#ifdef ENVMAP_TYPE_PMREM

					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );

				#else

					return vec3( 0.0 );

				#endif

			}

		#endif

	#endif

#endif
`,Xg=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`,qg=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`,Yg=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`,Jg=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`,Kg=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

// Minimum roughness, so even a perfect mirror samples a prefiltered level of the environment map.
// Matches Filament's desktop MIN_PERCEPTUAL_ROUGHNESS: https://github.com/google/filament/blob/main/shaders/src/surface_material.fs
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

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`,Zg=`

uniform sampler2D dfgLUT;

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

// temporary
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

	// Portsmouth et al. 2025, "EON: A Practical Energy-Preserving Rough Diffuse BRDF"
	// https://jcgt.org/published/0014/01/06/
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

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney’s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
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

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

		float alpha = pow2( roughness ); // UE4's roughness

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
	float roughness = max( material.roughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

	float alpha = pow2( roughness ); // UE4's roughness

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

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/main/shaders/src/surface_brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/main/shaders/src/surface_brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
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

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF".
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;

	return specularColor * fab.x + specularF90 * fab.y;

}

// Fdez-Agüera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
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

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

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
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;

		vec2 uv = LTC_Uv( normal, viewDir, roughness );

		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );

		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );

		#ifdef USE_CLEARCOAT

			vec3 Ncc = geometryClearcoatNormal;

			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );

			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );

			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);

			// LTC Fresnel Approximation for clearcoat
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

		// Minimal Retroreflective Microfacet Model:
		// https://jcgt.org/published/0015/01/04/
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );

		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );

	#endif

	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;

	// Light reflected by the specular interface is not available to the diffuse layer ( glTF fresnel_mix )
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

	// Energy reflected by the specular lobe is not available to the diffuse layer
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		// Irradiance has already integrated the cosine term, so use the directional
		// albedo to approximate EON under locally uniform incident radiance.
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

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {

	#ifdef USE_CLEARCOAT

		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );

	#endif

	// Compute multiscattering separately for dielectric and metallic, then mix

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

	// Mix based on metalness
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );

	// The multiple scattering lobe has the shape of the single scattering lobe, so it scales the radiance, see
	// Turquin, "Practical multiple scattering compensation for microfacet models"
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );

	#ifdef USE_SHEEN

		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;

		indirectSpecular *= sheenEnergyComp;

	#endif

	reflectedLight.indirectSpecular += indirectSpecular;

}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}

// Jimenez et al. 2016, "Practical Realtime Strategies for Accurate Indirect Occlusion"
// Light surfaces bounce light back into their crevices, so they darken less
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {

	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;

	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );

}
`,$g=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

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

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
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

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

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

		// Sample the last grid whose cells contain the fragment.

		int probeGrid = - 1;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {

			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;

		}
		#pragma unroll_loop_end

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {

			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	// Same lookups as the environment map in lights_fragment_maps
	#ifdef USE_ANISOTROPY

		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

	#else

		vec3 radianceNormal = geometryNormal;

	#endif

	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );

	#ifdef USE_RETROREFLECTION

		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );

	#endif

	vec3 clearcoatRadiance = vec3( 0.0 );

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`,Qg=`
#if defined( RE_IndirectDiffuse )

	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

		irradiance += lightMapIrradiance;

	#endif

	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )

		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )

			irradiance += getIBLIrradiance( geometryNormal );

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

#endif
`,e1=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`,t1=`
#if NUM_LIGHT_PROBE_GRIDS > 0

// Single atlas 3D texture that stores all 7 SH sub-volumes stacked along Z.
// Atlas depth = 7 * ( nz + 2 ) where nz = probesResolution.z.
// Each sub-volume occupies ( nz + 2 ) slices: 1 padding + nz data + 1 padding.
// Padding is a copy of the first / last data slice and prevents color bleeding
// when the hardware linear filter reads across a sub-volume boundary.
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];

uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];

bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {

	vec3 spacing = ( probesMax - probesMin ) / probesResolution;

	// An axis with a single probe isn't offset along the normal, since that offset would span the whole grid.

	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );

	// Grow the bounds by 1% of a cell, so fragments on the bounds aren't left out by
	// precision errors or samples outside of the triangle.

	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );

}

vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {

	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;

	// Offset sample position along normal by half a probe spacing
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;

	// The bounds hold one cell per probe, so they map directly to the probe grid.
	// Clamp to the texel centers of the outermost probes (XY and Z).
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );

	// Atlas UV mapping along Z:
	//   paddedSlices = nz + 2  (1 padding texel at each end of every sub-volume)
	//   atlasDepth   = 7 * paddedSlices
	//   For sub-volume t the first DATA texel sits at atlas slice t*paddedSlices + 1.
	//   Given probe-grid texel-centre UVZ = ( iz + 0.5 ) / nz the atlas UV is:
	//     atlasUvZ = ( uvw.z * nz + t * paddedSlices + 1 ) / atlasDepth
	//
	// uvZBase encodes the nz-scaled Z plus the intra-volume offset (+ 1 for padding),
	// so adding t*paddedSlices steps to each successive sub-volume.
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;

	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );

	// Unpack 9 vec3 SH L2 coefficients
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;

	// Evaluate L2 irradiance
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

#endif
`,i1=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`,r1=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`,a1=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`,n1=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`,s1=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`,o1=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`,l1=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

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

#endif
`,h1=`
#if defined( USE_POINTS_UV )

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

#endif
`,c1=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`,u1=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`,d1=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`,f1=`
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting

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

#endif
`,p1=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`,m1=`
#ifdef USE_MORPHTARGETS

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

#endif
`,g1=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`,v1=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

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

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`,_1=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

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

#endif
`,x1=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`,y1=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`,M1=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

		#ifdef FLIP_SIDED

			vBitangent = - vBitangent;

		#endif

	#endif

#endif
`,S1=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`,b1=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`,T1=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`,E1=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`,w1=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`,R1=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`,A1=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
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
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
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

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;

	#else

		return depth * ( near - far ) - near;

	#endif
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return ( near * far ) / ( ( near - far ) * depth - near );

	#else

		return ( near * far ) / ( ( far - near ) * depth - far );

	#endif
}
`,C1=`
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`,P1=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`,L1=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`,I1=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`,N1=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`,U1=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`,D1=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// must match the cascade count in SunLightShadow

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

		// Interleaved Gradient Noise for randomizing sampling patterns
		float interleavedGradientNoise( vec2 position ) {

			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );

		}

		// Vogel disk sampling for uniform circular distribution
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

				// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
				// 5 samples using Vogel disk + IGN = effectively 20 filtered taps with better distribution
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;

				// Use IGN to rotate sampling pattern per pixel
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

				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;

				float mean = distribution.x;
				float variance = distribution.y * distribution.y;

				#ifdef USE_REVERSED_DEPTH_BUFFER

					float hard_shadow = step( mean, shadowCoord.z );

				#else

					float hard_shadow = step( shadowCoord.z, mean );

				#endif
				
				// Early return if fully lit
				if ( hard_shadow == 1.0 ) {

					shadow = 1.0;

				} else {

					// Variance must be non-zero to avoid division by zero
					variance = max( variance, 0.0000001 );

					// Distance from mean
					float d = shadowCoord.z - mean;

					// Chebyshev's inequality for upper bound on probability
					float p_max = variance / ( variance + d * d );

					// Reduce light bleeding by remapping [amount, 1] to [0, 1]
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );

					shadow = max( hard_shadow, p_max );

				}

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#else // SHADOWMAP_TYPE_BASIC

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

				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;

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

			// walk the cascades back to front so each fade band can blend with the shadow behind it

			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {

				// ( begin, end, fade start ) view depths of the cascade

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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// Direction from light to fragment
		vec3 bd3D = normalize( lightToPosition );

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// Each sample is compared against the depth of the point next to the fragment in its direction,
			// on whichever face of the cube it falls, so the comparison is the same on every face. A face
			// stores the depth along its own axis, which for the point at direction * lightDistance is
			// lightDistance * max( |x|, |y|, |z| ) of the direction, and perspective depth is a + b / z.
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#else

				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#endif

			// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
			// Use Vogel disk + IGN sampling for better quality
			float texelSize = shadowRadius / shadowMapSize.x;

			// Build a tangent-space coordinate system for applying offsets
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );

			// Use IGN to rotate sampling pattern per pixel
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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// viewZ to perspective depth

			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;

			// Direction from light to fragment
			vec3 bd3D = normalize( lightToPosition );

			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				depth = 1.0 - depth;

			#endif

			shadow = step( dp, depth );

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	#endif

	#endif

#endif
`,O1=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// cascade selection and shadow coordinates are computed per fragment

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`,z1=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	#ifdef HAS_NORMAL

		// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.

		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

	#else

		vec3 shadowWorldNormal = vec3( 0.0 ); // fallback, see #21483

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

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

#endif


`,F1=`
float getShadowMask() {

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`,B1=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`,k1=`
#ifdef USE_SKINNING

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

#endif
`,H1=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`,G1=`
#ifdef USE_SKINNING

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

#endif
`,V1=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`,W1=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`,j1=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`,X1=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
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

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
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

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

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

vec3 CustomToneMapping( vec3 color ) { return color; }
`,q1=`
#ifdef USE_TRANSMISSION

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

#endif
`,Y1=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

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

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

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

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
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

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +∞, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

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

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`,J1=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`,K1=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`,Z1=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`,$1=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`,Q1=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,ev=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`,tv=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,iv=`

uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;

varying vec3 vWorldDirection;

#include <envmap_common_pars_fragment>

#ifndef ENVMAP_TYPE_PMREM

// Samples beyond the edges of a face continue in its plane.
vec3 cubeDirection( int axis, float side, vec2 uv ) {

	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;

}

vec4 sampleBlurred( vec3 direction ) {

	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;

	// Fold the cubic weights into two bilinear samples per axis.
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);

}

#endif

void main() {

	#ifdef ENVMAP_TYPE_PMREM

		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );

	#else

		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;

		if ( backgroundBlurriness > 0.0 ) {

			texColor = sampleBlurred( direction );

		} else {

			texColor = textureCube( envMap, direction );

		}

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`,rv=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,av=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`,nv=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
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

}
`,sv=`
#if DEPTH_PACKING == 3200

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

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		// TODO Deprecate
		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`,ov=`
#define DISTANCE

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

}
`,lv=`
#define DISTANCE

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
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );

}
`,hv=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,cv=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`,uv=`
uniform float scale;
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

}
`,dv=`
uniform vec3 diffuse;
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

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`,fv=`
#include <common>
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

}
`,pv=`
uniform vec3 diffuse;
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

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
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

}
`,mv=`
#define LAMBERT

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

}
`,gv=`
#define LAMBERT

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

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`,vv=`
#define MATCAP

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

}
`,_v=`
#define MATCAP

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
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`,xv=`
#define NORMAL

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

}
`,yv=`
#define NORMAL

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

}
`,Mv=`
#define PHONG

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

}
`,Sv=`
#define PHONG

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

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`,bv=`
#define STANDARD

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
}
`,Tv=`
#define STANDARD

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

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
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

}
`,Ev=`
#define TOON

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

}
`,wv=`
#define TOON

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

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`,Rv=`
uniform float size;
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

}
`,Av=`
uniform vec3 diffuse;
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

}
`,Cv=`
#include <common>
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

}
`,Pv=`
uniform vec3 color;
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

}
`,Lv=`
uniform float rotation;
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

}
`,Iv=`
uniform vec3 diffuse;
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

}
`,at={alphahash_fragment:eg,alphahash_pars_fragment:tg,alphamap_fragment:ig,alphamap_pars_fragment:rg,alphatest_fragment:ag,alphatest_pars_fragment:ng,aomap_fragment:sg,aomap_pars_fragment:og,batching_pars_vertex:lg,batching_vertex:hg,begin_vertex:cg,beginnormal_vertex:ug,bsdfs:dg,iridescence_fragment:fg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:vg,clipping_planes_vertex:_g,color_fragment:xg,color_pars_fragment:yg,color_pars_vertex:Mg,color_vertex:Sg,common:bg,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Eg,displacementmap_vertex:wg,emissivemap_fragment:Rg,emissivemap_pars_fragment:Ag,colorspace_fragment:Cg,colorspace_pars_fragment:Pg,envmap_fragment:Lg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Ng,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:jg,envmap_vertex:Dg,fog_vertex:Og,fog_pars_vertex:zg,fog_fragment:Fg,fog_pars_fragment:Bg,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Wg,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:Yg,lights_phong_pars_fragment:Jg,lights_physical_fragment:Kg,lights_physical_pars_fragment:Zg,lights_fragment_begin:$g,lights_fragment_maps:Qg,lights_fragment_end:e1,lightprobes_pars_fragment:t1,logdepthbuf_fragment:i1,logdepthbuf_pars_fragment:r1,logdepthbuf_pars_vertex:a1,logdepthbuf_vertex:n1,map_fragment:s1,map_pars_fragment:o1,map_particle_fragment:l1,map_particle_pars_fragment:h1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:u1,morphinstance_vertex:d1,morphcolor_vertex:f1,morphnormal_vertex:p1,morphtarget_pars_vertex:m1,morphtarget_vertex:g1,normal_fragment_begin:v1,normal_fragment_maps:_1,normal_pars_fragment:x1,normal_pars_vertex:y1,normal_vertex:M1,normalmap_pars_fragment:S1,clearcoat_normal_fragment_begin:b1,clearcoat_normal_fragment_maps:T1,clearcoat_pars_fragment:E1,iridescence_pars_fragment:w1,opaque_fragment:R1,packing:A1,premultiplied_alpha_fragment:C1,project_vertex:P1,dithering_fragment:L1,dithering_pars_fragment:I1,roughnessmap_fragment:N1,roughnessmap_pars_fragment:U1,shadowmap_pars_fragment:D1,shadowmap_pars_vertex:O1,shadowmap_vertex:z1,shadowmask_pars_fragment:F1,skinbase_vertex:B1,skinning_pars_vertex:k1,skinning_vertex:H1,skinnormal_vertex:G1,specularmap_fragment:V1,specularmap_pars_fragment:W1,tonemapping_fragment:j1,tonemapping_pars_fragment:X1,transmission_fragment:q1,transmission_pars_fragment:Y1,uv_pars_fragment:J1,uv_pars_vertex:K1,uv_vertex:Z1,worldpos_vertex:$1,background_vert:Q1,background_frag:ev,backgroundCube_vert:tv,backgroundCube_frag:iv,cube_vert:rv,cube_frag:av,depth_vert:nv,depth_frag:sv,distance_vert:ov,distance_frag:lv,equirect_vert:hv,equirect_frag:cv,linedashed_vert:uv,linedashed_frag:dv,meshbasic_vert:fv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:vv,meshmatcap_frag:_v,meshnormal_vert:xv,meshnormal_frag:yv,meshphong_vert:Mv,meshphong_frag:Sv,meshphysical_vert:bv,meshphysical_frag:Tv,meshtoon_vert:Ev,meshtoon_frag:wv,points_vert:Rv,points_frag:Av,shadow_vert:Cv,shadow_frag:Pv,sprite_vert:Lv,sprite_frag:Iv},uo=class extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Pu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Dr(5,5,5),a=new Fi({name:"CubemapFromEquirect",uniforms:Ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Yr});a.uniforms.tEquirect.value=t;let n=new Ct(r,a),s=t.minFilter;return t.minFilter===gr&&(t.minFilter=qt),new co(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},cd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new co(1,10,null),this._boxMesh=new Ct(new Dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Nr||e.mapping===Jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=b0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=S0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=b0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ks(e,t,i){return new uo(e,{minFilter:gr,generateMipmaps:t,type:zi,colorSpace:mn,depthBuffer:i})}function Da(e,t,i){return new Fi({name:e,uniforms:t,vertexShader:at.cube_vert,fragmentShader:i,side:ei,blending:Yr,depthTest:!1,depthWrite:!1})}function S0(e){return Da(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function b0(e){return Da(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Nv=256,T0=256,Uv=512,Dv=class{constructor(e){this._cubeMapGenerator=new cd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(nh(6/a),16),Nv),s=Math.min(2*n,T0),o=2/s,l=2/n,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=Ks(n,!1,!1),i.texture.minFilter=qt);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ov());let d=this._blurMaterial.uniforms;return d.envMap.value=c.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(c.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Nr||e.mapping===Jr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nh(i),T0),Uv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ks(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ov(){return Da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Yi={basic:{uniforms:ni([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:ni([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:ni([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:ni([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:ni([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new $e(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:ni([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:ni([we.points,we.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:ni([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:ni([we.common,we.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:ni([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:ni([we.sprite,we.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:ni([we.common,we.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:ni([we.lights,we.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Yi.physical={uniforms:ni([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var As={r:0,b:0,g:0},zv=new it,ud=new tt;ud.set(-1,0,0,0,1,0,0,0,1);function Fv(e,t,i,r,a,n){let s=new $e(0),o=a===!0?0:1,l,h,c=null,d=0,u=null,f=new WeakMap,p=null;function _(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let m=w.mapping;(m===Nr||m===Jr||m===Ps||m===Ls)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(b):w=t.get(w)}return w}function g(b){let w=b.background,m=f.get(b);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(b,m));let S=b.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==S){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Dv(e)),m.renderTarget=p.fromTexture(w,S,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function v(b){let w=!1,m=_(b);m===null?M(s,o):m&&m.isColor&&(M(m,1),w=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,n):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(b,w){let m=_(w);m&&m.isCubeTexture?(h===void 0&&(h=new Ct(new Dr(1,1,1),new Fi({name:"BackgroundCubeMaterial",uniforms:Ua(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zv.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(ud),h.material.toneMapped=ht.getTransfer(m.colorSpace)!==yt,(c!==m||d!==m.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,c=m,d=m.version,u=e.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ct(new En(2,2),new Fi({name:"BackgroundMaterial",uniforms:Ua(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ht.getTransfer(m.colorSpace)!==yt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||d!==m.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,c=m,d=m.version,u=e.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function M(b,w){b.getRGB(As,nd(e)),i.buffers.color.setClear(As.r,As.g,As.b,w,n)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return s},setClearColor:function(b,w=1){s.set(b),o=w,M(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,M(s,o)},render:v,addToRenderList:x,dispose:y}}function Bv(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(P,N,U,F,H){let j=!1,B=d(P,F,U,N);n!==B&&(n=B,h(n.object)),j=f(P,F,U,H),j&&p(P,F,U,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(j||s)&&(s=!1,y(P,N,U,F),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function h(P){return e.bindVertexArray(P)}function c(P){return e.deleteVertexArray(P)}function d(P,N,U,F){let H=F.wireframe===!0,j=r[N.id];j===void 0&&(j={},r[N.id]=j);let B=P.isInstancedMesh===!0?P.id:0,Q=j[B];Q===void 0&&(Q={},j[B]=Q);let X=Q[U.id];X===void 0&&(X={},Q[U.id]=X);let Y=X[H];return Y===void 0&&(Y=u(l()),X[H]=Y),Y}function u(P){let N=[],U=[],F=[];for(let H=0;H<i;H++)N[H]=0,U[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:F,object:P,attributes:{},index:null}}function f(P,N,U,F){let H=n.attributes,j=N.attributes,B=0,Q=U.getAttributes();for(let X in Q)if(Q[X].location>=0){let Y=H[X],Me=j[X];if(Me===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Me=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Me=P.instanceColor)),Y===void 0||Y.attribute!==Me||Me&&Y.data!==Me.data)return!0;B++}return n.attributesNum!==B||n.index!==F}function p(P,N,U,F){let H={},j=N.attributes,B=0,Q=U.getAttributes();for(let X in Q)if(Q[X].location>=0){let Y=j[X];Y===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));let Me={};Me.attribute=Y,Y&&Y.data&&(Me.data=Y.data),H[X]=Me,B++}n.attributes=H,n.attributesNum=B,n.index=F}function _(){let P=n.newAttributes;for(let N=0,U=P.length;N<U;N++)P[N]=0}function g(P){v(P,0)}function v(P,N){let U=n.newAttributes,F=n.enabledAttributes,H=n.attributeDivisors;U[P]=1,F[P]===0&&(e.enableVertexAttribArray(P),F[P]=1),H[P]!==N&&(e.vertexAttribDivisor(P,N),H[P]=N)}function x(){let P=n.newAttributes,N=n.enabledAttributes;for(let U=0,F=N.length;U<F;U++)N[U]!==P[U]&&(e.disableVertexAttribArray(U),N[U]=0)}function M(P,N,U,F,H,j,B){B===!0?e.vertexAttribIPointer(P,N,U,H,j):e.vertexAttribPointer(P,N,U,F,H,j)}function y(P,N,U,F){_();let H=F.attributes,j=U.getAttributes(),B=N.defaultAttributeValues;for(let Q in j){let X=j[Q];if(X.location>=0){let Y=H[Q];if(Y===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let Me=Y.normalized,Pe=Y.itemSize,K=t.get(Y);if(K===void 0)continue;let k=K.buffer,J=K.type,ie=K.bytesPerElement,ae=J===e.INT||J===e.UNSIGNED_INT||Y.gpuType===ph;if(Y.isInterleavedBufferAttribute){let Z=Y.data,ve=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Be=Y.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)v(X.location+_e,Z.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _e=0;_e<X.locationSize;_e++)g(X.location+_e);e.bindBuffer(e.ARRAY_BUFFER,k);for(let _e=0;_e<X.locationSize;_e++)M(X.location+_e,Pe/X.locationSize,J,Me,ve*ie,(Be+Pe/X.locationSize*_e)*ie,ae)}else{if(Y.isInstancedBufferAttribute){for(let Z=0;Z<X.locationSize;Z++)v(X.location+Z,Y.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Z=0;Z<X.locationSize;Z++)g(X.location+Z);e.bindBuffer(e.ARRAY_BUFFER,k);for(let Z=0;Z<X.locationSize;Z++)M(X.location+Z,Pe/X.locationSize,J,Me,Pe*ie,Pe/X.locationSize*Z*ie,ae)}}else if(B!==void 0){let Me=B[Q];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(X.location,Me);break;case 3:e.vertexAttrib3fv(X.location,Me);break;case 4:e.vertexAttrib4fv(X.location,Me);break;default:e.vertexAttrib1fv(X.location,Me)}}}}x()}function b(){A();for(let P in r){let N=r[P];for(let U in N){let F=N[U];for(let H in F){let j=F[H];for(let B in j)c(j[B].object),delete j[B];delete F[H]}}delete r[P]}}function w(P){if(r[P.id]===void 0)return;let N=r[P.id];for(let U in N){let F=N[U];for(let H in F){let j=F[H];for(let B in j)c(j[B].object),delete j[B];delete F[H]}}delete r[P.id]}function m(P){for(let N in r){let U=r[N];for(let F in U){let H=U[F];if(H[P.id]===void 0)continue;let j=H[P.id];for(let B in j)c(j[B].object),delete j[B];delete H[P.id]}}}function S(P){for(let N in r){let U=r[N],F=P.isInstancedMesh===!0?P.id:0,H=U[F];if(H!==void 0){for(let j in H){let B=H[j];for(let Q in B)c(B[Q].object),delete B[Q];delete H[j]}delete U[F],Object.keys(U).length===0&&delete r[N]}}}function A(){R(),s=!0,n!==a&&(n=a,h(n.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function kv(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function s(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function Hv(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(m){return!(m!==pi&&r.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Mi&&m!==oi&&!S&&r.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(Xe("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:w}}function Gv(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Lr,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||r!==0||a;return a=u,r=d.length,f},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=c(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,v=e.get(d);if(!a||p===null||p.length===0||n&&!g)n?c(null):h();else{let x=n?0:r,M=x*4,y=v.clippingState||null;l.value=y,y=c(p,u,M,f);for(let b=0;b!==M;++b)y[b]=i[b];v.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,u,f,p){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let v=f+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<v)&&(g=new Float32Array(v));for(let M=0,y=f;M!==_;++M,y+=4)s.copy(d[M]).applyMatrix4(x,o),s.normal.toArray(g,y),g[y+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var E0=128,Vv=3,Wv=20,dd=256,fd=16,jv=3,Xv=new I,qv=new $e,ch=class pd{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cd(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=128,position:o=Xv}=n,l=this._renderer;this._setSize(s);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(qv));let g=new co(r,a,c);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(E0,nh(t))}_fromTexture(t,i){t.mapping===Nr||t.mapping===Jr?this._setSize(t.image.length===0?E0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Ks(t,!1,!1),r=Math.log2(t)-Vv;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Ks(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yv(),this._integrationMaterial=Jv());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/fd);for(let s=0;s<=r;s++){let o=pd.lodToRoughness(s,r);if(s>r-jv)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(dd*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Kv());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};function Yv(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dd}u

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
	`)}function Jv(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function Kv(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wv}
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
	`)}function Zv(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,f=!1){return u==null?null:f?s(u):n(u)}function n(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ps||f===Ls)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new uo(p.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",h),o(_.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Ps||f===Ls,_=f===Nr||f===Jr;if(p||_){let g=i.get(u),v=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return r===null&&(r=new ch(e)),g=p?r.fromEquirectangular(u,g):r.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,i.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return p&&x&&x.height>0||_&&x&&l(x)?(r===null&&(r=new ch(e)),g=p?r.fromEquirectangular(u):r.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,i.set(u,g),u.addEventListener("dispose",c),g.texture):null}}}return u}function o(u,f){return f===Ps?u.mapping=Nr:f===Ls&&(u.mapping=Jr),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=i.get(f);p!==void 0&&(i.delete(f),p.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function $v(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&dr("WebGLRenderer: "+r+" extension not supported."),a}}}function Qv(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(p=>delete a[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete a[p.id],s.unregister(p);let _=n.get(p);_&&(t.remove(_),n.delete(p)),r.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,i.memory.geometries--}function h(p,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),s.register(_,_.id,_),i.memory.geometries++),_}function c(p){let _=p.attributes;for(let g in _)t.update(_[g],e.ARRAY_BUFFER)}function d(p){let _=p.index,g=p.attributes.position,v=0;if(g===void 0)return;let x=_!==null?_.count:g.count-1,M=g.count>=65535?_u:vu,y=new M(Math.ceil(x/3)*6,1),b=y.array;if(_!==null){let m=_.array;v=_.version;for(let S=0,A=0;S<x;S+=3){let R=m[S+0],P=m[S+1],N=m[S+2];b[A++]=R,b[A++]=P,b[A++]=P,b[A++]=N,b[A++]=N,b[A++]=R}}else{v=g.version;for(let m=0,S=0;m<x;m+=3){let A=m+0,R=m+1,P=m+2;b[S++]=A,b[S++]=R,b[S++]=R,b[S++]=P,b[S++]=P,b[S++]=A}}y.version=v;let w=n.get(p);w&&t.remove(w),n.set(p,y)}function u(p){let _=n.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&d(p)}else d(p);return n.get(p)}function f(){for(let p in a){let _=a[p].deref();_!==void 0&&l(_)}}return{get:h,update:c,getWireframeAttribute:u,dispose:f}}function e_(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,u){e.drawElements(r,u,n,d*s),i.update(u,r,1)}function h(d,u,f){f!==0&&(e.drawElementsInstanced(r,u,n,d*s,f),i.update(u,r,f))}function c(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,f);let p=0;for(let _=0;_<f;_++)p+=u[_];i.update(p,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function t_(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:mt("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function i_(e,t,i){let r=new WeakMap,a=new xt;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=r.get(o);if(u===void 0||u.count!==d){let f=function(){S.dispose(),r.delete(o),o.removeEventListener("dispose",f)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;p===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let b=o.attributes.position.count*y,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let m=new Float32Array(b*w*4*d),S=new hu(m,b,w,d);S.type=oi,S.needsUpdate=!0;let A=y*4;for(let R=0;R<d;R++){let P=v[R],N=x[R],U=M[R],F=b*w*4*R;for(let H=0;H<P.count;H++){let j=H*A;p===!0&&(a.fromBufferAttribute(P,H),m[F+j+0]=a.x,m[F+j+1]=a.y,m[F+j+2]=a.z,m[F+j+3]=0),_===!0&&(a.fromBufferAttribute(N,H),m[F+j+4]=a.x,m[F+j+5]=a.y,m[F+j+6]=a.z,m[F+j+7]=0),g===!0&&(a.fromBufferAttribute(U,H),m[F+j+8]=a.x,m[F+j+9]=a.y,m[F+j+10]=a.z,m[F+j+11]=U.itemSize===4?a.w:1)}}u={count:d,texture:S,size:new ce(b,w)},r.set(o,u),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function r_(e,t,i,r,a){let n=new WeakMap;function s(h){let c=a.render.frame,d=h.geometry,u=t.get(h,d);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return u}function o(){n=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:o}}var a_={[V0]:"LINEAR_TONE_MAPPING",[W0]:"REINHARD_TONE_MAPPING",[j0]:"CINEON_TONE_MAPPING",[X0]:"ACES_FILMIC_TONE_MAPPING",[Y0]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[q0]:"CUSTOM_TONE_MAPPING"};function n_(e,t,i,r,a,n){let s=new Oi(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Mt;c.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let d=new Bm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ct(c,d),f=new Dh(-1,1,1,-1,0,1),p=null,_=null,g=!1,v,x=null,M=[],y=!1,b=performance.now();this.setSize=function(w,m){s.setSize(w,m),o!==null&&o.setSize(w,m),l!==null&&l.setSize(w,m);for(let S=0;S<M.length;S++){let A=M[S];A.setSize&&A.setSize(w,m)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let m=s.width,S=s.height;M.length>0&&o===null&&(o=new Oi(m,S,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new Oi(m,S,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let A=a===!0&&M.some(R=>R.needsDepthTexture===!0);A!==(s.depthTexture!==null)&&(A===!0&&h===null&&(h=new $r(m,S),n===!0&&(h.format=lr,h.type=La)),s.dispose(),s.depthTexture=A?h:null,s.resolveDepthBuffer=A,s.storeMultisampledDepthBuffer=A);for(let R=0;R<M.length;R++){let P=M[R];P.setSize&&P.setSize(m,S),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(h)}},this.begin=function(w,m){if(g||w.toneMapping===Ji&&M.length===0)return!1;if(x=m,m!==null){let S=m.width,A=m.height;(s.width!==S||s.height!==A)&&this.setSize(S,A)}return y===!1&&w.setRenderTarget(s),v=w.toneMapping,w.toneMapping=Ji,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=v,g=!0;let m=performance.now(),S=(m-b)/1e3;b=m;let A=s,R=o;for(let P=0;P<M.length;P++){let N=M[P];N.enabled!==!1&&(N.render(w,R,A,S),N.needsSwap!==!1&&(A=R,R=R===o?l:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,d.defines={},ht.getTransfer(p)===yt&&(d.defines.SRGB_TRANSFER="");let P=a_[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(x),w.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var md=new Ai,gd=new $r(1,1),vd=new Lu(1),_d=new hu,xd=new mp,yd=new Pu,w0=[],R0=[],A0=new Float32Array(16),C0=new Float32Array(9),P0=new Float32Array(4);function Oa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=w0[a];if(n===void 0&&(n=new Float32Array(a),w0[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Ht(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Gt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function fo(e,t){let i=R0[t];i===void 0&&(i=new Int32Array(t),R0[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function s_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function o_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ht(i,t))return;e.uniform2fv(this.addr,t),Gt(i,t)}}function l_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ht(i,t))return;e.uniform3fv(this.addr,t),Gt(i,t)}}function h_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ht(i,t))return;e.uniform4fv(this.addr,t),Gt(i,t)}}function c_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ht(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gt(i,t)}else{if(Ht(i,r))return;P0.set(r),e.uniformMatrix2fv(this.addr,!1,P0),Gt(i,r)}}function u_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ht(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gt(i,t)}else{if(Ht(i,r))return;C0.set(r),e.uniformMatrix3fv(this.addr,!1,C0),Gt(i,r)}}function d_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ht(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gt(i,t)}else{if(Ht(i,r))return;A0.set(r),e.uniformMatrix4fv(this.addr,!1,A0),Gt(i,r)}}function f_(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function p_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ht(i,t))return;e.uniform2iv(this.addr,t),Gt(i,t)}}function m_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ht(i,t))return;e.uniform3iv(this.addr,t),Gt(i,t)}}function g_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ht(i,t))return;e.uniform4iv(this.addr,t),Gt(i,t)}}function v_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function __(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ht(i,t))return;e.uniform2uiv(this.addr,t),Gt(i,t)}}function x_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ht(i,t))return;e.uniform3uiv(this.addr,t),Gt(i,t)}}function y_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ht(i,t))return;e.uniform4uiv(this.addr,t),Gt(i,t)}}function po(e){return e.version===0&&(e.compareFunction=au,e.needsUpdate=!0),e}function M_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=po(gd):n=md,i.setTexture2D(t||n,a)}function S_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||xd,a)}function b_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=po(vd):n=yd,i.setTextureCube(t||n,a)}function T_(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||_d,a)}function E_(e){switch(e){case 5126:return s_;case 35664:return o_;case 35665:return l_;case 35666:return h_;case 35674:return c_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return v_;case 36294:return __;case 36295:return x_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return T_}}function w_(e,t){e.uniform1fv(this.addr,t)}function R_(e,t){let i=Oa(t,this.size,2);e.uniform2fv(this.addr,i)}function A_(e,t){let i=Oa(t,this.size,3);e.uniform3fv(this.addr,i)}function C_(e,t){let i=Oa(t,this.size,4);e.uniform4fv(this.addr,i)}function P_(e,t){let i=Oa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function L_(e,t){let i=Oa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function I_(e,t){let i=Oa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function N_(e,t){e.uniform1iv(this.addr,t)}function U_(e,t){e.uniform2iv(this.addr,t)}function D_(e,t){e.uniform3iv(this.addr,t)}function O_(e,t){e.uniform4iv(this.addr,t)}function z_(e,t){e.uniform1uiv(this.addr,t)}function F_(e,t){e.uniform2uiv(this.addr,t)}function B_(e,t){e.uniform3uiv(this.addr,t)}function k_(e,t){e.uniform4uiv(this.addr,t)}function H_(e,t,i){let r=this.cache,a=t.length,n=fo(i,a);Ht(r,n)||(e.uniform1iv(this.addr,n),Gt(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=po(gd):s=md;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function G_(e,t,i){let r=this.cache,a=t.length,n=fo(i,a);Ht(r,n)||(e.uniform1iv(this.addr,n),Gt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||xd,n[s])}function V_(e,t,i){let r=this.cache,a=t.length,n=fo(i,a);Ht(r,n)||(e.uniform1iv(this.addr,n),Gt(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=po(vd):s=yd;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function W_(e,t,i){let r=this.cache,a=t.length,n=fo(i,a);Ht(r,n)||(e.uniform1iv(this.addr,n),Gt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||_d,n[s])}function j_(e){switch(e){case 5126:return w_;case 35664:return R_;case 35665:return A_;case 35666:return C_;case 35674:return P_;case 35675:return L_;case 35676:return I_;case 5124:case 35670:return N_;case 35667:case 35671:return U_;case 35668:case 35672:return D_;case 35669:case 35673:return O_;case 5125:return z_;case 36294:return F_;case 36295:return B_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return W_}}var X_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=E_(t.type)}},q_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j_(t.type)}},Y_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},_l=/(\w+)(\])?(\[|\.)?/g;function L0(e,t){e.seq.push(t),e.map[t.id]=t}function J_(e,t,i){let r=e.name,a=r.length;for(_l.lastIndex=0;;){let n=_l.exec(r),s=_l.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){L0(i,h===void 0?new X_(o,e,t):new q_(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new Y_(o),L0(i,c)),i=c}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);J_(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function I0(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var K_=37297,Z_=0;function $_(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var N0=new tt;function Q_(e){ht._getMatrix(N0,ht.workingColorSpace,e);let t=`mat3( ${N0.elements.map(i=>i.toFixed(4))} )`;switch(ht.getTransfer(e)){case Gs:return[t,"LinearTransferOETF"];case yt:return[t,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function U0(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+$_(e.getShaderSource(t),s)}else return a}function ex(e,t){let i=Q_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tx={[V0]:"Linear",[W0]:"Reinhard",[j0]:"Cineon",[X0]:"ACESFilmic",[Y0]:"AgX",[fh]:"Neutral",[q0]:"Custom"};function ix(e,t){let i=tx[t];return i===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Cs=new I;function rx(){ht.getLuminanceCoefficients(Cs);let e=Cs.x.toFixed(4),t=Cs.y.toFixed(4),i=Cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ln).join(`
`)}function nx(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function sx(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function ln(e){return e!==""}function D0(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function O0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(e){return e.replace(ox,lx)}function lx(e,t){let i=at[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uh(i)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z0(e){return e.replace(hx,cx)}function cx(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function F0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ux={[hn]:"SHADOWMAP_TYPE_PCF",[sn]:"SHADOWMAP_TYPE_VSM"};function dx(e){return ux[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fx={[Jr]:"ENVMAP_MODE_REFRACTION"};function px(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":fx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mx={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Xf]:"ENVMAP_BLENDING_MIX",[qf]:"ENVMAP_BLENDING_ADD"};function gx(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":mx[e.combine]||"ENVMAP_BLENDING_NONE"}function vx(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=dx(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=px(i),d=gx(i),u=ax(i),f=nx(n),p=a.createProgram(),_,g,v=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(ln).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(ln).join(`
`),g.length>0&&(g+=`
`)):(_=[F0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ln).join(`
`),g=[F0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ji?"#define TONE_MAPPING":"",i.toneMapping!==Ji?at.tonemapping_pars_fragment:"",i.toneMapping!==Ji?ix("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,ex("linearToOutputTexel",i.outputColorSpace),rx(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ln).join(`
`)),s=uh(s),s=D0(s,i),s=O0(s,i),o=uh(o),o=D0(o,i),o=O0(o,i),s=z0(s),o=z0(o),i.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",i.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+_+s,M=v+g+o,y=I0(a,a.VERTEX_SHADER,x),b=I0(a,a.FRAGMENT_SHADER,M);a.attachShader(p,y),a.attachShader(p,b),i.index0AttributeName!==void 0?a.bindAttribLocation(p,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(p,0,"position"),a.linkProgram(p);function w(R){if(e.debug.checkShaderErrors){let P=a.getProgramInfoLog(p)||"",N=a.getShaderInfoLog(y)||"",U=a.getShaderInfoLog(b)||"",F=P.trim(),H=N.trim(),j=U.trim(),B=!0,Q=!0;if(a.getProgramParameter(p,a.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,p,y,b);else{let X=U0(a,y,"vertex"),Y=U0(a,b,"fragment");mt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(p,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+X+`
`+Y)}else F!==""?Xe("WebGLProgram: Program Info Log:",F):(H===""||j==="")&&(Q=!1);Q&&(R.diagnostics={runnable:B,programLog:F,vertexShader:{log:H,prefix:_},fragmentShader:{log:j,prefix:g}})}a.deleteShader(y),a.deleteShader(b),m=new Fs(a,p),S=sx(a,p)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(p,K_)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(p),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Z_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}var _x=0,xx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--;return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yx(e),t.set(e,i)),i}},yx=class{constructor(e){this.id=_x++,this.code=e,this.usedTimes=0}};function Mx(e){return e===Ur||e===Bs||e===ks}function Sx(e,t,i,r,a,n){let s=new du,o=new xx,l=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,S,A,R,P,N){let U=R.fog,F=P.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,j=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=t.get(m.envMap||H,j),Q=u[m.type],X=r.precision;m.precision!==null&&(X=r.getMaxPrecision(m.precision),X!==m.precision&&Xe("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Me=Y!==void 0?Y.length:0,Pe=0;F.morphAttributes.position!==void 0&&(Pe=1),F.morphAttributes.normal!==void 0&&(Pe=2),F.morphAttributes.color!==void 0&&(Pe=3);let K,k,J,ie;if(Q){let Ce=Yi[Q];K=Ce.vertexShader,k=Ce.fragmentShader}else{K=m.vertexShader,k=m.fragmentShader;let Ce=o.getVertexShaderStage(m),ct=o.getFragmentShaderStage(m);o.update(m,Ce,ct),J=Ce.id,ie=ct.id}let ae=e.getRenderTarget(),Z=e.state.buffers.depth.getReversed(),ve=P.isInstancedMesh===!0,Be=P.isBatchedMesh===!0,_e=!!m.map,rt=!!m.matcap,ee=!!B,te=ee&&B.isPMREMTexture===!0,re=!!m.aoMap,de=!!m.lightMap,xe=!!m.bumpMap&&m.wireframe===!1,ge=!!m.normalMap,De=!!m.displacementMap,Oe=!!m.emissiveMap,Ue=!!m.metalnessMap,qe=!!m.roughnessMap,D=m.anisotropy>0,Rt=m.clearcoat>0,Ke=m.diffuseRoughness>0,nt=m.dispersion>0,fe=m.retroreflectivity>0,dt=m.iridescence>0,He=m.sheen>0,et=m.transmission>0,Ft=D&&!!m.anisotropyMap,C=Rt&&!!m.clearcoatMap,T=Rt&&!!m.clearcoatNormalMap,V=Rt&&!!m.clearcoatRoughnessMap,le=Ke&&!!m.diffuseRoughnessMap,$=dt&&!!m.iridescenceMap,be=dt&&!!m.iridescenceThicknessMap,Se=He&&!!m.sheenColorMap,z=He&&!!m.sheenRoughnessMap,he=!!m.specularMap,Ae=!!m.specularColorMap,Ge=!!m.specularIntensityMap,L=et&&!!m.transmissionMap,ue=et&&!!m.thicknessMap,ne=!!m.gradientMap,me=!!m.alphaMap,Ie=m.alphaTest>0,Re=!!m.alphaHash,se=!!m.extensions,We=Ji;m.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(We=e.toneMapping);let lt=te?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,je={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:K,fragmentShader:k,defines:m.defines,customVertexShaderID:J,customFragmentShaderID:ie,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:Be,batchingColor:Be&&P._colorsTexture!==null,instancing:ve,instancingColor:ve&&P.instanceColor!==null,instancingMorph:ve&&P.morphTexture!==null,outputColorSpace:ae===null?e.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:_e,matcap:rt,envMap:ee,envMapMode:ee&&B.mapping,envMapPMREM:te,envMapMaxLod:te?lt.length-1:null,envMapSize:te?lt[0].width:null,aoMap:re,lightMap:de,bumpMap:xe,normalMap:ge,displacementMap:De,emissiveMap:Oe,normalMapObjectSpace:ge&&m.normalMapType===Zf,normalMapTangentSpace:ge&&m.normalMapType===Hs,packedNormalMap:ge&&m.normalMapType===Hs&&Mx(m.normalMap.format),metalnessMap:Ue,roughnessMap:qe,anisotropy:D,anisotropyMap:Ft,clearcoat:Rt,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Ke,diffuseRoughnessMap:le,dispersion:nt,retroreflection:fe,iridescence:dt,iridescenceMap:$,iridescenceThicknessMap:be,sheen:He,sheenColorMap:Se,sheenRoughnessMap:z,specularMap:he,specularColorMap:Ae,specularIntensityMap:Ge,transmission:et,transmissionMap:L,thicknessMap:ue,gradientMap:ne,opaque:m.transparent===!1&&m.blending===Ca&&m.alphaToCoverage===!1,alphaMap:me,alphaTest:Ie,alphaHash:Re,combine:m.combine,mapUv:_e&&f(m.map.channel),aoMapUv:re&&f(m.aoMap.channel),lightMapUv:de&&f(m.lightMap.channel),bumpMapUv:xe&&f(m.bumpMap.channel),normalMapUv:ge&&f(m.normalMap.channel),displacementMapUv:De&&f(m.displacementMap.channel),emissiveMapUv:Oe&&f(m.emissiveMap.channel),metalnessMapUv:Ue&&f(m.metalnessMap.channel),roughnessMapUv:qe&&f(m.roughnessMap.channel),anisotropyMapUv:Ft&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:z&&f(m.sheenRoughnessMap.channel),specularMapUv:he&&f(m.specularMap.channel),specularColorMapUv:Ae&&f(m.specularColorMap.channel),specularIntensityMapUv:Ge&&f(m.specularIntensityMap.channel),transmissionMapUv:L&&f(m.transmissionMap.channel),thicknessMapUv:ue&&f(m.thicknessMap.channel),alphaMapUv:me&&f(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ge||D),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(_e||me),fog:!!U,geenLicht:m.isShaderMaterial?m.lights!==!0:!(m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isShadowMaterial),useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&ge===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:We,decodeVideoTexture:_e&&m.map.isVideoTexture===!0&&ht.getTransfer(m.map.colorSpace)===yt,decodeVideoTextureEmissive:Oe&&m.emissiveMap.isVideoTexture===!0&&ht.getTransfer(m.emissiveMap.colorSpace)===yt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ei,flipSided:m.side===ei,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:se&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&m.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function _(m){let S=[];if((m.geenLicht||m.fog&&!m.useFog)&&(m={...m,fog:m.fog&&m.useFog},m.geenLicht)){for(let A in m)/^num.*(Light|Shadow)/.test(A)&&(m[A]=0);m.shadowMapEnabled=!1,m.shaderID&&!m.envMap&&(m.vertexNormals=!1)}if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let A in m.defines)S.push(A),S.push(m.defines[A]);return m.isRawShaderMaterial===!1&&(g(S,m),v(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function v(m,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),m.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),m.push(s.mask)}function x(m){let S=u[m.type],A;if(S){let R=Yi[S];A=Om.clone(R.uniforms)}else A=m.uniforms;return A}function M(m,S){let A=c.get(S);return A!==void 0?++A.usedTimes:(A=new vx(e,S,m,a),h.push(A),c.set(S,A)),A}function y(m){if(--m.usedTimes===-1){let S=h.indexOf(m);h[S]=h[h.length-1],h.pop(),c.delete(m.cacheKey),m.destroy()}}function b(m){o.remove(m)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:h,dispose:w}}function bx(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function Tx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function B0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function k0(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,g,v){let x=e[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:v},e[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=s(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=g,x.group=v),t++,x}function l(u,f,p,_,g,v,x){x.reversedDepth===!0&&(g=-g);let M=o(u,f,p,_,g,v);p.transmission>0?r.push(M):p.transparent===!0?a.push(M):i.push(M)}function h(u,f,p,_,g,v){let x=o(u,f,p,_,g,v);p.transmission>0?r.unshift(x):p.transparent===!0?a.unshift(x):i.unshift(x)}function c(u,f){i.length>1&&i.sort(u||Tx),r.length>1&&r.sort(f||B0),a.length>1&&a.sort(f||B0)}function d(){for(let u=t,f=e.length;u<f;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:d,sort:c}}function Ex(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new k0,e.set(r,[s])):a>=n.length?(s=new k0,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function wx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new I,color:new $e};break;case"SpotLight":i={position:new I,direction:new I,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new I,color:new $e,distance:0,decay:0};break;case"HemisphereLight":i={direction:new I,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":i={color:new $e,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=i,i}}}function Rx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var Ax=0;function Cx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Px(e){let t=new wx,i=Rx(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new I,n=new it,s=new it;function o(h){let c=0,d=0,u=0,f=0,p=0,_=0,g=0,v=0,x=0,M=0,y=0,b=0,w=0,m=0,S=0,A=0;h.sort(Cx);for(let P=0,N=h.length;P<N;P++){let U=h[P],F=U.color,H=U.intensity,j=U.distance,B=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ur?B=U.shadow.map.texture:B=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)c+=F.r*H,d+=F.g*H,u+=F.b*H;else if(U.isSunLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,Y=i.get(U);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),r.sunShadow[p]=Y,r.sunShadowMap[p]=B;let Me=X.getViewportCount();for(let Pe=0;Pe<Me;Pe++)r.sunShadowMatrix[_+Pe]=X.getMatrix(Pe),r.sunShadowCascade[_+Pe]=X._cascadeData[Pe];_+=Me,p++}r.sun[f]=Q,f++}else if(U.isDirectionalLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,Y=i.get(U);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,r.directionalShadow[g]=Y,r.directionalShadowMap[g]=B,r.directionalShadowMatrix[g]=U.shadow.matrix,b++}r.directional[g]=Q,g++}else if(U.isSpotLight){let Q=t.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(F).multiplyScalar(H),Q.distance=j,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,r.spot[x]=Q;let X=U.shadow;if(U.map&&(r.spotLightMap[S]=U.map,S++,X.updateMatrices(U),U.castShadow&&A++),r.spotLightMatrix[x]=X.matrix,U.castShadow){let Y=i.get(U);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,r.spotShadow[x]=Y,r.spotShadowMap[x]=B,m++}x++}else if(U.isRectAreaLight){let Q=t.get(U);Q.color.copy(F).multiplyScalar(H),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),r.rectArea[M]=Q,M++}else if(U.isPointLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let X=U.shadow,Y=i.get(U);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,Y.shadowCameraNear=X.camera.near,Y.shadowCameraFar=X.camera.far,r.pointShadow[v]=Y,r.pointShadowMap[v]=B,r.pointShadowMatrix[v]=U.shadow.matrix,w++}r.point[v]=Q,v++}else if(U.isHemisphereLight){let Q=t.get(U);Q.skyColor.copy(U.color).multiplyScalar(H),Q.groundColor.copy(U.groundColor).multiplyScalar(H),r.hemi[y]=Q,y++}}M>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=we.LTC_FLOAT_1,r.rectAreaLTC2=we.LTC_FLOAT_2):(r.rectAreaLTC1=we.LTC_HALF_1,r.rectAreaLTC2=we.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=u;let R=r.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==v||R.spotLength!==x||R.rectAreaLength!==M||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==b||R.numPointShadows!==w||R.numSpotShadows!==m||R.numSpotMaps!==S)&&(r.sun.length=f,r.directional.length=g,r.spot.length=x,r.rectArea.length=M,r.point.length=v,r.hemi.length=y,r.sunShadow.length=p,r.sunShadowMap.length=p,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.directionalShadowMatrix.length=b,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=m,r.spotShadowMap.length=m,r.spotLightMatrix.length=m+S-A,r.spotLightMap.length=S,r.numSpotLightShadowsWithMaps=A,R.sunLength=f,R.directionalLength=g,R.pointLength=v,R.spotLength=x,R.rectAreaLength=M,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=b,R.numPointShadows=w,R.numSpotShadows=m,R.numSpotMaps=S,r.version=Ax++)}function l(h,c){let d=0,u=0,f=0,p=0,_=0,g=0,v=c.matrixWorldInverse;for(let x=0,M=h.length;x<M;x++){let y=h[x];if(y.isSunLight){let b=r.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(v),d++}else if(y.isDirectionalLight){let b=r.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(v),u++}else if(y.isSpotLight){let b=r.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(v),b.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(v),p++}else if(y.isRectAreaLight){let b=r.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(v),s.identity(),n.copy(y.matrixWorld),n.premultiply(v),s.extractRotation(n),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),_++}else if(y.isPointLight){let b=r.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(v),f++}else if(y.isHemisphereLight){let b=r.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(v),g++}}}return{setup:o,setupView:l,state:r}}function H0(e){let t=new Px(e),i=[],r=[],a=[];function n(d){c.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o}}function Lx(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new H0(e),t.set(a,[o])):n>=s.length?(o=new H0(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,Nx=`
uniform sampler2D shadow_pass;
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

			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else

			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;

		#endif

	}

	mean = mean / samples;
	squared_mean = squared_mean / samples;

	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );

	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );

}
`,Ux=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Dx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],G0=new it,an=new I,xl=new I;function Ox(e,t,i){let r=new Zr,a=new ce,n=new ce,s=new xt,o=new wn,l=new km,h={},c=i.maxTextureSize,d={[mr]:ei,[ei]:mr,[Ei]:Ei},u=new Fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Ix,fragmentShader:Nx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ct(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hn;let v=this.type;this.render=function(w,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Pf&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hn);let A=e.getRenderTarget(),R=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),N=e.state;N.setBlending(Yr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=v!==this.type;U&&m.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=w.length;F<H;F++){let j=w[F],B=j.shadow;if(B===void 0){Xe("WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);let Q=B.getFrameExtents();a.multiply(Q),n.copy(B.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/Q.x),a.x=n.x*Q.x,B.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/Q.y),a.y=n.y*Q.y,B.mapSize.y=n.y));let X=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===sn){if(j.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Oi(a.x,a.y,{format:Ur,type:zi,minFilter:qt,magFilter:qt,generateMipmaps:!1}),B.map.texture.name=j.name+".shadowMap",B.map.depthTexture=new $r(a.x,a.y,oi),B.map.depthTexture.name=j.name+".shadowMapDepth",B.map.depthTexture.format=vr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Lt,B.map.depthTexture.magFilter=Lt}else j.isPointLight?(B.map=new uo(a.x),B.map.depthTexture=new Lu(a.x,wi)):(B.map=new Oi(a.x,a.y),B.map.depthTexture=new $r(a.x,a.y,wi)),B.map.depthTexture.name=j.name+".shadowMap",B.map.depthTexture.format=vr,this.type===hn?(B.map.depthTexture.compareFunction=X?ru:iu,B.map.depthTexture.minFilter=qt,B.map.depthTexture.magFilter=qt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Lt,B.map.depthTexture.magFilter=Lt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==a.x||B.map.height!==a.y)&&B.map.setSize(a.x,a.y);let Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();j.isPointLight!==!0&&B.updateMatrices(j,S);let Me=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let Pe=0;Pe<Y;Pe++){let K=B.getCamera(Pe);if(j.isPointLight){let k=B.camera,J=B.matrix,ie=j.distance||k.far;ie!==k.far&&(k.far=ie,k.updateProjectionMatrix()),an.setFromMatrixPosition(j.matrixWorld),k.position.copy(an),xl.copy(k.position),xl.add(Ux[Pe]),k.up.copy(Dx[Pe]),k.lookAt(xl),k.updateMatrixWorld(),J.makeTranslation(-an.x,-an.y,-an.z),G0.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B._frustum.setFromProjectionMatrix(G0,k.coordinateSystem,k.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,Pe),e.clear();else{Pe===0&&(e.setRenderTarget(B.map),e.clear());let k=B.getViewport(Pe);s.set(n.x*k.x,n.y*k.y,n.x*k.z,n.y*k.w),N.viewport(s)}r=B.getFrustum(Pe),y(m,S,K,j,Me,this.type)}B.isPointLightShadow!==!0&&this.type===sn&&x(B,S),B.needsUpdate=!1}v=this.type,g.needsUpdate=!1,e.setRenderTarget(A,R,P)};function x(w,m){let S=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Oi(a.x,a.y,{format:Ur,type:zi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(m,null,S,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(m,null,S,f,_,null)}function M(w,m,S,A){let R=null,P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)R=P;else if(R=S.isPointLight===!0?l:o,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=R.uuid,U=m.uuid,F=h[N];F===void 0&&(F={},h[N]=F);let H=F[U];H===void 0&&(H=R.clone(),F[U]=H,m.addEventListener("dispose",b)),R=H}if(R.visible=m.visible,R.wireframe=m.wireframe,A===sn?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=e.properties.get(R);N.light=S}return R}function y(w,m,S,A,R,P){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===sn)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let U=t.update(w),F=w.material;if(Array.isArray(F)){let H=U.groups;for(let j=0,B=H.length;j<B;j++){let Q=H[j],X=F[Q.materialIndex];if(X&&X.visible){let Y=M(w,X,A,P);w.onBeforeShadow(e,w,m,S,U,Y,Q),e.renderBufferDirect(S,null,U,Y,w,Q),w.onAfterShadow(e,w,m,S,U,Y,Q)}}}else if(F.visible){let H=M(w,F,A,P);w.onBeforeShadow(e,w,m,S,U,H,null),e.renderBufferDirect(S,null,U,H,w,null),w.onAfterShadow(e,w,m,S,U,H,null)}}let N=w.children;for(let U=0,F=N.length;U<F;U++)y(N[U],m,S,A,R,P)}function b(w){w.target.removeEventListener("dispose",b);for(let m in h){let S=h[m],A=w.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}function zx(e,t){function i(){let L=!1,ue=new xt,ne=null,me=new xt(0,0,0,0);return{setMask:function(Ie){ne!==Ie&&!L&&(e.colorMask(Ie,Ie,Ie,Ie),ne=Ie)},setLocked:function(Ie){L=Ie},setClear:function(Ie,Re,se,We,lt){lt===!0&&(Ie*=We,Re*=We,se*=We),ue.set(Ie,Re,se,We),me.equals(ue)===!1&&(e.clearColor(Ie,Re,se,We),me.copy(ue))},reset:function(){L=!1,ne=null,me.set(-1,0,0,0)}}}function r(){let L=!1,ue=!1,ne=null,me=null,Ie=null;return{setReversed:function(Re){if(ue!==Re){let se=t.get("EXT_clip_control");Re?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),ue=Re;let We=Ie;Ie=null,this.setClear(We)}},getReversed:function(){return ue},setTest:function(Re){Re?Z(e.DEPTH_TEST):ve(e.DEPTH_TEST)},setMask:function(Re){ne!==Re&&!L&&(e.depthMask(Re),ne=Re)},setFunc:function(Re){if(ue&&(Re=lp[Re]),me!==Re){switch(Re){case yl:e.depthFunc(e.NEVER);break;case Ml:e.depthFunc(e.ALWAYS);break;case Sl:e.depthFunc(e.LESS);break;case fn:e.depthFunc(e.LEQUAL);break;case bl:e.depthFunc(e.EQUAL);break;case Tl:e.depthFunc(e.GEQUAL);break;case El:e.depthFunc(e.GREATER);break;case wl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}me=Re}},setLocked:function(Re){L=Re},setClear:function(Re){Ie!==Re&&(Ie=Re,ue&&(Re=1-Re),e.clearDepth(Re))},reset:function(){L=!1,ne=null,me=null,Ie=null,ue=!1}}}function a(){let L=!1,ue=null,ne=null,me=null,Ie=null,Re=null,se=null,We=null,lt=null;return{setTest:function(je){L||(je?Z(e.STENCIL_TEST):ve(e.STENCIL_TEST))},setMask:function(je){ue!==je&&!L&&(e.stencilMask(je),ue=je)},setFunc:function(je,Ce,ct){(ne!==je||me!==Ce||Ie!==ct)&&(e.stencilFunc(je,Ce,ct),ne=je,me=Ce,Ie=ct)},setOp:function(je,Ce,ct){(Re!==je||se!==Ce||We!==ct)&&(e.stencilOp(je,Ce,ct),Re=je,se=Ce,We=ct)},setLocked:function(je){L=je},setClear:function(je){lt!==je&&(e.clearStencil(je),lt=je)},reset:function(){L=!1,ue=null,ne=null,me=null,Ie=null,Re=null,se=null,We=null,lt=null}}}let n=new i,s=new r,o=new a,l={},h=new WeakMap,c={},d={},u={},f=new WeakMap,p=[],_=null,g=!1,v=null,x=null,M=null,y=null,b=null,w=null,m=null,S=new $e(0,0,0),A=0,R=!1,P=null,N=null,U=null,F=null,H=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=Q>=2);let Y=null,Me={},Pe=e.getParameter(e.SCISSOR_BOX),K=e.getParameter(e.VIEWPORT),k=new xt().fromArray(Pe),J=new xt().fromArray(K);function ie(L,ue,ne,me){let Ie=new Uint8Array(4),Re=e.createTexture();e.bindTexture(L,Re),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let se=0;se<ne;se++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(ue,0,e.RGBA,1,1,me,0,e.RGBA,e.UNSIGNED_BYTE,Ie):e.texImage2D(ue+se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ie);return Re}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Z(e.DEPTH_TEST),s.setFunc(fn),ge(!1),De(xc),Z(e.CULL_FACE),de(Yr);function Z(L){c[L]!==!0&&(e.enable(L),c[L]=!0)}function ve(L){c[L]!==!1&&(e.disable(L),c[L]=!1)}function Be(L,ue){return L===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===ue&&u[e.READ_FRAMEBUFFER]===ue?!1:(e.bindFramebuffer(e.FRAMEBUFFER,ue),u[e.DRAW_FRAMEBUFFER]=ue,u[e.READ_FRAMEBUFFER]=ue,!0):u[L]===ue?!1:(e.bindFramebuffer(L,ue),u[L]=ue,!0)}function _e(L){return L===e.FRAMEBUFFER&&(L=e.DRAW_FRAMEBUFFER),u[L]||null}function rt(L,ue){let ne=p,me=!1;if(L){ne=f.get(ue),ne===void 0&&(ne=[],f.set(ue,ne));let Ie=L.textures;if(ne.length!==Ie.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let Re=0,se=Ie.length;Re<se;Re++)ne[Re]=e.COLOR_ATTACHMENT0+Re;ne.length=Ie.length,me=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,me=!0);me&&e.drawBuffers(ne)}function ee(L){return _!==L?(e.useProgram(L),_=L,!0):!1}let te={[Ra]:e.FUNC_ADD,[Lf]:e.FUNC_SUBTRACT,[If]:e.FUNC_REVERSE_SUBTRACT};te[Nf]=e.MIN,te[Uf]=e.MAX;let re={[$s]:e.ZERO,[Qs]:e.ONE,[Df]:e.SRC_COLOR,[Mn]:e.SRC_ALPHA,[Hf]:e.SRC_ALPHA_SATURATE,[Bf]:e.DST_COLOR,[zf]:e.DST_ALPHA,[Of]:e.ONE_MINUS_SRC_COLOR,[Sn]:e.ONE_MINUS_SRC_ALPHA,[kf]:e.ONE_MINUS_DST_COLOR,[Ff]:e.ONE_MINUS_DST_ALPHA,[Gf]:e.CONSTANT_COLOR,[Vf]:e.ONE_MINUS_CONSTANT_COLOR,[Wf]:e.CONSTANT_ALPHA,[jf]:e.ONE_MINUS_CONSTANT_ALPHA};function de(L,ue,ne,me,Ie,Re,se,We,lt,je){if(L===Yr){g===!0&&(ve(e.BLEND),g=!1);return}if(g===!1&&(Z(e.BLEND),g=!0),L!==Zs){if(L!==v||je!==R){if((x!==Ra||b!==Ra)&&(e.blendEquation(e.FUNC_ADD),x=Ra,b=Ra),je)switch(L){case Ca:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dn:e.blendFunc(e.ONE,e.ONE);break;case yc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Mc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:mt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ca:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case yc:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",L);break}M=null,y=null,w=null,m=null,S.set(0,0,0),A=0,v=L,R=je}return}Ie=Ie||ue,Re=Re||ne,se=se||me,(ue!==x||Ie!==b)&&(e.blendEquationSeparate(te[ue],te[Ie]),x=ue,b=Ie),(ne!==M||me!==y||Re!==w||se!==m)&&(e.blendFuncSeparate(re[ne],re[me],re[Re],re[se]),M=ne,y=me,w=Re,m=se),(We.equals(S)===!1||lt!==A)&&(e.blendColor(We.r,We.g,We.b,lt),S.copy(We),A=lt),v=L,R=!1}function xe(L,ue){L.side===Ei?ve(e.CULL_FACE):Z(e.CULL_FACE);let ne=L.side===ei;ue&&(ne=!ne),ge(ne),L.blending===Ca&&L.transparent===!1?de(Yr):de(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),n.setMask(L.colorWrite);let me=L.stencilWrite;o.setTest(me),me&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ue(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Z(e.SAMPLE_ALPHA_TO_COVERAGE):ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(L){P!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),P=L)}function De(L){L!==Af?(Z(e.CULL_FACE),L!==N&&(L===xc?e.cullFace(e.BACK):L===Cf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ve(e.CULL_FACE),N=L}function Oe(L){L!==U&&(B&&e.lineWidth(L),U=L)}function Ue(L,ue,ne){L?(Z(e.POLYGON_OFFSET_FILL),(F!==ue||H!==ne)&&(F=ue,H=ne,s.getReversed()&&(ue=-ue,ne=-ne),e.polygonOffset(ue,ne))):ve(e.POLYGON_OFFSET_FILL)}function qe(L){L?Z(e.SCISSOR_TEST):ve(e.SCISSOR_TEST)}function D(L){L===void 0&&(L=e.TEXTURE0+j-1),Y!==L&&(e.activeTexture(L),Y=L)}function Rt(L,ue,ne){ne===void 0&&(Y===null?ne=e.TEXTURE0+j-1:ne=Y);let me=Me[ne];me===void 0&&(me={type:void 0,texture:void 0},Me[ne]=me),(me.type!==L||me.texture!==ue)&&(Y!==ne&&(e.activeTexture(ne),Y=ne),e.bindTexture(L,ue||ae[L]),me.type=L,me.texture=ue)}function Ke(){let L=Me[Y];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function nt(){try{e.compressedTexImage2D(...arguments)}catch(L){mt("WebGLState:",L)}}function fe(){try{e.compressedTexImage3D(...arguments)}catch(L){mt("WebGLState:",L)}}function dt(){try{e.texSubImage2D(...arguments)}catch(L){mt("WebGLState:",L)}}function He(){try{e.texSubImage3D(...arguments)}catch(L){mt("WebGLState:",L)}}function et(){try{e.compressedTexSubImage2D(...arguments)}catch(L){mt("WebGLState:",L)}}function Ft(){try{e.compressedTexSubImage3D(...arguments)}catch(L){mt("WebGLState:",L)}}function C(){try{e.texStorage2D(...arguments)}catch(L){mt("WebGLState:",L)}}function T(){try{e.texStorage3D(...arguments)}catch(L){mt("WebGLState:",L)}}function V(){try{e.texImage2D(...arguments)}catch(L){mt("WebGLState:",L)}}function le(){try{e.texImage3D(...arguments)}catch(L){mt("WebGLState:",L)}}function $(L){return d[L]!==void 0?d[L]:e.getParameter(L)}function be(L,ue){d[L]!==ue&&(e.pixelStorei(L,ue),d[L]=ue)}function Se(L){k.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),k.copy(L))}function z(L){J.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),J.copy(L))}function he(L,ue){let ne=h.get(ue);ne===void 0&&(ne=new WeakMap,h.set(ue,ne));let me=ne.get(L);me===void 0&&(me=e.getUniformBlockIndex(ue,L.name),e.uniformBlockBinding(ue,me,me),ne.set(L,me))}function Ae(L,ue,ne){let me=h.get(ue).get(L);l[me]!==ne&&(e.bindBufferBase(e.UNIFORM_BUFFER,me,ne),l[me]=ne)}function Ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},Y=null,Me={},u={},l={},f=new WeakMap,p=[],_=null,g=!1,v=null,x=null,M=null,y=null,b=null,w=null,m=null,S=new $e(0,0,0),A=0,R=!1,P=null,N=null,U=null,F=null,H=null,k.set(0,0,e.canvas.width,e.canvas.height),J.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:Z,disable:ve,bindFramebuffer:Be,getBoundFramebuffer:_e,drawBuffers:rt,useProgram:ee,setBlending:de,setMaterial:xe,setFlipSided:ge,setCullFace:De,setLineWidth:Oe,setPolygonOffset:Ue,setScissorTest:qe,activeTexture:D,bindTexture:Rt,unbindTexture:Ke,compressedTexImage2D:nt,compressedTexImage3D:fe,texImage2D:V,texImage3D:le,pixelStorei:be,getParameter:$,updateUBOMapping:he,uniformBlockBinding:Ae,texStorage2D:C,texStorage3D:T,texSubImage2D:dt,texSubImage3D:He,compressedTexSubImage2D:et,compressedTexSubImage3D:Ft,scissor:Se,viewport:z,reset:Ge}}function Fx(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ce,c=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,T){return g?new OffscreenCanvas(C,T):Vs("canvas")}function x(C,T,V){let le=1,$=Ft(C);if(($.width>V||$.height>V)&&(le=V/Math.max($.width,$.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let be=Math.floor(le*$.width),Se=Math.floor(le*$.height);u===void 0&&(u=v(be,Se));let z=T?v(be,Se):u;return z.width=be,z.height=Se,z.getContext("2d").drawImage(C,0,0,be,Se),Xe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+be+"x"+Se+")."),z}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function M(C){return C.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){e.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(C,T,V,le,$,be=!1){if(C!==null){if(e[C]!==void 0)return e[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Se;le&&(Se=t.get("EXT_texture_norm16"),Se||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=T;if(T===e.RED&&(V===e.FLOAT&&(z=e.R32F),V===e.HALF_FLOAT&&(z=e.R16F),V===e.UNSIGNED_BYTE&&(z=e.R8),V===e.UNSIGNED_SHORT&&Se&&(z=Se.R16_EXT),V===e.SHORT&&Se&&(z=Se.R16_SNORM_EXT)),T===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(z=e.R8UI),V===e.UNSIGNED_SHORT&&(z=e.R16UI),V===e.UNSIGNED_INT&&(z=e.R32UI),V===e.BYTE&&(z=e.R8I),V===e.SHORT&&(z=e.R16I),V===e.INT&&(z=e.R32I)),T===e.RG&&(V===e.FLOAT&&(z=e.RG32F),V===e.HALF_FLOAT&&(z=e.RG16F),V===e.UNSIGNED_BYTE&&(z=e.RG8),V===e.UNSIGNED_SHORT&&Se&&(z=Se.RG16_EXT),V===e.SHORT&&Se&&(z=Se.RG16_SNORM_EXT)),T===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(z=e.RG8UI),V===e.UNSIGNED_SHORT&&(z=e.RG16UI),V===e.UNSIGNED_INT&&(z=e.RG32UI),V===e.BYTE&&(z=e.RG8I),V===e.SHORT&&(z=e.RG16I),V===e.INT&&(z=e.RG32I)),T===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(z=e.RGB8UI),V===e.UNSIGNED_SHORT&&(z=e.RGB16UI),V===e.UNSIGNED_INT&&(z=e.RGB32UI),V===e.BYTE&&(z=e.RGB8I),V===e.SHORT&&(z=e.RGB16I),V===e.INT&&(z=e.RGB32I)),T===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(z=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(z=e.RGBA16UI),V===e.UNSIGNED_INT&&(z=e.RGBA32UI),V===e.BYTE&&(z=e.RGBA8I),V===e.SHORT&&(z=e.RGBA16I),V===e.INT&&(z=e.RGBA32I)),T===e.RGB&&(V===e.UNSIGNED_SHORT&&Se&&(z=Se.RGB16_EXT),V===e.SHORT&&Se&&(z=Se.RGB16_SNORM_EXT),V===e.UNSIGNED_INT_5_9_9_9_REV&&(z=e.RGB9_E5),V===e.UNSIGNED_INT_10F_11F_11F_REV&&(z=e.R11F_G11F_B10F)),T===e.RGBA){let he=be?Gs:ht.getTransfer($);V===e.FLOAT&&(z=e.RGBA32F),V===e.HALF_FLOAT&&(z=e.RGBA16F),V===e.UNSIGNED_BYTE&&(z=he===yt?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT&&Se&&(z=Se.RGBA16_EXT),V===e.SHORT&&Se&&(z=Se.RGBA16_SNORM_EXT),V===e.UNSIGNED_SHORT_4_4_4_4&&(z=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(z=e.RGB5_A1)}return(z===e.R16F||z===e.R32F||z===e.RG16F||z===e.RG32F||z===e.RGBA16F||z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function m(C,T){let V;return C?T===null||T===wi||T===La?V=e.DEPTH24_STENCIL8:T===oi?V=e.DEPTH32F_STENCIL8:T===pn&&(V=e.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wi||T===La?V=e.DEPTH_COMPONENT24:T===oi?V=e.DEPTH_COMPONENT32F:T===pn&&(V=e.DEPTH_COMPONENT16),V}function S(C,T){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Lt&&C.minFilter!==qt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function A(C){let T=new WeakRef(C);r.get(C).__ref=T,p.add(T),_.register(C,T,T)}function R(C){let T=r.get(C).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function P(C){U(C.target)}function N(C){F(C.target)}function U(C){C.removeEventListener("dispose",P),R(C),j(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&d.delete(C)}function F(C){C.removeEventListener("dispose",N),R(C),Q(C)}function H(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):U(T))}p.clear(),d.clear()}function j(C){let T=r.get(C);if(T.__webglInit===void 0)return;let V=C.source,le=f.get(V);if(le){let $=le[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&B(C),Object.keys(le).length===0&&f.delete(V)}r.remove(C)}function B(C){let T=r.get(C);e.deleteTexture(T.__webglTexture);let V=C.source,le=f.get(V);delete le[T.__cacheKey],s.memory.textures--}function Q(C){let T=r.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&U(V),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let be=0;be<T.__webglFramebuffer[$].length;be++)e.deleteFramebuffer(T.__webglFramebuffer[$][be]);else e.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)e.deleteFramebuffer(T.__webglFramebuffer[$]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let le=C.textures;for(let $=0,be=le.length;$<be;$++){let Se=r.get(le[$]);Se.__webglTexture&&(e.deleteTexture(Se.__webglTexture),s.memory.textures--),r.remove(le[$])}r.remove(C)}let X=0;function Y(){X=0}function Me(){return X}function Pe(C){X=C}function K(){let C=X;return C>=a.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+a.maxTextures),X+=1,C}function k(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function J(C,T){let V=r.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let le=C.image;if(le===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{de(V,C,T);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+T)}function ie(C,T){let V=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){de(V,C,T);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+T)}function ae(C,T){let V=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){de(V,C,T);return}i.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+T)}function Z(C,T){let V=r.get(C);if(C.version>0&&V.__version!==C.version){xe(V,C,T);return}i.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+T)}let ve={[Kr]:e.REPEAT,[ur]:e.CLAMP_TO_EDGE,[Rl]:e.MIRRORED_REPEAT},Be={[Lt]:e.NEAREST,[Oo]:e.NEAREST_MIPMAP_NEAREST,[Al]:e.NEAREST_MIPMAP_LINEAR,[qt]:e.LINEAR,[Jf]:e.LINEAR_MIPMAP_NEAREST,[gr]:e.LINEAR_MIPMAP_LINEAR},_e={[Qf]:e.NEVER,[au]:e.ALWAYS,[ep]:e.LESS,[iu]:e.LEQUAL,[tp]:e.EQUAL,[ru]:e.GEQUAL,[ip]:e.GREATER,[rp]:e.NOTEQUAL};function rt(C,T){let V=T.magFilter,le=T.minFilter;if(T.type===oi&&T.format!==vr&&T.format!==lr&&t.has("OES_texture_float_linear")===!1&&((V!==Lt||le!==Lt&&le!==Oo)&&dr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Lt,le=le!==Lt&&le!==qt&&T.mipmaps.length>0?Oo:Lt),e.texParameteri(C,e.TEXTURE_WRAP_S,ve[T.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ve[T.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,ve[T.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Be[V]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Be[le]),T.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,_e[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Lt||T.minFilter!==Al&&T.minFilter!==gr||T.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function ee(C,T){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),A(T));let le=T.source,$=f.get(le);$===void 0&&($={},f.set(le,$));let be=k(T);if(be!==C.__cacheKey){$[be]===void 0&&($[be]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,V=!0),$[be].usedTimes++;let Se=$[C.__cacheKey];Se!==void 0&&($[C.__cacheKey].usedTimes--,Se.usedTimes===0&&B(T)),C.__cacheKey=be,C.__webglTexture=$[be].texture}return V}function te(C,T,V){return Math.floor(Math.floor(C/V)/T)}function re(C,T,V,le){let $=C.updateRanges;if($.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,V,le,T.data);else{$.sort((Ae,Ge)=>Ae.start-Ge.start);let be=0;for(let Ae=1;Ae<$.length;Ae++){let Ge=$[be],L=$[Ae],ue=Ge.start+Ge.count,ne=te(L.start,T.width,4),me=te(Ge.start,T.width,4);L.start<=ue+1&&ne===me&&te(L.start+L.count-1,T.width,4)===ne?Ge.count=Math.max(Ge.count,L.start+L.count-Ge.start):(++be,$[be]=L)}$.length=be+1;let Se=i.getParameter(e.UNPACK_ROW_LENGTH),z=i.getParameter(e.UNPACK_SKIP_PIXELS),he=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let Ae=0,Ge=$.length;Ae<Ge;Ae++){let L=$[Ae],ue=Math.floor(L.start/4),ne=Math.ceil(L.count/4),me=ue%T.width,Ie=Math.floor(ue/T.width),Re=ne;i.pixelStorei(e.UNPACK_SKIP_PIXELS,me),i.pixelStorei(e.UNPACK_SKIP_ROWS,Ie),i.texSubImage2D(e.TEXTURE_2D,0,me,Ie,Re,1,V,le,T.data)}C.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Se),i.pixelStorei(e.UNPACK_SKIP_PIXELS,z),i.pixelStorei(e.UNPACK_SKIP_ROWS,he)}}function de(C,T,V){let le=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=e.TEXTURE_3D);let $=ee(C,T),be=T.source;i.bindTexture(le,C.__webglTexture,e.TEXTURE0+V);let Se=r.get(be);if(be.version!==Se.__version||$===!0){if(i.activeTexture(e.TEXTURE0+V),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let se=ht.getPrimaries(ht.workingColorSpace),We=T.colorSpace===hr?null:ht.getPrimaries(T.colorSpace),lt=T.colorSpace===hr||se===We?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let z=x(T.image,!1,a.maxTextureSize);z=et(T,z);let he=n.convert(T.format,T.colorSpace),Ae=n.convert(T.type),Ge=w(T.internalFormat,he,Ae,T.normalized,T.colorSpace,T.isVideoTexture);rt(le,T);let L,ue=T.mipmaps,ne=T.isVideoTexture!==!0,me=Se.__version===void 0||$===!0,Ie=be.dataReady,Re=S(T,z);if(T.isDepthTexture)Ge=m(T.format===lr,T.type),me&&(ne?i.texStorage2D(e.TEXTURE_2D,1,Ge,z.width,z.height):i.texImage2D(e.TEXTURE_2D,0,Ge,z.width,z.height,0,he,Ae,null));else if(T.isDataTexture)if(ue.length>0){ne&&me&&i.texStorage2D(e.TEXTURE_2D,Re,Ge,ue[0].width,ue[0].height);for(let se=0,We=ue.length;se<We;se++)L=ue[se],ne?Ie&&i.texSubImage2D(e.TEXTURE_2D,se,0,0,L.width,L.height,he,Ae,L.data):i.texImage2D(e.TEXTURE_2D,se,Ge,L.width,L.height,0,he,Ae,L.data);T.generateMipmaps=!1}else ne?(me&&i.texStorage2D(e.TEXTURE_2D,Re,Ge,z.width,z.height),Ie&&re(T,z,he,Ae)):i.texImage2D(e.TEXTURE_2D,0,Ge,z.width,z.height,0,he,Ae,z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ne&&me&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Re,Ge,ue[0].width,ue[0].height,z.depth);for(let se=0,We=ue.length;se<We;se++)if(L=ue[se],T.format!==pi)if(he!==null)if(ne){if(Ie)if(T.layerUpdates.size>0){let lt=M0(L.width,L.height,T.format,T.type);for(let je of T.layerUpdates){let Ce=L.data.subarray(je*lt/L.data.BYTES_PER_ELEMENT,(je+1)*lt/L.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,je,L.width,L.height,1,he,Ce)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,L.width,L.height,z.depth,he,L.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,Ge,L.width,L.height,z.depth,0,L.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Ie&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,L.width,L.height,z.depth,he,Ae,L.data):i.texImage3D(e.TEXTURE_2D_ARRAY,se,Ge,L.width,L.height,z.depth,0,he,Ae,L.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ne&&me&&i.texStorage2D(e.TEXTURE_2D,Re,Ge,ue[0].width,ue[0].height);for(let se=0,We=ue.length;se<We;se++)L=ue[se],T.format!==pi?he!==null?ne?Ie&&i.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,L.width,L.height,he,L.data):i.compressedTexImage2D(e.TEXTURE_2D,se,Ge,L.width,L.height,0,L.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Ie&&i.texSubImage2D(e.TEXTURE_2D,se,0,0,L.width,L.height,he,Ae,L.data):i.texImage2D(e.TEXTURE_2D,se,Ge,L.width,L.height,0,he,Ae,L.data)}else if(T.isDataArrayTexture)if(ne){if(me&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Re,Ge,z.width,z.height,z.depth),Ie)if(T.layerUpdates.size>0){let se=M0(z.width,z.height,T.format,T.type);for(let We of T.layerUpdates){let lt=z.data.subarray(We*se/z.data.BYTES_PER_ELEMENT,(We+1)*se/z.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,We,z.width,z.height,1,he,Ae,lt)}T.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,he,Ae,z.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ge,z.width,z.height,z.depth,0,he,Ae,z.data);else if(T.isData3DTexture)ne?(me&&i.texStorage3D(e.TEXTURE_3D,Re,Ge,z.width,z.height,z.depth),Ie&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,he,Ae,z.data)):i.texImage3D(e.TEXTURE_3D,0,Ge,z.width,z.height,z.depth,0,he,Ae,z.data);else if(T.isFramebufferTexture){if(me)if(ne)i.texStorage2D(e.TEXTURE_2D,Re,Ge,z.width,z.height);else{let se=z.width,We=z.height;for(let lt=0;lt<Re;lt++)i.texImage2D(e.TEXTURE_2D,lt,Ge,se,We,0,he,Ae,null),se>>=1,We>>=1}}else if(T.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let se=e.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),z.hasAttribute("drawable")||z.setAttribute("drawable",""),z.parentNode!==se){se.appendChild(z),d.add(T),se.onpaint=Ce=>{let ct=Ce.changedElements;for(let St of d)ct.includes(St.image)&&(St.needsUpdate=!0)},se.requestPaint();return}let We;try{We=se.getElementImageDefaultSize(z)}catch(Ce){if(Ce.name!=="InvalidStateError")throw Ce;se.requestPaint();return}let lt=Math.ceil(We.width),je=Math.ceil(We.height);if(lt===0||je===0)return;(me||C.__width!==lt||C.__height!==je)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,lt,je,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=lt,C.__height=je),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,z,{width:lt,height:je}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ne&&me){let se=Ft(ue[0]);i.texStorage2D(e.TEXTURE_2D,Re,Ge,se.width,se.height)}for(let se=0,We=ue.length;se<We;se++)L=ue[se],ne?Ie&&i.texSubImage2D(e.TEXTURE_2D,se,0,0,he,Ae,L):i.texImage2D(e.TEXTURE_2D,se,Ge,he,Ae,L);T.generateMipmaps=!1}else if(ne){if(me){let se=Ft(z);i.texStorage2D(e.TEXTURE_2D,Re,Ge,se.width,se.height)}Ie&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,he,Ae,z)}else i.texImage2D(e.TEXTURE_2D,0,Ge,he,Ae,z);M(T)&&T.mipmapsAutoUpdate===!0&&y(le),Se.__version=be.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function xe(C,T,V){if(T.image.length!==6)return;let le=ee(C,T),$=T.source;i.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+V);let be=r.get($);if($.version!==be.__version||le===!0){i.activeTexture(e.TEXTURE0+V);let Se=ht.getPrimaries(ht.workingColorSpace),z=T.colorSpace===hr?null:ht.getPrimaries(T.colorSpace),he=T.colorSpace===hr||Se===z?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,Ge=T.image[0]&&T.image[0].isDataTexture,L=[];for(let Ce=0;Ce<6;Ce++)!Ae&&!Ge?L[Ce]=x(T.image[Ce],!0,a.maxCubemapSize):L[Ce]=Ge?T.image[Ce].image:T.image[Ce],L[Ce]=et(T,L[Ce]);let ue=L[0],ne=n.convert(T.format,T.colorSpace),me=n.convert(T.type),Ie=w(T.internalFormat,ne,me,T.normalized,T.colorSpace),Re=T.isVideoTexture!==!0,se=be.__version===void 0||le===!0,We=$.dataReady,lt=S(T,ue);rt(e.TEXTURE_CUBE_MAP,T);let je;if(T.isDepthTexture){if(Ie=m(T.format===lr,T.type),se)if(Re)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ie,ue.width,ue.height);else for(let Ce=0;Ce<6;Ce++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ie,ue.width,ue.height,0,ne,me,null)}else if(Ae){Re&&se&&i.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Ie,ue.width,ue.height);for(let Ce=0;Ce<6;Ce++){je=L[Ce].mipmaps;for(let ct=0;ct<je.length;ct++){let St=je[ct];T.format!==pi?ne!==null?Re?We&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,0,0,St.width,St.height,ne,St.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,Ie,St.width,St.height,0,St.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,0,0,St.width,St.height,ne,me,St.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,Ie,St.width,St.height,0,ne,me,St.data)}}}else{if(je=T.mipmaps,Re&&se){je.length>0&&lt++;let Ce=Ft(L[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Ie,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Ge){Re?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,L[Ce].width,L[Ce].height,ne,me,L[Ce].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ie,L[Ce].width,L[Ce].height,0,ne,me,L[Ce].data);for(let ct=0;ct<je.length;ct++){let St=je[ct].image[Ce].image;Re?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,0,0,St.width,St.height,ne,me,St.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,Ie,St.width,St.height,0,ne,me,St.data)}}else{Re?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ne,me,L[Ce]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ie,ne,me,L[Ce]);for(let ct=0;ct<je.length;ct++){let St=je[ct];Re?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,0,0,ne,me,St.image[Ce]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,Ie,ne,me,St.image[Ce])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),be.__version=$.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ge(C,T,V,le,$,be){let Se=n.convert(V.format,V.colorSpace),z=n.convert(V.type),he=w(V.internalFormat,Se,z,V.normalized,V.colorSpace),Ae=r.get(T),Ge=r.get(V);if(Ge.__renderTarget=T,!Ae.__hasExternalTextures){let L=Math.max(1,T.width>>be),ue=Math.max(1,T.height>>be);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?i.texImage3D($,be,he,L,ue,T.depth,0,Se,z,null):i.texImage2D($,be,he,L,ue,0,Se,z,null)}i.bindFramebuffer(e.FRAMEBUFFER,C),dt(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,$,Ge.__webglTexture,0,fe(T)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,le,$,Ge.__webglTexture,be),i.bindFramebuffer(e.FRAMEBUFFER,null)}function De(C,T,V){if(e.bindRenderbuffer(e.RENDERBUFFER,C),T.depthBuffer){let le=T.depthTexture,$=le&&le.isDepthTexture?le.type:null,be=m(T.stencilBuffer,$),Se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;dt(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(T),be,T.width,T.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(T),be,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,be,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,C)}else{let le=T.textures;for(let $=0;$<le.length;$++){let be=le[$],Se=n.convert(be.format,be.colorSpace),z=n.convert(be.type),he=w(be.internalFormat,Se,z,be.normalized,be.colorSpace);dt(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(T),he,T.width,T.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(T),he,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,he,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Oe(C,T,V){let le=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=r.get(T.depthTexture);$.__renderTarget=T;let be=le?T.depthTexture.image[0]:T.depthTexture.image;(!$.__webglTexture||be.width!==T.width||be.height!==T.height)&&(be.width=T.width,be.height=T.height,T.depthTexture.needsUpdate=!0),le?Z(T.depthTexture,0):J(T.depthTexture,0);let Se=$.__webglTexture,z=fe(T),he=le?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,Ae=T.depthTexture.format===lr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===vr)dt(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ae,he,Se,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,Ae,he,Se,0);else if(T.depthTexture.format===lr)dt(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ae,he,Se,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,Ae,he,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(C){let T=r.get(C),V=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",$)};le.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=le}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let le=0;le<6;le++)Oe(T.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?Oe(T.__webglFramebuffer[0],C,0):Oe(T.__webglFramebuffer,C,0);else if(V){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=e.createRenderbuffer(),De(T.__webglDepthbuffer[le],C,!1);else{let $=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer[le];e.bindRenderbuffer(e.RENDERBUFFER,be),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,be)}}else if(C.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),De(T.__webglDepthbuffer,C,!1);else{let le=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,$)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function qe(C,T,V){let le=r.get(C);T!==void 0&&ge(le.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&Ue(C)}function D(C){let T=C.texture,V=r.get(C),le=r.get(T);C.addEventListener("dispose",N),A(C);let $=C.textures,be=C.isWebGLCubeRenderTarget===!0,Se=$.length>1;if(Se||(le.__webglTexture===void 0&&(le.__webglTexture=e.createTexture()),le.__version=T.version,s.memory.textures++),be){V.__webglFramebuffer=[];for(let z=0;z<6;z++)if(T.mipmaps.length>0){V.__webglFramebuffer[z]=[];for(let he=0;he<T.mipmaps.length;he++)V.__webglFramebuffer[z][he]=e.createFramebuffer()}else V.__webglFramebuffer[z]=e.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let z=0;z<T.mipmaps.length;z++)V.__webglFramebuffer[z]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(Se)for(let z=0,he=$.length;z<he;z++){let Ae=r.get($[z]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=e.createTexture(),s.memory.textures++)}if(C.samples>0&&dt(C)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let z=0;z<$.length;z++){let he=$[z];V.__webglColorRenderbuffer[z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[z]);let Ae=n.convert(he.format,he.colorSpace),Ge=n.convert(he.type),L=w(he.internalFormat,Ae,Ge,he.normalized,he.colorSpace,C.isXRRenderTarget===!0),ue=fe(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,L,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+z,e.RENDERBUFFER,V.__webglColorRenderbuffer[z])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),De(V.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(be){i.bindTexture(e.TEXTURE_CUBE_MAP,le.__webglTexture),rt(e.TEXTURE_CUBE_MAP,T);for(let z=0;z<6;z++)if(T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)ge(V.__webglFramebuffer[z][he],C,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,he);else ge(V.__webglFramebuffer[z],C,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);M(T)?y(e.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Se){for(let z=0,he=$.length;z<he;z++){let Ae=$[z],Ge=r.get(Ae),L=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(L,Ge.__webglTexture),rt(L,Ae),ge(V.__webglFramebuffer,C,Ae,e.COLOR_ATTACHMENT0+z,L,0),M(Ae)&&y(L)}i.unbindTexture()}else{let z=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(z=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(z,le.__webglTexture),rt(z,T),T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)ge(V.__webglFramebuffer[he],C,T,e.COLOR_ATTACHMENT0,z,he);else ge(V.__webglFramebuffer,C,T,e.COLOR_ATTACHMENT0,z,0);M(T)?y(z):T.mipmaps.length>0&&e.texParameteri(z,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}C.depthBuffer&&Ue(C)}function Rt(C){let T=C.textures;for(let V=0,le=T.length;V<le;V++){let $=T[V];if(M($)&&$.mipmapsAutoUpdate===!0){let be=b(C),Se=r.get($).__webglTexture;i.bindTexture(be,Se),y(be),i.unbindTexture()}}}let Ke=[];function nt(C){if(C.samples>0){if(dt(C)===!1){let T=C.textures,V=C.width,le=C.height,$=e.COLOR_BUFFER_BIT,be=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=r.get(C),z=T.length>1;if(z)for(let he=0;he<T.length;he++)i.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let he=0;he<T.length;he++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[he]);let Ae=r.get(T[he]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ae,0)}e.blitFramebuffer(0,0,V,le,0,0,V,le,$,e.NEAREST),l===!0&&(Ke.length=0,Ke.push(e.COLOR_ATTACHMENT0+he),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ke.push(be),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ke))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),z)for(let he=0;he<T.length;he++){i.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.RENDERBUFFER,Se.__webglColorRenderbuffer[he]);let Ae=r.get(T[he]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.TEXTURE_2D,Ae,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function fe(C){return Math.min(a.maxSamples,C.samples)}function dt(C){let T=r.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function He(C){let T=s.render.frame;c.get(C)!==T&&(c.set(C,T),C.update())}function et(C,T){let V=C.colorSpace,le=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==mn&&V!==hr&&(ht.getTransfer(V)===yt?(le!==pi||$!==Mi)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",V)),T}function Ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.getTextureUnits=Me,this.setTextureUnits=Pe,this.setTexture2D=J,this.setTexture2DArray=ie,this.setTexture3D=ae,this.setTextureCube=Z,this.rebindTextures=qe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=dt,this.dispose=H}function Bx(e,t){function i(r,a=hr){let n,s=ht.getTransfer(a);if(r===Mi)return e.UNSIGNED_BYTE;if(r===mh)return e.UNSIGNED_SHORT_4_4_4_4;if(r===gh)return e.UNSIGNED_SHORT_5_5_5_1;if(r===$0)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Q0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===K0)return e.BYTE;if(r===Z0)return e.SHORT;if(r===pn)return e.UNSIGNED_SHORT;if(r===ph)return e.INT;if(r===wi)return e.UNSIGNED_INT;if(r===oi)return e.FLOAT;if(r===zi)return e.HALF_FLOAT;if(r===eu)return e.ALPHA;if(r===tu)return e.RGB;if(r===pi)return e.RGBA;if(r===vr)return e.DEPTH_COMPONENT;if(r===lr)return e.DEPTH_STENCIL;if(r===eo)return e.RED;if(r===to)return e.RED_INTEGER;if(r===Ur)return e.RG;if(r===vh)return e.RG_INTEGER;if(r===_h)return e.RGBA_INTEGER;if(r===Is||r===Ns||r===Us||r===Ds)if(s===yt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Is)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ns)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Us)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ds)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Is)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ns)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Us)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ds)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Cl||r===Pl||r===Ll||r===Il)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Cl)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pl)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ll)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Il)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Nl||r===Ul||r===Dl||r===Ol||r===zl||r===Bs||r===Fl)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Nl||r===Ul)return s===yt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Dl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Ol)return n.COMPRESSED_R11_EAC;if(r===zl)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Bs)return n.COMPRESSED_RG11_EAC;if(r===Fl)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Bl||r===kl||r===Hl||r===Gl||r===Vl||r===Wl||r===jl||r===Xl||r===ql||r===Yl||r===Jl||r===Kl||r===Zl||r===$l)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Bl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===kl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Gl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Vl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Wl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===jl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ql)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Yl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Jl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Kl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Zl)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===$l)return s===yt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ql||r===eh||r===th)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Ql)return s===yt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===eh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===th)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ih||r===rh||r===ks||r===ah)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===ih)return n.COMPRESSED_RED_RGTC1_EXT;if(r===rh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ks)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ah)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===La?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hx=`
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

}`,Gx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Iu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Fi({vertexShader:kx,fragmentShader:Hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vx=class extends ea{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,f=null,p=typeof XRWebGLBinding<"u",_=new Gx,g={},v=t.getContextAttributes(),x=null,M=null,y=[],b=[],w=new ce,m=null,S=null,A=new yi;A.viewport=new xt;let R=new yi;R.viewport=new xt;let P=[A,R],N=new qm,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let k=y[K];return k===void 0&&(k=new Xo,y[K]=k),k.getTargetRaySpace()},this.getControllerGrip=function(K){let k=y[K];return k===void 0&&(k=new Xo,y[K]=k),k.getGripSpace()},this.getHand=function(K){let k=y[K];return k===void 0&&(k=new Xo,y[K]=k),k.getHandSpace()};function H(K){let k=b.indexOf(K.inputSource);if(k===-1)return;let J=y[k];J!==void 0&&(J.update(K.inputSource,K.frame,l||n),J.dispatchEvent({type:K.type,data:K.inputSource}))}function j(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",B);for(let K=0;K<y.length;K++){let k=b[K];k!==null&&(b[K]=null,y[K].disconnect(k))}U=null,F=null,_.reset();for(let K in g)delete g[K];if(e.setRenderTarget(x),u=null,d=null,c=null,r=null,M=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(m),e.setSize(w.width,w.height,!1),S!==null){let K=S.camera;K.fov=S.fov,K.zoom=S.zoom,K.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){s=K,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return c===null&&p&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",j),r.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),m=e.getPixelRatio(),e.getSize(w),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,J=null,ie=null;v.depth&&(ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=v.stencil?lr:vr,J=v.stencil?La:wi);let ae={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(ae),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Oi(d.textureWidth,d.textureHeight,{format:pi,type:Mi,depthTexture:new $r(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let k={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,k),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Oi(u.framebufferWidth,u.framebufferHeight,{format:pi,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(K){for(let k=0;k<K.removed.length;k++){let J=K.removed[k],ie=b.indexOf(J);ie>=0&&(b[ie]=null,y[ie].disconnect(J))}for(let k=0;k<K.added.length;k++){let J=K.added[k],ie=b.indexOf(J);if(ie===-1){for(let Z=0;Z<y.length;Z++)if(Z>=b.length){b.push(J),ie=Z;break}else if(b[Z]===null){b[Z]=J,ie=Z;break}if(ie===-1)break}let ae=y[ie];ae&&ae.connect(J)}}function Q(K,k){k===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(k.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let k=K.near,J=K.far;_.texture!==null&&(_.depthNear>0&&(k=_.depthNear),_.depthFar>0&&(J=_.depthFar)),N.near=R.near=A.near=k,N.far=R.far=A.far=J,(U!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,F=N.far),N.layers.mask=K.layers.mask|6,A.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let ie=K.parent,ae=N.cameras;Q(N,ie);for(let Z=0;Z<ae.length;Z++)Q(ae[Z],ie);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),S===null&&K.isPerspectiveCamera&&(S={camera:K,fov:K.fov,zoom:K.zoom}),X(K,N,ie)};function X(K,k,J){J===null?K.matrix.copy(k.matrixWorld):(K.matrix.copy(J.matrixWorld),K.matrix.invert(),K.matrix.multiply(k.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(k.projectionMatrix),K.projectionMatrixInverse.copy(k.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=js*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(K){o=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(K){return g[K]};let Y=null;function Me(K,k){if(h=k.getViewerPose(l||n),f=k,h!==null){let J=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let ie=!1;J.length!==N.cameras.length&&(N.cameras.length=0,ie=!0);for(let Z=0;Z<J.length;Z++){let ve=J[Z],Be=null;if(u!==null)Be=u.getViewport(ve);else{let rt=c.getViewSubImage(d,ve);Be=rt.viewport,Z===0&&(e.setRenderTargetTextures(M,rt.colorTexture,rt.depthStencilTexture),e.setRenderTarget(M))}let _e=P[Z];_e===void 0&&(_e=new yi,_e.layers.enable(Z),_e.viewport=new xt,P[Z]=_e),_e.matrix.fromArray(ve.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(ve.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Be.x,Be.y,Be.width,Be.height),Z===0&&(N.matrix.copy(_e.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ie===!0&&N.cameras.push(_e)}let ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){c=i.getBinding();let Z=c.getDepthInformation(J[0]);Z&&Z.isValid&&Z.texture&&_.init(Z,r.renderState)}if(ae&&ae.includes("camera-access")&&p){e.state.unbindTexture(),c=i.getBinding();for(let Z=0;Z<J.length;Z++){let ve=J[Z].camera;if(ve){let Be=g[ve];Be||(Be=new Iu,g[ve]=Be);let _e=c.getCameraImage(ve);Be.sourceTexture=_e}}}}for(let J=0;J<y.length;J++){let ie=b[J],ae=y[J];ie!==null&&ae!==void 0&&ae.update(ie,k,l||n)}Y&&Y(K,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),f=null}let Pe=new hd;Pe.setAnimationLoop(Me),this.setAnimationLoop=function(K){Y=K},this.dispose=function(){}}},Wx=new it,Md=new tt;Md.set(-1,0,0,0,1,0,0,0,1);function jx(e,t){function i(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function r(g,v){v.color.getRGB(g.fogColor.value,nd(e)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function a(g,v,x,M,y){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?n(g,v):v.isMeshLambertMaterial?(n(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(n(g,v),d(g,v)):v.isMeshPhongMaterial?(n(g,v),c(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(n(g,v),u(g,v),v.isMeshPhysicalMaterial&&f(g,v,y)):v.isMeshMatcapMaterial?(n(g,v),p(g,v)):v.isMeshDepthMaterial?n(g,v):v.isMeshDistanceMaterial?(n(g,v),_(g,v)):v.isMeshNormalMaterial?n(g,v):v.isLineBasicMaterial?(s(g,v),v.isLineDashedMaterial&&o(g,v)):v.isPointsMaterial?l(g,v,x,M):v.isSpriteMaterial?h(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function n(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,i(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,i(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,i(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===ei&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,i(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===ei&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,i(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,i(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let x=t.get(v),M=x.envMap,y=x.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Md),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,g.aoMapTransform))}function s(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,i(v.map,g.mapTransform))}function o(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function l(g,v,x,M){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*x,g.scale.value=M*.5,v.map&&(g.map.value=v.map,i(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,i(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function h(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,i(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,i(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function d(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function u(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function f(g,v,x){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,i(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ei&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,v){v.matcap&&(g.matcap.value=v.matcap)}function _(g,v){let x=t.get(v).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Xx(e,t,i,r){let a={},n={};function s(x,M){let y=M.program;r.uniformBlockBinding(x,y,a[x.id])}function o(x,M){let y=a[x.id];y===void 0&&(p(x),y=l(x),a[x.id]=y,x.addEventListener("dispose",g));let b=M.program;r.updateUBOMapping(x,b);let w=t.render.frame;n[x.id]!==w&&(h(x),n[x.id]=w)}function l(x){let M=e.createBuffer(),y=x.__size,b=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,y,b),e.bindBuffer(e.UNIFORM_BUFFER,null),M}function h(x){let M=a[x.id],y=x.uniforms,b=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let w=0,m=y.length;w<m;w++){let S=y[w];if(Array.isArray(S))for(let A=0,R=S.length;A<R;A++)c(S[A],w,A,b);else c(S,w,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(x,M,y,b){if(u(x,M,y,b)===!0){let w=x.__offset,m=x.value;if(Array.isArray(m)){let S=0;for(let A=0;A<m.length;A++){let R=m[A],P=_(R,!0);d(R,x.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,x.__data)}}function d(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function u(x,M,y,b){let w=x.value,m=M+"_"+y;if(Array.isArray(w)){b[m]===void 0&&(b[m]=[]);let S=b[m],A=!1;for(let R=0;R<w.length;R++)f(w[R],S,R)===!0&&(A=!0);return A}return f(w,b,m)}function f(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let b=M[y];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function p(x){let M=x.uniforms,y=0,b=16;for(let m=0,S=M.length;m<S;m++){let A=Array.isArray(M[m])?M[m]:[M[m]];for(let R=0,P=A.length;R<P;R++){let N=A[R],U=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(M[m])||Array.isArray(N.value),H=y;for(let B=0,Q=U.length;B<Q;B++){let X=U[B],Y=_(X,F),Me=y%b,Pe=Me%Y.boundary,K=Me+Pe;y+=Pe,K!==0&&b-K<Y.storage&&(y+=b-K),B===0&&(H=y),y+=Y.storage}let j=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new j((y-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let w=y%b;return w>0&&(y+=b-w),x.__size=y,x.__cache={},this}function _(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let M=x.target;M.removeEventListener("dispose",g),e.deleteBuffer(a[M.id]),delete a[M.id],delete n[M.id]}function v(){for(let x in a)e.deleteBuffer(a[x]);a={},n={}}return{bind:s,update:o,dispose:v}}var qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function Yx(){return qi===null&&(qi=new pr(qx,16,16,Ur,zi),qi.name="DFG_LUT",qi.minFilter=qt,qi.magFilter=qt,qi.wrapS=ur,qi.wrapT=ur,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Jx=class{constructor(e={}){let{canvas:t=sp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Mi}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=n;let p=u,_=new Set([_h,vh,to]),g=new Set([Mi,wi,pn,La,mh,gh]),v=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,b=null,w=[],m=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,P=null,N=null,U=null,F=null;this._outputColorSpace=si;let H=0,j=0,B=null,Q=-1,X=null,Y=new xt,Me=new xt,Pe=null,K=new $e(0),k=0,J=t.width,ie=t.height,ae=1,Z=null,ve=null,Be=new xt(0,0,J,ie),_e=new xt(0,0,J,ie),rt=!1,ee=new Zr,te=new Tu,re=!1,de=!1,xe=new it,ge=new I,De=new xt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function qe(){return B===null?ae:1}let D=i;function Rt(E,O){return t.getContext(E,O)}let Ke,nt,fe,dt,He,et,Ft,C,T,V,le,$,be,Se,z,he,Ae,Ge,L,ue,ne,me,Ie;try{let E={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",je,!1),D===null){let O="webgl2";if(D=Rt(O,E),D===null)throw Rt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(E){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",je,!1),mt("WebGLRenderer: "+E.message),E}function Re(){Ke=new $v(D),Ke.init(),ne=new Bx(D,Ke),nt=new Hv(D,Ke,e,ne),fe=new zx(D,Ke),nt.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),N=D.createFramebuffer(),U=D.createFramebuffer(),F=D.createFramebuffer(),dt=new t_(D),He=new bx,et=new Fx(D,Ke,fe,He,nt,ne,dt),Ft=new Zv(A),C=new Qm(D),me=new Bv(D,C),T=new Qv(D,C,dt,me),V=new r_(D,T,C,me,dt),Ge=new i_(D,nt,et),z=new Gv(He),le=new Sx(A,Ft,Ke,nt,me,z),$=new jx(A,He),be=new Ex,Se=new Lx(Ke),Ae=new Fv(A,Ft,fe,V,f,o),he=new Ox(A,V,nt),Ie=new Xx(D,dt,nt,fe),L=new kv(D,Ke,dt),ue=new e_(D,Ke,dt),dt.programs=le.programs,A.capabilities=nt,A.extensions=Ke,A.properties=He,A.renderLists=be,A.shadowMap=he,A.state=fe,A.info=dt}p!==Mi&&(S=new n_(p,t.width,t.height,s,r,a));let se=new Vx(A,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=Ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(E){E===void 0||E===ae||(ae=E,this.setSize(J,ie,!1))},this.getSize=function(E){return E.set(J,ie)},this.setSize=function(E,O,q=!0){if(se.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}J=E,ie=O,t.width=Math.floor(E*ae),t.height=Math.floor(O*ae),q===!0&&(t.style.width=E+"px",t.style.height=O+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(J*ae,ie*ae).floor()},this.setDrawingBufferSize=function(E,O,q){J=E,ie=O,ae=q,t.width=Math.floor(E*q),t.height=Math.floor(O*q),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(p===Mi){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Y)},this.getViewport=function(E){return E.copy(Be)},this.setViewport=function(E,O,q,W){E.isVector4?Be.set(E.x,E.y,E.z,E.w):Be.set(E,O,q,W),fe.viewport(Y.copy(Be).multiplyScalar(qe()).round())},this.getScissor=function(E){return E.copy(_e)},this.setScissor=function(E,O,q,W){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,O,q,W),fe.scissor(Me.copy(_e).multiplyScalar(qe()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){fe.setScissorTest(rt=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){ve=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,q=!0){let W=0;if(E){let G=!1;if(B!==null){let pe=B.texture.format;G=_.has(pe)}if(G){let pe=B.texture.type,Ee=g.has(pe),Te=Ae.getClearColor(),Ne=Ae.getClearAlpha(),Ze=Te.r,st=Te.g,ft=Te.b;Ee?(v[0]=Ze,v[1]=st,v[2]=ft,v[3]=Ne,D.clearBufferuiv(D.COLOR,0,v)):(x[0]=Ze,x[1]=st,x[2]=ft,x[3]=Ne,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}O&&(W|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",je,!1),S!==null&&S.dispose(),Ae.dispose(),be.dispose(),Se.dispose(),et.dispose(),He.dispose(),Ft.dispose(),V.dispose(),T.dispose(),me.dispose(),Ie.dispose(),le.dispose(),se.dispose(),se.removeEventListener("sessionstart",lc),se.removeEventListener("sessionend",hc),Fr.stop()};function We(E){E.preventDefault(),Ws("WebGLRenderer: Context Lost."),R=!0}function lt(){Ws("WebGLRenderer: Context Restored."),R=!1;let E=dt.autoReset,O=he.enabled,q=he.autoUpdate,W=he.needsUpdate,G=he.type;Re(),dt.autoReset=E,he.enabled=O,he.autoUpdate=q,he.needsUpdate=W,he.type=G}function je(E){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ce(E){let O=E.target;O.removeEventListener("dispose",Ce),ct(O)}function ct(E){St(E),He.remove(E)}function St(E){let O=He.get(E).programs;O!==void 0&&(O.forEach(function(q){le.releaseProgram(q)}),(E.isShaderMaterial||E.isNodeMaterial)&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,q,W,G,pe){O===null&&(O=Oe);let Ee=G.isMesh&&G.matrixWorld.determinantAffine()<0,Te=Mf(E,O,q,W,G);fe.setMaterial(W,Ee);let Ne=q.index,Ze=1;if(W.wireframe===!0){if(Ne=T.getWireframeAttribute(q),Ne===void 0)return;Ze=2}let st=q.drawRange,ft=q.attributes.position,Fe=st.start*Ze,_t=(st.start+st.count)*Ze;pe!==null&&(Fe=Math.max(Fe,pe.start*Ze),_t=Math.min(_t,(pe.start+pe.count)*Ze)),Ne!==null?(Fe=Math.max(Fe,0),_t=Math.min(_t,Ne.count)):ft!=null&&(Fe=Math.max(Fe,0),_t=Math.min(_t,ft.count));let Nt=_t-Fe;if(Nt<0||Nt===1/0)return;me.setup(G,W,Te,q,Ne);let bt,At=L;if(Ne!==null&&(bt=C.get(Ne),At=ue,At.setIndex(bt)),G.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*qe()),At.setMode(D.LINES)):At.setMode(D.TRIANGLES);else if(G.isLine){let Ut=W.linewidth;Ut===void 0&&(Ut=1),fe.setLineWidth(Ut*qe()),G.isLineSegments?At.setMode(D.LINES):G.isLineLoop?At.setMode(D.LINE_LOOP):At.setMode(D.LINE_STRIP)}else G.isPoints?At.setMode(D.POINTS):G.isSprite&&At.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))At.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ut=G._multiDrawStarts,ke=G._multiDrawCounts,ri=G._multiDrawCount,Br=Ne?C.get(Ne).bytesPerElement:1,kr=He.get(W).currentProgram.getUniforms();for(let Jt=0;Jt<ri;Jt++)kr.setValue(D,"_gl_DrawID",Jt),At.render(Ut[Jt]/Br,ke[Jt])}else if(G.isInstancedMesh)At.renderInstances(Fe,Nt,G.count);else if(q.isInstancedBufferGeometry){let Ut=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ke=Math.min(q.instanceCount,Ut);At.renderInstances(Fe,Nt,ke)}else At.render(Fe,Nt)};function oc(E,O,q,W){P!==null&&E.isNodeMaterial&&P.setObject(W,E),re===!0&&z.setState(E,q,!1),E.transparent===!0&&E.side===Ei&&E.forceSinglePass===!1?(E.side=ei,E.needsUpdate=!0,Va(E,O,W),E.side=mr,E.needsUpdate=!0,Va(E,O,W),E.side=Ei):Va(E,O,W)}this.compile=function(E,O,q=null){q===null&&(q=E),P!==null&&P.renderStart(E,O,q),b=Se.get(q),b.init(O),m.push(b),q.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),E!==q&&E.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),de=this.localClippingEnabled,re=z.init(this.clippingPlanes,de),re===!0&&z.setGlobalState(this.clippingPlanes,O),P!==null&&he.render(b.state.shadowsArray,q,O);let W=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pe=G.material;if(pe)if(Array.isArray(pe))for(let Ee=0;Ee<pe.length;Ee++){let Te=pe[Ee];oc(Te,q,O,G),W.add(Te)}else oc(pe,q,O,G),W.add(pe)}),b=m.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(E,O,q=null){let W=this.compile(E,O,q);return new Promise(G=>{function pe(){if(W.forEach(function(Ee){let Te=He.get(Ee).currentProgram;(Te===void 0||Te.isReady())&&W.delete(Ee)}),W.size===0){G(E);return}setTimeout(pe,10)}Ke.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Io=null;function xf(E){Io&&Io(E)}function lc(){Fr.stop()}function hc(){Fr.start()}let Fr=new hd;Fr.setAnimationLoop(xf),typeof self<"u"&&Fr.setContext(self),this.setAnimationLoop=function(E){Io=E,se.setAnimationLoop(E),E===null?Fr.stop():Fr.start()},se.addEventListener("sessionstart",lc),se.addEventListener("sessionend",hc),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(E,O);let q=se.enabled===!0&&se.isPresenting===!0,W=S!==null&&(B===null||q)&&S.begin(A,B);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,O,B),b=Se.get(E,m.length),b.init(O),b.state.textureUnits=et.getTextureUnits(),m.push(b),xe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?te.setFromArrayCamera(O):ee.setFromProjectionMatrix(xe,Di,O.reversedDepth),de=this.localClippingEnabled,re=z.init(this.clippingPlanes,de),y=be.get(E,w.length),y.init(),w.push(y),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let pe=A.xr.getDepthSensingMesh();pe!==null&&No(pe,O,-1/0,A.sortObjects)}No(E,O,0,A.sortObjects),y.finish(),P!==null&&P.updateLights(b.state.lightsArray),A.sortObjects===!0&&y.sort(Z,ve),Ue=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ue&&Ae.addToRenderList(y,E),this.info.autoReset===!0&&this.info.reset(),re===!0&&z.beginShadows();let G=b.state.shadowsArray;if(he.render(G,E,O),re===!0&&z.endShadows(),(W&&S.hasRenderPass())===!1){let pe=y.opaque,Ee=y.transmissive;if(b.setupLights(),O.isArrayCamera){let Te=O.cameras;if(Ee.length>0)for(let Ne=0,Ze=Te.length;Ne<Ze;Ne++){let st=Te[Ne];uc(pe,Ee,E,st)}Ue&&Ae.render(E);for(let Ne=0,Ze=Te.length;Ne<Ze;Ne++){let st=Te[Ne];cc(y,E,st,st.viewport)}}else Ee.length>0&&uc(pe,Ee,E,O),Ue&&Ae.render(E),cc(y,E,O)}B!==null&&j===0&&(et.updateMultisampleRenderTarget(B),et.updateRenderTargetMipmap(B)),W&&S.end(A),E.isScene===!0&&E.onAfterRender(A,E,O),me.resetDefaultState(),Q=-1,X=null,m.pop(),m.length>0?(b=m[m.length-1],et.setTextureUnits(b.state.textureUnits),re===!0&&z.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?y=w[w.length-1]:y=null,P!==null&&P.renderEnd()};function No(E,O,q,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let pe=O.isArrayCamera?te:ee;if(!E.frustumCulled||E.intersectsFrustum(pe)){W&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xe);let Ee=V.update(E),Te=E.material;Te.visible&&y.push(E,Ee,Te,q,De.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let pe=O.isArrayCamera?te:ee;if(!E.frustumCulled||E.intersectsFrustum(pe)){let Ee=V.update(E),Te=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),De.copy(Ee.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(xe)),Array.isArray(Te)){let Ne=Ee.groups;for(let Ze=0,st=Ne.length;Ze<st;Ze++){let ft=Ne[Ze],Fe=Te[ft.materialIndex];Fe&&Fe.visible&&y.push(E,Ee,Fe,q,De.z,ft,O)}}else Te.visible&&y.push(E,Ee,Te,q,De.z,null,O)}}}let G=E.children;for(let pe=0,Ee=G.length;pe<Ee;pe++)No(G[pe],O,q,W)}function cc(E,O,q,W){let{opaque:G,transmissive:pe,transparent:Ee}=E;b.setupLightsView(q),re===!0&&z.setGlobalState(A.clippingPlanes,q),W&&fe.viewport(Y.copy(W)),G.length>0&&Hn(G,O,q),pe.length>0&&Hn(pe,O,q),Ee.length>0&&Hn(Ee,O,q),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function uc(E,O,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let ft=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new Oi(1,1,{generateMipmaps:!0,type:ft?zi:Mi,minFilter:gr,samples:Math.max(4,nt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let G=b.state.transmissionRenderTarget[W.id],pe=W.viewport||Y;G.setSize(pe.z*A.transmissionResolutionScale,pe.w*A.transmissionResolutionScale);let Ee=A.getRenderTarget(),Te=A.getActiveCubeFace(),Ne=A.getActiveMipmapLevel();A.setRenderTarget(G),A.getClearColor(K),k=A.getClearAlpha(),k<1&&A.setClearColor(16777215,.5),A.clear(),Ue&&Ae.render(q);let Ze=A.toneMapping;A.toneMapping=Ji;let st=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),re===!0&&z.setGlobalState(A.clippingPlanes,W),Hn(E,q,W),et.updateMultisampleRenderTarget(G),et.updateRenderTargetMipmap(G),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Fe=0,_t=O.length;Fe<_t;Fe++){let Nt=O[Fe],{object:bt,geometry:At,material:Ut,group:ke}=Nt;if(Ut.side===Ei&&bt.layers.test(W.layers)){let ri=Ut.side;Ut.side=ei,Ut.needsUpdate=!0,dc(bt,q,W,At,Ut,ke),Ut.side=ri,Ut.needsUpdate=!0,ft=!0}}ft===!0&&(et.updateMultisampleRenderTarget(G),et.updateRenderTargetMipmap(G))}A.setRenderTarget(Ee,Te,Ne),A.setClearColor(K,k),st!==void 0&&(W.viewport=st),A.toneMapping=Ze}function Hn(E,O,q){let W=O.isScene===!0?O.overrideMaterial:null;for(let G=0,pe=E.length;G<pe;G++){let Ee=E[G],{object:Te,geometry:Ne,group:Ze}=Ee,st=Ee.material;st.allowOverride===!0&&W!==null&&(st=W),Te.layers.test(q.layers)&&dc(Te,O,q,Ne,st,Ze)}}function dc(E,O,q,W,G,pe){P!==null&&G.isNodeMaterial&&P.setObject(E,G),E.onBeforeRender(A,O,q,W,G,pe),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(A,O,q,W,E,pe),G.transparent===!0&&G.side===Ei&&G.forceSinglePass===!1?(G.side=ei,G.needsUpdate=!0,A.renderBufferDirect(q,O,W,G,E,pe),G.side=mr,G.needsUpdate=!0,A.renderBufferDirect(q,O,W,G,E,pe),G.side=Ei):A.renderBufferDirect(q,O,W,G,E,pe),E.onAfterRender(A,O,q,W,G,pe)}function fc(E){let O=0;for(let q of E)q.texture!==null&&O++;return O}function Va(E,O,q){O.isScene!==!0&&(O=Oe);let W=He.get(E),G=b.state.lights,pe=b.state.shadowsArray,Ee=G.state.version,Te=le.getParameters(E,G.state,pe,O,q,b.state.lightProbeGridArray),Ne=le.getProgramCacheKey(Te),Ze=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let st=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=Ft.get(E.envMap||W.environment,st),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ze===void 0&&(E.addEventListener("dispose",Ce),Ze=new Map,W.programs=Ze,W.programVariants=new Map);let ft=Ze.get(Ne);if(ft!==void 0){if(W.currentProgram===ft&&W.lightsStateVersion===Ee)return mc(E,Te),ft}else Te.uniforms=le.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,q,Te),E.onBeforeCompile(Te,A),ft=le.acquireProgram(Te,Ne),Ze.set(Ne,ft),W.uniforms=Te.uniforms;let Fe=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=z.uniform),mc(E,Te),W.needsLights=bf(E),W.lightsStateVersion=Ee,W.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.sunLights.value=G.state.sun,Fe.sunLightShadows.value=G.state.sunShadow,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.sunShadowMatrix.value=G.state.sunShadowMatrix,Fe.sunShadowCascade.value=G.state.sunShadowCascade,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),W.numLightProbeGrids=fc(b.state.lightProbeGridArray),W.currentProgram=ft,W.uniformsList=null,ft}function yf(E,O,q,W,G){let pe=He.get(E),Ee=pe.currentProgram.id+","+W+","+G,Te=pe.programVariants.get(Ee);return Te===void 0?(Te=Va(E,O,q),pe.programVariants.set(Ee,Te)):(pe.currentProgram=Te,pe.uniformsList=null,pe.outputColorSpace=W,pe.toneMapping=G),Te}function pc(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Fs.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function mc(E,O){let q=He.get(E);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Mf(E,O,q,W,G){O.isScene!==!0&&(O=Oe),et.resetTextureUnits();let pe=O.fog,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,Te=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ht.workingColorSpace,Ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ze=Ft.get(W.envMap||Ee,Ne),st=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ft=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!q.morphAttributes.position,_t=!!q.morphAttributes.normal,Nt=!!q.morphAttributes.color,bt=Ji;W.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(bt=A.toneMapping);let At=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ut=At!==void 0?At.length:0,ke=He.get(W),ri=b.state.lights;if(re===!0&&(de===!0||E!==X)){let Tt=E===X&&W.id===Q;z.setState(W,E,Tt)}let Br=!1,kr=!1;W.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==ri.state.version||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Ze||W.fog===!0&&ke.fog!==pe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==z.numPlanes||ke.numIntersection!==z.numIntersection)||ke.vertexAlphas!==st||ke.vertexTangents!==ft||ke.morphTargets!==Fe||ke.morphNormals!==_t||ke.morphColors!==Nt||ke.morphTargetsCount!==Ut||ke.numLightProbeGrids!==fc(b.state.lightProbeGridArray)?Br=!0:(ke.outputColorSpace!==Te||ke.toneMapping!==bt)&&(kr=!0):(Br=!0,ke.__version=W.version);let Jt=ke.currentProgram;(Br===!0||kr===!0)&&(Jt=kr===!0?yf(W,O,G,Te,bt):Va(W,O,G),P&&W.isNodeMaterial&&P.onUpdateProgram(W,Jt,ke));let Gn=!1,wr=!1,Hr=!1,pt=Jt.getUniforms(),Vt=ke.uniforms;if(fe.useProgram(Jt.program)&&(Gn=!0,wr=!0,Hr=!0),W.id!==Q&&(Q=W.id,wr=!0),Gn||X!==E){fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),pt.setValue(D,"projectionMatrix",E.projectionMatrix),pt.setValue(D,"viewMatrix",E.matrixWorldInverse);let Tt=pt.map.cameraPosition;Tt!==void 0&&Tt.setValue(D,ge.setFromMatrixPosition(E.matrixWorld)),nt.logarithmicDepthBuffer&&pt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,wr=!0,Hr=!0)}if(ke.needsLights&&(ri.state.sunShadowMap.length>0&&pt.setValue(D,"sunShadowMap",ri.state.sunShadowMap,et),ri.state.directionalShadowMap.length>0&&pt.setValue(D,"directionalShadowMap",ri.state.directionalShadowMap,et),ri.state.spotShadowMap.length>0&&pt.setValue(D,"spotShadowMap",ri.state.spotShadowMap,et),ri.state.pointShadowMap.length>0&&pt.setValue(D,"pointShadowMap",ri.state.pointShadowMap,et)),G.isSkinnedMesh){pt.setOptional(D,G,"bindMatrix"),pt.setOptional(D,G,"bindMatrixInverse");let Tt=G.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),pt.setValue(D,"boneTexture",Tt.boneTexture,et))}G.isBatchedMesh&&(pt.setOptional(D,G,"batchingTexture"),pt.setValue(D,"batchingTexture",G._matricesTexture,et),pt.setOptional(D,G,"batchingIdTexture"),pt.setValue(D,"batchingIdTexture",G._indirectTexture,et),pt.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&pt.setValue(D,"batchingColorTexture",G._colorsTexture,et));let Pi=q.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&Ge.update(G,q,Jt),(wr||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,pt.setValue(D,"receiveShadow",G.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Vt.envMapIntensity.value=O.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=Yx()),wr){if(pt.setValue(D,"toneMappingExposure",A.toneMappingExposure),ke.needsLights&&Sf(Vt,Hr),pe&&W.fog===!0&&$.refreshFogUniforms(Vt,pe),$.refreshMaterialUniforms(Vt,W,ae,ie,b.state.transmissionRenderTarget[E.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Tt=M,Kt=0;for(let Gi of b.state.lightProbeGridArray)Gi.texture!==null&&(Tt.textures[Kt]=Gi.texture,Tt.min[Kt]=Gi.boundingBox.min,Tt.max[Kt]=Gi.boundingBox.max,Tt.resolution[Kt]=Gi.resolution,Tt.intensity[Kt]=Gi.intensity,Kt++);for(let Gi in Tt)Tt[Gi].length=Kt;Vt.probesSH.value=Tt.textures,Vt.probesMin.value=Tt.min,Vt.probesMax.value=Tt.max,Vt.probesResolution.value=Tt.resolution,Vt.probesIntensity.value=Tt.intensity}Fs.upload(D,pc(ke),Vt,et)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Fs.upload(D,pc(ke),Vt,et),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pt.setValue(D,"center",G.center),pt.setValue(D,"modelViewMatrix",G.modelViewMatrix),pt.setValue(D,"normalMatrix",G.normalMatrix),pt.setValue(D,"modelMatrix",G.matrixWorld),W.uniformsGroups!==void 0){let Tt=W.uniformsGroups;for(let Kt=0,Gi=Tt.length;Kt<Gi;Kt++){let vc=Tt[Kt];Ie.update(vc,Jt),Ie.bind(vc,Jt)}}return Jt}function Sf(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function bf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(E,O,q){let W=He.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),He.get(E.texture).__webglTexture=O,He.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let q=He.get(E);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,q=0){B=E,H=O,j=q;let W=null,G=!1,pe=!1;if(E){let Ee=He.get(E);if(Ee.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(D.FRAMEBUFFER,Ee.__webglFramebuffer),Y.copy(E.viewport),Me.copy(E.scissor),Pe=E.scissorTest,fe.viewport(Y),fe.scissor(Me),fe.setScissorTest(Pe),Q=-1;return}else if(Ee.__webglFramebuffer===void 0)et.setupRenderTarget(E);else if(Ee.__hasExternalTextures)et.rebindTextures(E,He.get(E.texture).__webglTexture,He.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ze=E.depthTexture;if(Ee.__boundDepthTexture!==Ze){if(Ze!==null&&He.has(Ze)&&(E.width!==Ze.image.width||E.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(E)}}let Te=E.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(pe=!0);let Ne=He.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ne[O])?W=Ne[O][q]:W=Ne[O],G=!0):E.samples>0&&et.useMultisampledRTT(E)===!1?W=He.get(E).__webglMultisampledFramebuffer:Array.isArray(Ne)?W=Ne[q]:W=Ne,Y.copy(E.viewport),Me.copy(E.scissor),Pe=E.scissorTest}else Y.copy(Be).multiplyScalar(ae).round(),Me.copy(_e).multiplyScalar(ae).round(),Pe=rt;if(q!==0&&(W=N),fe.bindFramebuffer(D.FRAMEBUFFER,W)&&fe.drawBuffers(E,W),fe.viewport(Y),fe.scissor(Me),fe.setScissorTest(Pe),G){let Ee=He.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ee.__webglTexture,q)}else if(pe){let Ee=O;for(let Te=0;Te<E.textures.length;Te++){let Ne=He.get(E.textures[Te]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Te,Ne.__webglTexture,q,Ee)}}else if(E!==null&&q!==0){let Ee=He.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ee.__webglTexture,q)}Q=-1};function gc(E){let O=He.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=nt.textureFormatReadable(E.format),O.__typeReadable=nt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,q,W,G,pe,Ee,Te=0){if(!(E&&E.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ne=Ne[Ee]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Ze=fe.getBoundFramebuffer(D.READ_FRAMEBUFFER);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ne);try{let st=E.textures[Te],ft=st.format,Fe=st.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te);let _t=gc(st);if(_t.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-W&&q>=0&&q<=E.height-G&&D.readPixels(O,q,W,G,ne.convert(ft),ne.convert(Fe),pe)}finally{fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(E,O,q,W,G,pe,Ee,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ne=Ne[Ee]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(O>=0&&O<=E.width-W&&q>=0&&q<=E.height-G){let Ze=fe.getBoundFramebuffer(D.READ_FRAMEBUFFER);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ne);let st=E.textures[Te],ft=st.format,Fe=st.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te);let _t=gc(st);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Nt),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),D.readPixels(O,q,W,G,ne.convert(ft),ne.convert(Fe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ze);let bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await op(D,bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Nt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Nt),D.deleteSync(bt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,q=0){let W=Math.pow(2,-q),G=Math.floor(E.image.width*W),pe=Math.floor(E.image.height*W),Ee=O!==null?O.x:0,Te=O!==null?O.y:0;et.setTexture2D(E,0),fe.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,Ee,Te,G,pe),fe.unbindTexture()},this.copyTextureToTexture=function(E,O,q=null,W=null,G=0,pe=0){let Ee,Te,Ne,Ze,st,ft,Fe,_t,Nt,bt=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(q!==null)Ee=q.max.x-q.min.x,Te=q.max.y-q.min.y,Ne=q.isBox3?q.max.z-q.min.z:1,Ze=q.min.x,st=q.min.y,ft=q.isBox3?q.min.z:0;else{let pt=Math.pow(2,-G);Ee=Math.floor(E.width*pt),Te=Math.floor(E.height*pt),E.isDataArrayTexture?Ne=bt.depth:E.isData3DTexture?Ne=Math.floor(bt.depth*pt):Ne=1,Ze=0,st=0,ft=0}W!==null?(Fe=W.x,_t=W.y,Nt=W.z):(Fe=0,_t=0,Nt=0);let At=ne.convert(O.format),Ut=ne.convert(O.type),ke;O.isData3DTexture?(et.setTexture3D(O,0),ke=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(et.setTexture2DArray(O,0),ke=D.TEXTURE_2D_ARRAY):(et.setTexture2D(O,0),ke=D.TEXTURE_2D),fe.activeTexture(D.TEXTURE0),fe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),fe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),fe.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let ri=fe.getParameter(D.UNPACK_ROW_LENGTH),Br=fe.getParameter(D.UNPACK_IMAGE_HEIGHT),kr=fe.getParameter(D.UNPACK_SKIP_PIXELS),Jt=fe.getParameter(D.UNPACK_SKIP_ROWS),Gn=fe.getParameter(D.UNPACK_SKIP_IMAGES);fe.pixelStorei(D.UNPACK_ROW_LENGTH,bt.width),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bt.height),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,Ze),fe.pixelStorei(D.UNPACK_SKIP_ROWS,st),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,ft);let wr=E.isDataArrayTexture||E.isData3DTexture,Hr=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let pt=He.get(E),Vt=He.get(O),Pi=He.get(pt.__renderTarget),Tt=He.get(Vt.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Pi.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Kt=0;Kt<Ne;Kt++)wr&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.get(E).__webglTexture,G,ft+Kt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.get(O).__webglTexture,pe,Nt+Kt)),D.blitFramebuffer(Ze,st,Ze+Ee,st+Te,Fe,_t,Fe+Ee,_t+Te,D.DEPTH_BUFFER_BIT,D.NEAREST);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||He.has(E)){let pt=He.get(E),Vt=He.get(O);fe.bindFramebuffer(D.READ_FRAMEBUFFER,U),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,F);for(let Pi=0;Pi<Ne;Pi++)wr?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pt.__webglTexture,G,ft+Pi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pt.__webglTexture,G),Hr?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Vt.__webglTexture,pe,Nt+Pi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Vt.__webglTexture,pe),G!==0?D.blitFramebuffer(Ze,st,Ze+Ee,st+Te,Fe,_t,Fe+Ee,_t+Te,D.COLOR_BUFFER_BIT,D.NEAREST):Hr?D.copyTexSubImage3D(ke,pe,Fe,_t,Nt+Pi,Ze,st,Ee,Te):D.copyTexSubImage2D(ke,pe,Fe,_t,Ze,st,Ee,Te);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Hr?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(ke,pe,Fe,_t,Nt,Ee,Te,Ne,At,Ut,bt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(ke,pe,Fe,_t,Nt,bt.width,bt.height,Ne,At,bt.data):D.texSubImage3D(ke,pe,Fe,_t,Nt,Ee,Te,Ne,At,Ut,bt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,Fe,_t,Ee,Te,At,Ut,bt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,Fe,_t,bt.width,bt.height,At,bt.data):D.texSubImage2D(D.TEXTURE_2D,pe,Fe,_t,Ee,Te,At,Ut,bt);fe.pixelStorei(D.UNPACK_ROW_LENGTH,ri),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Br),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,kr),fe.pixelStorei(D.UNPACK_SKIP_ROWS,Jt),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,Gn),pe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&D.generateMipmap(ke),fe.unbindTexture()},this.initRenderTarget=function(E){He.get(E).__webglFramebuffer===void 0&&et.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?et.setTextureCube(E,0):E.isData3DTexture?et.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?et.setTexture2DArray(E,0):et.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){H=0,j=0,B=null,fe.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}},nn=new I;function Ti(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;nn.copy(t),nn[r]=0,nn.normalize();let h=.5*s/(s+o),c=1-nn.angleTo(e)/l;return Math.sign(nn[i])===1?c*h:o/(s+o)+h+h*(1-c)}var Oh=class Sd extends Dr{constructor(t=1,i=1,r=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(t/2,i/2,r/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:n},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,h=new I,c=new I(t,i,r).divideScalar(2).subScalar(n),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,_=new I,g=.5/s;for(let v=0,x=0;v<d.length;v+=3,x+=2)switch(l.fromArray(d,v),h.copy(l),h.x-=Math.sign(h.x)*g,h.y-=Math.sign(h.y)*g,h.z-=Math.sign(h.z)*g,h.normalize(),d[v+0]=c.x*Math.sign(l.x)+h.x*n,d[v+1]=c.y*Math.sign(l.y)+h.y*n,d[v+2]=c.z*Math.sign(l.z)+h.z*n,u[v+0]=h.x,u[v+1]=h.y,u[v+2]=h.z,Math.floor(v/p)){case 0:_.set(1,0,0),f[x+0]=Ti(_,h,"z","y",n,r),f[x+1]=1-Ti(_,h,"y","z",n,i);break;case 1:_.set(-1,0,0),f[x+0]=1-Ti(_,h,"z","y",n,r),f[x+1]=1-Ti(_,h,"y","z",n,i);break;case 2:_.set(0,1,0),f[x+0]=1-Ti(_,h,"x","z",n,t),f[x+1]=Ti(_,h,"z","x",n,r);break;case 3:_.set(0,-1,0),f[x+0]=1-Ti(_,h,"x","z",n,t),f[x+1]=1-Ti(_,h,"z","x",n,r);break;case 4:_.set(0,0,1),f[x+0]=1-Ti(_,h,"x","y",n,t),f[x+1]=1-Ti(_,h,"y","x",n,i);break;case 5:_.set(0,0,-1),f[x+0]=Ti(_,h,"x","y",n,t),f[x+1]=1-Ti(_,h,"y","x",n,i);break}}static fromJSON(t){return new Sd(t.width,t.height,t.depth,t.segments,t.radius)}},zh=class extends gu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Dr;e.deleteAttribute("uv");let t=new Ki({side:ei}),i=new Ki,r=new od(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let a=new Ct(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let n=new bu(e,i,6),s=new kt;s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),s.updateMatrix(),n.setMatrixAt(0,s.matrix),s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),s.updateMatrix(),n.setMatrixAt(1,s.matrix),s.position.set(6.167,.857,7.803),s.rotation.set(0,.561,0),s.scale.set(3.927,6.285,3.687),s.updateMatrix(),n.setMatrixAt(2,s.matrix),s.position.set(-2.017,.018,6.124),s.rotation.set(0,.333,0),s.scale.set(2.002,4.566,2.064),s.updateMatrix(),n.setMatrixAt(3,s.matrix),s.position.set(2.291,-.756,-2.621),s.rotation.set(0,-.286,0),s.scale.set(1.546,1.552,1.496),s.updateMatrix(),n.setMatrixAt(4,s.matrix),s.position.set(-2.193,-.369,-5.547),s.rotation.set(0,.516,0),s.scale.set(3.875,3.487,2.986),s.updateMatrix(),n.setMatrixAt(5,s.matrix),this.add(n);let o=new Ct(e,wa(50));o.position.set(-16.116,14.37,8.208),o.scale.set(.1,2.428,2.739),this.add(o);let l=new Ct(e,wa(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Ct(e,wa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let c=new Ct(e,wa(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);let d=new Ct(e,wa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new Ct(e,wa(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function wa(e){return new lo({color:0,emissive:16777215,emissiveIntensity:e})}var Or=(e,t)=>Math.sqrt(e*e+t*t),Fa=(e,t,i)=>Math.sqrt(e*e+t*t+i*i),Fh=new I,li=0,hi=0,ci=0,bd=new WeakMap;function Kx(e){let t=bd.get(e);if(t)return t;let i=0,r=e.length;for(let s=0;s<r;s++){let[o,l]=e[s],[h,c]=e[(s+1)%r];i+=o*c-h*l}let a=i>0?1:-1,n=[];for(let s=0;s<r-1;s++){let o=e[s+1][0]-e[s][0],l=e[s+1][1]-e[s][1],h=Or(o,l)||1;n.push([l/h*a,-o/h*a])}t=new Float32Array(r*2);for(let s=0;s<r;s++){let o=n[Math.max(0,s-1)],l=n[Math.min(r-2,s)],h=o[0]+l[0],c=o[1]+l[1],d=Or(h,c)||1;t[s*2]=h/d,t[s*2+1]=c/d}return bd.set(e,t),t}var Bh={bol:{doos:()=>[1,1,1],f(e,t,i,r){let a=Fa(t,i,r)||1e-6;return li=t/a,hi=i/a,ci=r/a,a-1}},kap:{doos:()=>[1,1,1],f(e,t,i,r){let a=Fa(t,i,r)||1e-6,n=a-1,s=e.c-i;return n>s?(li=t/a,hi=i/a,ci=r/a,n):(li=0,hi=-1,ci=0,s)}},tap:{doos:e=>{let t=Math.max(e.a,e.b);return[t,e.l/2+t,t]},f(e,t,i,r){let a=e.l,n=e.b,s=e.a,o=i+a/2,l=Or(t,r)||1e-6,h=(n-s)/a,c=Math.sqrt(Math.max(0,1-h*h)),d=-h*l+c*o,u,f,p;return d<0?(p=Or(l,o)||1e-6,u=l/p,f=o/p,p-=n):d>c*a?(p=Or(l,o-a)||1e-6,u=l/p,f=(o-a)/p,p-=s):(p=l*c+o*h-n,u=c,f=h),li=t/l*u,hi=f,ci=r/l*u,p}},doos:{doos:e=>[e.w/2,e.h/2,e.d/2],f(e,t,i,r){let a=e.r,n=Math.abs(t)-e.w/2+a,s=Math.abs(i)-e.h/2+a,o=Math.abs(r)-e.d/2+a,l=Math.max(n,0),h=Math.max(s,0),c=Math.max(o,0),d=Fa(l,h,c);if(d>1e-6)return li=Math.sign(t)*l/d,hi=Math.sign(i)*h/d,ci=Math.sign(r)*c/d,d-a;let u=Math.max(n,s,o);return li=u===n?Math.sign(t)||1:0,hi=u===s&&u!==n?Math.sign(i)||1:0,ci=u===o&&u!==n&&u!==s?Math.sign(r)||1:0,u-a}},cil:{doos:e=>{let t=Math.max(e.a,e.b);return[t,e.h/2,t]},f(e,t,i,r){let a=e.r,n=e.h/2-a,s=Math.max(0,e.a-a),o=Math.max(0,e.b-a),l=Or(t,r)||1e-6,h=l-Math.min(l,i<0?o:s),c=Math.abs(i)-n,d=s-o,u=2*n,f=Math.max(0,Math.min(1,((s-l)*d+(n-i)*u)/(d*d+u*u||1))),p=l-s+d*f,_=i-n+u*f,g=p<0&&c<0?-1:1,v=h*h+c*c,x=p*p+_*_,M,y,b;return v<x?(b=Math.sqrt(v)||1e-6,M=h/b,y=c/b*(i<0?-1:1)):(b=Math.sqrt(x)||1e-6,M=p/b,y=_/b),li=t/l*M*g,hi=y*g,ci=r/l*M*g,g*b-a}},ring:{doos:e=>[e.R+e.r,e.R+e.r,e.r],f(e,t,i,r){let a=Math.atan2(i,t);a<0&&(a+=Math.PI*2),a>e.b&&(a=a-e.b<Math.PI*2-a?e.b:0);let n=t-Math.cos(a)*e.R,s=i-Math.sin(a)*e.R,o=Fa(n,s,r)||1e-6;return li=n/o,hi=s/o,ci=r/o,o-e.r}},draai:{doos:e=>{let t=0,i=0;for(let[r,a]of e.p)t=Math.max(t,r),i=Math.max(i,Math.abs(a));return[t,i,t]},f(e,t,i,r){let a=Or(t,r)||1e-6,n=e.p,s=1e9,o=1,l=0,h=!1,c=0,d=0;for(let _=0;_<n.length-1;_++){let[g,v]=n[_],[x,M]=n[_+1],y=x-g,b=M-v,w=a-g,m=i-v,S=Math.max(0,Math.min(1,(w*y+m*b)/(y*y+b*b||1))),A=w-y*S,R=m-b*S,P=A*A+R*R;!(g===0&&x===0)&&P<s&&(s=P,o=A,l=R,c=_,d=S),v>i!=M>i&&a<(x-g)*(i-v)/(M-v)+g&&(h=!h)}let u=Math.sqrt(s)||1e-6,f=h?-1:1;o*=f/u,l*=f/u;let p=Math.min(1,u/.012);if(p<1){let _=Kx(n),g=c*2,v=_[g]+(_[g+2]-_[g])*d,x=_[g+1]+(_[g+3]-_[g+1])*d;o=o*p+v*(1-p),l=l*p+x*(1-p);let M=Or(o,l)||1;o/=M,l/=M}return li=t/a*o,hi=l,ci=r/a*o,u*f}}};function ta(e,t,i){let r=i.clone().invert(),a=r.elements,[n,s,o]=Bh[e].doos(t),l=new I(1e9,1e9,1e9),h=new I(-1e9,-1e9,-1e9);for(let c=0;c<8;c++)Fh.set(c&1?n:-n,c&2?s:-s,c&4?o:-o).applyMatrix4(i),l.min(Fh),h.max(Fh);return{soort:e,p:t,e:a,f:Bh[e].f,mn:l,mx:h}}function za(e,t,i,r){let a=e.e,n=e.f(e.p,a[0]*t+a[4]*i+a[8]*r+a[12],a[1]*t+a[5]*i+a[9]*r+a[13],a[2]*t+a[6]*i+a[10]*r+a[14]),s=a[0]*li+a[1]*hi+a[2]*ci,o=a[4]*li+a[5]*hi+a[6]*ci,l=a[8]*li+a[9]*hi+a[10]*ci,h=Fa(s,o,l)||1e-6;return li=s/h,hi=o/h,ci=l/h,n/h}function Ed(e,t=.02){return(i,r,a)=>{let n=0;for(let s of e)n+=Math.exp(Math.min(60,-za(s,i,r,a)/t));return-t*Math.log(n||1e-30)}}function Zx(e,{zacht:t=.02,cel:i=.03,rand:r=.35}={}){let a=e.filter(k=>k.weg);e=e.filter(k=>!k.weg);let n=e.filter(k=>!k.hol),s=e.filter(k=>k.hol),o=new I(1e9,1e9,1e9),l=new I(-1e9,-1e9,-1e9);for(let k of n.some(J=>J.stil)?n.filter(J=>!J.stil):n)o.min(k.mn),l.max(k.mx);let h=n.some(k=>k.stil),c=i*1.6+t*(h?5:1.5);o.addScalar(-c),l.addScalar(c);let d;for(;d=[0,1,2].map(k=>Math.ceil((l.getComponent(k)-o.getComponent(k))/i)+1),!(d[0]*d[1]*d[2]<42e4);)i*=1.15;let[u,f,p]=d,_=u,g=u*f,v=new Float32Array(u*f*p),x=t*4.5+i*1.8;for(let k of n){let J=[k.mn.x,k.mn.y,k.mn.z].map((ae,Z)=>Math.max(0,Math.floor((ae-x-o.getComponent(Z))/i))),ie=[k.mx.x,k.mx.y,k.mx.z].map((ae,Z)=>Math.min(d[Z]-1,Math.ceil((ae+x-o.getComponent(Z))/i)));for(let ae=J[2];ae<=ie[2];ae++)for(let Z=J[1];Z<=ie[1];Z++)for(let ve=J[0],Be=Z*_+ae*g;ve<=ie[0];ve++){let _e=za(k,o.x+ve*i,o.y+Z*i,o.z+ae*i),rt=Math.abs(_e)-x;if(v[Be+ve]+=Math.exp(Math.min(60,-_e/t)),rt<=i*2)continue;let ee=Math.min(ie[0]-ve,Math.floor(rt/i*.6));if(_e<0)for(let te=Math.exp(Math.min(60,x/t));ee>0;ee--)v[Be+ ++ve]+=te;else ve+=ee}}for(let k=0;k<v.length;k++){let J=v[k];v[k]=J===0?9:J>1e-30?-t*Math.log(J):9}for(let k of s)for(let J=0,ie=0;J<p;J++)for(let ae=0;ae<f;ae++)for(let Z=0;Z<u;Z++,ie++)if(v[ie]<1){let ve=-za(k,o.x+Z*i,o.y+ae*i,o.z+J*i);v[ie]=Math.max(v[ie],ve)+t*.5*Math.log(1+Math.exp(-Math.abs(v[ie]-ve)/(t*.5)))}let M=[],y=[],b=new Int32Array(u*f*p).fill(-1),w=[0,1,_,_+1,g,g+1,g+_,g+_+1],m=i*3,S=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let k=0;k<p-1;k++)for(let J=0;J<f-1;J++)for(let ie=0;ie<u-1;ie++){let ae=ie+J*_+k*g,Z=v[ae];if(Z>m||Z<-m)continue;let ve=0;for(let te=0;te<8;te++)v[ae+w[te]]<0&&(ve|=1<<te);if(ve===0||ve===255)continue;let Be=0,_e=0,rt=0,ee=0;for(let[te,re]of S){if(!((ve>>te^ve>>re)&1))continue;let de=v[ae+w[te]],xe=v[ae+w[re]],ge=de/(de-xe);Be+=(te&1)+((re&1)-(te&1))*ge,_e+=(te>>1&1)+((re>>1&1)-(te>>1&1))*ge,rt+=(te>>2)+((re>>2)-(te>>2))*ge,ee++}b[ae]=M.length/3,M.push(o.x+(ie+Be/ee)*i,o.y+(J+_e/ee)*i,o.z+(k+rt/ee)*i)}let A=(k,J,ie,ae,Z)=>{k<0||J<0||ie<0||ae<0||(Z?y.push(k,ie,J,J,ie,ae):y.push(k,J,ie,J,ae,ie))};for(let k=1;k<p-1;k++)for(let J=1;J<f-1;J++)for(let ie=1;ie<u-1;ie++){let ae=ie+J*_+k*g,Z=v[ae];if(Z>m||Z<-m)continue;let ve=Z<0;ve!==v[ae+1]<0&&A(b[ae-_-g],b[ae-g],b[ae-_],b[ae],!ve),ve!==v[ae+_]<0&&A(b[ae-1-g],b[ae-1],b[ae-g],b[ae],!ve),ve!==v[ae+g]<0&&A(b[ae-1-_],b[ae-_],b[ae-1],b[ae],!ve)}let R=M.length/3,P=new Float32Array(R*3),N=new Uint8Array(R*3),U=new Float32Array(R*3),F=Math.max(i*r,1e-4),H=new Uint8Array(R),j=new Float32Array(n.length);for(let k=0;k<R;k++){let J=M[k*3],ie=M[k*3+1],ae=M[k*3+2],Z=0,ve=1,Be=0;for(let rt=0;rt<3;rt++){let ee=0,te=0,re=0,de=0,xe=1e9;j.fill(9);for(let Oe=0;Oe<n.length;Oe++){let Ue=n[Oe];if(J<Ue.mn.x-x||J>Ue.mx.x+x||ie<Ue.mn.y-x||ie>Ue.mx.y+x||ae<Ue.mn.z-x||ae>Ue.mx.z+x)continue;let qe=za(Ue,J,ie,ae),D=Math.exp(Math.min(60,-qe/t));j[Oe]=qe,xe=Math.min(xe,qe),ee+=D,te+=li*D,re+=hi*D,de+=ci*D}if(!ee)break;let ge=-t*Math.log(ee);Z=te/ee,ve=re/ee,Be=de/ee;for(let Oe of s){let Ue=-za(Oe,J,ie,ae),qe=1/(1+Math.exp((ge-Ue)/(t*.5)));ge=Math.max(ge,Ue)+t*.5*Math.log(1+Math.exp(-Math.abs(ge-Ue)/(t*.5))),Z+=(-li-Z)*qe,ve+=(-hi-ve)*qe,Be+=(-ci-Be)*qe}let De=Z*Z+ve*ve+Be*Be||1;if(rt<2){let Oe=Math.max(-i,Math.min(i,ge))/De;J-=Z*Oe,ie-=ve*Oe,ae-=Be*Oe}else{let Oe=-1,Ue=-1,qe=-1;for(let nt=0;nt<n.length;nt++)Oe<0||j[nt]<j[Oe]?(qe=Ue,Ue=Oe,Oe=nt):Ue<0||j[nt]<j[Ue]?(qe=Ue,Ue=nt):(qe<0||j[nt]<j[qe])&&(qe=nt);let D=[Oe,Ue,qe],Rt=D.map(nt=>nt<0?0:Math.exp(-(j[nt]-xe)/F)),Ke=Rt[0]+Rt[1]+Rt[2]||1;if(D.forEach((nt,fe)=>{N[k*3+fe]=Math.max(0,nt),U[k*3+fe]=Rt[fe]/Ke}),h){let nt=0;for(let fe=0;fe<n.length;fe++)n[fe].stil&&(nt+=Math.exp(Math.min(60,-j[fe]/t)));H[k]=nt/ee>.992?1:0}}}let _e=Fa(Z,ve,Be)||1;M[k*3]=J,M[k*3+1]=ie,M[k*3+2]=ae,P[k*3]=Z/_e,P[k*3+1]=ve/_e,P[k*3+2]=Be/_e}let B=y;if(h){B=[];for(let k=0;k<y.length;k+=3)H[y[k]]&&H[y[k+1]]&&H[y[k+2]]||B.push(y[k],y[k+1],y[k+2])}if(a.length){let k=new Uint8Array(R);for(let J=0;J<R;J++)for(let ie of a)za(ie,M[J*3],M[J*3+1],M[J*3+2])<-.004&&(k[J]=1);B=B.filter((J,ie)=>{let ae=ie-ie%3;return!(k[B[ae]]&&k[B[ae+1]]&&k[B[ae+2]])})}let Q=new Int32Array(R).fill(-1),X=0;for(let k of B)Q[k]<0&&(Q[k]=X++);let Y=new Float32Array(X*3),Me=new Float32Array(X*3),Pe=new Uint8Array(X*3),K=new Float32Array(X*3);for(let k=0;k<R;k++){let J=Q[k];if(!(J<0))for(let ie=0;ie<3;ie++)Y[J*3+ie]=M[k*3+ie],Me[J*3+ie]=P[k*3+ie],Pe[J*3+ie]=N[k*3+ie],K[J*3+ie]=U[k*3+ie]}return{pos:Y,nor:Me,wie:Pe,hoe:K,idx:B.map(k=>Q[k]),n:X}}var Td=new Map,mo=0,Rn=0,xr=e=>{let t=Math.round(e*1e4)|0;mo=Math.imul(mo^t,16777619)+40503|0,Rn=Math.imul(Rn^Rn>>>15^t,1540483477)+7|0},kh=e=>{if(typeof e=="number")xr(e);else if(Array.isArray(e)){xr(e.length+.5);for(let t of e)kh(t)}else if(e&&typeof e=="object")for(let t in e)xr(t.charCodeAt(0)+t.length*300),kh(e[t]);else xr(e?77:33)},$x=Object.fromEntries(Object.keys(Bh).map((e,t)=>[e,t]));function go(e,t={}){mo=-2128831035,Rn=461845907,xr(t.zacht??-1),xr(t.cel??-1),xr(t.rand??-1);for(let a of e){xr($x[a.soort]*8+(a.hol?1:a.weg?2:0)+(a.stil?4:0)),kh(a.p);for(let n=0;n<16;n++)xr(a.e[n])}let i=`${e.length}:${mo}:${Rn}`,r=Td.get(i);return r||(r=Zx(e,t),Td.set(i,r)),r}var Pt=(e,t,i)=>Math.max(t,Math.min(i,e)),Dt=(e,t,i)=>e+(t-e)*i;var Ye=Math.PI*2;function Qx(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}var ze={nacht:"#0a1f2b",nacht2:"#12384a",fluweel:"#b3122b",rood:"#e0263c",goud:"#ffc53d",goudDonker:"#c98a12",room:"#fff4dc",sneeuw:"#f2f8ff",den:"#14693f",groen:"#1fa35c",blauw:"#1d6fd1",fries:"#0b4ea2",hout:"#8a5530",houtDonker:"#5d3620",steen:"#8f98a3",steenDonker:"#59626e",zwart:"#1c1b22",wit:"#ffffff",roze:"#ff5fa2"};var yo={ruis_:{value:null},reli_:{value:1},merk_:{value:0},rand_K:{value:new $e(.3,.25,.42)},nevelK_:{value:new $e(.7,.6,.9)},nevel_:{value:new I(-100,-101,0)}};function ey(e,t,i){let r=Array.from({length:t*i},()=>e());return(a,n)=>{let s=(a-Math.floor(a))*t,o=(n-Math.floor(n))*i,l=Math.floor(s),h=Math.floor(o),c=s-l,d=o-h,u=c*c*(3-2*c),f=d*d*(3-2*d),p=(_,g)=>r[g%i*t+_%t];return(p(l,h)*(1-u)+p(l+1,h)*u)*(1-f)+(p(l,h+1)*(1-u)+p(l+1,h+1)*u)*f}}var ty=()=>yo.ruis_.value??=iy();function iy(){let t=new Uint8Array(262144),i=Qx(4711),r=(f,p)=>ey(i,f,p),a=r(32,32),n=r(64,64),s=r(128,128),o=r(4,4),l=r(8,8),h=r(16,16),c=r(64,3),d=r(128,5);for(let f=0;f<256;f++)for(let p=0;p<256;p++){let _=p/256,g=f/256,v=(f*256+p)*4;t[v]=255*(a(_,g)*.4+n(_,g)*.35+s(_,g)*.25),t[v+1]=255*(o(_,g)*.5+l(_,g)*.3+h(_,g)*.2),t[v+2]=255*(c(_,g)*.6+d(_,g)*.4),t[v+3]=255}let u=new pr(t,256,256);return u.wrapS=u.wrapT=Kr,u.minFilter=gr,u.magFilter=qt,u.generateMipmaps=!0,u.needsUpdate=!0,u.userData.gedeeld=!0,u}Ki.prototype.onBeforeCompile=function(e){ty();for(let t of["ruis_","reli_","rand_K","nevelK_","nevel_"])e.uniforms[t]=yo[t];e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float stof_; varying vec3 vOP_, vON_; varying float vWY_; varying float vSt_; varying vec4 vStf_; varying vec2 vLaag_;
vec4 soort_(float s) { return s < 0.5 ? vec4(0.42, 0.62, 1.0, 0.0) : s < 1.5 ? vec4(0.1, 0.12, 1.3, 0.5) : s < 2.5 ? vec4(1.0, 0.95, 1.0, 0.5) : s < 3.5 ? vec4(0.6, 0.16, 2.6, 0.9) : s < 4.5 ? vec4(1.9, 0.9, 2.2, 1.0) : s < 5.5 ? vec4(0.3, 1.5, 1.0, 0.0) : s < 6.5 ? vec4(0.0, 0.0, 1.0, 0.0) : s < 7.5 ? vec4(1.5, 0.12, 1.15, 0.86) : s < 8.5 ? vec4(2.4, 1.0, 2.2, 0.95) : s < 9.5 ? vec4(1.2, 0.8, 1.9, 0.95) : s < 10.5 ? vec4(1.3, 1.1, 3.4, 0.88) : vec4(3.0, 1.2, 2.3, 0.80); }`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 o_ = vec4(transformed, 1.0); vec3 n_ = objectNormal;
#ifdef USE_INSTANCING
 o_ = instanceMatrix * o_; n_ = mat3(instanceMatrix) * n_;
#endif
#ifdef USE_BATCHING
 mat4 mm_ = batchingMatrix;
#else
 mat4 mm_ = modelMatrix;
#endif
 vWY_ = (mm_ * o_).y;
#ifdef USE_SKINNING
 o_ = vec4(position, 1.0); n_ = normal;
#endif
 vOP_ = o_.xyz * length(mm_[0].xyz); vON_ = n_; float c_ = floor(stof_ / 16.0 + 0.01); vSt_ = floor(stof_ - c_ * 16.0 + 0.5); vStf_ = soort_(vSt_); vLaag_ = c_ < 0.5 ? vec2(-1.0) : c_ < 1.5 ? vec2(0.24, 0.02) : vec2(0.26, 0.85); }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOP_, vON_; varying float vWY_; varying float vSt_; varying vec4 vStf_; varying vec2 vLaag_; uniform sampler2D ruis_; uniform float reli_; uniform vec3 rand_K, nevelK_, nevel_; float korrel_ = 0.0, bult_ = 0.0, sneeuw_ = 0.0;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 stf_ = vStf_; sneeuw_ = step(6.5, vSt_) * step(vSt_, 7.5); float haar_ = step(1.5, vSt_) * step(vSt_, 2.5), hout_ = step(4.5, vSt_) * step(vSt_, 5.5);
if (reli_ > 0.01) { vec3 b_ = abs(vON_); b_ *= b_; b_ *= b_; b_ /= max(b_.x + b_.y + b_.z, 1e-4); vec3 p_ = vOP_ * 0.62 * stf_.z; vec2 lok_ = haar_ > 0.5 ? vec2(atan(abs(vOP_.x), vOP_.z) * 0.95, vOP_.y * 0.7) : vec2(p_.y * 1.6 + p_.z * 1.6, p_.x * 0.12); b_ = mix(b_, vec3(1.0, 0.0, 0.0), max(haar_, hout_)); vec3 r_ = texture2D(ruis_, mix(p_.zy, lok_, max(haar_, hout_))).rgb * b_.x + texture2D(ruis_, p_.xz).rgb * b_.y + texture2D(ruis_, p_.xy).rgb * b_.z; r_ = mix(r_, r_.bbb, max(haar_, hout_)); float g_ = texture2D(ruis_, (p_.xz + p_.y * 0.37) * 0.17).g;
 korrel_ = r_.r - 0.5; bult_ = ((g_ - 0.5) * 1.4 + (r_.g - 0.5) * 0.5) * sneeuw_;
 if (vSt_ > 7.5) { vec2 q_ = abs(vON_.y) > 0.5 ? vOP_.xz : vOP_.xy; float ver_ = clamp(1.0 - length(vViewPosition) / 60.0, 0.0, 1.0);
  if (vSt_ < 8.5) { vec2 s_ = vec2(texture2D(ruis_, vec2(q_.x * 1.9 + q_.y * 0.5, q_.y * 0.22 - q_.x * 0.06)).r, texture2D(ruis_, vec2(q_.x * 1.6 - q_.y * 0.7, q_.y * 0.25 + q_.x * 0.09) + 0.37).r); float spriet_ = max(s_.x, s_.y) - 0.52; korrel_ = spriet_ * 1.7 * (0.35 + 0.65 * ver_); diffuseColor.rgb *= 1.0 + spriet_ * 1.5 * (0.4 + 0.6 * ver_); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 1.18, 0.6), smoothstep(0.5, 0.85, g_) * 0.35); }
  else if (vSt_ < 9.5) { float k_ = texture2D(ruis_, q_ * 0.045).g, rib_ = sin((q_.y + q_.x * 0.25) * 3.4 + k_ * 16.0); bult_ = (rib_ * 0.5 + 0.5) * smoothstep(0.35, 0.62, texture2D(ruis_, q_ * 0.021 + 0.3).g) * 0.35; diffuseColor.rgb *= 0.95 + bult_ * 0.35 + korrel_ * 0.16; }
  else if (vSt_ > 10.5) { korrel_ *= 1.5; diffuseColor.rgb *= 1.0 + korrel_ * (1.1 + 0.4 * ver_); }
  else { float v_ = texture2D(ruis_, q_ * 0.05).g, z_ = texture2D(ruis_, q_ * 1.7).r; diffuseColor.rgb *= 0.90 + 0.34 * smoothstep(0.56, 0.72, z_) - 0.10 * smoothstep(0.5, 0.36, z_) + (v_ - 0.5) * 0.55 - 0.22 * smoothstep(0.60, 0.66, texture2D(ruis_, q_ * 0.031 + 0.7).g); } }
 diffuseColor.rgb *= 1.0 + reli_ * stf_.y * (korrel_ * 0.07 * (1.0 + 3.0 * max(haar_, hout_)) + (r_.g - 0.5) * 0.13 + (g_ - 0.5) * 0.24); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
#ifdef LAGEN_
 if (vLaag_.x >= 0.0) roughnessFactor = vLaag_.x;
#endif
if (stf_.w > 0.0) roughnessFactor = max(stf_.w, 0.0); roughnessFactor = clamp(roughnessFactor * (1.0 + korrel_ * 0.5 * reli_ * min(1.0, stf_.y)), 0.03, 1.0);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
#ifdef LAGEN_
 if (vLaag_.y >= 0.0) metalnessFactor = vLaag_.y;
#endif`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (reli_ > 0.01) { float h_ = (korrel_ + bult_ * 14.0) * 0.006 * reli_ * stf_.x * min(1.0, roughnessFactor * 1.4) * (1.0 - 0.88 * metalness) / stf_.z; vec3 x_ = dFdx(-vViewPosition), y_ = dFdy(-vViewPosition), a_ = cross(y_, normal), c_ = cross(normal, x_); float d_ = dot(x_, a_) * faceDirection; vec3 q_ = sign(d_) * (dFdx(h_) * a_ + dFdy(h_) * c_); normal = normalize(abs(d_) * normal - q_); }`).replace("#include <opaque_fragment>",`{ vec3 op_ = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); float nv_ = saturate(dot(normal, normalize(vViewPosition))), rand_ = pow(1.0 - nv_, 2.6) * (1.0 - smoothstep(0.7, 0.98, dot(normal, op_))), huid_ = step(0.5, vSt_) * step(vSt_, 1.5), pluis_ = step(2.5, vSt_) * step(vSt_, 4.5);

 // Sneeuw laat licht door: schaduwen worden helder blauw in plaats van grijs, en in de zon glinsteren losse korrels.
 if (sneeuw_ > 0.5) { float l_ = dot(outgoingLight, vec3(0.3, 0.55, 0.15)); outgoingLight += diffuseColor.rgb * vec3(0.13, 0.20, 0.34) * (1.0 - smoothstep(0.25, 0.95, l_)); vec3 w_ = fwidth(vOP_); float m_ = exp2(ceil(log2(max(w_.x, max(w_.y, w_.z)) * 0.8 + 1e-5))); vec3 g_ = floor(vOP_ / m_); float s_ = fract(sin(dot(g_, vec3(12.9898, 78.233, 37.719))) * 43758.5453), t_ = fract(s_ * 91.7 + dot(normalize(vViewPosition), vec3(4.1, 6.3, 3.7)) + dot(g_, vec3(0.13, 0.31, 0.27))); outgoingLight += vec3(0.95, 1.0, 1.1) * step(0.985, s_) * smoothstep(0.80, 1.0, t_) * smoothstep(0.35, 0.8, l_) * 0.9 * step(m_, 0.09); }
 outgoingLight += (diffuseColor.rgb * 0.7 + rand_K * 0.35) * rand_ * 0.42 * (1.0 - huid_ * 0.45) * (1.0 - sneeuw_ * 0.6); outgoingLight += diffuseColor.rgb * vec3(0.30, 0.06, 0.02) * huid_ * pow(1.0 - nv_, 1.6) * 0.8; outgoingLight += diffuseColor.rgb * pluis_ * pow(1.0 - nv_, 3.0) * 0.16; }
#include <opaque_fragment>`).replace("#include <fog_fragment>",`#include <fog_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, nevelK_, nevel_.z * smoothstep(nevel_.x, nevel_.y, vWY_));`)};var Ba={gewoon:0,huid:1,haar:2,stof:3,bont:4,hout:5,glad:6,sneeuw:7,gras:8,zand:9,asfalt:10,blad:11};var Mr={mat:new Ki({vertexColors:!0,roughness:.72,metalness:0}),glans:new Ki({vertexColors:!0,roughness:.24,metalness:.02}),metaal:new Ki({vertexColors:!0,roughness:.26,metalness:.85}),gloei:new bn({vertexColors:!0,toneMapped:!1}),glas:new Ki({vertexColors:!0,roughness:.08,metalness:0,transparent:!0,opacity:.42,depthWrite:!1})};Mr.mat.defines.LAGEN_="";var Hh={mat:0,glans:16,metaal:32},ry=e=>{let t=e.clone();return e.defines&&(t.defines={...e.defines}),t.userData.gedeeld=!0,t};Mr.lijf=ry(Mr.mat);for(let e of Object.values(Mr))e.userData.gedeeld=!0;var ay=e=>(e.onBeforeCompile=t=>{t.uniforms.merk_=yo.merk_,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float merk_;`).replace("#include <fog_fragment>",`#include <fog_fragment>
gl_FragColor.a *= 1.0 - merk_;`)},e.customProgramCacheKey=()=>"licht",e);ay(Mr.gloei);var wd=new Map;function Qi(e){if(e&&e.isColor)return e;let t=wd.get(e);return t||(t=new $e(e),wd.set(e,t)),t}function Ve(e,t){let i=Qi(e).clone();return t>=0?i.lerp(Qi("#ffffff"),t):i.lerp(Qi("#000000"),-t)}var Rd=new Map;function ny(e,t,i,r){let a=new Mt,n=[],s=[],o=[],l=Math.min(i*.24,(e||1e9)*.24,(t||1e9)*.24,.05),h=Math.hypot(i,t-e)||1,c=i/h,d=(t-e)/h,u=i/2,f=v=>e+(t-e)*(u-v)/i,p=(v,x,M,y)=>{let b=n.length/3;for(let w=0;w<=r;w++){let m=w/r*Ye,S=Math.sin(m),A=Math.cos(m);n.push(v*S,x,v*A),s.push(M*S,y,M*A)}return b},_=(v,x)=>{for(let M=0;M<r;M++)o.push(v+M,x+M,v+M+1,x+M,x+M+1,v+M+1)},g;if(e>0){let v=n.length/3;n.push(0,u,0),s.push(0,1,0);let x=p(e-l,u,0,1);for(let y=0;y<r;y++)o.push(v,x+y,x+y+1);g=x;let M=p(f(u-l),u-l,c,d);_(g,M),g=M}else{let v=p(0,u,c*.5,.87),x=p(f(u-i*.1),u-i*.1,c,d);_(v,x),g=x}if(t>0){let v=p(f(-u+l),-u+l,c,d);_(g,v);let x=p(t-l,-u,0,-1);_(v,x);let M=n.length/3;n.push(0,-u,0),s.push(0,-1,0);for(let y=0;y<r;y++)o.push(M,x+y+1,x+y)}else{let v=p(0,-u,c*.5,-.87);_(g,v)}return a.setAttribute("position",new Qe(n,3)),a.setAttribute("normal",new Qe(s,3)),a.setIndex(o),a}function yr(e,t){let i=Rd.get(e);return i||(i=t(),Rd.set(e,i)),i}var sy=new it,vo=new it,oy=new Bi,Ad=new Ri,ly=new I,hy=new I,ui=new I,Gh=new tt,Id=[],Wh=class{constructor(){this.maat(4096,12288),this.leeg()}maat(t,i){let r=(a,n,s)=>{let o=new s(n);return a&&o.set(a.subarray(0,Math.min(a.length,n))),o};t&&(this.N=t,this.pos=r(this.pos,t*3,Float32Array),this.nor=r(this.nor,t*3,Float32Array),this.kle=r(this.kle,t*3,Float32Array),this.stof=r(this.stof,t,Float32Array)),i&&(this.M=i,this.idx=r(this.idx,i,Uint32Array))}leeg(){this.n=this.m=0,this.heeftStof=!1}ruim(t,i){let r=this.n+t,a=this.m+i;(r>this.N||a>this.M)&&this.maat(r>this.N?Math.max(r,this.N*2):0,a>this.M?Math.max(a,this.M*2):0)}vorm(){let{n:t,m:i,pos:r}=this,a=new Mt,n=(s,o,l)=>a.setAttribute(s,new Bt(o,l));return n("position",r.slice(0,t*3),3),n("normal",this.nor.slice(0,t*3),3),n("color",this.kle.slice(0,t*3),3),this.heeftStof&&n("stof_",this.stof.slice(0,t),1),a.setIndex(new Bt(t>65535?this.idx.slice(0,i):new Uint16Array(this.idx.subarray(0,i)),1)),uy(a),this.leeg(),Id.push(this),a}},cy=()=>Id.pop()||new Wh;function uy(e){let t=e.attributes.position.array,i=t.length,r=1/0,a=1/0,n=1/0,s=-1/0,o=-1/0,l=-1/0;for(let f=0;f<i;f+=3){let p=t[f],_=t[f+1],g=t[f+2];p<r&&(r=p),p>s&&(s=p),_<a&&(a=_),_>o&&(o=_),g<n&&(n=g),g>l&&(l=g)}let h=(r+s)/2,c=(a+o)/2,d=(n+l)/2,u=0;for(let f=0;f<i;f+=3){let p=t[f]-h,_=t[f+1]-c,g=t[f+2]-d,v=p*p+_*_+g*g;v>u&&(u=v)}return e.boundingSphere=new Wt(new I(h,c,d),Math.sqrt(u)),e}Object.assign(at,{skinbase_vertex:`#ifdef USE_SKINNING
 mat4 botMat_ = bindMatrixInverse * getBoneMatrix(skinIndex.x);
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
 objectNormal = mat3(botMat_) * objectNormal;
#endif`,skinning_vertex:`#ifdef USE_SKINNING
 transformed = (botMat_ * vec4(transformed, 1.0)).xyz;
#endif`});var Cd=new it,Nd=new wn;Nd.userData.gedeeld=!0;var jh=class extends bh{update(){let t=this.bones,i=this.boneMatrices;for(let r=0;r<t.length;r++)this.weg?.[r]?i.fill(0,r*16,r*16+16):t[r].matrixWorld.toArray(i,r*16);this.boneTexture&&(this.boneTexture.needsUpdate=!0)}};function Ud(e){let t=0,i=0;for(let{g:f}of e)t+=f.attributes.position.count,i+=f.index.count;let r=new Float32Array(t*3),a=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t),o=new Uint8Array(t*4),l=t>65535?new Uint32Array(i):new Uint16Array(i),h=0,c=0;for(let{g:f,bot:p}of e){let _=f.attributes,g=_.position.count,v=f.index.array;r.set(_.position.array,h*3),a.set(_.normal.array,h*3),n.set(_.color.array,h*3),_.stof_&&s.set(_.stof_.array,h);for(let x=h;x<h+g;x++)o[x*4]=p;for(let x=0;x<v.length;x++)l[c++]=v[x]+h;h+=g}let d=new Mt,u=(f,p,_)=>d.setAttribute(f,new Bt(p,_));return u("position",r,3),u("normal",a,3),u("color",n,3),u("stof_",s,1),u("skinIndex",o,4),d.setIndex(new Bt(l,1)),d}function Dd(e,t){let i=new Sh(e,Mr.lijf);return i.bind(new jh(t,t.map(()=>Cd)),Cd),i.customDepthMaterial=Nd,i.castShadow=i.receiveShadow=!0,i.boundingSphere=new Wt(new I(0,.85,0),1.5),i.raycast=()=>{},i}var jt={grof:!1},xo=class{constructor(){this.lagen={},this.stapel=[new it],this.detail=1}matrix(t){Ad.set(t.rx||0,t.ry||0,t.rz||0,t.orde||"XYZ");let i=t.s??1;return sy.compose(ly.set(t.x||0,t.y||0,t.z||0),oy.setFromEuler(Ad),hy.set((t.sx??1)*i,(t.sy??1)*i,(t.sz??1)*i))}groep(t,i){let r=new it().multiplyMatrices(this.stapel[this.stapel.length-1],this.matrix(t));return this.stapel.push(r),i(this),this.stapel.pop(),this}laag_(t){let i=this.apart||Hh[t]===void 0?t:"mat";return this.lagen[i]||(this.lagen[i]=cy())}voeg(t,i,r={}){let a=r.laag||"mat",n=this.laag_(a),s=(r.stof===void 0?this.stof||(i===ze.sneeuw?Ba.sneeuw:0):Ba[r.stof]||0)+(this.apart?0:Hh[a]||0),o=vo.multiplyMatrices(this.stapel[this.stapel.length-1],this.matrix(r)).elements,l=vo.determinant()<0,h=Gh.getNormalMatrix(vo).elements,c=t.attributes.position,d=c.array,u=t.attributes.normal.array,f=c.count,p=t.index?.array,_=p?p.length:f,g=Qi(i),v=r.onder?Qi(r.onder):null,x=r.vervorm;n.ruim(f,_);let M=0,y=1;v&&(t.boundingBox||t.computeBoundingBox(),M=t.boundingBox.min.y,y=t.boundingBox.max.y-M||1);let{pos:b,nor:w,kle:m,stof:S,idx:A}=n,R=o[0],P=o[1],N=o[2],U=o[4],F=o[5],H=o[6],j=o[8],B=o[9],Q=o[10],X=o[12],Y=o[13],Me=o[14],Pe=h[0],K=h[1],k=h[2],J=h[3],ie=h[4],ae=h[5],Z=h[6],ve=h[7],Be=h[8],_e=g.r,rt=g.g,ee=g.b;for(let de=0,xe=0,ge=n.n*3;de<f;de++,xe+=3,ge+=3){let De=d[xe],Oe=d[xe+1],Ue=d[xe+2];if(v){let He=(Oe-M)/y;m[ge]=v.r+(_e-v.r)*He,m[ge+1]=v.g+(rt-v.g)*He,m[ge+2]=v.b+(ee-v.b)*He}else m[ge]=_e,m[ge+1]=rt,m[ge+2]=ee;b[ge]=R*De+U*Oe+j*Ue+X,b[ge+1]=P*De+F*Oe+B*Ue+Y,b[ge+2]=N*De+H*Oe+Q*Ue+Me,x&&(x(ui.set(R*De+U*Oe+j*Ue+X,P*De+F*Oe+B*Ue+Y,N*De+H*Oe+Q*Ue+Me)),b[ge]=ui.x,b[ge+1]=ui.y,b[ge+2]=ui.z);let qe=u[xe],D=u[xe+1],Rt=u[xe+2],Ke=Pe*qe+J*D+Z*Rt,nt=K*qe+ie*D+ve*Rt,fe=k*qe+ae*D+Be*Rt,dt=1/(Math.sqrt(Ke*Ke+nt*nt+fe*fe)||1);w[ge]=Ke*dt,w[ge+1]=nt*dt,w[ge+2]=fe*dt}s&&(n.heeftStof=!0),S.fill(s,n.n,n.n+f);let te=n.n,re=n.m;if(p)if(l)for(let de=0;de<_;de+=3)A[re++]=te+p[de],A[re++]=te+p[de+2],A[re++]=te+p[de+1];else for(let de=0;de<_;de++)A[re++]=te+p[de];else for(let de=0;de<f;de+=3)A[re++]=te+de,A[re++]=te+de+(l?2:1),A[re++]=te+de+(l?1:2);return n.m=re,n.n+=f,this}doos(t,i,r,a,n={}){let s=n.r??Math.min(t,i,r)*.14,o=s>0?yr(`rd${jt.grof?1:2},${t.toFixed(3)},${i.toFixed(3)},${r.toFixed(3)},${s.toFixed(3)}`,()=>new Oh(t,i,r,jt.grof?1:2,s)):yr(`d${t.toFixed(3)},${i.toFixed(3)},${r.toFixed(3)}`,()=>new Dr(t,i,r));return this.voeg(o,a,n)}bol(t,i,r={}){let a=r.seg?jt.grof?Math.min(r.seg,t>.6?12:t>.2?10:t>.09?8:6):r.seg:jt.grof?t>.9?20:t>.35?13:t>.12?9:6:t>.5?28:t>.12?18:10,n=yr(`b${a}`,()=>new oo(1,a,Math.max(6,Math.round(a*.7))));return this.voeg(n,i,{...r,sx:(r.sx??1)*t,sy:(r.sy??1)*t,sz:(r.sz??1)*t})}kap(t,i,r,a={}){let n=yr(`k${i.toFixed(2)}`,()=>new oo(1,26,14,0,Ye,0,i));return this.voeg(n,r,{...a,sx:(a.sx??1)*t,sy:(a.sy??1)*t,sz:(a.sz??1)*t})}cil(t,i,r,a,n={}){let s=Math.max(t,i),o=n.seg||(jt.grof?s>.4?18:8:s>.4?32:s>.12?22:s>.04?14:9),l=yr(`c${t.toFixed(3)},${i.toFixed(3)},${r.toFixed(3)},${o},${n.open?1:0}`,()=>n.open||o<7?new Tn(t,i,r,o,1,!!n.open):ny(t,i,r,o));return this.voeg(l,a,n)}kegel(t,i,r,a={}){return this.cil(0,t,i,r,a)}staaf(t,i,r,a={}){let n=yr(`s${jt.grof?1:0},${t.toFixed(3)},${i.toFixed(3)}`,()=>new Eh(t,i,jt.grof?3:5,jt.grof?7:12));return this.voeg(n,r,a)}tap(t,i,r,a,n={}){let s=yr(`p${jt.grof?1:0},${t.toFixed(3)},${i.toFixed(3)},${r.toFixed(3)}`,()=>{let o=Math.asin(Pt((i-t)/r,-1,1)),l=Math.max(t,i),h=jt.grof||l<.02?3:5,c=[];for(let d=0;d<=h;d++){let u=Math.PI/2-(Math.PI/2-o)*d/h;c.push([Math.cos(u)*t,r/2+Math.sin(u)*t])}for(let d=0;d<=h;d++){let u=o-(Math.PI/2+o)*d/h;c.push([Math.cos(u)*i,-r/2+Math.sin(u)*i])}return new so(c.reverse().map(([d,u])=>new ce(Math.max(0,d),u)),jt.grof||l<.02?8:16)});return this.voeg(s,a,n)}smelt(t,i){let r=new Xh;if(i(r),!r.l.length)return this;let a=jt.grof?1.7:1,n=go(r.l,{zacht:t.zacht,cel:(t.cel??.03)*a,rand:t.rand}),s=t.laag||"mat",o=this.laag_(s),l=vo.multiplyMatrices(this.stapel[this.stapel.length-1],this.matrix(t)),h=r.l.filter(y=>!y.hol&&!y.weg),c=(Ba[t.stof]||this.stof||(h.length&&h.every(y=>y.k===Qi(ze.sneeuw))?Ba.sneeuw:0))+(this.apart?0:Hh[s]||0);Gh.getNormalMatrix(l),c&&(o.heeftStof=!0);let d=l.determinant()<0,u=t.vervorm;o.ruim(n.n,n.idx.length);let{pos:f,nor:p,kle:_,stof:g,idx:v}=o;for(let y=0,b=o.n*3;y<n.n;y++,b+=3){ui.set(n.pos[y*3],n.pos[y*3+1],n.pos[y*3+2]);let w=0,m=0,S=0;for(let A=0;A<3;A++){let R=n.hoe[y*3+A];if(!R)continue;let P=h[n.wie[y*3+A]],N=P.k,U=N.r,F=N.g,H=N.b;if(P.onder){let j=Pt((ui.y-P.mn.y)/(P.mx.y-P.mn.y||1),0,1);U=Dt(P.onder.r,U,j),F=Dt(P.onder.g,F,j),H=Dt(P.onder.b,H,j)}w+=U*R,m+=F*R,S+=H*R}ui.applyMatrix4(l),u&&u(ui),f[b]=ui.x,f[b+1]=ui.y,f[b+2]=ui.z,ui.set(n.nor[y*3],n.nor[y*3+1],n.nor[y*3+2]).applyMatrix3(Gh).normalize(),p[b]=ui.x,p[b+1]=ui.y,p[b+2]=ui.z,_[b]=w,_[b+1]=m,_[b+2]=S}g.fill(c,o.n,o.n+n.n);let x=n.idx,M=o.m;for(let y=0;y<x.length;y+=3)v[M++]=o.n+x[y],v[M++]=o.n+x[y+(d?2:1)],v[M++]=o.n+x[y+(d?1:2)];return o.m=M,o.n+=n.n,this}van(t,i){let r=this.stof;return this.stof=Ba[t]||0,i(this),this.stof=r,this}ring(t,i,r,a={}){let n=yr(`r${jt.grof?1:0},${t.toFixed(3)},${i.toFixed(3)},${(a.boog||Ye).toFixed(2)}`,()=>new Nh(t,i,jt.grof?6:10,t>1?jt.grof?32:48:jt.grof?12:24,a.boog||Ye));return this.voeg(n,r,a)}draai(t,i,r={}){return this.voeg(new so(t.map(([a,n])=>new ce(a,n)),r.seg||24),i,r)}vorm(t,i,r,a={}){let n=a.r??0,s=new Ih(t,{depth:i,bevelEnabled:n>0,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:14});return s.translate(0,0,-i/2),this.voeg(s,r,a)}tussen(t,i,r,a,n={}){let s=new I().subVectors(i,t),o=s.length();if(o<1e-5)return this;let l=yr(`t${r.toFixed(3)},${n.seg||8}`,()=>new Tn(r,r,1,n.seg||8)),h=new Bi().setFromUnitVectors(new I(0,1,0),s.clone().normalize()),c=new Ri().setFromQuaternion(h);return this.voeg(l,a,{...n,x:(t.x+i.x)/2,y:(t.y+i.y)/2,z:(t.z+i.z)/2,rx:c.x,ry:c.y,rz:c.z,sy:o})}maak(t={}){let i=new Ir;for(let[r,a]of Object.entries(this.lagen)){if(!a.n)continue;let n=a.vorm(),s=new Ct(n,Mr[r]);s.castShadow=r!=="gloei"&&r!=="glas"&&t.schaduw!==!1,s.receiveShadow=r!=="gloei"&&t.ontvang!==!1,r==="glas"&&(s.renderOrder=2),i.add(s)}return this.lagen={},(t.x||t.y||t.z)&&i.position.set(t.x||0,t.y||0,t.z||0),i}},Xh=class{constructor(){this.l=[],this.B=new xo}zet_(t,i,r,a={}){let n=new it().multiplyMatrices(this.B.stapel[this.B.stapel.length-1],this.B.matrix(a)),s=ta(t,i,n);return s.k=Qi(r),s.onder=a.onder?Qi(a.onder):null,s.hol=!!a.hol,s.stil=!!a.stil,s.weg=!!a.weg,this.l.push(s),this}groep(t,i){return this.B.groep(t,()=>i(this)),this}bol(t,i,r={}){return this.zet_("bol",{},i,{...r,sx:(r.sx??1)*t,sy:(r.sy??1)*t,sz:(r.sz??1)*t})}kap(t,i,r,a={}){return this.zet_("kap",{c:+Math.cos(i).toFixed(4)},r,{...a,sx:(a.sx??1)*t,sy:(a.sy??1)*t,sz:(a.sz??1)*t})}staaf(t,i,r,a){return this.zet_("tap",{a:t,b:t,l:i},r,a)}tap(t,i,r,a,n){return this.zet_("tap",{a:t,b:i,l:r},a,n)}doos(t,i,r,a,n={}){return this.zet_("doos",{w:t,h:i,d:r,r:n.r??Math.min(t,i,r)*.14},a,n)}cil(t,i,r,a,n={}){return this.zet_("cil",{a:t,b:i,h:r,r:n.r??Math.min(r,Math.max(t,i))*.14},a,n)}kegel(t,i,r,a){return this.cil(0,t,i,r,a)}ring(t,i,r,a={}){return this.zet_("ring",{R:t,r:i,b:a.boog||Ye},r,a)}draai(t,i,r){return this.zet_("draai",{p:t},i,r)}tussen(t,i,r,a,n={}){let s=new I().subVectors(i,t),o=s.length();if(o<1e-5)return this;let l=new Ri().setFromQuaternion(new Bi().setFromUnitVectors(new I(0,1,0),s.normalize()));return this.zet_("tap",{a:n.eind??r,b:r,l:o},a,{...n,x:(t.x+i.x)/2,y:(t.y+i.y)/2,z:(t.z+i.z)/2,rx:l.x,ry:l.y,rz:l.z})}};function gt(e,t){let i=new xo;return i.apart=!!t?.apart,e(i),i.maak(t)}var $2=[0,1].map(()=>{let e=new wn;return e.userData.gedeeld=!0,e});function Mo(e){e&&(e.traverse(t=>{t.geometry&&!t.geometry.userData.gedeeld&&t.geometry.dispose(),t.isSkinnedMesh&&t.skeleton.dispose(),t.isBatchedMesh&&t.dispose(),t.isLight&&t.dispose?.();let i=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let r of i)if(!r.userData.gedeeld){for(let a of[r.map,r.emissiveMap,r.bumpMap,r.alphaMap,...Object.values(r.uniforms||{}).map(n=>n?.value)])a?.isTexture&&!a.isRenderTargetTexture&&!a.userData.gedeeld&&a.dispose();r.dispose()}}),e.parent&&e.parent.remove(e))}function Sr(e,t,i){let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");return i&&i(a,e,t),r}function br(e,t={}){let i=new Th(e);return i.colorSpace=si,i.anisotropy=4,t.herhaal&&(i.wrapS=i.wrapT=Kr,i.repeat.set(t.herhaal[0],t.herhaal[1])),i}function dy(e,t,i,r,a){e.save(),e.translate(t,i),e.scale(r,r),e.fillStyle=a,e.beginPath(),e.moveTo(0,1),e.bezierCurveTo(-.55,.62,-.95,.15,-.88,-.38),e.bezierCurveTo(-.8,-.95,-.18,-.98,0,-.42),e.bezierCurveTo(.18,-.98,.8,-.95,.88,-.38),e.bezierCurveTo(.95,.15,.55,.62,0,1),e.fill(),e.restore()}function Tr(e,t,i,r,a,n=5,s=.42){e.fillStyle=a,e.beginPath();for(let o=0;o<n*2;o++){let l=-Math.PI/2+o*Math.PI/n,h=o%2?r*s:r;e.lineTo(t+Math.cos(l)*h,i+Math.sin(l)*h)}e.closePath(),e.fill()}var fy={groningen(e,t,i){e.fillStyle="#d8232f",e.fillRect(0,0,t,i),e.fillStyle="#1b4fa0",e.fillRect(t/2,0,t/2,i/2),e.fillRect(0,i/2,t/2,i/2);let r=i*.34,a=i*.17;e.fillStyle="#fff",e.fillRect(0,i/2-r/2,t,r),e.fillRect(t/2-r/2,0,r,i),e.fillStyle="#009a44",e.fillRect(0,i/2-a/2,t,a),e.fillRect(t/2-a/2,0,a,i)},drenthe(e,t,i){e.fillStyle="#fff",e.fillRect(0,0,t,i),e.fillStyle="#d8232f",e.fillRect(0,i*.11,t,i*.1),e.fillRect(0,i*.79,t,i*.1);let r=t/2,a=i*.5,n=i*.75;e.fillStyle="#17161b",e.fillRect(r-a*.22,n-a*.72,a*.44,a*.72),e.fillRect(r-a*.3,n-a*.1,a*.6,a*.1);for(let s=-1;s<=1;s++)e.fillRect(r+s*a*.19-a*.065,n-a*.9,a*.13,a*.2);e.fillStyle="#fff",e.beginPath(),e.arc(r,n-a*.2,a*.085,Math.PI,0),e.lineTo(r+a*.085,n-a*.02),e.lineTo(r-a*.085,n-a*.02),e.fill(),e.fillRect(r-a*.12,n-a*.55,a*.07,a*.13),e.fillRect(r+a*.05,n-a*.55,a*.07,a*.13);for(let s of[-1,1])for(let o=0;o<3;o++)Tr(e,r+s*t*(.2+(o===1?.1:0)),i*(.33+o*.17),i*.07,"#d8232f")},friesland(e,t,i){e.fillStyle="#fff",e.fillRect(0,0,t,i),e.save(),e.translate(t/2,i/2),e.rotate(-Math.PI/4);let r=Math.hypot(t,i),a=r/8.4;e.fillStyle="#0b4ea2";for(let s=-3;s<=3;s+=2)e.fillRect(-r,s*a-a/2,r*2,a);let n=a*.4;for(let[s,o]of[[-2,2],[0,3],[2,2]])for(let l=0;l<o;l++)dy(e,(l-(o-1)/2)*a*1.9,s*a,n,"#d8232f");e.restore()},griekenland(e,t,i){let r=i/9;for(let a=0;a<9;a++)e.fillStyle=a%2?"#fff":"#0d5eaf",e.fillRect(0,a*r,t,r+1);e.fillStyle="#0d5eaf",e.fillRect(0,0,r*5,r*5),e.fillStyle="#fff",e.fillRect(r*2,0,r,r*5),e.fillRect(0,r*2,r*5,r)},spanje(e,t,i){e.fillStyle="#c60b1e",e.fillRect(0,0,t,i),e.fillStyle="#ffc400",e.fillRect(0,i/4,t,i/2),e.save(),e.translate(t*.32,i*.5);let r=i/256;e.scale(r,r);for(let a of[-1,1])e.fillStyle="#d9d2c0",e.fillRect(a*40-5,-26,10,56),e.fillStyle="#c60b1e",e.fillRect(a*40-8,-10,16,8),e.fillStyle="#c98a12",e.fillRect(a*40-8,-32,16,7);e.beginPath(),e.moveTo(-26,-24),e.lineTo(26,-24),e.lineTo(26,12),e.quadraticCurveTo(26,36,0,38),e.quadraticCurveTo(-26,36,-26,12),e.closePath(),e.save(),e.clip(),e.fillStyle="#c60b1e",e.fillRect(-26,-24,26,31),e.fillStyle="#f4f0e6",e.fillRect(0,-24,26,31),e.fillStyle="#ffc400",e.fillRect(-26,7,26,34),e.fillStyle="#c60b1e";for(let a=0;a<3;a++)e.fillRect(-23+a*9,7,5,34);e.fillRect(0,7,26,34),e.restore(),e.lineWidth=3,e.strokeStyle="#8a5a08",e.stroke(),e.fillStyle="#c98a12",e.beginPath(),e.moveTo(-24,-28),e.lineTo(-28,-50),e.lineTo(-13,-38),e.lineTo(0,-54),e.lineTo(13,-38),e.lineTo(28,-50),e.lineTo(24,-28),e.fill(),e.restore()},nederland(e,t,i){["#ae1c28","#ffffff","#21468b"].forEach((r,a)=>{e.fillStyle=r,e.fillRect(0,i*a/3,t,i/3+1)})},duitsland(e,t,i){["#17161b","#d8232f","#ffce00"].forEach((r,a)=>{e.fillStyle=r,e.fillRect(0,i*a/3,t,i/3+1)})}};function py(e,t,i){e.fillStyle="rgba(20,16,30,0.055)";for(let r=0;r<t;r+=4)e.fillRect(r,0,1,i);for(let r=0;r<i;r+=4)e.fillRect(0,r,t,1);e.fillStyle="#f4f1ea",e.fillRect(0,0,t*.026,i),e.strokeStyle="rgba(20,16,30,0.28)",e.lineWidth=i*.004,e.setLineDash([i*.012,i*.009]),e.beginPath();for(let r of[.021,.968,.978])e.moveTo(t*r,0),e.lineTo(t*r,i);for(let r of[.022,.978])e.moveTo(0,i*r),e.lineTo(t,i*r);e.stroke(),e.setLineDash([])}var An={};function my(e){return An[e]||(An[e]=br(Sr(768,512,(t,i,r)=>{fy[e](t,i,r),py(t,i,r)})),An[e].userData.gedeeld=!0,An[e].anisotropy=8),An[e]}var Pd=new Map,gy=e=>{let t=Pd.get(e);return t||(t=new Ki({map:my(e),side:Ei,roughness:.88,vertexColors:!0}),t.userData.gedeeld=!0,Pd.set(e,t)),t},ia=26,Cn=8,Ld=new Map,vy=0,qh=class{constructor(t,i){this.v=t,this.q=i*2.17+.6,this.t=-1,this.a=i*1.9,this.c=i*3.1,this.e=i*.7;let r=this.g=new En(t,1,ia,Cn);r.userData.gedeeld=!0,r.setAttribute("stof_",new Bt(new Float32Array(r.attributes.position.count).fill(Ba.glad),1)),r.setAttribute("color",new Bt(new Float32Array(r.attributes.position.count*3).fill(1),3));for(let a of["position","normal","color"])r.attributes[a].setUsage(xh);r.boundingSphere=new Wt(new I(t*.45,-.12,0),t*.5+.7)}waai(t){if(t===this.t)return;let i=this.t<0||t<this.t?0:Math.min(.1,t-this.t),{sin:r,cos:a}=Math,n=this.q,s=ia+1,o=this.g.attributes.position,l=this.g.attributes.normal,h=this.g.attributes.color,c=o.array,d=l.array,u=h.array,f=this.v/ia;this.t=t;let p=.76+.24*(r(t*.43+n)*.5+r(t*1.03+n*2.3)*.32+r(t*2.1+n*.7)*.18),_=this.a+=i*(3.6+4.6*p),g=this.c+=i*(6.4+7.4*p),v=this.e+=i*(12+9*p),x=1-p;for(let M=0,y=0;M<=Cn;M++){let b=.5-M/Cn,w=b*(1.3+3.2*x)+.4*r(_*.31+b*1.4),m=0,S=b,A=0;for(let R=0;R<=ia;R++,y+=3){c[y]=m,c[y+1]=S,c[y+2]=A;let P=(R+.5)/ia,N=Math.min(1,P*5.5)*(.74+.36*P),U=P>.6?(P-.6)*2.5:0,F=N*((1.18-.3*p)*r(9.4*P-_+w)+.42*p*r(16.4*P-g+b*2.6+1.3))+.38*p*U*r(23*P-v+b*5),H=x*(.5+1.25*P)+.05+P*.11*r(_*.47+P*2.4)-U*.1*r(g*.5+b*2),j=a(H)*f,B=r(F),Q=a(F);u[y]=u[y+1]=u[y+2]=1.04-.46*B*B,m+=Q*j,A+=B*j,S-=r(H)*f}}for(let M=0,y=0;M<=Cn;M++)for(let b=0;b<=ia;b++,y+=3){let w=b<ia?y+3:y,m=b?y-3:y,S=M?y-s*3:y,A=M<Cn?y+s*3:y,R=c[w]-c[m],P=c[w+1]-c[m+1],N=c[w+2]-c[m+2],U=c[S]-c[A],F=c[S+1]-c[A+1],H=c[S+2]-c[A+2],j=P*H-N*F,B=N*U-R*H,Q=R*F-P*U,X=1/(Math.sqrt(j*j+B*B+Q*Q)||1);d[y]=j*X,d[y+1]=B*X,d[y+2]=Q*X}o.needsUpdate=l.needsUpdate=h.needsUpdate=!0}};function Od(e,t=1.5,i=1,r={}){let a=new Ir,n=r.stok||3.2,s=Math.round(t/i*50)/50,o=vy++%4,l=`${s}|${o}`,h=r.eigen?null:Ld.get(l);h||(h=new qh(s,o),r.eigen?h.g.userData.gedeeld=!1:Ld.set(l,h));let c=r.stok===!1?0:n-i/2-.08,d=Math.min(1,i);r.stok!==!1&&a.add(gt(f=>{f.cil(.035*d,.045*d,n,"#f1eee6",{y:n/2,seg:14,laag:"glans"}),f.bol(.09*d,ze.goud,{y:n+.05*d,laag:"metaal"}),f.cil(.055*d,.05*d,.04*d,ze.goud,{y:n-.02*d,laag:"metaal",seg:14});for(let p of[-.46,.46])f.cil(.05*d,.05*d,.035*d,"#c9ced6",{y:c+p*i,laag:"metaal",seg:14})}));let u=new Ct(h.g,gy(e));return u.scale.setScalar(i),u.position.set(r.stok===!1?0:.04*d,c,0),u.castShadow=!0,a.add(u),a.wapper=f=>h.waai(f),a.wapper(0),a}var zd=`
float fel_(vec4 i, float tijd){
  if (i.y < 0.5) return 1.0;
  if (i.y < 1.5) return 0.32 + 0.68 * smoothstep(-0.25, 0.25, sin(tijd * i.z + i.x * 6.2831));
  if (i.y < 2.5) return 0.22 + 0.78 * smoothstep(0.55, 0.95, fract(i.x - tijd * i.z));
  return 0.35 + 0.65 * pow(abs(sin(tijd * i.z + i.x * 37.0)), 6.0);
}`,_y=`
attribute vec3 lampKleur; attribute vec4 lampInfo; uniform float tijd; uniform float schaal; uniform float feest;
varying vec3 vK; varying float vF;
${zd}
void main(){
  float f = fel_(lampInfo, tijd); vF = f * mix(1.0, 1.35, feest); vK = lampKleur;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(lampInfo.w * (0.75 + 0.35 * f) * schaal / max(0.1, -mv.z), 1.5, 260.0);
}`,xy=`
varying vec3 vK; varying float vF;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
  float halo = pow(1.0 - d, 2.6), hart = pow(1.0 - d, 7.0);
  gl_FragColor = vec4(mix(vK, vec3(1.0), hart * 0.45), (halo * 0.5 + hart * 0.35) * vF);
  #include <colorspace_fragment>
}`,yy=`
attribute vec3 lampKleur, lampPlek, lampRicht; attribute vec4 lampInfo; attribute float deel; uniform float tijd, feest;
varying vec3 vK, vN, vZ; varying float vF, vD, vH;
#include <fog_pars_vertex>
${zd}
void main(){
  vec3 y = normalize(lampRicht), x = normalize(cross(abs(y.y) > 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0), y)), z = cross(x, y); mat3 m = mat3(x, y, z);
  float f = fel_(lampInfo, tijd); vF = mix(lampInfo.y > 2.5 ? 0.62 : 0.22, 1.0, smoothstep(0.24, 0.95, f)) * mix(1.0, 1.15, feest); vK = lampKleur; vD = deel; vH = position.y;
  vec4 mvPosition = modelViewMatrix * vec4(lampPlek + m * position * lampInfo.w, 1.0); vN = normalize(normalMatrix * (m * normal)); vZ = -mvPosition.xyz;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,My=`
varying vec3 vK, vN, vZ; varying float vF, vD, vH; uniform float merk_;
#include <common>
#include <fog_pars_fragment>
void main(){
  vec3 n = normalize(vN), v = normalize(vZ), l = normalize(vec3(0.35, 0.75, 0.55)); float nv = max(dot(n, v), 0.0), dif = 0.45 + 0.55 * max(dot(n, l), 0.0), gl = pow(max(dot(n, normalize(l + v)), 0.0), 46.0); vec3 k; float a = 1.0;
  if (vD > 0.5) { k = mix(vec3(0.012, 0.075, 0.032), vK * 0.35, 0.10 + 0.25 * vF * smoothstep(0.1, 0.3, vH)) * dif * 1.5 + gl * 0.16; }
  else {
    float grijs = dot(vK, vec3(0.3, 0.59, 0.11)); vec3 glas = mix(vK, vec3(grijs), -0.12) * (0.20 + 0.34 * dif) + pow(1.0 - nv, 3.0) * 0.16;   // uit: gekleurd glas in het licht
    float kern = pow(nv, 2.2) * smoothstep(1.02, 0.62, abs(vH - 0.58) + 0.42); vec3 aan = mix(vK * (0.72 + 0.3 * nv), vec3(1.0, 0.97, 0.90), kern * 0.72);
    k = mix(glas, aan * 1.08, clamp(vF, 0.0, 1.0)) + gl * (0.75 - 0.35 * vF); a = 1.0 - merk_ * clamp(vF, 0.0, 1.0) * 0.75;
  }
  gl_FragColor = vec4(k, a);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,Fd={tijd:{value:0},schaal:{value:800},feest:{value:0}},Sy={blending:Zs,blendSrc:Mn,blendDst:Qs,blendSrcAlpha:$s,blendDstAlpha:Sn},by=new Fi({vertexShader:_y,fragmentShader:xy,uniforms:Fd,transparent:!0,depthWrite:!1,...Sy}),Ty=new Fi({vertexShader:yy,fragmentShader:My,fog:!0,uniforms:{...Fd,merk_:yo.merk_,fogColor:{value:new $e},fogNear:{value:1},fogFar:{value:1e3}}}),Ey=new lo({color:"#12492b"});for(let e of[by,Ty,Ey])e.userData.gedeeld=!0;function wy(){return Sr(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)})}var _o=null;function Bd(e,t,i={}){_o||(_o=br(wy()),_o.userData.gedeeld=!0);let r=new Mh(new ro({map:_o,color:e,transparent:!0,opacity:i.sterk??.6,blending:dn,depthWrite:!1}));return r.scale.setScalar(t),r.position.set(i.x||0,i.y||0,i.z||0),r}var Pn=null,Vh=null;function Yh(e){if(!Pn){Pn=new wh(1,24),Pn.rotateX(-Math.PI/2),Pn.userData.gedeeld=!0;let i=br(Sr(64,64,r=>{let a=r.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,"rgba(0,0,0,.6)"),a.addColorStop(.6,"rgba(0,0,0,.35)"),a.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=a,r.fillRect(0,0,64,64)}));i.userData.gedeeld=!0,Vh=new bn({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Vh.userData.gedeeld=!0}let t=new Ct(Pn,Vh);return t.scale.set(e,1,e),t.position.y=.02,t.renderOrder=1,t}function iS(e,t={}){let i=new oe.WebGLRenderer({canvas:e,antialias:t.antialias!==!1,alpha:!!t.alpha,powerPreference:"high-performance",stencil:!1});return i.outputColorSpace=oe.SRGBColorSpace,i.debug.checkShaderErrors=/[?&]fouten/.test(location.search),i.toneMapping=oe.NeutralToneMapping,i.toneMappingExposure=1,i.shadowMap.enabled=t.schaduw!==!1,i.shadowMap.type=oe.PCFShadowMap,i}var Jh=new WeakMap;function rS(e){if(!Jh.has(e)){let t=new oe.PMREMGenerator(e);Jh.set(e,t.fromScene(new zh,.04).texture),t.dispose()}return Jh.get(e)}function aS(e,t={}){let i=new oe.HemisphereLight(t.lucht||"#cfe4ff",t.grond||"#6b4a3a",(t.hemel??1)*.82);e.add(i);let r=new oe.DirectionalLight(t.kleur||"#ffe8c2",(t.zon??2.2)*1.06),a=t.vanaf||[8,16,10];if(r.position.set(...a),t.schaduw!==!1){r.castShadow=!0;let n=t.bereik||14,s=r.shadow.camera;s.left=-n,s.right=n,s.top=n,s.bottom=-n,s.near=1,s.far=t.ver||60,r.shadow.mapSize.setScalar(t.map||2048),r.shadow.bias=-6e-4,r.shadow.normalBias=.03,r.shadow.radius=3}return e.add(r,r.target),{zon:r,hemel:i}}function nS(e,t){let i=new ImageData(t,t),r=i.data;for(let a=0;a<t;a++)for(let n=0,s=(t-1-a)*t*4,o=a*t*4;n<t;n++,s+=4,o+=4){let l=e[s+3];if(!l)continue;let h=l<255?255/l:1;r[o]=e[s]*h,r[o+1]=e[s+1]*h,r[o+2]=e[s+2]*h,r[o+3]=l}return i}var Ry=ze.hout,Le=(e,t,i)=>new oe.Vector3(e,t,i),gi=Math.PI,So={telefoon:e=>{e.doos(.13,.25,.025,"#1b1b22",{y:.1,r:.012,laag:"glans"}),e.doos(.112,.21,.004,"#7fd4ff",{y:.1,z:-.014,r:0,laag:"gloei"}),e.doos(.045,.045,.008,"#40404c",{x:.03,y:.18,z:.014,r:.003}),e.bol(.012,"#9fb7ff",{x:.03,y:.18,z:.02,laag:"glans"})},sigaret:e=>{e.cil(.014,.014,.05,"#e59a3c",{y:.05,z:.03,rx:.9}),e.cil(.014,.014,.12,"#fafafa",{y:.103,z:.097,rx:.9}),e.bol(.017,"#ff5a1f",{y:.143,z:.147,laag:"gloei"})},wijn:e=>{e.draai([[0,0],[.06,0],[.062,.02],[.062,.2],[.05,.25],[.024,.29],[.022,.38],[.027,.385],[.027,.4],[0,.4]],"#1f4a2c",{y:-.09,laag:"glans"}),e.cil(.0635,.0635,.11,"#f3e7c8",{y:.03,open:!0}),e.cil(.0645,.0645,.025,ze.fluweel,{y:.05,open:!0}),e.cil(.026,.026,.07,ze.fluweel,{y:.285})},cola:e=>{e.cil(.07,.058,.185,"#3a160b",{y:.075,laag:"glans",seg:18,onder:"#1c0805"}),e.cil(.0705,.07,.02,"#8a4520",{y:.172,laag:"glans",seg:18}),e.cil(.066,.062,.022,"#e8f4ff",{y:-.026,laag:"glans",seg:18});for(let[t,i,r,a]of[[-.028,.02,.4,.185],[.03,.022,-.5,.18],[0,-.032,.9,.188]])e.doos(.042,.042,.042,"#e4f3ff",{x:t,y:a,z:i,ry:r,rx:r*.6,r:.008,laag:"glans"});e.cil(.08,.066,.27,"#eaf6ff",{y:.1,open:!0,seg:20,laag:"glas"}),e.ring(.08,.005,"#ffffff",{y:.235,rx:Math.PI/2,laag:"glans"}),e.groep({x:.074,y:.235,z:.02,ry:.5},t=>{t.cil(.046,.046,.012,"#2f9a35",{rx:Math.PI/2,seg:20,laag:"glans"}),t.cil(.038,.038,.014,"#eaffb8",{rx:Math.PI/2,seg:20});for(let i=0;i<6;i++){let r=i*Math.PI/3;t.bol(.0115,"#8fd43c",{x:Math.cos(r)*.021,y:Math.sin(r)*.021,sz:.68,seg:7})}}),e.tussen(new oe.Vector3(-.01,0,0),new oe.Vector3(-.055,.33,-.02),.0095,"#ff4d63",{seg:9}),e.tussen(new oe.Vector3(-.055,.33,-.02),new oe.Vector3(-.115,.365,-.02),.0095,"#ff4d63",{seg:9}),e.bol(.0098,"#ff4d63",{x:-.055,y:.33,z:-.02,seg:9})},bier:e=>{e.cil(.078,.074,.2,"#ffab24",{y:.075,laag:"glans",seg:24,onder:"#e88a12"}),e.draai([[0,-.045],[.088,-.045],[.094,-.035],[.092,-.012],[.084,0],[.082,.02]],"#ffe6a8",{seg:24,laag:"glans"});for(let t=0;t<10;t++){let i=t*Ye/10;e.tap(.0085,.0085,.13,"#ffd27a",{x:Math.cos(i)*.079,z:Math.sin(i)*.079,y:.075,laag:"glans"})}e.ring(.084,.0065,"#fff0c8",{y:.172,rx:gi/2,laag:"glans"}),e.smelt({zacht:.012,cel:.017},t=>{t.bol(.082,"#fffdf4",{y:.178,sy:.38});for(let i=0;i<9;i++){let r=i*2.4,a=.026+i%3*.02;t.bol(.03+i%2*.008,"#fffdf4",{x:Math.cos(r)*a,y:.2+i%3*.006,z:Math.sin(r)*a})}t.tussen(Le(.05,.185,.062),Le(.052,.125,.066),.016,"#fffdf4",{eind:.02})}),e.smelt({zacht:.008,cel:.014,laag:"glans"},t=>{let i=[[.075,.13],[.128,.132],[.15,.1],[.148,.045],[.12,.012],[.078,.015]];for(let r=1;r<i.length;r++)t.tussen(Le(i[r-1][0],i[r-1][1],0),Le(i[r][0],i[r][1],0),.015,"#ffd98a")})},toverstaf:e=>{e.cil(.012,.018,.36,"#31243f",{y:.13,laag:"glans"}),e.cil(.014,.014,.05,"#fff",{y:.29});let t=new oe.Shape;for(let i=0;i<10;i++){let r=Math.PI/2+i*Math.PI/5,a=i%2?.035:.08;t[i?"lineTo":"moveTo"](Math.cos(r)*a,Math.sin(r)*a)}e.vorm(t,.02,"#ffe25a",{y:.38,laag:"gloei"})},kwast:e=>{e.staaf(.018,.16,Ry,{y:.04}),e.doos(.12,.05,.035,"#c9ced6",{y:.16,laag:"metaal"}),e.doos(.11,.1,.03,"#e8d3a4",{y:.23,r:.01}),e.doos(.114,.06,.036,ze.groen,{y:.27,r:.014,laag:"glans"})},boek:e=>{e.doos(.23,.3,.05,"#8d1f36",{y:.12,r:.01}),e.doos(.21,.275,.053,"#fff5dd",{y:.12,x:.013,r:0}),e.doos(.02,.305,.056,ze.goud,{y:.12,x:-.09,r:.004}),e.doos(.1,.05,.004,ze.goud,{y:.17,x:.01,z:.028,r:0})},cobra:e=>{e.cil(.034,.034,.2,"#1a1a1f",{y:.06,laag:"glans"}),e.cil(.0345,.0345,.05,"#e0263c",{y:.08,open:!0}),e.cil(.0345,.0345,.014,"#ffc53d",{y:.12,open:!0}),e.cil(.0345,.0345,.014,"#ffc53d",{y:.04,open:!0}),e.cil(.005,.005,.08,"#5fbf6a",{y:.19,x:.01,rz:-.35})},sneeuwbal:e=>{e.bol(.12,"#ffffff",{y:.08})},eierbal:e=>{e.smelt({zacht:.006,cel:.0145,stof:"bont",rand:.7},t=>{t.bol(.096,"#a9682c",{y:.09,onder:"#8a5020"});for(let i=0;i<46;i++){let r=i*2.4,a=1-2*(i+.5)/46,n=Math.sqrt(1-a*a);t.bol(.012+i*7%3*.002,["#c98438","#8a4f1f","#b87430"][i%3],{x:Math.cos(r)*n*.095,y:.09+a*.095,z:Math.sin(r)*n*.095})}}),e.smelt({zacht:.006,cel:.02},t=>{t.doos(.17,.045,.17,"#fff",{y:-.006,r:.016}),t.bol(.099,"#fff",{y:.09,hol:1})})}};function Ay(e,t,i){let r=new oe.CatmullRomCurve3(Array.from({length:13},(l,h)=>{let c=gi/2+(h/12-.5)*2*i;return Le(Math.cos(c)*e,Math.sin(c)*e,Math.sin(h*.9)*.008)})),a=new oe.TubeGeometry(r,18,1,7),n=a.attributes.position,s=Le(0,0,0),o=Le(0,0,0);for(let l=0;l<=18;l++){r.getPointAt(l/18,s);let h=t*Math.sqrt(Math.max(.004,Math.sin(l/18*gi)));for(let c=0;c<=7;c++){let d=l*8+c;o.fromBufferAttribute(n,d).sub(s),o.x*=h*.28,o.y*=h*.28,o.z*=h,o.add(s),n.setXYZ(d,o.x,o.y,o.z)}}return a.computeVertexNormals(),a}function Kh(e){let t=new oe.Group,i=e.kleur,r=e.kleur2||Ve(i,.55),a={},n="#2b1a12",s=e.snuit||1.1,o=e.lang||.9,l=.135+.056*s*(1.05*o+.1),h=gt(d=>{if(d.smelt({zacht:.028,cel:.026,stof:"bont",rand:.45},u=>{u.tussen(Le(0,.32,-.14),Le(0,.335,.12),.128,i,{eind:.135}),u.tussen(Le(0,.36,.14),Le(0,.45,.2),.105,i,{eind:.09}),u.bol(.1,r,{y:.258,z:.02,sz:1.6,sy:.8}),u.bol(.07,r,{y:.31,z:.21,sy:1.15});for(let f of[-1,1])u.bol(.07,i,{x:f*.08,y:.28,z:.15}),u.bol(.08,i,{x:f*.08,y:.29,z:-.15})}),e.strepen)for(let u=0;u<4;u++)d.voeg(Ay(.139,.02-u%2*.004,.9+u%2*.3),n,{y:.327+u*.002,z:-.17+u*.085,stof:"bont"});e.halsband&&(d.ring(.108,.017,e.halsband,{y:.4,z:.185,rx:.62,stof:"stof"}),d.bol(.026,ze.goud,{y:.318,z:.275,laag:"metaal"}),d.ring(.012,.004,ze.goud,{y:.342,z:.268,laag:"metaal"}))});a.hoofd=new oe.Group,a.hoofd.position.set(0,.5,.24),a.hoofd.add(gt(d=>{d.smelt({zacht:.02,cel:.021,stof:"bont",rand:.4},u=>{u.bol(.165,i,{sx:1.1,sy:.95});for(let f of[-1,1])u.bol(.056*s,r,{x:f*.036,y:-.055,z:.135,sz:1.05*o+.1}),u.bol(.055,i,{x:f*.1,y:-.05,z:.07});u.bol(.045,r,{y:-.1,z:.115,sz:o+.1}),u.tussen(Le(0,.02,.13),Le(0,-.014,l-.028),.045,e.strepen?i:r,{eind:.034});for(let f of[-1,1])e.oor==="punt"?(u.tussen(Le(f*.095,.1,-.01),Le(f*.128,.215,-.015),.055,i,{eind:.012}),u.tussen(Le(f*.1,.115,.032),Le(f*.126,.195,.012),.024,"#ffb3b8",{eind:.008})):e.oor!=="flap"&&(u.bol(.062,i,{x:f*.135,y:.13,sz:.55}),u.bol(.036,r,{x:f*.137,y:.128,z:.024,sz:.5}))}),e.oor==="flap"&&d.smelt({zacht:.016,cel:.02,stof:"bont"},u=>{for(let f of[-1,1])u.tussen(Le(f*.12,.1,-.01),Le(f*.185,.02,.01),.034,Ve(i,-.3),{eind:.044}),u.tussen(Le(f*.185,.02,.01),Le(f*.19,-.075,.03),.044,Ve(i,-.34),{eind:.034})}),d.smelt({zacht:.006,cel:.011,laag:"glans"},u=>{let f=l-.001;u.bol(.026,"#2a1a1c",{y:-.012,z:f,sx:1.15,sy:.8}),u.bol(.013,"#2a1a1c",{y:-.03,z:f-.002})}),d.tussen(Le(0,-.04,l),Le(0,-.068,l-.004),.0035,"#2a1a1c");for(let u of[-1,1])d.tussen(Le(0,-.068,l-.004),Le(u*.036,-.082,l-.012),.0035,"#2a1a1c");for(let u of[-1,1])if(d.bol(.033,"#211618",{x:u*.077,y:.045,z:.145,laag:"glans",sy:1.22}),d.bol(.011,"#fff",{x:u*.077+.01,y:.062,z:.173,laag:"gloei"}),d.bol(.005,"#fff",{x:u*.077-.01,y:.03,z:.174,laag:"gloei"}),e.snorharen)for(let f of[-.12,.12])d.cil(.0016,.003,.14,"#fff",{x:u*.13,y:-.045+f*.15,z:.17,rz:u*(gi/2+f)*-1,seg:5});if(e.strepen)for(let u of[-.05,0,.05])d.tap(.0075,.004,.06,n,{x:u*1.05,y:.127,z:.105-Math.abs(u)*.25,rx:-.78,rz:-u*2,stof:"bont"});e.kerst&&(d.smelt({zacht:.02,cel:.02,stof:"stof"},u=>{u.cil(.05,.096,.1,ze.rood,{y:.175,x:-.012,rz:.12}),u.tussen(Le(-.022,.215,0),Le(-.075,.265,0),.045,ze.rood,{eind:.018})}),d.ring(.093,.026,"#fff",{y:.132,rx:gi/2,stof:"bont"}),d.bol(.03,"#fff",{y:.27,x:-.09,stof:"bont"}))}));let c=e.staart||.2;return a.staart=new oe.Group,a.staart.position.set(0,.38,-.25),a.staart.add(gt(d=>d.smelt({zacht:.012,cel:.019,stof:"bont",rand:.5},u=>{let f=[Le(0,-.03,.04),Le(0,c*.3,-.06),Le(0,c*.75,-.09),Le(0,c*1.15,-.04)];for(let p=1;p<4;p++)u.tussen(f[p-1],f[p],.036-p*.003,p===3?e.strepen?n:r:i,{eind:.034-p*.003})}))),a.poten=[[-.08,.16],[.08,.16],[-.08,-.16],[.08,-.16]].map(([d,u])=>{let f=new oe.Group;return f.position.set(d,.24,u),f.add(gt(p=>p.smelt({zacht:.014,cel:.019,stof:"bont",rand:.7},_=>{_.tussen(Le(0,.01,0),Le(0,-.16,0),.056,i,{eind:.041}),_.bol(.05,r,{y:-.198,z:.012,sy:.74,sz:1.15});for(let g of[-1,0,1])_.bol(.019,r,{x:g*.026,y:-.21,z:.056-Math.abs(g)*.008})}))),t.add(f),f}),t.add(h,a.hoofd,a.staart),t.update=(d,u,f)=>{let p=Math.min(1,u);a.poten.forEach((_,g)=>{_.rotation.x=Math.sin(d*13+(g===0||g===3?0:Math.PI))*.7*p}),t.position.y=Math.abs(Math.sin(d*13))*.05*p,a.staart.rotation.z=Math.sin(d*(e.kwispel||9))*.5,a.hoofd.rotation.z=Math.sin(d*1.3)*.12,a.hoofd.rotation.x=f>0?-.45+Math.sin(d*30)*.12:0},t}function Cy(){let e=new oe.Group,t="#3fae5a",i="#d9f09a",r=gt(o=>{o.smelt({zacht:.03,cel:.028,stof:"huid",rand:1},h=>{h.bol(.185,t,{y:.4,sy:1.18,sz:1.08,onder:Ve(t,-.2)}),h.tussen(Le(0,.52,.02),Le(0,.64,.07),.13,t,{eind:.1}),h.bol(.145,i,{y:.37,z:.082,sy:1.18,sx:.95});let c=[Le(0,.3,-.1),Le(0,.22,-.28),Le(0,.19,-.44),Le(0,.22,-.58)];for(let d=1;d<4;d++)h.tussen(c[d-1],c[d],.13-(d-1)*.045,t,{eind:.13-d*.045+(d===3?.02:0)});for(let d of[-1,1]){h.tussen(Le(d*.14,.48,.09),Le(d*.185,.43,.17),.034,t,{eind:.028}),h.tussen(Le(d*.185,.43,.17),Le(d*.155,.45,.235),.027,t,{eind:.024});for(let u of[-1,1])h.tussen(Le(d*.155,.45,.235),Le(d*.155+u*.018,.443,.272),.013,t,{eind:.009})}}),[[.655,-.03],[.585,-.125],[.49,-.185],[.39,-.215],[.31,-.29],[.265,-.4],[.25,-.5]].forEach(([h,c],d)=>{let u=d<2?.075:.085-d*.007;o.smelt({zacht:.004,cel:.014,stof:"huid"},f=>f.groep({y:h,z:c,rx:-.55-d*.12},p=>p.tussen(Le(0,0,0),Le(0,u,-.012),.027-d*.002,"#ff8a24",{eind:.006})))})}),a=new oe.Group;a.position.set(0,.66,.08);let n=new oe.Group;n.position.set(0,-.03,.02),a.add(gt(o=>{o.smelt({zacht:.022,cel:.022,stof:"huid"},l=>{l.bol(.13,t,{y:.06,z:.02,sx:1.02}),l.doos(.21,.13,.24,t,{y:.045,z:.14,r:.06});for(let h of[-1,1])l.bol(.055,t,{x:h*.082,y:.15,z:.06}),l.bol(.028,t,{x:h*.045,y:.105,z:.235}),l.bol(.011,"#1d5b2d",{x:h*.045,y:.112,z:.262,hol:1})});for(let l of[-1,1]){o.bol(.046,"#fff",{x:l*.085,y:.162,z:.088,laag:"glans"}),o.bol(.026,"#1a1416",{x:l*.09,y:.166,z:.12,laag:"glans"}),o.bol(.008,"#fff",{x:l*.09+.008,y:.178,z:.142,laag:"gloei"});for(let h=0;h<4;h++)o.cil(.0125,.002,.034,"#fffaf0",{x:l*(.096-(h>2?.045:h*.004)),y:-.03,z:.125+h*.042-(h>2?.012:0),seg:8})}})),n.add(gt(o=>{o.smelt({zacht:.014,cel:.02,stof:"huid"},l=>{l.doos(.19,.055,.25,Ve(t,-.08),{y:-.022,z:.125,r:.026}),l.bol(.09,Ve(t,-.08),{y:-.005,z:.02,sy:.5})}),o.smelt({zacht:.01,cel:.018,stof:"huid"},l=>l.doos(.11,.026,.19,"#ff7488",{y:.008,z:.115,r:.012}))})),a.add(n);let s=[-1,1].map(o=>{let l=new oe.Group;return l.position.set(o*.1,.28,0),l.add(gt(h=>{h.smelt({zacht:.02,cel:.022,stof:"huid"},c=>{c.bol(.085,t,{sy:1.15}),c.tussen(Le(0,-.04,0),Le(0,-.2,-.005),.062,t,{eind:.046}),c.bol(.056,t,{y:-.245,z:.035,sy:.6,sz:1.45});for(let d of[-1,0,1])c.bol(.026,t,{x:d*.034,y:-.252,z:.105-Math.abs(d)*.01,sy:.85})});for(let c of[-1,0,1])h.bol(.0125,"#fff3d8",{x:c*.034,y:-.256,z:.128-Math.abs(c)*.01,laag:"glans"})})),e.add(l),l});return e.add(r,a),e.update=(o,l,h)=>{let c=Math.min(1,l);s.forEach((d,u)=>{d.rotation.x=Math.sin(o*11+u*Math.PI)*.7*c}),e.position.y=.017+Math.abs(Math.sin(o*11))*.05*c,a.rotation.y=Math.sin(o*.9)*.25,n.rotation.x=h>0?.7:.05+Math.max(0,Math.sin(o*2))*.08,a.rotation.x=h>0?-.35:0},e}function Py(){let e=new oe.Group,t="#7ddc4a",i=new oe.Group;e.add(i),i.add(gt(n=>{n.smelt({zacht:.014,cel:.022,rand:.3},s=>{s.draai([[0,.26],[.09,.26],[.118,.36],[.09,.47],[.05,.53],[0,.53]],"#5c6b8f",{});for(let o of[-1,1])s.tussen(Le(o*.075,.46,0),Le(o*.12,.42,0),.034,"#5c6b8f",{eind:.03})}),n.ring(.06,.016,"#c5cede",{y:.505,rx:gi/2,laag:"metaal"}),n.smelt({zacht:.02,cel:.026,stof:"huid"},s=>{s.bol(.2,t,{y:.7,sy:1.06,sx:1.12,onder:Ve(t,-.15)}),s.bol(.12,t,{y:.575,z:.03,sy:.75}),s.tussen(Le(0,.5,0),Le(0,.58,0),.042,t)}),n.smelt({zacht:.008,cel:.014,stof:"huid"},s=>{for(let o of[-1,1]){s.tussen(Le(o*.12,.42,0),Le(o*.178,.325,.02),.022,t,{eind:.019}),s.bol(.028,t,{x:o*.186,y:.305,z:.024});for(let l of[-1,0,1])s.tussen(Le(o*.186,.3,.024),Le(o*.192+l*.02,.262,.03),.011,t,{eind:.009})}});for(let s of[-1,1])n.bol(.07,"#0d0b16",{x:s*.095,y:.67,z:.145,sy:1.45,rz:s*.45,laag:"glans"}),n.bol(.016,"#fff",{x:s*.085,y:.72,z:.205,laag:"gloei"}),n.cil(.01,.012,.17,t,{x:s*.09,y:.94,rz:-s*.35}),n.bol(.035,"#ff5fa2",{x:s*.12,y:1.03,laag:"gloei"});n.ring(.035,.008,"#2f6b17",{y:.55,z:.2,boog:Math.PI,rz:Math.PI})}));let r=gt(n=>{n.draai([[0,-.03],[.14,-.05],[.27,.02],[.18,.07],[0,.08]],"#c5cede",{y:.18,laag:"metaal"});for(let s=0;s<8;s++)n.bol(.022,["#ffc53d","#ff5fa2"][s%2],{x:Math.cos(s*Ye/8)*.245,z:Math.sin(s*Ye/8)*.245,y:.19,laag:"gloei"})});i.add(r);let a=Bd("#8dff6a",.7,{y:.08,sterk:.35});return e.add(a),e.update=(n,s,o)=>{i.position.y=.08+Math.sin(n*2.4)*.05,i.rotation.x=Math.min(1,s)*.18,r.rotation.y=n*(o>0?14:2),a.material.opacity=o>0?.9:.3+Math.sin(n*5)*.08},e}function Ly(){let e=new oe.Group,t=new oe.Group;e.add(t);let i=Sr(256,320,(s,o,l)=>{s.fillStyle="#ff9a1f",s.fillRect(0,0,o,l),s.fillStyle="#fff",s.fillRect(0,0,o,52),s.fillStyle="#ff7a00",s.font="38px Lilita, Impact",s.textAlign="center",s.fillText("SAP",o/2,40);for(let h of[-1,1])s.fillStyle="#fff",s.beginPath(),s.ellipse(o/2+h*34,96,21,25,0,0,Ye),s.fill(),s.fillStyle="#1c1418",s.beginPath(),s.arc(o/2+h*34+6,100,11,0,Ye),s.fill();s.strokeStyle="#7a2a00",s.lineWidth=7,s.lineCap="round",s.beginPath(),s.moveTo(o/2-22,138),s.quadraticCurveTo(o/2+6,158,o/2+28,132),s.stroke();for(let h=172;h<l;h+=37)s.fillStyle="#f6f2e6",s.fillRect(0,h,o,19),s.fillStyle="#22222a",s.fillRect(0,h+19,o,18);s.fillStyle="#fff",s.fillRect(o/2-44,212,88,32),s.strokeStyle="#22222a",s.lineWidth=4,s.strokeRect(o/2-44,212,88,32),s.fillStyle="#22222a",s.font="24px Lilita, Impact",s.fillText("0050",o/2,237)}),r=new oe.Mesh(new oe.BoxGeometry(.3,.38,.22),new oe.MeshStandardMaterial({map:br(i),roughness:.5}));r.position.y=.35,r.castShadow=!0,t.add(r),t.add(gt(s=>{let o=new oe.Shape;o.moveTo(-.11,0),o.lineTo(.11,0),o.lineTo(.012,.1),o.lineTo(-.012,.1),s.vorm(o,.3,"#fff",{y:.54,ry:Math.PI/2}),s.doos(.3,.05,.02,"#ff7a00",{y:.65}),s.cil(.03,.03,.03,"#ff7a00",{y:.6,z:.075,rx:.85,x:.07});for(let l of[-1,1])s.staaf(.022,.12,"#ff9a1f",{x:l*.185,y:.33,rz:l*.45}),s.bol(.036,"#fff",{x:l*.22,y:.25})}));let a=[-1,1].map(s=>{let o=new oe.Group;return o.position.set(s*.075,.17,0),o.add(gt(l=>{l.staaf(.024,.09,"#f6f2e6",{y:-.05}),l.ring(.027,.012,"#22222a",{y:-.05,rx:Math.PI/2}),l.doos(.08,.045,.13,"#3a3a46",{y:-.145,z:.025,r:.02})})),e.add(o),o}),n=gt(s=>{s.bol(.09,"#26262e",{laag:"glans"}),s.bol(.02,"#8d95a1",{x:.085,laag:"metaal"})});return n.position.set(-.32,.092,-.1),e.add(n,gt(s=>{for(let o=0;o<4;o++)s.ring(.02,.007,"#8d95a1",{x:-.22+o*.045,y:.05,z:-.1,rx:o%2?Math.PI/2:0,laag:"metaal"})})),e.update=(s,o,l)=>{let h=l>0?1:Math.min(1,o);a.forEach((c,d)=>{c.rotation.x=Math.sin(s*15+d*Math.PI)*.8*h}),t.position.y=Math.abs(Math.sin(s*15))*.05*h,t.rotation.z=Math.sin(s*(h>.2?15:2))*.06,n.rotation.x=s*5*h},e}function kd(e){let t=new oe.Group,i=e<0,r=i?"#7b3f98":"#2c5d8f",a=i?"#ffc53d":"#ff8a24",n=i?"#eab185":"#f9c9a3",s=i?"#3a2418":"#b9bcc4",o=new oe.Group;t.add(o),o.add(gt(c=>{c.smelt({zacht:.018,cel:.022,stof:"stof"},u=>{u.draai([[0,.2],[.11,.2],[.128,.28],[.13,.37],[.09,.45],[0,.46]],r,{}),u.tussen(Le(-e*.095,.41,0),Le(-e*.19,.265,0),.034,r,{eind:.029}),u.tussen(Le(e*.09,.41,.01),Le(e*.15,.41,.02),.034,r)}),c.bol(.031,n,{x:-e*.2,y:.24,z:.004,stof:"huid"});let d=new oe.Shape;d.moveTo(-.045,.09),d.lineTo(.045,.09),d.lineTo(0,-.06),c.vorm(d,.02,"#fff",{y:.34,z:.112,rx:-.12}),c.doos(.026,.12,.014,a,{y:.36,z:.127,rx:-.12,r:.004}),c.smelt({zacht:.012,cel:.02,stof:"huid",rand:1},u=>{u.bol(.152,n,{y:.585}),u.bol(.028,Ve(n,-.08),{y:.565,z:.155}),u.tussen(Le(0,.4,0),Le(0,.5,0),.05,n);for(let f of[-1,1])u.bol(.032,n,{x:f*.153,y:.575,sx:.5})}),i?(c.kap(.166,1.35,s,{y:.585,rx:-.45}),c.bol(.07,s,{y:.72,z:.07,sx:1.5,sy:.7}),c.ring(.045,.008,"#222",{x:.058,y:.6,z:.15}),c.ring(.045,.008,"#222",{x:-.058,y:.6,z:.15})):(c.kap(.164,1.75,s,{y:.575,rx:-.95}),c.bol(.05,s,{x:.05,y:.525,z:.145,sx:1,sy:.4,sz:.5}),c.bol(.05,s,{x:-.05,y:.525,z:.145,sx:1,sy:.4,sz:.5}));for(let u of[-1,1])c.bol(.02,"#1c1418",{x:u*.056,y:.6,z:.143,sy:1.4,laag:"glans"});c.doos(.07,.014,.012,"#7a2a2a",{y:.5,z:.146,r:.005}),c.doos(.17,.12,.05,"#7a4a2c",{x:-e*.2,y:.17,r:.015}),c.ring(.03,.008,"#4d2d19",{x:-e*.2,y:.24,boog:Math.PI})}));let l=new oe.Group;l.position.set(e*.11,.41,.02),l.add(gt(c=>{c.tussen(Le(e*0,0,0),Le(e*.165,0,0),.03,r,{stof:"stof",seg:12}),c.cil(.031,.031,.018,"#fff",{x:e*.17,rz:gi/2}),c.smelt({zacht:.006,cel:.011,stof:"huid"},d=>{d.bol(.032,n,{x:e*.2,sy:1.05,sz:.8}),d.tussen(Le(e*.215,.012,0),Le(e*.275,.014,0),.0125,n,{eind:.0105}),d.tussen(Le(e*.2,.018,.01),Le(e*.21,.045,.012),.0115,n)})})),o.add(l);let h=[-1,1].map(c=>{let d=new oe.Group;return d.position.set(c*.055,.22,0),d.add(gt(u=>{u.staaf(.04,.09,Ve(r,-.2),{y:-.09}),u.doos(.08,.05,.13,"#1c1b22",{y:-.19,z:.02,r:.02,laag:"glans"})})),t.add(d),d});return t.update=(c,d,u)=>{let f=Math.min(1,d);h.forEach((p,_)=>{p.rotation.x=Math.sin(c*14+_*Math.PI)*.7*f}),o.position.y=Math.abs(Math.sin(c*14))*.03*f,l.rotation.z=Math.sin(c*(u>0?16:2.2))*(u>0?.55:.15),o.rotation.y=Math.sin(c*.8)*.2},t}function Hd(){let e=new oe.Group,t=[];e.add(gt(i=>{let r="#23232b",a="#3c4a3a",n=(s,o,l)=>new oe.Vector3(s,o,l);i.smelt({zacht:.018,cel:.024,laag:"glans",stof:"glad"},s=>{s.tussen(n(0,.33,-.02),n(0,.74,.355),.05,a),s.tussen(n(0,.33,-.02),n(0,.74,-.2),.038,a),s.tussen(n(0,.68,-.18),n(0,.72,.345),.036,a),s.tussen(n(0,.68,.38),n(0,.8,.345),.044,a),s.bol(.062,a,{y:.33,z:-.02});for(let o of[-1,1])s.tussen(n(0,.33,-.06),n(o*.105,.3,-.48),.026,a,{eind:.024}),s.tussen(n(0,.68,-.18),n(o*.105,.3,-.48),.022,a,{eind:.022})}),i.cil(.085,.085,.014,"#c4cad3",{x:.075,y:.33,z:-.02,rz:gi/2,laag:"metaal"}),i.tussen(n(.078,.415,-.02),n(.078,.36,-.48),.007,"#8d95a1",{laag:"metaal"}),i.tussen(n(.078,.245,-.02),n(.078,.24,-.48),.007,"#8d95a1",{laag:"metaal"}),i.cil(.06,.06,.012,"#c4cad3",{x:.078,y:.3,z:-.48,rz:gi/2,laag:"metaal"});for(let s of[-1,1])i.tussen(n(s*.1,.3,.52),n(s*.085,.78,.355),.027,r,{laag:"glans",seg:12}),i.bol(.034,"#c4cad3",{x:s*.1,y:.3,z:.52,sx:.6,laag:"metaal"}),i.bol(.034,"#c4cad3",{x:s*.105,y:.3,z:-.48,sx:.6,laag:"metaal"}),i.tussen(n(0,.98,.29),n(s*.14,1,.27),.019,r),i.tussen(n(s*.14,1,.27),n(s*.29,1,.195),.019,r),i.bol(.02,r,{x:s*.14,y:1,z:.27}),i.tap(.029,.029,.1,"#111",{x:s*.31,y:1,z:.186,rz:gi/2,ry:s*.46}),i.tussen(n(s*.22,.985,.25),n(s*.33,.965,.235),.007,"#c4cad3",{laag:"metaal"}),i.tussen(n(s*.05,.33,-.02),n(s*.085,.33+s*.09,-.02),.014,"#c4cad3",{laag:"metaal"}),i.doos(.085,.022,.09,r,{x:s*.13,y:.33+s*.09,z:-.02,r:.008});i.doos(.21,.05,.075,r,{y:.785,z:.35,rx:-.33,r:.02,laag:"glans"}),i.tussen(n(0,.74,.36),n(0,.99,.29),.03,r),i.smelt({zacht:.03,cel:.03,stof:"glad"},s=>{s.doos(.17,.075,.42,"#2b2a33",{y:.79,z:-.26,r:.036}),s.bol(.08,"#2b2a33",{y:.81,z:-.45,sy:.6}),s.tussen(n(0,.78,-.08),n(0,.79,-.02),.045,"#2b2a33",{eind:.03})}),i.tussen(n(0,.72,-.2),n(0,.78,-.21),.026,"#c4cad3",{laag:"metaal"}),i.doos(.12,.15,.25,"#17171c",{y:.53,z:.06,rx:-.75,r:.03,laag:"glans"}),i.cil(.075,.05,.07,r,{y:.86,z:.425,rx:gi/2,laag:"glans"}),i.bol(.066,"#fff6cf",{y:.86,z:.458,sz:.5,laag:"gloei"}),i.doos(.06,.04,.02,"#ff2d3f",{y:.74,z:-.5,laag:"gloei"})}));for(let i of[.52,-.48]){let r=new oe.Group;r.position.set(0,.29,i),r.add(gt(a=>{a.ring(.2,.088,"#1b1b20",{ry:gi/2});for(let n=0;n<22;n++)for(let s of[-1,0,1])a.groep({rx:(n+(s?.5:0))/22*Ye},o=>o.doos(s?.03:.045,.016,.034,"#26262d",{x:s*.048,y:s?.27:.287,rz:s*-.6,r:.004}));a.draai([[.1,-.05],[.125,-.055],[.13,-.03],[.118,0],[.13,.03],[.125,.055],[.1,.05]],"#c4cad3",{rz:gi/2,seg:28,laag:"metaal"}),a.cil(.035,.035,.15,"#8d95a1",{rz:gi/2,laag:"metaal"});for(let n=0;n<9;n++){let s=n*Ye/9;for(let o of[-1,1])a.tussen(new oe.Vector3(o*.045,Math.cos(s)*.03,Math.sin(s)*.03),new oe.Vector3(o*.012,Math.cos(s+o*.25)*.118,Math.sin(s+o*.25)*.118),.0035,"#dfe4ea",{laag:"metaal",seg:5})}})),e.add(r),t.push(r)}return e.update=(i,r)=>{for(let a of t)a.rotation.x+=r*i*4},e}var Gd={hond:()=>Kh({kleur:"#c98b4a",oor:"flap",halsband:ze.rood,lang:1.2}),kat:()=>Kh({kleur:"#6b6f7d",oor:"punt",snorharen:!0,staart:.3,kwispel:2.5,snuit:.9,lang:.6,kerst:!0}),tijger:()=>{let e=Kh({kleur:"#ff9430",kleur2:"#fff3dd",strepen:!0,staart:.32,kwispel:3,snuit:1.3,snorharen:!0});return e.scale.setScalar(1.3),e},dino:Cy,alien:Py,sap:Ly,links:()=>kd(-1),rechts:()=>kd(1)};function Vd(){let e=Od("duitsland",.75,.5,{stok:1.15,eigen:!0});return e.traverse(t=>{t.castShadow=!1}),e}var ti=Math.PI*2;function Wd(e,t,i,r){let a=t/256;e.clearRect(0,0,t,t),e.save(),e.scale(a,a),e.lineCap="round",e.lineJoin="round";let n=r.stemming||i.gezicht,s=112,o=41,l=128-o,h=128+o,c="#251a1c";if(i.henna){e.save(),e.translate(128,47),e.fillStyle=e.strokeStyle="#7a2f0c",e.globalAlpha=.9,e.font="30px Lilita, Impact",e.textAlign="center",e.textBaseline="middle",e.fillText(i.henna,0,0),e.lineWidth=3;for(let m of[-1,1]){e.beginPath(),e.moveTo(m*34,2),e.bezierCurveTo(m*46,-14,m*60,-4,m*50,6),e.bezierCurveTo(m*44,11,m*42,3,m*48,1),e.stroke();for(let S=0;S<3;S++)e.beginPath(),e.arc(m*(62+S*8),4+S*3,3-S*.6,0,ti),e.fill()}e.restore()}if(i.makeup==="clown"){e.save(),e.translate(128,140),e.scale(1,.94);let m=e.createRadialGradient(0,0,60,0,0,112);m.addColorStop(0,"#fffdf8"),m.addColorStop(.86,"#fffdf8"),m.addColorStop(1,"rgba(255,253,248,0)"),e.fillStyle=m,e.fillRect(-128,-150,256,280),e.restore()}if(i.makeup==="blosjes"||i.makeup==="clown"||n==="aangeschoten"){e.globalAlpha=i.makeup==="clown"?.9:.5,e.fillStyle="#ff4f6d";for(let m of[l-20,h+20])e.beginPath(),e.ellipse(m,152,19,13,0,0,ti),e.fill();e.globalAlpha=1}if(i.makeup==="sproeten"){e.fillStyle=i.huidDonker;for(let m of[-1,1])for(let[S,A]of[[44,148],[56,154],[34,156],[48,162],[66,147]])e.beginPath(),e.arc(128+m*S,A,3,0,ti),e.fill()}if(i.makeup==="smokey"){e.fillStyle="rgba(70,30,90,.72)";for(let m of[l,h])e.beginPath(),e.ellipse(m,s-4,27,25,0,0,ti),e.fill()}if(i.makeup==="glitter"){e.fillStyle="rgba(255,120,200,.45)";for(let m of[l,h])e.beginPath(),e.ellipse(m,s-10,27,22,0,Math.PI,ti),e.fill();[[70,142],[60,128],[78,154],[186,142],[197,128],[178,154]].forEach(([m,S],A)=>Tr(e,m,S,6+A%3,A%2?"#fff3a0":"#ffd1ee",4,.35))}if(i.makeup==="ster"&&(Tr(e,h,s,42,"#ffb400"),Tr(e,h,s,33,"#ffe066")),i.makeup==="clown"){e.fillStyle="#2f7fe8";for(let m of[l,h])e.beginPath(),e.moveTo(m,s-46),e.quadraticCurveTo(m+9,s-12,m+23,s),e.quadraticCurveTo(m+9,s+12,m,s+42),e.quadraticCurveTo(m-9,s+12,m-23,s),e.quadraticCurveTo(m-9,s-12,m,s-46),e.fill()}let d=(m,S=23,A=13.5)=>{e.fillStyle=c,e.beginPath(),e.ellipse(m,s,A,S,0,0,ti),e.fill(),e.fillStyle="#fff",e.beginPath(),e.ellipse(m+4,s-S*.38,A*.36,S*.27,0,0,ti),e.fill(),e.globalAlpha=.7,e.beginPath(),e.ellipse(m-4,s+S*.42,A*.2,S*.13,0,0,ti),e.fill(),e.globalAlpha=1},u=(m,S,A=17,R=13)=>{e.strokeStyle=c,e.lineWidth=8,e.beginPath(),e.moveTo(m-A,s+(S?R*.4:-R*.3)),e.quadraticCurveTo(m,s+(S?-R:R),m+A,s+(S?R*.4:-R*.3)),e.stroke()},f=m=>{e.fillStyle="#ff2f5e",e.save(),e.translate(m,s-2),e.beginPath(),e.moveTo(0,22),e.bezierCurveTo(-34,-4,-18,-32,0,-12),e.bezierCurveTo(18,-32,34,-4,0,22),e.fill(),e.fillStyle="rgba(255,255,255,.75)",e.beginPath(),e.ellipse(-9,-10,4,6,.6,0,ti),e.fill(),e.restore()},p=(m,S=.5)=>{d(m),e.fillStyle=i.huid,e.beginPath(),e.rect(m-20,s-30,40,30*S*2-8),e.fill(),e.strokeStyle=c,e.lineWidth=6,e.beginPath(),e.moveTo(m-17,s-38+60*S),e.lineTo(m+17,s-38+60*S),e.stroke()};if(r.dicht&&!["lachen","juichen"].includes(n))u(l,!1,16,9),u(h,!1,16,9);else switch(n){case"lachen":case"juichen":u(l,!0),u(h,!0);break;case"knipoog":d(l),u(h,!0);break;case"verliefd":f(l),f(h);break;case"verbaasd":for(let m of[l,h])e.fillStyle="#fff",e.beginPath(),e.arc(m,s,25,0,ti),e.fill(),e.strokeStyle=c,e.lineWidth=4,e.stroke(),e.fillStyle=c,e.beginPath(),e.arc(m,s,11,0,ti),e.fill();break;case"slaperig":p(l,.55),p(h,.55);break;case"aangeschoten":p(l,.45),d(h,20);break;case"stoer":p(l,.36),p(h,.36);break;case"gemeen":case"boos":d(l,20),d(h,20);break;default:d(l),d(h)}if(i.g==="v"&&!["verliefd"].includes(n)){e.strokeStyle=c,e.lineWidth=4.5;for(let m of[-1,1])for(let[S,A,R,P]of[[12,-17,21,-25],[15,-9,26,-14]])e.beginPath(),e.moveTo(128+m*(o+S),s+A),e.lineTo(128+m*(o+R),s+P),e.stroke()}i.makeup==="ster"&&(e.strokeStyle="#b27200",e.lineWidth=2),e.strokeStyle=i.haarTint,e.lineWidth=i.g==="v"?6:9;let g=(m,S=72,A=-7)=>{for(let R of[-1,1])e.beginPath(),e.moveTo(128+R*23,S+m),e.quadraticCurveTo(128+R*42,S+A,128+R*60,S-m*.5+2),e.stroke()};n==="boos"||n==="gemeen"?g(13,77,0):n==="sip"?g(-9,74,0):n==="verbaasd"?g(-3,60,-9):n==="stoer"?g(4,78,0):g(0);let v=i.baard==="kerstman"?"#f7f7f5":i.haarTint;switch(e.fillStyle=v,e.strokeStyle=v,i.baard){case"stoppels":e.globalAlpha=.45;for(let m=0;m<150;m++){let S=m*137.5*Math.PI/180,A=Math.sqrt(m/150),R=128+Math.cos(S)*A*78,P=200+Math.sin(S)*A*44;P>168&&e.fillRect(R,P,3,3)}e.globalAlpha=1;break;case"sik":e.beginPath(),e.moveTo(110,208),e.quadraticCurveTo(128,202,146,208),e.quadraticCurveTo(146,244,128,252),e.quadraticCurveTo(110,244,110,208),e.fill();break;case"ringbaard":e.lineWidth=13,e.beginPath(),e.ellipse(128,190,38,30,0,0,ti),e.stroke(),e.beginPath(),e.ellipse(128,226,20,18,0,0,ti),e.fill();break}let x=190,M=i.makeup==="lippen"?"#d4122f":i.makeup==="clown"?"#e0142f":null,y=i.huidDonker;i.makeup==="clown"&&(e.strokeStyle="#e0142f",e.lineCap="round",e.lineWidth=9,e.beginPath(),e.moveTo(80,x-14),e.quadraticCurveTo(128,x+48,176,x-14),e.stroke());let b=(m,S,A=!0)=>{e.fillStyle="#6b1420",e.beginPath(),e.moveTo(128-m,x-S*.35),e.quadraticCurveTo(128,x-S*.1,128+m,x-S*.35),e.quadraticCurveTo(128+m*.75,x+S,128,x+S),e.quadraticCurveTo(128-m*.75,x+S,128-m,x-S*.35),e.fill(),A&&(e.save(),e.clip(),e.fillStyle="#ff7488",e.beginPath(),e.ellipse(128,x+S*.95,m*.6,S*.5,0,0,ti),e.fill(),e.fillStyle="#fff",e.fillRect(128-m,x-S*.5,m*2,S*.36),e.restore()),M&&(e.strokeStyle=M,e.lineWidth=7,e.stroke())},w=(m,S=27,A=7)=>{e.strokeStyle=M||y,e.lineWidth=M?A+6:A,e.beginPath(),e.moveTo(128-S,x-m*.5),e.quadraticCurveTo(128,x+m,128+S,x-m*.5),e.stroke(),M&&(e.strokeStyle="rgba(60,0,10,.5)",e.lineWidth=2.5,e.stroke())};if(r.praat>.05)b(15+r.praat*8,6+r.praat*20,r.praat>.5);else switch(n){case"lachen":case"juichen":b(33,32);break;case"blij":case"verliefd":b(27,20);break;case"verbaasd":e.fillStyle="#6b1420",e.beginPath(),e.ellipse(128,x+2,13,18,0,0,ti),e.fill(),M&&(e.strokeStyle=M,e.lineWidth=7,e.stroke());break;case"knipoog":w(15,28);break;case"boos":w(-13,25);break;case"sip":w(-10,20);break;case"slaperig":w(4,15);break;case"aangeschoten":e.strokeStyle=M||y,e.lineWidth=M?12:7,e.beginPath(),e.moveTo(98,x),e.quadraticCurveTo(113,x+13,128,x),e.quadraticCurveTo(143,x-11,158,x+3),e.stroke();break;case"tong":b(27,15,!1),e.fillStyle="#ff6b84",e.beginPath(),e.roundRect(116,x+2,27,35,13),e.fill(),e.strokeStyle="#d14560",e.lineWidth=3,e.beginPath(),e.moveTo(129.5,x+8),e.lineTo(129.5,x+24),e.stroke();break;case"stoer":e.strokeStyle=M||y,e.lineWidth=M?12:7,e.beginPath(),e.moveTo(106,x+3),e.quadraticCurveTo(135,x+9,155,x-8),e.stroke();break;case"gemeen":e.fillStyle="#fff",e.strokeStyle=c,e.lineWidth=5,e.beginPath(),e.moveTo(92,x-11),e.quadraticCurveTo(128,x+4,164,x-11),e.quadraticCurveTo(150,x+21,128,x+21),e.quadraticCurveTo(106,x+21,92,x-11),e.fill(),e.stroke(),e.lineWidth=2.5;for(let m of[110,128,146])e.beginPath(),e.moveTo(m,x-3),e.lineTo(m,x+19),e.stroke();break;default:w(13)}if(i.makeup==="bril"){e.strokeStyle="#1e1c24",e.lineWidth=8;for(let m of[l,h])e.beginPath(),e.arc(m,s,33,0,ti),e.fillStyle="rgba(200,235,255,.18)",e.fill(),e.stroke();e.beginPath(),e.moveTo(l+32,s-5),e.lineTo(h-32,s-5),e.moveTo(l-33,s-6),e.lineTo(8,s-16),e.moveTo(h+33,s-6),e.lineTo(248,s-16),e.stroke()}if(i.makeup==="zonnebril"){e.fillStyle="#17161d",e.strokeStyle="#17161d",e.lineWidth=9;for(let m of[l,h])e.beginPath(),e.moveTo(m-36,s-24),e.lineTo(m+36,s-24),e.quadraticCurveTo(m+35,s+28,m,s+29),e.quadraticCurveTo(m-35,s+28,m-36,s-24),e.fill();e.beginPath(),e.moveTo(6,s-20),e.lineTo(250,s-20),e.stroke(),e.fillStyle="rgba(255,255,255,.35)";for(let m of[l,h])e.beginPath(),e.moveTo(m-24,s-16),e.lineTo(m-6,s-16),e.lineTo(m-20,s+12),e.closePath(),e.fill()}e.restore()}var Ci=.37,Et=.36,ii=Math.PI,ut=Math.sin,vt=Math.cos,Xd=new Set(["kerstmuts","cowboy","viking","hoge","pet","boerenpet","koksmuts","eierbal","feest","kroon","prikhelm","bucket"]);function jd(e){let t=new oe.Shape;for(let i=0;i<10;i++){let r=ii/2+i*ii/5,a=i%2?e*.45:e;t[i?"lineTo":"moveTo"](vt(r)*a,ut(r)*a)}return t}function qd(e,t,i){let r=a=>a.bol(Ci,i,{y:Et,sy:1.01,stil:1});if(e.van("huid",()=>{e.bol(Ci,i,{y:Et,sy:1.01,seg:34}),e.smelt({zacht:.012,cel:.0155},a=>{r(a),a.bol(.044,Ve(i,-.05),{y:Et-.04,z:Ci*1,sx:1.08,sy:.92})}),t.makeup==="clown"&&e.bol(.066,"#e0142f",{y:Et-.04,z:Ci*1.04,seg:20,laag:"glans",stof:"glad"}),(t.haar==="kaal"||!["lang","bob","afro"].includes(t.haar))&&e.smelt({zacht:.013,cel:.019},a=>{r(a);for(let n of[-1,1])a.bol(.076,i,{x:n*Ci*1,y:Et-.03,z:-.01,sx:.46,sy:1.12,rz:-n*.12,ry:n*.25}),a.bol(.044,i,{x:n*(Ci+.041),y:Et-.026,z:.004,sx:.5,sy:1.15,hol:1})})}),t.g==="v"&&(t.haar==="kaal"||!["lang","bob","afro"].includes(t.haar)))for(let a of[-1,1])e.bol(.022,ze.goud,{x:a*Ci*1.05,y:Et-.125,laag:"metaal"})}function Yd(e,t,i){if(!["vol","kerstman","snor","krulsnor"].includes(t.baard))return;let r=t.baard==="kerstman",a=r?"#f7f7f5":Ve(i,t.haarkleur>5?-.15:-.05),n=Ve(a,r?0:.1),s=Ve(a,r?-.05:-.12),o=(h,c,d)=>new oe.Vector3(ut(h)*d,Et+c,vt(h)*d),l=(h,c=1)=>{for(let d of[-1,1])h.tussen(o(d*.05,-.098,.374),o(d*.27,-.118,.366),.034*c,a,{eind:.03*c}),h.tussen(o(d*.27,-.118,.366),o(d*.43,-.15,.35),.03*c,n,{eind:.013*c})};if(t.baard==="snor"||t.baard==="krulsnor"){e.smelt({zacht:.01,cel:.014,stof:"haar"},h=>{if(t.baard==="snor"){l(h);return}for(let c of[-1,1]){let d=[[.05,-.1,.374,.03],[.27,-.118,.368,.026],[.44,-.112,.362,.019],[.53,-.075,.362,.015],[.5,-.04,.368,.012],[.44,-.05,.374,.009]];for(let u=1;u<d.length;u++)h.tussen(o(c*d[u-1][0],d[u-1][1],d[u-1][2]),o(c*d[u][0],d[u][1],d[u][2]),d[u-1][3],u%2?a:n,{eind:d[u][3]})}});return}e.smelt({zacht:.016,cel:.024,stof:"haar"},h=>{h.bol(Ci*.992,a,{y:Et,sy:1.01,weg:1});for(let c=-7;c<=7;c++){let d=c/7*1.42,u=Math.abs(c)/7,f=-.13-.03*(1-u);h.tussen(o(d,f+u*u*.11,.352),o(d*.93,-.255+u*u*.05,.262),.036-u*.008,c%2?a:n,{eind:.05-u*.012}),h.tussen(o(d*.93,-.255+u*u*.05,.262),o(d*.85,-.335+u*.03,.15),.052-u*.012,c%2?a:s,{eind:.062})}if(l(h,r?1.15:1),h.bol(.075,a,{y:Et-.35,z:.17,sx:1.25,sy:r?1.2:.72,sz:.85}),r){h.bol(.098,n,{y:Et-.45,z:.19,sx:1.08,sy:1.2,sz:.68});for(let c of[-1,1])h.bol(.07,s,{x:c*.088,y:Et-.4,z:.17,sy:1.5});h.tap(.058,.018,.1,a,{y:Et-.57,z:.19})}h.bol(.1,a,{y:Et-.178,z:.37,sx:.98,sy:.48,sz:1,hol:1})})}function Jd(e,t,i,r){if(t==="kaal")return;let a=Ve(i,-.16),n=Ve(i,.12),s=Ci,o=r?f=>{let p=f.y-Et;if(p>-.3){let _=Math.hypot(f.x,p,f.z),g=s*(1.03+Pt((.06-p)/.3,0,1)*.5);if(_>g){let v=(g+(_-g)*.08)/_;f.x*=v,f.z*=v,f.y=Et+p*v}}}:null,l=f=>({...f,y:(f.y||0)+Et}),h=(f,p,_)=>new oe.Vector3(f,p+Et,_),c=(f,p,_,g)=>e.smelt({zacht:f,cel:p,stof:"haar",vervorm:o,...g},_),d=(f,p=1.45,_=-.42,g=1.06)=>f.kap(s*g,p,i,l({rx:_,onder:a})),u=f=>{f.bol(s*.985,a,l({y:-.03,z:-.075,sx:1.03,sy:.93,sz:.89})),f.bol(s,i,l({sy:1.01,weg:1}))};switch(t){case"kaalmetrand":c(.02,.028,f=>{f.bol(s*.93,i,l({y:-.08,z:-.06,sy:.62,sx:1.09,sz:.97}));for(let p=-4;p<=4;p++){let _=ii+p*.36;f.bol(.055,p%2?i:n,l({x:ut(_)*s*.97,y:.055-Math.abs(p)*.008,z:vt(_)*s*.97,sy:1.2}))}});break;case"kort":c(.02,.033,f=>{d(f,1.36,-.5),u(f);for(let p=-3;p<=3;p++)f.tussen(h(p*.068,.37-Math.abs(p)*.012,.06),h(p*.082-.035,.262-Math.abs(p)*.02,.262-Math.abs(p)*.022),.05,p%2?n:i,{eind:.036})});break;case"kuif":c(.024,.034,f=>{d(f,1.36,-.5),u(f);for(let p=-2;p<=2;p++)f.tussen(h(p*.075,.27,.25-Math.abs(p)*.02),h(p*.085+.02,.45-Math.abs(p)*.03,.14),.066,p%2?n:i,{eind:.085}),f.tussen(h(p*.085+.02,.45-Math.abs(p)*.03,.14),h(p*.08,.4,-.08),.085,p%2?i:n,{eind:.05})});break;case"stekels":c(.018,.028,f=>{d(f,1.3,-.45),u(f);for(let p=0;p<20;p++){let _=p*2.4,g=Math.sqrt(p/20)*1.08,v=new oe.Vector3(ut(_)*ut(g),vt(g)+.25,vt(_)*ut(g)-.1).normalize(),x=h(ut(_)*ut(g)*s,vt(g)*s,vt(_)*ut(g)*s-.04);f.tussen(x,x.clone().addScaledVector(v,.165),.062,p%3?i:n,{eind:.016})}});break;case"matje":c(.022,.034,f=>{d(f,1.32,-.5),u(f);for(let p=-2;p<=2;p++)f.tussen(h(p*.08,.37,.06),h(p*.095,.275-Math.abs(p)*.02,.235),.058,p%2?n:i,{eind:.045});for(let p=-3;p<=3;p++)f.tussen(h(p*.085,-.1,-.3+Math.abs(p)*.022),h(p*.1,-.47+Math.abs(p)*.02,-.29+Math.abs(p)*.03),.07,p%2?i:a,{eind:.034})});break;case"lang":c(.026,.037,f=>{d(f,1.5,-.4,1.075),u(f);for(let p of[-1,1])f.tussen(h(p*.29,.16,.05),h(p*.325,-.24,-.02),.075,i,{eind:.09}),f.tussen(h(p*.325,-.24,-.02),h(p*.27,-.42,0),.09,a,{eind:.045}),f.tussen(h(p*.055,.335,.13),h(p*.27,.19,.19),.062,n,{eind:.06}),f.tussen(h(p*.12,.1,-.3),h(p*.16,-.47,-.22),.13,a,{eind:.07});f.bol(.3,a,l({y:-.25,z:-.17,sx:1,sy:1,sz:.5}))});break;case"bob":c(.026,.037,f=>{d(f,1.5,-.4,1.085),u(f);for(let p of[-1,1])f.tussen(h(p*.29,.14,.02),h(p*.325,-.18,-.01),.085,i,{eind:.105}),f.tussen(h(p*.325,-.18,-.01),h(p*.27,-.22,.07),.1,a,{eind:.05});f.bol(.3,a,l({y:-.13,z:-.13,sx:1.1,sy:.72,sz:.72}));for(let p=-3;p<=3;p++)f.tussen(h(p*.072,.36,.13),h(p*.082,.185,.315-Math.abs(p)*.024),.052,p%2?i:n,{eind:.04})});break;case"staart":{c(.022,.028,p=>{d(p,1.42,-.48),u(p),p.tussen(h(-.2,.31,.17),h(.22,.2,.22),.05,n,{eind:.06})});let f=r?[-.26,.02]:[0,0];e.groep({y:Et+f[0],z:f[1]},p=>{p.ring(.062,.026,ze.rood,{y:.225,z:-.365,rx:-.55,laag:"glans"}),p.smelt({zacht:.02,cel:.026,stof:"haar"},_=>{let g=(v,x,M)=>new oe.Vector3(v,x,M);_.tussen(g(0,.22,-.35),g(0,.22,-.47),.05,i,{eind:.1}),_.tussen(g(0,.22,-.47),g(0,.02,-.55),.105,i,{eind:.105}),_.tussen(g(0,.02,-.55),g(.01,-.3,-.5),.105,a,{eind:.018})})});break}case"knotje":c(.022,.028,f=>{d(f,1.42,-.48),u(f),f.tussen(h(.2,.31,.17),h(-.22,.2,.22),.05,n,{eind:.06}),f.bol(.075,a,l({y:.37,z:-.09}));for(let p=0;p<6;p++){let _=p*Ye/6;f.bol(.088,p%2?n:i,l({x:ut(_)*.06,y:.475+vt(_)*.012,z:-.09+vt(_)*.06}))}}),r||e.ring(.098,.022,ze.roze,l({y:.4,z:-.09,rx:ii/2,laag:"glans"}));break;case"krullen":c(.018,.027,f=>{u(f),d(f,1.4,-.46,1.03);for(let p=0;p<74;p++){let _=p*2.4,g=Math.sqrt(p/74)*1.99,v=vt(_)*ut(g),x=p*1.7;if(v>.5&&vt(g)<.56)continue;let M=s*(1.06+p*5%3*.018),y=ut(_)*ut(g)*M,b=vt(g)*M+.025,w=v*M-.035,m=[i,Ve(i,.05),Ve(i,-.08)][p%3];f.bol(.062+p*7%4*.004,m,l({x:y,y:b,z:w})),f.bol(.036,m,l({x:y+ut(x)*.045,y:b-.03+vt(x)*.022,z:w+vt(x*1.3)*.04}))}},{stof:"bont"});break;case"afro":c(.018,.042,f=>{f.bol(s,i,l({weg:1})),f.bol(s*1.38,i,l({y:.17,z:-.13,sy:.95,sz:.92,onder:a}));for(let p=0;p<60;p++){let _=p*2.4,g=Math.acos(1-1.5*(p+.5)/60),v=vt(_)*ut(g);v>.62&&vt(g)<.45||f.bol(.095,p%2?i:n,l({x:ut(_)*ut(g)*s*1.33,y:.17+vt(g)*s*1.27,z:-.13+v*s*1.24}))}},{stof:"bont"});break;case"vlechten":c(.02,.033,f=>{d(f,1.46,-.45),u(f);for(let p of[-1,1])f.tussen(h(p*.015,.375,.13),h(p*.25,.2,.22),.055,n,{eind:.05});f.tussen(h(0,.402,.16),h(0,.36,-.2),.012,a,{hol:1})});for(let f of[-1,1])e.smelt({zacht:.009,cel:.0175,stof:"haar",vervorm:o},p=>{for(let _=0;_<7;_++)for(let g of[-1,1])p.bol(.052-_*.0025,_%2?a:i,l({x:f*(.345+_*.008)+g*.02,y:-.05-_*.066-(g>0?.033:0),z:.02+_*.006+g*.012,sy:1.15,rz:g*.6}));p.tap(.03,.05,.05,i,l({x:f*.4,y:-.58,z:.06}))}),e.ring(.034,.018,ze.rood,l({x:f*.398,y:-.525,z:.06,rx:ii/2,laag:"glans"}));break;case"hanenkam":e.van("haar",()=>e.kap(s*1.012,1.35,Ve(i,-.35),l({rx:-.5}))),c(.016,.024,f=>{f.bol(s*1.01,Ve(i,-.35),l({stil:1}));for(let p=0;p<10;p++){let _=-.78+p*.26,g=new oe.Vector3(0,vt(_),-ut(_)),v=h(0,vt(_)*s,-ut(_)*s);f.tussen(v,v.clone().addScaledVector(g,.25-Math.abs(p-4)*.012),.058,p%2?i:n,{eind:.018})}},{vervorm:f=>{Math.hypot(f.y-Et,f.z)-s>0&&(f.x*=.7),o&&o(f)}});break}}function Kd(e,t,i){let r=Et,a=Ci,n="#fff",s=(o,l,h)=>new oe.Vector3(o,l,h);switch(t){case"kerstmuts":e.smelt({zacht:.03,cel:.038,stof:"stof"},o=>{o.bol(a,n,{y:r,weg:1}),o.draai([[0,-.02],[a*.99,-.02],[a*.95,.1],[a*.72,.24],[a*.4,.36],[0,.4]],ze.rood,{y:r+.17,rx:-.1}),o.tussen(s(0,r+.44,0),s(.1,r+.6,0),.15,ze.rood,{eind:.085}),o.tussen(s(.1,r+.6,0),s(.25,r+.57,.01),.085,ze.rood,{eind:.045}),o.tussen(s(.25,r+.57,.01),s(.31,r+.45,.02),.045,ze.rood,{eind:.03})}),e.smelt({zacht:.022,cel:.034,stof:"bont"},o=>{o.bol(a,n,{y:r,weg:1});for(let l=0;l<18;l++){let h=l*Ye/18;o.bol(.074+l%3*.004,n,{x:ut(h)*a*.95,y:r+.178+vt(h)*.036,z:vt(h)*a*.95})}}),e.smelt({zacht:.012,cel:.026,stof:"bont"},o=>{o.bol(.075,n,{x:.315,y:r+.4,z:.02});for(let l=0;l<12;l++){let h=l*2.4,c=1-2*(l+.5)/12,d=Math.sqrt(1-c*c);o.bol(.026,n,{x:.315+vt(h)*d*.066,y:r+.4+c*.066,z:.02+ut(h)*d*.066})}});break;case"cowboy":e.van("stof",()=>{e.draai([[.34,-.02],[.347,0],[.335,.06],[.312,.13],[.285,.21],[.245,.265],[.19,.285],[.12,.262],[0,.25]],"#a8652f",{y:r+.2,sx:1.04,seg:32,vervorm:o=>{let l=Pt((o.y-r-.32)/.15,0,1);o.x*=1-l*.14,o.y-=l*.075*Math.exp(-o.x*o.x*70)}}),e.draai([[.29,.004],[.42,-.012],[.545,.004],[.572,.016],[.575,.028],[.565,.036],[.42,.02],[.29,.034]],"#a8652f",{y:r+.2,sz:.94,seg:40,vervorm:o=>{let l=Math.max(0,Math.abs(o.x)-.3);o.y+=l*l*3.1-Math.max(0,Math.abs(o.z)-.36)*.16,o.x-=Math.sign(o.x)*l*l*.9}})}),e.draai([[.343,-.028],[.36,-.026],[.356,.028],[.338,.03]],"#e0263c",{y:r+.235,sx:1.04,seg:32,laag:"glans"}),e.vorm(jd(.05),.02,ze.goud,{y:r+.245,z:.362,r:.004,laag:"metaal"});break;case"gewei":e.ring(a*1.04,.022,ze.rood,{y:r+.02,boog:ii,laag:"glans"});for(let o of[-1,1])e.smelt({zacht:.012,cel:.017,stof:"bont"},l=>{l.tussen(s(o*.13,r+.36,0),s(o*.235,r+.58,-.01),.036,"#8a5a34",{eind:.03}),l.tussen(s(o*.235,r+.58,-.01),s(o*.2,r+.78,0),.03,"#a06c40",{eind:.014}),l.tussen(s(o*.235,r+.58,-.01),s(o*.38,r+.66,.02),.028,"#a06c40",{eind:.014}),l.tussen(s(o*.19,r+.49,0),s(o*.1,r+.6,.05),.024,"#a06c40",{eind:.013})}),e.bol(.05,ze.goud,{x:o*.38,y:r+.55,z:.02,laag:"metaal"}),e.tussen(s(o*.38,r+.6,.02),s(o*.375,r+.655,.02),.006,ze.goud),e.smelt({zacht:.012,cel:.017,stof:"bont"},l=>{l.bol(.085,"#a97446",{x:o*.31,y:r+.32,sx:1.35,sz:.45,rz:o*.4}),l.bol(.055,"#e8b7a0",{x:o*.325,y:r+.318,z:.032,sx:1.3,sz:.35,rz:o*.4})});e.bol(.06,"#ff2233",{y:r-.035,z:a+.02,laag:"gloei"});break;case"veren":e.ring(a*.98,.042,ze.goud,{y:r+.14,rx:ii/2-.35,laag:"metaal"});for(let[o,l,h,c]of[[5,.52,-.09,["#ff8f9b","#fff"]],[4,.42,-.03,[ze.rood,"#ff5b6e"]]])e.smelt({zacht:.01,cel:.034,stof:"bont",rand:.8},d=>{for(let u=-o;u<=o;u++){let f=u*(1.12/o),p=.34;for(let[_,g,v]of[[.3,.062,c[0]],[.62,.075,c[0]],[.92,.055,c[1]]])d.bol(g,v,{x:ut(f)*(p+l*_*.9),y:r+.1+vt(f)*(p+l*_*.9),z:h-_*.05,sz:.36,sy:1.75,rz:-f})}});e.bol(.068,"#4fd6ff",{y:r+.3,z:.31,laag:"glans"}),e.ring(.068,.014,ze.goud,{y:r+.3,z:.305,rx:-.75,laag:"metaal"});break;case"kroon":e.draai([[.29,-.055],[.312,-.05],[.318,-.03],[.309,-.01],[.316,.04],[.322,.06],[.3,.062],[.292,.04]],ze.goud,{y:r+.34,seg:32,laag:"metaal"}),e.kap(.29,ii/2,ze.fluweel,{y:r+.34,sy:.5});for(let o=0;o<8;o++){let l=o*Ye/8;e.groep({x:ut(l)*.306,y:r+.39,z:vt(l)*.306,ry:l},h=>{h.kegel(.09,.19,ze.goud,{y:.08,sz:.3,rx:.1,seg:12,laag:"metaal"}),h.bol(.032,["#ff3355","#3fa7ff","#3fe07a"][o%3],{y:.185,z:.018,laag:"glans"})}),e.bol(.024,["#3fa7ff","#3fe07a","#ff3355"][o%3],{x:ut(l+.39)*.314,y:r+.345,z:vt(l+.39)*.314,sy:1.3,laag:"glans"})}break;case"viking":e.kap(a*1.1,1.38,"#9aa3b0",{y:r+.03,laag:"metaal"}),e.ring(a*1.08,.036,ze.goud,{y:r+.08,rx:ii/2,laag:"metaal"}),e.doos(.06,.32,.03,ze.goud,{y:r+.24,z:.355,rx:-.55,laag:"metaal"});for(let o=0;o<10;o++){let l=(o+.5)*Ye/10;e.bol(.018,"#ffe6a0",{x:ut(l)*.435,y:r+.08,z:vt(l)*.435,laag:"metaal"})}for(let o of[-1,1])e.cil(.075,.09,.05,ze.goud,{x:o*.405,y:r+.15,rz:-o*1.15,laag:"metaal"}),e.smelt({zacht:.01,cel:.02,stof:"glad"},l=>{l.tussen(s(o*.4,r+.15,0),s(o*.52,r+.22,0),.066,"#e9dcbc",{eind:.056}),l.tussen(s(o*.52,r+.22,0),s(o*.585,r+.35,0),.056,"#f3e9d2",{eind:.038}),l.tussen(s(o*.585,r+.35,0),s(o*.565,r+.48,0),.038,"#fff7e6",{eind:.012})});break;case"hoge":e.draai([[0,.452],[.27,.452],[.292,.44],[.296,.42],[.272,.2],[.27,.05],[.3,.012],[.43,.004],[.462,.018],[.466,.03],[.458,.012],[.44,-.012],[0,-.012]].reverse(),"#1c1b22",{y:r+.275,seg:36,laag:"glans",vervorm:o=>{let l=Math.max(0,Math.abs(o.x)-.3);o.y+=l*l*1.3}}),e.draai([[.268,0],[.285,.002],[.283,.08],[.268,.082]],ze.rood,{y:r+.305,seg:36,laag:"glans"});break;case"pet":e.van("stof",()=>{e.kap(a*1.09,1.42,i,{y:r+.03,rx:-.1}),e.smelt({zacht:.018,cel:.028},o=>{o.bol(a*1.08,i,{y:r+.03,stil:1}),o.bol(.25,Ve(i,-.2),{y:r+.158,z:.4,sx:.98,sy:.075,sz:.88,rx:.1})}),e.bol(.032,i,{y:r+.437,sy:.6})});for(let o=0;o<3;o++)e.groep({y:r+.03,ry:o*ii/3,rx:0},l=>l.ring(a*1.091,.0045,Ve(i,-.25),{boog:ii}));e.doos(.22,.13,.02,n,{y:r+.245,z:.352,rx:-.6,r:.01}),e.vorm(jd(.045),.015,ze.rood,{y:r+.255,z:.366,rx:-.6});break;case"boerenpet":e.smelt({zacht:.02,cel:.037,stof:"stof"},o=>{o.bol(a,i,{y:r,weg:1}),o.bol(a*1.13,"#5b6472",{y:r+.215,sy:.46,rx:.1,z:.015}),o.bol(a*.95,"#5b6472",{y:r+.25,z:.08,sy:.4,rx:.16}),o.bol(.21,"#4a525f",{y:r+.135,z:.375,sx:1.02,sy:.09,sz:.72,rx:.32}),o.bol(.034,"#4a525f",{y:r+.405,sy:.6})});break;case"oorwarmers":e.ring(a*1.1,.026,"#e9e4da",{y:r,boog:ii,laag:"glans"});for(let o of[-1,1])e.smelt({zacht:.02,cel:.024,stof:"bont"},l=>{for(let h=0;h<9;h++){let c=h*Ye/9;l.bol(.058,ze.roze,{x:o*.4,y:r+ut(c)*.088,z:vt(c)*.088})}l.bol(.105,"#ff9cc4",{x:o*.425,y:r,sx:.5})});break;case"koksmuts":e.draai([[0,-.1],[.302,-.1],[.31,-.085],[.305,.06],[.316,.1],[.3,.11],[0,.11]],n,{y:r+.36,seg:34,stof:"stof",vervorm:o=>{let l=Math.atan2(o.x,o.z);if(Math.hypot(o.x,o.z)>.2){let c=1+.012*ut(l*22);o.x*=c,o.z*=c}}}),e.smelt({zacht:.022,cel:.032,stof:"stof"},o=>{for(let l=0;l<9;l++){let h=l*Ye/9;o.bol(.135,l%2?"#f3f3f6":n,{x:ut(h)*.23,y:r+.545,z:vt(h)*.23,sy:1.05})}o.bol(.24,n,{y:r+.61,sy:.75});for(let l=0;l<5;l++){let h=l*Ye/5+.4;o.bol(.11,n,{x:ut(h)*.13,y:r+.69,z:vt(h)*.13})}});break;case"eierbal":e.smelt({zacht:.008,cel:.0235,stof:"bont",rand:.6},o=>{o.bol(.3,"#a9682c",{y:r+.46,onder:"#7d451a"});for(let l=0;l<70;l++){let h=l*2.4,c=1-2*(l+.5)/70,d=Math.sqrt(1-c*c),u=vt(h)*d,f=ut(h)*d;f*.83+c*.5>.86||o.bol(.03+l*7%4*.004,["#c98438","#b87430","#8a4f1f"][l%3],{x:u*.292,y:r+.46+c*.292,z:f*.292})}}),e.bol(.165,"#fff8e8",{y:r+.575,z:.205,sz:.3,rx:-.5,laag:"glans"}),e.bol(.095,"#ffb52e",{y:r+.592,z:.232,sz:.36,rx:-.5,laag:"glans"});break;case"bucket":e.draai([[.33,.1],[.5,.015],[.515,.03],[.395,.135],[.372,.27],[.33,.335],[0,.35]],i,{y:r+.07,rx:-.08,seg:32,stof:"stof"});for(let[o,l]of[[.452,.077],[.386,.19]])e.ring(o,.006,Ve(i,-.22),{y:r+.075+l,rx:ii/2-.08});break;case"prikhelm":{e.kap(a*1.12,1.42,i,{y:r+.03,laag:"glans"}),e.ring(a*1.115,.034,ze.goud,{y:r+.085,rx:ii/2,laag:"metaal"}),e.cil(.085,.115,.05,ze.goud,{y:r+a*1.12+.035,laag:"metaal"}),e.kegel(.07,.54,"#dfe6ee",{y:r+a*1.12+.32,laag:"metaal"});for(let o=0;o<7;o++){let l=o*Ye/7+ii/7,h=.86,c=a*1.12+.11,d=new oe.Vector3(ut(l)*ut(h),vt(h),vt(l)*ut(h)),u=new oe.Euler().setFromQuaternion(new oe.Quaternion().setFromUnitVectors(new oe.Vector3(0,1,0),d));e.kegel(.052,.26,"#dfe6ee",{x:d.x*c,y:r+.03+d.y*c,z:d.z*c,rx:u.x,ry:u.y,rz:u.z,laag:"metaal"})}break}case"feest":e.draai([[0,-.21],[.212,-.21],[.217,-.2],[.21,-.185],[.012,.21],[0,.215]],i,{y:r+.53,seg:30,laag:"glans"});for(let o=0;o<4;o++){let l=.37+o*.094;e.ring(.212*(1-(l-.33)/.42)+.002,.014,[ze.goud,"#fff","#4fc3ff",ze.roze][o],{y:r+l,rx:ii/2,laag:"glans"})}e.smelt({zacht:.01,cel:.022,stof:"bont"},o=>{for(let l=0;l<14;l++){let h=l*2.4,c=1-2*(l+.5)/14,d=Math.sqrt(1-c*c);o.bol(.03,ze.goud,{x:vt(h)*d*.045,y:r+.765+c*.045,z:ut(h)*d*.045})}});break}}var Iy={afro:[1.36,.05,-.1],krullen:[1.14,.03,-.03]};function Zd(e,t,i){let r=Iy[t];if(!r||!["gewei","veren","oorwarmers"].includes(i))return e;let a=n=>{n.y-Et<.05&&Math.abs(n.x)<.13&&n.z>0||(n.x*=r[0],n.y=Et+(n.y-Et)*r[0]+r[1],n.z=n.z*r[0]+r[2])};return new Proxy(e,{get:(n,s)=>typeof n[s]=="function"?(...o)=>{if(s==="smelt")return n.smelt({...o[0],vervorm:a},o[1]);let l=o.at(-1);return n[s](...l&&l.constructor===Object?[...o.slice(0,-1),{...l,vervorm:a}]:[...o,{vervorm:a}])}:n[s]})}var Si=Math.PI,ki=Math.sin,er=Math.cos,Je=(e,t,i)=>new oe.Vector3(e,t,i),di=(e,t,i,r)=>{e.fillStyle=r,e.fillRect(0,0,t,i)},zt=e=>"#"+Qi(e).getHexString(),To={tshirt:{mouw:"kort",teken(e,t,i,r){di(e,t,i,r),Tr(e,t/2,i*.42,34,zt(Ve(r,.65))),e.fillStyle=zt(Ve(r,-.2)),e.fillRect(0,i-12,t,12)}},kersttrui:{mouw:"lang",boord:1,teken(e,t,i,r){di(e,t,i,r);let a="#fff8ea",n="#1c7a45";e.strokeStyle=a,e.lineWidth=9;for(let s of[i*.13,i*.9]){e.beginPath();for(let o=0;o<=32;o++)e[o?"lineTo":"moveTo"](o*t/32,s+(o%2?9:-9));e.stroke()}e.fillStyle=a;for(let s=0;s<24;s++)e.fillRect(s*t/24+6,i*.24,9,9),e.fillRect(s*t/24+6,i*.77,9,9);e.fillStyle=n;for(let[s,o]of[[.33,26],[.43,38],[.54,50]])e.beginPath(),e.moveTo(t/2,i*s-20),e.lineTo(t/2+o,i*s+26),e.lineTo(t/2-o,i*s+26),e.fill();e.fillStyle="#7a4a2c",e.fillRect(t/2-8,i*.64,16,18),Tr(e,t/2,i*.27,14,"#ffd23f"),["#ffd23f","#ff5fa2","#4fc3ff","#ffd23f","#fff"].forEach((s,o)=>{e.fillStyle=s,e.beginPath(),e.arc(t/2+[-14,12,-24,24,2][o],i*[.42,.44,.6,.6,.55][o],6,0,Ye),e.fill()});for(let s of[-1,1]){e.fillStyle=a,e.font="44px sans-serif",e.textAlign="center";for(let o of[86,160]){e.save(),e.translate(t/2+s*o,i*.5),e.strokeStyle=a,e.lineWidth=5;for(let l=0;l<3;l++)e.rotate(Math.PI/3),e.beginPath(),e.moveTo(-17,0),e.lineTo(17,0),e.stroke();e.restore()}}}},hoodie:{mouw:"lang",boord:1,extra(e,t){e.smelt({zacht:.022,cel:.024,stof:"stof"},i=>{for(let r=0;r<12;r++){let a=r*Ye/12;i.bol(.056,t,{x:ki(a)*.118,y:.448-er(a)*.032,z:er(a)*.105-.02})}i.bol(.13,Ve(t,-.1),{y:.4,z:-.135,sy:1.15,sz:.62}),i.bol(.08,Ve(t,-.1),{y:.3,z:-.15,sy:1.2,sz:.6})});for(let i of[-1,1])e.tussen(Je(i*.045,.425,.115),Je(i*.052,.3,.168),.007,"#fff"),e.staaf(.0095,.02,"#dfe3ea",{x:i*.052,y:.292,z:.17})},teken(e,t,i,r){di(e,t,i,r),e.fillStyle=zt(Ve(r,-.16)),e.beginPath(),e.moveTo(t/2-62,i*.94),e.lineTo(t/2-42,i*.62),e.lineTo(t/2+42,i*.62),e.lineTo(t/2+62,i*.94),e.fill(),e.strokeStyle="#fff",e.lineWidth=6;for(let a of[-1,1])e.beginPath(),e.moveTo(t/2+a*18,10),e.lineTo(t/2+a*21,i*.36),e.stroke();e.fillStyle="#fff",e.font="34px Lilita, Impact",e.textAlign="center",e.fillText("MOI",t/2,i*.56)}},smoking:{mouw:"lang",mouwKleur:()=>"#20202a",manchet:"#fff",extra(e,t){e.smelt({zacht:.006,cel:.0105,stof:"glad",laag:"glans"},i=>{for(let r of[-1,1])i.tussen(Je(r*.01,.43,.128),Je(r*.056,.43,.118),.012,t,{eind:.029});i.bol(.018,Ve(t,-.12),{y:.43,z:.134})}),e.draai([[.08,.44],[.093,.445],[.089,.485],[.08,.488]],"#fff",{})},teken(e,t,i,r){di(e,t,i,"#20202a"),e.fillStyle="#fff",e.beginPath(),e.moveTo(t/2-44,0),e.lineTo(t/2+44,0),e.lineTo(t/2,i*.72),e.fill(),e.fillStyle="#3a3a48";for(let a of[-1,1])e.beginPath(),e.moveTo(t/2+a*46,0),e.lineTo(t/2+a*74,i*.2),e.lineTo(t/2+a*3,i*.76),e.lineTo(t/2,i*.7),e.fill();e.fillStyle="#15151c";for(let a of[.3,.42,.54])e.beginPath(),e.arc(t/2,i*a,5,0,Ye),e.fill();e.fillStyle=zt(r),e.beginPath(),e.moveTo(t/2+64,i*.38),e.lineTo(t/2+92,i*.38),e.lineTo(t/2+84,i*.28),e.lineTo(t/2+76,i*.34),e.lineTo(t/2+68,i*.27),e.fill()}},glitter:{mouw:"geen",teken(e,t,i,r){di(e,t,i,zt(Ve(r,-.12)));for(let a=0;a<1500;a++){let n=a*73.13%t,s=(a*41.77+a*a%17)%i;e.fillStyle=["#fff",zt(Ve(r,.5)),zt(r),zt(Ve(r,-.35))][a%4],e.globalAlpha=.85,e.beginPath(),e.arc(n,s,3+a%3,0,Ye),e.fill()}e.globalAlpha=1}},leer:{mouw:"lang",laag:"glans",mouwKleur:()=>"#2a2226",extra(e){e.smelt({zacht:.012,cel:.019,laag:"glans"},t=>{for(let i of[-1,1])t.doos(.1,.12,.022,"#352b30",{x:i*.082,y:.41,z:.112,rz:i*.5,rx:-.4,r:.01}),t.tussen(Je(i*.1,.45,.06),Je(i*.06,.475,-.09),.026,"#352b30");t.tussen(Je(.06,.475,-.09),Je(-.06,.475,-.09),.026,"#352b30")})},teken(e,t,i,r){di(e,t,i,"#2a2226"),e.fillStyle=zt(r),e.beginPath(),e.moveTo(t/2-36,0),e.lineTo(t/2+36,0),e.lineTo(t/2+14,i),e.lineTo(t/2-22,i),e.fill(),e.strokeStyle="#c9ced6",e.lineWidth=6,e.setLineDash([5,4]),e.beginPath(),e.moveTo(t/2+37,0),e.lineTo(t/2+15,i),e.moveTo(t/2-37,0),e.lineTo(t/2-23,i),e.moveTo(t/2+62,i*.6),e.lineTo(t/2+104,i*.54),e.moveTo(t/2-62,i*.6),e.lineTo(t/2-104,i*.54),e.stroke(),e.setLineDash([])}},hawai:{mouw:"kort",extra(e,t){e.smelt({zacht:.009,cel:.017,stof:"stof"},i=>{for(let r of[-1,1])i.doos(.085,.085,.016,t,{x:r*.068,y:.438,z:.105,rz:r*.6,rx:-.55,r:.008}),i.tussen(Je(r*.095,.462,.055),Je(r*.055,.478,-.085),.018,t);i.tussen(Je(.055,.478,-.085),Je(-.055,.478,-.085),.018,t)})},teken(e,t,i,r){di(e,t,i,r);for(let a=0;a<26;a++){let n=a*97%t,s=(a*61+20)%i;if(e.save(),e.translate(n,s),e.rotate(a),a%2){e.fillStyle=["#fff","#ffe066","#ff9ecb"][a%3];for(let o=0;o<5;o++)e.rotate(Ye/5),e.beginPath(),e.ellipse(0,13,8,13,0,0,Ye),e.fill();e.fillStyle="#ffb400",e.beginPath(),e.arc(0,0,6,0,Ye),e.fill()}else{e.strokeStyle="#137a4b",e.lineWidth=6;for(let o=-2;o<=2;o++)e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(o*10,-16,o*17,-23+Math.abs(o)*6),e.stroke()}e.restore()}e.fillStyle="rgba(0,0,0,.18)",e.fillRect(t/2-2,0,4,i),e.fillStyle="#fff";for(let a of[.2,.42,.64,.86])e.beginPath(),e.arc(t/2,i*a,6,0,Ye),e.fill()}},boerenkiel:{mouw:"lang",mouwKleur:()=>"#2b4f8f",extra(e){e.smelt({zacht:.016,cel:.02,stof:"stof"},t=>{t.ring(.112,.032,ze.rood,{y:.45,rx:Si/2-.1}),t.bol(.034,"#c01f33",{y:.425,z:.14});for(let i of[-1,1])t.tussen(Je(i*.012,.415,.145),Je(i*.045,.305,.182),.017,ze.rood,{eind:.032})})},teken(e,t,i){di(e,t,i,"#2b4f8f"),e.strokeStyle="rgba(255,255,255,.22)",e.lineWidth=2;for(let r=0;r<t;r+=12)e.beginPath(),e.moveTo(r,0),e.lineTo(r,i),e.stroke();e.fillStyle="#dfe6f2";for(let r of[.35,.55,.75])e.beginPath(),e.arc(t/2,i*r,7,0,Ye),e.fill()}},groningen:{mouw:"kort",mouwKleur:()=>"#ffffff",teken(e,t,i){di(e,t,i,"#fff"),e.fillStyle="#009a44",e.fillRect(0,i*.34,t,i*.34),e.fillStyle="#fff",e.font="50px Lilita, Impact",e.textAlign="center",e.fillText("STAD",t/2,i*.585),e.fillStyle="#009a44",e.fillRect(0,i-14,t,14)}},drenthe:{mouw:"kort",mouwKleur:()=>"#d8232f",teken(e,t,i){di(e,t,i,"#fff"),e.fillStyle="#d8232f",e.fillRect(0,i*.1,t,i*.11),e.fillRect(0,i*.8,t,i*.11),e.fillStyle="#17161b",e.fillRect(t/2-24,i*.36,48,i*.38);for(let r of[-1,0,1])e.fillRect(t/2+r*19-7,i*.29,14,24);e.fillStyle="#fff",e.fillRect(t/2-7,i*.58,14,i*.16);for(let r of[-1,1])for(let[a,n]of[[48,.35],[68,.5],[48,.65]])Tr(e,t/2+r*a,i*n,12,"#d8232f")}},trainingsjas:{mouw:"lang",boord:1,streep:"#fff",extra(e,t){e.draai([[.085,.43],[.12,.43],[.122,.47],[.108,.512],[.098,.515],[.09,.5]],t,{seg:24,stof:"stof"})},teken(e,t,i,r){di(e,t,i,r),e.fillStyle="#fff",e.fillRect(0,i*.26,t,12),e.fillRect(0,i*.35,t,12),e.fillStyle=zt(r),e.fillRect(t/2-6,0,12,i),e.strokeStyle="#e8e8e8",e.lineWidth=5,e.setLineDash([5,4]),e.beginPath(),e.moveTo(t/2,0),e.lineTo(t/2,i),e.stroke(),e.setLineDash([]),e.fillStyle=zt(Ve(r,-.25)),e.fillRect(0,i-16,t,16)}},santa:{mouw:"lang",manchet:"#fff",dikManchet:1,mouwKleur:()=>ze.rood,extra(e){e.smelt({zacht:.016,cel:.021,stof:"bont"},t=>{for(let i=0;i<14;i++){let r=i*Ye/14;t.bol(.046,"#fff",{x:ki(r)*.12,y:.452-er(r)*.014,z:er(r)*.11})}})},teken(e,t,i){di(e,t,i,ze.rood),e.fillStyle="#fff",e.fillRect(t/2-17,0,34,i),e.fillRect(0,i-30,t,30),e.fillStyle="#1c1b22",e.fillRect(0,i*.62,t,36),e.fillStyle="#ffc53d",e.fillRect(t/2-28,i*.6,56,48),e.fillStyle="#1c1b22",e.fillRect(t/2-15,i*.6+12,30,24)}},badjas:{mouw:"lang",manchet:1,rok:1,extra(e,t){e.smelt({zacht:.018,cel:.021,stof:"bont"},i=>{i.ring(.113,.038,Ve(t,.25),{y:.45,rx:Si/2-.15});for(let r of[-1,1])i.tussen(Je(r*.09,.44,.09),Je(r*.045,.32,.165),.034,Ve(t,.25),{eind:.024})})},teken(e,t,i,r,a){di(e,t,i,r),e.fillStyle=a,e.beginPath(),e.moveTo(t/2-34,0),e.lineTo(t/2+34,0),e.lineTo(t/2,i*.42),e.fill(),e.strokeStyle=zt(Ve(r,.25)),e.lineWidth=24,e.beginPath(),e.moveTo(t/2+44,0),e.lineTo(t/2-14,i*.62),e.lineTo(t/2-14,i),e.moveTo(t/2-44,0),e.lineTo(t/2,i*.42),e.stroke(),e.fillStyle=zt(Ve(r,-.2)),e.fillRect(0,i*.62,t,26),e.fillRect(t/2-34,i*.62,14,84)}}};To.bloot={mouw:"geen",teken(e,t,i,r,a){di(e,t,i,a),e.fillStyle=zt(Ve(a,-.28));for(let n of[-1,1])e.beginPath(),e.arc(t/2+n*50,i*.36,8,0,Ye),e.fill();e.beginPath(),e.ellipse(t/2,i*.74,4,7,0,0,Ye),e.fill()}};To.bikini={mouw:"geen",teken(e,t,i,r,a){di(e,t,i,a),e.fillStyle=zt(r),e.fillRect(0,i*.34,t,i*.13),e.fillStyle=zt(Ve(r,.5));for(let n=0;n<22;n++)e.beginPath(),e.arc((n+.5)*t/22,i*.405,5,0,Ye),e.fill()}};var Qd={jeans:e=>({boven:"#3b62a8",onder:"#3b62a8",omslag:"#7f9fd4"}),kort:e=>({boven:e,onder:null,half:e}),rok:e=>({boven:e,onder:null,rok:e}),joggingbroek:e=>({boven:e,onder:e,streep:"#fff",omslag:Ve(e,-.2)}),net:()=>({boven:"#2c2c38",onder:"#2c2c38"}),glitter:e=>({boven:e,onder:e,laag:"glans",glitter:1}),pyjama:()=>({boven:"#c81f38",onder:"#c81f38",stippen:"#fff"}),tutu:e=>({boven:e,onder:"#ffd9ea",rok:e,tutu:1}),leer:()=>({boven:"#231d22",onder:"#231d22",laag:"glans"}),boxer:()=>({boven:"#fff",onder:null,half:"#fff",stippen:"#ff3d6a"})};function ef(e,t,i,r){let a=e.g==="v",n=e.dik||0,s=e.top==="bloot"||e.top==="bikini",o=(a?.195:.232)*(1+n*.2),l=a?.375:.395,h=(R={})=>new oe.Matrix4().compose(new oe.Vector3(R.x||0,R.y||0,R.z||0),new oe.Quaternion,new oe.Vector3(R.sx??1,R.sy??1,R.sz??1)),c=s?[[0,-.02],[.165,-.02],[.172,0]]:[[0,-.12],[a?.199:.201,-.12],[a?.199:.201,-.015]],d=a?[...c,[.19,.05],[.174,.12],[.166,.2],[.186,.3],[.18,.365],[.135,.43],[.085,.468],[0,.47]]:[...c,[.198,.05],[.2,.14],[.209,.24],[.219,.32],[.206,.39],[.146,.447],[.09,.478],[0,.48]],u=new oe.CatmullRomCurve3(d.slice(c.length-1,-1).map(([R,P])=>Je(R,P,0)),!1,"centripetal").getPoints(22).map(R=>[+R.x.toFixed(4),+R.y.toFixed(4)]),f=[ta("draai",{p:[...c.slice(0,-1),...u,d.at(-1)]},h({sx:1+n*.34,sz:.8*(1+n*.5)}))];if(t.mouw!=="geen"){let R=a?.062:.068;for(let P of[-1,1])f.push(ta("bol",{},h({x:P*o*.93,y:l+.002,sx:R,sy:R,sz:R})))}else for(let R of[-1,1])f.push(ta("bol",{},h({x:R*o*.84,y:l,sx:.055,sy:.05,sz:.05})));if(n){let R=.2*n+.05;f.push(ta("bol",{},h({y:.13,z:.075,sx:R*1.2,sy:R*.95,sz:R})))}let p=go(f,{zacht:.017,cel:.03}),_=p.n,g=Array.from(p.pos),v=Array.from(p.nor),x=[],M=s?p.idx.slice():p.idx.filter((R,P)=>{let N=P-P%3;return Math.max(p.pos[p.idx[N]*3+1],p.pos[p.idx[N+1]*3+1],p.pos[p.idx[N+2]*3+1])>.002}),y=.485;for(let R=0;R<_;R++)x.push(.5+Math.atan2(g[R*3],g[R*3+2]/.8)/Ye,Math.max(.004,g[R*3+1]/y));let b=new Map,w=R=>{let P=b.get(R);return P===void 0&&(P=g.length/3,g.push(g[R*3],g[R*3+1],g[R*3+2]),v.push(v[R*3],v[R*3+1],v[R*3+2]),x.push(x[R*2]+1,x[R*2+1]),b.set(R,P)),P};for(let R=0;R<M.length;R+=3){let P=[0,1,2].map(N=>x[M[R+N]*2]);if(Math.max(...P)-Math.min(...P)>.5)for(let N=0;N<3;N++)P[N]<.5&&(M[R+N]=w(M[R+N]))}if(!s){let R=Ed(f,.017),P=56,N=[[.045,0],[.02,0],[-.008,0],[-.034,0],[-.0415,.004],[-.0445,.013],[-.036,.03]],U=g.length/3;N.forEach(([F,H],j)=>{for(let B=0;B<=P;B++){let Q=(B/P-.5)*Ye,X=ki(Q),Y=er(Q)*.8,Me=.05,Pe=.6;for(let te=0;te<14;te++){let re=(Me+Pe)/2;R(X*re,Math.max(F,-.034),Y*re)<0?Me=re:Pe=re}let K=Me+.0016-H,k=.004,J=X*K,ie=Y*K,ae=R(J+k,F,ie)-R(J-k,F,ie),Z=R(J,F,ie+k)-R(J,F,ie-k),ve=j<4?R(J,F+k,ie)-R(J,F-k,ie):0,Be=Math.hypot(ae,ve,Z)||1,_e=[0,0,0,.12,.7,1,1][j],rt=ve/Be*(1-_e)-_e,ee=Math.hypot(ae/Be*(1-_e),rt,Z/Be*(1-_e))||1;g.push(J,F,ie),v.push(ae/Be*(1-_e)/ee,rt/ee,Z/Be*(1-_e)/ee),x.push(B/P,Math.max(.004,F/y))}});for(let F=0;F<N.length-1;F++)for(let H=0;H<P;H++){let j=U+F*(P+1)+H,B=j+P+1;M.push(j,B,j+1,j+1,B,B+1)}}let m=new oe.BufferGeometry;m.setAttribute("position",new oe.Float32BufferAttribute(g,3)),m.setAttribute("normal",new oe.Float32BufferAttribute(v,3)),m.setAttribute("uv",new oe.Float32BufferAttribute(x,2)),m.setAttribute("stof_",new oe.Float32BufferAttribute(new Float32Array(g.length/3).fill(s?1:t.laag||e.top==="glitter"?6:3),1)),m.setIndex(M);let S=br(Sr(512,256,(R,P,N)=>t.teken(R,P,N,i,r)));S.wrapS=oe.RepeatWrapping;let A=new oe.Mesh(m,new oe.MeshStandardMaterial({map:S,roughness:t.laag?.32:e.top==="glitter"?.3:.75,metalness:e.top==="glitter"?.25:0}));return A.castShadow=A.receiveShadow=!0,A}function tf(e,t,i=0){e.draai([[.17,-.052],[.198,-.055],[.207,-.045],[.208,0],[.2,.012],[.185,.012]],t,{seg:40,sx:1+i*.34,sz:.82*(1+i*.5),stof:"stof",vervorm:r=>{let a=Math.atan2(r.x,r.z),n=1+.008*ki(a*40);r.x*=n,r.z*=n}})}var Ny=[[.02,.06],[.045,.053],[.066,.022],[.0745,-.03],[.081,-.09],[.084,-.128],[.0815,-.137],[.075,-.133],[.06,-.1]];function rf(e,t,i,r,a){let n=t.mouw==="geen",s=t.mouw==="kort",o=t.laag?"gewoon":"stof";if(n||s?e.tap(.054,.05,.19,r,{y:-.095,stof:"huid"}):e.tap(.067,.058,.19,i,{y:-.095,stof:o,laag:t.laag}),s&&e.draai(Ny.slice().reverse(),i,{seg:20,stof:"stof"}),t.streep)for(let l of[-.018,.018])e.tap(.0085,.008,.19,t.streep,{x:a*.0585,y:-.095,z:l,rz:a*.045})}function af(e,t,i,r,a,n){if(!(t.mouw==="lang")){e.tap(.05,.04,.185,r,{y:-.0925,stof:"huid"});return}if(e.tap(.058,.052,.13,i,{y:-.065,stof:t.laag?"gewoon":"stof",laag:t.laag}),e.tap(.04,.038,.1,r,{y:-.14,stof:"huid"}),t.streep)for(let l of[-.018,.018])e.tap(.008,.0075,.12,t.streep,{x:n*.0505,y:-.066,z:l,rz:n*.03});let o=t.manchet?t.manchet===1?Ve(a,.25):t.manchet:Ve(i,-.16);t.dikManchet?e.smelt({zacht:.012,cel:.017,stof:"bont"},l=>{for(let h=0;h<9;h++){let c=h*Ye/9;l.bol(.032,o,{x:ki(c)*.05,y:-.15,z:er(c)*.05})}}):e.draai([[.036,-.17],[.05,-.178],[.057,-.172],[.0585,-.135],[.054,-.122],[.045,-.12]],o,{seg:18,stof:"stof"})}function ec(e,t,i,r){return e.traverse(a=>{if(!a.isMesh)return;let n=a.geometry.attributes.position.array,s=a.geometry.attributes.normal.array;for(let o=0;o<n.length;o+=3){let l=Math.max(0,Math.min(1,(n[o+1]-i)/(t-i))),h=r*l*l*(3-2*l);if(!h)continue;let c=er(h),d=ki(h),u=s[o+1],f=s[o+2];s[o+1]=u*c-f*d,s[o+2]=u*d+f*c}}),e}function nf(e,t,i){let r=Ve(t,-.045);e.smelt({zacht:.0065,cel:.0132,stof:"huid",rand:1},a=>{a.tussen(Je(0,.03,0),Je(0,0,0),.036,t,{eind:.048}),a.bol(.056,t,{y:-.004,sx:.72,sz:1.06});for(let n=0;n<4;n++){let s=(n-1.5)*.0262,o=[.036,.046,.044,.03][3-n];a.tussen(Je(i*.004,-.03,s),Je(-i*.004,-.034-o*.7,s*1.02),.0185,t,{eind:.0178}),a.tussen(Je(-i*.004,-.034-o*.7,s*1.02),Je(-i*.024,-.034-o,s),.0178,t,{eind:.0165}),a.bol(.007,r,{x:i*.033,y:-.03,z:s+.0131,sy:2.2,hol:1})}a.tussen(Je(-i*.004,.012,.034),Je(-i*.018,-.012,.068),.022,t,{eind:.0215}),a.tussen(Je(-i*.018,-.012,.068),Je(-i*.026,-.036,.074),.0215,t,{eind:.0185})})}function sf(e,t,i,r,a){let n=i.top==="bloot"||i.top==="bikini",s=i.g==="v",o=i.dik||0,l=(s?.186:.18)*(1+o*.34);if(e.smelt({zacht:.018,cel:.03,stof:t.laag?"glad":"stof",laag:t.laag},h=>{h.bol(l,t.boven,{y:t.rok?0:-.03,sy:n?.6:.48,sz:.82});for(let c of[-1,1])h.bol(.087,t.boven,{x:c*.098,y:-.035});n&&h.cil(.183,.187,.05,t.boven,{y:0,sx:1+o*.34,sz:.83*(1+o*.4),r:.012})}),t.rok&&!t.tutu&&e.draai([[.262,-.19],[.285,-.213],[.298,-.212],[.303,-.198],[.262,-.09],[.222,0],[.198,.06],[.18,.07]],t.rok,{sz:.94,seg:44,onder:Ve(t.rok,-.12),stof:"stof",vervorm:$d(9,.05,.05,-.21)}),t.tutu)for(let h=0;h<4;h++)e.draai([[.35-h*.03,-.085+h*.026],[.366-h*.03,-.08+h*.026],[.36-h*.03,-.066+h*.026],[.16,.05]],Ve(t.rok,.13*h),{ry:h*.3,seg:48,stof:"stof",vervorm:c=>{let d=Math.hypot(c.x,c.z),u=Math.atan2(c.x,c.z);c.y+=ki(u*13+h*2)*.075*Math.max(0,d-.17)}});if(r.rok&&e.draai([[.23,-.225],[.247,-.246],[.262,-.244],[.264,-.225],[.238,-.06],[.212,.06],[.19,.08]],a,{sz:.94,seg:40,onder:Ve(a,-.1),stof:"bont",vervorm:$d(7,.035,.05,-.24)}),t.stippen&&!t.rok)for(let h=0;h<8;h++){let c=h*Ye/8;e.bol(.018,t.stippen,{x:ki(c)*.184,y:-.075+h%2*.035,z:er(c)*.158,ry:c,sz:.35})}}var $d=(e,t,i,r)=>a=>{let n=Math.atan2(a.x,a.z),s=Math.max(0,Math.min(1,(i-a.y)/(i-r))),o=1+ki(n*e)*t*s;a.x*=o,a.z*=o};function of(e,t,i,r){let a=t.rok?t.tutu?t.onder:i:t.half?i:t.boven,n=a===i;if(e.tap(n?.074:.085,n?.062:.074,.215,a,{y:-.1075,laag:t.laag,stof:n?"huid":t.laag?"glad":"stof"}),t.half&&!t.rok&&e.draai([[.02,.085],[.06,.066],[.087,0],[.096,-.08],[.107,-.186],[.106,-.199],[.098,-.203],[.09,-.19],[.075,-.14]].reverse(),t.half,{seg:24,stof:"stof"}),t.streep)for(let s of[-.012,.012])e.tap(.0085,.0085,.2,t.streep,{x:r*.0755,y:-.11,z:s,rz:r*.05});if(t.stippen)for(let s=0;s<5;s++){let o=s*1.4;e.bol(.018,t.stippen,{x:ki(o)*(t.half?.099:.079),y:-.05-s*.028,z:er(o)*(t.half?.099:.079),ry:o,sz:.4})}}function lf(e,t,i,r,a){if(t.onder&&!a?(e.tap(.0745,.066,.1,t.onder,{y:-.05,laag:t.laag,stof:t.laag?"glad":"stof"}),e.draai([[.04,-.17],[.056,-.193],[.0665,-.197],[.0725,-.19],[.0715,-.16],[.067,-.1],[.068,-.05],[.06,-.03]],t.onder,{seg:22,laag:t.laag,stof:t.laag?"glad":"stof"}),e.tap(.045,.045,.08,t.tutu?t.onder:"#2b2c36",{y:-.175})):t.onder?e.tap(.0745,.06,.12,t.onder,{y:-.06,laag:t.laag,stof:t.laag?"glad":"stof"}):(e.tap(.0625,.044,.17,i,{y:-.085,stof:"huid"}),e.bol(.05,i,{y:-.055,z:-.018,sy:1.35,stof:"huid"})),t.omslag&&!a&&e.draai([[.062,-.2],[.073,-.204],[.08,-.198],[.079,-.158],[.074,-.152],[.066,-.154]],t.omslag,{seg:22,stof:"stof"}),t.streep&&!a)for(let n of[-.012,.012])e.tap(.0085,.008,.15,t.streep,{x:r*.0655,y:-.085,z:n});if(t.stippen&&t.onder)for(let n=0;n<4;n++){let s=n*1.7;e.bol(.016,t.stippen,{x:ki(s)*.0695,y:-.03-n*.034,z:er(s)*.0695,ry:s,sz:.4})}}var Zh=null;function Ln(e,t,i,r={}){if(!Zh){let n=new oe.Shape,s=new oe.CatmullRomCurve3([[0,.172],[.045,.158],[.062,.115],[.056,.05],[.047,0],[.045,-.045],[.026,-.072],[0,-.078],[-.026,-.072],[-.045,-.045],[-.047,0],[-.056,.05],[-.062,.115],[-.045,.158]].map(([o,l])=>new oe.Vector3(o,-l,0)),!0);n.setFromPoints(s.getPoints(22).map(o=>new oe.Vector2(o.x,o.y))),Zh=n}let a=Math.min(.006,i*.3);e.vorm(Zh,i-2*a,t,{rx:-Si/2,r:a,...r})}var bo=(e,t,i={})=>{let r=i.neus??1,a=i.y??0;e.bol(.056,t,{y:a+.052,z:.104*r+.004,sx:1,sy:.72,sz:1.08}),e.tussen(Je(0,a+.066,.075),Je(0,a+.092,.012),.045,t,{eind:.052}),e.bol(.052,t,{y:a+.056,z:-.026,sx:.96,sy:1})},hf=new Set(["laarzen","cowboy"]);function cf(e,t,i,r,a,n=!1){let o=(l,h)=>e.smelt({zacht:.012,cel:.021,...l},h);switch(t){case"klompen":o({laag:"glans",stof:"hout"},l=>{l.bol(.075,"#f2c14e",{y:-.265+.045,z:.075,sx:.88,sy:.7,sz:1.35}),l.bol(.068,"#f2c14e",{y:-.265+.045,z:-.02,sx:.92,sy:.78}),l.tussen(Je(0,-.265+.05,.13),Je(0,-.265+.092,.192),.036,"#f2c14e",{eind:.012}),l.bol(.055,"#c9973a",{y:-.265+.105,z:-.012,sx:.95,sz:1.25,hol:1})}),n||e.tap(.05,.045,.05,"#e9e4da",{y:-.265+.09,stof:"stof"});for(let[l,h]of[[0,.108],[-.02,.09],[.02,.09]])e.bol(.012,ze.rood,{x:l,y:-.265+.094,z:h,sy:.4,rx:.35});e.bol(.009,"#fff",{y:-.265+.095,z:.094,sy:.5});break;case"cowboy":o({stof:"glad"},l=>{l.bol(.05,"#8a4b22",{y:-.265+.052,z:.095,sy:.72,sz:1.35}),l.tussen(Je(0,-.265+.045,.13),Je(0,-.265+.04,.178),.034,"#8a4b22",{eind:.018}),l.tussen(Je(0,-.265+.075,.06),Je(0,-.265+.12,0),.046,"#8a4b22",{eind:.056}),l.bol(.05,"#8a4b22",{y:-.265+.075,z:-.025}),l.cil(.084,.064,.12,"#8a4b22",{y:-.265+.175,r:.012}),l.bol(.03,"#5a2f14",{y:-.265+.25,z:.075,sx:.9,hol:1}),l.bol(.03,"#5a2f14",{y:-.265+.25,z:-.075,sx:.9,hol:1})}),Ln(e,"#4d2712",.014,{y:-.265+.021,sx:.9}),e.doos(.07,.03,.06,"#3a1d0e",{y:-.265+.014,z:-.045,r:.008});for(let l of[-1,1])e.ring(.034,.0045,"#d9a05a",{x:l*.0735,y:-.265+.165,ry:Si/2,sy:1.5});e.ring(.0765,.007,ze.goud,{y:-.265+.205,rx:Si/2,laag:"metaal"});break;case"laarzen":o({laag:"glans",stof:"glad",cel:.022},l=>{bo(l,"#1f7a48",{y:-.265+.004}),l.cil(.078,.063,.17,"#1f7a48",{y:-.265+.155,r:.012})}),e.ring(.0755,.008,"#2c9a5c",{y:-.265+.232,rx:Si/2,laag:"glans"}),Ln(e,"#f2e3b0",.024,{y:-.265+.013,sx:1.04,sz:1});break;case"hakken":o({laag:"glans",stof:"glad",cel:.013,zacht:.008},l=>{l.tussen(Je(0,-.265+.028,.135),Je(0,-.265+.032,.095),.026,ze.rood,{eind:.037}),l.tussen(Je(0,-.265+.032,.095),Je(0,-.265+.085,-.02),.036,ze.rood,{eind:.036}),l.bol(.04,ze.rood,{y:-.265+.098,z:-.034,sy:1.05}),l.tussen(Je(0,-.265+.075,-.05),Je(0,-.265+.012,-.056),.022,ze.rood,{eind:.0125}),l.bol(.042,ze.rood,{y:-.265+.118,z:.024,sz:1.35,hol:1})}),e.van("huid",()=>{e.tap(.044,.036,.05,r,{y:-.265+.12,z:-.012}),e.tussen(Je(0,-.265+.1,0),Je(0,-.265+.055,.07),.032,r,{seg:12})});break;case"net":o({laag:"glans",stof:"glad"},l=>bo(l,"#1c1b22",{y:-.265+.006})),e.ring(.05,.005,"#33323c",{y:-.265+.062,z:.098,rx:-.1,boog:Si,laag:"glans"}),Ln(e,"#3a2a22",.018,{y:-.265+.012}),e.doos(.082,.02,.066,"#241812",{y:-.265+.012,z:-.038,r:.006});for(let l=0;l<3;l++)e.tap(.0045,.0045,.03,"#0d0d12",{y:-.265+.112+l*.008,z:.066-l*.017,rz:Si/2});break;case"sloffen":o({stof:"bont",zacht:.014,cel:.02},l=>{l.bol(.078,"#fdf3f7",{y:-.265+.055,z:.082,sx:.98,sy:.84,sz:1.1}),l.bol(.072,"#fdf3f7",{y:-.265+.05,z:-.01,sy:.85});for(let h of[-1,1])l.tussen(Je(h*.03,-.265+.11,.06),Je(h*.045,-.265+.19,.03),.022,"#fdf3f7",{eind:.024}),l.bol(.022,"#fdf3f7",{x:h*.027,y:-.265+.045,z:.156});l.bol(.048,"#f3dfe8",{y:-.265+.115,z:-.015,hol:1})});for(let l of[-1,1])e.bol(.011,"#ffb9d0",{x:l*.041,y:-.265+.165,z:.058,sy:2.6,sz:.5,rz:-l*.18}),e.bol(.0115,"#222",{x:l*.034,y:-.265+.084,z:.149,laag:"glans"});e.bol(.013,"#ff7aa8",{y:-.265+.062,z:.176,laag:"glans"});break;case"schaatsen":o({stof:"glad"},l=>{bo(l,"#f4f6fa",{y:-.265+.03,neus:.92}),l.cil(.07,.057,.1,"#f4f6fa",{y:-.265+.165,r:.012})}),e.vorm(Uy(),.009,"#c5cede",{y:-.265+.002,ry:-Si/2,r:.002,laag:"metaal"}),e.ring(.07,.015,ze.rood,{y:-.265+.212,rx:Si/2,stof:"bont"});for(let l=0;l<4;l++)e.tap(.0045,.0045,.042,"#d2dae6",{y:-.265+.122+l*.02,z:.078-l*.011-(l>1?.004:0),rz:Si/2});break;case"bloot":o({stof:"huid",zacht:.008,cel:.0145},l=>{l.bol(.046,r,{y:-.265+.034,z:.085,sx:1.05,sy:.62,sz:1.2}),l.tussen(Je(0,-.265+.045,.06),Je(0,-.265+.075,0),.034,r,{eind:.042}),l.bol(.042,r,{y:-.265+.042,z:-.028});for(let h=0;h<5;h++)l.bol(h?.0155-h*9e-4:.021,r,{x:-a*(.032-h*.0185),y:-.265+.024,z:.147-h*h*.0026-(h?0:.002),sz:1.25})});break;default:{o({zacht:.011},l=>{bo(l,i,{y:-.265+.014}),l.cil(.055,.055,.05,i,{y:-.265+.112,z:-.008,r:.012}),l.bol(.042,i,{y:-.265+.158,z:-.008,hol:1})}),o({zacht:.008},l=>{l.bol(.056,"#fff",{y:-.265+.066,z:.108,sx:1,sy:.72,sz:1.08,stil:1}),l.bol(.05,"#ffffff",{y:-.265+.045,z:.122,sx:1.08,sy:.62,sz:.96})}),Ln(e,"#ffffff",.034,{y:-.265+.018,sx:1.06,sy:1.03}),Ln(e,Ve(i,-.25),.008,{y:-.265+.0045,sx:1.05,sy:1.02}),e.smelt({zacht:.006,cel:.014},l=>l.tussen(Je(0,-.265+.108,.078),Je(0,-.265+.158,.03),.026,Ve(i,.18),{sx:1.1,eind:.03}));for(let l=0;l<4;l++)e.tap(.0052,.0052,.05,"#fff",{y:-.265+.115+l*.0125,z:.096-l*.0155,rz:Si/2});for(let l of[-1,1])e.vorm(Dy(),.004,"#fff",{x:l*.0555,y:-.265+.062,z:.03,ry:l*Si/2,r:.0015})}}}var $h=null,Qh=null,Uy=()=>{if(!$h){let e=new oe.Shape;e.moveTo(-.1,.034),e.lineTo(-.1,0),e.lineTo(.17,0),e.quadraticCurveTo(.2,.004,.2,.03),e.lineTo(.188,.03),e.quadraticCurveTo(.184,.013,.16,.013),e.lineTo(.13,.013),e.lineTo(.12,.034),e.lineTo(.08,.034),e.lineTo(.07,.013),e.lineTo(-.03,.013),e.lineTo(-.04,.034),e.closePath(),$h=e}return $h},Dy=()=>{if(!Qh){let e=new oe.Shape;e.moveTo(-.05,.004),e.quadraticCurveTo(-.01,.018,.034,-.01),e.lineTo(.043,0),e.quadraticCurveTo(-.005,.034,-.05,.02),e.closePath(),Qh=e}return Qh};var Er=Math.sin,Dn=Math.cos,Oy=new oe.Vector3(0,1,0),uf=new oe.Vector3(0,-1,0),zy=new Set(["zit","stuur","roei","hengel","lig","duim"]),wo=class{constructor(){this.x=this.z=this.vx=this.vz=0,this.ax=this.az=0,this.k=this.kv=0,this.ux=this.uy=this.uz=0,this.p=null,this.maai=0,this.pitch=this.roll=0}stoot(t,i,r=3){this.vx+=t*r,this.vz+=i*r}update(t,i,r){let a=t.obj.position,n=t.obj.scale.x||1;if(!this.p){this.p=a.clone();return}if(!(i>0)){this.p.copy(a);return}let s=(a.x-this.p.x)/i/n,o=(a.y-this.p.y)/i/n,l=(a.z-this.p.z)/i/n;this.p.copy(a),(Math.abs(s)+Math.abs(l)>45||Math.abs(o)>45)&&(s=this.ux,o=0,l=this.uz);let h=Math.min(i,.05),c=1-Math.exp(-h*26),d=(s-this.ux)*c,u=(l-this.uz)*c,f=this.uy<-2.6&&o>this.uy*.35?-this.uy:0;this.ux+=d,this.uz+=u,this.uy=o,f&&(this.kv+=Math.min(3.4,f*.3));let p=zy.has(t.pose)?0:t.emoteNu?.25:1,_=1-Math.exp(-h*7);this.ax+=(d/h-this.ax)*_,this.az+=(u/h-this.az)*_;let g=Pt(this.ax*.01+this.ux*.03,-.3,.3),v=Pt(this.az*.01+this.uz*.03,-.3,.3),x=7.6,M=2*.25*x;this.vx-=d*.85,this.vz-=u*.85,this.vx+=(-(this.x-g)*x*x-this.vx*M)*h,this.vz+=(-(this.z-v)*x*x-this.vz*M)*h,this.x+=this.vx*h,this.z+=this.vz*h;let y=Math.hypot(this.x,this.z);y>.72&&(this.x*=.72/y,this.z*=.72/y),this.kv+=(-this.k*260-this.kv*15)*h,this.k=Pt(this.k+this.kv*h,-.05,.2);let b=t.obj.rotation.y,w=(this.x*Dn(b)-this.z*Er(b))*p,m=(this.x*Er(b)+this.z*Dn(b))*p;this.pitch=m*.42,this.roll=-w*.42;let S=(U,F,H,j)=>{let B=r[U]||[0,0,0];r[U]=[B[0]+F,B[1]+H,B[2]+j]};S("romp",m*.62,0,-w*.62),S("hoofd",-m*.55,0,w*.55);let A=Pt((Math.min(y,.72)-.17)*2.6,0,1)*p;this.maai+=(A-this.maai)*(1-Math.exp(-h*(A>this.maai?22:5)));let R=this.maai,P=t.t*19;R>.25&&(r.hard=1),R>.02&&(S("aL",Dn(P)*R*.8-R*.3,0,R*(1.25+Er(P)*.5)),S("aR",Dn(P+2.4)*R*.8-R*.3,0,-R*(1.25+Er(P+2.4)*.5)),S("bL",-Er(P*.7)*R*.45,0,R*.16),S("bR",Er(P*.7)*R*.45,0,-R*.16),S("kL",R*.35,0,0),S("kR",R*.35,0,0));let N=Math.max(0,this.k)*(p?1:0);if(N>.003){let U=Math.acos(1-Math.min(.2,N)/.42);r.y-=N,S("bL",-U,0,.05),S("bR",-U,0,-.05),S("kL",U*2,0,0),S("kR",U*2,0,0),S("aL",0,0,N*2.4),S("aR",0,0,-N*2.4)}}leeg(){this.x=this.z=this.vx=this.vz=this.k=this.kv=this.ax=this.az=this.ux=this.uy=this.uz=0,this.p=null}},[Yt,zr,tr,sa,oa,tc,ic,Fn,Bn,Ro,Ao,On,zn,kn,Co]=Array.from({length:15},(e,t)=>t),df=[.17,.15,.35,.07,.07,.055,.055,.075,.075,.09,.09,.075,.075,.09,.09],ff=[.5,.6,.75,.7,.7,1.2,1.2,1.5,1.5,.7,.7,1.1,1.1,1.35,1.35],ka=[Yt,zr,sa,oa,Ro,Ao],Fy=[[On,zn,.13],[kn,Co,.17],[Fn,Yt,.23],[Bn,Yt,.23],[Fn,tr,.4],[Bn,tr,.4],[tc,Yt,.22],[ic,Yt,.22],[On,tr,.45],[zn,tr,.45],[kn,Yt,.22],[Co,Yt,.22],[On,zr,.24],[zn,zr,.24]],wt=new oe.Vector3,ra=new oe.Vector3,In=new oe.Vector3,Nn=new oe.Vector3,Ha=new oe.Vector3,aa=new oe.Quaternion,na=new oe.Quaternion,pf=new oe.Quaternion,Un=new oe.Matrix4,Ga=new oe.Vector3,mf=[["aL","eL",sa,tc,Fn],["aR","eR",oa,ic,Bn],["bL","kL",Ro,On,kn],["bR","kR",Ao,zn,Co]],gf=["lijf","romp","hoofd","aL","aR","eL","eR","bL","bR","kL","kR"],Eo=1/90,By=.6;var Po=class{constructor(t,i={}){this.pop=t,this.o={vx:0,vy:3,vz:0,draai:5,duur:.8,glad:.1,...i},this.t=0,this.rest=0,this.fase="los";let r=t.g,a=t.obj,n=this.s=a.scale.x||1;this.grond=i.val?-1e6:i.grond??a.position.y,this.r=Math.random()*6,a.updateWorldMatrix(!0,!0),Un.copy(a.parent?a.parent.matrixWorld:Un.identity()).invert();let s=(x,M,y,b)=>new oe.Vector3(M,y,b).applyMatrix4(x.matrixWorld).applyMatrix4(Un);this.p=[s(r.lijf,0,0,0),s(r.hoofd,0,0,0),s(r.hoofd,0,.36,0),s(r.aL,0,0,0),s(r.aR,0,0,0),s(r.eL,0,0,0),s(r.eR,0,0,0),s(r.hL,0,0,0),s(r.hR,0,0,0),s(r.bL,0,0,0),s(r.bR,0,0,0),s(r.kL,0,0,0),s(r.kR,0,0,0),s(r.kL,0,-.21,0),s(r.kR,0,-.21,0)];let o=(x,M)=>x.distanceTo(M)*n,l={[Yt]:wt.clone().set(0,0,0),[zr]:r.hoofd.position.clone(),[sa]:r.aL.position.clone(),[oa]:r.aR.position.clone(),[Ro]:r.bL.position.clone(),[Ao]:r.bR.position.clone()};this.stok=[];for(let x=0;x<ka.length;x++)for(let M=x+1;M<ka.length;M++)this.stok.push([ka[x],ka[M],o(l[ka[x]],l[ka[M]]),1]);let h=l[zr].clone();h.y+=.36,this.stok.push([zr,tr,.36*n,1],[tr,sa,o(h,l[sa]),.22],[tr,oa,o(h,l[oa]),.22],[tr,Yt,h.y*n,.12]);for(let[,x,M,y,b]of mf)this.stok.push([M,y,r[x].position.length()*n,1],[y,b,(b===Fn||b===Bn?.2:.21)*n,1]);let{vx:c,vy:d,vz:u,draai:f}=this.o,p=Math.hypot(c,u)||1,_=i.onder?-1:1,g=u/p*f*_,v=-c/p*f*_;this.q=this.p.map(x=>(wt.copy(x).sub(this.p[Yt]).divideScalar(n),x.clone().sub(ra.set(c-v*wt.y,d+v*wt.x-g*wt.z,u+g*wt.y).multiplyScalar(Eo)))),this.volg=a.position.clone(),this.kijk=new oe.Vector3(c/p,0,u/p),this.bewaar=null}land(t,i){this.o.val=!1,this.grond=t,this.o.duur=this.t+i}sta(){if(this.fase==="los"){this.fase="op",this.t=0;let t=this.pop.g;this.bewaar={p:t.wortel.position.clone(),q:t.wortel.quaternion.clone(),g:gf.map(i=>t[i].quaternion.clone())}}}na(t){this.t+=t;let i=this.pop.g;if(this.fase==="op"){let r=Pt(this.t/By,0,1),a=r*r*(3-2*r),n=this.bewaar;return i.wortel.position.lerpVectors(n.p,wt.copy(i.wortel.position),a),i.wortel.quaternion.slerpQuaternions(n.q,aa.copy(i.wortel.quaternion),a),gf.forEach((s,o)=>{i[s].quaternion.slerpQuaternions(n.g[o],aa.copy(i[s].quaternion),Math.min(1,a*1.25))}),r<1}for(this.rest=Math.min(.12,this.rest+t);this.rest>=Eo;)this.rest-=Eo,this.reken(Eo);return this.meeloop(t),Number.isFinite(this.p[Yt].x+this.p[tr].y+this.p[kn].z)?(this.zet(Pt(this.t/.09,.35,1)),!this.o.val&&this.t>this.o.duur&&this.sta(),!0):!1}as(){let t=this.p;Nn.copy(t[zr]).sub(t[Yt]).normalize(),In.copy(t[sa]).sub(t[oa]),Ha.crossVectors(In,Nn).normalize(),In.crossVectors(Nn,Ha)}reken(t){let{p:i,q:r,s:a,o:n}=this,s=23*a*t*t,o=this.grond,l=i[Yt].y-o>.62*a;this.hoog=l;for(let f=0;f<15;f++){wt.copy(i[f]).sub(r[f]).multiplyScalar(l?.999:.994);let p=wt.length(),_=26*a*t;p>_&&wt.multiplyScalar(_/p),r[f].copy(i[f]),i[f].add(wt),i[f].y-=s}this.as();let h=this.t*15+this.r,c=this.t-(this.landT??this.t),d=(l?95:70*Math.exp(-c*3.2)+9)*t*t,u=(f,p,_,g,v,x)=>{Ga.copy(i[p]).addScaledVector(In,_*a).addScaledVector(Nn,g*a).addScaledVector(Ha,v*a).sub(i[f]),i[f].addScaledVector(Ga,Math.min(.5,x))};l||(this.landT??=this.t);for(let[f,p,_,g,v,x,M,y]of[[1,sa,Fn,tc,Ro,On,kn,0],[-1,oa,Bn,ic,Ao,zn,Co,2.6]])l?(u(_,p,f*(.3+.08*Er(h+y)),.12+.24*Er(h+y),.2*Dn(h+y)+.08,d),u(M,v,f*.12,-.32,.24*Er(h*.8+y),d),i[_].y-o<1.3*a&&i[_].addScaledVector(this.kijk,.16*a*d)):(u(_,p,f*.32,.05+f*.06,.05,d),u(M,v,f*.12,-.4,.02,d)),Ga.copy(i[v]).add(i[M]).multiplyScalar(.5).addScaledVector(Ha,.1*a).sub(i[x]),i[x].addScaledVector(Ga,.05),Ga.copy(i[p]).add(i[_]).multiplyScalar(.5).addScaledVector(Ha,-.06*a).sub(i[g]),i[g].addScaledVector(Ga,.03);for(let f=0;f<5;f++){for(let[p,_,g,v]of this.stok){wt.copy(i[_]).sub(i[p]);let x=wt.length()||1e-4,M=ff[p],y=ff[_];wt.multiplyScalar((x-g)/x/(M+y)*v),i[p].addScaledVector(wt,M),i[_].addScaledVector(wt,-y)}for(let[p,_,g]of Fy){wt.copy(i[_]).sub(i[p]);let v=wt.length()||1e-4,x=g*a;v<x&&(wt.multiplyScalar((v-x)/v*.5),i[p].add(wt),i[_].sub(wt))}for(let p=0;p<15;p++){let _=o+df[p]*a;if(i[p].y<_){if(!f){let g=i[p].y-r[p].y;g<-.022*a?(this.o.plof?.(-g/t),r[p].y=_+g*.34):r[p].y=_,r[p].x+=(i[p].x-r[p].x)*n.glad,r[p].z+=(i[p].z-r[p].z)*n.glad}i[p].y=_}n.ruimte&&n.ruimte(i[p],df[p]*a)}}}meeloop(t){let i=this.pop.obj.position,{p:r,q:a}=this,n=i.x-this.volg.x,s=i.y-this.volg.y,o=i.z-this.volg.z,l=Math.hypot(n,o)>2.5*this.s;if(this.volg.copy(i),l)for(let f=0;f<15;f++)r[f].x+=n,r[f].z+=o,a[f].x+=n,a[f].z+=o;let h=1-Math.exp(-t*(this.o.val?12:5.5)),c=(i.x-r[Yt].x)*h,d=(i.z-r[Yt].z)*h,u=this.o.val?(i.y+.55*this.s-r[Yt].y)*h:0;for(let f=0;f<15;f++)r[f].x+=c,r[f].y+=u,r[f].z+=d,a[f].x+=c,a[f].y+=u,a[f].z+=d}zet(t){let{p:i,s:r}=this,a=this.pop.g,n=this.pop.obj;this.as(),Un.makeBasis(In,Nn,Ha),aa.setFromRotationMatrix(Un),pf.copy(n.quaternion).invert().multiply(aa),a.wortel.quaternion.slerp(pf,t),wt.copy(i[Yt]).sub(n.position).applyQuaternion(na.copy(n.quaternion).invert()).divideScalar(r),ra.set(0,a.lijf.position.y,0).applyQuaternion(a.wortel.quaternion),this.pop._vx=ra.x,this.pop._vz=ra.z,a.wortel.position.lerp(wt.sub(ra),t);let s=na.identity();a.lijf.quaternion.slerp(s,t),a.romp.quaternion.slerp(s,t);let o=aa.clone(),l=o.clone().invert();wt.copy(i[tr]).sub(i[zr]).normalize().applyQuaternion(l),a.hoofd.quaternion.slerp(na.setFromUnitVectors(Oy,wt),t);for(let[h,c,d,u,f]of mf)wt.copy(i[u]).sub(i[d]).normalize().applyQuaternion(l),na.setFromUnitVectors(uf,wt),a[h].quaternion.slerp(na,t),aa.copy(o).multiply(na).invert(),ra.copy(i[f]).sub(i[u]).normalize().applyQuaternion(aa),a[c].quaternion.slerp(na.setFromUnitVectors(uf,ra),t)}};var Lo=null;function ky(){return Lo||(Lo=new oe.SphereGeometry(Ci*1.012,26,22,Math.PI/2-1,2,.72,1.72),Lo.userData.gedeeld=!0),Lo}var ye=Math.sin,vi=Math.cos,Xt=Math.PI,ir=e=>e*2,Hy=e=>{let t=e%1;return t<.35?t/.35:1},rc={zwaai(e,t){e.aR=[0,0,-2.6+ye(t*9)*.35],e.eR=[0,0,-.2+ye(t*9)*.3],e.hoofd=[0,0,ye(t*4.5)*.12],e.romp=[0,0,ye(t*4.5)*.06],e.y=Math.abs(ye(t*4.5))*.03},juich(e,t){let i=Math.abs(ye(t*6.3));e.y=i*.26,e.aL=[0,0,2.7-i*.3],e.aR=[0,0,-2.7+i*.3],e.kL=[i*.9,0,0],e.kR=[i*.9,0,0],e.bL=[-i*.4,0,0],e.bR=[-i*.4,0,0],e.hoofd=[-.25,0,ye(t*6)*.1]},stuiter(e,t){let i=ir(t)*1.15,r=ye(i*Xt),a=Math.abs(ye(i*Xt));e.y=a*.12,e.bL=[0,0,Math.max(0,r)*.75],e.bR=[0,0,-Math.max(0,-r)*.75],e.kL=[.15,0,0],e.kR=[.15,0,0],e.aL=[-1.1-r*.7,0,.35],e.aR=[-1.1+r*.7,0,-.35],e.eL=[-1.5,0,0],e.eR=[-1.5,0,0],e.romp=[.08,0,-r*.16],e.hoofd=[ye(i*Xt*2)*.12,0,r*.12]},heupen(e,t){let i=ir(t),r=ye(i*Xt);e.lijf=[0,r*.25,r*.2],e.x=-r*.09,e.romp=[0,-r*.3,-r*.34],e.hoofd=[0,r*.12,r*.18],e.aL=[.1,0,.75+r*.18],e.eL=[0,0,-1.7],e.aR=[-.3,0,-2.5-r*.3],e.eR=[0,0,.5+ye(i*Xt*2)*.35],e.bL=[0,0,.12-r*.18],e.bR=[0,0,-.12-r*.18],e.kL=[Math.max(0,r)*.4,0,0],e.kR=[Math.max(0,-r)*.4,0,0]},robot(e,t){let i=Math.floor(ir(t))%8,r=[[0,1.5,-1.5,-.4],[.5,1.5,0,-.4],[.5,0,-1.5,.4],[-.5,.4,-1.5,.4],[-.5,1.5,-1.5,0],[0,2.4,-.3,.35],[0,.3,-2.4,-.35],[.4,1.5,-1.5,0]][i],a=ye(t*60)*.012;e.romp=[0,r[0],a],e.hoofd=[a,-r[0]+r[3],0],e.aL=[0,0,r[1]],e.aR=[0,0,r[2]],e.eL=[i%2?-1.55:0,0,i%2?0:1.5],e.eR=[i%2?0:-1.55,0,i%2?-1.5:0],e.y=i%2?-.05:0,e.kL=[i%2?.4:0,0,0],e.bL=[i%2?-.35:0,0,0],e.kR=e.kL,e.bR=e.bL,e.hard=1},lasso(e,t){let i=ir(t);e.aR=[ye(i*Ye)*.35,0,-2.75+vi(i*Ye)*.35],e.eR=[ye(i*Ye)*.4,0,vi(i*Ye)*.4],e.aL=[.1,0,.8],e.eL=[0,0,-1.75];let r=i*Xt;e.y=Math.abs(ye(r))*.13,e.bL=[-Math.max(0,ye(r))*.9,0,.12],e.kL=[Math.max(0,ye(r))*1.1,0,0],e.bR=[-Math.max(0,-ye(r))*.9,0,-.12],e.kR=[Math.max(0,-ye(r))*1.1,0,0],e.ry=t*1.2,e.hoofd=[-.1,0,ye(r)*.12]},trekker(e,t){let i=ir(t),r=ye(i*Xt*.5);e.y=-.13+Math.abs(ye(t*15))*.03,e.bL=[-.75,0,.3],e.bR=[-.75,0,-.3],e.kL=[1,0,0],e.kR=[1,0,0],e.aL=[-1.2-r*.3,0,.12],e.aR=[-1.2+r*.3,0,-.12],e.eL=[-.5,0,0],e.eR=[-.5,0,0],Math.floor(i)%8>=6&&(e.aR=[0,0,-2.7],e.eR=[0,0,ye(i*Xt)*.5]),e.romp=[.12,0,r*.14],e.hoofd=[ye(t*15)*.04,r*.3,0]},molen(e,t){let i=ir(t)*Xt*.9;e.aL=[-i,0,.25],e.aR=[-i+Xt,0,-.25],e.y=Math.abs(ye(i))*.06,e.romp=[.05,ye(i)*.35,0],e.hoofd=[0,-ye(i)*.25,0],e.bL=[ye(i)*.3,0,.08],e.bR=[-ye(i)*.3,0,-.08],e.kL=[.2,0,0],e.kR=[.2,0,0],e.hard=1},schaats(e,t){let i=ir(t)*Xt*.6,r=ye(i);e.x=r*.2,e.y=-.12,e.romp=[.75,r*.2,0],e.hoofd=[-.55,0,0],e.bL=[Math.max(0,-r)*.5-.5,0,Math.max(0,-r)*.75],e.bR=[Math.max(0,r)*.5-.5,0,-Math.max(0,r)*.75],e.kL=[.7-Math.max(0,-r)*.5,0,0],e.kR=[.7-Math.max(0,r)*.5,0,0],e.aL=[-r*1.2+.4,0,.2],e.aR=[r*1.2+.4,0,-.2]},telefoondans(e,t){let i=ir(t)*1.1,r=Math.floor(i)%8,a=Hy(i),n=ye(i*Xt);if(e.y=-.03+Math.abs(n)*.04,e.lijf=[0,0,n*.12],e.kL=[.25,0,0],e.kR=[.25,0,0],e.bL=[-.12,0,.12],e.bR=[-.12,0,-.12],r<2){let s=r?1:-1;e.aL=[-1.45,0,.2+s*.55*a],e.aR=[-1.45,0,-.2+s*.55*a],e.eL=[-.4,0,0],e.eR=[-.4,0,0],e.romp=[0,s*.25,0]}else if(r<4)e.aL=[-.9,0,.6],e.aR=[-.9,0,-.6],e.eL=[-1.9,0,-.5],e.eR=[-1.9,0,.5],e.romp=[r===3?.18:-.06,0,0];else if(r<6){let s=r===4;e.aL=s?[0,0,2.6]:[0,0,.6],e.aR=s?[0,0,-.6]:[0,0,-2.6],e.eL=s?[0,0,0]:[0,0,-1.7],e.eR=s?[0,0,1.7]:[0,0,0],e.romp=[0,0,s?-.18:.18]}else{let s=ye(i*Ye)*.35;e.aL=[-.5,0,.9],e.aR=[-.5,0,-.9],e.eL=[-1.3+s,0,0],e.eR=[-1.3-s,0,0],r===7&&(e.ry=a*Ye)}e.hoofd=[ye(i*Ye)*.08,0,-n*.15]},schouders(e,t){let i=ir(t),r=ye(i*Xt);e.romp=[0,0,r*.13],e.aL=[.15,0,.35+Math.max(0,r)*.45],e.aR=[.15,0,-.35-Math.max(0,-r)*.45],e.eL=[-.7,0,-.5],e.eR=[-.7,0,.5],e.x=r*.05,e.y=-.02-Math.abs(vi(i*Xt))*.03,e.kL=[.18+Math.max(0,r)*.2,0,0],e.kR=[.18+Math.max(0,-r)*.2,0,0],e.bL=[-.1,0,.1],e.bR=[-.1,0,-.1],e.hoofd=[.05,r*.25,-r*.1]},schlager(e,t){let i=ir(t)*.75,r=ye(i*Xt);e.aL=[-2.55,0,-.28+r*.42],e.aR=[-2.55,0,.28+r*.42],e.eL=[-.25,0,0],e.eR=[-.25,0,0],e.romp=[0,0,r*.2],e.lijf=[0,0,-r*.06],e.x=-r*.12,e.hoofd=[-.12,0,r*.15],e.y=Math.abs(vi(i*Xt))*.05,e.bL=[0,0,.12],e.bR=[0,0,-.12]}},Gy={stuiter:.5/1.15,telefoondans:.5/1.1,molen:.5/.9},Hi={staan(e,t){let i=ye(t*2.2);e.adem=i,e.aL=[.04,0,.17+i*.02],e.aR=[.04,0,-.17-i*.02],e.eL=[-.18,0,0],e.eR=[-.18,0,0],e.hoofd=[0,ye(t*.7)*.16,ye(t*.9)*.03]},lopen(e,t,i){let r=Pt(i.snelheid,.3,2.2),a=i.stap,n=ye(a),s=Pt(r,.4,1.3);e.y=Math.abs(vi(a))*.055*s-.02,e.bL=[-n*.85*s,0,0],e.bR=[n*.85*s,0,0],e.kL=[Math.max(0,vi(a))*1*s+.1,0,0],e.kR=[Math.max(0,-vi(a))*1*s+.1,0,0],e.aL=[n*.85*s,0,.16],e.aR=[-n*.85*s,0,-.16],e.eL=[-.55*s,0,0],e.eR=[-.55*s,0,0],e.romp=[.09*s,n*.1,0],e.hoofd=[-.05,-n*.08,0]},spring(e){e.aL=[-.3,0,2.5],e.aR=[-.3,0,-2.5],e.bL=[-.75,0,0],e.kL=[1.2,0,0],e.bR=[.15,0,0],e.kR=[.55,0,0],e.hoofd=[-.3,0,0]},hurk(e){e.bL=[-.95,0,.1],e.bR=[-.95,0,-.1],e.kL=[1.5,0,0],e.kR=[1.5,0,0],e.romp=[.3,0,0],e.aL=[.7,0,.2],e.aR=[.7,0,-.2],e.hoofd=[-.3,0,0]},juich:rc.juich,hang(e,t,i){let r=i.zwaai||0;e.aL=[-1.75,0,-.12],e.aR=[-1.95,0,.12],e.eL=[-.45,0,-.25],e.eR=[-.35,0,.25],e.bL=[r*.95-.55,0,.04],e.bR=[r*.75-.7,0,-.04],e.kL=[.3+Math.max(0,r)*.7,0,0],e.kR=[.5+Math.max(0,r)*.7,0,0],e.romp=[r*.22,0,0],e.hoofd=[-.15-r*.2,0,0]},fladder(e,t,i){let r=i.wapper??.3,a=ye(t*(r>.5?34:13));e.aL=[-.25,0,1.55+a*(.35+r*.6)],e.aR=[-.25,0,-1.55-a*(.35+r*.6)],e.bL=[.35+ye(t*9)*.25,0,.14],e.bR=[.35-ye(t*9)*.25,0,-.14],e.kL=[.35,0,0],e.kR=[.35,0,0],e.hoofd=[-.55,0,0],e.hard=r>.5?1:0},zweefski(e,t){e.romp=[.28,0,0],e.hoofd=[-.5,0,0],e.aL=[.55,0,.32+ye(t*11)*.05],e.aR=[.55,0,-.32-ye(t*11+1)*.05],e.bL=[.12,0,.12],e.bR=[.12,0,-.12]},balen(e,t){e.romp=[.35,0,0],e.hoofd=[.4,ye(t*3)*.22,0],e.aL=[-.1,0,.06],e.aR=[-.1,0,-.06],e.y=-.03},lig(e,t){let i=ye(t*1.6);e.aL=[-2.7,0,.55],e.eL=[0,0,-1.9],e.aR=[.1,0,-.3],e.bL=[0,0,.12],e.bR=[0,0,-.12],e.romp=[i*.02,0,0],e.hoofd=[.12,ye(t*.5)*.2,0]},duim(e,t){e.aL=[-1.25,0,.35],e.eL=[-.5,0,0],e.aR=[-1.25,0,-.35+ye(t*2)*.06],e.eR=[-.5,0,0],e.bL=[-.1+ye(t*2)*.15,0,.14],e.bR=[-.1-ye(t*2)*.15,0,-.14],e.hoofd=[.35,ye(t*.6)*.2,0]},zit(e){e.bL=[-1.5,0,.12],e.bR=[-1.5,0,-.12],e.kL=[1.45,0,0],e.kR=[1.45,0,0],e.aL=[-.6,0,.1],e.aR=[-.6,0,-.1],e.eL=[-.6,0,0],e.eR=[-.6,0,0]},kaart(e,t,i){Hi.zit(e);let r=i.legt||0,a=i.aanzet||0;e.aL=[-.62,0,-.34],e.eL=[-1.1,0,.1],e.aR=[-.62-r*.85,0,.34-r*.4],e.eR=[-1.1+r*.9,0,-.1],e.romp=[.03+a*.07+r*.12,0,ye(t*1.1)*.02],e.hoofd=[.2-r*.12-a*.06,ye(t*.6)*.2*(1-a),ye(t*.8)*.04],e.y=a*Math.abs(ye(t*3))*.018},stuur(e,t,i){Hi.zit(e);let r=i.stuur||0;e.aL=[-1.15-r*.35,0,.05],e.aR=[-1.15+r*.35,0,-.05],e.eL=[-.45,0,0],e.eR=[-.45,0,0];let a=i.hel||[0,0];e.hoofd=[a[0]*1.5,r*.3,r*.12+a[1]*1.3],e.romp=[.08+a[0]*1.8,0,r*.12+a[1]*1.8]},fiets(e,t,i){let r=i.stap*.6;e.y=.33,e.romp=[.3,0,0],e.aL=[-1.25,0,.12],e.aR=[-1.25,0,-.12],e.eL=[-.1,0,0],e.eR=[-.1,0,0],e.bL=[-.95+ye(r)*.3,0,.1],e.bR=[-.95-ye(r)*.3,0,-.1],e.kL=[1.05+vi(r)*.25,0,0],e.kR=[1.05-vi(r)*.25,0,0],e.hoofd=[-.22,0,0],e.z=-.22},duw(e,t){e.romp=[.35,0,0],e.aL=[-1.5,0,.1],e.aR=[-1.5,0,-.1],e.eL=[-.05,0,0],e.eR=[-.05,0,0],e.bL=[-.5,0,0],e.kL=[.5,0,0],e.bR=[.5,0,0],e.kR=[.1,0,0]},gooi(e,t,i){let r=Pt(i.poseTijd/.35,0,1);e.aR=[Dt(1.2,-2,r),0,-.1],e.eR=[-.2,0,0],e.romp=[Dt(-.1,.45,r),Dt(-.3,.2,r),0],e.bL=[-.5,0,0],e.bR=[.4,0,0],e.kL=[.3,0,0],e.aL=[.3,0,.4]},bal(e,t){let i=ye(t*1.8);e.adem=i,e.aL=[-.62,0,-.1],e.aR=[-.62,0,.1],e.eL=[-.72,0,0],e.eR=[-.72,0,0],e.bL=[0,0,.06],e.bR=[0,0,-.06],e.romp=[-.05,0,0],e.hoofd=[.1,ye(t*.8)*.1,0]},bowl(e,t,i){let r=i.poseTijd,a=Pt(r/.3,0,1),n=Pt((r-.3)/.2,0,1),s=Pt((r-.5)/.22,0,1),o=ye(r*15)*(1-n);e.hard=1,e.aR=[Dt(Dt(-.6,1.25,a),Dt(-.28,-2,s),n),0,-.05],e.eR=[Dt(-.4,0,a)-s*.35,0,0],e.romp=[Dt(.12,.62,n)-s*.1,Dt(-.12,.1,n),0],e.hoofd=[Dt(-.1,-.5,n),0,0],e.aL=[Dt(-.4,.35,n),0,Dt(.3,1.05,n)],e.eL=[-.2,0,0],e.bL=[Dt(o*.6,-1,n),0,.03],e.kL=[Dt(Math.max(0,-o)*.8+.15,1,n),0,0],e.bR=[Dt(-o*.6,.5,n),0,-.05],e.kR=[Dt(Math.max(0,o)*.8+.15,.75,n),0,0]},knopdruk(e,t,i){let r=i.druk||0,a=ye(t*1.9);e.adem=a,e.hard=1,e.romp=[.16+r*.09,0,a*.02],e.hoofd=[.02-r*.05,ye(t*.9)*.14,0],e.aL=[-.8,0,.1],e.aR=[-.8,0,-.1],e.eL=[-.6,0,0],e.eR=[-.6,0,0],e.bL=[-.05,0,.06],e.bR=[.05,0,-.06]},mepper(e,t,i){let r=i.leun||0,a=ye(t*2.6);e.hard=1,e.romp=[r,i.draai||0,a*.015],e.hoofd=[.16-r*.45,-(i.draai||0)*.5,a*.03],e.aL=[-.5,0,.5],e.eL=[-.7,0,0],e.aR=[-1.6,0,-.2],e.eR=[-.8,0,0],e.bL=[-.1-r*.2,0,.12],e.bR=[.12,0,-.12],e.kL=[.14+r*.3,0,0],e.kR=[.08,0,0],e.y=Math.abs(a)*.008},skee(e,t,i){let r=i.hoog||0,a=ye(t*1.9)*(1-Math.abs(r));e.adem=a,e.hard=1,e.y=-Math.max(0,r)*.04,e.romp=[.1+r*.24,r*.16,0],e.hoofd=[-.12-r*.18,0,a*.02],e.bL=[-.34,0,.08],e.bR=[.2+r*.12,0,-.08],e.kL=[.34,0,0],e.kR=[.26,0,0],e.aL=[-.25+r*.75,0,.42],e.eL=[-.5,0,0],e.aR=[-.5,0,.1],e.eR=[-.5,0,0]},basket(e,t,i){let r=i.hoog||0,a=ye(t*2.1)*(1-r);e.adem=a,e.hard=1,e.y=r*.05-(1-r)*.012*(1+a),e.romp=[.08-r*.1,0,0],e.hoofd=[-.12-r*.14,0,a*.02],e.bL=[-.12+r*.1,0,.1],e.bR=[.08,0,-.1],e.kL=[.26-r*.22,0,0],e.kR=[.2-r*.16,0,0],e.aL=[-.9-r*1.5,0,.1],e.aR=[-.9-r*1.5,0,-.1],e.eL=[-.7+r*.6,0,0],e.eR=[-.7+r*.6,0,0]},flipper(e,t,i){let r=i.druk||[0,0],a=r[1]-r[0];e.hard=1,e.romp=[.2+(r[0]+r[1])*.05,0,a*-.05],e.hoofd=[.24,0,a*.07+ye(t*1.3)*.03],e.bL=[-.12,0,.1],e.bR=[.14,0,-.1],e.kL=[.2,0,0],e.kR=[.1,0,0],e.aL=[-.8,0,.4],e.aR=[-.8,0,-.4],e.eL=[-.4,0,0],e.eR=[-.4,0,0]},step(e,t){let i=ye(t*2.4);e.hard=1,e.y=-.02,e.romp=[.16,0,0],e.hoofd=[-.12,0,i*.03],e.bL=[-.34,0,.05],e.kL=[.5,0,0],e.bR=[.02,0,-.05],e.kR=[.3,0,0],e.aL=[-.9,0,.1],e.aR=[-.9,0,-.1],e.eL=[-.5,0,0],e.eR=[-.5,0,0]},richt(e){e.aR=[-1.5,0,.05],e.eR=[-.05,0,0],e.aL=[.1,0,.5],e.eL=[0,0,-1.4],e.bL=[0,0,.18],e.bR=[0,0,-.18],e.romp=[0,.15,0]},keu(e,t,i){let r=i.haal||0;e.romp=[.72,.1,0],e.hoofd=[-.6,-.08,0],e.aL=[-1.75,0,-.18],e.eL=[-.05,0,0],e.aR=[.35+r*.75,0,-.22],e.eR=[-1.5+r*.35,0,0],e.bL=[-.42,0,.08],e.bR=[.36,0,-.1],e.kL=[.3,0,0],e.z=-.12},schutter(e,t,i){i.snelheid>.1?Hi.lopen(e,t,i):Hi.staan(e,t,i),e.aR=[-1.5,0,.1],e.eR=[-.05,0,0],e.aL=[-1.3,0,-.55],e.eL=[-.25,0,0],e.hoofd=[0,0,0]},hengel(e,t){e.aL=[-1,0,-.18],e.aR=[-1.05,0,.18],e.eL=[-.75,0,0],e.eR=[-.7,0,0],e.romp=[.06,0,0],e.hoofd=[.18,0,0]},roei(e,t,i){Hi.zit(e);let r=ye(i.stap*.7);e.romp=[.15+r*.3,0,0],e.aL=[-1.1-r*.4,0,.2],e.aR=[-1.1-r*.4,0,-.2],e.eL=[-.6+r*.4,0,0],e.eR=[-.6+r*.4,0,0]},schop(e,t,i){let r=Pt(i.poseTijd/.25,0,1);e.bR=[Dt(.8,-1.5,r),0,0],e.kR=[Dt(1.2,.05,r),0,0],e.romp=[-.18,0,0],e.aL=[-.7,0,.6],e.aR=[.7,0,-.6]},tol(e,t){e.ry=t*13,e.aL=[0,0,1.5],e.aR=[0,0,-1.5],e.bL=[-.3,0,.2],e.bR=[.3,0,-.2],e.hard=1},denk(e,t){e.aR=[-.95,0,.35],e.eR=[-1.95,0,0],e.aL=[-.55,0,-.25],e.eL=[-1.35,0,-.5],e.hoofd=[.02,ye(t*.8)*.12,.14]}},Vy=new Set(["spring","hang","fladder","zweefski","lig","zit","kaart","stuur","fiets","roei"]),Wy={klompen:-.0095,hakken:-.0105,sloffen:-.0125,cowboy:-.0015,schaatsen:-.0015,bloot:-.0015},vf=.52,[jy,Xy,qy,Yy,Jy,Ky,Zy,$y]=Array.from({length:8},()=>new oe.Vector3),Qy=new oe.Matrix4,ac=["lijf","romp","hoofd","aL","aR","eL","eR","bL","bR","kL","kR"],nc=[...ac,"hL","hR"],la=new Map,sc=40,ES=e=>{sc=e};function eM(e){let t=JSON.stringify([jt.grof,{...e,obj:0}]),i=la.get(t);if(i?la.delete(t):i=tM(e),la.set(t,i),i.nu++,la.size>sc)for(let[r,a]of la){if(la.size<=sc)break;if(!a.nu){la.delete(r),a.huid.dispose();for(let{m:n}of a.los)n.geometry.dispose(),n.material.userData.eigen&&(n.material.map?.dispose(),n.material.dispose())}}return i}function tM(e){let t=e.g==="v",i=e.dik||0,r=e.huidKleur||Uo[e.huid],a=Do[e.haarkleur],n=Wa[e.topkleur],s=Wa[e.broekkleur],o=To[e.top],l=Qd[e.broek](s),h=o.mouwKleur?o.mouwKleur():n,c=hf.has(e.schoen),d=[],u=[],f=(_,g)=>{for(let v of g.isMesh?[g]:g.children)v.material===Mr.mat?d.push({bot:nc.indexOf(_),g:v.geometry}):(v.geometry.userData.gedeeld=!0,v.material.userData.gedeeld||(v.material.userData.gedeeld=v.material.userData.eigen=!0,v.material.map&&(v.material.map.userData.gedeeld=!0)),u.push({naam:_,m:v}))};f("lijf",gt(_=>sf(_,l,e,o,n))),f("romp",ef(e,o,n,r)),e.piercing&&f("romp",gt(_=>{for(let g of[-1,1])_.ring(.024,.008,ze.goud,{x:g*.075,y:.285,z:.168,laag:"metaal"}),_.bol(.012,ze.goud,{x:g*.075,y:.262,z:.172,laag:"metaal"})})),f("romp",gt(_=>{_.tap(.07,.082,.1,r,{y:.48,stof:"huid"}),o.extra&&o.extra(_,n),o.boord&&tf(_,Ve(h,-.12),i),o.mouw==="geen"&&t&&e.top!=="bikini"&&_.ring(.088,.012,n,{y:.462,rx:Xt/2})}));for(let[_,g]of[["L",1],["R",-1]])f("a"+_,ec(gt(v=>rf(v,o,h,r,g)),-.19,-.06,-.09)),f("e"+_,ec(gt(v=>af(v,o,h,r,n,g)),0,-.13,.09)),f("h"+_,gt(v=>nf(v,r,g))),f("b"+_,gt(v=>of(v,l,r,g))),f("k"+_,gt(v=>{lf(v,l,r,g,c),!l.onder&&["sneakers","net"].includes(e.schoen)&&v.draai([[.045,-.185],[.053,-.183],[.0555,-.14],[.052,-.128],[.044,-.128]],"#fff",{seg:18,stof:"stof"}),cf(v,e.schoen,e.schoen==="sneakers"?Wa[(e.topkleur+3)%Wa.length]:s,r,g)}));f("hoofd",gt(_=>{qd(_,e,r),Jd(_,e.haar,a,Xd.has(e.hoed)),Kd(Zd(_,e.haar,e.hoed),e.hoed,e.helmkleur||n),Yd(_,e,a,r)}));let p=Ud(d);return p.userData.gedeeld=!0,{huid:p,los:u,nu:0}}var iM=[0,0,0],_f=class{constructor(t,i={}){this.o=i,this.obj=new oe.Group,this.obj.userData.levend=!0,this.data=null,this.t=Math.random()*10,this.snelheid=0,this.stap=0,this.stuur=0,this.pose="staan",this.poseTijd=0,this.emoteNu=null,this.emoteTot=0,this.emoteTijd=0,this.stemming=null,this.praatNiveau=0,this.praat=!1,this.knipper=1+Math.random()*3,this.actie=0,this.gezichtStaat="",this.gewicht=new wo,this.lap=null,this.stel(t)}stel(t){let i=this.binnen;this.data=t,this.obj.children.slice().forEach(M=>Mo(M)),i&&this.gezichtTex?.dispose();let r={},a=t,n=a.g==="v",s=a.dik||0,o=a.huidKleur||Uo[a.huid],l=Do[a.haarkleur],h=this.lichaam,c=this.lichaam=eM(a);h&&h.nu--;let d=(M,y,b=0,w=0,m=0)=>{let S=new oe.Group;return S.position.set(b,w,m),r[M]=S,y&&y.add(S),S};this.binnen=d("wortel",this.obj);let u=d("lijf",r.wortel,0,vf,0),f=d("romp",u,0,0,0),p=(n?.195:.232)*(1+s*.2),_=n?.375:.395;this.schoen=a.schoen;for(let[M,y]of[["L",1],["R",-1]]){let b=d("a"+M,f,y*p,_,0),w=d("e"+M,b,0,-.19,0);d("h"+M,w,0,-.2,0),d("k"+M,d("b"+M,u,y*.098,-.03,0),0,-.215,0)}let g=d("hoofd",f,0,.485,0);for(let{naam:M,m:y}of c.los){let b=new oe.Mesh(y.geometry,y.material);b.castShadow=y.castShadow,b.receiveShadow=y.receiveShadow,b.renderOrder=y.renderOrder,r[M].add(b)}this.huid=Dd(c.huid,nc.map(M=>r[M])),this.obj.add(this.huid),this.gezichtDoek=Sr(256,256),this.gezichtTex=br(this.gezichtDoek),this.gezichtTex.generateMipmaps=!0;let v=new oe.Mesh(ky(),new oe.MeshStandardMaterial({map:this.gezichtTex,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-1}));v.position.y=Et,v.renderOrder=1,g.add(v),this.gezichtInfo={henna:a.henna,gezicht:a.gezicht,baard:a.baard,makeup:a.makeup,g:a.g,huid:zt(o),huidDonker:zt(Ve(o,-.5)),haarTint:zt(Ve(l,a.haarkleur>5?-.15:-.05))},this.gezichtStaat="";let x=_c(a.obj);if(this.object=x,this.vriend=null,this.fiets=null,this.handding=null,this.schlager=null,this.leen=null,this.eigenDing=null,this.handId=x.id,x.soort==="hand"&&So[x.id]){let M=gt(So[x.id]);M.position.set(0,-.01,.03),this.handding=M,r.hR.add(M)}if(x.soort==="vriend"){let M=Gd[x.id]();M.userData.basis=M.scale.x;let y=new oe.Group,b=Math.min(1,(this.o.ruimte??2)/1.7);y.position.set(-.68*(.35+.65*b),0,b<.95?-.42:-.05),y.scale.setScalar(.72+.28*b),y.add(M),this.vriend=M,this.vriendHouder=y,this.obj.add(y);let w=Yh(.3);y.add(w)}x.soort==="rijd"&&(this.fiets=Hd(),this.obj.add(this.fiets)),this.o.schaduw!==!1&&this.obj.add(this.vlek=Yh(.42)),this.g=r,this.nu={};for(let M of ac)this.nu[M]=[0,0,0];this.nu.x=this.nu.y=this.nu.z=this.nu.ry=0,this.hasUpdate=!0,this.update(0,!0)}emote(t,i=4){Object.hasOwn(rc,t)&&(this.emoteNu=t,this.emoteTijd=0,this.emoteTot=i)}stopEmote(){this.emoteNu=null}zet(t){this.pose!==t&&(this.pose=t,this.poseTijd=0)}stoot(t,i,r){return this.gewicht.stoot(t,i,r),this}klap(t){return this.obj.parent?(this.stopEmote(),this.lap=new Po(this,t),this):this}tuimel(t={}){return this.ligt?(this.lap.o.val=!0,this.lap.grond=-1e6):this.klap({vy:1.5,draai:5,...t,val:!0}),this}opnieuw(t,i,r){return this.sta(),this.stemming=null,this.pose="staan",this.obj.position.set(t,i,r),this.update(1e-4,!0),this}sta(){return this.lap=null,this.gewicht.leeg(),this}get ligt(){return this.lap?.fase==="los"}doeActie(t=1){this.actie=t}update(t,i=!1){this.t+=t,this.poseTijd+=t,this.actie>0&&(this.actie-=t);let r=this.snelheid;this.stap+=t*(4+Pt(r,0,3)*5.2),this.emoteNu&&(this.emoteTijd+=t,(this.emoteTijd>this.emoteTot||r>.2)&&(this.emoteNu=null));let a={x:0,y:0,z:0,ry:0},n=!1;if(this.lap?this.lap.fase==="op"&&this.lap.t<.34?Hi.hurk(a):Hi.staan(a,this.t,this):this.emoteNu?rc[this.emoteNu](a,this.opMaat===void 0?this.emoteTijd:this.opMaat*(Gy[this.emoteNu]||.5),this):this.pose!=="staan"?Hi[this.pose](a,this.t,this):this.fiets&&!this.o.geenFiets&&!this.krap?(Hi.fiets(a,this.t,this),n=!0,r<.1&&(a.bL=[-.75,0,.42],a.kL=[.35,0,0])):r>.1?Hi.lopen(a,this.t,this):Hi.staan(a,this.t,this),this.handding){let p=!this.emoteNu&&["staan","balen","juich"].includes(this.pose);if(this.handding.visible=p,p&&this.pose==="staan"){let _=this.actie>0;a.aR=_?[-1,0,.3]:[-.4,0,-.14],a.eR=_?[-1.75,0,0]:[-1.15,0,0]}this.g.hR.rotation.x=p?-((a.aR?.[0]||0)+(a.eR?.[0]||0))+(this.actie>0&&["wijn","bier","cola","eierbal"].includes(this.handId)?-.95:0):0}this.emoteNu==="schlager"?(this.schlager||(this.schlager=Vd(),this.g.hR.add(this.schlager),this.schlager.rotation.x=2.75,this.schlager.position.y=0),this.schlager.visible=!0,this.schlager.wapper(this.t*1.6)):this.schlager&&(this.schlager.visible=!1),this.lap||this.gewicht.update(this,t,a);let s=i?1:1-Math.exp(-t*(a.hard?26:15)),o=this.nu,l=this.g;for(let p of ac){let _=a[p]||iM,g=o[p];g[0]+=(_[0]-g[0])*s,g[1]+=(_[1]-g[1])*s,g[2]+=(_[2]-g[2])*s,l[p].rotation.set(g[0],g[1],g[2])}o.x+=(a.x-o.x)*s,o.y+=(a.y-o.y)*s,o.z+=(a.z-o.z)*s,a.ry?o.ry=a.ry:(o.ry%=Ye,o.ry>Xt&&(o.ry-=Ye),o.ry+=-o.ry*s);let h=this.gewicht;this.adem=(this.adem||0)+((a.adem||0)-(this.adem||0))*s,l.romp.scale.y=1+this.adem*.009,l.wortel.position.set(o.x,o.y+this.zetNeer(s),o.z),this.lap?l.wortel.rotation.set(0,o.ry,0):l.wortel.rotation.set(h.pitch*vi(o.ry)-h.roll*ye(o.ry),o.ry,h.roll*vi(o.ry)+h.pitch*ye(o.ry),"YXZ"),this.lap&&!this.lap.na(t)&&this.sta();{let p=this.huid.boundingSphere;this.lap?(p.center.copy(l.wortel.position).y+=.85,p.radius=2.4):p.radius>2&&(p.center.set(0,.85,0),p.radius=1.5)}if(this.vlek){let p=this.lap?.fase==="los";this.vlek.position.x=p?l.wortel.position.x+(this._vx||0):0,this.vlek.position.z=p?l.wortel.position.z+(this._vz||0):0}this.fiets&&(this.fiets.visible=n||!!this.emoteNu,this.fiets.position.x=n?0:-.75,this.fiets.rotation.z=this.lap?1.35:n?0:.18,this.fiets.update(t,n?r:0),this.o.geenFiets&&(this.fiets.visible=!1)),this.krapF=(this.krapF||0)+((this.krap&&!this.emoteNu?1:0)-(this.krapF||0))*(i?1:1-Math.exp(-t*9));let c=this.krapF;(c>.01||this._kr)&&(this._kr=c>.01,this.vriendHouder&&(this.vriendHouder.visible=c<.95,this.vriendHouder.scale.setScalar((.72+.28*Math.min(1,(this.o.ruimte??2)/1.7))*Math.max(.01,1-c))),this.fiets&&!n&&(this.fiets.visible=this.fiets.visible&&c<.6)),this.vriend&&(this.vriend.position.y=0,this.vriend.update(this.t,r,this.actie),this.emoteNu?(this.vriend.rotation.y=Math.sin(this.t*3)*.6,this.vriend.position.y+=Math.abs(ye(this.t*6.3))*.12):this.vriend.rotation.y*=.9),this.knipper-=t;let d=!1;this.knipper<0&&(d=this.knipper>-.12,d||(this.knipper=1.5+Math.random()*4)),this.praatNiveau=this.praat?Math.round((.5+.5*ye(this.t*21)*ye(this.t*7.3))*4)/4:0;let u=this.stemming||(this.lap?"verbaasd":null)||(this.emoteNu==="juich"||this.pose==="juich"?"lachen":this.pose==="balen"?"sip":null),f=`${d}|${this.praatNiveau}|${u}`;f!==this.gezichtStaat&&(this.gezichtStaat=f,Wd(this.gezichtDoek.getContext("2d"),256,this.gezichtInfo,{dicht:d,praat:this.praatNiveau,stemming:u}),this.gezichtTex.needsUpdate=!0)}zetNeer(t){let i=this.nu,r=this.gewicht,a=this.lap&&this.lap.fase!=="op",n=this.emoteNu||this.pose==="juich",s=this.snelheid>.1,o=a||Vy.has(this.pose)||this.fiets?.visible&&!this.o.geenFiets&&!this.krap&&!n&&this.pose==="staan"&&!this.lap;if(this.vast=(this.vast??1)+((o?0:1)-(this.vast??1))*t,this.vast<.01)return 0;let l=9,h=a?0:ye(r.pitch),c=a?0:ye(r.roll);for(let u of[1,-1]){let f=i[u>0?"bL":"bR"],p=i[u>0?"kL":"kR"],_=vi(p[0]),g=ye(p[0]),v=vi(f[0]),x=ye(f[0]),M=vi(f[2]);for(let y of[-.075,.155]){let b=(_*-.265-g*y-.215)*M,w=g*-.265+_*y,m=v*b-x*w,S=x*b+v*w;l=Math.min(l,m-S*h+u*.098*c)}}let d=vf-.03+l+i.y+(Wy[this.schoen]||0)-.003;return this.vast*(d<0?-d:n?0:s?-d*.6:-d)}plekNaast(t){if(this.o.ruimte=t,this.vriendHouder){let i=Math.min(1,t/1.7);this.vriendHouder.position.set(-.68*(.35+.65*i),0,i<.95?-.42:-.05),this.vriendHouder.scale.setScalar(.72+.28*i)}return this}pak(t){if(this.leen&&(Mo(this.leen),this.leen=null,this.handding=this.eigenDing),this.handId=this.object.id,!t){this.handding&&(this.handding.visible=!0);return}this.eigenDing=this.handding,this.handding&&(this.handding.visible=!1),this.leen=gt(So[t]),this.leen.position.set(0,-.01,.03),this.g.hR.add(this.leen),this.handding=this.leen,this.handId=t}reik(t,i,r=.35){let a=this.g,n=a["a"+t],s=a["e"+t],o=t==="L"?1:-1,l=.19,h=.235;this.obj.updateWorldMatrix(!0,!1),a.romp.updateWorldMatrix(!0,!1);let c=jy.copy(i);a.romp.worldToLocal(c).sub(n.position);let d=Pt(c.length(),.09,l+h-.002),u=Math.max(0,c.length()-(l+h));c.normalize();let f=Pt((l*l+d*d-h*h)/(2*l*d),-1,1),p=Math.sqrt(1-f*f),_=Xy.set(o*r,-1,-.25),g=_.dot(c);_.addScaledVector(c,-g),_.lengthSq()<1e-6&&_.set(o,0,0),_.normalize();let v=qy.copy(c).multiplyScalar(l*f).addScaledVector(_,l*p),x=Yy.copy(c).multiplyScalar(d),M=Jy.copy(v).multiplyScalar(-1/l),y=Ky.subVectors(x,v).normalize(),b=Zy.copy(y).addScaledVector(M,-y.dot(M));b.lengthSq()<1e-6&&b.set(0,0,1).addScaledVector(M,-M.z),b.normalize();let w=$y.crossVectors(M,b);return n.quaternion.setFromRotationMatrix(Qy.makeBasis(w,M,b)),s.rotation.set(-Math.acos(Pt(-y.dot(M),-1,1)),0,0),u}plek(t,i=new oe.Vector3){return(this.g[t]||this.g.hR).getWorldPosition(i),t==="hoofd"&&(i.y+=Et),i}verberg(t){this.huid.skeleton.weg=t?nc.map(i=>t.includes(i)):null}weg(){Mo(this.obj),this.gezichtTex?.dispose(),this.lichaam&&(this.lichaam.nu--,this.lichaam=null)}};export{oe as a,Ye as b,ze as c,gt as d,iS as e,rS as f,aS as g,nS as h,ES as i,_f as j};
