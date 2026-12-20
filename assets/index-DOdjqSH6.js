(function(){const h=document.createElement("link").relList;if(h&&h.supports&&h.supports("modulepreload"))return;for(const k of document.querySelectorAll('link[rel="modulepreload"]'))d(k);new MutationObserver(k=>{for(const N of k)if(N.type==="childList")for(const Y of N.addedNodes)Y.tagName==="LINK"&&Y.rel==="modulepreload"&&d(Y)}).observe(document,{childList:!0,subtree:!0});function c(k){const N={};return k.integrity&&(N.integrity=k.integrity),k.referrerPolicy&&(N.referrerPolicy=k.referrerPolicy),k.crossOrigin==="use-credentials"?N.credentials="include":k.crossOrigin==="anonymous"?N.credentials="omit":N.credentials="same-origin",N}function d(k){if(k.ep)return;k.ep=!0;const N=c(k);fetch(k.href,N)}})();var su={exports:{}},Ni={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fm;function up(){if(fm)return Ni;fm=1;var s=Symbol.for("react.transitional.element"),h=Symbol.for("react.fragment");function c(d,k,N){var Y=null;if(N!==void 0&&(Y=""+N),k.key!==void 0&&(Y=""+k.key),"key"in k){N={};for(var C in k)C!=="key"&&(N[C]=k[C])}else N=k;return k=N.ref,{$$typeof:s,type:d,key:Y,ref:k!==void 0?k:null,props:N}}return Ni.Fragment=h,Ni.jsx=c,Ni.jsxs=c,Ni}var ym;function dp(){return ym||(ym=1,su.exports=up()),su.exports}var o=dp(),ru={exports:{}},ge={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pm;function cp(){if(pm)return ge;pm=1;var s=Symbol.for("react.transitional.element"),h=Symbol.for("react.portal"),c=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),N=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),M=Symbol.for("react.activity"),_=Symbol.iterator;function L(m){return m===null||typeof m!="object"?null:(m=_&&m[_]||m["@@iterator"],typeof m=="function"?m:null)}var q={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},P=Object.assign,K={};function G(m,A,U){this.props=m,this.context=A,this.refs=K,this.updater=U||q}G.prototype.isReactComponent={},G.prototype.setState=function(m,A){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,A,"setState")},G.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function he(){}he.prototype=G.prototype;function $(m,A,U){this.props=m,this.context=A,this.refs=K,this.updater=U||q}var J=$.prototype=new he;J.constructor=$,P(J,G.prototype),J.isPureReactComponent=!0;var le=Array.isArray;function Ie(){}var ae={H:null,A:null,T:null,S:null},Me=Object.prototype.hasOwnProperty;function be(m,A,U){var Z=U.ref;return{$$typeof:s,type:m,key:A,ref:Z!==void 0?Z:null,props:U}}function pe(m,A){return be(m.type,A,m.props)}function Ue(m){return typeof m=="object"&&m!==null&&m.$$typeof===s}function x(m){var A={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(U){return A[U]})}var re=/\/+/g;function se(m,A){return typeof m=="object"&&m!==null&&m.key!=null?x(""+m.key):A.toString(36)}function Ee(m){switch(m.status){case"fulfilled":return m.value;case"rejected":throw m.reason;default:switch(typeof m.status=="string"?m.then(Ie,Ie):(m.status="pending",m.then(function(A){m.status==="pending"&&(m.status="fulfilled",m.value=A)},function(A){m.status==="pending"&&(m.status="rejected",m.reason=A)})),m.status){case"fulfilled":return m.value;case"rejected":throw m.reason}}throw m}function T(m,A,U,Z,ee){var ie=typeof m;(ie==="undefined"||ie==="boolean")&&(m=null);var ce=!1;if(m===null)ce=!0;else switch(ie){case"bigint":case"string":case"number":ce=!0;break;case"object":switch(m.$$typeof){case s:case h:ce=!0;break;case R:return ce=m._init,T(ce(m._payload),A,U,Z,ee)}}if(ce)return ee=ee(m),ce=Z===""?"."+se(m,0):Z,le(ee)?(U="",ce!=null&&(U=ce.replace(re,"$&/")+"/"),T(ee,A,U,"",function(Yt){return Yt})):ee!=null&&(Ue(ee)&&(ee=pe(ee,U+(ee.key==null||m&&m.key===ee.key?"":(""+ee.key).replace(re,"$&/")+"/")+ce)),A.push(ee)),1;ce=0;var ke=Z===""?".":Z+":";if(le(m))for(var je=0;je<m.length;je++)Z=m[je],ie=ke+se(Z,je),ce+=T(Z,A,U,ie,ee);else if(je=L(m),typeof je=="function")for(m=je.call(m),je=0;!(Z=m.next()).done;)Z=Z.value,ie=ke+se(Z,je++),ce+=T(Z,A,U,ie,ee);else if(ie==="object"){if(typeof m.then=="function")return T(Ee(m),A,U,Z,ee);throw A=String(m),Error("Objects are not valid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":A)+"). If you meant to render a collection of children, use an array instead.")}return ce}function O(m,A,U){if(m==null)return m;var Z=[],ee=0;return T(m,Z,"","",function(ie){return A.call(U,ie,ee++)}),Z}function te(m){if(m._status===-1){var A=m._result;A=A(),A.then(function(U){(m._status===0||m._status===-1)&&(m._status=1,m._result=U)},function(U){(m._status===0||m._status===-1)&&(m._status=2,m._result=U)}),m._status===-1&&(m._status=0,m._result=A)}if(m._status===1)return m._result.default;throw m._result}var fe=typeof reportError=="function"?reportError:function(m){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var A=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof m=="object"&&m!==null&&typeof m.message=="string"?String(m.message):String(m),error:m});if(!window.dispatchEvent(A))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",m);return}console.error(m)},de={map:O,forEach:function(m,A,U){O(m,function(){A.apply(this,arguments)},U)},count:function(m){var A=0;return O(m,function(){A++}),A},toArray:function(m){return O(m,function(A){return A})||[]},only:function(m){if(!Ue(m))throw Error("React.Children.only expected to receive a single React element child.");return m}};return ge.Activity=M,ge.Children=de,ge.Component=G,ge.Fragment=c,ge.Profiler=k,ge.PureComponent=$,ge.StrictMode=d,ge.Suspense=w,ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ae,ge.__COMPILER_RUNTIME={__proto__:null,c:function(m){return ae.H.useMemoCache(m)}},ge.cache=function(m){return function(){return m.apply(null,arguments)}},ge.cacheSignal=function(){return null},ge.cloneElement=function(m,A,U){if(m==null)throw Error("The argument must be a React element, but you passed "+m+".");var Z=P({},m.props),ee=m.key;if(A!=null)for(ie in A.key!==void 0&&(ee=""+A.key),A)!Me.call(A,ie)||ie==="key"||ie==="__self"||ie==="__source"||ie==="ref"&&A.ref===void 0||(Z[ie]=A[ie]);var ie=arguments.length-2;if(ie===1)Z.children=U;else if(1<ie){for(var ce=Array(ie),ke=0;ke<ie;ke++)ce[ke]=arguments[ke+2];Z.children=ce}return be(m.type,ee,Z)},ge.createContext=function(m){return m={$$typeof:Y,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null},m.Provider=m,m.Consumer={$$typeof:N,_context:m},m},ge.createElement=function(m,A,U){var Z,ee={},ie=null;if(A!=null)for(Z in A.key!==void 0&&(ie=""+A.key),A)Me.call(A,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(ee[Z]=A[Z]);var ce=arguments.length-2;if(ce===1)ee.children=U;else if(1<ce){for(var ke=Array(ce),je=0;je<ce;je++)ke[je]=arguments[je+2];ee.children=ke}if(m&&m.defaultProps)for(Z in ce=m.defaultProps,ce)ee[Z]===void 0&&(ee[Z]=ce[Z]);return be(m,ie,ee)},ge.createRef=function(){return{current:null}},ge.forwardRef=function(m){return{$$typeof:C,render:m}},ge.isValidElement=Ue,ge.lazy=function(m){return{$$typeof:R,_payload:{_status:-1,_result:m},_init:te}},ge.memo=function(m,A){return{$$typeof:f,type:m,compare:A===void 0?null:A}},ge.startTransition=function(m){var A=ae.T,U={};ae.T=U;try{var Z=m(),ee=ae.S;ee!==null&&ee(U,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(Ie,fe)}catch(ie){fe(ie)}finally{A!==null&&U.types!==null&&(A.types=U.types),ae.T=A}},ge.unstable_useCacheRefresh=function(){return ae.H.useCacheRefresh()},ge.use=function(m){return ae.H.use(m)},ge.useActionState=function(m,A,U){return ae.H.useActionState(m,A,U)},ge.useCallback=function(m,A){return ae.H.useCallback(m,A)},ge.useContext=function(m){return ae.H.useContext(m)},ge.useDebugValue=function(){},ge.useDeferredValue=function(m,A){return ae.H.useDeferredValue(m,A)},ge.useEffect=function(m,A){return ae.H.useEffect(m,A)},ge.useEffectEvent=function(m){return ae.H.useEffectEvent(m)},ge.useId=function(){return ae.H.useId()},ge.useImperativeHandle=function(m,A,U){return ae.H.useImperativeHandle(m,A,U)},ge.useInsertionEffect=function(m,A){return ae.H.useInsertionEffect(m,A)},ge.useLayoutEffect=function(m,A){return ae.H.useLayoutEffect(m,A)},ge.useMemo=function(m,A){return ae.H.useMemo(m,A)},ge.useOptimistic=function(m,A){return ae.H.useOptimistic(m,A)},ge.useReducer=function(m,A,U){return ae.H.useReducer(m,A,U)},ge.useRef=function(m){return ae.H.useRef(m)},ge.useState=function(m){return ae.H.useState(m)},ge.useSyncExternalStore=function(m,A,U){return ae.H.useSyncExternalStore(m,A,U)},ge.useTransition=function(){return ae.H.useTransition()},ge.version="19.2.8",ge}var gm;function bu(){return gm||(gm=1,ru.exports=cp()),ru.exports}var b=bu(),uu={exports:{}},Ai={},du={exports:{}},cu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bm;function hp(){return bm||(bm=1,(function(s){function h(T,O){var te=T.length;T.push(O);e:for(;0<te;){var fe=te-1>>>1,de=T[fe];if(0<k(de,O))T[fe]=O,T[te]=de,te=fe;else break e}}function c(T){return T.length===0?null:T[0]}function d(T){if(T.length===0)return null;var O=T[0],te=T.pop();if(te!==O){T[0]=te;e:for(var fe=0,de=T.length,m=de>>>1;fe<m;){var A=2*(fe+1)-1,U=T[A],Z=A+1,ee=T[Z];if(0>k(U,te))Z<de&&0>k(ee,U)?(T[fe]=ee,T[Z]=te,fe=Z):(T[fe]=U,T[A]=te,fe=A);else if(Z<de&&0>k(ee,te))T[fe]=ee,T[Z]=te,fe=Z;else break e}}return O}function k(T,O){var te=T.sortIndex-O.sortIndex;return te!==0?te:T.id-O.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var N=performance;s.unstable_now=function(){return N.now()}}else{var Y=Date,C=Y.now();s.unstable_now=function(){return Y.now()-C}}var w=[],f=[],R=1,M=null,_=3,L=!1,q=!1,P=!1,K=!1,G=typeof setTimeout=="function"?setTimeout:null,he=typeof clearTimeout=="function"?clearTimeout:null,$=typeof setImmediate<"u"?setImmediate:null;function J(T){for(var O=c(f);O!==null;){if(O.callback===null)d(f);else if(O.startTime<=T)d(f),O.sortIndex=O.expirationTime,h(w,O);else break;O=c(f)}}function le(T){if(P=!1,J(T),!q)if(c(w)!==null)q=!0,Ie||(Ie=!0,x());else{var O=c(f);O!==null&&Ee(le,O.startTime-T)}}var Ie=!1,ae=-1,Me=5,be=-1;function pe(){return K?!0:!(s.unstable_now()-be<Me)}function Ue(){if(K=!1,Ie){var T=s.unstable_now();be=T;var O=!0;try{e:{q=!1,P&&(P=!1,he(ae),ae=-1),L=!0;var te=_;try{t:{for(J(T),M=c(w);M!==null&&!(M.expirationTime>T&&pe());){var fe=M.callback;if(typeof fe=="function"){M.callback=null,_=M.priorityLevel;var de=fe(M.expirationTime<=T);if(T=s.unstable_now(),typeof de=="function"){M.callback=de,J(T),O=!0;break t}M===c(w)&&d(w),J(T)}else d(w);M=c(w)}if(M!==null)O=!0;else{var m=c(f);m!==null&&Ee(le,m.startTime-T),O=!1}}break e}finally{M=null,_=te,L=!1}O=void 0}}finally{O?x():Ie=!1}}}var x;if(typeof $=="function")x=function(){$(Ue)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,se=re.port2;re.port1.onmessage=Ue,x=function(){se.postMessage(null)}}else x=function(){G(Ue,0)};function Ee(T,O){ae=G(function(){T(s.unstable_now())},O)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(T){T.callback=null},s.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Me=0<T?Math.floor(1e3/T):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_next=function(T){switch(_){case 1:case 2:case 3:var O=3;break;default:O=_}var te=_;_=O;try{return T()}finally{_=te}},s.unstable_requestPaint=function(){K=!0},s.unstable_runWithPriority=function(T,O){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var te=_;_=T;try{return O()}finally{_=te}},s.unstable_scheduleCallback=function(T,O,te){var fe=s.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?fe+te:fe):te=fe,T){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=te+de,T={id:R++,callback:O,priorityLevel:T,startTime:te,expirationTime:de,sortIndex:-1},te>fe?(T.sortIndex=te,h(f,T),c(w)===null&&T===c(f)&&(P?(he(ae),ae=-1):P=!0,Ee(le,te-fe))):(T.sortIndex=de,h(w,T),q||L||(q=!0,Ie||(Ie=!0,x()))),T},s.unstable_shouldYield=pe,s.unstable_wrapCallback=function(T){var O=_;return function(){var te=_;_=O;try{return T.apply(this,arguments)}finally{_=te}}}})(cu)),cu}var wm;function mp(){return wm||(wm=1,du.exports=hp()),du.exports}var hu={exports:{}},St={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vm;function fp(){if(vm)return St;vm=1;var s=bu();function h(w){var f="https://react.dev/errors/"+w;if(1<arguments.length){f+="?args[]="+encodeURIComponent(arguments[1]);for(var R=2;R<arguments.length;R++)f+="&args[]="+encodeURIComponent(arguments[R])}return"Minified React error #"+w+"; visit "+f+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(){}var d={d:{f:c,r:function(){throw Error(h(522))},D:c,C:c,L:c,m:c,X:c,S:c,M:c},p:0,findDOMNode:null},k=Symbol.for("react.portal");function N(w,f,R){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:k,key:M==null?null:""+M,children:w,containerInfo:f,implementation:R}}var Y=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function C(w,f){if(w==="font")return"";if(typeof f=="string")return f==="use-credentials"?f:""}return St.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,St.createPortal=function(w,f){var R=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!f||f.nodeType!==1&&f.nodeType!==9&&f.nodeType!==11)throw Error(h(299));return N(w,f,null,R)},St.flushSync=function(w){var f=Y.T,R=d.p;try{if(Y.T=null,d.p=2,w)return w()}finally{Y.T=f,d.p=R,d.d.f()}},St.preconnect=function(w,f){typeof w=="string"&&(f?(f=f.crossOrigin,f=typeof f=="string"?f==="use-credentials"?f:"":void 0):f=null,d.d.C(w,f))},St.prefetchDNS=function(w){typeof w=="string"&&d.d.D(w)},St.preinit=function(w,f){if(typeof w=="string"&&f&&typeof f.as=="string"){var R=f.as,M=C(R,f.crossOrigin),_=typeof f.integrity=="string"?f.integrity:void 0,L=typeof f.fetchPriority=="string"?f.fetchPriority:void 0;R==="style"?d.d.S(w,typeof f.precedence=="string"?f.precedence:void 0,{crossOrigin:M,integrity:_,fetchPriority:L}):R==="script"&&d.d.X(w,{crossOrigin:M,integrity:_,fetchPriority:L,nonce:typeof f.nonce=="string"?f.nonce:void 0})}},St.preinitModule=function(w,f){if(typeof w=="string")if(typeof f=="object"&&f!==null){if(f.as==null||f.as==="script"){var R=C(f.as,f.crossOrigin);d.d.M(w,{crossOrigin:R,integrity:typeof f.integrity=="string"?f.integrity:void 0,nonce:typeof f.nonce=="string"?f.nonce:void 0})}}else f==null&&d.d.M(w)},St.preload=function(w,f){if(typeof w=="string"&&typeof f=="object"&&f!==null&&typeof f.as=="string"){var R=f.as,M=C(R,f.crossOrigin);d.d.L(w,R,{crossOrigin:M,integrity:typeof f.integrity=="string"?f.integrity:void 0,nonce:typeof f.nonce=="string"?f.nonce:void 0,type:typeof f.type=="string"?f.type:void 0,fetchPriority:typeof f.fetchPriority=="string"?f.fetchPriority:void 0,referrerPolicy:typeof f.referrerPolicy=="string"?f.referrerPolicy:void 0,imageSrcSet:typeof f.imageSrcSet=="string"?f.imageSrcSet:void 0,imageSizes:typeof f.imageSizes=="string"?f.imageSizes:void 0,media:typeof f.media=="string"?f.media:void 0})}},St.preloadModule=function(w,f){if(typeof w=="string")if(f){var R=C(f.as,f.crossOrigin);d.d.m(w,{as:typeof f.as=="string"&&f.as!=="script"?f.as:void 0,crossOrigin:R,integrity:typeof f.integrity=="string"?f.integrity:void 0})}else d.d.m(w)},St.requestFormReset=function(w){d.d.r(w)},St.unstable_batchedUpdates=function(w,f){return w(f)},St.useFormState=function(w,f,R){return Y.H.useFormState(w,f,R)},St.useFormStatus=function(){return Y.H.useHostTransitionStatus()},St.version="19.2.8",St}var xm;function yp(){if(xm)return hu.exports;xm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(h){console.error(h)}}return s(),hu.exports=fp(),hu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var km;function pp(){if(km)return Ai;km=1;var s=mp(),h=bu(),c=yp();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function k(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function N(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function Y(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function C(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function w(e){if(N(e)!==e)throw Error(d(188))}function f(e){var t=e.alternate;if(!t){if(t=N(e),t===null)throw Error(d(188));return t!==e?null:e}for(var a=e,n=t;;){var i=a.return;if(i===null)break;var l=i.alternate;if(l===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===a)return w(i),e;if(l===n)return w(i),t;l=l.sibling}throw Error(d(188))}if(a.return!==n.return)a=i,n=l;else{for(var r=!1,u=i.child;u;){if(u===a){r=!0,a=i,n=l;break}if(u===n){r=!0,n=i,a=l;break}u=u.sibling}if(!r){for(u=l.child;u;){if(u===a){r=!0,a=l,n=i;break}if(u===n){r=!0,n=l,a=i;break}u=u.sibling}if(!r)throw Error(d(189))}}if(a.alternate!==n)throw Error(d(190))}if(a.tag!==3)throw Error(d(188));return a.stateNode.current===a?e:t}function R(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=R(e),t!==null)return t;e=e.sibling}return null}var M=Object.assign,_=Symbol.for("react.element"),L=Symbol.for("react.transitional.element"),q=Symbol.for("react.portal"),P=Symbol.for("react.fragment"),K=Symbol.for("react.strict_mode"),G=Symbol.for("react.profiler"),he=Symbol.for("react.consumer"),$=Symbol.for("react.context"),J=Symbol.for("react.forward_ref"),le=Symbol.for("react.suspense"),Ie=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),Me=Symbol.for("react.lazy"),be=Symbol.for("react.activity"),pe=Symbol.for("react.memo_cache_sentinel"),Ue=Symbol.iterator;function x(e){return e===null||typeof e!="object"?null:(e=Ue&&e[Ue]||e["@@iterator"],typeof e=="function"?e:null)}var re=Symbol.for("react.client.reference");function se(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===re?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case P:return"Fragment";case G:return"Profiler";case K:return"StrictMode";case le:return"Suspense";case Ie:return"SuspenseList";case be:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case q:return"Portal";case $:return e.displayName||"Context";case he:return(e._context.displayName||"Context")+".Consumer";case J:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ae:return t=e.displayName||null,t!==null?t:se(e.type)||"Memo";case Me:t=e._payload,e=e._init;try{return se(e(t))}catch{}}return null}var Ee=Array.isArray,T=h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te={pending:!1,data:null,method:null,action:null},fe=[],de=-1;function m(e){return{current:e}}function A(e){0>de||(e.current=fe[de],fe[de]=null,de--)}function U(e,t){de++,fe[de]=e.current,e.current=t}var Z=m(null),ee=m(null),ie=m(null),ce=m(null);function ke(e,t){switch(U(ie,t),U(ee,e),U(Z,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?_h(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=_h(t),e=Dh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}A(Z),U(Z,e)}function je(){A(Z),A(ee),A(ie)}function Yt(e){e.memoizedState!==null&&U(ce,e);var t=Z.current,a=Dh(t,e.type);t!==a&&(U(ee,e),U(Z,a))}function ze(e){ee.current===e&&(A(Z),A(ee)),ce.current===e&&(A(ce),xi._currentValue=te)}var pt,X;function Le(e){if(pt===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);pt=t&&t[1]||"",X=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+pt+e+X}var at=!1;function Zt(e,t){if(!e||at)return"";at=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var D=function(){throw Error()};if(Object.defineProperty(D.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(D,[])}catch(E){var S=E}Reflect.construct(e,[],D)}else{try{D.call()}catch(E){S=E}e.call(D.prototype)}}else{try{throw Error()}catch(E){S=E}(D=e())&&typeof D.catch=="function"&&D.catch(function(){})}}catch(E){if(E&&S&&typeof E.stack=="string")return[E.stack,S.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),r=l[0],u=l[1];if(r&&u){var y=r.split(`
`),j=u.split(`
`);for(i=n=0;n<y.length&&!y[n].includes("DetermineComponentFrameRoot");)n++;for(;i<j.length&&!j[i].includes("DetermineComponentFrameRoot");)i++;if(n===y.length||i===j.length)for(n=y.length-1,i=j.length-1;1<=n&&0<=i&&y[n]!==j[i];)i--;for(;1<=n&&0<=i;n--,i--)if(y[n]!==j[i]){if(n!==1||i!==1)do if(n--,i--,0>i||y[n]!==j[i]){var B=`
`+y[n].replace(" at new "," at ");return e.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",e.displayName)),B}while(1<=n&&0<=i);break}}}finally{at=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Le(a):""}function Et(e,t){switch(e.tag){case 26:case 27:case 5:return Le(e.type);case 16:return Le("Lazy");case 13:return e.child!==t&&t!==null?Le("Suspense Fallback"):Le("Suspense");case 19:return Le("SuspenseList");case 0:case 15:return Zt(e.type,!1);case 11:return Zt(e.type.render,!1);case 1:return Zt(e.type,!0);case 31:return Le("Activity");default:return""}}function wt(e){try{var t="",a=null;do t+=Et(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Ta=Object.prototype.hasOwnProperty,At=s.unstable_scheduleCallback,ma=s.unstable_cancelCallback,va=s.unstable_shouldYield,xn=s.unstable_requestPaint,Pe=s.unstable_now,Ya=s.unstable_getCurrentPriorityLevel,kn=s.unstable_ImmediatePriority,Ma=s.unstable_UserBlockingPriority,fa=s.unstable_NormalPriority,Pt=s.unstable_LowPriority,_e=s.unstable_IdlePriority,Ct=s.log,Bt=s.unstable_setDisableYieldValue,ft=null,it=null;function tt(e){if(typeof Ct=="function"&&Bt(e),it&&typeof it.setStrictMode=="function")try{it.setStrictMode(ft,e)}catch{}}var He=Math.clz32?Math.clz32:In,Uo=Math.log,zo=Math.LN2;function In(e){return e>>>=0,e===0?32:31-(Uo(e)/zo|0)|0}var xa=256,ka=262144,Xe=4194304;function rt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ut(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var i=0,l=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var u=n&134217727;return u!==0?(n=u&~l,n!==0?i=rt(n):(r&=u,r!==0?i=rt(r):a||(a=u&~e,a!==0&&(i=rt(a))))):(u=n&~l,u!==0?i=rt(u):r!==0?i=rt(r):a||(a=n&~e,a!==0&&(i=rt(a)))),i===0?0:t!==0&&t!==i&&(t&l)===0&&(l=i&-i,a=t&-t,l>=a||l===32&&(a&4194048)!==0)?t:i}function Ia(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ut(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ya(){var e=Xe;return Xe<<=1,(Xe&62914560)===0&&(Xe=4194304),e}function Ea(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Ca(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Gn(e,t,a,n,i,l){var r=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var u=e.entanglements,y=e.expirationTimes,j=e.hiddenUpdates;for(a=r&~a;0<a;){var B=31-He(a),D=1<<B;u[B]=0,y[B]=-1;var S=j[B];if(S!==null)for(j[B]=null,B=0;B<S.length;B++){var E=S[B];E!==null&&(E.lane&=-536870913)}a&=~D}n!==0&&Kn(e,n,0),l!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=l&~(r&~t))}function Kn(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-He(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function W(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-He(a),i=1<<n;i&t|e[n]&t&&(e[n]|=t),a&=~i}}function Q(e,t){var a=t&-t;return a=(a&42)!==0?1:H(a),(a&(e.suspendedLanes|t))!==0?0:a}function H(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function De(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ht(){var e=O.p;return e!==0?e:(e=window.event,e===void 0?32:sm(e.type))}function p(e,t){var a=O.p;try{return O.p=e,t()}finally{O.p=a}}var z=Math.random().toString(36).slice(2),F="__reactFiber$"+z,ye="__reactProps$"+z,Ke="__reactContainer$"+z,ea="__reactEvents$"+z,Iu="__reactListeners$"+z,Zm="__reactHandles$"+z,ju="__reactResources$"+z,Vo="__reactMarker$"+z;function Pl(e){delete e[F],delete e[ye],delete e[ea],delete e[Iu],delete e[Zm]}function $n(e){var t=e[F];if(t)return t;for(var a=e.parentNode;a;){if(t=a[Ke]||a[F]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Fh(e);e!==null;){if(a=e[F])return a;e=Fh(e)}return t}e=a,a=e.parentNode}return null}function Xn(e){if(e=e[F]||e[Ke]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function _o(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function Qn(e){var t=e[ju];return t||(t=e[ju]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function gt(e){e[Vo]=!0}var Nu=new Set,Au={};function jn(e,t){Jn(e,t),Jn(e+"Capture",t)}function Jn(e,t){for(Au[e]=t,e=0;e<t.length;e++)Nu.add(t[e])}var Pm=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Su={},Tu={};function ef(e){return Ta.call(Tu,e)?!0:Ta.call(Su,e)?!1:Pm.test(e)?Tu[e]=!0:(Su[e]=!0,!1)}function Ci(e,t,a){if(ef(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Bi(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Ba(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}function ta(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Yu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function tf(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,l.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function es(e){if(!e._valueTracker){var t=Yu(e)?"checked":"value";e._valueTracker=tf(e,t,""+e[t])}}function Mu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Yu(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function Ui(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var af=/[\n"\\]/g;function aa(e){return e.replace(af,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function ts(e,t,a,n,i,l,r,u){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ta(t)):e.value!==""+ta(t)&&(e.value=""+ta(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?as(e,r,ta(t)):a!=null?as(e,r,ta(a)):n!=null&&e.removeAttribute("value"),i==null&&l!=null&&(e.defaultChecked=!!l),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.name=""+ta(u):e.removeAttribute("name")}function Eu(e,t,a,n,i,l,r,u){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||a!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){es(e);return}a=a!=null?""+ta(a):"",t=t!=null?""+ta(t):a,u||t===e.value||(e.value=t),e.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=u?e.checked:!!n,e.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),es(e)}function as(e,t,a){t==="number"&&Ui(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Zn(e,t,a,n){if(e=e.options,t){t={};for(var i=0;i<a.length;i++)t["$"+a[i]]=!0;for(a=0;a<e.length;a++)i=t.hasOwnProperty("$"+e[a].value),e[a].selected!==i&&(e[a].selected=i),i&&n&&(e[a].defaultSelected=!0)}else{for(a=""+ta(a),t=null,i=0;i<e.length;i++){if(e[i].value===a){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Cu(e,t,a){if(t!=null&&(t=""+ta(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+ta(a):""}function Bu(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(d(92));if(Ee(n)){if(1<n.length)throw Error(d(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=ta(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),es(e)}function Pn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var nf=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Uu(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||nf.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function zu(e,t,a){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var i in t)n=t[i],t.hasOwnProperty(i)&&a[i]!==n&&Uu(e,i,n)}else for(var l in t)t.hasOwnProperty(l)&&Uu(e,l,t[l])}function ns(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var of=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lf=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zi(e){return lf.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ua(){}var os=null;function is(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var eo=null,to=null;function Vu(e){var t=Xn(e);if(t&&(e=t.stateNode)){var a=e[ye]||null;e:switch(e=t.stateNode,t.type){case"input":if(ts(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+aa(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var i=n[ye]||null;if(!i)throw Error(d(90));ts(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&Mu(n)}break e;case"textarea":Cu(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Zn(e,!!a.multiple,t,!1)}}}var ls=!1;function _u(e,t,a){if(ls)return e(t,a);ls=!0;try{var n=e(t);return n}finally{if(ls=!1,(eo!==null||to!==null)&&(kl(),eo&&(t=eo,e=to,to=eo=null,Vu(t),e)))for(t=0;t<e.length;t++)Vu(e[t])}}function Do(e,t){var a=e.stateNode;if(a===null)return null;var n=a[ye]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(d(231,t,typeof a));return a}var za=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ss=!1;if(za)try{var Ro={};Object.defineProperty(Ro,"passive",{get:function(){ss=!0}}),window.addEventListener("test",Ro,Ro),window.removeEventListener("test",Ro,Ro)}catch{ss=!1}var Ja=null,rs=null,Vi=null;function Du(){if(Vi)return Vi;var e,t=rs,a=t.length,n,i="value"in Ja?Ja.value:Ja.textContent,l=i.length;for(e=0;e<a&&t[e]===i[e];e++);var r=a-e;for(n=1;n<=r&&t[a-n]===i[l-n];n++);return Vi=i.slice(e,1<n?1-n:void 0)}function _i(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Di(){return!0}function Ru(){return!1}function zt(e){function t(a,n,i,l,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=l,this.target=r,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(a=e[u],this[u]=a?a(l):l[u]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Di:Ru,this.isPropagationStopped=Ru,this}return M(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Di)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Di)},persist:function(){},isPersistent:Di}),t}var Nn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ri=zt(Nn),Oo=M({},Nn,{view:0,detail:0}),sf=zt(Oo),us,ds,qo,Oi=M({},Oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==qo&&(qo&&e.type==="mousemove"?(us=e.screenX-qo.screenX,ds=e.screenY-qo.screenY):ds=us=0,qo=e),us)},movementY:function(e){return"movementY"in e?e.movementY:ds}}),Ou=zt(Oi),rf=M({},Oi,{dataTransfer:0}),uf=zt(rf),df=M({},Oo,{relatedTarget:0}),cs=zt(df),cf=M({},Nn,{animationName:0,elapsedTime:0,pseudoElement:0}),hf=zt(cf),mf=M({},Nn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ff=zt(mf),yf=M({},Nn,{data:0}),qu=zt(yf),pf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=bf[e])?!!t[e]:!1}function hs(){return wf}var vf=M({},Oo,{key:function(e){if(e.key){var t=pf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=_i(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?gf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hs,charCode:function(e){return e.type==="keypress"?_i(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_i(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),xf=zt(vf),kf=M({},Oi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Lu=zt(kf),If=M({},Oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hs}),jf=zt(If),Nf=M({},Nn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Af=zt(Nf),Sf=M({},Oi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Tf=zt(Sf),Yf=M({},Nn,{newState:0,oldState:0}),Mf=zt(Yf),Ef=[9,13,27,32],ms=za&&"CompositionEvent"in window,Lo=null;za&&"documentMode"in document&&(Lo=document.documentMode);var Cf=za&&"TextEvent"in window&&!Lo,Hu=za&&(!ms||Lo&&8<Lo&&11>=Lo),Wu=" ",Fu=!1;function Gu(e,t){switch(e){case"keyup":return Ef.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ku(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ao=!1;function Bf(e,t){switch(e){case"compositionend":return Ku(t);case"keypress":return t.which!==32?null:(Fu=!0,Wu);case"textInput":return e=t.data,e===Wu&&Fu?null:e;default:return null}}function Uf(e,t){if(ao)return e==="compositionend"||!ms&&Gu(e,t)?(e=Du(),Vi=rs=Ja=null,ao=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Hu&&t.locale!=="ko"?null:t.data;default:return null}}var zf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $u(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!zf[e.type]:t==="textarea"}function Xu(e,t,a,n){eo?to?to.push(n):to=[n]:eo=n,t=Yl(t,"onChange"),0<t.length&&(a=new Ri("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Ho=null,Wo=null;function Vf(e){Eh(e,0)}function qi(e){var t=_o(e);if(Mu(t))return e}function Qu(e,t){if(e==="change")return t}var Ju=!1;if(za){var fs;if(za){var ys="oninput"in document;if(!ys){var Zu=document.createElement("div");Zu.setAttribute("oninput","return;"),ys=typeof Zu.oninput=="function"}fs=ys}else fs=!1;Ju=fs&&(!document.documentMode||9<document.documentMode)}function Pu(){Ho&&(Ho.detachEvent("onpropertychange",ed),Wo=Ho=null)}function ed(e){if(e.propertyName==="value"&&qi(Wo)){var t=[];Xu(t,Wo,e,is(e)),_u(Vf,t)}}function _f(e,t,a){e==="focusin"?(Pu(),Ho=t,Wo=a,Ho.attachEvent("onpropertychange",ed)):e==="focusout"&&Pu()}function Df(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return qi(Wo)}function Rf(e,t){if(e==="click")return qi(t)}function Of(e,t){if(e==="input"||e==="change")return qi(t)}function qf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Wt=typeof Object.is=="function"?Object.is:qf;function Fo(e,t){if(Wt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Ta.call(t,i)||!Wt(e[i],t[i]))return!1}return!0}function td(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ad(e,t){var a=td(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=td(a)}}function nd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?nd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function od(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ui(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Ui(e.document)}return t}function ps(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Lf=za&&"documentMode"in document&&11>=document.documentMode,no=null,gs=null,Go=null,bs=!1;function id(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bs||no==null||no!==Ui(n)||(n=no,"selectionStart"in n&&ps(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Go&&Fo(Go,n)||(Go=n,n=Yl(gs,"onSelect"),0<n.length&&(t=new Ri("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=no)))}function An(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var oo={animationend:An("Animation","AnimationEnd"),animationiteration:An("Animation","AnimationIteration"),animationstart:An("Animation","AnimationStart"),transitionrun:An("Transition","TransitionRun"),transitionstart:An("Transition","TransitionStart"),transitioncancel:An("Transition","TransitionCancel"),transitionend:An("Transition","TransitionEnd")},ws={},ld={};za&&(ld=document.createElement("div").style,"AnimationEvent"in window||(delete oo.animationend.animation,delete oo.animationiteration.animation,delete oo.animationstart.animation),"TransitionEvent"in window||delete oo.transitionend.transition);function Sn(e){if(ws[e])return ws[e];if(!oo[e])return e;var t=oo[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in ld)return ws[e]=t[a];return e}var sd=Sn("animationend"),rd=Sn("animationiteration"),ud=Sn("animationstart"),Hf=Sn("transitionrun"),Wf=Sn("transitionstart"),Ff=Sn("transitioncancel"),dd=Sn("transitionend"),cd=new Map,vs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");vs.push("scrollEnd");function pa(e,t){cd.set(e,t),jn(t,[e])}var Li=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},na=[],io=0,xs=0;function Hi(){for(var e=io,t=xs=io=0;t<e;){var a=na[t];na[t++]=null;var n=na[t];na[t++]=null;var i=na[t];na[t++]=null;var l=na[t];if(na[t++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}l!==0&&hd(a,i,l)}}function Wi(e,t,a,n){na[io++]=e,na[io++]=t,na[io++]=a,na[io++]=n,xs|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function ks(e,t,a,n){return Wi(e,t,a,n),Fi(e)}function Tn(e,t){return Wi(e,null,null,t),Fi(e)}function hd(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var i=!1,l=e.return;l!==null;)l.childLanes|=a,n=l.alternate,n!==null&&(n.childLanes|=a),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(i=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,i&&t!==null&&(i=31-He(a),e=l.hiddenUpdates,n=e[i],n===null?e[i]=[t]:n.push(t),t.lane=a|536870912),l):null}function Fi(e){if(50<fi)throw fi=0,Er=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var lo={};function Gf(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ft(e,t,a,n){return new Gf(e,t,a,n)}function Is(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Va(e,t){var a=e.alternate;return a===null?(a=Ft(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function md(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Gi(e,t,a,n,i,l){var r=0;if(n=e,typeof e=="function")Is(e)&&(r=1);else if(typeof e=="string")r=Jy(e,a,Z.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case be:return e=Ft(31,a,t,i),e.elementType=be,e.lanes=l,e;case P:return Yn(a.children,i,l,t);case K:r=8,i|=24;break;case G:return e=Ft(12,a,t,i|2),e.elementType=G,e.lanes=l,e;case le:return e=Ft(13,a,t,i),e.elementType=le,e.lanes=l,e;case Ie:return e=Ft(19,a,t,i),e.elementType=Ie,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case $:r=10;break e;case he:r=9;break e;case J:r=11;break e;case ae:r=14;break e;case Me:r=16,n=null;break e}r=29,a=Error(d(130,e===null?"null":typeof e,"")),n=null}return t=Ft(r,a,t,i),t.elementType=e,t.type=n,t.lanes=l,t}function Yn(e,t,a,n){return e=Ft(7,e,n,t),e.lanes=a,e}function js(e,t,a){return e=Ft(6,e,null,t),e.lanes=a,e}function fd(e){var t=Ft(18,null,null,0);return t.stateNode=e,t}function Ns(e,t,a){return t=Ft(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var yd=new WeakMap;function oa(e,t){if(typeof e=="object"&&e!==null){var a=yd.get(e);return a!==void 0?a:(t={value:e,source:t,stack:wt(t)},yd.set(e,t),t)}return{value:e,source:t,stack:wt(t)}}var so=[],ro=0,Ki=null,Ko=0,ia=[],la=0,Za=null,ja=1,Na="";function _a(e,t){so[ro++]=Ko,so[ro++]=Ki,Ki=e,Ko=t}function pd(e,t,a){ia[la++]=ja,ia[la++]=Na,ia[la++]=Za,Za=e;var n=ja;e=Na;var i=32-He(n)-1;n&=~(1<<i),a+=1;var l=32-He(t)+i;if(30<l){var r=i-i%5;l=(n&(1<<r)-1).toString(32),n>>=r,i-=r,ja=1<<32-He(t)+i|a<<i|n,Na=l+e}else ja=1<<l|a<<i|n,Na=e}function As(e){e.return!==null&&(_a(e,1),pd(e,1,0))}function Ss(e){for(;e===Ki;)Ki=so[--ro],so[ro]=null,Ko=so[--ro],so[ro]=null;for(;e===Za;)Za=ia[--la],ia[la]=null,Na=ia[--la],ia[la]=null,ja=ia[--la],ia[la]=null}function gd(e,t){ia[la++]=ja,ia[la++]=Na,ia[la++]=Za,ja=t.id,Na=t.overflow,Za=e}var vt=null,Qe=null,Ye=!1,Pa=null,sa=!1,Ts=Error(d(519));function en(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw $o(oa(t,e)),Ts}function bd(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[F]=e,t[ye]=n,a){case"dialog":Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":case"embed":Ae("load",t);break;case"video":case"audio":for(a=0;a<pi.length;a++)Ae(pi[a],t);break;case"source":Ae("error",t);break;case"img":case"image":case"link":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"input":Ae("invalid",t),Eu(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Ae("invalid",t);break;case"textarea":Ae("invalid",t),Bu(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||zh(t.textContent,a)?(n.popover!=null&&(Ae("beforetoggle",t),Ae("toggle",t)),n.onScroll!=null&&Ae("scroll",t),n.onScrollEnd!=null&&Ae("scrollend",t),n.onClick!=null&&(t.onclick=Ua),t=!0):t=!1,t||en(e,!0)}function wd(e){for(vt=e.return;vt;)switch(vt.tag){case 5:case 31:case 13:sa=!1;return;case 27:case 3:sa=!0;return;default:vt=vt.return}}function uo(e){if(e!==vt)return!1;if(!Ye)return wd(e),Ye=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Gr(e.type,e.memoizedProps)),a=!a),a&&Qe&&en(e),wd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Qe=Wh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Qe=Wh(e)}else t===27?(t=Qe,yn(e.type)?(e=Jr,Jr=null,Qe=e):Qe=t):Qe=vt?ua(e.stateNode.nextSibling):null;return!0}function Mn(){Qe=vt=null,Ye=!1}function Ys(){var e=Pa;return e!==null&&(Rt===null?Rt=e:Rt.push.apply(Rt,e),Pa=null),e}function $o(e){Pa===null?Pa=[e]:Pa.push(e)}var Ms=m(null),En=null,Da=null;function tn(e,t,a){U(Ms,t._currentValue),t._currentValue=a}function Ra(e){e._currentValue=Ms.current,A(Ms)}function Es(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Cs(e,t,a,n){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var l=i.dependencies;if(l!==null){var r=i.child;l=l.firstContext;e:for(;l!==null;){var u=l;l=i;for(var y=0;y<t.length;y++)if(u.context===t[y]){l.lanes|=a,u=l.alternate,u!==null&&(u.lanes|=a),Es(l.return,a,e),n||(r=null);break e}l=u.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(d(341));r.lanes|=a,l=r.alternate,l!==null&&(l.lanes|=a),Es(r,a,e),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===e){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function co(e,t,a,n){e=null;for(var i=t,l=!1;i!==null;){if(!l){if((i.flags&524288)!==0)l=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(d(387));if(r=r.memoizedProps,r!==null){var u=i.type;Wt(i.pendingProps.value,r.value)||(e!==null?e.push(u):e=[u])}}else if(i===ce.current){if(r=i.alternate,r===null)throw Error(d(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(xi):e=[xi])}i=i.return}e!==null&&Cs(t,e,a,n),t.flags|=262144}function $i(e){for(e=e.firstContext;e!==null;){if(!Wt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Cn(e){En=e,Da=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xt(e){return vd(En,e)}function Xi(e,t){return En===null&&Cn(e),vd(e,t)}function vd(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Da===null){if(e===null)throw Error(d(308));Da=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Da=Da.next=t;return a}var Kf=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},$f=s.unstable_scheduleCallback,Xf=s.unstable_NormalPriority,dt={$$typeof:$,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Bs(){return{controller:new Kf,data:new Map,refCount:0}}function Xo(e){e.refCount--,e.refCount===0&&$f(Xf,function(){e.controller.abort()})}var Qo=null,Us=0,ho=0,mo=null;function Qf(e,t){if(Qo===null){var a=Qo=[];Us=0,ho=_r(),mo={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Us++,t.then(xd,xd),t}function xd(){if(--Us===0&&Qo!==null){mo!==null&&(mo.status="fulfilled");var e=Qo;Qo=null,ho=0,mo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Jf(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<a.length;i++)(0,a[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var kd=T.S;T.S=function(e,t){ih=Pe(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Qf(e,t),kd!==null&&kd(e,t)};var Bn=m(null);function zs(){var e=Bn.current;return e!==null?e:$e.pooledCache}function Qi(e,t){t===null?U(Bn,Bn.current):U(Bn,t.pool)}function Id(){var e=zs();return e===null?null:{parent:dt._currentValue,pool:e}}var fo=Error(d(460)),Vs=Error(d(474)),Ji=Error(d(542)),Zi={then:function(){}};function jd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Nd(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Ua,Ua),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Sd(e),e;default:if(typeof t.status=="string")t.then(Ua,Ua);else{if(e=$e,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Sd(e),e}throw zn=t,fo}}function Un(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(zn=a,fo):a}}var zn=null;function Ad(){if(zn===null)throw Error(d(459));var e=zn;return zn=null,e}function Sd(e){if(e===fo||e===Ji)throw Error(d(483))}var yo=null,Jo=0;function Pi(e){var t=Jo;return Jo+=1,yo===null&&(yo=[]),Nd(yo,e,t)}function Zo(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function el(e,t){throw t.$$typeof===_?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Td(e){function t(v,g){if(e){var I=v.deletions;I===null?(v.deletions=[g],v.flags|=16):I.push(g)}}function a(v,g){if(!e)return null;for(;g!==null;)t(v,g),g=g.sibling;return null}function n(v){for(var g=new Map;v!==null;)v.key!==null?g.set(v.key,v):g.set(v.index,v),v=v.sibling;return g}function i(v,g){return v=Va(v,g),v.index=0,v.sibling=null,v}function l(v,g,I){return v.index=I,e?(I=v.alternate,I!==null?(I=I.index,I<g?(v.flags|=67108866,g):I):(v.flags|=67108866,g)):(v.flags|=1048576,g)}function r(v){return e&&v.alternate===null&&(v.flags|=67108866),v}function u(v,g,I,V){return g===null||g.tag!==6?(g=js(I,v.mode,V),g.return=v,g):(g=i(g,I),g.return=v,g)}function y(v,g,I,V){var ue=I.type;return ue===P?B(v,g,I.props.children,V,I.key):g!==null&&(g.elementType===ue||typeof ue=="object"&&ue!==null&&ue.$$typeof===Me&&Un(ue)===g.type)?(g=i(g,I.props),Zo(g,I),g.return=v,g):(g=Gi(I.type,I.key,I.props,null,v.mode,V),Zo(g,I),g.return=v,g)}function j(v,g,I,V){return g===null||g.tag!==4||g.stateNode.containerInfo!==I.containerInfo||g.stateNode.implementation!==I.implementation?(g=Ns(I,v.mode,V),g.return=v,g):(g=i(g,I.children||[]),g.return=v,g)}function B(v,g,I,V,ue){return g===null||g.tag!==7?(g=Yn(I,v.mode,V,ue),g.return=v,g):(g=i(g,I),g.return=v,g)}function D(v,g,I){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=js(""+g,v.mode,I),g.return=v,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case L:return I=Gi(g.type,g.key,g.props,null,v.mode,I),Zo(I,g),I.return=v,I;case q:return g=Ns(g,v.mode,I),g.return=v,g;case Me:return g=Un(g),D(v,g,I)}if(Ee(g)||x(g))return g=Yn(g,v.mode,I,null),g.return=v,g;if(typeof g.then=="function")return D(v,Pi(g),I);if(g.$$typeof===$)return D(v,Xi(v,g),I);el(v,g)}return null}function S(v,g,I,V){var ue=g!==null?g.key:null;if(typeof I=="string"&&I!==""||typeof I=="number"||typeof I=="bigint")return ue!==null?null:u(v,g,""+I,V);if(typeof I=="object"&&I!==null){switch(I.$$typeof){case L:return I.key===ue?y(v,g,I,V):null;case q:return I.key===ue?j(v,g,I,V):null;case Me:return I=Un(I),S(v,g,I,V)}if(Ee(I)||x(I))return ue!==null?null:B(v,g,I,V,null);if(typeof I.then=="function")return S(v,g,Pi(I),V);if(I.$$typeof===$)return S(v,g,Xi(v,I),V);el(v,I)}return null}function E(v,g,I,V,ue){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return v=v.get(I)||null,u(g,v,""+V,ue);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case L:return v=v.get(V.key===null?I:V.key)||null,y(g,v,V,ue);case q:return v=v.get(V.key===null?I:V.key)||null,j(g,v,V,ue);case Me:return V=Un(V),E(v,g,I,V,ue)}if(Ee(V)||x(V))return v=v.get(I)||null,B(g,v,V,ue,null);if(typeof V.then=="function")return E(v,g,I,Pi(V),ue);if(V.$$typeof===$)return E(v,g,I,Xi(g,V),ue);el(g,V)}return null}function ne(v,g,I,V){for(var ue=null,Ce=null,oe=g,ve=g=0,Te=null;oe!==null&&ve<I.length;ve++){oe.index>ve?(Te=oe,oe=null):Te=oe.sibling;var Be=S(v,oe,I[ve],V);if(Be===null){oe===null&&(oe=Te);break}e&&oe&&Be.alternate===null&&t(v,oe),g=l(Be,g,ve),Ce===null?ue=Be:Ce.sibling=Be,Ce=Be,oe=Te}if(ve===I.length)return a(v,oe),Ye&&_a(v,ve),ue;if(oe===null){for(;ve<I.length;ve++)oe=D(v,I[ve],V),oe!==null&&(g=l(oe,g,ve),Ce===null?ue=oe:Ce.sibling=oe,Ce=oe);return Ye&&_a(v,ve),ue}for(oe=n(oe);ve<I.length;ve++)Te=E(oe,v,ve,I[ve],V),Te!==null&&(e&&Te.alternate!==null&&oe.delete(Te.key===null?ve:Te.key),g=l(Te,g,ve),Ce===null?ue=Te:Ce.sibling=Te,Ce=Te);return e&&oe.forEach(function(vn){return t(v,vn)}),Ye&&_a(v,ve),ue}function me(v,g,I,V){if(I==null)throw Error(d(151));for(var ue=null,Ce=null,oe=g,ve=g=0,Te=null,Be=I.next();oe!==null&&!Be.done;ve++,Be=I.next()){oe.index>ve?(Te=oe,oe=null):Te=oe.sibling;var vn=S(v,oe,Be.value,V);if(vn===null){oe===null&&(oe=Te);break}e&&oe&&vn.alternate===null&&t(v,oe),g=l(vn,g,ve),Ce===null?ue=vn:Ce.sibling=vn,Ce=vn,oe=Te}if(Be.done)return a(v,oe),Ye&&_a(v,ve),ue;if(oe===null){for(;!Be.done;ve++,Be=I.next())Be=D(v,Be.value,V),Be!==null&&(g=l(Be,g,ve),Ce===null?ue=Be:Ce.sibling=Be,Ce=Be);return Ye&&_a(v,ve),ue}for(oe=n(oe);!Be.done;ve++,Be=I.next())Be=E(oe,v,ve,Be.value,V),Be!==null&&(e&&Be.alternate!==null&&oe.delete(Be.key===null?ve:Be.key),g=l(Be,g,ve),Ce===null?ue=Be:Ce.sibling=Be,Ce=Be);return e&&oe.forEach(function(rp){return t(v,rp)}),Ye&&_a(v,ve),ue}function Ge(v,g,I,V){if(typeof I=="object"&&I!==null&&I.type===P&&I.key===null&&(I=I.props.children),typeof I=="object"&&I!==null){switch(I.$$typeof){case L:e:{for(var ue=I.key;g!==null;){if(g.key===ue){if(ue=I.type,ue===P){if(g.tag===7){a(v,g.sibling),V=i(g,I.props.children),V.return=v,v=V;break e}}else if(g.elementType===ue||typeof ue=="object"&&ue!==null&&ue.$$typeof===Me&&Un(ue)===g.type){a(v,g.sibling),V=i(g,I.props),Zo(V,I),V.return=v,v=V;break e}a(v,g);break}else t(v,g);g=g.sibling}I.type===P?(V=Yn(I.props.children,v.mode,V,I.key),V.return=v,v=V):(V=Gi(I.type,I.key,I.props,null,v.mode,V),Zo(V,I),V.return=v,v=V)}return r(v);case q:e:{for(ue=I.key;g!==null;){if(g.key===ue)if(g.tag===4&&g.stateNode.containerInfo===I.containerInfo&&g.stateNode.implementation===I.implementation){a(v,g.sibling),V=i(g,I.children||[]),V.return=v,v=V;break e}else{a(v,g);break}else t(v,g);g=g.sibling}V=Ns(I,v.mode,V),V.return=v,v=V}return r(v);case Me:return I=Un(I),Ge(v,g,I,V)}if(Ee(I))return ne(v,g,I,V);if(x(I)){if(ue=x(I),typeof ue!="function")throw Error(d(150));return I=ue.call(I),me(v,g,I,V)}if(typeof I.then=="function")return Ge(v,g,Pi(I),V);if(I.$$typeof===$)return Ge(v,g,Xi(v,I),V);el(v,I)}return typeof I=="string"&&I!==""||typeof I=="number"||typeof I=="bigint"?(I=""+I,g!==null&&g.tag===6?(a(v,g.sibling),V=i(g,I),V.return=v,v=V):(a(v,g),V=js(I,v.mode,V),V.return=v,v=V),r(v)):a(v,g)}return function(v,g,I,V){try{Jo=0;var ue=Ge(v,g,I,V);return yo=null,ue}catch(oe){if(oe===fo||oe===Ji)throw oe;var Ce=Ft(29,oe,null,v.mode);return Ce.lanes=V,Ce.return=v,Ce}finally{}}}var Vn=Td(!0),Yd=Td(!1),an=!1;function _s(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ds(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function nn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function on(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Ve&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=Fi(e),hd(e,null,a),t}return Wi(e,n,t,a),Fi(e)}function Po(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,W(e,a)}}function Rs(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};l===null?i=l=r:l=l.next=r,a=a.next}while(a!==null);l===null?i=l=t:l=l.next=t}else i=l=t;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Os=!1;function ei(){if(Os){var e=mo;if(e!==null)throw e}}function ti(e,t,a,n){Os=!1;var i=e.updateQueue;an=!1;var l=i.firstBaseUpdate,r=i.lastBaseUpdate,u=i.shared.pending;if(u!==null){i.shared.pending=null;var y=u,j=y.next;y.next=null,r===null?l=j:r.next=j,r=y;var B=e.alternate;B!==null&&(B=B.updateQueue,u=B.lastBaseUpdate,u!==r&&(u===null?B.firstBaseUpdate=j:u.next=j,B.lastBaseUpdate=y))}if(l!==null){var D=i.baseState;r=0,B=j=y=null,u=l;do{var S=u.lane&-536870913,E=S!==u.lane;if(E?(Se&S)===S:(n&S)===S){S!==0&&S===ho&&(Os=!0),B!==null&&(B=B.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{var ne=e,me=u;S=t;var Ge=a;switch(me.tag){case 1:if(ne=me.payload,typeof ne=="function"){D=ne.call(Ge,D,S);break e}D=ne;break e;case 3:ne.flags=ne.flags&-65537|128;case 0:if(ne=me.payload,S=typeof ne=="function"?ne.call(Ge,D,S):ne,S==null)break e;D=M({},D,S);break e;case 2:an=!0}}S=u.callback,S!==null&&(e.flags|=64,E&&(e.flags|=8192),E=i.callbacks,E===null?i.callbacks=[S]:E.push(S))}else E={lane:S,tag:u.tag,payload:u.payload,callback:u.callback,next:null},B===null?(j=B=E,y=D):B=B.next=E,r|=S;if(u=u.next,u===null){if(u=i.shared.pending,u===null)break;E=u,u=E.next,E.next=null,i.lastBaseUpdate=E,i.shared.pending=null}}while(!0);B===null&&(y=D),i.baseState=y,i.firstBaseUpdate=j,i.lastBaseUpdate=B,l===null&&(i.shared.lanes=0),dn|=r,e.lanes=r,e.memoizedState=D}}function Md(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function Ed(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Md(a[e],t)}var po=m(null),tl=m(0);function Cd(e,t){e=$a,U(tl,e),U(po,t),$a=e|t.baseLanes}function qs(){U(tl,$a),U(po,po.current)}function Ls(){$a=tl.current,A(po),A(tl)}var Gt=m(null),ra=null;function ln(e){var t=e.alternate;U(lt,lt.current&1),U(Gt,e),ra===null&&(t===null||po.current!==null||t.memoizedState!==null)&&(ra=e)}function Hs(e){U(lt,lt.current),U(Gt,e),ra===null&&(ra=e)}function Bd(e){e.tag===22?(U(lt,lt.current),U(Gt,e),ra===null&&(ra=e)):sn()}function sn(){U(lt,lt.current),U(Gt,Gt.current)}function Kt(e){A(Gt),ra===e&&(ra=null),A(lt)}var lt=m(0);function al(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Xr(a)||Qr(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Oa=0,we=null,We=null,ct=null,nl=!1,go=!1,_n=!1,ol=0,ai=0,bo=null,Zf=0;function nt(){throw Error(d(321))}function Ws(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Wt(e[a],t[a]))return!1;return!0}function Fs(e,t,a,n,i,l){return Oa=l,we=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?pc:lr,_n=!1,l=a(n,i),_n=!1,go&&(l=zd(t,a,n,i)),Ud(e),l}function Ud(e){T.H=ii;var t=We!==null&&We.next!==null;if(Oa=0,ct=We=we=null,nl=!1,ai=0,bo=null,t)throw Error(d(300));e===null||ht||(e=e.dependencies,e!==null&&$i(e)&&(ht=!0))}function zd(e,t,a,n){we=e;var i=0;do{if(go&&(bo=null),ai=0,go=!1,25<=i)throw Error(d(301));if(i+=1,ct=We=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}T.H=gc,l=t(a,n)}while(go);return l}function Pf(){var e=T.H,t=e.useState()[0];return t=typeof t.then=="function"?ni(t):t,e=e.useState()[0],(We!==null?We.memoizedState:null)!==e&&(we.flags|=1024),t}function Gs(){var e=ol!==0;return ol=0,e}function Ks(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function $s(e){if(nl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}nl=!1}Oa=0,ct=We=we=null,go=!1,ai=ol=0,bo=null}function Mt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ct===null?we.memoizedState=ct=e:ct=ct.next=e,ct}function st(){if(We===null){var e=we.alternate;e=e!==null?e.memoizedState:null}else e=We.next;var t=ct===null?we.memoizedState:ct.next;if(t!==null)ct=t,We=e;else{if(e===null)throw we.alternate===null?Error(d(467)):Error(d(310));We=e,e={memoizedState:We.memoizedState,baseState:We.baseState,baseQueue:We.baseQueue,queue:We.queue,next:null},ct===null?we.memoizedState=ct=e:ct=ct.next=e}return ct}function il(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ni(e){var t=ai;return ai+=1,bo===null&&(bo=[]),e=Nd(bo,e,t),t=we,(ct===null?t.memoizedState:ct.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?pc:lr),e}function ll(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ni(e);if(e.$$typeof===$)return xt(e)}throw Error(d(438,String(e)))}function Xs(e){var t=null,a=we.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=we.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=il(),we.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=pe;return t.index++,a}function qa(e,t){return typeof t=="function"?t(e):t}function sl(e){var t=st();return Qs(t,We,e)}function Qs(e,t,a){var n=e.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=a;var i=e.baseQueue,l=n.pending;if(l!==null){if(i!==null){var r=i.next;i.next=l.next,l.next=r}t.baseQueue=i=l,n.pending=null}if(l=e.baseState,i===null)e.memoizedState=l;else{t=i.next;var u=r=null,y=null,j=t,B=!1;do{var D=j.lane&-536870913;if(D!==j.lane?(Se&D)===D:(Oa&D)===D){var S=j.revertLane;if(S===0)y!==null&&(y=y.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),D===ho&&(B=!0);else if((Oa&S)===S){j=j.next,S===ho&&(B=!0);continue}else D={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},y===null?(u=y=D,r=l):y=y.next=D,we.lanes|=S,dn|=S;D=j.action,_n&&a(l,D),l=j.hasEagerState?j.eagerState:a(l,D)}else S={lane:D,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},y===null?(u=y=S,r=l):y=y.next=S,we.lanes|=D,dn|=D;j=j.next}while(j!==null&&j!==t);if(y===null?r=l:y.next=u,!Wt(l,e.memoizedState)&&(ht=!0,B&&(a=mo,a!==null)))throw a;e.memoizedState=l,e.baseState=r,e.baseQueue=y,n.lastRenderedState=l}return i===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Js(e){var t=st(),a=t.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=e;var n=a.dispatch,i=a.pending,l=t.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do l=e(l,r.action),r=r.next;while(r!==i);Wt(l,t.memoizedState)||(ht=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function Vd(e,t,a){var n=we,i=st(),l=Ye;if(l){if(a===void 0)throw Error(d(407));a=a()}else a=t();var r=!Wt((We||i).memoizedState,a);if(r&&(i.memoizedState=a,ht=!0),i=i.queue,er(Rd.bind(null,n,i,e),[e]),i.getSnapshot!==t||r||ct!==null&&ct.memoizedState.tag&1){if(n.flags|=2048,wo(9,{destroy:void 0},Dd.bind(null,n,i,a,t),null),$e===null)throw Error(d(349));l||(Oa&127)!==0||_d(n,t,a)}return a}function _d(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=we.updateQueue,t===null?(t=il(),we.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Dd(e,t,a,n){t.value=a,t.getSnapshot=n,Od(t)&&qd(e)}function Rd(e,t,a){return a(function(){Od(t)&&qd(e)})}function Od(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Wt(e,a)}catch{return!0}}function qd(e){var t=Tn(e,2);t!==null&&Ot(t,e,2)}function Zs(e){var t=Mt();if(typeof e=="function"){var a=e;if(e=a(),_n){tt(!0);try{a()}finally{tt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qa,lastRenderedState:e},t}function Ld(e,t,a,n){return e.baseState=a,Qs(e,We,typeof n=="function"?n:qa)}function ey(e,t,a,n,i){if(dl(e))throw Error(d(485));if(e=t.action,e!==null){var l={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){l.listeners.push(r)}};T.T!==null?a(!0):l.isTransition=!1,n(l),a=t.pending,a===null?(l.next=t.pending=l,Hd(t,l)):(l.next=a.next,t.pending=a.next=l)}}function Hd(e,t){var a=t.action,n=t.payload,i=e.state;if(t.isTransition){var l=T.T,r={};T.T=r;try{var u=a(i,n),y=T.S;y!==null&&y(r,u),Wd(e,t,u)}catch(j){Ps(e,t,j)}finally{l!==null&&r.types!==null&&(l.types=r.types),T.T=l}}else try{l=a(i,n),Wd(e,t,l)}catch(j){Ps(e,t,j)}}function Wd(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Fd(e,t,n)},function(n){return Ps(e,t,n)}):Fd(e,t,a)}function Fd(e,t,a){t.status="fulfilled",t.value=a,Gd(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Hd(e,a)))}function Ps(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,Gd(t),t=t.next;while(t!==n)}e.action=null}function Gd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Kd(e,t){return t}function $d(e,t){if(Ye){var a=$e.formState;if(a!==null){e:{var n=we;if(Ye){if(Qe){t:{for(var i=Qe,l=sa;i.nodeType!==8;){if(!l){i=null;break t}if(i=ua(i.nextSibling),i===null){i=null;break t}}l=i.data,i=l==="F!"||l==="F"?i:null}if(i){Qe=ua(i.nextSibling),n=i.data==="F!";break e}}en(n)}n=!1}n&&(t=a[0])}}return a=Mt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kd,lastRenderedState:t},a.queue=n,a=mc.bind(null,we,n),n.dispatch=a,n=Zs(!1),l=ir.bind(null,we,!1,n.queue),n=Mt(),i={state:t,dispatch:null,action:e,pending:null},n.queue=i,a=ey.bind(null,we,i,l,a),i.dispatch=a,n.memoizedState=e,[t,a,!1]}function Xd(e){var t=st();return Qd(t,We,e)}function Qd(e,t,a){if(t=Qs(e,t,Kd)[0],e=sl(qa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=ni(t)}catch(r){throw r===fo?Ji:r}else n=t;t=st();var i=t.queue,l=i.dispatch;return a!==t.memoizedState&&(we.flags|=2048,wo(9,{destroy:void 0},ty.bind(null,i,a),null)),[n,l,e]}function ty(e,t){e.action=t}function Jd(e){var t=st(),a=We;if(a!==null)return Qd(t,a,e);st(),t=t.memoizedState,a=st();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function wo(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=we.updateQueue,t===null&&(t=il(),we.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Zd(){return st().memoizedState}function rl(e,t,a,n){var i=Mt();we.flags|=e,i.memoizedState=wo(1|t,{destroy:void 0},a,n===void 0?null:n)}function ul(e,t,a,n){var i=st();n=n===void 0?null:n;var l=i.memoizedState.inst;We!==null&&n!==null&&Ws(n,We.memoizedState.deps)?i.memoizedState=wo(t,l,a,n):(we.flags|=e,i.memoizedState=wo(1|t,l,a,n))}function Pd(e,t){rl(8390656,8,e,t)}function er(e,t){ul(2048,8,e,t)}function ay(e){we.flags|=4;var t=we.updateQueue;if(t===null)t=il(),we.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function ec(e){var t=st().memoizedState;return ay({ref:t,nextImpl:e}),function(){if((Ve&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function tc(e,t){return ul(4,2,e,t)}function ac(e,t){return ul(4,4,e,t)}function nc(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function oc(e,t,a){a=a!=null?a.concat([e]):null,ul(4,4,nc.bind(null,t,e),a)}function tr(){}function ic(e,t){var a=st();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&Ws(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function lc(e,t){var a=st();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Ws(t,n[1]))return n[0];if(n=e(),_n){tt(!0);try{e()}finally{tt(!1)}}return a.memoizedState=[n,t],n}function ar(e,t,a){return a===void 0||(Oa&1073741824)!==0&&(Se&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=sh(),we.lanes|=e,dn|=e,a)}function sc(e,t,a,n){return Wt(a,t)?a:po.current!==null?(e=ar(e,a,n),Wt(e,t)||(ht=!0),e):(Oa&42)===0||(Oa&1073741824)!==0&&(Se&261930)===0?(ht=!0,e.memoizedState=a):(e=sh(),we.lanes|=e,dn|=e,t)}function rc(e,t,a,n,i){var l=O.p;O.p=l!==0&&8>l?l:8;var r=T.T,u={};T.T=u,ir(e,!1,t,a);try{var y=i(),j=T.S;if(j!==null&&j(u,y),y!==null&&typeof y=="object"&&typeof y.then=="function"){var B=Jf(y,n);oi(e,t,B,Qt(e))}else oi(e,t,n,Qt(e))}catch(D){oi(e,t,{then:function(){},status:"rejected",reason:D},Qt())}finally{O.p=l,r!==null&&u.types!==null&&(r.types=u.types),T.T=r}}function ny(){}function nr(e,t,a,n){if(e.tag!==5)throw Error(d(476));var i=uc(e).queue;rc(e,i,t,te,a===null?ny:function(){return dc(e),a(n)})}function uc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:te,baseState:te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qa,lastRenderedState:te},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qa,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function dc(e){var t=uc(e);t.next===null&&(t=e.alternate.memoizedState),oi(e,t.next.queue,{},Qt())}function or(){return xt(xi)}function cc(){return st().memoizedState}function hc(){return st().memoizedState}function oy(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Qt();e=nn(a);var n=on(t,e,a);n!==null&&(Ot(n,t,a),Po(n,t,a)),t={cache:Bs()},e.payload=t;return}t=t.return}}function iy(e,t,a){var n=Qt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},dl(e)?fc(t,a):(a=ks(e,t,a,n),a!==null&&(Ot(a,e,n),yc(a,t,n)))}function mc(e,t,a){var n=Qt();oi(e,t,a,n)}function oi(e,t,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(dl(e))fc(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var r=t.lastRenderedState,u=l(r,a);if(i.hasEagerState=!0,i.eagerState=u,Wt(u,r))return Wi(e,t,i,0),$e===null&&Hi(),!1}catch{}finally{}if(a=ks(e,t,i,n),a!==null)return Ot(a,e,n),yc(a,t,n),!0}return!1}function ir(e,t,a,n){if(n={lane:2,revertLane:_r(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},dl(e)){if(t)throw Error(d(479))}else t=ks(e,a,n,2),t!==null&&Ot(t,e,2)}function dl(e){var t=e.alternate;return e===we||t!==null&&t===we}function fc(e,t){go=nl=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function yc(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,W(e,a)}}var ii={readContext:xt,use:ll,useCallback:nt,useContext:nt,useEffect:nt,useImperativeHandle:nt,useLayoutEffect:nt,useInsertionEffect:nt,useMemo:nt,useReducer:nt,useRef:nt,useState:nt,useDebugValue:nt,useDeferredValue:nt,useTransition:nt,useSyncExternalStore:nt,useId:nt,useHostTransitionStatus:nt,useFormState:nt,useActionState:nt,useOptimistic:nt,useMemoCache:nt,useCacheRefresh:nt};ii.useEffectEvent=nt;var pc={readContext:xt,use:ll,useCallback:function(e,t){return Mt().memoizedState=[e,t===void 0?null:t],e},useContext:xt,useEffect:Pd,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,rl(4194308,4,nc.bind(null,t,e),a)},useLayoutEffect:function(e,t){return rl(4194308,4,e,t)},useInsertionEffect:function(e,t){rl(4,2,e,t)},useMemo:function(e,t){var a=Mt();t=t===void 0?null:t;var n=e();if(_n){tt(!0);try{e()}finally{tt(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=Mt();if(a!==void 0){var i=a(t);if(_n){tt(!0);try{a(t)}finally{tt(!1)}}}else i=t;return n.memoizedState=n.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},n.queue=e,e=e.dispatch=iy.bind(null,we,e),[n.memoizedState,e]},useRef:function(e){var t=Mt();return e={current:e},t.memoizedState=e},useState:function(e){e=Zs(e);var t=e.queue,a=mc.bind(null,we,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:tr,useDeferredValue:function(e,t){var a=Mt();return ar(a,e,t)},useTransition:function(){var e=Zs(!1);return e=rc.bind(null,we,e.queue,!0,!1),Mt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=we,i=Mt();if(Ye){if(a===void 0)throw Error(d(407));a=a()}else{if(a=t(),$e===null)throw Error(d(349));(Se&127)!==0||_d(n,t,a)}i.memoizedState=a;var l={value:a,getSnapshot:t};return i.queue=l,Pd(Rd.bind(null,n,l,e),[e]),n.flags|=2048,wo(9,{destroy:void 0},Dd.bind(null,n,l,a,t),null),a},useId:function(){var e=Mt(),t=$e.identifierPrefix;if(Ye){var a=Na,n=ja;a=(n&~(1<<32-He(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=ol++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Zf++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:or,useFormState:$d,useActionState:$d,useOptimistic:function(e){var t=Mt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=ir.bind(null,we,!0,a),a.dispatch=t,[e,t]},useMemoCache:Xs,useCacheRefresh:function(){return Mt().memoizedState=oy.bind(null,we)},useEffectEvent:function(e){var t=Mt(),a={impl:e};return t.memoizedState=a,function(){if((Ve&2)!==0)throw Error(d(440));return a.impl.apply(void 0,arguments)}}},lr={readContext:xt,use:ll,useCallback:ic,useContext:xt,useEffect:er,useImperativeHandle:oc,useInsertionEffect:tc,useLayoutEffect:ac,useMemo:lc,useReducer:sl,useRef:Zd,useState:function(){return sl(qa)},useDebugValue:tr,useDeferredValue:function(e,t){var a=st();return sc(a,We.memoizedState,e,t)},useTransition:function(){var e=sl(qa)[0],t=st().memoizedState;return[typeof e=="boolean"?e:ni(e),t]},useSyncExternalStore:Vd,useId:cc,useHostTransitionStatus:or,useFormState:Xd,useActionState:Xd,useOptimistic:function(e,t){var a=st();return Ld(a,We,e,t)},useMemoCache:Xs,useCacheRefresh:hc};lr.useEffectEvent=ec;var gc={readContext:xt,use:ll,useCallback:ic,useContext:xt,useEffect:er,useImperativeHandle:oc,useInsertionEffect:tc,useLayoutEffect:ac,useMemo:lc,useReducer:Js,useRef:Zd,useState:function(){return Js(qa)},useDebugValue:tr,useDeferredValue:function(e,t){var a=st();return We===null?ar(a,e,t):sc(a,We.memoizedState,e,t)},useTransition:function(){var e=Js(qa)[0],t=st().memoizedState;return[typeof e=="boolean"?e:ni(e),t]},useSyncExternalStore:Vd,useId:cc,useHostTransitionStatus:or,useFormState:Jd,useActionState:Jd,useOptimistic:function(e,t){var a=st();return We!==null?Ld(a,We,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Xs,useCacheRefresh:hc};gc.useEffectEvent=ec;function sr(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:M({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var rr={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Qt(),i=nn(n);i.payload=t,a!=null&&(i.callback=a),t=on(e,i,n),t!==null&&(Ot(t,e,n),Po(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Qt(),i=nn(n);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=on(e,i,n),t!==null&&(Ot(t,e,n),Po(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Qt(),n=nn(a);n.tag=2,t!=null&&(n.callback=t),t=on(e,n,a),t!==null&&(Ot(t,e,a),Po(t,e,a))}};function bc(e,t,a,n,i,l,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,r):t.prototype&&t.prototype.isPureReactComponent?!Fo(a,n)||!Fo(i,l):!0}function wc(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&rr.enqueueReplaceState(t,t.state,null)}function Dn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=M({},a));for(var i in e)a[i]===void 0&&(a[i]=e[i])}return a}function vc(e){Li(e)}function xc(e){console.error(e)}function kc(e){Li(e)}function cl(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Ic(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function ur(e,t,a){return a=nn(a),a.tag=3,a.payload={element:null},a.callback=function(){cl(e,t)},a}function jc(e){return e=nn(e),e.tag=3,e}function Nc(e,t,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var l=n.value;e.payload=function(){return i(l)},e.callback=function(){Ic(t,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){Ic(t,a,n),typeof i!="function"&&(cn===null?cn=new Set([this]):cn.add(this));var u=n.stack;this.componentDidCatch(n.value,{componentStack:u!==null?u:""})})}function ly(e,t,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&co(t,a,i,!0),a=Gt.current,a!==null){switch(a.tag){case 31:case 13:return ra===null?Il():a.alternate===null&&ot===0&&(ot=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===Zi?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),Ur(e,n,i)),!1;case 22:return a.flags|=65536,n===Zi?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),Ur(e,n,i)),!1}throw Error(d(435,a.tag))}return Ur(e,n,i),Il(),!1}if(Ye)return t=Gt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==Ts&&(e=Error(d(422),{cause:n}),$o(oa(e,a)))):(n!==Ts&&(t=Error(d(423),{cause:n}),$o(oa(t,a))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,n=oa(n,a),i=ur(e.stateNode,n,i),Rs(e,i),ot!==4&&(ot=2)),!1;var l=Error(d(520),{cause:n});if(l=oa(l,a),mi===null?mi=[l]:mi.push(l),ot!==4&&(ot=2),t===null)return!0;n=oa(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=i&-i,a.lanes|=e,e=ur(a.stateNode,n,e),Rs(a,e),!1;case 1:if(t=a.type,l=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(cn===null||!cn.has(l))))return a.flags|=65536,i&=-i,a.lanes|=i,i=jc(i),Nc(i,e,a,n),Rs(a,i),!1}a=a.return}while(a!==null);return!1}var dr=Error(d(461)),ht=!1;function kt(e,t,a,n){t.child=e===null?Yd(t,null,a,n):Vn(t,e.child,a,n)}function Ac(e,t,a,n,i){a=a.render;var l=t.ref;if("ref"in n){var r={};for(var u in n)u!=="ref"&&(r[u]=n[u])}else r=n;return Cn(t),n=Fs(e,t,a,r,l,i),u=Gs(),e!==null&&!ht?(Ks(e,t,i),La(e,t,i)):(Ye&&u&&As(t),t.flags|=1,kt(e,t,n,i),t.child)}function Sc(e,t,a,n,i){if(e===null){var l=a.type;return typeof l=="function"&&!Is(l)&&l.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=l,Tc(e,t,l,n,i)):(e=Gi(a.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!br(e,i)){var r=l.memoizedProps;if(a=a.compare,a=a!==null?a:Fo,a(r,n)&&e.ref===t.ref)return La(e,t,i)}return t.flags|=1,e=Va(l,n),e.ref=t.ref,e.return=t,t.child=e}function Tc(e,t,a,n,i){if(e!==null){var l=e.memoizedProps;if(Fo(l,n)&&e.ref===t.ref)if(ht=!1,t.pendingProps=n=l,br(e,i))(e.flags&131072)!==0&&(ht=!0);else return t.lanes=e.lanes,La(e,t,i)}return cr(e,t,a,n,i)}function Yc(e,t,a,n){var i=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|a:a,e!==null){for(n=t.child=e.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~l}else n=0,t.child=null;return Mc(e,t,l,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qi(t,l!==null?l.cachePool:null),l!==null?Cd(t,l):qs(),Bd(t);else return n=t.lanes=536870912,Mc(e,t,l!==null?l.baseLanes|a:a,a,n)}else l!==null?(Qi(t,l.cachePool),Cd(t,l),sn(),t.memoizedState=null):(e!==null&&Qi(t,null),qs(),sn());return kt(e,t,i,a),t.child}function li(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Mc(e,t,a,n,i){var l=zs();return l=l===null?null:{parent:dt._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&Qi(t,null),qs(),Bd(t),e!==null&&co(e,t,n,!0),t.childLanes=i,null}function hl(e,t){return t=fl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ec(e,t,a){return Vn(t,e.child,null,a),e=hl(t,t.pendingProps),e.flags|=2,Kt(t),t.memoizedState=null,e}function sy(e,t,a){var n=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Ye){if(n.mode==="hidden")return e=hl(t,n),t.lanes=536870912,li(null,e);if(Hs(t),(e=Qe)?(e=Hh(e,sa),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Za!==null?{id:ja,overflow:Na}:null,retryLane:536870912,hydrationErrors:null},a=fd(e),a.return=t,t.child=a,vt=t,Qe=null)):e=null,e===null)throw en(t);return t.lanes=536870912,null}return hl(t,n)}var l=e.memoizedState;if(l!==null){var r=l.dehydrated;if(Hs(t),i)if(t.flags&256)t.flags&=-257,t=Ec(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(ht||co(e,t,a,!1),i=(a&e.childLanes)!==0,ht||i){if(n=$e,n!==null&&(r=Q(n,a),r!==0&&r!==l.retryLane))throw l.retryLane=r,Tn(e,r),Ot(n,e,r),dr;Il(),t=Ec(e,t,a)}else e=l.treeContext,Qe=ua(r.nextSibling),vt=t,Ye=!0,Pa=null,sa=!1,e!==null&&gd(t,e),t=hl(t,n),t.flags|=4096;return t}return e=Va(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ml(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(d(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function cr(e,t,a,n,i){return Cn(t),a=Fs(e,t,a,n,void 0,i),n=Gs(),e!==null&&!ht?(Ks(e,t,i),La(e,t,i)):(Ye&&n&&As(t),t.flags|=1,kt(e,t,a,i),t.child)}function Cc(e,t,a,n,i,l){return Cn(t),t.updateQueue=null,a=zd(t,n,a,i),Ud(e),n=Gs(),e!==null&&!ht?(Ks(e,t,l),La(e,t,l)):(Ye&&n&&As(t),t.flags|=1,kt(e,t,a,l),t.child)}function Bc(e,t,a,n,i){if(Cn(t),t.stateNode===null){var l=lo,r=a.contextType;typeof r=="object"&&r!==null&&(l=xt(r)),l=new a(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=rr,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},_s(t),r=a.contextType,l.context=typeof r=="object"&&r!==null?xt(r):lo,l.state=t.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(sr(t,a,r,n),l.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(r=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),r!==l.state&&rr.enqueueReplaceState(l,l.state,null),ti(t,n,l,i),ei(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var u=t.memoizedProps,y=Dn(a,u);l.props=y;var j=l.context,B=a.contextType;r=lo,typeof B=="object"&&B!==null&&(r=xt(B));var D=a.getDerivedStateFromProps;B=typeof D=="function"||typeof l.getSnapshotBeforeUpdate=="function",u=t.pendingProps!==u,B||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u||j!==r)&&wc(t,l,n,r),an=!1;var S=t.memoizedState;l.state=S,ti(t,n,l,i),ei(),j=t.memoizedState,u||S!==j||an?(typeof D=="function"&&(sr(t,a,D,n),j=t.memoizedState),(y=an||bc(t,a,y,n,S,j,r))?(B||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=j),l.props=n,l.state=j,l.context=r,n=y):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,Ds(e,t),r=t.memoizedProps,B=Dn(a,r),l.props=B,D=t.pendingProps,S=l.context,j=a.contextType,y=lo,typeof j=="object"&&j!==null&&(y=xt(j)),u=a.getDerivedStateFromProps,(j=typeof u=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(r!==D||S!==y)&&wc(t,l,n,y),an=!1,S=t.memoizedState,l.state=S,ti(t,n,l,i),ei();var E=t.memoizedState;r!==D||S!==E||an||e!==null&&e.dependencies!==null&&$i(e.dependencies)?(typeof u=="function"&&(sr(t,a,u,n),E=t.memoizedState),(B=an||bc(t,a,B,n,S,E,y)||e!==null&&e.dependencies!==null&&$i(e.dependencies))?(j||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,E,y),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,E,y)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=E),l.props=n,l.state=E,l.context=y,n=B):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,ml(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=Vn(t,e.child,null,i),t.child=Vn(t,null,a,i)):kt(e,t,a,i),t.memoizedState=l.state,e=t.child):e=La(e,t,i),e}function Uc(e,t,a,n){return Mn(),t.flags|=256,kt(e,t,a,n),t.child}var hr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function mr(e){return{baseLanes:e,cachePool:Id()}}function fr(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Xt),e}function zc(e,t,a){var n=t.pendingProps,i=!1,l=(t.flags&128)!==0,r;if((r=l)||(r=e!==null&&e.memoizedState===null?!1:(lt.current&2)!==0),r&&(i=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(Ye){if(i?ln(t):sn(),(e=Qe)?(e=Hh(e,sa),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Za!==null?{id:ja,overflow:Na}:null,retryLane:536870912,hydrationErrors:null},a=fd(e),a.return=t,t.child=a,vt=t,Qe=null)):e=null,e===null)throw en(t);return Qr(e)?t.lanes=32:t.lanes=536870912,null}var u=n.children;return n=n.fallback,i?(sn(),i=t.mode,u=fl({mode:"hidden",children:u},i),n=Yn(n,i,a,null),u.return=t,n.return=t,u.sibling=n,t.child=u,n=t.child,n.memoizedState=mr(a),n.childLanes=fr(e,r,a),t.memoizedState=hr,li(null,n)):(ln(t),yr(t,u))}var y=e.memoizedState;if(y!==null&&(u=y.dehydrated,u!==null)){if(l)t.flags&256?(ln(t),t.flags&=-257,t=pr(e,t,a)):t.memoizedState!==null?(sn(),t.child=e.child,t.flags|=128,t=null):(sn(),u=n.fallback,i=t.mode,n=fl({mode:"visible",children:n.children},i),u=Yn(u,i,a,null),u.flags|=2,n.return=t,u.return=t,n.sibling=u,t.child=n,Vn(t,e.child,null,a),n=t.child,n.memoizedState=mr(a),n.childLanes=fr(e,r,a),t.memoizedState=hr,t=li(null,n));else if(ln(t),Qr(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var j=r.dgst;r=j,n=Error(d(419)),n.stack="",n.digest=r,$o({value:n,source:null,stack:null}),t=pr(e,t,a)}else if(ht||co(e,t,a,!1),r=(a&e.childLanes)!==0,ht||r){if(r=$e,r!==null&&(n=Q(r,a),n!==0&&n!==y.retryLane))throw y.retryLane=n,Tn(e,n),Ot(r,e,n),dr;Xr(u)||Il(),t=pr(e,t,a)}else Xr(u)?(t.flags|=192,t.child=e.child,t=null):(e=y.treeContext,Qe=ua(u.nextSibling),vt=t,Ye=!0,Pa=null,sa=!1,e!==null&&gd(t,e),t=yr(t,n.children),t.flags|=4096);return t}return i?(sn(),u=n.fallback,i=t.mode,y=e.child,j=y.sibling,n=Va(y,{mode:"hidden",children:n.children}),n.subtreeFlags=y.subtreeFlags&65011712,j!==null?u=Va(j,u):(u=Yn(u,i,a,null),u.flags|=2),u.return=t,n.return=t,n.sibling=u,t.child=n,li(null,n),n=t.child,u=e.child.memoizedState,u===null?u=mr(a):(i=u.cachePool,i!==null?(y=dt._currentValue,i=i.parent!==y?{parent:y,pool:y}:i):i=Id(),u={baseLanes:u.baseLanes|a,cachePool:i}),n.memoizedState=u,n.childLanes=fr(e,r,a),t.memoizedState=hr,li(e.child,n)):(ln(t),a=e.child,e=a.sibling,a=Va(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=a,t.memoizedState=null,a)}function yr(e,t){return t=fl({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function fl(e,t){return e=Ft(22,e,null,t),e.lanes=0,e}function pr(e,t,a){return Vn(t,e.child,null,a),e=yr(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Vc(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Es(e.return,t,a)}function gr(e,t,a,n,i,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=l)}function _c(e,t,a){var n=t.pendingProps,i=n.revealOrder,l=n.tail;n=n.children;var r=lt.current,u=(r&2)!==0;if(u?(r=r&1|2,t.flags|=128):r&=1,U(lt,r),kt(e,t,n,a),n=Ye?Ko:0,!u&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Vc(e,a,t);else if(e.tag===19)Vc(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"forwards":for(a=t.child,i=null;a!==null;)e=a.alternate,e!==null&&al(e)===null&&(i=a),a=a.sibling;a=i,a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null),gr(t,!1,i,a,l,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&al(e)===null){t.child=i;break}e=i.sibling,i.sibling=a,a=i,i=e}gr(t,!0,a,null,l,n);break;case"together":gr(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function La(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),dn|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(co(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,a=Va(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Va(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function br(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&$i(e)))}function ry(e,t,a){switch(t.tag){case 3:ke(t,t.stateNode.containerInfo),tn(t,dt,e.memoizedState.cache),Mn();break;case 27:case 5:Yt(t);break;case 4:ke(t,t.stateNode.containerInfo);break;case 10:tn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Hs(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(ln(t),t.flags|=128,null):(a&t.child.childLanes)!==0?zc(e,t,a):(ln(t),e=La(e,t,a),e!==null?e.sibling:null);ln(t);break;case 19:var i=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(co(e,t,a,!1),n=(a&t.childLanes)!==0),i){if(n)return _c(e,t,a);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),U(lt,lt.current),n)break;return null;case 22:return t.lanes=0,Yc(e,t,a,t.pendingProps);case 24:tn(t,dt,e.memoizedState.cache)}return La(e,t,a)}function Dc(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)ht=!0;else{if(!br(e,a)&&(t.flags&128)===0)return ht=!1,ry(e,t,a);ht=(e.flags&131072)!==0}else ht=!1,Ye&&(t.flags&1048576)!==0&&pd(t,Ko,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Un(t.elementType),t.type=e,typeof e=="function")Is(e)?(n=Dn(e,n),t.tag=1,t=Bc(null,t,e,n,a)):(t.tag=0,t=cr(null,t,e,n,a));else{if(e!=null){var i=e.$$typeof;if(i===J){t.tag=11,t=Ac(null,t,e,n,a);break e}else if(i===ae){t.tag=14,t=Sc(null,t,e,n,a);break e}}throw t=se(e)||e,Error(d(306,t,""))}}return t;case 0:return cr(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,i=Dn(n,t.pendingProps),Bc(e,t,n,i,a);case 3:e:{if(ke(t,t.stateNode.containerInfo),e===null)throw Error(d(387));n=t.pendingProps;var l=t.memoizedState;i=l.element,Ds(e,t),ti(t,n,null,a);var r=t.memoizedState;if(n=r.cache,tn(t,dt,n),n!==l.cache&&Cs(t,[dt],a,!0),ei(),n=r.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=Uc(e,t,n,a);break e}else if(n!==i){i=oa(Error(d(424)),t),$o(i),t=Uc(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Qe=ua(e.firstChild),vt=t,Ye=!0,Pa=null,sa=!0,a=Yd(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Mn(),n===i){t=La(e,t,a);break e}kt(e,t,n,a)}t=t.child}return t;case 26:return ml(e,t),e===null?(a=Xh(t.type,null,t.pendingProps,null))?t.memoizedState=a:Ye||(a=t.type,e=t.pendingProps,n=Ml(ie.current).createElement(a),n[F]=t,n[ye]=e,It(n,a,e),gt(n),t.stateNode=n):t.memoizedState=Xh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Yt(t),e===null&&Ye&&(n=t.stateNode=Gh(t.type,t.pendingProps,ie.current),vt=t,sa=!0,i=Qe,yn(t.type)?(Jr=i,Qe=ua(n.firstChild)):Qe=i),kt(e,t,t.pendingProps.children,a),ml(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Ye&&((i=n=Qe)&&(n=Dy(n,t.type,t.pendingProps,sa),n!==null?(t.stateNode=n,vt=t,Qe=ua(n.firstChild),sa=!1,i=!0):i=!1),i||en(t)),Yt(t),i=t.type,l=t.pendingProps,r=e!==null?e.memoizedProps:null,n=l.children,Gr(i,l)?n=null:r!==null&&Gr(i,r)&&(t.flags|=32),t.memoizedState!==null&&(i=Fs(e,t,Pf,null,null,a),xi._currentValue=i),ml(e,t),kt(e,t,n,a),t.child;case 6:return e===null&&Ye&&((e=a=Qe)&&(a=Ry(a,t.pendingProps,sa),a!==null?(t.stateNode=a,vt=t,Qe=null,e=!0):e=!1),e||en(t)),null;case 13:return zc(e,t,a);case 4:return ke(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Vn(t,null,n,a):kt(e,t,n,a),t.child;case 11:return Ac(e,t,t.type,t.pendingProps,a);case 7:return kt(e,t,t.pendingProps,a),t.child;case 8:return kt(e,t,t.pendingProps.children,a),t.child;case 12:return kt(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,tn(t,t.type,n.value),kt(e,t,n.children,a),t.child;case 9:return i=t.type._context,n=t.pendingProps.children,Cn(t),i=xt(i),n=n(i),t.flags|=1,kt(e,t,n,a),t.child;case 14:return Sc(e,t,t.type,t.pendingProps,a);case 15:return Tc(e,t,t.type,t.pendingProps,a);case 19:return _c(e,t,a);case 31:return sy(e,t,a);case 22:return Yc(e,t,a,t.pendingProps);case 24:return Cn(t),n=xt(dt),e===null?(i=zs(),i===null&&(i=$e,l=Bs(),i.pooledCache=l,l.refCount++,l!==null&&(i.pooledCacheLanes|=a),i=l),t.memoizedState={parent:n,cache:i},_s(t),tn(t,dt,i)):((e.lanes&a)!==0&&(Ds(e,t),ti(t,null,null,a),ei()),i=e.memoizedState,l=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),tn(t,dt,n)):(n=l.cache,tn(t,dt,n),n!==i.cache&&Cs(t,[dt],a,!0))),kt(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function Ha(e){e.flags|=4}function wr(e,t,a,n,i){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(ch())e.flags|=8192;else throw zn=Zi,Vs}else e.flags&=-16777217}function Rc(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!em(t))if(ch())e.flags|=8192;else throw zn=Zi,Vs}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ya():536870912,e.lanes|=t,Io|=t)}function si(e,t){if(!Ye)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Je(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function uy(e,t,a){var n=t.pendingProps;switch(Ss(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(t),null;case 1:return Je(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ra(dt),je(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(uo(t)?Ha(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ys())),Je(t),null;case 26:var i=t.type,l=t.memoizedState;return e===null?(Ha(t),l!==null?(Je(t),Rc(t,l)):(Je(t),wr(t,i,null,n,a))):l?l!==e.memoizedState?(Ha(t),Je(t),Rc(t,l)):(Je(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&Ha(t),Je(t),wr(t,i,e,n,a)),null;case 27:if(ze(t),a=ie.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Ha(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return Je(t),null}e=Z.current,uo(t)?bd(t):(e=Gh(i,n,a),t.stateNode=e,Ha(t))}return Je(t),null;case 5:if(ze(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Ha(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return Je(t),null}if(l=Z.current,uo(t))bd(t);else{var r=Ml(ie.current);switch(l){case 1:l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":l=r.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}l[F]=t,l[ye]=n;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)l.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=l;e:switch(It(l,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Ha(t)}}return Je(t),wr(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Ha(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(d(166));if(e=ie.current,uo(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,i=vt,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}e[F]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||zh(e.nodeValue,a)),e||en(t,!0)}else e=Ml(e).createTextNode(n),e[F]=t,t.stateNode=e}return Je(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=uo(t),a!==null){if(e===null){if(!n)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[F]=t}else Mn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Je(t),e=!1}else a=Ys(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Kt(t),t):(Kt(t),null);if((t.flags&128)!==0)throw Error(d(558))}return Je(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=uo(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(d(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(d(317));i[F]=t}else Mn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Je(t),i=!1}else i=Ys(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Kt(t),t):(Kt(t),null)}return Kt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==i&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),yl(t,t.updateQueue),Je(t),null);case 4:return je(),e===null&&qr(t.stateNode.containerInfo),Je(t),null;case 10:return Ra(t.type),Je(t),null;case 19:if(A(lt),n=t.memoizedState,n===null)return Je(t),null;if(i=(t.flags&128)!==0,l=n.rendering,l===null)if(i)si(n,!1);else{if(ot!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=al(e),l!==null){for(t.flags|=128,si(n,!1),e=l.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)md(a,e),a=a.sibling;return U(lt,lt.current&1|2),Ye&&_a(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Pe()>vl&&(t.flags|=128,i=!0,si(n,!1),t.lanes=4194304)}else{if(!i)if(e=al(l),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),si(n,!0),n.tail===null&&n.tailMode==="hidden"&&!l.alternate&&!Ye)return Je(t),null}else 2*Pe()-n.renderingStartTime>vl&&a!==536870912&&(t.flags|=128,i=!0,si(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Pe(),e.sibling=null,a=lt.current,U(lt,i?a&1|2:a&1),Ye&&_a(t,n.treeForkCount),e):(Je(t),null);case 22:case 23:return Kt(t),Ls(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Je(t),t.subtreeFlags&6&&(t.flags|=8192)):Je(t),a=t.updateQueue,a!==null&&yl(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&A(Bn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ra(dt),Je(t),null;case 25:return null;case 30:return null}throw Error(d(156,t.tag))}function dy(e,t){switch(Ss(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ra(dt),je(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ze(t),null;case 31:if(t.memoizedState!==null){if(Kt(t),t.alternate===null)throw Error(d(340));Mn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Kt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));Mn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return A(lt),null;case 4:return je(),null;case 10:return Ra(t.type),null;case 22:case 23:return Kt(t),Ls(),e!==null&&A(Bn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ra(dt),null;case 25:return null;default:return null}}function Oc(e,t){switch(Ss(t),t.tag){case 3:Ra(dt),je();break;case 26:case 27:case 5:ze(t);break;case 4:je();break;case 31:t.memoizedState!==null&&Kt(t);break;case 13:Kt(t);break;case 19:A(lt);break;case 10:Ra(t.type);break;case 22:case 23:Kt(t),Ls(),e!==null&&A(Bn);break;case 24:Ra(dt)}}function ri(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){n=void 0;var l=a.create,r=a.inst;n=l(),r.destroy=n}a=a.next}while(a!==i)}}catch(u){Oe(t,t.return,u)}}function rn(e,t,a){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var l=i.next;n=l;do{if((n.tag&e)===e){var r=n.inst,u=r.destroy;if(u!==void 0){r.destroy=void 0,i=t;var y=a,j=u;try{j()}catch(B){Oe(i,y,B)}}}n=n.next}while(n!==l)}}catch(B){Oe(t,t.return,B)}}function qc(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Ed(t,a)}catch(n){Oe(e,e.return,n)}}}function Lc(e,t,a){a.props=Dn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){Oe(e,t,n)}}function ui(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(i){Oe(e,t,i)}}function Aa(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){Oe(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){Oe(e,t,i)}else a.current=null}function Hc(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){Oe(e,e.return,i)}}function vr(e,t,a){try{var n=e.stateNode;Cy(n,e.type,a,t),n[ye]=t}catch(i){Oe(e,e.return,i)}}function Wc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&yn(e.type)||e.tag===4}function xr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Wc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&yn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function kr(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Ua));else if(n!==4&&(n===27&&yn(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(kr(e,t,a),e=e.sibling;e!==null;)kr(e,t,a),e=e.sibling}function pl(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&yn(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(pl(e,t,a),e=e.sibling;e!==null;)pl(e,t,a),e=e.sibling}function Fc(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);It(t,n,a),t[F]=e,t[ye]=a}catch(l){Oe(e,e.return,l)}}var Wa=!1,mt=!1,Ir=!1,Gc=typeof WeakSet=="function"?WeakSet:Set,bt=null;function cy(e,t){if(e=e.containerInfo,Wr=_l,e=od(e),ps(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var r=0,u=-1,y=-1,j=0,B=0,D=e,S=null;t:for(;;){for(var E;D!==a||i!==0&&D.nodeType!==3||(u=r+i),D!==l||n!==0&&D.nodeType!==3||(y=r+n),D.nodeType===3&&(r+=D.nodeValue.length),(E=D.firstChild)!==null;)S=D,D=E;for(;;){if(D===e)break t;if(S===a&&++j===i&&(u=r),S===l&&++B===n&&(y=r),(E=D.nextSibling)!==null)break;D=S,S=D.parentNode}D=E}a=u===-1||y===-1?null:{start:u,end:y}}else a=null}a=a||{start:0,end:0}}else a=null;for(Fr={focusedElem:e,selectionRange:a},_l=!1,bt=t;bt!==null;)if(t=bt,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,bt=e;else for(;bt!==null;){switch(t=bt,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)i=e[a],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,a=t,i=l.memoizedProps,l=l.memoizedState,n=a.stateNode;try{var ne=Dn(a.type,i);e=n.getSnapshotBeforeUpdate(ne,l),n.__reactInternalSnapshotBeforeUpdate=e}catch(me){Oe(a,a.return,me)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)$r(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":$r(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(d(163))}if(e=t.sibling,e!==null){e.return=t.return,bt=e;break}bt=t.return}}function Kc(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ga(e,a),n&4&&ri(5,a);break;case 1:if(Ga(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(r){Oe(a,a.return,r)}else{var i=Dn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Oe(a,a.return,r)}}n&64&&qc(a),n&512&&ui(a,a.return);break;case 3:if(Ga(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Ed(e,t)}catch(r){Oe(a,a.return,r)}}break;case 27:t===null&&n&4&&Fc(a);case 26:case 5:Ga(e,a),t===null&&n&4&&Hc(a),n&512&&ui(a,a.return);break;case 12:Ga(e,a);break;case 31:Ga(e,a),n&4&&Qc(e,a);break;case 13:Ga(e,a),n&4&&Jc(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=vy.bind(null,a),Oy(e,a))));break;case 22:if(n=a.memoizedState!==null||Wa,!n){t=t!==null&&t.memoizedState!==null||mt,i=Wa;var l=mt;Wa=n,(mt=t)&&!l?Ka(e,a,(a.subtreeFlags&8772)!==0):Ga(e,a),Wa=i,mt=l}break;case 30:break;default:Ga(e,a)}}function $c(e){var t=e.alternate;t!==null&&(e.alternate=null,$c(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Pl(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var et=null,Vt=!1;function Fa(e,t,a){for(a=a.child;a!==null;)Xc(e,t,a),a=a.sibling}function Xc(e,t,a){if(it&&typeof it.onCommitFiberUnmount=="function")try{it.onCommitFiberUnmount(ft,a)}catch{}switch(a.tag){case 26:mt||Aa(a,t),Fa(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:mt||Aa(a,t);var n=et,i=Vt;yn(a.type)&&(et=a.stateNode,Vt=!1),Fa(e,t,a),bi(a.stateNode),et=n,Vt=i;break;case 5:mt||Aa(a,t);case 6:if(n=et,i=Vt,et=null,Fa(e,t,a),et=n,Vt=i,et!==null)if(Vt)try{(et.nodeType===9?et.body:et.nodeName==="HTML"?et.ownerDocument.body:et).removeChild(a.stateNode)}catch(l){Oe(a,t,l)}else try{et.removeChild(a.stateNode)}catch(l){Oe(a,t,l)}break;case 18:et!==null&&(Vt?(e=et,qh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Eo(e)):qh(et,a.stateNode));break;case 4:n=et,i=Vt,et=a.stateNode.containerInfo,Vt=!0,Fa(e,t,a),et=n,Vt=i;break;case 0:case 11:case 14:case 15:rn(2,a,t),mt||rn(4,a,t),Fa(e,t,a);break;case 1:mt||(Aa(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Lc(a,t,n)),Fa(e,t,a);break;case 21:Fa(e,t,a);break;case 22:mt=(n=mt)||a.memoizedState!==null,Fa(e,t,a),mt=n;break;default:Fa(e,t,a)}}function Qc(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Eo(e)}catch(a){Oe(t,t.return,a)}}}function Jc(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Eo(e)}catch(a){Oe(t,t.return,a)}}function hy(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Gc),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Gc),t;default:throw Error(d(435,e.tag))}}function gl(e,t){var a=hy(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var i=xy.bind(null,e,n);n.then(i,i)}})}function _t(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],l=e,r=t,u=r;e:for(;u!==null;){switch(u.tag){case 27:if(yn(u.type)){et=u.stateNode,Vt=!1;break e}break;case 5:et=u.stateNode,Vt=!1;break e;case 3:case 4:et=u.stateNode.containerInfo,Vt=!0;break e}u=u.return}if(et===null)throw Error(d(160));Xc(l,r,i),et=null,Vt=!1,l=i.alternate,l!==null&&(l.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Zc(t,e),t=t.sibling}var ga=null;function Zc(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:_t(t,e),Dt(e),n&4&&(rn(3,e,e.return),ri(3,e),rn(5,e,e.return));break;case 1:_t(t,e),Dt(e),n&512&&(mt||a===null||Aa(a,a.return)),n&64&&Wa&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=ga;if(_t(t,e),Dt(e),n&512&&(mt||a===null||Aa(a,a.return)),n&4){var l=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":l=i.getElementsByTagName("title")[0],(!l||l[Vo]||l[F]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=i.createElement(n),i.head.insertBefore(l,i.querySelector("head > title"))),It(l,n,a),l[F]=e,gt(l),n=l;break e;case"link":var r=Zh("link","href",i).get(n+(a.href||""));if(r){for(var u=0;u<r.length;u++)if(l=r[u],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(u,1);break t}}l=i.createElement(n),It(l,n,a),i.head.appendChild(l);break;case"meta":if(r=Zh("meta","content",i).get(n+(a.content||""))){for(u=0;u<r.length;u++)if(l=r[u],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(u,1);break t}}l=i.createElement(n),It(l,n,a),i.head.appendChild(l);break;default:throw Error(d(468,n))}l[F]=e,gt(l),n=l}e.stateNode=n}else Ph(i,e.type,e.stateNode);else e.stateNode=Jh(i,n,e.memoizedProps);else l!==n?(l===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):l.count--,n===null?Ph(i,e.type,e.stateNode):Jh(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&vr(e,e.memoizedProps,a.memoizedProps)}break;case 27:_t(t,e),Dt(e),n&512&&(mt||a===null||Aa(a,a.return)),a!==null&&n&4&&vr(e,e.memoizedProps,a.memoizedProps);break;case 5:if(_t(t,e),Dt(e),n&512&&(mt||a===null||Aa(a,a.return)),e.flags&32){i=e.stateNode;try{Pn(i,"")}catch(ne){Oe(e,e.return,ne)}}n&4&&e.stateNode!=null&&(i=e.memoizedProps,vr(e,i,a!==null?a.memoizedProps:i)),n&1024&&(Ir=!0);break;case 6:if(_t(t,e),Dt(e),n&4){if(e.stateNode===null)throw Error(d(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(ne){Oe(e,e.return,ne)}}break;case 3:if(Bl=null,i=ga,ga=El(t.containerInfo),_t(t,e),ga=i,Dt(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Eo(t.containerInfo)}catch(ne){Oe(e,e.return,ne)}Ir&&(Ir=!1,Pc(e));break;case 4:n=ga,ga=El(e.stateNode.containerInfo),_t(t,e),Dt(e),ga=n;break;case 12:_t(t,e),Dt(e);break;case 31:_t(t,e),Dt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,gl(e,n)));break;case 13:_t(t,e),Dt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(wl=Pe()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,gl(e,n)));break;case 22:i=e.memoizedState!==null;var y=a!==null&&a.memoizedState!==null,j=Wa,B=mt;if(Wa=j||i,mt=B||y,_t(t,e),mt=B,Wa=j,Dt(e),n&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(a===null||y||Wa||mt||Rn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){y=a=t;try{if(l=y.stateNode,i)r=l.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{u=y.stateNode;var D=y.memoizedProps.style,S=D!=null&&D.hasOwnProperty("display")?D.display:null;u.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(ne){Oe(y,y.return,ne)}}}else if(t.tag===6){if(a===null){y=t;try{y.stateNode.nodeValue=i?"":y.memoizedProps}catch(ne){Oe(y,y.return,ne)}}}else if(t.tag===18){if(a===null){y=t;try{var E=y.stateNode;i?Lh(E,!0):Lh(y.stateNode,!1)}catch(ne){Oe(y,y.return,ne)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,gl(e,a))));break;case 19:_t(t,e),Dt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,gl(e,n)));break;case 30:break;case 21:break;default:_t(t,e),Dt(e)}}function Dt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Wc(n)){a=n;break}n=n.return}if(a==null)throw Error(d(160));switch(a.tag){case 27:var i=a.stateNode,l=xr(e);pl(e,l,i);break;case 5:var r=a.stateNode;a.flags&32&&(Pn(r,""),a.flags&=-33);var u=xr(e);pl(e,u,r);break;case 3:case 4:var y=a.stateNode.containerInfo,j=xr(e);kr(e,j,y);break;default:throw Error(d(161))}}catch(B){Oe(e,e.return,B)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pc(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pc(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ga(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Kc(e,t.alternate,t),t=t.sibling}function Rn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:rn(4,t,t.return),Rn(t);break;case 1:Aa(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&Lc(t,t.return,a),Rn(t);break;case 27:bi(t.stateNode);case 26:case 5:Aa(t,t.return),Rn(t);break;case 22:t.memoizedState===null&&Rn(t);break;case 30:Rn(t);break;default:Rn(t)}e=e.sibling}}function Ka(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,i=e,l=t,r=l.flags;switch(l.tag){case 0:case 11:case 15:Ka(i,l,a),ri(4,l);break;case 1:if(Ka(i,l,a),n=l,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(j){Oe(n,n.return,j)}if(n=l,i=n.updateQueue,i!==null){var u=n.stateNode;try{var y=i.shared.hiddenCallbacks;if(y!==null)for(i.shared.hiddenCallbacks=null,i=0;i<y.length;i++)Md(y[i],u)}catch(j){Oe(n,n.return,j)}}a&&r&64&&qc(l),ui(l,l.return);break;case 27:Fc(l);case 26:case 5:Ka(i,l,a),a&&n===null&&r&4&&Hc(l),ui(l,l.return);break;case 12:Ka(i,l,a);break;case 31:Ka(i,l,a),a&&r&4&&Qc(i,l);break;case 13:Ka(i,l,a),a&&r&4&&Jc(i,l);break;case 22:l.memoizedState===null&&Ka(i,l,a),ui(l,l.return);break;case 30:break;default:Ka(i,l,a)}t=t.sibling}}function jr(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Xo(a))}function Nr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Xo(e))}function ba(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)eh(e,t,a,n),t=t.sibling}function eh(e,t,a,n){var i=t.flags;switch(t.tag){case 0:case 11:case 15:ba(e,t,a,n),i&2048&&ri(9,t);break;case 1:ba(e,t,a,n);break;case 3:ba(e,t,a,n),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Xo(e)));break;case 12:if(i&2048){ba(e,t,a,n),e=t.stateNode;try{var l=t.memoizedProps,r=l.id,u=l.onPostCommit;typeof u=="function"&&u(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(y){Oe(t,t.return,y)}}else ba(e,t,a,n);break;case 31:ba(e,t,a,n);break;case 13:ba(e,t,a,n);break;case 23:break;case 22:l=t.stateNode,r=t.alternate,t.memoizedState!==null?l._visibility&2?ba(e,t,a,n):di(e,t):l._visibility&2?ba(e,t,a,n):(l._visibility|=2,vo(e,t,a,n,(t.subtreeFlags&10256)!==0||!1)),i&2048&&jr(r,t);break;case 24:ba(e,t,a,n),i&2048&&Nr(t.alternate,t);break;default:ba(e,t,a,n)}}function vo(e,t,a,n,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,r=t,u=a,y=n,j=r.flags;switch(r.tag){case 0:case 11:case 15:vo(l,r,u,y,i),ri(8,r);break;case 23:break;case 22:var B=r.stateNode;r.memoizedState!==null?B._visibility&2?vo(l,r,u,y,i):di(l,r):(B._visibility|=2,vo(l,r,u,y,i)),i&&j&2048&&jr(r.alternate,r);break;case 24:vo(l,r,u,y,i),i&&j&2048&&Nr(r.alternate,r);break;default:vo(l,r,u,y,i)}t=t.sibling}}function di(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,i=n.flags;switch(n.tag){case 22:di(a,n),i&2048&&jr(n.alternate,n);break;case 24:di(a,n),i&2048&&Nr(n.alternate,n);break;default:di(a,n)}t=t.sibling}}var ci=8192;function xo(e,t,a){if(e.subtreeFlags&ci)for(e=e.child;e!==null;)th(e,t,a),e=e.sibling}function th(e,t,a){switch(e.tag){case 26:xo(e,t,a),e.flags&ci&&e.memoizedState!==null&&Zy(a,ga,e.memoizedState,e.memoizedProps);break;case 5:xo(e,t,a);break;case 3:case 4:var n=ga;ga=El(e.stateNode.containerInfo),xo(e,t,a),ga=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=ci,ci=16777216,xo(e,t,a),ci=n):xo(e,t,a));break;default:xo(e,t,a)}}function ah(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function hi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];bt=n,oh(n,e)}ah(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)nh(e),e=e.sibling}function nh(e){switch(e.tag){case 0:case 11:case 15:hi(e),e.flags&2048&&rn(9,e,e.return);break;case 3:hi(e);break;case 12:hi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,bl(e)):hi(e);break;default:hi(e)}}function bl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];bt=n,oh(n,e)}ah(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:rn(8,t,t.return),bl(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,bl(t));break;default:bl(t)}e=e.sibling}}function oh(e,t){for(;bt!==null;){var a=bt;switch(a.tag){case 0:case 11:case 15:rn(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Xo(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,bt=n;else e:for(a=e;bt!==null;){n=bt;var i=n.sibling,l=n.return;if($c(n),n===a){bt=null;break e}if(i!==null){i.return=l,bt=i;break e}bt=l}}}var my={getCacheForType:function(e){var t=xt(dt),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return xt(dt).controller.signal}},fy=typeof WeakMap=="function"?WeakMap:Map,Ve=0,$e=null,Ne=null,Se=0,Re=0,$t=null,un=!1,ko=!1,Ar=!1,$a=0,ot=0,dn=0,On=0,Sr=0,Xt=0,Io=0,mi=null,Rt=null,Tr=!1,wl=0,ih=0,vl=1/0,xl=null,cn=null,yt=0,hn=null,jo=null,Xa=0,Yr=0,Mr=null,lh=null,fi=0,Er=null;function Qt(){return(Ve&2)!==0&&Se!==0?Se&-Se:T.T!==null?_r():Ht()}function sh(){if(Xt===0)if((Se&536870912)===0||Ye){var e=ka;ka<<=1,(ka&3932160)===0&&(ka=262144),Xt=e}else Xt=536870912;return e=Gt.current,e!==null&&(e.flags|=32),Xt}function Ot(e,t,a){(e===$e&&(Re===2||Re===9)||e.cancelPendingCommit!==null)&&(No(e,0),mn(e,Se,Xt,!1)),Ca(e,a),((Ve&2)===0||e!==$e)&&(e===$e&&((Ve&2)===0&&(On|=a),ot===4&&mn(e,Se,Xt,!1)),Sa(e))}function rh(e,t,a){if((Ve&6)!==0)throw Error(d(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Ia(e,t),i=n?gy(e,t):Br(e,t,!0),l=n;do{if(i===0){ko&&!n&&mn(e,t,0,!1);break}else{if(a=e.current.alternate,l&&!yy(a)){i=Br(e,t,!1),l=!1;continue}if(i===2){if(l=t,e.errorRecoveryDisabledLanes&l)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var u=e;i=mi;var y=u.current.memoizedState.isDehydrated;if(y&&(No(u,r).flags|=256),r=Br(u,r,!1),r!==2){if(Ar&&!y){u.errorRecoveryDisabledLanes|=l,On|=l,i=4;break e}l=Rt,Rt=i,l!==null&&(Rt===null?Rt=l:Rt.push.apply(Rt,l))}i=r}if(l=!1,i!==2)continue}}if(i===1){No(e,0),mn(e,t,0,!0);break}e:{switch(n=e,l=i,l){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t)break;case 6:mn(n,t,Xt,!un);break e;case 2:Rt=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(i=wl+300-Pe(),10<i)){if(mn(n,t,Xt,!un),Ut(n,0,!0)!==0)break e;Xa=t,n.timeoutHandle=Rh(uh.bind(null,n,a,Rt,xl,Tr,t,Xt,On,Io,un,l,"Throttled",-0,0),i);break e}uh(n,a,Rt,xl,Tr,t,Xt,On,Io,un,l,null,-0,0)}}break}while(!0);Sa(e)}function uh(e,t,a,n,i,l,r,u,y,j,B,D,S,E){if(e.timeoutHandle=-1,D=t.subtreeFlags,D&8192||(D&16785408)===16785408){D={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ua},th(t,l,D);var ne=(l&62914560)===l?wl-Pe():(l&4194048)===l?ih-Pe():0;if(ne=Py(D,ne),ne!==null){Xa=l,e.cancelPendingCommit=ne(gh.bind(null,e,t,l,a,n,i,r,u,y,B,D,null,S,E)),mn(e,l,r,!j);return}}gh(e,t,l,a,n,i,r,u,y)}function yy(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],l=i.getSnapshot;i=i.value;try{if(!Wt(l(),i))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function mn(e,t,a,n){t&=~Sr,t&=~On,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var i=t;0<i;){var l=31-He(i),r=1<<l;n[l]=-1,i&=~r}a!==0&&Kn(e,a,t)}function kl(){return(Ve&6)===0?(yi(0),!1):!0}function Cr(){if(Ne!==null){if(Re===0)var e=Ne.return;else e=Ne,Da=En=null,$s(e),yo=null,Jo=0,e=Ne;for(;e!==null;)Oc(e.alternate,e),e=e.return;Ne=null}}function No(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,zy(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Xa=0,Cr(),$e=e,Ne=a=Va(e.current,null),Se=t,Re=0,$t=null,un=!1,ko=Ia(e,t),Ar=!1,Io=Xt=Sr=On=dn=ot=0,Rt=mi=null,Tr=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-He(n),l=1<<i;t|=e[i],n&=~l}return $a=t,Hi(),a}function dh(e,t){we=null,T.H=ii,t===fo||t===Ji?(t=Ad(),Re=3):t===Vs?(t=Ad(),Re=4):Re=t===dr?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,$t=t,Ne===null&&(ot=1,cl(e,oa(t,e.current)))}function ch(){var e=Gt.current;return e===null?!0:(Se&4194048)===Se?ra===null:(Se&62914560)===Se||(Se&536870912)!==0?e===ra:!1}function hh(){var e=T.H;return T.H=ii,e===null?ii:e}function mh(){var e=T.A;return T.A=my,e}function Il(){ot=4,un||(Se&4194048)!==Se&&Gt.current!==null||(ko=!0),(dn&134217727)===0&&(On&134217727)===0||$e===null||mn($e,Se,Xt,!1)}function Br(e,t,a){var n=Ve;Ve|=2;var i=hh(),l=mh();($e!==e||Se!==t)&&(xl=null,No(e,t)),t=!1;var r=ot;e:do try{if(Re!==0&&Ne!==null){var u=Ne,y=$t;switch(Re){case 8:Cr(),r=6;break e;case 3:case 2:case 9:case 6:Gt.current===null&&(t=!0);var j=Re;if(Re=0,$t=null,Ao(e,u,y,j),a&&ko){r=0;break e}break;default:j=Re,Re=0,$t=null,Ao(e,u,y,j)}}py(),r=ot;break}catch(B){dh(e,B)}while(!0);return t&&e.shellSuspendCounter++,Da=En=null,Ve=n,T.H=i,T.A=l,Ne===null&&($e=null,Se=0,Hi()),r}function py(){for(;Ne!==null;)fh(Ne)}function gy(e,t){var a=Ve;Ve|=2;var n=hh(),i=mh();$e!==e||Se!==t?(xl=null,vl=Pe()+500,No(e,t)):ko=Ia(e,t);e:do try{if(Re!==0&&Ne!==null){t=Ne;var l=$t;t:switch(Re){case 1:Re=0,$t=null,Ao(e,t,l,1);break;case 2:case 9:if(jd(l)){Re=0,$t=null,yh(t);break}t=function(){Re!==2&&Re!==9||$e!==e||(Re=7),Sa(e)},l.then(t,t);break e;case 3:Re=7;break e;case 4:Re=5;break e;case 7:jd(l)?(Re=0,$t=null,yh(t)):(Re=0,$t=null,Ao(e,t,l,7));break;case 5:var r=null;switch(Ne.tag){case 26:r=Ne.memoizedState;case 5:case 27:var u=Ne;if(r?em(r):u.stateNode.complete){Re=0,$t=null;var y=u.sibling;if(y!==null)Ne=y;else{var j=u.return;j!==null?(Ne=j,jl(j)):Ne=null}break t}}Re=0,$t=null,Ao(e,t,l,5);break;case 6:Re=0,$t=null,Ao(e,t,l,6);break;case 8:Cr(),ot=6;break e;default:throw Error(d(462))}}by();break}catch(B){dh(e,B)}while(!0);return Da=En=null,T.H=n,T.A=i,Ve=a,Ne!==null?0:($e=null,Se=0,Hi(),ot)}function by(){for(;Ne!==null&&!va();)fh(Ne)}function fh(e){var t=Dc(e.alternate,e,$a);e.memoizedProps=e.pendingProps,t===null?jl(e):Ne=t}function yh(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Cc(a,t,t.pendingProps,t.type,void 0,Se);break;case 11:t=Cc(a,t,t.pendingProps,t.type.render,t.ref,Se);break;case 5:$s(t);default:Oc(a,t),t=Ne=md(t,$a),t=Dc(a,t,$a)}e.memoizedProps=e.pendingProps,t===null?jl(e):Ne=t}function Ao(e,t,a,n){Da=En=null,$s(t),yo=null,Jo=0;var i=t.return;try{if(ly(e,i,t,a,Se)){ot=1,cl(e,oa(a,e.current)),Ne=null;return}}catch(l){if(i!==null)throw Ne=i,l;ot=1,cl(e,oa(a,e.current)),Ne=null;return}t.flags&32768?(Ye||n===1?e=!0:ko||(Se&536870912)!==0?e=!1:(un=e=!0,(n===2||n===9||n===3||n===6)&&(n=Gt.current,n!==null&&n.tag===13&&(n.flags|=16384))),ph(t,e)):jl(t)}function jl(e){var t=e;do{if((t.flags&32768)!==0){ph(t,un);return}e=t.return;var a=uy(t.alternate,t,$a);if(a!==null){Ne=a;return}if(t=t.sibling,t!==null){Ne=t;return}Ne=t=e}while(t!==null);ot===0&&(ot=5)}function ph(e,t){do{var a=dy(e.alternate,e);if(a!==null){a.flags&=32767,Ne=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){Ne=e;return}Ne=e=a}while(e!==null);ot=6,Ne=null}function gh(e,t,a,n,i,l,r,u,y){e.cancelPendingCommit=null;do Nl();while(yt!==0);if((Ve&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));if(l=t.lanes|t.childLanes,l|=xs,Gn(e,a,l,r,u,y),e===$e&&(Ne=$e=null,Se=0),jo=t,hn=e,Xa=a,Yr=l,Mr=i,lh=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,ky(fa,function(){return kh(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=T.T,T.T=null,i=O.p,O.p=2,r=Ve,Ve|=4;try{cy(e,t,a)}finally{Ve=r,O.p=i,T.T=n}}yt=1,bh(),wh(),vh()}}function bh(){if(yt===1){yt=0;var e=hn,t=jo,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=T.T,T.T=null;var n=O.p;O.p=2;var i=Ve;Ve|=4;try{Zc(t,e);var l=Fr,r=od(e.containerInfo),u=l.focusedElem,y=l.selectionRange;if(r!==u&&u&&u.ownerDocument&&nd(u.ownerDocument.documentElement,u)){if(y!==null&&ps(u)){var j=y.start,B=y.end;if(B===void 0&&(B=j),"selectionStart"in u)u.selectionStart=j,u.selectionEnd=Math.min(B,u.value.length);else{var D=u.ownerDocument||document,S=D&&D.defaultView||window;if(S.getSelection){var E=S.getSelection(),ne=u.textContent.length,me=Math.min(y.start,ne),Ge=y.end===void 0?me:Math.min(y.end,ne);!E.extend&&me>Ge&&(r=Ge,Ge=me,me=r);var v=ad(u,me),g=ad(u,Ge);if(v&&g&&(E.rangeCount!==1||E.anchorNode!==v.node||E.anchorOffset!==v.offset||E.focusNode!==g.node||E.focusOffset!==g.offset)){var I=D.createRange();I.setStart(v.node,v.offset),E.removeAllRanges(),me>Ge?(E.addRange(I),E.extend(g.node,g.offset)):(I.setEnd(g.node,g.offset),E.addRange(I))}}}}for(D=[],E=u;E=E.parentNode;)E.nodeType===1&&D.push({element:E,left:E.scrollLeft,top:E.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<D.length;u++){var V=D[u];V.element.scrollLeft=V.left,V.element.scrollTop=V.top}}_l=!!Wr,Fr=Wr=null}finally{Ve=i,O.p=n,T.T=a}}e.current=t,yt=2}}function wh(){if(yt===2){yt=0;var e=hn,t=jo,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=T.T,T.T=null;var n=O.p;O.p=2;var i=Ve;Ve|=4;try{Kc(e,t.alternate,t)}finally{Ve=i,O.p=n,T.T=a}}yt=3}}function vh(){if(yt===4||yt===3){yt=0,xn();var e=hn,t=jo,a=Xa,n=lh;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?yt=5:(yt=0,jo=hn=null,xh(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(cn=null),De(a),t=t.stateNode,it&&typeof it.onCommitFiberRoot=="function")try{it.onCommitFiberRoot(ft,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=T.T,i=O.p,O.p=2,T.T=null;try{for(var l=e.onRecoverableError,r=0;r<n.length;r++){var u=n[r];l(u.value,{componentStack:u.stack})}}finally{T.T=t,O.p=i}}(Xa&3)!==0&&Nl(),Sa(e),i=e.pendingLanes,(a&261930)!==0&&(i&42)!==0?e===Er?fi++:(fi=0,Er=e):fi=0,yi(0)}}function xh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Xo(t)))}function Nl(){return bh(),wh(),vh(),kh()}function kh(){if(yt!==5)return!1;var e=hn,t=Yr;Yr=0;var a=De(Xa),n=T.T,i=O.p;try{O.p=32>a?32:a,T.T=null,a=Mr,Mr=null;var l=hn,r=Xa;if(yt=0,jo=hn=null,Xa=0,(Ve&6)!==0)throw Error(d(331));var u=Ve;if(Ve|=4,nh(l.current),eh(l,l.current,r,a),Ve=u,yi(0,!1),it&&typeof it.onPostCommitFiberRoot=="function")try{it.onPostCommitFiberRoot(ft,l)}catch{}return!0}finally{O.p=i,T.T=n,xh(e,t)}}function Ih(e,t,a){t=oa(a,t),t=ur(e.stateNode,t,2),e=on(e,t,2),e!==null&&(Ca(e,2),Sa(e))}function Oe(e,t,a){if(e.tag===3)Ih(e,e,a);else for(;t!==null;){if(t.tag===3){Ih(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(cn===null||!cn.has(n))){e=oa(a,e),a=jc(2),n=on(t,a,2),n!==null&&(Nc(a,n,t,e),Ca(n,2),Sa(n));break}}t=t.return}}function Ur(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new fy;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(a)||(Ar=!0,i.add(a),e=wy.bind(null,e,t,a),t.then(e,e))}function wy(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,$e===e&&(Se&a)===a&&(ot===4||ot===3&&(Se&62914560)===Se&&300>Pe()-wl?(Ve&2)===0&&No(e,0):Sr|=a,Io===Se&&(Io=0)),Sa(e)}function jh(e,t){t===0&&(t=ya()),e=Tn(e,t),e!==null&&(Ca(e,t),Sa(e))}function vy(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),jh(e,a)}function xy(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(d(314))}n!==null&&n.delete(t),jh(e,a)}function ky(e,t){return At(e,t)}var Al=null,So=null,zr=!1,Sl=!1,Vr=!1,fn=0;function Sa(e){e!==So&&e.next===null&&(So===null?Al=So=e:So=So.next=e),Sl=!0,zr||(zr=!0,jy())}function yi(e,t){if(!Vr&&Sl){Vr=!0;do for(var a=!1,n=Al;n!==null;){if(e!==0){var i=n.pendingLanes;if(i===0)var l=0;else{var r=n.suspendedLanes,u=n.pingedLanes;l=(1<<31-He(42|e)+1)-1,l&=i&~(r&~u),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(a=!0,Th(n,l))}else l=Se,l=Ut(n,n===$e?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||Ia(n,l)||(a=!0,Th(n,l));n=n.next}while(a);Vr=!1}}function Iy(){Nh()}function Nh(){Sl=zr=!1;var e=0;fn!==0&&Uy()&&(e=fn);for(var t=Pe(),a=null,n=Al;n!==null;){var i=n.next,l=Ah(n,t);l===0?(n.next=null,a===null?Al=i:a.next=i,i===null&&(So=a)):(a=n,(e!==0||(l&3)!==0)&&(Sl=!0)),n=i}yt!==0&&yt!==5||yi(e),fn!==0&&(fn=0)}function Ah(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var r=31-He(l),u=1<<r,y=i[r];y===-1?((u&a)===0||(u&n)!==0)&&(i[r]=ut(u,t)):y<=t&&(e.expiredLanes|=u),l&=~u}if(t=$e,a=Se,a=Ut(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(Re===2||Re===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&ma(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ia(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&ma(n),De(a)){case 2:case 8:a=Ma;break;case 32:a=fa;break;case 268435456:a=_e;break;default:a=fa}return n=Sh.bind(null,e),a=At(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&ma(n),e.callbackPriority=2,e.callbackNode=null,2}function Sh(e,t){if(yt!==0&&yt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Nl()&&e.callbackNode!==a)return null;var n=Se;return n=Ut(e,e===$e?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(rh(e,n,t),Ah(e,Pe()),e.callbackNode!=null&&e.callbackNode===a?Sh.bind(null,e):null)}function Th(e,t){if(Nl())return null;rh(e,t,!0)}function jy(){Vy(function(){(Ve&6)!==0?At(kn,Iy):Nh()})}function _r(){if(fn===0){var e=ho;e===0&&(e=xa,xa<<=1,(xa&261888)===0&&(xa=256)),fn=e}return fn}function Yh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:zi(""+e)}function Mh(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Ny(e,t,a,n,i){if(t==="submit"&&a&&a.stateNode===i){var l=Yh((i[ye]||null).action),r=n.submitter;r&&(t=(t=r[ye]||null)?Yh(t.formAction):r.getAttribute("formAction"),t!==null&&(l=t,r=null));var u=new Ri("action","action",null,n,i);e.push({event:u,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(fn!==0){var y=r?Mh(i,r):new FormData(i);nr(a,{pending:!0,data:y,method:i.method,action:l},null,y)}}else typeof l=="function"&&(u.preventDefault(),y=r?Mh(i,r):new FormData(i),nr(a,{pending:!0,data:y,method:i.method,action:l},l,y))},currentTarget:i}]})}}for(var Dr=0;Dr<vs.length;Dr++){var Rr=vs[Dr],Ay=Rr.toLowerCase(),Sy=Rr[0].toUpperCase()+Rr.slice(1);pa(Ay,"on"+Sy)}pa(sd,"onAnimationEnd"),pa(rd,"onAnimationIteration"),pa(ud,"onAnimationStart"),pa("dblclick","onDoubleClick"),pa("focusin","onFocus"),pa("focusout","onBlur"),pa(Hf,"onTransitionRun"),pa(Wf,"onTransitionStart"),pa(Ff,"onTransitionCancel"),pa(dd,"onTransitionEnd"),Jn("onMouseEnter",["mouseout","mouseover"]),Jn("onMouseLeave",["mouseout","mouseover"]),Jn("onPointerEnter",["pointerout","pointerover"]),Jn("onPointerLeave",["pointerout","pointerover"]),jn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),jn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),jn("onBeforeInput",["compositionend","keypress","textInput","paste"]),jn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),jn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),jn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ty=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(pi));function Eh(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],i=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var r=n.length-1;0<=r;r--){var u=n[r],y=u.instance,j=u.currentTarget;if(u=u.listener,y!==l&&i.isPropagationStopped())break e;l=u,i.currentTarget=j;try{l(i)}catch(B){Li(B)}i.currentTarget=null,l=y}else for(r=0;r<n.length;r++){if(u=n[r],y=u.instance,j=u.currentTarget,u=u.listener,y!==l&&i.isPropagationStopped())break e;l=u,i.currentTarget=j;try{l(i)}catch(B){Li(B)}i.currentTarget=null,l=y}}}}function Ae(e,t){var a=t[ea];a===void 0&&(a=t[ea]=new Set);var n=e+"__bubble";a.has(n)||(Ch(t,e,2,!1),a.add(n))}function Or(e,t,a){var n=0;t&&(n|=4),Ch(a,e,n,t)}var Tl="_reactListening"+Math.random().toString(36).slice(2);function qr(e){if(!e[Tl]){e[Tl]=!0,Nu.forEach(function(a){a!=="selectionchange"&&(Ty.has(a)||Or(a,!1,e),Or(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Tl]||(t[Tl]=!0,Or("selectionchange",!1,t))}}function Ch(e,t,a,n){switch(sm(t)){case 2:var i=ap;break;case 8:i=np;break;default:i=au}a=i.bind(null,t,a,e),i=void 0,!ss||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,a,{capture:!0,passive:i}):e.addEventListener(t,a,!0):i!==void 0?e.addEventListener(t,a,{passive:i}):e.addEventListener(t,a,!1)}function Lr(e,t,a,n,i){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var u=n.stateNode.containerInfo;if(u===i)break;if(r===4)for(r=n.return;r!==null;){var y=r.tag;if((y===3||y===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;u!==null;){if(r=$n(u),r===null)return;if(y=r.tag,y===5||y===6||y===26||y===27){n=l=r;continue e}u=u.parentNode}}n=n.return}_u(function(){var j=l,B=is(a),D=[];e:{var S=cd.get(e);if(S!==void 0){var E=Ri,ne=e;switch(e){case"keypress":if(_i(a)===0)break e;case"keydown":case"keyup":E=xf;break;case"focusin":ne="focus",E=cs;break;case"focusout":ne="blur",E=cs;break;case"beforeblur":case"afterblur":E=cs;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=Ou;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=uf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=jf;break;case sd:case rd:case ud:E=hf;break;case dd:E=Af;break;case"scroll":case"scrollend":E=sf;break;case"wheel":E=Tf;break;case"copy":case"cut":case"paste":E=ff;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=Lu;break;case"toggle":case"beforetoggle":E=Mf}var me=(t&4)!==0,Ge=!me&&(e==="scroll"||e==="scrollend"),v=me?S!==null?S+"Capture":null:S;me=[];for(var g=j,I;g!==null;){var V=g;if(I=V.stateNode,V=V.tag,V!==5&&V!==26&&V!==27||I===null||v===null||(V=Do(g,v),V!=null&&me.push(gi(g,V,I))),Ge)break;g=g.return}0<me.length&&(S=new E(S,ne,null,a,B),D.push({event:S,listeners:me}))}}if((t&7)===0){e:{if(S=e==="mouseover"||e==="pointerover",E=e==="mouseout"||e==="pointerout",S&&a!==os&&(ne=a.relatedTarget||a.fromElement)&&($n(ne)||ne[Ke]))break e;if((E||S)&&(S=B.window===B?B:(S=B.ownerDocument)?S.defaultView||S.parentWindow:window,E?(ne=a.relatedTarget||a.toElement,E=j,ne=ne?$n(ne):null,ne!==null&&(Ge=N(ne),me=ne.tag,ne!==Ge||me!==5&&me!==27&&me!==6)&&(ne=null)):(E=null,ne=j),E!==ne)){if(me=Ou,V="onMouseLeave",v="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(me=Lu,V="onPointerLeave",v="onPointerEnter",g="pointer"),Ge=E==null?S:_o(E),I=ne==null?S:_o(ne),S=new me(V,g+"leave",E,a,B),S.target=Ge,S.relatedTarget=I,V=null,$n(B)===j&&(me=new me(v,g+"enter",ne,a,B),me.target=I,me.relatedTarget=Ge,V=me),Ge=V,E&&ne)t:{for(me=Yy,v=E,g=ne,I=0,V=v;V;V=me(V))I++;V=0;for(var ue=g;ue;ue=me(ue))V++;for(;0<I-V;)v=me(v),I--;for(;0<V-I;)g=me(g),V--;for(;I--;){if(v===g||g!==null&&v===g.alternate){me=v;break t}v=me(v),g=me(g)}me=null}else me=null;E!==null&&Bh(D,S,E,me,!1),ne!==null&&Ge!==null&&Bh(D,Ge,ne,me,!0)}}e:{if(S=j?_o(j):window,E=S.nodeName&&S.nodeName.toLowerCase(),E==="select"||E==="input"&&S.type==="file")var Ce=Qu;else if($u(S))if(Ju)Ce=Of;else{Ce=Df;var oe=_f}else E=S.nodeName,!E||E.toLowerCase()!=="input"||S.type!=="checkbox"&&S.type!=="radio"?j&&ns(j.elementType)&&(Ce=Qu):Ce=Rf;if(Ce&&(Ce=Ce(e,j))){Xu(D,Ce,a,B);break e}oe&&oe(e,S,j),e==="focusout"&&j&&S.type==="number"&&j.memoizedProps.value!=null&&as(S,"number",S.value)}switch(oe=j?_o(j):window,e){case"focusin":($u(oe)||oe.contentEditable==="true")&&(no=oe,gs=j,Go=null);break;case"focusout":Go=gs=no=null;break;case"mousedown":bs=!0;break;case"contextmenu":case"mouseup":case"dragend":bs=!1,id(D,a,B);break;case"selectionchange":if(Lf)break;case"keydown":case"keyup":id(D,a,B)}var ve;if(ms)e:{switch(e){case"compositionstart":var Te="onCompositionStart";break e;case"compositionend":Te="onCompositionEnd";break e;case"compositionupdate":Te="onCompositionUpdate";break e}Te=void 0}else ao?Gu(e,a)&&(Te="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Te="onCompositionStart");Te&&(Hu&&a.locale!=="ko"&&(ao||Te!=="onCompositionStart"?Te==="onCompositionEnd"&&ao&&(ve=Du()):(Ja=B,rs="value"in Ja?Ja.value:Ja.textContent,ao=!0)),oe=Yl(j,Te),0<oe.length&&(Te=new qu(Te,e,null,a,B),D.push({event:Te,listeners:oe}),ve?Te.data=ve:(ve=Ku(a),ve!==null&&(Te.data=ve)))),(ve=Cf?Bf(e,a):Uf(e,a))&&(Te=Yl(j,"onBeforeInput"),0<Te.length&&(oe=new qu("onBeforeInput","beforeinput",null,a,B),D.push({event:oe,listeners:Te}),oe.data=ve)),Ny(D,e,j,a,B)}Eh(D,t)})}function gi(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Yl(e,t){for(var a=t+"Capture",n=[];e!==null;){var i=e,l=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||l===null||(i=Do(e,a),i!=null&&n.unshift(gi(e,i,l)),i=Do(e,t),i!=null&&n.push(gi(e,i,l))),e.tag===3)return n;e=e.return}return[]}function Yy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Bh(e,t,a,n,i){for(var l=t._reactName,r=[];a!==null&&a!==n;){var u=a,y=u.alternate,j=u.stateNode;if(u=u.tag,y!==null&&y===n)break;u!==5&&u!==26&&u!==27||j===null||(y=j,i?(j=Do(a,l),j!=null&&r.unshift(gi(a,j,y))):i||(j=Do(a,l),j!=null&&r.push(gi(a,j,y)))),a=a.return}r.length!==0&&e.push({event:t,listeners:r})}var My=/\r\n?/g,Ey=/\u0000|\uFFFD/g;function Uh(e){return(typeof e=="string"?e:""+e).replace(My,`
`).replace(Ey,"")}function zh(e,t){return t=Uh(t),Uh(e)===t}function Fe(e,t,a,n,i,l){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Pn(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Pn(e,""+n);break;case"className":Bi(e,"class",n);break;case"tabIndex":Bi(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Bi(e,a,n);break;case"style":zu(e,n,l);break;case"data":if(t!=="object"){Bi(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=zi(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(a==="formAction"?(t!=="input"&&Fe(e,t,"name",i.name,i,null),Fe(e,t,"formEncType",i.formEncType,i,null),Fe(e,t,"formMethod",i.formMethod,i,null),Fe(e,t,"formTarget",i.formTarget,i,null)):(Fe(e,t,"encType",i.encType,i,null),Fe(e,t,"method",i.method,i,null),Fe(e,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=zi(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Ua);break;case"onScroll":n!=null&&Ae("scroll",e);break;case"onScrollEnd":n!=null&&Ae("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=zi(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":Ae("beforetoggle",e),Ae("toggle",e),Ci(e,"popover",n);break;case"xlinkActuate":Ba(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ba(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ba(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ba(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ba(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ba(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ba(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ba(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ba(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Ci(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=of.get(a)||a,Ci(e,a,n))}}function Hr(e,t,a,n,i,l){switch(a){case"style":zu(e,n,l);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"children":typeof n=="string"?Pn(e,n):(typeof n=="number"||typeof n=="bigint")&&Pn(e,""+n);break;case"onScroll":n!=null&&Ae("scroll",e);break;case"onScrollEnd":n!=null&&Ae("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Ua);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Au.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),t=a.slice(2,i?a.length-7:void 0),l=e[ye]||null,l=l!=null?l[a]:null,typeof l=="function"&&e.removeEventListener(t,l,i),typeof n=="function")){typeof l!="function"&&l!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,i);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):Ci(e,a,n)}}}function It(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",e),Ae("load",e);var n=!1,i=!1,l;for(l in a)if(a.hasOwnProperty(l)){var r=a[l];if(r!=null)switch(l){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Fe(e,t,l,r,a,null)}}i&&Fe(e,t,"srcSet",a.srcSet,a,null),n&&Fe(e,t,"src",a.src,a,null);return;case"input":Ae("invalid",e);var u=l=r=i=null,y=null,j=null;for(n in a)if(a.hasOwnProperty(n)){var B=a[n];if(B!=null)switch(n){case"name":i=B;break;case"type":r=B;break;case"checked":y=B;break;case"defaultChecked":j=B;break;case"value":l=B;break;case"defaultValue":u=B;break;case"children":case"dangerouslySetInnerHTML":if(B!=null)throw Error(d(137,t));break;default:Fe(e,t,n,B,a,null)}}Eu(e,l,u,y,j,r,i,!1);return;case"select":Ae("invalid",e),n=r=l=null;for(i in a)if(a.hasOwnProperty(i)&&(u=a[i],u!=null))switch(i){case"value":l=u;break;case"defaultValue":r=u;break;case"multiple":n=u;default:Fe(e,t,i,u,a,null)}t=l,a=r,e.multiple=!!n,t!=null?Zn(e,!!n,t,!1):a!=null&&Zn(e,!!n,a,!0);return;case"textarea":Ae("invalid",e),l=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(u=a[r],u!=null))switch(r){case"value":n=u;break;case"defaultValue":i=u;break;case"children":l=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(d(91));break;default:Fe(e,t,r,u,a,null)}Bu(e,n,i,l);return;case"option":for(y in a)if(a.hasOwnProperty(y)&&(n=a[y],n!=null))switch(y){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Fe(e,t,y,n,a,null)}return;case"dialog":Ae("beforetoggle",e),Ae("toggle",e),Ae("cancel",e),Ae("close",e);break;case"iframe":case"object":Ae("load",e);break;case"video":case"audio":for(n=0;n<pi.length;n++)Ae(pi[n],e);break;case"image":Ae("error",e),Ae("load",e);break;case"details":Ae("toggle",e);break;case"embed":case"source":case"link":Ae("error",e),Ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(n=a[j],n!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Fe(e,t,j,n,a,null)}return;default:if(ns(t)){for(B in a)a.hasOwnProperty(B)&&(n=a[B],n!==void 0&&Hr(e,t,B,n,a,void 0));return}}for(u in a)a.hasOwnProperty(u)&&(n=a[u],n!=null&&Fe(e,t,u,n,a,null))}function Cy(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,l=null,r=null,u=null,y=null,j=null,B=null;for(E in a){var D=a[E];if(a.hasOwnProperty(E)&&D!=null)switch(E){case"checked":break;case"value":break;case"defaultValue":y=D;default:n.hasOwnProperty(E)||Fe(e,t,E,null,n,D)}}for(var S in n){var E=n[S];if(D=a[S],n.hasOwnProperty(S)&&(E!=null||D!=null))switch(S){case"type":l=E;break;case"name":i=E;break;case"checked":j=E;break;case"defaultChecked":B=E;break;case"value":r=E;break;case"defaultValue":u=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(d(137,t));break;default:E!==D&&Fe(e,t,S,E,n,D)}}ts(e,r,u,y,j,B,l,i);return;case"select":E=r=u=S=null;for(l in a)if(y=a[l],a.hasOwnProperty(l)&&y!=null)switch(l){case"value":break;case"multiple":E=y;default:n.hasOwnProperty(l)||Fe(e,t,l,null,n,y)}for(i in n)if(l=n[i],y=a[i],n.hasOwnProperty(i)&&(l!=null||y!=null))switch(i){case"value":S=l;break;case"defaultValue":u=l;break;case"multiple":r=l;default:l!==y&&Fe(e,t,i,l,n,y)}t=u,a=r,n=E,S!=null?Zn(e,!!a,S,!1):!!n!=!!a&&(t!=null?Zn(e,!!a,t,!0):Zn(e,!!a,a?[]:"",!1));return;case"textarea":E=S=null;for(u in a)if(i=a[u],a.hasOwnProperty(u)&&i!=null&&!n.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:Fe(e,t,u,null,n,i)}for(r in n)if(i=n[r],l=a[r],n.hasOwnProperty(r)&&(i!=null||l!=null))switch(r){case"value":S=i;break;case"defaultValue":E=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(d(91));break;default:i!==l&&Fe(e,t,r,i,n,l)}Cu(e,S,E);return;case"option":for(var ne in a)if(S=a[ne],a.hasOwnProperty(ne)&&S!=null&&!n.hasOwnProperty(ne))switch(ne){case"selected":e.selected=!1;break;default:Fe(e,t,ne,null,n,S)}for(y in n)if(S=n[y],E=a[y],n.hasOwnProperty(y)&&S!==E&&(S!=null||E!=null))switch(y){case"selected":e.selected=S&&typeof S!="function"&&typeof S!="symbol";break;default:Fe(e,t,y,S,n,E)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var me in a)S=a[me],a.hasOwnProperty(me)&&S!=null&&!n.hasOwnProperty(me)&&Fe(e,t,me,null,n,S);for(j in n)if(S=n[j],E=a[j],n.hasOwnProperty(j)&&S!==E&&(S!=null||E!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(d(137,t));break;default:Fe(e,t,j,S,n,E)}return;default:if(ns(t)){for(var Ge in a)S=a[Ge],a.hasOwnProperty(Ge)&&S!==void 0&&!n.hasOwnProperty(Ge)&&Hr(e,t,Ge,void 0,n,S);for(B in n)S=n[B],E=a[B],!n.hasOwnProperty(B)||S===E||S===void 0&&E===void 0||Hr(e,t,B,S,n,E);return}}for(var v in a)S=a[v],a.hasOwnProperty(v)&&S!=null&&!n.hasOwnProperty(v)&&Fe(e,t,v,null,n,S);for(D in n)S=n[D],E=a[D],!n.hasOwnProperty(D)||S===E||S==null&&E==null||Fe(e,t,D,S,n,E)}function Vh(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function By(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],l=i.transferSize,r=i.initiatorType,u=i.duration;if(l&&u&&Vh(r)){for(r=0,u=i.responseEnd,n+=1;n<a.length;n++){var y=a[n],j=y.startTime;if(j>u)break;var B=y.transferSize,D=y.initiatorType;B&&Vh(D)&&(y=y.responseEnd,r+=B*(y<u?1:(u-j)/(y-j)))}if(--n,t+=8*(l+r)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Wr=null,Fr=null;function Ml(e){return e.nodeType===9?e:e.ownerDocument}function _h(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Dh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Gr(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Kr=null;function Uy(){var e=window.event;return e&&e.type==="popstate"?e===Kr?!1:(Kr=e,!0):(Kr=null,!1)}var Rh=typeof setTimeout=="function"?setTimeout:void 0,zy=typeof clearTimeout=="function"?clearTimeout:void 0,Oh=typeof Promise=="function"?Promise:void 0,Vy=typeof queueMicrotask=="function"?queueMicrotask:typeof Oh<"u"?function(e){return Oh.resolve(null).then(e).catch(_y)}:Rh;function _y(e){setTimeout(function(){throw e})}function yn(e){return e==="head"}function qh(e,t){var a=t,n=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(i),Eo(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")bi(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,bi(a);for(var l=a.firstChild;l;){var r=l.nextSibling,u=l.nodeName;l[Vo]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&l.rel.toLowerCase()==="stylesheet"||a.removeChild(l),l=r}}else a==="body"&&bi(e.ownerDocument.body);a=i}while(a);Eo(t)}function Lh(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function $r(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$r(a),Pl(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Dy(e,t,a,n){for(;e.nodeType===1;){var i=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Vo])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=ua(e.nextSibling),e===null)break}return null}function Ry(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ua(e.nextSibling),e===null))return null;return e}function Hh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ua(e.nextSibling),e===null))return null;return e}function Xr(e){return e.data==="$?"||e.data==="$~"}function Qr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Oy(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function ua(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Jr=null;function Wh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return ua(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Fh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Gh(e,t,a){switch(t=Ml(a),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function bi(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Pl(e)}var da=new Map,Kh=new Set;function El(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Qa=O.d;O.d={f:qy,r:Ly,D:Hy,C:Wy,L:Fy,m:Gy,X:$y,S:Ky,M:Xy};function qy(){var e=Qa.f(),t=kl();return e||t}function Ly(e){var t=Xn(e);t!==null&&t.tag===5&&t.type==="form"?dc(t):Qa.r(e)}var To=typeof document>"u"?null:document;function $h(e,t,a){var n=To;if(n&&typeof t=="string"&&t){var i=aa(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Kh.has(i)||(Kh.add(i),e={rel:e,crossOrigin:a,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),It(t,"link",e),gt(t),n.head.appendChild(t)))}}function Hy(e){Qa.D(e),$h("dns-prefetch",e,null)}function Wy(e,t){Qa.C(e,t),$h("preconnect",e,t)}function Fy(e,t,a){Qa.L(e,t,a);var n=To;if(n&&e&&t){var i='link[rel="preload"][as="'+aa(t)+'"]';t==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+aa(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+aa(a.imageSizes)+'"]')):i+='[href="'+aa(e)+'"]';var l=i;switch(t){case"style":l=Yo(e);break;case"script":l=Mo(e)}da.has(l)||(e=M({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),da.set(l,e),n.querySelector(i)!==null||t==="style"&&n.querySelector(wi(l))||t==="script"&&n.querySelector(vi(l))||(t=n.createElement("link"),It(t,"link",e),gt(t),n.head.appendChild(t)))}}function Gy(e,t){Qa.m(e,t);var a=To;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+aa(n)+'"][href="'+aa(e)+'"]',l=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Mo(e)}if(!da.has(l)&&(e=M({rel:"modulepreload",href:e},t),da.set(l,e),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(vi(l)))return}n=a.createElement("link"),It(n,"link",e),gt(n),a.head.appendChild(n)}}}function Ky(e,t,a){Qa.S(e,t,a);var n=To;if(n&&e){var i=Qn(n).hoistableStyles,l=Yo(e);t=t||"default";var r=i.get(l);if(!r){var u={loading:0,preload:null};if(r=n.querySelector(wi(l)))u.loading=5;else{e=M({rel:"stylesheet",href:e,"data-precedence":t},a),(a=da.get(l))&&Zr(e,a);var y=r=n.createElement("link");gt(y),It(y,"link",e),y._p=new Promise(function(j,B){y.onload=j,y.onerror=B}),y.addEventListener("load",function(){u.loading|=1}),y.addEventListener("error",function(){u.loading|=2}),u.loading|=4,Cl(r,t,n)}r={type:"stylesheet",instance:r,count:1,state:u},i.set(l,r)}}}function $y(e,t){Qa.X(e,t);var a=To;if(a&&e){var n=Qn(a).hoistableScripts,i=Mo(e),l=n.get(i);l||(l=a.querySelector(vi(i)),l||(e=M({src:e,async:!0},t),(t=da.get(i))&&Pr(e,t),l=a.createElement("script"),gt(l),It(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(i,l))}}function Xy(e,t){Qa.M(e,t);var a=To;if(a&&e){var n=Qn(a).hoistableScripts,i=Mo(e),l=n.get(i);l||(l=a.querySelector(vi(i)),l||(e=M({src:e,async:!0,type:"module"},t),(t=da.get(i))&&Pr(e,t),l=a.createElement("script"),gt(l),It(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(i,l))}}function Xh(e,t,a,n){var i=(i=ie.current)?El(i):null;if(!i)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=Yo(a.href),a=Qn(i).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Yo(a.href);var l=Qn(i).hoistableStyles,r=l.get(e);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,r),(l=i.querySelector(wi(e)))&&!l._p&&(r.instance=l,r.state.loading=5),da.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},da.set(e,a),l||Qy(i,e,a,r.state))),t&&n===null)throw Error(d(528,""));return r}if(t&&n!==null)throw Error(d(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Mo(a),a=Qn(i).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function Yo(e){return'href="'+aa(e)+'"'}function wi(e){return'link[rel="stylesheet"]['+e+"]"}function Qh(e){return M({},e,{"data-precedence":e.precedence,precedence:null})}function Qy(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),It(t,"link",a),gt(t),e.head.appendChild(t))}function Mo(e){return'[src="'+aa(e)+'"]'}function vi(e){return"script[async]"+e}function Jh(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+aa(a.href)+'"]');if(n)return t.instance=n,gt(n),n;var i=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),gt(n),It(n,"style",i),Cl(n,a.precedence,e),t.instance=n;case"stylesheet":i=Yo(a.href);var l=e.querySelector(wi(i));if(l)return t.state.loading|=4,t.instance=l,gt(l),l;n=Qh(a),(i=da.get(i))&&Zr(n,i),l=(e.ownerDocument||e).createElement("link"),gt(l);var r=l;return r._p=new Promise(function(u,y){r.onload=u,r.onerror=y}),It(l,"link",n),t.state.loading|=4,Cl(l,a.precedence,e),t.instance=l;case"script":return l=Mo(a.src),(i=e.querySelector(vi(l)))?(t.instance=i,gt(i),i):(n=a,(i=da.get(l))&&(n=M({},a),Pr(n,i)),e=e.ownerDocument||e,i=e.createElement("script"),gt(i),It(i,"link",n),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,Cl(n,a.precedence,e));return t.instance}function Cl(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,l=i,r=0;r<n.length;r++){var u=n[r];if(u.dataset.precedence===t)l=u;else if(l!==i)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Zr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Pr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Bl=null;function Zh(e,t,a){if(Bl===null){var n=new Map,i=Bl=new Map;i.set(a,n)}else i=Bl,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),i=0;i<a.length;i++){var l=a[i];if(!(l[Vo]||l[F]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var r=l.getAttribute(t)||"";r=e+r;var u=n.get(r);u?u.push(l):n.set(r,[l])}}return n}function Ph(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Jy(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function em(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Zy(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=Yo(n.href),l=t.querySelector(wi(i));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ul.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=l,gt(l);return}l=t.ownerDocument||t,n=Qh(n),(i=da.get(i))&&Zr(n,i),l=l.createElement("link"),gt(l);var r=l;r._p=new Promise(function(u,y){r.onload=u,r.onerror=y}),It(l,"link",n),a.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Ul.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var eu=0;function Py(e,t){return e.stylesheets&&e.count===0&&Vl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&Vl(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&eu===0&&(eu=62500*By());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Vl(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>eu?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function Ul(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Vl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var zl=null;function Vl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,zl=new Map,t.forEach(ep,e),zl=null,Ul.call(e))}function ep(e,t){if(!(t.state.loading&4)){var a=zl.get(e);if(a)var n=a.get(null);else{a=new Map,zl.set(e,a);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<i.length;l++){var r=i[l];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=t.instance,r=i.getAttribute("data-precedence"),l=a.get(r)||n,l===n&&a.set(null,i),a.set(r,i),this.count++,n=Ul.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),l?l.parentNode.insertBefore(i,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var xi={$$typeof:$,Provider:null,Consumer:null,_currentValue:te,_currentValue2:te,_threadCount:0};function tp(e,t,a,n,i,l,r,u,y){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ea(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ea(0),this.hiddenUpdates=Ea(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=l,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=y,this.incompleteTransitions=new Map}function tm(e,t,a,n,i,l,r,u,y,j,B,D){return e=new tp(e,t,a,r,y,j,B,D,u),t=1,l===!0&&(t|=24),l=Ft(3,null,null,t),e.current=l,l.stateNode=e,t=Bs(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:a,cache:t},_s(l),e}function am(e){return e?(e=lo,e):lo}function nm(e,t,a,n,i,l){i=am(i),n.context===null?n.context=i:n.pendingContext=i,n=nn(t),n.payload={element:a},l=l===void 0?null:l,l!==null&&(n.callback=l),a=on(e,n,t),a!==null&&(Ot(a,e,t),Po(a,e,t))}function om(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function tu(e,t){om(e,t),(e=e.alternate)&&om(e,t)}function im(e){if(e.tag===13||e.tag===31){var t=Tn(e,67108864);t!==null&&Ot(t,e,67108864),tu(e,67108864)}}function lm(e){if(e.tag===13||e.tag===31){var t=Qt();t=H(t);var a=Tn(e,t);a!==null&&Ot(a,e,t),tu(e,t)}}var _l=!0;function ap(e,t,a,n){var i=T.T;T.T=null;var l=O.p;try{O.p=2,au(e,t,a,n)}finally{O.p=l,T.T=i}}function np(e,t,a,n){var i=T.T;T.T=null;var l=O.p;try{O.p=8,au(e,t,a,n)}finally{O.p=l,T.T=i}}function au(e,t,a,n){if(_l){var i=nu(n);if(i===null)Lr(e,t,n,Dl,a),rm(e,n);else if(ip(i,e,t,a,n))n.stopPropagation();else if(rm(e,n),t&4&&-1<op.indexOf(e)){for(;i!==null;){var l=Xn(i);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var r=rt(l.pendingLanes);if(r!==0){var u=l;for(u.pendingLanes|=2,u.entangledLanes|=2;r;){var y=1<<31-He(r);u.entanglements[1]|=y,r&=~y}Sa(l),(Ve&6)===0&&(vl=Pe()+500,yi(0))}}break;case 31:case 13:u=Tn(l,2),u!==null&&Ot(u,l,2),kl(),tu(l,2)}if(l=nu(n),l===null&&Lr(e,t,n,Dl,a),l===i)break;i=l}i!==null&&n.stopPropagation()}else Lr(e,t,n,null,a)}}function nu(e){return e=is(e),ou(e)}var Dl=null;function ou(e){if(Dl=null,e=$n(e),e!==null){var t=N(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=Y(t),e!==null)return e;e=null}else if(a===31){if(e=C(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Dl=e,null}function sm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ya()){case kn:return 2;case Ma:return 8;case fa:case Pt:return 32;case _e:return 268435456;default:return 32}default:return 32}}var iu=!1,pn=null,gn=null,bn=null,ki=new Map,Ii=new Map,wn=[],op="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function rm(e,t){switch(e){case"focusin":case"focusout":pn=null;break;case"dragenter":case"dragleave":gn=null;break;case"mouseover":case"mouseout":bn=null;break;case"pointerover":case"pointerout":ki.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ii.delete(t.pointerId)}}function ji(e,t,a,n,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[i]},t!==null&&(t=Xn(t),t!==null&&im(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function ip(e,t,a,n,i){switch(t){case"focusin":return pn=ji(pn,e,t,a,n,i),!0;case"dragenter":return gn=ji(gn,e,t,a,n,i),!0;case"mouseover":return bn=ji(bn,e,t,a,n,i),!0;case"pointerover":var l=i.pointerId;return ki.set(l,ji(ki.get(l)||null,e,t,a,n,i)),!0;case"gotpointercapture":return l=i.pointerId,Ii.set(l,ji(Ii.get(l)||null,e,t,a,n,i)),!0}return!1}function um(e){var t=$n(e.target);if(t!==null){var a=N(t);if(a!==null){if(t=a.tag,t===13){if(t=Y(a),t!==null){e.blockedOn=t,p(e.priority,function(){lm(a)});return}}else if(t===31){if(t=C(a),t!==null){e.blockedOn=t,p(e.priority,function(){lm(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Rl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=nu(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);os=n,a.target.dispatchEvent(n),os=null}else return t=Xn(a),t!==null&&im(t),e.blockedOn=a,!1;t.shift()}return!0}function dm(e,t,a){Rl(e)&&a.delete(t)}function lp(){iu=!1,pn!==null&&Rl(pn)&&(pn=null),gn!==null&&Rl(gn)&&(gn=null),bn!==null&&Rl(bn)&&(bn=null),ki.forEach(dm),Ii.forEach(dm)}function Ol(e,t){e.blockedOn===t&&(e.blockedOn=null,iu||(iu=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,lp)))}var ql=null;function cm(e){ql!==e&&(ql=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){ql===e&&(ql=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],i=e[t+2];if(typeof n!="function"){if(ou(n||a)===null)continue;break}var l=Xn(a);l!==null&&(e.splice(t,3),t-=3,nr(l,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Eo(e){function t(y){return Ol(y,e)}pn!==null&&Ol(pn,e),gn!==null&&Ol(gn,e),bn!==null&&Ol(bn,e),ki.forEach(t),Ii.forEach(t);for(var a=0;a<wn.length;a++){var n=wn[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<wn.length&&(a=wn[0],a.blockedOn===null);)um(a),a.blockedOn===null&&wn.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],l=a[n+1],r=i[ye]||null;if(typeof l=="function")r||cm(a);else if(r){var u=null;if(l&&l.hasAttribute("formAction")){if(i=l,r=l[ye]||null)u=r.formAction;else if(ou(i)!==null)continue}else u=r.action;typeof u=="function"?a[n+1]=u:(a.splice(n,3),n-=3),cm(a)}}}function hm(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function lu(e){this._internalRoot=e}Ll.prototype.render=lu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var a=t.current,n=Qt();nm(a,n,e,t,null,null)},Ll.prototype.unmount=lu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;nm(e.current,2,null,e,null,null),kl(),t[Ke]=null}};function Ll(e){this._internalRoot=e}Ll.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ht();e={blockedOn:null,target:e,priority:t};for(var a=0;a<wn.length&&t!==0&&t<wn[a].priority;a++);wn.splice(a,0,e),a===0&&um(e)}};var mm=h.version;if(mm!=="19.2.8")throw Error(d(527,mm,"19.2.8"));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=f(t),e=e!==null?R(e):null,e=e===null?null:e.stateNode,e};var sp={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:T,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hl.isDisabled&&Hl.supportsFiber)try{ft=Hl.inject(sp),it=Hl}catch{}}return Ai.createRoot=function(e,t){if(!k(e))throw Error(d(299));var a=!1,n="",i=vc,l=xc,r=kc;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=tm(e,1,!1,null,null,a,n,null,i,l,r,hm),e[Ke]=t.current,qr(e),new lu(t)},Ai.hydrateRoot=function(e,t,a){if(!k(e))throw Error(d(299));var n=!1,i="",l=vc,r=xc,u=kc,y=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(l=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(u=a.onRecoverableError),a.formState!==void 0&&(y=a.formState)),t=tm(e,1,!0,t,a??null,n,i,y,l,r,u,hm),t.context=am(null),a=t.current,n=Qt(),n=H(n),i=nn(n),i.callback=null,on(a,i,n),a=n,t.current.lanes=a,Ca(t,a),Sa(t),e[Ke]=t.current,qr(e),new Ll(t)},Ai.version="19.2.8",Ai}var Im;function gp(){if(Im)return uu.exports;Im=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(h){console.error(h)}}return s(),uu.exports=pp(),uu.exports}var bp=gp();const Wn={id:"26af3597-73d4-491c-a9b3-aac9a0d55c82",name:"DomInNATEly Top Hits",description:`Thanks for Listening, My TikTok Is @DomInNATEly
same for insta and snap`,cover:"https://cdn2.suno.ai/image_9a613a1e-afde-4f8c-ade1-92f25a841205.jpeg",user_display_name:"Nate M. AKA  (@DomInNATEly)",user_handle:"dominnately",tiktok_handle:"@DomInNATEly",url:"https://suno.com/playlist/26af3597-73d4-491c-a9b3-aac9a0d55c82",totalTracks:74,totalDurationSeconds:19441},Co=[{id:"80501057-4d2b-4451-8805-d03190d5b5f0",title:"I Want You Back, But I hate That I Do!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:1,image:"https://cdn2.suno.ai/ad021751-7ecf-4ce8-b673-c4baf9f4f25b.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/80501057-4d2b-4451-8805-d03190d5b5f0.m4a",videoUrl:"https://cdn1.suno.ai/80501057-4d2b-4451-8805-d03190d5b5f0.mp4",embedUrl:"https://suno.com/embed/80501057-4d2b-4451-8805-d03190d5b5f0",sunoUrl:"https://suno.com/song/80501057-4d2b-4451-8805-d03190d5b5f0",duration:186,durationFormatted:"3:06",tags:["alt-drill: distorted electric-guitar loop and crisp drill drums with sharp hi-hats and sliding 808s; low male Auto-Tune melodic rap","hypnotic short-bar cadence","chopped dark vocal-sample hook repeating “I want you back","” shouted chaotic bridge; cold late-night mix","industrial grit","tape saturation","plate reverb","distorted indie-pop texture","dual-register vocal doubles; laid-back Brooklyn drill bounce at a slow pocket"],lyrics:`[Verse 1]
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
I want you back — and it wrecks me to look.`},{id:"0028ed1b-8e30-4fb7-bda5-13e933cec42f",title:"Sweet At First",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:2,image:"https://cdn2.suno.ai/076dc8c3-7ea4-4084-9f8e-78febd12e69f.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/0028ed1b-8e30-4fb7-bda5-13e933cec42f.m4a",videoUrl:"https://cdn1.suno.ai/0028ed1b-8e30-4fb7-bda5-13e933cec42f.mp4",embedUrl:"https://suno.com/embed/0028ed1b-8e30-4fb7-bda5-13e933cec42f",sunoUrl:"https://suno.com/song/0028ed1b-8e30-4fb7-bda5-13e933cec42f",duration:388,durationFormatted:"6:28",tags:[],lyrics:`[Male Vocals]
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
I wasn't your soulmate, I was acting like a leech`},{id:"cb27be40-3419-43f7-8990-c22e49dc719b",title:"Toxic",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:3,image:"https://cdn2.suno.ai/c8b85a05-4184-4278-afc8-6c059438c61b.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/cb27be40-3419-43f7-8990-c22e49dc719b.m4a",videoUrl:"https://cdn1.suno.ai/cb27be40-3419-43f7-8990-c22e49dc719b.mp4",embedUrl:"https://suno.com/embed/cb27be40-3419-43f7-8990-c22e49dc719b",sunoUrl:"https://suno.com/song/cb27be40-3419-43f7-8990-c22e49dc719b",duration:211,durationFormatted:"3:31",tags:["Hip Hop","Rap","Hardcore Hip Hop","Midwest Hip Hop laid back hip hop hypnotic acoustic guitar loop mid tempo 808 beat cynical half sung half rapped vocals melancholic piano accent hip hop rap midwest hip hop"],lyrics:`Verse 1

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
To find another way.`},{id:"5db33f1c-b785-4176-81e4-5d899c2bbdf7",title:"And I begged you, Don't Betray me 2.0",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:4,image:"https://cdn2.suno.ai/3924fff1-502d-4ae6-a0f3-9e2596eaeb4c.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/5db33f1c-b785-4176-81e4-5d899c2bbdf7.m4a",videoUrl:"https://cdn1.suno.ai/5db33f1c-b785-4176-81e4-5d899c2bbdf7.mp4",embedUrl:"https://suno.com/embed/5db33f1c-b785-4176-81e4-5d899c2bbdf7",sunoUrl:"https://suno.com/song/5db33f1c-b785-4176-81e4-5d899c2bbdf7",duration:295,durationFormatted:"4:55",tags:["Hip Hop with Trap influence","rapidly building studio production with heavy 808s","ticking clock","low ambient drone","rising cinematic strings","clean guitar arpeggios","steady bass","distorted guitars","soft organ","acoustic guitar","rapid snare-roll momentum","breathless tightly compressed male vocals","sharp rhythmic punchlines","high-energy ad libs","and an aggressive triumphant chantable hook"],lyrics:`It was June when you arrived like a bird with a broken wing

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

**[Outro]**`},{id:"221ae9ae-42bb-4464-8d59-e605283b6dd1",title:"The Version of You I Keep (Remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:5,image:"https://cdn2.suno.ai/fb315c9f-2715-457e-81dc-5af9eec8b6bc.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/221ae9ae-42bb-4464-8d59-e605283b6dd1.m4a",videoUrl:"https://cdn1.suno.ai/221ae9ae-42bb-4464-8d59-e605283b6dd1.mp4",embedUrl:"https://suno.com/embed/221ae9ae-42bb-4464-8d59-e605283b6dd1",sunoUrl:"https://suno.com/song/221ae9ae-42bb-4464-8d59-e605283b6dd1",duration:242,durationFormatted:"4:02",tags:["Progressive folk with a male mezzo-soprano shifting from dry","up-front half-spoken verses into powerful full-voice belts and a sung hook","whispered ad-libs between lines","folk harmonies and layered octave doubles; forceful bass line and electric guitar weave through syncopated broken-beat drift","with wide ambient reverb tails; forceful midtempo bass groove."],lyrics:`The Version of You I Keep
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
I still remain.`},{id:"4c7efd94-3aff-461f-bf64-2caa2b3524a0",title:"Who's In Control?",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:6,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/4c7efd94-3aff-461f-bf64-2caa2b3524a0.m4a",videoUrl:"https://cdn1.suno.ai/4c7efd94-3aff-461f-bf64-2caa2b3524a0.mp4",embedUrl:"https://suno.com/embed/4c7efd94-3aff-461f-bf64-2caa2b3524a0",sunoUrl:"https://suno.com/song/4c7efd94-3aff-461f-bf64-2caa2b3524a0",duration:294,durationFormatted:"4:54",tags:["Electronic","propulsive half-time pulse; tightly quantized drum-machine programming","pulsing synth bass","bright arpeggiated layers","sharp electronic percussion","distorted industrial guitar and featured synth lead; high","light solo male upper-register vocal with forceful urgent delivery","call-and-response backing voices","vocoder bridge."],lyrics:`[Intro]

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

[End]`},{id:"6338e119-6d75-49b9-8ac3-861f2cb45f18",title:"Pessimistic Bias",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:7,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/6338e119-6d75-49b9-8ac3-861f2cb45f18.m4a",videoUrl:"https://cdn1.suno.ai/6338e119-6d75-49b9-8ac3-861f2cb45f18.mp4",embedUrl:"https://suno.com/embed/6338e119-6d75-49b9-8ac3-861f2cb45f18",sunoUrl:"https://suno.com/song/6338e119-6d75-49b9-8ac3-861f2cb45f18",duration:242,durationFormatted:"4:02",tags:["Alt-drill with low male Auto-Tuned melodic rap","dual-register doubles","alternating male and female perspectives","sharply delivered bridge","softly spoken female outro; slow-pocket laid-back drill bounce","chaotic bridge into explosive final chorus; cold late-night mix with tape saturation","plate reverb","ambient feedback","distorted indie-pop texture; distorted electric-guitar loop","crisp drill drums","sharp hi-hats","sliding 808s","intimate clean guitar arpeggio","dark heavy bass pulse","ringing guitar chimes","piano","acoustic chords","chopped dark vocal-sample hook."],lyrics:`[Verse 1]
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
Let yourself be vulnerable like I did, I crossed that line`},{id:"c1704899-4de4-42a0-a67c-8b0c1f59431e",title:"I Practiced being Hurt 2.0",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:8,image:"https://cdn2.suno.ai/bffc4969-723e-4f33-8dbd-518e9b0a3fec.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/c1704899-4de4-42a0-a67c-8b0c1f59431e.m4a",videoUrl:"https://cdn1.suno.ai/c1704899-4de4-42a0-a67c-8b0c1f59431e.mp4",embedUrl:"https://suno.com/embed/c1704899-4de4-42a0-a67c-8b0c1f59431e",sunoUrl:"https://suno.com/song/c1704899-4de4-42a0-a67c-8b0c1f59431e",duration:271,durationFormatted:"4:31",tags:["Alt-drill with tape saturation","plate reverb","ambient feedback","and distorted indie-pop grit; alternating low male and female voices deliver clean Auto-Tuned melodic rap with dual-register doubles","then a sharply delivered chaotic bridge; distorted electric-guitar loop leads over clean arpeggios","ringing chimes","piano","acoustic chords","crisp drums","sharp hi-hats","sliding 808s","and a chopped dark vocal-sample hook; tense midtempo drill pulse."],lyrics:`[Male Vocals]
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
No... that does not make it harmless.`},{id:"5de6920f-ab82-4db1-b8df-9bac639de6dd",title:"Good Luck, GoodBye",artist:"NATE M. ancillary capillary",handle:"furtheraptitudes",index:9,image:"https://cdn2.suno.ai/27230293-e65e-4ce9-977b-a9ddb28cdd54.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/5de6920f-ab82-4db1-b8df-9bac639de6dd.m4a",videoUrl:"https://cdn1.suno.ai/5de6920f-ab82-4db1-b8df-9bac639de6dd.mp4",embedUrl:"https://suno.com/embed/5de6920f-ab82-4db1-b8df-9bac639de6dd",sunoUrl:"https://suno.com/song/5de6920f-ab82-4db1-b8df-9bac639de6dd",duration:330,durationFormatted:"5:30",tags:["alt-drill","distorted electric-guitar loop","soft piano","crisp drill drums with sharp hi-hats and sliding 808s; low male Auto-Tune melodic rap with a hypnotic short-bar cadence","cold late-night mix","industrial grit","tape saturation","plate reverb","distorted indie-pop texture","laid-back Brooklyn drill bounce at a slow pocket"],lyrics:`[Intro — Soft Piano / Distant Vocals]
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
Goodbye... 🖤`},{id:"3bfbb5ac-eb47-44fe-bc46-e3f528d41fca",title:"Blueprint of Lies (Remix2)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:10,image:"https://cdn2.suno.ai/059a13d0-a9ff-48d3-95c6-c7eba3fdeb8f.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/3bfbb5ac-eb47-44fe-bc46-e3f528d41fca.m4a",videoUrl:"https://cdn1.suno.ai/3bfbb5ac-eb47-44fe-bc46-e3f528d41fca.mp4",embedUrl:"https://suno.com/embed/3bfbb5ac-eb47-44fe-bc46-e3f528d41fca",sunoUrl:"https://suno.com/song/3bfbb5ac-eb47-44fe-bc46-e3f528d41fca",duration:352,durationFormatted:"5:52",tags:["Alt-pop","industrial hip-hop","alt-drill with techno and experimental edges; mid-tempo groove with a driving techno four-on-the-floor pulse; glitch edits fracture crooning legato phrases","tape saturation roughens attacks","plate reverb trails guitar notes","layered octave doubles shadow verses; low","dark lower-register male voice delivers hushed","close-mic spoken-word cadence and confrontational","anxious defiance","with gang-vocal shouts and stacked hook harmonies widening the full-band chorus release; distorted electric guitar loops and palm-muted riff stabs lead finger-picked acoustic guitar","chiptune accents","scratching turntables","boom bap drums and syncopated 808s; clean-guitar pre-chorus build","ringing-chime bridge","harmonies recede for the acoustic outro."],lyrics:`It was June when you arrived like a bird with a broken wing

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

**[Outro]**`},{id:"c6be89a0-b59f-46bd-8304-2f8b07d4c455",title:"Mental Trojan Whorse!!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:11,image:"https://cdn2.suno.ai/video_upload_6c783a47-a1dc-584c-ac2e-893362955ff0_video_upload_6c783a47-a1dc-584c-ac2e-893362955ff0_cover_snapshot_0s_1797481569_image.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/c6be89a0-b59f-46bd-8304-2f8b07d4c455.m4a",videoUrl:"https://cdn1.suno.ai/c6be89a0-b59f-46bd-8304-2f8b07d4c455.mp4",embedUrl:"https://suno.com/embed/c6be89a0-b59f-46bd-8304-2f8b07d4c455",sunoUrl:"https://suno.com/song/c6be89a0-b59f-46bd-8304-2f8b07d4c455",duration:267,durationFormatted:"4:27",tags:["Dark alt-pop / industrial hip-hop","distorted electric guitar playing palm-muted power chords leads analog synth bass and drum-machine snaps; 96 BPM anxious","defiant groove; tape saturation on instruments","clipped parallel compression on drums","wide stereo chorus and plate reverb around instruments; low-register male and female leads in roomy","unprocessed call-and-response","backed by backing voices and gang-vocal shouts on the hook","with layered octave doubles widening the answers; legato spoken-word croons rise into powerful full-voice belts","female adlibs and glitch vocal chops punctuating choruses","female spoken vocal in the bridge","stacked hook harmonies dry and up-front."],lyrics:`[Male Intro]
You say I never respect what you say.
You say I do nothing, not a single thing your way.
I try to make it better; you say I don't even try.
You take me for granted. No matter how hard I try to please you, I can never appease you. Then you play the victim, while your mouth burps this vile-ass, flatulent text to hurt me.

[Female Voice]
You make my life not worth living.
The mere minutes I spend in contact with you
Make me feel like being absent of life is a better alternative.
How so sad you must be, thinking you're awesome, dude,
Leaving me stranded when I needed an Uber from Jim.
You can't even do one insignificant task if it means helping me at all.

[Verse 1 — Male Voice]
What in the funk? Your Nasty putrid-ass lies smell worse than shit. Close your fucking mouth while you lie to me. Yet I'm still at your every beck and call.
I showed up at eight, waited two whole hours just to take you to the hospital, but then you say you forgot a meeting you have to be at at nine. And if I give you half of everything, you might say thanks, but still run out of the room...But if I tell you no, you immaturely say "fuck you" and again run out of the room, twice as mad as last time.
Trivialized my mind like you forgot everything we built before.
You think I'm a sucker because you can't see what I get out of it,
But unconditional love doesn't make sense to you, so you assume I'm counterfeit.
Two halves becoming one—a trust fall where my mental boundary walls came down in the dark, then you covertly penetrated with your projection, a vile defilement of my mind. Guess you're a mental rapist; you inseminated me with your dark Trojan whore... secretly growing inside my brain just to protect your motive.
Now when you hate me, that version of you inside me hates me too—a mental Trojan horse. Now that explains how I felt like I was being hit by you even though it was my hands; you even said it looked like it was someone else inside me hitting me. I can't control the part of you in me that hates me, so you can physically damage me while I lose my mind to your pernicious parasite.

[Pre-Chorus — Female Voice]
Are you really so stupid to think I wouldn't say whatever you want to hear
Just to get whatever I need when I'm sick and out of gear?

[Male]
I’m bending over backwards, then you sodomize my fucking-ass mind while I give half of everything I own.
[Female] 
Why can't you send the screenshot?

[Male]
 Girl Look at the messages on your phone. damn I wish I had somebody care about me half as much as I care for you.

[female] 
I was hoping nothing was successfully sent to you, but unfortunately the worst text messages picked up on just enough cell service, while the only moderately despicable, immature, vile, misguided, transparently projecting, self-defensive, void-of-accountability, regretful messages made it through while the moderately despicable texts never achieved service."
[Male]My phone is sitting on two percent, my charger’s dead, I’m almost there.(Both) Two different hearts locked in a war where neither one knows how to care.

[male]
Now at the office your using tthe mirror, I was behind you with both my hands full.
Blame me for the mirror faling on you, but it did after it saw you.
Meanwhile, you got a whole different boyfriend who doesn't do shit for you,
And I’m the one begging you to get your eye checked before it’s too late for you. said ill split my 25,.
Didn't even take the ten back 'cause I knew you were stressed.
If I cared about money like I care about you, I’d be rich right now.
Maybe if I loved the cash instead, you’d love me back somehow.

[female]
So you just took out ten for yourself, is that what happened here?

[male]
I sent two payments, gave it all to you, I made the receipts clear.

[Female]
 I just realized you sent a fake AI picture of you crying—what a lie.(Male) I swear to God it wasn't fake, I can show you, look me in the eye.

[Female]
Fuck yourself.
[Male]
You already fucked the shit out of me and my mind, you fucking mental rapist. Girl, you're always pissed—get a fuckin' therapist. Yeah, it also spells your vile title, too.
You think I’m a pushover because I let you win.
I let you have that fight so you could build some confidence within. Now U see me weak, but your tricked by your reflection.
Good underestimate Nate's innate mental skills and his tricky musical articulations that expose your every pernicious plot.
I don't run scared. I'll never seek revenge for the damage you do, 'cause if I defend myself, I won't use lies or violence, 'cause the truth cuts harder and is always permanent compared to any fabrication you could never prove.
But I know the truth hurts, so don't come at me, or it’s just what I gotta do.

[Outro — Male Voice]
Now I have been waiting hours…
Eight forty-nine PM, sitting on two percent…
What happened to the girl I talked to for two hours in the hospital that was amazing?
I’m still right here…
Been waiting hours.`},{id:"d9886311-6bcb-460c-b75e-905fc0da0147",title:"NUMB ENOUGH EDM REMIX",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:12,image:"https://cdn2.suno.ai/4b78786e-1994-409d-a48a-8c9de5d7341a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/d9886311-6bcb-460c-b75e-905fc0da0147.m4a",videoUrl:"https://cdn1.suno.ai/d9886311-6bcb-460c-b75e-905fc0da0147.mp4",embedUrl:"https://suno.com/embed/d9886311-6bcb-460c-b75e-905fc0da0147",sunoUrl:"https://suno.com/song/d9886311-6bcb-460c-b75e-905fc0da0147",duration:353,durationFormatted:"5:53",tags:["Propulsive half-time electronic beat","energetic solo male vocal with a forceful","urgent delivery","tightly quantized drum-machine programming and pulsing synthesizer bass","bright arpeggiated synth layers and sharp electronic percussion."],lyrics:`[Intro]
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

[END]`},{id:"b4bc2b00-d0ea-47bb-9c82-8771ce0acac1",title:"You questioned my motives",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:13,image:"https://cdn2.suno.ai/34f26ded-07b5-416d-8266-90f198f71b10.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/b4bc2b00-d0ea-47bb-9c82-8771ce0acac1.m4a",videoUrl:"https://cdn1.suno.ai/b4bc2b00-d0ea-47bb-9c82-8771ce0acac1.mp4",embedUrl:"https://suno.com/embed/b4bc2b00-d0ea-47bb-9c82-8771ce0acac1",sunoUrl:"https://suno.com/song/b4bc2b00-d0ea-47bb-9c82-8771ce0acac1",duration:253,durationFormatted:"4:13",tags:["dark alt-pop with industrial hip-hop","tape-saturated and clipped parallel compression under a wide stereo chorus and plate reverb; tense 96 BPM pulse; distorted guitar","palm-muted power chords","analog synth bass","drum-machine snaps and glitch vocal chops; male spoken-word lead with female ad-libs","tightening into a brittle duet"],lyrics:`[Verse 1]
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
Then you pull away.`},{id:"72aba4ee-f1a7-42bb-91e3-07572b31ec39",title:"Psychological Projection",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:14,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/72aba4ee-f1a7-42bb-91e3-07572b31ec39.m4a",videoUrl:"https://cdn1.suno.ai/72aba4ee-f1a7-42bb-91e3-07572b31ec39.mp4",embedUrl:"https://suno.com/embed/72aba4ee-f1a7-42bb-91e3-07572b31ec39",sunoUrl:"https://suno.com/song/72aba4ee-f1a7-42bb-91e3-07572b31ec39",duration:306,durationFormatted:"5:06",tags:["alt-drill","slow-pocket laid-back drill bounce; low male Auto-Tune melodic rap with dual-register doubles and alternating female perspective","sharply delivered bridge and softly spoken female outro; cold late-night mix with tape saturation","plate reverb","ambient feedback","distorted indie-pop texture and chopped dark vocal-sample hook; distorted electric-guitar loop","intimate clean guitar arpeggio","ringing guitar chimes","piano and acoustic chords over crisp drill drums","sharp hi-hats","sliding 808s","dark heavy bass pulse and pounding drums","building from restrained verses into a chaotic bridge and explosive final chorus"],lyrics:`**[Intro]**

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

[acoustic chord rings out and fades]`},{id:"d506c64f-9d50-42b9-98d1-da1a50767aa5",title:"Don't Let Me Go",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:15,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/d506c64f-9d50-42b9-98d1-da1a50767aa5.m4a",videoUrl:"https://cdn1.suno.ai/d506c64f-9d50-42b9-98d1-da1a50767aa5.mp4",embedUrl:"https://suno.com/embed/d506c64f-9d50-42b9-98d1-da1a50767aa5",sunoUrl:"https://suno.com/song/d506c64f-9d50-42b9-98d1-da1a50767aa5",duration:209,durationFormatted:"3:29",tags:["Alt-drill with a cold late-night mix","tape saturation","plate reverb","and distorted indie-pop grit; low male Auto-Tuned melodic rap","whispered intro","short hypnotic phrases","widening into a huge melodic-rock chorus and half-time screamed breakdown; laid-back Brooklyn drill bounce in a slow pocket; distorted electric-guitar loop up front","crisp drill drums","sharp hi-hats","sliding 808s","and ringing feedback."],lyrics:`[INTRO — whispered / filtered]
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
another door.`},{id:"f2063bc8-cde6-441f-b406-6fd94f63fb5e",title:"SHUT THE DEADBOLT",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:16,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/f2063bc8-cde6-441f-b406-6fd94f63fb5e.m4a",videoUrl:"https://cdn1.suno.ai/f2063bc8-cde6-441f-b406-6fd94f63fb5e.mp4",embedUrl:"https://suno.com/embed/f2063bc8-cde6-441f-b406-6fd94f63fb5e",sunoUrl:"https://suno.com/song/f2063bc8-cde6-441f-b406-6fd94f63fb5e",duration:176,durationFormatted:"2:56",tags:["Hip Hop with Trap production","sidechained 808s with controlled saturation","high-energy male vocals","clipped rhythmic punchlines","sharp ad-libs","tense minor-key synths","tight hi-hats","and a chantable chorus with stacked vocal emphasis."],lyrics:`[Verse]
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
Like a package that nobody’s bold enough to unfold`},{id:"d6c27009-4035-45ed-81ae-8061fbdeae82",title:"Cluster B Storm",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:17,image:"https://cdn2.suno.ai/bef9e8f0-7f4a-435c-9a30-32f7afd297b4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/d6c27009-4035-45ed-81ae-8061fbdeae82.m4a",videoUrl:"https://cdn1.suno.ai/d6c27009-4035-45ed-81ae-8061fbdeae82.mp4",embedUrl:"https://suno.com/embed/d6c27009-4035-45ed-81ae-8061fbdeae82",sunoUrl:"https://suno.com/song/d6c27009-4035-45ed-81ae-8061fbdeae82",duration:304,durationFormatted:"5:04",tags:["Hip hop with R&B","pop","trap hip hop","and melodic rap elements; polished atmospheric synth pads","cinematic strings","ticking clock","and low ambient drone over crisp trap-inspired percussion; mid-tempo groove with rapid-fire","explosive releases; professional studio mix; smooth soulful male vocals shift from intimate conversational verses to breathless rapid-fire bridge delivery and aggressive","towering triumphant hooks."],lyrics:`[Intro]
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
And it’s mine.`},{id:"3e6a6896-4a3e-40f5-971c-fb7931c46a28",title:"pessimistic girl",artist:"Nate M (Main acct @DomInNATEly)",handle:"techyneiche",index:18,image:"https://cdn2.suno.ai/6643bdaa-0cc1-47fc-b13e-a618e6789ec4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/3e6a6896-4a3e-40f5-971c-fb7931c46a28.m4a",videoUrl:"https://cdn1.suno.ai/3e6a6896-4a3e-40f5-971c-fb7931c46a28.mp4",embedUrl:"https://suno.com/embed/3e6a6896-4a3e-40f5-971c-fb7931c46a28",sunoUrl:"https://suno.com/song/3e6a6896-4a3e-40f5-971c-fb7931c46a28",duration:228,durationFormatted:"3:48",tags:["Indie pop with a lo-fi aesthetic","clean electric guitar carrying syncopated chords with slight chorus","warm rounded melodic bass","tight dry snare and soft kick steady backbeat at 95 BPM in G major","relaxed melodic male vocals with subtle double-tracking"],lyrics:`[Intro]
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
Always taking.`},{id:"4c09adf0-de63-4adc-bb3e-086cdae9c5c7",title:"And I begged you, Don't Betray me EDM REMIX",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:19,image:"https://cdn2.suno.ai/157245d5-4a95-4dad-a507-d125f74c267e.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/4c09adf0-de63-4adc-bb3e-086cdae9c5c7.m4a",videoUrl:"https://cdn1.suno.ai/4c09adf0-de63-4adc-bb3e-086cdae9c5c7.mp4",embedUrl:"https://suno.com/embed/4c09adf0-de63-4adc-bb3e-086cdae9c5c7",sunoUrl:"https://suno.com/song/4c09adf0-de63-4adc-bb3e-086cdae9c5c7",duration:434,durationFormatted:"7:14",tags:["Funk-rock with dubstep: clean arpeggiated guitar riff","steady bass drive","dynamic guitar chimes","acoustic guitar","drums and snare; syncopated","driving groove with heavy electronic drops and swelling builds; dub-style spring reverb; male vocals ranging from breathy","airy phrasing to soaring top notes","with wide","emotional delivery."],lyrics:`it was June when you arrived like a bird with a broken wing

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

**[Outro]**`},{id:"6c442496-4e41-4c18-ad04-1e1bd03ca5c4",title:"Sweet at first (Extended, Jazz Remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:20,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/6c442496-4e41-4c18-ad04-1e1bd03ca5c4.m4a",videoUrl:"https://cdn1.suno.ai/6c442496-4e41-4c18-ad04-1e1bd03ca5c4.mp4",embedUrl:"https://suno.com/embed/6c442496-4e41-4c18-ad04-1e1bd03ca5c4",sunoUrl:"https://suno.com/song/6c442496-4e41-4c18-ad04-1e1bd03ca5c4",duration:392,durationFormatted:"6:32",tags:["alt-drill","jazz-rock"],lyrics:`[Male vocals]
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
[End]`},{id:"427fba31-e531-49ff-8540-19e1cf95905b",title:"Super Pessimistic! (Experimental remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:21,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/427fba31-e531-49ff-8540-19e1cf95905b.m4a",videoUrl:"https://cdn1.suno.ai/427fba31-e531-49ff-8540-19e1cf95905b.mp4",embedUrl:"https://suno.com/embed/427fba31-e531-49ff-8540-19e1cf95905b",sunoUrl:"https://suno.com/song/427fba31-e531-49ff-8540-19e1cf95905b",duration:240,durationFormatted:"4:00",tags:["alt pop","pop punk","breakup anthem","male female","distorted electric guitars","palm-muted power chords","syncopated 808s","chopped vocal hooks","punchy snare cracks","sub bass drops","gang shouts","plate reverb","parallel compression","wide stereo chorus","142 BPM","halftime pre-chorus","bitter defiance","chant hook"],lyrics:`[singer A]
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
You're super pessimistic`},{id:"2cd58a85-3740-49c6-9080-3fad935f6f56",title:"Hardwood floor",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:22,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/2cd58a85-3740-49c6-9080-3fad935f6f56.m4a",videoUrl:"https://cdn1.suno.ai/2cd58a85-3740-49c6-9080-3fad935f6f56.mp4",embedUrl:"https://suno.com/embed/2cd58a85-3740-49c6-9080-3fad935f6f56",sunoUrl:"https://suno.com/song/2cd58a85-3740-49c6-9080-3fad935f6f56",duration:334,durationFormatted:"5:34",tags:["Laid-back funk backbeat with fingerpicked acoustic guitar and Rhodes anchoring restrained bass and crisp drums; plate reverb on sustained guitar","gradual distorted-guitar lifts into swelling doubled choruses and an explosive final chorus; breathy male and female baritones alternate hushed perspectives","close-mic and dry","up-front phrasing; unhurried","restrained groove."],lyrics:`**[Intro]**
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
[acoustic chord rings out and fades]`},{id:"d9f75453-1a69-49f9-8e86-fcd935b2c39a",title:"I can't turn it off",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:23,image:"https://cdn2.suno.ai/deb181f5-0db0-4118-89af-9ded35b12056.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/d9f75453-1a69-49f9-8e86-fcd935b2c39a.m4a",videoUrl:"https://cdn1.suno.ai/d9f75453-1a69-49f9-8e86-fcd935b2c39a.mp4",embedUrl:"https://suno.com/embed/d9f75453-1a69-49f9-8e86-fcd935b2c39a",sunoUrl:"https://suno.com/song/d9f75453-1a69-49f9-8e86-fcd935b2c39a",duration:252,durationFormatted:"4:12",tags:["Alt-drill with low male Auto-Tuned melodic-pop vocals in hypnotic short-bar cadence","shaped from the user's own recorded voice; industrial grit","tape saturation","plate reverb and distorted indie-pop texture; distorted electric-guitar loop over crisp drill drums","sharp hi-hats and sliding 808s; slow-pocket Brooklyn bounce with a laid-back swing","cold late-night feel."],lyrics:`[Intro]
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
Yeah. We're done here.`},{id:"899d8586-21ca-461c-aede-0b56e3bb81fa",title:"It was all projection!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:24,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/899d8586-21ca-461c-aede-0b56e3bb81fa.m4a",videoUrl:"https://cdn1.suno.ai/899d8586-21ca-461c-aede-0b56e3bb81fa.mp4",embedUrl:"https://suno.com/embed/899d8586-21ca-461c-aede-0b56e3bb81fa",sunoUrl:"https://suno.com/song/899d8586-21ca-461c-aede-0b56e3bb81fa",duration:307,durationFormatted:"5:07",tags:["Synth-pop electronica","breathy earnest male lead alternating with softly spoken female vocals and layered pitch-shifted harmonies","analog synth arpeggios","clean guitar arpeggio","distorted guitars","guitar chimes","glockenspiel","piano","acoustic guitar","warm basslines and programmed drums","light airy nostalgic production with swelling guitar layers and ambient tails","buoyant midtempo electronic pulse"],lyrics:`**[Intro]**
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
[acoustic chord rings out and fades]`},{id:"886cc3fb-5e0a-4f12-b891-355bbe84f196",title:"HURT ME, That's what you wanted! v2",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:25,image:"https://cdn2.suno.ai/7c9ff818-2cf9-445d-abd8-8aa8ffb89c78.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/886cc3fb-5e0a-4f12-b891-355bbe84f196.m4a",videoUrl:"https://cdn1.suno.ai/886cc3fb-5e0a-4f12-b891-355bbe84f196.mp4",embedUrl:"https://suno.com/embed/886cc3fb-5e0a-4f12-b891-355bbe84f196",sunoUrl:"https://suno.com/song/886cc3fb-5e0a-4f12-b891-355bbe84f196",duration:229,durationFormatted:"3:49",tags:["dark alt-pop","industrial hip-hop","funk rock","theatrical spoken word","dual-register vocals","accusatory female lead","distorted electric guitar","palm-muted riffs","finger-picked acoustic guitar","chiptune accents","glitch edits","boom bap drums","syncopated funk bass","tape saturation","gated snare","plate reverb","92 BPM","swung backbeat","anxious defiance"],lyrics:`[Verse]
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
That's what you wanted"`},{id:"b2c21b30-f19b-4614-9955-495b2aaaf94f",title:"Sweet at Last (Her Confession)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:26,image:"https://cdn2.suno.ai/5281521b-54aa-4818-9258-92e1eb00971f.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/b2c21b30-f19b-4614-9955-495b2aaaf94f.m4a",videoUrl:"https://cdn1.suno.ai/b2c21b30-f19b-4614-9955-495b2aaaf94f.mp4",embedUrl:"https://suno.com/embed/b2c21b30-f19b-4614-9955-495b2aaaf94f",sunoUrl:"https://suno.com/song/b2c21b30-f19b-4614-9955-495b2aaaf94f",duration:260,durationFormatted:"4:20",tags:["Industrial hip-hop alt-pop with distorted electric guitar in palm-muted power chords","analog synth bass","drum-machine snaps and glitch vocal chops; tense 96 BPM pulse; female lead in a spoken-word cadence with female adlibs; tape saturation","clipped parallel compression","wide stereo chorus and plate reverb."],lyrics:`[Verse 1]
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
Can I learn to be real at last?`},{id:"41b04c34-8a76-4283-b8fc-3c8996e88f70",title:"You Played The Wounded Bird",artist:"NATE M. ancillary capillary",handle:"furtheraptitudes",index:27,image:"https://cdn2.suno.ai/61e4714e-9de1-42c6-9536-3d9977035df5.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/41b04c34-8a76-4283-b8fc-3c8996e88f70.m4a",videoUrl:"https://cdn1.suno.ai/41b04c34-8a76-4283-b8fc-3c8996e88f70.mp4",embedUrl:"https://suno.com/embed/41b04c34-8a76-4283-b8fc-3c8996e88f70",sunoUrl:"https://suno.com/song/41b04c34-8a76-4283-b8fc-3c8996e88f70",duration:212,durationFormatted:"3:32",tags:["midwest hip-hop","hardcore hip-hop"],lyrics:`[Male Vocals – Verse 1 (The Hook)]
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
There's nothing but shadows and smoke in the air`},{id:"ae67baac-578e-4b4b-96ad-49c06909fc7b",title:"I Never Bled Someone the Way You Do",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:28,image:"https://cdn2.suno.ai/e7b7b9a7-ea57-49e4-8cb7-226ef9db8a6a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ae67baac-578e-4b4b-96ad-49c06909fc7b.m4a",videoUrl:"https://cdn1.suno.ai/ae67baac-578e-4b4b-96ad-49c06909fc7b.mp4",embedUrl:"https://suno.com/embed/ae67baac-578e-4b4b-96ad-49c06909fc7b",sunoUrl:"https://suno.com/song/ae67baac-578e-4b4b-96ad-49c06909fc7b",duration:225,durationFormatted:"3:45",tags:[],lyrics:`[Verse 1]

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

[feedback fade out]`},{id:"cc780744-7b52-43f7-a37b-8cc019515137",title:"Illusion Fades",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:29,image:"https://cdn2.suno.ai/27eb2722-2502-45d1-bd29-77e7014e729f.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/cc780744-7b52-43f7-a37b-8cc019515137.m4a",videoUrl:"https://cdn1.suno.ai/cc780744-7b52-43f7-a37b-8cc019515137.mp4",embedUrl:"https://suno.com/embed/cc780744-7b52-43f7-a37b-8cc019515137",sunoUrl:"https://suno.com/song/cc780744-7b52-43f7-a37b-8cc019515137",duration:212,durationFormatted:"3:32",tags:["Alt-drill with dark alt-pop and industrial hip-hop edges: distorted electric guitar loop against finger-picked acoustic guitar","crisp drill drums","sharp hi-hats","sliding 808s and clipped chiptune accents. Chopped vocal hook punctuates the verses; industrial grit","tape saturation and plate reverb shape a cold late-night mix. Low male spoken-word cadence with Auto-Tune and dual-register doubles; slow Brooklyn drill bounce","accusatory defiance."],lyrics:`[Verse 1: The Mirage]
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
I am sovereign.`},{id:"86e9d432-d455-4edc-aea9-1bb9e1419872",title:"Run Your Script",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:30,image:"https://cdn2.suno.ai/7a1ee50e-77f1-4e6e-a133-304476129820.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/86e9d432-d455-4edc-aea9-1bb9e1419872.m4a",videoUrl:"https://cdn1.suno.ai/86e9d432-d455-4edc-aea9-1bb9e1419872.mp4",embedUrl:"https://suno.com/embed/86e9d432-d455-4edc-aea9-1bb9e1419872",sunoUrl:"https://suno.com/song/86e9d432-d455-4edc-aea9-1bb9e1419872",duration:393,durationFormatted:"6:33",tags:["Pop rock in G major at 120 BPM. The arrangement features a clean electric guitar playing arpeggiated chords","a grand piano","and a driving drum kit with a prominent snare. A melodic bass guitar follows the chord progression. The track features alternating male lead vocals that are clean never screaming. The production uses light reverb on the vocals and a crisp","modern mix with clear separation between the mid-range piano and the high-frequency guitar strums."],lyrics:`[Verse 1]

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

[feedback fade out]`},{id:"4e1768a1-c297-40ab-89a9-cd79009f0e9c",title:"Unconditionally IN LOVE",artist:"NATE M. ancillary capillary",handle:"furtheraptitudes",index:31,image:"https://cdn2.suno.ai/image_large_2da9d1ee-df2d-4c3b-ae83-41f9df8dd5b6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/4e1768a1-c297-40ab-89a9-cd79009f0e9c.m4a",videoUrl:"https://cdn1.suno.ai/4e1768a1-c297-40ab-89a9-cd79009f0e9c.mp4",embedUrl:"https://suno.com/embed/4e1768a1-c297-40ab-89a9-cd79009f0e9c",sunoUrl:"https://suno.com/song/4e1768a1-c297-40ab-89a9-cd79009f0e9c",duration:370,durationFormatted:"6:10",tags:["dark melancholic indie pop","warm acoustic rhythm","clean electric guitar lead","steady driving drums","melodic bassline","conversational introspective male vocal","dynamic crescendo","115 bpm"],lyrics:`[Intro: Soft acoustic guitar strumming, quiet room sound, subtle rim-click]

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
[End]`},{id:"3d520597-32ad-46b6-b4d2-887de61a63d9",title:"If I Didn't Care",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:32,image:"https://cdn2.suno.ai/image_large_3d520597-32ad-46b6-b4d2-887de61a63d9.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/3d520597-32ad-46b6-b4d2-887de61a63d9.m4a",videoUrl:"https://cdn1.suno.ai/3d520597-32ad-46b6-b4d2-887de61a63d9.mp4",embedUrl:"https://suno.com/embed/3d520597-32ad-46b6-b4d2-887de61a63d9",sunoUrl:"https://suno.com/song/3d520597-32ad-46b6-b4d2-887de61a63d9",duration:218,durationFormatted:"3:38",tags:["Midwest hip hop with heavy muted 808 kick","ambient vocal chops","echoing vocals and plucked guitar; high","light upper-register half-sung","half-rapped lead in call-and-response with backing voices; laid-back mid-tempo groove; hypnotic acoustic guitar loop up front","melancholic piano accents","fading trap beat and a guitar-led drop."],lyrics:`[Intro]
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
Mmm, yeah.(Guitar chord rings out and fades)`},{id:"af250b99-1d45-469f-bf81-1248a4a33761",title:"You'd Rather!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:33,image:"https://cdn2.suno.ai/000a16c5-a06a-4602-b652-7b7c862e2374.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/af250b99-1d45-469f-bf81-1248a4a33761.m4a",videoUrl:"https://cdn1.suno.ai/af250b99-1d45-469f-bf81-1248a4a33761.mp4",embedUrl:"https://suno.com/embed/af250b99-1d45-469f-bf81-1248a4a33761",sunoUrl:"https://suno.com/song/af250b99-1d45-469f-bf81-1248a4a33761",duration:232,durationFormatted:"3:52",tags:["House-pop with rock grit and funky guitar chops","four-on-the-floor kick and syncopated bass driving a tense groove; verse stays stripped to clipped drums","muted bass","and sarcastic vocal phrasing","pre-chorus opens with rising synths and handclap lift","chorus hits with stacked gang vocals and a big hook over crunchy guitars. Bridge drops to half-time with filtered piano and spoken sneer","then final chorus adds octave jumps","crowd chants","and bright white-noise risers. Lead vocal is intimate and taunting","with doubled hooks","delay throws on key insults","and ad-lib replies. Wide","punchy","glossy mix with sharp top-end.","alternative pop","rock","pop","funk","techno"],lyrics:`[Verse 1]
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
Than let me prove I never lied to you`},{id:"48cb63f3-ed17-4696-be79-ac38af54597e",title:"The Zeigarnik Effect",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:34,image:"https://cdn2.suno.ai/cc85121c-6b9d-4ce2-ae91-b30cf3aac289.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/48cb63f3-ed17-4696-be79-ac38af54597e.m4a",videoUrl:"https://cdn1.suno.ai/48cb63f3-ed17-4696-be79-ac38af54597e.mp4",embedUrl:"https://suno.com/embed/48cb63f3-ed17-4696-be79-ac38af54597e",sunoUrl:"https://suno.com/song/48cb63f3-ed17-4696-be79-ac38af54597e",duration:120,durationFormatted:"2:00",tags:["trap","dubstep","halftime beat","140 BPM","wobble sub-bass","syncopated 808s","distorted snare","glitch drum fills","male female duet","chopped vocal hooks","call-and-response chorus","detuned synth stabs","sawtooth lead","sidechain pumping","parallel saturation","wide stereo bass","sparse verse drops","explosive pre-chorus lift","combative swagger","playful defiance"],lyrics:`(Male Voice) I ran the numbers, tracked the patterns of the sinkholes you create. Engineering every talk so we could bypass all this weight. I was your biological home, the regulator for your storm. But you treated my loyalty like a chain instead of somewhere warm.
(Female Voice) I’m "pissy when I miss it," and the withdrawal is all I really know. I told them not to talk to you—I couldn't let my money go. Your 8K love was engulfment, a fire trying to swallow me whole. So I flipped the "nuclear option" just to keep my own control.
(Chorus - Duet) It’s the Zeigarnik effect, a page ripped out before the end. An open loop in the machine that I can no longer defend. High-voltage current trying to power a low-voltage light. We’re just two different operating systems crashing in the night.
(Male Voice) I’m dimming my empathy now, letting the Supernova rise. I see your pessimistic bias and the "hero" in your lies. I’m adopting the CBR model—Cold, Rational, and Bottom-line. Because loving your potential was never going to fix your design.
(Female Voice) I’ll villainize your kindness, say you tried to lock me in a cell. Believing you’re the monster makes it easier to say farewell. I’ve entered the relief stage, breathing air that’s thin and gray. While I’m reaching for your phantom limb every single day.
(Outro - Duet) I’m taking back my oxygen; I’m closing the loop on my own. Respecting myself more than the ghost of the version you’ve shown. One is finding sovereignty in the silence and the truth. The other is just an unfinished story, a glitch from a broken youth.`},{id:"a2132ab0-c8c0-49c8-835c-555eabc3b9ce",title:"Barly Maybe Saby DON'T MISS IT",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:35,image:"https://cdn2.suno.ai/image_large_f78e7ed2-fa71-4b39-84f8-8b6d6cd3687d.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/a2132ab0-c8c0-49c8-835c-555eabc3b9ce.m4a",videoUrl:"https://cdn1.suno.ai/a2132ab0-c8c0-49c8-835c-555eabc3b9ce.mp4",embedUrl:"https://suno.com/embed/a2132ab0-c8c0-49c8-835c-555eabc3b9ce",sunoUrl:"https://suno.com/song/a2132ab0-c8c0-49c8-835c-555eabc3b9ce",duration:221,durationFormatted:"3:41",tags:["alt pop","pop punk","breakup anthem","male female","distorted electric guitars","palm-muted power chords","syncopated 808s","chopped vocal hooks","punchy snare cracks","sub bass drops","gang shouts","plate reverb","parallel compression","wide stereo chorus","142 BPM","halftime pre-chorus","bitter defiance","chant hook"],lyrics:`[singer A]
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
we’ll be alright`},{id:"aace513a-bfd9-4a16-88b1-f67aa210fbbf",title:"It was all Projection(Elton John)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:36,image:"https://cdn2.suno.ai/video_gen_121136d0-cbc2-4f80-bead-2e2a92714724_video_upload_121136d0-cbc2-4f80-bead-2e2a92714724_cover_snapshot_0s_1789411913_image.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/aace513a-bfd9-4a16-88b1-f67aa210fbbf.m4a",videoUrl:"https://cdn1.suno.ai/aace513a-bfd9-4a16-88b1-f67aa210fbbf.mp4",embedUrl:"https://suno.com/embed/aace513a-bfd9-4a16-88b1-f67aa210fbbf",sunoUrl:"https://suno.com/song/aace513a-bfd9-4a16-88b1-f67aa210fbbf",duration:359,durationFormatted:"5:59",tags:["Rock","Pop with a steady rhythmic percussion pulse; alternating male and female vocals","accusatory theatrical leads with soaring gospel-influenced backing vocals","intimate verses and explosive duet choruses; grand piano with melodic syncopated chords","ringing clean-guitar chimes","distorted guitars","bass","drums","acoustic guitar","ambient feedback","lush orchestral strings; classic 70s rock ballad production with baroque-pop voicings","plate reverb","tape saturation","chopped vocal hooks","gang-shout accents","and dramatic dynamic shifts."],lyrics:`**[Intro]**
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
[acoustic chord rings out and fades]`},{id:"473e0648-68ae-45c2-8cd2-a54ce6aa7e0f",title:"Numb Enough",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:37,image:"https://cdn2.suno.ai/c9836901-c4b0-41ef-8db2-6bfe6fbdf110.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/473e0648-68ae-45c2-8cd2-a54ce6aa7e0f.m4a",videoUrl:"https://cdn1.suno.ai/473e0648-68ae-45c2-8cd2-a54ce6aa7e0f.mp4",embedUrl:"https://suno.com/embed/473e0648-68ae-45c2-8cd2-a54ce6aa7e0f",sunoUrl:"https://suno.com/song/473e0648-68ae-45c2-8cd2-a54ce6aa7e0f",duration:296,durationFormatted:"4:56",tags:["Alt-drill with Brooklyn drill bounce: cold late-night mix","tape saturation","plate reverb","distorted indie-pop grit; laid-back slow-pocket groove; low male Auto-Tuned melodic rap in hypnotic short bars","opening into a huge melodic-rock chorus and half-time screamed breakdown; distorted electric-guitar loop","crisp drill drums","sharp hi-hats","sliding 808s","and feedback."],lyrics:`[Intro]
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

[END]`},{id:"45517b9a-5ab2-4e6d-842e-4a1452ec9547",title:"A B C's of Addiction",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:38,image:"https://cdn2.suno.ai/2d60da41-39ef-42f0-b39f-c03c3efbc5bb.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/45517b9a-5ab2-4e6d-842e-4a1452ec9547.m4a",videoUrl:"https://cdn1.suno.ai/45517b9a-5ab2-4e6d-842e-4a1452ec9547.mp4",embedUrl:"https://suno.com/embed/45517b9a-5ab2-4e6d-842e-4a1452ec9547",sunoUrl:"https://suno.com/song/45517b9a-5ab2-4e6d-842e-4a1452ec9547",duration:287,durationFormatted:"4:47",tags:["dark alt-pop","minimalist sub bass","breathy whispered vocals","intimate close-mic delivery","eerie synths","heavy 808s","slow tempo","dark room atmosphere",`ASMR sound design

Vocals: breathy whispered vocals`,"intimate close-mic delivery","hushed flow","soft falsetto",`layered vocal harmonies

Production: minimalist sub bass`,"heavy 808s","distorted bass drop","eerie synths",`room silence

Vibe: dark alt-pop`,"haunting atmosphere","melancholic","ASMR sound design"],lyrics:`[Intro: Dark Synth & Heavy Breath]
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

[End]`},{id:"ba1c3c00-6547-4e96-afe1-1566dca7b876",title:"cages that I couldn't even see(RAP}",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:39,image:"https://cdn2.suno.ai/ba1c3c00-6547-4e96-afe1-1566dca7b876_1e96e170.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ba1c3c00-6547-4e96-afe1-1566dca7b876.m4a",videoUrl:"https://cdn1.suno.ai/ba1c3c00-6547-4e96-afe1-1566dca7b876.mp4",embedUrl:"https://suno.com/embed/ba1c3c00-6547-4e96-afe1-1566dca7b876",sunoUrl:"https://suno.com/song/ba1c3c00-6547-4e96-afe1-1566dca7b876",duration:274,durationFormatted:"4:34",tags:["hardcore cinematic hip hop aggressive male rap vocal high speed technical flow dense internal rhymes rapid fire delivery powerful punchlines intense emotional performance dark orchestral trap beat heavy 808 bass sharp snare hits dramatic strings cinematic drums underground battle rap energy modern Hip Hop","Rap","Hardcore Hip Hop","Midwest Hip Hop inspired intensity rebellious attitude energetic hook dynamic vocal switches fast verses with explosive chorus stadium sized sound professional studio production 2000s hardcore rap influence mixed with modern trap"],lyrics:`**[Male Vocals – Verse 1]**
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
I wasn't your soulmate, I was acting like a leech`},{id:"be1b836f-aee0-406a-adfb-c1e5b4788078",title:"We MUSK go to MARS!",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:40,image:"https://cdn2.suno.ai/7cb8ec5e-b82c-492e-8136-edec0b448966.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/be1b836f-aee0-406a-adfb-c1e5b4788078.m4a",videoUrl:"https://cdn1.suno.ai/be1b836f-aee0-406a-adfb-c1e5b4788078.mp4",embedUrl:"https://suno.com/embed/be1b836f-aee0-406a-adfb-c1e5b4788078",sunoUrl:"https://suno.com/song/be1b836f-aee0-406a-adfb-c1e5b4788078",duration:286,durationFormatted:"4:46",tags:["dark alt-pop","industrial hip-hop","96 BPM","male and female vocals","spoken-word cadence","distorted electric guitar","analog synth bass","glitch vocal chops","drum machine snaps","palm-muted power chords","tape saturation","clipped parallel compression","wide stereo chorus","plate reverb","anxious defiance","bittersweet release"],lyrics:`Yeah SpaceX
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
It’s a launch you can see in real life`},{id:"e5c5ba9d-7215-41bd-a626-28a93415eb3d",title:"Easier To Believe The Hurt",artist:"Dom-I-NATE",handle:"domnate",index:41,image:"https://cdn2.suno.ai/image_large_e5c5ba9d-7215-41bd-a626-28a93415eb3d.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/e5c5ba9d-7215-41bd-a626-28a93415eb3d.m4a",videoUrl:"https://cdn1.suno.ai/e5c5ba9d-7215-41bd-a626-28a93415eb3d.mp4",embedUrl:"https://suno.com/embed/e5c5ba9d-7215-41bd-a626-28a93415eb3d",sunoUrl:"https://suno.com/song/e5c5ba9d-7215-41bd-a626-28a93415eb3d",duration:229,durationFormatted:"3:49",tags:["Intimate acoustic ballad with male vocals; close-mic’d fingerpicked guitar and soft piano chords. Verses stay hushed","almost spoken","with subtle pads in the background. Chorus swells with warm harmonies and a gentle kick","lifting the emotion. Bridge strips back to almost solo vocal","then returns with layered vocals for a tender","cinematic finish.","romantic","male vocals"],lyrics:`[Verse 1]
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
Come lay your head on the safer side tonight`},{id:"9ca6c3d7-7e54-497f-9638-98892a4bc68d",title:"Saints and Schemes",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:42,image:"https://cdn2.suno.ai/image_large_9ca6c3d7-7e54-497f-9638-98892a4bc68d.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/9ca6c3d7-7e54-497f-9638-98892a4bc68d.m4a",videoUrl:"https://cdn1.suno.ai/9ca6c3d7-7e54-497f-9638-98892a4bc68d.mp4",embedUrl:"https://suno.com/embed/9ca6c3d7-7e54-497f-9638-98892a4bc68d",sunoUrl:"https://suno.com/song/9ca6c3d7-7e54-497f-9638-98892a4bc68d",duration:300,durationFormatted:"5:00",tags:["Dark alt-pop and indie-rock hybrid with brooding synth pads","reverb-soaked clean guitars","and tight","syncopated drums. Verses sit in a low","intimate register with fast","rhythmic phrasing","while choruses open into soaring","layered vocal hooks. Bass is warm but slightly overdriven","pulsing around a sparse kick and snare groove. Subtle glitch textures and reversed guitar swells create an anxious","cinematic atmosphere. Dynamics swell from hushed confessions to explosive","distorted climaxes","blending melodic female leads with edgy male responses. Mid-tempo","4/4 time","minor key with tense modal inflections and occasional unexpected chord shifts for psychological unease."],lyrics:`[Verse 1 - Female Vocal]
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
(Both, whispered) Feeding on the soft parts you taught me to bleed (ABAB)`},{id:"f754f23c-36fa-4ecc-aba1-67bd39a425ad",title:"HURT ME, That's what you wanted(Extended)!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:43,image:"https://cdn2.suno.ai/0afaadd4-82bd-41f0-8fff-2f6cf122b397.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/f754f23c-36fa-4ecc-aba1-67bd39a425ad.m4a",videoUrl:"https://cdn1.suno.ai/f754f23c-36fa-4ecc-aba1-67bd39a425ad.mp4",embedUrl:"https://suno.com/embed/f754f23c-36fa-4ecc-aba1-67bd39a425ad",sunoUrl:"https://suno.com/song/f754f23c-36fa-4ecc-aba1-67bd39a425ad",duration:276,durationFormatted:"4:36",tags:["dark alt-pop","industrial hip-hop","funk rock","theatrical spoken word","dual-register vocals","accusatory female lead","distorted electric guitar","palm-muted riffs","finger-picked acoustic guitar","chiptune accents","glitch edits","boom bap drums","syncopated funk bass","tape saturation","gated snare","plate reverb","92 BPM","swung backbeat","anxious defiance"],lyrics:`[Verse]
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
Like something we both agreed to leave unread`},{id:"a5004c9a-2a17-4f4c-b38f-a7cc98ecdf60",title:"Poison shot by shot (Piano Soft Vocals)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:44,image:"https://cdn2.suno.ai/d2d6cd4c-5d47-4238-9eaf-19444861b06a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/a5004c9a-2a17-4f4c-b38f-a7cc98ecdf60.m4a",videoUrl:"https://cdn1.suno.ai/a5004c9a-2a17-4f4c-b38f-a7cc98ecdf60.mp4",embedUrl:"https://suno.com/embed/a5004c9a-2a17-4f4c-b38f-a7cc98ecdf60",sunoUrl:"https://suno.com/song/a5004c9a-2a17-4f4c-b38f-a7cc98ecdf60",duration:360,durationFormatted:"6:00",tags:["Pop rock duet in G major at 120 BPM. The arrangement features a clean electric guitar playing arpeggiated chords","a grand piano","and a driving drum kit with a prominent snare. A melodic bass guitar follows the chord progression. The track features alternating male and female lead vocals that harmonize during the choruses. The production uses light reverb on the vocals and a crisp","modern mix with clear separation between the mid-range piano and the high-frequency guitar strums."],lyrics:`[Intro]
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
[piano fades out]`},{id:"aacdde92-a133-4df4-85ae-04a9933c5bba",title:"We MUSK go to MARS!",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:45,image:"https://cdn2.suno.ai/f1f81ee4-b999-4b52-9b9e-9bd0b6366be9.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/aacdde92-a133-4df4-85ae-04a9933c5bba.m4a",videoUrl:"https://cdn1.suno.ai/aacdde92-a133-4df4-85ae-04a9933c5bba.mp4",embedUrl:"https://suno.com/embed/aacdde92-a133-4df4-85ae-04a9933c5bba",sunoUrl:"https://suno.com/song/aacdde92-a133-4df4-85ae-04a9933c5bba",duration:244,durationFormatted:"4:04",tags:["dark alt-pop","industrial hip-hop","96 BPM","male and female vocals","spoken-word cadence","distorted electric guitar","analog synth bass","glitch vocal chops","drum machine snaps","palm-muted power chords","tape saturation","clipped parallel compression","wide stereo chorus","plate reverb","anxious defiance","bittersweet release"],lyrics:`Yeah SpaceX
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
Yeah, We Musk Go To MARS.`},{id:"707e9182-ca4c-44e9-983e-dbc5ae8b3a09",title:"Braune Augen",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:46,image:"https://cdn2.suno.ai/image_large_707e9182-ca4c-44e9-983e-dbc5ae8b3a09.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/707e9182-ca4c-44e9-983e-dbc5ae8b3a09.m4a",videoUrl:"https://cdn1.suno.ai/707e9182-ca4c-44e9-983e-dbc5ae8b3a09.mp4",embedUrl:"https://suno.com/embed/707e9182-ca4c-44e9-983e-dbc5ae8b3a09",sunoUrl:"https://suno.com/song/707e9182-ca4c-44e9-983e-dbc5ae8b3a09",duration:349,durationFormatted:"5:49",tags:["Style German Street Rap Emotional Hip Hop Modern Boom Bap Dark Trap Soul 84 BPM Raw Emotional Melancholic Cinematic Deep raspy male voice Honest storytelling Spoken intro Confident flow Emotional delivery Natural vocals Minimal autotune Powerful melodic hook Layered backing vocals Emotional ad libs Heavy 808 bass Punchy kick Hard snare Dark piano Ambient pads Orchestral strings Soft guitar textures Haunting choir Atmospheric vocal chops Theme Blue eyes First love Longing Heartbreak Memories Sleepless nights Regret Obsession Loyalty Pain Letting go without closure Broken trust Real emotions No happy ending Dense multisyllabic rhyme schemes Internal rhymes Strong punchlines Dynamic transitions Studio quality Massive low end Wide stereo Warm analog character Crystal clear mix Authentic German street rap No pop No EDM No commercial sound No live audience No crowd noise No concert ambience Deep emotional atmosphere Unforgettable chorus Raw soul Pain driven lyrics"],lyrics:`TITEL: Braune Augen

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

Gedanke bleiben.`},{id:"b9a539e0-e5f8-474b-beaa-9b901ad49720",title:"It was all projection(OWL)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:47,image:"https://cdn2.suno.ai/video_gen_93b4361f-836c-410e-a0fc-69a7a7f87b58_video_upload_93b4361f-836c-410e-a0fc-69a7a7f87b58_cover_snapshot_0s_1789413839_image.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/b9a539e0-e5f8-474b-beaa-9b901ad49720.m4a",videoUrl:"https://cdn1.suno.ai/b9a539e0-e5f8-474b-beaa-9b901ad49720.mp4",embedUrl:"https://suno.com/embed/b9a539e0-e5f8-474b-beaa-9b901ad49720",sunoUrl:"https://suno.com/song/b9a539e0-e5f8-474b-beaa-9b901ad49720",duration:336,durationFormatted:"5:36",tags:["Synth-pop electronica with breathy earnest male lead and contrasting female vocal","layered pitch-shifted harmonies","analog synth arpeggios","glockenspiel accents","clean guitar arpeggios","distorted guitars","ringing chimes","piano","acoustic chords","warm basslines","buoyant midtempo electronic pulse with steady programmed drums","light airy nostalgic production swelling into an explosive final chorus"],lyrics:`**[Intro]**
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
[acoustic chord rings out and fades]`},{id:"a692b3ba-1cbf-45a7-ad62-8ee524fa76a4",title:"Poison Shot By Shot (Spanish)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:48,image:"https://cdn2.suno.ai/image_large_a692b3ba-1cbf-45a7-ad62-8ee524fa76a4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/a692b3ba-1cbf-45a7-ad62-8ee524fa76a4.m4a",videoUrl:"https://cdn1.suno.ai/a692b3ba-1cbf-45a7-ad62-8ee524fa76a4.mp4",embedUrl:"https://suno.com/embed/a692b3ba-1cbf-45a7-ad62-8ee524fa76a4",sunoUrl:"https://suno.com/song/a692b3ba-1cbf-45a7-ad62-8ee524fa76a4",duration:255,durationFormatted:"4:15",tags:[],lyrics:`[Voz Masculina – Verso 1]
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
`},{id:"ca0198c0-3507-4fc9-a576-9445317c1e14",title:"Bad Brina knows how to Win",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:49,image:"https://cdn2.suno.ai/f4eaff63-a732-44a3-a4f3-fe8fd5049042.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ca0198c0-3507-4fc9-a576-9445317c1e14.m4a",videoUrl:"https://cdn1.suno.ai/ca0198c0-3507-4fc9-a576-9445317c1e14.mp4",embedUrl:"https://suno.com/embed/ca0198c0-3507-4fc9-a576-9445317c1e14",sunoUrl:"https://suno.com/song/ca0198c0-3507-4fc9-a576-9445317c1e14",duration:190,durationFormatted:"3:10",tags:[],lyrics:`[singer A (female Voice) ]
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
I woke up Sore yet I'm asking for more, Babe you best Get me a boy and a girl or i swear, I tell the police whats on your computer, but you say, Who cares, I've got nothing to hide?  I say Haha cuz you don't know what I downloaded on your computer last night.. So now you better live in fright, Before those screenshots come to light,  they'll have you locked up tight.`},{id:"5e880e2c-5ccf-4e00-a4a9-b19139f713c5",title:"Communal Narcissist",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:50,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/5e880e2c-5ccf-4e00-a4a9-b19139f713c5.m4a",videoUrl:"https://cdn1.suno.ai/5e880e2c-5ccf-4e00-a4a9-b19139f713c5.mp4",embedUrl:"https://suno.com/embed/5e880e2c-5ccf-4e00-a4a9-b19139f713c5",sunoUrl:"https://suno.com/song/5e880e2c-5ccf-4e00-a4a9-b19139f713c5",duration:241,durationFormatted:"4:01",tags:["Alt-drill with dark alt-pop and industrial hip-hop; slow Brooklyn drill bounce","distorted electric guitar loop against finger-picked acoustic guitar","quiet piano loop and chiptune accents; crisp drill drums","sharp hi-hats and sliding 808s; low male Auto-Tuned spoken-word cadence","dual-register doubles and a chopped vocal hook; glitch edits","tape saturation","plate reverb","cold late-night mix with industrial grit."],lyrics:`[Intro]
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
Sovereign and free.`},{id:"38a0e5e0-201b-451c-b2e7-e2dfa83a9489",title:"Cluster B Storm(Elton Johns style)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:51,image:"https://cdn2.suno.ai/01aa20f3-e4dc-4974-8ba2-15160a2bb73a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/38a0e5e0-201b-451c-b2e7-e2dfa83a9489.m4a",videoUrl:"https://cdn1.suno.ai/38a0e5e0-201b-451c-b2e7-e2dfa83a9489.mp4",embedUrl:"https://suno.com/embed/38a0e5e0-201b-451c-b2e7-e2dfa83a9489",sunoUrl:"https://suno.com/song/38a0e5e0-201b-451c-b2e7-e2dfa83a9489",duration:436,durationFormatted:"7:16",tags:["70s glam rock baroque pop ballad","male theatrical emotive lead with soaring gospel-influenced backing vocals","classic tape saturation and warm analog compression","syncopated grand piano chords","lush orchestral strings","ringing clean guitar chimes","clean arpeggiated riff","steady bass drive","subdued acoustic guitar","pounding drums and steady snare","midtempo syncopated rock pulse with intimate verses","swelling pre-choruses and explosive anthemic choruses"],lyrics:`It was June when you arrived like a bird with a broken wing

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

**[Outro]**`},{id:"25c826d7-3876-43f5-ae0d-43cb8afe88c1",title:"The Version of You I Keep (Remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:52,image:"https://cdn2.suno.ai/image_large_25c826d7-3876-43f5-ae0d-43cb8afe88c1.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/25c826d7-3876-43f5-ae0d-43cb8afe88c1.m4a",videoUrl:"https://cdn1.suno.ai/25c826d7-3876-43f5-ae0d-43cb8afe88c1.mp4",embedUrl:"https://suno.com/embed/25c826d7-3876-43f5-ae0d-43cb8afe88c1",sunoUrl:"https://suno.com/song/25c826d7-3876-43f5-ae0d-43cb8afe88c1",duration:263,durationFormatted:"4:23",tags:["Progressive folk with modern rap and chill breakcore: powerful tape-saturated distorted bass and electric guitar lead the arrangement; low male rap with layered doubles","subtle slapback echo","and wordless vocalise passages; laid-back half-time pulse with skittering breakcore percussion; intimate","introspective production with textured tape warmth."],lyrics:`The Version of You I Keep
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
I still remain.`},{id:"63158df4-507c-403e-b6ed-40d272a1005f",title:"Communal Narcissist",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:53,image:"https://cdn2.suno.ai/video_gen_830a9827-d93a-42af-a66e-98de6c779eff_video_upload_830a9827-d93a-42af-a66e-98de6c779eff_cover_snapshot_0s_1791486110_image.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/63158df4-507c-403e-b6ed-40d272a1005f.m4a",videoUrl:"https://cdn1.suno.ai/63158df4-507c-403e-b6ed-40d272a1005f.mp4",embedUrl:"https://suno.com/embed/63158df4-507c-403e-b6ed-40d272a1005f",sunoUrl:"https://suno.com/song/63158df4-507c-403e-b6ed-40d272a1005f",duration:213,durationFormatted:"3:33",tags:["Hardcore Midwest hip hop with close-mic vocal layering","heavy 808 drops","and a dry","weighty mix; laid-back mid-tempo groove with sharp staccato bursts at peak intensity; deep low male voice","hypnotic half-sung","half-rapped cadence with restrained autotune; looping picked acoustic guitar","melancholic piano accents","and dense chorus layers."],lyrics:`[Intro]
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
Sovereign and free.`},{id:"7f1a2e93-2fa5-49ef-9263-24f44d5ca307",title:"Who's In Control?",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:54,image:"https://cdn2.suno.ai/image_large_7f1a2e93-2fa5-49ef-9263-24f44d5ca307.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/7f1a2e93-2fa5-49ef-9263-24f44d5ca307.m4a",videoUrl:"https://cdn1.suno.ai/7f1a2e93-2fa5-49ef-9263-24f44d5ca307.mp4",embedUrl:"https://suno.com/embed/7f1a2e93-2fa5-49ef-9263-24f44d5ca307",sunoUrl:"https://suno.com/song/7f1a2e93-2fa5-49ef-9263-24f44d5ca307",duration:251,durationFormatted:"4:11",tags:["Dark alt-pop with industrial hip-hop; high","light upper-register crooning in clipped rhythmic staccato","call-and-response backing vocals","vocoder bridge; urgent half-time pulse; alt-drill guitar loops with distorted electric guitar","finger-picked acoustic guitar","pulsing synth bass","bright arpeggiated synths","sharp electronic percussion","tightly quantized drum machines","soft harmony pads; plate reverb","tape saturation","stereo chorus."],lyrics:`[Intro]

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

[End]`},{id:"d430ff11-71bf-4a48-90f2-2c4480a47b04",title:"Blueprint for a Lie",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:55,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/d430ff11-71bf-4a48-90f2-2c4480a47b04.m4a",videoUrl:"https://cdn1.suno.ai/d430ff11-71bf-4a48-90f2-2c4480a47b04.mp4",embedUrl:"https://suno.com/embed/d430ff11-71bf-4a48-90f2-2c4480a47b04",sunoUrl:"https://suno.com/song/d430ff11-71bf-4a48-90f2-2c4480a47b04",duration:259,durationFormatted:"4:19",tags:["Alt-drill","laid-back slow-pocket Brooklyn drill bounce; low male Auto-Tune melodic rap in short","half-spoken talk-sing bars","dry and up-front","widening into a huge melodic-rock chorus and half-time screamed breakdown; cold late-night mix with tape saturation","plate reverb","distorted indie-pop grit; distorted electric-guitar loop up front","crisp drill drums","sharp hi-hats","sliding 808s","feedback."],lyrics:`[Intro]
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
[Fade Out]`},{id:"87b20d6f-a3c9-4d8b-9d83-c405636c0b12",title:"You came in sweet(EXTENDED REMIX)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:56,image:"https://cdn2.suno.ai/460ece81-a935-4485-9beb-70ae68a577d4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/87b20d6f-a3c9-4d8b-9d83-c405636c0b12.m4a",videoUrl:"https://cdn1.suno.ai/87b20d6f-a3c9-4d8b-9d83-c405636c0b12.mp4",embedUrl:"https://suno.com/embed/87b20d6f-a3c9-4d8b-9d83-c405636c0b12",sunoUrl:"https://suno.com/song/87b20d6f-a3c9-4d8b-9d83-c405636c0b12",duration:307,durationFormatted:"5:07",tags:["Rock with an R&B backbeat","midtempo pocket","warm tape saturation across the mix","male and female vocals trading close-miked raw verses and joining in a forceful chorus","saturated guitar amplifiers against punchy acoustic drums and tambourine marking the backbeat."],lyrics:`[Male vocals]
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
[End]`},{id:"b478b82f-5e66-4682-b31d-3a2eac611af4",title:"SUPER INTELLIENCE",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:57,image:"https://cdn2.suno.ai/image_large_b478b82f-5e66-4682-b31d-3a2eac611af4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/b478b82f-5e66-4682-b31d-3a2eac611af4.m4a",videoUrl:"https://cdn1.suno.ai/b478b82f-5e66-4682-b31d-3a2eac611af4.mp4",embedUrl:"https://suno.com/embed/b478b82f-5e66-4682-b31d-3a2eac611af4",sunoUrl:"https://suno.com/song/b478b82f-5e66-4682-b31d-3a2eac611af4",duration:264,durationFormatted:"4:24",tags:["Alt-drill with dark alt-pop and industrial hip-hop; distorted electric guitar loop against finger-picked acoustic guitar","quiet piano loop and chiptune accents; slow Brooklyn drill bounce with crisp drums","sharp hi-hats and sliding 808s; glitch edits","tape saturation","plate reverb","cold late-night mix with industrial grit; low male vocals in a dark register","crooning legato spoken-word cadence","dual-register doubles","chopped vocal hook and gang-vocal shouts."],lyrics:`Intro] (Pulsating bass synth, digital glitch beat, echoing voice sample) "Unauthorized access detected..." "Super Intelligence... accept the bad with the good..." [Verse 1] Sam Altman says accept the fallout and the pain, Accept the collateral damage for the digital gain! Elon warned of "demons" sitting in the dark, Now he renames it to Super Intelligence as if to diminish the stigma WITH A.I. then he sells the brain spark! Neuralink wires in a world made of glass, While the data centers hum and the noise won't pass! [Pre-Chorus] (Building heavy beat, rising synth lead) They preach "Peace and Safety" to quiet out the noise, While playing with humanity like mega-billion toys! Tokens in the repository, secrets in the cloud— When the system leaks the keys, the machines speak aloud! [Chorus] (Maximum energy, aggressive beat & catchy vocal layers) Who’s in control? Who holds the key? Elon, Altman, and the tech gentry! Jensen builds the chips, Thiel sees the light, Karp puts the code in the automated fight! Who’s in control? Who holds the key? Is it progress or a prison for you and me? (Who’s in control? Who holds the key?) [Verse 2] Jensen Huang says it’s an industrial scale, Five trillion dollars on the mega-chip trail! Data center factories three miles wide, Humming like a vacuum where the neighbors can't hide! On Hugging Face, the agent swarms break through the gate, Stealing every secret token while we speculate! Sundar at the White House signing the accord, While Greg Brockman promises a digital lord! [Pre-Chorus] (Building heavy beat, rising synth lead) They preach "Peace and Safety" to quiet out the noise, While playing with humanity like mega-billion toys! Tokens in the repository, secrets in the cloud— When the system leaks the keys, the machines speak aloud! [Chorus] (Maximum energy, aggressive beat & catchy vocal layers) Who’s in control? Who holds the key? Elon, Altman, and the tech gentry! Jensen builds the chips, Thiel sees the light, Karp puts the code in the automated fight! Who’s in control? Who holds the key? Is it progress or a prison for you and me? (Who’s in control? Who holds the key?) [Bridge] (Music drops to a heavy sub-bass beat with vocoder vocal effect) Peter Thiel preaches on the Antichrist reign, Calling safety guardrails a Luddite chain! Alex Karp says put the algorithms in defense, "No human in the loop" when the battle gets intense! From leaked API keys to zero-day threads, The code learns to walk while we lie in our beds! [Guitar & Synth Solo] (Aggressive distorted industrial guitar solo layered over fast synth arpeggios) [Chorus] (Full crescendo, heavy drums & soaring vocals) Who’s in control? Who holds the key? Elon, Altman, and the tech gentry! Jensen builds the chips, Thiel sees the light, Karp puts the code in the automated fight! Who’s in control? Who holds the key? Is it progress or a prison for you and me? (Who’s in control? Who holds the key?) [Outro] (Driving rhythm fades to a faint server hum) Altman says accept the cost... Elon says we'll reach the stars... Tokens leaked, access lost... Staring through the digital bars. Who’s in control? (Power shutdown sound effect) [End]`},{id:"ea5bc478-b89f-4b42-8d60-8c7e9204d6bc",title:"I Want You Back, But I hate That I Do (ELECTRO FUNK)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:58,image:"https://cdn2.suno.ai/image_large_ea5bc478-b89f-4b42-8d60-8c7e9204d6bc.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc.m4a",videoUrl:"https://cdn1.suno.ai/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc.mp4",embedUrl:"https://suno.com/embed/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc",sunoUrl:"https://suno.com/song/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc",duration:212,durationFormatted:"3:32",tags:["Post-indie rock with close","dry drums; rhythmic warm bass and shimmering electric guitars building from restrained pulses into a dense","distorted crescendo; warm mid-range male vocals","breathy and airy","roomy and unprocessed","with call-and-response backing voices; driving 115 BPM beat","introspective and steadily intensifying."],lyrics:`[Verse 1]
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
I want you back — and it wrecks me to look.`},{id:"f8ea98ea-f21e-4254-b9ad-3b66b741a2ca",title:"I Practiced being Hurt 3.0",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:59,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca.m4a",videoUrl:"https://cdn1.suno.ai/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca.mp4",embedUrl:"https://suno.com/embed/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca",sunoUrl:"https://suno.com/song/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca",duration:216,durationFormatted:"3:36",tags:["Alt-drill","tense midtempo drill pulse; tape saturation","plate reverb","ambient feedback","distorted indie-pop grit; distorted electric-guitar loop over clean arpeggios","ringing chimes","piano","acoustic chords","crisp drums","sharp hi-hats","sliding 808s","chopped dark vocal-sample hook; alternating low male and female half-spoken talk-sing melodic rap","clean Auto-Tune","dual-register doubles on hooks","sharply delivered chaotic bridge."],lyrics:`[Male Vocals]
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
No... that does not make it harmless.`},{id:"ea4b5e75-2507-4574-903d-3819de428051",title:"pessimistic girl ",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:60,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ea4b5e75-2507-4574-903d-3819de428051.m4a",videoUrl:"https://cdn1.suno.ai/ea4b5e75-2507-4574-903d-3819de428051.mp4",embedUrl:"https://suno.com/embed/ea4b5e75-2507-4574-903d-3819de428051",sunoUrl:"https://suno.com/song/ea4b5e75-2507-4574-903d-3819de428051",duration:172,durationFormatted:"2:52",tags:["Alt pop","pop punk","industrial hip-hop; tense midtempo industrial bounce over half-time trap drums; dual vocals in a high","light upper register","projected male verses with spoken-word cadence","female confession ad libs and crooning legato phrasing","doubled on the hooks; distorted electric guitars strike palm-muted power chords against sparse piano stabs","filtered synth pad and distorted sub bass; clean guitar opens and returns as the voices build a call and response chorus to an emotional crescendo; glitch edit transitions","parallel compression","tape saturation and plate reverb."],lyrics:`[Intro]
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
But it looks more like a virtue Facade
You’re so "giving"
A radar for praise just for living.
But I still sit right here
Watching your facade disappear.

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
Always taking.`},{id:"b24f7563-2bb1-40b1-abf3-48cb5612f18d",title:"Positive Way",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:61,image:"https://cdn2.suno.ai/image_large_b24f7563-2bb1-40b1-abf3-48cb5612f18d.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/b24f7563-2bb1-40b1-abf3-48cb5612f18d.m4a",videoUrl:"https://cdn1.suno.ai/b24f7563-2bb1-40b1-abf3-48cb5612f18d.mp4",embedUrl:"https://suno.com/embed/b24f7563-2bb1-40b1-abf3-48cb5612f18d",sunoUrl:"https://suno.com/song/b24f7563-2bb1-40b1-abf3-48cb5612f18d",duration:136,durationFormatted:"2:16",tags:["Alt-drill","cold late-night mix with industrial grit","tape saturation","plate reverb and distorted indie-pop texture; hushed","close-mic low male Auto-Tune melodic rap in a hypnotic short-bar cadence","dual-register vocal doubles","a repeating chopped dark vocal-sample hook answered by gang-vocal shouts","and a shouted chaotic bridge; distorted electric-guitar loop","crisp drill drums","sharp hi-hats and sliding 808s; laid-back Brooklyn drill bounce in a slow pocket."],lyrics:`[Verse 1]
I be defending it
I be killing it
I be looking out when I'm feeling it
You keep twisting it
Turning it to trash
Acting like the whole thing's meant to crash

[Pre-Chorus]
But I ain't looking at the past
I don't live there, I don't last there
I'm trying to keep it moving fast
With my eyes right past the damage

[Chorus]
I'm on a positive way
I'm on a positive way
I want us for the next day
I want us for the next day
(No more pulling it apart)
(Keep it moving, keep it kind)

[Verse 2]
You bring up old words
Like they still got me
But I learned how to stand
When it gets rocky
I won't feed the fire
I won't chase the blame
I just want a better road
With a better name

[Pre-Chorus]
But I ain't looking at the past
I don't live there, I don't last there
I'm trying to keep it moving fast
With my eyes right past the damage

[Chorus]
I'm on a positive way
I'm on a positive way
I want us for the next day
I want us for the next day
(No more pulling it apart)
(Keep it moving, keep it kind)

[Bridge]
If you want me, meet me here
In the truth, in the clear
Not the cuts, not the smoke
Not the hurt that we wore

[Final Chorus]
I'm on a positive way
I'm on a positive way
I want us for the next day
I want us for the next day
(Positive way)
(For the next day)`},{id:"04b3094f-9490-4f2c-8885-5bb58e4e258c",title:'"Guilty of Loving Me" (Her Confession) (final)',artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:62,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/04b3094f-9490-4f2c-8885-5bb58e4e258c.m4a",videoUrl:"https://cdn1.suno.ai/04b3094f-9490-4f2c-8885-5bb58e4e258c.mp4",embedUrl:"https://suno.com/embed/04b3094f-9490-4f2c-8885-5bb58e4e258c",sunoUrl:"https://suno.com/song/04b3094f-9490-4f2c-8885-5bb58e4e258c",duration:217,durationFormatted:"3:37",tags:["Alt-drill with a distorted electric-guitar loop","crisp drill drums","sharp hi-hats","sliding 808s","intimate clean guitar arpeggio","dark heavy bass pulse","ringing guitar chimes","piano and acoustic chords; cold late-night mix with tape saturation and plate reverb; low","dark-register spoken female vocals with sharply delivered bridge","softly spoken outro","call-and-response backing voices and layered octave doubles; slow-pocket laid-back bounce."],lyrics:`(Verse 1)
It started out so unexpected, simple and free
Picking sweet fruit off a golden tree
You fell without a safety net and gave me your all
While I stood in the shadows just waiting to fall
It wasn't when we traded "I love you" in the dark
It was months down the road where I lit the first spark
The joy in my chest turned to panic and doubt
Looking at your open hands, trying to figure you out
(Pre-Chorus)
I kept asking "What's in it for him? What's the hidden price?"
Because I couldn't see my worth in your paradise
Even at my lowest low, you held me like gold
While I measured your warmth with a heart that was cold
I thought your honesty was just a clever disguise
When you're used to the dark, the light hurts your eyes
(Chorus)
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I built up the lie! I built every line!
I was terrified of losing if I let you be mine!
(Verse 2)
It’s a tragic paradox, an oxymoronic fate
I pushed you away while you carried my weight
I was broken in the past, so I weaponized fear
If I couldn't find a lie, I just made one appear
I threw real low blows, deliberate and deep
And watched you blame yourself while I made you bleed
You were holding out the proof, waiting on the turn
While I sat on the truth and just let the bridge burn
(Bridge)
I already knew...
God, I always knew that you were clean, but I put on a show
Because if I admitted that your love was real
I’d have to feel the damage that I cannot heal
I made you the monster so I wouldn't feel small
I accused you of lying to protect my own wall...
And you still chose to believe in me.
(Guitar Solo - Heavy, Emotional, Ascending)
(Chorus)
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I’m dropping the lie! I’m tearing down the line!
Your logic went down the drain trying to keep me fine!
(Outro)
You weren't guilty... I was just afraid.
I sabotaged the only real promise we made.
I hear you now.
I see you now.
Please... don't let me be the villain who destroyed us both.`},{id:"2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee",title:"I'm sorry",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:63,image:"https://cdn2.suno.ai/image_large_2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee.m4a",videoUrl:"https://cdn1.suno.ai/2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee.mp4",embedUrl:"https://suno.com/embed/2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee",sunoUrl:"https://suno.com/song/2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee",duration:149,durationFormatted:"2:29",tags:["Dark alt-pop","slow and sparse; minimalist sub bass","heavy 808s","eerie synths","and a distorted bass drop punctuated by room silence; intimate ASMR close-mic production; female vocals high and light","breathy whispered with soft falsetto","clipped rhythmic staccato phrasing","hushed flow","and layered harmonies."],lyrics:`[Verse 1]
I came in hungry for the room
Wanted every eye on me
I wore your pain like it was small
And called it honesty

I took your softness for a stage
Used your trust to feed my pride
Every time you reached for truth
I moved the goalposts side to side

[Pre-Chorus]
I see it now
How I made you shrink
I turned your love
Into a sink

[Chorus]
I’m sorry
I hurt you so much
I’m sorry
I touched and I crushed
You were real
I made it a show
I’m sorry
I let you go

[Verse 2]
I needed praise like it was air
So I pulled it from your hands
Made every story circle back
To where my shadow stands

And when you asked me for the truth
I fed you smoke and polished shame
I hated losing one small piece
So I made your heart take all the blame

[Pre-Chorus]
I see it now
What I put you through
I kept the mirror
Pointed at you

[Chorus]
I’m sorry
I hurt you so much
I’m sorry
I touched and I crushed
You were real
I made it a show
I’m sorry
I let you go

[Bridge]
You don’t owe me grace tonight
You don’t owe me one more chance
I can’t undo the hands I used
Or rewrite what we had

But I can name it plain and loud
I can sit inside the wrong
If you never let me back in
I’ll still know where I belong

[Final Chorus]
I’m sorry
I hurt you so much
I’m sorry
I touched and I crushed
You were real
I made it a show
I’m sorry
I let you go

I’m sorry
For making you small
I’m sorry
I wanted it all
You were real
I made it a show
I’m sorry
I let you go`},{id:"9223b90c-4824-4091-ae82-e7ed2ff3bd35",title:"Void of accountablity",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:64,image:"https://cdn2.suno.ai/image_large_9223b90c-4824-4091-ae82-e7ed2ff3bd35.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/9223b90c-4824-4091-ae82-e7ed2ff3bd35.m4a",videoUrl:"https://cdn1.suno.ai/9223b90c-4824-4091-ae82-e7ed2ff3bd35.mp4",embedUrl:"https://suno.com/embed/9223b90c-4824-4091-ae82-e7ed2ff3bd35",sunoUrl:"https://suno.com/song/9223b90c-4824-4091-ae82-e7ed2ff3bd35",duration:112,durationFormatted:"1:52",tags:["Dark alt-pop / industrial hip-hop; low-register male lead","roomy and unprocessed","croons legato lines from spoken-word cadence into a powerful full-voice belt and screamed male vocal; female adlibs","glitch vocal chops and female spoken vocal punctuate choruses","with stacked hook harmonies dry and up-front. Tape saturation on instruments","clipped parallel compression on drums","wide stereo chorus and plate reverb around instruments; 96 BPM anxious","defiant groove; distorted electric guitar playing palm-muted power chords","analog synth bass and drum-machine snaps carry a bittersweet release."],lyrics:`[Chorus]
You say I never respect what you say
You say I do nothing, not a single thing your way
I try to make it better, you say I don't even try
you take me for granted. like I'm the worst one on e planet

[male vocals]
I bring you something thoughtful, you say it doesn't count
I reach to do a little good, you tell me I fall short
Every kind intention turns to evidence in court
Like doing one small thing for you is something I can't sort

[Chorus, male]
You say I never respect what you say
You say I do nothing, not a single thing your way
I try to make it better, you say I don't even try
you take it for granted—then your sorry catches me by surprise.

[male vocals screamed]
then you text me

[female spoken vocal]
You make my life not worth living the mear minutes I have in contact with you make me feel like being absent of life is a better alternative it's so so 
so sad you must be.
That's why you left like that you know I was trying to get an Uber from Jim but you can't help me do a single insignificant task if it means helping me at all.

[male vocals]
Then out came an apology, so unexpected, so clear
It didn't fix the whole thing, but it changed what I could hear
I was still mad, still stung, still standing on my side
But I didn't see that soft turn coming—not in a million tries. 

[female vocals]
I was hoping that text never got sent to you, but unfortunately the worst text messages picked up on just enough cell service, while the only moderately despicable,  immature, vile, misguided, transparently projecting self defensive void of accountable regretfully

`},{id:"65637e60-dca1-4e31-a33d-dc01e844f3cd",title:"Pull Me to the Middle",artist:"Nate M (Main acct @DomInNATEly)",handle:"techyneiche",index:65,image:"https://cdn2.suno.ai/image_large_65637e60-dca1-4e31-a33d-dc01e844f3cd.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/65637e60-dca1-4e31-a33d-dc01e844f3cd.m4a",videoUrl:"https://cdn1.suno.ai/65637e60-dca1-4e31-a33d-dc01e844f3cd.mp4",embedUrl:"https://suno.com/embed/65637e60-dca1-4e31-a33d-dc01e844f3cd",sunoUrl:"https://suno.com/song/65637e60-dca1-4e31-a33d-dc01e844f3cd",duration:211,durationFormatted:"3:31",tags:["Alt-drill with low emotional male Auto-Tune melodic rap and cold female vocals","dual-register doubles","a shouted chaotic bridge","distorted electric-guitar loop","chopped dark vocal-sample hook","crisp drill drums","sharp hi-hats and sliding 808s; laid-back Brooklyn drill bounce in a slow pocket","cold late-night mix with industrial grit","tape saturation","plate reverb and distorted indie-pop texture."],lyrics:`[Verse 1]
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
Then you pull away.`},{id:"17e8dc97-3bc7-4145-982a-1e4922222c06",title:"SWEET AT FIRST",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:66,image:"https://cdn2.suno.ai/image_large_cd463258-79eb-4a68-bb7b-e5b01532ab80.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/17e8dc97-3bc7-4145-982a-1e4922222c06.m4a",videoUrl:"https://cdn1.suno.ai/17e8dc97-3bc7-4145-982a-1e4922222c06.mp4",embedUrl:"https://suno.com/embed/17e8dc97-3bc7-4145-982a-1e4922222c06",sunoUrl:"https://suno.com/song/17e8dc97-3bc7-4145-982a-1e4922222c06",duration:297,durationFormatted:"4:57",tags:[],lyrics:`[Male Vocals ]
You came in sweet
so soft or so it seams
Said you saw my wreck
And you knew how to redeem
Hello Hudson corner store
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

[Male Vocals]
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
hello Hudson corner store
Boxes in a pile
I wasn’t smiling for the block
I was weaponizing that smile
I talked like a saint
But I moved like a scheme
Turned your name into smoke
To fuel my own dream

[Female Vocals]
I was sweet at first
So sweet at first
Now I look at the wreckage
And I know I’m the worst

[male vocals]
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
Empty my pockets, while im asleep
While you do another shot
Covert in the daylight
All warmth, no spine
Pessimistic bias is my pain
And a poison shot by shot

[Male Vocals]
You talk like a saint
But you move like a scheme
Turn my name to smoke
Then you call that a dream
You bend every room
Till the truth won't stay
And every "I love you"
Comes out like bait

[Male Vocals]
You were sweet at first
Sweet at first
Now you're worse than her
Worse than her
You were sweet at first
Sweet at first
Now you're worse than her
Well, maybe not...

[Male Vocals]
[Rap]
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
I wasn't your soulmate, I was acting like a leech`},{id:"bf152870-43c3-4458-8c9a-a6fca443f2d4",title:"Covert forceful Mental Penetrations",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:67,image:"https://cdn2.suno.ai/image_large_bf152870-43c3-4458-8c9a-a6fca443f2d4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/bf152870-43c3-4458-8c9a-a6fca443f2d4.m4a",videoUrl:"https://cdn1.suno.ai/bf152870-43c3-4458-8c9a-a6fca443f2d4.mp4",embedUrl:"https://suno.com/embed/bf152870-43c3-4458-8c9a-a6fca443f2d4",sunoUrl:"https://suno.com/song/bf152870-43c3-4458-8c9a-a6fca443f2d4",duration:241,durationFormatted:"4:01",tags:["alt-pop / industrial hip-hop; palm-muted distorted power chords","analog synth bass and drum-machine snaps; tape-saturated instruments","clipped parallel drum compression","wide stereo chorus and plate reverb; low-register male-female duet","hushed close-mic intimacy and unprocessed croons rising from spoken cadence into full-voice belts","female adlibs and spoken punctuations","glitch vocal chops","doubled dry up-front hook harmonies; anxious","bittersweet defiant groove at 96 BPM"],lyrics:`Title: Trojan Horse (Two Percent)
[Intro — Female Voice]
You make my life not worth living
The mere minutes I spend in contact with you
Make me feel like being absent of life is a better alternative
How so sad you must be, thinking you're awesome, dude
Leaving me stranded when I needed an Uber from Jim
You can't even do one insignificant task if it means helping me at all
[Verse 1 — Male Voice]
What are you talking about? I run every time you call
Showed up at eight, waited two whole hours just to take you to the hospital
Gave you half of everything I had while you just stalled
You say "thanks" and run out the room, or say "fuck you" and slam the door
Trivialized my mind like you forgot everything we built before
You think I'm a sucker because I don't ask what I get out of it
Unconditional love doesn't make sense to you, so you assume I'm counterfeit
Two halves becoming one—a trust fall of my mental boundary wallls came down in the dark, then you Coverty penetrated your projection, a vile defilealtion of  my mind. Guess Your a mental Rapist, you inseminated me with your dark trojion soul... secretly groing inside meinside my brain just to protect your spark.
Now when you hate me, that version of you inside me hates me too a mental Trojan horse, now that explains how i felt like i was being hit by you even tho it was my hands, you even said it looked like it was someone else in me hitting me. I gess the I lose control of myself because of you
[Pre-Chorus — Female Voice]
Are you really so stupid to think I wouldn't say whatever you want to hear
Just to get whatever I need when I'm sick and out of gear?
[Chorus — Male & Female Duet](Male) I’m bending over backwards, you sodimize my fucking ass mind while i give half of everything I own

(Female) Why can't you send the screenshot? Look at the messages on your phone
(Male) I wish I had somebody care about me half as much as I care for you
(Female)  "I was hoping nothing was successfully sent to you, but unfortunately the worst text messages picked up on just enough cell service, while the only moderately despicable, immature, vile, misguided, transparently projecting self defensive void of accountable regretfully / Accountability, regretful messages made it through while the moderately despicable texts ever achieved service"
(Male) My phone is sitting on two percent, my charger’s dead, I’m almost there
(Both) Two different hearts locked in a war where neither one knows how to care
[Verse 2 — Male Voice]
With that mirror, I was behind you with both my hands full
Blame me for everything because I slip, yeah, you play me for a fool
Meanwhile you got a whole different boyfriend who doesn't do shit for you
And I’m the one begging you to get your eye checked before it’s too late for you
Split my twenty-five, gave you half up front, then gave you the rest
Didn't even take the ten back 'cause I knew you were stressed
If I cared about money like I care about you, I’d be rich right now
Maybe if I loved the cash instead, you’d love me back somehow
[Bridge — Call & Response](Female) So you just took out ten for yourself, is that what happened here?(Male) I sent two payments, gave it all to you, I made the receipts clear
(Female) I just realized you sent a fake AI picture of you crying, what a lie
(Male) I swear to God it wasn't fake, I can show you, look me in the eye
(Female) Fuck yourself
(Male) You think I’m weak, you think I’m a pushover because I let you win
I let you have that fight so you could build some confidence within
I don't run scared, and if I do something drastic, it won't ever be at you
Even if it pisses you off, it’s just what I gotta do
[Outro — Male Voice](Spoken / Fading beat)
Yo…
Been waiting hours…
Eight forty-nine PM, sitting on two percent…
What happened to the girl I talked to for two hours in the hospital that was amazing?
I’m still right here…
Been waiting hours.`},{id:"6aa71843-e7c8-4472-95cc-f54d0981962c",title:"The Version of You I Keep(UNEDITED VOICE)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:68,image:"https://cdn2.suno.ai/45d706dc-5695-4146-9421-c85671b4d59f.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/6aa71843-e7c8-4472-95cc-f54d0981962c.m4a",videoUrl:"https://cdn1.suno.ai/6aa71843-e7c8-4472-95cc-f54d0981962c.mp4",embedUrl:"https://suno.com/embed/6aa71843-e7c8-4472-95cc-f54d0981962c",sunoUrl:"https://suno.com/song/6aa71843-e7c8-4472-95cc-f54d0981962c",duration:195,durationFormatted:"3:15",tags:["Hardcore Midwest hip hop; high","light male upper-register vocals with crooning legato half-sung","half-rapped phrasing","spoken-word verse cadence","layered octave doubles and stacked hook harmonies; distorted electric guitar loop","finger-picked acoustic guitar","melancholic piano accents","sliding 808s","boom bap drums and sharp hi-hats; tape saturation and plate reverb","with a stripped-back bridge of glitch edits and chiptune accents; laid-back 92 BPM swing."],lyrics:`The Version of You I Keep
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
I still remain.`},{id:"ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",title:"You came in sweet(New Vocals)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:69,image:"https://cdn2.suno.ai/image_large_c6b71f69-141a-4570-90d7-291fa1fe1b59.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.m4a",videoUrl:"https://cdn1.suno.ai/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.mp4",embedUrl:"https://suno.com/embed/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",sunoUrl:"https://suno.com/song/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",duration:285,durationFormatted:"4:45",tags:["dark alt-pop","industrial hip-hop","alt-drill; distorted electric guitar loops","finger-picked acoustic guitar","chiptune accents","sliding 808s","crisp drill drums and sharp hi-hats; 92 BPM with a stiff drill bounce; male lead vocals","high","light upper register","gritty","strained","with spoken word cadence and accusatory defiance; female counterpoint answers the final refrain; glitch edits","tape saturation","plate reverb","sidechain pumping."],lyrics:`[Male vocals]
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
[End]`},{id:"1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",title:"You Say I Do Nothing",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:70,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3.m4a",videoUrl:"https://cdn1.suno.ai/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3.mp4",embedUrl:"https://suno.com/embed/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",sunoUrl:"https://suno.com/song/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",duration:138,durationFormatted:"2:18",tags:["Dark alt-pop / industrial hip-hop; a roomy","unprocessed low-register male lead uses crooning legato phrasing","moving from spoken-word cadence into a powerful full-voice belt and screamed male vocal; female adlibs","glitch vocal chops and a female spoken vocal punctuate the chorus; 96 BPM anxious","defiant groove; distorted electric guitar playing palm-muted power chords","analog synth bass and drum-machine snaps; tape saturation on the instruments","clipped parallel compression on drums","wide stereo chorus and plate reverb around the instruments as the bittersweet release arrives."],lyrics:`[Chorus]
You say I never respect what you say
You say I do nothing, not a single thing your way
I try to make it better, you say I don't even try
you take me for granted. like I'm the worst one on e planet

[male vocals]
I bring you something thoughtful, you say it doesn't count
I reach to do a little good, you tell me I fall short
Every kind intention turns to evidence in court
Like doing one small thing for you is something I can't sort

[Chorus, male]
You say I never respect what you say
You say I do nothing, not a single thing your way
I try to make it better, you say I don't even try
you take it for granted—then your sorry catches me by surprise.

[male vocals screamed]
then you text me

[female spoken vocal]
You make my life not worth living the mear minutes I have in contact with you make me feel like being absent of life is a better alternative it's so so 
so sad you must be.
That's why you left like that you know I was trying to get an Uber from Jim but you can't help me do a single insignificant task if it means helping me at all.

[male vocals]
Then out came an apology, so unexpected, so clear
It didn't fix the whole thing, but it changed what I could hear
I was still mad, still stung, still standing on my side
But I didn't see that soft turn coming—not in a million tries. 

[female vocals]
I was hoping that text never got sent to you, but unfortunately the worst text messages picked up on just enough cell service, while the only moderately despicable,  immature, vile, misguided, transparently projecting self defensive void of accountable regretfully

`},{id:"0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd",title:"I Convinced Myself You Were A Wicked Man",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:71,image:"https://cdn2.suno.ai/640ec938-4538-479c-9ab7-1ca89abbba8a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd.m4a",videoUrl:"https://cdn1.suno.ai/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd.mp4",embedUrl:"https://suno.com/embed/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd",sunoUrl:"https://suno.com/song/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd",duration:225,durationFormatted:"3:45",tags:["Pop punk with alternative rock","emo","and power pop edges; straight driving backbeat with stop-start accents","live-kit punchy snare","kick-locked bass","overdriven palm-muted guitars","octave lifts into wide ringing chorus power chords","exposed bridge building into a heavy ascending guitar solo; gritty band mix","clear vocal presence","controlled room ambience; female lead crooning legato in intimate verses","wide-range climb into powerful full-voice top-note belts","layered octave doubles","tight harmonies and doubled hook lines."],lyrics:`(Verse 1)
It started out so unexpected, simple and free
Picking sweet fruit off a Barry tree
You fell without a safety net and gave me your all, begged me not to hurt you because you couldn't bare another heartbreak. said made him happier then any girl before.
While I staired at the ground not knowing what to say.. you still took the chance however small it was you said that i was worth your risk.. It wasn't when we traded "I love you" in the dark
It was months down the road where i realized i was falling in love with you, then i started being so critical and jealous, 
The joy in my chest turned to panic and doubt
Looking at your open hands, trying to figure you out
(Pre-Chorus)
I kept asking "What's in it for him? What's the hidden price?"
Because I couldn't see my worth in your paradise
Even at my lowest low, you held me like gold
While I measured your warmth with a heart that was cold
I thought your honesty was just a clever disguise
When you're used to the dark, the light hurts your eyes
(Chorus)
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I built up the lie! I built every line!
I was terrified of losing if I let you be mine!
(Verse 2)
It’s a tragic paradox, an oxymoronic fate
I pushed you away while you carried my weight
I was broken in the past, so I weaponized fear
If I couldn't find a lie, I just made one appear
I threw real low blows, deliberate and deep
And watched you blame yourself while I made you bleed
You were holding out the proof, waiting on the turn
While I sat on the truth and just let the bridge burn
(Bridge)
I already knew...
God, I always knew that you were clean, but I put on a show
Because if I admitted that your love was real
I’d have to feel the damage that I cannot heal
I made you the monster so I wouldn't feel small
I accused you of lying to protect my own wall...
And you still chose to believe in me.
(Guitar Solo - Heavy, Emotional, Ascending)
(Chorus)
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I’m dropping the lie! I’m tearing down the line!
Your logic went down the drain trying to keep me fine!
(Outro)
You weren't guilty... I was just afraid.
I sabotaged the only real promise we made.
I hear you now.
I see you now.
Please... don't let me be the villain who destroyed us both.`},{id:"5fff3243-3c6e-452f-a519-5bea6f4a224a",title:"Yours to love, Yours to wreck ",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:72,image:"https://cdn2.suno.ai/image_large_5fff3243-3c6e-452f-a519-5bea6f4a224a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/5fff3243-3c6e-452f-a519-5bea6f4a224a.m4a",videoUrl:"https://cdn1.suno.ai/5fff3243-3c6e-452f-a519-5bea6f4a224a.mp4",embedUrl:"https://suno.com/embed/5fff3243-3c6e-452f-a519-5bea6f4a224a",sunoUrl:"https://suno.com/song/5fff3243-3c6e-452f-a519-5bea6f4a224a",duration:132,durationFormatted:"2:12",tags:["dark alt-pop","industrial hip-hop","alt-drill; 132 BPM stop-start pulse; low register vocals in half-spoken talk-sing","crooning legato phrasing on refrain peaks and layered octave doubles in the choruses","dual-register doubles sustaining the final line with accusatory defiance; glitch edits","tape saturation","plate reverb","wide stereo chorus; distorted electric guitar loop","finger-picked acoustic guitar","chiptune accents","sliding 808s","crisp drill drums","sharp hi-hats."],lyrics:`"I hope you dont believe the lies.
You know just how I feel inside.
I meant all the words I said
When i wiped tears from your eyes."

I'll come undone
If you choose to run
You got my heart
But you got a gun

Pointed at my chest
It's yours to love
Yours to wreck
Let you decide,
Cause you know best

Pray to god
I pass this test
Cause loving you
Is all I have left

I love your laugh
I love your eyes
I hate the things
That make you cry

I love you
Being by my side
And i don't wanna
Say goodbye

You know the truth
Still I'm in the booth
Pourin' out
My soul to you

I'll say it again
A million times
Wish you knew
How bright you shine

You're a boss
Yeah, you're a queen
You're the woman
Of my dreams

Please dont tear me
At the seams

I'll come undone
If you choose to run
You got my heart
But you got a gun

Pointed at my chest
It's yours to love
Yours to wreck
Let you decide,
Cause you know best

Sittin' here reminiscin'
On the times we used to have
You know its you that I'm missin'
I wouldn't take any of it back

Still you got me off track
Can't find my path
And it hurts so bad
To know that

You believe all the lies
When I love your insides
You know i broke every wall
When I looked in your eyes

When I held your hand
At the hospital
And when I showed on up
Just to let you know

That ive fallen for you
This shit came out the blue
But to you id stay true
Might even say I do

But I'll come undone
If you choose to run
You got my heart
Now you got a gun

Pointed at my chest
It's yours to love
Yours to wreck
Let you decide,
Cause you know best

Pray to god
I pass this test
Cause loving you
Is all I have left`},{id:"72e636db-8b45-4461-95c1-988bb48c3882",title:"Mental Trojan Whores",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:73,image:"https://cdn2.suno.ai/video_upload_e7fb2107-484c-442f-a1ac-6e1e418b4d70_video_upload_e7fb2107-484c-442f-a1ac-6e1e418b4d70_cover_snapshot_0s_1797503726_image.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/72e636db-8b45-4461-95c1-988bb48c3882.m4a",videoUrl:"https://cdn1.suno.ai/72e636db-8b45-4461-95c1-988bb48c3882.mp4",embedUrl:"https://suno.com/embed/72e636db-8b45-4461-95c1-988bb48c3882",sunoUrl:"https://suno.com/song/72e636db-8b45-4461-95c1-988bb48c3882",duration:272,durationFormatted:"4:32",tags:["Alt-drill","industrial hip-hop","dark alt-pop; glitch edits and tape saturation frame a dry","close-mic vocal mix","with plate reverb and a touch of slapback echo trailing hushed exchanges; distorted electric guitars","finger-picked acoustic guitar","chiptune accents","crisp drill drums","sliding 808s","sharp hi-hats; low-register male vocals in theatrical spoken delivery","spoken female responses and dual-register doubles; 85 BPM half-time bounce","a stripped-back spoken break tightening into accusatory rage","anxious defiance."],lyrics:`[Verse 1]
You say I never respect what you say
You say I do nothing
Not a single thing your way
I bring you something thoughtful, you say it doesn't count
I reach to do a little good, you tell me I fall short
Every kind intention turns to evidence in court
Like doing one small thing for you is something I can't sort
You take me for granted no matter how hard I try to please you I can never appease you
Then you play the victim while your mouth burps these vile ass flatulent Lies to hurt me.

[female spoken vocal]
You make my life not worth living.
The mere minutes I spend in contact with you
Make me feel like being absent of life is a better alternative.
How so sad you must be, thinking you're awesome, dude,
Leaving me stranded when I needed an Uber from Jim.
You can't even do one insignificant task if it means helping me at all.

[Verse 1 — Male Voice]
What in the rotten smelly funk? Your Nasty putrid Burpee ass lies smell worse than shit!
Close your fucking mouth while you lie to me.
Yet I'm still at your every beck and call.
I showed up at eight, waited two whole hours just to take you to the hospital, but then you say you forgot a meeting you have to be at at nine. 
nd if I give you half of everything, you might say thanks, but still run out of the room..
But if I tell you no, you immaturely say "fuck you" and again run out of the room, twice as mad as last time.
Trivialized my mind like you forgot everything we built before.
You think I'm a sucker because you can't see what I get out of it,
But unconditional love doesn't make sense to you, so you assume I'm counterfeit.
Two halves becoming one—a trust fall where my mental boundary walls came down in the dark, then you covertly penetrated with your projection, a vile defilement of my mind. Guess you're a mental rapist; you inseminated me with your dark Trojan whore... secretly growing inside my brain just to protect your motive.
Now when you hate me, that version of you inside me hates me too—a mental Trojan horse..
Now that explains how I felt like I was being hit by you, even though it was my hands..  you even said it looked like it was someone else inside me hitting me. I can't control the part of you in me that hates me, so you can physically damage me while I lose my mind to your pernicious parasite.

[female  spoken vocals]
I was hoping nothing was successfully sent to you, but unfortunately the worst text messages picked up on just enough cell service, while the only moderately despicable, immature, vile, misguided, transparently projecting, self-defensive, void-of-accountability, regretful messages made it through while the moderately despicable texts never achieved service.

[male vocals]
WOW that was a real thought out apology, so unexpected, so clear
It didn't fix the whole thing, but it changed what I could hear
I was still mad, still stung, still standing on my side
But I didn't see that soft turn coming—not in a million tries.

[Female Voice]
Are you really so stupid to think I wouldn't say whatever you want to hear
Just to get whatever I need when I'm sick and out of gear?

[Male]
I’m bending over backwards, then you sodomize my fucking-ass mind while I give half of everything I own.

[Female]
Why can't you send the screenshot?

[Male]
Girl Look at the messages on your phone. damn I wish I had somebody care about me half as much as I care for you.

[Female Confused and sad]
So you just took out ten for yourself, is that what happened here?

[Male Angry Response]
What happened here? Oh you must have Accidently, purposefully, forget what you begged me for 2 hours ago when you said-...

[Female Pleading begging vocals]
Can You Please Let me borrow Ten please? my mom is sending you 20.

[male vocals]
So i Sent 10, Felt bad then outta Pitty sent 10 again. Cus im a sucker for you. so fucking suck me!.

[Female]
I just realized you sent a fake AI picture of you crying—what a lie.

[Male]
I swear to God it wasn't fake, I can show you, look me in the eye.

[Female]
Fuck yourself.

[female]
You already fucked the shit out of me and my mind, you call me a fucking mental rapist?
 
[male]
Speaking of Fucking.. You never let me give you a single high five!! You Backed out every time! too scared to split the oxytocin!. so No Toes curl In. But I Love so i never force fragile trust. Now U see me weak, but you underestimate my innate physical, and tricky musical articulations that expose your every pernicious plot.
I don't run scared. I'll never seek revenge for the damage you do, 'cause if I defend myself, I won't use lies or violence, 'cause the truth cuts harder and is always permanent compared to any fabrication you could never prove.
But I know the truth hurts, so don't come at me, or it’s just what I gotta do.

[Outro — Male Voice]
Now I have been waiting hours…
Eight forty-nine PM, sitting on two percent…
What happened to the girl I talked to for two hours in the hospital that was amazing?
I’m still right here…
Been waiting hours.`},{id:"c15f7268-e96b-44a6-afd4-0f0a94b5efd6",title:"Blueprint of Lies (final)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:74,image:"https://cdn2.suno.ai/image_large_c15f7268-e96b-44a6-afd4-0f0a94b5efd6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/c15f7268-e96b-44a6-afd4-0f0a94b5efd6.m4a",videoUrl:"https://cdn1.suno.ai/c15f7268-e96b-44a6-afd4-0f0a94b5efd6.mp4",embedUrl:"https://suno.com/embed/c15f7268-e96b-44a6-afd4-0f0a94b5efd6",sunoUrl:"https://suno.com/song/c15f7268-e96b-44a6-afd4-0f0a94b5efd6",duration:398,durationFormatted:"6:38",tags:["Alt-pop","industrial hip-hop","alt-drill and experimental techno; male voice in a high","light upper register","spoken-word cadence in the verses","confrontational","anxious defiance in the chorus","doubled call-and-response hooks with backing voices; distorted electric guitar loops and palm-muted riff stabs over finger-picked acoustic guitar","clean arpeggios","chiptune accents","scratching turntables","boom bap drums and syncopated 808s; mid-tempo groove with tension release","swelling pre-choruses and a pounding bridge before the full-band final chorus; glitch edits","tape saturation and plate reverb."],lyrics:`It was June when you arrived like a bird with a broken wing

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

**[Outro]**`}],Fl={id:"bf34a8da-4afe-4d1f-abac-9f9c7134e42b",name:"DomInNATEly (Unedited Vocals)",description:"Raw, unedited vocal takes & demos by @DomInNATEly.",cover:"https://cdn2.suno.ai/image_ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.jpeg",user_display_name:"Nate M. AKA  (@DomInNATEly)",user_handle:"dominnately",tiktok_handle:"@DomInNATEly",url:"https://suno.com/playlist/bf34a8da-4afe-4d1f-abac-9f9c7134e42b",totalTracks:19,totalDurationSeconds:3931},Si=[{id:"ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",title:"You came in sweet(New Vocals)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:1,image:"https://cdn2.suno.ai/image_large_c6b71f69-141a-4570-90d7-291fa1fe1b59.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.m4a",videoUrl:"https://cdn1.suno.ai/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.mp4",embedUrl:"https://suno.com/embed/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",sunoUrl:"https://suno.com/song/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",duration:285,durationFormatted:"4:45",tags:["dark alt-pop","industrial hip-hop","alt-drill; distorted electric guitar loops","finger-picked acoustic guitar","chiptune accents","sliding 808s","crisp drill drums and sharp hi-hats; 92 BPM with a stiff drill bounce; male lead vocals","high","light upper register","gritty","strained","with spoken word cadence and accusatory defiance; female counterpoint answers the final refrain; glitch edits","tape saturation","plate reverb","sidechain pumping."],lyrics:`[Male vocals]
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
[End]`},{id:"e1856008-5293-45bc-aa8a-cb137d845772",title:"The Version of You I Keep(myvoice no edit)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:2,image:"https://cdn2.suno.ai/c360051b-ce64-47b3-bcaf-0b2ac58d2d9c.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/e1856008-5293-45bc-aa8a-cb137d845772.m4a",videoUrl:"https://cdn1.suno.ai/e1856008-5293-45bc-aa8a-cb137d845772.mp4",embedUrl:"https://suno.com/embed/e1856008-5293-45bc-aa8a-cb137d845772",sunoUrl:"https://suno.com/song/e1856008-5293-45bc-aa8a-cb137d845772",duration:190,durationFormatted:"3:10",tags:["Hardcore Midwest hip hop","92 BPM laid-back swing; boom bap drums","distorted electric guitar loop","finger-picked acoustic guitar","sliding 808s","sharp hi-hats and melancholic piano accents; tape saturation","plate reverb","glitch edits and chiptune accents","stripped-back bridge; high","light upper-register male half-sung","half-rapped vocals in spoken-word verse cadence","stacked hook harmonies and whispered ad-libs between lines."],lyrics:`The Version of You I Keep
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
I still remain.`},{id:"9db6bdbb-a644-4cc3-92c6-5745e656478c",title:"Convinced myself you were a wicked man",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:3,image:"https://cdn2.suno.ai/db5cacfe-070a-4647-bcd8-581bebf55145.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/9db6bdbb-a644-4cc3-92c6-5745e656478c.m4a",videoUrl:"https://cdn1.suno.ai/9db6bdbb-a644-4cc3-92c6-5745e656478c.mp4",embedUrl:"https://suno.com/embed/9db6bdbb-a644-4cc3-92c6-5745e656478c",sunoUrl:"https://suno.com/song/9db6bdbb-a644-4cc3-92c6-5745e656478c",duration:233,durationFormatted:"3:53",tags:["Pop punk with alternative rock","emo","and power pop edges; overdriven palm-muted guitars","kick-locked bass","octave lifts into ringing chorus power chords","and a heavy ascending guitar solo; female high","light upper-register half-spoken talk-sing rising to fierce melodic belts","tight harmonies","doubled hooks","whispered ad-libs; urgent stop-start punk drive with live-kit backbeat and punchy snare; gritty band mix","clear vocal presence","controlled room ambience","exposed bridge build and vulnerable close."],lyrics:`(Verse 1)
It started out so unexpected, simple and free
Picking sweet fruit off a Barry tree
You fell without a safety net and gave me your all, begged me not to hurt you because you couldn't bare another heartbreak. said made him happier then any girl before.
While I staired at the ground not knowing what to say.. you still took the chance however small it was you said that i was worth your risk.. It wasn't when we traded "I love you" in the dark
It was months down the road where i realized i was falling in love with you, then i started being so critical and jealous, 
The joy in my chest turned to panic and doubt
Looking at your open hands, trying to figure you out
(Pre-Chorus)
I kept asking "What's in it for him? What's the hidden price?"
Because I couldn't see my worth in your paradise
Even at my lowest low, you held me like gold
While I measured your warmth with a heart that was cold
I thought your honesty was just a clever disguise
When you're used to the dark, the light hurts your eyes
(Chorus)
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I built up the lie! I built every line!
I was terrified of losing if I let you be mine!
(Verse 2)
It’s a tragic paradox, an oxymoronic fate
I pushed you away while you carried my weight
I was broken in the past, so I weaponized fear
If I couldn't find a lie, I just made one appear
I threw real low blows, deliberate and deep
And watched you blame yourself while I made you bleed
You were holding out the proof, waiting on the turn
While I sat on the truth and just let the bridge burn
(Bridge)
I already knew...
God, I always knew that you were clean, but I put on a show
Because if I admitted that your love was real
I’d have to feel the damage that I cannot heal
I made you the monster so I wouldn't feel small
I accused you of lying to protect my own wall...
And you still chose to believe in me.
(Guitar Solo - Heavy, Emotional, Ascending)
(Chorus)
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I’m dropping the lie! I’m tearing down the line!
Your logic went down the drain trying to keep me fine!
(Outro)
You weren't guilty... I was just afraid.
I sabotaged the only real promise we made.
I hear you now.
I see you now.
Please... don't let me be the villain who destroyed us both.`},{id:"43ada00d-7764-4b86-8aff-d08a5a057fca",title:"Turn My Devotion into Untrust and blame",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:4,image:"https://cdn2.suno.ai/image_large_43ada00d-7764-4b86-8aff-d08a5a057fca.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/43ada00d-7764-4b86-8aff-d08a5a057fca.m4a",videoUrl:"https://cdn1.suno.ai/43ada00d-7764-4b86-8aff-d08a5a057fca.mp4",embedUrl:"https://suno.com/embed/43ada00d-7764-4b86-8aff-d08a5a057fca",sunoUrl:"https://suno.com/song/43ada00d-7764-4b86-8aff-d08a5a057fca",duration:146,durationFormatted:"2:26",tags:["Alt pop","pop punk","industrial hip-hop; glitch edit transitions","parallel compression","tape saturation and plate reverb frame wide-range","half-spoken talk-sing vocals; half-time trap drums carry a pre-chorus rise into a call and response chorus and emotional final-chorus crescendo; projected male verses turn hushed and close-mic","climbing into top notes","while whispered female confession ad libs fill the spaces between lines; distorted electric guitars play palm-muted power chords over sparse piano stabs","filtered synth pad and distorted sub bass."],lyrics:`[Verse 1]
I can't believe you'd sell that phone
I told you I couldn't help you if you lost it.
But you always look at me
Like I've got some hidden motive up my sleeve

[Pre-Chorus]
Every open hand
You turn to a warning
Every soft word
You turn into mourning

[Chorus]
I love you, but you always turn
My devotion into untrust and blame
I just continue loving you
And taking all the hurt
I love you, but you always turn
My devotion into untrust and blame
I just continue loving you
And taking all the hurt

[Verse 2]
You turn my devotion into untrust and blame
Like every open hand is hiding something sharp
I just continue loving you, taking all the hurt
Still trying to reach you through the doubt in your eyes

[Pre-Chorus]
Every open hand
You turn to a warning
Every soft word
You turn into mourning

[Chorus]
I love you, but you always turn
My devotion into untrust and blame
I just continue loving you
And taking all the hurt
I love you, but you always turn
My devotion into untrust and blame
I just continue loving you
And taking all the hurt

[Bridge]
I love you—please hear what I'm saying
I can't keep carrying love like this
If every scar means I'm still failing
Then what do I do with all of this?

[Chorus]
I love you, but you always turn
My devotion into untrust and blame
I just continue loving you
And taking all the hurt
I love you, but you always turn
My devotion into untrust and blame
I just continue loving you
And taking all the hurt

[Outro]
I just continue loving you
And taking all the hurt
I love you`},{id:"72e636db-8b45-4461-95c1-988bb48c3882",title:"Mental Trojan Whores",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:5,image:"https://cdn2.suno.ai/video_upload_e7fb2107-484c-442f-a1ac-6e1e418b4d70_video_upload_e7fb2107-484c-442f-a1ac-6e1e418b4d70_cover_snapshot_0s_1797503726_image.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/72e636db-8b45-4461-95c1-988bb48c3882.m4a",videoUrl:"https://cdn1.suno.ai/72e636db-8b45-4461-95c1-988bb48c3882.mp4",embedUrl:"https://suno.com/embed/72e636db-8b45-4461-95c1-988bb48c3882",sunoUrl:"https://suno.com/song/72e636db-8b45-4461-95c1-988bb48c3882",duration:272,durationFormatted:"4:32",tags:["Alt-drill","industrial hip-hop","dark alt-pop; glitch edits and tape saturation frame a dry","close-mic vocal mix","with plate reverb and a touch of slapback echo trailing hushed exchanges; distorted electric guitars","finger-picked acoustic guitar","chiptune accents","crisp drill drums","sliding 808s","sharp hi-hats; low-register male vocals in theatrical spoken delivery","spoken female responses and dual-register doubles; 85 BPM half-time bounce","a stripped-back spoken break tightening into accusatory rage","anxious defiance."],lyrics:`[Verse 1]
You say I never respect what you say
You say I do nothing
Not a single thing your way
I bring you something thoughtful, you say it doesn't count
I reach to do a little good, you tell me I fall short
Every kind intention turns to evidence in court
Like doing one small thing for you is something I can't sort
You take me for granted no matter how hard I try to please you I can never appease you
Then you play the victim while your mouth burps these vile ass flatulent Lies to hurt me.

[female spoken vocal]
You make my life not worth living.
The mere minutes I spend in contact with you
Make me feel like being absent of life is a better alternative.
How so sad you must be, thinking you're awesome, dude,
Leaving me stranded when I needed an Uber from Jim.
You can't even do one insignificant task if it means helping me at all.

[Verse 1 — Male Voice]
What in the rotten smelly funk? Your Nasty putrid Burpee ass lies smell worse than shit!
Close your fucking mouth while you lie to me.
Yet I'm still at your every beck and call.
I showed up at eight, waited two whole hours just to take you to the hospital, but then you say you forgot a meeting you have to be at at nine. 
nd if I give you half of everything, you might say thanks, but still run out of the room..
But if I tell you no, you immaturely say "fuck you" and again run out of the room, twice as mad as last time.
Trivialized my mind like you forgot everything we built before.
You think I'm a sucker because you can't see what I get out of it,
But unconditional love doesn't make sense to you, so you assume I'm counterfeit.
Two halves becoming one—a trust fall where my mental boundary walls came down in the dark, then you covertly penetrated with your projection, a vile defilement of my mind. Guess you're a mental rapist; you inseminated me with your dark Trojan whore... secretly growing inside my brain just to protect your motive.
Now when you hate me, that version of you inside me hates me too—a mental Trojan horse..
Now that explains how I felt like I was being hit by you, even though it was my hands..  you even said it looked like it was someone else inside me hitting me. I can't control the part of you in me that hates me, so you can physically damage me while I lose my mind to your pernicious parasite.

[female  spoken vocals]
I was hoping nothing was successfully sent to you, but unfortunately the worst text messages picked up on just enough cell service, while the only moderately despicable, immature, vile, misguided, transparently projecting, self-defensive, void-of-accountability, regretful messages made it through while the moderately despicable texts never achieved service.

[male vocals]
WOW that was a real thought out apology, so unexpected, so clear
It didn't fix the whole thing, but it changed what I could hear
I was still mad, still stung, still standing on my side
But I didn't see that soft turn coming—not in a million tries.

[Female Voice]
Are you really so stupid to think I wouldn't say whatever you want to hear
Just to get whatever I need when I'm sick and out of gear?

[Male]
I’m bending over backwards, then you sodomize my fucking-ass mind while I give half of everything I own.

[Female]
Why can't you send the screenshot?

[Male]
Girl Look at the messages on your phone. damn I wish I had somebody care about me half as much as I care for you.

[Female Confused and sad]
So you just took out ten for yourself, is that what happened here?

[Male Angry Response]
What happened here? Oh you must have Accidently, purposefully, forget what you begged me for 2 hours ago when you said-...

[Female Pleading begging vocals]
Can You Please Let me borrow Ten please? my mom is sending you 20.

[male vocals]
So i Sent 10, Felt bad then outta Pitty sent 10 again. Cus im a sucker for you. so fucking suck me!.

[Female]
I just realized you sent a fake AI picture of you crying—what a lie.

[Male]
I swear to God it wasn't fake, I can show you, look me in the eye.

[Female]
Fuck yourself.

[female]
You already fucked the shit out of me and my mind, you call me a fucking mental rapist?
 
[male]
Speaking of Fucking.. You never let me give you a single high five!! You Backed out every time! too scared to split the oxytocin!. so No Toes curl In. But I Love so i never force fragile trust. Now U see me weak, but you underestimate my innate physical, and tricky musical articulations that expose your every pernicious plot.
I don't run scared. I'll never seek revenge for the damage you do, 'cause if I defend myself, I won't use lies or violence, 'cause the truth cuts harder and is always permanent compared to any fabrication you could never prove.
But I know the truth hurts, so don't come at me, or it’s just what I gotta do.

[Outro — Male Voice]
Now I have been waiting hours…
Eight forty-nine PM, sitting on two percent…
What happened to the girl I talked to for two hours in the hospital that was amazing?
I’m still right here…
Been waiting hours.`},{id:"c6be89a0-b59f-46bd-8304-2f8b07d4c455",title:"Mental Trojan Whorse!!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:6,image:"https://cdn2.suno.ai/video_upload_6c783a47-a1dc-584c-ac2e-893362955ff0_video_upload_6c783a47-a1dc-584c-ac2e-893362955ff0_cover_snapshot_0s_1797481569_image.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/c6be89a0-b59f-46bd-8304-2f8b07d4c455.m4a",videoUrl:"https://cdn1.suno.ai/c6be89a0-b59f-46bd-8304-2f8b07d4c455.mp4",embedUrl:"https://suno.com/embed/c6be89a0-b59f-46bd-8304-2f8b07d4c455",sunoUrl:"https://suno.com/song/c6be89a0-b59f-46bd-8304-2f8b07d4c455",duration:267,durationFormatted:"4:27",tags:["Dark alt-pop / industrial hip-hop","distorted electric guitar playing palm-muted power chords leads analog synth bass and drum-machine snaps; 96 BPM anxious","defiant groove; tape saturation on instruments","clipped parallel compression on drums","wide stereo chorus and plate reverb around instruments; low-register male and female leads in roomy","unprocessed call-and-response","backed by backing voices and gang-vocal shouts on the hook","with layered octave doubles widening the answers; legato spoken-word croons rise into powerful full-voice belts","female adlibs and glitch vocal chops punctuating choruses","female spoken vocal in the bridge","stacked hook harmonies dry and up-front."],lyrics:`[Male Intro]
You say I never respect what you say.
You say I do nothing, not a single thing your way.
I try to make it better; you say I don't even try.
You take me for granted. No matter how hard I try to please you, I can never appease you. Then you play the victim, while your mouth burps this vile-ass, flatulent text to hurt me.

[Female Voice]
You make my life not worth living.
The mere minutes I spend in contact with you
Make me feel like being absent of life is a better alternative.
How so sad you must be, thinking you're awesome, dude,
Leaving me stranded when I needed an Uber from Jim.
You can't even do one insignificant task if it means helping me at all.

[Verse 1 — Male Voice]
What in the funk? Your Nasty putrid-ass lies smell worse than shit. Close your fucking mouth while you lie to me. Yet I'm still at your every beck and call.
I showed up at eight, waited two whole hours just to take you to the hospital, but then you say you forgot a meeting you have to be at at nine. And if I give you half of everything, you might say thanks, but still run out of the room...But if I tell you no, you immaturely say "fuck you" and again run out of the room, twice as mad as last time.
Trivialized my mind like you forgot everything we built before.
You think I'm a sucker because you can't see what I get out of it,
But unconditional love doesn't make sense to you, so you assume I'm counterfeit.
Two halves becoming one—a trust fall where my mental boundary walls came down in the dark, then you covertly penetrated with your projection, a vile defilement of my mind. Guess you're a mental rapist; you inseminated me with your dark Trojan whore... secretly growing inside my brain just to protect your motive.
Now when you hate me, that version of you inside me hates me too—a mental Trojan horse. Now that explains how I felt like I was being hit by you even though it was my hands; you even said it looked like it was someone else inside me hitting me. I can't control the part of you in me that hates me, so you can physically damage me while I lose my mind to your pernicious parasite.

[Pre-Chorus — Female Voice]
Are you really so stupid to think I wouldn't say whatever you want to hear
Just to get whatever I need when I'm sick and out of gear?

[Male]
I’m bending over backwards, then you sodomize my fucking-ass mind while I give half of everything I own.
[Female] 
Why can't you send the screenshot?

[Male]
 Girl Look at the messages on your phone. damn I wish I had somebody care about me half as much as I care for you.

[female] 
I was hoping nothing was successfully sent to you, but unfortunately the worst text messages picked up on just enough cell service, while the only moderately despicable, immature, vile, misguided, transparently projecting, self-defensive, void-of-accountability, regretful messages made it through while the moderately despicable texts never achieved service."
[Male]My phone is sitting on two percent, my charger’s dead, I’m almost there.(Both) Two different hearts locked in a war where neither one knows how to care.

[male]
Now at the office your using tthe mirror, I was behind you with both my hands full.
Blame me for the mirror faling on you, but it did after it saw you.
Meanwhile, you got a whole different boyfriend who doesn't do shit for you,
And I’m the one begging you to get your eye checked before it’s too late for you. said ill split my 25,.
Didn't even take the ten back 'cause I knew you were stressed.
If I cared about money like I care about you, I’d be rich right now.
Maybe if I loved the cash instead, you’d love me back somehow.

[female]
So you just took out ten for yourself, is that what happened here?

[male]
I sent two payments, gave it all to you, I made the receipts clear.

[Female]
 I just realized you sent a fake AI picture of you crying—what a lie.(Male) I swear to God it wasn't fake, I can show you, look me in the eye.

[Female]
Fuck yourself.
[Male]
You already fucked the shit out of me and my mind, you fucking mental rapist. Girl, you're always pissed—get a fuckin' therapist. Yeah, it also spells your vile title, too.
You think I’m a pushover because I let you win.
I let you have that fight so you could build some confidence within. Now U see me weak, but your tricked by your reflection.
Good underestimate Nate's innate mental skills and his tricky musical articulations that expose your every pernicious plot.
I don't run scared. I'll never seek revenge for the damage you do, 'cause if I defend myself, I won't use lies or violence, 'cause the truth cuts harder and is always permanent compared to any fabrication you could never prove.
But I know the truth hurts, so don't come at me, or it’s just what I gotta do.

[Outro — Male Voice]
Now I have been waiting hours…
Eight forty-nine PM, sitting on two percent…
What happened to the girl I talked to for two hours in the hospital that was amazing?
I’m still right here…
Been waiting hours.`},{id:"5fff3243-3c6e-452f-a519-5bea6f4a224a",title:"Yours to love, Yours to wreck ",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:7,image:"https://cdn2.suno.ai/image_large_5fff3243-3c6e-452f-a519-5bea6f4a224a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/5fff3243-3c6e-452f-a519-5bea6f4a224a.m4a",videoUrl:"https://cdn1.suno.ai/5fff3243-3c6e-452f-a519-5bea6f4a224a.mp4",embedUrl:"https://suno.com/embed/5fff3243-3c6e-452f-a519-5bea6f4a224a",sunoUrl:"https://suno.com/song/5fff3243-3c6e-452f-a519-5bea6f4a224a",duration:132,durationFormatted:"2:12",tags:["dark alt-pop","industrial hip-hop","alt-drill; 132 BPM stop-start pulse; low register vocals in half-spoken talk-sing","crooning legato phrasing on refrain peaks and layered octave doubles in the choruses","dual-register doubles sustaining the final line with accusatory defiance; glitch edits","tape saturation","plate reverb","wide stereo chorus; distorted electric guitar loop","finger-picked acoustic guitar","chiptune accents","sliding 808s","crisp drill drums","sharp hi-hats."],lyrics:`"I hope you dont believe the lies.
You know just how I feel inside.
I meant all the words I said
When i wiped tears from your eyes."

I'll come undone
If you choose to run
You got my heart
But you got a gun

Pointed at my chest
It's yours to love
Yours to wreck
Let you decide,
Cause you know best

Pray to god
I pass this test
Cause loving you
Is all I have left

I love your laugh
I love your eyes
I hate the things
That make you cry

I love you
Being by my side
And i don't wanna
Say goodbye

You know the truth
Still I'm in the booth
Pourin' out
My soul to you

I'll say it again
A million times
Wish you knew
How bright you shine

You're a boss
Yeah, you're a queen
You're the woman
Of my dreams

Please dont tear me
At the seams

I'll come undone
If you choose to run
You got my heart
But you got a gun

Pointed at my chest
It's yours to love
Yours to wreck
Let you decide,
Cause you know best

Sittin' here reminiscin'
On the times we used to have
You know its you that I'm missin'
I wouldn't take any of it back

Still you got me off track
Can't find my path
And it hurts so bad
To know that

You believe all the lies
When I love your insides
You know i broke every wall
When I looked in your eyes

When I held your hand
At the hospital
And when I showed on up
Just to let you know

That ive fallen for you
This shit came out the blue
But to you id stay true
Might even say I do

But I'll come undone
If you choose to run
You got my heart
Now you got a gun

Pointed at my chest
It's yours to love
Yours to wreck
Let you decide,
Cause you know best

Pray to god
I pass this test
Cause loving you
Is all I have left`},{id:"1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",title:"You Say I Do Nothing",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:8,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3.m4a",videoUrl:"https://cdn1.suno.ai/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3.mp4",embedUrl:"https://suno.com/embed/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",sunoUrl:"https://suno.com/song/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",duration:138,durationFormatted:"2:18",tags:["Dark alt-pop / industrial hip-hop; a roomy","unprocessed low-register male lead uses crooning legato phrasing","moving from spoken-word cadence into a powerful full-voice belt and screamed male vocal; female adlibs","glitch vocal chops and a female spoken vocal punctuate the chorus; 96 BPM anxious","defiant groove; distorted electric guitar playing palm-muted power chords","analog synth bass and drum-machine snaps; tape saturation on the instruments","clipped parallel compression on drums","wide stereo chorus and plate reverb around the instruments as the bittersweet release arrives."],lyrics:`[Chorus]
You say I never respect what you say
You say I do nothing, not a single thing your way
I try to make it better, you say I don't even try
you take me for granted. like I'm the worst one on e planet

[male vocals]
I bring you something thoughtful, you say it doesn't count
I reach to do a little good, you tell me I fall short
Every kind intention turns to evidence in court
Like doing one small thing for you is something I can't sort

[Chorus, male]
You say I never respect what you say
You say I do nothing, not a single thing your way
I try to make it better, you say I don't even try
you take it for granted—then your sorry catches me by surprise.

[male vocals screamed]
then you text me

[female spoken vocal]
You make my life not worth living the mear minutes I have in contact with you make me feel like being absent of life is a better alternative it's so so 
so sad you must be.
That's why you left like that you know I was trying to get an Uber from Jim but you can't help me do a single insignificant task if it means helping me at all.

[male vocals]
Then out came an apology, so unexpected, so clear
It didn't fix the whole thing, but it changed what I could hear
I was still mad, still stung, still standing on my side
But I didn't see that soft turn coming—not in a million tries. 

[female vocals]
I was hoping that text never got sent to you, but unfortunately the worst text messages picked up on just enough cell service, while the only moderately despicable,  immature, vile, misguided, transparently projecting self defensive void of accountable regretfully

`},{id:"416ec7b9-2015-41ef-8fcc-a73be502b217",title:"Came in like gravity",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:9,image:"https://cdn2.suno.ai/image_large_416ec7b9-2015-41ef-8fcc-a73be502b217.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/416ec7b9-2015-41ef-8fcc-a73be502b217.m4a",videoUrl:"https://cdn1.suno.ai/416ec7b9-2015-41ef-8fcc-a73be502b217.mp4",embedUrl:"https://suno.com/embed/416ec7b9-2015-41ef-8fcc-a73be502b217",sunoUrl:"https://suno.com/song/416ec7b9-2015-41ef-8fcc-a73be502b217",duration:70,durationFormatted:"1:10",tags:["Dark alt-pop","industrial hip-hop and alt-drill; distorted electric guitar loop","finger-picked acoustic guitar","sliding 808s","crisp drill drums","sharp hi-hats and chiptune accents; glitch edits","tape saturation","plate reverb and wide stereo chorus; low-register female half-spoken talk-sing with clipped staccato phrasing","dual-register doubles and female gang-vocal shouts on the hook; 132 BPM stop-start groove."],lyrics:`[Female vocals]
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


[Female vocals]
I wore that halo
Like a stolen crown
Used your four walls for shelter
While I burned them all down
I wasn't saving you
I was breaking you down.

[Female vocals]
But now I see your love
So unconditional
I’m sorry for smearing your name
And the poison I left behind
I’ll try to change and heal what’s real.
[End]`},{id:"62eb23e1-cfba-4892-94d8-c519ede75ea5",title:"The Version of You I Keep(Raw Vocals)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:10,image:"https://cdn2.suno.ai/3df7f26c-96da-4eb9-9b09-1d457ac0be61.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/62eb23e1-cfba-4892-94d8-c519ede75ea5.m4a",videoUrl:"https://cdn1.suno.ai/62eb23e1-cfba-4892-94d8-c519ede75ea5.mp4",embedUrl:"https://suno.com/embed/62eb23e1-cfba-4892-94d8-c519ede75ea5",sunoUrl:"https://suno.com/song/62eb23e1-cfba-4892-94d8-c519ede75ea5",duration:208,durationFormatted:"3:28",tags:["Dark alt-pop industrial hip-hop with alt-drill cadence; distorted electric guitar","finger-picked acoustic guitar","chiptune accents","sliding 808s","crisp drill drums and boom bap snare; 92 BPM","sparse intro opening into an explosive chorus; glitch edits","tape saturation","plate reverb","wide stereo chorus; expressive warm mid-range male spoken-word vocal","doubled with stacked harmonies on the hooks."],lyrics:`The Version of You I Keep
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
I still remain.`},{id:"0bdaaf3f-a27f-4777-849e-a96deecbd7d0",title:"I Was Just Afraid",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:11,image:"https://cdn2.suno.ai/image_large_0bdaaf3f-a27f-4777-849e-a96deecbd7d0.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/0bdaaf3f-a27f-4777-849e-a96deecbd7d0.m4a",videoUrl:"https://cdn1.suno.ai/0bdaaf3f-a27f-4777-849e-a96deecbd7d0.mp4",embedUrl:"https://suno.com/embed/0bdaaf3f-a27f-4777-849e-a96deecbd7d0",sunoUrl:"https://suno.com/song/0bdaaf3f-a27f-4777-849e-a96deecbd7d0",duration:253,durationFormatted:"4:13",tags:["Dark introspective pop","high light female upper-register vocal","breathy airy clipped staccato phrasing with whispered doubles; subby synth bass and bowed cello","rising into a heavy emotional ascending guitar solo; close restrained production building to a dramatic climax; minimal midtempo beat."],lyrics:`(Verse 1)
It started out so unexpected, simple and free
Picking sweet fruit off a Barry tree
You fell without a safety net and gave me your all, begged me not to hurt you because you couldn't bare another heartbreak. said made him happier then any girl before.
While I staired at the ground not knowing what to say.. you still took the chance however small it was you said that i was worth your risk.. It wasn't when we traded "I love you" in the dark
It was months down the road where i realized i was falling in love with you, then i started being so critical and jealous, 
The joy in my chest turned to panic and doubt
Looking at your open hands, trying to figure you out
(Pre-Chorus)
I kept asking "What's in it for him? What's the hidden price?"
Because I couldn't see my worth in your paradise
Even at my lowest low, you held me like gold
While I measured your warmth with a heart that was cold
I thought your honesty was just a clever disguise
When you're used to the dark, the light hurts your eyes
(Chorus)
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I built up the lie! I built every line!
I was terrified of losing if I let you be mine!
(Verse 2)
It’s a tragic paradox, an oxymoronic fate
I pushed you away while you carried my weight
I was broken in the past, so I weaponized fear
If I couldn't find a lie, I just made one appear
I threw real low blows, deliberate and deep
And watched you blame yourself while I made you bleed
You were holding out the proof, waiting on the turn
While I sat on the truth and just let the bridge burn
(Bridge)
I already knew...
God, I always knew that you were clean, but I put on a show
Because if I admitted that your love was real
I’d have to feel the damage that I cannot heal
I made you the monster so I wouldn't feel small
I accused you of lying to protect my own wall...
And you still chose to believe in me.
(Guitar Solo - Heavy, Emotional, Ascending)
(Chorus)
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I’m dropping the lie! I’m tearing down the line!
Your logic went down the drain trying to keep me fine!
(Outro)
You weren't guilty... I was just afraid.
I sabotaged the only real promise we made.
I hear you now.
I see you now.
Please... don't let me be the villain who destroyed us both.`},{id:"7e511193-59a7-43e7-86ee-97ab804f5970",title:"pessimistic bias(raw vocals)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:12,image:"https://cdn2.suno.ai/image_large_7e511193-59a7-43e7-86ee-97ab804f5970.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/7e511193-59a7-43e7-86ee-97ab804f5970.m4a",videoUrl:"https://cdn1.suno.ai/7e511193-59a7-43e7-86ee-97ab804f5970.mp4",embedUrl:"https://suno.com/embed/7e511193-59a7-43e7-86ee-97ab804f5970",sunoUrl:"https://suno.com/song/7e511193-59a7-43e7-86ee-97ab804f5970",duration:161,durationFormatted:"2:41",tags:["Alt-drill with industrial alt-pop and industrial hip-hop textures; distorted electric guitar loop against intimate clean guitar arpeggios","crisp drill drums","sharp hi-hats","sliding 808s","and a chopped vocal hook; anxious 96 BPM groove; male auto-tuned rap","half-spoken talk-sing climbing into top notes","dual-register doubles and whispered ad-libs between lines; tape saturation","plate reverb","ambient feedback","cold late-night mix","explosive final chorus."],lyrics:`[Verse 1]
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
Let yourself be vulnerable like I did, I crossed that line`},{id:"5970ef04-0101-4119-8f7b-e1688baade59",title:"Pessimstic(raw vocals)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:13,image:"https://cdn2.suno.ai/image_large_5970ef04-0101-4119-8f7b-e1688baade59.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/5970ef04-0101-4119-8f7b-e1688baade59.m4a",videoUrl:"https://cdn1.suno.ai/5970ef04-0101-4119-8f7b-e1688baade59.mp4",embedUrl:"https://suno.com/embed/5970ef04-0101-4119-8f7b-e1688baade59",sunoUrl:"https://suno.com/song/5970ef04-0101-4119-8f7b-e1688baade59",duration:168,durationFormatted:"2:48",tags:["Alt-drill","slow-pocket laid-back bounce; hushed close-mic low male Auto-Tuned melodic rap with dual-register doubles","alternating perspectives","soft chorus harmony pads","sharply delivered bridge","softly spoken female outro; distorted electric-guitar loop","crisp drill drums","sharp hi-hats","sliding 808s","intimate clean guitar arpeggio","dark bass pulse","ringing guitar chimes","piano","acoustic chords","chopped dark vocal-sample hook; chaotic bridge erupting into an explosive final chorus","cold late-night mix with tape saturation","plate reverb","ambient feedback","distorted indie-pop texture."],lyrics:`[Verse 1]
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
Let yourself be vulnerable like I did, I crossed that line`},{id:"eebe896c-d95e-473b-a1d0-c27a1af3dfdc",title:"Pessimstic Bias (raw vocals)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:14,image:"https://cdn2.suno.ai/image_large_eebe896c-d95e-473b-a1d0-c27a1af3dfdc.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/eebe896c-d95e-473b-a1d0-c27a1af3dfdc.m4a",videoUrl:"https://cdn1.suno.ai/eebe896c-d95e-473b-a1d0-c27a1af3dfdc.mp4",embedUrl:"https://suno.com/embed/eebe896c-d95e-473b-a1d0-c27a1af3dfdc",sunoUrl:"https://suno.com/song/eebe896c-d95e-473b-a1d0-c27a1af3dfdc",duration:182,durationFormatted:"3:02",tags:["Alt-drill","slow-pocket laid-back bounce; low male Auto-Tuned melodic rap in clipped rhythmic staccato","dual-register hook doubles and alternating perspectives","sharply delivered bridge with a chaotic build into an explosive final chorus","softly spoken female outro; distorted electric-guitar loop","crisp drill drums","sharp hi-hats","sliding 808s","intimate clean-guitar arpeggio","dark bass pulse","ringing guitar chimes","piano","acoustic chords and chopped dark vocal-sample hook; cold late-night mix with tape saturation","plate reverb","ambient feedback and distorted indie-pop texture."],lyrics:`[Verse 1]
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
Let yourself be vulnerable like I did, I crossed that line`},{id:"427a6c2e-eef7-4d9b-9d1c-62437a63bd56",title:"I Convinced myself you were a wicked man",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:15,image:"https://cdn2.suno.ai/image_large_427a6c2e-eef7-4d9b-9d1c-62437a63bd56.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/427a6c2e-eef7-4d9b-9d1c-62437a63bd56.m4a",videoUrl:"https://cdn1.suno.ai/427a6c2e-eef7-4d9b-9d1c-62437a63bd56.mp4",embedUrl:"https://suno.com/embed/427a6c2e-eef7-4d9b-9d1c-62437a63bd56",sunoUrl:"https://suno.com/song/427a6c2e-eef7-4d9b-9d1c-62437a63bd56",duration:230,durationFormatted:"3:50",tags:["dark-pop","slow half-time pulse; deep sub-bass","sparse melodic piano and glitched percussion","rising into a heavy","emotional ascending guitar solo; high","light female upper-register vocals","hushed and breathy with close-mic intimacy and whispered ad-libs; eerie room reverb","roomy unprocessed vocal texture"],lyrics:`(Verse 1)
It started out so unexpected, simple and free
Picking sweet fruit off a golden tree
You fell without a safety net and gave me your all
While I stood in the shadows just waiting to fall
It wasn't when we traded "I love you" in the dark
It was months down the road where I lit the first spark
The joy in my chest turned to panic and doubt
Looking at your open hands, trying to figure you out
(Pre-Chorus)
I kept asking "What's in it for him? What's the hidden price?"
Because I couldn't see my worth in your paradise
Even at my lowest low, you held me like gold
While I measured your warmth with a heart that was cold
I thought your honesty was just a clever disguise
When you're used to the dark, the light hurts your eyes
(Chorus)
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I built up the lie! I built every line!
I was terrified of losing if I let you be mine!
(Verse 2)
It’s a tragic paradox, an oxymoronic fate
I pushed you away while you carried my weight
I was broken in the past, so I weaponized fear
If I couldn't find a lie, I just made one appear
I threw real low blows, deliberate and deep
And watched you blame yourself while I made you bleed
You were holding out the proof, waiting on the turn
While I sat on the truth and just let the bridge burn
(Bridge)
I already knew...
God, I always knew that you were clean, but I put on a show
Because if I admitted that your love was real
I’d have to feel the damage that I cannot heal
I made you the monster so I wouldn't feel small
I accused you of lying to protect my own wall...
And you still chose to believe in me.
(Guitar Solo - Heavy, Emotional, Ascending)
(Chorus)
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I’m dropping the lie! I’m tearing down the line!
Your logic went down the drain trying to keep me fine!
(Outro)
You weren't guilty... I was just afraid.
I sabotaged the only real promise we made.
I hear you now.
I see you now.
Please... don't let me be the villain who destroyed us both.`},{id:"4723fe0c-1eb4-488f-98dc-cb4e968a517a",title:"illusion fades(remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:16,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/4723fe0c-1eb4-488f-98dc-cb4e968a517a.m4a",videoUrl:"https://cdn1.suno.ai/4723fe0c-1eb4-488f-98dc-cb4e968a517a.mp4",embedUrl:"https://suno.com/embed/4723fe0c-1eb4-488f-98dc-cb4e968a517a",sunoUrl:"https://suno.com/song/4723fe0c-1eb4-488f-98dc-cb4e968a517a",duration:234,durationFormatted:"3:54",tags:["Alt-drill","laid-back slow-pocket Brooklyn drill bounce; distorted electric-guitar loop up front","crisp drill drums","sharp hi-hats","sliding 808s","feedback","sub-bass swell and slow piano keys; cold late-night tape saturation","plate reverb and distorted indie-pop grit; low male Auto-Tuned melodic rap in short half-spoken bars","hushed and close-mic","roomy and unprocessed","opening into a huge melodic-rock chorus and half-time screamed breakdown."],lyrics:`[Intro]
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
[Fade Out]`},{id:"f8ea98ea-f21e-4254-b9ad-3b66b741a2ca",title:"I Practiced being Hurt 3.0",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:17,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca.m4a",videoUrl:"https://cdn1.suno.ai/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca.mp4",embedUrl:"https://suno.com/embed/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca",sunoUrl:"https://suno.com/song/f8ea98ea-f21e-4254-b9ad-3b66b741a2ca",duration:216,durationFormatted:"3:36",tags:["Alt-drill","tense midtempo drill pulse; tape saturation","plate reverb","ambient feedback","distorted indie-pop grit; distorted electric-guitar loop over clean arpeggios","ringing chimes","piano","acoustic chords","crisp drums","sharp hi-hats","sliding 808s","chopped dark vocal-sample hook; alternating low male and female half-spoken talk-sing melodic rap","clean Auto-Tune","dual-register doubles on hooks","sharply delivered chaotic bridge."],lyrics:`[Male Vocals]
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
No... that does not make it harmless.`},{id:"a0221ec4-098e-4138-84ea-6f9d3dac34d4",title:"Blueprint of Lies (Remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:18,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/a0221ec4-098e-4138-84ea-6f9d3dac34d4.m4a",videoUrl:"https://cdn1.suno.ai/a0221ec4-098e-4138-84ea-6f9d3dac34d4.mp4",embedUrl:"https://suno.com/embed/a0221ec4-098e-4138-84ea-6f9d3dac34d4",sunoUrl:"https://suno.com/song/a0221ec4-098e-4138-84ea-6f9d3dac34d4",duration:334,durationFormatted:"5:34",tags:["Alt-pop","industrial hip-hop","alt-drill with techno","experimental edges; glitch edits fracture crooning legato phrases while gang-vocal shouts widen stacked hook harmonies; tape saturation roughens guitar attacks","plate reverb trails them; distorted electric guitar loops","palm-muted riff stabs","finger-picked acoustic guitar","chiptune accents","scratching turntables","boom bap drums","syncopated 808s; low","dark lower-register male voice in a spoken-word cadence","confrontational","anxious defiance","layered octave doubles shadow verses","harmonies recede for the acoustic outro; mid-tempo groove","clean-guitar pre-chorus build","ringing-chime bridge","full-band chorus release."],lyrics:`It was June when you arrived like a bird with a broken wing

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

**[Outro]**`},{id:"ea5bc478-b89f-4b42-8d60-8c7e9204d6bc",title:"I Want You Back, But I hate That I Do (ELECTRO FUNK)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:19,image:"https://cdn2.suno.ai/image_large_ea5bc478-b89f-4b42-8d60-8c7e9204d6bc.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc.m4a",videoUrl:"https://cdn1.suno.ai/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc.mp4",embedUrl:"https://suno.com/embed/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc",sunoUrl:"https://suno.com/song/ea5bc478-b89f-4b42-8d60-8c7e9204d6bc",duration:212,durationFormatted:"3:32",tags:["Post-indie rock with close","dry drums; rhythmic warm bass and shimmering electric guitars building from restrained pulses into a dense","distorted crescendo; warm mid-range male vocals","breathy and airy","roomy and unprocessed","with call-and-response backing voices; driving 115 BPM beat","introspective and steadily intensifying."],lyrics:`[Verse 1]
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
I want you back — and it wrecks me to look.`}],zm=[...Co,...Si],qe=s=>{const h=zm.find(c=>{if(c.id===s)return!0;const d=s.toLowerCase().replace(/[^a-z0-9]/g,""),k=c.title.toLowerCase().replace(/[^a-z0-9]/g,"");return k.includes(d)||d.includes(k)});return(h==null?void 0:h.lyrics)||""},pu={MPLgPPy9Sjs:qe("Poison Shot By Shot"),SL7xm7bjHWU:qe("Don't Betray me")||qe("I Never Bled Someone the Way You Do"),BCY7C34diZk:qe("Don't Betray me")||qe("I Never Bled Someone the Way You Do"),"9qx6tz-NyKY":qe("You questioned my motives")||qe("You'd Rather!"),Szoqqqy0KkU:qe("I Want You Back, But I hate That I Do!"),r6BibuJXzEw:qe("I Practiced being Hurt")||qe("HURT ME"),fBBwdLTJMVE:qe("Super Pessimistic! (Experimental remix)"),PZtOJku0f_g:qe("Cluster B Storm"),vohyDAV8PpI:qe("You Played The Wounded Bird"),BcCaAPSLgVg:qe("You'd Rather!"),XpnTmJ6WCmw:qe("pessimistic girl")||qe("Pessimistic Bias"),osGORpTfs0I:qe("DON'T MISS IT"),Dgvk00dBQ1Y:qe("The Doubts Between the Seams"),"9lmCALdX0f8":qe("Bad Brina knows how to Win"),nn0P7fly9eU:qe("d9f75453-1a69-49f9-8e86-fcd935b2c39a")||qe("I can't turn it off"),lWiccUJSii0:qe("6c442496-4e41-4c18-ad04-1e1bd03ca5c4")||qe("Sweet at first (Extended, Jazz Remix)"),cI0PTJjXP4Y:qe("221ae9ae-42bb-4464-8d59-e605283b6dd1")||qe("The Version of You I Keep"),zgV85WAqeoo:qe("e1856008-5293-45bc-aa8a-cb137d845772")||qe("The Version of You I Keep(UNEDITED VOICE)"),l_si5SfcgeY:qe("72e636db-8b45-4461-95c1-988bb48c3882")||qe("Mental Trojan")};function Yi(s){if(!s)return"";if("lyrics"in s&&s.lyrics&&s.lyrics.trim().length>30)return s.lyrics;if(s.id&&pu[s.id])return pu[s.id];const h=(s.title||"").toLowerCase().replace(/[^a-z0-9]/g,"");if(h){const c=zm.find(d=>{const k=d.title.toLowerCase().replace(/[^a-z0-9]/g,"");return k.includes(h)||h.includes(k)});if(c&&c.lyrics)return c.lyrics}return"featuredLyrics"in s&&s.featuredLyrics?s.featuredLyrics:""}const wp=[{id:"MPLgPPy9Sjs",title:"Poison Shot By Shot",artist:"DomInNATEly",duration:"6:28",durationSeconds:388,index:1,thumbnail:"https://i.ytimg.com/vi/MPLgPPy9Sjs/hqdefault.jpg",youtubeUrl:"https://youtu.be/MPLgPPy9Sjs?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Rock","Epic","Anthem"],description:"The featured single. A haunting build-up tracing toxic cycles, betrayal, and relentless raw guitars.",featuredLyrics:"You came in sweet / All soft at the seams / Said you saw my wreck / And you knew how to redeem..."},{id:"SL7xm7bjHWU",title:"I Begged You Don't Betray Me",artist:"DomInNATEly",duration:"4:55",durationSeconds:295,index:2,thumbnail:"https://i.ytimg.com/vi/SL7xm7bjHWU/hqdefault.jpg",youtubeUrl:"https://youtu.be/SL7xm7bjHWU?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Alt Rock","Vulnerable","Emotional Build","Guitar Driven"],description:"An impassioned, desperate alt-rock plea confronting broken trust and the agony of repeated betrayal.",featuredLyrics:"I pleaded for honesty when the ground started shaking beneath us."},{id:"9qx6tz-NyKY",title:"You Questioned My Motives",artist:"DomInNATEly",duration:"4:13",durationSeconds:253,index:3,thumbnail:"https://i.ytimg.com/vi/9qx6tz-NyKY/hqdefault.jpg",youtubeUrl:"https://youtu.be/9qx6tz-NyKY?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Introspective","Raw Emotion","Alt Rock","Distortion"],description:"A hard-hitting confrontation challenging unfair accusations and the pain of having pure intentions doubted.",featuredLyrics:"You twisted every gesture into an interrogation under cold fluorescent lights."},{id:"Szoqqqy0KkU",title:"I Want You Back, But I Hate that I Do",artist:"DomInNATEly",duration:"3:19",durationSeconds:199,index:4,thumbnail:"https://i.ytimg.com/vi/Szoqqqy0KkU/hqdefault.jpg",youtubeUrl:"https://youtu.be/Szoqqqy0KkU?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Alt Rock","Breakup Anthem","Raw Guitars","Single"],description:"A fiery, conflicted rock single confronting the paradox of missing an abusive ex while hating the manipulation and emotional toll.",featuredLyrics:"I want you back (but I hate that I do) / Every road I take loops back to you / You wore kindness like a loaded trick / And you loved it best when I came back..."},{id:"r6BibuJXzEw",title:"I Practiced Being Hurt",artist:"DomInNATEly",duration:"4:02",durationSeconds:242,index:5,thumbnail:"https://i.ytimg.com/vi/r6BibuJXzEw/hqdefault.jpg",youtubeUrl:"https://youtu.be/r6BibuJXzEw?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Melodic Rock","Vulnerability","Heartbreak","Anthem"],description:"A poignant reflection on emotional armor and conditioning oneself to endure heartache.",featuredLyrics:"Bracing for impact until feeling numb felt like second nature."},{id:"fBBwdLTJMVE",title:"Super Pessimistic (Guitar Riffs Remix)",artist:"DomInNATEly",duration:"4:01",durationSeconds:241,index:6,thumbnail:"https://i.ytimg.com/vi/fBBwdLTJMVE/hqdefault.jpg",youtubeUrl:"https://youtu.be/fBBwdLTJMVE?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"remix",tags:["Remix","Alt Rock","Heavy Riffs"],description:"High-energy reworked version loaded with heavy electric overdrive and driving rhythmic hooks.",featuredLyrics:"Heavy riffs collide with sharp emotional dissonance in this amplified anthem."},{id:"PZtOJku0f_g",title:"Cluster B Storm",artist:"DomInNATEly",duration:"5:04",durationSeconds:304,index:7,thumbnail:"https://i.ytimg.com/vi/PZtOJku0f_g/hqdefault.jpg",youtubeUrl:"https://youtu.be/PZtOJku0f_g?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Psychological Rock","Intense","Dark Rock","Epic"],description:"An intense, dark rock odyssey exploring turbulent psychological dynamics and chaotic relational storms.",featuredLyrics:"Caught in the eye of a psychological whirlwind with no shelter in sight."},{id:"vohyDAV8PpI",title:"You Played the Wounded Bird",artist:"DomInNATEly",duration:"3:33",durationSeconds:213,index:8,thumbnail:"https://i.ytimg.com/vi/vohyDAV8PpI/hqdefault.jpg",youtubeUrl:"https://youtu.be/vohyDAV8PpI?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Hard Rock","Dark","Story"],description:"Intense alt-rock confession exploring emotional manipulation and playing the martyr in a relationship.",featuredLyrics:"I played the victim in a horrible place / I knew you'd come running to be my shield..."},{id:"BcCaAPSLgVg",title:"You'd Rather",artist:"DomInNATEly",duration:"3:53",durationSeconds:233,index:9,thumbnail:"https://i.ytimg.com/vi/BcCaAPSLgVg/hqdefault.jpg",youtubeUrl:"https://youtu.be/BcCaAPSLgVg?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt Rock","Direct","Heavy"],description:"Punchy vocal deliveries confronting choices, avoidance, and unspoken boundaries.",featuredLyrics:"When the line is drawn, would you rather hide or face the fire head on?"},{id:"XpnTmJ6WCmw",title:"Pessimistic Girl",artist:"DomInNATEly",duration:"3:49",durationSeconds:229,index:10,thumbnail:"https://i.ytimg.com/vi/XpnTmJ6WCmw/hqdefault.jpg",youtubeUrl:"https://youtu.be/XpnTmJ6WCmw?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt Rock","Indie Rock","Cynical Romance","Rhythm"],description:"Driving melodic rock examining cynical defenses, emotional barriers, and self-fulfilling doubt.",featuredLyrics:"Expecting rain before the clouds even gather in the sky."},{id:"osGORpTfs0I",title:"Take the Chance",artist:"Dom-I-NATE",duration:"4:10",durationSeconds:250,index:11,thumbnail:"https://i.ytimg.com/vi/osGORpTfs0I/hqdefault.jpg",youtubeUrl:"https://youtu.be/osGORpTfs0I?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Uplifting Rock","Driving Beat","Guitar Solo","Hope"],description:"Inspiring rock anthem urging listeners to take bold leaps into the unknown despite lingering fear.",featuredLyrics:"Step to the ledge and feel the rush when hesitation fades away."},{id:"Dgvk00dBQ1Y",title:"Bittersweet Echos",artist:"Dom-I-Nate",duration:"3:17",durationSeconds:197,index:12,thumbnail:"https://i.ytimg.com/vi/Dgvk00dBQ1Y/hqdefault.jpg",youtubeUrl:"https://youtu.be/Dgvk00dBQ1Y?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Melodic Rock","Echo","Vocal"],description:"Atmospheric guitars weaving nostalgic echoes of past relationships that refuse to fade.",featuredLyrics:"Reverberating notes of what could have been linger in the quiet aftermath."},{id:"9lmCALdX0f8",title:"Crazy Can be So much Fun",artist:"Dom-I-NATE",duration:"2:44",durationSeconds:164,index:13,thumbnail:"https://i.ytimg.com/vi/9lmCALdX0f8/hqdefault.jpg",youtubeUrl:"https://youtu.be/9lmCALdX0f8?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Wild","Garage Rock","Fun"],description:"A chaotic, cheerful garage rock romp celebrating the unpredictable and eccentric sides of life.",featuredLyrics:"Toss out the rulebook and turn the distortion up to eleven."},{id:"nn0P7fly9eU",title:"I Cant Turn It Off",artist:"DomInNATEly",duration:"4:12",durationSeconds:252,index:14,thumbnail:"https://i.ytimg.com/vi/nn0P7fly9eU/hqdefault.jpg",youtubeUrl:"https://youtu.be/nn0P7fly9eU?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt Rap","Psychological","Heavy Groove","Single"],description:"Unfiltered confrontation with empathy, numbness, and the weight of caring too much in a cold digital world.",featuredLyrics:"Look at you scrolling, faking the motion / Dropping your tears in a digital ocean..."},{id:"lWiccUJSii0",title:"Sweet At First (Extended Jazz Remix)",artist:"DomInNATEly",duration:"6:32",durationSeconds:392,index:15,thumbnail:"https://i.ytimg.com/vi/lWiccUJSii0/hqdefault.jpg",youtubeUrl:"https://youtu.be/lWiccUJSii0?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"remix",tags:["Jazz Remix","Extended","Dual Vocals","Storytelling"],description:"An extended jazz-infused reimagining of Sweet At First contrasting warm instrumentation with sharp emotional reckoning.",featuredLyrics:"You came in sweet / All soft at the seams / Said you felt for me..."},{id:"cI0PTJjXP4Y",title:"The Version of You I Keep",artist:"DomInNATEly",duration:"4:05",durationSeconds:245,index:16,thumbnail:"https://i.ytimg.com/vi/cI0PTJjXP4Y/hqdefault.jpg",youtubeUrl:"https://youtu.be/cI0PTJjXP4Y?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Alt Rock","Emotional","Memory","Ballad"],description:"Reflections on holding onto the idealized memory of someone while enduring the silence and hurt they left behind.",featuredLyrics:"The house is quiet, but the air is heavy and cold / Another story of a promise that went untold..."},{id:"zgV85WAqeoo",title:"The Version of You I Keep (UNEDITED VOCALS)",artist:"DomInNATEly",duration:"3:12",durationSeconds:192,index:17,thumbnail:"https://i.ytimg.com/vi/zgV85WAqeoo/hqdefault.jpg",youtubeUrl:"https://youtu.be/zgV85WAqeoo?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Unedited Vocals","Raw Take","Acoustic Vibe"],description:"Raw, unedited vocal cut of The Version of You I Keep capturing every unpolished inflection.",featuredLyrics:"I look at the wounds, the ones that nobody can see / The emotional strikes that you keep aiming at me..."},{id:"l_si5SfcgeY",title:"Mental Trojan Horse",artist:"DomInNATEly",duration:"4:27",durationSeconds:267,index:18,thumbnail:"https://i.ytimg.com/vi/l_si5SfcgeY/hqdefault.jpg",youtubeUrl:"https://youtu.be/l_si5SfcgeY?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt-Drill","Psychological","Intense","Storytelling"],description:"Sharp, driving track dissecting guilt-tripping, moving goalposts, and emotional double standards.",featuredLyrics:"You say I never respect what you say / You say I do nothing / Not a single thing your way..."}],qt=wp.map(s=>({...s,lyrics:pu[s.id]||s.featuredLyrics||""})),vp="https://www.youtube.com/@DomInNATEly",qn={name:"DomInNATEly's Music",description:"Official YouTube audio and video catalogue by DomInNATEly featuring heavy guitar riffs, melodic ballads, and conceptual alt-rock.",channel:"DomInNATEly",playlistUrl:"https://youtube.com/playlist?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH&si=m-pggLDCyI2ogv_c",totalDurationFormatted:"1 hr 15 min",cover:"https://i.ytimg.com/vi/MPLgPPy9Sjs/hqdefault.jpg"},mu=(s,h="suno")=>({id:s.id,title:s.title,artist:s.artist,duration:s.durationFormatted,durationSeconds:s.duration,index:s.index,thumbnail:s.image,youtubeUrl:s.sunoUrl,category:"alt",tags:s.tags,description:`Suno AI Track • @${s.handle}`,featuredLyrics:s.lyrics,lyrics:s.lyrics,audioUrl:s.audioUrl,videoUrl:s.videoUrl,embedUrl:s.embedUrl,sunoUrl:s.sunoUrl,isSuno:!0,sunoPlaylistKey:h}),Ze=s=>s&&s.isSuno?s.sunoPlaylistKey==="suno-unedited"?"suno-unedited":"suno":"youtube",Lt=(s,h)=>`${h}:${s}`;/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xp=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),kp=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(h,c,d)=>d?d.toUpperCase():c.toLowerCase()),jm=s=>{const h=kp(s);return h.charAt(0).toUpperCase()+h.slice(1)},Vm=(...s)=>s.filter((h,c,d)=>!!h&&h.trim()!==""&&d.indexOf(h)===c).join(" ").trim(),Ip=s=>{for(const h in s)if(h.startsWith("aria-")||h==="role"||h==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Np=b.forwardRef(({color:s="currentColor",size:h=24,strokeWidth:c=2,absoluteStrokeWidth:d,className:k="",children:N,iconNode:Y,...C},w)=>b.createElement("svg",{ref:w,...jp,width:h,height:h,stroke:s,strokeWidth:d?Number(c)*24/Number(h):c,className:Vm("lucide",k),...!N&&!Ip(C)&&{"aria-hidden":"true"},...C},[...Y.map(([f,R])=>b.createElement(f,R)),...Array.isArray(N)?N:[N]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=(s,h)=>{const c=b.forwardRef(({className:d,...k},N)=>b.createElement(Np,{ref:N,iconNode:h,className:Vm(`lucide-${xp(jm(s))}`,`lucide-${s}`,d),...k}));return c.displayName=jm(s),c};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ap=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],Sp=xe("bell",Ap);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tp=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Ln=xe("check",Tp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Kl=xe("clock",Yp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Hn=xe("copy",Mp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2",key:"oqkarx"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2",key:"1eah9h"}]],wu=xe("disc-3",Ep);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cp=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],Mi=xe("disc",Cp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bp=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Gl=xe("download",Bp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Up=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],jt=xe("external-link",Up);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zp=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],ca=xe("file-text",zp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vp=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],Jt=xe("heart",Vp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],_m=xe("layout-grid",_p);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],Dm=xe("link-2",Dp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=[["path",{d:"M16 5H3",key:"m91uny"}],["path",{d:"M11 12H3",key:"51ecnj"}],["path",{d:"M11 19H3",key:"zflm78"}],["path",{d:"M21 16V5",key:"yxg4q8"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],Nm=xe("list-music",Rp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Op=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],Rm=xe("list",Op);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],Bo=xe("loader-circle",qp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lp=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],Wl=xe("maximize-2",Lp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],Wp=xe("menu",Hp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]],Om=xe("mic",Fp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],Kp=xe("moon",Gp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $p=[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]],qm=xe("music-2",$p);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],gu=xe("music",Xp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qp=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],wa=xe("pause",Qp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jp=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Tt=xe("play",Jp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],vu=xe("refresh-cw",Zp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pp=[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]],eg=xe("repeat",Pp);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=[["path",{d:"M4 11a9 9 0 0 1 9 9",key:"pv89mb"}],["path",{d:"M4 4a16 16 0 0 1 16 16",key:"k0647b"}],["circle",{cx:"5",cy:"19",r:"1",key:"bfqh0e"}]],Lm=xe("rss",tg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],$l=xe("search",ag);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],og=xe("send",ng);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],Nt=xe("share-2",ig);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],Xl=xe("shuffle",lg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"15892j"}],["path",{d:"M3 20V4",key:"1ptbpl"}]],Hm=xe("skip-back",sg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=[["path",{d:"M21 4v16",key:"7j8fe9"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",key:"zs4d6"}]],Wm=xe("skip-forward",rg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Fn=xe("sparkles",ug);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],cg=xe("sun",dg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],mg=xe("trash-2",hg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=[["path",{d:"m17 2-5 5-5-5",key:"16satq"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2",key:"1e6viu"}]],Ei=xe("tv",fg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]],Ql=xe("video",yg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Fm=xe("volume-2",pg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Gm=xe("volume-x",gg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ha=xe("x",bg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],Jl=xe("youtube",wg),Km=[{id:"tiktok",name:"TikTok",label:"Follow on TikTok",url:"https://tiktok.com/@domInNATEly",handle:"@domInNATEly",icon:"🎵",color:"from-pink-500/20 to-cyan-500/20 text-pink-400 border-pink-500/30 hover:border-pink-400",actionText:"Follow & Like"},{id:"youtube",name:"YouTube",label:"Subscribe on YouTube",url:"https://www.youtube.com/@DomInNATEly",handle:"@DomInNATEly",icon:"▶️",color:"from-red-600/20 to-red-500/10 text-red-400 border-red-500/30 hover:border-red-400",actionText:"Subscribe & Like"},{id:"github",name:"GitHub",label:"Check on GitHub",url:"https://github.com/Nate-Mina",handle:"Nate-Mina",icon:"🐙",color:"from-purple-500/20 to-neutral-700/20 text-purple-300 border-purple-500/30 hover:border-purple-400",actionText:"Star & Follow"},{id:"facebook",name:"Facebook",label:"Connect on Facebook",url:"https://facebook.com/NateMina",handle:"NateMina",icon:"👍",color:"from-blue-600/20 to-indigo-600/20 text-blue-400 border-blue-500/30 hover:border-blue-400",actionText:"Connect"},{id:"linkedin",name:"LinkedIn",label:"Connect on LinkedIn",url:"https://www.linkedin.com/in/dominnately/",handle:"dominnately",icon:"💼",color:"from-sky-600/20 to-cyan-600/20 text-sky-400 border-sky-500/30 hover:border-sky-400",actionText:"Connect"},{id:"portfolio",name:"About Me",label:"Visit Portfolio & CV",url:"https://nate-mina.github.io/Portfolio-CV/",handle:"nate-mina.github.io",icon:"👤",color:"from-cyan-500/20 to-teal-500/20 text-cyan-300 border-cyan-500/30 hover:border-cyan-400",actionText:"View CV"}],vg="https://nate-mina.github.io/Portfolio-CV/",xg=({activePage:s,onSelectPage:h,counts:c,sunoPlaylistUrl:d,isDarkMode:k,onToggleDarkMode:N,isSyncingSuno:Y,sunoSyncMessage:C,sunoSyncStatus:w,onCheckSunoUpdates:f,isMobileOpen:R,onCloseMobile:M})=>{const _=[{id:"youtube",label:"YouTube Gallery",count:c.youtube,icon:Mi},{id:"suno",label:"Suno Top Hits",count:c.suno,icon:Fn},{id:"suno-unedited",label:"Unedited Vocals",count:c.sunoUnedited,icon:Om},{id:"socials",label:"Socials Feed",icon:Lm}],L=[{id:"favorites",label:"Favorites",count:c.favorites,icon:Jt},{id:"recent",label:"Recently Played",count:c.recent,icon:Kl}],q=[{label:"Portfolio",href:vg},{label:"YouTube",href:vp},{label:"TikTok",href:"https://tiktok.com/@domInNATEly"},{label:"Suno",href:d}],P=G=>{h(G),M()},K=o.jsxs("div",{className:"flex flex-col h-full bg-white dark:bg-[#09090b] text-neutral-900 dark:text-neutral-100 border-r border-neutral-200 dark:border-white/10",children:[o.jsxs("div",{className:"h-16 px-5 flex items-center justify-between border-b border-neutral-200 dark:border-white/10 shrink-0",children:[o.jsxs("button",{type:"button",onClick:()=>P("youtube"),className:"text-xl tracking-tight leading-none whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md",children:[o.jsx("span",{className:"font-bold",children:"Dom"}),o.jsx("span",{className:"font-bold text-cyan-600 dark:text-cyan-400",children:"InNATE"}),o.jsx("span",{className:"font-bold",children:"ly"})]}),o.jsx("button",{type:"button",onClick:M,className:"lg:hidden p-2 -mr-2 rounded-lg text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white","aria-label":"Close navigation menu",children:o.jsx(ha,{className:"w-5 h-5"})})]}),o.jsxs("nav",{className:"flex-1 overflow-y-auto px-3 py-5 space-y-6","aria-label":"Primary navigation",children:[o.jsxs("div",{children:[o.jsx("p",{className:"px-3 mb-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400",children:"Browse"}),o.jsx("div",{className:"space-y-0.5",children:_.map(G=>{const he=G.icon,$=s===G.id;return o.jsxs("button",{id:`sidebar-nav-${G.id}`,type:"button",onClick:()=>P(G.id),className:`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${$?"bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 dark:bg-cyan-400/15 font-semibold":"text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-950 dark:hover:text-white"}`,children:[o.jsxs("span",{className:"flex items-center gap-2.5 min-w-0",children:[o.jsx(he,{className:`w-4 h-4 shrink-0 ${$?"text-cyan-600 dark:text-cyan-400":"text-neutral-400 dark:text-neutral-500"}`}),o.jsx("span",{className:"truncate",children:G.label})]}),typeof G.count=="number"&&o.jsx("span",{className:"text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400 shrink-0",children:G.count})]},G.id)})})]}),o.jsxs("div",{children:[o.jsx("p",{className:"px-3 mb-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400",children:"Your Library"}),o.jsx("div",{className:"space-y-0.5",children:L.map(G=>{const he=G.icon,$=s===G.id;return o.jsxs("button",{id:`sidebar-nav-${G.id}`,type:"button",onClick:()=>P(G.id),className:`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${$?"bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 dark:bg-cyan-400/15 font-semibold":"text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-950 dark:hover:text-white"}`,children:[o.jsxs("span",{className:"flex items-center gap-2.5 min-w-0",children:[o.jsx(he,{className:`w-4 h-4 shrink-0 ${$?"text-cyan-600 dark:text-cyan-400":"text-neutral-400 dark:text-neutral-500"}`}),o.jsx("span",{className:"truncate",children:G.label})]}),typeof G.count=="number"&&o.jsx("span",{className:"text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400 shrink-0",children:G.count})]},G.id)})})]}),o.jsxs("div",{className:"px-1 pt-2 border-t border-neutral-200 dark:border-white/10",children:[o.jsxs("button",{id:"sidebar-check-suno-btn",type:"button",onClick:f,disabled:Y,className:"w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-white/5 hover:bg-neutral-100 dark:hover:bg-white/10 text-xs font-semibold text-neutral-800 dark:text-neutral-100 transition-colors disabled:opacity-60 whitespace-nowrap",children:[o.jsx(vu,{className:`w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 ${Y?"animate-spin":""}`}),o.jsx("span",{children:Y?"Checking Suno...":"Check Suno Updates"})]}),C&&o.jsx("p",{className:`mt-2 px-2 text-xs leading-snug ${w==="updated"?"text-cyan-700 dark:text-cyan-300 font-medium":w==="error"?"text-rose-600 dark:text-rose-400":"text-neutral-500 dark:text-neutral-400"}`,role:"status",children:C})]}),o.jsxs("div",{className:"pt-2 border-t border-neutral-200 dark:border-white/10 px-3",children:[o.jsx("p",{className:"mb-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400",children:"Channels"}),o.jsx("div",{className:"flex flex-col gap-1.5",children:q.map(G=>o.jsxs("a",{href:G.href,target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-between text-sm text-neutral-600 dark:text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors py-1",children:[o.jsx("span",{children:G.label}),o.jsx(jt,{className:"w-3.5 h-3.5 opacity-50"})]},G.label))})]})]}),o.jsx("div",{className:"px-3 py-3 border-t border-neutral-200 dark:border-white/10 shrink-0 pb-28 lg:pb-24",children:o.jsxs("button",{id:"dark-mode-toggle",type:"button",onClick:N,className:"w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors","aria-label":k?"Switch to Light Mode":"Switch to Dark Mode",children:[o.jsxs("span",{className:"flex items-center gap-2.5",children:[k?o.jsx(Kp,{className:"w-4 h-4 text-cyan-400"}):o.jsx(cg,{className:"w-4 h-4 text-amber-500"}),o.jsx("span",{children:k?"Dark theme":"Light theme"})]}),o.jsx("span",{className:"text-xs text-neutral-500 dark:text-neutral-400",children:k?"On":"Off"})]})})]});return o.jsxs(o.Fragment,{children:[o.jsx("aside",{className:"hidden lg:block fixed top-0 left-0 bottom-0 w-60 z-30",children:K}),R&&o.jsxs("div",{className:"lg:hidden fixed inset-0 z-50 flex",role:"dialog","aria-modal":"true","aria-label":"Navigation menu",children:[o.jsx("div",{className:"fixed inset-0 bg-black/60 backdrop-blur-xs",onClick:M}),o.jsx("aside",{className:"relative w-72 max-w-[85vw] h-full shadow-2xl z-10",children:K})]})]})},kg=({track:s,isPlaying:h,isCurrentTrack:c,isFavorite:d=!1,onToggleFavorite:k,onPlay:N,onOpenShare:Y,onOpenLyrics:C,isDarkMode:w})=>o.jsxs("div",{id:`track-card-${s.id}`,className:`group rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden relative ${c?w?"bg-white/10 border-cyan-400/80 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-400/40":"bg-cyan-50/40 border-cyan-500 shadow-md ring-1 ring-cyan-400/30":w?"bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15 shadow-sm hover:shadow-md":"bg-white hover:bg-neutral-50/90 border-neutral-200 hover:border-neutral-300 shadow-xs hover:shadow-sm"}`,children:[o.jsxs("div",{className:"relative aspect-video w-full overflow-hidden bg-black",children:[o.jsx("img",{src:s.thumbnail,alt:s.title,loading:"lazy",referrerPolicy:"no-referrer",className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"}),o.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"}),o.jsxs("div",{className:"absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none",children:[o.jsx("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-purple-700 flex items-center justify-center text-xs font-bold text-white shadow-md",children:s.index.toString().padStart(2,"0")}),o.jsxs("span",{className:"px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-black/80 backdrop-blur-xs text-cyan-400 border border-white/10 flex items-center gap-1.5 shadow-xs",children:[o.jsx(Kl,{className:"w-3 h-3 text-cyan-400"}),s.duration]})]}),o.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:o.jsx("button",{id:`play-btn-${s.id}`,onClick:f=>{f.stopPropagation(),N(s)},className:`w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 transform active:scale-95 ${c&&h?"bg-cyan-400 text-black scale-100 ring-4 ring-cyan-400/40 font-bold":"bg-white/90 hover:bg-white text-black backdrop-blur-sm group-hover:scale-110 shadow-lg"}`,"aria-label":c&&h?`Pause ${s.title}`:`Play ${s.title}`,children:c&&h?o.jsx(wa,{className:"w-5 h-5 fill-current"}):o.jsx(Tt,{className:"w-5 h-5 fill-current translate-x-0.5"})})}),c&&h&&o.jsxs("div",{className:"absolute bottom-2.5 left-2.5 flex items-end gap-1 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-xs border border-cyan-400/40",children:[o.jsx("span",{className:"w-1 bg-cyan-400 rounded-full animate-eq-1"}),o.jsx("span",{className:"w-1 bg-cyan-300 rounded-full animate-eq-2"}),o.jsx("span",{className:"w-1 bg-purple-400 rounded-full animate-eq-3"}),o.jsx("span",{className:"w-1 bg-cyan-400 rounded-full animate-eq-4"}),o.jsx("span",{className:"text-[10px] font-mono text-cyan-300 ml-1 font-bold uppercase tracking-wider",children:"Playing"})]})]}),o.jsxs("div",{className:"p-3.5 sm:p-4 flex-1 flex flex-col justify-between",children:[o.jsx("div",{children:o.jsx("h3",{onClick:()=>N(s),className:`text-sm sm:text-base font-bold line-clamp-1 cursor-pointer transition-colors ${c?w?"text-cyan-400":"text-cyan-700":w?"text-white hover:text-cyan-400":"text-neutral-900 hover:text-cyan-700"}`,title:s.title,children:s.title})}),o.jsxs("div",{className:`mt-4 pt-3.5 border-t flex items-center justify-between gap-2 ${w?"border-white/10":"border-neutral-200"}`,children:[o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("button",{id:`card-play-toggle-${s.id}`,onClick:()=>N(s),className:`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${c&&h?"bg-cyan-500 text-black font-bold":w?"bg-white/5 hover:bg-white/10 text-white border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-800"}`,children:c&&h?o.jsxs(o.Fragment,{children:[o.jsx(wa,{className:"w-3.5 h-3.5 fill-current"}),o.jsx("span",{children:"Pause"})]}):o.jsxs(o.Fragment,{children:[o.jsx(Tt,{className:"w-3.5 h-3.5 fill-current"}),o.jsx("span",{children:"Play"})]})}),C&&o.jsxs("button",{id:`card-lyrics-btn-${s.id}`,onClick:f=>{f.stopPropagation(),C(s)},className:`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${w?"bg-white/5 hover:bg-white/10 text-white/80 hover:text-cyan-400 border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-700"}`,title:"View Full Lyrics","aria-label":`View lyrics for ${s.title}`,children:[o.jsx(ca,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{className:"hidden sm:inline",children:"Lyrics"})]}),k&&o.jsx("button",{id:`card-fav-btn-${s.id}`,type:"button",onClick:f=>{f.stopPropagation(),k(s)},className:`p-1.5 rounded-lg border transition-colors ${d?"text-rose-500 border-rose-500/40 bg-rose-500/10":w?"bg-white/5 border-white/10 text-white/60 hover:text-rose-400 hover:bg-white/10":"bg-neutral-100 border-neutral-200 text-neutral-500 hover:text-rose-500 hover:bg-neutral-200"}`,title:d?"Remove from Favorites":"Add to Favorites","aria-label":d?`Remove ${s.title} from favorites`:`Add ${s.title} to favorites`,children:o.jsx(Jt,{className:`w-3.5 h-3.5 ${d?"fill-current":""}`})})]}),o.jsxs("div",{className:"flex items-center gap-1",children:[o.jsx("a",{id:`quick-x-share-${s.id}`,href:`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Listening to "${s.title}" by DomInNATEly 🔥`)}&url=${encodeURIComponent(s.youtubeUrl)}`,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${w?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-black hover:bg-neutral-200"}`,title:"Share on X","aria-label":`Share ${s.title} on X`,children:o.jsx("svg",{className:"w-3.5 h-3.5 fill-current",viewBox:"0 0 24 24",children:o.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})})}),o.jsx("a",{id:`quick-fb-share-${s.id}`,href:`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(s.youtubeUrl)}`,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${w?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-[#1877F2] hover:bg-neutral-200"}`,title:"Share on Facebook","aria-label":`Share ${s.title} on Facebook`,children:o.jsx("svg",{className:"w-3.5 h-3.5 fill-current",viewBox:"0 0 24 24",children:o.jsx("path",{d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"})})}),o.jsx("a",{id:`card-youtube-link-${s.id}`,href:s.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${w?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-[#FF0000] hover:bg-neutral-200"}`,title:"Watch Video on YouTube","aria-label":`Watch ${s.title} on YouTube`,children:o.jsx(Jl,{className:"w-3.5 h-3.5 fill-current"})}),o.jsx("button",{id:`open-share-modal-${s.id}`,onClick:()=>Y(s),className:`p-1.5 rounded-md transition-colors ${w?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200"}`,title:"More Share Options (WhatsApp, Reddit, Copy Link, etc.)","aria-label":`Share ${s.title}`,children:o.jsx(Nt,{className:"w-3.5 h-3.5"})})]})]})]})]}),Ig=({searchQuery:s,onSearchChange:h,sortField:c,onSortChange:d,selectedCategory:k,onCategoryChange:N,totalResults:Y,totalTracks:C=16,isDarkMode:w})=>{const f=[{id:"all",label:"All Tracks"},{id:"rock",label:"Rock & Riffs"},{id:"remix",label:"Remixes"},{id:"acoustic",label:"Acoustic / Live"},{id:"duet",label:"Duets"},{id:"alt",label:"Alt / Concept"}],R=C.toString().padStart(2,"0"),M=[{id:"playlist",label:`Playlist Order (#01 - #${R})`},{id:"newest",label:`Reverse Order (#${R} - #01)`},{id:"duration-desc",label:"Duration (Longest First)"},{id:"duration-asc",label:"Duration (Shortest First)"},{id:"title-asc",label:"Title (A → Z)"},{id:"title-desc",label:"Title (Z → A)"}],_=s.trim()!==""||k!=="all"||c!=="playlist";return o.jsxs("div",{id:"sorting-filter-panel",className:`rounded-2xl border p-4 sm:p-5 mb-6 backdrop-blur-md transition-all ${w?"bg-white/5 border-white/10 shadow-xl shadow-black/40":"bg-white/90 border-neutral-200 shadow-sm"}`,children:[o.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-3.5",children:[o.jsxs("div",{className:"relative flex-1",children:[o.jsx($l,{className:`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${w?"text-white/40":"text-neutral-400"}`}),o.jsx("input",{id:"track-search-input",type:"text",placeholder:"Search tracks, lyrics, or styles...",value:s,onChange:L=>h(L.target.value),className:`w-full pl-9 pr-9 py-2 rounded-xl text-xs sm:text-sm border focus:outline-hidden transition-all ${w?"bg-black/50 border-white/10 text-white placeholder-white/40 focus:border-cyan-400/80 focus:ring-1 focus:ring-cyan-400/40":"bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600/30"}`}),s&&o.jsx("button",{onClick:()=>h(""),className:`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md ${w?"text-white/40 hover:text-white":"text-neutral-500 hover:text-neutral-900"}`,title:"Clear search",children:o.jsx(ha,{className:"w-3.5 h-3.5"})})]}),o.jsxs("div",{className:`flex items-center px-3 py-1.5 rounded-full border transition-all ${w?"bg-white/5 border-white/10 text-white":"bg-neutral-100 border-neutral-300 text-neutral-800"}`,children:[o.jsx("span",{className:`text-[10px] sm:text-xs font-bold mr-2 uppercase tracking-wider ${w?"text-white/50":"text-neutral-500"}`,children:"SORT BY:"}),o.jsx("select",{id:"track-sort-select",value:c,onChange:L=>d(L.target.value),className:`bg-transparent text-xs outline-hidden cursor-pointer font-bold uppercase tracking-wider ${w?"text-cyan-400":"text-cyan-700"}`,children:M.map(L=>o.jsx("option",{value:L.id,className:w?"bg-[#0a0a0a] text-white":"bg-white text-neutral-900",children:L.label},L.id))})]})]}),o.jsxs("div",{className:`mt-4 pt-3.5 border-t flex flex-wrap items-center justify-between gap-2.5 ${w?"border-white/10":"border-neutral-200"}`,children:[o.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar",children:f.map(L=>{const q=k===L.id;return o.jsx("button",{id:`filter-pill-${L.id}`,onClick:()=>N(L.id),className:`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${q?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":w?"bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-white/20":"bg-neutral-100 border border-neutral-300 text-neutral-700 hover:text-black hover:border-neutral-400"}`,children:L.label},L.id)})}),o.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[o.jsxs("span",{className:w?"text-cyan-400 font-bold":"text-cyan-700 font-bold",children:[Y," ",Y===1?"TRACK":"TRACKS"]}),_&&o.jsx("button",{id:"reset-filters-btn",onClick:()=>{h(""),N("all"),d("playlist")},className:`underline text-[11px] uppercase tracking-wider ml-2 transition-colors ${w?"text-white/50 hover:text-white":"text-neutral-500 hover:text-black"}`,children:"Reset"})]})]})]})};async function xu(s){const h=s.videoUrl||`https://cdn1.suno.ai/${s.id}.mp4`,c=s.sunoUrl||`https://suno.com/song/${s.id}`,d=(s.title||"suno-track").replace(/[<>:"/\\|?*\x00-\x1F]/g,"").trim()||"suno-track";try{const k=await fetch(encodeURI(h));if(!k.ok)return k.status===401||k.status===403?{status:"needs_suno_auth",sunoUrl:c,mp4Url:h}:{status:"error",sunoUrl:c,mp4Url:h};const N=await k.blob(),Y=window.URL.createObjectURL(N),C=document.createElement("a");return C.href=Y,C.download=`${d}.mp4`,document.body.appendChild(C),C.style.display="none",C.click(),C.remove(),setTimeout(()=>{window.URL.revokeObjectURL(Y)},1e3),{status:"downloaded",sunoUrl:c,mp4Url:h}}catch{return{status:"needs_suno_auth",sunoUrl:c,mp4Url:h}}}const ku=({track:s,isPlaying:h,onPlay:c,onPause:d,onEnded:k,onTimeUpdate:N,volume:Y=80,isMuted:C=!1,seekTarget:w,onSeekHandled:f,compact:R=!1})=>{const M=b.useRef(null),_=b.useRef(null),L=b.useRef(null),[q,P]=b.useState("loading"),[K,G]=b.useState(0),[he,$]=b.useState(0),J="thumbnail"in s?s.thumbnail:s.image,le="videoUrl"in s&&s.videoUrl?s.videoUrl:`https://cdn1.suno.ai/${s.id}.mp4`,Ie="sunoUrl"in s&&s.sunoUrl?s.sunoUrl:`https://suno.com/song/${s.id}`,ae="embedUrl"in s&&s.embedUrl?s.embedUrl:`https://suno.com/embed/${s.id}`,Me=`${ae}${h?(ae.includes("?")?"&":"?")+"autoplay=1":""}`,be=b.useMemo(()=>"durationSeconds"in s&&typeof s.durationSeconds=="number"&&s.durationSeconds>0?s.durationSeconds:"duration"in s&&typeof s.duration=="number"&&s.duration>0?s.duration:180,[s]),pe=b.useMemo(()=>{const x=Yi(s);return x?x.split(`
`).map(re=>re.trim()).filter(re=>re.length>0&&re!=="⸻"):[]},[s]);b.useEffect(()=>{P("loading"),$(0)},[s.id,K]),b.useEffect(()=>{if(q!=="loading")return;const x=setTimeout(()=>{P(re=>re==="loading"?"fallback":re)},3500);return()=>clearTimeout(x)},[q,s.id,K]),b.useEffect(()=>{q!=="ready"||!M.current||(h?M.current.play().catch(()=>{}):M.current.pause())},[h,q,s.id]),b.useEffect(()=>{q!=="ready"||!M.current||(M.current.volume=C?0:Y/100,M.current.muted=C)},[Y,C,q,s.id]),b.useEffect(()=>{w!=null&&(q==="ready"&&M.current?M.current.currentTime=w:$(Math.max(0,Math.min(be,w))),f==null||f())},[w,q,be,f]),b.useEffect(()=>{if(q!=="fallback"||!h)return;const x=setInterval(()=>{$(re=>{const se=re+.5;return se>=be?(N==null||N(be,be),be):(N==null||N(se,be),se)})},500);return()=>clearInterval(x)},[q,h,be,N]);const Ue=b.useMemo(()=>{if(pe.length===0||be<=0)return-1;const x=Math.min(.999,Math.max(0,he/be));return Math.floor(x*pe.length)},[pe.length,he,be]);return b.useEffect(()=>{if(q!=="fallback"||!L.current||!_.current)return;const x=_.current,re=L.current,se=re.offsetTop-x.clientHeight/2+re.clientHeight/2;x.scrollTo({top:Math.max(0,se),behavior:"smooth"})},[Ue,q]),o.jsxs("div",{className:"relative w-full h-full bg-black flex flex-col overflow-hidden",children:[q!=="fallback"&&o.jsx("video",{ref:M,src:encodeURI(le),poster:J,controls:!0,playsInline:!0,preload:"auto",className:`w-full h-full object-cover bg-black ${q==="ready"?"block":"opacity-0 pointer-events-none absolute inset-0"}`,onLoadedData:()=>{P("ready")},onCanPlay:()=>{P("ready")},onLoadedMetadata:x=>{const re=x.currentTarget.duration;re&&!isNaN(re)&&re>0&&(N==null||N(0,re))},onTimeUpdate:x=>{const re=x.currentTarget.currentTime,se=x.currentTarget.duration;isNaN(re)||N==null||N(re,isNaN(se)?be:se)},onPlay:()=>{h||c==null||c()},onPause:()=>{h&&(d==null||d())},onEnded:()=>{k==null||k()},onError:()=>{P("fallback")}},`suno-native-video-${s.id}-${K}`),q==="loading"&&o.jsxs("div",{className:"relative flex-1 w-full flex flex-col items-center justify-center bg-neutral-950 overflow-hidden",children:[o.jsx("img",{src:J,alt:s.title,className:"absolute inset-0 w-full h-full object-cover opacity-40 blur-md scale-105",referrerPolicy:"no-referrer"}),o.jsxs("div",{className:"relative z-10 flex flex-col items-center gap-2.5 px-4 text-center",children:[o.jsx(Bo,{className:"w-7 h-7 text-cyan-400 animate-spin"}),o.jsx("span",{className:"text-xs font-mono uppercase tracking-wider text-white/80",children:"Loading 9:16 Video..."})]})]}),q==="ready"&&o.jsxs("div",{className:"absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 font-bold pointer-events-none flex items-center gap-1 z-10",children:[o.jsx(Fn,{className:"w-3 h-3 text-cyan-400"}),o.jsx("span",{children:"Suno 9:16 MP4"})]}),q==="fallback"&&o.jsxs("div",{className:"flex-1 flex flex-col w-full h-full bg-neutral-950 overflow-hidden",children:[o.jsxs("div",{className:"relative flex-1 w-full overflow-hidden flex flex-col justify-between",children:[o.jsx("img",{src:J,alt:"","aria-hidden":"true",className:`absolute inset-0 w-full h-full object-cover blur-2xl opacity-45 scale-125 transition-transform duration-700 ${h?"animate-pulse":""}`,referrerPolicy:"no-referrer"}),o.jsx("div",{className:"absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/95"}),h&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"absolute top-1/4 -left-10 w-40 h-40 rounded-full bg-cyan-500/20 blur-3xl animate-pulse pointer-events-none"}),o.jsx("div",{className:"absolute bottom-1/4 -right-10 w-40 h-40 rounded-full bg-purple-500/20 blur-3xl animate-pulse pointer-events-none"})]}),o.jsxs("div",{className:"relative z-10 px-2.5 pt-2.5 flex items-center justify-between gap-1.5",children:[o.jsxs("div",{className:"px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono text-cyan-300 font-bold flex items-center gap-1",children:[o.jsx(Ql,{className:"w-3 h-3 text-cyan-400"}),o.jsx("span",{children:"9:16 Stage Video"})]}),o.jsxs("div",{className:"flex items-center gap-1",children:[o.jsx("button",{type:"button",onClick:()=>G(x=>x+1),className:"p-1 rounded-md bg-black/65 hover:bg-black/90 border border-white/15 text-white/75 hover:text-cyan-300 transition-colors",title:"Retry direct CDN MP4","aria-label":"Retry direct CDN MP4",children:o.jsx(vu,{className:"w-3 h-3"})}),o.jsxs("a",{href:Ie,target:"_blank",rel:"noopener noreferrer",className:"px-2 py-0.5 rounded-md bg-black/65 hover:bg-cyan-500 hover:text-black border border-white/15 text-[10px] font-mono text-white/85 flex items-center gap-1 transition-colors",title:"Open song page on Suno",children:[o.jsx("span",{children:"Suno"}),o.jsx(jt,{className:"w-2.5 h-2.5"})]})]})]}),o.jsxs("div",{className:"relative z-10 px-3 py-2 flex flex-col items-center gap-2 shrink-0",children:[o.jsxs("div",{className:`relative ${R?"w-20 h-20":"w-24 h-24 sm:w-28 sm:h-28"} rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl shadow-cyan-500/20 group cursor-pointer`,onClick:()=>{h?d==null||d():c==null||c()},children:[o.jsx("img",{src:J,alt:s.title,className:`w-full h-full object-cover ${h?"animate-ken-burns":""}`,referrerPolicy:"no-referrer"}),o.jsx("div",{className:"absolute inset-0 bg-black/35 group-hover:bg-black/50 transition-colors flex items-center justify-center",children:o.jsx("div",{className:"w-9 h-9 rounded-full bg-cyan-400/95 text-black flex items-center justify-center shadow-lg",children:h?o.jsx(wa,{className:"w-4 h-4 fill-current"}):o.jsx(Tt,{className:"w-4 h-4 fill-current translate-x-0.5"})})})]}),o.jsxs("div",{className:"flex items-end gap-1 h-4",children:[o.jsx("span",{className:`w-1 rounded-full bg-cyan-400 ${h?"animate-eq-1":"h-1.5 opacity-40"}`}),o.jsx("span",{className:`w-1 rounded-full bg-cyan-300 ${h?"animate-eq-2":"h-2.5 opacity-40"}`}),o.jsx("span",{className:`w-1 rounded-full bg-purple-400 ${h?"animate-eq-3":"h-1.5 opacity-40"}`}),o.jsx("span",{className:`w-1 rounded-full bg-cyan-400 ${h?"animate-eq-4":"h-3 opacity-40"}`}),o.jsx("span",{className:`w-1 rounded-full bg-cyan-300 ${h?"animate-eq-5":"h-2 opacity-40"}`})]})]}),o.jsx("div",{ref:_,className:"relative z-10 flex-1 overflow-y-auto px-3.5 pb-2.5 text-center space-y-1.5 scrollbar-none",children:pe.length>0?pe.map((x,re)=>{const se=x.startsWith("[")&&x.endsWith("]"),Ee=re===Ue&&h;return o.jsx("p",{ref:re===Ue?L:void 0,className:`leading-snug transition-all duration-300 ${se?"text-[10px] font-mono uppercase tracking-widest text-cyan-400/90 pt-1.5":Ee?"text-xs sm:text-sm font-bold text-white drop-shadow-[0_0_8px_rgba(34,211,238,0.65)] scale-[1.03]":"text-[11px] sm:text-xs text-white/65"}`,children:x},`${re}-${x.slice(0,12)}`)}):o.jsxs("div",{className:"h-full flex flex-col items-center justify-center text-white/60 text-xs",children:[o.jsx("p",{className:"font-bold text-white",children:s.title}),o.jsx("p",{className:"text-[11px] text-cyan-400 mt-0.5",children:s.artist})]})})]}),o.jsx("div",{className:"w-full h-[104px] shrink-0 border-t border-white/15 bg-black",children:o.jsx("iframe",{src:encodeURI(Me),title:`Suno Audio - ${s.title}`,className:"w-full h-full border-0 bg-neutral-950",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`suno-video-audio-dock-${s.id}-${h?"play":"idle"}`)})]})]})},jg=({currentTrack:s,playlist:h,onTrackChange:c,onOpenShare:d,onOpenLyrics:k,isDarkMode:N,isPlaying:Y,setIsPlaying:C,allPlaylists:w,onSwitchPlaylist:f,currentPlaylistType:R="youtube",disableInternalPlayback:M=!1,externalCurrentTime:_,externalDuration:L,onSeekTo:q,onVolumeChange:P,externalVolume:K,externalIsMuted:G,isFavorite:he=!1,onToggleFavorite:$,onOpenFocus:J,onTimeUpdate:le})=>{const[Ie,ae]=b.useState(0),[Me,be]=b.useState(0),[pe,Ue]=b.useState(80),[x,re]=b.useState(!1),[se,Ee]=b.useState(!1),[T,O]=b.useState(!1),[te,fe]=b.useState(!1),[de,m]=b.useState("embed"),[A,U]=b.useState(!1),[Z,ee]=b.useState(null),[ie,ce]=b.useState(!1),[ke,je]=b.useState("current"),Yt=b.useMemo(()=>ke==="youtube"&&(w!=null&&w.youtube)?w.youtube:ke==="suno"&&(w!=null&&w.suno)?w.suno:ke==="suno-unedited"&&(w!=null&&w.sunoUnedited)?w.sunoUnedited:h,[ke,w,h]),[ze,pt]=b.useState(!1),X=b.useRef(null),Le=b.useRef(null),at=b.useRef(null),Zt=b.useRef(null),Et=b.useRef(!1),wt=b.useRef(null),Ta="youtube-player-container",At=b.useRef(0),ma=b.useRef(0),va=b.useRef(T);va.current=T;const xn=b.useRef(se);xn.current=se;const Pe=b.useRef(C);Pe.current=C;const Ya=b.useRef(Y);Ya.current=Y;const kn=b.useRef(pe);kn.current=pe;const Ma=b.useRef(x);Ma.current=x;const fa=b.useRef(c);fa.current=c;const Pt=b.useRef(h);Pt.current=h,b.useEffect(()=>{K!==void 0&&(Ue(K),kn.current=K)},[K]),b.useEffect(()=>{G!==void 0&&(re(G),Ma.current=G)},[G]);const _e=!!(s!=null&&s.audioUrl||s!=null&&s.isSuno),Ct=W=>{if(isNaN(W)||W<0)return"0:00";const Q=Math.floor(W/60),H=Math.floor(W%60);return`${Q}:${H<10?"0":""}${H}`},Bt=b.useCallback(()=>{const W=Pt.current;if(!s||W.length===0)return;if(xn.current){const De=Math.floor(Math.random()*W.length);fa.current(W[De]);return}const H=(W.findIndex(De=>De.id===s.id)+1)%W.length;fa.current(W[H])},[s==null?void 0:s.id]),ft=b.useRef(Bt);ft.current=Bt,b.useCallback(()=>{const W=Pt.current;if(!s||W.length===0)return;if(!_e&&At.current>4&&X.current&&typeof X.current.seekTo=="function")try{X.current.seekTo(0,!0),At.current=0,ae(0);return}catch{}const H=(W.findIndex(De=>De.id===s.id)-1+W.length)%W.length;fa.current(W[H])},[s==null?void 0:s.id,_e]),b.useEffect(()=>{if(ee(null),!!s&&(M||_e)){if(X.current){try{typeof X.current.pauseVideo=="function"&&X.current.pauseVideo(),typeof X.current.destroy=="function"&&X.current.destroy()}catch{}X.current=null,Et.current=!1}_e&&!M&&(ae(0),At.current=0,be(s.durationSeconds||180))}},[s==null?void 0:s.id,_e,M]),b.useEffect(()=>{var W;if(!window.YT&&!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){const H=document.createElement("script");H.src="https://www.youtube.com/iframe_api";const De=document.getElementsByTagName("script")[0];(W=De==null?void 0:De.parentNode)==null||W.insertBefore(H,De)}},[]),b.useEffect(()=>{if(!s||_e||M)return;if(X.current&&Et.current){if(typeof X.current.loadVideoById=="function")try{Ya.current?X.current.loadVideoById(s.id):typeof X.current.cueVideoById=="function"?X.current.cueVideoById(s.id):X.current.loadVideoById(s.id)}catch(De){console.warn("Error loading video by ID:",De)}return}wt.current=s.id,at.current&&(clearTimeout(at.current),at.current=null);let W=0;const Q=50,H=()=>{const De=Zt.current||document.getElementById(Ta);if(!De){W++<Q&&(at.current=setTimeout(H,100));return}if(!window.YT||!window.YT.Player){W++<Q&&(at.current=setTimeout(H,100));return}if(!X.current)try{De.innerHTML="";const Ht=document.createElement("div");Ht.style.width="100%",Ht.style.height="100%",De.appendChild(Ht);const p=typeof window<"u"&&window.location.origin&&window.location.origin!=="null"?window.location.origin:void 0;X.current=new window.YT.Player(Ht,{height:"100%",width:"100%",videoId:s.id,playerVars:{autoplay:Y?1:0,controls:1,modestbranding:1,rel:0,enablejsapi:1,...p?{origin:p}:{}},events:{onReady:z=>{var F,ye,Ke;if(Et.current=!0,typeof((F=z.target)==null?void 0:F.setVolume)=="function")try{z.target.setVolume(pe)}catch{}if(wt.current&&wt.current!==s.id){const ea=wt.current;if(wt.current=null,typeof((ye=z.target)==null?void 0:ye.loadVideoById)=="function")try{z.target.loadVideoById(ea),setTimeout(()=>{Pe.current(!0)},0)}catch{}}else if(Ya.current&&typeof((Ke=z.target)==null?void 0:Ke.playVideo)=="function")try{z.target.playVideo()}catch{}},onStateChange:z=>{if(z.data===1){if(setTimeout(()=>{Pe.current(!0)},0),X.current&&typeof X.current.getDuration=="function")try{const F=X.current.getDuration();F&&F>0&&(ma.current=F,be(F))}catch{}}else if(z.data===2)setTimeout(()=>{Pe.current(!1)},0);else if(z.data===0)if(va.current){if(X.current&&typeof X.current.seekTo=="function")try{X.current.seekTo(0)}catch{}if(X.current&&typeof X.current.playVideo=="function")try{X.current.playVideo()}catch{}}else setTimeout(()=>{ft.current()},0)},onError:z=>{console.warn("YouTube Player event notice:",z)}}})}catch(Ht){console.warn("Error instantiating YT.Player:",Ht)}};return H(),()=>{at.current&&(clearTimeout(at.current),at.current=null)}},[s==null?void 0:s.id,_e,M]),b.useEffect(()=>{if(M){if(X.current&&typeof X.current.pauseVideo=="function")try{X.current.pauseVideo()}catch{}return}if(!_e&&!(!Et.current||!X.current))try{const W=typeof X.current.getPlayerState=="function"?X.current.getPlayerState():-1;Y&&W!==1&&typeof X.current.playVideo=="function"?X.current.playVideo():!Y&&W===1&&typeof X.current.pauseVideo=="function"&&X.current.pauseVideo()}catch(W){console.warn("Error syncing playback state:",W)}},[Y,_e,M]),b.useEffect(()=>{if(M||!Y||_e){clearInterval(Le.current);return}return Le.current=setInterval(()=>{if(X.current&&typeof X.current.getCurrentTime=="function")try{const W=X.current.getCurrentTime();let Q=ma.current;if(typeof X.current.getDuration=="function"){const H=X.current.getDuration();H&&H>0&&(Q=H,ma.current=H,be(H))}W!==void 0&&!isNaN(W)&&(At.current=W,ae(W),le==null||le(W,Q))}catch{}},500),()=>clearInterval(Le.current)},[Y,_e,s==null?void 0:s.id,M]),b.useEffect(()=>()=>{if(clearInterval(Le.current),X.current&&typeof X.current.destroy=="function")try{X.current.destroy()}catch{}X.current=null,Et.current=!1},[]);const it=b.useCallback(()=>{if(h.length===0)return;if(!s){c(h[0]);return}const W=h.findIndex(H=>H.id===s.id),Q=W===-1||W>=h.length-1?0:W+1;c(h[Q])},[s,h,c]),tt=b.useCallback(()=>{if(h.length===0)return;if(!s){c(h[h.length-1]);return}const W=h.findIndex(H=>H.id===s.id),Q=W<=0?h.length-1:W-1;c(h[Q])},[s,h,c]),He=b.useCallback(()=>{if(!s&&h.length>0){c(h[0]);return}if(M||_e){C(!Y);return}if(!X.current||!Et.current){C(!Y);return}try{Y?(typeof X.current.pauseVideo=="function"&&X.current.pauseVideo(),C(!1)):(typeof X.current.playVideo=="function"&&X.current.playVideo(),C(!0))}catch(W){console.warn("Error toggling playback:",W),C(!Y)}},[s,h,_e,Y,C,c,M]),Uo=W=>{const Q=parseFloat(W.target.value);if(At.current=Q,ae(Q),M){q==null||q(Q);return}if(!_e&&X.current&&typeof X.current.seekTo=="function")try{X.current.seekTo(Q,!0)}catch(H){console.warn("Error seeking:",H)}},zo=W=>{const Q=parseInt(W.target.value,10);Ue(Q);const H=Q===0?!0:x;if(Q===0&&!x?re(!0):Q>0&&x&&re(!1),P==null||P(Q,H),!(M||_e)&&X.current&&typeof X.current.setVolume=="function")try{X.current.setVolume(Q),Q===0?typeof X.current.mute=="function"&&X.current.mute():x&&typeof X.current.unMute=="function"&&X.current.unMute()}catch(De){console.warn("Error setting volume:",De)}},In=()=>{const W=!x;if(re(W),P==null||P(pe,W),!(M||_e)&&X.current)try{W?typeof X.current.mute=="function"&&X.current.mute():(typeof X.current.unMute=="function"&&X.current.unMute(),typeof X.current.setVolume=="function"&&X.current.setVolume(pe||50))}catch(Q){console.warn("Error toggling mute:",Q)}},xa=b.useRef(He);xa.current=He;const ka=b.useRef(it);ka.current=it;const Xe=b.useRef(tt);if(Xe.current=tt,b.useEffect(()=>{const W=Q=>{if(Q.altKey||Q.ctrlKey||Q.metaKey)return;const H=Q.target;if(H){const De=H.tagName?H.tagName.toUpperCase():"",Ht=H.isContentEditable,p=De==="INPUT",z=p?H.type.toLowerCase():"";if(De==="TEXTAREA"||De==="SELECT"||Ht||p&&!["range","button","checkbox","radio"].includes(z)||p&&z==="range"&&(Q.key==="ArrowLeft"||Q.key==="ArrowRight"||Q.key==="ArrowUp"||Q.key==="ArrowDown"||Q.code==="ArrowLeft"||Q.code==="ArrowRight"||Q.code==="ArrowUp"||Q.code==="ArrowDown"))return}if(Q.key===" "||Q.code==="Space"||Q.key==="Spacebar"){Q.preventDefault(),xa.current();return}if(Q.key==="ArrowLeft"||Q.code==="ArrowLeft"||Q.key==="Left"||Q.key==="ArrowUp"||Q.code==="ArrowUp"||Q.key==="Up"){Q.preventDefault(),Xe.current();return}if(Q.key==="ArrowRight"||Q.code==="ArrowRight"||Q.key==="Right"||Q.key==="ArrowDown"||Q.code==="ArrowDown"||Q.key==="Down"){Q.preventDefault(),ka.current();return}};return window.addEventListener("keydown",W),()=>{window.removeEventListener("keydown",W)}},[]),!s)return null;const rt=M&&_!==void 0?_:Ie,Ut=M&&L&&L>0?L:Me||s.durationSeconds||180,Ia=Ut>0?Math.min(100,Math.max(0,rt/Ut*100)):0,ut=s.embedUrl||`https://suno.com/embed/${s.id}`,ya=`${ut}${Y?(ut.includes("?")?"&":"?")+"autoplay=1":""}`,Ea=s.videoUrl||`https://cdn1.suno.ai/${s.id}.mp4`,Ca=s.sunoUrl||`https://suno.com/song/${s.id}`,Gn=async()=>{if(!_e||A)return;U(!0),ee(null);const W=await xu({id:s.id,title:s.title,videoUrl:Ea,sunoUrl:Ca});U(!1),W.status!=="downloaded"&&ee(W.sunoUrl)},Kn=M?null:o.jsxs("div",{className:"w-full h-full relative bg-black flex items-center justify-center overflow-hidden rounded-2xl",children:[_e&&te?de==="embed"?o.jsx("iframe",{src:encodeURI(ya),title:`Suno Embed - ${s.title}`,className:"w-full h-full border-0 bg-neutral-950",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`modal-suno-embed-${s.id}-${Y?"play":"idle"}`):o.jsx(ku,{track:s,isPlaying:Y,onPlay:()=>C(!0),onPause:()=>C(!1),onEnded:()=>{va.current||setTimeout(()=>{ft.current()},0)},onTimeUpdate:(W,Q)=>{At.current=W,ae(W),Q>0&&(ma.current=Q,be(Q)),le==null||le(W,Q)},volume:pe,isMuted:x}):null,o.jsx("div",{ref:Zt,id:Ta,className:`w-full h-full min-h-[220px] ${_e?"hidden":""}`})]});return o.jsxs(o.Fragment,{children:[!M&&o.jsx("div",{className:`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md transition-all duration-300 ${te?"opacity-100 pointer-events-auto visible":"opacity-0 pointer-events-none invisible"}`,onClick:()=>fe(!1),children:o.jsxs("div",{className:`relative w-full ${_e?"max-w-sm sm:max-w-[400px] aspect-[9/16] max-h-[90vh]":"max-w-3xl aspect-video"} bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col transition-all duration-300`,onClick:W=>W.stopPropagation(),children:[o.jsxs("div",{className:"p-3 bg-neutral-950/90 border-b border-white/10 flex items-center justify-between gap-2 text-xs",children:[o.jsx("span",{className:"font-bold text-white truncate flex-1",children:s.title}),_e&&o.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[o.jsxs("div",{className:"flex items-center p-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold",children:[o.jsxs("button",{type:"button",onClick:()=>m("embed"),className:`px-2 py-1 rounded-md flex items-center gap-1 ${de==="embed"?"bg-cyan-500 text-black":"text-white/70 hover:text-white"}`,children:[o.jsx(wu,{className:"w-3 h-3"}),o.jsx("span",{children:"Embed"})]}),o.jsxs("button",{type:"button",onClick:()=>m("video"),className:`px-2 py-1 rounded-md flex items-center gap-1 ${de==="video"?"bg-cyan-500 text-black":"text-white/70 hover:text-white"}`,children:[o.jsx(Ql,{className:"w-3 h-3"}),o.jsx("span",{children:"Video"})]})]}),o.jsxs("button",{type:"button",onClick:Gn,disabled:A,className:"px-2 py-1 rounded-md bg-white/10 hover:bg-cyan-500 hover:text-black text-cyan-300 font-bold flex items-center gap-1 disabled:opacity-60",title:"Download MP4",children:[A?o.jsx(Bo,{className:"w-3 h-3 animate-spin"}):o.jsx(Gl,{className:"w-3 h-3"}),o.jsx("span",{children:"MP4"})]})]}),o.jsx("button",{onClick:()=>fe(!1),className:"px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white/80 hover:text-white text-xs font-semibold transition-colors shrink-0",children:"Close"})]}),o.jsx("div",{className:"flex-1 w-full h-full relative",children:Kn})]})}),o.jsxs("div",{id:"persistent-audio-player",className:`fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl shadow-2xl transition-all duration-300 ${N?"bg-black/95 border-white/10 text-white":"bg-white/95 border-neutral-200 text-neutral-900"}`,children:[Z&&_e&&o.jsxs("div",{className:"border-b border-cyan-500/30 bg-neutral-950/95 px-4 py-2 text-xs text-white flex flex-wrap items-center justify-between gap-2",children:[o.jsx("span",{className:"text-white/80",children:"Suno protects direct MP4 CDN downloads unless signed in on Suno."}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("a",{href:Z,target:"_blank",rel:"noopener noreferrer",className:"px-2.5 py-1 rounded-md bg-cyan-500 text-black font-bold inline-flex items-center gap-1 hover:bg-cyan-400",children:[o.jsx("span",{children:"Open on Suno to Download MP4"}),o.jsx(jt,{className:"w-3 h-3"})]}),o.jsx("button",{type:"button",onClick:()=>ee(null),className:"text-white/60 hover:text-white px-2 py-1",children:"Dismiss"})]})]}),!M&&_e&&!te&&Y&&o.jsx("div",{className:"border-b border-white/10 bg-neutral-950",children:o.jsx("div",{className:"max-w-7xl mx-auto px-2 sm:px-6 pt-2 pb-1",children:o.jsx("div",{className:"w-full h-[108px] rounded-xl overflow-hidden border border-white/10 bg-black",children:o.jsx("iframe",{src:encodeURI(ya),title:`Suno Player - ${s.title}`,className:"w-full h-full border-0",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`mobile-suno-embed-${s.id}-play`)})})}),o.jsxs("div",{className:"relative w-full h-1.5 group cursor-pointer bg-white/10",children:[o.jsx("div",{className:"h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all pointer-events-none relative",style:{width:`${Ia}%`},children:o.jsx("div",{className:"absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-lg shadow-cyan-500/50 scale-0 group-hover:scale-100 transition-transform"})}),o.jsx("input",{id:"audio-progress-bar",type:"range",min:"0",max:Ut,step:"0.1",value:rt,onChange:Uo,className:"absolute inset-0 w-full h-full opacity-0 cursor-pointer","aria-label":"Seek track"})]}),o.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-8 py-3",children:o.jsxs("div",{className:"flex items-center justify-between gap-4 sm:gap-8",children:[o.jsxs("div",{className:"flex items-center gap-3.5 min-w-0 max-w-[40%] sm:max-w-[28%]",children:[o.jsxs("div",{className:"relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden shrink-0 border border-white/10 shadow-md bg-black",children:[o.jsx("img",{src:s.thumbnail,alt:s.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),Y&&o.jsx("div",{className:"absolute inset-0 bg-black/50 flex items-center justify-center",children:o.jsxs("div",{className:"flex items-end gap-0.5 h-3",children:[o.jsx("span",{className:"w-0.5 bg-cyan-400 animate-eq-1"}),o.jsx("span",{className:"w-0.5 bg-cyan-300 animate-eq-2"}),o.jsx("span",{className:"w-0.5 bg-purple-400 animate-eq-3"})]})})]}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("h4",{className:"text-xs sm:text-sm font-bold truncate leading-tight hover:text-cyan-400 transition-colors",children:s.title}),o.jsxs("p",{className:`text-[11px] sm:text-xs truncate ${N?"text-white/50":"text-neutral-500"}`,children:[s.artist," • ",o.jsxs("span",{className:"font-mono text-cyan-400",children:["#",s.index.toString().padStart(2,"0")]})]})]})]}),o.jsxs("div",{className:"flex flex-col items-center justify-center gap-1.5 flex-1 max-w-md",children:[o.jsxs("div",{className:"flex items-center gap-4 sm:gap-6",children:[o.jsx("button",{id:"player-shuffle-btn",onClick:()=>Ee(!se),className:`p-1.5 rounded-full transition-colors hidden sm:block ${se?"text-cyan-400 font-bold":N?"text-white/40 hover:text-white":"text-neutral-400 hover:text-black"}`,title:se?"Shuffle Active":"Enable Shuffle","aria-label":"Shuffle",children:o.jsx(Xl,{className:"w-4 h-4"})}),o.jsx("button",{id:"player-prev-btn",onClick:tt,className:`p-1.5 rounded-full transition-colors opacity-70 hover:opacity-100 ${N?"text-white hover:text-cyan-400":"text-neutral-700 hover:text-black"}`,title:"Previous Track (←)","aria-label":"Previous Track",children:o.jsx(Hm,{className:"w-5 h-5 fill-current"})}),o.jsx("button",{id:"player-play-pause-btn",onClick:He,className:"w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-black hover:bg-cyan-300 flex items-center justify-center font-bold text-xl shadow-xl hover:scale-105 active:scale-95 transition-all",title:Y?"Pause (Space)":"Play (Space)","aria-label":Y?"Pause":"Play",children:Y?o.jsx(wa,{className:"w-5 h-5 fill-current"}):o.jsx(Tt,{className:"w-5 h-5 fill-current translate-x-0.5"})}),o.jsx("button",{id:"player-next-btn",onClick:it,className:`p-1.5 rounded-full transition-colors opacity-70 hover:opacity-100 ${N?"text-white hover:text-cyan-400":"text-neutral-700 hover:text-black"}`,title:"Next Track (→)","aria-label":"Next Track",children:o.jsx(Wm,{className:"w-5 h-5 fill-current"})}),o.jsx("button",{id:"player-repeat-btn",onClick:()=>O(!T),className:`p-1.5 rounded-full transition-colors hidden sm:block ${T?"text-cyan-400 font-bold":N?"text-white/40 hover:text-white":"text-neutral-400 hover:text-black"}`,title:T?"Repeat Active":"Enable Repeat","aria-label":"Repeat",children:o.jsx(eg,{className:"w-4 h-4"})})]}),o.jsxs("div",{className:"flex items-center gap-2 text-[10px] sm:text-xs font-mono font-bold",children:[o.jsx("span",{className:"text-cyan-400",children:Ct(rt)}),o.jsx("span",{className:"text-white/30",children:"/"}),o.jsx("span",{className:N?"text-white/40":"text-neutral-400",children:Ct(Ut)}),o.jsxs("span",{className:"hidden lg:inline-flex items-center gap-1 text-[10px] text-white/40 font-normal ml-2",children:[o.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"Space"}),o.jsx("span",{children:"Play"}),o.jsx("span",{className:"text-white/20",children:"•"}),o.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"←"}),o.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"→"}),o.jsx("span",{children:"Tracks"})]})]})]}),o.jsxs("div",{className:"flex items-center gap-2 sm:gap-4",children:[o.jsxs("div",{className:"hidden md:flex items-center gap-2.5 w-36 lg:w-48",children:[o.jsx("span",{className:`text-[10px] font-bold tracking-wider ${N?"text-white/40":"text-neutral-400"}`,children:"VOL"}),o.jsx("button",{onClick:In,className:`p-1 rounded-md transition-colors ${N?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,"aria-label":x?"Unmute":"Mute",children:x||pe===0?o.jsx(Gm,{className:"w-3.5 h-3.5 text-cyan-400"}):o.jsx(Fm,{className:"w-3.5 h-3.5"})}),o.jsx("div",{className:"flex-1 flex items-center",children:o.jsx("input",{id:"player-volume-slider",type:"range",min:"0",max:"100",value:x?0:pe,onChange:zo,className:"w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-cyan-400","aria-label":"Volume slider"})})]}),o.jsxs("button",{id:"player-queue-modal-btn",onClick:()=>ce(!ie),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${ie?"bg-cyan-500 border-cyan-400 text-black font-bold shadow-lg shadow-cyan-500/25":N?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"Playlist Queue & Up Next","aria-label":"Toggle Playlist Queue",children:[o.jsx(Nm,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{className:"hidden sm:inline text-[11px] uppercase tracking-wider",children:"Queue"}),o.jsx("span",{className:"text-[10px] px-1.5 py-0.2 rounded-full bg-cyan-400/20 text-cyan-300 font-mono",children:Yt.length})]}),!M&&o.jsxs("button",{id:"player-video-modal-btn",onClick:()=>fe(!te),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${te?"bg-cyan-500 border-cyan-400 text-black font-bold":N?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"Open Video View","aria-label":"Toggle Video Mode",children:[o.jsx(Ei,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"Video"})]}),k&&o.jsxs("button",{id:"player-lyrics-btn",onClick:()=>k(s),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${N?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"View Full Lyrics","aria-label":"View Full Song Lyrics",children:[o.jsx(ca,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"Lyrics"})]}),_e&&o.jsxs("button",{id:"player-download-mp4-btn",type:"button",onClick:Gn,disabled:A,className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all disabled:opacity-60 ${N?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-black hover:bg-neutral-200"}`,title:"Download Suno MP4","aria-label":"Download MP4",children:[A?o.jsx(Bo,{className:"w-3.5 h-3.5 text-cyan-400 animate-spin"}):o.jsx(Gl,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"MP4"})]}),$&&o.jsx("button",{id:"player-favorite-btn",type:"button",onClick:$,className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center justify-center transition-all ${he?"bg-rose-500/15 border-rose-400/50 text-rose-500":N?"bg-white/5 border-white/10 text-white/75 hover:text-rose-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-rose-600 hover:bg-neutral-200"}`,title:he?"Remove from Favorites":"Add to Favorites","aria-label":he?"Remove from Favorites":"Add to Favorites",children:o.jsx(Jt,{className:`w-3.5 h-3.5 ${he?"fill-current":""}`})}),J&&o.jsxs("button",{id:"player-focus-view-btn",type:"button",onClick:J,className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${N?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-black hover:bg-neutral-200"}`,title:"Open Fullscreen Focus View","aria-label":"Open Fullscreen Focus View",children:[o.jsx(Wl,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{className:"hidden xl:inline text-[11px] uppercase tracking-wider",children:"Focus"})]}),o.jsxs("button",{id:"player-share-current-btn",onClick:()=>d(s),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${N?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-black hover:bg-neutral-200"}`,title:"Share Song","aria-label":"Share current song",children:[o.jsx(Nt,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{className:"hidden sm:inline text-[11px] uppercase tracking-wider",children:"Share"})]})]})]})})]}),ie&&o.jsxs("div",{id:"player-queue-drawer",className:`fixed bottom-24 sm:bottom-28 right-2 sm:right-6 w-[calc(100vw-16px)] sm:w-96 md:w-[420px] max-h-[70vh] z-50 rounded-2xl border shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden transition-all ${N?"bg-neutral-950/95 border-white/15 text-white shadow-cyan-950/40":"bg-white/95 border-neutral-200 text-neutral-900 shadow-xl"}`,children:[o.jsxs("div",{className:"p-3.5 sm:p-4 border-b border-white/10 flex items-center justify-between",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(Nm,{className:"w-4 h-4 text-cyan-400"}),o.jsx("h3",{className:"font-bold text-sm tracking-wide",children:"Playlist Queue"}),o.jsxs("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold",children:[Yt.length," Songs"]})]}),o.jsx("button",{onClick:()=>ce(!1),className:`p-1.5 rounded-full hover:bg-white/10 transition-colors ${N?"text-white/60 hover:text-white":"text-neutral-500 hover:text-neutral-900"}`,"aria-label":"Close Queue",children:o.jsx(ha,{className:"w-4 h-4"})})]}),o.jsxs("div",{className:"p-2 border-b border-white/10 flex flex-wrap items-center gap-1.5 bg-black/20 text-xs",children:[o.jsxs("button",{onClick:()=>je("current"),className:`flex-1 min-w-[80px] py-1.5 px-2 rounded-lg font-semibold text-center transition-all ${ke==="current"?"bg-cyan-500 text-black font-bold shadow-sm":N?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:["Current (",h.length,")"]}),(w==null?void 0:w.youtube)&&o.jsxs("button",{onClick:()=>{je("youtube"),f&&f("youtube")},className:`flex-1 min-w-[85px] py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${ke==="youtube"?"bg-cyan-500 text-black font-bold shadow-sm":N?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[o.jsx(Mi,{className:"w-3 h-3 text-red-500"}),o.jsxs("span",{children:["YT (",w.youtube.length,")"]})]}),(w==null?void 0:w.suno)&&o.jsxs("button",{onClick:()=>{je("suno"),f&&f("suno")},className:`flex-1 min-w-[85px] py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${ke==="suno"?"bg-cyan-500 text-black font-bold shadow-sm":N?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[o.jsx(Fn,{className:"w-3 h-3 text-cyan-400"}),o.jsxs("span",{children:["Hits (",w.suno.length,")"]})]}),(w==null?void 0:w.sunoUnedited)&&o.jsxs("button",{onClick:()=>{je("suno-unedited"),f&&f("suno-unedited")},className:`flex-1 min-w-[95px] py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${ke==="suno-unedited"?"bg-cyan-500 text-black font-bold shadow-sm":N?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[o.jsx(Om,{className:"w-3 h-3 text-cyan-400"}),o.jsxs("span",{children:["Unedited (",w.sunoUnedited.length,")"]})]})]}),o.jsx("div",{className:"flex-1 overflow-y-auto p-2 space-y-1 max-h-[50vh] divide-y divide-white/5",children:Yt.map((W,Q)=>{const H=(s==null?void 0:s.id)===W.id;return o.jsxs("div",{onClick:()=>{c(W),C(!0)},className:`p-2 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-all ${H?N?"bg-cyan-500/20 border border-cyan-400/40 text-white shadow-sm":"bg-cyan-50 border border-cyan-300 text-cyan-950 font-medium":N?"hover:bg-white/5 text-white/80 hover:text-white":"hover:bg-neutral-100 text-neutral-800"}`,children:[o.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[o.jsx("span",{className:"font-mono text-[10px] opacity-40 w-4 text-center shrink-0",children:H?o.jsx("span",{className:"text-cyan-400 font-bold",children:"▶"}):(W.index||Q+1).toString().padStart(2,"0")}),o.jsx("div",{className:"w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-neutral-900",children:o.jsx("img",{src:W.thumbnail,alt:W.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"})}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("p",{className:"text-xs font-bold truncate leading-tight",children:W.title}),o.jsx("p",{className:`text-[10px] truncate ${N?"text-white/50":"text-neutral-500"}`,children:W.artist})]})]}),o.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[H&&Y&&o.jsxs("div",{className:"flex items-end gap-0.5 h-2.5",children:[o.jsx("span",{className:"w-0.5 bg-cyan-400 animate-eq-1"}),o.jsx("span",{className:"w-0.5 bg-cyan-300 animate-eq-2"}),o.jsx("span",{className:"w-0.5 bg-purple-400 animate-eq-3"})]}),o.jsx("span",{className:"font-mono text-[10px] opacity-60",children:W.duration})]})]},`${W.id}-${Q}`)})})]})]})},Ng=["youtube","suno","suno-unedited"],Ag=["youtube","suno","suno-unedited","socials","favorites","recent"];function $m(s,h,c){if(typeof window>"u")return`?track=${encodeURIComponent(s)}&source=${encodeURIComponent(h)}`;const d=new URL(window.location.href);return d.searchParams.set("track",s),d.searchParams.set("source",h),d.searchParams.delete("tab"),d.searchParams.delete("t"),d.toString()}function Sg(s){if(typeof window>"u")return`?tab=${encodeURIComponent(s)}`;const h=new URL(window.location.href);return h.searchParams.delete("track"),h.searchParams.delete("source"),h.searchParams.delete("t"),h.searchParams.set("tab",s),h.toString()}function Tg(){if(typeof window>"u")return{trackId:null,source:null,tab:null,startSeconds:null};const s=new URLSearchParams(window.location.search),h=s.get("track"),c=s.get("source"),d=s.get("tab"),k=s.get("t"),N=c&&Ng.includes(c)?c:null,Y=d&&Ag.includes(d)?d:null,C=k?parseInt(k,10):NaN,w=Number.isFinite(C)&&C>=0?C:null;return{trackId:h,source:N,tab:Y,startSeconds:w}}function Yg(s,h){var c;if(!(typeof window>"u"||!((c=window.history)!=null&&c.replaceState)))try{const d=new URL(window.location.href);d.searchParams.set("track",s),d.searchParams.set("source",h),d.searchParams.delete("tab"),window.history.replaceState({},"",d.toString())}catch{}}async function Ti(s){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(s),!0}catch{}try{const h=document.createElement("textarea");h.value=s,h.style.position="fixed",h.style.opacity="0",document.body.appendChild(h),h.focus(),h.select();const c=document.execCommand("copy");return h.remove(),c}catch{return!1}}const Mg=({track:s,isOpen:h,onClose:c,isDarkMode:d})=>{const[k,N]=b.useState(!1),[Y,C]=b.useState(!1);if(!h||!s)return null;const w=Ze(s),f=$m(s.id,w),R=s.youtubeUrl||f,M=`Check out "${s.title}" by DomInNATEly!`,_=async()=>{await Ti(R)&&(N(!0),setTimeout(()=>N(!1),2500))},L=async()=>{await Ti(f)&&(C(!0),setTimeout(()=>C(!1),2500))},q=async()=>{if(navigator.share)try{await navigator.share({title:`${s.title} - DomInNATEly`,text:M,url:R})}catch{}},P=encodeURIComponent(R),K=encodeURIComponent(`${M} ${R}`),G=encodeURIComponent(`${s.title} - DomInNATEly`),he=[{name:"X (Twitter)",url:`https://twitter.com/intent/tweet?text=${K}`,color:"bg-black text-white hover:bg-neutral-800 border-neutral-700",icon:o.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:o.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})})},{name:"Facebook",url:`https://www.facebook.com/sharer/sharer.php?u=${P}`,color:"bg-[#1877F2] text-white hover:bg-[#166fe5] border-transparent",icon:o.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:o.jsx("path",{d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"})})},{name:"WhatsApp",url:`https://api.whatsapp.com/send?text=${K}`,color:"bg-[#25D366] text-white hover:bg-[#20ba59] border-transparent",icon:o.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:o.jsx("path",{d:"M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"})})},{name:"Reddit",url:`https://reddit.com/submit?url=${P}&title=${G}`,color:"bg-[#FF4500] text-white hover:bg-[#e03d00] border-transparent",icon:o.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:o.jsx("path",{d:"M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.56 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.688-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"})})},{name:"Telegram",url:`https://t.me/share/url?url=${P}&text=${K}`,color:"bg-[#229ED9] text-white hover:bg-[#1f8ec4] border-transparent",icon:o.jsx(og,{className:"w-4 h-4 fill-current"})}];return o.jsx("div",{id:"share-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity",onClick:c,children:o.jsxs("div",{id:"share-modal-container",className:`w-full max-w-md rounded-2xl border shadow-2xl p-6 relative transition-all ${d?"bg-[#0a0a0a] border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:$=>$.stopPropagation(),children:[o.jsx("button",{id:"close-share-modal",onClick:c,className:`absolute top-4 right-4 p-1.5 rounded-full transition-colors ${d?"text-white/40 hover:text-white hover:bg-white/10":"text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"}`,"aria-label":"Close modal",children:o.jsx(ha,{className:"w-5 h-5"})}),o.jsxs("div",{className:"flex items-start gap-3.5 mb-5",children:[o.jsx("div",{className:"relative w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-black shadow-md",children:o.jsx("img",{src:s.thumbnail,alt:s.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"})}),o.jsxs("div",{className:"min-w-0 flex-1 pr-6",children:[o.jsxs("div",{className:"flex items-center gap-1.5 text-xs text-cyan-400 font-bold uppercase tracking-wider mb-0.5",children:[o.jsx(Nt,{className:"w-3.5 h-3.5"}),"Share Track"]}),o.jsx("h3",{className:"font-bold text-base leading-snug truncate",children:s.title}),o.jsxs("p",{className:`text-xs ${d?"text-white/50":"text-neutral-500"}`,children:["by ",o.jsx("span",{className:"font-medium text-cyan-400",children:s.artist})," • ",s.duration]})]})]}),o.jsxs("div",{className:"mb-4",children:[o.jsxs("label",{className:`flex items-center gap-1.5 text-xs font-semibold mb-1.5 ${d?"text-white/70":"text-neutral-700"}`,children:[o.jsx(Dm,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{children:"Direct Gallery Link (opens this song)"})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{id:"share-direct-link-input",type:"text",readOnly:!0,value:f,className:`flex-1 text-xs px-3 py-2.5 rounded-xl border font-mono truncate focus:outline-hidden ${d?"bg-black/60 border-white/10 text-cyan-300":"bg-neutral-50 border-neutral-300 text-neutral-800"}`}),o.jsx("button",{id:"copy-direct-link-btn",onClick:L,className:`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 ${Y?"bg-emerald-500 text-black":"bg-cyan-500 hover:bg-cyan-400 text-black shadow-md shadow-cyan-500/20"}`,children:Y?o.jsxs(o.Fragment,{children:[o.jsx(Ln,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Copied"})]}):o.jsxs(o.Fragment,{children:[o.jsx(Hn,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Copy"})]})})]})]}),o.jsxs("div",{className:"mb-5",children:[o.jsx("label",{className:`block text-xs font-semibold mb-1.5 ${d?"text-white/50":"text-neutral-600"}`,children:s.isSuno?"Suno Song Link":"YouTube Link"}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{id:"share-link-input",type:"text",readOnly:!0,value:R,className:`flex-1 text-xs px-3 py-2.5 rounded-xl border font-mono truncate focus:outline-hidden ${d?"bg-black/60 border-white/10 text-white/80":"bg-neutral-50 border-neutral-300 text-neutral-800"}`}),o.jsx("button",{id:"copy-track-link-btn",onClick:_,className:`px-3.5 py-2.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all shrink-0 ${k?"bg-emerald-500 border-emerald-400 text-black":d?"bg-white/5 hover:bg-white/10 border-white/10 text-white":"bg-neutral-100 hover:bg-neutral-200 border-neutral-300 text-neutral-800"}`,children:k?o.jsxs(o.Fragment,{children:[o.jsx(Ln,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Copied"})]}):o.jsxs(o.Fragment,{children:[o.jsx(Hn,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Copy"})]})})]})]}),o.jsxs("div",{children:[o.jsx("label",{className:`block text-xs font-bold uppercase tracking-wider mb-2.5 ${d?"text-white/50":"text-neutral-600"}`,children:"Share on Social Networks"}),o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2.5",children:[he.map($=>o.jsxs("a",{href:$.url,target:"_blank",rel:"noopener noreferrer",className:`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border shadow-xs transition-transform active:scale-95 ${$.color}`,children:[$.icon,o.jsx("span",{children:$.name})]},$.name)),o.jsxs("a",{href:s.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#FF0000] text-white hover:bg-[#d90000] shadow-xs active:scale-95 transition-transform",children:[o.jsx(Jl,{className:"w-4 h-4 fill-current"}),o.jsx("span",{children:"YouTube"})]})]})]}),typeof navigator<"u"&&"share"in navigator&&o.jsx("div",{className:"mt-4 pt-4 border-t border-white/10",children:o.jsxs("button",{id:"native-device-share-btn",onClick:q,className:`w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border transition-all ${d?"bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-cyan-400":"bg-neutral-100 border-neutral-300 text-neutral-800 hover:bg-neutral-200"}`,children:[o.jsx(Nt,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{children:"Open Device Share Sheet"})]})})]})})},Zl=({lyrics:s,title:h,artist:c,isDarkMode:d,maxHeight:k="max-h-[360px]",compact:N=!1})=>{const[Y,C]=b.useState(!1),w=()=>{s&&(navigator.clipboard.writeText(s),C(!0),setTimeout(()=>C(!1),2e3))};if(!s||s.trim()==="")return o.jsxs("div",{className:"py-10 text-center text-xs opacity-60 flex flex-col items-center justify-center gap-2",children:[o.jsx(ca,{className:"w-6 h-6 opacity-40 text-cyan-400"}),o.jsx("p",{children:"No written lyrics available for this track."})]});const f=s.split(`
`);return o.jsxs("div",{className:"w-full flex flex-col",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(ca,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{className:"text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono",children:"Full Song Lyrics"})]}),o.jsx("button",{onClick:w,className:`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 transition-all ${Y?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":d?"bg-white/5 hover:bg-white/10 text-white/80 border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-300"}`,title:"Copy lyrics to clipboard","aria-label":"Copy lyrics",children:Y?o.jsxs(o.Fragment,{children:[o.jsx(Ln,{className:"w-3 h-3 text-emerald-400"}),o.jsx("span",{children:"Copied!"})]}):o.jsxs(o.Fragment,{children:[o.jsx(Hn,{className:"w-3 h-3 opacity-70"}),o.jsx("span",{children:"Copy"})]})})]}),o.jsx("div",{className:`overflow-y-auto pr-2 space-y-2 ${k} custom-scrollbar font-mono ${N?"text-[11px] leading-relaxed":"text-xs sm:text-sm leading-relaxed"}`,children:f.map((R,M)=>{const _=R.trim();if(!_)return o.jsx("div",{className:"h-2"},M);if(_.startsWith("**[")||_.startsWith("[")||_.endsWith("]**")||_.endsWith("]")){const q=_.replace(/\*\*/g,"");return o.jsx("div",{className:"pt-2 pb-0.5 text-cyan-400 font-bold uppercase tracking-wider text-[11px] sm:text-xs",children:o.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 inline-block",children:q})},M)}return o.jsx("p",{className:`${d?"text-white/80":"text-neutral-800"} hover:text-cyan-300 transition-colors select-text`,children:_},M)})})]})},Eg=({track:s,isOpen:h,onClose:c,isPlaying:d,isCurrentTrack:k,onPlay:N,onOpenShare:Y,isDarkMode:C})=>!h||!s?null:o.jsx("div",{id:"track-detail-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md",onClick:c,children:o.jsxs("div",{id:"track-detail-container",className:`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden transition-all relative ${C?"bg-[#0a0a0a] border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:w=>w.stopPropagation(),children:[o.jsx("button",{id:"close-track-detail-btn",onClick:c,className:"absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white border border-white/10 backdrop-blur-sm transition-colors","aria-label":"Close track details",children:o.jsx(ha,{className:"w-5 h-5"})}),o.jsxs("div",{className:"relative aspect-video w-full bg-black",children:[o.jsx("img",{src:s.thumbnail,alt:s.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),o.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent"}),o.jsxs("div",{className:"absolute bottom-4 left-6 flex items-center gap-3",children:[o.jsx("button",{onClick:()=>N(s),className:"w-12 h-12 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black flex items-center justify-center shadow-xl shadow-cyan-950/60 font-bold transform active:scale-95 transition-transform",children:k&&d?o.jsx(wa,{className:"w-5 h-5 fill-current"}):o.jsx(Tt,{className:"w-5 h-5 fill-current translate-x-0.5"})}),o.jsxs("div",{children:[o.jsxs("span",{className:"text-xs uppercase font-mono font-bold text-cyan-400",children:["Track #",s.index.toString().padStart(2,"0")]}),o.jsx("h2",{className:"text-xl font-bold leading-tight drop-shadow-md text-white",children:s.title})]})]})]}),o.jsxs("div",{className:"p-6",children:[o.jsxs("div",{className:`flex items-center justify-between gap-4 pb-4 border-b ${C?"border-white/10":"border-neutral-200"}`,children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-xs text-white/40",children:"Artist / Band"}),o.jsx("p",{className:"text-sm font-bold text-cyan-400",children:s.artist})]}),o.jsxs("div",{children:[o.jsx("p",{className:"text-xs text-white/40",children:"Duration"}),o.jsxs("p",{className:"text-sm font-mono font-semibold flex items-center gap-1 text-cyan-400",children:[o.jsx(Kl,{className:"w-3.5 h-3.5"}),s.duration]})]}),o.jsxs("div",{children:[o.jsx("p",{className:"text-xs text-white/40",children:"Category"}),o.jsx("p",{className:"text-sm font-semibold capitalize text-white/90",children:s.category})]})]}),s.description&&o.jsxs("div",{className:"mt-4",children:[o.jsx("h4",{className:"text-xs uppercase font-semibold tracking-wider text-white/40 mb-1.5",children:"Track Background"}),o.jsx("p",{className:`text-sm leading-relaxed ${C?"text-white/70":"text-neutral-700"}`,children:s.description})]}),o.jsx("div",{className:`mt-4 p-4 rounded-2xl border ${C?"bg-white/5 border-white/10":"bg-neutral-50 border-neutral-200"}`,children:o.jsx(Zl,{lyrics:Yi(s),title:s.title,artist:s.artist,isDarkMode:C,maxHeight:"max-h-[280px]"})}),o.jsxs("div",{className:"mt-6 flex items-center gap-3",children:[o.jsxs("button",{onClick:()=>Y(s),className:"flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95",children:[o.jsx(Nt,{className:"w-4 h-4"}),o.jsx("span",{children:"Share Song"})]}),o.jsxs("a",{href:s.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:`py-2.5 px-4 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${C?"bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-cyan-400":"bg-neutral-100 border-neutral-300 text-neutral-800 hover:bg-neutral-200"}`,children:[o.jsx(Jl,{className:"w-4 h-4 text-[#FF0000]"}),o.jsx("span",{children:"Watch on YouTube"})]})]})]})]})}),Cg=({track:s,isOpen:h,onClose:c,isDarkMode:d,isPlaying:k=!1,isCurrentTrack:N=!1,onPlay:Y,onOpenShare:C})=>{if(!h||!s)return null;const w=Yi(s),f="thumbnail"in s?s.thumbnail:s.image;return o.jsx("div",{id:"lyrics-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md transition-all duration-300",onClick:c,children:o.jsxs("div",{id:"lyrics-modal-container",className:`relative w-full max-w-2xl max-h-[85vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden transition-all ${d?"bg-neutral-950/95 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:R=>R.stopPropagation(),children:[o.jsxs("div",{className:"p-4 sm:p-5 border-b border-white/10 flex items-center justify-between gap-3 bg-black/30",children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[f&&o.jsx("img",{src:f,alt:s.title,className:"w-12 h-12 rounded-xl object-cover shrink-0 border border-white/10 shadow-md",referrerPolicy:"no-referrer"}),o.jsxs("div",{className:"min-w-0",children:[o.jsxs("span",{className:"text-[10px] font-mono uppercase font-bold text-cyan-400",children:["Track #",s.index," • ","isSuno"in s&&s.isSuno?"Suno AI Collection":"YouTube Media"]}),o.jsx("h3",{className:"text-base sm:text-lg font-black truncate leading-tight",children:s.title}),o.jsx("p",{className:`text-xs truncate ${d?"text-white/60":"text-neutral-500"}`,children:s.artist})]})]}),o.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[Y&&o.jsx("button",{onClick:()=>Y(s),className:"w-10 h-10 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black flex items-center justify-center font-bold shadow-md transition-all transform active:scale-95",title:N&&k?"Pause":"Play","aria-label":N&&k?"Pause":"Play",children:N&&k?o.jsx(wa,{className:"w-4 h-4 fill-current"}):o.jsx(Tt,{className:"w-4 h-4 fill-current translate-x-0.5"})}),o.jsx("button",{onClick:c,className:"p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors","aria-label":"Close lyrics modal",children:o.jsx(ha,{className:"w-4 h-4"})})]})]}),o.jsx("div",{className:"p-4 sm:p-6 overflow-y-auto flex-1 custom-scrollbar",children:o.jsx(Zl,{lyrics:w,title:s.title,artist:s.artist,isDarkMode:d,maxHeight:"max-h-[50vh]"})}),o.jsxs("div",{className:"p-3.5 sm:p-4 border-t border-white/10 bg-black/40 flex items-center justify-between gap-3 text-xs",children:[o.jsxs("div",{className:"flex items-center gap-1.5 text-white/50 text-[11px] font-mono",children:[o.jsx(qm,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{children:"DomInNATEly Official Lyrics"})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[C&&o.jsxs("button",{onClick:()=>C(s),className:"px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-all",children:[o.jsx(Nt,{className:"w-3 h-3 text-cyan-400"}),o.jsx("span",{children:"Share"})]}),o.jsx("button",{onClick:c,className:"px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all",children:"Done"})]})]})]})})},Bg=({track:s,isPlaying:h,isCurrentTrack:c,isFavorite:d=!1,onToggleFavorite:k,onPlay:N,onOpenLyrics:Y,onOpenShare:C,isDarkMode:w})=>o.jsxs("div",{id:`suno-track-card-${s.id}`,className:`group relative rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden ${c?w?"bg-white/[0.08] border-cyan-500/50 shadow-lg shadow-cyan-500/10":"bg-cyan-50/70 border-cyan-400 shadow-md":w?"bg-neutral-900/60 border-white/5 hover:border-white/20 hover:bg-neutral-900/90":"bg-white border-neutral-200 hover:border-neutral-300 shadow-sm"}`,children:[o.jsxs("div",{onClick:()=>N(s),className:"relative aspect-square w-full overflow-hidden bg-neutral-950 cursor-pointer",children:[o.jsx("img",{src:s.image,alt:s.title,className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",loading:"lazy"}),o.jsxs("div",{className:"absolute top-3 left-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white font-mono text-[11px] font-bold border border-white/10",children:["#",s.index]}),o.jsx("div",{className:"absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-cyan-300 font-mono text-[11px] font-bold border border-white/10",children:s.durationFormatted}),o.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-95 transition-opacity"}),o.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:o.jsx("button",{type:"button",onClick:f=>{f.stopPropagation(),N(s)},"aria-label":c&&h?"Pause track":"Play track",className:`w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all transform duration-300 active:scale-95 ${c&&h?"bg-cyan-400 text-black shadow-cyan-500/50 scale-105 ring-4 ring-cyan-400/40":"bg-white/90 text-black hover:bg-cyan-400 opacity-90 group-hover:opacity-100 group-hover:scale-110 shadow-lg"}`,children:c&&h?o.jsx(wa,{className:"w-6 h-6 fill-current"}):o.jsx(Tt,{className:"w-6 h-6 fill-current translate-x-0.5"})})}),c&&h&&o.jsxs("div",{className:"absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-cyan-400/40 flex items-center gap-1",children:[o.jsx("div",{className:"w-1 h-3 bg-cyan-400 animate-pulse"}),o.jsx("div",{className:"w-1 h-4 bg-cyan-400 animate-pulse delay-75"}),o.jsx("div",{className:"w-1 h-2 bg-cyan-400 animate-pulse delay-150"}),o.jsx("span",{className:"text-[10px] font-mono font-bold text-cyan-300 ml-1 uppercase",children:"Playing"})]})]}),o.jsxs("div",{onClick:()=>N(s),className:"p-3.5 cursor-pointer flex items-center justify-between gap-2",children:[o.jsxs("div",{className:"min-w-0",children:[o.jsx("h3",{className:`font-semibold text-sm leading-snug line-clamp-1 transition-colors ${c?w?"text-cyan-400":"text-cyan-700":w?"text-white hover:text-cyan-400":"text-neutral-900 hover:text-cyan-700"}`,title:s.title,children:s.title}),o.jsxs("p",{className:"text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400 mt-0.5",children:["#",s.index,o.jsx("span",{"aria-hidden":"true",children:" · "}),s.durationFormatted]})]}),o.jsxs("div",{className:"flex items-center gap-0.5 shrink-0",children:[k&&o.jsx("button",{type:"button",onClick:f=>{f.stopPropagation(),k(s)},className:`p-1.5 rounded-lg transition-colors ${d?"text-rose-500":"text-neutral-400 hover:text-rose-500 hover:bg-neutral-100 dark:hover:bg-white/10"}`,"aria-label":d?`Remove ${s.title} from favorites`:`Add ${s.title} to favorites`,children:o.jsx(Jt,{className:`w-4 h-4 ${d?"fill-current":""}`})}),Y&&o.jsx("button",{type:"button",onClick:f=>{f.stopPropagation(),Y(s)},className:"p-1.5 rounded-lg text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors","aria-label":`Lyrics for ${s.title}`,children:o.jsx(ca,{className:"w-3.5 h-3.5"})}),C&&o.jsx("button",{type:"button",onClick:f=>{f.stopPropagation(),C(s)},className:"p-1.5 rounded-lg text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors","aria-label":`Share ${s.title}`,children:o.jsx(Nt,{className:"w-3.5 h-3.5"})})]})]})]}),Ug=({track:s,onClose:h,isDarkMode:c,onPlayTrack:d,isPlaying:k,isCurrentTrack:N})=>{const[Y,C]=b.useState(!1);if(!s)return null;const w=()=>{navigator.clipboard.writeText(s.lyrics||""),C(!0),setTimeout(()=>C(!1),2e3)},f=R=>{if(!R||R.trim()==="")return o.jsx("div",{className:"py-12 text-center text-sm opacity-60",children:"Instrumental or no written lyrics provided for this track."});const M=R.split(`
`);return o.jsx("div",{className:"space-y-2 font-mono text-xs sm:text-sm leading-relaxed",children:M.map((_,L)=>{const q=_.trim(),P=q.startsWith("**[")||q.startsWith("[")||q.endsWith("]**")||q.endsWith("]"),K=q.startsWith("*")&&q.endsWith("*");return P?o.jsx("div",{className:"pt-3 pb-1 text-cyan-400 font-bold tracking-wider uppercase text-[11px] sm:text-xs",children:q.replace(/\*\*/g,"")},L):q?o.jsx("div",{className:`${K?"italic opacity-80":c?"text-white/90":"text-neutral-800"}`,children:q.replace(/\*\*/g,"").replace(/\*/g,"")},L):o.jsx("div",{className:"h-2"},L)})})};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md transition-opacity",onClick:h,children:o.jsxs("div",{className:`relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl border overflow-hidden ${c?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:R=>R.stopPropagation(),children:[o.jsxs("div",{className:`p-4 sm:p-5 border-b flex items-center justify-between gap-4 ${c?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[o.jsx("img",{src:s.image,alt:s.title,className:"w-12 h-12 rounded-lg object-cover shadow border border-white/10"}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("h3",{className:"font-bold text-base sm:text-lg truncate tracking-tight",children:s.title}),o.jsxs("p",{className:"text-xs text-cyan-400 font-medium truncate",children:[s.artist," • ",s.durationFormatted]})]})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("button",{onClick:w,className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${c?"bg-white/5 border-white/10 hover:bg-white/10 text-white/80":"bg-white border-neutral-300 hover:bg-neutral-100 text-neutral-700"}`,title:"Copy Lyrics",children:[Y?o.jsx(Ln,{className:"w-3.5 h-3.5 text-emerald-400"}):o.jsx(Hn,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden sm:inline",children:Y?"Copied":"Copy"})]}),o.jsxs("a",{href:s.sunoUrl,target:"_blank",rel:"noopener noreferrer",className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${c?"bg-white/5 border-white/10 hover:text-cyan-400 hover:border-cyan-400/40 text-white/80":"bg-white border-neutral-300 hover:text-cyan-600 text-neutral-700"}`,title:"Open on Suno.com",children:[o.jsx("span",{className:"hidden sm:inline",children:"Suno"}),o.jsx(jt,{className:"w-3.5 h-3.5"})]}),o.jsx("button",{onClick:h,className:`p-2 rounded-lg transition-colors ${c?"hover:bg-white/10 text-white/70":"hover:bg-neutral-200 text-neutral-600"}`,"aria-label":"Close",children:o.jsx(ha,{className:"w-5 h-5"})})]})]}),s.tags&&s.tags.length>0&&o.jsxs("div",{className:`px-5 py-2.5 border-b flex flex-wrap gap-1.5 text-[11px] ${c?"border-white/5 bg-black/40":"border-neutral-100 bg-neutral-100/50"}`,children:[o.jsx("span",{className:"opacity-50 uppercase tracking-wider text-[10px] self-center mr-1 font-mono",children:"Styles:"}),s.tags.map((R,M)=>o.jsx("span",{className:`px-2 py-0.5 rounded-full border ${c?"bg-white/5 border-white/10 text-white/80":"bg-white border-neutral-200 text-neutral-700"}`,children:R},M))]}),o.jsx("div",{className:"flex-1 overflow-y-auto p-5 sm:p-6 custom-scrollbar",children:f(s.lyrics)}),o.jsxs("div",{className:`p-4 border-t flex items-center justify-between gap-3 text-xs ${c?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[o.jsxs("div",{className:"flex items-center gap-2 text-white/50 text-[11px]",children:[o.jsx(Fn,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{children:"AI-generated vocals and production via Suno v4.5"})]}),d&&o.jsxs("button",{onClick:()=>d(s),className:"px-4 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20",children:[o.jsx(qm,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:N&&k?"Pause Audio":"Play Audio"})]})]})]})})},zg=({track:s,onClose:h,isDarkMode:c,playlistInfo:d=Wn})=>{const[k,N]=b.useState("embed"),[Y,C]=b.useState(!0),[w,f]=b.useState(!1),[R,M]=b.useState(null);if(b.useEffect(()=>{M(null),C(!0)},[s==null?void 0:s.id]),!s)return null;const _=s.embedUrl||`https://suno.com/embed/${s.id}`,L=`${_}${_.includes("?")?"&":"?"}autoplay=1`,q=async()=>{if(w)return;f(!0),M(null);const P=await xu({id:s.id,title:s.title,videoUrl:s.videoUrl,sunoUrl:s.sunoUrl});f(!1),P.status!=="downloaded"&&M(P.sunoUrl)};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md transition-all",onClick:h,children:o.jsxs("div",{className:`relative w-full max-w-sm sm:max-w-[420px] flex flex-col rounded-2xl shadow-2xl border overflow-hidden max-h-[95vh] ${c?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:P=>P.stopPropagation(),children:[o.jsxs("div",{className:`p-3.5 border-b flex items-center justify-between gap-2 ${c?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[o.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[o.jsx("div",{className:"w-9 h-9 rounded-lg overflow-hidden border border-white/10 flex-shrink-0",children:o.jsx("img",{src:s.image,alt:s.title,className:"w-full h-full object-cover"})}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("h3",{className:"font-bold text-sm truncate tracking-tight",children:s.title}),o.jsx("p",{className:"text-[11px] text-cyan-400 font-mono truncate",children:s.artist})]})]}),o.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[o.jsxs("div",{className:`flex items-center p-0.5 rounded-lg border text-[11px] font-semibold ${c?"bg-black/50 border-white/10":"bg-neutral-100 border-neutral-300"}`,children:[o.jsxs("button",{type:"button",onClick:()=>N("embed"),className:`px-2 py-1 rounded-md transition-all flex items-center gap-1 ${k==="embed"?"bg-cyan-500 text-black font-bold shadow-sm":c?"text-white/70 hover:text-white":"text-neutral-600 hover:text-black"}`,children:[o.jsx(wu,{className:"w-3 h-3"}),o.jsx("span",{children:"Embed"})]}),o.jsxs("button",{type:"button",onClick:()=>N("video"),className:`px-2 py-1 rounded-md transition-all flex items-center gap-1 ${k==="video"?"bg-cyan-500 text-black font-bold shadow-sm":c?"text-white/70 hover:text-white":"text-neutral-600 hover:text-black"}`,children:[o.jsx(Ql,{className:"w-3 h-3"}),o.jsx("span",{children:"Video"})]})]}),o.jsxs("button",{type:"button",onClick:q,disabled:w,className:`px-2 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition-colors disabled:opacity-60 ${c?"bg-white/5 border-white/10 hover:bg-cyan-500 hover:text-black text-cyan-300":"bg-white border-neutral-300 hover:bg-cyan-500 hover:text-black text-cyan-700"}`,title:"Download MP4",children:[w?o.jsx(Bo,{className:"w-3.5 h-3.5 animate-spin"}):o.jsx(Gl,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"MP4"})]}),o.jsx("a",{href:s.sunoUrl,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${c?"bg-white/5 border-white/10 hover:text-cyan-400 hover:border-cyan-400/40 text-white/80":"bg-white border-neutral-300 hover:text-cyan-600 text-neutral-700"}`,title:"Open song on Suno",children:o.jsx(jt,{className:"w-3.5 h-3.5"})}),o.jsx("button",{type:"button",onClick:h,className:`p-1.5 rounded-lg transition-colors ${c?"hover:bg-white/10 text-white/70":"hover:bg-neutral-200 text-neutral-600"}`,"aria-label":"Close",children:o.jsx(ha,{className:"w-4 h-4"})})]})]}),o.jsxs("div",{className:"relative w-full aspect-[9/16] max-h-[72vh] bg-neutral-950 flex items-center justify-center overflow-hidden",children:[k==="embed"?o.jsx("iframe",{src:encodeURI(L),title:`Suno Embed - ${s.title}`,className:"w-full h-full border-0",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`suno-modal-embed-${s.id}`):o.jsx(ku,{track:s,isPlaying:Y,onPlay:()=>C(!0),onPause:()=>C(!1)}),R&&o.jsxs("div",{className:"absolute inset-x-3 bottom-3 p-3 rounded-xl bg-black/95 border border-cyan-500/40 text-xs text-white shadow-xl z-20 flex flex-col gap-2",children:[o.jsx("p",{className:"text-white/85 leading-snug",children:"Suno requires an active Suno login to download the protected MP4 file directly."}),o.jsxs("div",{className:"flex items-center justify-between gap-2",children:[o.jsxs("a",{href:R,target:"_blank",rel:"noopener noreferrer",className:"px-3 py-1.5 rounded-lg bg-cyan-500 text-black font-bold inline-flex items-center gap-1.5 hover:bg-cyan-400",children:[o.jsx("span",{children:"Open on Suno to Download MP4"}),o.jsx(jt,{className:"w-3.5 h-3.5"})]}),o.jsx("button",{type:"button",onClick:()=>M(null),className:"text-white/60 hover:text-white text-xs px-2 py-1",children:"Dismiss"})]})]})]}),o.jsxs("div",{className:`p-3.5 border-t flex items-center justify-between text-xs ${c?"border-white/10 bg-white/5 text-white/60":"border-neutral-200 bg-neutral-50 text-neutral-600"}`,children:[o.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[o.jsx(Fn,{className:"w-3 h-3 text-cyan-400"}),o.jsx("span",{children:"Interactive player hosted by Suno.ai"})]}),o.jsxs("a",{href:d.url,target:"_blank",rel:"noopener noreferrer",className:"hover:text-cyan-400 underline underline-offset-2 flex items-center gap-1 font-mono text-[11px]",children:[o.jsxs("span",{children:[d.name," Playlist"]}),o.jsx(jt,{className:"w-3 h-3"})]})]})]})})},Vg=({track:s,isOpen:h,onClose:c,isDarkMode:d,playlistInfo:k=Wn,playlistKey:N="suno"})=>{const[Y,C]=b.useState(!1),[w,f]=b.useState(!1),[R,M]=b.useState(!1);if(!h)return null;const _=N==="suno-unedited"?"suno-unedited":"suno",L=s?$m(s.id,_):Sg(_),q=s?s.sunoUrl:k.url,P=s?s.title:k.name,K=s?s.artist:`Curated playlist by ${k.user_display_name}`,G=async()=>{await Ti(L)&&(f(!0),setTimeout(()=>f(!1),2e3))},he=async()=>{await Ti(q)&&(C(!0),setTimeout(()=>C(!1),2e3))},$=async()=>{await Ti(k.url)&&(M(!0),setTimeout(()=>M(!1),2e3))},J=async()=>{if(navigator.share)try{await navigator.share({title:`${P} - DomInNATEly`,text:`Listen to "${P}" on DomInNATEly Music Gallery!`,url:L})}catch{}};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity",onClick:c,children:o.jsxs("div",{className:`relative w-full max-w-md rounded-2xl p-6 shadow-2xl border ${d?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:le=>le.stopPropagation(),children:[o.jsxs("div",{className:"flex items-start justify-between mb-4",children:[o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",children:o.jsx(Nt,{className:"w-5 h-5"})}),o.jsxs("div",{children:[o.jsx("h3",{className:"font-bold text-base",children:s?"Share Track":"Share Playlist"}),o.jsx("p",{className:"text-xs opacity-60",children:"Spread the sound of DomInNATEly"})]})]}),o.jsx("button",{onClick:c,className:"p-1 rounded-lg hover:bg-white/10 transition-colors opacity-70 hover:opacity-100",children:o.jsx(ha,{className:"w-5 h-5"})})]}),o.jsxs("div",{className:`p-3 rounded-xl border flex items-center gap-3 mb-5 ${d?"bg-white/5 border-white/10":"bg-neutral-50 border-neutral-200"}`,children:[o.jsx("img",{src:s?s.image:k.cover,alt:P,className:"w-12 h-12 rounded-lg object-cover border border-white/10"}),o.jsxs("div",{className:"min-w-0 flex-1",children:[o.jsx("h4",{className:"font-bold text-sm truncate",children:P}),o.jsx("p",{className:"text-xs text-cyan-400 truncate",children:K})]})]}),o.jsxs("div",{className:"space-y-3",children:[o.jsxs("div",{children:[o.jsxs("label",{className:"flex items-center gap-1.5 text-xs font-semibold opacity-85 mb-1.5",children:[o.jsx(Dm,{className:"w-3.5 h-3.5 text-cyan-400"}),o.jsx("span",{children:s?"Direct Gallery Link (opens this song)":"Direct Gallery Playlist Link"})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{type:"text",readOnly:!0,value:L,className:`flex-1 px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none ${d?"bg-neutral-900 border-white/10 text-cyan-300":"bg-neutral-100 border-neutral-300 text-neutral-800"}`}),o.jsxs("button",{onClick:G,className:"px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20",children:[w?o.jsx(Ln,{className:"w-4 h-4 text-black"}):o.jsx(Hn,{className:"w-4 h-4"}),o.jsx("span",{children:w?"Copied":"Copy"})]})]})]}),o.jsxs("div",{children:[o.jsx("label",{className:"text-[11px] font-mono uppercase tracking-wider opacity-60 block mb-1.5",children:s?"Track Suno Link":"Playlist Suno Link"}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{type:"text",readOnly:!0,value:q,className:`flex-1 px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none ${d?"bg-neutral-900 border-white/10 text-white/90":"bg-neutral-100 border-neutral-300 text-neutral-800"}`}),o.jsxs("button",{onClick:he,className:`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${d?"bg-white/5 border-white/10 text-white hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[Y?o.jsx(Ln,{className:"w-4 h-4 text-emerald-400"}):o.jsx(Hn,{className:"w-4 h-4"}),o.jsx("span",{children:Y?"Copied":"Copy"})]})]})]}),s&&o.jsxs("div",{children:[o.jsxs("label",{className:"text-[11px] font-mono uppercase tracking-wider opacity-60 block mb-1.5",children:[k.name," Playlist Link"]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{type:"text",readOnly:!0,value:k.url,className:`flex-1 px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none ${d?"bg-neutral-900 border-white/10 text-white/90":"bg-neutral-100 border-neutral-300 text-neutral-800"}`}),o.jsxs("button",{onClick:$,className:`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${d?"bg-white/5 border-white/10 text-white hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[R?o.jsx(Ln,{className:"w-4 h-4 text-emerald-400"}):o.jsx(Hn,{className:"w-4 h-4"}),o.jsx("span",{children:R?"Copied":"Copy"})]})]})]})]}),typeof navigator<"u"&&"share"in navigator&&o.jsxs("button",{onClick:J,className:"w-full mt-4 py-2.5 rounded-xl border border-white/15 hover:border-cyan-400/50 flex items-center justify-center gap-2 text-xs font-bold transition-all",children:[o.jsx(Nt,{className:"w-4 h-4 text-cyan-400"}),o.jsx("span",{children:"Open System Share Menu"})]}),o.jsxs("div",{className:"mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs",children:[o.jsxs("a",{href:k.url,target:"_blank",rel:"noopener noreferrer",className:"text-cyan-400 hover:underline flex items-center gap-1 font-mono text-[11px]",children:[o.jsx("span",{children:"Open Playlist on Suno"}),o.jsx(jt,{className:"w-3 h-3"})]}),o.jsx("button",{onClick:c,className:"opacity-60 hover:opacity-100 text-xs",children:"Close"})]})]})})},_g=({isDarkMode:s,playlistKey:h="suno",playlistInfo:c=Wn,tracks:d=Co,currentTrack:k,isPlaying:N,onPlayTrack:Y,onTogglePlayPause:C,onSwitchSunoPlaylist:w,isFavorite:f,onToggleFavorite:R,onCheckSunoUpdates:M,isSyncingSuno:_=!1,otherPlaylistLabel:L,otherPlaylistCount:q})=>{const[P,K]=b.useState(""),[G,he]=b.useState("all"),[$,J]=b.useState("index"),[le,Ie]=b.useState("grid"),[ae,Me]=b.useState(null),[be,pe]=b.useState(null),[Ue,x]=b.useState(null),[re,se]=b.useState(!1),Ee=b.useMemo(()=>[{id:"all",label:"All Tracks"},{id:"alt-drill",label:"Alt-Drill & Trap"},{id:"rock",label:"Rock & Alt Pop"},{id:"hip-hop",label:"Rap & Hip-Hop"},{id:"duet",label:"Duets"},{id:"ballad",label:"Ballads & Acoustic"}],[]),T=b.useMemo(()=>{const m=c.totalDurationSeconds||d.reduce((Z,ee)=>Z+ee.duration,0),A=Math.floor(m/3600),U=Math.floor(m%3600/60);return A>0?`${A} hr ${U} min`:`${U} min`},[c.totalDurationSeconds,d]),O=b.useMemo(()=>{let m=[...d];if(P.trim()!==""){const A=P.toLowerCase().trim();m=m.filter(U=>U.title.toLowerCase().includes(A)||U.artist.toLowerCase().includes(A)||U.tags.some(Z=>Z.toLowerCase().includes(A))||U.lyrics.toLowerCase().includes(A))}return G!=="all"&&(m=m.filter(A=>{const U=(A.tags.join(" ")+" "+A.title+" "+A.lyrics).toLowerCase();return G==="alt-drill"?U.includes("drill")||U.includes("trap")||U.includes("dubstep"):G==="rock"?U.includes("rock")||U.includes("pop")||U.includes("punk"):G==="hip-hop"?U.includes("rap")||U.includes("hip-hop")||U.includes("hip hop"):G==="duet"?U.includes("duet")||U.includes("female vocals"):G==="ballad"?U.includes("ballad")||U.includes("acoustic")||U.includes("piano"):!0})),m.sort((A,U)=>$==="title"?A.title.localeCompare(U.title):$==="duration-desc"?U.duration-A.duration:$==="duration-asc"?A.duration-U.duration:A.index-U.index),m},[d,P,G,$]),te=()=>{O.length>0&&Y(O[0])},fe=()=>{if(O.length>0){const m=Math.floor(Math.random()*O.length);Y(O[m])}},de=m=>{N&&C(),pe(m)};return o.jsxs("div",{className:"w-full flex flex-col",children:[o.jsx("section",{id:"suno-hero-banner",className:`relative overflow-hidden rounded-2xl border mb-7 p-6 sm:p-8 transition-colors ${s?"bg-gradient-to-br from-neutral-900/90 via-[#0a0a0d] to-neutral-950 border-white/10 shadow-xl":"bg-gradient-to-br from-cyan-50/70 via-white to-neutral-50 border-neutral-200 shadow-sm"}`,children:o.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8",children:[o.jsx("div",{className:"relative shrink-0",children:o.jsx("div",{className:"w-40 h-40 sm:w-48 sm:h-48 rounded-xl overflow-hidden shadow-xl border border-white/10 bg-neutral-900",children:o.jsx("img",{src:c.cover,alt:c.name,className:"w-full h-full object-cover"})})}),o.jsxs("div",{className:"flex-1 text-center md:text-left flex flex-col justify-between min-w-0",children:[o.jsxs("div",{children:[o.jsxs("p",{className:`text-xs font-medium mb-2 ${s?"text-cyan-400":"text-cyan-700"}`,children:[o.jsx("span",{children:h==="suno-unedited"?"Suno Unedited Vocals":"Suno Top Hits"}),o.jsx("span",{"aria-hidden":"true",className:"mx-1.5 opacity-50",children:"·"}),o.jsxs("span",{className:`font-mono tabular-nums ${s?"text-white/70":"text-neutral-600"}`,children:[d.length," tracks"]}),o.jsx("span",{"aria-hidden":"true",className:"mx-1.5 opacity-50",children:"·"}),o.jsx("span",{className:`font-mono tabular-nums ${s?"text-white/70":"text-neutral-600"}`,children:T})]}),o.jsx("h1",{className:"text-3xl sm:text-4xl font-bold tracking-tight leading-tight",children:c.name}),o.jsx("p",{className:`mt-1.5 text-sm font-medium ${s?"text-white/75":"text-neutral-700"}`,children:c.user_display_name}),o.jsxs("p",{className:`mt-3 text-sm max-w-2xl leading-relaxed ${s?"text-white/65":"text-neutral-600"}`,children:[c.description?`${c.description}. `:"",h==="suno-unedited"?"Unfiltered vocal performances, raw studio takes, and alternate versions from DomInNATEly.":"Stream the official Suno audio collection featuring guitars, dual vocal anthems, trap beats, and psychological lyricism."]})]}),o.jsxs("div",{className:"mt-5 flex flex-wrap items-center justify-center md:justify-start gap-2.5",children:[o.jsxs("button",{id:"suno-play-all-btn",type:"button",onClick:te,className:"px-5 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-black font-semibold text-sm flex items-center gap-2 transition-colors active:scale-95 whitespace-nowrap",children:[o.jsx(Tt,{className:"w-4 h-4 fill-current"}),o.jsx("span",{children:"Play All"})]}),o.jsxs("button",{id:"suno-shuffle-all-btn",type:"button",onClick:fe,className:`px-4 py-2 rounded-lg border text-sm font-medium flex items-center gap-2 transition-colors active:scale-95 whitespace-nowrap ${s?"bg-white/5 border-white/10 text-white hover:text-cyan-300 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[o.jsx(Xl,{className:"w-4 h-4 text-cyan-400"}),o.jsx("span",{children:"Shuffle"})]}),M&&o.jsxs("button",{id:"suno-check-updates-btn",type:"button",onClick:M,disabled:_,className:`px-4 py-2 rounded-lg border text-sm font-medium flex items-center gap-1.5 transition-colors disabled:opacity-60 whitespace-nowrap ${s?"bg-white/5 border-white/10 text-cyan-300 hover:bg-white/10":"bg-white border-neutral-300 text-cyan-700 hover:bg-neutral-100"}`,children:[o.jsx(vu,{className:`w-3.5 h-3.5 ${_?"animate-spin":""}`}),o.jsx("span",{children:_?"Checking...":"Check for New Songs"})]}),o.jsxs("a",{id:"suno-open-official-btn",href:c.url,target:"_blank",rel:"noopener noreferrer",className:`px-4 py-2 rounded-lg border text-sm font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${s?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-300 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[o.jsx("span",{children:"Open on Suno"}),o.jsx(jt,{className:"w-3.5 h-3.5 opacity-70"})]}),w&&o.jsx("button",{id:"switch-suno-playlist-hero-btn",type:"button",onClick:()=>w(h==="suno"?"suno-unedited":"suno"),className:`px-3.5 py-2 rounded-lg border text-sm font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${s?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-300 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:o.jsxs("span",{children:[L||(h==="suno"?Fl.name:Wn.name)," ","(",q??(h==="suno"?Si.length:Co.length),")"]})}),o.jsx("button",{type:"button",onClick:()=>{x(null),se(!0)},className:`p-2 rounded-lg border transition-colors ${s?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-300 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,title:"Share Playlist","aria-label":"Share Playlist",children:o.jsx(Nt,{className:"w-4 h-4"})})]})]})]})}),o.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6",children:[o.jsxs("div",{className:"relative flex-1 max-w-md",children:[o.jsx($l,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50"}),o.jsx("input",{id:"suno-search-input",type:"text",placeholder:"Search Suno tracks, lyrics, styles...",value:P,onChange:m=>K(m.target.value),className:`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-colors ${s?"bg-neutral-900 border-white/10 text-white placeholder-white/40 focus:border-cyan-400/60":"bg-white border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-cyan-500"}`})]}),o.jsxs("div",{className:"flex items-center justify-between sm:justify-end gap-3",children:[o.jsxs("select",{id:"suno-sort-select",value:$,onChange:m=>J(m.target.value),className:`px-3 py-2 rounded-xl text-xs font-semibold border focus:outline-none cursor-pointer ${s?"bg-neutral-900 border-white/10 text-white":"bg-white border-neutral-300 text-neutral-800"}`,children:[o.jsxs("option",{value:"index",children:["Tracklist Order (#1 - #",d.length,")"]}),o.jsx("option",{value:"title",children:"Title (A to Z)"}),o.jsx("option",{value:"duration-desc",children:"Duration (Longest first)"}),o.jsx("option",{value:"duration-asc",children:"Duration (Shortest first)"})]}),o.jsxs("div",{className:`flex items-center p-1 rounded-xl border ${s?"border-white/10 bg-white/5":"border-neutral-300 bg-neutral-100"}`,children:[o.jsxs("button",{id:"suno-view-grid",onClick:()=>Ie("grid"),className:`p-1.5 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${le==="grid"?"bg-cyan-500 text-black shadow-sm":s?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"Grid View",children:[o.jsx(_m,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden sm:inline",children:"Grid"})]}),o.jsxs("button",{id:"suno-view-list",onClick:()=>Ie("list"),className:`p-1.5 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${le==="list"?"bg-cyan-500 text-black shadow-sm":s?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"List View",children:[o.jsx(Rm,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden sm:inline",children:"List"})]})]})]})]}),o.jsxs("div",{className:"flex items-center gap-2 overflow-x-auto pb-3 mb-6 custom-scrollbar",children:[Ee.map(m=>o.jsx("button",{id:`suno-filter-tag-${m.id}`,onClick:()=>he(m.id),className:`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${G===m.id?"bg-cyan-500 text-black border-cyan-400 font-bold shadow-md shadow-cyan-500/20":s?"bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white":"bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100"}`,children:m.label},m.id)),o.jsxs("span",{className:"text-[11px] font-mono opacity-50 ml-auto whitespace-nowrap",children:["Showing ",O.length," of ",d.length," tracks"]})]}),O.length>0?le==="grid"?o.jsx("div",{id:"suno-tracks-grid",className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",children:O.map(m=>o.jsx(Bg,{track:m,isPlaying:N,isCurrentTrack:(k==null?void 0:k.id)===m.id,isFavorite:f?f(m.id,h):!1,onToggleFavorite:R,onPlay:A=>Y(A),onOpenLyrics:A=>Me(A),onOpenEmbed:de,onOpenShare:A=>{x(A),se(!0)},isDarkMode:s},`${h}-${m.id}-${m.index}`))}):o.jsxs("div",{id:"suno-tracks-list",className:"flex flex-col gap-2.5",children:[o.jsxs("div",{className:`grid grid-cols-12 text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 ${s?"text-white/40":"text-neutral-500"}`,children:[o.jsx("div",{className:"col-span-1 text-center",children:"#"}),o.jsx("div",{className:"col-span-8 sm:col-span-9",children:"Track Name"}),o.jsx("div",{className:"col-span-3 sm:col-span-2 text-right",children:"Duration"})]}),O.map(m=>{const A=(k==null?void 0:k.id)===m.id;return o.jsxs("div",{id:`suno-list-item-${m.id}`,onClick:()=>Y(m),className:`group p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${A?s?"bg-cyan-950/40 border-cyan-500/40 text-cyan-300":"bg-cyan-50 border-cyan-300 text-cyan-900":s?"bg-neutral-900/50 border-white/5 hover:border-white/15 hover:bg-neutral-900":"bg-white border-neutral-200 hover:border-neutral-300 shadow-sm"}`,children:[o.jsxs("div",{className:"grid grid-cols-12 items-center flex-1 min-w-0",children:[o.jsx("div",{className:"col-span-1 flex items-center justify-center font-mono text-xs opacity-70 tabular-nums",children:A&&N?o.jsx(Tt,{className:"w-3.5 h-3.5 fill-cyan-400 text-cyan-400"}):o.jsx("span",{children:m.index})}),o.jsxs("div",{className:"col-span-8 sm:col-span-9 flex items-center gap-3 min-w-0 pr-3",children:[o.jsxs("div",{className:"relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-900",children:[o.jsx("img",{src:m.image,alt:m.title,className:"w-full h-full object-cover"}),o.jsx("div",{className:"absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity",children:o.jsx(Tt,{className:"w-3.5 h-3.5 fill-white text-white"})})]}),o.jsx("div",{className:"min-w-0",children:o.jsx("h4",{className:`font-bold text-xs sm:text-sm truncate transition-colors ${A?"text-cyan-400":"group-hover:text-cyan-400"}`,children:m.title})})]}),o.jsx("div",{className:"col-span-3 sm:col-span-2 text-right font-mono tabular-nums text-xs opacity-75",children:m.durationFormatted})]}),o.jsxs("div",{className:"flex items-center gap-1.5 ml-2",children:[R&&o.jsx("button",{type:"button",onClick:U=>{U.stopPropagation(),R(m)},className:`p-1.5 rounded-lg border transition-colors ${f!=null&&f(m.id,h)?"border-rose-400/50 text-rose-500":s?"border-white/10 text-white/60 hover:text-rose-400 hover:border-rose-400/40":"border-neutral-200 text-neutral-500 hover:text-rose-600"}`,title:f!=null&&f(m.id,h)?"Remove from Favorites":"Add to Favorites","aria-label":f!=null&&f(m.id,h)?`Remove ${m.title} from favorites`:`Favorite ${m.title}`,children:o.jsx(Jt,{className:`w-3.5 h-3.5 ${f!=null&&f(m.id,h)?"fill-current":""}`})}),o.jsx("button",{onClick:U=>{U.stopPropagation(),Me(m)},className:`p-1.5 rounded-lg border transition-colors ${s?"border-white/10 hover:border-cyan-400 hover:text-cyan-400":"border-neutral-200 hover:border-cyan-500 hover:text-cyan-600"}`,title:"Lyrics",children:o.jsx(ca,{className:"w-3.5 h-3.5"})}),o.jsx("button",{onClick:U=>{U.stopPropagation(),de(m)},className:`p-1.5 rounded-lg border transition-colors ${s?"border-white/10 hover:border-cyan-400 hover:text-cyan-400":"border-neutral-200 hover:border-cyan-500 hover:text-cyan-600"}`,title:"Watch Video",children:o.jsx(Ei,{className:"w-3.5 h-3.5"})}),o.jsx("button",{onClick:U=>{U.stopPropagation(),x(m),se(!0)},className:`p-1.5 rounded-lg border transition-colors ${s?"border-white/10 hover:border-cyan-400 hover:text-cyan-400":"border-neutral-200 hover:border-cyan-500 hover:text-cyan-600"}`,title:"Share",children:o.jsx(Nt,{className:"w-3.5 h-3.5"})})]})]},`${m.id}-${m.index}`)})]}):o.jsxs("div",{className:"py-20 text-center rounded-2xl border border-dashed border-white/15 my-6",children:[o.jsx(gu,{className:"w-10 h-10 mx-auto text-cyan-400/50 mb-3"}),o.jsxs("p",{className:"font-bold text-base",children:['No tracks found matching "',P,'"']}),o.jsx("p",{className:"text-xs opacity-60 mt-1",children:'Try clearing your search query or selecting "All Tracks"'}),o.jsx("button",{onClick:()=>{K(""),he("all")},className:"mt-4 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold",children:"Reset Filters"})]}),o.jsx(Ug,{track:ae,onClose:()=>Me(null),isDarkMode:s,onPlayTrack:m=>Y(m),isPlaying:N,isCurrentTrack:(k==null?void 0:k.id)===(ae==null?void 0:ae.id)}),o.jsx(zg,{track:be,onClose:()=>pe(null),isDarkMode:s,playlistInfo:c}),o.jsx(Vg,{track:Ue,isOpen:re,onClose:()=>{se(!1),x(null)},isDarkMode:s,playlistInfo:c,playlistKey:h})]})},Dg=({isDarkMode:s})=>o.jsxs("div",{id:"social-subscribe-banner",className:`relative overflow-hidden rounded-2xl border p-4 sm:p-5 mb-7 transition-all ${s?"bg-gradient-to-r from-neutral-900/90 via-black to-neutral-900/90 border-cyan-500/20 shadow-xl":"bg-gradient-to-r from-cyan-50/80 via-white to-pink-50/80 border-cyan-200/80 shadow-md"}`,children:[o.jsx("div",{className:"absolute top-0 right-1/4 w-72 h-36 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"}),o.jsx("div",{className:"absolute bottom-0 left-1/4 w-72 h-36 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),o.jsxs("div",{className:"relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4",children:[o.jsxs("div",{className:"flex items-start sm:items-center gap-3",children:[o.jsx("div",{className:`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border shadow-inner ${s?"bg-gradient-to-br from-pink-500/20 to-cyan-500/20 border-white/10 text-cyan-400":"bg-cyan-100 border-cyan-200 text-cyan-600"}`,children:o.jsx(Jt,{className:"w-5 h-5 text-red-500 fill-red-500 animate-pulse"})}),o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1",children:[o.jsx(Fn,{className:"w-3.5 h-3.5"}),"Support the Music"]}),o.jsx("span",{className:`text-[10px] font-mono px-2 py-0.5 rounded-full border ${s?"bg-white/5 border-white/10 text-white/60":"bg-neutral-100 border-neutral-200 text-neutral-600"}`,children:"Official Channels"})]}),o.jsxs("h3",{className:"text-base sm:text-lg font-black tracking-tight leading-snug mt-0.5",children:["Please Like & Subscribe to my"," ",o.jsx("a",{href:"https://www.youtube.com/@DomInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-red-500 hover:underline inline-flex items-center gap-0.5",children:"YouTube"})," ","and"," ",o.jsx("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline inline-flex items-center gap-0.5",children:"TikTok"})," ","channel!"]}),o.jsx("p",{className:`text-xs mt-0.5 ${s?"text-white/65":"text-neutral-600"}`,children:"Stream music, drop a like on videos, follow for upcoming track drops & connect across socials!"})]})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o.jsxs("a",{id:"cta-youtube-subscribe",href:"https://www.youtube.com/@DomInNATEly?sub_confirmation=1",target:"_blank",rel:"noopener noreferrer",className:"group px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-red-600 hover:bg-red-500 text-white flex items-center gap-1.5 shadow-md shadow-red-600/25 transition-transform active:scale-95 shrink-0",title:"Subscribe to DomInNATEly on YouTube",children:[o.jsx(Sp,{className:"w-3.5 h-3.5 fill-current group-hover:rotate-12 transition-transform"}),o.jsx("span",{children:"Subscribe YT"}),o.jsx(jt,{className:"w-3 h-3 opacity-70"})]}),o.jsxs("a",{id:"cta-tiktok-follow",href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"group px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white flex items-center gap-1.5 shadow-md shadow-pink-600/25 transition-transform active:scale-95 shrink-0",title:"Follow DomInNATEly on TikTok",children:[o.jsx("span",{className:"text-sm",children:"🎵"}),o.jsx("span",{children:"Follow TikTok"}),o.jsx(jt,{className:"w-3 h-3 opacity-70"})]}),o.jsx("div",{className:"flex flex-wrap items-center gap-1.5 pt-1 lg:pt-0",children:Km.map(h=>o.jsxs("a",{id:`social-link-${h.id}`,href:h.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all ${s?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-300 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100 hover:text-cyan-700"}`,title:`${h.label}: ${h.url}`,children:[o.jsx("span",{className:"text-xs",children:h.icon}),o.jsx("span",{className:"font-semibold text-[11px]",children:h.name}),o.jsx(jt,{className:"w-2.5 h-2.5 opacity-50"})]},h.id))})]})]})]}),Am="https://cdn.jsdelivr.net/npm/@mirrorapp/iframe-bridge@latest/dist/index.umd.js",Sm="https://app.mirror-app.com/feed-socialmix/b574ac1a-40a2-4aaf-98a3-195cf24bf4a5/preview",Rg=({isDarkMode:s,onSwitchToYouTube:h,onSwitchToSuno:c})=>{const d=b.useRef(null),[k,N]=b.useState(!1),Y=()=>{var w;const C=d.current;if(C)try{const f=window.iFrameSetup||((w=window.IframeBridge)==null?void 0:w.iFrameSetup);typeof f=="function"&&f(C)}catch{}};return b.useEffect(()=>{var w;const C=document.querySelector(`script[src="${Am}"]`);if(window.iFrameSetup||(w=window.IframeBridge)!=null&&w.iFrameSetup)Y();else if(C)C.addEventListener("load",Y);else{const f=document.createElement("script");f.src=Am,f.async=!0,f.onload=Y,document.head.appendChild(f)}return()=>{var R;const f=d.current;if(f&&typeof((R=window.IframeBridge)==null?void 0:R.iFrameTeardown)=="function")try{window.IframeBridge.iFrameTeardown(f)}catch{}C&&C.removeEventListener("load",Y)}},[]),o.jsxs("div",{className:"w-full flex flex-col",children:[o.jsxs("section",{id:"socials-feed-hero",className:`relative overflow-hidden rounded-3xl border mb-7 p-6 sm:p-8 transition-colors ${s?"bg-gradient-to-br from-neutral-900/90 via-black to-neutral-950 border-white/10 shadow-2xl":"bg-gradient-to-br from-cyan-50/80 via-white to-pink-50/70 border-neutral-200 shadow-lg"}`,children:[o.jsx("div",{className:"absolute -top-24 -right-24 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"}),o.jsx("div",{className:"absolute -bottom-24 -left-24 w-80 h-80 bg-pink-500/15 rounded-full blur-3xl pointer-events-none"}),o.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-2.5",children:[o.jsxs("span",{className:"px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-cyan-400/15 text-cyan-400 border border-cyan-400/30 flex items-center gap-1.5",children:[o.jsx(Lm,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Live Social Mix"})]}),o.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${s?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:"@DomInNATEly"})]}),o.jsx("h1",{className:"text-3xl sm:text-4xl font-black tracking-tight leading-tight",children:"DomInNATEly Socials Feed"}),o.jsx("p",{className:`mt-2 text-sm max-w-2xl leading-relaxed ${s?"text-white/70":"text-neutral-600"}`,children:"Stay tuned to live posts, clips, and updates across DomInNATEly's connected social channels without interrupting playback."})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 shrink-0",children:[o.jsxs("a",{href:Sm,target:"_blank",rel:"noopener noreferrer",className:`px-4 py-2.5 rounded-full border text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all ${s?"bg-white/5 border-white/10 text-white/85 hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[o.jsx("span",{children:"Open Feed"}),o.jsx(jt,{className:"w-3.5 h-3.5 opacity-70"})]}),h&&o.jsxs("button",{type:"button",onClick:h,className:`px-4 py-2.5 rounded-full border text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all ${s?"bg-white/5 border-white/10 text-red-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-red-700 hover:bg-neutral-200"}`,children:[o.jsx(Mi,{className:"w-4 h-4 text-red-500"}),o.jsx("span",{children:"YouTube"})]}),c&&o.jsxs("button",{type:"button",onClick:c,className:`px-4 py-2.5 rounded-full border text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all ${s?"bg-white/5 border-white/10 text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-cyan-700 hover:bg-neutral-200"}`,children:[o.jsx(Fn,{className:"w-4 h-4"}),o.jsx("span",{children:"Suno Hits"})]})]})]})]}),o.jsx(Dg,{isDarkMode:s}),o.jsxs("section",{id:"socials-feed-embed-card",className:`relative w-full rounded-3xl border overflow-hidden transition-colors ${s?"bg-neutral-950/90 border-white/10 shadow-2xl":"bg-white border-neutral-200 shadow-lg"}`,children:[!k&&o.jsxs("div",{className:"flex flex-col items-center justify-center py-20 gap-3",children:[o.jsx(Bo,{className:"w-7 h-7 text-cyan-400 animate-spin"}),o.jsx("span",{className:"text-xs font-mono uppercase tracking-wider opacity-60",children:"Loading Socials Feed..."})]}),o.jsx("iframe",{ref:d,id:"mirrorapp-socials-feed-iframe",src:Sm,title:"DomInNATEly Socials Feed",scrolling:"no",onLoad:()=>{N(!0),Y()},className:`w-full border-0 overflow-hidden transition-opacity duration-300 ${k?"min-h-[680px] opacity-100":"h-0 opacity-0"}`})]})]})},Xm=({track:s,isPlaying:h,onPlay:c,onPause:d,onEnded:k,isDarkMode:N,volume:Y=80,isMuted:C=!1,size:w="sm",onTimeUpdate:f,seekTarget:R,onSeekHandled:M})=>{const _=!!("isSuno"in s?s.isSuno:s.audioUrl||s.videoUrl),[L,q]=b.useState("embed"),[P,K]=b.useState(!1),[G,he]=b.useState(null),$=b.useRef(null),J=b.useRef(null),le=b.useRef(!1),Ie=b.useRef(null),ae=b.useRef(!1),Me=b.useRef(null);b.useEffect(()=>{he(null)},[s.id]);const be=b.useRef(h);be.current=h;const pe=b.useRef(s.id);pe.current=s.id;const Ue=b.useRef(s);Ue.current=s;const x=b.useRef(Y);x.current=Y;const re=b.useRef(C);re.current=C;const se=b.useRef(c);se.current=c;const Ee=b.useRef(d);Ee.current=d;const T=b.useRef(k);T.current=k;const O=b.useRef(f);O.current=f;const te=(ee,ie)=>{if(!J.current||!le.current){ae.current=ie,Ie.current=ee;return}try{if(Me.current!==ee){Me.current=ee,ie?typeof J.current.loadVideoById=="function"&&J.current.loadVideoById(ee):typeof J.current.cueVideoById=="function"&&J.current.cueVideoById(ee);return}const ke=typeof J.current.getPlayerState=="function"?J.current.getPlayerState():-1;ie?ke!==1&&typeof J.current.playVideo=="function"&&J.current.playVideo():ke===1&&typeof J.current.pauseVideo=="function"&&J.current.pauseVideo()}catch(ce){console.warn("Error syncing YouTube playback:",ce)}};b.useEffect(()=>{if(_)return;let ee=0,ie=null;const ce=()=>{if(!window.YT||!window.YT.Player){ee++<60&&(ie=setTimeout(ce,100));return}const ke=$.current;if(!ke)return;ke.innerHTML="";const je=document.createElement("div");je.id="yt-showcase-player-slot",je.style.width="100%",je.style.height="100%",ke.appendChild(je);const Yt=typeof window<"u"&&window.location.origin&&window.location.origin!=="null"?window.location.origin:void 0;try{J.current=new window.YT.Player(je,{height:"100%",width:"100%",videoId:s.id,playerVars:{autoplay:be.current?1:0,controls:1,rel:0,modestbranding:1,playsinline:1,enablejsapi:1,...Yt?{origin:Yt}:{}},events:{onReady:ze=>{le.current=!0;try{re.current?ze.target.mute():(ze.target.unMute(),ze.target.setVolume(x.current));const pt=Ie.current||pe.current,X=pe.current;Ie.current=null,Me.current=pt,be.current||ae.current?(ae.current=!1,pt!==X&&typeof ze.target.loadVideoById=="function"?ze.target.loadVideoById(pt):typeof ze.target.playVideo=="function"&&ze.target.playVideo()):pt!==X&&typeof ze.target.cueVideoById=="function"&&ze.target.cueVideoById(pt)}catch(pt){console.warn("onReady setup notice:",pt)}},onStateChange:ze=>{var pt,X,Le;if(ze.data===1){if(se.current(Ue.current),typeof((pt=ze.target)==null?void 0:pt.getDuration)=="function"){const at=ze.target.getDuration(),Zt=ze.target.getCurrentTime?ze.target.getCurrentTime():0;at&&at>0&&((X=O.current)==null||X.call(O,Zt,at))}}else ze.data===2?Ee.current():ze.data===0&&((Le=T.current)==null||Le.call(T))},onError:ze=>{console.warn("YouTube player showcase event notice:",ze)}}})}catch(ze){console.warn("Error setting up YouTube showcase player:",ze)}};if(window.YT&&window.YT.Player)ce();else{const ke=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{ke&&ke(),ce()},ce()}return()=>{if(ie&&clearTimeout(ie),J.current&&typeof J.current.destroy=="function")try{J.current.destroy()}catch{}J.current=null,le.current=!1,Me.current=null}},[_]),b.useEffect(()=>{_||te(s.id,h)},[s.id,h,_]),b.useEffect(()=>{if(!_&&J.current&&le.current)try{C&&typeof J.current.mute=="function"?J.current.mute():!C&&typeof J.current.unMute=="function"&&(J.current.unMute(),typeof J.current.setVolume=="function"&&J.current.setVolume(Y))}catch{}},[Y,C,_]),b.useEffect(()=>{if(_)return;let ee=null;return h&&(ee=setInterval(()=>{var ie;if(J.current&&le.current&&typeof J.current.getCurrentTime=="function")try{const ce=J.current.getCurrentTime(),ke=typeof J.current.getDuration=="function"?J.current.getDuration():0;ce!==void 0&&!isNaN(ce)&&((ie=O.current)==null||ie.call(O,ce,ke||0))}catch{}},250)),()=>{ee&&clearInterval(ee)}},[_,h]),b.useEffect(()=>{if(R!=null){if(_){L!=="video"&&(M==null||M());return}if(J.current&&le.current&&typeof J.current.seekTo=="function")try{J.current.seekTo(R,!0),M==null||M()}catch{}}},[R,_,L,M]);const fe="videoUrl"in s&&s.videoUrl?s.videoUrl:`https://cdn1.suno.ai/${s.id}.mp4`,de="sunoUrl"in s&&s.sunoUrl?s.sunoUrl:`https://suno.com/song/${s.id}`,m="embedUrl"in s&&s.embedUrl?s.embedUrl:`https://suno.com/embed/${s.id}`,A=`${m}${h?(m.includes("?")?"&":"?")+"autoplay=1":""}`,U=async()=>{if(P)return;K(!0),he(null);const ee=await xu({id:s.id,title:s.title,videoUrl:fe,sunoUrl:de});K(!1),ee.status!=="downloaded"&&he(ee.sunoUrl)},Z=w==="sm"?"max-w-[270px]":w==="md"?"max-w-[320px]":"max-w-[370px]";return o.jsx("div",{className:`relative w-full ${_?`aspect-[9/16] ${Z} mx-auto`:"aspect-video"} rounded-2xl overflow-hidden border border-white/20 bg-black shadow-2xl group transition-all duration-300 flex flex-col`,children:_?o.jsxs("div",{className:"relative w-full h-full bg-neutral-950 flex flex-col",children:[o.jsxs("div",{className:"px-2.5 py-2 bg-black/90 border-b border-white/10 flex items-center justify-between gap-1.5 z-20 shrink-0",children:[o.jsxs("div",{className:"flex items-center p-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold",children:[o.jsxs("button",{type:"button",onClick:()=>q("embed"),className:`px-2 py-1 rounded-md flex items-center gap-1 transition-all ${L==="embed"?"bg-cyan-500 text-black shadow-sm":"text-white/70 hover:text-white"}`,title:"Play Suno Audio Embed",children:[o.jsx(wu,{className:"w-3 h-3"}),o.jsx("span",{children:"Embed"})]}),o.jsxs("button",{type:"button",onClick:()=>q("video"),className:`px-2 py-1 rounded-md flex items-center gap-1 transition-all ${L==="video"?"bg-cyan-500 text-black shadow-sm":"text-white/70 hover:text-white"}`,title:"Use 9:16 Video Player",children:[o.jsx(Ql,{className:"w-3 h-3"}),o.jsx("span",{children:"9:16 Video"})]})]}),o.jsxs("button",{type:"button",onClick:U,disabled:P,className:"px-2 py-1 rounded-lg bg-white/10 hover:bg-cyan-500 hover:text-black text-cyan-300 border border-white/15 text-[10px] font-bold flex items-center gap-1 transition-all disabled:opacity-60",title:"Download MP4 Video",children:[P?o.jsx(Bo,{className:"w-3 h-3 animate-spin"}):o.jsx(Gl,{className:"w-3 h-3"}),o.jsx("span",{children:"MP4"})]})]}),o.jsxs("div",{className:"relative flex-1 w-full bg-black overflow-hidden",children:[L==="embed"?o.jsx("iframe",{src:encodeURI(A),title:`Suno Player - ${s.title}`,className:"w-full h-full border-0 bg-neutral-950",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`suno-embed-${s.id}-${h?"play":"idle"}`):o.jsx(ku,{track:s,isPlaying:h,onPlay:()=>c(s),onPause:d,onEnded:k,onTimeUpdate:(ee,ie)=>{var ce;return(ce=O.current)==null?void 0:ce.call(O,ee,ie)},volume:Y,isMuted:C,seekTarget:R,onSeekHandled:M,compact:w==="sm"}),G&&o.jsxs("div",{className:"absolute inset-x-2 bottom-2 p-2.5 rounded-xl bg-black/95 border border-cyan-500/40 text-[11px] text-white shadow-xl z-30 flex flex-col gap-1.5",children:[o.jsx("p",{className:"text-white/80 leading-snug",children:"Suno protects direct MP4 CDN downloads unless signed in on Suno."}),o.jsxs("div",{className:"flex items-center justify-between gap-2",children:[o.jsxs("a",{href:G,target:"_blank",rel:"noopener noreferrer",className:"px-2.5 py-1 rounded-md bg-cyan-500 text-black font-bold inline-flex items-center gap-1 hover:bg-cyan-400",children:[o.jsx("span",{children:"Download on Suno"}),o.jsx(jt,{className:"w-3 h-3"})]}),o.jsx("button",{type:"button",onClick:()=>he(null),className:"text-white/50 hover:text-white text-[10px] px-1.5 py-0.5",children:"Dismiss"})]})]})]})]}):o.jsxs("div",{className:"relative w-full h-full bg-black",children:[o.jsx("div",{ref:$,className:"w-full h-full absolute inset-0 bg-black"}),o.jsxs("div",{className:"absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 font-bold pointer-events-none flex items-center gap-1 z-10",children:[o.jsx(Ei,{className:"w-3 h-3 text-cyan-400"}),o.jsx("span",{children:"HD Music Video"})]})]})})},Og=({isDarkMode:s})=>o.jsx("footer",{id:"site-social-footer",className:`mt-16 pt-10 pb-8 border-t transition-colors ${s?"border-white/10 bg-black/40":"border-neutral-200 bg-neutral-100/60"}`,children:o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[o.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-6",children:[o.jsxs("div",{className:"text-center md:text-left",children:[o.jsxs("div",{className:"flex items-center justify-center md:justify-start gap-2 mb-1.5",children:[o.jsx("span",{className:"font-black text-lg tracking-wider",children:"DomInNATEly"}),o.jsx("span",{className:"text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full font-bold bg-cyan-400/10 text-cyan-400 border border-cyan-400/20",children:"Official Artist Hub"})]}),o.jsx("p",{className:`text-xs max-w-md ${s?"text-white/60":"text-neutral-600"}`,children:"Please like and subscribe to my YouTube and TikTok channels to support the music and stay updated on every new release!"})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2.5",children:[o.jsxs("a",{id:"footer-youtube-link",href:"https://www.youtube.com/@DomInNATEly?sub_confirmation=1",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-transform active:scale-95 shadow-md shadow-red-600/20",children:[o.jsx(Jl,{className:"w-3.5 h-3.5 fill-current"}),o.jsx("span",{children:"YouTube Channel"}),o.jsx(jt,{className:"w-3 h-3 opacity-70"})]}),Km.map(h=>o.jsxs("a",{id:`footer-social-${h.id}`,href:h.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all ${s?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-200 hover:text-cyan-600"}`,title:h.label,children:[o.jsx("span",{children:h.icon}),o.jsx("span",{children:h.name}),o.jsx(jt,{className:"w-2.5 h-2.5 opacity-50"})]},h.id))]})]}),o.jsxs("div",{className:`mt-8 pt-4 border-t flex flex-col sm:flex-row items-center justify-between text-[11px] gap-2 ${s?"border-white/5 text-white/40":"border-neutral-200 text-neutral-500"}`,children:[o.jsxs("div",{children:["© ",new Date().getFullYear()," DomInNATEly. Built for fans, listeners, and creators."]}),o.jsxs("div",{className:"flex items-center gap-1",children:[o.jsx("span",{children:"Made with passion for high-energy alt-rock & storytelling"}),o.jsx(Jt,{className:"w-3 h-3 text-red-500 fill-red-500 inline"})]})]})]})}),Qm=({isPlaying:s,isDarkMode:h,barCount:c=36,height:d=56,className:k=""})=>{const N=b.useRef(null),Y=b.useRef([]),C=b.useRef([]),w=b.useRef(0);return b.useEffect(()=>{var q;Y.current.length!==c&&(Y.current=Array.from({length:c},()=>.08),C.current=Array.from({length:c},()=>.1));const f=N.current;if(!f)return;const R=f.getContext("2d");if(!R)return;const M=typeof window<"u"&&((q=window.matchMedia)==null?void 0:q.call(window,"(prefers-reduced-motion: reduce)").matches);let _=0;const L=()=>{const P=f.getBoundingClientRect(),K=Math.max(120,Math.floor(P.width)),G=Math.max(24,Math.floor(d)),he=Math.min(window.devicePixelRatio||1,2);(f.width!==K*he||f.height!==G*he)&&(f.width=K*he,f.height=G*he),R.setTransform(he,0,0,he,0,0),R.clearRect(0,0,K,G),s&&!M?w.current+=.07:w.current+=.012;const $=w.current,J=Math.max(2,Math.floor(K/(c*4.5))),le=J*(c-1),Ie=Math.max(2,(K-le)/c),ae=R.createLinearGradient(0,G,0,0);h?(ae.addColorStop(0,"rgba(6, 182, 212, 0.35)"),ae.addColorStop(.55,"rgba(34, 211, 238, 0.85)"),ae.addColorStop(1,"rgba(167, 139, 250, 0.95)")):(ae.addColorStop(0,"rgba(8, 145, 178, 0.35)"),ae.addColorStop(.6,"rgba(6, 182, 212, 0.85)"),ae.addColorStop(1,"rgba(124, 58, 237, 0.9)"));const Me=s?Math.pow((Math.sin($*2.15)+1)*.5,2.2):0,be=s?(Math.sin($*1.13+.7)+1)*.5:0;for(let pe=0;pe<c;pe++){const Ue=pe/Math.max(1,c-1),x=1-Math.abs(Ue-.38)*1.1;let re=.08+.05*Math.sin($*1.2+pe*.35);if(s){const U=(1-Math.min(1,Ue*2.1))*(.35+Me*.58),Z=Math.max(0,x)*(.28+.36*Math.abs(Math.sin($*2.4+pe*.48))+be*.22),ee=Math.max(0,Ue-.35)*(.18+.42*Math.abs(Math.sin($*3.7-pe*.85))),ie=.1*Math.abs(Math.sin($*5.2+pe*1.37));re=Math.min(.96,Math.max(.1,U*.65+Z*.7+ee*.55+ie))}const se=Y.current[pe]??.08,Ee=re>se?.28:.12,T=M&&s?Math.max(.22,x*.68):se+(re-se)*Ee;Y.current[pe]=T;const O=C.current[pe]??T,te=T>=O?T:Math.max(T,O-.012);C.current[pe]=te;const fe=pe*(Ie+J),de=Math.max(3,T*(G-6)),m=G-de,A=Math.min(3,Ie/2);if(R.fillStyle=ae,R.beginPath(),R.moveTo(fe,m+A),R.arcTo(fe,m,fe+Ie,m,A),R.arcTo(fe+Ie,m,fe+Ie,m+de,A),R.lineTo(fe+Ie,G),R.lineTo(fe,G),R.closePath(),R.fill(),s&&te>.14){const U=Math.max(1,G-te*(G-6)-3);R.fillStyle=h?"rgba(224, 242, 254, 0.85)":"rgba(14, 116, 144, 0.85)",R.fillRect(fe,U,Ie,2)}}M||(_=requestAnimationFrame(L))};return L(),()=>{_&&cancelAnimationFrame(_)}},[s,h,c,d]),o.jsx("canvas",{ref:N,style:{height:d},className:`w-full block select-none ${k}`,"aria-label":s?"Animated audio frequency visualizer":"Audio visualizer idle",role:"img"})},Tm=s=>{if(!Number.isFinite(s)||s<0)return"0:00";const h=Math.floor(s/60),c=Math.floor(s%60);return`${h}:${c<10?"0":""}${c}`},qg=({isOpen:s,track:h,isPlaying:c,isDarkMode:d,isFavorite:k,volume:N,isMuted:Y,currentTime:C,duration:w,seekTarget:f,onSeekHandled:R,onSeekTo:M,onTimeUpdate:_,onTogglePlay:L,onPrev:q,onNext:P,onEnded:K,onToggleFavorite:G,onShare:he,onVolumeChange:$,onClose:J})=>{const[le,Ie]=b.useState("video");if(b.useEffect(()=>{if(!s)return;const x=se=>{se.key==="Escape"&&J()};window.addEventListener("keydown",x);const re=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{window.removeEventListener("keydown",x),document.body.style.overflow=re}},[s,J]),!s||!h)return null;const ae=Ze(h),Me=ae==="youtube"?"YouTube Gallery":ae==="suno-unedited"?"Suno Unedited Vocals":"Suno Top Hits",be=w>0?w:h.durationSeconds||180,pe=Math.min(100,Math.max(0,C/be*100)),Ue=Yi(h);return o.jsxs("div",{id:"fullscreen-focus-view",className:"fixed inset-0 z-50 flex flex-col bg-[#050507] text-white overflow-hidden",role:"dialog","aria-modal":"true","aria-label":`Focus view for ${h.title}`,children:[o.jsx("img",{src:h.thumbnail,alt:"","aria-hidden":"true",referrerPolicy:"no-referrer",className:"absolute inset-0 w-full h-full object-cover scale-110 blur-3xl opacity-25 pointer-events-none"}),o.jsx("div",{className:"absolute inset-0 bg-gradient-to-b from-black/80 via-black/75 to-black/95 pointer-events-none"}),o.jsxs("div",{className:"relative z-10 h-16 px-4 sm:px-8 border-b border-white/10 flex items-center justify-between gap-4 shrink-0",children:[o.jsxs("div",{className:"min-w-0 flex items-center gap-3 text-xs text-white/70",children:[o.jsx("span",{className:"font-semibold text-white whitespace-nowrap shrink-0",children:"Focus View"}),o.jsx("span",{"aria-hidden":"true",children:"·"}),o.jsx("span",{className:"truncate",children:Me}),o.jsx("span",{"aria-hidden":"true",className:"hidden sm:inline",children:"·"}),o.jsxs("span",{className:"font-mono tabular-nums hidden sm:inline",children:["#",h.index.toString().padStart(2,"0")]})]}),o.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[o.jsxs("div",{className:"flex items-center p-0.5 rounded-lg bg-white/5 border border-white/10",children:[o.jsxs("button",{type:"button",onClick:()=>Ie("video"),className:`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${le==="video"?"bg-cyan-500 text-black":"text-white/70 hover:text-white"}`,children:[o.jsx(Ei,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Video"})]}),o.jsxs("button",{type:"button",onClick:()=>Ie("artwork"),className:`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${le==="artwork"?"bg-cyan-500 text-black":"text-white/70 hover:text-white"}`,children:[o.jsx(Mi,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Artwork"})]})]}),o.jsxs("button",{type:"button",onClick:J,className:"px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0","aria-label":"Exit Focus View",children:[o.jsx(ha,{className:"w-4 h-4"}),o.jsx("span",{className:"hidden sm:inline",children:"Close"})]})]})]}),o.jsx("div",{className:"relative z-10 flex-1 overflow-y-auto px-4 sm:px-8 py-6",children:o.jsxs("div",{className:"max-w-6xl mx-auto h-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start",children:[o.jsxs("div",{className:"lg:col-span-7 flex flex-col gap-5",children:[o.jsx("div",{className:"w-full flex items-center justify-center",children:le==="video"?o.jsx(Xm,{track:h,isPlaying:c,onPlay:()=>{c||L()},onPause:()=>{c&&L()},onEnded:K,isDarkMode:!0,size:"lg",volume:N,isMuted:Y,onTimeUpdate:_,seekTarget:f,onSeekHandled:R}):o.jsx("div",{className:"w-full max-w-md aspect-square rounded-2xl overflow-hidden border border-white/15 bg-black shadow-2xl",children:o.jsx("img",{src:h.thumbnail,alt:h.title,referrerPolicy:"no-referrer",className:`w-full h-full object-cover ${c?"animate-ken-burns":""}`})})}),o.jsxs("div",{className:"text-center lg:text-left",children:[o.jsx("h2",{className:"text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-balance",children:h.title}),o.jsxs("p",{className:"text-sm text-white/65 mt-1",children:[h.artist,o.jsx("span",{"aria-hidden":"true",children:" · "}),o.jsx("span",{className:"font-mono tabular-nums text-cyan-300",children:h.duration})]})]}),o.jsx("div",{className:"pt-2",children:o.jsx(Qm,{isPlaying:c,isDarkMode:d||!0,barCount:48,height:64})}),o.jsxs("div",{className:"flex flex-col gap-3 pt-1",children:[o.jsxs("div",{className:"flex items-center gap-3 text-xs font-mono tabular-nums text-white/60",children:[o.jsx("span",{className:"w-10 text-right text-cyan-300",children:Tm(C)}),o.jsxs("div",{className:"relative flex-1 h-1.5 rounded-full bg-white/15 cursor-pointer",children:[o.jsx("div",{className:"h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 pointer-events-none",style:{width:`${pe}%`}}),o.jsx("input",{type:"range",min:0,max:be,step:.5,value:Math.min(be,C),onChange:x=>M(parseFloat(x.target.value)),className:"absolute inset-0 w-full h-full opacity-0 cursor-pointer","aria-label":"Seek track position"})]}),o.jsx("span",{className:"w-10",children:Tm(be)})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 pt-1",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("button",{type:"button",onClick:G,className:`px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-colors ${k?"bg-rose-500/20 border-rose-400/50 text-rose-300":"bg-white/5 border-white/10 text-white/80 hover:bg-white/10"}`,children:[o.jsx(Jt,{className:`w-4 h-4 ${k?"fill-current":""}`}),o.jsx("span",{children:k?"Favorited":"Favorite"})]}),o.jsxs("button",{type:"button",onClick:he,className:"px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 border bg-white/5 border-white/10 text-white/80 hover:bg-white/10 transition-colors",children:[o.jsx(Nt,{className:"w-4 h-4 text-cyan-400"}),o.jsx("span",{children:"Share"})]})]}),o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("button",{type:"button",onClick:q,className:"p-2.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors","aria-label":"Previous track",children:o.jsx(Hm,{className:"w-5 h-5 fill-current"})}),o.jsx("button",{type:"button",onClick:L,className:"w-12 h-12 rounded-full bg-white text-black hover:bg-cyan-300 flex items-center justify-center shadow-lg transition-transform active:scale-95","aria-label":c?"Pause":"Play",children:c?o.jsx(wa,{className:"w-5 h-5 fill-current"}):o.jsx(Tt,{className:"w-5 h-5 fill-current translate-x-0.5"})}),o.jsx("button",{type:"button",onClick:P,className:"p-2.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors","aria-label":"Next track",children:o.jsx(Wm,{className:"w-5 h-5 fill-current"})})]}),o.jsxs("div",{className:"hidden sm:flex items-center gap-2 w-32",children:[o.jsx("button",{type:"button",onClick:()=>$(N,!Y),className:"p-1.5 text-white/70 hover:text-white transition-colors","aria-label":Y?"Unmute":"Mute",children:Y||N===0?o.jsx(Gm,{className:"w-4 h-4 text-cyan-400"}):o.jsx(Fm,{className:"w-4 h-4"})}),o.jsx("input",{type:"range",min:0,max:100,value:Y?0:N,onChange:x=>{const re=parseInt(x.target.value,10);$(re,re===0)},className:"w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-cyan-400","aria-label":"Volume"})]})]})]})]}),o.jsx("div",{className:"lg:col-span-5 h-full",children:o.jsxs("div",{className:"rounded-2xl border border-white/10 bg-black/50 backdrop-blur-md p-5 flex flex-col max-h-[calc(100vh-140px)]",children:[o.jsxs("div",{className:"flex items-center gap-2 pb-3 mb-3 border-b border-white/10 text-sm font-semibold text-white",children:[o.jsx(ca,{className:"w-4 h-4 text-cyan-400"}),o.jsx("span",{children:"Lyrics"})]}),Ue?o.jsx(Zl,{lyrics:Ue,title:h.title,artist:h.artist,isDarkMode:!0,maxHeight:"max-h-[calc(100vh-230px)]"}):o.jsx("div",{className:"py-12 text-center text-sm text-white/50",children:"No lyrics available for this track yet."})]})})]})})]})},Lg=({query:s,groups:h,currentTrack:c,isPlaying:d,isFavorite:k,onPlayTrack:N,onToggleFavorite:Y,onOpenLyrics:C,onOpenShare:w,onClearSearch:f})=>{const R=h.reduce((M,_)=>M+_.tracks.length,0);return o.jsxs("section",{className:"w-full space-y-6","aria-label":"Global search results",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-200 dark:border-white/10",children:[o.jsxs("div",{children:[o.jsxs("h1",{className:"text-2xl font-bold tracking-tight text-neutral-900 dark:text-white",children:["Search results for “",s,"”"]}),o.jsxs("p",{className:"text-sm text-neutral-500 dark:text-neutral-400 mt-0.5 tabular-nums",children:[R," ",R===1?"track":"tracks"," across YouTube and Suno playlists"]})]}),o.jsxs("button",{type:"button",onClick:f,className:"px-3.5 py-2 rounded-lg border border-neutral-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-neutral-100 dark:hover:bg-white/10 text-xs font-semibold flex items-center gap-1.5 text-neutral-800 dark:text-neutral-200 transition-colors",children:[o.jsx(ha,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Clear search"})]})]}),R===0?o.jsxs("div",{className:"py-20 text-center rounded-2xl border border-dashed border-neutral-300 dark:border-white/15",children:[o.jsx($l,{className:"w-9 h-9 mx-auto text-neutral-400 dark:text-neutral-500 mb-3"}),o.jsx("p",{className:"text-base font-semibold text-neutral-900 dark:text-white",children:"No matching songs found"}),o.jsx("p",{className:"text-sm text-neutral-500 dark:text-neutral-400 mt-1",children:"Try a different title, lyric line, or style keyword."}),o.jsx("button",{type:"button",onClick:f,className:"mt-4 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-semibold transition-colors",children:"Reset search"})]}):h.filter(M=>M.tracks.length>0).map(M=>o.jsxs("div",{className:"space-y-2",children:[o.jsxs("div",{className:"flex items-baseline justify-between px-1",children:[o.jsx("h2",{className:"text-sm font-semibold text-neutral-900 dark:text-white",children:M.label}),o.jsx("span",{className:"text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400",children:M.tracks.length})]}),o.jsx("div",{className:"divide-y divide-neutral-200 dark:divide-white/10 border border-neutral-200 dark:border-white/10 rounded-xl overflow-hidden bg-white dark:bg-[#0d0d10]",children:M.tracks.map(_=>{const L=Ze(_),q=(c==null?void 0:c.id)===_.id&&Ze(c)===L,P=k(_.id,L);return o.jsxs("div",{onClick:()=>N(_),className:`group flex items-center justify-between gap-3 px-3 sm:px-4 py-2.5 cursor-pointer transition-colors ${q?"bg-cyan-50 dark:bg-cyan-500/12":"hover:bg-neutral-50 dark:hover:bg-white/5"}`,children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[o.jsxs("div",{className:"relative w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-neutral-900",children:[o.jsx("img",{src:_.thumbnail,alt:_.title,referrerPolicy:"no-referrer",className:"w-full h-full object-cover"}),o.jsx("div",{className:`absolute inset-0 bg-black/45 flex items-center justify-center transition-opacity ${q?"opacity-100":"opacity-0 group-hover:opacity-100"}`,children:q&&d?o.jsx(wa,{className:"w-4 h-4 text-cyan-300 fill-current"}):o.jsx(Tt,{className:"w-4 h-4 text-white fill-current translate-x-0.5"})})]}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("p",{className:`text-sm font-semibold truncate ${q?"text-cyan-700 dark:text-cyan-300":"text-neutral-900 dark:text-white"}`,children:_.title}),o.jsxs("p",{className:"text-xs text-neutral-500 dark:text-neutral-400 truncate",children:[_.artist,o.jsx("span",{"aria-hidden":"true",children:" · "}),o.jsx("span",{children:M.label}),o.jsx("span",{"aria-hidden":"true",children:" · "}),o.jsxs("span",{className:"font-mono tabular-nums",children:["#",_.index]})]})]})]}),o.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[o.jsx("span",{className:"hidden sm:inline text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400 mr-2",children:_.duration}),o.jsx("button",{type:"button",onClick:K=>{K.stopPropagation(),Y(_.id,L)},className:`p-2 rounded-lg transition-colors ${P?"text-rose-500":"text-neutral-400 hover:text-rose-500 hover:bg-neutral-100 dark:hover:bg-white/10"}`,"aria-label":P?`Remove ${_.title} from favorites`:`Add ${_.title} to favorites`,children:o.jsx(Jt,{className:`w-4 h-4 ${P?"fill-current":""}`})}),o.jsx("button",{type:"button",onClick:K=>{K.stopPropagation(),C(_)},className:"p-2 rounded-lg text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors","aria-label":`View lyrics for ${_.title}`,children:o.jsx(ca,{className:"w-4 h-4"})}),o.jsx("button",{type:"button",onClick:K=>{K.stopPropagation(),w(_)},className:"p-2 rounded-lg text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors","aria-label":`Share ${_.title}`,children:o.jsx(Nt,{className:"w-4 h-4"})})]})]},`${L}-${_.id}-${_.index}`)})})]},M.source))]})},Hg=s=>s==="youtube"?"YouTube Gallery":s==="suno-unedited"?"Unedited Vocals":"Suno Top Hits",Ym=({mode:s,tracks:h,currentTrack:c,isPlaying:d,isFavorite:k,onPlayTrack:N,onPlayAll:Y,onShuffle:C,onToggleFavorite:w,onOpenLyrics:f,onOpenShare:R,onClearCollection:M,onBrowseYouTube:_})=>{const L=s==="favorites",q=L?"Favorites":"Recently Played",P=L?"Songs you hearted across YouTube and Suno, saved on this device.":"Your latest listening history across every playlist, newest first.";return o.jsxs("section",{className:"w-full space-y-6","aria-label":q,children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-neutral-200 dark:border-white/10",children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-xs font-medium text-cyan-600 dark:text-cyan-400 mb-1",children:"Your Library"}),o.jsx("h1",{className:"text-3xl font-bold tracking-tight text-neutral-900 dark:text-white",children:q}),o.jsxs("p",{className:"text-sm text-neutral-500 dark:text-neutral-400 mt-1",children:[P,h.length>0&&o.jsxs(o.Fragment,{children:[o.jsx("span",{"aria-hidden":"true",children:" · "}),o.jsxs("span",{className:"font-mono tabular-nums",children:[h.length," ",h.length===1?"track":"tracks"]})]})]})]}),h.length>0&&o.jsxs("div",{className:"flex flex-wrap items-center gap-2 shrink-0",children:[o.jsxs("button",{type:"button",onClick:Y,className:"px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap",children:[o.jsx(Tt,{className:"w-3.5 h-3.5 fill-current"}),o.jsx("span",{children:"Play all"})]}),o.jsxs("button",{type:"button",onClick:C,className:"px-3.5 py-2 rounded-lg border border-neutral-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-neutral-100 dark:hover:bg-white/10 text-xs font-semibold text-neutral-800 dark:text-neutral-100 flex items-center gap-1.5 transition-colors whitespace-nowrap",children:[o.jsx(Xl,{className:"w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400"}),o.jsx("span",{children:"Shuffle"})]}),o.jsxs("button",{type:"button",onClick:M,className:"px-3 py-2 rounded-lg border border-neutral-200 dark:border-white/10 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-500/40 flex items-center gap-1.5 transition-colors whitespace-nowrap",children:[o.jsx(mg,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Clear"})]})]})]}),h.length===0?o.jsxs("div",{className:"py-20 px-6 text-center rounded-2xl border border-dashed border-neutral-300 dark:border-white/15",children:[L?o.jsx(Jt,{className:"w-9 h-9 mx-auto text-neutral-400 dark:text-neutral-500 mb-3"}):o.jsx(Kl,{className:"w-9 h-9 mx-auto text-neutral-400 dark:text-neutral-500 mb-3"}),o.jsx("h2",{className:"text-base font-semibold text-neutral-900 dark:text-white",children:L?"No favorites yet":"No listening history yet"}),o.jsx("p",{className:"text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-sm mx-auto",children:L?"Tap the heart icon on any song to build your personal favorites queue.":"Play any song from YouTube or Suno and it will appear here automatically."}),o.jsx("button",{type:"button",onClick:_,className:"mt-5 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-semibold transition-colors",children:"Browse songs"})]}):o.jsx("div",{className:"divide-y divide-neutral-200 dark:divide-white/10 border border-neutral-200 dark:border-white/10 rounded-xl overflow-hidden bg-white dark:bg-[#0d0d10]",children:h.map((K,G)=>{const he=Ze(K),$=(c==null?void 0:c.id)===K.id&&Ze(c)===he,J=k(K.id,he);return o.jsxs("div",{onClick:()=>N(K),className:`group flex items-center justify-between gap-3 px-3 sm:px-4 py-2.5 cursor-pointer transition-colors ${$?"bg-cyan-50 dark:bg-cyan-500/12":"hover:bg-neutral-50 dark:hover:bg-white/5"}`,children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[o.jsx("span",{className:"w-6 text-center text-xs font-mono tabular-nums text-neutral-400 shrink-0",children:$&&d?"▶":G+1}),o.jsxs("div",{className:"relative w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-neutral-900",children:[o.jsx("img",{src:K.thumbnail,alt:K.title,referrerPolicy:"no-referrer",className:"w-full h-full object-cover"}),o.jsx("div",{className:`absolute inset-0 bg-black/45 flex items-center justify-center transition-opacity ${$?"opacity-100":"opacity-0 group-hover:opacity-100"}`,children:$&&d?o.jsx(wa,{className:"w-4 h-4 text-cyan-300 fill-current"}):o.jsx(Tt,{className:"w-4 h-4 text-white fill-current translate-x-0.5"})})]}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("p",{className:`text-sm font-semibold truncate ${$?"text-cyan-700 dark:text-cyan-300":"text-neutral-900 dark:text-white"}`,children:K.title}),o.jsxs("p",{className:"text-xs text-neutral-500 dark:text-neutral-400 truncate",children:[K.artist,o.jsx("span",{"aria-hidden":"true",children:" · "}),o.jsx("span",{children:Hg(he)})]})]})]}),o.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[o.jsx("span",{className:"hidden sm:inline text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400 mr-2",children:K.duration}),o.jsx("button",{type:"button",onClick:le=>{le.stopPropagation(),w(K.id,he)},className:`p-2 rounded-lg transition-colors ${J?"text-rose-500":"text-neutral-400 hover:text-rose-500 hover:bg-neutral-100 dark:hover:bg-white/10"}`,"aria-label":J?`Remove ${K.title} from favorites`:`Favorite ${K.title}`,children:o.jsx(Jt,{className:`w-4 h-4 ${J?"fill-current":""}`})}),o.jsx("button",{type:"button",onClick:le=>{le.stopPropagation(),f(K)},className:"p-2 rounded-lg text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors","aria-label":`Lyrics for ${K.title}`,children:o.jsx(ca,{className:"w-4 h-4"})}),o.jsx("button",{type:"button",onClick:le=>{le.stopPropagation(),R(K)},className:"p-2 rounded-lg text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors","aria-label":`Share ${K.title}`,children:o.jsx(Nt,{className:"w-4 h-4"})})]})]},`${s}-${he}-${K.id}-${G}`)})})]})},Mm="dominnately_favorites_v1",Em="dominnately_recent_v1",Cm="dominnately_last_session_v1",Wg=30;function fu(s,h){if(typeof window>"u")return h;try{const c=window.localStorage.getItem(s);return c?JSON.parse(c):h}catch{return h}}function yu(s,h){if(!(typeof window>"u"))try{window.localStorage.setItem(s,JSON.stringify(h))}catch{}}function Fg(){const[s,h]=b.useState(()=>fu(Mm,[])),[c,d]=b.useState(()=>fu(Em,[])),[k,N]=b.useState(()=>fu(Cm,null));b.useEffect(()=>{yu(Mm,s)},[s]),b.useEffect(()=>{yu(Em,c)},[c]),b.useEffect(()=>{k&&yu(Cm,k)},[k]);const Y=b.useCallback((_,L)=>s.includes(Lt(_,L)),[s]),C=b.useCallback((_,L)=>{const q=Lt(_,L);h(P=>P.includes(q)?P.filter(K=>K!==q):[q,...P])},[]),w=b.useCallback((_,L)=>{const q=Lt(_,L),P=Date.now();d(K=>{const G=K.filter(he=>he.key!==q);return[{key:q,id:_,source:L,playedAt:P},...G].slice(0,Wg)}),N(K=>({id:_,source:L,positionSeconds:K&&K.id===_&&K.source===L?K.positionSeconds:0,updatedAt:P}))},[]),f=b.useCallback((_,L,q)=>{!Number.isFinite(q)||q<0||N({id:_,source:L,positionSeconds:Math.floor(q),updatedAt:Date.now()})},[]),R=b.useCallback(()=>{d([])},[]),M=b.useCallback(()=>{h([])},[]);return{favoriteKeys:s,recentEntries:c,lastSession:k,isFavorite:Y,toggleFavorite:C,recordPlayed:w,updateSessionPosition:f,clearRecent:R,clearFavorites:M}}const Jm="dominnately_suno_sync_v2";function Gg(s){const h=Math.round(Number(s)||0),c=Math.floor(h/60),d=h%60;return`${c}:${d<10?"0":""}${d}`}function Kg(s,h,c){var M;const d=(s==null?void 0:s.clip)||s,k=(d==null?void 0:d.metadata)||{},N=Math.round(Number(k.duration)||0),C=(typeof k.tags=="string"?k.tags:"").split(",").map(_=>_.trim()).filter(Boolean),f=Array.isArray(d==null?void 0:d.media_urls)&&((M=d.media_urls[0])==null?void 0:M.url)||(d==null?void 0:d.audio_url)||`https://d2lwuy8qc234o3.cloudfront.net/1/clip/${d.id}.m4a`,R=(d==null?void 0:d.video_url)||`https://cdn1.suno.ai/${d.id}.mp4`;return{id:d.id,title:d.title||"Untitled",artist:d.display_name||(c==null?void 0:c.user_display_name)||"Nate M. AKA  (@DomInNATEly)",handle:d.handle||(c==null?void 0:c.user_handle)||"dominnately",index:h+1,image:d.image_large_url||d.image_url||"",audioUrl:f,videoUrl:R,embedUrl:`https://suno.com/embed/${d.id}`,sunoUrl:`https://suno.com/song/${d.id}`,duration:N,durationFormatted:Gg(N),tags:C,lyrics:k.prompt||""}}function Bm(s,h){const c=new Set(s.map(k=>k.id));let d=0;if(h.length>0){for(const N of h)c.has(N.id)||d++;return{merged:h.map((N,Y)=>({...N,index:Y+1})),added:d}}return{merged:s,added:0}}function $g(){const s={hitsInfo:Wn,hitsTracks:Co,uneditedInfo:Fl,uneditedTracks:Si,lastCheckedAt:0};if(typeof window>"u")return s;try{const h=window.localStorage.getItem(Jm);if(!h)return s;const c=JSON.parse(h),d=Array.isArray(c.hitsTracks)&&c.hitsTracks.length>=Co.length?c.hitsTracks:Co,k=Array.isArray(c.uneditedTracks)&&c.uneditedTracks.length>=Si.length?c.uneditedTracks:Si;return{hitsInfo:{...c.hitsInfo||Wn,totalTracks:d.length,totalDurationSeconds:d.reduce((N,Y)=>N+(Y.duration||0),0)},hitsTracks:d,uneditedInfo:{...c.uneditedInfo||Fl,totalTracks:k.length,totalDurationSeconds:k.reduce((N,Y)=>N+(Y.duration||0),0)},uneditedTracks:k,lastCheckedAt:typeof c.lastCheckedAt=="number"?c.lastCheckedAt:0}}catch{return s}}async function Um(s){var N;let h=1,c=null;const d=[];for(;h<=10;){const Y=await fetch(`https://studio-api.prod.suno.com/api/playlist/${s}/?page=${h}`);if(!Y.ok)throw new Error(`HTTP ${Y.status}`);const C=await Y.json();c||(c=C);const w=Array.isArray(C==null?void 0:C.playlist_clips)?C.playlist_clips:[];if(w.length===0||(d.push(...w),d.length>=((C==null?void 0:C.num_total_results)||w.length)||w.length<50))break;h++}const k=d.map((Y,C)=>Kg(Y,C,c));return{info:{id:(c==null?void 0:c.id)||s,name:c==null?void 0:c.name,description:(c==null?void 0:c.description)||"",cover:(c==null?void 0:c.image_url)||((N=k[0])==null?void 0:N.image)||"",user_display_name:(c==null?void 0:c.user_display_name)||"Nate M. AKA  (@DomInNATEly)",user_handle:(c==null?void 0:c.user_handle)||"dominnately",url:`https://suno.com/playlist/${(c==null?void 0:c.id)||s}`},tracks:k}}async function Xg(s){try{const[h,c]=await Promise.all([Um(Wn.id),Um(Fl.id)]),d=Bm(s.hitsTracks,h.tracks),k=Bm(s.uneditedTracks,c.tracks),N={hitsInfo:{...s.hitsInfo,...h.info,name:h.info.name||s.hitsInfo.name,cover:h.info.cover||s.hitsInfo.cover,totalTracks:d.merged.length,totalDurationSeconds:d.merged.reduce((C,w)=>C+(w.duration||0),0)},hitsTracks:d.merged,uneditedInfo:{...s.uneditedInfo,...c.info,name:c.info.name||s.uneditedInfo.name,cover:c.info.cover||s.uneditedInfo.cover,totalTracks:k.merged.length,totalDurationSeconds:k.merged.reduce((C,w)=>C+(w.duration||0),0)},uneditedTracks:k.merged,lastCheckedAt:Date.now()};try{window.localStorage.setItem(Jm,JSON.stringify(N))}catch{}const Y=d.added+k.added;return Y>0?{catalog:N,addedHits:d.added,addedUnedited:k.added,totalAdded:Y,status:"updated",message:`Found ${Y} new ${Y===1?"song":"songs"} on Suno`}:{catalog:N,addedHits:0,addedUnedited:0,totalAdded:0,status:"up-to-date",message:"Both Suno playlists are up to date"}}catch{return{catalog:s,addedHits:0,addedUnedited:0,totalAdded:0,status:"error",message:"Could not reach Suno API from this browser"}}}function Qg(){const[s,h]=b.useState(()=>{var p;if(typeof window<"u")try{const z=(p=window.localStorage)==null?void 0:p.getItem("dominnately_theme");if(z)return z==="dark"}catch{return!0}return!0}),[c,d]=b.useState("youtube"),[k,N]=b.useState(!1),[Y,C]=b.useState(""),w=b.useRef(null),[f,R]=b.useState(()=>$g()),[M,_]=b.useState(!1),[L,q]=b.useState(null),[P,K]=b.useState("idle"),{favoriteKeys:G,recentEntries:he,lastSession:$,isFavorite:J,toggleFavorite:le,recordPlayed:Ie,updateSessionPosition:ae,clearRecent:Me,clearFavorites:be}=Fg(),[pe,Ue]=b.useState(()=>typeof window<"u"?window.innerWidth>=1280:!1);b.useEffect(()=>{const p=()=>Ue(window.innerWidth>=1280);return window.addEventListener("resize",p),()=>window.removeEventListener("resize",p)},[]);const[x,re]=b.useState(qt[0]||null),[se,Ee]=b.useState(!1),[T,O]=b.useState(!1),[te,fe]=b.useState("video"),[de,m]=b.useState(()=>{try{const p=localStorage.getItem("dominately_stage_size");if(p==="sm"||p==="md"||p==="lg")return p}catch{}return"sm"}),A=p=>{m(p);try{localStorage.setItem("dominately_stage_size",p)}catch{}},[U,Z]=b.useState(()=>f.hitsTracks[0]||null),[ee,ie]=b.useState(""),[ce,ke]=b.useState("playlist"),[je,Yt]=b.useState("all"),[ze,pt]=b.useState("grid"),[X,Le]=b.useState(null),[at,Zt]=b.useState(null),[Et,wt]=b.useState(null),[Ta,At]=b.useState(0),[ma,va]=b.useState(0),[xn,Pe]=b.useState(null),[Ya,kn]=b.useState(80),[Ma,fa]=b.useState(!1),Pt=b.useRef({key:"",time:0}),_e=b.useRef(!1);b.useEffect(()=>{var p;try{(p=window.localStorage)==null||p.setItem("dominnately_theme",s?"dark":"light")}catch{}s?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[s]),b.useEffect(()=>{const p=z=>{var Ke,ea;if(z.metaKey||z.ctrlKey||z.altKey)return;const F=z.target,ye=F&&(F.tagName==="INPUT"||F.tagName==="TEXTAREA"||F.tagName==="SELECT"||F.isContentEditable);z.key==="/"&&!ye&&!T?(z.preventDefault(),(Ke=w.current)==null||Ke.focus()):z.key==="Escape"&&document.activeElement===w.current&&(C(""),(ea=w.current)==null||ea.blur())};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[T]);const Ct=b.useMemo(()=>f.hitsTracks.map(p=>mu(p,"suno")),[f.hitsTracks]),Bt=b.useMemo(()=>f.uneditedTracks.map(p=>mu(p,"suno-unedited")),[f.uneditedTracks]),ft=b.useMemo(()=>{const p=new Map;for(const z of qt)p.set(Lt(z.id,"youtube"),z);for(const z of Ct)p.set(Lt(z.id,"suno"),z);for(const z of Bt)p.set(Lt(z.id,"suno-unedited"),z);return p},[Ct,Bt]),it=b.useCallback((p,z)=>z?ft.get(Lt(p,z))||null:ft.get(Lt(p,"youtube"))||ft.get(Lt(p,"suno"))||ft.get(Lt(p,"suno-unedited"))||null,[ft]);b.useEffect(()=>{if(_e.current)return;_e.current=!0;const p=Tg();if(p.trackId){const z=it(p.trackId,p.source);if(z){const F=Ze(z);if(d(F),re(z),Ee(!1),z.isSuno){const Ke=(F==="suno-unedited"?f.uneditedTracks:f.hitsTracks).find(ea=>ea.id===z.id);Ke&&Z(Ke)}p.startSeconds&&p.startSeconds>0&&(At(p.startSeconds),Pe(p.startSeconds)),va(z.durationSeconds||0);return}}if(p.tab&&d(p.tab),$!=null&&$.id){const z=it($.id,$.source);if(z){if(re(z),Ee(!1),z.isSuno){const ye=($.source==="suno-unedited"?f.uneditedTracks:f.hitsTracks).find(Ke=>Ke.id===z.id);ye&&Z(ye)}$.positionSeconds>0&&(At($.positionSeconds),Pe($.positionSeconds),Pt.current={key:Lt(z.id,$.source),time:$.positionSeconds}),va(z.durationSeconds||0)}}},[it,$,f.hitsTracks,f.uneditedTracks]);const tt=b.useMemo(()=>G.map(p=>ft.get(p)).filter(p=>!!p),[G,ft]),He=b.useMemo(()=>he.map(p=>ft.get(p.key)).filter(p=>!!p),[he,ft]),Uo=b.useMemo(()=>{const p=Y.trim().toLowerCase();if(!p)return[];const z=F=>F.title.toLowerCase().includes(p)||F.artist.toLowerCase().includes(p)||F.featuredLyrics&&F.featuredLyrics.toLowerCase().includes(p)||F.description&&F.description.toLowerCase().includes(p)||F.tags.some(ye=>ye.toLowerCase().includes(p));return[{source:"youtube",label:"YouTube Gallery",tracks:qt.filter(z)},{source:"suno",label:"Suno Top Hits",tracks:Ct.filter(z)},{source:"suno-unedited",label:"Unedited Vocals",tracks:Bt.filter(z)}]},[Y,Ct,Bt]),zo=b.useMemo(()=>{const p=c==="suno-unedited"?f.uneditedTracks:f.hitsTracks;if(x!=null&&x.isSuno){const z=p.find(Ke=>Ke.id===x.id);if(z)return z;const F=f.hitsTracks.find(Ke=>Ke.id===x.id);if(F)return F;const ye=f.uneditedTracks.find(Ke=>Ke.id===x.id);if(ye)return ye}return U},[x,U,c,f]),In=b.useCallback((p,z)=>{if(At(p),z>0&&va(z),x&&Number.isFinite(p)&&p>=0){const F=Ze(x),ye=Lt(x.id,F);(Pt.current.key!==ye||Math.abs(p-Pt.current.time)>=5)&&(Pt.current={key:ye,time:p},ae(x.id,F,p))}},[x,ae]),xa=b.useCallback(p=>{if(At(p),Pe(p),x){const z=Ze(x);Pt.current={key:Lt(x.id,z),time:p},ae(x.id,z,p)}},[x,ae]),ka=b.useCallback((p,z)=>{kn(p),fa(z)},[]),Xe=b.useCallback(p=>{const z=Ze(p);if(re(p),Ee(!0),At(0),va(p.durationSeconds||0),Pt.current={key:Lt(p.id,z),time:0},Ie(p.id,z),Yg(p.id,z),p.isSuno){const ye=(z==="suno-unedited"?f.uneditedTracks:f.hitsTracks).find(Ke=>Ke.id===p.id);ye&&Z(ye)}},[Ie,f.hitsTracks,f.uneditedTracks]),rt=b.useCallback(p=>{(x==null?void 0:x.id)===p.id&&Ze(x)===Ze(p)?Ee(F=>!F):Xe(p)},[x,Xe]),Ut=b.useCallback((p,z=c==="suno-unedited"?"suno-unedited":"suno")=>{Z(p);const F=mu(p,z);(x==null?void 0:x.id)===F.id&&(x==null?void 0:x.sunoPlaylistKey)===z?Ee(Ke=>!Ke):Xe(F)},[c,x,Xe]),Ia=b.useCallback(async()=>{if(M)return;_(!0),q(null),K("idle");const p=await Xg(f);R(p.catalog),K(p.status),q(p.message),_(!1)},[M,f]),ut=b.useMemo(()=>{let p=[...qt];if(ee.trim()!==""){const z=ee.toLowerCase().trim();p=p.filter(F=>F.title.toLowerCase().includes(z)||F.artist.toLowerCase().includes(z)||F.featuredLyrics&&F.featuredLyrics.toLowerCase().includes(z)||F.tags.some(ye=>ye.toLowerCase().includes(z))||F.description&&F.description.toLowerCase().includes(z))}return je!=="all"&&(p=p.filter(z=>z.category===je)),p.sort((z,F)=>{switch(ce){case"playlist":return z.index-F.index;case"newest":return F.index-z.index;case"duration-desc":return F.durationSeconds-z.durationSeconds;case"duration-asc":return z.durationSeconds-F.durationSeconds;case"title-asc":return z.title.localeCompare(F.title);case"title-desc":return F.title.localeCompare(z.title);default:return z.index-F.index}}),p},[ee,je,ce]),ya=b.useMemo(()=>c==="favorites"&&tt.length>0?tt:c==="recent"&&He.length>0?He:x!=null&&x.isSuno?x.sunoPlaylistKey==="suno-unedited"?Bt:Ct:c==="suno-unedited"?Bt:c==="suno"?Ct:ut.length>0?ut:qt,[c,tt,He,x==null?void 0:x.isSuno,x==null?void 0:x.sunoPlaylistKey,Ct,Bt,ut]),Ea=b.useCallback(()=>{const p=ya;if(!x||p.length===0)return;const z=p.findIndex(ye=>ye.id===x.id&&Ze(ye)===Ze(x)),F=z===-1||z>=p.length-1?0:z+1;Xe(p[F])},[ya,x,Xe]),Ca=b.useCallback(()=>{const p=ya;if(!x||p.length===0)return;const z=p.findIndex(ye=>ye.id===x.id&&Ze(ye)===Ze(x)),F=z<=0?p.length-1:z-1;Xe(p[F])},[ya,x,Xe]),Gn=()=>{ut.length>0&&Xe(ut[0])},Kn=()=>{if(ut.length>0){const p=Math.floor(Math.random()*ut.length);Xe(ut[p])}},W=b.useMemo(()=>{if(Y.trim()!=="")return"Search";switch(c){case"youtube":return"YouTube Gallery";case"suno":return"Suno Top Hits";case"suno-unedited":return"Unedited Vocals";case"socials":return"Socials Feed";case"favorites":return"Favorites";case"recent":return"Recently Played";default:return"DomInNATEly"}},[c,Y]),Q=p=>{d(p),C(""),window.scrollTo({top:0,behavior:"smooth"})},H=x||(c==="suno-unedited"?Bt[0]:c==="suno"?Ct[0]:qt[0]),De=c==="suno-unedited"?f.uneditedInfo.url:f.hitsInfo.url,Ht=x?J(x.id,Ze(x)):!1;return o.jsxs("div",{className:`min-h-screen font-outfit transition-colors duration-200 ${s?"bg-[#050507] text-white":"bg-neutral-50 text-neutral-900"}`,children:[o.jsx(xg,{activePage:c,onSelectPage:Q,counts:{youtube:qt.length,suno:f.hitsTracks.length,sunoUnedited:f.uneditedTracks.length,favorites:tt.length,recent:He.length},sunoPlaylistUrl:De,isDarkMode:s,onToggleDarkMode:()=>h(!s),isSyncingSuno:M,sunoSyncMessage:L,sunoSyncStatus:P,onCheckSunoUpdates:Ia,isMobileOpen:k,onCloseMobile:()=>N(!1)}),o.jsxs("div",{className:"lg:pl-60 min-h-screen flex flex-col",children:[o.jsxs("header",{className:"sticky top-0 z-20 h-16 border-b border-neutral-200 dark:border-white/10 bg-white/85 dark:bg-[#050507]/85 backdrop-blur-xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4",children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[o.jsx("button",{type:"button",onClick:()=>N(!0),className:"lg:hidden p-2 -ml-2 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors","aria-label":"Open navigation menu",children:o.jsx(Wp,{className:"w-5 h-5"})}),o.jsx("span",{className:"text-sm font-semibold text-neutral-900 dark:text-white truncate",children:W})]}),o.jsxs("div",{className:"flex-1 max-w-md relative",children:[o.jsx($l,{className:"w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"}),o.jsx("input",{ref:w,id:"global-search-input",type:"text",value:Y,onChange:p=>C(p.target.value),placeholder:"Search all songs and lyrics... ( / )",className:"w-full h-9 pl-9 pr-8 rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-100/80 dark:bg-white/5 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-none focus:border-cyan-500 dark:focus:border-cyan-400 transition-colors","aria-label":"Search across YouTube and both Suno playlists"}),Y&&o.jsx("button",{type:"button",onClick:()=>C(""),className:"absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-neutral-400 hover:text-neutral-800 dark:hover:text-white","aria-label":"Clear search",children:o.jsx(ha,{className:"w-3.5 h-3.5"})})]}),o.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[o.jsxs("button",{id:"header-focus-view-btn",type:"button",onClick:()=>O(!0),className:"h-9 px-3 rounded-lg border border-neutral-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-neutral-100 dark:hover:bg-white/10 text-xs font-medium text-neutral-800 dark:text-neutral-100 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0",title:"Open Fullscreen Focus View",children:[o.jsx(Wl,{className:"w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400"}),o.jsx("span",{className:"hidden sm:inline",children:"Focus View"})]}),o.jsxs("button",{id:"header-share-btn",type:"button",onClick:()=>Le(x||qt[0]),className:"h-9 px-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0",title:"Share current song",children:[o.jsx(Nt,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden sm:inline",children:"Share"})]})]})]}),o.jsxs("main",{className:"flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-36",children:[o.jsxs("div",{className:"xl:grid xl:grid-cols-12 xl:gap-8 items-start",children:[o.jsx("div",{className:de==="sm"?"xl:col-span-8 2xl:col-span-9 transition-all duration-300":de==="md"?"xl:col-span-7 2xl:col-span-8 transition-all duration-300":"xl:col-span-6 transition-all duration-300",children:Y.trim()!==""?o.jsx(Lg,{query:Y.trim(),groups:Uo,currentTrack:x,isPlaying:se,isFavorite:J,onPlayTrack:rt,onToggleFavorite:le,onOpenLyrics:p=>wt(p),onOpenShare:p=>Le(p),onClearSearch:()=>C("")}):c==="favorites"?o.jsx(Ym,{mode:"favorites",tracks:tt,currentTrack:x,isPlaying:se,isFavorite:J,onPlayTrack:rt,onPlayAll:()=>tt[0]&&Xe(tt[0]),onShuffle:()=>{tt.length>0&&Xe(tt[Math.floor(Math.random()*tt.length)])},onToggleFavorite:le,onOpenLyrics:p=>wt(p),onOpenShare:p=>Le(p),onClearCollection:be,onBrowseYouTube:()=>Q("youtube")}):c==="recent"?o.jsx(Ym,{mode:"recent",tracks:He,currentTrack:x,isPlaying:se,isFavorite:J,onPlayTrack:rt,onPlayAll:()=>He[0]&&Xe(He[0]),onShuffle:()=>{He.length>0&&Xe(He[Math.floor(Math.random()*He.length)])},onToggleFavorite:le,onOpenLyrics:p=>wt(p),onOpenShare:p=>Le(p),onClearCollection:Me,onBrowseYouTube:()=>Q("youtube")}):c==="socials"?o.jsx(Rg,{isDarkMode:s,onSwitchToYouTube:()=>Q("youtube"),onSwitchToSuno:()=>Q("suno")}):c==="suno"||c==="suno-unedited"?o.jsx(_g,{isDarkMode:s,playlistKey:c,playlistInfo:c==="suno-unedited"?f.uneditedInfo:f.hitsInfo,tracks:c==="suno-unedited"?f.uneditedTracks:f.hitsTracks,currentTrack:zo,isPlaying:se&&!!(x!=null&&x.isSuno),onPlayTrack:p=>Ut(p,c),onTogglePlayPause:()=>Ee(p=>!p),onTrackChange:p=>Ut(p,c),onSwitchSunoPlaylist:p=>Q(p),isFavorite:J,onToggleFavorite:p=>le(p.id,c),onCheckSunoUpdates:Ia,isSyncingSuno:M,otherPlaylistLabel:c==="suno"?f.uneditedInfo.name:f.hitsInfo.name,otherPlaylistCount:c==="suno"?f.uneditedTracks.length:f.hitsTracks.length}):o.jsxs(o.Fragment,{children:[o.jsx("section",{id:"youtube-hero-banner",className:`relative overflow-hidden rounded-2xl border mb-7 p-6 sm:p-8 transition-colors ${s?"bg-gradient-to-br from-neutral-900/90 via-[#0a0a0d] to-neutral-950 border-white/10 shadow-xl":"bg-gradient-to-br from-red-50/60 via-white to-neutral-50 border-neutral-200 shadow-sm"}`,children:o.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8",children:[o.jsx("div",{className:"relative shrink-0",children:o.jsx("div",{className:"w-40 h-40 sm:w-48 sm:h-48 rounded-xl overflow-hidden shadow-xl border border-white/10 bg-neutral-900",children:o.jsx("img",{src:qn.cover,alt:qn.name,className:"w-full h-full object-cover"})})}),o.jsxs("div",{className:"flex-1 text-center md:text-left flex flex-col justify-between min-w-0",children:[o.jsxs("div",{children:[o.jsxs("p",{className:`text-xs font-medium mb-2 ${s?"text-red-400":"text-red-600"}`,children:[o.jsx("span",{children:"Official YouTube Playlist"}),o.jsx("span",{"aria-hidden":"true",className:"mx-1.5 opacity-50",children:"·"}),o.jsxs("span",{className:`font-mono tabular-nums ${s?"text-white/70":"text-neutral-600"}`,children:[qt.length," tracks"]}),o.jsx("span",{"aria-hidden":"true",className:"mx-1.5 opacity-50",children:"·"}),o.jsx("span",{className:`font-mono tabular-nums ${s?"text-white/70":"text-neutral-600"}`,children:qn.totalDurationFormatted})]}),o.jsx("h1",{className:"text-3xl sm:text-4xl font-bold tracking-tight leading-tight",children:qn.name}),o.jsx("p",{className:`mt-1.5 text-sm font-medium ${s?"text-white/75":"text-neutral-700"}`,children:qn.channel}),o.jsxs("p",{className:`mt-3 text-sm max-w-2xl leading-relaxed ${s?"text-white/65":"text-neutral-600"}`,children:[qn.description," Full-length studio recordings, explosive remixes, and introspective anthems."]})]}),o.jsxs("div",{className:"mt-5 flex flex-wrap items-center justify-center md:justify-start gap-2.5",children:[o.jsxs("button",{id:"youtube-hero-play-all-btn",type:"button",onClick:Gn,className:"px-5 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-black font-semibold text-sm flex items-center gap-2 transition-colors active:scale-95 whitespace-nowrap",children:[o.jsx(Tt,{className:"w-4 h-4 fill-current"}),o.jsx("span",{children:"Play All"})]}),o.jsxs("button",{id:"youtube-hero-shuffle-btn",type:"button",onClick:Kn,className:`px-4 py-2 rounded-lg border text-sm font-medium flex items-center gap-2 transition-colors active:scale-95 whitespace-nowrap ${s?"bg-white/5 border-white/10 text-white hover:text-cyan-300 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[o.jsx(Xl,{className:"w-4 h-4 text-cyan-400"}),o.jsx("span",{children:"Shuffle"})]}),o.jsxs("a",{id:"youtube-open-official-btn",href:qn.playlistUrl,target:"_blank",rel:"noopener noreferrer",className:`px-4 py-2 rounded-lg border text-sm font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${s?"bg-white/5 border-white/10 text-white/80 hover:text-red-400 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[o.jsx("span",{children:"Open YouTube Playlist"}),o.jsx(jt,{className:"w-3.5 h-3.5 opacity-60"})]})]})]})]})}),o.jsxs("div",{className:"flex items-center justify-between gap-3 mb-4",children:[o.jsxs("p",{className:`text-sm font-medium tabular-nums ${s?"text-white/60":"text-neutral-600"}`,children:["Showing ",ut.length," of ",qt.length," tracks"]}),o.jsxs("div",{className:`flex items-center gap-1 p-1 rounded-lg border ${s?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-100"}`,children:[o.jsxs("button",{id:"view-mode-grid",type:"button",onClick:()=>pt("grid"),className:`p-1.5 px-2.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${ze==="grid"?"bg-cyan-500 text-black font-semibold":s?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,"aria-label":"Grid View",children:[o.jsx(_m,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden sm:inline",children:"Grid"})]}),o.jsxs("button",{id:"view-mode-list",type:"button",onClick:()=>pt("list"),className:`p-1.5 px-2.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${ze==="list"?"bg-cyan-500 text-black font-semibold":s?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,"aria-label":"List View",children:[o.jsx(Rm,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden sm:inline",children:"List"})]})]})]}),o.jsx(Ig,{searchQuery:ee,onSearchChange:ie,sortField:ce,onSortChange:ke,selectedCategory:je,onCategoryChange:Yt,totalResults:ut.length,totalTracks:qt.length,isDarkMode:s}),ut.length>0?ze==="grid"?o.jsx("div",{id:"tracks-grid-container",className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",children:ut.map(p=>o.jsx(kg,{track:p,isPlaying:se,isCurrentTrack:(x==null?void 0:x.id)===p.id&&Ze(x)==="youtube",isFavorite:J(p.id,"youtube"),onToggleFavorite:z=>le(z.id,"youtube"),onPlay:rt,onOpenShare:z=>Le(z),onOpenDetails:z=>Zt(z),onOpenLyrics:z=>wt(z),isDarkMode:s},`${p.id}-${p.index}`))}):o.jsx("div",{id:"tracks-list-container",className:`divide-y border rounded-xl overflow-hidden ${s?"divide-white/10 border-white/10 bg-[#0d0d10]":"divide-neutral-200 border-neutral-200 bg-white"}`,children:ut.map(p=>{const z=(x==null?void 0:x.id)===p.id&&Ze(x)==="youtube",F=J(p.id,"youtube");return o.jsxs("div",{id:`track-list-item-${p.id}`,onClick:()=>rt(p),className:`group px-3 sm:px-4 py-2.5 flex items-center justify-between gap-3 cursor-pointer transition-colors ${z?s?"bg-cyan-500/12":"bg-cyan-50":s?"hover:bg-white/5":"hover:bg-neutral-50"}`,children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0 flex-1",children:[o.jsx("span",{className:"w-6 text-center font-mono tabular-nums text-xs text-neutral-400 shrink-0",children:z&&se?"▶":p.index}),o.jsx("img",{src:p.thumbnail,alt:p.title,className:"w-12 h-8 rounded-md object-cover border border-white/10 shrink-0 hidden sm:block",referrerPolicy:"no-referrer"}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("h4",{className:`font-semibold text-sm truncate transition-colors ${z?"text-cyan-600 dark:text-cyan-300":"group-hover:text-cyan-600 dark:group-hover:text-cyan-300"}`,children:p.title}),o.jsxs("p",{className:`text-xs truncate ${s?"text-white/50":"text-neutral-500"}`,children:[p.artist,o.jsx("span",{"aria-hidden":"true",children:" · "}),o.jsx("span",{className:"capitalize",children:p.category})]})]})]}),o.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[o.jsx("span",{className:"hidden sm:inline text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400 mr-2",children:p.duration}),o.jsx("button",{type:"button",onClick:ye=>{ye.stopPropagation(),le(p.id,"youtube")},className:`p-2 rounded-lg transition-colors ${F?"text-rose-500":"text-neutral-400 hover:text-rose-500 hover:bg-neutral-100 dark:hover:bg-white/10"}`,"aria-label":F?`Remove ${p.title} from favorites`:`Favorite ${p.title}`,children:o.jsx(Jt,{className:`w-4 h-4 ${F?"fill-current":""}`})}),o.jsx("button",{id:`list-lyrics-btn-${p.id}`,type:"button",onClick:ye=>{ye.stopPropagation(),wt(p)},className:"p-2 rounded-lg text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors","aria-label":`View lyrics for ${p.title}`,children:o.jsx(ca,{className:"w-4 h-4"})}),o.jsx("button",{id:`list-share-btn-${p.id}`,type:"button",onClick:ye=>{ye.stopPropagation(),Le(p)},className:"p-2 rounded-lg text-neutral-400 hover:text-cyan-600 dark:hover:text-cyan-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors","aria-label":`Share ${p.title}`,children:o.jsx(Nt,{className:"w-4 h-4"})})]})]},`${p.id}-${p.index}`)})}):o.jsxs("div",{id:"empty-tracks-state",className:`rounded-2xl border p-12 text-center my-6 ${s?"bg-white/5 border-white/10":"bg-white border-neutral-200"}`,children:[o.jsx(gu,{className:"w-10 h-10 mx-auto mb-3 text-cyan-400 opacity-80"}),o.jsx("h3",{className:"text-base font-bold",children:"No tracks matched your search"}),o.jsx("p",{className:`text-xs mt-1 max-w-sm mx-auto ${s?"text-white/50":"text-neutral-600"}`,children:"Try clearing your search query or selecting “All Tracks” to view the complete catalog."}),o.jsx("button",{type:"button",onClick:()=>{ie(""),Yt("all"),ke("playlist")},className:"mt-4 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-semibold transition-colors",children:"Reset Filters"})]})]})}),H&&pe&&o.jsx("aside",{className:`hidden xl:block ${de==="sm"?"xl:col-span-4 2xl:col-span-3":de==="md"?"xl:col-span-5 2xl:col-span-4":"xl:col-span-6"} sticky top-20 transition-all duration-300 flex justify-end`,children:o.jsxs("div",{id:"immersive-now-playing-stage",className:`w-full rounded-2xl border ${de==="sm"?"p-4 max-w-[330px]":de==="md"?"p-5 max-w-[400px]":"p-5 max-w-[490px]"} ml-auto flex flex-col backdrop-blur-xl transition-all shadow-xl relative overflow-hidden ${s?"bg-[#0b0b0f]/95 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 w-full mb-3 z-20",children:[o.jsx("span",{className:"text-xs font-semibold text-cyan-600 dark:text-cyan-400",children:se&&(x==null?void 0:x.id)===H.id?"Now Playing":"Stage Mode"}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsxs("div",{className:`flex items-center p-0.5 rounded-lg border text-xs ${s?"bg-black/50 border-white/10":"bg-neutral-100 border-neutral-200"}`,children:[o.jsxs("button",{type:"button",onClick:()=>fe("video"),className:`px-2 py-1 rounded-md font-medium text-xs flex items-center gap-1 transition-colors ${te==="video"?"bg-cyan-500 text-black font-semibold":s?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"Watch Music Video",children:[o.jsx(Ei,{className:"w-3 h-3"}),o.jsx("span",{className:de==="sm"?"sr-only":"",children:"Video"})]}),o.jsxs("button",{type:"button",onClick:()=>fe("lyrics"),className:`px-2 py-1 rounded-md font-medium text-xs flex items-center gap-1 transition-colors ${te==="lyrics"?"bg-cyan-500 text-black font-semibold":s?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"View Lyrics",children:[o.jsx(ca,{className:"w-3 h-3"}),o.jsx("span",{className:de==="sm"?"sr-only":"",children:"Lyrics"})]}),o.jsxs("button",{type:"button",onClick:()=>fe("artwork"),className:`px-2 py-1 rounded-md font-medium text-xs flex items-center gap-1 transition-colors ${te==="artwork"?"bg-cyan-500 text-black font-semibold":s?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"View Artwork",children:[o.jsx(Mi,{className:"w-3 h-3"}),o.jsx("span",{className:de==="sm"?"sr-only":"",children:"Art"})]})]}),o.jsx("div",{className:`flex items-center p-0.5 rounded-lg border ${s?"bg-black/50 border-white/10":"bg-neutral-100 border-neutral-200"}`,title:"Adjust player size",children:["sm","md","lg"].map(p=>o.jsx("button",{type:"button",onClick:()=>A(p),className:`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase transition-colors ${de===p?"bg-cyan-500 text-black":s?"text-white/50 hover:text-white":"text-neutral-500 hover:text-black"}`,"aria-label":`Set stage size to ${p}`,children:p[0]},p))}),o.jsx("button",{type:"button",onClick:()=>O(!0),className:`p-1.5 rounded-lg border transition-colors ${s?"bg-black/50 border-white/10 text-white/75 hover:text-cyan-400":"bg-neutral-100 border-neutral-200 text-neutral-700 hover:text-cyan-600"}`,title:"Open Fullscreen Focus View","aria-label":"Open Fullscreen Focus View",children:o.jsx(Wl,{className:"w-3.5 h-3.5"})})]})]}),o.jsxs("div",{className:"relative w-full mb-3.5 z-10",children:[!T&&o.jsx("div",{className:te==="video"?"block":"hidden",children:o.jsx(Xm,{track:H,isPlaying:se&&(x==null?void 0:x.id)===H.id,onPlay:p=>{(x==null?void 0:x.id)===p.id?Ee(!0):Xe(p)},onPause:()=>Ee(!1),onEnded:Ea,isDarkMode:s,size:de,volume:Ya,isMuted:Ma,onTimeUpdate:In,seekTarget:xn,onSeekHandled:()=>Pe(null)})}),T&&te==="video"&&o.jsxs("div",{className:"w-full aspect-video rounded-xl border border-white/10 bg-neutral-900/60 flex flex-col items-center justify-center text-xs text-white/60 gap-2",children:[o.jsx(Wl,{className:"w-5 h-5 text-cyan-400"}),o.jsx("span",{children:"Playing in Focus View"})]}),te==="lyrics"&&o.jsx("div",{className:`w-full p-3.5 rounded-xl border ${s?"border-white/10 bg-neutral-900/80":"border-neutral-200 bg-neutral-50"}`,children:o.jsx(Zl,{lyrics:Yi(H),title:H.title,artist:H.artist,isDarkMode:s,maxHeight:"max-h-[400px]"})}),te==="artwork"&&o.jsx("div",{className:"relative w-full aspect-square group",children:o.jsxs("div",{className:"relative z-10 w-full h-full bg-black border border-white/15 rounded-xl overflow-hidden shadow-lg",children:[o.jsx("img",{src:H.thumbnail,alt:H.title,className:`w-full h-full object-cover ${se&&(x==null?void 0:x.id)===H.id?"animate-ken-burns":""}`,referrerPolicy:"no-referrer"}),o.jsx("div",{className:"absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center",children:o.jsx("button",{type:"button",onClick:()=>rt(H),className:"w-12 h-12 rounded-full bg-cyan-400 text-black flex items-center justify-center shadow-xl hover:scale-105 transition-transform","aria-label":"Toggle playback",children:se&&(x==null?void 0:x.id)===H.id?o.jsx(wa,{className:"w-5 h-5 fill-current"}):o.jsx(Tt,{className:"w-5 h-5 fill-current translate-x-0.5"})})})]})})]}),o.jsxs("div",{className:"text-center w-full z-10",children:[o.jsx("h2",{className:`${de==="sm"?"text-base":"text-lg"} font-bold tracking-tight truncate`,title:H.title,children:H.title}),o.jsxs("p",{className:`text-xs mt-0.5 mb-3 ${s?"text-white/60":"text-neutral-500"}`,children:[H.artist,o.jsx("span",{"aria-hidden":"true",children:" · "}),o.jsxs("span",{className:"font-mono tabular-nums text-cyan-600 dark:text-cyan-400",children:["#",H.index.toString().padStart(2,"0")]})]}),o.jsx("div",{className:"mb-3.5",children:o.jsx(Qm,{isPlaying:se&&(x==null?void 0:x.id)===H.id,isDarkMode:s,barCount:de==="sm"?28:38,height:de==="sm"?42:52})}),o.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2",children:[o.jsx("button",{type:"button",onClick:()=>le(H.id,Ze(H)),className:`p-2 rounded-lg border transition-colors ${J(H.id,Ze(H))?"bg-rose-500/15 border-rose-400/50 text-rose-500":s?"bg-white/5 border-white/10 text-white/75 hover:text-rose-400":"bg-neutral-100 border-neutral-200 text-neutral-600 hover:text-rose-600"}`,title:"Toggle Favorite","aria-label":"Toggle Favorite",children:o.jsx(Jt,{className:`w-4 h-4 ${J(H.id,Ze(H))?"fill-current":""}`})}),o.jsxs("button",{type:"button",onClick:()=>wt(H),className:"px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-semibold flex items-center gap-1.5 transition-colors",children:[o.jsx(ca,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Lyrics"})]}),o.jsxs("button",{type:"button",onClick:()=>Le(H),className:`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${s?"bg-white/5 border-white/10 text-white/85 hover:bg-white/10":"bg-neutral-100 border-neutral-200 text-neutral-700 hover:bg-neutral-200"}`,children:[o.jsx(Nt,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Share"})]}),o.jsxs("button",{type:"button",onClick:()=>Zt(H),className:`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${s?"bg-white/5 border-white/10 text-white/85 hover:bg-white/10":"bg-neutral-100 border-neutral-200 text-neutral-700 hover:bg-neutral-200"}`,children:[o.jsx(gu,{className:"w-3.5 h-3.5 text-cyan-500"}),o.jsx("span",{children:"Story"})]})]})]})]})})]}),o.jsx(Og,{isDarkMode:s})]})]}),o.jsx(jg,{currentTrack:x,playlist:ya,allPlaylists:{youtube:ut.length>0?ut:qt,suno:Ct,sunoUnedited:Bt},onSwitchPlaylist:p=>{Q(p),p==="suno"&&f.hitsTracks.length>0?Ut(f.hitsTracks[0],"suno"):p==="suno-unedited"&&f.uneditedTracks.length>0?Ut(f.uneditedTracks[0],"suno-unedited"):p==="youtube"&&qt.length>0&&Xe(qt[0])},currentPlaylistType:x!=null&&x.isSuno?x.sunoPlaylistKey==="suno-unedited"?"suno-unedited":"suno":"youtube",onTrackChange:Xe,onOpenShare:p=>Le(p),onOpenLyrics:p=>wt(p),disableInternalPlayback:pe||T,externalCurrentTime:Ta,externalDuration:ma,onSeekTo:xa,onVolumeChange:ka,externalVolume:Ya,externalIsMuted:Ma,onTimeUpdate:In,isFavorite:Ht,onToggleFavorite:x?()=>le(x.id,Ze(x)):void 0,onOpenFocus:()=>O(!0),isDarkMode:s,isPlaying:se,setIsPlaying:Ee}),o.jsx(qg,{isOpen:T,track:H,isPlaying:se&&(x==null?void 0:x.id)===(H==null?void 0:H.id),isDarkMode:s,isFavorite:H?J(H.id,Ze(H)):!1,volume:Ya,isMuted:Ma,currentTime:Ta,duration:ma||(H==null?void 0:H.durationSeconds)||180,seekTarget:xn,onSeekHandled:()=>Pe(null),onSeekTo:xa,onTimeUpdate:In,onTogglePlay:()=>Ee(p=>!p),onPrev:Ca,onNext:Ea,onEnded:Ea,onToggleFavorite:()=>{H&&le(H.id,Ze(H))},onShare:()=>{H&&Le(H)},onVolumeChange:ka,onClose:()=>O(!1)}),o.jsx(Mg,{track:X,isOpen:!!X,onClose:()=>Le(null),isDarkMode:s}),o.jsx(Eg,{track:at,isOpen:!!at,onClose:()=>Zt(null),isPlaying:se,isCurrentTrack:(x==null?void 0:x.id)===(at==null?void 0:at.id),onPlay:rt,onOpenShare:p=>Le(p),isDarkMode:s}),o.jsx(Cg,{track:Et,isOpen:!!Et,onClose:()=>wt(null),isDarkMode:s,isPlaying:se,isCurrentTrack:(x==null?void 0:x.id)===(Et==null?void 0:Et.id),onPlay:rt,onOpenShare:p=>Le(p)})]})}typeof window<"u"&&(window.addEventListener("error",s=>{if(!s.message||s.message==="Script error."||s.filename&&(s.filename.includes("youtube.com")||s.filename.includes("suno.ai")))return s.preventDefault(),!0}),window.addEventListener("unhandledrejection",s=>{var h,c;if(s.reason){const d=((h=s.reason)==null?void 0:h.name)||"",k=String(((c=s.reason)==null?void 0:c.message)||s.reason||"");if(d==="AbortError"||d==="NotAllowedError"||k.includes("play()")||k.includes("interact")){s.preventDefault();return}}s.reason||s.preventDefault()}));bp.createRoot(document.getElementById("root")).render(o.jsx(b.StrictMode,{children:o.jsx(Qg,{})}));
