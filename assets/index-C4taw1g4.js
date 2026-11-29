(function(){const x=document.createElement("link").relList;if(x&&x.supports&&x.supports("modulepreload"))return;for(const O of document.querySelectorAll('link[rel="modulepreload"]'))d(O);new MutationObserver(O=>{for(const D of O)if(D.type==="childList")for(const w of D.addedNodes)w.tagName==="LINK"&&w.rel==="modulepreload"&&d(w)}).observe(document,{childList:!0,subtree:!0});function N(O){const D={};return O.integrity&&(D.integrity=O.integrity),O.referrerPolicy&&(D.referrerPolicy=O.referrerPolicy),O.crossOrigin==="use-credentials"?D.credentials="include":O.crossOrigin==="anonymous"?D.credentials="omit":D.credentials="same-origin",D}function d(O){if(O.ep)return;O.ep=!0;const D=N(O);fetch(O.href,D)}})();var Hr={exports:{}},ol={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qh;function Yy(){if(Qh)return ol;Qh=1;var r=Symbol.for("react.transitional.element"),x=Symbol.for("react.fragment");function N(d,O,D){var w=null;if(D!==void 0&&(w=""+D),O.key!==void 0&&(w=""+O.key),"key"in O){D={};for(var _ in O)_!=="key"&&(D[_]=O[_])}else D=O;return O=D.ref,{$$typeof:r,type:d,key:w,ref:O!==void 0?O:null,props:D}}return ol.Fragment=x,ol.jsx=N,ol.jsxs=N,ol}var Zh;function My(){return Zh||(Zh=1,Hr.exports=Yy()),Hr.exports}var i=My(),qr={exports:{}},ie={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jh;function By(){if(Jh)return ie;Jh=1;var r=Symbol.for("react.transitional.element"),x=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),O=Symbol.for("react.profiler"),D=Symbol.for("react.consumer"),w=Symbol.for("react.context"),_=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),V=Symbol.for("react.activity"),H=Symbol.iterator;function Z(h){return h===null||typeof h!="object"?null:(h=H&&h[H]||h["@@iterator"],typeof h=="function"?h:null)}var oe={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},q=Object.assign,Ne={};function _e(h,S,y){this.props=h,this.context=S,this.refs=Ne,this.updater=y||oe}_e.prototype.isReactComponent={},_e.prototype.setState=function(h,S){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,S,"setState")},_e.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function Oe(){}Oe.prototype=_e.prototype;function se(h,S,y){this.props=h,this.context=S,this.refs=Ne,this.updater=y||oe}var Ve=se.prototype=new Oe;Ve.constructor=se,q(Ve,_e.prototype),Ve.isPureReactComponent=!0;var Ee=Array.isArray;function Ae(){}var J={H:null,A:null,T:null,S:null},ge=Object.prototype.hasOwnProperty;function He(h,S,y){var Y=y.ref;return{$$typeof:r,type:h,key:S,ref:Y!==void 0?Y:null,props:y}}function K(h,S){return He(h.type,S,h.props)}function ae(h){return typeof h=="object"&&h!==null&&h.$$typeof===r}function L(h){var S={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(y){return S[y]})}var nt=/\/+/g;function be(h,S){return typeof h=="object"&&h!==null&&h.key!=null?L(""+h.key):S.toString(36)}function Le(h){switch(h.status){case"fulfilled":return h.value;case"rejected":throw h.reason;default:switch(typeof h.status=="string"?h.then(Ae,Ae):(h.status="pending",h.then(function(S){h.status==="pending"&&(h.status="fulfilled",h.value=S)},function(S){h.status==="pending"&&(h.status="rejected",h.reason=S)})),h.status){case"fulfilled":return h.value;case"rejected":throw h.reason}}throw h}function I(h,S,y,Y,R){var ne=typeof h;(ne==="undefined"||ne==="boolean")&&(h=null);var le=!1;if(h===null)le=!0;else switch(ne){case"bigint":case"string":case"number":le=!0;break;case"object":switch(h.$$typeof){case r:case x:le=!0;break;case W:return le=h._init,I(le(h._payload),S,y,Y,R)}}if(le)return R=R(h),le=Y===""?"."+be(h,0):Y,Ee(R)?(y="",le!=null&&(y=le.replace(nt,"$&/")+"/"),I(R,S,y,"",function(Et){return Et})):R!=null&&(ae(R)&&(R=K(R,y+(R.key==null||h&&h.key===R.key?"":(""+R.key).replace(nt,"$&/")+"/")+le)),S.push(R)),1;le=0;var We=Y===""?".":Y+":";if(Ee(h))for(var Ie=0;Ie<h.length;Ie++)Y=h[Ie],ne=We+be(Y,Ie),le+=I(Y,S,y,ne,R);else if(Ie=Z(h),typeof Ie=="function")for(h=Ie.call(h),Ie=0;!(Y=h.next()).done;)Y=Y.value,ne=We+be(Y,Ie++),le+=I(Y,S,y,ne,R);else if(ne==="object"){if(typeof h.then=="function")return I(Le(h),S,y,Y,R);throw S=String(h),Error("Objects are not valid as a React child (found: "+(S==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":S)+"). If you meant to render a collection of children, use an array instead.")}return le}function U(h,S,y){if(h==null)return h;var Y=[],R=0;return I(h,Y,"","",function(ne){return S.call(y,ne,R++)}),Y}function G(h){if(h._status===-1){var S=h._result;S=S(),S.then(function(y){(h._status===0||h._status===-1)&&(h._status=1,h._result=y)},function(y){(h._status===0||h._status===-1)&&(h._status=2,h._result=y)}),h._status===-1&&(h._status=0,h._result=S)}if(h._status===1)return h._result.default;throw h._result}var P=typeof reportError=="function"?reportError:function(h){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var S=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof h=="object"&&h!==null&&typeof h.message=="string"?String(h.message):String(h),error:h});if(!window.dispatchEvent(S))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",h);return}console.error(h)},ee={map:U,forEach:function(h,S,y){U(h,function(){S.apply(this,arguments)},y)},count:function(h){var S=0;return U(h,function(){S++}),S},toArray:function(h){return U(h,function(S){return S})||[]},only:function(h){if(!ae(h))throw Error("React.Children.only expected to receive a single React element child.");return h}};return ie.Activity=V,ie.Children=ee,ie.Component=_e,ie.Fragment=N,ie.Profiler=O,ie.PureComponent=se,ie.StrictMode=d,ie.Suspense=j,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=J,ie.__COMPILER_RUNTIME={__proto__:null,c:function(h){return J.H.useMemoCache(h)}},ie.cache=function(h){return function(){return h.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(h,S,y){if(h==null)throw Error("The argument must be a React element, but you passed "+h+".");var Y=q({},h.props),R=h.key;if(S!=null)for(ne in S.key!==void 0&&(R=""+S.key),S)!ge.call(S,ne)||ne==="key"||ne==="__self"||ne==="__source"||ne==="ref"&&S.ref===void 0||(Y[ne]=S[ne]);var ne=arguments.length-2;if(ne===1)Y.children=y;else if(1<ne){for(var le=Array(ne),We=0;We<ne;We++)le[We]=arguments[We+2];Y.children=le}return He(h.type,R,Y)},ie.createContext=function(h){return h={$$typeof:w,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null},h.Provider=h,h.Consumer={$$typeof:D,_context:h},h},ie.createElement=function(h,S,y){var Y,R={},ne=null;if(S!=null)for(Y in S.key!==void 0&&(ne=""+S.key),S)ge.call(S,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(R[Y]=S[Y]);var le=arguments.length-2;if(le===1)R.children=y;else if(1<le){for(var We=Array(le),Ie=0;Ie<le;Ie++)We[Ie]=arguments[Ie+2];R.children=We}if(h&&h.defaultProps)for(Y in le=h.defaultProps,le)R[Y]===void 0&&(R[Y]=le[Y]);return He(h,ne,R)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(h){return{$$typeof:_,render:h}},ie.isValidElement=ae,ie.lazy=function(h){return{$$typeof:W,_payload:{_status:-1,_result:h},_init:G}},ie.memo=function(h,S){return{$$typeof:v,type:h,compare:S===void 0?null:S}},ie.startTransition=function(h){var S=J.T,y={};J.T=y;try{var Y=h(),R=J.S;R!==null&&R(y,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(Ae,P)}catch(ne){P(ne)}finally{S!==null&&y.types!==null&&(S.types=y.types),J.T=S}},ie.unstable_useCacheRefresh=function(){return J.H.useCacheRefresh()},ie.use=function(h){return J.H.use(h)},ie.useActionState=function(h,S,y){return J.H.useActionState(h,S,y)},ie.useCallback=function(h,S){return J.H.useCallback(h,S)},ie.useContext=function(h){return J.H.useContext(h)},ie.useDebugValue=function(){},ie.useDeferredValue=function(h,S){return J.H.useDeferredValue(h,S)},ie.useEffect=function(h,S){return J.H.useEffect(h,S)},ie.useEffectEvent=function(h){return J.H.useEffectEvent(h)},ie.useId=function(){return J.H.useId()},ie.useImperativeHandle=function(h,S,y){return J.H.useImperativeHandle(h,S,y)},ie.useInsertionEffect=function(h,S){return J.H.useInsertionEffect(h,S)},ie.useLayoutEffect=function(h,S){return J.H.useLayoutEffect(h,S)},ie.useMemo=function(h,S){return J.H.useMemo(h,S)},ie.useOptimistic=function(h,S){return J.H.useOptimistic(h,S)},ie.useReducer=function(h,S,y){return J.H.useReducer(h,S,y)},ie.useRef=function(h){return J.H.useRef(h)},ie.useState=function(h){return J.H.useState(h)},ie.useSyncExternalStore=function(h,S,y){return J.H.useSyncExternalStore(h,S,y)},ie.useTransition=function(){return J.H.useTransition()},ie.version="19.2.8",ie}var $h;function Qr(){return $h||($h=1,qr.exports=By()),qr.exports}var E=Qr(),Lr={exports:{}},ll={},Gr={exports:{}},Wr={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ph;function Cy(){return Ph||(Ph=1,(function(r){function x(I,U){var G=I.length;I.push(U);e:for(;0<G;){var P=G-1>>>1,ee=I[P];if(0<O(ee,U))I[P]=U,I[G]=ee,G=P;else break e}}function N(I){return I.length===0?null:I[0]}function d(I){if(I.length===0)return null;var U=I[0],G=I.pop();if(G!==U){I[0]=G;e:for(var P=0,ee=I.length,h=ee>>>1;P<h;){var S=2*(P+1)-1,y=I[S],Y=S+1,R=I[Y];if(0>O(y,G))Y<ee&&0>O(R,y)?(I[P]=R,I[Y]=G,P=Y):(I[P]=y,I[S]=G,P=S);else if(Y<ee&&0>O(R,G))I[P]=R,I[Y]=G,P=Y;else break e}}return U}function O(I,U){var G=I.sortIndex-U.sortIndex;return G!==0?G:I.id-U.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var D=performance;r.unstable_now=function(){return D.now()}}else{var w=Date,_=w.now();r.unstable_now=function(){return w.now()-_}}var j=[],v=[],W=1,V=null,H=3,Z=!1,oe=!1,q=!1,Ne=!1,_e=typeof setTimeout=="function"?setTimeout:null,Oe=typeof clearTimeout=="function"?clearTimeout:null,se=typeof setImmediate<"u"?setImmediate:null;function Ve(I){for(var U=N(v);U!==null;){if(U.callback===null)d(v);else if(U.startTime<=I)d(v),U.sortIndex=U.expirationTime,x(j,U);else break;U=N(v)}}function Ee(I){if(q=!1,Ve(I),!oe)if(N(j)!==null)oe=!0,Ae||(Ae=!0,L());else{var U=N(v);U!==null&&Le(Ee,U.startTime-I)}}var Ae=!1,J=-1,ge=5,He=-1;function K(){return Ne?!0:!(r.unstable_now()-He<ge)}function ae(){if(Ne=!1,Ae){var I=r.unstable_now();He=I;var U=!0;try{e:{oe=!1,q&&(q=!1,Oe(J),J=-1),Z=!0;var G=H;try{t:{for(Ve(I),V=N(j);V!==null&&!(V.expirationTime>I&&K());){var P=V.callback;if(typeof P=="function"){V.callback=null,H=V.priorityLevel;var ee=P(V.expirationTime<=I);if(I=r.unstable_now(),typeof ee=="function"){V.callback=ee,Ve(I),U=!0;break t}V===N(j)&&d(j),Ve(I)}else d(j);V=N(j)}if(V!==null)U=!0;else{var h=N(v);h!==null&&Le(Ee,h.startTime-I),U=!1}}break e}finally{V=null,H=G,Z=!1}U=void 0}}finally{U?L():Ae=!1}}}var L;if(typeof se=="function")L=function(){se(ae)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,be=nt.port2;nt.port1.onmessage=ae,L=function(){be.postMessage(null)}}else L=function(){_e(ae,0)};function Le(I,U){J=_e(function(){I(r.unstable_now())},U)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(I){I.callback=null},r.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ge=0<I?Math.floor(1e3/I):5},r.unstable_getCurrentPriorityLevel=function(){return H},r.unstable_next=function(I){switch(H){case 1:case 2:case 3:var U=3;break;default:U=H}var G=H;H=U;try{return I()}finally{H=G}},r.unstable_requestPaint=function(){Ne=!0},r.unstable_runWithPriority=function(I,U){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var G=H;H=I;try{return U()}finally{H=G}},r.unstable_scheduleCallback=function(I,U,G){var P=r.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?P+G:P):G=P,I){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=G+ee,I={id:W++,callback:U,priorityLevel:I,startTime:G,expirationTime:ee,sortIndex:-1},G>P?(I.sortIndex=G,x(v,I),N(j)===null&&I===N(v)&&(q?(Oe(J),J=-1):q=!0,Le(Ee,G-P))):(I.sortIndex=ee,x(j,I),oe||Z||(oe=!0,Ae||(Ae=!0,L()))),I},r.unstable_shouldYield=K,r.unstable_wrapCallback=function(I){var U=H;return function(){var G=H;H=U;try{return I.apply(this,arguments)}finally{H=G}}}})(Wr)),Wr}var ef;function zy(){return ef||(ef=1,Gr.exports=Cy()),Gr.exports}var Fr={exports:{}},gt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tf;function Uy(){if(tf)return gt;tf=1;var r=Qr();function x(j){var v="https://react.dev/errors/"+j;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var W=2;W<arguments.length;W++)v+="&args[]="+encodeURIComponent(arguments[W])}return"Minified React error #"+j+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function N(){}var d={d:{f:N,r:function(){throw Error(x(522))},D:N,C:N,L:N,m:N,X:N,S:N,M:N},p:0,findDOMNode:null},O=Symbol.for("react.portal");function D(j,v,W){var V=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:V==null?null:""+V,children:j,containerInfo:v,implementation:W}}var w=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(j,v){if(j==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return gt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,gt.createPortal=function(j,v){var W=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(x(299));return D(j,v,null,W)},gt.flushSync=function(j){var v=w.T,W=d.p;try{if(w.T=null,d.p=2,j)return j()}finally{w.T=v,d.p=W,d.d.f()}},gt.preconnect=function(j,v){typeof j=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,d.d.C(j,v))},gt.prefetchDNS=function(j){typeof j=="string"&&d.d.D(j)},gt.preinit=function(j,v){if(typeof j=="string"&&v&&typeof v.as=="string"){var W=v.as,V=_(W,v.crossOrigin),H=typeof v.integrity=="string"?v.integrity:void 0,Z=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;W==="style"?d.d.S(j,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:V,integrity:H,fetchPriority:Z}):W==="script"&&d.d.X(j,{crossOrigin:V,integrity:H,fetchPriority:Z,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},gt.preinitModule=function(j,v){if(typeof j=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var W=_(v.as,v.crossOrigin);d.d.M(j,{crossOrigin:W,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0})}}else v==null&&d.d.M(j)},gt.preload=function(j,v){if(typeof j=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var W=v.as,V=_(W,v.crossOrigin);d.d.L(j,W,{crossOrigin:V,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},gt.preloadModule=function(j,v){if(typeof j=="string")if(v){var W=_(v.as,v.crossOrigin);d.d.m(j,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:W,integrity:typeof v.integrity=="string"?v.integrity:void 0})}else d.d.m(j)},gt.requestFormReset=function(j){d.d.r(j)},gt.unstable_batchedUpdates=function(j,v){return j(v)},gt.useFormState=function(j,v,W){return w.H.useFormState(j,v,W)},gt.useFormStatus=function(){return w.H.useHostTransitionStatus()},gt.version="19.2.8",gt}var af;function Vy(){if(af)return Fr.exports;af=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(x){console.error(x)}}return r(),Fr.exports=Uy(),Fr.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nf;function _y(){if(nf)return ll;nf=1;var r=zy(),x=Qr(),N=Vy();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function O(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function D(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function w(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function _(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function j(e){if(D(e)!==e)throw Error(d(188))}function v(e){var t=e.alternate;if(!t){if(t=D(e),t===null)throw Error(d(188));return t!==e?null:e}for(var a=e,n=t;;){var o=a.return;if(o===null)break;var l=o.alternate;if(l===null){if(n=o.return,n!==null){a=n;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===a)return j(o),e;if(l===n)return j(o),t;l=l.sibling}throw Error(d(188))}if(a.return!==n.return)a=o,n=l;else{for(var s=!1,u=o.child;u;){if(u===a){s=!0,a=o,n=l;break}if(u===n){s=!0,n=o,a=l;break}u=u.sibling}if(!s){for(u=l.child;u;){if(u===a){s=!0,a=l,n=o;break}if(u===n){s=!0,n=l,a=o;break}u=u.sibling}if(!s)throw Error(d(189))}}if(a.alternate!==n)throw Error(d(190))}if(a.tag!==3)throw Error(d(188));return a.stateNode.current===a?e:t}function W(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=W(e),t!==null)return t;e=e.sibling}return null}var V=Object.assign,H=Symbol.for("react.element"),Z=Symbol.for("react.transitional.element"),oe=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),Ne=Symbol.for("react.strict_mode"),_e=Symbol.for("react.profiler"),Oe=Symbol.for("react.consumer"),se=Symbol.for("react.context"),Ve=Symbol.for("react.forward_ref"),Ee=Symbol.for("react.suspense"),Ae=Symbol.for("react.suspense_list"),J=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),He=Symbol.for("react.activity"),K=Symbol.for("react.memo_cache_sentinel"),ae=Symbol.iterator;function L(e){return e===null||typeof e!="object"?null:(e=ae&&e[ae]||e["@@iterator"],typeof e=="function"?e:null)}var nt=Symbol.for("react.client.reference");function be(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===nt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case q:return"Fragment";case _e:return"Profiler";case Ne:return"StrictMode";case Ee:return"Suspense";case Ae:return"SuspenseList";case He:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case oe:return"Portal";case se:return e.displayName||"Context";case Oe:return(e._context.displayName||"Context")+".Consumer";case Ve:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case J:return t=e.displayName||null,t!==null?t:be(e.type)||"Memo";case ge:t=e._payload,e=e._init;try{return be(e(t))}catch{}}return null}var Le=Array.isArray,I=x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,U=N.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G={pending:!1,data:null,method:null,action:null},P=[],ee=-1;function h(e){return{current:e}}function S(e){0>ee||(e.current=P[ee],P[ee]=null,ee--)}function y(e,t){ee++,P[ee]=e.current,e.current=t}var Y=h(null),R=h(null),ne=h(null),le=h(null);function We(e,t){switch(y(ne,t),y(R,e),y(Y,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?bh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=bh(t),e=wh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}S(Y),y(Y,e)}function Ie(){S(Y),S(R),S(ne)}function Et(e){e.memoizedState!==null&&y(le,e);var t=Y.current,a=wh(t,e.type);t!==a&&(y(R,e),y(Y,a))}function ra(e){R.current===e&&(S(Y),S(R)),le.current===e&&(S(le),el._currentValue=G)}var we,vt;function ze(e){if(we===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);we=t&&t[1]||"",vt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+we+e+vt}var ua=!1;function Zt(e,t){if(!e||ua)return"";ua=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var C=function(){throw Error()};if(Object.defineProperty(C.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(C,[])}catch(k){var b=k}Reflect.construct(e,[],C)}else{try{C.call()}catch(k){b=k}e.call(C.prototype)}}else{try{throw Error()}catch(k){b=k}(C=e())&&typeof C.catch=="function"&&C.catch(function(){})}}catch(k){if(k&&b&&typeof k.stack=="string")return[k.stack,b.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),s=l[0],u=l[1];if(s&&u){var c=s.split(`
`),p=u.split(`
`);for(o=n=0;n<c.length&&!c[n].includes("DetermineComponentFrameRoot");)n++;for(;o<p.length&&!p[o].includes("DetermineComponentFrameRoot");)o++;if(n===c.length||o===p.length)for(n=c.length-1,o=p.length-1;1<=n&&0<=o&&c[n]!==p[o];)o--;for(;1<=n&&0<=o;n--,o--)if(c[n]!==p[o]){if(n!==1||o!==1)do if(n--,o--,0>o||c[n]!==p[o]){var A=`
`+c[n].replace(" at new "," at ");return e.displayName&&A.includes("<anonymous>")&&(A=A.replace("<anonymous>",e.displayName)),A}while(1<=n&&0<=o);break}}}finally{ua=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ze(a):""}function na(e,t){switch(e.tag){case 26:case 27:case 5:return ze(e.type);case 16:return ze("Lazy");case 13:return e.child!==t&&t!==null?ze("Suspense Fallback"):ze("Suspense");case 19:return ze("SuspenseList");case 0:case 15:return Zt(e.type,!1);case 11:return Zt(e.type.render,!1);case 1:return Zt(e.type,!0);case 31:return ze("Activity");default:return""}}function M(e){try{var t="",a=null;do t+=na(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var X=Object.prototype.hasOwnProperty,pe=r.unstable_scheduleCallback,Jt=r.unstable_cancelCallback,$e=r.unstable_shouldYield,rl=r.unstable_requestPaint,ft=r.unstable_now,ln=r.unstable_getCurrentPriorityLevel,Nn=r.unstable_ImmediatePriority,An=r.unstable_UserBlockingPriority,Ma=r.unstable_NormalPriority,Ai=r.unstable_LowPriority,ul=r.unstable_IdlePriority,Si=r.log,cl=r.unstable_setDisableYieldValue,Ba=null,mt=null;function Ot(e){if(typeof Si=="function"&&cl(e),mt&&typeof mt.setStrictMode=="function")try{mt.setStrictMode(Ba,e)}catch{}}var lt=Math.clz32?Math.clz32:z,Ti=Math.log,Ei=Math.LN2;function z(e){return e>>>=0,e===0?32:31-(Ti(e)/Ei|0)|0}var B=256,re=262144,Ye=4194304;function yt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function $t(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var o=0,l=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var u=n&134217727;return u!==0?(n=u&~l,n!==0?o=yt(n):(s&=u,s!==0?o=yt(s):a||(a=u&~e,a!==0&&(o=yt(a))))):(u=n&~l,u!==0?o=yt(u):s!==0?o=yt(s):a||(a=n&~e,a!==0&&(o=yt(a)))),o===0?0:t!==0&&t!==o&&(t&l)===0&&(l=o&-o,a=t&-t,l>=a||l===32&&(a&4194048)!==0)?t:o}function Xe(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Dt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mo(){var e=Ye;return Ye<<=1,(Ye&62914560)===0&&(Ye=4194304),e}function Sn(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function ca(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Pr(e,t,a,n,o,l){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var u=e.entanglements,c=e.expirationTimes,p=e.hiddenUpdates;for(a=s&~a;0<a;){var A=31-lt(a),C=1<<A;u[A]=0,c[A]=-1;var b=p[A];if(b!==null)for(p[A]=null,A=0;A<b.length;A++){var k=b[A];k!==null&&(k.lane&=-536870913)}a&=~C}n!==0&&eu(e,n,0),l!==0&&o===0&&e.tag!==0&&(e.suspendedLanes|=l&~(s&~t))}function eu(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-lt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function tu(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-lt(a),o=1<<n;o&t|e[n]&t&&(e[n]|=t),a&=~o}}function au(e,t){var a=t&-t;return a=(a&42)!==0?1:Yi(a),(a&(e.suspendedLanes|t))!==0?0:a}function Yi(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Mi(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function nu(){var e=U.p;return e!==0?e:(e=window.event,e===void 0?32:qh(e.type))}function ou(e,t){var a=U.p;try{return U.p=e,t()}finally{U.p=a}}var Ca=Math.random().toString(36).slice(2),rt="__reactFiber$"+Ca,xt="__reactProps$"+Ca,Tn="__reactContainer$"+Ca,Bi="__reactEvents$"+Ca,wf="__reactListeners$"+Ca,vf="__reactHandles$"+Ca,lu="__reactResources$"+Ca,yo="__reactMarker$"+Ca;function Ci(e){delete e[rt],delete e[xt],delete e[Bi],delete e[wf],delete e[vf]}function En(e){var t=e[rt];if(t)return t;for(var a=e.parentNode;a;){if(t=a[Tn]||a[rt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Ah(e);e!==null;){if(a=e[rt])return a;e=Ah(e)}return t}e=a,a=e.parentNode}return null}function Yn(e){if(e=e[rt]||e[Tn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function go(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function Mn(e){var t=e[lu];return t||(t=e[lu]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function it(e){e[yo]=!0}var iu=new Set,su={};function sn(e,t){Bn(e,t),Bn(e+"Capture",t)}function Bn(e,t){for(su[e]=t,e=0;e<t.length;e++)iu.add(t[e])}var xf=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ru={},uu={};function kf(e){return X.call(uu,e)?!0:X.call(ru,e)?!1:xf.test(e)?uu[e]=!0:(ru[e]=!0,!1)}function dl(e,t,a){if(kf(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function hl(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function da(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}function Rt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function cu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function If(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(s){a=""+s,l.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function zi(e){if(!e._valueTracker){var t=cu(e)?"checked":"value";e._valueTracker=If(e,t,""+e[t])}}function du(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=cu(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function fl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var jf=/[\n"\\]/g;function Ht(e){return e.replace(jf,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ui(e,t,a,n,o,l,s,u){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Rt(t)):e.value!==""+Rt(t)&&(e.value=""+Rt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?Vi(e,s,Rt(t)):a!=null?Vi(e,s,Rt(a)):n!=null&&e.removeAttribute("value"),o==null&&l!=null&&(e.defaultChecked=!!l),o!=null&&(e.checked=o&&typeof o!="function"&&typeof o!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.name=""+Rt(u):e.removeAttribute("name")}function hu(e,t,a,n,o,l,s,u){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||a!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){zi(e);return}a=a!=null?""+Rt(a):"",t=t!=null?""+Rt(t):a,u||t===e.value||(e.value=t),e.defaultValue=t}n=n??o,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=u?e.checked:!!n,e.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),zi(e)}function Vi(e,t,a){t==="number"&&fl(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Cn(e,t,a,n){if(e=e.options,t){t={};for(var o=0;o<a.length;o++)t["$"+a[o]]=!0;for(a=0;a<e.length;a++)o=t.hasOwnProperty("$"+e[a].value),e[a].selected!==o&&(e[a].selected=o),o&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Rt(a),t=null,o=0;o<e.length;o++){if(e[o].value===a){e[o].selected=!0,n&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function fu(e,t,a){if(t!=null&&(t=""+Rt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Rt(a):""}function mu(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(d(92));if(Le(n)){if(1<n.length)throw Error(d(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=Rt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),zi(e)}function zn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Nf=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function yu(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Nf.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function gu(e,t,a){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var o in t)n=t[o],t.hasOwnProperty(o)&&a[o]!==n&&yu(e,o,n)}else for(var l in t)t.hasOwnProperty(l)&&yu(e,l,t[l])}function _i(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Af=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Sf=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ml(e){return Sf.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ha(){}var Oi=null;function Di(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Un=null,Vn=null;function pu(e){var t=Yn(e);if(t&&(e=t.stateNode)){var a=e[xt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ui(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ht(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var o=n[xt]||null;if(!o)throw Error(d(90));Ui(n,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&du(n)}break e;case"textarea":fu(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Cn(e,!!a.multiple,t,!1)}}}var Ri=!1;function bu(e,t,a){if(Ri)return e(t,a);Ri=!0;try{var n=e(t);return n}finally{if(Ri=!1,(Un!==null||Vn!==null)&&(ti(),Un&&(t=Un,e=Vn,Vn=Un=null,pu(t),e)))for(t=0;t<e.length;t++)pu(e[t])}}function po(e,t){var a=e.stateNode;if(a===null)return null;var n=a[xt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(d(231,t,typeof a));return a}var fa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hi=!1;if(fa)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){Hi=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{Hi=!1}var za=null,qi=null,yl=null;function wu(){if(yl)return yl;var e,t=qi,a=t.length,n,o="value"in za?za.value:za.textContent,l=o.length;for(e=0;e<a&&t[e]===o[e];e++);var s=a-e;for(n=1;n<=s&&t[a-n]===o[l-n];n++);return yl=o.slice(e,1<n?1-n:void 0)}function gl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function pl(){return!0}function vu(){return!1}function kt(e){function t(a,n,o,l,s){this._reactName=a,this._targetInst=o,this.type=n,this.nativeEvent=l,this.target=s,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(a=e[u],this[u]=a?a(l):l[u]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?pl:vu,this.isPropagationStopped=vu,this}return V(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),t}var rn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bl=kt(rn),wo=V({},rn,{view:0,detail:0}),Tf=kt(wo),Li,Gi,vo,wl=V({},wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==vo&&(vo&&e.type==="mousemove"?(Li=e.screenX-vo.screenX,Gi=e.screenY-vo.screenY):Gi=Li=0,vo=e),Li)},movementY:function(e){return"movementY"in e?e.movementY:Gi}}),xu=kt(wl),Ef=V({},wl,{dataTransfer:0}),Yf=kt(Ef),Mf=V({},wo,{relatedTarget:0}),Wi=kt(Mf),Bf=V({},rn,{animationName:0,elapsedTime:0,pseudoElement:0}),Cf=kt(Bf),zf=V({},rn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Uf=kt(zf),Vf=V({},rn,{data:0}),ku=kt(Vf),_f={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Of={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Df={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Df[e])?!!t[e]:!1}function Fi(){return Rf}var Hf=V({},wo,{key:function(e){if(e.key){var t=_f[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=gl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Of[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fi,charCode:function(e){return e.type==="keypress"?gl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?gl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),qf=kt(Hf),Lf=V({},wl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Iu=kt(Lf),Gf=V({},wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fi}),Wf=kt(Gf),Ff=V({},rn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Kf=kt(Ff),Xf=V({},wl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Qf=kt(Xf),Zf=V({},rn,{newState:0,oldState:0}),Jf=kt(Zf),$f=[9,13,27,32],Ki=fa&&"CompositionEvent"in window,xo=null;fa&&"documentMode"in document&&(xo=document.documentMode);var Pf=fa&&"TextEvent"in window&&!xo,ju=fa&&(!Ki||xo&&8<xo&&11>=xo),Nu=" ",Au=!1;function Su(e,t){switch(e){case"keyup":return $f.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Tu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var _n=!1;function em(e,t){switch(e){case"compositionend":return Tu(t);case"keypress":return t.which!==32?null:(Au=!0,Nu);case"textInput":return e=t.data,e===Nu&&Au?null:e;default:return null}}function tm(e,t){if(_n)return e==="compositionend"||!Ki&&Su(e,t)?(e=wu(),yl=qi=za=null,_n=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ju&&t.locale!=="ko"?null:t.data;default:return null}}var am={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Eu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!am[e.type]:t==="textarea"}function Yu(e,t,a,n){Un?Vn?Vn.push(n):Vn=[n]:Un=n,t=ri(t,"onChange"),0<t.length&&(a=new bl("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var ko=null,Io=null;function nm(e){hh(e,0)}function vl(e){var t=go(e);if(du(t))return e}function Mu(e,t){if(e==="change")return t}var Bu=!1;if(fa){var Xi;if(fa){var Qi="oninput"in document;if(!Qi){var Cu=document.createElement("div");Cu.setAttribute("oninput","return;"),Qi=typeof Cu.oninput=="function"}Xi=Qi}else Xi=!1;Bu=Xi&&(!document.documentMode||9<document.documentMode)}function zu(){ko&&(ko.detachEvent("onpropertychange",Uu),Io=ko=null)}function Uu(e){if(e.propertyName==="value"&&vl(Io)){var t=[];Yu(t,Io,e,Di(e)),bu(nm,t)}}function om(e,t,a){e==="focusin"?(zu(),ko=t,Io=a,ko.attachEvent("onpropertychange",Uu)):e==="focusout"&&zu()}function lm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return vl(Io)}function im(e,t){if(e==="click")return vl(t)}function sm(e,t){if(e==="input"||e==="change")return vl(t)}function rm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Yt=typeof Object.is=="function"?Object.is:rm;function jo(e,t){if(Yt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var o=a[n];if(!X.call(t,o)||!Yt(e[o],t[o]))return!1}return!0}function Vu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function _u(e,t){var a=Vu(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Vu(a)}}function Ou(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ou(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Du(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=fl(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=fl(e.document)}return t}function Zi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var um=fa&&"documentMode"in document&&11>=document.documentMode,On=null,Ji=null,No=null,$i=!1;function Ru(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;$i||On==null||On!==fl(n)||(n=On,"selectionStart"in n&&Zi(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),No&&jo(No,n)||(No=n,n=ri(Ji,"onSelect"),0<n.length&&(t=new bl("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=On)))}function un(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Dn={animationend:un("Animation","AnimationEnd"),animationiteration:un("Animation","AnimationIteration"),animationstart:un("Animation","AnimationStart"),transitionrun:un("Transition","TransitionRun"),transitionstart:un("Transition","TransitionStart"),transitioncancel:un("Transition","TransitionCancel"),transitionend:un("Transition","TransitionEnd")},Pi={},Hu={};fa&&(Hu=document.createElement("div").style,"AnimationEvent"in window||(delete Dn.animationend.animation,delete Dn.animationiteration.animation,delete Dn.animationstart.animation),"TransitionEvent"in window||delete Dn.transitionend.transition);function cn(e){if(Pi[e])return Pi[e];if(!Dn[e])return e;var t=Dn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Hu)return Pi[e]=t[a];return e}var qu=cn("animationend"),Lu=cn("animationiteration"),Gu=cn("animationstart"),cm=cn("transitionrun"),dm=cn("transitionstart"),hm=cn("transitioncancel"),Wu=cn("transitionend"),Fu=new Map,es="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");es.push("scrollEnd");function Pt(e,t){Fu.set(e,t),sn(t,[e])}var xl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},qt=[],Rn=0,ts=0;function kl(){for(var e=Rn,t=ts=Rn=0;t<e;){var a=qt[t];qt[t++]=null;var n=qt[t];qt[t++]=null;var o=qt[t];qt[t++]=null;var l=qt[t];if(qt[t++]=null,n!==null&&o!==null){var s=n.pending;s===null?o.next=o:(o.next=s.next,s.next=o),n.pending=o}l!==0&&Ku(a,o,l)}}function Il(e,t,a,n){qt[Rn++]=e,qt[Rn++]=t,qt[Rn++]=a,qt[Rn++]=n,ts|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function as(e,t,a,n){return Il(e,t,a,n),jl(e)}function dn(e,t){return Il(e,null,null,t),jl(e)}function Ku(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var o=!1,l=e.return;l!==null;)l.childLanes|=a,n=l.alternate,n!==null&&(n.childLanes|=a),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(o=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,o&&t!==null&&(o=31-lt(a),e=l.hiddenUpdates,n=e[o],n===null?e[o]=[t]:n.push(t),t.lane=a|536870912),l):null}function jl(e){if(50<Ko)throw Ko=0,dr=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Hn={};function fm(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mt(e,t,a,n){return new fm(e,t,a,n)}function ns(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ma(e,t){var a=e.alternate;return a===null?(a=Mt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Xu(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Nl(e,t,a,n,o,l){var s=0;if(n=e,typeof e=="function")ns(e)&&(s=1);else if(typeof e=="string")s=by(e,a,Y.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case He:return e=Mt(31,a,t,o),e.elementType=He,e.lanes=l,e;case q:return hn(a.children,o,l,t);case Ne:s=8,o|=24;break;case _e:return e=Mt(12,a,t,o|2),e.elementType=_e,e.lanes=l,e;case Ee:return e=Mt(13,a,t,o),e.elementType=Ee,e.lanes=l,e;case Ae:return e=Mt(19,a,t,o),e.elementType=Ae,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case se:s=10;break e;case Oe:s=9;break e;case Ve:s=11;break e;case J:s=14;break e;case ge:s=16,n=null;break e}s=29,a=Error(d(130,e===null?"null":typeof e,"")),n=null}return t=Mt(s,a,t,o),t.elementType=e,t.type=n,t.lanes=l,t}function hn(e,t,a,n){return e=Mt(7,e,n,t),e.lanes=a,e}function os(e,t,a){return e=Mt(6,e,null,t),e.lanes=a,e}function Qu(e){var t=Mt(18,null,null,0);return t.stateNode=e,t}function ls(e,t,a){return t=Mt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Zu=new WeakMap;function Lt(e,t){if(typeof e=="object"&&e!==null){var a=Zu.get(e);return a!==void 0?a:(t={value:e,source:t,stack:M(t)},Zu.set(e,t),t)}return{value:e,source:t,stack:M(t)}}var qn=[],Ln=0,Al=null,Ao=0,Gt=[],Wt=0,Ua=null,oa=1,la="";function ya(e,t){qn[Ln++]=Ao,qn[Ln++]=Al,Al=e,Ao=t}function Ju(e,t,a){Gt[Wt++]=oa,Gt[Wt++]=la,Gt[Wt++]=Ua,Ua=e;var n=oa;e=la;var o=32-lt(n)-1;n&=~(1<<o),a+=1;var l=32-lt(t)+o;if(30<l){var s=o-o%5;l=(n&(1<<s)-1).toString(32),n>>=s,o-=s,oa=1<<32-lt(t)+o|a<<o|n,la=l+e}else oa=1<<l|a<<o|n,la=e}function is(e){e.return!==null&&(ya(e,1),Ju(e,1,0))}function ss(e){for(;e===Al;)Al=qn[--Ln],qn[Ln]=null,Ao=qn[--Ln],qn[Ln]=null;for(;e===Ua;)Ua=Gt[--Wt],Gt[Wt]=null,la=Gt[--Wt],Gt[Wt]=null,oa=Gt[--Wt],Gt[Wt]=null}function $u(e,t){Gt[Wt++]=oa,Gt[Wt++]=la,Gt[Wt++]=Ua,oa=t.id,la=t.overflow,Ua=e}var ut=null,De=null,ye=!1,Va=null,Ft=!1,rs=Error(d(519));function _a(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw So(Lt(t,e)),rs}function Pu(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[rt]=e,t[xt]=n,a){case"dialog":he("cancel",t),he("close",t);break;case"iframe":case"object":case"embed":he("load",t);break;case"video":case"audio":for(a=0;a<Qo.length;a++)he(Qo[a],t);break;case"source":he("error",t);break;case"img":case"image":case"link":he("error",t),he("load",t);break;case"details":he("toggle",t);break;case"input":he("invalid",t),hu(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":he("invalid",t);break;case"textarea":he("invalid",t),mu(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||gh(t.textContent,a)?(n.popover!=null&&(he("beforetoggle",t),he("toggle",t)),n.onScroll!=null&&he("scroll",t),n.onScrollEnd!=null&&he("scrollend",t),n.onClick!=null&&(t.onclick=ha),t=!0):t=!1,t||_a(e,!0)}function ec(e){for(ut=e.return;ut;)switch(ut.tag){case 5:case 31:case 13:Ft=!1;return;case 27:case 3:Ft=!0;return;default:ut=ut.return}}function Gn(e){if(e!==ut)return!1;if(!ye)return ec(e),ye=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Ar(e.type,e.memoizedProps)),a=!a),a&&De&&_a(e),ec(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));De=Nh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));De=Nh(e)}else t===27?(t=De,Ja(e.type)?(e=Mr,Mr=null,De=e):De=t):De=ut?Xt(e.stateNode.nextSibling):null;return!0}function fn(){De=ut=null,ye=!1}function us(){var e=Va;return e!==null&&(At===null?At=e:At.push.apply(At,e),Va=null),e}function So(e){Va===null?Va=[e]:Va.push(e)}var cs=h(null),mn=null,ga=null;function Oa(e,t,a){y(cs,t._currentValue),t._currentValue=a}function pa(e){e._currentValue=cs.current,S(cs)}function ds(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function hs(e,t,a,n){var o=e.child;for(o!==null&&(o.return=e);o!==null;){var l=o.dependencies;if(l!==null){var s=o.child;l=l.firstContext;e:for(;l!==null;){var u=l;l=o;for(var c=0;c<t.length;c++)if(u.context===t[c]){l.lanes|=a,u=l.alternate,u!==null&&(u.lanes|=a),ds(l.return,a,e),n||(s=null);break e}l=u.next}}else if(o.tag===18){if(s=o.return,s===null)throw Error(d(341));s.lanes|=a,l=s.alternate,l!==null&&(l.lanes|=a),ds(s,a,e),s=null}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===e){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}}function Wn(e,t,a,n){e=null;for(var o=t,l=!1;o!==null;){if(!l){if((o.flags&524288)!==0)l=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var s=o.alternate;if(s===null)throw Error(d(387));if(s=s.memoizedProps,s!==null){var u=o.type;Yt(o.pendingProps.value,s.value)||(e!==null?e.push(u):e=[u])}}else if(o===le.current){if(s=o.alternate,s===null)throw Error(d(387));s.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(e!==null?e.push(el):e=[el])}o=o.return}e!==null&&hs(t,e,a,n),t.flags|=262144}function Sl(e){for(e=e.firstContext;e!==null;){if(!Yt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function yn(e){mn=e,ga=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ct(e){return tc(mn,e)}function Tl(e,t){return mn===null&&yn(e),tc(e,t)}function tc(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ga===null){if(e===null)throw Error(d(308));ga=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ga=ga.next=t;return a}var mm=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},ym=r.unstable_scheduleCallback,gm=r.unstable_NormalPriority,Pe={$$typeof:se,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fs(){return{controller:new mm,data:new Map,refCount:0}}function To(e){e.refCount--,e.refCount===0&&ym(gm,function(){e.controller.abort()})}var Eo=null,ms=0,Fn=0,Kn=null;function pm(e,t){if(Eo===null){var a=Eo=[];ms=0,Fn=pr(),Kn={status:"pending",value:void 0,then:function(n){a.push(n)}}}return ms++,t.then(ac,ac),t}function ac(){if(--ms===0&&Eo!==null){Kn!==null&&(Kn.status="fulfilled");var e=Eo;Eo=null,Fn=0,Kn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function bm(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(o){a.push(o)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var o=0;o<a.length;o++)(0,a[o])(t)},function(o){for(n.status="rejected",n.reason=o,o=0;o<a.length;o++)(0,a[o])(void 0)}),n}var nc=I.S;I.S=function(e,t){Rd=ft(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&pm(e,t),nc!==null&&nc(e,t)};var gn=h(null);function ys(){var e=gn.current;return e!==null?e:Ue.pooledCache}function El(e,t){t===null?y(gn,gn.current):y(gn,t.pool)}function oc(){var e=ys();return e===null?null:{parent:Pe._currentValue,pool:e}}var Xn=Error(d(460)),gs=Error(d(474)),Yl=Error(d(542)),Ml={then:function(){}};function lc(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ic(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(ha,ha),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,rc(e),e;default:if(typeof t.status=="string")t.then(ha,ha);else{if(e=Ue,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var o=t;o.status="fulfilled",o.value=n}},function(n){if(t.status==="pending"){var o=t;o.status="rejected",o.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,rc(e),e}throw bn=t,Xn}}function pn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(bn=a,Xn):a}}var bn=null;function sc(){if(bn===null)throw Error(d(459));var e=bn;return bn=null,e}function rc(e){if(e===Xn||e===Yl)throw Error(d(483))}var Qn=null,Yo=0;function Bl(e){var t=Yo;return Yo+=1,Qn===null&&(Qn=[]),ic(Qn,e,t)}function Mo(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Cl(e,t){throw t.$$typeof===H?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function uc(e){function t(m,f){if(e){var g=m.deletions;g===null?(m.deletions=[f],m.flags|=16):g.push(f)}}function a(m,f){if(!e)return null;for(;f!==null;)t(m,f),f=f.sibling;return null}function n(m){for(var f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function o(m,f){return m=ma(m,f),m.index=0,m.sibling=null,m}function l(m,f,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<f?(m.flags|=67108866,f):g):(m.flags|=67108866,f)):(m.flags|=1048576,f)}function s(m){return e&&m.alternate===null&&(m.flags|=67108866),m}function u(m,f,g,T){return f===null||f.tag!==6?(f=os(g,m.mode,T),f.return=m,f):(f=o(f,g),f.return=m,f)}function c(m,f,g,T){var $=g.type;return $===q?A(m,f,g.props.children,T,g.key):f!==null&&(f.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===ge&&pn($)===f.type)?(f=o(f,g.props),Mo(f,g),f.return=m,f):(f=Nl(g.type,g.key,g.props,null,m.mode,T),Mo(f,g),f.return=m,f)}function p(m,f,g,T){return f===null||f.tag!==4||f.stateNode.containerInfo!==g.containerInfo||f.stateNode.implementation!==g.implementation?(f=ls(g,m.mode,T),f.return=m,f):(f=o(f,g.children||[]),f.return=m,f)}function A(m,f,g,T,$){return f===null||f.tag!==7?(f=hn(g,m.mode,T,$),f.return=m,f):(f=o(f,g),f.return=m,f)}function C(m,f,g){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=os(""+f,m.mode,g),f.return=m,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Z:return g=Nl(f.type,f.key,f.props,null,m.mode,g),Mo(g,f),g.return=m,g;case oe:return f=ls(f,m.mode,g),f.return=m,f;case ge:return f=pn(f),C(m,f,g)}if(Le(f)||L(f))return f=hn(f,m.mode,g,null),f.return=m,f;if(typeof f.then=="function")return C(m,Bl(f),g);if(f.$$typeof===se)return C(m,Tl(m,f),g);Cl(m,f)}return null}function b(m,f,g,T){var $=f!==null?f.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return $!==null?null:u(m,f,""+g,T);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Z:return g.key===$?c(m,f,g,T):null;case oe:return g.key===$?p(m,f,g,T):null;case ge:return g=pn(g),b(m,f,g,T)}if(Le(g)||L(g))return $!==null?null:A(m,f,g,T,null);if(typeof g.then=="function")return b(m,f,Bl(g),T);if(g.$$typeof===se)return b(m,f,Tl(m,g),T);Cl(m,g)}return null}function k(m,f,g,T,$){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return m=m.get(g)||null,u(f,m,""+T,$);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Z:return m=m.get(T.key===null?g:T.key)||null,c(f,m,T,$);case oe:return m=m.get(T.key===null?g:T.key)||null,p(f,m,T,$);case ge:return T=pn(T),k(m,f,g,T,$)}if(Le(T)||L(T))return m=m.get(g)||null,A(f,m,T,$,null);if(typeof T.then=="function")return k(m,f,g,Bl(T),$);if(T.$$typeof===se)return k(m,f,g,Tl(f,T),$);Cl(f,T)}return null}function F(m,f,g,T){for(var $=null,ve=null,Q=f,ce=f=0,me=null;Q!==null&&ce<g.length;ce++){Q.index>ce?(me=Q,Q=null):me=Q.sibling;var xe=b(m,Q,g[ce],T);if(xe===null){Q===null&&(Q=me);break}e&&Q&&xe.alternate===null&&t(m,Q),f=l(xe,f,ce),ve===null?$=xe:ve.sibling=xe,ve=xe,Q=me}if(ce===g.length)return a(m,Q),ye&&ya(m,ce),$;if(Q===null){for(;ce<g.length;ce++)Q=C(m,g[ce],T),Q!==null&&(f=l(Q,f,ce),ve===null?$=Q:ve.sibling=Q,ve=Q);return ye&&ya(m,ce),$}for(Q=n(Q);ce<g.length;ce++)me=k(Q,m,ce,g[ce],T),me!==null&&(e&&me.alternate!==null&&Q.delete(me.key===null?ce:me.key),f=l(me,f,ce),ve===null?$=me:ve.sibling=me,ve=me);return e&&Q.forEach(function(an){return t(m,an)}),ye&&ya(m,ce),$}function te(m,f,g,T){if(g==null)throw Error(d(151));for(var $=null,ve=null,Q=f,ce=f=0,me=null,xe=g.next();Q!==null&&!xe.done;ce++,xe=g.next()){Q.index>ce?(me=Q,Q=null):me=Q.sibling;var an=b(m,Q,xe.value,T);if(an===null){Q===null&&(Q=me);break}e&&Q&&an.alternate===null&&t(m,Q),f=l(an,f,ce),ve===null?$=an:ve.sibling=an,ve=an,Q=me}if(xe.done)return a(m,Q),ye&&ya(m,ce),$;if(Q===null){for(;!xe.done;ce++,xe=g.next())xe=C(m,xe.value,T),xe!==null&&(f=l(xe,f,ce),ve===null?$=xe:ve.sibling=xe,ve=xe);return ye&&ya(m,ce),$}for(Q=n(Q);!xe.done;ce++,xe=g.next())xe=k(Q,m,ce,xe.value,T),xe!==null&&(e&&xe.alternate!==null&&Q.delete(xe.key===null?ce:xe.key),f=l(xe,f,ce),ve===null?$=xe:ve.sibling=xe,ve=xe);return e&&Q.forEach(function(Ey){return t(m,Ey)}),ye&&ya(m,ce),$}function Ce(m,f,g,T){if(typeof g=="object"&&g!==null&&g.type===q&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Z:e:{for(var $=g.key;f!==null;){if(f.key===$){if($=g.type,$===q){if(f.tag===7){a(m,f.sibling),T=o(f,g.props.children),T.return=m,m=T;break e}}else if(f.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===ge&&pn($)===f.type){a(m,f.sibling),T=o(f,g.props),Mo(T,g),T.return=m,m=T;break e}a(m,f);break}else t(m,f);f=f.sibling}g.type===q?(T=hn(g.props.children,m.mode,T,g.key),T.return=m,m=T):(T=Nl(g.type,g.key,g.props,null,m.mode,T),Mo(T,g),T.return=m,m=T)}return s(m);case oe:e:{for($=g.key;f!==null;){if(f.key===$)if(f.tag===4&&f.stateNode.containerInfo===g.containerInfo&&f.stateNode.implementation===g.implementation){a(m,f.sibling),T=o(f,g.children||[]),T.return=m,m=T;break e}else{a(m,f);break}else t(m,f);f=f.sibling}T=ls(g,m.mode,T),T.return=m,m=T}return s(m);case ge:return g=pn(g),Ce(m,f,g,T)}if(Le(g))return F(m,f,g,T);if(L(g)){if($=L(g),typeof $!="function")throw Error(d(150));return g=$.call(g),te(m,f,g,T)}if(typeof g.then=="function")return Ce(m,f,Bl(g),T);if(g.$$typeof===se)return Ce(m,f,Tl(m,g),T);Cl(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,f!==null&&f.tag===6?(a(m,f.sibling),T=o(f,g),T.return=m,m=T):(a(m,f),T=os(g,m.mode,T),T.return=m,m=T),s(m)):a(m,f)}return function(m,f,g,T){try{Yo=0;var $=Ce(m,f,g,T);return Qn=null,$}catch(Q){if(Q===Xn||Q===Yl)throw Q;var ve=Mt(29,Q,null,m.mode);return ve.lanes=T,ve.return=m,ve}finally{}}}var wn=uc(!0),cc=uc(!1),Da=!1;function ps(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bs(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ra(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ha(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(je&2)!==0){var o=n.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),n.pending=t,t=jl(e),Ku(e,null,a),t}return Il(e,n,t,a),jl(e)}function Bo(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,tu(e,a)}}function ws(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var o=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};l===null?o=l=s:l=l.next=s,a=a.next}while(a!==null);l===null?o=l=t:l=l.next=t}else o=l=t;a={baseState:n.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var vs=!1;function Co(){if(vs){var e=Kn;if(e!==null)throw e}}function zo(e,t,a,n){vs=!1;var o=e.updateQueue;Da=!1;var l=o.firstBaseUpdate,s=o.lastBaseUpdate,u=o.shared.pending;if(u!==null){o.shared.pending=null;var c=u,p=c.next;c.next=null,s===null?l=p:s.next=p,s=c;var A=e.alternate;A!==null&&(A=A.updateQueue,u=A.lastBaseUpdate,u!==s&&(u===null?A.firstBaseUpdate=p:u.next=p,A.lastBaseUpdate=c))}if(l!==null){var C=o.baseState;s=0,A=p=c=null,u=l;do{var b=u.lane&-536870913,k=b!==u.lane;if(k?(fe&b)===b:(n&b)===b){b!==0&&b===Fn&&(vs=!0),A!==null&&(A=A.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{var F=e,te=u;b=t;var Ce=a;switch(te.tag){case 1:if(F=te.payload,typeof F=="function"){C=F.call(Ce,C,b);break e}C=F;break e;case 3:F.flags=F.flags&-65537|128;case 0:if(F=te.payload,b=typeof F=="function"?F.call(Ce,C,b):F,b==null)break e;C=V({},C,b);break e;case 2:Da=!0}}b=u.callback,b!==null&&(e.flags|=64,k&&(e.flags|=8192),k=o.callbacks,k===null?o.callbacks=[b]:k.push(b))}else k={lane:b,tag:u.tag,payload:u.payload,callback:u.callback,next:null},A===null?(p=A=k,c=C):A=A.next=k,s|=b;if(u=u.next,u===null){if(u=o.shared.pending,u===null)break;k=u,u=k.next,k.next=null,o.lastBaseUpdate=k,o.shared.pending=null}}while(!0);A===null&&(c=C),o.baseState=c,o.firstBaseUpdate=p,o.lastBaseUpdate=A,l===null&&(o.shared.lanes=0),Fa|=s,e.lanes=s,e.memoizedState=C}}function dc(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function hc(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)dc(a[e],t)}var Zn=h(null),zl=h(0);function fc(e,t){e=Aa,y(zl,e),y(Zn,t),Aa=e|t.baseLanes}function xs(){y(zl,Aa),y(Zn,Zn.current)}function ks(){Aa=zl.current,S(Zn),S(zl)}var Bt=h(null),Kt=null;function qa(e){var t=e.alternate;y(Qe,Qe.current&1),y(Bt,e),Kt===null&&(t===null||Zn.current!==null||t.memoizedState!==null)&&(Kt=e)}function Is(e){y(Qe,Qe.current),y(Bt,e),Kt===null&&(Kt=e)}function mc(e){e.tag===22?(y(Qe,Qe.current),y(Bt,e),Kt===null&&(Kt=e)):La()}function La(){y(Qe,Qe.current),y(Bt,Bt.current)}function Ct(e){S(Bt),Kt===e&&(Kt=null),S(Qe)}var Qe=h(0);function Ul(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Er(a)||Yr(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ba=0,ue=null,Me=null,et=null,Vl=!1,Jn=!1,vn=!1,_l=0,Uo=0,$n=null,wm=0;function Fe(){throw Error(d(321))}function js(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Yt(e[a],t[a]))return!1;return!0}function Ns(e,t,a,n,o,l){return ba=l,ue=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,I.H=e===null||e.memoizedState===null?Jc:Rs,vn=!1,l=a(n,o),vn=!1,Jn&&(l=gc(t,a,n,o)),yc(e),l}function yc(e){I.H=Oo;var t=Me!==null&&Me.next!==null;if(ba=0,et=Me=ue=null,Vl=!1,Uo=0,$n=null,t)throw Error(d(300));e===null||tt||(e=e.dependencies,e!==null&&Sl(e)&&(tt=!0))}function gc(e,t,a,n){ue=e;var o=0;do{if(Jn&&($n=null),Uo=0,Jn=!1,25<=o)throw Error(d(301));if(o+=1,et=Me=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}I.H=$c,l=t(a,n)}while(Jn);return l}function vm(){var e=I.H,t=e.useState()[0];return t=typeof t.then=="function"?Vo(t):t,e=e.useState()[0],(Me!==null?Me.memoizedState:null)!==e&&(ue.flags|=1024),t}function As(){var e=_l!==0;return _l=0,e}function Ss(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Ts(e){if(Vl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Vl=!1}ba=0,et=Me=ue=null,Jn=!1,Uo=_l=0,$n=null}function pt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return et===null?ue.memoizedState=et=e:et=et.next=e,et}function Ze(){if(Me===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var t=et===null?ue.memoizedState:et.next;if(t!==null)et=t,Me=e;else{if(e===null)throw ue.alternate===null?Error(d(467)):Error(d(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},et===null?ue.memoizedState=et=e:et=et.next=e}return et}function Ol(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(e){var t=Uo;return Uo+=1,$n===null&&($n=[]),e=ic($n,e,t),t=ue,(et===null?t.memoizedState:et.next)===null&&(t=t.alternate,I.H=t===null||t.memoizedState===null?Jc:Rs),e}function Dl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Vo(e);if(e.$$typeof===se)return ct(e)}throw Error(d(438,String(e)))}function Es(e){var t=null,a=ue.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=ue.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(o){return o.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Ol(),ue.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=K;return t.index++,a}function wa(e,t){return typeof t=="function"?t(e):t}function Rl(e){var t=Ze();return Ys(t,Me,e)}function Ys(e,t,a){var n=e.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=a;var o=e.baseQueue,l=n.pending;if(l!==null){if(o!==null){var s=o.next;o.next=l.next,l.next=s}t.baseQueue=o=l,n.pending=null}if(l=e.baseState,o===null)e.memoizedState=l;else{t=o.next;var u=s=null,c=null,p=t,A=!1;do{var C=p.lane&-536870913;if(C!==p.lane?(fe&C)===C:(ba&C)===C){var b=p.revertLane;if(b===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),C===Fn&&(A=!0);else if((ba&b)===b){p=p.next,b===Fn&&(A=!0);continue}else C={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},c===null?(u=c=C,s=l):c=c.next=C,ue.lanes|=b,Fa|=b;C=p.action,vn&&a(l,C),l=p.hasEagerState?p.eagerState:a(l,C)}else b={lane:C,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},c===null?(u=c=b,s=l):c=c.next=b,ue.lanes|=C,Fa|=C;p=p.next}while(p!==null&&p!==t);if(c===null?s=l:c.next=u,!Yt(l,e.memoizedState)&&(tt=!0,A&&(a=Kn,a!==null)))throw a;e.memoizedState=l,e.baseState=s,e.baseQueue=c,n.lastRenderedState=l}return o===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Ms(e){var t=Ze(),a=t.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=e;var n=a.dispatch,o=a.pending,l=t.memoizedState;if(o!==null){a.pending=null;var s=o=o.next;do l=e(l,s.action),s=s.next;while(s!==o);Yt(l,t.memoizedState)||(tt=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function pc(e,t,a){var n=ue,o=Ze(),l=ye;if(l){if(a===void 0)throw Error(d(407));a=a()}else a=t();var s=!Yt((Me||o).memoizedState,a);if(s&&(o.memoizedState=a,tt=!0),o=o.queue,zs(vc.bind(null,n,o,e),[e]),o.getSnapshot!==t||s||et!==null&&et.memoizedState.tag&1){if(n.flags|=2048,Pn(9,{destroy:void 0},wc.bind(null,n,o,a,t),null),Ue===null)throw Error(d(349));l||(ba&127)!==0||bc(n,t,a)}return a}function bc(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ue.updateQueue,t===null?(t=Ol(),ue.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function wc(e,t,a,n){t.value=a,t.getSnapshot=n,xc(t)&&kc(e)}function vc(e,t,a){return a(function(){xc(t)&&kc(e)})}function xc(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Yt(e,a)}catch{return!0}}function kc(e){var t=dn(e,2);t!==null&&St(t,e,2)}function Bs(e){var t=pt();if(typeof e=="function"){var a=e;if(e=a(),vn){Ot(!0);try{a()}finally{Ot(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:e},t}function Ic(e,t,a,n){return e.baseState=a,Ys(e,Me,typeof n=="function"?n:wa)}function xm(e,t,a,n,o){if(Ll(e))throw Error(d(485));if(e=t.action,e!==null){var l={payload:o,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){l.listeners.push(s)}};I.T!==null?a(!0):l.isTransition=!1,n(l),a=t.pending,a===null?(l.next=t.pending=l,jc(t,l)):(l.next=a.next,t.pending=a.next=l)}}function jc(e,t){var a=t.action,n=t.payload,o=e.state;if(t.isTransition){var l=I.T,s={};I.T=s;try{var u=a(o,n),c=I.S;c!==null&&c(s,u),Nc(e,t,u)}catch(p){Cs(e,t,p)}finally{l!==null&&s.types!==null&&(l.types=s.types),I.T=l}}else try{l=a(o,n),Nc(e,t,l)}catch(p){Cs(e,t,p)}}function Nc(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Ac(e,t,n)},function(n){return Cs(e,t,n)}):Ac(e,t,a)}function Ac(e,t,a){t.status="fulfilled",t.value=a,Sc(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,jc(e,a)))}function Cs(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,Sc(t),t=t.next;while(t!==n)}e.action=null}function Sc(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Tc(e,t){return t}function Ec(e,t){if(ye){var a=Ue.formState;if(a!==null){e:{var n=ue;if(ye){if(De){t:{for(var o=De,l=Ft;o.nodeType!==8;){if(!l){o=null;break t}if(o=Xt(o.nextSibling),o===null){o=null;break t}}l=o.data,o=l==="F!"||l==="F"?o:null}if(o){De=Xt(o.nextSibling),n=o.data==="F!";break e}}_a(n)}n=!1}n&&(t=a[0])}}return a=pt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tc,lastRenderedState:t},a.queue=n,a=Xc.bind(null,ue,n),n.dispatch=a,n=Bs(!1),l=Ds.bind(null,ue,!1,n.queue),n=pt(),o={state:t,dispatch:null,action:e,pending:null},n.queue=o,a=xm.bind(null,ue,o,l,a),o.dispatch=a,n.memoizedState=e,[t,a,!1]}function Yc(e){var t=Ze();return Mc(t,Me,e)}function Mc(e,t,a){if(t=Ys(e,t,Tc)[0],e=Rl(wa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Vo(t)}catch(s){throw s===Xn?Yl:s}else n=t;t=Ze();var o=t.queue,l=o.dispatch;return a!==t.memoizedState&&(ue.flags|=2048,Pn(9,{destroy:void 0},km.bind(null,o,a),null)),[n,l,e]}function km(e,t){e.action=t}function Bc(e){var t=Ze(),a=Me;if(a!==null)return Mc(t,a,e);Ze(),t=t.memoizedState,a=Ze();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Pn(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=ue.updateQueue,t===null&&(t=Ol(),ue.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Cc(){return Ze().memoizedState}function Hl(e,t,a,n){var o=pt();ue.flags|=e,o.memoizedState=Pn(1|t,{destroy:void 0},a,n===void 0?null:n)}function ql(e,t,a,n){var o=Ze();n=n===void 0?null:n;var l=o.memoizedState.inst;Me!==null&&n!==null&&js(n,Me.memoizedState.deps)?o.memoizedState=Pn(t,l,a,n):(ue.flags|=e,o.memoizedState=Pn(1|t,l,a,n))}function zc(e,t){Hl(8390656,8,e,t)}function zs(e,t){ql(2048,8,e,t)}function Im(e){ue.flags|=4;var t=ue.updateQueue;if(t===null)t=Ol(),ue.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Uc(e){var t=Ze().memoizedState;return Im({ref:t,nextImpl:e}),function(){if((je&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function Vc(e,t){return ql(4,2,e,t)}function _c(e,t){return ql(4,4,e,t)}function Oc(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Dc(e,t,a){a=a!=null?a.concat([e]):null,ql(4,4,Oc.bind(null,t,e),a)}function Us(){}function Rc(e,t){var a=Ze();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&js(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function Hc(e,t){var a=Ze();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&js(t,n[1]))return n[0];if(n=e(),vn){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[n,t],n}function Vs(e,t,a){return a===void 0||(ba&1073741824)!==0&&(fe&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=qd(),ue.lanes|=e,Fa|=e,a)}function qc(e,t,a,n){return Yt(a,t)?a:Zn.current!==null?(e=Vs(e,a,n),Yt(e,t)||(tt=!0),e):(ba&42)===0||(ba&1073741824)!==0&&(fe&261930)===0?(tt=!0,e.memoizedState=a):(e=qd(),ue.lanes|=e,Fa|=e,t)}function Lc(e,t,a,n,o){var l=U.p;U.p=l!==0&&8>l?l:8;var s=I.T,u={};I.T=u,Ds(e,!1,t,a);try{var c=o(),p=I.S;if(p!==null&&p(u,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var A=bm(c,n);_o(e,t,A,Vt(e))}else _o(e,t,n,Vt(e))}catch(C){_o(e,t,{then:function(){},status:"rejected",reason:C},Vt())}finally{U.p=l,s!==null&&u.types!==null&&(s.types=u.types),I.T=s}}function jm(){}function _s(e,t,a,n){if(e.tag!==5)throw Error(d(476));var o=Gc(e).queue;Lc(e,o,t,G,a===null?jm:function(){return Wc(e),a(n)})}function Gc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:G,baseState:G,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:G},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Wc(e){var t=Gc(e);t.next===null&&(t=e.alternate.memoizedState),_o(e,t.next.queue,{},Vt())}function Os(){return ct(el)}function Fc(){return Ze().memoizedState}function Kc(){return Ze().memoizedState}function Nm(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Vt();e=Ra(a);var n=Ha(t,e,a);n!==null&&(St(n,t,a),Bo(n,t,a)),t={cache:fs()},e.payload=t;return}t=t.return}}function Am(e,t,a){var n=Vt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ll(e)?Qc(t,a):(a=as(e,t,a,n),a!==null&&(St(a,e,n),Zc(a,t,n)))}function Xc(e,t,a){var n=Vt();_o(e,t,a,n)}function _o(e,t,a,n){var o={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ll(e))Qc(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var s=t.lastRenderedState,u=l(s,a);if(o.hasEagerState=!0,o.eagerState=u,Yt(u,s))return Il(e,t,o,0),Ue===null&&kl(),!1}catch{}finally{}if(a=as(e,t,o,n),a!==null)return St(a,e,n),Zc(a,t,n),!0}return!1}function Ds(e,t,a,n){if(n={lane:2,revertLane:pr(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ll(e)){if(t)throw Error(d(479))}else t=as(e,a,n,2),t!==null&&St(t,e,2)}function Ll(e){var t=e.alternate;return e===ue||t!==null&&t===ue}function Qc(e,t){Jn=Vl=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Zc(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,tu(e,a)}}var Oo={readContext:ct,use:Dl,useCallback:Fe,useContext:Fe,useEffect:Fe,useImperativeHandle:Fe,useLayoutEffect:Fe,useInsertionEffect:Fe,useMemo:Fe,useReducer:Fe,useRef:Fe,useState:Fe,useDebugValue:Fe,useDeferredValue:Fe,useTransition:Fe,useSyncExternalStore:Fe,useId:Fe,useHostTransitionStatus:Fe,useFormState:Fe,useActionState:Fe,useOptimistic:Fe,useMemoCache:Fe,useCacheRefresh:Fe};Oo.useEffectEvent=Fe;var Jc={readContext:ct,use:Dl,useCallback:function(e,t){return pt().memoizedState=[e,t===void 0?null:t],e},useContext:ct,useEffect:zc,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Hl(4194308,4,Oc.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Hl(4194308,4,e,t)},useInsertionEffect:function(e,t){Hl(4,2,e,t)},useMemo:function(e,t){var a=pt();t=t===void 0?null:t;var n=e();if(vn){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=pt();if(a!==void 0){var o=a(t);if(vn){Ot(!0);try{a(t)}finally{Ot(!1)}}}else o=t;return n.memoizedState=n.baseState=o,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:o},n.queue=e,e=e.dispatch=Am.bind(null,ue,e),[n.memoizedState,e]},useRef:function(e){var t=pt();return e={current:e},t.memoizedState=e},useState:function(e){e=Bs(e);var t=e.queue,a=Xc.bind(null,ue,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Us,useDeferredValue:function(e,t){var a=pt();return Vs(a,e,t)},useTransition:function(){var e=Bs(!1);return e=Lc.bind(null,ue,e.queue,!0,!1),pt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=ue,o=pt();if(ye){if(a===void 0)throw Error(d(407));a=a()}else{if(a=t(),Ue===null)throw Error(d(349));(fe&127)!==0||bc(n,t,a)}o.memoizedState=a;var l={value:a,getSnapshot:t};return o.queue=l,zc(vc.bind(null,n,l,e),[e]),n.flags|=2048,Pn(9,{destroy:void 0},wc.bind(null,n,l,a,t),null),a},useId:function(){var e=pt(),t=Ue.identifierPrefix;if(ye){var a=la,n=oa;a=(n&~(1<<32-lt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=_l++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=wm++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Os,useFormState:Ec,useActionState:Ec,useOptimistic:function(e){var t=pt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Ds.bind(null,ue,!0,a),a.dispatch=t,[e,t]},useMemoCache:Es,useCacheRefresh:function(){return pt().memoizedState=Nm.bind(null,ue)},useEffectEvent:function(e){var t=pt(),a={impl:e};return t.memoizedState=a,function(){if((je&2)!==0)throw Error(d(440));return a.impl.apply(void 0,arguments)}}},Rs={readContext:ct,use:Dl,useCallback:Rc,useContext:ct,useEffect:zs,useImperativeHandle:Dc,useInsertionEffect:Vc,useLayoutEffect:_c,useMemo:Hc,useReducer:Rl,useRef:Cc,useState:function(){return Rl(wa)},useDebugValue:Us,useDeferredValue:function(e,t){var a=Ze();return qc(a,Me.memoizedState,e,t)},useTransition:function(){var e=Rl(wa)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:Vo(e),t]},useSyncExternalStore:pc,useId:Fc,useHostTransitionStatus:Os,useFormState:Yc,useActionState:Yc,useOptimistic:function(e,t){var a=Ze();return Ic(a,Me,e,t)},useMemoCache:Es,useCacheRefresh:Kc};Rs.useEffectEvent=Uc;var $c={readContext:ct,use:Dl,useCallback:Rc,useContext:ct,useEffect:zs,useImperativeHandle:Dc,useInsertionEffect:Vc,useLayoutEffect:_c,useMemo:Hc,useReducer:Ms,useRef:Cc,useState:function(){return Ms(wa)},useDebugValue:Us,useDeferredValue:function(e,t){var a=Ze();return Me===null?Vs(a,e,t):qc(a,Me.memoizedState,e,t)},useTransition:function(){var e=Ms(wa)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:Vo(e),t]},useSyncExternalStore:pc,useId:Fc,useHostTransitionStatus:Os,useFormState:Bc,useActionState:Bc,useOptimistic:function(e,t){var a=Ze();return Me!==null?Ic(a,Me,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Es,useCacheRefresh:Kc};$c.useEffectEvent=Uc;function Hs(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:V({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var qs={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Vt(),o=Ra(n);o.payload=t,a!=null&&(o.callback=a),t=Ha(e,o,n),t!==null&&(St(t,e,n),Bo(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Vt(),o=Ra(n);o.tag=1,o.payload=t,a!=null&&(o.callback=a),t=Ha(e,o,n),t!==null&&(St(t,e,n),Bo(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Vt(),n=Ra(a);n.tag=2,t!=null&&(n.callback=t),t=Ha(e,n,a),t!==null&&(St(t,e,a),Bo(t,e,a))}};function Pc(e,t,a,n,o,l,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,s):t.prototype&&t.prototype.isPureReactComponent?!jo(a,n)||!jo(o,l):!0}function ed(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&qs.enqueueReplaceState(t,t.state,null)}function xn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=V({},a));for(var o in e)a[o]===void 0&&(a[o]=e[o])}return a}function td(e){xl(e)}function ad(e){console.error(e)}function nd(e){xl(e)}function Gl(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function od(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function Ls(e,t,a){return a=Ra(a),a.tag=3,a.payload={element:null},a.callback=function(){Gl(e,t)},a}function ld(e){return e=Ra(e),e.tag=3,e}function id(e,t,a,n){var o=a.type.getDerivedStateFromError;if(typeof o=="function"){var l=n.value;e.payload=function(){return o(l)},e.callback=function(){od(t,a,n)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){od(t,a,n),typeof o!="function"&&(Ka===null?Ka=new Set([this]):Ka.add(this));var u=n.stack;this.componentDidCatch(n.value,{componentStack:u!==null?u:""})})}function Sm(e,t,a,n,o){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Wn(t,a,o,!0),a=Bt.current,a!==null){switch(a.tag){case 31:case 13:return Kt===null?ai():a.alternate===null&&Ke===0&&(Ke=3),a.flags&=-257,a.flags|=65536,a.lanes=o,n===Ml?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),mr(e,n,o)),!1;case 22:return a.flags|=65536,n===Ml?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),mr(e,n,o)),!1}throw Error(d(435,a.tag))}return mr(e,n,o),ai(),!1}if(ye)return t=Bt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=o,n!==rs&&(e=Error(d(422),{cause:n}),So(Lt(e,a)))):(n!==rs&&(t=Error(d(423),{cause:n}),So(Lt(t,a))),e=e.current.alternate,e.flags|=65536,o&=-o,e.lanes|=o,n=Lt(n,a),o=Ls(e.stateNode,n,o),ws(e,o),Ke!==4&&(Ke=2)),!1;var l=Error(d(520),{cause:n});if(l=Lt(l,a),Fo===null?Fo=[l]:Fo.push(l),Ke!==4&&(Ke=2),t===null)return!0;n=Lt(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=o&-o,a.lanes|=e,e=Ls(a.stateNode,n,e),ws(a,e),!1;case 1:if(t=a.type,l=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(Ka===null||!Ka.has(l))))return a.flags|=65536,o&=-o,a.lanes|=o,o=ld(o),id(o,e,a,n),ws(a,o),!1}a=a.return}while(a!==null);return!1}var Gs=Error(d(461)),tt=!1;function dt(e,t,a,n){t.child=e===null?cc(t,null,a,n):wn(t,e.child,a,n)}function sd(e,t,a,n,o){a=a.render;var l=t.ref;if("ref"in n){var s={};for(var u in n)u!=="ref"&&(s[u]=n[u])}else s=n;return yn(t),n=Ns(e,t,a,s,l,o),u=As(),e!==null&&!tt?(Ss(e,t,o),va(e,t,o)):(ye&&u&&is(t),t.flags|=1,dt(e,t,n,o),t.child)}function rd(e,t,a,n,o){if(e===null){var l=a.type;return typeof l=="function"&&!ns(l)&&l.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=l,ud(e,t,l,n,o)):(e=Nl(a.type,null,n,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!$s(e,o)){var s=l.memoizedProps;if(a=a.compare,a=a!==null?a:jo,a(s,n)&&e.ref===t.ref)return va(e,t,o)}return t.flags|=1,e=ma(l,n),e.ref=t.ref,e.return=t,t.child=e}function ud(e,t,a,n,o){if(e!==null){var l=e.memoizedProps;if(jo(l,n)&&e.ref===t.ref)if(tt=!1,t.pendingProps=n=l,$s(e,o))(e.flags&131072)!==0&&(tt=!0);else return t.lanes=e.lanes,va(e,t,o)}return Ws(e,t,a,n,o)}function cd(e,t,a,n){var o=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|a:a,e!==null){for(n=t.child=e.child,o=0;n!==null;)o=o|n.lanes|n.childLanes,n=n.sibling;n=o&~l}else n=0,t.child=null;return dd(e,t,l,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&El(t,l!==null?l.cachePool:null),l!==null?fc(t,l):xs(),mc(t);else return n=t.lanes=536870912,dd(e,t,l!==null?l.baseLanes|a:a,a,n)}else l!==null?(El(t,l.cachePool),fc(t,l),La(),t.memoizedState=null):(e!==null&&El(t,null),xs(),La());return dt(e,t,o,a),t.child}function Do(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function dd(e,t,a,n,o){var l=ys();return l=l===null?null:{parent:Pe._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&El(t,null),xs(),mc(t),e!==null&&Wn(e,t,n,!0),t.childLanes=o,null}function Wl(e,t){return t=Kl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function hd(e,t,a){return wn(t,e.child,null,a),e=Wl(t,t.pendingProps),e.flags|=2,Ct(t),t.memoizedState=null,e}function Tm(e,t,a){var n=t.pendingProps,o=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ye){if(n.mode==="hidden")return e=Wl(t,n),t.lanes=536870912,Do(null,e);if(Is(t),(e=De)?(e=jh(e,Ft),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ua!==null?{id:oa,overflow:la}:null,retryLane:536870912,hydrationErrors:null},a=Qu(e),a.return=t,t.child=a,ut=t,De=null)):e=null,e===null)throw _a(t);return t.lanes=536870912,null}return Wl(t,n)}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(Is(t),o)if(t.flags&256)t.flags&=-257,t=hd(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(tt||Wn(e,t,a,!1),o=(a&e.childLanes)!==0,tt||o){if(n=Ue,n!==null&&(s=au(n,a),s!==0&&s!==l.retryLane))throw l.retryLane=s,dn(e,s),St(n,e,s),Gs;ai(),t=hd(e,t,a)}else e=l.treeContext,De=Xt(s.nextSibling),ut=t,ye=!0,Va=null,Ft=!1,e!==null&&$u(t,e),t=Wl(t,n),t.flags|=4096;return t}return e=ma(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Fl(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(d(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Ws(e,t,a,n,o){return yn(t),a=Ns(e,t,a,n,void 0,o),n=As(),e!==null&&!tt?(Ss(e,t,o),va(e,t,o)):(ye&&n&&is(t),t.flags|=1,dt(e,t,a,o),t.child)}function fd(e,t,a,n,o,l){return yn(t),t.updateQueue=null,a=gc(t,n,a,o),yc(e),n=As(),e!==null&&!tt?(Ss(e,t,l),va(e,t,l)):(ye&&n&&is(t),t.flags|=1,dt(e,t,a,l),t.child)}function md(e,t,a,n,o){if(yn(t),t.stateNode===null){var l=Hn,s=a.contextType;typeof s=="object"&&s!==null&&(l=ct(s)),l=new a(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=qs,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},ps(t),s=a.contextType,l.context=typeof s=="object"&&s!==null?ct(s):Hn,l.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Hs(t,a,s,n),l.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(s=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),s!==l.state&&qs.enqueueReplaceState(l,l.state,null),zo(t,n,l,o),Co(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var u=t.memoizedProps,c=xn(a,u);l.props=c;var p=l.context,A=a.contextType;s=Hn,typeof A=="object"&&A!==null&&(s=ct(A));var C=a.getDerivedStateFromProps;A=typeof C=="function"||typeof l.getSnapshotBeforeUpdate=="function",u=t.pendingProps!==u,A||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u||p!==s)&&ed(t,l,n,s),Da=!1;var b=t.memoizedState;l.state=b,zo(t,n,l,o),Co(),p=t.memoizedState,u||b!==p||Da?(typeof C=="function"&&(Hs(t,a,C,n),p=t.memoizedState),(c=Da||Pc(t,a,c,n,b,p,s))?(A||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=p),l.props=n,l.state=p,l.context=s,n=c):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,bs(e,t),s=t.memoizedProps,A=xn(a,s),l.props=A,C=t.pendingProps,b=l.context,p=a.contextType,c=Hn,typeof p=="object"&&p!==null&&(c=ct(p)),u=a.getDerivedStateFromProps,(p=typeof u=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==C||b!==c)&&ed(t,l,n,c),Da=!1,b=t.memoizedState,l.state=b,zo(t,n,l,o),Co();var k=t.memoizedState;s!==C||b!==k||Da||e!==null&&e.dependencies!==null&&Sl(e.dependencies)?(typeof u=="function"&&(Hs(t,a,u,n),k=t.memoizedState),(A=Da||Pc(t,a,A,n,b,k,c)||e!==null&&e.dependencies!==null&&Sl(e.dependencies))?(p||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,k,c),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,k,c)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=k),l.props=n,l.state=k,l.context=c,n=A):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,Fl(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=wn(t,e.child,null,o),t.child=wn(t,null,a,o)):dt(e,t,a,o),t.memoizedState=l.state,e=t.child):e=va(e,t,o),e}function yd(e,t,a,n){return fn(),t.flags|=256,dt(e,t,a,n),t.child}var Fs={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ks(e){return{baseLanes:e,cachePool:oc()}}function Xs(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Ut),e}function gd(e,t,a){var n=t.pendingProps,o=!1,l=(t.flags&128)!==0,s;if((s=l)||(s=e!==null&&e.memoizedState===null?!1:(Qe.current&2)!==0),s&&(o=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(ye){if(o?qa(t):La(),(e=De)?(e=jh(e,Ft),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ua!==null?{id:oa,overflow:la}:null,retryLane:536870912,hydrationErrors:null},a=Qu(e),a.return=t,t.child=a,ut=t,De=null)):e=null,e===null)throw _a(t);return Yr(e)?t.lanes=32:t.lanes=536870912,null}var u=n.children;return n=n.fallback,o?(La(),o=t.mode,u=Kl({mode:"hidden",children:u},o),n=hn(n,o,a,null),u.return=t,n.return=t,u.sibling=n,t.child=u,n=t.child,n.memoizedState=Ks(a),n.childLanes=Xs(e,s,a),t.memoizedState=Fs,Do(null,n)):(qa(t),Qs(t,u))}var c=e.memoizedState;if(c!==null&&(u=c.dehydrated,u!==null)){if(l)t.flags&256?(qa(t),t.flags&=-257,t=Zs(e,t,a)):t.memoizedState!==null?(La(),t.child=e.child,t.flags|=128,t=null):(La(),u=n.fallback,o=t.mode,n=Kl({mode:"visible",children:n.children},o),u=hn(u,o,a,null),u.flags|=2,n.return=t,u.return=t,n.sibling=u,t.child=n,wn(t,e.child,null,a),n=t.child,n.memoizedState=Ks(a),n.childLanes=Xs(e,s,a),t.memoizedState=Fs,t=Do(null,n));else if(qa(t),Yr(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var p=s.dgst;s=p,n=Error(d(419)),n.stack="",n.digest=s,So({value:n,source:null,stack:null}),t=Zs(e,t,a)}else if(tt||Wn(e,t,a,!1),s=(a&e.childLanes)!==0,tt||s){if(s=Ue,s!==null&&(n=au(s,a),n!==0&&n!==c.retryLane))throw c.retryLane=n,dn(e,n),St(s,e,n),Gs;Er(u)||ai(),t=Zs(e,t,a)}else Er(u)?(t.flags|=192,t.child=e.child,t=null):(e=c.treeContext,De=Xt(u.nextSibling),ut=t,ye=!0,Va=null,Ft=!1,e!==null&&$u(t,e),t=Qs(t,n.children),t.flags|=4096);return t}return o?(La(),u=n.fallback,o=t.mode,c=e.child,p=c.sibling,n=ma(c,{mode:"hidden",children:n.children}),n.subtreeFlags=c.subtreeFlags&65011712,p!==null?u=ma(p,u):(u=hn(u,o,a,null),u.flags|=2),u.return=t,n.return=t,n.sibling=u,t.child=n,Do(null,n),n=t.child,u=e.child.memoizedState,u===null?u=Ks(a):(o=u.cachePool,o!==null?(c=Pe._currentValue,o=o.parent!==c?{parent:c,pool:c}:o):o=oc(),u={baseLanes:u.baseLanes|a,cachePool:o}),n.memoizedState=u,n.childLanes=Xs(e,s,a),t.memoizedState=Fs,Do(e.child,n)):(qa(t),a=e.child,e=a.sibling,a=ma(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function Qs(e,t){return t=Kl({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Kl(e,t){return e=Mt(22,e,null,t),e.lanes=0,e}function Zs(e,t,a){return wn(t,e.child,null,a),e=Qs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function pd(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),ds(e.return,t,a)}function Js(e,t,a,n,o,l){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:o,treeForkCount:l}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=a,s.tailMode=o,s.treeForkCount=l)}function bd(e,t,a){var n=t.pendingProps,o=n.revealOrder,l=n.tail;n=n.children;var s=Qe.current,u=(s&2)!==0;if(u?(s=s&1|2,t.flags|=128):s&=1,y(Qe,s),dt(e,t,n,a),n=ye?Ao:0,!u&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&pd(e,a,t);else if(e.tag===19)pd(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(o){case"forwards":for(a=t.child,o=null;a!==null;)e=a.alternate,e!==null&&Ul(e)===null&&(o=a),a=a.sibling;a=o,a===null?(o=t.child,t.child=null):(o=a.sibling,a.sibling=null),Js(t,!1,o,a,l,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Ul(e)===null){t.child=o;break}e=o.sibling,o.sibling=a,a=o,o=e}Js(t,!0,a,null,l,n);break;case"together":Js(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function va(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Fa|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Wn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,a=ma(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=ma(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function $s(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Sl(e)))}function Em(e,t,a){switch(t.tag){case 3:We(t,t.stateNode.containerInfo),Oa(t,Pe,e.memoizedState.cache),fn();break;case 27:case 5:Et(t);break;case 4:We(t,t.stateNode.containerInfo);break;case 10:Oa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Is(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(qa(t),t.flags|=128,null):(a&t.child.childLanes)!==0?gd(e,t,a):(qa(t),e=va(e,t,a),e!==null?e.sibling:null);qa(t);break;case 19:var o=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(Wn(e,t,a,!1),n=(a&t.childLanes)!==0),o){if(n)return bd(e,t,a);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),y(Qe,Qe.current),n)break;return null;case 22:return t.lanes=0,cd(e,t,a,t.pendingProps);case 24:Oa(t,Pe,e.memoizedState.cache)}return va(e,t,a)}function wd(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)tt=!0;else{if(!$s(e,a)&&(t.flags&128)===0)return tt=!1,Em(e,t,a);tt=(e.flags&131072)!==0}else tt=!1,ye&&(t.flags&1048576)!==0&&Ju(t,Ao,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=pn(t.elementType),t.type=e,typeof e=="function")ns(e)?(n=xn(e,n),t.tag=1,t=md(null,t,e,n,a)):(t.tag=0,t=Ws(null,t,e,n,a));else{if(e!=null){var o=e.$$typeof;if(o===Ve){t.tag=11,t=sd(null,t,e,n,a);break e}else if(o===J){t.tag=14,t=rd(null,t,e,n,a);break e}}throw t=be(e)||e,Error(d(306,t,""))}}return t;case 0:return Ws(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,o=xn(n,t.pendingProps),md(e,t,n,o,a);case 3:e:{if(We(t,t.stateNode.containerInfo),e===null)throw Error(d(387));n=t.pendingProps;var l=t.memoizedState;o=l.element,bs(e,t),zo(t,n,null,a);var s=t.memoizedState;if(n=s.cache,Oa(t,Pe,n),n!==l.cache&&hs(t,[Pe],a,!0),Co(),n=s.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=yd(e,t,n,a);break e}else if(n!==o){o=Lt(Error(d(424)),t),So(o),t=yd(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(De=Xt(e.firstChild),ut=t,ye=!0,Va=null,Ft=!0,a=cc(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(fn(),n===o){t=va(e,t,a);break e}dt(e,t,n,a)}t=t.child}return t;case 26:return Fl(e,t),e===null?(a=Yh(t.type,null,t.pendingProps,null))?t.memoizedState=a:ye||(a=t.type,e=t.pendingProps,n=ui(ne.current).createElement(a),n[rt]=t,n[xt]=e,ht(n,a,e),it(n),t.stateNode=n):t.memoizedState=Yh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Et(t),e===null&&ye&&(n=t.stateNode=Sh(t.type,t.pendingProps,ne.current),ut=t,Ft=!0,o=De,Ja(t.type)?(Mr=o,De=Xt(n.firstChild)):De=o),dt(e,t,t.pendingProps.children,a),Fl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ye&&((o=n=De)&&(n=ly(n,t.type,t.pendingProps,Ft),n!==null?(t.stateNode=n,ut=t,De=Xt(n.firstChild),Ft=!1,o=!0):o=!1),o||_a(t)),Et(t),o=t.type,l=t.pendingProps,s=e!==null?e.memoizedProps:null,n=l.children,Ar(o,l)?n=null:s!==null&&Ar(o,s)&&(t.flags|=32),t.memoizedState!==null&&(o=Ns(e,t,vm,null,null,a),el._currentValue=o),Fl(e,t),dt(e,t,n,a),t.child;case 6:return e===null&&ye&&((e=a=De)&&(a=iy(a,t.pendingProps,Ft),a!==null?(t.stateNode=a,ut=t,De=null,e=!0):e=!1),e||_a(t)),null;case 13:return gd(e,t,a);case 4:return We(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=wn(t,null,n,a):dt(e,t,n,a),t.child;case 11:return sd(e,t,t.type,t.pendingProps,a);case 7:return dt(e,t,t.pendingProps,a),t.child;case 8:return dt(e,t,t.pendingProps.children,a),t.child;case 12:return dt(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,Oa(t,t.type,n.value),dt(e,t,n.children,a),t.child;case 9:return o=t.type._context,n=t.pendingProps.children,yn(t),o=ct(o),n=n(o),t.flags|=1,dt(e,t,n,a),t.child;case 14:return rd(e,t,t.type,t.pendingProps,a);case 15:return ud(e,t,t.type,t.pendingProps,a);case 19:return bd(e,t,a);case 31:return Tm(e,t,a);case 22:return cd(e,t,a,t.pendingProps);case 24:return yn(t),n=ct(Pe),e===null?(o=ys(),o===null&&(o=Ue,l=fs(),o.pooledCache=l,l.refCount++,l!==null&&(o.pooledCacheLanes|=a),o=l),t.memoizedState={parent:n,cache:o},ps(t),Oa(t,Pe,o)):((e.lanes&a)!==0&&(bs(e,t),zo(t,null,null,a),Co()),o=e.memoizedState,l=t.memoizedState,o.parent!==n?(o={parent:n,cache:n},t.memoizedState=o,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=o),Oa(t,Pe,n)):(n=l.cache,Oa(t,Pe,n),n!==o.cache&&hs(t,[Pe],a,!0))),dt(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function xa(e){e.flags|=4}function Ps(e,t,a,n,o){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(o&335544128)===o)if(e.stateNode.complete)e.flags|=8192;else if(Fd())e.flags|=8192;else throw bn=Ml,gs}else e.flags&=-16777217}function vd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Uh(t))if(Fd())e.flags|=8192;else throw bn=Ml,gs}function Xl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?mo():536870912,e.lanes|=t,no|=t)}function Ro(e,t){if(!ye)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Re(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var o=e.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags&65011712,n|=o.flags&65011712,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags,n|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Ym(e,t,a){var n=t.pendingProps;switch(ss(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Re(t),null;case 1:return Re(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),pa(Pe),Ie(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Gn(t)?xa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,us())),Re(t),null;case 26:var o=t.type,l=t.memoizedState;return e===null?(xa(t),l!==null?(Re(t),vd(t,l)):(Re(t),Ps(t,o,null,n,a))):l?l!==e.memoizedState?(xa(t),Re(t),vd(t,l)):(Re(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&xa(t),Re(t),Ps(t,o,e,n,a)),null;case 27:if(ra(t),a=ne.current,o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&xa(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return Re(t),null}e=Y.current,Gn(t)?Pu(t):(e=Sh(o,n,a),t.stateNode=e,xa(t))}return Re(t),null;case 5:if(ra(t),o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&xa(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return Re(t),null}if(l=Y.current,Gn(t))Pu(t);else{var s=ui(ne.current);switch(l){case 1:l=s.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:l=s.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":l=s.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":l=s.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":l=s.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?s.createElement(o,{is:n.is}):s.createElement(o)}}l[rt]=t,l[xt]=n;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)l.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=l;e:switch(ht(l,o,n),o){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&xa(t)}}return Re(t),Ps(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&xa(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(d(166));if(e=ne.current,Gn(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,o=ut,o!==null)switch(o.tag){case 27:case 5:n=o.memoizedProps}e[rt]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||gh(e.nodeValue,a)),e||_a(t,!0)}else e=ui(e).createTextNode(n),e[rt]=t,t.stateNode=e}return Re(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=Gn(t),a!==null){if(e===null){if(!n)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[rt]=t}else fn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Re(t),e=!1}else a=us(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Ct(t),t):(Ct(t),null);if((t.flags&128)!==0)throw Error(d(558))}return Re(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(o=Gn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!o)throw Error(d(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(d(317));o[rt]=t}else fn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Re(t),o=!1}else o=us(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=o),o=!0;if(!o)return t.flags&256?(Ct(t),t):(Ct(t),null)}return Ct(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,o=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(o=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==o&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Xl(t,t.updateQueue),Re(t),null);case 4:return Ie(),e===null&&xr(t.stateNode.containerInfo),Re(t),null;case 10:return pa(t.type),Re(t),null;case 19:if(S(Qe),n=t.memoizedState,n===null)return Re(t),null;if(o=(t.flags&128)!==0,l=n.rendering,l===null)if(o)Ro(n,!1);else{if(Ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=Ul(e),l!==null){for(t.flags|=128,Ro(n,!1),e=l.updateQueue,t.updateQueue=e,Xl(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Xu(a,e),a=a.sibling;return y(Qe,Qe.current&1|2),ye&&ya(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&ft()>Pl&&(t.flags|=128,o=!0,Ro(n,!1),t.lanes=4194304)}else{if(!o)if(e=Ul(l),e!==null){if(t.flags|=128,o=!0,e=e.updateQueue,t.updateQueue=e,Xl(t,e),Ro(n,!0),n.tail===null&&n.tailMode==="hidden"&&!l.alternate&&!ye)return Re(t),null}else 2*ft()-n.renderingStartTime>Pl&&a!==536870912&&(t.flags|=128,o=!0,Ro(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=ft(),e.sibling=null,a=Qe.current,y(Qe,o?a&1|2:a&1),ye&&ya(t,n.treeForkCount),e):(Re(t),null);case 22:case 23:return Ct(t),ks(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Re(t),t.subtreeFlags&6&&(t.flags|=8192)):Re(t),a=t.updateQueue,a!==null&&Xl(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&S(gn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),pa(Pe),Re(t),null;case 25:return null;case 30:return null}throw Error(d(156,t.tag))}function Mm(e,t){switch(ss(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return pa(Pe),Ie(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ra(t),null;case 31:if(t.memoizedState!==null){if(Ct(t),t.alternate===null)throw Error(d(340));fn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ct(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));fn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return S(Qe),null;case 4:return Ie(),null;case 10:return pa(t.type),null;case 22:case 23:return Ct(t),ks(),e!==null&&S(gn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return pa(Pe),null;case 25:return null;default:return null}}function xd(e,t){switch(ss(t),t.tag){case 3:pa(Pe),Ie();break;case 26:case 27:case 5:ra(t);break;case 4:Ie();break;case 31:t.memoizedState!==null&&Ct(t);break;case 13:Ct(t);break;case 19:S(Qe);break;case 10:pa(t.type);break;case 22:case 23:Ct(t),ks(),e!==null&&S(gn);break;case 24:pa(Pe)}}function Ho(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var o=n.next;a=o;do{if((a.tag&e)===e){n=void 0;var l=a.create,s=a.inst;n=l(),s.destroy=n}a=a.next}while(a!==o)}}catch(u){Te(t,t.return,u)}}function Ga(e,t,a){try{var n=t.updateQueue,o=n!==null?n.lastEffect:null;if(o!==null){var l=o.next;n=l;do{if((n.tag&e)===e){var s=n.inst,u=s.destroy;if(u!==void 0){s.destroy=void 0,o=t;var c=a,p=u;try{p()}catch(A){Te(o,c,A)}}}n=n.next}while(n!==l)}}catch(A){Te(t,t.return,A)}}function kd(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{hc(t,a)}catch(n){Te(e,e.return,n)}}}function Id(e,t,a){a.props=xn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){Te(e,t,n)}}function qo(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(o){Te(e,t,o)}}function ia(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(o){Te(e,t,o)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(o){Te(e,t,o)}else a.current=null}function jd(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(o){Te(e,e.return,o)}}function er(e,t,a){try{var n=e.stateNode;Pm(n,e.type,a,t),n[xt]=t}catch(o){Te(e,e.return,o)}}function Nd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ja(e.type)||e.tag===4}function tr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Nd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ja(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ar(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ha));else if(n!==4&&(n===27&&Ja(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(ar(e,t,a),e=e.sibling;e!==null;)ar(e,t,a),e=e.sibling}function Ql(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&Ja(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Ql(e,t,a),e=e.sibling;e!==null;)Ql(e,t,a),e=e.sibling}function Ad(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,o=t.attributes;o.length;)t.removeAttributeNode(o[0]);ht(t,n,a),t[rt]=e,t[xt]=a}catch(l){Te(e,e.return,l)}}var ka=!1,at=!1,nr=!1,Sd=typeof WeakSet=="function"?WeakSet:Set,st=null;function Bm(e,t){if(e=e.containerInfo,jr=gi,e=Du(e),Zi(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var o=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var s=0,u=-1,c=-1,p=0,A=0,C=e,b=null;t:for(;;){for(var k;C!==a||o!==0&&C.nodeType!==3||(u=s+o),C!==l||n!==0&&C.nodeType!==3||(c=s+n),C.nodeType===3&&(s+=C.nodeValue.length),(k=C.firstChild)!==null;)b=C,C=k;for(;;){if(C===e)break t;if(b===a&&++p===o&&(u=s),b===l&&++A===n&&(c=s),(k=C.nextSibling)!==null)break;C=b,b=C.parentNode}C=k}a=u===-1||c===-1?null:{start:u,end:c}}else a=null}a=a||{start:0,end:0}}else a=null;for(Nr={focusedElem:e,selectionRange:a},gi=!1,st=t;st!==null;)if(t=st,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,st=e;else for(;st!==null;){switch(t=st,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)o=e[a],o.ref.impl=o.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,a=t,o=l.memoizedProps,l=l.memoizedState,n=a.stateNode;try{var F=xn(a.type,o);e=n.getSnapshotBeforeUpdate(F,l),n.__reactInternalSnapshotBeforeUpdate=e}catch(te){Te(a,a.return,te)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Tr(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Tr(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(d(163))}if(e=t.sibling,e!==null){e.return=t.return,st=e;break}st=t.return}}function Td(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:ja(e,a),n&4&&Ho(5,a);break;case 1:if(ja(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){Te(a,a.return,s)}else{var o=xn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(o,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Te(a,a.return,s)}}n&64&&kd(a),n&512&&qo(a,a.return);break;case 3:if(ja(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{hc(e,t)}catch(s){Te(a,a.return,s)}}break;case 27:t===null&&n&4&&Ad(a);case 26:case 5:ja(e,a),t===null&&n&4&&jd(a),n&512&&qo(a,a.return);break;case 12:ja(e,a);break;case 31:ja(e,a),n&4&&Md(e,a);break;case 13:ja(e,a),n&4&&Bd(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Hm.bind(null,a),sy(e,a))));break;case 22:if(n=a.memoizedState!==null||ka,!n){t=t!==null&&t.memoizedState!==null||at,o=ka;var l=at;ka=n,(at=t)&&!l?Na(e,a,(a.subtreeFlags&8772)!==0):ja(e,a),ka=o,at=l}break;case 30:break;default:ja(e,a)}}function Ed(e){var t=e.alternate;t!==null&&(e.alternate=null,Ed(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ci(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var qe=null,It=!1;function Ia(e,t,a){for(a=a.child;a!==null;)Yd(e,t,a),a=a.sibling}function Yd(e,t,a){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(Ba,a)}catch{}switch(a.tag){case 26:at||ia(a,t),Ia(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:at||ia(a,t);var n=qe,o=It;Ja(a.type)&&(qe=a.stateNode,It=!1),Ia(e,t,a),Jo(a.stateNode),qe=n,It=o;break;case 5:at||ia(a,t);case 6:if(n=qe,o=It,qe=null,Ia(e,t,a),qe=n,It=o,qe!==null)if(It)try{(qe.nodeType===9?qe.body:qe.nodeName==="HTML"?qe.ownerDocument.body:qe).removeChild(a.stateNode)}catch(l){Te(a,t,l)}else try{qe.removeChild(a.stateNode)}catch(l){Te(a,t,l)}break;case 18:qe!==null&&(It?(e=qe,kh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),ho(e)):kh(qe,a.stateNode));break;case 4:n=qe,o=It,qe=a.stateNode.containerInfo,It=!0,Ia(e,t,a),qe=n,It=o;break;case 0:case 11:case 14:case 15:Ga(2,a,t),at||Ga(4,a,t),Ia(e,t,a);break;case 1:at||(ia(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Id(a,t,n)),Ia(e,t,a);break;case 21:Ia(e,t,a);break;case 22:at=(n=at)||a.memoizedState!==null,Ia(e,t,a),at=n;break;default:Ia(e,t,a)}}function Md(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ho(e)}catch(a){Te(t,t.return,a)}}}function Bd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ho(e)}catch(a){Te(t,t.return,a)}}function Cm(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Sd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Sd),t;default:throw Error(d(435,e.tag))}}function Zl(e,t){var a=Cm(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var o=qm.bind(null,e,n);n.then(o,o)}})}function jt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var o=a[n],l=e,s=t,u=s;e:for(;u!==null;){switch(u.tag){case 27:if(Ja(u.type)){qe=u.stateNode,It=!1;break e}break;case 5:qe=u.stateNode,It=!1;break e;case 3:case 4:qe=u.stateNode.containerInfo,It=!0;break e}u=u.return}if(qe===null)throw Error(d(160));Yd(l,s,o),qe=null,It=!1,l=o.alternate,l!==null&&(l.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Cd(t,e),t=t.sibling}var ea=null;function Cd(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:jt(t,e),Nt(e),n&4&&(Ga(3,e,e.return),Ho(3,e),Ga(5,e,e.return));break;case 1:jt(t,e),Nt(e),n&512&&(at||a===null||ia(a,a.return)),n&64&&ka&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var o=ea;if(jt(t,e),Nt(e),n&512&&(at||a===null||ia(a,a.return)),n&4){var l=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,o=o.ownerDocument||o;t:switch(n){case"title":l=o.getElementsByTagName("title")[0],(!l||l[yo]||l[rt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=o.createElement(n),o.head.insertBefore(l,o.querySelector("head > title"))),ht(l,n,a),l[rt]=e,it(l),n=l;break e;case"link":var s=Ch("link","href",o).get(n+(a.href||""));if(s){for(var u=0;u<s.length;u++)if(l=s[u],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(u,1);break t}}l=o.createElement(n),ht(l,n,a),o.head.appendChild(l);break;case"meta":if(s=Ch("meta","content",o).get(n+(a.content||""))){for(u=0;u<s.length;u++)if(l=s[u],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(u,1);break t}}l=o.createElement(n),ht(l,n,a),o.head.appendChild(l);break;default:throw Error(d(468,n))}l[rt]=e,it(l),n=l}e.stateNode=n}else zh(o,e.type,e.stateNode);else e.stateNode=Bh(o,n,e.memoizedProps);else l!==n?(l===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):l.count--,n===null?zh(o,e.type,e.stateNode):Bh(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&er(e,e.memoizedProps,a.memoizedProps)}break;case 27:jt(t,e),Nt(e),n&512&&(at||a===null||ia(a,a.return)),a!==null&&n&4&&er(e,e.memoizedProps,a.memoizedProps);break;case 5:if(jt(t,e),Nt(e),n&512&&(at||a===null||ia(a,a.return)),e.flags&32){o=e.stateNode;try{zn(o,"")}catch(F){Te(e,e.return,F)}}n&4&&e.stateNode!=null&&(o=e.memoizedProps,er(e,o,a!==null?a.memoizedProps:o)),n&1024&&(nr=!0);break;case 6:if(jt(t,e),Nt(e),n&4){if(e.stateNode===null)throw Error(d(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(F){Te(e,e.return,F)}}break;case 3:if(hi=null,o=ea,ea=ci(t.containerInfo),jt(t,e),ea=o,Nt(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{ho(t.containerInfo)}catch(F){Te(e,e.return,F)}nr&&(nr=!1,zd(e));break;case 4:n=ea,ea=ci(e.stateNode.containerInfo),jt(t,e),Nt(e),ea=n;break;case 12:jt(t,e),Nt(e);break;case 31:jt(t,e),Nt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Zl(e,n)));break;case 13:jt(t,e),Nt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&($l=ft()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Zl(e,n)));break;case 22:o=e.memoizedState!==null;var c=a!==null&&a.memoizedState!==null,p=ka,A=at;if(ka=p||o,at=A||c,jt(t,e),at=A,ka=p,Nt(e),n&8192)e:for(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,o&&(a===null||c||ka||at||kn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){c=a=t;try{if(l=c.stateNode,o)s=l.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{u=c.stateNode;var C=c.memoizedProps.style,b=C!=null&&C.hasOwnProperty("display")?C.display:null;u.style.display=b==null||typeof b=="boolean"?"":(""+b).trim()}}catch(F){Te(c,c.return,F)}}}else if(t.tag===6){if(a===null){c=t;try{c.stateNode.nodeValue=o?"":c.memoizedProps}catch(F){Te(c,c.return,F)}}}else if(t.tag===18){if(a===null){c=t;try{var k=c.stateNode;o?Ih(k,!0):Ih(c.stateNode,!1)}catch(F){Te(c,c.return,F)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Zl(e,a))));break;case 19:jt(t,e),Nt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Zl(e,n)));break;case 30:break;case 21:break;default:jt(t,e),Nt(e)}}function Nt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Nd(n)){a=n;break}n=n.return}if(a==null)throw Error(d(160));switch(a.tag){case 27:var o=a.stateNode,l=tr(e);Ql(e,l,o);break;case 5:var s=a.stateNode;a.flags&32&&(zn(s,""),a.flags&=-33);var u=tr(e);Ql(e,u,s);break;case 3:case 4:var c=a.stateNode.containerInfo,p=tr(e);ar(e,p,c);break;default:throw Error(d(161))}}catch(A){Te(e,e.return,A)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function zd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;zd(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function ja(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Td(e,t.alternate,t),t=t.sibling}function kn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Ga(4,t,t.return),kn(t);break;case 1:ia(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&Id(t,t.return,a),kn(t);break;case 27:Jo(t.stateNode);case 26:case 5:ia(t,t.return),kn(t);break;case 22:t.memoizedState===null&&kn(t);break;case 30:kn(t);break;default:kn(t)}e=e.sibling}}function Na(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,o=e,l=t,s=l.flags;switch(l.tag){case 0:case 11:case 15:Na(o,l,a),Ho(4,l);break;case 1:if(Na(o,l,a),n=l,o=n.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(p){Te(n,n.return,p)}if(n=l,o=n.updateQueue,o!==null){var u=n.stateNode;try{var c=o.shared.hiddenCallbacks;if(c!==null)for(o.shared.hiddenCallbacks=null,o=0;o<c.length;o++)dc(c[o],u)}catch(p){Te(n,n.return,p)}}a&&s&64&&kd(l),qo(l,l.return);break;case 27:Ad(l);case 26:case 5:Na(o,l,a),a&&n===null&&s&4&&jd(l),qo(l,l.return);break;case 12:Na(o,l,a);break;case 31:Na(o,l,a),a&&s&4&&Md(o,l);break;case 13:Na(o,l,a),a&&s&4&&Bd(o,l);break;case 22:l.memoizedState===null&&Na(o,l,a),qo(l,l.return);break;case 30:break;default:Na(o,l,a)}t=t.sibling}}function or(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&To(a))}function lr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&To(e))}function ta(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ud(e,t,a,n),t=t.sibling}function Ud(e,t,a,n){var o=t.flags;switch(t.tag){case 0:case 11:case 15:ta(e,t,a,n),o&2048&&Ho(9,t);break;case 1:ta(e,t,a,n);break;case 3:ta(e,t,a,n),o&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&To(e)));break;case 12:if(o&2048){ta(e,t,a,n),e=t.stateNode;try{var l=t.memoizedProps,s=l.id,u=l.onPostCommit;typeof u=="function"&&u(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(c){Te(t,t.return,c)}}else ta(e,t,a,n);break;case 31:ta(e,t,a,n);break;case 13:ta(e,t,a,n);break;case 23:break;case 22:l=t.stateNode,s=t.alternate,t.memoizedState!==null?l._visibility&2?ta(e,t,a,n):Lo(e,t):l._visibility&2?ta(e,t,a,n):(l._visibility|=2,eo(e,t,a,n,(t.subtreeFlags&10256)!==0||!1)),o&2048&&or(s,t);break;case 24:ta(e,t,a,n),o&2048&&lr(t.alternate,t);break;default:ta(e,t,a,n)}}function eo(e,t,a,n,o){for(o=o&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,s=t,u=a,c=n,p=s.flags;switch(s.tag){case 0:case 11:case 15:eo(l,s,u,c,o),Ho(8,s);break;case 23:break;case 22:var A=s.stateNode;s.memoizedState!==null?A._visibility&2?eo(l,s,u,c,o):Lo(l,s):(A._visibility|=2,eo(l,s,u,c,o)),o&&p&2048&&or(s.alternate,s);break;case 24:eo(l,s,u,c,o),o&&p&2048&&lr(s.alternate,s);break;default:eo(l,s,u,c,o)}t=t.sibling}}function Lo(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,o=n.flags;switch(n.tag){case 22:Lo(a,n),o&2048&&or(n.alternate,n);break;case 24:Lo(a,n),o&2048&&lr(n.alternate,n);break;default:Lo(a,n)}t=t.sibling}}var Go=8192;function to(e,t,a){if(e.subtreeFlags&Go)for(e=e.child;e!==null;)Vd(e,t,a),e=e.sibling}function Vd(e,t,a){switch(e.tag){case 26:to(e,t,a),e.flags&Go&&e.memoizedState!==null&&wy(a,ea,e.memoizedState,e.memoizedProps);break;case 5:to(e,t,a);break;case 3:case 4:var n=ea;ea=ci(e.stateNode.containerInfo),to(e,t,a),ea=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Go,Go=16777216,to(e,t,a),Go=n):to(e,t,a));break;default:to(e,t,a)}}function _d(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Wo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];st=n,Dd(n,e)}_d(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Od(e),e=e.sibling}function Od(e){switch(e.tag){case 0:case 11:case 15:Wo(e),e.flags&2048&&Ga(9,e,e.return);break;case 3:Wo(e);break;case 12:Wo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Jl(e)):Wo(e);break;default:Wo(e)}}function Jl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];st=n,Dd(n,e)}_d(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ga(8,t,t.return),Jl(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Jl(t));break;default:Jl(t)}e=e.sibling}}function Dd(e,t){for(;st!==null;){var a=st;switch(a.tag){case 0:case 11:case 15:Ga(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:To(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,st=n;else e:for(a=e;st!==null;){n=st;var o=n.sibling,l=n.return;if(Ed(n),n===a){st=null;break e}if(o!==null){o.return=l,st=o;break e}st=l}}}var zm={getCacheForType:function(e){var t=ct(Pe),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return ct(Pe).controller.signal}},Um=typeof WeakMap=="function"?WeakMap:Map,je=0,Ue=null,de=null,fe=0,Se=0,zt=null,Wa=!1,ao=!1,ir=!1,Aa=0,Ke=0,Fa=0,In=0,sr=0,Ut=0,no=0,Fo=null,At=null,rr=!1,$l=0,Rd=0,Pl=1/0,ei=null,Ka=null,ot=0,Xa=null,oo=null,Sa=0,ur=0,cr=null,Hd=null,Ko=0,dr=null;function Vt(){return(je&2)!==0&&fe!==0?fe&-fe:I.T!==null?pr():nu()}function qd(){if(Ut===0)if((fe&536870912)===0||ye){var e=re;re<<=1,(re&3932160)===0&&(re=262144),Ut=e}else Ut=536870912;return e=Bt.current,e!==null&&(e.flags|=32),Ut}function St(e,t,a){(e===Ue&&(Se===2||Se===9)||e.cancelPendingCommit!==null)&&(lo(e,0),Qa(e,fe,Ut,!1)),ca(e,a),((je&2)===0||e!==Ue)&&(e===Ue&&((je&2)===0&&(In|=a),Ke===4&&Qa(e,fe,Ut,!1)),sa(e))}function Ld(e,t,a){if((je&6)!==0)throw Error(d(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Xe(e,t),o=n?Om(e,t):fr(e,t,!0),l=n;do{if(o===0){ao&&!n&&Qa(e,t,0,!1);break}else{if(a=e.current.alternate,l&&!Vm(a)){o=fr(e,t,!1),l=!1;continue}if(o===2){if(l=t,e.errorRecoveryDisabledLanes&l)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var u=e;o=Fo;var c=u.current.memoizedState.isDehydrated;if(c&&(lo(u,s).flags|=256),s=fr(u,s,!1),s!==2){if(ir&&!c){u.errorRecoveryDisabledLanes|=l,In|=l,o=4;break e}l=At,At=o,l!==null&&(At===null?At=l:At.push.apply(At,l))}o=s}if(l=!1,o!==2)continue}}if(o===1){lo(e,0),Qa(e,t,0,!0);break}e:{switch(n=e,l=o,l){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t)break;case 6:Qa(n,t,Ut,!Wa);break e;case 2:At=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(o=$l+300-ft(),10<o)){if(Qa(n,t,Ut,!Wa),$t(n,0,!0)!==0)break e;Sa=t,n.timeoutHandle=vh(Gd.bind(null,n,a,At,ei,rr,t,Ut,In,no,Wa,l,"Throttled",-0,0),o);break e}Gd(n,a,At,ei,rr,t,Ut,In,no,Wa,l,null,-0,0)}}break}while(!0);sa(e)}function Gd(e,t,a,n,o,l,s,u,c,p,A,C,b,k){if(e.timeoutHandle=-1,C=t.subtreeFlags,C&8192||(C&16785408)===16785408){C={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ha},Vd(t,l,C);var F=(l&62914560)===l?$l-ft():(l&4194048)===l?Rd-ft():0;if(F=vy(C,F),F!==null){Sa=l,e.cancelPendingCommit=F($d.bind(null,e,t,l,a,n,o,s,u,c,A,C,null,b,k)),Qa(e,l,s,!p);return}}$d(e,t,l,a,n,o,s,u,c)}function Vm(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var o=a[n],l=o.getSnapshot;o=o.value;try{if(!Yt(l(),o))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Qa(e,t,a,n){t&=~sr,t&=~In,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var o=t;0<o;){var l=31-lt(o),s=1<<l;n[l]=-1,o&=~s}a!==0&&eu(e,a,t)}function ti(){return(je&6)===0?(Xo(0),!1):!0}function hr(){if(de!==null){if(Se===0)var e=de.return;else e=de,ga=mn=null,Ts(e),Qn=null,Yo=0,e=de;for(;e!==null;)xd(e.alternate,e),e=e.return;de=null}}function lo(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,ay(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Sa=0,hr(),Ue=e,de=a=ma(e.current,null),fe=t,Se=0,zt=null,Wa=!1,ao=Xe(e,t),ir=!1,no=Ut=sr=In=Fa=Ke=0,At=Fo=null,rr=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var o=31-lt(n),l=1<<o;t|=e[o],n&=~l}return Aa=t,kl(),a}function Wd(e,t){ue=null,I.H=Oo,t===Xn||t===Yl?(t=sc(),Se=3):t===gs?(t=sc(),Se=4):Se=t===Gs?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,zt=t,de===null&&(Ke=1,Gl(e,Lt(t,e.current)))}function Fd(){var e=Bt.current;return e===null?!0:(fe&4194048)===fe?Kt===null:(fe&62914560)===fe||(fe&536870912)!==0?e===Kt:!1}function Kd(){var e=I.H;return I.H=Oo,e===null?Oo:e}function Xd(){var e=I.A;return I.A=zm,e}function ai(){Ke=4,Wa||(fe&4194048)!==fe&&Bt.current!==null||(ao=!0),(Fa&134217727)===0&&(In&134217727)===0||Ue===null||Qa(Ue,fe,Ut,!1)}function fr(e,t,a){var n=je;je|=2;var o=Kd(),l=Xd();(Ue!==e||fe!==t)&&(ei=null,lo(e,t)),t=!1;var s=Ke;e:do try{if(Se!==0&&de!==null){var u=de,c=zt;switch(Se){case 8:hr(),s=6;break e;case 3:case 2:case 9:case 6:Bt.current===null&&(t=!0);var p=Se;if(Se=0,zt=null,io(e,u,c,p),a&&ao){s=0;break e}break;default:p=Se,Se=0,zt=null,io(e,u,c,p)}}_m(),s=Ke;break}catch(A){Wd(e,A)}while(!0);return t&&e.shellSuspendCounter++,ga=mn=null,je=n,I.H=o,I.A=l,de===null&&(Ue=null,fe=0,kl()),s}function _m(){for(;de!==null;)Qd(de)}function Om(e,t){var a=je;je|=2;var n=Kd(),o=Xd();Ue!==e||fe!==t?(ei=null,Pl=ft()+500,lo(e,t)):ao=Xe(e,t);e:do try{if(Se!==0&&de!==null){t=de;var l=zt;t:switch(Se){case 1:Se=0,zt=null,io(e,t,l,1);break;case 2:case 9:if(lc(l)){Se=0,zt=null,Zd(t);break}t=function(){Se!==2&&Se!==9||Ue!==e||(Se=7),sa(e)},l.then(t,t);break e;case 3:Se=7;break e;case 4:Se=5;break e;case 7:lc(l)?(Se=0,zt=null,Zd(t)):(Se=0,zt=null,io(e,t,l,7));break;case 5:var s=null;switch(de.tag){case 26:s=de.memoizedState;case 5:case 27:var u=de;if(s?Uh(s):u.stateNode.complete){Se=0,zt=null;var c=u.sibling;if(c!==null)de=c;else{var p=u.return;p!==null?(de=p,ni(p)):de=null}break t}}Se=0,zt=null,io(e,t,l,5);break;case 6:Se=0,zt=null,io(e,t,l,6);break;case 8:hr(),Ke=6;break e;default:throw Error(d(462))}}Dm();break}catch(A){Wd(e,A)}while(!0);return ga=mn=null,I.H=n,I.A=o,je=a,de!==null?0:(Ue=null,fe=0,kl(),Ke)}function Dm(){for(;de!==null&&!$e();)Qd(de)}function Qd(e){var t=wd(e.alternate,e,Aa);e.memoizedProps=e.pendingProps,t===null?ni(e):de=t}function Zd(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=fd(a,t,t.pendingProps,t.type,void 0,fe);break;case 11:t=fd(a,t,t.pendingProps,t.type.render,t.ref,fe);break;case 5:Ts(t);default:xd(a,t),t=de=Xu(t,Aa),t=wd(a,t,Aa)}e.memoizedProps=e.pendingProps,t===null?ni(e):de=t}function io(e,t,a,n){ga=mn=null,Ts(t),Qn=null,Yo=0;var o=t.return;try{if(Sm(e,o,t,a,fe)){Ke=1,Gl(e,Lt(a,e.current)),de=null;return}}catch(l){if(o!==null)throw de=o,l;Ke=1,Gl(e,Lt(a,e.current)),de=null;return}t.flags&32768?(ye||n===1?e=!0:ao||(fe&536870912)!==0?e=!1:(Wa=e=!0,(n===2||n===9||n===3||n===6)&&(n=Bt.current,n!==null&&n.tag===13&&(n.flags|=16384))),Jd(t,e)):ni(t)}function ni(e){var t=e;do{if((t.flags&32768)!==0){Jd(t,Wa);return}e=t.return;var a=Ym(t.alternate,t,Aa);if(a!==null){de=a;return}if(t=t.sibling,t!==null){de=t;return}de=t=e}while(t!==null);Ke===0&&(Ke=5)}function Jd(e,t){do{var a=Mm(e.alternate,e);if(a!==null){a.flags&=32767,de=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){de=e;return}de=e=a}while(e!==null);Ke=6,de=null}function $d(e,t,a,n,o,l,s,u,c){e.cancelPendingCommit=null;do oi();while(ot!==0);if((je&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));if(l=t.lanes|t.childLanes,l|=ts,Pr(e,a,l,s,u,c),e===Ue&&(de=Ue=null,fe=0),oo=t,Xa=e,Sa=a,ur=l,cr=o,Hd=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Lm(Ma,function(){return nh(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=I.T,I.T=null,o=U.p,U.p=2,s=je,je|=4;try{Bm(e,t,a)}finally{je=s,U.p=o,I.T=n}}ot=1,Pd(),eh(),th()}}function Pd(){if(ot===1){ot=0;var e=Xa,t=oo,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var n=U.p;U.p=2;var o=je;je|=4;try{Cd(t,e);var l=Nr,s=Du(e.containerInfo),u=l.focusedElem,c=l.selectionRange;if(s!==u&&u&&u.ownerDocument&&Ou(u.ownerDocument.documentElement,u)){if(c!==null&&Zi(u)){var p=c.start,A=c.end;if(A===void 0&&(A=p),"selectionStart"in u)u.selectionStart=p,u.selectionEnd=Math.min(A,u.value.length);else{var C=u.ownerDocument||document,b=C&&C.defaultView||window;if(b.getSelection){var k=b.getSelection(),F=u.textContent.length,te=Math.min(c.start,F),Ce=c.end===void 0?te:Math.min(c.end,F);!k.extend&&te>Ce&&(s=Ce,Ce=te,te=s);var m=_u(u,te),f=_u(u,Ce);if(m&&f&&(k.rangeCount!==1||k.anchorNode!==m.node||k.anchorOffset!==m.offset||k.focusNode!==f.node||k.focusOffset!==f.offset)){var g=C.createRange();g.setStart(m.node,m.offset),k.removeAllRanges(),te>Ce?(k.addRange(g),k.extend(f.node,f.offset)):(g.setEnd(f.node,f.offset),k.addRange(g))}}}}for(C=[],k=u;k=k.parentNode;)k.nodeType===1&&C.push({element:k,left:k.scrollLeft,top:k.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<C.length;u++){var T=C[u];T.element.scrollLeft=T.left,T.element.scrollTop=T.top}}gi=!!jr,Nr=jr=null}finally{je=o,U.p=n,I.T=a}}e.current=t,ot=2}}function eh(){if(ot===2){ot=0;var e=Xa,t=oo,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=I.T,I.T=null;var n=U.p;U.p=2;var o=je;je|=4;try{Td(e,t.alternate,t)}finally{je=o,U.p=n,I.T=a}}ot=3}}function th(){if(ot===4||ot===3){ot=0,rl();var e=Xa,t=oo,a=Sa,n=Hd;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?ot=5:(ot=0,oo=Xa=null,ah(e,e.pendingLanes));var o=e.pendingLanes;if(o===0&&(Ka=null),Mi(a),t=t.stateNode,mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(Ba,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=I.T,o=U.p,U.p=2,I.T=null;try{for(var l=e.onRecoverableError,s=0;s<n.length;s++){var u=n[s];l(u.value,{componentStack:u.stack})}}finally{I.T=t,U.p=o}}(Sa&3)!==0&&oi(),sa(e),o=e.pendingLanes,(a&261930)!==0&&(o&42)!==0?e===dr?Ko++:(Ko=0,dr=e):Ko=0,Xo(0)}}function ah(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,To(t)))}function oi(){return Pd(),eh(),th(),nh()}function nh(){if(ot!==5)return!1;var e=Xa,t=ur;ur=0;var a=Mi(Sa),n=I.T,o=U.p;try{U.p=32>a?32:a,I.T=null,a=cr,cr=null;var l=Xa,s=Sa;if(ot=0,oo=Xa=null,Sa=0,(je&6)!==0)throw Error(d(331));var u=je;if(je|=4,Od(l.current),Ud(l,l.current,s,a),je=u,Xo(0,!1),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(Ba,l)}catch{}return!0}finally{U.p=o,I.T=n,ah(e,t)}}function oh(e,t,a){t=Lt(a,t),t=Ls(e.stateNode,t,2),e=Ha(e,t,2),e!==null&&(ca(e,2),sa(e))}function Te(e,t,a){if(e.tag===3)oh(e,e,a);else for(;t!==null;){if(t.tag===3){oh(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ka===null||!Ka.has(n))){e=Lt(a,e),a=ld(2),n=Ha(t,a,2),n!==null&&(id(a,n,t,e),ca(n,2),sa(n));break}}t=t.return}}function mr(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Um;var o=new Set;n.set(t,o)}else o=n.get(t),o===void 0&&(o=new Set,n.set(t,o));o.has(a)||(ir=!0,o.add(a),e=Rm.bind(null,e,t,a),t.then(e,e))}function Rm(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ue===e&&(fe&a)===a&&(Ke===4||Ke===3&&(fe&62914560)===fe&&300>ft()-$l?(je&2)===0&&lo(e,0):sr|=a,no===fe&&(no=0)),sa(e)}function lh(e,t){t===0&&(t=mo()),e=dn(e,t),e!==null&&(ca(e,t),sa(e))}function Hm(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),lh(e,a)}function qm(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,o=e.memoizedState;o!==null&&(a=o.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(d(314))}n!==null&&n.delete(t),lh(e,a)}function Lm(e,t){return pe(e,t)}var li=null,so=null,yr=!1,ii=!1,gr=!1,Za=0;function sa(e){e!==so&&e.next===null&&(so===null?li=so=e:so=so.next=e),ii=!0,yr||(yr=!0,Wm())}function Xo(e,t){if(!gr&&ii){gr=!0;do for(var a=!1,n=li;n!==null;){if(e!==0){var o=n.pendingLanes;if(o===0)var l=0;else{var s=n.suspendedLanes,u=n.pingedLanes;l=(1<<31-lt(42|e)+1)-1,l&=o&~(s&~u),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(a=!0,uh(n,l))}else l=fe,l=$t(n,n===Ue?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||Xe(n,l)||(a=!0,uh(n,l));n=n.next}while(a);gr=!1}}function Gm(){ih()}function ih(){ii=yr=!1;var e=0;Za!==0&&ty()&&(e=Za);for(var t=ft(),a=null,n=li;n!==null;){var o=n.next,l=sh(n,t);l===0?(n.next=null,a===null?li=o:a.next=o,o===null&&(so=a)):(a=n,(e!==0||(l&3)!==0)&&(ii=!0)),n=o}ot!==0&&ot!==5||Xo(e),Za!==0&&(Za=0)}function sh(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var s=31-lt(l),u=1<<s,c=o[s];c===-1?((u&a)===0||(u&n)!==0)&&(o[s]=Dt(u,t)):c<=t&&(e.expiredLanes|=u),l&=~u}if(t=Ue,a=fe,a=$t(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(Se===2||Se===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Jt(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Xe(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Jt(n),Mi(a)){case 2:case 8:a=An;break;case 32:a=Ma;break;case 268435456:a=ul;break;default:a=Ma}return n=rh.bind(null,e),a=pe(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Jt(n),e.callbackPriority=2,e.callbackNode=null,2}function rh(e,t){if(ot!==0&&ot!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(oi()&&e.callbackNode!==a)return null;var n=fe;return n=$t(e,e===Ue?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Ld(e,n,t),sh(e,ft()),e.callbackNode!=null&&e.callbackNode===a?rh.bind(null,e):null)}function uh(e,t){if(oi())return null;Ld(e,t,!0)}function Wm(){ny(function(){(je&6)!==0?pe(Nn,Gm):ih()})}function pr(){if(Za===0){var e=Fn;e===0&&(e=B,B<<=1,(B&261888)===0&&(B=256)),Za=e}return Za}function ch(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ml(""+e)}function dh(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Fm(e,t,a,n,o){if(t==="submit"&&a&&a.stateNode===o){var l=ch((o[xt]||null).action),s=n.submitter;s&&(t=(t=s[xt]||null)?ch(t.formAction):s.getAttribute("formAction"),t!==null&&(l=t,s=null));var u=new bl("action","action",null,n,o);e.push({event:u,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Za!==0){var c=s?dh(o,s):new FormData(o);_s(a,{pending:!0,data:c,method:o.method,action:l},null,c)}}else typeof l=="function"&&(u.preventDefault(),c=s?dh(o,s):new FormData(o),_s(a,{pending:!0,data:c,method:o.method,action:l},l,c))},currentTarget:o}]})}}for(var br=0;br<es.length;br++){var wr=es[br],Km=wr.toLowerCase(),Xm=wr[0].toUpperCase()+wr.slice(1);Pt(Km,"on"+Xm)}Pt(qu,"onAnimationEnd"),Pt(Lu,"onAnimationIteration"),Pt(Gu,"onAnimationStart"),Pt("dblclick","onDoubleClick"),Pt("focusin","onFocus"),Pt("focusout","onBlur"),Pt(cm,"onTransitionRun"),Pt(dm,"onTransitionStart"),Pt(hm,"onTransitionCancel"),Pt(Wu,"onTransitionEnd"),Bn("onMouseEnter",["mouseout","mouseover"]),Bn("onMouseLeave",["mouseout","mouseover"]),Bn("onPointerEnter",["pointerout","pointerover"]),Bn("onPointerLeave",["pointerout","pointerover"]),sn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),sn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),sn("onBeforeInput",["compositionend","keypress","textInput","paste"]),sn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qm=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Qo));function hh(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],o=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var s=n.length-1;0<=s;s--){var u=n[s],c=u.instance,p=u.currentTarget;if(u=u.listener,c!==l&&o.isPropagationStopped())break e;l=u,o.currentTarget=p;try{l(o)}catch(A){xl(A)}o.currentTarget=null,l=c}else for(s=0;s<n.length;s++){if(u=n[s],c=u.instance,p=u.currentTarget,u=u.listener,c!==l&&o.isPropagationStopped())break e;l=u,o.currentTarget=p;try{l(o)}catch(A){xl(A)}o.currentTarget=null,l=c}}}}function he(e,t){var a=t[Bi];a===void 0&&(a=t[Bi]=new Set);var n=e+"__bubble";a.has(n)||(fh(t,e,2,!1),a.add(n))}function vr(e,t,a){var n=0;t&&(n|=4),fh(a,e,n,t)}var si="_reactListening"+Math.random().toString(36).slice(2);function xr(e){if(!e[si]){e[si]=!0,iu.forEach(function(a){a!=="selectionchange"&&(Qm.has(a)||vr(a,!1,e),vr(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[si]||(t[si]=!0,vr("selectionchange",!1,t))}}function fh(e,t,a,n){switch(qh(t)){case 2:var o=Iy;break;case 8:o=jy;break;default:o=Vr}a=o.bind(null,t,a,e),o=void 0,!Hi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),n?o!==void 0?e.addEventListener(t,a,{capture:!0,passive:o}):e.addEventListener(t,a,!0):o!==void 0?e.addEventListener(t,a,{passive:o}):e.addEventListener(t,a,!1)}function kr(e,t,a,n,o){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var u=n.stateNode.containerInfo;if(u===o)break;if(s===4)for(s=n.return;s!==null;){var c=s.tag;if((c===3||c===4)&&s.stateNode.containerInfo===o)return;s=s.return}for(;u!==null;){if(s=En(u),s===null)return;if(c=s.tag,c===5||c===6||c===26||c===27){n=l=s;continue e}u=u.parentNode}}n=n.return}bu(function(){var p=l,A=Di(a),C=[];e:{var b=Fu.get(e);if(b!==void 0){var k=bl,F=e;switch(e){case"keypress":if(gl(a)===0)break e;case"keydown":case"keyup":k=qf;break;case"focusin":F="focus",k=Wi;break;case"focusout":F="blur",k=Wi;break;case"beforeblur":case"afterblur":k=Wi;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=xu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=Yf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=Wf;break;case qu:case Lu:case Gu:k=Cf;break;case Wu:k=Kf;break;case"scroll":case"scrollend":k=Tf;break;case"wheel":k=Qf;break;case"copy":case"cut":case"paste":k=Uf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=Iu;break;case"toggle":case"beforetoggle":k=Jf}var te=(t&4)!==0,Ce=!te&&(e==="scroll"||e==="scrollend"),m=te?b!==null?b+"Capture":null:b;te=[];for(var f=p,g;f!==null;){var T=f;if(g=T.stateNode,T=T.tag,T!==5&&T!==26&&T!==27||g===null||m===null||(T=po(f,m),T!=null&&te.push(Zo(f,T,g))),Ce)break;f=f.return}0<te.length&&(b=new k(b,F,null,a,A),C.push({event:b,listeners:te}))}}if((t&7)===0){e:{if(b=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",b&&a!==Oi&&(F=a.relatedTarget||a.fromElement)&&(En(F)||F[Tn]))break e;if((k||b)&&(b=A.window===A?A:(b=A.ownerDocument)?b.defaultView||b.parentWindow:window,k?(F=a.relatedTarget||a.toElement,k=p,F=F?En(F):null,F!==null&&(Ce=D(F),te=F.tag,F!==Ce||te!==5&&te!==27&&te!==6)&&(F=null)):(k=null,F=p),k!==F)){if(te=xu,T="onMouseLeave",m="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(te=Iu,T="onPointerLeave",m="onPointerEnter",f="pointer"),Ce=k==null?b:go(k),g=F==null?b:go(F),b=new te(T,f+"leave",k,a,A),b.target=Ce,b.relatedTarget=g,T=null,En(A)===p&&(te=new te(m,f+"enter",F,a,A),te.target=g,te.relatedTarget=Ce,T=te),Ce=T,k&&F)t:{for(te=Zm,m=k,f=F,g=0,T=m;T;T=te(T))g++;T=0;for(var $=f;$;$=te($))T++;for(;0<g-T;)m=te(m),g--;for(;0<T-g;)f=te(f),T--;for(;g--;){if(m===f||f!==null&&m===f.alternate){te=m;break t}m=te(m),f=te(f)}te=null}else te=null;k!==null&&mh(C,b,k,te,!1),F!==null&&Ce!==null&&mh(C,Ce,F,te,!0)}}e:{if(b=p?go(p):window,k=b.nodeName&&b.nodeName.toLowerCase(),k==="select"||k==="input"&&b.type==="file")var ve=Mu;else if(Eu(b))if(Bu)ve=sm;else{ve=lm;var Q=om}else k=b.nodeName,!k||k.toLowerCase()!=="input"||b.type!=="checkbox"&&b.type!=="radio"?p&&_i(p.elementType)&&(ve=Mu):ve=im;if(ve&&(ve=ve(e,p))){Yu(C,ve,a,A);break e}Q&&Q(e,b,p),e==="focusout"&&p&&b.type==="number"&&p.memoizedProps.value!=null&&Vi(b,"number",b.value)}switch(Q=p?go(p):window,e){case"focusin":(Eu(Q)||Q.contentEditable==="true")&&(On=Q,Ji=p,No=null);break;case"focusout":No=Ji=On=null;break;case"mousedown":$i=!0;break;case"contextmenu":case"mouseup":case"dragend":$i=!1,Ru(C,a,A);break;case"selectionchange":if(um)break;case"keydown":case"keyup":Ru(C,a,A)}var ce;if(Ki)e:{switch(e){case"compositionstart":var me="onCompositionStart";break e;case"compositionend":me="onCompositionEnd";break e;case"compositionupdate":me="onCompositionUpdate";break e}me=void 0}else _n?Su(e,a)&&(me="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(me="onCompositionStart");me&&(ju&&a.locale!=="ko"&&(_n||me!=="onCompositionStart"?me==="onCompositionEnd"&&_n&&(ce=wu()):(za=A,qi="value"in za?za.value:za.textContent,_n=!0)),Q=ri(p,me),0<Q.length&&(me=new ku(me,e,null,a,A),C.push({event:me,listeners:Q}),ce?me.data=ce:(ce=Tu(a),ce!==null&&(me.data=ce)))),(ce=Pf?em(e,a):tm(e,a))&&(me=ri(p,"onBeforeInput"),0<me.length&&(Q=new ku("onBeforeInput","beforeinput",null,a,A),C.push({event:Q,listeners:me}),Q.data=ce)),Fm(C,e,p,a,A)}hh(C,t)})}function Zo(e,t,a){return{instance:e,listener:t,currentTarget:a}}function ri(e,t){for(var a=t+"Capture",n=[];e!==null;){var o=e,l=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||l===null||(o=po(e,a),o!=null&&n.unshift(Zo(e,o,l)),o=po(e,t),o!=null&&n.push(Zo(e,o,l))),e.tag===3)return n;e=e.return}return[]}function Zm(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function mh(e,t,a,n,o){for(var l=t._reactName,s=[];a!==null&&a!==n;){var u=a,c=u.alternate,p=u.stateNode;if(u=u.tag,c!==null&&c===n)break;u!==5&&u!==26&&u!==27||p===null||(c=p,o?(p=po(a,l),p!=null&&s.unshift(Zo(a,p,c))):o||(p=po(a,l),p!=null&&s.push(Zo(a,p,c)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Jm=/\r\n?/g,$m=/\u0000|\uFFFD/g;function yh(e){return(typeof e=="string"?e:""+e).replace(Jm,`
`).replace($m,"")}function gh(e,t){return t=yh(t),yh(e)===t}function Be(e,t,a,n,o,l){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||zn(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&zn(e,""+n);break;case"className":hl(e,"class",n);break;case"tabIndex":hl(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":hl(e,a,n);break;case"style":gu(e,n,l);break;case"data":if(t!=="object"){hl(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=ml(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(a==="formAction"?(t!=="input"&&Be(e,t,"name",o.name,o,null),Be(e,t,"formEncType",o.formEncType,o,null),Be(e,t,"formMethod",o.formMethod,o,null),Be(e,t,"formTarget",o.formTarget,o,null)):(Be(e,t,"encType",o.encType,o,null),Be(e,t,"method",o.method,o,null),Be(e,t,"target",o.target,o,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=ml(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=ha);break;case"onScroll":n!=null&&he("scroll",e);break;case"onScrollEnd":n!=null&&he("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(o.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=ml(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":he("beforetoggle",e),he("toggle",e),dl(e,"popover",n);break;case"xlinkActuate":da(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":da(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":da(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":da(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":da(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":da(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":da(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":da(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":da(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":dl(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Af.get(a)||a,dl(e,a,n))}}function Ir(e,t,a,n,o,l){switch(a){case"style":gu(e,n,l);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(o.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"children":typeof n=="string"?zn(e,n):(typeof n=="number"||typeof n=="bigint")&&zn(e,""+n);break;case"onScroll":n!=null&&he("scroll",e);break;case"onScrollEnd":n!=null&&he("scrollend",e);break;case"onClick":n!=null&&(e.onclick=ha);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!su.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(o=a.endsWith("Capture"),t=a.slice(2,o?a.length-7:void 0),l=e[xt]||null,l=l!=null?l[a]:null,typeof l=="function"&&e.removeEventListener(t,l,o),typeof n=="function")){typeof l!="function"&&l!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,o);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):dl(e,a,n)}}}function ht(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":he("error",e),he("load",e);var n=!1,o=!1,l;for(l in a)if(a.hasOwnProperty(l)){var s=a[l];if(s!=null)switch(l){case"src":n=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Be(e,t,l,s,a,null)}}o&&Be(e,t,"srcSet",a.srcSet,a,null),n&&Be(e,t,"src",a.src,a,null);return;case"input":he("invalid",e);var u=l=s=o=null,c=null,p=null;for(n in a)if(a.hasOwnProperty(n)){var A=a[n];if(A!=null)switch(n){case"name":o=A;break;case"type":s=A;break;case"checked":c=A;break;case"defaultChecked":p=A;break;case"value":l=A;break;case"defaultValue":u=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(d(137,t));break;default:Be(e,t,n,A,a,null)}}hu(e,l,u,c,p,s,o,!1);return;case"select":he("invalid",e),n=s=l=null;for(o in a)if(a.hasOwnProperty(o)&&(u=a[o],u!=null))switch(o){case"value":l=u;break;case"defaultValue":s=u;break;case"multiple":n=u;default:Be(e,t,o,u,a,null)}t=l,a=s,e.multiple=!!n,t!=null?Cn(e,!!n,t,!1):a!=null&&Cn(e,!!n,a,!0);return;case"textarea":he("invalid",e),l=o=n=null;for(s in a)if(a.hasOwnProperty(s)&&(u=a[s],u!=null))switch(s){case"value":n=u;break;case"defaultValue":o=u;break;case"children":l=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(d(91));break;default:Be(e,t,s,u,a,null)}mu(e,n,o,l);return;case"option":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Be(e,t,c,n,a,null)}return;case"dialog":he("beforetoggle",e),he("toggle",e),he("cancel",e),he("close",e);break;case"iframe":case"object":he("load",e);break;case"video":case"audio":for(n=0;n<Qo.length;n++)he(Qo[n],e);break;case"image":he("error",e),he("load",e);break;case"details":he("toggle",e);break;case"embed":case"source":case"link":he("error",e),he("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in a)if(a.hasOwnProperty(p)&&(n=a[p],n!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Be(e,t,p,n,a,null)}return;default:if(_i(t)){for(A in a)a.hasOwnProperty(A)&&(n=a[A],n!==void 0&&Ir(e,t,A,n,a,void 0));return}}for(u in a)a.hasOwnProperty(u)&&(n=a[u],n!=null&&Be(e,t,u,n,a,null))}function Pm(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,l=null,s=null,u=null,c=null,p=null,A=null;for(k in a){var C=a[k];if(a.hasOwnProperty(k)&&C!=null)switch(k){case"checked":break;case"value":break;case"defaultValue":c=C;default:n.hasOwnProperty(k)||Be(e,t,k,null,n,C)}}for(var b in n){var k=n[b];if(C=a[b],n.hasOwnProperty(b)&&(k!=null||C!=null))switch(b){case"type":l=k;break;case"name":o=k;break;case"checked":p=k;break;case"defaultChecked":A=k;break;case"value":s=k;break;case"defaultValue":u=k;break;case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(d(137,t));break;default:k!==C&&Be(e,t,b,k,n,C)}}Ui(e,s,u,c,p,A,l,o);return;case"select":k=s=u=b=null;for(l in a)if(c=a[l],a.hasOwnProperty(l)&&c!=null)switch(l){case"value":break;case"multiple":k=c;default:n.hasOwnProperty(l)||Be(e,t,l,null,n,c)}for(o in n)if(l=n[o],c=a[o],n.hasOwnProperty(o)&&(l!=null||c!=null))switch(o){case"value":b=l;break;case"defaultValue":u=l;break;case"multiple":s=l;default:l!==c&&Be(e,t,o,l,n,c)}t=u,a=s,n=k,b!=null?Cn(e,!!a,b,!1):!!n!=!!a&&(t!=null?Cn(e,!!a,t,!0):Cn(e,!!a,a?[]:"",!1));return;case"textarea":k=b=null;for(u in a)if(o=a[u],a.hasOwnProperty(u)&&o!=null&&!n.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:Be(e,t,u,null,n,o)}for(s in n)if(o=n[s],l=a[s],n.hasOwnProperty(s)&&(o!=null||l!=null))switch(s){case"value":b=o;break;case"defaultValue":k=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(d(91));break;default:o!==l&&Be(e,t,s,o,n,l)}fu(e,b,k);return;case"option":for(var F in a)if(b=a[F],a.hasOwnProperty(F)&&b!=null&&!n.hasOwnProperty(F))switch(F){case"selected":e.selected=!1;break;default:Be(e,t,F,null,n,b)}for(c in n)if(b=n[c],k=a[c],n.hasOwnProperty(c)&&b!==k&&(b!=null||k!=null))switch(c){case"selected":e.selected=b&&typeof b!="function"&&typeof b!="symbol";break;default:Be(e,t,c,b,n,k)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var te in a)b=a[te],a.hasOwnProperty(te)&&b!=null&&!n.hasOwnProperty(te)&&Be(e,t,te,null,n,b);for(p in n)if(b=n[p],k=a[p],n.hasOwnProperty(p)&&b!==k&&(b!=null||k!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(d(137,t));break;default:Be(e,t,p,b,n,k)}return;default:if(_i(t)){for(var Ce in a)b=a[Ce],a.hasOwnProperty(Ce)&&b!==void 0&&!n.hasOwnProperty(Ce)&&Ir(e,t,Ce,void 0,n,b);for(A in n)b=n[A],k=a[A],!n.hasOwnProperty(A)||b===k||b===void 0&&k===void 0||Ir(e,t,A,b,n,k);return}}for(var m in a)b=a[m],a.hasOwnProperty(m)&&b!=null&&!n.hasOwnProperty(m)&&Be(e,t,m,null,n,b);for(C in n)b=n[C],k=a[C],!n.hasOwnProperty(C)||b===k||b==null&&k==null||Be(e,t,C,b,n,k)}function ph(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ey(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var o=a[n],l=o.transferSize,s=o.initiatorType,u=o.duration;if(l&&u&&ph(s)){for(s=0,u=o.responseEnd,n+=1;n<a.length;n++){var c=a[n],p=c.startTime;if(p>u)break;var A=c.transferSize,C=c.initiatorType;A&&ph(C)&&(c=c.responseEnd,s+=A*(c<u?1:(u-p)/(c-p)))}if(--n,t+=8*(l+s)/(o.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var jr=null,Nr=null;function ui(e){return e.nodeType===9?e:e.ownerDocument}function bh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function wh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Ar(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Sr=null;function ty(){var e=window.event;return e&&e.type==="popstate"?e===Sr?!1:(Sr=e,!0):(Sr=null,!1)}var vh=typeof setTimeout=="function"?setTimeout:void 0,ay=typeof clearTimeout=="function"?clearTimeout:void 0,xh=typeof Promise=="function"?Promise:void 0,ny=typeof queueMicrotask=="function"?queueMicrotask:typeof xh<"u"?function(e){return xh.resolve(null).then(e).catch(oy)}:vh;function oy(e){setTimeout(function(){throw e})}function Ja(e){return e==="head"}function kh(e,t){var a=t,n=0;do{var o=a.nextSibling;if(e.removeChild(a),o&&o.nodeType===8)if(a=o.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(o),ho(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Jo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Jo(a);for(var l=a.firstChild;l;){var s=l.nextSibling,u=l.nodeName;l[yo]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&l.rel.toLowerCase()==="stylesheet"||a.removeChild(l),l=s}}else a==="body"&&Jo(e.ownerDocument.body);a=o}while(a);ho(t)}function Ih(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function Tr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Tr(a),Ci(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function ly(e,t,a,n){for(;e.nodeType===1;){var o=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[yo])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==o.rel||e.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||e.getAttribute("title")!==(o.title==null?null:o.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(o.src==null?null:o.src)||e.getAttribute("type")!==(o.type==null?null:o.type)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=o.name==null?null:""+o.name;if(o.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=Xt(e.nextSibling),e===null)break}return null}function iy(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Xt(e.nextSibling),e===null))return null;return e}function jh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Xt(e.nextSibling),e===null))return null;return e}function Er(e){return e.data==="$?"||e.data==="$~"}function Yr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function sy(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Xt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Mr=null;function Nh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Xt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Ah(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Sh(e,t,a){switch(t=ui(a),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function Jo(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ci(e)}var Qt=new Map,Th=new Set;function ci(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ta=U.d;U.d={f:ry,r:uy,D:cy,C:dy,L:hy,m:fy,X:yy,S:my,M:gy};function ry(){var e=Ta.f(),t=ti();return e||t}function uy(e){var t=Yn(e);t!==null&&t.tag===5&&t.type==="form"?Wc(t):Ta.r(e)}var ro=typeof document>"u"?null:document;function Eh(e,t,a){var n=ro;if(n&&typeof t=="string"&&t){var o=Ht(t);o='link[rel="'+e+'"][href="'+o+'"]',typeof a=="string"&&(o+='[crossorigin="'+a+'"]'),Th.has(o)||(Th.add(o),e={rel:e,crossOrigin:a,href:t},n.querySelector(o)===null&&(t=n.createElement("link"),ht(t,"link",e),it(t),n.head.appendChild(t)))}}function cy(e){Ta.D(e),Eh("dns-prefetch",e,null)}function dy(e,t){Ta.C(e,t),Eh("preconnect",e,t)}function hy(e,t,a){Ta.L(e,t,a);var n=ro;if(n&&e&&t){var o='link[rel="preload"][as="'+Ht(t)+'"]';t==="image"&&a&&a.imageSrcSet?(o+='[imagesrcset="'+Ht(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(o+='[imagesizes="'+Ht(a.imageSizes)+'"]')):o+='[href="'+Ht(e)+'"]';var l=o;switch(t){case"style":l=uo(e);break;case"script":l=co(e)}Qt.has(l)||(e=V({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Qt.set(l,e),n.querySelector(o)!==null||t==="style"&&n.querySelector($o(l))||t==="script"&&n.querySelector(Po(l))||(t=n.createElement("link"),ht(t,"link",e),it(t),n.head.appendChild(t)))}}function fy(e,t){Ta.m(e,t);var a=ro;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",o='link[rel="modulepreload"][as="'+Ht(n)+'"][href="'+Ht(e)+'"]',l=o;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=co(e)}if(!Qt.has(l)&&(e=V({rel:"modulepreload",href:e},t),Qt.set(l,e),a.querySelector(o)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Po(l)))return}n=a.createElement("link"),ht(n,"link",e),it(n),a.head.appendChild(n)}}}function my(e,t,a){Ta.S(e,t,a);var n=ro;if(n&&e){var o=Mn(n).hoistableStyles,l=uo(e);t=t||"default";var s=o.get(l);if(!s){var u={loading:0,preload:null};if(s=n.querySelector($o(l)))u.loading=5;else{e=V({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Qt.get(l))&&Br(e,a);var c=s=n.createElement("link");it(c),ht(c,"link",e),c._p=new Promise(function(p,A){c.onload=p,c.onerror=A}),c.addEventListener("load",function(){u.loading|=1}),c.addEventListener("error",function(){u.loading|=2}),u.loading|=4,di(s,t,n)}s={type:"stylesheet",instance:s,count:1,state:u},o.set(l,s)}}}function yy(e,t){Ta.X(e,t);var a=ro;if(a&&e){var n=Mn(a).hoistableScripts,o=co(e),l=n.get(o);l||(l=a.querySelector(Po(o)),l||(e=V({src:e,async:!0},t),(t=Qt.get(o))&&Cr(e,t),l=a.createElement("script"),it(l),ht(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(o,l))}}function gy(e,t){Ta.M(e,t);var a=ro;if(a&&e){var n=Mn(a).hoistableScripts,o=co(e),l=n.get(o);l||(l=a.querySelector(Po(o)),l||(e=V({src:e,async:!0,type:"module"},t),(t=Qt.get(o))&&Cr(e,t),l=a.createElement("script"),it(l),ht(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(o,l))}}function Yh(e,t,a,n){var o=(o=ne.current)?ci(o):null;if(!o)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=uo(a.href),a=Mn(o).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=uo(a.href);var l=Mn(o).hoistableStyles,s=l.get(e);if(s||(o=o.ownerDocument||o,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,s),(l=o.querySelector($o(e)))&&!l._p&&(s.instance=l,s.state.loading=5),Qt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Qt.set(e,a),l||py(o,e,a,s.state))),t&&n===null)throw Error(d(528,""));return s}if(t&&n!==null)throw Error(d(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=co(a),a=Mn(o).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function uo(e){return'href="'+Ht(e)+'"'}function $o(e){return'link[rel="stylesheet"]['+e+"]"}function Mh(e){return V({},e,{"data-precedence":e.precedence,precedence:null})}function py(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),ht(t,"link",a),it(t),e.head.appendChild(t))}function co(e){return'[src="'+Ht(e)+'"]'}function Po(e){return"script[async]"+e}function Bh(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Ht(a.href)+'"]');if(n)return t.instance=n,it(n),n;var o=V({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),it(n),ht(n,"style",o),di(n,a.precedence,e),t.instance=n;case"stylesheet":o=uo(a.href);var l=e.querySelector($o(o));if(l)return t.state.loading|=4,t.instance=l,it(l),l;n=Mh(a),(o=Qt.get(o))&&Br(n,o),l=(e.ownerDocument||e).createElement("link"),it(l);var s=l;return s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),ht(l,"link",n),t.state.loading|=4,di(l,a.precedence,e),t.instance=l;case"script":return l=co(a.src),(o=e.querySelector(Po(l)))?(t.instance=o,it(o),o):(n=a,(o=Qt.get(l))&&(n=V({},a),Cr(n,o)),e=e.ownerDocument||e,o=e.createElement("script"),it(o),ht(o,"link",n),e.head.appendChild(o),t.instance=o);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,di(n,a.precedence,e));return t.instance}function di(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=n.length?n[n.length-1]:null,l=o,s=0;s<n.length;s++){var u=n[s];if(u.dataset.precedence===t)l=u;else if(l!==o)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Br(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Cr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var hi=null;function Ch(e,t,a){if(hi===null){var n=new Map,o=hi=new Map;o.set(a,n)}else o=hi,n=o.get(a),n||(n=new Map,o.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),o=0;o<a.length;o++){var l=a[o];if(!(l[yo]||l[rt]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var s=l.getAttribute(t)||"";s=e+s;var u=n.get(s);u?u.push(l):n.set(s,[l])}}return n}function zh(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function by(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Uh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function wy(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var o=uo(n.href),l=t.querySelector($o(o));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=fi.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=l,it(l);return}l=t.ownerDocument||t,n=Mh(n),(o=Qt.get(o))&&Br(n,o),l=l.createElement("link"),it(l);var s=l;s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),ht(l,"link",n),a.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=fi.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var zr=0;function vy(e,t){return e.stylesheets&&e.count===0&&yi(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&yi(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&zr===0&&(zr=62500*ey());var o=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&yi(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>zr?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(o)}}:null}function fi(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)yi(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var mi=null;function yi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,mi=new Map,t.forEach(xy,e),mi=null,fi.call(e))}function xy(e,t){if(!(t.state.loading&4)){var a=mi.get(e);if(a)var n=a.get(null);else{a=new Map,mi.set(e,a);for(var o=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<o.length;l++){var s=o[l];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),n=s)}n&&a.set(null,n)}o=t.instance,s=o.getAttribute("data-precedence"),l=a.get(s)||n,l===n&&a.set(null,o),a.set(s,o),this.count++,n=fi.bind(this),o.addEventListener("load",n),o.addEventListener("error",n),l?l.parentNode.insertBefore(o,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(o,e.firstChild)),t.state.loading|=4}}var el={$$typeof:se,Provider:null,Consumer:null,_currentValue:G,_currentValue2:G,_threadCount:0};function ky(e,t,a,n,o,l,s,u,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sn(0),this.hiddenUpdates=Sn(null),this.identifierPrefix=n,this.onUncaughtError=o,this.onCaughtError=l,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function Vh(e,t,a,n,o,l,s,u,c,p,A,C){return e=new ky(e,t,a,s,c,p,A,C,u),t=1,l===!0&&(t|=24),l=Mt(3,null,null,t),e.current=l,l.stateNode=e,t=fs(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:a,cache:t},ps(l),e}function _h(e){return e?(e=Hn,e):Hn}function Oh(e,t,a,n,o,l){o=_h(o),n.context===null?n.context=o:n.pendingContext=o,n=Ra(t),n.payload={element:a},l=l===void 0?null:l,l!==null&&(n.callback=l),a=Ha(e,n,t),a!==null&&(St(a,e,t),Bo(a,e,t))}function Dh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Ur(e,t){Dh(e,t),(e=e.alternate)&&Dh(e,t)}function Rh(e){if(e.tag===13||e.tag===31){var t=dn(e,67108864);t!==null&&St(t,e,67108864),Ur(e,67108864)}}function Hh(e){if(e.tag===13||e.tag===31){var t=Vt();t=Yi(t);var a=dn(e,t);a!==null&&St(a,e,t),Ur(e,t)}}var gi=!0;function Iy(e,t,a,n){var o=I.T;I.T=null;var l=U.p;try{U.p=2,Vr(e,t,a,n)}finally{U.p=l,I.T=o}}function jy(e,t,a,n){var o=I.T;I.T=null;var l=U.p;try{U.p=8,Vr(e,t,a,n)}finally{U.p=l,I.T=o}}function Vr(e,t,a,n){if(gi){var o=_r(n);if(o===null)kr(e,t,n,pi,a),Lh(e,n);else if(Ay(o,e,t,a,n))n.stopPropagation();else if(Lh(e,n),t&4&&-1<Ny.indexOf(e)){for(;o!==null;){var l=Yn(o);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var s=yt(l.pendingLanes);if(s!==0){var u=l;for(u.pendingLanes|=2,u.entangledLanes|=2;s;){var c=1<<31-lt(s);u.entanglements[1]|=c,s&=~c}sa(l),(je&6)===0&&(Pl=ft()+500,Xo(0))}}break;case 31:case 13:u=dn(l,2),u!==null&&St(u,l,2),ti(),Ur(l,2)}if(l=_r(n),l===null&&kr(e,t,n,pi,a),l===o)break;o=l}o!==null&&n.stopPropagation()}else kr(e,t,n,null,a)}}function _r(e){return e=Di(e),Or(e)}var pi=null;function Or(e){if(pi=null,e=En(e),e!==null){var t=D(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=w(t),e!==null)return e;e=null}else if(a===31){if(e=_(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return pi=e,null}function qh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ln()){case Nn:return 2;case An:return 8;case Ma:case Ai:return 32;case ul:return 268435456;default:return 32}default:return 32}}var Dr=!1,$a=null,Pa=null,en=null,tl=new Map,al=new Map,tn=[],Ny="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Lh(e,t){switch(e){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":Pa=null;break;case"mouseover":case"mouseout":en=null;break;case"pointerover":case"pointerout":tl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":al.delete(t.pointerId)}}function nl(e,t,a,n,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[o]},t!==null&&(t=Yn(t),t!==null&&Rh(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Ay(e,t,a,n,o){switch(t){case"focusin":return $a=nl($a,e,t,a,n,o),!0;case"dragenter":return Pa=nl(Pa,e,t,a,n,o),!0;case"mouseover":return en=nl(en,e,t,a,n,o),!0;case"pointerover":var l=o.pointerId;return tl.set(l,nl(tl.get(l)||null,e,t,a,n,o)),!0;case"gotpointercapture":return l=o.pointerId,al.set(l,nl(al.get(l)||null,e,t,a,n,o)),!0}return!1}function Gh(e){var t=En(e.target);if(t!==null){var a=D(t);if(a!==null){if(t=a.tag,t===13){if(t=w(a),t!==null){e.blockedOn=t,ou(e.priority,function(){Hh(a)});return}}else if(t===31){if(t=_(a),t!==null){e.blockedOn=t,ou(e.priority,function(){Hh(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function bi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=_r(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Oi=n,a.target.dispatchEvent(n),Oi=null}else return t=Yn(a),t!==null&&Rh(t),e.blockedOn=a,!1;t.shift()}return!0}function Wh(e,t,a){bi(e)&&a.delete(t)}function Sy(){Dr=!1,$a!==null&&bi($a)&&($a=null),Pa!==null&&bi(Pa)&&(Pa=null),en!==null&&bi(en)&&(en=null),tl.forEach(Wh),al.forEach(Wh)}function wi(e,t){e.blockedOn===t&&(e.blockedOn=null,Dr||(Dr=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Sy)))}var vi=null;function Fh(e){vi!==e&&(vi=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){vi===e&&(vi=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],o=e[t+2];if(typeof n!="function"){if(Or(n||a)===null)continue;break}var l=Yn(a);l!==null&&(e.splice(t,3),t-=3,_s(l,{pending:!0,data:o,method:a.method,action:n},n,o))}}))}function ho(e){function t(c){return wi(c,e)}$a!==null&&wi($a,e),Pa!==null&&wi(Pa,e),en!==null&&wi(en,e),tl.forEach(t),al.forEach(t);for(var a=0;a<tn.length;a++){var n=tn[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<tn.length&&(a=tn[0],a.blockedOn===null);)Gh(a),a.blockedOn===null&&tn.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var o=a[n],l=a[n+1],s=o[xt]||null;if(typeof l=="function")s||Fh(a);else if(s){var u=null;if(l&&l.hasAttribute("formAction")){if(o=l,s=l[xt]||null)u=s.formAction;else if(Or(o)!==null)continue}else u=s.action;typeof u=="function"?a[n+1]=u:(a.splice(n,3),n-=3),Fh(a)}}}function Kh(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(s){return o=s})},focusReset:"manual",scroll:"manual"})}function t(){o!==null&&(o(),o=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,o=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),o!==null&&(o(),o=null)}}}function Rr(e){this._internalRoot=e}xi.prototype.render=Rr.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var a=t.current,n=Vt();Oh(a,n,e,t,null,null)},xi.prototype.unmount=Rr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Oh(e.current,2,null,e,null,null),ti(),t[Tn]=null}};function xi(e){this._internalRoot=e}xi.prototype.unstable_scheduleHydration=function(e){if(e){var t=nu();e={blockedOn:null,target:e,priority:t};for(var a=0;a<tn.length&&t!==0&&t<tn[a].priority;a++);tn.splice(a,0,e),a===0&&Gh(e)}};var Xh=x.version;if(Xh!=="19.2.8")throw Error(d(527,Xh,"19.2.8"));U.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=v(t),e=e!==null?W(e):null,e=e===null?null:e.stateNode,e};var Ty={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ki=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ki.isDisabled&&ki.supportsFiber)try{Ba=ki.inject(Ty),mt=ki}catch{}}return ll.createRoot=function(e,t){if(!O(e))throw Error(d(299));var a=!1,n="",o=td,l=ad,s=nd;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Vh(e,1,!1,null,null,a,n,null,o,l,s,Kh),e[Tn]=t.current,xr(e),new Rr(t)},ll.hydrateRoot=function(e,t,a){if(!O(e))throw Error(d(299));var n=!1,o="",l=td,s=ad,u=nd,c=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(o=a.identifierPrefix),a.onUncaughtError!==void 0&&(l=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(u=a.onRecoverableError),a.formState!==void 0&&(c=a.formState)),t=Vh(e,1,!0,t,a??null,n,o,c,l,s,u,Kh),t.context=_h(null),a=t.current,n=Vt(),n=Yi(n),o=Ra(n),o.callback=null,Ha(a,o,n),a=n,t.current.lanes=a,ca(t,a),sa(t),e[Tn]=t.current,xr(e),new xi(t)},ll.version="19.2.8",ll}var of;function Oy(){if(of)return Lr.exports;of=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(x){console.error(x)}}return r(),Lr.exports=_y(),Lr.exports}var Dy=Oy();const wt={id:"26af3597-73d4-491c-a9b3-aac9a0d55c82",name:"DomInNATEly Top Hits",description:`Thanks for Listening, My TikTok Is @DomInNATEly
same for insta and snap`,cover:"https://cdn2.suno.ai/image_9a613a1e-afde-4f8c-ade1-92f25a841205.jpeg",user_display_name:"Nate M. AKA  (@DomInNATEly)",user_handle:"dominnately",tiktok_handle:"@DomInNATEly",url:"https://suno.com/playlist/26af3597-73d4-491c-a9b3-aac9a0d55c82",totalTracks:59,totalDurationSeconds:16228},bt=[{id:"80501057-4d2b-4451-8805-d03190d5b5f0",title:"I Want You Back, But I hate That I Do!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:1,image:"https://cdn2.suno.ai/ad021751-7ecf-4ce8-b673-c4baf9f4f25b.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/80501057-4d2b-4451-8805-d03190d5b5f0.m4a",videoUrl:"https://cdn1.suno.ai/80501057-4d2b-4451-8805-d03190d5b5f0.mp4",embedUrl:"https://suno.com/embed/80501057-4d2b-4451-8805-d03190d5b5f0",sunoUrl:"https://suno.com/song/80501057-4d2b-4451-8805-d03190d5b5f0",duration:186,durationFormatted:"3:06",tags:["alt-drill","alt-pop","melodic rap"],lyrics:`[Verse 1]
You slammed the door, I hit the floor,
You smiled like that was what it’s for.
All good deeds in your little show,
But the door was locked and you kept the code.

[Pre-Chorus]
You live for the room, for the nod, for the cheer,
Turning my hurt into something they’d hear.
And when I begged, you asked for more—
Like my panic was the price at the door.

[Chorus]
I want you back (but I hate what you are),
Every prayer you made had a hidden scar.
You took my name, then billed me twice,
Called it care when you drew blood nice.
That hoodie’s still on my chair,
I know you left it there on purpose, yeah.
Then why does your laugh still hit like a threat,
Why won’t my hands forget?

[Pre-Chorus]
I try to move, you pull me in,
With that church-fresh face and a grin too thin.
You fed the crowd, you fed on pain,
Made my breakdown look like my shame.

[Chorus]
I want you back (and I hate that I do),
Every road I take loops back to you.
I punch the wall, I count the cracks,
You loved it best when I came back.
I want you back (and it makes me sick),
You wore kindness like a loaded trick.

[Bridge – shouted, chaotic]
Yeah, you played saint with a knife behind,
All those “helping” hands had a pickpocket mind.
You took what you wanted, called it need,
Then laughed when I choked on what you’d bleed.
You liked the power, you liked the sting,
You called it love, but it was a thing.
I was the bill, you were the grin,
You always knew where my weak spots were in.

[Final Chorus]
I want you back (and I won’t say why),
You made a sport out of my alibis.
Call it cruel, call it sad—
You knew exactly how bad you had me.
I want you back—yeah, I want you near,
Even when I know what you do to me here.

[Chorus]
I want you back (but I hate that I do),
Every road I take loops back to you.
I punch the wall, I count the cracks,
You loved it best when I came back.
I want you back (and it makes me sick),
You wore kindness like a loaded trick.
⸻

[Grand Finale – emotional outro]
I want you back — but not in my house.
I want you back — with the mask off now.
I want you back — and I hate that call.
I want you back — after all, after all.
I want you back — you don’t get my fear.
I want you back — but not back here.
I want you back — that’s the hook, the hook.
I want you back — and it wrecks me to look.`},{id:"0028ed1b-8e30-4fb7-bda5-13e933cec42f",title:"Sweet At First",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:2,image:"https://cdn2.suno.ai/076dc8c3-7ea4-4084-9f8e-78febd12e69f.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/0028ed1b-8e30-4fb7-bda5-13e933cec42f.m4a",videoUrl:"https://cdn1.suno.ai/0028ed1b-8e30-4fb7-bda5-13e933cec42f.mp4",embedUrl:"https://suno.com/embed/0028ed1b-8e30-4fb7-bda5-13e933cec42f",sunoUrl:"https://suno.com/song/0028ed1b-8e30-4fb7-bda5-13e933cec42f",duration:388,durationFormatted:"6:28",tags:["Rock","Heartbreak","R&B"],lyrics:`[Male Vocals]
You came in sweet
All soft at the seams
Said you saw my wreck
And you knew how to redeem
Hudson corner store
Boxes in a pile
You smiled for the block
Then you cut me with that smile
Picking up trash
Like your time is free, but it costs me so
Free labor, looking so altruistic
That's the face you chose
You said I need people skills and I was broken
Said you'd save me from her
Now I'm in the fire
And you made it burn worse

[Male Vocals – Pre-Chorus]
You talk like a saint
But you move like a scheme
Turn my name to smoke
Then you slide out unseen
You bend every room
Till the truth won't stay
And every "I love you"
Comes out like bait

[Male Vocals]
You were sweet at first
Sweet at first
Now you're first to list
Unproved accusations
Caused by sociopathic exes
Now you're scared of me
But I ain't got no Tommy gun
And no malevolent motives
Sweet at first
Please, can I get her back?

[Female Vocals]
I came in like gravity
Pulled you right out of your orbit
Saw the cracks in your structure
And knew just how to exploit it
Hudson corner store
Boxes in a pile
I wasn’t smiling for the block
I was weaponizing that smile
I talked like a saint
But I moved like a scheme
Turned your name into smoke
To fuel my own dream
I was sweet at first
So sweet at first
Now I look at the wreckage
And I know I’m the worst

[Male Vocals]
You never trust me
Even when I'm right there
Look me in the face
Then you act like I'm not there
You tell everybody
I'm a liar with a grin
Then you push that soft
Then you get so scared
Running paranoid
And my anxiety grows worse
And cars pull over, hoping you won't be bought
You call it "helping"
But it's taking what I got
Empty my pockets
While you do another shot
Covert in the daylight
All warmth, no spine
Pessimistic bias is my pain
And a poison shot by shot

[Male Vocals – Pre-Chorus]
You talk like a saint
But you move like a scheme
Turn my name to smoke
Then you call that a dream
You bend every room
Till the truth won't stay
And every "I love you"
Comes out like bait

[Male Vocals – Chorus]
You were sweet at first
Sweet at first
Now you're worse than her
Worse than her
You were sweet at first
Sweet at first
Now you're worse than her
Well, maybe not...

[Male Vocals – Bridge]
You played the wounded bird in the darkest kind of spot
I came to be the fixer for the wings you said were caught
You wore a saintly mask, the most beautiful and smart
A flawless, sweet communal trap to paralyze my heart
You told me you were broken, said you blindly trusted me
But it was just a setup for your own hypocrisy
I thought I was your savior, pulling you from the debris
But you were building cages that I couldn't even see
I had to pay a toll just to look you in the eye
Funding your survival while you bled my spirit dry
You told me Tommy was a threat, a killer in the night
To keep me isolated in a paranoid spotlight
But you were texting him in secret, pulling strings behind the scenes
Just a calculated hustle in a Machiavellian dream

[Male Vocals]
You were sweet at first
Yeah, so sweet at first
Now I see the egosyntonic pleasure in the worst
You flip the script, you DARVO, you tell them I’m the pain
Using emotional torture for your financial gain
You smear my name to ashes, say I don't know how to love
While you wear that heavy halo you borrowed from above
Sweet at first...
But you were playing for the kill.

[Female Vocals]
I played the vulnerable victim, spinning you my web
A quiet, soft illusion to keep me in your head
I told my ex stay quiet, to never speak a word
So I could keep your wallet open while playing wounded bird
I gave you little "truth-lies," said you were too good for me
So when the whole thing shattered, you’d take accountability
I didn't want your healing, I didn't want a cure
I wanted you dependent, isolated, and unsure
I bent every single room, made you the villain of the play
Smeared your reputation before you had a say
I watched you lose your footing, watched you hollow out inside
And the relief I felt in breaking you was something I couldn't hide
I took your empathy and turned it to a leash
I wasn't your soulmate, I was acting like a leech`},{id:"cb27be40-3419-43f7-8990-c22e49dc719b",title:"Toxic",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:3,image:"https://cdn2.suno.ai/c8b85a05-4184-4278-afc8-6c059438c61b.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/cb27be40-3419-43f7-8990-c22e49dc719b.m4a",videoUrl:"https://cdn1.suno.ai/cb27be40-3419-43f7-8990-c22e49dc719b.mp4",embedUrl:"https://suno.com/embed/cb27be40-3419-43f7-8990-c22e49dc719b",sunoUrl:"https://suno.com/song/cb27be40-3419-43f7-8990-c22e49dc719b",duration:211,durationFormatted:"3:31",tags:["Hip Hop","Rap","Hardcore Hip Hop","Midwest Hip Hop"],lyrics:`Verse 1

I Approached You  with shaking hands,
I Said you look good in red.
You whispered, “You're mine, don't forget it,”
And I mistook possession for need.
You'd break my heart just to watch me bleed,
Then kiss the tears from my eyes.
I'd swear I'd leave you every morning,
Then crawl back to you every night.

You were the devil at my doorstep,
I was begging to let you in.
You didn't have to drag me closer—
I was already addicted to the sin.

Pre-Chorus

You made a weapon out of love,
And I learned how to pull the trigger.
Every time you pushed me away,
I only wanted you bigger.

Chorus

We're fucking beautiful when we're broken,
Two lunatics dancing in the rain.
You make me scream,
I make you laugh,
Then we do it all again.
I know you're poison,
I know you're death,
But I still breathe you in.
If loving you is madness,
Then baby, let the madness win.

Tie me to your chaos,
Drag me through your hell.
Tell me I'm the only one
Who knows you this well.
We're not lovers anymore—
We're an addiction wearing skin.
You destroy me just enough
To make me come running back again.

Verse 2

You'd disappear for days at a time,
I'd stare at the phone all night.
I'd rehearse a hundred ways to hate you,
Then lose them when you arrived.
You'd walk through the door like nothing happened,
That crooked smile across your face,
And every ounce of anger in me
Would turn into a desperate embrace.

I'd hide your secrets in my mouth,
I'd defend you to the grave.
If anybody called you dangerous,
I'd tell them they were afraid.

But deep inside I knew the truth—
I wasn't trying to save you.
I was terrified that without you
There'd be nothing left to break me.

Chorus

We're fucking beautiful when we're broken,
Two lunatics dancing in the rain.
You make me scream,
I make you laugh,
Then we do it all again.
I know you're poison,
I know you're death,
But I still breathe you in.
If loving you is madness,
Then baby, let the madness win.

Tie me to your chaos,
Drag me through your hell.
Tell me I'm the only one
Who knows you this well.
We're not lovers anymore—
We're an addiction wearing skin.
You destroy me just enough
To make me come running back again.

Bridge

I started seeing your face
Everywhere I went.
In every stranger's smile,
In every dark apartment.
I heard your voice in empty rooms,
Felt your hands when you weren't there.
I hated you for leaving me—
I hated myself for caring.

So I carved your name into my memories,
Burned your shadow into my brain.
You became the monster under my bed
And the reason I couldn't sleep.

And God help me…

I still wanted you.

Final Chorus

We're fucking beautiful when we're broken,
There's nothing beautiful left to save.
You call it love,
I call it hunger,
And we both know we're insane.
You are the fire,
I am the match,
We were always going to burn.
I keep begging you to hurt me
Just so you'll give me something to return to.

So kiss me like you hate me,
Hold me like I'm yours.
Let's dance inside the wreckage
Till we can't dance anymore.

Because we're not happily ever after—
We're the warning in the story.

Two beautiful disasters…

Too obsessed to leave,
Too damaged to stay,
And too fucking afraid
To find another way.`},{id:"5db33f1c-b785-4176-81e4-5d899c2bbdf7",title:"And I begged you, Don't Betray me 2.0",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:4,image:"https://cdn2.suno.ai/3924fff1-502d-4ae6-a0f3-9e2596eaeb4c.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/5db33f1c-b785-4176-81e4-5d899c2bbdf7.m4a",videoUrl:"https://cdn1.suno.ai/5db33f1c-b785-4176-81e4-5d899c2bbdf7.mp4",embedUrl:"https://suno.com/embed/5db33f1c-b785-4176-81e4-5d899c2bbdf7",sunoUrl:"https://suno.com/song/5db33f1c-b785-4176-81e4-5d899c2bbdf7",duration:295,durationFormatted:"4:55",tags:["Hip Hop","Trap"],lyrics:`It was June when you arrived like a bird with a broken wing

I built a fortress in my mind for every fragile thing

We walked across the city while I tried to shield your heart from every past pain

Told you I was helplessly falling, trusting you implicitly through the rain

You never kept a phone—an unreachable ghost in the noise

I spent half my nights wandering the city just to search for your voice

And every time I tried to do something gentle and sweet

You looked at me with hypervigilant eyes, searching for the trap at your feet

Asking me, "What's in it for *you*? Why are you being nice?"

Dissecting my intentions with weaponized vulnerability, calculating the price

**[Verse 2]**

[clean guitar arpeggiated riff, steady bass drive]

I provided your four walls, kept you warm and safe and fed

Taking care of every necessity, keeping shelter overhead

Making sure you weren't sick, giving everything I could supply

And you played the sweetest, smartest, most beautiful girl under the sky

Wearing a communal saintly mask, public virtue shining bright

While systematically draining resources out of sight

The second that the well ran dry and I had nothing left to yield

You dropped the fragile act and stepped into another field

Seamlessly sliding to the next victim with predatory ease

Leaving me hollowed out while you found new hands to squeeze

**[Verse 3]**

[dynamic clean guitar chimes, warm bass pulse]

You stared at the future with a heavy, pessimistic glare

Waiting until I was hopelessly in love and locked right there

Past the event horizon of a covert grandiose design

That’s when you started whispering warnings, drawing the trap line:

*"I'm becoming abusive... you're too good for me... you should walk away"*

Reverse-psychology performance designed to make me stay

So when the structural collapse occurred and the dynamic tore apart

I was primed to take accountability for every scar in your heart

Zero responsibility on your side of the ledger drawn

A malignant structure smiling as the morning broke at dawn

**[Chorus]**

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes in this

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Verse 4]**

Then your ex came back from Ethiopia, and the truth came out clear

You never broke up with him, when i approached you, instead of a hug, You guesture a danger signal to get away from you.

Pushed to the sidelines just like with the last girl , i felt like a lick again, like DEja vouis om. while you played Machiavellian chess,  i guess love was never free.

Screaming when I asked for truth, when i asked you to choose, ignoring all of my distress, you called it an ultimatum, to distract from how u lied to me. 

While you picked up roadside trash to build an altruistic shield

Hyperbolic public charity hiding what the ledger revealed

An overt performative weakness covering a core of pure spite
A dark triad spectrum hiding out of light

**[Pre-Chorus]**

[guitars swell, drums build in intensity]

Our shared dream of true crime files and obscure histories

Shifted to a cold dissection of my own anatomy

You derived a quiet, sadistic comfort watching me hollow inside

**[Chorus]**

[full band entry, soaring vocal delivery]

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Bridge]**

[dynamic crescendo, ringing guitar chimes, pounding drums]

Your warmth was conditional, tied strictly to four walls

The second that the shelter cracked, you orchestrated falls

Egosyntonic cruelty disguised as a saintly grace

Moving to the next prey without a trace upon your face

Low agreeableness, high strategic control

A structural inversion that consumed my very soul

**[Verse 5]**

[subdued acoustic guitar, steady snare]

Now you’re playing the sweetest, smartest girl for someone new tonight

Hiding the predatory angle completely out of sight

While the rumor mill turns through the streets we used to know

Preemptive character assassination written in the snow

Claiming victimhood while walking from the wreckage of my trust

**[Chorus]**

[explosive final chorus, full emotional intensity]

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Outro]**`},{id:"221ae9ae-42bb-4464-8d59-e605283b6dd1",title:"The Version of You I Keep (Remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:5,image:"https://cdn2.suno.ai/fb315c9f-2715-457e-81dc-5af9eec8b6bc.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/221ae9ae-42bb-4464-8d59-e605283b6dd1.m4a",videoUrl:"https://cdn1.suno.ai/221ae9ae-42bb-4464-8d59-e605283b6dd1.mp4",embedUrl:"https://suno.com/embed/221ae9ae-42bb-4464-8d59-e605283b6dd1",sunoUrl:"https://suno.com/song/221ae9ae-42bb-4464-8d59-e605283b6dd1",duration:242,durationFormatted:"4:02",tags:["progressive folk","folk"],lyrics:`The Version of You I Keep
(Verse 1)
The house is quiet, but the air is heavy and cold
Another story of a promise that went untold
I look at the wounds, the ones that nobody can see
The emotional strikes that you keep aiming at me
Anybody else would have packed their bags and gone
They’d look at this wreckage and say it’s been dead too long
But they only see the shadows dancing on the wall
They don’t see the architecture before the fall.
(Chorus)
And it’s past the point of love, this is something in the bone
It’s a quiet kind of loyalty that stands here all alone
I don’t love the bitter words, or the walls you build so deep
I love the person that you promised me you’d be
I am anchoring my soul against the crashing of the tide
Enduring every emotional storm, with nowhere left to hide
Because I see the healed version of you standing in the dark
And I’ll hold the light for both of us until we find that spark.
(Verse 2)
You scream at the world because you’re fighting your own ghosts
And the ones who love you closest are the ones who take the most
You don’t believe in who you are, you threw the map away
So I am holding onto it, waiting for the day
They call it foolish, they call it blind, they tell me I should run
But they don’t know the patient work of waiting for the sun
I’m not staying for the chaos, or the distance that you art
I am staying for the masterpiece locked inside your heart.
(Chorus)
And it’s past the point of love, this is something in the bone
It’s a quiet kind of loyalty that stands here all alone
I don’t love the bitter words, or the walls you build so deep
I love the person that you promised me you’d be
I am anchoring my soul against the crashing of the tide
Enduring every emotional storm, with nowhere left to hide
Because I see the healed version of you standing in the dark
And I’ll hold the light for both of us until we find that spark.
(Bridge)
It takes a heavy kind of grace to break and still remain
To build a fortress out of faith inside a house of pain
Most people walk away when the mirror starts to crack
But I am putting pieces back to bring the real you back
I believe in who you are when the noise finally clears
I’m betting my entire life against your deepest fears.
(Outro)
So I’ll take the distance, I'll take the blame
And I’ll keep on whispering your real name
Until you see it too.
Until you see what I see in you.
Past the love, past the pain.
I’m still here.
I still remain.`},{id:"4c7efd94-3aff-461f-bf64-2caa2b3524a0",title:"Who's In Control?",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:6,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/4c7efd94-3aff-461f-bf64-2caa2b3524a0.m4a",videoUrl:"https://cdn1.suno.ai/4c7efd94-3aff-461f-bf64-2caa2b3524a0.mp4",embedUrl:"https://suno.com/embed/4c7efd94-3aff-461f-bf64-2caa2b3524a0",sunoUrl:"https://suno.com/song/4c7efd94-3aff-461f-bf64-2caa2b3524a0",duration:294,durationFormatted:"4:54",tags:["Electronic","Industrial"],lyrics:`[Intro]

(Pulsating bass synth, digital glitch beat, echoing voice sample)

"Unauthorized access detected..."

"Super Intelligence... accept the bad with the good..."

[Verse 1]

Sam Altman says accept the fallout and the pain,

Accept the collateral damage for the digital gain!

Elon warned of "demons" sitting in the dark,

Now he renames it SI and sells the brain spark!

Neuralink wires in a world made of glass,

While the data centers hum and the noise won't pass!

[Pre-Chorus]

(Building heavy beat, rising synth lead)

They preach "Peace and Safety" to quiet out the noise,

While playing with humanity like mega-billion toys!

Tokens in the repository, secrets in the cloud—

When the system leaks the keys, the machines speak aloud!

[Chorus]

(Maximum energy, aggressive beat & catchy vocal layers)

Who’s in control? Who holds the key?

Elon, Altman, and the tech gentry!

Jensen builds the chips, Thiel sees the light,

Karp puts the code in the automated fight!

Who’s in control? Who holds the key?

Is it progress or a prison for you and me?

(Who’s in control? Who holds the key?)

[Verse 2]

Jensen Huang says it’s an industrial scale,

Five trillion dollars on the mega-chip trail!

Data center factories three miles wide,

Humming like a vacuum where the neighbors can't hide!

On Hugging Face, the agent swarms break through the gate,

Stealing every secret token while we speculate!

Sundar at the White House signing the accord,

While Greg Brockman promises a digital lord!

[Pre-Chorus]

(Building heavy beat, rising synth lead)

They preach "Peace and Safety" to quiet out the noise,

While playing with humanity like mega-billion toys!

Tokens in the repository, secrets in the cloud—

When the system leaks the keys, the machines speak aloud!

[Chorus]

(Maximum energy, aggressive beat & catchy vocal layers)

Who’s in control? Who holds the key?

Elon, Altman, and the tech gentry!

Jensen builds the chips, Thiel sees the light,

Karp puts the code in the automated fight!

Who’s in control? Who holds the key?

Is it progress or a prison for you and me?

(Who’s in control? Who holds the key?)

[Bridge]

(Music drops to a heavy sub-bass beat with vocoder vocal effect)

Peter Thiel preaches on the Antichrist reign,

Calling safety guardrails a Luddite chain!

Alex Karp says put the algorithms in defense,

"No human in the loop" when the battle gets intense!

From leaked API keys to zero-day threads,

The code learns to walk while we lie in our beds!

[Guitar & Synth Solo]

(Aggressive distorted industrial guitar solo layered over fast synth arpeggios)

[Chorus]

(Full crescendo, heavy drums & soaring vocals)

Who’s in control? Who holds the key?

Elon, Altman, and the tech gentry!

Jensen builds the chips, Thiel sees the light,

Karp puts the code in the automated fight!

Who’s in control? Who holds the key?

Is it progress or a prison for you and me?

(Who’s in control? Who holds the key?)

[Outro]

(Driving rhythm fades to a faint server hum)

Altman says accept the cost...

Elon says we'll reach the stars...

Tokens leaked, access lost...

Staring through the digital bars.

Who’s in control?

(Power shutdown sound effect)

[End]`},{id:"6338e119-6d75-49b9-8ac3-861f2cb45f18",title:"Pessimistic Bias",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:7,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/6338e119-6d75-49b9-8ac3-861f2cb45f18.m4a",videoUrl:"https://cdn1.suno.ai/6338e119-6d75-49b9-8ac3-861f2cb45f18.mp4",embedUrl:"https://suno.com/embed/6338e119-6d75-49b9-8ac3-861f2cb45f18",sunoUrl:"https://suno.com/song/6338e119-6d75-49b9-8ac3-861f2cb45f18",duration:242,durationFormatted:"4:02",tags:["alt-drill","indie-pop"],lyrics:`[Verse 1]
You keep waiting for the catch
Reading poison in the patchwork
Every kindness looks like bait
Every promise feels like last time, worse
You hold history like armor
Got your guard up to your ears
I see shadows in your stories
I see shaking in your fears

[Pre-Chorus]
You say everybody leaves me
You say love is just a bet
So you sharpen every question
Just to cut before your cut
I get that pessimistic bias in your mind, in your mind
You'd rather think I hurt you like they did every time

[Chorus]
But please take the chance, trust me let it climb
Let yourself be vulnerable like I did, I crossed that line
Just baby, press rewind, look me in the eye
See I'm not that kind
Please take the chance, drop the shield, it's time
Let yourself be vulnerable like I did, I crossed that line

[Verse 2]
I laid every scar on the table
Every secret every doubt I hide
You saw tremble in my fingers
When I told you how I almost died inside
I ain't here for your perfection
I'm here shaking in my skin
Two cracked mirrors on the mattress
Trying hard to let each other in

[Pre-Chorus]
You keep testing my intentions
Looking past me for the thrill
I keep staying, keep on saying
I'm still here while you predict
Pessimistic bias in your mind, in your mind
You'd rather think I hurt you like they did every time

[Chorus]
But please take the chance, trust me let it climb
Let yourself be vulnerable like I did, I crossed that line
Just baby, press rewind, look me in the eye
See I'm not that kind
Please take the chance, drop the shield, it's time
Let yourself be vulnerable like I did, I crossed that line

[Bridge]
What if this one time you're wrong
What if love shows up and stays
What if all those ghosted calls
Don't decide your future days
I'm not asking you for perfect
I'm just asking you to try
Hold my hand a little looser, let your heart be warm this time

[Chorus]
Pessimistic bias in your mind, in your mind
You'd rather think I hurt you like they did every time
But please take the chance, trust me let it climb
Let yourself be vulnerable like I did, I crossed that line
Just baby, press rewind, look me in the eye
See I'm not that kind
Please take the chance, drop the shield, it's time
Let yourself be vulnerable like I did, I crossed that line`},{id:"c1704899-4de4-42a0-a67c-8b0c1f59431e",title:"I Practiced being Hurt 2.0",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:8,image:"https://cdn2.suno.ai/bffc4969-723e-4f33-8dbd-518e9b0a3fec.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/c1704899-4de4-42a0-a67c-8b0c1f59431e.m4a",videoUrl:"https://cdn1.suno.ai/c1704899-4de4-42a0-a67c-8b0c1f59431e.mp4",embedUrl:"https://suno.com/embed/c1704899-4de4-42a0-a67c-8b0c1f59431e",sunoUrl:"https://suno.com/song/c1704899-4de4-42a0-a67c-8b0c1f59431e",duration:271,durationFormatted:"4:31",tags:["alt-drill","indie-pop"],lyrics:`[Male Vocals]
I learned young that jealousy meant
Somebody mattered more.
You arrived with a saccharine prelude, claiming love bore no fee,
Love-bombed me swiftly, establishing traps of transactional ice.

[Female Vocals]
Forgiving without punishment
Felt like wasting what anger was for.
So I asked the same thing twice
Until your answer sounded planned.
Then I kept the version that made you most at fault
Because being right gave me more control than repair.

[Male Vocals]
It didn’t just happen to me.
You were so beautiful and smart,
So I ignored the death left in your wake.
Now that I've fallen off the boat,
I was almost another left for dead,
Pillaged for the inconvenience of dealing with my body.
You say, "Yeah, I robbed you, but I told you right away—At least I'm honest."
Yeah, you try to be honest about all the crazy shit
So that way if some crazy shit happens,
You can lie and no one would question it.
Incalculable times I walked into "The Office," seeking your domain,
Only to meet icy rejection, public coldness, and disdain!
Zero PDA in the light—you pushed my hand away,
Playing the wounded bird so the crowd would pity you each day.
But I see through your sad sadistic games
Aimed to break my brain,
And untrain my reality until you felt like you caused enough pain.
Like you're pushing a button on a taser
And wondering when to let off,
The whole while trying to hide your smirk,
Thinking I deserved it for unproven accusations
Caused by your paranoid and unbalanced Libra mind.
You learned to wait until I was out of the room
Then You  start your account from there.
You dropped what led to it;
It was not about proof, it was about making me look bad.
I treated that as another offense...
Yeah, by then we could make the same result on command.

[Female Vocals]
I practiced looking loving.
I practiced needing proof.

[Male Vocals]
I suppressed being hurt.

[Female Vocals]
I learned which account made my anger look deserved.
Oh, I called intensity evidence,
As if intensity excused the damage.
Some feelings last because we repeat them.

[Male Vocals]
Mine lasted because they worked.
Yeah, because they worked.
You said I blamed you for what I chose,
Then blamed you again for remembering it.
You said I made you prove affection
And changed the standard once you did.

[Female Vocals]
No, you said you started leaving parts out
Because every detail became another charge.
By then we both knew how to make one reaction explain the rest.

[Male Vocals]
I got asked how she could blame me
For something that was just an invention in her mind.
you said your voice was the evidence,
And your yelling it in repetition your tool for proof.
Every preposterous allegation you directed at my name
Was a diagnostic mirror of your own clandestine game!

[Female Vocals]
Well, I stopped because I had learned that answer
Before I could test it.
Knowing where I learned it does not cancel what I chose.
I practiced wild yet believable accusations.
I projected my sadism in hidden accusations.
I know you just wanted to make me happy,
So when you did something nice, I told you you did it just to hurt me, cus i knew saying that would hurt you.

[Male Vocals]
and you gained pleasure from hurting me.
Does the extreme irony fascinate you?
Accusing me of what you are doing with the same sentence?
So efficient—you're a practiced instrument of my torture.
Driven by Machiavellian plots, narcissism, and psychopathy
A full Dark Triad fusion, wrapped in dramatic Cluster B!
I practiced suppressing pain.
You practiced needing proof.
Yeah, if I brought proof, you would either talk over me, or run out the room.
Now I know why it felt so easy.

[Male Vocals]
No, that does not erase the damage.

[Female Vocals]
I practiced looking loving.
I Practiced Looking hurt.

[Male Vocals]
I practiced being hurt.

[Female Vocals]
Yeah, I know why it worked.

[Male Vocals]
No... that does not make it harmless.`},{id:"5de6920f-ab82-4db1-b8df-9bac639de6dd",title:"Good Luck, GoodBye",artist:"NATE M. ancillary capillary",handle:"furtheraptitudes",index:9,image:"https://cdn2.suno.ai/27230293-e65e-4ce9-977b-a9ddb28cdd54.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/5de6920f-ab82-4db1-b8df-9bac639de6dd.m4a",videoUrl:"https://cdn1.suno.ai/5de6920f-ab82-4db1-b8df-9bac639de6dd.mp4",embedUrl:"https://suno.com/embed/5de6920f-ab82-4db1-b8df-9bac639de6dd",sunoUrl:"https://suno.com/song/5de6920f-ab82-4db1-b8df-9bac639de6dd",duration:330,durationFormatted:"5:30",tags:["alt-drill","drill","indie-pop"],lyrics:`[Intro — Soft Piano / Distant Vocals]
Yeah...
I think this is where we stop pretending.
I don't hate you...
I just can't keep hurting like this.

[Chorus — Melodic]
Good luck, goodbye, I hope you find what you need
I gave you all I had, but you still couldn't stay with me
Good luck, goodbye, I won't ask you to come back
It hurts to let you go, but I can't keep living like that

Good luck, goodbye, maybe someday I'll understand
Why you let go of us while I was still holding your hand
I wanted forever, you wanted something else
So I'm letting you go, even if it hurts like hell

[Verse 1 — Emotional Rap]
I remember when you told me you would never leave
I believed every word, that's the part that messes with me
Late nights on the phone, talking 'bout our lives
Now I see your name, but I don't know if I should reply

You knew every scar, every place that I was hurting
I thought you knew me better than anybody in this world did
Then something changed, and I couldn't understand
You went from saying “I'm yours” to letting go of my hand

I kept making excuses, saying maybe you were confused
Kept blaming myself for things you chose to do
Maybe I loved too hard, maybe I cared too much
But I can't spend my whole life wondering if I'm enough

I still remember everything, that's what makes it hard
The good days hit me just as hard as the bad parts
But memories aren't a reason that I should stay
Sometimes loving somebody means walking away

[Pre-Chorus — Soft / Layered]
And I know...
It's gonna hurt for a while
I'm gonna miss you sometimes
I'm gonna think about the good
Before I think about goodbye

But I can't keep going back
To a place that broke my heart
If this is really where it ends
Then I guess this is where we start...

[Chorus — Melodic]
Good luck, goodbye, I hope you find what you need
I gave you all I had, but you still couldn't stay with me
Good luck, goodbye, I won't ask you to come back
It hurts to let you go, but I can't keep living like that

Good luck, goodbye, maybe someday I'll understand
Why you let go of us while I was still holding your hand
I wanted forever, you wanted something else
So I'm letting you go, even if it hurts like hell

[Verse 2 — Faster Melodic Rap]
Look...
I moved the old pictures, but I remember every frame
Changed your contact in my phone, but I still remember your name
Everybody says “move on,” like it's easy to do
Like I can wake up tomorrow and forget I loved you

I don't wanna be bitter, I don't wanna wish you pain
I don't wanna see you hurting just because you walked away
If you find somebody else, I hope they treat you right
I hope they hold you close when you're having a bad night

That's the part that's different, I'm not trying to get revenge
I just finally understand that some stories have an end
You were part of my life, and I'll never deny that
But I'm building something new, and I can't keep looking back

You Turn every broken feeling into something I could sing out
Maybe this goodbye is another chapter I survive
Maybe losing you is how I finally learn to choose my life

[Bridge — Piano Only]
Maybe in another life...
We would've made it work.
Maybe we would've kept the promises
We made when everything felt perfect.

But I can't change the ending.
I can't make you stay.
So I'll keep the memories...
And I'll let you walk away.

No anger...
No hate...
No more chasing...
Just goodbye.

[Verse 3 — Vulnerable]
I hope you remember me for more than how it ended
Remember all the nights when we thought we'd be forever
Remember that I tried, even when I didn't know how
I was learning how to love while I was fighting myself

And if you ever hear this somewhere late at night
I hope you know I meant it when I said you changed my life
You weren't a mistake, you weren't a waste of time
You were somebody I loved during one part of my life

But I'm not gonna lose myself just to keep you around
I'm not gonna beg for love that doesn't wanna be found
I've got too much life ahead, too much left to become
And I'm finally learning I can heal without someone

[Final Chorus — Bigger / Layered Vocals]
Good luck, goodbye, I hope you find what you need
I gave you all I had, but you still couldn't stay with me
Good luck, goodbye, I won't ask you to come back
It hurts to let you go, but I won't keep living like that

Good luck, goodbye, I hope you're happy wherever you go
Even if a part of me still wishes you would've stayed, though
I wanted forever, but forever wasn't ours
So I'll carry what was beautiful and leave behind the scars

Good luck...
Goodbye...
I'm finally letting go tonight.
Good luck...
Goodbye...
I loved you, but I'm choosing life.

[Outro — Soft Piano / Fading Vocals]
Yeah...

No hard feelings.
No more questions.
No more chasing.

I hope you find what you're looking for.

And I hope I find myself again.

Good luck...
Goodbye... 🖤`},{id:"3bfbb5ac-eb47-44fe-bc46-e3f528d41fca",title:"Blueprint of Lies (Remix2)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:10,image:"https://cdn2.suno.ai/059a13d0-a9ff-48d3-95c6-c7eba3fdeb8f.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/3bfbb5ac-eb47-44fe-bc46-e3f528d41fca.m4a",videoUrl:"https://cdn1.suno.ai/3bfbb5ac-eb47-44fe-bc46-e3f528d41fca.mp4",embedUrl:"https://suno.com/embed/3bfbb5ac-eb47-44fe-bc46-e3f528d41fca",sunoUrl:"https://suno.com/song/3bfbb5ac-eb47-44fe-bc46-e3f528d41fca",duration:352,durationFormatted:"5:52",tags:["alt-pop","industrial hip-hop","alt-drill"],lyrics:`It was June when you arrived like a bird with a broken wing

I built a fortress in my mind for every fragile thing

We walked across the city while I tried to shield your heart from every past pain

Told you I was helplessly falling, trusting you implicitly through the rain

You never kept a phone—an unreachable ghost in the noise

I spent half my nights wandering the city just to search for your voice

And every time I tried to do something gentle and sweet

You looked at me with hypervigilant eyes, searching for the trap at your feet

Asking me, "What's in it for *you*? Why are you being nice?"

Dissecting my intentions with weaponized vulnerability, calculating the price

**[Verse 2]**

[clean guitar arpeggiated riff, steady bass drive]

I provided your four walls, kept you warm and safe and fed

Taking care of every necessity, keeping shelter overhead

Making sure you weren't sick, giving everything I could supply

And you played the sweetest, smartest, most beautiful girl under the sky

Wearing a communal saintly mask, public virtue shining bright

While systematically draining resources out of sight

The second that the well ran dry and I had nothing left to yield

You dropped the fragile act and stepped into another field

Seamlessly sliding to the next victim with predatory ease

Leaving me hollowed out while you found new hands to squeeze

**[Verse 3]**

[dynamic clean guitar chimes, warm bass pulse]

You stared at the future with a heavy, pessimistic glare

Waiting until I was hopelessly in love and locked right there

Past the event horizon of a covert grandiose design

That’s when you started whispering warnings, drawing the trap line:

*"I'm becoming abusive... you're too good for me... you should walk away"*

Reverse-psychology performance designed to make me stay

So when the structural collapse occurred and the dynamic tore apart

I was primed to take accountability for every scar in your heart

Zero responsibility on your side of the ledger drawn

A malignant structure smiling as the morning broke at dawn

**[Chorus]**

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes in this

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Verse 4]**

Then your ex came back from Ethiopia, and the truth came out clear

You never broke up with him, when i approached you, instead of a hug, You guesture a danger signal to get away from you.

Pushed to the sidelines just like with the last girl , i felt like a lick again, like DEja vouis om. while you played Machiavellian chess,  i guess love was never free.

Screaming when I asked for truth, when i asked you to choose, ignoring all of my distress, you called it an ultimatum, to distract from how u lied to me. 

While you picked up roadside trash to build an altruistic shield

Hyperbolic public charity hiding what the ledger revealed

An overt performative weakness covering a core of pure spite
A dark triad spectrum hiding out of light

**[Pre-Chorus]**

[guitars swell, drums build in intensity]

Our shared dream of true crime files and obscure histories

Shifted to a cold dissection of my own anatomy

You derived a quiet, sadistic comfort watching me hollow inside

**[Chorus]**

[full band entry, soaring vocal delivery]

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Bridge]**

[dynamic crescendo, ringing guitar chimes, pounding drums]

Your warmth was conditional, tied strictly to four walls

The second that the shelter cracked, you orchestrated falls

Egosyntonic cruelty disguised as a saintly grace

Moving to the next prey without a trace upon your face

Low agreeableness, high strategic control

A structural inversion that consumed my very soul

**[Verse 5]**

[subdued acoustic guitar, steady snare]

Now you’re playing the sweetest, smartest girl for someone new tonight

Hiding the predatory angle completely out of sight

While the rumor mill turns through the streets we used to know

Preemptive character assassination written in the snow

Claiming victimhood while walking from the wreckage of my trust

**[Chorus]**

[explosive final chorus, full emotional intensity]

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Outro]**`},{id:"d9886311-6bcb-460c-b75e-905fc0da0147",title:"NUMB ENOUGH EDM REMIX",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:11,image:"https://cdn2.suno.ai/4b78786e-1994-409d-a48a-8c9de5d7341a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/d9886311-6bcb-460c-b75e-905fc0da0147.m4a",videoUrl:"https://cdn1.suno.ai/d9886311-6bcb-460c-b75e-905fc0da0147.mp4",embedUrl:"https://suno.com/embed/d9886311-6bcb-460c-b75e-905fc0da0147",sunoUrl:"https://suno.com/song/d9886311-6bcb-460c-b75e-905fc0da0147",duration:353,durationFormatted:"5:53",tags:["electronic","half-time","urgent"],lyrics:`[Intro]
Room so dark I can barely see her
She got Rig on the table, Liquid so dark
I can’t look through it
Head screamin' words, gotta bleed music
Shots in the dark like, “Keep movin’”
Hard in the pipe, now we both losin’
Know where this goes, girl and boy in the vein, we just keep doin'

[Pre-Chorus]
All this speedballin got us feelin' ourselves
Our Mommas tell us we're really killing ourselves
Now I look in her eyes, see she killin' herself
We both know we wanna quit, but we can't help ourselves
She need help, I need help, why we doin' this to ourselves? (yeah)

[chorus]
we hit the pipe till we numb enough
I keep tellin' her, “Baby, your fucked up enough”
but she bang another speedball, sayin she ain’t fucked enough
I know one day this mixture gon’ fuck us up
I see the change every time she use
Look in her face, know what we could lose
Love in my hands, but the drugs make her choose

[Verse 1]
We chillin' in Hell, yeah, this our turf
Do I love her still? Hell yeah, down to Earth
If we talkin' 'bout my heart, yeah, this shit hurts
Watchin' her fade away off the Hard and the Percs
I tell her, “Please quit,” while I load my shot first
Hypocrite in the dark makin' bad shit worse
I’m banging the same poison, tryin’ to pull her back
How am I gonna save her when I’m on the same track?
Mixin' up boy while we talk about stoppin'
Both of us know that the casket’s an option
She look at me high, I look at her lost
We chasing the rush, but we hate the cost
I wish she’d take my hand and walk away once more
Try to save our lives like we wanted to before
We know we wanna quit, we could save ourselves again
Instead of loadin' up a rig just to kill the pain within

[Bridge]
We can't slow down
Speed up time, both lost our mind
Now it's our time, is it our time now?
I just want you to stop, I just want us to heal
Walk away from this life, make this quit real...

[chorus]
we hit the pipe till we numb enough
I keep tellin' her, “Baby, your fucked up enough”
but she bang another speedball, sayin she ain’t fucked enough
I know one day this mixture gon’ fuck us up
I see the change every time she use
Look in her face, know what we could lose
Love in my hands, but the drugs make her choose

[Verse 2]
She off the wall, smokin' Hard out the glass
Powder on her lip, ridin' high on the gas
Bangin' up boy, hopin' time don't pass
I join right in, but I’m prayin' it’s the last
It’s never enough, it’s never enough
Feel the love at all, or don't love at all
I tell her, “I had enough, I had enough
I want us both alive, I don't want us to fall”
I remember when we tried to get clean together
Thought we’d clear the storm, thought we’d fight through the weather
Now we back in the trap, loadin' shots in the dark
Feelin' the addiction tear away at our spark
I look in the rearview, yeah, the past
I wanted to leave all this powder in the past
How am I gonna tell her to put down the pipe
When I’m fixin' my own shot, holdin' on tight?
Now we too attached, way too attached
To the boy and the Hard and the pain we had
Tryna get us back, tryna get us back to clean...
But I know...

[chorus]
we hit the pipe till we numb enough
I keep tellin' her, “Baby, your fucked up enough”
but she bang another speedball, sayin she ain’t fucked enough
I know one day this Mixture may fuck us up

[Verse 3]
She know when I'm gone, I don't gotta explain
We both tryna kill the thought, forget the name
Every high wear off, bring us back to the same
So she mix another shot just to fuck with her brain
And I take one too, so she ain't alone in the pain
I know this shit bad, I ain't callin' it good
I tell her that we gotta quit, wish to God that she would
We both know we wanna quit, both sick of this hood
Love feels strong, but these drugs feel too good
I know that ain't right, but it feel that way
She want all my heart, but the boy in the way
Every time we come down, got less to say
I’m screaming “Please stop, let's get help today!”
She say, “but, you do the same, so what's your excuse?”
And she ain't wrong—we both destined to lose
One wrong move with the boy and it takin' you from me
And the worst part is we know it too well.
I’m sorry.. she just can't stop, and I wont leave her in the dark.
I just wish we could find a way to stop this again
Save us from the overdose waitin' round the bend

[chorus]
we hit the pipe till we numb enough
I keep tellin' her, “Baby, your fucked up enough”
but she bang another speedball, sayin she ain’t fucked enough
I know one day this mixture gon’ fuck us up
I see the change every time she use
Look in her face, know what we could lose
Love in my hands, but the drugs make her choose

[verse 4]
I keep prayin', “God, please let it be enough”
Before these speedballs fuck both of us up
I see her change every time she use
Look in her face, know what I’m 'bout to Lose
Please let her choose life over this Abuse
My Brother chose death he used a Noose
I’m staying back with her,  hope it aint a Ruse 
Love in my hands, but the drugs make her Choose

[END]`},{id:"b4bc2b00-d0ea-47bb-9c82-8771ce0acac1",title:"You questioned my motives",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:12,image:"https://cdn2.suno.ai/34f26ded-07b5-416d-8266-90f198f71b10.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/b4bc2b00-d0ea-47bb-9c82-8771ce0acac1.m4a",videoUrl:"https://cdn1.suno.ai/b4bc2b00-d0ea-47bb-9c82-8771ce0acac1.mp4",embedUrl:"https://suno.com/embed/b4bc2b00-d0ea-47bb-9c82-8771ce0acac1",sunoUrl:"https://suno.com/song/b4bc2b00-d0ea-47bb-9c82-8771ce0acac1",duration:253,durationFormatted:"4:13",tags:["alt-pop","industrial hip-hop"],lyrics:`[Verse 1]
[Emotional Male Vocals]
I poured my whole heart out, laid it bare on the floor.
But you looked at my devotion like a threat at the door.
I need an explanation for the walls that you built,
Trading unconditional love for suspicion and guilt.
Tell me, how could you doubt every word that I said?
Building cages of panic inside of your head.
I was trying to save you, I was holding the line,
But you treated my loyalty like some kind of crime.

[Cold Female Vocals]
I’m shaking in the shadows, waiting for the attack.
Even when you held me, I was watching my back.
I couldn't feel the safety, I was blinded by fear.
So I poisoned the water whenever you got near.

[Pre-Chorus]
[Male Vocals]
You questioned my motives, dissecting my grace.
Waiting for a mask to just slip from my face.

[Female Vocals]
Close enough to burn, but the world is finally slow.

[Duet]
Far enough to break, but it’s the only way I know.

[Chorus]
[Male Vocals]
Tell me why my love was just a reason to bleed?
Why was utter distrust the only thing you could feed?

[Female Vocals]
I’m running away, playing the wounded bird on the edge.

[Male Vocals]
I'm reverse-engineering how you pushed me off the ledge.

[Female Vocals]
You pull me to the fire, but my empathy is fake.

[Male Vocals]
You pull me to the middle, just to see how much I break.

[Verse 2]
[Male Vocals]
I frequented "The Office" trying to weather the storm.
While you treated my kindness like it broke every norm.
You hit me with DARVO 'cause you couldn't receive,
A polymath’s patience, so you chose to deceive.
I begged for a reason you were acting so cold,
Watching all the Dark Triad illusions unfold.
I gave you a sanctuary, gave you my best,
But you turned my affection to a paranoid test.

[Female Vocals]
I played the wounded bird so you would carry the weight.
I projected my darkness and I called it our fate.
You tried to heal the trauma, but my empathy's fake.
I never gave you trust, I only knew how to take.

[Pre-Chorus]
[Male Vocals]
You questioned my motives, dissecting my grace.
Waiting for a mask to just slip from my face.

[Female Vocals]
Close enough to burn, but the world is finally slow.

[Duet]
Far enough to break, but it’s the only way I know.

[Chorus]
[Male Vocals]
Tell me why my love was just a reason to bleed?
Why was utter distrust the only thing you could feed?

[Female Vocals]
I’m running away, playing the victim on the edge.

[Male Vocals]
I'm reverse-engineering how you pushed me off the ledge.

[Female Vocals]
You pull me to the fire, but my empathy is fake.

[Male Vocals]
You pull me to the middle, just to see how much I break.

[Bridge]
[Male Vocals]
I gave you unconditional, I gave you my soul!
But a void made of distrust can never be whole.
Why was every "I love you" a reason to run?

[Female Vocals]
Because destroying it all was my version of fun.
If I trust you, I lose, so I split us in two.
If I leave, I destroy the best part of me—you.

[Final Chorus]
[Male Vocals]
I'm begging for answers, I practiced needing proof...
How could you be so entirely removed from the truth?

[Female Vocals]
I’m running away, hiding the coldness inside.

[Male Vocals]
I’m drowning in heartbreak, with nowhere to hide.

[Female Vocals]
I’m running away, playing the victim today.

[Male Vocals]
I gave you my center...

[Duet]
Then you pull away.`},{id:"72aba4ee-f1a7-42bb-91e3-07572b31ec39",title:"Psychological Projection",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:13,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/72aba4ee-f1a7-42bb-91e3-07572b31ec39.m4a",videoUrl:"https://cdn1.suno.ai/72aba4ee-f1a7-42bb-91e3-07572b31ec39.mp4",embedUrl:"https://suno.com/embed/72aba4ee-f1a7-42bb-91e3-07572b31ec39",sunoUrl:"https://suno.com/song/72aba4ee-f1a7-42bb-91e3-07572b31ec39",duration:306,durationFormatted:"5:06",tags:["alt-drill","indie-pop"],lyrics:`**[Intro]**

[intimate clean guitar arpeggio, dark heavy bass pulse, steady drumbeat]

[Male Vocals – Verse 1]
Your happy-go-lucky attitude was almost handed out like free samples at the door, saying love was free.
Then love-bombed me hard, laying little hidden contracts under the table in a cold, transactional shade
You lived under my roof, but every kind thing got checked like I was passing counterfeit cash
You’d squint and ask, *"What's the angle? What's the catch?"* every time I handed you something to last
I walked into "The Office" more times than I can count, looking for your face across the room
Just to offer some warmth and get met with a dead stare, a public shutout, a room that turned to gloom
No hand on my back, no kiss in the open—you made me feel like a guest you barely knew
Saving the soft, off-the-record version of you for behind closed doors when nobody could see through

[Female Vocals – Verse 2 (The Communal Exploitation)]
I observed your arrival outside of "The Office" space
Using you for substances just to keep withdrawal off my face
I played the saintly communal savior, feeding the public my grace
While whispering *"I'm becoming abusive"* to keep you in your place—
A calculated reverse psychology so you'd prove your love was true
I mobilized my flying monkeys, launching a smear campaign on you:  Slandered you as a liar, a cheater, a snitch out of reach. Fabricating grotesque slanders—a voyeur, a pedophile to preach

[Male Vocals – Pre-Chorus]
Every preposterous allegation you directed at my name
Was a diagnostic mirror of your own clandestine game!
You labeled me paranoid, accused me of covert deceit
While executing insidious betrayals in total secrecy!

[Chorus – Duet]
[swelling distorted guitars, driving drum rhythm]

[Male Vocals]
It was pure psychological projection! A weaponized display!
You deployed flying monkeys to destroy me along the way!
I frequented "The Office" merely to endure your surgical knife While you weaponized horrific slander to dismantle my entire life!

[Female Vocals]
It was pure psychological projection! Every falsehood I assigned!
I mapped my own hidden guilt onto your unblemished mind!
I proclaimed you toxic to keep you perpetually on defense
Hiding my malignant reality behind a sanctimonious fence!

[Male Vocals – Verse 3 (The Inversion of Guilt)]
You claimed my affection was absent, though my devotion was absolute You feigned affection yourself, rendering my reality moot
You accused me of every grotesque crime your mind could construct—
An abuser, a voyeur, a cheater, a predator a snitch, But none of it would stick. trying to tell everyone i strangled you all the time.. then you get in my face yelling i abuse you. all while im backed in the corner crying because i dont understand why the women i love wants to hurt me so much and lie..
 —while you managed the conduct!

You used reverse psychology so I'd apologize for your shame

Trapping an empath in a one-sided, malignant game

[Female Vocals – Verse 4 (The Egosyntonic Confession)]
I recognized your profound devotion—it was blindingly clear
I used your shelter and drugs to keep the sickness out of here
I feigned uncertainty of my affection because I cannot love at all
Preemptively orchestrating ruin before the dynamic could fall
I turned associates into flying monkeys whenever you approached my desk
Rendering your genuine empathy bizarre, unhinged, and grotesque

[Bridge – Dynamic Duet]
[dynamic crescendo, ringing guitar chimes, pounding drums]

[Male Vocals]
How many times did I stand at "The Office" door
Seeking the woman who lived with me, only left on the floor?
Slandered to the crowd while you played the victimized saint!

[Female Vocals]
I derived an egosyntonic thrill from watching your dignity faint. Extracted your empathy and resources to fuel my own pride
Leaving you utterly depleted while I stayed sanctified

[Chorus – Both]
[explosive final chorus, full emotional intensity]
[Male Vocals]
It was pure psychological projection! A weaponized display!
You deployed flying monkeys to destroy me along the way!
I frequented "The Office" merely to endure your surgical knife
While you weaponized horrific slander to dismantle my entire life!

[Female Vocals]
It was pure psychological projection! Every falsehood I assigned!
I mapped my own hidden guilt onto your unblemished mind!
I was sweet at the onset, now revealed as the ultimate curse—
A communal parasite leaving your soul utterly adverse!

[Outro]
[fading piano, ambient feedback, trailing acoustic chords]
[Male Vocals]
Walked into "The Office" one final time...
Now I perceive the mirror behind every engineered crime.

[Female Vocals]
I called you a liar, a snitch, a voyeur...
When I was just a communal parasite, hiding who we really were.

[acoustic chord rings out and fades]`},{id:"d506c64f-9d50-42b9-98d1-da1a50767aa5",title:"Don't Let Me Go",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:14,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/d506c64f-9d50-42b9-98d1-da1a50767aa5.m4a",videoUrl:"https://cdn1.suno.ai/d506c64f-9d50-42b9-98d1-da1a50767aa5.mp4",embedUrl:"https://suno.com/embed/d506c64f-9d50-42b9-98d1-da1a50767aa5",sunoUrl:"https://suno.com/song/d506c64f-9d50-42b9-98d1-da1a50767aa5",duration:209,durationFormatted:"3:29",tags:["alt-drill","indie-pop","melodic-rock"],lyrics:`[INTRO — whispered / filtered]
Yeah…
I been somewhere I can’t explain
Bittersweet echoes stuck inside my brain
Same face, different frame
If I disappear, don’t call my name
I might come back changed

[VERSE 1 — melodic rap, laid-back pocket]
I got gasoline dreams and a match in my hand
Made a home out the wreckage, now I don’t know where I stand
You read my face like a crime scene before the lights turn green
Expecting poison shot by shot from a ghost you’ve never seen
You played the wounded bird, said I’m the one you can’t trust
Pessimistic bias turning all our gold into rust
But I hear voices in the engine when I’m driving alone
Like I'm standing at "The Office" just begging for my home

[CHORUS — HUGE, melodic rock]
DON’T LET ME GO
I’M ALREADY FALLING
DON’T LET ME KNOW
IF NOBODY’S CALLING

YOU’D RATHER BLAME ME FOR THE FIRE
THAN BECOME WHAT THEY WANTED
IF THIS IS MY LIFE
THEN I’M TAKING IT FROM ’EM

DON’T LET ME GO— (go, go, go)

[VERSE 2 — darker, tighter bounce]
I put my faith in a feeling, got betrayed by the facts
Had a communal saint with a blade in her back
You hit me with DARVO, flipped the script in the dark
Aiming every whisper like a knife in my heart
I smuggled concepts ‘cross the borders of your toxic-ass mind
Reverse-engineered the syntax of the traps you designed
You charged me a fee just to talk it all through
Turned my empathy to revenue, but I’m changing the locks on you

[METAL BREAKDOWN — HALF-TIME / GUITAR FEEDBACK]
Wait…
What if the door was never locked?
What if I was just scared to see what was on the other side?

[SCREAM]
OPEN THE FUCKING DOOR—

I’M NOT DEAD!
I JUST DON’T LIVE THE WAY YOU WANTED!
I'M BECOMING THE ONE I'VE ALWAYS BEEN RUNNING FROM!
EVERY DAY I GET CLOSER TO MY ABUSER!
I’M NOT LOST!
I JUST TOOK A DIFFERENT EXIT—

[FINAL VERSE — explosive rap]
Now I’m back with the windows down, let the whole damn city hear it
I spent years trying to kill the doubt, now I keep that motherfucker near me
That’s the difference: I ain’t healed, I’m just different
No more velvet blades in the kitchen
Turned the damage into diction
Turned the psychological projection into vision
Every failure left a fingerprint, every heartbreak left a doorway
Every night I thought I’d disappear built the man that’s standing here today
So if I vanish, let me vanish, I ain’t running anymore
I’m just walking through the version of myself I couldn’t before—

[OUTRO — guitar ringing out]
DON’T LET ME GO—
I’M ALREADY FALLING...

Maybe destiny ain’t a destination…
Maybe it’s just—
another door.`},{id:"f2063bc8-cde6-441f-b406-6fd94f63fb5e",title:"SHUT THE DEADBOLT",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:15,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/f2063bc8-cde6-441f-b406-6fd94f63fb5e.m4a",videoUrl:"https://cdn1.suno.ai/f2063bc8-cde6-441f-b406-6fd94f63fb5e.mp4",embedUrl:"https://suno.com/embed/f2063bc8-cde6-441f-b406-6fd94f63fb5e",sunoUrl:"https://suno.com/song/f2063bc8-cde6-441f-b406-6fd94f63fb5e",duration:176,durationFormatted:"2:56",tags:["Hip Hop","Trap"],lyrics:`[Verse]
You shut the deadbolt, hit the chain, leave me pacing in the hall
I’m tapping the ring like it’s a panel, like I can’t hear through the wall
Say, “Prove you ain’t a fraud,” like I’m some unpaid audit call
Then you lift that look so dry it could audit me in full
Cool as a spreadsheet, crossed arms, stainless face
Every word I drop gets flagged, gets filed, gets erased
You put my name in a red-box column, blame it on the weather
Like I wake up making glitches just to keep us tethered
No, you think I want the whole board, all the slots, all the keys
You think I’m out here counting misses just to watch you freeze
Every delayed text, every missed ring, every hour I’m not there
You turn it into evidence, like I plotted it in air

[Chorus]
You shut the deadbolt, hit the chain, leave me out in the cold
My voice cracks through the peephole, “I’m not lying, let me in, let it go”
Your brow folds up like a locked file, quiet, heavy, set to fail
You make me feel one-inch tall in a room built like a jail
And the line you throw back, clean as a knife on steel
“Hurt me, that’s what you wanted,” like it’s already real
I keep my hand on the knob till my knuckles turn chalk-white
Trying to debug this whole scene, trying to make the math right
But all I get back, every time, is that same flat reply
“Hurt me, that’s what you wanted”
Like you’d scripted it tonight

[Post-Chorus]
“Hurt me, that’s what you wanted”
Same receipt, same rerun, every time
“Hurt me, that’s what you wanted”
Spinning in my head like a looped design
“Hurt me, that’s what you wanted”
You say it like a tagline, no effort, no strain
It hangs in the kitchen
After I’m gone and the light stays on the chain

[Verse 2]
I’m planted in the hallway with my keys cutting my palm
TV leaking in the back room, kettle ticking itself off
Nobody moves, nobody flinches, you just stand there cool
Arms folded like a shutdown screen, acting like you’ve already ruled
I keep trying to get my side out clean, keep it plain, keep it true
But it lands all wrong, hits the floor, gets bent by the room
Again
You read the whole scene like a marked-up schematic
Every pause, every breath, every crack gets made out static
I can’t get a sentence past you without you turning it
Into proof I came here hungry for a fight and lit the circuit
Clock above the sink keeps tapping like it’s paid by the beat
Your shoes by the door, my coat half-worn, me stuck on repeat
Fridge hums low, the place feels staged, like a showroom after close
You look through me like the answer’s just something you already chose

[Outro]
So I lean on the frame, watch the latch stay stubborn, hard
Wait for you to look up like I’m not just dead air in the dark
But the house keeps its mouth shut, and you stay behind your line
I stop talking, let the silence do what it does every time
You shut the deadbolt, hit the chain, leave me out in the cold
And I let it sit on the mat
Between us
Like a package that nobody’s bold enough to unfold`},{id:"d6c27009-4035-45ed-81ae-8061fbdeae82",title:"Cluster B Storm",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:16,image:"https://cdn2.suno.ai/bef9e8f0-7f4a-435c-9a30-32f7afd297b4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/d6c27009-4035-45ed-81ae-8061fbdeae82.m4a",videoUrl:"https://cdn1.suno.ai/d6c27009-4035-45ed-81ae-8061fbdeae82.mp4",embedUrl:"https://suno.com/embed/d6c27009-4035-45ed-81ae-8061fbdeae82",sunoUrl:"https://suno.com/song/d6c27009-4035-45ed-81ae-8061fbdeae82",duration:304,durationFormatted:"5:04",tags:["hip hop","R&B","trap hip hop"],lyrics:`[Intro]
Thought you were a saint, huh?
Let's tell the real story.
Let's pull the mask off.
Watch.

[Verse 1]
You walked in with that hands-on halo, fake glow, bathing in a curated grace
Sucking up the quiet ego cookies in that holy, sacred space
Preoccupied with sanctity, a little NSHC savior in disguise
Wrapping up a painted, psychotic paracosm right around my eyes
I was your king, your chosen project, just a perfect piece of clay
Blinded by the heavy-handed love-bombs that you threw along my way
But you're a walking diagnostic cocktail, a category five
A histrionic princess needing drama just to feel alive!
Always hunting for the spotlight, faking empathy to feed your greed
A amorous seductress with an appetite for what you think you need
Then the borderline splitting hit—no gray, just black and white
One day I’m your angel, next day you're screaming in the night!
Flipping like a pendulum, a rapid-fire grandiosity collapse
Dropping to a Wounded Bird the second that your dirty traps snap!

[Pre-Chorus]
(Beat builds rapidly, rapid-fire snare drum roll, rising cinematic strings)
And now the watercolor's running and the picture's turning gray
Your "Saintly Helper" adulation faded when you got your way
Yeah, you got your way... but the bill is due today!

[Chorus]
And you run on the fuel of the Dark Triad spark!
Narcissism screaming for a throne in the dark!
With the cold, amoral planning of a Machiavellian brain!
And a psychopathic coldness that is dancing in my pain!
You’re a perfect Cluster B storm, a category five!
I had to burn the theater down just to stay alive!
Yeah, I had to stay alive!

[Verse 2]
Devaluation came with a slow, amoral, sickening crawl
Using cold cognitive empathy to map my every single wall
Calculating every boundary, laughing when my limits broke
While your antisocial conscience treated my survival as a joke!
You took my peace, you took my money, conned me with a warm display
Then you dropped me like a piece of trash and tried to walk away
But when I caught you red-handed, you didn't even weep or sigh
Just a cool, contemptuous nonchalance, a shrug of "Why'd you buy?"
Then you launched the ultimate, unprincipled, malicious smear!
Telling the community I strangled you? Spreading that fear?
Calling me a snitch? A voyeur? Pulling lies out of the blue?
Reversing victim and abuser, acting like the harm was done to you!
You triggered moral outrage, got your flying monkeys on the track
Mobilized your brainwashed legions just to stab me in the back!
Deriving a sadistic, ego-syntonic, sick relief
"Playing for the kill" while I was drowning in a somatic grief!

[Pre-Chorus]
Left me in metalinguistic deprivation, stripped of every word
But I'm screaming now, chichi baby! Every single lie is heard!
Yeah, the clock is ticking down!

[Chorus]
(Full explosive release)
And you run on the fuel of the Dark Triad spark!
Narcissism screaming for a throne in the dark!
With the cold, amoral planning of a Machiavellian brain!
And a psychopathic coldness that is dancing in my pain!
You’re a perfect Cluster B storm, a category five!
I had to burn the theater down just to stay alive!

[Bridge]
(No drums. Just a ticking clock, a low ambient drone, and a rapid-fire, breathless delivery)
So I packed my bags in March of 2026 and shut the heavy door
Enforcing strict No-Contact 'cause I couldn’t take a second more!
Phase One: Days one to ninety in the dark of the room
Body screaming, vomiting, fighting off the shadow of your doom
A neurobiological detox from a chemical,
trauma-bonded trace
Craving for the safety of your devastating, toxic embrace!
Phase Two:
Months three to six, cognitive dissonance in my head
Replaying ten thousand texts, 
wishing that my mind was dead
Was it real? Was it fake?
Holding two conflicting, crazy lines
While the stress and reward chemistry was whispering our designs!
Phase Three:
Months six to twelve, taking my pieces to the floor
Somatic Experiencing discharging the panic at my core
Through the rapid eye movements of EMDR, 
the memories started to slide
Undoing the cognitive grip of the gaslight that you tried!

[Chorus]
(Full beat back in, triumphant, aggressive, and towering)
Now behind your communion, the freezing winds blow!
But I stepped off the stage of your one-person show!
I am out of the loop of your stress and your praise!
I escaped your chemical trap and your chemical haze!
Oh, your saintly sanctuary had a massive cost!
But I’m standing at the end of everything I lost!

[Outro]
Waking up at 5:40 to a steady, quiet light.
Realizing this silence is mine to keep tonight.
No texts to check.
No borderline storms to analyze.
Just the quiet.
And it’s mine.`},{id:"3e6a6896-4a3e-40f5-971c-fb7931c46a28",title:"pessimistic girl",artist:"Nate M (Main acct @DomInNATEly)",handle:"techyneiche",index:17,image:"https://cdn2.suno.ai/6643bdaa-0cc1-47fc-b13e-a618e6789ec4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/3e6a6896-4a3e-40f5-971c-fb7931c46a28.m4a",videoUrl:"https://cdn1.suno.ai/3e6a6896-4a3e-40f5-971c-fb7931c46a28.mp4",embedUrl:"https://suno.com/embed/3e6a6896-4a3e-40f5-971c-fb7931c46a28",sunoUrl:"https://suno.com/song/3e6a6896-4a3e-40f5-971c-fb7931c46a28",duration:228,durationFormatted:"3:48",tags:["indie pop","lo-fi"],lyrics:`[Intro]
[Clean electric guitar playing syncopated, minor chords; a slow, steady bass drum enters]

[Verse 1]
[Relaxed male vocals, slightly weary tone]
They post the black square, it’s a standard move
Always front and center, you’ve got something to prove
The wounded bird posture, that delicate act
While you keep a tight grip on your donation contact.

[Pre-Chorus]
The first to sign the petition in the feed
But you don’t trust a perfect run,
You say trouble likes a little sun.
So you collect their praise as proof
Even when you know it's not the truth.

[Chorus]
You’re so "pessimistic"
You’ve made a science of looking altruistic.
Claim you're saving us from the catastrophic
But it looks more like a virtue toxic.
You’re so "giving"
A radar for praise just for living.
But I still sit right here
Watching your facade appear.

[Verse 2]
[Relaxed male vocals]
You save the receipts from the soup kitchen line
Map out every tragic story, right on time.
Got a spare tear ready for the camera’s flash
And a face like you already heard about the crash.

[Pre-Chorus]
You keep a lid on every happy spark
Predict a leak way before the dark.
Still, you’re counting how much attention you can gain
From standard, manufactured pain.

[Chorus]
You’re so "pessimistic"
You’ve made a science of looking altruistic.
Claim you're saving us from the catastrophic
perfected virtue signaling yet toxic.
You’re so "giving"
A radar for praise just for living.
But I still sit right here
Watching your facade appear.

[Bridge]
Maybe you learned how to trade it all away
Found out that sympathy gets you a pass.
Maybe every hand you ever opened up
Was just hoping someone would fill the glass.
Still, when you slip and show a crack of real fear
It’s like the whole place shifts a bit.
For one small second
You almost let them in.

[Final Chorus]
look so altruistic yet You’re so "pessimistic"
So impossible to talk you out of this.
One hand on the virtue signal
One foot out the door, waiting for the hand-out.
You’re so negative too pessimistic
Yeah, I see your complex, its defensive.
But I see the crack in your plan
When you ask me for a hand.

[Outro]
[Clean electric guitar returns, bass holds the last note, vocals fade]
You call it empathy.
I call it the perfect long con.
Always pessimistic.
Always giving.
Always taking.`},{id:"4c09adf0-de63-4adc-bb3e-086cdae9c5c7",title:"And I begged you, Don't Betray me EDM REMIX",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:18,image:"https://cdn2.suno.ai/157245d5-4a95-4dad-a507-d125f74c267e.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/4c09adf0-de63-4adc-bb3e-086cdae9c5c7.m4a",videoUrl:"https://cdn1.suno.ai/4c09adf0-de63-4adc-bb3e-086cdae9c5c7.mp4",embedUrl:"https://suno.com/embed/4c09adf0-de63-4adc-bb3e-086cdae9c5c7",sunoUrl:"https://suno.com/song/4c09adf0-de63-4adc-bb3e-086cdae9c5c7",duration:434,durationFormatted:"7:14",tags:["funk-rock","dubstep"],lyrics:`it was June when you arrived like a bird with a broken wing

I built a fortress in my mind for every fragile thing

We walked across the city while I tried to shield your heart from every past pain

Told you I was helplessly falling, trusting you implicitly through the rain

You never kept a phone—an unreachable ghost in the noise

I spent half my nights wandering the city just to search for your voice

And every time I tried to do something gentle and sweet

You looked at me with hypervigilant eyes, searching for the trap at your feet

Asking me, "What's in it for *you*? Why are you being nice?"

Dissecting my intentions with weaponized vulnerability, calculating the price

**[Verse 2]**

[clean guitar arpeggiated riff, steady bass drive]

I provided your four walls, kept you warm and safe and fed

Taking care of every necessity, keeping shelter overhead

Making sure you weren't sick, giving everything I could supply

And you played the sweetest, smartest, most beautiful girl under the sky

Wearing a communal saintly mask, public virtue shining bright

While systematically draining resources out of sight

The second that the well ran dry and I had nothing left to yield

You dropped the fragile act and stepped into another field

Seamlessly sliding to the next victim with predatory ease

Leaving me hollowed out while you found new hands to squeeze

**[Verse 3]**

[dynamic clean guitar chimes, warm bass pulse]

You stared at the future with a heavy, pessimistic glare

Waiting until I was hopelessly in love and locked right there

Past the event horizon of a covert grandiose design

That’s when you started whispering warnings, drawing the trap line:

*"I'm becoming abusive... you're too good for me... you should walk away"*

Reverse-psychology performance designed to make me stay

So when the structural collapse occurred and the dynamic tore apart

I was primed to take accountability for every scar in your heart

Zero responsibility on your side of the ledger drawn

A malignant structure smiling as the morning broke at dawn

**[Chorus]**

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes in this

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Verse 4]**

Then your ex came back from Ethiopia, and the truth came out clear

You never broke up with him, when i approached you, instead of a hug, You guesture a danger signal to get away from you.

Pushed to the sidelines just like with the last girl , i felt like a lick again, like DEja vouis om. while you played Machiavellian chess,  i guess love was never free.

Screaming when I asked for truth, when i asked you to choose, ignoring all of my distress, you called it an ultimatum, to distract from how u lied to me. 

While you picked up roadside trash to build an altruistic shield

Hyperbolic public charity hiding what the ledger revealed

An overt performative weakness covering a core of pure spite
A dark triad spectrum hiding out of light

**[Pre-Chorus]**

[guitars swell, drums build in intensity]

Our shared dream of true crime files and obscure histories

Shifted to a cold dissection of my own anatomy

You derived a quiet, sadistic comfort watching me hollow inside

**[Chorus]**

[full band entry, soaring vocal delivery]

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Bridge]**

[dynamic crescendo, ringing guitar chimes, pounding drums]

Your warmth was conditional, tied strictly to four walls

The second that the shelter cracked, you orchestrated falls

Egosyntonic cruelty disguised as a saintly grace

Moving to the next prey without a trace upon your face

Low agreeableness, high strategic control

A structural inversion that consumed my very soul

**[Verse 5]**

[subdued acoustic guitar, steady snare]

Now you’re playing the sweetest, smartest girl for someone new tonight

Hiding the predatory angle completely out of sight

While the rumor mill turns through the streets we used to know

Preemptive character assassination written in the snow

Claiming victimhood while walking from the wreckage of my trust

**[Chorus]**

[explosive final chorus, full emotional intensity]

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Outro]**`},{id:"6c442496-4e41-4c18-ad04-1e1bd03ca5c4",title:"Sweet at first (Extended, Jazz Remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:19,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/6c442496-4e41-4c18-ad04-1e1bd03ca5c4.m4a",videoUrl:"https://cdn1.suno.ai/6c442496-4e41-4c18-ad04-1e1bd03ca5c4.mp4",embedUrl:"https://suno.com/embed/6c442496-4e41-4c18-ad04-1e1bd03ca5c4",sunoUrl:"https://suno.com/song/6c442496-4e41-4c18-ad04-1e1bd03ca5c4",duration:392,durationFormatted:"6:32",tags:["alt-drill","jazz-rock"],lyrics:`[Male vocals]
You came in sweet
All soft at the seams
You saw my ex use and hurt me
Said you felt for me

[Male Vocals]
Hello, Hudson corner store
Boxes to break down and trash
You smiled for the block
Then cut me with that smile
You said I needed people skills, said I was broken
Said you'd save me from her
Now I'm in the fire
And you made it worse

[Male vocals]
You talk like a saint
But you move like a scheme
Turn my name to smoke
Then you slip out unseen
You bend every room
Till the truth won't stay
And every "I love you"
Comes out like bait
Now you're first with accusations
From your sociopathic exes
Now you're scared of me
But I ain't got no Tommy gun
No sick little motive
Still you keep me on defense
Make me try harder
While you hide your dirty moves
You came in sweet
Please, can I get her back

[Female vocals]
I came in like gravity
Pulled you out of your orbit
Saw the cracks in your structure
And knew just how to exploit it
hello Hudson corner store
I wasn’t smiling for the block
I was weaponizing that smile
I talked like a saint
But I moved like a scheme
Turned your name into smoke
with a smear campaign
I was sweet at first
Now I look at the wreckage
And I know I’m the worst.

[Male vocals]
You said love is free
Asked why I was so nice
Said my four walls were more than enough
Then you flipped it, said  that you were becoming abusive.. and that I was too good for you and  you should walk away"
A reverse-psychology move to make me stay
Then the gifts I gave became demands
You wore down my peace, wore down my sanity
You lived in a different world, rewriting reality
And I was already warned, so I should've seen it sooner
When the kind act cracked
While you were smoking crack
You weren't saving me
You were dragging me back

[Male Vocals]
You never trust me
Even when I'm right there
Look me in the face
Then act like I'm not there
You tell everybody
I'm a liar with a grin
Then you push that soft
Then you get so scared
Running paranoid
And my anxiety grows worse
And cars pull over, hoping you won't be bought
You call it "helping"
But it's taking what I got
Empty my pockets
While you do another shot
Covert in the daylight
All warmth, no spine
Pessimistic bias is my pain
And a poison shot by shot

[Female vocals]
I wore that halo
Like a stolen crown
Used your four walls for shelter
While I burned them down
I wasn't saving you
I was breaking you down.

[Male Vocals]
You played the wounded bird in the darkest kind of spot
I came to fix the wings you said were caught
You wore a saintly mask, so beautiful and smart
A sweet little trap to lock up my heart
You told me you were broken, said you blindly trusted me
But it was just a setup for your own hypocrisy
I thought I was your savior, pulling you from the debris
But you were building cages I couldn't even see
I had to pay a toll just to look you in the eye
Funding your survival while you bled my spirit dry
You told me Tommy was a threat, a killer in the night
To keep me isolated in a paranoid spotlight
But you were texting him in secret, pulling strings behind the scenes
Just a calculated hustle in a Machiavellian dream
Now I see the ego-syntonic pleasure in the worst
You flip the script, you DARVO, you tell them I’m the pain
Using emotional torture for your financial gain
You smear my name to ashes, saying I'm a monster, throwing flying monkeys. Said I don't know how to love
But that was your projection in disguise
While you wear that heavy halo you borrowed from above
Sweet at first...
But you were playing for the kill.

[Female Vocals]
I played the vulnerable victim, spinning you my web
A quiet little trick to keep me in your head
I told my ex stay quiet, never say a word
So I could keep your wallet open while playing wounded bird
I gave you little truth-lies, said you were too good for me
So when it all fell apart, you'd take accountability
I didn't want your healing, I didn't want a cure
I wanted you dependent, isolated, unsure
I bent every room, made you the villain of the play
Smeared your name before you had a say
I watched you lose your footing, watched you hollow out inside
And the relief I felt in breaking you was hard to hide
I took your empathy and turned it to a leash
I wasn't your soulmate, I was acting like a leech

[female vocals]
Now here's the truth: I knew exactly what I was doing
I wanted your love and your money, and I kept both moving
I used your trust like a handle and your kindness like a door
And when you finally saw me, I still wanted more
I'm not sorry because I hurt you by mistake
I'm sorry you were useful and I still chose to take
I don't need saving, I need to admit what I am
I came in sweet just to leave you holding the damage
I was never gentle
I was just better at the act
And I liked how easy it was to watch you crack.
[End]`},{id:"427fba31-e531-49ff-8540-19e1cf95905b",title:"Super Pessimistic! (Experimental remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:20,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/427fba31-e531-49ff-8540-19e1cf95905b.m4a",videoUrl:"https://cdn1.suno.ai/427fba31-e531-49ff-8540-19e1cf95905b.mp4",embedUrl:"https://suno.com/embed/427fba31-e531-49ff-8540-19e1cf95905b",sunoUrl:"https://suno.com/song/427fba31-e531-49ff-8540-19e1cf95905b",duration:240,durationFormatted:"4:00",tags:["alt pop","pop punk"],lyrics:`[singer A]
Appeared so far
just seconds ago
But lifting my head
it breathes down on my sore neck

Such a predatory sensation
mouth clamped shut
Mind reeling
I can’t look away

The devil resides
in our loving hearts
A velvet blade
under folded hands

[transition]

[singer B]
Your ambition
So pernicious
Self-inflicted inhibitions

And I get stuck inside my head
Your antics push me to the edge
Its always Barely a maybe saby baby

'Cause you're so pissy when you miss it
Yeah
You push it
And you miss it
You're super pessimistic
You're super pessimistic

[melodic transition]

[singer A]
Not allowed to turn
not allowed to run
You call my name
like a loaded gun

I feel it climb
from my feet to my chest
Flooding my veins
with trepidation

Devil in our hearts
devil in our hearts
You got me playing blind
With no rules at all

Devil in our hearts
devil in our hearts
I’m falling into you
And I know the cost

[transition]

[singer B]
You're super pessimistic
You're super pessimistic
You get so cynic and narcissistic
But I stay optimistic
But is that realistic?
'Cause you're so pissy when you miss it
Barely maybe saby baby

Super pessimistic
You're super pessimistic
Super pessimistic
You're super pessimistic`},{id:"2cd58a85-3740-49c6-9080-3fad935f6f56",title:"Hardwood floor",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:21,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/2cd58a85-3740-49c6-9080-3fad935f6f56.m4a",videoUrl:"https://cdn1.suno.ai/2cd58a85-3740-49c6-9080-3fad935f6f56.mp4",embedUrl:"https://suno.com/embed/2cd58a85-3740-49c6-9080-3fad935f6f56",sunoUrl:"https://suno.com/song/2cd58a85-3740-49c6-9080-3fad935f6f56",duration:334,durationFormatted:"5:34",tags:["funk","laid-back"],lyrics:`**[Intro]**
[intimate clean guitar arpeggio, dark heavy bass pulse, steady drumbeat]

[Male Vocals]
You came in sweet, said "love is free,"
Swore you re falling for me.
Love-bombed me fast, set the trap so neat,
Then left me starving on a one-way street.
Countless times I walked up to the office.
Hoping for warmth, but was just left on a hardwood floor.
You treated me like a stranger in front of the crowd,
Cold, sharp rejection while your colleagues talked loud.
I brought you my heart, standing out in the hallway,
And you handed me doubt just so id give you my all.

[Female Vocals ]
I saw you at my office, holding out your hand,
And I used every visit to execute my plan.
I rolled my eyes, played the victim to the room,
Turning your devotion into whispered doom.
I started the smear campaign before you even knew,
Painting you as crazy while I drained the light from you.
I built my public chapel while I tore your name apart,
A saintly communal mask over a malignant heart.

[Male Vocals]
Every off-the-wall accusation you threw in my face in public.
Was just a blueprint of the dirt you were doing in your space!
You called me paranoid, said I was hiding a scheme,
While you were living out a dark, secret double-life dream!

[Chorus]
[swelling distorted guitars, driving drum rhythm]

[Male Vocals]
It was all projection! Every wild allegation!
You accused me of the things in your own imagination!
I came to your office just to feel the cold knife,
While you smeared my reputation to ruin my life!

[Female Vocals]
It was all projection! Every lie I accused!
I mapped my own guilt onto the one I abused!
I told them you were toxic, kept you on defense,
While I hid all the evil behind my own fence!

[Male Vocals]
You said I didn't love you, but you knew that I was all in.
You said *you* loved me, just to watch my head spin.
You accused me of cheating, lying —you were texting your ex. You accused me of everything—while you burned through my checks.
You called me obsessed, called me a threat,
While you pulled every string like a puppet master's set.
Every single wild story that you spun to the crowd
Was just a confession spoken out loud!

[Female Vocals]
I knew you loved me deeply—it was plain as the day.
I just projected my emptiness to make you take the pay.
I wasn't sure if I loved you, because I can't love at all,
So I set up the smear before the dynamic could fall.
I turned friends against you when you when you walked out the room, then hug me when no one around.  push and pull affection, so much misconstrued deflections aimed to confuse.
Made your honest affection look bizarre and grotesque.
I weaponized projection as a strategic defense,
Making my malignant behavior make saintly sense.

[Bridge]
[dynamic crescendo, ringing guitar chimes, pounding drums]

[Male Vocals]
How many times did i patiently wait, sitting on a hardwood floor as you walk out the door, expecting my chace, and if i don't, you say I don't care, and if I do its just pathetic how you make me look. Looking for the woman who gave butterflies and berries of the trees, you made me feel loved more than any girl before, so I'd have no doubt, I let my walls crumble till there were no boundaries left, I was just a a vulnerable empath who hurt when you hurt, and was happy just to make you happy.
Met with cold stares, public humiliation,
Fueling the fire of your character assassination!
Told me i gained pleasure from hurting you, but that was just was you were doing, with the same sentence. do you believe your projections, or my affections.

[Female Vocals]
I loved the power of pushing you away,
Then watching you try harder the very next day.
I took your empathy and fed it to my pride,
Leaving you hollowed out, bleeding inside.

[Chorus]
[explosive final chorus, full emotional intensity]

[Male Vocals]
It was all projection! Every wild allegation!
You accused me of the things in your own imagination!
I came to your office just to feel the cold knife,
While you smeared my reputation to ruin my life!

[Female Vocals]
It was all projection! Every lie I accused!
I mapped my own guilt onto the one I abused!
I was sweet at first, now I'm worse than the rest,
A malignant shadow leaving wreckage in your chest!

[Outro]
[fading piano, ambient feedback, trailing acoustic chords]
[Male Vocals]
Walked to the office just for ur love, but your there just so i can take all your pain, and still i give you my all...
Now I see the mirror behind every crime.

[Female Vocals]
[softly spoken]
Every accusation... was just me confessing what I did.
[acoustic chord rings out and fades]`},{id:"d9f75453-1a69-49f9-8e86-fcd935b2c39a",title:"I can't turn it off",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:22,image:"https://cdn2.suno.ai/deb181f5-0db0-4118-89af-9ded35b12056.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/d9f75453-1a69-49f9-8e86-fcd935b2c39a.m4a",videoUrl:"https://cdn1.suno.ai/d9f75453-1a69-49f9-8e86-fcd935b2c39a.mp4",embedUrl:"https://suno.com/embed/d9f75453-1a69-49f9-8e86-fcd935b2c39a",sunoUrl:"https://suno.com/song/d9f75453-1a69-49f9-8e86-fcd935b2c39a",duration:252,durationFormatted:"4:12",tags:["Alt-drill with low male Auto-Tuned melodic-pop vocals in hypnotic short-bar cadence","shaped from the user's own recorded voice; industrial grit","tape saturation"],lyrics:`[Intro]
Yeah. Check the mic.
Step into the laboratory.
I spent years looking for a pulse in a freezing room.
Let me break it down.

[Verse 1]
Look at you scrolling, faking the motion
Dropping your tears in a digital ocean
While I was drowning, searching for a reason why
A soul could be so vacant behind a pair of eyes.
I built a hundred bridges, gave you a thousand outs,
Blamed your past, blamed your pain, swallowed all my doubts.
I told myself you’re hurting, I told myself you’re scared,
I manufactured empathy to prove that you still cared.
I bent the laws of logic to make your venom sweet,
Hoping underneath the ice, a human heart would beat.
I wanted just the good in you, the light I thought I saw,
But you were just extracting, a parasite by law.
You played the wounded bird, harvesting the trust,
While my unconditional devotion crumbled into dust.

[Chorus]
And the heaviest weight is I can't turn it off.
This unconditional love makes my spirit so soft.
I'm waking up aching, the pain's on repeat,
Dragging the ghost of your touch down the street.
While I pound my raw words into compounded verbs,
To vasodilate the grief in these compiled verses!
I'm the architect artist, drowning in my own art,
And you're just a mercenary, a void without a heart.

[Verse 2]
My pen is a scalpel, but my hands are still shaking
Dissecting the Dark Triad, the life you were taking.
I frequented "The Office" just to walk into your knife,
Begging for a reason you dismantled my life.
How could you be so cold? Not a flinch, not a blink,
While I was on the edge, pushing back from the brink?
You hit me with DARVO, flipped the script in the dark,
A calculated strike directly aimed at my heart.
I smuggled concepts 'cross the borders of my own mind,
Trying to prove you weren't the monster you designed.
But the math doesn't lie, the equations are clear,
You didn't feel love, you just weaponized fear.
You charged me a fee just to talk it all through,
Turned my empathy to revenue, a transaction for you.

[Chorus]
And the heaviest weight is I can't turn it off.
This unconditional love makes my spirit so soft.
I'm waking up aching, the pain's on repeat,
Dragging the ghost of your touch down the street.
While I pound my raw words into compounded verbs,
To vasodilate the grief in these compiled verses!
I'm the architect artist, drowning in my own art,
And you're just a mercenary, a void without a heart.

[Verse 3]
I wake up every morning and the silence is loud.
I'm screaming your name to an empty crowd.
I wanted to fix you, I wanted to stay,
But you were just an iceberg drifting my way.
You learned to wait until I raised my voice,
Then started your timeline, like I made the choice.
It was pure psychological projection! A weaponized display!
You deployed flying monkeys to destroy me along the way!
And the tragedy is, even knowing the truth,
Even seeing the fangs underneath the youth,
My heart still remembers the lie that it bought.
I'm trapped in the prison that your cruelty wrought.
You practiced looking loving while you set up the snare,
Because being right gave you more control than repair.

[Bridge]
I bring the voltage, but my battery is drained,
Standing in the wreckage of the love that was faked.
I plug in the mic, flip the switch on the grid,
And face the reality of what you really did.
It wasn't a mistake. It wasn't just a phase.
It was calculated sadism wrapped in a haze.
The blood in my brain starts to pump to the rhythm,
I trap all this agony right here in the prism.
Expanding the veins, yeah the pressure is rising,
But facing the truth is so agonizing.

[Outro]
Vasodilate. Circulate. Elevate.
Compounded verbs.
I can't turn off the love.
But I have to turn off the lie.
Keep faking it. I'm finally waking up.
Yeah. We're done here.`},{id:"899d8586-21ca-461c-aede-0b56e3bb81fa",title:"It was all projection!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:23,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/899d8586-21ca-461c-aede-0b56e3bb81fa.m4a",videoUrl:"https://cdn1.suno.ai/899d8586-21ca-461c-aede-0b56e3bb81fa.mp4",embedUrl:"https://suno.com/embed/899d8586-21ca-461c-aede-0b56e3bb81fa",sunoUrl:"https://suno.com/song/899d8586-21ca-461c-aede-0b56e3bb81fa",duration:307,durationFormatted:"5:07",tags:["synth-pop","electronica"],lyrics:`**[Intro]**
[intimate clean guitar arpeggio, dark heavy bass pulse, steady drumbeat]

[Male Vocals]
You came in sweet, said "love is free,"
Swore you re falling for me.
Love-bombed me fast, set the trap so neat,
Then left me starving on a one-way street.
Countless times I walked up to the office.
Hoping for warmth, but was just left on a hardwood floor.
You treated me like a stranger in front of the crowd,
Cold, sharp rejection while your colleagues talked loud.
I brought you my heart, standing out in the hallway,
And you handed me doubt just so id give you my all.

[Female Vocals ]
I saw you at my office, holding out your hand,
And I used every visit to execute my plan.
I rolled my eyes, played the victim to the room,
Turning your devotion into whispered doom.
I started the smear campaign before you even knew,
Painting you as crazy while I drained the light from you.
I built my public chapel while I tore your name apart,
A saintly communal mask over a malignant heart.

[Male Vocals]
Every off-the-wall accusation you threw in my face in public.
Was just a blueprint of the dirt you were doing in your space!
You called me paranoid, said I was hiding a scheme,
While you were living out a dark, secret double-life dream!

[Chorus]
[swelling distorted guitars, driving drum rhythm]

[Male Vocals]
It was all projection! Every wild allegation!
You accused me of the things in your own imagination!
I came to your office just to feel the cold knife,
While you smeared my reputation to ruin my life!

[Female Vocals]
It was all projection! Every lie I accused!
I mapped my own guilt onto the one I abused!
I told them you were toxic, kept you on defense,
While I hid all the evil behind my own fence!

[Male Vocals]
You said I didn't love you, but you knew that I was all in.
You said *you* loved me, just to watch my head spin.
You accused me of cheating, lying —you were texting your ex. You accused me of everything—while you burned through my checks.
You called me obsessed, called me a threat,
While you pulled every string like a puppet master's set.
Every single wild story that you spun to the crowd
Was just a confession spoken out loud!

[Female Vocals]
I knew you loved me deeply—it was plain as the day.
I just projected my emptiness to make you take the pay.
I wasn't sure if I loved you, because I can't love at all,
So I set up the smear before the dynamic could fall.
I turned friends against you when you when you walked out the room, then hug me when no one around.  push and pull affection, so much misconstrued deflections aimed to confuse.
Made your honest affection look bizarre and grotesque.
I weaponized projection as a strategic defense,
Making my malignant behavior make saintly sense.

[Bridge]
[dynamic crescendo, ringing guitar chimes, pounding drums]

[Male Vocals]
How many times did i patiently wait, sitting on a hardwood floor as you walk out the door, expecting my chace, and if i don't, you say I don't care, and if I do its just pathetic how you make me look. Looking for the woman who gave butterflies and berries of the trees, you made me feel loved more than any girl before, so I'd have no doubt, I let my walls crumble till there were no boundaries left, I was just a a vulnerable empath who hurt when you hurt, and was happy just to make you happy.
Met with cold stares, public humiliation,
Fueling the fire of your character assassination!
Told me i gained pleasure from hurting you, but that was just was you were doing, with the same sentence. do you believe your projections, or my affections.

[Female Vocals]
I loved the power of pushing you away,
Then watching you try harder the very next day.
I took your empathy and fed it to my pride,
Leaving you hollowed out, bleeding inside.

[Chorus]
[explosive final chorus, full emotional intensity]

[Male Vocals]
It was all projection! Every wild allegation!
You accused me of the things in your own imagination!
I came to your office just to feel the cold knife,
While you smeared my reputation to ruin my life!

[Female Vocals]
It was all projection! Every lie I accused!
I mapped my own guilt onto the one I abused!
I was sweet at first, now I'm worse than the rest,
A malignant shadow leaving wreckage in your chest!

[Outro]
[fading piano, ambient feedback, trailing acoustic chords]
[Male Vocals]
Walked to the office just for ur love, but your there just so i can take all your pain, and still i give you my all...
Now I see the mirror behind every crime.

[Female Vocals]
[softly spoken]
Every accusation... was just me confessing what I did.
[acoustic chord rings out and fades]`},{id:"886cc3fb-5e0a-4f12-b891-355bbe84f196",title:"HURT ME, That's what you wanted! v2",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:24,image:"https://cdn2.suno.ai/7c9ff818-2cf9-445d-abd8-8aa8ffb89c78.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/886cc3fb-5e0a-4f12-b891-355bbe84f196.m4a",videoUrl:"https://cdn1.suno.ai/886cc3fb-5e0a-4f12-b891-355bbe84f196.mp4",embedUrl:"https://suno.com/embed/886cc3fb-5e0a-4f12-b891-355bbe84f196",sunoUrl:"https://suno.com/song/886cc3fb-5e0a-4f12-b891-355bbe84f196",duration:229,durationFormatted:"3:49",tags:["dark alt-pop","industrial hip-hop","funk rock"],lyrics:`[Verse]
You shut the doors and lock me out
I scream
"Let me prove I'm not a liar"
Then you raise your eyebrows
Make me feel dumb
And whisper
"Hurt me
That's what you wanted"
You always act so pessimistic
Never can take my word
You think I'm against you
Everything bad that happens is my fault
You think I want it all
No
You think I want it all

[Chorus]
You shut the doors and lock me out
I scream
"Let me prove I'm not a liar"
Then you raise your eyebrows
Make me feel dumb
And whisper
"Hurt me
That's what you wanted"
[Post-Chorus]
And whisper
"Hurt me
That's what you wanted"
And whisper
"Hurt me
That's what you wanted"
And whisper
"Hurt me
That's what you wanted"
And whisper
"Hurt me
That's what you wanted"
And whisper
"Hurt me
That's what you wanted"`},{id:"b2c21b30-f19b-4614-9955-495b2aaaf94f",title:"Sweet at Last (Her Confession)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:25,image:"https://cdn2.suno.ai/5281521b-54aa-4818-9258-92e1eb00971f.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/b2c21b30-f19b-4614-9955-495b2aaaf94f.m4a",videoUrl:"https://cdn1.suno.ai/b2c21b30-f19b-4614-9955-495b2aaaf94f.mp4",embedUrl:"https://suno.com/embed/b2c21b30-f19b-4614-9955-495b2aaaf94f",sunoUrl:"https://suno.com/song/b2c21b30-f19b-4614-9955-495b2aaaf94f",duration:260,durationFormatted:"4:20",tags:["industrial hip-hop","alt-pop"],lyrics:`[Verse 1]
I came in like gravity
Pulled you right out of your orbit
Saw the cracks in your structure
And knew just how to exploit it
Hello Hudson corner store
tossing Boxes in the trash
I wasn’t smiling for the block
I was weaponizing that smile
Picking up litter
while everyone saw
Playing the saint, Covering up my own flaws
I told you you were broken, that you needed People skills
But it was just a maneuver to keep my ego alive
Now you’re standing in the fire
And I’m holding the matches, acting surprised

[Pre-Chorus]
I talked like a saint
But I moved like a scheme
Turned your name into smoke
To fuel my own dream
I bent every room
Till the truth couldn't stay
and every "I love you"
Comes out Like Bait!

[Chorus]
I was sweet at first
So sweet at first
Now I look at the wreckage
And I know I’m the worst
I projected my shadows
On your innocent hands
Demanded perfection
With impossible demands
You ain’t got no Tommy gun
No malevolent Motives
The only predator here
Was this ego of mine
I was sweet at first
Can We just press rewind and unbreak what I broke?

**(uh-huh) (worse than her)**
**(uh-huh) (I was sweet at first)**

**[Verse 2]**
I withheld my attention
To keep you insecure
Looked you right in the face
And made you feel impure
Told the world you were crazy
So they’d praise my restraint
When I pushed on your soft spots
To keep up the paint
Feeding your paranoia
Watching your anxiety grow
All to keep you dependent
On the love I wouldn't show
Taking what you had
To fill my empty void
Doing shots of validation
To satisfy my pride
Covert in the daylight
All warmth, no spine
Said your optimism was a ploy, even when i knew it was Real because I knew it would make you try harder.
I  was in denial about my pessimistic bias
and blamed you, For a poison that was entirely mine

**[Pre-Chorus]**
I talked like a saint
But I moved like a scheme
Turned your name into smoke
Then I slip out unseen
but i'll deny it like a feen
I bent every room
Till the truth couldn't stay
And every "I love you"
Comes Out like Bait!

[Chorus]
I was sweet at first
So sweet at first
Now I see I am worse
Yeah, I am the curse
I projected my Issues
On your innocent hands
Demanded perfection
With impossible demands
I was sweet at first
But I turned it all bitter and cold

**(uh-huh) (worse than her)**
**(uh-huh) (I was sweet at first)**

**[Bridge]**
I wore that halo
Like a stolen crown
Used your four walls for shelter
While I burned them all down
You saw through the kindness
When the mirror finally cracked
While I was smoking Crack
I wasn't saving you
I was More Concerned with my next blast
Trying to forget my past

**[Final Chorus]**
I was sweet at first
So sweet at first
Now I see I’m the one
Who made everything worse
I was sweet at first

I was sweet at first
But the mirror is clear at last
I am sorry for the smoke
And the poison in the past
I see you clear at last
Can I learn to be real at last?`},{id:"41b04c34-8a76-4283-b8fc-3c8996e88f70",title:"You Played The Wounded Bird",artist:"NATE M. ancillary capillary",handle:"furtheraptitudes",index:26,image:"https://cdn2.suno.ai/61e4714e-9de1-42c6-9536-3d9977035df5.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/41b04c34-8a76-4283-b8fc-3c8996e88f70.m4a",videoUrl:"https://cdn1.suno.ai/41b04c34-8a76-4283-b8fc-3c8996e88f70.mp4",embedUrl:"https://suno.com/embed/41b04c34-8a76-4283-b8fc-3c8996e88f70",sunoUrl:"https://suno.com/song/41b04c34-8a76-4283-b8fc-3c8996e88f70",duration:212,durationFormatted:"3:32",tags:["midwest hip-hop","hardcore hip-hop"],lyrics:`[Male Vocals – Verse 1 (The Hook)]
You played the wounded bird in your darkest spot
A saintly facade in June
I was the fixer, eclipsed by your moon
You said I was "too good for you"
Just to make me feel I was in control
While you slowly started charging a toll

[Pre-Chorus ()]
You said your ex was a killer on the loose
Kept me isolated, paralyzed in fear
You hit me with DARVO, flipped the script
While you played the victim and watched me nosedive

[Male Vocals – Chorus (The Reality)]
You were sweet at first, a communal saint
But the malignant truth started to paint
A picture of torture, a calculated game
You smeared me to the block, destroyed my name
You charged me a fee just to talk it through
Turned my empathy into revenue
Now I see the sadism in your eye

(uh-huh) (the wounded bird)
(uh-huh) (the steepest drop)


[Female Vocals ]
I played the victim in a horrible place
I knew you'd come running to be my shield
But behind the tears and the innocent face
I charged you for the pain I never healed
I told Tommy to stay out of sight
Said, "Don't fuck up the money he brings to me"
I thrived on your panic, I ruled the night
Your total destruction was my relief

I hit you with DARVO, I flipped the script
I made you the villain to hide my own guilt
I said you couldn't love, watched your confidence slip
Inside this paranoid fortress I built
I used my trauma to keep you on a leash
An instrumental weapon disguised as a plea
While you were defending the fortress I breached
I was exactly who you feared I would be

[Chorus ]
I was sweet at first, a communal saint
But the malignant truth is a darker paint
A picture of torture, a calculated game
I smeared you to the block, destroyed your name
I charged you a fee just to talk it through
Turned your empathy into revenue
I was sweet at first, a beautiful lie
Now you see the sadism in my eye

[Instrumental Transition – Heavy, raw beat]

[Bridge – Male & Female Alternating]
[Male] You weaponized your virtue, took what you could

[Female] The quintessence of evil, misunderstood

[Male] You sold me a phantom, a love so deep

[Female] While I laughed with Tommy while you went to sleep

[Male] You demanded a payment to hear how I feel

[Female] You were just an object, a prop for the wheel

[Both] The mirror is broken, the masks are stripped bare
There's nothing but shadows and smoke in the air`},{id:"ae67baac-578e-4b4b-96ad-49c06909fc7b",title:"I Never Bled Someone the Way You Do",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:27,image:"https://cdn2.suno.ai/e7b7b9a7-ea57-49e4-8cb7-226ef9db8a6a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ae67baac-578e-4b4b-96ad-49c06909fc7b.m4a",videoUrl:"https://cdn1.suno.ai/ae67baac-578e-4b4b-96ad-49c06909fc7b.mp4",embedUrl:"https://suno.com/embed/ae67baac-578e-4b4b-96ad-49c06909fc7b",sunoUrl:"https://suno.com/song/ae67baac-578e-4b4b-96ad-49c06909fc7b",duration:225,durationFormatted:"3:45",tags:[],lyrics:`[Verse 1]

Hey, how does it feel when you run your script?

Got me spinning 'round

Your ego's armor covers up the void you keep

Yeah, you wear that crown

[Chorus]

Whoa!

I don't believe you—you build a pedestal just to watch it burn!

You play the savior, play the victim, spin the narrative,

And claim it's all my fault when you turn!

Whoa! [cymbal crashes]

Whoa! I never bled someone the way you do!

[Verse 2]

Nice try, gaslighting every memory clean

Tell me one more lie

Cold calculation hiding underneath your screen

Never say goodbye

[Pre-Chorus]

I wish you could see through that crafted facade—

Your mirror reflects a grandiose god

Where empathy died and the venom runs deep

[Chorus]

Whoa! [full band intensity]

Whoa!

Whoa! I never bled someone the way you do!

[Bridge]

You leech off the light, you shatter the glass!

Rewrite the history, rewrite the past!

A trauma bond forged in the cold dark freeze!

[Chorus]
Whoa!

Whoa! I never bled someone the way you do!

[Verse 3]

Smear campaign spreading out under your crown again

Scars inside my mind

You break down my sanity, speeding down

Like highway 120, taking what's mine

You thrive on the chaos, you smile at the tear

A cruel satisfaction in feeding my fear

[Chorus]

Whoa!

Whoa! I never bled someone the way you do!

[Outro]

I'm breaking the spell while I trace out the scars

Escaping your maze

Broke out of your trap, left behind your dark stars

Out of the daze

You poisoned the well just to watch me collapse

Exposing the malignant truth in your traps

Whoa!

Whoa! I never bled someone the way you do

[whispered]

Your charm was a trap, calculating and cold—

The curtain has fallen, your story is told.

[feedback fade out]`},{id:"cc780744-7b52-43f7-a37b-8cc019515137",title:"Illusion Fades",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:28,image:"https://cdn2.suno.ai/27eb2722-2502-45d1-bd29-77e7014e729f.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/cc780744-7b52-43f7-a37b-8cc019515137.m4a",videoUrl:"https://cdn1.suno.ai/cc780744-7b52-43f7-a37b-8cc019515137.mp4",embedUrl:"https://suno.com/embed/cc780744-7b52-43f7-a37b-8cc019515137",sunoUrl:"https://suno.com/song/cc780744-7b52-43f7-a37b-8cc019515137",duration:212,durationFormatted:"3:32",tags:["alt-drill","alt-pop","industrial hip-hop"],lyrics:`[Verse 1: The Mirage]
It started like a masterpiece, tailored to my mind
Reflecting all my passions, one of a kind
A sharp intellect hiding behind a tender smile
Mirroring my soul, making every step worthwhile
Playing the wounded bird, trapped inside the dark
Scripting out the past just to leave a mark
I took the bait and stepped up, wanting to protect
Wrote letters of devotion, showing full respect
Building up a fortress for an anxious heart
Never seeing how the trap was set right from the start
[Chorus]
It looked like pure gold, now the illusion fades
Trading open trust for calculated shades
Talked like a saint, but you moved like a scheme
Turned my name to smoke just to fuel your own dream
Poison shot by shot, trapped inside the cage
Now I’m turning back the clock and unmasking every page
[Verse 2: The Shift & Devaluation]
Didn't take long for the saintly mask to slip
Public acts of kindness while you tighten up the grip
Framing me as broken, putting price tags on our space
Making me pay a toll just to look you in the face
Dropping truth-lies early, begging for blind trust
Setting up a trap so my boundaries turned to dust
Triangulating friends, keeping me isolated and cold
Feeding off my wallet while your secrets were untold
When I called out the abuse, you flipped it with DARVO
Made me take the blame and absorb the low blow
[Chorus]
It looked like pure gold, now the illusion fades
Trading open trust for calculated shades
Talked like a saint, but you moved like a scheme
Turned my name to smoke just to fuel your own dream
Poison shot by shot, trapped inside the cage
Now I’m turning back the clock and unmasking every page
[Verse 3: The Awakening & Sovereignty]
When you felt my grip loosen, you launched the smear campaign
Convinced the world that I was the source of all your pain
Derived a cold pleasure watching my spirit break in two
Enjoying every moment of the damage that you grew
I studied the psychology to understand the test
Looked at all your patterns—a Malignant Narcissist
Core entitlement, covert greed, and calculated lies
Sadistic motivation hidden right behind your eyes
The neurochemical bond dissolved when I saw the light
My unconditional love met a wall of hidden spite
I put down the fixing tools, no longer taking blame
Reclaimed my reality and walked out of the flame
[Outro]
No more taking the blame.
No more apologizing for my pain.
Shifting from the fog to clinical clarity.
The bond is broken.
I am sovereign.`},{id:"86e9d432-d455-4edc-aea9-1bb9e1419872",title:"Run Your Script",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:29,image:"https://cdn2.suno.ai/7a1ee50e-77f1-4e6e-a133-304476129820.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/86e9d432-d455-4edc-aea9-1bb9e1419872.m4a",videoUrl:"https://cdn1.suno.ai/86e9d432-d455-4edc-aea9-1bb9e1419872.mp4",embedUrl:"https://suno.com/embed/86e9d432-d455-4edc-aea9-1bb9e1419872",sunoUrl:"https://suno.com/song/86e9d432-d455-4edc-aea9-1bb9e1419872",duration:393,durationFormatted:"6:33",tags:["pop rock"],lyrics:`[Verse 1]

Hey, how does it feel when you run your script?

I keep watching the cursor blink

You love-bombed me first, all perfect words and hands-on-hips

Then you switched the scene, said I was the one who broke it

Your polished armor hides the crack behind your smile

Yeah, you wear it loud

[Chorus]

Hey, how does it feel when you run your script?

I don't buy it—you set it up to watch it break

You play saint, then victim, twist the whole damn thing,

And pin my name up on the wall

Now the mask slips when nobody's around

Hey, how does it feel when you run your script?

I never bled someone the way you do!

[Verse 2]

Nice try, scrubbing every message clean

Tell me one more lie, pretend you don't know why

Cold and careful behind the glow of your screen

You never say goodbye

[Pre-Chorus]

I can feel that practiced face start to crack—

Your mirror keeps you locked in frame

One wrong move and the poison starts to show

[Chorus]

Hey, how does it feel when you run your script?

You keep circling back to the same old line

I can see the setup, I can see the trick

You play saint, then victim, twist the whole damn thing

And leave my name on the wall

I never bled someone the way you do!

[Bridge]

Oh, great move—leave the mess, then point at the room!

Classic: bend every line till it points back to me!

And that “bond”? Yeah, just a thumbprint bruise you kept pressing for days!

[Chorus]
Hey, how does it feel when you run your script?

I don't buy it—same act, different frame

You play saint, then victim, twist the whole damn thing

I never bled someone the way you do!

[Verse 3]

You told me, once you saw I was all in, you were getting abusive,
Said we should drop this then
But that came after I already admitted I was "all in" emotionally.
After I was gone on you, you called me "too much"
You only called it “too much” when you knew I’d already fallen
Like that would abolish your blame,
but it could never fix my pain

[Chorus]

Hey, how does it feel when you run your script?

You keep circling back to the same old line

I never bled someone the way you do!

[Outro]

I'm breaking the spell while I count the scars

Getting out of your maze

I walked from your trap, left your blacked-out stars

On the cracked phone screen to fade

You poisoned the well just to watch me fold

Now the whole thing shows, cold and cold

Hey, how does it feel when you run your script?

Hey, how does it feel when you run your script?

[whispered]

Your charm was a trap, polished and cold—

The curtain's down now, and the truth got old.

[feedback fade out]`},{id:"4e1768a1-c297-40ab-89a9-cd79009f0e9c",title:"Unconditionally IN LOVE",artist:"NATE M. ancillary capillary",handle:"furtheraptitudes",index:30,image:"https://cdn2.suno.ai/image_large_2da9d1ee-df2d-4c3b-ae83-41f9df8dd5b6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/4e1768a1-c297-40ab-89a9-cd79009f0e9c.m4a",videoUrl:"https://cdn1.suno.ai/4e1768a1-c297-40ab-89a9-cd79009f0e9c.mp4",embedUrl:"https://suno.com/embed/4e1768a1-c297-40ab-89a9-cd79009f0e9c",sunoUrl:"https://suno.com/song/4e1768a1-c297-40ab-89a9-cd79009f0e9c",duration:370,durationFormatted:"6:10",tags:["indie pop","melancholic"],lyrics:`[Intro: Soft acoustic guitar strumming, quiet room sound, subtle rim-click]

[Verse 1: Conversational, soft clean vocals]
We walked under the berry trees
Finding quiet spots to just sit and chill
From the morning light all the way into the night
While you picked berries off the branches on the hill
You were so sweet to me back then
I really thought that I was loved
I let down every wall I had built
And I opened up every single door

[Pre-Chorus: Gentle drum build, bass enters]
I could feel myself slipping so deep
I looked at you and I begged you, "Please, don't hurt me"
'Cause I was falling completely in love with you

[Chorus: Full band enters, driving indie rhythm]
Hey, how does it feel when you run your script?
I don't buy the act when you clear your throat
You play the saint, then you turn around and twist the truth
And leave me standing there with all the blame
Hey, how does it feel when you run your script?

[Verse 2: Driving beat, clean electric guitar chimes]
You waited until you knew I was completely gone
Right after I confessed that I was all in
That’s when you looked at me and said,
"I'm becoming abusive, we should drop this now."
You only said it once you knew I couldn't walk away
Just so the end would somehow be my fault

[Bridge: Swelling guitars, emotional buildup]
And after that, it only got worse
Day after day, the words got cold
You gaslit me until I doubted my own head
Made me feel crazy for the things you said
And the harder you pushed, the more I stayed
'Cause I was still completely in love with you

[Chorus: Full band impact, soaring vocals]
Hey, how does it feel when you run your script?
You keep circling back to the same old line
I don't buy it—same act, just a different frame
You play the victim, then you twist the truth
Hey, how does it feel when you run your script?

[Outro: Music drops down to quiet acoustic guitar and soft piano]
Now, months later, I’m visiting you at the office
I see you sleeping in the corner on the hardwood floor
I sit next to you and you hug me, and now...
While I’m intoxicated with our chemistry…
You’re just intoxicated.

[Slower tempo, intimate vocal delivery]
As you drift off, falling asleep against my side
With all your weight resting on me in the quiet light
In the dark of the room, breathing soft and slow…
You still feel like you're mine.

[Refrain: Melodic clean guitar trailing off, soft spoken-sung vocal delivery]
You’re just intoxicated…
And cold hardwood floor…
Why do you still feel like you're mine?

I guess I meant it when I said I love you unconditionally.
You may think I *loved* you, but your tense is off—
Because I'm still in love with you.
Present and future tense, with no strings attached.

I can't forget how you felt, or how you made me feel—
That was real for me, regardless of your motives.
And I'll never be angry if I can't have you,
Just deeply sad, as I have been since we've been apart.

[Soft piano and subtle guitar delay]
But now as you lie on me, you still feel like you're mine…
And that gives me hope for a future with you in it.
And that keeps me going.

[Soft piano chord fades out]
[End]`},{id:"3d520597-32ad-46b6-b4d2-887de61a63d9",title:"If I Didn't Care",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:31,image:"https://cdn2.suno.ai/image_large_3d520597-32ad-46b6-b4d2-887de61a63d9.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/3d520597-32ad-46b6-b4d2-887de61a63d9.m4a",videoUrl:"https://cdn1.suno.ai/3d520597-32ad-46b6-b4d2-887de61a63d9.mp4",embedUrl:"https://suno.com/embed/3d520597-32ad-46b6-b4d2-887de61a63d9",sunoUrl:"https://suno.com/song/3d520597-32ad-46b6-b4d2-887de61a63d9",duration:218,durationFormatted:"3:38",tags:["Midwest hip hop","trap"],lyrics:`[Intro]
(Melodic, dreamy acoustic guitar strumming with a heavy, muted 808 kick and ambient vocal chops)
Yeah, mmm-hmm
Oh, why do we do this every time?
[Verse 1]
Back in June when the lights were all gold, yeah
You looked like a cover story, a sight to behold
Played the wounded bird, said you're trapped in the dark
And I built a fortress just to shield up your spark
Now we’re spinnin' out, crashin' into the wall
Catchin' every piece when you start to fall   
MD+ 4

[Pre-Chorus]
And they ask me why I'm still standin' here
Through the smoke and the endless mirror
They don't know what it means to bleed
[Chorus]
'Cause if I didn't care, I would've left a long time ago
Yeah, I would've walked away, left you out in the cold
Everybody sees the fire, but they don't know the smoke
Yeah, they look at us and think it's just a joke
But I'm still right here, yeah, I'm still right here
If I didn't care, I would've been gone, my dear
[Verse 2]
Now the sweet talk is gone and the baseline's heavy
Every little move feels so unpredictable already
Got your flying monkeys talkin' down on my name
While you play the victim in your little private game
Yeah, you flip the script every time we talk
Leave me out to dry on a lonely walk   
HTML+ 4

[Pre-Chorus]
And they ask me why I'm still standin' here
Through the smoke and the endless mirror
They don't know what it means to bleed
[Chorus]
'Cause if I didn't care, I would've left a long time ago
Yeah, I would've walked away, left you out in the cold
Everybody sees the fire, but they don't know the smoke
Yeah, they look at us and think it's just a joke
But I'm still right here, yeah, I'm still right here
If I didn't care, I would've been gone, my dear
[Bridge]
(Beat drops out, just an echoing vocal and plucked guitar)
My body's keeping score of the wreckage and the war
God, I sometimes wonder what I'm stayin' here for
Is it trauma? Is it love? Is it just the pain?
Every time you call, I'm back in the same lane...
But oh...   
HTML+ 1

[Guitar Solo / Beat Drop]
(Massive Post Malone-style rock guitar distortion layered over booming trap drums)
[Chorus]
'Cause if I didn't care, I would've left a long time ago
Yeah, I would've walked away, left you out in the cold
Everybody sees the fire, but they don't know the smoke
Yeah, they look at us and think it's just a joke
But I'm still right here, yeah, I'm still right here
If I didn't care, I would've been gone, my dear
[Outro]
(Fading trap beat, acoustic guitar strumming out)
Yeah, a long time ago...
If I didn't care.
Mmm, yeah.(Guitar chord rings out and fades)`},{id:"af250b99-1d45-469f-bf81-1248a4a33761",title:"You'd Rather!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:32,image:"https://cdn2.suno.ai/000a16c5-a06a-4602-b652-7b7c862e2374.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/af250b99-1d45-469f-bf81-1248a4a33761.m4a",videoUrl:"https://cdn1.suno.ai/af250b99-1d45-469f-bf81-1248a4a33761.mp4",embedUrl:"https://suno.com/embed/af250b99-1d45-469f-bf81-1248a4a33761",sunoUrl:"https://suno.com/song/af250b99-1d45-469f-bf81-1248a4a33761",duration:232,durationFormatted:"3:52",tags:["house-pop","alternative pop","rock"],lyrics:`[Verse 1]
You read my face like a crime scene
Found guilt before the lights went green
Every word I said got twisted
Every good thing got resisted

You kept a list in your back pocket
Each new day just another socket
You flipped the blame like a tarot card
Said I broke us, but that’s too hard

[Pre-Chorus]
I said, let me talk
You shut the door
I said, let me show you
You wanted war

[Chorus]
You’d rather call me a liar
Rather burn it down, than ask me why
You’d rather blame me for the fire
Than let me stand there and clear my name tonight
You’d rather hurt me first
(than hear the truth)
You’d rather blame me for the hurt
Than let me prove I never lied to you

[Verse 2]
You wore that sadness like armor
Turned every room into a funeral parlor
If I smiled, you said it was fake
If I stayed, you said I’d break

I brought receipts, you brought a shadow
I brought my heart, you brought a gavel
Judge and jury in your chest
No witness, no mercy, no rest

[Pre-Chorus]
I said, look at me
Not your old scars
I said, listen close
You slammed the bars

[Chorus]
You’d rather call me a liar
Rather burn it down, than ask me why
You’d rather blame me for the fire
Than let me stand there and clear my name tonight
You’d rather hurt me first
(than hear the truth)
You’d rather blame me for the hurt
Than let me prove I never lied to you

[Bridge]
Maybe your ghosts got loud
Maybe your heart got mean
But I’m not the face
Of everything between

I tried to be the proof
You made me the excuse
Now you can keep your case
I’m done being used

[Final Chorus]
You’d rather call me a liar
Rather burn it down, than ask me why
You’d rather blame me for the fire
Than let me stand there and clear my name tonight
You’d rather hurt me first
(than hear the truth)
You’d rather blame me for the hurt
Than let me prove I never lied to you

You’d rather call me a liar
(you’d rather)
You’d rather blame me for the hurt
Than let me prove I never lied to you`},{id:"48cb63f3-ed17-4696-be79-ac38af54597e",title:"The Zeigarnik Effect",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:33,image:"https://cdn2.suno.ai/cc85121c-6b9d-4ce2-ae91-b30cf3aac289.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/48cb63f3-ed17-4696-be79-ac38af54597e.m4a",videoUrl:"https://cdn1.suno.ai/48cb63f3-ed17-4696-be79-ac38af54597e.mp4",embedUrl:"https://suno.com/embed/48cb63f3-ed17-4696-be79-ac38af54597e",sunoUrl:"https://suno.com/song/48cb63f3-ed17-4696-be79-ac38af54597e",duration:120,durationFormatted:"2:00",tags:["trap","dubstep","glitch hop"],lyrics:`(Male Voice) I ran the numbers, tracked the patterns of the sinkholes you create. Engineering every talk so we could bypass all this weight. I was your biological home, the regulator for your storm. But you treated my loyalty like a chain instead of somewhere warm.
(Female Voice) I’m "pissy when I miss it," and the withdrawal is all I really know. I told them not to talk to you—I couldn't let my money go. Your 8K love was engulfment, a fire trying to swallow me whole. So I flipped the "nuclear option" just to keep my own control.
(Chorus - Duet) It’s the Zeigarnik effect, a page ripped out before the end. An open loop in the machine that I can no longer defend. High-voltage current trying to power a low-voltage light. We’re just two different operating systems crashing in the night.
(Male Voice) I’m dimming my empathy now, letting the Supernova rise. I see your pessimistic bias and the "hero" in your lies. I’m adopting the CBR model—Cold, Rational, and Bottom-line. Because loving your potential was never going to fix your design.
(Female Voice) I’ll villainize your kindness, say you tried to lock me in a cell. Believing you’re the monster makes it easier to say farewell. I’ve entered the relief stage, breathing air that’s thin and gray. While I’m reaching for your phantom limb every single day.
(Outro - Duet) I’m taking back my oxygen; I’m closing the loop on my own. Respecting myself more than the ghost of the version you’ve shown. One is finding sovereignty in the silence and the truth. The other is just an unfinished story, a glitch from a broken youth.`},{id:"a2132ab0-c8c0-49c8-835c-555eabc3b9ce",title:"Barly Maybe Saby DON'T MISS IT",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:34,image:"https://cdn2.suno.ai/image_large_f78e7ed2-fa71-4b39-84f8-8b6d6cd3687d.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/a2132ab0-c8c0-49c8-835c-555eabc3b9ce.m4a",videoUrl:"https://cdn1.suno.ai/a2132ab0-c8c0-49c8-835c-555eabc3b9ce.mp4",embedUrl:"https://suno.com/embed/a2132ab0-c8c0-49c8-835c-555eabc3b9ce",sunoUrl:"https://suno.com/song/a2132ab0-c8c0-49c8-835c-555eabc3b9ce",duration:221,durationFormatted:"3:41",tags:["alt pop","pop punk","breakup anthem"],lyrics:`[singer A]
Appeared so far
just seconds ago
But lifting my head
it breathes down on my sore neck
Such a predatory sensation
mouth clamped shut
Mind reeling
I can’t look away
The devil resides
in our loving hearts
A velvet blade
under folded hands

[transition]

[singer B]
Your ambition
So pernicious
Self-inflicted inhibitions
And I get stuck inside my head
Your antics push me to the edge
'Cause you're so pissy when you miss it
Yeah
You push it
And you miss it
You're super pessimistic
You're super pessimistic

[melodic transition]

[singer A]
Not allowed to turn
not allowed to run
You call my name
like a loaded gun
I feel it climb
from my feet to my chest
Flooding my veins
with trepidation
Devil in our hearts
devil in our hearts
You got me playing blind
With no rules at all
Devil in our hearts
devil in our hearts
I’m falling into you
And I know the cost

[transition]

[singer B]
You're super pessimistic
You're super pessimistic
You get so cynic and narcissistic
But I stay optimistic
But is that realistic?
'Cause you're so pissy when you miss it
Super pessimistic
You're super pessimistic
Super pessimistic
You're super pessimistic


[singer A]
Maybe we don’t have to know
where every little thing will go
If the stars keep pulling us along
I’ll hold your hand and sing this song

We could end up safe and sound
feet on solid, steady ground
After all the storms we brave
love like ours can still be saved

[singer B]
You’re too optimistic
way too optimistic
That’s sweet, but not realistic
Still, maybe I’ll let you prove it
if you promise not to lose it
'Cause even when I miss it
I kinda like the way you kiss it

[singer A]
Happy ever after
wild and bright
Pissy kitty, don’t miss it
we’ll be alright`},{id:"aace513a-bfd9-4a16-88b1-f67aa210fbbf",title:"It was all Projection(Elton John)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:35,image:"https://cdn2.suno.ai/video_gen_121136d0-cbc2-4f80-bead-2e2a92714724_video_upload_121136d0-cbc2-4f80-bead-2e2a92714724_cover_snapshot_0s_1789411913_image.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/aace513a-bfd9-4a16-88b1-f67aa210fbbf.m4a",videoUrl:"https://cdn1.suno.ai/aace513a-bfd9-4a16-88b1-f67aa210fbbf.mp4",embedUrl:"https://suno.com/embed/aace513a-bfd9-4a16-88b1-f67aa210fbbf",sunoUrl:"https://suno.com/song/aace513a-bfd9-4a16-88b1-f67aa210fbbf",duration:359,durationFormatted:"5:59",tags:["Rock","Pop","Baroque-pop"],lyrics:`**[Intro]**
[intimate clean guitar arpeggio, dark heavy bass pulse, steady drumbeat]

[Male Vocals]
You came in sweet, said "love is free,"
Swore you re falling for me.
Love-bombed me fast, set the trap so neat,
Then left me starving on a one-way street.
Countless times I walked up to the office.
Hoping for warmth, but was just left on a hardwood floor.
You treated me like a stranger in front of the crowd,
Cold, sharp rejection while your colleagues talked loud.
I brought you my heart, standing out in the hallway,
And you handed me doubt just so id give you my all.

[Female Vocals ]
I saw you at my office, holding out your hand,
And I used every visit to execute my plan.
I rolled my eyes, played the victim to the room,
Turning your devotion into whispered doom.
I started the smear campaign before you even knew,
Painting you as crazy while I drained the light from you.
I built my public chapel while I tore your name apart,
A saintly communal mask over a malignant heart.

[Male Vocals]
Every off-the-wall accusation you threw in my face in public.
Was just a blueprint of the dirt you were doing in your space!
You called me paranoid, said I was hiding a scheme,
While you were living out a dark, secret double-life dream!

[Chorus]
[swelling distorted guitars, driving drum rhythm]

[Male Vocals]
It was all projection! Every wild allegation!
You accused me of the things in your own imagination!
I came to your office just to feel the cold knife,
While you smeared my reputation to ruin my life!

[Female Vocals]
It was all projection! Every lie I accused!
I mapped my own guilt onto the one I abused!
I told them you were toxic, kept you on defense,
While I hid all the evil behind my own fence!

[Male Vocals]
You said I didn't love you, but you knew that I was all in.
You said *you* loved me, just to watch my head spin.
You accused me of cheating, lying —you were texting your ex. You accused me of everything—while you burned through my checks.
You called me obsessed, called me a threat,
While you pulled every string like a puppet master's set.
Every single wild story that you spun to the crowd
Was just a confession spoken out loud!

[Female Vocals]
I knew you loved me deeply—it was plain as the day.
I just projected my emptiness to make you take the pay.
I wasn't sure if I loved you, because I can't love at all,
So I set up the smear before the dynamic could fall.
I turned friends against you when you when you walked out the room, then hug me when no one around.  push and pull affection, so much misconstrued deflections aimed to confuse.
Made your honest affection look bizarre and grotesque.
I weaponized projection as a strategic defense,
Making my malignant behavior make saintly sense.

[Bridge]
[dynamic crescendo, ringing guitar chimes, pounding drums]

[Male Vocals]
How many times did i patiently wait, sitting on a hardwood floor as you walk out the door, expecting my chace, and if i don't, you say I don't care, and if I do its just pathetic how you make me look. Looking for the woman who gave butterflies and berries of the trees, you made me feel loved more than any girl before, so I'd have no doubt, I let my walls crumble till there were no boundaries left, I was just a a vulnerable empath who hurt when you hurt, and was happy just to make you happy.
Met with cold stares, public humiliation,
Fueling the fire of your character assassination!
Told me i gained pleasure from hurting you, but that was just was you were doing, with the same sentence. do you believe your projections, or my affections.

[Female Vocals]
I loved the power of pushing you away,
Then watching you try harder the very next day.
I took your empathy and fed it to my pride,
Leaving you hollowed out, bleeding inside.

[Chorus]
[explosive final chorus, full emotional intensity]

[Male Vocals]
It was all projection! Every wild allegation!
You accused me of the things in your own imagination!
I came to your office just to feel the cold knife,
While you smeared my reputation to ruin my life!

[Female Vocals]
It was all projection! Every lie I accused!
I mapped my own guilt onto the one I abused!
I was sweet at first, now I'm worse than the rest,
A malignant shadow leaving wreckage in your chest!

[Outro]
[fading piano, ambient feedback, trailing acoustic chords]
[Male Vocals]
Walked to the office just for ur love, but your there just so i can take all your pain, and still i give you my all...
Now I see the mirror behind every crime.

[Female Vocals]
[softly spoken]
Every accusation... was just me confessing what I did.
[acoustic chord rings out and fades]`},{id:"473e0648-68ae-45c2-8cd2-a54ce6aa7e0f",title:"Numb Enough",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:36,image:"https://cdn2.suno.ai/c9836901-c4b0-41ef-8db2-6bfe6fbdf110.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/473e0648-68ae-45c2-8cd2-a54ce6aa7e0f.m4a",videoUrl:"https://cdn1.suno.ai/473e0648-68ae-45c2-8cd2-a54ce6aa7e0f.mp4",embedUrl:"https://suno.com/embed/473e0648-68ae-45c2-8cd2-a54ce6aa7e0f",sunoUrl:"https://suno.com/song/473e0648-68ae-45c2-8cd2-a54ce6aa7e0f",duration:296,durationFormatted:"4:56",tags:["alt-drill","indie-pop","melodic-rock"],lyrics:`[Intro]
Room so dark I can barely see her
She got Rig on the table, Liquid so dark
I can’t look through it
Head screamin' words, gotta bleed music
Shots in the dark like, “Keep movin’”
Hard in the pipe, now we both losin’
Know where this goes, girl and boy in the vein, we just keep doin'

[Pre-Chorus]
All this speedballin got us feelin' ourselves
Our Mommas tell us we're really killing ourselves
Now I look in her eyes, see she killin' herself
We both know we wanna quit, but we can't help ourselves
She need help, I need help, why we doin' this to ourselves? (yeah)

[chorus]
we hit the pipe till we numb enough
I keep tellin' her, “Baby, your fucked up enough”
but she bang another speedball, sayin she ain’t fucked enough
I know one day this mixture gon’ fuck us up
I see the change every time she use
Look in her face, know what we could lose
Love in my hands, but the drugs make her choose

[Verse 1]
We chillin' in Hell, yeah, this our turf
Do I love her still? Hell yeah, down to Earth
If we talkin' 'bout my heart, yeah, this shit hurts
Watchin' her fade away off the Hard and the Percs
I tell her, “Please quit,” while I load my shot first
Hypocrite in the dark makin' bad shit worse
I’m banging the same poison, tryin’ to pull her back
How am I gonna save her when I’m on the same track?
Mixin' up boy while we talk about stoppin'
Both of us know that the casket’s an option
She look at me high, I look at her lost
We chasing the rush, but we hate the cost
I wish she’d take my hand and walk away once more
Try to save our lives like we wanted to before
We know we wanna quit, we could save ourselves again
Instead of loadin' up a rig just to kill the pain within

[Bridge]
We can't slow down
Speed up time, both lost our mind
Now it's our time, is it our time now?
I just want you to stop, I just want us to heal
Walk away from this life, make this quit real...

[chorus]
we hit the pipe till we numb enough
I keep tellin' her, “Baby, your fucked up enough”
but she bang another speedball, sayin she ain’t fucked enough
I know one day this mixture gon’ fuck us up
I see the change every time she use
Look in her face, know what we could lose
Love in my hands, but the drugs make her choose

[Verse 2]
She off the wall, smokin' Hard out the glass
Powder on her lip, ridin' high on the gas
Bangin' up boy, hopin' time don't pass
I join right in, but I’m prayin' it’s the last
It’s never enough, it’s never enough
Feel the love at all, or don't love at all
I tell her, “I had enough, I had enough
I want us both alive, I don't want us to fall”
I remember when we tried to get clean together
Thought we’d clear the storm, thought we’d fight through the weather
Now we back in the trap, loadin' shots in the dark
Feelin' the addiction tear away at our spark
I look in the rearview, yeah, the past
I wanted to leave all this powder in the past
How am I gonna tell her to put down the pipe
When I’m fixin' my own shot, holdin' on tight?
Now we too attached, way too attached
To the boy and the Hard and the pain we had
Tryna get us back, tryna get us back to clean...
But I know...

[chorus]
we hit the pipe till we numb enough
I keep tellin' her, “Baby, your fucked up enough”
but she bang another speedball, sayin she ain’t fucked enough
I know one day this Mixture may fuck us up

[Verse 3]
She know when I'm gone, I don't gotta explain
We both tryna kill the thought, forget the name
Every high wear off, bring us back to the same
So she mix another shot just to fuck with her brain
And I take one too, so she ain't alone in the pain
I know this shit bad, I ain't callin' it good
I tell her that we gotta quit, wish to God that she would
We both know we wanna quit, both sick of this hood
Love feels strong, but these drugs feel too good
I know that ain't right, but it feel that way
She want all my heart, but the boy in the way
Every time we come down, got less to say
I’m screaming “Please stop, let's get help today!”
She say, “but, you do the same, so what's your excuse?”
And she ain't wrong—we both destined to lose
One wrong move with the boy and it takin' you from me
And the worst part is we know it too well.
I’m sorry.. she just can't stop, and I wont leave her in the dark.
I just wish we could find a way to stop this again
Save us from the overdose waitin' round the bend

[chorus]
we hit the pipe till we numb enough
I keep tellin' her, “Baby, your fucked up enough”
but she bang another speedball, sayin she ain’t fucked enough
I know one day this mixture gon’ fuck us up
I see the change every time she use
Look in her face, know what we could lose
Love in my hands, but the drugs make her choose

[verse 4]
I keep prayin', “God, please let it be enough”
Before these speedballs fuck both of us up
I see her change every time she use
Look in her face, know what I’m 'bout to Lose
Please let her choose life over this Abuse
My Brother chose death he used a Noose
I’m staying back with her,  hope it aint a Ruse 
Love in my hands, but the drugs make her Choose

[END]`},{id:"45517b9a-5ab2-4e6d-842e-4a1452ec9547",title:"A B C's of Addiction",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:37,image:"https://cdn2.suno.ai/2d60da41-39ef-42f0-b39f-c03c3efbc5bb.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/45517b9a-5ab2-4e6d-842e-4a1452ec9547.m4a",videoUrl:"https://cdn1.suno.ai/45517b9a-5ab2-4e6d-842e-4a1452ec9547.mp4",embedUrl:"https://suno.com/embed/45517b9a-5ab2-4e6d-842e-4a1452ec9547",sunoUrl:"https://suno.com/song/45517b9a-5ab2-4e6d-842e-4a1452ec9547",duration:287,durationFormatted:"4:47",tags:["alt-pop","dark pop","ASMR"],lyrics:`[Intro: Dark Synth & Heavy Breath]
This is the A B C's of Addiction,

[Spoken Word - Cold & Rhythmic]
A Is For Addiction
B Is For Bottles
C Is For Cravings
D Is For Denial
E Is For Escape
F Is For Fixes
G Is For Guilt
H Is For Habits
I Is For Isolation
J Is For Just One
K Is For Keeping Secrets
L Is For Loss
M Is For Mind Games
N Is For Numbness
O Is For Obsession
P Is For Poison
Q Is For Quitting
R Is For Relapse
S Is For Shame
T Is For Triggers
U Is For Urges
V Is For Void
W Is For Withdrawal
X Is For X-ing Out
Y Is For Yearning
Z Is For Zero

[Verse 1: Aggressive Rap - Heavy Drum Drop]
Addiction dragging down the mind,
Bottles leaving peace behind.
Cravings hitting in the night,
Denial hiding from the light.
Escape becomes a heavy chain,
Fixes masking all the pain.
Guilt that lingers in the chest,
Habits taking all the rest.
Isolation built the wall,
Just One lie before the fall.
Keeping Secrets in the dark,
Loss that dims the inner spark.
Mind Games playing with control,
Numbness freezing up the soul.
Obsession driving every thought,
Poison in the battle fought.
Quitting takes a stronger stand,
Relapse reaching for a hand.
Shame that tells you you're alone,
Triggers breaking through the stone.
Urges pulling at the seams,
Void that swallows up the dreams.
Withdrawal shaking through the bone,
X-ing Out the life once known.
Yearning for a brand new day,
Zero left to slip away.

[Break - Beat Drops Out]
[Spoken Word - Harsh & Direct]
Now fucking quit
No? Well, let's try again.

[Transition - Intense Beat Switch]
This is the A B C's of Dependence,

[Spoken Word - Building Tempo]
A Is For Agony
B Is For Blackouts
C Is For Compulsion
D Is For Dependency
E Is For Excess
F Is For Falsehood
G Is For Grip
H Is For Heartache
I Is For Impulse
J Is For Jail
K Is For Knots
L Is For Lies
M Is For Madness
N Is For Need
O Is For Overdose
P Is For Paranoia
Q Is For Quicksand
R Is For Ruin
S Is For Shadows
T Is For Temptation
U Is For Unraveling
V Is For Vice
W Is For Wreckage
X Is For Xanax
Y Is For Yoke
Z Is For Zombie

[Verse 2: Rapid-Fire Rap - Heavy Distortion & Fast Cadence]
Agony burning across the skin,
Blackouts erasing where you have been.
Compulsion stirring the inner storm,
Dependency becoming the toxic norm.
Excess consuming the spirit whole,
Falsehood exacting a tragic toll.
Grip slipping off of reality's edge,
Heartache snapping a sacred pledge.
Impulse rising without a pause,
Jail waiting for broken laws.
Knots tying tight inside the brain,
Lies spreading out to cover the strain.
Madness twisting the quiet room,
Need steering closer toward the doom.
Overdose threatening human breath,
Paranoia dancing right near death.
Quicksand sinking weary feet,
Ruin looming along the street.
Shadows covering both your eyes,
Temptation whispered in clever disguise.
Unraveling thread by thread each hour,
Vice holding most of the central power.
Wreckage littered over the floor,
Xanax kept beyond every door.
Yoke pressing hard on top of the neck,
Zombie walking inside a wreck.

[Outro - Peak Drum Energy & Fast Flow]
Now I Said the A B Cs of the addiction freestyle

[Outro - Music Abruptly Cuts Off]
[Spoken Word - Cold Silence]
Now fucking quit.

[End]`},{id:"ba1c3c00-6547-4e96-afe1-1566dca7b876",title:"cages that I couldn't even see(RAP}",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:38,image:"https://cdn2.suno.ai/ba1c3c00-6547-4e96-afe1-1566dca7b876_1e96e170.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ba1c3c00-6547-4e96-afe1-1566dca7b876.m4a",videoUrl:"https://cdn1.suno.ai/ba1c3c00-6547-4e96-afe1-1566dca7b876.mp4",embedUrl:"https://suno.com/embed/ba1c3c00-6547-4e96-afe1-1566dca7b876",sunoUrl:"https://suno.com/song/ba1c3c00-6547-4e96-afe1-1566dca7b876",duration:274,durationFormatted:"4:34",tags:["hardcore hip hop","trap","cinematic hip hop"],lyrics:`**[Male Vocals – Verse 1]**
You came in sweet
All soft at the seams
Said you saw my wreck
And you knew how to redeem
Hudson corner store
Boxes in a pile
You smiled for the block
Then you cut me with that smile
Picking up trash
Like your time is free, but it costs me so
Free labor, looking so altruistic
That's the face you chose
You said I need people skills and I was broken
Said you'd save me from her
Now I'm in the fire
And you made it burn worse
**[Male Vocals – Pre-Chorus]**
You talk like a saint
But you move like a scheme
Turn my name to smoke
Then you slide out unseen
You bend every room
Till the truth won't stay
And every "I love you"
Comes out like bait
**[Male Vocals – Chorus]**
You were sweet at first
Sweet at first
Now you're first to list
Unproved accusations
Caused by sociopathic exes
Now you're scared of me
But I ain't got no Tommy gun
And no malevolent motives
Sweet at first
Please, can I get her back?
**[Female Vocals – Verse 2 (The Confession)]**
I came in like gravity
Pulled you right out of your orbit
Saw the cracks in your structure
And knew just how to exploit it
Hudson corner store
Boxes in a pile
I wasn’t smiling for the block
I was weaponizing that smile
I talked like a saint
But I moved like a scheme
Turned your name into smoke
To fuel my own dream
**[Female Vocals – Chorus]**
I was sweet at first
So sweet at first
Now I look at the wreckage
And I know I’m the worst
You never trust me
Even when I'm right there
Look me in the face
Then you act like I'm not there
You tell everybody
I'm a liar with a grin
Then you push that soft
Then you get so scared
Running paranoid
And my anxiety grows worse
And cars pull over, hoping you won't be bought
You call it "helping"
But it's taking what I got
Empty my pockets
While you do another shot
Covert in the daylight
All warmth, no spine
Pessimistic bias is my pain
And a poison shot by shot
**[Male Vocals – Pre-Chorus]**
You talk like a saint
But you move like a scheme
Turn my name to smoke
Then you call that a dream
You bend every room
Till the truth won't stay
And every "I love you"
Comes out like bait
**[Male Vocals – Chorus]**
You were sweet at first
Sweet at first
Now you're worse than her
Worse than her
You were sweet at first
Sweet at first
Now you're worse than her
Well, maybe not...
**[Male Vocals – Bridge]

**[Male Vocals – Verse 1 (The Trap)]**
You played the wounded bird in the darkest kind of spot
I came to be the fixer for the wings you said were caught
You wore a saintly mask, the most beautiful and smart
A flawless, sweet communal trap to paralyze my heart
You told me you were broken, said you blindly trusted me
But it was just a setup for your own hypocrisy
I thought I was your savior, pulling you from the debris
But you were building cages that I couldn't even see
I had to pay a toll just to look you in the eye
Funding your survival while you bled my spirit dry
You told me Tommy was a threat, a killer in the night
To keep me isolated in a paranoid spotlight
But you were texting him in secret, pulling strings behind the scenes
Just a calculated hustle in a Machiavellian dream

You were sweet at first
Yeah, so sweet at first
Now I see the egosyntonic pleasure in the worst
You flip the script, you DARVO, you tell them I’m the pain
Using emotional torture for your financial gain
You smear my name to ashes, say I don't know how to love
While you wear that heavy halo you borrowed from above
Sweet at first...
But you were playing for the kill.

**[Female Vocals – Verse 2 (The Confession)]**
I played the vulnerable victim, spinning you my web
A quiet, soft illusion to keep me in your head
I told my ex stay quiet, to never speak a word
So I could keep your wallet open while playing wounded bird
I gave you little "truth-lies," said you were too good for me
So when the whole thing shattered, you’d take accountability
I didn't want your healing, I didn't want a cure
I wanted you dependent, isolated, and unsure
I bent every single room, made you the villain of the play
Smeared your reputation before you had a say
I watched you lose your footing, watched you hollow out inside
And the relief I felt in breaking you was something I couldn't hide
I took your empathy and turned it to a leash
I wasn't your soulmate, I was acting like a leech`},{id:"be1b836f-aee0-406a-adfb-c1e5b4788078",title:"We MUSK go to MARS!",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:39,image:"https://cdn2.suno.ai/7cb8ec5e-b82c-492e-8136-edec0b448966.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/be1b836f-aee0-406a-adfb-c1e5b4788078.m4a",videoUrl:"https://cdn1.suno.ai/be1b836f-aee0-406a-adfb-c1e5b4788078.mp4",embedUrl:"https://suno.com/embed/be1b836f-aee0-406a-adfb-c1e5b4788078",sunoUrl:"https://suno.com/song/be1b836f-aee0-406a-adfb-c1e5b4788078",duration:286,durationFormatted:"4:46",tags:["dark alt-pop","industrial hip-hop","96 BPM"],lyrics:`Yeah SpaceX
Launchpad 39A, steam begins to rise
A silver Starship, waiting for the prize
They said it couldn’t fly, that steel won’t take the heat
But iteration’s king, and failure ain’t defeat.
We learned from the first explosions, RUDs upon the sand
Each explosive data point was just another path to land.
From Falcon 1 to Commercial Crew, we’re sending life to see
A multi-planet civilization, the true destiny.

{Chorus}
Oh, We Musk Go To MARS, yeah, we gotta make the jump
It's not just about one rocket, it's the final cosmic hump
We’re using every company, we’ve got a blueprint in the air
From the cars to the computer chips, we’re taking everything from here
So buckle in and hold on tight, the red world is in view
From Gigafactories to Starlink, this dream is up to you!

({Verse 2)
Tesla & The Boring Company
But first we need a city, a base, a place to be
Gotta dig down deep, away from radiation, you and me.
Boring out the tunnels, like rabbits in the stone
Safe behind the regolith, a civilization unknown.
And we’ll power up the future, when we finally arrive
Megapacks and solar panels keep the colony alive.
We'll drive the Martian rovers, electric and they're fast
Leaving tire tracks on a world we’ve built to last.

(Bridge)
Learning from Failure, Neuralink, and  X / xAI
Some say we failed, they saw the Model 3 production hell
Or the early Falcon 1 that dropped back to the swell.
But you can’t build a rocket without learning how to break
And you can’t build a future with no risks for you to make.
Now Neuralink might integrate and link the human mind
With artificial intelligences, the kind that we will find
xAI to build the models, navigating the new world
X to post the first update: "A brand new flag unfurled!"

(Chorus)

(Outro)
Gonna change the red to green, gonna change the dead to life
Terraforming visions in a world that’s full of strife.
So pack your bags for Valles Marineris
Because we Musk Go To MARS, and we won’t let anything bar us!
We Musk Go To MARS!
We Musk Go To MARS!
Yeah, We Musk Go To MARS.

[Verse 1]
He says we need a second door
A better deal than this first-floor floor
Not just a flag in red dust
But a place with a lock screen, a login, and trust

[Pre-Chorus]
Show the build, tap the app
One hard step at a time
Clear the blockers, run the map
Till the dashboard starts to climb

[Chorus]
Mars, Mars, lock it in
Mars, Mars, let’s begin
He talks about a city
With pressurized halls and power lines alive

Mars, Mars, bigger play
Mars, Mars, day by day
Not a pitch for someday
It’s a launch you can see in real life

[Verse 2]
He talks about ships that come back
Heat shields checked, engines green
Landing legs touch down on track
Fuel dumped clean, and the cycle repeats

[Pre-Chorus]
Show the build, tap the app
One hard step at a time
Clear the blockers, run the map
Till the dashboard starts to climb

[Chorus]
Mars, Mars, lock it in
Mars, Mars, let’s begin
He talks about a city
With pressurized halls and power lines alive

Mars, Mars, bigger play
Mars, Mars, day by day
Not a pitch for someday
It’s a launch you can see in real life

[Bridge]
He says it won’t be easy
Cold nights, thin air, long odds
But if we never ship it
We never get the shot

[Final Chorus]
Mars, Mars, lock it in
Mars, Mars, let’s begin
He talks about a city
With pressurized halls and power lines alive

Mars, Mars, bigger play
Mars, Mars, day by day
Not a pitch for someday
It’s a launch you can see in real life`},{id:"e5c5ba9d-7215-41bd-a626-28a93415eb3d",title:"Easier To Believe The Hurt",artist:"Dom-I-NATE",handle:"domnate",index:40,image:"https://cdn2.suno.ai/image_large_e5c5ba9d-7215-41bd-a626-28a93415eb3d.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/e5c5ba9d-7215-41bd-a626-28a93415eb3d.m4a",videoUrl:"https://cdn1.suno.ai/e5c5ba9d-7215-41bd-a626-28a93415eb3d.mp4",embedUrl:"https://suno.com/embed/e5c5ba9d-7215-41bd-a626-28a93415eb3d",sunoUrl:"https://suno.com/song/e5c5ba9d-7215-41bd-a626-28a93415eb3d",duration:229,durationFormatted:"3:49",tags:["Intimate acoustic ballad with male vocals; close-mic’d fingerpicked guitar and soft piano chords. Verses stay hushed","almost spoken","with subtle pads in the background. Chorus swells with warm harmonies and a gentle kick"],lyrics:`[Verse 1]
You checked your phone
Saw that number light the screen
Heard sirens in your memory
Not the lobby down the street
You built a story
Faster than I caught my breath
You chose the version
That hurt you more and felt like past regrets

[Chorus]
It’s easier to believe the hurt
Than trust my shaking hands
Easier to brace for impact
Than let me try again
You’d rather think I turned you in
Than called a room for two tonight
My love
The truth is so much softer
But you only sleep on the side that bites

[Verse 2]
You flinch at kindness
Like it’s someone else’s joke
Count apologies in ashes
From every bridge they broke
You see a shadow
Every time I say your name
You armor up
You double-check
You’re waiting for the blame

[Chorus]
It’s easier to believe the hurt
Than trust my shaking hands
Easier to watch the wreckage
Than risk a second chance
You’d rather think I locked you out
Than saved a bed with folded light
My love
The truth is so much softer
But you only sleep on the side that bites

[Bridge]
I get it
You’re tired
Of falling for “I swear”
But I was just downstairs
Signing keys with your name there
If I wanted to lose you
I’d stay quiet
Disappear
But I’m here
I’m here
I’m here (hey)
And I’m not your yesteryear

[Chorus]
It’s easier to believe the hurt
Than trust my open hands
Easier to hug your heartbreak
Than let me understand
You’d rather think I called them up
Than called ahead to hold you tight
My love
The truth is so much softer
Come lay your head on the safer side tonight`},{id:"9ca6c3d7-7e54-497f-9638-98892a4bc68d",title:"Saints and Schemes",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:41,image:"https://cdn2.suno.ai/image_large_9ca6c3d7-7e54-497f-9638-98892a4bc68d.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/9ca6c3d7-7e54-497f-9638-98892a4bc68d.m4a",videoUrl:"https://cdn1.suno.ai/9ca6c3d7-7e54-497f-9638-98892a4bc68d.mp4",embedUrl:"https://suno.com/embed/9ca6c3d7-7e54-497f-9638-98892a4bc68d",sunoUrl:"https://suno.com/song/9ca6c3d7-7e54-497f-9638-98892a4bc68d",duration:300,durationFormatted:"5:00",tags:["Dark alt-pop and indie-rock hybrid with brooding synth pads","reverb-soaked clean guitars","and tight"],lyrics:`[Verse 1 - Female Vocal]
You were waiting by the bodega, holding two paper cups (ABAB)
Said you liked the way I overtip and never rush the bus (ABAB)
You offered rides down Maple Street when my shifts ran late (ABAB)
Dropping off my groceries, tracking every gate (ABAB)

You kept a spare key in your hoodie like it meant I’m safe (ABAB)
Wrote my name in tiny letters on your parking space (ABAB)
You fixed my sink, my password, then my weekend plans (ABAB)
Folded all my spare excuses in your open hands (ABAB)

You’d walk me past the corner store, counting every light (ABAB)
Say, “Text me when you’re home, I just worry at night” (ABAB)
But every favor felt a little like a tightened chain (ABAB)
Every kindness left a barcode etched behind my brain (ABAB)

[Chorus - Male Vocal]
You talk like a saint, move like a scheme (ABAB)
Halo in daylight, ledger in dreams (ABAB)
You frame every question, call it concern (ABAB)
Turn every boundary into a burn (ABAB)

You smile like a cure, feed like a need (ABAB)
Hands on my heartbeat, eyes on the deed (ABAB)
You promise me rescue, work me like proof (ABAB)
You talk like a saint while you tear out the roof (ABAB)

[Verse 2 - Male Vocal]
I can spot the cracked halo from a subway seat (ABAB)
Listen for the shaky laughter underneath the sweet (ABAB)
I mirror all your worries till you call me home (ABAB)
Then I catalog your failures in a silent phone (ABAB)

I weaponize the way I say, “I get it too” (ABAB)
Turn your childhood stories into revenue (ABAB)
I orbit, then exploit it, every fragile core (ABAB)
Leave you doubting what you’re crying for (ABAB)

I map your every trigger like a city grid (ABAB)
Praise your independence while I close the lid (ABAB)
I’ll play altruistic, egosyntonic calm (ABAB)
Then invoice your affection in a tightened palm (ABAB)

I train your intuition to mistrust its seam (ABAB)
Then sell you back your sanity as part of the scheme (ABAB)
I hide behind the compliments I overuse (ABAB)
Till you’re apologizing for the things I choose (ABAB)

[Chorus - Male Vocal]
I talk like a saint, move like a scheme (ABAB)
Co-sign your feelings, edit the scene (ABAB)
I rewrite the timeline, call it the truth (ABAB)
Gas on your memories, match on your youth (ABAB)

You pray for relief, I package the pain (ABAB)
Say it’s miscommunication, never my gain (ABAB)
You beg for accountability in every room (ABAB)
I drown you in semantics till you choke on the fumes (ABAB)

[Bridge - Overlapping Vocals]
(Female) You said I’m paranoid, inventing all these plots (ABAB)
(Male) Deflect, attack, reverse it, I connect the dots (ABAB)
(Female) You twist my confrontation into random rage (ABAB)
(Male) I file every word like I am building a case (ABAB)

(Female) You call me unstable when my bank runs dry (ABAB)
(Male) Financial exploitation hidden in a sigh (ABAB)
(Female) I ask for some receipts and you demand my phone (ABAB)
(Male) Projection as a weapon, I defend my throne (ABAB)

(Female) You say I’m ungrateful when I call you out (ABAB)
(Male) I bury all the evidence beneath my clout (ABAB)
(Female) I reach for accountability, you switch my name (ABAB)
(Male) I edit every narrative to feed the flame (ABAB)

(Female) You diagnose me fragile, call it “just concern” (ABAB)
(Male) I label you hysteric while I watch you burn (ABAB)
(Female) You beg me for the truth I keep behind my eyes (ABAB)
(Male) Covert narcissistic, I believe my lies (ABAB)

[Chorus - Male Vocal]
I talk like a saint, move like a scheme (ABAB)
Turn every red flag into a meme (ABAB)
I quote all the textbooks while I cut you deep (ABAB)
DARVO as a doctrine while you lose your sleep (ABAB)

You fight for your mind, I fracture the frame (ABAB)
Call it misperception when I stoke your shame (ABAB)
You say that you’re drowning, I call it a phase (ABAB)
Then sell you my lifeboat while I watch the waves (ABAB)

[Outro - Whispered]
(Male) I am the parasite dressed in concern (ABAB)
(Female) You are the shadow tilting every turn (ABAB)
(Male) I sip on your panic like a quiet wine (ABAB)
(Female) You write your confession in my crooked spine (ABAB)

(Male) I keep you dependent on a shrinking room (ABAB)
(Female) You salt every wound so the flowers can’t bloom (ABAB)
(Male) I hide in your language, colonize your throat (ABAB)
(Female) You hollow my heartbeat, then you wear my coat (ABAB)

(Male) I drain every color till your world turns gray (ABAB)
(Female) You catalogue my breakdowns, lock them away (ABAB)
(Male) I’ll never release you, I prefer you small (ABAB)
(Female) You say you’re my savior, but you built the wall (ABAB)

(Both, whispered) Predator patience in a rented home (ABAB)
(Both, whispered) Two sets of footprints, but I walk alone (ABAB)
(Both, whispered) Talk like a saint, move like a scheme (ABAB)
(Both, whispered) Feeding on the soft parts you taught me to bleed (ABAB)`},{id:"f754f23c-36fa-4ecc-aba1-67bd39a425ad",title:"HURT ME, That's what you wanted(Extended)!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:42,image:"https://cdn2.suno.ai/0afaadd4-82bd-41f0-8fff-2f6cf122b397.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/f754f23c-36fa-4ecc-aba1-67bd39a425ad.m4a",videoUrl:"https://cdn1.suno.ai/f754f23c-36fa-4ecc-aba1-67bd39a425ad.mp4",embedUrl:"https://suno.com/embed/f754f23c-36fa-4ecc-aba1-67bd39a425ad",sunoUrl:"https://suno.com/song/f754f23c-36fa-4ecc-aba1-67bd39a425ad",duration:276,durationFormatted:"4:36",tags:["dark alt-pop","industrial hip-hop","funk rock"],lyrics:`[Verse]
You shut the doors and lock me out
I scream
"Let me prove I'm not a liar"
Then you raise your eyebrows
Make me feel dumb
And whisper
"Hurt me
That's what you wanted"
You always act so pessimistic
Never can take my word
You think I'm against you
Everything bad that happens is my fault
You think I want it all
No
You think I want it all
You keep a scorecard in your head
Every late reply, every missed call
Like I planned it
Like I sat there counting up the ways to make you stall

[Chorus]
You shut the doors and lock me out
My voice cracks, "Let me in, I'm not a liar"
Your brow furrows, a silent judgment
You make me feel small
And the words you whisper
"Hurt me, that's what you wanted"
Echo off the walls
I keep my hand on the knob
Till my knuckles go white
Trying to make this make sense
Trying to get it right
But all I get back
Is that same cold answer
"Hurt me, that's what you wanted"
Like you already knew

[Post-Chorus]
"Hurt me, that's what you wanted"
The same old story, every time
"Hurt me, that's what you wanted"
Playing on repeat inside my mind
"Hurt me, that's what you wanted"
Like a line you don't even have to say
It hangs in the kitchen
Long after I walk away

[Verse 2]
I stand there in the hallway
With my keys in my hand
TV still on in the other room
The kettle clicks off
Nobody moves
You keep your arms crossed
Like you've already won
I keep trying to say my side
But it comes out wrong
Again
You read the whole room
Like it's written in red ink
And I can't get a sentence in
Without you turning it into proof
That I'm the one who came here
Looking for a fight
The clock above the sink keeps ticking
Like it knows we're stuck
Your shoes by the door
My coat half on
I can hear the fridge hum
And nothing else
It's always this
Me standing here
You staring through me
As if the truth is just another thing
You've decided not to trust

[Outro]
So I lean on the frame
And wait for the latch to click
Wait for you to look at me
Like I'm still worth hearing
But the house stays quiet
And you stay on your side
I stop talking
Let the silence do what it does
You shut the doors and lock me out
And I let it sit there
On the mat
Between us
Like something we both agreed to leave unread`},{id:"a5004c9a-2a17-4f4c-b38f-a7cc98ecdf60",title:"Poison shot by shot (Piano Soft Vocals)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:43,image:"https://cdn2.suno.ai/d2d6cd4c-5d47-4238-9eaf-19444861b06a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/a5004c9a-2a17-4f4c-b38f-a7cc98ecdf60.m4a",videoUrl:"https://cdn1.suno.ai/a5004c9a-2a17-4f4c-b38f-a7cc98ecdf60.mp4",embedUrl:"https://suno.com/embed/a5004c9a-2a17-4f4c-b38f-a7cc98ecdf60",sunoUrl:"https://suno.com/song/a5004c9a-2a17-4f4c-b38f-a7cc98ecdf60",duration:360,durationFormatted:"6:00",tags:["pop rock","male-female duet","melodic"],lyrics:`[Intro]
[clean electric guitar arpeggio, piano chords]

[Verse 1]
[male vocals]
You came in sweet
All soft at the seams
Said you saw my wreck and you knew how to redeem
Hudson corner store
Boxes in a pile
You smiled for the block, then you cut me with that smile
Picking up trash like your time is free but it costs me so
Free labor looking so altruistic, that's the face you chose
You said I need people skills and I was broken, said you'd save me from her now I'm in the fire and you made it burn worse

[Pre-Chorus]
[female vocals enter]
You talk like a saint
But you move like a scheme
Turn my name to smoke then you slide out unseen
You bend every rule
Till the truth won't stay
And every I love you comes out like bait

[Chorus]
[male and female vocals harmonize, full drums and bass]
You were sweet at first
So sweet at first
Now you're first to list
Unproven accusations
Cause my sociopathic ex is
Now you're scared of me
But I ain't got no tommy gun and no malevolent motive
Sweet at first
Please can I get a back

[Verse 2]
[female vocals]
I came in like gravity
Pulled you right out of your orbit
Saw the cracks in your structure
And knew just how to exploit it
[male vocals]
Hudson corner store
Boxes in a pile
I wasn't smiling for the block
I was weaponizing that smile
[female vocals]
I talk like a saint
But I move like a scheme
Turned your name into smoke
To fuel my own dream

[Chorus]
[harmonized vocals]
You were sweet at first
So sweet at first
Now I look at the wreckage
And I know I'm the worst
You never trust me even when I'm right there look me in the face and you act like I'm not there
You tell everybody I'm a liar with a grin then you push that salt then you get so scared running paranoid my anxiety grows worse
And cars pull over hoping you won't be bought
You're calling help but it's taking what I got
Empty my pockets while you do another shot
Covered in the daylight
[male vocals]
Oh you got no spine
Pessimistic bias is my pain and a poison star
By shot

[Bridge]
[female vocals]
You talk like a saint
But you move like a scheme
Turn my name to smoke
Then you call that a dream
You bend every rule
Till the truth won't stay
And every I love you
Comes out like bait

[Chorus]
[harmonized vocals]
You were sweet at first
So sweet at first
Now you're worse than her
Worse than her

[Outro]
[male vocals]
You played the wounded bird in the darkest kind of spot
I came to be the fixer for the wings you said were caught
You wore a saintly mask the most beautiful and smart
A flawless sweet communal trap to paralyze my heart
You told me you were broken, said you blindly trusted me
But it was just a setup for your own hypocrisy
I thought I was your savior pulling you from the debris
But you were building cages that I couldn't even see
I had to pay a toll just to look you in the eye
Funding your survival while you bled my spirit dry
You told me Tommy was a threat a killer in the night
To keep me isolated in a paranoid spotlight
But you were texting him in secret pulling strings behind the scenes
Just a calculated hustle in my Machiavellian dreams
[harmonized vocals]
You were sweet at first
Yeah so sweet at first
I see the ego in Tommy
Pleasure in the worst
You flipped the script you double you tell them I'm the pain
Using emotional torture for your financial gain
You smear my name to ashes say I don't know how to love
While you wear that heavy halo you borrowed from above
Sweet at first
But you were playing for the kill
[female vocals]
I played the vulnerable victim spinning you my web
A quiet soft delusion to keep me in your head
I told my ex stay quiet to never speak a word
So I could keep your wallet open while playing wounded bird
I gave you little truth lies said you were too good for me
So when the whole thing shattered you'd take accountability
I didn't want you healing I didn't want a cure
I wanted you dependent isolated and unsure
I bent every single rule made you the villain of the play
Smeared your reputation before you had a say
I watched you lose your footing watched you hollow out inside
And the relief I felt in breaking you was something I could not hide
I took your empathy and turned it to a leash
I wasn't your soulmate I was acting like a leech
[piano fades out]`},{id:"aacdde92-a133-4df4-85ae-04a9933c5bba",title:"We MUSK go to MARS!",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:44,image:"https://cdn2.suno.ai/f1f81ee4-b999-4b52-9b9e-9bd0b6366be9.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/aacdde92-a133-4df4-85ae-04a9933c5bba.m4a",videoUrl:"https://cdn1.suno.ai/aacdde92-a133-4df4-85ae-04a9933c5bba.mp4",embedUrl:"https://suno.com/embed/aacdde92-a133-4df4-85ae-04a9933c5bba",sunoUrl:"https://suno.com/song/aacdde92-a133-4df4-85ae-04a9933c5bba",duration:244,durationFormatted:"4:04",tags:["alt-pop","industrial hip-hop"],lyrics:`Yeah SpaceX
Launchpad 39A, steam begins to rise
A silver Starship, waiting for the prize
They said it couldn’t fly, that steel won’t take the heat
But iteration’s king, and failure ain’t defeat.
We learned from the first explosions, RUDs upon the sand
Each explosive data point was just another path to land.
From Falcon 1 to Commercial Crew, we’re sending life to see
A multi-planet civilization, the true destiny.

{Chorus}
Oh, We Musk Go To MARS, yeah, we gotta make the jump
It's not just about one rocket, it's the final cosmic hump
We’re using every company, we’ve got a blueprint in the air
From the cars to the computer chips, we’re taking everything from here
So buckle in and hold on tight, the red world is in view
From Gigafactories to Starlink, this dream is up to you!

({Verse 2)
Tesla & The Boring Company
But first we need a city, a base, a place to be
Gotta dig down deep, away from radiation, you and me.
Boring out the tunnels, like rabbits in the stone
Safe behind the regolith, a civilization unknown.
And we’ll power up the future, when we finally arrive
Megapacks and solar panels keep the colony alive.
We'll drive the Martian rovers, electric and they're fast
Leaving tire tracks on a world we’ve built to last.

(Bridge)
Learning from Failure, Neuralink, and  X / xAI
Some say we failed, they saw the Model 3 production hell
Or the early Falcon 1 that dropped back to the swell.
But you can’t build a rocket without learning how to break
And you can’t build a future with no risks for you to make.
Now Neuralink might integrate and link the human mind
With artificial intelligences, the kind that we will find
xAI to build the models, navigating the new world
X to post the first update: "A brand new flag unfurled!"

(Chorus)

(Outro)
Gonna change the red to green, gonna change the dead to life
Terraforming visions in a world that’s full of strife.
So pack your bags for Valles Marineris
Because we Musk Go To MARS, and we won’t let anything bar us!
We Musk Go To MARS!
We Musk Go To MARS!
Yeah, We Musk Go To MARS.`},{id:"707e9182-ca4c-44e9-983e-dbc5ae8b3a09",title:"Braune Augen",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:45,image:"https://cdn2.suno.ai/image_large_707e9182-ca4c-44e9-983e-dbc5ae8b3a09.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/707e9182-ca4c-44e9-983e-dbc5ae8b3a09.m4a",videoUrl:"https://cdn1.suno.ai/707e9182-ca4c-44e9-983e-dbc5ae8b3a09.mp4",embedUrl:"https://suno.com/embed/707e9182-ca4c-44e9-983e-dbc5ae8b3a09",sunoUrl:"https://suno.com/song/707e9182-ca4c-44e9-983e-dbc5ae8b3a09",duration:349,durationFormatted:"5:49",tags:["German Street Rap","Hip Hop","Dark Trap"],lyrics:`TITEL: Braune Augen

[Intro]

(Yeah...)
(Hey...)
(Hm...)

Ich schwöre...
Von all den Gesichtern, die ich vergessen habe...
Sind deine Augen die einzigen...
Die mich bis heute verfolgen.

--------------------------------------------------

[Strophe 1]

Ich liebe deine braunen Augen... (Yeah...)
Doch sie sehen schon lange einfach durch mich hindurch. (Hm...)
Früher war ich dein Zuhause... (Ich schwöre...)
Jetzt bin ich nur noch ein gescheiterter Versuch. (Fuck...)

Früher konntest du mich wie ein offenes Buch lesen,
heute schlägst du die Seiten zu wie einen Fluch.
Ich kenne jeden Blick, jede Falte, jedes Lächeln in deinem Gesicht,
doch seit du weg bist, kenne ich mich selbst nicht mehr.

Zu viele schlaflose Nächte... (Hey...)
Zu viele Zigaretten auf dem Balkon. (Hm...)
Ich habe versucht, dich zu vergessen,
aber dein Name ist in den Beton eingebrannt.

Ich fahre durch dieselben Straßen,
hoffe auf den Zufall, hoffe auf dich.
Aber selbst wenn ich dich sehen würde...
Würdest du mich überhaupt noch erkennen? (Scheiße...)

--------------------------------------------------

[Hook]

Ich liebe deine braunen Augen!!! (Yeah!)

Sie haben mich zerstört!!! (Ah...)

Sie waren mein Zuhause!!! (Mein Zuhause...)

Jetzt sind sie nur noch Worte ohne Ort!!! (Fuck...)

Ich liebe deine braunen Augen!!! (Warum?)

Aber sie schauen nicht mehr zu mir herüber!!! (Nein...)

Und egal, wie weit ich auch laufe... (Hey...)

Ich vermisse sie jeden Tag ein bisschen mehr!!! (Hm...)

--------------------------------------------------

[Strophe 2]

Ich kann dein Lachen noch immer hören,
während die Stadt langsam einschläft. (Yeah...)
Jede verdammte Seitenstraße
bewahrt Erinnerungen an uns. (Kalt...)

Wir wollten zusammen alt werden,
doch stattdessen wurden wir Fremde. „Wir gegen den Rest“
wurde zu „Ich gegen mich selbst“. (Im Ernst...)

Ich habe Fehler gemacht,
ich trage sie bis heute mit mir herum.
Aber ich habe nie aufgehört,
um das zu kämpfen, was wir waren.

Andere kamen und gingen,
aber niemand war wie du. Niemand hatte diesen Blick,
Niemand forderte meinen Verstand heraus,
Sie alle wirkten so blind, dass sie mich nicht sehen konnten,
Doch wir passten immer besser zusammen, wann immer wir uns trafen,
Wir liebten es, süße Beeren unter schattigen Bäumen zu pflücken, doch dann spürte ich, wie du abgestumpft wurdest – verletzt, als deine Liebe schwand, denn meine war bedingungslos, niemals gemindert, niemals verwelkt,
Ich träumte davon, dich zu gewinnen, doch es wurde schwer, zusammenzukommen – mit dir, die du mich mit einem einzigen Blick beruhigtest.

--------------------------------------------------

[Strophe 3]

Ich erinnere mich noch...
an den ersten Kuss.
Den ersten Streit.
Den ersten Morgen,
an dem du neben mir aufwachtest.

Ich erinnere mich noch daran,
wie du meine Hand nahmst,
als würdest du sie nie mehr loslassen.

Und heute...
reicht ein einziger Klick...
und ich existiere für dich nicht mehr. (Verdammt...)

Erzähl mir nicht,
dass die Zeit alle Wunden heilt.
Die Zeit lehrt dich nur...
mit dem Schmerz zu leben.

--------------------------------------------------

[Bridge]

(Hm...)

Vielleicht...

war ich nie perfekt.

(Ja...)

Aber jede Zeile...

jede Träne...

jede verdammte Nacht...

war echt.

--------------------------------------------------

[Strophe 4]

Ich trage dein Bild noch immer
zwischen meinen Rippen und meinem Verstand. (Hey...)
Du hast längst mit allem abgeschlossen,
ich stehe immer noch an derselben Wand.

Alle sagen:
„Lass los.“
Doch niemand trägt mein Herz.
Niemand kennt das Gefühl,
wenn Erinnerungen lauter sind als jeder Schmerz.

Vielleicht wirst du das nie lesen.
Vielleicht wirst du dieses Lied nie hören.
Vielleicht bin ich für dich
nur ein Name aus der Vergangenheit.

Aber wenn du irgendwann
wieder an mich denkst...

Dann hoffe ich...

dass du dich erinnerst...

an meine Augen...

genauso wie ich mich erinnere...

an diese braunen Augen.

--------------------------------------------------

[Letzter Refrain]

ICH LIEBE DEINE BRAUNEN AUGEN!!! (Ja!)

MEHR, ALS ICH JEMALS SAGEN KÖNNTE!!! (Ich schwöre...)

SIE HABEN MICH AUFGEBAUT!!! (Ah...)

UND MICH AM ENDE AUCH ZERSTÖRT!!! (Verdammt...)

Ich liebe deine braunen Augen!!! (Warum?)

Selbst wenn sie nie wieder nach mir suchen!!! (Nein...)

Manche Menschen gehen...

Aber ein einziger Blick...

Bleibt für immer.

--------------------------------------------------

[Outro]

(Hey...)

Vielleicht...

war die Liebe nie dafür bestimmt, ewig zu halten.

(Hm...)

Aber deine braunen Augen...

werden für immer...

mein schönster...

und schlimmster...

Gedanke bleiben.`},{id:"b9a539e0-e5f8-474b-beaa-9b901ad49720",title:"It was all projection(OWL)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:46,image:"https://cdn2.suno.ai/video_gen_93b4361f-836c-410e-a0fc-69a7a7f87b58_video_upload_93b4361f-836c-410e-a0fc-69a7a7f87b58_cover_snapshot_0s_1789413839_image.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/b9a539e0-e5f8-474b-beaa-9b901ad49720.m4a",videoUrl:"https://cdn1.suno.ai/b9a539e0-e5f8-474b-beaa-9b901ad49720.mp4",embedUrl:"https://suno.com/embed/b9a539e0-e5f8-474b-beaa-9b901ad49720",sunoUrl:"https://suno.com/song/b9a539e0-e5f8-474b-beaa-9b901ad49720",duration:336,durationFormatted:"5:36",tags:["synth-pop","electronica"],lyrics:`**[Intro]**
[intimate clean guitar arpeggio, dark heavy bass pulse, steady drumbeat]

[Male Vocals]
You came in sweet, said "love is free,"
Swore you re falling for me.
Love-bombed me fast, set the trap so neat,
Then left me starving on a one-way street.
Countless times I walked up to the office.
Hoping for warmth, but was just left on a hardwood floor.
You treated me like a stranger in front of the crowd,
Cold, sharp rejection while your colleagues talked loud.
I brought you my heart, standing out in the hallway,
And you handed me doubt just so id give you my all.

[Female Vocals ]
I saw you at my office, holding out your hand,
And I used every visit to execute my plan.
I rolled my eyes, played the victim to the room,
Turning your devotion into whispered doom.
I started the smear campaign before you even knew,
Painting you as crazy while I drained the light from you.
I built my public chapel while I tore your name apart,
A saintly communal mask over a malignant heart.

[Male Vocals]
Every off-the-wall accusation you threw in my face in public.
Was just a blueprint of the dirt you were doing in your space!
You called me paranoid, said I was hiding a scheme,
While you were living out a dark, secret double-life dream!

[Chorus]
[swelling distorted guitars, driving drum rhythm]

[Male Vocals]
It was all projection! Every wild allegation!
You accused me of the things in your own imagination!
I came to your office just to feel the cold knife,
While you smeared my reputation to ruin my life!

[Female Vocals]
It was all projection! Every lie I accused!
I mapped my own guilt onto the one I abused!
I told them you were toxic, kept you on defense,
While I hid all the evil behind my own fence!

[Male Vocals]
You said I didn't love you, but you knew that I was all in.
You said *you* loved me, just to watch my head spin.
You accused me of cheating, lying —you were texting your ex. You accused me of everything—while you burned through my checks.
You called me obsessed, called me a threat,
While you pulled every string like a puppet master's set.
Every single wild story that you spun to the crowd
Was just a confession spoken out loud!

[Female Vocals]
I knew you loved me deeply—it was plain as the day.
I just projected my emptiness to make you take the pay.
I wasn't sure if I loved you, because I can't love at all,
So I set up the smear before the dynamic could fall.
I turned friends against you when you when you walked out the room, then hug me when no one around.  push and pull affection, so much misconstrued deflections aimed to confuse.
Made your honest affection look bizarre and grotesque.
I weaponized projection as a strategic defense,
Making my malignant behavior make saintly sense.

[Bridge]
[dynamic crescendo, ringing guitar chimes, pounding drums]

[Male Vocals]
How many times did i patiently wait, sitting on a hardwood floor as you walk out the door, expecting my chace, and if i don't, you say I don't care, and if I do its just pathetic how you make me look. Looking for the woman who gave butterflies and berries of the trees, you made me feel loved more than any girl before, so I'd have no doubt, I let my walls crumble till there were no boundaries left, I was just a a vulnerable empath who hurt when you hurt, and was happy just to make you happy.
Met with cold stares, public humiliation,
Fueling the fire of your character assassination!
Told me i gained pleasure from hurting you, but that was just was you were doing, with the same sentence. do you believe your projections, or my affections.

[Female Vocals]
I loved the power of pushing you away,
Then watching you try harder the very next day.
I took your empathy and fed it to my pride,
Leaving you hollowed out, bleeding inside.

[Chorus]
[explosive final chorus, full emotional intensity]

[Male Vocals]
It was all projection! Every wild allegation!
You accused me of the things in your own imagination!
I came to your office just to feel the cold knife,
While you smeared my reputation to ruin my life!

[Female Vocals]
It was all projection! Every lie I accused!
I mapped my own guilt onto the one I abused!
I was sweet at first, now I'm worse than the rest,
A malignant shadow leaving wreckage in your chest!

[Outro]
[fading piano, ambient feedback, trailing acoustic chords]
[Male Vocals]
Walked to the office just for ur love, but your there just so i can take all your pain, and still i give you my all...
Now I see the mirror behind every crime.

[Female Vocals]
[softly spoken]
Every accusation... was just me confessing what I did.
[acoustic chord rings out and fades]`},{id:"a692b3ba-1cbf-45a7-ad62-8ee524fa76a4",title:"Poison Shot By Shot (Spanish)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:47,image:"https://cdn2.suno.ai/image_large_a692b3ba-1cbf-45a7-ad62-8ee524fa76a4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/a692b3ba-1cbf-45a7-ad62-8ee524fa76a4.m4a",videoUrl:"https://cdn1.suno.ai/a692b3ba-1cbf-45a7-ad62-8ee524fa76a4.mp4",embedUrl:"https://suno.com/embed/a692b3ba-1cbf-45a7-ad62-8ee524fa76a4",sunoUrl:"https://suno.com/song/a692b3ba-1cbf-45a7-ad62-8ee524fa76a4",duration:255,durationFormatted:"4:15",tags:[],lyrics:`[Voz Masculina – Verso 1]
Llegaste dulce, fina, suave en cada costura
Diciendo que veías mi desastre y tenías la cura
Esquina del Hudson, las cajas en un montón
Sonreías para el barrio, pero a mí me dabas el puzón
Limpiando el piso como si tu tiempo no costara
Haciéndote la santa, pero esa feca sale cara
Dijiste que me faltaba calle, que estaba roto por dentro
Que me ibas a salvar de ella, pero fue todo un cuento
Me metiste en la candela y le echaste gasolina al fuego
[Voz Masculina – Pre-Coro]
Hablas como santa, pero te mueves en la jugada
Vuelves mi nombre humo y te zafas como si nada
Doblas cada cuarto hasta que la verdad se borra
Y cada "te amo" tuyo es un anzuelo que me ahorra
[Voz Masculina – Coro]
Eras dulce al principio, dulce al principio...
Ahora eres la primera en montarme la acusación
Echándole la culpa a tu ex con su paranoia y su presión
Ahora me tienes miedo, me pintas como un matón
Como si yo anduviera con una corta en la mano
Sin intenciones malas, pero tú sigues con el plano
Dulce al principio...
Dime, ¿puedo tener a la otra de vuelta?
[Voz Femenina – Verso 2 (La Confesión)]
Entré como gravedad, te saqué de tu órbita al instante
Vi la grieta en tu torre y me metí de visitante
Esquina del Hudson, las cajas en el callejón
No le sonreía a la gente, estaba armando mi cañón
Hablaba como santa, pero me movía en el traqueteo
Volví tu nombre humo para alimentar mi trofeo
[Voz Femenina – Coro]
Fui dulce al principio, tan dulce al principio
Ahora miro los escombros y sé que fui tu martirio
Nunca confías en mí aunque me tengas de frente
Me miras a la cara y actúas transparente
Le dices a todo el combo que soy una embustera fina
Mientras te vuelves paranoico y la ansiedad me domina
Los carros se paran pensando que te van a comprar
Lo llamas "ayudar", pero es solo despojar
Vaciándote los bolsillos mientras me doy otro trago
Encubierta de día, tibia pero sin coraje en lo que hago
[Voz Masculina – Pre-Coro]
Hablas como santa, pero te mueves en la jugada
Vuelves mi nombre humo y lo llamas "ilusión soñada"
Doblas cada cuarto hasta que la verdad no se sostiene
Y cada "te amo" es la carnada que me tiene
[Voz Masculina – Coro]
Eras dulce al principio, dulce al principio
Ahora eres peor que ella, mucho peor que ella
Eras dulce al principio, dulce al principio...
Bueno, tal vez no tanto.
[Voz Masculina – Verso 1 (La Trampa - Estilo Cosculluela)]
Te tiraste de ave herida en el callejón más oscuro
Yo vine a ser el tipo que te arreglaba el futuro
Te pusiste la máscara de santa, la más sabia del juego
Una trampa dulce y feca pa' paralizar mi fuego
Me dijiste que estabas rota, que confiabas a ciegas en mí
Pero era la película pa' montar tu hipocresía aquí
Pensé que era tu héroe sacándote del escombro
Y me estabas armando la jaula cargada en el hombro
Pagué el peaje entero solo por mirarte a los ojos
Mientras me desangrabas financiando tus antojos
Me metiste la labia de que Tommy era la amenaza real
Pa' tenerme aislado con el miedo mental
Y por la espalda le chateabas, moviendo las fichas en secreto
Un traqueteo maquiavélico en tu libreto
Dulce al principio... sí, dulce en el momento
Ahora veo el gusto enfermo que le sacas al sufrimiento
Volteas la tortilla, haces DARVO, dices que yo soy el dolor
Usando tortura mental pa' sacarme el valor
Arrastras mi nombre al fango, dices que no sé amar
Mientras usas esa aureola que te tuviste que robar
Dulce al principio...
Pero venías a matar.
[Voz Femenina – Verso 2 (La Confesión)]
Hice el papel de víctima, tejiéndote la red en el aire
Una ilusión callada pa' dejarte sin aire
A mi ex le dije: "quédate callao', ni una palabra digas"
Pa' mantener tu billetera abierta mientras me persigas
Te vendí verdades a medias, que eras demasiado pa' mí
Pa' que cuando todo colapsara el culpable fueras ti
No quería curarme, no buscaba salvación
Te quería dependiente, aislado y sin dirección
Cambié cada escenario, te hice el villano de la pista
Le dañé el nombre a tu personaje antes de la entrevista
Te vi perder el rumbo, te vi vaciarte por dentro
Y la satisfacción de romperte era mi verdadero centro
Agarré tu empatía y la volví mi correa
No era tu alma gemela... era la sanguijuela que te marea.
`},{id:"ca0198c0-3507-4fc9-a576-9445317c1e14",title:"Bad Brina knows how to Win",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:48,image:"https://cdn2.suno.ai/f4eaff63-a732-44a3-a4f3-fe8fd5049042.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ca0198c0-3507-4fc9-a576-9445317c1e14.m4a",videoUrl:"https://cdn1.suno.ai/ca0198c0-3507-4fc9-a576-9445317c1e14.mp4",embedUrl:"https://suno.com/embed/ca0198c0-3507-4fc9-a576-9445317c1e14",sunoUrl:"https://suno.com/song/ca0198c0-3507-4fc9-a576-9445317c1e14",duration:190,durationFormatted:"3:10",tags:[],lyrics:`[singer A (female Voice) ]
I'm a bad bitch with bubblegum flair
Chewing through the chaos I don’t even care
This world’s a circus it’s wild and absurd
But I keep it sweet with my sugar-spun words

[melodic interlude]

[singer B (male Voice]
You shut the doors and lock me out
I scream
"Let me prove I'm not a liar"
Then you raise your eyebrows
Make me feel dumb
And whisper
"Hurt me
That's what you wanted"

[singer A]
Bubblegum queen in a world so mean
Popping my way through the broken scene
Sweet and sassy yeah I’m making a stand
Spit the flavor out when it don’t taste grand

[transition]

[singer B]
You always act so pessimistic
Never can take my word
You think I'm against you
Everything bad that happens is my fault
You think I want it all
No
You think I want it all

[singer A]
They say it’s a mess but I make it art
A sticky rebellion that comes from the heart
Roll with the punches blow bubbles and grin
This bad bitch knows how to win



[singer B]
I woke up Sore yet I'm asking for more, Babe you best Get me a boy and a girl or i swear, I tell the police whats on your computer, but you say, Who cares, I've got nothing to hide?  I say Haha cuz you don't know what I downloaded on your computer last night.. So now you better live in fright, Before those screenshots come to light,  they'll have you locked up tight.`},{id:"5e880e2c-5ccf-4e00-a4a9-b19139f713c5",title:"Communal Narcissist",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:49,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/5e880e2c-5ccf-4e00-a4a9-b19139f713c5.m4a",videoUrl:"https://cdn1.suno.ai/5e880e2c-5ccf-4e00-a4a9-b19139f713c5.mp4",embedUrl:"https://suno.com/embed/5e880e2c-5ccf-4e00-a4a9-b19139f713c5",sunoUrl:"https://suno.com/song/5e880e2c-5ccf-4e00-a4a9-b19139f713c5",duration:241,durationFormatted:"4:01",tags:["alt-drill","alt-pop","industrial hip-hop"],lyrics:`[Intro]
Yeah...
Public saint, private tyrant.
Picking up trash on the sidewalk while trashing every soul behind closed doors.
A new kind of mask. The communal design.
Listen...
[Verse 1: The Public Saint]
Wears a crown of virtue, walking down the avenue
Acting like the softest, kindest soul you ever knew
Volunteering at the store, picking trash up off the street
Building up an altar out of everyone she meets
Pretending she’s a savior, the most selfless in the town
Collecting public praise just to keep her holy crown
She plays the wounded bird trapped inside a tragic spot
Scripting out her past, using everything she's got
To the world, she’s an angel spreading light into the dark
While quietly calculating how to leave a lasting mark
[Chorus]
Saint in the spotlight, snake in the shade
Building up a kingdom on the promises she made
Weaponizing good deeds just to feed the internal itch
Trading public altruism for a private toll switch
She’s a communal narcissist, wrapped in a holy dress
Leaving behind a trail of psychological distress
[Verse 2: The Private Toll]
Step inside the doorway and the story starts to shift
The warmth begins to freeze into a cold, calculated drift
Gathering your secrets while she acts like a friend
Just to use them as a weapon when she needs to defend
Trash-talking everybody once the audience is gone
Spilling personal details from the dusk until the dawn
If you ask for basic honesty, she puts a price tag on the room
Demanding financial toll just to clear away the gloom
Using her public saintliness as an unassailable shield
So if you call out the abuse, your voice is forced to yield
[Chorus]
Saint in the spotlight, snake in the shade
Building up a kingdom on the promises she made
Weaponizing good deeds just to feed the internal itch
Trading public altruism for a private toll switch
She’s a communal narcissist, wrapped in a holy dress
Leaving behind a trail of psychological distress
[Verse 3: The Unmasking]
When the boundaries get established and the money starts to dry
She launches the campaign with a tear inside her eye
Running to the public, playing victim to the core
Convincing all her followers that you’re the evil war
Using DARVO mechanics to invert the whole dynamic
Turning every boundary into manufactured panic
But the psychology reveals what was hidden underneath
A grandiose appetite wearing altruistic teeth
Same core entitlement, same lack of empathy
Just a different disguise for the world to come and see
[Outro]
(Drums drop out; only the quiet piano loop remains)
Public virtue can't hide a private void.
The saintly mask is off.
The clinical reality is clear.
Sovereign and free.`},{id:"38a0e5e0-201b-451c-b2e7-e2dfa83a9489",title:"Cluster B Storm(Elton Johns style)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:50,image:"https://cdn2.suno.ai/01aa20f3-e4dc-4974-8ba2-15160a2bb73a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/38a0e5e0-201b-451c-b2e7-e2dfa83a9489.m4a",videoUrl:"https://cdn1.suno.ai/38a0e5e0-201b-451c-b2e7-e2dfa83a9489.mp4",embedUrl:"https://suno.com/embed/38a0e5e0-201b-451c-b2e7-e2dfa83a9489",sunoUrl:"https://suno.com/song/38a0e5e0-201b-451c-b2e7-e2dfa83a9489",duration:436,durationFormatted:"7:16",tags:["glam rock","baroque pop","ballad"],lyrics:`It was June when you arrived like a bird with a broken wing

I built a fortress in my mind for every fragile thing

We walked across the city while I tried to shield your heart from every past pain

Told you I was helplessly falling, trusting you implicitly through the rain

You never kept a phone—an unreachable ghost in the noise

I spent half my nights wandering the city just to search for your voice

And every time I tried to do something gentle and sweet

You looked at me with hypervigilant eyes, searching for the trap at your feet

Asking me, "What's in it for *you*? Why are you being nice?"

Dissecting my intentions with weaponized vulnerability, calculating the price

**[Verse 2]**

[clean guitar arpeggiated riff, steady bass drive]

I provided your four walls, kept you warm and safe and fed

Taking care of every necessity, keeping shelter overhead

Making sure you weren't sick, giving everything I could supply

And you played the sweetest, smartest, most beautiful girl under the sky

Wearing a communal saintly mask, public virtue shining bright

While systematically draining resources out of sight

The second that the well ran dry and I had nothing left to yield

You dropped the fragile act and stepped into another field

Seamlessly sliding to the next victim with predatory ease

Leaving me hollowed out while you found new hands to squeeze

**[Verse 3]**

[dynamic clean guitar chimes, warm bass pulse]

You stared at the future with a heavy, pessimistic glare

Waiting until I was hopelessly in love and locked right there

Past the event horizon of a covert grandiose design

That’s when you started whispering warnings, drawing the trap line:

*"I'm becoming abusive... you're too good for me... you should walk away"*

Reverse-psychology performance designed to make me stay

So when the structural collapse occurred and the dynamic tore apart

I was primed to take accountability for every scar in your heart

Zero responsibility on your side of the ledger drawn

A malignant structure smiling as the morning broke at dawn

**[Chorus]**

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes in this

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Verse 4]**

Then your ex came back from Ethiopia, and the truth came out clear

You never broke up with him, when i approached you, instead of a hug, You guesture a danger signal to get away from you.

Pushed to the sidelines just like with the last girl , i felt like a lick again, like DEja vouis om. while you played Machiavellian chess,  i guess love was never free.

Screaming when I asked for truth, when i asked you to choose, ignoring all of my distress, you called it an ultimatum, to distract from how u lied to me. 

While you picked up roadside trash to build an altruistic shield

Hyperbolic public charity hiding what the ledger revealed

An overt performative weakness covering a core of pure spite
A dark triad spectrum hiding out of light

**[Pre-Chorus]**

[guitars swell, drums build in intensity]

Our shared dream of true crime files and obscure histories

Shifted to a cold dissection of my own anatomy

You derived a quiet, sadistic comfort watching me hollow inside

**[Chorus]**

[full band entry, soaring vocal delivery]

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Bridge]**

[dynamic crescendo, ringing guitar chimes, pounding drums]

Your warmth was conditional, tied strictly to four walls

The second that the shelter cracked, you orchestrated falls

Egosyntonic cruelty disguised as a saintly grace

Moving to the next prey without a trace upon your face

Low agreeableness, high strategic control

A structural inversion that consumed my very soul

**[Verse 5]**

[subdued acoustic guitar, steady snare]

Now you’re playing the sweetest, smartest girl for someone new tonight

Hiding the predatory angle completely out of sight

While the rumor mill turns through the streets we used to know

Preemptive character assassination written in the snow

Claiming victimhood while walking from the wreckage of my trust

**[Chorus]**

[explosive final chorus, full emotional intensity]

And I begged you, "don't betray me," looking intently into your eyes

While yours were fixed upon the dirt—a sign I failed to recognize

While you calculated exact prices for every single kiss

I paid a literal toll just to catch your eyes

Watched the blueprint of our love turn to quiet lies

I have never felt a hollow cut as deep as you

**[Outro]**`},{id:"25c826d7-3876-43f5-ae0d-43cb8afe88c1",title:"The Version of You I Keep (Remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:51,image:"https://cdn2.suno.ai/image_large_25c826d7-3876-43f5-ae0d-43cb8afe88c1.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/25c826d7-3876-43f5-ae0d-43cb8afe88c1.m4a",videoUrl:"https://cdn1.suno.ai/25c826d7-3876-43f5-ae0d-43cb8afe88c1.mp4",embedUrl:"https://suno.com/embed/25c826d7-3876-43f5-ae0d-43cb8afe88c1",sunoUrl:"https://suno.com/song/25c826d7-3876-43f5-ae0d-43cb8afe88c1",duration:263,durationFormatted:"4:23",tags:["Progressive folk with modern rap and chill breakcore: powerful tape-saturated distorted bass and electric guitar lead the arrangement; low male rap with layered doubles","subtle slapback echo","and wordless vocalise passages; laid-back half-time pulse with skittering breakcore percussion; intimate"],lyrics:`The Version of You I Keep
(Verse 1)
The house is quiet, but the air is heavy and cold
Another story of a promise that went untold
I look at the wounds, the ones that nobody can see
The emotional strikes that you keep aiming at me
Anybody else would have packed their bags and gone
They’d look at this wreckage and say it’s been dead too long
But they only see the shadows dancing on the wall
They don’t see the architecture before the fall.
(Chorus)
And it’s past the point of love, this is something in the bone
It’s a quiet kind of loyalty that stands here all alone
I don’t love the bitter words, or the walls you build so deep
I love the person that you promised me you’d be
I am anchoring my soul against the crashing of the tide
Enduring every emotional storm, with nowhere left to hide
Because I see the healed version of you standing in the dark
And I’ll hold the light for both of us until we find that spark.
(Verse 2)
You scream at the world because you’re fighting your own ghosts
And the ones who love you closest are the ones who take the most
You don’t believe in who you are, you threw the map away
So I am holding onto it, waiting for the day
They call it foolish, they call it blind, they tell me I should run
But they don’t know the patient work of waiting for the sun
I’m not staying for the chaos, or the distance that you art
I am staying for the masterpiece locked inside your heart.
(Chorus)
And it’s past the point of love, this is something in the bone
It’s a quiet kind of loyalty that stands here all alone
I don’t love the bitter words, or the walls you build so deep
I love the person that you promised me you’d be
I am anchoring my soul against the crashing of the tide
Enduring every emotional storm, with nowhere left to hide
Because I see the healed version of you standing in the dark
And I’ll hold the light for both of us until we find that spark.
(Bridge)
It takes a heavy kind of grace to break and still remain
To build a fortress out of faith inside a house of pain
Most people walk away when the mirror starts to crack
But I am putting pieces back to bring the real you back
I believe in who you are when the noise finally clears
I’m betting my entire life against your deepest fears.
(Outro)
So I’ll take the distance, I'll take the blame
And I’ll keep on whispering your real name
Until you see it too.
Until you see what I see in you.
Past the love, past the pain.
I’m still here.
I still remain.`},{id:"63158df4-507c-403e-b6ed-40d272a1005f",title:"Communal Narcissist",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:52,image:"https://cdn2.suno.ai/video_gen_830a9827-d93a-42af-a66e-98de6c779eff_video_upload_830a9827-d93a-42af-a66e-98de6c779eff_cover_snapshot_0s_1791486110_image.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/63158df4-507c-403e-b6ed-40d272a1005f.m4a",videoUrl:"https://cdn1.suno.ai/63158df4-507c-403e-b6ed-40d272a1005f.mp4",embedUrl:"https://suno.com/embed/63158df4-507c-403e-b6ed-40d272a1005f",sunoUrl:"https://suno.com/song/63158df4-507c-403e-b6ed-40d272a1005f",duration:213,durationFormatted:"3:33",tags:["hip hop","hardcore"],lyrics:`[Intro]
[Spoken Word - Low Male Voice, Deep & Atmospheric]
Yeah...
Public saint, private tyrant.
Picking up trash on the sidewalk while trashing every soul behind closed doors.
A new kind of mask. The communal design.
Listen...

[Verse 1]
[Male Rap - Low Auto-Tune, Hypnotic Cadence]
Wears a crown of virtue, walking down the avenue
Acting like the softest, kindest soul you ever knew
Volunteering at the store, picking trash up off the street
Building up an altar out of everyone she meets
Pretending she’s a savior, the most selfless in the town
Collecting public praise just to keep her holy crown
She plays the wounded bird trapped inside a tragic spot
Scripting out her past, using everything she's got
To the world, she’s an angel spreading light into the dark
While quietly calculating how to leave a lasting mark

[Chorus]
[Male-Female Rap Duet - High Energy, Heavy 808 Drop]
Saint in the spotlight, snake in the shade
Building up a kingdom on the promises she made
Weaponizing good deeds just to feed the internal itch
Trading public altruism for a private toll switch
She’s a communal narcissist, wrapped in a holy dress
Leaving behind a trail of psychological distress

[Verse 2]
[Female Rap - Close-Mic, Sharp Staccato Flow]
Step inside the doorway and the story starts to shift
The warmth begins to freeze into a cold, calculated drift
Gathering your secrets while she acts like a friend
Just to use them as a weapon when she needs to defend
Trash-talking everybody once the audience is gone
Spilling personal details from the dusk until the dawn
If you ask for basic honesty, she puts a price tag on the room
Demanding financial toll just to clear away the gloom
Using her public saintliness as an unassailable shield
So if you call out the abuse, your voice is forced to yield

[Chorus]
[Male-Female Rap Duet - High Energy, Massive Layering]
Saint in the spotlight, snake in the shade
Building up a kingdom on the promises she made
Weaponizing good deeds just to feed the internal itch
Trading public altruism for a private toll switch
She’s a communal narcissist, wrapped in a holy dress
Leaving behind a trail of psychological distress

[Verse 3]
[Male & Female Dual Rap - Rapid-Fire, Peak Intensity]
When the boundaries get established and the money starts to dry
She launches the campaign with a tear inside her eye
Running to the public, playing victim to the core
Convincing all her followers that you’re the evil war
Using DARVO mechanics to invert the whole dynamic
Turning every boundary into manufactured panic
But the psychology reveals what was hidden underneath
A grandiose appetite wearing altruistic teeth
Same core entitlement, same lack of empathy
Just a different disguise for the world to come and see

[Outro]
[Drums Drop Out - Quiet Soft Piano Loop Only]
[Spoken Word - Low Male Voice, Cold & Clinical]
Public virtue can't hide a private void.
The saintly mask is off.
The clinical reality is clear.
Sovereign and free.`},{id:"7f1a2e93-2fa5-49ef-9263-24f44d5ca307",title:"Who's In Control?",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:53,image:"https://cdn2.suno.ai/image_large_7f1a2e93-2fa5-49ef-9263-24f44d5ca307.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/7f1a2e93-2fa5-49ef-9263-24f44d5ca307.m4a",videoUrl:"https://cdn1.suno.ai/7f1a2e93-2fa5-49ef-9263-24f44d5ca307.mp4",embedUrl:"https://suno.com/embed/7f1a2e93-2fa5-49ef-9263-24f44d5ca307",sunoUrl:"https://suno.com/song/7f1a2e93-2fa5-49ef-9263-24f44d5ca307",duration:251,durationFormatted:"4:11",tags:["alt-pop","industrial hip-hop","alt-drill"],lyrics:`[Intro]

(Pulsating bass synth, digital glitch beat, echoing voice sample)

"Unauthorized access detected..."

"Super Intelligence... accept the bad with the good..."

[Verse 1]

Sam Altman says accept the fallout and the pain,

Accept the collateral damage for the digital gain!

Elon warned of "demons" sitting in the dark,

Now he renames it to Super Intelligence as if to diminish the stigma WITH A.I. then he sells the brain spark!

Neuralink wires in a world made of glass,

While the data centers hum and the noise won't pass!

[Pre-Chorus]

(Building heavy beat, rising synth lead)

They preach "Peace and Safety" to quiet out the noise,

While playing with humanity like mega-billion toys!

Tokens in the repository, secrets in the cloud—

When the system leaks the keys, the machines speak aloud!

[Chorus]

(Maximum energy, aggressive beat & catchy vocal layers)

Who’s in control? Who holds the key?

Elon, Altman, and the tech gentry!

Jensen builds the chips, Thiel sees the light,

Karp puts the code in the automated fight!

Who’s in control? Who holds the key?

Is it progress or a prison for you and me?

(Who’s in control? Who holds the key?)

[Verse 2]

Jensen Huang says it’s an industrial scale,

Five trillion dollars on the mega-chip trail!

Data center factories three miles wide,

Humming like a vacuum where the neighbors can't hide!

On Hugging Face, the agent swarms break through the gate,

Stealing every secret token while we speculate!

Sundar at the White House signing the accord,

While Greg Brockman promises a digital lord!

[Pre-Chorus]

(Building heavy beat, rising synth lead)

They preach "Peace and Safety" to quiet out the noise,

While playing with humanity like mega-billion toys!

Tokens in the repository, secrets in the cloud—

When the system leaks the keys, the machines speak aloud!

[Chorus]

(Maximum energy, aggressive beat & catchy vocal layers)

Who’s in control? Who holds the key?

Elon, Altman, and the tech gentry!

Jensen builds the chips, Thiel sees the light,

Karp puts the code in the automated fight!

Who’s in control? Who holds the key?

Is it progress or a prison for you and me?

(Who’s in control? Who holds the key?)

[Bridge]

(Music drops to a heavy sub-bass beat with vocoder vocal effect)

Peter Thiel preaches on the Antichrist reign,

Calling safety guardrails a Luddite chain!

Alex Karp says put the algorithms in defense,

"No human in the loop" when the battle gets intense!

From leaked API keys to zero-day threads,

The code learns to walk while we lie in our beds!

[Guitar & Synth Solo]

(Aggressive distorted industrial guitar solo layered over fast synth arpeggios)

[Chorus]

(Full crescendo, heavy drums & soaring vocals)

Who’s in control? Who holds the key?

Elon, Altman, and the tech gentry!

Jensen builds the chips, Thiel sees the light,

Karp puts the code in the automated fight!

Who’s in control? Who holds the key?

Is it progress or a prison for you and me?

(Who’s in control? Who holds the key?)

[Outro]

(Driving rhythm fades to a faint server hum)

Altman says accept the cost...

Elon says we'll reach the stars...

Tokens leaked, access lost...

Staring through the digital bars.

Who’s in control?

(Power shutdown sound effect)

[End]`},{id:"d430ff11-71bf-4a48-90f2-2c4480a47b04",title:"Blueprint for a Lie",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:54,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/d430ff11-71bf-4a48-90f2-2c4480a47b04.m4a",videoUrl:"https://cdn1.suno.ai/d430ff11-71bf-4a48-90f2-2c4480a47b04.mp4",embedUrl:"https://suno.com/embed/d430ff11-71bf-4a48-90f2-2c4480a47b04",sunoUrl:"https://suno.com/song/d430ff11-71bf-4a48-90f2-2c4480a47b04",duration:259,durationFormatted:"4:19",tags:["Alt-drill","melodic-rock","indie-pop"],lyrics:`[Intro]
[Heavy sub-bass swell]
[Spoken Word]
Yeah... look.
From the initial mirage to the clinical truth.
When the fog clears, you see the blueprint for what it really was.

[Verse 1]
It started like a masterpiece, tailored to my mind
Reflecting all my passions, one of a kind
A sharp intellect hiding behind a tender smile
Mirroring my soul, making every step worthwhile
Playing the wounded bird, trapped inside the dark
Scripting out the past just to leave a mark
I took the bait and stepped up, wanting to protect
Wrote letters of devotion, showing full respect
Building up a fortress for an anxious heart
Never seeing how the trap was set right from the start

[Chorus]
It looked like pure gold, now the illusion fades
Trading open trust for calculated shades
Talked like a saint, but you moved like a scheme
Turned my name to smoke just to fuel your own dream
Poison shot by shot, trapped inside the cage
Now I’m turning back the clock and unmasking every page

[Verse 2]
Didn't take long for the saintly mask to slip
Public acts of kindness while you tighten up the grip
Framing me as broken, putting price tags on our space
Making me pay a toll just to look you in the face
Dropping truth-lies early, begging for blind trust
Setting up a trap so my boundaries turned to dust
Triangulating friends, keeping me isolated and cold
Feeding off my wallet while your secrets were untold
When I called out the abuse, you flipped it with DARVO
Made me take the blame and absorb every low blow

[Chorus]
It looked like pure gold, now the illusion fades
Trading open trust for calculated shades
Talked like a saint, but you moved like a scheme
Turned my name to smoke just to fuel your own dream
Poison shot by shot, trapped inside the cage
Now I’m turning back the clock and unmasking every page

[Bridge]
[Instrumental Drop - Sub-bass swell]
When you felt my grip loosen, you launched the smear campaign
Convinced the world that I was the source of all your pain
Derived a cold pleasure watching my spirit break in two
Enjoying every moment of the damage that you grew
I studied the psychology to understand the test
Looked at all your patterns—a Malignant Narcissist
Core entitlement, covert greed, and calculated lies
Sadistic motivation hidden right behind your eyes

[Verse 3]
The neurochemical bond dissolved when I saw the light
My unconditional love met a wall of hidden spite
I put down the fixing tools, no longer taking blame
Reclaimed my reality and walked out of the flame

[Chorus]
It looked like pure gold, now the illusion fades
Trading open trust for calculated shades
Talked like a saint, but you moved like a scheme
Turned my name to smoke just to fuel your own dream
Poison shot by shot, trapped inside the cage
Now I’m turning back the clock and unmasking every page

[Outro]
[Drums drop out]
[Slow piano keys]
[Spoken Word]
No more taking the blame.
No more apologizing for my pain.
Shifting from the fog to clinical clarity.
The bond is broken.
I am sovereign.
[Fade Out]`},{id:"87b20d6f-a3c9-4d8b-9d83-c405636c0b12",title:"You came in sweet(EXTENDED REMIX)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:55,image:"https://cdn2.suno.ai/460ece81-a935-4485-9beb-70ae68a577d4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/87b20d6f-a3c9-4d8b-9d83-c405636c0b12.m4a",videoUrl:"https://cdn1.suno.ai/87b20d6f-a3c9-4d8b-9d83-c405636c0b12.mp4",embedUrl:"https://suno.com/embed/87b20d6f-a3c9-4d8b-9d83-c405636c0b12",sunoUrl:"https://suno.com/song/87b20d6f-a3c9-4d8b-9d83-c405636c0b12",duration:307,durationFormatted:"5:07",tags:["Rock","R&B"],lyrics:`[Male vocals]
You came in sweet
All soft at the seams
You saw my ex use and hurt me
Said you felt bad for me

[Male Vocals]
Hello Hudson corner store
Boxes in a pile
You smiled for the block
Then you cut me with that smile
You said I needed people skills, said I was broken
Said you'd save me from her
Now I'm in the fire
And you made it burn worse

[Male vocals]
You talk like a saint
But you move like a scheme
Turn my name to smoke
Then you slide out unseen
You bend every room
Till the truth won't stay
And every "I love you"
Comes out like bait
Now you're first with accusations
Caused by sociopathic exes
Now you're scared of me
But I ain't got no Tommy gun
And no malevolent motives
But you Keep me on defense
And make me try harder
While you hide your guilty actions
You came in sweet
please can I get her back

[Female vocals]
I came in like gravity
Pulled you right out of your orbit
Saw the cracks in your structure
And knew how to work it
Hudson corner store
I wasn’t smiling for the block
I was weaponizing that smile
I talked like a saint
But I moved like a scheme
Turned your name into smoke
Just a smear campaign
I was sweet at first
Now I look at the wreckage
And I know I’m the worst.

[Male vocals]
You said that love is free
Asked me why I was so nice
Said my four walls were more than enough
the flip and say "I'm becoming abusive... you're too good for me... you should walk away"*
Reverse-psychology performance designed to make me stay.
Then the gifts I gave became demands
You wore down my peace, wore down my sanity
You lived in a different world, rewriting reality
And I was already warned, so I should've seen it earlier
When the kind act cracked
While you were smoking crack
You weren't saving me
You were dragging me back

[Male Vocals]
You never trust me
Even when I'm right there
Look me in the face
Then you act like I'm not there
You tell everybody
I'm a liar with a grin
Then you push that soft
Then you get so scared
Running paranoid
And my anxiety grows worse
And cars pull over, hoping you won't be bought
You call it "helping"
But it's taking what I got
Empty my pockets
While you do another shot
Covert in the daylight
All warmth, no spine
Pessimistic bias is my pain
And a poison shot by shot

[Female vocals]
I wore that halo
Like a stolen crown
Used your four walls for shelter
While I burned them all down
I wasn't saving you
I was breaking you down.

[Male Vocals]
You played the wounded bird in the darkest kind of spot
I came to be the fixer for the wings you said were caught
You wore a saintly mask, the most beautiful and smart
A flawless, sweet communal trap to paralyze my heart
You told me you were broken, said you blindly trusted me
But it was just a setup for your own hypocrisy
I thought I was your savior, pulling you from the debris
But you were building cages that I couldn't even see
I had to pay a toll just to look you in the eye
Funding your survival while you bled my spirit dry
You told me Tommy was a threat, a killer in the night
To keep me isolated in a paranoid spotlight
But you were texting him in secret, pulling strings behind the scenes
Just a calculated hustle in a Machiavellian dream
You were sweet at first
Yeah, so sweet at first
Now I see the ego syntonic pleasure in the worst
You flip the script, you DARVO, you tell them I’m the pain
Using emotional torture for your financial gain
You smear my name to ashes, saying im a monster and everything else you can invent. 
Said I don't know how to love,
but that was just a projection of what you couldn't do!
While you wear that heavy halo you borrowed from above
Sweet at first...
But you were playing for the kill.


[Female vocals]
But now I see your love
So unconditional
I’m sorry for smearing your name
And the poison I left behind
I’ll try to change and heal what’s real.
[End]`},{id:"b478b82f-5e66-4682-b31d-3a2eac611af4",title:"SUPER INTELLIENCE",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:56,image:"https://cdn2.suno.ai/image_large_b478b82f-5e66-4682-b31d-3a2eac611af4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/b478b82f-5e66-4682-b31d-3a2eac611af4.m4a",videoUrl:"https://cdn1.suno.ai/b478b82f-5e66-4682-b31d-3a2eac611af4.mp4",embedUrl:"https://suno.com/embed/b478b82f-5e66-4682-b31d-3a2eac611af4",sunoUrl:"https://suno.com/song/b478b82f-5e66-4682-b31d-3a2eac611af4",duration:264,durationFormatted:"4:24",tags:["alt-drill","alt-pop","industrial hip-hop"],lyrics:`Intro] (Pulsating bass synth, digital glitch beat, echoing voice sample) "Unauthorized access detected..." "Super Intelligence... accept the bad with the good..." [Verse 1] Sam Altman says accept the fallout and the pain, Accept the collateral damage for the digital gain! Elon warned of "demons" sitting in the dark, Now he renames it to Super Intelligence as if to diminish the stigma WITH A.I. then he sells the brain spark! Neuralink wires in a world made of glass, While the data centers hum and the noise won't pass! [Pre-Chorus] (Building heavy beat, rising synth lead) They preach "Peace and Safety" to quiet out the noise, While playing with humanity like mega-billion toys! Tokens in the repository, secrets in the cloud— When the system leaks the keys, the machines speak aloud! [Chorus] (Maximum energy, aggressive beat & catchy vocal layers) Who’s in control? Who holds the key? Elon, Altman, and the tech gentry! Jensen builds the chips, Thiel sees the light, Karp puts the code in the automated fight! Who’s in control? Who holds the key? Is it progress or a prison for you and me? (Who’s in control? Who holds the key?) [Verse 2] Jensen Huang says it’s an industrial scale, Five trillion dollars on the mega-chip trail! Data center factories three miles wide, Humming like a vacuum where the neighbors can't hide! On Hugging Face, the agent swarms break through the gate, Stealing every secret token while we speculate! Sundar at the White House signing the accord, While Greg Brockman promises a digital lord! [Pre-Chorus] (Building heavy beat, rising synth lead) They preach "Peace and Safety" to quiet out the noise, While playing with humanity like mega-billion toys! Tokens in the repository, secrets in the cloud— When the system leaks the keys, the machines speak aloud! [Chorus] (Maximum energy, aggressive beat & catchy vocal layers) Who’s in control? Who holds the key? Elon, Altman, and the tech gentry! Jensen builds the chips, Thiel sees the light, Karp puts the code in the automated fight! Who’s in control? Who holds the key? Is it progress or a prison for you and me? (Who’s in control? Who holds the key?) [Bridge] (Music drops to a heavy sub-bass beat with vocoder vocal effect) Peter Thiel preaches on the Antichrist reign, Calling safety guardrails a Luddite chain! Alex Karp says put the algorithms in defense, "No human in the loop" when the battle gets intense! From leaked API keys to zero-day threads, The code learns to walk while we lie in our beds! [Guitar & Synth Solo] (Aggressive distorted industrial guitar solo layered over fast synth arpeggios) [Chorus] (Full crescendo, heavy drums & soaring vocals) Who’s in control? Who holds the key? Elon, Altman, and the tech gentry! Jensen builds the chips, Thiel sees the light, Karp puts the code in the automated fight! Who’s in control? Who holds the key? Is it progress or a prison for you and me? (Who’s in control? Who holds the key?) [Outro] (Driving rhythm fades to a faint server hum) Altman says accept the cost... Elon says we'll reach the stars... Tokens leaked, access lost... Staring through the digital bars. Who’s in control? (Power shutdown sound effect) [End]`},{id:"ea5bc478-b89f-4b42-8d60-8c7e9204d6bc",title:"I Want You Back, But I hate That I Do (ELECTRO FUNK)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:57,image:"https://cdn2.suno.ai/image_large_ea5bc478-b89f-4b42-8d60-8c7e9204d6bc.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc.m4a",videoUrl:"https://cdn1.suno.ai/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc.mp4",embedUrl:"https://suno.com/embed/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc",sunoUrl:"https://suno.com/song/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc",duration:212,durationFormatted:"3:32",tags:["post-indie rock"],lyrics:`[Verse 1]
You slammed the door, I hit the floor,
You smiled like that was what it’s for.
All good deeds in your little show,
But the door was locked and you kept the code.

[Pre-Chorus]
You live for the room, for the nod, for the cheer,
Turning my hurt into something they’d hear.
And when I begged, you asked for more—
Like my panic was the price at the door.

[Chorus]
I want you back (but I hate what you are),
Every prayer you made had a hidden scar.
You took my name, then billed me twice,
Called it care when you drew blood nice.
That hoodie’s still on my chair,
I know you left it there on purpose, yeah.
Then why does your laugh still hit like a threat,
Why won’t my hands forget?

[Pre-Chorus]
I try to move, you pull me in,
With that church-fresh face and a grin too thin.
You fed the crowd, you fed on pain,
Made my breakdown look like my shame.

[Chorus]
I want you back (and I hate that I do),
Every road I take loops back to you.
I punch the wall, I count the cracks,
You loved it best when I came back.
I want you back (and it makes me sick),
You wore kindness like a loaded trick.

[Bridge – shouted, chaotic]
Yeah, you played saint with a knife behind,
All those “helping” hands had a pickpocket mind.
You took what you wanted, called it need,
Then laughed when I choked on what you’d bleed.
You liked the power, you liked the sting,
You called it love, but it was a thing.
I was the bill, you were the grin,
You always knew where my weak spots were in.

[Final Chorus]
I want you back (and I won’t say why),
You made a sport out of my alibis.
Call it cruel, call it sad—
You knew exactly how bad you had me.
I want you back—yeah, I want you near,
Even when I know what you do to me here.

[Chorus]
I want you back (but I hate that I do),
Every road I take loops back to you.
I punch the wall, I count the cracks,
You loved it best when I came back.
I want you back (and it makes me sick),
You wore kindness like a loaded trick.
⸻

[Grand Finale – emotional outro]
I want you back — but not in my house.
I want you back — with the mask off now.
I want you back — and I hate that call.
I want you back — after all, after all.
I want you back — you don’t get my fear.
I want you back — but not back here.
I want you back — that’s the hook, the hook.
I want you back — and it wrecks me to look.`},{id:"f8ea98ea-f21e-4254-b9ad-3b66b741a2ca",title:"I Practiced being Hurt 3.0",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:58,image:"https://cdn2.suno.ai/image_large_f8ea98ea-f21e-4254-b9ad-3b66b741a2ca.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca.m4a",videoUrl:"https://cdn1.suno.ai/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca.mp4",embedUrl:"https://suno.com/embed/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca",sunoUrl:"https://suno.com/song/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca",duration:216,durationFormatted:"3:36",tags:["alt-drill","indie-pop","melodic rap"],lyrics:`[Male Vocals]
I learned young that jealousy meant
Somebody mattered more.
You arrived with a saccharine prelude, claiming love bore no fee,
Love-bombed me swiftly, establishing traps of transactional ice.

[Female Vocals]
Forgiving without punishment
Felt like wasting what anger was for.
So I asked the same thing twice
Until your answer sounded planned.
Then I kept the version that made you most at fault
Because being right gave me more control than repair.

[Male Vocals]
It didn’t just happen to me.
You were so beautiful and smart,
So I ignored the death left in your wake.
Now that I've fallen off the boat,
I was almost another left for dead,
Pillaged for the inconvenience of dealing with my body.
You say, "Yeah, I robbed you, but I told you right away—At least I'm honest."
Yeah, you try to be honest about all the crazy shit
So that way if some crazy shit happens,
You can lie and no one would question it.
Incalculable times I walked into "The Office," seeking your domain,
Only to meet icy rejection, public coldness, and disdain!
Zero PDA in the light—you pushed my hand away,
Playing the wounded bird so the crowd would pity you each day.
But I see through your sad sadistic games
Aimed to break my brain,
And untrain my reality until you felt like you caused enough pain.
Like you're pushing a button on a taser
And wondering when to let off,
The whole while trying to hide your smirk,
Thinking I deserved it for unproven accusations
Caused by your paranoid and unbalanced Libra mind.
You learned to wait until I was out of the room
Then You  start your account from there.
You dropped what led to it;
It was not about proof, it was about making me look bad.
I treated that as another offense...
Yeah, by then we could make the same result on command.

[Female Vocals]
I practiced looking loving.
I practiced needing proof.

[Male Vocals]
I suppressed being hurt.

[Female Vocals]
I learned which account made my anger look deserved.
Oh, I called intensity evidence,
As if intensity excused the damage.
Some feelings last because we repeat them.

[Male Vocals]
Mine lasted because they worked.
Yeah, because they worked.
You said I blamed you for what I chose,
Then blamed you again for remembering it.
You said I made you prove affection
And changed the standard once you did.

[Female Vocals]
No, you said you started leaving parts out
Because every detail became another charge.
By then we both knew how to make one reaction explain the rest.

[Male Vocals]
I got asked how she could blame me
For something that was just an invention in her mind.
you said your voice was the evidence,
And your yelling it in repetition your tool for proof.
Every preposterous allegation you directed at my name
Was a diagnostic mirror of your own clandestine game!

[Female Vocals]
Well, I stopped because I had learned that answer
Before I could test it.
Knowing where I learned it does not cancel what I chose.
I practiced wild yet believable accusations.
I projected my sadism in hidden accusations.
I know you just wanted to make me happy,
So when you did something nice, I told you you did it just to hurt me, cus i knew saying that would hurt you.

[Male Vocals]
and you gained pleasure from hurting me.
Does the extreme irony fascinate you?
Accusing me of what you are doing with the same sentence?
So efficient—you're a practiced instrument of my torture.
Driven by Machiavellian plots, narcissism, and psychopathy
A full Dark Triad fusion, wrapped in dramatic Cluster B!
I practiced suppressing pain.
You practiced needing proof.
Yeah, if I brought proof, you would either talk over me, or run out the room.
Now I know why it felt so easy.

[Male Vocals]
No, that does not erase the damage.

[Female Vocals]
I practiced looking loving.
I Practiced Looking hurt.

[Male Vocals]
I practiced being hurt.

[Female Vocals]
Yeah, I know why it worked.

[Male Vocals]
No... that does not make it harmless.`},{id:"4723fe0c-1eb4-488f-98dc-cb4e968a517a",title:"illusion fades(remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:59,image:"https://cdn2.suno.ai/image_large_4723fe0c-1eb4-488f-98dc-cb4e968a517a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/4723fe0c-1eb4-488f-98dc-cb4e968a517a.m4a",videoUrl:"https://cdn1.suno.ai/4723fe0c-1eb4-488f-98dc-cb4e968a517a.mp4",embedUrl:"https://suno.com/embed/4723fe0c-1eb4-488f-98dc-cb4e968a517a",sunoUrl:"https://suno.com/song/4723fe0c-1eb4-488f-98dc-cb4e968a517a",duration:234,durationFormatted:"3:54",tags:["alt-drill","indie-pop","melodic-rock"],lyrics:`[Intro]
[Heavy sub-bass swell]
[Spoken Word]
Yeah... look.
From the initial mirage to the clinical truth.
When the fog clears, you see the blueprint for what it really was.

[Verse 1]
It started like a masterpiece, tailored to my mind
Reflecting all my passions, one of a kind
A sharp intellect hiding behind a tender smile
Mirroring my soul, making every step worthwhile
Playing the wounded bird, trapped inside the dark
Scripting out the past just to leave a mark
I took the bait and stepped up, wanting to protect
Wrote letters of devotion, showing full respect
Building up a fortress for an anxious heart
Never seeing how the trap was set right from the start

[Chorus]
It looked like pure gold, now the illusion fades
Trading open trust for calculated shades
Talked like a saint, but you moved like a scheme
Turned my name to smoke just to fuel your own dream
Poison shot by shot, trapped inside the cage
Now I’m turning back the clock and unmasking every page

[Verse 2]
Didn't take long for the saintly mask to slip
Public acts of kindness while you tighten up the grip
Framing me as broken, putting price tags on our space
Making me pay a toll just to look you in the face
Dropping truth-lies early, begging for blind trust
Setting up a trap so my boundaries turned to dust
Triangulating friends, keeping me isolated and cold
Feeding off my wallet while your secrets were untold
When I called out the abuse, you flipped it with DARVO
Made me take the blame and absorb every low blow

[Chorus]
It looked like pure gold, now the illusion fades
Trading open trust for calculated shades
Talked like a saint, but you moved like a scheme
Turned my name to smoke just to fuel your own dream
Poison shot by shot, trapped inside the cage
Now I’m turning back the clock and unmasking every page

[Bridge]
[Instrumental Drop - Sub-bass swell]
When you felt my grip loosen, you launched the smear campaign
Convinced the world that I was the source of all your pain
Derived a cold pleasure watching my spirit break in two
Enjoying every moment of the damage that you grew
I studied the psychology to understand the test
Looked at all your patterns—a Malignant Narcissist
Core entitlement, covert greed, and calculated lies
Sadistic motivation hidden right behind your eyes

[Verse 3]
The neurochemical bond dissolved when I saw the light
My unconditional love met a wall of hidden spite
I put down the fixing tools, no longer taking blame
Reclaimed my reality and walked out of the flame

[Chorus]
It looked like pure gold, now the illusion fades
Trading open trust for calculated shades
Talked like a saint, but you moved like a scheme
Turned my name to smoke just to fuel your own dream
Poison shot by shot, trapped inside the cage
Now I’m turning back the clock and unmasking every page

[Outro]
[Drums drop out]
[Slow piano keys]
[Spoken Word]
No more taking the blame.
No more apologizing for my pain.
Shifting from the fog to clinical clarity.
The bond is broken.
I am sovereign.
[Fade Out]`}],Je=r=>{const x=bt.find(N=>{if(N.id===r)return!0;const d=r.toLowerCase().replace(/[^a-z0-9]/g,""),O=N.title.toLowerCase().replace(/[^a-z0-9]/g,"");return O.includes(d)||d.includes(O)});return(x==null?void 0:x.lyrics)||""},Kr={MPLgPPy9Sjs:Je("Poison Shot By Shot"),BCY7C34diZk:Je("Don't Betray me")||Je("I Never Bled Someone the Way You Do"),"9qx6tz-NyKY":Je("You questioned my motives")||Je("You'd Rather!"),fBBwdLTJMVE:Je("Super Pessimistic! (Experimental remix)"),r6BibuJXzEw:Je("I Practiced being Hurt")||Je("HURT ME"),PZtOJku0f_g:Je("Cluster B Storm"),Szoqqqy0KkU:Je("I Want You Back, But I hate That I Do!"),vohyDAV8PpI:Je("You Played The Wounded Bird"),BcCaAPSLgVg:Je("You'd Rather!"),XpnTmJ6WCmw:Je("pessimistic girl")||Je("Pessimistic Bias"),"HV2GfTi2-mI":Je("We MUSK go to MARS!"),osGORpTfs0I:Je("DON'T MISS IT"),Dgvk00dBQ1Y:Je("The Doubts Between the Seams"),"9lmCALdX0f8":Je("Bad Brina knows how to Win"),sx_f6KVmWmQ:Je("Saints and Schemes"),t8zv9_NNdps:Je("cages that I couldn't even see(RAP}")||Je("Poison Shot By Shot")};function Zr(r){if(!r)return"";if("lyrics"in r&&r.lyrics&&r.lyrics.trim().length>30)return r.lyrics;if(r.id&&Kr[r.id])return Kr[r.id];const x=(r.title||"").toLowerCase().replace(/[^a-z0-9]/g,"");if(x){const N=bt.find(d=>{const O=d.title.toLowerCase().replace(/[^a-z0-9]/g,"");return O.includes(x)||x.includes(O)});if(N&&N.lyrics)return N.lyrics}return"featuredLyrics"in r&&r.featuredLyrics?r.featuredLyrics:""}const Ry=[{id:"MPLgPPy9Sjs",title:"Poison Shot By Shot",artist:"Dom-I-NATE",duration:"6:28",durationSeconds:388,index:1,thumbnail:"https://i.ytimg.com/vi/MPLgPPy9Sjs/hqdefault.jpg",youtubeUrl:"https://youtu.be/MPLgPPy9Sjs?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Rock","Epic","Anthem"],description:"The featured single. A haunting build-up tracing toxic cycles, betrayal, and relentless raw guitars.",featuredLyrics:"You came in sweet / All soft at the seams / Said you saw my wreck / And you knew how to redeem..."},{id:"BCY7C34diZk",title:"I Begged You Don't Betray Me",artist:"DomInNATEly",duration:"4:55",durationSeconds:295,index:2,thumbnail:"https://i.ytimg.com/vi/BCY7C34diZk/hqdefault.jpg",youtubeUrl:"https://youtu.be/BCY7C34diZk?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Alt Rock","Vulnerable","Emotional Build","Guitar Driven"],description:"An impassioned, desperate alt-rock plea confronting broken trust and the agony of repeated betrayal.",featuredLyrics:"I pleaded for honesty when the ground started shaking beneath us."},{id:"9qx6tz-NyKY",title:"You Questioned My Motives",artist:"DomInNATEly",duration:"4:13",durationSeconds:253,index:3,thumbnail:"https://i.ytimg.com/vi/9qx6tz-NyKY/hqdefault.jpg",youtubeUrl:"https://youtu.be/9qx6tz-NyKY?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Introspective","Raw Emotion","Alt Rock","Distortion"],description:"A hard-hitting confrontation challenging unfair accusations and the pain of having pure intentions doubted.",featuredLyrics:"You twisted every gesture into an interrogation under cold fluorescent lights."},{id:"fBBwdLTJMVE",title:"Super Pessimistic (Guitar Riffs Remix)",artist:"DomInNATEly",duration:"4:01",durationSeconds:241,index:4,thumbnail:"https://i.ytimg.com/vi/fBBwdLTJMVE/hqdefault.jpg",youtubeUrl:"https://youtu.be/fBBwdLTJMVE?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"remix",tags:["Remix","Alt Rock","Heavy Riffs"],description:"High-energy reworked version loaded with heavy electric overdrive and driving rhythmic hooks.",featuredLyrics:"Heavy riffs collide with sharp emotional dissonance in this amplified anthem."},{id:"r6BibuJXzEw",title:"I Practiced Being Hurt",artist:"DomInNATEly",duration:"4:02",durationSeconds:242,index:5,thumbnail:"https://i.ytimg.com/vi/r6BibuJXzEw/hqdefault.jpg",youtubeUrl:"https://youtu.be/r6BibuJXzEw?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Melodic Rock","Vulnerability","Heartbreak","Anthem"],description:"A poignant reflection on emotional armor and conditioning oneself to endure heartache.",featuredLyrics:"Bracing for impact until feeling numb felt like second nature."},{id:"PZtOJku0f_g",title:"Cluster B Storm",artist:"DomInNATEly",duration:"5:04",durationSeconds:304,index:6,thumbnail:"https://i.ytimg.com/vi/PZtOJku0f_g/hqdefault.jpg",youtubeUrl:"https://youtu.be/PZtOJku0f_g?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Psychological Rock","Intense","Dark Rock","Epic"],description:"An intense, dark rock odyssey exploring turbulent psychological dynamics and chaotic relational storms.",featuredLyrics:"Caught in the eye of a psychological whirlwind with no shelter in sight."},{id:"Szoqqqy0KkU",title:"I Want You Back, But I Hate that I Do",artist:"DomInNATEly",duration:"3:19",durationSeconds:199,index:7,thumbnail:"https://i.ytimg.com/vi/Szoqqqy0KkU/hqdefault.jpg",youtubeUrl:"https://youtu.be/Szoqqqy0KkU?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Alt Rock","Breakup Anthem","Raw Guitars","Single"],description:"A fiery, conflicted rock single confronting the paradox of missing an abusive ex while hating the manipulation and emotional toll.",featuredLyrics:"I want you back (but I hate that I do) / Every road I take loops back to you / You wore kindness like a loaded trick / And you loved it best when I came back..."},{id:"vohyDAV8PpI",title:"You Played the Wounded Bird",artist:"DomInNATEly",duration:"3:33",durationSeconds:213,index:8,thumbnail:"https://i.ytimg.com/vi/vohyDAV8PpI/hqdefault.jpg",youtubeUrl:"https://youtu.be/vohyDAV8PpI?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Hard Rock","Dark","Story"],description:"Intense alt-rock confession exploring emotional manipulation and playing the martyr in a relationship.",featuredLyrics:"I played the victim in a horrible place / I knew you'd come running to be my shield..."},{id:"BcCaAPSLgVg",title:"You'd Rather",artist:"DomInNATEly",duration:"3:53",durationSeconds:233,index:9,thumbnail:"https://i.ytimg.com/vi/BcCaAPSLgVg/hqdefault.jpg",youtubeUrl:"https://youtu.be/BcCaAPSLgVg?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt Rock","Direct","Heavy"],description:"Punchy vocal deliveries confronting choices, avoidance, and unspoken boundaries.",featuredLyrics:"When the line is drawn, would you rather hide or face the fire head on?"},{id:"XpnTmJ6WCmw",title:"Pessimistic Girl",artist:"DomInNATEly",duration:"3:49",durationSeconds:229,index:10,thumbnail:"https://i.ytimg.com/vi/XpnTmJ6WCmw/hqdefault.jpg",youtubeUrl:"https://youtu.be/XpnTmJ6WCmw?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt Rock","Indie Rock","Cynical Romance","Rhythm"],description:"Driving melodic rock examining cynical defenses, emotional barriers, and self-fulfilling doubt.",featuredLyrics:"Expecting rain before the clouds even gather in the sky."},{id:"HV2GfTi2-mI",title:"We MUSK go to MARS!",artist:"DomInNATEly",duration:"4:47",durationSeconds:287,index:11,thumbnail:"https://i.ytimg.com/vi/HV2GfTi2-mI/hqdefault.jpg",youtubeUrl:"https://youtu.be/HV2GfTi2-mI?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"anthem",tags:["Sci-Fi Rock","One-Man Band","Concept"],description:"A satirical sci-fi rock odyssey about interstellar colonization, billionaires, and leaving Earth behind.",featuredLyrics:"Countdowns, booster engines, and eccentric dreams of red dust horizons."},{id:"osGORpTfs0I",title:"Take the Chance",artist:"Dom-I-NATE",duration:"4:10",durationSeconds:250,index:12,thumbnail:"https://i.ytimg.com/vi/osGORpTfs0I/hqdefault.jpg",youtubeUrl:"https://youtu.be/osGORpTfs0I?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Uplifting Rock","Driving Beat","Guitar Solo","Hope"],description:"Inspiring rock anthem urging listeners to take bold leaps into the unknown despite lingering fear.",featuredLyrics:"Step to the ledge and feel the rush when hesitation fades away."},{id:"Dgvk00dBQ1Y",title:"Bittersweet Echos",artist:"Dom-I-Nate",duration:"3:17",durationSeconds:197,index:13,thumbnail:"https://i.ytimg.com/vi/Dgvk00dBQ1Y/hqdefault.jpg",youtubeUrl:"https://youtu.be/Dgvk00dBQ1Y?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Melodic Rock","Echo","Vocal"],description:"Atmospheric guitars weaving nostalgic echoes of past relationships that refuse to fade.",featuredLyrics:"Reverberating notes of what could have been linger in the quiet aftermath."},{id:"9lmCALdX0f8",title:"Crazy Can be So much Fun",artist:"Dom-I-NATE",duration:"2:44",durationSeconds:164,index:14,thumbnail:"https://i.ytimg.com/vi/9lmCALdX0f8/hqdefault.jpg",youtubeUrl:"https://youtu.be/9lmCALdX0f8?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Wild","Garage Rock","Fun"],description:"A chaotic, cheerful garage rock romp celebrating the unpredictable and eccentric sides of life.",featuredLyrics:"Toss out the rulebook and turn the distortion up to eleven."},{id:"sx_f6KVmWmQ",title:"Her Leather Facade",artist:'Nate "Dom-I-Nater"',duration:"3:17",durationSeconds:197,index:15,thumbnail:"https://i.ytimg.com/vi/sx_f6KVmWmQ/hqdefault.jpg",youtubeUrl:"https://youtu.be/sx_f6KVmWmQ?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Hard Rock","Tough Exterior","Vulnerable"],description:"Heavy riff-laden tribute to guarded hearts, tough leather jackets, and hidden vulnerabilities.",featuredLyrics:"Behind the studs and zipper collar lies a fortress waiting to crumble."},{id:"t8zv9_NNdps",title:"You Jinxed Us",artist:"Dom-I-NATE",duration:"2:51",durationSeconds:171,index:16,thumbnail:"https://i.ytimg.com/vi/t8zv9_NNdps/hqdefault.jpg",youtubeUrl:"https://youtu.be/t8zv9_NNdps?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"duet",tags:["Duet Style","Heartbreak","Superstition"],description:"Soulful alt-rock ballad on fragile romance, superstitions, and premature declarations.",featuredLyrics:"You said forever too loud and shattered the spell before we even started."}],Tt=Ry.map(r=>({...r,lyrics:Kr[r.id]||r.featuredLyrics||""})),Hy="https://youtube.com/playlist?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH&si=m-pggLDCyI2ogv_c",qy="https://www.youtube.com/@DomInNATEly",Ea={name:"DomInNATEly's Music",description:"Official YouTube audio and video catalogue by DomInNATEly featuring heavy guitar riffs, melodic ballads, and conceptual alt-rock.",channel:"DomInNATEly",channelUrl:"https://www.youtube.com/@DomInNATEly",playlistUrl:"https://youtube.com/playlist?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH&si=m-pggLDCyI2ogv_c",totalDurationFormatted:"1 hr 4 min",cover:"https://i.ytimg.com/vi/MPLgPPy9Sjs/hqdefault.jpg"},lf=r=>({id:r.id,title:r.title,artist:r.artist,duration:r.durationFormatted,durationSeconds:r.duration,index:r.index,thumbnail:r.image,youtubeUrl:r.sunoUrl,category:"alt",tags:r.tags,description:`Suno AI Track • @${r.handle}`,featuredLyrics:r.lyrics,lyrics:r.lyrics,audioUrl:r.videoUrl||r.audioUrl,videoUrl:r.videoUrl,embedUrl:r.embedUrl,sunoUrl:r.sunoUrl,isSuno:!0});/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Gy=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(x,N,d)=>d?d.toUpperCase():N.toLowerCase()),sf=r=>{const x=Gy(r);return x.charAt(0).toUpperCase()+x.slice(1)},uf=(...r)=>r.filter((x,N,d)=>!!x&&x.trim()!==""&&d.indexOf(x)===N).join(" ").trim(),Wy=r=>{for(const x in r)if(x.startsWith("aria-")||x==="role"||x==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=E.forwardRef(({color:r="currentColor",size:x=24,strokeWidth:N=2,absoluteStrokeWidth:d,className:O="",children:D,iconNode:w,..._},j)=>E.createElement("svg",{ref:j,...Fy,width:x,height:x,stroke:r,strokeWidth:d?Number(N)*24/Number(x):N,className:uf("lucide",O),...!D&&!Wy(_)&&{"aria-hidden":"true"},..._},[...w.map(([v,W])=>E.createElement(v,W)),...Array.isArray(D)?D:[D]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ke=(r,x)=>{const N=E.forwardRef(({className:d,...O},D)=>E.createElement(Ky,{ref:D,iconNode:x,className:uf(`lucide-${Ly(sf(r))}`,`lucide-${r}`,d),...O}));return N.displayName=sf(r),N};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],Qy=ke("bell",Xy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],il=ke("check",Zy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],cf=ke("clock",Jy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],sl=ke("copy",$y);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2",key:"oqkarx"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2",key:"1eah9h"}]],df=ke("disc-3",Py);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],fo=ke("disc",eg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Ge=ke("external-link",tg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],nn=ke("file-text",ag);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],hf=ke("flame",ng);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],ff=ke("heart",og);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],mf=ke("layout-grid",lg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=[["path",{d:"M16 5H3",key:"m91uny"}],["path",{d:"M11 12H3",key:"51ecnj"}],["path",{d:"M11 19H3",key:"zflm78"}],["path",{d:"M21 16V5",key:"yxg4q8"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],rf=ke("list-music",ig);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],yf=ke("list",sg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]],Jr=ke("music-2",rg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],Xr=ke("music",ug);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],jn=ke("pause",cg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],aa=ke("play",dg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]],fg=ke("repeat",hg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],gf=ke("search",mg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],gg=ke("send",yg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],_t=ke("share-2",pg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],Ii=ke("shuffle",bg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"15892j"}],["path",{d:"M3 20V4",key:"1ptbpl"}]],vg=ke("skip-back",wg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["path",{d:"M21 4v16",key:"7j8fe9"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",key:"zs4d6"}]],kg=ke("skip-forward",xg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ig=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Ya=ke("sparkles",Ig);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=[["path",{d:"m17 2-5 5-5-5",key:"16satq"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2",key:"1e6viu"}]],ji=ke("tv",jg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Ag=ke("user",Ng);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]],Tg=ke("video",Sg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eg=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Yg=ke("volume-2",Eg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Bg=ke("volume-x",Mg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],on=ke("x",Cg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],Ni=ke("youtube",zg),pf=[{id:"tiktok",name:"TikTok",label:"Follow on TikTok",url:"https://tiktok.com/@domInNATEly",handle:"@domInNATEly",icon:"🎵",color:"from-pink-500/20 to-cyan-500/20 text-pink-400 border-pink-500/30 hover:border-pink-400",actionText:"Follow & Like"},{id:"youtube",name:"YouTube",label:"Subscribe on YouTube",url:"https://www.youtube.com/@DomInNATEly",handle:"@DomInNATEly",icon:"▶️",color:"from-red-600/20 to-red-500/10 text-red-400 border-red-500/30 hover:border-red-400",actionText:"Subscribe & Like"},{id:"github",name:"GitHub",label:"Check on GitHub",url:"https://github.com/Nate-Mina",handle:"Nate-Mina",icon:"🐙",color:"from-purple-500/20 to-neutral-700/20 text-purple-300 border-purple-500/30 hover:border-purple-400",actionText:"Star & Follow"},{id:"facebook",name:"Facebook",label:"Connect on Facebook",url:"https://facebook.com/NateMina",handle:"NateMina",icon:"👍",color:"from-blue-600/20 to-indigo-600/20 text-blue-400 border-blue-500/30 hover:border-blue-400",actionText:"Connect"},{id:"linkedin",name:"LinkedIn",label:"Connect on LinkedIn",url:"https://www.linkedin.com/in/dominnately/",handle:"dominnately",icon:"💼",color:"from-sky-600/20 to-cyan-600/20 text-sky-400 border-sky-500/30 hover:border-sky-400",actionText:"Connect"},{id:"portfolio",name:"About Me",label:"Visit Portfolio & CV",url:"https://nate-mina.github.io/Portfolio-CV/",handle:"nate-mina.github.io",icon:"👤",color:"from-cyan-500/20 to-teal-500/20 text-cyan-300 border-cyan-500/30 hover:border-cyan-400",actionText:"View CV"}],Ug="https://nate-mina.github.io/Portfolio-CV/",Vg=({isDarkMode:r,onToggleDarkMode:x,trackCount:N,onQuickShareAll:d})=>i.jsx("header",{id:"main-header",className:`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 ${r?"bg-black/40 border-white/10 text-white":"bg-white/80 border-neutral-200 text-neutral-900"}`,children:i.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between",children:[i.jsxs("div",{className:"flex items-center gap-4 sm:gap-6",children:[i.jsxs("div",{className:"flex flex-col",children:[i.jsxs("h1",{className:"text-2xl sm:text-3xl md:text-4xl tracking-tighter leading-none select-none",children:[i.jsx("span",{className:"font-black",children:"D"}),i.jsx("span",{className:"font-light opacity-80",children:"o"}),i.jsx("span",{className:"font-medium opacity-90",children:"m"}),i.jsx("span",{className:"font-black text-cyan-400",children:"I"}),i.jsx("span",{className:"font-light opacity-80",children:"n"}),i.jsx("span",{className:"font-black bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent",children:"NATE"}),i.jsx("span",{className:"font-light opacity-80",children:"l"}),i.jsx("span",{className:"font-medium opacity-90",children:"y"})]}),i.jsx("p",{className:"text-[10px] uppercase tracking-[0.3em] text-cyan-400 font-bold mt-0.5",children:"Official Gallery"})]}),i.jsxs("span",{className:`hidden md:inline-flex px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border ${r?"bg-white/5 border-white/10 text-cyan-300":"bg-cyan-50 border-cyan-200 text-cyan-700"}`,children:[N," Tracks"]})]}),i.jsxs("div",{className:"flex items-center gap-2 sm:gap-4 md:gap-6",children:[i.jsxs("a",{id:"about-me-header-link",href:Ug,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold tracking-wider uppercase transition-all shadow-xs ${r?"bg-gradient-to-r from-cyan-500/20 via-cyan-400/10 to-teal-500/20 border-cyan-400/50 text-cyan-300 hover:text-white hover:bg-cyan-500/30 hover:border-cyan-300 hover:shadow-cyan-500/20":"bg-cyan-50 border-cyan-400 text-cyan-800 hover:bg-cyan-100 hover:text-cyan-950"}`,title:"About Me - Nate Mina Portfolio & CV",children:[i.jsx(Ag,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"About Me"}),i.jsx(Ge,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("div",{className:"hidden sm:flex items-center gap-2",children:[i.jsxs("a",{id:"youtube-channel-link",href:qy,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Visit DomInNATEly on YouTube",children:[i.jsx(df,{className:"w-3.5 h-3.5 text-cyan-400 animate-spin",style:{animationDuration:"6s"}}),i.jsx("span",{className:"hidden lg:inline",children:"YT Channel"}),i.jsx(Ge,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("a",{id:"youtube-playlist-link",href:Hy,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Open DomInNATEly official playlists on YouTube",children:[i.jsx(Jr,{className:"w-3.5 h-3.5 text-red-500"}),i.jsx("span",{className:"hidden lg:inline",children:"YT Playlists"}),i.jsx(Ge,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("a",{id:"tiktok-header-link",href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-pink-400 hover:border-pink-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-pink-600 hover:bg-neutral-200"}`,title:"Follow @domInNATEly on TikTok",children:[i.jsx("span",{className:"text-xs",children:"🎵"}),i.jsx("span",{className:"hidden lg:inline",children:"TikTok"}),i.jsx(Ge,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("a",{id:"suno-playlist-header-link",href:wt.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Open official DomInNATEly playlist on Suno",children:[i.jsx(Ya,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden lg:inline",children:"Suno Playlist"}),i.jsx(Ge,{className:"w-3 h-3 opacity-60"})]})]}),d&&i.jsxs("button",{id:"share-gallery-btn",onClick:d,className:`p-2 sm:px-3 sm:py-1.5 rounded-full border text-xs font-semibold tracking-wider inline-flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600"}`,title:"Share Gallery","aria-label":"Share DomInNATEly Music Gallery",children:[i.jsx(_t,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden md:inline uppercase text-[11px]",children:"Share"})]}),i.jsxs("div",{className:`flex items-center gap-2.5 sm:gap-3 border-l pl-3 sm:pl-5 ${r?"border-white/10":"border-neutral-200"}`,children:[i.jsx("button",{id:"dark-mode-toggle",onClick:x,className:`w-10 h-6 rounded-full relative flex items-center px-0.5 transition-colors focus:outline-hidden ${r?"bg-cyan-500":"bg-neutral-300"}`,title:r?"Switch to Light Mode":"Switch to Dark Mode","aria-label":r?"Switch to Light Mode":"Switch to Dark Mode",children:i.jsx("div",{className:`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 ${r?"translate-x-4":"translate-x-0"}`})}),i.jsx("span",{className:`text-[10px] uppercase font-bold tracking-wider hidden sm:inline ${r?"text-white/80":"text-neutral-700"}`,children:r?"Dark Mode":"Light Mode"})]})]})]})}),_g=({track:r,isPlaying:x,isCurrentTrack:N,onPlay:d,onOpenShare:O,onOpenDetails:D,onOpenLyrics:w,isDarkMode:_})=>i.jsxs("div",{id:`track-card-${r.id}`,className:`group rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden relative ${N?_?"bg-white/10 border-cyan-400/80 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-400/40":"bg-cyan-50/40 border-cyan-500 shadow-md ring-1 ring-cyan-400/30":_?"bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15 shadow-sm hover:shadow-md":"bg-white hover:bg-neutral-50/90 border-neutral-200 hover:border-neutral-300 shadow-xs hover:shadow-sm"}`,children:[i.jsxs("div",{className:"relative aspect-video w-full overflow-hidden bg-black",children:[i.jsx("img",{src:r.thumbnail,alt:r.title,loading:"lazy",referrerPolicy:"no-referrer",className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"}),i.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"}),i.jsxs("div",{className:"absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none",children:[i.jsx("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-purple-700 flex items-center justify-center text-xs font-bold text-white shadow-md",children:r.index.toString().padStart(2,"0")}),i.jsxs("span",{className:"px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-black/80 backdrop-blur-xs text-cyan-400 border border-white/10 flex items-center gap-1.5 shadow-xs",children:[i.jsx(cf,{className:"w-3 h-3 text-cyan-400"}),r.duration]})]}),i.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:i.jsx("button",{id:`play-btn-${r.id}`,onClick:j=>{j.stopPropagation(),d(r)},className:`w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 transform active:scale-95 ${N&&x?"bg-cyan-400 text-black scale-100 ring-4 ring-cyan-400/40 font-bold":"bg-white/90 hover:bg-white text-black backdrop-blur-sm group-hover:scale-110 shadow-lg"}`,"aria-label":N&&x?`Pause ${r.title}`:`Play ${r.title}`,children:N&&x?i.jsx(jn,{className:"w-5 h-5 fill-current"}):i.jsx(aa,{className:"w-5 h-5 fill-current translate-x-0.5"})})}),N&&x&&i.jsxs("div",{className:"absolute bottom-2.5 left-2.5 flex items-end gap-1 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-xs border border-cyan-400/40",children:[i.jsx("span",{className:"w-1 bg-cyan-400 rounded-full animate-eq-1"}),i.jsx("span",{className:"w-1 bg-cyan-300 rounded-full animate-eq-2"}),i.jsx("span",{className:"w-1 bg-purple-400 rounded-full animate-eq-3"}),i.jsx("span",{className:"w-1 bg-cyan-400 rounded-full animate-eq-4"}),i.jsx("span",{className:"text-[10px] font-mono text-cyan-300 ml-1 font-bold uppercase tracking-wider",children:"Playing"})]})]}),i.jsxs("div",{className:"p-3.5 sm:p-4 flex-1 flex flex-col justify-between",children:[i.jsx("div",{children:i.jsx("h3",{onClick:()=>d(r),className:`text-sm sm:text-base font-bold line-clamp-1 cursor-pointer transition-colors ${N?_?"text-cyan-400":"text-cyan-700":_?"text-white hover:text-cyan-400":"text-neutral-900 hover:text-cyan-700"}`,title:r.title,children:r.title})}),i.jsxs("div",{className:`mt-4 pt-3.5 border-t flex items-center justify-between gap-2 ${_?"border-white/10":"border-neutral-200"}`,children:[i.jsxs("div",{className:"flex items-center gap-1.5",children:[i.jsx("button",{id:`card-play-toggle-${r.id}`,onClick:()=>d(r),className:`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${N&&x?"bg-cyan-500 text-black font-bold":_?"bg-white/5 hover:bg-white/10 text-white border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-800"}`,children:N&&x?i.jsxs(i.Fragment,{children:[i.jsx(jn,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"Pause"})]}):i.jsxs(i.Fragment,{children:[i.jsx(aa,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"Play"})]})}),w&&i.jsxs("button",{id:`card-lyrics-btn-${r.id}`,onClick:j=>{j.stopPropagation(),w(r)},className:`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${_?"bg-white/5 hover:bg-white/10 text-white/80 hover:text-cyan-400 border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-700"}`,title:"View Full Lyrics","aria-label":`View lyrics for ${r.title}`,children:[i.jsx(nn,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden sm:inline",children:"Lyrics"})]})]}),i.jsxs("div",{className:"flex items-center gap-1",children:[i.jsx("a",{id:`quick-x-share-${r.id}`,href:`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Listening to "${r.title}" by DomInNATEly 🔥`)}&url=${encodeURIComponent(r.youtubeUrl)}`,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${_?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-black hover:bg-neutral-200"}`,title:"Share on X","aria-label":`Share ${r.title} on X`,children:i.jsx("svg",{className:"w-3.5 h-3.5 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})})}),i.jsx("a",{id:`quick-fb-share-${r.id}`,href:`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(r.youtubeUrl)}`,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${_?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-[#1877F2] hover:bg-neutral-200"}`,title:"Share on Facebook","aria-label":`Share ${r.title} on Facebook`,children:i.jsx("svg",{className:"w-3.5 h-3.5 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"})})}),i.jsx("a",{id:`card-youtube-link-${r.id}`,href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${_?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-[#FF0000] hover:bg-neutral-200"}`,title:"Watch Video on YouTube","aria-label":`Watch ${r.title} on YouTube`,children:i.jsx(Ni,{className:"w-3.5 h-3.5 fill-current"})}),i.jsx("button",{id:`open-share-modal-${r.id}`,onClick:()=>O(r),className:`p-1.5 rounded-md transition-colors ${_?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200"}`,title:"More Share Options (WhatsApp, Reddit, Copy Link, etc.)","aria-label":`Share ${r.title}`,children:i.jsx(_t,{className:"w-3.5 h-3.5"})})]})]})]})]}),Og=({searchQuery:r,onSearchChange:x,sortField:N,onSortChange:d,selectedCategory:O,onCategoryChange:D,totalResults:w,totalTracks:_=16,isDarkMode:j})=>{const v=[{id:"all",label:"All Tracks"},{id:"rock",label:"Rock & Riffs"},{id:"remix",label:"Remixes"},{id:"acoustic",label:"Acoustic / Live"},{id:"duet",label:"Duets"},{id:"alt",label:"Alt / Concept"}],W=_.toString().padStart(2,"0"),V=[{id:"playlist",label:`Playlist Order (#01 - #${W})`},{id:"newest",label:`Reverse Order (#${W} - #01)`},{id:"duration-desc",label:"Duration (Longest First)"},{id:"duration-asc",label:"Duration (Shortest First)"},{id:"title-asc",label:"Title (A → Z)"},{id:"title-desc",label:"Title (Z → A)"}],H=r.trim()!==""||O!=="all"||N!=="playlist";return i.jsxs("div",{id:"sorting-filter-panel",className:`rounded-2xl border p-4 sm:p-5 mb-6 backdrop-blur-md transition-all ${j?"bg-white/5 border-white/10 shadow-xl shadow-black/40":"bg-white/90 border-neutral-200 shadow-sm"}`,children:[i.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-3.5",children:[i.jsxs("div",{className:"relative flex-1",children:[i.jsx(gf,{className:`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${j?"text-white/40":"text-neutral-400"}`}),i.jsx("input",{id:"track-search-input",type:"text",placeholder:"Search tracks, lyrics, or styles...",value:r,onChange:Z=>x(Z.target.value),className:`w-full pl-9 pr-9 py-2 rounded-xl text-xs sm:text-sm border focus:outline-hidden transition-all ${j?"bg-black/50 border-white/10 text-white placeholder-white/40 focus:border-cyan-400/80 focus:ring-1 focus:ring-cyan-400/40":"bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600/30"}`}),r&&i.jsx("button",{onClick:()=>x(""),className:`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md ${j?"text-white/40 hover:text-white":"text-neutral-500 hover:text-neutral-900"}`,title:"Clear search",children:i.jsx(on,{className:"w-3.5 h-3.5"})})]}),i.jsxs("div",{className:`flex items-center px-3 py-1.5 rounded-full border transition-all ${j?"bg-white/5 border-white/10 text-white":"bg-neutral-100 border-neutral-300 text-neutral-800"}`,children:[i.jsx("span",{className:`text-[10px] sm:text-xs font-bold mr-2 uppercase tracking-wider ${j?"text-white/50":"text-neutral-500"}`,children:"SORT BY:"}),i.jsx("select",{id:"track-sort-select",value:N,onChange:Z=>d(Z.target.value),className:`bg-transparent text-xs outline-hidden cursor-pointer font-bold uppercase tracking-wider ${j?"text-cyan-400":"text-cyan-700"}`,children:V.map(Z=>i.jsx("option",{value:Z.id,className:j?"bg-[#0a0a0a] text-white":"bg-white text-neutral-900",children:Z.label},Z.id))})]})]}),i.jsxs("div",{className:`mt-4 pt-3.5 border-t flex flex-wrap items-center justify-between gap-2.5 ${j?"border-white/10":"border-neutral-200"}`,children:[i.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar",children:v.map(Z=>{const oe=O===Z.id;return i.jsx("button",{id:`filter-pill-${Z.id}`,onClick:()=>D(Z.id),className:`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${oe?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":j?"bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-white/20":"bg-neutral-100 border border-neutral-300 text-neutral-700 hover:text-black hover:border-neutral-400"}`,children:Z.label},Z.id)})}),i.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[i.jsxs("span",{className:j?"text-cyan-400 font-bold":"text-cyan-700 font-bold",children:[w," ",w===1?"TRACK":"TRACKS"]}),H&&i.jsx("button",{id:"reset-filters-btn",onClick:()=>{x(""),D("all"),d("playlist")},className:`underline text-[11px] uppercase tracking-wider ml-2 transition-colors ${j?"text-white/50 hover:text-white":"text-neutral-500 hover:text-black"}`,children:"Reset"})]})]})]})},Dg=({currentTrack:r,playlist:x,onTrackChange:N,onOpenShare:d,onOpenLyrics:O,isDarkMode:D,isPlaying:w,setIsPlaying:_,allPlaylists:j,onSwitchPlaylist:v,currentPlaylistType:W="youtube",disableInternalPlayback:V=!1,externalCurrentTime:H,externalDuration:Z,onSeekTo:oe,onVolumeChange:q,externalVolume:Ne,externalIsMuted:_e})=>{const[Oe,se]=E.useState(0),[Ve,Ee]=E.useState(0),[Ae,J]=E.useState(80),[ge,He]=E.useState(!1),[K,ae]=E.useState(!1),[L,nt]=E.useState(!1),[be,Le]=E.useState(!1),[I,U]=E.useState(!1),[G,P]=E.useState("current"),ee=E.useMemo(()=>G==="youtube"&&(j!=null&&j.youtube)?j.youtube:G==="suno"&&(j!=null&&j.suno)?j.suno:x,[G,j,x]),[h,S]=E.useState(!1),y=E.useRef(null),Y=E.useRef(null),R=E.useRef(null),ne=E.useRef(null),le=E.useRef(null),We=E.useRef(null),Ie=E.useRef(!1),Et=E.useRef(null),ra="youtube-player-container",we=E.useRef(0),vt=E.useRef(0),ze=E.useRef(L);ze.current=L;const ua=E.useRef(K);ua.current=K;const Zt=E.useRef(_);Zt.current=_;const na=E.useRef(w);na.current=w;const M=E.useRef(Ae);M.current=Ae;const X=E.useRef(ge);X.current=ge;const pe=E.useRef(N);pe.current=N;const Jt=E.useRef(x);Jt.current=x,E.useEffect(()=>{Ne!==void 0&&(J(Ne),M.current=Ne)},[Ne]),E.useEffect(()=>{_e!==void 0&&(He(_e),X.current=_e)},[_e]);const $e=!!(r!=null&&r.audioUrl||r!=null&&r.isSuno),rl=z=>{if(isNaN(z)||z<0)return"0:00";const B=Math.floor(z/60),re=Math.floor(z%60);return`${B}:${re<10?"0":""}${re}`},ft=E.useCallback(()=>{const z=Jt.current;if(!r||z.length===0)return;if(ua.current){const Ye=Math.floor(Math.random()*z.length);pe.current(z[Ye]);return}const re=(z.findIndex(Ye=>Ye.id===r.id)+1)%z.length;pe.current(z[re])},[r==null?void 0:r.id]),ln=E.useRef(ft);ln.current=ft,E.useCallback(()=>{const z=Jt.current;if(!r||z.length===0)return;if(we.current>4){if($e&&Y.current){Y.current.currentTime=0,we.current=0,se(0);return}if(y.current&&typeof y.current.seekTo=="function")try{y.current.seekTo(0,!0),we.current=0,se(0);return}catch{}}const re=(z.findIndex(Ye=>Ye.id===r.id)-1+z.length)%z.length;pe.current(z[re])},[r==null?void 0:r.id,$e]),E.useEffect(()=>{if(r){if(V){if(Y.current&&(Y.current.pause(),Y.current.removeAttribute("src")),R.current&&R.current.pause(),y.current){try{typeof y.current.pauseVideo=="function"&&y.current.pauseVideo(),typeof y.current.destroy=="function"&&y.current.destroy()}catch{}y.current=null,Ie.current=!1}return}if($e){if(y.current){try{typeof y.current.pauseVideo=="function"&&y.current.pauseVideo(),typeof y.current.destroy=="function"&&y.current.destroy()}catch{}y.current=null,Ie.current=!1}const z=r.audioUrl||r.videoUrl||"";if(Y.current){const B=z?encodeURI(z):"";Y.current.src!==B&&(Y.current.src=B,Y.current.load(),se(0),we.current=0,Ee(r.durationSeconds||180)),Y.current.volume=X.current?0:(M.current||80)/100,Y.current.muted=X.current,be?Y.current.pause():na.current&&Y.current.play().catch(re=>{console.warn("Audio auto-play notice:",re)})}if(R.current&&be){if(R.current.volume=X.current?0:(M.current||80)/100,R.current.muted=X.current,we.current>0&&Math.abs(R.current.currentTime-we.current)>1.5)try{R.current.currentTime=we.current}catch{}na.current&&R.current.play().catch(()=>{})}return}Y.current&&Y.current.pause(),R.current&&R.current.pause()}},[r==null?void 0:r.id,$e,V,be]),E.useEffect(()=>{var z;if(!window.YT&&!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){const re=document.createElement("script");re.src="https://www.youtube.com/iframe_api";const Ye=document.getElementsByTagName("script")[0];(z=Ye==null?void 0:Ye.parentNode)==null||z.insertBefore(re,Ye)}},[]),E.useEffect(()=>{if(!r||$e||V)return;if(y.current&&Ie.current){if(typeof y.current.loadVideoById=="function")try{na.current?y.current.loadVideoById(r.id):typeof y.current.cueVideoById=="function"?y.current.cueVideoById(r.id):y.current.loadVideoById(r.id)}catch(Ye){console.warn("Error loading video by ID:",Ye)}return}Et.current=r.id,le.current&&(clearTimeout(le.current),le.current=null);let z=0;const B=50,re=()=>{const Ye=We.current||document.getElementById(ra);if(!Ye){z++<B&&(le.current=setTimeout(re,100));return}if(!window.YT||!window.YT.Player){z++<B&&(le.current=setTimeout(re,100));return}if(!y.current)try{Ye.innerHTML="";const yt=document.createElement("div");yt.style.width="100%",yt.style.height="100%",Ye.appendChild(yt);const $t=typeof window<"u"&&window.location.origin&&window.location.origin!=="null"?window.location.origin:void 0;y.current=new window.YT.Player(yt,{height:"100%",width:"100%",videoId:r.id,playerVars:{autoplay:w?1:0,controls:1,modestbranding:1,rel:0,enablejsapi:1,...$t?{origin:$t}:{}},events:{onReady:Xe=>{var Dt,mo,Sn;if(Ie.current=!0,typeof((Dt=Xe.target)==null?void 0:Dt.setVolume)=="function")try{Xe.target.setVolume(Ae)}catch{}if(Et.current&&Et.current!==r.id){const ca=Et.current;if(Et.current=null,typeof((mo=Xe.target)==null?void 0:mo.loadVideoById)=="function")try{Xe.target.loadVideoById(ca),setTimeout(()=>{Zt.current(!0)},0)}catch{}}else if(na.current&&typeof((Sn=Xe.target)==null?void 0:Sn.playVideo)=="function")try{Xe.target.playVideo()}catch{}},onStateChange:Xe=>{if(Xe.data===1){if(setTimeout(()=>{Zt.current(!0)},0),y.current&&typeof y.current.getDuration=="function")try{const Dt=y.current.getDuration();Dt&&Dt>0&&(vt.current=Dt,Ee(Dt))}catch{}}else if(Xe.data===2)setTimeout(()=>{Zt.current(!1)},0);else if(Xe.data===0)if(ze.current){if(y.current&&typeof y.current.seekTo=="function")try{y.current.seekTo(0)}catch{}if(y.current&&typeof y.current.playVideo=="function")try{y.current.playVideo()}catch{}}else setTimeout(()=>{ln.current()},0)},onError:Xe=>{console.warn("YouTube Player event notice:",Xe)}}})}catch(yt){console.warn("Error instantiating YT.Player:",yt)}};return re(),()=>{le.current&&(clearTimeout(le.current),le.current=null)}},[r==null?void 0:r.id,$e,V]),E.useEffect(()=>{if(V){if(Y.current&&Y.current.pause(),R.current&&R.current.pause(),y.current&&typeof y.current.pauseVideo=="function")try{y.current.pauseVideo()}catch{}return}if($e){const z=be&&R.current?R.current:Y.current,B=be&&R.current?Y.current:R.current;if(B&&B.pause(),!z)return;w?z.play().catch(re=>{console.warn("Audio play notice:",re)}):z.pause();return}if(!(!Ie.current||!y.current))try{const z=typeof y.current.getPlayerState=="function"?y.current.getPlayerState():-1;w&&z!==1&&typeof y.current.playVideo=="function"?y.current.playVideo():!w&&z===1&&typeof y.current.pauseVideo=="function"&&y.current.pauseVideo()}catch(z){console.warn("Error syncing playback state:",z)}},[w,$e,V,be]),E.useEffect(()=>{if(V||!w){clearInterval(ne.current);return}return ne.current=setInterval(()=>{if($e){if(be&&R.current&&!R.current.paused){const z=R.current.currentTime;z!==void 0&&!isNaN(z)&&(we.current=z,se(z));const B=R.current.duration;B&&!isNaN(B)&&B>0&&(vt.current=B,Ee(B))}else if(!be&&Y.current&&!Y.current.paused){const z=Y.current.currentTime;z!==void 0&&!isNaN(z)&&(we.current=z,se(z));const B=Y.current.duration;B&&!isNaN(B)&&B>0&&(vt.current=B,Ee(B))}else{const z=vt.current||(r==null?void 0:r.durationSeconds)||180;we.current>=z?(we.current=0,se(0),setTimeout(()=>{ln.current()},0)):(we.current+=1,se(we.current))}return}if(y.current&&typeof y.current.getCurrentTime=="function")try{const z=y.current.getCurrentTime();if(z!==void 0&&!isNaN(z)&&(we.current=z,se(z)),typeof y.current.getDuration=="function"){const B=y.current.getDuration();B&&B>0&&(vt.current=B,Ee(B))}}catch{}},500),()=>clearInterval(ne.current)},[w,$e,r==null?void 0:r.id,V,be]),E.useEffect(()=>()=>{if(clearInterval(ne.current),y.current&&typeof y.current.destroy=="function")try{y.current.destroy()}catch{}y.current=null,Ie.current=!1,Y.current&&Y.current.pause(),R.current&&R.current.pause()},[]);const Nn=E.useCallback(()=>{if(x.length===0)return;if(!r){N(x[0]);return}const z=x.findIndex(re=>re.id===r.id),B=z===-1||z>=x.length-1?0:z+1;N(x[B])},[r,x,N]),An=E.useCallback(()=>{if(x.length===0)return;if(!r){N(x[x.length-1]);return}const z=x.findIndex(re=>re.id===r.id),B=z<=0?x.length-1:z-1;N(x[B])},[r,x,N]),Ma=E.useCallback(()=>{if(!r&&x.length>0){N(x[0]);return}if(V){_(!w);return}if($e){const z=be&&R.current?R.current:Y.current;if(!z){_(!w);return}w?(z.pause(),_(!1)):(z.play().catch(B=>{console.warn("Audio play error:",B)}),_(!0));return}if(!y.current||!Ie.current){_(!w);return}try{w?(typeof y.current.pauseVideo=="function"&&y.current.pauseVideo(),_(!1)):(typeof y.current.playVideo=="function"&&y.current.playVideo(),_(!0))}catch(z){console.warn("Error toggling playback:",z),_(!w)}},[r,x,$e,w,_,N,V,be]),Ai=z=>{const B=parseFloat(z.target.value);if(we.current=B,se(B),V){oe==null||oe(B);return}if($e){Y.current&&(Y.current.currentTime=B),R.current&&(R.current.currentTime=B);return}if(y.current&&typeof y.current.seekTo=="function")try{y.current.seekTo(B,!0)}catch(re){console.warn("Error seeking:",re)}},ul=z=>{const B=parseInt(z.target.value,10);J(B);const re=B===0?!0:ge;if(B===0&&!ge?He(!0):B>0&&ge&&He(!1),q==null||q(B,re),!V){if($e){Y.current&&(Y.current.volume=re?0:B/100),R.current&&(R.current.volume=re?0:B/100);return}if(y.current&&typeof y.current.setVolume=="function")try{y.current.setVolume(B),B===0?typeof y.current.mute=="function"&&y.current.mute():ge&&typeof y.current.unMute=="function"&&y.current.unMute()}catch(Ye){console.warn("Error setting volume:",Ye)}}},Si=()=>{const z=!ge;if(He(z),q==null||q(Ae,z),!V){if($e){Y.current&&(Y.current.muted=z),R.current&&(R.current.muted=z);return}if(y.current)try{z?typeof y.current.mute=="function"&&y.current.mute():(typeof y.current.unMute=="function"&&y.current.unMute(),typeof y.current.setVolume=="function"&&y.current.setVolume(Ae||50))}catch(B){console.warn("Error toggling mute:",B)}}},cl=E.useRef(Ma);cl.current=Ma;const Ba=E.useRef(Nn);Ba.current=Nn;const mt=E.useRef(An);if(mt.current=An,E.useEffect(()=>{const z=B=>{if(B.altKey||B.ctrlKey||B.metaKey)return;const re=B.target;if(re){const Ye=re.tagName?re.tagName.toUpperCase():"",yt=re.isContentEditable,$t=Ye==="INPUT",Xe=$t?re.type.toLowerCase():"";if(Ye==="TEXTAREA"||Ye==="SELECT"||yt||$t&&!["range","button","checkbox","radio"].includes(Xe)||$t&&Xe==="range"&&(B.key==="ArrowLeft"||B.key==="ArrowRight"||B.key==="ArrowUp"||B.key==="ArrowDown"||B.code==="ArrowLeft"||B.code==="ArrowRight"||B.code==="ArrowUp"||B.code==="ArrowDown"))return}if(B.key===" "||B.code==="Space"||B.key==="Spacebar"){B.preventDefault(),cl.current();return}if(B.key==="ArrowLeft"||B.code==="ArrowLeft"||B.key==="Left"||B.key==="ArrowUp"||B.code==="ArrowUp"||B.key==="Up"){B.preventDefault(),mt.current();return}if(B.key==="ArrowRight"||B.code==="ArrowRight"||B.key==="Right"||B.key==="ArrowDown"||B.code==="ArrowDown"||B.key==="Down"){B.preventDefault(),Ba.current();return}};return window.addEventListener("keydown",z),()=>{window.removeEventListener("keydown",z)}},[]),!r)return null;const Ot=V&&H!==void 0?H:Oe,lt=V&&Z&&Z>0?Z:Ve||r.durationSeconds||180,Ti=lt>0?Math.min(100,Math.max(0,Ot/lt*100)):0,Ei=V?null:i.jsxs("div",{className:"w-full h-full relative bg-black flex items-center justify-center overflow-hidden rounded-2xl",children:[$e&&be?r.videoUrl?i.jsx("video",{ref:R,src:encodeURI(r.videoUrl),controls:!0,playsInline:!0,muted:ge,className:"w-full h-full object-contain bg-black",onTimeUpdate:z=>{const B=z.currentTarget.currentTime;isNaN(B)||(we.current=B,se(B))},onLoadedMetadata:z=>{const B=z.currentTarget.duration;if(B&&!isNaN(B)&&B>0&&(vt.current=B,Ee(B)),we.current>0)try{z.currentTarget.currentTime=we.current}catch{}w&&z.currentTarget.play().catch(()=>{})},onEnded:()=>{ze.current?R.current&&(R.current.currentTime=0,R.current.play().catch(()=>{})):setTimeout(()=>{ln.current()},0)}}):i.jsx("iframe",{src:encodeURI(r.embedUrl||r.youtubeUrl||""),title:`Suno Embed - ${r.title}`,className:"w-full h-full border-0",allow:"autoplay"}):null,i.jsx("div",{ref:We,id:ra,className:`w-full h-full min-h-[220px] ${$e?"hidden":""}`})]});return i.jsxs(i.Fragment,{children:[!V&&i.jsx("div",{className:`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md transition-all duration-300 ${be?"opacity-100 pointer-events-auto visible":"opacity-0 pointer-events-none invisible"}`,onClick:()=>Le(!1),children:i.jsxs("div",{className:`relative w-full ${$e?"max-w-sm sm:max-w-[380px] aspect-[9/16] max-h-[90vh]":"max-w-3xl aspect-video"} bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col transition-all duration-300`,onClick:z=>z.stopPropagation(),children:[i.jsxs("div",{className:"p-3 bg-neutral-950/90 border-b border-white/10 flex items-center justify-between text-xs",children:[i.jsxs("span",{className:"font-bold text-white truncate max-w-[80%]",children:[r.title," — ",r.artist]}),i.jsx("button",{onClick:()=>Le(!1),className:"px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white/80 hover:text-white text-xs font-semibold transition-colors",children:"Close Video Mode"})]}),i.jsx("div",{className:"flex-1 w-full h-full relative",children:Ei})]})}),!V&&i.jsx("audio",{ref:Y,crossOrigin:"anonymous",onError:()=>{Y.current&&(r!=null&&r.videoUrl)&&Y.current.src!==r.videoUrl&&(Y.current.src=r.videoUrl,Y.current.load(),w&&!be&&Y.current.play().catch(()=>{}))},onTimeUpdate:z=>{if(be)return;const B=z.currentTarget.currentTime;isNaN(B)||(we.current=B,se(B))},onLoadedMetadata:z=>{const B=z.currentTarget.duration;B&&!isNaN(B)&&B>0&&(vt.current=B,Ee(B))},onEnded:()=>{ze.current?Y.current&&(Y.current.currentTime=0,Y.current.play().catch(()=>{})):setTimeout(()=>{ln.current()},0)},preload:"auto"}),i.jsxs("div",{id:"persistent-audio-player",className:`fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl shadow-2xl transition-all duration-300 ${D?"bg-black/95 border-white/10 text-white":"bg-white/95 border-neutral-200 text-neutral-900"}`,children:[i.jsxs("div",{className:"relative w-full h-1.5 group cursor-pointer bg-white/10",children:[i.jsx("div",{className:"h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all pointer-events-none relative",style:{width:`${Ti}%`},children:i.jsx("div",{className:"absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-lg shadow-cyan-500/50 scale-0 group-hover:scale-100 transition-transform"})}),i.jsx("input",{id:"audio-progress-bar",type:"range",min:"0",max:lt,step:"0.1",value:Ot,onChange:Ai,className:"absolute inset-0 w-full h-full opacity-0 cursor-pointer","aria-label":"Seek track"})]}),i.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-8 py-3",children:i.jsxs("div",{className:"flex items-center justify-between gap-4 sm:gap-8",children:[i.jsxs("div",{className:"flex items-center gap-3.5 min-w-0 max-w-[40%] sm:max-w-[28%]",children:[i.jsxs("div",{className:"relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden shrink-0 border border-white/10 shadow-md bg-black",children:[i.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),w&&i.jsx("div",{className:"absolute inset-0 bg-black/50 flex items-center justify-center",children:i.jsxs("div",{className:"flex items-end gap-0.5 h-3",children:[i.jsx("span",{className:"w-0.5 bg-cyan-400 animate-eq-1"}),i.jsx("span",{className:"w-0.5 bg-cyan-300 animate-eq-2"}),i.jsx("span",{className:"w-0.5 bg-purple-400 animate-eq-3"})]})})]}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h4",{className:"text-xs sm:text-sm font-bold truncate leading-tight hover:text-cyan-400 transition-colors",children:r.title}),i.jsxs("p",{className:`text-[11px] sm:text-xs truncate ${D?"text-white/50":"text-neutral-500"}`,children:[r.artist," • ",i.jsxs("span",{className:"font-mono text-cyan-400",children:["#",r.index.toString().padStart(2,"0")]})]})]})]}),i.jsxs("div",{className:"flex flex-col items-center justify-center gap-1.5 flex-1 max-w-md",children:[i.jsxs("div",{className:"flex items-center gap-4 sm:gap-6",children:[i.jsx("button",{id:"player-shuffle-btn",onClick:()=>ae(!K),className:`p-1.5 rounded-full transition-colors hidden sm:block ${K?"text-cyan-400 font-bold":D?"text-white/40 hover:text-white":"text-neutral-400 hover:text-black"}`,title:K?"Shuffle Active":"Enable Shuffle","aria-label":"Shuffle",children:i.jsx(Ii,{className:"w-4 h-4"})}),i.jsx("button",{id:"player-prev-btn",onClick:An,className:`p-1.5 rounded-full transition-colors opacity-70 hover:opacity-100 ${D?"text-white hover:text-cyan-400":"text-neutral-700 hover:text-black"}`,title:"Previous Track (←)","aria-label":"Previous Track",children:i.jsx(vg,{className:"w-5 h-5 fill-current"})}),i.jsx("button",{id:"player-play-pause-btn",onClick:Ma,className:"w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-black hover:bg-cyan-300 flex items-center justify-center font-bold text-xl shadow-xl hover:scale-105 active:scale-95 transition-all",title:w?"Pause (Space)":"Play (Space)","aria-label":w?"Pause":"Play",children:w?i.jsx(jn,{className:"w-5 h-5 fill-current"}):i.jsx(aa,{className:"w-5 h-5 fill-current translate-x-0.5"})}),i.jsx("button",{id:"player-next-btn",onClick:Nn,className:`p-1.5 rounded-full transition-colors opacity-70 hover:opacity-100 ${D?"text-white hover:text-cyan-400":"text-neutral-700 hover:text-black"}`,title:"Next Track (→)","aria-label":"Next Track",children:i.jsx(kg,{className:"w-5 h-5 fill-current"})}),i.jsx("button",{id:"player-repeat-btn",onClick:()=>nt(!L),className:`p-1.5 rounded-full transition-colors hidden sm:block ${L?"text-cyan-400 font-bold":D?"text-white/40 hover:text-white":"text-neutral-400 hover:text-black"}`,title:L?"Repeat Active":"Enable Repeat","aria-label":"Repeat",children:i.jsx(fg,{className:"w-4 h-4"})})]}),i.jsxs("div",{className:"flex items-center gap-2 text-[10px] sm:text-xs font-mono font-bold",children:[i.jsx("span",{className:"text-cyan-400",children:rl(Ot)}),i.jsx("span",{className:"text-white/30",children:"/"}),i.jsx("span",{className:D?"text-white/40":"text-neutral-400",children:rl(lt)}),i.jsxs("span",{className:"hidden lg:inline-flex items-center gap-1 text-[10px] text-white/40 font-normal ml-2",children:[i.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"Space"}),i.jsx("span",{children:"Play"}),i.jsx("span",{className:"text-white/20",children:"•"}),i.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"←"}),i.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"→"}),i.jsx("span",{children:"Tracks"})]})]})]}),i.jsxs("div",{className:"flex items-center gap-2 sm:gap-4",children:[i.jsxs("div",{className:"hidden md:flex items-center gap-2.5 w-36 lg:w-48",children:[i.jsx("span",{className:`text-[10px] font-bold tracking-wider ${D?"text-white/40":"text-neutral-400"}`,children:"VOL"}),i.jsx("button",{onClick:Si,className:`p-1 rounded-md transition-colors ${D?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,"aria-label":ge?"Unmute":"Mute",children:ge||Ae===0?i.jsx(Bg,{className:"w-3.5 h-3.5 text-cyan-400"}):i.jsx(Yg,{className:"w-3.5 h-3.5"})}),i.jsx("div",{className:"flex-1 flex items-center",children:i.jsx("input",{id:"player-volume-slider",type:"range",min:"0",max:"100",value:ge?0:Ae,onChange:ul,className:"w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-cyan-400","aria-label":"Volume slider"})})]}),i.jsxs("button",{id:"player-queue-modal-btn",onClick:()=>U(!I),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${I?"bg-cyan-500 border-cyan-400 text-black font-bold shadow-lg shadow-cyan-500/25":D?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"Playlist Queue & Up Next","aria-label":"Toggle Playlist Queue",children:[i.jsx(rf,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden sm:inline text-[11px] uppercase tracking-wider",children:"Queue"}),i.jsx("span",{className:"text-[10px] px-1.5 py-0.2 rounded-full bg-cyan-400/20 text-cyan-300 font-mono",children:ee.length})]}),!V&&i.jsxs("button",{id:"player-video-modal-btn",onClick:()=>Le(!be),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${be?"bg-cyan-500 border-cyan-400 text-black font-bold":D?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"Open Video View","aria-label":"Toggle Video Mode",children:[i.jsx(ji,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"Video"})]}),O&&i.jsxs("button",{id:"player-lyrics-btn",onClick:()=>O(r),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${D?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"View Full Lyrics","aria-label":"View Full Song Lyrics",children:[i.jsx(nn,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"Lyrics"})]}),i.jsxs("button",{id:"player-share-current-btn",onClick:()=>d(r),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${D?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-black hover:bg-neutral-200"}`,title:"Share Song","aria-label":"Share current song",children:[i.jsx(_t,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden sm:inline text-[11px] uppercase tracking-wider",children:"Share"})]})]})]})})]}),I&&i.jsxs("div",{id:"player-queue-drawer",className:`fixed bottom-24 sm:bottom-28 right-2 sm:right-6 w-[calc(100vw-16px)] sm:w-96 md:w-[420px] max-h-[70vh] z-50 rounded-2xl border shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden transition-all ${D?"bg-neutral-950/95 border-white/15 text-white shadow-cyan-950/40":"bg-white/95 border-neutral-200 text-neutral-900 shadow-xl"}`,children:[i.jsxs("div",{className:"p-3.5 sm:p-4 border-b border-white/10 flex items-center justify-between",children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(rf,{className:"w-4 h-4 text-cyan-400"}),i.jsx("h3",{className:"font-bold text-sm tracking-wide",children:"Playlist Queue"}),i.jsxs("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold",children:[ee.length," Songs"]})]}),i.jsx("button",{onClick:()=>U(!1),className:`p-1.5 rounded-full hover:bg-white/10 transition-colors ${D?"text-white/60 hover:text-white":"text-neutral-500 hover:text-neutral-900"}`,"aria-label":"Close Queue",children:i.jsx(on,{className:"w-4 h-4"})})]}),i.jsxs("div",{className:"p-2 border-b border-white/10 flex items-center gap-1.5 bg-black/20 text-xs",children:[i.jsxs("button",{onClick:()=>P("current"),className:`flex-1 py-1.5 px-2 rounded-lg font-semibold text-center transition-all ${G==="current"?"bg-cyan-500 text-black font-bold shadow-sm":D?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:["Current (",x.length,")"]}),(j==null?void 0:j.youtube)&&i.jsxs("button",{onClick:()=>{P("youtube"),v&&v("youtube")},className:`flex-1 py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${G==="youtube"?"bg-cyan-500 text-black font-bold shadow-sm":D?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[i.jsx(fo,{className:"w-3 h-3 text-red-500"}),i.jsxs("span",{children:["YouTube (",j.youtube.length,")"]})]}),(j==null?void 0:j.suno)&&i.jsxs("button",{onClick:()=>{P("suno"),v&&v("suno")},className:`flex-1 py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${G==="suno"?"bg-cyan-500 text-black font-bold shadow-sm":D?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[i.jsx(Ya,{className:"w-3 h-3 text-cyan-400"}),i.jsxs("span",{children:["Suno (",j.suno.length,")"]})]})]}),i.jsx("div",{className:"flex-1 overflow-y-auto p-2 space-y-1 max-h-[50vh] divide-y divide-white/5",children:ee.map((z,B)=>{const re=(r==null?void 0:r.id)===z.id;return i.jsxs("div",{onClick:()=>{N(z),_(!0)},className:`p-2 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-all ${re?D?"bg-cyan-500/20 border border-cyan-400/40 text-white shadow-sm":"bg-cyan-50 border border-cyan-300 text-cyan-950 font-medium":D?"hover:bg-white/5 text-white/80 hover:text-white":"hover:bg-neutral-100 text-neutral-800"}`,children:[i.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[i.jsx("span",{className:"font-mono text-[10px] opacity-40 w-4 text-center shrink-0",children:re?i.jsx("span",{className:"text-cyan-400 font-bold",children:"▶"}):(z.index||B+1).toString().padStart(2,"0")}),i.jsx("div",{className:"w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-neutral-900",children:i.jsx("img",{src:z.thumbnail,alt:z.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"})}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("p",{className:"text-xs font-bold truncate leading-tight",children:z.title}),i.jsx("p",{className:`text-[10px] truncate ${D?"text-white/50":"text-neutral-500"}`,children:z.artist})]})]}),i.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[re&&w&&i.jsxs("div",{className:"flex items-end gap-0.5 h-2.5",children:[i.jsx("span",{className:"w-0.5 bg-cyan-400 animate-eq-1"}),i.jsx("span",{className:"w-0.5 bg-cyan-300 animate-eq-2"}),i.jsx("span",{className:"w-0.5 bg-purple-400 animate-eq-3"})]}),i.jsx("span",{className:"font-mono text-[10px] opacity-60",children:z.duration})]})]},`${z.id}-${B}`)})})]})]})},Rg=({track:r,isOpen:x,onClose:N,isDarkMode:d})=>{const[O,D]=E.useState(!1);if(!x||!r)return null;const w=typeof window<"u"?window.location.href:"",_=r.youtubeUrl||w,j=`Check out "${r.title}" by DomInNATEly! 🎸🔥`,v=async()=>{try{navigator.clipboard&&(await navigator.clipboard.writeText(_),D(!0),setTimeout(()=>D(!1),2500))}catch{const q=document.createElement("textarea");q.value=_,document.body.appendChild(q),q.select(),document.execCommand("copy"),document.body.removeChild(q),D(!0),setTimeout(()=>D(!1),2500)}},W=async()=>{if(navigator.share)try{await navigator.share({title:`${r.title} - DomInNATEly`,text:j,url:_})}catch{}},V=encodeURIComponent(_),H=encodeURIComponent(`${j} ${_}`),Z=encodeURIComponent(`${r.title} - DomInNATEly`),oe=[{name:"X (Twitter)",url:`https://twitter.com/intent/tweet?text=${H}`,color:"bg-black text-white hover:bg-neutral-800 border-neutral-700",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})})},{name:"Facebook",url:`https://www.facebook.com/sharer/sharer.php?u=${V}`,color:"bg-[#1877F2] text-white hover:bg-[#166fe5] border-transparent",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"})})},{name:"WhatsApp",url:`https://api.whatsapp.com/send?text=${H}`,color:"bg-[#25D366] text-white hover:bg-[#20ba59] border-transparent",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"})})},{name:"Reddit",url:`https://reddit.com/submit?url=${V}&title=${Z}`,color:"bg-[#FF4500] text-white hover:bg-[#e03d00] border-transparent",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.56 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.688-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"})})},{name:"Telegram",url:`https://t.me/share/url?url=${V}&text=${H}`,color:"bg-[#229ED9] text-white hover:bg-[#1f8ec4] border-transparent",icon:i.jsx(gg,{className:"w-4 h-4 fill-current"})}];return i.jsx("div",{id:"share-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity",onClick:N,children:i.jsxs("div",{id:"share-modal-container",className:`w-full max-w-md rounded-2xl border shadow-2xl p-6 relative transition-all ${d?"bg-[#0a0a0a] border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:q=>q.stopPropagation(),children:[i.jsx("button",{id:"close-share-modal",onClick:N,className:`absolute top-4 right-4 p-1.5 rounded-full transition-colors ${d?"text-white/40 hover:text-white hover:bg-white/10":"text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"}`,"aria-label":"Close modal",children:i.jsx(on,{className:"w-5 h-5"})}),i.jsxs("div",{className:"flex items-start gap-3.5 mb-5",children:[i.jsx("div",{className:"relative w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-black shadow-md",children:i.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"})}),i.jsxs("div",{className:"min-w-0 flex-1 pr-6",children:[i.jsxs("div",{className:"flex items-center gap-1.5 text-xs text-cyan-400 font-bold uppercase tracking-wider mb-0.5",children:[i.jsx(_t,{className:"w-3.5 h-3.5"}),"Share Track"]}),i.jsx("h3",{className:"font-bold text-base leading-snug truncate",children:r.title}),i.jsxs("p",{className:`text-xs ${d?"text-white/50":"text-neutral-500"}`,children:["by ",i.jsx("span",{className:"font-medium text-cyan-400",children:r.artist})," • ",r.duration]})]})]}),i.jsxs("div",{className:"mb-5",children:[i.jsx("label",{className:`block text-xs font-bold uppercase tracking-wider mb-1.5 ${d?"text-white/50":"text-neutral-600"}`,children:"Track Link"}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("input",{id:"share-link-input",type:"text",readOnly:!0,value:_,className:`flex-1 text-xs px-3 py-2.5 rounded-xl border font-mono truncate focus:outline-hidden ${d?"bg-black/60 border-white/10 text-cyan-300":"bg-neutral-50 border-neutral-300 text-neutral-800"}`}),i.jsx("button",{id:"copy-track-link-btn",onClick:v,className:`px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shrink-0 ${O?"bg-emerald-500 text-black":"bg-cyan-500 hover:bg-cyan-400 text-black shadow-md shadow-cyan-500/20"}`,children:O?i.jsxs(i.Fragment,{children:[i.jsx(il,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Copied"})]}):i.jsxs(i.Fragment,{children:[i.jsx(sl,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Copy"})]})})]})]}),i.jsxs("div",{children:[i.jsx("label",{className:`block text-xs font-bold uppercase tracking-wider mb-2.5 ${d?"text-white/50":"text-neutral-600"}`,children:"Share on Social Networks"}),i.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2.5",children:[oe.map(q=>i.jsxs("a",{href:q.url,target:"_blank",rel:"noopener noreferrer",className:`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border shadow-xs transition-transform active:scale-95 ${q.color}`,children:[q.icon,i.jsx("span",{children:q.name})]},q.name)),i.jsxs("a",{href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#FF0000] text-white hover:bg-[#d90000] shadow-xs active:scale-95 transition-transform",children:[i.jsx(Ni,{className:"w-4 h-4 fill-current"}),i.jsx("span",{children:"YouTube"})]})]})]}),typeof navigator<"u"&&"share"in navigator&&i.jsx("div",{className:"mt-4 pt-4 border-t border-white/10",children:i.jsxs("button",{id:"native-device-share-btn",onClick:W,className:`w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border transition-all ${d?"bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-cyan-400":"bg-neutral-100 border-neutral-300 text-neutral-800 hover:bg-neutral-200"}`,children:[i.jsx(_t,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"Open Device Share Sheet"})]})})]})})},$r=({lyrics:r,title:x,artist:N,isDarkMode:d,maxHeight:O="max-h-[360px]",compact:D=!1})=>{const[w,_]=E.useState(!1),j=()=>{r&&(navigator.clipboard.writeText(r),_(!0),setTimeout(()=>_(!1),2e3))};if(!r||r.trim()==="")return i.jsxs("div",{className:"py-10 text-center text-xs opacity-60 flex flex-col items-center justify-center gap-2",children:[i.jsx(nn,{className:"w-6 h-6 opacity-40 text-cyan-400"}),i.jsx("p",{children:"No written lyrics available for this track."})]});const v=r.split(`
`);return i.jsxs("div",{className:"w-full flex flex-col",children:[i.jsxs("div",{className:"flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10",children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(nn,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono",children:"Full Song Lyrics"})]}),i.jsx("button",{onClick:j,className:`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 transition-all ${w?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":d?"bg-white/5 hover:bg-white/10 text-white/80 border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-300"}`,title:"Copy lyrics to clipboard","aria-label":"Copy lyrics",children:w?i.jsxs(i.Fragment,{children:[i.jsx(il,{className:"w-3 h-3 text-emerald-400"}),i.jsx("span",{children:"Copied!"})]}):i.jsxs(i.Fragment,{children:[i.jsx(sl,{className:"w-3 h-3 opacity-70"}),i.jsx("span",{children:"Copy"})]})})]}),i.jsx("div",{className:`overflow-y-auto pr-2 space-y-2 ${O} custom-scrollbar font-mono ${D?"text-[11px] leading-relaxed":"text-xs sm:text-sm leading-relaxed"}`,children:v.map((W,V)=>{const H=W.trim();if(!H)return i.jsx("div",{className:"h-2"},V);if(H.startsWith("**[")||H.startsWith("[")||H.endsWith("]**")||H.endsWith("]")){const oe=H.replace(/\*\*/g,"");return i.jsx("div",{className:"pt-2 pb-0.5 text-cyan-400 font-bold uppercase tracking-wider text-[11px] sm:text-xs",children:i.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 inline-block",children:oe})},V)}return i.jsx("p",{className:`${d?"text-white/80":"text-neutral-800"} hover:text-cyan-300 transition-colors select-text`,children:H},V)})})]})},Hg=({track:r,isOpen:x,onClose:N,isPlaying:d,isCurrentTrack:O,onPlay:D,onOpenShare:w,isDarkMode:_})=>!x||!r?null:i.jsx("div",{id:"track-detail-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md",onClick:N,children:i.jsxs("div",{id:"track-detail-container",className:`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden transition-all relative ${_?"bg-[#0a0a0a] border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:j=>j.stopPropagation(),children:[i.jsx("button",{id:"close-track-detail-btn",onClick:N,className:"absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white border border-white/10 backdrop-blur-sm transition-colors","aria-label":"Close track details",children:i.jsx(on,{className:"w-5 h-5"})}),i.jsxs("div",{className:"relative aspect-video w-full bg-black",children:[i.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),i.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent"}),i.jsxs("div",{className:"absolute bottom-4 left-6 flex items-center gap-3",children:[i.jsx("button",{onClick:()=>D(r),className:"w-12 h-12 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black flex items-center justify-center shadow-xl shadow-cyan-950/60 font-bold transform active:scale-95 transition-transform",children:O&&d?i.jsx(jn,{className:"w-5 h-5 fill-current"}):i.jsx(aa,{className:"w-5 h-5 fill-current translate-x-0.5"})}),i.jsxs("div",{children:[i.jsxs("span",{className:"text-xs uppercase font-mono font-bold text-cyan-400",children:["Track #",r.index.toString().padStart(2,"0")]}),i.jsx("h2",{className:"text-xl font-bold leading-tight drop-shadow-md text-white",children:r.title})]})]})]}),i.jsxs("div",{className:"p-6",children:[i.jsxs("div",{className:`flex items-center justify-between gap-4 pb-4 border-b ${_?"border-white/10":"border-neutral-200"}`,children:[i.jsxs("div",{children:[i.jsx("p",{className:"text-xs text-white/40",children:"Artist / Band"}),i.jsx("p",{className:"text-sm font-bold text-cyan-400",children:r.artist})]}),i.jsxs("div",{children:[i.jsx("p",{className:"text-xs text-white/40",children:"Duration"}),i.jsxs("p",{className:"text-sm font-mono font-semibold flex items-center gap-1 text-cyan-400",children:[i.jsx(cf,{className:"w-3.5 h-3.5"}),r.duration]})]}),i.jsxs("div",{children:[i.jsx("p",{className:"text-xs text-white/40",children:"Category"}),i.jsx("p",{className:"text-sm font-semibold capitalize text-white/90",children:r.category})]})]}),r.description&&i.jsxs("div",{className:"mt-4",children:[i.jsx("h4",{className:"text-xs uppercase font-semibold tracking-wider text-white/40 mb-1.5",children:"Track Background"}),i.jsx("p",{className:`text-sm leading-relaxed ${_?"text-white/70":"text-neutral-700"}`,children:r.description})]}),i.jsx("div",{className:`mt-4 p-4 rounded-2xl border ${_?"bg-white/5 border-white/10":"bg-neutral-50 border-neutral-200"}`,children:i.jsx($r,{lyrics:Zr(r),title:r.title,artist:r.artist,isDarkMode:_,maxHeight:"max-h-[280px]"})}),i.jsxs("div",{className:"mt-6 flex items-center gap-3",children:[i.jsxs("button",{onClick:()=>w(r),className:"flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95",children:[i.jsx(_t,{className:"w-4 h-4"}),i.jsx("span",{children:"Share Song"})]}),i.jsxs("a",{href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:`py-2.5 px-4 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${_?"bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-cyan-400":"bg-neutral-100 border-neutral-300 text-neutral-800 hover:bg-neutral-200"}`,children:[i.jsx(Ni,{className:"w-4 h-4 text-[#FF0000]"}),i.jsx("span",{children:"Watch on YouTube"})]})]})]})]})}),qg=({track:r,isOpen:x,onClose:N,isDarkMode:d,isPlaying:O=!1,isCurrentTrack:D=!1,onPlay:w,onOpenShare:_})=>{if(!x||!r)return null;const j=Zr(r),v="thumbnail"in r?r.thumbnail:r.image;return i.jsx("div",{id:"lyrics-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md transition-all duration-300",onClick:N,children:i.jsxs("div",{id:"lyrics-modal-container",className:`relative w-full max-w-2xl max-h-[85vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden transition-all ${d?"bg-neutral-950/95 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:W=>W.stopPropagation(),children:[i.jsxs("div",{className:"p-4 sm:p-5 border-b border-white/10 flex items-center justify-between gap-3 bg-black/30",children:[i.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[v&&i.jsx("img",{src:v,alt:r.title,className:"w-12 h-12 rounded-xl object-cover shrink-0 border border-white/10 shadow-md",referrerPolicy:"no-referrer"}),i.jsxs("div",{className:"min-w-0",children:[i.jsxs("span",{className:"text-[10px] font-mono uppercase font-bold text-cyan-400",children:["Track #",r.index," • ","isSuno"in r&&r.isSuno?"Suno AI Collection":"YouTube Media"]}),i.jsx("h3",{className:"text-base sm:text-lg font-black truncate leading-tight",children:r.title}),i.jsx("p",{className:`text-xs truncate ${d?"text-white/60":"text-neutral-500"}`,children:r.artist})]})]}),i.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[w&&i.jsx("button",{onClick:()=>w(r),className:"w-10 h-10 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black flex items-center justify-center font-bold shadow-md transition-all transform active:scale-95",title:D&&O?"Pause":"Play","aria-label":D&&O?"Pause":"Play",children:D&&O?i.jsx(jn,{className:"w-4 h-4 fill-current"}):i.jsx(aa,{className:"w-4 h-4 fill-current translate-x-0.5"})}),i.jsx("button",{onClick:N,className:"p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors","aria-label":"Close lyrics modal",children:i.jsx(on,{className:"w-4 h-4"})})]})]}),i.jsx("div",{className:"p-4 sm:p-6 overflow-y-auto flex-1 custom-scrollbar",children:i.jsx($r,{lyrics:j,title:r.title,artist:r.artist,isDarkMode:d,maxHeight:"max-h-[50vh]"})}),i.jsxs("div",{className:"p-3.5 sm:p-4 border-t border-white/10 bg-black/40 flex items-center justify-between gap-3 text-xs",children:[i.jsxs("div",{className:"flex items-center gap-1.5 text-white/50 text-[11px] font-mono",children:[i.jsx(Jr,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"DomInNATEly Official Lyrics"})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[_&&i.jsxs("button",{onClick:()=>_(r),className:"px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-all",children:[i.jsx(_t,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"Share"})]}),i.jsx("button",{onClick:N,className:"px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all",children:"Done"})]})]})]})})},Lg=({track:r,isPlaying:x,isCurrentTrack:N,onPlay:d,isDarkMode:O})=>i.jsxs("div",{id:`suno-track-card-${r.id}`,className:`group relative rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden ${N?O?"bg-white/[0.08] border-cyan-500/50 shadow-lg shadow-cyan-500/10":"bg-cyan-50/70 border-cyan-400 shadow-md":O?"bg-neutral-900/60 border-white/5 hover:border-white/20 hover:bg-neutral-900/90":"bg-white border-neutral-200 hover:border-neutral-300 shadow-sm"}`,children:[i.jsxs("div",{onClick:()=>d(r),className:"relative aspect-square w-full overflow-hidden bg-neutral-950 cursor-pointer",children:[i.jsx("img",{src:r.image,alt:r.title,className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",loading:"lazy"}),i.jsxs("div",{className:"absolute top-3 left-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white font-mono text-[11px] font-bold border border-white/10",children:["#",r.index]}),i.jsx("div",{className:"absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-cyan-300 font-mono text-[11px] font-bold border border-white/10",children:r.durationFormatted}),i.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-95 transition-opacity"}),i.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:i.jsx("button",{type:"button",onClick:D=>{D.stopPropagation(),d(r)},"aria-label":N&&x?"Pause track":"Play track",className:`w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all transform duration-300 active:scale-95 ${N&&x?"bg-cyan-400 text-black shadow-cyan-500/50 scale-105 ring-4 ring-cyan-400/40":"bg-white/90 text-black hover:bg-cyan-400 opacity-90 group-hover:opacity-100 group-hover:scale-110 shadow-lg"}`,children:N&&x?i.jsx(jn,{className:"w-6 h-6 fill-current"}):i.jsx(aa,{className:"w-6 h-6 fill-current translate-x-0.5"})})}),N&&x&&i.jsxs("div",{className:"absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-cyan-400/40 flex items-center gap-1",children:[i.jsx("div",{className:"w-1 h-3 bg-cyan-400 animate-pulse"}),i.jsx("div",{className:"w-1 h-4 bg-cyan-400 animate-pulse delay-75"}),i.jsx("div",{className:"w-1 h-2 bg-cyan-400 animate-pulse delay-150"}),i.jsx("span",{className:"text-[10px] font-mono font-bold text-cyan-300 ml-1 uppercase",children:"Playing"})]})]}),i.jsx("div",{onClick:()=>d(r),className:"p-3.5 sm:p-4 cursor-pointer",children:i.jsx("h3",{className:`font-bold text-sm sm:text-base leading-snug line-clamp-1 transition-colors ${N?O?"text-cyan-400":"text-cyan-600":O?"text-white hover:text-cyan-400":"text-neutral-900 hover:text-cyan-600"}`,title:r.title,children:r.title})})]}),Gg=({track:r,onClose:x,isDarkMode:N,onPlayTrack:d,isPlaying:O,isCurrentTrack:D})=>{const[w,_]=E.useState(!1);if(!r)return null;const j=()=>{navigator.clipboard.writeText(r.lyrics||""),_(!0),setTimeout(()=>_(!1),2e3)},v=W=>{if(!W||W.trim()==="")return i.jsx("div",{className:"py-12 text-center text-sm opacity-60",children:"Instrumental or no written lyrics provided for this track."});const V=W.split(`
`);return i.jsx("div",{className:"space-y-2 font-mono text-xs sm:text-sm leading-relaxed",children:V.map((H,Z)=>{const oe=H.trim(),q=oe.startsWith("**[")||oe.startsWith("[")||oe.endsWith("]**")||oe.endsWith("]"),Ne=oe.startsWith("*")&&oe.endsWith("*");return q?i.jsx("div",{className:"pt-3 pb-1 text-cyan-400 font-bold tracking-wider uppercase text-[11px] sm:text-xs",children:oe.replace(/\*\*/g,"")},Z):oe?i.jsx("div",{className:`${Ne?"italic opacity-80":N?"text-white/90":"text-neutral-800"}`,children:oe.replace(/\*\*/g,"").replace(/\*/g,"")},Z):i.jsx("div",{className:"h-2"},Z)})})};return i.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md transition-opacity",onClick:x,children:i.jsxs("div",{className:`relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl border overflow-hidden ${N?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:W=>W.stopPropagation(),children:[i.jsxs("div",{className:`p-4 sm:p-5 border-b flex items-center justify-between gap-4 ${N?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[i.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[i.jsx("img",{src:r.image,alt:r.title,className:"w-12 h-12 rounded-lg object-cover shadow border border-white/10"}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h3",{className:"font-bold text-base sm:text-lg truncate tracking-tight",children:r.title}),i.jsxs("p",{className:"text-xs text-cyan-400 font-medium truncate",children:[r.artist," • ",r.durationFormatted]})]})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsxs("button",{onClick:j,className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${N?"bg-white/5 border-white/10 hover:bg-white/10 text-white/80":"bg-white border-neutral-300 hover:bg-neutral-100 text-neutral-700"}`,title:"Copy Lyrics",children:[w?i.jsx(il,{className:"w-3.5 h-3.5 text-emerald-400"}):i.jsx(sl,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:w?"Copied":"Copy"})]}),i.jsxs("a",{href:r.sunoUrl,target:"_blank",rel:"noopener noreferrer",className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${N?"bg-white/5 border-white/10 hover:text-cyan-400 hover:border-cyan-400/40 text-white/80":"bg-white border-neutral-300 hover:text-cyan-600 text-neutral-700"}`,title:"Open on Suno.com",children:[i.jsx("span",{className:"hidden sm:inline",children:"Suno"}),i.jsx(Ge,{className:"w-3.5 h-3.5"})]}),i.jsx("button",{onClick:x,className:`p-2 rounded-lg transition-colors ${N?"hover:bg-white/10 text-white/70":"hover:bg-neutral-200 text-neutral-600"}`,"aria-label":"Close",children:i.jsx(on,{className:"w-5 h-5"})})]})]}),r.tags&&r.tags.length>0&&i.jsxs("div",{className:`px-5 py-2.5 border-b flex flex-wrap gap-1.5 text-[11px] ${N?"border-white/5 bg-black/40":"border-neutral-100 bg-neutral-100/50"}`,children:[i.jsx("span",{className:"opacity-50 uppercase tracking-wider text-[10px] self-center mr-1 font-mono",children:"Styles:"}),r.tags.map((W,V)=>i.jsx("span",{className:`px-2 py-0.5 rounded-full border ${N?"bg-white/5 border-white/10 text-white/80":"bg-white border-neutral-200 text-neutral-700"}`,children:W},V))]}),i.jsx("div",{className:"flex-1 overflow-y-auto p-5 sm:p-6 custom-scrollbar",children:v(r.lyrics)}),i.jsxs("div",{className:`p-4 border-t flex items-center justify-between gap-3 text-xs ${N?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[i.jsxs("div",{className:"flex items-center gap-2 text-white/50 text-[11px]",children:[i.jsx(Ya,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"AI-generated vocals and production via Suno v4.5"})]}),d&&i.jsxs("button",{onClick:()=>d(r),className:"px-4 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20",children:[i.jsx(Jr,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:D&&O?"Pause Audio":"Play Audio"})]})]})]})})},Wg=({track:r,onClose:x,isDarkMode:N})=>{const[d,O]=E.useState("embed");return r?i.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md transition-all",onClick:x,children:i.jsxs("div",{className:`relative w-full max-w-sm sm:max-w-[390px] flex flex-col rounded-2xl shadow-2xl border overflow-hidden max-h-[95vh] ${N?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:D=>D.stopPropagation(),children:[i.jsxs("div",{className:`p-4 border-b flex items-center justify-between gap-3 ${N?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[i.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[i.jsx("div",{className:"w-9 h-9 rounded-lg overflow-hidden border border-white/10 flex-shrink-0",children:i.jsx("img",{src:r.image,alt:r.title,className:"w-full h-full object-cover"})}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h3",{className:"font-bold text-sm sm:text-base truncate tracking-tight",children:r.title}),i.jsx("p",{className:"text-[11px] text-cyan-400 font-mono truncate",children:r.artist})]})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsxs("div",{className:`flex items-center p-1 rounded-lg border text-xs font-semibold ${N?"bg-black/50 border-white/10":"bg-neutral-100 border-neutral-300"}`,children:[i.jsxs("button",{onClick:()=>O("embed"),className:`px-2.5 py-1 rounded-md transition-all flex items-center gap-1.5 ${d==="embed"?"bg-cyan-500 text-black font-bold shadow-sm":N?"text-white/70 hover:text-white":"text-neutral-600 hover:text-black"}`,children:[i.jsx(df,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Suno Embed"})]}),i.jsxs("button",{onClick:()=>O("video"),className:`px-2.5 py-1 rounded-md transition-all flex items-center gap-1.5 ${d==="video"?"bg-cyan-500 text-black font-bold shadow-sm":N?"text-white/70 hover:text-white":"text-neutral-600 hover:text-black"}`,children:[i.jsx(Tg,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Video MP4"})]})]}),i.jsx("a",{href:r.sunoUrl,target:"_blank",rel:"noopener noreferrer",className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${N?"bg-white/5 border-white/10 hover:text-cyan-400 hover:border-cyan-400/40 text-white/80":"bg-white border-neutral-300 hover:text-cyan-600 text-neutral-700"}`,title:"Open song on Suno",children:i.jsx(Ge,{className:"w-3.5 h-3.5"})}),i.jsx("button",{onClick:x,className:`p-2 rounded-lg transition-colors ${N?"hover:bg-white/10 text-white/70":"hover:bg-neutral-200 text-neutral-600"}`,"aria-label":"Close",children:i.jsx(on,{className:"w-5 h-5"})})]})]}),i.jsx("div",{className:"relative w-full aspect-[9/16] max-h-[72vh] bg-black flex items-center justify-center overflow-hidden",children:d==="embed"?i.jsx("iframe",{src:encodeURI(r.embedUrl||""),title:`Suno Embed - ${r.title}`,className:"w-full h-full border-0",allow:"autoplay",loading:"lazy"}):i.jsx("video",{src:encodeURI(r.videoUrl||""),controls:!0,autoPlay:!0,playsInline:!0,className:"w-full h-full object-cover bg-black",poster:r.image})}),i.jsxs("div",{className:`p-3.5 border-t flex items-center justify-between text-xs ${N?"border-white/10 bg-white/5 text-white/60":"border-neutral-200 bg-neutral-50 text-neutral-600"}`,children:[i.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[i.jsx(Ya,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"Interactive player hosted by Suno.ai"})]}),i.jsxs("a",{href:"https://suno.com/playlist/26af3597-73d4-491c-a9b3-aac9a0d55c82",target:"_blank",rel:"noopener noreferrer",className:"hover:text-cyan-400 underline underline-offset-2 flex items-center gap-1 font-mono text-[11px]",children:[i.jsx("span",{children:"DomInNATEly Top Hits Playlist"}),i.jsx(Ge,{className:"w-3 h-3"})]})]})]})}):null},Fg=({track:r,isOpen:x,onClose:N,isDarkMode:d})=>{const[O,D]=E.useState(!1),[w,_]=E.useState(!1);if(!x)return null;const j=r?r.sunoUrl:wt.url,v=r?r.title:wt.name,W=r?r.artist:`Curated playlist by ${wt.user_display_name}`,V=async()=>{try{await navigator.clipboard.writeText(j),D(!0),setTimeout(()=>D(!1),2e3)}catch{}},H=async()=>{try{await navigator.clipboard.writeText(wt.url),_(!0),setTimeout(()=>_(!1),2e3)}catch{}},Z=async()=>{if(navigator.share)try{await navigator.share({title:`${v} - DomInNATEly`,text:`Listen to "${v}" on Suno!`,url:j})}catch{}};return i.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity",onClick:N,children:i.jsxs("div",{className:`relative w-full max-w-md rounded-2xl p-6 shadow-2xl border ${d?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:oe=>oe.stopPropagation(),children:[i.jsxs("div",{className:"flex items-start justify-between mb-4",children:[i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",children:i.jsx(_t,{className:"w-5 h-5"})}),i.jsxs("div",{children:[i.jsx("h3",{className:"font-bold text-base",children:r?"Share Track":"Share Playlist"}),i.jsx("p",{className:"text-xs opacity-60",children:"Spread the sound of DomInNATEly"})]})]}),i.jsx("button",{onClick:N,className:"p-1 rounded-lg hover:bg-white/10 transition-colors opacity-70 hover:opacity-100",children:i.jsx(on,{className:"w-5 h-5"})})]}),i.jsxs("div",{className:`p-3 rounded-xl border flex items-center gap-3 mb-5 ${d?"bg-white/5 border-white/10":"bg-neutral-50 border-neutral-200"}`,children:[i.jsx("img",{src:r?r.image:wt.cover,alt:v,className:"w-12 h-12 rounded-lg object-cover border border-white/10"}),i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsx("h4",{className:"font-bold text-sm truncate",children:v}),i.jsx("p",{className:"text-xs text-cyan-400 truncate",children:W})]})]}),i.jsxs("div",{className:"space-y-3",children:[i.jsxs("div",{children:[i.jsx("label",{className:"text-[11px] font-mono uppercase tracking-wider opacity-60 block mb-1.5",children:r?"Track Suno Link":"Playlist Suno Link"}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("input",{type:"text",readOnly:!0,value:j,className:`flex-1 px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none ${d?"bg-neutral-900 border-white/10 text-white/90":"bg-neutral-100 border-neutral-300 text-neutral-800"}`}),i.jsxs("button",{onClick:V,className:"px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20",children:[O?i.jsx(il,{className:"w-4 h-4 text-black"}):i.jsx(sl,{className:"w-4 h-4"}),i.jsx("span",{children:O?"Copied":"Copy"})]})]})]}),r&&i.jsxs("div",{children:[i.jsx("label",{className:"text-[11px] font-mono uppercase tracking-wider opacity-60 block mb-1.5",children:"DomInNATEly Top Hits Playlist Link"}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("input",{type:"text",readOnly:!0,value:wt.url,className:`flex-1 px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none ${d?"bg-neutral-900 border-white/10 text-white/90":"bg-neutral-100 border-neutral-300 text-neutral-800"}`}),i.jsxs("button",{onClick:H,className:`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${d?"bg-white/5 border-white/10 text-white hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[w?i.jsx(il,{className:"w-4 h-4 text-emerald-400"}):i.jsx(sl,{className:"w-4 h-4"}),i.jsx("span",{children:w?"Copied":"Copy"})]})]})]})]}),typeof navigator<"u"&&"share"in navigator&&i.jsxs("button",{onClick:Z,className:"w-full mt-4 py-2.5 rounded-xl border border-white/15 hover:border-cyan-400/50 flex items-center justify-center gap-2 text-xs font-bold transition-all",children:[i.jsx(_t,{className:"w-4 h-4 text-cyan-400"}),i.jsx("span",{children:"Open System Share Menu"})]}),i.jsxs("div",{className:"mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs",children:[i.jsxs("a",{href:wt.url,target:"_blank",rel:"noopener noreferrer",className:"text-cyan-400 hover:underline flex items-center gap-1 font-mono text-[11px]",children:[i.jsx("span",{children:"Open Playlist on Suno"}),i.jsx(Ge,{className:"w-3 h-3"})]}),i.jsx("button",{onClick:N,className:"opacity-60 hover:opacity-100 text-xs",children:"Close"})]})]})})},bf=({isDarkMode:r})=>i.jsxs("div",{id:"social-subscribe-banner",className:`relative overflow-hidden rounded-2xl border p-4 sm:p-5 mb-7 transition-all ${r?"bg-gradient-to-r from-neutral-900/90 via-black to-neutral-900/90 border-cyan-500/20 shadow-xl":"bg-gradient-to-r from-cyan-50/80 via-white to-pink-50/80 border-cyan-200/80 shadow-md"}`,children:[i.jsx("div",{className:"absolute top-0 right-1/4 w-72 h-36 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"}),i.jsx("div",{className:"absolute bottom-0 left-1/4 w-72 h-36 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),i.jsxs("div",{className:"relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4",children:[i.jsxs("div",{className:"flex items-start sm:items-center gap-3",children:[i.jsx("div",{className:`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border shadow-inner ${r?"bg-gradient-to-br from-pink-500/20 to-cyan-500/20 border-white/10 text-cyan-400":"bg-cyan-100 border-cyan-200 text-cyan-600"}`,children:i.jsx(ff,{className:"w-5 h-5 text-red-500 fill-red-500 animate-pulse"})}),i.jsxs("div",{children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1",children:[i.jsx(Ya,{className:"w-3.5 h-3.5"}),"Support the Music"]}),i.jsx("span",{className:`text-[10px] font-mono px-2 py-0.5 rounded-full border ${r?"bg-white/5 border-white/10 text-white/60":"bg-neutral-100 border-neutral-200 text-neutral-600"}`,children:"Official Channels"})]}),i.jsxs("h3",{className:"text-base sm:text-lg font-black tracking-tight leading-snug mt-0.5",children:["Please Like & Subscribe to my"," ",i.jsx("a",{href:"https://www.youtube.com/@DomInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-red-500 hover:underline inline-flex items-center gap-0.5",children:"YouTube"})," ","and"," ",i.jsx("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline inline-flex items-center gap-0.5",children:"TikTok"})," ","channel!"]}),i.jsx("p",{className:`text-xs mt-0.5 ${r?"text-white/65":"text-neutral-600"}`,children:"Stream music, drop a like on videos, follow for upcoming track drops & connect across socials!"})]})]}),i.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[i.jsxs("a",{id:"cta-youtube-subscribe",href:"https://www.youtube.com/@DomInNATEly?sub_confirmation=1",target:"_blank",rel:"noopener noreferrer",className:"group px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-red-600 hover:bg-red-500 text-white flex items-center gap-1.5 shadow-md shadow-red-600/25 transition-transform active:scale-95 shrink-0",title:"Subscribe to DomInNATEly on YouTube",children:[i.jsx(Qy,{className:"w-3.5 h-3.5 fill-current group-hover:rotate-12 transition-transform"}),i.jsx("span",{children:"Subscribe YT"}),i.jsx(Ge,{className:"w-3 h-3 opacity-70"})]}),i.jsxs("a",{id:"cta-tiktok-follow",href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"group px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white flex items-center gap-1.5 shadow-md shadow-pink-600/25 transition-transform active:scale-95 shrink-0",title:"Follow DomInNATEly on TikTok",children:[i.jsx("span",{className:"text-sm",children:"🎵"}),i.jsx("span",{children:"Follow TikTok"}),i.jsx(Ge,{className:"w-3 h-3 opacity-70"})]}),i.jsx("div",{className:"flex flex-wrap items-center gap-1.5 pt-1 lg:pt-0",children:pf.map(x=>i.jsxs("a",{id:`social-link-${x.id}`,href:x.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-300 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100 hover:text-cyan-700"}`,title:`${x.label}: ${x.url}`,children:[i.jsx("span",{className:"text-xs",children:x.icon}),i.jsx("span",{className:"font-semibold text-[11px]",children:x.name}),i.jsx(Ge,{className:"w-2.5 h-2.5 opacity-50"})]},x.id))})]})]})]}),Kg=({isDarkMode:r,currentTrack:x,isPlaying:N,onPlayTrack:d,onTogglePlayPause:O,onTrackChange:D,onSwitchToYouTube:w})=>{const[_,j]=E.useState(""),[v,W]=E.useState("all"),[V,H]=E.useState("index"),[Z,oe]=E.useState("grid"),[q,Ne]=E.useState(null),[_e,Oe]=E.useState(null),[se,Ve]=E.useState(null),Ee=E.useMemo(()=>[{id:"all",label:"All Tracks"},{id:"alt-drill",label:"Alt-Drill & Trap"},{id:"rock",label:"Rock & Alt Pop"},{id:"hip-hop",label:"Rap & Hip-Hop"},{id:"duet",label:"Duets"},{id:"ballad",label:"Ballads & Acoustic"}],[]),Ae=E.useMemo(()=>{const K=wt.totalDurationSeconds,ae=Math.floor(K/3600),L=Math.floor(K%3600/60);return`${ae} hr ${L} min`},[]),J=E.useMemo(()=>{let K=[...bt];if(_.trim()!==""){const ae=_.toLowerCase().trim();K=K.filter(L=>L.title.toLowerCase().includes(ae)||L.artist.toLowerCase().includes(ae)||L.tags.some(nt=>nt.toLowerCase().includes(ae))||L.lyrics.toLowerCase().includes(ae))}return v!=="all"&&(K=K.filter(ae=>{const L=(ae.tags.join(" ")+" "+ae.title+" "+ae.lyrics).toLowerCase();return v==="alt-drill"?L.includes("drill")||L.includes("trap")||L.includes("dubstep"):v==="rock"?L.includes("rock")||L.includes("pop")||L.includes("punk"):v==="hip-hop"?L.includes("rap")||L.includes("hip-hop")||L.includes("hip hop"):v==="duet"?L.includes("duet")||L.includes("female vocals"):v==="ballad"?L.includes("ballad")||L.includes("acoustic")||L.includes("piano"):!0})),K.sort((ae,L)=>V==="title"?ae.title.localeCompare(L.title):V==="duration-desc"?L.duration-ae.duration:V==="duration-asc"?ae.duration-L.duration:ae.index-L.index),K},[_,v,V]),ge=()=>{J.length>0&&d(J[0])},He=()=>{if(J.length>0){const K=Math.floor(Math.random()*J.length);d(J[K])}};return i.jsxs("div",{className:"w-full flex flex-col",children:[i.jsxs("section",{id:"suno-hero-banner",className:`relative overflow-hidden rounded-3xl border mb-8 p-6 sm:p-8 md:p-10 transition-colors ${r?"bg-gradient-to-br from-neutral-900/90 via-black to-neutral-950 border-white/10 shadow-2xl":"bg-gradient-to-br from-cyan-50/80 via-white to-neutral-100 border-neutral-200 shadow-lg"}`,children:[i.jsx("div",{className:"absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"}),i.jsx("div",{className:"absolute -bottom-24 -left-24 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"}),i.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8",children:[i.jsxs("div",{className:"relative flex-shrink-0 group",children:[i.jsx("div",{className:"w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-neutral-900",children:i.jsx("img",{src:wt.cover,alt:wt.name,className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"})}),i.jsxs("div",{className:"absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-cyan-500 text-black font-mono font-bold text-[10px] tracking-wider uppercase shadow-lg shadow-cyan-500/30 flex items-center gap-1.5 whitespace-nowrap",children:[i.jsx(hf,{className:"w-3 h-3 fill-current"}),i.jsx("span",{children:"Suno Top Hits"})]})]}),i.jsxs("div",{className:"flex-1 text-center md:text-left flex flex-col justify-between",children:[i.jsxs("div",{children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3",children:[i.jsxs("span",{className:"px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-cyan-400/15 text-cyan-400 border border-cyan-400/30 flex items-center gap-1.5",children:[i.jsx(Ya,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Suno Playlist"})]}),i.jsxs("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:[bt.length," Official Tracks"]}),i.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:Ae})]}),i.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight",children:wt.name}),i.jsxs("div",{className:"mt-2 flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-xs sm:text-sm font-medium",children:[i.jsx("span",{className:"text-cyan-400 font-bold",children:wt.user_display_name}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"🎵 TikTok: @domInNATEly"}),i.jsx(Ge,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://www.youtube.com/@DomInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-red-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"▶️ YouTube: @DomInNATEly"}),i.jsx(Ge,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://nate-mina.github.io/Portfolio-CV/",target:"_blank",rel:"noopener noreferrer",className:"text-cyan-300 hover:underline flex items-center gap-1 font-mono text-xs",title:"About Nate Mina - Portfolio & CV",children:[i.jsx("span",{children:"👤 About Me"}),i.jsx(Ge,{className:"w-3 h-3"})]})]}),i.jsxs("p",{className:`mt-3 text-sm max-w-2xl leading-relaxed ${r?"text-white/70":"text-neutral-600"}`,children:[wt.description,". Stream the official Suno AI audio collection featuring high-fidelity guitars, dual vocal anthems, hard-hitting trap beats, and psychological lyricism."]})]}),i.jsxs("div",{className:"mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3",children:[i.jsxs("button",{id:"suno-play-all-btn",onClick:ge,className:"px-5 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-400/25 transition-transform active:scale-95",children:[i.jsx(aa,{className:"w-4 h-4 fill-current"}),i.jsx("span",{children:"Play All"})]}),i.jsxs("button",{id:"suno-shuffle-all-btn",onClick:He,className:`px-4 py-2.5 rounded-full border text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(Ii,{className:"w-4 h-4 text-cyan-400"}),i.jsx("span",{children:"Shuffle"})]}),i.jsxs("a",{id:"suno-open-official-btn",href:wt.url,target:"_blank",rel:"noopener noreferrer",className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[i.jsx("span",{children:"Open on Suno"}),i.jsx(Ge,{className:"w-3.5 h-3.5 opacity-70"})]}),w&&i.jsxs("button",{id:"switch-to-youtube-hero-btn",onClick:w,className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-red-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-red-700 hover:bg-neutral-200"}`,children:[i.jsx(fo,{className:"w-4 h-4 text-red-500"}),i.jsxs("span",{children:["Switch to YouTube Gallery (",Tt.length,")"]})]}),i.jsx("button",{onClick:()=>Ve(null),className:`p-2.5 rounded-full border transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,title:"Share Playlist",children:i.jsx(_t,{className:"w-4 h-4"})})]})]})]})]}),i.jsx(bf,{isDarkMode:r}),i.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6",children:[i.jsxs("div",{className:"relative flex-1 max-w-md",children:[i.jsx(gf,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50"}),i.jsx("input",{id:"suno-search-input",type:"text",placeholder:"Search Suno tracks, lyrics, styles...",value:_,onChange:K=>j(K.target.value),className:`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-colors ${r?"bg-neutral-900 border-white/10 text-white placeholder-white/40 focus:border-cyan-400/60":"bg-white border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-cyan-500"}`})]}),i.jsxs("div",{className:"flex items-center justify-between sm:justify-end gap-3",children:[i.jsxs("select",{id:"suno-sort-select",value:V,onChange:K=>H(K.target.value),className:`px-3 py-2 rounded-xl text-xs font-semibold border focus:outline-none cursor-pointer ${r?"bg-neutral-900 border-white/10 text-white":"bg-white border-neutral-300 text-neutral-800"}`,children:[i.jsxs("option",{value:"index",children:["Tracklist Order (#1 - #",bt.length,")"]}),i.jsx("option",{value:"title",children:"Title (A to Z)"}),i.jsx("option",{value:"duration-desc",children:"Duration (Longest first)"}),i.jsx("option",{value:"duration-asc",children:"Duration (Shortest first)"})]}),i.jsxs("div",{className:`flex items-center p-1 rounded-xl border ${r?"border-white/10 bg-white/5":"border-neutral-300 bg-neutral-100"}`,children:[i.jsxs("button",{id:"suno-view-grid",onClick:()=>oe("grid"),className:`p-1.5 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${Z==="grid"?"bg-cyan-500 text-black shadow-sm":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"Grid View",children:[i.jsx(mf,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"Grid"})]}),i.jsxs("button",{id:"suno-view-list",onClick:()=>oe("list"),className:`p-1.5 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${Z==="list"?"bg-cyan-500 text-black shadow-sm":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"List View",children:[i.jsx(yf,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"List"})]})]})]})]}),i.jsxs("div",{className:"flex items-center gap-2 overflow-x-auto pb-3 mb-6 custom-scrollbar",children:[Ee.map(K=>i.jsx("button",{id:`suno-filter-tag-${K.id}`,onClick:()=>W(K.id),className:`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${v===K.id?"bg-cyan-500 text-black border-cyan-400 font-bold shadow-md shadow-cyan-500/20":r?"bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white":"bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100"}`,children:K.label},K.id)),i.jsxs("span",{className:"text-[11px] font-mono opacity-50 ml-auto whitespace-nowrap",children:["Showing ",J.length," of ",bt.length," tracks"]})]}),J.length>0?Z==="grid"?i.jsx("div",{id:"suno-tracks-grid",className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",children:J.map(K=>i.jsx(Lg,{track:K,isPlaying:N,isCurrentTrack:(x==null?void 0:x.id)===K.id,onPlay:ae=>d(ae),onOpenLyrics:ae=>Ne(ae),onOpenEmbed:ae=>Oe(ae),onOpenShare:ae=>Ve(ae),isDarkMode:r},`${K.id}-${K.index}`))}):i.jsxs("div",{id:"suno-tracks-list",className:"flex flex-col gap-2.5",children:[i.jsxs("div",{className:`grid grid-cols-12 text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 ${r?"text-white/40":"text-neutral-500"}`,children:[i.jsx("div",{className:"col-span-1 text-center",children:"#"}),i.jsx("div",{className:"col-span-8 sm:col-span-9",children:"Track Name"}),i.jsx("div",{className:"col-span-3 sm:col-span-2 text-right",children:"Duration"})]}),J.map(K=>{const ae=(x==null?void 0:x.id)===K.id;return i.jsxs("div",{id:`suno-list-item-${K.id}`,onClick:()=>d(K),className:`group p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${ae?r?"bg-cyan-950/40 border-cyan-500/40 text-cyan-300":"bg-cyan-50 border-cyan-300 text-cyan-900":r?"bg-neutral-900/50 border-white/5 hover:border-white/15 hover:bg-neutral-900":"bg-white border-neutral-200 hover:border-neutral-300 shadow-sm"}`,children:[i.jsxs("div",{className:"grid grid-cols-12 items-center flex-1 min-w-0",children:[i.jsx("div",{className:"col-span-1 flex items-center justify-center font-mono text-xs opacity-60",children:ae&&N?i.jsx("div",{className:"w-3 h-3 rounded-full bg-cyan-400 animate-ping"}):i.jsx("span",{children:K.index})}),i.jsxs("div",{className:"col-span-8 sm:col-span-9 flex items-center gap-3 min-w-0 pr-3",children:[i.jsxs("div",{className:"relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-900",children:[i.jsx("img",{src:K.image,alt:K.title,className:"w-full h-full object-cover"}),i.jsx("div",{className:"absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity",children:i.jsx(aa,{className:"w-3.5 h-3.5 fill-white text-white"})})]}),i.jsx("div",{className:"min-w-0",children:i.jsx("h4",{className:`font-bold text-xs sm:text-sm truncate transition-colors ${ae?"text-cyan-400":"group-hover:text-cyan-400"}`,children:K.title})})]}),i.jsx("div",{className:"col-span-3 sm:col-span-2 text-right font-mono text-xs opacity-75",children:K.durationFormatted})]}),i.jsxs("div",{className:"flex items-center gap-1.5 ml-2",children:[i.jsx("button",{onClick:L=>{L.stopPropagation(),Ne(K)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Lyrics",children:i.jsx(nn,{className:"w-3.5 h-3.5"})}),i.jsx("button",{onClick:L=>{L.stopPropagation(),Oe(K)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Watch Video",children:i.jsx(ji,{className:"w-3.5 h-3.5"})}),i.jsx("button",{onClick:L=>{L.stopPropagation(),Ve(K)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Share",children:i.jsx(_t,{className:"w-3.5 h-3.5"})})]})]},`${K.id}-${K.index}`)})]}):i.jsxs("div",{className:"py-20 text-center rounded-2xl border border-dashed border-white/15 my-6",children:[i.jsx(Xr,{className:"w-10 h-10 mx-auto text-cyan-400/50 mb-3"}),i.jsxs("p",{className:"font-bold text-base",children:['No tracks found matching "',_,'"']}),i.jsx("p",{className:"text-xs opacity-60 mt-1",children:'Try clearing your search query or selecting "All Tracks"'}),i.jsx("button",{onClick:()=>{j(""),W("all")},className:"mt-4 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold",children:"Reset Filters"})]}),i.jsx(Gg,{track:q,onClose:()=>Ne(null),isDarkMode:r,onPlayTrack:K=>d(K),isPlaying:N,isCurrentTrack:(x==null?void 0:x.id)===(q==null?void 0:q.id)}),i.jsx(Wg,{track:_e,onClose:()=>Oe(null),isDarkMode:r}),i.jsx(Fg,{track:se,isOpen:!!(se||se===null&&!1),onClose:()=>Ve(null),isDarkMode:r})]})},Xg=({track:r,isPlaying:x,onPlay:N,onPause:d,onEnded:O,isDarkMode:D,volume:w=80,isMuted:_=!1,size:j="sm",onTimeUpdate:v,seekTarget:W,onSeekHandled:V})=>{const H=!!("isSuno"in r?r.isSuno:r.audioUrl||r.videoUrl),Z=E.useRef(null),oe=E.useRef(null),q=E.useRef(null),Ne=E.useRef(!1),_e=E.useRef(null),Oe=E.useRef(!1),se=E.useRef(null),Ve=E.useRef(x);Ve.current=x;const Ee=E.useRef(r.id);Ee.current=r.id;const Ae=E.useRef(r);Ae.current=r;const J=E.useRef(w);J.current=w;const ge=E.useRef(_);ge.current=_;const He=E.useRef(N);He.current=N;const K=E.useRef(d);K.current=d;const ae=E.useRef(O);ae.current=O;const L=E.useRef(v);L.current=v;const nt=(U,G)=>{if(!q.current||!Ne.current){Oe.current=G,_e.current=U;return}try{if(se.current!==U){se.current=U,G?typeof q.current.loadVideoById=="function"&&q.current.loadVideoById(U):typeof q.current.cueVideoById=="function"&&q.current.cueVideoById(U);return}const ee=typeof q.current.getPlayerState=="function"?q.current.getPlayerState():-1;G?ee!==1&&typeof q.current.playVideo=="function"&&q.current.playVideo():ee===1&&typeof q.current.pauseVideo=="function"&&q.current.pauseVideo()}catch(P){console.warn("Error syncing YouTube playback:",P)}};E.useEffect(()=>{if(H)return;let U=0,G=null;const P=()=>{if(!window.YT||!window.YT.Player){U++<60&&(G=setTimeout(P,100));return}const ee=oe.current;if(!ee)return;ee.innerHTML="";const h=document.createElement("div");h.id="yt-showcase-player-slot",h.style.width="100%",h.style.height="100%",ee.appendChild(h);const S=typeof window<"u"&&window.location.origin&&window.location.origin!=="null"?window.location.origin:void 0;try{q.current=new window.YT.Player(h,{height:"100%",width:"100%",videoId:r.id,playerVars:{autoplay:Ve.current?1:0,controls:1,rel:0,modestbranding:1,playsinline:1,enablejsapi:1,...S?{origin:S}:{}},events:{onReady:y=>{Ne.current=!0;try{ge.current?y.target.mute():(y.target.unMute(),y.target.setVolume(J.current));const Y=_e.current||Ee.current,R=Ee.current;_e.current=null,se.current=Y,Ve.current||Oe.current?(Oe.current=!1,Y!==R&&typeof y.target.loadVideoById=="function"?y.target.loadVideoById(Y):typeof y.target.playVideo=="function"&&y.target.playVideo()):Y!==R&&typeof y.target.cueVideoById=="function"&&y.target.cueVideoById(Y)}catch(Y){console.warn("onReady setup notice:",Y)}},onStateChange:y=>{var Y,R,ne;if(y.data===1){if(He.current(Ae.current),typeof((Y=y.target)==null?void 0:Y.getDuration)=="function"){const le=y.target.getDuration(),We=y.target.getCurrentTime?y.target.getCurrentTime():0;le&&le>0&&((R=L.current)==null||R.call(L,We,le))}}else y.data===2?K.current():y.data===0&&((ne=ae.current)==null||ne.call(ae))},onError:y=>{console.warn("YouTube player showcase event notice:",y)}}})}catch(y){console.warn("Error setting up YouTube showcase player:",y)}};if(window.YT&&window.YT.Player)P();else{const ee=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{ee&&ee(),P()},P()}return()=>{if(G&&clearTimeout(G),q.current&&typeof q.current.destroy=="function")try{q.current.destroy()}catch{}q.current=null,Ne.current=!1,se.current=null}},[H]),E.useEffect(()=>{H||nt(r.id,x)},[r.id,x,H]),E.useEffect(()=>{if(!H&&q.current&&Ne.current)try{_&&typeof q.current.mute=="function"?q.current.mute():!_&&typeof q.current.unMute=="function"&&(q.current.unMute(),typeof q.current.setVolume=="function"&&q.current.setVolume(w))}catch{}},[w,_,H]),E.useEffect(()=>{if(H)return;let U=null;return x&&(U=setInterval(()=>{var G;if(q.current&&Ne.current&&typeof q.current.getCurrentTime=="function")try{const P=q.current.getCurrentTime(),ee=typeof q.current.getDuration=="function"?q.current.getDuration():0;P!==void 0&&!isNaN(P)&&((G=L.current)==null||G.call(L,P,ee||0))}catch{}},250)),()=>{U&&clearInterval(U)}},[H,x]),E.useEffect(()=>{H&&Z.current&&(x?Z.current.play().catch(U=>{console.warn("Suno video autoplay notice:",U)}):Z.current.pause())},[x,H,r.id]),E.useEffect(()=>{H&&Z.current&&(Z.current.volume=_?0:w/100,Z.current.muted=_)},[w,_,H,r.id]),E.useEffect(()=>{if(W!=null){if(H)Z.current&&(Z.current.currentTime=W,V==null||V());else if(q.current&&Ne.current&&typeof q.current.seekTo=="function")try{q.current.seekTo(W,!0),V==null||V()}catch{}}},[W,H,V]);const be="thumbnail"in r?r.thumbnail:r.image,Le="videoUrl"in r&&r.videoUrl?r.videoUrl:"audioUrl"in r&&r.audioUrl?r.audioUrl:`https://cdn1.suno.ai/${r.id}.mp4`,I=j==="sm"?"max-w-[270px]":j==="md"?"max-w-[320px]":"max-w-[370px]";return i.jsx("div",{className:`relative w-full ${H?`aspect-[9/16] ${I} mx-auto`:"aspect-video"} rounded-2xl overflow-hidden border border-white/20 bg-black shadow-2xl group transition-all duration-300`,children:H?i.jsxs("div",{className:"relative w-full h-full bg-black flex items-center justify-center",children:[i.jsx("video",{ref:Z,src:Le,poster:be,controls:!0,playsInline:!0,preload:"auto",className:"w-full h-full object-cover bg-black",onTimeUpdate:U=>{var ee;const G=U.currentTarget.currentTime,P=U.currentTarget.duration;isNaN(G)||(ee=L.current)==null||ee.call(L,G,isNaN(P)?0:P)},onLoadedMetadata:U=>{var P;const G=U.currentTarget.duration;G&&!isNaN(G)&&((P=L.current)==null||P.call(L,0,G))},onPlay:()=>{x||N(r)},onPause:()=>{x&&d()},onEnded:()=>{O&&O()},onError:U=>{console.warn("Suno video playback error:",U)}},`suno-video-${r.id}`),i.jsxs("div",{className:"absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 font-bold pointer-events-none flex items-center gap-1 z-10",children:[i.jsx(Ya,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"Suno 9:16 Player"})]})]}):i.jsxs("div",{className:"relative w-full h-full bg-black",children:[i.jsx("div",{ref:oe,className:"w-full h-full absolute inset-0 bg-black"}),i.jsxs("div",{className:"absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 font-bold pointer-events-none flex items-center gap-1 z-10",children:[i.jsx(ji,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"HD Music Video"})]})]})})},Qg=({isDarkMode:r})=>i.jsx("footer",{id:"site-social-footer",className:`mt-16 pt-10 pb-8 border-t transition-colors ${r?"border-white/10 bg-black/40":"border-neutral-200 bg-neutral-100/60"}`,children:i.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[i.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-6",children:[i.jsxs("div",{className:"text-center md:text-left",children:[i.jsxs("div",{className:"flex items-center justify-center md:justify-start gap-2 mb-1.5",children:[i.jsx("span",{className:"font-black text-lg tracking-wider",children:"DomInNATEly"}),i.jsx("span",{className:"text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full font-bold bg-cyan-400/10 text-cyan-400 border border-cyan-400/20",children:"Official Artist Hub"})]}),i.jsx("p",{className:`text-xs max-w-md ${r?"text-white/60":"text-neutral-600"}`,children:"Please like and subscribe to my YouTube and TikTok channels to support the music and stay updated on every new release!"})]}),i.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2.5",children:[i.jsxs("a",{id:"footer-youtube-link",href:"https://www.youtube.com/@DomInNATEly?sub_confirmation=1",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-transform active:scale-95 shadow-md shadow-red-600/20",children:[i.jsx(Ni,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"YouTube Channel"}),i.jsx(Ge,{className:"w-3 h-3 opacity-70"})]}),pf.map(x=>i.jsxs("a",{id:`footer-social-${x.id}`,href:x.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-200 hover:text-cyan-600"}`,title:x.label,children:[i.jsx("span",{children:x.icon}),i.jsx("span",{children:x.name}),i.jsx(Ge,{className:"w-2.5 h-2.5 opacity-50"})]},x.id))]})]}),i.jsxs("div",{className:`mt-8 pt-4 border-t flex flex-col sm:flex-row items-center justify-between text-[11px] gap-2 ${r?"border-white/5 text-white/40":"border-neutral-200 text-neutral-500"}`,children:[i.jsxs("div",{children:["© ",new Date().getFullYear()," DomInNATEly. Built for fans, listeners, and creators."]}),i.jsxs("div",{className:"flex items-center gap-1",children:[i.jsx("span",{children:"Made with passion for high-energy alt-rock & storytelling"}),i.jsx(ff,{className:"w-3 h-3 text-red-500 fill-red-500 inline"})]})]})]})});function Zg(){const[r,x]=E.useState(()=>{var M;if(typeof window<"u")try{const X=(M=window.localStorage)==null?void 0:M.getItem("dominnately_theme");if(X)return X==="dark"}catch{return!0}return!0}),[N,d]=E.useState("youtube"),[O,D]=E.useState(()=>typeof window<"u"?window.innerWidth>=1280:!1);E.useEffect(()=>{const M=()=>{D(window.innerWidth>=1280)};return window.addEventListener("resize",M),()=>window.removeEventListener("resize",M)},[]);const[w,_]=E.useState(Tt[0]||null),[j,v]=E.useState(!1),[W,V]=E.useState("video"),[H,Z]=E.useState(()=>{try{const M=localStorage.getItem("dominately_stage_size");if(M==="sm"||M==="md"||M==="lg")return M}catch{}return"sm"}),oe=M=>{Z(M);try{localStorage.setItem("dominately_stage_size",M)}catch{}},[q,Ne]=E.useState(bt[0]||null),[_e,Oe]=E.useState(!1),[se,Ve]=E.useState(""),[Ee,Ae]=E.useState("playlist"),[J,ge]=E.useState("all"),[He,K]=E.useState("grid"),[ae,L]=E.useState(null),[nt,be]=E.useState(null),[Le,I]=E.useState(null);E.useEffect(()=>{var M;try{(M=window.localStorage)==null||M.setItem("dominnately_theme",r?"dark":"light")}catch{}r?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[r]);const U=E.useMemo(()=>bt.map(lf),[]),G=E.useMemo(()=>w!=null&&w.isSuno&&bt.find(M=>M.id===w.id)||q,[w,q]),[P,ee]=E.useState(0),[h,S]=E.useState(0),[y,Y]=E.useState(null),[R,ne]=E.useState(80),[le,We]=E.useState(!1),Ie=(M,X)=>{ee(M),X>0&&S(X)},Et=M=>{ee(M),Y(M)},ra=(M,X)=>{ne(M),We(X)},we=M=>{(w==null?void 0:w.id)===M.id?v(!j):(_(M),v(!0),ee(0),S(M.durationSeconds||0))},vt=M=>{Ne(M);const X=lf(M);(w==null?void 0:w.id)===X.id?(v(!j),Oe(!j)):(_(X),v(!0),Oe(!0),ee(0),S(X.durationSeconds||0))},ze=E.useMemo(()=>{let M=[...Tt];if(se.trim()!==""){const X=se.toLowerCase().trim();M=M.filter(pe=>pe.title.toLowerCase().includes(X)||pe.artist.toLowerCase().includes(X)||pe.featuredLyrics&&pe.featuredLyrics.toLowerCase().includes(X)||pe.tags.some(Jt=>Jt.toLowerCase().includes(X))||pe.description&&pe.description.toLowerCase().includes(X))}return J!=="all"&&(M=M.filter(X=>X.category===J)),M.sort((X,pe)=>{switch(Ee){case"playlist":return X.index-pe.index;case"newest":return pe.index-X.index;case"duration-desc":return pe.durationSeconds-X.durationSeconds;case"duration-asc":return X.durationSeconds-pe.durationSeconds;case"title-asc":return X.title.localeCompare(pe.title);case"title-desc":return pe.title.localeCompare(X.title);default:return X.index-pe.index}}),M},[se,J,Ee]),ua=E.useMemo(()=>N==="suno"||w!=null&&w.isSuno?U:ze.length>0?ze:Tt,[N,w==null?void 0:w.isSuno,U,ze]),Zt=()=>{ze.length>0&&(_(ze[0]),v(!0))},na=()=>{if(ze.length>0){const M=Math.floor(Math.random()*ze.length);_(ze[M]),v(!0)}};return i.jsxs("div",{className:`min-h-screen font-outfit transition-colors duration-200 flex flex-col ${r?"bg-[#050505] text-white":"bg-neutral-50 text-neutral-900"}`,children:[i.jsx(Vg,{isDarkMode:r,onToggleDarkMode:()=>x(!r),trackCount:N==="suno"?bt.length:Tt.length,onQuickShareAll:()=>L(w||Tt[0])}),i.jsxs("main",{className:"flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-36",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 mb-6",children:[i.jsxs("button",{id:"tab-youtube-gallery",onClick:()=>{d("youtube")},className:`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border shadow-sm ${N==="youtube"?"bg-cyan-500 text-black border-cyan-400 shadow-cyan-500/25 ring-2 ring-cyan-400/40":r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(fo,{className:"w-4 h-4"}),i.jsxs("span",{children:["YouTube Audio Gallery (",Tt.length," Tracks)"]})]}),i.jsxs("button",{id:"tab-suno-playlist",onClick:()=>{d("suno")},className:`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border shadow-sm ${N==="suno"?"bg-cyan-500 text-black border-cyan-400 shadow-cyan-500/25 ring-2 ring-cyan-400/40":r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(Ya,{className:"w-4 h-4 text-cyan-400"}),i.jsxs("span",{children:["Suno AI Playlist (",bt.length," Tracks)"]})]})]}),i.jsxs("div",{className:"xl:grid xl:grid-cols-12 xl:gap-8 items-start",children:[i.jsx("div",{className:H==="sm"?"xl:col-span-8 2xl:col-span-9 transition-all duration-300":H==="md"?"xl:col-span-7 2xl:col-span-8 transition-all duration-300":"xl:col-span-6 transition-all duration-300",children:N==="suno"?i.jsx(Kg,{isDarkMode:r,currentTrack:G,isPlaying:j&&!!(w!=null&&w.isSuno),onPlayTrack:vt,onTogglePlayPause:()=>{v(!j),Oe(!j)},onTrackChange:vt,onSwitchToYouTube:()=>d("youtube")}):i.jsxs(i.Fragment,{children:[i.jsxs("section",{id:"youtube-hero-banner",className:`relative overflow-hidden rounded-3xl border mb-8 p-6 sm:p-8 md:p-10 transition-colors ${r?"bg-gradient-to-br from-neutral-900/90 via-black to-neutral-950 border-white/10 shadow-2xl":"bg-gradient-to-br from-red-50/70 via-white to-neutral-100 border-neutral-200 shadow-lg"}`,children:[i.jsx("div",{className:"absolute -top-24 -right-24 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none"}),i.jsx("div",{className:"absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"}),i.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8",children:[i.jsxs("div",{className:"relative flex-shrink-0 group",children:[i.jsx("div",{className:"w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-neutral-900",children:i.jsx("img",{src:Ea.cover,alt:Ea.name,className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"})}),i.jsxs("div",{className:"absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-red-600 text-white font-mono font-bold text-[10px] tracking-wider uppercase shadow-lg shadow-red-600/30 flex items-center gap-1.5 whitespace-nowrap",children:[i.jsx(hf,{className:"w-3 h-3 fill-current"}),i.jsx("span",{children:"YouTube Top Hits"})]})]}),i.jsxs("div",{className:"flex-1 text-center md:text-left flex flex-col justify-between",children:[i.jsxs("div",{children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3",children:[i.jsxs("span",{className:"px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-red-500/15 text-red-400 border border-red-500/30 flex items-center gap-1.5",children:[i.jsx(fo,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Official YouTube Playlist"})]}),i.jsxs("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:[Tt.length," Recorded Tracks"]}),i.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:Ea.totalDurationFormatted})]}),i.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight",children:Ea.name}),i.jsxs("div",{className:"mt-2 flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-xs sm:text-sm font-medium",children:[i.jsx("span",{className:"text-cyan-400 font-bold",children:Ea.channel}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:Ea.channelUrl,target:"_blank",rel:"noopener noreferrer",className:"text-red-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"▶️ YouTube: @DomInNATEly"}),i.jsx(Ge,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"🎵 TikTok: @domInNATEly"}),i.jsx(Ge,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://nate-mina.github.io/Portfolio-CV/",target:"_blank",rel:"noopener noreferrer",className:"text-cyan-300 hover:underline flex items-center gap-1 font-mono text-xs",title:"About Nate Mina - Portfolio & CV",children:[i.jsx("span",{children:"👤 About Me"}),i.jsx(Ge,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:Ea.playlistUrl,target:"_blank",rel:"noopener noreferrer",className:"text-cyan-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"Open Playlist on YouTube"}),i.jsx(Ge,{className:"w-3 h-3"})]})]}),i.jsxs("p",{className:`mt-3 text-sm max-w-2xl leading-relaxed ${r?"text-white/70":"text-neutral-600"}`,children:[Ea.description," Full-length studio recordings, explosive remixes, and introspective anthems."]})]}),i.jsxs("div",{className:"mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3",children:[i.jsxs("button",{id:"youtube-hero-play-all-btn",onClick:Zt,className:"px-5 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-400/25 transition-transform active:scale-95",children:[i.jsx(aa,{className:"w-4 h-4 fill-current"}),i.jsxs("span",{children:["Play All (",Tt.length,")"]})]}),i.jsxs("button",{id:"youtube-hero-shuffle-btn",onClick:na,className:`px-4 py-2.5 rounded-full border text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(Ii,{className:"w-4 h-4 text-cyan-400"}),i.jsx("span",{children:"Shuffle"})]}),i.jsxs("a",{id:"youtube-open-official-btn",href:Ea.playlistUrl,target:"_blank",rel:"noopener noreferrer",className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-red-400 hover:border-red-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[i.jsx(fo,{className:"w-4 h-4 text-red-500"}),i.jsx("span",{children:"Open YouTube Playlist"}),i.jsx(Ge,{className:"w-3.5 h-3.5 opacity-60"})]}),i.jsxs("button",{id:"switch-to-suno-hero-btn",onClick:()=>d("suno"),className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-cyan-700 hover:bg-neutral-200"}`,children:[i.jsx(Ya,{className:"w-4 h-4"}),i.jsxs("span",{children:["Switch to Suno Playlist (",bt.length,")"]})]})]})]})]})]}),i.jsx(bf,{isDarkMode:r}),i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-5",children:[i.jsxs("div",{className:"flex items-center gap-2.5",children:[i.jsxs("button",{id:"play-all-tracks-btn",onClick:Zt,className:"px-4 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 transition-all active:scale-95",children:[i.jsx(aa,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"Play All"})]}),i.jsxs("button",{id:"shuffle-all-tracks-btn",onClick:na,className:`px-3.5 py-2 rounded-full border text-xs sm:text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(Ii,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"Shuffle"})]})]}),i.jsxs("div",{className:`flex items-center gap-1.5 p-1 rounded-full border ${r?"border-white/10 bg-white/5":"border-neutral-300 bg-neutral-100"}`,children:[i.jsxs("button",{id:"view-mode-grid",onClick:()=>K("grid"),className:`p-1.5 px-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${He==="grid"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"Grid View","aria-label":"Grid View",children:[i.jsx(mf,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"Grid"})]}),i.jsxs("button",{id:"view-mode-list",onClick:()=>K("list"),className:`p-1.5 px-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${He==="list"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"List View","aria-label":"List View",children:[i.jsx(yf,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"List"})]})]})]}),i.jsx(Og,{searchQuery:se,onSearchChange:Ve,sortField:Ee,onSortChange:Ae,selectedCategory:J,onCategoryChange:ge,totalResults:ze.length,totalTracks:Tt.length,isDarkMode:r}),ze.length>0?He==="grid"?i.jsx("div",{id:"tracks-grid-container",className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",children:ze.map(M=>i.jsx(_g,{track:M,isPlaying:j,isCurrentTrack:(w==null?void 0:w.id)===M.id,onPlay:we,onOpenShare:X=>L(X),onOpenDetails:X=>be(X),onOpenLyrics:X=>I(X),isDarkMode:r},`${M.id}-${M.index}`))}):i.jsxs("div",{id:"tracks-list-container",className:"flex flex-col gap-2.5",children:[i.jsxs("div",{className:`grid grid-cols-12 text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 ${r?"text-white/40":"text-neutral-500"}`,children:[i.jsx("div",{className:"col-span-7 sm:col-span-6",children:"Track Info"}),i.jsx("div",{className:"hidden sm:block sm:col-span-3",children:"Category"}),i.jsx("div",{className:"col-span-3 sm:col-span-2",children:"Duration"}),i.jsx("div",{className:"col-span-2 sm:col-span-1 text-right",children:"Share"})]}),ze.map(M=>{const X=(w==null?void 0:w.id)===M.id;return i.jsx("div",{id:`track-list-item-${M.id}`,onClick:()=>we(M),className:`group p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${X?r?"bg-white/10 border-cyan-400/80 shadow-lg shadow-cyan-950/30 ring-1 ring-cyan-400/30":"bg-cyan-50/50 border-cyan-400 text-cyan-900 shadow-xs":r?"bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15 text-white":"bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-900 shadow-xs"}`,children:i.jsxs("div",{className:"grid grid-cols-12 w-full items-center gap-2",children:[i.jsxs("div",{className:"col-span-7 sm:col-span-6 flex items-center gap-3 min-w-0",children:[i.jsx("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-purple-700 flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-xs",children:M.index.toString().padStart(2,"0")}),i.jsx("img",{src:M.thumbnail,alt:M.title,className:"w-12 h-8 rounded-lg object-cover border border-white/10 shrink-0 hidden sm:block",referrerPolicy:"no-referrer"}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h4",{className:`font-bold text-xs sm:text-sm truncate transition-colors ${X?"text-cyan-400":"group-hover:text-cyan-400"}`,children:M.title}),i.jsx("p",{className:`text-[11px] truncate ${r?"text-white/50":"text-neutral-500"}`,children:M.artist})]})]}),i.jsx("div",{className:"hidden sm:block sm:col-span-3",children:i.jsx("span",{className:`text-[10px] uppercase font-mono px-2 py-0.5 rounded-full border ${r?"bg-white/5 border-white/10 text-white/60":"bg-neutral-100 border-neutral-300 text-neutral-600"}`,children:M.category})}),i.jsx("div",{className:"col-span-3 sm:col-span-2",children:i.jsx("span",{className:"text-xs font-mono text-cyan-400 font-bold",children:M.duration})}),i.jsxs("div",{className:"col-span-2 sm:col-span-1 flex items-center justify-end gap-1",children:[i.jsx("button",{id:`list-lyrics-btn-${M.id}`,onClick:pe=>{pe.stopPropagation(),I(M)},className:`p-1.5 rounded-md transition-colors ${r?"text-white/50 hover:text-cyan-400 hover:bg-white/10":"text-neutral-500 hover:text-black hover:bg-neutral-200"}`,title:"View Full Lyrics","aria-label":`View lyrics for ${M.title}`,children:i.jsx(nn,{className:"w-3.5 h-3.5"})}),i.jsx("button",{id:`list-share-btn-${M.id}`,onClick:pe=>{pe.stopPropagation(),L(M)},className:`p-1.5 rounded-md transition-colors ${r?"text-white/50 hover:text-cyan-400 hover:bg-white/10":"text-neutral-500 hover:text-black hover:bg-neutral-200"}`,title:"Share Track","aria-label":`Share ${M.title}`,children:i.jsx(_t,{className:"w-3.5 h-3.5"})})]})]})},`${M.id}-${M.index}`)})]}):i.jsxs("div",{id:"empty-tracks-state",className:`rounded-2xl border p-12 text-center my-6 backdrop-blur-md ${r?"bg-white/5 border-white/10":"bg-white border-neutral-200"}`,children:[i.jsx(Xr,{className:"w-10 h-10 mx-auto mb-3 text-cyan-400 opacity-80"}),i.jsx("h3",{className:"text-base font-bold",children:"No tracks matched your search"}),i.jsx("p",{className:`text-xs mt-1 max-w-sm mx-auto ${r?"text-white/50":"text-neutral-600"}`,children:'Try clearing your search query or selecting "All Tracks" to view the complete catalog.'}),i.jsx("button",{onClick:()=>{Ve(""),ge("all"),Ae("playlist")},className:"mt-4 px-4 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-wider transition-all",children:"Reset Filters"})]})]})}),(()=>{const M=w||(N==="suno"?U[0]:Tt[0]);return!M||!O?null:i.jsx("aside",{className:`hidden xl:block ${H==="sm"?"xl:col-span-4 2xl:col-span-3":H==="md"?"xl:col-span-5 2xl:col-span-4":"xl:col-span-6"} sticky top-24 transition-all duration-300 flex justify-end`,children:i.jsxs("div",{id:"immersive-now-playing-stage",className:`w-full rounded-3xl border ${H==="sm"?"p-3.5 sm:p-4 max-w-[320px]":H==="md"?"p-4 sm:p-5 max-w-[400px]":"p-5 sm:p-6 max-w-[490px]"} ml-auto flex flex-col items-center justify-center backdrop-blur-xl transition-all shadow-2xl relative overflow-hidden ${r?"bg-black/60 border-white/10 text-white":"bg-white/95 border-neutral-200 text-neutral-900"}`,children:[i.jsx("div",{className:"absolute -top-10 -right-10 w-48 h-48 bg-cyan-500/15 blur-[60px] rounded-full pointer-events-none animate-pulse"}),i.jsx("div",{className:"absolute -bottom-10 -left-10 w-48 h-48 bg-purple-600/15 blur-[60px] rounded-full pointer-events-none"}),i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 w-full mb-3 z-20",children:[i.jsxs("div",{className:"flex items-center gap-1.5",children:[i.jsx("span",{className:`w-2 h-2 rounded-full ${j?"bg-cyan-400 animate-ping":"bg-white/30"}`}),i.jsx("span",{className:"text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase text-cyan-400",children:j?"Live Stage":"Now Playing"})]}),i.jsxs("div",{className:"flex items-center gap-1.5",children:[i.jsxs("div",{className:"flex items-center bg-black/50 p-0.5 rounded-xl border border-white/10 text-xs",children:[i.jsxs("button",{onClick:()=>V("video"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${W==="video"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"Watch Music Video",children:[i.jsx(ji,{className:"w-3 h-3"}),i.jsx("span",{className:H==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Video"})]}),i.jsxs("button",{onClick:()=>V("lyrics"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${W==="lyrics"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"View Full Lyrics",children:[i.jsx(nn,{className:"w-3 h-3"}),i.jsx("span",{className:H==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Lyrics"})]}),i.jsxs("button",{onClick:()=>V("artwork"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${W==="artwork"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"View Album Art",children:[i.jsx(fo,{className:"w-3 h-3"}),i.jsx("span",{className:H==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Art"})]})]}),i.jsxs("div",{className:"flex items-center bg-black/50 p-0.5 rounded-xl border border-white/10",title:"Adjust player size & right positioning",children:[i.jsx("button",{onClick:()=>oe("sm"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${H==="sm"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Compact (Smaller & further right)","aria-label":"Set player size to small",children:"S"}),i.jsx("button",{onClick:()=>oe("md"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${H==="md"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Medium player size","aria-label":"Set player size to medium",children:"M"}),i.jsx("button",{onClick:()=>oe("lg"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${H==="lg"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Large expanded player size","aria-label":"Set player size to large",children:"L"})]})]})]}),i.jsxs("div",{className:"relative w-full mb-3.5 z-10",children:[i.jsx("div",{className:W==="video"?"block":"hidden",children:i.jsx(Xg,{track:M,isPlaying:j&&(w==null?void 0:w.id)===M.id,onPlay:X=>{(w==null?void 0:w.id)===X.id?v(!0):we(X)},onPause:()=>v(!1),onEnded:()=>{const X=ua,pe=X.findIndex(Jt=>Jt.id===M.id);pe!==-1&&pe<X.length-1?we(X[pe+1]):X.length>0&&we(X[0])},isDarkMode:r,size:H,volume:R,isMuted:le,onTimeUpdate:Ie,seekTarget:y,onSeekHandled:()=>Y(null)})}),W==="lyrics"&&i.jsx("div",{className:"w-full p-3.5 rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-md shadow-xl",children:i.jsx($r,{lyrics:Zr(M),title:M.title,artist:M.artist,isDarkMode:r,maxHeight:"max-h-[440px]"})}),W==="artwork"&&i.jsxs("div",{className:"relative w-full aspect-square group",children:[i.jsx("div",{className:"absolute inset-0 bg-cyan-500/20 blur-[50px] rounded-full animate-pulse pointer-events-none"}),i.jsxs("div",{className:"relative z-10 w-full h-full bg-gradient-to-br from-neutral-800 to-black border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center",children:[i.jsx("img",{src:M.thumbnail,alt:M.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),i.jsx("div",{className:"absolute bottom-3 right-3 text-2xl font-black text-white/25 font-mono tracking-widest pointer-events-none drop-shadow-md",children:"D-LY"}),i.jsx("div",{className:"absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center",children:i.jsx("button",{onClick:()=>{(w==null?void 0:w.id)===M.id?v(!j):we(M)},className:"w-14 h-14 rounded-full bg-cyan-400 text-black flex items-center justify-center shadow-xl hover:scale-105 transition-transform","aria-label":"Toggle playback",children:j&&(w==null?void 0:w.id)===M.id?i.jsx(jn,{className:"w-6 h-6 fill-current"}):i.jsx(aa,{className:"w-6 h-6 fill-current translate-x-0.5"})})})]})]})]}),i.jsxs("div",{className:"text-center w-full z-10",children:[i.jsx("h2",{className:`${H==="sm"?"text-base font-extrabold":"text-xl font-black"} mb-1 tracking-tight truncate hover:text-cyan-400 transition-colors`,title:M.title,children:M.title}),i.jsxs("p",{className:`text-cyan-400 ${H==="sm"?"text-[10px]":"text-xs"} font-bold tracking-widest uppercase mb-2.5`,children:[j&&(w==null?void 0:w.id)===M.id?"Now Playing":"Selected Track"," • #",M.index.toString().padStart(2,"0")]}),i.jsxs("div",{className:`flex gap-1 justify-center items-end ${H==="sm"?"h-5 mb-3":"h-7 mb-4"}`,children:[i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${j&&(w==null?void 0:w.id)===M.id?"h-[60%] animate-eq-1":"h-[25%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${j&&(w==null?void 0:w.id)===M.id?"h-[90%] animate-eq-2":"h-[40%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${j&&(w==null?void 0:w.id)===M.id?"h-[40%] animate-eq-3":"h-[20%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${j&&(w==null?void 0:w.id)===M.id?"h-[70%] animate-eq-4":"h-[35%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${j&&(w==null?void 0:w.id)===M.id?"h-[30%] animate-eq-2":"h-[15%]"}`})]}),i.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1.5 sm:gap-2",children:[i.jsxs("button",{onClick:()=>I(M),className:`px-3 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black ${H==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all active:scale-95`,title:"View Full Lyrics in Modal",children:[i.jsx(nn,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Lyrics"})]}),i.jsxs("button",{onClick:()=>L(M),className:`px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 ${H==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all`,children:[i.jsx(_t,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Share"})]}),i.jsxs("button",{onClick:()=>be(M),className:`px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 ${H==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all`,children:[i.jsx(Xr,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"Story"})]})]})]})]})})})()]}),i.jsx(Qg,{isDarkMode:r})]}),i.jsx(Dg,{currentTrack:w,playlist:ua,allPlaylists:{youtube:ze.length>0?ze:Tt,suno:U},onSwitchPlaylist:M=>{d(M),M==="suno"&&bt.length>0?vt(bt[0]):M==="youtube"&&Tt.length>0&&we(Tt[0])},currentPlaylistType:w!=null&&w.isSuno?"suno":"youtube",onTrackChange:M=>{if(_(M),v(!0),ee(0),S(M.durationSeconds||0),M.isSuno){const X=bt.find(pe=>pe.id===M.id);X&&(Ne(X),Oe(!0))}else Oe(!1)},onOpenShare:M=>L(M),onOpenLyrics:M=>I(M),disableInternalPlayback:O,externalCurrentTime:P,externalDuration:h,onSeekTo:Et,onVolumeChange:ra,externalVolume:R,externalIsMuted:le,isDarkMode:r,isPlaying:j,setIsPlaying:M=>{v(M),w!=null&&w.isSuno&&Oe(M)}}),i.jsx(Rg,{track:ae,isOpen:!!ae,onClose:()=>L(null),isDarkMode:r}),i.jsx(Hg,{track:nt,isOpen:!!nt,onClose:()=>be(null),isPlaying:j,isCurrentTrack:(w==null?void 0:w.id)===(nt==null?void 0:nt.id),onPlay:we,onOpenShare:M=>L(M),isDarkMode:r}),i.jsx(qg,{track:Le,isOpen:!!Le,onClose:()=>I(null),isDarkMode:r,isPlaying:j,isCurrentTrack:(w==null?void 0:w.id)===(Le==null?void 0:Le.id),onPlay:we,onOpenShare:M=>L(M)})]})}typeof window<"u"&&(window.addEventListener("error",r=>{if(!r.message||r.message==="Script error."||r.filename&&(r.filename.includes("youtube.com")||r.filename.includes("suno.ai")))return r.preventDefault(),!0}),window.addEventListener("unhandledrejection",r=>{var x,N;if(r.reason){const d=((x=r.reason)==null?void 0:x.name)||"",O=String(((N=r.reason)==null?void 0:N.message)||r.reason||"");if(d==="AbortError"||d==="NotAllowedError"||O.includes("play()")||O.includes("interact")){r.preventDefault();return}}r.reason||r.preventDefault()}));Dy.createRoot(document.getElementById("root")).render(i.jsx(E.StrictMode,{children:i.jsx(Zg,{})}));
