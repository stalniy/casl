var wi=Object.defineProperty;var xi=(n,e,t)=>e in n?wi(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var _=(n,e,t)=>xi(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */const Yt=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0,_i=(n,e,t=null,i=null)=>{for(;e!==t;){const r=e.nextSibling;n.insertBefore(e,i),e=r}},Et=(n,e,t=null)=>{for(;e!==t;){const i=e.nextSibling;n.removeChild(e),e=i}};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */const D=`{{lit-${String(Math.random()).slice(2)}}}`,_n=`<!--${D}-->`,Gt=new RegExp(`${D}|${_n}`),se="$lit$";class kn{constructor(e,t){this.parts=[],this.element=t;const i=[],r=[],o=document.createTreeWalker(t.content,133,null,!1);let a=0,l=-1,s=0;const{strings:c,values:{length:u}}=e;for(;s<u;){const d=o.nextNode();if(d===null){o.currentNode=r.pop();continue}if(l++,d.nodeType===1){if(d.hasAttributes()){const p=d.attributes,{length:m}=p;let g=0;for(let h=0;h<m;h++)Jt(p[h].name,se)&&g++;for(;g-- >0;){const h=c[s],k=pt.exec(h)[2],w=k.toLowerCase()+se,b=d.getAttribute(w);d.removeAttribute(w);const y=b.split(Gt);this.parts.push({type:"attribute",index:l,name:k,strings:y}),s+=y.length-1}}d.tagName==="TEMPLATE"&&(r.push(d),o.currentNode=d.content)}else if(d.nodeType===3){const p=d.data;if(p.indexOf(D)>=0){const m=d.parentNode,g=p.split(Gt),h=g.length-1;for(let k=0;k<h;k++){let w,b=g[k];if(b==="")w=U();else{const y=pt.exec(b);y!==null&&Jt(y[2],se)&&(b=b.slice(0,y.index)+y[1]+y[2].slice(0,-se.length)+y[3]),w=document.createTextNode(b)}m.insertBefore(w,d),this.parts.push({type:"node",index:++l})}g[h]===""?(m.insertBefore(U(),d),i.push(d)):d.data=g[h],s+=h}}else if(d.nodeType===8)if(d.data===D){const p=d.parentNode;(d.previousSibling===null||l===a)&&(l++,p.insertBefore(U(),d)),a=l,this.parts.push({type:"node",index:l}),d.nextSibling===null?d.data="":(i.push(d),l--),s++}else{let p=-1;for(;(p=d.data.indexOf(D,p+1))!==-1;)this.parts.push({type:"node",index:-1}),s++}}for(const d of i)d.parentNode.removeChild(d)}}const Jt=(n,e)=>{const t=n.length-e.length;return t>=0&&n.slice(t)===e},Sn=n=>n.index!==-1,U=()=>document.createComment(""),pt=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */const Ct=133;function An(n,e){const{element:{content:t},parts:i}=n,r=document.createTreeWalker(t,Ct,null,!1);let o=ae(i),a=i[o],l=-1,s=0;const c=[];let u=null;for(;r.nextNode();){l++;const d=r.currentNode;for(d.previousSibling===u&&(u=null),e.has(d)&&(c.push(d),u===null&&(u=d)),u!==null&&s++;a!==void 0&&a.index===l;)a.index=u!==null?-1:a.index-s,o=ae(i,o),a=i[o]}c.forEach(d=>d.parentNode.removeChild(d))}const ki=n=>{let e=n.nodeType===11?0:1;const t=document.createTreeWalker(n,Ct,null,!1);for(;t.nextNode();)e++;return e},ae=(n,e=-1)=>{for(let t=e+1;t<n.length;t++){const i=n[t];if(Sn(i))return t}return-1};function Si(n,e,t=null){const{element:{content:i},parts:r}=n;if(t==null){i.appendChild(e);return}const o=document.createTreeWalker(i,Ct,null,!1);let a=ae(r),l=0,s=-1;for(;o.nextNode();)for(s++,o.currentNode===t&&(l=ki(e),t.parentNode.insertBefore(e,t));a!==-1&&r[a].index===s;){if(l>0){for(;a!==-1;)r[a].index+=l,a=ae(r,a);return}a=ae(r,a)}}/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */const En=new WeakMap,fe=n=>(...e)=>{const t=n(...e);return En.set(t,!0),t},ue=n=>typeof n=="function"&&En.has(n);/**
 * @license
 * Copyright (c) 2018 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */const R={},en={};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */class _e{constructor(e,t,i){this.__parts=[],this.template=e,this.processor=t,this.options=i}update(e){let t=0;for(const i of this.__parts)i!==void 0&&i.setValue(e[t]),t++;for(const i of this.__parts)i!==void 0&&i.commit()}_clone(){const e=Yt?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),t=[],i=this.template.parts,r=document.createTreeWalker(e,133,null,!1);let o=0,a=0,l,s=r.nextNode();for(;o<i.length;){if(l=i[o],!Sn(l)){this.__parts.push(void 0),o++;continue}for(;a<l.index;)a++,s.nodeName==="TEMPLATE"&&(t.push(s),r.currentNode=s.content),(s=r.nextNode())===null&&(r.currentNode=t.pop(),s=r.nextNode());if(l.type==="node"){const c=this.processor.handleTextExpression(this.options);c.insertAfterNode(s.previousSibling),this.__parts.push(c)}else this.__parts.push(...this.processor.handleAttributeExpressions(s,l.name,l.strings,this.options));o++}return Yt&&(document.adoptNode(e),customElements.upgrade(e)),e}}/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */const tn=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:n=>n}),Ai=` ${D} `;class ke{constructor(e,t,i,r){this.strings=e,this.values=t,this.type=i,this.processor=r}getHTML(){const e=this.strings.length-1;let t="",i=!1;for(let r=0;r<e;r++){const o=this.strings[r],a=o.lastIndexOf("<!--");i=(a>-1||i)&&o.indexOf("-->",a+1)===-1;const l=pt.exec(o);l===null?t+=o+(i?Ai:_n):t+=o.substr(0,l.index)+l[1]+l[2]+se+l[3]+D}return t+=this.strings[e],t}getTemplateElement(){const e=document.createElement("template");let t=this.getHTML();return tn!==void 0&&(t=tn.createHTML(t)),e.innerHTML=t,e}}/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */const Ze=n=>n===null||!(typeof n=="object"||typeof n=="function"),ht=n=>Array.isArray(n)||!!(n&&n[Symbol.iterator]);class Cn{constructor(e,t,i){this.dirty=!0,this.element=e,this.name=t,this.strings=i,this.parts=[];for(let r=0;r<i.length-1;r++)this.parts[r]=this._createPart()}_createPart(){return new $t(this)}_getValue(){const e=this.strings,t=e.length-1,i=this.parts;if(t===1&&e[0]===""&&e[1]===""){const o=i[0].value;if(typeof o=="symbol")return String(o);if(typeof o=="string"||!ht(o))return o}let r="";for(let o=0;o<t;o++){r+=e[o];const a=i[o];if(a!==void 0){const l=a.value;if(Ze(l)||!ht(l))r+=typeof l=="string"?l:String(l);else for(const s of l)r+=typeof s=="string"?s:String(s)}}return r+=e[t],r}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}}class $t{constructor(e){this.value=void 0,this.committer=e}setValue(e){e!==R&&(!Ze(e)||e!==this.value)&&(this.value=e,ue(e)||(this.committer.dirty=!0))}commit(){for(;ue(this.value);){const e=this.value;this.value=R,e(this)}this.value!==R&&this.committer.commit()}}class Q{constructor(e){this.value=void 0,this.__pendingValue=void 0,this.options=e}appendInto(e){this.startNode=e.appendChild(U()),this.endNode=e.appendChild(U())}insertAfterNode(e){this.startNode=e,this.endNode=e.nextSibling}appendIntoPart(e){e.__insert(this.startNode=U()),e.__insert(this.endNode=U())}insertAfterPart(e){e.__insert(this.startNode=U()),this.endNode=e.endNode,e.endNode=this.startNode}setValue(e){this.__pendingValue=e}commit(){if(this.startNode.parentNode===null)return;for(;ue(this.__pendingValue);){const t=this.__pendingValue;this.__pendingValue=R,t(this)}const e=this.__pendingValue;e!==R&&(Ze(e)?e!==this.value&&this.__commitText(e):e instanceof ke?this.__commitTemplateResult(e):e instanceof Node?this.__commitNode(e):ht(e)?this.__commitIterable(e):e===en?(this.value=en,this.clear()):this.__commitText(e))}__insert(e){this.endNode.parentNode.insertBefore(e,this.endNode)}__commitNode(e){this.value!==e&&(this.clear(),this.__insert(e),this.value=e)}__commitText(e){const t=this.startNode.nextSibling;e=e??"";const i=typeof e=="string"?e:String(e);t===this.endNode.previousSibling&&t.nodeType===3?t.data=i:this.__commitNode(document.createTextNode(i)),this.value=e}__commitTemplateResult(e){const t=this.options.templateFactory(e);if(this.value instanceof _e&&this.value.template===t)this.value.update(e.values);else{const i=new _e(t,e.processor,this.options),r=i._clone();i.update(e.values),this.__commitNode(r),this.value=i}}__commitIterable(e){Array.isArray(this.value)||(this.value=[],this.clear());const t=this.value;let i=0,r;for(const o of e)r=t[i],r===void 0&&(r=new Q(this.options),t.push(r),i===0?r.appendIntoPart(this):r.insertAfterPart(t[i-1])),r.setValue(o),r.commit(),i++;i<t.length&&(t.length=i,this.clear(r&&r.endNode))}clear(e=this.startNode){Et(this.startNode.parentNode,e.nextSibling,this.endNode)}}class Ei{constructor(e,t,i){if(this.value=void 0,this.__pendingValue=void 0,i.length!==2||i[0]!==""||i[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=e,this.name=t,this.strings=i}setValue(e){this.__pendingValue=e}commit(){for(;ue(this.__pendingValue);){const t=this.__pendingValue;this.__pendingValue=R,t(this)}if(this.__pendingValue===R)return;const e=!!this.__pendingValue;this.value!==e&&(e?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=e),this.__pendingValue=R}}class Ci extends Cn{constructor(e,t,i){super(e,t,i),this.single=i.length===2&&i[0]===""&&i[1]===""}_createPart(){return new $i(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}}class $i extends $t{}let $n=!1;(()=>{try{const n={get capture(){return $n=!0,!1}};window.addEventListener("test",n,n),window.removeEventListener("test",n,n)}catch{}})();class Ti{constructor(e,t,i){this.value=void 0,this.__pendingValue=void 0,this.element=e,this.eventName=t,this.eventContext=i,this.__boundHandleEvent=r=>this.handleEvent(r)}setValue(e){this.__pendingValue=e}commit(){for(;ue(this.__pendingValue);){const o=this.__pendingValue;this.__pendingValue=R,o(this)}if(this.__pendingValue===R)return;const e=this.__pendingValue,t=this.value,i=e==null||t!=null&&(e.capture!==t.capture||e.once!==t.once||e.passive!==t.passive),r=e!=null&&(t==null||i);i&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),r&&(this.__options=Ii(e),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=e,this.__pendingValue=R}handleEvent(e){typeof this.value=="function"?this.value.call(this.eventContext||this.element,e):this.value.handleEvent(e)}}const Ii=n=>n&&($n?{capture:n.capture,passive:n.passive,once:n.once}:n.capture);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */function Fi(n){let e=pe.get(n.type);e===void 0&&(e={stringsArray:new WeakMap,keyString:new Map},pe.set(n.type,e));let t=e.stringsArray.get(n.strings);if(t!==void 0)return t;const i=n.strings.join(D);return t=e.keyString.get(i),t===void 0&&(t=new kn(n,n.getTemplateElement()),e.keyString.set(i,t)),e.stringsArray.set(n.strings,t),t}const pe=new Map;/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */const te=new WeakMap,Ni=(n,e,t)=>{let i=te.get(e);i===void 0&&(Et(e,e.firstChild),te.set(e,i=new Q(Object.assign({templateFactory:Fi},t))),i.appendInto(e)),i.setValue(n),i.commit()};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */class Oi{handleAttributeExpressions(e,t,i,r){const o=t[0];return o==="."?new Ci(e,t.slice(1),i).parts:o==="@"?[new Ti(e,t.slice(1),r.eventContext)]:o==="?"?[new Ei(e,t.slice(1),i)]:new Cn(e,t,i).parts}handleTextExpression(e){return new Q(e)}}const ji=new Oi;/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.3.0");const f=(n,...e)=>new ke(n,e,"html",ji);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */const Tn=(n,e)=>`${n}--${e}`;let Se=!0;typeof window.ShadyCSS>"u"?Se=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Se=!1);const Li=n=>e=>{const t=Tn(e.type,n);let i=pe.get(t);i===void 0&&(i={stringsArray:new WeakMap,keyString:new Map},pe.set(t,i));let r=i.stringsArray.get(e.strings);if(r!==void 0)return r;const o=e.strings.join(D);if(r=i.keyString.get(o),r===void 0){const a=e.getTemplateElement();Se&&window.ShadyCSS.prepareTemplateDom(a,n),r=new kn(e,a),i.keyString.set(o,r)}return i.stringsArray.set(e.strings,r),r},Pi=["html","svg"],zi=n=>{Pi.forEach(e=>{const t=pe.get(Tn(e,n));t!==void 0&&t.keyString.forEach(i=>{const{element:{content:r}}=i,o=new Set;Array.from(r.querySelectorAll("style")).forEach(a=>{o.add(a)}),An(i,o)})})},In=new Set,Ri=(n,e,t)=>{In.add(n);const i=t?t.element:document.createElement("template"),r=e.querySelectorAll("style"),{length:o}=r;if(o===0){window.ShadyCSS.prepareTemplateStyles(i,n);return}const a=document.createElement("style");for(let c=0;c<o;c++){const u=r[c];u.parentNode.removeChild(u),a.textContent+=u.textContent}zi(n);const l=i.content;t?Si(t,a,l.firstChild):l.insertBefore(a,l.firstChild),window.ShadyCSS.prepareTemplateStyles(i,n);const s=l.querySelector("style");if(window.ShadyCSS.nativeShadow&&s!==null)e.insertBefore(s.cloneNode(!0),e.firstChild);else if(t){l.insertBefore(a,l.firstChild);const c=new Set;c.add(a),An(t,c)}},Mi=(n,e,t)=>{if(!t||typeof t!="object"||!t.scopeName)throw new Error("The `scopeName` option is required.");const i=t.scopeName,r=te.has(e),o=Se&&e.nodeType===11&&!!e.host,a=o&&!In.has(i),l=a?document.createDocumentFragment():e;if(Ni(n,l,Object.assign({templateFactory:Li(i)},t)),a){const s=te.get(l);te.delete(l);const c=s.value instanceof _e?s.value.template:void 0;Ri(i,l,c),Et(e,e.firstChild),e.appendChild(l),te.set(e,s)}!r&&o&&window.ShadyCSS.styleElement(e.host)};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var Fn;window.JSCompiler_renameProperty=(n,e)=>n;const ft={toAttribute(n,e){switch(e){case Boolean:return n?"":null;case Object:case Array:return n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){switch(e){case Boolean:return n!==null;case Number:return n===null?null:Number(n);case Object:case Array:return JSON.parse(n)}return n}},Nn=(n,e)=>e!==n&&(e===e||n===n),Ye={attribute:!0,type:String,converter:ft,reflect:!1,hasChanged:Nn},Ge=1,Je=4,et=8,tt=16,mt="finalized";class On extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();const e=[];return this._classProperties.forEach((t,i)=>{const r=this._attributeNameForProperty(i,t);r!==void 0&&(this._attributeToPropertyMap.set(r,i),e.push(r))}),e}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;const e=Object.getPrototypeOf(this)._classProperties;e!==void 0&&e.forEach((t,i)=>this._classProperties.set(i,t))}}static createProperty(e,t=Ye){if(this._ensureClassProperties(),this._classProperties.set(e,t),t.noAccessor||this.prototype.hasOwnProperty(e))return;const i=typeof e=="symbol"?Symbol():`__${e}`,r=this.getPropertyDescriptor(e,i,t);r!==void 0&&Object.defineProperty(this.prototype,e,r)}static getPropertyDescriptor(e,t,i){return{get(){return this[t]},set(r){const o=this[e];this[t]=r,this.requestUpdateInternal(e,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this._classProperties&&this._classProperties.get(e)||Ye}static finalize(){const e=Object.getPrototypeOf(this);if(e.hasOwnProperty(mt)||e.finalize(),this[mt]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){const t=this.properties,i=[...Object.getOwnPropertyNames(t),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(t):[]];for(const r of i)this.createProperty(r,t[r])}}static _attributeNameForProperty(e,t){const i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}static _valueHasChanged(e,t,i=Nn){return i(e,t)}static _propertyValueFromAttribute(e,t){const i=t.type,r=t.converter||ft,o=typeof r=="function"?r:r.fromAttribute;return o?o(e,i):e}static _propertyValueToAttribute(e,t){if(t.reflect===void 0)return;const i=t.type,r=t.converter;return(r&&r.toAttribute||ft.toAttribute)(e,i)}initialize(){this._updateState=0,this._updatePromise=new Promise(e=>this._enableUpdatingResolver=e),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((e,t)=>{if(this.hasOwnProperty(t)){const i=this[t];delete this[t],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(t,i)}})}_applyInstanceProperties(){this._instanceProperties.forEach((e,t)=>this[t]=e),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(e,t,i){t!==i&&this._attributeToProperty(e,i)}_propertyToAttribute(e,t,i=Ye){const r=this.constructor,o=r._attributeNameForProperty(e,i);if(o!==void 0){const a=r._propertyValueToAttribute(t,i);if(a===void 0)return;this._updateState=this._updateState|et,a==null?this.removeAttribute(o):this.setAttribute(o,a),this._updateState=this._updateState&~et}}_attributeToProperty(e,t){if(this._updateState&et)return;const i=this.constructor,r=i._attributeToPropertyMap.get(e);if(r!==void 0){const o=i.getPropertyOptions(r);this._updateState=this._updateState|tt,this[r]=i._propertyValueFromAttribute(t,o),this._updateState=this._updateState&~tt}}requestUpdateInternal(e,t,i){let r=!0;if(e!==void 0){const o=this.constructor;i=i||o.getPropertyOptions(e),o._valueHasChanged(this[e],t,i.hasChanged)?(this._changedProperties.has(e)||this._changedProperties.set(e,t),i.reflect===!0&&!(this._updateState&tt)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(e,i))):r=!1}!this._hasRequestedUpdate&&r&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(e,t){return this.requestUpdateInternal(e,t),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|Je;try{await this._updatePromise}catch{}const e=this.performUpdate();return e!=null&&await e,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&Je}get hasUpdated(){return this._updateState&Ge}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let e=!1;const t=this._changedProperties;try{e=this.shouldUpdate(t),e?this.update(t):this._markUpdated()}catch(i){throw e=!1,this._markUpdated(),i}e&&(this._updateState&Ge||(this._updateState=this._updateState|Ge,this.firstUpdated(t)),this.updated(t))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~Je}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this._updatePromise}shouldUpdate(e){return!0}update(e){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((t,i)=>this._propertyToAttribute(i,this[i],t)),this._reflectingProperties=void 0),this._markUpdated()}updated(e){}firstUpdated(e){}}Fn=mt;On[Fn]=!0;/**
@license
Copyright (c) 2019 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at
http://polymer.github.io/LICENSE.txt The complete set of authors may be found at
http://polymer.github.io/AUTHORS.txt The complete set of contributors may be
found at http://polymer.github.io/CONTRIBUTORS.txt Code distributed by Google as
part of the polymer project is also subject to an additional IP rights grant
found at http://polymer.github.io/PATENTS.txt
*/const gt=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Tt=Symbol();class It{constructor(e,t){if(t!==Tt)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e}get styleSheet(){return this._styleSheet===void 0&&(gt?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}}const jn=n=>new It(String(n),Tt),qi=n=>{if(n instanceof It)return n.cssText;if(typeof n=="number")return n;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${n}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},S=(n,...e)=>{const t=e.reduce((i,r,o)=>i+qi(r)+n[o+1],n[0]);return new It(t,Tt)};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */(window.litElementVersions||(window.litElementVersions=[])).push("2.4.0");const nn={};class $ extends On{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;const e=this.getStyles();if(Array.isArray(e)){const t=(o,a)=>o.reduceRight((l,s)=>Array.isArray(s)?t(s,l):(l.add(s),l),a),i=t(e,new Set),r=[];i.forEach(o=>r.unshift(o)),this._styles=r}else this._styles=e===void 0?[]:[e];this._styles=this._styles.map(t=>{if(t instanceof CSSStyleSheet&&!gt){const i=Array.prototype.slice.call(t.cssRules).reduce((r,o)=>r+o.cssText,"");return jn(i)}return t})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow({mode:"open"})}adoptStyles(){const e=this.constructor._styles;e.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(e.map(t=>t.cssText),this.localName):gt?this.renderRoot.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(e){const t=this.render();super.update(e),t!==nn&&this.constructor.render(t,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(i=>{const r=document.createElement("style");r.textContent=i.cssText,this.renderRoot.appendChild(r)}))}render(){return nn}}$.finalized=!0;$.render=Mi;const Ln="casl:ability:monthly-downloads",Di=24*60*60*1e3,Vi="https://api.npmjs.org/downloads/point/last-month/@casl/ability";function Bi(){try{const n=JSON.parse(localStorage.getItem(Ln));return n&&Number.isSafeInteger(n.downloads)&&n.downloads>=0&&Number.isFinite(n.timestamp)?n:null}catch{return null}}async function Ui(){const n=Bi(),e=n?Date.now()-n.timestamp:1/0;if(e>=0&&e<Di)return n.downloads;try{const t=await fetch(Vi,{signal:typeof AbortSignal.timeout=="function"?AbortSignal.timeout(5e3):void 0});if(!t.ok)throw new Error("Failed to retrieve npm downloads");const{downloads:i}=await t.json();if(!Number.isSafeInteger(i)||i<0)throw new Error("Invalid npm download count");try{localStorage.setItem(Ln,JSON.stringify({downloads:i,timestamp:Date.now()}))}catch{}return i}catch{return n?n.downloads:null}}let rn=null;function Hi(){return rn??(rn=Ui()),rn}const Wi="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2018%207'%20width='36'%20height='14'%3e%3cpath%20fill='%23fff'%20d='M0%200h18v6H9v1H5V6H0V0zm1%201v4h2V2h1v3h1V1H1zm5%200v5h2V5h2V1H6zm2%201h1v2H8V2zm3-1v4h2V2h1v3h1V2h1v3h1V1h-6z'/%3e%3c/svg%3e",Ki=new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1});class Ae extends ${connectedCallback(){super.connectedCallback(),Hi().then(e=>{this.downloads=e})}render(){return f`
      <a
        href="https://www.npmjs.com/package/@casl/ability"
        target="_blank"
        rel="noopener"
        title="@casl/ability downloads over the last 30 available days"
      >
        <span class="label"><img src="${Wi}" alt="npm" width="24" height="9"></span>
        <span class="download-count">${this.downloads==null?"—":`${Ki.format(this.downloads)}/month`}</span>
      </a>
    `}}_(Ae,"cName","npm-downloads-button"),_(Ae,"properties",{downloads:{type:Number}});Ae.styles=S`
  :host {
    display: inline-flex;
  }

  a {
    display: inline-flex;
    align-items: center;
    height: 28px;
    box-sizing: border-box;
    overflow: hidden;
    border: 1px solid #444c56;
    border-radius: 4px;
    background: #202428;
    color: #fff;
    font: 600 12px/1 "Helvetica Neue", Arial, sans-serif;
    text-decoration: none;
  }

  a:hover,
  a:focus-visible {
    color: #58a6ff;
  }

  span {
    padding: 0 8px;
  }

  .label {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .download-count {
    display: inline-flex;
    align-items: center;
    align-self: stretch;
    border-left: 1px solid #444c56;
    background: #30363d;
  }
`;/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */const on=new WeakMap,Ft=fe(n=>e=>{if(!(e instanceof Q))throw new Error("unsafeHTML can only be used in text bindings");const t=on.get(e);if(t!==void 0&&Ze(n)&&n===t.value&&e.value===t.fragment)return;const i=document.createElement("template");i.innerHTML=n;const r=document.importNode(i.content,!0);e.setValue(r),on.set(e,{value:n,fragment:r})}),Zi=1e3*60,vt="langChanged";function Xi(n,e,t){return Object.entries(bt(e||{})).reduce((i,[r,o])=>i.replace(new RegExp(`{{[  ]*${r}[  ]*}}`,"gm"),String(bt(o))),n)}function Qi(n,e){const t=n.split(".");let i=e.strings;for(;i!=null&&t.length>0;)i=i[t.shift()];return i!=null?i.toString():null}function bt(n){return typeof n=="function"?n():n}const Yi=()=>({loader:()=>Promise.resolve({}),empty:n=>`[${n}]`,lookup:Qi,interpolate:Xi,translationCache:{}});let he=Yi();function Gi(n){return he=Object.assign(Object.assign({},he),n)}function Ji(n){window.dispatchEvent(new CustomEvent(vt,{detail:n}))}function er(n,e,t=he){Ji({previousStrings:t.strings,previousLang:t.lang,lang:t.lang=n,strings:t.strings=e})}function Pn(n,e){const t=i=>n(i.detail);return window.addEventListener(vt,t,e),()=>window.removeEventListener(vt,t)}async function tr(n,e=he){const t=await e.loader(n,e);e.translationCache={},er(n,t,e)}function Xe(n,e,t=he){let i=t.translationCache[n]||(t.translationCache[n]=t.lookup(n,t)||t.empty(n,t));return e=e!=null?bt(e):null,e!=null?t.interpolate(i,e,t):i}function zn(n){return n instanceof Q?n.startNode.isConnected:n instanceof $t?n.committer.element.isConnected:n.element.isConnected}function nr(n){for(const[e]of n)zn(e)||n.delete(e)}function ir(n){"requestIdleCallback"in window?window.requestIdleCallback(n):setTimeout(n)}function rr(n,e){setInterval(()=>ir(()=>nr(n)),e)}const Nt=new Map;function or(){Pn(n=>{for(const[e,t]of Nt)zn(e)&&Rn(e,t,n)})}or();rr(Nt,Zi);function Rn(n,e,t){const i=e(t);n.value!==i&&(n.setValue(i),n.commit())}const Mn=fe(n=>e=>{Nt.set(e,n),Rn(e,n)}),sr=(n,e,t)=>Mn(()=>Xe(n,e,t)),ar=(...n)=>JSON.stringify(n);function ee(n,e=ar){const t=new Map,i=function(...r){const o=e(...r);return t.has(o)||t.set(o,n.apply(this,r)),t.get(o)};return i.cache=t,i}function lr(n,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>n.apply(this,i),e)}}const me={repoURL:"https://github.com/stalniy/casl",baseUrl:"/v6"},sn=n=>n,cr={json:JSON,raw:{parse:sn,stringify:sn},txtArrayJSON:{parse(n){const e=n.trim().replace(/[\r\n]+/g,",");return JSON.parse(`[${e}]`)},stringify(){throw new Error('"txtArrayJSON" format is not serializable')}}};function an(n,e={}){const t=cr[e.format||"json"];return new Promise((i,r)=>{const o=new XMLHttpRequest;o.open(e.method||"GET",n),e.headers&&Object.keys(e.headers).forEach(a=>{o.setRequestHeader(a,e.headers[a])}),o.onload=()=>i({status:o.status,headers:{"content-type":o.getResponseHeader("Content-Type")},body:t.parse(o.responseText)}),o.ontimeout=o.onerror=r,o.send(e.data?t.stringify(e.data):null)})}const G=Object.create(null);function le(n,e={}){const t=e.absoluteUrl?n:me.baseUrl+n;return(e.method||"GET")!=="GET"?an(t,e):(G[t]=G[t]||an(t,e),e.cache===!0?G[t]:G[t].then(r=>(delete G[t],r)).catch(r=>(delete G[t],Promise.reject(r))))}var dr={en:{default:"/assets/default.en-CpvjJW-1.json"}},ur=["en"];function qn(n,e){const t=n.split(".");let i=e.strings;for(let r=0;r<t.length;r++){const o=t[r];if(!i||!i[o])return;i=i[o]}return i}function pr(n){return console.warn(`missing i18n key: ${n}`),n}const hr=/%\{(\w+)\}/g;function Ot(n,e){return n.replace(hr,(t,i)=>e[i])}const jt=Gi({async loader(n){return(await le(dr[n].default)).body},lookup:qn,interpolate:Ot,empty:pr}),fr=ee((n,e)=>new Intl.DateTimeFormat(n,Xe(`dateTimeFormats.${e}`))),Ee=ur,Dn=Ee[0],ge=()=>jt.lang,ce=Xe,mr=n=>!!qn(n,jt);function gr(n){if(!Ee.includes(n))throw new Error(`Locale ${n} is not supported. Supported: ${Ee.join(", ")}`);return tr(n)}function vr(n,e="default"){const t=typeof n=="string"?new Date(n):n;return fr(jt.lang,e).format(t)}const br=fe((n,e)=>t=>{const i=vr(n,e);t.value!==i&&t.setValue(i)}),v=sr,W=fe((n,e)=>Mn(()=>Ft(Xe(n,e)))),Lt=S`
  .row {
    display: flex;
  }

  .row.wrap {
    flex-wrap: wrap;
  }

  .row.align-center {
    align-items: center;
  }

  .row.align-start {
    align-items: start;
  }

  .col {
    flex-grow: 1;
    flex-basis: 0;
    max-width: 100%;
  }

  .col-fixed {
    flex-grow: 0;
    flex-basis: auto;
  }

  @media (min-width: 768px) {
    .container {
      margin: auto;
      max-width: 1200px;
    }
  }
`,Qe=S`
  .md pre {
    overflow: auto;
  }

  .md a,
  .md app-link {
    color: #81a2be;
    text-decoration: underline;
    border-bottom: 0;
  }

  .md a:hover,
  .md app-link:hover {
    text-decoration: none;
    border-bottom: 0;
  }

  .md code:not([class]) {
    color: rgb(222, 147, 95);;
    background: #f8f8f8;
    padding: 2px 5px;
    margin: 0 2px;
    border-radius: 2px;
    white-space: nowrap;
    font-family: "Roboto Mono", Monaco, courier, monospace;
  }

  .md blockquote,
  .alert {
    padding: 0.8rem 1rem;
    margin: 0;
    border-left: 4px solid #81a2be;
    background-color: #f8f8f8;
    position: relative;
    border-bottom-right-radius: 2px;
    border-top-right-radius: 2px;
  }

  .md blockquote:before,
  .alert:before {
    position: absolute;
    top: 0.8rem;
    left: -12px;
    color: #fff;
    background: #81a2be;
    width: 20px;
    height: 20px;
    border-radius: 100%;
    text-align: center;
    line-height: 20px;
    font-weight: bold;
    font-size: 14px;
    content: 'i';
  }

  .md blockquote > p:first-child,
  .alert > p:first-child {
    margin-top: 0;
  }

  .md blockquote > p:last-child,
  .alert > p:last-child {
    margin-bottom: 0;
  }

  .md blockquote + blockquote,
  .alert + .alert {
    margin-top: 20px;
  }

  .md table {
    border-collapse: collapse;
    width: 100%;
  }

  .md .responsive {
    width: 100%;
    overflow-x: auto;
  }

  .md th,
  .md td {
    border: 1px solid #c6cbd1;
    padding: 6px 13px;
  }

  .md tr {
    border-top: 1px solid #c6cbd1;
  }

  .md .editor {
    width: 100%;
    height: 500px;
    border: 0;
    border-radius: 4px;
    overflow: hidden;
  }

  .md h3::before {
    margin-left: -15px;
    margin-right: 5px;
    content: '#';
    color: #81a2be;
  }
`,yr=S`
  h1 {
    margin: 2rem 0 1rem;
    font-size: 2rem;
  }

  h2 {
    padding-bottom: 0.3rem;
    border-bottom: 1px solid #ddd;
  }

  h1, h2, h3, h4, h5 {
    font-weight: normal;
    cursor: pointer;
  }

  .description {
    margin-top: 10px;
    color: #333;
    padding-left: 5px;
  }

  .description img {
    max-width: 100%;
    height: auto;
  }

  .description > h1 {
    display: none;
  }
`,Vn=S`
  .btn {
    display: inline-block;
    outline: 0;
    text-decoration: none;
    background-color: transparent;
    border: 1px solid #877e87;
    border-radius: 1rem;
    padding: .375rem 1.5rem;
    font-weight: 700;
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    transition:
      color .2s cubic-bezier(.08,.52,.52,1),
      background .2s cubic-bezier(.08,.52,.52,1),
      border-color .2s cubic-bezier(.08,.52,.52,1);
    cursor: pointer;
    color: #444;
  }

  .btn:hover {
    background-color: #202428;
    border-color: #202428;
    color: #fff;
  }
`,Pt=S`
  .hljs,
  code[data-filename] {
    display: block;
    overflow-x: auto;
    padding: 1rem;
    background: #1d1f21;
    border-radius: 7px;
    box-shadow: rgba(0, 0, 0, 0.55) 0px 11px 11px 0px;
    font-size: 0.8rem;
    color: #c5c8c6;
  }

  .hljs::selection,
  .hljs span::selection,
  code[data-filename]::selection,
  code[data-filename] span::selection {
    background: #373b41;
  }

  code[data-filename] {
    position: relative;
    padding-top: 22px;
  }

  code[data-filename]:before {
    position: absolute;
    top: 0;
    right: 0;
    font-size: 0.7rem;
    content: attr(data-filename);
    padding: 2px 6px;
    border-radius: 0 0 0 7px;
    border-left: 1px solid #c5c8c6;
    border-bottom: 1px solid #c5c8c6;
    color: #fff;
  }

  .hljs-title,
  .hljs-name {
    color: #f0c674;
  }

  .hljs-comment {
    color: #707880;
  }

  .hljs-meta,
  .hljs-meta .hljs-keyword {
    color: #f0c674;
  }

  .hljs-number,
  .hljs-symbol,
  .hljs-literal,
  .hljs-deletion,
  .hljs-link {
    color: #cc6666
  }

  .hljs-string,
  .hljs-doctag,
  .hljs-addition,
  .hljs-regexp,
  .hljs-selector-attr,
  .hljs-selector-pseudo {
    color: #b5bd68;
  }

  .hljs-attribute,
  .hljs-code,
  .hljs-selector-id {
    color: #b294bb;
  }

  .hljs-keyword,
  .hljs-selector-tag,
  .hljs-bullet,
  .hljs-tag {
    color: #81a2be;
  }

  .hljs-subst,
  .hljs-variable,
  .hljs-template-tag,
  .hljs-template-variable {
    color: #8abeb7;
  }

  .hljs-type,
  .hljs-built_in,
  .hljs-builtin-name,
  .hljs-quote,
  .hljs-section,
  .hljs-selector-class {
    color: #de935f;
  }

  .hljs-emphasis {
    font-style: italic;
  }

  .hljs-strong {
    font-weight: bold;
  }

  @media (min-width: 768px) {
    code[data-filename] {
      padding-top: 1rem;
    }

    code[data-filename]:before {
      font-size: inherit;
      opacity: 0.5;
      transition: opacity .5s;
    }

    code[data-filename]:hover:before {
      opacity: 1;
    }
  }
`,wr=S`
  /* other alert styles is in md.js */

  .alert-warning {
    border-left-color: #856404;
    background-color: #fff3cd;
  }

  .alert-warning:before {
    background: #856404;
    content: 'w';
  }
`,nt="/v6/media/why-casl-v1";class zt extends ${disconnectedCallback(){this._close(),super.disconnectedCallback()}_show(){if(this._isOpen)return;const e=this.shadowRoot.querySelector("dialog"),t=this.shadowRoot.querySelector("video");this._previousOverflow=document.body.style.overflow,this._previousPadding=document.body.style.paddingRight;const i=window.innerWidth-document.documentElement.clientWidth;i&&(document.body.style.paddingRight=`${parseFloat(getComputedStyle(document.body).paddingRight)+i}px`),document.body.style.overflow="hidden",this._isOpen=!0,this.shadowRoot.querySelector('[role="status"]').hidden=!0,t.poster=`${nt}.webp`,t.src=`${nt}.mp4`,e.showModal(),this.shadowRoot.querySelector(".close").focus(),t.play().catch(()=>{})}_close(){if(!this._isOpen)return;const e=this.shadowRoot.querySelector("video");e.pause(),this._isOpen=!1,e.currentTime=0,e.removeAttribute("src"),e.removeAttribute("poster"),e.load(),this.shadowRoot.querySelector("dialog").close(),document.body.style.overflow=this._previousOverflow,document.body.style.paddingRight=this._previousPadding,this.isConnected&&this.shadowRoot.querySelector(".trigger").focus()}_cancel(e){e.preventDefault(),this._close()}_backdrop(e){if(e.target!==e.currentTarget)return;const t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&this._close()}render(){return f`
      <button class="btn trigger" type="button" aria-haspopup="dialog" @click="${this._show}">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"
          fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
          <rect x="3" y="6" width="12" height="12" rx="2" />
          <path d="m15 10 6-4v12l-6-4z" />
        </svg>
        ${v("video.title")}
      </button>
      <dialog aria-labelledby="video-title" @cancel="${this._cancel}" @click="${this._backdrop}">
        <header>
          <h2 id="video-title">${v("video.title")}</h2>
          <button class="close" type="button" @click="${this._close}">${v("video.close")} ×</button>
        </header>
        <video controls playsinline preload="none" aria-label="${v("video.title")}"
          @error="${()=>{this.shadowRoot.querySelector('[role="status"]').hidden=!1}}">
          ${v("video.unsupported")}
        </video>
        <footer>
          <span role="status" hidden>${v("video.error")}</span>
          <a href="${nt}.mp4" target="_blank" rel="noopener">${v("video.fallback")}</a>
        </footer>
      </dialog>
    `}}_(zt,"cName","why-casl-video");zt.styles=[Vn,S`
  :host { display: inline-block; }
  button { font: inherit; cursor: pointer; }
  .trigger { display: inline-flex; align-items: center; gap: 8px; font-weight: 700; }
  svg { flex-shrink: 0; }
  button:focus-visible, a:focus-visible { outline: 3px solid #81a2be; outline-offset: 3px; }
  dialog {
    box-sizing: border-box;
    width: min(1100px, calc(100vw - 24px), calc((100dvh - 140px) * 16 / 9));
    max-width: calc(100vw - 24px);
    max-height: calc(100dvh - 24px);
    padding: 0;
    border: 1px solid #546474;
    border-radius: 12px;
    background: #131c26;
    color: #fff;
    box-shadow: 0 16px 64px #0008;
  }
  dialog::backdrop { background: #080e16d9; }
  header { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; gap: 16px; }
  h2 { margin: 0; font-size: 1.1rem; }
  .close { border: 1px solid #81a2be; border-radius: 6px; padding: 6px 10px; background: transparent; color: inherit; }
  video { display: block; width: 100%; aspect-ratio: 16 / 9; background: #000; }
  footer { padding: 12px 16px; font-size: .85rem; }
  a { color: #badbf6; }
  [role="status"] { margin-right: 8px; }
`];class Bn extends ${constructor(){super(),this._unwatchLang=null,this._locale=ge()}connectedCallback(){super.connectedCallback(),this._unwatchLang=Pn(e=>{this._locale=e,this.reload().then(()=>this.requestUpdate())})}disconnectedCallback(){this._unwatchLang(),super.disconnectedCallback()}reload(){return Promise.reject(new Error(`${this.constructor.cName} should implement "reload" method`))}}class Ce extends Bn{constructor(){super(),this._rebacApproach="denormalized"}reload(){return Promise.resolve()}async _getUpdateComplete(){const e=await super._getUpdateComplete();return await this.shadowRoot.querySelector("authorization-timeline").updateComplete,e}render(){return f`
      <div class="md">
        <authorization-timeline .label="${v("consulting.evolution.modelsLabel")}">
          ${["claims","actions","rbac","abac","rebac"].map(e=>{const t=e==="rebac"?`consulting.evolution.rebac.${this._rebacApproach}`:`consulting.evolution.${e}`;return f`
            <section data-stage="${e}" data-title="${v(`consulting.evolution.${e}.title`)}">
              <div class="stage-layout">
                <div class="stage-copy">
                  <div class="stage-heading">
                    <span class="eyebrow">${v(`consulting.evolution.${e}.eyebrow`)}</span>
                    <h3>${v(`consulting.evolution.${e}.title`)}</h3>
                  </div>
                  <p>${v(`consulting.evolution.${e}.description`)}</p>
                  ${e==="rebac"?f`
                    <div class="rebac-approaches" role="radiogroup"
                      aria-label="${v("consulting.evolution.rebac.approachesLabel")}">
                      ${["denormalized","sql"].map(i=>f`
                        <label>
                          <input type="radio" name="rebac-approach" value="${i}"
                            .checked="${this._rebacApproach===i}"
                            aria-controls="rebac-example"
                            @change="${()=>{this._rebacApproach=i}}">
                          <span>${v(`consulting.evolution.rebac.${i}.label`)}</span>
                        </label>
                      `)}
                    </div>
                  `:""}
                  <div class="stage-detail">${W(`${t}.detail`)}</div>
                </div>
                <div class="stage-code" role="region" tabindex="0"
                  id="${e}-example"
                  aria-label="${v(`consulting.evolution.${e}.title`)} — ${v("consulting.evolution.codeLabel")}">
                  ${W(`${t}.example`)}
                </div>
              </div>
            </section>
          `})}
        </authorization-timeline>
      </div>
    `}}_(Ce,"cName","authorization-examples"),_(Ce,"properties",{_rebacApproach:{type:String}});Ce.styles=[Qe,Pt,S`
  :host { display: block; min-width: 0; }
  * { box-sizing: border-box; }
  p { line-height: 1.6; }
  .md h3::before { content: none; }
  .eyebrow { display: block; font-size: .7rem; font-weight: 700; letter-spacing: .1em; color: #526575; }
  .stage-heading h3 { font-size: 1.5rem; font-weight: 600; margin: 0; cursor: auto; }
  .stage-heading .eyebrow { margin: 0 0 6px; }
  .stage-layout { display: grid; gap: 20px; align-items: start; }
  .stage-copy, .stage-code { min-width: 0; }
  .stage-copy > p { margin: 12px 0 0; }
  .stage-copy .stage-detail { color: #435764; font-size: .9rem; margin-top: 18px; }
  .stage-detail p { margin: 0; }
  .md .stage-detail app-link { color: #175d82; }
  .rebac-approaches { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 16px; padding: 4px; border: 1px solid #cbd8e1; border-radius: 8px; }
  .rebac-approaches label { position: relative; flex: 1; cursor: pointer; }
  .rebac-approaches input { position: absolute; opacity: 0; width: 1px; height: 1px; }
  .rebac-approaches span { display: block; padding: 8px 6px; border-radius: 5px; color: #435764; font-size: .85rem; font-weight: 600; text-align: center; }
  .rebac-approaches input:checked + span { background: #175d82; color: #fff; }
  .rebac-approaches input:focus-visible + span { outline: 3px solid #175d82; outline-offset: 2px; }
  .rebac-approaches label:hover span { box-shadow: inset 0 0 0 1px #175d82; }
  .stage-code {
    overflow-x: auto;
    background: #1d1f21;
    border-radius: 7px;
    padding: 18px;
  }
  .stage-code:focus-visible { outline: 3px solid #175d82; outline-offset: 3px; }
  .stage-code pre { overflow: visible; margin: 0; }
  .stage-code .hljs {
    overflow: visible;
    box-shadow: none;
    padding: 0;
    font-size: .8rem;
    line-height: 1.65;
    white-space: pre;
    overflow-wrap: normal;
    min-height: 18.15em;
  }
  .hljs-comment { color: #9aa6b2; }
  @media (min-width: 768px) {
    .stage-layout { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 28px; }
    .stage-code { padding: 20px; }
    .stage-heading .eyebrow { margin-bottom: 8px; }
  }
`];class $e extends ${constructor(){super(),this.label="",this._selected=0,this._stages=[]}firstUpdated(){this._readStages()}_readStages(){this._stages=Array.from(this.querySelectorAll(":scope > section")),this._select(Math.min(this._selected,Math.max(0,this._stages.length-1)))}_select(e,t=!1){this._selected=e,this._stages.forEach((i,r)=>{i.toggleAttribute("data-active",r===e),i.hidden=r!==e,i.inert=r!==e,i.setAttribute("aria-hidden",String(r!==e))}),t&&this.updateComplete.then(()=>this.shadowRoot.getElementById(`stage-${e}`)?.focus())}_activateStage(e,t=!1){this._select(e,t)}_onKeydown(e){if(!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;e.preventDefault();let i=this._selected;e.key==="ArrowRight"&&(i=(i+1)%this._stages.length),e.key==="ArrowLeft"&&(i=(i-1+this._stages.length)%this._stages.length),e.key==="Home"&&(i=0),e.key==="End"&&(i=this._stages.length-1),this._activateStage(i,!0)}render(){return f`
      <div role="tablist" aria-label="${this.label}" @keydown="${this._onKeydown}">
        ${this._stages.map((e,t)=>f`
          <button type="button" role="tab" id="stage-${t}"
            aria-selected="${this._selected===t}" aria-controls="stage-panel"
            tabindex="${this._selected===t?0:-1}"
            @click="${()=>this._activateStage(t)}">
            <span class="number" aria-hidden="true">0${t+1}</span>
            <span>${e.dataset.title}</span>
          </button>
        `)}
      </div>
      <div id="stage-panel" role="tabpanel" tabindex="0" aria-labelledby="stage-${this._selected}">
        <slot @slotchange="${this._readStages}"></slot>
      </div>
    `}}_($e,"cName","authorization-timeline"),_($e,"properties",{label:{type:String},_selected:{type:Number},_stages:{type:Array}});$e.styles=S`
  :host { display: block; min-width: 0; margin: 12px 0; }
  [role="tablist"] { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0; }
  button { position: relative; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; background: transparent; border: 0; padding: 10px 1px 12px; color: #526575; font: inherit; font-size: clamp(.75rem, 2.7vw, .85rem); font-weight: 600; line-height: 1.3; cursor: pointer; }
  button > span:last-child { max-width: 100%; text-wrap: balance; }
  button::before { content: ''; position: absolute; top: 25px; left: 0; width: 100%; height: 2px; background: #becfd9; }
  button:first-child::before { left: 50%; width: 50%; }
  button:last-child::before { width: 50%; }
  .number { position: relative; z-index: 1; display: grid; place-items: center; width: 30px; height: 30px; border: 2px solid #becfd9; border-radius: 50%; background: #fff; color: #526575; font: 600 .75rem/1 monospace; }
  [aria-selected="true"] { color: #175d82; }
  [aria-selected="true"] .number { background: #175d82; border-color: #175d82; color: #fff; }
  button:hover .number { border-color: #175d82; }
  button:focus-visible, [role="tabpanel"]:focus-visible { outline: 3px solid #175d82; outline-offset: -3px; border-radius: 6px; }
  [role="tabpanel"] { background: #eff4f7; border: 1px solid #cbd8e1; border-radius: 10px; padding: 14px; }
  slot { display: grid; }
  ::slotted(section) {
    grid-area: 1 / 1;
    display: none;
    pointer-events: none;
    min-width: 0;
  }
  ::slotted(section[data-active]) {
    display: block;
    pointer-events: auto;
  }
  @media (min-width: 768px) {
    :host { min-width: auto; margin: 28px 0 16px; }
    button { min-width: auto; font-size: .95rem; gap: 10px; padding: 16px 4px 20px; }
    button > span:last-child { max-width: none; text-wrap: wrap; }
    .number { width: 36px; height: 36px; }
    button::before { top: 34px; }
    [role="tabpanel"] { padding: clamp(18px, 3vw, 32px); }
  }
`;const Rt="casl:analytics-consent",Un=1,xr=180*24*60*60*1e3,yt=new Set;let ln=!1,z=null;function Hn(){try{const n=JSON.parse(localStorage.getItem(Rt)),e=Date.now()-n?.timestamp;return n?.version===Un&&["accepted","rejected"].includes(n.choice)&&e>=0&&e<xr?n.choice:null}catch{return null}}let H=Hn();function _r(){return H}function Wn(){z||(window.caslAnalyticsBeforeSend=(n,e)=>H==="accepted"?e:!1,z=document.createElement("script"),z.src="https://cloud.umami.is/script.js",z.defer=!0,z.dataset.websiteId="a67936cd-6691-41c2-ac9d-ebcd54f50acc",z.dataset.beforeSend="caslAnalyticsBeforeSend",z.addEventListener("error",()=>{z.remove(),z=null},{once:!0}),document.head.appendChild(z))}function Kn(n){const e=H==="accepted"&&z;H=n,yt.forEach(t=>t(H)),H==="accepted"?Wn():e&&window.location.reload()}function kr(){ln||(ln=!0,H==="accepted"&&Wn(),window.addEventListener("storage",n=>{(n.key===Rt||n.key===null)&&Kn(Hn())}))}function Sr(n){if(["accepted","rejected"].includes(n)){try{localStorage.setItem(Rt,JSON.stringify({version:Un,choice:n,timestamp:Date.now()}))}catch{}Kn(n)}}function Ar(n){return yt.add(n),()=>yt.delete(n)}function Er(){window.dispatchEvent(new Event("analytics-preferences"))}function Zn(n,e){H==="accepted"&&window.umami?.track(n,e)}class Te extends ${constructor(){super(),this._open=_r()===null,this._show=()=>{for(this._returnFocus=document.activeElement;this._returnFocus?.shadowRoot?.activeElement;)this._returnFocus=this._returnFocus.shadowRoot.activeElement;this._open=!0,this.updateComplete.then(()=>this.shadowRoot.querySelector("button")?.focus())}}connectedCallback(){super.connectedCallback(),this._unobserve=Ar(e=>{this._open=e===null}),window.addEventListener("analytics-preferences",this._show)}disconnectedCallback(){this._unobserve(),window.removeEventListener("analytics-preferences",this._show),super.disconnectedCallback()}_choose(e){Sr(e),this._returnFocus?.focus()}render(){return this._open?f`
      <section role="region" aria-labelledby="consent-title">
        <div>
          <h2 id="consent-title">${v("analyticsConsent.title")}</h2>
          <p>${v("analyticsConsent.description")} <app-link to="privacy">${v("menu.privacy")}</app-link></p>
        </div>
        <div class="actions">
          <button type="button" class="reject-btn" @click="${()=>this._choose("rejected")}">${v("analyticsConsent.reject")}</button>
          <button type="button" class="accept-btn" @click="${()=>this._choose("accepted")}">${v("analyticsConsent.accept")}</button>
        </div>
      </section>
    `:f``}}_(Te,"cName","analytics-consent"),_(Te,"properties",{_open:{state:!0}});Te.styles=S`
  :host { position: fixed; bottom: 16px; left: 16px; right: 16px; z-index: 100; }
  section { display: flex; align-items: center; gap: 24px; max-width: 1000px; margin: auto; padding: 20px; border: 1px solid #bdccd6; border-radius: 12px; background: #fff; color: #202428; box-shadow: 0 4px 24px #0003; }
  h2 { font-size: 1.1rem; margin: 0 0 8px; }
  p { margin: 0; line-height: 1.5; }
  app-link { color: #175d82; text-decoration: underline; }
  .actions { display: flex; gap: 12px; flex-shrink: 0; }
  button {
    padding: 12px 16px;
    border: 1px solid #202428;
    border-radius: 6px;
    background-color: #202428;
    color: #fff;
    font: inherit;
    cursor: pointer;
  }
  .accept-btn:hover {
    background-color: #34383C;
  }
  .reject-btn {
    background-color: #fff;
    color: #202428;
  }
  .reject-btn:hover { background: #eff4f7; }
  button:focus-visible { outline: 3px solid #175d82; outline-offset: 3px; }

  @media (max-width: 767px) {
    section { flex-direction: column; align-items: stretch; gap: 16px; padding: 16px; max-height: calc(100dvh - 64px); overflow: auto; }
    .actions { flex-wrap: wrap; }
    button { flex: 1; }
  }
`;/**
 * @license
 * Copyright (c) 2018 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */const cn=new WeakMap,dn=fe(n=>e=>{if(!(e instanceof Q))throw new Error("cache can only be used in text bindings");let t=cn.get(e);t===void 0&&(t=new WeakMap,cn.set(e,t));const i=e.value;if(i instanceof _e)if(n instanceof ke&&i.template===e.options.templateFactory(n)){e.setValue(n);return}else{let r=t.get(i.template);r===void 0&&(r={instance:i,nodes:document.createDocumentFragment()},t.set(i.template,r)),_i(r.nodes,e.startNode.nextSibling,e.endNode)}if(n instanceof ke){const r=e.options.templateFactory(n),o=t.get(r);o!==void 0&&(e.setValue(o.nodes),e.commit(),e.value=o.instance)}e.setValue(n)});var Cr=[{name:"learn",route:!1,children:[{heading:"docs"},{name:"guide",page:"guide/intro"},{name:"api"},{name:"examples",url:"https://github.com/stalniy/casl-examples"},{name:"cookbook",page:"cookbook/intro"}]},{name:"ecosystem",route:!1,children:[{heading:"packages"},{name:"pkg-prisma",page:"package/casl-prisma"},{name:"pkg-mongoose",page:"package/casl-mongoose"},{name:"pkg-angular",page:"package/casl-angular"},{name:"pkg-react",page:"package/casl-react"},{name:"pkg-vue",page:"package/casl-vue"},{name:"pkg-aurelia",page:"package/casl-aurelia"},{heading:"help"},{name:"questions",url:"https://stackoverflow.com/questions/tagged/casl"},{name:"chat",url:"https://github.com/stalniy/casl/discussions"},{heading:"news"},{name:"tweeter",url:"https://x.com/sergiy_stotskiy"},{name:"blog",url:"https://sstotskiy.medium.com"}]},{name:"consulting",url:"https://casl.js.org/en/consulting",rel:"noopener noreferrer"},{name:"about",route:!1,children:[{name:"privacy",url:"https://casl.js.org/en/privacy",rel:"noopener noreferrer"}]},{name:"support",route:!1,children:[{name:"support-casl"},{name:"support-ukraine",url:"https://prytulafoundation.org/en/home/support_page",rel:"noopener noreferrer"}]}],$r=[{icon:"github",label:"GitHub",url:"https://github.com/stalniy/casl"},{icon:"x",label:"X",url:"https://x.com/sergiy_stotskiy"},{icon:"medium",label:"Medium",url:"https://sstotskiy.medium.com"}];const wt={items:Cr,social:$r};var Tr=function(n,e){return n.methods.pathname(e)};function Ir(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var ne={exports:{}};ne.exports=ei;ne.exports.parse=Mt;ne.exports.compile=Nr;ne.exports.tokensToFunction=Yn;ne.exports.tokensToRegExp=Jn;var Xn="/",Qn="./",Fr=new RegExp(["(\\\\.)","(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?"].join("|"),"g");function Mt(n,e){for(var t=[],i=0,r=0,o="",a=e&&e.delimiter||Xn,l=e&&e.delimiters||Qn,s=!1,c;(c=Fr.exec(n))!==null;){var u=c[0],d=c[1],p=c.index;if(o+=n.slice(r,p),r=p+u.length,d){o+=d[1],s=!0;continue}var m="",g=n[r],h=c[2],k=c[3],w=c[4],b=c[5];if(!s&&o.length){var y=o.length-1;l.indexOf(o[y])>-1&&(m=o[y],o=o.slice(0,y))}o&&(t.push(o),o="",s=!1);var A=m!==""&&g!==void 0&&g!==m,E=b==="+"||b==="*",L=b==="?"||b==="*",P=m||a,K=k||w;t.push({name:h||i++,prefix:m,delimiter:P,optional:L,repeat:E,partial:A,pattern:K?Or(K):"[^"+B(P)+"]+?"})}return(o||r<n.length)&&t.push(o+n.substr(r)),t}function Nr(n,e){return Yn(Mt(n,e))}function Yn(n){for(var e=new Array(n.length),t=0;t<n.length;t++)typeof n[t]=="object"&&(e[t]=new RegExp("^(?:"+n[t].pattern+")$"));return function(i,r){for(var o="",a=r&&r.encode||encodeURIComponent,l=0;l<n.length;l++){var s=n[l];if(typeof s=="string"){o+=s;continue}var c=i?i[s.name]:void 0,u;if(Array.isArray(c)){if(!s.repeat)throw new TypeError('Expected "'+s.name+'" to not repeat, but got array');if(c.length===0){if(s.optional)continue;throw new TypeError('Expected "'+s.name+'" to not be empty')}for(var d=0;d<c.length;d++){if(u=a(c[d],s),!e[l].test(u))throw new TypeError('Expected all "'+s.name+'" to match "'+s.pattern+'"');o+=(d===0?s.prefix:s.delimiter)+u}continue}if(typeof c=="string"||typeof c=="number"||typeof c=="boolean"){if(u=a(String(c),s),!e[l].test(u))throw new TypeError('Expected "'+s.name+'" to match "'+s.pattern+'", but got "'+u+'"');o+=s.prefix+u;continue}if(s.optional){s.partial&&(o+=s.prefix);continue}throw new TypeError('Expected "'+s.name+'" to be '+(s.repeat?"an array":"a string"))}return o}}function B(n){return n.replace(/([.+*?=^!:${}()[\]|/\\])/g,"\\$1")}function Or(n){return n.replace(/([=!:$/()])/g,"\\$1")}function Gn(n){return n&&n.sensitive?"":"i"}function jr(n,e){if(!e)return n;var t=n.source.match(/\((?!\?)/g);if(t)for(var i=0;i<t.length;i++)e.push({name:i,prefix:null,delimiter:null,optional:!1,repeat:!1,partial:!1,pattern:null});return n}function Lr(n,e,t){for(var i=[],r=0;r<n.length;r++)i.push(ei(n[r],e,t).source);return new RegExp("(?:"+i.join("|")+")",Gn(t))}function Pr(n,e,t){return Jn(Mt(n,t),e,t)}function Jn(n,e,t){t=t||{};for(var i=t.strict,r=t.start!==!1,o=t.end!==!1,a=B(t.delimiter||Xn),l=t.delimiters||Qn,s=[].concat(t.endsWith||[]).map(B).concat("$").join("|"),c=r?"^":"",u=n.length===0,d=0;d<n.length;d++){var p=n[d];if(typeof p=="string")c+=B(p),u=d===n.length-1&&l.indexOf(p[p.length-1])>-1;else{var m=p.repeat?"(?:"+p.pattern+")(?:"+B(p.delimiter)+"(?:"+p.pattern+"))*":p.pattern;e&&e.push(p),p.optional?p.partial?c+=B(p.prefix)+"("+m+")?":c+="(?:"+B(p.prefix)+"("+m+"))?":c+=B(p.prefix)+"("+m+")"}}return o?(i||(c+="(?:"+a+")?"),c+=s==="$"?"$":"(?="+s+")"):(i||(c+="(?:"+a+"(?="+s+"))?"),u||(c+="(?="+a+"|"+s+")")),new RegExp(c,Gn(t))}function ei(n,e,t){return n instanceof RegExp?jr(n,e):Array.isArray(n)?Lr(n,e,t):Pr(n,e,t)}var zr=ne.exports;const un=Ir(zr);var Rr=function(n){return typeof n.methods.resolve<"u"},xt=function(n){return"externalURL"in n},Mr=function(n,e){if(xt(n))return n;var t=n.name,i=n.params,r=n.query,o=n.hash,a=n.state,l="url"in n?n.url:e.url({name:t,params:i,query:r,hash:o});return{name:t,params:i,query:r,hash:o,state:a,url:l}},qr=function(n,e,t,i,r){var o=t||{},a=o.resolved,l=a===void 0?null:a,s=o.error,c=s===void 0?null:s,u={data:void 0,body:void 0,meta:void 0};for(var d in e)u[d]=e[d];if(!n.methods.respond)return u;var p=n.methods.respond({resolved:l,error:c,match:e,external:r});return p&&(u.meta=p.meta,u.body=p.body,u.data=p.data,p.redirect&&(u.redirect=Mr(p.redirect,i))),u},Dr=function(n,e,t){var i,r;t===void 0&&(t={});var o=(i=t.history,i===void 0?{}:i),a=t.sideEffects,l=t.external,s=(r=t.invisibleRedirects,r===void 0?!1:r),c,u,d,p,m,g=[],h=[],k=[],w,b,y=function(){w=void 0,b=void 0},A=function(){w&&w(),y()},E=function(){b&&b(),y()},L=function(x,C){return w=x,b=C,y},P=function(){m&&(m=void 0,g.forEach(function(x){x()}))},K=function(x){h.forEach(function(C){C(x)})},Y=function(x){k.splice(0).forEach(function(C){C(x)}),a&&a.forEach(function(C){C(x)})},ve=function(x,C){if(!x.redirect||!s||xt(x.redirect)){d=x,p=C;var I={response:x,navigation:C,router:u};K(I),Y(I)}x.redirect!==void 0&&!xt(x.redirect)&&c.navigate(x.redirect,"replace")},be=function(x,C,I,j,q){P(),I.finish();var M=qr(x,C,q,u,l);E(),ve(M,j)},yi=function(){g.length&&m===void 0&&(m=function(){c.cancel(),P(),A()},g.forEach(function(x){x(m)}))};return c=n(function(x){var C={action:x.action,previous:d},I=e.match(x.location);if(!I){x.finish(),E();return}var j=I.route,q=I.match;Rr(j)?(yi(),j.methods.resolve(q,l).then(function(M){return{resolved:M,error:null}},function(M){return{error:M,resolved:null}}).then(function(M){x.cancelled||be(j,q,x,C,M)})):be(j,q,x,C,null)},o),u={route:e.route,history:c,external:l,observe:function(x,C){var I,j=(I=(C||{}).initial,I===void 0?!0:I);return h.push(x),d&&j&&x({response:d,navigation:p,router:u}),function(){h=h.filter(function(q){return q!==x})}},once:function(x,C){var I,j=(I=(C||{}).initial,I===void 0?!0:I);d&&j?x({response:d,navigation:p,router:u}):k.push(x)},cancel:function(x){return g.push(x),function(){g=g.filter(function(C){return C!==x})}},url:function(x){var C=x.name,I=x.params,j=x.hash,q=x.query,M;if(C){var Qt=u.route(C);Qt&&(M=Tr(Qt,I))}return c.url({pathname:M,hash:j,query:q})},navigate:function(x){A();var C=x.url,I=x.state,j=x.method;if(c.navigate({url:C,state:I},j),x.cancelled||x.finished)return L(x.cancelled,x.finished)},current:function(){return{response:d,navigation:p}},destroy:function(){c.destroy()}},c.current(),u},_t=function(n){return n.charAt(0)==="/"?n:"/"+n},Vr=function(n){return n.charAt(n.length-1)==="/"?n:n+"/"},Br=function(n,e){return Vr(n)+e},ti=function(n,e,t){t===void 0&&(t={path:"",keys:[]});var i=_t(Br(t.path,n.path)),r=n.pathOptions||{},o=r.match,a=o===void 0?{}:o,l=r.compile,s=l===void 0?{}:l,c=a.end==null||a.end;n.children&&n.children.length&&(a.end=!1);var u=[],d=un(_t(n.path),u,a),p=u.map(function(E){return E.name});t.keys.length&&(p=t.keys.concat(p));var m=[],g=[];if(n.children)for(var h=0,k=n.children;h<k.length;h++){var w=k[h],b=ti(w,e,{path:i,keys:p});m.push(b),g.push(b.public)}var y=un.compile(i),A={public:{name:n.name,keys:p,parent:void 0,children:g,methods:{resolve:n.resolve,respond:n.respond,pathname:function(E){return y(E,s)}},extra:n.extra},matching:{re:d,keys:u,exact:c,parsers:n.params||{},children:m}};return e[n.name]=A.public,m.length&&m.forEach(function(E){E.public.parent=A.public}),A},ni=function(n,e){var t=n.matching,i=t.re,r=t.children,o=t.exact,a=i.exec(e);if(!a)return[];var l=a[0],s=a.slice(1),c=[{route:n,parsed:s}],u=e.slice(l.length);if(!r.length||u==="")return c;for(var d=_t(u),p=0,m=r;p<m.length;p++){var g=m[p],h=ni(g,d);if(h.length)return c.concat(h)}return o?[]:c},Ur=function(n,e){for(var t=n[n.length-1].route.public,i={},r=0,o=n;r<o.length;r++)for(var a=o[r],l=a.route,s=a.parsed,c=l.matching,u=c.keys,d=c.parsers,p=0,m=s.length;p<m;p++){var g=u[p].name,h=d[g]||decodeURIComponent;s[p]!==void 0&&(i[g]=h(s[p]))}return{route:t,match:{location:e,name:t.name,params:i}}},Hr=function(n){var e={},t=n.map(function(i){return ti(i,e)});return{match:function(i){for(var r=0,o=t;r<o.length;r++){var a=o[r],l=ni(a,i.pathname);if(l.length)return Ur(l,i)}},route:function(i){return e[i]}}};function pn(n,e){return n?n.indexOf(e)===0?n:e+n:""}function Wr(n){return n||""}function Kr(n){return n||""}function Zr(n){n===void 0&&(n={});var e=n.query,t=e===void 0?{}:e,i=t.parse,r=i===void 0?Wr:i,o=t.stringify,a=o===void 0?Kr:o,l=n.base;return{location:function(s,c){var u=s.url,d=s.state;if(u===""||u.charAt(0)==="#"){c||(c={pathname:"/",hash:"",query:r()});var p={pathname:c.pathname,hash:u.charAt(0)==="#"?u.substring(1):c.hash,query:c.query};return d&&(p.state=d),p}var m=u.indexOf("#"),g;m!==-1?(g=u.substring(m+1),u=u.substring(0,m)):g="";var h=u.indexOf("?"),k;h!==-1&&(k=u.substring(h+1),u=u.substring(0,h));var w=r(k),b=l?l.remove(u):u;b===""&&(b="/");var y={hash:g,query:w,pathname:b};return d&&(y.state=d),y},keyed:function(s,c){return s.key=c,s},stringify:function(s){if(typeof s=="string"){var c=s.charAt(0);return c==="#"||c==="?"?s:l?l.add(s):s}var u=s.pathname!==void 0?l?l.add(s.pathname):s.pathname:"";return u+pn(a(s.query),"?")+pn(s.hash,"#")}}}function Xr(){var n=0;return{major:function(e){return e&&(n=e[0]+1),[n++,0]},minor:function(e){return[e[0],e[1]+1]}}}function Qr(n){var e=n.responseHandler,t=n.utils,i=n.keygen,r=n.current,o=n.push,a=n.replace,l;function s(g,h,k,w){var b={location:g,action:h,finish:function(){l===b&&(k(),l=void 0)},cancel:function(y){l===b&&(w(y),b.cancelled=!0,l=void 0)},cancelled:!1};return b}function c(g){l=g,e(g)}function u(g){l&&(l.cancel(g),l=void 0)}function d(g,h){var k=r(),w=t.location(g,k);switch(h){case"anchor":return t.stringify(w)===t.stringify(k)?p(w):m(w);case"push":return m(w);case"replace":return p(w);default:throw new Error("Invalid navigation type: "+h)}}function p(g){var h=t.keyed(g,i.minor(r().key));return s(h,"replace",a.finish(h),a.cancel)}function m(g){var h=t.keyed(g,i.major(r().key));return s(h,"push",o.finish(h),o.cancel)}return{prepare:d,emitNavigation:c,createNavigation:s,cancelPending:u}}function Yr(){}function Gr(){var n;return{confirmNavigation:function(e,t,i){n?n(e,t,i||Yr):t()},confirm:function(e){n=e||null}}}function Jr(n,e){return new RegExp("^"+e+"(\\/|\\?|#|$)","i").test(n)}function eo(n,e){if(n.charAt(0)!=="/"||n.charAt(n.length-1)==="/")throw new Error('The base segment "'+n+'" is not valid. The "base" option must begin with a forward slash and end with a non-forward slash character.');var t={},i=t.emptyRoot,r=i===void 0?!1:i,o=t.strict,a=o===void 0?!1:o;return{add:function(l){if(r){if(l==="/")return n;if(l.startsWith("/?")||l.startsWith("/#"))return""+n+l.substr(1)}else if(l.charAt(0)==="?"||l.charAt(0)==="#")return l;return""+n+l},remove:function(l){if(l==="")return"";var s=Jr(l,n);if(!s){if(a)throw new Error('Expected a string that begins with "'+n+'", but received "'+l+'".');return l}if(l===n){if(a&&!r)throw new Error('Received string "'+n+'", which is the same as the base, but "emptyRoot" is not true.');return"/"}return l.substr(n.length)}}}function to(){return!!(window&&window.location)}function no(n){return n.state===void 0&&navigator.userAgent.indexOf("CriOS")===-1}function hn(){try{return window.history.state||{}}catch{return{}}}function ie(){}function io(n,e){if(e===void 0&&(e={}),!to())throw new Error("Cannot use @hickory/browser without a DOM");var t=Zr(e),i=Xr(),r=Gr(),o=r.confirm,a=r.confirmNavigation;function l(b){var y=window.location,A=y.pathname,E=y.search,L=y.hash,P=A+E+L,K=b||hn(),Y=K.key,ve=K.state;Y||(Y=i.major(),window.history.replaceState({key:Y,state:ve},"",P));var be=t.location({url:P,state:ve});return t.keyed(be,Y)}function s(b){return t.stringify(b)}var c=hn().key!==void 0?"pop":"push",u=Qr({responseHandler:n,utils:t,keygen:i,current:function(){return w.location},push:{finish:function(b){return function(){var y=s(b),A=b.key,E=b.state;try{window.history.pushState({key:A,state:E},"",y)}catch{window.location.assign(y)}w.location=b,c="push"}},cancel:ie},replace:{finish:function(b){return function(){var y=s(b),A=b.key,E=b.state;try{window.history.replaceState({key:A,state:E},"",y)}catch{window.location.replace(y)}w.location=b,c="replace"}},cancel:ie}}),d=u.emitNavigation,p=u.cancelPending,m=u.createNavigation,g=u.prepare,h=!1;function k(b){if(h){h=!1;return}if(!no(b)){p("pop");var y=l(b.state),A=w.location.key[0]-y.key[0],E=function(){h=!0,window.history.go(A)};a({to:y,from:w.location,action:"pop"},function(){d(m(y,"pop",function(){w.location=y,c="pop"},function(L){L!=="pop"&&E()}))},E)}}window.addEventListener("popstate",k,!1);var w={location:l(),current:function(){d(m(w.location,c,ie,ie))},url:s,navigate:function(b,y){y===void 0&&(y="anchor");var A=g(b,y);p(A.action),a({to:A.location,from:w.location,action:A.action},function(){d(A)})},go:function(b){window.history.go(b)},confirm:o,cancel:function(){p()},destroy:function(){window.removeEventListener("popstate",k),d=ie}};return w}var ro=[{name:"home",path:":lang",restrictions:{lang:"en"},controller:"Home",sitemap:{priority:1,changefreq:"yearly",provider:"langs"},children:[{name:"api",path:"api/:id?",restrictions:{id:"[\\w/-]+"},controller:"Page",meta:{categories:["api"],ignoreIdPrefix:!0},sitemap:{priority:.7,changefreq:"monthly",provider:"pages"}},{name:"support-casl",path:"support-casljs",controller:"Page",sitemap:{priority:1,changefreq:"yearly",provider:"route"}},{name:"privacy",path:"privacy",controller:"Page",sitemap:{priority:.3,changefreq:"yearly",provider:"route"}},{name:"page",path:":id",restrictions:{id:"[\\w/-]+"},controller:"Page",meta:{encode:!1,categories:["guide","advanced","package","cookbook"]},sitemap:{priority:1,changefreq:"monthly",provider:"pages"}}]}];const oo={routes:ro};/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */var T=function(){return T=Object.assign||function(e){for(var t,i=1,r=arguments.length;i<r;i++){t=arguments[i];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e},T.apply(this,arguments)};function fn(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],i=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function F(n,e){var t=typeof Symbol=="function"&&n[Symbol.iterator];if(!t)return n;var i=t.call(n),r,o=[],a;try{for(;(e===void 0||e-- >0)&&!(r=i.next()).done;)o.push(r.value)}catch(l){a={error:l}}finally{try{r&&!r.done&&(t=i.return)&&t.call(i)}finally{if(a)throw a.error}}return o}function mn(){for(var n=[],e=0;e<arguments.length;e++)n=n.concat(F(arguments[e]));return n}var so="ENTRIES",ii="KEYS",ri="VALUES",O="",it=function(){function n(e,t){var i=e._tree,r=Object.keys(i);this.set=e,this._type=t,this._path=r.length>0?[{node:i,keys:r}]:[]}return n.prototype.next=function(){var e=this.dive();return this.backtrack(),e},n.prototype.dive=function(){if(this._path.length===0)return{done:!0,value:void 0};var e=V(this._path),t=e.node,i=e.keys;return V(i)===O?{done:!1,value:this.result()}:(this._path.push({node:t[V(i)],keys:Object.keys(t[V(i)])}),this.dive())},n.prototype.backtrack=function(){this._path.length!==0&&(V(this._path).keys.pop(),!(V(this._path).keys.length>0)&&(this._path.pop(),this.backtrack()))},n.prototype.key=function(){return this.set._prefix+this._path.map(function(e){var t=e.keys;return V(t)}).filter(function(e){return e!==O}).join("")},n.prototype.value=function(){return V(this._path).node[O]},n.prototype.result=function(){return this._type===ri?this.value():this._type===ii?this.key():[this.key(),this.value()]},n.prototype[Symbol.iterator]=function(){return this},n}(),V=function(n){return n[n.length-1]},ao=0,lo=1,rt=2,ot=3,co=function(n,e,t){for(var i=[{distance:0,i:0,key:"",node:n}],r={},o=[],a=function(){var l=i.pop(),s=l.node,c=l.distance,u=l.key,d=l.i,p=l.edit;Object.keys(s).forEach(function(m){if(m===O){var g=c+(e.length-d),h=F(r[u]||[null,1/0],2),k=h[1];g<=t&&g<k&&(r[u]=[s[m],g])}else uo(e,m,t-c,d,p,o).forEach(function(w){var b=w.distance,y=w.i,A=w.edit;i.push({node:s[m],distance:c+b,key:u+m,i:y,edit:A})})})};i.length>0;)a();return r},uo=function(n,e,t,i,r,o){o.push({distance:0,ia:i,ib:0,edit:r});for(var a=[];o.length>0;){var l=o.pop(),s=l.distance,c=l.ia,u=l.ib,d=l.edit;if(u===e.length){a.push({distance:s,i:c,edit:d});continue}if(n[c]===e[u])o.push({distance:s,ia:c+1,ib:u+1,edit:ao});else{if(s>=t)continue;d!==rt&&o.push({distance:s+1,ia:c,ib:u+1,edit:ot}),c<n.length&&(d!==ot&&o.push({distance:s+1,ia:c+1,ib:u,edit:rt}),d!==ot&&d!==rt&&o.push({distance:s+1,ia:c+1,ib:u+1,edit:lo}))}}return a},st=function(){function n(e,t){e===void 0&&(e={}),t===void 0&&(t=""),this._tree=e,this._prefix=t}return n.prototype.atPrefix=function(e){var t;if(!e.startsWith(this._prefix))throw new Error("Mismatched prefix");var i=F(Ie(this._tree,e.slice(this._prefix.length)),2),r=i[0],o=i[1];if(r===void 0){var a=F(qt(o),2),l=a[0],s=a[1],c=Object.keys(l).find(function(u){return u!==O&&u.startsWith(s)});if(c!==void 0)return new n((t={},t[c.slice(s.length)]=l[c],t),e)}return new n(r||{},e)},n.prototype.clear=function(){delete this._size,this._tree={}},n.prototype.delete=function(e){return delete this._size,po(this._tree,e)},n.prototype.entries=function(){return new it(this,so)},n.prototype.forEach=function(e){var t,i;try{for(var r=fn(this),o=r.next();!o.done;o=r.next()){var a=F(o.value,2),l=a[0],s=a[1];e(l,s,this)}}catch(c){t={error:c}}finally{try{o&&!o.done&&(i=r.return)&&i.call(r)}finally{if(t)throw t.error}}},n.prototype.fuzzyGet=function(e,t){return co(this._tree,e,t)},n.prototype.get=function(e){var t=kt(this._tree,e);return t!==void 0?t[O]:void 0},n.prototype.has=function(e){var t=kt(this._tree,e);return t!==void 0&&t.hasOwnProperty(O)},n.prototype.keys=function(){return new it(this,ii)},n.prototype.set=function(e,t){if(typeof e!="string")throw new Error("key must be a string");delete this._size;var i=Fe(this._tree,e);return i[O]=t,this},Object.defineProperty(n.prototype,"size",{get:function(){var e=this;return this._size?this._size:(this._size=0,this.forEach(function(){e._size+=1}),this._size)},enumerable:!1,configurable:!0}),n.prototype.update=function(e,t){if(typeof e!="string")throw new Error("key must be a string");delete this._size;var i=Fe(this._tree,e);return i[O]=t(i[O]),this},n.prototype.values=function(){return new it(this,ri)},n.prototype[Symbol.iterator]=function(){return this.entries()},n.from=function(e){var t,i,r=new n;try{for(var o=fn(e),a=o.next();!a.done;a=o.next()){var l=F(a.value,2),s=l[0],c=l[1];r.set(s,c)}}catch(u){t={error:u}}finally{try{a&&!a.done&&(i=o.return)&&i.call(o)}finally{if(t)throw t.error}}return r},n.fromObject=function(e){return n.from(Object.entries(e))},n}(),Ie=function(n,e,t){if(t===void 0&&(t=[]),e.length===0||n==null)return[n,t];var i=Object.keys(n).find(function(r){return r!==O&&e.startsWith(r)});return i===void 0?(t.push([n,e]),Ie(void 0,"",t)):(t.push([n,i]),Ie(n[i],e.slice(i.length),t))},kt=function(n,e){if(e.length===0||n==null)return n;var t=Object.keys(n).find(function(i){return i!==O&&e.startsWith(i)});if(t!==void 0)return kt(n[t],e.slice(t.length))},Fe=function(n,e){var t;if(e.length===0||n==null)return n;var i=Object.keys(n).find(function(a){return a!==O&&e.startsWith(a)});if(i===void 0){var r=Object.keys(n).find(function(a){return a!==O&&a.startsWith(e[0])});if(r===void 0)n[e]={};else{var o=oi(e,r);return n[o]=(t={},t[r.slice(o.length)]=n[r],t),delete n[r],Fe(n[o],e.slice(o.length))}return n[e]}return Fe(n[i],e.slice(i.length))},oi=function(n,e,t,i,r){return t===void 0&&(t=0),i===void 0&&(i=Math.min(n.length,e.length)),r===void 0&&(r=""),t>=i||n[t]!==e[t]?r:oi(n,e,t+1,i,r+n[t])},po=function(n,e){var t=F(Ie(n,e),2),i=t[0],r=t[1];if(i!==void 0){delete i[O];var o=Object.keys(i);o.length===0&&si(r),o.length===1&&ho(r,o[0],i[o[0]])}},si=function(n){if(n.length!==0){var e=F(qt(n),2),t=e[0],i=e[1];delete t[i],Object.keys(t).length===0&&si(n.slice(0,-1))}},ho=function(n,e,t){if(n.length!==0){var i=F(qt(n),2),r=i[0],o=i[1];r[o+e]=t,delete r[o]}},qt=function(n){return n[n.length-1]},ye,Ne="or",fo="and",mo=function(){function n(e){if(e?.fields==null)throw new Error('MiniSearch: option "fields" must be provided');this._options=T(T(T({},lt),e),{searchOptions:T(T({},vn),e.searchOptions||{})}),this._index=new st,this._documentCount=0,this._documentIds={},this._fieldIds={},this._fieldLength={},this._averageFieldLength={},this._nextId=0,this._storedFields={},this.addFields(this._options.fields)}return n.prototype.add=function(e){var t=this,i=this._options,r=i.extractField,o=i.tokenize,a=i.processTerm,l=i.fields,s=i.idField,c=r(e,s);if(c==null)throw new Error('MiniSearch: document does not have ID field "'+s+'"');var u=this.addDocumentId(c);this.saveStoredFields(u,e),l.forEach(function(d){var p=r(e,d);if(p!=null){var m=o(p.toString(),d);t.addFieldLength(u,t._fieldIds[d],t.documentCount-1,m.length),m.forEach(function(g){var h=a(g,d);h&&t.addTerm(t._fieldIds[d],u,h)})}})},n.prototype.addAll=function(e){var t=this;e.forEach(function(i){return t.add(i)})},n.prototype.addAllAsync=function(e,t){var i=this;t===void 0&&(t={});var r=t.chunkSize,o=r===void 0?10:r,a={chunk:[],promise:Promise.resolve()},l=e.reduce(function(u,d,p){var m=u.chunk,g=u.promise;return m.push(d),(p+1)%o===0?{chunk:[],promise:g.then(function(){return new Promise(function(h){return setTimeout(h,0)})}).then(function(){return i.addAll(m)})}:{chunk:m,promise:g}},a),s=l.chunk,c=l.promise;return c.then(function(){return i.addAll(s)})},n.prototype.remove=function(e){var t=this,i=this._options,r=i.tokenize,o=i.processTerm,a=i.extractField,l=i.fields,s=i.idField,c=a(e,s);if(c==null)throw new Error('MiniSearch: document does not have ID field "'+s+'"');var u=F(Object.entries(this._documentIds).find(function(p){var m=F(p,2);m[0];var g=m[1];return c===g})||[],1),d=u[0];if(d==null)throw new Error("MiniSearch: cannot remove document with ID "+c+": it is not in the index");l.forEach(function(p){var m=a(e,p);if(m!=null){var g=r(m.toString(),p);g.forEach(function(h){var k=o(h,p);k&&t.removeTerm(t._fieldIds[p],d,k)})}}),delete this._storedFields[d],delete this._documentIds[d],this._documentCount-=1},n.prototype.removeAll=function(e){var t=this;if(e)e.forEach(function(i){return t.remove(i)});else{if(arguments.length>0)throw new Error("Expected documents to be present. Omit the argument to remove all documents.");this._index=new st,this._documentCount=0,this._documentIds={},this._fieldLength={},this._averageFieldLength={},this._storedFields={},this._nextId=0}},n.prototype.search=function(e,t){var i=this;t===void 0&&(t={});var r=this._options,o=r.tokenize,a=r.processTerm,l=r.searchOptions,s=T(T({tokenize:o,processTerm:a},l),t),c=s.tokenize,u=s.processTerm,d=c(e).map(function(h){return u(h)}).filter(function(h){return!!h}),p=d.map(bo(s)),m=p.map(function(h){return i.executeQuery(h,s)}),g=this.combineResults(m,s.combineWith);return Object.entries(g).reduce(function(h,k){var w=F(k,2),b=w[0],y=w[1],A=y.score,E=y.match,L=y.terms,P={id:i._documentIds[b],terms:yo(L),score:A,match:E};return Object.assign(P,i._storedFields[b]),(s.filter==null||s.filter(P))&&h.push(P),h},[]).sort(function(h,k){var w=h.score,b=k.score;return w<b?1:-1})},n.prototype.autoSuggest=function(e,t){t===void 0&&(t={}),t=T(T({},wo),t);var i=this.search(e,t).reduce(function(r,o){var a=o.score,l=o.terms,s=l.join(" ");return r[s]==null?r[s]={score:a,terms:l,count:1}:(r[s].score+=a,r[s].count+=1),r},{});return Object.entries(i).map(function(r){var o=F(r,2),a=o[0],l=o[1],s=l.score,c=l.terms,u=l.count;return{suggestion:a,terms:c,score:s/u}}).sort(function(r,o){var a=r.score,l=o.score;return a<l?1:-1})},Object.defineProperty(n.prototype,"documentCount",{get:function(){return this._documentCount},enumerable:!1,configurable:!0}),n.loadJSON=function(e,t){if(t==null)throw new Error("MiniSearch: loadJSON should be given the same options used when serializing the index");return n.loadJS(JSON.parse(e),t)},n.getDefault=function(e){if(lt.hasOwnProperty(e))return at(lt,e);throw new Error('MiniSearch: unknown option "'+e+'"')},n.loadJS=function(e,t){var i=e.index,r=e.documentCount,o=e.nextId,a=e.documentIds,l=e.fieldIds,s=e.fieldLength,c=e.averageFieldLength,u=e.storedFields,d=new n(t);return d._index=new st(i._tree,i._prefix),d._documentCount=r,d._nextId=o,d._documentIds=a,d._fieldIds=l,d._fieldLength=s,d._averageFieldLength=c,d._fieldIds=l,d._storedFields=u||{},d},n.prototype.executeQuery=function(e,t){var i=this,r=T(T({},this._options.searchOptions),t),o=(r.fields||this._options.fields).reduce(function(h,k){var w;return T(T({},h),(w={},w[k]=at(h,k)||1,w))},r.boost||{}),a=r.boostDocument,l=r.weights,s=T(T({},vn.weights),l),c=s.fuzzy,u=s.prefix,d=this.termResults(e.term,o,a,this._index.get(e.term));if(!e.fuzzy&&!e.prefix)return d;var p=[d];if(e.prefix&&this._index.atPrefix(e.term).forEach(function(h,k){var w=.3*(h.length-e.term.length)/h.length;p.push(i.termResults(h,o,a,k,u,w))}),e.fuzzy){var m=e.fuzzy===!0?.2:e.fuzzy,g=m<1?Math.round(e.term.length*m):m;Object.entries(this._index.fuzzyGet(e.term,g)).forEach(function(h){var k=F(h,2),w=k[0],b=F(k[1],2),y=b[0],A=b[1],E=A/w.length;p.push(i.termResults(w,o,a,y,c,E))})}return p.reduce(gn[Ne],{})},n.prototype.combineResults=function(e,t){if(t===void 0&&(t=Ne),e.length===0)return{};var i=t.toLowerCase();return e.reduce(gn[i],null)||{}},n.prototype.toJSON=function(){return{index:this._index,documentCount:this._documentCount,nextId:this._nextId,documentIds:this._documentIds,fieldIds:this._fieldIds,fieldLength:this._fieldLength,averageFieldLength:this._averageFieldLength,storedFields:this._storedFields}},n.prototype.termResults=function(e,t,i,r,o,a){var l=this;return a===void 0&&(a=0),r==null?{}:Object.entries(t).reduce(function(s,c){var u=F(c,2),d=u[0],p=u[1],m=l._fieldIds[d],g=r[m]||{ds:{}},h=g.df,k=g.ds;return Object.entries(k).forEach(function(w){var b=F(w,2),y=b[0],A=b[1],E=i?i(l._documentIds[y],e):1;if(E){var L=l._fieldLength[y][m]/l._averageFieldLength[m];s[y]=s[y]||{score:0,match:{},terms:[]},s[y].terms.push(e),s[y].match[e]=at(s[y].match,e)||[],s[y].score+=E*vo(A,h,l._documentCount,L,p,a),s[y].match[e].push(d)}}),s},{})},n.prototype.addTerm=function(e,t,i){this._index.update(i,function(r){var o;r=r||{};var a=r[e]||{df:0,ds:{}};return a.ds[t]==null&&(a.df+=1),a.ds[t]=(a.ds[t]||0)+1,T(T({},r),(o={},o[e]=a,o))})},n.prototype.removeTerm=function(e,t,i){var r=this;if(!this._index.has(i)){this.warnDocumentChanged(t,e,i);return}this._index.update(i,function(o){var a,l=o[e];if(l==null||l.ds[t]==null)return r.warnDocumentChanged(t,e,i),o;if(l.ds[t]<=1){if(l.df<=1)return delete o[e],o;l.df-=1}return l.ds[t]<=1?(delete l.ds[t],o):(l.ds[t]-=1,T(T({},o),(a={},a[e]=l,a)))}),Object.keys(this._index.get(i)).length===0&&this._index.delete(i)},n.prototype.warnDocumentChanged=function(e,t,i){if(!(console==null||console.warn==null)){var r=Object.entries(this._fieldIds).find(function(o){var a=F(o,2);a[0];var l=a[1];return l===t})[0];console.warn("MiniSearch: document with ID "+this._documentIds[e]+' has changed before removal: term "'+i+'" was not present in field "'+r+'". Removing a document after it has changed can corrupt the index!')}},n.prototype.addDocumentId=function(e){var t=this._nextId.toString(36);return this._documentIds[t]=e,this._documentCount+=1,this._nextId+=1,t},n.prototype.addFields=function(e){var t=this;e.forEach(function(i,r){t._fieldIds[i]=r})},n.prototype.addFieldLength=function(e,t,i,r){this._averageFieldLength[t]=this._averageFieldLength[t]||0;var o=this._averageFieldLength[t]*i+r;this._fieldLength[e]=this._fieldLength[e]||{},this._fieldLength[e][t]=r,this._averageFieldLength[t]=o/(i+1)},n.prototype.saveStoredFields=function(e,t){var i=this,r=this._options,o=r.storeFields,a=r.extractField;o==null||o.length===0||(this._storedFields[e]=this._storedFields[e]||{},o.forEach(function(l){var s=a(t,l);s!==void 0&&(i._storedFields[e][l]=s)}))},n}(),at=function(n,e){return Object.prototype.hasOwnProperty.call(n,e)?n[e]:void 0},gn=(ye={},ye[Ne]=function(n,e){return Object.entries(e).reduce(function(t,i){var r,o=F(i,2),a=o[0],l=o[1],s=l.score,c=l.match,u=l.terms;return t[a]==null?t[a]={score:s,match:c,terms:u}:(t[a].score+=s,t[a].score*=1.5,(r=t[a].terms).push.apply(r,mn(u)),Object.assign(t[a].match,c)),t},n||{})},ye[fo]=function(n,e){return n==null?e:Object.entries(e).reduce(function(t,i){var r=F(i,2),o=r[0],a=r[1],l=a.score,s=a.match,c=a.terms;return n[o]===void 0||(t[o]=t[o]||{},t[o].score=n[o].score+l,t[o].match=T(T({},n[o].match),s),t[o].terms=mn(n[o].terms,c)),t},{})},ye),go=function(n,e,t){return n*Math.log(t/e)},vo=function(n,e,t,i,r,o){var a=r/(1+.333*r*o);return a*go(n,e,t)/i},bo=function(n){return function(e,t,i){var r=typeof n.fuzzy=="function"?n.fuzzy(e,t,i):n.fuzzy||!1,o=typeof n.prefix=="function"?n.prefix(e,t,i):n.prefix===!0;return{term:e,fuzzy:r,prefix:o}}},yo=function(n){return n.filter(function(e,t,i){return i.indexOf(e)===t})},lt={idField:"id",extractField:function(n,e){return n[e]},tokenize:function(n,e){return n.split(xo)},processTerm:function(n,e){return n.toLowerCase()},fields:void 0,searchOptions:void 0,storeFields:[]},vn={combineWith:Ne,prefix:!1,fuzzy:!1,boost:{},weights:{fuzzy:.9,prefix:.75}},wo={prefix:function(n,e,t){return e===t.length-1}},xo=/[\n\r -#%-*,-/:;?@[-\]_{}\u00A0\u00A1\u00A7\u00AB\u00B6\u00B7\u00BB\u00BF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061E\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u1680\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2000-\u200A\u2010-\u2029\u202F-\u2043\u2045-\u2051\u2053-\u205F\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u3000-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]+/u;function _o(n){return Object.assign(new Error(n),{code:"NOT_FOUND"})}function ko(n,e){switch(e){case"summary":return n.meta?n.meta.description:null;case"headings":return n[e].map(t=>t.title).join(" ");default:return n[e]}}const So={extractField:ko,fields:["title","headings","summary"],searchOptions:{boost:{title:2}}};function Ao(n){const e={};return n.terms.forEach(t=>{const i=new RegExp(`(${t})`,"gi");n.match[t].forEach(r=>{const o=n.doc[r];if(typeof o=="string")e[r]=o.replace(i,"<mark>$1</mark>");else if(r==="headings"){const a=o.reduce((l,s)=>(s.title.toLowerCase().includes(t)&&l.push({id:s.id,title:s.title.replace(i,"<mark>$1</mark>")}),l),[]);e[r]=a.length?a:null}})}),e}class Eo{constructor({pages:e,summaries:t,searchIndexes:i}){this._pages=e,this._summaries=t,this._searchIndexes=i,this._loadSearchIndex=ee(this._loadSearchIndex),this._getSummary=ee(this._getSummary),this._getItems=ee(this._getItems),this.byCategories=ee(this.byCategories),this.load=ee(this.load)}async load(e,t){const i=this._pages[e][t];if(!i)throw _o(`Page with ${t} is not found`);return(await le(i)).body}async _getSummary(e){return(await le(this._summaries[e])).body}async _getItems(e,t=null){const i=await this.byCategories(e,t);return Object.keys(i).reduce((r,o)=>r.concat(i[o]),[])}async getNearestFor(e,t,i=null){const r=await this._getItems(e,i),o=r.findIndex(s=>s.id===t);if(o===-1)return[];const a=o-1,l=o+1;return[a<0?void 0:r[a],l>=r.length?void 0:r[l]]}async byCategories(e,t=null){const{items:i}=await this._getSummary(e),r={};return i.forEach(o=>{o.categories.forEach(a=>{r[a]=r[a]||[],r[a].push(o)})}),Array.isArray(t)?t.reduce((o,a)=>(o[a]=r[a],o),{}):r}async at(e,t){const{items:i}=await this._getSummary(e);return i[t]}async _loadSearchIndex(e){const t=this._searchIndexes[e],i=await le(t);return mo.loadJS(i.body,So)}async search(e,t,i){const[r,o]=await Promise.all([this._loadSearchIndex(e),this._getSummary(e)]);return r.search(t,i).slice(0,15).map(a=>{const[l]=o.byId[a.id];return a.doc=o.items[l],a.hints=Ao(a),a})}}var Co={en:{notfound:"/assets/notfound.en-D3L7oOYD.json",privacy:"/assets/privacy.en-DY4N7lkn.json","support-casljs":"/assets/support-casljs.en-hTjAtRgz.json","api/casl-ability-extra":"/assets/api/casl-ability-extra.en-BPj9dZDC.json","api/casl-ability":"/assets/api/casl-ability.en-2Um5gWlh.json","advanced/ability-inheritance":"/assets/advanced/ability-inheritance.en-rv3lmhuz.json","advanced/ability-to-database-query":"/assets/advanced/ability-to-database-query.en-Q4f97-6z.json","advanced/debugging-testing":"/assets/advanced/debugging-testing.en-CZvNK5Bw.json","advanced/typescript":"/assets/advanced/typescript.en-Dk5wzNzV.json","advanced/customize-ability":"/assets/advanced/customize-ability.en-DzVvr_I8.json","package/casl-aurelia":"/assets/package/casl-aurelia.en-CfinlayL.json","package/casl-angular":"/assets/package/casl-angular.en-CHWPMVi8.json","package/casl-prisma":"/assets/package/casl-prisma.en-3PS5XK3A.json","package/casl-mongoose":"/assets/package/casl-mongoose.en-BNoCycJb.json","package/casl-react":"/assets/package/casl-react.en-CBa9oajx.json","package/casl-vue":"/assets/package/casl-vue.en-CWrM9oQw.json","guide/conditions-in-depth":"/assets/guide/conditions-in-depth.en-F4Cw4YNk.json","guide/define-aliases":"/assets/guide/define-aliases.en-Dp-cKZqi.json","guide/define-rules":"/assets/guide/define-rules.en-Cyp9qD7M.json","guide/install":"/assets/guide/install.en-BaFAdsFy.json","guide/intro":"/assets/guide/intro.en-Ck7gMM7H.json","guide/restricting-fields":"/assets/guide/restricting-fields.en-n56o7cSB.json","guide/subject-type-detection":"/assets/guide/subject-type-detection.en-CRNWRboA.json","cookbook/cache-rules":"/assets/cookbook/cache-rules.en-D8Wdy4EA.json","cookbook/intro":"/assets/cookbook/intro.en-CdYKdEd7.json","cookbook/roles-with-persisted-permissions":"/assets/cookbook/roles-with-persisted-permissions.en-DBMmb0dK.json","cookbook/less-confusing-can-api":"/assets/cookbook/less-confusing-can-api.en-CpifXud1.json","cookbook/claim-authorization":"/assets/cookbook/claim-authorization.en-2YYKAWwH.json","cookbook/roles-with-static-permissions":"/assets/cookbook/roles-with-static-permissions.en-CYOla32w.json"}},$o={en:"/assets/content_pages_summaries.en-BfhPopzz.json"},To={en:"/assets/content_pages_searchIndexes.en-RtYrbt9N.json"};const Io=Object.freeze(Object.defineProperty({__proto__:null,pages:Co,searchIndexes:To,summaries:$o},Symbol.toStringTag,{value:"Module"})),Fo={page:new Eo(Io)},Dt=n=>{const e=Fo[n];if(!e)throw new TypeError(`Unknown content loader "${n}".`);return e};function No(n){if(n.code==="NOT_FOUND")return{body:f`<app-page name="notfound"></app-page>`};throw n}async function Oo(n,e){if(!e.categories)return n.at(e.lang,0);const t=await n.byCategories(e.lang,e.categories),i=e.categories.find(r=>t[r].length);return t[i][0]}const jo=n=>n,Lo=(n=jo)=>async e=>{const t=n(e),i=Dt("page");if(t.id)t.id.endsWith("/")?t.redirectTo=t.id.slice(0,-1):[t.page,t.byCategories,t.nav]=await Promise.all([i.load(t.lang,t.id),t.categories.length?i.byCategories(t.lang,t.categories):null,i.getNearestFor(t.lang,t.id,t.categories)]);else{const r=await Oo(i,t);t.redirectTo=r.id}return t},Po=n=>({match:e,error:t,resolved:i})=>t?No(t):i.redirectTo?{redirect:{name:"page",params:{id:i.redirectTo,lang:e.params.lang}}}:{body:n(i,e.params)},zo=Po(n=>({main:f`
    <app-page name="${n.id}" .nav="${n.nav}"></app-page>
  `,sidebar:n.byCategories?f`<pages-by-categories .items="${n.byCategories}"></pages-by-categories>`:null}));function Ro(n){return n?JSON.parse(`{"${n.replace(/&/g,'","').replace(/=/g,'":"')}"}`):{}}function Mo(n){return n?Object.keys(n).reduce((e,t)=>(e.push(`${t}=${n[t]}`),e),[]).join("&"):""}const qo=Object.freeze(Object.defineProperty({__proto__:null,parse:Ro,stringify:Mo},Symbol.toStringTag,{value:"Module"}));function Do(n){return n.restrictions?n.path.replace(/:([\w_-]+)(\?)?/g,(e,t,i="")=>{const r=n.restrictions[t];return r?`:${t}(${r})${i}`:t+i}):n.path}function ai(n,e){return n.map(t=>{const i=e[t.controller];if(!i)throw new Error(`Did you forget to specify controller for route "${t.name}"?`);const r={name:t.name,path:Do(t),...i(t)};return t.meta&&t.meta.encode===!1&&(r.pathOptions={compile:{encode:o=>o}}),t.children&&(r.children=ai(t.children,e)),r})}function Vo(n,e){let t=!1;const i=n.replace(/:([\w_-]+)\??/g,(r,o)=>((!e[o]||e[o]==="undefined")&&(t=!0),e[o]));return t?null:i}const Bo=ai(oo.routes,{Home:()=>({respond:()=>({body:{main:f`<home-page></home-page>`}})}),Page(n){const e=n.meta?n.meta.categories:[];return{resolve:Lo(({params:t})=>({...t,categories:e,id:Vo(n.path,t)})),respond:zo}}}).concat({name:"notFound",path:"(.*)",respond({match:n}){const{pathname:e}=n.location,t=e.indexOf("/",1),i=t===-1?e.slice(1):e.slice(1,t),{search:r,hash:o}=window.location;return Ee.includes(i)?{body:f`<app-page name="notfound"></app-page>`}:{redirect:{url:`/${Dn}${e}${r}${o}`}}}}),N=Dr(io,Hr(Bo),{history:{base:eo(me.baseUrl),query:qo}}),Uo=N.url;N.url=n=>{const e={lang:ge(),...n.params};return Uo({...n,params:e})};"scrollRestoration"in window.history&&(window.history.scrollRestoration="manual");const bn=window.visualViewport||window;function Ho(n,e){const t=window.matchMedia(n),i=()=>e(t.matches);return bn.addEventListener("resize",i),i(),()=>bn.removeEventListener("resize",i)}function Wo(){const n=document.createElement("div");return Object.assign(n.style,{position:"fixed",right:"10px",bottom:"10px",zIndex:50,width:"320px"}),document.body.appendChild(n),n}class Oe extends ${constructor(){super(),this._route=null,this._notificationsRoot=null,this._menu=null,this._isMobile=!1,this.ready=!1,this._unwatch=[]}connectedCallback(){super.connectedCallback(),this._unwatch.push(N.observe(e=>{this._route=e.response,this._closeMenu()},{initial:!0})),this._unwatch.push(Ho("(min-width: 768px)",e=>this._isMobile=!e)),document.addEventListener("keypress",e=>{e.ctrlKey&&e.shiftKey&&e.keyCode===22&&console.log("2b29830")},!1)}disconnectedCallback(){super.disconnectedCallback(),this._unwatch.forEach(e=>e())}updated(){this._menu=this._menu||this.shadowRoot.querySelector("menu-drawer")}_toggleMenu(){this._menu&&this._menu.toggle()}_closeMenu(){this._menu&&this._menu.close()}notify(e,t={}){const i=document.createElement("app-notification");i.message=e,typeof t.onClick=="function"&&i.addEventListener("click",t.onClick,!1),this._notificationsRoot=this._notificationsRoot||Wo(),this._notificationsRoot.appendChild(i)}_renderDrawerMenu(e){return this._isMobile?f`
      ${e}
      <h3>${v("menu.root")}</h3>
      <app-menu .items="${wt.items}" expanded></app-menu>
      <app-social-links></app-social-links>
    `:null}_getLayout(e){return this._route.name==="home"?"":this._isMobile?"col-1":e?"col-2":"col-1"}render(){if(!this._route||!this.ready)return null;const{body:e}=this._route,t=e.sidebar?dn(e.sidebar):"";return f`
      <menu-drawer ?disabled="${!this._isMobile}">
        <div slot="menu">${this._renderDrawerMenu(t)}</div>
        <app-root
          theme="${this._isMobile?"mobile":"default"}"
          layout="${this._getLayout(!!t)}"
          .menu="${wt}"
          @toggle-menu="${this._toggleMenu}"
        >
          <div slot="aside">${t}</div>
          ${dn(e.main||e)}
        </app-root>
      </menu-drawer>
      <analytics-consent></analytics-consent>
    `}}_(Oe,"cName","casl-docs"),_(Oe,"properties",{ready:{type:Boolean},_isMobile:{type:Boolean},_route:{type:Object}});Oe.styles=[S`
    :host {
      display: block;
    }

    app-social-links {
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid #e3e3e3;
    }

    .stop-war {
      position: fixed;
      z-index: 1000;
      top: 5px;
      right: 5px;
    }
  `];class je extends ${constructor(){super(),this.theme="default",this.menu=null,this.layout=""}render(){return f`
      <app-header theme="${this.theme}" .menu="${this.menu}"></app-header>
      <section class="content ${this.layout==="col-2"?"row":this.layout}">
        <aside>
          <div class="aside">
            <slot name="aside"></slot>
          </div>
        </aside>
        <main><slot></slot></main>
      </section>
      <app-footer></app-footer>
    `}}_(je,"cName","app-root"),_(je,"properties",{theme:{type:String},layout:{type:String},menu:{type:Object}});je.styles=[Lt,S`
    :host {
      display: block;
    }

    app-header {
      position: relative;
      position: sticky;
      top: 0;
      z-index: 10;
      background: rgba(255, 255, 255, 0.9);
      box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 2px 0px;
    }

    .row > main,
    .col-1 > main {
      min-width: 0;
      padding-left: 10px;
      padding-right: 10px;
    }

    .aside,
    main {
      padding-bottom: 30px;
    }

    aside {
      display: none;
    }

    @media (min-width: 768px) {
      .aside {
        position: sticky;
        top: 54px;
        height: calc(100vh - 132px);
        overflow-y: auto;
        padding-top: 2rem;
      }

      .row > aside {
        display: block;
        flex-basis: 260px;
        max-width: 260px;
        min-width: 200px;
        padding-left: 20px;
        box-shadow: rgba(0, 0, 0, 0.1) 1px -1px 2px 0px;
      }

      .row > main {
        flex-basis: 80%;
        margin: 0 auto;
        max-width: 800px;
      }
    }
  `];class Vt extends ${constructor(){super(...arguments);_(this,"year",new Date().getFullYear())}render(){return f`
      <p class="copyright md">${W("copyright",{year:this.year})}</p>
      <p><app-link to="privacy">${v("menu.privacy")}</app-link> · <button type="button" @click="${Er}">${v("analyticsConsent.settings")}</button></p>
    `}}_(Vt,"cName","app-footer");Vt.styles=[Qe,S`
    :host {
      --app-footer-background: #838385;
      --app-footer-text-color: #fff;
      --app-footer-text-size: 13px;

      display: block;
      padding: 40px 0;
      background-color: #303846;
      font-size: var(--app-footer-text-size);
      text-align: center;
      color: var(--app-footer-text-color);
    }

    .copyright {
      white-space: pre-line;
    }

    button {
      background: transparent;
      border: 0;
      padding: 8px;
      color: inherit;
      font: inherit;
      text-decoration: underline;
      cursor: pointer;
    }

    button:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: 2px;
    }
  `];const Ko="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwAQMAAABtzGvEAAAABlBMVEVMaXF1dXW6QQOmAAAAAXRSTlMAQObYZgAAABZJREFUeNpjoAVg/g8EB7BSg9sUygEATXU49WmTHjIAAAAASUVORK5CYII=";class Le extends ${constructor(){super(),this.theme="default",this.menu={items:[]}}_emitToggleMenu(){this.dispatchEvent(new CustomEvent("toggle-menu",{bubbles:!0,composed:!0}))}_renderControls(){return this.theme==="default"?f`
        <div class="controls row align-center">
          <app-quick-search></app-quick-search>
          <app-menu .items="${this.menu.items}"></app-menu>
          <app-social-links></app-social-links>
        </div>
      `:f`
      <app-quick-search ?compact="${this.theme==="mobile"}"></app-quick-search>
    `}_renderMenuToggler(){return this.theme!=="mobile"?null:f`
      <button type="button" class="menu-toggle" @click="${this._emitToggleMenu}">
        <img src="${Ko}" width="24">
      </button>
    `}render(){return f`
      <header>
        <div class="header container">
          ${this._renderMenuToggler()}
          <div>
            <app-link to="home" class="logo">${v("name")}</app-link>
            <versions-select></versions-select>
          </div>
          ${this._renderControls()}
        </div>
      </header>
      <!-- <app-lang-picker></app-lang-picker> -->
    `}}_(Le,"cName","app-header"),_(Le,"properties",{menu:{type:Object},theme:{type:String}});Le.styles=[Lt,S`
    :host {
      display: block;
    }

    app-link {
      color: #000;
      text-decoration: none;
    }

    .header {
      position: relative;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      padding: 0 10px 0 1rem;
    }

    .controls {
      flex-wrap: wrap;
      justify-content: flex-end;
      max-width: 100%;
    }

    .logo {
      padding-top: 4px;
      line-height: 1;
      font-weight: bold;
      font-size: 2rem;
      font-family: "Stardos Stencil", "Helvetica Neue", Arial, sans-serif;
      vertical-align: middle;
    }

    .logo:hover {
      border-bottom-color: transparent;
    }

    app-social-links {
      margin-left: 16px;
      padding-left: 12px;
      border-left: 1px solid #e3e3e3;
    }

    .menu-toggle {
      position: absolute;
      left: 0;
      background: transparent;
      border: 0;
      cursor: pointer;
    }

    .menu-toggle:focus {
      outline: none;
    }

    app-menu {
      margin-left: 10px;
    }

    app-quick-search {
      position: absolute;
      right: 10px;
    }

    versions-select {
      vertical-align: middle;
      margin-left: -5px;
    }

    @media (min-width: 768px) and (max-width: 1023px) {
      app-menu {
        --app-menu-item-margin: 5px;
      }

      app-social-links {
        margin-left: 8px;
        padding-left: 8px;
      }
    }

    @media (min-width: 768px) {
      .header {
        justify-content: space-between;
      }

      .logo {
        font-size: 3rem;
      }

      app-quick-search {
        position: static;
      }

      versions-select {
        vertical-align: top;
        margin-left: -10px;
      }
    }
  `];class Pe extends ${constructor(){super(),this.to="",this.active=!1,this.query=null,this.params=null,this.hash="",this.nav=!1,this._url=null,this._unwatchRouter=null}_isActive(){const e=this._getUrl(),{pathname:t}=window.location;return e.length>t.length?!1:e===t||t.startsWith(e)}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this._navigate.bind(this),!1),this.nav&&(this._unwatchRouter=N.observe(()=>{this.active=this._isActive()},{initial:!0}))}disconnectedCallback(){super.disconnectedCallback(),this._unwatchRouter&&this._unwatchRouter()}update(e){const t=["to","query","params","hash"].some(i=>e.has(i));if((this._url===null||t)&&(this._url=this._generateUrl()),this.nav&&e.has("active")){const i=this.active?"add":"remove";this.classList[i]("active")}return super.update(e)}_getUrl(){return this._url=this._url||this._generateUrl(),this._url}_generateUrl(){return N.url({name:this.to,hash:this.hash,params:this.params,query:this.query})}render(){return f`
      <a itemprop="url" href="${this._url}">
        <slot></slot>
      </a>
    `}_navigate(e){e.ctrlKey||(e.preventDefault(),N.navigate({url:this._url}))}}_(Pe,"cName","app-link"),_(Pe,"properties",{to:{type:String},params:{type:Object},query:{type:Object},hash:{type:String},active:{type:Boolean},nav:{type:Boolean}});Pe.styles=S`
  :host {
    display: inline-block;
    vertical-align: baseline;
    text-decoration: none;
    cursor: pointer;
    border-bottom: 2px solid transparent;
  }

  :host(:hover),
  :host(.active) {
    border-bottom-color: #81a2be;
  }

  a {
    font-size: inherit;
    color: inherit;
    text-decoration: inherit;
  }

  a:hover {
    text-decoration: inherit;
  }

  a.active {
    color: var(--app-link-active-color);
  }
`;function Zo(n){if(n.heading)return f`<h4>${v(`menu.${n.heading}`)}</h4>`;const e=v(`menu.${n.name}`);return n.route===!1?f`<a class="link">${e}</a>`:n.url?f`<a href="${n.url}" target="_blank" rel="${n.rel||"nofollow"}">${e}</a>`:n.page?f`<app-link nav to="page" .params="${{id:n.page}}">${e}</app-link>`:f`<app-link nav to="${n.name}">${e}</app-link>`}class ze extends ${constructor(){super(),this.items=[]}render(){return f`
      <nav
        role="navigation"
        itemscope
        itemtype="http://schema.org/SiteNavigationElement"
      >
        ${this._renderNav(this.items,"nav")}
      </nav>
    `}_renderNav(e,t){const i=e.map(r=>f`
      <li class="${r.children?"menu-item-dropdown":"menu-item"}">
        ${Zo(r)}
        ${this._renderItemNav(r)}
      </li>
    `);return f`<ul class="${t}">${i}</ul>`}_renderItemNav({children:e}){return e?this._renderNav(e,`dropdown ${this.expanded?"":"expandable"}`):""}}_(ze,"cName","app-menu"),_(ze,"properties",{items:{type:Array},expanded:{type:Boolean}});ze.styles=S`
  :host {
    display: block;
  }

  ul {
    padding: 0;
    margin: 0;
  }

  .menu-item-dropdown, .menu-item {
    display: inline-block;
  }

  .menu-item-dropdown {
    position: relative;
    margin: 0 var(--app-menu-item-margin, 1rem);
  }

  .menu-item {
    margin: 0 var(--app-menu-item-margin, 1rem);
  }

  .menu-item-dropdown:hover .dropdown {
    display: block;
  }

  .dropdown.expandable {
    display: none;
    max-height: calc(100vh - 61px);
    overflow-y: auto;
    position: absolute;
    top: 100%;
    right: -15px;
    background-color: #fff;
    border: 1px solid #ddd;
    border-bottom-color: #ccc;
    border-radius: 4px;
  }

  .dropdown {
    box-sizing: border-box;
    padding: 10px 0;
    text-align: left;
    white-space: nowrap;
  }

  .dropdown li {
    display: block;
    margin: 0;
    line-height: 1.6rem;
  }

  .dropdown li > ul {
    padding-left: 0;
  }

  .dropdown li:first-child h4 {
    margin-top: 0;
    padding-top: 0;
    border-top: 0;
  }

  .dropdown a,
  .dropdown app-link,
  .dropdown h4 {
    padding: 0 24px 0 20px;
  }

  .dropdown h4 {
    margin: 0.45em 0 0;
    padding-top: 0.45rem;
    border-top: 1px solid #eee;
  }

  .menu-item-dropdown a,
  .menu-item-dropdown app-link {
    text-decoration: none;
  }

  .nav a,
  .nav app-link,
  .dropdown a,
  .dropdown app-link {
    display: block;
    color: #202428;
    text-decoration: none;
  }
  .nav a:hover,
  .nav app-link:hover,
  .nav app-link.active,
  .dropdown a:hover,
  .dropdown app-link:hover {
    color: #81a2be;
    border-bottom-color: transparent;
  }

  .link {
    display: block;
    cursor: pointer;
    line-height: 40px;
  }

  .link:after {
    display: inline-block;
    content: '';
    vertical-align: middle;
    margin-top: -1px;
    margin-left: 6px;
    width: 0;
    height: 0;
    border-left: 4px solid transparent;
    border-right: 4px solid transparent;
    border-top: 5px solid #4f5959;
  }

  @media(min-width: 768px) {
    ul {
      white-space: nowrap;
    }

    .menu-item-dropdown + .menu-item {
      margin-right: 0;
    }
  }
`;const Xo={github:f`
    <svg aria-labelledby="simpleicons-github-icon" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title id="simpleicons-github-icon" lang="en">GitHub icon</title><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path></svg>
  `,x:f`
    <svg aria-labelledby="simpleicons-x-icon" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title id="simpleicons-x-icon" lang="en">X icon</title><path fill="currentColor" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"></path></svg>
  `,medium:f`
    <svg aria-labelledby="simpleicons-medium-icon" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title id="simpleicons-medium-icon" lang="en">Medium icon</title><path fill="currentColor" d="M2.846 6.36c.03-.295-.083-.586-.303-.784l-2.24-2.7v-.403H7.26l5.378 11.795 4.728-11.795H24v.403l-1.917 1.837c-.165.126-.247.333-.213.538v13.5c-.034.204.048.41.213.537l1.87 1.837v.403h-9.41v-.403l1.937-1.882c.19-.19.19-.246.19-.538V7.794l-5.39 13.688h-.727L4.278 7.794v9.174c-.052.386.076.774.347 1.053l2.52 3.06v.402H0v-.403l2.52-3.06c.27-.278.39-.67.326-1.052V6.36z"></path></svg>
  `};class Bt extends ${render(){return f`
      <nav aria-label="Social links">
        ${wt.social.map(e=>f`
          <a href="${e.url}" target="_blank" rel="noopener noreferrer"
            aria-label="${e.label}" title="${e.label}">
            ${Xo[e.icon]}
          </a>
        `)}
      </nav>
    `}}_(Bt,"cName","app-social-links");Bt.styles=S`
  :host {
    display: block;
    flex-shrink: 0;
  }

  nav {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 40px;
    color: #67676c;
    text-decoration: none;
  }

  a:hover {
    color: #81a2be;
  }

  a:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -2px;
    border-radius: 4px;
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;class Re extends ${constructor(){super(),this.article=null,this.category=""}render(){const{article:e}=this,t=this.category||e.categories[0];return f`
      <time datetime="${e.createdAt}" itemprop="datePublished">
        ${br(e.createdAt)}
      </time>
      <span>
        ${v("article.author")}
        <span itemprop="author">${v(`article.authors.${e.author}`)}</span>
      </span>
      <slot name="more">
        <app-link to="${t}" hash="comments" .params="${e}">
          <i class="icon-comment"></i>${e.commentsCount||0}
        </app-link>
        <app-link to="${t}" .params="${e}" class="more">${v("article.readMore")}</app-link>
      </slot>
    `}}_(Re,"cName","app-article-details"),_(Re,"properties",{article:{type:Object,attribute:!1},category:{type:String}});Re.styles=[S`
    :host {
      margin-top: 10px;
      color: var(--app-article-details-color, #999);
      font-size: 11px;
    }

    :host > * {
      margin-right: 10px;
    }

    app-link {
      margin-right: 10px;
      color: var(--app-link-active-color);
    }

    app-link > [class^="icon-"] {
      margin-right: 5px;
    }
  `];function St(n){const e=n?`${n} - `:"";document.title=e+ce("name")}function li(n){let e=document.head.querySelector(`meta[name="${n}"]`);return e||(e=document.createElement("meta"),e.setAttribute("name",n),document.head.appendChild(e)),e}function X(n,e){if(typeof n=="object"){Object.keys(n).forEach(r=>X(r,n[r]));return}const t=ce(`meta.${n}`),i=Array.isArray(e)?e.concat(t).join(", "):e||t;li(n).setAttribute("content",i.replace(/[\n\r]+/g," "))}function Qo({response:n}){const e=document.documentElement;e.lang!==n.params.lang&&(e.lang=n.params.lang);const t=`meta.${n.name}`;mr(t)?(St(ce(`${t}.title`)),X("keywords",ce(`${t}.keywords`)),X("description",ce(`${t}.description`))):(St(),X("keywords"),X("description")),ci()}function Yo(n){const e=n.meta||{};St(n.title),X("keywords",e.keywords||""),X("description",e.description||""),ci()}const Go="share-buttons";let we;function ci(){window.__sharethis__&&(we??(we=document.getElementById(Go)),we.setAttribute("data-url",window.location.href),we.setAttribute("data-title",document.title),we.setAttribute("data-description",li("description").getAttribute("content")))}function At(n,e){const t=n.getElementById(e);if(!t)return;const i=85;t.scrollIntoView(!0),document.documentElement.scrollTop-=i}function Jo(n,e){let t=n;const i=3;let r=0;for(;t&&r<i;){if(t.tagName===e)return t;t=t.parentNode,r++}return null}function es(n,e){let t;if(e.tagName[0]==="H"&&e.id)t=e.id;else{const i=Jo(e,"A"),r=i?i.href.indexOf("#"):-1;r!==-1&&At(n,i.href.slice(r+1))}if(t){const{location:i}=N.current().response,r=`${i.pathname}${window.location.search}#${t}`;N.navigate({url:r}),At(n,t)}}function ts(n){const{hash:e}=N.current().response.location;e?At(n,e):window.scroll(0,0)}function ns(n,e){return Ft(Ot(n.content,e))}class Me extends Bn{constructor(){super(),this._page=null,this.nav=[],this.name=null,this.vars={},this.type="page",this.content=ns}connectedCallback(){super.connectedCallback(),this.shadowRoot.addEventListener("click",e=>{es(this.shadowRoot,e.target)},!1)}async updated(e){(this._page===null||e.has("name")||e.has("type"))&&await this.reload()}async reload(){this._page=await Dt(this.type).load(ge(),this.name),Yo(this._page),await this.updateComplete,ts(this.shadowRoot)}_renderNav(){const[e,t]=this.nav;return f`
      <app-page-nav pageType="${this.type}" .prev="${e}" .next="${t}"></app-page-nav>
    `}render(){return this._page?f`
      <article itemscope itemtype="http://schema.org/Article">
        <h1>${Ot(this._page.title)}</h1>
        <old-version-alert></old-version-alert>
        <div class="description md">${this.content(this._page,this.vars)}</div>
      </article>
      ${this.nav&&this.nav.length?this._renderNav():""}
    `:f``}}_(Me,"cName","app-page"),_(Me,"properties",{type:{type:String},name:{type:String},vars:{type:Object,attribute:!1},content:{type:Function,attribute:!1},nav:{type:Array},_page:{type:Object}});Me.styles=[yr,Qe,Pt,S`
    :host {
      display: block;
    }

    app-page-nav {
      margin-top: 20px;
    }
  `];class qe extends ${constructor(){super(),this.next=null,this.prev=null,this.pageType="page"}_linkTo(e){const t=this[e];return t?f`
      <app-link to="${this.pageType}" .params="${t}" class="${e}">
        ${t.title}
      </app-link>
    `:""}render(){return f`
      ${this._linkTo("prev")}
      ${this._linkTo("next")}
    `}}_(qe,"cName","app-page-nav"),_(qe,"properties",{next:{type:Object},prev:{type:Object},pageType:{type:String}});qe.styles=S`
  :host {
    display: block;
  }

  :host:after {
    display: table;
    clear: both;
    content: '';
  }

  app-link {
    color: #81a2be;
    text-decoration: none;
  }

  app-link:hover {
    border-bottom-color: transparent;
  }

  .next {
    float: right;
    margin-left: 30px;
  }

  .next:after,
  .prev:before {
    display: inline-block;
    vertical-align: middle;
    content: '⇢';
  }

  .prev:before {
    content: '⇠';
  }
`;const is="/v6/assets/casl-shield-Czvcyms2.png",rs=[{name:"Strapi",url:"https://strapi.io/"},{name:"Meshery",url:"https://meshery.io/"},{name:"Infisical",url:"https://infisical.com/"},{name:"Lightdash",url:"https://www.lightdash.com/"}],Ut=n=>{let e;return n?.adoptionEvidenceType==="projects"?e=f`
      <ul class="adoption-projects">
        ${rs.map((t,i)=>f`
          <li>
            ${i?f`<span aria-hidden="true">·</span>`:""}
            <a href="${t.url}" target="_blank" rel="noopener noreferrer">
              ${t.name}
            </a>
          </li>
        `)}
      </ul>
    `:e=f`
      <p class="adoption-description">${W("adoption.description")}</p>
      <p class="adoption-contribute">
        <a href="https://github.com/stalniy/casl/discussions/1307" target="_blank" rel="noopener noreferrer">
          ${v("adoption.contribute")}
          <span aria-hidden="true">→</span>
        </a>
      </p>
    `,f`
    <div class="adoption">
      <section aria-labelledby="adoption-title">
        <h2 id="adoption-title">${v("adoption.title")}</h2>
        <ul class="adoption-metrics">
          <li>
            <a href="https://github.com/stalniy/casl/network/dependents" target="_blank" rel="noopener noreferrer">
              <strong>100K+</strong>
              <span>${v("adoption.githubDependents")}</span>
            </a>
          </li>
          <li>
            <a href="https://www.npmjs.com/package/@casl/ability?activeTab=dependents" target="_blank" rel="noopener noreferrer">
              <strong>600+</strong>
              <span>${v("adoption.npmDependents")}</span>
            </a>
          </li>
        </ul>
      </section>
      <section aria-labelledby="adoption-projects-title">
        <h2 id="adoption-projects-title">${v("adoption.projectsTitle")}</h2>
        ${e}
      </section>
    </div>
  `};Ut.styles=S`
  .adoption {
    box-sizing: border-box;
    display: grid;
    grid-template-columns: minmax(0, 400px);
    align-items: start;
    gap: 1.5rem;
    max-width: 900px;
    margin: 0 auto;
    padding: 1.5rem 1rem;
    justify-content: center;
    text-align: center;
  }

  .adoption h2 {
    margin: 0 0 .5rem;
    color: #202428;
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.4;
  }

  .adoption-description {
    margin: 0;
  }

  .adoption .adoption-metrics {
    display: flex;
    flex-wrap: wrap;
    gap: .75rem 30px;
    margin: .75rem 0 0;
    justify-content: center;
  }

  .adoption-metrics a {
    display: flex;
    flex-direction: column;
    gap: .25rem;
    color: #506575;
    text-decoration: none;
  }

  .adoption-metrics span {
    color: #506575;
    font-size: .9375rem;
  }

  .adoption-metrics strong {
    color: #214e70;
    font-size: 2rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .adoption ul {
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .adoption .adoption-projects {
    display: flex;
    flex-wrap: wrap;
    column-gap: .625rem;
    color: #506575;
  }

  .adoption-projects li {
    display: flex;
    align-items: center;
    gap: .625rem;
  }

  .adoption-projects a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: #214e70;
    font-size: 1rem;
    font-weight: 400;
    text-decoration: none;
  }

  .adoption-contribute {
    font-size: .8125rem;
    margin: .375rem 0 0;
    color: #506575;
  }

  .adoption-contribute a {
    color: inherit;
  }

  .adoption-metrics a:hover span,
  .adoption-projects a:hover,
  .adoption-projects a:focus-visible,
  .adoption-contribute a:hover,
  .adoption-contribute a:focus-visible {
    color: #333;
    text-decoration: underline;
  }

  .adoption-metrics a:focus-visible,
  .adoption-projects a:focus-visible,
  .adoption-contribute a:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 3px;
  }

  @media (min-width: 768px) {
    .adoption {
      grid-template-columns: max-content minmax(0, 400px);
      column-gap: clamp(2rem, 5vw, 4rem);
      text-align: left;
    }

    .adoption .adoption-metrics {
      justify-content: flex-start;
    }
  }
`;const di=["isomorphic","versatile","declarative","typesafe","treeshakable"];function os(n){return f`
    <section class="feature">
      <h3>${v(`features.${n}.title`)}</h3>
      <p>${W(`features.${n}.description`)}</p>
    </section>
  `}const Ht=()=>f`
  <section class="features">${di.map(os)}</section>
`;Ht.styles=[S`
    .features {
      display: -ms-grid;
      display: grid;
      justify-content: center;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      -ms-grid-columns: ${jn(di.map(()=>"minmax(200px, 1fr)").join(" "))};
      column-gap: 1rem;
    }

    .feature {
      padding: 1rem 0;
    }

    .feature h3 {
      margin: 0 0 1rem;
      font-size: 1.4rem;
    }

    .feature p:last-child {
      margin-bottom: 0;
    }
  `];const ss="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2048%2048'%3e%3cpath%20fill='%2347a248'%20d='M24%203C18%2012%2011%2019%2011%2029c0%209%205.4%2015%2013%2016%207.6-1%2013-7%2013-16C37%2019%2030%2012%2024%203Z'/%3e%3cpath%20fill='none'%20stroke='%23e8f4e3'%20stroke-linecap='round'%20stroke-width='2'%20d='M24%2012v30'/%3e%3cpath%20fill='%236b8e3b'%20d='M23%2041h2v7h-2z'/%3e%3c/svg%3e",as="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2048%2048'%3e%3cpath%20fill='%232d3748'%20d='M20.5%203.5a3%203%200%200%201%204.8-.4L43%2025.8a3%203%200%200%201%20.5%202.8l-5.7%2015.2a3%203%200%200%201-2.3%201.9L8.4%2047a3%203%200%200%201-3.1-3.8L20.5%203.5Z'/%3e%3cpath%20fill='%23fff'%20d='m25%2011.5%2012.5%2018.1-20.8%2012.2L25%2011.5Z'/%3e%3cpath%20fill='%239cc3d9'%20d='m25%2011.5%2012.5%2018.1-9.3%201.6L25%2011.5Z'/%3e%3c/svg%3e",ls="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20160%20115'%3e%3cpath%20d='M104.554%206.06512C105.723%204.89121%20107.619%204.89122%20108.788%206.06513L157.883%2055.356C159.052%2056.5299%20159.052%2058.4332%20157.883%2059.6071L108.784%20108.902C107.615%20110.076%20105.719%20110.076%20104.55%20108.902L55.4553%2059.6114C54.2861%2058.4375%2054.2861%2056.5342%2055.4553%2055.3603L104.554%206.06512Z'%20fill='%232A004E'/%3e%3cpath%20d='M36.5814%2059.6262C35.4154%2058.4556%2035.4153%2056.5625%2036.5814%2055.3918L77.6636%2014.1471C79.0436%2012.7616%2078.7501%2010.4445%2077.0016%209.56884C69.8697%205.99732%2061.8462%203.95776%2053.3319%203.95776C23.8818%203.95776%200%2027.935%200%2057.509C0%2087.083%2023.8818%20111.06%2053.3319%20111.06C61.8445%20111.06%2069.8693%20109.019%2077.0015%20105.447C78.7501%20104.572%2079.0436%20102.254%2077.6634%20100.869L36.5814%2059.6262Z'%20fill='%23F14A00'/%3e%3c/svg%3e",cs="data:image/svg+xml,%3csvg%20width='160'%20height='160'%20viewBox='12%2041%20136%2078'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%20%3e%3crect%20width='9.63139'%20height='40.8516'%20rx='4.8157'%20transform='matrix(0.873028%200.48767%20-0.497212%200.867629%2043.4805%2067.3037)'%20fill='%2333421b'%20/%3e%3crect%20width='9.63139'%20height='40.8516'%20rx='4.8157'%20transform='matrix(0.873028%200.48767%20-0.497212%200.867629%2076.9395%2046.5342)'%20fill='%2333421b'%20/%3e%3crect%20width='9.63139'%20height='40.8516'%20rx='4.8157'%20transform='matrix(0.873028%200.48767%20-0.497212%200.867629%20128.424%2046.5352)'%20fill='%2333421b'%20/%3e%3crect%20width='9.63139'%20height='40.8516'%20rx='4.8157'%20transform='matrix(0.873028%200.48767%20-0.497212%200.867629%2094.957%2067.3037)'%20fill='%2333421b'%20/%3e%3c/svg%3e",ds="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+CiAgPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM2NzkxIiBzdHJva2Utd2lkdGg9IjIuNSI+CiAgICA8ZWxsaXBzZSBjeD0iMjQiIGN5PSIxMCIgcng9IjE3IiByeT0iNiIgZmlsbD0iI2Q1ZTlmNCIvPgogICAgPHBhdGggZD0iTTcgMTB2MjdjMCAzLjMgNy42IDYgMTcgNnMxNy0yLjcgMTctNlYxME03IDIzYzAgMy4zIDcuNiA2IDE3IDZzMTctMi43IDE3LTYiLz4KICA8L2c+CiAgPHRleHQgeD0iMjQiIHk9IjM4IiBmaWxsPSIjMjQ1YjgwIiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMSIgZm9udC13ZWlnaHQ9IjcwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U1FMPC90ZXh0Pgo8L3N2Zz4K",us="data:image/svg+xml,%3csvg%20role='img'%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3ctitle%3eSequelize%3c/title%3e%3cpath%20fill='%232379bd'%20d='M12.0264%200%201.5947%205.9922v12.0156L12.0264%2024l10.3789-5.9922V5.9922L12.0264%200zm-.0274%203.4844%207.4297%204.2266v8.5781l-7.4297%204.2266-7.3476-4.1817-.0801-8.623%207.4277-4.2266zm.0489.5898c-.9765.5627-1.9519%201.1274-2.9277%201.6914v.2539l2.6074%201.5234v.4824c.1355-.0781.2616-.1511.4023-.2324l.2559.1504v-.3359c.8844-.5068%201.8073-1.0412%202.5684-1.4805.0035-.1232.0027-.2534.0039-.373-.9703-.5596-1.9403-1.1197-2.9102-1.6797zM8.335%206.1387c-.9705.553-1.9312%201.1228-2.8926%201.6914v3.4023c.965.5553%201.9287%201.1127%202.8926%201.6699l.4023-.2324v-2.916c.8561-.4945%201.7522-1.0126%202.4902-1.4395v-.4843L8.335%206.1387zm7.4433.0879-2.8926%201.6699v.3379l2.6367%201.541v3.0664c.0854.0494.1705.0991.2559.1484l2.8926-1.6699V7.918l-2.8926-1.6914zm-3.6484%202.1445c-.9636.5584-1.9281%201.1151-2.8926%201.6719v3.4238c.965.5553%201.9287%201.1127%202.8926%201.6699l2.8926-1.6719v-3.4023l-2.8926-1.6914zm-6.1973%203.7227c-.1627.0962-.3275.1889-.4902.2852v3.4023c.9643.5571%201.9284%201.1145%202.8926%201.6719l.4023-.2324v-2.918c.1625-.0939.3086-.1787.4727-.2734-.1629-.0945-.3047-.1763-.4727-.2734v-.508l-.4023.2325c-.8251-.4771-1.6902-.976-2.4024-1.3867zm12.2481.0859-2.4023%201.3887c-.088-.0509-.1672-.0972-.2559-.1484v.334l-.4922.2852.4922.2871v3.0664c.0854.0494.1705.0991.2559.1484l2.8926-1.6719v-3.4023l-.4903-.2872zm-8.4688%202.1387c-.1581.0913-.3165.1821-.4746.2734v3.4238c.9637.5575%201.9282%201.1136%202.8926%201.6699l2.8926-1.6699v-3.4023l-.4902-.2871-2.4023%201.3887c-.8307-.4804-1.7013-.9829-2.4181-1.3965z'/%3e%3c/svg%3e",ps="/v6/assets/objection-DYnS4YL2.png",hs="/v6/assets/mikroorm-DghbuP-v.png",fs="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2048%2048'%3e%3cpath%20fill='%23dd0031'%20d='M24%202%203%209l3.3%2027L24%2046l17.7-10L45%209%2024%202Z'/%3e%3cpath%20fill='%23c3002f'%20d='M24%202v44l17.7-10L45%209%2024%202Z'/%3e%3cpath%20fill='%23fff'%20d='M24%208%2010.6%2037h5.3l2.7-6.6h10.8l2.7%206.6h5.3L24%208Zm0%2010.5%203.5%208.1h-7L24%2018.5Z'/%3e%3c/svg%3e",ms="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2048%2048'%3e%3cg%20fill='none'%20stroke='%2331b9d5'%20stroke-width='2.2'%3e%3cellipse%20cx='24'%20cy='24'%20rx='21'%20ry='8'/%3e%3cellipse%20cx='24'%20cy='24'%20rx='21'%20ry='8'%20transform='rotate(60%2024%2024)'/%3e%3cellipse%20cx='24'%20cy='24'%20rx='21'%20ry='8'%20transform='rotate(120%2024%2024)'/%3e%3c/g%3e%3ccircle%20cx='24'%20cy='24'%20r='3.5'%20fill='%2331b9d5'/%3e%3c/svg%3e",gs="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2048%2048'%3e%3cpath%20fill='%2341b883'%20d='M1%207h12l11%2018L35%207h12L24%2044%201%207Z'/%3e%3cpath%20fill='%2335495e'%20d='M13%207h8l3%205%203-5h8L24%2025%2013%207Z'/%3e%3c/svg%3e",vs="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2048%2048'%3e%3cpath%20fill='%23ff3e00'%20d='M32.8%202.5c-5.2-1.6-9.8-.2-14%203.7l-6.6%206.3c-3.7%203.5-5.3%207.8-4.1%2012.2.7%202.5%202.2%204.6%204.2%206.1-.7%205.3%201.9%2010.2%207.2%2012.2%205.2%202%2010.1.8%2014.3-3.2l6.5-6.2c3.7-3.5%205.3-7.9%204.1-12.2a13%2013%200%200%200-4.1-6.2c.7-5.4-2-10.4-7.5-12.2Z'/%3e%3cpath%20fill='none'%20stroke='%23fff'%20stroke-linecap='round'%20stroke-width='3.5'%20d='M32%2013c-2.7-2.4-5.5-2.3-8.1.1l-5.6%205.3c-2.1%202-1.9%204.1.7%205.4l9.1%204.5c2.6%201.3%202.8%203.4.7%205.4l-3.2%203c-2.6%202.4-5.4%202.5-8.1.1'/%3e%3c/svg%3e",de="https://github.com/stalniy/ucast/blob/main/packages/sql/README.md",bs=[{name:"MongoDB",icon:ss,page:"package/casl-mongoose"},{name:"Prisma",icon:as,page:"package/casl-prisma"},{name:"Drizzle",icon:cs,url:`${de}#drizzle-orm`},{name:"TypeORM",icon:ls,url:`${de}#typeorm`}],ys={name:"SQL",icon:ds},ws=[{name:"MikroORM",icon:hs,url:`${de}#mikroorm`},{name:"Sequelize",icon:us,url:`${de}#sequelize`},{name:"Objection.js",icon:ps,url:`${de}#objectionjs`}],xs=[{name:"Angular",icon:fs,page:"package/casl-angular"},{name:"React",icon:ms,page:"package/casl-react"},{name:"Vue",icon:gs,page:"package/casl-vue"},{name:"Svelte",icon:vs,url:"https://casl.js.org/v7/en/package/casl-svelte/"}];class De extends ${constructor(){super();_(this,"_onOutsidePointerDown",t=>{if(!this._sqlExpansion)return;const i=this.shadowRoot.querySelector(".sql-integration");t.composedPath().includes(i)||(this._sqlExpansion=null)});_(this,"_onEscape",t=>{t.key!=="Escape"||t.defaultPrevented||!this._sqlExpansion||(this.shadowRoot.activeElement?.closest(".sql-options")&&this.shadowRoot.querySelector(".link-toggle").focus(),this._sqlExpansion=null,t.preventDefault())});this._sqlExpansion=null}_onSqlPointerEnter(t){t.pointerType==="mouse"&&(clearTimeout(this._sqlHoverTimeout),this._sqlExpansion||(this._sqlExpansion="hover"))}_onSqlPointerLeave(t){if(t.pointerType!=="mouse"||this._sqlExpansion!=="hover")return;const i=t.currentTarget;this._sqlHoverTimeout=setTimeout(()=>{this._sqlExpansion==="hover"&&!i.matches(":focus-within")&&(this._sqlExpansion=null)},180)}_onSqlFocusOut(t){t.currentTarget.contains(t.relatedTarget)||(this._sqlExpansion=null)}_renderIntegrationContent(t,i=!1){return f`
      <img src="${t.icon}" width="28" height="28" alt="${t.name}">
      ${i?"":f`<span aria-hidden="true">${t.name}</span>`}
    `}_renderIntegration(t,i=!1){const r=()=>Zn("integration_docs_open",{technology:t.name}),o=this._renderIntegrationContent(t,i);return t.url?f`
      <a
        class="${i?"expanded-integration-link":"integration-link"}"
        href="${t.url}"
        title="${t.name}"
        @click="${r}"
      >${o}</a>
    `:f`
      <app-link
        class="integration-link"
        to="page"
        .params="${{id:t.page}}"
        title="${t.name}"
        @click="${r}"
      >${o}</app-link>
    `}_renderSqlIntegration(){const t=!!this._sqlExpansion;return f`
      <div
        class="sql-integration"
        @pointerenter="${this._onSqlPointerEnter}"
        @pointerleave="${this._onSqlPointerLeave}"
        @focusout="${this._onSqlFocusOut}"
      >
        <button
          type="button"
          class="integration-link link-toggle"
          aria-label="SQL integrations"
          aria-expanded="${t}"
          aria-controls="sql-options"
          @click="${()=>{this._sqlExpansion=this._sqlExpansion==="disclosure"?null:"disclosure"}}"
        >
          <div class="expandable-link-label">
            ${this._renderIntegrationContent(ys)}
            <svg
              width="10"
              height="10"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m3 4 3 3 3-3"/>
            </svg>
          </div>
        </button>
        <div class="sql-options" id="sql-options" ?hidden="${!t}">
          ${ws.map(i=>this._renderIntegration(i,!0))}
        </div>
      </div>
    `}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onEscape),window.addEventListener("pointerdown",this._onOutsidePointerDown),this._publishVersion=(this._publishVersion||0)+1,this._publishContentReady(this._publishVersion)}disconnectedCallback(){clearTimeout(this._sqlHoverTimeout),window.removeEventListener("keydown",this._onEscape),window.removeEventListener("pointerdown",this._onOutsidePointerDown),this._sqlExpansion=null,super.disconnectedCallback()}async _publishContentReady(t){await this.updateComplete,await Promise.all(Array.from(this.shadowRoot.querySelectorAll("app-link"),i=>i.updateComplete)),!(!this.isConnected||t!==this._publishVersion)&&this.dispatchEvent(new CustomEvent("content-ready",{bubbles:!0,composed:!0}))}render(){return f`
      <div class="bg">
        <header class="row wrap container main-row">
          <div class="col row wrap align-start main">
            <div class="col details">
              <div class="row hero-row">
                <img src="${is}" width="126" height="152" class="col col-fixed logo">
                <div class="hero">
                  <p class="eyebrow">${v("hero.heading")}</p>
                  <h1 class="hero-title">${v("hero.title")}</h1>
                  <p class="description">${v("hero.description")}</p>
                  <div class="buttons">
                    <app-link to="page" .params="${{id:"guide/intro"}}" class="btn btn-lg">
                      ${v("buttons.start")}
                    </app-link>
                    <why-casl-video></why-casl-video>
                    <div class="package-stats">
                      <github-button></github-button>
                      <npm-downloads-button></npm-downloads-button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col col-fixed col-example">
            <div class="example">${W("exampleCode")}</div>
            <nav class="integrations" aria-labelledby="integrations-label">
              <p class="integrations-label" id="integrations-label">${v("hero.integrations")}</p>
              ${bs.map(t=>this._renderIntegration(t))}
              ${this._renderSqlIntegration()}
              ${xs.map(t=>this._renderIntegration(t))}
            </nav>
          </div>
        </header>
      </div>
      ${Ut()}
      <section class="features-brand">
        <div class="container">
          <p class="eyebrow">POWERFUL PERMISSIONS. MINIMAL OVERHEAD</p>
          ${Ht()}
        </div>
      </section>
      <section class="capabilities container">
        <p class="eyebrow">${v("home.evolution.heading")}</p>
        <h2>${v("home.evolution.title")}</h2>
        <p class="capabilities-intro">${v("home.evolution.subtitle")}</p>
        <authorization-examples></authorization-examples>
        <p class="capabilities-note">${v("home.evolution.note")}</p>
      </section>
    `}}_(De,"cName","home-page"),_(De,"properties",{_sqlExpansion:{state:!0}});De.styles=[Lt,Vn,Ht.styles,Ut.styles,Pt,S`
    :host {
      display: block;
    }

    .bg {
      background: #fff;
      background: linear-gradient(90deg, #fff 0%, rgba(222,228,234,1) 41%, rgba(235,245,253,1) 60%, rgba(82,84,87,1) 100%);
    }

    header {
      justify-content: center;
      padding: 2rem 1rem;
    }

    .integrations {
      box-sizing: border-box;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr)) minmax(56px, 1.3fr) repeat(4, minmax(0, 1fr));
      padding: 5px 3px;
      border: 1px solid #d5e0e8;
      border-radius: 7px;
      background: #f1f5f8;
      margin: 0 auto;
    }

    .integrations-label {
      text-align: center;
      grid-column: 1 / -1;
      margin: 3px 8px 5px;
      color: #526575;
      font-size: .75rem;
      font-weight: 600;
    }

    .sql-integration + .integration-link {
      margin-left: 3px;
      border-left: 1px solid #c9d6df;
      border-radius: 0 5px 5px 0;
    }

    .integration-link {
      display: grid;
      justify-items: center;
      align-content: center;
      padding: 4px 0;
      border: 0;
      border-radius: 5px;
      color: #273849;
      text-align: center;
      text-decoration: none;
      font-size: 10px;
      font-weight: 600;
    }

    .integration-link img,
    .integration-link span {
      display: block;
      margin-inline: auto;
    }

    .integration-link span { margin-top: 3px; }

    .integrations img { object-fit: contain; }

    .integration-link:hover { background: #ddeaf2; }

    .integration-link:focus-visible,
    app-link.integration-link:focus-within,
    .expanded-integration-link:focus-visible {
      outline: 2px solid #175d82;
      outline-offset: -2px;
    }

    .sql-integration {
      position: relative;
      display: grid;
    }

    .link-toggle {
      background: transparent;
      font-family: inherit;
      cursor: pointer;
    }

    .expandable-link-label { position: relative; }

    .expandable-link-label svg {
      position: absolute;
      bottom: 1px;
      right: -8px;
      color: #526575;
    }

    .link-toggle[aria-expanded="true"] svg {
      transform: rotate(180deg);
    }

    .sql-options {
      position: absolute;
      z-index: 1;
      bottom: 100%;
      left: 50%;
    }

    /* Keep hover active across the gap between the SQL item and the arc. */
    .sql-options::before {
      position: absolute;
      bottom: -1px;
      left: -76px;
      width: 152px;
      height: 68px;
      clip-path: polygon(0 40%, 30% 0, 70% 0, 100% 40%, 77% 100%, 23% 100%);
      content: '';
    }

    .expanded-integration-link {
      --x: -51px;
      --y: -25px;
      position: absolute;
      display: grid;
      place-items: center;
      box-sizing: border-box;
      width: 44px;
      height: 44px;
      border: 1px solid #c9d6df;
      border-radius: 50%;
      background: #fff;
      color: #273849;
      box-shadow: 0 3px 8px #27384926;
      text-decoration: none;
      transform: translate(-50%, -50%) translate(var(--x), var(--y));
    }

    .expanded-integration-link:nth-child(2) {
      --x: 0px;
      --y: -53px;
      --delay: 25ms;
    }

    .expanded-integration-link:nth-child(3) {
      --x: 51px;
      --delay: 50ms;
    }

    .expanded-integration-link:nth-child(4) {
      --x: 51px;
      --y: 27px;
      --delay: 75ms;
    }

    .expanded-integration-link:hover { background: #edf5fa; }

    @media (prefers-reduced-motion: no-preference) {
      .expanded-integration-link { animation: expand-sql 150ms ease-out var(--delay, 0ms) backwards; }

      @keyframes expand-sql {
        from {
          opacity: 0;
          transform: translate(-50%, -50%) translateY(17px) scale(.65);
        }
      }
    }

    @media (max-width: 480px) {
      .integration-link { min-height: 36px; }
      .integration-link img { width: min(24px, 100%); height: 24px; }
      .integration-link span { display: none; }
    }

    .main {
      padding-top: 22px;
      text-align: center;
      justify-content: center;
    }

    .hero {
      margin-bottom: 1rem;
    }

    .hero-row {
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 20px;
    }

    .hero-title {
      font-size: clamp(30px, 3vw, 43px);
      line-height: 1.07;
      letter-spacing: -.055em;
      margin-bottom: 24px;
      font-weight: 650;
      color: #214e70;
      white-space: pre-line;
    }

    .hero-title::first-line {
      color: #202428;
    }

    .hero .description {
      max-width: 480px;
      color: #506575;
      font-size: 18px;
      line-height: 1.65;
      margin-bottom: 28px;
    }

    .eyebrow {
      font: 11px / 1.5 ui-monospace, SFMono-Regular, Consolas, monospace;
      letter-spacing: .09em;
      margin: 0;
    }

    .buttons {
      display: inline-block;
      text-align: center;
    }

    .buttons app-link {
      margin-right: 5px;
      background: #273849;
      border-color: #273849;
      color: #fff;
    }

    .buttons > * { margin-bottom: 8px; vertical-align: middle; }
    .buttons app-link:focus-visible { outline: 3px solid #81a2be; outline-offset: 3px; }

    .package-stats {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-top: 10px;
      margin-left: auto;
      margin-right: auto;
    }

    .details {
      min-width: 300px;
    }

    .col-example {
      min-width: 0;
      max-width: 550px;
      margin: 0 auto;
    }

    .main-row {
      flex-direction: column;
      gap: 10px;
    }

    .example { display: none; }

    .example code {
      font-size: clamp(.7rem, 0.7vw, 0.9rem);
    }

    .capabilities {
      padding-block: 20px;
      border-top: 1px solid #ced9e0;
      padding: 1.5rem 1rem;
    }

    .capabilities h2,
    .features-brand h2 {
      margin-bottom: 12px;
    }
    .capabilities-intro { max-width: 760px; color: #506575; line-height: 1.6; margin: 0; }
    .capabilities-note { color: #526575; font-size: .9rem; line-height: 1.6; margin: 16px 0 0; }

    .features-brand {
      background: #f7f7f7;
      padding: 2rem 1rem;
    }

    .features-brand h2 {
      margin-top: 0;
    }

    @media (min-width: 768px) {
      .main > img {
        margin-right: 30px;
      }

      .logo {
        margin-top: 40px;
      }

      .eyebrow {
        margin-bottom: 22px;
      }

      .hero-row {
        max-width: 777px;
        margin: 0 auto;
        flex-direction: row;
        text-align: left;
        align-items: flex-start;
        justify-content: center;
      }

      .hero-title {
        margin-top: 0;
      }
    }

    @media (min-width: 1030px) {
      .main {
        text-align: left;
      }

      .col-example {
        flex-basis: 50%;
        width: 100%;
      }

      .main-row {
        flex-direction: row;
      }

      .example {
        display: block;
        overflow-x: auto;
      }

      .hero-title {
        max-width: initial;
      }

      .hero .description {
        margin-left: 0;
      }
    }

    @media (min-width: 1200px) {
      .col-example {
        flex-basis: auto;
      }
    }
  `];const ui=`casl:github:stars:${me.repoURL}`,_s=24*60*60*1e3,ks=`https://api.github.com/repos/${new URL(me.repoURL).pathname.replace(/^\/|\/$/g,"").replace(/\.git$/,"")}`;function Ss(){try{const n=JSON.parse(localStorage.getItem(ui));return n&&Number.isSafeInteger(n.stars)&&n.stars>=0&&Number.isFinite(n.timestamp)?n:null}catch{return null}}async function As(){const n=Ss(),e=n?Date.now()-n.timestamp:1/0;if(e>=0&&e<_s)return n.stars;try{const t=await fetch(ks,{signal:typeof AbortSignal.timeout=="function"?AbortSignal.timeout(5e3):void 0});if(!t.ok)throw new Error("Failed to retrieve GitHub stars");const{stargazers_count:i}=await t.json();if(!Number.isSafeInteger(i)||i<0)throw new Error("Invalid GitHub star count");try{localStorage.setItem(ui,JSON.stringify({stars:i,timestamp:Date.now()}))}catch{}return i}catch{return n?n.stars:null}}let yn=null;function Es(){return yn??(yn=As()),yn}const Cs=new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1});class Ve extends ${connectedCallback(){super.connectedCallback(),Es().then(e=>{this.stars=e})}render(){return f`
      <a
        href="${me.repoURL}"
        target="_blank"
        rel="noopener"
        title="Star CASL on GitHub"
      >
        <span class="label">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.72 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.767 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.565.41l-3.097.45 2.241 2.185a.75.75 0 0 1 .216.664l-.529 3.085 2.77-1.457a.75.75 0 0 1 .698 0l2.77 1.457-.53-3.085a.75.75 0 0 1 .216-.664l2.242-2.185-3.097-.45a.75.75 0 0 1-.565-.41L8 2.695Z" />
          </svg>
          Star
        </span>
        <span class="star-count">${this.stars==null?"—":Cs.format(this.stars)}</span>
      </a>
    `}}_(Ve,"cName","github-button"),_(Ve,"properties",{stars:{type:Number}});Ve.styles=S`
  :host {
    display: inline-flex;
  }

  a {
    display: inline-flex;
    align-items: center;
    height: 28px;
    box-sizing: border-box;
    overflow: hidden;
    border: 1px solid #444c56;
    border-radius: 4px;
    background: #202428;
    color: #fff;
    font: 600 12px/1 "Helvetica Neue", Arial, sans-serif;
    text-decoration: none;
  }

  a:hover,
  a:focus-visible {
    color: #58a6ff;
  }

  span {
    padding: 0 8px;
  }

  .label {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .star-count {
    display: inline-flex;
    align-items: center;
    align-self: stretch;
    border-left: 1px solid #444c56;
    background: #30363d;
  }
`;const pi={url:"https://github.com/stalniy/casl-examples",label:"menu.examples"},$s=[pi,{id:"guide/intro",label:"menu.guide"},{id:"advanced/ability-to-database-query",label:"search.databaseQuery"},{id:"cookbook/intro",label:"menu.cookbook"}],wn=f`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" height="16px" width="16px">
    <path d="M6.02945,10.20327a4.17382,4.17382,0,1,1,4.17382-4.17382A4.15609,4.15609,0,0,1,6.02945,10.20327Zm9.69195,4.2199L10.8989,9.59979A5.88021,5.88021,0,0,0,12.058,6.02856,6.00467,6.00467,0,1,0,9.59979,10.8989l4.82338,4.82338a.89729.89729,0,0,0,1.29912,0,.89749.89749,0,0,0-.00087-1.29909Z" />
  </svg>
`;class Be extends ${constructor(){super(),this.value="",this.compact=!1,this._suggestions=null,this._activeIndex=0,this._loading=!1,this._error=!1,this._requestId=0,this._open=!1,this._search=lr(this._search,300),this._unwatchRouter=null,this._isMac=/Mac|iPhone|iPad/i.test(navigator.userAgentData?.platform||navigator.platform),this._shortcut=this._shortcut.bind(this)}connectedCallback(){super.connectedCallback(),this._unwatchRouter=N.observe(()=>this._close()),document.addEventListener("keydown",this._shortcut)}disconnectedCallback(){this._close(),this._unwatchRouter?.(),document.removeEventListener("keydown",this._shortcut),super.disconnectedCallback()}_shortcut(e){!(this._isMac?e.metaKey:e.ctrlKey)||e.altKey||e.shiftKey||e.isComposing||e.defaultPrevented||e.key.toLowerCase()!=="k"||(e.preventDefault(),this._show())}_setValue(e){this.value=e,this.dispatchEvent(new CustomEvent("update",{detail:e.trim()}))}_show(){const e=this.shadowRoot.querySelector("dialog");e.open||(this._open=!0,this._previousOverflow=document.body.style.overflow,document.body.style.overflow="hidden",e.showModal(),this.shadowRoot.querySelector("input").focus())}_close(){this._open&&(this._open=!1,this._requestId+=1,this.shadowRoot.querySelector("dialog").close(),document.body.style.overflow=this._previousOverflow,this._setValue(""),this._suggestions=null,this._activeIndex=0,this._loading=!1,this._error=!1,this.dispatchEvent(new CustomEvent("reset")))}_cancel(e){e.preventDefault(),this._close()}_clickBackdrop(e){if(e.target!==e.currentTarget)return;const t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&this._close()}async _search(){const e=this.value.trim();if(!this._open||!e)return;const t=this._requestId;try{const i=await Dt("page").search(ge(),e,{prefix:!0});if(!this._open||t!==this._requestId)return;this._suggestions=i.flatMap(o=>{const a=o.hints.title||o.doc.title,l=o.hints.headings||o.doc.headings||[],s={doc:o.doc,title:a,category:o.doc.categories[0]};return[s,...l.map(c=>({...s,title:c.title,parent:o.doc.title,hash:c.id}))]});const r=e.toLowerCase().split(/\s+/).some(o=>"example".startsWith(o));r&&(this._suggestions=[pi,...this._suggestions]),Zn("search",{search_term:e,result_count:i.length+Number(r)})}catch{if(!this._open||t!==this._requestId)return;this._error=!0}finally{this._open&&t===this._requestId&&(this._loading=!1)}}_updateValue(e){this._setValue(e.target.value),this._requestId+=1,this._suggestions=null,this._activeIndex=0,this._error=!1,this._loading=!!this.value.trim(),this._search()}_items(){return this._loading?[]:this._suggestions?.length?this._suggestions:$s}_url(e){return e.url||N.url({name:"page",params:e.doc||{id:e.id},hash:e.hash})}_dialogKeydown(e){if(e.isComposing)return;if(e.key==="Escape"){e.preventDefault(),this._close();return}if(e.key!=="Tab")return;e.preventDefault();const t=this.shadowRoot.querySelector("input"),i=this.shadowRoot.querySelector(".close");(this.shadowRoot.activeElement===t?i:t).focus()}async _keydown(e){if(e.isComposing)return;const t=this._items();if((e.key==="ArrowDown"||e.key==="ArrowUp")&&t.length){e.preventDefault();const i=e.key==="ArrowDown"?1:-1;this._activeIndex=(this._activeIndex+i+t.length)%t.length,await this.updateComplete,this.shadowRoot.querySelector(`#search-result-${this._activeIndex}`)?.scrollIntoView({block:"nearest"})}else e.key==="Enter"&&t.length&&(e.preventDefault(),this._navigate(e,t[this._activeIndex]))}_navigate(e,t){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();const i=this._url(t);if(this._close(),t.url){window.location.assign(i);return}N.navigate({url:i})}_renderItems(){const e=this._items(),t=!this._suggestions?.length;return f`
      <div class="results" id="search-results" role="listbox" aria-label="${v("search.results")}">
        ${e.map((i,r)=>f`
          ${!t&&i.category&&i.category!==e[r-1]?.category?f`
            <h2 role="presentation">${v(`categories.${i.category}`)}</h2>
          `:""}
          <a id="search-result-${r}" role="option" tabindex="-1"
            aria-selected="${r===this._activeIndex}"
            href="${this._url(i)}"
            @mousemove="${()=>{this._activeIndex=r}}"
            @click="${o=>this._navigate(o,i)}">
            <span class="result-icon" aria-hidden="true">${i.hash?"#":"›"}</span>
            <span>
              ${i.parent?f`<small>${i.parent}</small>`:""}
              ${i.label?v(i.label):Ft(i.title)}
              ${i.url?f`
                <span role="img" aria-label="${v("search.externalLink")}"
                  title="${v("search.externalLink")}">
                  <svg class="external-link-icon" xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"
                    stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6 3H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3M9 2h5v5M14 2 7 9" />
                  </svg>
                </span>
              `:""}
            </span>
            <span class="enter" aria-hidden="true">↵</span>
          </a>
        `)}
      </div>
    `}render(){const e=this._items(),t=this._isMac?"⌘ K":"Ctrl K";return f`
      <button class="trigger ${this.compact?"compact":""}" type="button"
        aria-label="${v("search.placeholder")}" aria-haspopup="dialog"
        aria-keyshortcuts="${this._isMac?"Meta+K":"Control+K"}"
        title="${v("search.placeholder")} (${t})" @click="${this._show}">
        ${wn}
      </button>
      <dialog aria-label="${v("search.title")}" @cancel="${this._cancel}"
        @click="${this._clickBackdrop}" @keydown="${this._dialogKeydown}">
        <div class="search-bar">
          <label for="search-input">${wn}<span class="sr-only">${v("search.placeholder")}</span></label>
          <input id="search-input" type="search" role="combobox" aria-expanded="true"
            aria-autocomplete="list" aria-controls="search-results"
            aria-activedescendant="${e.length?`search-result-${this._activeIndex}`:""}"
            autocomplete="off" autocorrect="off" spellcheck="false"
            placeholder="${v("search.placeholder")}" .value="${this.value}"
            @input="${this._updateValue}" @keydown="${this._keydown}">
          <button class="close" type="button" @click="${this._close}">${v("search.close")}</button>
        </div>
        <div class="status" role="status">
          ${this._loading?v("search.loading"):this._error?v("search.error"):this._suggestions?.length?v("search.resultCount",{count:this._suggestions.length}):this._suggestions?v("search.noMatch"):v("search.recommendations")}
        </div>
        ${this._renderItems()}
        <footer>
          <span><kbd>↑</kbd><kbd>↓</kbd> ${v("search.navigate")}</span>
          <span><kbd>↵</kbd> ${v("search.select")}</span>
          <span><kbd>esc</kbd> ${v("search.dismiss")}</span>
        </footer>
      </dialog>
    `}}_(Be,"cName","app-quick-search"),_(Be,"properties",{value:{type:String},compact:{type:Boolean},_suggestions:{type:Array},_activeIndex:{type:Number},_loading:{type:Boolean},_error:{type:Boolean}});Be.styles=S`
  :host { display: block; }
  button, input { font: inherit; }
  button { cursor: pointer; }
  .trigger {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: #546474;
    text-align: left;
    font-size: .9rem;
  }
  .trigger:hover { background: #f5f6f8; }
  .compact .shortcut { display: none; }
  svg { flex-shrink: 0; fill: currentColor; }
  .external-link-icon { fill: none; vertical-align: -.1em; }
  dialog {
    box-sizing: border-box;
    width: min(640px, calc(100% - 40px));
    max-height: min(680px, 80dvh);
    margin: 10vh auto 0;
    padding: 0;
    border: 1px solid #dce2e8;
    border-radius: 12px;
    background: #f5f6f8;
    color: #273849;
    box-shadow: 0 16px 64px #0005;
    overflow: hidden;
  }
  dialog[open] { display: flex; flex-direction: column; }
  dialog::backdrop { background: #182330b3; }
  .search-bar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px;
    background: white;
    border-bottom: 1px solid #dce2e8;
  }
  label { display: flex; color: #81a2be; }
  input {
    min-width: 0;
    width: 100%;
    border: 0;
    background: transparent;
    color: inherit;
    font-size: 1.1rem;
    padding: 8px 0;
    outline: none;
  }
  .search-bar:focus-within { box-shadow: inset 0 -2px #81a2be; }
  .close {
    border: 1px solid #dce2e8;
    border-radius: 4px;
    background: white;
    color: inherit;
    padding: 5px 8px;
    font-size: .8rem;
  }
  .status { padding: 16px 18px 8px; font-size: .9rem; }
  .results { overflow-y: auto; min-height: 0; padding: 8px 12px 16px; }
  h2 { font-size: .8rem; margin: 12px 4px 8px; color: #546474; }
  a {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    margin-bottom: 6px;
    border: 1px solid #e3e7ec;
    border-radius: 6px;
    background: white;
    color: inherit;
    text-decoration: none;
    font-size: .95rem;
  }
  a[aria-selected="true"] { background: #273849; color: white; border-color: #273849; }
  .result-icon { font-size: 1.3rem; color: #81a2be; }
  small { display: block; margin-bottom: 4px; opacity: .75; }
  .enter { margin-left: auto; }
  mark { font-weight: bold; background: transparent; color: inherit; text-decoration: underline; }
  footer {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    padding: 12px 16px;
    border-top: 1px solid #dce2e8;
    background: white;
    font-size: .75rem;
    color: #546474;
  }
  kbd { padding: 2px 4px; margin-right: 3px; border: 1px solid #dce2e8; border-radius: 3px; }
  button:focus-visible { outline: 2px solid #81a2be; outline-offset: 2px; }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  @media (max-width: 767px) {
    dialog {
      width: 100%;
      max-width: 100%;
      height: 100dvh;
      max-height: 100dvh;
      margin: 0;
      border: 0;
      border-radius: 0;
    }
    .results { flex: 1; }
    footer { padding-bottom: max(12px, env(safe-area-inset-bottom)); }
  }
`;class hi extends ${render(){return f`
      <select @change="${this._changeLang}">
        <option value="ru">ru</option>
        <option value="uk">uk</option>
      </select>
    `}_changeLang(e){const t=e.target.value,i=N.current().response;N.navigate({url:N.url({name:i.name,params:{...i.params,lang:t},query:i.location.query,hash:i.location.hash})})}}_(hi,"cName","app-lang-picker");const Ts="/v6/assets/liqpay-BEspGQjK.svg",Is="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOYAAADkAQMAAAC2bMrzAAAABlBMVEX///8AAABVwtN+AAACK0lEQVRYw9XYMY7mIAyG4TeioOQIPgo3I8nNOApHoKSw8m1B5t+Z7VfrRSkiPWkibLANf21lSXqyAKemWTVxuyVJV1QdQAOoFFGU1N3uBVhcPTVaHkny0pO6UzWOZVrRVWmSZqV0qG73f6GaVVKSKJ3wCjSM0h300R9xFU13hg4v/ffzZ/4G03dZmtWLNPHS3a6fB2IwzdKi5QHV2cHTsYc3ckIqtDyOZQCgWZ2KPXBq8M806/OdU730JEHD7sA69pu+zuc0q8axOPY9GFGxBxposg86L3IOacdGSM26NYA0a5o1qXuRdMfWcWicC0rfYeNFTmPnZUzFrjzIoojS9/WddC8adgXVrAt78tAE8NKdCg2Onb8RdZ+EEkVpsmvRNI5Fy7qiql15NEzqSX3/VNKD3YqrO0TMS6cIkHoap/TkvQsBNete9rwVnfYZ7jQssGIPHMso8tL19oNPHsTVrFujQZIAQOpuV5YWgXXZvcy3ld0PttAKx6LB3gJKp8g511eGRlW7spL6Lp69vBmKhVV7siSlWSlKklOxK+srQwNqHqfGoZHmuxEOaYfNV1f+DxQab2w4+x4Upk+XGlMBsnw3VrtPsevT8UXUPQ0AqFL30gHsfnMwqA6gQZpVu+aHpAu7vs8Yo+mp0QCql3e65Sbp+uRgUM3DYdf8aVbplt5dCKwCnOr77uaU7gVhFWhZSdLEQZLGuXvEqPpOET8T5jTx3Vt9mzHG0pDrFxd5veytOF4pAAAAAElFTkSuQmCC",Fs="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAAAWCAMAAAAvk+g+AAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAADPUExURQAAAPv7+/T09Lm5uf////z8/OLi4v7+/v39/QICAnt7e7S0tPDw8Pb29uvr63V1dRgYGKSkpNvb2+np6cDAwAgICOXl5VZWVsrKytXV1W5ubjMzM6enp/r6+sfHx+fn5/Ly8t/f38/Pz+7u7g4ODs3NzYWFhZmZmUFBQR4eHpGRkQUFBcTExLy8vJ2dndHR0To6Oq2trZKSktjY2BQUFKCgoICAgEhISI6OjrGwsSIiIltbW/79/i4uLiYmJk1NTaqqqpaWlmZmZmFhYYmJiVdCR2MAAAM3SURBVEjHvdbZkqJKEAbgH6EqM1EEUXBFcBC13fe1215m3v+ZzkWrrSfOuZmI7rygCCqivoDgryzQrXI5pu8vXG/U5KU5VkRkqJ8BwyfgXKao9doIfwQ0AUiF3wWw+QdAXgAQ0w8ANJ1vBjlr9AtjAFI7AEDV+IuF6psaWdZ/TvG4tCLrDoyPgF14Baq5NwDY/M0nNVH6X3CIinUP1gSQTrjfhyoToJpGyRfJD8PdKs+XZ8x8Adki67OILhciIouW/wIzAFIj9t/y4eH3sjzeHfuXbMymtaxnT6L21m4zcbqw3VaZKZ7mO+/uMiRSeuNu8zkmE5vx1p5ERMnkT2OfMTnTabnk/lkRLVHhaDGd8AVMXwDpqMUacs5ItbsAOp9gHoPAw8jtrmUdUriTblfmPvmYH59Efkf864h1gN8pmWiOPMi7Uo3RfC6jCicIBl4gzZSHqBglnNLbTzN+kr1TAgAMCtEJAFZXsOoXP9DQ8Ssy3sq2XN6jYfh4aRdqI6TODptUf2BDJk6r1AyCjqrNIuOABieQfOo3seIhJpVgEN/FothJ+gIAwCQXABg4V7DF9A6T2EaWdBESFb2g7MNlFT0hXcnAIZ5hp0yUFLOLCetp722MKiXwjGd2UaelbL3ziu9zqBsXDyfnQ3DM+AYS9WEy2ciKIgmR8yLah0usjkgzOTFRB0fDRImJ9pKPmyO3N5cqF+AZxDbqtBTIuq7uQL959YBJvCnp6376AEYD1Cyq45z4cInUGWkYPIXEeWmwib4i51XaFbEjnqHKCTyDyEadhti1Rrvi8w10ql8eXkL+ysADaB2k2XqbS4luIPeketh4ozab6A7zDcwLNTnpdIGqKsBTlmWjzkNMop7Yzg2s4756d5nLo0Xch8lso0bRxoN0351P0DiiyIUegPOByIT7Cmn+YqeHrtf4fENl0SdY4XSAt2ssqP0ABsUvMNUpU1EXiGKdEBvlLIuJyNExkdLaYVK6NkvZslKd5mZZgUgZflvndMiG1mRRrHNc1glzrLW6gnr9IK6+vT3xonvnyQ/0Qw7b7bqfTZsCoKd+oAEzET0zp/mPaut7jzZ4bAFEz0TWd4L/AJltcxCN1O75AAAAAElFTkSuQmCC",Ns="/v6/assets/monobank-qrcode-D2EIVs4s.svg",Wt={liqpay:{icon:Ts,image:Is},mono:{icon:Fs,image:Ns}},ct=Object.keys(Wt);function Os(n){const e=Wt[n];if(!e)return console.warn(`Cannot find configuration for ${n} payment option`),null;let t;return e.image&&(t=f`<img src="${e.image}">`),f`<div class="selected">${t}</div>`}class Ue extends ${constructor(){super(),this.selected=""}connectedCallback(){super.connectedCallback(),ct.length===1&&(this.selected=ct[0])}_setSelected({target:e}){if(e.tagName!=="IMG"){this.selected="";return}this.selected=e.getAttribute("data-name")}render(){return f`
      <div class="options" @click=${this._setSelected}>
        ${ct.map(e=>f`
          <img src="${Wt[e].icon}" alt="${v(`payment.${e}`)}" data-name="${e}">
        `)}
      </div>
      ${this.selected?Os(this.selected):""}
    `}}_(Ue,"cName","one-time-donations"),_(Ue,"properties",{selected:{type:String}});Ue.styles=S`
  .options {
    margin: 20px 0;
  }

  .options img {
    margin: 10px;
    cursor: pointer
  }

  .selected {
    text-align: center;
  }
`;class He extends ${constructor(){super(),this.items=null,this.type="page",this.categories=null}render(){const e=this.categories||Object.keys(this.items);return f`
      <nav>
        ${e.map(t=>f`
          <h3>${v(`categories.${t}`)}</h3>
          <ul>
            ${this.items[t].map(i=>f`
              <li><app-link nav to="${this.type}" .params="${i}">${i.title}</app-link></li>
            `)}
          </ul>
        `)}
      </nav>
    `}}_(He,"cName","pages-by-categories"),_(He,"properties",{items:{type:Object},type:{type:String},categories:{type:Array}});He.styles=S`
  :host {
    display: block;
  }

  ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
  }

  nav > h3:first-child {
    margin-top: 0;
  }

  li {
    margin-top: 8px;
  }
`;class We extends ${constructor(){super(),this.type="info",this.message=""}render(){return f`${W(this.message)}`}}_(We,"cName","app-notification"),_(We,"properties",{type:{type:String},message:{type:String}});We.styles=S`
  :host {
    display: block;
    background: rgb(29, 31, 33);
    border-radius: 7px;
    padding: 1rem;
    color: #fff;
    cursor: pointer;
  }

  a {
    color: inherit;
  }
`;var fi=function(n,e,t){return n.addEventListener(e,t,!1),function(){return n.removeEventListener(e,t,!1)}};try{var js=Object.defineProperty({},"passive",{get:function(){return fi=function(n,e,t){return n.addEventListener(e,t,{passive:!0}),function(){return n.removeEventListener(e,t,{passive:!0})}},!0}});window.addEventListener("test",null,js)}catch{}var re=function(n,e,t){return fi(n,e,t)},Ls=window.requestAnimationFrame||window.webkitRequestAnimationFrame||function(n){return setTimeout(n,1e3/60)},Ps=window.document.documentElement,mi=function(){for(var n=["Webkit","Khtml","Moz","ms","O"],e=0;e<n.length;e++)if(n[e]+"Opacity"in Ps.style)return"-"+n[e].toLowerCase()+"-";return""}();function Z(n,e,t){n.style[mi+e]=t}var dt=window.navigator.msPointerEnabled,zs=window.document.documentElement,xe={start:dt?"MSPointerDown":"touchstart",move:dt?"MSPointerMove":"touchmove",end:dt?"MSPointerUp":"touchend",cancel:"touchcancel"},J={end:"webkitTransitionEnd"in zs.style?"webkitTransitionEnd":"transitionend"},gi=window.document,oe=gi.documentElement,ut=!1,Rs=function(){function n(t){t===void 0&&(t={}),this.panel=t.panel,this.menu=t.menu,this.t=t.eventsEmitter||this.panel,this.i=0,this.s=0,this.o=!1,this.h=!1,this.u=!1,this.l=!1,this.v=t.touch===void 0||!!t.touch,this.p=t.side||"left",this.m=t.easing||"ease",this.M=parseInt(t.duration,10)||300,this.T=parseInt(t.tolerance,10)||70,this.g=parseInt(t.padding,10)||.8*window.innerWidth,this.k=this.g,this.I=this.p==="right"?-1:1,this.k*=this.I,this.O(),this.v&&(this.P(),this.v=this.v!=="manual")}var e=n.prototype;return e.O=function(){var t=this.panel.classList,i=this.menu.classList;t.contains("slideout-panel")||t.add("slideout-panel"),t.contains("slideout-panel-"+this.p)||t.add("slideout-panel-"+this.p),i.contains("slideout-menu")||i.add("slideout-menu"),i.contains("slideout-menu-"+this.p)||i.add("slideout-menu-"+this.p)},e.S=function(t){return this.t.dispatchEvent(new window.CustomEvent(t)),this},e.on=function(t,i,r){var o=this;return this.t.addEventListener(t,i,r),function(){return o.t.removeEventListener(t,i,r)}},e.open=function(){this.S("beforeopen"),oe.classList.contains("slideout-open")||oe.classList.add("slideout-open"),this.X(),this.j(this.k),this.u=!0;var t=this;return this.panel.addEventListener(J.end,function i(){t.panel.removeEventListener(J.end,i),Z(t.panel,"transition",""),t.S("open")}),this},e.close=function(){if(!this.isOpen()&&!this.o)return this;this.S("beforeclose"),this.X(),this.j(0),this.u=!1;var t=this;return this.panel.addEventListener(J.end,function i(){t.panel.removeEventListener(J.end,i),oe.classList.remove("slideout-open"),Z(t.panel,"transition",""),Z(t.panel,"transform",""),t.S("close")}),this},e.toggle=function(){return this.isOpen()?this.close():this.open()},e.isOpen=function(){return this.u},e.j=function(t){this.s=t,Z(this.panel,"transform","translateX("+t+"px)")},e.X=function(){Z(this.panel,"transition",mi+"transform "+this.M+"ms "+this.m)},e.P=function(){var t,i,r,o,a,l,s=this,c=function(){ut=!1};this.D=(r=function(){s.h||(clearTimeout(t),ut=!0,t=setTimeout(c,250))},a=!1,l=function(){r.call(i,o),a=!1},re(i=gi,"scroll",function(u){o=u,a||(Ls(l),a=!0)})),this.K=re(this.panel,xe.start,function(u){u.touches!==void 0&&(s.h=!1,s.o=!1,s.i=u.touches[0].pageX,s.l=!s.v||!s.isOpen()&&s.menu.clientWidth!==0)}),this.U=re(this.panel,xe.cancel,function(){s.h=!1,s.o=!1}),this.W=re(this.panel,xe.end,function(){if(s.h)if(s.S("translateend"),s.o&&Math.abs(s.s)>s.T)s.open();else if(s.k-Math.abs(s.s)<=s.T/2){s.X(),s.j(s.k);var u=s;s.panel.addEventListener(J.end,function d(){this.panel.removeEventListener(J.end,d),Z(u.panel,"transition","")})}else s.close();s.h=!1}),this.q=re(this.panel,xe.move,function(u){if(!(ut||s.l||u.touches===void 0||function(g){for(var h=g;h.parentNode;){if(h.getAttribute("data-slideout-ignore")!==null)return h;h=h.parentNode}return null}(u.target))){var d=u.touches[0].clientX-s.i,p=d;if(s.s=d,!(Math.abs(p)>s.g||Math.abs(d)<=20)){s.o=!0;var m=d*s.I;s.u&&m>0||!s.u&&m<0||(s.h||s.S("translatestart"),m<=0&&(p=d+s.g*s.I,s.o=!1),s.h&&oe.classList.contains("slideout-open")||oe.classList.add("slideout-open"),Z(s.panel,"transform","translateX("+p+"px)"),s.S("translate",p),s.h=!0)}}})},e.enableTouch=function(){return this.v=!0,this},e.disableTouch=function(){return this.v=!1,this},e.destroy=function(){this.close(),this.K(),this.U(),this.W(),this.q(),this.D()},n}();class Ke extends ${constructor(){super(),this._drawer=null,this.isOpen=!1,this.disabled=!1,this._scrollTop=0}open(){this.isOpen=!0}close(){this.isOpen=!1}toggle(){this.isOpen=!this.isOpen}_createDrawer(){const[e,t]=this.shadowRoot.children;this._drawer=new Rs({menu:e,panel:t,eventsEmitter:this,padding:270,touch:!1});const i=()=>this._drawer.close();this._drawer.on("beforeopen",()=>{this.isOpen=!0,this._scrollTop=window.pageYOffset,e.classList.add("open"),t.style.top=`${-this._scrollTop}px`,t.addEventListener("mousedown",i,!1),t.addEventListener("touchstart",i,!1),window.scroll(0,0)}),this._drawer.on("close",()=>{this.isOpen=!1,e.classList.remove("open"),t.style.top="",window.scroll(0,this._scrollTop),t.removeEventListener("mousedown",i,!1),t.removeEventListener("touchstart",i,!1)})}updated(e){if(this._drawer||this._createDrawer(),this.isOpen!==this._drawer.isOpen()){const t=this.isOpen?"open":"close";this._drawer[t]()}if(e.has("disabled")){const t=this.disabled?"disableTouch":"enableTouch";this._drawer[t]()}}disconnectedCallback(){super.disconnectedCallback(),this._drawer.destroy(),this._drawer=null}render(){return f`
      <div class="menu">
        <slot name="menu"></slot>
      </div>
      <div class="panel">
        <slot></slot>
      </div>
    `}}_(Ke,"cName","menu-drawer"),_(Ke,"properties",{isOpen:{type:Boolean},disabled:{type:Boolean}});Ke.styles=S`
  :host {
    display: block;
  }

  .menu {
    display: none;
    padding: 10px;
    width: 256px;
    min-height: 100vh;
    -webkit-overflow-scrolling: touch;
  }

  .panel {
    position: relative;
    z-index: 10;
    will-change: transform;
    min-height: 100vh;
    background: #fff;
  }

  .panel::before {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 100%;
    z-index: 6000;
    background-color: transparent;
    transition: background-color .2s ease-in-out;
  }

  .menu.open {
    display: block;
  }

  .menu.open + .panel {
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    overflow: hidden;
    min-height: 100%;
    z-index: 10;
    box-shadow: 0 0 20px rgba(0,0,0,.5);
  }

  .menu.open + .panel::before {
    content: '';
    background-color: rgba(0, 0, 0, .5);
  }
`;function Kt(){return"v6"}async function vi(){return(await le("/versions.txt",{format:"txtArrayJSON",cache:!0})).body}function bi(n){return window.location.href.replace(`/${Kt()}/`,`/${n}/`)}function Ms(n){window.location.href=bi(n.target.value)}class Zt extends ${constructor(){super(),this._versions=[],this._currentVersion=Kt(),this._currentVersion&&this._versions.push({number:this._currentVersion})}async connectedCallback(){super.connectedCallback();const e=await vi();this._versions=e.slice(0).reverse(),this.requestUpdate()}render(){return f`
      <select @change=${Ms}>
        ${this._versions.map(e=>f`
          <option .selected=${e.number===this._currentVersion}>${e.number}</option>
        `)}
      </select>
    `}}_(Zt,"cName","versions-select");Zt.styles=S`
  :host {
    display: inline-block;
  }

  select {
    display: block;
    font-size: 16px;
    font-weight: 700;
    color: rgb(68, 68, 68);
    line-height: 1.3;
    padding-left: 0.5em;
    padding-right: 1.1em;
    box-sizing: border-box;
    margin: 0;
    -moz-appearance: none;
    -webkit-appearance: none;
    appearance: none;
    background-color: transparent;
    background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23444444%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E');
    background-repeat: no-repeat;
    /* arrow icon position (1em from the right, 50% vertical) , then gradient position*/
    background-position: right .5em top 50%;
    background-size: .5em auto;
    border: 0;
    cursor: pointer;
  }

  /* Hide arrow icon in IE browsers */
  select::-ms-expand {
    display: none;
  }

  select:focus {
    outline: none;
  }
`;class Xt extends ${constructor(){super(),this._versions=[],this._currentVersion=Kt()}async connectedCallback(){super.connectedCallback(),this._unwatchRouter=N.observe(()=>this.requestUpdate()),this._versions=await vi(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this._unwatchRouter&&this._unwatchRouter()}render(){const e=this._versions[this._versions.length-1];return!e||e.number===this._currentVersion?f``:f`
      <div class="alert alert-warning">
        ${W("oldVersionAlert",{latestVersion:e.number,currentVersion:this._currentVersion,latestVersionUrl:bi(e.number)})}
      </div>
    `}}_(Xt,"cName","old-version-alert");Xt.styles=[Qe,wr,S`
    a {
      color: inherit;
    }
  `];const qs=[Te,Ae,zt,Ce,$e,Oe,je,Vt,Le,Pe,ze,Bt,Re,Me,De,qe,Be,hi,Ve,He,Ue,We,Ke,Zt,Xt];function Ds(n){const e=document.querySelector(n);return qs.forEach(t=>customElements.define(t.cName,t)),N.observe(async t=>{const i=t.response.params.lang||Dn;ge()!==i&&(await gr(i),e.ready=!0),Qo(t)}),e}const Vs=5*60*1e3;function Bs(){"serviceWorker"in navigator&&(document.readyState==="complete"?xn():window.addEventListener("load",xn,{once:!0}))}async function xn(){const{serviceWorker:n}=navigator,e=new URL("/v6/sw.js",location.origin);let t=n.controller;function i(){const r=n.controller,o=t?.scriptURL===e.href&&r?.scriptURL===e.href&&r!==t;t=r,o&&(n.removeEventListener("controllerchange",i),location.reload())}n.addEventListener("controllerchange",i);try{const r=await n.register(e.href,{updateViaCache:"none"});window.setInterval(()=>{document.visibilityState==="visible"&&r.update().catch(()=>{})},Vs)}catch(r){n.removeEventListener("controllerchange",i),console.error("Error during service worker registration:",r)}}window.__isAppExecuted__=!0;kr();Ds("casl-docs");Bs();window.onShareThisLoaded=()=>{window.__sharethis__.config["sticky-share-buttons"].id="share-buttons"};
//# sourceMappingURL=index-CS16-g6q.js.map
