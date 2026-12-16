(function(){const w=document.createElement("link").relList;if(w&&w.supports&&w.supports("modulepreload"))return;for(const z of document.querySelectorAll('link[rel="modulepreload"]'))d(z);new MutationObserver(z=>{for(const U of z)if(U.type==="childList")for(const p of U.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&d(p)}).observe(document,{childList:!0,subtree:!0});function k(z){const U={};return z.integrity&&(U.integrity=z.integrity),z.referrerPolicy&&(U.referrerPolicy=z.referrerPolicy),z.crossOrigin==="use-credentials"?U.credentials="include":z.crossOrigin==="anonymous"?U.credentials="omit":U.credentials="same-origin",U}function d(z){if(z.ep)return;z.ep=!0;const U=k(z);fetch(z.href,U)}})();var Zr={exports:{}},fl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ef;function zy(){if(ef)return fl;ef=1;var r=Symbol.for("react.transitional.element"),w=Symbol.for("react.fragment");function k(d,z,U){var p=null;if(U!==void 0&&(p=""+U),z.key!==void 0&&(p=""+z.key),"key"in z){U={};for(var C in z)C!=="key"&&(U[C]=z[C])}else U=z;return z=U.ref,{$$typeof:r,type:d,key:p,ref:z!==void 0?z:null,props:U}}return fl.Fragment=w,fl.jsx=k,fl.jsxs=k,fl}var tf;function Uy(){return tf||(tf=1,Zr.exports=zy()),Zr.exports}var l=Uy(),$r={exports:{}},ie={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var af;function Vy(){if(af)return ie;af=1;var r=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),z=Symbol.for("react.profiler"),U=Symbol.for("react.consumer"),p=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),I=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),B=Symbol.for("react.activity"),V=Symbol.iterator;function $(h){return h===null||typeof h!="object"?null:(h=V&&h[V]||h["@@iterator"],typeof h=="function"?h:null)}var oe={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ne=Object.assign,De={};function Fe(h,S,O){this.props=h,this.context=S,this.refs=De,this.updater=O||oe}Fe.prototype.isReactComponent={},Fe.prototype.setState=function(h,S){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,S,"setState")},Fe.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function He(){}He.prototype=Fe.prototype;function re(h,S,O){this.props=h,this.context=S,this.refs=De,this.updater=O||oe}var qe=re.prototype=new He;qe.constructor=re,ne(qe,Fe.prototype),qe.isPureReactComponent=!0;var P=Array.isArray;function xe(){}var Z={H:null,A:null,T:null,S:null},pe=Object.prototype.hasOwnProperty;function _e(h,S,O){var H=O.ref;return{$$typeof:r,type:h,key:S,ref:H!==void 0?H:null,props:O}}function Qe(h,S){return _e(h.type,S,h.props)}function W(h){return typeof h=="object"&&h!==null&&h.$$typeof===r}function X(h){var S={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(O){return S[O]})}var ee=/\/+/g;function ze(h,S){return typeof h=="object"&&h!==null&&h.key!=null?X(""+h.key):S.toString(36)}function Ke(h){switch(h.status){case"fulfilled":return h.value;case"rejected":throw h.reason;default:switch(typeof h.status=="string"?h.then(xe,xe):(h.status="pending",h.then(function(S){h.status==="pending"&&(h.status="fulfilled",h.value=S)},function(S){h.status==="pending"&&(h.status="rejected",h.reason=S)})),h.status){case"fulfilled":return h.value;case"rejected":throw h.reason}}throw h}function j(h,S,O,H,te){var le=typeof h;(le==="undefined"||le==="boolean")&&(h=null);var K=!1;if(h===null)K=!0;else switch(le){case"bigint":case"string":case"number":K=!0;break;case"object":switch(h.$$typeof){case r:case w:K=!0;break;case q:return K=h._init,j(K(h._payload),S,O,H,te)}}if(K)return te=te(h),K=H===""?"."+ze(h,0):H,P(te)?(O="",K!=null&&(O=K.replace(ee,"$&/")+"/"),j(te,S,O,"",function(ke){return ke})):te!=null&&(W(te)&&(te=Qe(te,O+(te.key==null||h&&h.key===te.key?"":(""+te.key).replace(ee,"$&/")+"/")+K)),S.push(te)),1;K=0;var me=H===""?".":H+":";if(P(h))for(var Y=0;Y<h.length;Y++)H=h[Y],le=me+ze(H,Y),K+=j(H,S,O,le,te);else if(Y=$(h),typeof Y=="function")for(h=Y.call(h),Y=0;!(H=h.next()).done;)H=H.value,le=me+ze(H,Y++),K+=j(H,S,O,le,te);else if(le==="object"){if(typeof h.then=="function")return j(Ke(h),S,O,H,te);throw S=String(h),Error("Objects are not valid as a React child (found: "+(S==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":S)+"). If you meant to render a collection of children, use an array instead.")}return K}function D(h,S,O){if(h==null)return h;var H=[],te=0;return j(h,H,"","",function(le){return S.call(O,le,te++)}),H}function L(h){if(h._status===-1){var S=h._result;S=S(),S.then(function(O){(h._status===0||h._status===-1)&&(h._status=1,h._result=O)},function(O){(h._status===0||h._status===-1)&&(h._status=2,h._result=O)}),h._status===-1&&(h._status=0,h._result=S)}if(h._status===1)return h._result.default;throw h._result}var be=typeof reportError=="function"?reportError:function(h){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var S=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof h=="object"&&h!==null&&typeof h.message=="string"?String(h.message):String(h),error:h});if(!window.dispatchEvent(S))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",h);return}console.error(h)},de={map:D,forEach:function(h,S,O){D(h,function(){S.apply(this,arguments)},O)},count:function(h){var S=0;return D(h,function(){S++}),S},toArray:function(h){return D(h,function(S){return S})||[]},only:function(h){if(!W(h))throw Error("React.Children.only expected to receive a single React element child.");return h}};return ie.Activity=B,ie.Children=de,ie.Component=Fe,ie.Fragment=k,ie.Profiler=z,ie.PureComponent=re,ie.StrictMode=d,ie.Suspense=I,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Z,ie.__COMPILER_RUNTIME={__proto__:null,c:function(h){return Z.H.useMemoCache(h)}},ie.cache=function(h){return function(){return h.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(h,S,O){if(h==null)throw Error("The argument must be a React element, but you passed "+h+".");var H=ne({},h.props),te=h.key;if(S!=null)for(le in S.key!==void 0&&(te=""+S.key),S)!pe.call(S,le)||le==="key"||le==="__self"||le==="__source"||le==="ref"&&S.ref===void 0||(H[le]=S[le]);var le=arguments.length-2;if(le===1)H.children=O;else if(1<le){for(var K=Array(le),me=0;me<le;me++)K[me]=arguments[me+2];H.children=K}return _e(h.type,te,H)},ie.createContext=function(h){return h={$$typeof:p,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null},h.Provider=h,h.Consumer={$$typeof:U,_context:h},h},ie.createElement=function(h,S,O){var H,te={},le=null;if(S!=null)for(H in S.key!==void 0&&(le=""+S.key),S)pe.call(S,H)&&H!=="key"&&H!=="__self"&&H!=="__source"&&(te[H]=S[H]);var K=arguments.length-2;if(K===1)te.children=O;else if(1<K){for(var me=Array(K),Y=0;Y<K;Y++)me[Y]=arguments[Y+2];te.children=me}if(h&&h.defaultProps)for(H in K=h.defaultProps,K)te[H]===void 0&&(te[H]=K[H]);return _e(h,le,te)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(h){return{$$typeof:C,render:h}},ie.isValidElement=W,ie.lazy=function(h){return{$$typeof:q,_payload:{_status:-1,_result:h},_init:L}},ie.memo=function(h,S){return{$$typeof:v,type:h,compare:S===void 0?null:S}},ie.startTransition=function(h){var S=Z.T,O={};Z.T=O;try{var H=h(),te=Z.S;te!==null&&te(O,H),typeof H=="object"&&H!==null&&typeof H.then=="function"&&H.then(xe,be)}catch(le){be(le)}finally{S!==null&&O.types!==null&&(S.types=O.types),Z.T=S}},ie.unstable_useCacheRefresh=function(){return Z.H.useCacheRefresh()},ie.use=function(h){return Z.H.use(h)},ie.useActionState=function(h,S,O){return Z.H.useActionState(h,S,O)},ie.useCallback=function(h,S){return Z.H.useCallback(h,S)},ie.useContext=function(h){return Z.H.useContext(h)},ie.useDebugValue=function(){},ie.useDeferredValue=function(h,S){return Z.H.useDeferredValue(h,S)},ie.useEffect=function(h,S){return Z.H.useEffect(h,S)},ie.useEffectEvent=function(h){return Z.H.useEffectEvent(h)},ie.useId=function(){return Z.H.useId()},ie.useImperativeHandle=function(h,S,O){return Z.H.useImperativeHandle(h,S,O)},ie.useInsertionEffect=function(h,S){return Z.H.useInsertionEffect(h,S)},ie.useLayoutEffect=function(h,S){return Z.H.useLayoutEffect(h,S)},ie.useMemo=function(h,S){return Z.H.useMemo(h,S)},ie.useOptimistic=function(h,S){return Z.H.useOptimistic(h,S)},ie.useReducer=function(h,S,O){return Z.H.useReducer(h,S,O)},ie.useRef=function(h){return Z.H.useRef(h)},ie.useState=function(h){return Z.H.useState(h)},ie.useSyncExternalStore=function(h,S,O){return Z.H.useSyncExternalStore(h,S,O)},ie.useTransition=function(){return Z.H.useTransition()},ie.version="19.2.8",ie}var nf;function ou(){return nf||(nf=1,$r.exports=Vy()),$r.exports}var N=ou(),Jr={exports:{}},ml={},Pr={exports:{}},eu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var of;function Dy(){return of||(of=1,(function(r){function w(j,D){var L=j.length;j.push(D);e:for(;0<L;){var be=L-1>>>1,de=j[be];if(0<z(de,D))j[be]=D,j[L]=de,L=be;else break e}}function k(j){return j.length===0?null:j[0]}function d(j){if(j.length===0)return null;var D=j[0],L=j.pop();if(L!==D){j[0]=L;e:for(var be=0,de=j.length,h=de>>>1;be<h;){var S=2*(be+1)-1,O=j[S],H=S+1,te=j[H];if(0>z(O,L))H<de&&0>z(te,O)?(j[be]=te,j[H]=L,be=H):(j[be]=O,j[S]=L,be=S);else if(H<de&&0>z(te,L))j[be]=te,j[H]=L,be=H;else break e}}return D}function z(j,D){var L=j.sortIndex-D.sortIndex;return L!==0?L:j.id-D.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var U=performance;r.unstable_now=function(){return U.now()}}else{var p=Date,C=p.now();r.unstable_now=function(){return p.now()-C}}var I=[],v=[],q=1,B=null,V=3,$=!1,oe=!1,ne=!1,De=!1,Fe=typeof setTimeout=="function"?setTimeout:null,He=typeof clearTimeout=="function"?clearTimeout:null,re=typeof setImmediate<"u"?setImmediate:null;function qe(j){for(var D=k(v);D!==null;){if(D.callback===null)d(v);else if(D.startTime<=j)d(v),D.sortIndex=D.expirationTime,w(I,D);else break;D=k(v)}}function P(j){if(ne=!1,qe(j),!oe)if(k(I)!==null)oe=!0,xe||(xe=!0,X());else{var D=k(v);D!==null&&Ke(P,D.startTime-j)}}var xe=!1,Z=-1,pe=5,_e=-1;function Qe(){return De?!0:!(r.unstable_now()-_e<pe)}function W(){if(De=!1,xe){var j=r.unstable_now();_e=j;var D=!0;try{e:{oe=!1,ne&&(ne=!1,He(Z),Z=-1),$=!0;var L=V;try{t:{for(qe(j),B=k(I);B!==null&&!(B.expirationTime>j&&Qe());){var be=B.callback;if(typeof be=="function"){B.callback=null,V=B.priorityLevel;var de=be(B.expirationTime<=j);if(j=r.unstable_now(),typeof de=="function"){B.callback=de,qe(j),D=!0;break t}B===k(I)&&d(I),qe(j)}else d(I);B=k(I)}if(B!==null)D=!0;else{var h=k(v);h!==null&&Ke(P,h.startTime-j),D=!1}}break e}finally{B=null,V=L,$=!1}D=void 0}}finally{D?X():xe=!1}}}var X;if(typeof re=="function")X=function(){re(W)};else if(typeof MessageChannel<"u"){var ee=new MessageChannel,ze=ee.port2;ee.port1.onmessage=W,X=function(){ze.postMessage(null)}}else X=function(){Fe(W,0)};function Ke(j,D){Z=Fe(function(){j(r.unstable_now())},D)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(j){j.callback=null},r.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):pe=0<j?Math.floor(1e3/j):5},r.unstable_getCurrentPriorityLevel=function(){return V},r.unstable_next=function(j){switch(V){case 1:case 2:case 3:var D=3;break;default:D=V}var L=V;V=D;try{return j()}finally{V=L}},r.unstable_requestPaint=function(){De=!0},r.unstable_runWithPriority=function(j,D){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var L=V;V=j;try{return D()}finally{V=L}},r.unstable_scheduleCallback=function(j,D,L){var be=r.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?be+L:be):L=be,j){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=L+de,j={id:q++,callback:D,priorityLevel:j,startTime:L,expirationTime:de,sortIndex:-1},L>be?(j.sortIndex=L,w(v,j),k(I)===null&&j===k(v)&&(ne?(He(Z),Z=-1):ne=!0,Ke(P,L-be))):(j.sortIndex=de,w(I,j),oe||$||(oe=!0,xe||(xe=!0,X()))),j},r.unstable_shouldYield=Qe,r.unstable_wrapCallback=function(j){var D=V;return function(){var L=V;V=D;try{return j.apply(this,arguments)}finally{V=L}}}})(eu)),eu}var lf;function _y(){return lf||(lf=1,Pr.exports=Dy()),Pr.exports}var tu={exports:{}},pt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sf;function Oy(){if(sf)return pt;sf=1;var r=ou();function w(I){var v="https://react.dev/errors/"+I;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var q=2;q<arguments.length;q++)v+="&args[]="+encodeURIComponent(arguments[q])}return"Minified React error #"+I+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function k(){}var d={d:{f:k,r:function(){throw Error(w(522))},D:k,C:k,L:k,m:k,X:k,S:k,M:k},p:0,findDOMNode:null},z=Symbol.for("react.portal");function U(I,v,q){var B=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:z,key:B==null?null:""+B,children:I,containerInfo:v,implementation:q}}var p=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function C(I,v){if(I==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return pt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,pt.createPortal=function(I,v){var q=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(w(299));return U(I,v,null,q)},pt.flushSync=function(I){var v=p.T,q=d.p;try{if(p.T=null,d.p=2,I)return I()}finally{p.T=v,d.p=q,d.d.f()}},pt.preconnect=function(I,v){typeof I=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,d.d.C(I,v))},pt.prefetchDNS=function(I){typeof I=="string"&&d.d.D(I)},pt.preinit=function(I,v){if(typeof I=="string"&&v&&typeof v.as=="string"){var q=v.as,B=C(q,v.crossOrigin),V=typeof v.integrity=="string"?v.integrity:void 0,$=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;q==="style"?d.d.S(I,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:B,integrity:V,fetchPriority:$}):q==="script"&&d.d.X(I,{crossOrigin:B,integrity:V,fetchPriority:$,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},pt.preinitModule=function(I,v){if(typeof I=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var q=C(v.as,v.crossOrigin);d.d.M(I,{crossOrigin:q,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0})}}else v==null&&d.d.M(I)},pt.preload=function(I,v){if(typeof I=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var q=v.as,B=C(q,v.crossOrigin);d.d.L(I,q,{crossOrigin:B,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},pt.preloadModule=function(I,v){if(typeof I=="string")if(v){var q=C(v.as,v.crossOrigin);d.d.m(I,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:q,integrity:typeof v.integrity=="string"?v.integrity:void 0})}else d.d.m(I)},pt.requestFormReset=function(I){d.d.r(I)},pt.unstable_batchedUpdates=function(I,v){return I(v)},pt.useFormState=function(I,v,q){return p.H.useFormState(I,v,q)},pt.useFormStatus=function(){return p.H.useHostTransitionStatus()},pt.version="19.2.8",pt}var rf;function Ry(){if(rf)return tu.exports;rf=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(w){console.error(w)}}return r(),tu.exports=Oy(),tu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uf;function Hy(){if(uf)return ml;uf=1;var r=_y(),w=ou(),k=Ry();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function z(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function U(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function p(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function C(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function I(e){if(U(e)!==e)throw Error(d(188))}function v(e){var t=e.alternate;if(!t){if(t=U(e),t===null)throw Error(d(188));return t!==e?null:e}for(var a=e,n=t;;){var o=a.return;if(o===null)break;var i=o.alternate;if(i===null){if(n=o.return,n!==null){a=n;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===a)return I(o),e;if(i===n)return I(o),t;i=i.sibling}throw Error(d(188))}if(a.return!==n.return)a=o,n=i;else{for(var s=!1,u=o.child;u;){if(u===a){s=!0,a=o,n=i;break}if(u===n){s=!0,n=o,a=i;break}u=u.sibling}if(!s){for(u=i.child;u;){if(u===a){s=!0,a=i,n=o;break}if(u===n){s=!0,n=i,a=o;break}u=u.sibling}if(!s)throw Error(d(189))}}if(a.alternate!==n)throw Error(d(190))}if(a.tag!==3)throw Error(d(188));return a.stateNode.current===a?e:t}function q(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=q(e),t!==null)return t;e=e.sibling}return null}var B=Object.assign,V=Symbol.for("react.element"),$=Symbol.for("react.transitional.element"),oe=Symbol.for("react.portal"),ne=Symbol.for("react.fragment"),De=Symbol.for("react.strict_mode"),Fe=Symbol.for("react.profiler"),He=Symbol.for("react.consumer"),re=Symbol.for("react.context"),qe=Symbol.for("react.forward_ref"),P=Symbol.for("react.suspense"),xe=Symbol.for("react.suspense_list"),Z=Symbol.for("react.memo"),pe=Symbol.for("react.lazy"),_e=Symbol.for("react.activity"),Qe=Symbol.for("react.memo_cache_sentinel"),W=Symbol.iterator;function X(e){return e===null||typeof e!="object"?null:(e=W&&e[W]||e["@@iterator"],typeof e=="function"?e:null)}var ee=Symbol.for("react.client.reference");function ze(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ee?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ne:return"Fragment";case Fe:return"Profiler";case De:return"StrictMode";case P:return"Suspense";case xe:return"SuspenseList";case _e:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case oe:return"Portal";case re:return e.displayName||"Context";case He:return(e._context.displayName||"Context")+".Consumer";case qe:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Z:return t=e.displayName||null,t!==null?t:ze(e.type)||"Memo";case pe:t=e._payload,e=e._init;try{return ze(e(t))}catch{}}return null}var Ke=Array.isArray,j=w.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=k.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L={pending:!1,data:null,method:null,action:null},be=[],de=-1;function h(e){return{current:e}}function S(e){0>de||(e.current=be[de],be[de]=null,de--)}function O(e,t){de++,be[de]=e.current,e.current=t}var H=h(null),te=h(null),le=h(null),K=h(null);function me(e,t){switch(O(le,t),O(te,e),O(H,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Ih(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Ih(t),e=jh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}S(H),O(H,e)}function Y(){S(H),S(te),S(le)}function ke(e){e.memoizedState!==null&&O(K,e);var t=H.current,a=jh(t,e.type);t!==a&&(O(te,e),O(H,a))}function dt(e){te.current===e&&(S(H),S(te)),K.current===e&&(S(K),ul._currentValue=L)}var Le,Se;function ce(e){if(Le===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Le=t&&t[1]||"",Se=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Le+e+Se}var rt=!1;function Ht(e,t){if(!e||rt)return"";rt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var M=function(){throw Error()};if(Object.defineProperty(M.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(M,[])}catch(x){var b=x}Reflect.construct(e,[],M)}else{try{M.call()}catch(x){b=x}e.call(M.prototype)}}else{try{throw Error()}catch(x){b=x}(M=e())&&typeof M.catch=="function"&&M.catch(function(){})}}catch(x){if(x&&b&&typeof x.stack=="string")return[x.stack,b.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),s=i[0],u=i[1];if(s&&u){var c=s.split(`
`),g=u.split(`
`);for(o=n=0;n<c.length&&!c[n].includes("DetermineComponentFrameRoot");)n++;for(;o<g.length&&!g[o].includes("DetermineComponentFrameRoot");)o++;if(n===c.length||o===g.length)for(n=c.length-1,o=g.length-1;1<=n&&0<=o&&c[n]!==g[o];)o--;for(;1<=n&&0<=o;n--,o--)if(c[n]!==g[o]){if(n!==1||o!==1)do if(n--,o--,0>o||c[n]!==g[o]){var A=`
`+c[n].replace(" at new "," at ");return e.displayName&&A.includes("<anonymous>")&&(A=A.replace("<anonymous>",e.displayName)),A}while(1<=n&&0<=o);break}}}finally{rt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ce(a):""}function bt(e,t){switch(e.tag){case 26:case 27:case 5:return ce(e.type);case 16:return ce("Lazy");case 13:return e.child!==t&&t!==null?ce("Suspense Fallback"):ce("Suspense");case 19:return ce("SuspenseList");case 0:case 15:return Ht(e.type,!1);case 11:return Ht(e.type.render,!1);case 1:return Ht(e.type,!0);case 31:return ce("Activity");default:return""}}function T(e){try{var t="",a=null;do t+=bt(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Q=Object.prototype.hasOwnProperty,je=r.unstable_scheduleCallback,qt=r.unstable_cancelCallback,bo=r.unstable_shouldYield,pl=r.unstable_requestPaint,gt=r.unstable_now,Tn=r.unstable_getCurrentPriorityLevel,En=r.unstable_ImmediatePriority,Ue=r.unstable_UserBlockingPriority,rn=r.unstable_NormalPriority,bl=r.unstable_LowPriority,Mn=r.unstable_IdlePriority,wo=r.log,vo=r.unstable_setDisableYieldValue,ha=null,wt=null;function la(e){if(typeof wo=="function"&&vo(e),wt&&typeof wt.setStrictMode=="function")try{wt.setStrictMode(ha,e)}catch{}}var vt=Math.clz32?Math.clz32:xl,wl=Math.log,vl=Math.LN2;function xl(e){return e>>>=0,e===0?32:31-(wl(e)/vl|0)|0}var za=256,fa=262144,Yn=4194304;function ia(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function un(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var o=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var u=n&134217727;return u!==0?(n=u&~i,n!==0?o=ia(n):(s&=u,s!==0?o=ia(s):a||(a=u&~e,a!==0&&(o=ia(a))))):(u=n&~i,u!==0?o=ia(u):s!==0?o=ia(s):a||(a=n&~e,a!==0&&(o=ia(a)))),o===0?0:t!==0&&t!==o&&(t&i)===0&&(i=o&-o,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:o}function Ua(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ri(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xo(){var e=Yn;return Yn<<=1,(Yn&62914560)===0&&(Yn=4194304),e}function ko(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function _(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function R(e,t,a,n,o,i){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var u=e.entanglements,c=e.expirationTimes,g=e.hiddenUpdates;for(a=s&~a;0<a;){var A=31-vt(a),M=1<<A;u[A]=0,c[A]=-1;var b=g[A];if(b!==null)for(g[A]=null,A=0;A<b.length;A++){var x=b[A];x!==null&&(x.lane&=-536870913)}a&=~M}n!==0&&we(e,n,0),i!==0&&o===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function we(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-vt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function Oe(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-vt(a),o=1<<n;o&t|e[n]&t&&(e[n]|=t),a&=~o}}function Pt(e,t){var a=t&-t;return a=(a&42)!==0?1:sa(a),(a&(e.suspendedLanes|t))!==0?0:a}function sa(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function it(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Bt(){var e=D.p;return e!==0?e:(e=window.event,e===void 0?32:Kh(e.type))}function Io(e,t){var a=D.p;try{return D.p=e,t()}finally{D.p=a}}var ea=Math.random().toString(36).slice(2),Je="__reactFiber$"+ea,xt="__reactProps$"+ea,Bn="__reactContainer$"+ea,Hi="__reactEvents$"+ea,If="__reactListeners$"+ea,jf="__reactHandles$"+ea,cu="__reactResources$"+ea,jo="__reactMarker$"+ea;function qi(e){delete e[Je],delete e[xt],delete e[Hi],delete e[If],delete e[jf]}function Cn(e){var t=e[Je];if(t)return t;for(var a=e.parentNode;a;){if(t=a[Bn]||a[Je]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Yh(e);e!==null;){if(a=e[Je])return a;e=Yh(e)}return t}e=a,a=e.parentNode}return null}function zn(e){if(e=e[Je]||e[Bn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function No(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function Un(e){var t=e[cu];return t||(t=e[cu]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ut(e){e[jo]=!0}var du=new Set,hu={};function cn(e,t){Vn(e,t),Vn(e+"Capture",t)}function Vn(e,t){for(hu[e]=t,e=0;e<t.length;e++)du.add(t[e])}var Nf=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),fu={},mu={};function Af(e){return Q.call(mu,e)?!0:Q.call(fu,e)?!1:Nf.test(e)?mu[e]=!0:(fu[e]=!0,!1)}function kl(e,t,a){if(Af(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Il(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function ma(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}function Lt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function yu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Sf(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(s){a=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Li(e){if(!e._valueTracker){var t=yu(e)?"checked":"value";e._valueTracker=Sf(e,t,""+e[t])}}function gu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=yu(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function jl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Tf=/[\n"\\]/g;function Gt(e){return e.replace(Tf,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Gi(e,t,a,n,o,i,s,u){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Lt(t)):e.value!==""+Lt(t)&&(e.value=""+Lt(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?Wi(e,s,Lt(t)):a!=null?Wi(e,s,Lt(a)):n!=null&&e.removeAttribute("value"),o==null&&i!=null&&(e.defaultChecked=!!i),o!=null&&(e.checked=o&&typeof o!="function"&&typeof o!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.name=""+Lt(u):e.removeAttribute("name")}function pu(e,t,a,n,o,i,s,u){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Li(e);return}a=a!=null?""+Lt(a):"",t=t!=null?""+Lt(t):a,u||t===e.value||(e.value=t),e.defaultValue=t}n=n??o,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=u?e.checked:!!n,e.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Li(e)}function Wi(e,t,a){t==="number"&&jl(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Dn(e,t,a,n){if(e=e.options,t){t={};for(var o=0;o<a.length;o++)t["$"+a[o]]=!0;for(a=0;a<e.length;a++)o=t.hasOwnProperty("$"+e[a].value),e[a].selected!==o&&(e[a].selected=o),o&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Lt(a),t=null,o=0;o<e.length;o++){if(e[o].value===a){e[o].selected=!0,n&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function bu(e,t,a){if(t!=null&&(t=""+Lt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Lt(a):""}function wu(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(d(92));if(Ke(n)){if(1<n.length)throw Error(d(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=Lt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),Li(e)}function _n(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Ef=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function vu(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Ef.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function xu(e,t,a){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var o in t)n=t[o],t.hasOwnProperty(o)&&a[o]!==n&&vu(e,o,n)}else for(var i in t)t.hasOwnProperty(i)&&vu(e,i,t[i])}function Fi(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mf=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Yf=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Nl(e){return Yf.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ya(){}var Ki=null;function Xi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var On=null,Rn=null;function ku(e){var t=zn(e);if(t&&(e=t.stateNode)){var a=e[xt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Gi(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Gt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var o=n[xt]||null;if(!o)throw Error(d(90));Gi(n,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&gu(n)}break e;case"textarea":bu(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Dn(e,!!a.multiple,t,!1)}}}var Qi=!1;function Iu(e,t,a){if(Qi)return e(t,a);Qi=!0;try{var n=e(t);return n}finally{if(Qi=!1,(On!==null||Rn!==null)&&(hi(),On&&(t=On,e=Rn,Rn=On=null,ku(t),e)))for(t=0;t<e.length;t++)ku(e[t])}}function Ao(e,t){var a=e.stateNode;if(a===null)return null;var n=a[xt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(d(231,t,typeof a));return a}var ga=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zi=!1;if(ga)try{var So={};Object.defineProperty(So,"passive",{get:function(){Zi=!0}}),window.addEventListener("test",So,So),window.removeEventListener("test",So,So)}catch{Zi=!1}var Va=null,$i=null,Al=null;function ju(){if(Al)return Al;var e,t=$i,a=t.length,n,o="value"in Va?Va.value:Va.textContent,i=o.length;for(e=0;e<a&&t[e]===o[e];e++);var s=a-e;for(n=1;n<=s&&t[a-n]===o[i-n];n++);return Al=o.slice(e,1<n?1-n:void 0)}function Sl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Tl(){return!0}function Nu(){return!1}function Nt(e){function t(a,n,o,i,s){this._reactName=a,this._targetInst=o,this.type=n,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(a=e[u],this[u]=a?a(i):i[u]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Tl:Nu,this.isPropagationStopped=Nu,this}return B(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Tl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Tl)},persist:function(){},isPersistent:Tl}),t}var dn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},El=Nt(dn),To=B({},dn,{view:0,detail:0}),Bf=Nt(To),Ji,Pi,Eo,Ml=B({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ts,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Eo&&(Eo&&e.type==="mousemove"?(Ji=e.screenX-Eo.screenX,Pi=e.screenY-Eo.screenY):Pi=Ji=0,Eo=e),Ji)},movementY:function(e){return"movementY"in e?e.movementY:Pi}}),Au=Nt(Ml),Cf=B({},Ml,{dataTransfer:0}),zf=Nt(Cf),Uf=B({},To,{relatedTarget:0}),es=Nt(Uf),Vf=B({},dn,{animationName:0,elapsedTime:0,pseudoElement:0}),Df=Nt(Vf),_f=B({},dn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Of=Nt(_f),Rf=B({},dn,{data:0}),Su=Nt(Rf),Hf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Lf[e])?!!t[e]:!1}function ts(){return Gf}var Wf=B({},To,{key:function(e){if(e.key){var t=Hf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Sl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?qf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ts,charCode:function(e){return e.type==="keypress"?Sl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Sl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ff=Nt(Wf),Kf=B({},Ml,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tu=Nt(Kf),Xf=B({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ts}),Qf=Nt(Xf),Zf=B({},dn,{propertyName:0,elapsedTime:0,pseudoElement:0}),$f=Nt(Zf),Jf=B({},Ml,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Pf=Nt(Jf),em=B({},dn,{newState:0,oldState:0}),tm=Nt(em),am=[9,13,27,32],as=ga&&"CompositionEvent"in window,Mo=null;ga&&"documentMode"in document&&(Mo=document.documentMode);var nm=ga&&"TextEvent"in window&&!Mo,Eu=ga&&(!as||Mo&&8<Mo&&11>=Mo),Mu=" ",Yu=!1;function Bu(e,t){switch(e){case"keyup":return am.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Hn=!1;function om(e,t){switch(e){case"compositionend":return Cu(t);case"keypress":return t.which!==32?null:(Yu=!0,Mu);case"textInput":return e=t.data,e===Mu&&Yu?null:e;default:return null}}function lm(e,t){if(Hn)return e==="compositionend"||!as&&Bu(e,t)?(e=ju(),Al=$i=Va=null,Hn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Eu&&t.locale!=="ko"?null:t.data;default:return null}}var im={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!im[e.type]:t==="textarea"}function Uu(e,t,a,n){On?Rn?Rn.push(n):Rn=[n]:On=n,t=wi(t,"onChange"),0<t.length&&(a=new El("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Yo=null,Bo=null;function sm(e){ph(e,0)}function Yl(e){var t=No(e);if(gu(t))return e}function Vu(e,t){if(e==="change")return t}var Du=!1;if(ga){var ns;if(ga){var os="oninput"in document;if(!os){var _u=document.createElement("div");_u.setAttribute("oninput","return;"),os=typeof _u.oninput=="function"}ns=os}else ns=!1;Du=ns&&(!document.documentMode||9<document.documentMode)}function Ou(){Yo&&(Yo.detachEvent("onpropertychange",Ru),Bo=Yo=null)}function Ru(e){if(e.propertyName==="value"&&Yl(Bo)){var t=[];Uu(t,Bo,e,Xi(e)),Iu(sm,t)}}function rm(e,t,a){e==="focusin"?(Ou(),Yo=t,Bo=a,Yo.attachEvent("onpropertychange",Ru)):e==="focusout"&&Ou()}function um(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yl(Bo)}function cm(e,t){if(e==="click")return Yl(t)}function dm(e,t){if(e==="input"||e==="change")return Yl(t)}function hm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ct=typeof Object.is=="function"?Object.is:hm;function Co(e,t){if(Ct(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var o=a[n];if(!Q.call(t,o)||!Ct(e[o],t[o]))return!1}return!0}function Hu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qu(e,t){var a=Hu(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Hu(a)}}function Lu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Lu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Gu(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=jl(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=jl(e.document)}return t}function ls(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var fm=ga&&"documentMode"in document&&11>=document.documentMode,qn=null,is=null,zo=null,ss=!1;function Wu(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;ss||qn==null||qn!==jl(n)||(n=qn,"selectionStart"in n&&ls(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),zo&&Co(zo,n)||(zo=n,n=wi(is,"onSelect"),0<n.length&&(t=new El("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=qn)))}function hn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Ln={animationend:hn("Animation","AnimationEnd"),animationiteration:hn("Animation","AnimationIteration"),animationstart:hn("Animation","AnimationStart"),transitionrun:hn("Transition","TransitionRun"),transitionstart:hn("Transition","TransitionStart"),transitioncancel:hn("Transition","TransitionCancel"),transitionend:hn("Transition","TransitionEnd")},rs={},Fu={};ga&&(Fu=document.createElement("div").style,"AnimationEvent"in window||(delete Ln.animationend.animation,delete Ln.animationiteration.animation,delete Ln.animationstart.animation),"TransitionEvent"in window||delete Ln.transitionend.transition);function fn(e){if(rs[e])return rs[e];if(!Ln[e])return e;var t=Ln[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Fu)return rs[e]=t[a];return e}var Ku=fn("animationend"),Xu=fn("animationiteration"),Qu=fn("animationstart"),mm=fn("transitionrun"),ym=fn("transitionstart"),gm=fn("transitioncancel"),Zu=fn("transitionend"),$u=new Map,us="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");us.push("scrollEnd");function ta(e,t){$u.set(e,t),cn(t,[e])}var Bl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Wt=[],Gn=0,cs=0;function Cl(){for(var e=Gn,t=cs=Gn=0;t<e;){var a=Wt[t];Wt[t++]=null;var n=Wt[t];Wt[t++]=null;var o=Wt[t];Wt[t++]=null;var i=Wt[t];if(Wt[t++]=null,n!==null&&o!==null){var s=n.pending;s===null?o.next=o:(o.next=s.next,s.next=o),n.pending=o}i!==0&&Ju(a,o,i)}}function zl(e,t,a,n){Wt[Gn++]=e,Wt[Gn++]=t,Wt[Gn++]=a,Wt[Gn++]=n,cs|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function ds(e,t,a,n){return zl(e,t,a,n),Ul(e)}function mn(e,t){return zl(e,null,null,t),Ul(e)}function Ju(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var o=!1,i=e.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(o=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,o&&t!==null&&(o=31-vt(a),e=i.hiddenUpdates,n=e[o],n===null?e[o]=[t]:n.push(t),t.lane=a|536870912),i):null}function Ul(e){if(50<al)throw al=0,vr=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Wn={};function pm(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function zt(e,t,a,n){return new pm(e,t,a,n)}function hs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function pa(e,t){var a=e.alternate;return a===null?(a=zt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Pu(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Vl(e,t,a,n,o,i){var s=0;if(n=e,typeof e=="function")hs(e)&&(s=1);else if(typeof e=="string")s=ky(e,a,H.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case _e:return e=zt(31,a,t,o),e.elementType=_e,e.lanes=i,e;case ne:return yn(a.children,o,i,t);case De:s=8,o|=24;break;case Fe:return e=zt(12,a,t,o|2),e.elementType=Fe,e.lanes=i,e;case P:return e=zt(13,a,t,o),e.elementType=P,e.lanes=i,e;case xe:return e=zt(19,a,t,o),e.elementType=xe,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case re:s=10;break e;case He:s=9;break e;case qe:s=11;break e;case Z:s=14;break e;case pe:s=16,n=null;break e}s=29,a=Error(d(130,e===null?"null":typeof e,"")),n=null}return t=zt(s,a,t,o),t.elementType=e,t.type=n,t.lanes=i,t}function yn(e,t,a,n){return e=zt(7,e,n,t),e.lanes=a,e}function fs(e,t,a){return e=zt(6,e,null,t),e.lanes=a,e}function ec(e){var t=zt(18,null,null,0);return t.stateNode=e,t}function ms(e,t,a){return t=zt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var tc=new WeakMap;function Ft(e,t){if(typeof e=="object"&&e!==null){var a=tc.get(e);return a!==void 0?a:(t={value:e,source:t,stack:T(t)},tc.set(e,t),t)}return{value:e,source:t,stack:T(t)}}var Fn=[],Kn=0,Dl=null,Uo=0,Kt=[],Xt=0,Da=null,ra=1,ua="";function ba(e,t){Fn[Kn++]=Uo,Fn[Kn++]=Dl,Dl=e,Uo=t}function ac(e,t,a){Kt[Xt++]=ra,Kt[Xt++]=ua,Kt[Xt++]=Da,Da=e;var n=ra;e=ua;var o=32-vt(n)-1;n&=~(1<<o),a+=1;var i=32-vt(t)+o;if(30<i){var s=o-o%5;i=(n&(1<<s)-1).toString(32),n>>=s,o-=s,ra=1<<32-vt(t)+o|a<<o|n,ua=i+e}else ra=1<<i|a<<o|n,ua=e}function ys(e){e.return!==null&&(ba(e,1),ac(e,1,0))}function gs(e){for(;e===Dl;)Dl=Fn[--Kn],Fn[Kn]=null,Uo=Fn[--Kn],Fn[Kn]=null;for(;e===Da;)Da=Kt[--Xt],Kt[Xt]=null,ua=Kt[--Xt],Kt[Xt]=null,ra=Kt[--Xt],Kt[Xt]=null}function nc(e,t){Kt[Xt++]=ra,Kt[Xt++]=ua,Kt[Xt++]=Da,ra=t.id,ua=t.overflow,Da=e}var ht=null,Ge=null,ve=!1,_a=null,Qt=!1,ps=Error(d(519));function Oa(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vo(Ft(t,e)),ps}function oc(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[Je]=e,t[xt]=n,a){case"dialog":fe("cancel",t),fe("close",t);break;case"iframe":case"object":case"embed":fe("load",t);break;case"video":case"audio":for(a=0;a<ol.length;a++)fe(ol[a],t);break;case"source":fe("error",t);break;case"img":case"image":case"link":fe("error",t),fe("load",t);break;case"details":fe("toggle",t);break;case"input":fe("invalid",t),pu(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":fe("invalid",t);break;case"textarea":fe("invalid",t),wu(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||xh(t.textContent,a)?(n.popover!=null&&(fe("beforetoggle",t),fe("toggle",t)),n.onScroll!=null&&fe("scroll",t),n.onScrollEnd!=null&&fe("scrollend",t),n.onClick!=null&&(t.onclick=ya),t=!0):t=!1,t||Oa(e,!0)}function lc(e){for(ht=e.return;ht;)switch(ht.tag){case 5:case 31:case 13:Qt=!1;return;case 27:case 3:Qt=!0;return;default:ht=ht.return}}function Xn(e){if(e!==ht)return!1;if(!ve)return lc(e),ve=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Ur(e.type,e.memoizedProps)),a=!a),a&&Ge&&Oa(e),lc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Ge=Mh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Ge=Mh(e)}else t===27?(t=Ge,Pa(e.type)?(e=Rr,Rr=null,Ge=e):Ge=t):Ge=ht?$t(e.stateNode.nextSibling):null;return!0}function gn(){Ge=ht=null,ve=!1}function bs(){var e=_a;return e!==null&&(Et===null?Et=e:Et.push.apply(Et,e),_a=null),e}function Vo(e){_a===null?_a=[e]:_a.push(e)}var ws=h(null),pn=null,wa=null;function Ra(e,t,a){O(ws,t._currentValue),t._currentValue=a}function va(e){e._currentValue=ws.current,S(ws)}function vs(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function xs(e,t,a,n){var o=e.child;for(o!==null&&(o.return=e);o!==null;){var i=o.dependencies;if(i!==null){var s=o.child;i=i.firstContext;e:for(;i!==null;){var u=i;i=o;for(var c=0;c<t.length;c++)if(u.context===t[c]){i.lanes|=a,u=i.alternate,u!==null&&(u.lanes|=a),vs(i.return,a,e),n||(s=null);break e}i=u.next}}else if(o.tag===18){if(s=o.return,s===null)throw Error(d(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),vs(s,a,e),s=null}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===e){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}}function Qn(e,t,a,n){e=null;for(var o=t,i=!1;o!==null;){if(!i){if((o.flags&524288)!==0)i=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var s=o.alternate;if(s===null)throw Error(d(387));if(s=s.memoizedProps,s!==null){var u=o.type;Ct(o.pendingProps.value,s.value)||(e!==null?e.push(u):e=[u])}}else if(o===K.current){if(s=o.alternate,s===null)throw Error(d(387));s.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(e!==null?e.push(ul):e=[ul])}o=o.return}e!==null&&xs(t,e,a,n),t.flags|=262144}function _l(e){for(e=e.firstContext;e!==null;){if(!Ct(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function bn(e){pn=e,wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ft(e){return ic(pn,e)}function Ol(e,t){return pn===null&&bn(e),ic(e,t)}function ic(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},wa===null){if(e===null)throw Error(d(308));wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wa=wa.next=t;return a}var bm=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},wm=r.unstable_scheduleCallback,vm=r.unstable_NormalPriority,at={$$typeof:re,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ks(){return{controller:new bm,data:new Map,refCount:0}}function Do(e){e.refCount--,e.refCount===0&&wm(vm,function(){e.controller.abort()})}var _o=null,Is=0,Zn=0,$n=null;function xm(e,t){if(_o===null){var a=_o=[];Is=0,Zn=Ar(),$n={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Is++,t.then(sc,sc),t}function sc(){if(--Is===0&&_o!==null){$n!==null&&($n.status="fulfilled");var e=_o;_o=null,Zn=0,$n=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function km(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(o){a.push(o)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var o=0;o<a.length;o++)(0,a[o])(t)},function(o){for(n.status="rejected",n.reason=o,o=0;o<a.length;o++)(0,a[o])(void 0)}),n}var rc=j.S;j.S=function(e,t){Wd=gt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&xm(e,t),rc!==null&&rc(e,t)};var wn=h(null);function js(){var e=wn.current;return e!==null?e:Ve.pooledCache}function Rl(e,t){t===null?O(wn,wn.current):O(wn,t.pool)}function uc(){var e=js();return e===null?null:{parent:at._currentValue,pool:e}}var Jn=Error(d(460)),Ns=Error(d(474)),Hl=Error(d(542)),ql={then:function(){}};function cc(e){return e=e.status,e==="fulfilled"||e==="rejected"}function dc(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(ya,ya),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,fc(e),e;default:if(typeof t.status=="string")t.then(ya,ya);else{if(e=Ve,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var o=t;o.status="fulfilled",o.value=n}},function(n){if(t.status==="pending"){var o=t;o.status="rejected",o.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,fc(e),e}throw xn=t,Jn}}function vn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(xn=a,Jn):a}}var xn=null;function hc(){if(xn===null)throw Error(d(459));var e=xn;return xn=null,e}function fc(e){if(e===Jn||e===Hl)throw Error(d(483))}var Pn=null,Oo=0;function Ll(e){var t=Oo;return Oo+=1,Pn===null&&(Pn=[]),dc(Pn,e,t)}function Ro(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Gl(e,t){throw t.$$typeof===V?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function mc(e){function t(m,f){if(e){var y=m.deletions;y===null?(m.deletions=[f],m.flags|=16):y.push(f)}}function a(m,f){if(!e)return null;for(;f!==null;)t(m,f),f=f.sibling;return null}function n(m){for(var f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function o(m,f){return m=pa(m,f),m.index=0,m.sibling=null,m}function i(m,f,y){return m.index=y,e?(y=m.alternate,y!==null?(y=y.index,y<f?(m.flags|=67108866,f):y):(m.flags|=67108866,f)):(m.flags|=1048576,f)}function s(m){return e&&m.alternate===null&&(m.flags|=67108866),m}function u(m,f,y,E){return f===null||f.tag!==6?(f=fs(y,m.mode,E),f.return=m,f):(f=o(f,y),f.return=m,f)}function c(m,f,y,E){var J=y.type;return J===ne?A(m,f,y.props.children,E,y.key):f!==null&&(f.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===pe&&vn(J)===f.type)?(f=o(f,y.props),Ro(f,y),f.return=m,f):(f=Vl(y.type,y.key,y.props,null,m.mode,E),Ro(f,y),f.return=m,f)}function g(m,f,y,E){return f===null||f.tag!==4||f.stateNode.containerInfo!==y.containerInfo||f.stateNode.implementation!==y.implementation?(f=ms(y,m.mode,E),f.return=m,f):(f=o(f,y.children||[]),f.return=m,f)}function A(m,f,y,E,J){return f===null||f.tag!==7?(f=yn(y,m.mode,E,J),f.return=m,f):(f=o(f,y),f.return=m,f)}function M(m,f,y){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=fs(""+f,m.mode,y),f.return=m,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case $:return y=Vl(f.type,f.key,f.props,null,m.mode,y),Ro(y,f),y.return=m,y;case oe:return f=ms(f,m.mode,y),f.return=m,f;case pe:return f=vn(f),M(m,f,y)}if(Ke(f)||X(f))return f=yn(f,m.mode,y,null),f.return=m,f;if(typeof f.then=="function")return M(m,Ll(f),y);if(f.$$typeof===re)return M(m,Ol(m,f),y);Gl(m,f)}return null}function b(m,f,y,E){var J=f!==null?f.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return J!==null?null:u(m,f,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case $:return y.key===J?c(m,f,y,E):null;case oe:return y.key===J?g(m,f,y,E):null;case pe:return y=vn(y),b(m,f,y,E)}if(Ke(y)||X(y))return J!==null?null:A(m,f,y,E,null);if(typeof y.then=="function")return b(m,f,Ll(y),E);if(y.$$typeof===re)return b(m,f,Ol(m,y),E);Gl(m,y)}return null}function x(m,f,y,E,J){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return m=m.get(y)||null,u(f,m,""+E,J);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case $:return m=m.get(E.key===null?y:E.key)||null,c(f,m,E,J);case oe:return m=m.get(E.key===null?y:E.key)||null,g(f,m,E,J);case pe:return E=vn(E),x(m,f,y,E,J)}if(Ke(E)||X(E))return m=m.get(y)||null,A(f,m,E,J,null);if(typeof E.then=="function")return x(m,f,y,Ll(E),J);if(E.$$typeof===re)return x(m,f,y,Ol(f,E),J);Gl(f,E)}return null}function G(m,f,y,E){for(var J=null,Ne=null,F=f,ue=f=0,ge=null;F!==null&&ue<y.length;ue++){F.index>ue?(ge=F,F=null):ge=F.sibling;var Ae=b(m,F,y[ue],E);if(Ae===null){F===null&&(F=ge);break}e&&F&&Ae.alternate===null&&t(m,F),f=i(Ae,f,ue),Ne===null?J=Ae:Ne.sibling=Ae,Ne=Ae,F=ge}if(ue===y.length)return a(m,F),ve&&ba(m,ue),J;if(F===null){for(;ue<y.length;ue++)F=M(m,y[ue],E),F!==null&&(f=i(F,f,ue),Ne===null?J=F:Ne.sibling=F,Ne=F);return ve&&ba(m,ue),J}for(F=n(F);ue<y.length;ue++)ge=x(F,m,ue,y[ue],E),ge!==null&&(e&&ge.alternate!==null&&F.delete(ge.key===null?ue:ge.key),f=i(ge,f,ue),Ne===null?J=ge:Ne.sibling=ge,Ne=ge);return e&&F.forEach(function(on){return t(m,on)}),ve&&ba(m,ue),J}function ae(m,f,y,E){if(y==null)throw Error(d(151));for(var J=null,Ne=null,F=f,ue=f=0,ge=null,Ae=y.next();F!==null&&!Ae.done;ue++,Ae=y.next()){F.index>ue?(ge=F,F=null):ge=F.sibling;var on=b(m,F,Ae.value,E);if(on===null){F===null&&(F=ge);break}e&&F&&on.alternate===null&&t(m,F),f=i(on,f,ue),Ne===null?J=on:Ne.sibling=on,Ne=on,F=ge}if(Ae.done)return a(m,F),ve&&ba(m,ue),J;if(F===null){for(;!Ae.done;ue++,Ae=y.next())Ae=M(m,Ae.value,E),Ae!==null&&(f=i(Ae,f,ue),Ne===null?J=Ae:Ne.sibling=Ae,Ne=Ae);return ve&&ba(m,ue),J}for(F=n(F);!Ae.done;ue++,Ae=y.next())Ae=x(F,m,ue,Ae.value,E),Ae!==null&&(e&&Ae.alternate!==null&&F.delete(Ae.key===null?ue:Ae.key),f=i(Ae,f,ue),Ne===null?J=Ae:Ne.sibling=Ae,Ne=Ae);return e&&F.forEach(function(Cy){return t(m,Cy)}),ve&&ba(m,ue),J}function Ce(m,f,y,E){if(typeof y=="object"&&y!==null&&y.type===ne&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case $:e:{for(var J=y.key;f!==null;){if(f.key===J){if(J=y.type,J===ne){if(f.tag===7){a(m,f.sibling),E=o(f,y.props.children),E.return=m,m=E;break e}}else if(f.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===pe&&vn(J)===f.type){a(m,f.sibling),E=o(f,y.props),Ro(E,y),E.return=m,m=E;break e}a(m,f);break}else t(m,f);f=f.sibling}y.type===ne?(E=yn(y.props.children,m.mode,E,y.key),E.return=m,m=E):(E=Vl(y.type,y.key,y.props,null,m.mode,E),Ro(E,y),E.return=m,m=E)}return s(m);case oe:e:{for(J=y.key;f!==null;){if(f.key===J)if(f.tag===4&&f.stateNode.containerInfo===y.containerInfo&&f.stateNode.implementation===y.implementation){a(m,f.sibling),E=o(f,y.children||[]),E.return=m,m=E;break e}else{a(m,f);break}else t(m,f);f=f.sibling}E=ms(y,m.mode,E),E.return=m,m=E}return s(m);case pe:return y=vn(y),Ce(m,f,y,E)}if(Ke(y))return G(m,f,y,E);if(X(y)){if(J=X(y),typeof J!="function")throw Error(d(150));return y=J.call(y),ae(m,f,y,E)}if(typeof y.then=="function")return Ce(m,f,Ll(y),E);if(y.$$typeof===re)return Ce(m,f,Ol(m,y),E);Gl(m,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,f!==null&&f.tag===6?(a(m,f.sibling),E=o(f,y),E.return=m,m=E):(a(m,f),E=fs(y,m.mode,E),E.return=m,m=E),s(m)):a(m,f)}return function(m,f,y,E){try{Oo=0;var J=Ce(m,f,y,E);return Pn=null,J}catch(F){if(F===Jn||F===Hl)throw F;var Ne=zt(29,F,null,m.mode);return Ne.lanes=E,Ne.return=m,Ne}finally{}}}var kn=mc(!0),yc=mc(!1),Ha=!1;function As(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ss(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function qa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function La(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Te&2)!==0){var o=n.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),n.pending=t,t=Ul(e),Ju(e,null,a),t}return zl(e,n,t,a),Ul(e)}function Ho(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Oe(e,a)}}function Ts(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var o=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?o=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?o=i=t:i=i.next=t}else o=i=t;a={baseState:n.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Es=!1;function qo(){if(Es){var e=$n;if(e!==null)throw e}}function Lo(e,t,a,n){Es=!1;var o=e.updateQueue;Ha=!1;var i=o.firstBaseUpdate,s=o.lastBaseUpdate,u=o.shared.pending;if(u!==null){o.shared.pending=null;var c=u,g=c.next;c.next=null,s===null?i=g:s.next=g,s=c;var A=e.alternate;A!==null&&(A=A.updateQueue,u=A.lastBaseUpdate,u!==s&&(u===null?A.firstBaseUpdate=g:u.next=g,A.lastBaseUpdate=c))}if(i!==null){var M=o.baseState;s=0,A=g=c=null,u=i;do{var b=u.lane&-536870913,x=b!==u.lane;if(x?(ye&b)===b:(n&b)===b){b!==0&&b===Zn&&(Es=!0),A!==null&&(A=A.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{var G=e,ae=u;b=t;var Ce=a;switch(ae.tag){case 1:if(G=ae.payload,typeof G=="function"){M=G.call(Ce,M,b);break e}M=G;break e;case 3:G.flags=G.flags&-65537|128;case 0:if(G=ae.payload,b=typeof G=="function"?G.call(Ce,M,b):G,b==null)break e;M=B({},M,b);break e;case 2:Ha=!0}}b=u.callback,b!==null&&(e.flags|=64,x&&(e.flags|=8192),x=o.callbacks,x===null?o.callbacks=[b]:x.push(b))}else x={lane:b,tag:u.tag,payload:u.payload,callback:u.callback,next:null},A===null?(g=A=x,c=M):A=A.next=x,s|=b;if(u=u.next,u===null){if(u=o.shared.pending,u===null)break;x=u,u=x.next,x.next=null,o.lastBaseUpdate=x,o.shared.pending=null}}while(!0);A===null&&(c=M),o.baseState=c,o.firstBaseUpdate=g,o.lastBaseUpdate=A,i===null&&(o.shared.lanes=0),Xa|=s,e.lanes=s,e.memoizedState=M}}function gc(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function pc(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)gc(a[e],t)}var eo=h(null),Wl=h(0);function bc(e,t){e=Ea,O(Wl,e),O(eo,t),Ea=e|t.baseLanes}function Ms(){O(Wl,Ea),O(eo,eo.current)}function Ys(){Ea=Wl.current,S(eo),S(Wl)}var Ut=h(null),Zt=null;function Ga(e){var t=e.alternate;O(Pe,Pe.current&1),O(Ut,e),Zt===null&&(t===null||eo.current!==null||t.memoizedState!==null)&&(Zt=e)}function Bs(e){O(Pe,Pe.current),O(Ut,e),Zt===null&&(Zt=e)}function wc(e){e.tag===22?(O(Pe,Pe.current),O(Ut,e),Zt===null&&(Zt=e)):Wa()}function Wa(){O(Pe,Pe.current),O(Ut,Ut.current)}function Vt(e){S(Ut),Zt===e&&(Zt=null),S(Pe)}var Pe=h(0);function Fl(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||_r(a)||Or(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var xa=0,se=null,Ye=null,nt=null,Kl=!1,to=!1,In=!1,Xl=0,Go=0,ao=null,Im=0;function Ze(){throw Error(d(321))}function Cs(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Ct(e[a],t[a]))return!1;return!0}function zs(e,t,a,n,o,i){return xa=i,se=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,j.H=e===null||e.memoizedState===null?ad:Qs,In=!1,i=a(n,o),In=!1,to&&(i=xc(t,a,n,o)),vc(e),i}function vc(e){j.H=Ko;var t=Ye!==null&&Ye.next!==null;if(xa=0,nt=Ye=se=null,Kl=!1,Go=0,ao=null,t)throw Error(d(300));e===null||ot||(e=e.dependencies,e!==null&&_l(e)&&(ot=!0))}function xc(e,t,a,n){se=e;var o=0;do{if(to&&(ao=null),Go=0,to=!1,25<=o)throw Error(d(301));if(o+=1,nt=Ye=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}j.H=nd,i=t(a,n)}while(to);return i}function jm(){var e=j.H,t=e.useState()[0];return t=typeof t.then=="function"?Wo(t):t,e=e.useState()[0],(Ye!==null?Ye.memoizedState:null)!==e&&(se.flags|=1024),t}function Us(){var e=Xl!==0;return Xl=0,e}function Vs(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Ds(e){if(Kl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Kl=!1}xa=0,nt=Ye=se=null,to=!1,Go=Xl=0,ao=null}function kt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nt===null?se.memoizedState=nt=e:nt=nt.next=e,nt}function et(){if(Ye===null){var e=se.alternate;e=e!==null?e.memoizedState:null}else e=Ye.next;var t=nt===null?se.memoizedState:nt.next;if(t!==null)nt=t,Ye=e;else{if(e===null)throw se.alternate===null?Error(d(467)):Error(d(310));Ye=e,e={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},nt===null?se.memoizedState=nt=e:nt=nt.next=e}return nt}function Ql(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wo(e){var t=Go;return Go+=1,ao===null&&(ao=[]),e=dc(ao,e,t),t=se,(nt===null?t.memoizedState:nt.next)===null&&(t=t.alternate,j.H=t===null||t.memoizedState===null?ad:Qs),e}function Zl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Wo(e);if(e.$$typeof===re)return ft(e)}throw Error(d(438,String(e)))}function _s(e){var t=null,a=se.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=se.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(o){return o.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Ql(),se.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=Qe;return t.index++,a}function ka(e,t){return typeof t=="function"?t(e):t}function $l(e){var t=et();return Os(t,Ye,e)}function Os(e,t,a){var n=e.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=a;var o=e.baseQueue,i=n.pending;if(i!==null){if(o!==null){var s=o.next;o.next=i.next,i.next=s}t.baseQueue=o=i,n.pending=null}if(i=e.baseState,o===null)e.memoizedState=i;else{t=o.next;var u=s=null,c=null,g=t,A=!1;do{var M=g.lane&-536870913;if(M!==g.lane?(ye&M)===M:(xa&M)===M){var b=g.revertLane;if(b===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),M===Zn&&(A=!0);else if((xa&b)===b){g=g.next,b===Zn&&(A=!0);continue}else M={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},c===null?(u=c=M,s=i):c=c.next=M,se.lanes|=b,Xa|=b;M=g.action,In&&a(i,M),i=g.hasEagerState?g.eagerState:a(i,M)}else b={lane:M,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},c===null?(u=c=b,s=i):c=c.next=b,se.lanes|=M,Xa|=M;g=g.next}while(g!==null&&g!==t);if(c===null?s=i:c.next=u,!Ct(i,e.memoizedState)&&(ot=!0,A&&(a=$n,a!==null)))throw a;e.memoizedState=i,e.baseState=s,e.baseQueue=c,n.lastRenderedState=i}return o===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Rs(e){var t=et(),a=t.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=e;var n=a.dispatch,o=a.pending,i=t.memoizedState;if(o!==null){a.pending=null;var s=o=o.next;do i=e(i,s.action),s=s.next;while(s!==o);Ct(i,t.memoizedState)||(ot=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,n]}function kc(e,t,a){var n=se,o=et(),i=ve;if(i){if(a===void 0)throw Error(d(407));a=a()}else a=t();var s=!Ct((Ye||o).memoizedState,a);if(s&&(o.memoizedState=a,ot=!0),o=o.queue,Ls(Nc.bind(null,n,o,e),[e]),o.getSnapshot!==t||s||nt!==null&&nt.memoizedState.tag&1){if(n.flags|=2048,no(9,{destroy:void 0},jc.bind(null,n,o,a,t),null),Ve===null)throw Error(d(349));i||(xa&127)!==0||Ic(n,t,a)}return a}function Ic(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=se.updateQueue,t===null?(t=Ql(),se.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function jc(e,t,a,n){t.value=a,t.getSnapshot=n,Ac(t)&&Sc(e)}function Nc(e,t,a){return a(function(){Ac(t)&&Sc(e)})}function Ac(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Ct(e,a)}catch{return!0}}function Sc(e){var t=mn(e,2);t!==null&&Mt(t,e,2)}function Hs(e){var t=kt();if(typeof e=="function"){var a=e;if(e=a(),In){la(!0);try{a()}finally{la(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:e},t}function Tc(e,t,a,n){return e.baseState=a,Os(e,Ye,typeof n=="function"?n:ka)}function Nm(e,t,a,n,o){if(ei(e))throw Error(d(485));if(e=t.action,e!==null){var i={payload:o,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};j.T!==null?a(!0):i.isTransition=!1,n(i),a=t.pending,a===null?(i.next=t.pending=i,Ec(t,i)):(i.next=a.next,t.pending=a.next=i)}}function Ec(e,t){var a=t.action,n=t.payload,o=e.state;if(t.isTransition){var i=j.T,s={};j.T=s;try{var u=a(o,n),c=j.S;c!==null&&c(s,u),Mc(e,t,u)}catch(g){qs(e,t,g)}finally{i!==null&&s.types!==null&&(i.types=s.types),j.T=i}}else try{i=a(o,n),Mc(e,t,i)}catch(g){qs(e,t,g)}}function Mc(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Yc(e,t,n)},function(n){return qs(e,t,n)}):Yc(e,t,a)}function Yc(e,t,a){t.status="fulfilled",t.value=a,Bc(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Ec(e,a)))}function qs(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,Bc(t),t=t.next;while(t!==n)}e.action=null}function Bc(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Cc(e,t){return t}function zc(e,t){if(ve){var a=Ve.formState;if(a!==null){e:{var n=se;if(ve){if(Ge){t:{for(var o=Ge,i=Qt;o.nodeType!==8;){if(!i){o=null;break t}if(o=$t(o.nextSibling),o===null){o=null;break t}}i=o.data,o=i==="F!"||i==="F"?o:null}if(o){Ge=$t(o.nextSibling),n=o.data==="F!";break e}}Oa(n)}n=!1}n&&(t=a[0])}}return a=kt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cc,lastRenderedState:t},a.queue=n,a=Pc.bind(null,se,n),n.dispatch=a,n=Hs(!1),i=Xs.bind(null,se,!1,n.queue),n=kt(),o={state:t,dispatch:null,action:e,pending:null},n.queue=o,a=Nm.bind(null,se,o,i,a),o.dispatch=a,n.memoizedState=e,[t,a,!1]}function Uc(e){var t=et();return Vc(t,Ye,e)}function Vc(e,t,a){if(t=Os(e,t,Cc)[0],e=$l(ka)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Wo(t)}catch(s){throw s===Jn?Hl:s}else n=t;t=et();var o=t.queue,i=o.dispatch;return a!==t.memoizedState&&(se.flags|=2048,no(9,{destroy:void 0},Am.bind(null,o,a),null)),[n,i,e]}function Am(e,t){e.action=t}function Dc(e){var t=et(),a=Ye;if(a!==null)return Vc(t,a,e);et(),t=t.memoizedState,a=et();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function no(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=se.updateQueue,t===null&&(t=Ql(),se.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function _c(){return et().memoizedState}function Jl(e,t,a,n){var o=kt();se.flags|=e,o.memoizedState=no(1|t,{destroy:void 0},a,n===void 0?null:n)}function Pl(e,t,a,n){var o=et();n=n===void 0?null:n;var i=o.memoizedState.inst;Ye!==null&&n!==null&&Cs(n,Ye.memoizedState.deps)?o.memoizedState=no(t,i,a,n):(se.flags|=e,o.memoizedState=no(1|t,i,a,n))}function Oc(e,t){Jl(8390656,8,e,t)}function Ls(e,t){Pl(2048,8,e,t)}function Sm(e){se.flags|=4;var t=se.updateQueue;if(t===null)t=Ql(),se.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Rc(e){var t=et().memoizedState;return Sm({ref:t,nextImpl:e}),function(){if((Te&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function Hc(e,t){return Pl(4,2,e,t)}function qc(e,t){return Pl(4,4,e,t)}function Lc(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Gc(e,t,a){a=a!=null?a.concat([e]):null,Pl(4,4,Lc.bind(null,t,e),a)}function Gs(){}function Wc(e,t){var a=et();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&Cs(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function Fc(e,t){var a=et();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Cs(t,n[1]))return n[0];if(n=e(),In){la(!0);try{e()}finally{la(!1)}}return a.memoizedState=[n,t],n}function Ws(e,t,a){return a===void 0||(xa&1073741824)!==0&&(ye&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Kd(),se.lanes|=e,Xa|=e,a)}function Kc(e,t,a,n){return Ct(a,t)?a:eo.current!==null?(e=Ws(e,a,n),Ct(e,t)||(ot=!0),e):(xa&42)===0||(xa&1073741824)!==0&&(ye&261930)===0?(ot=!0,e.memoizedState=a):(e=Kd(),se.lanes|=e,Xa|=e,t)}function Xc(e,t,a,n,o){var i=D.p;D.p=i!==0&&8>i?i:8;var s=j.T,u={};j.T=u,Xs(e,!1,t,a);try{var c=o(),g=j.S;if(g!==null&&g(u,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var A=km(c,n);Fo(e,t,A,Ot(e))}else Fo(e,t,n,Ot(e))}catch(M){Fo(e,t,{then:function(){},status:"rejected",reason:M},Ot())}finally{D.p=i,s!==null&&u.types!==null&&(s.types=u.types),j.T=s}}function Tm(){}function Fs(e,t,a,n){if(e.tag!==5)throw Error(d(476));var o=Qc(e).queue;Xc(e,o,t,L,a===null?Tm:function(){return Zc(e),a(n)})}function Qc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:L,baseState:L,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:L},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Zc(e){var t=Qc(e);t.next===null&&(t=e.alternate.memoizedState),Fo(e,t.next.queue,{},Ot())}function Ks(){return ft(ul)}function $c(){return et().memoizedState}function Jc(){return et().memoizedState}function Em(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Ot();e=qa(a);var n=La(t,e,a);n!==null&&(Mt(n,t,a),Ho(n,t,a)),t={cache:ks()},e.payload=t;return}t=t.return}}function Mm(e,t,a){var n=Ot();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ei(e)?ed(t,a):(a=ds(e,t,a,n),a!==null&&(Mt(a,e,n),td(a,t,n)))}function Pc(e,t,a){var n=Ot();Fo(e,t,a,n)}function Fo(e,t,a,n){var o={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ei(e))ed(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,u=i(s,a);if(o.hasEagerState=!0,o.eagerState=u,Ct(u,s))return zl(e,t,o,0),Ve===null&&Cl(),!1}catch{}finally{}if(a=ds(e,t,o,n),a!==null)return Mt(a,e,n),td(a,t,n),!0}return!1}function Xs(e,t,a,n){if(n={lane:2,revertLane:Ar(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ei(e)){if(t)throw Error(d(479))}else t=ds(e,a,n,2),t!==null&&Mt(t,e,2)}function ei(e){var t=e.alternate;return e===se||t!==null&&t===se}function ed(e,t){to=Kl=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function td(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Oe(e,a)}}var Ko={readContext:ft,use:Zl,useCallback:Ze,useContext:Ze,useEffect:Ze,useImperativeHandle:Ze,useLayoutEffect:Ze,useInsertionEffect:Ze,useMemo:Ze,useReducer:Ze,useRef:Ze,useState:Ze,useDebugValue:Ze,useDeferredValue:Ze,useTransition:Ze,useSyncExternalStore:Ze,useId:Ze,useHostTransitionStatus:Ze,useFormState:Ze,useActionState:Ze,useOptimistic:Ze,useMemoCache:Ze,useCacheRefresh:Ze};Ko.useEffectEvent=Ze;var ad={readContext:ft,use:Zl,useCallback:function(e,t){return kt().memoizedState=[e,t===void 0?null:t],e},useContext:ft,useEffect:Oc,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Jl(4194308,4,Lc.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Jl(4194308,4,e,t)},useInsertionEffect:function(e,t){Jl(4,2,e,t)},useMemo:function(e,t){var a=kt();t=t===void 0?null:t;var n=e();if(In){la(!0);try{e()}finally{la(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=kt();if(a!==void 0){var o=a(t);if(In){la(!0);try{a(t)}finally{la(!1)}}}else o=t;return n.memoizedState=n.baseState=o,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:o},n.queue=e,e=e.dispatch=Mm.bind(null,se,e),[n.memoizedState,e]},useRef:function(e){var t=kt();return e={current:e},t.memoizedState=e},useState:function(e){e=Hs(e);var t=e.queue,a=Pc.bind(null,se,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Gs,useDeferredValue:function(e,t){var a=kt();return Ws(a,e,t)},useTransition:function(){var e=Hs(!1);return e=Xc.bind(null,se,e.queue,!0,!1),kt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=se,o=kt();if(ve){if(a===void 0)throw Error(d(407));a=a()}else{if(a=t(),Ve===null)throw Error(d(349));(ye&127)!==0||Ic(n,t,a)}o.memoizedState=a;var i={value:a,getSnapshot:t};return o.queue=i,Oc(Nc.bind(null,n,i,e),[e]),n.flags|=2048,no(9,{destroy:void 0},jc.bind(null,n,i,a,t),null),a},useId:function(){var e=kt(),t=Ve.identifierPrefix;if(ve){var a=ua,n=ra;a=(n&~(1<<32-vt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Xl++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Im++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Ks,useFormState:zc,useActionState:zc,useOptimistic:function(e){var t=kt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Xs.bind(null,se,!0,a),a.dispatch=t,[e,t]},useMemoCache:_s,useCacheRefresh:function(){return kt().memoizedState=Em.bind(null,se)},useEffectEvent:function(e){var t=kt(),a={impl:e};return t.memoizedState=a,function(){if((Te&2)!==0)throw Error(d(440));return a.impl.apply(void 0,arguments)}}},Qs={readContext:ft,use:Zl,useCallback:Wc,useContext:ft,useEffect:Ls,useImperativeHandle:Gc,useInsertionEffect:Hc,useLayoutEffect:qc,useMemo:Fc,useReducer:$l,useRef:_c,useState:function(){return $l(ka)},useDebugValue:Gs,useDeferredValue:function(e,t){var a=et();return Kc(a,Ye.memoizedState,e,t)},useTransition:function(){var e=$l(ka)[0],t=et().memoizedState;return[typeof e=="boolean"?e:Wo(e),t]},useSyncExternalStore:kc,useId:$c,useHostTransitionStatus:Ks,useFormState:Uc,useActionState:Uc,useOptimistic:function(e,t){var a=et();return Tc(a,Ye,e,t)},useMemoCache:_s,useCacheRefresh:Jc};Qs.useEffectEvent=Rc;var nd={readContext:ft,use:Zl,useCallback:Wc,useContext:ft,useEffect:Ls,useImperativeHandle:Gc,useInsertionEffect:Hc,useLayoutEffect:qc,useMemo:Fc,useReducer:Rs,useRef:_c,useState:function(){return Rs(ka)},useDebugValue:Gs,useDeferredValue:function(e,t){var a=et();return Ye===null?Ws(a,e,t):Kc(a,Ye.memoizedState,e,t)},useTransition:function(){var e=Rs(ka)[0],t=et().memoizedState;return[typeof e=="boolean"?e:Wo(e),t]},useSyncExternalStore:kc,useId:$c,useHostTransitionStatus:Ks,useFormState:Dc,useActionState:Dc,useOptimistic:function(e,t){var a=et();return Ye!==null?Tc(a,Ye,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:_s,useCacheRefresh:Jc};nd.useEffectEvent=Rc;function Zs(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:B({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var $s={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Ot(),o=qa(n);o.payload=t,a!=null&&(o.callback=a),t=La(e,o,n),t!==null&&(Mt(t,e,n),Ho(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Ot(),o=qa(n);o.tag=1,o.payload=t,a!=null&&(o.callback=a),t=La(e,o,n),t!==null&&(Mt(t,e,n),Ho(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ot(),n=qa(a);n.tag=2,t!=null&&(n.callback=t),t=La(e,n,a),t!==null&&(Mt(t,e,a),Ho(t,e,a))}};function od(e,t,a,n,o,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,s):t.prototype&&t.prototype.isPureReactComponent?!Co(a,n)||!Co(o,i):!0}function ld(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&$s.enqueueReplaceState(t,t.state,null)}function jn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=B({},a));for(var o in e)a[o]===void 0&&(a[o]=e[o])}return a}function id(e){Bl(e)}function sd(e){console.error(e)}function rd(e){Bl(e)}function ti(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function ud(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function Js(e,t,a){return a=qa(a),a.tag=3,a.payload={element:null},a.callback=function(){ti(e,t)},a}function cd(e){return e=qa(e),e.tag=3,e}function dd(e,t,a,n){var o=a.type.getDerivedStateFromError;if(typeof o=="function"){var i=n.value;e.payload=function(){return o(i)},e.callback=function(){ud(t,a,n)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){ud(t,a,n),typeof o!="function"&&(Qa===null?Qa=new Set([this]):Qa.add(this));var u=n.stack;this.componentDidCatch(n.value,{componentStack:u!==null?u:""})})}function Ym(e,t,a,n,o){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Qn(t,a,o,!0),a=Ut.current,a!==null){switch(a.tag){case 31:case 13:return Zt===null?fi():a.alternate===null&&$e===0&&($e=3),a.flags&=-257,a.flags|=65536,a.lanes=o,n===ql?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),Ir(e,n,o)),!1;case 22:return a.flags|=65536,n===ql?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),Ir(e,n,o)),!1}throw Error(d(435,a.tag))}return Ir(e,n,o),fi(),!1}if(ve)return t=Ut.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=o,n!==ps&&(e=Error(d(422),{cause:n}),Vo(Ft(e,a)))):(n!==ps&&(t=Error(d(423),{cause:n}),Vo(Ft(t,a))),e=e.current.alternate,e.flags|=65536,o&=-o,e.lanes|=o,n=Ft(n,a),o=Js(e.stateNode,n,o),Ts(e,o),$e!==4&&($e=2)),!1;var i=Error(d(520),{cause:n});if(i=Ft(i,a),tl===null?tl=[i]:tl.push(i),$e!==4&&($e=2),t===null)return!0;n=Ft(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=o&-o,a.lanes|=e,e=Js(a.stateNode,n,e),Ts(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Qa===null||!Qa.has(i))))return a.flags|=65536,o&=-o,a.lanes|=o,o=cd(o),dd(o,e,a,n),Ts(a,o),!1}a=a.return}while(a!==null);return!1}var Ps=Error(d(461)),ot=!1;function mt(e,t,a,n){t.child=e===null?yc(t,null,a,n):kn(t,e.child,a,n)}function hd(e,t,a,n,o){a=a.render;var i=t.ref;if("ref"in n){var s={};for(var u in n)u!=="ref"&&(s[u]=n[u])}else s=n;return bn(t),n=zs(e,t,a,s,i,o),u=Us(),e!==null&&!ot?(Vs(e,t,o),Ia(e,t,o)):(ve&&u&&ys(t),t.flags|=1,mt(e,t,n,o),t.child)}function fd(e,t,a,n,o){if(e===null){var i=a.type;return typeof i=="function"&&!hs(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,md(e,t,i,n,o)):(e=Vl(a.type,null,n,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!sr(e,o)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(s,n)&&e.ref===t.ref)return Ia(e,t,o)}return t.flags|=1,e=pa(i,n),e.ref=t.ref,e.return=t,t.child=e}function md(e,t,a,n,o){if(e!==null){var i=e.memoizedProps;if(Co(i,n)&&e.ref===t.ref)if(ot=!1,t.pendingProps=n=i,sr(e,o))(e.flags&131072)!==0&&(ot=!0);else return t.lanes=e.lanes,Ia(e,t,o)}return er(e,t,a,n,o)}function yd(e,t,a,n){var o=n.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(n=t.child=e.child,o=0;n!==null;)o=o|n.lanes|n.childLanes,n=n.sibling;n=o&~i}else n=0,t.child=null;return gd(e,t,i,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Rl(t,i!==null?i.cachePool:null),i!==null?bc(t,i):Ms(),wc(t);else return n=t.lanes=536870912,gd(e,t,i!==null?i.baseLanes|a:a,a,n)}else i!==null?(Rl(t,i.cachePool),bc(t,i),Wa(),t.memoizedState=null):(e!==null&&Rl(t,null),Ms(),Wa());return mt(e,t,o,a),t.child}function Xo(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function gd(e,t,a,n,o){var i=js();return i=i===null?null:{parent:at._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&Rl(t,null),Ms(),wc(t),e!==null&&Qn(e,t,n,!0),t.childLanes=o,null}function ai(e,t){return t=oi({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function pd(e,t,a){return kn(t,e.child,null,a),e=ai(t,t.pendingProps),e.flags|=2,Vt(t),t.memoizedState=null,e}function Bm(e,t,a){var n=t.pendingProps,o=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ve){if(n.mode==="hidden")return e=ai(t,n),t.lanes=536870912,Xo(null,e);if(Bs(t),(e=Ge)?(e=Eh(e,Qt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Da!==null?{id:ra,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=ec(e),a.return=t,t.child=a,ht=t,Ge=null)):e=null,e===null)throw Oa(t);return t.lanes=536870912,null}return ai(t,n)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(Bs(t),o)if(t.flags&256)t.flags&=-257,t=pd(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(ot||Qn(e,t,a,!1),o=(a&e.childLanes)!==0,ot||o){if(n=Ve,n!==null&&(s=Pt(n,a),s!==0&&s!==i.retryLane))throw i.retryLane=s,mn(e,s),Mt(n,e,s),Ps;fi(),t=pd(e,t,a)}else e=i.treeContext,Ge=$t(s.nextSibling),ht=t,ve=!0,_a=null,Qt=!1,e!==null&&nc(t,e),t=ai(t,n),t.flags|=4096;return t}return e=pa(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ni(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(d(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function er(e,t,a,n,o){return bn(t),a=zs(e,t,a,n,void 0,o),n=Us(),e!==null&&!ot?(Vs(e,t,o),Ia(e,t,o)):(ve&&n&&ys(t),t.flags|=1,mt(e,t,a,o),t.child)}function bd(e,t,a,n,o,i){return bn(t),t.updateQueue=null,a=xc(t,n,a,o),vc(e),n=Us(),e!==null&&!ot?(Vs(e,t,i),Ia(e,t,i)):(ve&&n&&ys(t),t.flags|=1,mt(e,t,a,i),t.child)}function wd(e,t,a,n,o){if(bn(t),t.stateNode===null){var i=Wn,s=a.contextType;typeof s=="object"&&s!==null&&(i=ft(s)),i=new a(n,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=$s,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=n,i.state=t.memoizedState,i.refs={},As(t),s=a.contextType,i.context=typeof s=="object"&&s!==null?ft(s):Wn,i.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(Zs(t,a,s,n),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&$s.enqueueReplaceState(i,i.state,null),Lo(t,n,i,o),qo(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){i=t.stateNode;var u=t.memoizedProps,c=jn(a,u);i.props=c;var g=i.context,A=a.contextType;s=Wn,typeof A=="object"&&A!==null&&(s=ft(A));var M=a.getDerivedStateFromProps;A=typeof M=="function"||typeof i.getSnapshotBeforeUpdate=="function",u=t.pendingProps!==u,A||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u||g!==s)&&ld(t,i,n,s),Ha=!1;var b=t.memoizedState;i.state=b,Lo(t,n,i,o),qo(),g=t.memoizedState,u||b!==g||Ha?(typeof M=="function"&&(Zs(t,a,M,n),g=t.memoizedState),(c=Ha||od(t,a,c,n,b,g,s))?(A||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=g),i.props=n,i.state=g,i.context=s,n=c):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{i=t.stateNode,Ss(e,t),s=t.memoizedProps,A=jn(a,s),i.props=A,M=t.pendingProps,b=i.context,g=a.contextType,c=Wn,typeof g=="object"&&g!==null&&(c=ft(g)),u=a.getDerivedStateFromProps,(g=typeof u=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==M||b!==c)&&ld(t,i,n,c),Ha=!1,b=t.memoizedState,i.state=b,Lo(t,n,i,o),qo();var x=t.memoizedState;s!==M||b!==x||Ha||e!==null&&e.dependencies!==null&&_l(e.dependencies)?(typeof u=="function"&&(Zs(t,a,u,n),x=t.memoizedState),(A=Ha||od(t,a,A,n,b,x,c)||e!==null&&e.dependencies!==null&&_l(e.dependencies))?(g||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,x,c),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,x,c)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=x),i.props=n,i.state=x,i.context=c,n=A):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(t.flags|=1024),n=!1)}return i=n,ni(e,t),n=(t.flags&128)!==0,i||n?(i=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&n?(t.child=kn(t,e.child,null,o),t.child=kn(t,null,a,o)):mt(e,t,a,o),t.memoizedState=i.state,e=t.child):e=Ia(e,t,o),e}function vd(e,t,a,n){return gn(),t.flags|=256,mt(e,t,a,n),t.child}var tr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ar(e){return{baseLanes:e,cachePool:uc()}}function nr(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=_t),e}function xd(e,t,a){var n=t.pendingProps,o=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(Pe.current&2)!==0),s&&(o=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(ve){if(o?Ga(t):Wa(),(e=Ge)?(e=Eh(e,Qt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Da!==null?{id:ra,overflow:ua}:null,retryLane:536870912,hydrationErrors:null},a=ec(e),a.return=t,t.child=a,ht=t,Ge=null)):e=null,e===null)throw Oa(t);return Or(e)?t.lanes=32:t.lanes=536870912,null}var u=n.children;return n=n.fallback,o?(Wa(),o=t.mode,u=oi({mode:"hidden",children:u},o),n=yn(n,o,a,null),u.return=t,n.return=t,u.sibling=n,t.child=u,n=t.child,n.memoizedState=ar(a),n.childLanes=nr(e,s,a),t.memoizedState=tr,Xo(null,n)):(Ga(t),or(t,u))}var c=e.memoizedState;if(c!==null&&(u=c.dehydrated,u!==null)){if(i)t.flags&256?(Ga(t),t.flags&=-257,t=lr(e,t,a)):t.memoizedState!==null?(Wa(),t.child=e.child,t.flags|=128,t=null):(Wa(),u=n.fallback,o=t.mode,n=oi({mode:"visible",children:n.children},o),u=yn(u,o,a,null),u.flags|=2,n.return=t,u.return=t,n.sibling=u,t.child=n,kn(t,e.child,null,a),n=t.child,n.memoizedState=ar(a),n.childLanes=nr(e,s,a),t.memoizedState=tr,t=Xo(null,n));else if(Ga(t),Or(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var g=s.dgst;s=g,n=Error(d(419)),n.stack="",n.digest=s,Vo({value:n,source:null,stack:null}),t=lr(e,t,a)}else if(ot||Qn(e,t,a,!1),s=(a&e.childLanes)!==0,ot||s){if(s=Ve,s!==null&&(n=Pt(s,a),n!==0&&n!==c.retryLane))throw c.retryLane=n,mn(e,n),Mt(s,e,n),Ps;_r(u)||fi(),t=lr(e,t,a)}else _r(u)?(t.flags|=192,t.child=e.child,t=null):(e=c.treeContext,Ge=$t(u.nextSibling),ht=t,ve=!0,_a=null,Qt=!1,e!==null&&nc(t,e),t=or(t,n.children),t.flags|=4096);return t}return o?(Wa(),u=n.fallback,o=t.mode,c=e.child,g=c.sibling,n=pa(c,{mode:"hidden",children:n.children}),n.subtreeFlags=c.subtreeFlags&65011712,g!==null?u=pa(g,u):(u=yn(u,o,a,null),u.flags|=2),u.return=t,n.return=t,n.sibling=u,t.child=n,Xo(null,n),n=t.child,u=e.child.memoizedState,u===null?u=ar(a):(o=u.cachePool,o!==null?(c=at._currentValue,o=o.parent!==c?{parent:c,pool:c}:o):o=uc(),u={baseLanes:u.baseLanes|a,cachePool:o}),n.memoizedState=u,n.childLanes=nr(e,s,a),t.memoizedState=tr,Xo(e.child,n)):(Ga(t),a=e.child,e=a.sibling,a=pa(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a)}function or(e,t){return t=oi({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function oi(e,t){return e=zt(22,e,null,t),e.lanes=0,e}function lr(e,t,a){return kn(t,e.child,null,a),e=or(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function kd(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),vs(e.return,t,a)}function ir(e,t,a,n,o,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:o,treeForkCount:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=a,s.tailMode=o,s.treeForkCount=i)}function Id(e,t,a){var n=t.pendingProps,o=n.revealOrder,i=n.tail;n=n.children;var s=Pe.current,u=(s&2)!==0;if(u?(s=s&1|2,t.flags|=128):s&=1,O(Pe,s),mt(e,t,n,a),n=ve?Uo:0,!u&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&kd(e,a,t);else if(e.tag===19)kd(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(o){case"forwards":for(a=t.child,o=null;a!==null;)e=a.alternate,e!==null&&Fl(e)===null&&(o=a),a=a.sibling;a=o,a===null?(o=t.child,t.child=null):(o=a.sibling,a.sibling=null),ir(t,!1,o,a,i,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Fl(e)===null){t.child=o;break}e=o.sibling,o.sibling=a,a=o,o=e}ir(t,!0,a,null,i,n);break;case"together":ir(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Ia(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Xa|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Qn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,a=pa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=pa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function sr(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&_l(e)))}function Cm(e,t,a){switch(t.tag){case 3:me(t,t.stateNode.containerInfo),Ra(t,at,e.memoizedState.cache),gn();break;case 27:case 5:ke(t);break;case 4:me(t,t.stateNode.containerInfo);break;case 10:Ra(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bs(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Ga(t),t.flags|=128,null):(a&t.child.childLanes)!==0?xd(e,t,a):(Ga(t),e=Ia(e,t,a),e!==null?e.sibling:null);Ga(t);break;case 19:var o=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(Qn(e,t,a,!1),n=(a&t.childLanes)!==0),o){if(n)return Id(e,t,a);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),O(Pe,Pe.current),n)break;return null;case 22:return t.lanes=0,yd(e,t,a,t.pendingProps);case 24:Ra(t,at,e.memoizedState.cache)}return Ia(e,t,a)}function jd(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)ot=!0;else{if(!sr(e,a)&&(t.flags&128)===0)return ot=!1,Cm(e,t,a);ot=(e.flags&131072)!==0}else ot=!1,ve&&(t.flags&1048576)!==0&&ac(t,Uo,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=vn(t.elementType),t.type=e,typeof e=="function")hs(e)?(n=jn(e,n),t.tag=1,t=wd(null,t,e,n,a)):(t.tag=0,t=er(null,t,e,n,a));else{if(e!=null){var o=e.$$typeof;if(o===qe){t.tag=11,t=hd(null,t,e,n,a);break e}else if(o===Z){t.tag=14,t=fd(null,t,e,n,a);break e}}throw t=ze(e)||e,Error(d(306,t,""))}}return t;case 0:return er(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,o=jn(n,t.pendingProps),wd(e,t,n,o,a);case 3:e:{if(me(t,t.stateNode.containerInfo),e===null)throw Error(d(387));n=t.pendingProps;var i=t.memoizedState;o=i.element,Ss(e,t),Lo(t,n,null,a);var s=t.memoizedState;if(n=s.cache,Ra(t,at,n),n!==i.cache&&xs(t,[at],a,!0),qo(),n=s.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=vd(e,t,n,a);break e}else if(n!==o){o=Ft(Error(d(424)),t),Vo(o),t=vd(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ge=$t(e.firstChild),ht=t,ve=!0,_a=null,Qt=!0,a=yc(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(gn(),n===o){t=Ia(e,t,a);break e}mt(e,t,n,a)}t=t.child}return t;case 26:return ni(e,t),e===null?(a=Uh(t.type,null,t.pendingProps,null))?t.memoizedState=a:ve||(a=t.type,e=t.pendingProps,n=vi(le.current).createElement(a),n[Je]=t,n[xt]=e,yt(n,a,e),ut(n),t.stateNode=n):t.memoizedState=Uh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ke(t),e===null&&ve&&(n=t.stateNode=Bh(t.type,t.pendingProps,le.current),ht=t,Qt=!0,o=Ge,Pa(t.type)?(Rr=o,Ge=$t(n.firstChild)):Ge=o),mt(e,t,t.pendingProps.children,a),ni(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ve&&((o=n=Ge)&&(n=uy(n,t.type,t.pendingProps,Qt),n!==null?(t.stateNode=n,ht=t,Ge=$t(n.firstChild),Qt=!1,o=!0):o=!1),o||Oa(t)),ke(t),o=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,n=i.children,Ur(o,i)?n=null:s!==null&&Ur(o,s)&&(t.flags|=32),t.memoizedState!==null&&(o=zs(e,t,jm,null,null,a),ul._currentValue=o),ni(e,t),mt(e,t,n,a),t.child;case 6:return e===null&&ve&&((e=a=Ge)&&(a=cy(a,t.pendingProps,Qt),a!==null?(t.stateNode=a,ht=t,Ge=null,e=!0):e=!1),e||Oa(t)),null;case 13:return xd(e,t,a);case 4:return me(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=kn(t,null,n,a):mt(e,t,n,a),t.child;case 11:return hd(e,t,t.type,t.pendingProps,a);case 7:return mt(e,t,t.pendingProps,a),t.child;case 8:return mt(e,t,t.pendingProps.children,a),t.child;case 12:return mt(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,Ra(t,t.type,n.value),mt(e,t,n.children,a),t.child;case 9:return o=t.type._context,n=t.pendingProps.children,bn(t),o=ft(o),n=n(o),t.flags|=1,mt(e,t,n,a),t.child;case 14:return fd(e,t,t.type,t.pendingProps,a);case 15:return md(e,t,t.type,t.pendingProps,a);case 19:return Id(e,t,a);case 31:return Bm(e,t,a);case 22:return yd(e,t,a,t.pendingProps);case 24:return bn(t),n=ft(at),e===null?(o=js(),o===null&&(o=Ve,i=ks(),o.pooledCache=i,i.refCount++,i!==null&&(o.pooledCacheLanes|=a),o=i),t.memoizedState={parent:n,cache:o},As(t),Ra(t,at,o)):((e.lanes&a)!==0&&(Ss(e,t),Lo(t,null,null,a),qo()),o=e.memoizedState,i=t.memoizedState,o.parent!==n?(o={parent:n,cache:n},t.memoizedState=o,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=o),Ra(t,at,n)):(n=i.cache,Ra(t,at,n),n!==o.cache&&xs(t,[at],a,!0))),mt(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function ja(e){e.flags|=4}function rr(e,t,a,n,o){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(o&335544128)===o)if(e.stateNode.complete)e.flags|=8192;else if($d())e.flags|=8192;else throw xn=ql,Ns}else e.flags&=-16777217}function Nd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Rh(t))if($d())e.flags|=8192;else throw xn=ql,Ns}function li(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?xo():536870912,e.lanes|=t,so|=t)}function Qo(e,t){if(!ve)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function We(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var o=e.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags&65011712,n|=o.flags&65011712,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags,n|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function zm(e,t,a){var n=t.pendingProps;switch(gs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(t),null;case 1:return We(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),va(at),Y(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Xn(t)?ja(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,bs())),We(t),null;case 26:var o=t.type,i=t.memoizedState;return e===null?(ja(t),i!==null?(We(t),Nd(t,i)):(We(t),rr(t,o,null,n,a))):i?i!==e.memoizedState?(ja(t),We(t),Nd(t,i)):(We(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&ja(t),We(t),rr(t,o,e,n,a)),null;case 27:if(dt(t),a=le.current,o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ja(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return We(t),null}e=H.current,Xn(t)?oc(t):(e=Bh(o,n,a),t.stateNode=e,ja(t))}return We(t),null;case 5:if(dt(t),o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ja(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return We(t),null}if(i=H.current,Xn(t))oc(t);else{var s=vi(le.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?s.createElement(o,{is:n.is}):s.createElement(o)}}i[Je]=t,i[xt]=n;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=i;e:switch(yt(i,o,n),o){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&ja(t)}}return We(t),rr(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&ja(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(d(166));if(e=le.current,Xn(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,o=ht,o!==null)switch(o.tag){case 27:case 5:n=o.memoizedProps}e[Je]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||xh(e.nodeValue,a)),e||Oa(t,!0)}else e=vi(e).createTextNode(n),e[Je]=t,t.stateNode=e}return We(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=Xn(t),a!==null){if(e===null){if(!n)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[Je]=t}else gn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;We(t),e=!1}else a=bs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Vt(t),t):(Vt(t),null);if((t.flags&128)!==0)throw Error(d(558))}return We(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(o=Xn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!o)throw Error(d(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(d(317));o[Je]=t}else gn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;We(t),o=!1}else o=bs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=o),o=!0;if(!o)return t.flags&256?(Vt(t),t):(Vt(t),null)}return Vt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,o=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(o=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==o&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),li(t,t.updateQueue),We(t),null);case 4:return Y(),e===null&&Mr(t.stateNode.containerInfo),We(t),null;case 10:return va(t.type),We(t),null;case 19:if(S(Pe),n=t.memoizedState,n===null)return We(t),null;if(o=(t.flags&128)!==0,i=n.rendering,i===null)if(o)Qo(n,!1);else{if($e!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Fl(e),i!==null){for(t.flags|=128,Qo(n,!1),e=i.updateQueue,t.updateQueue=e,li(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Pu(a,e),a=a.sibling;return O(Pe,Pe.current&1|2),ve&&ba(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&gt()>ci&&(t.flags|=128,o=!0,Qo(n,!1),t.lanes=4194304)}else{if(!o)if(e=Fl(i),e!==null){if(t.flags|=128,o=!0,e=e.updateQueue,t.updateQueue=e,li(t,e),Qo(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!ve)return We(t),null}else 2*gt()-n.renderingStartTime>ci&&a!==536870912&&(t.flags|=128,o=!0,Qo(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=gt(),e.sibling=null,a=Pe.current,O(Pe,o?a&1|2:a&1),ve&&ba(t,n.treeForkCount),e):(We(t),null);case 22:case 23:return Vt(t),Ys(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(We(t),t.subtreeFlags&6&&(t.flags|=8192)):We(t),a=t.updateQueue,a!==null&&li(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&S(wn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),va(at),We(t),null;case 25:return null;case 30:return null}throw Error(d(156,t.tag))}function Um(e,t){switch(gs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return va(at),Y(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return dt(t),null;case 31:if(t.memoizedState!==null){if(Vt(t),t.alternate===null)throw Error(d(340));gn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Vt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));gn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return S(Pe),null;case 4:return Y(),null;case 10:return va(t.type),null;case 22:case 23:return Vt(t),Ys(),e!==null&&S(wn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return va(at),null;case 25:return null;default:return null}}function Ad(e,t){switch(gs(t),t.tag){case 3:va(at),Y();break;case 26:case 27:case 5:dt(t);break;case 4:Y();break;case 31:t.memoizedState!==null&&Vt(t);break;case 13:Vt(t);break;case 19:S(Pe);break;case 10:va(t.type);break;case 22:case 23:Vt(t),Ys(),e!==null&&S(wn);break;case 24:va(at)}}function Zo(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var o=n.next;a=o;do{if((a.tag&e)===e){n=void 0;var i=a.create,s=a.inst;n=i(),s.destroy=n}a=a.next}while(a!==o)}}catch(u){Me(t,t.return,u)}}function Fa(e,t,a){try{var n=t.updateQueue,o=n!==null?n.lastEffect:null;if(o!==null){var i=o.next;n=i;do{if((n.tag&e)===e){var s=n.inst,u=s.destroy;if(u!==void 0){s.destroy=void 0,o=t;var c=a,g=u;try{g()}catch(A){Me(o,c,A)}}}n=n.next}while(n!==i)}}catch(A){Me(t,t.return,A)}}function Sd(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{pc(t,a)}catch(n){Me(e,e.return,n)}}}function Td(e,t,a){a.props=jn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){Me(e,t,n)}}function $o(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(o){Me(e,t,o)}}function ca(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(o){Me(e,t,o)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(o){Me(e,t,o)}else a.current=null}function Ed(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(o){Me(e,e.return,o)}}function ur(e,t,a){try{var n=e.stateNode;ny(n,e.type,a,t),n[xt]=t}catch(o){Me(e,e.return,o)}}function Md(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Pa(e.type)||e.tag===4}function cr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Md(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Pa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function dr(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ya));else if(n!==4&&(n===27&&Pa(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(dr(e,t,a),e=e.sibling;e!==null;)dr(e,t,a),e=e.sibling}function ii(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&Pa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(ii(e,t,a),e=e.sibling;e!==null;)ii(e,t,a),e=e.sibling}function Yd(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,o=t.attributes;o.length;)t.removeAttributeNode(o[0]);yt(t,n,a),t[Je]=e,t[xt]=a}catch(i){Me(e,e.return,i)}}var Na=!1,lt=!1,hr=!1,Bd=typeof WeakSet=="function"?WeakSet:Set,ct=null;function Vm(e,t){if(e=e.containerInfo,Cr=Si,e=Gu(e),ls(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var o=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var s=0,u=-1,c=-1,g=0,A=0,M=e,b=null;t:for(;;){for(var x;M!==a||o!==0&&M.nodeType!==3||(u=s+o),M!==i||n!==0&&M.nodeType!==3||(c=s+n),M.nodeType===3&&(s+=M.nodeValue.length),(x=M.firstChild)!==null;)b=M,M=x;for(;;){if(M===e)break t;if(b===a&&++g===o&&(u=s),b===i&&++A===n&&(c=s),(x=M.nextSibling)!==null)break;M=b,b=M.parentNode}M=x}a=u===-1||c===-1?null:{start:u,end:c}}else a=null}a=a||{start:0,end:0}}else a=null;for(zr={focusedElem:e,selectionRange:a},Si=!1,ct=t;ct!==null;)if(t=ct,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ct=e;else for(;ct!==null;){switch(t=ct,i=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)o=e[a],o.ref.impl=o.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,a=t,o=i.memoizedProps,i=i.memoizedState,n=a.stateNode;try{var G=jn(a.type,o);e=n.getSnapshotBeforeUpdate(G,i),n.__reactInternalSnapshotBeforeUpdate=e}catch(ae){Me(a,a.return,ae)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Dr(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Dr(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(d(163))}if(e=t.sibling,e!==null){e.return=t.return,ct=e;break}ct=t.return}}function Cd(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Sa(e,a),n&4&&Zo(5,a);break;case 1:if(Sa(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){Me(a,a.return,s)}else{var o=jn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(o,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Me(a,a.return,s)}}n&64&&Sd(a),n&512&&$o(a,a.return);break;case 3:if(Sa(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{pc(e,t)}catch(s){Me(a,a.return,s)}}break;case 27:t===null&&n&4&&Yd(a);case 26:case 5:Sa(e,a),t===null&&n&4&&Ed(a),n&512&&$o(a,a.return);break;case 12:Sa(e,a);break;case 31:Sa(e,a),n&4&&Vd(e,a);break;case 13:Sa(e,a),n&4&&Dd(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Wm.bind(null,a),dy(e,a))));break;case 22:if(n=a.memoizedState!==null||Na,!n){t=t!==null&&t.memoizedState!==null||lt,o=Na;var i=lt;Na=n,(lt=t)&&!i?Ta(e,a,(a.subtreeFlags&8772)!==0):Sa(e,a),Na=o,lt=i}break;case 30:break;default:Sa(e,a)}}function zd(e){var t=e.alternate;t!==null&&(e.alternate=null,zd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&qi(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Xe=null,At=!1;function Aa(e,t,a){for(a=a.child;a!==null;)Ud(e,t,a),a=a.sibling}function Ud(e,t,a){if(wt&&typeof wt.onCommitFiberUnmount=="function")try{wt.onCommitFiberUnmount(ha,a)}catch{}switch(a.tag){case 26:lt||ca(a,t),Aa(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:lt||ca(a,t);var n=Xe,o=At;Pa(a.type)&&(Xe=a.stateNode,At=!1),Aa(e,t,a),il(a.stateNode),Xe=n,At=o;break;case 5:lt||ca(a,t);case 6:if(n=Xe,o=At,Xe=null,Aa(e,t,a),Xe=n,At=o,Xe!==null)if(At)try{(Xe.nodeType===9?Xe.body:Xe.nodeName==="HTML"?Xe.ownerDocument.body:Xe).removeChild(a.stateNode)}catch(i){Me(a,t,i)}else try{Xe.removeChild(a.stateNode)}catch(i){Me(a,t,i)}break;case 18:Xe!==null&&(At?(e=Xe,Sh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),go(e)):Sh(Xe,a.stateNode));break;case 4:n=Xe,o=At,Xe=a.stateNode.containerInfo,At=!0,Aa(e,t,a),Xe=n,At=o;break;case 0:case 11:case 14:case 15:Fa(2,a,t),lt||Fa(4,a,t),Aa(e,t,a);break;case 1:lt||(ca(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Td(a,t,n)),Aa(e,t,a);break;case 21:Aa(e,t,a);break;case 22:lt=(n=lt)||a.memoizedState!==null,Aa(e,t,a),lt=n;break;default:Aa(e,t,a)}}function Vd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{go(e)}catch(a){Me(t,t.return,a)}}}function Dd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{go(e)}catch(a){Me(t,t.return,a)}}function Dm(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Bd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Bd),t;default:throw Error(d(435,e.tag))}}function si(e,t){var a=Dm(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var o=Fm.bind(null,e,n);n.then(o,o)}})}function St(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var o=a[n],i=e,s=t,u=s;e:for(;u!==null;){switch(u.tag){case 27:if(Pa(u.type)){Xe=u.stateNode,At=!1;break e}break;case 5:Xe=u.stateNode,At=!1;break e;case 3:case 4:Xe=u.stateNode.containerInfo,At=!0;break e}u=u.return}if(Xe===null)throw Error(d(160));Ud(i,s,o),Xe=null,At=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_d(t,e),t=t.sibling}var aa=null;function _d(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:St(t,e),Tt(e),n&4&&(Fa(3,e,e.return),Zo(3,e),Fa(5,e,e.return));break;case 1:St(t,e),Tt(e),n&512&&(lt||a===null||ca(a,a.return)),n&64&&Na&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var o=aa;if(St(t,e),Tt(e),n&512&&(lt||a===null||ca(a,a.return)),n&4){var i=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,o=o.ownerDocument||o;t:switch(n){case"title":i=o.getElementsByTagName("title")[0],(!i||i[jo]||i[Je]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=o.createElement(n),o.head.insertBefore(i,o.querySelector("head > title"))),yt(i,n,a),i[Je]=e,ut(i),n=i;break e;case"link":var s=_h("link","href",o).get(n+(a.href||""));if(s){for(var u=0;u<s.length;u++)if(i=s[u],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(u,1);break t}}i=o.createElement(n),yt(i,n,a),o.head.appendChild(i);break;case"meta":if(s=_h("meta","content",o).get(n+(a.content||""))){for(u=0;u<s.length;u++)if(i=s[u],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(u,1);break t}}i=o.createElement(n),yt(i,n,a),o.head.appendChild(i);break;default:throw Error(d(468,n))}i[Je]=e,ut(i),n=i}e.stateNode=n}else Oh(o,e.type,e.stateNode);else e.stateNode=Dh(o,n,e.memoizedProps);else i!==n?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,n===null?Oh(o,e.type,e.stateNode):Dh(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&ur(e,e.memoizedProps,a.memoizedProps)}break;case 27:St(t,e),Tt(e),n&512&&(lt||a===null||ca(a,a.return)),a!==null&&n&4&&ur(e,e.memoizedProps,a.memoizedProps);break;case 5:if(St(t,e),Tt(e),n&512&&(lt||a===null||ca(a,a.return)),e.flags&32){o=e.stateNode;try{_n(o,"")}catch(G){Me(e,e.return,G)}}n&4&&e.stateNode!=null&&(o=e.memoizedProps,ur(e,o,a!==null?a.memoizedProps:o)),n&1024&&(hr=!0);break;case 6:if(St(t,e),Tt(e),n&4){if(e.stateNode===null)throw Error(d(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(G){Me(e,e.return,G)}}break;case 3:if(Ii=null,o=aa,aa=xi(t.containerInfo),St(t,e),aa=o,Tt(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{go(t.containerInfo)}catch(G){Me(e,e.return,G)}hr&&(hr=!1,Od(e));break;case 4:n=aa,aa=xi(e.stateNode.containerInfo),St(t,e),Tt(e),aa=n;break;case 12:St(t,e),Tt(e);break;case 31:St(t,e),Tt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,si(e,n)));break;case 13:St(t,e),Tt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ui=gt()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,si(e,n)));break;case 22:o=e.memoizedState!==null;var c=a!==null&&a.memoizedState!==null,g=Na,A=lt;if(Na=g||o,lt=A||c,St(t,e),lt=A,Na=g,Tt(e),n&8192)e:for(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,o&&(a===null||c||Na||lt||Nn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){c=a=t;try{if(i=c.stateNode,o)s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{u=c.stateNode;var M=c.memoizedProps.style,b=M!=null&&M.hasOwnProperty("display")?M.display:null;u.style.display=b==null||typeof b=="boolean"?"":(""+b).trim()}}catch(G){Me(c,c.return,G)}}}else if(t.tag===6){if(a===null){c=t;try{c.stateNode.nodeValue=o?"":c.memoizedProps}catch(G){Me(c,c.return,G)}}}else if(t.tag===18){if(a===null){c=t;try{var x=c.stateNode;o?Th(x,!0):Th(c.stateNode,!1)}catch(G){Me(c,c.return,G)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,si(e,a))));break;case 19:St(t,e),Tt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,si(e,n)));break;case 30:break;case 21:break;default:St(t,e),Tt(e)}}function Tt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Md(n)){a=n;break}n=n.return}if(a==null)throw Error(d(160));switch(a.tag){case 27:var o=a.stateNode,i=cr(e);ii(e,i,o);break;case 5:var s=a.stateNode;a.flags&32&&(_n(s,""),a.flags&=-33);var u=cr(e);ii(e,u,s);break;case 3:case 4:var c=a.stateNode.containerInfo,g=cr(e);dr(e,g,c);break;default:throw Error(d(161))}}catch(A){Me(e,e.return,A)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Od(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Od(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Sa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Cd(e,t.alternate,t),t=t.sibling}function Nn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Fa(4,t,t.return),Nn(t);break;case 1:ca(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&Td(t,t.return,a),Nn(t);break;case 27:il(t.stateNode);case 26:case 5:ca(t,t.return),Nn(t);break;case 22:t.memoizedState===null&&Nn(t);break;case 30:Nn(t);break;default:Nn(t)}e=e.sibling}}function Ta(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,o=e,i=t,s=i.flags;switch(i.tag){case 0:case 11:case 15:Ta(o,i,a),Zo(4,i);break;case 1:if(Ta(o,i,a),n=i,o=n.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(g){Me(n,n.return,g)}if(n=i,o=n.updateQueue,o!==null){var u=n.stateNode;try{var c=o.shared.hiddenCallbacks;if(c!==null)for(o.shared.hiddenCallbacks=null,o=0;o<c.length;o++)gc(c[o],u)}catch(g){Me(n,n.return,g)}}a&&s&64&&Sd(i),$o(i,i.return);break;case 27:Yd(i);case 26:case 5:Ta(o,i,a),a&&n===null&&s&4&&Ed(i),$o(i,i.return);break;case 12:Ta(o,i,a);break;case 31:Ta(o,i,a),a&&s&4&&Vd(o,i);break;case 13:Ta(o,i,a),a&&s&4&&Dd(o,i);break;case 22:i.memoizedState===null&&Ta(o,i,a),$o(i,i.return);break;case 30:break;default:Ta(o,i,a)}t=t.sibling}}function fr(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Do(a))}function mr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Do(e))}function na(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Rd(e,t,a,n),t=t.sibling}function Rd(e,t,a,n){var o=t.flags;switch(t.tag){case 0:case 11:case 15:na(e,t,a,n),o&2048&&Zo(9,t);break;case 1:na(e,t,a,n);break;case 3:na(e,t,a,n),o&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Do(e)));break;case 12:if(o&2048){na(e,t,a,n),e=t.stateNode;try{var i=t.memoizedProps,s=i.id,u=i.onPostCommit;typeof u=="function"&&u(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(c){Me(t,t.return,c)}}else na(e,t,a,n);break;case 31:na(e,t,a,n);break;case 13:na(e,t,a,n);break;case 23:break;case 22:i=t.stateNode,s=t.alternate,t.memoizedState!==null?i._visibility&2?na(e,t,a,n):Jo(e,t):i._visibility&2?na(e,t,a,n):(i._visibility|=2,oo(e,t,a,n,(t.subtreeFlags&10256)!==0||!1)),o&2048&&fr(s,t);break;case 24:na(e,t,a,n),o&2048&&mr(t.alternate,t);break;default:na(e,t,a,n)}}function oo(e,t,a,n,o){for(o=o&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,s=t,u=a,c=n,g=s.flags;switch(s.tag){case 0:case 11:case 15:oo(i,s,u,c,o),Zo(8,s);break;case 23:break;case 22:var A=s.stateNode;s.memoizedState!==null?A._visibility&2?oo(i,s,u,c,o):Jo(i,s):(A._visibility|=2,oo(i,s,u,c,o)),o&&g&2048&&fr(s.alternate,s);break;case 24:oo(i,s,u,c,o),o&&g&2048&&mr(s.alternate,s);break;default:oo(i,s,u,c,o)}t=t.sibling}}function Jo(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,o=n.flags;switch(n.tag){case 22:Jo(a,n),o&2048&&fr(n.alternate,n);break;case 24:Jo(a,n),o&2048&&mr(n.alternate,n);break;default:Jo(a,n)}t=t.sibling}}var Po=8192;function lo(e,t,a){if(e.subtreeFlags&Po)for(e=e.child;e!==null;)Hd(e,t,a),e=e.sibling}function Hd(e,t,a){switch(e.tag){case 26:lo(e,t,a),e.flags&Po&&e.memoizedState!==null&&Iy(a,aa,e.memoizedState,e.memoizedProps);break;case 5:lo(e,t,a);break;case 3:case 4:var n=aa;aa=xi(e.stateNode.containerInfo),lo(e,t,a),aa=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Po,Po=16777216,lo(e,t,a),Po=n):lo(e,t,a));break;default:lo(e,t,a)}}function qd(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function el(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];ct=n,Gd(n,e)}qd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ld(e),e=e.sibling}function Ld(e){switch(e.tag){case 0:case 11:case 15:el(e),e.flags&2048&&Fa(9,e,e.return);break;case 3:el(e);break;case 12:el(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ri(e)):el(e);break;default:el(e)}}function ri(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];ct=n,Gd(n,e)}qd(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Fa(8,t,t.return),ri(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,ri(t));break;default:ri(t)}e=e.sibling}}function Gd(e,t){for(;ct!==null;){var a=ct;switch(a.tag){case 0:case 11:case 15:Fa(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Do(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,ct=n;else e:for(a=e;ct!==null;){n=ct;var o=n.sibling,i=n.return;if(zd(n),n===a){ct=null;break e}if(o!==null){o.return=i,ct=o;break e}ct=i}}}var _m={getCacheForType:function(e){var t=ft(at),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return ft(at).controller.signal}},Om=typeof WeakMap=="function"?WeakMap:Map,Te=0,Ve=null,he=null,ye=0,Ee=0,Dt=null,Ka=!1,io=!1,yr=!1,Ea=0,$e=0,Xa=0,An=0,gr=0,_t=0,so=0,tl=null,Et=null,pr=!1,ui=0,Wd=0,ci=1/0,di=null,Qa=null,st=0,Za=null,ro=null,Ma=0,br=0,wr=null,Fd=null,al=0,vr=null;function Ot(){return(Te&2)!==0&&ye!==0?ye&-ye:j.T!==null?Ar():Bt()}function Kd(){if(_t===0)if((ye&536870912)===0||ve){var e=fa;fa<<=1,(fa&3932160)===0&&(fa=262144),_t=e}else _t=536870912;return e=Ut.current,e!==null&&(e.flags|=32),_t}function Mt(e,t,a){(e===Ve&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)&&(uo(e,0),$a(e,ye,_t,!1)),_(e,a),((Te&2)===0||e!==Ve)&&(e===Ve&&((Te&2)===0&&(An|=a),$e===4&&$a(e,ye,_t,!1)),da(e))}function Xd(e,t,a){if((Te&6)!==0)throw Error(d(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Ua(e,t),o=n?qm(e,t):kr(e,t,!0),i=n;do{if(o===0){io&&!n&&$a(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!Rm(a)){o=kr(e,t,!1),i=!1;continue}if(o===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var u=e;o=tl;var c=u.current.memoizedState.isDehydrated;if(c&&(uo(u,s).flags|=256),s=kr(u,s,!1),s!==2){if(yr&&!c){u.errorRecoveryDisabledLanes|=i,An|=i,o=4;break e}i=Et,Et=o,i!==null&&(Et===null?Et=i:Et.push.apply(Et,i))}o=s}if(i=!1,o!==2)continue}}if(o===1){uo(e,0),$a(e,t,0,!0);break}e:{switch(n=e,i=o,i){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t)break;case 6:$a(n,t,_t,!Ka);break e;case 2:Et=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(o=ui+300-gt(),10<o)){if($a(n,t,_t,!Ka),un(n,0,!0)!==0)break e;Ma=t,n.timeoutHandle=Nh(Qd.bind(null,n,a,Et,di,pr,t,_t,An,so,Ka,i,"Throttled",-0,0),o);break e}Qd(n,a,Et,di,pr,t,_t,An,so,Ka,i,null,-0,0)}}break}while(!0);da(e)}function Qd(e,t,a,n,o,i,s,u,c,g,A,M,b,x){if(e.timeoutHandle=-1,M=t.subtreeFlags,M&8192||(M&16785408)===16785408){M={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ya},Hd(t,i,M);var G=(i&62914560)===i?ui-gt():(i&4194048)===i?Wd-gt():0;if(G=jy(M,G),G!==null){Ma=i,e.cancelPendingCommit=G(nh.bind(null,e,t,i,a,n,o,s,u,c,A,M,null,b,x)),$a(e,i,s,!g);return}}nh(e,t,i,a,n,o,s,u,c)}function Rm(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var o=a[n],i=o.getSnapshot;o=o.value;try{if(!Ct(i(),o))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function $a(e,t,a,n){t&=~gr,t&=~An,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var o=t;0<o;){var i=31-vt(o),s=1<<i;n[i]=-1,o&=~s}a!==0&&we(e,a,t)}function hi(){return(Te&6)===0?(nl(0),!1):!0}function xr(){if(he!==null){if(Ee===0)var e=he.return;else e=he,wa=pn=null,Ds(e),Pn=null,Oo=0,e=he;for(;e!==null;)Ad(e.alternate,e),e=e.return;he=null}}function uo(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,iy(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ma=0,xr(),Ve=e,he=a=pa(e.current,null),ye=t,Ee=0,Dt=null,Ka=!1,io=Ua(e,t),yr=!1,so=_t=gr=An=Xa=$e=0,Et=tl=null,pr=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var o=31-vt(n),i=1<<o;t|=e[o],n&=~i}return Ea=t,Cl(),a}function Zd(e,t){se=null,j.H=Ko,t===Jn||t===Hl?(t=hc(),Ee=3):t===Ns?(t=hc(),Ee=4):Ee=t===Ps?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Dt=t,he===null&&($e=1,ti(e,Ft(t,e.current)))}function $d(){var e=Ut.current;return e===null?!0:(ye&4194048)===ye?Zt===null:(ye&62914560)===ye||(ye&536870912)!==0?e===Zt:!1}function Jd(){var e=j.H;return j.H=Ko,e===null?Ko:e}function Pd(){var e=j.A;return j.A=_m,e}function fi(){$e=4,Ka||(ye&4194048)!==ye&&Ut.current!==null||(io=!0),(Xa&134217727)===0&&(An&134217727)===0||Ve===null||$a(Ve,ye,_t,!1)}function kr(e,t,a){var n=Te;Te|=2;var o=Jd(),i=Pd();(Ve!==e||ye!==t)&&(di=null,uo(e,t)),t=!1;var s=$e;e:do try{if(Ee!==0&&he!==null){var u=he,c=Dt;switch(Ee){case 8:xr(),s=6;break e;case 3:case 2:case 9:case 6:Ut.current===null&&(t=!0);var g=Ee;if(Ee=0,Dt=null,co(e,u,c,g),a&&io){s=0;break e}break;default:g=Ee,Ee=0,Dt=null,co(e,u,c,g)}}Hm(),s=$e;break}catch(A){Zd(e,A)}while(!0);return t&&e.shellSuspendCounter++,wa=pn=null,Te=n,j.H=o,j.A=i,he===null&&(Ve=null,ye=0,Cl()),s}function Hm(){for(;he!==null;)eh(he)}function qm(e,t){var a=Te;Te|=2;var n=Jd(),o=Pd();Ve!==e||ye!==t?(di=null,ci=gt()+500,uo(e,t)):io=Ua(e,t);e:do try{if(Ee!==0&&he!==null){t=he;var i=Dt;t:switch(Ee){case 1:Ee=0,Dt=null,co(e,t,i,1);break;case 2:case 9:if(cc(i)){Ee=0,Dt=null,th(t);break}t=function(){Ee!==2&&Ee!==9||Ve!==e||(Ee=7),da(e)},i.then(t,t);break e;case 3:Ee=7;break e;case 4:Ee=5;break e;case 7:cc(i)?(Ee=0,Dt=null,th(t)):(Ee=0,Dt=null,co(e,t,i,7));break;case 5:var s=null;switch(he.tag){case 26:s=he.memoizedState;case 5:case 27:var u=he;if(s?Rh(s):u.stateNode.complete){Ee=0,Dt=null;var c=u.sibling;if(c!==null)he=c;else{var g=u.return;g!==null?(he=g,mi(g)):he=null}break t}}Ee=0,Dt=null,co(e,t,i,5);break;case 6:Ee=0,Dt=null,co(e,t,i,6);break;case 8:xr(),$e=6;break e;default:throw Error(d(462))}}Lm();break}catch(A){Zd(e,A)}while(!0);return wa=pn=null,j.H=n,j.A=o,Te=a,he!==null?0:(Ve=null,ye=0,Cl(),$e)}function Lm(){for(;he!==null&&!bo();)eh(he)}function eh(e){var t=jd(e.alternate,e,Ea);e.memoizedProps=e.pendingProps,t===null?mi(e):he=t}function th(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=bd(a,t,t.pendingProps,t.type,void 0,ye);break;case 11:t=bd(a,t,t.pendingProps,t.type.render,t.ref,ye);break;case 5:Ds(t);default:Ad(a,t),t=he=Pu(t,Ea),t=jd(a,t,Ea)}e.memoizedProps=e.pendingProps,t===null?mi(e):he=t}function co(e,t,a,n){wa=pn=null,Ds(t),Pn=null,Oo=0;var o=t.return;try{if(Ym(e,o,t,a,ye)){$e=1,ti(e,Ft(a,e.current)),he=null;return}}catch(i){if(o!==null)throw he=o,i;$e=1,ti(e,Ft(a,e.current)),he=null;return}t.flags&32768?(ve||n===1?e=!0:io||(ye&536870912)!==0?e=!1:(Ka=e=!0,(n===2||n===9||n===3||n===6)&&(n=Ut.current,n!==null&&n.tag===13&&(n.flags|=16384))),ah(t,e)):mi(t)}function mi(e){var t=e;do{if((t.flags&32768)!==0){ah(t,Ka);return}e=t.return;var a=zm(t.alternate,t,Ea);if(a!==null){he=a;return}if(t=t.sibling,t!==null){he=t;return}he=t=e}while(t!==null);$e===0&&($e=5)}function ah(e,t){do{var a=Um(e.alternate,e);if(a!==null){a.flags&=32767,he=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){he=e;return}he=e=a}while(e!==null);$e=6,he=null}function nh(e,t,a,n,o,i,s,u,c){e.cancelPendingCommit=null;do yi();while(st!==0);if((Te&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));if(i=t.lanes|t.childLanes,i|=cs,R(e,a,i,s,u,c),e===Ve&&(he=Ve=null,ye=0),ro=t,Za=e,Ma=a,br=i,wr=o,Fd=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Km(rn,function(){return rh(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=j.T,j.T=null,o=D.p,D.p=2,s=Te,Te|=4;try{Vm(e,t,a)}finally{Te=s,D.p=o,j.T=n}}st=1,oh(),lh(),ih()}}function oh(){if(st===1){st=0;var e=Za,t=ro,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=j.T,j.T=null;var n=D.p;D.p=2;var o=Te;Te|=4;try{_d(t,e);var i=zr,s=Gu(e.containerInfo),u=i.focusedElem,c=i.selectionRange;if(s!==u&&u&&u.ownerDocument&&Lu(u.ownerDocument.documentElement,u)){if(c!==null&&ls(u)){var g=c.start,A=c.end;if(A===void 0&&(A=g),"selectionStart"in u)u.selectionStart=g,u.selectionEnd=Math.min(A,u.value.length);else{var M=u.ownerDocument||document,b=M&&M.defaultView||window;if(b.getSelection){var x=b.getSelection(),G=u.textContent.length,ae=Math.min(c.start,G),Ce=c.end===void 0?ae:Math.min(c.end,G);!x.extend&&ae>Ce&&(s=Ce,Ce=ae,ae=s);var m=qu(u,ae),f=qu(u,Ce);if(m&&f&&(x.rangeCount!==1||x.anchorNode!==m.node||x.anchorOffset!==m.offset||x.focusNode!==f.node||x.focusOffset!==f.offset)){var y=M.createRange();y.setStart(m.node,m.offset),x.removeAllRanges(),ae>Ce?(x.addRange(y),x.extend(f.node,f.offset)):(y.setEnd(f.node,f.offset),x.addRange(y))}}}}for(M=[],x=u;x=x.parentNode;)x.nodeType===1&&M.push({element:x,left:x.scrollLeft,top:x.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<M.length;u++){var E=M[u];E.element.scrollLeft=E.left,E.element.scrollTop=E.top}}Si=!!Cr,zr=Cr=null}finally{Te=o,D.p=n,j.T=a}}e.current=t,st=2}}function lh(){if(st===2){st=0;var e=Za,t=ro,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=j.T,j.T=null;var n=D.p;D.p=2;var o=Te;Te|=4;try{Cd(e,t.alternate,t)}finally{Te=o,D.p=n,j.T=a}}st=3}}function ih(){if(st===4||st===3){st=0,pl();var e=Za,t=ro,a=Ma,n=Fd;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?st=5:(st=0,ro=Za=null,sh(e,e.pendingLanes));var o=e.pendingLanes;if(o===0&&(Qa=null),it(a),t=t.stateNode,wt&&typeof wt.onCommitFiberRoot=="function")try{wt.onCommitFiberRoot(ha,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=j.T,o=D.p,D.p=2,j.T=null;try{for(var i=e.onRecoverableError,s=0;s<n.length;s++){var u=n[s];i(u.value,{componentStack:u.stack})}}finally{j.T=t,D.p=o}}(Ma&3)!==0&&yi(),da(e),o=e.pendingLanes,(a&261930)!==0&&(o&42)!==0?e===vr?al++:(al=0,vr=e):al=0,nl(0)}}function sh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Do(t)))}function yi(){return oh(),lh(),ih(),rh()}function rh(){if(st!==5)return!1;var e=Za,t=br;br=0;var a=it(Ma),n=j.T,o=D.p;try{D.p=32>a?32:a,j.T=null,a=wr,wr=null;var i=Za,s=Ma;if(st=0,ro=Za=null,Ma=0,(Te&6)!==0)throw Error(d(331));var u=Te;if(Te|=4,Ld(i.current),Rd(i,i.current,s,a),Te=u,nl(0,!1),wt&&typeof wt.onPostCommitFiberRoot=="function")try{wt.onPostCommitFiberRoot(ha,i)}catch{}return!0}finally{D.p=o,j.T=n,sh(e,t)}}function uh(e,t,a){t=Ft(a,t),t=Js(e.stateNode,t,2),e=La(e,t,2),e!==null&&(_(e,2),da(e))}function Me(e,t,a){if(e.tag===3)uh(e,e,a);else for(;t!==null;){if(t.tag===3){uh(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Qa===null||!Qa.has(n))){e=Ft(a,e),a=cd(2),n=La(t,a,2),n!==null&&(dd(a,n,t,e),_(n,2),da(n));break}}t=t.return}}function Ir(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Om;var o=new Set;n.set(t,o)}else o=n.get(t),o===void 0&&(o=new Set,n.set(t,o));o.has(a)||(yr=!0,o.add(a),e=Gm.bind(null,e,t,a),t.then(e,e))}function Gm(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ve===e&&(ye&a)===a&&($e===4||$e===3&&(ye&62914560)===ye&&300>gt()-ui?(Te&2)===0&&uo(e,0):gr|=a,so===ye&&(so=0)),da(e)}function ch(e,t){t===0&&(t=xo()),e=mn(e,t),e!==null&&(_(e,t),da(e))}function Wm(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),ch(e,a)}function Fm(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,o=e.memoizedState;o!==null&&(a=o.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(d(314))}n!==null&&n.delete(t),ch(e,a)}function Km(e,t){return je(e,t)}var gi=null,ho=null,jr=!1,pi=!1,Nr=!1,Ja=0;function da(e){e!==ho&&e.next===null&&(ho===null?gi=ho=e:ho=ho.next=e),pi=!0,jr||(jr=!0,Qm())}function nl(e,t){if(!Nr&&pi){Nr=!0;do for(var a=!1,n=gi;n!==null;){if(e!==0){var o=n.pendingLanes;if(o===0)var i=0;else{var s=n.suspendedLanes,u=n.pingedLanes;i=(1<<31-vt(42|e)+1)-1,i&=o&~(s&~u),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,mh(n,i))}else i=ye,i=un(n,n===Ve?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||Ua(n,i)||(a=!0,mh(n,i));n=n.next}while(a);Nr=!1}}function Xm(){dh()}function dh(){pi=jr=!1;var e=0;Ja!==0&&ly()&&(e=Ja);for(var t=gt(),a=null,n=gi;n!==null;){var o=n.next,i=hh(n,t);i===0?(n.next=null,a===null?gi=o:a.next=o,o===null&&(ho=a)):(a=n,(e!==0||(i&3)!==0)&&(pi=!0)),n=o}st!==0&&st!==5||nl(e),Ja!==0&&(Ja=0)}function hh(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-vt(i),u=1<<s,c=o[s];c===-1?((u&a)===0||(u&n)!==0)&&(o[s]=Ri(u,t)):c<=t&&(e.expiredLanes|=u),i&=~u}if(t=Ve,a=ye,a=un(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&qt(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ua(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&qt(n),it(a)){case 2:case 8:a=Ue;break;case 32:a=rn;break;case 268435456:a=Mn;break;default:a=rn}return n=fh.bind(null,e),a=je(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&qt(n),e.callbackPriority=2,e.callbackNode=null,2}function fh(e,t){if(st!==0&&st!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(yi()&&e.callbackNode!==a)return null;var n=ye;return n=un(e,e===Ve?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Xd(e,n,t),hh(e,gt()),e.callbackNode!=null&&e.callbackNode===a?fh.bind(null,e):null)}function mh(e,t){if(yi())return null;Xd(e,t,!0)}function Qm(){sy(function(){(Te&6)!==0?je(En,Xm):dh()})}function Ar(){if(Ja===0){var e=Zn;e===0&&(e=za,za<<=1,(za&261888)===0&&(za=256)),Ja=e}return Ja}function yh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Nl(""+e)}function gh(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Zm(e,t,a,n,o){if(t==="submit"&&a&&a.stateNode===o){var i=yh((o[xt]||null).action),s=n.submitter;s&&(t=(t=s[xt]||null)?yh(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var u=new El("action","action",null,n,o);e.push({event:u,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Ja!==0){var c=s?gh(o,s):new FormData(o);Fs(a,{pending:!0,data:c,method:o.method,action:i},null,c)}}else typeof i=="function"&&(u.preventDefault(),c=s?gh(o,s):new FormData(o),Fs(a,{pending:!0,data:c,method:o.method,action:i},i,c))},currentTarget:o}]})}}for(var Sr=0;Sr<us.length;Sr++){var Tr=us[Sr],$m=Tr.toLowerCase(),Jm=Tr[0].toUpperCase()+Tr.slice(1);ta($m,"on"+Jm)}ta(Ku,"onAnimationEnd"),ta(Xu,"onAnimationIteration"),ta(Qu,"onAnimationStart"),ta("dblclick","onDoubleClick"),ta("focusin","onFocus"),ta("focusout","onBlur"),ta(mm,"onTransitionRun"),ta(ym,"onTransitionStart"),ta(gm,"onTransitionCancel"),ta(Zu,"onTransitionEnd"),Vn("onMouseEnter",["mouseout","mouseover"]),Vn("onMouseLeave",["mouseout","mouseover"]),Vn("onPointerEnter",["pointerout","pointerover"]),Vn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ol="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Pm=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ol));function ph(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],o=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var s=n.length-1;0<=s;s--){var u=n[s],c=u.instance,g=u.currentTarget;if(u=u.listener,c!==i&&o.isPropagationStopped())break e;i=u,o.currentTarget=g;try{i(o)}catch(A){Bl(A)}o.currentTarget=null,i=c}else for(s=0;s<n.length;s++){if(u=n[s],c=u.instance,g=u.currentTarget,u=u.listener,c!==i&&o.isPropagationStopped())break e;i=u,o.currentTarget=g;try{i(o)}catch(A){Bl(A)}o.currentTarget=null,i=c}}}}function fe(e,t){var a=t[Hi];a===void 0&&(a=t[Hi]=new Set);var n=e+"__bubble";a.has(n)||(bh(t,e,2,!1),a.add(n))}function Er(e,t,a){var n=0;t&&(n|=4),bh(a,e,n,t)}var bi="_reactListening"+Math.random().toString(36).slice(2);function Mr(e){if(!e[bi]){e[bi]=!0,du.forEach(function(a){a!=="selectionchange"&&(Pm.has(a)||Er(a,!1,e),Er(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[bi]||(t[bi]=!0,Er("selectionchange",!1,t))}}function bh(e,t,a,n){switch(Kh(t)){case 2:var o=Sy;break;case 8:o=Ty;break;default:o=Wr}a=o.bind(null,t,a,e),o=void 0,!Zi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),n?o!==void 0?e.addEventListener(t,a,{capture:!0,passive:o}):e.addEventListener(t,a,!0):o!==void 0?e.addEventListener(t,a,{passive:o}):e.addEventListener(t,a,!1)}function Yr(e,t,a,n,o){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var u=n.stateNode.containerInfo;if(u===o)break;if(s===4)for(s=n.return;s!==null;){var c=s.tag;if((c===3||c===4)&&s.stateNode.containerInfo===o)return;s=s.return}for(;u!==null;){if(s=Cn(u),s===null)return;if(c=s.tag,c===5||c===6||c===26||c===27){n=i=s;continue e}u=u.parentNode}}n=n.return}Iu(function(){var g=i,A=Xi(a),M=[];e:{var b=$u.get(e);if(b!==void 0){var x=El,G=e;switch(e){case"keypress":if(Sl(a)===0)break e;case"keydown":case"keyup":x=Ff;break;case"focusin":G="focus",x=es;break;case"focusout":G="blur",x=es;break;case"beforeblur":case"afterblur":x=es;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=Au;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=zf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=Qf;break;case Ku:case Xu:case Qu:x=Df;break;case Zu:x=$f;break;case"scroll":case"scrollend":x=Bf;break;case"wheel":x=Pf;break;case"copy":case"cut":case"paste":x=Of;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=Tu;break;case"toggle":case"beforetoggle":x=tm}var ae=(t&4)!==0,Ce=!ae&&(e==="scroll"||e==="scrollend"),m=ae?b!==null?b+"Capture":null:b;ae=[];for(var f=g,y;f!==null;){var E=f;if(y=E.stateNode,E=E.tag,E!==5&&E!==26&&E!==27||y===null||m===null||(E=Ao(f,m),E!=null&&ae.push(ll(f,E,y))),Ce)break;f=f.return}0<ae.length&&(b=new x(b,G,null,a,A),M.push({event:b,listeners:ae}))}}if((t&7)===0){e:{if(b=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",b&&a!==Ki&&(G=a.relatedTarget||a.fromElement)&&(Cn(G)||G[Bn]))break e;if((x||b)&&(b=A.window===A?A:(b=A.ownerDocument)?b.defaultView||b.parentWindow:window,x?(G=a.relatedTarget||a.toElement,x=g,G=G?Cn(G):null,G!==null&&(Ce=U(G),ae=G.tag,G!==Ce||ae!==5&&ae!==27&&ae!==6)&&(G=null)):(x=null,G=g),x!==G)){if(ae=Au,E="onMouseLeave",m="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(ae=Tu,E="onPointerLeave",m="onPointerEnter",f="pointer"),Ce=x==null?b:No(x),y=G==null?b:No(G),b=new ae(E,f+"leave",x,a,A),b.target=Ce,b.relatedTarget=y,E=null,Cn(A)===g&&(ae=new ae(m,f+"enter",G,a,A),ae.target=y,ae.relatedTarget=Ce,E=ae),Ce=E,x&&G)t:{for(ae=ey,m=x,f=G,y=0,E=m;E;E=ae(E))y++;E=0;for(var J=f;J;J=ae(J))E++;for(;0<y-E;)m=ae(m),y--;for(;0<E-y;)f=ae(f),E--;for(;y--;){if(m===f||f!==null&&m===f.alternate){ae=m;break t}m=ae(m),f=ae(f)}ae=null}else ae=null;x!==null&&wh(M,b,x,ae,!1),G!==null&&Ce!==null&&wh(M,Ce,G,ae,!0)}}e:{if(b=g?No(g):window,x=b.nodeName&&b.nodeName.toLowerCase(),x==="select"||x==="input"&&b.type==="file")var Ne=Vu;else if(zu(b))if(Du)Ne=dm;else{Ne=um;var F=rm}else x=b.nodeName,!x||x.toLowerCase()!=="input"||b.type!=="checkbox"&&b.type!=="radio"?g&&Fi(g.elementType)&&(Ne=Vu):Ne=cm;if(Ne&&(Ne=Ne(e,g))){Uu(M,Ne,a,A);break e}F&&F(e,b,g),e==="focusout"&&g&&b.type==="number"&&g.memoizedProps.value!=null&&Wi(b,"number",b.value)}switch(F=g?No(g):window,e){case"focusin":(zu(F)||F.contentEditable==="true")&&(qn=F,is=g,zo=null);break;case"focusout":zo=is=qn=null;break;case"mousedown":ss=!0;break;case"contextmenu":case"mouseup":case"dragend":ss=!1,Wu(M,a,A);break;case"selectionchange":if(fm)break;case"keydown":case"keyup":Wu(M,a,A)}var ue;if(as)e:{switch(e){case"compositionstart":var ge="onCompositionStart";break e;case"compositionend":ge="onCompositionEnd";break e;case"compositionupdate":ge="onCompositionUpdate";break e}ge=void 0}else Hn?Bu(e,a)&&(ge="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ge="onCompositionStart");ge&&(Eu&&a.locale!=="ko"&&(Hn||ge!=="onCompositionStart"?ge==="onCompositionEnd"&&Hn&&(ue=ju()):(Va=A,$i="value"in Va?Va.value:Va.textContent,Hn=!0)),F=wi(g,ge),0<F.length&&(ge=new Su(ge,e,null,a,A),M.push({event:ge,listeners:F}),ue?ge.data=ue:(ue=Cu(a),ue!==null&&(ge.data=ue)))),(ue=nm?om(e,a):lm(e,a))&&(ge=wi(g,"onBeforeInput"),0<ge.length&&(F=new Su("onBeforeInput","beforeinput",null,a,A),M.push({event:F,listeners:ge}),F.data=ue)),Zm(M,e,g,a,A)}ph(M,t)})}function ll(e,t,a){return{instance:e,listener:t,currentTarget:a}}function wi(e,t){for(var a=t+"Capture",n=[];e!==null;){var o=e,i=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||i===null||(o=Ao(e,a),o!=null&&n.unshift(ll(e,o,i)),o=Ao(e,t),o!=null&&n.push(ll(e,o,i))),e.tag===3)return n;e=e.return}return[]}function ey(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function wh(e,t,a,n,o){for(var i=t._reactName,s=[];a!==null&&a!==n;){var u=a,c=u.alternate,g=u.stateNode;if(u=u.tag,c!==null&&c===n)break;u!==5&&u!==26&&u!==27||g===null||(c=g,o?(g=Ao(a,i),g!=null&&s.unshift(ll(a,g,c))):o||(g=Ao(a,i),g!=null&&s.push(ll(a,g,c)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var ty=/\r\n?/g,ay=/\u0000|\uFFFD/g;function vh(e){return(typeof e=="string"?e:""+e).replace(ty,`
`).replace(ay,"")}function xh(e,t){return t=vh(t),vh(e)===t}function Be(e,t,a,n,o,i){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||_n(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&_n(e,""+n);break;case"className":Il(e,"class",n);break;case"tabIndex":Il(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Il(e,a,n);break;case"style":xu(e,n,i);break;case"data":if(t!=="object"){Il(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Nl(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&Be(e,t,"name",o.name,o,null),Be(e,t,"formEncType",o.formEncType,o,null),Be(e,t,"formMethod",o.formMethod,o,null),Be(e,t,"formTarget",o.formTarget,o,null)):(Be(e,t,"encType",o.encType,o,null),Be(e,t,"method",o.method,o,null),Be(e,t,"target",o.target,o,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Nl(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=ya);break;case"onScroll":n!=null&&fe("scroll",e);break;case"onScrollEnd":n!=null&&fe("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(o.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Nl(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":fe("beforetoggle",e),fe("toggle",e),kl(e,"popover",n);break;case"xlinkActuate":ma(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ma(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ma(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ma(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ma(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ma(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ma(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ma(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ma(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":kl(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Mf.get(a)||a,kl(e,a,n))}}function Br(e,t,a,n,o,i){switch(a){case"style":xu(e,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(o.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"children":typeof n=="string"?_n(e,n):(typeof n=="number"||typeof n=="bigint")&&_n(e,""+n);break;case"onScroll":n!=null&&fe("scroll",e);break;case"onScrollEnd":n!=null&&fe("scrollend",e);break;case"onClick":n!=null&&(e.onclick=ya);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!hu.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(o=a.endsWith("Capture"),t=a.slice(2,o?a.length-7:void 0),i=e[xt]||null,i=i!=null?i[a]:null,typeof i=="function"&&e.removeEventListener(t,i,o),typeof n=="function")){typeof i!="function"&&i!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,o);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):kl(e,a,n)}}}function yt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":fe("error",e),fe("load",e);var n=!1,o=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":n=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Be(e,t,i,s,a,null)}}o&&Be(e,t,"srcSet",a.srcSet,a,null),n&&Be(e,t,"src",a.src,a,null);return;case"input":fe("invalid",e);var u=i=s=o=null,c=null,g=null;for(n in a)if(a.hasOwnProperty(n)){var A=a[n];if(A!=null)switch(n){case"name":o=A;break;case"type":s=A;break;case"checked":c=A;break;case"defaultChecked":g=A;break;case"value":i=A;break;case"defaultValue":u=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(d(137,t));break;default:Be(e,t,n,A,a,null)}}pu(e,i,u,c,g,s,o,!1);return;case"select":fe("invalid",e),n=s=i=null;for(o in a)if(a.hasOwnProperty(o)&&(u=a[o],u!=null))switch(o){case"value":i=u;break;case"defaultValue":s=u;break;case"multiple":n=u;default:Be(e,t,o,u,a,null)}t=i,a=s,e.multiple=!!n,t!=null?Dn(e,!!n,t,!1):a!=null&&Dn(e,!!n,a,!0);return;case"textarea":fe("invalid",e),i=o=n=null;for(s in a)if(a.hasOwnProperty(s)&&(u=a[s],u!=null))switch(s){case"value":n=u;break;case"defaultValue":o=u;break;case"children":i=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(d(91));break;default:Be(e,t,s,u,a,null)}wu(e,n,o,i);return;case"option":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Be(e,t,c,n,a,null)}return;case"dialog":fe("beforetoggle",e),fe("toggle",e),fe("cancel",e),fe("close",e);break;case"iframe":case"object":fe("load",e);break;case"video":case"audio":for(n=0;n<ol.length;n++)fe(ol[n],e);break;case"image":fe("error",e),fe("load",e);break;case"details":fe("toggle",e);break;case"embed":case"source":case"link":fe("error",e),fe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in a)if(a.hasOwnProperty(g)&&(n=a[g],n!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Be(e,t,g,n,a,null)}return;default:if(Fi(t)){for(A in a)a.hasOwnProperty(A)&&(n=a[A],n!==void 0&&Br(e,t,A,n,a,void 0));return}}for(u in a)a.hasOwnProperty(u)&&(n=a[u],n!=null&&Be(e,t,u,n,a,null))}function ny(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,i=null,s=null,u=null,c=null,g=null,A=null;for(x in a){var M=a[x];if(a.hasOwnProperty(x)&&M!=null)switch(x){case"checked":break;case"value":break;case"defaultValue":c=M;default:n.hasOwnProperty(x)||Be(e,t,x,null,n,M)}}for(var b in n){var x=n[b];if(M=a[b],n.hasOwnProperty(b)&&(x!=null||M!=null))switch(b){case"type":i=x;break;case"name":o=x;break;case"checked":g=x;break;case"defaultChecked":A=x;break;case"value":s=x;break;case"defaultValue":u=x;break;case"children":case"dangerouslySetInnerHTML":if(x!=null)throw Error(d(137,t));break;default:x!==M&&Be(e,t,b,x,n,M)}}Gi(e,s,u,c,g,A,i,o);return;case"select":x=s=u=b=null;for(i in a)if(c=a[i],a.hasOwnProperty(i)&&c!=null)switch(i){case"value":break;case"multiple":x=c;default:n.hasOwnProperty(i)||Be(e,t,i,null,n,c)}for(o in n)if(i=n[o],c=a[o],n.hasOwnProperty(o)&&(i!=null||c!=null))switch(o){case"value":b=i;break;case"defaultValue":u=i;break;case"multiple":s=i;default:i!==c&&Be(e,t,o,i,n,c)}t=u,a=s,n=x,b!=null?Dn(e,!!a,b,!1):!!n!=!!a&&(t!=null?Dn(e,!!a,t,!0):Dn(e,!!a,a?[]:"",!1));return;case"textarea":x=b=null;for(u in a)if(o=a[u],a.hasOwnProperty(u)&&o!=null&&!n.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:Be(e,t,u,null,n,o)}for(s in n)if(o=n[s],i=a[s],n.hasOwnProperty(s)&&(o!=null||i!=null))switch(s){case"value":b=o;break;case"defaultValue":x=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(d(91));break;default:o!==i&&Be(e,t,s,o,n,i)}bu(e,b,x);return;case"option":for(var G in a)if(b=a[G],a.hasOwnProperty(G)&&b!=null&&!n.hasOwnProperty(G))switch(G){case"selected":e.selected=!1;break;default:Be(e,t,G,null,n,b)}for(c in n)if(b=n[c],x=a[c],n.hasOwnProperty(c)&&b!==x&&(b!=null||x!=null))switch(c){case"selected":e.selected=b&&typeof b!="function"&&typeof b!="symbol";break;default:Be(e,t,c,b,n,x)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ae in a)b=a[ae],a.hasOwnProperty(ae)&&b!=null&&!n.hasOwnProperty(ae)&&Be(e,t,ae,null,n,b);for(g in n)if(b=n[g],x=a[g],n.hasOwnProperty(g)&&b!==x&&(b!=null||x!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(d(137,t));break;default:Be(e,t,g,b,n,x)}return;default:if(Fi(t)){for(var Ce in a)b=a[Ce],a.hasOwnProperty(Ce)&&b!==void 0&&!n.hasOwnProperty(Ce)&&Br(e,t,Ce,void 0,n,b);for(A in n)b=n[A],x=a[A],!n.hasOwnProperty(A)||b===x||b===void 0&&x===void 0||Br(e,t,A,b,n,x);return}}for(var m in a)b=a[m],a.hasOwnProperty(m)&&b!=null&&!n.hasOwnProperty(m)&&Be(e,t,m,null,n,b);for(M in n)b=n[M],x=a[M],!n.hasOwnProperty(M)||b===x||b==null&&x==null||Be(e,t,M,b,n,x)}function kh(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function oy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var o=a[n],i=o.transferSize,s=o.initiatorType,u=o.duration;if(i&&u&&kh(s)){for(s=0,u=o.responseEnd,n+=1;n<a.length;n++){var c=a[n],g=c.startTime;if(g>u)break;var A=c.transferSize,M=c.initiatorType;A&&kh(M)&&(c=c.responseEnd,s+=A*(c<u?1:(u-g)/(c-g)))}if(--n,t+=8*(i+s)/(o.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Cr=null,zr=null;function vi(e){return e.nodeType===9?e:e.ownerDocument}function Ih(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function jh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Ur(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Vr=null;function ly(){var e=window.event;return e&&e.type==="popstate"?e===Vr?!1:(Vr=e,!0):(Vr=null,!1)}var Nh=typeof setTimeout=="function"?setTimeout:void 0,iy=typeof clearTimeout=="function"?clearTimeout:void 0,Ah=typeof Promise=="function"?Promise:void 0,sy=typeof queueMicrotask=="function"?queueMicrotask:typeof Ah<"u"?function(e){return Ah.resolve(null).then(e).catch(ry)}:Nh;function ry(e){setTimeout(function(){throw e})}function Pa(e){return e==="head"}function Sh(e,t){var a=t,n=0;do{var o=a.nextSibling;if(e.removeChild(a),o&&o.nodeType===8)if(a=o.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(o),go(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")il(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,il(a);for(var i=a.firstChild;i;){var s=i.nextSibling,u=i.nodeName;i[jo]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=s}}else a==="body"&&il(e.ownerDocument.body);a=o}while(a);go(t)}function Th(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function Dr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Dr(a),qi(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function uy(e,t,a,n){for(;e.nodeType===1;){var o=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[jo])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==o.rel||e.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||e.getAttribute("title")!==(o.title==null?null:o.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(o.src==null?null:o.src)||e.getAttribute("type")!==(o.type==null?null:o.type)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=o.name==null?null:""+o.name;if(o.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=$t(e.nextSibling),e===null)break}return null}function cy(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=$t(e.nextSibling),e===null))return null;return e}function Eh(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=$t(e.nextSibling),e===null))return null;return e}function _r(e){return e.data==="$?"||e.data==="$~"}function Or(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function dy(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function $t(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Rr=null;function Mh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return $t(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Yh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Bh(e,t,a){switch(t=vi(a),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function il(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);qi(e)}var Jt=new Map,Ch=new Set;function xi(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ya=D.d;D.d={f:hy,r:fy,D:my,C:yy,L:gy,m:py,X:wy,S:by,M:vy};function hy(){var e=Ya.f(),t=hi();return e||t}function fy(e){var t=zn(e);t!==null&&t.tag===5&&t.type==="form"?Zc(t):Ya.r(e)}var fo=typeof document>"u"?null:document;function zh(e,t,a){var n=fo;if(n&&typeof t=="string"&&t){var o=Gt(t);o='link[rel="'+e+'"][href="'+o+'"]',typeof a=="string"&&(o+='[crossorigin="'+a+'"]'),Ch.has(o)||(Ch.add(o),e={rel:e,crossOrigin:a,href:t},n.querySelector(o)===null&&(t=n.createElement("link"),yt(t,"link",e),ut(t),n.head.appendChild(t)))}}function my(e){Ya.D(e),zh("dns-prefetch",e,null)}function yy(e,t){Ya.C(e,t),zh("preconnect",e,t)}function gy(e,t,a){Ya.L(e,t,a);var n=fo;if(n&&e&&t){var o='link[rel="preload"][as="'+Gt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(o+='[imagesrcset="'+Gt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(o+='[imagesizes="'+Gt(a.imageSizes)+'"]')):o+='[href="'+Gt(e)+'"]';var i=o;switch(t){case"style":i=mo(e);break;case"script":i=yo(e)}Jt.has(i)||(e=B({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Jt.set(i,e),n.querySelector(o)!==null||t==="style"&&n.querySelector(sl(i))||t==="script"&&n.querySelector(rl(i))||(t=n.createElement("link"),yt(t,"link",e),ut(t),n.head.appendChild(t)))}}function py(e,t){Ya.m(e,t);var a=fo;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",o='link[rel="modulepreload"][as="'+Gt(n)+'"][href="'+Gt(e)+'"]',i=o;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=yo(e)}if(!Jt.has(i)&&(e=B({rel:"modulepreload",href:e},t),Jt.set(i,e),a.querySelector(o)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(rl(i)))return}n=a.createElement("link"),yt(n,"link",e),ut(n),a.head.appendChild(n)}}}function by(e,t,a){Ya.S(e,t,a);var n=fo;if(n&&e){var o=Un(n).hoistableStyles,i=mo(e);t=t||"default";var s=o.get(i);if(!s){var u={loading:0,preload:null};if(s=n.querySelector(sl(i)))u.loading=5;else{e=B({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Jt.get(i))&&Hr(e,a);var c=s=n.createElement("link");ut(c),yt(c,"link",e),c._p=new Promise(function(g,A){c.onload=g,c.onerror=A}),c.addEventListener("load",function(){u.loading|=1}),c.addEventListener("error",function(){u.loading|=2}),u.loading|=4,ki(s,t,n)}s={type:"stylesheet",instance:s,count:1,state:u},o.set(i,s)}}}function wy(e,t){Ya.X(e,t);var a=fo;if(a&&e){var n=Un(a).hoistableScripts,o=yo(e),i=n.get(o);i||(i=a.querySelector(rl(o)),i||(e=B({src:e,async:!0},t),(t=Jt.get(o))&&qr(e,t),i=a.createElement("script"),ut(i),yt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(o,i))}}function vy(e,t){Ya.M(e,t);var a=fo;if(a&&e){var n=Un(a).hoistableScripts,o=yo(e),i=n.get(o);i||(i=a.querySelector(rl(o)),i||(e=B({src:e,async:!0,type:"module"},t),(t=Jt.get(o))&&qr(e,t),i=a.createElement("script"),ut(i),yt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(o,i))}}function Uh(e,t,a,n){var o=(o=le.current)?xi(o):null;if(!o)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=mo(a.href),a=Un(o).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=mo(a.href);var i=Un(o).hoistableStyles,s=i.get(e);if(s||(o=o.ownerDocument||o,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=o.querySelector(sl(e)))&&!i._p&&(s.instance=i,s.state.loading=5),Jt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Jt.set(e,a),i||xy(o,e,a,s.state))),t&&n===null)throw Error(d(528,""));return s}if(t&&n!==null)throw Error(d(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=yo(a),a=Un(o).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function mo(e){return'href="'+Gt(e)+'"'}function sl(e){return'link[rel="stylesheet"]['+e+"]"}function Vh(e){return B({},e,{"data-precedence":e.precedence,precedence:null})}function xy(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),yt(t,"link",a),ut(t),e.head.appendChild(t))}function yo(e){return'[src="'+Gt(e)+'"]'}function rl(e){return"script[async]"+e}function Dh(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Gt(a.href)+'"]');if(n)return t.instance=n,ut(n),n;var o=B({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),ut(n),yt(n,"style",o),ki(n,a.precedence,e),t.instance=n;case"stylesheet":o=mo(a.href);var i=e.querySelector(sl(o));if(i)return t.state.loading|=4,t.instance=i,ut(i),i;n=Vh(a),(o=Jt.get(o))&&Hr(n,o),i=(e.ownerDocument||e).createElement("link"),ut(i);var s=i;return s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),yt(i,"link",n),t.state.loading|=4,ki(i,a.precedence,e),t.instance=i;case"script":return i=yo(a.src),(o=e.querySelector(rl(i)))?(t.instance=o,ut(o),o):(n=a,(o=Jt.get(i))&&(n=B({},a),qr(n,o)),e=e.ownerDocument||e,o=e.createElement("script"),ut(o),yt(o,"link",n),e.head.appendChild(o),t.instance=o);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,ki(n,a.precedence,e));return t.instance}function ki(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=n.length?n[n.length-1]:null,i=o,s=0;s<n.length;s++){var u=n[s];if(u.dataset.precedence===t)i=u;else if(i!==o)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Hr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function qr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ii=null;function _h(e,t,a){if(Ii===null){var n=new Map,o=Ii=new Map;o.set(a,n)}else o=Ii,n=o.get(a),n||(n=new Map,o.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),o=0;o<a.length;o++){var i=a[o];if(!(i[jo]||i[Je]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var u=n.get(s);u?u.push(i):n.set(s,[i])}}return n}function Oh(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function ky(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Rh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Iy(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var o=mo(n.href),i=t.querySelector(sl(o));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ji.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,ut(i);return}i=t.ownerDocument||t,n=Vh(n),(o=Jt.get(o))&&Hr(n,o),i=i.createElement("link"),ut(i);var s=i;s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),yt(i,"link",n),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=ji.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Lr=0;function jy(e,t){return e.stylesheets&&e.count===0&&Ai(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&Ai(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Lr===0&&(Lr=62500*oy());var o=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ai(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Lr?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(o)}}:null}function ji(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ai(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Ni=null;function Ai(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ni=new Map,t.forEach(Ny,e),Ni=null,ji.call(e))}function Ny(e,t){if(!(t.state.loading&4)){var a=Ni.get(e);if(a)var n=a.get(null);else{a=new Map,Ni.set(e,a);for(var o=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<o.length;i++){var s=o[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),n=s)}n&&a.set(null,n)}o=t.instance,s=o.getAttribute("data-precedence"),i=a.get(s)||n,i===n&&a.set(null,o),a.set(s,o),this.count++,n=ji.bind(this),o.addEventListener("load",n),o.addEventListener("error",n),i?i.parentNode.insertBefore(o,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(o,e.firstChild)),t.state.loading|=4}}var ul={$$typeof:re,Provider:null,Consumer:null,_currentValue:L,_currentValue2:L,_threadCount:0};function Ay(e,t,a,n,o,i,s,u,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ko(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ko(0),this.hiddenUpdates=ko(null),this.identifierPrefix=n,this.onUncaughtError=o,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function Hh(e,t,a,n,o,i,s,u,c,g,A,M){return e=new Ay(e,t,a,s,c,g,A,M,u),t=1,i===!0&&(t|=24),i=zt(3,null,null,t),e.current=i,i.stateNode=e,t=ks(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:t},As(i),e}function qh(e){return e?(e=Wn,e):Wn}function Lh(e,t,a,n,o,i){o=qh(o),n.context===null?n.context=o:n.pendingContext=o,n=qa(t),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=La(e,n,t),a!==null&&(Mt(a,e,t),Ho(a,e,t))}function Gh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Gr(e,t){Gh(e,t),(e=e.alternate)&&Gh(e,t)}function Wh(e){if(e.tag===13||e.tag===31){var t=mn(e,67108864);t!==null&&Mt(t,e,67108864),Gr(e,67108864)}}function Fh(e){if(e.tag===13||e.tag===31){var t=Ot();t=sa(t);var a=mn(e,t);a!==null&&Mt(a,e,t),Gr(e,t)}}var Si=!0;function Sy(e,t,a,n){var o=j.T;j.T=null;var i=D.p;try{D.p=2,Wr(e,t,a,n)}finally{D.p=i,j.T=o}}function Ty(e,t,a,n){var o=j.T;j.T=null;var i=D.p;try{D.p=8,Wr(e,t,a,n)}finally{D.p=i,j.T=o}}function Wr(e,t,a,n){if(Si){var o=Fr(n);if(o===null)Yr(e,t,n,Ti,a),Xh(e,n);else if(My(o,e,t,a,n))n.stopPropagation();else if(Xh(e,n),t&4&&-1<Ey.indexOf(e)){for(;o!==null;){var i=zn(o);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=ia(i.pendingLanes);if(s!==0){var u=i;for(u.pendingLanes|=2,u.entangledLanes|=2;s;){var c=1<<31-vt(s);u.entanglements[1]|=c,s&=~c}da(i),(Te&6)===0&&(ci=gt()+500,nl(0))}}break;case 31:case 13:u=mn(i,2),u!==null&&Mt(u,i,2),hi(),Gr(i,2)}if(i=Fr(n),i===null&&Yr(e,t,n,Ti,a),i===o)break;o=i}o!==null&&n.stopPropagation()}else Yr(e,t,n,null,a)}}function Fr(e){return e=Xi(e),Kr(e)}var Ti=null;function Kr(e){if(Ti=null,e=Cn(e),e!==null){var t=U(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=p(t),e!==null)return e;e=null}else if(a===31){if(e=C(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ti=e,null}function Kh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Tn()){case En:return 2;case Ue:return 8;case rn:case bl:return 32;case Mn:return 268435456;default:return 32}default:return 32}}var Xr=!1,en=null,tn=null,an=null,cl=new Map,dl=new Map,nn=[],Ey="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Xh(e,t){switch(e){case"focusin":case"focusout":en=null;break;case"dragenter":case"dragleave":tn=null;break;case"mouseover":case"mouseout":an=null;break;case"pointerover":case"pointerout":cl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":dl.delete(t.pointerId)}}function hl(e,t,a,n,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[o]},t!==null&&(t=zn(t),t!==null&&Wh(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function My(e,t,a,n,o){switch(t){case"focusin":return en=hl(en,e,t,a,n,o),!0;case"dragenter":return tn=hl(tn,e,t,a,n,o),!0;case"mouseover":return an=hl(an,e,t,a,n,o),!0;case"pointerover":var i=o.pointerId;return cl.set(i,hl(cl.get(i)||null,e,t,a,n,o)),!0;case"gotpointercapture":return i=o.pointerId,dl.set(i,hl(dl.get(i)||null,e,t,a,n,o)),!0}return!1}function Qh(e){var t=Cn(e.target);if(t!==null){var a=U(t);if(a!==null){if(t=a.tag,t===13){if(t=p(a),t!==null){e.blockedOn=t,Io(e.priority,function(){Fh(a)});return}}else if(t===31){if(t=C(a),t!==null){e.blockedOn=t,Io(e.priority,function(){Fh(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ei(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Fr(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Ki=n,a.target.dispatchEvent(n),Ki=null}else return t=zn(a),t!==null&&Wh(t),e.blockedOn=a,!1;t.shift()}return!0}function Zh(e,t,a){Ei(e)&&a.delete(t)}function Yy(){Xr=!1,en!==null&&Ei(en)&&(en=null),tn!==null&&Ei(tn)&&(tn=null),an!==null&&Ei(an)&&(an=null),cl.forEach(Zh),dl.forEach(Zh)}function Mi(e,t){e.blockedOn===t&&(e.blockedOn=null,Xr||(Xr=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Yy)))}var Yi=null;function $h(e){Yi!==e&&(Yi=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Yi===e&&(Yi=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],o=e[t+2];if(typeof n!="function"){if(Kr(n||a)===null)continue;break}var i=zn(a);i!==null&&(e.splice(t,3),t-=3,Fs(i,{pending:!0,data:o,method:a.method,action:n},n,o))}}))}function go(e){function t(c){return Mi(c,e)}en!==null&&Mi(en,e),tn!==null&&Mi(tn,e),an!==null&&Mi(an,e),cl.forEach(t),dl.forEach(t);for(var a=0;a<nn.length;a++){var n=nn[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<nn.length&&(a=nn[0],a.blockedOn===null);)Qh(a),a.blockedOn===null&&nn.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var o=a[n],i=a[n+1],s=o[xt]||null;if(typeof i=="function")s||$h(a);else if(s){var u=null;if(i&&i.hasAttribute("formAction")){if(o=i,s=i[xt]||null)u=s.formAction;else if(Kr(o)!==null)continue}else u=s.action;typeof u=="function"?a[n+1]=u:(a.splice(n,3),n-=3),$h(a)}}}function Jh(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return o=s})},focusReset:"manual",scroll:"manual"})}function t(){o!==null&&(o(),o=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,o=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),o!==null&&(o(),o=null)}}}function Qr(e){this._internalRoot=e}Bi.prototype.render=Qr.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var a=t.current,n=Ot();Lh(a,n,e,t,null,null)},Bi.prototype.unmount=Qr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Lh(e.current,2,null,e,null,null),hi(),t[Bn]=null}};function Bi(e){this._internalRoot=e}Bi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Bt();e={blockedOn:null,target:e,priority:t};for(var a=0;a<nn.length&&t!==0&&t<nn[a].priority;a++);nn.splice(a,0,e),a===0&&Qh(e)}};var Ph=w.version;if(Ph!=="19.2.8")throw Error(d(527,Ph,"19.2.8"));D.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=v(t),e=e!==null?q(e):null,e=e===null?null:e.stateNode,e};var By={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:j,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ci=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ci.isDisabled&&Ci.supportsFiber)try{ha=Ci.inject(By),wt=Ci}catch{}}return ml.createRoot=function(e,t){if(!z(e))throw Error(d(299));var a=!1,n="",o=id,i=sd,s=rd;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Hh(e,1,!1,null,null,a,n,null,o,i,s,Jh),e[Bn]=t.current,Mr(e),new Qr(t)},ml.hydrateRoot=function(e,t,a){if(!z(e))throw Error(d(299));var n=!1,o="",i=id,s=sd,u=rd,c=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(o=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(u=a.onRecoverableError),a.formState!==void 0&&(c=a.formState)),t=Hh(e,1,!0,t,a??null,n,o,c,i,s,u,Jh),t.context=qh(null),a=t.current,n=Ot(),n=sa(n),o=qa(n),o.callback=null,La(a,o,n),a=n,t.current.lanes=a,_(t,a),da(t),e[Bn]=t.current,Mr(e),new Bi(t)},ml.version="19.2.8",ml}var cf;function qy(){if(cf)return Jr.exports;cf=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(w){console.error(w)}}return r(),Jr.exports=Hy(),Jr.exports}var Ly=qy();const jt={id:"26af3597-73d4-491c-a9b3-aac9a0d55c82",name:"DomInNATEly Top Hits",description:`Thanks for Listening, My TikTok Is @DomInNATEly
same for insta and snap`,cover:"https://cdn2.suno.ai/image_9a613a1e-afde-4f8c-ade1-92f25a841205.jpeg",user_display_name:"Nate M. AKA  (@DomInNATEly)",user_handle:"dominnately",tiktok_handle:"@DomInNATEly",url:"https://suno.com/playlist/26af3597-73d4-491c-a9b3-aac9a0d55c82",totalTracks:59,totalDurationSeconds:16228},It=[{id:"80501057-4d2b-4451-8805-d03190d5b5f0",title:"I Want You Back, But I hate That I Do!",artist:"Nate M. AKA  (@DomInNATEly)",handle:"dominnately",index:1,image:"https://cdn2.suno.ai/ad021751-7ecf-4ce8-b673-c4baf9f4f25b.jpeg",audioUrl:"https://d2lwuy8qc234o3.cloudfront.net/1/clip/80501057-4d2b-4451-8805-d03190d5b5f0.m4a",videoUrl:"https://cdn1.suno.ai/80501057-4d2b-4451-8805-d03190d5b5f0.mp4",embedUrl:"https://suno.com/embed/80501057-4d2b-4451-8805-d03190d5b5f0",sunoUrl:"https://suno.com/song/80501057-4d2b-4451-8805-d03190d5b5f0",duration:186,durationFormatted:"3:06",tags:["alt-drill","alt-pop","melodic rap"],lyrics:`[Verse 1]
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
[Fade Out]`}],tt=r=>{const w=It.find(k=>{if(k.id===r)return!0;const d=r.toLowerCase().replace(/[^a-z0-9]/g,""),z=k.title.toLowerCase().replace(/[^a-z0-9]/g,"");return z.includes(d)||d.includes(z)});return(w==null?void 0:w.lyrics)||""},au={MPLgPPy9Sjs:tt("Poison Shot By Shot"),BCY7C34diZk:tt("Don't Betray me")||tt("I Never Bled Someone the Way You Do"),"9qx6tz-NyKY":tt("You questioned my motives")||tt("You'd Rather!"),fBBwdLTJMVE:tt("Super Pessimistic! (Experimental remix)"),r6BibuJXzEw:tt("I Practiced being Hurt")||tt("HURT ME"),PZtOJku0f_g:tt("Cluster B Storm"),Szoqqqy0KkU:tt("I Want You Back, But I hate That I Do!"),vohyDAV8PpI:tt("You Played The Wounded Bird"),BcCaAPSLgVg:tt("You'd Rather!"),XpnTmJ6WCmw:tt("pessimistic girl")||tt("Pessimistic Bias"),"HV2GfTi2-mI":tt("We MUSK go to MARS!"),osGORpTfs0I:tt("DON'T MISS IT"),Dgvk00dBQ1Y:tt("The Doubts Between the Seams"),"9lmCALdX0f8":tt("Bad Brina knows how to Win"),sx_f6KVmWmQ:tt("Saints and Schemes"),t8zv9_NNdps:tt("cages that I couldn't even see(RAP}")||tt("Poison Shot By Shot")};function lu(r){if(!r)return"";if("lyrics"in r&&r.lyrics&&r.lyrics.trim().length>30)return r.lyrics;if(r.id&&au[r.id])return au[r.id];const w=(r.title||"").toLowerCase().replace(/[^a-z0-9]/g,"");if(w){const k=It.find(d=>{const z=d.title.toLowerCase().replace(/[^a-z0-9]/g,"");return z.includes(w)||w.includes(z)});if(k&&k.lyrics)return k.lyrics}return"featuredLyrics"in r&&r.featuredLyrics?r.featuredLyrics:""}const Gy=[{id:"MPLgPPy9Sjs",title:"Poison Shot By Shot",artist:"Dom-I-NATE",duration:"6:28",durationSeconds:388,index:1,thumbnail:"https://i.ytimg.com/vi/MPLgPPy9Sjs/hqdefault.jpg",youtubeUrl:"https://youtu.be/MPLgPPy9Sjs?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Rock","Epic","Anthem"],description:"The featured single. A haunting build-up tracing toxic cycles, betrayal, and relentless raw guitars.",featuredLyrics:"You came in sweet / All soft at the seams / Said you saw my wreck / And you knew how to redeem..."},{id:"BCY7C34diZk",title:"I Begged You Don't Betray Me",artist:"DomInNATEly",duration:"4:55",durationSeconds:295,index:2,thumbnail:"https://i.ytimg.com/vi/BCY7C34diZk/hqdefault.jpg",youtubeUrl:"https://youtu.be/BCY7C34diZk?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Alt Rock","Vulnerable","Emotional Build","Guitar Driven"],description:"An impassioned, desperate alt-rock plea confronting broken trust and the agony of repeated betrayal.",featuredLyrics:"I pleaded for honesty when the ground started shaking beneath us."},{id:"9qx6tz-NyKY",title:"You Questioned My Motives",artist:"DomInNATEly",duration:"4:13",durationSeconds:253,index:3,thumbnail:"https://i.ytimg.com/vi/9qx6tz-NyKY/hqdefault.jpg",youtubeUrl:"https://youtu.be/9qx6tz-NyKY?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Introspective","Raw Emotion","Alt Rock","Distortion"],description:"A hard-hitting confrontation challenging unfair accusations and the pain of having pure intentions doubted.",featuredLyrics:"You twisted every gesture into an interrogation under cold fluorescent lights."},{id:"fBBwdLTJMVE",title:"Super Pessimistic (Guitar Riffs Remix)",artist:"DomInNATEly",duration:"4:01",durationSeconds:241,index:4,thumbnail:"https://i.ytimg.com/vi/fBBwdLTJMVE/hqdefault.jpg",youtubeUrl:"https://youtu.be/fBBwdLTJMVE?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"remix",tags:["Remix","Alt Rock","Heavy Riffs"],description:"High-energy reworked version loaded with heavy electric overdrive and driving rhythmic hooks.",featuredLyrics:"Heavy riffs collide with sharp emotional dissonance in this amplified anthem."},{id:"r6BibuJXzEw",title:"I Practiced Being Hurt",artist:"DomInNATEly",duration:"4:02",durationSeconds:242,index:5,thumbnail:"https://i.ytimg.com/vi/r6BibuJXzEw/hqdefault.jpg",youtubeUrl:"https://youtu.be/r6BibuJXzEw?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Melodic Rock","Vulnerability","Heartbreak","Anthem"],description:"A poignant reflection on emotional armor and conditioning oneself to endure heartache.",featuredLyrics:"Bracing for impact until feeling numb felt like second nature."},{id:"PZtOJku0f_g",title:"Cluster B Storm",artist:"DomInNATEly",duration:"5:04",durationSeconds:304,index:6,thumbnail:"https://i.ytimg.com/vi/PZtOJku0f_g/hqdefault.jpg",youtubeUrl:"https://youtu.be/PZtOJku0f_g?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Psychological Rock","Intense","Dark Rock","Epic"],description:"An intense, dark rock odyssey exploring turbulent psychological dynamics and chaotic relational storms.",featuredLyrics:"Caught in the eye of a psychological whirlwind with no shelter in sight."},{id:"Szoqqqy0KkU",title:"I Want You Back, But I Hate that I Do",artist:"DomInNATEly",duration:"3:19",durationSeconds:199,index:7,thumbnail:"https://i.ytimg.com/vi/Szoqqqy0KkU/hqdefault.jpg",youtubeUrl:"https://youtu.be/Szoqqqy0KkU?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Alt Rock","Breakup Anthem","Raw Guitars","Single"],description:"A fiery, conflicted rock single confronting the paradox of missing an abusive ex while hating the manipulation and emotional toll.",featuredLyrics:"I want you back (but I hate that I do) / Every road I take loops back to you / You wore kindness like a loaded trick / And you loved it best when I came back..."},{id:"vohyDAV8PpI",title:"You Played the Wounded Bird",artist:"DomInNATEly",duration:"3:33",durationSeconds:213,index:8,thumbnail:"https://i.ytimg.com/vi/vohyDAV8PpI/hqdefault.jpg",youtubeUrl:"https://youtu.be/vohyDAV8PpI?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Hard Rock","Dark","Story"],description:"Intense alt-rock confession exploring emotional manipulation and playing the martyr in a relationship.",featuredLyrics:"I played the victim in a horrible place / I knew you'd come running to be my shield..."},{id:"BcCaAPSLgVg",title:"You'd Rather",artist:"DomInNATEly",duration:"3:53",durationSeconds:233,index:9,thumbnail:"https://i.ytimg.com/vi/BcCaAPSLgVg/hqdefault.jpg",youtubeUrl:"https://youtu.be/BcCaAPSLgVg?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt Rock","Direct","Heavy"],description:"Punchy vocal deliveries confronting choices, avoidance, and unspoken boundaries.",featuredLyrics:"When the line is drawn, would you rather hide or face the fire head on?"},{id:"XpnTmJ6WCmw",title:"Pessimistic Girl",artist:"DomInNATEly",duration:"3:49",durationSeconds:229,index:10,thumbnail:"https://i.ytimg.com/vi/XpnTmJ6WCmw/hqdefault.jpg",youtubeUrl:"https://youtu.be/XpnTmJ6WCmw?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"alt",tags:["Alt Rock","Indie Rock","Cynical Romance","Rhythm"],description:"Driving melodic rock examining cynical defenses, emotional barriers, and self-fulfilling doubt.",featuredLyrics:"Expecting rain before the clouds even gather in the sky."},{id:"HV2GfTi2-mI",title:"We MUSK go to MARS!",artist:"DomInNATEly",duration:"4:47",durationSeconds:287,index:11,thumbnail:"https://i.ytimg.com/vi/HV2GfTi2-mI/hqdefault.jpg",youtubeUrl:"https://youtu.be/HV2GfTi2-mI?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"anthem",tags:["Sci-Fi Rock","One-Man Band","Concept"],description:"A satirical sci-fi rock odyssey about interstellar colonization, billionaires, and leaving Earth behind.",featuredLyrics:"Countdowns, booster engines, and eccentric dreams of red dust horizons."},{id:"osGORpTfs0I",title:"Take the Chance",artist:"Dom-I-NATE",duration:"4:10",durationSeconds:250,index:12,thumbnail:"https://i.ytimg.com/vi/osGORpTfs0I/hqdefault.jpg",youtubeUrl:"https://youtu.be/osGORpTfs0I?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Uplifting Rock","Driving Beat","Guitar Solo","Hope"],description:"Inspiring rock anthem urging listeners to take bold leaps into the unknown despite lingering fear.",featuredLyrics:"Step to the ledge and feel the rush when hesitation fades away."},{id:"Dgvk00dBQ1Y",title:"Bittersweet Echos",artist:"Dom-I-Nate",duration:"3:17",durationSeconds:197,index:13,thumbnail:"https://i.ytimg.com/vi/Dgvk00dBQ1Y/hqdefault.jpg",youtubeUrl:"https://youtu.be/Dgvk00dBQ1Y?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Melodic Rock","Echo","Vocal"],description:"Atmospheric guitars weaving nostalgic echoes of past relationships that refuse to fade.",featuredLyrics:"Reverberating notes of what could have been linger in the quiet aftermath."},{id:"9lmCALdX0f8",title:"Crazy Can be So much Fun",artist:"Dom-I-NATE",duration:"2:44",durationSeconds:164,index:14,thumbnail:"https://i.ytimg.com/vi/9lmCALdX0f8/hqdefault.jpg",youtubeUrl:"https://youtu.be/9lmCALdX0f8?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Wild","Garage Rock","Fun"],description:"A chaotic, cheerful garage rock romp celebrating the unpredictable and eccentric sides of life.",featuredLyrics:"Toss out the rulebook and turn the distortion up to eleven."},{id:"sx_f6KVmWmQ",title:"Her Leather Facade",artist:'Nate "Dom-I-Nater"',duration:"3:17",durationSeconds:197,index:15,thumbnail:"https://i.ytimg.com/vi/sx_f6KVmWmQ/hqdefault.jpg",youtubeUrl:"https://youtu.be/sx_f6KVmWmQ?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"rock",tags:["Hard Rock","Tough Exterior","Vulnerable"],description:"Heavy riff-laden tribute to guarded hearts, tough leather jackets, and hidden vulnerabilities.",featuredLyrics:"Behind the studs and zipper collar lies a fortress waiting to crumble."},{id:"t8zv9_NNdps",title:"You Jinxed Us",artist:"Dom-I-NATE",duration:"2:51",durationSeconds:171,index:16,thumbnail:"https://i.ytimg.com/vi/t8zv9_NNdps/hqdefault.jpg",youtubeUrl:"https://youtu.be/t8zv9_NNdps?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH",category:"duet",tags:["Duet Style","Heartbreak","Superstition"],description:"Soulful alt-rock ballad on fragile romance, superstitions, and premature declarations.",featuredLyrics:"You said forever too loud and shattered the spell before we even started."}],Yt=Gy.map(r=>({...r,lyrics:au[r.id]||r.featuredLyrics||""})),Wy="https://youtube.com/playlist?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH&si=m-pggLDCyI2ogv_c",Fy="https://www.youtube.com/@DomInNATEly",Ba={name:"DomInNATEly's Music",description:"Official YouTube audio and video catalogue by DomInNATEly featuring heavy guitar riffs, melodic ballads, and conceptual alt-rock.",channel:"DomInNATEly",channelUrl:"https://www.youtube.com/@DomInNATEly",playlistUrl:"https://youtube.com/playlist?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH&si=m-pggLDCyI2ogv_c",totalDurationFormatted:"1 hr 4 min",cover:"https://i.ytimg.com/vi/MPLgPPy9Sjs/hqdefault.jpg"},df=r=>({id:r.id,title:r.title,artist:r.artist,duration:r.durationFormatted,durationSeconds:r.duration,index:r.index,thumbnail:r.image,youtubeUrl:r.sunoUrl,category:"alt",tags:r.tags,description:`Suno AI Track • @${r.handle}`,featuredLyrics:r.lyrics,lyrics:r.lyrics,audioUrl:r.audioUrl,videoUrl:r.videoUrl,embedUrl:r.embedUrl,sunoUrl:r.sunoUrl,isSuno:!0});/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Xy=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(w,k,d)=>d?d.toUpperCase():k.toLowerCase()),hf=r=>{const w=Xy(r);return w.charAt(0).toUpperCase()+w.slice(1)},mf=(...r)=>r.filter((w,k,d)=>!!w&&w.trim()!==""&&d.indexOf(w)===k).join(" ").trim(),Qy=r=>{for(const w in r)if(w.startsWith("aria-")||w==="role"||w==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Zy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=N.forwardRef(({color:r="currentColor",size:w=24,strokeWidth:k=2,absoluteStrokeWidth:d,className:z="",children:U,iconNode:p,...C},I)=>N.createElement("svg",{ref:I,...Zy,width:w,height:w,stroke:r,strokeWidth:d?Number(k)*24/Number(w):k,className:mf("lucide",z),...!U&&!Qy(C)&&{"aria-hidden":"true"},...C},[...p.map(([v,q])=>N.createElement(v,q)),...Array.isArray(U)?U:[U]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=(r,w)=>{const k=N.forwardRef(({className:d,...z},U)=>N.createElement($y,{ref:U,iconNode:w,className:mf(`lucide-${Ky(hf(r))}`,`lucide-${r}`,d),...z}));return k.displayName=hf(r),k};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],Py=Ie("bell",Jy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],yl=Ie("check",eg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],yf=Ie("clock",tg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],gl=Ie("copy",ag);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2",key:"oqkarx"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2",key:"1eah9h"}]],Di=Ie("disc-3",ng);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],po=Ie("disc",og);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],zi=Ie("download",lg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Re=Ie("external-link",ig);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],ln=Ie("file-text",sg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],gf=Ie("flame",rg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],pf=Ie("heart",ug);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],bf=Ie("layout-grid",cg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M16 5H3",key:"m91uny"}],["path",{d:"M11 12H3",key:"51ecnj"}],["path",{d:"M11 19H3",key:"zflm78"}],["path",{d:"M21 16V5",key:"yxg4q8"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],ff=Ie("list-music",dg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],wf=Ie("list",hg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],Ui=Ie("loader-circle",fg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]],iu=Ie("music-2",mg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],nu=Ie("music",yg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Sn=Ie("pause",gg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],oa=Ie("play",pg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]],wg=Ie("repeat",bg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],vf=Ie("search",vg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],kg=Ie("send",xg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ig=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],Rt=Ie("share-2",Ig);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],Vi=Ie("shuffle",jg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"15892j"}],["path",{d:"M3 20V4",key:"1ptbpl"}]],Ag=Ie("skip-back",Ng);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=[["path",{d:"M21 4v16",key:"7j8fe9"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",key:"zs4d6"}]],Tg=Ie("skip-forward",Sg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eg=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Ca=Ie("sparkles",Eg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=[["path",{d:"m17 2-5 5-5-5",key:"16satq"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2",key:"1e6viu"}]],_i=Ie("tv",Mg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Bg=Ie("user",Yg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]],su=Ie("video",Cg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Ug=Ie("volume-2",zg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Dg=Ie("volume-x",Vg);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _g=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],sn=Ie("x",_g);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Og=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],Oi=Ie("youtube",Og),xf=[{id:"tiktok",name:"TikTok",label:"Follow on TikTok",url:"https://tiktok.com/@domInNATEly",handle:"@domInNATEly",icon:"🎵",color:"from-pink-500/20 to-cyan-500/20 text-pink-400 border-pink-500/30 hover:border-pink-400",actionText:"Follow & Like"},{id:"youtube",name:"YouTube",label:"Subscribe on YouTube",url:"https://www.youtube.com/@DomInNATEly",handle:"@DomInNATEly",icon:"▶️",color:"from-red-600/20 to-red-500/10 text-red-400 border-red-500/30 hover:border-red-400",actionText:"Subscribe & Like"},{id:"github",name:"GitHub",label:"Check on GitHub",url:"https://github.com/Nate-Mina",handle:"Nate-Mina",icon:"🐙",color:"from-purple-500/20 to-neutral-700/20 text-purple-300 border-purple-500/30 hover:border-purple-400",actionText:"Star & Follow"},{id:"facebook",name:"Facebook",label:"Connect on Facebook",url:"https://facebook.com/NateMina",handle:"NateMina",icon:"👍",color:"from-blue-600/20 to-indigo-600/20 text-blue-400 border-blue-500/30 hover:border-blue-400",actionText:"Connect"},{id:"linkedin",name:"LinkedIn",label:"Connect on LinkedIn",url:"https://www.linkedin.com/in/dominnately/",handle:"dominnately",icon:"💼",color:"from-sky-600/20 to-cyan-600/20 text-sky-400 border-sky-500/30 hover:border-sky-400",actionText:"Connect"},{id:"portfolio",name:"About Me",label:"Visit Portfolio & CV",url:"https://nate-mina.github.io/Portfolio-CV/",handle:"nate-mina.github.io",icon:"👤",color:"from-cyan-500/20 to-teal-500/20 text-cyan-300 border-cyan-500/30 hover:border-cyan-400",actionText:"View CV"}],Rg="https://nate-mina.github.io/Portfolio-CV/",Hg=({isDarkMode:r,onToggleDarkMode:w,trackCount:k,onQuickShareAll:d})=>l.jsx("header",{id:"main-header",className:`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 ${r?"bg-black/40 border-white/10 text-white":"bg-white/80 border-neutral-200 text-neutral-900"}`,children:l.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between",children:[l.jsxs("div",{className:"flex items-center gap-4 sm:gap-6",children:[l.jsxs("div",{className:"flex flex-col",children:[l.jsxs("h1",{className:"text-2xl sm:text-3xl md:text-4xl tracking-tighter leading-none select-none",children:[l.jsx("span",{className:"font-black",children:"D"}),l.jsx("span",{className:"font-light opacity-80",children:"o"}),l.jsx("span",{className:"font-medium opacity-90",children:"m"}),l.jsx("span",{className:"font-black text-cyan-400",children:"I"}),l.jsx("span",{className:"font-light opacity-80",children:"n"}),l.jsx("span",{className:"font-black bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent",children:"NATE"}),l.jsx("span",{className:"font-light opacity-80",children:"l"}),l.jsx("span",{className:"font-medium opacity-90",children:"y"})]}),l.jsx("p",{className:"text-[10px] uppercase tracking-[0.3em] text-cyan-400 font-bold mt-0.5",children:"Official Gallery"})]}),l.jsxs("span",{className:`hidden md:inline-flex px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border ${r?"bg-white/5 border-white/10 text-cyan-300":"bg-cyan-50 border-cyan-200 text-cyan-700"}`,children:[k," Tracks"]})]}),l.jsxs("div",{className:"flex items-center gap-2 sm:gap-4 md:gap-6",children:[l.jsxs("a",{id:"about-me-header-link",href:Rg,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold tracking-wider uppercase transition-all shadow-xs ${r?"bg-gradient-to-r from-cyan-500/20 via-cyan-400/10 to-teal-500/20 border-cyan-400/50 text-cyan-300 hover:text-white hover:bg-cyan-500/30 hover:border-cyan-300 hover:shadow-cyan-500/20":"bg-cyan-50 border-cyan-400 text-cyan-800 hover:bg-cyan-100 hover:text-cyan-950"}`,title:"About Me - Nate Mina Portfolio & CV",children:[l.jsx(Bg,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{children:"About Me"}),l.jsx(Re,{className:"w-3 h-3 opacity-60"})]}),l.jsxs("div",{className:"hidden sm:flex items-center gap-2",children:[l.jsxs("a",{id:"youtube-channel-link",href:Fy,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Visit DomInNATEly on YouTube",children:[l.jsx(Di,{className:"w-3.5 h-3.5 text-cyan-400 animate-spin",style:{animationDuration:"6s"}}),l.jsx("span",{className:"hidden lg:inline",children:"YT Channel"}),l.jsx(Re,{className:"w-3 h-3 opacity-60"})]}),l.jsxs("a",{id:"youtube-playlist-link",href:Wy,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Open DomInNATEly official playlists on YouTube",children:[l.jsx(iu,{className:"w-3.5 h-3.5 text-red-500"}),l.jsx("span",{className:"hidden lg:inline",children:"YT Playlists"}),l.jsx(Re,{className:"w-3 h-3 opacity-60"})]}),l.jsxs("a",{id:"tiktok-header-link",href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-pink-400 hover:border-pink-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-pink-600 hover:bg-neutral-200"}`,title:"Follow @domInNATEly on TikTok",children:[l.jsx("span",{className:"text-xs",children:"🎵"}),l.jsx("span",{className:"hidden lg:inline",children:"TikTok"}),l.jsx(Re,{className:"w-3 h-3 opacity-60"})]}),l.jsxs("a",{id:"suno-playlist-header-link",href:jt.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600 hover:bg-neutral-200"}`,title:"Open official DomInNATEly playlist on Suno",children:[l.jsx(Ca,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{className:"hidden lg:inline",children:"Suno Playlist"}),l.jsx(Re,{className:"w-3 h-3 opacity-60"})]})]}),d&&l.jsxs("button",{id:"share-gallery-btn",onClick:d,className:`p-2 sm:px-3 sm:py-1.5 rounded-full border text-xs font-semibold tracking-wider inline-flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-cyan-600"}`,title:"Share Gallery","aria-label":"Share DomInNATEly Music Gallery",children:[l.jsx(Rt,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{className:"hidden md:inline uppercase text-[11px]",children:"Share"})]}),l.jsxs("div",{className:`flex items-center gap-2.5 sm:gap-3 border-l pl-3 sm:pl-5 ${r?"border-white/10":"border-neutral-200"}`,children:[l.jsx("button",{id:"dark-mode-toggle",onClick:w,className:`w-10 h-6 rounded-full relative flex items-center px-0.5 transition-colors focus:outline-hidden ${r?"bg-cyan-500":"bg-neutral-300"}`,title:r?"Switch to Light Mode":"Switch to Dark Mode","aria-label":r?"Switch to Light Mode":"Switch to Dark Mode",children:l.jsx("div",{className:`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 ${r?"translate-x-4":"translate-x-0"}`})}),l.jsx("span",{className:`text-[10px] uppercase font-bold tracking-wider hidden sm:inline ${r?"text-white/80":"text-neutral-700"}`,children:r?"Dark Mode":"Light Mode"})]})]})]})}),qg=({track:r,isPlaying:w,isCurrentTrack:k,onPlay:d,onOpenShare:z,onOpenDetails:U,onOpenLyrics:p,isDarkMode:C})=>l.jsxs("div",{id:`track-card-${r.id}`,className:`group rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden relative ${k?C?"bg-white/10 border-cyan-400/80 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-400/40":"bg-cyan-50/40 border-cyan-500 shadow-md ring-1 ring-cyan-400/30":C?"bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15 shadow-sm hover:shadow-md":"bg-white hover:bg-neutral-50/90 border-neutral-200 hover:border-neutral-300 shadow-xs hover:shadow-sm"}`,children:[l.jsxs("div",{className:"relative aspect-video w-full overflow-hidden bg-black",children:[l.jsx("img",{src:r.thumbnail,alt:r.title,loading:"lazy",referrerPolicy:"no-referrer",className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"}),l.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"}),l.jsxs("div",{className:"absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none",children:[l.jsx("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-purple-700 flex items-center justify-center text-xs font-bold text-white shadow-md",children:r.index.toString().padStart(2,"0")}),l.jsxs("span",{className:"px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-black/80 backdrop-blur-xs text-cyan-400 border border-white/10 flex items-center gap-1.5 shadow-xs",children:[l.jsx(yf,{className:"w-3 h-3 text-cyan-400"}),r.duration]})]}),l.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:l.jsx("button",{id:`play-btn-${r.id}`,onClick:I=>{I.stopPropagation(),d(r)},className:`w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 transform active:scale-95 ${k&&w?"bg-cyan-400 text-black scale-100 ring-4 ring-cyan-400/40 font-bold":"bg-white/90 hover:bg-white text-black backdrop-blur-sm group-hover:scale-110 shadow-lg"}`,"aria-label":k&&w?`Pause ${r.title}`:`Play ${r.title}`,children:k&&w?l.jsx(Sn,{className:"w-5 h-5 fill-current"}):l.jsx(oa,{className:"w-5 h-5 fill-current translate-x-0.5"})})}),k&&w&&l.jsxs("div",{className:"absolute bottom-2.5 left-2.5 flex items-end gap-1 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-xs border border-cyan-400/40",children:[l.jsx("span",{className:"w-1 bg-cyan-400 rounded-full animate-eq-1"}),l.jsx("span",{className:"w-1 bg-cyan-300 rounded-full animate-eq-2"}),l.jsx("span",{className:"w-1 bg-purple-400 rounded-full animate-eq-3"}),l.jsx("span",{className:"w-1 bg-cyan-400 rounded-full animate-eq-4"}),l.jsx("span",{className:"text-[10px] font-mono text-cyan-300 ml-1 font-bold uppercase tracking-wider",children:"Playing"})]})]}),l.jsxs("div",{className:"p-3.5 sm:p-4 flex-1 flex flex-col justify-between",children:[l.jsx("div",{children:l.jsx("h3",{onClick:()=>d(r),className:`text-sm sm:text-base font-bold line-clamp-1 cursor-pointer transition-colors ${k?C?"text-cyan-400":"text-cyan-700":C?"text-white hover:text-cyan-400":"text-neutral-900 hover:text-cyan-700"}`,title:r.title,children:r.title})}),l.jsxs("div",{className:`mt-4 pt-3.5 border-t flex items-center justify-between gap-2 ${C?"border-white/10":"border-neutral-200"}`,children:[l.jsxs("div",{className:"flex items-center gap-1.5",children:[l.jsx("button",{id:`card-play-toggle-${r.id}`,onClick:()=>d(r),className:`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${k&&w?"bg-cyan-500 text-black font-bold":C?"bg-white/5 hover:bg-white/10 text-white border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-800"}`,children:k&&w?l.jsxs(l.Fragment,{children:[l.jsx(Sn,{className:"w-3.5 h-3.5 fill-current"}),l.jsx("span",{children:"Pause"})]}):l.jsxs(l.Fragment,{children:[l.jsx(oa,{className:"w-3.5 h-3.5 fill-current"}),l.jsx("span",{children:"Play"})]})}),p&&l.jsxs("button",{id:`card-lyrics-btn-${r.id}`,onClick:I=>{I.stopPropagation(),p(r)},className:`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${C?"bg-white/5 hover:bg-white/10 text-white/80 hover:text-cyan-400 border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-700"}`,title:"View Full Lyrics","aria-label":`View lyrics for ${r.title}`,children:[l.jsx(ln,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{className:"hidden sm:inline",children:"Lyrics"})]})]}),l.jsxs("div",{className:"flex items-center gap-1",children:[l.jsx("a",{id:`quick-x-share-${r.id}`,href:`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Listening to "${r.title}" by DomInNATEly 🔥`)}&url=${encodeURIComponent(r.youtubeUrl)}`,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${C?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-black hover:bg-neutral-200"}`,title:"Share on X","aria-label":`Share ${r.title} on X`,children:l.jsx("svg",{className:"w-3.5 h-3.5 fill-current",viewBox:"0 0 24 24",children:l.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})})}),l.jsx("a",{id:`quick-fb-share-${r.id}`,href:`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(r.youtubeUrl)}`,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${C?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-[#1877F2] hover:bg-neutral-200"}`,title:"Share on Facebook","aria-label":`Share ${r.title} on Facebook`,children:l.jsx("svg",{className:"w-3.5 h-3.5 fill-current",viewBox:"0 0 24 24",children:l.jsx("path",{d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"})})}),l.jsx("a",{id:`card-youtube-link-${r.id}`,href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-md transition-colors ${C?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-[#FF0000] hover:bg-neutral-200"}`,title:"Watch Video on YouTube","aria-label":`Watch ${r.title} on YouTube`,children:l.jsx(Oi,{className:"w-3.5 h-3.5 fill-current"})}),l.jsx("button",{id:`open-share-modal-${r.id}`,onClick:()=>z(r),className:`p-1.5 rounded-md transition-colors ${C?"text-white/60 hover:text-cyan-400 hover:bg-white/10":"text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200"}`,title:"More Share Options (WhatsApp, Reddit, Copy Link, etc.)","aria-label":`Share ${r.title}`,children:l.jsx(Rt,{className:"w-3.5 h-3.5"})})]})]})]})]}),Lg=({searchQuery:r,onSearchChange:w,sortField:k,onSortChange:d,selectedCategory:z,onCategoryChange:U,totalResults:p,totalTracks:C=16,isDarkMode:I})=>{const v=[{id:"all",label:"All Tracks"},{id:"rock",label:"Rock & Riffs"},{id:"remix",label:"Remixes"},{id:"acoustic",label:"Acoustic / Live"},{id:"duet",label:"Duets"},{id:"alt",label:"Alt / Concept"}],q=C.toString().padStart(2,"0"),B=[{id:"playlist",label:`Playlist Order (#01 - #${q})`},{id:"newest",label:`Reverse Order (#${q} - #01)`},{id:"duration-desc",label:"Duration (Longest First)"},{id:"duration-asc",label:"Duration (Shortest First)"},{id:"title-asc",label:"Title (A → Z)"},{id:"title-desc",label:"Title (Z → A)"}],V=r.trim()!==""||z!=="all"||k!=="playlist";return l.jsxs("div",{id:"sorting-filter-panel",className:`rounded-2xl border p-4 sm:p-5 mb-6 backdrop-blur-md transition-all ${I?"bg-white/5 border-white/10 shadow-xl shadow-black/40":"bg-white/90 border-neutral-200 shadow-sm"}`,children:[l.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-3.5",children:[l.jsxs("div",{className:"relative flex-1",children:[l.jsx(vf,{className:`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${I?"text-white/40":"text-neutral-400"}`}),l.jsx("input",{id:"track-search-input",type:"text",placeholder:"Search tracks, lyrics, or styles...",value:r,onChange:$=>w($.target.value),className:`w-full pl-9 pr-9 py-2 rounded-xl text-xs sm:text-sm border focus:outline-hidden transition-all ${I?"bg-black/50 border-white/10 text-white placeholder-white/40 focus:border-cyan-400/80 focus:ring-1 focus:ring-cyan-400/40":"bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600/30"}`}),r&&l.jsx("button",{onClick:()=>w(""),className:`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md ${I?"text-white/40 hover:text-white":"text-neutral-500 hover:text-neutral-900"}`,title:"Clear search",children:l.jsx(sn,{className:"w-3.5 h-3.5"})})]}),l.jsxs("div",{className:`flex items-center px-3 py-1.5 rounded-full border transition-all ${I?"bg-white/5 border-white/10 text-white":"bg-neutral-100 border-neutral-300 text-neutral-800"}`,children:[l.jsx("span",{className:`text-[10px] sm:text-xs font-bold mr-2 uppercase tracking-wider ${I?"text-white/50":"text-neutral-500"}`,children:"SORT BY:"}),l.jsx("select",{id:"track-sort-select",value:k,onChange:$=>d($.target.value),className:`bg-transparent text-xs outline-hidden cursor-pointer font-bold uppercase tracking-wider ${I?"text-cyan-400":"text-cyan-700"}`,children:B.map($=>l.jsx("option",{value:$.id,className:I?"bg-[#0a0a0a] text-white":"bg-white text-neutral-900",children:$.label},$.id))})]})]}),l.jsxs("div",{className:`mt-4 pt-3.5 border-t flex flex-wrap items-center justify-between gap-2.5 ${I?"border-white/10":"border-neutral-200"}`,children:[l.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar",children:v.map($=>{const oe=z===$.id;return l.jsx("button",{id:`filter-pill-${$.id}`,onClick:()=>U($.id),className:`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${oe?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":I?"bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-white/20":"bg-neutral-100 border border-neutral-300 text-neutral-700 hover:text-black hover:border-neutral-400"}`,children:$.label},$.id)})}),l.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[l.jsxs("span",{className:I?"text-cyan-400 font-bold":"text-cyan-700 font-bold",children:[p," ",p===1?"TRACK":"TRACKS"]}),V&&l.jsx("button",{id:"reset-filters-btn",onClick:()=>{w(""),U("all"),d("playlist")},className:`underline text-[11px] uppercase tracking-wider ml-2 transition-colors ${I?"text-white/50 hover:text-white":"text-neutral-500 hover:text-black"}`,children:"Reset"})]})]})]})};async function ru(r){const w=r.videoUrl||`https://cdn1.suno.ai/${r.id}.mp4`,k=r.sunoUrl||`https://suno.com/song/${r.id}`,d=(r.title||"suno-track").replace(/[<>:"/\\|?*\x00-\x1F]/g,"").trim()||"suno-track";try{const z=await fetch(encodeURI(w));if(!z.ok)return z.status===401||z.status===403?{status:"needs_suno_auth",sunoUrl:k,mp4Url:w}:{status:"error",sunoUrl:k,mp4Url:w};const U=await z.blob(),p=window.URL.createObjectURL(U),C=document.createElement("a");return C.href=p,C.download=`${d}.mp4`,document.body.appendChild(C),C.style.display="none",C.click(),C.remove(),setTimeout(()=>{window.URL.revokeObjectURL(p)},1e3),{status:"downloaded",sunoUrl:k,mp4Url:w}}catch{return{status:"needs_suno_auth",sunoUrl:k,mp4Url:w}}}const Gg=({currentTrack:r,playlist:w,onTrackChange:k,onOpenShare:d,onOpenLyrics:z,isDarkMode:U,isPlaying:p,setIsPlaying:C,allPlaylists:I,onSwitchPlaylist:v,currentPlaylistType:q="youtube",disableInternalPlayback:B=!1,externalCurrentTime:V,externalDuration:$,onSeekTo:oe,onVolumeChange:ne,externalVolume:De,externalIsMuted:Fe})=>{const[He,re]=N.useState(0),[qe,P]=N.useState(0),[xe,Z]=N.useState(80),[pe,_e]=N.useState(!1),[Qe,W]=N.useState(!1),[X,ee]=N.useState(!1),[ze,Ke]=N.useState(!1),[j,D]=N.useState("embed"),[L,be]=N.useState(!1),[de,h]=N.useState(null),[S,O]=N.useState(!1),[H,te]=N.useState("current"),le=N.useMemo(()=>H==="youtube"&&(I!=null&&I.youtube)?I.youtube:H==="suno"&&(I!=null&&I.suno)?I.suno:w,[H,I,w]),[K,me]=N.useState(!1),Y=N.useRef(null),ke=N.useRef(null),dt=N.useRef(null),Le=N.useRef(null),Se=N.useRef(null),ce=N.useRef(!1),rt=N.useRef(null),Ht="youtube-player-container",bt=N.useRef(0),T=N.useRef(0),Q=N.useRef(X);Q.current=X;const je=N.useRef(Qe);je.current=Qe;const qt=N.useRef(C);qt.current=C;const bo=N.useRef(p);bo.current=p;const pl=N.useRef(xe);pl.current=xe;const gt=N.useRef(pe);gt.current=pe;const Tn=N.useRef(k);Tn.current=k;const En=N.useRef(w);En.current=w,N.useEffect(()=>{De!==void 0&&(Z(De),pl.current=De)},[De]),N.useEffect(()=>{Fe!==void 0&&(_e(Fe),gt.current=Fe)},[Fe]);const Ue=!!(r!=null&&r.audioUrl||r!=null&&r.isSuno),rn=_=>{if(isNaN(_)||_<0)return"0:00";const R=Math.floor(_/60),we=Math.floor(_%60);return`${R}:${we<10?"0":""}${we}`},bl=N.useCallback(()=>{const _=En.current;if(!r||_.length===0)return;if(je.current){const Oe=Math.floor(Math.random()*_.length);Tn.current(_[Oe]);return}const we=(_.findIndex(Oe=>Oe.id===r.id)+1)%_.length;Tn.current(_[we])},[r==null?void 0:r.id]),Mn=N.useRef(bl);Mn.current=bl,N.useCallback(()=>{const _=En.current;if(!r||_.length===0)return;if(!Ue&&bt.current>4&&Y.current&&typeof Y.current.seekTo=="function")try{Y.current.seekTo(0,!0),bt.current=0,re(0);return}catch{}const we=(_.findIndex(Oe=>Oe.id===r.id)-1+_.length)%_.length;Tn.current(_[we])},[r==null?void 0:r.id,Ue]),N.useEffect(()=>{if(h(null),!!r&&(B||Ue)){if(Y.current){try{typeof Y.current.pauseVideo=="function"&&Y.current.pauseVideo(),typeof Y.current.destroy=="function"&&Y.current.destroy()}catch{}Y.current=null,ce.current=!1}Ue&&!B&&(re(0),bt.current=0,P(r.durationSeconds||180))}},[r==null?void 0:r.id,Ue,B]),N.useEffect(()=>{var _;if(!window.YT&&!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){const we=document.createElement("script");we.src="https://www.youtube.com/iframe_api";const Oe=document.getElementsByTagName("script")[0];(_=Oe==null?void 0:Oe.parentNode)==null||_.insertBefore(we,Oe)}},[]),N.useEffect(()=>{if(!r||Ue||B)return;if(Y.current&&ce.current){if(typeof Y.current.loadVideoById=="function")try{bo.current?Y.current.loadVideoById(r.id):typeof Y.current.cueVideoById=="function"?Y.current.cueVideoById(r.id):Y.current.loadVideoById(r.id)}catch(Oe){console.warn("Error loading video by ID:",Oe)}return}rt.current=r.id,Le.current&&(clearTimeout(Le.current),Le.current=null);let _=0;const R=50,we=()=>{const Oe=Se.current||document.getElementById(Ht);if(!Oe){_++<R&&(Le.current=setTimeout(we,100));return}if(!window.YT||!window.YT.Player){_++<R&&(Le.current=setTimeout(we,100));return}if(!Y.current)try{Oe.innerHTML="";const Pt=document.createElement("div");Pt.style.width="100%",Pt.style.height="100%",Oe.appendChild(Pt);const sa=typeof window<"u"&&window.location.origin&&window.location.origin!=="null"?window.location.origin:void 0;Y.current=new window.YT.Player(Pt,{height:"100%",width:"100%",videoId:r.id,playerVars:{autoplay:p?1:0,controls:1,modestbranding:1,rel:0,enablejsapi:1,...sa?{origin:sa}:{}},events:{onReady:it=>{var Bt,Io,ea;if(ce.current=!0,typeof((Bt=it.target)==null?void 0:Bt.setVolume)=="function")try{it.target.setVolume(xe)}catch{}if(rt.current&&rt.current!==r.id){const Je=rt.current;if(rt.current=null,typeof((Io=it.target)==null?void 0:Io.loadVideoById)=="function")try{it.target.loadVideoById(Je),setTimeout(()=>{qt.current(!0)},0)}catch{}}else if(bo.current&&typeof((ea=it.target)==null?void 0:ea.playVideo)=="function")try{it.target.playVideo()}catch{}},onStateChange:it=>{if(it.data===1){if(setTimeout(()=>{qt.current(!0)},0),Y.current&&typeof Y.current.getDuration=="function")try{const Bt=Y.current.getDuration();Bt&&Bt>0&&(T.current=Bt,P(Bt))}catch{}}else if(it.data===2)setTimeout(()=>{qt.current(!1)},0);else if(it.data===0)if(Q.current){if(Y.current&&typeof Y.current.seekTo=="function")try{Y.current.seekTo(0)}catch{}if(Y.current&&typeof Y.current.playVideo=="function")try{Y.current.playVideo()}catch{}}else setTimeout(()=>{Mn.current()},0)},onError:it=>{console.warn("YouTube Player event notice:",it)}}})}catch(Pt){console.warn("Error instantiating YT.Player:",Pt)}};return we(),()=>{Le.current&&(clearTimeout(Le.current),Le.current=null)}},[r==null?void 0:r.id,Ue,B]),N.useEffect(()=>{if(B){if(Y.current&&typeof Y.current.pauseVideo=="function")try{Y.current.pauseVideo()}catch{}return}if(!Ue&&!(!ce.current||!Y.current))try{const _=typeof Y.current.getPlayerState=="function"?Y.current.getPlayerState():-1;p&&_!==1&&typeof Y.current.playVideo=="function"?Y.current.playVideo():!p&&_===1&&typeof Y.current.pauseVideo=="function"&&Y.current.pauseVideo()}catch(_){console.warn("Error syncing playback state:",_)}},[p,Ue,B]),N.useEffect(()=>{if(B||!p||Ue){clearInterval(dt.current);return}return dt.current=setInterval(()=>{if(Y.current&&typeof Y.current.getCurrentTime=="function")try{const _=Y.current.getCurrentTime();if(_!==void 0&&!isNaN(_)&&(bt.current=_,re(_)),typeof Y.current.getDuration=="function"){const R=Y.current.getDuration();R&&R>0&&(T.current=R,P(R))}}catch{}},500),()=>clearInterval(dt.current)},[p,Ue,r==null?void 0:r.id,B]),N.useEffect(()=>()=>{if(clearInterval(dt.current),Y.current&&typeof Y.current.destroy=="function")try{Y.current.destroy()}catch{}Y.current=null,ce.current=!1},[]);const wo=N.useCallback(()=>{if(w.length===0)return;if(!r){k(w[0]);return}const _=w.findIndex(we=>we.id===r.id),R=_===-1||_>=w.length-1?0:_+1;k(w[R])},[r,w,k]),vo=N.useCallback(()=>{if(w.length===0)return;if(!r){k(w[w.length-1]);return}const _=w.findIndex(we=>we.id===r.id),R=_<=0?w.length-1:_-1;k(w[R])},[r,w,k]),ha=N.useCallback(()=>{if(!r&&w.length>0){k(w[0]);return}if(B||Ue){C(!p);return}if(!Y.current||!ce.current){C(!p);return}try{p?(typeof Y.current.pauseVideo=="function"&&Y.current.pauseVideo(),C(!1)):(typeof Y.current.playVideo=="function"&&Y.current.playVideo(),C(!0))}catch(_){console.warn("Error toggling playback:",_),C(!p)}},[r,w,Ue,p,C,k,B]),wt=_=>{const R=parseFloat(_.target.value);if(bt.current=R,re(R),B){oe==null||oe(R);return}if(Ue){ze&&j==="video"&&ke.current&&(ke.current.currentTime=R);return}if(Y.current&&typeof Y.current.seekTo=="function")try{Y.current.seekTo(R,!0)}catch(we){console.warn("Error seeking:",we)}},la=_=>{const R=parseInt(_.target.value,10);Z(R);const we=R===0?!0:pe;if(R===0&&!pe?_e(!0):R>0&&pe&&_e(!1),ne==null||ne(R,we),!B){if(Ue){ze&&j==="video"&&ke.current&&(ke.current.volume=we?0:R/100);return}if(Y.current&&typeof Y.current.setVolume=="function")try{Y.current.setVolume(R),R===0?typeof Y.current.mute=="function"&&Y.current.mute():pe&&typeof Y.current.unMute=="function"&&Y.current.unMute()}catch(Oe){console.warn("Error setting volume:",Oe)}}},vt=()=>{const _=!pe;if(_e(_),ne==null||ne(xe,_),!B){if(Ue){ze&&j==="video"&&ke.current&&(ke.current.muted=_);return}if(Y.current)try{_?typeof Y.current.mute=="function"&&Y.current.mute():(typeof Y.current.unMute=="function"&&Y.current.unMute(),typeof Y.current.setVolume=="function"&&Y.current.setVolume(xe||50))}catch(R){console.warn("Error toggling mute:",R)}}},wl=N.useRef(ha);wl.current=ha;const vl=N.useRef(wo);vl.current=wo;const xl=N.useRef(vo);if(xl.current=vo,N.useEffect(()=>{const _=R=>{if(R.altKey||R.ctrlKey||R.metaKey)return;const we=R.target;if(we){const Oe=we.tagName?we.tagName.toUpperCase():"",Pt=we.isContentEditable,sa=Oe==="INPUT",it=sa?we.type.toLowerCase():"";if(Oe==="TEXTAREA"||Oe==="SELECT"||Pt||sa&&!["range","button","checkbox","radio"].includes(it)||sa&&it==="range"&&(R.key==="ArrowLeft"||R.key==="ArrowRight"||R.key==="ArrowUp"||R.key==="ArrowDown"||R.code==="ArrowLeft"||R.code==="ArrowRight"||R.code==="ArrowUp"||R.code==="ArrowDown"))return}if(R.key===" "||R.code==="Space"||R.key==="Spacebar"){R.preventDefault(),wl.current();return}if(R.key==="ArrowLeft"||R.code==="ArrowLeft"||R.key==="Left"||R.key==="ArrowUp"||R.code==="ArrowUp"||R.key==="Up"){R.preventDefault(),xl.current();return}if(R.key==="ArrowRight"||R.code==="ArrowRight"||R.key==="Right"||R.key==="ArrowDown"||R.code==="ArrowDown"||R.key==="Down"){R.preventDefault(),vl.current();return}};return window.addEventListener("keydown",_),()=>{window.removeEventListener("keydown",_)}},[]),!r)return null;const za=B&&V!==void 0?V:He,fa=B&&$&&$>0?$:qe||r.durationSeconds||180,Yn=fa>0?Math.min(100,Math.max(0,za/fa*100)):0,ia=r.embedUrl||`https://suno.com/embed/${r.id}`,un=`${ia}${p?(ia.includes("?")?"&":"?")+"autoplay=1":""}`,Ua=r.videoUrl||`https://cdn1.suno.ai/${r.id}.mp4`,Ri=r.sunoUrl||`https://suno.com/song/${r.id}`,xo=async()=>{if(!Ue||L)return;be(!0),h(null);const _=await ru({id:r.id,title:r.title,videoUrl:Ua,sunoUrl:Ri});be(!1),_.status!=="downloaded"&&h(_.sunoUrl)},ko=B?null:l.jsxs("div",{className:"w-full h-full relative bg-black flex items-center justify-center overflow-hidden rounded-2xl",children:[Ue&&ze?j==="embed"?l.jsx("iframe",{src:encodeURI(un),title:`Suno Embed - ${r.title}`,className:"w-full h-full border-0 bg-neutral-950",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`modal-suno-embed-${r.id}-${p?"play":"idle"}`):l.jsx("video",{ref:ke,src:encodeURI(Ua),controls:!0,playsInline:!0,muted:pe,poster:r.thumbnail,className:"w-full h-full object-contain bg-black",onTimeUpdate:_=>{const R=_.currentTarget.currentTime;isNaN(R)||(bt.current=R,re(R))},onLoadedMetadata:_=>{const R=_.currentTarget.duration;R&&!isNaN(R)&&R>0&&(T.current=R,P(R)),p&&_.currentTarget.play().catch(()=>{})},onEnded:()=>{Q.current?ke.current&&(ke.current.currentTime=0,ke.current.play().catch(()=>{})):setTimeout(()=>{Mn.current()},0)}},`modal-suno-video-${r.id}`):null,l.jsx("div",{ref:Se,id:Ht,className:`w-full h-full min-h-[220px] ${Ue?"hidden":""}`})]});return l.jsxs(l.Fragment,{children:[!B&&l.jsx("div",{className:`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md transition-all duration-300 ${ze?"opacity-100 pointer-events-auto visible":"opacity-0 pointer-events-none invisible"}`,onClick:()=>Ke(!1),children:l.jsxs("div",{className:`relative w-full ${Ue?"max-w-sm sm:max-w-[400px] aspect-[9/16] max-h-[90vh]":"max-w-3xl aspect-video"} bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col transition-all duration-300`,onClick:_=>_.stopPropagation(),children:[l.jsxs("div",{className:"p-3 bg-neutral-950/90 border-b border-white/10 flex items-center justify-between gap-2 text-xs",children:[l.jsx("span",{className:"font-bold text-white truncate flex-1",children:r.title}),Ue&&l.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[l.jsxs("div",{className:"flex items-center p-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold",children:[l.jsxs("button",{type:"button",onClick:()=>D("embed"),className:`px-2 py-1 rounded-md flex items-center gap-1 ${j==="embed"?"bg-cyan-500 text-black":"text-white/70 hover:text-white"}`,children:[l.jsx(Di,{className:"w-3 h-3"}),l.jsx("span",{children:"Embed"})]}),l.jsxs("button",{type:"button",onClick:()=>D("video"),className:`px-2 py-1 rounded-md flex items-center gap-1 ${j==="video"?"bg-cyan-500 text-black":"text-white/70 hover:text-white"}`,children:[l.jsx(su,{className:"w-3 h-3"}),l.jsx("span",{children:"Video"})]})]}),l.jsxs("button",{type:"button",onClick:xo,disabled:L,className:"px-2 py-1 rounded-md bg-white/10 hover:bg-cyan-500 hover:text-black text-cyan-300 font-bold flex items-center gap-1 disabled:opacity-60",title:"Download MP4",children:[L?l.jsx(Ui,{className:"w-3 h-3 animate-spin"}):l.jsx(zi,{className:"w-3 h-3"}),l.jsx("span",{children:"MP4"})]})]}),l.jsx("button",{onClick:()=>Ke(!1),className:"px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white/80 hover:text-white text-xs font-semibold transition-colors shrink-0",children:"Close"})]}),l.jsx("div",{className:"flex-1 w-full h-full relative",children:ko})]})}),l.jsxs("div",{id:"persistent-audio-player",className:`fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl shadow-2xl transition-all duration-300 ${U?"bg-black/95 border-white/10 text-white":"bg-white/95 border-neutral-200 text-neutral-900"}`,children:[de&&Ue&&l.jsxs("div",{className:"border-b border-cyan-500/30 bg-neutral-950/95 px-4 py-2 text-xs text-white flex flex-wrap items-center justify-between gap-2",children:[l.jsx("span",{className:"text-white/80",children:"Suno protects direct MP4 CDN downloads unless signed in on Suno."}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsxs("a",{href:de,target:"_blank",rel:"noopener noreferrer",className:"px-2.5 py-1 rounded-md bg-cyan-500 text-black font-bold inline-flex items-center gap-1 hover:bg-cyan-400",children:[l.jsx("span",{children:"Open on Suno to Download MP4"}),l.jsx(Re,{className:"w-3 h-3"})]}),l.jsx("button",{type:"button",onClick:()=>h(null),className:"text-white/60 hover:text-white px-2 py-1",children:"Dismiss"})]})]}),!B&&Ue&&!ze&&p&&l.jsx("div",{className:"border-b border-white/10 bg-neutral-950",children:l.jsx("div",{className:"max-w-7xl mx-auto px-2 sm:px-6 pt-2 pb-1",children:l.jsx("div",{className:"w-full h-[108px] rounded-xl overflow-hidden border border-white/10 bg-black",children:l.jsx("iframe",{src:encodeURI(un),title:`Suno Player - ${r.title}`,className:"w-full h-full border-0",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`mobile-suno-embed-${r.id}-play`)})})}),l.jsxs("div",{className:"relative w-full h-1.5 group cursor-pointer bg-white/10",children:[l.jsx("div",{className:"h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all pointer-events-none relative",style:{width:`${Yn}%`},children:l.jsx("div",{className:"absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-lg shadow-cyan-500/50 scale-0 group-hover:scale-100 transition-transform"})}),l.jsx("input",{id:"audio-progress-bar",type:"range",min:"0",max:fa,step:"0.1",value:za,onChange:wt,className:"absolute inset-0 w-full h-full opacity-0 cursor-pointer","aria-label":"Seek track"})]}),l.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-8 py-3",children:l.jsxs("div",{className:"flex items-center justify-between gap-4 sm:gap-8",children:[l.jsxs("div",{className:"flex items-center gap-3.5 min-w-0 max-w-[40%] sm:max-w-[28%]",children:[l.jsxs("div",{className:"relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden shrink-0 border border-white/10 shadow-md bg-black",children:[l.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),p&&l.jsx("div",{className:"absolute inset-0 bg-black/50 flex items-center justify-center",children:l.jsxs("div",{className:"flex items-end gap-0.5 h-3",children:[l.jsx("span",{className:"w-0.5 bg-cyan-400 animate-eq-1"}),l.jsx("span",{className:"w-0.5 bg-cyan-300 animate-eq-2"}),l.jsx("span",{className:"w-0.5 bg-purple-400 animate-eq-3"})]})})]}),l.jsxs("div",{className:"min-w-0",children:[l.jsx("h4",{className:"text-xs sm:text-sm font-bold truncate leading-tight hover:text-cyan-400 transition-colors",children:r.title}),l.jsxs("p",{className:`text-[11px] sm:text-xs truncate ${U?"text-white/50":"text-neutral-500"}`,children:[r.artist," • ",l.jsxs("span",{className:"font-mono text-cyan-400",children:["#",r.index.toString().padStart(2,"0")]})]})]})]}),l.jsxs("div",{className:"flex flex-col items-center justify-center gap-1.5 flex-1 max-w-md",children:[l.jsxs("div",{className:"flex items-center gap-4 sm:gap-6",children:[l.jsx("button",{id:"player-shuffle-btn",onClick:()=>W(!Qe),className:`p-1.5 rounded-full transition-colors hidden sm:block ${Qe?"text-cyan-400 font-bold":U?"text-white/40 hover:text-white":"text-neutral-400 hover:text-black"}`,title:Qe?"Shuffle Active":"Enable Shuffle","aria-label":"Shuffle",children:l.jsx(Vi,{className:"w-4 h-4"})}),l.jsx("button",{id:"player-prev-btn",onClick:vo,className:`p-1.5 rounded-full transition-colors opacity-70 hover:opacity-100 ${U?"text-white hover:text-cyan-400":"text-neutral-700 hover:text-black"}`,title:"Previous Track (←)","aria-label":"Previous Track",children:l.jsx(Ag,{className:"w-5 h-5 fill-current"})}),l.jsx("button",{id:"player-play-pause-btn",onClick:ha,className:"w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-black hover:bg-cyan-300 flex items-center justify-center font-bold text-xl shadow-xl hover:scale-105 active:scale-95 transition-all",title:p?"Pause (Space)":"Play (Space)","aria-label":p?"Pause":"Play",children:p?l.jsx(Sn,{className:"w-5 h-5 fill-current"}):l.jsx(oa,{className:"w-5 h-5 fill-current translate-x-0.5"})}),l.jsx("button",{id:"player-next-btn",onClick:wo,className:`p-1.5 rounded-full transition-colors opacity-70 hover:opacity-100 ${U?"text-white hover:text-cyan-400":"text-neutral-700 hover:text-black"}`,title:"Next Track (→)","aria-label":"Next Track",children:l.jsx(Tg,{className:"w-5 h-5 fill-current"})}),l.jsx("button",{id:"player-repeat-btn",onClick:()=>ee(!X),className:`p-1.5 rounded-full transition-colors hidden sm:block ${X?"text-cyan-400 font-bold":U?"text-white/40 hover:text-white":"text-neutral-400 hover:text-black"}`,title:X?"Repeat Active":"Enable Repeat","aria-label":"Repeat",children:l.jsx(wg,{className:"w-4 h-4"})})]}),l.jsxs("div",{className:"flex items-center gap-2 text-[10px] sm:text-xs font-mono font-bold",children:[l.jsx("span",{className:"text-cyan-400",children:rn(za)}),l.jsx("span",{className:"text-white/30",children:"/"}),l.jsx("span",{className:U?"text-white/40":"text-neutral-400",children:rn(fa)}),l.jsxs("span",{className:"hidden lg:inline-flex items-center gap-1 text-[10px] text-white/40 font-normal ml-2",children:[l.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"Space"}),l.jsx("span",{children:"Play"}),l.jsx("span",{className:"text-white/20",children:"•"}),l.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"←"}),l.jsx("kbd",{className:"px-1 py-0.5 rounded bg-white/10 text-white/70 border border-white/10 text-[9px] font-mono",children:"→"}),l.jsx("span",{children:"Tracks"})]})]})]}),l.jsxs("div",{className:"flex items-center gap-2 sm:gap-4",children:[l.jsxs("div",{className:"hidden md:flex items-center gap-2.5 w-36 lg:w-48",children:[l.jsx("span",{className:`text-[10px] font-bold tracking-wider ${U?"text-white/40":"text-neutral-400"}`,children:"VOL"}),l.jsx("button",{onClick:vt,className:`p-1 rounded-md transition-colors ${U?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,"aria-label":pe?"Unmute":"Mute",children:pe||xe===0?l.jsx(Dg,{className:"w-3.5 h-3.5 text-cyan-400"}):l.jsx(Ug,{className:"w-3.5 h-3.5"})}),l.jsx("div",{className:"flex-1 flex items-center",children:l.jsx("input",{id:"player-volume-slider",type:"range",min:"0",max:"100",value:pe?0:xe,onChange:la,className:"w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-cyan-400","aria-label":"Volume slider"})})]}),l.jsxs("button",{id:"player-queue-modal-btn",onClick:()=>O(!S),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${S?"bg-cyan-500 border-cyan-400 text-black font-bold shadow-lg shadow-cyan-500/25":U?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"Playlist Queue & Up Next","aria-label":"Toggle Playlist Queue",children:[l.jsx(ff,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{className:"hidden sm:inline text-[11px] uppercase tracking-wider",children:"Queue"}),l.jsx("span",{className:"text-[10px] px-1.5 py-0.2 rounded-full bg-cyan-400/20 text-cyan-300 font-mono",children:le.length})]}),!B&&l.jsxs("button",{id:"player-video-modal-btn",onClick:()=>Ke(!ze),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${ze?"bg-cyan-500 border-cyan-400 text-black font-bold":U?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"Open Video View","aria-label":"Toggle Video Mode",children:[l.jsx(_i,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"Video"})]}),z&&l.jsxs("button",{id:"player-lyrics-btn",onClick:()=>z(r),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${U?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:bg-neutral-200"}`,title:"View Full Lyrics","aria-label":"View Full Song Lyrics",children:[l.jsx(ln,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"Lyrics"})]}),Ue&&l.jsxs("button",{id:"player-download-mp4-btn",type:"button",onClick:xo,disabled:L,className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all disabled:opacity-60 ${U?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-black hover:bg-neutral-200"}`,title:"Download Suno MP4","aria-label":"Download MP4",children:[L?l.jsx(Ui,{className:"w-3.5 h-3.5 text-cyan-400 animate-spin"}):l.jsx(zi,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{className:"hidden lg:inline text-[11px] uppercase tracking-wider",children:"MP4"})]}),l.jsxs("button",{id:"player-share-current-btn",onClick:()=>d(r),className:`p-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${U?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-neutral-700 hover:text-black hover:bg-neutral-200"}`,title:"Share Song","aria-label":"Share current song",children:[l.jsx(Rt,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{className:"hidden sm:inline text-[11px] uppercase tracking-wider",children:"Share"})]})]})]})})]}),S&&l.jsxs("div",{id:"player-queue-drawer",className:`fixed bottom-24 sm:bottom-28 right-2 sm:right-6 w-[calc(100vw-16px)] sm:w-96 md:w-[420px] max-h-[70vh] z-50 rounded-2xl border shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden transition-all ${U?"bg-neutral-950/95 border-white/15 text-white shadow-cyan-950/40":"bg-white/95 border-neutral-200 text-neutral-900 shadow-xl"}`,children:[l.jsxs("div",{className:"p-3.5 sm:p-4 border-b border-white/10 flex items-center justify-between",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(ff,{className:"w-4 h-4 text-cyan-400"}),l.jsx("h3",{className:"font-bold text-sm tracking-wide",children:"Playlist Queue"}),l.jsxs("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold",children:[le.length," Songs"]})]}),l.jsx("button",{onClick:()=>O(!1),className:`p-1.5 rounded-full hover:bg-white/10 transition-colors ${U?"text-white/60 hover:text-white":"text-neutral-500 hover:text-neutral-900"}`,"aria-label":"Close Queue",children:l.jsx(sn,{className:"w-4 h-4"})})]}),l.jsxs("div",{className:"p-2 border-b border-white/10 flex items-center gap-1.5 bg-black/20 text-xs",children:[l.jsxs("button",{onClick:()=>te("current"),className:`flex-1 py-1.5 px-2 rounded-lg font-semibold text-center transition-all ${H==="current"?"bg-cyan-500 text-black font-bold shadow-sm":U?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:["Current (",w.length,")"]}),(I==null?void 0:I.youtube)&&l.jsxs("button",{onClick:()=>{te("youtube"),v&&v("youtube")},className:`flex-1 py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${H==="youtube"?"bg-cyan-500 text-black font-bold shadow-sm":U?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[l.jsx(po,{className:"w-3 h-3 text-red-500"}),l.jsxs("span",{children:["YouTube (",I.youtube.length,")"]})]}),(I==null?void 0:I.suno)&&l.jsxs("button",{onClick:()=>{te("suno"),v&&v("suno")},className:`flex-1 py-1.5 px-2 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all ${H==="suno"?"bg-cyan-500 text-black font-bold shadow-sm":U?"text-white/70 hover:bg-white/5":"text-neutral-600 hover:bg-neutral-100"}`,children:[l.jsx(Ca,{className:"w-3 h-3 text-cyan-400"}),l.jsxs("span",{children:["Suno (",I.suno.length,")"]})]})]}),l.jsx("div",{className:"flex-1 overflow-y-auto p-2 space-y-1 max-h-[50vh] divide-y divide-white/5",children:le.map((_,R)=>{const we=(r==null?void 0:r.id)===_.id;return l.jsxs("div",{onClick:()=>{k(_),C(!0)},className:`p-2 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-all ${we?U?"bg-cyan-500/20 border border-cyan-400/40 text-white shadow-sm":"bg-cyan-50 border border-cyan-300 text-cyan-950 font-medium":U?"hover:bg-white/5 text-white/80 hover:text-white":"hover:bg-neutral-100 text-neutral-800"}`,children:[l.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[l.jsx("span",{className:"font-mono text-[10px] opacity-40 w-4 text-center shrink-0",children:we?l.jsx("span",{className:"text-cyan-400 font-bold",children:"▶"}):(_.index||R+1).toString().padStart(2,"0")}),l.jsx("div",{className:"w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-neutral-900",children:l.jsx("img",{src:_.thumbnail,alt:_.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"})}),l.jsxs("div",{className:"min-w-0",children:[l.jsx("p",{className:"text-xs font-bold truncate leading-tight",children:_.title}),l.jsx("p",{className:`text-[10px] truncate ${U?"text-white/50":"text-neutral-500"}`,children:_.artist})]})]}),l.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[we&&p&&l.jsxs("div",{className:"flex items-end gap-0.5 h-2.5",children:[l.jsx("span",{className:"w-0.5 bg-cyan-400 animate-eq-1"}),l.jsx("span",{className:"w-0.5 bg-cyan-300 animate-eq-2"}),l.jsx("span",{className:"w-0.5 bg-purple-400 animate-eq-3"})]}),l.jsx("span",{className:"font-mono text-[10px] opacity-60",children:_.duration})]})]},`${_.id}-${R}`)})})]})]})},Wg=({track:r,isOpen:w,onClose:k,isDarkMode:d})=>{const[z,U]=N.useState(!1);if(!w||!r)return null;const p=typeof window<"u"?window.location.href:"",C=r.youtubeUrl||p,I=`Check out "${r.title}" by DomInNATEly! 🎸🔥`,v=async()=>{try{navigator.clipboard&&(await navigator.clipboard.writeText(C),U(!0),setTimeout(()=>U(!1),2500))}catch{const ne=document.createElement("textarea");ne.value=C,document.body.appendChild(ne),ne.select(),document.execCommand("copy"),document.body.removeChild(ne),U(!0),setTimeout(()=>U(!1),2500)}},q=async()=>{if(navigator.share)try{await navigator.share({title:`${r.title} - DomInNATEly`,text:I,url:C})}catch{}},B=encodeURIComponent(C),V=encodeURIComponent(`${I} ${C}`),$=encodeURIComponent(`${r.title} - DomInNATEly`),oe=[{name:"X (Twitter)",url:`https://twitter.com/intent/tweet?text=${V}`,color:"bg-black text-white hover:bg-neutral-800 border-neutral-700",icon:l.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:l.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})})},{name:"Facebook",url:`https://www.facebook.com/sharer/sharer.php?u=${B}`,color:"bg-[#1877F2] text-white hover:bg-[#166fe5] border-transparent",icon:l.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:l.jsx("path",{d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"})})},{name:"WhatsApp",url:`https://api.whatsapp.com/send?text=${V}`,color:"bg-[#25D366] text-white hover:bg-[#20ba59] border-transparent",icon:l.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:l.jsx("path",{d:"M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"})})},{name:"Reddit",url:`https://reddit.com/submit?url=${B}&title=${$}`,color:"bg-[#FF4500] text-white hover:bg-[#e03d00] border-transparent",icon:l.jsx("svg",{className:"w-4 h-4 fill-current",viewBox:"0 0 24 24",children:l.jsx("path",{d:"M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.56 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.688-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"})})},{name:"Telegram",url:`https://t.me/share/url?url=${B}&text=${V}`,color:"bg-[#229ED9] text-white hover:bg-[#1f8ec4] border-transparent",icon:l.jsx(kg,{className:"w-4 h-4 fill-current"})}];return l.jsx("div",{id:"share-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity",onClick:k,children:l.jsxs("div",{id:"share-modal-container",className:`w-full max-w-md rounded-2xl border shadow-2xl p-6 relative transition-all ${d?"bg-[#0a0a0a] border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:ne=>ne.stopPropagation(),children:[l.jsx("button",{id:"close-share-modal",onClick:k,className:`absolute top-4 right-4 p-1.5 rounded-full transition-colors ${d?"text-white/40 hover:text-white hover:bg-white/10":"text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"}`,"aria-label":"Close modal",children:l.jsx(sn,{className:"w-5 h-5"})}),l.jsxs("div",{className:"flex items-start gap-3.5 mb-5",children:[l.jsx("div",{className:"relative w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-black shadow-md",children:l.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"})}),l.jsxs("div",{className:"min-w-0 flex-1 pr-6",children:[l.jsxs("div",{className:"flex items-center gap-1.5 text-xs text-cyan-400 font-bold uppercase tracking-wider mb-0.5",children:[l.jsx(Rt,{className:"w-3.5 h-3.5"}),"Share Track"]}),l.jsx("h3",{className:"font-bold text-base leading-snug truncate",children:r.title}),l.jsxs("p",{className:`text-xs ${d?"text-white/50":"text-neutral-500"}`,children:["by ",l.jsx("span",{className:"font-medium text-cyan-400",children:r.artist})," • ",r.duration]})]})]}),l.jsxs("div",{className:"mb-5",children:[l.jsx("label",{className:`block text-xs font-bold uppercase tracking-wider mb-1.5 ${d?"text-white/50":"text-neutral-600"}`,children:"Track Link"}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("input",{id:"share-link-input",type:"text",readOnly:!0,value:C,className:`flex-1 text-xs px-3 py-2.5 rounded-xl border font-mono truncate focus:outline-hidden ${d?"bg-black/60 border-white/10 text-cyan-300":"bg-neutral-50 border-neutral-300 text-neutral-800"}`}),l.jsx("button",{id:"copy-track-link-btn",onClick:v,className:`px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shrink-0 ${z?"bg-emerald-500 text-black":"bg-cyan-500 hover:bg-cyan-400 text-black shadow-md shadow-cyan-500/20"}`,children:z?l.jsxs(l.Fragment,{children:[l.jsx(yl,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Copied"})]}):l.jsxs(l.Fragment,{children:[l.jsx(gl,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Copy"})]})})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:`block text-xs font-bold uppercase tracking-wider mb-2.5 ${d?"text-white/50":"text-neutral-600"}`,children:"Share on Social Networks"}),l.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2.5",children:[oe.map(ne=>l.jsxs("a",{href:ne.url,target:"_blank",rel:"noopener noreferrer",className:`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border shadow-xs transition-transform active:scale-95 ${ne.color}`,children:[ne.icon,l.jsx("span",{children:ne.name})]},ne.name)),l.jsxs("a",{href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#FF0000] text-white hover:bg-[#d90000] shadow-xs active:scale-95 transition-transform",children:[l.jsx(Oi,{className:"w-4 h-4 fill-current"}),l.jsx("span",{children:"YouTube"})]})]})]}),typeof navigator<"u"&&"share"in navigator&&l.jsx("div",{className:"mt-4 pt-4 border-t border-white/10",children:l.jsxs("button",{id:"native-device-share-btn",onClick:q,className:`w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border transition-all ${d?"bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-cyan-400":"bg-neutral-100 border-neutral-300 text-neutral-800 hover:bg-neutral-200"}`,children:[l.jsx(Rt,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{children:"Open Device Share Sheet"})]})})]})})},uu=({lyrics:r,title:w,artist:k,isDarkMode:d,maxHeight:z="max-h-[360px]",compact:U=!1})=>{const[p,C]=N.useState(!1),I=()=>{r&&(navigator.clipboard.writeText(r),C(!0),setTimeout(()=>C(!1),2e3))};if(!r||r.trim()==="")return l.jsxs("div",{className:"py-10 text-center text-xs opacity-60 flex flex-col items-center justify-center gap-2",children:[l.jsx(ln,{className:"w-6 h-6 opacity-40 text-cyan-400"}),l.jsx("p",{children:"No written lyrics available for this track."})]});const v=r.split(`
`);return l.jsxs("div",{className:"w-full flex flex-col",children:[l.jsxs("div",{className:"flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(ln,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{className:"text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono",children:"Full Song Lyrics"})]}),l.jsx("button",{onClick:I,className:`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 transition-all ${p?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":d?"bg-white/5 hover:bg-white/10 text-white/80 border border-white/10":"bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-300"}`,title:"Copy lyrics to clipboard","aria-label":"Copy lyrics",children:p?l.jsxs(l.Fragment,{children:[l.jsx(yl,{className:"w-3 h-3 text-emerald-400"}),l.jsx("span",{children:"Copied!"})]}):l.jsxs(l.Fragment,{children:[l.jsx(gl,{className:"w-3 h-3 opacity-70"}),l.jsx("span",{children:"Copy"})]})})]}),l.jsx("div",{className:`overflow-y-auto pr-2 space-y-2 ${z} custom-scrollbar font-mono ${U?"text-[11px] leading-relaxed":"text-xs sm:text-sm leading-relaxed"}`,children:v.map((q,B)=>{const V=q.trim();if(!V)return l.jsx("div",{className:"h-2"},B);if(V.startsWith("**[")||V.startsWith("[")||V.endsWith("]**")||V.endsWith("]")){const oe=V.replace(/\*\*/g,"");return l.jsx("div",{className:"pt-2 pb-0.5 text-cyan-400 font-bold uppercase tracking-wider text-[11px] sm:text-xs",children:l.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 inline-block",children:oe})},B)}return l.jsx("p",{className:`${d?"text-white/80":"text-neutral-800"} hover:text-cyan-300 transition-colors select-text`,children:V},B)})})]})},Fg=({track:r,isOpen:w,onClose:k,isPlaying:d,isCurrentTrack:z,onPlay:U,onOpenShare:p,isDarkMode:C})=>!w||!r?null:l.jsx("div",{id:"track-detail-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md",onClick:k,children:l.jsxs("div",{id:"track-detail-container",className:`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden transition-all relative ${C?"bg-[#0a0a0a] border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:I=>I.stopPropagation(),children:[l.jsx("button",{id:"close-track-detail-btn",onClick:k,className:"absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white border border-white/10 backdrop-blur-sm transition-colors","aria-label":"Close track details",children:l.jsx(sn,{className:"w-5 h-5"})}),l.jsxs("div",{className:"relative aspect-video w-full bg-black",children:[l.jsx("img",{src:r.thumbnail,alt:r.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),l.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent"}),l.jsxs("div",{className:"absolute bottom-4 left-6 flex items-center gap-3",children:[l.jsx("button",{onClick:()=>U(r),className:"w-12 h-12 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black flex items-center justify-center shadow-xl shadow-cyan-950/60 font-bold transform active:scale-95 transition-transform",children:z&&d?l.jsx(Sn,{className:"w-5 h-5 fill-current"}):l.jsx(oa,{className:"w-5 h-5 fill-current translate-x-0.5"})}),l.jsxs("div",{children:[l.jsxs("span",{className:"text-xs uppercase font-mono font-bold text-cyan-400",children:["Track #",r.index.toString().padStart(2,"0")]}),l.jsx("h2",{className:"text-xl font-bold leading-tight drop-shadow-md text-white",children:r.title})]})]})]}),l.jsxs("div",{className:"p-6",children:[l.jsxs("div",{className:`flex items-center justify-between gap-4 pb-4 border-b ${C?"border-white/10":"border-neutral-200"}`,children:[l.jsxs("div",{children:[l.jsx("p",{className:"text-xs text-white/40",children:"Artist / Band"}),l.jsx("p",{className:"text-sm font-bold text-cyan-400",children:r.artist})]}),l.jsxs("div",{children:[l.jsx("p",{className:"text-xs text-white/40",children:"Duration"}),l.jsxs("p",{className:"text-sm font-mono font-semibold flex items-center gap-1 text-cyan-400",children:[l.jsx(yf,{className:"w-3.5 h-3.5"}),r.duration]})]}),l.jsxs("div",{children:[l.jsx("p",{className:"text-xs text-white/40",children:"Category"}),l.jsx("p",{className:"text-sm font-semibold capitalize text-white/90",children:r.category})]})]}),r.description&&l.jsxs("div",{className:"mt-4",children:[l.jsx("h4",{className:"text-xs uppercase font-semibold tracking-wider text-white/40 mb-1.5",children:"Track Background"}),l.jsx("p",{className:`text-sm leading-relaxed ${C?"text-white/70":"text-neutral-700"}`,children:r.description})]}),l.jsx("div",{className:`mt-4 p-4 rounded-2xl border ${C?"bg-white/5 border-white/10":"bg-neutral-50 border-neutral-200"}`,children:l.jsx(uu,{lyrics:lu(r),title:r.title,artist:r.artist,isDarkMode:C,maxHeight:"max-h-[280px]"})}),l.jsxs("div",{className:"mt-6 flex items-center gap-3",children:[l.jsxs("button",{onClick:()=>p(r),className:"flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95",children:[l.jsx(Rt,{className:"w-4 h-4"}),l.jsx("span",{children:"Share Song"})]}),l.jsxs("a",{href:r.youtubeUrl,target:"_blank",rel:"noopener noreferrer",className:`py-2.5 px-4 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${C?"bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-cyan-400":"bg-neutral-100 border-neutral-300 text-neutral-800 hover:bg-neutral-200"}`,children:[l.jsx(Oi,{className:"w-4 h-4 text-[#FF0000]"}),l.jsx("span",{children:"Watch on YouTube"})]})]})]})]})}),Kg=({track:r,isOpen:w,onClose:k,isDarkMode:d,isPlaying:z=!1,isCurrentTrack:U=!1,onPlay:p,onOpenShare:C})=>{if(!w||!r)return null;const I=lu(r),v="thumbnail"in r?r.thumbnail:r.image;return l.jsx("div",{id:"lyrics-modal-backdrop",className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md transition-all duration-300",onClick:k,children:l.jsxs("div",{id:"lyrics-modal-container",className:`relative w-full max-w-2xl max-h-[85vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden transition-all ${d?"bg-neutral-950/95 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:q=>q.stopPropagation(),children:[l.jsxs("div",{className:"p-4 sm:p-5 border-b border-white/10 flex items-center justify-between gap-3 bg-black/30",children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[v&&l.jsx("img",{src:v,alt:r.title,className:"w-12 h-12 rounded-xl object-cover shrink-0 border border-white/10 shadow-md",referrerPolicy:"no-referrer"}),l.jsxs("div",{className:"min-w-0",children:[l.jsxs("span",{className:"text-[10px] font-mono uppercase font-bold text-cyan-400",children:["Track #",r.index," • ","isSuno"in r&&r.isSuno?"Suno AI Collection":"YouTube Media"]}),l.jsx("h3",{className:"text-base sm:text-lg font-black truncate leading-tight",children:r.title}),l.jsx("p",{className:`text-xs truncate ${d?"text-white/60":"text-neutral-500"}`,children:r.artist})]})]}),l.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[p&&l.jsx("button",{onClick:()=>p(r),className:"w-10 h-10 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black flex items-center justify-center font-bold shadow-md transition-all transform active:scale-95",title:U&&z?"Pause":"Play","aria-label":U&&z?"Pause":"Play",children:U&&z?l.jsx(Sn,{className:"w-4 h-4 fill-current"}):l.jsx(oa,{className:"w-4 h-4 fill-current translate-x-0.5"})}),l.jsx("button",{onClick:k,className:"p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors","aria-label":"Close lyrics modal",children:l.jsx(sn,{className:"w-4 h-4"})})]})]}),l.jsx("div",{className:"p-4 sm:p-6 overflow-y-auto flex-1 custom-scrollbar",children:l.jsx(uu,{lyrics:I,title:r.title,artist:r.artist,isDarkMode:d,maxHeight:"max-h-[50vh]"})}),l.jsxs("div",{className:"p-3.5 sm:p-4 border-t border-white/10 bg-black/40 flex items-center justify-between gap-3 text-xs",children:[l.jsxs("div",{className:"flex items-center gap-1.5 text-white/50 text-[11px] font-mono",children:[l.jsx(iu,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{children:"DomInNATEly Official Lyrics"})]}),l.jsxs("div",{className:"flex items-center gap-2",children:[C&&l.jsxs("button",{onClick:()=>C(r),className:"px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-all",children:[l.jsx(Rt,{className:"w-3 h-3 text-cyan-400"}),l.jsx("span",{children:"Share"})]}),l.jsx("button",{onClick:k,className:"px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all",children:"Done"})]})]})]})})},Xg=({track:r,isPlaying:w,isCurrentTrack:k,onPlay:d,isDarkMode:z})=>l.jsxs("div",{id:`suno-track-card-${r.id}`,className:`group relative rounded-2xl border transition-all duration-300 flex flex-col overflow-hidden ${k?z?"bg-white/[0.08] border-cyan-500/50 shadow-lg shadow-cyan-500/10":"bg-cyan-50/70 border-cyan-400 shadow-md":z?"bg-neutral-900/60 border-white/5 hover:border-white/20 hover:bg-neutral-900/90":"bg-white border-neutral-200 hover:border-neutral-300 shadow-sm"}`,children:[l.jsxs("div",{onClick:()=>d(r),className:"relative aspect-square w-full overflow-hidden bg-neutral-950 cursor-pointer",children:[l.jsx("img",{src:r.image,alt:r.title,className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",loading:"lazy"}),l.jsxs("div",{className:"absolute top-3 left-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white font-mono text-[11px] font-bold border border-white/10",children:["#",r.index]}),l.jsx("div",{className:"absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-cyan-300 font-mono text-[11px] font-bold border border-white/10",children:r.durationFormatted}),l.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-95 transition-opacity"}),l.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:l.jsx("button",{type:"button",onClick:U=>{U.stopPropagation(),d(r)},"aria-label":k&&w?"Pause track":"Play track",className:`w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all transform duration-300 active:scale-95 ${k&&w?"bg-cyan-400 text-black shadow-cyan-500/50 scale-105 ring-4 ring-cyan-400/40":"bg-white/90 text-black hover:bg-cyan-400 opacity-90 group-hover:opacity-100 group-hover:scale-110 shadow-lg"}`,children:k&&w?l.jsx(Sn,{className:"w-6 h-6 fill-current"}):l.jsx(oa,{className:"w-6 h-6 fill-current translate-x-0.5"})})}),k&&w&&l.jsxs("div",{className:"absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-cyan-400/40 flex items-center gap-1",children:[l.jsx("div",{className:"w-1 h-3 bg-cyan-400 animate-pulse"}),l.jsx("div",{className:"w-1 h-4 bg-cyan-400 animate-pulse delay-75"}),l.jsx("div",{className:"w-1 h-2 bg-cyan-400 animate-pulse delay-150"}),l.jsx("span",{className:"text-[10px] font-mono font-bold text-cyan-300 ml-1 uppercase",children:"Playing"})]})]}),l.jsx("div",{onClick:()=>d(r),className:"p-3.5 sm:p-4 cursor-pointer",children:l.jsx("h3",{className:`font-bold text-sm sm:text-base leading-snug line-clamp-1 transition-colors ${k?z?"text-cyan-400":"text-cyan-600":z?"text-white hover:text-cyan-400":"text-neutral-900 hover:text-cyan-600"}`,title:r.title,children:r.title})})]}),Qg=({track:r,onClose:w,isDarkMode:k,onPlayTrack:d,isPlaying:z,isCurrentTrack:U})=>{const[p,C]=N.useState(!1);if(!r)return null;const I=()=>{navigator.clipboard.writeText(r.lyrics||""),C(!0),setTimeout(()=>C(!1),2e3)},v=q=>{if(!q||q.trim()==="")return l.jsx("div",{className:"py-12 text-center text-sm opacity-60",children:"Instrumental or no written lyrics provided for this track."});const B=q.split(`
`);return l.jsx("div",{className:"space-y-2 font-mono text-xs sm:text-sm leading-relaxed",children:B.map((V,$)=>{const oe=V.trim(),ne=oe.startsWith("**[")||oe.startsWith("[")||oe.endsWith("]**")||oe.endsWith("]"),De=oe.startsWith("*")&&oe.endsWith("*");return ne?l.jsx("div",{className:"pt-3 pb-1 text-cyan-400 font-bold tracking-wider uppercase text-[11px] sm:text-xs",children:oe.replace(/\*\*/g,"")},$):oe?l.jsx("div",{className:`${De?"italic opacity-80":k?"text-white/90":"text-neutral-800"}`,children:oe.replace(/\*\*/g,"").replace(/\*/g,"")},$):l.jsx("div",{className:"h-2"},$)})})};return l.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md transition-opacity",onClick:w,children:l.jsxs("div",{className:`relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl border overflow-hidden ${k?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:q=>q.stopPropagation(),children:[l.jsxs("div",{className:`p-4 sm:p-5 border-b flex items-center justify-between gap-4 ${k?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[l.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[l.jsx("img",{src:r.image,alt:r.title,className:"w-12 h-12 rounded-lg object-cover shadow border border-white/10"}),l.jsxs("div",{className:"min-w-0",children:[l.jsx("h3",{className:"font-bold text-base sm:text-lg truncate tracking-tight",children:r.title}),l.jsxs("p",{className:"text-xs text-cyan-400 font-medium truncate",children:[r.artist," • ",r.durationFormatted]})]})]}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsxs("button",{onClick:I,className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${k?"bg-white/5 border-white/10 hover:bg-white/10 text-white/80":"bg-white border-neutral-300 hover:bg-neutral-100 text-neutral-700"}`,title:"Copy Lyrics",children:[p?l.jsx(yl,{className:"w-3.5 h-3.5 text-emerald-400"}):l.jsx(gl,{className:"w-3.5 h-3.5"}),l.jsx("span",{className:"hidden sm:inline",children:p?"Copied":"Copy"})]}),l.jsxs("a",{href:r.sunoUrl,target:"_blank",rel:"noopener noreferrer",className:`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${k?"bg-white/5 border-white/10 hover:text-cyan-400 hover:border-cyan-400/40 text-white/80":"bg-white border-neutral-300 hover:text-cyan-600 text-neutral-700"}`,title:"Open on Suno.com",children:[l.jsx("span",{className:"hidden sm:inline",children:"Suno"}),l.jsx(Re,{className:"w-3.5 h-3.5"})]}),l.jsx("button",{onClick:w,className:`p-2 rounded-lg transition-colors ${k?"hover:bg-white/10 text-white/70":"hover:bg-neutral-200 text-neutral-600"}`,"aria-label":"Close",children:l.jsx(sn,{className:"w-5 h-5"})})]})]}),r.tags&&r.tags.length>0&&l.jsxs("div",{className:`px-5 py-2.5 border-b flex flex-wrap gap-1.5 text-[11px] ${k?"border-white/5 bg-black/40":"border-neutral-100 bg-neutral-100/50"}`,children:[l.jsx("span",{className:"opacity-50 uppercase tracking-wider text-[10px] self-center mr-1 font-mono",children:"Styles:"}),r.tags.map((q,B)=>l.jsx("span",{className:`px-2 py-0.5 rounded-full border ${k?"bg-white/5 border-white/10 text-white/80":"bg-white border-neutral-200 text-neutral-700"}`,children:q},B))]}),l.jsx("div",{className:"flex-1 overflow-y-auto p-5 sm:p-6 custom-scrollbar",children:v(r.lyrics)}),l.jsxs("div",{className:`p-4 border-t flex items-center justify-between gap-3 text-xs ${k?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[l.jsxs("div",{className:"flex items-center gap-2 text-white/50 text-[11px]",children:[l.jsx(Ca,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{children:"AI-generated vocals and production via Suno v4.5"})]}),d&&l.jsxs("button",{onClick:()=>d(r),className:"px-4 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20",children:[l.jsx(iu,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:U&&z?"Pause Audio":"Play Audio"})]})]})]})})},Zg=({track:r,onClose:w,isDarkMode:k})=>{const[d,z]=N.useState("embed"),[U,p]=N.useState(!1),[C,I]=N.useState(null);if(N.useEffect(()=>{I(null)},[r==null?void 0:r.id]),!r)return null;const v=r.embedUrl||`https://suno.com/embed/${r.id}`,q=`${v}${v.includes("?")?"&":"?"}autoplay=1`,B=async()=>{if(U)return;p(!0),I(null);const V=await ru({id:r.id,title:r.title,videoUrl:r.videoUrl,sunoUrl:r.sunoUrl});p(!1),V.status!=="downloaded"&&I(V.sunoUrl)};return l.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md transition-all",onClick:w,children:l.jsxs("div",{className:`relative w-full max-w-sm sm:max-w-[420px] flex flex-col rounded-2xl shadow-2xl border overflow-hidden max-h-[95vh] ${k?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:V=>V.stopPropagation(),children:[l.jsxs("div",{className:`p-3.5 border-b flex items-center justify-between gap-2 ${k?"border-white/10 bg-white/5":"border-neutral-200 bg-neutral-50"}`,children:[l.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[l.jsx("div",{className:"w-9 h-9 rounded-lg overflow-hidden border border-white/10 flex-shrink-0",children:l.jsx("img",{src:r.image,alt:r.title,className:"w-full h-full object-cover"})}),l.jsxs("div",{className:"min-w-0",children:[l.jsx("h3",{className:"font-bold text-sm truncate tracking-tight",children:r.title}),l.jsx("p",{className:"text-[11px] text-cyan-400 font-mono truncate",children:r.artist})]})]}),l.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[l.jsxs("div",{className:`flex items-center p-0.5 rounded-lg border text-[11px] font-semibold ${k?"bg-black/50 border-white/10":"bg-neutral-100 border-neutral-300"}`,children:[l.jsxs("button",{type:"button",onClick:()=>z("embed"),className:`px-2 py-1 rounded-md transition-all flex items-center gap-1 ${d==="embed"?"bg-cyan-500 text-black font-bold shadow-sm":k?"text-white/70 hover:text-white":"text-neutral-600 hover:text-black"}`,children:[l.jsx(Di,{className:"w-3 h-3"}),l.jsx("span",{children:"Embed"})]}),l.jsxs("button",{type:"button",onClick:()=>z("video"),className:`px-2 py-1 rounded-md transition-all flex items-center gap-1 ${d==="video"?"bg-cyan-500 text-black font-bold shadow-sm":k?"text-white/70 hover:text-white":"text-neutral-600 hover:text-black"}`,children:[l.jsx(su,{className:"w-3 h-3"}),l.jsx("span",{children:"Video"})]})]}),l.jsxs("button",{type:"button",onClick:B,disabled:U,className:`px-2 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition-colors disabled:opacity-60 ${k?"bg-white/5 border-white/10 hover:bg-cyan-500 hover:text-black text-cyan-300":"bg-white border-neutral-300 hover:bg-cyan-500 hover:text-black text-cyan-700"}`,title:"Download MP4",children:[U?l.jsx(Ui,{className:"w-3.5 h-3.5 animate-spin"}):l.jsx(zi,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"MP4"})]}),l.jsx("a",{href:r.sunoUrl,target:"_blank",rel:"noopener noreferrer",className:`p-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${k?"bg-white/5 border-white/10 hover:text-cyan-400 hover:border-cyan-400/40 text-white/80":"bg-white border-neutral-300 hover:text-cyan-600 text-neutral-700"}`,title:"Open song on Suno",children:l.jsx(Re,{className:"w-3.5 h-3.5"})}),l.jsx("button",{type:"button",onClick:w,className:`p-1.5 rounded-lg transition-colors ${k?"hover:bg-white/10 text-white/70":"hover:bg-neutral-200 text-neutral-600"}`,"aria-label":"Close",children:l.jsx(sn,{className:"w-4 h-4"})})]})]}),l.jsxs("div",{className:"relative w-full aspect-[9/16] max-h-[72vh] bg-neutral-950 flex items-center justify-center overflow-hidden",children:[d==="embed"?l.jsx("iframe",{src:encodeURI(q),title:`Suno Embed - ${r.title}`,className:"w-full h-full border-0",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`suno-modal-embed-${r.id}`):l.jsx("video",{src:encodeURI(r.videoUrl||`https://cdn1.suno.ai/${r.id}.mp4`),controls:!0,autoPlay:!0,playsInline:!0,className:"w-full h-full object-cover bg-black",poster:r.image},`suno-modal-video-${r.id}`),C&&l.jsxs("div",{className:"absolute inset-x-3 bottom-3 p-3 rounded-xl bg-black/95 border border-cyan-500/40 text-xs text-white shadow-xl z-20 flex flex-col gap-2",children:[l.jsx("p",{className:"text-white/85 leading-snug",children:"Suno requires an active Suno login to download the protected MP4 file directly."}),l.jsxs("div",{className:"flex items-center justify-between gap-2",children:[l.jsxs("a",{href:C,target:"_blank",rel:"noopener noreferrer",className:"px-3 py-1.5 rounded-lg bg-cyan-500 text-black font-bold inline-flex items-center gap-1.5 hover:bg-cyan-400",children:[l.jsx("span",{children:"Open on Suno to Download MP4"}),l.jsx(Re,{className:"w-3.5 h-3.5"})]}),l.jsx("button",{type:"button",onClick:()=>I(null),className:"text-white/60 hover:text-white text-xs px-2 py-1",children:"Dismiss"})]})]})]}),l.jsxs("div",{className:`p-3.5 border-t flex items-center justify-between text-xs ${k?"border-white/10 bg-white/5 text-white/60":"border-neutral-200 bg-neutral-50 text-neutral-600"}`,children:[l.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[l.jsx(Ca,{className:"w-3 h-3 text-cyan-400"}),l.jsx("span",{children:"Interactive player hosted by Suno.ai"})]}),l.jsxs("a",{href:"https://suno.com/playlist/26af3597-73d4-491c-a9b3-aac9a0d55c82",target:"_blank",rel:"noopener noreferrer",className:"hover:text-cyan-400 underline underline-offset-2 flex items-center gap-1 font-mono text-[11px]",children:[l.jsx("span",{children:"DomInNATEly Top Hits Playlist"}),l.jsx(Re,{className:"w-3 h-3"})]})]})]})})},$g=({track:r,isOpen:w,onClose:k,isDarkMode:d})=>{const[z,U]=N.useState(!1),[p,C]=N.useState(!1);if(!w)return null;const I=r?r.sunoUrl:jt.url,v=r?r.title:jt.name,q=r?r.artist:`Curated playlist by ${jt.user_display_name}`,B=async()=>{try{await navigator.clipboard.writeText(I),U(!0),setTimeout(()=>U(!1),2e3)}catch{}},V=async()=>{try{await navigator.clipboard.writeText(jt.url),C(!0),setTimeout(()=>C(!1),2e3)}catch{}},$=async()=>{if(navigator.share)try{await navigator.share({title:`${v} - DomInNATEly`,text:`Listen to "${v}" on Suno!`,url:I})}catch{}};return l.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity",onClick:k,children:l.jsxs("div",{className:`relative w-full max-w-md rounded-2xl p-6 shadow-2xl border ${d?"bg-neutral-950 border-white/10 text-white":"bg-white border-neutral-200 text-neutral-900"}`,onClick:oe=>oe.stopPropagation(),children:[l.jsxs("div",{className:"flex items-start justify-between mb-4",children:[l.jsxs("div",{className:"flex items-center gap-3",children:[l.jsx("div",{className:"p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",children:l.jsx(Rt,{className:"w-5 h-5"})}),l.jsxs("div",{children:[l.jsx("h3",{className:"font-bold text-base",children:r?"Share Track":"Share Playlist"}),l.jsx("p",{className:"text-xs opacity-60",children:"Spread the sound of DomInNATEly"})]})]}),l.jsx("button",{onClick:k,className:"p-1 rounded-lg hover:bg-white/10 transition-colors opacity-70 hover:opacity-100",children:l.jsx(sn,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:`p-3 rounded-xl border flex items-center gap-3 mb-5 ${d?"bg-white/5 border-white/10":"bg-neutral-50 border-neutral-200"}`,children:[l.jsx("img",{src:r?r.image:jt.cover,alt:v,className:"w-12 h-12 rounded-lg object-cover border border-white/10"}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsx("h4",{className:"font-bold text-sm truncate",children:v}),l.jsx("p",{className:"text-xs text-cyan-400 truncate",children:q})]})]}),l.jsxs("div",{className:"space-y-3",children:[l.jsxs("div",{children:[l.jsx("label",{className:"text-[11px] font-mono uppercase tracking-wider opacity-60 block mb-1.5",children:r?"Track Suno Link":"Playlist Suno Link"}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("input",{type:"text",readOnly:!0,value:I,className:`flex-1 px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none ${d?"bg-neutral-900 border-white/10 text-white/90":"bg-neutral-100 border-neutral-300 text-neutral-800"}`}),l.jsxs("button",{onClick:B,className:"px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20",children:[z?l.jsx(yl,{className:"w-4 h-4 text-black"}):l.jsx(gl,{className:"w-4 h-4"}),l.jsx("span",{children:z?"Copied":"Copy"})]})]})]}),r&&l.jsxs("div",{children:[l.jsx("label",{className:"text-[11px] font-mono uppercase tracking-wider opacity-60 block mb-1.5",children:"DomInNATEly Top Hits Playlist Link"}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("input",{type:"text",readOnly:!0,value:jt.url,className:`flex-1 px-3 py-2 rounded-xl text-xs font-mono border focus:outline-none ${d?"bg-neutral-900 border-white/10 text-white/90":"bg-neutral-100 border-neutral-300 text-neutral-800"}`}),l.jsxs("button",{onClick:V,className:`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${d?"bg-white/5 border-white/10 text-white hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[p?l.jsx(yl,{className:"w-4 h-4 text-emerald-400"}):l.jsx(gl,{className:"w-4 h-4"}),l.jsx("span",{children:p?"Copied":"Copy"})]})]})]})]}),typeof navigator<"u"&&"share"in navigator&&l.jsxs("button",{onClick:$,className:"w-full mt-4 py-2.5 rounded-xl border border-white/15 hover:border-cyan-400/50 flex items-center justify-center gap-2 text-xs font-bold transition-all",children:[l.jsx(Rt,{className:"w-4 h-4 text-cyan-400"}),l.jsx("span",{children:"Open System Share Menu"})]}),l.jsxs("div",{className:"mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs",children:[l.jsxs("a",{href:jt.url,target:"_blank",rel:"noopener noreferrer",className:"text-cyan-400 hover:underline flex items-center gap-1 font-mono text-[11px]",children:[l.jsx("span",{children:"Open Playlist on Suno"}),l.jsx(Re,{className:"w-3 h-3"})]}),l.jsx("button",{onClick:k,className:"opacity-60 hover:opacity-100 text-xs",children:"Close"})]})]})})},kf=({isDarkMode:r})=>l.jsxs("div",{id:"social-subscribe-banner",className:`relative overflow-hidden rounded-2xl border p-4 sm:p-5 mb-7 transition-all ${r?"bg-gradient-to-r from-neutral-900/90 via-black to-neutral-900/90 border-cyan-500/20 shadow-xl":"bg-gradient-to-r from-cyan-50/80 via-white to-pink-50/80 border-cyan-200/80 shadow-md"}`,children:[l.jsx("div",{className:"absolute top-0 right-1/4 w-72 h-36 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"}),l.jsx("div",{className:"absolute bottom-0 left-1/4 w-72 h-36 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),l.jsxs("div",{className:"relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4",children:[l.jsxs("div",{className:"flex items-start sm:items-center gap-3",children:[l.jsx("div",{className:`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border shadow-inner ${r?"bg-gradient-to-br from-pink-500/20 to-cyan-500/20 border-white/10 text-cyan-400":"bg-cyan-100 border-cyan-200 text-cyan-600"}`,children:l.jsx(pf,{className:"w-5 h-5 text-red-500 fill-red-500 animate-pulse"})}),l.jsxs("div",{children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1",children:[l.jsx(Ca,{className:"w-3.5 h-3.5"}),"Support the Music"]}),l.jsx("span",{className:`text-[10px] font-mono px-2 py-0.5 rounded-full border ${r?"bg-white/5 border-white/10 text-white/60":"bg-neutral-100 border-neutral-200 text-neutral-600"}`,children:"Official Channels"})]}),l.jsxs("h3",{className:"text-base sm:text-lg font-black tracking-tight leading-snug mt-0.5",children:["Please Like & Subscribe to my"," ",l.jsx("a",{href:"https://www.youtube.com/@DomInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-red-500 hover:underline inline-flex items-center gap-0.5",children:"YouTube"})," ","and"," ",l.jsx("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline inline-flex items-center gap-0.5",children:"TikTok"})," ","channel!"]}),l.jsx("p",{className:`text-xs mt-0.5 ${r?"text-white/65":"text-neutral-600"}`,children:"Stream music, drop a like on videos, follow for upcoming track drops & connect across socials!"})]})]}),l.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[l.jsxs("a",{id:"cta-youtube-subscribe",href:"https://www.youtube.com/@DomInNATEly?sub_confirmation=1",target:"_blank",rel:"noopener noreferrer",className:"group px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-red-600 hover:bg-red-500 text-white flex items-center gap-1.5 shadow-md shadow-red-600/25 transition-transform active:scale-95 shrink-0",title:"Subscribe to DomInNATEly on YouTube",children:[l.jsx(Py,{className:"w-3.5 h-3.5 fill-current group-hover:rotate-12 transition-transform"}),l.jsx("span",{children:"Subscribe YT"}),l.jsx(Re,{className:"w-3 h-3 opacity-70"})]}),l.jsxs("a",{id:"cta-tiktok-follow",href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"group px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white flex items-center gap-1.5 shadow-md shadow-pink-600/25 transition-transform active:scale-95 shrink-0",title:"Follow DomInNATEly on TikTok",children:[l.jsx("span",{className:"text-sm",children:"🎵"}),l.jsx("span",{children:"Follow TikTok"}),l.jsx(Re,{className:"w-3 h-3 opacity-70"})]}),l.jsx("div",{className:"flex flex-wrap items-center gap-1.5 pt-1 lg:pt-0",children:xf.map(w=>l.jsxs("a",{id:`social-link-${w.id}`,href:w.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-300 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100 hover:text-cyan-700"}`,title:`${w.label}: ${w.url}`,children:[l.jsx("span",{className:"text-xs",children:w.icon}),l.jsx("span",{className:"font-semibold text-[11px]",children:w.name}),l.jsx(Re,{className:"w-2.5 h-2.5 opacity-50"})]},w.id))})]})]})]}),Jg=({isDarkMode:r,currentTrack:w,isPlaying:k,onPlayTrack:d,onTogglePlayPause:z,onTrackChange:U,onSwitchToYouTube:p})=>{const[C,I]=N.useState(""),[v,q]=N.useState("all"),[B,V]=N.useState("index"),[$,oe]=N.useState("grid"),[ne,De]=N.useState(null),[Fe,He]=N.useState(null),[re,qe]=N.useState(null),P=N.useMemo(()=>[{id:"all",label:"All Tracks"},{id:"alt-drill",label:"Alt-Drill & Trap"},{id:"rock",label:"Rock & Alt Pop"},{id:"hip-hop",label:"Rap & Hip-Hop"},{id:"duet",label:"Duets"},{id:"ballad",label:"Ballads & Acoustic"}],[]),xe=N.useMemo(()=>{const W=jt.totalDurationSeconds,X=Math.floor(W/3600),ee=Math.floor(W%3600/60);return`${X} hr ${ee} min`},[]),Z=N.useMemo(()=>{let W=[...It];if(C.trim()!==""){const X=C.toLowerCase().trim();W=W.filter(ee=>ee.title.toLowerCase().includes(X)||ee.artist.toLowerCase().includes(X)||ee.tags.some(ze=>ze.toLowerCase().includes(X))||ee.lyrics.toLowerCase().includes(X))}return v!=="all"&&(W=W.filter(X=>{const ee=(X.tags.join(" ")+" "+X.title+" "+X.lyrics).toLowerCase();return v==="alt-drill"?ee.includes("drill")||ee.includes("trap")||ee.includes("dubstep"):v==="rock"?ee.includes("rock")||ee.includes("pop")||ee.includes("punk"):v==="hip-hop"?ee.includes("rap")||ee.includes("hip-hop")||ee.includes("hip hop"):v==="duet"?ee.includes("duet")||ee.includes("female vocals"):v==="ballad"?ee.includes("ballad")||ee.includes("acoustic")||ee.includes("piano"):!0})),W.sort((X,ee)=>B==="title"?X.title.localeCompare(ee.title):B==="duration-desc"?ee.duration-X.duration:B==="duration-asc"?X.duration-ee.duration:X.index-ee.index),W},[C,v,B]),pe=()=>{Z.length>0&&d(Z[0])},_e=()=>{if(Z.length>0){const W=Math.floor(Math.random()*Z.length);d(Z[W])}},Qe=W=>{k&&z(),He(W)};return l.jsxs("div",{className:"w-full flex flex-col",children:[l.jsxs("section",{id:"suno-hero-banner",className:`relative overflow-hidden rounded-3xl border mb-8 p-6 sm:p-8 md:p-10 transition-colors ${r?"bg-gradient-to-br from-neutral-900/90 via-black to-neutral-950 border-white/10 shadow-2xl":"bg-gradient-to-br from-cyan-50/80 via-white to-neutral-100 border-neutral-200 shadow-lg"}`,children:[l.jsx("div",{className:"absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"}),l.jsx("div",{className:"absolute -bottom-24 -left-24 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"}),l.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8",children:[l.jsxs("div",{className:"relative flex-shrink-0 group",children:[l.jsx("div",{className:"w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-neutral-900",children:l.jsx("img",{src:jt.cover,alt:jt.name,className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"})}),l.jsxs("div",{className:"absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-cyan-500 text-black font-mono font-bold text-[10px] tracking-wider uppercase shadow-lg shadow-cyan-500/30 flex items-center gap-1.5 whitespace-nowrap",children:[l.jsx(gf,{className:"w-3 h-3 fill-current"}),l.jsx("span",{children:"Suno Top Hits"})]})]}),l.jsxs("div",{className:"flex-1 text-center md:text-left flex flex-col justify-between",children:[l.jsxs("div",{children:[l.jsxs("div",{className:"flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3",children:[l.jsxs("span",{className:"px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-cyan-400/15 text-cyan-400 border border-cyan-400/30 flex items-center gap-1.5",children:[l.jsx(Ca,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Suno Playlist"})]}),l.jsxs("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:[It.length," Official Tracks"]}),l.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:xe})]}),l.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight",children:jt.name}),l.jsxs("div",{className:"mt-2 flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-xs sm:text-sm font-medium",children:[l.jsx("span",{className:"text-cyan-400 font-bold",children:jt.user_display_name}),l.jsx("span",{className:"opacity-40",children:"•"}),l.jsxs("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[l.jsx("span",{children:"🎵 TikTok: @domInNATEly"}),l.jsx(Re,{className:"w-3 h-3"})]}),l.jsx("span",{className:"opacity-40",children:"•"}),l.jsxs("a",{href:"https://www.youtube.com/@DomInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-red-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[l.jsx("span",{children:"▶️ YouTube: @DomInNATEly"}),l.jsx(Re,{className:"w-3 h-3"})]}),l.jsx("span",{className:"opacity-40",children:"•"}),l.jsxs("a",{href:"https://nate-mina.github.io/Portfolio-CV/",target:"_blank",rel:"noopener noreferrer",className:"text-cyan-300 hover:underline flex items-center gap-1 font-mono text-xs",title:"About Nate Mina - Portfolio & CV",children:[l.jsx("span",{children:"👤 About Me"}),l.jsx(Re,{className:"w-3 h-3"})]})]}),l.jsxs("p",{className:`mt-3 text-sm max-w-2xl leading-relaxed ${r?"text-white/70":"text-neutral-600"}`,children:[jt.description,". Stream the official Suno AI audio collection featuring high-fidelity guitars, dual vocal anthems, hard-hitting trap beats, and psychological lyricism."]})]}),l.jsxs("div",{className:"mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3",children:[l.jsxs("button",{id:"suno-play-all-btn",onClick:pe,className:"px-5 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-400/25 transition-transform active:scale-95",children:[l.jsx(oa,{className:"w-4 h-4 fill-current"}),l.jsx("span",{children:"Play All"})]}),l.jsxs("button",{id:"suno-shuffle-all-btn",onClick:_e,className:`px-4 py-2.5 rounded-full border text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[l.jsx(Vi,{className:"w-4 h-4 text-cyan-400"}),l.jsx("span",{children:"Shuffle"})]}),l.jsxs("a",{id:"suno-open-official-btn",href:jt.url,target:"_blank",rel:"noopener noreferrer",className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[l.jsx("span",{children:"Open on Suno"}),l.jsx(Re,{className:"w-3.5 h-3.5 opacity-70"})]}),p&&l.jsxs("button",{id:"switch-to-youtube-hero-btn",onClick:p,className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-red-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-red-700 hover:bg-neutral-200"}`,children:[l.jsx(po,{className:"w-4 h-4 text-red-500"}),l.jsxs("span",{children:["Switch to YouTube Gallery (",Yt.length,")"]})]}),l.jsx("button",{onClick:()=>qe(null),className:`p-2.5 rounded-full border transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,title:"Share Playlist",children:l.jsx(Rt,{className:"w-4 h-4"})})]})]})]})]}),l.jsx(kf,{isDarkMode:r}),l.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6",children:[l.jsxs("div",{className:"relative flex-1 max-w-md",children:[l.jsx(vf,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50"}),l.jsx("input",{id:"suno-search-input",type:"text",placeholder:"Search Suno tracks, lyrics, styles...",value:C,onChange:W=>I(W.target.value),className:`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-colors ${r?"bg-neutral-900 border-white/10 text-white placeholder-white/40 focus:border-cyan-400/60":"bg-white border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-cyan-500"}`})]}),l.jsxs("div",{className:"flex items-center justify-between sm:justify-end gap-3",children:[l.jsxs("select",{id:"suno-sort-select",value:B,onChange:W=>V(W.target.value),className:`px-3 py-2 rounded-xl text-xs font-semibold border focus:outline-none cursor-pointer ${r?"bg-neutral-900 border-white/10 text-white":"bg-white border-neutral-300 text-neutral-800"}`,children:[l.jsxs("option",{value:"index",children:["Tracklist Order (#1 - #",It.length,")"]}),l.jsx("option",{value:"title",children:"Title (A to Z)"}),l.jsx("option",{value:"duration-desc",children:"Duration (Longest first)"}),l.jsx("option",{value:"duration-asc",children:"Duration (Shortest first)"})]}),l.jsxs("div",{className:`flex items-center p-1 rounded-xl border ${r?"border-white/10 bg-white/5":"border-neutral-300 bg-neutral-100"}`,children:[l.jsxs("button",{id:"suno-view-grid",onClick:()=>oe("grid"),className:`p-1.5 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${$==="grid"?"bg-cyan-500 text-black shadow-sm":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"Grid View",children:[l.jsx(bf,{className:"w-3.5 h-3.5"}),l.jsx("span",{className:"hidden sm:inline",children:"Grid"})]}),l.jsxs("button",{id:"suno-view-list",onClick:()=>oe("list"),className:`p-1.5 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${$==="list"?"bg-cyan-500 text-black shadow-sm":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"List View",children:[l.jsx(wf,{className:"w-3.5 h-3.5"}),l.jsx("span",{className:"hidden sm:inline",children:"List"})]})]})]})]}),l.jsxs("div",{className:"flex items-center gap-2 overflow-x-auto pb-3 mb-6 custom-scrollbar",children:[P.map(W=>l.jsx("button",{id:`suno-filter-tag-${W.id}`,onClick:()=>q(W.id),className:`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${v===W.id?"bg-cyan-500 text-black border-cyan-400 font-bold shadow-md shadow-cyan-500/20":r?"bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white":"bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100"}`,children:W.label},W.id)),l.jsxs("span",{className:"text-[11px] font-mono opacity-50 ml-auto whitespace-nowrap",children:["Showing ",Z.length," of ",It.length," tracks"]})]}),Z.length>0?$==="grid"?l.jsx("div",{id:"suno-tracks-grid",className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",children:Z.map(W=>l.jsx(Xg,{track:W,isPlaying:k,isCurrentTrack:(w==null?void 0:w.id)===W.id,onPlay:X=>d(X),onOpenLyrics:X=>De(X),onOpenEmbed:Qe,onOpenShare:X=>qe(X),isDarkMode:r},`${W.id}-${W.index}`))}):l.jsxs("div",{id:"suno-tracks-list",className:"flex flex-col gap-2.5",children:[l.jsxs("div",{className:`grid grid-cols-12 text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 ${r?"text-white/40":"text-neutral-500"}`,children:[l.jsx("div",{className:"col-span-1 text-center",children:"#"}),l.jsx("div",{className:"col-span-8 sm:col-span-9",children:"Track Name"}),l.jsx("div",{className:"col-span-3 sm:col-span-2 text-right",children:"Duration"})]}),Z.map(W=>{const X=(w==null?void 0:w.id)===W.id;return l.jsxs("div",{id:`suno-list-item-${W.id}`,onClick:()=>d(W),className:`group p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${X?r?"bg-cyan-950/40 border-cyan-500/40 text-cyan-300":"bg-cyan-50 border-cyan-300 text-cyan-900":r?"bg-neutral-900/50 border-white/5 hover:border-white/15 hover:bg-neutral-900":"bg-white border-neutral-200 hover:border-neutral-300 shadow-sm"}`,children:[l.jsxs("div",{className:"grid grid-cols-12 items-center flex-1 min-w-0",children:[l.jsx("div",{className:"col-span-1 flex items-center justify-center font-mono text-xs opacity-60",children:X&&k?l.jsx("div",{className:"w-3 h-3 rounded-full bg-cyan-400 animate-ping"}):l.jsx("span",{children:W.index})}),l.jsxs("div",{className:"col-span-8 sm:col-span-9 flex items-center gap-3 min-w-0 pr-3",children:[l.jsxs("div",{className:"relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-900",children:[l.jsx("img",{src:W.image,alt:W.title,className:"w-full h-full object-cover"}),l.jsx("div",{className:"absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity",children:l.jsx(oa,{className:"w-3.5 h-3.5 fill-white text-white"})})]}),l.jsx("div",{className:"min-w-0",children:l.jsx("h4",{className:`font-bold text-xs sm:text-sm truncate transition-colors ${X?"text-cyan-400":"group-hover:text-cyan-400"}`,children:W.title})})]}),l.jsx("div",{className:"col-span-3 sm:col-span-2 text-right font-mono text-xs opacity-75",children:W.durationFormatted})]}),l.jsxs("div",{className:"flex items-center gap-1.5 ml-2",children:[l.jsx("button",{onClick:ee=>{ee.stopPropagation(),De(W)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Lyrics",children:l.jsx(ln,{className:"w-3.5 h-3.5"})}),l.jsx("button",{onClick:ee=>{ee.stopPropagation(),Qe(W)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Watch Video",children:l.jsx(_i,{className:"w-3.5 h-3.5"})}),l.jsx("button",{onClick:ee=>{ee.stopPropagation(),qe(W)},className:"p-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition-colors",title:"Share",children:l.jsx(Rt,{className:"w-3.5 h-3.5"})})]})]},`${W.id}-${W.index}`)})]}):l.jsxs("div",{className:"py-20 text-center rounded-2xl border border-dashed border-white/15 my-6",children:[l.jsx(nu,{className:"w-10 h-10 mx-auto text-cyan-400/50 mb-3"}),l.jsxs("p",{className:"font-bold text-base",children:['No tracks found matching "',C,'"']}),l.jsx("p",{className:"text-xs opacity-60 mt-1",children:'Try clearing your search query or selecting "All Tracks"'}),l.jsx("button",{onClick:()=>{I(""),q("all")},className:"mt-4 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold",children:"Reset Filters"})]}),l.jsx(Qg,{track:ne,onClose:()=>De(null),isDarkMode:r,onPlayTrack:W=>d(W),isPlaying:k,isCurrentTrack:(w==null?void 0:w.id)===(ne==null?void 0:ne.id)}),l.jsx(Zg,{track:Fe,onClose:()=>He(null),isDarkMode:r}),l.jsx($g,{track:re,isOpen:!!(re||re===null&&!1),onClose:()=>qe(null),isDarkMode:r})]})},Pg=({track:r,isPlaying:w,onPlay:k,onPause:d,onEnded:z,isDarkMode:U,volume:p=80,isMuted:C=!1,size:I="sm",onTimeUpdate:v,seekTarget:q,onSeekHandled:B})=>{const V=!!("isSuno"in r?r.isSuno:r.audioUrl||r.videoUrl),[$,oe]=N.useState("embed"),[ne,De]=N.useState(!1),[Fe,He]=N.useState(null),re=N.useRef(null),qe=N.useRef(null),P=N.useRef(null),xe=N.useRef(!1),Z=N.useRef(null),pe=N.useRef(!1),_e=N.useRef(null);N.useEffect(()=>{He(null)},[r.id]);const Qe=N.useRef(w);Qe.current=w;const W=N.useRef(r.id);W.current=r.id;const X=N.useRef(r);X.current=r;const ee=N.useRef(p);ee.current=p;const ze=N.useRef(C);ze.current=C;const Ke=N.useRef(k);Ke.current=k;const j=N.useRef(d);j.current=d;const D=N.useRef(z);D.current=z;const L=N.useRef(v);L.current=v;const be=(K,me)=>{if(!P.current||!xe.current){pe.current=me,Z.current=K;return}try{if(_e.current!==K){_e.current=K,me?typeof P.current.loadVideoById=="function"&&P.current.loadVideoById(K):typeof P.current.cueVideoById=="function"&&P.current.cueVideoById(K);return}const ke=typeof P.current.getPlayerState=="function"?P.current.getPlayerState():-1;me?ke!==1&&typeof P.current.playVideo=="function"&&P.current.playVideo():ke===1&&typeof P.current.pauseVideo=="function"&&P.current.pauseVideo()}catch(Y){console.warn("Error syncing YouTube playback:",Y)}};N.useEffect(()=>{if(V)return;let K=0,me=null;const Y=()=>{if(!window.YT||!window.YT.Player){K++<60&&(me=setTimeout(Y,100));return}const ke=qe.current;if(!ke)return;ke.innerHTML="";const dt=document.createElement("div");dt.id="yt-showcase-player-slot",dt.style.width="100%",dt.style.height="100%",ke.appendChild(dt);const Le=typeof window<"u"&&window.location.origin&&window.location.origin!=="null"?window.location.origin:void 0;try{P.current=new window.YT.Player(dt,{height:"100%",width:"100%",videoId:r.id,playerVars:{autoplay:Qe.current?1:0,controls:1,rel:0,modestbranding:1,playsinline:1,enablejsapi:1,...Le?{origin:Le}:{}},events:{onReady:Se=>{xe.current=!0;try{ze.current?Se.target.mute():(Se.target.unMute(),Se.target.setVolume(ee.current));const ce=Z.current||W.current,rt=W.current;Z.current=null,_e.current=ce,Qe.current||pe.current?(pe.current=!1,ce!==rt&&typeof Se.target.loadVideoById=="function"?Se.target.loadVideoById(ce):typeof Se.target.playVideo=="function"&&Se.target.playVideo()):ce!==rt&&typeof Se.target.cueVideoById=="function"&&Se.target.cueVideoById(ce)}catch(ce){console.warn("onReady setup notice:",ce)}},onStateChange:Se=>{var ce,rt,Ht;if(Se.data===1){if(Ke.current(X.current),typeof((ce=Se.target)==null?void 0:ce.getDuration)=="function"){const bt=Se.target.getDuration(),T=Se.target.getCurrentTime?Se.target.getCurrentTime():0;bt&&bt>0&&((rt=L.current)==null||rt.call(L,T,bt))}}else Se.data===2?j.current():Se.data===0&&((Ht=D.current)==null||Ht.call(D))},onError:Se=>{console.warn("YouTube player showcase event notice:",Se)}}})}catch(Se){console.warn("Error setting up YouTube showcase player:",Se)}};if(window.YT&&window.YT.Player)Y();else{const ke=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{ke&&ke(),Y()},Y()}return()=>{if(me&&clearTimeout(me),P.current&&typeof P.current.destroy=="function")try{P.current.destroy()}catch{}P.current=null,xe.current=!1,_e.current=null}},[V]),N.useEffect(()=>{V||be(r.id,w)},[r.id,w,V]),N.useEffect(()=>{if(!V&&P.current&&xe.current)try{C&&typeof P.current.mute=="function"?P.current.mute():!C&&typeof P.current.unMute=="function"&&(P.current.unMute(),typeof P.current.setVolume=="function"&&P.current.setVolume(p))}catch{}},[p,C,V]),N.useEffect(()=>{if(V)return;let K=null;return w&&(K=setInterval(()=>{var me;if(P.current&&xe.current&&typeof P.current.getCurrentTime=="function")try{const Y=P.current.getCurrentTime(),ke=typeof P.current.getDuration=="function"?P.current.getDuration():0;Y!==void 0&&!isNaN(Y)&&((me=L.current)==null||me.call(L,Y,ke||0))}catch{}},250)),()=>{K&&clearInterval(K)}},[V,w]),N.useEffect(()=>{V&&$==="video"&&re.current&&(w?re.current.play().catch(K=>{console.warn("Suno video autoplay notice:",K)}):re.current.pause())},[w,V,$,r.id]),N.useEffect(()=>{V&&$==="video"&&re.current&&(re.current.volume=C?0:p/100,re.current.muted=C)},[p,C,V,$,r.id]),N.useEffect(()=>{if(q!=null){if(V)$==="video"&&re.current&&(re.current.currentTime=q),B==null||B();else if(P.current&&xe.current&&typeof P.current.seekTo=="function")try{P.current.seekTo(q,!0),B==null||B()}catch{}}},[q,V,$,B]);const de="thumbnail"in r?r.thumbnail:r.image,h="videoUrl"in r&&r.videoUrl?r.videoUrl:`https://cdn1.suno.ai/${r.id}.mp4`,S="sunoUrl"in r&&r.sunoUrl?r.sunoUrl:`https://suno.com/song/${r.id}`,O="embedUrl"in r&&r.embedUrl?r.embedUrl:`https://suno.com/embed/${r.id}`,H=`${O}${w?(O.includes("?")?"&":"?")+"autoplay=1":""}`,te=async()=>{if(ne)return;De(!0),He(null);const K=await ru({id:r.id,title:r.title,videoUrl:h,sunoUrl:S});De(!1),K.status!=="downloaded"&&He(K.sunoUrl)},le=I==="sm"?"max-w-[270px]":I==="md"?"max-w-[320px]":"max-w-[370px]";return l.jsx("div",{className:`relative w-full ${V?`aspect-[9/16] ${le} mx-auto`:"aspect-video"} rounded-2xl overflow-hidden border border-white/20 bg-black shadow-2xl group transition-all duration-300 flex flex-col`,children:V?l.jsxs("div",{className:"relative w-full h-full bg-neutral-950 flex flex-col",children:[l.jsxs("div",{className:"px-2.5 py-2 bg-black/90 border-b border-white/10 flex items-center justify-between gap-1.5 z-20 shrink-0",children:[l.jsxs("div",{className:"flex items-center p-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold",children:[l.jsxs("button",{type:"button",onClick:()=>oe("embed"),className:`px-2 py-1 rounded-md flex items-center gap-1 transition-all ${$==="embed"?"bg-cyan-500 text-black shadow-sm":"text-white/70 hover:text-white"}`,title:"Play Suno Audio Embed",children:[l.jsx(Di,{className:"w-3 h-3"}),l.jsx("span",{children:"Embed"})]}),l.jsxs("button",{type:"button",onClick:()=>oe("video"),className:`px-2 py-1 rounded-md flex items-center gap-1 transition-all ${$==="video"?"bg-cyan-500 text-black shadow-sm":"text-white/70 hover:text-white"}`,title:"Use 9:16 Video Player",children:[l.jsx(su,{className:"w-3 h-3"}),l.jsx("span",{children:"9:16 Video"})]})]}),l.jsxs("button",{type:"button",onClick:te,disabled:ne,className:"px-2 py-1 rounded-lg bg-white/10 hover:bg-cyan-500 hover:text-black text-cyan-300 border border-white/15 text-[10px] font-bold flex items-center gap-1 transition-all disabled:opacity-60",title:"Download MP4 Video",children:[ne?l.jsx(Ui,{className:"w-3 h-3 animate-spin"}):l.jsx(zi,{className:"w-3 h-3"}),l.jsx("span",{children:"MP4"})]})]}),l.jsxs("div",{className:"relative flex-1 w-full bg-black overflow-hidden",children:[$==="embed"?l.jsx("iframe",{src:encodeURI(H),title:`Suno Player - ${r.title}`,className:"w-full h-full border-0 bg-neutral-950",allow:"autoplay; encrypted-media; clipboard-write; fullscreen",allowFullScreen:!0},`suno-embed-${r.id}-${w?"play":"idle"}`):l.jsxs(l.Fragment,{children:[l.jsx("video",{ref:re,src:encodeURI(h),poster:de,controls:!0,playsInline:!0,preload:"auto",className:"w-full h-full object-cover bg-black",onTimeUpdate:K=>{var ke;const me=K.currentTarget.currentTime,Y=K.currentTarget.duration;isNaN(me)||(ke=L.current)==null||ke.call(L,me,isNaN(Y)?0:Y)},onLoadedMetadata:K=>{var Y;const me=K.currentTarget.duration;me&&!isNaN(me)&&((Y=L.current)==null||Y.call(L,0,me))},onPlay:()=>{w||k(r)},onPause:()=>{w&&d()},onEnded:()=>{z&&z()},onError:K=>{console.warn("Suno video playback error:",K)}},`suno-video-${r.id}`),l.jsxs("div",{className:"absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 font-bold pointer-events-none flex items-center gap-1 z-10",children:[l.jsx(Ca,{className:"w-3 h-3 text-cyan-400"}),l.jsx("span",{children:"Suno 9:16 Player"})]})]}),Fe&&l.jsxs("div",{className:"absolute inset-x-2 bottom-2 p-2.5 rounded-xl bg-black/95 border border-cyan-500/40 text-[11px] text-white shadow-xl z-30 flex flex-col gap-1.5",children:[l.jsx("p",{className:"text-white/80 leading-snug",children:"Suno protects direct MP4 CDN downloads unless signed in on Suno."}),l.jsxs("div",{className:"flex items-center justify-between gap-2",children:[l.jsxs("a",{href:Fe,target:"_blank",rel:"noopener noreferrer",className:"px-2.5 py-1 rounded-md bg-cyan-500 text-black font-bold inline-flex items-center gap-1 hover:bg-cyan-400",children:[l.jsx("span",{children:"Download on Suno"}),l.jsx(Re,{className:"w-3 h-3"})]}),l.jsx("button",{type:"button",onClick:()=>He(null),className:"text-white/50 hover:text-white text-[10px] px-1.5 py-0.5",children:"Dismiss"})]})]})]})]}):l.jsxs("div",{className:"relative w-full h-full bg-black",children:[l.jsx("div",{ref:qe,className:"w-full h-full absolute inset-0 bg-black"}),l.jsxs("div",{className:"absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 font-bold pointer-events-none flex items-center gap-1 z-10",children:[l.jsx(_i,{className:"w-3 h-3 text-cyan-400"}),l.jsx("span",{children:"HD Music Video"})]})]})})},ep=({isDarkMode:r})=>l.jsx("footer",{id:"site-social-footer",className:`mt-16 pt-10 pb-8 border-t transition-colors ${r?"border-white/10 bg-black/40":"border-neutral-200 bg-neutral-100/60"}`,children:l.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[l.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-6",children:[l.jsxs("div",{className:"text-center md:text-left",children:[l.jsxs("div",{className:"flex items-center justify-center md:justify-start gap-2 mb-1.5",children:[l.jsx("span",{className:"font-black text-lg tracking-wider",children:"DomInNATEly"}),l.jsx("span",{className:"text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full font-bold bg-cyan-400/10 text-cyan-400 border border-cyan-400/20",children:"Official Artist Hub"})]}),l.jsx("p",{className:`text-xs max-w-md ${r?"text-white/60":"text-neutral-600"}`,children:"Please like and subscribe to my YouTube and TikTok channels to support the music and stay updated on every new release!"})]}),l.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2.5",children:[l.jsxs("a",{id:"footer-youtube-link",href:"https://www.youtube.com/@DomInNATEly?sub_confirmation=1",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-transform active:scale-95 shadow-md shadow-red-600/20",children:[l.jsx(Oi,{className:"w-3.5 h-3.5 fill-current"}),l.jsx("span",{children:"YouTube Channel"}),l.jsx(Re,{className:"w-3 h-3 opacity-70"})]}),xf.map(w=>l.jsxs("a",{id:`footer-social-${w.id}`,href:w.url,target:"_blank",rel:"noopener noreferrer",className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-200 hover:text-cyan-600"}`,title:w.label,children:[l.jsx("span",{children:w.icon}),l.jsx("span",{children:w.name}),l.jsx(Re,{className:"w-2.5 h-2.5 opacity-50"})]},w.id))]})]}),l.jsxs("div",{className:`mt-8 pt-4 border-t flex flex-col sm:flex-row items-center justify-between text-[11px] gap-2 ${r?"border-white/5 text-white/40":"border-neutral-200 text-neutral-500"}`,children:[l.jsxs("div",{children:["© ",new Date().getFullYear()," DomInNATEly. Built for fans, listeners, and creators."]}),l.jsxs("div",{className:"flex items-center gap-1",children:[l.jsx("span",{children:"Made with passion for high-energy alt-rock & storytelling"}),l.jsx(pf,{className:"w-3 h-3 text-red-500 fill-red-500 inline"})]})]})]})});function tp(){const[r,w]=N.useState(()=>{var T;if(typeof window<"u")try{const Q=(T=window.localStorage)==null?void 0:T.getItem("dominnately_theme");if(Q)return Q==="dark"}catch{return!0}return!0}),[k,d]=N.useState("youtube"),[z,U]=N.useState(()=>typeof window<"u"?window.innerWidth>=1280:!1);N.useEffect(()=>{const T=()=>{U(window.innerWidth>=1280)};return window.addEventListener("resize",T),()=>window.removeEventListener("resize",T)},[]);const[p,C]=N.useState(Yt[0]||null),[I,v]=N.useState(!1),[q,B]=N.useState("video"),[V,$]=N.useState(()=>{try{const T=localStorage.getItem("dominately_stage_size");if(T==="sm"||T==="md"||T==="lg")return T}catch{}return"sm"}),oe=T=>{$(T);try{localStorage.setItem("dominately_stage_size",T)}catch{}},[ne,De]=N.useState(It[0]||null),[Fe,He]=N.useState(!1),[re,qe]=N.useState(""),[P,xe]=N.useState("playlist"),[Z,pe]=N.useState("all"),[_e,Qe]=N.useState("grid"),[W,X]=N.useState(null),[ee,ze]=N.useState(null),[Ke,j]=N.useState(null);N.useEffect(()=>{var T;try{(T=window.localStorage)==null||T.setItem("dominnately_theme",r?"dark":"light")}catch{}r?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[r]);const D=N.useMemo(()=>It.map(df),[]),L=N.useMemo(()=>p!=null&&p.isSuno&&It.find(T=>T.id===p.id)||ne,[p,ne]),[be,de]=N.useState(0),[h,S]=N.useState(0),[O,H]=N.useState(null),[te,le]=N.useState(80),[K,me]=N.useState(!1),Y=(T,Q)=>{de(T),Q>0&&S(Q)},ke=T=>{de(T),H(T)},dt=(T,Q)=>{le(T),me(Q)},Le=T=>{(p==null?void 0:p.id)===T.id?v(!I):(C(T),v(!0),de(0),S(T.durationSeconds||0))},Se=T=>{De(T);const Q=df(T);(p==null?void 0:p.id)===Q.id?(v(!I),He(!I)):(C(Q),v(!0),He(!0),de(0),S(Q.durationSeconds||0))},ce=N.useMemo(()=>{let T=[...Yt];if(re.trim()!==""){const Q=re.toLowerCase().trim();T=T.filter(je=>je.title.toLowerCase().includes(Q)||je.artist.toLowerCase().includes(Q)||je.featuredLyrics&&je.featuredLyrics.toLowerCase().includes(Q)||je.tags.some(qt=>qt.toLowerCase().includes(Q))||je.description&&je.description.toLowerCase().includes(Q))}return Z!=="all"&&(T=T.filter(Q=>Q.category===Z)),T.sort((Q,je)=>{switch(P){case"playlist":return Q.index-je.index;case"newest":return je.index-Q.index;case"duration-desc":return je.durationSeconds-Q.durationSeconds;case"duration-asc":return Q.durationSeconds-je.durationSeconds;case"title-asc":return Q.title.localeCompare(je.title);case"title-desc":return je.title.localeCompare(Q.title);default:return Q.index-je.index}}),T},[re,Z,P]),rt=N.useMemo(()=>k==="suno"||p!=null&&p.isSuno?D:ce.length>0?ce:Yt,[k,p==null?void 0:p.isSuno,D,ce]),Ht=()=>{ce.length>0&&(C(ce[0]),v(!0))},bt=()=>{if(ce.length>0){const T=Math.floor(Math.random()*ce.length);C(ce[T]),v(!0)}};return l.jsxs("div",{className:`min-h-screen font-outfit transition-colors duration-200 flex flex-col ${r?"bg-[#050505] text-white":"bg-neutral-50 text-neutral-900"}`,children:[l.jsx(Hg,{isDarkMode:r,onToggleDarkMode:()=>w(!r),trackCount:k==="suno"?It.length:Yt.length,onQuickShareAll:()=>X(p||Yt[0])}),l.jsxs("main",{className:"flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-36",children:[l.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 mb-6",children:[l.jsxs("button",{id:"tab-youtube-gallery",onClick:()=>{d("youtube")},className:`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border shadow-sm ${k==="youtube"?"bg-cyan-500 text-black border-cyan-400 shadow-cyan-500/25 ring-2 ring-cyan-400/40":r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[l.jsx(po,{className:"w-4 h-4"}),l.jsxs("span",{children:["YouTube Audio Gallery (",Yt.length," Tracks)"]})]}),l.jsxs("button",{id:"tab-suno-playlist",onClick:()=>{d("suno")},className:`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border shadow-sm ${k==="suno"?"bg-cyan-500 text-black border-cyan-400 shadow-cyan-500/25 ring-2 ring-cyan-400/40":r?"bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-cyan-400":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[l.jsx(Ca,{className:"w-4 h-4 text-cyan-400"}),l.jsxs("span",{children:["Suno AI Playlist (",It.length," Tracks)"]})]})]}),l.jsxs("div",{className:"xl:grid xl:grid-cols-12 xl:gap-8 items-start",children:[l.jsx("div",{className:V==="sm"?"xl:col-span-8 2xl:col-span-9 transition-all duration-300":V==="md"?"xl:col-span-7 2xl:col-span-8 transition-all duration-300":"xl:col-span-6 transition-all duration-300",children:k==="suno"?l.jsx(Jg,{isDarkMode:r,currentTrack:L,isPlaying:I&&!!(p!=null&&p.isSuno),onPlayTrack:Se,onTogglePlayPause:()=>{v(!I),He(!I)},onTrackChange:Se,onSwitchToYouTube:()=>d("youtube")}):l.jsxs(l.Fragment,{children:[l.jsxs("section",{id:"youtube-hero-banner",className:`relative overflow-hidden rounded-3xl border mb-8 p-6 sm:p-8 md:p-10 transition-colors ${r?"bg-gradient-to-br from-neutral-900/90 via-black to-neutral-950 border-white/10 shadow-2xl":"bg-gradient-to-br from-red-50/70 via-white to-neutral-100 border-neutral-200 shadow-lg"}`,children:[l.jsx("div",{className:"absolute -top-24 -right-24 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none"}),l.jsx("div",{className:"absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"}),l.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8",children:[l.jsxs("div",{className:"relative flex-shrink-0 group",children:[l.jsx("div",{className:"w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-neutral-900",children:l.jsx("img",{src:Ba.cover,alt:Ba.name,className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"})}),l.jsxs("div",{className:"absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-red-600 text-white font-mono font-bold text-[10px] tracking-wider uppercase shadow-lg shadow-red-600/30 flex items-center gap-1.5 whitespace-nowrap",children:[l.jsx(gf,{className:"w-3 h-3 fill-current"}),l.jsx("span",{children:"YouTube Top Hits"})]})]}),l.jsxs("div",{className:"flex-1 text-center md:text-left flex flex-col justify-between",children:[l.jsxs("div",{children:[l.jsxs("div",{className:"flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3",children:[l.jsxs("span",{className:"px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-red-500/15 text-red-400 border border-red-500/30 flex items-center gap-1.5",children:[l.jsx(po,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Official YouTube Playlist"})]}),l.jsxs("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:[Yt.length," Recorded Tracks"]}),l.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-mono border ${r?"bg-white/5 border-white/10 text-white/70":"bg-neutral-100 border-neutral-300 text-neutral-700"}`,children:Ba.totalDurationFormatted})]}),l.jsx("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight",children:Ba.name}),l.jsxs("div",{className:"mt-2 flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-xs sm:text-sm font-medium",children:[l.jsx("span",{className:"text-cyan-400 font-bold",children:Ba.channel}),l.jsx("span",{className:"opacity-40",children:"•"}),l.jsxs("a",{href:Ba.channelUrl,target:"_blank",rel:"noopener noreferrer",className:"text-red-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[l.jsx("span",{children:"▶️ YouTube: @DomInNATEly"}),l.jsx(Re,{className:"w-3 h-3"})]}),l.jsx("span",{className:"opacity-40",children:"•"}),l.jsxs("a",{href:"https://tiktok.com/@domInNATEly",target:"_blank",rel:"noopener noreferrer",className:"text-pink-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[l.jsx("span",{children:"🎵 TikTok: @domInNATEly"}),l.jsx(Re,{className:"w-3 h-3"})]}),l.jsx("span",{className:"opacity-40",children:"•"}),l.jsxs("a",{href:"https://nate-mina.github.io/Portfolio-CV/",target:"_blank",rel:"noopener noreferrer",className:"text-cyan-300 hover:underline flex items-center gap-1 font-mono text-xs",title:"About Nate Mina - Portfolio & CV",children:[l.jsx("span",{children:"👤 About Me"}),l.jsx(Re,{className:"w-3 h-3"})]}),l.jsx("span",{className:"opacity-40",children:"•"}),l.jsxs("a",{href:Ba.playlistUrl,target:"_blank",rel:"noopener noreferrer",className:"text-cyan-400 hover:underline flex items-center gap-1 font-mono text-xs",children:[l.jsx("span",{children:"Open Playlist on YouTube"}),l.jsx(Re,{className:"w-3 h-3"})]})]}),l.jsxs("p",{className:`mt-3 text-sm max-w-2xl leading-relaxed ${r?"text-white/70":"text-neutral-600"}`,children:[Ba.description," Full-length studio recordings, explosive remixes, and introspective anthems."]})]}),l.jsxs("div",{className:"mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3",children:[l.jsxs("button",{id:"youtube-hero-play-all-btn",onClick:Ht,className:"px-5 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-400/25 transition-transform active:scale-95",children:[l.jsx(oa,{className:"w-4 h-4 fill-current"}),l.jsxs("span",{children:["Play All (",Yt.length,")"]})]}),l.jsxs("button",{id:"youtube-hero-shuffle-btn",onClick:bt,className:`px-4 py-2.5 rounded-full border text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[l.jsx(Vi,{className:"w-4 h-4 text-cyan-400"}),l.jsx("span",{children:"Shuffle"})]}),l.jsxs("a",{id:"youtube-open-official-btn",href:Ba.playlistUrl,target:"_blank",rel:"noopener noreferrer",className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-white/80 hover:text-red-400 hover:border-red-400/40 hover:bg-white/10":"bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100"}`,children:[l.jsx(po,{className:"w-4 h-4 text-red-500"}),l.jsx("span",{children:"Open YouTube Playlist"}),l.jsx(Re,{className:"w-3.5 h-3.5 opacity-60"})]}),l.jsxs("button",{id:"switch-to-suno-hero-btn",onClick:()=>d("suno"),className:`px-4 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 transition-all ${r?"bg-white/5 border-white/10 text-cyan-400 hover:bg-white/10":"bg-neutral-100 border-neutral-300 text-cyan-700 hover:bg-neutral-200"}`,children:[l.jsx(Ca,{className:"w-4 h-4"}),l.jsxs("span",{children:["Switch to Suno Playlist (",It.length,")"]})]})]})]})]})]}),l.jsx(kf,{isDarkMode:r}),l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-5",children:[l.jsxs("div",{className:"flex items-center gap-2.5",children:[l.jsxs("button",{id:"play-all-tracks-btn",onClick:Ht,className:"px-4 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 transition-all active:scale-95",children:[l.jsx(oa,{className:"w-3.5 h-3.5 fill-current"}),l.jsx("span",{children:"Play All"})]}),l.jsxs("button",{id:"shuffle-all-tracks-btn",onClick:bt,className:`px-3.5 py-2 rounded-full border text-xs sm:text-sm font-bold flex items-center gap-2 transition-all active:scale-95 ${r?"bg-white/5 border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40":"bg-white border-neutral-300 text-neutral-800 hover:bg-neutral-100"}`,children:[l.jsx(Vi,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{children:"Shuffle"})]})]}),l.jsxs("div",{className:`flex items-center gap-1.5 p-1 rounded-full border ${r?"border-white/10 bg-white/5":"border-neutral-300 bg-neutral-100"}`,children:[l.jsxs("button",{id:"view-mode-grid",onClick:()=>Qe("grid"),className:`p-1.5 px-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${_e==="grid"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"Grid View","aria-label":"Grid View",children:[l.jsx(bf,{className:"w-3.5 h-3.5"}),l.jsx("span",{className:"hidden sm:inline",children:"Grid"})]}),l.jsxs("button",{id:"view-mode-list",onClick:()=>Qe("list"),className:`p-1.5 px-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${_e==="list"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/20":r?"text-white/60 hover:text-white":"text-neutral-600 hover:text-black"}`,title:"List View","aria-label":"List View",children:[l.jsx(wf,{className:"w-3.5 h-3.5"}),l.jsx("span",{className:"hidden sm:inline",children:"List"})]})]})]}),l.jsx(Lg,{searchQuery:re,onSearchChange:qe,sortField:P,onSortChange:xe,selectedCategory:Z,onCategoryChange:pe,totalResults:ce.length,totalTracks:Yt.length,isDarkMode:r}),ce.length>0?_e==="grid"?l.jsx("div",{id:"tracks-grid-container",className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",children:ce.map(T=>l.jsx(qg,{track:T,isPlaying:I,isCurrentTrack:(p==null?void 0:p.id)===T.id,onPlay:Le,onOpenShare:Q=>X(Q),onOpenDetails:Q=>ze(Q),onOpenLyrics:Q=>j(Q),isDarkMode:r},`${T.id}-${T.index}`))}):l.jsxs("div",{id:"tracks-list-container",className:"flex flex-col gap-2.5",children:[l.jsxs("div",{className:`grid grid-cols-12 text-[10px] uppercase tracking-[0.2em] font-bold px-4 py-2 ${r?"text-white/40":"text-neutral-500"}`,children:[l.jsx("div",{className:"col-span-7 sm:col-span-6",children:"Track Info"}),l.jsx("div",{className:"hidden sm:block sm:col-span-3",children:"Category"}),l.jsx("div",{className:"col-span-3 sm:col-span-2",children:"Duration"}),l.jsx("div",{className:"col-span-2 sm:col-span-1 text-right",children:"Share"})]}),ce.map(T=>{const Q=(p==null?void 0:p.id)===T.id;return l.jsx("div",{id:`track-list-item-${T.id}`,onClick:()=>Le(T),className:`group p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${Q?r?"bg-white/10 border-cyan-400/80 shadow-lg shadow-cyan-950/30 ring-1 ring-cyan-400/30":"bg-cyan-50/50 border-cyan-400 text-cyan-900 shadow-xs":r?"bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15 text-white":"bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-900 shadow-xs"}`,children:l.jsxs("div",{className:"grid grid-cols-12 w-full items-center gap-2",children:[l.jsxs("div",{className:"col-span-7 sm:col-span-6 flex items-center gap-3 min-w-0",children:[l.jsx("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-purple-700 flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-xs",children:T.index.toString().padStart(2,"0")}),l.jsx("img",{src:T.thumbnail,alt:T.title,className:"w-12 h-8 rounded-lg object-cover border border-white/10 shrink-0 hidden sm:block",referrerPolicy:"no-referrer"}),l.jsxs("div",{className:"min-w-0",children:[l.jsx("h4",{className:`font-bold text-xs sm:text-sm truncate transition-colors ${Q?"text-cyan-400":"group-hover:text-cyan-400"}`,children:T.title}),l.jsx("p",{className:`text-[11px] truncate ${r?"text-white/50":"text-neutral-500"}`,children:T.artist})]})]}),l.jsx("div",{className:"hidden sm:block sm:col-span-3",children:l.jsx("span",{className:`text-[10px] uppercase font-mono px-2 py-0.5 rounded-full border ${r?"bg-white/5 border-white/10 text-white/60":"bg-neutral-100 border-neutral-300 text-neutral-600"}`,children:T.category})}),l.jsx("div",{className:"col-span-3 sm:col-span-2",children:l.jsx("span",{className:"text-xs font-mono text-cyan-400 font-bold",children:T.duration})}),l.jsxs("div",{className:"col-span-2 sm:col-span-1 flex items-center justify-end gap-1",children:[l.jsx("button",{id:`list-lyrics-btn-${T.id}`,onClick:je=>{je.stopPropagation(),j(T)},className:`p-1.5 rounded-md transition-colors ${r?"text-white/50 hover:text-cyan-400 hover:bg-white/10":"text-neutral-500 hover:text-black hover:bg-neutral-200"}`,title:"View Full Lyrics","aria-label":`View lyrics for ${T.title}`,children:l.jsx(ln,{className:"w-3.5 h-3.5"})}),l.jsx("button",{id:`list-share-btn-${T.id}`,onClick:je=>{je.stopPropagation(),X(T)},className:`p-1.5 rounded-md transition-colors ${r?"text-white/50 hover:text-cyan-400 hover:bg-white/10":"text-neutral-500 hover:text-black hover:bg-neutral-200"}`,title:"Share Track","aria-label":`Share ${T.title}`,children:l.jsx(Rt,{className:"w-3.5 h-3.5"})})]})]})},`${T.id}-${T.index}`)})]}):l.jsxs("div",{id:"empty-tracks-state",className:`rounded-2xl border p-12 text-center my-6 backdrop-blur-md ${r?"bg-white/5 border-white/10":"bg-white border-neutral-200"}`,children:[l.jsx(nu,{className:"w-10 h-10 mx-auto mb-3 text-cyan-400 opacity-80"}),l.jsx("h3",{className:"text-base font-bold",children:"No tracks matched your search"}),l.jsx("p",{className:`text-xs mt-1 max-w-sm mx-auto ${r?"text-white/50":"text-neutral-600"}`,children:'Try clearing your search query or selecting "All Tracks" to view the complete catalog.'}),l.jsx("button",{onClick:()=>{qe(""),pe("all"),xe("playlist")},className:"mt-4 px-4 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold uppercase tracking-wider transition-all",children:"Reset Filters"})]})]})}),(()=>{const T=p||(k==="suno"?D[0]:Yt[0]);return!T||!z?null:l.jsx("aside",{className:`hidden xl:block ${V==="sm"?"xl:col-span-4 2xl:col-span-3":V==="md"?"xl:col-span-5 2xl:col-span-4":"xl:col-span-6"} sticky top-24 transition-all duration-300 flex justify-end`,children:l.jsxs("div",{id:"immersive-now-playing-stage",className:`w-full rounded-3xl border ${V==="sm"?"p-3.5 sm:p-4 max-w-[320px]":V==="md"?"p-4 sm:p-5 max-w-[400px]":"p-5 sm:p-6 max-w-[490px]"} ml-auto flex flex-col items-center justify-center backdrop-blur-xl transition-all shadow-2xl relative overflow-hidden ${r?"bg-black/60 border-white/10 text-white":"bg-white/95 border-neutral-200 text-neutral-900"}`,children:[l.jsx("div",{className:"absolute -top-10 -right-10 w-48 h-48 bg-cyan-500/15 blur-[60px] rounded-full pointer-events-none animate-pulse"}),l.jsx("div",{className:"absolute -bottom-10 -left-10 w-48 h-48 bg-purple-600/15 blur-[60px] rounded-full pointer-events-none"}),l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 w-full mb-3 z-20",children:[l.jsxs("div",{className:"flex items-center gap-1.5",children:[l.jsx("span",{className:`w-2 h-2 rounded-full ${I?"bg-cyan-400 animate-ping":"bg-white/30"}`}),l.jsx("span",{className:"text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase text-cyan-400",children:I?"Live Stage":"Now Playing"})]}),l.jsxs("div",{className:"flex items-center gap-1.5",children:[l.jsxs("div",{className:"flex items-center bg-black/50 p-0.5 rounded-xl border border-white/10 text-xs",children:[l.jsxs("button",{onClick:()=>B("video"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${q==="video"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"Watch Music Video",children:[l.jsx(_i,{className:"w-3 h-3"}),l.jsx("span",{className:V==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Video"})]}),l.jsxs("button",{onClick:()=>B("lyrics"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${q==="lyrics"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"View Full Lyrics",children:[l.jsx(ln,{className:"w-3 h-3"}),l.jsx("span",{className:V==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Lyrics"})]}),l.jsxs("button",{onClick:()=>B("artwork"),className:`px-2 py-1 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${q==="artwork"?"bg-cyan-500 text-black shadow-md shadow-cyan-500/25":"text-white/60 hover:text-white"}`,title:"View Album Art",children:[l.jsx(po,{className:"w-3 h-3"}),l.jsx("span",{className:V==="sm"?"hidden sm:inline text-[11px]":"text-xs",children:"Art"})]})]}),l.jsxs("div",{className:"flex items-center bg-black/50 p-0.5 rounded-xl border border-white/10",title:"Adjust player size & right positioning",children:[l.jsx("button",{onClick:()=>oe("sm"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${V==="sm"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Compact (Smaller & further right)","aria-label":"Set player size to small",children:"S"}),l.jsx("button",{onClick:()=>oe("md"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${V==="md"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Medium player size","aria-label":"Set player size to medium",children:"M"}),l.jsx("button",{onClick:()=>oe("lg"),className:`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${V==="lg"?"bg-cyan-500 text-black shadow-sm font-black":"text-white/50 hover:text-white"}`,title:"Large expanded player size","aria-label":"Set player size to large",children:"L"})]})]})]}),l.jsxs("div",{className:"relative w-full mb-3.5 z-10",children:[l.jsx("div",{className:q==="video"?"block":"hidden",children:l.jsx(Pg,{track:T,isPlaying:I&&(p==null?void 0:p.id)===T.id,onPlay:Q=>{(p==null?void 0:p.id)===Q.id?v(!0):Le(Q)},onPause:()=>v(!1),onEnded:()=>{const Q=rt,je=Q.findIndex(qt=>qt.id===T.id);je!==-1&&je<Q.length-1?Le(Q[je+1]):Q.length>0&&Le(Q[0])},isDarkMode:r,size:V,volume:te,isMuted:K,onTimeUpdate:Y,seekTarget:O,onSeekHandled:()=>H(null)})}),q==="lyrics"&&l.jsx("div",{className:"w-full p-3.5 rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-md shadow-xl",children:l.jsx(uu,{lyrics:lu(T),title:T.title,artist:T.artist,isDarkMode:r,maxHeight:"max-h-[440px]"})}),q==="artwork"&&l.jsxs("div",{className:"relative w-full aspect-square group",children:[l.jsx("div",{className:"absolute inset-0 bg-cyan-500/20 blur-[50px] rounded-full animate-pulse pointer-events-none"}),l.jsxs("div",{className:"relative z-10 w-full h-full bg-gradient-to-br from-neutral-800 to-black border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center",children:[l.jsx("img",{src:T.thumbnail,alt:T.title,className:"w-full h-full object-cover",referrerPolicy:"no-referrer"}),l.jsx("div",{className:"absolute bottom-3 right-3 text-2xl font-black text-white/25 font-mono tracking-widest pointer-events-none drop-shadow-md",children:"D-LY"}),l.jsx("div",{className:"absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center",children:l.jsx("button",{onClick:()=>{(p==null?void 0:p.id)===T.id?v(!I):Le(T)},className:"w-14 h-14 rounded-full bg-cyan-400 text-black flex items-center justify-center shadow-xl hover:scale-105 transition-transform","aria-label":"Toggle playback",children:I&&(p==null?void 0:p.id)===T.id?l.jsx(Sn,{className:"w-6 h-6 fill-current"}):l.jsx(oa,{className:"w-6 h-6 fill-current translate-x-0.5"})})})]})]})]}),l.jsxs("div",{className:"text-center w-full z-10",children:[l.jsx("h2",{className:`${V==="sm"?"text-base font-extrabold":"text-xl font-black"} mb-1 tracking-tight truncate hover:text-cyan-400 transition-colors`,title:T.title,children:T.title}),l.jsxs("p",{className:`text-cyan-400 ${V==="sm"?"text-[10px]":"text-xs"} font-bold tracking-widest uppercase mb-2.5`,children:[I&&(p==null?void 0:p.id)===T.id?"Now Playing":"Selected Track"," • #",T.index.toString().padStart(2,"0")]}),l.jsxs("div",{className:`flex gap-1 justify-center items-end ${V==="sm"?"h-5 mb-3":"h-7 mb-4"}`,children:[l.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${I&&(p==null?void 0:p.id)===T.id?"h-[60%] animate-eq-1":"h-[25%]"}`}),l.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${I&&(p==null?void 0:p.id)===T.id?"h-[90%] animate-eq-2":"h-[40%]"}`}),l.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${I&&(p==null?void 0:p.id)===T.id?"h-[40%] animate-eq-3":"h-[20%]"}`}),l.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${I&&(p==null?void 0:p.id)===T.id?"h-[70%] animate-eq-4":"h-[35%]"}`}),l.jsx("div",{className:`w-1 bg-cyan-500 rounded-full ${I&&(p==null?void 0:p.id)===T.id?"h-[30%] animate-eq-2":"h-[15%]"}`})]}),l.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1.5 sm:gap-2",children:[l.jsxs("button",{onClick:()=>j(T),className:`px-3 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black ${V==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all active:scale-95`,title:"View Full Lyrics in Modal",children:[l.jsx(ln,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Lyrics"})]}),l.jsxs("button",{onClick:()=>X(T),className:`px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 ${V==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all`,children:[l.jsx(Rt,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Share"})]}),l.jsxs("button",{onClick:()=>ze(T),className:`px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 ${V==="sm"?"text-[11px]":"text-xs"} font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all`,children:[l.jsx(nu,{className:"w-3.5 h-3.5 text-cyan-400"}),l.jsx("span",{children:"Story"})]})]})]})]})})})()]}),l.jsx(ep,{isDarkMode:r})]}),l.jsx(Gg,{currentTrack:p,playlist:rt,allPlaylists:{youtube:ce.length>0?ce:Yt,suno:D},onSwitchPlaylist:T=>{d(T),T==="suno"&&It.length>0?Se(It[0]):T==="youtube"&&Yt.length>0&&Le(Yt[0])},currentPlaylistType:p!=null&&p.isSuno?"suno":"youtube",onTrackChange:T=>{if(C(T),v(!0),de(0),S(T.durationSeconds||0),T.isSuno){const Q=It.find(je=>je.id===T.id);Q&&(De(Q),He(!0))}else He(!1)},onOpenShare:T=>X(T),onOpenLyrics:T=>j(T),disableInternalPlayback:z,externalCurrentTime:be,externalDuration:h,onSeekTo:ke,onVolumeChange:dt,externalVolume:te,externalIsMuted:K,isDarkMode:r,isPlaying:I,setIsPlaying:T=>{v(T),p!=null&&p.isSuno&&He(T)}}),l.jsx(Wg,{track:W,isOpen:!!W,onClose:()=>X(null),isDarkMode:r}),l.jsx(Fg,{track:ee,isOpen:!!ee,onClose:()=>ze(null),isPlaying:I,isCurrentTrack:(p==null?void 0:p.id)===(ee==null?void 0:ee.id),onPlay:Le,onOpenShare:T=>X(T),isDarkMode:r}),l.jsx(Kg,{track:Ke,isOpen:!!Ke,onClose:()=>j(null),isDarkMode:r,isPlaying:I,isCurrentTrack:(p==null?void 0:p.id)===(Ke==null?void 0:Ke.id),onPlay:Le,onOpenShare:T=>X(T)})]})}typeof window<"u"&&(window.addEventListener("error",r=>{if(!r.message||r.message==="Script error."||r.filename&&(r.filename.includes("youtube.com")||r.filename.includes("suno.ai")))return r.preventDefault(),!0}),window.addEventListener("unhandledrejection",r=>{var w,k;if(r.reason){const d=((w=r.reason)==null?void 0:w.name)||"",z=String(((k=r.reason)==null?void 0:k.message)||r.reason||"");if(d==="AbortError"||d==="NotAllowedError"||z.includes("play()")||z.includes("interact")){r.preventDefault();return}}r.reason||r.preventDefault()}));Ly.createRoot(document.getElementById("root")).render(l.jsx(N.StrictMode,{children:l.jsx(tp,{})}));
