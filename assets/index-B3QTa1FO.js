(function(){const k=document.createElement("link").relList;if(k&&k.supports&&k.supports("modulepreload"))return;for(const U of document.querySelectorAll('link[rel="modulepreload"]'))d(U);new MutationObserver(U=>{for(const z of U)if(z.type==="childList")for(const v of z.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&d(v)}).observe(document,{childList:!0,subtree:!0});function N(U){const z={};return U.integrity&&(z.integrity=U.integrity),U.referrerPolicy&&(z.referrerPolicy=U.referrerPolicy),U.crossOrigin==="use-credentials"?z.credentials="include":U.crossOrigin==="anonymous"?z.credentials="omit":z.credentials="same-origin",z}function d(U){if(U.ep)return;U.ep=!0;const z=N(U);fetch(U.href,z)}})();var Rr={exports:{}},ao={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qh;function Yy(){if(Qh)return ao;Qh=1;var r=Symbol.for("react.transitional.element"),k=Symbol.for("react.fragment");function N(d,U,z){var v=null;if(z!==void 0&&(v=""+z),U.key!==void 0&&(v=""+U.key),"key"in U){z={};for(var V in U)V!=="key"&&(z[V]=U[V])}else z=U;return U=z.ref,{$$typeof:r,type:d,key:v,ref:U!==void 0?U:null,props:z}}return ao.Fragment=k,ao.jsx=N,ao.jsxs=N,ao}var Zh;function My(){return Zh||(Zh=1,Rr.exports=Yy()),Rr.exports}var i=My(),qr={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jh;function By(){if(Jh)return oe;Jh=1;var r=Symbol.for("react.transitional.element"),k=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),U=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),v=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),A=Symbol.for("react.suspense"),w=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),B=Symbol.for("react.activity"),O=Symbol.iterator;function ae(f){return f===null||typeof f!="object"?null:(f=O&&f[O]||f["@@iterator"],typeof f=="function"?f:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$=Object.assign,Ee={};function ze(f,j,p){this.props=f,this.context=j,this.refs=Ee,this.updater=p||D}ze.prototype.isReactComponent={},ze.prototype.setState=function(f,j){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,j,"setState")},ze.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function Ue(){}Ue.prototype=ze.prototype;function ge(f,j,p){this.props=f,this.context=j,this.refs=Ee,this.updater=p||D}var Be=ge.prototype=new Ue;Be.constructor=ge,$(Be,ze.prototype),Be.isPureReactComponent=!0;var He=Array.isArray;function ke(){}var Z={H:null,A:null,T:null,S:null},pe=Object.prototype.hasOwnProperty;function _e(f,j,p){var _=p.ref;return{$$typeof:r,type:f,key:j,ref:_!==void 0?_:null,props:p}}function Re(f,j){return _e(f.type,j,f.props)}function L(f){return typeof f=="object"&&f!==null&&f.$$typeof===r}function X(f){var j={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(p){return j[p]})}var P=/\/+/g;function qe(f,j){return typeof f=="object"&&f!==null&&f.key!=null?X(""+f.key):j.toString(36)}function Le(f){switch(f.status){case"fulfilled":return f.value;case"rejected":throw f.reason;default:switch(typeof f.status=="string"?f.then(ke,ke):(f.status="pending",f.then(function(j){f.status==="pending"&&(f.status="fulfilled",f.value=j)},function(j){f.status==="pending"&&(f.status="rejected",f.reason=j)})),f.status){case"fulfilled":return f.value;case"rejected":throw f.reason}}throw f}function x(f,j,p,_,Q){var le=typeof f;(le==="undefined"||le==="boolean")&&(f=null);var se=!1;if(f===null)se=!0;else switch(le){case"bigint":case"string":case"number":se=!0;break;case"object":switch(f.$$typeof){case r:case k:se=!0;break;case G:return se=f._init,x(se(f._payload),j,p,_,Q)}}if(se)return Q=Q(f),se=_===""?"."+qe(f,0):_,He(Q)?(p="",se!=null&&(p=se.replace(P,"$&/")+"/"),x(Q,j,p,"",function(St){return St})):Q!=null&&(L(Q)&&(Q=Re(Q,p+(Q.key==null||f&&f.key===Q.key?"":(""+Q.key).replace(P,"$&/")+"/")+se)),j.push(Q)),1;se=0;var Ge=_===""?".":_+":";if(He(f))for(var Ce=0;Ce<f.length;Ce++)_=f[Ce],le=Ge+qe(_,Ce),se+=x(_,j,p,le,Q);else if(Ce=ae(f),typeof Ce=="function")for(f=Ce.call(f),Ce=0;!(_=f.next()).done;)_=_.value,le=Ge+qe(_,Ce++),se+=x(_,j,p,le,Q);else if(le==="object"){if(typeof f.then=="function")return x(Le(f),j,p,_,Q);throw j=String(f),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return se}function C(f,j,p){if(f==null)return f;var _=[],Q=0;return x(f,_,"","",function(le){return j.call(p,le,Q++)}),_}function R(f){if(f._status===-1){var j=f._result;j=j(),j.then(function(p){(f._status===0||f._status===-1)&&(f._status=1,f._result=p)},function(p){(f._status===0||f._status===-1)&&(f._status=2,f._result=p)}),f._status===-1&&(f._status=0,f._result=j)}if(f._status===1)return f._result.default;throw f._result}var ne=typeof reportError=="function"?reportError:function(f){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof f=="object"&&f!==null&&typeof f.message=="string"?String(f.message):String(f),error:f});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",f);return}console.error(f)},ie={map:C,forEach:function(f,j,p){C(f,function(){j.apply(this,arguments)},p)},count:function(f){var j=0;return C(f,function(){j++}),j},toArray:function(f){return C(f,function(j){return j})||[]},only:function(f){if(!L(f))throw Error("React.Children.only expected to receive a single React element child.");return f}};return oe.Activity=B,oe.Children=ie,oe.Component=ze,oe.Fragment=N,oe.Profiler=U,oe.PureComponent=ge,oe.StrictMode=d,oe.Suspense=A,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Z,oe.__COMPILER_RUNTIME={__proto__:null,c:function(f){return Z.H.useMemoCache(f)}},oe.cache=function(f){return function(){return f.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(f,j,p){if(f==null)throw Error("The argument must be a React element, but you passed "+f+".");var _=$({},f.props),Q=f.key;if(j!=null)for(le in j.key!==void 0&&(Q=""+j.key),j)!pe.call(j,le)||le==="key"||le==="__self"||le==="__source"||le==="ref"&&j.ref===void 0||(_[le]=j[le]);var le=arguments.length-2;if(le===1)_.children=p;else if(1<le){for(var se=Array(le),Ge=0;Ge<le;Ge++)se[Ge]=arguments[Ge+2];_.children=se}return _e(f.type,Q,_)},oe.createContext=function(f){return f={$$typeof:v,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null},f.Provider=f,f.Consumer={$$typeof:z,_context:f},f},oe.createElement=function(f,j,p){var _,Q={},le=null;if(j!=null)for(_ in j.key!==void 0&&(le=""+j.key),j)pe.call(j,_)&&_!=="key"&&_!=="__self"&&_!=="__source"&&(Q[_]=j[_]);var se=arguments.length-2;if(se===1)Q.children=p;else if(1<se){for(var Ge=Array(se),Ce=0;Ce<se;Ce++)Ge[Ce]=arguments[Ce+2];Q.children=Ge}if(f&&f.defaultProps)for(_ in se=f.defaultProps,se)Q[_]===void 0&&(Q[_]=se[_]);return _e(f,le,Q)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(f){return{$$typeof:V,render:f}},oe.isValidElement=L,oe.lazy=function(f){return{$$typeof:G,_payload:{_status:-1,_result:f},_init:R}},oe.memo=function(f,j){return{$$typeof:w,type:f,compare:j===void 0?null:j}},oe.startTransition=function(f){var j=Z.T,p={};Z.T=p;try{var _=f(),Q=Z.S;Q!==null&&Q(p,_),typeof _=="object"&&_!==null&&typeof _.then=="function"&&_.then(ke,ne)}catch(le){ne(le)}finally{j!==null&&p.types!==null&&(j.types=p.types),Z.T=j}},oe.unstable_useCacheRefresh=function(){return Z.H.useCacheRefresh()},oe.use=function(f){return Z.H.use(f)},oe.useActionState=function(f,j,p){return Z.H.useActionState(f,j,p)},oe.useCallback=function(f,j){return Z.H.useCallback(f,j)},oe.useContext=function(f){return Z.H.useContext(f)},oe.useDebugValue=function(){},oe.useDeferredValue=function(f,j){return Z.H.useDeferredValue(f,j)},oe.useEffect=function(f,j){return Z.H.useEffect(f,j)},oe.useEffectEvent=function(f){return Z.H.useEffectEvent(f)},oe.useId=function(){return Z.H.useId()},oe.useImperativeHandle=function(f,j,p){return Z.H.useImperativeHandle(f,j,p)},oe.useInsertionEffect=function(f,j){return Z.H.useInsertionEffect(f,j)},oe.useLayoutEffect=function(f,j){return Z.H.useLayoutEffect(f,j)},oe.useMemo=function(f,j){return Z.H.useMemo(f,j)},oe.useOptimistic=function(f,j){return Z.H.useOptimistic(f,j)},oe.useReducer=function(f,j,p){return Z.H.useReducer(f,j,p)},oe.useRef=function(f){return Z.H.useRef(f)},oe.useState=function(f){return Z.H.useState(f)},oe.useSyncExternalStore=function(f,j,p){return Z.H.useSyncExternalStore(f,j,p)},oe.useTransition=function(){return Z.H.useTransition()},oe.version="19.2.8",oe}var $h;function Qr(){return $h||($h=1,qr.exports=By()),qr.exports}var M=Qr(),Lr={exports:{}},no={},Gr={exports:{}},Wr={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ph;function Cy(){return Ph||(Ph=1,(function(r){function k(x,C){var R=x.length;x.push(C);e:for(;0<R;){var ne=R-1>>>1,ie=x[ne];if(0<U(ie,C))x[ne]=C,x[R]=ie,R=ne;else break e}}function N(x){return x.length===0?null:x[0]}function d(x){if(x.length===0)return null;var C=x[0],R=x.pop();if(R!==C){x[0]=R;e:for(var ne=0,ie=x.length,f=ie>>>1;ne<f;){var j=2*(ne+1)-1,p=x[j],_=j+1,Q=x[_];if(0>U(p,R))_<ie&&0>U(Q,p)?(x[ne]=Q,x[_]=R,ne=_):(x[ne]=p,x[j]=R,ne=j);else if(_<ie&&0>U(Q,R))x[ne]=Q,x[_]=R,ne=_;else break e}}return C}function U(x,C){var R=x.sortIndex-C.sortIndex;return R!==0?R:x.id-C.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var z=performance;r.unstable_now=function(){return z.now()}}else{var v=Date,V=v.now();r.unstable_now=function(){return v.now()-V}}var A=[],w=[],G=1,B=null,O=3,ae=!1,D=!1,$=!1,Ee=!1,ze=typeof setTimeout=="function"?setTimeout:null,Ue=typeof clearTimeout=="function"?clearTimeout:null,ge=typeof setImmediate<"u"?setImmediate:null;function Be(x){for(var C=N(w);C!==null;){if(C.callback===null)d(w);else if(C.startTime<=x)d(w),C.sortIndex=C.expirationTime,k(A,C);else break;C=N(w)}}function He(x){if($=!1,Be(x),!D)if(N(A)!==null)D=!0,ke||(ke=!0,X());else{var C=N(w);C!==null&&Le(He,C.startTime-x)}}var ke=!1,Z=-1,pe=5,_e=-1;function Re(){return Ee?!0:!(r.unstable_now()-_e<pe)}function L(){if(Ee=!1,ke){var x=r.unstable_now();_e=x;var C=!0;try{e:{D=!1,$&&($=!1,Ue(Z),Z=-1),ae=!0;var R=O;try{t:{for(Be(x),B=N(A);B!==null&&!(B.expirationTime>x&&Re());){var ne=B.callback;if(typeof ne=="function"){B.callback=null,O=B.priorityLevel;var ie=ne(B.expirationTime<=x);if(x=r.unstable_now(),typeof ie=="function"){B.callback=ie,Be(x),C=!0;break t}B===N(A)&&d(A),Be(x)}else d(A);B=N(A)}if(B!==null)C=!0;else{var f=N(w);f!==null&&Le(He,f.startTime-x),C=!1}}break e}finally{B=null,O=R,ae=!1}C=void 0}}finally{C?X():ke=!1}}}var X;if(typeof ge=="function")X=function(){ge(L)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,qe=P.port2;P.port1.onmessage=L,X=function(){qe.postMessage(null)}}else X=function(){ze(L,0)};function Le(x,C){Z=ze(function(){x(r.unstable_now())},C)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(x){x.callback=null},r.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):pe=0<x?Math.floor(1e3/x):5},r.unstable_getCurrentPriorityLevel=function(){return O},r.unstable_next=function(x){switch(O){case 1:case 2:case 3:var C=3;break;default:C=O}var R=O;O=C;try{return x()}finally{O=R}},r.unstable_requestPaint=function(){Ee=!0},r.unstable_runWithPriority=function(x,C){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var R=O;O=x;try{return C()}finally{O=R}},r.unstable_scheduleCallback=function(x,C,R){var ne=r.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?ne+R:ne):R=ne,x){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=R+ie,x={id:G++,callback:C,priorityLevel:x,startTime:R,expirationTime:ie,sortIndex:-1},R>ne?(x.sortIndex=R,k(w,x),N(A)===null&&x===N(w)&&($?(Ue(Z),Z=-1):$=!0,Le(He,R-ne))):(x.sortIndex=ie,k(A,x),D||ae||(D=!0,ke||(ke=!0,X()))),x},r.unstable_shouldYield=Re,r.unstable_wrapCallback=function(x){var C=O;return function(){var R=O;O=C;try{return x.apply(this,arguments)}finally{O=R}}}})(Wr)),Wr}var ef;function zy(){return ef||(ef=1,Gr.exports=Cy()),Gr.exports}var Fr={exports:{}},yt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tf;function Uy(){if(tf)return yt;tf=1;var r=Qr();function k(A){var w="https://react.dev/errors/"+A;if(1<arguments.length){w+="?args[]="+encodeURIComponent(arguments[1]);for(var G=2;G<arguments.length;G++)w+="&args[]="+encodeURIComponent(arguments[G])}return"Minified React error #"+A+"; visit "+w+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function N(){}var d={d:{f:N,r:function(){throw Error(k(522))},D:N,C:N,L:N,m:N,X:N,S:N,M:N},p:0,findDOMNode:null},U=Symbol.for("react.portal");function z(A,w,G){var B=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:B==null?null:""+B,children:A,containerInfo:w,implementation:G}}var v=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function V(A,w){if(A==="font")return"";if(typeof w=="string")return w==="use-credentials"?w:""}return yt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,yt.createPortal=function(A,w){var G=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!w||w.nodeType!==1&&w.nodeType!==9&&w.nodeType!==11)throw Error(k(299));return z(A,w,null,G)},yt.flushSync=function(A){var w=v.T,G=d.p;try{if(v.T=null,d.p=2,A)return A()}finally{v.T=w,d.p=G,d.d.f()}},yt.preconnect=function(A,w){typeof A=="string"&&(w?(w=w.crossOrigin,w=typeof w=="string"?w==="use-credentials"?w:"":void 0):w=null,d.d.C(A,w))},yt.prefetchDNS=function(A){typeof A=="string"&&d.d.D(A)},yt.preinit=function(A,w){if(typeof A=="string"&&w&&typeof w.as=="string"){var G=w.as,B=V(G,w.crossOrigin),O=typeof w.integrity=="string"?w.integrity:void 0,ae=typeof w.fetchPriority=="string"?w.fetchPriority:void 0;G==="style"?d.d.S(A,typeof w.precedence=="string"?w.precedence:void 0,{crossOrigin:B,integrity:O,fetchPriority:ae}):G==="script"&&d.d.X(A,{crossOrigin:B,integrity:O,fetchPriority:ae,nonce:typeof w.nonce=="string"?w.nonce:void 0})}},yt.preinitModule=function(A,w){if(typeof A=="string")if(typeof w=="object"&&w!==null){if(w.as==null||w.as==="script"){var G=V(w.as,w.crossOrigin);d.d.M(A,{crossOrigin:G,integrity:typeof w.integrity=="string"?w.integrity:void 0,nonce:typeof w.nonce=="string"?w.nonce:void 0})}}else w==null&&d.d.M(A)},yt.preload=function(A,w){if(typeof A=="string"&&typeof w=="object"&&w!==null&&typeof w.as=="string"){var G=w.as,B=V(G,w.crossOrigin);d.d.L(A,G,{crossOrigin:B,integrity:typeof w.integrity=="string"?w.integrity:void 0,nonce:typeof w.nonce=="string"?w.nonce:void 0,type:typeof w.type=="string"?w.type:void 0,fetchPriority:typeof w.fetchPriority=="string"?w.fetchPriority:void 0,referrerPolicy:typeof w.referrerPolicy=="string"?w.referrerPolicy:void 0,imageSrcSet:typeof w.imageSrcSet=="string"?w.imageSrcSet:void 0,imageSizes:typeof w.imageSizes=="string"?w.imageSizes:void 0,media:typeof w.media=="string"?w.media:void 0})}},yt.preloadModule=function(A,w){if(typeof A=="string")if(w){var G=V(w.as,w.crossOrigin);d.d.m(A,{as:typeof w.as=="string"&&w.as!=="script"?w.as:void 0,crossOrigin:G,integrity:typeof w.integrity=="string"?w.integrity:void 0})}else d.d.m(A)},yt.requestFormReset=function(A){d.d.r(A)},yt.unstable_batchedUpdates=function(A,w){return A(w)},yt.useFormState=function(A,w,G){return v.H.useFormState(A,w,G)},yt.useFormStatus=function(){return v.H.useHostTransitionStatus()},yt.version="19.2.8",yt}var af;function Vy(){if(af)return Fr.exports;af=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(k){console.error(k)}}return r(),Fr.exports=Uy(),Fr.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nf;function Oy(){if(nf)return no;nf=1;var r=zy(),k=Qr(),N=Vy();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function U(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function z(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function v(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function V(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function A(e){if(z(e)!==e)throw Error(d(188))}function w(e){var t=e.alternate;if(!t){if(t=z(e),t===null)throw Error(d(188));return t!==e?null:e}for(var a=e,n=t;;){var l=a.return;if(l===null)break;var o=l.alternate;if(o===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===a)return A(l),e;if(o===n)return A(l),t;o=o.sibling}throw Error(d(188))}if(a.return!==n.return)a=l,n=o;else{for(var s=!1,u=l.child;u;){if(u===a){s=!0,a=l,n=o;break}if(u===n){s=!0,n=l,a=o;break}u=u.sibling}if(!s){for(u=o.child;u;){if(u===a){s=!0,a=o,n=l;break}if(u===n){s=!0,n=o,a=l;break}u=u.sibling}if(!s)throw Error(d(189))}}if(a.alternate!==n)throw Error(d(190))}if(a.tag!==3)throw Error(d(188));return a.stateNode.current===a?e:t}function G(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=G(e),t!==null)return t;e=e.sibling}return null}var B=Object.assign,O=Symbol.for("react.element"),ae=Symbol.for("react.transitional.element"),D=Symbol.for("react.portal"),$=Symbol.for("react.fragment"),Ee=Symbol.for("react.strict_mode"),ze=Symbol.for("react.profiler"),Ue=Symbol.for("react.consumer"),ge=Symbol.for("react.context"),Be=Symbol.for("react.forward_ref"),He=Symbol.for("react.suspense"),ke=Symbol.for("react.suspense_list"),Z=Symbol.for("react.memo"),pe=Symbol.for("react.lazy"),_e=Symbol.for("react.activity"),Re=Symbol.for("react.memo_cache_sentinel"),L=Symbol.iterator;function X(e){return e===null||typeof e!="object"?null:(e=L&&e[L]||e["@@iterator"],typeof e=="function"?e:null)}var P=Symbol.for("react.client.reference");function qe(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===P?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case $:return"Fragment";case ze:return"Profiler";case Ee:return"StrictMode";case He:return"Suspense";case ke:return"SuspenseList";case _e:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case D:return"Portal";case ge:return e.displayName||"Context";case Ue:return(e._context.displayName||"Context")+".Consumer";case Be:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Z:return t=e.displayName||null,t!==null?t:qe(e.type)||"Memo";case pe:t=e._payload,e=e._init;try{return qe(e(t))}catch{}}return null}var Le=Array.isArray,x=k.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,C=N.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,R={pending:!1,data:null,method:null,action:null},ne=[],ie=-1;function f(e){return{current:e}}function j(e){0>ie||(e.current=ne[ie],ne[ie]=null,ie--)}function p(e,t){ie++,ne[ie]=e.current,e.current=t}var _=f(null),Q=f(null),le=f(null),se=f(null);function Ge(e,t){switch(p(le,t),p(Q,e),p(_,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?bh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=bh(t),e=wh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}j(_),p(_,e)}function Ce(){j(_),j(Q),j(le)}function St(e){e.memoizedState!==null&&p(se,e);var t=_.current,a=wh(t,e.type);t!==a&&(p(Q,e),p(_,a))}function oa(e){Q.current===e&&(j(_),j(Q)),se.current===e&&(j(se),$l._currentValue=R)}var ht,ia;function Ye(e){if(ht===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);ht=t&&t[1]||"",ia=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ht+e+ia}var $t=!1;function sa(e,t){if(!e||$t)return"";$t=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var Y=function(){throw Error()};if(Object.defineProperty(Y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Y,[])}catch(I){var b=I}Reflect.construct(e,[],Y)}else{try{Y.call()}catch(I){b=I}e.call(Y.prototype)}}else{try{throw Error()}catch(I){b=I}(Y=e())&&typeof Y.catch=="function"&&Y.catch(function(){})}}catch(I){if(I&&b&&typeof I.stack=="string")return[I.stack,b.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=n.DetermineComponentFrameRoot(),s=o[0],u=o[1];if(s&&u){var c=s.split(`
`),g=u.split(`
`);for(l=n=0;n<c.length&&!c[n].includes("DetermineComponentFrameRoot");)n++;for(;l<g.length&&!g[l].includes("DetermineComponentFrameRoot");)l++;if(n===c.length||l===g.length)for(n=c.length-1,l=g.length-1;1<=n&&0<=l&&c[n]!==g[l];)l--;for(;1<=n&&0<=l;n--,l--)if(c[n]!==g[l]){if(n!==1||l!==1)do if(n--,l--,0>l||c[n]!==g[l]){var S=`
`+c[n].replace(" at new "," at ");return e.displayName&&S.includes("<anonymous>")&&(S=S.replace("<anonymous>",e.displayName)),S}while(1<=n&&0<=l);break}}}finally{$t=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ye(a):""}function an(e,t){switch(e.tag){case 26:case 27:case 5:return Ye(e.type);case 16:return Ye("Lazy");case 13:return e.child!==t&&t!==null?Ye("Suspense Fallback"):Ye("Suspense");case 19:return Ye("SuspenseList");case 0:case 15:return sa(e.type,!1);case 11:return sa(e.type.render,!1);case 1:return sa(e.type,!0);case 31:return Ye("Activity");default:return""}}function E(e){try{var t="",a=null;do t+=an(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var K=Object.prototype.hasOwnProperty,te=r.unstable_scheduleCallback,Pt=r.unstable_cancelCallback,io=r.unstable_shouldYield,so=r.unstable_requestPaint,it=r.unstable_now,cl=r.unstable_getCurrentPriorityLevel,kn=r.unstable_ImmediatePriority,ro=r.unstable_UserBlockingPriority,In=r.unstable_NormalPriority,Ti=r.unstable_LowPriority,dl=r.unstable_IdlePriority,uo=r.log,co=r.unstable_setDisableYieldValue,ra=null,nt=null;function ea(e){if(typeof uo=="function"&&co(e),nt&&typeof nt.setStrictMode=="function")try{nt.setStrictMode(ra,e)}catch{}}var ft=Math.clz32?Math.clz32:H,ho=Math.log,Ei=Math.LN2;function H(e){return e>>>=0,e===0?32:31-(ho(e)/Ei|0)|0}var q=256,he=262144,Ae=4194304;function mt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Kt(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var l=0,o=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var u=n&134217727;return u!==0?(n=u&~o,n!==0?l=mt(n):(s&=u,s!==0?l=mt(s):a||(a=u&~e,a!==0&&(l=mt(a))))):(u=n&~o,u!==0?l=mt(u):s!==0?l=mt(s):a||(a=n&~e,a!==0&&(l=mt(a)))),l===0?0:t!==0&&t!==l&&(t&o)===0&&(o=l&-l,a=t&-t,o>=a||o===32&&(a&4194048)!==0)?t:l}function Xe(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Vt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hl(){var e=Ae;return Ae<<=1,(Ae&62914560)===0&&(Ae=4194304),e}function jn(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function ua(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Pr(e,t,a,n,l,o){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var u=e.entanglements,c=e.expirationTimes,g=e.hiddenUpdates;for(a=s&~a;0<a;){var S=31-ft(a),Y=1<<S;u[S]=0,c[S]=-1;var b=g[S];if(b!==null)for(g[S]=null,S=0;S<b.length;S++){var I=b[S];I!==null&&(I.lane&=-536870913)}a&=~Y}n!==0&&eu(e,n,0),o!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=o&~(s&~t))}function eu(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-ft(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function tu(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-ft(a),l=1<<n;l&t|e[n]&t&&(e[n]|=t),a&=~l}}function au(e,t){var a=t&-t;return a=(a&42)!==0?1:Yi(a),(a&(e.suspendedLanes|t))!==0?0:a}function Yi(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Mi(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function nu(){var e=C.p;return e!==0?e:(e=window.event,e===void 0?32:qh(e.type))}function lu(e,t){var a=C.p;try{return C.p=e,t()}finally{C.p=a}}var Ya=Math.random().toString(36).slice(2),st="__reactFiber$"+Ya,wt="__reactProps$"+Ya,An="__reactContainer$"+Ya,Bi="__reactEvents$"+Ya,wf="__reactListeners$"+Ya,vf="__reactHandles$"+Ya,ou="__reactResources$"+Ya,fl="__reactMarker$"+Ya;function Ci(e){delete e[st],delete e[wt],delete e[Bi],delete e[wf],delete e[vf]}function Nn(e){var t=e[st];if(t)return t;for(var a=e.parentNode;a;){if(t=a[An]||a[st]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Nh(e);e!==null;){if(a=e[st])return a;e=Nh(e)}return t}e=a,a=e.parentNode}return null}function Sn(e){if(e=e[st]||e[An]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ml(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function Tn(e){var t=e[ou];return t||(t=e[ou]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function lt(e){e[fl]=!0}var iu=new Set,su={};function nn(e,t){En(e,t),En(e+"Capture",t)}function En(e,t){for(su[e]=t,e=0;e<t.length;e++)iu.add(t[e])}var xf=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ru={},uu={};function kf(e){return K.call(uu,e)?!0:K.call(ru,e)?!1:xf.test(e)?uu[e]=!0:(ru[e]=!0,!1)}function fo(e,t,a){if(kf(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function mo(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function ca(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}function Ot(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function cu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function If(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(s){a=""+s,o.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function zi(e){if(!e._valueTracker){var t=cu(e)?"checked":"value";e._valueTracker=If(e,t,""+e[t])}}function du(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=cu(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function yo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var jf=/[\n"\\]/g;function _t(e){return e.replace(jf,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ui(e,t,a,n,l,o,s,u){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ot(t)):e.value!==""+Ot(t)&&(e.value=""+Ot(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?Vi(e,s,Ot(t)):a!=null?Vi(e,s,Ot(a)):n!=null&&e.removeAttribute("value"),l==null&&o!=null&&(e.defaultChecked=!!o),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.name=""+Ot(u):e.removeAttribute("name")}function hu(e,t,a,n,l,o,s,u){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||a!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){zi(e);return}a=a!=null?""+Ot(a):"",t=t!=null?""+Ot(t):a,u||t===e.value||(e.value=t),e.defaultValue=t}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=u?e.checked:!!n,e.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),zi(e)}function Vi(e,t,a){t==="number"&&yo(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Yn(e,t,a,n){if(e=e.options,t){t={};for(var l=0;l<a.length;l++)t["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=t.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Ot(a),t=null,l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function fu(e,t,a){if(t!=null&&(t=""+Ot(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Ot(a):""}function mu(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(d(92));if(Le(n)){if(1<n.length)throw Error(d(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=Ot(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),zi(e)}function Mn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Af=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function yu(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Af.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function gu(e,t,a){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var l in t)n=t[l],t.hasOwnProperty(l)&&a[l]!==n&&yu(e,l,n)}else for(var o in t)t.hasOwnProperty(o)&&yu(e,o,t[o])}function Oi(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nf=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Sf=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function go(e){return Sf.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function da(){}var _i=null;function Di(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Bn=null,Cn=null;function pu(e){var t=Sn(e);if(t&&(e=t.stateNode)){var a=e[wt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ui(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_t(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var l=n[wt]||null;if(!l)throw Error(d(90));Ui(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&du(n)}break e;case"textarea":fu(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Yn(e,!!a.multiple,t,!1)}}}var Hi=!1;function bu(e,t,a){if(Hi)return e(t,a);Hi=!0;try{var n=e(t);return n}finally{if(Hi=!1,(Bn!==null||Cn!==null)&&(ni(),Bn&&(t=Bn,e=Cn,Cn=Bn=null,pu(t),e)))for(t=0;t<e.length;t++)pu(e[t])}}function yl(e,t){var a=e.stateNode;if(a===null)return null;var n=a[wt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(d(231,t,typeof a));return a}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ri=!1;if(ha)try{var gl={};Object.defineProperty(gl,"passive",{get:function(){Ri=!0}}),window.addEventListener("test",gl,gl),window.removeEventListener("test",gl,gl)}catch{Ri=!1}var Ma=null,qi=null,po=null;function wu(){if(po)return po;var e,t=qi,a=t.length,n,l="value"in Ma?Ma.value:Ma.textContent,o=l.length;for(e=0;e<a&&t[e]===l[e];e++);var s=a-e;for(n=1;n<=s&&t[a-n]===l[o-n];n++);return po=l.slice(e,1<n?1-n:void 0)}function bo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function wo(){return!0}function vu(){return!1}function vt(e){function t(a,n,l,o,s){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(a=e[u],this[u]=a?a(o):o[u]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?wo:vu,this.isPropagationStopped=vu,this}return B(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=wo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=wo)},persist:function(){},isPersistent:wo}),t}var ln={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vo=vt(ln),pl=B({},ln,{view:0,detail:0}),Tf=vt(pl),Li,Gi,bl,xo=B({},pl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==bl&&(bl&&e.type==="mousemove"?(Li=e.screenX-bl.screenX,Gi=e.screenY-bl.screenY):Gi=Li=0,bl=e),Li)},movementY:function(e){return"movementY"in e?e.movementY:Gi}}),xu=vt(xo),Ef=B({},xo,{dataTransfer:0}),Yf=vt(Ef),Mf=B({},pl,{relatedTarget:0}),Wi=vt(Mf),Bf=B({},ln,{animationName:0,elapsedTime:0,pseudoElement:0}),Cf=vt(Bf),zf=B({},ln,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Uf=vt(zf),Vf=B({},ln,{data:0}),ku=vt(Vf),Of={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_f={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Df={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Hf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Df[e])?!!t[e]:!1}function Fi(){return Hf}var Rf=B({},pl,{key:function(e){if(e.key){var t=Of[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=bo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?_f[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fi,charCode:function(e){return e.type==="keypress"?bo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?bo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),qf=vt(Rf),Lf=B({},xo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Iu=vt(Lf),Gf=B({},pl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fi}),Wf=vt(Gf),Ff=B({},ln,{propertyName:0,elapsedTime:0,pseudoElement:0}),Kf=vt(Ff),Xf=B({},xo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Qf=vt(Xf),Zf=B({},ln,{newState:0,oldState:0}),Jf=vt(Zf),$f=[9,13,27,32],Ki=ha&&"CompositionEvent"in window,wl=null;ha&&"documentMode"in document&&(wl=document.documentMode);var Pf=ha&&"TextEvent"in window&&!wl,ju=ha&&(!Ki||wl&&8<wl&&11>=wl),Au=" ",Nu=!1;function Su(e,t){switch(e){case"keyup":return $f.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Tu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var zn=!1;function em(e,t){switch(e){case"compositionend":return Tu(t);case"keypress":return t.which!==32?null:(Nu=!0,Au);case"textInput":return e=t.data,e===Au&&Nu?null:e;default:return null}}function tm(e,t){if(zn)return e==="compositionend"||!Ki&&Su(e,t)?(e=wu(),po=qi=Ma=null,zn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ju&&t.locale!=="ko"?null:t.data;default:return null}}var am={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Eu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!am[e.type]:t==="textarea"}function Yu(e,t,a,n){Bn?Cn?Cn.push(n):Cn=[n]:Bn=n,t=ci(t,"onChange"),0<t.length&&(a=new vo("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var vl=null,xl=null;function nm(e){hh(e,0)}function ko(e){var t=ml(e);if(du(t))return e}function Mu(e,t){if(e==="change")return t}var Bu=!1;if(ha){var Xi;if(ha){var Qi="oninput"in document;if(!Qi){var Cu=document.createElement("div");Cu.setAttribute("oninput","return;"),Qi=typeof Cu.oninput=="function"}Xi=Qi}else Xi=!1;Bu=Xi&&(!document.documentMode||9<document.documentMode)}function zu(){vl&&(vl.detachEvent("onpropertychange",Uu),xl=vl=null)}function Uu(e){if(e.propertyName==="value"&&ko(xl)){var t=[];Yu(t,xl,e,Di(e)),bu(nm,t)}}function lm(e,t,a){e==="focusin"?(zu(),vl=t,xl=a,vl.attachEvent("onpropertychange",Uu)):e==="focusout"&&zu()}function om(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ko(xl)}function im(e,t){if(e==="click")return ko(t)}function sm(e,t){if(e==="input"||e==="change")return ko(t)}function rm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Tt=typeof Object.is=="function"?Object.is:rm;function kl(e,t){if(Tt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!K.call(t,l)||!Tt(e[l],t[l]))return!1}return!0}function Vu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ou(e,t){var a=Vu(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Vu(a)}}function _u(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?_u(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Du(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=yo(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=yo(e.document)}return t}function Zi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var um=ha&&"documentMode"in document&&11>=document.documentMode,Un=null,Ji=null,Il=null,$i=!1;function Hu(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;$i||Un==null||Un!==yo(n)||(n=Un,"selectionStart"in n&&Zi(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Il&&kl(Il,n)||(Il=n,n=ci(Ji,"onSelect"),0<n.length&&(t=new vo("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Un)))}function on(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Vn={animationend:on("Animation","AnimationEnd"),animationiteration:on("Animation","AnimationIteration"),animationstart:on("Animation","AnimationStart"),transitionrun:on("Transition","TransitionRun"),transitionstart:on("Transition","TransitionStart"),transitioncancel:on("Transition","TransitionCancel"),transitionend:on("Transition","TransitionEnd")},Pi={},Ru={};ha&&(Ru=document.createElement("div").style,"AnimationEvent"in window||(delete Vn.animationend.animation,delete Vn.animationiteration.animation,delete Vn.animationstart.animation),"TransitionEvent"in window||delete Vn.transitionend.transition);function sn(e){if(Pi[e])return Pi[e];if(!Vn[e])return e;var t=Vn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Ru)return Pi[e]=t[a];return e}var qu=sn("animationend"),Lu=sn("animationiteration"),Gu=sn("animationstart"),cm=sn("transitionrun"),dm=sn("transitionstart"),hm=sn("transitioncancel"),Wu=sn("transitionend"),Fu=new Map,es="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");es.push("scrollEnd");function Xt(e,t){Fu.set(e,t),nn(t,[e])}var Io=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Dt=[],On=0,ts=0;function jo(){for(var e=On,t=ts=On=0;t<e;){var a=Dt[t];Dt[t++]=null;var n=Dt[t];Dt[t++]=null;var l=Dt[t];Dt[t++]=null;var o=Dt[t];if(Dt[t++]=null,n!==null&&l!==null){var s=n.pending;s===null?l.next=l:(l.next=s.next,s.next=l),n.pending=l}o!==0&&Ku(a,l,o)}}function Ao(e,t,a,n){Dt[On++]=e,Dt[On++]=t,Dt[On++]=a,Dt[On++]=n,ts|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function as(e,t,a,n){return Ao(e,t,a,n),No(e)}function rn(e,t){return Ao(e,null,null,t),No(e)}function Ku(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var l=!1,o=e.return;o!==null;)o.childLanes|=a,n=o.alternate,n!==null&&(n.childLanes|=a),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(l=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,l&&t!==null&&(l=31-ft(a),e=o.hiddenUpdates,n=e[l],n===null?e[l]=[t]:n.push(t),t.lane=a|536870912),o):null}function No(e){if(50<Wl)throw Wl=0,dr=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var _n={};function fm(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Et(e,t,a,n){return new fm(e,t,a,n)}function ns(e){return e=e.prototype,!(!e||!e.isReactComponent)}function fa(e,t){var a=e.alternate;return a===null?(a=Et(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Xu(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function So(e,t,a,n,l,o){var s=0;if(n=e,typeof e=="function")ns(e)&&(s=1);else if(typeof e=="string")s=by(e,a,_.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case _e:return e=Et(31,a,t,l),e.elementType=_e,e.lanes=o,e;case $:return un(a.children,l,o,t);case Ee:s=8,l|=24;break;case ze:return e=Et(12,a,t,l|2),e.elementType=ze,e.lanes=o,e;case He:return e=Et(13,a,t,l),e.elementType=He,e.lanes=o,e;case ke:return e=Et(19,a,t,l),e.elementType=ke,e.lanes=o,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ge:s=10;break e;case Ue:s=9;break e;case Be:s=11;break e;case Z:s=14;break e;case pe:s=16,n=null;break e}s=29,a=Error(d(130,e===null?"null":typeof e,"")),n=null}return t=Et(s,a,t,l),t.elementType=e,t.type=n,t.lanes=o,t}function un(e,t,a,n){return e=Et(7,e,n,t),e.lanes=a,e}function ls(e,t,a){return e=Et(6,e,null,t),e.lanes=a,e}function Qu(e){var t=Et(18,null,null,0);return t.stateNode=e,t}function os(e,t,a){return t=Et(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Zu=new WeakMap;function Ht(e,t){if(typeof e=="object"&&e!==null){var a=Zu.get(e);return a!==void 0?a:(t={value:e,source:t,stack:E(t)},Zu.set(e,t),t)}return{value:e,source:t,stack:E(t)}}var Dn=[],Hn=0,To=null,jl=0,Rt=[],qt=0,Ba=null,ta=1,aa="";function ma(e,t){Dn[Hn++]=jl,Dn[Hn++]=To,To=e,jl=t}function Ju(e,t,a){Rt[qt++]=ta,Rt[qt++]=aa,Rt[qt++]=Ba,Ba=e;var n=ta;e=aa;var l=32-ft(n)-1;n&=~(1<<l),a+=1;var o=32-ft(t)+l;if(30<o){var s=l-l%5;o=(n&(1<<s)-1).toString(32),n>>=s,l-=s,ta=1<<32-ft(t)+l|a<<l|n,aa=o+e}else ta=1<<o|a<<l|n,aa=e}function is(e){e.return!==null&&(ma(e,1),Ju(e,1,0))}function ss(e){for(;e===To;)To=Dn[--Hn],Dn[Hn]=null,jl=Dn[--Hn],Dn[Hn]=null;for(;e===Ba;)Ba=Rt[--qt],Rt[qt]=null,aa=Rt[--qt],Rt[qt]=null,ta=Rt[--qt],Rt[qt]=null}function $u(e,t){Rt[qt++]=ta,Rt[qt++]=aa,Rt[qt++]=Ba,ta=t.id,aa=t.overflow,Ba=e}var rt=null,Ve=null,ye=!1,Ca=null,Lt=!1,rs=Error(d(519));function za(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Al(Ht(t,e)),rs}function Pu(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[st]=e,t[wt]=n,a){case"dialog":de("cancel",t),de("close",t);break;case"iframe":case"object":case"embed":de("load",t);break;case"video":case"audio":for(a=0;a<Kl.length;a++)de(Kl[a],t);break;case"source":de("error",t);break;case"img":case"image":case"link":de("error",t),de("load",t);break;case"details":de("toggle",t);break;case"input":de("invalid",t),hu(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":de("invalid",t);break;case"textarea":de("invalid",t),mu(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||gh(t.textContent,a)?(n.popover!=null&&(de("beforetoggle",t),de("toggle",t)),n.onScroll!=null&&de("scroll",t),n.onScrollEnd!=null&&de("scrollend",t),n.onClick!=null&&(t.onclick=da),t=!0):t=!1,t||za(e,!0)}function ec(e){for(rt=e.return;rt;)switch(rt.tag){case 5:case 31:case 13:Lt=!1;return;case 27:case 3:Lt=!0;return;default:rt=rt.return}}function Rn(e){if(e!==rt)return!1;if(!ye)return ec(e),ye=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Nr(e.type,e.memoizedProps)),a=!a),a&&Ve&&za(e),ec(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Ve=Ah(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Ve=Ah(e)}else t===27?(t=Ve,Xa(e.type)?(e=Mr,Mr=null,Ve=e):Ve=t):Ve=rt?Wt(e.stateNode.nextSibling):null;return!0}function cn(){Ve=rt=null,ye=!1}function us(){var e=Ca;return e!==null&&(jt===null?jt=e:jt.push.apply(jt,e),Ca=null),e}function Al(e){Ca===null?Ca=[e]:Ca.push(e)}var cs=f(null),dn=null,ya=null;function Ua(e,t,a){p(cs,t._currentValue),t._currentValue=a}function ga(e){e._currentValue=cs.current,j(cs)}function ds(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function hs(e,t,a,n){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var o=l.dependencies;if(o!==null){var s=l.child;o=o.firstContext;e:for(;o!==null;){var u=o;o=l;for(var c=0;c<t.length;c++)if(u.context===t[c]){o.lanes|=a,u=o.alternate,u!==null&&(u.lanes|=a),ds(o.return,a,e),n||(s=null);break e}o=u.next}}else if(l.tag===18){if(s=l.return,s===null)throw Error(d(341));s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),ds(s,a,e),s=null}else s=l.child;if(s!==null)s.return=l;else for(s=l;s!==null;){if(s===e){s=null;break}if(l=s.sibling,l!==null){l.return=s.return,s=l;break}s=s.return}l=s}}function qn(e,t,a,n){e=null;for(var l=t,o=!1;l!==null;){if(!o){if((l.flags&524288)!==0)o=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var s=l.alternate;if(s===null)throw Error(d(387));if(s=s.memoizedProps,s!==null){var u=l.type;Tt(l.pendingProps.value,s.value)||(e!==null?e.push(u):e=[u])}}else if(l===se.current){if(s=l.alternate,s===null)throw Error(d(387));s.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push($l):e=[$l])}l=l.return}e!==null&&hs(t,e,a,n),t.flags|=262144}function Eo(e){for(e=e.firstContext;e!==null;){if(!Tt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function hn(e){dn=e,ya=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ut(e){return tc(dn,e)}function Yo(e,t){return dn===null&&hn(e),tc(e,t)}function tc(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ya===null){if(e===null)throw Error(d(308));ya=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ya=ya.next=t;return a}var mm=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},ym=r.unstable_scheduleCallback,gm=r.unstable_NormalPriority,$e={$$typeof:ge,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fs(){return{controller:new mm,data:new Map,refCount:0}}function Nl(e){e.refCount--,e.refCount===0&&ym(gm,function(){e.controller.abort()})}var Sl=null,ms=0,Ln=0,Gn=null;function pm(e,t){if(Sl===null){var a=Sl=[];ms=0,Ln=pr(),Gn={status:"pending",value:void 0,then:function(n){a.push(n)}}}return ms++,t.then(ac,ac),t}function ac(){if(--ms===0&&Sl!==null){Gn!==null&&(Gn.status="fulfilled");var e=Sl;Sl=null,Ln=0,Gn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function bm(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var l=0;l<a.length;l++)(0,a[l])(t)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var nc=x.S;x.S=function(e,t){Hd=it(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&pm(e,t),nc!==null&&nc(e,t)};var fn=f(null);function ys(){var e=fn.current;return e!==null?e:Me.pooledCache}function Mo(e,t){t===null?p(fn,fn.current):p(fn,t.pool)}function lc(){var e=ys();return e===null?null:{parent:$e._currentValue,pool:e}}var Wn=Error(d(460)),gs=Error(d(474)),Bo=Error(d(542)),Co={then:function(){}};function oc(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ic(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(da,da),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,rc(e),e;default:if(typeof t.status=="string")t.then(da,da);else{if(e=Me,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=n}},function(n){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,rc(e),e}throw yn=t,Wn}}function mn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(yn=a,Wn):a}}var yn=null;function sc(){if(yn===null)throw Error(d(459));var e=yn;return yn=null,e}function rc(e){if(e===Wn||e===Bo)throw Error(d(483))}var Fn=null,Tl=0;function zo(e){var t=Tl;return Tl+=1,Fn===null&&(Fn=[]),ic(Fn,e,t)}function El(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Uo(e,t){throw t.$$typeof===O?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function uc(e){function t(m,h){if(e){var y=m.deletions;y===null?(m.deletions=[h],m.flags|=16):y.push(h)}}function a(m,h){if(!e)return null;for(;h!==null;)t(m,h),h=h.sibling;return null}function n(m){for(var h=new Map;m!==null;)m.key!==null?h.set(m.key,m):h.set(m.index,m),m=m.sibling;return h}function l(m,h){return m=fa(m,h),m.index=0,m.sibling=null,m}function o(m,h,y){return m.index=y,e?(y=m.alternate,y!==null?(y=y.index,y<h?(m.flags|=67108866,h):y):(m.flags|=67108866,h)):(m.flags|=1048576,h)}function s(m){return e&&m.alternate===null&&(m.flags|=67108866),m}function u(m,h,y,T){return h===null||h.tag!==6?(h=ls(y,m.mode,T),h.return=m,h):(h=l(h,y),h.return=m,h)}function c(m,h,y,T){var J=y.type;return J===$?S(m,h,y.props.children,T,y.key):h!==null&&(h.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===pe&&mn(J)===h.type)?(h=l(h,y.props),El(h,y),h.return=m,h):(h=So(y.type,y.key,y.props,null,m.mode,T),El(h,y),h.return=m,h)}function g(m,h,y,T){return h===null||h.tag!==4||h.stateNode.containerInfo!==y.containerInfo||h.stateNode.implementation!==y.implementation?(h=os(y,m.mode,T),h.return=m,h):(h=l(h,y.children||[]),h.return=m,h)}function S(m,h,y,T,J){return h===null||h.tag!==7?(h=un(y,m.mode,T,J),h.return=m,h):(h=l(h,y),h.return=m,h)}function Y(m,h,y){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return h=ls(""+h,m.mode,y),h.return=m,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case ae:return y=So(h.type,h.key,h.props,null,m.mode,y),El(y,h),y.return=m,y;case D:return h=os(h,m.mode,y),h.return=m,h;case pe:return h=mn(h),Y(m,h,y)}if(Le(h)||X(h))return h=un(h,m.mode,y,null),h.return=m,h;if(typeof h.then=="function")return Y(m,zo(h),y);if(h.$$typeof===ge)return Y(m,Yo(m,h),y);Uo(m,h)}return null}function b(m,h,y,T){var J=h!==null?h.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return J!==null?null:u(m,h,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ae:return y.key===J?c(m,h,y,T):null;case D:return y.key===J?g(m,h,y,T):null;case pe:return y=mn(y),b(m,h,y,T)}if(Le(y)||X(y))return J!==null?null:S(m,h,y,T,null);if(typeof y.then=="function")return b(m,h,zo(y),T);if(y.$$typeof===ge)return b(m,h,Yo(m,y),T);Uo(m,y)}return null}function I(m,h,y,T,J){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return m=m.get(y)||null,u(h,m,""+T,J);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case ae:return m=m.get(T.key===null?y:T.key)||null,c(h,m,T,J);case D:return m=m.get(T.key===null?y:T.key)||null,g(h,m,T,J);case pe:return T=mn(T),I(m,h,y,T,J)}if(Le(T)||X(T))return m=m.get(y)||null,S(h,m,T,J,null);if(typeof T.then=="function")return I(m,h,y,zo(T),J);if(T.$$typeof===ge)return I(m,h,y,Yo(h,T),J);Uo(h,T)}return null}function W(m,h,y,T){for(var J=null,be=null,F=h,ue=h=0,me=null;F!==null&&ue<y.length;ue++){F.index>ue?(me=F,F=null):me=F.sibling;var we=b(m,F,y[ue],T);if(we===null){F===null&&(F=me);break}e&&F&&we.alternate===null&&t(m,F),h=o(we,h,ue),be===null?J=we:be.sibling=we,be=we,F=me}if(ue===y.length)return a(m,F),ye&&ma(m,ue),J;if(F===null){for(;ue<y.length;ue++)F=Y(m,y[ue],T),F!==null&&(h=o(F,h,ue),be===null?J=F:be.sibling=F,be=F);return ye&&ma(m,ue),J}for(F=n(F);ue<y.length;ue++)me=I(F,m,ue,y[ue],T),me!==null&&(e&&me.alternate!==null&&F.delete(me.key===null?ue:me.key),h=o(me,h,ue),be===null?J=me:be.sibling=me,be=me);return e&&F.forEach(function(Pa){return t(m,Pa)}),ye&&ma(m,ue),J}function ee(m,h,y,T){if(y==null)throw Error(d(151));for(var J=null,be=null,F=h,ue=h=0,me=null,we=y.next();F!==null&&!we.done;ue++,we=y.next()){F.index>ue?(me=F,F=null):me=F.sibling;var Pa=b(m,F,we.value,T);if(Pa===null){F===null&&(F=me);break}e&&F&&Pa.alternate===null&&t(m,F),h=o(Pa,h,ue),be===null?J=Pa:be.sibling=Pa,be=Pa,F=me}if(we.done)return a(m,F),ye&&ma(m,ue),J;if(F===null){for(;!we.done;ue++,we=y.next())we=Y(m,we.value,T),we!==null&&(h=o(we,h,ue),be===null?J=we:be.sibling=we,be=we);return ye&&ma(m,ue),J}for(F=n(F);!we.done;ue++,we=y.next())we=I(F,m,ue,we.value,T),we!==null&&(e&&we.alternate!==null&&F.delete(we.key===null?ue:we.key),h=o(we,h,ue),be===null?J=we:be.sibling=we,be=we);return e&&F.forEach(function(Ey){return t(m,Ey)}),ye&&ma(m,ue),J}function Te(m,h,y,T){if(typeof y=="object"&&y!==null&&y.type===$&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case ae:e:{for(var J=y.key;h!==null;){if(h.key===J){if(J=y.type,J===$){if(h.tag===7){a(m,h.sibling),T=l(h,y.props.children),T.return=m,m=T;break e}}else if(h.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===pe&&mn(J)===h.type){a(m,h.sibling),T=l(h,y.props),El(T,y),T.return=m,m=T;break e}a(m,h);break}else t(m,h);h=h.sibling}y.type===$?(T=un(y.props.children,m.mode,T,y.key),T.return=m,m=T):(T=So(y.type,y.key,y.props,null,m.mode,T),El(T,y),T.return=m,m=T)}return s(m);case D:e:{for(J=y.key;h!==null;){if(h.key===J)if(h.tag===4&&h.stateNode.containerInfo===y.containerInfo&&h.stateNode.implementation===y.implementation){a(m,h.sibling),T=l(h,y.children||[]),T.return=m,m=T;break e}else{a(m,h);break}else t(m,h);h=h.sibling}T=os(y,m.mode,T),T.return=m,m=T}return s(m);case pe:return y=mn(y),Te(m,h,y,T)}if(Le(y))return W(m,h,y,T);if(X(y)){if(J=X(y),typeof J!="function")throw Error(d(150));return y=J.call(y),ee(m,h,y,T)}if(typeof y.then=="function")return Te(m,h,zo(y),T);if(y.$$typeof===ge)return Te(m,h,Yo(m,y),T);Uo(m,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,h!==null&&h.tag===6?(a(m,h.sibling),T=l(h,y),T.return=m,m=T):(a(m,h),T=ls(y,m.mode,T),T.return=m,m=T),s(m)):a(m,h)}return function(m,h,y,T){try{Tl=0;var J=Te(m,h,y,T);return Fn=null,J}catch(F){if(F===Wn||F===Bo)throw F;var be=Et(29,F,null,m.mode);return be.lanes=T,be.return=m,be}finally{}}}var gn=uc(!0),cc=uc(!1),Va=!1;function ps(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bs(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Oa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _a(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(ve&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,t=No(e),Ku(e,null,a),t}return Ao(e,n,t,a),No(e)}function Yl(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,tu(e,a)}}function ws(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,o=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};o===null?l=o=s:o=o.next=s,a=a.next}while(a!==null);o===null?l=o=t:o=o.next=t}else l=o=t;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var vs=!1;function Ml(){if(vs){var e=Gn;if(e!==null)throw e}}function Bl(e,t,a,n){vs=!1;var l=e.updateQueue;Va=!1;var o=l.firstBaseUpdate,s=l.lastBaseUpdate,u=l.shared.pending;if(u!==null){l.shared.pending=null;var c=u,g=c.next;c.next=null,s===null?o=g:s.next=g,s=c;var S=e.alternate;S!==null&&(S=S.updateQueue,u=S.lastBaseUpdate,u!==s&&(u===null?S.firstBaseUpdate=g:u.next=g,S.lastBaseUpdate=c))}if(o!==null){var Y=l.baseState;s=0,S=g=c=null,u=o;do{var b=u.lane&-536870913,I=b!==u.lane;if(I?(fe&b)===b:(n&b)===b){b!==0&&b===Ln&&(vs=!0),S!==null&&(S=S.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{var W=e,ee=u;b=t;var Te=a;switch(ee.tag){case 1:if(W=ee.payload,typeof W=="function"){Y=W.call(Te,Y,b);break e}Y=W;break e;case 3:W.flags=W.flags&-65537|128;case 0:if(W=ee.payload,b=typeof W=="function"?W.call(Te,Y,b):W,b==null)break e;Y=B({},Y,b);break e;case 2:Va=!0}}b=u.callback,b!==null&&(e.flags|=64,I&&(e.flags|=8192),I=l.callbacks,I===null?l.callbacks=[b]:I.push(b))}else I={lane:b,tag:u.tag,payload:u.payload,callback:u.callback,next:null},S===null?(g=S=I,c=Y):S=S.next=I,s|=b;if(u=u.next,u===null){if(u=l.shared.pending,u===null)break;I=u,u=I.next,I.next=null,l.lastBaseUpdate=I,l.shared.pending=null}}while(!0);S===null&&(c=Y),l.baseState=c,l.firstBaseUpdate=g,l.lastBaseUpdate=S,o===null&&(l.shared.lanes=0),La|=s,e.lanes=s,e.memoizedState=Y}}function dc(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function hc(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)dc(a[e],t)}var Kn=f(null),Vo=f(0);function fc(e,t){e=Aa,p(Vo,e),p(Kn,t),Aa=e|t.baseLanes}function xs(){p(Vo,Aa),p(Kn,Kn.current)}function ks(){Aa=Vo.current,j(Kn),j(Vo)}var Yt=f(null),Gt=null;function Da(e){var t=e.alternate;p(Qe,Qe.current&1),p(Yt,e),Gt===null&&(t===null||Kn.current!==null||t.memoizedState!==null)&&(Gt=e)}function Is(e){p(Qe,Qe.current),p(Yt,e),Gt===null&&(Gt=e)}function mc(e){e.tag===22?(p(Qe,Qe.current),p(Yt,e),Gt===null&&(Gt=e)):Ha()}function Ha(){p(Qe,Qe.current),p(Yt,Yt.current)}function Mt(e){j(Yt),Gt===e&&(Gt=null),j(Qe)}var Qe=f(0);function Oo(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Er(a)||Yr(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var pa=0,re=null,Ne=null,Pe=null,_o=!1,Xn=!1,pn=!1,Do=0,Cl=0,Qn=null,wm=0;function Fe(){throw Error(d(321))}function js(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Tt(e[a],t[a]))return!1;return!0}function As(e,t,a,n,l,o){return pa=o,re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,x.H=e===null||e.memoizedState===null?Jc:Hs,pn=!1,o=a(n,l),pn=!1,Xn&&(o=gc(t,a,n,l)),yc(e),o}function yc(e){x.H=Vl;var t=Ne!==null&&Ne.next!==null;if(pa=0,Pe=Ne=re=null,_o=!1,Cl=0,Qn=null,t)throw Error(d(300));e===null||et||(e=e.dependencies,e!==null&&Eo(e)&&(et=!0))}function gc(e,t,a,n){re=e;var l=0;do{if(Xn&&(Qn=null),Cl=0,Xn=!1,25<=l)throw Error(d(301));if(l+=1,Pe=Ne=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}x.H=$c,o=t(a,n)}while(Xn);return o}function vm(){var e=x.H,t=e.useState()[0];return t=typeof t.then=="function"?zl(t):t,e=e.useState()[0],(Ne!==null?Ne.memoizedState:null)!==e&&(re.flags|=1024),t}function Ns(){var e=Do!==0;return Do=0,e}function Ss(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Ts(e){if(_o){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}_o=!1}pa=0,Pe=Ne=re=null,Xn=!1,Cl=Do=0,Qn=null}function gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Pe===null?re.memoizedState=Pe=e:Pe=Pe.next=e,Pe}function Ze(){if(Ne===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=Ne.next;var t=Pe===null?re.memoizedState:Pe.next;if(t!==null)Pe=t,Ne=e;else{if(e===null)throw re.alternate===null?Error(d(467)):Error(d(310));Ne=e,e={memoizedState:Ne.memoizedState,baseState:Ne.baseState,baseQueue:Ne.baseQueue,queue:Ne.queue,next:null},Pe===null?re.memoizedState=Pe=e:Pe=Pe.next=e}return Pe}function Ho(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zl(e){var t=Cl;return Cl+=1,Qn===null&&(Qn=[]),e=ic(Qn,e,t),t=re,(Pe===null?t.memoizedState:Pe.next)===null&&(t=t.alternate,x.H=t===null||t.memoizedState===null?Jc:Hs),e}function Ro(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return zl(e);if(e.$$typeof===ge)return ut(e)}throw Error(d(438,String(e)))}function Es(e){var t=null,a=re.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=re.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Ho(),re.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=Re;return t.index++,a}function ba(e,t){return typeof t=="function"?t(e):t}function qo(e){var t=Ze();return Ys(t,Ne,e)}function Ys(e,t,a){var n=e.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=a;var l=e.baseQueue,o=n.pending;if(o!==null){if(l!==null){var s=l.next;l.next=o.next,o.next=s}t.baseQueue=l=o,n.pending=null}if(o=e.baseState,l===null)e.memoizedState=o;else{t=l.next;var u=s=null,c=null,g=t,S=!1;do{var Y=g.lane&-536870913;if(Y!==g.lane?(fe&Y)===Y:(pa&Y)===Y){var b=g.revertLane;if(b===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),Y===Ln&&(S=!0);else if((pa&b)===b){g=g.next,b===Ln&&(S=!0);continue}else Y={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},c===null?(u=c=Y,s=o):c=c.next=Y,re.lanes|=b,La|=b;Y=g.action,pn&&a(o,Y),o=g.hasEagerState?g.eagerState:a(o,Y)}else b={lane:Y,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},c===null?(u=c=b,s=o):c=c.next=b,re.lanes|=Y,La|=Y;g=g.next}while(g!==null&&g!==t);if(c===null?s=o:c.next=u,!Tt(o,e.memoizedState)&&(et=!0,S&&(a=Gn,a!==null)))throw a;e.memoizedState=o,e.baseState=s,e.baseQueue=c,n.lastRenderedState=o}return l===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Ms(e){var t=Ze(),a=t.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=e;var n=a.dispatch,l=a.pending,o=t.memoizedState;if(l!==null){a.pending=null;var s=l=l.next;do o=e(o,s.action),s=s.next;while(s!==l);Tt(o,t.memoizedState)||(et=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),a.lastRenderedState=o}return[o,n]}function pc(e,t,a){var n=re,l=Ze(),o=ye;if(o){if(a===void 0)throw Error(d(407));a=a()}else a=t();var s=!Tt((Ne||l).memoizedState,a);if(s&&(l.memoizedState=a,et=!0),l=l.queue,zs(vc.bind(null,n,l,e),[e]),l.getSnapshot!==t||s||Pe!==null&&Pe.memoizedState.tag&1){if(n.flags|=2048,Zn(9,{destroy:void 0},wc.bind(null,n,l,a,t),null),Me===null)throw Error(d(349));o||(pa&127)!==0||bc(n,t,a)}return a}function bc(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=re.updateQueue,t===null?(t=Ho(),re.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function wc(e,t,a,n){t.value=a,t.getSnapshot=n,xc(t)&&kc(e)}function vc(e,t,a){return a(function(){xc(t)&&kc(e)})}function xc(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Tt(e,a)}catch{return!0}}function kc(e){var t=rn(e,2);t!==null&&At(t,e,2)}function Bs(e){var t=gt();if(typeof e=="function"){var a=e;if(e=a(),pn){ea(!0);try{a()}finally{ea(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:e},t}function Ic(e,t,a,n){return e.baseState=a,Ys(e,Ne,typeof n=="function"?n:ba)}function xm(e,t,a,n,l){if(Wo(e))throw Error(d(485));if(e=t.action,e!==null){var o={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){o.listeners.push(s)}};x.T!==null?a(!0):o.isTransition=!1,n(o),a=t.pending,a===null?(o.next=t.pending=o,jc(t,o)):(o.next=a.next,t.pending=a.next=o)}}function jc(e,t){var a=t.action,n=t.payload,l=e.state;if(t.isTransition){var o=x.T,s={};x.T=s;try{var u=a(l,n),c=x.S;c!==null&&c(s,u),Ac(e,t,u)}catch(g){Cs(e,t,g)}finally{o!==null&&s.types!==null&&(o.types=s.types),x.T=o}}else try{o=a(l,n),Ac(e,t,o)}catch(g){Cs(e,t,g)}}function Ac(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Nc(e,t,n)},function(n){return Cs(e,t,n)}):Nc(e,t,a)}function Nc(e,t,a){t.status="fulfilled",t.value=a,Sc(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,jc(e,a)))}function Cs(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,Sc(t),t=t.next;while(t!==n)}e.action=null}function Sc(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Tc(e,t){return t}function Ec(e,t){if(ye){var a=Me.formState;if(a!==null){e:{var n=re;if(ye){if(Ve){t:{for(var l=Ve,o=Lt;l.nodeType!==8;){if(!o){l=null;break t}if(l=Wt(l.nextSibling),l===null){l=null;break t}}o=l.data,l=o==="F!"||o==="F"?l:null}if(l){Ve=Wt(l.nextSibling),n=l.data==="F!";break e}}za(n)}n=!1}n&&(t=a[0])}}return a=gt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tc,lastRenderedState:t},a.queue=n,a=Xc.bind(null,re,n),n.dispatch=a,n=Bs(!1),o=Ds.bind(null,re,!1,n.queue),n=gt(),l={state:t,dispatch:null,action:e,pending:null},n.queue=l,a=xm.bind(null,re,l,o,a),l.dispatch=a,n.memoizedState=e,[t,a,!1]}function Yc(e){var t=Ze();return Mc(t,Ne,e)}function Mc(e,t,a){if(t=Ys(e,t,Tc)[0],e=qo(ba)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=zl(t)}catch(s){throw s===Wn?Bo:s}else n=t;t=Ze();var l=t.queue,o=l.dispatch;return a!==t.memoizedState&&(re.flags|=2048,Zn(9,{destroy:void 0},km.bind(null,l,a),null)),[n,o,e]}function km(e,t){e.action=t}function Bc(e){var t=Ze(),a=Ne;if(a!==null)return Mc(t,a,e);Ze(),t=t.memoizedState,a=Ze();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Zn(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=re.updateQueue,t===null&&(t=Ho(),re.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Cc(){return Ze().memoizedState}function Lo(e,t,a,n){var l=gt();re.flags|=e,l.memoizedState=Zn(1|t,{destroy:void 0},a,n===void 0?null:n)}function Go(e,t,a,n){var l=Ze();n=n===void 0?null:n;var o=l.memoizedState.inst;Ne!==null&&n!==null&&js(n,Ne.memoizedState.deps)?l.memoizedState=Zn(t,o,a,n):(re.flags|=e,l.memoizedState=Zn(1|t,o,a,n))}function zc(e,t){Lo(8390656,8,e,t)}function zs(e,t){Go(2048,8,e,t)}function Im(e){re.flags|=4;var t=re.updateQueue;if(t===null)t=Ho(),re.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Uc(e){var t=Ze().memoizedState;return Im({ref:t,nextImpl:e}),function(){if((ve&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function Vc(e,t){return Go(4,2,e,t)}function Oc(e,t){return Go(4,4,e,t)}function _c(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Dc(e,t,a){a=a!=null?a.concat([e]):null,Go(4,4,_c.bind(null,t,e),a)}function Us(){}function Hc(e,t){var a=Ze();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&js(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function Rc(e,t){var a=Ze();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&js(t,n[1]))return n[0];if(n=e(),pn){ea(!0);try{e()}finally{ea(!1)}}return a.memoizedState=[n,t],n}function Vs(e,t,a){return a===void 0||(pa&1073741824)!==0&&(fe&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=qd(),re.lanes|=e,La|=e,a)}function qc(e,t,a,n){return Tt(a,t)?a:Kn.current!==null?(e=Vs(e,a,n),Tt(e,t)||(et=!0),e):(pa&42)===0||(pa&1073741824)!==0&&(fe&261930)===0?(et=!0,e.memoizedState=a):(e=qd(),re.lanes|=e,La|=e,t)}function Lc(e,t,a,n,l){var o=C.p;C.p=o!==0&&8>o?o:8;var s=x.T,u={};x.T=u,Ds(e,!1,t,a);try{var c=l(),g=x.S;if(g!==null&&g(u,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var S=bm(c,n);Ul(e,t,S,zt(e))}else Ul(e,t,n,zt(e))}catch(Y){Ul(e,t,{then:function(){},status:"rejected",reason:Y},zt())}finally{C.p=o,s!==null&&u.types!==null&&(s.types=u.types),x.T=s}}function jm(){}function Os(e,t,a,n){if(e.tag!==5)throw Error(d(476));var l=Gc(e).queue;Lc(e,l,t,R,a===null?jm:function(){return Wc(e),a(n)})}function Gc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:R,baseState:R,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:R},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Wc(e){var t=Gc(e);t.next===null&&(t=e.alternate.memoizedState),Ul(e,t.next.queue,{},zt())}function _s(){return ut($l)}function Fc(){return Ze().memoizedState}function Kc(){return Ze().memoizedState}function Am(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=zt();e=Oa(a);var n=_a(t,e,a);n!==null&&(At(n,t,a),Yl(n,t,a)),t={cache:fs()},e.payload=t;return}t=t.return}}function Nm(e,t,a){var n=zt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Wo(e)?Qc(t,a):(a=as(e,t,a,n),a!==null&&(At(a,e,n),Zc(a,t,n)))}function Xc(e,t,a){var n=zt();Ul(e,t,a,n)}function Ul(e,t,a,n){var l={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Wo(e))Qc(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var s=t.lastRenderedState,u=o(s,a);if(l.hasEagerState=!0,l.eagerState=u,Tt(u,s))return Ao(e,t,l,0),Me===null&&jo(),!1}catch{}finally{}if(a=as(e,t,l,n),a!==null)return At(a,e,n),Zc(a,t,n),!0}return!1}function Ds(e,t,a,n){if(n={lane:2,revertLane:pr(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Wo(e)){if(t)throw Error(d(479))}else t=as(e,a,n,2),t!==null&&At(t,e,2)}function Wo(e){var t=e.alternate;return e===re||t!==null&&t===re}function Qc(e,t){Xn=_o=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Zc(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,tu(e,a)}}var Vl={readContext:ut,use:Ro,useCallback:Fe,useContext:Fe,useEffect:Fe,useImperativeHandle:Fe,useLayoutEffect:Fe,useInsertionEffect:Fe,useMemo:Fe,useReducer:Fe,useRef:Fe,useState:Fe,useDebugValue:Fe,useDeferredValue:Fe,useTransition:Fe,useSyncExternalStore:Fe,useId:Fe,useHostTransitionStatus:Fe,useFormState:Fe,useActionState:Fe,useOptimistic:Fe,useMemoCache:Fe,useCacheRefresh:Fe};Vl.useEffectEvent=Fe;var Jc={readContext:ut,use:Ro,useCallback:function(e,t){return gt().memoizedState=[e,t===void 0?null:t],e},useContext:ut,useEffect:zc,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Lo(4194308,4,_c.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Lo(4194308,4,e,t)},useInsertionEffect:function(e,t){Lo(4,2,e,t)},useMemo:function(e,t){var a=gt();t=t===void 0?null:t;var n=e();if(pn){ea(!0);try{e()}finally{ea(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=gt();if(a!==void 0){var l=a(t);if(pn){ea(!0);try{a(t)}finally{ea(!1)}}}else l=t;return n.memoizedState=n.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},n.queue=e,e=e.dispatch=Nm.bind(null,re,e),[n.memoizedState,e]},useRef:function(e){var t=gt();return e={current:e},t.memoizedState=e},useState:function(e){e=Bs(e);var t=e.queue,a=Xc.bind(null,re,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Us,useDeferredValue:function(e,t){var a=gt();return Vs(a,e,t)},useTransition:function(){var e=Bs(!1);return e=Lc.bind(null,re,e.queue,!0,!1),gt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=re,l=gt();if(ye){if(a===void 0)throw Error(d(407));a=a()}else{if(a=t(),Me===null)throw Error(d(349));(fe&127)!==0||bc(n,t,a)}l.memoizedState=a;var o={value:a,getSnapshot:t};return l.queue=o,zc(vc.bind(null,n,o,e),[e]),n.flags|=2048,Zn(9,{destroy:void 0},wc.bind(null,n,o,a,t),null),a},useId:function(){var e=gt(),t=Me.identifierPrefix;if(ye){var a=aa,n=ta;a=(n&~(1<<32-ft(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Do++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=wm++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:_s,useFormState:Ec,useActionState:Ec,useOptimistic:function(e){var t=gt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Ds.bind(null,re,!0,a),a.dispatch=t,[e,t]},useMemoCache:Es,useCacheRefresh:function(){return gt().memoizedState=Am.bind(null,re)},useEffectEvent:function(e){var t=gt(),a={impl:e};return t.memoizedState=a,function(){if((ve&2)!==0)throw Error(d(440));return a.impl.apply(void 0,arguments)}}},Hs={readContext:ut,use:Ro,useCallback:Hc,useContext:ut,useEffect:zs,useImperativeHandle:Dc,useInsertionEffect:Vc,useLayoutEffect:Oc,useMemo:Rc,useReducer:qo,useRef:Cc,useState:function(){return qo(ba)},useDebugValue:Us,useDeferredValue:function(e,t){var a=Ze();return qc(a,Ne.memoizedState,e,t)},useTransition:function(){var e=qo(ba)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:zl(e),t]},useSyncExternalStore:pc,useId:Fc,useHostTransitionStatus:_s,useFormState:Yc,useActionState:Yc,useOptimistic:function(e,t){var a=Ze();return Ic(a,Ne,e,t)},useMemoCache:Es,useCacheRefresh:Kc};Hs.useEffectEvent=Uc;var $c={readContext:ut,use:Ro,useCallback:Hc,useContext:ut,useEffect:zs,useImperativeHandle:Dc,useInsertionEffect:Vc,useLayoutEffect:Oc,useMemo:Rc,useReducer:Ms,useRef:Cc,useState:function(){return Ms(ba)},useDebugValue:Us,useDeferredValue:function(e,t){var a=Ze();return Ne===null?Vs(a,e,t):qc(a,Ne.memoizedState,e,t)},useTransition:function(){var e=Ms(ba)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:zl(e),t]},useSyncExternalStore:pc,useId:Fc,useHostTransitionStatus:_s,useFormState:Bc,useActionState:Bc,useOptimistic:function(e,t){var a=Ze();return Ne!==null?Ic(a,Ne,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Es,useCacheRefresh:Kc};$c.useEffectEvent=Uc;function Rs(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:B({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var qs={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=zt(),l=Oa(n);l.payload=t,a!=null&&(l.callback=a),t=_a(e,l,n),t!==null&&(At(t,e,n),Yl(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=zt(),l=Oa(n);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=_a(e,l,n),t!==null&&(At(t,e,n),Yl(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=zt(),n=Oa(a);n.tag=2,t!=null&&(n.callback=t),t=_a(e,n,a),t!==null&&(At(t,e,a),Yl(t,e,a))}};function Pc(e,t,a,n,l,o,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,o,s):t.prototype&&t.prototype.isPureReactComponent?!kl(a,n)||!kl(l,o):!0}function ed(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&qs.enqueueReplaceState(t,t.state,null)}function bn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=B({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}function td(e){Io(e)}function ad(e){console.error(e)}function nd(e){Io(e)}function Fo(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function ld(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Ls(e,t,a){return a=Oa(a),a.tag=3,a.payload={element:null},a.callback=function(){Fo(e,t)},a}function od(e){return e=Oa(e),e.tag=3,e}function id(e,t,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var o=n.value;e.payload=function(){return l(o)},e.callback=function(){ld(t,a,n)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){ld(t,a,n),typeof l!="function"&&(Ga===null?Ga=new Set([this]):Ga.add(this));var u=n.stack;this.componentDidCatch(n.value,{componentStack:u!==null?u:""})})}function Sm(e,t,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&qn(t,a,l,!0),a=Yt.current,a!==null){switch(a.tag){case 31:case 13:return Gt===null?li():a.alternate===null&&Ke===0&&(Ke=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===Co?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),mr(e,n,l)),!1;case 22:return a.flags|=65536,n===Co?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),mr(e,n,l)),!1}throw Error(d(435,a.tag))}return mr(e,n,l),li(),!1}if(ye)return t=Yt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,n!==rs&&(e=Error(d(422),{cause:n}),Al(Ht(e,a)))):(n!==rs&&(t=Error(d(423),{cause:n}),Al(Ht(t,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,n=Ht(n,a),l=Ls(e.stateNode,n,l),ws(e,l),Ke!==4&&(Ke=2)),!1;var o=Error(d(520),{cause:n});if(o=Ht(o,a),Gl===null?Gl=[o]:Gl.push(o),Ke!==4&&(Ke=2),t===null)return!0;n=Ht(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=Ls(a.stateNode,n,e),ws(a,e),!1;case 1:if(t=a.type,o=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Ga===null||!Ga.has(o))))return a.flags|=65536,l&=-l,a.lanes|=l,l=od(l),id(l,e,a,n),ws(a,l),!1}a=a.return}while(a!==null);return!1}var Gs=Error(d(461)),et=!1;function ct(e,t,a,n){t.child=e===null?cc(t,null,a,n):gn(t,e.child,a,n)}function sd(e,t,a,n,l){a=a.render;var o=t.ref;if("ref"in n){var s={};for(var u in n)u!=="ref"&&(s[u]=n[u])}else s=n;return hn(t),n=As(e,t,a,s,o,l),u=Ns(),e!==null&&!et?(Ss(e,t,l),wa(e,t,l)):(ye&&u&&is(t),t.flags|=1,ct(e,t,n,l),t.child)}function rd(e,t,a,n,l){if(e===null){var o=a.type;return typeof o=="function"&&!ns(o)&&o.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=o,ud(e,t,o,n,l)):(e=So(a.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!$s(e,l)){var s=o.memoizedProps;if(a=a.compare,a=a!==null?a:kl,a(s,n)&&e.ref===t.ref)return wa(e,t,l)}return t.flags|=1,e=fa(o,n),e.ref=t.ref,e.return=t,t.child=e}function ud(e,t,a,n,l){if(e!==null){var o=e.memoizedProps;if(kl(o,n)&&e.ref===t.ref)if(et=!1,t.pendingProps=n=o,$s(e,l))(e.flags&131072)!==0&&(et=!0);else return t.lanes=e.lanes,wa(e,t,l)}return Ws(e,t,a,n,l)}function cd(e,t,a,n){var l=n.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|a:a,e!==null){for(n=t.child=e.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~o}else n=0,t.child=null;return dd(e,t,o,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Mo(t,o!==null?o.cachePool:null),o!==null?fc(t,o):xs(),mc(t);else return n=t.lanes=536870912,dd(e,t,o!==null?o.baseLanes|a:a,a,n)}else o!==null?(Mo(t,o.cachePool),fc(t,o),Ha(),t.memoizedState=null):(e!==null&&Mo(t,null),xs(),Ha());return ct(e,t,l,a),t.child}function Ol(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function dd(e,t,a,n,l){var o=ys();return o=o===null?null:{parent:$e._currentValue,pool:o},t.memoizedState={baseLanes:a,cachePool:o},e!==null&&Mo(t,null),xs(),mc(t),e!==null&&qn(e,t,n,!0),t.childLanes=l,null}function Ko(e,t){return t=Qo({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function hd(e,t,a){return gn(t,e.child,null,a),e=Ko(t,t.pendingProps),e.flags|=2,Mt(t),t.memoizedState=null,e}function Tm(e,t,a){var n=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ye){if(n.mode==="hidden")return e=Ko(t,n),t.lanes=536870912,Ol(null,e);if(Is(t),(e=Ve)?(e=jh(e,Lt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ba!==null?{id:ta,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},a=Qu(e),a.return=t,t.child=a,rt=t,Ve=null)):e=null,e===null)throw za(t);return t.lanes=536870912,null}return Ko(t,n)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Is(t),l)if(t.flags&256)t.flags&=-257,t=hd(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(et||qn(e,t,a,!1),l=(a&e.childLanes)!==0,et||l){if(n=Me,n!==null&&(s=au(n,a),s!==0&&s!==o.retryLane))throw o.retryLane=s,rn(e,s),At(n,e,s),Gs;li(),t=hd(e,t,a)}else e=o.treeContext,Ve=Wt(s.nextSibling),rt=t,ye=!0,Ca=null,Lt=!1,e!==null&&$u(t,e),t=Ko(t,n),t.flags|=4096;return t}return e=fa(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Xo(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(d(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Ws(e,t,a,n,l){return hn(t),a=As(e,t,a,n,void 0,l),n=Ns(),e!==null&&!et?(Ss(e,t,l),wa(e,t,l)):(ye&&n&&is(t),t.flags|=1,ct(e,t,a,l),t.child)}function fd(e,t,a,n,l,o){return hn(t),t.updateQueue=null,a=gc(t,n,a,l),yc(e),n=Ns(),e!==null&&!et?(Ss(e,t,o),wa(e,t,o)):(ye&&n&&is(t),t.flags|=1,ct(e,t,a,o),t.child)}function md(e,t,a,n,l){if(hn(t),t.stateNode===null){var o=_n,s=a.contextType;typeof s=="object"&&s!==null&&(o=ut(s)),o=new a(n,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=qs,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=n,o.state=t.memoizedState,o.refs={},ps(t),s=a.contextType,o.context=typeof s=="object"&&s!==null?ut(s):_n,o.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Rs(t,a,s,n),o.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(s=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),s!==o.state&&qs.enqueueReplaceState(o,o.state,null),Bl(t,n,o,l),Ml(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){o=t.stateNode;var u=t.memoizedProps,c=bn(a,u);o.props=c;var g=o.context,S=a.contextType;s=_n,typeof S=="object"&&S!==null&&(s=ut(S));var Y=a.getDerivedStateFromProps;S=typeof Y=="function"||typeof o.getSnapshotBeforeUpdate=="function",u=t.pendingProps!==u,S||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(u||g!==s)&&ed(t,o,n,s),Va=!1;var b=t.memoizedState;o.state=b,Bl(t,n,o,l),Ml(),g=t.memoizedState,u||b!==g||Va?(typeof Y=="function"&&(Rs(t,a,Y,n),g=t.memoizedState),(c=Va||Pc(t,a,c,n,b,g,s))?(S||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=g),o.props=n,o.state=g,o.context=s,n=c):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{o=t.stateNode,bs(e,t),s=t.memoizedProps,S=bn(a,s),o.props=S,Y=t.pendingProps,b=o.context,g=a.contextType,c=_n,typeof g=="object"&&g!==null&&(c=ut(g)),u=a.getDerivedStateFromProps,(g=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==Y||b!==c)&&ed(t,o,n,c),Va=!1,b=t.memoizedState,o.state=b,Bl(t,n,o,l),Ml();var I=t.memoizedState;s!==Y||b!==I||Va||e!==null&&e.dependencies!==null&&Eo(e.dependencies)?(typeof u=="function"&&(Rs(t,a,u,n),I=t.memoizedState),(S=Va||Pc(t,a,S,n,b,I,c)||e!==null&&e.dependencies!==null&&Eo(e.dependencies))?(g||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(n,I,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(n,I,c)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=I),o.props=n,o.state=I,o.context=c,n=S):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=1024),n=!1)}return o=n,Xo(e,t),n=(t.flags&128)!==0,o||n?(o=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&n?(t.child=gn(t,e.child,null,l),t.child=gn(t,null,a,l)):ct(e,t,a,l),t.memoizedState=o.state,e=t.child):e=wa(e,t,l),e}function yd(e,t,a,n){return cn(),t.flags|=256,ct(e,t,a,n),t.child}var Fs={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ks(e){return{baseLanes:e,cachePool:lc()}}function Xs(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Ct),e}function gd(e,t,a){var n=t.pendingProps,l=!1,o=(t.flags&128)!==0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(Qe.current&2)!==0),s&&(l=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(ye){if(l?Da(t):Ha(),(e=Ve)?(e=jh(e,Lt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ba!==null?{id:ta,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},a=Qu(e),a.return=t,t.child=a,rt=t,Ve=null)):e=null,e===null)throw za(t);return Yr(e)?t.lanes=32:t.lanes=536870912,null}var u=n.children;return n=n.fallback,l?(Ha(),l=t.mode,u=Qo({mode:"hidden",children:u},l),n=un(n,l,a,null),u.return=t,n.return=t,u.sibling=n,t.child=u,n=t.child,n.memoizedState=Ks(a),n.childLanes=Xs(e,s,a),t.memoizedState=Fs,Ol(null,n)):(Da(t),Qs(t,u))}var c=e.memoizedState;if(c!==null&&(u=c.dehydrated,u!==null)){if(o)t.flags&256?(Da(t),t.flags&=-257,t=Zs(e,t,a)):t.memoizedState!==null?(Ha(),t.child=e.child,t.flags|=128,t=null):(Ha(),u=n.fallback,l=t.mode,n=Qo({mode:"visible",children:n.children},l),u=un(u,l,a,null),u.flags|=2,n.return=t,u.return=t,n.sibling=u,t.child=n,gn(t,e.child,null,a),n=t.child,n.memoizedState=Ks(a),n.childLanes=Xs(e,s,a),t.memoizedState=Fs,t=Ol(null,n));else if(Da(t),Yr(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var g=s.dgst;s=g,n=Error(d(419)),n.stack="",n.digest=s,Al({value:n,source:null,stack:null}),t=Zs(e,t,a)}else if(et||qn(e,t,a,!1),s=(a&e.childLanes)!==0,et||s){if(s=Me,s!==null&&(n=au(s,a),n!==0&&n!==c.retryLane))throw c.retryLane=n,rn(e,n),At(s,e,n),Gs;Er(u)||li(),t=Zs(e,t,a)}else Er(u)?(t.flags|=192,t.child=e.child,t=null):(e=c.treeContext,Ve=Wt(u.nextSibling),rt=t,ye=!0,Ca=null,Lt=!1,e!==null&&$u(t,e),t=Qs(t,n.children),t.flags|=4096);return t}return l?(Ha(),u=n.fallback,l=t.mode,c=e.child,g=c.sibling,n=fa(c,{mode:"hidden",children:n.children}),n.subtreeFlags=c.subtreeFlags&65011712,g!==null?u=fa(g,u):(u=un(u,l,a,null),u.flags|=2),u.return=t,n.return=t,n.sibling=u,t.child=n,Ol(null,n),n=t.child,u=e.child.memoizedState,u===null?u=Ks(a):(l=u.cachePool,l!==null?(c=$e._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=lc(),u={baseLanes:u.baseLanes|a,cachePool:l}),n.memoizedState=u,n.childLanes=Xs(e,s,a),t.memoizedState=Fs,Ol(e.child,n)):(Da(t),a=e.child,e=a.sibling,a=fa(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function Qs(e,t){return t=Qo({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Qo(e,t){return e=Et(22,e,null,t),e.lanes=0,e}function Zs(e,t,a){return gn(t,e.child,null,a),e=Qs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function pd(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),ds(e.return,t,a)}function Js(e,t,a,n,l,o){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l,treeForkCount:o}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=a,s.tailMode=l,s.treeForkCount=o)}function bd(e,t,a){var n=t.pendingProps,l=n.revealOrder,o=n.tail;n=n.children;var s=Qe.current,u=(s&2)!==0;if(u?(s=s&1|2,t.flags|=128):s&=1,p(Qe,s),ct(e,t,n,a),n=ye?jl:0,!u&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&pd(e,a,t);else if(e.tag===19)pd(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"forwards":for(a=t.child,l=null;a!==null;)e=a.alternate,e!==null&&Oo(e)===null&&(l=a),a=a.sibling;a=l,a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null),Js(t,!1,l,a,o,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Oo(e)===null){t.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}Js(t,!0,a,null,o,n);break;case"together":Js(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function wa(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),La|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(qn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,a=fa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=fa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function $s(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Eo(e)))}function Em(e,t,a){switch(t.tag){case 3:Ge(t,t.stateNode.containerInfo),Ua(t,$e,e.memoizedState.cache),cn();break;case 27:case 5:St(t);break;case 4:Ge(t,t.stateNode.containerInfo);break;case 10:Ua(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Is(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Da(t),t.flags|=128,null):(a&t.child.childLanes)!==0?gd(e,t,a):(Da(t),e=wa(e,t,a),e!==null?e.sibling:null);Da(t);break;case 19:var l=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(qn(e,t,a,!1),n=(a&t.childLanes)!==0),l){if(n)return bd(e,t,a);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),p(Qe,Qe.current),n)break;return null;case 22:return t.lanes=0,cd(e,t,a,t.pendingProps);case 24:Ua(t,$e,e.memoizedState.cache)}return wa(e,t,a)}function wd(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)et=!0;else{if(!$s(e,a)&&(t.flags&128)===0)return et=!1,Em(e,t,a);et=(e.flags&131072)!==0}else et=!1,ye&&(t.flags&1048576)!==0&&Ju(t,jl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=mn(t.elementType),t.type=e,typeof e=="function")ns(e)?(n=bn(e,n),t.tag=1,t=md(null,t,e,n,a)):(t.tag=0,t=Ws(null,t,e,n,a));else{if(e!=null){var l=e.$$typeof;if(l===Be){t.tag=11,t=sd(null,t,e,n,a);break e}else if(l===Z){t.tag=14,t=rd(null,t,e,n,a);break e}}throw t=qe(e)||e,Error(d(306,t,""))}}return t;case 0:return Ws(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,l=bn(n,t.pendingProps),md(e,t,n,l,a);case 3:e:{if(Ge(t,t.stateNode.containerInfo),e===null)throw Error(d(387));n=t.pendingProps;var o=t.memoizedState;l=o.element,bs(e,t),Bl(t,n,null,a);var s=t.memoizedState;if(n=s.cache,Ua(t,$e,n),n!==o.cache&&hs(t,[$e],a,!0),Ml(),n=s.element,o.isDehydrated)if(o={element:n,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=yd(e,t,n,a);break e}else if(n!==l){l=Ht(Error(d(424)),t),Al(l),t=yd(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ve=Wt(e.firstChild),rt=t,ye=!0,Ca=null,Lt=!0,a=cc(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(cn(),n===l){t=wa(e,t,a);break e}ct(e,t,n,a)}t=t.child}return t;case 26:return Xo(e,t),e===null?(a=Yh(t.type,null,t.pendingProps,null))?t.memoizedState=a:ye||(a=t.type,e=t.pendingProps,n=di(le.current).createElement(a),n[st]=t,n[wt]=e,dt(n,a,e),lt(n),t.stateNode=n):t.memoizedState=Yh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return St(t),e===null&&ye&&(n=t.stateNode=Sh(t.type,t.pendingProps,le.current),rt=t,Lt=!0,l=Ve,Xa(t.type)?(Mr=l,Ve=Wt(n.firstChild)):Ve=l),ct(e,t,t.pendingProps.children,a),Xo(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ye&&((l=n=Ve)&&(n=oy(n,t.type,t.pendingProps,Lt),n!==null?(t.stateNode=n,rt=t,Ve=Wt(n.firstChild),Lt=!1,l=!0):l=!1),l||za(t)),St(t),l=t.type,o=t.pendingProps,s=e!==null?e.memoizedProps:null,n=o.children,Nr(l,o)?n=null:s!==null&&Nr(l,s)&&(t.flags|=32),t.memoizedState!==null&&(l=As(e,t,vm,null,null,a),$l._currentValue=l),Xo(e,t),ct(e,t,n,a),t.child;case 6:return e===null&&ye&&((e=a=Ve)&&(a=iy(a,t.pendingProps,Lt),a!==null?(t.stateNode=a,rt=t,Ve=null,e=!0):e=!1),e||za(t)),null;case 13:return gd(e,t,a);case 4:return Ge(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=gn(t,null,n,a):ct(e,t,n,a),t.child;case 11:return sd(e,t,t.type,t.pendingProps,a);case 7:return ct(e,t,t.pendingProps,a),t.child;case 8:return ct(e,t,t.pendingProps.children,a),t.child;case 12:return ct(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,Ua(t,t.type,n.value),ct(e,t,n.children,a),t.child;case 9:return l=t.type._context,n=t.pendingProps.children,hn(t),l=ut(l),n=n(l),t.flags|=1,ct(e,t,n,a),t.child;case 14:return rd(e,t,t.type,t.pendingProps,a);case 15:return ud(e,t,t.type,t.pendingProps,a);case 19:return bd(e,t,a);case 31:return Tm(e,t,a);case 22:return cd(e,t,a,t.pendingProps);case 24:return hn(t),n=ut($e),e===null?(l=ys(),l===null&&(l=Me,o=fs(),l.pooledCache=o,o.refCount++,o!==null&&(l.pooledCacheLanes|=a),l=o),t.memoizedState={parent:n,cache:l},ps(t),Ua(t,$e,l)):((e.lanes&a)!==0&&(bs(e,t),Bl(t,null,null,a),Ml()),l=e.memoizedState,o=t.memoizedState,l.parent!==n?(l={parent:n,cache:n},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Ua(t,$e,n)):(n=o.cache,Ua(t,$e,n),n!==l.cache&&hs(t,[$e],a,!0))),ct(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function va(e){e.flags|=4}function Ps(e,t,a,n,l){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Fd())e.flags|=8192;else throw yn=Co,gs}else e.flags&=-16777217}function vd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Uh(t))if(Fd())e.flags|=8192;else throw yn=Co,gs}function Zo(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?hl():536870912,e.lanes|=t,el|=t)}function _l(e,t){if(!ye)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&65011712,n|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Ym(e,t,a){var n=t.pendingProps;switch(ss(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(t),null;case 1:return Oe(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ga($e),Ce(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Rn(t)?va(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,us())),Oe(t),null;case 26:var l=t.type,o=t.memoizedState;return e===null?(va(t),o!==null?(Oe(t),vd(t,o)):(Oe(t),Ps(t,l,null,n,a))):o?o!==e.memoizedState?(va(t),Oe(t),vd(t,o)):(Oe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&va(t),Oe(t),Ps(t,l,e,n,a)),null;case 27:if(oa(t),a=le.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&va(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return Oe(t),null}e=_.current,Rn(t)?Pu(t):(e=Sh(l,n,a),t.stateNode=e,va(t))}return Oe(t),null;case 5:if(oa(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&va(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return Oe(t),null}if(o=_.current,Rn(t))Pu(t);else{var s=di(le.current);switch(o){case 1:o=s.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:o=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":o=s.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":o=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":o=s.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof n.is=="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?o.multiple=!0:n.size&&(o.size=n.size);break;default:o=typeof n.is=="string"?s.createElement(l,{is:n.is}):s.createElement(l)}}o[st]=t,o[wt]=n;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;e:switch(dt(o,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&va(t)}}return Oe(t),Ps(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&va(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(d(166));if(e=le.current,Rn(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,l=rt,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}e[st]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||gh(e.nodeValue,a)),e||za(t,!0)}else e=di(e).createTextNode(n),e[st]=t,t.stateNode=e}return Oe(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=Rn(t),a!==null){if(e===null){if(!n)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[st]=t}else cn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),e=!1}else a=us(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Mt(t),t):(Mt(t),null);if((t.flags&128)!==0)throw Error(d(558))}return Oe(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Rn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(d(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(d(317));l[st]=t}else cn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),l=!1}else l=us(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(Mt(t),t):(Mt(t),null)}return Mt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==l&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Zo(t,t.updateQueue),Oe(t),null);case 4:return Ce(),e===null&&xr(t.stateNode.containerInfo),Oe(t),null;case 10:return ga(t.type),Oe(t),null;case 19:if(j(Qe),n=t.memoizedState,n===null)return Oe(t),null;if(l=(t.flags&128)!==0,o=n.rendering,o===null)if(l)_l(n,!1);else{if(Ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Oo(e),o!==null){for(t.flags|=128,_l(n,!1),e=o.updateQueue,t.updateQueue=e,Zo(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Xu(a,e),a=a.sibling;return p(Qe,Qe.current&1|2),ye&&ma(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&it()>ti&&(t.flags|=128,l=!0,_l(n,!1),t.lanes=4194304)}else{if(!l)if(e=Oo(o),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Zo(t,e),_l(n,!0),n.tail===null&&n.tailMode==="hidden"&&!o.alternate&&!ye)return Oe(t),null}else 2*it()-n.renderingStartTime>ti&&a!==536870912&&(t.flags|=128,l=!0,_l(n,!1),t.lanes=4194304);n.isBackwards?(o.sibling=t.child,t.child=o):(e=n.last,e!==null?e.sibling=o:t.child=o,n.last=o)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=it(),e.sibling=null,a=Qe.current,p(Qe,l?a&1|2:a&1),ye&&ma(t,n.treeForkCount),e):(Oe(t),null);case 22:case 23:return Mt(t),ks(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Oe(t),t.subtreeFlags&6&&(t.flags|=8192)):Oe(t),a=t.updateQueue,a!==null&&Zo(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&j(fn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ga($e),Oe(t),null;case 25:return null;case 30:return null}throw Error(d(156,t.tag))}function Mm(e,t){switch(ss(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ga($e),Ce(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return oa(t),null;case 31:if(t.memoizedState!==null){if(Mt(t),t.alternate===null)throw Error(d(340));cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Mt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return j(Qe),null;case 4:return Ce(),null;case 10:return ga(t.type),null;case 22:case 23:return Mt(t),ks(),e!==null&&j(fn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ga($e),null;case 25:return null;default:return null}}function xd(e,t){switch(ss(t),t.tag){case 3:ga($e),Ce();break;case 26:case 27:case 5:oa(t);break;case 4:Ce();break;case 31:t.memoizedState!==null&&Mt(t);break;case 13:Mt(t);break;case 19:j(Qe);break;case 10:ga(t.type);break;case 22:case 23:Mt(t),ks(),e!==null&&j(fn);break;case 24:ga($e)}}function Dl(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&e)===e){n=void 0;var o=a.create,s=a.inst;n=o(),s.destroy=n}a=a.next}while(a!==l)}}catch(u){je(t,t.return,u)}}function Ra(e,t,a){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var o=l.next;n=o;do{if((n.tag&e)===e){var s=n.inst,u=s.destroy;if(u!==void 0){s.destroy=void 0,l=t;var c=a,g=u;try{g()}catch(S){je(l,c,S)}}}n=n.next}while(n!==o)}}catch(S){je(t,t.return,S)}}function kd(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{hc(t,a)}catch(n){je(e,e.return,n)}}}function Id(e,t,a){a.props=bn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){je(e,t,n)}}function Hl(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(l){je(e,t,l)}}function na(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){je(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){je(e,t,l)}else a.current=null}function jd(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){je(e,e.return,l)}}function er(e,t,a){try{var n=e.stateNode;Pm(n,e.type,a,t),n[wt]=t}catch(l){je(e,e.return,l)}}function Ad(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Xa(e.type)||e.tag===4}function tr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ad(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Xa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ar(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=da));else if(n!==4&&(n===27&&Xa(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(ar(e,t,a),e=e.sibling;e!==null;)ar(e,t,a),e=e.sibling}function Jo(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&Xa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Jo(e,t,a),e=e.sibling;e!==null;)Jo(e,t,a),e=e.sibling}function Nd(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);dt(t,n,a),t[st]=e,t[wt]=a}catch(o){je(e,e.return,o)}}var xa=!1,tt=!1,nr=!1,Sd=typeof WeakSet=="function"?WeakSet:Set,ot=null;function Bm(e,t){if(e=e.containerInfo,jr=bi,e=Du(e),Zi(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var l=n.anchorOffset,o=n.focusNode;n=n.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var s=0,u=-1,c=-1,g=0,S=0,Y=e,b=null;t:for(;;){for(var I;Y!==a||l!==0&&Y.nodeType!==3||(u=s+l),Y!==o||n!==0&&Y.nodeType!==3||(c=s+n),Y.nodeType===3&&(s+=Y.nodeValue.length),(I=Y.firstChild)!==null;)b=Y,Y=I;for(;;){if(Y===e)break t;if(b===a&&++g===l&&(u=s),b===o&&++S===n&&(c=s),(I=Y.nextSibling)!==null)break;Y=b,b=Y.parentNode}Y=I}a=u===-1||c===-1?null:{start:u,end:c}}else a=null}a=a||{start:0,end:0}}else a=null;for(Ar={focusedElem:e,selectionRange:a},bi=!1,ot=t;ot!==null;)if(t=ot,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ot=e;else for(;ot!==null;){switch(t=ot,o=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)l=e[a],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&o!==null){e=void 0,a=t,l=o.memoizedProps,o=o.memoizedState,n=a.stateNode;try{var W=bn(a.type,l);e=n.getSnapshotBeforeUpdate(W,o),n.__reactInternalSnapshotBeforeUpdate=e}catch(ee){je(a,a.return,ee)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Tr(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Tr(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(d(163))}if(e=t.sibling,e!==null){e.return=t.return,ot=e;break}ot=t.return}}function Td(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ia(e,a),n&4&&Dl(5,a);break;case 1:if(Ia(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){je(a,a.return,s)}else{var l=bn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){je(a,a.return,s)}}n&64&&kd(a),n&512&&Hl(a,a.return);break;case 3:if(Ia(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{hc(e,t)}catch(s){je(a,a.return,s)}}break;case 27:t===null&&n&4&&Nd(a);case 26:case 5:Ia(e,a),t===null&&n&4&&jd(a),n&512&&Hl(a,a.return);break;case 12:Ia(e,a);break;case 31:Ia(e,a),n&4&&Md(e,a);break;case 13:Ia(e,a),n&4&&Bd(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Rm.bind(null,a),sy(e,a))));break;case 22:if(n=a.memoizedState!==null||xa,!n){t=t!==null&&t.memoizedState!==null||tt,l=xa;var o=tt;xa=n,(tt=t)&&!o?ja(e,a,(a.subtreeFlags&8772)!==0):Ia(e,a),xa=l,tt=o}break;case 30:break;default:Ia(e,a)}}function Ed(e){var t=e.alternate;t!==null&&(e.alternate=null,Ed(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ci(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var De=null,xt=!1;function ka(e,t,a){for(a=a.child;a!==null;)Yd(e,t,a),a=a.sibling}function Yd(e,t,a){if(nt&&typeof nt.onCommitFiberUnmount=="function")try{nt.onCommitFiberUnmount(ra,a)}catch{}switch(a.tag){case 26:tt||na(a,t),ka(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:tt||na(a,t);var n=De,l=xt;Xa(a.type)&&(De=a.stateNode,xt=!1),ka(e,t,a),Ql(a.stateNode),De=n,xt=l;break;case 5:tt||na(a,t);case 6:if(n=De,l=xt,De=null,ka(e,t,a),De=n,xt=l,De!==null)if(xt)try{(De.nodeType===9?De.body:De.nodeName==="HTML"?De.ownerDocument.body:De).removeChild(a.stateNode)}catch(o){je(a,t,o)}else try{De.removeChild(a.stateNode)}catch(o){je(a,t,o)}break;case 18:De!==null&&(xt?(e=De,kh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),rl(e)):kh(De,a.stateNode));break;case 4:n=De,l=xt,De=a.stateNode.containerInfo,xt=!0,ka(e,t,a),De=n,xt=l;break;case 0:case 11:case 14:case 15:Ra(2,a,t),tt||Ra(4,a,t),ka(e,t,a);break;case 1:tt||(na(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Id(a,t,n)),ka(e,t,a);break;case 21:ka(e,t,a);break;case 22:tt=(n=tt)||a.memoizedState!==null,ka(e,t,a),tt=n;break;default:ka(e,t,a)}}function Md(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{rl(e)}catch(a){je(t,t.return,a)}}}function Bd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{rl(e)}catch(a){je(t,t.return,a)}}function Cm(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Sd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Sd),t;default:throw Error(d(435,e.tag))}}function $o(e,t){var a=Cm(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var l=qm.bind(null,e,n);n.then(l,l)}})}function kt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n],o=e,s=t,u=s;e:for(;u!==null;){switch(u.tag){case 27:if(Xa(u.type)){De=u.stateNode,xt=!1;break e}break;case 5:De=u.stateNode,xt=!1;break e;case 3:case 4:De=u.stateNode.containerInfo,xt=!0;break e}u=u.return}if(De===null)throw Error(d(160));Yd(o,s,l),De=null,xt=!1,o=l.alternate,o!==null&&(o.return=null),l.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Cd(t,e),t=t.sibling}var Qt=null;function Cd(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:kt(t,e),It(e),n&4&&(Ra(3,e,e.return),Dl(3,e),Ra(5,e,e.return));break;case 1:kt(t,e),It(e),n&512&&(tt||a===null||na(a,a.return)),n&64&&xa&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var l=Qt;if(kt(t,e),It(e),n&512&&(tt||a===null||na(a,a.return)),n&4){var o=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,l=l.ownerDocument||l;t:switch(n){case"title":o=l.getElementsByTagName("title")[0],(!o||o[fl]||o[st]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=l.createElement(n),l.head.insertBefore(o,l.querySelector("head > title"))),dt(o,n,a),o[st]=e,lt(o),n=o;break e;case"link":var s=Ch("link","href",l).get(n+(a.href||""));if(s){for(var u=0;u<s.length;u++)if(o=s[u],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(u,1);break t}}o=l.createElement(n),dt(o,n,a),l.head.appendChild(o);break;case"meta":if(s=Ch("meta","content",l).get(n+(a.content||""))){for(u=0;u<s.length;u++)if(o=s[u],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(u,1);break t}}o=l.createElement(n),dt(o,n,a),l.head.appendChild(o);break;default:throw Error(d(468,n))}o[st]=e,lt(o),n=o}e.stateNode=n}else zh(l,e.type,e.stateNode);else e.stateNode=Bh(l,n,e.memoizedProps);else o!==n?(o===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):o.count--,n===null?zh(l,e.type,e.stateNode):Bh(l,n,e.memoizedProps)):n===null&&e.stateNode!==null&&er(e,e.memoizedProps,a.memoizedProps)}break;case 27:kt(t,e),It(e),n&512&&(tt||a===null||na(a,a.return)),a!==null&&n&4&&er(e,e.memoizedProps,a.memoizedProps);break;case 5:if(kt(t,e),It(e),n&512&&(tt||a===null||na(a,a.return)),e.flags&32){l=e.stateNode;try{Mn(l,"")}catch(W){je(e,e.return,W)}}n&4&&e.stateNode!=null&&(l=e.memoizedProps,er(e,l,a!==null?a.memoizedProps:l)),n&1024&&(nr=!0);break;case 6:if(kt(t,e),It(e),n&4){if(e.stateNode===null)throw Error(d(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(W){je(e,e.return,W)}}break;case 3:if(mi=null,l=Qt,Qt=hi(t.containerInfo),kt(t,e),Qt=l,It(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{rl(t.containerInfo)}catch(W){je(e,e.return,W)}nr&&(nr=!1,zd(e));break;case 4:n=Qt,Qt=hi(e.stateNode.containerInfo),kt(t,e),It(e),Qt=n;break;case 12:kt(t,e),It(e);break;case 31:kt(t,e),It(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,$o(e,n)));break;case 13:kt(t,e),It(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ei=it()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,$o(e,n)));break;case 22:l=e.memoizedState!==null;var c=a!==null&&a.memoizedState!==null,g=xa,S=tt;if(xa=g||l,tt=S||c,kt(t,e),tt=S,xa=g,It(e),n&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(a===null||c||xa||tt||wn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){c=a=t;try{if(o=c.stateNode,l)s=o.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{u=c.stateNode;var Y=c.memoizedProps.style,b=Y!=null&&Y.hasOwnProperty("display")?Y.display:null;u.style.display=b==null||typeof b=="boolean"?"":(""+b).trim()}}catch(W){je(c,c.return,W)}}}else if(t.tag===6){if(a===null){c=t;try{c.stateNode.nodeValue=l?"":c.memoizedProps}catch(W){je(c,c.return,W)}}}else if(t.tag===18){if(a===null){c=t;try{var I=c.stateNode;l?Ih(I,!0):Ih(c.stateNode,!1)}catch(W){je(c,c.return,W)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,$o(e,a))));break;case 19:kt(t,e),It(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,$o(e,n)));break;case 30:break;case 21:break;default:kt(t,e),It(e)}}function It(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Ad(n)){a=n;break}n=n.return}if(a==null)throw Error(d(160));switch(a.tag){case 27:var l=a.stateNode,o=tr(e);Jo(e,o,l);break;case 5:var s=a.stateNode;a.flags&32&&(Mn(s,""),a.flags&=-33);var u=tr(e);Jo(e,u,s);break;case 3:case 4:var c=a.stateNode.containerInfo,g=tr(e);ar(e,g,c);break;default:throw Error(d(161))}}catch(S){je(e,e.return,S)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function zd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;zd(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ia(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Td(e,t.alternate,t),t=t.sibling}function wn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Ra(4,t,t.return),wn(t);break;case 1:na(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&Id(t,t.return,a),wn(t);break;case 27:Ql(t.stateNode);case 26:case 5:na(t,t.return),wn(t);break;case 22:t.memoizedState===null&&wn(t);break;case 30:wn(t);break;default:wn(t)}e=e.sibling}}function ja(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,l=e,o=t,s=o.flags;switch(o.tag){case 0:case 11:case 15:ja(l,o,a),Dl(4,o);break;case 1:if(ja(l,o,a),n=o,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(g){je(n,n.return,g)}if(n=o,l=n.updateQueue,l!==null){var u=n.stateNode;try{var c=l.shared.hiddenCallbacks;if(c!==null)for(l.shared.hiddenCallbacks=null,l=0;l<c.length;l++)dc(c[l],u)}catch(g){je(n,n.return,g)}}a&&s&64&&kd(o),Hl(o,o.return);break;case 27:Nd(o);case 26:case 5:ja(l,o,a),a&&n===null&&s&4&&jd(o),Hl(o,o.return);break;case 12:ja(l,o,a);break;case 31:ja(l,o,a),a&&s&4&&Md(l,o);break;case 13:ja(l,o,a),a&&s&4&&Bd(l,o);break;case 22:o.memoizedState===null&&ja(l,o,a),Hl(o,o.return);break;case 30:break;default:ja(l,o,a)}t=t.sibling}}function lr(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Nl(a))}function or(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Nl(e))}function Zt(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ud(e,t,a,n),t=t.sibling}function Ud(e,t,a,n){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Zt(e,t,a,n),l&2048&&Dl(9,t);break;case 1:Zt(e,t,a,n);break;case 3:Zt(e,t,a,n),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Nl(e)));break;case 12:if(l&2048){Zt(e,t,a,n),e=t.stateNode;try{var o=t.memoizedProps,s=o.id,u=o.onPostCommit;typeof u=="function"&&u(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(c){je(t,t.return,c)}}else Zt(e,t,a,n);break;case 31:Zt(e,t,a,n);break;case 13:Zt(e,t,a,n);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState!==null?o._visibility&2?Zt(e,t,a,n):Rl(e,t):o._visibility&2?Zt(e,t,a,n):(o._visibility|=2,Jn(e,t,a,n,(t.subtreeFlags&10256)!==0||!1)),l&2048&&lr(s,t);break;case 24:Zt(e,t,a,n),l&2048&&or(t.alternate,t);break;default:Zt(e,t,a,n)}}function Jn(e,t,a,n,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,s=t,u=a,c=n,g=s.flags;switch(s.tag){case 0:case 11:case 15:Jn(o,s,u,c,l),Dl(8,s);break;case 23:break;case 22:var S=s.stateNode;s.memoizedState!==null?S._visibility&2?Jn(o,s,u,c,l):Rl(o,s):(S._visibility|=2,Jn(o,s,u,c,l)),l&&g&2048&&lr(s.alternate,s);break;case 24:Jn(o,s,u,c,l),l&&g&2048&&or(s.alternate,s);break;default:Jn(o,s,u,c,l)}t=t.sibling}}function Rl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,l=n.flags;switch(n.tag){case 22:Rl(a,n),l&2048&&lr(n.alternate,n);break;case 24:Rl(a,n),l&2048&&or(n.alternate,n);break;default:Rl(a,n)}t=t.sibling}}var ql=8192;function $n(e,t,a){if(e.subtreeFlags&ql)for(e=e.child;e!==null;)Vd(e,t,a),e=e.sibling}function Vd(e,t,a){switch(e.tag){case 26:$n(e,t,a),e.flags&ql&&e.memoizedState!==null&&wy(a,Qt,e.memoizedState,e.memoizedProps);break;case 5:$n(e,t,a);break;case 3:case 4:var n=Qt;Qt=hi(e.stateNode.containerInfo),$n(e,t,a),Qt=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=ql,ql=16777216,$n(e,t,a),ql=n):$n(e,t,a));break;default:$n(e,t,a)}}function Od(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ll(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];ot=n,Dd(n,e)}Od(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_d(e),e=e.sibling}function _d(e){switch(e.tag){case 0:case 11:case 15:Ll(e),e.flags&2048&&Ra(9,e,e.return);break;case 3:Ll(e);break;case 12:Ll(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Po(e)):Ll(e);break;default:Ll(e)}}function Po(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];ot=n,Dd(n,e)}Od(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ra(8,t,t.return),Po(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Po(t));break;default:Po(t)}e=e.sibling}}function Dd(e,t){for(;ot!==null;){var a=ot;switch(a.tag){case 0:case 11:case 15:Ra(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Nl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,ot=n;else e:for(a=e;ot!==null;){n=ot;var l=n.sibling,o=n.return;if(Ed(n),n===a){ot=null;break e}if(l!==null){l.return=o,ot=l;break e}ot=o}}}var zm={getCacheForType:function(e){var t=ut($e),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return ut($e).controller.signal}},Um=typeof WeakMap=="function"?WeakMap:Map,ve=0,Me=null,ce=null,fe=0,Ie=0,Bt=null,qa=!1,Pn=!1,ir=!1,Aa=0,Ke=0,La=0,vn=0,sr=0,Ct=0,el=0,Gl=null,jt=null,rr=!1,ei=0,Hd=0,ti=1/0,ai=null,Ga=null,at=0,Wa=null,tl=null,Na=0,ur=0,cr=null,Rd=null,Wl=0,dr=null;function zt(){return(ve&2)!==0&&fe!==0?fe&-fe:x.T!==null?pr():nu()}function qd(){if(Ct===0)if((fe&536870912)===0||ye){var e=he;he<<=1,(he&3932160)===0&&(he=262144),Ct=e}else Ct=536870912;return e=Yt.current,e!==null&&(e.flags|=32),Ct}function At(e,t,a){(e===Me&&(Ie===2||Ie===9)||e.cancelPendingCommit!==null)&&(al(e,0),Fa(e,fe,Ct,!1)),ua(e,a),((ve&2)===0||e!==Me)&&(e===Me&&((ve&2)===0&&(vn|=a),Ke===4&&Fa(e,fe,Ct,!1)),la(e))}function Ld(e,t,a){if((ve&6)!==0)throw Error(d(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Xe(e,t),l=n?_m(e,t):fr(e,t,!0),o=n;do{if(l===0){Pn&&!n&&Fa(e,t,0,!1);break}else{if(a=e.current.alternate,o&&!Vm(a)){l=fr(e,t,!1),o=!1;continue}if(l===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var u=e;l=Gl;var c=u.current.memoizedState.isDehydrated;if(c&&(al(u,s).flags|=256),s=fr(u,s,!1),s!==2){if(ir&&!c){u.errorRecoveryDisabledLanes|=o,vn|=o,l=4;break e}o=jt,jt=l,o!==null&&(jt===null?jt=o:jt.push.apply(jt,o))}l=s}if(o=!1,l!==2)continue}}if(l===1){al(e,0),Fa(e,t,0,!0);break}e:{switch(n=e,o=l,o){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t)break;case 6:Fa(n,t,Ct,!qa);break e;case 2:jt=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(l=ei+300-it(),10<l)){if(Fa(n,t,Ct,!qa),Kt(n,0,!0)!==0)break e;Na=t,n.timeoutHandle=vh(Gd.bind(null,n,a,jt,ai,rr,t,Ct,vn,el,qa,o,"Throttled",-0,0),l);break e}Gd(n,a,jt,ai,rr,t,Ct,vn,el,qa,o,null,-0,0)}}break}while(!0);la(e)}function Gd(e,t,a,n,l,o,s,u,c,g,S,Y,b,I){if(e.timeoutHandle=-1,Y=t.subtreeFlags,Y&8192||(Y&16785408)===16785408){Y={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:da},Vd(t,o,Y);var W=(o&62914560)===o?ei-it():(o&4194048)===o?Hd-it():0;if(W=vy(Y,W),W!==null){Na=o,e.cancelPendingCommit=W($d.bind(null,e,t,o,a,n,l,s,u,c,S,Y,null,b,I)),Fa(e,o,s,!g);return}}$d(e,t,o,a,n,l,s,u,c)}function Vm(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],o=l.getSnapshot;l=l.value;try{if(!Tt(o(),l))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Fa(e,t,a,n){t&=~sr,t&=~vn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var l=t;0<l;){var o=31-ft(l),s=1<<o;n[o]=-1,l&=~s}a!==0&&eu(e,a,t)}function ni(){return(ve&6)===0?(Fl(0),!1):!0}function hr(){if(ce!==null){if(Ie===0)var e=ce.return;else e=ce,ya=dn=null,Ts(e),Fn=null,Tl=0,e=ce;for(;e!==null;)xd(e.alternate,e),e=e.return;ce=null}}function al(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,ay(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Na=0,hr(),Me=e,ce=a=fa(e.current,null),fe=t,Ie=0,Bt=null,qa=!1,Pn=Xe(e,t),ir=!1,el=Ct=sr=vn=La=Ke=0,jt=Gl=null,rr=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-ft(n),o=1<<l;t|=e[l],n&=~o}return Aa=t,jo(),a}function Wd(e,t){re=null,x.H=Vl,t===Wn||t===Bo?(t=sc(),Ie=3):t===gs?(t=sc(),Ie=4):Ie=t===Gs?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Bt=t,ce===null&&(Ke=1,Fo(e,Ht(t,e.current)))}function Fd(){var e=Yt.current;return e===null?!0:(fe&4194048)===fe?Gt===null:(fe&62914560)===fe||(fe&536870912)!==0?e===Gt:!1}function Kd(){var e=x.H;return x.H=Vl,e===null?Vl:e}function Xd(){var e=x.A;return x.A=zm,e}function li(){Ke=4,qa||(fe&4194048)!==fe&&Yt.current!==null||(Pn=!0),(La&134217727)===0&&(vn&134217727)===0||Me===null||Fa(Me,fe,Ct,!1)}function fr(e,t,a){var n=ve;ve|=2;var l=Kd(),o=Xd();(Me!==e||fe!==t)&&(ai=null,al(e,t)),t=!1;var s=Ke;e:do try{if(Ie!==0&&ce!==null){var u=ce,c=Bt;switch(Ie){case 8:hr(),s=6;break e;case 3:case 2:case 9:case 6:Yt.current===null&&(t=!0);var g=Ie;if(Ie=0,Bt=null,nl(e,u,c,g),a&&Pn){s=0;break e}break;default:g=Ie,Ie=0,Bt=null,nl(e,u,c,g)}}Om(),s=Ke;break}catch(S){Wd(e,S)}while(!0);return t&&e.shellSuspendCounter++,ya=dn=null,ve=n,x.H=l,x.A=o,ce===null&&(Me=null,fe=0,jo()),s}function Om(){for(;ce!==null;)Qd(ce)}function _m(e,t){var a=ve;ve|=2;var n=Kd(),l=Xd();Me!==e||fe!==t?(ai=null,ti=it()+500,al(e,t)):Pn=Xe(e,t);e:do try{if(Ie!==0&&ce!==null){t=ce;var o=Bt;t:switch(Ie){case 1:Ie=0,Bt=null,nl(e,t,o,1);break;case 2:case 9:if(oc(o)){Ie=0,Bt=null,Zd(t);break}t=function(){Ie!==2&&Ie!==9||Me!==e||(Ie=7),la(e)},o.then(t,t);break e;case 3:Ie=7;break e;case 4:Ie=5;break e;case 7:oc(o)?(Ie=0,Bt=null,Zd(t)):(Ie=0,Bt=null,nl(e,t,o,7));break;case 5:var s=null;switch(ce.tag){case 26:s=ce.memoizedState;case 5:case 27:var u=ce;if(s?Uh(s):u.stateNode.complete){Ie=0,Bt=null;var c=u.sibling;if(c!==null)ce=c;else{var g=u.return;g!==null?(ce=g,oi(g)):ce=null}break t}}Ie=0,Bt=null,nl(e,t,o,5);break;case 6:Ie=0,Bt=null,nl(e,t,o,6);break;case 8:hr(),Ke=6;break e;default:throw Error(d(462))}}Dm();break}catch(S){Wd(e,S)}while(!0);return ya=dn=null,x.H=n,x.A=l,ve=a,ce!==null?0:(Me=null,fe=0,jo(),Ke)}function Dm(){for(;ce!==null&&!io();)Qd(ce)}function Qd(e){var t=wd(e.alternate,e,Aa);e.memoizedProps=e.pendingProps,t===null?oi(e):ce=t}function Zd(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=fd(a,t,t.pendingProps,t.type,void 0,fe);break;case 11:t=fd(a,t,t.pendingProps,t.type.render,t.ref,fe);break;case 5:Ts(t);default:xd(a,t),t=ce=Xu(t,Aa),t=wd(a,t,Aa)}e.memoizedProps=e.pendingProps,t===null?oi(e):ce=t}function nl(e,t,a,n){ya=dn=null,Ts(t),Fn=null,Tl=0;var l=t.return;try{if(Sm(e,l,t,a,fe)){Ke=1,Fo(e,Ht(a,e.current)),ce=null;return}}catch(o){if(l!==null)throw ce=l,o;Ke=1,Fo(e,Ht(a,e.current)),ce=null;return}t.flags&32768?(ye||n===1?e=!0:Pn||(fe&536870912)!==0?e=!1:(qa=e=!0,(n===2||n===9||n===3||n===6)&&(n=Yt.current,n!==null&&n.tag===13&&(n.flags|=16384))),Jd(t,e)):oi(t)}function oi(e){var t=e;do{if((t.flags&32768)!==0){Jd(t,qa);return}e=t.return;var a=Ym(t.alternate,t,Aa);if(a!==null){ce=a;return}if(t=t.sibling,t!==null){ce=t;return}ce=t=e}while(t!==null);Ke===0&&(Ke=5)}function Jd(e,t){do{var a=Mm(e.alternate,e);if(a!==null){a.flags&=32767,ce=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){ce=e;return}ce=e=a}while(e!==null);Ke=6,ce=null}function $d(e,t,a,n,l,o,s,u,c){e.cancelPendingCommit=null;do ii();while(at!==0);if((ve&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));if(o=t.lanes|t.childLanes,o|=ts,Pr(e,a,o,s,u,c),e===Me&&(ce=Me=null,fe=0),tl=t,Wa=e,Na=a,ur=o,cr=l,Rd=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Lm(In,function(){return nh(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=x.T,x.T=null,l=C.p,C.p=2,s=ve,ve|=4;try{Bm(e,t,a)}finally{ve=s,C.p=l,x.T=n}}at=1,Pd(),eh(),th()}}function Pd(){if(at===1){at=0;var e=Wa,t=tl,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=x.T,x.T=null;var n=C.p;C.p=2;var l=ve;ve|=4;try{Cd(t,e);var o=Ar,s=Du(e.containerInfo),u=o.focusedElem,c=o.selectionRange;if(s!==u&&u&&u.ownerDocument&&_u(u.ownerDocument.documentElement,u)){if(c!==null&&Zi(u)){var g=c.start,S=c.end;if(S===void 0&&(S=g),"selectionStart"in u)u.selectionStart=g,u.selectionEnd=Math.min(S,u.value.length);else{var Y=u.ownerDocument||document,b=Y&&Y.defaultView||window;if(b.getSelection){var I=b.getSelection(),W=u.textContent.length,ee=Math.min(c.start,W),Te=c.end===void 0?ee:Math.min(c.end,W);!I.extend&&ee>Te&&(s=Te,Te=ee,ee=s);var m=Ou(u,ee),h=Ou(u,Te);if(m&&h&&(I.rangeCount!==1||I.anchorNode!==m.node||I.anchorOffset!==m.offset||I.focusNode!==h.node||I.focusOffset!==h.offset)){var y=Y.createRange();y.setStart(m.node,m.offset),I.removeAllRanges(),ee>Te?(I.addRange(y),I.extend(h.node,h.offset)):(y.setEnd(h.node,h.offset),I.addRange(y))}}}}for(Y=[],I=u;I=I.parentNode;)I.nodeType===1&&Y.push({element:I,left:I.scrollLeft,top:I.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<Y.length;u++){var T=Y[u];T.element.scrollLeft=T.left,T.element.scrollTop=T.top}}bi=!!jr,Ar=jr=null}finally{ve=l,C.p=n,x.T=a}}e.current=t,at=2}}function eh(){if(at===2){at=0;var e=Wa,t=tl,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=x.T,x.T=null;var n=C.p;C.p=2;var l=ve;ve|=4;try{Td(e,t.alternate,t)}finally{ve=l,C.p=n,x.T=a}}at=3}}function th(){if(at===4||at===3){at=0,so();var e=Wa,t=tl,a=Na,n=Rd;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?at=5:(at=0,tl=Wa=null,ah(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(Ga=null),Mi(a),t=t.stateNode,nt&&typeof nt.onCommitFiberRoot=="function")try{nt.onCommitFiberRoot(ra,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=x.T,l=C.p,C.p=2,x.T=null;try{for(var o=e.onRecoverableError,s=0;s<n.length;s++){var u=n[s];o(u.value,{componentStack:u.stack})}}finally{x.T=t,C.p=l}}(Na&3)!==0&&ii(),la(e),l=e.pendingLanes,(a&261930)!==0&&(l&42)!==0?e===dr?Wl++:(Wl=0,dr=e):Wl=0,Fl(0)}}function ah(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Nl(t)))}function ii(){return Pd(),eh(),th(),nh()}function nh(){if(at!==5)return!1;var e=Wa,t=ur;ur=0;var a=Mi(Na),n=x.T,l=C.p;try{C.p=32>a?32:a,x.T=null,a=cr,cr=null;var o=Wa,s=Na;if(at=0,tl=Wa=null,Na=0,(ve&6)!==0)throw Error(d(331));var u=ve;if(ve|=4,_d(o.current),Ud(o,o.current,s,a),ve=u,Fl(0,!1),nt&&typeof nt.onPostCommitFiberRoot=="function")try{nt.onPostCommitFiberRoot(ra,o)}catch{}return!0}finally{C.p=l,x.T=n,ah(e,t)}}function lh(e,t,a){t=Ht(a,t),t=Ls(e.stateNode,t,2),e=_a(e,t,2),e!==null&&(ua(e,2),la(e))}function je(e,t,a){if(e.tag===3)lh(e,e,a);else for(;t!==null;){if(t.tag===3){lh(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ga===null||!Ga.has(n))){e=Ht(a,e),a=od(2),n=_a(t,a,2),n!==null&&(id(a,n,t,e),ua(n,2),la(n));break}}t=t.return}}function mr(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Um;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(a)||(ir=!0,l.add(a),e=Hm.bind(null,e,t,a),t.then(e,e))}function Hm(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Me===e&&(fe&a)===a&&(Ke===4||Ke===3&&(fe&62914560)===fe&&300>it()-ei?(ve&2)===0&&al(e,0):sr|=a,el===fe&&(el=0)),la(e)}function oh(e,t){t===0&&(t=hl()),e=rn(e,t),e!==null&&(ua(e,t),la(e))}function Rm(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),oh(e,a)}function qm(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(d(314))}n!==null&&n.delete(t),oh(e,a)}function Lm(e,t){return te(e,t)}var si=null,ll=null,yr=!1,ri=!1,gr=!1,Ka=0;function la(e){e!==ll&&e.next===null&&(ll===null?si=ll=e:ll=ll.next=e),ri=!0,yr||(yr=!0,Wm())}function Fl(e,t){if(!gr&&ri){gr=!0;do for(var a=!1,n=si;n!==null;){if(e!==0){var l=n.pendingLanes;if(l===0)var o=0;else{var s=n.suspendedLanes,u=n.pingedLanes;o=(1<<31-ft(42|e)+1)-1,o&=l&~(s&~u),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(a=!0,uh(n,o))}else o=fe,o=Kt(n,n===Me?o:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(o&3)===0||Xe(n,o)||(a=!0,uh(n,o));n=n.next}while(a);gr=!1}}function Gm(){ih()}function ih(){ri=yr=!1;var e=0;Ka!==0&&ty()&&(e=Ka);for(var t=it(),a=null,n=si;n!==null;){var l=n.next,o=sh(n,t);o===0?(n.next=null,a===null?si=l:a.next=l,l===null&&(ll=a)):(a=n,(e!==0||(o&3)!==0)&&(ri=!0)),n=l}at!==0&&at!==5||Fl(e),Ka!==0&&(Ka=0)}function sh(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var s=31-ft(o),u=1<<s,c=l[s];c===-1?((u&a)===0||(u&n)!==0)&&(l[s]=Vt(u,t)):c<=t&&(e.expiredLanes|=u),o&=~u}if(t=Me,a=fe,a=Kt(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(Ie===2||Ie===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Pt(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Xe(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Pt(n),Mi(a)){case 2:case 8:a=ro;break;case 32:a=In;break;case 268435456:a=dl;break;default:a=In}return n=rh.bind(null,e),a=te(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Pt(n),e.callbackPriority=2,e.callbackNode=null,2}function rh(e,t){if(at!==0&&at!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(ii()&&e.callbackNode!==a)return null;var n=fe;return n=Kt(e,e===Me?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Ld(e,n,t),sh(e,it()),e.callbackNode!=null&&e.callbackNode===a?rh.bind(null,e):null)}function uh(e,t){if(ii())return null;Ld(e,t,!0)}function Wm(){ny(function(){(ve&6)!==0?te(kn,Gm):ih()})}function pr(){if(Ka===0){var e=Ln;e===0&&(e=q,q<<=1,(q&261888)===0&&(q=256)),Ka=e}return Ka}function ch(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:go(""+e)}function dh(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Fm(e,t,a,n,l){if(t==="submit"&&a&&a.stateNode===l){var o=ch((l[wt]||null).action),s=n.submitter;s&&(t=(t=s[wt]||null)?ch(t.formAction):s.getAttribute("formAction"),t!==null&&(o=t,s=null));var u=new vo("action","action",null,n,l);e.push({event:u,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Ka!==0){var c=s?dh(l,s):new FormData(l);Os(a,{pending:!0,data:c,method:l.method,action:o},null,c)}}else typeof o=="function"&&(u.preventDefault(),c=s?dh(l,s):new FormData(l),Os(a,{pending:!0,data:c,method:l.method,action:o},o,c))},currentTarget:l}]})}}for(var br=0;br<es.length;br++){var wr=es[br],Km=wr.toLowerCase(),Xm=wr[0].toUpperCase()+wr.slice(1);Xt(Km,"on"+Xm)}Xt(qu,"onAnimationEnd"),Xt(Lu,"onAnimationIteration"),Xt(Gu,"onAnimationStart"),Xt("dblclick","onDoubleClick"),Xt("focusin","onFocus"),Xt("focusout","onBlur"),Xt(cm,"onTransitionRun"),Xt(dm,"onTransitionStart"),Xt(hm,"onTransitionCancel"),Xt(Wu,"onTransitionEnd"),En("onMouseEnter",["mouseout","mouseover"]),En("onMouseLeave",["mouseout","mouseover"]),En("onPointerEnter",["pointerout","pointerover"]),En("onPointerLeave",["pointerout","pointerover"]),nn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),nn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),nn("onBeforeInput",["compositionend","keypress","textInput","paste"]),nn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),nn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),nn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Kl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qm=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Kl));function hh(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],l=n.event;n=n.listeners;e:{var o=void 0;if(t)for(var s=n.length-1;0<=s;s--){var u=n[s],c=u.instance,g=u.currentTarget;if(u=u.listener,c!==o&&l.isPropagationStopped())break e;o=u,l.currentTarget=g;try{o(l)}catch(S){Io(S)}l.currentTarget=null,o=c}else for(s=0;s<n.length;s++){if(u=n[s],c=u.instance,g=u.currentTarget,u=u.listener,c!==o&&l.isPropagationStopped())break e;o=u,l.currentTarget=g;try{o(l)}catch(S){Io(S)}l.currentTarget=null,o=c}}}}function de(e,t){var a=t[Bi];a===void 0&&(a=t[Bi]=new Set);var n=e+"__bubble";a.has(n)||(fh(t,e,2,!1),a.add(n))}function vr(e,t,a){var n=0;t&&(n|=4),fh(a,e,n,t)}var ui="_reactListening"+Math.random().toString(36).slice(2);function xr(e){if(!e[ui]){e[ui]=!0,iu.forEach(function(a){a!=="selectionchange"&&(Qm.has(a)||vr(a,!1,e),vr(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ui]||(t[ui]=!0,vr("selectionchange",!1,t))}}function fh(e,t,a,n){switch(qh(t)){case 2:var l=Iy;break;case 8:l=jy;break;default:l=Vr}a=l.bind(null,t,a,e),l=void 0,!Ri||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,a,{capture:!0,passive:l}):e.addEventListener(t,a,!0):l!==void 0?e.addEventListener(t,a,{passive:l}):e.addEventListener(t,a,!1)}function kr(e,t,a,n,l){var o=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var u=n.stateNode.containerInfo;if(u===l)break;if(s===4)for(s=n.return;s!==null;){var c=s.tag;if((c===3||c===4)&&s.stateNode.containerInfo===l)return;s=s.return}for(;u!==null;){if(s=Nn(u),s===null)return;if(c=s.tag,c===5||c===6||c===26||c===27){n=o=s;continue e}u=u.parentNode}}n=n.return}bu(function(){var g=o,S=Di(a),Y=[];e:{var b=Fu.get(e);if(b!==void 0){var I=vo,W=e;switch(e){case"keypress":if(bo(a)===0)break e;case"keydown":case"keyup":I=qf;break;case"focusin":W="focus",I=Wi;break;case"focusout":W="blur",I=Wi;break;case"beforeblur":case"afterblur":I=Wi;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":I=xu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":I=Yf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":I=Wf;break;case qu:case Lu:case Gu:I=Cf;break;case Wu:I=Kf;break;case"scroll":case"scrollend":I=Tf;break;case"wheel":I=Qf;break;case"copy":case"cut":case"paste":I=Uf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":I=Iu;break;case"toggle":case"beforetoggle":I=Jf}var ee=(t&4)!==0,Te=!ee&&(e==="scroll"||e==="scrollend"),m=ee?b!==null?b+"Capture":null:b;ee=[];for(var h=g,y;h!==null;){var T=h;if(y=T.stateNode,T=T.tag,T!==5&&T!==26&&T!==27||y===null||m===null||(T=yl(h,m),T!=null&&ee.push(Xl(h,T,y))),Te)break;h=h.return}0<ee.length&&(b=new I(b,W,null,a,S),Y.push({event:b,listeners:ee}))}}if((t&7)===0){e:{if(b=e==="mouseover"||e==="pointerover",I=e==="mouseout"||e==="pointerout",b&&a!==_i&&(W=a.relatedTarget||a.fromElement)&&(Nn(W)||W[An]))break e;if((I||b)&&(b=S.window===S?S:(b=S.ownerDocument)?b.defaultView||b.parentWindow:window,I?(W=a.relatedTarget||a.toElement,I=g,W=W?Nn(W):null,W!==null&&(Te=z(W),ee=W.tag,W!==Te||ee!==5&&ee!==27&&ee!==6)&&(W=null)):(I=null,W=g),I!==W)){if(ee=xu,T="onMouseLeave",m="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(ee=Iu,T="onPointerLeave",m="onPointerEnter",h="pointer"),Te=I==null?b:ml(I),y=W==null?b:ml(W),b=new ee(T,h+"leave",I,a,S),b.target=Te,b.relatedTarget=y,T=null,Nn(S)===g&&(ee=new ee(m,h+"enter",W,a,S),ee.target=y,ee.relatedTarget=Te,T=ee),Te=T,I&&W)t:{for(ee=Zm,m=I,h=W,y=0,T=m;T;T=ee(T))y++;T=0;for(var J=h;J;J=ee(J))T++;for(;0<y-T;)m=ee(m),y--;for(;0<T-y;)h=ee(h),T--;for(;y--;){if(m===h||h!==null&&m===h.alternate){ee=m;break t}m=ee(m),h=ee(h)}ee=null}else ee=null;I!==null&&mh(Y,b,I,ee,!1),W!==null&&Te!==null&&mh(Y,Te,W,ee,!0)}}e:{if(b=g?ml(g):window,I=b.nodeName&&b.nodeName.toLowerCase(),I==="select"||I==="input"&&b.type==="file")var be=Mu;else if(Eu(b))if(Bu)be=sm;else{be=om;var F=lm}else I=b.nodeName,!I||I.toLowerCase()!=="input"||b.type!=="checkbox"&&b.type!=="radio"?g&&Oi(g.elementType)&&(be=Mu):be=im;if(be&&(be=be(e,g))){Yu(Y,be,a,S);break e}F&&F(e,b,g),e==="focusout"&&g&&b.type==="number"&&g.memoizedProps.value!=null&&Vi(b,"number",b.value)}switch(F=g?ml(g):window,e){case"focusin":(Eu(F)||F.contentEditable==="true")&&(Un=F,Ji=g,Il=null);break;case"focusout":Il=Ji=Un=null;break;case"mousedown":$i=!0;break;case"contextmenu":case"mouseup":case"dragend":$i=!1,Hu(Y,a,S);break;case"selectionchange":if(um)break;case"keydown":case"keyup":Hu(Y,a,S)}var ue;if(Ki)e:{switch(e){case"compositionstart":var me="onCompositionStart";break e;case"compositionend":me="onCompositionEnd";break e;case"compositionupdate":me="onCompositionUpdate";break e}me=void 0}else zn?Su(e,a)&&(me="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(me="onCompositionStart");me&&(ju&&a.locale!=="ko"&&(zn||me!=="onCompositionStart"?me==="onCompositionEnd"&&zn&&(ue=wu()):(Ma=S,qi="value"in Ma?Ma.value:Ma.textContent,zn=!0)),F=ci(g,me),0<F.length&&(me=new ku(me,e,null,a,S),Y.push({event:me,listeners:F}),ue?me.data=ue:(ue=Tu(a),ue!==null&&(me.data=ue)))),(ue=Pf?em(e,a):tm(e,a))&&(me=ci(g,"onBeforeInput"),0<me.length&&(F=new ku("onBeforeInput","beforeinput",null,a,S),Y.push({event:F,listeners:me}),F.data=ue)),Fm(Y,e,g,a,S)}hh(Y,t)})}function Xl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function ci(e,t){for(var a=t+"Capture",n=[];e!==null;){var l=e,o=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||o===null||(l=yl(e,a),l!=null&&n.unshift(Xl(e,l,o)),l=yl(e,t),l!=null&&n.push(Xl(e,l,o))),e.tag===3)return n;e=e.return}return[]}function Zm(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function mh(e,t,a,n,l){for(var o=t._reactName,s=[];a!==null&&a!==n;){var u=a,c=u.alternate,g=u.stateNode;if(u=u.tag,c!==null&&c===n)break;u!==5&&u!==26&&u!==27||g===null||(c=g,l?(g=yl(a,o),g!=null&&s.unshift(Xl(a,g,c))):l||(g=yl(a,o),g!=null&&s.push(Xl(a,g,c)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Jm=/\r\n?/g,$m=/\u0000|\uFFFD/g;function yh(e){return(typeof e=="string"?e:""+e).replace(Jm,`
`).replace($m,"")}function gh(e,t){return t=yh(t),yh(e)===t}function Se(e,t,a,n,l,o){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Mn(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Mn(e,""+n);break;case"className":mo(e,"class",n);break;case"tabIndex":mo(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":mo(e,a,n);break;case"style":gu(e,n,o);break;case"data":if(t!=="object"){mo(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=go(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(a==="formAction"?(t!=="input"&&Se(e,t,"name",l.name,l,null),Se(e,t,"formEncType",l.formEncType,l,null),Se(e,t,"formMethod",l.formMethod,l,null),Se(e,t,"formTarget",l.formTarget,l,null)):(Se(e,t,"encType",l.encType,l,null),Se(e,t,"method",l.method,l,null),Se(e,t,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=go(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=da);break;case"onScroll":n!=null&&de("scroll",e);break;case"onScrollEnd":n!=null&&de("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=go(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":de("beforetoggle",e),de("toggle",e),fo(e,"popover",n);break;case"xlinkActuate":ca(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ca(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ca(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ca(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ca(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ca(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ca(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ca(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ca(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":fo(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Nf.get(a)||a,fo(e,a,n))}}function Ir(e,t,a,n,l,o){switch(a){case"style":gu(e,n,o);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"children":typeof n=="string"?Mn(e,n):(typeof n=="number"||typeof n=="bigint")&&Mn(e,""+n);break;case"onScroll":n!=null&&de("scroll",e);break;case"onScrollEnd":n!=null&&de("scrollend",e);break;case"onClick":n!=null&&(e.onclick=da);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!su.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),t=a.slice(2,l?a.length-7:void 0),o=e[wt]||null,o=o!=null?o[a]:null,typeof o=="function"&&e.removeEventListener(t,o,l),typeof n=="function")){typeof o!="function"&&o!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,l);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):fo(e,a,n)}}}function dt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var n=!1,l=!1,o;for(o in a)if(a.hasOwnProperty(o)){var s=a[o];if(s!=null)switch(o){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Se(e,t,o,s,a,null)}}l&&Se(e,t,"srcSet",a.srcSet,a,null),n&&Se(e,t,"src",a.src,a,null);return;case"input":de("invalid",e);var u=o=s=l=null,c=null,g=null;for(n in a)if(a.hasOwnProperty(n)){var S=a[n];if(S!=null)switch(n){case"name":l=S;break;case"type":s=S;break;case"checked":c=S;break;case"defaultChecked":g=S;break;case"value":o=S;break;case"defaultValue":u=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(d(137,t));break;default:Se(e,t,n,S,a,null)}}hu(e,o,u,c,g,s,l,!1);return;case"select":de("invalid",e),n=s=o=null;for(l in a)if(a.hasOwnProperty(l)&&(u=a[l],u!=null))switch(l){case"value":o=u;break;case"defaultValue":s=u;break;case"multiple":n=u;default:Se(e,t,l,u,a,null)}t=o,a=s,e.multiple=!!n,t!=null?Yn(e,!!n,t,!1):a!=null&&Yn(e,!!n,a,!0);return;case"textarea":de("invalid",e),o=l=n=null;for(s in a)if(a.hasOwnProperty(s)&&(u=a[s],u!=null))switch(s){case"value":n=u;break;case"defaultValue":l=u;break;case"children":o=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(d(91));break;default:Se(e,t,s,u,a,null)}mu(e,n,l,o);return;case"option":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Se(e,t,c,n,a,null)}return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(n=0;n<Kl.length;n++)de(Kl[n],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in a)if(a.hasOwnProperty(g)&&(n=a[g],n!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Se(e,t,g,n,a,null)}return;default:if(Oi(t)){for(S in a)a.hasOwnProperty(S)&&(n=a[S],n!==void 0&&Ir(e,t,S,n,a,void 0));return}}for(u in a)a.hasOwnProperty(u)&&(n=a[u],n!=null&&Se(e,t,u,n,a,null))}function Pm(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,o=null,s=null,u=null,c=null,g=null,S=null;for(I in a){var Y=a[I];if(a.hasOwnProperty(I)&&Y!=null)switch(I){case"checked":break;case"value":break;case"defaultValue":c=Y;default:n.hasOwnProperty(I)||Se(e,t,I,null,n,Y)}}for(var b in n){var I=n[b];if(Y=a[b],n.hasOwnProperty(b)&&(I!=null||Y!=null))switch(b){case"type":o=I;break;case"name":l=I;break;case"checked":g=I;break;case"defaultChecked":S=I;break;case"value":s=I;break;case"defaultValue":u=I;break;case"children":case"dangerouslySetInnerHTML":if(I!=null)throw Error(d(137,t));break;default:I!==Y&&Se(e,t,b,I,n,Y)}}Ui(e,s,u,c,g,S,o,l);return;case"select":I=s=u=b=null;for(o in a)if(c=a[o],a.hasOwnProperty(o)&&c!=null)switch(o){case"value":break;case"multiple":I=c;default:n.hasOwnProperty(o)||Se(e,t,o,null,n,c)}for(l in n)if(o=n[l],c=a[l],n.hasOwnProperty(l)&&(o!=null||c!=null))switch(l){case"value":b=o;break;case"defaultValue":u=o;break;case"multiple":s=o;default:o!==c&&Se(e,t,l,o,n,c)}t=u,a=s,n=I,b!=null?Yn(e,!!a,b,!1):!!n!=!!a&&(t!=null?Yn(e,!!a,t,!0):Yn(e,!!a,a?[]:"",!1));return;case"textarea":I=b=null;for(u in a)if(l=a[u],a.hasOwnProperty(u)&&l!=null&&!n.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:Se(e,t,u,null,n,l)}for(s in n)if(l=n[s],o=a[s],n.hasOwnProperty(s)&&(l!=null||o!=null))switch(s){case"value":b=l;break;case"defaultValue":I=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(d(91));break;default:l!==o&&Se(e,t,s,l,n,o)}fu(e,b,I);return;case"option":for(var W in a)if(b=a[W],a.hasOwnProperty(W)&&b!=null&&!n.hasOwnProperty(W))switch(W){case"selected":e.selected=!1;break;default:Se(e,t,W,null,n,b)}for(c in n)if(b=n[c],I=a[c],n.hasOwnProperty(c)&&b!==I&&(b!=null||I!=null))switch(c){case"selected":e.selected=b&&typeof b!="function"&&typeof b!="symbol";break;default:Se(e,t,c,b,n,I)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ee in a)b=a[ee],a.hasOwnProperty(ee)&&b!=null&&!n.hasOwnProperty(ee)&&Se(e,t,ee,null,n,b);for(g in n)if(b=n[g],I=a[g],n.hasOwnProperty(g)&&b!==I&&(b!=null||I!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(d(137,t));break;default:Se(e,t,g,b,n,I)}return;default:if(Oi(t)){for(var Te in a)b=a[Te],a.hasOwnProperty(Te)&&b!==void 0&&!n.hasOwnProperty(Te)&&Ir(e,t,Te,void 0,n,b);for(S in n)b=n[S],I=a[S],!n.hasOwnProperty(S)||b===I||b===void 0&&I===void 0||Ir(e,t,S,b,n,I);return}}for(var m in a)b=a[m],a.hasOwnProperty(m)&&b!=null&&!n.hasOwnProperty(m)&&Se(e,t,m,null,n,b);for(Y in n)b=n[Y],I=a[Y],!n.hasOwnProperty(Y)||b===I||b==null&&I==null||Se(e,t,Y,b,n,I)}function ph(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ey(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var l=a[n],o=l.transferSize,s=l.initiatorType,u=l.duration;if(o&&u&&ph(s)){for(s=0,u=l.responseEnd,n+=1;n<a.length;n++){var c=a[n],g=c.startTime;if(g>u)break;var S=c.transferSize,Y=c.initiatorType;S&&ph(Y)&&(c=c.responseEnd,s+=S*(c<u?1:(u-g)/(c-g)))}if(--n,t+=8*(o+s)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var jr=null,Ar=null;function di(e){return e.nodeType===9?e:e.ownerDocument}function bh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function wh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Nr(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Sr=null;function ty(){var e=window.event;return e&&e.type==="popstate"?e===Sr?!1:(Sr=e,!0):(Sr=null,!1)}var vh=typeof setTimeout=="function"?setTimeout:void 0,ay=typeof clearTimeout=="function"?clearTimeout:void 0,xh=typeof Promise=="function"?Promise:void 0,ny=typeof queueMicrotask=="function"?queueMicrotask:typeof xh<"u"?function(e){return xh.resolve(null).then(e).catch(ly)}:vh;function ly(e){setTimeout(function(){throw e})}function Xa(e){return e==="head"}function kh(e,t){var a=t,n=0;do{var l=a.nextSibling;if(e.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(l),rl(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Ql(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Ql(a);for(var o=a.firstChild;o;){var s=o.nextSibling,u=o.nodeName;o[fl]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&o.rel.toLowerCase()==="stylesheet"||a.removeChild(o),o=s}}else a==="body"&&Ql(e.ownerDocument.body);a=l}while(a);rl(t)}function Ih(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function Tr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Tr(a),Ci(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function oy(e,t,a,n){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[fl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Wt(e.nextSibling),e===null)break}return null}function iy(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Wt(e.nextSibling),e===null))return null;return e}function jh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Wt(e.nextSibling),e===null))return null;return e}function Er(e){return e.data==="$?"||e.data==="$~"}function Yr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function sy(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Wt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Mr=null;function Ah(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Wt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Nh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Sh(e,t,a){switch(t=di(a),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function Ql(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ci(e)}var Ft=new Map,Th=new Set;function hi(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Sa=C.d;C.d={f:ry,r:uy,D:cy,C:dy,L:hy,m:fy,X:yy,S:my,M:gy};function ry(){var e=Sa.f(),t=ni();return e||t}function uy(e){var t=Sn(e);t!==null&&t.tag===5&&t.type==="form"?Wc(t):Sa.r(e)}var ol=typeof document>"u"?null:document;function Eh(e,t,a){var n=ol;if(n&&typeof t=="string"&&t){var l=_t(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Th.has(l)||(Th.add(l),e={rel:e,crossOrigin:a,href:t},n.querySelector(l)===null&&(t=n.createElement("link"),dt(t,"link",e),lt(t),n.head.appendChild(t)))}}function cy(e){Sa.D(e),Eh("dns-prefetch",e,null)}function dy(e,t){Sa.C(e,t),Eh("preconnect",e,t)}function hy(e,t,a){Sa.L(e,t,a);var n=ol;if(n&&e&&t){var l='link[rel="preload"][as="'+_t(t)+'"]';t==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+_t(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+_t(a.imageSizes)+'"]')):l+='[href="'+_t(e)+'"]';var o=l;switch(t){case"style":o=il(e);break;case"script":o=sl(e)}Ft.has(o)||(e=B({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Ft.set(o,e),n.querySelector(l)!==null||t==="style"&&n.querySelector(Zl(o))||t==="script"&&n.querySelector(Jl(o))||(t=n.createElement("link"),dt(t,"link",e),lt(t),n.head.appendChild(t)))}}function fy(e,t){Sa.m(e,t);var a=ol;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+_t(n)+'"][href="'+_t(e)+'"]',o=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=sl(e)}if(!Ft.has(o)&&(e=B({rel:"modulepreload",href:e},t),Ft.set(o,e),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Jl(o)))return}n=a.createElement("link"),dt(n,"link",e),lt(n),a.head.appendChild(n)}}}function my(e,t,a){Sa.S(e,t,a);var n=ol;if(n&&e){var l=Tn(n).hoistableStyles,o=il(e);t=t||"default";var s=l.get(o);if(!s){var u={loading:0,preload:null};if(s=n.querySelector(Zl(o)))u.loading=5;else{e=B({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Ft.get(o))&&Br(e,a);var c=s=n.createElement("link");lt(c),dt(c,"link",e),c._p=new Promise(function(g,S){c.onload=g,c.onerror=S}),c.addEventListener("load",function(){u.loading|=1}),c.addEventListener("error",function(){u.loading|=2}),u.loading|=4,fi(s,t,n)}s={type:"stylesheet",instance:s,count:1,state:u},l.set(o,s)}}}function yy(e,t){Sa.X(e,t);var a=ol;if(a&&e){var n=Tn(a).hoistableScripts,l=sl(e),o=n.get(l);o||(o=a.querySelector(Jl(l)),o||(e=B({src:e,async:!0},t),(t=Ft.get(l))&&Cr(e,t),o=a.createElement("script"),lt(o),dt(o,"link",e),a.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},n.set(l,o))}}function gy(e,t){Sa.M(e,t);var a=ol;if(a&&e){var n=Tn(a).hoistableScripts,l=sl(e),o=n.get(l);o||(o=a.querySelector(Jl(l)),o||(e=B({src:e,async:!0,type:"module"},t),(t=Ft.get(l))&&Cr(e,t),o=a.createElement("script"),lt(o),dt(o,"link",e),a.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},n.set(l,o))}}function Yh(e,t,a,n){var l=(l=le.current)?hi(l):null;if(!l)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=il(a.href),a=Tn(l).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=il(a.href);var o=Tn(l).hoistableStyles,s=o.get(e);if(s||(l=l.ownerDocument||l,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=l.querySelector(Zl(e)))&&!o._p&&(s.instance=o,s.state.loading=5),Ft.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ft.set(e,a),o||py(l,e,a,s.state))),t&&n===null)throw Error(d(528,""));return s}if(t&&n!==null)throw Error(d(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=sl(a),a=Tn(l).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function il(e){return'href="'+_t(e)+'"'}function Zl(e){return'link[rel="stylesheet"]['+e+"]"}function Mh(e){return B({},e,{"data-precedence":e.precedence,precedence:null})}function py(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),dt(t,"link",a),lt(t),e.head.appendChild(t))}function sl(e){return'[src="'+_t(e)+'"]'}function Jl(e){return"script[async]"+e}function Bh(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+_t(a.href)+'"]');if(n)return t.instance=n,lt(n),n;var l=B({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),lt(n),dt(n,"style",l),fi(n,a.precedence,e),t.instance=n;case"stylesheet":l=il(a.href);var o=e.querySelector(Zl(l));if(o)return t.state.loading|=4,t.instance=o,lt(o),o;n=Mh(a),(l=Ft.get(l))&&Br(n,l),o=(e.ownerDocument||e).createElement("link"),lt(o);var s=o;return s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),dt(o,"link",n),t.state.loading|=4,fi(o,a.precedence,e),t.instance=o;case"script":return o=sl(a.src),(l=e.querySelector(Jl(o)))?(t.instance=l,lt(l),l):(n=a,(l=Ft.get(o))&&(n=B({},a),Cr(n,l)),e=e.ownerDocument||e,l=e.createElement("script"),lt(l),dt(l,"link",n),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,fi(n,a.precedence,e));return t.instance}function fi(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,o=l,s=0;s<n.length;s++){var u=n[s];if(u.dataset.precedence===t)o=u;else if(o!==l)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Br(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Cr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var mi=null;function Ch(e,t,a){if(mi===null){var n=new Map,l=mi=new Map;l.set(a,n)}else l=mi,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),l=0;l<a.length;l++){var o=a[l];if(!(o[fl]||o[st]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var s=o.getAttribute(t)||"";s=e+s;var u=n.get(s);u?u.push(o):n.set(s,[o])}}return n}function zh(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function by(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Uh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function wy(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=il(n.href),o=t.querySelector(Zl(l));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=yi.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=o,lt(o);return}o=t.ownerDocument||t,n=Mh(n),(l=Ft.get(l))&&Br(n,l),o=o.createElement("link"),lt(o);var s=o;s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),dt(o,"link",n),a.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=yi.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var zr=0;function vy(e,t){return e.stylesheets&&e.count===0&&pi(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&pi(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&zr===0&&(zr=62500*ey());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&pi(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>zr?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function yi(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)pi(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var gi=null;function pi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,gi=new Map,t.forEach(xy,e),gi=null,yi.call(e))}function xy(e,t){if(!(t.state.loading&4)){var a=gi.get(e);if(a)var n=a.get(null);else{a=new Map,gi.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<l.length;o++){var s=l[o];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),n=s)}n&&a.set(null,n)}l=t.instance,s=l.getAttribute("data-precedence"),o=a.get(s)||n,o===n&&a.set(null,l),a.set(s,l),this.count++,n=yi.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),o?o.parentNode.insertBefore(l,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var $l={$$typeof:ge,Provider:null,Consumer:null,_currentValue:R,_currentValue2:R,_threadCount:0};function ky(e,t,a,n,l,o,s,u,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jn(0),this.hiddenUpdates=jn(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=o,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function Vh(e,t,a,n,l,o,s,u,c,g,S,Y){return e=new ky(e,t,a,s,c,g,S,Y,u),t=1,o===!0&&(t|=24),o=Et(3,null,null,t),e.current=o,o.stateNode=e,t=fs(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:n,isDehydrated:a,cache:t},ps(o),e}function Oh(e){return e?(e=_n,e):_n}function _h(e,t,a,n,l,o){l=Oh(l),n.context===null?n.context=l:n.pendingContext=l,n=Oa(t),n.payload={element:a},o=o===void 0?null:o,o!==null&&(n.callback=o),a=_a(e,n,t),a!==null&&(At(a,e,t),Yl(a,e,t))}function Dh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Ur(e,t){Dh(e,t),(e=e.alternate)&&Dh(e,t)}function Hh(e){if(e.tag===13||e.tag===31){var t=rn(e,67108864);t!==null&&At(t,e,67108864),Ur(e,67108864)}}function Rh(e){if(e.tag===13||e.tag===31){var t=zt();t=Yi(t);var a=rn(e,t);a!==null&&At(a,e,t),Ur(e,t)}}var bi=!0;function Iy(e,t,a,n){var l=x.T;x.T=null;var o=C.p;try{C.p=2,Vr(e,t,a,n)}finally{C.p=o,x.T=l}}function jy(e,t,a,n){var l=x.T;x.T=null;var o=C.p;try{C.p=8,Vr(e,t,a,n)}finally{C.p=o,x.T=l}}function Vr(e,t,a,n){if(bi){var l=Or(n);if(l===null)kr(e,t,n,wi,a),Lh(e,n);else if(Ny(l,e,t,a,n))n.stopPropagation();else if(Lh(e,n),t&4&&-1<Ay.indexOf(e)){for(;l!==null;){var o=Sn(l);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var s=mt(o.pendingLanes);if(s!==0){var u=o;for(u.pendingLanes|=2,u.entangledLanes|=2;s;){var c=1<<31-ft(s);u.entanglements[1]|=c,s&=~c}la(o),(ve&6)===0&&(ti=it()+500,Fl(0))}}break;case 31:case 13:u=rn(o,2),u!==null&&At(u,o,2),ni(),Ur(o,2)}if(o=Or(n),o===null&&kr(e,t,n,wi,a),o===l)break;l=o}l!==null&&n.stopPropagation()}else kr(e,t,n,null,a)}}function Or(e){return e=Di(e),_r(e)}var wi=null;function _r(e){if(wi=null,e=Nn(e),e!==null){var t=z(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=v(t),e!==null)return e;e=null}else if(a===31){if(e=V(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return wi=e,null}function qh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(cl()){case kn:return 2;case ro:return 8;case In:case Ti:return 32;case dl:return 268435456;default:return 32}default:return 32}}var Dr=!1,Qa=null,Za=null,Ja=null,Pl=new Map,eo=new Map,$a=[],Ay="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Lh(e,t){switch(e){case"focusin":case"focusout":Qa=null;break;case"dragenter":case"dragleave":Za=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":Pl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":eo.delete(t.pointerId)}}function to(e,t,a,n,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:o,targetContainers:[l]},t!==null&&(t=Sn(t),t!==null&&Hh(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Ny(e,t,a,n,l){switch(t){case"focusin":return Qa=to(Qa,e,t,a,n,l),!0;case"dragenter":return Za=to(Za,e,t,a,n,l),!0;case"mouseover":return Ja=to(Ja,e,t,a,n,l),!0;case"pointerover":var o=l.pointerId;return Pl.set(o,to(Pl.get(o)||null,e,t,a,n,l)),!0;case"gotpointercapture":return o=l.pointerId,eo.set(o,to(eo.get(o)||null,e,t,a,n,l)),!0}return!1}function Gh(e){var t=Nn(e.target);if(t!==null){var a=z(t);if(a!==null){if(t=a.tag,t===13){if(t=v(a),t!==null){e.blockedOn=t,lu(e.priority,function(){Rh(a)});return}}else if(t===31){if(t=V(a),t!==null){e.blockedOn=t,lu(e.priority,function(){Rh(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function vi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Or(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);_i=n,a.target.dispatchEvent(n),_i=null}else return t=Sn(a),t!==null&&Hh(t),e.blockedOn=a,!1;t.shift()}return!0}function Wh(e,t,a){vi(e)&&a.delete(t)}function Sy(){Dr=!1,Qa!==null&&vi(Qa)&&(Qa=null),Za!==null&&vi(Za)&&(Za=null),Ja!==null&&vi(Ja)&&(Ja=null),Pl.forEach(Wh),eo.forEach(Wh)}function xi(e,t){e.blockedOn===t&&(e.blockedOn=null,Dr||(Dr=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Sy)))}var ki=null;function Fh(e){ki!==e&&(ki=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){ki===e&&(ki=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],l=e[t+2];if(typeof n!="function"){if(_r(n||a)===null)continue;break}var o=Sn(a);o!==null&&(e.splice(t,3),t-=3,Os(o,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function rl(e){function t(c){return xi(c,e)}Qa!==null&&xi(Qa,e),Za!==null&&xi(Za,e),Ja!==null&&xi(Ja,e),Pl.forEach(t),eo.forEach(t);for(var a=0;a<$a.length;a++){var n=$a[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<$a.length&&(a=$a[0],a.blockedOn===null);)Gh(a),a.blockedOn===null&&$a.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],o=a[n+1],s=l[wt]||null;if(typeof o=="function")s||Fh(a);else if(s){var u=null;if(o&&o.hasAttribute("formAction")){if(l=o,s=o[wt]||null)u=s.formAction;else if(_r(l)!==null)continue}else u=s.action;typeof u=="function"?a[n+1]=u:(a.splice(n,3),n-=3),Fh(a)}}}function Kh(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(s){return l=s})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Hr(e){this._internalRoot=e}Ii.prototype.render=Hr.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var a=t.current,n=zt();_h(a,n,e,t,null,null)},Ii.prototype.unmount=Hr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;_h(e.current,2,null,e,null,null),ni(),t[An]=null}};function Ii(e){this._internalRoot=e}Ii.prototype.unstable_scheduleHydration=function(e){if(e){var t=nu();e={blockedOn:null,target:e,priority:t};for(var a=0;a<$a.length&&t!==0&&t<$a[a].priority;a++);$a.splice(a,0,e),a===0&&Gh(e)}};var Xh=k.version;if(Xh!=="19.2.8")throw Error(d(527,Xh,"19.2.8"));C.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=w(t),e=e!==null?G(e):null,e=e===null?null:e.stateNode,e};var Ty={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:x,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ji=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ji.isDisabled&&ji.supportsFiber)try{ra=ji.inject(Ty),nt=ji}catch{}}return no.createRoot=function(e,t){if(!U(e))throw Error(d(299));var a=!1,n="",l=td,o=ad,s=nd;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Vh(e,1,!1,null,null,a,n,null,l,o,s,Kh),e[An]=t.current,xr(e),new Hr(t)},no.hydrateRoot=function(e,t,a){if(!U(e))throw Error(d(299));var n=!1,l="",o=td,s=ad,u=nd,c=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(o=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(u=a.onRecoverableError),a.formState!==void 0&&(c=a.formState)),t=Vh(e,1,!0,t,a??null,n,l,c,o,s,u,Kh),t.context=Oh(null),a=t.current,n=zt(),n=Yi(n),l=Oa(n),l.callback=null,_a(a,l,n),a=n,t.current.lanes=a,ua(t,a),la(t),e[An]=t.current,xr(e),new Ii(t)},no.version="19.2.8",no}var lf;function _y(){if(lf)return Lr.exports;lf=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(k){console.error(k)}}return r(),Lr.exports=Oy(),Lr.exports}var Dy=_y();const bt={id:"26af3597-73d4-491c-a9b3-aac9a0d55c82",name:"DomInNATEly Top Hits",description:`Thanks for Listening, My TikTok Is @DomInNATEly
same for insta and snap`,cover:"https://cdn2.suno.ai/image_9a613a1e-afde-4f8c-ade1-92f25a841205.jpeg",user_display_name:"Nate M. AKA  (@DomInNATEly)",user_handle:"dominnately",tiktok_handle:"@DomInNATEly",url:"https://suno.com/playlist/26af3597-73d4-491c-a9b3-aac9a0d55c82",totalTracks:59,totalDurationSeconds:16228},pt=[{id:"80501057-4d2b-4451-8805-d03190d5b5f0",title:"I Want You Back, But I hate That I Do!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:1,image:"https://cdn2.suno.ai/ad021751-7ecf-4ce8-b673-c4baf9f4f25b.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/80501057-4d2b-4451-8805-d03190d5b5f0.m4a",videoUrl:"https://cdn1.suno.ai/80501057-4d2b-4451-8805-d03190d5b5f0.mp4",embedUrl:"https://suno.com/embed/80501057-4d2b-4451-8805-d03190d5b5f0",sunoUrl:"https://suno.com/song/80501057-4d2b-4451-8805-d03190d5b5f0",duration:186,durationFormatted:"3:06",tags:["alt-drill","alt-pop","melodic rap"],lyrics:`[Verse 1]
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
[Fade Out]`}],Je=r=>{const k=pt.find(N=>{if(N.id===r)return!0;const d=r.toLowerCase().replace(/[^a-z0-9]/g,""),U=N.title.toLowerCase().replace(/[^a-z0-9]/g,"");return U.includes(d)||d.includes(U)});return(k==null?void 0:k.lyrics)||""},Kr={MPLgPPy9Sjs:Je("Poison Shot By Shot"),BCY7C34diZk:Je("Don't Betray me")||Je("I Never Bled Someone the Way You Do"),"9qx6tz-NyKY":Je("You questioned my motives")||Je("You'd Rather!"),fBBwdLTJMVE:Je("Super Pessimistic! (Experimental remix)"),r6BibuJXzEw:Je("I Practiced being Hurt")||Je("HURT ME"),PZtOJku0f_g:Je("Cluster B Storm"),Szoqqqy0KkU:Je("I Want You Back, But I hate That I Do!"),vohyDAV8PpI:Je("You Played The Wounded Bird"),BcCaAPSLgVg:Je("You'd Rather!"),XpnTmJ6WCmw:Je("pessimistic girl")||Je("Pessimistic Bias"),"HV2GfTi2-mI":Je("We MUSK go to MARS!"),osGORpTfs0I:Je("DON'T MISS IT"),Dgvk00dBQ1Y:Je("The Doubts Between the Seams"),"9lmCALdX0f8":Je("Bad Brina knows how to Win"),sx_f6KVmWmQ:Je("Saints and Schemes"),t8zv9_NNdps:Je("cages that I couldn't even see(RAP}")||Je("Poison Shot By Shot")};function Zr(r){if(!r)return"";if("lyrics"in r&&r.lyrics&&r.lyrics.trim().length>30)return r.lyrics;if(r.id&&Kr[r.id])return Kr[r.id];const k=(r.title||"").toLowerCase().replace(/[^a-z0-9]/g,"");if(k){const N=pt.find(d=>{const U=d.title.toLowerCase().replace(/[^a-z0-9]/g,"");return U.includes(k)||k.includes(U)});if(N&&N.lyrics)return N.lyrics}return"featuredLyrics"in r&&r.featuredLyrics?r.featuredLyrics:""}const Hy=[{id:"MPLgPPy9Sjs",title:"Poison Shot By Shot",artist:"Dom-I-NATE",duration:"6:28",durationSeconds:388,index:1,thumbnail:"https://i.ytimg.com/vi/MPLgPPy9Sjs/hqdefault.jpg",youtubeUrl:"https://youtu.be/MPLgPPy9Sjs?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Rock","Epic","Anthem"],description:"The featured single. A haunting build-up tracing toxic cycles, betrayal, and relentless raw guitars.",featuredLyrics:"You came in sweet / All soft at the seams / Said you saw my wreck / And you knew how to redeem..."},{id:"BCY7C34diZk",title:"I Begged You Don't Betray Me",artist:"DomInNATEly",duration:"4:55",durationSeconds:295,index:2,thumbnail:"https://i.ytimg.com/vi/BCY7C34diZk/hqdefault.jpg",youtubeUrl:"https://youtu.be/BCY7C34diZk?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Alt Rock","Vulnerable","Emotional Build","Guitar Driven"],description:"An impassioned, desperate alt-rock plea confronting broken trust and the agony of repeated betrayal.",featuredLyrics:"I pleaded for honesty when the ground started shaking beneath us."},{id:"9qx6tz-NyKY",title:"You Questioned My Motives",artist:"DomInNATEly",duration:"4:13",durationSeconds:253,index:3,thumbnail:"https://i.ytimg.com/vi/9qx6tz-NyKY/hqdefault.jpg",youtubeUrl:"https://youtu.be/9qx6tz-NyKY?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Introspective","Raw Emotion","Alt Rock","Distortion"],description:"A hard-hitting confrontation challenging unfair accusations and the pain of having pure intentions doubted.",featuredLyrics:"You twisted every gesture into an interrogation under cold fluorescent lights."},{id:"fBBwdLTJMVE",title:"Super Pessimistic (Guitar Riffs Remix)",artist:"DomInNATEly",duration:"4:01",durationSeconds:241,index:4,thumbnail:"https://i.ytimg.com/vi/fBBwdLTJMVE/hqdefault.jpg",youtubeUrl:"https://youtu.be/fBBwdLTJMVE?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"remix",tags:["Remix","Alt Rock","Heavy Riffs"],description:"High-energy reworked version loaded with heavy electric overdrive and driving rhythmic hooks.",featuredLyrics:"Heavy riffs collide with sharp emotional dissonance in this amplified anthem."},{id:"r6BibuJXzEw",title:"I Practiced Being Hurt",artist:"DomInNATEly",duration:"4:02",durationSeconds:242,index:5,thumbnail:"https://i.ytimg.com/vi/r6BibuJXzEw/hqdefault.jpg",youtubeUrl:"https://youtu.be/r6BibuJXzEw?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Melodic Rock","Vulnerability","Heartbreak","Anthem"],description:"A poignant reflection on emotional armor and conditioning oneself to endure heartache.",featuredLyrics:"Bracing for impact until feeling numb felt like second nature."},{id:"PZtOJku0f_g",title:"Cluster B Storm",artist:"DomInNATEly",duration:"5:04",durationSeconds:304,index:6,thumbnail:"https://i.ytimg.com/vi/PZtOJku0f_g/hqdefault.jpg",youtubeUrl:"https://youtu.be/PZtOJku0f_g?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Psychological Rock","Intense","Dark Rock","Epic"],description:"An intense, dark rock odyssey exploring turbulent psychological dynamics and chaotic relational storms.",featuredLyrics:"Caught in the eye of a psychological whirlwind with no shelter in sight."},{id:"Szoqqqy0KkU",title:"I Want You Back, But I Hate that I Do",artist:"DomInNATEly",duration:"3:19",durationSeconds:199,index:7,thumbnail:"https://i.ytimg.com/vi/Szoqqqy0KkU/hqdefault.jpg",youtubeUrl:"https://youtu.be/Szoqqqy0KkU?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Alt Rock","Breakup Anthem","Raw Guitars","Single"],description:"A fiery, conflicted rock single confronting the paradox of missing an abusive ex while hating the manipulation and emotional toll.",featuredLyrics:"I want you back (but I hate that I do) / Every road I take loops back to you / You wore kindness like a loaded trick / And you loved it best when I came back..."},{id:"vohyDAV8PpI",title:"You Played the Wounded Bird",artist:"DomInNATEly",duration:"3:33",durationSeconds:213,index:8,thumbnail:"https://i.ytimg.com/vi/vohyDAV8PpI/hqdefault.jpg",youtubeUrl:"https://youtu.be/vohyDAV8PpI?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Hard Rock","Dark","Story"],description:"Intense alt-rock confession exploring emotional manipulation and playing the martyr in a relationship.",featuredLyrics:"I played the victim in a horrible place / I knew you'd come running to be my shield..."},{id:"BcCaAPSLgVg",title:"You'd Rather",artist:"DomInNATEly",duration:"3:53",durationSeconds:233,index:9,thumbnail:"https://i.ytimg.com/vi/BcCaAPSLgVg/hqdefault.jpg",youtubeUrl:"https://youtu.be/BcCaAPSLgVg?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt Rock","Direct","Heavy"],description:"Punchy vocal deliveries confronting choices, avoidance, and unspoken boundaries.",featuredLyrics:"When the line is drawn, would you rather hide or face the fire head on?"},{id:"XpnTmJ6WCmw",title:"Pessimistic Girl",artist:"DomInNATEly",duration:"3:49",durationSeconds:229,index:10,thumbnail:"https://i.ytimg.com/vi/XpnTmJ6WCmw/hqdefault.jpg",youtubeUrl:"https://youtu.be/XpnTmJ6WCmw?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt Rock","Indie Rock","Cynical Romance","Rhythm"],description:"Driving melodic rock examining cynical defenses, emotional barriers, and self-fulfilling doubt.",featuredLyrics:"Expecting rain before the clouds even gather in the sky."},{id:"HV2GfTi2-mI",title:"We MUSK go to MARS!",artist:"DomInNATEly",duration:"4:47",durationSeconds:287,index:11,thumbnail:"https://i.ytimg.com/vi/HV2GfTi2-mI/hqdefault.jpg",youtubeUrl:"https://youtu.be/HV2GfTi2-mI?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"anthem",tags:["Sci-Fi Rock","One-Man Band","Concept"],description:"A satirical sci-fi rock odyssey about interstellar colonization, billionaires, and leaving Earth behind.",featuredLyrics:"Countdowns, booster engines, and eccentric dreams of red dust horizons."},{id:"osGORpTfs0I",title:"Take the Chance",artist:"Dom-I-NATE",duration:"4:10",durationSeconds:250,index:12,thumbnail:"https://i.ytimg.com/vi/osGORpTfs0I/hqdefault.jpg",youtubeUrl:"https://youtu.be/osGORpTfs0I?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Uplifting Rock","Driving Beat","Guitar Solo","Hope"],description:"Inspiring rock anthem urging listeners to take bold leaps into the unknown despite lingering fear.",featuredLyrics:"Step to the ledge and feel the rush when hesitation fades away."},{id:"Dgvk00dBQ1Y",title:"Bittersweet Echos",artist:"Dom-I-Nate",duration:"3:17",durationSeconds:197,index:13,thumbnail:"https://i.ytimg.com/vi/Dgvk00dBQ1Y/hqdefault.jpg",youtubeUrl:"https://youtu.be/Dgvk00dBQ1Y?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Melodic Rock","Echo","Vocal"],description:"Atmospheric guitars weaving nostalgic echoes of past relationships that refuse to fade.",featuredLyrics:"Reverberating notes of what could have been linger in the quiet aftermath."},{id:"9lmCALdX0f8",title:"Crazy Can be So much Fun",artist:"Dom-I-NATE",duration:"2:44",durationSeconds:164,index:14,thumbnail:"https://i.ytimg.com/vi/9lmCALdX0f8/hqdefault.jpg",youtubeUrl:"https://youtu.be/9lmCALdX0f8?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Wild","Garage Rock","Fun"],description:"A chaotic, cheerful garage rock romp celebrating the unpredictable and eccentric sides of life.",featuredLyrics:"Toss out the rulebook and turn the distortion up to eleven."},{id:"sx_f6KVmWmQ",title:"Her Leather Facade",artist:'Nate "Dom-I-Nater"',duration:"3:17",durationSeconds:197,index:15,thumbnail:"https://i.ytimg.com/vi/sx_f6KVmWmQ/hqdefault.jpg",youtubeUrl:"https://youtu.be/sx_f6KVmWmQ?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Hard Rock","Tough Exterior","Vulnerable"],description:"Heavy riff-laden tribute to guarded hearts, tough leather jackets, and hidden vulnerabilities.",featuredLyrics:"Behind the studs and zipper collar lies a fortress waiting to crumble."},{id:"t8zv9_NNdps",title:"You Jinxed Us",artist:"Dom-I-NATE",duration:"2:51",durationSeconds:171,index:16,thumbnail:"https://i.ytimg.com/vi/t8zv9_NNdps/hqdefault.jpg",youtubeUrl:"https://youtu.be/t8zv9_NNdps?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"duet",tags:["Duet Style","Heartbreak","Superstition"],description:"Soulful alt-rock ballad on fragile romance, superstitions, and premature declarations.",featuredLyrics:"You said forever too loud and shattered the spell before we even started."}],Nt=Hy.map(r=>({...r,lyrics:Kr[r.id]||r.featuredLyrics||""})),Ry="https://youtube.com/playlist?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH&si=m-pggLDCyI2ogv_c",qy="https://www.youtube.com/@DomInNATEly",Ta={name:"DomInNATEly's Music",description:"Official YouTube audio and video catalogue by DomInNATEly featuring heavy guitar riffs, melodic ballads, and conceptual alt-rock.",channel:"DomInNATEly",channelUrl:"https://www.youtube.com/@DomInNATEly",playlistUrl:"https://youtube.com/playlist?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH&si=m-pggLDCyI2ogv_c",totalDurationFormatted:"1 hr 4 min",cover:"https://i.ytimg.com/vi/MPLgPPy9Sjs/hqdefault.jpg"},of=r=>({id:r.id,title:r.title,artist:r.artist,duration:r.durationFormatted,durationSeconds:r.duration,index:r.index,thumbnail:r.image,youtubeUrl:r.sunoUrl,category:"alt",tags:r.tags,description:`Suno AI Track • @${r.handle}`,featuredLyrics:r.lyrics,lyrics:r.lyrics,audioUrl:r.audioUrl,videoUrl:r.videoUrl,embedUrl:r.embedUrl,sunoUrl:r.sunoUrl,isSuno:!0});/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Gy=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(k,N,d)=>d?d.toUpperCase():N.toLowerCase()),sf=r=>{const k=Gy(r);return k.charAt(0).toUpperCase()+k.slice(1)},uf=(...r)=>r.filter((k,N,d)=>!!k&&k.trim()!==""&&d.indexOf(k)===N).join(" ").trim(),Wy=r=>{for(const k in r)if(k.startsWith("aria-")||k==="role"||k==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=M.forwardRef(({color:r="currentColor",size:k=24,strokeWidth:N=2,absoluteStrokeWidth:d,className:U="",children:z,iconNode:v,...V},A)=>M.createElement("svg",{ref:A,...Fy,width:k,height:k,stroke:r,strokeWidth:d?Number(N)*24/Number(k):N,className:uf("lucide",U),...!z&&!Wy(V)&&{"aria-hidden":"true"},...V},[...v.map(([w,G])=>M.createElement(w,G)),...Array.isArray(z)?z:[z]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=(r,k)=>{const N=M.forwardRef(({className:d,...U},z)=>M.createElement(Ky,{ref:z,iconNode:k,className:uf(`lucide-${Ly(sf(r))}`,`lucide-${r}`,d),...U}));return N.displayName=sf(r),N};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],Qy=xe("bell",Xy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],lo=xe("check",Zy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],cf=xe("clock",Jy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],oo=xe("copy",$y);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2",key:"oqkarx"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2",key:"1eah9h"}]],df=xe("disc-3",Py);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],ul=xe("disc",eg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],We=xe("external-link",tg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],en=xe("file-text",ag);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],hf=xe("flame",ng);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],ff=xe("heart",lg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],mf=xe("layout-grid",og);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=[["path",{d:"M16 5H3",key:"m91uny"}],["path",{d:"M11 12H3",key:"51ecnj"}],["path",{d:"M11 19H3",key:"zflm78"}],["path",{d:"M21 16V5",key:"yxg4q8"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],rf=xe("list-music",ig);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],yf=xe("list",sg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]],Jr=xe("music-2",rg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],Xr=xe("music",ug);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],xn=xe("pause",cg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Jt=xe("play",dg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]],fg=xe("repeat",hg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],gf=xe("search",mg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],gg=xe("send",yg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],Ut=xe("share-2",pg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],Ai=xe("shuffle",bg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"15892j"}],["path",{d:"M3 20V4",key:"1ptbpl"}]],vg=xe("skip-back",wg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["path",{d:"M21 4v16",key:"7j8fe9"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",key:"zs4d6"}]],kg=xe("skip-forward",xg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ig=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Ea=xe("sparkles",Ig);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=[["path",{d:"m17 2-5 5-5-5",key:"16satq"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2",key:"1e6viu"}]],Ni=xe("tv",jg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Ng=xe("user",Ag);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Tg=xe("volume-2",Sg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eg=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Yg=xe("volume-x",Eg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],tn=xe("x",Mg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],Si=xe("youtube",Bg),pf=[{id:"tiktok",name:"TikTok",label:"Follow on TikTok",url:"https://tiktok.com/@domInNATEly",handle:"@domInNATEly",icon:"🎵",color:"from-pink-500/20 to-cyan-500/20 text-pink-400 border-pink-500/30 hover:border-pink-400",actionText:"Follow & Like"},{id:"youtube",name:"YouTube",label:"Subscribe on YouTube",url:"https://www.youtube.com/@DomInNATEly",handle:"@DomInNATEly",icon:"▶️",color:"from-red-600/20 to-red-500/10 text-red-400 border-red-500/30 hover:border-red-400",actionText:"Subscribe & Like"},{id:"github",name:"GitHub",label:"Check on GitHub",url:"https://github.com/Nate-Mina",handle:"Nate-Mina",icon:"🐙",color:"from-purple-500/20 to-neutral-700/20 text-purple-300 border-purple-500/30 hover:border-purple-400",actionText:"Star & Follow"},{id:"facebook",name:"Facebook",label:"Connect on Facebook",url:"https://facebook.com/NateMina",handle:"NateMina",icon:"👍",color:"from-blue-600/20 to-indigo-600/20 text-blue-400 border-blue-500/30 hover:border-blue-400",actionText:"Connect"},{id:"linkedin",name:"LinkedIn",label:"Connect on LinkedIn",url:"https://www.linkedin.com/in/dominnately/",handle:"dominnately",icon:"💼",color:"from-sky-600/20 to-cyan-600/20 text-sky-400 border-sky-500/30 hover:border-sky-400",actionText:"Connect"},{id:"portfolio",name:"About Me",label:"Visit Portfolio & CV",url:"https://nate-mina.github.io/Portfolio-CV/",handle:"nate-mina.github.io",icon:"👤",color:"from-cyan-500/20 to-teal-500/20 text-cyan-300 border-cyan-500/30 hover:border-cyan-400",actionText:"View CV"}],Cg="https://nate-mina.github.io/Portfolio-CV/",zg=({isDarkMode:r,onToggleDarkMode:k,trackCount:N,onQuickShareAll:d})=>i.jsx("header",{id:"main-header",className:`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 ${r?"bg-black/40 border-white/10 text-white":"bg-white/80 border-neutral-200 text-neutral-900"}`,children:i.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between",children:[i.jsxs("div",{className:"flex items-center gap-4 sm:gap-6",children:[i.jsxs("div",{className:"flex flex-col",children:[i.jsxs("h1",{className:"text-2xl sm:text-3xl md:text-4xl tracking-tighter leading-none select-none",children:[i.jsx("span",{className:"font-black",children:"D"}),i.jsx("span",{className:"font-light opacity-80",children:"o"}),i.jsx("span",{className:"font-medium opacity-90",children:"m"}),i.jsx("span",{className:"font-black text-cyan-400",children:"I"}),i.jsx("span",{className:"font-light opacity-80",children:"n"}),i.jsx("span",{className:"font-black bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent",children:"NATE"}),i.jsx("span",{className:"font-light opacity-80",children:"l"}),i.jsx("span",{className:"font-medium opacity-90",children:"y"})]}),i.jsx("p",{className:"text-[10px] uppercase tracking-[0.3em] text-cyan-400 font-bold mt-0.5",children:"Official Gallery"})]}),i.jsxs("span",{className:`hidden md:inline-flex px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border ${r?"bg-white/5 border-white/10 text-cyan-300":"bg-cyan-50 border-cyan-200 text-cyan-700"}`,children:[N," Tracks"]})]}),i.jsxs("div",{className:"flex items-center gap-2 sm:gap-4 md:gap-6",children:[i.jsxs("a",{id:"about-me-header-link",href:Cg,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold tracking-wider uppercase transition-all shadow-xs ${r?"bg-gradient-to-r from-cyan-500/20 via-cyan-400/10 to-teal-500/20 border-cyan-400/50 text-cyan-300 hover:text-white hover:bg-cyan-500/30 hover:border-cyan-300 hover:shadow-cyan-500/20":"bg-cyan-50 border-cyan-400 text-cyan-800 hover:bg-cyan-100 hover:text-cyan-950"}`,title:"About Me - Nate Mina Portfolio & CV",children:[i.jsx(Ng,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"About Me"}),i.jsx(We,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("div",{className:"hidden sm:flex items-center gap-2",children:[i.jsxs("a",{id:"youtube-channel-link",href:qy,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Visit DomInNATEly on YouTube",children:[i.jsx(df,{className:"w-3.5 h-3.5 text-cyan-400 animate-spin",style:{animationDuration:"6s"}}),i.jsx("span",{className:"hidden lg:inline",children:"YT Channel"}),i.jsx(We,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("a",{id:"youtube-playlist-link",href:Ry,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Open DomInNATEly official playlists on YouTube",children:[i.jsx(Jr,{className:"w-3.5 h-3.5 text-red-500"}),i.jsx("span",{className:"hidden lg:inline",children:"YT Playlists"}),i.jsx(We,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("a",{id:"tiktok-header-link",href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-pink-400 hover:border-pink-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-pink-600 hover:bg-neutral-200"}`,title:"Follow @domInNATEly on TikTok",children:[i.jsx("span",{className:"text-xs",children:"🎵"}),i.jsx("span",{className:"hidden lg:inline",children:"TikTok"}),i.jsx(We,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("a",{id:"suno-playlist-header-link",href:bt.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Open official DomInNATEly playlist on Suno",children:[i.jsx(Ea,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden lg:inline",children:"Suno Playlist"}),i.jsx(We,{className:"w-3 h-3 opacity-60"})]})]}),d&&i.jsxs("button",{id:"share-gallery-btn",onClick:d,className:`p-2 sm:px-3 sm:py-1.5 rounded-full border text-xs font-semibold tracking-wider inline-flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600"}`,title:"Share Gallery","aria-label":"Share DomInNATEly Music Gallery",children:[i.jsx(Ut,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden md:inline uppercase text-[11px]",children:"Share"})]}),i.jsxs("div",{className:`flex items-center gap-2.5 sm:gap-3 border-l pl-3 sm:pl-5 ${r?"border-white/10":"border-neutral-200"}`,children:[i.jsx("button",{id:"dark-mode-toggle",onClick:k,className:`w-10 h-6 rounded-full relative flex items-center px-0.5 transition-colors focus:outline-hidden ${r?"bg-cyan-500":"bg-neutral-300"}`,title:r?"Switch to Light Mode":"Switch to Dark Mode","aria-label":r?"Switch to Light Mode":"Switch to Dark Mode",children:i.jsx("div",{className:`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 ${r?"translate-x-4":"translate-x-0"}`})}),i.jsx("span",{className:`text-[10px] uppercase font-bold tracking-wider hidden sm:inline ${r?"text-white/80":"text-neutral-700"}`,children:r?"Dark Mode":"Light Mode"})]})]})]})}),Ug=({track:r,isPlaying:k,isCurrentTrack:N,onPlay:d,onOpenShare:U,onOpenDetails:z,onOpenLyrics:v,isDarkMode:V})=>i.jsxs("div",{id:`track-card-${r.id}`,className:`group rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden relative ${N?V?"bg-white/10 border-cyan-400/80 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-400/40":"bg-cyan-50/40 border-cyan-500 shadow-md ring-1 ring-cyan-400/30":V?"bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15 shadow-sm hover:shadow-md":"bg-white hover:bg-neutral-50/90 border-neutral-200 hover:border-neutral-300 shadow-xs hover:shadow-sm"}`,children:[i.jsxs("div",{className:"relative aspect-video w-full overflow-hidden bg-black",children:[i.jsx("img",{src:r.thumbnail,alt:r.title,loading:"lazy",referrerPolicy:"no-referrer",className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"}),i.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"}),i.jsxs("div",{className:"absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none",children:[i.jsx("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-purple-700 flex items-center justify-center text-xs font-bold text-white shadow-md",children:r.index.toString().padStart(2,"0")}),i.jsxs("span",{className:"px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-black/80 backdrop-blur-xs text-cyan-400 border border-white/10 flex items-center gap-1.5 shadow-xs",children:[i.jsx(cf,{className:"w-3 h-3 text-cyan-400"}),r.duration]})]}),i.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:i.jsx("button",{id:`play-btn-${r.id}`,onClick:A=>{A.stopPropagation(),d(r)},className:`w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 transform active:scale-95 ${N&&k?"bg-cyan-400 text-black scale-100 ring-4 ring-cyan-400/40 font-bold":"bg-white/90 hover:bg-white text-black backdrop-blur-sm group-hover:scale-110 shadow-lg"}`,"aria-label":N&&k?`Pause ${r.title}`:`Play ${r.title}`,children:N&&k?i.jsx(xn,{className:"w-5 h-5 fill-current"}):i.jsx(Jt,{className:"w-5 h-5 fill-current translate-x-0.5"})})}),N&&k&&i.jsxs("div",{className:"absolute bottom-2.5 left-2.5 flex items-end gap-1 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-xs border border-cyan-400/40",children:[i.jsx("span",{className:"w-1 bg-cyan-400 rounded-full animate-eq-1"}),i.jsx("span",{className:"w-1 bg-cyan-300 rounded-full animate-eq-2"}),i.jsx("span",{className:"w-1 bg-purple-400 rounded-full animate-eq-3"}),i.jsx("span",{className:"w-1 bg-cyan-400 rounded-full animate-eq-4"}),i.jsx("span",{className:"text-[10px] font-mono text-cyan-300 ml-1 font-bold uppercase tracking-wider",children:"Playing"})]})]}),i.jsxs("div",{className:"p-3.5 sm:p-4 flex-1 flex flex-col justify-between",children:[i.jsx("div",{children:i.jsx("h3",{onClick:()=>d(r),className:`text-sm sm:text-base font-bold line-clamp-1 cursor-pointer transition-colors ${N?V?"text-cyan-400":"text-cyan-700":V?"text-white hover:text-cyan-400":"text-neutral-900 hover:text-cyan-700"}`,title:r.title,children:r.title})}),i.jsxs("div",{className:`mt-4 pt-3.5 border-t flex items-center justify-between gap-2 ${V?"border-white/10":"border-neutral-200"}`,children:[i.jsxs("div",{className:"flex items-center gap-1.5",children:[i.jsx("button",{id:`card-play-toggle-${r.id}`,onClick:()=>d(r),className:`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${N&&k?"bg-cyan-500 text-black font-bold":V?"bg-white/5 hover:bg-white/10 text-white border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-800"}`,children:N&&k?i.jsxs(i.Fragment,{children:[i.jsx(xn,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"Pause"})]}):i.jsxs(i.Fragment,{children:[i.jsx(Jt,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"Play"})]})}),v&&i.jsxs("button",{id:`card-lyrics-btn-${r.id}`,onClick:A=>{A.stopPropagation(),v(r)},className:`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${V?"bg-white/5 hover:bg-white/10 text-white/80 hover:text-cyan-400 border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-700"}`,title:"View Full Lyrics","aria-label":`View lyrics for ${r.title}`,children:[i.jsx(en,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden sm:inline",children:"Lyrics"})]})]}),i.jsxs("div",{className:"flex items-center gap-1",children:[i.jsx("a",{id:`quick-x-share-${r.id}`,href:`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Listening to "${r.title}" by DomInNATEly 🔥`)}&url=${encodeURIComponent(r.youtubeUrl)}`,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${V?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-black hover:bg-neutral-200"}`,title:"Share on X","aria-label":`Share ${r.title} on X`,children:i.jsx("svg",{className:"w-3.5 h-3.5 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})})}),i.jsx("a",{id:`quick-fb-share-${r.id}`,href:`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(r.youtubeUrl)}`,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${V?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-[#1877F2] hover:bg-neutral-200"}`,title:"Share on Facebook","aria-label":`Share ${r.title} on Facebook`,children:i.jsx("svg",{className:"w-3.5 h-3.5 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"})})}),i.jsx("a",{id:`card-youtube-link-${r.id}`,href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${V?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-[#FF0000] hover:bg-neutral-200"}`,title:"Watch Video on YouTube","aria-label":`Watch ${r.title} on YouTube`,children:i.jsx(Si,{className:"w-3.5 h-3.5 fill-current"})}),i.jsx("button",{id:`open-share-modal-${r.id}`,onClick:()=>U(r),className:`p-1.5 rounded-md transition-colors ${V?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200"}`,title:"More Share Options (WhatsApp, Reddit, Copy Link, etc.)","aria-label":`Share ${r.title}`,children:i.jsx(Ut,{className:"w-3.5 h-3.5"})})]})]})]})]}),Vg=({searchQuery:r,onSearchChange:k,sortField:N,onSortChange:d,selectedCategory:U,onCategoryChange:z,totalResults:v,totalTracks:V=16,isDarkMode:A})=>{const w=[{id:"all",label:"All Tracks"},{id:"rock",label:"Rock & Riffs"},{id:"remix",label:"Remixes"},{id:"acoustic",label:"Acoustic / Live"},{id:"duet",label:"Duets"},{id:"alt",label:"Alt / Concept"}],G=V.toString().padStart(2,"0"),B=[{id:"playlist",label:`Playlist Order (#01 - #${G})`},{id:"newest",label:`Reverse Order (#${G} - #01)`},{id:"duration-desc",label:"Duration (Longest First)"},{id:"duration-asc",label:"Duration (Shortest First)"},{id:"title-asc",label:"Title (A → Z)"},{id:"title-desc",label:"Title (Z → A)"}],O=r.trim()!==""||U!=="all"||N!=="playlist";return i.jsxs("div",{id:"sorting-filter-panel",className:`rounded-2xl border p-4 sm:p-5 mb-6 backdrop-blur-md transition-all ${A?"bg-white/5 border-white/10 shadow-xl shadow-black/40":"bg-white/90 border-neutral-200 shadow-sm"}`,children:[i.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-3.5",children:[i.jsxs("div",{className:"relative flex-1",children:[i.jsx(gf,{className:`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${A?"text-white/40":"text-neutral-400"}`}),i.jsx("input",{id:"track-search-input",type:"text",placeholder:"Search tracks, lyrics, or styles...",value:r,onChange:ae=>k(ae.target.value),className:`w-full pl-9 pr-9 py-2 rounded-xl text-xs sm:text-sm border focus:outline-hidden transition-all ${A?"bg-black/50 border-white/10 text-white placeholder-white/40 focus:border-cyan-400/80 focus:ring-1 focus:ring-cyan-400/40":"bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600/30"}`}),r&&i.jsx("button",{onClick:()=>k(""),className:`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md ${A?"text-white/40 hover:text-white":"text-neutral-500 hover:text-neutral-900"}`,title:"Clear search",children:i.jsx(tn,{className:"w-3.5 h-3.5"})})]}),i.jsxs("div",{className:`flex items-center px-3 py-1.5 rounded-full border transition-all ${A?"bg-white/5 border-white/10 text-white":"bg-neutral-100 border-neutral-300 text-neutral-800"}`,children:[i.jsx("span",{className:`text-[10px] sm:text-xs font-bold mr-2 uppercase tracking-wider ${A?"text-white/50":"text-neutral-500"}`,children:"SORT BY:"}),i.jsx("select",{id:"track-sort-select",value:N,onChange:ae=>d(ae.target.value),className:`bg-transparent text-xs outline-hidden cursor-pointer font-bold uppercase tracking-wider ${A?"text-cyan-400":"text-cyan-700"}`,children:B.map(ae=>i.jsx("option",{value:ae.id,className:A?"bg-[#0a0a0a] text-white":"bg-white text-neutral-900",children:ae.label},ae.id))})]})]}),i.jsxs("div",{className:`mt-4 pt-3.5 border-t flex flex-wrap items-center justify-between gap-2.5 ${A?"border-white/10":"border-neutral-200"}`,children:[i.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar",children:w.map(ae=>{const D=U===ae.id;return i.jsx("button",{id:`filter-pill-${ae.id}`,onClick:()=>z(ae.id),className:`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${D?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":A?"bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-white/20":"bg-neutral-100 border border-neutral-300 text-neutral-700 hover:text-black hover:border-neutral-400"}`,children:ae.label},ae.id)})}),i.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[i.jsxs("span",{className:A?"text-cyan-400 font-bold":"text-cyan-700 font-bold",children:[v," ",v===1?"TRACK":"TRACKS"]}),O&&i.jsx("button",{id:"reset-filters-btn",onClick:()=>{k(""),z("all"),d("playlist")},className:`underline text-[11px] uppercase tracking-wider ml-2 transition-colors ${A?"text-white/50 hover:text-white":"text-neutral-500 hover:text-black"}`,children:"Reset"})]})]})]})},Og=({currentTrack:r,playlist:k,onTrackChange:N,onOpenShare:d,onOpenLyrics:U,isDarkMode:z,isPlaying:v,setIsPlaying:V,allPlaylists:A,onSwitchPlaylist:w,currentPlaylistType:G="youtube",disableInternalPlayback:B=!1,externalCurrentTime:O,externalDuration:ae,onSeekTo:D,onVolumeChange:$,externalVolume:Ee,externalIsMuted:ze})=>{const[Ue,ge]=M.useState(0),[Be,He]=M.useState(0),[ke,Z]=M.useState(80),[pe,_e]=M.useState(!1),[Re,L]=M.useState(!1),[X,P]=M.useState(!1),[qe,Le]=M.useState(!1),[x,C]=M.useState(!1),[R,ne]=M.useState("current"),ie=M.useMemo(()=>R==="youtube"&&(A!=null&&A.youtube)?A.youtube:R==="suno"&&(A!=null&&A.suno)?A.suno:k,[R,A,k]),[f,j]=M.useState(!1),p=M.useRef(null),_=M.useRef(null),Q=M.useRef(null),le=M.useRef(null),se=M.useRef(!1),Ge=M.useRef(null),Ce="youtube-player-container",St=M.useRef(0),oa=M.useRef(0),ht=M.useRef(X);ht.current=X;const ia=M.useRef(Re);ia.current=Re;const Ye=M.useRef(V);Ye.current=V;const $t=M.useRef(v);$t.current=v;const sa=M.useRef(ke);sa.current=ke;const an=M.useRef(pe);an.current=pe;const E=M.useRef(N);E.current=N;const K=M.useRef(k);K.current=k,M.useEffect(()=>{Ee!==void 0&&(Z(Ee),sa.current=Ee)},[Ee]),M.useEffect(()=>{ze!==void 0&&(_e(ze),an.current=ze)},[ze]);const te=!!(r!=null&&r.audioUrl||r!=null&&r.isSuno),Pt=H=>{if(isNaN(H)||H<0)return"0:00";const q=Math.floor(H/60),he=Math.floor(H%60);return`${q}:${he<10?"0":""}${he}`},io=M.useCallback(()=>{const H=K.current;if(!r||H.length===0)return;if(ia.current){const Ae=Math.floor(Math.random()*H.length);E.current(H[Ae]);return}const he=(H.findIndex(Ae=>Ae.id===r.id)+1)%H.length;E.current(H[he])},[r==null?void 0:r.id]),so=M.useRef(io);so.current=io,M.useCallback(()=>{const H=K.current;if(!r||H.length===0)return;if(!te&&St.current>4&&p.current&&typeof p.current.seekTo=="function")try{p.current.seekTo(0,!0),St.current=0,ge(0);return}catch{}const he=(H.findIndex(Ae=>Ae.id===r.id)-1+H.length)%H.length;E.current(H[he])},[r==null?void 0:r.id,te]),M.useEffect(()=>{if(r&&(B||te)){if(p.current){try{typeof p.current.pauseVideo=="function"&&p.current.pauseVideo(),typeof p.current.destroy=="function"&&p.current.destroy()}catch{}p.current=null,se.current=!1}te&&!B&&(ge(0),St.current=0,He(r.durationSeconds||180))}},[r==null?void 0:r.id,te,B]),M.useEffect(()=>{var H;if(!window.YT&&!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){const he=document.createElement("script");he.src="https://www.youtube.com/iframe_api";const Ae=document.getElementsByTagName("script")[0];(H=Ae==null?void 0:Ae.parentNode)==null||H.insertBefore(he,Ae)}},[]),M.useEffect(()=>{if(!r||te||B)return;if(p.current&&se.current){if(typeof p.current.loadVideoById=="function")try{$t.current?p.current.loadVideoById(r.id):typeof p.current.cueVideoById=="function"?p.current.cueVideoById(r.id):p.current.loadVideoById(r.id)}catch(Ae){console.warn("Error loading video by ID:",Ae)}return}Ge.current=r.id,Q.current&&(clearTimeout(Q.current),Q.current=null);let H=0;const q=50,he=()=>{const Ae=le.current||document.getElementById(Ce);if(!Ae){H++<q&&(Q.current=setTimeout(he,100));return}if(!window.YT||!window.YT.Player){H++<q&&(Q.current=setTimeout(he,100));return}if(!p.current)try{Ae.innerHTML="";const mt=document.createElement("div");mt.style.width="100%",mt.style.height="100%",Ae.appendChild(mt);const Kt=typeof window<"u"&&window.location.origin&&window.location.origin!=="null"?window.location.origin:void 0;p.current=new window.YT.Player(mt,{height:"100%",width:"100%",videoId:r.id,playerVars:{autoplay:v?1:0,controls:1,modestbranding:1,rel:0,enablejsapi:1,...Kt?{origin:Kt}:{}},events:{onReady:Xe=>{var Vt,hl,jn;if(se.current=!0,typeof((Vt=Xe.target)==null?void 0:Vt.setVolume)=="function")try{Xe.target.setVolume(ke)}catch{}if(Ge.current&&Ge.current!==r.id){const ua=Ge.current;if(Ge.current=null,typeof((hl=Xe.target)==null?void 0:hl.loadVideoById)=="function")try{Xe.target.loadVideoById(ua),setTimeout(()=>{Ye.current(!0)},0)}catch{}}else if($t.current&&typeof((jn=Xe.target)==null?void 0:jn.playVideo)=="function")try{Xe.target.playVideo()}catch{}},onStateChange:Xe=>{if(Xe.data===1){if(setTimeout(()=>{Ye.current(!0)},0),p.current&&typeof p.current.getDuration=="function")try{const Vt=p.current.getDuration();Vt&&Vt>0&&(oa.current=Vt,He(Vt))}catch{}}else if(Xe.data===2)setTimeout(()=>{Ye.current(!1)},0);else if(Xe.data===0)if(ht.current){if(p.current&&typeof p.current.seekTo=="function")try{p.current.seekTo(0)}catch{}if(p.current&&typeof p.current.playVideo=="function")try{p.current.playVideo()}catch{}}else setTimeout(()=>{so.current()},0)},onError:Xe=>{console.warn("YouTube Player event notice:",Xe)}}})}catch(mt){console.warn("Error instantiating YT.Player:",mt)}};return he(),()=>{Q.current&&(clearTimeout(Q.current),Q.current=null)}},[r==null?void 0:r.id,te,B]),M.useEffect(()=>{if(B){if(p.current&&typeof p.current.pauseVideo=="function")try{p.current.pauseVideo()}catch{}return}if(!te&&!(!se.current||!p.current))try{const H=typeof p.current.getPlayerState=="function"?p.current.getPlayerState():-1;v&&H!==1&&typeof p.current.playVideo=="function"?p.current.playVideo():!v&&H===1&&typeof p.current.pauseVideo=="function"&&p.current.pauseVideo()}catch(H){console.warn("Error syncing playback state:",H)}},[v,te,B]),M.useEffect(()=>{if(B||!v||te){clearInterval(_.current);return}return _.current=setInterval(()=>{if(p.current&&typeof p.current.getCurrentTime=="function")try{const H=p.current.getCurrentTime();if(H!==void 0&&!isNaN(H)&&(St.current=H,ge(H)),typeof p.current.getDuration=="function"){const q=p.current.getDuration();q&&q>0&&(oa.current=q,He(q))}}catch{}},500),()=>clearInterval(_.current)},[v,te,r==null?void 0:r.id,B]),M.useEffect(()=>()=>{if(clearInterval(_.current),p.current&&typeof p.current.destroy=="function")try{p.current.destroy()}catch{}p.current=null,se.current=!1},[]);const it=M.useCallback(()=>{if(k.length===0)return;if(!r){N(k[0]);return}const H=k.findIndex(he=>he.id===r.id),q=H===-1||H>=k.length-1?0:H+1;N(k[q])},[r,k,N]),cl=M.useCallback(()=>{if(k.length===0)return;if(!r){N(k[k.length-1]);return}const H=k.findIndex(he=>he.id===r.id),q=H<=0?k.length-1:H-1;N(k[q])},[r,k,N]),kn=M.useCallback(()=>{if(!r&&k.length>0){N(k[0]);return}if(B||te){V(!v);return}if(!p.current||!se.current){V(!v);return}try{v?(typeof p.current.pauseVideo=="function"&&p.current.pauseVideo(),V(!1)):(typeof p.current.playVideo=="function"&&p.current.playVideo(),V(!0))}catch(H){console.warn("Error toggling playback:",H),V(!v)}},[r,k,te,v,V,N,B]),ro=H=>{const q=parseFloat(H.target.value);if(St.current=q,ge(q),B){D==null||D(q);return}if(!te&&p.current&&typeof p.current.seekTo=="function")try{p.current.seekTo(q,!0)}catch(he){console.warn("Error seeking:",he)}},In=H=>{const q=parseInt(H.target.value,10);Z(q);const he=q===0?!0:pe;if(q===0&&!pe?_e(!0):q>0&&pe&&_e(!1),$==null||$(q,he),!(B||te)&&p.current&&typeof p.current.setVolume=="function")try{p.current.setVolume(q),q===0?typeof p.current.mute=="function"&&p.current.mute():pe&&typeof p.current.unMute=="function"&&p.current.unMute()}catch(Ae){console.warn("Error setting volume:",Ae)}},Ti=()=>{const H=!pe;if(_e(H),$==null||$(ke,H),!(B||te)&&p.current)try{H?typeof p.current.mute=="function"&&p.current.mute():(typeof p.current.unMute=="function"&&p.current.unMute(),typeof p.current.setVolume=="function"&&p.current.setVolume(ke||50))}catch(q){console.warn("Error toggling mute:",q)}},dl=M.useRef(kn);dl.current=kn;const uo=M.useRef(it);uo.current=it;const co=M.useRef(cl);if(co.current=cl,M.useEffect(()=>{const H=q=>{if(q.altKey||q.ctrlKey||q.metaKey)return;const he=q.target;if(he){const Ae=he.tagName?he.tagName.toUpperCase():"",mt=he.isContentEditable,Kt=Ae==="INPUT",Xe=Kt?he.type.toLowerCase():"";if(Ae==="TEXTAREA"||Ae==="SELECT"||mt||Kt&&!["range","button","checkbox","radio"].includes(Xe)||Kt&&Xe==="range"&&(q.key==="ArrowLeft"||q.key==="ArrowRight"||q.key==="ArrowUp"||q.key==="ArrowDown"||q.code==="ArrowLeft"||q.code==="ArrowRight"||q.code==="ArrowUp"||q.code==="ArrowDown"))return}if(q.key===" "||q.code==="Space"||q.key==="Spacebar"){q.preventDefault(),dl.current();return}if(q.key==="ArrowLeft"||q.code==="ArrowLeft"||q.key==="Left"||q.key==="ArrowUp"||q.code==="ArrowUp"||q.key==="Up"){q.preventDefault(),co.current();return}if(q.key==="ArrowRight"||q.code==="ArrowRight"||q.key==="Right"||q.key==="ArrowDown"||q.code==="ArrowDown"||q.key==="Down"){q.preventDefault(),uo.current();return}};return window.addEventListener("keydown",H),()=>{window.removeEventListener("keydown",H)}},[]),!r)return null;const ra=B&&O!==void 0?O:Ue,nt=B&&ae&&ae>0?ae:Be||r.durationSeconds||180,ea=nt>0?Math.min(100,Math.max(0,ra/nt*100)):0,ft=r.embedUrl||`https://suno.com/embed/${r.id}`,ho=`${ft}${v?(ft.includes("?")?"&":"?")+"autoplay=1":""}`,Ei=B?null:i.jsxs("div",{className:"w-full h-full relative bg-black flex items-center justify-center overflow-hidden rounded-2xl",children:[te&&qe?i.jsx("iframe",{src:encodeURI(ho),title:`Suno Embed - ${r.title}`,className:"w-full h-full border-0 bg-neutral-950",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`modal-suno-embed-${r.id}-${v?"play":"idle"}`):null,i.jsx("div",{ref:le,id:Ce,className:`w-full h-full min-h-[220px] ${te?"hidden":""}`})]});return i.jsxs(i.Fragment,{children:[!B&&i.jsx("div",{className:`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md transition-all duration-300 ${qe?"opacity-100 pointer-events-auto visible":"opacity-0 pointer-events-none invisible"}`,onClick:()=>Le(!1),children:i.jsxs("div",{className:`relative w-full ${te?"max-w-sm sm:max-w-[380px] aspect-[9/16] max-h-[90vh]":"max-w-3xl aspect-video"} bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col transition-all duration-300`,onClick:H=>H.stopPropagation(),children:[i.jsxs("div",{className:"p-3 bg-neutral-950/90 border-b border-white/10 flex items-center justify-between text-xs",children:[i.jsxs("span",{className:"font-bold text-white truncate max-w-[80%]",children:[r.title," — ",r.artist]}),i.jsx("button",{onClick:()=>Le(!1),className:"px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white/80 hover:text-white text-xs font-semibold transition-colors",children:"Close Video Mode"})]}),i.jsx("div",{className:"flex-1 w-full h-full relative",children:Ei})]})}),i.jsxs("div",{id:"persistent-audio-player",className:`fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl shadow-2xl transition-all duration-300 ${z?"bg-black/95 border-white/10 text-white":"bg-white/95 border-neutral-200 text-neutral-900"}`,children:[!B&&te&&!qe&&v&&i.jsx("div",{className:"border-b border-white/10 bg-neutral-950",children:i.jsx("div",{className:"max-w-7xl mx-auto px-2 sm:px-6 pt-2 pb-1",children:i.jsx("div",{className:"w-full h-[108px] rounded-xl overflow-hidden border border-white/10 bg-black",children:i.jsx("iframe",{src:encodeURI(ho),title:`Suno Player - ${r.title}`,className:"w-full h-full border-0",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`mobile-suno-embed-${r.id}-play`)})})}),i.jsxs("div",{className:"relative w-full h-1.5 group cursor-pointer bg-white/10",children:[i.jsx("div",{className:"h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all pointer-events-none relative",style:{width:`${ea}%`},children:i.jsx("div",{className:"absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-lg shadow-cyan-500/50 scale-0 group-hover:scale-100 transition-transform"})}),i.jsx("input",{id:"audio-progress-bar",type:"range",min:"0",max:nt,step:"0.1",value:ra,onChange:ro,className:"absolute inset-0 w-full h-full opacity-0 cursor-pointer","aria-label":"Seek track"})]}),i.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-8 py-3",children:i.jsxs("div",{className:"flex items-center justify-between gap-4 sm:gap-8",children:[i.jsxs("div",{className:"flex items-center gap-3.5 min-w-0 max-w-[40%] sm:max-w-[28%]",children:[i.jsxs("div",{className:"relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden shrink-0 border border-white/10 shadow-md bg-black",children:[i.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),v&&i.jsx("div",{className:"absolute inset-0 bg-black/50 flex items-center justify-center",children:i.jsxs("div",{className:"flex items-end gap-0.5 h-3",children:[i.jsx("span",{className:"w-0.5 bg-cyan-400 animate-eq-1"}),i.jsx("span",{className:"w-0.5 bg-cyan-300 animate-eq-2"}),i.jsx("span",{className:"w-0.5 bg-purple-400 animate-eq-3"})]})})]}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h4",{className:"text-xs sm:text-sm font-bold truncate leading-tight hover:text-cyan-400 transition-colors",children:r.title}),i.jsxs("p",{className:`text-[11px] sm:text-xs truncate ${z?"text-white/50":"text-neutral-500"}`,children:[r.artist," • ",i.jsxs("span",{className:"font-mono text-cyan-400",children:["#",r.index.toString().padStart(2,"0")]})]})]})]}),i.jsxs("div",{className:"flex flex-col items-center justify-center gap-1.5 flex-1 max-w-md",children:[i.jsxs("div",{className:"flex items-center gap-4 sm:gap-6",children:[i.jsx("button",{id:"player-shuffle-btn",onClick:()=>L(!Re),className:`p-1.5 rounded-full transition-colors hidden sm:block ${Re?"text-cyan-400 font-bold":z?"text-white/40 hover:text-white":"text-neutral-400 hover:text-black"}`,title:Re?"Shuffle Active":"Enable Shuffle","aria-label":"Shuffle",children:i.jsx(Ai,{className:"w-4 h-4"})}),i.jsx("button",{id:"player-prev-btn",onClick:cl,className:`p-1.5 rounded-full transition-colors opacity-70 hover:opacity-100 ${z?"text-white hover:text-cyan-400":"text-neutral-700 hover:text-black"}`,title:"Previous Track (←)","aria-label":"Previous Track",children:i.jsx(vg,{className:"w-5 h-5 fill-current"})}),i.jsx("button",{id:"player-play-pause-btn",onClick:kn,className:"w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-black hover:bg-cyan-300 flex items-center justify-center font-bold text-xl shadow-xl hover:scale-105 active:scale-95 transition-all",title:v?"Pause (Space)":"Play (Space)","aria-label":v?"Pause":"Play",children:v?i.jsx(xn,{className:"w-5 h-5 fill-current"}):i.jsx(Jt,{className:"w-5 h-5 fill-current translate-x-0.5"})}),i.jsx("button",{id:"player-next-btn",onClick:it,className:`p-1.5 rounded-full transition-colors opacity-70 hover:opacity-100 ${z?"text-white hover:text-cyan-400":"text-neutral-700 hover:text-black"}`,title:"Next Track (→)","aria-label":"Next Track",children:i.jsx(kg,{className:"w-5 h-5 fill-current"})}),i.jsx("button",{id:"player-repeat-btn",onClick:()=>P(!X),className:`p-1.5 rounded-full transition-colors hidden sm:block ${X?"text-cyan-400 font-bold":z?"text-white/40 hover:text-white":"text-neutral-400 hover:text-black"}`,title:X?"Repeat Active":"Enable Repeat","aria-label":"Repeat",children:i.jsx(fg,{className:"w-4 h-4"})})]}),i.jsxs("div",{className:"flex items-center gap-2 text-[10px] sm:text-xs font-mono font-bold",children:[i.jsx("span",{className:"text-cyan-400",children:Pt(ra)}),i.jsx("span",{className:"text-white/30",children:"/"}),i.jsx("span",{className:z?"text-white/40":"text-neutral-400",children:Pt(nt)}),i.jsxs("span",{className:"hidden lg:inline-flex items-center gap-1 text-[10px] text-white/40 font-normal ml-2",children:[i.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"Space"}),i.jsx("span",{children:"Play"}),i.jsx("span",{className:"text-white/20",children:"•"}),i.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"←"}),i.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"→"}),i.jsx("span",{children:"Tracks"})]})]})]}),i.jsxs("div",{className:"flex items-center gap-2 sm:gap-4",children:[i.jsxs("div",{className:"hidden md:flex items-center gap-2.5 w-36 lg:w-48",children:[i.jsx("span",{className:`text-[10px] font-bold tracking-wider ${z?"text-white/40":"text-neutral-400"}`,children:"VOL"}),i.jsx("button",{onClick:Ti,className:`p-1 rounded-md transition-colors ${z?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,"aria-label":pe?"Unmute":"Mute",children:pe||ke===0?i.jsx(Yg,{className:"w-3.5 h-3.5 text-cyan-400"}):i.jsx(Tg,{className:"w-3.5 h-3.5"})}),i.jsx("div",{className:"flex-1 flex items-center",children:i.jsx("input",{id:"player-volume-slider",type:"range",min:"0",max:"100",value:pe?0:ke,onChange:In,className:"w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-cyan-400","aria-label":"Volume slider"})})]}),i.jsxs("button",{id:"player-queue-modal-btn",onClick:()=>C(!x),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${x?"bg-cyan-500 border-cyan-400 text-black font-bold shadow-lg shadow-cyan-500/25":z?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"Playlist Queue & Up Next","aria-label":"Toggle Playlist Queue",children:[i.jsx(rf,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden sm:inline text-[11px] uppercase tracking-wider",children:"Queue"}),i.jsx("span",{className:"text-[10px] px-1.5 py-0.2 rounded-full bg-cyan-400/20 text-cyan-300 font-mono",children:ie.length})]}),!B&&i.jsxs("button",{id:"player-video-modal-btn",onClick:()=>Le(!qe),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${qe?"bg-cyan-500 border-cyan-400 text-black font-bold":z?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"Open Video View","aria-label":"Toggle Video Mode",children:[i.jsx(Ni,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"Video"})]}),U&&i.jsxs("button",{id:"player-lyrics-btn",onClick:()=>U(r),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${z?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"View Full Lyrics","aria-label":"View Full Song Lyrics",children:[i.jsx(en,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"Lyrics"})]}),i.jsxs("button",{id:"player-share-current-btn",onClick:()=>d(r),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${z?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-black hover:bg-neutral-200"}`,title:"Share Song","aria-label":"Share current song",children:[i.jsx(Ut,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden sm:inline text-[11px] uppercase tracking-wider",children:"Share"})]})]})]})})]}),x&&i.jsxs("div",{id:"player-queue-drawer",className:`fixed bottom-24 sm:bottom-28 right-2 sm:right-6 w-[calc(100vw-16px)] sm:w-96 md:w-[420px] max-h-[70vh] z-50 rounded-2xl border shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden transition-all ${z?"bg-neutral-950/95 border-white/15 text-white shadow-cyan-950/40":"bg-white/95 border-neutral-200 text-neutral-900 shadow-xl"}`,children:[i.jsxs("div",{className:"p-3.5 sm:p-4 border-b border-white/10 flex items-center justify-between",children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(rf,{className:"w-4 h-4 text-cyan-400"}),i.jsx("h3",{className:"font-bold text-sm tracking-wide",children:"Playlist Queue"}),i.jsxs("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold",children:[ie.length," Songs"]})]}),i.jsx("button",{onClick:()=>C(!1),className:`p-1.5 rounded-full hover:bg-white/10 transition-colors ${z?"text-white/60 hover:text-white":"text-neutral-500 hover:text-neutral-900"}`,"aria-label":"Close Queue",children:i.jsx(tn,{className:"w-4 h-4"})})]}),i.jsxs("div",{className:"p-2 border-b border-white/10 flex items-center gap-1.5 bg-black/20 text-xs",children:[i.jsxs("button",{onClick:()=>ne("current"),className:`flex-1 py-1.5 px-2 rounded-lg font-semibold text-center transition-all ${R==="current"?"bg-cyan-500 text-black font-bold shadow-sm":z?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:["Current (",k.length,")"]}),(A==null?void 0:A.youtube)&&i.jsxs("button",{onClick:()=>{ne("youtube"),w&&w("youtube")},className:`flex-1 py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${R==="youtube"?"bg-cyan-500 text-black font-bold shadow-sm":z?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[i.jsx(ul,{className:"w-3 h-3 text-red-500"}),i.jsxs("span",{children:["YouTube (",A.youtube.length,")"]})]}),(A==null?void 0:A.suno)&&i.jsxs("button",{onClick:()=>{ne("suno"),w&&w("suno")},className:`flex-1 py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${R==="suno"?"bg-cyan-500 text-black font-bold shadow-sm":z?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[i.jsx(Ea,{className:"w-3 h-3 text-cyan-400"}),i.jsxs("span",{children:["Suno (",A.suno.length,")"]})]})]}),i.jsx("div",{className:"flex-1 overflow-y-auto p-2 space-y-1 max-h-[50vh] divide-y divide-white/5",children:ie.map((H,q)=>{const he=(r==null?void 0:r.id)===H.id;return i.jsxs("div",{onClick:()=>{N(H),V(!0)},className:`p-2 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-all ${he?z?"bg-cyan-500/20 border border-cyan-400/40 text-white shadow-sm":"bg-cyan-50 border border-cyan-300 text-cyan-950 font-medium":z?"hover:bg-white/5 text-white/80 hover:text-white":"hover:bg-neutral-100 text-neutral-800"}`,children:[i.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[i.jsx("span",{className:"font-mono text-[10px] opacity-40 w-4 text-center shrink-0",children:he?i.jsx("span",{className:"text-cyan-400 font-bold",children:"▶"}):(H.index||q+1).toString().padStart(2,"0")}),i.jsx("div",{className:"w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-neutral-900",children:i.jsx("img",{src:H.thumbnail,alt:H.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"})}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("p",{className:"text-xs font-bold truncate leading-tight",children:H.title}),i.jsx("p",{className:`text-[10px] truncate ${z?"text-white/50":"text-neutral-500"}`,children:H.artist})]})]}),i.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[he&&v&&i.jsxs("div",{className:"flex items-end gap-0.5 h-2.5",children:[i.jsx("span",{className:"w-0.5 bg-cyan-400 animate-eq-1"}),i.jsx("span",{className:"w-0.5 bg-cyan-300 animate-eq-2"}),i.jsx("span",{className:"w-0.5 bg-purple-400 animate-eq-3"})]}),i.jsx("span",{className:"font-mono text-[10px] opacity-60",children:H.duration})]})]},`${H.id}-${q}`)})})]})]})},_g=({track:r,isOpen:k,onClose:N,isDarkMode:d})=>{const[U,z]=M.useState(!1);if(!k||!r)return null;const v=typeof window<"u"?window.location.href:"",V=r.youtubeUrl||v,A=`Check out "${r.title}" by DomInNATEly! 🎸🔥`,w=async()=>{try{navigator.clipboard&&(await navigator.clipboard.writeText(V),z(!0),setTimeout(()=>z(!1),2500))}catch{const $=document.createElement("textarea");$.value=V,document.body.appendChild($),$.select(),document.execCommand("copy"),document.body.removeChild($),z(!0),setTimeout(()=>z(!1),2500)}},G=async()=>{if(navigator.share)try{await navigator.share({title:`${r.title} - DomInNATEly`,text:A,url:V})}catch{}},B=encodeURIComponent(V),O=encodeURIComponent(`${A} ${V}`),ae=encodeURIComponent(`${r.title} - DomInNATEly`),D=[{name:"X (Twitter)",url:`https://twitter.com/intent/tweet?text=${O}`,color:"bg-black text-white hover:bg-neutral-800 border-neutral-700",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})})},{name:"Facebook",url:`https://www.facebook.com/sharer/sharer.php?u=${B}`,color:"bg-[#1877F2] text-white hover:bg-[#166fe5] border-transparent",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"})})},{name:"WhatsApp",url:`https://api.whatsapp.com/send?text=${O}`,color:"bg-[#25D366] text-white hover:bg-[#20ba59] border-transparent",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"})})},{name:"Reddit",url:`https://reddit.com/submit?url=${B}&title=${ae}`,color:"bg-[#FF4500] text-white hover:bg-[#e03d00] border-transparent",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.56 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.688-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"})})},{name:"Telegram",url:`https://t.me/share/url?url=${B}&text=${O}`,color:"bg-[#229ED9] text-white hover:bg-[#1f8ec4] border-transparent",icon:i.jsx(gg,{className:"w-4 h-4 fill-current"})}];return i.jsx("div",{id:"share-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity",onClick:N,children:i.jsxs("div",{id:"share-modal-container",className:`w-full max-w-md rounded-2xl border shadow-2xl p-6 relative transition-all ${d?"bg-[#0a0a0a] border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:$=>$.stopPropagation(),children:[i.jsx("button",{id:"close-share-modal",onClick:N,className:`absolute top-4 right-4 p-1.5 rounded-full transition-colors ${d?"text-white/40 hover:text-white hover:bg-white/10":"text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"}`,"aria-label":"Close modal",children:i.jsx(tn,{className:"w-5 h-5"})}),i.jsxs("div",{className:"flex items-start gap-3.5 mb-5",children:[i.jsx("div",{className:"relative w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-black shadow-md",children:i.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"})}),i.jsxs("div",{className:"min-w-0 flex-1 pr-6",children:[i.jsxs("div",{className:"flex items-center gap-1.5 text-xs text-cyan-400 font-bold uppercase tracking-wider mb-0.5",children:[i.jsx(Ut,{className:"w-3.5 h-3.5"}),"Share Track"]}),i.jsx("h3",{className:"font-bold text-base leading-snug truncate",children:r.title}),i.jsxs("p",{className:`text-xs ${d?"text-white/50":"text-neutral-500"}`,children:["by ",i.jsx("span",{className:"font-medium text-cyan-400",children:r.artist})," • ",r.duration]})]})]}),i.jsxs("div",{className:"mb-5",children:[i.jsx("label",{className:`block text-xs font-bold uppercase tracking-wider mb-1.5 ${d?"text-white/50":"text-neutral-600"}`,children:"Track Link"}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("input",{id:"share-link-input",type:"text",readOnly:!0,value:V,className:`flex-1 text-xs px-3 py-2.5 rounded-xl border font-mono truncate focus:outline-hidden ${d?"bg-black/60 border-white/10 text-cyan-300":"bg-neutral-50 border-neutral-300 text-neutral-800"}`}),i.jsx("button",{id:"copy-track-link-btn",onClick:w,className:`px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shrink-0 ${U?"bg-emerald-500 text-black":"bg-cyan-500 hover:bg-cyan-400 text-black shadow-md shadow-cyan-500/20"}`,children:U?i.jsxs(i.Fragment,{children:[i.jsx(lo,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Copied"})]}):i.jsxs(i.Fragment,{children:[i.jsx(oo,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Copy"})]})})]})]}),i.jsxs("div",{children:[i.jsx("label",{className:`block text-xs font-bold uppercase tracking-wider mb-2.5 ${d?"text-white/50":"text-neutral-600"}`,children:"Share on Social Networks"}),i.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2.5",children:[D.map($=>i.jsxs("a",{href:$.url,target:"_blank",rel:"noopener noreferrer",className:`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border shadow-xs transition-transform active:scale-95 ${$.color}`,children:[$.icon,i.jsx("span",{children:$.name})]},$.name)),i.jsxs("a",{href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#FF0000] text-white hover:bg-[#d90000] shadow-xs active:scale-95 transition-transform",children:[i.jsx(Si,{className:"w-4 h-4 fill-current"}),i.jsx("span",{children:"YouTube"})]})]})]}),typeof navigator<"u"&&"share"in navigator&&i.jsx("div",{className:"mt-4 pt-4 border-t border-white/10",children:i.jsxs("button",{id:"native-device-share-btn",onClick:G,className:`w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border transition-all ${d?"bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-cyan-400":"bg-neutral-100 border-neutral-300 text-neutral-800 hover:bg-neutral-200"}`,children:[i.jsx(Ut,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"Open Device Share Sheet"})]})})]})})},$r=({lyrics:r,title:k,artist:N,isDarkMode:d,maxHeight:U="max-h-[360px]",compact:z=!1})=>{const[v,V]=M.useState(!1),A=()=>{r&&(navigator.clipboard.writeText(r),V(!0),setTimeout(()=>V(!1),2e3))};if(!r||r.trim()==="")return i.jsxs("div",{className:"py-10 text-center text-xs opacity-60 flex flex-col items-center justify-center gap-2",children:[i.jsx(en,{className:"w-6 h-6 opacity-40 text-cyan-400"}),i.jsx("p",{children:"No written lyrics available for this track."})]});const w=r.split(`
`);return i.jsxs("div",{className:"w-full flex flex-col",children:[i.jsxs("div",{className:"flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10",children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(en,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono",children:"Full Song Lyrics"})]}),i.jsx("button",{onClick:A,className:`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 transition-all ${v?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":d?"bg-white/5 hover:bg-white/10 text-white/80 border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-300"}`,title:"Copy lyrics to clipboard","aria-label":"Copy lyrics",children:v?i.jsxs(i.Fragment,{children:[i.jsx(lo,{className:"w-3 h-3 text-emerald-400"}),i.jsx("span",{children:"Copied!"})]}):i.jsxs(i.Fragment,{children:[i.jsx(oo,{className:"w-3 h-3 opacity-70"}),i.jsx("span",{children:"Copy"})]})})]}),i.jsx("div",{className:`overflow-y-auto pr-2 space-y-2 ${U} custom-scrollbar font-mono ${z?"text-[11px] leading-relaxed":"text-xs sm:text-sm leading-relaxed"}`,children:w.map((G,B)=>{const O=G.trim();if(!O)return i.jsx("div",{className:"h-2"},B);if(O.startsWith("**[")||O.startsWith("[")||O.endsWith("]**")||O.endsWith("]")){const D=O.replace(/\*\*/g,"");return i.jsx("div",{className:"pt-2 pb-0.5 text-cyan-400 font-bold uppercase tracking-wider text-[11px] sm:text-xs",children:i.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 inline-block",children:D})},B)}return i.jsx("p",{className:`${d?"text-white/80":"text-neutral-800"} hover:text-cyan-300 transition-colors select-text`,children:O},B)})})]})},Dg=({track:r,isOpen:k,onClose:N,isPlaying:d,isCurrentTrack:U,onPlay:z,onOpenShare:v,isDarkMode:V})=>!k||!r?null:i.jsx("div",{id:"track-detail-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md",onClick:N,children:i.jsxs("div",{id:"track-detail-container",className:`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden transition-all relative ${V?"bg-[#0a0a0a] border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:A=>A.stopPropagation(),children:[i.jsx("button",{id:"close-track-detail-btn",onClick:N,className:"absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white border border-white/10 backdrop-blur-sm transition-colors","aria-label":"Close track details",children:i.jsx(tn,{className:"w-5 h-5"})}),i.jsxs("div",{className:"relative aspect-video w-full bg-black",children:[i.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),i.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent"}),i.jsxs("div",{className:"absolute bottom-4 left-6 flex items-center gap-3",children:[i.jsx("button",{onClick:()=>z(r),className:"w-12 h-12 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black flex items-center justify-center shadow-xl shadow-cyan-950/60 font-bold transform active:scale-95 transition-transform",children:U&&d?i.jsx(xn,{className:"w-5 h-5 fill-current"}):i.jsx(Jt,{className:"w-5 h-5 fill-current translate-x-0.5"})}),i.jsxs("div",{children:[i.jsxs("span",{className:"text-xs uppercase font-mono font-bold text-cyan-400",children:["Track #",r.index.toString().padStart(2,"0")]}),i.jsx("h2",{className:"text-xl font-bold leading-tight drop-shadow-md text-white",children:r.title})]})]})]}),i.jsxs("div",{className:"p-6",children:[i.jsxs("div",{className:`flex items-center justify-between gap-4 pb-4 border-b ${V?"border-white/10":"border-neutral-200"}`,children:[i.jsxs("div",{children:[i.jsx("p",{className:"text-xs text-white/40",children:"Artist / Band"}),i.jsx("p",{className:"text-sm font-bold text-cyan-400",children:r.artist})]}),i.jsxs("div",{children:[i.jsx("p",{className:"text-xs text-white/40",children:"Duration"}),i.jsxs("p",{className:"text-sm font-mono font-semibold flex items-center gap-1 text-cyan-400",children:[i.jsx(cf,{className:"w-3.5 h-3.5"}),r.duration]})]}),i.jsxs("div",{children:[i.jsx("p",{className:"text-xs text-white/40",children:"Category"}),i.jsx("p",{className:"text-sm font-semibold capitalize text-white/90",children:r.category})]})]}),r.description&&i.jsxs("div",{className:"mt-4",children:[i.jsx("h4",{className:"text-xs uppercase font-semibold tracking-wider text-white/40 mb-1.5",children:"Track Background"}),i.jsx("p",{className:`text-sm leading-relaxed ${V?"text-white/70":"text-neutral-700"}`,children:r.description})]}),i.jsx("div",{className:`mt-4 p-4 rounded-2xl border ${V?"bg-white/5 border-white/10":"bg-neutral-50 border-neutral-200"}`,children:i.jsx($r,{lyrics:Zr(r),title:r.title,artist:r.artist,isDarkMode:V,maxHeight:"max-h-[280px]"})}),i.jsxs("div",{className:"mt-6 flex items-center gap-3",children:[i.jsxs("button",{onClick:()=>v(r),className:"flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95",children:[i.jsx(Ut,{className:"w-4 h-4"}),i.jsx("span",{children:"Share Song"})]}),i.jsxs("a",{href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:`py-2.5 px-4 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${V?"bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-cyan-400":"bg-neutral-100 border-neutral-300 text-neutral-800 hover:bg-neutral-200"}`,children:[i.jsx(Si,{className:"w-4 h-4 text-[#FF0000]"}),i.jsx("span",{children:"Watch on YouTube"})]})]})]})]})}),Hg=({track:r,isOpen:k,onClose:N,isDarkMode:d,isPlaying:U=!1,isCurrentTrack:z=!1,onPlay:v,onOpenShare:V})=>{if(!k||!r)return null;const A=Zr(r),w="thumbnail"in r?r.thumbnail:r.image;return i.jsx("div",{id:"lyrics-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md transition-all duration-300",onClick:N,children:i.jsxs("div",{id:"lyrics-modal-container",className:`relative w-full max-w-2xl max-h-[85vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden transition-all ${d?"bg-neutral-950/95 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:G=>G.stopPropagation(),children:[i.jsxs("div",{className:"p-4 sm:p-5 border-b border-white/10 flex items-center justify-between gap-3 bg-black/30",children:[i.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[w&&i.jsx("img",{src:w,alt:r.title,className:"w-12 h-12 rounded-xl object-cover shrink-0 border border-white/10 shadow-md",referrerPolicy:"no-referrer"}),i.jsxs("div",{className:"min-w-0",children:[i.jsxs("span",{className:"text-[10px] font-mono uppercase font-bold text-cyan-400",children:["Track #",r.index," • ","isSuno"in r&&r.isSuno?"Suno AI Collection":"YouTube Media"]}),i.jsx("h3",{className:"text-base sm:text-lg font-black truncate leading-tight",children:r.title}),i.jsx("p",{className:`text-xs truncate ${d?"text-white/60":"text-neutral-500"}`,children:r.artist})]})]}),i.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[v&&i.jsx("button",{onClick:()=>v(r),className:"w-10 h-10 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black flex items-center justify-center font-bold shadow-md transition-all transform active:scale-95",title:z&&U?"Pause":"Play","aria-label":z&&U?"Pause":"Play",children:z&&U?i.jsx(xn,{className:"w-4 h-4 fill-current"}):i.jsx(Jt,{className:"w-4 h-4 fill-current translate-x-0.5"})}),i.jsx("button",{onClick:N,className:"p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors","aria-label":"Close lyrics modal",children:i.jsx(tn,{className:"w-4 h-4"})})]})]}),i.jsx("div",{className:"p-4 sm:p-6 overflow-y-auto flex-1 custom-scrollbar",children:i.jsx($r,{lyrics:A,title:r.title,artist:r.artist,isDarkMode:d,maxHeight:"max-h-[50vh]"})}),i.jsxs("div",{className:"p-3.5 sm:p-4 border-t border-white/10 bg-black/40 flex items-center justify-between gap-3 text-xs",children:[i.jsxs("div",{className:"flex items-center gap-1.5 text-white/50 text-[11px] font-mono",children:[i.jsx(Jr,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"DomInNATEly Official Lyrics"})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[V&&i.jsxs("button",{onClick:()=>V(r),className:"px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-all",children:[i.jsx(Ut,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"Share"})]}),i.jsx("button",{onClick:N,className:"px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all",children:"Done"})]})]})]})})},Rg=({track:r,isPlaying:k,isCurrentTrack:N,onPlay:d,isDarkMode:U})=>i.jsxs("div",{id:`suno-track-card-${r.id}`,className:`group relative rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden ${N?U?"bg-white/[0.08] border-cyan-500/50 shadow-lg shadow-cyan-500/10":"bg-cyan-50/70 border-cyan-400 shadow-md":U?"bg-neutral-900/60 border-white/5 hover:border-white/20 hover:bg-neutral-900/90":"bg-white border-neutral-200 hover:border-neutral-300 shadow-sm"}`,children:[i.jsxs("div",{onClick:()=>d(r),className:"relative aspect-square w-full overflow-hidden bg-neutral-950 cursor-pointer",children:[i.jsx("img",{src:r.image,alt:r.title,className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",loading:"lazy"}),i.jsxs("div",{className:"absolute top-3 left-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white font-mono text-[11px] font-bold border border-white/10",children:["#",r.index]}),i.jsx("div",{className:"absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-cyan-300 font-mono text-[11px] font-bold border border-white/10",children:r.durationFormatted}),i.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-95 transition-opacity"}),i.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:i.jsx("button",{type:"button",onClick:z=>{z.stopPropagation(),d(r)},"aria-label":N&&k?"Pause track":"Play track",className:`w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all transform duration-300 active:scale-95 ${N&&k?"bg-cyan-400 text-black shadow-cyan-500/50 scale-105 ring-4 ring-cyan-400/40":"bg-white/90 text-black hover:bg-cyan-400 opacity-90 group-hover:opacity-100 group-hover:scale-110 shadow-lg"}`,children:N&&k?i.jsx(xn,{className:"w-6 h-6 fill-current"}):i.jsx(Jt,{className:"w-6 h-6 fill-current translate-x-0.5"})})}),N&&k&&i.jsxs("div",{className:"absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-cyan-400/40 flex items-center gap-1",children:[i.jsx("div",{className:"w-1 h-3 bg-cyan-400 animate-pulse"}),i.jsx("div",{className:"w-1 h-4 bg-cyan-400 animate-pulse delay-75"}),i.jsx("div",{className:"w-1 h-2 bg-cyan-400 animate-pulse delay-150"}),i.jsx("span",{className:"text-[10px] font-mono font-bold text-cyan-300 ml-1 uppercase",children:"Playing"})]})]}),i.jsx("div",{onClick:()=>d(r),className:"p-3.5 sm:p-4 cursor-pointer",children:i.jsx("h3",{className:`font-bold text-sm sm:text-base leading-snug line-clamp-1 transition-colors ${N?U?"text-cyan-400":"text-cyan-600":U?"text-white hover:text-cyan-400":"text-neutral-900 hover:text-cyan-600"}`,title:r.title,children:r.title})})]}),qg=({track:r,onClose:k,isDarkMode:N,onPlayTrack:d,isPlaying:U,isCurrentTrack:z})=>{const[v,V]=M.useState(!1);if(!r)return null;const A=()=>{navigator.clipboard.writeText(r.lyrics||""),V(!0),setTimeout(()=>V(!1),2e3)},w=G=>{if(!G||G.trim()==="")return i.jsx("div",{className:"py-12 text-center text-sm opacity-60",children:"Instrumental or no written lyrics provided for this track."});const B=G.split(`
`);return i.jsx("div",{className:"space-y-2 font-mono text-xs sm:text-sm leading-relaxed",children:B.map((O,ae)=>{const D=O.trim(),$=D.startsWith("**[")||D.startsWith("[")||D.endsWith("]**")||D.endsWith("]"),Ee=D.startsWith("*")&&D.endsWith("*");return $?i.jsx("div",{className:"pt-3 pb-1 text-cyan-400 font-bold tracking-wider uppercase text-[11px] sm:text-xs",children:D.replace(/\*\*/g,"")},ae):D?i.jsx("div",{className:`${Ee?"italic opacity-80":N?"text-white/90":"text-neutral-800"}`,children:D.replace(/\*\*/g,"").replace(/\*/g,"")},ae):i.jsx("div",{className:"h-2"},ae)})})};return i.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md transition-opacity",onClick:k,children:i.jsxs("div",{className:`relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl border overflow-hidden ${N?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:G=>G.stopPropagation(),children:[i.jsxs("div",{className:`p-4 sm:p-5 border-b flex items-center justify-between gap-4 ${N?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[i.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[i.jsx("img",{src:r.image,alt:r.title,className:"w-12 h-12 rounded-lg object-cover shadow border border-white/10"}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h3",{className:"font-bold text-base sm:text-lg truncate tracking-tight",children:r.title}),i.jsxs("p",{className:"text-xs text-cyan-400 font-medium truncate",children:[r.artist," • ",r.durationFormatted]})]})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsxs("button",{onClick:A,className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${N?"bg-white/5 border-white/10 hover:bg-white/10 text-white/80":"bg-white border-neutral-300 hover:bg-neutral-100 text-neutral-700"}`,title:"Copy Lyrics",children:[v?i.jsx(lo,{className:"w-3.5 h-3.5 text-emerald-400"}):i.jsx(oo,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:v?"Copied":"Copy"})]}),i.jsxs("a",{href:r.sunoUrl,target:"_blank",rel:"noopener noreferrer",className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${N?"bg-white/5 border-white/10 hover:text-cyan-400 hover:border-cyan-400/40 text-white/80":"bg-white border-neutral-300 hover:text-cyan-600 text-neutral-700"}`,title:"Open on Suno.com",children:[i.jsx("span",{className:"hidden sm:inline",children:"Suno"}),i.jsx(We,{className:"w-3.5 h-3.5"})]}),i.jsx("button",{onClick:k,className:`p-2 rounded-lg transition-colors ${N?"hover:bg-white/10 text-white/70":"hover:bg-neutral-200 text-neutral-600"}`,"aria-label":"Close",children:i.jsx(tn,{className:"w-5 h-5"})})]})]}),r.tags&&r.tags.length>0&&i.jsxs("div",{className:`px-5 py-2.5 border-b flex flex-wrap gap-1.5 text-[11px] ${N?"border-white/5 bg-black/40":"border-neutral-100 bg-neutral-100/50"}`,children:[i.jsx("span",{className:"opacity-50 uppercase tracking-wider text-[10px] self-center mr-1 font-mono",children:"Styles:"}),r.tags.map((G,B)=>i.jsx("span",{className:`px-2 py-0.5 rounded-full border ${N?"bg-white/5 border-white/10 text-white/80":"bg-white border-neutral-200 text-neutral-700"}`,children:G},B))]}),i.jsx("div",{className:"flex-1 overflow-y-auto p-5 sm:p-6 custom-scrollbar",children:w(r.lyrics)}),i.jsxs("div",{className:`p-4 border-t flex items-center justify-between gap-3 text-xs ${N?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[i.jsxs("div",{className:"flex items-center gap-2 text-white/50 text-[11px]",children:[i.jsx(Ea,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"AI-generated vocals and production via Suno v4.5"})]}),d&&i.jsxs("button",{onClick:()=>d(r),className:"px-4 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20",children:[i.jsx(Jr,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:z&&U?"Pause Audio":"Play Audio"})]})]})]})})},Lg=({track:r,onClose:k,isDarkMode:N})=>{if(!r)return null;const d=r.embedUrl||`https://suno.com/embed/${r.id}`,U=`${d}${d.includes("?")?"&":"?"}autoplay=1`;return i.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md transition-all",onClick:k,children:i.jsxs("div",{className:`relative w-full max-w-sm sm:max-w-[390px] flex flex-col rounded-2xl shadow-2xl border overflow-hidden max-h-[95vh] ${N?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:z=>z.stopPropagation(),children:[i.jsxs("div",{className:`p-4 border-b flex items-center justify-between gap-3 ${N?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[i.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[i.jsx("div",{className:"w-9 h-9 rounded-lg overflow-hidden border border-white/10 flex-shrink-0",children:i.jsx("img",{src:r.image,alt:r.title,className:"w-full h-full object-cover"})}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h3",{className:"font-bold text-sm sm:text-base truncate tracking-tight",children:r.title}),i.jsx("p",{className:"text-[11px] text-cyan-400 font-mono truncate",children:r.artist})]})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsxs("span",{className:"px-2.5 py-1 rounded-lg bg-cyan-500 text-black font-bold text-xs flex items-center gap-1.5 shadow-sm",children:[i.jsx(df,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Suno Embed"})]}),i.jsx("a",{href:r.sunoUrl,target:"_blank",rel:"noopener noreferrer",className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${N?"bg-white/5 border-white/10 hover:text-cyan-400 hover:border-cyan-400/40 text-white/80":"bg-white border-neutral-300 hover:text-cyan-600 text-neutral-700"}`,title:"Open song on Suno",children:i.jsx(We,{className:"w-3.5 h-3.5"})}),i.jsx("button",{onClick:k,className:`p-2 rounded-lg transition-colors ${N?"hover:bg-white/10 text-white/70":"hover:bg-neutral-200 text-neutral-600"}`,"aria-label":"Close",children:i.jsx(tn,{className:"w-5 h-5"})})]})]}),i.jsx("div",{className:"relative w-full aspect-[9/16] max-h-[72vh] bg-neutral-950 flex items-center justify-center overflow-hidden",children:i.jsx("iframe",{src:encodeURI(U),title:`Suno Embed - ${r.title}`,className:"w-full h-full border-0",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`suno-modal-embed-${r.id}`)}),i.jsxs("div",{className:`p-3.5 border-t flex items-center justify-between text-xs ${N?"border-white/10 bg-white/5 text-white/60":"border-neutral-200 bg-neutral-50 text-neutral-600"}`,children:[i.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[i.jsx(Ea,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"Interactive player hosted by Suno.ai"})]}),i.jsxs("a",{href:"https://suno.com/playlist/26af3597-73d4-491c-a9b3-aac9a0d55c82",target:"_blank",rel:"noopener noreferrer",className:"hover:text-cyan-400 underline underline-offset-2 flex items-center gap-1 font-mono text-[11px]",children:[i.jsx("span",{children:"DomInNATEly Top Hits Playlist"}),i.jsx(We,{className:"w-3 h-3"})]})]})]})})},Gg=({track:r,isOpen:k,onClose:N,isDarkMode:d})=>{const[U,z]=M.useState(!1),[v,V]=M.useState(!1);if(!k)return null;const A=r?r.sunoUrl:bt.url,w=r?r.title:bt.name,G=r?r.artist:`Curated playlist by ${bt.user_display_name}`,B=async()=>{try{await navigator.clipboard.writeText(A),z(!0),setTimeout(()=>z(!1),2e3)}catch{}},O=async()=>{try{await navigator.clipboard.writeText(bt.url),V(!0),setTimeout(()=>V(!1),2e3)}catch{}},ae=async()=>{if(navigator.share)try{await navigator.share({title:`${w} - DomInNATEly`,text:`Listen to "${w}" on Suno!`,url:A})}catch{}};return i.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity",onClick:N,children:i.jsxs("div",{className:`relative w-full max-w-md rounded-2xl p-6 shadow-2xl border ${d?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:D=>D.stopPropagation(),children:[i.jsxs("div",{className:"flex items-start justify-between mb-4",children:[i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",children:i.jsx(Ut,{className:"w-5 h-5"})}),i.jsxs("div",{children:[i.jsx("h3",{className:"font-bold text-base",children:r?"Share Track":"Share Playlist"}),i.jsx("p",{className:"text-xs opacity-60",children:"Spread the sound of DomInNATEly"})]})]}),i.jsx("button",{onClick:N,className:"p-1 rounded-lg hover:bg-white/10 transition-colors opacity-70 hover:opacity-100",children:i.jsx(tn,{className:"w-5 h-5"})})]}),i.jsxs("div",{className:`p-3 rounded-xl border flex items-center gap-3 mb-5 ${d?"bg-white/5 border-white/10":"bg-neutral-50 border-neutral-200"}`,children:[i.jsx("img",{src:r?r.image:bt.cover,alt:w,className:"w-12 h-12 rounded-lg object-cover border border-white/10"}),i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsx("h4",{className:"font-bold text-sm truncate",children:w}),i.jsx("p",{className:"text-xs text-cyan-400 truncate",children:G})]})]}),i.jsxs("div",{className:"space-y-3",children:[i.jsxs("div",{children:[i.jsx("label",{className:"text-[11px] font-mono uppercase tracking-wider opacity-60 block mb-1.5",children:r?"Track Suno Link":"Playlist Suno Link"}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("input",{type:"text",readOnly:!0,value:A,className:`flex-1 px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none ${d?"bg-neutral-900 border-white/10 text-white/90":"bg-neutral-100 border-neutral-300 text-neutral-800"}`}),i.jsxs("button",{onClick:B,className:"px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20",children:[U?i.jsx(lo,{className:"w-4 h-4 text-black"}):i.jsx(oo,{className:"w-4 h-4"}),i.jsx("span",{children:U?"Copied":"Copy"})]})]})]}),r&&i.jsxs("div",{children:[i.jsx("label",{className:"text-[11px] font-mono uppercase tracking-wider opacity-60 block mb-1.5",children:"DomInNATEly Top Hits Playlist Link"}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("input",{type:"text",readOnly:!0,value:bt.url,className:`flex-1 px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none ${d?"bg-neutral-900 border-white/10 text-white/90":"bg-neutral-100 border-neutral-300 text-neutral-800"}`}),i.jsxs("button",{onClick:O,className:`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${d?"bg-white/5 border-white/10 text-white hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[v?i.jsx(lo,{className:"w-4 h-4 text-emerald-400"}):i.jsx(oo,{className:"w-4 h-4"}),i.jsx("span",{children:v?"Copied":"Copy"})]})]})]})]}),typeof navigator<"u"&&"share"in navigator&&i.jsxs("button",{onClick:ae,className:"w-full mt-4 py-2.5 rounded-xl border border-white/15 hover:border-cyan-400/50 flex items-center justify-center gap-2 text-xs font-bold transition-all",children:[i.jsx(Ut,{className:"w-4 h-4 text-cyan-400"}),i.jsx("span",{children:"Open System Share Menu"})]}),i.jsxs("div",{className:"mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs",children:[i.jsxs("a",{href:bt.url,target:"_blank",rel:"noopener noreferrer",className:"text-cyan-400 hover:underline flex items-center gap-1 font-mono text-[11px]",children:[i.jsx("span",{children:"Open Playlist on Suno"}),i.jsx(We,{className:"w-3 h-3"})]}),i.jsx("button",{onClick:N,className:"opacity-60 hover:opacity-100 text-xs",children:"Close"})]})]})})},bf=({isDarkMode:r})=>i.jsxs("div",{id:"social-subscribe-banner",className:`relative overflow-hidden rounded-2xl border p-4 sm:p-5 mb-7 transition-all ${r?"bg-gradient-to-r from-neutral-900/90 via-black to-neutral-900/90 border-cyan-500/20 shadow-xl":"bg-gradient-to-r from-cyan-50/80 via-white to-pink-50/80 border-cyan-200/80 shadow-md"}`,children:[i.jsx("div",{className:"absolute top-0 right-1/4 w-72 h-36 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"}),i.jsx("div",{className:"absolute bottom-0 left-1/4 w-72 h-36 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),i.jsxs("div",{className:"relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4",children:[i.jsxs("div",{className:"flex items-start sm:items-center gap-3",children:[i.jsx("div",{className:`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border shadow-inner ${r?"bg-gradient-to-br from-pink-500/20 to-cyan-500/20 border-white/10 text-cyan-400":"bg-cyan-100 border-cyan-200 text-cyan-600"}`,children:i.jsx(ff,{className:"w-5 h-5 text-red-500 fill-red-500 animate-pulse"})}),i.jsxs("div",{children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1",children:[i.jsx(Ea,{className:"w-3.5 h-3.5"}),"Support the Music"]}),i.jsx("span",{className:`text-[10px] font-mono px-2 py-0.5 rounded-full border ${r?"bg-white/5 border-white/10 text-white/60":"bg-neutral-100 border-neutral-200 text-neutral-600"}`,children:"Official Channels"})]}),i.jsxs("h3",{className:"text-base sm:text-lg font-black tracking-tight leading-snug mt-0.5",children:["Please Like & Subscribe to my"," ",i.jsx("a",{href:"https://www.youtube.com/@DomInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-red-500 hover:underline inline-flex items-center gap-0.5",children:"YouTube"})," ","and"," ",i.jsx("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline inline-flex items-center gap-0.5",children:"TikTok"})," ","channel!"]}),i.jsx("p",{className:`text-xs mt-0.5 ${r?"text-white/65":"text-neutral-600"}`,children:"Stream music, drop a like on videos, follow for upcoming track drops & connect across socials!"})]})]}),i.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[i.jsxs("a",{id:"cta-youtube-subscribe",href:"https://www.youtube.com/@DomInNATEly?sub_confirmation=1",target:"_blank",rel:"noopener noreferrer",className:"group px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-red-600 hover:bg-red-500 text-white flex items-center gap-1.5 shadow-md shadow-red-600/25 transition-transform active:scale-95 shrink-0",title:"Subscribe to DomInNATEly on YouTube",children:[i.jsx(Qy,{className:"w-3.5 h-3.5 fill-current group-hover:rotate-12 transition-transform"}),i.jsx("span",{children:"Subscribe YT"}),i.jsx(We,{className:"w-3 h-3 opacity-70"})]}),i.jsxs("a",{id:"cta-tiktok-follow",href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"group px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white flex items-center gap-1.5 shadow-md shadow-pink-600/25 transition-transform active:scale-95 shrink-0",title:"Follow DomInNATEly on TikTok",children:[i.jsx("span",{className:"text-sm",children:"🎵"}),i.jsx("span",{children:"Follow TikTok"}),i.jsx(We,{className:"w-3 h-3 opacity-70"})]}),i.jsx("div",{className:"flex flex-wrap items-center gap-1.5 pt-1 lg:pt-0",children:pf.map(k=>i.jsxs("a",{id:`social-link-${k.id}`,href:k.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-300 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100 hover:text-cyan-700"}`,title:`${k.label}: ${k.url}`,children:[i.jsx("span",{className:"text-xs",children:k.icon}),i.jsx("span",{className:"font-semibold text-[11px]",children:k.name}),i.jsx(We,{className:"w-2.5 h-2.5 opacity-50"})]},k.id))})]})]})]}),Wg=({isDarkMode:r,currentTrack:k,isPlaying:N,onPlayTrack:d,onTogglePlayPause:U,onTrackChange:z,onSwitchToYouTube:v})=>{const[V,A]=M.useState(""),[w,G]=M.useState("all"),[B,O]=M.useState("index"),[ae,D]=M.useState("grid"),[$,Ee]=M.useState(null),[ze,Ue]=M.useState(null),[ge,Be]=M.useState(null),He=M.useMemo(()=>[{id:"all",label:"All Tracks"},{id:"alt-drill",label:"Alt-Drill & Trap"},{id:"rock",label:"Rock & Alt Pop"},{id:"hip-hop",label:"Rap & Hip-Hop"},{id:"duet",label:"Duets"},{id:"ballad",label:"Ballads & Acoustic"}],[]),ke=M.useMemo(()=>{const L=bt.totalDurationSeconds,X=Math.floor(L/3600),P=Math.floor(L%3600/60);return`${X} hr ${P} min`},[]),Z=M.useMemo(()=>{let L=[...pt];if(V.trim()!==""){const X=V.toLowerCase().trim();L=L.filter(P=>P.title.toLowerCase().includes(X)||P.artist.toLowerCase().includes(X)||P.tags.some(qe=>qe.toLowerCase().includes(X))||P.lyrics.toLowerCase().includes(X))}return w!=="all"&&(L=L.filter(X=>{const P=(X.tags.join(" ")+" "+X.title+" "+X.lyrics).toLowerCase();return w==="alt-drill"?P.includes("drill")||P.includes("trap")||P.includes("dubstep"):w==="rock"?P.includes("rock")||P.includes("pop")||P.includes("punk"):w==="hip-hop"?P.includes("rap")||P.includes("hip-hop")||P.includes("hip hop"):w==="duet"?P.includes("duet")||P.includes("female vocals"):w==="ballad"?P.includes("ballad")||P.includes("acoustic")||P.includes("piano"):!0})),L.sort((X,P)=>B==="title"?X.title.localeCompare(P.title):B==="duration-desc"?P.duration-X.duration:B==="duration-asc"?X.duration-P.duration:X.index-P.index),L},[V,w,B]),pe=()=>{Z.length>0&&d(Z[0])},_e=()=>{if(Z.length>0){const L=Math.floor(Math.random()*Z.length);d(Z[L])}},Re=L=>{N&&U(),Ue(L)};return i.jsxs("div",{className:"w-full flex flex-col",children:[i.jsxs("section",{id:"suno-hero-banner",className:`relative overflow-hidden rounded-3xl border mb-8 p-6 sm:p-8 md:p-10 transition-colors ${r?"bg-gradient-to-br from-neutral-900/90 via-black to-neutral-950 border-white/10 shadow-2xl":"bg-gradient-to-br from-cyan-50/80 via-white to-neutral-100 border-neutral-200 shadow-lg"}`,children:[i.jsx("div",{className:"absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"}),i.jsx("div",{className:"absolute -bottom-24 -left-24 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"}),i.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8",children:[i.jsxs("div",{className:"relative flex-shrink-0 group",children:[i.jsx("div",{className:"w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-neutral-900",children:i.jsx("img",{src:bt.cover,alt:bt.name,className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"})}),i.jsxs("div",{className:"absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-cyan-500 text-black font-mono font-bold text-[10px] tracking-wider uppercase shadow-lg shadow-cyan-500/30 flex items-center gap-1.5 whitespace-nowrap",children:[i.jsx(hf,{className:"w-3 h-3 fill-current"}),i.jsx("span",{children:"Suno Top Hits"})]})]}),i.jsxs("div",{className:"flex-1 text-center md:text-left flex flex-col justify-between",children:[i.jsxs("div",{children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3",children:[i.jsxs("span",{className:"px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-cyan-400/15 text-cyan-400 border border-cyan-400/30 flex items-center gap-1.5",children:[i.jsx(Ea,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Suno Playlist"})]}),i.jsxs("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:[pt.length," Official Tracks"]}),i.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:ke})]}),i.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight",children:bt.name}),i.jsxs("div",{className:"mt-2 flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-xs sm:text-sm font-medium",children:[i.jsx("span",{className:"text-cyan-400 font-bold",children:bt.user_display_name}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"🎵 TikTok: @domInNATEly"}),i.jsx(We,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://www.youtube.com/@DomInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-red-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"▶️ YouTube: @DomInNATEly"}),i.jsx(We,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://nate-mina.github.io/Portfolio-CV/",target:"_blank",rel:"noopener noreferrer",className:"text-cyan-300 hover:underline flex items-center gap-1 font-mono text-xs",title:"About Nate Mina - Portfolio & CV",children:[i.jsx("span",{children:"👤 About Me"}),i.jsx(We,{className:"w-3 h-3"})]})]}),i.jsxs("p",{className:`mt-3 text-sm max-w-2xl leading-relaxed ${r?"text-white/70":"text-neutral-600"}`,children:[bt.description,". Stream the official Suno AI audio collection featuring high-fidelity guitars, dual vocal anthems, hard-hitting trap beats, and psychological lyricism."]})]}),i.jsxs("div",{className:"mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3",children:[i.jsxs("button",{id:"suno-play-all-btn",onClick:pe,className:"px-5 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-400/25 transition-transform active:scale-95",children:[i.jsx(Jt,{className:"w-4 h-4 fill-current"}),i.jsx("span",{children:"Play All"})]}),i.jsxs("button",{id:"suno-shuffle-all-btn",onClick:_e,className:`px-4 py-2.5 rounded-full border text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(Ai,{className:"w-4 h-4 text-cyan-400"}),i.jsx("span",{children:"Shuffle"})]}),i.jsxs("a",{id:"suno-open-official-btn",href:bt.url,target:"_blank",rel:"noopener noreferrer",className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[i.jsx("span",{children:"Open on Suno"}),i.jsx(We,{className:"w-3.5 h-3.5 opacity-70"})]}),v&&i.jsxs("button",{id:"switch-to-youtube-hero-btn",onClick:v,className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-red-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-red-700 hover:bg-neutral-200"}`,children:[i.jsx(ul,{className:"w-4 h-4 text-red-500"}),i.jsxs("span",{children:["Switch to YouTube Gallery (",Nt.length,")"]})]}),i.jsx("button",{onClick:()=>Be(null),className:`p-2.5 rounded-full border transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,title:"Share Playlist",children:i.jsx(Ut,{className:"w-4 h-4"})})]})]})]})]}),i.jsx(bf,{isDarkMode:r}),i.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6",children:[i.jsxs("div",{className:"relative flex-1 max-w-md",children:[i.jsx(gf,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50"}),i.jsx("input",{id:"suno-search-input",type:"text",placeholder:"Search Suno tracks, lyrics, styles...",value:V,onChange:L=>A(L.target.value),className:`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-colors ${r?"bg-neutral-900 border-white/10 text-white placeholder-white/40 focus:border-cyan-400/60":"bg-white border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-cyan-500"}`})]}),i.jsxs("div",{className:"flex items-center justify-between sm:justify-end gap-3",children:[i.jsxs("select",{id:"suno-sort-select",value:B,onChange:L=>O(L.target.value),className:`px-3 py-2 rounded-xl text-xs font-semibold border focus:outline-none cursor-pointer ${r?"bg-neutral-900 border-white/10 text-white":"bg-white border-neutral-300 text-neutral-800"}`,children:[i.jsxs("option",{value:"index",children:["Tracklist Order (#1 - #",pt.length,")"]}),i.jsx("option",{value:"title",children:"Title (A to Z)"}),i.jsx("option",{value:"duration-desc",children:"Duration (Longest first)"}),i.jsx("option",{value:"duration-asc",children:"Duration (Shortest first)"})]}),i.jsxs("div",{className:`flex items-center p-1 rounded-xl border ${r?"border-white/10 bg-white/5":"border-neutral-300 bg-neutral-100"}`,children:[i.jsxs("button",{id:"suno-view-grid",onClick:()=>D("grid"),className:`p-1.5 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${ae==="grid"?"bg-cyan-500 text-black shadow-sm":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"Grid View",children:[i.jsx(mf,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"Grid"})]}),i.jsxs("button",{id:"suno-view-list",onClick:()=>D("list"),className:`p-1.5 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${ae==="list"?"bg-cyan-500 text-black shadow-sm":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"List View",children:[i.jsx(yf,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"List"})]})]})]})]}),i.jsxs("div",{className:"flex items-center gap-2 overflow-x-auto pb-3 mb-6 custom-scrollbar",children:[He.map(L=>i.jsx("button",{id:`suno-filter-tag-${L.id}`,onClick:()=>G(L.id),className:`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${w===L.id?"bg-cyan-500 text-black border-cyan-400 font-bold shadow-md shadow-cyan-500/20":r?"bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white":"bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100"}`,children:L.label},L.id)),i.jsxs("span",{className:"text-[11px] font-mono opacity-50 ml-auto whitespace-nowrap",children:["Showing ",Z.length," of ",pt.length," tracks"]})]}),Z.length>0?ae==="grid"?i.jsx("div",{id:"suno-tracks-grid",className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",children:Z.map(L=>i.jsx(Rg,{track:L,isPlaying:N,isCurrentTrack:(k==null?void 0:k.id)===L.id,onPlay:X=>d(X),onOpenLyrics:X=>Ee(X),onOpenEmbed:Re,onOpenShare:X=>Be(X),isDarkMode:r},`${L.id}-${L.index}`))}):i.jsxs("div",{id:"suno-tracks-list",className:"flex flex-col gap-2.5",children:[i.jsxs("div",{className:`grid grid-cols-12 text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 ${r?"text-white/40":"text-neutral-500"}`,children:[i.jsx("div",{className:"col-span-1 text-center",children:"#"}),i.jsx("div",{className:"col-span-8 sm:col-span-9",children:"Track Name"}),i.jsx("div",{className:"col-span-3 sm:col-span-2 text-right",children:"Duration"})]}),Z.map(L=>{const X=(k==null?void 0:k.id)===L.id;return i.jsxs("div",{id:`suno-list-item-${L.id}`,onClick:()=>d(L),className:`group p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${X?r?"bg-cyan-950/40 border-cyan-500/40 text-cyan-300":"bg-cyan-50 border-cyan-300 text-cyan-900":r?"bg-neutral-900/50 border-white/5 hover:border-white/15 hover:bg-neutral-900":"bg-white border-neutral-200 hover:border-neutral-300 shadow-sm"}`,children:[i.jsxs("div",{className:"grid grid-cols-12 items-center flex-1 min-w-0",children:[i.jsx("div",{className:"col-span-1 flex items-center justify-center font-mono text-xs opacity-60",children:X&&N?i.jsx("div",{className:"w-3 h-3 rounded-full bg-cyan-400 animate-ping"}):i.jsx("span",{children:L.index})}),i.jsxs("div",{className:"col-span-8 sm:col-span-9 flex items-center gap-3 min-w-0 pr-3",children:[i.jsxs("div",{className:"relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-900",children:[i.jsx("img",{src:L.image,alt:L.title,className:"w-full h-full object-cover"}),i.jsx("div",{className:"absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity",children:i.jsx(Jt,{className:"w-3.5 h-3.5 fill-white text-white"})})]}),i.jsx("div",{className:"min-w-0",children:i.jsx("h4",{className:`font-bold text-xs sm:text-sm truncate transition-colors ${X?"text-cyan-400":"group-hover:text-cyan-400"}`,children:L.title})})]}),i.jsx("div",{className:"col-span-3 sm:col-span-2 text-right font-mono text-xs opacity-75",children:L.durationFormatted})]}),i.jsxs("div",{className:"flex items-center gap-1.5 ml-2",children:[i.jsx("button",{onClick:P=>{P.stopPropagation(),Ee(L)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Lyrics",children:i.jsx(en,{className:"w-3.5 h-3.5"})}),i.jsx("button",{onClick:P=>{P.stopPropagation(),Re(L)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Watch Video",children:i.jsx(Ni,{className:"w-3.5 h-3.5"})}),i.jsx("button",{onClick:P=>{P.stopPropagation(),Be(L)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Share",children:i.jsx(Ut,{className:"w-3.5 h-3.5"})})]})]},`${L.id}-${L.index}`)})]}):i.jsxs("div",{className:"py-20 text-center rounded-2xl border border-dashed border-white/15 my-6",children:[i.jsx(Xr,{className:"w-10 h-10 mx-auto text-cyan-400/50 mb-3"}),i.jsxs("p",{className:"font-bold text-base",children:['No tracks found matching "',V,'"']}),i.jsx("p",{className:"text-xs opacity-60 mt-1",children:'Try clearing your search query or selecting "All Tracks"'}),i.jsx("button",{onClick:()=>{A(""),G("all")},className:"mt-4 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold",children:"Reset Filters"})]}),i.jsx(qg,{track:$,onClose:()=>Ee(null),isDarkMode:r,onPlayTrack:L=>d(L),isPlaying:N,isCurrentTrack:(k==null?void 0:k.id)===($==null?void 0:$.id)}),i.jsx(Lg,{track:ze,onClose:()=>Ue(null),isDarkMode:r}),i.jsx(Gg,{track:ge,isOpen:!!(ge||ge===null&&!1),onClose:()=>Be(null),isDarkMode:r})]})},Fg=({track:r,isPlaying:k,onPlay:N,onPause:d,onEnded:U,isDarkMode:z,volume:v=80,isMuted:V=!1,size:A="sm",onTimeUpdate:w,seekTarget:G,onSeekHandled:B})=>{const O=!!("isSuno"in r?r.isSuno:r.audioUrl||r.videoUrl),ae=M.useRef(null),D=M.useRef(null),$=M.useRef(!1),Ee=M.useRef(null),ze=M.useRef(!1),Ue=M.useRef(null),ge=M.useRef(k);ge.current=k;const Be=M.useRef(r.id);Be.current=r.id;const He=M.useRef(r);He.current=r;const ke=M.useRef(v);ke.current=v;const Z=M.useRef(V);Z.current=V;const pe=M.useRef(N);pe.current=N;const _e=M.useRef(d);_e.current=d;const Re=M.useRef(U);Re.current=U;const L=M.useRef(w);L.current=w;const X=(x,C)=>{if(!D.current||!$.current){ze.current=C,Ee.current=x;return}try{if(Ue.current!==x){Ue.current=x,C?typeof D.current.loadVideoById=="function"&&D.current.loadVideoById(x):typeof D.current.cueVideoById=="function"&&D.current.cueVideoById(x);return}const ne=typeof D.current.getPlayerState=="function"?D.current.getPlayerState():-1;C?ne!==1&&typeof D.current.playVideo=="function"&&D.current.playVideo():ne===1&&typeof D.current.pauseVideo=="function"&&D.current.pauseVideo()}catch(R){console.warn("Error syncing YouTube playback:",R)}};M.useEffect(()=>{if(O)return;let x=0,C=null;const R=()=>{if(!window.YT||!window.YT.Player){x++<60&&(C=setTimeout(R,100));return}const ne=ae.current;if(!ne)return;ne.innerHTML="";const ie=document.createElement("div");ie.id="yt-showcase-player-slot",ie.style.width="100%",ie.style.height="100%",ne.appendChild(ie);const f=typeof window<"u"&&window.location.origin&&window.location.origin!=="null"?window.location.origin:void 0;try{D.current=new window.YT.Player(ie,{height:"100%",width:"100%",videoId:r.id,playerVars:{autoplay:ge.current?1:0,controls:1,rel:0,modestbranding:1,playsinline:1,enablejsapi:1,...f?{origin:f}:{}},events:{onReady:j=>{$.current=!0;try{Z.current?j.target.mute():(j.target.unMute(),j.target.setVolume(ke.current));const p=Ee.current||Be.current,_=Be.current;Ee.current=null,Ue.current=p,ge.current||ze.current?(ze.current=!1,p!==_&&typeof j.target.loadVideoById=="function"?j.target.loadVideoById(p):typeof j.target.playVideo=="function"&&j.target.playVideo()):p!==_&&typeof j.target.cueVideoById=="function"&&j.target.cueVideoById(p)}catch(p){console.warn("onReady setup notice:",p)}},onStateChange:j=>{var p,_,Q;if(j.data===1){if(pe.current(He.current),typeof((p=j.target)==null?void 0:p.getDuration)=="function"){const le=j.target.getDuration(),se=j.target.getCurrentTime?j.target.getCurrentTime():0;le&&le>0&&((_=L.current)==null||_.call(L,se,le))}}else j.data===2?_e.current():j.data===0&&((Q=Re.current)==null||Q.call(Re))},onError:j=>{console.warn("YouTube player showcase event notice:",j)}}})}catch(j){console.warn("Error setting up YouTube showcase player:",j)}};if(window.YT&&window.YT.Player)R();else{const ne=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{ne&&ne(),R()},R()}return()=>{if(C&&clearTimeout(C),D.current&&typeof D.current.destroy=="function")try{D.current.destroy()}catch{}D.current=null,$.current=!1,Ue.current=null}},[O]),M.useEffect(()=>{O||X(r.id,k)},[r.id,k,O]),M.useEffect(()=>{if(!O&&D.current&&$.current)try{V&&typeof D.current.mute=="function"?D.current.mute():!V&&typeof D.current.unMute=="function"&&(D.current.unMute(),typeof D.current.setVolume=="function"&&D.current.setVolume(v))}catch{}},[v,V,O]),M.useEffect(()=>{if(O)return;let x=null;return k&&(x=setInterval(()=>{var C;if(D.current&&$.current&&typeof D.current.getCurrentTime=="function")try{const R=D.current.getCurrentTime(),ne=typeof D.current.getDuration=="function"?D.current.getDuration():0;R!==void 0&&!isNaN(R)&&((C=L.current)==null||C.call(L,R,ne||0))}catch{}},250)),()=>{x&&clearInterval(x)}},[O,k]),M.useEffect(()=>{if(G!=null){if(O)B==null||B();else if(D.current&&$.current&&typeof D.current.seekTo=="function")try{D.current.seekTo(G,!0),B==null||B()}catch{}}},[G,O,B]);const P="embedUrl"in r&&r.embedUrl?r.embedUrl:`https://suno.com/embed/${r.id}`,qe=`${P}${k?(P.includes("?")?"&":"?")+"autoplay=1":""}`,Le=A==="sm"?"max-w-[270px]":A==="md"?"max-w-[320px]":"max-w-[370px]";return i.jsx("div",{className:`relative w-full ${O?`aspect-[9/16] ${Le} mx-auto`:"aspect-video"} rounded-2xl overflow-hidden border border-white/20 bg-black shadow-2xl group transition-all duration-300`,children:O?i.jsxs("div",{className:"relative w-full h-full bg-neutral-950 flex items-center justify-center",children:[i.jsx("iframe",{src:encodeURI(qe),title:`Suno Player - ${r.title}`,className:"w-full h-full border-0 bg-neutral-950",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`suno-embed-${r.id}-${k?"play":"idle"}`),i.jsxs("div",{className:"absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 font-bold pointer-events-none flex items-center gap-1 z-10",children:[i.jsx(Ea,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"Suno Player"})]})]}):i.jsxs("div",{className:"relative w-full h-full bg-black",children:[i.jsx("div",{ref:ae,className:"w-full h-full absolute inset-0 bg-black"}),i.jsxs("div",{className:"absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 font-bold pointer-events-none flex items-center gap-1 z-10",children:[i.jsx(Ni,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"HD Music Video"})]})]})})},Kg=({isDarkMode:r})=>i.jsx("footer",{id:"site-social-footer",className:`mt-16 pt-10 pb-8 border-t transition-colors ${r?"border-white/10 bg-black/40":"border-neutral-200 bg-neutral-100/60"}`,children:i.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[i.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-6",children:[i.jsxs("div",{className:"text-center md:text-left",children:[i.jsxs("div",{className:"flex items-center justify-center md:justify-start gap-2 mb-1.5",children:[i.jsx("span",{className:"font-black text-lg tracking-wider",children:"DomInNATEly"}),i.jsx("span",{className:"text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full font-bold bg-cyan-400/10 text-cyan-400 border border-cyan-400/20",children:"Official Artist Hub"})]}),i.jsx("p",{className:`text-xs max-w-md ${r?"text-white/60":"text-neutral-600"}`,children:"Please like and subscribe to my YouTube and TikTok channels to support the music and stay updated on every new release!"})]}),i.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2.5",children:[i.jsxs("a",{id:"footer-youtube-link",href:"https://www.youtube.com/@DomInNATEly?sub_confirmation=1",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-transform active:scale-95 shadow-md shadow-red-600/20",children:[i.jsx(Si,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"YouTube Channel"}),i.jsx(We,{className:"w-3 h-3 opacity-70"})]}),pf.map(k=>i.jsxs("a",{id:`footer-social-${k.id}`,href:k.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-200 hover:text-cyan-600"}`,title:k.label,children:[i.jsx("span",{children:k.icon}),i.jsx("span",{children:k.name}),i.jsx(We,{className:"w-2.5 h-2.5 opacity-50"})]},k.id))]})]}),i.jsxs("div",{className:`mt-8 pt-4 border-t flex flex-col sm:flex-row items-center justify-between text-[11px] gap-2 ${r?"border-white/5 text-white/40":"border-neutral-200 text-neutral-500"}`,children:[i.jsxs("div",{children:["© ",new Date().getFullYear()," DomInNATEly. Built for fans, listeners, and creators."]}),i.jsxs("div",{className:"flex items-center gap-1",children:[i.jsx("span",{children:"Made with passion for high-energy alt-rock & storytelling"}),i.jsx(ff,{className:"w-3 h-3 text-red-500 fill-red-500 inline"})]})]})]})});function Xg(){const[r,k]=M.useState(()=>{var E;if(typeof window<"u")try{const K=(E=window.localStorage)==null?void 0:E.getItem("dominnately_theme");if(K)return K==="dark"}catch{return!0}return!0}),[N,d]=M.useState("youtube"),[U,z]=M.useState(()=>typeof window<"u"?window.innerWidth>=1280:!1);M.useEffect(()=>{const E=()=>{z(window.innerWidth>=1280)};return window.addEventListener("resize",E),()=>window.removeEventListener("resize",E)},[]);const[v,V]=M.useState(Nt[0]||null),[A,w]=M.useState(!1),[G,B]=M.useState("video"),[O,ae]=M.useState(()=>{try{const E=localStorage.getItem("dominately_stage_size");if(E==="sm"||E==="md"||E==="lg")return E}catch{}return"sm"}),D=E=>{ae(E);try{localStorage.setItem("dominately_stage_size",E)}catch{}},[$,Ee]=M.useState(pt[0]||null),[ze,Ue]=M.useState(!1),[ge,Be]=M.useState(""),[He,ke]=M.useState("playlist"),[Z,pe]=M.useState("all"),[_e,Re]=M.useState("grid"),[L,X]=M.useState(null),[P,qe]=M.useState(null),[Le,x]=M.useState(null);M.useEffect(()=>{var E;try{(E=window.localStorage)==null||E.setItem("dominnately_theme",r?"dark":"light")}catch{}r?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[r]);const C=M.useMemo(()=>pt.map(of),[]),R=M.useMemo(()=>v!=null&&v.isSuno&&pt.find(E=>E.id===v.id)||$,[v,$]),[ne,ie]=M.useState(0),[f,j]=M.useState(0),[p,_]=M.useState(null),[Q,le]=M.useState(80),[se,Ge]=M.useState(!1),Ce=(E,K)=>{ie(E),K>0&&j(K)},St=E=>{ie(E),_(E)},oa=(E,K)=>{le(E),Ge(K)},ht=E=>{(v==null?void 0:v.id)===E.id?w(!A):(V(E),w(!0),ie(0),j(E.durationSeconds||0))},ia=E=>{Ee(E);const K=of(E);(v==null?void 0:v.id)===K.id?(w(!A),Ue(!A)):(V(K),w(!0),Ue(!0),ie(0),j(K.durationSeconds||0))},Ye=M.useMemo(()=>{let E=[...Nt];if(ge.trim()!==""){const K=ge.toLowerCase().trim();E=E.filter(te=>te.title.toLowerCase().includes(K)||te.artist.toLowerCase().includes(K)||te.featuredLyrics&&te.featuredLyrics.toLowerCase().includes(K)||te.tags.some(Pt=>Pt.toLowerCase().includes(K))||te.description&&te.description.toLowerCase().includes(K))}return Z!=="all"&&(E=E.filter(K=>K.category===Z)),E.sort((K,te)=>{switch(He){case"playlist":return K.index-te.index;case"newest":return te.index-K.index;case"duration-desc":return te.durationSeconds-K.durationSeconds;case"duration-asc":return K.durationSeconds-te.durationSeconds;case"title-asc":return K.title.localeCompare(te.title);case"title-desc":return te.title.localeCompare(K.title);default:return K.index-te.index}}),E},[ge,Z,He]),$t=M.useMemo(()=>N==="suno"||v!=null&&v.isSuno?C:Ye.length>0?Ye:Nt,[N,v==null?void 0:v.isSuno,C,Ye]),sa=()=>{Ye.length>0&&(V(Ye[0]),w(!0))},an=()=>{if(Ye.length>0){const E=Math.floor(Math.random()*Ye.length);V(Ye[E]),w(!0)}};return i.jsxs("div",{className:`min-h-screen font-outfit transition-colors duration-200 flex flex-col ${r?"bg-[#050505] text-white":"bg-neutral-50 text-neutral-900"}`,children:[i.jsx(zg,{isDarkMode:r,onToggleDarkMode:()=>k(!r),trackCount:N==="suno"?pt.length:Nt.length,onQuickShareAll:()=>X(v||Nt[0])}),i.jsxs("main",{className:"flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-36",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 mb-6",children:[i.jsxs("button",{id:"tab-youtube-gallery",onClick:()=>{d("youtube")},className:`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border shadow-sm ${N==="youtube"?"bg-cyan-500 text-black border-cyan-400 shadow-cyan-500/25 ring-2 ring-cyan-400/40":r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(ul,{className:"w-4 h-4"}),i.jsxs("span",{children:["YouTube Audio Gallery (",Nt.length," Tracks)"]})]}),i.jsxs("button",{id:"tab-suno-playlist",onClick:()=>{d("suno")},className:`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border shadow-sm ${N==="suno"?"bg-cyan-500 text-black border-cyan-400 shadow-cyan-500/25 ring-2 ring-cyan-400/40":r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(Ea,{className:"w-4 h-4 text-cyan-400"}),i.jsxs("span",{children:["Suno AI Playlist (",pt.length," Tracks)"]})]})]}),i.jsxs("div",{className:"xl:grid xl:grid-cols-12 xl:gap-8 items-start",children:[i.jsx("div",{className:O==="sm"?"xl:col-span-8 2xl:col-span-9 transition-all duration-300":O==="md"?"xl:col-span-7 2xl:col-span-8 transition-all duration-300":"xl:col-span-6 transition-all duration-300",children:N==="suno"?i.jsx(Wg,{isDarkMode:r,currentTrack:R,isPlaying:A&&!!(v!=null&&v.isSuno),onPlayTrack:ia,onTogglePlayPause:()=>{w(!A),Ue(!A)},onTrackChange:ia,onSwitchToYouTube:()=>d("youtube")}):i.jsxs(i.Fragment,{children:[i.jsxs("section",{id:"youtube-hero-banner",className:`relative overflow-hidden rounded-3xl border mb-8 p-6 sm:p-8 md:p-10 transition-colors ${r?"bg-gradient-to-br from-neutral-900/90 via-black to-neutral-950 border-white/10 shadow-2xl":"bg-gradient-to-br from-red-50/70 via-white to-neutral-100 border-neutral-200 shadow-lg"}`,children:[i.jsx("div",{className:"absolute -top-24 -right-24 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none"}),i.jsx("div",{className:"absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"}),i.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8",children:[i.jsxs("div",{className:"relative flex-shrink-0 group",children:[i.jsx("div",{className:"w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-neutral-900",children:i.jsx("img",{src:Ta.cover,alt:Ta.name,className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"})}),i.jsxs("div",{className:"absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-red-600 text-white font-mono font-bold text-[10px] tracking-wider uppercase shadow-lg shadow-red-600/30 flex items-center gap-1.5 whitespace-nowrap",children:[i.jsx(hf,{className:"w-3 h-3 fill-current"}),i.jsx("span",{children:"YouTube Top Hits"})]})]}),i.jsxs("div",{className:"flex-1 text-center md:text-left flex flex-col justify-between",children:[i.jsxs("div",{children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3",children:[i.jsxs("span",{className:"px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-red-500/15 text-red-400 border border-red-500/30 flex items-center gap-1.5",children:[i.jsx(ul,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Official YouTube Playlist"})]}),i.jsxs("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:[Nt.length," Recorded Tracks"]}),i.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:Ta.totalDurationFormatted})]}),i.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight",children:Ta.name}),i.jsxs("div",{className:"mt-2 flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-xs sm:text-sm font-medium",children:[i.jsx("span",{className:"text-cyan-400 font-bold",children:Ta.channel}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:Ta.channelUrl,target:"_blank",rel:"noopener noreferrer",className:"text-red-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"▶️ YouTube: @DomInNATEly"}),i.jsx(We,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"🎵 TikTok: @domInNATEly"}),i.jsx(We,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://nate-mina.github.io/Portfolio-CV/",target:"_blank",rel:"noopener noreferrer",className:"text-cyan-300 hover:underline flex items-center gap-1 font-mono text-xs",title:"About Nate Mina - Portfolio & CV",children:[i.jsx("span",{children:"👤 About Me"}),i.jsx(We,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:Ta.playlistUrl,target:"_blank",rel:"noopener noreferrer",className:"text-cyan-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"Open Playlist on YouTube"}),i.jsx(We,{className:"w-3 h-3"})]})]}),i.jsxs("p",{className:`mt-3 text-sm max-w-2xl leading-relaxed ${r?"text-white/70":"text-neutral-600"}`,children:[Ta.description," Full-length studio recordings, explosive remixes, and introspective anthems."]})]}),i.jsxs("div",{className:"mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3",children:[i.jsxs("button",{id:"youtube-hero-play-all-btn",onClick:sa,className:"px-5 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-400/25 transition-transform active:scale-95",children:[i.jsx(Jt,{className:"w-4 h-4 fill-current"}),i.jsxs("span",{children:["Play All (",Nt.length,")"]})]}),i.jsxs("button",{id:"youtube-hero-shuffle-btn",onClick:an,className:`px-4 py-2.5 rounded-full border text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(Ai,{className:"w-4 h-4 text-cyan-400"}),i.jsx("span",{children:"Shuffle"})]}),i.jsxs("a",{id:"youtube-open-official-btn",href:Ta.playlistUrl,target:"_blank",rel:"noopener noreferrer",className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-red-400 hover:border-red-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[i.jsx(ul,{className:"w-4 h-4 text-red-500"}),i.jsx("span",{children:"Open YouTube Playlist"}),i.jsx(We,{className:"w-3.5 h-3.5 opacity-60"})]}),i.jsxs("button",{id:"switch-to-suno-hero-btn",onClick:()=>d("suno"),className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-cyan-700 hover:bg-neutral-200"}`,children:[i.jsx(Ea,{className:"w-4 h-4"}),i.jsxs("span",{children:["Switch to Suno Playlist (",pt.length,")"]})]})]})]})]})]}),i.jsx(bf,{isDarkMode:r}),i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-5",children:[i.jsxs("div",{className:"flex items-center gap-2.5",children:[i.jsxs("button",{id:"play-all-tracks-btn",onClick:sa,className:"px-4 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 transition-all active:scale-95",children:[i.jsx(Jt,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"Play All"})]}),i.jsxs("button",{id:"shuffle-all-tracks-btn",onClick:an,className:`px-3.5 py-2 rounded-full border text-xs sm:text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(Ai,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"Shuffle"})]})]}),i.jsxs("div",{className:`flex items-center gap-1.5 p-1 rounded-full border ${r?"border-white/10 bg-white/5":"border-neutral-300 bg-neutral-100"}`,children:[i.jsxs("button",{id:"view-mode-grid",onClick:()=>Re("grid"),className:`p-1.5 px-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${_e==="grid"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"Grid View","aria-label":"Grid View",children:[i.jsx(mf,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"Grid"})]}),i.jsxs("button",{id:"view-mode-list",onClick:()=>Re("list"),className:`p-1.5 px-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${_e==="list"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"List View","aria-label":"List View",children:[i.jsx(yf,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"List"})]})]})]}),i.jsx(Vg,{searchQuery:ge,onSearchChange:Be,sortField:He,onSortChange:ke,selectedCategory:Z,onCategoryChange:pe,totalResults:Ye.length,totalTracks:Nt.length,isDarkMode:r}),Ye.length>0?_e==="grid"?i.jsx("div",{id:"tracks-grid-container",className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",children:Ye.map(E=>i.jsx(Ug,{track:E,isPlaying:A,isCurrentTrack:(v==null?void 0:v.id)===E.id,onPlay:ht,onOpenShare:K=>X(K),onOpenDetails:K=>qe(K),onOpenLyrics:K=>x(K),isDarkMode:r},`${E.id}-${E.index}`))}):i.jsxs("div",{id:"tracks-list-container",className:"flex flex-col gap-2.5",children:[i.jsxs("div",{className:`grid grid-cols-12 text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 ${r?"text-white/40":"text-neutral-500"}`,children:[i.jsx("div",{className:"col-span-7 sm:col-span-6",children:"Track Info"}),i.jsx("div",{className:"hidden sm:block sm:col-span-3",children:"Category"}),i.jsx("div",{className:"col-span-3 sm:col-span-2",children:"Duration"}),i.jsx("div",{className:"col-span-2 sm:col-span-1 text-right",children:"Share"})]}),Ye.map(E=>{const K=(v==null?void 0:v.id)===E.id;return i.jsx("div",{id:`track-list-item-${E.id}`,onClick:()=>ht(E),className:`group p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${K?r?"bg-white/10 border-cyan-400/80 shadow-lg shadow-cyan-950/30 ring-1 ring-cyan-400/30":"bg-cyan-50/50 border-cyan-400 text-cyan-900 shadow-xs":r?"bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15 text-white":"bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-900 shadow-xs"}`,children:i.jsxs("div",{className:"grid grid-cols-12 w-full items-center gap-2",children:[i.jsxs("div",{className:"col-span-7 sm:col-span-6 flex items-center gap-3 min-w-0",children:[i.jsx("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-purple-700 flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-xs",children:E.index.toString().padStart(2,"0")}),i.jsx("img",{src:E.thumbnail,alt:E.title,className:"w-12 h-8 rounded-lg object-cover border border-white/10 shrink-0 hidden sm:block",referrerPolicy:"no-referrer"}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h4",{className:`font-bold text-xs sm:text-sm truncate transition-colors ${K?"text-cyan-400":"group-hover:text-cyan-400"}`,children:E.title}),i.jsx("p",{className:`text-[11px] truncate ${r?"text-white/50":"text-neutral-500"}`,children:E.artist})]})]}),i.jsx("div",{className:"hidden sm:block sm:col-span-3",children:i.jsx("span",{className:`text-[10px] uppercase font-mono px-2 py-0.5 rounded-full border ${r?"bg-white/5 border-white/10 text-white/60":"bg-neutral-100 border-neutral-300 text-neutral-600"}`,children:E.category})}),i.jsx("div",{className:"col-span-3 sm:col-span-2",children:i.jsx("span",{className:"text-xs font-mono text-cyan-400 font-bold",children:E.duration})}),i.jsxs("div",{className:"col-span-2 sm:col-span-1 flex items-center justify-end gap-1",children:[i.jsx("button",{id:`list-lyrics-btn-${E.id}`,onClick:te=>{te.stopPropagation(),x(E)},className:`p-1.5 rounded-md transition-colors ${r?"text-white/50 hover:text-cyan-400 hover:bg-white/10":"text-neutral-500 hover:text-black hover:bg-neutral-200"}`,title:"View Full Lyrics","aria-label":`View lyrics for ${E.title}`,children:i.jsx(en,{className:"w-3.5 h-3.5"})}),i.jsx("button",{id:`list-share-btn-${E.id}`,onClick:te=>{te.stopPropagation(),X(E)},className:`p-1.5 rounded-md transition-colors ${r?"text-white/50 hover:text-cyan-400 hover:bg-white/10":"text-neutral-500 hover:text-black hover:bg-neutral-200"}`,title:"Share Track","aria-label":`Share ${E.title}`,children:i.jsx(Ut,{className:"w-3.5 h-3.5"})})]})]})},`${E.id}-${E.index}`)})]}):i.jsxs("div",{id:"empty-tracks-state",className:`rounded-2xl border p-12 text-center my-6 backdrop-blur-md ${r?"bg-white/5 border-white/10":"bg-white border-neutral-200"}`,children:[i.jsx(Xr,{className:"w-10 h-10 mx-auto mb-3 text-cyan-400 opacity-80"}),i.jsx("h3",{className:"text-base font-bold",children:"No tracks matched your search"}),i.jsx("p",{className:`text-xs mt-1 max-w-sm mx-auto ${r?"text-white/50":"text-neutral-600"}`,children:'Try clearing your search query or selecting "All Tracks" to view the complete catalog.'}),i.jsx("button",{onClick:()=>{Be(""),pe("all"),ke("playlist")},className:"mt-4 px-4 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-wider transition-all",children:"Reset Filters"})]})]})}),(()=>{const E=v||(N==="suno"?C[0]:Nt[0]);return!E||!U?null:i.jsx("aside",{className:`hidden xl:block ${O==="sm"?"xl:col-span-4 2xl:col-span-3":O==="md"?"xl:col-span-5 2xl:col-span-4":"xl:col-span-6"} sticky top-24 transition-all duration-300 flex justify-end`,children:i.jsxs("div",{id:"immersive-now-playing-stage",className:`w-full rounded-3xl border ${O==="sm"?"p-3.5 sm:p-4 max-w-[320px]":O==="md"?"p-4 sm:p-5 max-w-[400px]":"p-5 sm:p-6 max-w-[490px]"} ml-auto flex flex-col items-center justify-center backdrop-blur-xl transition-all shadow-2xl relative overflow-hidden ${r?"bg-black/60 border-white/10 text-white":"bg-white/95 border-neutral-200 text-neutral-900"}`,children:[i.jsx("div",{className:"absolute -top-10 -right-10 w-48 h-48 bg-cyan-500/15 blur-[60px] rounded-full pointer-events-none animate-pulse"}),i.jsx("div",{className:"absolute -bottom-10 -left-10 w-48 h-48 bg-purple-600/15 blur-[60px] rounded-full pointer-events-none"}),i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 w-full mb-3 z-20",children:[i.jsxs("div",{className:"flex items-center gap-1.5",children:[i.jsx("span",{className:`w-2 h-2 rounded-full ${A?"bg-cyan-400 animate-ping":"bg-white/30"}`}),i.jsx("span",{className:"text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase text-cyan-400",children:A?"Live Stage":"Now Playing"})]}),i.jsxs("div",{className:"flex items-center gap-1.5",children:[i.jsxs("div",{className:"flex items-center bg-black/50 p-0.5 rounded-xl border border-white/10 text-xs",children:[i.jsxs("button",{onClick:()=>B("video"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${G==="video"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"Watch Music Video",children:[i.jsx(Ni,{className:"w-3 h-3"}),i.jsx("span",{className:O==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Video"})]}),i.jsxs("button",{onClick:()=>B("lyrics"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${G==="lyrics"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"View Full Lyrics",children:[i.jsx(en,{className:"w-3 h-3"}),i.jsx("span",{className:O==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Lyrics"})]}),i.jsxs("button",{onClick:()=>B("artwork"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${G==="artwork"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"View Album Art",children:[i.jsx(ul,{className:"w-3 h-3"}),i.jsx("span",{className:O==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Art"})]})]}),i.jsxs("div",{className:"flex items-center bg-black/50 p-0.5 rounded-xl border border-white/10",title:"Adjust player size & right positioning",children:[i.jsx("button",{onClick:()=>D("sm"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${O==="sm"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Compact (Smaller & further right)","aria-label":"Set player size to small",children:"S"}),i.jsx("button",{onClick:()=>D("md"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${O==="md"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Medium player size","aria-label":"Set player size to medium",children:"M"}),i.jsx("button",{onClick:()=>D("lg"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${O==="lg"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Large expanded player size","aria-label":"Set player size to large",children:"L"})]})]})]}),i.jsxs("div",{className:"relative w-full mb-3.5 z-10",children:[i.jsx("div",{className:G==="video"?"block":"hidden",children:i.jsx(Fg,{track:E,isPlaying:A&&(v==null?void 0:v.id)===E.id,onPlay:K=>{(v==null?void 0:v.id)===K.id?w(!0):ht(K)},onPause:()=>w(!1),onEnded:()=>{const K=$t,te=K.findIndex(Pt=>Pt.id===E.id);te!==-1&&te<K.length-1?ht(K[te+1]):K.length>0&&ht(K[0])},isDarkMode:r,size:O,volume:Q,isMuted:se,onTimeUpdate:Ce,seekTarget:p,onSeekHandled:()=>_(null)})}),G==="lyrics"&&i.jsx("div",{className:"w-full p-3.5 rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-md shadow-xl",children:i.jsx($r,{lyrics:Zr(E),title:E.title,artist:E.artist,isDarkMode:r,maxHeight:"max-h-[440px]"})}),G==="artwork"&&i.jsxs("div",{className:"relative w-full aspect-square group",children:[i.jsx("div",{className:"absolute inset-0 bg-cyan-500/20 blur-[50px] rounded-full animate-pulse pointer-events-none"}),i.jsxs("div",{className:"relative z-10 w-full h-full bg-gradient-to-br from-neutral-800 to-black border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center",children:[i.jsx("img",{src:E.thumbnail,alt:E.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),i.jsx("div",{className:"absolute bottom-3 right-3 text-2xl font-black text-white/25 font-mono tracking-widest pointer-events-none drop-shadow-md",children:"D-LY"}),i.jsx("div",{className:"absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center",children:i.jsx("button",{onClick:()=>{(v==null?void 0:v.id)===E.id?w(!A):ht(E)},className:"w-14 h-14 rounded-full bg-cyan-400 text-black flex items-center justify-center shadow-xl hover:scale-105 transition-transform","aria-label":"Toggle playback",children:A&&(v==null?void 0:v.id)===E.id?i.jsx(xn,{className:"w-6 h-6 fill-current"}):i.jsx(Jt,{className:"w-6 h-6 fill-current translate-x-0.5"})})})]})]})]}),i.jsxs("div",{className:"text-center w-full z-10",children:[i.jsx("h2",{className:`${O==="sm"?"text-base font-extrabold":"text-xl font-black"} mb-1 tracking-tight truncate hover:text-cyan-400 transition-colors`,title:E.title,children:E.title}),i.jsxs("p",{className:`text-cyan-400 ${O==="sm"?"text-[10px]":"text-xs"} font-bold tracking-widest uppercase mb-2.5`,children:[A&&(v==null?void 0:v.id)===E.id?"Now Playing":"Selected Track"," • #",E.index.toString().padStart(2,"0")]}),i.jsxs("div",{className:`flex gap-1 justify-center items-end ${O==="sm"?"h-5 mb-3":"h-7 mb-4"}`,children:[i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${A&&(v==null?void 0:v.id)===E.id?"h-[60%] animate-eq-1":"h-[25%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${A&&(v==null?void 0:v.id)===E.id?"h-[90%] animate-eq-2":"h-[40%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${A&&(v==null?void 0:v.id)===E.id?"h-[40%] animate-eq-3":"h-[20%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${A&&(v==null?void 0:v.id)===E.id?"h-[70%] animate-eq-4":"h-[35%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${A&&(v==null?void 0:v.id)===E.id?"h-[30%] animate-eq-2":"h-[15%]"}`})]}),i.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1.5 sm:gap-2",children:[i.jsxs("button",{onClick:()=>x(E),className:`px-3 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black ${O==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all active:scale-95`,title:"View Full Lyrics in Modal",children:[i.jsx(en,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Lyrics"})]}),i.jsxs("button",{onClick:()=>X(E),className:`px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 ${O==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all`,children:[i.jsx(Ut,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Share"})]}),i.jsxs("button",{onClick:()=>qe(E),className:`px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 ${O==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all`,children:[i.jsx(Xr,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"Story"})]})]})]})]})})})()]}),i.jsx(Kg,{isDarkMode:r})]}),i.jsx(Og,{currentTrack:v,playlist:$t,allPlaylists:{youtube:Ye.length>0?Ye:Nt,suno:C},onSwitchPlaylist:E=>{d(E),E==="suno"&&pt.length>0?ia(pt[0]):E==="youtube"&&Nt.length>0&&ht(Nt[0])},currentPlaylistType:v!=null&&v.isSuno?"suno":"youtube",onTrackChange:E=>{if(V(E),w(!0),ie(0),j(E.durationSeconds||0),E.isSuno){const K=pt.find(te=>te.id===E.id);K&&(Ee(K),Ue(!0))}else Ue(!1)},onOpenShare:E=>X(E),onOpenLyrics:E=>x(E),disableInternalPlayback:U,externalCurrentTime:ne,externalDuration:f,onSeekTo:St,onVolumeChange:oa,externalVolume:Q,externalIsMuted:se,isDarkMode:r,isPlaying:A,setIsPlaying:E=>{w(E),v!=null&&v.isSuno&&Ue(E)}}),i.jsx(_g,{track:L,isOpen:!!L,onClose:()=>X(null),isDarkMode:r}),i.jsx(Dg,{track:P,isOpen:!!P,onClose:()=>qe(null),isPlaying:A,isCurrentTrack:(v==null?void 0:v.id)===(P==null?void 0:P.id),onPlay:ht,onOpenShare:E=>X(E),isDarkMode:r}),i.jsx(Hg,{track:Le,isOpen:!!Le,onClose:()=>x(null),isDarkMode:r,isPlaying:A,isCurrentTrack:(v==null?void 0:v.id)===(Le==null?void 0:Le.id),onPlay:ht,onOpenShare:E=>X(E)})]})}typeof window<"u"&&(window.addEventListener("error",r=>{if(!r.message||r.message==="Script error."||r.filename&&(r.filename.includes("youtube.com")||r.filename.includes("suno.ai")))return r.preventDefault(),!0}),window.addEventListener("unhandledrejection",r=>{var k,N;if(r.reason){const d=((k=r.reason)==null?void 0:k.name)||"",U=String(((N=r.reason)==null?void 0:N.message)||r.reason||"");if(d==="AbortError"||d==="NotAllowedError"||U.includes("play()")||U.includes("interact")){r.preventDefault();return}}r.reason||r.preventDefault()}));Dy.createRoot(document.getElementById("root")).render(i.jsx(M.StrictMode,{children:i.jsx(Xg,{})}));
