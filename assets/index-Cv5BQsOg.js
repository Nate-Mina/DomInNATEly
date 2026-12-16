(function(){const x=document.createElement("link").relList;if(x&&x.supports&&x.supports("modulepreload"))return;for(const B of document.querySelectorAll('link[rel="modulepreload"]'))d(B);new MutationObserver(B=>{for(const V of B)if(V.type==="childList")for(const g of V.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&d(g)}).observe(document,{childList:!0,subtree:!0});function p(B){const V={};return B.integrity&&(V.integrity=B.integrity),B.referrerPolicy&&(V.referrerPolicy=B.referrerPolicy),B.crossOrigin==="use-credentials"?V.credentials="include":B.crossOrigin==="anonymous"?V.credentials="omit":V.credentials="same-origin",V}function d(B){if(B.ep)return;B.ep=!0;const V=p(B);fetch(B.href,V)}})();var Jr={exports:{}},yi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im;function _y(){if(im)return yi;im=1;var r=Symbol.for("react.transitional.element"),x=Symbol.for("react.fragment");function p(d,B,V){var g=null;if(V!==void 0&&(g=""+V),B.key!==void 0&&(g=""+B.key),"key"in B){V={};for(var D in B)D!=="key"&&(V[D]=B[D])}else V=B;return B=V.ref,{$$typeof:r,type:d,key:g,ref:B!==void 0?B:null,props:V}}return yi.Fragment=x,yi.jsx=p,yi.jsxs=p,yi}var lm;function Oy(){return lm||(lm=1,Jr.exports=_y()),Jr.exports}var i=Oy(),Pr={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sm;function Hy(){if(sm)return ne;sm=1;var r=Symbol.for("react.transitional.element"),x=Symbol.for("react.portal"),p=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),B=Symbol.for("react.profiler"),V=Symbol.for("react.consumer"),g=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),I=Symbol.for("react.suspense"),k=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),z=Symbol.for("react.activity"),_=Symbol.iterator;function F(h){return h===null||typeof h!="object"?null:(h=_&&h[_]||h["@@iterator"],typeof h=="function"?h:null)}var ee={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},te=Object.assign,Oe={};function qe(h,T,O){this.props=h,this.context=T,this.refs=Oe,this.updater=O||ee}qe.prototype.isReactComponent={},qe.prototype.setState=function(h,T){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,T,"setState")},qe.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function Ue(){}Ue.prototype=qe.prototype;function se(h,T,O){this.props=h,this.context=T,this.refs=Oe,this.updater=O||ee}var Fe=se.prototype=new Ue;Fe.constructor=se,te(Fe,qe.prototype),Fe.isPureReactComponent=!0;var Z=Array.isArray;function xe(){}var $={H:null,A:null,T:null,S:null},pe=Object.prototype.hasOwnProperty;function Te(h,T,O){var L=O.ref;return{$$typeof:r,type:h,key:T,ref:L!==void 0?L:null,props:O}}function Qe(h,T){return Te(h.type,T,h.props)}function Ze(h){return typeof h=="object"&&h!==null&&h.$$typeof===r}function oe(h){var T={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(O){return T[O]})}var tt=/\/+/g;function ze(h,T){return typeof h=="object"&&h!==null&&h.key!=null?oe(""+h.key):T.toString(36)}function Ve(h){switch(h.status){case"fulfilled":return h.value;case"rejected":throw h.reason;default:switch(typeof h.status=="string"?h.then(xe,xe):(h.status="pending",h.then(function(T){h.status==="pending"&&(h.status="fulfilled",h.value=T)},function(T){h.status==="pending"&&(h.status="rejected",h.reason=T)})),h.status){case"fulfilled":return h.value;case"rejected":throw h.reason}}throw h}function f(h,T,O,L,J){var ae=typeof h;(ae==="undefined"||ae==="boolean")&&(h=null);var K=!1;if(h===null)K=!0;else switch(ae){case"bigint":case"string":case"number":K=!0;break;case"object":switch(h.$$typeof){case r:case x:K=!0;break;case q:return K=h._init,f(K(h._payload),T,O,L,J)}}if(K)return J=J(h),K=L===""?"."+ze(h,0):L,Z(J)?(O="",K!=null&&(O=K.replace(tt,"$&/")+"/"),f(J,T,O,"",function(ke){return ke})):J!=null&&(Ze(J)&&(J=Qe(J,O+(J.key==null||h&&h.key===J.key?"":(""+J.key).replace(tt,"$&/")+"/")+K)),T.push(J)),1;K=0;var de=L===""?".":L+":";if(Z(h))for(var C=0;C<h.length;C++)L=h[C],ae=de+ze(L,C),K+=f(L,T,O,ae,J);else if(C=F(h),typeof C=="function")for(h=C.call(h),C=0;!(L=h.next()).done;)L=L.value,ae=de+ze(L,C++),K+=f(L,T,O,ae,J);else if(ae==="object"){if(typeof h.then=="function")return f(Ve(h),T,O,L,J);throw T=String(h),Error("Objects are not valid as a React child (found: "+(T==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":T)+"). If you meant to render a collection of children, use an array instead.")}return K}function M(h,T,O){if(h==null)return h;var L=[],J=0;return f(h,L,"","",function(ae){return T.call(O,ae,J++)}),L}function U(h){if(h._status===-1){var T=h._result;T=T(),T.then(function(O){(h._status===0||h._status===-1)&&(h._status=1,h._result=O)},function(O){(h._status===0||h._status===-1)&&(h._status=2,h._result=O)}),h._status===-1&&(h._status=0,h._result=T)}if(h._status===1)return h._result.default;throw h._result}var ue=typeof reportError=="function"?reportError:function(h){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var T=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof h=="object"&&h!==null&&typeof h.message=="string"?String(h.message):String(h),error:h});if(!window.dispatchEvent(T))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",h);return}console.error(h)},fe={map:M,forEach:function(h,T,O){M(h,function(){T.apply(this,arguments)},O)},count:function(h){var T=0;return M(h,function(){T++}),T},toArray:function(h){return M(h,function(T){return T})||[]},only:function(h){if(!Ze(h))throw Error("React.Children.only expected to receive a single React element child.");return h}};return ne.Activity=z,ne.Children=fe,ne.Component=qe,ne.Fragment=p,ne.Profiler=B,ne.PureComponent=se,ne.StrictMode=d,ne.Suspense=I,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$,ne.__COMPILER_RUNTIME={__proto__:null,c:function(h){return $.H.useMemoCache(h)}},ne.cache=function(h){return function(){return h.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(h,T,O){if(h==null)throw Error("The argument must be a React element, but you passed "+h+".");var L=te({},h.props),J=h.key;if(T!=null)for(ae in T.key!==void 0&&(J=""+T.key),T)!pe.call(T,ae)||ae==="key"||ae==="__self"||ae==="__source"||ae==="ref"&&T.ref===void 0||(L[ae]=T[ae]);var ae=arguments.length-2;if(ae===1)L.children=O;else if(1<ae){for(var K=Array(ae),de=0;de<ae;de++)K[de]=arguments[de+2];L.children=K}return Te(h.type,J,L)},ne.createContext=function(h){return h={$$typeof:g,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null},h.Provider=h,h.Consumer={$$typeof:V,_context:h},h},ne.createElement=function(h,T,O){var L,J={},ae=null;if(T!=null)for(L in T.key!==void 0&&(ae=""+T.key),T)pe.call(T,L)&&L!=="key"&&L!=="__self"&&L!=="__source"&&(J[L]=T[L]);var K=arguments.length-2;if(K===1)J.children=O;else if(1<K){for(var de=Array(K),C=0;C<K;C++)de[C]=arguments[C+2];J.children=de}if(h&&h.defaultProps)for(L in K=h.defaultProps,K)J[L]===void 0&&(J[L]=K[L]);return Te(h,ae,J)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(h){return{$$typeof:D,render:h}},ne.isValidElement=Ze,ne.lazy=function(h){return{$$typeof:q,_payload:{_status:-1,_result:h},_init:U}},ne.memo=function(h,T){return{$$typeof:k,type:h,compare:T===void 0?null:T}},ne.startTransition=function(h){var T=$.T,O={};$.T=O;try{var L=h(),J=$.S;J!==null&&J(O,L),typeof L=="object"&&L!==null&&typeof L.then=="function"&&L.then(xe,ue)}catch(ae){ue(ae)}finally{T!==null&&O.types!==null&&(T.types=O.types),$.T=T}},ne.unstable_useCacheRefresh=function(){return $.H.useCacheRefresh()},ne.use=function(h){return $.H.use(h)},ne.useActionState=function(h,T,O){return $.H.useActionState(h,T,O)},ne.useCallback=function(h,T){return $.H.useCallback(h,T)},ne.useContext=function(h){return $.H.useContext(h)},ne.useDebugValue=function(){},ne.useDeferredValue=function(h,T){return $.H.useDeferredValue(h,T)},ne.useEffect=function(h,T){return $.H.useEffect(h,T)},ne.useEffectEvent=function(h){return $.H.useEffectEvent(h)},ne.useId=function(){return $.H.useId()},ne.useImperativeHandle=function(h,T,O){return $.H.useImperativeHandle(h,T,O)},ne.useInsertionEffect=function(h,T){return $.H.useInsertionEffect(h,T)},ne.useLayoutEffect=function(h,T){return $.H.useLayoutEffect(h,T)},ne.useMemo=function(h,T){return $.H.useMemo(h,T)},ne.useOptimistic=function(h,T){return $.H.useOptimistic(h,T)},ne.useReducer=function(h,T,O){return $.H.useReducer(h,T,O)},ne.useRef=function(h){return $.H.useRef(h)},ne.useState=function(h){return $.H.useState(h)},ne.useSyncExternalStore=function(h,T,O){return $.H.useSyncExternalStore(h,T,O)},ne.useTransition=function(){return $.H.useTransition()},ne.version="19.2.8",ne}var rm;function uu(){return rm||(rm=1,Pr.exports=Hy()),Pr.exports}var N=uu(),eu={exports:{}},gi={},tu={exports:{}},au={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var um;function Ry(){return um||(um=1,(function(r){function x(f,M){var U=f.length;f.push(M);e:for(;0<U;){var ue=U-1>>>1,fe=f[ue];if(0<B(fe,M))f[ue]=M,f[U]=fe,U=ue;else break e}}function p(f){return f.length===0?null:f[0]}function d(f){if(f.length===0)return null;var M=f[0],U=f.pop();if(U!==M){f[0]=U;e:for(var ue=0,fe=f.length,h=fe>>>1;ue<h;){var T=2*(ue+1)-1,O=f[T],L=T+1,J=f[L];if(0>B(O,U))L<fe&&0>B(J,O)?(f[ue]=J,f[L]=U,ue=L):(f[ue]=O,f[T]=U,ue=T);else if(L<fe&&0>B(J,U))f[ue]=J,f[L]=U,ue=L;else break e}}return M}function B(f,M){var U=f.sortIndex-M.sortIndex;return U!==0?U:f.id-M.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var V=performance;r.unstable_now=function(){return V.now()}}else{var g=Date,D=g.now();r.unstable_now=function(){return g.now()-D}}var I=[],k=[],q=1,z=null,_=3,F=!1,ee=!1,te=!1,Oe=!1,qe=typeof setTimeout=="function"?setTimeout:null,Ue=typeof clearTimeout=="function"?clearTimeout:null,se=typeof setImmediate<"u"?setImmediate:null;function Fe(f){for(var M=p(k);M!==null;){if(M.callback===null)d(k);else if(M.startTime<=f)d(k),M.sortIndex=M.expirationTime,x(I,M);else break;M=p(k)}}function Z(f){if(te=!1,Fe(f),!ee)if(p(I)!==null)ee=!0,xe||(xe=!0,oe());else{var M=p(k);M!==null&&Ve(Z,M.startTime-f)}}var xe=!1,$=-1,pe=5,Te=-1;function Qe(){return Oe?!0:!(r.unstable_now()-Te<pe)}function Ze(){if(Oe=!1,xe){var f=r.unstable_now();Te=f;var M=!0;try{e:{ee=!1,te&&(te=!1,Ue($),$=-1),F=!0;var U=_;try{t:{for(Fe(f),z=p(I);z!==null&&!(z.expirationTime>f&&Qe());){var ue=z.callback;if(typeof ue=="function"){z.callback=null,_=z.priorityLevel;var fe=ue(z.expirationTime<=f);if(f=r.unstable_now(),typeof fe=="function"){z.callback=fe,Fe(f),M=!0;break t}z===p(I)&&d(I),Fe(f)}else d(I);z=p(I)}if(z!==null)M=!0;else{var h=p(k);h!==null&&Ve(Z,h.startTime-f),M=!1}}break e}finally{z=null,_=U,F=!1}M=void 0}}finally{M?oe():xe=!1}}}var oe;if(typeof se=="function")oe=function(){se(Ze)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,ze=tt.port2;tt.port1.onmessage=Ze,oe=function(){ze.postMessage(null)}}else oe=function(){qe(Ze,0)};function Ve(f,M){$=qe(function(){f(r.unstable_now())},M)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(f){f.callback=null},r.unstable_forceFrameRate=function(f){0>f||125<f?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):pe=0<f?Math.floor(1e3/f):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(f){switch(_){case 1:case 2:case 3:var M=3;break;default:M=_}var U=_;_=M;try{return f()}finally{_=U}},r.unstable_requestPaint=function(){Oe=!0},r.unstable_runWithPriority=function(f,M){switch(f){case 1:case 2:case 3:case 4:case 5:break;default:f=3}var U=_;_=f;try{return M()}finally{_=U}},r.unstable_scheduleCallback=function(f,M,U){var ue=r.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?ue+U:ue):U=ue,f){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=U+fe,f={id:q++,callback:M,priorityLevel:f,startTime:U,expirationTime:fe,sortIndex:-1},U>ue?(f.sortIndex=U,x(k,f),p(I)===null&&f===p(k)&&(te?(Ue($),$=-1):te=!0,Ve(Z,U-ue))):(f.sortIndex=fe,x(I,f),ee||F||(ee=!0,xe||(xe=!0,oe()))),f},r.unstable_shouldYield=Qe,r.unstable_wrapCallback=function(f){var M=_;return function(){var U=_;_=M;try{return f.apply(this,arguments)}finally{_=U}}}})(au)),au}var dm;function qy(){return dm||(dm=1,tu.exports=Ry()),tu.exports}var nu={exports:{}},pt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cm;function Ly(){if(cm)return pt;cm=1;var r=uu();function x(I){var k="https://react.dev/errors/"+I;if(1<arguments.length){k+="?args[]="+encodeURIComponent(arguments[1]);for(var q=2;q<arguments.length;q++)k+="&args[]="+encodeURIComponent(arguments[q])}return"Minified React error #"+I+"; visit "+k+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function p(){}var d={d:{f:p,r:function(){throw Error(x(522))},D:p,C:p,L:p,m:p,X:p,S:p,M:p},p:0,findDOMNode:null},B=Symbol.for("react.portal");function V(I,k,q){var z=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:B,key:z==null?null:""+z,children:I,containerInfo:k,implementation:q}}var g=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function D(I,k){if(I==="font")return"";if(typeof k=="string")return k==="use-credentials"?k:""}return pt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,pt.createPortal=function(I,k){var q=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!k||k.nodeType!==1&&k.nodeType!==9&&k.nodeType!==11)throw Error(x(299));return V(I,k,null,q)},pt.flushSync=function(I){var k=g.T,q=d.p;try{if(g.T=null,d.p=2,I)return I()}finally{g.T=k,d.p=q,d.d.f()}},pt.preconnect=function(I,k){typeof I=="string"&&(k?(k=k.crossOrigin,k=typeof k=="string"?k==="use-credentials"?k:"":void 0):k=null,d.d.C(I,k))},pt.prefetchDNS=function(I){typeof I=="string"&&d.d.D(I)},pt.preinit=function(I,k){if(typeof I=="string"&&k&&typeof k.as=="string"){var q=k.as,z=D(q,k.crossOrigin),_=typeof k.integrity=="string"?k.integrity:void 0,F=typeof k.fetchPriority=="string"?k.fetchPriority:void 0;q==="style"?d.d.S(I,typeof k.precedence=="string"?k.precedence:void 0,{crossOrigin:z,integrity:_,fetchPriority:F}):q==="script"&&d.d.X(I,{crossOrigin:z,integrity:_,fetchPriority:F,nonce:typeof k.nonce=="string"?k.nonce:void 0})}},pt.preinitModule=function(I,k){if(typeof I=="string")if(typeof k=="object"&&k!==null){if(k.as==null||k.as==="script"){var q=D(k.as,k.crossOrigin);d.d.M(I,{crossOrigin:q,integrity:typeof k.integrity=="string"?k.integrity:void 0,nonce:typeof k.nonce=="string"?k.nonce:void 0})}}else k==null&&d.d.M(I)},pt.preload=function(I,k){if(typeof I=="string"&&typeof k=="object"&&k!==null&&typeof k.as=="string"){var q=k.as,z=D(q,k.crossOrigin);d.d.L(I,q,{crossOrigin:z,integrity:typeof k.integrity=="string"?k.integrity:void 0,nonce:typeof k.nonce=="string"?k.nonce:void 0,type:typeof k.type=="string"?k.type:void 0,fetchPriority:typeof k.fetchPriority=="string"?k.fetchPriority:void 0,referrerPolicy:typeof k.referrerPolicy=="string"?k.referrerPolicy:void 0,imageSrcSet:typeof k.imageSrcSet=="string"?k.imageSrcSet:void 0,imageSizes:typeof k.imageSizes=="string"?k.imageSizes:void 0,media:typeof k.media=="string"?k.media:void 0})}},pt.preloadModule=function(I,k){if(typeof I=="string")if(k){var q=D(k.as,k.crossOrigin);d.d.m(I,{as:typeof k.as=="string"&&k.as!=="script"?k.as:void 0,crossOrigin:q,integrity:typeof k.integrity=="string"?k.integrity:void 0})}else d.d.m(I)},pt.requestFormReset=function(I){d.d.r(I)},pt.unstable_batchedUpdates=function(I,k){return I(k)},pt.useFormState=function(I,k,q){return g.H.useFormState(I,k,q)},pt.useFormStatus=function(){return g.H.useHostTransitionStatus()},pt.version="19.2.8",pt}var hm;function Wy(){if(hm)return nu.exports;hm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(x){console.error(x)}}return r(),nu.exports=Ly(),nu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mm;function Gy(){if(mm)return gi;mm=1;var r=qy(),x=uu(),p=Wy();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function B(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function V(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function D(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function I(e){if(V(e)!==e)throw Error(d(188))}function k(e){var t=e.alternate;if(!t){if(t=V(e),t===null)throw Error(d(188));return t!==e?null:e}for(var a=e,n=t;;){var o=a.return;if(o===null)break;var l=o.alternate;if(l===null){if(n=o.return,n!==null){a=n;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===a)return I(o),e;if(l===n)return I(o),t;l=l.sibling}throw Error(d(188))}if(a.return!==n.return)a=o,n=l;else{for(var s=!1,u=o.child;u;){if(u===a){s=!0,a=o,n=l;break}if(u===n){s=!0,n=o,a=l;break}u=u.sibling}if(!s){for(u=l.child;u;){if(u===a){s=!0,a=l,n=o;break}if(u===n){s=!0,n=l,a=o;break}u=u.sibling}if(!s)throw Error(d(189))}}if(a.alternate!==n)throw Error(d(190))}if(a.tag!==3)throw Error(d(188));return a.stateNode.current===a?e:t}function q(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=q(e),t!==null)return t;e=e.sibling}return null}var z=Object.assign,_=Symbol.for("react.element"),F=Symbol.for("react.transitional.element"),ee=Symbol.for("react.portal"),te=Symbol.for("react.fragment"),Oe=Symbol.for("react.strict_mode"),qe=Symbol.for("react.profiler"),Ue=Symbol.for("react.consumer"),se=Symbol.for("react.context"),Fe=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),xe=Symbol.for("react.suspense_list"),$=Symbol.for("react.memo"),pe=Symbol.for("react.lazy"),Te=Symbol.for("react.activity"),Qe=Symbol.for("react.memo_cache_sentinel"),Ze=Symbol.iterator;function oe(e){return e===null||typeof e!="object"?null:(e=Ze&&e[Ze]||e["@@iterator"],typeof e=="function"?e:null)}var tt=Symbol.for("react.client.reference");function ze(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===tt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case te:return"Fragment";case qe:return"Profiler";case Oe:return"StrictMode";case Z:return"Suspense";case xe:return"SuspenseList";case Te:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case ee:return"Portal";case se:return e.displayName||"Context";case Ue:return(e._context.displayName||"Context")+".Consumer";case Fe:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $:return t=e.displayName||null,t!==null?t:ze(e.type)||"Memo";case pe:t=e._payload,e=e._init;try{return ze(e(t))}catch{}}return null}var Ve=Array.isArray,f=x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,M=p.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,U={pending:!1,data:null,method:null,action:null},ue=[],fe=-1;function h(e){return{current:e}}function T(e){0>fe||(e.current=ue[fe],ue[fe]=null,fe--)}function O(e,t){fe++,ue[fe]=e.current,e.current=t}var L=h(null),J=h(null),ae=h(null),K=h(null);function de(e,t){switch(O(ae,t),O(J,e),O(L,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Th(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Th(t),e=Yh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}T(L),O(L,e)}function C(){T(L),T(J),T(ae)}function ke(e){e.memoizedState!==null&&O(K,e);var t=L.current,a=Yh(t,e.type);t!==a&&(O(J,e),O(L,a))}function dt(e){J.current===e&&(T(L),T(J)),K.current===e&&(T(K),ci._currentValue=U)}var ct,ce;function Ne(e){if(ct===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);ct=t&&t[1]||"",ce=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ct+e+ce}var Se=!1;function Rt(e,t){if(!e||Se)return"";Se=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var E=function(){throw Error()};if(Object.defineProperty(E.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(E,[])}catch(j){var v=j}Reflect.construct(e,[],E)}else{try{E.call()}catch(j){v=j}e.call(E.prototype)}}else{try{throw Error()}catch(j){v=j}(E=e())&&typeof E.catch=="function"&&E.catch(function(){})}}catch(j){if(j&&v&&typeof j.stack=="string")return[j.stack,v.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),s=l[0],u=l[1];if(s&&u){var c=s.split(`
`),w=u.split(`
`);for(o=n=0;n<c.length&&!c[n].includes("DetermineComponentFrameRoot");)n++;for(;o<w.length&&!w[o].includes("DetermineComponentFrameRoot");)o++;if(n===c.length||o===w.length)for(n=c.length-1,o=w.length-1;1<=n&&0<=o&&c[n]!==w[o];)o--;for(;1<=n&&0<=o;n--,o--)if(c[n]!==w[o]){if(n!==1||o!==1)do if(n--,o--,0>o||c[n]!==w[o]){var S=`
`+c[n].replace(" at new "," at ");return e.displayName&&S.includes("<anonymous>")&&(S=S.replace("<anonymous>",e.displayName)),S}while(1<=n&&0<=o);break}}}finally{Se=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ne(a):""}function bt(e,t){switch(e.tag){case 26:case 27:case 5:return Ne(e.type);case 16:return Ne("Lazy");case 13:return e.child!==t&&t!==null?Ne("Suspense Fallback"):Ne("Suspense");case 19:return Ne("SuspenseList");case 0:case 15:return Rt(e.type,!1);case 11:return Rt(e.type.render,!1);case 1:return Rt(e.type,!0);case 31:return Ne("Activity");default:return""}}function Pt(e){try{var t="",a=null;do t+=bt(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var A=Object.prototype.hasOwnProperty,X=r.unstable_scheduleCallback,ie=r.unstable_cancelCallback,It=r.unstable_shouldYield,la=r.unstable_requestPaint,gt=r.unstable_now,En=r.unstable_getCurrentPriorityLevel,Bn=r.unstable_ImmediatePriority,De=r.unstable_UserBlockingPriority,dn=r.unstable_NormalPriority,vi=r.unstable_LowPriority,Cn=r.unstable_IdlePriority,xo=r.log,ko=r.unstable_setDisableYieldValue,fa=null,wt=null;function sa(e){if(typeof xo=="function"&&ko(e),wt&&typeof wt.setStrictMode=="function")try{wt.setStrictMode(fa,e)}catch{}}var vt=Math.clz32?Math.clz32:Ii,xi=Math.log,ki=Math.LN2;function Ii(e){return e>>>=0,e===0?32:31-(xi(e)/ki|0)|0}var Va=256,ya=262144,Un=4194304;function ra(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function cn(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var o=0,l=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var u=n&134217727;return u!==0?(n=u&~l,n!==0?o=ra(n):(s&=u,s!==0?o=ra(s):a||(a=u&~e,a!==0&&(o=ra(a))))):(u=n&~l,u!==0?o=ra(u):s!==0?o=ra(s):a||(a=n&~e,a!==0&&(o=ra(a)))),o===0?0:t!==0&&t!==o&&(t&l)===0&&(l=o&-o,a=t&-t,l>=a||l===32&&(a&4194048)!==0)?t:o}function Da(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ql(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Io(){var e=Un;return Un<<=1,(Un&62914560)===0&&(Un=4194304),e}function jo(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function H(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function R(e,t,a,n,o,l){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var u=e.entanglements,c=e.expirationTimes,w=e.hiddenUpdates;for(a=s&~a;0<a;){var S=31-vt(a),E=1<<S;u[S]=0,c[S]=-1;var v=w[S];if(v!==null)for(w[S]=null,S=0;S<v.length;S++){var j=v[S];j!==null&&(j.lane&=-536870913)}a&=~E}n!==0&&be(e,n,0),l!==0&&o===0&&e.tag!==0&&(e.suspendedLanes|=l&~(s&~t))}function be(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-vt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function He(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-vt(a),o=1<<n;o&t|e[n]&t&&(e[n]|=t),a&=~o}}function ea(e,t){var a=t&-t;return a=(a&42)!==0?1:ua(a),(a&(e.suspendedLanes|t))!==0?0:a}function ua(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function lt(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Bt(){var e=M.p;return e!==0?e:(e=window.event,e===void 0?32:Jh(e.type))}function Ao(e,t){var a=M.p;try{return M.p=e,t()}finally{M.p=a}}var ta=Math.random().toString(36).slice(2),$e="__reactFiber$"+ta,xt="__reactProps$"+ta,zn="__reactContainer$"+ta,Ll="__reactEvents$"+ta,Nm="__reactListeners$"+ta,Sm="__reactHandles$"+ta,yu="__reactResources$"+ta,No="__reactMarker$"+ta;function Wl(e){delete e[$e],delete e[xt],delete e[Ll],delete e[Nm],delete e[Sm]}function Vn(e){var t=e[$e];if(t)return t;for(var a=e.parentNode;a;){if(t=a[zn]||a[$e]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Vh(e);e!==null;){if(a=e[$e])return a;e=Vh(e)}return t}e=a,a=e.parentNode}return null}function Dn(e){if(e=e[$e]||e[zn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function So(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function _n(e){var t=e[yu];return t||(t=e[yu]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function rt(e){e[No]=!0}var gu=new Set,pu={};function hn(e,t){On(e,t),On(e+"Capture",t)}function On(e,t){for(pu[e]=t,e=0;e<t.length;e++)gu.add(t[e])}var Tm=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bu={},wu={};function Ym(e){return A.call(wu,e)?!0:A.call(bu,e)?!1:Tm.test(e)?wu[e]=!0:(bu[e]=!0,!1)}function ji(e,t,a){if(Ym(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Ai(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function ga(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}function qt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function vu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Mm(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(s){a=""+s,l.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Gl(e){if(!e._valueTracker){var t=vu(e)?"checked":"value";e._valueTracker=Mm(e,t,""+e[t])}}function xu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=vu(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function Ni(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Em=/[\n"\\]/g;function Lt(e){return e.replace(Em,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Fl(e,t,a,n,o,l,s,u){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+qt(t)):e.value!==""+qt(t)&&(e.value=""+qt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?Kl(e,s,qt(t)):a!=null?Kl(e,s,qt(a)):n!=null&&e.removeAttribute("value"),o==null&&l!=null&&(e.defaultChecked=!!l),o!=null&&(e.checked=o&&typeof o!="function"&&typeof o!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.name=""+qt(u):e.removeAttribute("name")}function ku(e,t,a,n,o,l,s,u){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||a!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){Gl(e);return}a=a!=null?""+qt(a):"",t=t!=null?""+qt(t):a,u||t===e.value||(e.value=t),e.defaultValue=t}n=n??o,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=u?e.checked:!!n,e.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Gl(e)}function Kl(e,t,a){t==="number"&&Ni(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Hn(e,t,a,n){if(e=e.options,t){t={};for(var o=0;o<a.length;o++)t["$"+a[o]]=!0;for(a=0;a<e.length;a++)o=t.hasOwnProperty("$"+e[a].value),e[a].selected!==o&&(e[a].selected=o),o&&n&&(e[a].defaultSelected=!0)}else{for(a=""+qt(a),t=null,o=0;o<e.length;o++){if(e[o].value===a){e[o].selected=!0,n&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Iu(e,t,a){if(t!=null&&(t=""+qt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+qt(a):""}function ju(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(d(92));if(Ve(n)){if(1<n.length)throw Error(d(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=qt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),Gl(e)}function Rn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Bm=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Au(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Bm.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Nu(e,t,a){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var o in t)n=t[o],t.hasOwnProperty(o)&&a[o]!==n&&Au(e,o,n)}else for(var l in t)t.hasOwnProperty(l)&&Au(e,l,t[l])}function Xl(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Cm=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Um=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Si(e){return Um.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function pa(){}var Ql=null;function Zl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var qn=null,Ln=null;function Su(e){var t=Dn(e);if(t&&(e=t.stateNode)){var a=e[xt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Fl(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Lt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var o=n[xt]||null;if(!o)throw Error(d(90));Fl(n,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&xu(n)}break e;case"textarea":Iu(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Hn(e,!!a.multiple,t,!1)}}}var $l=!1;function Tu(e,t,a){if($l)return e(t,a);$l=!0;try{var n=e(t);return n}finally{if($l=!1,(qn!==null||Ln!==null)&&(fl(),qn&&(t=qn,e=Ln,Ln=qn=null,Su(t),e)))for(t=0;t<e.length;t++)Su(e[t])}}function To(e,t){var a=e.stateNode;if(a===null)return null;var n=a[xt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(d(231,t,typeof a));return a}var ba=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jl=!1;if(ba)try{var Yo={};Object.defineProperty(Yo,"passive",{get:function(){Jl=!0}}),window.addEventListener("test",Yo,Yo),window.removeEventListener("test",Yo,Yo)}catch{Jl=!1}var _a=null,Pl=null,Ti=null;function Yu(){if(Ti)return Ti;var e,t=Pl,a=t.length,n,o="value"in _a?_a.value:_a.textContent,l=o.length;for(e=0;e<a&&t[e]===o[e];e++);var s=a-e;for(n=1;n<=s&&t[a-n]===o[l-n];n++);return Ti=o.slice(e,1<n?1-n:void 0)}function Yi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Mi(){return!0}function Mu(){return!1}function jt(e){function t(a,n,o,l,s){this._reactName=a,this._targetInst=o,this.type=n,this.nativeEvent=l,this.target=s,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(a=e[u],this[u]=a?a(l):l[u]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Mi:Mu,this.isPropagationStopped=Mu,this}return z(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Mi)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Mi)},persist:function(){},isPersistent:Mi}),t}var mn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ei=jt(mn),Mo=z({},mn,{view:0,detail:0}),zm=jt(Mo),es,ts,Eo,Bi=z({},Mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ns,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Eo&&(Eo&&e.type==="mousemove"?(es=e.screenX-Eo.screenX,ts=e.screenY-Eo.screenY):ts=es=0,Eo=e),es)},movementY:function(e){return"movementY"in e?e.movementY:ts}}),Eu=jt(Bi),Vm=z({},Bi,{dataTransfer:0}),Dm=jt(Vm),_m=z({},Mo,{relatedTarget:0}),as=jt(_m),Om=z({},mn,{animationName:0,elapsedTime:0,pseudoElement:0}),Hm=jt(Om),Rm=z({},mn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),qm=jt(Rm),Lm=z({},mn,{data:0}),Bu=jt(Lm),Wm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Km(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Fm[e])?!!t[e]:!1}function ns(){return Km}var Xm=z({},Mo,{key:function(e){if(e.key){var t=Wm[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Yi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ns,charCode:function(e){return e.type==="keypress"?Yi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Yi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Qm=jt(Xm),Zm=z({},Bi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cu=jt(Zm),$m=z({},Mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ns}),Jm=jt($m),Pm=z({},mn,{propertyName:0,elapsedTime:0,pseudoElement:0}),ef=jt(Pm),tf=z({},Bi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),af=jt(tf),nf=z({},mn,{newState:0,oldState:0}),of=jt(nf),lf=[9,13,27,32],os=ba&&"CompositionEvent"in window,Bo=null;ba&&"documentMode"in document&&(Bo=document.documentMode);var sf=ba&&"TextEvent"in window&&!Bo,Uu=ba&&(!os||Bo&&8<Bo&&11>=Bo),zu=" ",Vu=!1;function Du(e,t){switch(e){case"keyup":return lf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _u(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Wn=!1;function rf(e,t){switch(e){case"compositionend":return _u(t);case"keypress":return t.which!==32?null:(Vu=!0,zu);case"textInput":return e=t.data,e===zu&&Vu?null:e;default:return null}}function uf(e,t){if(Wn)return e==="compositionend"||!os&&Du(e,t)?(e=Yu(),Ti=Pl=_a=null,Wn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Uu&&t.locale!=="ko"?null:t.data;default:return null}}var df={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ou(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!df[e.type]:t==="textarea"}function Hu(e,t,a,n){qn?Ln?Ln.push(n):Ln=[n]:qn=n,t=xl(t,"onChange"),0<t.length&&(a=new Ei("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Co=null,Uo=null;function cf(e){kh(e,0)}function Ci(e){var t=So(e);if(xu(t))return e}function Ru(e,t){if(e==="change")return t}var qu=!1;if(ba){var is;if(ba){var ls="oninput"in document;if(!ls){var Lu=document.createElement("div");Lu.setAttribute("oninput","return;"),ls=typeof Lu.oninput=="function"}is=ls}else is=!1;qu=is&&(!document.documentMode||9<document.documentMode)}function Wu(){Co&&(Co.detachEvent("onpropertychange",Gu),Uo=Co=null)}function Gu(e){if(e.propertyName==="value"&&Ci(Uo)){var t=[];Hu(t,Uo,e,Zl(e)),Tu(cf,t)}}function hf(e,t,a){e==="focusin"?(Wu(),Co=t,Uo=a,Co.attachEvent("onpropertychange",Gu)):e==="focusout"&&Wu()}function mf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ci(Uo)}function ff(e,t){if(e==="click")return Ci(t)}function yf(e,t){if(e==="input"||e==="change")return Ci(t)}function gf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ct=typeof Object.is=="function"?Object.is:gf;function zo(e,t){if(Ct(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var o=a[n];if(!A.call(t,o)||!Ct(e[o],t[o]))return!1}return!0}function Fu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ku(e,t){var a=Fu(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Fu(a)}}function Xu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Xu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Qu(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ni(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Ni(e.document)}return t}function ss(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var pf=ba&&"documentMode"in document&&11>=document.documentMode,Gn=null,rs=null,Vo=null,us=!1;function Zu(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;us||Gn==null||Gn!==Ni(n)||(n=Gn,"selectionStart"in n&&ss(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Vo&&zo(Vo,n)||(Vo=n,n=xl(rs,"onSelect"),0<n.length&&(t=new Ei("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Gn)))}function fn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Fn={animationend:fn("Animation","AnimationEnd"),animationiteration:fn("Animation","AnimationIteration"),animationstart:fn("Animation","AnimationStart"),transitionrun:fn("Transition","TransitionRun"),transitionstart:fn("Transition","TransitionStart"),transitioncancel:fn("Transition","TransitionCancel"),transitionend:fn("Transition","TransitionEnd")},ds={},$u={};ba&&($u=document.createElement("div").style,"AnimationEvent"in window||(delete Fn.animationend.animation,delete Fn.animationiteration.animation,delete Fn.animationstart.animation),"TransitionEvent"in window||delete Fn.transitionend.transition);function yn(e){if(ds[e])return ds[e];if(!Fn[e])return e;var t=Fn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in $u)return ds[e]=t[a];return e}var Ju=yn("animationend"),Pu=yn("animationiteration"),ed=yn("animationstart"),bf=yn("transitionrun"),wf=yn("transitionstart"),vf=yn("transitioncancel"),td=yn("transitionend"),ad=new Map,cs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cs.push("scrollEnd");function aa(e,t){ad.set(e,t),hn(t,[e])}var Ui=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Wt=[],Kn=0,hs=0;function zi(){for(var e=Kn,t=hs=Kn=0;t<e;){var a=Wt[t];Wt[t++]=null;var n=Wt[t];Wt[t++]=null;var o=Wt[t];Wt[t++]=null;var l=Wt[t];if(Wt[t++]=null,n!==null&&o!==null){var s=n.pending;s===null?o.next=o:(o.next=s.next,s.next=o),n.pending=o}l!==0&&nd(a,o,l)}}function Vi(e,t,a,n){Wt[Kn++]=e,Wt[Kn++]=t,Wt[Kn++]=a,Wt[Kn++]=n,hs|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function ms(e,t,a,n){return Vi(e,t,a,n),Di(e)}function gn(e,t){return Vi(e,null,null,t),Di(e)}function nd(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var o=!1,l=e.return;l!==null;)l.childLanes|=a,n=l.alternate,n!==null&&(n.childLanes|=a),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(o=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,o&&t!==null&&(o=31-vt(a),e=l.hiddenUpdates,n=e[o],n===null?e[o]=[t]:n.push(t),t.lane=a|536870912),l):null}function Di(e){if(50<oi)throw oi=0,kr=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Xn={};function xf(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ut(e,t,a,n){return new xf(e,t,a,n)}function fs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function wa(e,t){var a=e.alternate;return a===null?(a=Ut(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function od(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function _i(e,t,a,n,o,l){var s=0;if(n=e,typeof e=="function")fs(e)&&(s=1);else if(typeof e=="string")s=Ny(e,a,L.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Te:return e=Ut(31,a,t,o),e.elementType=Te,e.lanes=l,e;case te:return pn(a.children,o,l,t);case Oe:s=8,o|=24;break;case qe:return e=Ut(12,a,t,o|2),e.elementType=qe,e.lanes=l,e;case Z:return e=Ut(13,a,t,o),e.elementType=Z,e.lanes=l,e;case xe:return e=Ut(19,a,t,o),e.elementType=xe,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case se:s=10;break e;case Ue:s=9;break e;case Fe:s=11;break e;case $:s=14;break e;case pe:s=16,n=null;break e}s=29,a=Error(d(130,e===null?"null":typeof e,"")),n=null}return t=Ut(s,a,t,o),t.elementType=e,t.type=n,t.lanes=l,t}function pn(e,t,a,n){return e=Ut(7,e,n,t),e.lanes=a,e}function ys(e,t,a){return e=Ut(6,e,null,t),e.lanes=a,e}function id(e){var t=Ut(18,null,null,0);return t.stateNode=e,t}function gs(e,t,a){return t=Ut(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ld=new WeakMap;function Gt(e,t){if(typeof e=="object"&&e!==null){var a=ld.get(e);return a!==void 0?a:(t={value:e,source:t,stack:Pt(t)},ld.set(e,t),t)}return{value:e,source:t,stack:Pt(t)}}var Qn=[],Zn=0,Oi=null,Do=0,Ft=[],Kt=0,Oa=null,da=1,ca="";function va(e,t){Qn[Zn++]=Do,Qn[Zn++]=Oi,Oi=e,Do=t}function sd(e,t,a){Ft[Kt++]=da,Ft[Kt++]=ca,Ft[Kt++]=Oa,Oa=e;var n=da;e=ca;var o=32-vt(n)-1;n&=~(1<<o),a+=1;var l=32-vt(t)+o;if(30<l){var s=o-o%5;l=(n&(1<<s)-1).toString(32),n>>=s,o-=s,da=1<<32-vt(t)+o|a<<o|n,ca=l+e}else da=1<<l|a<<o|n,ca=e}function ps(e){e.return!==null&&(va(e,1),sd(e,1,0))}function bs(e){for(;e===Oi;)Oi=Qn[--Zn],Qn[Zn]=null,Do=Qn[--Zn],Qn[Zn]=null;for(;e===Oa;)Oa=Ft[--Kt],Ft[Kt]=null,ca=Ft[--Kt],Ft[Kt]=null,da=Ft[--Kt],Ft[Kt]=null}function rd(e,t){Ft[Kt++]=da,Ft[Kt++]=ca,Ft[Kt++]=Oa,da=t.id,ca=t.overflow,Oa=e}var ht=null,Le=null,we=!1,Ha=null,Xt=!1,ws=Error(d(519));function Ra(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _o(Gt(t,e)),ws}function ud(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[$e]=e,t[xt]=n,a){case"dialog":me("cancel",t),me("close",t);break;case"iframe":case"object":case"embed":me("load",t);break;case"video":case"audio":for(a=0;a<li.length;a++)me(li[a],t);break;case"source":me("error",t);break;case"img":case"image":case"link":me("error",t),me("load",t);break;case"details":me("toggle",t);break;case"input":me("invalid",t),ku(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":me("invalid",t);break;case"textarea":me("invalid",t),ju(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||Nh(t.textContent,a)?(n.popover!=null&&(me("beforetoggle",t),me("toggle",t)),n.onScroll!=null&&me("scroll",t),n.onScrollEnd!=null&&me("scrollend",t),n.onClick!=null&&(t.onclick=pa),t=!0):t=!1,t||Ra(e,!0)}function dd(e){for(ht=e.return;ht;)switch(ht.tag){case 5:case 31:case 13:Xt=!1;return;case 27:case 3:Xt=!0;return;default:ht=ht.return}}function $n(e){if(e!==ht)return!1;if(!we)return dd(e),we=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Dr(e.type,e.memoizedProps)),a=!a),a&&Le&&Ra(e),dd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Le=zh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Le=zh(e)}else t===27?(t=Le,tn(e.type)?(e=qr,qr=null,Le=e):Le=t):Le=ht?Zt(e.stateNode.nextSibling):null;return!0}function bn(){Le=ht=null,we=!1}function vs(){var e=Ha;return e!==null&&(Tt===null?Tt=e:Tt.push.apply(Tt,e),Ha=null),e}function _o(e){Ha===null?Ha=[e]:Ha.push(e)}var xs=h(null),wn=null,xa=null;function qa(e,t,a){O(xs,t._currentValue),t._currentValue=a}function ka(e){e._currentValue=xs.current,T(xs)}function ks(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Is(e,t,a,n){var o=e.child;for(o!==null&&(o.return=e);o!==null;){var l=o.dependencies;if(l!==null){var s=o.child;l=l.firstContext;e:for(;l!==null;){var u=l;l=o;for(var c=0;c<t.length;c++)if(u.context===t[c]){l.lanes|=a,u=l.alternate,u!==null&&(u.lanes|=a),ks(l.return,a,e),n||(s=null);break e}l=u.next}}else if(o.tag===18){if(s=o.return,s===null)throw Error(d(341));s.lanes|=a,l=s.alternate,l!==null&&(l.lanes|=a),ks(s,a,e),s=null}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===e){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}}function Jn(e,t,a,n){e=null;for(var o=t,l=!1;o!==null;){if(!l){if((o.flags&524288)!==0)l=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var s=o.alternate;if(s===null)throw Error(d(387));if(s=s.memoizedProps,s!==null){var u=o.type;Ct(o.pendingProps.value,s.value)||(e!==null?e.push(u):e=[u])}}else if(o===K.current){if(s=o.alternate,s===null)throw Error(d(387));s.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(e!==null?e.push(ci):e=[ci])}o=o.return}e!==null&&Is(t,e,a,n),t.flags|=262144}function Hi(e){for(e=e.firstContext;e!==null;){if(!Ct(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function vn(e){wn=e,xa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function mt(e){return cd(wn,e)}function Ri(e,t){return wn===null&&vn(e),cd(e,t)}function cd(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},xa===null){if(e===null)throw Error(d(308));xa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else xa=xa.next=t;return a}var kf=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},If=r.unstable_scheduleCallback,jf=r.unstable_NormalPriority,at={$$typeof:se,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function js(){return{controller:new kf,data:new Map,refCount:0}}function Oo(e){e.refCount--,e.refCount===0&&If(jf,function(){e.controller.abort()})}var Ho=null,As=0,Pn=0,eo=null;function Af(e,t){if(Ho===null){var a=Ho=[];As=0,Pn=Tr(),eo={status:"pending",value:void 0,then:function(n){a.push(n)}}}return As++,t.then(hd,hd),t}function hd(){if(--As===0&&Ho!==null){eo!==null&&(eo.status="fulfilled");var e=Ho;Ho=null,Pn=0,eo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Nf(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(o){a.push(o)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var o=0;o<a.length;o++)(0,a[o])(t)},function(o){for(n.status="rejected",n.reason=o,o=0;o<a.length;o++)(0,a[o])(void 0)}),n}var md=f.S;f.S=function(e,t){Zc=gt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Af(e,t),md!==null&&md(e,t)};var xn=h(null);function Ns(){var e=xn.current;return e!==null?e:_e.pooledCache}function qi(e,t){t===null?O(xn,xn.current):O(xn,t.pool)}function fd(){var e=Ns();return e===null?null:{parent:at._currentValue,pool:e}}var to=Error(d(460)),Ss=Error(d(474)),Li=Error(d(542)),Wi={then:function(){}};function yd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function gd(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(pa,pa),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,bd(e),e;default:if(typeof t.status=="string")t.then(pa,pa);else{if(e=_e,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var o=t;o.status="fulfilled",o.value=n}},function(n){if(t.status==="pending"){var o=t;o.status="rejected",o.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,bd(e),e}throw In=t,to}}function kn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(In=a,to):a}}var In=null;function pd(){if(In===null)throw Error(d(459));var e=In;return In=null,e}function bd(e){if(e===to||e===Li)throw Error(d(483))}var ao=null,Ro=0;function Gi(e){var t=Ro;return Ro+=1,ao===null&&(ao=[]),gd(ao,e,t)}function qo(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Fi(e,t){throw t.$$typeof===_?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function wd(e){function t(y,m){if(e){var b=y.deletions;b===null?(y.deletions=[m],y.flags|=16):b.push(m)}}function a(y,m){if(!e)return null;for(;m!==null;)t(y,m),m=m.sibling;return null}function n(y){for(var m=new Map;y!==null;)y.key!==null?m.set(y.key,y):m.set(y.index,y),y=y.sibling;return m}function o(y,m){return y=wa(y,m),y.index=0,y.sibling=null,y}function l(y,m,b){return y.index=b,e?(b=y.alternate,b!==null?(b=b.index,b<m?(y.flags|=67108866,m):b):(y.flags|=67108866,m)):(y.flags|=1048576,m)}function s(y){return e&&y.alternate===null&&(y.flags|=67108866),y}function u(y,m,b,Y){return m===null||m.tag!==6?(m=ys(b,y.mode,Y),m.return=y,m):(m=o(m,b),m.return=y,m)}function c(y,m,b,Y){var Q=b.type;return Q===te?S(y,m,b.props.children,Y,b.key):m!==null&&(m.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===pe&&kn(Q)===m.type)?(m=o(m,b.props),qo(m,b),m.return=y,m):(m=_i(b.type,b.key,b.props,null,y.mode,Y),qo(m,b),m.return=y,m)}function w(y,m,b,Y){return m===null||m.tag!==4||m.stateNode.containerInfo!==b.containerInfo||m.stateNode.implementation!==b.implementation?(m=gs(b,y.mode,Y),m.return=y,m):(m=o(m,b.children||[]),m.return=y,m)}function S(y,m,b,Y,Q){return m===null||m.tag!==7?(m=pn(b,y.mode,Y,Q),m.return=y,m):(m=o(m,b),m.return=y,m)}function E(y,m,b){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=ys(""+m,y.mode,b),m.return=y,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case F:return b=_i(m.type,m.key,m.props,null,y.mode,b),qo(b,m),b.return=y,b;case ee:return m=gs(m,y.mode,b),m.return=y,m;case pe:return m=kn(m),E(y,m,b)}if(Ve(m)||oe(m))return m=pn(m,y.mode,b,null),m.return=y,m;if(typeof m.then=="function")return E(y,Gi(m),b);if(m.$$typeof===se)return E(y,Ri(y,m),b);Fi(y,m)}return null}function v(y,m,b,Y){var Q=m!==null?m.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return Q!==null?null:u(y,m,""+b,Y);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case F:return b.key===Q?c(y,m,b,Y):null;case ee:return b.key===Q?w(y,m,b,Y):null;case pe:return b=kn(b),v(y,m,b,Y)}if(Ve(b)||oe(b))return Q!==null?null:S(y,m,b,Y,null);if(typeof b.then=="function")return v(y,m,Gi(b),Y);if(b.$$typeof===se)return v(y,m,Ri(y,b),Y);Fi(y,b)}return null}function j(y,m,b,Y,Q){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return y=y.get(b)||null,u(m,y,""+Y,Q);if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case F:return y=y.get(Y.key===null?b:Y.key)||null,c(m,y,Y,Q);case ee:return y=y.get(Y.key===null?b:Y.key)||null,w(m,y,Y,Q);case pe:return Y=kn(Y),j(y,m,b,Y,Q)}if(Ve(Y)||oe(Y))return y=y.get(b)||null,S(m,y,Y,Q,null);if(typeof Y.then=="function")return j(y,m,b,Gi(Y),Q);if(Y.$$typeof===se)return j(y,m,b,Ri(m,Y),Q);Fi(m,Y)}return null}function W(y,m,b,Y){for(var Q=null,Ie=null,G=m,re=m=0,ge=null;G!==null&&re<b.length;re++){G.index>re?(ge=G,G=null):ge=G.sibling;var je=v(y,G,b[re],Y);if(je===null){G===null&&(G=ge);break}e&&G&&je.alternate===null&&t(y,G),m=l(je,m,re),Ie===null?Q=je:Ie.sibling=je,Ie=je,G=ge}if(re===b.length)return a(y,G),we&&va(y,re),Q;if(G===null){for(;re<b.length;re++)G=E(y,b[re],Y),G!==null&&(m=l(G,m,re),Ie===null?Q=G:Ie.sibling=G,Ie=G);return we&&va(y,re),Q}for(G=n(G);re<b.length;re++)ge=j(G,y,re,b[re],Y),ge!==null&&(e&&ge.alternate!==null&&G.delete(ge.key===null?re:ge.key),m=l(ge,m,re),Ie===null?Q=ge:Ie.sibling=ge,Ie=ge);return e&&G.forEach(function(sn){return t(y,sn)}),we&&va(y,re),Q}function P(y,m,b,Y){if(b==null)throw Error(d(151));for(var Q=null,Ie=null,G=m,re=m=0,ge=null,je=b.next();G!==null&&!je.done;re++,je=b.next()){G.index>re?(ge=G,G=null):ge=G.sibling;var sn=v(y,G,je.value,Y);if(sn===null){G===null&&(G=ge);break}e&&G&&sn.alternate===null&&t(y,G),m=l(sn,m,re),Ie===null?Q=sn:Ie.sibling=sn,Ie=sn,G=ge}if(je.done)return a(y,G),we&&va(y,re),Q;if(G===null){for(;!je.done;re++,je=b.next())je=E(y,je.value,Y),je!==null&&(m=l(je,m,re),Ie===null?Q=je:Ie.sibling=je,Ie=je);return we&&va(y,re),Q}for(G=n(G);!je.done;re++,je=b.next())je=j(G,y,re,je.value,Y),je!==null&&(e&&je.alternate!==null&&G.delete(je.key===null?re:je.key),m=l(je,m,re),Ie===null?Q=je:Ie.sibling=je,Ie=je);return e&&G.forEach(function(Dy){return t(y,Dy)}),we&&va(y,re),Q}function Ce(y,m,b,Y){if(typeof b=="object"&&b!==null&&b.type===te&&b.key===null&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case F:e:{for(var Q=b.key;m!==null;){if(m.key===Q){if(Q=b.type,Q===te){if(m.tag===7){a(y,m.sibling),Y=o(m,b.props.children),Y.return=y,y=Y;break e}}else if(m.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===pe&&kn(Q)===m.type){a(y,m.sibling),Y=o(m,b.props),qo(Y,b),Y.return=y,y=Y;break e}a(y,m);break}else t(y,m);m=m.sibling}b.type===te?(Y=pn(b.props.children,y.mode,Y,b.key),Y.return=y,y=Y):(Y=_i(b.type,b.key,b.props,null,y.mode,Y),qo(Y,b),Y.return=y,y=Y)}return s(y);case ee:e:{for(Q=b.key;m!==null;){if(m.key===Q)if(m.tag===4&&m.stateNode.containerInfo===b.containerInfo&&m.stateNode.implementation===b.implementation){a(y,m.sibling),Y=o(m,b.children||[]),Y.return=y,y=Y;break e}else{a(y,m);break}else t(y,m);m=m.sibling}Y=gs(b,y.mode,Y),Y.return=y,y=Y}return s(y);case pe:return b=kn(b),Ce(y,m,b,Y)}if(Ve(b))return W(y,m,b,Y);if(oe(b)){if(Q=oe(b),typeof Q!="function")throw Error(d(150));return b=Q.call(b),P(y,m,b,Y)}if(typeof b.then=="function")return Ce(y,m,Gi(b),Y);if(b.$$typeof===se)return Ce(y,m,Ri(y,b),Y);Fi(y,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,m!==null&&m.tag===6?(a(y,m.sibling),Y=o(m,b),Y.return=y,y=Y):(a(y,m),Y=ys(b,y.mode,Y),Y.return=y,y=Y),s(y)):a(y,m)}return function(y,m,b,Y){try{Ro=0;var Q=Ce(y,m,b,Y);return ao=null,Q}catch(G){if(G===to||G===Li)throw G;var Ie=Ut(29,G,null,y.mode);return Ie.lanes=Y,Ie.return=y,Ie}finally{}}}var jn=wd(!0),vd=wd(!1),La=!1;function Ts(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ys(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Wa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ga(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Ae&2)!==0){var o=n.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),n.pending=t,t=Di(e),nd(e,null,a),t}return Vi(e,n,t,a),Di(e)}function Lo(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,He(e,a)}}function Ms(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var o=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};l===null?o=l=s:l=l.next=s,a=a.next}while(a!==null);l===null?o=l=t:l=l.next=t}else o=l=t;a={baseState:n.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Es=!1;function Wo(){if(Es){var e=eo;if(e!==null)throw e}}function Go(e,t,a,n){Es=!1;var o=e.updateQueue;La=!1;var l=o.firstBaseUpdate,s=o.lastBaseUpdate,u=o.shared.pending;if(u!==null){o.shared.pending=null;var c=u,w=c.next;c.next=null,s===null?l=w:s.next=w,s=c;var S=e.alternate;S!==null&&(S=S.updateQueue,u=S.lastBaseUpdate,u!==s&&(u===null?S.firstBaseUpdate=w:u.next=w,S.lastBaseUpdate=c))}if(l!==null){var E=o.baseState;s=0,S=w=c=null,u=l;do{var v=u.lane&-536870913,j=v!==u.lane;if(j?(ye&v)===v:(n&v)===v){v!==0&&v===Pn&&(Es=!0),S!==null&&(S=S.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{var W=e,P=u;v=t;var Ce=a;switch(P.tag){case 1:if(W=P.payload,typeof W=="function"){E=W.call(Ce,E,v);break e}E=W;break e;case 3:W.flags=W.flags&-65537|128;case 0:if(W=P.payload,v=typeof W=="function"?W.call(Ce,E,v):W,v==null)break e;E=z({},E,v);break e;case 2:La=!0}}v=u.callback,v!==null&&(e.flags|=64,j&&(e.flags|=8192),j=o.callbacks,j===null?o.callbacks=[v]:j.push(v))}else j={lane:v,tag:u.tag,payload:u.payload,callback:u.callback,next:null},S===null?(w=S=j,c=E):S=S.next=j,s|=v;if(u=u.next,u===null){if(u=o.shared.pending,u===null)break;j=u,u=j.next,j.next=null,o.lastBaseUpdate=j,o.shared.pending=null}}while(!0);S===null&&(c=E),o.baseState=c,o.firstBaseUpdate=w,o.lastBaseUpdate=S,l===null&&(o.shared.lanes=0),Za|=s,e.lanes=s,e.memoizedState=E}}function xd(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function kd(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)xd(a[e],t)}var no=h(null),Ki=h(0);function Id(e,t){e=Ea,O(Ki,e),O(no,t),Ea=e|t.baseLanes}function Bs(){O(Ki,Ea),O(no,no.current)}function Cs(){Ea=Ki.current,T(no),T(Ki)}var zt=h(null),Qt=null;function Fa(e){var t=e.alternate;O(Je,Je.current&1),O(zt,e),Qt===null&&(t===null||no.current!==null||t.memoizedState!==null)&&(Qt=e)}function Us(e){O(Je,Je.current),O(zt,e),Qt===null&&(Qt=e)}function jd(e){e.tag===22?(O(Je,Je.current),O(zt,e),Qt===null&&(Qt=e)):Ka()}function Ka(){O(Je,Je.current),O(zt,zt.current)}function Vt(e){T(zt),Qt===e&&(Qt=null),T(Je)}var Je=h(0);function Xi(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Hr(a)||Rr(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ia=0,le=null,Ee=null,nt=null,Qi=!1,oo=!1,An=!1,Zi=0,Fo=0,io=null,Sf=0;function Ke(){throw Error(d(321))}function zs(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Ct(e[a],t[a]))return!1;return!0}function Vs(e,t,a,n,o,l){return Ia=l,le=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,f.H=e===null||e.memoizedState===null?sc:$s,An=!1,l=a(n,o),An=!1,oo&&(l=Nd(t,a,n,o)),Ad(e),l}function Ad(e){f.H=Qo;var t=Ee!==null&&Ee.next!==null;if(Ia=0,nt=Ee=le=null,Qi=!1,Fo=0,io=null,t)throw Error(d(300));e===null||ot||(e=e.dependencies,e!==null&&Hi(e)&&(ot=!0))}function Nd(e,t,a,n){le=e;var o=0;do{if(oo&&(io=null),Fo=0,oo=!1,25<=o)throw Error(d(301));if(o+=1,nt=Ee=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}f.H=rc,l=t(a,n)}while(oo);return l}function Tf(){var e=f.H,t=e.useState()[0];return t=typeof t.then=="function"?Ko(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&(le.flags|=1024),t}function Ds(){var e=Zi!==0;return Zi=0,e}function _s(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Os(e){if(Qi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Qi=!1}Ia=0,nt=Ee=le=null,oo=!1,Fo=Zi=0,io=null}function kt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nt===null?le.memoizedState=nt=e:nt=nt.next=e,nt}function Pe(){if(Ee===null){var e=le.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=nt===null?le.memoizedState:nt.next;if(t!==null)nt=t,Ee=e;else{if(e===null)throw le.alternate===null?Error(d(467)):Error(d(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},nt===null?le.memoizedState=nt=e:nt=nt.next=e}return nt}function $i(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ko(e){var t=Fo;return Fo+=1,io===null&&(io=[]),e=gd(io,e,t),t=le,(nt===null?t.memoizedState:nt.next)===null&&(t=t.alternate,f.H=t===null||t.memoizedState===null?sc:$s),e}function Ji(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ko(e);if(e.$$typeof===se)return mt(e)}throw Error(d(438,String(e)))}function Hs(e){var t=null,a=le.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=le.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(o){return o.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=$i(),le.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=Qe;return t.index++,a}function ja(e,t){return typeof t=="function"?t(e):t}function Pi(e){var t=Pe();return Rs(t,Ee,e)}function Rs(e,t,a){var n=e.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=a;var o=e.baseQueue,l=n.pending;if(l!==null){if(o!==null){var s=o.next;o.next=l.next,l.next=s}t.baseQueue=o=l,n.pending=null}if(l=e.baseState,o===null)e.memoizedState=l;else{t=o.next;var u=s=null,c=null,w=t,S=!1;do{var E=w.lane&-536870913;if(E!==w.lane?(ye&E)===E:(Ia&E)===E){var v=w.revertLane;if(v===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),E===Pn&&(S=!0);else if((Ia&v)===v){w=w.next,v===Pn&&(S=!0);continue}else E={lane:0,revertLane:w.revertLane,gesture:null,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null},c===null?(u=c=E,s=l):c=c.next=E,le.lanes|=v,Za|=v;E=w.action,An&&a(l,E),l=w.hasEagerState?w.eagerState:a(l,E)}else v={lane:E,revertLane:w.revertLane,gesture:w.gesture,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null},c===null?(u=c=v,s=l):c=c.next=v,le.lanes|=E,Za|=E;w=w.next}while(w!==null&&w!==t);if(c===null?s=l:c.next=u,!Ct(l,e.memoizedState)&&(ot=!0,S&&(a=eo,a!==null)))throw a;e.memoizedState=l,e.baseState=s,e.baseQueue=c,n.lastRenderedState=l}return o===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function qs(e){var t=Pe(),a=t.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=e;var n=a.dispatch,o=a.pending,l=t.memoizedState;if(o!==null){a.pending=null;var s=o=o.next;do l=e(l,s.action),s=s.next;while(s!==o);Ct(l,t.memoizedState)||(ot=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function Sd(e,t,a){var n=le,o=Pe(),l=we;if(l){if(a===void 0)throw Error(d(407));a=a()}else a=t();var s=!Ct((Ee||o).memoizedState,a);if(s&&(o.memoizedState=a,ot=!0),o=o.queue,Gs(Md.bind(null,n,o,e),[e]),o.getSnapshot!==t||s||nt!==null&&nt.memoizedState.tag&1){if(n.flags|=2048,lo(9,{destroy:void 0},Yd.bind(null,n,o,a,t),null),_e===null)throw Error(d(349));l||(Ia&127)!==0||Td(n,t,a)}return a}function Td(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=le.updateQueue,t===null?(t=$i(),le.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Yd(e,t,a,n){t.value=a,t.getSnapshot=n,Ed(t)&&Bd(e)}function Md(e,t,a){return a(function(){Ed(t)&&Bd(e)})}function Ed(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Ct(e,a)}catch{return!0}}function Bd(e){var t=gn(e,2);t!==null&&Yt(t,e,2)}function Ls(e){var t=kt();if(typeof e=="function"){var a=e;if(e=a(),An){sa(!0);try{a()}finally{sa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ja,lastRenderedState:e},t}function Cd(e,t,a,n){return e.baseState=a,Rs(e,Ee,typeof n=="function"?n:ja)}function Yf(e,t,a,n,o){if(al(e))throw Error(d(485));if(e=t.action,e!==null){var l={payload:o,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){l.listeners.push(s)}};f.T!==null?a(!0):l.isTransition=!1,n(l),a=t.pending,a===null?(l.next=t.pending=l,Ud(t,l)):(l.next=a.next,t.pending=a.next=l)}}function Ud(e,t){var a=t.action,n=t.payload,o=e.state;if(t.isTransition){var l=f.T,s={};f.T=s;try{var u=a(o,n),c=f.S;c!==null&&c(s,u),zd(e,t,u)}catch(w){Ws(e,t,w)}finally{l!==null&&s.types!==null&&(l.types=s.types),f.T=l}}else try{l=a(o,n),zd(e,t,l)}catch(w){Ws(e,t,w)}}function zd(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Vd(e,t,n)},function(n){return Ws(e,t,n)}):Vd(e,t,a)}function Vd(e,t,a){t.status="fulfilled",t.value=a,Dd(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Ud(e,a)))}function Ws(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,Dd(t),t=t.next;while(t!==n)}e.action=null}function Dd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function _d(e,t){return t}function Od(e,t){if(we){var a=_e.formState;if(a!==null){e:{var n=le;if(we){if(Le){t:{for(var o=Le,l=Xt;o.nodeType!==8;){if(!l){o=null;break t}if(o=Zt(o.nextSibling),o===null){o=null;break t}}l=o.data,o=l==="F!"||l==="F"?o:null}if(o){Le=Zt(o.nextSibling),n=o.data==="F!";break e}}Ra(n)}n=!1}n&&(t=a[0])}}return a=kt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_d,lastRenderedState:t},a.queue=n,a=oc.bind(null,le,n),n.dispatch=a,n=Ls(!1),l=Zs.bind(null,le,!1,n.queue),n=kt(),o={state:t,dispatch:null,action:e,pending:null},n.queue=o,a=Yf.bind(null,le,o,l,a),o.dispatch=a,n.memoizedState=e,[t,a,!1]}function Hd(e){var t=Pe();return Rd(t,Ee,e)}function Rd(e,t,a){if(t=Rs(e,t,_d)[0],e=Pi(ja)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Ko(t)}catch(s){throw s===to?Li:s}else n=t;t=Pe();var o=t.queue,l=o.dispatch;return a!==t.memoizedState&&(le.flags|=2048,lo(9,{destroy:void 0},Mf.bind(null,o,a),null)),[n,l,e]}function Mf(e,t){e.action=t}function qd(e){var t=Pe(),a=Ee;if(a!==null)return Rd(t,a,e);Pe(),t=t.memoizedState,a=Pe();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function lo(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=le.updateQueue,t===null&&(t=$i(),le.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Ld(){return Pe().memoizedState}function el(e,t,a,n){var o=kt();le.flags|=e,o.memoizedState=lo(1|t,{destroy:void 0},a,n===void 0?null:n)}function tl(e,t,a,n){var o=Pe();n=n===void 0?null:n;var l=o.memoizedState.inst;Ee!==null&&n!==null&&zs(n,Ee.memoizedState.deps)?o.memoizedState=lo(t,l,a,n):(le.flags|=e,o.memoizedState=lo(1|t,l,a,n))}function Wd(e,t){el(8390656,8,e,t)}function Gs(e,t){tl(2048,8,e,t)}function Ef(e){le.flags|=4;var t=le.updateQueue;if(t===null)t=$i(),le.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Gd(e){var t=Pe().memoizedState;return Ef({ref:t,nextImpl:e}),function(){if((Ae&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function Fd(e,t){return tl(4,2,e,t)}function Kd(e,t){return tl(4,4,e,t)}function Xd(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qd(e,t,a){a=a!=null?a.concat([e]):null,tl(4,4,Xd.bind(null,t,e),a)}function Fs(){}function Zd(e,t){var a=Pe();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&zs(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function $d(e,t){var a=Pe();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&zs(t,n[1]))return n[0];if(n=e(),An){sa(!0);try{e()}finally{sa(!1)}}return a.memoizedState=[n,t],n}function Ks(e,t,a){return a===void 0||(Ia&1073741824)!==0&&(ye&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Jc(),le.lanes|=e,Za|=e,a)}function Jd(e,t,a,n){return Ct(a,t)?a:no.current!==null?(e=Ks(e,a,n),Ct(e,t)||(ot=!0),e):(Ia&42)===0||(Ia&1073741824)!==0&&(ye&261930)===0?(ot=!0,e.memoizedState=a):(e=Jc(),le.lanes|=e,Za|=e,t)}function Pd(e,t,a,n,o){var l=M.p;M.p=l!==0&&8>l?l:8;var s=f.T,u={};f.T=u,Zs(e,!1,t,a);try{var c=o(),w=f.S;if(w!==null&&w(u,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var S=Nf(c,n);Xo(e,t,S,Ot(e))}else Xo(e,t,n,Ot(e))}catch(E){Xo(e,t,{then:function(){},status:"rejected",reason:E},Ot())}finally{M.p=l,s!==null&&u.types!==null&&(s.types=u.types),f.T=s}}function Bf(){}function Xs(e,t,a,n){if(e.tag!==5)throw Error(d(476));var o=ec(e).queue;Pd(e,o,t,U,a===null?Bf:function(){return tc(e),a(n)})}function ec(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:U,baseState:U,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ja,lastRenderedState:U},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ja,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function tc(e){var t=ec(e);t.next===null&&(t=e.alternate.memoizedState),Xo(e,t.next.queue,{},Ot())}function Qs(){return mt(ci)}function ac(){return Pe().memoizedState}function nc(){return Pe().memoizedState}function Cf(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Ot();e=Wa(a);var n=Ga(t,e,a);n!==null&&(Yt(n,t,a),Lo(n,t,a)),t={cache:js()},e.payload=t;return}t=t.return}}function Uf(e,t,a){var n=Ot();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},al(e)?ic(t,a):(a=ms(e,t,a,n),a!==null&&(Yt(a,e,n),lc(a,t,n)))}function oc(e,t,a){var n=Ot();Xo(e,t,a,n)}function Xo(e,t,a,n){var o={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(al(e))ic(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var s=t.lastRenderedState,u=l(s,a);if(o.hasEagerState=!0,o.eagerState=u,Ct(u,s))return Vi(e,t,o,0),_e===null&&zi(),!1}catch{}finally{}if(a=ms(e,t,o,n),a!==null)return Yt(a,e,n),lc(a,t,n),!0}return!1}function Zs(e,t,a,n){if(n={lane:2,revertLane:Tr(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},al(e)){if(t)throw Error(d(479))}else t=ms(e,a,n,2),t!==null&&Yt(t,e,2)}function al(e){var t=e.alternate;return e===le||t!==null&&t===le}function ic(e,t){oo=Qi=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function lc(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,He(e,a)}}var Qo={readContext:mt,use:Ji,useCallback:Ke,useContext:Ke,useEffect:Ke,useImperativeHandle:Ke,useLayoutEffect:Ke,useInsertionEffect:Ke,useMemo:Ke,useReducer:Ke,useRef:Ke,useState:Ke,useDebugValue:Ke,useDeferredValue:Ke,useTransition:Ke,useSyncExternalStore:Ke,useId:Ke,useHostTransitionStatus:Ke,useFormState:Ke,useActionState:Ke,useOptimistic:Ke,useMemoCache:Ke,useCacheRefresh:Ke};Qo.useEffectEvent=Ke;var sc={readContext:mt,use:Ji,useCallback:function(e,t){return kt().memoizedState=[e,t===void 0?null:t],e},useContext:mt,useEffect:Wd,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,el(4194308,4,Xd.bind(null,t,e),a)},useLayoutEffect:function(e,t){return el(4194308,4,e,t)},useInsertionEffect:function(e,t){el(4,2,e,t)},useMemo:function(e,t){var a=kt();t=t===void 0?null:t;var n=e();if(An){sa(!0);try{e()}finally{sa(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=kt();if(a!==void 0){var o=a(t);if(An){sa(!0);try{a(t)}finally{sa(!1)}}}else o=t;return n.memoizedState=n.baseState=o,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:o},n.queue=e,e=e.dispatch=Uf.bind(null,le,e),[n.memoizedState,e]},useRef:function(e){var t=kt();return e={current:e},t.memoizedState=e},useState:function(e){e=Ls(e);var t=e.queue,a=oc.bind(null,le,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Fs,useDeferredValue:function(e,t){var a=kt();return Ks(a,e,t)},useTransition:function(){var e=Ls(!1);return e=Pd.bind(null,le,e.queue,!0,!1),kt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=le,o=kt();if(we){if(a===void 0)throw Error(d(407));a=a()}else{if(a=t(),_e===null)throw Error(d(349));(ye&127)!==0||Td(n,t,a)}o.memoizedState=a;var l={value:a,getSnapshot:t};return o.queue=l,Wd(Md.bind(null,n,l,e),[e]),n.flags|=2048,lo(9,{destroy:void 0},Yd.bind(null,n,l,a,t),null),a},useId:function(){var e=kt(),t=_e.identifierPrefix;if(we){var a=ca,n=da;a=(n&~(1<<32-vt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Zi++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Sf++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Qs,useFormState:Od,useActionState:Od,useOptimistic:function(e){var t=kt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Zs.bind(null,le,!0,a),a.dispatch=t,[e,t]},useMemoCache:Hs,useCacheRefresh:function(){return kt().memoizedState=Cf.bind(null,le)},useEffectEvent:function(e){var t=kt(),a={impl:e};return t.memoizedState=a,function(){if((Ae&2)!==0)throw Error(d(440));return a.impl.apply(void 0,arguments)}}},$s={readContext:mt,use:Ji,useCallback:Zd,useContext:mt,useEffect:Gs,useImperativeHandle:Qd,useInsertionEffect:Fd,useLayoutEffect:Kd,useMemo:$d,useReducer:Pi,useRef:Ld,useState:function(){return Pi(ja)},useDebugValue:Fs,useDeferredValue:function(e,t){var a=Pe();return Jd(a,Ee.memoizedState,e,t)},useTransition:function(){var e=Pi(ja)[0],t=Pe().memoizedState;return[typeof e=="boolean"?e:Ko(e),t]},useSyncExternalStore:Sd,useId:ac,useHostTransitionStatus:Qs,useFormState:Hd,useActionState:Hd,useOptimistic:function(e,t){var a=Pe();return Cd(a,Ee,e,t)},useMemoCache:Hs,useCacheRefresh:nc};$s.useEffectEvent=Gd;var rc={readContext:mt,use:Ji,useCallback:Zd,useContext:mt,useEffect:Gs,useImperativeHandle:Qd,useInsertionEffect:Fd,useLayoutEffect:Kd,useMemo:$d,useReducer:qs,useRef:Ld,useState:function(){return qs(ja)},useDebugValue:Fs,useDeferredValue:function(e,t){var a=Pe();return Ee===null?Ks(a,e,t):Jd(a,Ee.memoizedState,e,t)},useTransition:function(){var e=qs(ja)[0],t=Pe().memoizedState;return[typeof e=="boolean"?e:Ko(e),t]},useSyncExternalStore:Sd,useId:ac,useHostTransitionStatus:Qs,useFormState:qd,useActionState:qd,useOptimistic:function(e,t){var a=Pe();return Ee!==null?Cd(a,Ee,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Hs,useCacheRefresh:nc};rc.useEffectEvent=Gd;function Js(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:z({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Ps={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Ot(),o=Wa(n);o.payload=t,a!=null&&(o.callback=a),t=Ga(e,o,n),t!==null&&(Yt(t,e,n),Lo(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Ot(),o=Wa(n);o.tag=1,o.payload=t,a!=null&&(o.callback=a),t=Ga(e,o,n),t!==null&&(Yt(t,e,n),Lo(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ot(),n=Wa(a);n.tag=2,t!=null&&(n.callback=t),t=Ga(e,n,a),t!==null&&(Yt(t,e,a),Lo(t,e,a))}};function uc(e,t,a,n,o,l,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,s):t.prototype&&t.prototype.isPureReactComponent?!zo(a,n)||!zo(o,l):!0}function dc(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Ps.enqueueReplaceState(t,t.state,null)}function Nn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=z({},a));for(var o in e)a[o]===void 0&&(a[o]=e[o])}return a}function cc(e){Ui(e)}function hc(e){console.error(e)}function mc(e){Ui(e)}function nl(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function fc(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function er(e,t,a){return a=Wa(a),a.tag=3,a.payload={element:null},a.callback=function(){nl(e,t)},a}function yc(e){return e=Wa(e),e.tag=3,e}function gc(e,t,a,n){var o=a.type.getDerivedStateFromError;if(typeof o=="function"){var l=n.value;e.payload=function(){return o(l)},e.callback=function(){fc(t,a,n)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){fc(t,a,n),typeof o!="function"&&($a===null?$a=new Set([this]):$a.add(this));var u=n.stack;this.componentDidCatch(n.value,{componentStack:u!==null?u:""})})}function zf(e,t,a,n,o){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Jn(t,a,o,!0),a=zt.current,a!==null){switch(a.tag){case 31:case 13:return Qt===null?yl():a.alternate===null&&Xe===0&&(Xe=3),a.flags&=-257,a.flags|=65536,a.lanes=o,n===Wi?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),Ar(e,n,o)),!1;case 22:return a.flags|=65536,n===Wi?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),Ar(e,n,o)),!1}throw Error(d(435,a.tag))}return Ar(e,n,o),yl(),!1}if(we)return t=zt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=o,n!==ws&&(e=Error(d(422),{cause:n}),_o(Gt(e,a)))):(n!==ws&&(t=Error(d(423),{cause:n}),_o(Gt(t,a))),e=e.current.alternate,e.flags|=65536,o&=-o,e.lanes|=o,n=Gt(n,a),o=er(e.stateNode,n,o),Ms(e,o),Xe!==4&&(Xe=2)),!1;var l=Error(d(520),{cause:n});if(l=Gt(l,a),ni===null?ni=[l]:ni.push(l),Xe!==4&&(Xe=2),t===null)return!0;n=Gt(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=o&-o,a.lanes|=e,e=er(a.stateNode,n,e),Ms(a,e),!1;case 1:if(t=a.type,l=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&($a===null||!$a.has(l))))return a.flags|=65536,o&=-o,a.lanes|=o,o=yc(o),gc(o,e,a,n),Ms(a,o),!1}a=a.return}while(a!==null);return!1}var tr=Error(d(461)),ot=!1;function ft(e,t,a,n){t.child=e===null?vd(t,null,a,n):jn(t,e.child,a,n)}function pc(e,t,a,n,o){a=a.render;var l=t.ref;if("ref"in n){var s={};for(var u in n)u!=="ref"&&(s[u]=n[u])}else s=n;return vn(t),n=Vs(e,t,a,s,l,o),u=Ds(),e!==null&&!ot?(_s(e,t,o),Aa(e,t,o)):(we&&u&&ps(t),t.flags|=1,ft(e,t,n,o),t.child)}function bc(e,t,a,n,o){if(e===null){var l=a.type;return typeof l=="function"&&!fs(l)&&l.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=l,wc(e,t,l,n,o)):(e=_i(a.type,null,n,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!ur(e,o)){var s=l.memoizedProps;if(a=a.compare,a=a!==null?a:zo,a(s,n)&&e.ref===t.ref)return Aa(e,t,o)}return t.flags|=1,e=wa(l,n),e.ref=t.ref,e.return=t,t.child=e}function wc(e,t,a,n,o){if(e!==null){var l=e.memoizedProps;if(zo(l,n)&&e.ref===t.ref)if(ot=!1,t.pendingProps=n=l,ur(e,o))(e.flags&131072)!==0&&(ot=!0);else return t.lanes=e.lanes,Aa(e,t,o)}return ar(e,t,a,n,o)}function vc(e,t,a,n){var o=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|a:a,e!==null){for(n=t.child=e.child,o=0;n!==null;)o=o|n.lanes|n.childLanes,n=n.sibling;n=o&~l}else n=0,t.child=null;return xc(e,t,l,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&qi(t,l!==null?l.cachePool:null),l!==null?Id(t,l):Bs(),jd(t);else return n=t.lanes=536870912,xc(e,t,l!==null?l.baseLanes|a:a,a,n)}else l!==null?(qi(t,l.cachePool),Id(t,l),Ka(),t.memoizedState=null):(e!==null&&qi(t,null),Bs(),Ka());return ft(e,t,o,a),t.child}function Zo(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function xc(e,t,a,n,o){var l=Ns();return l=l===null?null:{parent:at._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&qi(t,null),Bs(),jd(t),e!==null&&Jn(e,t,n,!0),t.childLanes=o,null}function ol(e,t){return t=ll({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function kc(e,t,a){return jn(t,e.child,null,a),e=ol(t,t.pendingProps),e.flags|=2,Vt(t),t.memoizedState=null,e}function Vf(e,t,a){var n=t.pendingProps,o=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(we){if(n.mode==="hidden")return e=ol(t,n),t.lanes=536870912,Zo(null,e);if(Us(t),(e=Le)?(e=Uh(e,Xt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Oa!==null?{id:da,overflow:ca}:null,retryLane:536870912,hydrationErrors:null},a=id(e),a.return=t,t.child=a,ht=t,Le=null)):e=null,e===null)throw Ra(t);return t.lanes=536870912,null}return ol(t,n)}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(Us(t),o)if(t.flags&256)t.flags&=-257,t=kc(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(ot||Jn(e,t,a,!1),o=(a&e.childLanes)!==0,ot||o){if(n=_e,n!==null&&(s=ea(n,a),s!==0&&s!==l.retryLane))throw l.retryLane=s,gn(e,s),Yt(n,e,s),tr;yl(),t=kc(e,t,a)}else e=l.treeContext,Le=Zt(s.nextSibling),ht=t,we=!0,Ha=null,Xt=!1,e!==null&&rd(t,e),t=ol(t,n),t.flags|=4096;return t}return e=wa(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function il(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(d(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function ar(e,t,a,n,o){return vn(t),a=Vs(e,t,a,n,void 0,o),n=Ds(),e!==null&&!ot?(_s(e,t,o),Aa(e,t,o)):(we&&n&&ps(t),t.flags|=1,ft(e,t,a,o),t.child)}function Ic(e,t,a,n,o,l){return vn(t),t.updateQueue=null,a=Nd(t,n,a,o),Ad(e),n=Ds(),e!==null&&!ot?(_s(e,t,l),Aa(e,t,l)):(we&&n&&ps(t),t.flags|=1,ft(e,t,a,l),t.child)}function jc(e,t,a,n,o){if(vn(t),t.stateNode===null){var l=Xn,s=a.contextType;typeof s=="object"&&s!==null&&(l=mt(s)),l=new a(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Ps,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},Ts(t),s=a.contextType,l.context=typeof s=="object"&&s!==null?mt(s):Xn,l.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Js(t,a,s,n),l.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(s=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),s!==l.state&&Ps.enqueueReplaceState(l,l.state,null),Go(t,n,l,o),Wo(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var u=t.memoizedProps,c=Nn(a,u);l.props=c;var w=l.context,S=a.contextType;s=Xn,typeof S=="object"&&S!==null&&(s=mt(S));var E=a.getDerivedStateFromProps;S=typeof E=="function"||typeof l.getSnapshotBeforeUpdate=="function",u=t.pendingProps!==u,S||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u||w!==s)&&dc(t,l,n,s),La=!1;var v=t.memoizedState;l.state=v,Go(t,n,l,o),Wo(),w=t.memoizedState,u||v!==w||La?(typeof E=="function"&&(Js(t,a,E,n),w=t.memoizedState),(c=La||uc(t,a,c,n,v,w,s))?(S||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=w),l.props=n,l.state=w,l.context=s,n=c):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,Ys(e,t),s=t.memoizedProps,S=Nn(a,s),l.props=S,E=t.pendingProps,v=l.context,w=a.contextType,c=Xn,typeof w=="object"&&w!==null&&(c=mt(w)),u=a.getDerivedStateFromProps,(w=typeof u=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==E||v!==c)&&dc(t,l,n,c),La=!1,v=t.memoizedState,l.state=v,Go(t,n,l,o),Wo();var j=t.memoizedState;s!==E||v!==j||La||e!==null&&e.dependencies!==null&&Hi(e.dependencies)?(typeof u=="function"&&(Js(t,a,u,n),j=t.memoizedState),(S=La||uc(t,a,S,n,v,j,c)||e!==null&&e.dependencies!==null&&Hi(e.dependencies))?(w||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,j,c),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,j,c)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=j),l.props=n,l.state=j,l.context=c,n=S):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,il(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=jn(t,e.child,null,o),t.child=jn(t,null,a,o)):ft(e,t,a,o),t.memoizedState=l.state,e=t.child):e=Aa(e,t,o),e}function Ac(e,t,a,n){return bn(),t.flags|=256,ft(e,t,a,n),t.child}var nr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function or(e){return{baseLanes:e,cachePool:fd()}}function ir(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=_t),e}function Nc(e,t,a){var n=t.pendingProps,o=!1,l=(t.flags&128)!==0,s;if((s=l)||(s=e!==null&&e.memoizedState===null?!1:(Je.current&2)!==0),s&&(o=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(we){if(o?Fa(t):Ka(),(e=Le)?(e=Uh(e,Xt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Oa!==null?{id:da,overflow:ca}:null,retryLane:536870912,hydrationErrors:null},a=id(e),a.return=t,t.child=a,ht=t,Le=null)):e=null,e===null)throw Ra(t);return Rr(e)?t.lanes=32:t.lanes=536870912,null}var u=n.children;return n=n.fallback,o?(Ka(),o=t.mode,u=ll({mode:"hidden",children:u},o),n=pn(n,o,a,null),u.return=t,n.return=t,u.sibling=n,t.child=u,n=t.child,n.memoizedState=or(a),n.childLanes=ir(e,s,a),t.memoizedState=nr,Zo(null,n)):(Fa(t),lr(t,u))}var c=e.memoizedState;if(c!==null&&(u=c.dehydrated,u!==null)){if(l)t.flags&256?(Fa(t),t.flags&=-257,t=sr(e,t,a)):t.memoizedState!==null?(Ka(),t.child=e.child,t.flags|=128,t=null):(Ka(),u=n.fallback,o=t.mode,n=ll({mode:"visible",children:n.children},o),u=pn(u,o,a,null),u.flags|=2,n.return=t,u.return=t,n.sibling=u,t.child=n,jn(t,e.child,null,a),n=t.child,n.memoizedState=or(a),n.childLanes=ir(e,s,a),t.memoizedState=nr,t=Zo(null,n));else if(Fa(t),Rr(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var w=s.dgst;s=w,n=Error(d(419)),n.stack="",n.digest=s,_o({value:n,source:null,stack:null}),t=sr(e,t,a)}else if(ot||Jn(e,t,a,!1),s=(a&e.childLanes)!==0,ot||s){if(s=_e,s!==null&&(n=ea(s,a),n!==0&&n!==c.retryLane))throw c.retryLane=n,gn(e,n),Yt(s,e,n),tr;Hr(u)||yl(),t=sr(e,t,a)}else Hr(u)?(t.flags|=192,t.child=e.child,t=null):(e=c.treeContext,Le=Zt(u.nextSibling),ht=t,we=!0,Ha=null,Xt=!1,e!==null&&rd(t,e),t=lr(t,n.children),t.flags|=4096);return t}return o?(Ka(),u=n.fallback,o=t.mode,c=e.child,w=c.sibling,n=wa(c,{mode:"hidden",children:n.children}),n.subtreeFlags=c.subtreeFlags&65011712,w!==null?u=wa(w,u):(u=pn(u,o,a,null),u.flags|=2),u.return=t,n.return=t,n.sibling=u,t.child=n,Zo(null,n),n=t.child,u=e.child.memoizedState,u===null?u=or(a):(o=u.cachePool,o!==null?(c=at._currentValue,o=o.parent!==c?{parent:c,pool:c}:o):o=fd(),u={baseLanes:u.baseLanes|a,cachePool:o}),n.memoizedState=u,n.childLanes=ir(e,s,a),t.memoizedState=nr,Zo(e.child,n)):(Fa(t),a=e.child,e=a.sibling,a=wa(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function lr(e,t){return t=ll({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ll(e,t){return e=Ut(22,e,null,t),e.lanes=0,e}function sr(e,t,a){return jn(t,e.child,null,a),e=lr(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sc(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),ks(e.return,t,a)}function rr(e,t,a,n,o,l){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:o,treeForkCount:l}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=a,s.tailMode=o,s.treeForkCount=l)}function Tc(e,t,a){var n=t.pendingProps,o=n.revealOrder,l=n.tail;n=n.children;var s=Je.current,u=(s&2)!==0;if(u?(s=s&1|2,t.flags|=128):s&=1,O(Je,s),ft(e,t,n,a),n=we?Do:0,!u&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Sc(e,a,t);else if(e.tag===19)Sc(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(o){case"forwards":for(a=t.child,o=null;a!==null;)e=a.alternate,e!==null&&Xi(e)===null&&(o=a),a=a.sibling;a=o,a===null?(o=t.child,t.child=null):(o=a.sibling,a.sibling=null),rr(t,!1,o,a,l,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Xi(e)===null){t.child=o;break}e=o.sibling,o.sibling=a,a=o,o=e}rr(t,!0,a,null,l,n);break;case"together":rr(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Aa(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Za|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Jn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,a=wa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=wa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function ur(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Hi(e)))}function Df(e,t,a){switch(t.tag){case 3:de(t,t.stateNode.containerInfo),qa(t,at,e.memoizedState.cache),bn();break;case 27:case 5:ke(t);break;case 4:de(t,t.stateNode.containerInfo);break;case 10:qa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Us(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Fa(t),t.flags|=128,null):(a&t.child.childLanes)!==0?Nc(e,t,a):(Fa(t),e=Aa(e,t,a),e!==null?e.sibling:null);Fa(t);break;case 19:var o=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(Jn(e,t,a,!1),n=(a&t.childLanes)!==0),o){if(n)return Tc(e,t,a);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),O(Je,Je.current),n)break;return null;case 22:return t.lanes=0,vc(e,t,a,t.pendingProps);case 24:qa(t,at,e.memoizedState.cache)}return Aa(e,t,a)}function Yc(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)ot=!0;else{if(!ur(e,a)&&(t.flags&128)===0)return ot=!1,Df(e,t,a);ot=(e.flags&131072)!==0}else ot=!1,we&&(t.flags&1048576)!==0&&sd(t,Do,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=kn(t.elementType),t.type=e,typeof e=="function")fs(e)?(n=Nn(e,n),t.tag=1,t=jc(null,t,e,n,a)):(t.tag=0,t=ar(null,t,e,n,a));else{if(e!=null){var o=e.$$typeof;if(o===Fe){t.tag=11,t=pc(null,t,e,n,a);break e}else if(o===$){t.tag=14,t=bc(null,t,e,n,a);break e}}throw t=ze(e)||e,Error(d(306,t,""))}}return t;case 0:return ar(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,o=Nn(n,t.pendingProps),jc(e,t,n,o,a);case 3:e:{if(de(t,t.stateNode.containerInfo),e===null)throw Error(d(387));n=t.pendingProps;var l=t.memoizedState;o=l.element,Ys(e,t),Go(t,n,null,a);var s=t.memoizedState;if(n=s.cache,qa(t,at,n),n!==l.cache&&Is(t,[at],a,!0),Wo(),n=s.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=Ac(e,t,n,a);break e}else if(n!==o){o=Gt(Error(d(424)),t),_o(o),t=Ac(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Le=Zt(e.firstChild),ht=t,we=!0,Ha=null,Xt=!0,a=vd(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(bn(),n===o){t=Aa(e,t,a);break e}ft(e,t,n,a)}t=t.child}return t;case 26:return il(e,t),e===null?(a=Hh(t.type,null,t.pendingProps,null))?t.memoizedState=a:we||(a=t.type,e=t.pendingProps,n=kl(ae.current).createElement(a),n[$e]=t,n[xt]=e,yt(n,a,e),rt(n),t.stateNode=n):t.memoizedState=Hh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ke(t),e===null&&we&&(n=t.stateNode=Dh(t.type,t.pendingProps,ae.current),ht=t,Xt=!0,o=Le,tn(t.type)?(qr=o,Le=Zt(n.firstChild)):Le=o),ft(e,t,t.pendingProps.children,a),il(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&we&&((o=n=Le)&&(n=my(n,t.type,t.pendingProps,Xt),n!==null?(t.stateNode=n,ht=t,Le=Zt(n.firstChild),Xt=!1,o=!0):o=!1),o||Ra(t)),ke(t),o=t.type,l=t.pendingProps,s=e!==null?e.memoizedProps:null,n=l.children,Dr(o,l)?n=null:s!==null&&Dr(o,s)&&(t.flags|=32),t.memoizedState!==null&&(o=Vs(e,t,Tf,null,null,a),ci._currentValue=o),il(e,t),ft(e,t,n,a),t.child;case 6:return e===null&&we&&((e=a=Le)&&(a=fy(a,t.pendingProps,Xt),a!==null?(t.stateNode=a,ht=t,Le=null,e=!0):e=!1),e||Ra(t)),null;case 13:return Nc(e,t,a);case 4:return de(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=jn(t,null,n,a):ft(e,t,n,a),t.child;case 11:return pc(e,t,t.type,t.pendingProps,a);case 7:return ft(e,t,t.pendingProps,a),t.child;case 8:return ft(e,t,t.pendingProps.children,a),t.child;case 12:return ft(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,qa(t,t.type,n.value),ft(e,t,n.children,a),t.child;case 9:return o=t.type._context,n=t.pendingProps.children,vn(t),o=mt(o),n=n(o),t.flags|=1,ft(e,t,n,a),t.child;case 14:return bc(e,t,t.type,t.pendingProps,a);case 15:return wc(e,t,t.type,t.pendingProps,a);case 19:return Tc(e,t,a);case 31:return Vf(e,t,a);case 22:return vc(e,t,a,t.pendingProps);case 24:return vn(t),n=mt(at),e===null?(o=Ns(),o===null&&(o=_e,l=js(),o.pooledCache=l,l.refCount++,l!==null&&(o.pooledCacheLanes|=a),o=l),t.memoizedState={parent:n,cache:o},Ts(t),qa(t,at,o)):((e.lanes&a)!==0&&(Ys(e,t),Go(t,null,null,a),Wo()),o=e.memoizedState,l=t.memoizedState,o.parent!==n?(o={parent:n,cache:n},t.memoizedState=o,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=o),qa(t,at,n)):(n=l.cache,qa(t,at,n),n!==o.cache&&Is(t,[at],a,!0))),ft(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function Na(e){e.flags|=4}function dr(e,t,a,n,o){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(o&335544128)===o)if(e.stateNode.complete)e.flags|=8192;else if(ah())e.flags|=8192;else throw In=Wi,Ss}else e.flags&=-16777217}function Mc(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Gh(t))if(ah())e.flags|=8192;else throw In=Wi,Ss}function sl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Io():536870912,e.lanes|=t,co|=t)}function $o(e,t){if(!we)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function We(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var o=e.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags&65011712,n|=o.flags&65011712,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags,n|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function _f(e,t,a){var n=t.pendingProps;switch(bs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(t),null;case 1:return We(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ka(at),C(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&($n(t)?Na(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,vs())),We(t),null;case 26:var o=t.type,l=t.memoizedState;return e===null?(Na(t),l!==null?(We(t),Mc(t,l)):(We(t),dr(t,o,null,n,a))):l?l!==e.memoizedState?(Na(t),We(t),Mc(t,l)):(We(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&Na(t),We(t),dr(t,o,e,n,a)),null;case 27:if(dt(t),a=ae.current,o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Na(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return We(t),null}e=L.current,$n(t)?ud(t):(e=Dh(o,n,a),t.stateNode=e,Na(t))}return We(t),null;case 5:if(dt(t),o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Na(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return We(t),null}if(l=L.current,$n(t))ud(t);else{var s=kl(ae.current);switch(l){case 1:l=s.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:l=s.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":l=s.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":l=s.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":l=s.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?s.createElement(o,{is:n.is}):s.createElement(o)}}l[$e]=t,l[xt]=n;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)l.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=l;e:switch(yt(l,o,n),o){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Na(t)}}return We(t),dr(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Na(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(d(166));if(e=ae.current,$n(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,o=ht,o!==null)switch(o.tag){case 27:case 5:n=o.memoizedProps}e[$e]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Nh(e.nodeValue,a)),e||Ra(t,!0)}else e=kl(e).createTextNode(n),e[$e]=t,t.stateNode=e}return We(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=$n(t),a!==null){if(e===null){if(!n)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[$e]=t}else bn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;We(t),e=!1}else a=vs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Vt(t),t):(Vt(t),null);if((t.flags&128)!==0)throw Error(d(558))}return We(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(o=$n(t),n!==null&&n.dehydrated!==null){if(e===null){if(!o)throw Error(d(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(d(317));o[$e]=t}else bn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;We(t),o=!1}else o=vs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=o),o=!0;if(!o)return t.flags&256?(Vt(t),t):(Vt(t),null)}return Vt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,o=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(o=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==o&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),sl(t,t.updateQueue),We(t),null);case 4:return C(),e===null&&Br(t.stateNode.containerInfo),We(t),null;case 10:return ka(t.type),We(t),null;case 19:if(T(Je),n=t.memoizedState,n===null)return We(t),null;if(o=(t.flags&128)!==0,l=n.rendering,l===null)if(o)$o(n,!1);else{if(Xe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=Xi(e),l!==null){for(t.flags|=128,$o(n,!1),e=l.updateQueue,t.updateQueue=e,sl(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)od(a,e),a=a.sibling;return O(Je,Je.current&1|2),we&&va(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&gt()>hl&&(t.flags|=128,o=!0,$o(n,!1),t.lanes=4194304)}else{if(!o)if(e=Xi(l),e!==null){if(t.flags|=128,o=!0,e=e.updateQueue,t.updateQueue=e,sl(t,e),$o(n,!0),n.tail===null&&n.tailMode==="hidden"&&!l.alternate&&!we)return We(t),null}else 2*gt()-n.renderingStartTime>hl&&a!==536870912&&(t.flags|=128,o=!0,$o(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=gt(),e.sibling=null,a=Je.current,O(Je,o?a&1|2:a&1),we&&va(t,n.treeForkCount),e):(We(t),null);case 22:case 23:return Vt(t),Cs(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(We(t),t.subtreeFlags&6&&(t.flags|=8192)):We(t),a=t.updateQueue,a!==null&&sl(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&T(xn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ka(at),We(t),null;case 25:return null;case 30:return null}throw Error(d(156,t.tag))}function Of(e,t){switch(bs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ka(at),C(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return dt(t),null;case 31:if(t.memoizedState!==null){if(Vt(t),t.alternate===null)throw Error(d(340));bn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Vt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));bn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return T(Je),null;case 4:return C(),null;case 10:return ka(t.type),null;case 22:case 23:return Vt(t),Cs(),e!==null&&T(xn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ka(at),null;case 25:return null;default:return null}}function Ec(e,t){switch(bs(t),t.tag){case 3:ka(at),C();break;case 26:case 27:case 5:dt(t);break;case 4:C();break;case 31:t.memoizedState!==null&&Vt(t);break;case 13:Vt(t);break;case 19:T(Je);break;case 10:ka(t.type);break;case 22:case 23:Vt(t),Cs(),e!==null&&T(xn);break;case 24:ka(at)}}function Jo(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var o=n.next;a=o;do{if((a.tag&e)===e){n=void 0;var l=a.create,s=a.inst;n=l(),s.destroy=n}a=a.next}while(a!==o)}}catch(u){Me(t,t.return,u)}}function Xa(e,t,a){try{var n=t.updateQueue,o=n!==null?n.lastEffect:null;if(o!==null){var l=o.next;n=l;do{if((n.tag&e)===e){var s=n.inst,u=s.destroy;if(u!==void 0){s.destroy=void 0,o=t;var c=a,w=u;try{w()}catch(S){Me(o,c,S)}}}n=n.next}while(n!==l)}}catch(S){Me(t,t.return,S)}}function Bc(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{kd(t,a)}catch(n){Me(e,e.return,n)}}}function Cc(e,t,a){a.props=Nn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){Me(e,t,n)}}function Po(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(o){Me(e,t,o)}}function ha(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(o){Me(e,t,o)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(o){Me(e,t,o)}else a.current=null}function Uc(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(o){Me(e,e.return,o)}}function cr(e,t,a){try{var n=e.stateNode;sy(n,e.type,a,t),n[xt]=t}catch(o){Me(e,e.return,o)}}function zc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&tn(e.type)||e.tag===4}function hr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&tn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function mr(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=pa));else if(n!==4&&(n===27&&tn(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(mr(e,t,a),e=e.sibling;e!==null;)mr(e,t,a),e=e.sibling}function rl(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&tn(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(rl(e,t,a),e=e.sibling;e!==null;)rl(e,t,a),e=e.sibling}function Vc(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,o=t.attributes;o.length;)t.removeAttributeNode(o[0]);yt(t,n,a),t[$e]=e,t[xt]=a}catch(l){Me(e,e.return,l)}}var Sa=!1,it=!1,fr=!1,Dc=typeof WeakSet=="function"?WeakSet:Set,ut=null;function Hf(e,t){if(e=e.containerInfo,zr=Yl,e=Qu(e),ss(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var o=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var s=0,u=-1,c=-1,w=0,S=0,E=e,v=null;t:for(;;){for(var j;E!==a||o!==0&&E.nodeType!==3||(u=s+o),E!==l||n!==0&&E.nodeType!==3||(c=s+n),E.nodeType===3&&(s+=E.nodeValue.length),(j=E.firstChild)!==null;)v=E,E=j;for(;;){if(E===e)break t;if(v===a&&++w===o&&(u=s),v===l&&++S===n&&(c=s),(j=E.nextSibling)!==null)break;E=v,v=E.parentNode}E=j}a=u===-1||c===-1?null:{start:u,end:c}}else a=null}a=a||{start:0,end:0}}else a=null;for(Vr={focusedElem:e,selectionRange:a},Yl=!1,ut=t;ut!==null;)if(t=ut,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ut=e;else for(;ut!==null;){switch(t=ut,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)o=e[a],o.ref.impl=o.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,a=t,o=l.memoizedProps,l=l.memoizedState,n=a.stateNode;try{var W=Nn(a.type,o);e=n.getSnapshotBeforeUpdate(W,l),n.__reactInternalSnapshotBeforeUpdate=e}catch(P){Me(a,a.return,P)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Or(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Or(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(d(163))}if(e=t.sibling,e!==null){e.return=t.return,ut=e;break}ut=t.return}}function _c(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ya(e,a),n&4&&Jo(5,a);break;case 1:if(Ya(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){Me(a,a.return,s)}else{var o=Nn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(o,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Me(a,a.return,s)}}n&64&&Bc(a),n&512&&Po(a,a.return);break;case 3:if(Ya(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{kd(e,t)}catch(s){Me(a,a.return,s)}}break;case 27:t===null&&n&4&&Vc(a);case 26:case 5:Ya(e,a),t===null&&n&4&&Uc(a),n&512&&Po(a,a.return);break;case 12:Ya(e,a);break;case 31:Ya(e,a),n&4&&Rc(e,a);break;case 13:Ya(e,a),n&4&&qc(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Qf.bind(null,a),yy(e,a))));break;case 22:if(n=a.memoizedState!==null||Sa,!n){t=t!==null&&t.memoizedState!==null||it,o=Sa;var l=it;Sa=n,(it=t)&&!l?Ma(e,a,(a.subtreeFlags&8772)!==0):Ya(e,a),Sa=o,it=l}break;case 30:break;default:Ya(e,a)}}function Oc(e){var t=e.alternate;t!==null&&(e.alternate=null,Oc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Wl(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ge=null,At=!1;function Ta(e,t,a){for(a=a.child;a!==null;)Hc(e,t,a),a=a.sibling}function Hc(e,t,a){if(wt&&typeof wt.onCommitFiberUnmount=="function")try{wt.onCommitFiberUnmount(fa,a)}catch{}switch(a.tag){case 26:it||ha(a,t),Ta(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:it||ha(a,t);var n=Ge,o=At;tn(a.type)&&(Ge=a.stateNode,At=!1),Ta(e,t,a),ri(a.stateNode),Ge=n,At=o;break;case 5:it||ha(a,t);case 6:if(n=Ge,o=At,Ge=null,Ta(e,t,a),Ge=n,At=o,Ge!==null)if(At)try{(Ge.nodeType===9?Ge.body:Ge.nodeName==="HTML"?Ge.ownerDocument.body:Ge).removeChild(a.stateNode)}catch(l){Me(a,t,l)}else try{Ge.removeChild(a.stateNode)}catch(l){Me(a,t,l)}break;case 18:Ge!==null&&(At?(e=Ge,Bh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),wo(e)):Bh(Ge,a.stateNode));break;case 4:n=Ge,o=At,Ge=a.stateNode.containerInfo,At=!0,Ta(e,t,a),Ge=n,At=o;break;case 0:case 11:case 14:case 15:Xa(2,a,t),it||Xa(4,a,t),Ta(e,t,a);break;case 1:it||(ha(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Cc(a,t,n)),Ta(e,t,a);break;case 21:Ta(e,t,a);break;case 22:it=(n=it)||a.memoizedState!==null,Ta(e,t,a),it=n;break;default:Ta(e,t,a)}}function Rc(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{wo(e)}catch(a){Me(t,t.return,a)}}}function qc(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{wo(e)}catch(a){Me(t,t.return,a)}}function Rf(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Dc),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Dc),t;default:throw Error(d(435,e.tag))}}function ul(e,t){var a=Rf(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var o=Zf.bind(null,e,n);n.then(o,o)}})}function Nt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var o=a[n],l=e,s=t,u=s;e:for(;u!==null;){switch(u.tag){case 27:if(tn(u.type)){Ge=u.stateNode,At=!1;break e}break;case 5:Ge=u.stateNode,At=!1;break e;case 3:case 4:Ge=u.stateNode.containerInfo,At=!0;break e}u=u.return}if(Ge===null)throw Error(d(160));Hc(l,s,o),Ge=null,At=!1,l=o.alternate,l!==null&&(l.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Lc(t,e),t=t.sibling}var na=null;function Lc(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Nt(t,e),St(e),n&4&&(Xa(3,e,e.return),Jo(3,e),Xa(5,e,e.return));break;case 1:Nt(t,e),St(e),n&512&&(it||a===null||ha(a,a.return)),n&64&&Sa&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var o=na;if(Nt(t,e),St(e),n&512&&(it||a===null||ha(a,a.return)),n&4){var l=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,o=o.ownerDocument||o;t:switch(n){case"title":l=o.getElementsByTagName("title")[0],(!l||l[No]||l[$e]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=o.createElement(n),o.head.insertBefore(l,o.querySelector("head > title"))),yt(l,n,a),l[$e]=e,rt(l),n=l;break e;case"link":var s=Lh("link","href",o).get(n+(a.href||""));if(s){for(var u=0;u<s.length;u++)if(l=s[u],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(u,1);break t}}l=o.createElement(n),yt(l,n,a),o.head.appendChild(l);break;case"meta":if(s=Lh("meta","content",o).get(n+(a.content||""))){for(u=0;u<s.length;u++)if(l=s[u],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(u,1);break t}}l=o.createElement(n),yt(l,n,a),o.head.appendChild(l);break;default:throw Error(d(468,n))}l[$e]=e,rt(l),n=l}e.stateNode=n}else Wh(o,e.type,e.stateNode);else e.stateNode=qh(o,n,e.memoizedProps);else l!==n?(l===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):l.count--,n===null?Wh(o,e.type,e.stateNode):qh(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&cr(e,e.memoizedProps,a.memoizedProps)}break;case 27:Nt(t,e),St(e),n&512&&(it||a===null||ha(a,a.return)),a!==null&&n&4&&cr(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Nt(t,e),St(e),n&512&&(it||a===null||ha(a,a.return)),e.flags&32){o=e.stateNode;try{Rn(o,"")}catch(W){Me(e,e.return,W)}}n&4&&e.stateNode!=null&&(o=e.memoizedProps,cr(e,o,a!==null?a.memoizedProps:o)),n&1024&&(fr=!0);break;case 6:if(Nt(t,e),St(e),n&4){if(e.stateNode===null)throw Error(d(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(W){Me(e,e.return,W)}}break;case 3:if(Al=null,o=na,na=Il(t.containerInfo),Nt(t,e),na=o,St(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{wo(t.containerInfo)}catch(W){Me(e,e.return,W)}fr&&(fr=!1,Wc(e));break;case 4:n=na,na=Il(e.stateNode.containerInfo),Nt(t,e),St(e),na=n;break;case 12:Nt(t,e),St(e);break;case 31:Nt(t,e),St(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ul(e,n)));break;case 13:Nt(t,e),St(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(cl=gt()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ul(e,n)));break;case 22:o=e.memoizedState!==null;var c=a!==null&&a.memoizedState!==null,w=Sa,S=it;if(Sa=w||o,it=S||c,Nt(t,e),it=S,Sa=w,St(e),n&8192)e:for(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,o&&(a===null||c||Sa||it||Sn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){c=a=t;try{if(l=c.stateNode,o)s=l.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{u=c.stateNode;var E=c.memoizedProps.style,v=E!=null&&E.hasOwnProperty("display")?E.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(W){Me(c,c.return,W)}}}else if(t.tag===6){if(a===null){c=t;try{c.stateNode.nodeValue=o?"":c.memoizedProps}catch(W){Me(c,c.return,W)}}}else if(t.tag===18){if(a===null){c=t;try{var j=c.stateNode;o?Ch(j,!0):Ch(c.stateNode,!1)}catch(W){Me(c,c.return,W)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,ul(e,a))));break;case 19:Nt(t,e),St(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ul(e,n)));break;case 30:break;case 21:break;default:Nt(t,e),St(e)}}function St(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(zc(n)){a=n;break}n=n.return}if(a==null)throw Error(d(160));switch(a.tag){case 27:var o=a.stateNode,l=hr(e);rl(e,l,o);break;case 5:var s=a.stateNode;a.flags&32&&(Rn(s,""),a.flags&=-33);var u=hr(e);rl(e,u,s);break;case 3:case 4:var c=a.stateNode.containerInfo,w=hr(e);mr(e,w,c);break;default:throw Error(d(161))}}catch(S){Me(e,e.return,S)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Wc(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Wc(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ya(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_c(e,t.alternate,t),t=t.sibling}function Sn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Xa(4,t,t.return),Sn(t);break;case 1:ha(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&Cc(t,t.return,a),Sn(t);break;case 27:ri(t.stateNode);case 26:case 5:ha(t,t.return),Sn(t);break;case 22:t.memoizedState===null&&Sn(t);break;case 30:Sn(t);break;default:Sn(t)}e=e.sibling}}function Ma(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,o=e,l=t,s=l.flags;switch(l.tag){case 0:case 11:case 15:Ma(o,l,a),Jo(4,l);break;case 1:if(Ma(o,l,a),n=l,o=n.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(w){Me(n,n.return,w)}if(n=l,o=n.updateQueue,o!==null){var u=n.stateNode;try{var c=o.shared.hiddenCallbacks;if(c!==null)for(o.shared.hiddenCallbacks=null,o=0;o<c.length;o++)xd(c[o],u)}catch(w){Me(n,n.return,w)}}a&&s&64&&Bc(l),Po(l,l.return);break;case 27:Vc(l);case 26:case 5:Ma(o,l,a),a&&n===null&&s&4&&Uc(l),Po(l,l.return);break;case 12:Ma(o,l,a);break;case 31:Ma(o,l,a),a&&s&4&&Rc(o,l);break;case 13:Ma(o,l,a),a&&s&4&&qc(o,l);break;case 22:l.memoizedState===null&&Ma(o,l,a),Po(l,l.return);break;case 30:break;default:Ma(o,l,a)}t=t.sibling}}function yr(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Oo(a))}function gr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Oo(e))}function oa(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Gc(e,t,a,n),t=t.sibling}function Gc(e,t,a,n){var o=t.flags;switch(t.tag){case 0:case 11:case 15:oa(e,t,a,n),o&2048&&Jo(9,t);break;case 1:oa(e,t,a,n);break;case 3:oa(e,t,a,n),o&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Oo(e)));break;case 12:if(o&2048){oa(e,t,a,n),e=t.stateNode;try{var l=t.memoizedProps,s=l.id,u=l.onPostCommit;typeof u=="function"&&u(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(c){Me(t,t.return,c)}}else oa(e,t,a,n);break;case 31:oa(e,t,a,n);break;case 13:oa(e,t,a,n);break;case 23:break;case 22:l=t.stateNode,s=t.alternate,t.memoizedState!==null?l._visibility&2?oa(e,t,a,n):ei(e,t):l._visibility&2?oa(e,t,a,n):(l._visibility|=2,so(e,t,a,n,(t.subtreeFlags&10256)!==0||!1)),o&2048&&yr(s,t);break;case 24:oa(e,t,a,n),o&2048&&gr(t.alternate,t);break;default:oa(e,t,a,n)}}function so(e,t,a,n,o){for(o=o&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,s=t,u=a,c=n,w=s.flags;switch(s.tag){case 0:case 11:case 15:so(l,s,u,c,o),Jo(8,s);break;case 23:break;case 22:var S=s.stateNode;s.memoizedState!==null?S._visibility&2?so(l,s,u,c,o):ei(l,s):(S._visibility|=2,so(l,s,u,c,o)),o&&w&2048&&yr(s.alternate,s);break;case 24:so(l,s,u,c,o),o&&w&2048&&gr(s.alternate,s);break;default:so(l,s,u,c,o)}t=t.sibling}}function ei(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,o=n.flags;switch(n.tag){case 22:ei(a,n),o&2048&&yr(n.alternate,n);break;case 24:ei(a,n),o&2048&&gr(n.alternate,n);break;default:ei(a,n)}t=t.sibling}}var ti=8192;function ro(e,t,a){if(e.subtreeFlags&ti)for(e=e.child;e!==null;)Fc(e,t,a),e=e.sibling}function Fc(e,t,a){switch(e.tag){case 26:ro(e,t,a),e.flags&ti&&e.memoizedState!==null&&Sy(a,na,e.memoizedState,e.memoizedProps);break;case 5:ro(e,t,a);break;case 3:case 4:var n=na;na=Il(e.stateNode.containerInfo),ro(e,t,a),na=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=ti,ti=16777216,ro(e,t,a),ti=n):ro(e,t,a));break;default:ro(e,t,a)}}function Kc(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ai(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];ut=n,Qc(n,e)}Kc(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xc(e),e=e.sibling}function Xc(e){switch(e.tag){case 0:case 11:case 15:ai(e),e.flags&2048&&Xa(9,e,e.return);break;case 3:ai(e);break;case 12:ai(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,dl(e)):ai(e);break;default:ai(e)}}function dl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];ut=n,Qc(n,e)}Kc(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Xa(8,t,t.return),dl(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,dl(t));break;default:dl(t)}e=e.sibling}}function Qc(e,t){for(;ut!==null;){var a=ut;switch(a.tag){case 0:case 11:case 15:Xa(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Oo(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,ut=n;else e:for(a=e;ut!==null;){n=ut;var o=n.sibling,l=n.return;if(Oc(n),n===a){ut=null;break e}if(o!==null){o.return=l,ut=o;break e}ut=l}}}var qf={getCacheForType:function(e){var t=mt(at),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return mt(at).controller.signal}},Lf=typeof WeakMap=="function"?WeakMap:Map,Ae=0,_e=null,he=null,ye=0,Ye=0,Dt=null,Qa=!1,uo=!1,pr=!1,Ea=0,Xe=0,Za=0,Tn=0,br=0,_t=0,co=0,ni=null,Tt=null,wr=!1,cl=0,Zc=0,hl=1/0,ml=null,$a=null,st=0,Ja=null,ho=null,Ba=0,vr=0,xr=null,$c=null,oi=0,kr=null;function Ot(){return(Ae&2)!==0&&ye!==0?ye&-ye:f.T!==null?Tr():Bt()}function Jc(){if(_t===0)if((ye&536870912)===0||we){var e=ya;ya<<=1,(ya&3932160)===0&&(ya=262144),_t=e}else _t=536870912;return e=zt.current,e!==null&&(e.flags|=32),_t}function Yt(e,t,a){(e===_e&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)&&(mo(e,0),Pa(e,ye,_t,!1)),H(e,a),((Ae&2)===0||e!==_e)&&(e===_e&&((Ae&2)===0&&(Tn|=a),Xe===4&&Pa(e,ye,_t,!1)),ma(e))}function Pc(e,t,a){if((Ae&6)!==0)throw Error(d(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Da(e,t),o=n?Ff(e,t):jr(e,t,!0),l=n;do{if(o===0){uo&&!n&&Pa(e,t,0,!1);break}else{if(a=e.current.alternate,l&&!Wf(a)){o=jr(e,t,!1),l=!1;continue}if(o===2){if(l=t,e.errorRecoveryDisabledLanes&l)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var u=e;o=ni;var c=u.current.memoizedState.isDehydrated;if(c&&(mo(u,s).flags|=256),s=jr(u,s,!1),s!==2){if(pr&&!c){u.errorRecoveryDisabledLanes|=l,Tn|=l,o=4;break e}l=Tt,Tt=o,l!==null&&(Tt===null?Tt=l:Tt.push.apply(Tt,l))}o=s}if(l=!1,o!==2)continue}}if(o===1){mo(e,0),Pa(e,t,0,!0);break}e:{switch(n=e,l=o,l){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t)break;case 6:Pa(n,t,_t,!Qa);break e;case 2:Tt=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(o=cl+300-gt(),10<o)){if(Pa(n,t,_t,!Qa),cn(n,0,!0)!==0)break e;Ba=t,n.timeoutHandle=Mh(eh.bind(null,n,a,Tt,ml,wr,t,_t,Tn,co,Qa,l,"Throttled",-0,0),o);break e}eh(n,a,Tt,ml,wr,t,_t,Tn,co,Qa,l,null,-0,0)}}break}while(!0);ma(e)}function eh(e,t,a,n,o,l,s,u,c,w,S,E,v,j){if(e.timeoutHandle=-1,E=t.subtreeFlags,E&8192||(E&16785408)===16785408){E={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:pa},Fc(t,l,E);var W=(l&62914560)===l?cl-gt():(l&4194048)===l?Zc-gt():0;if(W=Ty(E,W),W!==null){Ba=l,e.cancelPendingCommit=W(rh.bind(null,e,t,l,a,n,o,s,u,c,S,E,null,v,j)),Pa(e,l,s,!w);return}}rh(e,t,l,a,n,o,s,u,c)}function Wf(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var o=a[n],l=o.getSnapshot;o=o.value;try{if(!Ct(l(),o))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Pa(e,t,a,n){t&=~br,t&=~Tn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var o=t;0<o;){var l=31-vt(o),s=1<<l;n[l]=-1,o&=~s}a!==0&&be(e,a,t)}function fl(){return(Ae&6)===0?(ii(0),!1):!0}function Ir(){if(he!==null){if(Ye===0)var e=he.return;else e=he,xa=wn=null,Os(e),ao=null,Ro=0,e=he;for(;e!==null;)Ec(e.alternate,e),e=e.return;he=null}}function mo(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,dy(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ba=0,Ir(),_e=e,he=a=wa(e.current,null),ye=t,Ye=0,Dt=null,Qa=!1,uo=Da(e,t),pr=!1,co=_t=br=Tn=Za=Xe=0,Tt=ni=null,wr=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var o=31-vt(n),l=1<<o;t|=e[o],n&=~l}return Ea=t,zi(),a}function th(e,t){le=null,f.H=Qo,t===to||t===Li?(t=pd(),Ye=3):t===Ss?(t=pd(),Ye=4):Ye=t===tr?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Dt=t,he===null&&(Xe=1,nl(e,Gt(t,e.current)))}function ah(){var e=zt.current;return e===null?!0:(ye&4194048)===ye?Qt===null:(ye&62914560)===ye||(ye&536870912)!==0?e===Qt:!1}function nh(){var e=f.H;return f.H=Qo,e===null?Qo:e}function oh(){var e=f.A;return f.A=qf,e}function yl(){Xe=4,Qa||(ye&4194048)!==ye&&zt.current!==null||(uo=!0),(Za&134217727)===0&&(Tn&134217727)===0||_e===null||Pa(_e,ye,_t,!1)}function jr(e,t,a){var n=Ae;Ae|=2;var o=nh(),l=oh();(_e!==e||ye!==t)&&(ml=null,mo(e,t)),t=!1;var s=Xe;e:do try{if(Ye!==0&&he!==null){var u=he,c=Dt;switch(Ye){case 8:Ir(),s=6;break e;case 3:case 2:case 9:case 6:zt.current===null&&(t=!0);var w=Ye;if(Ye=0,Dt=null,fo(e,u,c,w),a&&uo){s=0;break e}break;default:w=Ye,Ye=0,Dt=null,fo(e,u,c,w)}}Gf(),s=Xe;break}catch(S){th(e,S)}while(!0);return t&&e.shellSuspendCounter++,xa=wn=null,Ae=n,f.H=o,f.A=l,he===null&&(_e=null,ye=0,zi()),s}function Gf(){for(;he!==null;)ih(he)}function Ff(e,t){var a=Ae;Ae|=2;var n=nh(),o=oh();_e!==e||ye!==t?(ml=null,hl=gt()+500,mo(e,t)):uo=Da(e,t);e:do try{if(Ye!==0&&he!==null){t=he;var l=Dt;t:switch(Ye){case 1:Ye=0,Dt=null,fo(e,t,l,1);break;case 2:case 9:if(yd(l)){Ye=0,Dt=null,lh(t);break}t=function(){Ye!==2&&Ye!==9||_e!==e||(Ye=7),ma(e)},l.then(t,t);break e;case 3:Ye=7;break e;case 4:Ye=5;break e;case 7:yd(l)?(Ye=0,Dt=null,lh(t)):(Ye=0,Dt=null,fo(e,t,l,7));break;case 5:var s=null;switch(he.tag){case 26:s=he.memoizedState;case 5:case 27:var u=he;if(s?Gh(s):u.stateNode.complete){Ye=0,Dt=null;var c=u.sibling;if(c!==null)he=c;else{var w=u.return;w!==null?(he=w,gl(w)):he=null}break t}}Ye=0,Dt=null,fo(e,t,l,5);break;case 6:Ye=0,Dt=null,fo(e,t,l,6);break;case 8:Ir(),Xe=6;break e;default:throw Error(d(462))}}Kf();break}catch(S){th(e,S)}while(!0);return xa=wn=null,f.H=n,f.A=o,Ae=a,he!==null?0:(_e=null,ye=0,zi(),Xe)}function Kf(){for(;he!==null&&!It();)ih(he)}function ih(e){var t=Yc(e.alternate,e,Ea);e.memoizedProps=e.pendingProps,t===null?gl(e):he=t}function lh(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Ic(a,t,t.pendingProps,t.type,void 0,ye);break;case 11:t=Ic(a,t,t.pendingProps,t.type.render,t.ref,ye);break;case 5:Os(t);default:Ec(a,t),t=he=od(t,Ea),t=Yc(a,t,Ea)}e.memoizedProps=e.pendingProps,t===null?gl(e):he=t}function fo(e,t,a,n){xa=wn=null,Os(t),ao=null,Ro=0;var o=t.return;try{if(zf(e,o,t,a,ye)){Xe=1,nl(e,Gt(a,e.current)),he=null;return}}catch(l){if(o!==null)throw he=o,l;Xe=1,nl(e,Gt(a,e.current)),he=null;return}t.flags&32768?(we||n===1?e=!0:uo||(ye&536870912)!==0?e=!1:(Qa=e=!0,(n===2||n===9||n===3||n===6)&&(n=zt.current,n!==null&&n.tag===13&&(n.flags|=16384))),sh(t,e)):gl(t)}function gl(e){var t=e;do{if((t.flags&32768)!==0){sh(t,Qa);return}e=t.return;var a=_f(t.alternate,t,Ea);if(a!==null){he=a;return}if(t=t.sibling,t!==null){he=t;return}he=t=e}while(t!==null);Xe===0&&(Xe=5)}function sh(e,t){do{var a=Of(e.alternate,e);if(a!==null){a.flags&=32767,he=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){he=e;return}he=e=a}while(e!==null);Xe=6,he=null}function rh(e,t,a,n,o,l,s,u,c){e.cancelPendingCommit=null;do pl();while(st!==0);if((Ae&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));if(l=t.lanes|t.childLanes,l|=hs,R(e,a,l,s,u,c),e===_e&&(he=_e=null,ye=0),ho=t,Ja=e,Ba=a,vr=l,xr=o,$c=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,$f(dn,function(){return mh(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=f.T,f.T=null,o=M.p,M.p=2,s=Ae,Ae|=4;try{Hf(e,t,a)}finally{Ae=s,M.p=o,f.T=n}}st=1,uh(),dh(),ch()}}function uh(){if(st===1){st=0;var e=Ja,t=ho,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=f.T,f.T=null;var n=M.p;M.p=2;var o=Ae;Ae|=4;try{Lc(t,e);var l=Vr,s=Qu(e.containerInfo),u=l.focusedElem,c=l.selectionRange;if(s!==u&&u&&u.ownerDocument&&Xu(u.ownerDocument.documentElement,u)){if(c!==null&&ss(u)){var w=c.start,S=c.end;if(S===void 0&&(S=w),"selectionStart"in u)u.selectionStart=w,u.selectionEnd=Math.min(S,u.value.length);else{var E=u.ownerDocument||document,v=E&&E.defaultView||window;if(v.getSelection){var j=v.getSelection(),W=u.textContent.length,P=Math.min(c.start,W),Ce=c.end===void 0?P:Math.min(c.end,W);!j.extend&&P>Ce&&(s=Ce,Ce=P,P=s);var y=Ku(u,P),m=Ku(u,Ce);if(y&&m&&(j.rangeCount!==1||j.anchorNode!==y.node||j.anchorOffset!==y.offset||j.focusNode!==m.node||j.focusOffset!==m.offset)){var b=E.createRange();b.setStart(y.node,y.offset),j.removeAllRanges(),P>Ce?(j.addRange(b),j.extend(m.node,m.offset)):(b.setEnd(m.node,m.offset),j.addRange(b))}}}}for(E=[],j=u;j=j.parentNode;)j.nodeType===1&&E.push({element:j,left:j.scrollLeft,top:j.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<E.length;u++){var Y=E[u];Y.element.scrollLeft=Y.left,Y.element.scrollTop=Y.top}}Yl=!!zr,Vr=zr=null}finally{Ae=o,M.p=n,f.T=a}}e.current=t,st=2}}function dh(){if(st===2){st=0;var e=Ja,t=ho,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=f.T,f.T=null;var n=M.p;M.p=2;var o=Ae;Ae|=4;try{_c(e,t.alternate,t)}finally{Ae=o,M.p=n,f.T=a}}st=3}}function ch(){if(st===4||st===3){st=0,la();var e=Ja,t=ho,a=Ba,n=$c;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?st=5:(st=0,ho=Ja=null,hh(e,e.pendingLanes));var o=e.pendingLanes;if(o===0&&($a=null),lt(a),t=t.stateNode,wt&&typeof wt.onCommitFiberRoot=="function")try{wt.onCommitFiberRoot(fa,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=f.T,o=M.p,M.p=2,f.T=null;try{for(var l=e.onRecoverableError,s=0;s<n.length;s++){var u=n[s];l(u.value,{componentStack:u.stack})}}finally{f.T=t,M.p=o}}(Ba&3)!==0&&pl(),ma(e),o=e.pendingLanes,(a&261930)!==0&&(o&42)!==0?e===kr?oi++:(oi=0,kr=e):oi=0,ii(0)}}function hh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Oo(t)))}function pl(){return uh(),dh(),ch(),mh()}function mh(){if(st!==5)return!1;var e=Ja,t=vr;vr=0;var a=lt(Ba),n=f.T,o=M.p;try{M.p=32>a?32:a,f.T=null,a=xr,xr=null;var l=Ja,s=Ba;if(st=0,ho=Ja=null,Ba=0,(Ae&6)!==0)throw Error(d(331));var u=Ae;if(Ae|=4,Xc(l.current),Gc(l,l.current,s,a),Ae=u,ii(0,!1),wt&&typeof wt.onPostCommitFiberRoot=="function")try{wt.onPostCommitFiberRoot(fa,l)}catch{}return!0}finally{M.p=o,f.T=n,hh(e,t)}}function fh(e,t,a){t=Gt(a,t),t=er(e.stateNode,t,2),e=Ga(e,t,2),e!==null&&(H(e,2),ma(e))}function Me(e,t,a){if(e.tag===3)fh(e,e,a);else for(;t!==null;){if(t.tag===3){fh(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&($a===null||!$a.has(n))){e=Gt(a,e),a=yc(2),n=Ga(t,a,2),n!==null&&(gc(a,n,t,e),H(n,2),ma(n));break}}t=t.return}}function Ar(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Lf;var o=new Set;n.set(t,o)}else o=n.get(t),o===void 0&&(o=new Set,n.set(t,o));o.has(a)||(pr=!0,o.add(a),e=Xf.bind(null,e,t,a),t.then(e,e))}function Xf(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,_e===e&&(ye&a)===a&&(Xe===4||Xe===3&&(ye&62914560)===ye&&300>gt()-cl?(Ae&2)===0&&mo(e,0):br|=a,co===ye&&(co=0)),ma(e)}function yh(e,t){t===0&&(t=Io()),e=gn(e,t),e!==null&&(H(e,t),ma(e))}function Qf(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),yh(e,a)}function Zf(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,o=e.memoizedState;o!==null&&(a=o.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(d(314))}n!==null&&n.delete(t),yh(e,a)}function $f(e,t){return X(e,t)}var bl=null,yo=null,Nr=!1,wl=!1,Sr=!1,en=0;function ma(e){e!==yo&&e.next===null&&(yo===null?bl=yo=e:yo=yo.next=e),wl=!0,Nr||(Nr=!0,Pf())}function ii(e,t){if(!Sr&&wl){Sr=!0;do for(var a=!1,n=bl;n!==null;){if(e!==0){var o=n.pendingLanes;if(o===0)var l=0;else{var s=n.suspendedLanes,u=n.pingedLanes;l=(1<<31-vt(42|e)+1)-1,l&=o&~(s&~u),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(a=!0,wh(n,l))}else l=ye,l=cn(n,n===_e?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||Da(n,l)||(a=!0,wh(n,l));n=n.next}while(a);Sr=!1}}function Jf(){gh()}function gh(){wl=Nr=!1;var e=0;en!==0&&uy()&&(e=en);for(var t=gt(),a=null,n=bl;n!==null;){var o=n.next,l=ph(n,t);l===0?(n.next=null,a===null?bl=o:a.next=o,o===null&&(yo=a)):(a=n,(e!==0||(l&3)!==0)&&(wl=!0)),n=o}st!==0&&st!==5||ii(e),en!==0&&(en=0)}function ph(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var s=31-vt(l),u=1<<s,c=o[s];c===-1?((u&a)===0||(u&n)!==0)&&(o[s]=ql(u,t)):c<=t&&(e.expiredLanes|=u),l&=~u}if(t=_e,a=ye,a=cn(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&ie(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Da(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&ie(n),lt(a)){case 2:case 8:a=De;break;case 32:a=dn;break;case 268435456:a=Cn;break;default:a=dn}return n=bh.bind(null,e),a=X(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&ie(n),e.callbackPriority=2,e.callbackNode=null,2}function bh(e,t){if(st!==0&&st!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(pl()&&e.callbackNode!==a)return null;var n=ye;return n=cn(e,e===_e?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Pc(e,n,t),ph(e,gt()),e.callbackNode!=null&&e.callbackNode===a?bh.bind(null,e):null)}function wh(e,t){if(pl())return null;Pc(e,t,!0)}function Pf(){cy(function(){(Ae&6)!==0?X(Bn,Jf):gh()})}function Tr(){if(en===0){var e=Pn;e===0&&(e=Va,Va<<=1,(Va&261888)===0&&(Va=256)),en=e}return en}function vh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Si(""+e)}function xh(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function ey(e,t,a,n,o){if(t==="submit"&&a&&a.stateNode===o){var l=vh((o[xt]||null).action),s=n.submitter;s&&(t=(t=s[xt]||null)?vh(t.formAction):s.getAttribute("formAction"),t!==null&&(l=t,s=null));var u=new Ei("action","action",null,n,o);e.push({event:u,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(en!==0){var c=s?xh(o,s):new FormData(o);Xs(a,{pending:!0,data:c,method:o.method,action:l},null,c)}}else typeof l=="function"&&(u.preventDefault(),c=s?xh(o,s):new FormData(o),Xs(a,{pending:!0,data:c,method:o.method,action:l},l,c))},currentTarget:o}]})}}for(var Yr=0;Yr<cs.length;Yr++){var Mr=cs[Yr],ty=Mr.toLowerCase(),ay=Mr[0].toUpperCase()+Mr.slice(1);aa(ty,"on"+ay)}aa(Ju,"onAnimationEnd"),aa(Pu,"onAnimationIteration"),aa(ed,"onAnimationStart"),aa("dblclick","onDoubleClick"),aa("focusin","onFocus"),aa("focusout","onBlur"),aa(bf,"onTransitionRun"),aa(wf,"onTransitionStart"),aa(vf,"onTransitionCancel"),aa(td,"onTransitionEnd"),On("onMouseEnter",["mouseout","mouseover"]),On("onMouseLeave",["mouseout","mouseover"]),On("onPointerEnter",["pointerout","pointerover"]),On("onPointerLeave",["pointerout","pointerover"]),hn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),hn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),hn("onBeforeInput",["compositionend","keypress","textInput","paste"]),hn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),hn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),hn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var li="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ny=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(li));function kh(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],o=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var s=n.length-1;0<=s;s--){var u=n[s],c=u.instance,w=u.currentTarget;if(u=u.listener,c!==l&&o.isPropagationStopped())break e;l=u,o.currentTarget=w;try{l(o)}catch(S){Ui(S)}o.currentTarget=null,l=c}else for(s=0;s<n.length;s++){if(u=n[s],c=u.instance,w=u.currentTarget,u=u.listener,c!==l&&o.isPropagationStopped())break e;l=u,o.currentTarget=w;try{l(o)}catch(S){Ui(S)}o.currentTarget=null,l=c}}}}function me(e,t){var a=t[Ll];a===void 0&&(a=t[Ll]=new Set);var n=e+"__bubble";a.has(n)||(Ih(t,e,2,!1),a.add(n))}function Er(e,t,a){var n=0;t&&(n|=4),Ih(a,e,n,t)}var vl="_reactListening"+Math.random().toString(36).slice(2);function Br(e){if(!e[vl]){e[vl]=!0,gu.forEach(function(a){a!=="selectionchange"&&(ny.has(a)||Er(a,!1,e),Er(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[vl]||(t[vl]=!0,Er("selectionchange",!1,t))}}function Ih(e,t,a,n){switch(Jh(t)){case 2:var o=Ey;break;case 8:o=By;break;default:o=Kr}a=o.bind(null,t,a,e),o=void 0,!Jl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),n?o!==void 0?e.addEventListener(t,a,{capture:!0,passive:o}):e.addEventListener(t,a,!0):o!==void 0?e.addEventListener(t,a,{passive:o}):e.addEventListener(t,a,!1)}function Cr(e,t,a,n,o){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var u=n.stateNode.containerInfo;if(u===o)break;if(s===4)for(s=n.return;s!==null;){var c=s.tag;if((c===3||c===4)&&s.stateNode.containerInfo===o)return;s=s.return}for(;u!==null;){if(s=Vn(u),s===null)return;if(c=s.tag,c===5||c===6||c===26||c===27){n=l=s;continue e}u=u.parentNode}}n=n.return}Tu(function(){var w=l,S=Zl(a),E=[];e:{var v=ad.get(e);if(v!==void 0){var j=Ei,W=e;switch(e){case"keypress":if(Yi(a)===0)break e;case"keydown":case"keyup":j=Qm;break;case"focusin":W="focus",j=as;break;case"focusout":W="blur",j=as;break;case"beforeblur":case"afterblur":j=as;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":j=Eu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":j=Dm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":j=Jm;break;case Ju:case Pu:case ed:j=Hm;break;case td:j=ef;break;case"scroll":case"scrollend":j=zm;break;case"wheel":j=af;break;case"copy":case"cut":case"paste":j=qm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":j=Cu;break;case"toggle":case"beforetoggle":j=of}var P=(t&4)!==0,Ce=!P&&(e==="scroll"||e==="scrollend"),y=P?v!==null?v+"Capture":null:v;P=[];for(var m=w,b;m!==null;){var Y=m;if(b=Y.stateNode,Y=Y.tag,Y!==5&&Y!==26&&Y!==27||b===null||y===null||(Y=To(m,y),Y!=null&&P.push(si(m,Y,b))),Ce)break;m=m.return}0<P.length&&(v=new j(v,W,null,a,S),E.push({event:v,listeners:P}))}}if((t&7)===0){e:{if(v=e==="mouseover"||e==="pointerover",j=e==="mouseout"||e==="pointerout",v&&a!==Ql&&(W=a.relatedTarget||a.fromElement)&&(Vn(W)||W[zn]))break e;if((j||v)&&(v=S.window===S?S:(v=S.ownerDocument)?v.defaultView||v.parentWindow:window,j?(W=a.relatedTarget||a.toElement,j=w,W=W?Vn(W):null,W!==null&&(Ce=V(W),P=W.tag,W!==Ce||P!==5&&P!==27&&P!==6)&&(W=null)):(j=null,W=w),j!==W)){if(P=Eu,Y="onMouseLeave",y="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(P=Cu,Y="onPointerLeave",y="onPointerEnter",m="pointer"),Ce=j==null?v:So(j),b=W==null?v:So(W),v=new P(Y,m+"leave",j,a,S),v.target=Ce,v.relatedTarget=b,Y=null,Vn(S)===w&&(P=new P(y,m+"enter",W,a,S),P.target=b,P.relatedTarget=Ce,Y=P),Ce=Y,j&&W)t:{for(P=oy,y=j,m=W,b=0,Y=y;Y;Y=P(Y))b++;Y=0;for(var Q=m;Q;Q=P(Q))Y++;for(;0<b-Y;)y=P(y),b--;for(;0<Y-b;)m=P(m),Y--;for(;b--;){if(y===m||m!==null&&y===m.alternate){P=y;break t}y=P(y),m=P(m)}P=null}else P=null;j!==null&&jh(E,v,j,P,!1),W!==null&&Ce!==null&&jh(E,Ce,W,P,!0)}}e:{if(v=w?So(w):window,j=v.nodeName&&v.nodeName.toLowerCase(),j==="select"||j==="input"&&v.type==="file")var Ie=Ru;else if(Ou(v))if(qu)Ie=yf;else{Ie=mf;var G=hf}else j=v.nodeName,!j||j.toLowerCase()!=="input"||v.type!=="checkbox"&&v.type!=="radio"?w&&Xl(w.elementType)&&(Ie=Ru):Ie=ff;if(Ie&&(Ie=Ie(e,w))){Hu(E,Ie,a,S);break e}G&&G(e,v,w),e==="focusout"&&w&&v.type==="number"&&w.memoizedProps.value!=null&&Kl(v,"number",v.value)}switch(G=w?So(w):window,e){case"focusin":(Ou(G)||G.contentEditable==="true")&&(Gn=G,rs=w,Vo=null);break;case"focusout":Vo=rs=Gn=null;break;case"mousedown":us=!0;break;case"contextmenu":case"mouseup":case"dragend":us=!1,Zu(E,a,S);break;case"selectionchange":if(pf)break;case"keydown":case"keyup":Zu(E,a,S)}var re;if(os)e:{switch(e){case"compositionstart":var ge="onCompositionStart";break e;case"compositionend":ge="onCompositionEnd";break e;case"compositionupdate":ge="onCompositionUpdate";break e}ge=void 0}else Wn?Du(e,a)&&(ge="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ge="onCompositionStart");ge&&(Uu&&a.locale!=="ko"&&(Wn||ge!=="onCompositionStart"?ge==="onCompositionEnd"&&Wn&&(re=Yu()):(_a=S,Pl="value"in _a?_a.value:_a.textContent,Wn=!0)),G=xl(w,ge),0<G.length&&(ge=new Bu(ge,e,null,a,S),E.push({event:ge,listeners:G}),re?ge.data=re:(re=_u(a),re!==null&&(ge.data=re)))),(re=sf?rf(e,a):uf(e,a))&&(ge=xl(w,"onBeforeInput"),0<ge.length&&(G=new Bu("onBeforeInput","beforeinput",null,a,S),E.push({event:G,listeners:ge}),G.data=re)),ey(E,e,w,a,S)}kh(E,t)})}function si(e,t,a){return{instance:e,listener:t,currentTarget:a}}function xl(e,t){for(var a=t+"Capture",n=[];e!==null;){var o=e,l=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||l===null||(o=To(e,a),o!=null&&n.unshift(si(e,o,l)),o=To(e,t),o!=null&&n.push(si(e,o,l))),e.tag===3)return n;e=e.return}return[]}function oy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function jh(e,t,a,n,o){for(var l=t._reactName,s=[];a!==null&&a!==n;){var u=a,c=u.alternate,w=u.stateNode;if(u=u.tag,c!==null&&c===n)break;u!==5&&u!==26&&u!==27||w===null||(c=w,o?(w=To(a,l),w!=null&&s.unshift(si(a,w,c))):o||(w=To(a,l),w!=null&&s.push(si(a,w,c)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var iy=/\r\n?/g,ly=/\u0000|\uFFFD/g;function Ah(e){return(typeof e=="string"?e:""+e).replace(iy,`
`).replace(ly,"")}function Nh(e,t){return t=Ah(t),Ah(e)===t}function Be(e,t,a,n,o,l){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Rn(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Rn(e,""+n);break;case"className":Ai(e,"class",n);break;case"tabIndex":Ai(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Ai(e,a,n);break;case"style":Nu(e,n,l);break;case"data":if(t!=="object"){Ai(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Si(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(a==="formAction"?(t!=="input"&&Be(e,t,"name",o.name,o,null),Be(e,t,"formEncType",o.formEncType,o,null),Be(e,t,"formMethod",o.formMethod,o,null),Be(e,t,"formTarget",o.formTarget,o,null)):(Be(e,t,"encType",o.encType,o,null),Be(e,t,"method",o.method,o,null),Be(e,t,"target",o.target,o,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Si(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=pa);break;case"onScroll":n!=null&&me("scroll",e);break;case"onScrollEnd":n!=null&&me("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(o.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Si(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":me("beforetoggle",e),me("toggle",e),ji(e,"popover",n);break;case"xlinkActuate":ga(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ga(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ga(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ga(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ga(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ga(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ga(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ga(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ga(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":ji(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Cm.get(a)||a,ji(e,a,n))}}function Ur(e,t,a,n,o,l){switch(a){case"style":Nu(e,n,l);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(o.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"children":typeof n=="string"?Rn(e,n):(typeof n=="number"||typeof n=="bigint")&&Rn(e,""+n);break;case"onScroll":n!=null&&me("scroll",e);break;case"onScrollEnd":n!=null&&me("scrollend",e);break;case"onClick":n!=null&&(e.onclick=pa);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!pu.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(o=a.endsWith("Capture"),t=a.slice(2,o?a.length-7:void 0),l=e[xt]||null,l=l!=null?l[a]:null,typeof l=="function"&&e.removeEventListener(t,l,o),typeof n=="function")){typeof l!="function"&&l!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,o);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):ji(e,a,n)}}}function yt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":me("error",e),me("load",e);var n=!1,o=!1,l;for(l in a)if(a.hasOwnProperty(l)){var s=a[l];if(s!=null)switch(l){case"src":n=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Be(e,t,l,s,a,null)}}o&&Be(e,t,"srcSet",a.srcSet,a,null),n&&Be(e,t,"src",a.src,a,null);return;case"input":me("invalid",e);var u=l=s=o=null,c=null,w=null;for(n in a)if(a.hasOwnProperty(n)){var S=a[n];if(S!=null)switch(n){case"name":o=S;break;case"type":s=S;break;case"checked":c=S;break;case"defaultChecked":w=S;break;case"value":l=S;break;case"defaultValue":u=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(d(137,t));break;default:Be(e,t,n,S,a,null)}}ku(e,l,u,c,w,s,o,!1);return;case"select":me("invalid",e),n=s=l=null;for(o in a)if(a.hasOwnProperty(o)&&(u=a[o],u!=null))switch(o){case"value":l=u;break;case"defaultValue":s=u;break;case"multiple":n=u;default:Be(e,t,o,u,a,null)}t=l,a=s,e.multiple=!!n,t!=null?Hn(e,!!n,t,!1):a!=null&&Hn(e,!!n,a,!0);return;case"textarea":me("invalid",e),l=o=n=null;for(s in a)if(a.hasOwnProperty(s)&&(u=a[s],u!=null))switch(s){case"value":n=u;break;case"defaultValue":o=u;break;case"children":l=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(d(91));break;default:Be(e,t,s,u,a,null)}ju(e,n,o,l);return;case"option":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Be(e,t,c,n,a,null)}return;case"dialog":me("beforetoggle",e),me("toggle",e),me("cancel",e),me("close",e);break;case"iframe":case"object":me("load",e);break;case"video":case"audio":for(n=0;n<li.length;n++)me(li[n],e);break;case"image":me("error",e),me("load",e);break;case"details":me("toggle",e);break;case"embed":case"source":case"link":me("error",e),me("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(w in a)if(a.hasOwnProperty(w)&&(n=a[w],n!=null))switch(w){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Be(e,t,w,n,a,null)}return;default:if(Xl(t)){for(S in a)a.hasOwnProperty(S)&&(n=a[S],n!==void 0&&Ur(e,t,S,n,a,void 0));return}}for(u in a)a.hasOwnProperty(u)&&(n=a[u],n!=null&&Be(e,t,u,n,a,null))}function sy(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,l=null,s=null,u=null,c=null,w=null,S=null;for(j in a){var E=a[j];if(a.hasOwnProperty(j)&&E!=null)switch(j){case"checked":break;case"value":break;case"defaultValue":c=E;default:n.hasOwnProperty(j)||Be(e,t,j,null,n,E)}}for(var v in n){var j=n[v];if(E=a[v],n.hasOwnProperty(v)&&(j!=null||E!=null))switch(v){case"type":l=j;break;case"name":o=j;break;case"checked":w=j;break;case"defaultChecked":S=j;break;case"value":s=j;break;case"defaultValue":u=j;break;case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(d(137,t));break;default:j!==E&&Be(e,t,v,j,n,E)}}Fl(e,s,u,c,w,S,l,o);return;case"select":j=s=u=v=null;for(l in a)if(c=a[l],a.hasOwnProperty(l)&&c!=null)switch(l){case"value":break;case"multiple":j=c;default:n.hasOwnProperty(l)||Be(e,t,l,null,n,c)}for(o in n)if(l=n[o],c=a[o],n.hasOwnProperty(o)&&(l!=null||c!=null))switch(o){case"value":v=l;break;case"defaultValue":u=l;break;case"multiple":s=l;default:l!==c&&Be(e,t,o,l,n,c)}t=u,a=s,n=j,v!=null?Hn(e,!!a,v,!1):!!n!=!!a&&(t!=null?Hn(e,!!a,t,!0):Hn(e,!!a,a?[]:"",!1));return;case"textarea":j=v=null;for(u in a)if(o=a[u],a.hasOwnProperty(u)&&o!=null&&!n.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:Be(e,t,u,null,n,o)}for(s in n)if(o=n[s],l=a[s],n.hasOwnProperty(s)&&(o!=null||l!=null))switch(s){case"value":v=o;break;case"defaultValue":j=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(d(91));break;default:o!==l&&Be(e,t,s,o,n,l)}Iu(e,v,j);return;case"option":for(var W in a)if(v=a[W],a.hasOwnProperty(W)&&v!=null&&!n.hasOwnProperty(W))switch(W){case"selected":e.selected=!1;break;default:Be(e,t,W,null,n,v)}for(c in n)if(v=n[c],j=a[c],n.hasOwnProperty(c)&&v!==j&&(v!=null||j!=null))switch(c){case"selected":e.selected=v&&typeof v!="function"&&typeof v!="symbol";break;default:Be(e,t,c,v,n,j)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var P in a)v=a[P],a.hasOwnProperty(P)&&v!=null&&!n.hasOwnProperty(P)&&Be(e,t,P,null,n,v);for(w in n)if(v=n[w],j=a[w],n.hasOwnProperty(w)&&v!==j&&(v!=null||j!=null))switch(w){case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(d(137,t));break;default:Be(e,t,w,v,n,j)}return;default:if(Xl(t)){for(var Ce in a)v=a[Ce],a.hasOwnProperty(Ce)&&v!==void 0&&!n.hasOwnProperty(Ce)&&Ur(e,t,Ce,void 0,n,v);for(S in n)v=n[S],j=a[S],!n.hasOwnProperty(S)||v===j||v===void 0&&j===void 0||Ur(e,t,S,v,n,j);return}}for(var y in a)v=a[y],a.hasOwnProperty(y)&&v!=null&&!n.hasOwnProperty(y)&&Be(e,t,y,null,n,v);for(E in n)v=n[E],j=a[E],!n.hasOwnProperty(E)||v===j||v==null&&j==null||Be(e,t,E,v,n,j)}function Sh(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ry(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var o=a[n],l=o.transferSize,s=o.initiatorType,u=o.duration;if(l&&u&&Sh(s)){for(s=0,u=o.responseEnd,n+=1;n<a.length;n++){var c=a[n],w=c.startTime;if(w>u)break;var S=c.transferSize,E=c.initiatorType;S&&Sh(E)&&(c=c.responseEnd,s+=S*(c<u?1:(u-w)/(c-w)))}if(--n,t+=8*(l+s)/(o.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var zr=null,Vr=null;function kl(e){return e.nodeType===9?e:e.ownerDocument}function Th(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Yh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Dr(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var _r=null;function uy(){var e=window.event;return e&&e.type==="popstate"?e===_r?!1:(_r=e,!0):(_r=null,!1)}var Mh=typeof setTimeout=="function"?setTimeout:void 0,dy=typeof clearTimeout=="function"?clearTimeout:void 0,Eh=typeof Promise=="function"?Promise:void 0,cy=typeof queueMicrotask=="function"?queueMicrotask:typeof Eh<"u"?function(e){return Eh.resolve(null).then(e).catch(hy)}:Mh;function hy(e){setTimeout(function(){throw e})}function tn(e){return e==="head"}function Bh(e,t){var a=t,n=0;do{var o=a.nextSibling;if(e.removeChild(a),o&&o.nodeType===8)if(a=o.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(o),wo(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")ri(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ri(a);for(var l=a.firstChild;l;){var s=l.nextSibling,u=l.nodeName;l[No]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&l.rel.toLowerCase()==="stylesheet"||a.removeChild(l),l=s}}else a==="body"&&ri(e.ownerDocument.body);a=o}while(a);wo(t)}function Ch(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function Or(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Or(a),Wl(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function my(e,t,a,n){for(;e.nodeType===1;){var o=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[No])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==o.rel||e.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||e.getAttribute("title")!==(o.title==null?null:o.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(o.src==null?null:o.src)||e.getAttribute("type")!==(o.type==null?null:o.type)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=o.name==null?null:""+o.name;if(o.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=Zt(e.nextSibling),e===null)break}return null}function fy(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Zt(e.nextSibling),e===null))return null;return e}function Uh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Zt(e.nextSibling),e===null))return null;return e}function Hr(e){return e.data==="$?"||e.data==="$~"}function Rr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function yy(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Zt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var qr=null;function zh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Zt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Vh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Dh(e,t,a){switch(t=kl(a),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function ri(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Wl(e)}var $t=new Map,_h=new Set;function Il(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ca=M.d;M.d={f:gy,r:py,D:by,C:wy,L:vy,m:xy,X:Iy,S:ky,M:jy};function gy(){var e=Ca.f(),t=fl();return e||t}function py(e){var t=Dn(e);t!==null&&t.tag===5&&t.type==="form"?tc(t):Ca.r(e)}var go=typeof document>"u"?null:document;function Oh(e,t,a){var n=go;if(n&&typeof t=="string"&&t){var o=Lt(t);o='link[rel="'+e+'"][href="'+o+'"]',typeof a=="string"&&(o+='[crossorigin="'+a+'"]'),_h.has(o)||(_h.add(o),e={rel:e,crossOrigin:a,href:t},n.querySelector(o)===null&&(t=n.createElement("link"),yt(t,"link",e),rt(t),n.head.appendChild(t)))}}function by(e){Ca.D(e),Oh("dns-prefetch",e,null)}function wy(e,t){Ca.C(e,t),Oh("preconnect",e,t)}function vy(e,t,a){Ca.L(e,t,a);var n=go;if(n&&e&&t){var o='link[rel="preload"][as="'+Lt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(o+='[imagesrcset="'+Lt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(o+='[imagesizes="'+Lt(a.imageSizes)+'"]')):o+='[href="'+Lt(e)+'"]';var l=o;switch(t){case"style":l=po(e);break;case"script":l=bo(e)}$t.has(l)||(e=z({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),$t.set(l,e),n.querySelector(o)!==null||t==="style"&&n.querySelector(ui(l))||t==="script"&&n.querySelector(di(l))||(t=n.createElement("link"),yt(t,"link",e),rt(t),n.head.appendChild(t)))}}function xy(e,t){Ca.m(e,t);var a=go;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",o='link[rel="modulepreload"][as="'+Lt(n)+'"][href="'+Lt(e)+'"]',l=o;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=bo(e)}if(!$t.has(l)&&(e=z({rel:"modulepreload",href:e},t),$t.set(l,e),a.querySelector(o)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(di(l)))return}n=a.createElement("link"),yt(n,"link",e),rt(n),a.head.appendChild(n)}}}function ky(e,t,a){Ca.S(e,t,a);var n=go;if(n&&e){var o=_n(n).hoistableStyles,l=po(e);t=t||"default";var s=o.get(l);if(!s){var u={loading:0,preload:null};if(s=n.querySelector(ui(l)))u.loading=5;else{e=z({rel:"stylesheet",href:e,"data-precedence":t},a),(a=$t.get(l))&&Lr(e,a);var c=s=n.createElement("link");rt(c),yt(c,"link",e),c._p=new Promise(function(w,S){c.onload=w,c.onerror=S}),c.addEventListener("load",function(){u.loading|=1}),c.addEventListener("error",function(){u.loading|=2}),u.loading|=4,jl(s,t,n)}s={type:"stylesheet",instance:s,count:1,state:u},o.set(l,s)}}}function Iy(e,t){Ca.X(e,t);var a=go;if(a&&e){var n=_n(a).hoistableScripts,o=bo(e),l=n.get(o);l||(l=a.querySelector(di(o)),l||(e=z({src:e,async:!0},t),(t=$t.get(o))&&Wr(e,t),l=a.createElement("script"),rt(l),yt(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(o,l))}}function jy(e,t){Ca.M(e,t);var a=go;if(a&&e){var n=_n(a).hoistableScripts,o=bo(e),l=n.get(o);l||(l=a.querySelector(di(o)),l||(e=z({src:e,async:!0,type:"module"},t),(t=$t.get(o))&&Wr(e,t),l=a.createElement("script"),rt(l),yt(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(o,l))}}function Hh(e,t,a,n){var o=(o=ae.current)?Il(o):null;if(!o)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=po(a.href),a=_n(o).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=po(a.href);var l=_n(o).hoistableStyles,s=l.get(e);if(s||(o=o.ownerDocument||o,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,s),(l=o.querySelector(ui(e)))&&!l._p&&(s.instance=l,s.state.loading=5),$t.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},$t.set(e,a),l||Ay(o,e,a,s.state))),t&&n===null)throw Error(d(528,""));return s}if(t&&n!==null)throw Error(d(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=bo(a),a=_n(o).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function po(e){return'href="'+Lt(e)+'"'}function ui(e){return'link[rel="stylesheet"]['+e+"]"}function Rh(e){return z({},e,{"data-precedence":e.precedence,precedence:null})}function Ay(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),yt(t,"link",a),rt(t),e.head.appendChild(t))}function bo(e){return'[src="'+Lt(e)+'"]'}function di(e){return"script[async]"+e}function qh(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Lt(a.href)+'"]');if(n)return t.instance=n,rt(n),n;var o=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),rt(n),yt(n,"style",o),jl(n,a.precedence,e),t.instance=n;case"stylesheet":o=po(a.href);var l=e.querySelector(ui(o));if(l)return t.state.loading|=4,t.instance=l,rt(l),l;n=Rh(a),(o=$t.get(o))&&Lr(n,o),l=(e.ownerDocument||e).createElement("link"),rt(l);var s=l;return s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),yt(l,"link",n),t.state.loading|=4,jl(l,a.precedence,e),t.instance=l;case"script":return l=bo(a.src),(o=e.querySelector(di(l)))?(t.instance=o,rt(o),o):(n=a,(o=$t.get(l))&&(n=z({},a),Wr(n,o)),e=e.ownerDocument||e,o=e.createElement("script"),rt(o),yt(o,"link",n),e.head.appendChild(o),t.instance=o);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,jl(n,a.precedence,e));return t.instance}function jl(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=n.length?n[n.length-1]:null,l=o,s=0;s<n.length;s++){var u=n[s];if(u.dataset.precedence===t)l=u;else if(l!==o)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Lr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Wr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Al=null;function Lh(e,t,a){if(Al===null){var n=new Map,o=Al=new Map;o.set(a,n)}else o=Al,n=o.get(a),n||(n=new Map,o.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),o=0;o<a.length;o++){var l=a[o];if(!(l[No]||l[$e]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var s=l.getAttribute(t)||"";s=e+s;var u=n.get(s);u?u.push(l):n.set(s,[l])}}return n}function Wh(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Ny(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Gh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Sy(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var o=po(n.href),l=t.querySelector(ui(o));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Nl.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=l,rt(l);return}l=t.ownerDocument||t,n=Rh(n),(o=$t.get(o))&&Lr(n,o),l=l.createElement("link"),rt(l);var s=l;s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),yt(l,"link",n),a.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Nl.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Gr=0;function Ty(e,t){return e.stylesheets&&e.count===0&&Tl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&Tl(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&Gr===0&&(Gr=62500*ry());var o=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Tl(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>Gr?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(o)}}:null}function Nl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Tl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Sl=null;function Tl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Sl=new Map,t.forEach(Yy,e),Sl=null,Nl.call(e))}function Yy(e,t){if(!(t.state.loading&4)){var a=Sl.get(e);if(a)var n=a.get(null);else{a=new Map,Sl.set(e,a);for(var o=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<o.length;l++){var s=o[l];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),n=s)}n&&a.set(null,n)}o=t.instance,s=o.getAttribute("data-precedence"),l=a.get(s)||n,l===n&&a.set(null,o),a.set(s,o),this.count++,n=Nl.bind(this),o.addEventListener("load",n),o.addEventListener("error",n),l?l.parentNode.insertBefore(o,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(o,e.firstChild)),t.state.loading|=4}}var ci={$$typeof:se,Provider:null,Consumer:null,_currentValue:U,_currentValue2:U,_threadCount:0};function My(e,t,a,n,o,l,s,u,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jo(0),this.hiddenUpdates=jo(null),this.identifierPrefix=n,this.onUncaughtError=o,this.onCaughtError=l,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function Fh(e,t,a,n,o,l,s,u,c,w,S,E){return e=new My(e,t,a,s,c,w,S,E,u),t=1,l===!0&&(t|=24),l=Ut(3,null,null,t),e.current=l,l.stateNode=e,t=js(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:a,cache:t},Ts(l),e}function Kh(e){return e?(e=Xn,e):Xn}function Xh(e,t,a,n,o,l){o=Kh(o),n.context===null?n.context=o:n.pendingContext=o,n=Wa(t),n.payload={element:a},l=l===void 0?null:l,l!==null&&(n.callback=l),a=Ga(e,n,t),a!==null&&(Yt(a,e,t),Lo(a,e,t))}function Qh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Fr(e,t){Qh(e,t),(e=e.alternate)&&Qh(e,t)}function Zh(e){if(e.tag===13||e.tag===31){var t=gn(e,67108864);t!==null&&Yt(t,e,67108864),Fr(e,67108864)}}function $h(e){if(e.tag===13||e.tag===31){var t=Ot();t=ua(t);var a=gn(e,t);a!==null&&Yt(a,e,t),Fr(e,t)}}var Yl=!0;function Ey(e,t,a,n){var o=f.T;f.T=null;var l=M.p;try{M.p=2,Kr(e,t,a,n)}finally{M.p=l,f.T=o}}function By(e,t,a,n){var o=f.T;f.T=null;var l=M.p;try{M.p=8,Kr(e,t,a,n)}finally{M.p=l,f.T=o}}function Kr(e,t,a,n){if(Yl){var o=Xr(n);if(o===null)Cr(e,t,n,Ml,a),Ph(e,n);else if(Uy(o,e,t,a,n))n.stopPropagation();else if(Ph(e,n),t&4&&-1<Cy.indexOf(e)){for(;o!==null;){var l=Dn(o);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var s=ra(l.pendingLanes);if(s!==0){var u=l;for(u.pendingLanes|=2,u.entangledLanes|=2;s;){var c=1<<31-vt(s);u.entanglements[1]|=c,s&=~c}ma(l),(Ae&6)===0&&(hl=gt()+500,ii(0))}}break;case 31:case 13:u=gn(l,2),u!==null&&Yt(u,l,2),fl(),Fr(l,2)}if(l=Xr(n),l===null&&Cr(e,t,n,Ml,a),l===o)break;o=l}o!==null&&n.stopPropagation()}else Cr(e,t,n,null,a)}}function Xr(e){return e=Zl(e),Qr(e)}var Ml=null;function Qr(e){if(Ml=null,e=Vn(e),e!==null){var t=V(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=g(t),e!==null)return e;e=null}else if(a===31){if(e=D(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ml=e,null}function Jh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(En()){case Bn:return 2;case De:return 8;case dn:case vi:return 32;case Cn:return 268435456;default:return 32}default:return 32}}var Zr=!1,an=null,nn=null,on=null,hi=new Map,mi=new Map,ln=[],Cy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ph(e,t){switch(e){case"focusin":case"focusout":an=null;break;case"dragenter":case"dragleave":nn=null;break;case"mouseover":case"mouseout":on=null;break;case"pointerover":case"pointerout":hi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":mi.delete(t.pointerId)}}function fi(e,t,a,n,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[o]},t!==null&&(t=Dn(t),t!==null&&Zh(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Uy(e,t,a,n,o){switch(t){case"focusin":return an=fi(an,e,t,a,n,o),!0;case"dragenter":return nn=fi(nn,e,t,a,n,o),!0;case"mouseover":return on=fi(on,e,t,a,n,o),!0;case"pointerover":var l=o.pointerId;return hi.set(l,fi(hi.get(l)||null,e,t,a,n,o)),!0;case"gotpointercapture":return l=o.pointerId,mi.set(l,fi(mi.get(l)||null,e,t,a,n,o)),!0}return!1}function em(e){var t=Vn(e.target);if(t!==null){var a=V(t);if(a!==null){if(t=a.tag,t===13){if(t=g(a),t!==null){e.blockedOn=t,Ao(e.priority,function(){$h(a)});return}}else if(t===31){if(t=D(a),t!==null){e.blockedOn=t,Ao(e.priority,function(){$h(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function El(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Xr(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Ql=n,a.target.dispatchEvent(n),Ql=null}else return t=Dn(a),t!==null&&Zh(t),e.blockedOn=a,!1;t.shift()}return!0}function tm(e,t,a){El(e)&&a.delete(t)}function zy(){Zr=!1,an!==null&&El(an)&&(an=null),nn!==null&&El(nn)&&(nn=null),on!==null&&El(on)&&(on=null),hi.forEach(tm),mi.forEach(tm)}function Bl(e,t){e.blockedOn===t&&(e.blockedOn=null,Zr||(Zr=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,zy)))}var Cl=null;function am(e){Cl!==e&&(Cl=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Cl===e&&(Cl=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],o=e[t+2];if(typeof n!="function"){if(Qr(n||a)===null)continue;break}var l=Dn(a);l!==null&&(e.splice(t,3),t-=3,Xs(l,{pending:!0,data:o,method:a.method,action:n},n,o))}}))}function wo(e){function t(c){return Bl(c,e)}an!==null&&Bl(an,e),nn!==null&&Bl(nn,e),on!==null&&Bl(on,e),hi.forEach(t),mi.forEach(t);for(var a=0;a<ln.length;a++){var n=ln[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<ln.length&&(a=ln[0],a.blockedOn===null);)em(a),a.blockedOn===null&&ln.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var o=a[n],l=a[n+1],s=o[xt]||null;if(typeof l=="function")s||am(a);else if(s){var u=null;if(l&&l.hasAttribute("formAction")){if(o=l,s=l[xt]||null)u=s.formAction;else if(Qr(o)!==null)continue}else u=s.action;typeof u=="function"?a[n+1]=u:(a.splice(n,3),n-=3),am(a)}}}function nm(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(s){return o=s})},focusReset:"manual",scroll:"manual"})}function t(){o!==null&&(o(),o=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,o=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),o!==null&&(o(),o=null)}}}function $r(e){this._internalRoot=e}Ul.prototype.render=$r.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var a=t.current,n=Ot();Xh(a,n,e,t,null,null)},Ul.prototype.unmount=$r.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Xh(e.current,2,null,e,null,null),fl(),t[zn]=null}};function Ul(e){this._internalRoot=e}Ul.prototype.unstable_scheduleHydration=function(e){if(e){var t=Bt();e={blockedOn:null,target:e,priority:t};for(var a=0;a<ln.length&&t!==0&&t<ln[a].priority;a++);ln.splice(a,0,e),a===0&&em(e)}};var om=x.version;if(om!=="19.2.8")throw Error(d(527,om,"19.2.8"));M.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=k(t),e=e!==null?q(e):null,e=e===null?null:e.stateNode,e};var Vy={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:f,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zl.isDisabled&&zl.supportsFiber)try{fa=zl.inject(Vy),wt=zl}catch{}}return gi.createRoot=function(e,t){if(!B(e))throw Error(d(299));var a=!1,n="",o=cc,l=hc,s=mc;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Fh(e,1,!1,null,null,a,n,null,o,l,s,nm),e[zn]=t.current,Br(e),new $r(t)},gi.hydrateRoot=function(e,t,a){if(!B(e))throw Error(d(299));var n=!1,o="",l=cc,s=hc,u=mc,c=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(o=a.identifierPrefix),a.onUncaughtError!==void 0&&(l=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(u=a.onRecoverableError),a.formState!==void 0&&(c=a.formState)),t=Fh(e,1,!0,t,a??null,n,o,c,l,s,u,nm),t.context=Kh(null),a=t.current,n=Ot(),n=ua(n),o=Wa(n),o.callback=null,Ga(a,o,n),a=n,t.current.lanes=a,H(t,a),ma(t),e[zn]=t.current,Br(e),new Ul(t)},gi.version="19.2.8",gi}var fm;function Fy(){if(fm)return eu.exports;fm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(x){console.error(x)}}return r(),eu.exports=Gy(),eu.exports}var Ky=Fy();const Yn={id:"26af3597-73d4-491c-a9b3-aac9a0d55c82",name:"DomInNATEly Top Hits",description:`Thanks for Listening, My TikTok Is @DomInNATEly
same for insta and snap`,cover:"https://cdn2.suno.ai/image_9a613a1e-afde-4f8c-ade1-92f25a841205.jpeg",user_display_name:"Nate M. AKA  (@DomInNATEly)",user_handle:"dominnately",tiktok_handle:"@DomInNATEly",url:"https://suno.com/playlist/26af3597-73d4-491c-a9b3-aac9a0d55c82",totalTracks:73,totalDurationSeconds:19005},Et=[{id:"80501057-4d2b-4451-8805-d03190d5b5f0",title:"I Want You Back, But I hate That I Do!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:1,image:"https://cdn2.suno.ai/ad021751-7ecf-4ce8-b673-c4baf9f4f25b.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/80501057-4d2b-4451-8805-d03190d5b5f0.m4a",videoUrl:"https://cdn1.suno.ai/80501057-4d2b-4451-8805-d03190d5b5f0.mp4",embedUrl:"https://suno.com/embed/80501057-4d2b-4451-8805-d03190d5b5f0",sunoUrl:"https://suno.com/song/80501057-4d2b-4451-8805-d03190d5b5f0",duration:186,durationFormatted:"3:06",tags:["alt-drill: distorted electric-guitar loop and crisp drill drums with sharp hi-hats and sliding 808s; low male Auto-Tune melodic rap","hypnotic short-bar cadence","chopped dark vocal-sample hook repeating “I want you back","” shouted chaotic bridge; cold late-night mix","industrial grit","tape saturation","plate reverb","distorted indie-pop texture","dual-register vocal doubles; laid-back Brooklyn drill bounce at a slow pocket"],lyrics:`[Verse 1]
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

**[Outro]**`},{id:"c6be89a0-b59f-46bd-8304-2f8b07d4c455",title:"Mental Trojan Whorse!!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:11,image:"https://cdn2.suno.ai/image_large_c6be89a0-b59f-46bd-8304-2f8b07d4c455.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/c6be89a0-b59f-46bd-8304-2f8b07d4c455.m4a",videoUrl:"https://cdn1.suno.ai/c6be89a0-b59f-46bd-8304-2f8b07d4c455.mp4",embedUrl:"https://suno.com/embed/c6be89a0-b59f-46bd-8304-2f8b07d4c455",sunoUrl:"https://suno.com/song/c6be89a0-b59f-46bd-8304-2f8b07d4c455",duration:267,durationFormatted:"4:27",tags:["Dark alt-pop / industrial hip-hop","distorted electric guitar playing palm-muted power chords leads analog synth bass and drum-machine snaps; 96 BPM anxious","defiant groove; tape saturation on instruments","clipped parallel compression on drums","wide stereo chorus and plate reverb around instruments; low-register male and female leads in roomy","unprocessed call-and-response","backed by backing voices and gang-vocal shouts on the hook","with layered octave doubles widening the answers; legato spoken-word croons rise into powerful full-voice belts","female adlibs and glitch vocal chops punctuating choruses","female spoken vocal in the bridge","stacked hook harmonies dry and up-front."],lyrics:`[Male Intro]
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
No... that does not make it harmless.`},{id:"4723fe0c-1eb4-488f-98dc-cb4e968a517a",title:"illusion fades(remix)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:60,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/4723fe0c-1eb4-488f-98dc-cb4e968a517a.m4a",videoUrl:"https://cdn1.suno.ai/4723fe0c-1eb4-488f-98dc-cb4e968a517a.mp4",embedUrl:"https://suno.com/embed/4723fe0c-1eb4-488f-98dc-cb4e968a517a",sunoUrl:"https://suno.com/song/4723fe0c-1eb4-488f-98dc-cb4e968a517a",duration:234,durationFormatted:"3:54",tags:["Alt-drill","laid-back slow-pocket Brooklyn drill bounce; distorted electric-guitar loop up front","crisp drill drums","sharp hi-hats","sliding 808s","feedback","sub-bass swell and slow piano keys; cold late-night tape saturation","plate reverb and distorted indie-pop grit; low male Auto-Tuned melodic rap in short half-spoken bars","hushed and close-mic","roomy and unprocessed","opening into a huge melodic-rock chorus and half-time screamed breakdown."],lyrics:`[Intro]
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
[Fade Out]`},{id:"ea4b5e75-2507-4574-903d-3819de428051",title:"pessimistic girl ",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:61,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ea4b5e75-2507-4574-903d-3819de428051.m4a",videoUrl:"https://cdn1.suno.ai/ea4b5e75-2507-4574-903d-3819de428051.mp4",embedUrl:"https://suno.com/embed/ea4b5e75-2507-4574-903d-3819de428051",sunoUrl:"https://suno.com/song/ea4b5e75-2507-4574-903d-3819de428051",duration:172,durationFormatted:"2:52",tags:["Alt pop","pop punk","industrial hip-hop; tense midtempo industrial bounce over half-time trap drums; dual vocals in a high","light upper register","projected male verses with spoken-word cadence","female confession ad libs and crooning legato phrasing","doubled on the hooks; distorted electric guitars strike palm-muted power chords against sparse piano stabs","filtered synth pad and distorted sub bass; clean guitar opens and returns as the voices build a call and response chorus to an emotional crescendo; glitch edit transitions","parallel compression","tape saturation and plate reverb."],lyrics:`[Intro]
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
Always taking.`},{id:"b24f7563-2bb1-40b1-abf3-48cb5612f18d",title:"Positive Way",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:62,image:"https://cdn2.suno.ai/image_large_b24f7563-2bb1-40b1-abf3-48cb5612f18d.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/b24f7563-2bb1-40b1-abf3-48cb5612f18d.m4a",videoUrl:"https://cdn1.suno.ai/b24f7563-2bb1-40b1-abf3-48cb5612f18d.mp4",embedUrl:"https://suno.com/embed/b24f7563-2bb1-40b1-abf3-48cb5612f18d",sunoUrl:"https://suno.com/song/b24f7563-2bb1-40b1-abf3-48cb5612f18d",duration:136,durationFormatted:"2:16",tags:["Alt-drill","cold late-night mix with industrial grit","tape saturation","plate reverb and distorted indie-pop texture; hushed","close-mic low male Auto-Tune melodic rap in a hypnotic short-bar cadence","dual-register vocal doubles","a repeating chopped dark vocal-sample hook answered by gang-vocal shouts","and a shouted chaotic bridge; distorted electric-guitar loop","crisp drill drums","sharp hi-hats and sliding 808s; laid-back Brooklyn drill bounce in a slow pocket."],lyrics:`[Verse 1]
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
(For the next day)`},{id:"04b3094f-9490-4f2c-8885-5bb58e4e258c",title:'"Guilty of Loving Me" (Her Confession) (final)',artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:63,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/04b3094f-9490-4f2c-8885-5bb58e4e258c.m4a",videoUrl:"https://cdn1.suno.ai/04b3094f-9490-4f2c-8885-5bb58e4e258c.mp4",embedUrl:"https://suno.com/embed/04b3094f-9490-4f2c-8885-5bb58e4e258c",sunoUrl:"https://suno.com/song/04b3094f-9490-4f2c-8885-5bb58e4e258c",duration:217,durationFormatted:"3:37",tags:["Alt-drill with a distorted electric-guitar loop","crisp drill drums","sharp hi-hats","sliding 808s","intimate clean guitar arpeggio","dark heavy bass pulse","ringing guitar chimes","piano and acoustic chords; cold late-night mix with tape saturation and plate reverb; low","dark-register spoken female vocals with sharply delivered bridge","softly spoken outro","call-and-response backing voices and layered octave doubles; slow-pocket laid-back bounce."],lyrics:`(Verse 1)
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
Please... don't let me be the villain who destroyed us both.`},{id:"2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee",title:"I'm sorry",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:64,image:"https://cdn2.suno.ai/image_large_2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee.m4a",videoUrl:"https://cdn1.suno.ai/2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee.mp4",embedUrl:"https://suno.com/embed/2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee",sunoUrl:"https://suno.com/song/2ac34bb7-f3dd-4c1b-ac9e-75a946a567ee",duration:149,durationFormatted:"2:29",tags:["Dark alt-pop","slow and sparse; minimalist sub bass","heavy 808s","eerie synths","and a distorted bass drop punctuated by room silence; intimate ASMR close-mic production; female vocals high and light","breathy whispered with soft falsetto","clipped rhythmic staccato phrasing","hushed flow","and layered harmonies."],lyrics:`[Verse 1]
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
I let you go`},{id:"9223b90c-4824-4091-ae82-e7ed2ff3bd35",title:"Void of accountablity",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:65,image:"https://cdn2.suno.ai/image_large_9223b90c-4824-4091-ae82-e7ed2ff3bd35.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/9223b90c-4824-4091-ae82-e7ed2ff3bd35.m4a",videoUrl:"https://cdn1.suno.ai/9223b90c-4824-4091-ae82-e7ed2ff3bd35.mp4",embedUrl:"https://suno.com/embed/9223b90c-4824-4091-ae82-e7ed2ff3bd35",sunoUrl:"https://suno.com/song/9223b90c-4824-4091-ae82-e7ed2ff3bd35",duration:112,durationFormatted:"1:52",tags:["Dark alt-pop / industrial hip-hop; low-register male lead","roomy and unprocessed","croons legato lines from spoken-word cadence into a powerful full-voice belt and screamed male vocal; female adlibs","glitch vocal chops and female spoken vocal punctuate choruses","with stacked hook harmonies dry and up-front. Tape saturation on instruments","clipped parallel compression on drums","wide stereo chorus and plate reverb around instruments; 96 BPM anxious","defiant groove; distorted electric guitar playing palm-muted power chords","analog synth bass and drum-machine snaps carry a bittersweet release."],lyrics:`[Chorus]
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

`},{id:"65637e60-dca1-4e31-a33d-dc01e844f3cd",title:"Pull Me to the Middle",artist:"Nate M (Main acct @DomInNATEly)",handle:"techyneiche",index:66,image:"https://cdn2.suno.ai/image_large_65637e60-dca1-4e31-a33d-dc01e844f3cd.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/65637e60-dca1-4e31-a33d-dc01e844f3cd.m4a",videoUrl:"https://cdn1.suno.ai/65637e60-dca1-4e31-a33d-dc01e844f3cd.mp4",embedUrl:"https://suno.com/embed/65637e60-dca1-4e31-a33d-dc01e844f3cd",sunoUrl:"https://suno.com/song/65637e60-dca1-4e31-a33d-dc01e844f3cd",duration:211,durationFormatted:"3:31",tags:["Alt-drill with low emotional male Auto-Tune melodic rap and cold female vocals","dual-register doubles","a shouted chaotic bridge","distorted electric-guitar loop","chopped dark vocal-sample hook","crisp drill drums","sharp hi-hats and sliding 808s; laid-back Brooklyn drill bounce in a slow pocket","cold late-night mix with industrial grit","tape saturation","plate reverb and distorted indie-pop texture."],lyrics:`[Verse 1]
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
Then you pull away.`},{id:"17e8dc97-3bc7-4145-982a-1e4922222c06",title:"SWEET AT FIRST",artist:"Nate M. AKA DomInNATEly",handle:"dom_innately",index:67,image:"https://cdn2.suno.ai/image_large_cd463258-79eb-4a68-bb7b-e5b01532ab80.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/17e8dc97-3bc7-4145-982a-1e4922222c06.m4a",videoUrl:"https://cdn1.suno.ai/17e8dc97-3bc7-4145-982a-1e4922222c06.mp4",embedUrl:"https://suno.com/embed/17e8dc97-3bc7-4145-982a-1e4922222c06",sunoUrl:"https://suno.com/song/17e8dc97-3bc7-4145-982a-1e4922222c06",duration:297,durationFormatted:"4:57",tags:[],lyrics:`[Male Vocals ]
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
I wasn't your soulmate, I was acting like a leech`},{id:"bf152870-43c3-4458-8c9a-a6fca443f2d4",title:"Covert forceful Mental Penetrations",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:68,image:"https://cdn2.suno.ai/image_large_bf152870-43c3-4458-8c9a-a6fca443f2d4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/bf152870-43c3-4458-8c9a-a6fca443f2d4.m4a",videoUrl:"https://cdn1.suno.ai/bf152870-43c3-4458-8c9a-a6fca443f2d4.mp4",embedUrl:"https://suno.com/embed/bf152870-43c3-4458-8c9a-a6fca443f2d4",sunoUrl:"https://suno.com/song/bf152870-43c3-4458-8c9a-a6fca443f2d4",duration:241,durationFormatted:"4:01",tags:["alt-pop / industrial hip-hop; palm-muted distorted power chords","analog synth bass and drum-machine snaps; tape-saturated instruments","clipped parallel drum compression","wide stereo chorus and plate reverb; low-register male-female duet","hushed close-mic intimacy and unprocessed croons rising from spoken cadence into full-voice belts","female adlibs and spoken punctuations","glitch vocal chops","doubled dry up-front hook harmonies; anxious","bittersweet defiant groove at 96 BPM"],lyrics:`Title: Trojan Horse (Two Percent)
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
Been waiting hours.`},{id:"6aa71843-e7c8-4472-95cc-f54d0981962c",title:"The Version of You I Keep(UNEDITED VOICE)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:69,image:"https://cdn2.suno.ai/45d706dc-5695-4146-9421-c85671b4d59f.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/6aa71843-e7c8-4472-95cc-f54d0981962c.m4a",videoUrl:"https://cdn1.suno.ai/6aa71843-e7c8-4472-95cc-f54d0981962c.mp4",embedUrl:"https://suno.com/embed/6aa71843-e7c8-4472-95cc-f54d0981962c",sunoUrl:"https://suno.com/song/6aa71843-e7c8-4472-95cc-f54d0981962c",duration:195,durationFormatted:"3:15",tags:["Hardcore Midwest hip hop; high","light male upper-register vocals with crooning legato half-sung","half-rapped phrasing","spoken-word verse cadence","layered octave doubles and stacked hook harmonies; distorted electric guitar loop","finger-picked acoustic guitar","melancholic piano accents","sliding 808s","boom bap drums and sharp hi-hats; tape saturation and plate reverb","with a stripped-back bridge of glitch edits and chiptune accents; laid-back 92 BPM swing."],lyrics:`The Version of You I Keep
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
I still remain.`},{id:"ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",title:"You came in sweet(New Vocals)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:70,image:"https://cdn2.suno.ai/image_large_ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.m4a",videoUrl:"https://cdn1.suno.ai/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.mp4",embedUrl:"https://suno.com/embed/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",sunoUrl:"https://suno.com/song/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",duration:285,durationFormatted:"4:45",tags:["dark alt-pop","industrial hip-hop","alt-drill; distorted electric guitar loops","finger-picked acoustic guitar","chiptune accents","sliding 808s","crisp drill drums and sharp hi-hats; 92 BPM with a stiff drill bounce; male lead vocals","high","light upper register","gritty","strained","with spoken word cadence and accusatory defiance; female counterpoint answers the final refrain; glitch edits","tape saturation","plate reverb","sidechain pumping."],lyrics:`[Male vocals]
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
[End]`},{id:"1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",title:"You Say I Do Nothing",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:71,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3.m4a",videoUrl:"https://cdn1.suno.ai/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3.mp4",embedUrl:"https://suno.com/embed/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",sunoUrl:"https://suno.com/song/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",duration:138,durationFormatted:"2:18",tags:["Dark alt-pop / industrial hip-hop; a roomy","unprocessed low-register male lead uses crooning legato phrasing","moving from spoken-word cadence into a powerful full-voice belt and screamed male vocal; female adlibs","glitch vocal chops and a female spoken vocal punctuate the chorus; 96 BPM anxious","defiant groove; distorted electric guitar playing palm-muted power chords","analog synth bass and drum-machine snaps; tape saturation on the instruments","clipped parallel compression on drums","wide stereo chorus and plate reverb around the instruments as the bittersweet release arrives."],lyrics:`[Chorus]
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

`},{id:"0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd",title:"I Convinced Myself You Were A Wicked Man",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:72,image:"https://cdn2.suno.ai/640ec938-4538-479c-9ab7-1ca89abbba8a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd.m4a",videoUrl:"https://cdn1.suno.ai/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd.mp4",embedUrl:"https://suno.com/embed/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd",sunoUrl:"https://suno.com/song/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd",duration:225,durationFormatted:"3:45",tags:["Pop punk with alternative rock","emo","and power pop edges; straight driving backbeat with stop-start accents","live-kit punchy snare","kick-locked bass","overdriven palm-muted guitars","octave lifts into wide ringing chorus power chords","exposed bridge building into a heavy ascending guitar solo; gritty band mix","clear vocal presence","controlled room ambience; female lead crooning legato in intimate verses","wide-range climb into powerful full-voice top-note belts","layered octave doubles","tight harmonies and doubled hook lines."],lyrics:`(Verse 1)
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
Please... don't let me be the villain who destroyed us both.`},{id:"5fff3243-3c6e-452f-a519-5bea6f4a224a",title:"Hope you dont believe the lies.",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:73,image:"https://cdn2.suno.ai/image_large_5fff3243-3c6e-452f-a519-5bea6f4a224a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/5fff3243-3c6e-452f-a519-5bea6f4a224a.m4a",videoUrl:"https://cdn1.suno.ai/5fff3243-3c6e-452f-a519-5bea6f4a224a.mp4",embedUrl:"https://suno.com/embed/5fff3243-3c6e-452f-a519-5bea6f4a224a",sunoUrl:"https://suno.com/song/5fff3243-3c6e-452f-a519-5bea6f4a224a",duration:132,durationFormatted:"2:12",tags:["dark alt-pop","industrial hip-hop","alt-drill; 132 BPM stop-start pulse; low register vocals in half-spoken talk-sing","crooning legato phrasing on refrain peaks and layered octave doubles in the choruses","dual-register doubles sustaining the final line with accusatory defiance; glitch edits","tape saturation","plate reverb","wide stereo chorus; distorted electric guitar loop","finger-picked acoustic guitar","chiptune accents","sliding 808s","crisp drill drums","sharp hi-hats."],lyrics:`"I hope you dont believe the lies.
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
Is all I have left`}],iu={id:"bf34a8da-4afe-4d1f-abac-9f9c7134e42b",name:"DomInNATEly (Unedited Vocals)",description:"Raw, unedited vocal takes & demos by @DomInNATEly.",cover:"https://cdn2.suno.ai/image_ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.jpeg",user_display_name:"Nate M. AKA  (@DomInNATEly)",user_handle:"dominnately",tiktok_handle:"@DomInNATEly",url:"https://suno.com/playlist/bf34a8da-4afe-4d1f-abac-9f9c7134e42b",totalTracks:13,totalDurationSeconds:2486},Jt=[{id:"ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",title:"You came in sweet(New Vocals)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:1,image:"https://cdn2.suno.ai/image_large_ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.m4a",videoUrl:"https://cdn1.suno.ai/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4.mp4",embedUrl:"https://suno.com/embed/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",sunoUrl:"https://suno.com/song/ff29979e-98a1-4709-a1fa-4e5d97a7fcc4",duration:285,durationFormatted:"4:45",tags:["dark alt-pop","industrial hip-hop","alt-drill; distorted electric guitar loops","finger-picked acoustic guitar","chiptune accents","sliding 808s","crisp drill drums and sharp hi-hats; 92 BPM with a stiff drill bounce; male lead vocals","high","light upper register","gritty","strained","with spoken word cadence and accusatory defiance; female counterpoint answers the final refrain; glitch edits","tape saturation","plate reverb","sidechain pumping."],lyrics:`[Male vocals]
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
[End]`},{id:"416ec7b9-2015-41ef-8fcc-a73be502b217",title:"Came in like gravity",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:2,image:"https://cdn2.suno.ai/image_large_416ec7b9-2015-41ef-8fcc-a73be502b217.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/416ec7b9-2015-41ef-8fcc-a73be502b217.m4a",videoUrl:"https://cdn1.suno.ai/416ec7b9-2015-41ef-8fcc-a73be502b217.mp4",embedUrl:"https://suno.com/embed/416ec7b9-2015-41ef-8fcc-a73be502b217",sunoUrl:"https://suno.com/song/416ec7b9-2015-41ef-8fcc-a73be502b217",duration:70,durationFormatted:"1:10",tags:["Dark alt-pop","industrial hip-hop and alt-drill; distorted electric guitar loop","finger-picked acoustic guitar","sliding 808s","crisp drill drums","sharp hi-hats and chiptune accents; glitch edits","tape saturation","plate reverb and wide stereo chorus; low-register female half-spoken talk-sing with clipped staccato phrasing","dual-register doubles and female gang-vocal shouts on the hook; 132 BPM stop-start groove."],lyrics:`[Female vocals]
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
[End]`},{id:"62eb23e1-cfba-4892-94d8-c519ede75ea5",title:"The Version of You I Keep",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:3,image:"https://cdn2.suno.ai/image_large_62eb23e1-cfba-4892-94d8-c519ede75ea5.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/62eb23e1-cfba-4892-94d8-c519ede75ea5.m4a",videoUrl:"https://cdn1.suno.ai/62eb23e1-cfba-4892-94d8-c519ede75ea5.mp4",embedUrl:"https://suno.com/embed/62eb23e1-cfba-4892-94d8-c519ede75ea5",sunoUrl:"https://suno.com/song/62eb23e1-cfba-4892-94d8-c519ede75ea5",duration:208,durationFormatted:"3:28",tags:["Dark alt-pop industrial hip-hop with alt-drill cadence; distorted electric guitar","finger-picked acoustic guitar","chiptune accents","sliding 808s","crisp drill drums and boom bap snare; 92 BPM","sparse intro opening into an explosive chorus; glitch edits","tape saturation","plate reverb","wide stereo chorus; expressive warm mid-range male spoken-word vocal","doubled with stacked harmonies on the hooks."],lyrics:`The Version of You I Keep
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
I still remain.`},{id:"c3e14568-618f-4713-8a00-d6f843f3ef78",title:"I Was Just Afraid",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:4,image:"https://cdn2.suno.ai/image_large_c3e14568-618f-4713-8a00-d6f843f3ef78.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/c3e14568-618f-4713-8a00-d6f843f3ef78.m4a",videoUrl:"https://cdn1.suno.ai/c3e14568-618f-4713-8a00-d6f843f3ef78.mp4",embedUrl:"https://suno.com/embed/c3e14568-618f-4713-8a00-d6f843f3ef78",sunoUrl:"https://suno.com/song/c3e14568-618f-4713-8a00-d6f843f3ef78",duration:196,durationFormatted:"3:16",tags:["Pop punk","alternative rock","emo","power pop. Female lead vocal with intimate","confessional verses opening into a fierce melodic belt; conversational rhythmic phrasing","urgent emotional delivery","tight harmonies and doubled hook lines. Driving live-kit backbeat","punchy snare","overdriven palm-muted guitar in the verses","octave guitar lift into wide ringing power chords at each chorus. Bass guitar locked to the kick","dynamic stop-start accents","a brief exposed bridge that builds into a heavy ascending electric-guitar solo","then a final chorus with fuller backing harmonies and a vulnerable close. Gritty","energetic band mix with clear vocal presence and controlled room ambience."],lyrics:`(Verse 1)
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
Please... don't let me be the villain who destroyed us both.`},{id:"2eb26395-9f21-43ea-8889-ffdcb8666bdd",title:"I Was Just Afraid",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:5,image:"https://cdn2.suno.ai/image_large_2eb26395-9f21-43ea-8889-ffdcb8666bdd.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/2eb26395-9f21-43ea-8889-ffdcb8666bdd.m4a",videoUrl:"https://cdn1.suno.ai/2eb26395-9f21-43ea-8889-ffdcb8666bdd.mp4",embedUrl:"https://suno.com/embed/2eb26395-9f21-43ea-8889-ffdcb8666bdd",sunoUrl:"https://suno.com/song/2eb26395-9f21-43ea-8889-ffdcb8666bdd",duration:202,durationFormatted:"3:22",tags:["Dark alternative pop fused with industrial hip-hop; mid-tempo","anxious and confessional verses; dry","up-front low-register female lead croons legato across clipped staccato cadences","rising from intimate spoken phrasing to a forceful melodic belt","with sharp vocal accents","whispered ad-libs and sustained chorus notes; gritty saturated instruments","punchy controlled drums","spacious plate tails; clipped palm-muted electric guitar jabs","tense synth bass","tight syncopated drum-machine snaps","distorted low-end; layered percussion builds pre-chorus; heavy guitar and wide backing harmonies open the chorus; exposed voice over sparse texture in the bridge; ascending","emotionally heavy electric-guitar solo drives a harder final chorus into a vulnerable close outro; dramatic dynamic contrasts."],lyrics:`[Verse 1]
It started out so unexpected, simple and free
Picking sweet fruit off a golden tree
You fell without a safety net and gave me your all
While I stood in the shadows just waiting to fall
It wasn't when we traded "I love you" in the dark
It was months down the road where I lit the first spark
The joy in my chest turned to panic and doubt
Looking at your open hands, trying to figure you out

[Pre-Chorus]
I kept asking "What's in it for him? What's the hidden price?"
Because I couldn't see my worth in your paradise
Even at my lowest low, you held me like gold
While I measured your warmth with a heart that was cold
I thought your honesty was just a clever disguise
When you're used to the dark, the light hurts your eyes

[Chorus]
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I built up the lie! I built every line!
I was terrified of losing if I let you be mine!

[Verse 2]
It’s a tragic paradox, an oxymoronic fate
I pushed you away while you carried my weight
I was broken in the past, so I weaponized fear
If I couldn't find a lie, I just made one appear
I threw real low blows, deliberate and deep
And watched you blame yourself while I made you bleed
You were holding out the proof, waiting on the turn
While I sat on the truth and just let the bridge burn

[Bridge]
I already knew...
God, I always knew that you were clean, but I put on a show
Because if I admitted that your love was real
I’d have to feel the damage that I cannot heal
I made you the monster so I wouldn't feel small
I accused you of lying to protect my own wall...
And you still chose to believe in me.

[Guitar Solo - Heavy, Emotional, Ascending]

[Chorus]
I convinced myself you were a wicked man
Drafted up a villain in my own head's plan
Every stupid mistake that you made in the dark
I called it intentional, a deliberate mark
I’m dropping the lie! I’m tearing down the line!
Your logic went down the drain trying to keep me fine!

[Outro]
You weren't guilty... I was just afraid.
I sabotaged the only real promise we made.
I hear you now.
I see you now.
Please... don't let me be the villain who destroyed us both.`},{id:"c6be89a0-b59f-46bd-8304-2f8b07d4c455",title:"Mental Trojan Whorse!!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:6,image:"https://cdn2.suno.ai/image_large_c6be89a0-b59f-46bd-8304-2f8b07d4c455.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/c6be89a0-b59f-46bd-8304-2f8b07d4c455.m4a",videoUrl:"https://cdn1.suno.ai/c6be89a0-b59f-46bd-8304-2f8b07d4c455.mp4",embedUrl:"https://suno.com/embed/c6be89a0-b59f-46bd-8304-2f8b07d4c455",sunoUrl:"https://suno.com/song/c6be89a0-b59f-46bd-8304-2f8b07d4c455",duration:267,durationFormatted:"4:27",tags:["Dark alt-pop / industrial hip-hop","distorted electric guitar playing palm-muted power chords leads analog synth bass and drum-machine snaps; 96 BPM anxious","defiant groove; tape saturation on instruments","clipped parallel compression on drums","wide stereo chorus and plate reverb around instruments; low-register male and female leads in roomy","unprocessed call-and-response","backed by backing voices and gang-vocal shouts on the hook","with layered octave doubles widening the answers; legato spoken-word croons rise into powerful full-voice belts","female adlibs and glitch vocal chops punctuating choruses","female spoken vocal in the bridge","stacked hook harmonies dry and up-front."],lyrics:`[Male Intro]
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
Been waiting hours.`},{id:"1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",title:"You Say I Do Nothing",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:7,image:"https://cdn2.suno.ai/40767cc6.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3.m4a",videoUrl:"https://cdn1.suno.ai/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3.mp4",embedUrl:"https://suno.com/embed/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",sunoUrl:"https://suno.com/song/1767d4a6-3b49-4e01-bd43-e9c78b83d6b3",duration:138,durationFormatted:"2:18",tags:["Dark alt-pop / industrial hip-hop; a roomy","unprocessed low-register male lead uses crooning legato phrasing","moving from spoken-word cadence into a powerful full-voice belt and screamed male vocal; female adlibs","glitch vocal chops and a female spoken vocal punctuate the chorus; 96 BPM anxious","defiant groove; distorted electric guitar playing palm-muted power chords","analog synth bass and drum-machine snaps; tape saturation on the instruments","clipped parallel compression on drums","wide stereo chorus and plate reverb around the instruments as the bittersweet release arrives."],lyrics:`[Chorus]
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

`},{id:"43ada00d-7764-4b86-8aff-d08a5a057fca",title:"Turn My Devotion into Untrust and blame",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:8,image:"https://cdn2.suno.ai/image_large_43ada00d-7764-4b86-8aff-d08a5a057fca.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/43ada00d-7764-4b86-8aff-d08a5a057fca.m4a",videoUrl:"https://cdn1.suno.ai/43ada00d-7764-4b86-8aff-d08a5a057fca.mp4",embedUrl:"https://suno.com/embed/43ada00d-7764-4b86-8aff-d08a5a057fca",sunoUrl:"https://suno.com/song/43ada00d-7764-4b86-8aff-d08a5a057fca",duration:146,durationFormatted:"2:26",tags:["Alt pop","pop punk","industrial hip-hop; glitch edit transitions","parallel compression","tape saturation and plate reverb frame wide-range","half-spoken talk-sing vocals; half-time trap drums carry a pre-chorus rise into a call and response chorus and emotional final-chorus crescendo; projected male verses turn hushed and close-mic","climbing into top notes","while whispered female confession ad libs fill the spaces between lines; distorted electric guitars play palm-muted power chords over sparse piano stabs","filtered synth pad and distorted sub bass."],lyrics:`[Verse 1]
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
I love you`},{id:"e1856008-5293-45bc-aa8a-cb137d845772",title:"The Version of You I Keep(myvoice no edit)",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:9,image:"https://cdn2.suno.ai/c360051b-ce64-47b3-bcaf-0b2ac58d2d9c.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/e1856008-5293-45bc-aa8a-cb137d845772.m4a",videoUrl:"https://cdn1.suno.ai/e1856008-5293-45bc-aa8a-cb137d845772.mp4",embedUrl:"https://suno.com/embed/e1856008-5293-45bc-aa8a-cb137d845772",sunoUrl:"https://suno.com/song/e1856008-5293-45bc-aa8a-cb137d845772",duration:190,durationFormatted:"3:10",tags:["Hardcore Midwest hip hop","92 BPM laid-back swing; boom bap drums","distorted electric guitar loop","finger-picked acoustic guitar","sliding 808s","sharp hi-hats and melancholic piano accents; tape saturation","plate reverb","glitch edits and chiptune accents","stripped-back bridge; high","light upper-register male half-sung","half-rapped vocals in spoken-word verse cadence","stacked hook harmonies and whispered ad-libs between lines."],lyrics:`The Version of You I Keep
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
I still remain.`},{id:"a598910a-1c49-4fbf-8e9a-a7c196cec54f",title:"I Was Just Afraid",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:10,image:"https://cdn2.suno.ai/image_large_a598910a-1c49-4fbf-8e9a-a7c196cec54f.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/a598910a-1c49-4fbf-8e9a-a7c196cec54f.m4a",videoUrl:"https://cdn1.suno.ai/a598910a-1c49-4fbf-8e9a-a7c196cec54f.mp4",embedUrl:"https://suno.com/embed/a598910a-1c49-4fbf-8e9a-a7c196cec54f",sunoUrl:"https://suno.com/song/a598910a-1c49-4fbf-8e9a-a7c196cec54f",duration:194,durationFormatted:"3:14",tags:["Pop punk with alternative rock","emo","and power pop edges; female lead croons legato through intimate","confessional verses","climbing into a fierce melodic belt","with urgent emotional delivery","tight harmonies and doubled hook lines; gritty","energetic band mix with clear vocal presence and controlled room ambience; urgent stop-start punk groove","driving live-kit backbeat and punchy snare; overdriven palm-muted guitar","kick-locked bass and dynamic accents; octave guitar lifts into wide ringing chorus power chords; exposed bridge builds into a heavy ascending electric-guitar solo","fuller final harmonies and a vulnerable close."],lyrics:`(Verse 1)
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
Please... don't let me be the villain who destroyed us both.`},{id:"9db6bdbb-a644-4cc3-92c6-5745e656478c",title:"Convinced myself you were a wicked man",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:11,image:"https://cdn2.suno.ai/db5cacfe-070a-4647-bcd8-581bebf55145.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/9db6bdbb-a644-4cc3-92c6-5745e656478c.m4a",videoUrl:"https://cdn1.suno.ai/9db6bdbb-a644-4cc3-92c6-5745e656478c.mp4",embedUrl:"https://suno.com/embed/9db6bdbb-a644-4cc3-92c6-5745e656478c",sunoUrl:"https://suno.com/song/9db6bdbb-a644-4cc3-92c6-5745e656478c",duration:233,durationFormatted:"3:53",tags:["Pop punk with alternative rock","emo","and power pop edges; overdriven palm-muted guitars","kick-locked bass","octave lifts into ringing chorus power chords","and a heavy ascending guitar solo; female high","light upper-register half-spoken talk-sing rising to fierce melodic belts","tight harmonies","doubled hooks","whispered ad-libs; urgent stop-start punk drive with live-kit backbeat and punchy snare; gritty band mix","clear vocal presence","controlled room ambience","exposed bridge build and vulnerable close."],lyrics:`(Verse 1)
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
Please... don't let me be the villain who destroyed us both.`},{id:"0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd",title:"I Convinced Myself You Were A Wicked Man",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:12,image:"https://cdn2.suno.ai/640ec938-4538-479c-9ab7-1ca89abbba8a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd.m4a",videoUrl:"https://cdn1.suno.ai/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd.mp4",embedUrl:"https://suno.com/embed/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd",sunoUrl:"https://suno.com/song/0e2defaf-7c24-41a4-8d56-f2f2fc5b25cd",duration:225,durationFormatted:"3:45",tags:["Pop punk with alternative rock","emo","and power pop edges; straight driving backbeat with stop-start accents","live-kit punchy snare","kick-locked bass","overdriven palm-muted guitars","octave lifts into wide ringing chorus power chords","exposed bridge building into a heavy ascending guitar solo; gritty band mix","clear vocal presence","controlled room ambience; female lead crooning legato in intimate verses","wide-range climb into powerful full-voice top-note belts","layered octave doubles","tight harmonies and doubled hook lines."],lyrics:`(Verse 1)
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
Please... don't let me be the villain who destroyed us both.`},{id:"5fff3243-3c6e-452f-a519-5bea6f4a224a",title:"Hope you dont believe the lies.",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:13,image:"https://cdn2.suno.ai/image_large_5fff3243-3c6e-452f-a519-5bea6f4a224a.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/5fff3243-3c6e-452f-a519-5bea6f4a224a.m4a",videoUrl:"https://cdn1.suno.ai/5fff3243-3c6e-452f-a519-5bea6f4a224a.mp4",embedUrl:"https://suno.com/embed/5fff3243-3c6e-452f-a519-5bea6f4a224a",sunoUrl:"https://suno.com/song/5fff3243-3c6e-452f-a519-5bea6f4a224a",duration:132,durationFormatted:"2:12",tags:["dark alt-pop","industrial hip-hop","alt-drill; 132 BPM stop-start pulse; low register vocals in half-spoken talk-sing","crooning legato phrasing on refrain peaks and layered octave doubles in the choruses","dual-register doubles sustaining the final line with accusatory defiance; glitch edits","tape saturation","plate reverb","wide stereo chorus; distorted electric guitar loop","finger-picked acoustic guitar","chiptune accents","sliding 808s","crisp drill drums","sharp hi-hats."],lyrics:`"I hope you dont believe the lies.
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
Is all I have left`}],pm=[...Et,...Jt],et=r=>{const x=pm.find(p=>{if(p.id===r)return!0;const d=r.toLowerCase().replace(/[^a-z0-9]/g,""),B=p.title.toLowerCase().replace(/[^a-z0-9]/g,"");return B.includes(d)||d.includes(B)});return(x==null?void 0:x.lyrics)||""},lu={MPLgPPy9Sjs:et("Poison Shot By Shot"),BCY7C34diZk:et("Don't Betray me")||et("I Never Bled Someone the Way You Do"),"9qx6tz-NyKY":et("You questioned my motives")||et("You'd Rather!"),fBBwdLTJMVE:et("Super Pessimistic! (Experimental remix)"),r6BibuJXzEw:et("I Practiced being Hurt")||et("HURT ME"),PZtOJku0f_g:et("Cluster B Storm"),Szoqqqy0KkU:et("I Want You Back, But I hate That I Do!"),vohyDAV8PpI:et("You Played The Wounded Bird"),BcCaAPSLgVg:et("You'd Rather!"),XpnTmJ6WCmw:et("pessimistic girl")||et("Pessimistic Bias"),"HV2GfTi2-mI":et("We MUSK go to MARS!"),osGORpTfs0I:et("DON'T MISS IT"),Dgvk00dBQ1Y:et("The Doubts Between the Seams"),"9lmCALdX0f8":et("Bad Brina knows how to Win"),sx_f6KVmWmQ:et("Saints and Schemes"),t8zv9_NNdps:et("cages that I couldn't even see(RAP}")||et("Poison Shot By Shot")};function du(r){if(!r)return"";if("lyrics"in r&&r.lyrics&&r.lyrics.trim().length>30)return r.lyrics;if(r.id&&lu[r.id])return lu[r.id];const x=(r.title||"").toLowerCase().replace(/[^a-z0-9]/g,"");if(x){const p=pm.find(d=>{const B=d.title.toLowerCase().replace(/[^a-z0-9]/g,"");return B.includes(x)||x.includes(B)});if(p&&p.lyrics)return p.lyrics}return"featuredLyrics"in r&&r.featuredLyrics?r.featuredLyrics:""}const Xy=[{id:"MPLgPPy9Sjs",title:"Poison Shot By Shot",artist:"Dom-I-NATE",duration:"6:28",durationSeconds:388,index:1,thumbnail:"https://i.ytimg.com/vi/MPLgPPy9Sjs/hqdefault.jpg",youtubeUrl:"https://youtu.be/MPLgPPy9Sjs?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Rock","Epic","Anthem"],description:"The featured single. A haunting build-up tracing toxic cycles, betrayal, and relentless raw guitars.",featuredLyrics:"You came in sweet / All soft at the seams / Said you saw my wreck / And you knew how to redeem..."},{id:"BCY7C34diZk",title:"I Begged You Don't Betray Me",artist:"DomInNATEly",duration:"4:55",durationSeconds:295,index:2,thumbnail:"https://i.ytimg.com/vi/BCY7C34diZk/hqdefault.jpg",youtubeUrl:"https://youtu.be/BCY7C34diZk?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Alt Rock","Vulnerable","Emotional Build","Guitar Driven"],description:"An impassioned, desperate alt-rock plea confronting broken trust and the agony of repeated betrayal.",featuredLyrics:"I pleaded for honesty when the ground started shaking beneath us."},{id:"9qx6tz-NyKY",title:"You Questioned My Motives",artist:"DomInNATEly",duration:"4:13",durationSeconds:253,index:3,thumbnail:"https://i.ytimg.com/vi/9qx6tz-NyKY/hqdefault.jpg",youtubeUrl:"https://youtu.be/9qx6tz-NyKY?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Introspective","Raw Emotion","Alt Rock","Distortion"],description:"A hard-hitting confrontation challenging unfair accusations and the pain of having pure intentions doubted.",featuredLyrics:"You twisted every gesture into an interrogation under cold fluorescent lights."},{id:"fBBwdLTJMVE",title:"Super Pessimistic (Guitar Riffs Remix)",artist:"DomInNATEly",duration:"4:01",durationSeconds:241,index:4,thumbnail:"https://i.ytimg.com/vi/fBBwdLTJMVE/hqdefault.jpg",youtubeUrl:"https://youtu.be/fBBwdLTJMVE?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"remix",tags:["Remix","Alt Rock","Heavy Riffs"],description:"High-energy reworked version loaded with heavy electric overdrive and driving rhythmic hooks.",featuredLyrics:"Heavy riffs collide with sharp emotional dissonance in this amplified anthem."},{id:"r6BibuJXzEw",title:"I Practiced Being Hurt",artist:"DomInNATEly",duration:"4:02",durationSeconds:242,index:5,thumbnail:"https://i.ytimg.com/vi/r6BibuJXzEw/hqdefault.jpg",youtubeUrl:"https://youtu.be/r6BibuJXzEw?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Melodic Rock","Vulnerability","Heartbreak","Anthem"],description:"A poignant reflection on emotional armor and conditioning oneself to endure heartache.",featuredLyrics:"Bracing for impact until feeling numb felt like second nature."},{id:"PZtOJku0f_g",title:"Cluster B Storm",artist:"DomInNATEly",duration:"5:04",durationSeconds:304,index:6,thumbnail:"https://i.ytimg.com/vi/PZtOJku0f_g/hqdefault.jpg",youtubeUrl:"https://youtu.be/PZtOJku0f_g?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Psychological Rock","Intense","Dark Rock","Epic"],description:"An intense, dark rock odyssey exploring turbulent psychological dynamics and chaotic relational storms.",featuredLyrics:"Caught in the eye of a psychological whirlwind with no shelter in sight."},{id:"Szoqqqy0KkU",title:"I Want You Back, But I Hate that I Do",artist:"DomInNATEly",duration:"3:19",durationSeconds:199,index:7,thumbnail:"https://i.ytimg.com/vi/Szoqqqy0KkU/hqdefault.jpg",youtubeUrl:"https://youtu.be/Szoqqqy0KkU?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Alt Rock","Breakup Anthem","Raw Guitars","Single"],description:"A fiery, conflicted rock single confronting the paradox of missing an abusive ex while hating the manipulation and emotional toll.",featuredLyrics:"I want you back (but I hate that I do) / Every road I take loops back to you / You wore kindness like a loaded trick / And you loved it best when I came back..."},{id:"vohyDAV8PpI",title:"You Played the Wounded Bird",artist:"DomInNATEly",duration:"3:33",durationSeconds:213,index:8,thumbnail:"https://i.ytimg.com/vi/vohyDAV8PpI/hqdefault.jpg",youtubeUrl:"https://youtu.be/vohyDAV8PpI?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Hard Rock","Dark","Story"],description:"Intense alt-rock confession exploring emotional manipulation and playing the martyr in a relationship.",featuredLyrics:"I played the victim in a horrible place / I knew you'd come running to be my shield..."},{id:"BcCaAPSLgVg",title:"You'd Rather",artist:"DomInNATEly",duration:"3:53",durationSeconds:233,index:9,thumbnail:"https://i.ytimg.com/vi/BcCaAPSLgVg/hqdefault.jpg",youtubeUrl:"https://youtu.be/BcCaAPSLgVg?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt Rock","Direct","Heavy"],description:"Punchy vocal deliveries confronting choices, avoidance, and unspoken boundaries.",featuredLyrics:"When the line is drawn, would you rather hide or face the fire head on?"},{id:"XpnTmJ6WCmw",title:"Pessimistic Girl",artist:"DomInNATEly",duration:"3:49",durationSeconds:229,index:10,thumbnail:"https://i.ytimg.com/vi/XpnTmJ6WCmw/hqdefault.jpg",youtubeUrl:"https://youtu.be/XpnTmJ6WCmw?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt Rock","Indie Rock","Cynical Romance","Rhythm"],description:"Driving melodic rock examining cynical defenses, emotional barriers, and self-fulfilling doubt.",featuredLyrics:"Expecting rain before the clouds even gather in the sky."},{id:"HV2GfTi2-mI",title:"We MUSK go to MARS!",artist:"DomInNATEly",duration:"4:47",durationSeconds:287,index:11,thumbnail:"https://i.ytimg.com/vi/HV2GfTi2-mI/hqdefault.jpg",youtubeUrl:"https://youtu.be/HV2GfTi2-mI?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"anthem",tags:["Sci-Fi Rock","One-Man Band","Concept"],description:"A satirical sci-fi rock odyssey about interstellar colonization, billionaires, and leaving Earth behind.",featuredLyrics:"Countdowns, booster engines, and eccentric dreams of red dust horizons."},{id:"osGORpTfs0I",title:"Take the Chance",artist:"Dom-I-NATE",duration:"4:10",durationSeconds:250,index:12,thumbnail:"https://i.ytimg.com/vi/osGORpTfs0I/hqdefault.jpg",youtubeUrl:"https://youtu.be/osGORpTfs0I?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Uplifting Rock","Driving Beat","Guitar Solo","Hope"],description:"Inspiring rock anthem urging listeners to take bold leaps into the unknown despite lingering fear.",featuredLyrics:"Step to the ledge and feel the rush when hesitation fades away."},{id:"Dgvk00dBQ1Y",title:"Bittersweet Echos",artist:"Dom-I-Nate",duration:"3:17",durationSeconds:197,index:13,thumbnail:"https://i.ytimg.com/vi/Dgvk00dBQ1Y/hqdefault.jpg",youtubeUrl:"https://youtu.be/Dgvk00dBQ1Y?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Melodic Rock","Echo","Vocal"],description:"Atmospheric guitars weaving nostalgic echoes of past relationships that refuse to fade.",featuredLyrics:"Reverberating notes of what could have been linger in the quiet aftermath."},{id:"9lmCALdX0f8",title:"Crazy Can be So much Fun",artist:"Dom-I-NATE",duration:"2:44",durationSeconds:164,index:14,thumbnail:"https://i.ytimg.com/vi/9lmCALdX0f8/hqdefault.jpg",youtubeUrl:"https://youtu.be/9lmCALdX0f8?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Wild","Garage Rock","Fun"],description:"A chaotic, cheerful garage rock romp celebrating the unpredictable and eccentric sides of life.",featuredLyrics:"Toss out the rulebook and turn the distortion up to eleven."},{id:"sx_f6KVmWmQ",title:"Her Leather Facade",artist:'Nate "Dom-I-Nater"',duration:"3:17",durationSeconds:197,index:15,thumbnail:"https://i.ytimg.com/vi/sx_f6KVmWmQ/hqdefault.jpg",youtubeUrl:"https://youtu.be/sx_f6KVmWmQ?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Hard Rock","Tough Exterior","Vulnerable"],description:"Heavy riff-laden tribute to guarded hearts, tough leather jackets, and hidden vulnerabilities.",featuredLyrics:"Behind the studs and zipper collar lies a fortress waiting to crumble."},{id:"t8zv9_NNdps",title:"You Jinxed Us",artist:"Dom-I-NATE",duration:"2:51",durationSeconds:171,index:16,thumbnail:"https://i.ytimg.com/vi/t8zv9_NNdps/hqdefault.jpg",youtubeUrl:"https://youtu.be/t8zv9_NNdps?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"duet",tags:["Duet Style","Heartbreak","Superstition"],description:"Soulful alt-rock ballad on fragile romance, superstitions, and premature declarations.",featuredLyrics:"You said forever too loud and shattered the spell before we even started."}],Mt=Xy.map(r=>({...r,lyrics:lu[r.id]||r.featuredLyrics||""})),Qy="https://youtube.com/playlist?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH&si=m-pggLDCyI2ogv_c",Zy="https://www.youtube.com/@DomInNATEly",Ua={name:"DomInNATEly's Music",description:"Official YouTube audio and video catalogue by DomInNATEly featuring heavy guitar riffs, melodic ballads, and conceptual alt-rock.",channel:"DomInNATEly",channelUrl:"https://www.youtube.com/@DomInNATEly",playlistUrl:"https://youtube.com/playlist?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH&si=m-pggLDCyI2ogv_c",totalDurationFormatted:"1 hr 4 min",cover:"https://i.ytimg.com/vi/MPLgPPy9Sjs/hqdefault.jpg"},ou=(r,x="suno")=>({id:r.id,title:r.title,artist:r.artist,duration:r.durationFormatted,durationSeconds:r.duration,index:r.index,thumbnail:r.image,youtubeUrl:r.sunoUrl,category:"alt",tags:r.tags,description:`Suno AI Track • @${r.handle}`,featuredLyrics:r.lyrics,lyrics:r.lyrics,audioUrl:r.audioUrl,videoUrl:r.videoUrl,embedUrl:r.embedUrl,sunoUrl:r.sunoUrl,isSuno:!0,sunoPlaylistKey:x});/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Jy=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(x,p,d)=>d?d.toUpperCase():p.toLowerCase()),ym=r=>{const x=Jy(r);return x.charAt(0).toUpperCase()+x.slice(1)},bm=(...r)=>r.filter((x,p,d)=>!!x&&x.trim()!==""&&d.indexOf(x)===p).join(" ").trim(),Py=r=>{for(const x in r)if(x.startsWith("aria-")||x==="role"||x==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eg={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=N.forwardRef(({color:r="currentColor",size:x=24,strokeWidth:p=2,absoluteStrokeWidth:d,className:B="",children:V,iconNode:g,...D},I)=>N.createElement("svg",{ref:I,...eg,width:x,height:x,stroke:r,strokeWidth:d?Number(p)*24/Number(x):p,className:bm("lucide",B),...!V&&!Py(D)&&{"aria-hidden":"true"},...D},[...g.map(([k,q])=>N.createElement(k,q)),...Array.isArray(V)?V:[V]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=(r,x)=>{const p=N.forwardRef(({className:d,...B},V)=>N.createElement(tg,{ref:V,iconNode:x,className:bm(`lucide-${$y(ym(r))}`,`lucide-${r}`,d),...B}));return p.displayName=ym(r),p};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],ng=ve("bell",ag);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],pi=ve("check",og);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],wm=ve("clock",ig);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],bi=ve("copy",lg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2",key:"oqkarx"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2",key:"1eah9h"}]],Ol=ve("disc-3",sg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],vo=ve("disc",rg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Vl=ve("download",ug);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Re=ve("external-link",dg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],rn=ve("file-text",cg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],su=ve("flame",hg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],vm=ve("heart",mg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],xm=ve("layout-grid",fg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["path",{d:"M16 5H3",key:"m91uny"}],["path",{d:"M11 12H3",key:"51ecnj"}],["path",{d:"M11 19H3",key:"zflm78"}],["path",{d:"M21 16V5",key:"yxg4q8"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],gm=ve("list-music",yg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],km=ve("list",gg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],Dl=ve("loader-circle",pg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]],wi=ve("mic",bg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]],cu=ve("music-2",wg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],ru=ve("music",vg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Mn=ve("pause",xg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kg=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],ia=ve("play",kg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ig=[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]],jg=ve("repeat",Ig);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Im=ve("search",Ag);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],Sg=ve("send",Ng);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],Ht=ve("share-2",Tg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],_l=ve("shuffle",Yg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"15892j"}],["path",{d:"M3 20V4",key:"1ptbpl"}]],Eg=ve("skip-back",Mg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg=[["path",{d:"M21 4v16",key:"7j8fe9"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",key:"zs4d6"}]],Cg=ve("skip-forward",Bg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ug=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],za=ve("sparkles",Ug);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=[["path",{d:"m17 2-5 5-5-5",key:"16satq"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2",key:"1e6viu"}]],Hl=ve("tv",zg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Dg=ve("user",Vg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _g=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]],hu=ve("video",_g);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Og=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Hg=ve("volume-2",Og);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rg=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],qg=ve("volume-x",Rg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lg=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],un=ve("x",Lg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wg=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],Rl=ve("youtube",Wg),jm=[{id:"tiktok",name:"TikTok",label:"Follow on TikTok",url:"https://tiktok.com/@domInNATEly",handle:"@domInNATEly",icon:"🎵",color:"from-pink-500/20 to-cyan-500/20 text-pink-400 border-pink-500/30 hover:border-pink-400",actionText:"Follow & Like"},{id:"youtube",name:"YouTube",label:"Subscribe on YouTube",url:"https://www.youtube.com/@DomInNATEly",handle:"@DomInNATEly",icon:"▶️",color:"from-red-600/20 to-red-500/10 text-red-400 border-red-500/30 hover:border-red-400",actionText:"Subscribe & Like"},{id:"github",name:"GitHub",label:"Check on GitHub",url:"https://github.com/Nate-Mina",handle:"Nate-Mina",icon:"🐙",color:"from-purple-500/20 to-neutral-700/20 text-purple-300 border-purple-500/30 hover:border-purple-400",actionText:"Star & Follow"},{id:"facebook",name:"Facebook",label:"Connect on Facebook",url:"https://facebook.com/NateMina",handle:"NateMina",icon:"👍",color:"from-blue-600/20 to-indigo-600/20 text-blue-400 border-blue-500/30 hover:border-blue-400",actionText:"Connect"},{id:"linkedin",name:"LinkedIn",label:"Connect on LinkedIn",url:"https://www.linkedin.com/in/dominnately/",handle:"dominnately",icon:"💼",color:"from-sky-600/20 to-cyan-600/20 text-sky-400 border-sky-500/30 hover:border-sky-400",actionText:"Connect"},{id:"portfolio",name:"About Me",label:"Visit Portfolio & CV",url:"https://nate-mina.github.io/Portfolio-CV/",handle:"nate-mina.github.io",icon:"👤",color:"from-cyan-500/20 to-teal-500/20 text-cyan-300 border-cyan-500/30 hover:border-cyan-400",actionText:"View CV"}],Gg="https://nate-mina.github.io/Portfolio-CV/",Fg=({isDarkMode:r,onToggleDarkMode:x,trackCount:p,onQuickShareAll:d,sunoPlaylistUrl:B=Yn.url})=>i.jsx("header",{id:"main-header",className:`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 ${r?"bg-black/40 border-white/10 text-white":"bg-white/80 border-neutral-200 text-neutral-900"}`,children:i.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between",children:[i.jsxs("div",{className:"flex items-center gap-4 sm:gap-6",children:[i.jsxs("div",{className:"flex flex-col",children:[i.jsxs("h1",{className:"text-2xl sm:text-3xl md:text-4xl tracking-tighter leading-none select-none",children:[i.jsx("span",{className:"font-black",children:"D"}),i.jsx("span",{className:"font-light opacity-80",children:"o"}),i.jsx("span",{className:"font-medium opacity-90",children:"m"}),i.jsx("span",{className:"font-black text-cyan-400",children:"I"}),i.jsx("span",{className:"font-light opacity-80",children:"n"}),i.jsx("span",{className:"font-black bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent",children:"NATE"}),i.jsx("span",{className:"font-light opacity-80",children:"l"}),i.jsx("span",{className:"font-medium opacity-90",children:"y"})]}),i.jsx("p",{className:"text-[10px] uppercase tracking-[0.3em] text-cyan-400 font-bold mt-0.5",children:"Official Gallery"})]}),i.jsxs("span",{className:`hidden md:inline-flex px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border ${r?"bg-white/5 border-white/10 text-cyan-300":"bg-cyan-50 border-cyan-200 text-cyan-700"}`,children:[p," Tracks"]})]}),i.jsxs("div",{className:"flex items-center gap-2 sm:gap-4 md:gap-6",children:[i.jsxs("a",{id:"about-me-header-link",href:Gg,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold tracking-wider uppercase transition-all shadow-xs ${r?"bg-gradient-to-r from-cyan-500/20 via-cyan-400/10 to-teal-500/20 border-cyan-400/50 text-cyan-300 hover:text-white hover:bg-cyan-500/30 hover:border-cyan-300 hover:shadow-cyan-500/20":"bg-cyan-50 border-cyan-400 text-cyan-800 hover:bg-cyan-100 hover:text-cyan-950"}`,title:"About Me - Nate Mina Portfolio & CV",children:[i.jsx(Dg,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"About Me"}),i.jsx(Re,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("div",{className:"hidden sm:flex items-center gap-2",children:[i.jsxs("a",{id:"youtube-channel-link",href:Zy,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Visit DomInNATEly on YouTube",children:[i.jsx(Ol,{className:"w-3.5 h-3.5 text-cyan-400 animate-spin",style:{animationDuration:"6s"}}),i.jsx("span",{className:"hidden lg:inline",children:"YT Channel"}),i.jsx(Re,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("a",{id:"youtube-playlist-link",href:Qy,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Open DomInNATEly official playlists on YouTube",children:[i.jsx(cu,{className:"w-3.5 h-3.5 text-red-500"}),i.jsx("span",{className:"hidden lg:inline",children:"YT Playlists"}),i.jsx(Re,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("a",{id:"tiktok-header-link",href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-pink-400 hover:border-pink-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-pink-600 hover:bg-neutral-200"}`,title:"Follow @domInNATEly on TikTok",children:[i.jsx("span",{className:"text-xs",children:"🎵"}),i.jsx("span",{className:"hidden lg:inline",children:"TikTok"}),i.jsx(Re,{className:"w-3 h-3 opacity-60"})]}),i.jsxs("a",{id:"suno-playlist-header-link",href:B,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Open official DomInNATEly playlist on Suno",children:[i.jsx(za,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden lg:inline",children:"Suno Playlist"}),i.jsx(Re,{className:"w-3 h-3 opacity-60"})]})]}),d&&i.jsxs("button",{id:"share-gallery-btn",onClick:d,className:`p-2 sm:px-3 sm:py-1.5 rounded-full border text-xs font-semibold tracking-wider inline-flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600"}`,title:"Share Gallery","aria-label":"Share DomInNATEly Music Gallery",children:[i.jsx(Ht,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden md:inline uppercase text-[11px]",children:"Share"})]}),i.jsxs("div",{className:`flex items-center gap-2.5 sm:gap-3 border-l pl-3 sm:pl-5 ${r?"border-white/10":"border-neutral-200"}`,children:[i.jsx("button",{id:"dark-mode-toggle",onClick:x,className:`w-10 h-6 rounded-full relative flex items-center px-0.5 transition-colors focus:outline-hidden ${r?"bg-cyan-500":"bg-neutral-300"}`,title:r?"Switch to Light Mode":"Switch to Dark Mode","aria-label":r?"Switch to Light Mode":"Switch to Dark Mode",children:i.jsx("div",{className:`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 ${r?"translate-x-4":"translate-x-0"}`})}),i.jsx("span",{className:`text-[10px] uppercase font-bold tracking-wider hidden sm:inline ${r?"text-white/80":"text-neutral-700"}`,children:r?"Dark Mode":"Light Mode"})]})]})]})}),Kg=({track:r,isPlaying:x,isCurrentTrack:p,onPlay:d,onOpenShare:B,onOpenDetails:V,onOpenLyrics:g,isDarkMode:D})=>i.jsxs("div",{id:`track-card-${r.id}`,className:`group rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden relative ${p?D?"bg-white/10 border-cyan-400/80 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-400/40":"bg-cyan-50/40 border-cyan-500 shadow-md ring-1 ring-cyan-400/30":D?"bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15 shadow-sm hover:shadow-md":"bg-white hover:bg-neutral-50/90 border-neutral-200 hover:border-neutral-300 shadow-xs hover:shadow-sm"}`,children:[i.jsxs("div",{className:"relative aspect-video w-full overflow-hidden bg-black",children:[i.jsx("img",{src:r.thumbnail,alt:r.title,loading:"lazy",referrerPolicy:"no-referrer",className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"}),i.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"}),i.jsxs("div",{className:"absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none",children:[i.jsx("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-purple-700 flex items-center justify-center text-xs font-bold text-white shadow-md",children:r.index.toString().padStart(2,"0")}),i.jsxs("span",{className:"px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-black/80 backdrop-blur-xs text-cyan-400 border border-white/10 flex items-center gap-1.5 shadow-xs",children:[i.jsx(wm,{className:"w-3 h-3 text-cyan-400"}),r.duration]})]}),i.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:i.jsx("button",{id:`play-btn-${r.id}`,onClick:I=>{I.stopPropagation(),d(r)},className:`w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 transform active:scale-95 ${p&&x?"bg-cyan-400 text-black scale-100 ring-4 ring-cyan-400/40 font-bold":"bg-white/90 hover:bg-white text-black backdrop-blur-sm group-hover:scale-110 shadow-lg"}`,"aria-label":p&&x?`Pause ${r.title}`:`Play ${r.title}`,children:p&&x?i.jsx(Mn,{className:"w-5 h-5 fill-current"}):i.jsx(ia,{className:"w-5 h-5 fill-current translate-x-0.5"})})}),p&&x&&i.jsxs("div",{className:"absolute bottom-2.5 left-2.5 flex items-end gap-1 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-xs border border-cyan-400/40",children:[i.jsx("span",{className:"w-1 bg-cyan-400 rounded-full animate-eq-1"}),i.jsx("span",{className:"w-1 bg-cyan-300 rounded-full animate-eq-2"}),i.jsx("span",{className:"w-1 bg-purple-400 rounded-full animate-eq-3"}),i.jsx("span",{className:"w-1 bg-cyan-400 rounded-full animate-eq-4"}),i.jsx("span",{className:"text-[10px] font-mono text-cyan-300 ml-1 font-bold uppercase tracking-wider",children:"Playing"})]})]}),i.jsxs("div",{className:"p-3.5 sm:p-4 flex-1 flex flex-col justify-between",children:[i.jsx("div",{children:i.jsx("h3",{onClick:()=>d(r),className:`text-sm sm:text-base font-bold line-clamp-1 cursor-pointer transition-colors ${p?D?"text-cyan-400":"text-cyan-700":D?"text-white hover:text-cyan-400":"text-neutral-900 hover:text-cyan-700"}`,title:r.title,children:r.title})}),i.jsxs("div",{className:`mt-4 pt-3.5 border-t flex items-center justify-between gap-2 ${D?"border-white/10":"border-neutral-200"}`,children:[i.jsxs("div",{className:"flex items-center gap-1.5",children:[i.jsx("button",{id:`card-play-toggle-${r.id}`,onClick:()=>d(r),className:`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${p&&x?"bg-cyan-500 text-black font-bold":D?"bg-white/5 hover:bg-white/10 text-white border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-800"}`,children:p&&x?i.jsxs(i.Fragment,{children:[i.jsx(Mn,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"Pause"})]}):i.jsxs(i.Fragment,{children:[i.jsx(ia,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"Play"})]})}),g&&i.jsxs("button",{id:`card-lyrics-btn-${r.id}`,onClick:I=>{I.stopPropagation(),g(r)},className:`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${D?"bg-white/5 hover:bg-white/10 text-white/80 hover:text-cyan-400 border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-700"}`,title:"View Full Lyrics","aria-label":`View lyrics for ${r.title}`,children:[i.jsx(rn,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden sm:inline",children:"Lyrics"})]})]}),i.jsxs("div",{className:"flex items-center gap-1",children:[i.jsx("a",{id:`quick-x-share-${r.id}`,href:`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Listening to "${r.title}" by DomInNATEly 🔥`)}&url=${encodeURIComponent(r.youtubeUrl)}`,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${D?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-black hover:bg-neutral-200"}`,title:"Share on X","aria-label":`Share ${r.title} on X`,children:i.jsx("svg",{className:"w-3.5 h-3.5 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})})}),i.jsx("a",{id:`quick-fb-share-${r.id}`,href:`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(r.youtubeUrl)}`,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${D?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-[#1877F2] hover:bg-neutral-200"}`,title:"Share on Facebook","aria-label":`Share ${r.title} on Facebook`,children:i.jsx("svg",{className:"w-3.5 h-3.5 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"})})}),i.jsx("a",{id:`card-youtube-link-${r.id}`,href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${D?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-[#FF0000] hover:bg-neutral-200"}`,title:"Watch Video on YouTube","aria-label":`Watch ${r.title} on YouTube`,children:i.jsx(Rl,{className:"w-3.5 h-3.5 fill-current"})}),i.jsx("button",{id:`open-share-modal-${r.id}`,onClick:()=>B(r),className:`p-1.5 rounded-md transition-colors ${D?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200"}`,title:"More Share Options (WhatsApp, Reddit, Copy Link, etc.)","aria-label":`Share ${r.title}`,children:i.jsx(Ht,{className:"w-3.5 h-3.5"})})]})]})]})]}),Xg=({searchQuery:r,onSearchChange:x,sortField:p,onSortChange:d,selectedCategory:B,onCategoryChange:V,totalResults:g,totalTracks:D=16,isDarkMode:I})=>{const k=[{id:"all",label:"All Tracks"},{id:"rock",label:"Rock & Riffs"},{id:"remix",label:"Remixes"},{id:"acoustic",label:"Acoustic / Live"},{id:"duet",label:"Duets"},{id:"alt",label:"Alt / Concept"}],q=D.toString().padStart(2,"0"),z=[{id:"playlist",label:`Playlist Order (#01 - #${q})`},{id:"newest",label:`Reverse Order (#${q} - #01)`},{id:"duration-desc",label:"Duration (Longest First)"},{id:"duration-asc",label:"Duration (Shortest First)"},{id:"title-asc",label:"Title (A → Z)"},{id:"title-desc",label:"Title (Z → A)"}],_=r.trim()!==""||B!=="all"||p!=="playlist";return i.jsxs("div",{id:"sorting-filter-panel",className:`rounded-2xl border p-4 sm:p-5 mb-6 backdrop-blur-md transition-all ${I?"bg-white/5 border-white/10 shadow-xl shadow-black/40":"bg-white/90 border-neutral-200 shadow-sm"}`,children:[i.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-3.5",children:[i.jsxs("div",{className:"relative flex-1",children:[i.jsx(Im,{className:`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${I?"text-white/40":"text-neutral-400"}`}),i.jsx("input",{id:"track-search-input",type:"text",placeholder:"Search tracks, lyrics, or styles...",value:r,onChange:F=>x(F.target.value),className:`w-full pl-9 pr-9 py-2 rounded-xl text-xs sm:text-sm border focus:outline-hidden transition-all ${I?"bg-black/50 border-white/10 text-white placeholder-white/40 focus:border-cyan-400/80 focus:ring-1 focus:ring-cyan-400/40":"bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600/30"}`}),r&&i.jsx("button",{onClick:()=>x(""),className:`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md ${I?"text-white/40 hover:text-white":"text-neutral-500 hover:text-neutral-900"}`,title:"Clear search",children:i.jsx(un,{className:"w-3.5 h-3.5"})})]}),i.jsxs("div",{className:`flex items-center px-3 py-1.5 rounded-full border transition-all ${I?"bg-white/5 border-white/10 text-white":"bg-neutral-100 border-neutral-300 text-neutral-800"}`,children:[i.jsx("span",{className:`text-[10px] sm:text-xs font-bold mr-2 uppercase tracking-wider ${I?"text-white/50":"text-neutral-500"}`,children:"SORT BY:"}),i.jsx("select",{id:"track-sort-select",value:p,onChange:F=>d(F.target.value),className:`bg-transparent text-xs outline-hidden cursor-pointer font-bold uppercase tracking-wider ${I?"text-cyan-400":"text-cyan-700"}`,children:z.map(F=>i.jsx("option",{value:F.id,className:I?"bg-[#0a0a0a] text-white":"bg-white text-neutral-900",children:F.label},F.id))})]})]}),i.jsxs("div",{className:`mt-4 pt-3.5 border-t flex flex-wrap items-center justify-between gap-2.5 ${I?"border-white/10":"border-neutral-200"}`,children:[i.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar",children:k.map(F=>{const ee=B===F.id;return i.jsx("button",{id:`filter-pill-${F.id}`,onClick:()=>V(F.id),className:`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${ee?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":I?"bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-white/20":"bg-neutral-100 border border-neutral-300 text-neutral-700 hover:text-black hover:border-neutral-400"}`,children:F.label},F.id)})}),i.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[i.jsxs("span",{className:I?"text-cyan-400 font-bold":"text-cyan-700 font-bold",children:[g," ",g===1?"TRACK":"TRACKS"]}),_&&i.jsx("button",{id:"reset-filters-btn",onClick:()=>{x(""),V("all"),d("playlist")},className:`underline text-[11px] uppercase tracking-wider ml-2 transition-colors ${I?"text-white/50 hover:text-white":"text-neutral-500 hover:text-black"}`,children:"Reset"})]})]})]})};async function mu(r){const x=r.videoUrl||`https://cdn1.suno.ai/${r.id}.mp4`,p=r.sunoUrl||`https://suno.com/song/${r.id}`,d=(r.title||"suno-track").replace(/[<>:"/\\|?*\x00-\x1F]/g,"").trim()||"suno-track";try{const B=await fetch(encodeURI(x));if(!B.ok)return B.status===401||B.status===403?{status:"needs_suno_auth",sunoUrl:p,mp4Url:x}:{status:"error",sunoUrl:p,mp4Url:x};const V=await B.blob(),g=window.URL.createObjectURL(V),D=document.createElement("a");return D.href=g,D.download=`${d}.mp4`,document.body.appendChild(D),D.style.display="none",D.click(),D.remove(),setTimeout(()=>{window.URL.revokeObjectURL(g)},1e3),{status:"downloaded",sunoUrl:p,mp4Url:x}}catch{return{status:"needs_suno_auth",sunoUrl:p,mp4Url:x}}}const Qg=({currentTrack:r,playlist:x,onTrackChange:p,onOpenShare:d,onOpenLyrics:B,isDarkMode:V,isPlaying:g,setIsPlaying:D,allPlaylists:I,onSwitchPlaylist:k,currentPlaylistType:q="youtube",disableInternalPlayback:z=!1,externalCurrentTime:_,externalDuration:F,onSeekTo:ee,onVolumeChange:te,externalVolume:Oe,externalIsMuted:qe})=>{const[Ue,se]=N.useState(0),[Fe,Z]=N.useState(0),[xe,$]=N.useState(80),[pe,Te]=N.useState(!1),[Qe,Ze]=N.useState(!1),[oe,tt]=N.useState(!1),[ze,Ve]=N.useState(!1),[f,M]=N.useState("embed"),[U,ue]=N.useState(!1),[fe,h]=N.useState(null),[T,O]=N.useState(!1),[L,J]=N.useState("current"),ae=N.useMemo(()=>L==="youtube"&&(I!=null&&I.youtube)?I.youtube:L==="suno"&&(I!=null&&I.suno)?I.suno:L==="suno-unedited"&&(I!=null&&I.sunoUnedited)?I.sunoUnedited:x,[L,I,x]),[K,de]=N.useState(!1),C=N.useRef(null),ke=N.useRef(null),dt=N.useRef(null),ct=N.useRef(null),ce=N.useRef(null),Ne=N.useRef(!1),Se=N.useRef(null),Rt="youtube-player-container",bt=N.useRef(0),Pt=N.useRef(0),A=N.useRef(oe);A.current=oe;const X=N.useRef(Qe);X.current=Qe;const ie=N.useRef(D);ie.current=D;const It=N.useRef(g);It.current=g;const la=N.useRef(xe);la.current=xe;const gt=N.useRef(pe);gt.current=pe;const En=N.useRef(p);En.current=p;const Bn=N.useRef(x);Bn.current=x,N.useEffect(()=>{Oe!==void 0&&($(Oe),la.current=Oe)},[Oe]),N.useEffect(()=>{qe!==void 0&&(Te(qe),gt.current=qe)},[qe]);const De=!!(r!=null&&r.audioUrl||r!=null&&r.isSuno),dn=H=>{if(isNaN(H)||H<0)return"0:00";const R=Math.floor(H/60),be=Math.floor(H%60);return`${R}:${be<10?"0":""}${be}`},vi=N.useCallback(()=>{const H=Bn.current;if(!r||H.length===0)return;if(X.current){const He=Math.floor(Math.random()*H.length);En.current(H[He]);return}const be=(H.findIndex(He=>He.id===r.id)+1)%H.length;En.current(H[be])},[r==null?void 0:r.id]),Cn=N.useRef(vi);Cn.current=vi,N.useCallback(()=>{const H=Bn.current;if(!r||H.length===0)return;if(!De&&bt.current>4&&C.current&&typeof C.current.seekTo=="function")try{C.current.seekTo(0,!0),bt.current=0,se(0);return}catch{}const be=(H.findIndex(He=>He.id===r.id)-1+H.length)%H.length;En.current(H[be])},[r==null?void 0:r.id,De]),N.useEffect(()=>{if(h(null),!!r&&(z||De)){if(C.current){try{typeof C.current.pauseVideo=="function"&&C.current.pauseVideo(),typeof C.current.destroy=="function"&&C.current.destroy()}catch{}C.current=null,Ne.current=!1}De&&!z&&(se(0),bt.current=0,Z(r.durationSeconds||180))}},[r==null?void 0:r.id,De,z]),N.useEffect(()=>{var H;if(!window.YT&&!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){const be=document.createElement("script");be.src="https://www.youtube.com/iframe_api";const He=document.getElementsByTagName("script")[0];(H=He==null?void 0:He.parentNode)==null||H.insertBefore(be,He)}},[]),N.useEffect(()=>{if(!r||De||z)return;if(C.current&&Ne.current){if(typeof C.current.loadVideoById=="function")try{It.current?C.current.loadVideoById(r.id):typeof C.current.cueVideoById=="function"?C.current.cueVideoById(r.id):C.current.loadVideoById(r.id)}catch(He){console.warn("Error loading video by ID:",He)}return}Se.current=r.id,ct.current&&(clearTimeout(ct.current),ct.current=null);let H=0;const R=50,be=()=>{const He=ce.current||document.getElementById(Rt);if(!He){H++<R&&(ct.current=setTimeout(be,100));return}if(!window.YT||!window.YT.Player){H++<R&&(ct.current=setTimeout(be,100));return}if(!C.current)try{He.innerHTML="";const ea=document.createElement("div");ea.style.width="100%",ea.style.height="100%",He.appendChild(ea);const ua=typeof window<"u"&&window.location.origin&&window.location.origin!=="null"?window.location.origin:void 0;C.current=new window.YT.Player(ea,{height:"100%",width:"100%",videoId:r.id,playerVars:{autoplay:g?1:0,controls:1,modestbranding:1,rel:0,enablejsapi:1,...ua?{origin:ua}:{}},events:{onReady:lt=>{var Bt,Ao,ta;if(Ne.current=!0,typeof((Bt=lt.target)==null?void 0:Bt.setVolume)=="function")try{lt.target.setVolume(xe)}catch{}if(Se.current&&Se.current!==r.id){const $e=Se.current;if(Se.current=null,typeof((Ao=lt.target)==null?void 0:Ao.loadVideoById)=="function")try{lt.target.loadVideoById($e),setTimeout(()=>{ie.current(!0)},0)}catch{}}else if(It.current&&typeof((ta=lt.target)==null?void 0:ta.playVideo)=="function")try{lt.target.playVideo()}catch{}},onStateChange:lt=>{if(lt.data===1){if(setTimeout(()=>{ie.current(!0)},0),C.current&&typeof C.current.getDuration=="function")try{const Bt=C.current.getDuration();Bt&&Bt>0&&(Pt.current=Bt,Z(Bt))}catch{}}else if(lt.data===2)setTimeout(()=>{ie.current(!1)},0);else if(lt.data===0)if(A.current){if(C.current&&typeof C.current.seekTo=="function")try{C.current.seekTo(0)}catch{}if(C.current&&typeof C.current.playVideo=="function")try{C.current.playVideo()}catch{}}else setTimeout(()=>{Cn.current()},0)},onError:lt=>{console.warn("YouTube Player event notice:",lt)}}})}catch(ea){console.warn("Error instantiating YT.Player:",ea)}};return be(),()=>{ct.current&&(clearTimeout(ct.current),ct.current=null)}},[r==null?void 0:r.id,De,z]),N.useEffect(()=>{if(z){if(C.current&&typeof C.current.pauseVideo=="function")try{C.current.pauseVideo()}catch{}return}if(!De&&!(!Ne.current||!C.current))try{const H=typeof C.current.getPlayerState=="function"?C.current.getPlayerState():-1;g&&H!==1&&typeof C.current.playVideo=="function"?C.current.playVideo():!g&&H===1&&typeof C.current.pauseVideo=="function"&&C.current.pauseVideo()}catch(H){console.warn("Error syncing playback state:",H)}},[g,De,z]),N.useEffect(()=>{if(z||!g||De){clearInterval(dt.current);return}return dt.current=setInterval(()=>{if(C.current&&typeof C.current.getCurrentTime=="function")try{const H=C.current.getCurrentTime();if(H!==void 0&&!isNaN(H)&&(bt.current=H,se(H)),typeof C.current.getDuration=="function"){const R=C.current.getDuration();R&&R>0&&(Pt.current=R,Z(R))}}catch{}},500),()=>clearInterval(dt.current)},[g,De,r==null?void 0:r.id,z]),N.useEffect(()=>()=>{if(clearInterval(dt.current),C.current&&typeof C.current.destroy=="function")try{C.current.destroy()}catch{}C.current=null,Ne.current=!1},[]);const xo=N.useCallback(()=>{if(x.length===0)return;if(!r){p(x[0]);return}const H=x.findIndex(be=>be.id===r.id),R=H===-1||H>=x.length-1?0:H+1;p(x[R])},[r,x,p]),ko=N.useCallback(()=>{if(x.length===0)return;if(!r){p(x[x.length-1]);return}const H=x.findIndex(be=>be.id===r.id),R=H<=0?x.length-1:H-1;p(x[R])},[r,x,p]),fa=N.useCallback(()=>{if(!r&&x.length>0){p(x[0]);return}if(z||De){D(!g);return}if(!C.current||!Ne.current){D(!g);return}try{g?(typeof C.current.pauseVideo=="function"&&C.current.pauseVideo(),D(!1)):(typeof C.current.playVideo=="function"&&C.current.playVideo(),D(!0))}catch(H){console.warn("Error toggling playback:",H),D(!g)}},[r,x,De,g,D,p,z]),wt=H=>{const R=parseFloat(H.target.value);if(bt.current=R,se(R),z){ee==null||ee(R);return}if(De){ze&&f==="video"&&ke.current&&(ke.current.currentTime=R);return}if(C.current&&typeof C.current.seekTo=="function")try{C.current.seekTo(R,!0)}catch(be){console.warn("Error seeking:",be)}},sa=H=>{const R=parseInt(H.target.value,10);$(R);const be=R===0?!0:pe;if(R===0&&!pe?Te(!0):R>0&&pe&&Te(!1),te==null||te(R,be),!z){if(De){ze&&f==="video"&&ke.current&&(ke.current.volume=be?0:R/100);return}if(C.current&&typeof C.current.setVolume=="function")try{C.current.setVolume(R),R===0?typeof C.current.mute=="function"&&C.current.mute():pe&&typeof C.current.unMute=="function"&&C.current.unMute()}catch(He){console.warn("Error setting volume:",He)}}},vt=()=>{const H=!pe;if(Te(H),te==null||te(xe,H),!z){if(De){ze&&f==="video"&&ke.current&&(ke.current.muted=H);return}if(C.current)try{H?typeof C.current.mute=="function"&&C.current.mute():(typeof C.current.unMute=="function"&&C.current.unMute(),typeof C.current.setVolume=="function"&&C.current.setVolume(xe||50))}catch(R){console.warn("Error toggling mute:",R)}}},xi=N.useRef(fa);xi.current=fa;const ki=N.useRef(xo);ki.current=xo;const Ii=N.useRef(ko);if(Ii.current=ko,N.useEffect(()=>{const H=R=>{if(R.altKey||R.ctrlKey||R.metaKey)return;const be=R.target;if(be){const He=be.tagName?be.tagName.toUpperCase():"",ea=be.isContentEditable,ua=He==="INPUT",lt=ua?be.type.toLowerCase():"";if(He==="TEXTAREA"||He==="SELECT"||ea||ua&&!["range","button","checkbox","radio"].includes(lt)||ua&&lt==="range"&&(R.key==="ArrowLeft"||R.key==="ArrowRight"||R.key==="ArrowUp"||R.key==="ArrowDown"||R.code==="ArrowLeft"||R.code==="ArrowRight"||R.code==="ArrowUp"||R.code==="ArrowDown"))return}if(R.key===" "||R.code==="Space"||R.key==="Spacebar"){R.preventDefault(),xi.current();return}if(R.key==="ArrowLeft"||R.code==="ArrowLeft"||R.key==="Left"||R.key==="ArrowUp"||R.code==="ArrowUp"||R.key==="Up"){R.preventDefault(),Ii.current();return}if(R.key==="ArrowRight"||R.code==="ArrowRight"||R.key==="Right"||R.key==="ArrowDown"||R.code==="ArrowDown"||R.key==="Down"){R.preventDefault(),ki.current();return}};return window.addEventListener("keydown",H),()=>{window.removeEventListener("keydown",H)}},[]),!r)return null;const Va=z&&_!==void 0?_:Ue,ya=z&&F&&F>0?F:Fe||r.durationSeconds||180,Un=ya>0?Math.min(100,Math.max(0,Va/ya*100)):0,ra=r.embedUrl||`https://suno.com/embed/${r.id}`,cn=`${ra}${g?(ra.includes("?")?"&":"?")+"autoplay=1":""}`,Da=r.videoUrl||`https://cdn1.suno.ai/${r.id}.mp4`,ql=r.sunoUrl||`https://suno.com/song/${r.id}`,Io=async()=>{if(!De||U)return;ue(!0),h(null);const H=await mu({id:r.id,title:r.title,videoUrl:Da,sunoUrl:ql});ue(!1),H.status!=="downloaded"&&h(H.sunoUrl)},jo=z?null:i.jsxs("div",{className:"w-full h-full relative bg-black flex items-center justify-center overflow-hidden rounded-2xl",children:[De&&ze?f==="embed"?i.jsx("iframe",{src:encodeURI(cn),title:`Suno Embed - ${r.title}`,className:"w-full h-full border-0 bg-neutral-950",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`modal-suno-embed-${r.id}-${g?"play":"idle"}`):i.jsx("video",{ref:ke,src:encodeURI(Da),controls:!0,playsInline:!0,muted:pe,poster:r.thumbnail,className:"w-full h-full object-contain bg-black",onTimeUpdate:H=>{const R=H.currentTarget.currentTime;isNaN(R)||(bt.current=R,se(R))},onLoadedMetadata:H=>{const R=H.currentTarget.duration;R&&!isNaN(R)&&R>0&&(Pt.current=R,Z(R)),g&&H.currentTarget.play().catch(()=>{})},onEnded:()=>{A.current?ke.current&&(ke.current.currentTime=0,ke.current.play().catch(()=>{})):setTimeout(()=>{Cn.current()},0)}},`modal-suno-video-${r.id}`):null,i.jsx("div",{ref:ce,id:Rt,className:`w-full h-full min-h-[220px] ${De?"hidden":""}`})]});return i.jsxs(i.Fragment,{children:[!z&&i.jsx("div",{className:`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md transition-all duration-300 ${ze?"opacity-100 pointer-events-auto visible":"opacity-0 pointer-events-none invisible"}`,onClick:()=>Ve(!1),children:i.jsxs("div",{className:`relative w-full ${De?"max-w-sm sm:max-w-[400px] aspect-[9/16] max-h-[90vh]":"max-w-3xl aspect-video"} bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col transition-all duration-300`,onClick:H=>H.stopPropagation(),children:[i.jsxs("div",{className:"p-3 bg-neutral-950/90 border-b border-white/10 flex items-center justify-between gap-2 text-xs",children:[i.jsx("span",{className:"font-bold text-white truncate flex-1",children:r.title}),De&&i.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[i.jsxs("div",{className:"flex items-center p-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold",children:[i.jsxs("button",{type:"button",onClick:()=>M("embed"),className:`px-2 py-1 rounded-md flex items-center gap-1 ${f==="embed"?"bg-cyan-500 text-black":"text-white/70 hover:text-white"}`,children:[i.jsx(Ol,{className:"w-3 h-3"}),i.jsx("span",{children:"Embed"})]}),i.jsxs("button",{type:"button",onClick:()=>M("video"),className:`px-2 py-1 rounded-md flex items-center gap-1 ${f==="video"?"bg-cyan-500 text-black":"text-white/70 hover:text-white"}`,children:[i.jsx(hu,{className:"w-3 h-3"}),i.jsx("span",{children:"Video"})]})]}),i.jsxs("button",{type:"button",onClick:Io,disabled:U,className:"px-2 py-1 rounded-md bg-white/10 hover:bg-cyan-500 hover:text-black text-cyan-300 font-bold flex items-center gap-1 disabled:opacity-60",title:"Download MP4",children:[U?i.jsx(Dl,{className:"w-3 h-3 animate-spin"}):i.jsx(Vl,{className:"w-3 h-3"}),i.jsx("span",{children:"MP4"})]})]}),i.jsx("button",{onClick:()=>Ve(!1),className:"px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white/80 hover:text-white text-xs font-semibold transition-colors shrink-0",children:"Close"})]}),i.jsx("div",{className:"flex-1 w-full h-full relative",children:jo})]})}),i.jsxs("div",{id:"persistent-audio-player",className:`fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl shadow-2xl transition-all duration-300 ${V?"bg-black/95 border-white/10 text-white":"bg-white/95 border-neutral-200 text-neutral-900"}`,children:[fe&&De&&i.jsxs("div",{className:"border-b border-cyan-500/30 bg-neutral-950/95 px-4 py-2 text-xs text-white flex flex-wrap items-center justify-between gap-2",children:[i.jsx("span",{className:"text-white/80",children:"Suno protects direct MP4 CDN downloads unless signed in on Suno."}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsxs("a",{href:fe,target:"_blank",rel:"noopener noreferrer",className:"px-2.5 py-1 rounded-md bg-cyan-500 text-black font-bold inline-flex items-center gap-1 hover:bg-cyan-400",children:[i.jsx("span",{children:"Open on Suno to Download MP4"}),i.jsx(Re,{className:"w-3 h-3"})]}),i.jsx("button",{type:"button",onClick:()=>h(null),className:"text-white/60 hover:text-white px-2 py-1",children:"Dismiss"})]})]}),!z&&De&&!ze&&g&&i.jsx("div",{className:"border-b border-white/10 bg-neutral-950",children:i.jsx("div",{className:"max-w-7xl mx-auto px-2 sm:px-6 pt-2 pb-1",children:i.jsx("div",{className:"w-full h-[108px] rounded-xl overflow-hidden border border-white/10 bg-black",children:i.jsx("iframe",{src:encodeURI(cn),title:`Suno Player - ${r.title}`,className:"w-full h-full border-0",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`mobile-suno-embed-${r.id}-play`)})})}),i.jsxs("div",{className:"relative w-full h-1.5 group cursor-pointer bg-white/10",children:[i.jsx("div",{className:"h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all pointer-events-none relative",style:{width:`${Un}%`},children:i.jsx("div",{className:"absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-lg shadow-cyan-500/50 scale-0 group-hover:scale-100 transition-transform"})}),i.jsx("input",{id:"audio-progress-bar",type:"range",min:"0",max:ya,step:"0.1",value:Va,onChange:wt,className:"absolute inset-0 w-full h-full opacity-0 cursor-pointer","aria-label":"Seek track"})]}),i.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-8 py-3",children:i.jsxs("div",{className:"flex items-center justify-between gap-4 sm:gap-8",children:[i.jsxs("div",{className:"flex items-center gap-3.5 min-w-0 max-w-[40%] sm:max-w-[28%]",children:[i.jsxs("div",{className:"relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden shrink-0 border border-white/10 shadow-md bg-black",children:[i.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),g&&i.jsx("div",{className:"absolute inset-0 bg-black/50 flex items-center justify-center",children:i.jsxs("div",{className:"flex items-end gap-0.5 h-3",children:[i.jsx("span",{className:"w-0.5 bg-cyan-400 animate-eq-1"}),i.jsx("span",{className:"w-0.5 bg-cyan-300 animate-eq-2"}),i.jsx("span",{className:"w-0.5 bg-purple-400 animate-eq-3"})]})})]}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h4",{className:"text-xs sm:text-sm font-bold truncate leading-tight hover:text-cyan-400 transition-colors",children:r.title}),i.jsxs("p",{className:`text-[11px] sm:text-xs truncate ${V?"text-white/50":"text-neutral-500"}`,children:[r.artist," • ",i.jsxs("span",{className:"font-mono text-cyan-400",children:["#",r.index.toString().padStart(2,"0")]})]})]})]}),i.jsxs("div",{className:"flex flex-col items-center justify-center gap-1.5 flex-1 max-w-md",children:[i.jsxs("div",{className:"flex items-center gap-4 sm:gap-6",children:[i.jsx("button",{id:"player-shuffle-btn",onClick:()=>Ze(!Qe),className:`p-1.5 rounded-full transition-colors hidden sm:block ${Qe?"text-cyan-400 font-bold":V?"text-white/40 hover:text-white":"text-neutral-400 hover:text-black"}`,title:Qe?"Shuffle Active":"Enable Shuffle","aria-label":"Shuffle",children:i.jsx(_l,{className:"w-4 h-4"})}),i.jsx("button",{id:"player-prev-btn",onClick:ko,className:`p-1.5 rounded-full transition-colors opacity-70 hover:opacity-100 ${V?"text-white hover:text-cyan-400":"text-neutral-700 hover:text-black"}`,title:"Previous Track (←)","aria-label":"Previous Track",children:i.jsx(Eg,{className:"w-5 h-5 fill-current"})}),i.jsx("button",{id:"player-play-pause-btn",onClick:fa,className:"w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-black hover:bg-cyan-300 flex items-center justify-center font-bold text-xl shadow-xl hover:scale-105 active:scale-95 transition-all",title:g?"Pause (Space)":"Play (Space)","aria-label":g?"Pause":"Play",children:g?i.jsx(Mn,{className:"w-5 h-5 fill-current"}):i.jsx(ia,{className:"w-5 h-5 fill-current translate-x-0.5"})}),i.jsx("button",{id:"player-next-btn",onClick:xo,className:`p-1.5 rounded-full transition-colors opacity-70 hover:opacity-100 ${V?"text-white hover:text-cyan-400":"text-neutral-700 hover:text-black"}`,title:"Next Track (→)","aria-label":"Next Track",children:i.jsx(Cg,{className:"w-5 h-5 fill-current"})}),i.jsx("button",{id:"player-repeat-btn",onClick:()=>tt(!oe),className:`p-1.5 rounded-full transition-colors hidden sm:block ${oe?"text-cyan-400 font-bold":V?"text-white/40 hover:text-white":"text-neutral-400 hover:text-black"}`,title:oe?"Repeat Active":"Enable Repeat","aria-label":"Repeat",children:i.jsx(jg,{className:"w-4 h-4"})})]}),i.jsxs("div",{className:"flex items-center gap-2 text-[10px] sm:text-xs font-mono font-bold",children:[i.jsx("span",{className:"text-cyan-400",children:dn(Va)}),i.jsx("span",{className:"text-white/30",children:"/"}),i.jsx("span",{className:V?"text-white/40":"text-neutral-400",children:dn(ya)}),i.jsxs("span",{className:"hidden lg:inline-flex items-center gap-1 text-[10px] text-white/40 font-normal ml-2",children:[i.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"Space"}),i.jsx("span",{children:"Play"}),i.jsx("span",{className:"text-white/20",children:"•"}),i.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"←"}),i.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"→"}),i.jsx("span",{children:"Tracks"})]})]})]}),i.jsxs("div",{className:"flex items-center gap-2 sm:gap-4",children:[i.jsxs("div",{className:"hidden md:flex items-center gap-2.5 w-36 lg:w-48",children:[i.jsx("span",{className:`text-[10px] font-bold tracking-wider ${V?"text-white/40":"text-neutral-400"}`,children:"VOL"}),i.jsx("button",{onClick:vt,className:`p-1 rounded-md transition-colors ${V?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,"aria-label":pe?"Unmute":"Mute",children:pe||xe===0?i.jsx(qg,{className:"w-3.5 h-3.5 text-cyan-400"}):i.jsx(Hg,{className:"w-3.5 h-3.5"})}),i.jsx("div",{className:"flex-1 flex items-center",children:i.jsx("input",{id:"player-volume-slider",type:"range",min:"0",max:"100",value:pe?0:xe,onChange:sa,className:"w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-cyan-400","aria-label":"Volume slider"})})]}),i.jsxs("button",{id:"player-queue-modal-btn",onClick:()=>O(!T),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${T?"bg-cyan-500 border-cyan-400 text-black font-bold shadow-lg shadow-cyan-500/25":V?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"Playlist Queue & Up Next","aria-label":"Toggle Playlist Queue",children:[i.jsx(gm,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden sm:inline text-[11px] uppercase tracking-wider",children:"Queue"}),i.jsx("span",{className:"text-[10px] px-1.5 py-0.2 rounded-full bg-cyan-400/20 text-cyan-300 font-mono",children:ae.length})]}),!z&&i.jsxs("button",{id:"player-video-modal-btn",onClick:()=>Ve(!ze),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${ze?"bg-cyan-500 border-cyan-400 text-black font-bold":V?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"Open Video View","aria-label":"Toggle Video Mode",children:[i.jsx(Hl,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"Video"})]}),B&&i.jsxs("button",{id:"player-lyrics-btn",onClick:()=>B(r),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${V?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"View Full Lyrics","aria-label":"View Full Song Lyrics",children:[i.jsx(rn,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"Lyrics"})]}),De&&i.jsxs("button",{id:"player-download-mp4-btn",type:"button",onClick:Io,disabled:U,className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all disabled:opacity-60 ${V?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-black hover:bg-neutral-200"}`,title:"Download Suno MP4","aria-label":"Download MP4",children:[U?i.jsx(Dl,{className:"w-3.5 h-3.5 text-cyan-400 animate-spin"}):i.jsx(Vl,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"MP4"})]}),i.jsxs("button",{id:"player-share-current-btn",onClick:()=>d(r),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${V?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-black hover:bg-neutral-200"}`,title:"Share Song","aria-label":"Share current song",children:[i.jsx(Ht,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"hidden sm:inline text-[11px] uppercase tracking-wider",children:"Share"})]})]})]})})]}),T&&i.jsxs("div",{id:"player-queue-drawer",className:`fixed bottom-24 sm:bottom-28 right-2 sm:right-6 w-[calc(100vw-16px)] sm:w-96 md:w-[420px] max-h-[70vh] z-50 rounded-2xl border shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden transition-all ${V?"bg-neutral-950/95 border-white/15 text-white shadow-cyan-950/40":"bg-white/95 border-neutral-200 text-neutral-900 shadow-xl"}`,children:[i.jsxs("div",{className:"p-3.5 sm:p-4 border-b border-white/10 flex items-center justify-between",children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(gm,{className:"w-4 h-4 text-cyan-400"}),i.jsx("h3",{className:"font-bold text-sm tracking-wide",children:"Playlist Queue"}),i.jsxs("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold",children:[ae.length," Songs"]})]}),i.jsx("button",{onClick:()=>O(!1),className:`p-1.5 rounded-full hover:bg-white/10 transition-colors ${V?"text-white/60 hover:text-white":"text-neutral-500 hover:text-neutral-900"}`,"aria-label":"Close Queue",children:i.jsx(un,{className:"w-4 h-4"})})]}),i.jsxs("div",{className:"p-2 border-b border-white/10 flex flex-wrap items-center gap-1.5 bg-black/20 text-xs",children:[i.jsxs("button",{onClick:()=>J("current"),className:`flex-1 min-w-[80px] py-1.5 px-2 rounded-lg font-semibold text-center transition-all ${L==="current"?"bg-cyan-500 text-black font-bold shadow-sm":V?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:["Current (",x.length,")"]}),(I==null?void 0:I.youtube)&&i.jsxs("button",{onClick:()=>{J("youtube"),k&&k("youtube")},className:`flex-1 min-w-[85px] py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${L==="youtube"?"bg-cyan-500 text-black font-bold shadow-sm":V?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[i.jsx(vo,{className:"w-3 h-3 text-red-500"}),i.jsxs("span",{children:["YT (",I.youtube.length,")"]})]}),(I==null?void 0:I.suno)&&i.jsxs("button",{onClick:()=>{J("suno"),k&&k("suno")},className:`flex-1 min-w-[85px] py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${L==="suno"?"bg-cyan-500 text-black font-bold shadow-sm":V?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[i.jsx(za,{className:"w-3 h-3 text-cyan-400"}),i.jsxs("span",{children:["Hits (",I.suno.length,")"]})]}),(I==null?void 0:I.sunoUnedited)&&i.jsxs("button",{onClick:()=>{J("suno-unedited"),k&&k("suno-unedited")},className:`flex-1 min-w-[95px] py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${L==="suno-unedited"?"bg-cyan-500 text-black font-bold shadow-sm":V?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[i.jsx(wi,{className:"w-3 h-3 text-cyan-400"}),i.jsxs("span",{children:["Unedited (",I.sunoUnedited.length,")"]})]})]}),i.jsx("div",{className:"flex-1 overflow-y-auto p-2 space-y-1 max-h-[50vh] divide-y divide-white/5",children:ae.map((H,R)=>{const be=(r==null?void 0:r.id)===H.id;return i.jsxs("div",{onClick:()=>{p(H),D(!0)},className:`p-2 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-all ${be?V?"bg-cyan-500/20 border border-cyan-400/40 text-white shadow-sm":"bg-cyan-50 border border-cyan-300 text-cyan-950 font-medium":V?"hover:bg-white/5 text-white/80 hover:text-white":"hover:bg-neutral-100 text-neutral-800"}`,children:[i.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[i.jsx("span",{className:"font-mono text-[10px] opacity-40 w-4 text-center shrink-0",children:be?i.jsx("span",{className:"text-cyan-400 font-bold",children:"▶"}):(H.index||R+1).toString().padStart(2,"0")}),i.jsx("div",{className:"w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-neutral-900",children:i.jsx("img",{src:H.thumbnail,alt:H.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"})}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("p",{className:"text-xs font-bold truncate leading-tight",children:H.title}),i.jsx("p",{className:`text-[10px] truncate ${V?"text-white/50":"text-neutral-500"}`,children:H.artist})]})]}),i.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[be&&g&&i.jsxs("div",{className:"flex items-end gap-0.5 h-2.5",children:[i.jsx("span",{className:"w-0.5 bg-cyan-400 animate-eq-1"}),i.jsx("span",{className:"w-0.5 bg-cyan-300 animate-eq-2"}),i.jsx("span",{className:"w-0.5 bg-purple-400 animate-eq-3"})]}),i.jsx("span",{className:"font-mono text-[10px] opacity-60",children:H.duration})]})]},`${H.id}-${R}`)})})]})]})},Zg=({track:r,isOpen:x,onClose:p,isDarkMode:d})=>{const[B,V]=N.useState(!1);if(!x||!r)return null;const g=typeof window<"u"?window.location.href:"",D=r.youtubeUrl||g,I=`Check out "${r.title}" by DomInNATEly! 🎸🔥`,k=async()=>{try{navigator.clipboard&&(await navigator.clipboard.writeText(D),V(!0),setTimeout(()=>V(!1),2500))}catch{const te=document.createElement("textarea");te.value=D,document.body.appendChild(te),te.select(),document.execCommand("copy"),document.body.removeChild(te),V(!0),setTimeout(()=>V(!1),2500)}},q=async()=>{if(navigator.share)try{await navigator.share({title:`${r.title} - DomInNATEly`,text:I,url:D})}catch{}},z=encodeURIComponent(D),_=encodeURIComponent(`${I} ${D}`),F=encodeURIComponent(`${r.title} - DomInNATEly`),ee=[{name:"X (Twitter)",url:`https://twitter.com/intent/tweet?text=${_}`,color:"bg-black text-white hover:bg-neutral-800 border-neutral-700",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})})},{name:"Facebook",url:`https://www.facebook.com/sharer/sharer.php?u=${z}`,color:"bg-[#1877F2] text-white hover:bg-[#166fe5] border-transparent",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"})})},{name:"WhatsApp",url:`https://api.whatsapp.com/send?text=${_}`,color:"bg-[#25D366] text-white hover:bg-[#20ba59] border-transparent",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"})})},{name:"Reddit",url:`https://reddit.com/submit?url=${z}&title=${F}`,color:"bg-[#FF4500] text-white hover:bg-[#e03d00] border-transparent",icon:i.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:i.jsx("path",{d:"M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.56 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.688-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"})})},{name:"Telegram",url:`https://t.me/share/url?url=${z}&text=${_}`,color:"bg-[#229ED9] text-white hover:bg-[#1f8ec4] border-transparent",icon:i.jsx(Sg,{className:"w-4 h-4 fill-current"})}];return i.jsx("div",{id:"share-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity",onClick:p,children:i.jsxs("div",{id:"share-modal-container",className:`w-full max-w-md rounded-2xl border shadow-2xl p-6 relative transition-all ${d?"bg-[#0a0a0a] border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:te=>te.stopPropagation(),children:[i.jsx("button",{id:"close-share-modal",onClick:p,className:`absolute top-4 right-4 p-1.5 rounded-full transition-colors ${d?"text-white/40 hover:text-white hover:bg-white/10":"text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"}`,"aria-label":"Close modal",children:i.jsx(un,{className:"w-5 h-5"})}),i.jsxs("div",{className:"flex items-start gap-3.5 mb-5",children:[i.jsx("div",{className:"relative w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-black shadow-md",children:i.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"})}),i.jsxs("div",{className:"min-w-0 flex-1 pr-6",children:[i.jsxs("div",{className:"flex items-center gap-1.5 text-xs text-cyan-400 font-bold uppercase tracking-wider mb-0.5",children:[i.jsx(Ht,{className:"w-3.5 h-3.5"}),"Share Track"]}),i.jsx("h3",{className:"font-bold text-base leading-snug truncate",children:r.title}),i.jsxs("p",{className:`text-xs ${d?"text-white/50":"text-neutral-500"}`,children:["by ",i.jsx("span",{className:"font-medium text-cyan-400",children:r.artist})," • ",r.duration]})]})]}),i.jsxs("div",{className:"mb-5",children:[i.jsx("label",{className:`block text-xs font-bold uppercase tracking-wider mb-1.5 ${d?"text-white/50":"text-neutral-600"}`,children:"Track Link"}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("input",{id:"share-link-input",type:"text",readOnly:!0,value:D,className:`flex-1 text-xs px-3 py-2.5 rounded-xl border font-mono truncate focus:outline-hidden ${d?"bg-black/60 border-white/10 text-cyan-300":"bg-neutral-50 border-neutral-300 text-neutral-800"}`}),i.jsx("button",{id:"copy-track-link-btn",onClick:k,className:`px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shrink-0 ${B?"bg-emerald-500 text-black":"bg-cyan-500 hover:bg-cyan-400 text-black shadow-md shadow-cyan-500/20"}`,children:B?i.jsxs(i.Fragment,{children:[i.jsx(pi,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Copied"})]}):i.jsxs(i.Fragment,{children:[i.jsx(bi,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Copy"})]})})]})]}),i.jsxs("div",{children:[i.jsx("label",{className:`block text-xs font-bold uppercase tracking-wider mb-2.5 ${d?"text-white/50":"text-neutral-600"}`,children:"Share on Social Networks"}),i.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2.5",children:[ee.map(te=>i.jsxs("a",{href:te.url,target:"_blank",rel:"noopener noreferrer",className:`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border shadow-xs transition-transform active:scale-95 ${te.color}`,children:[te.icon,i.jsx("span",{children:te.name})]},te.name)),i.jsxs("a",{href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#FF0000] text-white hover:bg-[#d90000] shadow-xs active:scale-95 transition-transform",children:[i.jsx(Rl,{className:"w-4 h-4 fill-current"}),i.jsx("span",{children:"YouTube"})]})]})]}),typeof navigator<"u"&&"share"in navigator&&i.jsx("div",{className:"mt-4 pt-4 border-t border-white/10",children:i.jsxs("button",{id:"native-device-share-btn",onClick:q,className:`w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border transition-all ${d?"bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-cyan-400":"bg-neutral-100 border-neutral-300 text-neutral-800 hover:bg-neutral-200"}`,children:[i.jsx(Ht,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"Open Device Share Sheet"})]})})]})})},fu=({lyrics:r,title:x,artist:p,isDarkMode:d,maxHeight:B="max-h-[360px]",compact:V=!1})=>{const[g,D]=N.useState(!1),I=()=>{r&&(navigator.clipboard.writeText(r),D(!0),setTimeout(()=>D(!1),2e3))};if(!r||r.trim()==="")return i.jsxs("div",{className:"py-10 text-center text-xs opacity-60 flex flex-col items-center justify-center gap-2",children:[i.jsx(rn,{className:"w-6 h-6 opacity-40 text-cyan-400"}),i.jsx("p",{children:"No written lyrics available for this track."})]});const k=r.split(`
`);return i.jsxs("div",{className:"w-full flex flex-col",children:[i.jsxs("div",{className:"flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10",children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(rn,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{className:"text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono",children:"Full Song Lyrics"})]}),i.jsx("button",{onClick:I,className:`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 transition-all ${g?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":d?"bg-white/5 hover:bg-white/10 text-white/80 border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-300"}`,title:"Copy lyrics to clipboard","aria-label":"Copy lyrics",children:g?i.jsxs(i.Fragment,{children:[i.jsx(pi,{className:"w-3 h-3 text-emerald-400"}),i.jsx("span",{children:"Copied!"})]}):i.jsxs(i.Fragment,{children:[i.jsx(bi,{className:"w-3 h-3 opacity-70"}),i.jsx("span",{children:"Copy"})]})})]}),i.jsx("div",{className:`overflow-y-auto pr-2 space-y-2 ${B} custom-scrollbar font-mono ${V?"text-[11px] leading-relaxed":"text-xs sm:text-sm leading-relaxed"}`,children:k.map((q,z)=>{const _=q.trim();if(!_)return i.jsx("div",{className:"h-2"},z);if(_.startsWith("**[")||_.startsWith("[")||_.endsWith("]**")||_.endsWith("]")){const ee=_.replace(/\*\*/g,"");return i.jsx("div",{className:"pt-2 pb-0.5 text-cyan-400 font-bold uppercase tracking-wider text-[11px] sm:text-xs",children:i.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 inline-block",children:ee})},z)}return i.jsx("p",{className:`${d?"text-white/80":"text-neutral-800"} hover:text-cyan-300 transition-colors select-text`,children:_},z)})})]})},$g=({track:r,isOpen:x,onClose:p,isPlaying:d,isCurrentTrack:B,onPlay:V,onOpenShare:g,isDarkMode:D})=>!x||!r?null:i.jsx("div",{id:"track-detail-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md",onClick:p,children:i.jsxs("div",{id:"track-detail-container",className:`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden transition-all relative ${D?"bg-[#0a0a0a] border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:I=>I.stopPropagation(),children:[i.jsx("button",{id:"close-track-detail-btn",onClick:p,className:"absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white border border-white/10 backdrop-blur-sm transition-colors","aria-label":"Close track details",children:i.jsx(un,{className:"w-5 h-5"})}),i.jsxs("div",{className:"relative aspect-video w-full bg-black",children:[i.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),i.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent"}),i.jsxs("div",{className:"absolute bottom-4 left-6 flex items-center gap-3",children:[i.jsx("button",{onClick:()=>V(r),className:"w-12 h-12 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black flex items-center justify-center shadow-xl shadow-cyan-950/60 font-bold transform active:scale-95 transition-transform",children:B&&d?i.jsx(Mn,{className:"w-5 h-5 fill-current"}):i.jsx(ia,{className:"w-5 h-5 fill-current translate-x-0.5"})}),i.jsxs("div",{children:[i.jsxs("span",{className:"text-xs uppercase font-mono font-bold text-cyan-400",children:["Track #",r.index.toString().padStart(2,"0")]}),i.jsx("h2",{className:"text-xl font-bold leading-tight drop-shadow-md text-white",children:r.title})]})]})]}),i.jsxs("div",{className:"p-6",children:[i.jsxs("div",{className:`flex items-center justify-between gap-4 pb-4 border-b ${D?"border-white/10":"border-neutral-200"}`,children:[i.jsxs("div",{children:[i.jsx("p",{className:"text-xs text-white/40",children:"Artist / Band"}),i.jsx("p",{className:"text-sm font-bold text-cyan-400",children:r.artist})]}),i.jsxs("div",{children:[i.jsx("p",{className:"text-xs text-white/40",children:"Duration"}),i.jsxs("p",{className:"text-sm font-mono font-semibold flex items-center gap-1 text-cyan-400",children:[i.jsx(wm,{className:"w-3.5 h-3.5"}),r.duration]})]}),i.jsxs("div",{children:[i.jsx("p",{className:"text-xs text-white/40",children:"Category"}),i.jsx("p",{className:"text-sm font-semibold capitalize text-white/90",children:r.category})]})]}),r.description&&i.jsxs("div",{className:"mt-4",children:[i.jsx("h4",{className:"text-xs uppercase font-semibold tracking-wider text-white/40 mb-1.5",children:"Track Background"}),i.jsx("p",{className:`text-sm leading-relaxed ${D?"text-white/70":"text-neutral-700"}`,children:r.description})]}),i.jsx("div",{className:`mt-4 p-4 rounded-2xl border ${D?"bg-white/5 border-white/10":"bg-neutral-50 border-neutral-200"}`,children:i.jsx(fu,{lyrics:du(r),title:r.title,artist:r.artist,isDarkMode:D,maxHeight:"max-h-[280px]"})}),i.jsxs("div",{className:"mt-6 flex items-center gap-3",children:[i.jsxs("button",{onClick:()=>g(r),className:"flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95",children:[i.jsx(Ht,{className:"w-4 h-4"}),i.jsx("span",{children:"Share Song"})]}),i.jsxs("a",{href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:`py-2.5 px-4 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${D?"bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-cyan-400":"bg-neutral-100 border-neutral-300 text-neutral-800 hover:bg-neutral-200"}`,children:[i.jsx(Rl,{className:"w-4 h-4 text-[#FF0000]"}),i.jsx("span",{children:"Watch on YouTube"})]})]})]})]})}),Jg=({track:r,isOpen:x,onClose:p,isDarkMode:d,isPlaying:B=!1,isCurrentTrack:V=!1,onPlay:g,onOpenShare:D})=>{if(!x||!r)return null;const I=du(r),k="thumbnail"in r?r.thumbnail:r.image;return i.jsx("div",{id:"lyrics-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md transition-all duration-300",onClick:p,children:i.jsxs("div",{id:"lyrics-modal-container",className:`relative w-full max-w-2xl max-h-[85vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden transition-all ${d?"bg-neutral-950/95 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:q=>q.stopPropagation(),children:[i.jsxs("div",{className:"p-4 sm:p-5 border-b border-white/10 flex items-center justify-between gap-3 bg-black/30",children:[i.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[k&&i.jsx("img",{src:k,alt:r.title,className:"w-12 h-12 rounded-xl object-cover shrink-0 border border-white/10 shadow-md",referrerPolicy:"no-referrer"}),i.jsxs("div",{className:"min-w-0",children:[i.jsxs("span",{className:"text-[10px] font-mono uppercase font-bold text-cyan-400",children:["Track #",r.index," • ","isSuno"in r&&r.isSuno?"Suno AI Collection":"YouTube Media"]}),i.jsx("h3",{className:"text-base sm:text-lg font-black truncate leading-tight",children:r.title}),i.jsx("p",{className:`text-xs truncate ${d?"text-white/60":"text-neutral-500"}`,children:r.artist})]})]}),i.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[g&&i.jsx("button",{onClick:()=>g(r),className:"w-10 h-10 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black flex items-center justify-center font-bold shadow-md transition-all transform active:scale-95",title:V&&B?"Pause":"Play","aria-label":V&&B?"Pause":"Play",children:V&&B?i.jsx(Mn,{className:"w-4 h-4 fill-current"}):i.jsx(ia,{className:"w-4 h-4 fill-current translate-x-0.5"})}),i.jsx("button",{onClick:p,className:"p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors","aria-label":"Close lyrics modal",children:i.jsx(un,{className:"w-4 h-4"})})]})]}),i.jsx("div",{className:"p-4 sm:p-6 overflow-y-auto flex-1 custom-scrollbar",children:i.jsx(fu,{lyrics:I,title:r.title,artist:r.artist,isDarkMode:d,maxHeight:"max-h-[50vh]"})}),i.jsxs("div",{className:"p-3.5 sm:p-4 border-t border-white/10 bg-black/40 flex items-center justify-between gap-3 text-xs",children:[i.jsxs("div",{className:"flex items-center gap-1.5 text-white/50 text-[11px] font-mono",children:[i.jsx(cu,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"DomInNATEly Official Lyrics"})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[D&&i.jsxs("button",{onClick:()=>D(r),className:"px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-all",children:[i.jsx(Ht,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"Share"})]}),i.jsx("button",{onClick:p,className:"px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all",children:"Done"})]})]})]})})},Pg=({track:r,isPlaying:x,isCurrentTrack:p,onPlay:d,isDarkMode:B})=>i.jsxs("div",{id:`suno-track-card-${r.id}`,className:`group relative rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden ${p?B?"bg-white/[0.08] border-cyan-500/50 shadow-lg shadow-cyan-500/10":"bg-cyan-50/70 border-cyan-400 shadow-md":B?"bg-neutral-900/60 border-white/5 hover:border-white/20 hover:bg-neutral-900/90":"bg-white border-neutral-200 hover:border-neutral-300 shadow-sm"}`,children:[i.jsxs("div",{onClick:()=>d(r),className:"relative aspect-square w-full overflow-hidden bg-neutral-950 cursor-pointer",children:[i.jsx("img",{src:r.image,alt:r.title,className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",loading:"lazy"}),i.jsxs("div",{className:"absolute top-3 left-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white font-mono text-[11px] font-bold border border-white/10",children:["#",r.index]}),i.jsx("div",{className:"absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-cyan-300 font-mono text-[11px] font-bold border border-white/10",children:r.durationFormatted}),i.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-95 transition-opacity"}),i.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:i.jsx("button",{type:"button",onClick:V=>{V.stopPropagation(),d(r)},"aria-label":p&&x?"Pause track":"Play track",className:`w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all transform duration-300 active:scale-95 ${p&&x?"bg-cyan-400 text-black shadow-cyan-500/50 scale-105 ring-4 ring-cyan-400/40":"bg-white/90 text-black hover:bg-cyan-400 opacity-90 group-hover:opacity-100 group-hover:scale-110 shadow-lg"}`,children:p&&x?i.jsx(Mn,{className:"w-6 h-6 fill-current"}):i.jsx(ia,{className:"w-6 h-6 fill-current translate-x-0.5"})})}),p&&x&&i.jsxs("div",{className:"absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-cyan-400/40 flex items-center gap-1",children:[i.jsx("div",{className:"w-1 h-3 bg-cyan-400 animate-pulse"}),i.jsx("div",{className:"w-1 h-4 bg-cyan-400 animate-pulse delay-75"}),i.jsx("div",{className:"w-1 h-2 bg-cyan-400 animate-pulse delay-150"}),i.jsx("span",{className:"text-[10px] font-mono font-bold text-cyan-300 ml-1 uppercase",children:"Playing"})]})]}),i.jsx("div",{onClick:()=>d(r),className:"p-3.5 sm:p-4 cursor-pointer",children:i.jsx("h3",{className:`font-bold text-sm sm:text-base leading-snug line-clamp-1 transition-colors ${p?B?"text-cyan-400":"text-cyan-600":B?"text-white hover:text-cyan-400":"text-neutral-900 hover:text-cyan-600"}`,title:r.title,children:r.title})})]}),ep=({track:r,onClose:x,isDarkMode:p,onPlayTrack:d,isPlaying:B,isCurrentTrack:V})=>{const[g,D]=N.useState(!1);if(!r)return null;const I=()=>{navigator.clipboard.writeText(r.lyrics||""),D(!0),setTimeout(()=>D(!1),2e3)},k=q=>{if(!q||q.trim()==="")return i.jsx("div",{className:"py-12 text-center text-sm opacity-60",children:"Instrumental or no written lyrics provided for this track."});const z=q.split(`
`);return i.jsx("div",{className:"space-y-2 font-mono text-xs sm:text-sm leading-relaxed",children:z.map((_,F)=>{const ee=_.trim(),te=ee.startsWith("**[")||ee.startsWith("[")||ee.endsWith("]**")||ee.endsWith("]"),Oe=ee.startsWith("*")&&ee.endsWith("*");return te?i.jsx("div",{className:"pt-3 pb-1 text-cyan-400 font-bold tracking-wider uppercase text-[11px] sm:text-xs",children:ee.replace(/\*\*/g,"")},F):ee?i.jsx("div",{className:`${Oe?"italic opacity-80":p?"text-white/90":"text-neutral-800"}`,children:ee.replace(/\*\*/g,"").replace(/\*/g,"")},F):i.jsx("div",{className:"h-2"},F)})})};return i.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md transition-opacity",onClick:x,children:i.jsxs("div",{className:`relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl border overflow-hidden ${p?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:q=>q.stopPropagation(),children:[i.jsxs("div",{className:`p-4 sm:p-5 border-b flex items-center justify-between gap-4 ${p?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[i.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[i.jsx("img",{src:r.image,alt:r.title,className:"w-12 h-12 rounded-lg object-cover shadow border border-white/10"}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h3",{className:"font-bold text-base sm:text-lg truncate tracking-tight",children:r.title}),i.jsxs("p",{className:"text-xs text-cyan-400 font-medium truncate",children:[r.artist," • ",r.durationFormatted]})]})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsxs("button",{onClick:I,className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${p?"bg-white/5 border-white/10 hover:bg-white/10 text-white/80":"bg-white border-neutral-300 hover:bg-neutral-100 text-neutral-700"}`,title:"Copy Lyrics",children:[g?i.jsx(pi,{className:"w-3.5 h-3.5 text-emerald-400"}):i.jsx(bi,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:g?"Copied":"Copy"})]}),i.jsxs("a",{href:r.sunoUrl,target:"_blank",rel:"noopener noreferrer",className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${p?"bg-white/5 border-white/10 hover:text-cyan-400 hover:border-cyan-400/40 text-white/80":"bg-white border-neutral-300 hover:text-cyan-600 text-neutral-700"}`,title:"Open on Suno.com",children:[i.jsx("span",{className:"hidden sm:inline",children:"Suno"}),i.jsx(Re,{className:"w-3.5 h-3.5"})]}),i.jsx("button",{onClick:x,className:`p-2 rounded-lg transition-colors ${p?"hover:bg-white/10 text-white/70":"hover:bg-neutral-200 text-neutral-600"}`,"aria-label":"Close",children:i.jsx(un,{className:"w-5 h-5"})})]})]}),r.tags&&r.tags.length>0&&i.jsxs("div",{className:`px-5 py-2.5 border-b flex flex-wrap gap-1.5 text-[11px] ${p?"border-white/5 bg-black/40":"border-neutral-100 bg-neutral-100/50"}`,children:[i.jsx("span",{className:"opacity-50 uppercase tracking-wider text-[10px] self-center mr-1 font-mono",children:"Styles:"}),r.tags.map((q,z)=>i.jsx("span",{className:`px-2 py-0.5 rounded-full border ${p?"bg-white/5 border-white/10 text-white/80":"bg-white border-neutral-200 text-neutral-700"}`,children:q},z))]}),i.jsx("div",{className:"flex-1 overflow-y-auto p-5 sm:p-6 custom-scrollbar",children:k(r.lyrics)}),i.jsxs("div",{className:`p-4 border-t flex items-center justify-between gap-3 text-xs ${p?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[i.jsxs("div",{className:"flex items-center gap-2 text-white/50 text-[11px]",children:[i.jsx(za,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"AI-generated vocals and production via Suno v4.5"})]}),d&&i.jsxs("button",{onClick:()=>d(r),className:"px-4 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20",children:[i.jsx(cu,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:V&&B?"Pause Audio":"Play Audio"})]})]})]})})},tp=({track:r,onClose:x,isDarkMode:p,playlistInfo:d=Yn})=>{const[B,V]=N.useState("embed"),[g,D]=N.useState(!1),[I,k]=N.useState(null);if(N.useEffect(()=>{k(null)},[r==null?void 0:r.id]),!r)return null;const q=r.embedUrl||`https://suno.com/embed/${r.id}`,z=`${q}${q.includes("?")?"&":"?"}autoplay=1`,_=async()=>{if(g)return;D(!0),k(null);const F=await mu({id:r.id,title:r.title,videoUrl:r.videoUrl,sunoUrl:r.sunoUrl});D(!1),F.status!=="downloaded"&&k(F.sunoUrl)};return i.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md transition-all",onClick:x,children:i.jsxs("div",{className:`relative w-full max-w-sm sm:max-w-[420px] flex flex-col rounded-2xl shadow-2xl border overflow-hidden max-h-[95vh] ${p?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:F=>F.stopPropagation(),children:[i.jsxs("div",{className:`p-3.5 border-b flex items-center justify-between gap-2 ${p?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[i.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[i.jsx("div",{className:"w-9 h-9 rounded-lg overflow-hidden border border-white/10 flex-shrink-0",children:i.jsx("img",{src:r.image,alt:r.title,className:"w-full h-full object-cover"})}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h3",{className:"font-bold text-sm truncate tracking-tight",children:r.title}),i.jsx("p",{className:"text-[11px] text-cyan-400 font-mono truncate",children:r.artist})]})]}),i.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[i.jsxs("div",{className:`flex items-center p-0.5 rounded-lg border text-[11px] font-semibold ${p?"bg-black/50 border-white/10":"bg-neutral-100 border-neutral-300"}`,children:[i.jsxs("button",{type:"button",onClick:()=>V("embed"),className:`px-2 py-1 rounded-md transition-all flex items-center gap-1 ${B==="embed"?"bg-cyan-500 text-black font-bold shadow-sm":p?"text-white/70 hover:text-white":"text-neutral-600 hover:text-black"}`,children:[i.jsx(Ol,{className:"w-3 h-3"}),i.jsx("span",{children:"Embed"})]}),i.jsxs("button",{type:"button",onClick:()=>V("video"),className:`px-2 py-1 rounded-md transition-all flex items-center gap-1 ${B==="video"?"bg-cyan-500 text-black font-bold shadow-sm":p?"text-white/70 hover:text-white":"text-neutral-600 hover:text-black"}`,children:[i.jsx(hu,{className:"w-3 h-3"}),i.jsx("span",{children:"Video"})]})]}),i.jsxs("button",{type:"button",onClick:_,disabled:g,className:`px-2 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition-colors disabled:opacity-60 ${p?"bg-white/5 border-white/10 hover:bg-cyan-500 hover:text-black text-cyan-300":"bg-white border-neutral-300 hover:bg-cyan-500 hover:text-black text-cyan-700"}`,title:"Download MP4",children:[g?i.jsx(Dl,{className:"w-3.5 h-3.5 animate-spin"}):i.jsx(Vl,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"MP4"})]}),i.jsx("a",{href:r.sunoUrl,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${p?"bg-white/5 border-white/10 hover:text-cyan-400 hover:border-cyan-400/40 text-white/80":"bg-white border-neutral-300 hover:text-cyan-600 text-neutral-700"}`,title:"Open song on Suno",children:i.jsx(Re,{className:"w-3.5 h-3.5"})}),i.jsx("button",{type:"button",onClick:x,className:`p-1.5 rounded-lg transition-colors ${p?"hover:bg-white/10 text-white/70":"hover:bg-neutral-200 text-neutral-600"}`,"aria-label":"Close",children:i.jsx(un,{className:"w-4 h-4"})})]})]}),i.jsxs("div",{className:"relative w-full aspect-[9/16] max-h-[72vh] bg-neutral-950 flex items-center justify-center overflow-hidden",children:[B==="embed"?i.jsx("iframe",{src:encodeURI(z),title:`Suno Embed - ${r.title}`,className:"w-full h-full border-0",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`suno-modal-embed-${r.id}`):i.jsx("video",{src:encodeURI(r.videoUrl||`https://cdn1.suno.ai/${r.id}.mp4`),controls:!0,autoPlay:!0,playsInline:!0,className:"w-full h-full object-cover bg-black",poster:r.image},`suno-modal-video-${r.id}`),I&&i.jsxs("div",{className:"absolute inset-x-3 bottom-3 p-3 rounded-xl bg-black/95 border border-cyan-500/40 text-xs text-white shadow-xl z-20 flex flex-col gap-2",children:[i.jsx("p",{className:"text-white/85 leading-snug",children:"Suno requires an active Suno login to download the protected MP4 file directly."}),i.jsxs("div",{className:"flex items-center justify-between gap-2",children:[i.jsxs("a",{href:I,target:"_blank",rel:"noopener noreferrer",className:"px-3 py-1.5 rounded-lg bg-cyan-500 text-black font-bold inline-flex items-center gap-1.5 hover:bg-cyan-400",children:[i.jsx("span",{children:"Open on Suno to Download MP4"}),i.jsx(Re,{className:"w-3.5 h-3.5"})]}),i.jsx("button",{type:"button",onClick:()=>k(null),className:"text-white/60 hover:text-white text-xs px-2 py-1",children:"Dismiss"})]})]})]}),i.jsxs("div",{className:`p-3.5 border-t flex items-center justify-between text-xs ${p?"border-white/10 bg-white/5 text-white/60":"border-neutral-200 bg-neutral-50 text-neutral-600"}`,children:[i.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[i.jsx(za,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"Interactive player hosted by Suno.ai"})]}),i.jsxs("a",{href:d.url,target:"_blank",rel:"noopener noreferrer",className:"hover:text-cyan-400 underline underline-offset-2 flex items-center gap-1 font-mono text-[11px]",children:[i.jsxs("span",{children:[d.name," Playlist"]}),i.jsx(Re,{className:"w-3 h-3"})]})]})]})})},ap=({track:r,isOpen:x,onClose:p,isDarkMode:d,playlistInfo:B=Yn})=>{const[V,g]=N.useState(!1),[D,I]=N.useState(!1);if(!x)return null;const k=r?r.sunoUrl:B.url,q=r?r.title:B.name,z=r?r.artist:`Curated playlist by ${B.user_display_name}`,_=async()=>{try{await navigator.clipboard.writeText(k),g(!0),setTimeout(()=>g(!1),2e3)}catch{}},F=async()=>{try{await navigator.clipboard.writeText(B.url),I(!0),setTimeout(()=>I(!1),2e3)}catch{}},ee=async()=>{if(navigator.share)try{await navigator.share({title:`${q} - DomInNATEly`,text:`Listen to "${q}" on Suno!`,url:k})}catch{}};return i.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity",onClick:p,children:i.jsxs("div",{className:`relative w-full max-w-md rounded-2xl p-6 shadow-2xl border ${d?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:te=>te.stopPropagation(),children:[i.jsxs("div",{className:"flex items-start justify-between mb-4",children:[i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",children:i.jsx(Ht,{className:"w-5 h-5"})}),i.jsxs("div",{children:[i.jsx("h3",{className:"font-bold text-base",children:r?"Share Track":"Share Playlist"}),i.jsx("p",{className:"text-xs opacity-60",children:"Spread the sound of DomInNATEly"})]})]}),i.jsx("button",{onClick:p,className:"p-1 rounded-lg hover:bg-white/10 transition-colors opacity-70 hover:opacity-100",children:i.jsx(un,{className:"w-5 h-5"})})]}),i.jsxs("div",{className:`p-3 rounded-xl border flex items-center gap-3 mb-5 ${d?"bg-white/5 border-white/10":"bg-neutral-50 border-neutral-200"}`,children:[i.jsx("img",{src:r?r.image:B.cover,alt:q,className:"w-12 h-12 rounded-lg object-cover border border-white/10"}),i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsx("h4",{className:"font-bold text-sm truncate",children:q}),i.jsx("p",{className:"text-xs text-cyan-400 truncate",children:z})]})]}),i.jsxs("div",{className:"space-y-3",children:[i.jsxs("div",{children:[i.jsx("label",{className:"text-[11px] font-mono uppercase tracking-wider opacity-60 block mb-1.5",children:r?"Track Suno Link":"Playlist Suno Link"}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("input",{type:"text",readOnly:!0,value:k,className:`flex-1 px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none ${d?"bg-neutral-900 border-white/10 text-white/90":"bg-neutral-100 border-neutral-300 text-neutral-800"}`}),i.jsxs("button",{onClick:_,className:"px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20",children:[V?i.jsx(pi,{className:"w-4 h-4 text-black"}):i.jsx(bi,{className:"w-4 h-4"}),i.jsx("span",{children:V?"Copied":"Copy"})]})]})]}),r&&i.jsxs("div",{children:[i.jsxs("label",{className:"text-[11px] font-mono uppercase tracking-wider opacity-60 block mb-1.5",children:[B.name," Playlist Link"]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("input",{type:"text",readOnly:!0,value:B.url,className:`flex-1 px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none ${d?"bg-neutral-900 border-white/10 text-white/90":"bg-neutral-100 border-neutral-300 text-neutral-800"}`}),i.jsxs("button",{onClick:F,className:`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${d?"bg-white/5 border-white/10 text-white hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[D?i.jsx(pi,{className:"w-4 h-4 text-emerald-400"}):i.jsx(bi,{className:"w-4 h-4"}),i.jsx("span",{children:D?"Copied":"Copy"})]})]})]})]}),typeof navigator<"u"&&"share"in navigator&&i.jsxs("button",{onClick:ee,className:"w-full mt-4 py-2.5 rounded-xl border border-white/15 hover:border-cyan-400/50 flex items-center justify-center gap-2 text-xs font-bold transition-all",children:[i.jsx(Ht,{className:"w-4 h-4 text-cyan-400"}),i.jsx("span",{children:"Open System Share Menu"})]}),i.jsxs("div",{className:"mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs",children:[i.jsxs("a",{href:B.url,target:"_blank",rel:"noopener noreferrer",className:"text-cyan-400 hover:underline flex items-center gap-1 font-mono text-[11px]",children:[i.jsx("span",{children:"Open Playlist on Suno"}),i.jsx(Re,{className:"w-3 h-3"})]}),i.jsx("button",{onClick:p,className:"opacity-60 hover:opacity-100 text-xs",children:"Close"})]})]})})},Am=({isDarkMode:r})=>i.jsxs("div",{id:"social-subscribe-banner",className:`relative overflow-hidden rounded-2xl border p-4 sm:p-5 mb-7 transition-all ${r?"bg-gradient-to-r from-neutral-900/90 via-black to-neutral-900/90 border-cyan-500/20 shadow-xl":"bg-gradient-to-r from-cyan-50/80 via-white to-pink-50/80 border-cyan-200/80 shadow-md"}`,children:[i.jsx("div",{className:"absolute top-0 right-1/4 w-72 h-36 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"}),i.jsx("div",{className:"absolute bottom-0 left-1/4 w-72 h-36 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),i.jsxs("div",{className:"relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4",children:[i.jsxs("div",{className:"flex items-start sm:items-center gap-3",children:[i.jsx("div",{className:`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border shadow-inner ${r?"bg-gradient-to-br from-pink-500/20 to-cyan-500/20 border-white/10 text-cyan-400":"bg-cyan-100 border-cyan-200 text-cyan-600"}`,children:i.jsx(vm,{className:"w-5 h-5 text-red-500 fill-red-500 animate-pulse"})}),i.jsxs("div",{children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1",children:[i.jsx(za,{className:"w-3.5 h-3.5"}),"Support the Music"]}),i.jsx("span",{className:`text-[10px] font-mono px-2 py-0.5 rounded-full border ${r?"bg-white/5 border-white/10 text-white/60":"bg-neutral-100 border-neutral-200 text-neutral-600"}`,children:"Official Channels"})]}),i.jsxs("h3",{className:"text-base sm:text-lg font-black tracking-tight leading-snug mt-0.5",children:["Please Like & Subscribe to my"," ",i.jsx("a",{href:"https://www.youtube.com/@DomInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-red-500 hover:underline inline-flex items-center gap-0.5",children:"YouTube"})," ","and"," ",i.jsx("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline inline-flex items-center gap-0.5",children:"TikTok"})," ","channel!"]}),i.jsx("p",{className:`text-xs mt-0.5 ${r?"text-white/65":"text-neutral-600"}`,children:"Stream music, drop a like on videos, follow for upcoming track drops & connect across socials!"})]})]}),i.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[i.jsxs("a",{id:"cta-youtube-subscribe",href:"https://www.youtube.com/@DomInNATEly?sub_confirmation=1",target:"_blank",rel:"noopener noreferrer",className:"group px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-red-600 hover:bg-red-500 text-white flex items-center gap-1.5 shadow-md shadow-red-600/25 transition-transform active:scale-95 shrink-0",title:"Subscribe to DomInNATEly on YouTube",children:[i.jsx(ng,{className:"w-3.5 h-3.5 fill-current group-hover:rotate-12 transition-transform"}),i.jsx("span",{children:"Subscribe YT"}),i.jsx(Re,{className:"w-3 h-3 opacity-70"})]}),i.jsxs("a",{id:"cta-tiktok-follow",href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"group px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white flex items-center gap-1.5 shadow-md shadow-pink-600/25 transition-transform active:scale-95 shrink-0",title:"Follow DomInNATEly on TikTok",children:[i.jsx("span",{className:"text-sm",children:"🎵"}),i.jsx("span",{children:"Follow TikTok"}),i.jsx(Re,{className:"w-3 h-3 opacity-70"})]}),i.jsx("div",{className:"flex flex-wrap items-center gap-1.5 pt-1 lg:pt-0",children:jm.map(x=>i.jsxs("a",{id:`social-link-${x.id}`,href:x.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-300 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100 hover:text-cyan-700"}`,title:`${x.label}: ${x.url}`,children:[i.jsx("span",{className:"text-xs",children:x.icon}),i.jsx("span",{className:"font-semibold text-[11px]",children:x.name}),i.jsx(Re,{className:"w-2.5 h-2.5 opacity-50"})]},x.id))})]})]})]}),np=({isDarkMode:r,playlistKey:x="suno",playlistInfo:p=Yn,tracks:d=Et,currentTrack:B,isPlaying:V,onPlayTrack:g,onTogglePlayPause:D,onSwitchToYouTube:I,onSwitchSunoPlaylist:k})=>{const[q,z]=N.useState(""),[_,F]=N.useState("all"),[ee,te]=N.useState("index"),[Oe,qe]=N.useState("grid"),[Ue,se]=N.useState(null),[Fe,Z]=N.useState(null),[xe,$]=N.useState(null),[pe,Te]=N.useState(!1),Qe=N.useMemo(()=>[{id:"all",label:"All Tracks"},{id:"alt-drill",label:"Alt-Drill & Trap"},{id:"rock",label:"Rock & Alt Pop"},{id:"hip-hop",label:"Rap & Hip-Hop"},{id:"duet",label:"Duets"},{id:"ballad",label:"Ballads & Acoustic"}],[]),Ze=N.useMemo(()=>{const f=p.totalDurationSeconds||d.reduce((ue,fe)=>ue+fe.duration,0),M=Math.floor(f/3600),U=Math.floor(f%3600/60);return M>0?`${M} hr ${U} min`:`${U} min`},[p.totalDurationSeconds,d]),oe=N.useMemo(()=>{let f=[...d];if(q.trim()!==""){const M=q.toLowerCase().trim();f=f.filter(U=>U.title.toLowerCase().includes(M)||U.artist.toLowerCase().includes(M)||U.tags.some(ue=>ue.toLowerCase().includes(M))||U.lyrics.toLowerCase().includes(M))}return _!=="all"&&(f=f.filter(M=>{const U=(M.tags.join(" ")+" "+M.title+" "+M.lyrics).toLowerCase();return _==="alt-drill"?U.includes("drill")||U.includes("trap")||U.includes("dubstep"):_==="rock"?U.includes("rock")||U.includes("pop")||U.includes("punk"):_==="hip-hop"?U.includes("rap")||U.includes("hip-hop")||U.includes("hip hop"):_==="duet"?U.includes("duet")||U.includes("female vocals"):_==="ballad"?U.includes("ballad")||U.includes("acoustic")||U.includes("piano"):!0})),f.sort((M,U)=>ee==="title"?M.title.localeCompare(U.title):ee==="duration-desc"?U.duration-M.duration:ee==="duration-asc"?M.duration-U.duration:M.index-U.index),f},[d,q,_,ee]),tt=()=>{oe.length>0&&g(oe[0])},ze=()=>{if(oe.length>0){const f=Math.floor(Math.random()*oe.length);g(oe[f])}},Ve=f=>{V&&D(),Z(f)};return i.jsxs("div",{className:"w-full flex flex-col",children:[i.jsxs("section",{id:"suno-hero-banner",className:`relative overflow-hidden rounded-3xl border mb-8 p-6 sm:p-8 md:p-10 transition-colors ${r?"bg-gradient-to-br from-neutral-900/90 via-black to-neutral-950 border-white/10 shadow-2xl":"bg-gradient-to-br from-cyan-50/80 via-white to-neutral-100 border-neutral-200 shadow-lg"}`,children:[i.jsx("div",{className:"absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"}),i.jsx("div",{className:"absolute -bottom-24 -left-24 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"}),i.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8",children:[i.jsxs("div",{className:"relative flex-shrink-0 group",children:[i.jsx("div",{className:"w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-neutral-900",children:i.jsx("img",{src:p.cover,alt:p.name,className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"})}),i.jsxs("div",{className:"absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-cyan-500 text-black font-mono font-bold text-[10px] tracking-wider uppercase shadow-lg shadow-cyan-500/30 flex items-center gap-1.5 whitespace-nowrap",children:[x==="suno-unedited"?i.jsx(wi,{className:"w-3 h-3"}):i.jsx(su,{className:"w-3 h-3 fill-current"}),i.jsx("span",{children:x==="suno-unedited"?"Unedited Vocals":"Suno Top Hits"})]})]}),i.jsxs("div",{className:"flex-1 text-center md:text-left flex flex-col justify-between",children:[i.jsxs("div",{children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3",children:[i.jsxs("span",{className:"px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-cyan-400/15 text-cyan-400 border border-cyan-400/30 flex items-center gap-1.5",children:[i.jsx(za,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Suno Playlist"})]}),i.jsxs("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:[d.length," Official Tracks"]}),i.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:Ze})]}),i.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight",children:p.name}),i.jsxs("div",{className:"mt-2 flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-xs sm:text-sm font-medium",children:[i.jsx("span",{className:"text-cyan-400 font-bold",children:p.user_display_name}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"🎵 TikTok: @domInNATEly"}),i.jsx(Re,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://www.youtube.com/@DomInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-red-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"▶️ YouTube: @DomInNATEly"}),i.jsx(Re,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://nate-mina.github.io/Portfolio-CV/",target:"_blank",rel:"noopener noreferrer",className:"text-cyan-300 hover:underline flex items-center gap-1 font-mono text-xs",title:"About Nate Mina - Portfolio & CV",children:[i.jsx("span",{children:"👤 About Me"}),i.jsx(Re,{className:"w-3 h-3"})]})]}),i.jsxs("p",{className:`mt-3 text-sm max-w-2xl leading-relaxed ${r?"text-white/70":"text-neutral-600"}`,children:[p.description?`${p.description}. `:"",x==="suno-unedited"?"Unfiltered vocal performances, raw studio takes, and alternate versions from DomInNATEly.":"Stream the official Suno AI audio collection featuring high-fidelity guitars, dual vocal anthems, hard-hitting trap beats, and psychological lyricism."]})]}),i.jsxs("div",{className:"mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3",children:[i.jsxs("button",{id:"suno-play-all-btn",onClick:tt,className:"px-5 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-400/25 transition-transform active:scale-95",children:[i.jsx(ia,{className:"w-4 h-4 fill-current"}),i.jsx("span",{children:"Play All"})]}),i.jsxs("button",{id:"suno-shuffle-all-btn",onClick:ze,className:`px-4 py-2.5 rounded-full border text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(_l,{className:"w-4 h-4 text-cyan-400"}),i.jsx("span",{children:"Shuffle"})]}),i.jsxs("a",{id:"suno-open-official-btn",href:p.url,target:"_blank",rel:"noopener noreferrer",className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[i.jsx("span",{children:"Open on Suno"}),i.jsx(Re,{className:"w-3.5 h-3.5 opacity-70"})]}),k&&i.jsx("button",{id:"switch-suno-playlist-hero-btn",onClick:()=>k(x==="suno"?"suno-unedited":"suno"),className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-cyan-300 hover:bg-white/10 hover:border-cyan-400/40":"bg-neutral-100 border-neutral-300 text-cyan-700 hover:bg-neutral-200"}`,children:x==="suno"?i.jsxs(i.Fragment,{children:[i.jsx(wi,{className:"w-4 h-4 text-cyan-400"}),i.jsxs("span",{children:[iu.name," (",Jt.length,")"]})]}):i.jsxs(i.Fragment,{children:[i.jsx(su,{className:"w-4 h-4 text-cyan-400"}),i.jsxs("span",{children:[Yn.name," (",Et.length,")"]})]})}),I&&i.jsxs("button",{id:"switch-to-youtube-hero-btn",onClick:I,className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-red-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-red-700 hover:bg-neutral-200"}`,children:[i.jsx(vo,{className:"w-4 h-4 text-red-500"}),i.jsxs("span",{children:["Switch to YouTube Gallery (",Mt.length,")"]})]}),i.jsx("button",{onClick:()=>{$(null),Te(!0)},className:`p-2.5 rounded-full border transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,title:"Share Playlist",children:i.jsx(Ht,{className:"w-4 h-4"})})]})]})]})]}),i.jsx(Am,{isDarkMode:r}),i.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6",children:[i.jsxs("div",{className:"relative flex-1 max-w-md",children:[i.jsx(Im,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50"}),i.jsx("input",{id:"suno-search-input",type:"text",placeholder:"Search Suno tracks, lyrics, styles...",value:q,onChange:f=>z(f.target.value),className:`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-colors ${r?"bg-neutral-900 border-white/10 text-white placeholder-white/40 focus:border-cyan-400/60":"bg-white border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-cyan-500"}`})]}),i.jsxs("div",{className:"flex items-center justify-between sm:justify-end gap-3",children:[i.jsxs("select",{id:"suno-sort-select",value:ee,onChange:f=>te(f.target.value),className:`px-3 py-2 rounded-xl text-xs font-semibold border focus:outline-none cursor-pointer ${r?"bg-neutral-900 border-white/10 text-white":"bg-white border-neutral-300 text-neutral-800"}`,children:[i.jsxs("option",{value:"index",children:["Tracklist Order (#1 - #",d.length,")"]}),i.jsx("option",{value:"title",children:"Title (A to Z)"}),i.jsx("option",{value:"duration-desc",children:"Duration (Longest first)"}),i.jsx("option",{value:"duration-asc",children:"Duration (Shortest first)"})]}),i.jsxs("div",{className:`flex items-center p-1 rounded-xl border ${r?"border-white/10 bg-white/5":"border-neutral-300 bg-neutral-100"}`,children:[i.jsxs("button",{id:"suno-view-grid",onClick:()=>qe("grid"),className:`p-1.5 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${Oe==="grid"?"bg-cyan-500 text-black shadow-sm":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"Grid View",children:[i.jsx(xm,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"Grid"})]}),i.jsxs("button",{id:"suno-view-list",onClick:()=>qe("list"),className:`p-1.5 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${Oe==="list"?"bg-cyan-500 text-black shadow-sm":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"List View",children:[i.jsx(km,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"List"})]})]})]})]}),i.jsxs("div",{className:"flex items-center gap-2 overflow-x-auto pb-3 mb-6 custom-scrollbar",children:[Qe.map(f=>i.jsx("button",{id:`suno-filter-tag-${f.id}`,onClick:()=>F(f.id),className:`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${_===f.id?"bg-cyan-500 text-black border-cyan-400 font-bold shadow-md shadow-cyan-500/20":r?"bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white":"bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100"}`,children:f.label},f.id)),i.jsxs("span",{className:"text-[11px] font-mono opacity-50 ml-auto whitespace-nowrap",children:["Showing ",oe.length," of ",d.length," tracks"]})]}),oe.length>0?Oe==="grid"?i.jsx("div",{id:"suno-tracks-grid",className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",children:oe.map(f=>i.jsx(Pg,{track:f,isPlaying:V,isCurrentTrack:(B==null?void 0:B.id)===f.id,onPlay:M=>g(M),onOpenLyrics:M=>se(M),onOpenEmbed:Ve,onOpenShare:M=>{$(M),Te(!0)},isDarkMode:r},`${x}-${f.id}-${f.index}`))}):i.jsxs("div",{id:"suno-tracks-list",className:"flex flex-col gap-2.5",children:[i.jsxs("div",{className:`grid grid-cols-12 text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 ${r?"text-white/40":"text-neutral-500"}`,children:[i.jsx("div",{className:"col-span-1 text-center",children:"#"}),i.jsx("div",{className:"col-span-8 sm:col-span-9",children:"Track Name"}),i.jsx("div",{className:"col-span-3 sm:col-span-2 text-right",children:"Duration"})]}),oe.map(f=>{const M=(B==null?void 0:B.id)===f.id;return i.jsxs("div",{id:`suno-list-item-${f.id}`,onClick:()=>g(f),className:`group p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${M?r?"bg-cyan-950/40 border-cyan-500/40 text-cyan-300":"bg-cyan-50 border-cyan-300 text-cyan-900":r?"bg-neutral-900/50 border-white/5 hover:border-white/15 hover:bg-neutral-900":"bg-white border-neutral-200 hover:border-neutral-300 shadow-sm"}`,children:[i.jsxs("div",{className:"grid grid-cols-12 items-center flex-1 min-w-0",children:[i.jsx("div",{className:"col-span-1 flex items-center justify-center font-mono text-xs opacity-60",children:M&&V?i.jsx("div",{className:"w-3 h-3 rounded-full bg-cyan-400 animate-ping"}):i.jsx("span",{children:f.index})}),i.jsxs("div",{className:"col-span-8 sm:col-span-9 flex items-center gap-3 min-w-0 pr-3",children:[i.jsxs("div",{className:"relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-900",children:[i.jsx("img",{src:f.image,alt:f.title,className:"w-full h-full object-cover"}),i.jsx("div",{className:"absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity",children:i.jsx(ia,{className:"w-3.5 h-3.5 fill-white text-white"})})]}),i.jsx("div",{className:"min-w-0",children:i.jsx("h4",{className:`font-bold text-xs sm:text-sm truncate transition-colors ${M?"text-cyan-400":"group-hover:text-cyan-400"}`,children:f.title})})]}),i.jsx("div",{className:"col-span-3 sm:col-span-2 text-right font-mono text-xs opacity-75",children:f.durationFormatted})]}),i.jsxs("div",{className:"flex items-center gap-1.5 ml-2",children:[i.jsx("button",{onClick:U=>{U.stopPropagation(),se(f)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Lyrics",children:i.jsx(rn,{className:"w-3.5 h-3.5"})}),i.jsx("button",{onClick:U=>{U.stopPropagation(),Ve(f)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Watch Video",children:i.jsx(Hl,{className:"w-3.5 h-3.5"})}),i.jsx("button",{onClick:U=>{U.stopPropagation(),$(f),Te(!0)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Share",children:i.jsx(Ht,{className:"w-3.5 h-3.5"})})]})]},`${f.id}-${f.index}`)})]}):i.jsxs("div",{className:"py-20 text-center rounded-2xl border border-dashed border-white/15 my-6",children:[i.jsx(ru,{className:"w-10 h-10 mx-auto text-cyan-400/50 mb-3"}),i.jsxs("p",{className:"font-bold text-base",children:['No tracks found matching "',q,'"']}),i.jsx("p",{className:"text-xs opacity-60 mt-1",children:'Try clearing your search query or selecting "All Tracks"'}),i.jsx("button",{onClick:()=>{z(""),F("all")},className:"mt-4 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold",children:"Reset Filters"})]}),i.jsx(ep,{track:Ue,onClose:()=>se(null),isDarkMode:r,onPlayTrack:f=>g(f),isPlaying:V,isCurrentTrack:(B==null?void 0:B.id)===(Ue==null?void 0:Ue.id)}),i.jsx(tp,{track:Fe,onClose:()=>Z(null),isDarkMode:r,playlistInfo:p}),i.jsx(ap,{track:xe,isOpen:pe,onClose:()=>{Te(!1),$(null)},isDarkMode:r,playlistInfo:p})]})},op=({track:r,isPlaying:x,onPlay:p,onPause:d,onEnded:B,isDarkMode:V,volume:g=80,isMuted:D=!1,size:I="sm",onTimeUpdate:k,seekTarget:q,onSeekHandled:z})=>{const _=!!("isSuno"in r?r.isSuno:r.audioUrl||r.videoUrl),[F,ee]=N.useState("embed"),[te,Oe]=N.useState(!1),[qe,Ue]=N.useState(null),se=N.useRef(null),Fe=N.useRef(null),Z=N.useRef(null),xe=N.useRef(!1),$=N.useRef(null),pe=N.useRef(!1),Te=N.useRef(null);N.useEffect(()=>{Ue(null)},[r.id]);const Qe=N.useRef(x);Qe.current=x;const Ze=N.useRef(r.id);Ze.current=r.id;const oe=N.useRef(r);oe.current=r;const tt=N.useRef(g);tt.current=g;const ze=N.useRef(D);ze.current=D;const Ve=N.useRef(p);Ve.current=p;const f=N.useRef(d);f.current=d;const M=N.useRef(B);M.current=B;const U=N.useRef(k);U.current=k;const ue=(K,de)=>{if(!Z.current||!xe.current){pe.current=de,$.current=K;return}try{if(Te.current!==K){Te.current=K,de?typeof Z.current.loadVideoById=="function"&&Z.current.loadVideoById(K):typeof Z.current.cueVideoById=="function"&&Z.current.cueVideoById(K);return}const ke=typeof Z.current.getPlayerState=="function"?Z.current.getPlayerState():-1;de?ke!==1&&typeof Z.current.playVideo=="function"&&Z.current.playVideo():ke===1&&typeof Z.current.pauseVideo=="function"&&Z.current.pauseVideo()}catch(C){console.warn("Error syncing YouTube playback:",C)}};N.useEffect(()=>{if(_)return;let K=0,de=null;const C=()=>{if(!window.YT||!window.YT.Player){K++<60&&(de=setTimeout(C,100));return}const ke=Fe.current;if(!ke)return;ke.innerHTML="";const dt=document.createElement("div");dt.id="yt-showcase-player-slot",dt.style.width="100%",dt.style.height="100%",ke.appendChild(dt);const ct=typeof window<"u"&&window.location.origin&&window.location.origin!=="null"?window.location.origin:void 0;try{Z.current=new window.YT.Player(dt,{height:"100%",width:"100%",videoId:r.id,playerVars:{autoplay:Qe.current?1:0,controls:1,rel:0,modestbranding:1,playsinline:1,enablejsapi:1,...ct?{origin:ct}:{}},events:{onReady:ce=>{xe.current=!0;try{ze.current?ce.target.mute():(ce.target.unMute(),ce.target.setVolume(tt.current));const Ne=$.current||Ze.current,Se=Ze.current;$.current=null,Te.current=Ne,Qe.current||pe.current?(pe.current=!1,Ne!==Se&&typeof ce.target.loadVideoById=="function"?ce.target.loadVideoById(Ne):typeof ce.target.playVideo=="function"&&ce.target.playVideo()):Ne!==Se&&typeof ce.target.cueVideoById=="function"&&ce.target.cueVideoById(Ne)}catch(Ne){console.warn("onReady setup notice:",Ne)}},onStateChange:ce=>{var Ne,Se,Rt;if(ce.data===1){if(Ve.current(oe.current),typeof((Ne=ce.target)==null?void 0:Ne.getDuration)=="function"){const bt=ce.target.getDuration(),Pt=ce.target.getCurrentTime?ce.target.getCurrentTime():0;bt&&bt>0&&((Se=U.current)==null||Se.call(U,Pt,bt))}}else ce.data===2?f.current():ce.data===0&&((Rt=M.current)==null||Rt.call(M))},onError:ce=>{console.warn("YouTube player showcase event notice:",ce)}}})}catch(ce){console.warn("Error setting up YouTube showcase player:",ce)}};if(window.YT&&window.YT.Player)C();else{const ke=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{ke&&ke(),C()},C()}return()=>{if(de&&clearTimeout(de),Z.current&&typeof Z.current.destroy=="function")try{Z.current.destroy()}catch{}Z.current=null,xe.current=!1,Te.current=null}},[_]),N.useEffect(()=>{_||ue(r.id,x)},[r.id,x,_]),N.useEffect(()=>{if(!_&&Z.current&&xe.current)try{D&&typeof Z.current.mute=="function"?Z.current.mute():!D&&typeof Z.current.unMute=="function"&&(Z.current.unMute(),typeof Z.current.setVolume=="function"&&Z.current.setVolume(g))}catch{}},[g,D,_]),N.useEffect(()=>{if(_)return;let K=null;return x&&(K=setInterval(()=>{var de;if(Z.current&&xe.current&&typeof Z.current.getCurrentTime=="function")try{const C=Z.current.getCurrentTime(),ke=typeof Z.current.getDuration=="function"?Z.current.getDuration():0;C!==void 0&&!isNaN(C)&&((de=U.current)==null||de.call(U,C,ke||0))}catch{}},250)),()=>{K&&clearInterval(K)}},[_,x]),N.useEffect(()=>{_&&F==="video"&&se.current&&(x?se.current.play().catch(K=>{console.warn("Suno video autoplay notice:",K)}):se.current.pause())},[x,_,F,r.id]),N.useEffect(()=>{_&&F==="video"&&se.current&&(se.current.volume=D?0:g/100,se.current.muted=D)},[g,D,_,F,r.id]),N.useEffect(()=>{if(q!=null){if(_)F==="video"&&se.current&&(se.current.currentTime=q),z==null||z();else if(Z.current&&xe.current&&typeof Z.current.seekTo=="function")try{Z.current.seekTo(q,!0),z==null||z()}catch{}}},[q,_,F,z]);const fe="thumbnail"in r?r.thumbnail:r.image,h="videoUrl"in r&&r.videoUrl?r.videoUrl:`https://cdn1.suno.ai/${r.id}.mp4`,T="sunoUrl"in r&&r.sunoUrl?r.sunoUrl:`https://suno.com/song/${r.id}`,O="embedUrl"in r&&r.embedUrl?r.embedUrl:`https://suno.com/embed/${r.id}`,L=`${O}${x?(O.includes("?")?"&":"?")+"autoplay=1":""}`,J=async()=>{if(te)return;Oe(!0),Ue(null);const K=await mu({id:r.id,title:r.title,videoUrl:h,sunoUrl:T});Oe(!1),K.status!=="downloaded"&&Ue(K.sunoUrl)},ae=I==="sm"?"max-w-[270px]":I==="md"?"max-w-[320px]":"max-w-[370px]";return i.jsx("div",{className:`relative w-full ${_?`aspect-[9/16] ${ae} mx-auto`:"aspect-video"} rounded-2xl overflow-hidden border border-white/20 bg-black shadow-2xl group transition-all duration-300 flex flex-col`,children:_?i.jsxs("div",{className:"relative w-full h-full bg-neutral-950 flex flex-col",children:[i.jsxs("div",{className:"px-2.5 py-2 bg-black/90 border-b border-white/10 flex items-center justify-between gap-1.5 z-20 shrink-0",children:[i.jsxs("div",{className:"flex items-center p-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold",children:[i.jsxs("button",{type:"button",onClick:()=>ee("embed"),className:`px-2 py-1 rounded-md flex items-center gap-1 transition-all ${F==="embed"?"bg-cyan-500 text-black shadow-sm":"text-white/70 hover:text-white"}`,title:"Play Suno Audio Embed",children:[i.jsx(Ol,{className:"w-3 h-3"}),i.jsx("span",{children:"Embed"})]}),i.jsxs("button",{type:"button",onClick:()=>ee("video"),className:`px-2 py-1 rounded-md flex items-center gap-1 transition-all ${F==="video"?"bg-cyan-500 text-black shadow-sm":"text-white/70 hover:text-white"}`,title:"Use 9:16 Video Player",children:[i.jsx(hu,{className:"w-3 h-3"}),i.jsx("span",{children:"9:16 Video"})]})]}),i.jsxs("button",{type:"button",onClick:J,disabled:te,className:"px-2 py-1 rounded-lg bg-white/10 hover:bg-cyan-500 hover:text-black text-cyan-300 border border-white/15 text-[10px] font-bold flex items-center gap-1 transition-all disabled:opacity-60",title:"Download MP4 Video",children:[te?i.jsx(Dl,{className:"w-3 h-3 animate-spin"}):i.jsx(Vl,{className:"w-3 h-3"}),i.jsx("span",{children:"MP4"})]})]}),i.jsxs("div",{className:"relative flex-1 w-full bg-black overflow-hidden",children:[F==="embed"?i.jsx("iframe",{src:encodeURI(L),title:`Suno Player - ${r.title}`,className:"w-full h-full border-0 bg-neutral-950",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`suno-embed-${r.id}-${x?"play":"idle"}`):i.jsxs(i.Fragment,{children:[i.jsx("video",{ref:se,src:encodeURI(h),poster:fe,controls:!0,playsInline:!0,preload:"auto",className:"w-full h-full object-cover bg-black",onTimeUpdate:K=>{var ke;const de=K.currentTarget.currentTime,C=K.currentTarget.duration;isNaN(de)||(ke=U.current)==null||ke.call(U,de,isNaN(C)?0:C)},onLoadedMetadata:K=>{var C;const de=K.currentTarget.duration;de&&!isNaN(de)&&((C=U.current)==null||C.call(U,0,de))},onPlay:()=>{x||p(r)},onPause:()=>{x&&d()},onEnded:()=>{B&&B()},onError:K=>{console.warn("Suno video playback error:",K)}},`suno-video-${r.id}`),i.jsxs("div",{className:"absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 font-bold pointer-events-none flex items-center gap-1 z-10",children:[i.jsx(za,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"Suno 9:16 Player"})]})]}),qe&&i.jsxs("div",{className:"absolute inset-x-2 bottom-2 p-2.5 rounded-xl bg-black/95 border border-cyan-500/40 text-[11px] text-white shadow-xl z-30 flex flex-col gap-1.5",children:[i.jsx("p",{className:"text-white/80 leading-snug",children:"Suno protects direct MP4 CDN downloads unless signed in on Suno."}),i.jsxs("div",{className:"flex items-center justify-between gap-2",children:[i.jsxs("a",{href:qe,target:"_blank",rel:"noopener noreferrer",className:"px-2.5 py-1 rounded-md bg-cyan-500 text-black font-bold inline-flex items-center gap-1 hover:bg-cyan-400",children:[i.jsx("span",{children:"Download on Suno"}),i.jsx(Re,{className:"w-3 h-3"})]}),i.jsx("button",{type:"button",onClick:()=>Ue(null),className:"text-white/50 hover:text-white text-[10px] px-1.5 py-0.5",children:"Dismiss"})]})]})]})]}):i.jsxs("div",{className:"relative w-full h-full bg-black",children:[i.jsx("div",{ref:Fe,className:"w-full h-full absolute inset-0 bg-black"}),i.jsxs("div",{className:"absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 font-bold pointer-events-none flex items-center gap-1 z-10",children:[i.jsx(Hl,{className:"w-3 h-3 text-cyan-400"}),i.jsx("span",{children:"HD Music Video"})]})]})})},ip=({isDarkMode:r})=>i.jsx("footer",{id:"site-social-footer",className:`mt-16 pt-10 pb-8 border-t transition-colors ${r?"border-white/10 bg-black/40":"border-neutral-200 bg-neutral-100/60"}`,children:i.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[i.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-6",children:[i.jsxs("div",{className:"text-center md:text-left",children:[i.jsxs("div",{className:"flex items-center justify-center md:justify-start gap-2 mb-1.5",children:[i.jsx("span",{className:"font-black text-lg tracking-wider",children:"DomInNATEly"}),i.jsx("span",{className:"text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full font-bold bg-cyan-400/10 text-cyan-400 border border-cyan-400/20",children:"Official Artist Hub"})]}),i.jsx("p",{className:`text-xs max-w-md ${r?"text-white/60":"text-neutral-600"}`,children:"Please like and subscribe to my YouTube and TikTok channels to support the music and stay updated on every new release!"})]}),i.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2.5",children:[i.jsxs("a",{id:"footer-youtube-link",href:"https://www.youtube.com/@DomInNATEly?sub_confirmation=1",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-transform active:scale-95 shadow-md shadow-red-600/20",children:[i.jsx(Rl,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"YouTube Channel"}),i.jsx(Re,{className:"w-3 h-3 opacity-70"})]}),jm.map(x=>i.jsxs("a",{id:`footer-social-${x.id}`,href:x.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-200 hover:text-cyan-600"}`,title:x.label,children:[i.jsx("span",{children:x.icon}),i.jsx("span",{children:x.name}),i.jsx(Re,{className:"w-2.5 h-2.5 opacity-50"})]},x.id))]})]}),i.jsxs("div",{className:`mt-8 pt-4 border-t flex flex-col sm:flex-row items-center justify-between text-[11px] gap-2 ${r?"border-white/5 text-white/40":"border-neutral-200 text-neutral-500"}`,children:[i.jsxs("div",{children:["© ",new Date().getFullYear()," DomInNATEly. Built for fans, listeners, and creators."]}),i.jsxs("div",{className:"flex items-center gap-1",children:[i.jsx("span",{children:"Made with passion for high-energy alt-rock & storytelling"}),i.jsx(vm,{className:"w-3 h-3 text-red-500 fill-red-500 inline"})]})]})]})});function lp(){const[r,x]=N.useState(()=>{var A;if(typeof window<"u")try{const X=(A=window.localStorage)==null?void 0:A.getItem("dominnately_theme");if(X)return X==="dark"}catch{return!0}return!0}),[p,d]=N.useState("youtube"),[B,V]=N.useState(()=>typeof window<"u"?window.innerWidth>=1280:!1);N.useEffect(()=>{const A=()=>{V(window.innerWidth>=1280)};return window.addEventListener("resize",A),()=>window.removeEventListener("resize",A)},[]);const[g,D]=N.useState(Mt[0]||null),[I,k]=N.useState(!1),[q,z]=N.useState("video"),[_,F]=N.useState(()=>{try{const A=localStorage.getItem("dominately_stage_size");if(A==="sm"||A==="md"||A==="lg")return A}catch{}return"sm"}),ee=A=>{F(A);try{localStorage.setItem("dominately_stage_size",A)}catch{}},[te,Oe]=N.useState(Et[0]||null),[qe,Ue]=N.useState(!1),[se,Fe]=N.useState(""),[Z,xe]=N.useState("playlist"),[$,pe]=N.useState("all"),[Te,Qe]=N.useState("grid"),[Ze,oe]=N.useState(null),[tt,ze]=N.useState(null),[Ve,f]=N.useState(null);N.useEffect(()=>{var A;try{(A=window.localStorage)==null||A.setItem("dominnately_theme",r?"dark":"light")}catch{}r?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[r]);const M=N.useMemo(()=>Et.map(A=>ou(A,"suno")),[]),U=N.useMemo(()=>Jt.map(A=>ou(A,"suno-unedited")),[]),ue=N.useMemo(()=>{const A=p==="suno-unedited"?Jt:Et;if(g!=null&&g.isSuno){const X=A.find(la=>la.id===g.id);if(X)return X;const ie=Et.find(la=>la.id===g.id);if(ie)return ie;const It=Jt.find(la=>la.id===g.id);if(It)return It}return te},[g,te,p]),[fe,h]=N.useState(0),[T,O]=N.useState(0),[L,J]=N.useState(null),[ae,K]=N.useState(80),[de,C]=N.useState(!1),ke=(A,X)=>{h(A),X>0&&O(X)},dt=A=>{h(A),J(A)},ct=(A,X)=>{K(A),C(X)},ce=A=>{(g==null?void 0:g.id)===A.id?k(!I):(D(A),k(!0),h(0),O(A.durationSeconds||0))},Ne=(A,X=p==="suno-unedited"?"suno-unedited":"suno")=>{Oe(A);const ie=ou(A,X);(g==null?void 0:g.id)===ie.id&&(g==null?void 0:g.sunoPlaylistKey)===X?(k(!I),Ue(!I)):(D(ie),k(!0),Ue(!0),h(0),O(ie.durationSeconds||0))},Se=N.useMemo(()=>{let A=[...Mt];if(se.trim()!==""){const X=se.toLowerCase().trim();A=A.filter(ie=>ie.title.toLowerCase().includes(X)||ie.artist.toLowerCase().includes(X)||ie.featuredLyrics&&ie.featuredLyrics.toLowerCase().includes(X)||ie.tags.some(It=>It.toLowerCase().includes(X))||ie.description&&ie.description.toLowerCase().includes(X))}return $!=="all"&&(A=A.filter(X=>X.category===$)),A.sort((X,ie)=>{switch(Z){case"playlist":return X.index-ie.index;case"newest":return ie.index-X.index;case"duration-desc":return ie.durationSeconds-X.durationSeconds;case"duration-asc":return X.durationSeconds-ie.durationSeconds;case"title-asc":return X.title.localeCompare(ie.title);case"title-desc":return ie.title.localeCompare(X.title);default:return X.index-ie.index}}),A},[se,$,Z]),Rt=N.useMemo(()=>g!=null&&g.isSuno?g.sunoPlaylistKey==="suno-unedited"?U:M:p==="suno-unedited"?U:p==="suno"?M:Se.length>0?Se:Mt,[p,g==null?void 0:g.isSuno,g==null?void 0:g.sunoPlaylistKey,M,U,Se]),bt=()=>{Se.length>0&&(D(Se[0]),k(!0))},Pt=()=>{if(Se.length>0){const A=Math.floor(Math.random()*Se.length);D(Se[A]),k(!0)}};return i.jsxs("div",{className:`min-h-screen font-outfit transition-colors duration-200 flex flex-col ${r?"bg-[#050505] text-white":"bg-neutral-50 text-neutral-900"}`,children:[i.jsx(Fg,{isDarkMode:r,onToggleDarkMode:()=>x(!r),trackCount:p==="suno"?Et.length:p==="suno-unedited"?Jt.length:Mt.length,sunoPlaylistUrl:p==="suno-unedited"?iu.url:Yn.url,onQuickShareAll:()=>oe(g||Mt[0])}),i.jsxs("main",{className:"flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-36",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 mb-6",children:[i.jsxs("button",{id:"tab-youtube-gallery",onClick:()=>{d("youtube")},className:`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border shadow-sm ${p==="youtube"?"bg-cyan-500 text-black border-cyan-400 shadow-cyan-500/25 ring-2 ring-cyan-400/40":r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(vo,{className:"w-4 h-4"}),i.jsxs("span",{children:["YouTube Audio Gallery (",Mt.length," Tracks)"]})]}),i.jsxs("button",{id:"tab-suno-playlist",onClick:()=>{d("suno")},className:`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border shadow-sm ${p==="suno"?"bg-cyan-500 text-black border-cyan-400 shadow-cyan-500/25 ring-2 ring-cyan-400/40":r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(za,{className:`w-4 h-4 ${p==="suno"?"text-black":"text-cyan-400"}`}),i.jsxs("span",{children:["Suno Top Hits (",Et.length," Tracks)"]})]}),i.jsxs("button",{id:"tab-suno-unedited-playlist",onClick:()=>{d("suno-unedited")},className:`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border shadow-sm ${p==="suno-unedited"?"bg-cyan-500 text-black border-cyan-400 shadow-cyan-500/25 ring-2 ring-cyan-400/40":r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(wi,{className:`w-4 h-4 ${p==="suno-unedited"?"text-black":"text-cyan-400"}`}),i.jsxs("span",{children:["Suno Unedited Vocals (",Jt.length," Tracks)"]})]})]}),i.jsxs("div",{className:"xl:grid xl:grid-cols-12 xl:gap-8 items-start",children:[i.jsx("div",{className:_==="sm"?"xl:col-span-8 2xl:col-span-9 transition-all duration-300":_==="md"?"xl:col-span-7 2xl:col-span-8 transition-all duration-300":"xl:col-span-6 transition-all duration-300",children:p==="suno"||p==="suno-unedited"?i.jsx(np,{isDarkMode:r,playlistKey:p,playlistInfo:p==="suno-unedited"?iu:Yn,tracks:p==="suno-unedited"?Jt:Et,currentTrack:ue,isPlaying:I&&!!(g!=null&&g.isSuno),onPlayTrack:A=>Ne(A,p),onTogglePlayPause:()=>{k(!I),Ue(!I)},onTrackChange:A=>Ne(A,p),onSwitchToYouTube:()=>d("youtube"),onSwitchSunoPlaylist:A=>d(A)}):i.jsxs(i.Fragment,{children:[i.jsxs("section",{id:"youtube-hero-banner",className:`relative overflow-hidden rounded-3xl border mb-8 p-6 sm:p-8 md:p-10 transition-colors ${r?"bg-gradient-to-br from-neutral-900/90 via-black to-neutral-950 border-white/10 shadow-2xl":"bg-gradient-to-br from-red-50/70 via-white to-neutral-100 border-neutral-200 shadow-lg"}`,children:[i.jsx("div",{className:"absolute -top-24 -right-24 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none"}),i.jsx("div",{className:"absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"}),i.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8",children:[i.jsxs("div",{className:"relative flex-shrink-0 group",children:[i.jsx("div",{className:"w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-neutral-900",children:i.jsx("img",{src:Ua.cover,alt:Ua.name,className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"})}),i.jsxs("div",{className:"absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-red-600 text-white font-mono font-bold text-[10px] tracking-wider uppercase shadow-lg shadow-red-600/30 flex items-center gap-1.5 whitespace-nowrap",children:[i.jsx(su,{className:"w-3 h-3 fill-current"}),i.jsx("span",{children:"YouTube Top Hits"})]})]}),i.jsxs("div",{className:"flex-1 text-center md:text-left flex flex-col justify-between",children:[i.jsxs("div",{children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3",children:[i.jsxs("span",{className:"px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-red-500/15 text-red-400 border border-red-500/30 flex items-center gap-1.5",children:[i.jsx(vo,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Official YouTube Playlist"})]}),i.jsxs("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:[Mt.length," Recorded Tracks"]}),i.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:Ua.totalDurationFormatted})]}),i.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight",children:Ua.name}),i.jsxs("div",{className:"mt-2 flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-xs sm:text-sm font-medium",children:[i.jsx("span",{className:"text-cyan-400 font-bold",children:Ua.channel}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:Ua.channelUrl,target:"_blank",rel:"noopener noreferrer",className:"text-red-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"▶️ YouTube: @DomInNATEly"}),i.jsx(Re,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"🎵 TikTok: @domInNATEly"}),i.jsx(Re,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:"https://nate-mina.github.io/Portfolio-CV/",target:"_blank",rel:"noopener noreferrer",className:"text-cyan-300 hover:underline flex items-center gap-1 font-mono text-xs",title:"About Nate Mina - Portfolio & CV",children:[i.jsx("span",{children:"👤 About Me"}),i.jsx(Re,{className:"w-3 h-3"})]}),i.jsx("span",{className:"opacity-40",children:"•"}),i.jsxs("a",{href:Ua.playlistUrl,target:"_blank",rel:"noopener noreferrer",className:"text-cyan-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[i.jsx("span",{children:"Open Playlist on YouTube"}),i.jsx(Re,{className:"w-3 h-3"})]})]}),i.jsxs("p",{className:`mt-3 text-sm max-w-2xl leading-relaxed ${r?"text-white/70":"text-neutral-600"}`,children:[Ua.description," Full-length studio recordings, explosive remixes, and introspective anthems."]})]}),i.jsxs("div",{className:"mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3",children:[i.jsxs("button",{id:"youtube-hero-play-all-btn",onClick:bt,className:"px-5 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-400/25 transition-transform active:scale-95",children:[i.jsx(ia,{className:"w-4 h-4 fill-current"}),i.jsxs("span",{children:["Play All (",Mt.length,")"]})]}),i.jsxs("button",{id:"youtube-hero-shuffle-btn",onClick:Pt,className:`px-4 py-2.5 rounded-full border text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(_l,{className:"w-4 h-4 text-cyan-400"}),i.jsx("span",{children:"Shuffle"})]}),i.jsxs("a",{id:"youtube-open-official-btn",href:Ua.playlistUrl,target:"_blank",rel:"noopener noreferrer",className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-red-400 hover:border-red-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[i.jsx(vo,{className:"w-4 h-4 text-red-500"}),i.jsx("span",{children:"Open YouTube Playlist"}),i.jsx(Re,{className:"w-3.5 h-3.5 opacity-60"})]}),i.jsxs("button",{id:"switch-to-suno-hero-btn",onClick:()=>d("suno"),className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-cyan-700 hover:bg-neutral-200"}`,children:[i.jsx(za,{className:"w-4 h-4"}),i.jsxs("span",{children:["Suno Top Hits (",Et.length,")"]})]}),i.jsxs("button",{id:"switch-to-suno-unedited-hero-btn",onClick:()=>d("suno-unedited"),className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-cyan-300 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-cyan-700 hover:bg-neutral-200"}`,children:[i.jsx(wi,{className:"w-4 h-4"}),i.jsxs("span",{children:["Unedited Vocals (",Jt.length,")"]})]})]})]})]})]}),i.jsx(Am,{isDarkMode:r}),i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-5",children:[i.jsxs("div",{className:"flex items-center gap-2.5",children:[i.jsxs("button",{id:"play-all-tracks-btn",onClick:bt,className:"px-4 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 transition-all active:scale-95",children:[i.jsx(ia,{className:"w-3.5 h-3.5 fill-current"}),i.jsx("span",{children:"Play All"})]}),i.jsxs("button",{id:"shuffle-all-tracks-btn",onClick:Pt,className:`px-3.5 py-2 rounded-full border text-xs sm:text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[i.jsx(_l,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"Shuffle"})]})]}),i.jsxs("div",{className:`flex items-center gap-1.5 p-1 rounded-full border ${r?"border-white/10 bg-white/5":"border-neutral-300 bg-neutral-100"}`,children:[i.jsxs("button",{id:"view-mode-grid",onClick:()=>Qe("grid"),className:`p-1.5 px-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${Te==="grid"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"Grid View","aria-label":"Grid View",children:[i.jsx(xm,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"Grid"})]}),i.jsxs("button",{id:"view-mode-list",onClick:()=>Qe("list"),className:`p-1.5 px-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${Te==="list"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"List View","aria-label":"List View",children:[i.jsx(km,{className:"w-3.5 h-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"List"})]})]})]}),i.jsx(Xg,{searchQuery:se,onSearchChange:Fe,sortField:Z,onSortChange:xe,selectedCategory:$,onCategoryChange:pe,totalResults:Se.length,totalTracks:Mt.length,isDarkMode:r}),Se.length>0?Te==="grid"?i.jsx("div",{id:"tracks-grid-container",className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",children:Se.map(A=>i.jsx(Kg,{track:A,isPlaying:I,isCurrentTrack:(g==null?void 0:g.id)===A.id,onPlay:ce,onOpenShare:X=>oe(X),onOpenDetails:X=>ze(X),onOpenLyrics:X=>f(X),isDarkMode:r},`${A.id}-${A.index}`))}):i.jsxs("div",{id:"tracks-list-container",className:"flex flex-col gap-2.5",children:[i.jsxs("div",{className:`grid grid-cols-12 text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 ${r?"text-white/40":"text-neutral-500"}`,children:[i.jsx("div",{className:"col-span-7 sm:col-span-6",children:"Track Info"}),i.jsx("div",{className:"hidden sm:block sm:col-span-3",children:"Category"}),i.jsx("div",{className:"col-span-3 sm:col-span-2",children:"Duration"}),i.jsx("div",{className:"col-span-2 sm:col-span-1 text-right",children:"Share"})]}),Se.map(A=>{const X=(g==null?void 0:g.id)===A.id;return i.jsx("div",{id:`track-list-item-${A.id}`,onClick:()=>ce(A),className:`group p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${X?r?"bg-white/10 border-cyan-400/80 shadow-lg shadow-cyan-950/30 ring-1 ring-cyan-400/30":"bg-cyan-50/50 border-cyan-400 text-cyan-900 shadow-xs":r?"bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15 text-white":"bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-900 shadow-xs"}`,children:i.jsxs("div",{className:"grid grid-cols-12 w-full items-center gap-2",children:[i.jsxs("div",{className:"col-span-7 sm:col-span-6 flex items-center gap-3 min-w-0",children:[i.jsx("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-purple-700 flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-xs",children:A.index.toString().padStart(2,"0")}),i.jsx("img",{src:A.thumbnail,alt:A.title,className:"w-12 h-8 rounded-lg object-cover border border-white/10 shrink-0 hidden sm:block",referrerPolicy:"no-referrer"}),i.jsxs("div",{className:"min-w-0",children:[i.jsx("h4",{className:`font-bold text-xs sm:text-sm truncate transition-colors ${X?"text-cyan-400":"group-hover:text-cyan-400"}`,children:A.title}),i.jsx("p",{className:`text-[11px] truncate ${r?"text-white/50":"text-neutral-500"}`,children:A.artist})]})]}),i.jsx("div",{className:"hidden sm:block sm:col-span-3",children:i.jsx("span",{className:`text-[10px] uppercase font-mono px-2 py-0.5 rounded-full border ${r?"bg-white/5 border-white/10 text-white/60":"bg-neutral-100 border-neutral-300 text-neutral-600"}`,children:A.category})}),i.jsx("div",{className:"col-span-3 sm:col-span-2",children:i.jsx("span",{className:"text-xs font-mono text-cyan-400 font-bold",children:A.duration})}),i.jsxs("div",{className:"col-span-2 sm:col-span-1 flex items-center justify-end gap-1",children:[i.jsx("button",{id:`list-lyrics-btn-${A.id}`,onClick:ie=>{ie.stopPropagation(),f(A)},className:`p-1.5 rounded-md transition-colors ${r?"text-white/50 hover:text-cyan-400 hover:bg-white/10":"text-neutral-500 hover:text-black hover:bg-neutral-200"}`,title:"View Full Lyrics","aria-label":`View lyrics for ${A.title}`,children:i.jsx(rn,{className:"w-3.5 h-3.5"})}),i.jsx("button",{id:`list-share-btn-${A.id}`,onClick:ie=>{ie.stopPropagation(),oe(A)},className:`p-1.5 rounded-md transition-colors ${r?"text-white/50 hover:text-cyan-400 hover:bg-white/10":"text-neutral-500 hover:text-black hover:bg-neutral-200"}`,title:"Share Track","aria-label":`Share ${A.title}`,children:i.jsx(Ht,{className:"w-3.5 h-3.5"})})]})]})},`${A.id}-${A.index}`)})]}):i.jsxs("div",{id:"empty-tracks-state",className:`rounded-2xl border p-12 text-center my-6 backdrop-blur-md ${r?"bg-white/5 border-white/10":"bg-white border-neutral-200"}`,children:[i.jsx(ru,{className:"w-10 h-10 mx-auto mb-3 text-cyan-400 opacity-80"}),i.jsx("h3",{className:"text-base font-bold",children:"No tracks matched your search"}),i.jsx("p",{className:`text-xs mt-1 max-w-sm mx-auto ${r?"text-white/50":"text-neutral-600"}`,children:'Try clearing your search query or selecting "All Tracks" to view the complete catalog.'}),i.jsx("button",{onClick:()=>{Fe(""),pe("all"),xe("playlist")},className:"mt-4 px-4 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-wider transition-all",children:"Reset Filters"})]})]})}),(()=>{const A=g||(p==="suno-unedited"?U[0]:p==="suno"?M[0]:Mt[0]);return!A||!B?null:i.jsx("aside",{className:`hidden xl:block ${_==="sm"?"xl:col-span-4 2xl:col-span-3":_==="md"?"xl:col-span-5 2xl:col-span-4":"xl:col-span-6"} sticky top-24 transition-all duration-300 flex justify-end`,children:i.jsxs("div",{id:"immersive-now-playing-stage",className:`w-full rounded-3xl border ${_==="sm"?"p-3.5 sm:p-4 max-w-[320px]":_==="md"?"p-4 sm:p-5 max-w-[400px]":"p-5 sm:p-6 max-w-[490px]"} ml-auto flex flex-col items-center justify-center backdrop-blur-xl transition-all shadow-2xl relative overflow-hidden ${r?"bg-black/60 border-white/10 text-white":"bg-white/95 border-neutral-200 text-neutral-900"}`,children:[i.jsx("div",{className:"absolute -top-10 -right-10 w-48 h-48 bg-cyan-500/15 blur-[60px] rounded-full pointer-events-none animate-pulse"}),i.jsx("div",{className:"absolute -bottom-10 -left-10 w-48 h-48 bg-purple-600/15 blur-[60px] rounded-full pointer-events-none"}),i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 w-full mb-3 z-20",children:[i.jsxs("div",{className:"flex items-center gap-1.5",children:[i.jsx("span",{className:`w-2 h-2 rounded-full ${I?"bg-cyan-400 animate-ping":"bg-white/30"}`}),i.jsx("span",{className:"text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase text-cyan-400",children:I?"Live Stage":"Now Playing"})]}),i.jsxs("div",{className:"flex items-center gap-1.5",children:[i.jsxs("div",{className:"flex items-center bg-black/50 p-0.5 rounded-xl border border-white/10 text-xs",children:[i.jsxs("button",{onClick:()=>z("video"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${q==="video"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"Watch Music Video",children:[i.jsx(Hl,{className:"w-3 h-3"}),i.jsx("span",{className:_==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Video"})]}),i.jsxs("button",{onClick:()=>z("lyrics"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${q==="lyrics"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"View Full Lyrics",children:[i.jsx(rn,{className:"w-3 h-3"}),i.jsx("span",{className:_==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Lyrics"})]}),i.jsxs("button",{onClick:()=>z("artwork"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${q==="artwork"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"View Album Art",children:[i.jsx(vo,{className:"w-3 h-3"}),i.jsx("span",{className:_==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Art"})]})]}),i.jsxs("div",{className:"flex items-center bg-black/50 p-0.5 rounded-xl border border-white/10",title:"Adjust player size & right positioning",children:[i.jsx("button",{onClick:()=>ee("sm"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${_==="sm"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Compact (Smaller & further right)","aria-label":"Set player size to small",children:"S"}),i.jsx("button",{onClick:()=>ee("md"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${_==="md"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Medium player size","aria-label":"Set player size to medium",children:"M"}),i.jsx("button",{onClick:()=>ee("lg"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${_==="lg"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Large expanded player size","aria-label":"Set player size to large",children:"L"})]})]})]}),i.jsxs("div",{className:"relative w-full mb-3.5 z-10",children:[i.jsx("div",{className:q==="video"?"block":"hidden",children:i.jsx(op,{track:A,isPlaying:I&&(g==null?void 0:g.id)===A.id,onPlay:X=>{(g==null?void 0:g.id)===X.id?k(!0):ce(X)},onPause:()=>k(!1),onEnded:()=>{const X=Rt,ie=X.findIndex(It=>It.id===A.id);ie!==-1&&ie<X.length-1?ce(X[ie+1]):X.length>0&&ce(X[0])},isDarkMode:r,size:_,volume:ae,isMuted:de,onTimeUpdate:ke,seekTarget:L,onSeekHandled:()=>J(null)})}),q==="lyrics"&&i.jsx("div",{className:"w-full p-3.5 rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-md shadow-xl",children:i.jsx(fu,{lyrics:du(A),title:A.title,artist:A.artist,isDarkMode:r,maxHeight:"max-h-[440px]"})}),q==="artwork"&&i.jsxs("div",{className:"relative w-full aspect-square group",children:[i.jsx("div",{className:"absolute inset-0 bg-cyan-500/20 blur-[50px] rounded-full animate-pulse pointer-events-none"}),i.jsxs("div",{className:"relative z-10 w-full h-full bg-gradient-to-br from-neutral-800 to-black border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center",children:[i.jsx("img",{src:A.thumbnail,alt:A.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),i.jsx("div",{className:"absolute bottom-3 right-3 text-2xl font-black text-white/25 font-mono tracking-widest pointer-events-none drop-shadow-md",children:"D-LY"}),i.jsx("div",{className:"absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center",children:i.jsx("button",{onClick:()=>{(g==null?void 0:g.id)===A.id?k(!I):ce(A)},className:"w-14 h-14 rounded-full bg-cyan-400 text-black flex items-center justify-center shadow-xl hover:scale-105 transition-transform","aria-label":"Toggle playback",children:I&&(g==null?void 0:g.id)===A.id?i.jsx(Mn,{className:"w-6 h-6 fill-current"}):i.jsx(ia,{className:"w-6 h-6 fill-current translate-x-0.5"})})})]})]})]}),i.jsxs("div",{className:"text-center w-full z-10",children:[i.jsx("h2",{className:`${_==="sm"?"text-base font-extrabold":"text-xl font-black"} mb-1 tracking-tight truncate hover:text-cyan-400 transition-colors`,title:A.title,children:A.title}),i.jsxs("p",{className:`text-cyan-400 ${_==="sm"?"text-[10px]":"text-xs"} font-bold tracking-widest uppercase mb-2.5`,children:[I&&(g==null?void 0:g.id)===A.id?"Now Playing":"Selected Track"," • #",A.index.toString().padStart(2,"0")]}),i.jsxs("div",{className:`flex gap-1 justify-center items-end ${_==="sm"?"h-5 mb-3":"h-7 mb-4"}`,children:[i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${I&&(g==null?void 0:g.id)===A.id?"h-[60%] animate-eq-1":"h-[25%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${I&&(g==null?void 0:g.id)===A.id?"h-[90%] animate-eq-2":"h-[40%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${I&&(g==null?void 0:g.id)===A.id?"h-[40%] animate-eq-3":"h-[20%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${I&&(g==null?void 0:g.id)===A.id?"h-[70%] animate-eq-4":"h-[35%]"}`}),i.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${I&&(g==null?void 0:g.id)===A.id?"h-[30%] animate-eq-2":"h-[15%]"}`})]}),i.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1.5 sm:gap-2",children:[i.jsxs("button",{onClick:()=>f(A),className:`px-3 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black ${_==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all active:scale-95`,title:"View Full Lyrics in Modal",children:[i.jsx(rn,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Lyrics"})]}),i.jsxs("button",{onClick:()=>oe(A),className:`px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 ${_==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all`,children:[i.jsx(Ht,{className:"w-3.5 h-3.5"}),i.jsx("span",{children:"Share"})]}),i.jsxs("button",{onClick:()=>ze(A),className:`px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 ${_==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all`,children:[i.jsx(ru,{className:"w-3.5 h-3.5 text-cyan-400"}),i.jsx("span",{children:"Story"})]})]})]})]})})})()]}),i.jsx(ip,{isDarkMode:r})]}),i.jsx(Qg,{currentTrack:g,playlist:Rt,allPlaylists:{youtube:Se.length>0?Se:Mt,suno:M,sunoUnedited:U},onSwitchPlaylist:A=>{d(A),A==="suno"&&Et.length>0?Ne(Et[0],"suno"):A==="suno-unedited"&&Jt.length>0?Ne(Jt[0],"suno-unedited"):A==="youtube"&&Mt.length>0&&ce(Mt[0])},currentPlaylistType:g!=null&&g.isSuno?g.sunoPlaylistKey==="suno-unedited"?"suno-unedited":"suno":"youtube",onTrackChange:A=>{if(D(A),k(!0),h(0),O(A.durationSeconds||0),A.isSuno){const ie=(A.sunoPlaylistKey==="suno-unedited"?Jt:Et).find(It=>It.id===A.id);ie&&(Oe(ie),Ue(!0))}else Ue(!1)},onOpenShare:A=>oe(A),onOpenLyrics:A=>f(A),disableInternalPlayback:B,externalCurrentTime:fe,externalDuration:T,onSeekTo:dt,onVolumeChange:ct,externalVolume:ae,externalIsMuted:de,isDarkMode:r,isPlaying:I,setIsPlaying:A=>{k(A),g!=null&&g.isSuno&&Ue(A)}}),i.jsx(Zg,{track:Ze,isOpen:!!Ze,onClose:()=>oe(null),isDarkMode:r}),i.jsx($g,{track:tt,isOpen:!!tt,onClose:()=>ze(null),isPlaying:I,isCurrentTrack:(g==null?void 0:g.id)===(tt==null?void 0:tt.id),onPlay:ce,onOpenShare:A=>oe(A),isDarkMode:r}),i.jsx(Jg,{track:Ve,isOpen:!!Ve,onClose:()=>f(null),isDarkMode:r,isPlaying:I,isCurrentTrack:(g==null?void 0:g.id)===(Ve==null?void 0:Ve.id),onPlay:ce,onOpenShare:A=>oe(A)})]})}typeof window<"u"&&(window.addEventListener("error",r=>{if(!r.message||r.message==="Script error."||r.filename&&(r.filename.includes("youtube.com")||r.filename.includes("suno.ai")))return r.preventDefault(),!0}),window.addEventListener("unhandledrejection",r=>{var x,p;if(r.reason){const d=((x=r.reason)==null?void 0:x.name)||"",B=String(((p=r.reason)==null?void 0:p.message)||r.reason||"");if(d==="AbortError"||d==="NotAllowedError"||B.includes("play()")||B.includes("interact")){r.preventDefault();return}}r.reason||r.preventDefault()}));Ky.createRoot(document.getElementById("root")).render(i.jsx(N.StrictMode,{children:i.jsx(lp,{})}));
