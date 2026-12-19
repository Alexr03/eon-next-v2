function t(t,e,i,s){var n,a=arguments.length,o=a<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,s);else for(var r=t.length-1;r>=0;r--)(n=t[r])&&(o=(a<3?n(o):a>3?n(e,i,o):n(e,i))||o);return a>3&&o&&Object.defineProperty(e,i,o),o}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),n=new WeakMap;let a=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(e,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new a(i,t,s)},r=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new a("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:l,defineProperty:h,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:u,getPrototypeOf:f}=Object,p=globalThis,g=p.trustedTypes,m=g?g.emptyScript:"",b=p.reactiveElementPolyfillSupport,v=(t,e)=>t,x={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!l(t,e),_={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=_){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&h(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const a=s?.call(this);n?.call(this,e),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??_}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=f(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...d(t),...u(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),n=e.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:x).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:x;this._$Em=s;const a=n.fromAttribute(e,t.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const a=this.constructor;if(!1===s&&(n=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??y)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==n||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[v("elementProperties")]=new Map,w[v("finalized")]=new Map,b?.({ReactiveElement:w}),(p.reactiveElementVersions??=[]).push("2.1.2");const k=globalThis,M=t=>t,$=k.trustedTypes,S=$?$.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,A="?"+P,T=`<${A}>`,D=document,E=()=>D.createComment(""),O=t=>null===t||"object"!=typeof t&&"function"!=typeof t,z=Array.isArray,L="[ \t\n\f\r]",I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,F=/>/g,H=RegExp(`>|${L}(?:([^\\s"'>=/]+)(${L}*=${L}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),N=/'/g,B=/"/g,W=/^(?:script|style|textarea|title)$/i,j=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),V=Symbol.for("lit-noChange"),U=Symbol.for("lit-nothing"),Y=new WeakMap,q=D.createTreeWalker(D,129);function X(t,e){if(!z(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,s=[];let n,a=2===e?"<svg>":3===e?"<math>":"",o=I;for(let e=0;e<i;e++){const i=t[e];let r,l,h=-1,c=0;for(;c<i.length&&(o.lastIndex=c,l=o.exec(i),null!==l);)c=o.lastIndex,o===I?"!--"===l[1]?o=R:void 0!==l[1]?o=F:void 0!==l[2]?(W.test(l[2])&&(n=RegExp("</"+l[2],"g")),o=H):void 0!==l[3]&&(o=H):o===H?">"===l[0]?(o=n??I,h=-1):void 0===l[1]?h=-2:(h=o.lastIndex-l[2].length,r=l[1],o=void 0===l[3]?H:'"'===l[3]?B:N):o===B||o===N?o=H:o===R||o===F?o=I:(o=H,n=void 0);const d=o===H&&t[e+1].startsWith("/>")?" ":"";a+=o===I?i+T:h>=0?(s.push(r),i.slice(0,h)+C+i.slice(h)+P+d):i+P+(-2===h?e:d)}return[X(t,a+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class G{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,a=0;const o=t.length-1,r=this.parts,[l,h]=K(t,e);if(this.el=G.createElement(l,i),q.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=q.nextNode())&&r.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(C)){const e=h[a++],i=s.getAttribute(t).split(P),o=/([.?@])?(.*)/.exec(e);r.push({type:1,index:n,name:o[2],strings:i,ctor:"."===o[1]?et:"?"===o[1]?it:"@"===o[1]?st:tt}),s.removeAttribute(t)}else t.startsWith(P)&&(r.push({type:6,index:n}),s.removeAttribute(t));if(W.test(s.tagName)){const t=s.textContent.split(P),e=t.length-1;if(e>0){s.textContent=$?$.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],E()),q.nextNode(),r.push({type:2,index:++n});s.append(t[e],E())}}}else if(8===s.nodeType)if(s.data===A)r.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(P,t+1));)r.push({type:7,index:n}),t+=P.length-1}n++}}static createElement(t,e){const i=D.createElement("template");return i.innerHTML=t,i}}function Q(t,e,i=t,s){if(e===V)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const a=O(e)?void 0:e._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),void 0===a?n=void 0:(n=new a(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=Q(t,n._$AS(t,e.values),n,s)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??D).importNode(e,!0);q.currentNode=s;let n=q.nextNode(),a=0,o=0,r=i[0];for(;void 0!==r;){if(a===r.index){let e;2===r.type?e=new J(n,n.nextSibling,this,t):1===r.type?e=new r.ctor(n,r.name,r.strings,this,t):6===r.type&&(e=new nt(n,this,t)),this._$AV.push(e),r=i[++o]}a!==r?.index&&(n=q.nextNode(),a++)}return q.currentNode=D,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class J{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=U,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),O(t)?t===U||null==t||""===t?(this._$AH!==U&&this._$AR(),this._$AH=U):t!==this._$AH&&t!==V&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>z(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==U&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(D.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=G.createElement(X(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Z(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=Y.get(t.strings);return void 0===e&&Y.set(t.strings,e=new G(t)),e}k(t){z(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new J(this.O(E()),this.O(E()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=M(t).nextSibling;M(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=U,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=U}_$AI(t,e=this,i,s){const n=this.strings;let a=!1;if(void 0===n)t=Q(this,t,e,0),a=!O(t)||t!==this._$AH&&t!==V,a&&(this._$AH=t);else{const s=t;let o,r;for(t=n[0],o=0;o<n.length-1;o++)r=Q(this,s[i+o],e,o),r===V&&(r=this._$AH[o]),a||=!O(r)||r!==this._$AH[o],r===U?t=U:t!==U&&(t+=(r??"")+n[o+1]),this._$AH[o]=r}a&&!s&&this.j(t)}j(t){t===U?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===U?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==U)}}class st extends tt{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??U)===V)return;const i=this._$AH,s=t===U&&i!==U||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==U&&(i===U||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const at=k.litHtmlPolyfillSupport;at?.(G,J),(k.litHtmlVersions??=[]).push("3.3.2");const ot=globalThis;class rt extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new J(e.insertBefore(E(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return V}}rt._$litElement$=!0,rt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:rt});const lt=ot.litElementPolyfillSupport;lt?.({LitElement:rt}),(ot.litElementVersions??=[]).push("4.2.2");const ht={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:y},ct=(t=ht,e,i)=>{const{kind:s,metadata:n}=i;let a=globalThis.litPropertyMetadata.get(n);if(void 0===a&&globalThis.litPropertyMetadata.set(n,a=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),a.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const n=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,n,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const n=this[s];e.call(this,i),this.requestUpdate(s,n,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function dt(t){return(e,i)=>"object"==typeof i?ct(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function ut(t){return dt({...t,state:!0,attribute:!1})}async function ft(t){return t.callWS({type:"eon_next/backfill_status"})}async function pt(t,e,i=7){return t.callWS({type:"eon_next/consumption_history",meter_serial:e,days:i})}class gt{constructor(t,e){this._host=t,this._fetcher=e,this.data=null,this.loading=!0,this.refreshing=!1,this.error=null,this._requestSeq=0,this._lastConnection=void 0,this._started=!1,this._host.addController(this)}hostConnected(){this._startTimer()}hostUpdated(){const t=this._host.hass;t&&(this._started?this._lastConnection!==t.connection&&(this._lastConnection=t.connection,this._fetch(t)):(this._started=!0,this._fetch(t)))}async refresh(){const t=this._host.hass;t&&await this._fetch(t)}_startTimer(){this._stopTimer(),this._timer=setInterval(()=>{const t=this._host.hass;t&&this._fetch(t)},3e5)}_stopTimer(){void 0!==this._timer&&(clearInterval(this._timer),this._timer=void 0)}async _fetch(t){const e=++this._requestSeq;this._lastConnection=t.connection,null===this.data?this.loading=!0:this.refreshing=!0,this.error=null,this._host.requestUpdate();try{const i=await this._fetcher(t);if(e!==this._requestSeq)return;this.data=i}catch(t){if(e!==this._requestSeq)return;this.error=t instanceof Error?t.message:String(t)}finally{e===this._requestSeq&&(this.loading=!1,this.refreshing=!1,this._host.requestUpdate())}}hostDisconnected(){this._stopTimer(),this._requestSeq++,this.data=null,this.loading=!0,this.refreshing=!1,this._lastConnection=void 0,this._started=!1}}function mt(t){let e=0,i=0;for(const s of t?.meters??[]){const t=Math.max(0,(s.days_completed??0)+(s.days_remaining??0));e+=s.done?t:Math.max(0,s.days_completed??0),i+=t}let s=null;return i>0?s=Math.round(e/i*100):t&&t.total_meters>0&&(s=Math.round(t.completed_meters/t.total_meters*100)),{doneDays:e,totalDays:i,pct:s}}function bt(t,e){return t?t.meters.find(t=>vt(t.type)===e)??null:null}function vt(t){return"gas"===t?"gas":"electricity"}const xt={electricity:{label:"Electricity",icon:"mdi:lightning-bolt",tileClass:"tile--elec",usageColor:"var(--eon-elec)",standColor:"var(--eon-elec-standing)"},gas:{label:"Gas",icon:"mdi:fire",tileClass:"tile--gas",usageColor:"var(--eon-gas)",standColor:"var(--eon-gas-standing)"}};function yt(t){return t.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}const _t=new WeakMap;function wt(t,e,i){let s=_t.get(t);if(s||(s=new Map,_t.set(t,s)),s.has(e))return s.get(e)??null;const n=i();return s.set(e,n),n}function kt(t,e,i,s){if(!t?.states||!i)return null;const n=t.states;return wt(n,`${e}|${i}|${s}`,()=>{const t=`${e}.${yt(i)}_${s}`,a=n[t];if(a)return a;const o=yt(i),r=`_${s}`;for(const[t,i]of Object.entries(n))if(t.startsWith(`${e}.`)&&t.includes(o)&&t.endsWith(r))return i;return null})}function Mt(t){if(!t)return null;const e=Number(t.state);return Number.isFinite(e)?e:null}function $t(t,e,i){const s=kt(t,"sensor",e,i);return{rate:Mt(s),validFrom:St(s,"valid_from"),validTo:St(s,"valid_to")}}function St(t,e){const i=t?.attributes?.[e];return"string"==typeof i&&""!==i?i:null}function Ct(t,e){const i=kt(t,"event",e,"current_day_rates"),s=i?.attributes?.rates;if(!Array.isArray(s))return[];const n=[];for(const t of s){if(!t||"object"!=typeof t)continue;const e=t,i=Number(e.rate);Number.isFinite(i)&&n.push({start:"string"==typeof e.start?e.start:"",end:"string"==typeof e.end?e.end:"",rate:i,isOffPeak:!0===e.is_off_peak})}return n}function Pt(t){let e=null,i=null;for(const s of t)Number.isFinite(s.rate)&&(s.isOffPeak?i=null===i?s.rate:Math.min(i,s.rate):e=null===e?s.rate:Math.max(e,s.rate));return{peak:e,offPeak:i}}function At(t,e){const i=kt(t,"binary_sensor",e,"off_peak");return null!=i&&"unavailable"!==i.state&&"unknown"!==i.state}function Tt(t,e=2){return null!=t&&Number.isFinite(t)?`£${t.toFixed(e)}`:"-"}function Dt(t,e=2){return null!=t&&Number.isFinite(t)?`${(100*t).toFixed(e)}p`:"-"}function Et(t){return null!=t&&Number.isFinite(t)?`£${t.toFixed(4)}`:"-"}function Ot(t,e="en"){if(!t)return"-";const i=new Date(t.length<=10?`${t}T00:00:00`:t);return isNaN(i.getTime())?t:i.toLocaleDateString(e,{day:"numeric",month:"short"})}function zt(t,e,i,s,n="en"){const a=e??0,o=i??0,r=t.map(t=>{const e=!0===t.split_available&&null!=t.peak_cost&&null!=t.offpeak_cost,i=e?Math.max(0,t.offpeak_cost):0,s=e?Math.max(0,t.peak_cost):0,n=e?i+s:Math.max(0,t.consumption)*a;return{date:t.date,usageCost:n,offpeakCost:i,peakCost:s,split:e,standCost:o,missing:!0===t.missing}}),l=Math.max(1e-4,...r.map(t=>t.usageCost+t.standCost));return r.map((e,i)=>({usagePct:e.usageCost/l*100,standPct:e.standCost/l*100,usageCost:e.usageCost,standCost:e.standCost,splitAvailable:e.split,offpeakPct:e.split?e.offpeakCost/l*100:void 0,peakPct:e.split?e.peakCost/l*100:void 0,offpeakCost:e.split?e.offpeakCost:void 0,peakCost:e.split?e.peakCost:void 0,missing:e.missing,label:Lt(e.date,i,t.length,s,n)}))}function Lt(t,e,i,s,n){const a=new Date(`${t}T00:00:00`);if(isNaN(a.getTime()))return"";if(s<=14)return a.toLocaleDateString(n,{weekday:"short"});return e%(s<=31?5:15)!==0&&e!==i-1?"":a.toLocaleDateString(n,{day:"numeric",month:"short"})}function It(t,e){return!0===t.split_available&&null!=t.peak_cost&&null!=t.offpeak_cost?Math.max(0,t.offpeak_cost)+Math.max(0,t.peak_cost):Math.max(0,t.consumption)*e}function Rt(t,e,i,s){const n=e??0,a=i??0,o=s.getFullYear(),r=s.getMonth(),l=new Date(o,r-1,1),h=l.getFullYear(),c=l.getMonth();let d=0,u=0,f=0,p=0;for(const e of t){const t=new Date(`${e.date}T00:00:00`);if(isNaN(t.getTime()))continue;const i=It(e,n)+a;t.getFullYear()===o&&t.getMonth()===r?(d+=i,u++):t.getFullYear()===h&&t.getMonth()===c&&(f+=i,p++)}return{monthToDate:Ft(d),daysWithData:u,previousMonth:p>0?Ft(f):null}}function Ft(t){return Math.round(100*t)/100}const Ht=[{page:"overview",label:"Overview",icon:"mdi:view-grid-outline"},{page:"elec",label:"Electricity",icon:"mdi:lightning-bolt"},{page:"gas",label:"Gas",icon:"mdi:fire"},{page:"tariff",label:"Tariff & rates",icon:"mdi:tag-outline"},{page:"ev",label:"EV charging",icon:"mdi:ev-station"}],Nt={overview:"Overview",elec:"Electricity",gas:"Gas",tariff:"Tariff & rates",ev:"EV charging",settings:"Settings"},Bt=o`/*
 * Design tokens for the redesigned EON Next dashboard.
 *
 * These are the final, brand-specific colours, radii and fonts from the design
 * handoff. They are intentionally NOT wired to HA theme variables: the dashboard
 * is a self-contained branded surface (warm cream + terracotta) that should read
 * the same regardless of the host theme.
 *
 * Custom properties inherit through shadow-DOM boundaries, so defining them on
 * every dashboard component's :host keeps each component self-sufficient.
 *
 * box-sizing does NOT cross shadow boundaries, so it is reset here - in the one
 * file every dashboard component imports - rather than relying on the host page.
 * The layout is authored for border-box (e.g. a 238px rail with 16px padding, a
 * width:100% content column with 40px padding); without this reset those paddings
 * add to the widths and the panel overflows its host by ~80px, which only shows
 * once HA offsets it behind the 256px sidebar.
 */

:host,
*,
*::before,
*::after {
  box-sizing: border-box;
}

:host {
  /* Surfaces */
  --eon-bg: #efe9df;
  --eon-dark: #26221f;
  --eon-dark-inner: #322c27;
  --eon-dark-pill: #3a342e;
  --eon-card: #faf7f1;
  --eon-card-border: #eadfce;
  --eon-hairline: #e2dacc;
  --eon-hairline-soft: #eee4d3;
  --eon-track: #efe6d7;

  /* Text */
  --eon-text: #2a2521;
  --eon-muted: #8a8178;
  --eon-faint: #a99e92;
  --eon-subtle: #6b625a;
  --eon-on-dark: #f4efe7;
  --eon-on-dark-muted: #b0a596;
  --eon-on-dark-faint: #8f857b;

  /* Fuel + accents */
  --eon-elec: #c4623d;
  /* Standing charge uses one shared colour across fuels (same as gas-standing)
     so the fixed-charge floor reads identically on every chart; it stays
     distinct from both the elec (terracotta) and gas (golden) usage colours. */
  --eon-elec-standing: #d8c69a;
  --eon-elec-tile: #f6e3da;
  --eon-gas: #b8863f;
  --eon-gas-standing: #d8c69a;
  --eon-gas-tile: #f4ead6;
  --eon-accent-on-dark: #e6b78c;

  /* Green (credit / healthy / charging) */
  --eon-green: #4f7a52;
  --eon-green-light: #8fbf93;
  --eon-green-bg: #eaf1e9;
  --eon-green-text: #3f6a43;
  --eon-green-ready-bg: #2f4a35;

  /* Amber callout */
  --eon-amber-bg: #f6eede;
  --eon-amber-text: #8a6a3a;

  /* Fonts (loaded into document.head by the panel; graceful fallbacks) */
  --eon-font-ui: 'Figtree', 'Segoe UI', Roboto, system-ui, sans-serif;
  --eon-font-serif: 'Newsreader', Georgia, 'Times New Roman', serif;
  --eon-font-mono: 'Space Mono', 'SF Mono', ui-monospace, monospace;

  /* Radii */
  --eon-radius-card: 18px;
  --eon-radius-stat: 16px;
  --eon-radius-pill: 20px;
  --eon-radius-control: 12px;
  --eon-radius-tile: 10px;
}
`,Wt=o`:host {
  display: block;
}

.bars {
  display: flex;
  align-items: flex-end;
  gap: 5px;
  /* Belt-and-braces: the gap scales with bar count (set inline), but never let
     the row push the card wider than its container. */
  overflow: hidden;
}

.col {
  flex: 1;
  /* Allow columns to shrink below their content width for dense ranges. */
  min-width: 0;
  display: flex;
  justify-content: center;
  height: 100%;
  margin-inline: auto;
}

/* A day with no reading yet: a faint diagonal hatch spanning the full height,
   so it reads as "no data" rather than a genuine zero-usage bar. */
.stack--missing {
  background: repeating-linear-gradient(
    135deg,
    var(--eon-hairline) 0,
    var(--eon-hairline) 2px,
    transparent 2px,
    transparent 5px
  );
  border-radius: 3px;
}

.stack {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  height: 100%;
}

.seg {
  min-height: 1px;
}

.seg--usage {
  border-radius: 3px 3px 0 0;
}

.seg--stand {
  min-height: 2px;
}

.labels {
  display: flex;
  gap: 5px;
  margin-top: 8px;
}

.label {
  flex: 1;
  /* Without this a non-empty label's min-content width (nowrap) forces the row
     wider than the card, stretching the whole page on 90d. min-width:0 lets the
     slot shrink; the text still spills into empty neighbours via overflow. */
  min-width: 0;
  text-align: center;
  font-size: 10px;
  color: var(--eon-faint);
  font-family: var(--eon-font-mono);
  /* Labels are sparse for dense ranges (every 5th/15th bar), so let a label
     spill into its empty neighbours rather than clip to one thin bar slot -
     otherwise 30d/90d date labels get chopped to a single character. */
  overflow: visible;
  white-space: nowrap;
}
`;class jt extends rt{constructor(){super(...arguments),this.bars=[],this.usageColor="var(--eon-elec)",this.standColor="var(--eon-elec-standing)",this.offpeakColor="var(--eon-green-light)",this.height=240,this.maxBarWidth=22,this.showLabels=!0}render(){const t=Math.max(1,Math.min(5,Math.floor(150/Math.max(1,this.bars.length-1))));return j`
      <div
        class="bars"
        style="height:${this.height}px;gap:${t}px"
        role="img"
        aria-label="Daily cost - energy used stacked on the standing charge"
      >
        ${this.bars.map(t=>this._renderBar(t))}
      </div>
      ${this.showLabels?j`<div class="labels" style="gap:${t}px">
              ${this.bars.map(t=>j`<span class="label">${t.label}</span>`)}
            </div>`:U}
    `}_renderBar(t){if(t.missing)return j`
        <div
          class="col col--missing"
          style="max-width:${this.maxBarWidth}px"
          title="No usage data received for this day yet"
        >
          <div class="stack stack--missing"></div>
        </div>
      `;const e=!0===t.splitAvailable&&void 0!==t.peakPct&&void 0!==t.offpeakPct,i=e&&void 0!==t.plainPct&&t.plainPct>0,s=`color-mix(in srgb, ${this.usageColor} 42%, var(--eon-card))`,n=e?`${Tt(t.usageCost+t.standCost)} · peak ${Tt(t.peakCost??0)} + off-peak ${Tt(t.offpeakCost??0)}${i?` + usage ${Tt(t.plainCost??0)}`:""} + standing ${Tt(t.standCost)}`:`${Tt(t.usageCost+t.standCost)} · usage ${Tt(t.usageCost)} + standing ${Tt(t.standCost)}`,a=e?j`
          <div
            class="seg seg--usage"
            style="height:${t.peakPct}%;background:${this.usageColor}"
          ></div>
          ${i?j`<div
                  class="seg seg--plain"
                  style="height:${t.plainPct}%;background:${s}"
                ></div>`:U}
          <div
            class="seg seg--offpeak"
            style="height:${t.offpeakPct}%;background:${this.offpeakColor}"
          ></div>
        `:j`
          <div
            class="seg seg--usage"
            style="height:${t.usagePct}%;background:${this.usageColor}"
          ></div>
        `;return j`
      <div class="col" style="max-width:${this.maxBarWidth}px" title=${n}>
        <div class="stack">
          ${a}
          <div
            class="seg seg--stand"
            style="height:${t.standPct}%;background:${this.standColor}"
          ></div>
        </div>
      </div>
    `}}jt.styles=[Bt,Wt],t([dt({type:Array})],jt.prototype,"bars",void 0),t([dt()],jt.prototype,"usageColor",void 0),t([dt()],jt.prototype,"standColor",void 0),t([dt()],jt.prototype,"offpeakColor",void 0),t([dt({type:Number})],jt.prototype,"height",void 0),t([dt({type:Number})],jt.prototype,"maxBarWidth",void 0),t([dt({type:Boolean})],jt.prototype,"showLabels",void 0),customElements.get("eon-stacked-bar-chart")||customElements.define("eon-stacked-bar-chart",jt);const Vt=o`/* Shared building blocks for the redesigned dashboard pages. */

:host {
  display: block;
  color: var(--eon-text);
  font-family: var(--eon-font-ui);
}

.page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* --- Cards --- */

.card {
  background: var(--eon-card);
  border: 1px solid var(--eon-card-border);
  border-radius: var(--eon-radius-card);
  padding: 22px 24px;
}

.card--dark {
  background: var(--eon-dark);
  border: none;
  color: var(--eon-on-dark);
}

.card--stat {
  border-radius: var(--eon-radius-stat);
  padding: 18px 20px;
}

.card--clickable {
  cursor: pointer;
  text-align: left;
  width: 100%;
  font: inherit;
  color: inherit;
}

/* A clickable dark card keeps its light text: the generic \`color: inherit\`
   above would otherwise pull in the page's dark text. */
.card--dark.card--clickable {
  color: var(--eon-on-dark);
}

.card--clickable:focus-visible {
  outline: 2px solid var(--eon-elec);
  outline-offset: 2px;
}

/* --- Typographic helpers --- */

.serif {
  font-family: var(--eon-font-serif);
  font-weight: 400;
}

.mono {
  font-family: var(--eon-font-mono);
}

.eyebrow {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--eon-on-dark-muted);
}

.muted {
  color: var(--eon-muted);
}

.faint {
  color: var(--eon-faint);
}

/* --- Pills / badges --- */

.pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: var(--eon-radius-pill);
  padding: 5px 11px;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
}

.pill--dark {
  background: var(--eon-dark-pill);
  color: var(--eon-accent-on-dark);
  font-weight: 500;
}

.pill--green {
  background: var(--eon-green-bg);
  color: var(--eon-green-text);
}

.pill--ready {
  background: var(--eon-green-ready-bg);
  color: var(--eon-green-light);
  font-weight: 700;
  padding: 7px 15px;
}

/* --- Status dot --- */

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--eon-green);
  flex: 0 0 auto;
}

/* --- Legend --- */

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  font-size: 12px;
  color: var(--eon-muted);
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.legend-swatch {
  width: 9px;
  height: 9px;
  border-radius: 2px;
  flex: 0 0 auto;
}

/* --- Amber callout --- */

.callout {
  font-size: 14px;
  color: var(--eon-amber-text);
  background: var(--eon-amber-bg);
  border-radius: var(--eon-radius-tile);
  padding: 11px 14px;
}

/* --- Icon tiles --- */

.tile {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  flex: 0 0 auto;
}

.tile--elec {
  background: var(--eon-elec-tile);
  color: var(--eon-elec);
}

.tile--gas {
  background: var(--eon-gas-tile);
  color: var(--eon-gas);
}

/* --- Stat number --- */

.stat-label {
  font-size: 12px;
  color: var(--eon-muted);
}

.stat-value {
  font-family: var(--eon-font-serif);
  font-weight: 400;
  font-size: 26px;
  margin-top: 4px;
  line-height: 1.1;
}

.stat-sub {
  font-size: 11px;
  color: var(--eon-faint);
}

/* --- Grids --- */

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

@media (max-width: 720px) {
  .grid-2,
  .grid-4 {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 460px) {
  .grid-2,
  .grid-4 {
    grid-template-columns: 1fr;
  }
}

/* --- Loading / empty --- */

.placeholder {
  color: var(--eon-faint);
  font-size: 14px;
  padding: 24px 0;
  text-align: center;
}
`,Ut=o`.greeting {
  font-size: 13px;
  color: var(--eon-muted);
  margin-top: -6px;
}

.accent {
  color: var(--eon-accent-on-dark);
}

.accent-green {
  color: var(--eon-green);
}

/* --- Hero --- */

.hero {
  padding: 30px 32px;
}

.hero-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 30px;
  flex-wrap: wrap;
}

.hero-label {
  font-size: 14px;
}

.hero-total {
  font-size: 58px;
  line-height: 1;
  margin-top: 8px;
}

.hero-sub {
  font-size: 14px;
  color: var(--eon-subtle);
  margin-top: 8px;
}

.projection {
  text-align: right;
}

.proj-label {
  font-size: 13px;
}

.proj-value {
  font-size: 30px;
}

.proj-pill {
  margin-top: 8px;
}

.proj-collecting {
  font-size: 14px;
  max-width: 170px;
  margin-left: auto;
  margin-top: 4px;
}

.hero-split {
  margin-top: 26px;
}

.split-bar {
  display: flex;
  height: 14px;
  border-radius: 8px;
  overflow: hidden;
  background: var(--eon-track);
}

.split-seg {
  height: 100%;
}

.split-legend {
  margin-top: 12px;
  font-size: 13px;
  color: var(--eon-subtle);
  gap: 22px;
}

.split-val {
  color: var(--eon-text);
}

.hero-callout {
  margin-top: 14px;
}

/* --- Fuel cards --- */

.fuel-card {
  display: flex;
  flex-direction: column;
}

.fuel-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.fuel-name {
  display: flex;
  align-items: center;
  gap: 9px;
}

.fuel-name .tile {
  width: 30px;
  height: 30px;
}

.fuel-label {
  font-weight: 700;
  font-size: 15px;
}

.fuel-serial {
  font-size: 11px;
  color: var(--eon-faint);
}

.fuel-cost {
  font-size: 22px;
}

.fuel-chart,
.fuel-chart-empty {
  height: 88px;
}

/* A chart-style legend row (blob + muted label); wraps when the card is narrow. */
.fuel-foot {
  margin-top: 14px;
  gap: 12px 16px;
}

/* --- Tariff + health row --- */

.tariff-health {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 20px;
}

@media (max-width: 720px) {
  .tariff-health {
    grid-template-columns: 1fr;
  }
}

.tariff-card {
  padding: 22px 26px;
}

.tariff-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.tariff-name {
  font-size: 23px;
  margin-top: 6px;
}

.tariff-windows {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 18px;
}

.tariff-window {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 20px;
}

.tariff-window-label {
  font-size: 15px;
  font-weight: 700;
}

.tariff-window-times {
  font-size: 15px;
  color: var(--eon-on-dark-muted);
  font-variant-numeric: tabular-nums;
}

.tariff-flat-hint {
  margin-top: 16px;
  font-size: 13px;
  color: var(--eon-on-dark-muted);
}

/* Time-of-use tariff whose rate windows are still loading. */
.tariff-loading-hint {
  font-style: italic;
  animation: tariff-loading-pulse 1.6s ease-in-out infinite;
}

@keyframes tariff-loading-pulse {
  0%,
  100% {
    opacity: 0.55;
  }
  50% {
    opacity: 1;
  }
}

/* --- Health card --- */

.health-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.health-title {
  font-size: 14px;
  font-weight: 700;
}

.health-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--eon-green);
}

.health-row {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  font-size: 13px;
}

.health-value {
  color: var(--eon-text);
  font-weight: 600;
}

.health-backfill {
  margin-top: 14px;
}

.health-backfill-head {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  margin-bottom: 5px;
}

.progress {
  height: 6px;
  background: var(--eon-track);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--eon-green);
}
`;class Yt extends rt{constructor(){super(...arguments),this.summary=null,this.refreshToken=0,this.showProjection=!0,this.showStandingCallout=!0,this.showMeterHealth=!0,this._history={},this._backfill=new gt(this,t=>ft(t)),this._fetchedToken=-1,this._fetching=new Set}updated(){if(!this.hass||!this.summary)return;this.refreshToken!==this._fetchedToken&&(this._fetchedToken=this.refreshToken,this._history={},this._fetching.clear());const t=(new Date).getDate(),e=Math.min(62,t+31);for(const t of this.summary.meters){const i=t.serial;!i||this._history[i]||this._fetching.has(i)||this._fetch(i,e)}}async _fetch(t,e){this._fetching.add(t);try{const i=await pt(this.hass,t,e);this._history={...this._history,[t]:i.entries}}catch{this._history={...this._history,[t]:[]}}finally{this._fetching.delete(t)}}_split(t){return t?.serial?function(t,e,i,s){const n=e??0,a=i??0,o=s.getFullYear(),r=s.getMonth();let l=0,h=0,c=0,d=0;for(const e of t){const t=new Date(`${e.date}T00:00:00`);isNaN(t.getTime())||t.getFullYear()===o&&t.getMonth()===r&&(l+=It(e,n),h+=a,c++,e.missing||d++)}return{usage:Ft(l),standing:Ft(h),total:Ft(l+h),days:c,usageDays:d}}(this._history[t.serial]??[],t.unit_rate,t.standing_charge,new Date):{usage:0,standing:0,total:0,days:0,usageDays:0}}_nav(t){this.dispatchEvent(new CustomEvent("navigate",{detail:{page:t},bubbles:!0,composed:!0}))}render(){if(!this.summary)return j`<div class="placeholder">Loading…</div>`;const t=new Date,e=this.hass?.language??"en",i=bt(this.summary,"electricity"),s=bt(this.summary,"gas"),n=this._split(i),a=this._split(s),o=Ft(n.usage+a.usage),r=Ft(n.standing+a.standing),l=Ft(o+r),h=t.toLocaleDateString(e,{month:"long"}),c=Math.max(n.usageDays,a.usageDays),d=(i?.standing_charge??0)+(s?.standing_charge??0),u=c>0?Ft(o/c+d):0,f=function(t,e,i,s){if(e<3)return null;const n=new Date(s.getFullYear(),s.getMonth()+1,0).getDate();return Ft(t/e*n+Math.max(0,i??0)*n)}(o,c,d,t);return j`
      <div class="page">
        <div class="greeting">
          ${function(t){const e=t.getHours();return e<12?"Good morning":e<18?"Good afternoon":"Good evening"}(t)} ·
          ${t.toLocaleDateString(e,{weekday:"long",day:"numeric",month:"long"})}
        </div>

        ${this._renderHero(h,l,o,r,c,u,f)}
        ${this._renderFuelCards(i,n,s,a)}
        ${this._renderTariffAndHealth(i,s)}
      </div>
    `}_renderHero(t,e,i,s,n,a,o){const r=e>0?i/e*100:0,l=e>0?s/e*100:0,h=e>0?s/e:0;return j`
      <div class="card hero">
        <div class="hero-top">
          <div>
            <div class="muted hero-label">
              Spent so far in ${t} · gas + electricity
            </div>
            <div class="serif hero-total">${Tt(e)}</div>
            <div class="hero-sub">
              ${n} day${1===n?"":"s"} of readings · about
              <b>${Tt(a)}</b> a day
            </div>
          </div>
          ${this._renderProjection(o)}
        </div>

        <div class="hero-split">
          <div class="split-bar" role="img" aria-label="Usage versus standing charge">
            <div
              class="split-seg"
              style="width:${r}%;background:var(--eon-elec)"
            ></div>
            <div
              class="split-seg"
              style="width:${l}%;background:var(--eon-elec-standing)"
            ></div>
          </div>
          <div class="legend split-legend">
            <span class="legend-item">
              <span class="legend-swatch" style="background:var(--eon-elec)"></span>
              Energy used <b class="split-val">${Tt(i)}</b>
            </span>
            <span class="legend-item">
              <span
                class="legend-swatch"
                style="background:var(--eon-elec-standing)"
              ></span>
              Standing charge <b class="split-val">${Tt(s)}</b>
            </span>
          </div>
          ${this.showStandingCallout&&h>=.4&&s>0?j`<div class="callout hero-callout">
                  ${h>=.5?"Over half":"A large part"} of this month's bill
                  -
                  <b>${Tt(s)}</b> - is the fixed daily standing charge
                  you pay before using anything.
                </div>`:U}
        </div>
      </div>
    `}_renderProjection(t){if(!this.showProjection)return U;if(null==t)return j`
        <div class="projection">
          <div class="muted proj-label">On track for</div>
          <div class="muted proj-collecting">Collecting this month's data…</div>
        </div>
      `;const e=new Date,i=this.summary?.meters??[];let s=0,n=i.length>0;for(const t of i){const i=t.serial?this._history[t.serial]??null:null,a=i?Rt(i,t.unit_rate,t.standing_charge,e).previousMonth:null;if(null==a){n=!1;break}s+=a}const a=n?Ft(t-Ft(s)):null;return j`
      <div class="projection">
        <div class="muted proj-label">On track for</div>
        <div class="serif proj-value">~${Tt(t)}</div>
        ${null!=a?j`<span class="pill pill--green proj-pill">
                ${a<=0?"▼":"▲"} ${Tt(Math.abs(a))} vs last month
              </span>`:U}
      </div>
    `}_renderFuelCards(t,e,i,s){return j`
      <div class="grid-2">
        ${this._renderFuelCard("electricity",t,e)}
        ${this._renderFuelCard("gas",i,s)}
      </div>
    `}_renderFuelCard(t,e,i){const s=xt[t];if(!e)return j`<div class="card fuel-card">
        <div class="muted">No ${s.label.toLowerCase()} meter.</div>
      </div>`;const n=zt((e.serial?this._history[e.serial]??[]:[]).slice(-7),e.unit_rate,e.standing_charge,7,this.hass?.language??"en");return j`
      <button
        class="card fuel-card card--clickable"
        @click=${()=>this._nav("gas"===t?"gas":"elec")}
      >
        <div class="fuel-head">
          <div class="fuel-name">
            <span class="tile ${s.tileClass}">
              <ha-icon .icon=${s.icon} style="--mdc-icon-size:16px"></ha-icon>
            </span>
            <div>
              <div class="fuel-label">${s.label}</div>
              <div class="mono fuel-serial">${e.serial??"-"}</div>
            </div>
          </div>
          <div class="serif fuel-cost">${Tt(i.total)}</div>
        </div>
        ${n.length?j`<eon-stacked-bar-chart
                class="fuel-chart"
                .bars=${n}
                usageColor=${s.usageColor}
                standColor=${s.standColor}
                .height=${88}
                .maxBarWidth=${13}
                .showLabels=${!1}
              ></eon-stacked-bar-chart>`:j`<div class="fuel-chart-empty"></div>`}
        <div class="legend fuel-foot">${this._fuelFootItems(t,e)}</div>
      </button>
    `}_legendItem(t,e){return j`<span class="legend-item">
      <span class="legend-swatch" style="background:${t}"></span>${e}
    </span>`}_fuelFootItems(t,e){const i=xt[t],s=this._legendItem(i.standColor,`${Dt(e.standing_charge,0)} /day standing`),{peak:n,offPeak:a}=Pt(Ct(this.hass,e.serial??null));return At(this.hass,e.serial??null)&&null!=n&&null!=a&&n!==a?j`
        ${this._legendItem("var(--eon-green-light)",`${Dt(a)} off-peak`)}
        ${this._legendItem(i.usageColor,`${Dt(n)} peak`)} ${s}
      `:j`
      ${this._legendItem(i.usageColor,`${Dt(e.unit_rate)} /kWh`)}
      ${s}
    `}_renderTariffAndHealth(t,e){return j`
      <div class="tariff-health">
        ${this._renderTariffCard(t,e)}
        ${this.showMeterHealth?this._renderHealthCard(t??e):U}
      </div>
    `}_renderTariffCard(t,e){const i=t?.tariff_name??e?.tariff_name??"Tariff unavailable",s=At(this.hass,t?.serial??null),n=s||At(this.hass,e?.serial??null),a=function(t){const e=[];for(const i of t){const t=e[e.length-1];t&&t.offPeak===i.isOffPeak?t.end=i.end:e.push({offPeak:i.isOffPeak,start:i.start,end:i.end})}const i=(t,e)=>{const i=new Date(t);if(isNaN(i.getTime()))return"";const s=i.getHours(),n=i.getMinutes();return e&&0===s&&0===n?"24:00":`${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}`},s={offPeak:[],peak:[]};for(const t of e){const e=`${i(t.start,!1)}–${i(t.end,!0)}`;(t.offPeak?s.offPeak:s.peak).push(e)}return s}(Ct(this.hass,t?.serial??null)),o=s&&(a.offPeak.length>0||a.peak.length>0);return j`
      <button
        class="card card--dark tariff-card card--clickable"
        @click=${()=>this._nav("tariff")}
      >
        <div class="tariff-head">
          <div>
            <div class="eyebrow">Your tariff</div>
            <div class="serif tariff-name">${i}</div>
          </div>
          <span class="pill pill--dark">${n?"Time-of-use":"Flat rate"}</span>
        </div>
        ${o?j`<div class="tariff-windows">
                ${a.offPeak.length?this._windowRow("Off-peak",a.offPeak,"var(--eon-green-light)"):U}
                ${a.peak.length?this._windowRow("Peak",a.peak,"var(--eon-elec)"):U}
              </div>`:n?j`<div class="tariff-flat-hint tariff-loading-hint">
                  Getting tariff rate figures…
                </div>`:j`<div class="tariff-flat-hint">Same price around the clock.</div>`}
      </button>
    `}_windowRow(t,e,i){return j`
      <div class="tariff-window">
        <span class="tariff-window-label" style="color:${i}">${t}</span>
        <span class="tariff-window-times">${e.join(", ")}</span>
      </div>
    `}_renderHealthCard(t){const e=this.hass?.language??"en",i=this._backfill.data,s=mt(i).pct??(!1===i?.enabled?0:100),n=this.summary?.meters.length??0,a=null!=t?.latest_reading?`${t.latest_reading.toLocaleString(e)} · ${Ot(t.latest_reading_date,e)}`:"-";return j`
      <div class="card health-card">
        <div class="health-head">
          <div class="health-title">Meter health</div>
          <span class="health-status"> <span class="dot"></span>All healthy </span>
        </div>
        <div class="health-row">
          <span class="muted">Latest reading</span>
          <span class="health-value">${a}</span>
        </div>
        <div class="health-row">
          <span class="muted">Data completeness</span>
          <span class="health-value accent-green"
            >100% · ${n} meter${1===n?"":"s"}</span
          >
        </div>
        <div class="health-backfill">
          <div class="health-backfill-head faint">
            <span>Historical backfill</span>
            <span>${s}%${s>=100?" · done":""}</span>
          </div>
          <div class="progress">
            <div class="progress-fill" style="width:${s}%"></div>
          </div>
        </div>
      </div>
    `}}Yt.styles=[Bt,Vt,Ut],t([dt({attribute:!1})],Yt.prototype,"hass",void 0),t([dt({attribute:!1})],Yt.prototype,"summary",void 0),t([dt({type:Number})],Yt.prototype,"refreshToken",void 0),t([dt({type:Boolean})],Yt.prototype,"showProjection",void 0),t([dt({type:Boolean})],Yt.prototype,"showStandingCallout",void 0),t([dt({type:Boolean})],Yt.prototype,"showMeterHealth",void 0),t([ut()],Yt.prototype,"_history",void 0),customElements.get("eon-overview-page")||customElements.define("eon-overview-page",Yt);const qt=o`.range-picker {
  display: inline-flex;
  gap: 0;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--eon-divider);
}

.range-btn {
  all: unset;
  cursor: pointer;
  padding: 4px 12px;
  font-size: 0.8em;
  font-weight: 500;
  color: var(--eon-text-secondary);
  background: transparent;
  border-right: 1px solid var(--eon-divider);
  transition:
    background 0.15s ease,
    color 0.15s ease;
}

.range-btn:last-child {
  border-right: none;
}

.range-btn:hover {
  background: var(--eon-divider);
}

.range-btn:focus-visible {
  outline: 2px solid var(--eon-primary);
  outline-offset: -2px;
}

/* Prefer the dashboard's dark brand colour when present (the panel pages), so
   the selected range reads clearly on the warm-cream surface. Falls back to the
   HA-theme primary in the legacy Lovelace cards, which don't define --eon-dark. */
.range-btn.active {
  background: var(--eon-dark, var(--eon-primary));
  color: var(--eon-on-dark, #fff);
}
`,Xt=[{label:"7d",value:7},{label:"30d",value:30},{label:"90d",value:90},{label:"1y",value:365}];class Kt extends rt{constructor(){super(...arguments),this.value=7,this.options=Xt}render(){const t=this.options.findIndex(t=>t.value===this.value),e=t>=0?t:0;return j`
      <div class="range-picker" role="radiogroup" aria-label="Time range">
        ${this.options.map((t,i)=>j`
            <button
              type="button"
              class="range-btn ${this.value===t.value?"active":""}"
              role="radio"
              aria-checked=${this.value===t.value?"true":"false"}
              tabindex=${i===e?"0":"-1"}
              @keydown=${t=>this._onKeydown(t,i)}
              @click=${()=>this._select(t.value)}
            >
              ${t.label}
            </button>
          `)}
      </div>
    `}_select(t){t!==this.value&&(this.value=t,this.dispatchEvent(new CustomEvent("range-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_onKeydown(t,e){let i=null;if("ArrowLeft"===t.key||"ArrowUp"===t.key?i=(e-1+this.options.length)%this.options.length:"ArrowRight"===t.key||"ArrowDown"===t.key?i=(e+1)%this.options.length:"Home"===t.key?i=0:"End"===t.key?i=this.options.length-1:" "!==t.key&&"Enter"!==t.key||(i=e),null==i)return;t.preventDefault();const s=this.options[i]?.value;null!=s&&(this._select(s),this.updateComplete.then(()=>{const t=this.renderRoot.querySelectorAll(".range-btn");t[i]?.focus()}))}}Kt.styles=[qt],t([dt({type:Number})],Kt.prototype,"value",void 0),t([dt({type:Array})],Kt.prototype,"options",void 0),customElements.get("eon-range-picker")||customElements.define("eon-range-picker",Kt);const Gt=6048e5,Qt=6e4,Zt=36e5,Jt=Symbol.for("constructDateFrom");function te(t,e){return"function"==typeof t?t(e):t&&"object"==typeof t&&Jt in t?t[Jt](e):t instanceof Date?new t.constructor(e):new Date(e)}function ee(t,e){return te(e||t,t)}function ie(t,e,i){const s=ee(t,i?.in);return isNaN(e)?te(t,NaN):e?(s.setDate(s.getDate()+e),s):s}let se={};function ne(){return se}function ae(t,e){const i=ne(),s=e?.weekStartsOn??e?.locale?.options?.weekStartsOn??i.weekStartsOn??i.locale?.options?.weekStartsOn??0,n=ee(t,e?.in),a=n.getDay(),o=(a<s?7:0)+a-s;return n.setDate(n.getDate()-o),n.setHours(0,0,0,0),n}function oe(t,e){return ae(t,{...e,weekStartsOn:1})}function re(t,e){const i=ee(t,e?.in),s=i.getFullYear(),n=te(i,0);n.setFullYear(s+1,0,4),n.setHours(0,0,0,0);const a=oe(n),o=te(i,0);o.setFullYear(s,0,4),o.setHours(0,0,0,0);const r=oe(o);return i.getTime()>=a.getTime()?s+1:i.getTime()>=r.getTime()?s:s-1}function le(t){const e=ee(t),i=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate(),e.getHours(),e.getMinutes(),e.getSeconds(),e.getMilliseconds()));return i.setUTCFullYear(e.getFullYear()),+t-+i}function he(t,e){const i=ee(t,e?.in);return i.setHours(0,0,0,0),i}function ce(t,e,i){const[s,n]=function(t,...e){const i=te.bind(null,e.find(t=>"object"==typeof t));return e.map(i)}(0,t,e),a=he(s),o=he(n),r=+a-le(a),l=+o-le(o);return Math.round((r-l)/864e5)}function de(t){return!(!((e=t)instanceof Date||"object"==typeof e&&"[object Date]"===Object.prototype.toString.call(e))&&"number"!=typeof t||isNaN(+ee(t)));var e}const ue={lessThanXSeconds:{one:"less than a second",other:"less than {{count}} seconds"},xSeconds:{one:"1 second",other:"{{count}} seconds"},halfAMinute:"half a minute",lessThanXMinutes:{one:"less than a minute",other:"less than {{count}} minutes"},xMinutes:{one:"1 minute",other:"{{count}} minutes"},aboutXHours:{one:"about 1 hour",other:"about {{count}} hours"},xHours:{one:"1 hour",other:"{{count}} hours"},xDays:{one:"1 day",other:"{{count}} days"},aboutXWeeks:{one:"about 1 week",other:"about {{count}} weeks"},xWeeks:{one:"1 week",other:"{{count}} weeks"},aboutXMonths:{one:"about 1 month",other:"about {{count}} months"},xMonths:{one:"1 month",other:"{{count}} months"},aboutXYears:{one:"about 1 year",other:"about {{count}} years"},xYears:{one:"1 year",other:"{{count}} years"},overXYears:{one:"over 1 year",other:"over {{count}} years"},almostXYears:{one:"almost 1 year",other:"almost {{count}} years"}};function fe(t){return(e={})=>{const i=e.width?String(e.width):t.defaultWidth;return t.formats[i]||t.formats[t.defaultWidth]}}const pe={date:fe({formats:{full:"EEEE, MMMM do, y",long:"MMMM do, y",medium:"MMM d, y",short:"MM/dd/yyyy"},defaultWidth:"full"}),time:fe({formats:{full:"h:mm:ss a zzzz",long:"h:mm:ss a z",medium:"h:mm:ss a",short:"h:mm a"},defaultWidth:"full"}),dateTime:fe({formats:{full:"{{date}} 'at' {{time}}",long:"{{date}} 'at' {{time}}",medium:"{{date}}, {{time}}",short:"{{date}}, {{time}}"},defaultWidth:"full"})},ge={lastWeek:"'last' eeee 'at' p",yesterday:"'yesterday at' p",today:"'today at' p",tomorrow:"'tomorrow at' p",nextWeek:"eeee 'at' p",other:"P"};function me(t){return(e,i)=>{let s;if("formatting"===(i?.context?String(i.context):"standalone")&&t.formattingValues){const e=t.defaultFormattingWidth||t.defaultWidth,n=i?.width?String(i.width):e;s=t.formattingValues[n]||t.formattingValues[e]}else{const e=t.defaultWidth,n=i?.width?String(i.width):t.defaultWidth;s=t.values[n]||t.values[e]}return s[t.argumentCallback?t.argumentCallback(e):e]}}function be(t){return(e,i={})=>{const s=i.width,n=s&&t.matchPatterns[s]||t.matchPatterns[t.defaultMatchWidth],a=e.match(n);if(!a)return null;const o=a[0],r=s&&t.parsePatterns[s]||t.parsePatterns[t.defaultParseWidth],l=Array.isArray(r)?function(t,e){for(let i=0;i<t.length;i++)if(e(t[i]))return i;return}(r,t=>t.test(o)):function(t,e){for(const i in t)if(Object.prototype.hasOwnProperty.call(t,i)&&e(t[i]))return i;return}(r,t=>t.test(o));let h;h=t.valueCallback?t.valueCallback(l):l,h=i.valueCallback?i.valueCallback(h):h;return{value:h,rest:e.slice(o.length)}}}var ve;const xe={code:"en-US",formatDistance:(t,e,i)=>{let s;const n=ue[t];return s="string"==typeof n?n:1===e?n.one:n.other.replace("{{count}}",e.toString()),i?.addSuffix?i.comparison&&i.comparison>0?"in "+s:s+" ago":s},formatLong:pe,formatRelative:(t,e,i,s)=>ge[t],localize:{ordinalNumber:(t,e)=>{const i=Number(t),s=i%100;if(s>20||s<10)switch(s%10){case 1:return i+"st";case 2:return i+"nd";case 3:return i+"rd"}return i+"th"},era:me({values:{narrow:["B","A"],abbreviated:["BC","AD"],wide:["Before Christ","Anno Domini"]},defaultWidth:"wide"}),quarter:me({values:{narrow:["1","2","3","4"],abbreviated:["Q1","Q2","Q3","Q4"],wide:["1st quarter","2nd quarter","3rd quarter","4th quarter"]},defaultWidth:"wide",argumentCallback:t=>t-1}),month:me({values:{narrow:["J","F","M","A","M","J","J","A","S","O","N","D"],abbreviated:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],wide:["January","February","March","April","May","June","July","August","September","October","November","December"]},defaultWidth:"wide"}),day:me({values:{narrow:["S","M","T","W","T","F","S"],short:["Su","Mo","Tu","We","Th","Fr","Sa"],abbreviated:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],wide:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]},defaultWidth:"wide"}),dayPeriod:me({values:{narrow:{am:"a",pm:"p",midnight:"mi",noon:"n",morning:"morning",afternoon:"afternoon",evening:"evening",night:"night"},abbreviated:{am:"AM",pm:"PM",midnight:"midnight",noon:"noon",morning:"morning",afternoon:"afternoon",evening:"evening",night:"night"},wide:{am:"a.m.",pm:"p.m.",midnight:"midnight",noon:"noon",morning:"morning",afternoon:"afternoon",evening:"evening",night:"night"}},defaultWidth:"wide",formattingValues:{narrow:{am:"a",pm:"p",midnight:"mi",noon:"n",morning:"in the morning",afternoon:"in the afternoon",evening:"in the evening",night:"at night"},abbreviated:{am:"AM",pm:"PM",midnight:"midnight",noon:"noon",morning:"in the morning",afternoon:"in the afternoon",evening:"in the evening",night:"at night"},wide:{am:"a.m.",pm:"p.m.",midnight:"midnight",noon:"noon",morning:"in the morning",afternoon:"in the afternoon",evening:"in the evening",night:"at night"}},defaultFormattingWidth:"wide"})},match:{ordinalNumber:(ve={matchPattern:/^(\d+)(th|st|nd|rd)?/i,parsePattern:/\d+/i,valueCallback:t=>parseInt(t,10)},(t,e={})=>{const i=t.match(ve.matchPattern);if(!i)return null;const s=i[0],n=t.match(ve.parsePattern);if(!n)return null;let a=ve.valueCallback?ve.valueCallback(n[0]):n[0];return a=e.valueCallback?e.valueCallback(a):a,{value:a,rest:t.slice(s.length)}}),era:be({matchPatterns:{narrow:/^(b|a)/i,abbreviated:/^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,wide:/^(before christ|before common era|anno domini|common era)/i},defaultMatchWidth:"wide",parsePatterns:{any:[/^b/i,/^(a|c)/i]},defaultParseWidth:"any"}),quarter:be({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](th|st|nd|rd)? quarter/i},defaultMatchWidth:"wide",parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:"any",valueCallback:t=>t+1}),month:be({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,wide:/^(january|february|march|april|may|june|july|august|september|october|november|december)/i},defaultMatchWidth:"wide",parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^may/i,/^jun/i,/^jul/i,/^au/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:"any"}),day:be({matchPatterns:{narrow:/^[smtwf]/i,short:/^(su|mo|tu|we|th|fr|sa)/i,abbreviated:/^(sun|mon|tue|wed|thu|fri|sat)/i,wide:/^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i},defaultMatchWidth:"wide",parsePatterns:{narrow:[/^s/i,/^m/i,/^t/i,/^w/i,/^t/i,/^f/i,/^s/i],any:[/^su/i,/^m/i,/^tu/i,/^w/i,/^th/i,/^f/i,/^sa/i]},defaultParseWidth:"any"}),dayPeriod:be({matchPatterns:{narrow:/^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,any:/^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i},defaultMatchWidth:"any",parsePatterns:{any:{am:/^a/i,pm:/^p/i,midnight:/^mi/i,noon:/^no/i,morning:/morning/i,afternoon:/afternoon/i,evening:/evening/i,night:/night/i}},defaultParseWidth:"any"})},options:{weekStartsOn:0,firstWeekContainsDate:1}};function ye(t,e){const i=ee(t,e?.in),s=ce(i,function(t,e){const i=ee(t,e?.in);return i.setFullYear(i.getFullYear(),0,1),i.setHours(0,0,0,0),i}(i));return s+1}function _e(t,e){const i=ee(t,e?.in),s=+oe(i)-+function(t,e){const i=re(t,e),s=te(t,0);return s.setFullYear(i,0,4),s.setHours(0,0,0,0),oe(s)}(i);return Math.round(s/Gt)+1}function we(t,e){const i=ee(t,e?.in),s=i.getFullYear(),n=ne(),a=e?.firstWeekContainsDate??e?.locale?.options?.firstWeekContainsDate??n.firstWeekContainsDate??n.locale?.options?.firstWeekContainsDate??1,o=te(e?.in||t,0);o.setFullYear(s+1,0,a),o.setHours(0,0,0,0);const r=ae(o,e),l=te(e?.in||t,0);l.setFullYear(s,0,a),l.setHours(0,0,0,0);const h=ae(l,e);return+i>=+r?s+1:+i>=+h?s:s-1}function ke(t,e){const i=ee(t,e?.in),s=+ae(i,e)-+function(t,e){const i=ne(),s=e?.firstWeekContainsDate??e?.locale?.options?.firstWeekContainsDate??i.firstWeekContainsDate??i.locale?.options?.firstWeekContainsDate??1,n=we(t,e),a=te(e?.in||t,0);return a.setFullYear(n,0,s),a.setHours(0,0,0,0),ae(a,e)}(i,e);return Math.round(s/Gt)+1}function Me(t,e){return(t<0?"-":"")+Math.abs(t).toString().padStart(e,"0")}const $e={y(t,e){const i=t.getFullYear(),s=i>0?i:1-i;return Me("yy"===e?s%100:s,e.length)},M(t,e){const i=t.getMonth();return"M"===e?String(i+1):Me(i+1,2)},d:(t,e)=>Me(t.getDate(),e.length),a(t,e){const i=t.getHours()/12>=1?"pm":"am";switch(e){case"a":case"aa":return i.toUpperCase();case"aaa":return i;case"aaaaa":return i[0];default:return"am"===i?"a.m.":"p.m."}},h:(t,e)=>Me(t.getHours()%12||12,e.length),H:(t,e)=>Me(t.getHours(),e.length),m:(t,e)=>Me(t.getMinutes(),e.length),s:(t,e)=>Me(t.getSeconds(),e.length),S(t,e){const i=e.length,s=t.getMilliseconds();return Me(Math.trunc(s*Math.pow(10,i-3)),e.length)}},Se="midnight",Ce="noon",Pe="morning",Ae="afternoon",Te="evening",De="night",Ee={G:function(t,e,i){const s=t.getFullYear()>0?1:0;switch(e){case"G":case"GG":case"GGG":return i.era(s,{width:"abbreviated"});case"GGGGG":return i.era(s,{width:"narrow"});default:return i.era(s,{width:"wide"})}},y:function(t,e,i){if("yo"===e){const e=t.getFullYear(),s=e>0?e:1-e;return i.ordinalNumber(s,{unit:"year"})}return $e.y(t,e)},Y:function(t,e,i,s){const n=we(t,s),a=n>0?n:1-n;if("YY"===e){return Me(a%100,2)}return"Yo"===e?i.ordinalNumber(a,{unit:"year"}):Me(a,e.length)},R:function(t,e){return Me(re(t),e.length)},u:function(t,e){return Me(t.getFullYear(),e.length)},Q:function(t,e,i){const s=Math.ceil((t.getMonth()+1)/3);switch(e){case"Q":return String(s);case"QQ":return Me(s,2);case"Qo":return i.ordinalNumber(s,{unit:"quarter"});case"QQQ":return i.quarter(s,{width:"abbreviated",context:"formatting"});case"QQQQQ":return i.quarter(s,{width:"narrow",context:"formatting"});default:return i.quarter(s,{width:"wide",context:"formatting"})}},q:function(t,e,i){const s=Math.ceil((t.getMonth()+1)/3);switch(e){case"q":return String(s);case"qq":return Me(s,2);case"qo":return i.ordinalNumber(s,{unit:"quarter"});case"qqq":return i.quarter(s,{width:"abbreviated",context:"standalone"});case"qqqqq":return i.quarter(s,{width:"narrow",context:"standalone"});default:return i.quarter(s,{width:"wide",context:"standalone"})}},M:function(t,e,i){const s=t.getMonth();switch(e){case"M":case"MM":return $e.M(t,e);case"Mo":return i.ordinalNumber(s+1,{unit:"month"});case"MMM":return i.month(s,{width:"abbreviated",context:"formatting"});case"MMMMM":return i.month(s,{width:"narrow",context:"formatting"});default:return i.month(s,{width:"wide",context:"formatting"})}},L:function(t,e,i){const s=t.getMonth();switch(e){case"L":return String(s+1);case"LL":return Me(s+1,2);case"Lo":return i.ordinalNumber(s+1,{unit:"month"});case"LLL":return i.month(s,{width:"abbreviated",context:"standalone"});case"LLLLL":return i.month(s,{width:"narrow",context:"standalone"});default:return i.month(s,{width:"wide",context:"standalone"})}},w:function(t,e,i,s){const n=ke(t,s);return"wo"===e?i.ordinalNumber(n,{unit:"week"}):Me(n,e.length)},I:function(t,e,i){const s=_e(t);return"Io"===e?i.ordinalNumber(s,{unit:"week"}):Me(s,e.length)},d:function(t,e,i){return"do"===e?i.ordinalNumber(t.getDate(),{unit:"date"}):$e.d(t,e)},D:function(t,e,i){const s=ye(t);return"Do"===e?i.ordinalNumber(s,{unit:"dayOfYear"}):Me(s,e.length)},E:function(t,e,i){const s=t.getDay();switch(e){case"E":case"EE":case"EEE":return i.day(s,{width:"abbreviated",context:"formatting"});case"EEEEE":return i.day(s,{width:"narrow",context:"formatting"});case"EEEEEE":return i.day(s,{width:"short",context:"formatting"});default:return i.day(s,{width:"wide",context:"formatting"})}},e:function(t,e,i,s){const n=t.getDay(),a=(n-s.weekStartsOn+8)%7||7;switch(e){case"e":return String(a);case"ee":return Me(a,2);case"eo":return i.ordinalNumber(a,{unit:"day"});case"eee":return i.day(n,{width:"abbreviated",context:"formatting"});case"eeeee":return i.day(n,{width:"narrow",context:"formatting"});case"eeeeee":return i.day(n,{width:"short",context:"formatting"});default:return i.day(n,{width:"wide",context:"formatting"})}},c:function(t,e,i,s){const n=t.getDay(),a=(n-s.weekStartsOn+8)%7||7;switch(e){case"c":return String(a);case"cc":return Me(a,e.length);case"co":return i.ordinalNumber(a,{unit:"day"});case"ccc":return i.day(n,{width:"abbreviated",context:"standalone"});case"ccccc":return i.day(n,{width:"narrow",context:"standalone"});case"cccccc":return i.day(n,{width:"short",context:"standalone"});default:return i.day(n,{width:"wide",context:"standalone"})}},i:function(t,e,i){const s=t.getDay(),n=0===s?7:s;switch(e){case"i":return String(n);case"ii":return Me(n,e.length);case"io":return i.ordinalNumber(n,{unit:"day"});case"iii":return i.day(s,{width:"abbreviated",context:"formatting"});case"iiiii":return i.day(s,{width:"narrow",context:"formatting"});case"iiiiii":return i.day(s,{width:"short",context:"formatting"});default:return i.day(s,{width:"wide",context:"formatting"})}},a:function(t,e,i){const s=t.getHours()/12>=1?"pm":"am";switch(e){case"a":case"aa":return i.dayPeriod(s,{width:"abbreviated",context:"formatting"});case"aaa":return i.dayPeriod(s,{width:"abbreviated",context:"formatting"}).toLowerCase();case"aaaaa":return i.dayPeriod(s,{width:"narrow",context:"formatting"});default:return i.dayPeriod(s,{width:"wide",context:"formatting"})}},b:function(t,e,i){const s=t.getHours();let n;switch(n=12===s?Ce:0===s?Se:s/12>=1?"pm":"am",e){case"b":case"bb":return i.dayPeriod(n,{width:"abbreviated",context:"formatting"});case"bbb":return i.dayPeriod(n,{width:"abbreviated",context:"formatting"}).toLowerCase();case"bbbbb":return i.dayPeriod(n,{width:"narrow",context:"formatting"});default:return i.dayPeriod(n,{width:"wide",context:"formatting"})}},B:function(t,e,i){const s=t.getHours();let n;switch(n=s>=17?Te:s>=12?Ae:s>=4?Pe:De,e){case"B":case"BB":case"BBB":return i.dayPeriod(n,{width:"abbreviated",context:"formatting"});case"BBBBB":return i.dayPeriod(n,{width:"narrow",context:"formatting"});default:return i.dayPeriod(n,{width:"wide",context:"formatting"})}},h:function(t,e,i){if("ho"===e){let e=t.getHours()%12;return 0===e&&(e=12),i.ordinalNumber(e,{unit:"hour"})}return $e.h(t,e)},H:function(t,e,i){return"Ho"===e?i.ordinalNumber(t.getHours(),{unit:"hour"}):$e.H(t,e)},K:function(t,e,i){const s=t.getHours()%12;return"Ko"===e?i.ordinalNumber(s,{unit:"hour"}):Me(s,e.length)},k:function(t,e,i){let s=t.getHours();return 0===s&&(s=24),"ko"===e?i.ordinalNumber(s,{unit:"hour"}):Me(s,e.length)},m:function(t,e,i){return"mo"===e?i.ordinalNumber(t.getMinutes(),{unit:"minute"}):$e.m(t,e)},s:function(t,e,i){return"so"===e?i.ordinalNumber(t.getSeconds(),{unit:"second"}):$e.s(t,e)},S:function(t,e){return $e.S(t,e)},X:function(t,e,i){const s=t.getTimezoneOffset();if(0===s)return"Z";switch(e){case"X":return ze(s);case"XXXX":case"XX":return Le(s);default:return Le(s,":")}},x:function(t,e,i){const s=t.getTimezoneOffset();switch(e){case"x":return ze(s);case"xxxx":case"xx":return Le(s);default:return Le(s,":")}},O:function(t,e,i){const s=t.getTimezoneOffset();switch(e){case"O":case"OO":case"OOO":return"GMT"+Oe(s,":");default:return"GMT"+Le(s,":")}},z:function(t,e,i){const s=t.getTimezoneOffset();switch(e){case"z":case"zz":case"zzz":return"GMT"+Oe(s,":");default:return"GMT"+Le(s,":")}},t:function(t,e,i){return Me(Math.trunc(+t/1e3),e.length)},T:function(t,e,i){return Me(+t,e.length)}};function Oe(t,e=""){const i=t>0?"-":"+",s=Math.abs(t),n=Math.trunc(s/60),a=s%60;return 0===a?i+String(n):i+String(n)+e+Me(a,2)}function ze(t,e){if(t%60==0){return(t>0?"-":"+")+Me(Math.abs(t)/60,2)}return Le(t,e)}function Le(t,e=""){const i=t>0?"-":"+",s=Math.abs(t);return i+Me(Math.trunc(s/60),2)+e+Me(s%60,2)}const Ie=(t,e)=>{switch(t){case"P":return e.date({width:"short"});case"PP":return e.date({width:"medium"});case"PPP":return e.date({width:"long"});default:return e.date({width:"full"})}},Re=(t,e)=>{switch(t){case"p":return e.time({width:"short"});case"pp":return e.time({width:"medium"});case"ppp":return e.time({width:"long"});default:return e.time({width:"full"})}},Fe={p:Re,P:(t,e)=>{const i=t.match(/(P+)(p+)?/)||[],s=i[1],n=i[2];if(!n)return Ie(t,e);let a;switch(s){case"P":a=e.dateTime({width:"short"});break;case"PP":a=e.dateTime({width:"medium"});break;case"PPP":a=e.dateTime({width:"long"});break;default:a=e.dateTime({width:"full"})}return a.replace("{{date}}",Ie(s,e)).replace("{{time}}",Re(n,e))}},He=/^D+$/,Ne=/^Y+$/,Be=["D","DD","YY","YYYY"];const We=/[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,je=/P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,Ve=/^'([^]*?)'?$/,Ue=/''/g,Ye=/[a-zA-Z]/;function qe(t,e,i){const s=ne(),n=s.locale??xe,a=s.firstWeekContainsDate??s.locale?.options?.firstWeekContainsDate??1,o=s.weekStartsOn??s.locale?.options?.weekStartsOn??0,r=ee(t,i?.in);if(!de(r))throw new RangeError("Invalid time value");let l=e.match(je).map(t=>{const e=t[0];if("p"===e||"P"===e){return(0,Fe[e])(t,n.formatLong)}return t}).join("").match(We).map(t=>{if("''"===t)return{isToken:!1,value:"'"};const e=t[0];if("'"===e)return{isToken:!1,value:Xe(t)};if(Ee[e])return{isToken:!0,value:t};if(e.match(Ye))throw new RangeError("Format string contains an unescaped latin alphabet character `"+e+"`");return{isToken:!1,value:t}});n.localize.preprocessor&&(l=n.localize.preprocessor(r,l));const h={firstWeekContainsDate:a,weekStartsOn:o,locale:n};return l.map(i=>{if(!i.isToken)return i.value;const s=i.value;(function(t){return Ne.test(t)}(s)||function(t){return He.test(t)}(s))&&function(t,e,i){const s=function(t,e,i){const s="Y"===t[0]?"years":"days of the month";return`Use \`${t.toLowerCase()}\` instead of \`${t}\` (in \`${e}\`) for formatting ${s} to the input \`${i}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`}(t,e,i);if(console.warn(s),Be.includes(t))throw new RangeError(s)}(s,e,String(t));return(0,Ee[s[0]])(r,s,n.localize,h)}).join("")}function Xe(t){const e=t.match(Ve);return e?e[1].replace(Ue,"'"):t}function Ke(t,e){const i=()=>te(e?.in,NaN),s=function(t){const e={},i=t.split(Ge.dateTimeDelimiter);let s;if(i.length>2)return e;/:/.test(i[0])?s=i[0]:(e.date=i[0],s=i[1],Ge.timeZoneDelimiter.test(e.date)&&(e.date=t.split(Ge.timeZoneDelimiter)[0],s=t.substr(e.date.length,t.length)));if(s){const t=Ge.timezone.exec(s);t?(e.time=s.replace(t[1],""),e.timezone=t[1]):e.time=s}return e}(t);let n;if(s.date){const t=function(t,e){const i=new RegExp("^(?:(\\d{4}|[+-]\\d{"+(4+e)+"})|(\\d{2}|[+-]\\d{"+(2+e)+"})$)"),s=t.match(i);if(!s)return{year:NaN,restDateString:""};const n=s[1]?parseInt(s[1]):null,a=s[2]?parseInt(s[2]):null;return{year:null===a?n:100*a,restDateString:t.slice((s[1]||s[2]).length)}}(s.date,2);n=function(t,e){if(null===e)return new Date(NaN);const i=t.match(Qe);if(!i)return new Date(NaN);const s=!!i[4],n=ti(i[1]),a=ti(i[2])-1,o=ti(i[3]),r=ti(i[4]),l=ti(i[5])-1;if(s)return function(t,e,i){return e>=1&&e<=53&&i>=0&&i<=6}(0,r,l)?function(t,e,i){const s=new Date(0);s.setUTCFullYear(t,0,4);const n=s.getUTCDay()||7,a=7*(e-1)+i+1-n;return s.setUTCDate(s.getUTCDate()+a),s}(e,r,l):new Date(NaN);{const t=new Date(0);return function(t,e,i){return e>=0&&e<=11&&i>=1&&i<=(ii[e]||(si(t)?29:28))}(e,a,o)&&function(t,e){return e>=1&&e<=(si(t)?366:365)}(e,n)?(t.setUTCFullYear(e,a,Math.max(n,o)),t):new Date(NaN)}}(t.restDateString,t.year)}if(!n||isNaN(+n))return i();const a=+n;let o,r=0;if(s.time&&(r=function(t){const e=t.match(Ze);if(!e)return NaN;const i=ei(e[1]),s=ei(e[2]),n=ei(e[3]);if(!function(t,e,i){if(24===t)return 0===e&&0===i;return i>=0&&i<60&&e>=0&&e<60&&t>=0&&t<25}(i,s,n))return NaN;return i*Zt+s*Qt+1e3*n}(s.time),isNaN(r)))return i();if(!s.timezone){const t=new Date(a+r),i=ee(0,e?.in);return i.setFullYear(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()),i.setHours(t.getUTCHours(),t.getUTCMinutes(),t.getUTCSeconds(),t.getUTCMilliseconds()),i}return o=function(t){if("Z"===t)return 0;const e=t.match(Je);if(!e)return 0;const i="+"===e[1]?-1:1,s=parseInt(e[2]),n=e[3]&&parseInt(e[3])||0;if(!function(t,e){return e>=0&&e<=59}(0,n))return NaN;return i*(s*Zt+n*Qt)}(s.timezone),isNaN(o)?i():ee(a+r+o,e?.in)}const Ge={dateTimeDelimiter:/[T ]/,timeZoneDelimiter:/[Z ]/i,timezone:/([Z+-].*)$/},Qe=/^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/,Ze=/^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/,Je=/^([+-])(\d{2})(?::?(\d{2}))?$/;function ti(t){return t?parseInt(t):1}function ei(t){return t&&parseFloat(t.replace(",","."))||0}const ii=[31,null,31,30,31,30,31,31,30,31,30,31];function si(t){return t%400==0||t%4==0&&t%100!=0}function ni(t){return t+.5|0}const ai=(t,e,i)=>Math.max(Math.min(t,i),e);function oi(t){return ai(ni(2.55*t),0,255)}function ri(t){return ai(ni(255*t),0,255)}function li(t){return ai(ni(t/2.55)/100,0,1)}function hi(t){return ai(ni(100*t),0,100)}const ci={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,A:10,B:11,C:12,D:13,E:14,F:15,a:10,b:11,c:12,d:13,e:14,f:15},di=[..."0123456789ABCDEF"],ui=t=>di[15&t],fi=t=>di[(240&t)>>4]+di[15&t],pi=t=>(240&t)>>4==(15&t);function gi(t){var e=(t=>pi(t.r)&&pi(t.g)&&pi(t.b)&&pi(t.a))(t)?ui:fi;return t?"#"+e(t.r)+e(t.g)+e(t.b)+((t,e)=>t<255?e(t):"")(t.a,e):void 0}const mi=/^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;function bi(t,e,i){const s=e*Math.min(i,1-i),n=(e,n=(e+t/30)%12)=>i-s*Math.max(Math.min(n-3,9-n,1),-1);return[n(0),n(8),n(4)]}function vi(t,e,i){const s=(s,n=(s+t/60)%6)=>i-i*e*Math.max(Math.min(n,4-n,1),0);return[s(5),s(3),s(1)]}function xi(t,e,i){const s=bi(t,1,.5);let n;for(e+i>1&&(n=1/(e+i),e*=n,i*=n),n=0;n<3;n++)s[n]*=1-e-i,s[n]+=e;return s}function yi(t){const e=t.r/255,i=t.g/255,s=t.b/255,n=Math.max(e,i,s),a=Math.min(e,i,s),o=(n+a)/2;let r,l,h;return n!==a&&(h=n-a,l=o>.5?h/(2-n-a):h/(n+a),r=function(t,e,i,s,n){return t===n?(e-i)/s+(e<i?6:0):e===n?(i-t)/s+2:(t-e)/s+4}(e,i,s,h,n),r=60*r+.5),[0|r,l||0,o]}function _i(t,e,i,s){return(Array.isArray(e)?t(e[0],e[1],e[2]):t(e,i,s)).map(ri)}function wi(t,e,i){return _i(bi,t,e,i)}function ki(t){return(t%360+360)%360}function Mi(t){const e=mi.exec(t);let i,s=255;if(!e)return;e[5]!==i&&(s=e[6]?oi(+e[5]):ri(+e[5]));const n=ki(+e[2]),a=+e[3]/100,o=+e[4]/100;return i="hwb"===e[1]?function(t,e,i){return _i(xi,t,e,i)}(n,a,o):"hsv"===e[1]?function(t,e,i){return _i(vi,t,e,i)}(n,a,o):wi(n,a,o),{r:i[0],g:i[1],b:i[2],a:s}}const $i={x:"dark",Z:"light",Y:"re",X:"blu",W:"gr",V:"medium",U:"slate",A:"ee",T:"ol",S:"or",B:"ra",C:"lateg",D:"ights",R:"in",Q:"turquois",E:"hi",P:"ro",O:"al",N:"le",M:"de",L:"yello",F:"en",K:"ch",G:"arks",H:"ea",I:"ightg",J:"wh"},Si={OiceXe:"f0f8ff",antiquewEte:"faebd7",aqua:"ffff",aquamarRe:"7fffd4",azuY:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"0",blanKedOmond:"ffebcd",Xe:"ff",XeviTet:"8a2be2",bPwn:"a52a2a",burlywood:"deb887",caMtXe:"5f9ea0",KartYuse:"7fff00",KocTate:"d2691e",cSO:"ff7f50",cSnflowerXe:"6495ed",cSnsilk:"fff8dc",crimson:"dc143c",cyan:"ffff",xXe:"8b",xcyan:"8b8b",xgTMnPd:"b8860b",xWay:"a9a9a9",xgYF:"6400",xgYy:"a9a9a9",xkhaki:"bdb76b",xmagFta:"8b008b",xTivegYF:"556b2f",xSange:"ff8c00",xScEd:"9932cc",xYd:"8b0000",xsOmon:"e9967a",xsHgYF:"8fbc8f",xUXe:"483d8b",xUWay:"2f4f4f",xUgYy:"2f4f4f",xQe:"ced1",xviTet:"9400d3",dAppRk:"ff1493",dApskyXe:"bfff",dimWay:"696969",dimgYy:"696969",dodgerXe:"1e90ff",fiYbrick:"b22222",flSOwEte:"fffaf0",foYstWAn:"228b22",fuKsia:"ff00ff",gaRsbSo:"dcdcdc",ghostwEte:"f8f8ff",gTd:"ffd700",gTMnPd:"daa520",Way:"808080",gYF:"8000",gYFLw:"adff2f",gYy:"808080",honeyMw:"f0fff0",hotpRk:"ff69b4",RdianYd:"cd5c5c",Rdigo:"4b0082",ivSy:"fffff0",khaki:"f0e68c",lavFMr:"e6e6fa",lavFMrXsh:"fff0f5",lawngYF:"7cfc00",NmoncEffon:"fffacd",ZXe:"add8e6",ZcSO:"f08080",Zcyan:"e0ffff",ZgTMnPdLw:"fafad2",ZWay:"d3d3d3",ZgYF:"90ee90",ZgYy:"d3d3d3",ZpRk:"ffb6c1",ZsOmon:"ffa07a",ZsHgYF:"20b2aa",ZskyXe:"87cefa",ZUWay:"778899",ZUgYy:"778899",ZstAlXe:"b0c4de",ZLw:"ffffe0",lime:"ff00",limegYF:"32cd32",lRF:"faf0e6",magFta:"ff00ff",maPon:"800000",VaquamarRe:"66cdaa",VXe:"cd",VScEd:"ba55d3",VpurpN:"9370db",VsHgYF:"3cb371",VUXe:"7b68ee",VsprRggYF:"fa9a",VQe:"48d1cc",VviTetYd:"c71585",midnightXe:"191970",mRtcYam:"f5fffa",mistyPse:"ffe4e1",moccasR:"ffe4b5",navajowEte:"ffdead",navy:"80",Tdlace:"fdf5e6",Tive:"808000",TivedBb:"6b8e23",Sange:"ffa500",SangeYd:"ff4500",ScEd:"da70d6",pOegTMnPd:"eee8aa",pOegYF:"98fb98",pOeQe:"afeeee",pOeviTetYd:"db7093",papayawEp:"ffefd5",pHKpuff:"ffdab9",peru:"cd853f",pRk:"ffc0cb",plum:"dda0dd",powMrXe:"b0e0e6",purpN:"800080",YbeccapurpN:"663399",Yd:"ff0000",Psybrown:"bc8f8f",PyOXe:"4169e1",saddNbPwn:"8b4513",sOmon:"fa8072",sandybPwn:"f4a460",sHgYF:"2e8b57",sHshell:"fff5ee",siFna:"a0522d",silver:"c0c0c0",skyXe:"87ceeb",UXe:"6a5acd",UWay:"708090",UgYy:"708090",snow:"fffafa",sprRggYF:"ff7f",stAlXe:"4682b4",tan:"d2b48c",teO:"8080",tEstN:"d8bfd8",tomato:"ff6347",Qe:"40e0d0",viTet:"ee82ee",JHt:"f5deb3",wEte:"ffffff",wEtesmoke:"f5f5f5",Lw:"ffff00",LwgYF:"9acd32"};let Ci;function Pi(t){Ci||(Ci=function(){const t={},e=Object.keys(Si),i=Object.keys($i);let s,n,a,o,r;for(s=0;s<e.length;s++){for(o=r=e[s],n=0;n<i.length;n++)a=i[n],r=r.replace(a,$i[a]);a=parseInt(Si[o],16),t[r]=[a>>16&255,a>>8&255,255&a]}return t}(),Ci.transparent=[0,0,0,0]);const e=Ci[t.toLowerCase()];return e&&{r:e[0],g:e[1],b:e[2],a:4===e.length?e[3]:255}}const Ai=/^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;const Ti=t=>t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055,Di=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4);function Ei(t,e,i){if(t){let s=yi(t);s[e]=Math.max(0,Math.min(s[e]+s[e]*i,0===e?360:1)),s=wi(s),t.r=s[0],t.g=s[1],t.b=s[2]}}function Oi(t,e){return t?Object.assign(e||{},t):t}function zi(t){var e={r:0,g:0,b:0,a:255};return Array.isArray(t)?t.length>=3&&(e={r:t[0],g:t[1],b:t[2],a:255},t.length>3&&(e.a=ri(t[3]))):(e=Oi(t,{r:0,g:0,b:0,a:1})).a=ri(e.a),e}function Li(t){return"r"===t.charAt(0)?function(t){const e=Ai.exec(t);let i,s,n,a=255;if(e){if(e[7]!==i){const t=+e[7];a=e[8]?oi(t):ai(255*t,0,255)}return i=+e[1],s=+e[3],n=+e[5],i=255&(e[2]?oi(i):ai(i,0,255)),s=255&(e[4]?oi(s):ai(s,0,255)),n=255&(e[6]?oi(n):ai(n,0,255)),{r:i,g:s,b:n,a:a}}}(t):Mi(t)}class Ii{constructor(t){if(t instanceof Ii)return t;const e=typeof t;let i;var s,n,a;"object"===e?i=zi(t):"string"===e&&(a=(s=t).length,"#"===s[0]&&(4===a||5===a?n={r:255&17*ci[s[1]],g:255&17*ci[s[2]],b:255&17*ci[s[3]],a:5===a?17*ci[s[4]]:255}:7!==a&&9!==a||(n={r:ci[s[1]]<<4|ci[s[2]],g:ci[s[3]]<<4|ci[s[4]],b:ci[s[5]]<<4|ci[s[6]],a:9===a?ci[s[7]]<<4|ci[s[8]]:255})),i=n||Pi(t)||Li(t)),this._rgb=i,this._valid=!!i}get valid(){return this._valid}get rgb(){var t=Oi(this._rgb);return t&&(t.a=li(t.a)),t}set rgb(t){this._rgb=zi(t)}rgbString(){return this._valid?function(t){return t&&(t.a<255?`rgba(${t.r}, ${t.g}, ${t.b}, ${li(t.a)})`:`rgb(${t.r}, ${t.g}, ${t.b})`)}(this._rgb):void 0}hexString(){return this._valid?gi(this._rgb):void 0}hslString(){return this._valid?function(t){if(!t)return;const e=yi(t),i=e[0],s=hi(e[1]),n=hi(e[2]);return t.a<255?`hsla(${i}, ${s}%, ${n}%, ${li(t.a)})`:`hsl(${i}, ${s}%, ${n}%)`}(this._rgb):void 0}mix(t,e){if(t){const i=this.rgb,s=t.rgb;let n;const a=e===n?.5:e,o=2*a-1,r=i.a-s.a,l=((o*r===-1?o:(o+r)/(1+o*r))+1)/2;n=1-l,i.r=255&l*i.r+n*s.r+.5,i.g=255&l*i.g+n*s.g+.5,i.b=255&l*i.b+n*s.b+.5,i.a=a*i.a+(1-a)*s.a,this.rgb=i}return this}interpolate(t,e){return t&&(this._rgb=function(t,e,i){const s=Di(li(t.r)),n=Di(li(t.g)),a=Di(li(t.b));return{r:ri(Ti(s+i*(Di(li(e.r))-s))),g:ri(Ti(n+i*(Di(li(e.g))-n))),b:ri(Ti(a+i*(Di(li(e.b))-a))),a:t.a+i*(e.a-t.a)}}(this._rgb,t._rgb,e)),this}clone(){return new Ii(this.rgb)}alpha(t){return this._rgb.a=ri(t),this}clearer(t){return this._rgb.a*=1-t,this}greyscale(){const t=this._rgb,e=ni(.3*t.r+.59*t.g+.11*t.b);return t.r=t.g=t.b=e,this}opaquer(t){return this._rgb.a*=1+t,this}negate(){const t=this._rgb;return t.r=255-t.r,t.g=255-t.g,t.b=255-t.b,this}lighten(t){return Ei(this._rgb,2,t),this}darken(t){return Ei(this._rgb,2,-t),this}saturate(t){return Ei(this._rgb,1,t),this}desaturate(t){return Ei(this._rgb,1,-t),this}rotate(t){return function(t,e){var i=yi(t);i[0]=ki(i[0]+e),i=wi(i),t.r=i[0],t.g=i[1],t.b=i[2]}(this._rgb,t),this}}function Ri(){}const Fi=(()=>{let t=0;return()=>t++})();function Hi(t){return null==t}function Ni(t){if(Array.isArray&&Array.isArray(t))return!0;const e=Object.prototype.toString.call(t);return"[object"===e.slice(0,7)&&"Array]"===e.slice(-6)}function Bi(t){return null!==t&&"[object Object]"===Object.prototype.toString.call(t)}function Wi(t){return("number"==typeof t||t instanceof Number)&&isFinite(+t)}function ji(t,e){return Wi(t)?t:e}function Vi(t,e){return void 0===t?e:t}function Ui(t,e,i){if(t&&"function"==typeof t.call)return t.apply(i,e)}function Yi(t,e,i,s){let n,a,o;if(Ni(t))for(a=t.length,n=0;n<a;n++)e.call(i,t[n],n);else if(Bi(t))for(o=Object.keys(t),a=o.length,n=0;n<a;n++)e.call(i,t[o[n]],o[n])}function qi(t,e){let i,s,n,a;if(!t||!e||t.length!==e.length)return!1;for(i=0,s=t.length;i<s;++i)if(n=t[i],a=e[i],n.datasetIndex!==a.datasetIndex||n.index!==a.index)return!1;return!0}function Xi(t){if(Ni(t))return t.map(Xi);if(Bi(t)){const e=Object.create(null),i=Object.keys(t),s=i.length;let n=0;for(;n<s;++n)e[i[n]]=Xi(t[i[n]]);return e}return t}function Ki(t){return-1===["__proto__","prototype","constructor"].indexOf(t)}function Gi(t,e,i,s){if(!Ki(t))return;const n=e[t],a=i[t];Bi(n)&&Bi(a)?Qi(n,a,s):e[t]=Xi(a)}function Qi(t,e,i){const s=Ni(e)?e:[e],n=s.length;if(!Bi(t))return t;const a=(i=i||{}).merger||Gi;let o;for(let e=0;e<n;++e){if(o=s[e],!Bi(o))continue;const n=Object.keys(o);for(let e=0,s=n.length;e<s;++e)a(n[e],t,o,i)}return t}function Zi(t,e){return Qi(t,e,{merger:Ji})}function Ji(t,e,i){if(!Ki(t))return;const s=e[t],n=i[t];Bi(s)&&Bi(n)?Zi(s,n):Object.prototype.hasOwnProperty.call(e,t)||(e[t]=Xi(n))}const ts={"":t=>t,x:t=>t.x,y:t=>t.y};function es(t,e){const i=ts[e]||(ts[e]=function(t){const e=function(t){const e=t.split("."),i=[];let s="";for(const t of e)s+=t,s.endsWith("\\")?s=s.slice(0,-1)+".":(i.push(s),s="");return i}(t);return t=>{for(const i of e){if(""===i)break;t=t&&t[i]}return t}}(e));return i(t)}function is(t){return t.charAt(0).toUpperCase()+t.slice(1)}const ss=t=>void 0!==t,ns=t=>"function"==typeof t,as=(t,e)=>{if(t.size!==e.size)return!1;for(const i of t)if(!e.has(i))return!1;return!0};const os=Math.PI,rs=2*os,ls=Number.POSITIVE_INFINITY,hs=os/180,cs=os/2,ds=os/4,us=2*os/3,fs=Math.log10,ps=Math.sign;function gs(t,e,i){return Math.abs(t-e)<i}function ms(t){const e=Math.round(t);t=gs(t,e,t/1e3)?e:t;const i=Math.pow(10,Math.floor(fs(t))),s=t/i;return(s<=1?1:s<=2?2:s<=5?5:10)*i}function bs(t){return!function(t){return"symbol"==typeof t||"object"==typeof t&&null!==t&&!(Symbol.toPrimitive in t||"toString"in t||"valueOf"in t)}(t)&&!isNaN(parseFloat(t))&&isFinite(t)}function vs(t){return t*(os/180)}function xs(t){if(!Wi(t))return;let e=1,i=0;for(;Math.round(t*e)/e!==t;)e*=10,i++;return i}function ys(t,e){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function _s(t){return(t%rs+rs)%rs}function ws(t,e,i){return Math.max(e,Math.min(i,t))}function ks(t,e,i,s=1e-6){return t>=Math.min(e,i)-s&&t<=Math.max(e,i)+s}function Ms(t,e,i){i=i||(i=>t[i]<e);let s,n=t.length-1,a=0;for(;n-a>1;)s=a+n>>1,i(s)?a=s:n=s;return{lo:a,hi:n}}const $s=(t,e,i,s)=>Ms(t,i,s?s=>{const n=t[s][e];return n<i||n===i&&t[s+1][e]===i}:s=>t[s][e]<i),Ss=(t,e,i)=>Ms(t,i,s=>t[s][e]>=i);const Cs=["push","pop","shift","splice","unshift"];function Ps(t,e){const i=t._chartjs;if(!i)return;const s=i.listeners,n=s.indexOf(e);-1!==n&&s.splice(n,1),s.length>0||(Cs.forEach(e=>{delete t[e]}),delete t._chartjs)}function As(t){const e=new Set(t);return e.size===t.length?t:Array.from(e)}const Ts="undefined"==typeof window?function(t){return t()}:window.requestAnimationFrame;function Ds(t,e){let i=[],s=!1;return function(...n){i=n,s||(s=!0,Ts.call(window,()=>{s=!1,t.apply(e,i)}))}}const Es=t=>"start"===t?"left":"end"===t?"right":"center",Os=(t,e,i)=>"start"===t?e:"end"===t?i:(e+i)/2,zs=t=>0===t||1===t,Ls=(t,e,i)=>-Math.pow(2,10*(t-=1))*Math.sin((t-e)*rs/i),Is=(t,e,i)=>Math.pow(2,-10*t)*Math.sin((t-e)*rs/i)+1,Rs={linear:t=>t,easeInQuad:t=>t*t,easeOutQuad:t=>-t*(t-2),easeInOutQuad:t=>(t/=.5)<1?.5*t*t:-.5*(--t*(t-2)-1),easeInCubic:t=>t*t*t,easeOutCubic:t=>(t-=1)*t*t+1,easeInOutCubic:t=>(t/=.5)<1?.5*t*t*t:.5*((t-=2)*t*t+2),easeInQuart:t=>t*t*t*t,easeOutQuart:t=>-((t-=1)*t*t*t-1),easeInOutQuart:t=>(t/=.5)<1?.5*t*t*t*t:-.5*((t-=2)*t*t*t-2),easeInQuint:t=>t*t*t*t*t,easeOutQuint:t=>(t-=1)*t*t*t*t+1,easeInOutQuint:t=>(t/=.5)<1?.5*t*t*t*t*t:.5*((t-=2)*t*t*t*t+2),easeInSine:t=>1-Math.cos(t*cs),easeOutSine:t=>Math.sin(t*cs),easeInOutSine:t=>-.5*(Math.cos(os*t)-1),easeInExpo:t=>0===t?0:Math.pow(2,10*(t-1)),easeOutExpo:t=>1===t?1:1-Math.pow(2,-10*t),easeInOutExpo:t=>zs(t)?t:t<.5?.5*Math.pow(2,10*(2*t-1)):.5*(2-Math.pow(2,-10*(2*t-1))),easeInCirc:t=>t>=1?t:-(Math.sqrt(1-t*t)-1),easeOutCirc:t=>Math.sqrt(1-(t-=1)*t),easeInOutCirc:t=>(t/=.5)<1?-.5*(Math.sqrt(1-t*t)-1):.5*(Math.sqrt(1-(t-=2)*t)+1),easeInElastic:t=>zs(t)?t:Ls(t,.075,.3),easeOutElastic:t=>zs(t)?t:Is(t,.075,.3),easeInOutElastic(t){const e=.1125;return zs(t)?t:t<.5?.5*Ls(2*t,e,.45):.5+.5*Is(2*t-1,e,.45)},easeInBack(t){const e=1.70158;return t*t*((e+1)*t-e)},easeOutBack(t){const e=1.70158;return(t-=1)*t*((e+1)*t+e)+1},easeInOutBack(t){let e=1.70158;return(t/=.5)<1?t*t*((1+(e*=1.525))*t-e)*.5:.5*((t-=2)*t*((1+(e*=1.525))*t+e)+2)},easeInBounce:t=>1-Rs.easeOutBounce(1-t),easeOutBounce(t){const e=7.5625,i=2.75;return t<1/i?e*t*t:t<2/i?e*(t-=1.5/i)*t+.75:t<2.5/i?e*(t-=2.25/i)*t+.9375:e*(t-=2.625/i)*t+.984375},easeInOutBounce:t=>t<.5?.5*Rs.easeInBounce(2*t):.5*Rs.easeOutBounce(2*t-1)+.5};function Fs(t){if(t&&"object"==typeof t){const e=t.toString();return"[object CanvasPattern]"===e||"[object CanvasGradient]"===e}return!1}function Hs(t){return Fs(t)?t:new Ii(t)}function Ns(t){return Fs(t)?t:new Ii(t).saturate(.5).darken(.1).hexString()}const Bs=["x","y","borderWidth","radius","tension"],Ws=["color","borderColor","backgroundColor"];const js=new Map;function Vs(t,e,i){return function(t,e){e=e||{};const i=t+JSON.stringify(e);let s=js.get(i);return s||(s=new Intl.NumberFormat(t,e),js.set(i,s)),s}(e,i).format(t)}var Us={formatters:{values:t=>Ni(t)?t:""+t,numeric(t,e,i){if(0===t)return"0";const s=this.chart.options.locale;let n,a=t;if(i.length>1){const e=Math.max(Math.abs(i[0].value),Math.abs(i[i.length-1].value));(e<1e-4||e>1e15)&&(n="scientific"),a=function(t,e){let i=e.length>3?e[2].value-e[1].value:e[1].value-e[0].value;Math.abs(i)>=1&&t!==Math.floor(t)&&(i=t-Math.floor(t));return i}(t,i)}const o=fs(Math.abs(a)),r=isNaN(o)?1:Math.max(Math.min(-1*Math.floor(o),20),0),l={notation:n,minimumFractionDigits:r,maximumFractionDigits:r};return Object.assign(l,this.options.ticks.format),Vs(t,s,l)}}};const Ys=Object.create(null),qs=Object.create(null);function Xs(t,e){if(!e)return t;const i=e.split(".");for(let e=0,s=i.length;e<s;++e){const s=i[e];t=t[s]||(t[s]=Object.create(null))}return t}function Ks(t,e,i){return"string"==typeof e?Qi(Xs(t,e),i):Qi(Xs(t,""),e)}class Gs{constructor(t,e){this.animation=void 0,this.backgroundColor="rgba(0,0,0,0.1)",this.borderColor="rgba(0,0,0,0.1)",this.color="#666",this.datasets={},this.devicePixelRatio=t=>t.chart.platform.getDevicePixelRatio(),this.elements={},this.events=["mousemove","mouseout","click","touchstart","touchmove"],this.font={family:"'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",size:12,style:"normal",lineHeight:1.2,weight:null},this.hover={},this.hoverBackgroundColor=(t,e)=>Ns(e.backgroundColor),this.hoverBorderColor=(t,e)=>Ns(e.borderColor),this.hoverColor=(t,e)=>Ns(e.color),this.indexAxis="x",this.interaction={mode:"nearest",intersect:!0,includeInvisible:!1},this.maintainAspectRatio=!0,this.onHover=null,this.onClick=null,this.parsing=!0,this.plugins={},this.responsive=!0,this.scale=void 0,this.scales={},this.showLine=!0,this.drawActiveElementsOnTop=!0,this.describe(t),this.apply(e)}set(t,e){return Ks(this,t,e)}get(t){return Xs(this,t)}describe(t,e){return Ks(qs,t,e)}override(t,e){return Ks(Ys,t,e)}route(t,e,i,s){const n=Xs(this,t),a=Xs(this,i),o="_"+e;Object.defineProperties(n,{[o]:{value:n[e],writable:!0},[e]:{enumerable:!0,get(){const t=this[o],e=a[s];return Bi(t)?Object.assign({},e,t):Vi(t,e)},set(t){this[o]=t}}})}apply(t){t.forEach(t=>t(this))}}var Qs=new Gs({_scriptable:t=>!t.startsWith("on"),_indexable:t=>"events"!==t,hover:{_fallback:"interaction"},interaction:{_scriptable:!1,_indexable:!1}},[function(t){t.set("animation",{delay:void 0,duration:1e3,easing:"easeOutQuart",fn:void 0,from:void 0,loop:void 0,to:void 0,type:void 0}),t.describe("animation",{_fallback:!1,_indexable:!1,_scriptable:t=>"onProgress"!==t&&"onComplete"!==t&&"fn"!==t}),t.set("animations",{colors:{type:"color",properties:Ws},numbers:{type:"number",properties:Bs}}),t.describe("animations",{_fallback:"animation"}),t.set("transitions",{active:{animation:{duration:400}},resize:{animation:{duration:0}},show:{animations:{colors:{from:"transparent"},visible:{type:"boolean",duration:0}}},hide:{animations:{colors:{to:"transparent"},visible:{type:"boolean",easing:"linear",fn:t=>0|t}}}})},function(t){t.set("layout",{autoPadding:!0,padding:{top:0,right:0,bottom:0,left:0}})},function(t){t.set("scale",{display:!0,offset:!1,reverse:!1,beginAtZero:!1,bounds:"ticks",clip:!0,grace:0,grid:{display:!0,lineWidth:1,drawOnChartArea:!0,drawTicks:!0,tickLength:8,tickWidth:(t,e)=>e.lineWidth,tickColor:(t,e)=>e.color,offset:!1},border:{display:!0,dash:[],dashOffset:0,width:1},title:{display:!1,text:"",padding:{top:4,bottom:4}},ticks:{minRotation:0,maxRotation:50,mirror:!1,textStrokeWidth:0,textStrokeColor:"",padding:3,display:!0,autoSkip:!0,autoSkipPadding:3,labelOffset:0,callback:Us.formatters.values,minor:{},major:{},align:"center",crossAlign:"near",showLabelBackdrop:!1,backdropColor:"rgba(255, 255, 255, 0.75)",backdropPadding:2}}),t.route("scale.ticks","color","","color"),t.route("scale.grid","color","","borderColor"),t.route("scale.border","color","","borderColor"),t.route("scale.title","color","","color"),t.describe("scale",{_fallback:!1,_scriptable:t=>!t.startsWith("before")&&!t.startsWith("after")&&"callback"!==t&&"parser"!==t,_indexable:t=>"borderDash"!==t&&"tickBorderDash"!==t&&"dash"!==t}),t.describe("scales",{_fallback:"scale"}),t.describe("scale.ticks",{_scriptable:t=>"backdropPadding"!==t&&"callback"!==t,_indexable:t=>"backdropPadding"!==t})}]);function Zs(t,e,i,s,n){let a=e[n];return a||(a=e[n]=t.measureText(n).width,i.push(n)),a>s&&(s=a),s}function Js(t,e,i){const s=t.currentDevicePixelRatio,n=0!==i?Math.max(i/2,.5):0;return Math.round((e-n)*s)/s+n}function tn(t,e){(e||t)&&((e=e||t.getContext("2d")).save(),e.resetTransform(),e.clearRect(0,0,t.width,t.height),e.restore())}function en(t,e,i,s){sn(t,e,i,s,null)}function sn(t,e,i,s,n){let a,o,r,l,h,c,d,u;const f=e.pointStyle,p=e.rotation,g=e.radius;let m=(p||0)*hs;if(f&&"object"==typeof f&&(a=f.toString(),"[object HTMLImageElement]"===a||"[object HTMLCanvasElement]"===a))return t.save(),t.translate(i,s),t.rotate(m),t.drawImage(f,-f.width/2,-f.height/2,f.width,f.height),void t.restore();if(!(isNaN(g)||g<=0)){switch(t.beginPath(),f){default:n?t.ellipse(i,s,n/2,g,0,0,rs):t.arc(i,s,g,0,rs),t.closePath();break;case"triangle":c=n?n/2:g,t.moveTo(i+Math.sin(m)*c,s-Math.cos(m)*g),m+=us,t.lineTo(i+Math.sin(m)*c,s-Math.cos(m)*g),m+=us,t.lineTo(i+Math.sin(m)*c,s-Math.cos(m)*g),t.closePath();break;case"rectRounded":h=.516*g,l=g-h,o=Math.cos(m+ds)*l,d=Math.cos(m+ds)*(n?n/2-h:l),r=Math.sin(m+ds)*l,u=Math.sin(m+ds)*(n?n/2-h:l),t.arc(i-d,s-r,h,m-os,m-cs),t.arc(i+u,s-o,h,m-cs,m),t.arc(i+d,s+r,h,m,m+cs),t.arc(i-u,s+o,h,m+cs,m+os),t.closePath();break;case"rect":if(!p){l=Math.SQRT1_2*g,c=n?n/2:l,t.rect(i-c,s-l,2*c,2*l);break}m+=ds;case"rectRot":d=Math.cos(m)*(n?n/2:g),o=Math.cos(m)*g,r=Math.sin(m)*g,u=Math.sin(m)*(n?n/2:g),t.moveTo(i-d,s-r),t.lineTo(i+u,s-o),t.lineTo(i+d,s+r),t.lineTo(i-u,s+o),t.closePath();break;case"crossRot":m+=ds;case"cross":d=Math.cos(m)*(n?n/2:g),o=Math.cos(m)*g,r=Math.sin(m)*g,u=Math.sin(m)*(n?n/2:g),t.moveTo(i-d,s-r),t.lineTo(i+d,s+r),t.moveTo(i+u,s-o),t.lineTo(i-u,s+o);break;case"star":d=Math.cos(m)*(n?n/2:g),o=Math.cos(m)*g,r=Math.sin(m)*g,u=Math.sin(m)*(n?n/2:g),t.moveTo(i-d,s-r),t.lineTo(i+d,s+r),t.moveTo(i+u,s-o),t.lineTo(i-u,s+o),m+=ds,d=Math.cos(m)*(n?n/2:g),o=Math.cos(m)*g,r=Math.sin(m)*g,u=Math.sin(m)*(n?n/2:g),t.moveTo(i-d,s-r),t.lineTo(i+d,s+r),t.moveTo(i+u,s-o),t.lineTo(i-u,s+o);break;case"line":o=n?n/2:Math.cos(m)*g,r=Math.sin(m)*g,t.moveTo(i-o,s-r),t.lineTo(i+o,s+r);break;case"dash":t.moveTo(i,s),t.lineTo(i+Math.cos(m)*(n?n/2:g),s+Math.sin(m)*g);break;case!1:t.closePath()}t.fill(),e.borderWidth>0&&t.stroke()}}function nn(t,e,i){return i=i||.5,!e||t&&t.x>e.left-i&&t.x<e.right+i&&t.y>e.top-i&&t.y<e.bottom+i}function an(t,e){t.save(),t.beginPath(),t.rect(e.left,e.top,e.right-e.left,e.bottom-e.top),t.clip()}function on(t){t.restore()}function rn(t,e,i,s,n){if(n.strikethrough||n.underline){const a=t.measureText(s),o=e-a.actualBoundingBoxLeft,r=e+a.actualBoundingBoxRight,l=i-a.actualBoundingBoxAscent,h=i+a.actualBoundingBoxDescent,c=n.strikethrough?(l+h)/2:h;t.strokeStyle=t.fillStyle,t.beginPath(),t.lineWidth=n.decorationWidth||2,t.moveTo(o,c),t.lineTo(r,c),t.stroke()}}function ln(t,e){const i=t.fillStyle;t.fillStyle=e.color,t.fillRect(e.left,e.top,e.width,e.height),t.fillStyle=i}function hn(t,e,i,s,n,a={}){const o=Ni(e)?e:[e],r=a.strokeWidth>0&&""!==a.strokeColor;let l,h;for(t.save(),t.font=n.string,function(t,e){e.translation&&t.translate(e.translation[0],e.translation[1]),Hi(e.rotation)||t.rotate(e.rotation),e.color&&(t.fillStyle=e.color),e.textAlign&&(t.textAlign=e.textAlign),e.textBaseline&&(t.textBaseline=e.textBaseline)}(t,a),l=0;l<o.length;++l)h=o[l],a.backdrop&&ln(t,a.backdrop),r&&(a.strokeColor&&(t.strokeStyle=a.strokeColor),Hi(a.strokeWidth)||(t.lineWidth=a.strokeWidth),t.strokeText(h,i,s,a.maxWidth)),t.fillText(h,i,s,a.maxWidth),rn(t,i,s,h,a),s+=Number(n.lineHeight);t.restore()}function cn(t,e){const{x:i,y:s,w:n,h:a,radius:o}=e;t.arc(i+o.topLeft,s+o.topLeft,o.topLeft,1.5*os,os,!0),t.lineTo(i,s+a-o.bottomLeft),t.arc(i+o.bottomLeft,s+a-o.bottomLeft,o.bottomLeft,os,cs,!0),t.lineTo(i+n-o.bottomRight,s+a),t.arc(i+n-o.bottomRight,s+a-o.bottomRight,o.bottomRight,cs,0,!0),t.lineTo(i+n,s+o.topRight),t.arc(i+n-o.topRight,s+o.topRight,o.topRight,0,-cs,!0),t.lineTo(i+o.topLeft,s)}const dn=/^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,un=/^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;function fn(t,e){const i=(""+t).match(dn);if(!i||"normal"===i[1])return 1.2*e;switch(t=+i[2],i[3]){case"px":return t;case"%":t/=100}return e*t}const pn=t=>+t||0;function gn(t,e){const i={},s=Bi(e),n=s?Object.keys(e):e,a=Bi(t)?s?i=>Vi(t[i],t[e[i]]):e=>t[e]:()=>t;for(const t of n)i[t]=pn(a(t));return i}function mn(t){return gn(t,{top:"y",right:"x",bottom:"y",left:"x"})}function bn(t){return gn(t,["topLeft","topRight","bottomLeft","bottomRight"])}function vn(t){const e=mn(t);return e.width=e.left+e.right,e.height=e.top+e.bottom,e}function xn(t,e){t=t||{},e=e||Qs.font;let i=Vi(t.size,e.size);"string"==typeof i&&(i=parseInt(i,10));let s=Vi(t.style,e.style);s&&!(""+s).match(un)&&(console.warn('Invalid font style specified: "'+s+'"'),s=void 0);const n={family:Vi(t.family,e.family),lineHeight:fn(Vi(t.lineHeight,e.lineHeight),i),size:i,style:s,weight:Vi(t.weight,e.weight),string:""};return n.string=function(t){return!t||Hi(t.size)||Hi(t.family)?null:(t.style?t.style+" ":"")+(t.weight?t.weight+" ":"")+t.size+"px "+t.family}(n),n}function yn(t,e,i,s){let n,a,o;for(n=0,a=t.length;n<a;++n)if(o=t[n],void 0!==o&&void 0!==o)return o}function _n(t,e,i){const{min:s,max:n}=t,a=(r=(n-s)/2,"string"==typeof(o=e)&&o.endsWith("%")?parseFloat(o)/100*r:+o);var o,r;const l=(t,e)=>i&&0===t?0:t+e;return{min:l(s,-Math.abs(a)),max:l(n,a)}}function wn(t,e){return Object.assign(Object.create(t),e)}function kn(t,e=[""],i,s,n=()=>t[0]){const a=i||t;void 0===s&&(s=zn("_fallback",t));const o={[Symbol.toStringTag]:"Object",_cacheable:!0,_scopes:t,_rootScopes:a,_fallback:s,_getTarget:n,override:i=>kn([i,...t],e,a,s)};return new Proxy(o,{deleteProperty:(e,i)=>(delete e[i],delete e._keys,delete t[0][i],!0),get:(i,s)=>Pn(i,s,()=>function(t,e,i,s){let n;for(const a of e)if(n=zn(Sn(a,t),i),void 0!==n)return Cn(t,n)?En(i,s,t,n):n}(s,e,t,i)),getOwnPropertyDescriptor:(t,e)=>Reflect.getOwnPropertyDescriptor(t._scopes[0],e),getPrototypeOf:()=>Reflect.getPrototypeOf(t[0]),has:(t,e)=>Ln(t).includes(e),ownKeys:t=>Ln(t),set(t,e,i){const s=t._storage||(t._storage=n());return t[e]=s[e]=i,delete t._keys,!0}})}function Mn(t,e,i,s){const n={_cacheable:!1,_proxy:t,_context:e,_subProxy:i,_stack:new Set,_descriptors:$n(t,s),setContext:e=>Mn(t,e,i,s),override:n=>Mn(t.override(n),e,i,s)};return new Proxy(n,{deleteProperty:(e,i)=>(delete e[i],delete t[i],!0),get:(t,e,i)=>Pn(t,e,()=>function(t,e,i){const{_proxy:s,_context:n,_subProxy:a,_descriptors:o}=t;let r=s[e];ns(r)&&o.isScriptable(e)&&(r=function(t,e,i,s){const{_proxy:n,_context:a,_subProxy:o,_stack:r}=i;if(r.has(t))throw new Error("Recursion detected: "+Array.from(r).join("->")+"->"+t);r.add(t);let l=e(a,o||s);r.delete(t),Cn(t,l)&&(l=En(n._scopes,n,t,l));return l}(e,r,t,i));Ni(r)&&r.length&&(r=function(t,e,i,s){const{_proxy:n,_context:a,_subProxy:o,_descriptors:r}=i;if(void 0!==a.index&&s(t))return e[a.index%e.length];if(Bi(e[0])){const i=e,s=n._scopes.filter(t=>t!==i);e=[];for(const l of i){const i=En(s,n,t,l);e.push(Mn(i,a,o&&o[t],r))}}return e}(e,r,t,o.isIndexable));Cn(e,r)&&(r=Mn(r,n,a&&a[e],o));return r}(t,e,i)),getOwnPropertyDescriptor:(e,i)=>e._descriptors.allKeys?Reflect.has(t,i)?{enumerable:!0,configurable:!0}:void 0:Reflect.getOwnPropertyDescriptor(t,i),getPrototypeOf:()=>Reflect.getPrototypeOf(t),has:(e,i)=>Reflect.has(t,i),ownKeys:()=>Reflect.ownKeys(t),set:(e,i,s)=>(t[i]=s,delete e[i],!0)})}function $n(t,e={scriptable:!0,indexable:!0}){const{_scriptable:i=e.scriptable,_indexable:s=e.indexable,_allKeys:n=e.allKeys}=t;return{allKeys:n,scriptable:i,indexable:s,isScriptable:ns(i)?i:()=>i,isIndexable:ns(s)?s:()=>s}}const Sn=(t,e)=>t?t+is(e):e,Cn=(t,e)=>Bi(e)&&"adapters"!==t&&(null===Object.getPrototypeOf(e)||e.constructor===Object);function Pn(t,e,i){if(Object.prototype.hasOwnProperty.call(t,e)||"constructor"===e)return t[e];const s=i();return t[e]=s,s}function An(t,e,i){return ns(t)?t(e,i):t}const Tn=(t,e)=>!0===t?e:"string"==typeof t?es(e,t):void 0;function Dn(t,e,i,s,n){for(const a of e){const e=Tn(i,a);if(e){t.add(e);const a=An(e._fallback,i,n);if(void 0!==a&&a!==i&&a!==s)return a}else if(!1===e&&void 0!==s&&i!==s)return null}return!1}function En(t,e,i,s){const n=e._rootScopes,a=An(e._fallback,i,s),o=[...t,...n],r=new Set;r.add(s);let l=On(r,o,i,a||i,s);return null!==l&&((void 0===a||a===i||(l=On(r,o,a,l,s),null!==l))&&kn(Array.from(r),[""],n,a,()=>function(t,e,i){const s=t._getTarget();e in s||(s[e]={});const n=s[e];if(Ni(n)&&Bi(i))return i;return n||{}}(e,i,s)))}function On(t,e,i,s,n){for(;i;)i=Dn(t,e,i,s,n);return i}function zn(t,e){for(const i of e){if(!i)continue;const e=i[t];if(void 0!==e)return e}}function Ln(t){let e=t._keys;return e||(e=t._keys=function(t){const e=new Set;for(const i of t)for(const t of Object.keys(i).filter(t=>!t.startsWith("_")))e.add(t);return Array.from(e)}(t._scopes)),e}function In(){return"undefined"!=typeof window&&"undefined"!=typeof document}function Rn(t){let e=t.parentNode;return e&&"[object ShadowRoot]"===e.toString()&&(e=e.host),e}function Fn(t,e,i){let s;return"string"==typeof t?(s=parseInt(t,10),-1!==t.indexOf("%")&&(s=s/100*e.parentNode[i])):s=t,s}const Hn=t=>t.ownerDocument.defaultView.getComputedStyle(t,null);const Nn=["top","right","bottom","left"];function Bn(t,e,i){const s={};i=i?"-"+i:"";for(let n=0;n<4;n++){const a=Nn[n];s[a]=parseFloat(t[e+"-"+a+i])||0}return s.width=s.left+s.right,s.height=s.top+s.bottom,s}function Wn(t,e){if("native"in t)return t;const{canvas:i,currentDevicePixelRatio:s}=e,n=Hn(i),a="border-box"===n.boxSizing,o=Bn(n,"padding"),r=Bn(n,"border","width"),{x:l,y:h,box:c}=function(t,e){const i=t.touches,s=i&&i.length?i[0]:t,{offsetX:n,offsetY:a}=s;let o,r,l=!1;if(((t,e,i)=>(t>0||e>0)&&(!i||!i.shadowRoot))(n,a,t.target))o=n,r=a;else{const t=e.getBoundingClientRect();o=s.clientX-t.left,r=s.clientY-t.top,l=!0}return{x:o,y:r,box:l}}(t,i),d=o.left+(c&&r.left),u=o.top+(c&&r.top);let{width:f,height:p}=e;return a&&(f-=o.width+r.width,p-=o.height+r.height),{x:Math.round((l-d)/f*i.width/s),y:Math.round((h-u)/p*i.height/s)}}const jn=t=>Math.round(10*t)/10;function Vn(t,e,i,s){const n=Hn(t),a=Bn(n,"margin"),o=Fn(n.maxWidth,t,"clientWidth")||ls,r=Fn(n.maxHeight,t,"clientHeight")||ls,l=function(t,e,i){let s,n;if(void 0===e||void 0===i){const a=t&&Rn(t);if(a){const t=a.getBoundingClientRect(),o=Hn(a),r=Bn(o,"border","width"),l=Bn(o,"padding");e=t.width-l.width-r.width,i=t.height-l.height-r.height,s=Fn(o.maxWidth,a,"clientWidth"),n=Fn(o.maxHeight,a,"clientHeight")}else e=t.clientWidth,i=t.clientHeight}return{width:e,height:i,maxWidth:s||ls,maxHeight:n||ls}}(t,e,i);let{width:h,height:c}=l;if("content-box"===n.boxSizing){const t=Bn(n,"border","width"),e=Bn(n,"padding");h-=e.width+t.width,c-=e.height+t.height}h=Math.max(0,h-a.width),c=Math.max(0,s?h/s:c-a.height),h=jn(Math.min(h,o,l.maxWidth)),c=jn(Math.min(c,r,l.maxHeight)),h&&!c&&(c=jn(h/2));return(void 0!==e||void 0!==i)&&s&&l.height&&c>l.height&&(c=l.height,h=jn(Math.floor(c*s))),{width:h,height:c}}function Un(t,e,i){const s=e||1,n=jn(t.height*s),a=jn(t.width*s);t.height=jn(t.height),t.width=jn(t.width);const o=t.canvas;return o.style&&(i||!o.style.height&&!o.style.width)&&(o.style.height=`${t.height}px`,o.style.width=`${t.width}px`),(t.currentDevicePixelRatio!==s||o.height!==n||o.width!==a)&&(t.currentDevicePixelRatio=s,o.height=n,o.width=a,t.ctx.setTransform(s,0,0,s,0,0),!0)}const Yn=function(){let t=!1;try{const e={get passive(){return t=!0,!1}};In()&&(window.addEventListener("test",null,e),window.removeEventListener("test",null,e))}catch(t){}return t}();function qn(t,e){const i=function(t,e){return Hn(t).getPropertyValue(e)}(t,e),s=i&&i.match(/^(\d+)(\.\d+)?px$/);return s?+s[1]:void 0}function Xn(t,e,i){return t?function(t,e){return{x:i=>t+t+e-i,setWidth(t){e=t},textAlign:t=>"center"===t?t:"right"===t?"left":"right",xPlus:(t,e)=>t-e,leftForLtr:(t,e)=>t-e}}(e,i):{x:t=>t,setWidth(t){},textAlign:t=>t,xPlus:(t,e)=>t+e,leftForLtr:(t,e)=>t}}function Kn(t,e){let i,s;"ltr"!==e&&"rtl"!==e||(i=t.canvas.style,s=[i.getPropertyValue("direction"),i.getPropertyPriority("direction")],i.setProperty("direction",e,"important"),t.prevTextDirection=s)}function Gn(t,e){void 0!==e&&(delete t.prevTextDirection,t.canvas.style.setProperty("direction",e[0],e[1]))}function Qn(t,e,i){return t.options.clip?t[i]:e[i]}function Zn(t,e){const i=e._clip;if(i.disabled)return!1;const s=function(t,e){const{xScale:i,yScale:s}=t;return i&&s?{left:Qn(i,e,"left"),right:Qn(i,e,"right"),top:Qn(s,e,"top"),bottom:Qn(s,e,"bottom")}:e}(e,t.chartArea);return{left:!1===i.left?0:s.left-(!0===i.left?0:i.left),right:!1===i.right?t.width:s.right+(!0===i.right?0:i.right),top:!1===i.top?0:s.top-(!0===i.top?0:i.top),bottom:!1===i.bottom?t.height:s.bottom+(!0===i.bottom?0:i.bottom)}}class Jn{constructor(){this._request=null,this._charts=new Map,this._running=!1,this._lastDate=void 0}_notify(t,e,i,s){const n=e.listeners[s],a=e.duration;n.forEach(s=>s({chart:t,initial:e.initial,numSteps:a,currentStep:Math.min(i-e.start,a)}))}_refresh(){this._request||(this._running=!0,this._request=Ts.call(window,()=>{this._update(),this._request=null,this._running&&this._refresh()}))}_update(t=Date.now()){let e=0;this._charts.forEach((i,s)=>{if(!i.running||!i.items.length)return;const n=i.items;let a,o=n.length-1,r=!1;for(;o>=0;--o)a=n[o],a._active?(a._total>i.duration&&(i.duration=a._total),a.tick(t),r=!0):(n[o]=n[n.length-1],n.pop());r&&(s.draw(),this._notify(s,i,t,"progress")),n.length||(i.running=!1,this._notify(s,i,t,"complete"),i.initial=!1),e+=n.length}),this._lastDate=t,0===e&&(this._running=!1)}_getAnims(t){const e=this._charts;let i=e.get(t);return i||(i={running:!1,initial:!0,items:[],listeners:{complete:[],progress:[]}},e.set(t,i)),i}listen(t,e,i){this._getAnims(t).listeners[e].push(i)}add(t,e){e&&e.length&&this._getAnims(t).items.push(...e)}has(t){return this._getAnims(t).items.length>0}start(t){const e=this._charts.get(t);e&&(e.running=!0,e.start=Date.now(),e.duration=e.items.reduce((t,e)=>Math.max(t,e._duration),0),this._refresh())}running(t){if(!this._running)return!1;const e=this._charts.get(t);return!!(e&&e.running&&e.items.length)}stop(t){const e=this._charts.get(t);if(!e||!e.items.length)return;const i=e.items;let s=i.length-1;for(;s>=0;--s)i[s].cancel();e.items=[],this._notify(t,e,Date.now(),"complete")}remove(t){return this._charts.delete(t)}}var ta=new Jn;const ea="transparent",ia={boolean:(t,e,i)=>i>.5?e:t,color(t,e,i){const s=Hs(t||ea),n=s.valid&&Hs(e||ea);return n&&n.valid?n.mix(s,i).hexString():e},number:(t,e,i)=>t+(e-t)*i};class sa{constructor(t,e,i,s){const n=e[i];s=yn([t.to,s,n,t.from]);const a=yn([t.from,n,s]);this._active=!0,this._fn=t.fn||ia[t.type||typeof a],this._easing=Rs[t.easing]||Rs.linear,this._start=Math.floor(Date.now()+(t.delay||0)),this._duration=this._total=Math.floor(t.duration),this._loop=!!t.loop,this._target=e,this._prop=i,this._from=a,this._to=s,this._promises=void 0}active(){return this._active}update(t,e,i){if(this._active){this._notify(!1);const s=this._target[this._prop],n=i-this._start,a=this._duration-n;this._start=i,this._duration=Math.floor(Math.max(a,t.duration)),this._total+=n,this._loop=!!t.loop,this._to=yn([t.to,e,s,t.from]),this._from=yn([t.from,s,e])}}cancel(){this._active&&(this.tick(Date.now()),this._active=!1,this._notify(!1))}tick(t){const e=t-this._start,i=this._duration,s=this._prop,n=this._from,a=this._loop,o=this._to;let r;if(this._active=n!==o&&(a||e<i),!this._active)return this._target[s]=o,void this._notify(!0);e<0?this._target[s]=n:(r=e/i%2,r=a&&r>1?2-r:r,r=this._easing(Math.min(1,Math.max(0,r))),this._target[s]=this._fn(n,o,r))}wait(){const t=this._promises||(this._promises=[]);return new Promise((e,i)=>{t.push({res:e,rej:i})})}_notify(t){const e=t?"res":"rej",i=this._promises||[];for(let t=0;t<i.length;t++)i[t][e]()}}class na{constructor(t,e){this._chart=t,this._properties=new Map,this.configure(e)}configure(t){if(!Bi(t))return;const e=Object.keys(Qs.animation),i=this._properties;Object.getOwnPropertyNames(t).forEach(s=>{const n=t[s];if(!Bi(n))return;const a={};for(const t of e)a[t]=n[t];(Ni(n.properties)&&n.properties||[s]).forEach(t=>{t!==s&&i.has(t)||i.set(t,a)})})}_animateOptions(t,e){const i=e.options,s=function(t,e){if(!e)return;let i=t.options;if(!i)return void(t.options=e);i.$shared&&(t.options=i=Object.assign({},i,{$shared:!1,$animations:{}}));return i}(t,i);if(!s)return[];const n=this._createAnimations(s,i);return i.$shared&&function(t,e){const i=[],s=Object.keys(e);for(let e=0;e<s.length;e++){const n=t[s[e]];n&&n.active()&&i.push(n.wait())}return Promise.all(i)}(t.options.$animations,i).then(()=>{t.options=i},()=>{}),n}_createAnimations(t,e){const i=this._properties,s=[],n=t.$animations||(t.$animations={}),a=Object.keys(e),o=Date.now();let r;for(r=a.length-1;r>=0;--r){const l=a[r];if("$"===l.charAt(0))continue;if("options"===l){s.push(...this._animateOptions(t,e));continue}const h=e[l];let c=n[l];const d=i.get(l);if(c){if(d&&c.active()){c.update(d,h,o);continue}c.cancel()}d&&d.duration?(n[l]=c=new sa(d,t,l,h),s.push(c)):t[l]=h}return s}update(t,e){if(0===this._properties.size)return void Object.assign(t,e);const i=this._createAnimations(t,e);return i.length?(ta.add(this._chart,i),!0):void 0}}function aa(t,e){const i=t&&t.options||{},s=i.reverse,n=void 0===i.min?e:0,a=void 0===i.max?e:0;return{start:s?a:n,end:s?n:a}}function oa(t,e){const i=[],s=t._getSortedDatasetMetas(e);let n,a;for(n=0,a=s.length;n<a;++n)i.push(s[n].index);return i}function ra(t,e,i,s={}){const n=t.keys,a="single"===s.mode;let o,r,l,h;if(null===e)return;let c=!1;for(o=0,r=n.length;o<r;++o){if(l=+n[o],l===i){if(c=!0,s.all)continue;break}h=t.values[l],Wi(h)&&(a||0===e||ps(e)===ps(h))&&(e+=h)}return c||s.all?e:0}function la(t,e){const i=t&&t.options.stacked;return i||void 0===i&&void 0!==e.stack}function ha(t,e,i){const s=t[e]||(t[e]={});return s[i]||(s[i]={})}function ca(t,e,i,s){for(const n of e.getMatchingVisibleMetas(s).reverse()){const e=t[n.index];if(i&&e>0||!i&&e<0)return n.index}return null}function da(t,e){const{chart:i,_cachedMeta:s}=t,n=i._stacks||(i._stacks={}),{iScale:a,vScale:o,index:r}=s,l=a.axis,h=o.axis,c=function(t,e,i){return`${t.id}.${e.id}.${i.stack||i.type}`}(a,o,s),d=e.length;let u;for(let t=0;t<d;++t){const i=e[t],{[l]:a,[h]:d}=i;u=(i._stacks||(i._stacks={}))[h]=ha(n,c,a),u[r]=d,u._top=ca(u,o,!0,s.type),u._bottom=ca(u,o,!1,s.type);(u._visualValues||(u._visualValues={}))[r]=d}}function ua(t,e){const i=t.scales;return Object.keys(i).filter(t=>i[t].axis===e).shift()}function fa(t,e){const i=t.controller.index,s=t.vScale&&t.vScale.axis;if(s){e=e||t._parsed;for(const t of e){const e=t._stacks;if(!e||void 0===e[s]||void 0===e[s][i])return;delete e[s][i],void 0!==e[s]._visualValues&&void 0!==e[s]._visualValues[i]&&delete e[s]._visualValues[i]}}}const pa=t=>"reset"===t||"none"===t,ga=(t,e)=>e?t:Object.assign({},t);class ma{static defaults={};static datasetElementType=null;static dataElementType=null;constructor(t,e){this.chart=t,this._ctx=t.ctx,this.index=e,this._cachedDataOpts={},this._cachedMeta=this.getMeta(),this._type=this._cachedMeta.type,this.options=void 0,this._parsing=!1,this._data=void 0,this._objectData=void 0,this._sharedOptions=void 0,this._drawStart=void 0,this._drawCount=void 0,this.enableOptionSharing=!1,this.supportsDecimation=!1,this.$context=void 0,this._syncList=[],this.datasetElementType=new.target.datasetElementType,this.dataElementType=new.target.dataElementType,this.initialize()}initialize(){const t=this._cachedMeta;this.configure(),this.linkScales(),t._stacked=la(t.vScale,t),this.addElements(),this.options.fill&&!this.chart.isPluginEnabled("filler")&&console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options")}updateIndex(t){this.index!==t&&fa(this._cachedMeta),this.index=t}linkScales(){const t=this.chart,e=this._cachedMeta,i=this.getDataset(),s=(t,e,i,s)=>"x"===t?e:"r"===t?s:i,n=e.xAxisID=Vi(i.xAxisID,ua(t,"x")),a=e.yAxisID=Vi(i.yAxisID,ua(t,"y")),o=e.rAxisID=Vi(i.rAxisID,ua(t,"r")),r=e.indexAxis,l=e.iAxisID=s(r,n,a,o),h=e.vAxisID=s(r,a,n,o);e.xScale=this.getScaleForId(n),e.yScale=this.getScaleForId(a),e.rScale=this.getScaleForId(o),e.iScale=this.getScaleForId(l),e.vScale=this.getScaleForId(h)}getDataset(){return this.chart.data.datasets[this.index]}getMeta(){return this.chart.getDatasetMeta(this.index)}getScaleForId(t){return this.chart.scales[t]}_getOtherScale(t){const e=this._cachedMeta;return t===e.iScale?e.vScale:e.iScale}reset(){this._update("reset")}_destroy(){const t=this._cachedMeta;this._data&&Ps(this._data,this),t._stacked&&fa(t)}_dataCheck(){const t=this.getDataset(),e=t.data||(t.data=[]),i=this._data;if(Bi(e)){const t=this._cachedMeta;this._data=function(t,e){const{iScale:i,vScale:s}=e,n="x"===i.axis?"x":"y",a="x"===s.axis?"x":"y",o=Object.keys(t),r=new Array(o.length);let l,h,c;for(l=0,h=o.length;l<h;++l)c=o[l],r[l]={[n]:c,[a]:t[c]};return r}(e,t)}else if(i!==e){if(i){Ps(i,this);const t=this._cachedMeta;fa(t),t._parsed=[]}e&&Object.isExtensible(e)&&(n=this,(s=e)._chartjs?s._chartjs.listeners.push(n):(Object.defineProperty(s,"_chartjs",{configurable:!0,enumerable:!1,value:{listeners:[n]}}),Cs.forEach(t=>{const e="_onData"+is(t),i=s[t];Object.defineProperty(s,t,{configurable:!0,enumerable:!1,value(...t){const n=i.apply(this,t);return s._chartjs.listeners.forEach(i=>{"function"==typeof i[e]&&i[e](...t)}),n}})}))),this._syncList=[],this._data=e}var s,n}addElements(){const t=this._cachedMeta;this._dataCheck(),this.datasetElementType&&(t.dataset=new this.datasetElementType)}buildOrUpdateElements(t){const e=this._cachedMeta,i=this.getDataset();let s=!1;this._dataCheck();const n=e._stacked;e._stacked=la(e.vScale,e),e.stack!==i.stack&&(s=!0,fa(e),e.stack=i.stack),this._resyncElements(t),(s||n!==e._stacked)&&(da(this,e._parsed),e._stacked=la(e.vScale,e))}configure(){const t=this.chart.config,e=t.datasetScopeKeys(this._type),i=t.getOptionScopes(this.getDataset(),e,!0);this.options=t.createResolver(i,this.getContext()),this._parsing=this.options.parsing,this._cachedDataOpts={}}parse(t,e){const{_cachedMeta:i,_data:s}=this,{iScale:n,_stacked:a}=i,o=n.axis;let r,l,h,c=0===t&&e===s.length||i._sorted,d=t>0&&i._parsed[t-1];if(!1===this._parsing)i._parsed=s,i._sorted=!0,h=s;else{h=Ni(s[t])?this.parseArrayData(i,s,t,e):Bi(s[t])?this.parseObjectData(i,s,t,e):this.parsePrimitiveData(i,s,t,e);const n=()=>null===l[o]||d&&l[o]<d[o];for(r=0;r<e;++r)i._parsed[r+t]=l=h[r],c&&(n()&&(c=!1),d=l);i._sorted=c}a&&da(this,h)}parsePrimitiveData(t,e,i,s){const{iScale:n,vScale:a}=t,o=n.axis,r=a.axis,l=n.getLabels(),h=n===a,c=new Array(s);let d,u,f;for(d=0,u=s;d<u;++d)f=d+i,c[d]={[o]:h||n.parse(l[f],f),[r]:a.parse(e[f],f)};return c}parseArrayData(t,e,i,s){const{xScale:n,yScale:a}=t,o=new Array(s);let r,l,h,c;for(r=0,l=s;r<l;++r)h=r+i,c=e[h],o[r]={x:n.parse(c[0],h),y:a.parse(c[1],h)};return o}parseObjectData(t,e,i,s){const{xScale:n,yScale:a}=t,{xAxisKey:o="x",yAxisKey:r="y"}=this._parsing,l=new Array(s);let h,c,d,u;for(h=0,c=s;h<c;++h)d=h+i,u=e[d],l[h]={x:n.parse(es(u,o),d),y:a.parse(es(u,r),d)};return l}getParsed(t){return this._cachedMeta._parsed[t]}getDataElement(t){return this._cachedMeta.data[t]}applyStack(t,e,i){const s=this.chart,n=this._cachedMeta,a=e[t.axis];return ra({keys:oa(s,!0),values:e._stacks[t.axis]._visualValues},a,n.index,{mode:i})}updateRangeFromParsed(t,e,i,s){const n=i[e.axis];let a=null===n?NaN:n;const o=s&&i._stacks[e.axis];s&&o&&(s.values=o,a=ra(s,n,this._cachedMeta.index)),t.min=Math.min(t.min,a),t.max=Math.max(t.max,a)}getMinMax(t,e){const i=this._cachedMeta,s=i._parsed,n=i._sorted&&t===i.iScale,a=s.length,o=this._getOtherScale(t),r=((t,e,i)=>t&&!e.hidden&&e._stacked&&{keys:oa(i,!0),values:null})(e,i,this.chart),l={min:Number.POSITIVE_INFINITY,max:Number.NEGATIVE_INFINITY},{min:h,max:c}=function(t){const{min:e,max:i,minDefined:s,maxDefined:n}=t.getUserBounds();return{min:s?e:Number.NEGATIVE_INFINITY,max:n?i:Number.POSITIVE_INFINITY}}(o);let d,u;function f(){u=s[d];const e=u[o.axis];return!Wi(u[t.axis])||h>e||c<e}for(d=0;d<a&&(f()||(this.updateRangeFromParsed(l,t,u,r),!n));++d);if(n)for(d=a-1;d>=0;--d)if(!f()){this.updateRangeFromParsed(l,t,u,r);break}return l}getAllParsedValues(t){const e=this._cachedMeta._parsed,i=[];let s,n,a;for(s=0,n=e.length;s<n;++s)a=e[s][t.axis],Wi(a)&&i.push(a);return i}getMaxOverflow(){return!1}getLabelAndValue(t){const e=this._cachedMeta,i=e.iScale,s=e.vScale,n=this.getParsed(t);return{label:i?""+i.getLabelForValue(n[i.axis]):"",value:s?""+s.getLabelForValue(n[s.axis]):""}}_update(t){const e=this._cachedMeta;this.update(t||"default"),e._clip=function(t){let e,i,s,n;return Bi(t)?(e=t.top,i=t.right,s=t.bottom,n=t.left):e=i=s=n=t,{top:e,right:i,bottom:s,left:n,disabled:!1===t}}(Vi(this.options.clip,function(t,e,i){if(!1===i)return!1;const s=aa(t,i),n=aa(e,i);return{top:n.end,right:s.end,bottom:n.start,left:s.start}}(e.xScale,e.yScale,this.getMaxOverflow())))}update(t){}draw(){const t=this._ctx,e=this.chart,i=this._cachedMeta,s=i.data||[],n=e.chartArea,a=[],o=this._drawStart||0,r=this._drawCount||s.length-o,l=this.options.drawActiveElementsOnTop;let h;for(i.dataset&&i.dataset.draw(t,n,o,r),h=o;h<o+r;++h){const e=s[h];e.hidden||(e.active&&l?a.push(e):e.draw(t,n))}for(h=0;h<a.length;++h)a[h].draw(t,n)}getStyle(t,e){const i=e?"active":"default";return void 0===t&&this._cachedMeta.dataset?this.resolveDatasetElementOptions(i):this.resolveDataElementOptions(t||0,i)}getContext(t,e,i){const s=this.getDataset();let n;if(t>=0&&t<this._cachedMeta.data.length){const e=this._cachedMeta.data[t];n=e.$context||(e.$context=function(t,e,i){return wn(t,{active:!1,dataIndex:e,parsed:void 0,raw:void 0,element:i,index:e,mode:"default",type:"data"})}(this.getContext(),t,e)),n.parsed=this.getParsed(t),n.raw=s.data[t],n.index=n.dataIndex=t}else n=this.$context||(this.$context=function(t,e){return wn(t,{active:!1,dataset:void 0,datasetIndex:e,index:e,mode:"default",type:"dataset"})}(this.chart.getContext(),this.index)),n.dataset=s,n.index=n.datasetIndex=this.index;return n.active=!!e,n.mode=i,n}resolveDatasetElementOptions(t){return this._resolveElementOptions(this.datasetElementType.id,t)}resolveDataElementOptions(t,e){return this._resolveElementOptions(this.dataElementType.id,e,t)}_resolveElementOptions(t,e="default",i){const s="active"===e,n=this._cachedDataOpts,a=t+"-"+e,o=n[a],r=this.enableOptionSharing&&ss(i);if(o)return ga(o,r);const l=this.chart.config,h=l.datasetElementScopeKeys(this._type,t),c=s?[`${t}Hover`,"hover",t,""]:[t,""],d=l.getOptionScopes(this.getDataset(),h),u=Object.keys(Qs.elements[t]),f=l.resolveNamedOptions(d,u,()=>this.getContext(i,s,e),c);return f.$shared&&(f.$shared=r,n[a]=Object.freeze(ga(f,r))),f}_resolveAnimations(t,e,i){const s=this.chart,n=this._cachedDataOpts,a=`animation-${e}`,o=n[a];if(o)return o;let r;if(!1!==s.options.animation){const s=this.chart.config,n=s.datasetAnimationScopeKeys(this._type,e),a=s.getOptionScopes(this.getDataset(),n);r=s.createResolver(a,this.getContext(t,i,e))}const l=new na(s,r&&r.animations);return r&&r._cacheable&&(n[a]=Object.freeze(l)),l}getSharedOptions(t){if(t.$shared)return this._sharedOptions||(this._sharedOptions=Object.assign({},t))}includeOptions(t,e){return!e||pa(t)||this.chart._animationsDisabled}_getSharedOptions(t,e){const i=this.resolveDataElementOptions(t,e),s=this._sharedOptions,n=this.getSharedOptions(i),a=this.includeOptions(e,n)||n!==s;return this.updateSharedOptions(n,e,i),{sharedOptions:n,includeOptions:a}}updateElement(t,e,i,s){pa(s)?Object.assign(t,i):this._resolveAnimations(e,s).update(t,i)}updateSharedOptions(t,e,i){t&&!pa(e)&&this._resolveAnimations(void 0,e).update(t,i)}_setStyle(t,e,i,s){t.active=s;const n=this.getStyle(e,s);this._resolveAnimations(e,i,s).update(t,{options:!s&&this.getSharedOptions(n)||n})}removeHoverStyle(t,e,i){this._setStyle(t,i,"active",!1)}setHoverStyle(t,e,i){this._setStyle(t,i,"active",!0)}_removeDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!1)}_setDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!0)}_resyncElements(t){const e=this._data,i=this._cachedMeta.data;for(const[t,e,i]of this._syncList)this[t](e,i);this._syncList=[];const s=i.length,n=e.length,a=Math.min(n,s);a&&this.parse(0,a),n>s?this._insertElements(s,n-s,t):n<s&&this._removeElements(n,s-n)}_insertElements(t,e,i=!0){const s=this._cachedMeta,n=s.data,a=t+e;let o;const r=t=>{for(t.length+=e,o=t.length-1;o>=a;o--)t[o]=t[o-e]};for(r(n),o=t;o<a;++o)n[o]=new this.dataElementType;this._parsing&&r(s._parsed),this.parse(t,e),i&&this.updateElements(n,t,e,"reset")}updateElements(t,e,i,s){}_removeElements(t,e){const i=this._cachedMeta;if(this._parsing){const s=i._parsed.splice(t,e);i._stacked&&fa(i,s)}i.data.splice(t,e)}_sync(t){if(this._parsing)this._syncList.push(t);else{const[e,i,s]=t;this[e](i,s)}this.chart._dataChanges.push([this.index,...t])}_onDataPush(){const t=arguments.length;this._sync(["_insertElements",this.getDataset().data.length-t,t])}_onDataPop(){this._sync(["_removeElements",this._cachedMeta.data.length-1,1])}_onDataShift(){this._sync(["_removeElements",0,1])}_onDataSplice(t,e){e&&this._sync(["_removeElements",t,e]);const i=arguments.length-2;i&&this._sync(["_insertElements",t,i])}_onDataUnshift(){this._sync(["_insertElements",0,arguments.length])}}function ba(t){const e=t.iScale,i=function(t,e){if(!t._cache.$bar){const i=t.getMatchingVisibleMetas(e);let s=[];for(let e=0,n=i.length;e<n;e++)s=s.concat(i[e].controller.getAllParsedValues(t));t._cache.$bar=As(s.sort((t,e)=>t-e))}return t._cache.$bar}(e,t.type);let s,n,a,o,r=e._length;const l=()=>{32767!==a&&-32768!==a&&(ss(o)&&(r=Math.min(r,Math.abs(a-o)||r)),o=a)};for(s=0,n=i.length;s<n;++s)a=e.getPixelForValue(i[s]),l();for(o=void 0,s=0,n=e.ticks.length;s<n;++s)a=e.getPixelForTick(s),l();return r}function va(t,e,i,s){return Ni(t)?function(t,e,i,s){const n=i.parse(t[0],s),a=i.parse(t[1],s),o=Math.min(n,a),r=Math.max(n,a);let l=o,h=r;Math.abs(o)>Math.abs(r)&&(l=r,h=o),e[i.axis]=h,e._custom={barStart:l,barEnd:h,start:n,end:a,min:o,max:r}}(t,e,i,s):e[i.axis]=i.parse(t,s),e}function xa(t,e,i,s){const n=t.iScale,a=t.vScale,o=n.getLabels(),r=n===a,l=[];let h,c,d,u;for(h=i,c=i+s;h<c;++h)u=e[h],d={},d[n.axis]=r||n.parse(o[h],h),l.push(va(u,d,a,h));return l}function ya(t){return t&&void 0!==t.barStart&&void 0!==t.barEnd}function _a(t,e,i,s){let n=e.borderSkipped;const a={};if(!n)return void(t.borderSkipped=a);if(!0===n)return void(t.borderSkipped={top:!0,right:!0,bottom:!0,left:!0});const{start:o,end:r,reverse:l,top:h,bottom:c}=function(t){let e,i,s,n,a;return t.horizontal?(e=t.base>t.x,i="left",s="right"):(e=t.base<t.y,i="bottom",s="top"),e?(n="end",a="start"):(n="start",a="end"),{start:i,end:s,reverse:e,top:n,bottom:a}}(t);"middle"===n&&i&&(t.enableBorderRadius=!0,(i._top||0)===s?n=h:(i._bottom||0)===s?n=c:(a[wa(c,o,r,l)]=!0,n=h)),a[wa(n,o,r,l)]=!0,t.borderSkipped=a}function wa(t,e,i,s){var n,a,o;return s?(o=i,t=ka(t=(n=t)===(a=e)?o:n===o?a:n,i,e)):t=ka(t,e,i),t}function ka(t,e,i){return"start"===t?e:"end"===t?i:t}function Ma(t,{inflateAmount:e},i){t.inflateAmount="auto"===e?1===i?.33:0:e}function $a(t,e,i,s){const{controller:n,data:a,_sorted:o}=t,r=n._cachedMeta.iScale,l=t.dataset&&t.dataset.options?t.dataset.options.spanGaps:null;if(r&&e===r.axis&&"r"!==e&&o&&a.length){const o=r._reversePixels?Ss:$s;if(!s){const s=o(a,e,i);if(l){const{vScale:e}=n._cachedMeta,{_parsed:i}=t,a=i.slice(0,s.lo+1).reverse().findIndex(t=>!Hi(t[e.axis]));s.lo-=Math.max(0,a);const o=i.slice(s.hi).findIndex(t=>!Hi(t[e.axis]));s.hi+=Math.max(0,o)}return s}if(n._sharedOptions){const t=a[0],s="function"==typeof t.getRange&&t.getRange(e);if(s){const t=o(a,e,i-s),n=o(a,e,i+s);return{lo:t.lo,hi:n.hi}}}}return{lo:0,hi:a.length-1}}function Sa(t,e,i,s,n){const a=t.getSortedVisibleDatasetMetas(),o=i[e];for(let t=0,i=a.length;t<i;++t){const{index:i,data:r}=a[t],{lo:l,hi:h}=$a(a[t],e,o,n);for(let t=l;t<=h;++t){const e=r[t];e.skip||s(e,i,t)}}}function Ca(t,e,i,s,n){const a=[];if(!n&&!t.isPointInArea(e))return a;return Sa(t,i,e,function(i,o,r){(n||nn(i,t.chartArea,0))&&i.inRange(e.x,e.y,s)&&a.push({element:i,datasetIndex:o,index:r})},!0),a}function Pa(t,e,i,s){let n=[];return Sa(t,i,e,function(t,i,a){const{startAngle:o,endAngle:r}=t.getProps(["startAngle","endAngle"],s),{angle:l}=function(t,e){const i=e.x-t.x,s=e.y-t.y,n=Math.sqrt(i*i+s*s);let a=Math.atan2(s,i);return a<-.5*os&&(a+=rs),{angle:a,distance:n}}(t,{x:e.x,y:e.y});(function(t,e,i,s){const n=_s(t),a=_s(e),o=_s(i),r=_s(a-n),l=_s(o-n),h=_s(n-a),c=_s(n-o);return n===a||n===o||s||r>l&&h<c})(l,o,r)&&n.push({element:t,datasetIndex:i,index:a})}),n}function Aa(t,e,i,s,n,a){let o=[];const r=function(t){const e=-1!==t.indexOf("x"),i=-1!==t.indexOf("y");return function(t,s){const n=e?Math.abs(t.x-s.x):0,a=i?Math.abs(t.y-s.y):0;return Math.sqrt(Math.pow(n,2)+Math.pow(a,2))}}(i);let l=Number.POSITIVE_INFINITY;return Sa(t,i,e,function(i,h,c){const d=i.inRange(e.x,e.y,n);if(s&&!d)return;const u=i.getCenterPoint(n);if(!(!!a||t.isPointInArea(u))&&!d)return;const f=r(e,u);f<l?(o=[{element:i,datasetIndex:h,index:c}],l=f):f===l&&o.push({element:i,datasetIndex:h,index:c})}),o}function Ta(t,e,i,s,n,a){return a||t.isPointInArea(e)?"r"!==i||s?Aa(t,e,i,s,n,a):Pa(t,e,i,n):[]}function Da(t,e,i,s,n){const a=[],o="x"===i?"inXRange":"inYRange";let r=!1;return Sa(t,i,e,(t,s,l)=>{t[o]&&t[o](e[i],n)&&(a.push({element:t,datasetIndex:s,index:l}),r=r||t.inRange(e.x,e.y,n))}),s&&!r?[]:a}var Ea={modes:{index(t,e,i,s){const n=Wn(e,t),a=i.axis||"x",o=i.includeInvisible||!1,r=i.intersect?Ca(t,n,a,s,o):Ta(t,n,a,!1,s,o),l=[];return r.length?(t.getSortedVisibleDatasetMetas().forEach(t=>{const e=r[0].index,i=t.data[e];i&&!i.skip&&l.push({element:i,datasetIndex:t.index,index:e})}),l):[]},dataset(t,e,i,s){const n=Wn(e,t),a=i.axis||"xy",o=i.includeInvisible||!1;let r=i.intersect?Ca(t,n,a,s,o):Ta(t,n,a,!1,s,o);if(r.length>0){const e=r[0].datasetIndex,i=t.getDatasetMeta(e).data;r=[];for(let t=0;t<i.length;++t)r.push({element:i[t],datasetIndex:e,index:t})}return r},point:(t,e,i,s)=>Ca(t,Wn(e,t),i.axis||"xy",s,i.includeInvisible||!1),nearest(t,e,i,s){const n=Wn(e,t),a=i.axis||"xy",o=i.includeInvisible||!1;return Ta(t,n,a,i.intersect,s,o)},x:(t,e,i,s)=>Da(t,Wn(e,t),"x",i.intersect,s),y:(t,e,i,s)=>Da(t,Wn(e,t),"y",i.intersect,s)}};const Oa=["left","top","right","bottom"];function za(t,e){return t.filter(t=>t.pos===e)}function La(t,e){return t.filter(t=>-1===Oa.indexOf(t.pos)&&t.box.axis===e)}function Ia(t,e){return t.sort((t,i)=>{const s=e?i:t,n=e?t:i;return s.weight===n.weight?s.index-n.index:s.weight-n.weight})}function Ra(t,e){const i=function(t){const e={};for(const i of t){const{stack:t,pos:s,stackWeight:n}=i;if(!t||!Oa.includes(s))continue;const a=e[t]||(e[t]={count:0,placed:0,weight:0,size:0});a.count++,a.weight+=n}return e}(t),{vBoxMaxWidth:s,hBoxMaxHeight:n}=e;let a,o,r;for(a=0,o=t.length;a<o;++a){r=t[a];const{fullSize:o}=r.box,l=i[r.stack],h=l&&r.stackWeight/l.weight;r.horizontal?(r.width=h?h*s:o&&e.availableWidth,r.height=n):(r.width=s,r.height=h?h*n:o&&e.availableHeight)}return i}function Fa(t,e,i,s){return Math.max(t[i],e[i])+Math.max(t[s],e[s])}function Ha(t,e){t.top=Math.max(t.top,e.top),t.left=Math.max(t.left,e.left),t.bottom=Math.max(t.bottom,e.bottom),t.right=Math.max(t.right,e.right)}function Na(t,e,i,s){const{pos:n,box:a}=i,o=t.maxPadding;if(!Bi(n)){i.size&&(t[n]-=i.size);const e=s[i.stack]||{size:0,count:1};e.size=Math.max(e.size,i.horizontal?a.height:a.width),i.size=e.size/e.count,t[n]+=i.size}a.getPadding&&Ha(o,a.getPadding());const r=Math.max(0,e.outerWidth-Fa(o,t,"left","right")),l=Math.max(0,e.outerHeight-Fa(o,t,"top","bottom")),h=r!==t.w,c=l!==t.h;return t.w=r,t.h=l,i.horizontal?{same:h,other:c}:{same:c,other:h}}function Ba(t,e){const i=e.maxPadding;function s(t){const s={left:0,top:0,right:0,bottom:0};return t.forEach(t=>{s[t]=Math.max(e[t],i[t])}),s}return s(t?["left","right"]:["top","bottom"])}function Wa(t,e,i,s){const n=[];let a,o,r,l,h,c;for(a=0,o=t.length,h=0;a<o;++a){r=t[a],l=r.box,l.update(r.width||e.w,r.height||e.h,Ba(r.horizontal,e));const{same:o,other:d}=Na(e,i,r,s);h|=o&&n.length,c=c||d,l.fullSize||n.push(r)}return h&&Wa(n,e,i,s)||c}function ja(t,e,i,s,n){t.top=i,t.left=e,t.right=e+s,t.bottom=i+n,t.width=s,t.height=n}function Va(t,e,i,s){const n=i.padding;let{x:a,y:o}=e;for(const r of t){const t=r.box,l=s[r.stack]||{placed:0,weight:1},h=r.stackWeight/l.weight||1;if(r.horizontal){const s=e.w*h,a=l.size||t.height;ss(l.start)&&(o=l.start),t.fullSize?ja(t,n.left,o,i.outerWidth-n.right-n.left,a):ja(t,e.left+l.placed,o,s,a),l.start=o,l.placed+=s,o=t.bottom}else{const s=e.h*h,o=l.size||t.width;ss(l.start)&&(a=l.start),t.fullSize?ja(t,a,n.top,o,i.outerHeight-n.bottom-n.top):ja(t,a,e.top+l.placed,o,s),l.start=a,l.placed+=s,a=t.right}}e.x=a,e.y=o}var Ua={addBox(t,e){t.boxes||(t.boxes=[]),e.fullSize=e.fullSize||!1,e.position=e.position||"top",e.weight=e.weight||0,e._layers=e._layers||function(){return[{z:0,draw(t){e.draw(t)}}]},t.boxes.push(e)},removeBox(t,e){const i=t.boxes?t.boxes.indexOf(e):-1;-1!==i&&t.boxes.splice(i,1)},configure(t,e,i){e.fullSize=i.fullSize,e.position=i.position,e.weight=i.weight},update(t,e,i,s){if(!t)return;const n=vn(t.options.layout.padding),a=Math.max(e-n.width,0),o=Math.max(i-n.height,0),r=function(t){const e=function(t){const e=[];let i,s,n,a,o,r;for(i=0,s=(t||[]).length;i<s;++i)n=t[i],({position:a,options:{stack:o,stackWeight:r=1}}=n),e.push({index:i,box:n,pos:a,horizontal:n.isHorizontal(),weight:n.weight,stack:o&&a+o,stackWeight:r});return e}(t),i=Ia(e.filter(t=>t.box.fullSize),!0),s=Ia(za(e,"left"),!0),n=Ia(za(e,"right")),a=Ia(za(e,"top"),!0),o=Ia(za(e,"bottom")),r=La(e,"x"),l=La(e,"y");return{fullSize:i,leftAndTop:s.concat(a),rightAndBottom:n.concat(l).concat(o).concat(r),chartArea:za(e,"chartArea"),vertical:s.concat(n).concat(l),horizontal:a.concat(o).concat(r)}}(t.boxes),l=r.vertical,h=r.horizontal;Yi(t.boxes,t=>{"function"==typeof t.beforeLayout&&t.beforeLayout()});const c=l.reduce((t,e)=>e.box.options&&!1===e.box.options.display?t:t+1,0)||1,d=Object.freeze({outerWidth:e,outerHeight:i,padding:n,availableWidth:a,availableHeight:o,vBoxMaxWidth:a/2/c,hBoxMaxHeight:o/2}),u=Object.assign({},n);Ha(u,vn(s));const f=Object.assign({maxPadding:u,w:a,h:o,x:n.left,y:n.top},n),p=Ra(l.concat(h),d);Wa(r.fullSize,f,d,p),Wa(l,f,d,p),Wa(h,f,d,p)&&Wa(l,f,d,p),function(t){const e=t.maxPadding;function i(i){const s=Math.max(e[i]-t[i],0);return t[i]+=s,s}t.y+=i("top"),t.x+=i("left"),i("right"),i("bottom")}(f),Va(r.leftAndTop,f,d,p),f.x+=f.w,f.y+=f.h,Va(r.rightAndBottom,f,d,p),t.chartArea={left:f.left,top:f.top,right:f.left+f.w,bottom:f.top+f.h,height:f.h,width:f.w},Yi(r.chartArea,e=>{const i=e.box;Object.assign(i,t.chartArea),i.update(f.w,f.h,{left:0,top:0,right:0,bottom:0})})}};class Ya{acquireContext(t,e){}releaseContext(t){return!1}addEventListener(t,e,i){}removeEventListener(t,e,i){}getDevicePixelRatio(){return 1}getMaximumSize(t,e,i,s){return e=Math.max(0,e||t.width),i=i||t.height,{width:e,height:Math.max(0,s?Math.floor(e/s):i)}}isAttached(t){return!0}updateConfig(t){}}class qa extends Ya{acquireContext(t){return t&&t.getContext&&t.getContext("2d")||null}updateConfig(t){t.options.animation=!1}}const Xa="$chartjs",Ka={touchstart:"mousedown",touchmove:"mousemove",touchend:"mouseup",pointerenter:"mouseenter",pointerdown:"mousedown",pointermove:"mousemove",pointerup:"mouseup",pointerleave:"mouseout",pointerout:"mouseout"},Ga=t=>null===t||""===t;const Qa=!!Yn&&{passive:!0};function Za(t,e,i){t&&t.canvas&&t.canvas.removeEventListener(e,i,Qa)}function Ja(t,e){for(const i of t)if(i===e||i.contains(e))return!0}function to(t,e,i){const s=t.canvas,n=new MutationObserver(t=>{let e=!1;for(const i of t)e=e||Ja(i.addedNodes,s),e=e&&!Ja(i.removedNodes,s);e&&i()});return n.observe(document,{childList:!0,subtree:!0}),n}function eo(t,e,i){const s=t.canvas,n=new MutationObserver(t=>{let e=!1;for(const i of t)e=e||Ja(i.removedNodes,s),e=e&&!Ja(i.addedNodes,s);e&&i()});return n.observe(document,{childList:!0,subtree:!0}),n}const io=new Map;let so=0;function no(){const t=window.devicePixelRatio;t!==so&&(so=t,io.forEach((e,i)=>{i.currentDevicePixelRatio!==t&&e()}))}function ao(t,e,i){const s=t.canvas,n=s&&Rn(s);if(!n)return;const a=Ds((t,e)=>{const s=n.clientWidth;i(t,e),s<n.clientWidth&&i()},window),o=new ResizeObserver(t=>{const e=t[0],i=e.contentRect.width,s=e.contentRect.height;0===i&&0===s||a(i,s)});return o.observe(n),function(t,e){io.size||window.addEventListener("resize",no),io.set(t,e)}(t,a),o}function oo(t,e,i){i&&i.disconnect(),"resize"===e&&function(t){io.delete(t),io.size||window.removeEventListener("resize",no)}(t)}function ro(t,e,i){const s=t.canvas,n=Ds(e=>{null!==t.ctx&&i(function(t,e){const i=Ka[t.type]||t.type,{x:s,y:n}=Wn(t,e);return{type:i,chart:e,native:t,x:void 0!==s?s:null,y:void 0!==n?n:null}}(e,t))},t);return function(t,e,i){t&&t.addEventListener(e,i,Qa)}(s,e,n),n}class lo extends Ya{acquireContext(t,e){const i=t&&t.getContext&&t.getContext("2d");return i&&i.canvas===t?(function(t,e){const i=t.style,s=t.getAttribute("height"),n=t.getAttribute("width");if(t[Xa]={initial:{height:s,width:n,style:{display:i.display,height:i.height,width:i.width}}},i.display=i.display||"block",i.boxSizing=i.boxSizing||"border-box",Ga(n)){const e=qn(t,"width");void 0!==e&&(t.width=e)}if(Ga(s))if(""===t.style.height)t.height=t.width/(e||2);else{const e=qn(t,"height");void 0!==e&&(t.height=e)}}(t,e),i):null}releaseContext(t){const e=t.canvas;if(!e[Xa])return!1;const i=e[Xa].initial;["height","width"].forEach(t=>{const s=i[t];Hi(s)?e.removeAttribute(t):e.setAttribute(t,s)});const s=i.style||{};return Object.keys(s).forEach(t=>{e.style[t]=s[t]}),e.width=e.width,delete e[Xa],!0}addEventListener(t,e,i){this.removeEventListener(t,e);const s=t.$proxies||(t.$proxies={}),n={attach:to,detach:eo,resize:ao}[e]||ro;s[e]=n(t,e,i)}removeEventListener(t,e){const i=t.$proxies||(t.$proxies={}),s=i[e];if(!s)return;({attach:oo,detach:oo,resize:oo}[e]||Za)(t,e,s),i[e]=void 0}getDevicePixelRatio(){return window.devicePixelRatio}getMaximumSize(t,e,i,s){return Vn(t,e,i,s)}isAttached(t){const e=t&&Rn(t);return!(!e||!e.isConnected)}}class ho{static defaults={};static defaultRoutes=void 0;x;y;active=!1;options;$animations;tooltipPosition(t){const{x:e,y:i}=this.getProps(["x","y"],t);return{x:e,y:i}}hasValue(){return bs(this.x)&&bs(this.y)}getProps(t,e){const i=this.$animations;if(!e||!i)return this;const s={};return t.forEach(t=>{s[t]=i[t]&&i[t].active()?i[t]._to:this[t]}),s}}function co(t,e){const i=t.options.ticks,s=function(t){const e=t.options.offset,i=t._tickSize(),s=t._length/i+(e?0:1),n=t._maxLength/i;return Math.floor(Math.min(s,n))}(t),n=Math.min(i.maxTicksLimit||s,s),a=i.major.enabled?function(t){const e=[];let i,s;for(i=0,s=t.length;i<s;i++)t[i].major&&e.push(i);return e}(e):[],o=a.length,r=a[0],l=a[o-1],h=[];if(o>n)return function(t,e,i,s){let n,a=0,o=i[0];for(s=Math.ceil(s),n=0;n<t.length;n++)n===o&&(e.push(t[n]),a++,o=i[a*s])}(e,h,a,o/n),h;const c=function(t,e,i){const s=function(t){const e=t.length;let i,s;if(e<2)return!1;for(s=t[0],i=1;i<e;++i)if(t[i]-t[i-1]!==s)return!1;return s}(t),n=e.length/i;if(!s)return Math.max(n,1);const a=function(t){const e=[],i=Math.sqrt(t);let s;for(s=1;s<i;s++)t%s===0&&(e.push(s),e.push(t/s));return i===(0|i)&&e.push(i),e.sort((t,e)=>t-e).pop(),e}(s);for(let t=0,e=a.length-1;t<e;t++){const e=a[t];if(e>n)return e}return Math.max(n,1)}(a,e,n);if(o>0){let t,i;const s=o>1?Math.round((l-r)/(o-1)):null;for(uo(e,h,c,Hi(s)?0:r-s,r),t=0,i=o-1;t<i;t++)uo(e,h,c,a[t],a[t+1]);return uo(e,h,c,l,Hi(s)?e.length:l+s),h}return uo(e,h,c),h}function uo(t,e,i,s,n){const a=Vi(s,0),o=Math.min(Vi(n,t.length),t.length);let r,l,h,c=0;for(i=Math.ceil(i),n&&(r=n-s,i=r/Math.floor(r/i)),h=a;h<0;)c++,h=Math.round(a+c*i);for(l=Math.max(a,0);l<o;l++)l===h&&(e.push(t[l]),c++,h=Math.round(a+c*i))}const fo=(t,e,i)=>"top"===e||"left"===e?t[e]+i:t[e]-i,po=(t,e)=>Math.min(e||t,t);function go(t,e){const i=[],s=t.length/e,n=t.length;let a=0;for(;a<n;a+=s)i.push(t[Math.floor(a)]);return i}function mo(t,e,i){const s=t.ticks.length,n=Math.min(e,s-1),a=t._startPixel,o=t._endPixel,r=1e-6;let l,h=t.getPixelForTick(n);if(!(i&&(l=1===s?Math.max(h-a,o-h):0===e?(t.getPixelForTick(1)-h)/2:(h-t.getPixelForTick(n-1))/2,h+=n<e?l:-l,h<a-r||h>o+r)))return h}function bo(t){return t.drawTicks?t.tickLength:0}function vo(t,e){if(!t.display)return 0;const i=xn(t.font,e),s=vn(t.padding);return(Ni(t.text)?t.text.length:1)*i.lineHeight+s.height}function xo(t,e,i){let s=Es(t);return(i&&"right"!==e||!i&&"right"===e)&&(s=(t=>"left"===t?"right":"right"===t?"left":t)(s)),s}class yo extends ho{constructor(t){super(),this.id=t.id,this.type=t.type,this.options=void 0,this.ctx=t.ctx,this.chart=t.chart,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this._margins={left:0,right:0,top:0,bottom:0},this.maxWidth=void 0,this.maxHeight=void 0,this.paddingTop=void 0,this.paddingBottom=void 0,this.paddingLeft=void 0,this.paddingRight=void 0,this.axis=void 0,this.labelRotation=void 0,this.min=void 0,this.max=void 0,this._range=void 0,this.ticks=[],this._gridLineItems=null,this._labelItems=null,this._labelSizes=null,this._length=0,this._maxLength=0,this._longestTextCache={},this._startPixel=void 0,this._endPixel=void 0,this._reversePixels=!1,this._userMax=void 0,this._userMin=void 0,this._suggestedMax=void 0,this._suggestedMin=void 0,this._ticksLength=0,this._borderValue=0,this._cache={},this._dataLimitsCached=!1,this.$context=void 0}init(t){this.options=t.setContext(this.getContext()),this.axis=t.axis,this._userMin=this.parse(t.min),this._userMax=this.parse(t.max),this._suggestedMin=this.parse(t.suggestedMin),this._suggestedMax=this.parse(t.suggestedMax)}parse(t,e){return t}getUserBounds(){let{_userMin:t,_userMax:e,_suggestedMin:i,_suggestedMax:s}=this;return t=ji(t,Number.POSITIVE_INFINITY),e=ji(e,Number.NEGATIVE_INFINITY),i=ji(i,Number.POSITIVE_INFINITY),s=ji(s,Number.NEGATIVE_INFINITY),{min:ji(t,i),max:ji(e,s),minDefined:Wi(t),maxDefined:Wi(e)}}getMinMax(t){let e,{min:i,max:s,minDefined:n,maxDefined:a}=this.getUserBounds();if(n&&a)return{min:i,max:s};const o=this.getMatchingVisibleMetas();for(let r=0,l=o.length;r<l;++r)e=o[r].controller.getMinMax(this,t),n||(i=Math.min(i,e.min)),a||(s=Math.max(s,e.max));return i=a&&i>s?s:i,s=n&&i>s?i:s,{min:ji(i,ji(s,i)),max:ji(s,ji(i,s))}}getPadding(){return{left:this.paddingLeft||0,top:this.paddingTop||0,right:this.paddingRight||0,bottom:this.paddingBottom||0}}getTicks(){return this.ticks}getLabels(){const t=this.chart.data;return this.options.labels||(this.isHorizontal()?t.xLabels:t.yLabels)||t.labels||[]}getLabelItems(t=this.chart.chartArea){return this._labelItems||(this._labelItems=this._computeLabelItems(t))}beforeLayout(){this._cache={},this._dataLimitsCached=!1}beforeUpdate(){Ui(this.options.beforeUpdate,[this])}update(t,e,i){const{beginAtZero:s,grace:n,ticks:a}=this.options,o=a.sampleSize;this.beforeUpdate(),this.maxWidth=t,this.maxHeight=e,this._margins=i=Object.assign({left:0,right:0,top:0,bottom:0},i),this.ticks=null,this._labelSizes=null,this._gridLineItems=null,this._labelItems=null,this.beforeSetDimensions(),this.setDimensions(),this.afterSetDimensions(),this._maxLength=this.isHorizontal()?this.width+i.left+i.right:this.height+i.top+i.bottom,this._dataLimitsCached||(this.beforeDataLimits(),this.determineDataLimits(),this.afterDataLimits(),this._range=_n(this,n,s),this._dataLimitsCached=!0),this.beforeBuildTicks(),this.ticks=this.buildTicks()||[],this.afterBuildTicks();const r=o<this.ticks.length;this._convertTicksToLabels(r?go(this.ticks,o):this.ticks),this.configure(),this.beforeCalculateLabelRotation(),this.calculateLabelRotation(),this.afterCalculateLabelRotation(),a.display&&(a.autoSkip||"auto"===a.source)&&(this.ticks=co(this,this.ticks),this._labelSizes=null,this.afterAutoSkip()),r&&this._convertTicksToLabels(this.ticks),this.beforeFit(),this.fit(),this.afterFit(),this.afterUpdate()}configure(){let t,e,i=this.options.reverse;this.isHorizontal()?(t=this.left,e=this.right):(t=this.top,e=this.bottom,i=!i),this._startPixel=t,this._endPixel=e,this._reversePixels=i,this._length=e-t,this._alignToPixels=this.options.alignToPixels}afterUpdate(){Ui(this.options.afterUpdate,[this])}beforeSetDimensions(){Ui(this.options.beforeSetDimensions,[this])}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=0,this.right=this.width):(this.height=this.maxHeight,this.top=0,this.bottom=this.height),this.paddingLeft=0,this.paddingTop=0,this.paddingRight=0,this.paddingBottom=0}afterSetDimensions(){Ui(this.options.afterSetDimensions,[this])}_callHooks(t){this.chart.notifyPlugins(t,this.getContext()),Ui(this.options[t],[this])}beforeDataLimits(){this._callHooks("beforeDataLimits")}determineDataLimits(){}afterDataLimits(){this._callHooks("afterDataLimits")}beforeBuildTicks(){this._callHooks("beforeBuildTicks")}buildTicks(){return[]}afterBuildTicks(){this._callHooks("afterBuildTicks")}beforeTickToLabelConversion(){Ui(this.options.beforeTickToLabelConversion,[this])}generateTickLabels(t){const e=this.options.ticks;let i,s,n;for(i=0,s=t.length;i<s;i++)n=t[i],n.label=Ui(e.callback,[n.value,i,t],this)}afterTickToLabelConversion(){Ui(this.options.afterTickToLabelConversion,[this])}beforeCalculateLabelRotation(){Ui(this.options.beforeCalculateLabelRotation,[this])}calculateLabelRotation(){const t=this.options,e=t.ticks,i=po(this.ticks.length,t.ticks.maxTicksLimit),s=e.minRotation||0,n=e.maxRotation;let a,o,r,l=s;if(!this._isVisible()||!e.display||s>=n||i<=1||!this.isHorizontal())return void(this.labelRotation=s);const h=this._getLabelSizes(),c=h.widest.width,d=h.highest.height,u=ws(this.chart.width-c,0,this.maxWidth);a=t.offset?this.maxWidth/i:u/(i-1),c+6>a&&(a=u/(i-(t.offset?.5:1)),o=this.maxHeight-bo(t.grid)-e.padding-vo(t.title,this.chart.options.font),r=Math.sqrt(c*c+d*d),l=Math.min(Math.asin(ws((h.highest.height+6)/a,-1,1)),Math.asin(ws(o/r,-1,1))-Math.asin(ws(d/r,-1,1)))*(180/os),l=Math.max(s,Math.min(n,l))),this.labelRotation=l}afterCalculateLabelRotation(){Ui(this.options.afterCalculateLabelRotation,[this])}afterAutoSkip(){}beforeFit(){Ui(this.options.beforeFit,[this])}fit(){const t={width:0,height:0},{chart:e,options:{ticks:i,title:s,grid:n}}=this,a=this._isVisible(),o=this.isHorizontal();if(a){const a=vo(s,e.options.font);if(o?(t.width=this.maxWidth,t.height=bo(n)+a):(t.height=this.maxHeight,t.width=bo(n)+a),i.display&&this.ticks.length){const{first:e,last:s,widest:n,highest:a}=this._getLabelSizes(),r=2*i.padding,l=vs(this.labelRotation),h=Math.cos(l),c=Math.sin(l);if(o){const e=i.mirror?0:c*n.width+h*a.height;t.height=Math.min(this.maxHeight,t.height+e+r)}else{const e=i.mirror?0:h*n.width+c*a.height;t.width=Math.min(this.maxWidth,t.width+e+r)}this._calculatePadding(e,s,c,h)}}this._handleMargins(),o?(this.width=this._length=e.width-this._margins.left-this._margins.right,this.height=t.height):(this.width=t.width,this.height=this._length=e.height-this._margins.top-this._margins.bottom)}_calculatePadding(t,e,i,s){const{ticks:{align:n,padding:a},position:o}=this.options,r=0!==this.labelRotation,l="top"!==o&&"x"===this.axis;if(this.isHorizontal()){const o=this.getPixelForTick(0)-this.left,h=this.right-this.getPixelForTick(this.ticks.length-1);let c=0,d=0;r?l?(c=s*t.width,d=i*e.height):(c=i*t.height,d=s*e.width):"start"===n?d=e.width:"end"===n?c=t.width:"inner"!==n&&(c=t.width/2,d=e.width/2),this.paddingLeft=Math.max((c-o+a)*this.width/(this.width-o),0),this.paddingRight=Math.max((d-h+a)*this.width/(this.width-h),0)}else{let i=e.height/2,s=t.height/2;"start"===n?(i=0,s=t.height):"end"===n&&(i=e.height,s=0),this.paddingTop=i+a,this.paddingBottom=s+a}}_handleMargins(){this._margins&&(this._margins.left=Math.max(this.paddingLeft,this._margins.left),this._margins.top=Math.max(this.paddingTop,this._margins.top),this._margins.right=Math.max(this.paddingRight,this._margins.right),this._margins.bottom=Math.max(this.paddingBottom,this._margins.bottom))}afterFit(){Ui(this.options.afterFit,[this])}isHorizontal(){const{axis:t,position:e}=this.options;return"top"===e||"bottom"===e||"x"===t}isFullSize(){return this.options.fullSize}_convertTicksToLabels(t){let e,i;for(this.beforeTickToLabelConversion(),this.generateTickLabels(t),e=0,i=t.length;e<i;e++)Hi(t[e].label)&&(t.splice(e,1),i--,e--);this.afterTickToLabelConversion()}_getLabelSizes(){let t=this._labelSizes;if(!t){const e=this.options.ticks.sampleSize;let i=this.ticks;e<i.length&&(i=go(i,e)),this._labelSizes=t=this._computeLabelSizes(i,i.length,this.options.ticks.maxTicksLimit)}return t}_computeLabelSizes(t,e,i){const{ctx:s,_longestTextCache:n}=this,a=[],o=[],r=Math.floor(e/po(e,i));let l,h,c,d,u,f,p,g,m,b,v,x=0,y=0;for(l=0;l<e;l+=r){if(d=t[l].label,u=this._resolveTickFontOptions(l),s.font=f=u.string,p=n[f]=n[f]||{data:{},gc:[]},g=u.lineHeight,m=b=0,Hi(d)||Ni(d)){if(Ni(d))for(h=0,c=d.length;h<c;++h)v=d[h],Hi(v)||Ni(v)||(m=Zs(s,p.data,p.gc,m,v),b+=g)}else m=Zs(s,p.data,p.gc,m,d),b=g;a.push(m),o.push(b),x=Math.max(m,x),y=Math.max(b,y)}!function(t,e){Yi(t,t=>{const i=t.gc,s=i.length/2;let n;if(s>e){for(n=0;n<s;++n)delete t.data[i[n]];i.splice(0,s)}})}(n,e);const _=a.indexOf(x),w=o.indexOf(y),k=t=>({width:a[t]||0,height:o[t]||0});return{first:k(0),last:k(e-1),widest:k(_),highest:k(w),widths:a,heights:o}}getLabelForValue(t){return t}getPixelForValue(t,e){return NaN}getValueForPixel(t){}getPixelForTick(t){const e=this.ticks;return t<0||t>e.length-1?null:this.getPixelForValue(e[t].value)}getPixelForDecimal(t){this._reversePixels&&(t=1-t);const e=this._startPixel+t*this._length;return ws(this._alignToPixels?Js(this.chart,e,0):e,-32768,32767)}getDecimalForPixel(t){const e=(t-this._startPixel)/this._length;return this._reversePixels?1-e:e}getBasePixel(){return this.getPixelForValue(this.getBaseValue())}getBaseValue(){const{min:t,max:e}=this;return t<0&&e<0?e:t>0&&e>0?t:0}getContext(t){const e=this.ticks||[];if(t>=0&&t<e.length){const i=e[t];return i.$context||(i.$context=function(t,e,i){return wn(t,{tick:i,index:e,type:"tick"})}(this.getContext(),t,i))}return this.$context||(this.$context=wn(this.chart.getContext(),{scale:this,type:"scale"}))}_tickSize(){const t=this.options.ticks,e=vs(this.labelRotation),i=Math.abs(Math.cos(e)),s=Math.abs(Math.sin(e)),n=this._getLabelSizes(),a=t.autoSkipPadding||0,o=n?n.widest.width+a:0,r=n?n.highest.height+a:0;return this.isHorizontal()?r*i>o*s?o/i:r/s:r*s<o*i?r/i:o/s}_isVisible(){const t=this.options.display;return"auto"!==t?!!t:this.getMatchingVisibleMetas().length>0}_computeGridLineItems(t){const e=this.axis,i=this.chart,s=this.options,{grid:n,position:a,border:o}=s,r=n.offset,l=this.isHorizontal(),h=this.ticks.length+(r?1:0),c=bo(n),d=[],u=o.setContext(this.getContext()),f=u.display?u.width:0,p=f/2,g=function(t){return Js(i,t,f)};let m,b,v,x,y,_,w,k,M,$,S,C;if("top"===a)m=g(this.bottom),_=this.bottom-c,k=m-p,$=g(t.top)+p,C=t.bottom;else if("bottom"===a)m=g(this.top),$=t.top,C=g(t.bottom)-p,_=m+p,k=this.top+c;else if("left"===a)m=g(this.right),y=this.right-c,w=m-p,M=g(t.left)+p,S=t.right;else if("right"===a)m=g(this.left),M=t.left,S=g(t.right)-p,y=m+p,w=this.left+c;else if("x"===e){if("center"===a)m=g((t.top+t.bottom)/2+.5);else if(Bi(a)){const t=Object.keys(a)[0],e=a[t];m=g(this.chart.scales[t].getPixelForValue(e))}$=t.top,C=t.bottom,_=m+p,k=_+c}else if("y"===e){if("center"===a)m=g((t.left+t.right)/2);else if(Bi(a)){const t=Object.keys(a)[0],e=a[t];m=g(this.chart.scales[t].getPixelForValue(e))}y=m-p,w=y-c,M=t.left,S=t.right}const P=Vi(s.ticks.maxTicksLimit,h),A=Math.max(1,Math.ceil(h/P));for(b=0;b<h;b+=A){const t=this.getContext(b),e=n.setContext(t),s=o.setContext(t),a=e.lineWidth,h=e.color,c=s.dash||[],u=s.dashOffset,f=e.tickWidth,p=e.tickColor,g=e.tickBorderDash||[],m=e.tickBorderDashOffset;v=mo(this,b,r),void 0!==v&&(x=Js(i,v,a),l?y=w=M=S=x:_=k=$=C=x,d.push({tx1:y,ty1:_,tx2:w,ty2:k,x1:M,y1:$,x2:S,y2:C,width:a,color:h,borderDash:c,borderDashOffset:u,tickWidth:f,tickColor:p,tickBorderDash:g,tickBorderDashOffset:m}))}return this._ticksLength=h,this._borderValue=m,d}_computeLabelItems(t){const e=this.axis,i=this.options,{position:s,ticks:n}=i,a=this.isHorizontal(),o=this.ticks,{align:r,crossAlign:l,padding:h,mirror:c}=n,d=bo(i.grid),u=d+h,f=c?-h:u,p=-vs(this.labelRotation),g=[];let m,b,v,x,y,_,w,k,M,$,S,C,P="middle";if("top"===s)_=this.bottom-f,w=this._getXAxisLabelAlignment();else if("bottom"===s)_=this.top+f,w=this._getXAxisLabelAlignment();else if("left"===s){const t=this._getYAxisLabelAlignment(d);w=t.textAlign,y=t.x}else if("right"===s){const t=this._getYAxisLabelAlignment(d);w=t.textAlign,y=t.x}else if("x"===e){if("center"===s)_=(t.top+t.bottom)/2+u;else if(Bi(s)){const t=Object.keys(s)[0],e=s[t];_=this.chart.scales[t].getPixelForValue(e)+u}w=this._getXAxisLabelAlignment()}else if("y"===e){if("center"===s)y=(t.left+t.right)/2-u;else if(Bi(s)){const t=Object.keys(s)[0],e=s[t];y=this.chart.scales[t].getPixelForValue(e)}w=this._getYAxisLabelAlignment(d).textAlign}"y"===e&&("start"===r?P="top":"end"===r&&(P="bottom"));const A=this._getLabelSizes();for(m=0,b=o.length;m<b;++m){v=o[m],x=v.label;const t=n.setContext(this.getContext(m));k=this.getPixelForTick(m)+n.labelOffset,M=this._resolveTickFontOptions(m),$=M.lineHeight,S=Ni(x)?x.length:1;const e=S/2,i=t.color,r=t.textStrokeColor,h=t.textStrokeWidth;let d,u=w;if(a?(y=k,"inner"===w&&(u=m===b-1?this.options.reverse?"left":"right":0===m?this.options.reverse?"right":"left":"center"),C="top"===s?"near"===l||0!==p?-S*$+$/2:"center"===l?-A.highest.height/2-e*$+$:-A.highest.height+$/2:"near"===l||0!==p?$/2:"center"===l?A.highest.height/2-e*$:A.highest.height-S*$,c&&(C*=-1),0===p||t.showLabelBackdrop||(y+=$/2*Math.sin(p))):(_=k,C=(1-S)*$/2),t.showLabelBackdrop){const e=vn(t.backdropPadding),i=A.heights[m],s=A.widths[m];let n=C-e.top,a=0-e.left;switch(P){case"middle":n-=i/2;break;case"bottom":n-=i}switch(w){case"center":a-=s/2;break;case"right":a-=s;break;case"inner":m===b-1?a-=s:m>0&&(a-=s/2)}d={left:a,top:n,width:s+e.width,height:i+e.height,color:t.backdropColor}}g.push({label:x,font:M,textOffset:C,options:{rotation:p,color:i,strokeColor:r,strokeWidth:h,textAlign:u,textBaseline:P,translation:[y,_],backdrop:d}})}return g}_getXAxisLabelAlignment(){const{position:t,ticks:e}=this.options;if(-vs(this.labelRotation))return"top"===t?"left":"right";let i="center";return"start"===e.align?i="left":"end"===e.align?i="right":"inner"===e.align&&(i="inner"),i}_getYAxisLabelAlignment(t){const{position:e,ticks:{crossAlign:i,mirror:s,padding:n}}=this.options,a=t+n,o=this._getLabelSizes().widest.width;let r,l;return"left"===e?s?(l=this.right+n,"near"===i?r="left":"center"===i?(r="center",l+=o/2):(r="right",l+=o)):(l=this.right-a,"near"===i?r="right":"center"===i?(r="center",l-=o/2):(r="left",l=this.left)):"right"===e?s?(l=this.left+n,"near"===i?r="right":"center"===i?(r="center",l-=o/2):(r="left",l-=o)):(l=this.left+a,"near"===i?r="left":"center"===i?(r="center",l+=o/2):(r="right",l=this.right)):r="right",{textAlign:r,x:l}}_computeLabelArea(){if(this.options.ticks.mirror)return;const t=this.chart,e=this.options.position;return"left"===e||"right"===e?{top:0,left:this.left,bottom:t.height,right:this.right}:"top"===e||"bottom"===e?{top:this.top,left:0,bottom:this.bottom,right:t.width}:void 0}drawBackground(){const{ctx:t,options:{backgroundColor:e},left:i,top:s,width:n,height:a}=this;e&&(t.save(),t.fillStyle=e,t.fillRect(i,s,n,a),t.restore())}getLineWidthForValue(t){const e=this.options.grid;if(!this._isVisible()||!e.display)return 0;const i=this.ticks.findIndex(e=>e.value===t);if(i>=0){return e.setContext(this.getContext(i)).lineWidth}return 0}drawGrid(t){const e=this.options.grid,i=this.ctx,s=this._gridLineItems||(this._gridLineItems=this._computeGridLineItems(t));let n,a;const o=(t,e,s)=>{s.width&&s.color&&(i.save(),i.lineWidth=s.width,i.strokeStyle=s.color,i.setLineDash(s.borderDash||[]),i.lineDashOffset=s.borderDashOffset,i.beginPath(),i.moveTo(t.x,t.y),i.lineTo(e.x,e.y),i.stroke(),i.restore())};if(e.display)for(n=0,a=s.length;n<a;++n){const t=s[n];e.drawOnChartArea&&o({x:t.x1,y:t.y1},{x:t.x2,y:t.y2},t),e.drawTicks&&o({x:t.tx1,y:t.ty1},{x:t.tx2,y:t.ty2},{color:t.tickColor,width:t.tickWidth,borderDash:t.tickBorderDash,borderDashOffset:t.tickBorderDashOffset})}}drawBorder(){const{chart:t,ctx:e,options:{border:i,grid:s}}=this,n=i.setContext(this.getContext()),a=i.display?n.width:0;if(!a)return;const o=s.setContext(this.getContext(0)).lineWidth,r=this._borderValue;let l,h,c,d;this.isHorizontal()?(l=Js(t,this.left,a)-a/2,h=Js(t,this.right,o)+o/2,c=d=r):(c=Js(t,this.top,a)-a/2,d=Js(t,this.bottom,o)+o/2,l=h=r),e.save(),e.lineWidth=n.width,e.strokeStyle=n.color,e.beginPath(),e.moveTo(l,c),e.lineTo(h,d),e.stroke(),e.restore()}drawLabels(t){if(!this.options.ticks.display)return;const e=this.ctx,i=this._computeLabelArea();i&&an(e,i);const s=this.getLabelItems(t);for(const t of s){const i=t.options,s=t.font;hn(e,t.label,0,t.textOffset,s,i)}i&&on(e)}drawTitle(){const{ctx:t,options:{position:e,title:i,reverse:s}}=this;if(!i.display)return;const n=xn(i.font),a=vn(i.padding),o=i.align;let r=n.lineHeight/2;"bottom"===e||"center"===e||Bi(e)?(r+=a.bottom,Ni(i.text)&&(r+=n.lineHeight*(i.text.length-1))):r+=a.top;const{titleX:l,titleY:h,maxWidth:c,rotation:d}=function(t,e,i,s){const{top:n,left:a,bottom:o,right:r,chart:l}=t,{chartArea:h,scales:c}=l;let d,u,f,p=0;const g=o-n,m=r-a;if(t.isHorizontal()){if(u=Os(s,a,r),Bi(i)){const t=Object.keys(i)[0],s=i[t];f=c[t].getPixelForValue(s)+g-e}else f="center"===i?(h.bottom+h.top)/2+g-e:fo(t,i,e);d=r-a}else{if(Bi(i)){const t=Object.keys(i)[0],s=i[t];u=c[t].getPixelForValue(s)-m+e}else u="center"===i?(h.left+h.right)/2-m+e:fo(t,i,e);f=Os(s,o,n),p="left"===i?-cs:cs}return{titleX:u,titleY:f,maxWidth:d,rotation:p}}(this,r,e,o);hn(t,i.text,0,0,n,{color:i.color,maxWidth:c,rotation:d,textAlign:xo(o,e,s),textBaseline:"middle",translation:[l,h]})}draw(t){this._isVisible()&&(this.drawBackground(),this.drawGrid(t),this.drawBorder(),this.drawTitle(),this.drawLabels(t))}_layers(){const t=this.options,e=t.ticks&&t.ticks.z||0,i=Vi(t.grid&&t.grid.z,-1),s=Vi(t.border&&t.border.z,0);return this._isVisible()&&this.draw===yo.prototype.draw?[{z:i,draw:t=>{this.drawBackground(),this.drawGrid(t),this.drawTitle()}},{z:s,draw:()=>{this.drawBorder()}},{z:e,draw:t=>{this.drawLabels(t)}}]:[{z:e,draw:t=>{this.draw(t)}}]}getMatchingVisibleMetas(t){const e=this.chart.getSortedVisibleDatasetMetas(),i=this.axis+"AxisID",s=[];let n,a;for(n=0,a=e.length;n<a;++n){const a=e[n];a[i]!==this.id||t&&a.type!==t||s.push(a)}return s}_resolveTickFontOptions(t){return xn(this.options.ticks.setContext(this.getContext(t)).font)}_maxDigits(){const t=this._resolveTickFontOptions(0).lineHeight;return(this.isHorizontal()?this.width:this.height)/t}}class _o{constructor(t,e,i){this.type=t,this.scope=e,this.override=i,this.items=Object.create(null)}isForType(t){return Object.prototype.isPrototypeOf.call(this.type.prototype,t.prototype)}register(t){const e=Object.getPrototypeOf(t);let i;(function(t){return"id"in t&&"defaults"in t})(e)&&(i=this.register(e));const s=this.items,n=t.id,a=this.scope+"."+n;if(!n)throw new Error("class does not have id: "+t);return n in s||(s[n]=t,function(t,e,i){const s=Qi(Object.create(null),[i?Qs.get(i):{},Qs.get(e),t.defaults]);Qs.set(e,s),t.defaultRoutes&&function(t,e){Object.keys(e).forEach(i=>{const s=i.split("."),n=s.pop(),a=[t].concat(s).join("."),o=e[i].split("."),r=o.pop(),l=o.join(".");Qs.route(a,n,l,r)})}(e,t.defaultRoutes);t.descriptors&&Qs.describe(e,t.descriptors)}(t,a,i),this.override&&Qs.override(t.id,t.overrides)),a}get(t){return this.items[t]}unregister(t){const e=this.items,i=t.id,s=this.scope;i in e&&delete e[i],s&&i in Qs[s]&&(delete Qs[s][i],this.override&&delete Ys[i])}}class wo{constructor(){this.controllers=new _o(ma,"datasets",!0),this.elements=new _o(ho,"elements"),this.plugins=new _o(Object,"plugins"),this.scales=new _o(yo,"scales"),this._typedRegistries=[this.controllers,this.scales,this.elements]}add(...t){this._each("register",t)}remove(...t){this._each("unregister",t)}addControllers(...t){this._each("register",t,this.controllers)}addElements(...t){this._each("register",t,this.elements)}addPlugins(...t){this._each("register",t,this.plugins)}addScales(...t){this._each("register",t,this.scales)}getController(t){return this._get(t,this.controllers,"controller")}getElement(t){return this._get(t,this.elements,"element")}getPlugin(t){return this._get(t,this.plugins,"plugin")}getScale(t){return this._get(t,this.scales,"scale")}removeControllers(...t){this._each("unregister",t,this.controllers)}removeElements(...t){this._each("unregister",t,this.elements)}removePlugins(...t){this._each("unregister",t,this.plugins)}removeScales(...t){this._each("unregister",t,this.scales)}_each(t,e,i){[...e].forEach(e=>{const s=i||this._getRegistryForType(e);i||s.isForType(e)||s===this.plugins&&e.id?this._exec(t,s,e):Yi(e,e=>{const s=i||this._getRegistryForType(e);this._exec(t,s,e)})})}_exec(t,e,i){const s=is(t);Ui(i["before"+s],[],i),e[t](i),Ui(i["after"+s],[],i)}_getRegistryForType(t){for(let e=0;e<this._typedRegistries.length;e++){const i=this._typedRegistries[e];if(i.isForType(t))return i}return this.plugins}_get(t,e,i){const s=e.get(t);if(void 0===s)throw new Error('"'+t+'" is not a registered '+i+".");return s}}var ko=new wo;class Mo{constructor(){this._init=void 0}notify(t,e,i,s){if("beforeInit"===e&&(this._init=this._createDescriptors(t,!0),this._notify(this._init,t,"install")),void 0===this._init)return;const n=s?this._descriptors(t).filter(s):this._descriptors(t),a=this._notify(n,t,e,i);return"afterDestroy"===e&&(this._notify(n,t,"stop"),this._notify(this._init,t,"uninstall"),this._init=void 0),a}_notify(t,e,i,s){s=s||{};for(const n of t){const t=n.plugin;if(!1===Ui(t[i],[e,s,n.options],t)&&s.cancelable)return!1}return!0}invalidate(){Hi(this._cache)||(this._oldCache=this._cache,this._cache=void 0)}_descriptors(t){if(this._cache)return this._cache;const e=this._cache=this._createDescriptors(t);return this._notifyStateChanges(t),e}_createDescriptors(t,e){const i=t&&t.config,s=Vi(i.options&&i.options.plugins,{}),n=function(t){const e={},i=[],s=Object.keys(ko.plugins.items);for(let t=0;t<s.length;t++)i.push(ko.getPlugin(s[t]));const n=t.plugins||[];for(let t=0;t<n.length;t++){const s=n[t];-1===i.indexOf(s)&&(i.push(s),e[s.id]=!0)}return{plugins:i,localIds:e}}(i);return!1!==s||e?function(t,{plugins:e,localIds:i},s,n){const a=[],o=t.getContext();for(const r of e){const e=r.id,l=$o(s[e],n);null!==l&&a.push({plugin:r,options:So(t.config,{plugin:r,local:i[e]},l,o)})}return a}(t,n,s,e):[]}_notifyStateChanges(t){const e=this._oldCache||[],i=this._cache,s=(t,e)=>t.filter(t=>!e.some(e=>t.plugin.id===e.plugin.id));this._notify(s(e,i),t,"stop"),this._notify(s(i,e),t,"start")}}function $o(t,e){return e||!1!==t?!0===t?{}:t:null}function So(t,{plugin:e,local:i},s,n){const a=t.pluginScopeKeys(e),o=t.getOptionScopes(s,a);return i&&e.defaults&&o.push(e.defaults),t.createResolver(o,n,[""],{scriptable:!1,indexable:!1,allKeys:!0})}function Co(t,e){const i=Qs.datasets[t]||{};return((e.datasets||{})[t]||{}).indexAxis||e.indexAxis||i.indexAxis||"x"}function Po(t){if("x"===t||"y"===t||"r"===t)return t}function Ao(t){return"top"===t||"bottom"===t?"x":"left"===t||"right"===t?"y":void 0}function To(t,...e){if(Po(t))return t;for(const i of e){const e=i.axis||Ao(i.position)||t.length>1&&Po(t[0].toLowerCase());if(e)return e}throw new Error(`Cannot determine type of '${t}' axis. Please provide 'axis' or 'position' option.`)}function Do(t,e,i){if(i[e+"AxisID"]===t)return{axis:e}}function Eo(t,e){const i=Ys[t.type]||{scales:{}},s=e.scales||{},n=Co(t.type,e),a=Object.create(null);return Object.keys(s).forEach(e=>{const o=s[e];if(!Bi(o))return console.error(`Invalid scale configuration for scale: ${e}`);if(o._proxy)return console.warn(`Ignoring resolver passed as options for scale: ${e}`);const r=To(e,o,function(t,e){if(e.data&&e.data.datasets){const i=e.data.datasets.filter(e=>e.xAxisID===t||e.yAxisID===t);if(i.length)return Do(t,"x",i[0])||Do(t,"y",i[0])}return{}}(e,t),Qs.scales[o.type]),l=function(t,e){return t===e?"_index_":"_value_"}(r,n),h=i.scales||{};a[e]=Zi(Object.create(null),[{axis:r},o,h[r],h[l]])}),t.data.datasets.forEach(i=>{const n=i.type||t.type,o=i.indexAxis||Co(n,e),r=(Ys[n]||{}).scales||{};Object.keys(r).forEach(t=>{const e=function(t,e){let i=t;return"_index_"===t?i=e:"_value_"===t&&(i="x"===e?"y":"x"),i}(t,o),n=i[e+"AxisID"]||e;a[n]=a[n]||Object.create(null),Zi(a[n],[{axis:e},s[n],r[t]])})}),Object.keys(a).forEach(t=>{const e=a[t];Zi(e,[Qs.scales[e.type],Qs.scale])}),a}function Oo(t){const e=t.options||(t.options={});e.plugins=Vi(e.plugins,{}),e.scales=Eo(t,e)}function zo(t){return(t=t||{}).datasets=t.datasets||[],t.labels=t.labels||[],t}const Lo=new Map,Io=new Set;function Ro(t,e){let i=Lo.get(t);return i||(i=e(),Lo.set(t,i),Io.add(i)),i}const Fo=(t,e,i)=>{const s=es(e,i);void 0!==s&&t.add(s)};class Ho{constructor(t){this._config=function(t){return(t=t||{}).data=zo(t.data),Oo(t),t}(t),this._scopeCache=new Map,this._resolverCache=new Map}get platform(){return this._config.platform}get type(){return this._config.type}set type(t){this._config.type=t}get data(){return this._config.data}set data(t){this._config.data=zo(t)}get options(){return this._config.options}set options(t){this._config.options=t}get plugins(){return this._config.plugins}update(){const t=this._config;this.clearCache(),Oo(t)}clearCache(){this._scopeCache.clear(),this._resolverCache.clear()}datasetScopeKeys(t){return Ro(t,()=>[[`datasets.${t}`,""]])}datasetAnimationScopeKeys(t,e){return Ro(`${t}.transition.${e}`,()=>[[`datasets.${t}.transitions.${e}`,`transitions.${e}`],[`datasets.${t}`,""]])}datasetElementScopeKeys(t,e){return Ro(`${t}-${e}`,()=>[[`datasets.${t}.elements.${e}`,`datasets.${t}`,`elements.${e}`,""]])}pluginScopeKeys(t){const e=t.id;return Ro(`${this.type}-plugin-${e}`,()=>[[`plugins.${e}`,...t.additionalOptionScopes||[]]])}_cachedScopes(t,e){const i=this._scopeCache;let s=i.get(t);return s&&!e||(s=new Map,i.set(t,s)),s}getOptionScopes(t,e,i){const{options:s,type:n}=this,a=this._cachedScopes(t,i),o=a.get(e);if(o)return o;const r=new Set;e.forEach(e=>{t&&(r.add(t),e.forEach(e=>Fo(r,t,e))),e.forEach(t=>Fo(r,s,t)),e.forEach(t=>Fo(r,Ys[n]||{},t)),e.forEach(t=>Fo(r,Qs,t)),e.forEach(t=>Fo(r,qs,t))});const l=Array.from(r);return 0===l.length&&l.push(Object.create(null)),Io.has(e)&&a.set(e,l),l}chartOptionScopes(){const{options:t,type:e}=this;return[t,Ys[e]||{},Qs.datasets[e]||{},{type:e},Qs,qs]}resolveNamedOptions(t,e,i,s=[""]){const n={$shared:!0},{resolver:a,subPrefixes:o}=No(this._resolverCache,t,s);let r=a;if(function(t,e){const{isScriptable:i,isIndexable:s}=$n(t);for(const n of e){const e=i(n),a=s(n),o=(a||e)&&t[n];if(e&&(ns(o)||Bo(o))||a&&Ni(o))return!0}return!1}(a,e)){n.$shared=!1;r=Mn(a,i=ns(i)?i():i,this.createResolver(t,i,o))}for(const t of e)n[t]=r[t];return n}createResolver(t,e,i=[""],s){const{resolver:n}=No(this._resolverCache,t,i);return Bi(e)?Mn(n,e,void 0,s):n}}function No(t,e,i){let s=t.get(e);s||(s=new Map,t.set(e,s));const n=i.join();let a=s.get(n);if(!a){a={resolver:kn(e,i),subPrefixes:i.filter(t=>!t.toLowerCase().includes("hover"))},s.set(n,a)}return a}const Bo=t=>Bi(t)&&Object.getOwnPropertyNames(t).some(e=>ns(t[e]));const Wo=["top","bottom","left","right","chartArea"];function jo(t,e){return"top"===t||"bottom"===t||-1===Wo.indexOf(t)&&"x"===e}function Vo(t,e){return function(i,s){return i[t]===s[t]?i[e]-s[e]:i[t]-s[t]}}function Uo(t){const e=t.chart,i=e.options.animation;e.notifyPlugins("afterRender"),Ui(i&&i.onComplete,[t],e)}function Yo(t){const e=t.chart,i=e.options.animation;Ui(i&&i.onProgress,[t],e)}function qo(t){return In()&&"string"==typeof t?t=document.getElementById(t):t&&t.length&&(t=t[0]),t&&t.canvas&&(t=t.canvas),t}const Xo={},Ko=t=>{const e=qo(t);return Object.values(Xo).filter(t=>t.canvas===e).pop()};function Go(t,e,i){const s=Object.keys(t);for(const n of s){const s=+n;if(s>=e){const a=t[n];delete t[n],(i>0||s>e)&&(t[s+i]=a)}}}class Qo{static defaults=Qs;static instances=Xo;static overrides=Ys;static registry=ko;static version="4.5.1";static getChart=Ko;static register(...t){ko.add(...t),Zo()}static unregister(...t){ko.remove(...t),Zo()}constructor(t,e){const i=this.config=new Ho(e),s=qo(t),n=Ko(s);if(n)throw new Error("Canvas is already in use. Chart with ID '"+n.id+"' must be destroyed before the canvas with ID '"+n.canvas.id+"' can be reused.");const a=i.createResolver(i.chartOptionScopes(),this.getContext());this.platform=new(i.platform||function(t){return!In()||"undefined"!=typeof OffscreenCanvas&&t instanceof OffscreenCanvas?qa:lo}(s)),this.platform.updateConfig(i);const o=this.platform.acquireContext(s,a.aspectRatio),r=o&&o.canvas,l=r&&r.height,h=r&&r.width;this.id=Fi(),this.ctx=o,this.canvas=r,this.width=h,this.height=l,this._options=a,this._aspectRatio=this.aspectRatio,this._layers=[],this._metasets=[],this._stacks=void 0,this.boxes=[],this.currentDevicePixelRatio=void 0,this.chartArea=void 0,this._active=[],this._lastEvent=void 0,this._listeners={},this._responsiveListeners=void 0,this._sortedMetasets=[],this.scales={},this._plugins=new Mo,this.$proxies={},this._hiddenIndices={},this.attached=!1,this._animationsDisabled=void 0,this.$context=void 0,this._doResize=function(t,e){let i;return function(...s){return e?(clearTimeout(i),i=setTimeout(t,e,s)):t.apply(this,s),e}}(t=>this.update(t),a.resizeDelay||0),this._dataChanges=[],Xo[this.id]=this,o&&r?(ta.listen(this,"complete",Uo),ta.listen(this,"progress",Yo),this._initialize(),this.attached&&this.update()):console.error("Failed to create chart: can't acquire context from the given item")}get aspectRatio(){const{options:{aspectRatio:t,maintainAspectRatio:e},width:i,height:s,_aspectRatio:n}=this;return Hi(t)?e&&n?n:s?i/s:null:t}get data(){return this.config.data}set data(t){this.config.data=t}get options(){return this._options}set options(t){this.config.options=t}get registry(){return ko}_initialize(){return this.notifyPlugins("beforeInit"),this.options.responsive?this.resize():Un(this,this.options.devicePixelRatio),this.bindEvents(),this.notifyPlugins("afterInit"),this}clear(){return tn(this.canvas,this.ctx),this}stop(){return ta.stop(this),this}resize(t,e){ta.running(this)?this._resizeBeforeDraw={width:t,height:e}:this._resize(t,e)}_resize(t,e){const i=this.options,s=this.canvas,n=i.maintainAspectRatio&&this.aspectRatio,a=this.platform.getMaximumSize(s,t,e,n),o=i.devicePixelRatio||this.platform.getDevicePixelRatio(),r=this.width?"resize":"attach";this.width=a.width,this.height=a.height,this._aspectRatio=this.aspectRatio,Un(this,o,!0)&&(this.notifyPlugins("resize",{size:a}),Ui(i.onResize,[this,a],this),this.attached&&this._doResize(r)&&this.render())}ensureScalesHaveIDs(){Yi(this.options.scales||{},(t,e)=>{t.id=e})}buildOrUpdateScales(){const t=this.options,e=t.scales,i=this.scales,s=Object.keys(i).reduce((t,e)=>(t[e]=!1,t),{});let n=[];e&&(n=n.concat(Object.keys(e).map(t=>{const i=e[t],s=To(t,i),n="r"===s,a="x"===s;return{options:i,dposition:n?"chartArea":a?"bottom":"left",dtype:n?"radialLinear":a?"category":"linear"}}))),Yi(n,e=>{const n=e.options,a=n.id,o=To(a,n),r=Vi(n.type,e.dtype);void 0!==n.position&&jo(n.position,o)===jo(e.dposition)||(n.position=e.dposition),s[a]=!0;let l=null;if(a in i&&i[a].type===r)l=i[a];else{l=new(ko.getScale(r))({id:a,type:r,ctx:this.ctx,chart:this}),i[l.id]=l}l.init(n,t)}),Yi(s,(t,e)=>{t||delete i[e]}),Yi(i,t=>{Ua.configure(this,t,t.options),Ua.addBox(this,t)})}_updateMetasets(){const t=this._metasets,e=this.data.datasets.length,i=t.length;if(t.sort((t,e)=>t.index-e.index),i>e){for(let t=e;t<i;++t)this._destroyDatasetMeta(t);t.splice(e,i-e)}this._sortedMetasets=t.slice(0).sort(Vo("order","index"))}_removeUnreferencedMetasets(){const{_metasets:t,data:{datasets:e}}=this;t.length>e.length&&delete this._stacks,t.forEach((t,i)=>{0===e.filter(e=>e===t._dataset).length&&this._destroyDatasetMeta(i)})}buildOrUpdateControllers(){const t=[],e=this.data.datasets;let i,s;for(this._removeUnreferencedMetasets(),i=0,s=e.length;i<s;i++){const s=e[i];let n=this.getDatasetMeta(i);const a=s.type||this.config.type;if(n.type&&n.type!==a&&(this._destroyDatasetMeta(i),n=this.getDatasetMeta(i)),n.type=a,n.indexAxis=s.indexAxis||Co(a,this.options),n.order=s.order||0,n.index=i,n.label=""+s.label,n.visible=this.isDatasetVisible(i),n.controller)n.controller.updateIndex(i),n.controller.linkScales();else{const e=ko.getController(a),{datasetElementType:s,dataElementType:o}=Qs.datasets[a];Object.assign(e,{dataElementType:ko.getElement(o),datasetElementType:s&&ko.getElement(s)}),n.controller=new e(this,i),t.push(n.controller)}}return this._updateMetasets(),t}_resetElements(){Yi(this.data.datasets,(t,e)=>{this.getDatasetMeta(e).controller.reset()},this)}reset(){this._resetElements(),this.notifyPlugins("reset")}update(t){const e=this.config;e.update();const i=this._options=e.createResolver(e.chartOptionScopes(),this.getContext()),s=this._animationsDisabled=!i.animation;if(this._updateScales(),this._checkEventBindings(),this._updateHiddenIndices(),this._plugins.invalidate(),!1===this.notifyPlugins("beforeUpdate",{mode:t,cancelable:!0}))return;const n=this.buildOrUpdateControllers();this.notifyPlugins("beforeElementsUpdate");let a=0;for(let t=0,e=this.data.datasets.length;t<e;t++){const{controller:e}=this.getDatasetMeta(t),i=!s&&-1===n.indexOf(e);e.buildOrUpdateElements(i),a=Math.max(+e.getMaxOverflow(),a)}a=this._minPadding=i.layout.autoPadding?a:0,this._updateLayout(a),s||Yi(n,t=>{t.reset()}),this._updateDatasets(t),this.notifyPlugins("afterUpdate",{mode:t}),this._layers.sort(Vo("z","_idx"));const{_active:o,_lastEvent:r}=this;r?this._eventHandler(r,!0):o.length&&this._updateHoverStyles(o,o,!0),this.render()}_updateScales(){Yi(this.scales,t=>{Ua.removeBox(this,t)}),this.ensureScalesHaveIDs(),this.buildOrUpdateScales()}_checkEventBindings(){const t=this.options,e=new Set(Object.keys(this._listeners)),i=new Set(t.events);as(e,i)&&!!this._responsiveListeners===t.responsive||(this.unbindEvents(),this.bindEvents())}_updateHiddenIndices(){const{_hiddenIndices:t}=this,e=this._getUniformDataChanges()||[];for(const{method:i,start:s,count:n}of e){Go(t,s,"_removeElements"===i?-n:n)}}_getUniformDataChanges(){const t=this._dataChanges;if(!t||!t.length)return;this._dataChanges=[];const e=this.data.datasets.length,i=e=>new Set(t.filter(t=>t[0]===e).map((t,e)=>e+","+t.splice(1).join(","))),s=i(0);for(let t=1;t<e;t++)if(!as(s,i(t)))return;return Array.from(s).map(t=>t.split(",")).map(t=>({method:t[1],start:+t[2],count:+t[3]}))}_updateLayout(t){if(!1===this.notifyPlugins("beforeLayout",{cancelable:!0}))return;Ua.update(this,this.width,this.height,t);const e=this.chartArea,i=e.width<=0||e.height<=0;this._layers=[],Yi(this.boxes,t=>{i&&"chartArea"===t.position||(t.configure&&t.configure(),this._layers.push(...t._layers()))},this),this._layers.forEach((t,e)=>{t._idx=e}),this.notifyPlugins("afterLayout")}_updateDatasets(t){if(!1!==this.notifyPlugins("beforeDatasetsUpdate",{mode:t,cancelable:!0})){for(let t=0,e=this.data.datasets.length;t<e;++t)this.getDatasetMeta(t).controller.configure();for(let e=0,i=this.data.datasets.length;e<i;++e)this._updateDataset(e,ns(t)?t({datasetIndex:e}):t);this.notifyPlugins("afterDatasetsUpdate",{mode:t})}}_updateDataset(t,e){const i=this.getDatasetMeta(t),s={meta:i,index:t,mode:e,cancelable:!0};!1!==this.notifyPlugins("beforeDatasetUpdate",s)&&(i.controller._update(e),s.cancelable=!1,this.notifyPlugins("afterDatasetUpdate",s))}render(){!1!==this.notifyPlugins("beforeRender",{cancelable:!0})&&(ta.has(this)?this.attached&&!ta.running(this)&&ta.start(this):(this.draw(),Uo({chart:this})))}draw(){let t;if(this._resizeBeforeDraw){const{width:t,height:e}=this._resizeBeforeDraw;this._resizeBeforeDraw=null,this._resize(t,e)}if(this.clear(),this.width<=0||this.height<=0)return;if(!1===this.notifyPlugins("beforeDraw",{cancelable:!0}))return;const e=this._layers;for(t=0;t<e.length&&e[t].z<=0;++t)e[t].draw(this.chartArea);for(this._drawDatasets();t<e.length;++t)e[t].draw(this.chartArea);this.notifyPlugins("afterDraw")}_getSortedDatasetMetas(t){const e=this._sortedMetasets,i=[];let s,n;for(s=0,n=e.length;s<n;++s){const n=e[s];t&&!n.visible||i.push(n)}return i}getSortedVisibleDatasetMetas(){return this._getSortedDatasetMetas(!0)}_drawDatasets(){if(!1===this.notifyPlugins("beforeDatasetsDraw",{cancelable:!0}))return;const t=this.getSortedVisibleDatasetMetas();for(let e=t.length-1;e>=0;--e)this._drawDataset(t[e]);this.notifyPlugins("afterDatasetsDraw")}_drawDataset(t){const e=this.ctx,i={meta:t,index:t.index,cancelable:!0},s=Zn(this,t);!1!==this.notifyPlugins("beforeDatasetDraw",i)&&(s&&an(e,s),t.controller.draw(),s&&on(e),i.cancelable=!1,this.notifyPlugins("afterDatasetDraw",i))}isPointInArea(t){return nn(t,this.chartArea,this._minPadding)}getElementsAtEventForMode(t,e,i,s){const n=Ea.modes[e];return"function"==typeof n?n(this,t,i,s):[]}getDatasetMeta(t){const e=this.data.datasets[t],i=this._metasets;let s=i.filter(t=>t&&t._dataset===e).pop();return s||(s={type:null,data:[],dataset:null,controller:null,hidden:null,xAxisID:null,yAxisID:null,order:e&&e.order||0,index:t,_dataset:e,_parsed:[],_sorted:!1},i.push(s)),s}getContext(){return this.$context||(this.$context=wn(null,{chart:this,type:"chart"}))}getVisibleDatasetCount(){return this.getSortedVisibleDatasetMetas().length}isDatasetVisible(t){const e=this.data.datasets[t];if(!e)return!1;const i=this.getDatasetMeta(t);return"boolean"==typeof i.hidden?!i.hidden:!e.hidden}setDatasetVisibility(t,e){this.getDatasetMeta(t).hidden=!e}toggleDataVisibility(t){this._hiddenIndices[t]=!this._hiddenIndices[t]}getDataVisibility(t){return!this._hiddenIndices[t]}_updateVisibility(t,e,i){const s=i?"show":"hide",n=this.getDatasetMeta(t),a=n.controller._resolveAnimations(void 0,s);ss(e)?(n.data[e].hidden=!i,this.update()):(this.setDatasetVisibility(t,i),a.update(n,{visible:i}),this.update(e=>e.datasetIndex===t?s:void 0))}hide(t,e){this._updateVisibility(t,e,!1)}show(t,e){this._updateVisibility(t,e,!0)}_destroyDatasetMeta(t){const e=this._metasets[t];e&&e.controller&&e.controller._destroy(),delete this._metasets[t]}_stop(){let t,e;for(this.stop(),ta.remove(this),t=0,e=this.data.datasets.length;t<e;++t)this._destroyDatasetMeta(t)}destroy(){this.notifyPlugins("beforeDestroy");const{canvas:t,ctx:e}=this;this._stop(),this.config.clearCache(),t&&(this.unbindEvents(),tn(t,e),this.platform.releaseContext(e),this.canvas=null,this.ctx=null),delete Xo[this.id],this.notifyPlugins("afterDestroy")}toBase64Image(...t){return this.canvas.toDataURL(...t)}bindEvents(){this.bindUserEvents(),this.options.responsive?this.bindResponsiveEvents():this.attached=!0}bindUserEvents(){const t=this._listeners,e=this.platform,i=(i,s)=>{e.addEventListener(this,i,s),t[i]=s},s=(t,e,i)=>{t.offsetX=e,t.offsetY=i,this._eventHandler(t)};Yi(this.options.events,t=>i(t,s))}bindResponsiveEvents(){this._responsiveListeners||(this._responsiveListeners={});const t=this._responsiveListeners,e=this.platform,i=(i,s)=>{e.addEventListener(this,i,s),t[i]=s},s=(i,s)=>{t[i]&&(e.removeEventListener(this,i,s),delete t[i])},n=(t,e)=>{this.canvas&&this.resize(t,e)};let a;const o=()=>{s("attach",o),this.attached=!0,this.resize(),i("resize",n),i("detach",a)};a=()=>{this.attached=!1,s("resize",n),this._stop(),this._resize(0,0),i("attach",o)},e.isAttached(this.canvas)?o():a()}unbindEvents(){Yi(this._listeners,(t,e)=>{this.platform.removeEventListener(this,e,t)}),this._listeners={},Yi(this._responsiveListeners,(t,e)=>{this.platform.removeEventListener(this,e,t)}),this._responsiveListeners=void 0}updateHoverStyle(t,e,i){const s=i?"set":"remove";let n,a,o,r;for("dataset"===e&&(n=this.getDatasetMeta(t[0].datasetIndex),n.controller["_"+s+"DatasetHoverStyle"]()),o=0,r=t.length;o<r;++o){a=t[o];const e=a&&this.getDatasetMeta(a.datasetIndex).controller;e&&e[s+"HoverStyle"](a.element,a.datasetIndex,a.index)}}getActiveElements(){return this._active||[]}setActiveElements(t){const e=this._active||[],i=t.map(({datasetIndex:t,index:e})=>{const i=this.getDatasetMeta(t);if(!i)throw new Error("No dataset found at index "+t);return{datasetIndex:t,element:i.data[e],index:e}});!qi(i,e)&&(this._active=i,this._lastEvent=null,this._updateHoverStyles(i,e))}notifyPlugins(t,e,i){return this._plugins.notify(this,t,e,i)}isPluginEnabled(t){return 1===this._plugins._cache.filter(e=>e.plugin.id===t).length}_updateHoverStyles(t,e,i){const s=this.options.hover,n=(t,e)=>t.filter(t=>!e.some(e=>t.datasetIndex===e.datasetIndex&&t.index===e.index)),a=n(e,t),o=i?t:n(t,e);a.length&&this.updateHoverStyle(a,s.mode,!1),o.length&&s.mode&&this.updateHoverStyle(o,s.mode,!0)}_eventHandler(t,e){const i={event:t,replay:e,cancelable:!0,inChartArea:this.isPointInArea(t)},s=e=>(e.options.events||this.options.events).includes(t.native.type);if(!1===this.notifyPlugins("beforeEvent",i,s))return;const n=this._handleEvent(t,e,i.inChartArea);return i.cancelable=!1,this.notifyPlugins("afterEvent",i,s),(n||i.changed)&&this.render(),this}_handleEvent(t,e,i){const{_active:s=[],options:n}=this,a=e,o=this._getActiveElements(t,s,i,a),r=function(t){return"mouseup"===t.type||"click"===t.type||"contextmenu"===t.type}(t),l=function(t,e,i,s){return i&&"mouseout"!==t.type?s?e:t:null}(t,this._lastEvent,i,r);i&&(this._lastEvent=null,Ui(n.onHover,[t,o,this],this),r&&Ui(n.onClick,[t,o,this],this));const h=!qi(o,s);return(h||e)&&(this._active=o,this._updateHoverStyles(o,s,e)),this._lastEvent=l,h}_getActiveElements(t,e,i,s){if("mouseout"===t.type)return[];if(!i)return e;const n=this.options.hover;return this.getElementsAtEventForMode(t,n.mode,n,s)}}function Zo(){return Yi(Qo.instances,t=>t._plugins.invalidate())}function Jo(t,e){const{x:i,y:s,base:n,width:a,height:o}=t.getProps(["x","y","base","width","height"],e);let r,l,h,c,d;return t.horizontal?(d=o/2,r=Math.min(i,n),l=Math.max(i,n),h=s-d,c=s+d):(d=a/2,r=i-d,l=i+d,h=Math.min(s,n),c=Math.max(s,n)),{left:r,top:h,right:l,bottom:c}}function tr(t,e,i,s){return t?0:ws(e,i,s)}function er(t){const e=Jo(t),i=e.right-e.left,s=e.bottom-e.top,n=function(t,e,i){const s=t.options.borderWidth,n=t.borderSkipped,a=mn(s);return{t:tr(n.top,a.top,0,i),r:tr(n.right,a.right,0,e),b:tr(n.bottom,a.bottom,0,i),l:tr(n.left,a.left,0,e)}}(t,i/2,s/2),a=function(t,e,i){const{enableBorderRadius:s}=t.getProps(["enableBorderRadius"]),n=t.options.borderRadius,a=bn(n),o=Math.min(e,i),r=t.borderSkipped,l=s||Bi(n);return{topLeft:tr(!l||r.top||r.left,a.topLeft,0,o),topRight:tr(!l||r.top||r.right,a.topRight,0,o),bottomLeft:tr(!l||r.bottom||r.left,a.bottomLeft,0,o),bottomRight:tr(!l||r.bottom||r.right,a.bottomRight,0,o)}}(t,i/2,s/2);return{outer:{x:e.left,y:e.top,w:i,h:s,radius:a},inner:{x:e.left+n.l,y:e.top+n.t,w:i-n.l-n.r,h:s-n.t-n.b,radius:{topLeft:Math.max(0,a.topLeft-Math.max(n.t,n.l)),topRight:Math.max(0,a.topRight-Math.max(n.t,n.r)),bottomLeft:Math.max(0,a.bottomLeft-Math.max(n.b,n.l)),bottomRight:Math.max(0,a.bottomRight-Math.max(n.b,n.r))}}}}function ir(t,e,i,s){const n=null===e,a=null===i,o=t&&!(n&&a)&&Jo(t,s);return o&&(n||ks(e,o.left,o.right))&&(a||ks(i,o.top,o.bottom))}function sr(t,e){t.rect(e.x,e.y,e.w,e.h)}function nr(t,e,i={}){const s=t.x!==i.x?-e:0,n=t.y!==i.y?-e:0,a=(t.x+t.w!==i.x+i.w?e:0)-s,o=(t.y+t.h!==i.y+i.h?e:0)-n;return{x:t.x+s,y:t.y+n,w:t.w+a,h:t.h+o,radius:t.radius}}const ar=(t,e)=>{let{boxHeight:i=e,boxWidth:s=e}=t;return t.usePointStyle&&(i=Math.min(i,e),s=t.pointStyleWidth||Math.min(s,e)),{boxWidth:s,boxHeight:i,itemHeight:Math.max(e,i)}};class or extends ho{constructor(t){super(),this._added=!1,this.legendHitBoxes=[],this._hoveredItem=null,this.doughnutMode=!1,this.chart=t.chart,this.options=t.options,this.ctx=t.ctx,this.legendItems=void 0,this.columnSizes=void 0,this.lineWidths=void 0,this.maxHeight=void 0,this.maxWidth=void 0,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.height=void 0,this.width=void 0,this._margins=void 0,this.position=void 0,this.weight=void 0,this.fullSize=void 0}update(t,e,i){this.maxWidth=t,this.maxHeight=e,this._margins=i,this.setDimensions(),this.buildLabels(),this.fit()}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=this._margins.left,this.right=this.width):(this.height=this.maxHeight,this.top=this._margins.top,this.bottom=this.height)}buildLabels(){const t=this.options.labels||{};let e=Ui(t.generateLabels,[this.chart],this)||[];t.filter&&(e=e.filter(e=>t.filter(e,this.chart.data))),t.sort&&(e=e.sort((e,i)=>t.sort(e,i,this.chart.data))),this.options.reverse&&e.reverse(),this.legendItems=e}fit(){const{options:t,ctx:e}=this;if(!t.display)return void(this.width=this.height=0);const i=t.labels,s=xn(i.font),n=s.size,a=this._computeTitleHeight(),{boxWidth:o,itemHeight:r}=ar(i,n);let l,h;e.font=s.string,this.isHorizontal()?(l=this.maxWidth,h=this._fitRows(a,n,o,r)+10):(h=this.maxHeight,l=this._fitCols(a,s,o,r)+10),this.width=Math.min(l,t.maxWidth||this.maxWidth),this.height=Math.min(h,t.maxHeight||this.maxHeight)}_fitRows(t,e,i,s){const{ctx:n,maxWidth:a,options:{labels:{padding:o}}}=this,r=this.legendHitBoxes=[],l=this.lineWidths=[0],h=s+o;let c=t;n.textAlign="left",n.textBaseline="middle";let d=-1,u=-h;return this.legendItems.forEach((t,f)=>{const p=i+e/2+n.measureText(t.text).width;(0===f||l[l.length-1]+p+2*o>a)&&(c+=h,l[l.length-(f>0?0:1)]=0,u+=h,d++),r[f]={left:0,top:u,row:d,width:p,height:s},l[l.length-1]+=p+o}),c}_fitCols(t,e,i,s){const{ctx:n,maxHeight:a,options:{labels:{padding:o}}}=this,r=this.legendHitBoxes=[],l=this.columnSizes=[],h=a-t;let c=o,d=0,u=0,f=0,p=0;return this.legendItems.forEach((t,a)=>{const{itemWidth:g,itemHeight:m}=function(t,e,i,s,n){const a=function(t,e,i,s){let n=t.text;n&&"string"!=typeof n&&(n=n.reduce((t,e)=>t.length>e.length?t:e));return e+i.size/2+s.measureText(n).width}(s,t,e,i),o=function(t,e,i){let s=t;"string"!=typeof e.text&&(s=rr(e,i));return s}(n,s,e.lineHeight);return{itemWidth:a,itemHeight:o}}(i,e,n,t,s);a>0&&u+m+2*o>h&&(c+=d+o,l.push({width:d,height:u}),f+=d+o,p++,d=u=0),r[a]={left:f,top:u,col:p,width:g,height:m},d=Math.max(d,g),u+=m+o}),c+=d,l.push({width:d,height:u}),c}adjustHitBoxes(){if(!this.options.display)return;const t=this._computeTitleHeight(),{legendHitBoxes:e,options:{align:i,labels:{padding:s},rtl:n}}=this,a=Xn(n,this.left,this.width);if(this.isHorizontal()){let n=0,o=Os(i,this.left+s,this.right-this.lineWidths[n]);for(const r of e)n!==r.row&&(n=r.row,o=Os(i,this.left+s,this.right-this.lineWidths[n])),r.top+=this.top+t+s,r.left=a.leftForLtr(a.x(o),r.width),o+=r.width+s}else{let n=0,o=Os(i,this.top+t+s,this.bottom-this.columnSizes[n].height);for(const r of e)r.col!==n&&(n=r.col,o=Os(i,this.top+t+s,this.bottom-this.columnSizes[n].height)),r.top=o,r.left+=this.left+s,r.left=a.leftForLtr(a.x(r.left),r.width),o+=r.height+s}}isHorizontal(){return"top"===this.options.position||"bottom"===this.options.position}draw(){if(this.options.display){const t=this.ctx;an(t,this),this._draw(),on(t)}}_draw(){const{options:t,columnSizes:e,lineWidths:i,ctx:s}=this,{align:n,labels:a}=t,o=Qs.color,r=Xn(t.rtl,this.left,this.width),l=xn(a.font),{padding:h}=a,c=l.size,d=c/2;let u;this.drawTitle(),s.textAlign=r.textAlign("left"),s.textBaseline="middle",s.lineWidth=.5,s.font=l.string;const{boxWidth:f,boxHeight:p,itemHeight:g}=ar(a,c),m=this.isHorizontal(),b=this._computeTitleHeight();u=m?{x:Os(n,this.left+h,this.right-i[0]),y:this.top+h+b,line:0}:{x:this.left+h,y:Os(n,this.top+b+h,this.bottom-e[0].height),line:0},Kn(this.ctx,t.textDirection);const v=g+h;this.legendItems.forEach((x,y)=>{s.strokeStyle=x.fontColor,s.fillStyle=x.fontColor;const _=s.measureText(x.text).width,w=r.textAlign(x.textAlign||(x.textAlign=a.textAlign)),k=f+d+_;let M=u.x,$=u.y;r.setWidth(this.width),m?y>0&&M+k+h>this.right&&($=u.y+=v,u.line++,M=u.x=Os(n,this.left+h,this.right-i[u.line])):y>0&&$+v>this.bottom&&(M=u.x=M+e[u.line].width+h,u.line++,$=u.y=Os(n,this.top+b+h,this.bottom-e[u.line].height));if(function(t,e,i){if(isNaN(f)||f<=0||isNaN(p)||p<0)return;s.save();const n=Vi(i.lineWidth,1);if(s.fillStyle=Vi(i.fillStyle,o),s.lineCap=Vi(i.lineCap,"butt"),s.lineDashOffset=Vi(i.lineDashOffset,0),s.lineJoin=Vi(i.lineJoin,"miter"),s.lineWidth=n,s.strokeStyle=Vi(i.strokeStyle,o),s.setLineDash(Vi(i.lineDash,[])),a.usePointStyle){const o={radius:p*Math.SQRT2/2,pointStyle:i.pointStyle,rotation:i.rotation,borderWidth:n},l=r.xPlus(t,f/2);sn(s,o,l,e+d,a.pointStyleWidth&&f)}else{const a=e+Math.max((c-p)/2,0),o=r.leftForLtr(t,f),l=bn(i.borderRadius);s.beginPath(),Object.values(l).some(t=>0!==t)?cn(s,{x:o,y:a,w:f,h:p,radius:l}):s.rect(o,a,f,p),s.fill(),0!==n&&s.stroke()}s.restore()}(r.x(M),$,x),M=((t,e,i,s)=>t===(s?"left":"right")?i:"center"===t?(e+i)/2:e)(w,M+f+d,m?M+k:this.right,t.rtl),function(t,e,i){hn(s,i.text,t,e+g/2,l,{strikethrough:i.hidden,textAlign:r.textAlign(i.textAlign)})}(r.x(M),$,x),m)u.x+=k+h;else if("string"!=typeof x.text){const t=l.lineHeight;u.y+=rr(x,t)+h}else u.y+=v}),Gn(this.ctx,t.textDirection)}drawTitle(){const t=this.options,e=t.title,i=xn(e.font),s=vn(e.padding);if(!e.display)return;const n=Xn(t.rtl,this.left,this.width),a=this.ctx,o=e.position,r=i.size/2,l=s.top+r;let h,c=this.left,d=this.width;if(this.isHorizontal())d=Math.max(...this.lineWidths),h=this.top+l,c=Os(t.align,c,this.right-d);else{const e=this.columnSizes.reduce((t,e)=>Math.max(t,e.height),0);h=l+Os(t.align,this.top,this.bottom-e-t.labels.padding-this._computeTitleHeight())}const u=Os(o,c,c+d);a.textAlign=n.textAlign(Es(o)),a.textBaseline="middle",a.strokeStyle=e.color,a.fillStyle=e.color,a.font=i.string,hn(a,e.text,u,h,i)}_computeTitleHeight(){const t=this.options.title,e=xn(t.font),i=vn(t.padding);return t.display?e.lineHeight+i.height:0}_getLegendItemAt(t,e){let i,s,n;if(ks(t,this.left,this.right)&&ks(e,this.top,this.bottom))for(n=this.legendHitBoxes,i=0;i<n.length;++i)if(s=n[i],ks(t,s.left,s.left+s.width)&&ks(e,s.top,s.top+s.height))return this.legendItems[i];return null}handleEvent(t){const e=this.options;if(!function(t,e){if(("mousemove"===t||"mouseout"===t)&&(e.onHover||e.onLeave))return!0;if(e.onClick&&("click"===t||"mouseup"===t))return!0;return!1}(t.type,e))return;const i=this._getLegendItemAt(t.x,t.y);if("mousemove"===t.type||"mouseout"===t.type){const s=this._hoveredItem,n=((t,e)=>null!==t&&null!==e&&t.datasetIndex===e.datasetIndex&&t.index===e.index)(s,i);s&&!n&&Ui(e.onLeave,[t,s,this],this),this._hoveredItem=i,i&&!n&&Ui(e.onHover,[t,i,this],this)}else i&&Ui(e.onClick,[t,i,this],this)}}function rr(t,e){return e*(t.text?t.text.length:0)}var lr={id:"legend",_element:or,start(t,e,i){const s=t.legend=new or({ctx:t.ctx,options:i,chart:t});Ua.configure(t,s,i),Ua.addBox(t,s)},stop(t){Ua.removeBox(t,t.legend),delete t.legend},beforeUpdate(t,e,i){const s=t.legend;Ua.configure(t,s,i),s.options=i},afterUpdate(t){const e=t.legend;e.buildLabels(),e.adjustHitBoxes()},afterEvent(t,e){e.replay||t.legend.handleEvent(e.event)},defaults:{display:!0,position:"top",align:"center",fullSize:!0,reverse:!1,weight:1e3,onClick(t,e,i){const s=e.datasetIndex,n=i.chart;n.isDatasetVisible(s)?(n.hide(s),e.hidden=!0):(n.show(s),e.hidden=!1)},onHover:null,onLeave:null,labels:{color:t=>t.chart.options.color,boxWidth:40,padding:10,generateLabels(t){const e=t.data.datasets,{labels:{usePointStyle:i,pointStyle:s,textAlign:n,color:a,useBorderRadius:o,borderRadius:r}}=t.legend.options;return t._getSortedDatasetMetas().map(t=>{const l=t.controller.getStyle(i?0:void 0),h=vn(l.borderWidth);return{text:e[t.index].label,fillStyle:l.backgroundColor,fontColor:a,hidden:!t.visible,lineCap:l.borderCapStyle,lineDash:l.borderDash,lineDashOffset:l.borderDashOffset,lineJoin:l.borderJoinStyle,lineWidth:(h.width+h.height)/4,strokeStyle:l.borderColor,pointStyle:s||l.pointStyle,rotation:l.rotation,textAlign:n||l.textAlign,borderRadius:o&&(r||l.borderRadius),datasetIndex:t.index}},this)}},title:{color:t=>t.chart.options.color,display:!1,position:"center",text:""}},descriptors:{_scriptable:t=>!t.startsWith("on"),labels:{_scriptable:t=>!["generateLabels","filter","sort"].includes(t)}}};const hr={average(t){if(!t.length)return!1;let e,i,s=new Set,n=0,a=0;for(e=0,i=t.length;e<i;++e){const i=t[e].element;if(i&&i.hasValue()){const t=i.tooltipPosition();s.add(t.x),n+=t.y,++a}}if(0===a||0===s.size)return!1;const o=[...s].reduce((t,e)=>t+e)/s.size;return{x:o,y:n/a}},nearest(t,e){if(!t.length)return!1;let i,s,n,a=e.x,o=e.y,r=Number.POSITIVE_INFINITY;for(i=0,s=t.length;i<s;++i){const s=t[i].element;if(s&&s.hasValue()){const t=ys(e,s.getCenterPoint());t<r&&(r=t,n=s)}}if(n){const t=n.tooltipPosition();a=t.x,o=t.y}return{x:a,y:o}}};function cr(t,e){return e&&(Ni(e)?Array.prototype.push.apply(t,e):t.push(e)),t}function dr(t){return("string"==typeof t||t instanceof String)&&t.indexOf("\n")>-1?t.split("\n"):t}function ur(t,e){const{element:i,datasetIndex:s,index:n}=e,a=t.getDatasetMeta(s).controller,{label:o,value:r}=a.getLabelAndValue(n);return{chart:t,label:o,parsed:a.getParsed(n),raw:t.data.datasets[s].data[n],formattedValue:r,dataset:a.getDataset(),dataIndex:n,datasetIndex:s,element:i}}function fr(t,e){const i=t.chart.ctx,{body:s,footer:n,title:a}=t,{boxWidth:o,boxHeight:r}=e,l=xn(e.bodyFont),h=xn(e.titleFont),c=xn(e.footerFont),d=a.length,u=n.length,f=s.length,p=vn(e.padding);let g=p.height,m=0,b=s.reduce((t,e)=>t+e.before.length+e.lines.length+e.after.length,0);if(b+=t.beforeBody.length+t.afterBody.length,d&&(g+=d*h.lineHeight+(d-1)*e.titleSpacing+e.titleMarginBottom),b){g+=f*(e.displayColors?Math.max(r,l.lineHeight):l.lineHeight)+(b-f)*l.lineHeight+(b-1)*e.bodySpacing}u&&(g+=e.footerMarginTop+u*c.lineHeight+(u-1)*e.footerSpacing);let v=0;const x=function(t){m=Math.max(m,i.measureText(t).width+v)};return i.save(),i.font=h.string,Yi(t.title,x),i.font=l.string,Yi(t.beforeBody.concat(t.afterBody),x),v=e.displayColors?o+2+e.boxPadding:0,Yi(s,t=>{Yi(t.before,x),Yi(t.lines,x),Yi(t.after,x)}),v=0,i.font=c.string,Yi(t.footer,x),i.restore(),m+=p.width,{width:m,height:g}}function pr(t,e,i,s){const{x:n,width:a}=i,{width:o,chartArea:{left:r,right:l}}=t;let h="center";return"center"===s?h=n<=(r+l)/2?"left":"right":n<=a/2?h="left":n>=o-a/2&&(h="right"),function(t,e,i,s){const{x:n,width:a}=s,o=i.caretSize+i.caretPadding;return"left"===t&&n+a+o>e.width||"right"===t&&n-a-o<0||void 0}(h,t,e,i)&&(h="center"),h}function gr(t,e,i){const s=i.yAlign||e.yAlign||function(t,e){const{y:i,height:s}=e;return i<s/2?"top":i>t.height-s/2?"bottom":"center"}(t,i);return{xAlign:i.xAlign||e.xAlign||pr(t,e,i,s),yAlign:s}}function mr(t,e,i,s){const{caretSize:n,caretPadding:a,cornerRadius:o}=t,{xAlign:r,yAlign:l}=i,h=n+a,{topLeft:c,topRight:d,bottomLeft:u,bottomRight:f}=bn(o);let p=function(t,e){let{x:i,width:s}=t;return"right"===e?i-=s:"center"===e&&(i-=s/2),i}(e,r);const g=function(t,e,i){let{y:s,height:n}=t;return"top"===e?s+=i:s-="bottom"===e?n+i:n/2,s}(e,l,h);return"center"===l?"left"===r?p+=h:"right"===r&&(p-=h):"left"===r?p-=Math.max(c,u)+n:"right"===r&&(p+=Math.max(d,f)+n),{x:ws(p,0,s.width-e.width),y:ws(g,0,s.height-e.height)}}function br(t,e,i){const s=vn(i.padding);return"center"===e?t.x+t.width/2:"right"===e?t.x+t.width-s.right:t.x+s.left}function vr(t){return cr([],dr(t))}function xr(t,e){const i=e&&e.dataset&&e.dataset.tooltip&&e.dataset.tooltip.callbacks;return i?t.override(i):t}const yr={beforeTitle:Ri,title(t){if(t.length>0){const e=t[0],i=e.chart.data.labels,s=i?i.length:0;if(this&&this.options&&"dataset"===this.options.mode)return e.dataset.label||"";if(e.label)return e.label;if(s>0&&e.dataIndex<s)return i[e.dataIndex]}return""},afterTitle:Ri,beforeBody:Ri,beforeLabel:Ri,label(t){if(this&&this.options&&"dataset"===this.options.mode)return t.label+": "+t.formattedValue||t.formattedValue;let e=t.dataset.label||"";e&&(e+=": ");const i=t.formattedValue;return Hi(i)||(e+=i),e},labelColor(t){const e=t.chart.getDatasetMeta(t.datasetIndex).controller.getStyle(t.dataIndex);return{borderColor:e.borderColor,backgroundColor:e.backgroundColor,borderWidth:e.borderWidth,borderDash:e.borderDash,borderDashOffset:e.borderDashOffset,borderRadius:0}},labelTextColor(){return this.options.bodyColor},labelPointStyle(t){const e=t.chart.getDatasetMeta(t.datasetIndex).controller.getStyle(t.dataIndex);return{pointStyle:e.pointStyle,rotation:e.rotation}},afterLabel:Ri,afterBody:Ri,beforeFooter:Ri,footer:Ri,afterFooter:Ri};function _r(t,e,i,s){const n=t[e].call(i,s);return void 0===n?yr[e].call(i,s):n}class wr extends ho{static positioners=hr;constructor(t){super(),this.opacity=0,this._active=[],this._eventPosition=void 0,this._size=void 0,this._cachedAnimations=void 0,this._tooltipItems=[],this.$animations=void 0,this.$context=void 0,this.chart=t.chart,this.options=t.options,this.dataPoints=void 0,this.title=void 0,this.beforeBody=void 0,this.body=void 0,this.afterBody=void 0,this.footer=void 0,this.xAlign=void 0,this.yAlign=void 0,this.x=void 0,this.y=void 0,this.height=void 0,this.width=void 0,this.caretX=void 0,this.caretY=void 0,this.labelColors=void 0,this.labelPointStyles=void 0,this.labelTextColors=void 0}initialize(t){this.options=t,this._cachedAnimations=void 0,this.$context=void 0}_resolveAnimations(){const t=this._cachedAnimations;if(t)return t;const e=this.chart,i=this.options.setContext(this.getContext()),s=i.enabled&&e.options.animation&&i.animations,n=new na(this.chart,s);return s._cacheable&&(this._cachedAnimations=Object.freeze(n)),n}getContext(){return this.$context||(this.$context=(t=this.chart.getContext(),e=this,i=this._tooltipItems,wn(t,{tooltip:e,tooltipItems:i,type:"tooltip"})));var t,e,i}getTitle(t,e){const{callbacks:i}=e,s=_r(i,"beforeTitle",this,t),n=_r(i,"title",this,t),a=_r(i,"afterTitle",this,t);let o=[];return o=cr(o,dr(s)),o=cr(o,dr(n)),o=cr(o,dr(a)),o}getBeforeBody(t,e){return vr(_r(e.callbacks,"beforeBody",this,t))}getBody(t,e){const{callbacks:i}=e,s=[];return Yi(t,t=>{const e={before:[],lines:[],after:[]},n=xr(i,t);cr(e.before,dr(_r(n,"beforeLabel",this,t))),cr(e.lines,_r(n,"label",this,t)),cr(e.after,dr(_r(n,"afterLabel",this,t))),s.push(e)}),s}getAfterBody(t,e){return vr(_r(e.callbacks,"afterBody",this,t))}getFooter(t,e){const{callbacks:i}=e,s=_r(i,"beforeFooter",this,t),n=_r(i,"footer",this,t),a=_r(i,"afterFooter",this,t);let o=[];return o=cr(o,dr(s)),o=cr(o,dr(n)),o=cr(o,dr(a)),o}_createItems(t){const e=this._active,i=this.chart.data,s=[],n=[],a=[];let o,r,l=[];for(o=0,r=e.length;o<r;++o)l.push(ur(this.chart,e[o]));return t.filter&&(l=l.filter((e,s,n)=>t.filter(e,s,n,i))),t.itemSort&&(l=l.sort((e,s)=>t.itemSort(e,s,i))),Yi(l,e=>{const i=xr(t.callbacks,e);s.push(_r(i,"labelColor",this,e)),n.push(_r(i,"labelPointStyle",this,e)),a.push(_r(i,"labelTextColor",this,e))}),this.labelColors=s,this.labelPointStyles=n,this.labelTextColors=a,this.dataPoints=l,l}update(t,e){const i=this.options.setContext(this.getContext()),s=this._active;let n,a=[];if(s.length){const t=hr[i.position].call(this,s,this._eventPosition);a=this._createItems(i),this.title=this.getTitle(a,i),this.beforeBody=this.getBeforeBody(a,i),this.body=this.getBody(a,i),this.afterBody=this.getAfterBody(a,i),this.footer=this.getFooter(a,i);const e=this._size=fr(this,i),o=Object.assign({},t,e),r=gr(this.chart,i,o),l=mr(i,o,r,this.chart);this.xAlign=r.xAlign,this.yAlign=r.yAlign,n={opacity:1,x:l.x,y:l.y,width:e.width,height:e.height,caretX:t.x,caretY:t.y}}else 0!==this.opacity&&(n={opacity:0});this._tooltipItems=a,this.$context=void 0,n&&this._resolveAnimations().update(this,n),t&&i.external&&i.external.call(this,{chart:this.chart,tooltip:this,replay:e})}drawCaret(t,e,i,s){const n=this.getCaretPosition(t,i,s);e.lineTo(n.x1,n.y1),e.lineTo(n.x2,n.y2),e.lineTo(n.x3,n.y3)}getCaretPosition(t,e,i){const{xAlign:s,yAlign:n}=this,{caretSize:a,cornerRadius:o}=i,{topLeft:r,topRight:l,bottomLeft:h,bottomRight:c}=bn(o),{x:d,y:u}=t,{width:f,height:p}=e;let g,m,b,v,x,y;return"center"===n?(x=u+p/2,"left"===s?(g=d,m=g-a,v=x+a,y=x-a):(g=d+f,m=g+a,v=x-a,y=x+a),b=g):(m="left"===s?d+Math.max(r,h)+a:"right"===s?d+f-Math.max(l,c)-a:this.caretX,"top"===n?(v=u,x=v-a,g=m-a,b=m+a):(v=u+p,x=v+a,g=m+a,b=m-a),y=v),{x1:g,x2:m,x3:b,y1:v,y2:x,y3:y}}drawTitle(t,e,i){const s=this.title,n=s.length;let a,o,r;if(n){const l=Xn(i.rtl,this.x,this.width);for(t.x=br(this,i.titleAlign,i),e.textAlign=l.textAlign(i.titleAlign),e.textBaseline="middle",a=xn(i.titleFont),o=i.titleSpacing,e.fillStyle=i.titleColor,e.font=a.string,r=0;r<n;++r)e.fillText(s[r],l.x(t.x),t.y+a.lineHeight/2),t.y+=a.lineHeight+o,r+1===n&&(t.y+=i.titleMarginBottom-o)}}_drawColorBox(t,e,i,s,n){const a=this.labelColors[i],o=this.labelPointStyles[i],{boxHeight:r,boxWidth:l}=n,h=xn(n.bodyFont),c=br(this,"left",n),d=s.x(c),u=r<h.lineHeight?(h.lineHeight-r)/2:0,f=e.y+u;if(n.usePointStyle){const e={radius:Math.min(l,r)/2,pointStyle:o.pointStyle,rotation:o.rotation,borderWidth:1},i=s.leftForLtr(d,l)+l/2,h=f+r/2;t.strokeStyle=n.multiKeyBackground,t.fillStyle=n.multiKeyBackground,en(t,e,i,h),t.strokeStyle=a.borderColor,t.fillStyle=a.backgroundColor,en(t,e,i,h)}else{t.lineWidth=Bi(a.borderWidth)?Math.max(...Object.values(a.borderWidth)):a.borderWidth||1,t.strokeStyle=a.borderColor,t.setLineDash(a.borderDash||[]),t.lineDashOffset=a.borderDashOffset||0;const e=s.leftForLtr(d,l),i=s.leftForLtr(s.xPlus(d,1),l-2),o=bn(a.borderRadius);Object.values(o).some(t=>0!==t)?(t.beginPath(),t.fillStyle=n.multiKeyBackground,cn(t,{x:e,y:f,w:l,h:r,radius:o}),t.fill(),t.stroke(),t.fillStyle=a.backgroundColor,t.beginPath(),cn(t,{x:i,y:f+1,w:l-2,h:r-2,radius:o}),t.fill()):(t.fillStyle=n.multiKeyBackground,t.fillRect(e,f,l,r),t.strokeRect(e,f,l,r),t.fillStyle=a.backgroundColor,t.fillRect(i,f+1,l-2,r-2))}t.fillStyle=this.labelTextColors[i]}drawBody(t,e,i){const{body:s}=this,{bodySpacing:n,bodyAlign:a,displayColors:o,boxHeight:r,boxWidth:l,boxPadding:h}=i,c=xn(i.bodyFont);let d=c.lineHeight,u=0;const f=Xn(i.rtl,this.x,this.width),p=function(i){e.fillText(i,f.x(t.x+u),t.y+d/2),t.y+=d+n},g=f.textAlign(a);let m,b,v,x,y,_,w;for(e.textAlign=a,e.textBaseline="middle",e.font=c.string,t.x=br(this,g,i),e.fillStyle=i.bodyColor,Yi(this.beforeBody,p),u=o&&"right"!==g?"center"===a?l/2+h:l+2+h:0,x=0,_=s.length;x<_;++x){for(m=s[x],b=this.labelTextColors[x],e.fillStyle=b,Yi(m.before,p),v=m.lines,o&&v.length&&(this._drawColorBox(e,t,x,f,i),d=Math.max(c.lineHeight,r)),y=0,w=v.length;y<w;++y)p(v[y]),d=c.lineHeight;Yi(m.after,p)}u=0,d=c.lineHeight,Yi(this.afterBody,p),t.y-=n}drawFooter(t,e,i){const s=this.footer,n=s.length;let a,o;if(n){const r=Xn(i.rtl,this.x,this.width);for(t.x=br(this,i.footerAlign,i),t.y+=i.footerMarginTop,e.textAlign=r.textAlign(i.footerAlign),e.textBaseline="middle",a=xn(i.footerFont),e.fillStyle=i.footerColor,e.font=a.string,o=0;o<n;++o)e.fillText(s[o],r.x(t.x),t.y+a.lineHeight/2),t.y+=a.lineHeight+i.footerSpacing}}drawBackground(t,e,i,s){const{xAlign:n,yAlign:a}=this,{x:o,y:r}=t,{width:l,height:h}=i,{topLeft:c,topRight:d,bottomLeft:u,bottomRight:f}=bn(s.cornerRadius);e.fillStyle=s.backgroundColor,e.strokeStyle=s.borderColor,e.lineWidth=s.borderWidth,e.beginPath(),e.moveTo(o+c,r),"top"===a&&this.drawCaret(t,e,i,s),e.lineTo(o+l-d,r),e.quadraticCurveTo(o+l,r,o+l,r+d),"center"===a&&"right"===n&&this.drawCaret(t,e,i,s),e.lineTo(o+l,r+h-f),e.quadraticCurveTo(o+l,r+h,o+l-f,r+h),"bottom"===a&&this.drawCaret(t,e,i,s),e.lineTo(o+u,r+h),e.quadraticCurveTo(o,r+h,o,r+h-u),"center"===a&&"left"===n&&this.drawCaret(t,e,i,s),e.lineTo(o,r+c),e.quadraticCurveTo(o,r,o+c,r),e.closePath(),e.fill(),s.borderWidth>0&&e.stroke()}_updateAnimationTarget(t){const e=this.chart,i=this.$animations,s=i&&i.x,n=i&&i.y;if(s||n){const i=hr[t.position].call(this,this._active,this._eventPosition);if(!i)return;const a=this._size=fr(this,t),o=Object.assign({},i,this._size),r=gr(e,t,o),l=mr(t,o,r,e);s._to===l.x&&n._to===l.y||(this.xAlign=r.xAlign,this.yAlign=r.yAlign,this.width=a.width,this.height=a.height,this.caretX=i.x,this.caretY=i.y,this._resolveAnimations().update(this,l))}}_willRender(){return!!this.opacity}draw(t){const e=this.options.setContext(this.getContext());let i=this.opacity;if(!i)return;this._updateAnimationTarget(e);const s={width:this.width,height:this.height},n={x:this.x,y:this.y};i=Math.abs(i)<.001?0:i;const a=vn(e.padding),o=this.title.length||this.beforeBody.length||this.body.length||this.afterBody.length||this.footer.length;e.enabled&&o&&(t.save(),t.globalAlpha=i,this.drawBackground(n,t,s,e),Kn(t,e.textDirection),n.y+=a.top,this.drawTitle(n,t,e),this.drawBody(n,t,e),this.drawFooter(n,t,e),Gn(t,e.textDirection),t.restore())}getActiveElements(){return this._active||[]}setActiveElements(t,e){const i=this._active,s=t.map(({datasetIndex:t,index:e})=>{const i=this.chart.getDatasetMeta(t);if(!i)throw new Error("Cannot find a dataset at index "+t);return{datasetIndex:t,element:i.data[e],index:e}}),n=!qi(i,s),a=this._positionChanged(s,e);(n||a)&&(this._active=s,this._eventPosition=e,this._ignoreReplayEvents=!0,this.update(!0))}handleEvent(t,e,i=!0){if(e&&this._ignoreReplayEvents)return!1;this._ignoreReplayEvents=!1;const s=this.options,n=this._active||[],a=this._getActiveElements(t,n,e,i),o=this._positionChanged(a,t),r=e||!qi(a,n)||o;return r&&(this._active=a,(s.enabled||s.external)&&(this._eventPosition={x:t.x,y:t.y},this.update(!0,e))),r}_getActiveElements(t,e,i,s){const n=this.options;if("mouseout"===t.type)return[];if(!s)return e.filter(t=>this.chart.data.datasets[t.datasetIndex]&&void 0!==this.chart.getDatasetMeta(t.datasetIndex).controller.getParsed(t.index));const a=this.chart.getElementsAtEventForMode(t,n.mode,n,i);return n.reverse&&a.reverse(),a}_positionChanged(t,e){const{caretX:i,caretY:s,options:n}=this,a=hr[n.position].call(this,t,e);return!1!==a&&(i!==a.x||s!==a.y)}}var kr={id:"tooltip",_element:wr,positioners:hr,afterInit(t,e,i){i&&(t.tooltip=new wr({chart:t,options:i}))},beforeUpdate(t,e,i){t.tooltip&&t.tooltip.initialize(i)},reset(t,e,i){t.tooltip&&t.tooltip.initialize(i)},afterDraw(t){const e=t.tooltip;if(e&&e._willRender()){const i={tooltip:e};if(!1===t.notifyPlugins("beforeTooltipDraw",{...i,cancelable:!0}))return;e.draw(t.ctx),t.notifyPlugins("afterTooltipDraw",i)}},afterEvent(t,e){if(t.tooltip){const i=e.replay;t.tooltip.handleEvent(e.event,i,e.inChartArea)&&(e.changed=!0)}},defaults:{enabled:!0,external:null,position:"average",backgroundColor:"rgba(0,0,0,0.8)",titleColor:"#fff",titleFont:{weight:"bold"},titleSpacing:2,titleMarginBottom:6,titleAlign:"left",bodyColor:"#fff",bodySpacing:2,bodyFont:{},bodyAlign:"left",footerColor:"#fff",footerSpacing:2,footerMarginTop:6,footerFont:{weight:"bold"},footerAlign:"left",padding:6,caretPadding:2,caretSize:5,cornerRadius:6,boxHeight:(t,e)=>e.bodyFont.size,boxWidth:(t,e)=>e.bodyFont.size,multiKeyBackground:"#fff",displayColors:!0,boxPadding:0,borderColor:"rgba(0,0,0,0)",borderWidth:0,animation:{duration:400,easing:"easeOutQuart"},animations:{numbers:{type:"number",properties:["x","y","width","height","caretX","caretY"]},opacity:{easing:"linear",duration:200}},callbacks:yr},defaultRoutes:{bodyFont:"font",footerFont:"font",titleFont:"font"},descriptors:{_scriptable:t=>"filter"!==t&&"itemSort"!==t&&"external"!==t,_indexable:!1,callbacks:{_scriptable:!1,_indexable:!1},animation:{_fallback:!1},animations:{_fallback:"animation"}},additionalOptionScopes:["interaction"]};function Mr(t,e,i,s){const n=t.indexOf(e);if(-1===n)return((t,e,i,s)=>("string"==typeof e?(i=t.push(e)-1,s.unshift({index:i,label:e})):isNaN(e)&&(i=null),i))(t,e,i,s);return n!==t.lastIndexOf(e)?i:n}function $r(t){const e=this.getLabels();return t>=0&&t<e.length?e[t]:t}function Sr(t,e){const i=[],{bounds:s,step:n,min:a,max:o,precision:r,count:l,maxTicks:h,maxDigits:c,includeBounds:d}=t,u=n||1,f=h-1,{min:p,max:g}=e,m=!Hi(a),b=!Hi(o),v=!Hi(l),x=(g-p)/(c+1);let y,_,w,k,M=ms((g-p)/f/u)*u;if(M<1e-14&&!m&&!b)return[{value:p},{value:g}];k=Math.ceil(g/M)-Math.floor(p/M),k>f&&(M=ms(k*M/f/u)*u),Hi(r)||(y=Math.pow(10,r),M=Math.ceil(M*y)/y),"ticks"===s?(_=Math.floor(p/M)*M,w=Math.ceil(g/M)*M):(_=p,w=g),m&&b&&n&&function(t,e){const i=Math.round(t);return i-e<=t&&i+e>=t}((o-a)/n,M/1e3)?(k=Math.round(Math.min((o-a)/M,h)),M=(o-a)/k,_=a,w=o):v?(_=m?a:_,w=b?o:w,k=l-1,M=(w-_)/k):(k=(w-_)/M,k=gs(k,Math.round(k),M/1e3)?Math.round(k):Math.ceil(k));const $=Math.max(xs(M),xs(_));y=Math.pow(10,Hi(r)?$:r),_=Math.round(_*y)/y,w=Math.round(w*y)/y;let S=0;for(m&&(d&&_!==a?(i.push({value:a}),_<a&&S++,gs(Math.round((_+S*M)*y)/y,a,Cr(a,x,t))&&S++):_<a&&S++);S<k;++S){const t=Math.round((_+S*M)*y)/y;if(b&&t>o)break;i.push({value:t})}return b&&d&&w!==o?i.length&&gs(i[i.length-1].value,o,Cr(o,x,t))?i[i.length-1].value=o:i.push({value:o}):b&&w!==o||i.push({value:w}),i}function Cr(t,e,{horizontal:i,minRotation:s}){const n=vs(s),a=(i?Math.sin(n):Math.cos(n))||.001,o=.75*e*(""+t).length;return Math.min(e/a,o)}class Pr extends yo{constructor(t){super(t),this.start=void 0,this.end=void 0,this._startValue=void 0,this._endValue=void 0,this._valueRange=0}parse(t,e){return Hi(t)||("number"==typeof t||t instanceof Number)&&!isFinite(+t)?null:+t}handleTickRangeOptions(){const{beginAtZero:t}=this.options,{minDefined:e,maxDefined:i}=this.getUserBounds();let{min:s,max:n}=this;const a=t=>s=e?s:t,o=t=>n=i?n:t;if(t){const t=ps(s),e=ps(n);t<0&&e<0?o(0):t>0&&e>0&&a(0)}if(s===n){let e=0===n?1:Math.abs(.05*n);o(n+e),t||a(s-e)}this.min=s,this.max=n}getTickLimit(){const t=this.options.ticks;let e,{maxTicksLimit:i,stepSize:s}=t;return s?(e=Math.ceil(this.max/s)-Math.floor(this.min/s)+1,e>1e3&&(console.warn(`scales.${this.id}.ticks.stepSize: ${s} would result generating up to ${e} ticks. Limiting to 1000.`),e=1e3)):(e=this.computeTickLimit(),i=i||11),i&&(e=Math.min(i,e)),e}computeTickLimit(){return Number.POSITIVE_INFINITY}buildTicks(){const t=this.options,e=t.ticks;let i=this.getTickLimit();i=Math.max(2,i);const s=Sr({maxTicks:i,bounds:t.bounds,min:t.min,max:t.max,precision:e.precision,step:e.stepSize,count:e.count,maxDigits:this._maxDigits(),horizontal:this.isHorizontal(),minRotation:e.minRotation||0,includeBounds:!1!==e.includeBounds},this._range||this);return"ticks"===t.bounds&&function(t,e,i){let s,n,a;for(s=0,n=t.length;s<n;s++)a=t[s][i],isNaN(a)||(e.min=Math.min(e.min,a),e.max=Math.max(e.max,a))}(s,this,"value"),t.reverse?(s.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),s}configure(){const t=this.ticks;let e=this.min,i=this.max;if(super.configure(),this.options.offset&&t.length){const s=(i-e)/Math.max(t.length-1,1)/2;e-=s,i+=s}this._startValue=e,this._endValue=i,this._valueRange=i-e}getLabelForValue(t){return Vs(t,this.chart.options.locale,this.options.ticks.format)}}class Ar extends Pr{static id="linear";static defaults={ticks:{callback:Us.formatters.numeric}};determineDataLimits(){const{min:t,max:e}=this.getMinMax(!0);this.min=Wi(t)?t:0,this.max=Wi(e)?e:1,this.handleTickRangeOptions()}computeTickLimit(){const t=this.isHorizontal(),e=t?this.width:this.height,i=vs(this.options.ticks.minRotation),s=(t?Math.sin(i):Math.cos(i))||.001,n=this._resolveTickFontOptions(0);return Math.ceil(e/Math.min(40,n.lineHeight/s))}getPixelForValue(t){return null===t?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getValueForPixel(t){return this._startValue+this.getDecimalForPixel(t)*this._valueRange}}const Tr=o`.chart-container {
  position: relative;
  width: 100%;
  height: 200px;
}
`;Qo.register(class extends ma{static id="bar";static defaults={datasetElementType:!1,dataElementType:"bar",categoryPercentage:.8,barPercentage:.9,grouped:!0,animations:{numbers:{type:"number",properties:["x","y","base","width","height"]}}};static overrides={scales:{_index_:{type:"category",offset:!0,grid:{offset:!0}},_value_:{type:"linear",beginAtZero:!0}}};parsePrimitiveData(t,e,i,s){return xa(t,e,i,s)}parseArrayData(t,e,i,s){return xa(t,e,i,s)}parseObjectData(t,e,i,s){const{iScale:n,vScale:a}=t,{xAxisKey:o="x",yAxisKey:r="y"}=this._parsing,l="x"===n.axis?o:r,h="x"===a.axis?o:r,c=[];let d,u,f,p;for(d=i,u=i+s;d<u;++d)p=e[d],f={},f[n.axis]=n.parse(es(p,l),d),c.push(va(es(p,h),f,a,d));return c}updateRangeFromParsed(t,e,i,s){super.updateRangeFromParsed(t,e,i,s);const n=i._custom;n&&e===this._cachedMeta.vScale&&(t.min=Math.min(t.min,n.min),t.max=Math.max(t.max,n.max))}getMaxOverflow(){return 0}getLabelAndValue(t){const e=this._cachedMeta,{iScale:i,vScale:s}=e,n=this.getParsed(t),a=n._custom,o=ya(a)?"["+a.start+", "+a.end+"]":""+s.getLabelForValue(n[s.axis]);return{label:""+i.getLabelForValue(n[i.axis]),value:o}}initialize(){this.enableOptionSharing=!0,super.initialize();this._cachedMeta.stack=this.getDataset().stack}update(t){const e=this._cachedMeta;this.updateElements(e.data,0,e.data.length,t)}updateElements(t,e,i,s){const n="reset"===s,{index:a,_cachedMeta:{vScale:o}}=this,r=o.getBasePixel(),l=o.isHorizontal(),h=this._getRuler(),{sharedOptions:c,includeOptions:d}=this._getSharedOptions(e,s);for(let u=e;u<e+i;u++){const e=this.getParsed(u),i=n||Hi(e[o.axis])?{base:r,head:r}:this._calculateBarValuePixels(u),f=this._calculateBarIndexPixels(u,h),p=(e._stacks||{})[o.axis],g={horizontal:l,base:i.base,enableBorderRadius:!p||ya(e._custom)||a===p._top||a===p._bottom,x:l?i.head:f.center,y:l?f.center:i.head,height:l?f.size:Math.abs(i.size),width:l?Math.abs(i.size):f.size};d&&(g.options=c||this.resolveDataElementOptions(u,t[u].active?"active":s));const m=g.options||t[u].options;_a(g,m,p,a),Ma(g,m,h.ratio),this.updateElement(t[u],u,g,s)}}_getStacks(t,e){const{iScale:i}=this._cachedMeta,s=i.getMatchingVisibleMetas(this._type).filter(t=>t.controller.options.grouped),n=i.options.stacked,a=[],o=this._cachedMeta.controller.getParsed(e),r=o&&o[i.axis],l=t=>{const e=t._parsed.find(t=>t[i.axis]===r),s=e&&e[t.vScale.axis];if(Hi(s)||isNaN(s))return!0};for(const i of s)if((void 0===e||!l(i))&&((!1===n||-1===a.indexOf(i.stack)||void 0===n&&void 0===i.stack)&&a.push(i.stack),i.index===t))break;return a.length||a.push(void 0),a}_getStackCount(t){return this._getStacks(void 0,t).length}_getAxisCount(){return this._getAxis().length}getFirstScaleIdForIndexAxis(){const t=this.chart.scales,e=this.chart.options.indexAxis;return Object.keys(t).filter(i=>t[i].axis===e).shift()}_getAxis(){const t={},e=this.getFirstScaleIdForIndexAxis();for(const i of this.chart.data.datasets)t[Vi("x"===this.chart.options.indexAxis?i.xAxisID:i.yAxisID,e)]=!0;return Object.keys(t)}_getStackIndex(t,e,i){const s=this._getStacks(t,i),n=void 0!==e?s.indexOf(e):-1;return-1===n?s.length-1:n}_getRuler(){const t=this.options,e=this._cachedMeta,i=e.iScale,s=[];let n,a;for(n=0,a=e.data.length;n<a;++n)s.push(i.getPixelForValue(this.getParsed(n)[i.axis],n));const o=t.barThickness;return{min:o||ba(e),pixels:s,start:i._startPixel,end:i._endPixel,stackCount:this._getStackCount(),scale:i,grouped:t.grouped,ratio:o?1:t.categoryPercentage*t.barPercentage}}_calculateBarValuePixels(t){const{_cachedMeta:{vScale:e,_stacked:i,index:s},options:{base:n,minBarLength:a}}=this,o=n||0,r=this.getParsed(t),l=r._custom,h=ya(l);let c,d,u=r[e.axis],f=0,p=i?this.applyStack(e,r,i):u;p!==u&&(f=p-u,p=u),h&&(u=l.barStart,p=l.barEnd-l.barStart,0!==u&&ps(u)!==ps(l.barEnd)&&(f=0),f+=u);const g=Hi(n)||h?f:n;let m=e.getPixelForValue(g);if(c=this.chart.getDataVisibility(t)?e.getPixelForValue(f+p):m,d=c-m,Math.abs(d)<a){d=function(t,e,i){return 0!==t?ps(t):(e.isHorizontal()?1:-1)*(e.min>=i?1:-1)}(d,e,o)*a,u===o&&(m-=d/2);const t=e.getPixelForDecimal(0),n=e.getPixelForDecimal(1),l=Math.min(t,n),f=Math.max(t,n);m=Math.max(Math.min(m,f),l),c=m+d,i&&!h&&(r._stacks[e.axis]._visualValues[s]=e.getValueForPixel(c)-e.getValueForPixel(m))}if(m===e.getPixelForValue(o)){const t=ps(d)*e.getLineWidthForValue(o)/2;m+=t,d-=t}return{size:d,base:m,head:c,center:c+d/2}}_calculateBarIndexPixels(t,e){const i=e.scale,s=this.options,n=s.skipNull,a=Vi(s.maxBarThickness,1/0);let o,r;const l=this._getAxisCount();if(e.grouped){const i=n?this._getStackCount(t):e.stackCount,h="flex"===s.barThickness?function(t,e,i,s){const n=e.pixels,a=n[t];let o=t>0?n[t-1]:null,r=t<n.length-1?n[t+1]:null;const l=i.categoryPercentage;null===o&&(o=a-(null===r?e.end-e.start:r-a)),null===r&&(r=a+a-o);const h=a-(a-Math.min(o,r))/2*l;return{chunk:Math.abs(r-o)/2*l/s,ratio:i.barPercentage,start:h}}(t,e,s,i*l):function(t,e,i,s){const n=i.barThickness;let a,o;return Hi(n)?(a=e.min*i.categoryPercentage,o=i.barPercentage):(a=n*s,o=1),{chunk:a/s,ratio:o,start:e.pixels[t]-a/2}}(t,e,s,i*l),c="x"===this.chart.options.indexAxis?this.getDataset().xAxisID:this.getDataset().yAxisID,d=this._getAxis().indexOf(Vi(c,this.getFirstScaleIdForIndexAxis())),u=this._getStackIndex(this.index,this._cachedMeta.stack,n?t:void 0)+d;o=h.start+h.chunk*u+h.chunk/2,r=Math.min(a,h.chunk*h.ratio)}else o=i.getPixelForValue(this.getParsed(t)[i.axis],t),r=Math.min(a,e.min*e.ratio);return{base:o-r/2,head:o+r/2,center:o,size:r}}draw(){const t=this._cachedMeta,e=t.vScale,i=t.data,s=i.length;let n=0;for(;n<s;++n)null===this.getParsed(n)[e.axis]||i[n].hidden||i[n].draw(this._ctx)}},class extends ho{static id="bar";static defaults={borderSkipped:"start",borderWidth:0,borderRadius:0,inflateAmount:"auto",pointStyle:void 0};static defaultRoutes={backgroundColor:"backgroundColor",borderColor:"borderColor"};constructor(t){super(),this.options=void 0,this.horizontal=void 0,this.base=void 0,this.width=void 0,this.height=void 0,this.inflateAmount=void 0,t&&Object.assign(this,t)}draw(t){const{inflateAmount:e,options:{borderColor:i,backgroundColor:s}}=this,{inner:n,outer:a}=er(this),o=(r=a.radius).topLeft||r.topRight||r.bottomLeft||r.bottomRight?cn:sr;var r;t.save(),a.w===n.w&&a.h===n.h||(t.beginPath(),o(t,nr(a,e,n)),t.clip(),o(t,nr(n,-e,a)),t.fillStyle=i,t.fill("evenodd")),t.beginPath(),o(t,nr(n,e)),t.fillStyle=s,t.fill(),t.restore()}inRange(t,e,i){return ir(this,t,e,i)}inXRange(t,e){return ir(this,t,null,e)}inYRange(t,e){return ir(this,null,t,e)}getCenterPoint(t){const{x:e,y:i,base:s,horizontal:n}=this.getProps(["x","y","base","horizontal"],t);return{x:n?(e+s)/2:e,y:n?i:(i+s)/2}}getRange(t){return"x"===t?this.width/2:this.height/2}},class extends yo{static id="category";static defaults={ticks:{callback:$r}};constructor(t){super(t),this._startValue=void 0,this._valueRange=0,this._addedLabels=[]}init(t){const e=this._addedLabels;if(e.length){const t=this.getLabels();for(const{index:i,label:s}of e)t[i]===s&&t.splice(i,1);this._addedLabels=[]}super.init(t)}parse(t,e){if(Hi(t))return null;const i=this.getLabels();return((t,e)=>null===t?null:ws(Math.round(t),0,e))(e=isFinite(e)&&i[e]===t?e:Mr(i,t,Vi(e,t),this._addedLabels),i.length-1)}determineDataLimits(){const{minDefined:t,maxDefined:e}=this.getUserBounds();let{min:i,max:s}=this.getMinMax(!0);"ticks"===this.options.bounds&&(t||(i=0),e||(s=this.getLabels().length-1)),this.min=i,this.max=s}buildTicks(){const t=this.min,e=this.max,i=this.options.offset,s=[];let n=this.getLabels();n=0===t&&e===n.length-1?n:n.slice(t,e+1),this._valueRange=Math.max(n.length-(i?0:1),1),this._startValue=this.min-(i?.5:0);for(let i=t;i<=e;i++)s.push({value:i});return s}getLabelForValue(t){return $r.call(this,t)}configure(){super.configure(),this.isHorizontal()||(this._reversePixels=!this._reversePixels)}getPixelForValue(t){return"number"!=typeof t&&(t=this.parse(t)),null===t?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getPixelForTick(t){const e=this.ticks;return t<0||t>e.length-1?null:this.getPixelForValue(e[t].value)}getValueForPixel(t){return Math.round(this._startValue+this.getDecimalForPixel(t)*this._valueRange)}getBasePixel(){return this.bottom}},Ar,lr,kr);class Dr extends rt{constructor(){super(...arguments),this.labels=[],this.datasets=[],this.yLabel="",this.y2Label="",this.darkMode=!1,this.decimals=1,this._chart=null}render(){return j`<div class="chart-container" role="img" aria-label="Bar chart">
      <canvas></canvas>
    </div>`}firstUpdated(){this._chart||this._createChart()}updated(t){const e=t.has("labels"),i=t.has("datasets"),s=t.has("darkMode"),n=t.has("y2Label");if(!(e||i||s||n))return;if(!this._chart)return void this._createChart();let a=n&&null!=this._chart;if(i){const e=t.get("datasets");(e?.length??0)!==this.datasets.length&&(a=!0);(e?.some(t=>"y2"===t.yAxisID)??!1)!==this.datasets.some(t=>"y2"===t.yAxisID)&&(a=!0)}if(a)return this._chart?.destroy(),this._chart=null,void this._createChart();this._updateChart()}disconnectedCallback(){super.disconnectedCallback(),this._chart?.destroy(),this._chart=null}_createChart(){const t=this.renderRoot.querySelector("canvas");if(!t)return;const e=this.darkMode?"#e1e1e1":"#212121",i=this.darkMode?"#3c3c3c":"#e0e0e0",s={x:{ticks:{color:e},grid:{display:!1}},y:{beginAtZero:!0,title:{display:!!this.yLabel,text:this.yLabel,color:e},ticks:{color:e},grid:{color:i}}};this.y2Label&&(s.y2={position:"right",beginAtZero:!0,title:{display:!0,text:this.y2Label,color:e},ticks:{color:e},grid:{drawOnChartArea:!1}}),this._chart=new Qo(t,{type:"bar",data:{labels:this.labels,datasets:this.datasets},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:this.datasets.length>1},tooltip:{mode:"index",intersect:!1,backgroundColor:this.darkMode?"#424242":"#fff",titleColor:this.darkMode?"#e1e1e1":"#212121",bodyColor:this.darkMode?"#bdbdbd":"#424242",borderColor:this.darkMode?"#616161":"#e0e0e0",borderWidth:1,cornerRadius:8,padding:10,bodySpacing:6,callbacks:{label:t=>{const e=t.dataset.label??"",i=t.parsed.y??0;return e.includes("£")||e.toLowerCase().includes("cost")?`${e}: £${i.toFixed(2)}`:`${e}: ${i.toFixed(this.decimals)}`}}}},scales:s}})}_updateChart(){if(!this._chart)return void this._createChart();const t=this.darkMode?"#e1e1e1":"#212121",e=this.darkMode?"#3c3c3c":"#e0e0e0";this._chart.data.labels=this.labels,this._chart.data.datasets=this.datasets;const i=this._chart.options.scales??{},s=i.x??{},n=i.y??{},a=n.title;s.ticks&&(s.ticks.color=t),n.ticks&&(n.ticks.color=t),n.grid&&(n.grid.color=e),a&&(a.color=t);const o=i.y2;o?.ticks&&(o.ticks.color=t),o?.title&&(o.title.color=t),this._chart.update("none")}}Dr.styles=[Tr],t([dt({type:Array})],Dr.prototype,"labels",void 0),t([dt({type:Array})],Dr.prototype,"datasets",void 0),t([dt()],Dr.prototype,"yLabel",void 0),t([dt()],Dr.prototype,"y2Label",void 0),t([dt({type:Boolean})],Dr.prototype,"darkMode",void 0),t([dt({type:Number})],Dr.prototype,"decimals",void 0),customElements.get("eon-bar-chart")||customElements.define("eon-bar-chart",Dr);const Er=o`.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.meter-id {
  display: flex;
  align-items: center;
  gap: 11px;
}

.meter-id .tile {
  width: 34px;
  height: 34px;
}

.meter-serial {
  font-size: 11px;
  color: var(--eon-faint);
}

.meter-descriptor {
  font-size: 13px;
}

.chart-card {
  padding: 26px 28px;
}

.chart-title-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 20px;
  gap: 12px;
}

.chart-title {
  font-weight: 700;
  font-size: 16px;
}

.chart-range {
  font-size: 12px;
}

.chart-legend {
  margin-top: 16px;
}

.callout {
  margin-top: 16px;
}

.footnote {
  margin-top: 12px;
  font-size: 11px;
  line-height: 1.4;
}

.reading-strip {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  border-radius: var(--eon-radius-stat);
  padding: 20px 24px;
}

.reading-title {
  font-size: 13px;
  font-weight: 700;
}

.reading-descriptor {
  font-size: 12px;
  margin-top: 2px;
}

.reading-value {
  font-size: 22px;
}

.reading-unit {
  font-size: 13px;
}

/* --- Peak vs off-peak summary --- */
.split-summary {
  padding: 20px 24px;
}

.split-tile {
  border-radius: var(--eon-radius-stat);
  padding: 14px 16px;
  border-left: 4px solid var(--eon-border);
  background: var(--eon-surface-2, rgba(0, 0, 0, 0.02));
}

.split-tile--offpeak {
  border-left-color: var(--eon-green-light);
}

.split-tile--peak {
  border-left-color: var(--eon-elec);
}
`,Or=o`.day-nav {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.nav-btn {
  all: unset;
  cursor: pointer;
  width: 28px;
  height: 28px;
  text-align: center;
  line-height: 28px;
  font-size: 18px;
  border: 1px solid var(--eon-divider);
  border-radius: 8px;
  color: var(--eon-text-secondary);
}

.nav-btn:hover:not([disabled]) {
  background: var(--eon-divider);
}

.nav-btn:focus-visible {
  outline: 2px solid var(--eon-primary);
  outline-offset: -2px;
}

.nav-btn[disabled] {
  opacity: 0.35;
  cursor: default;
}

.day-input {
  font: inherit;
  font-size: 13px;
  padding: 4px 8px;
  border: 1px solid var(--eon-divider);
  border-radius: 8px;
  background: transparent;
  color: inherit;
}
`,zr=t=>qe(t,"yyyy-MM-dd");class Lr extends rt{constructor(){super(...arguments),this.meter=null,this.refreshToken=0,this._date=zr(ie(new Date,-1)),this._slots=[],this._loading=!0,this._error=!1,this._fetchedKey="",this._requestId=0}updated(){if(!this.hass||!this.meter?.serial)return;const t=`${this.meter.serial}|${this._date}|${this.refreshToken}`;t!==this._fetchedKey&&(this._fetchedKey=t,this._fetch(this.meter.serial))}async _fetch(t){this._loading=!0,this._error=!1;const e=++this._requestId;try{const i=await async function(t,e,i){return t.callWS({type:"eon_next/half_hourly_consumption",meter_serial:e,date:i})}(this.hass,t,this._date);if(e!==this._requestId)return;this._slots=i.slots}catch{if(e!==this._requestId)return;this._slots=[],this._error=!0}this._loading=!1}_shift(t){this._date=zr(ie(Ke(this._date),t))}_onDate(t){const e=t.target.value;e&&(this._date=e)}render(){const t=zr(new Date);return j`
      <div class="card chart-card">
        <div class="chart-title-row">
          <div class="chart-title">Half-hourly usage</div>
          <div class="day-nav">
            <button
              type="button"
              class="nav-btn"
              aria-label="Previous day"
              @click=${()=>this._shift(-1)}
            >
              ‹
            </button>
            <input
              class="day-input"
              type="date"
              aria-label="Day"
              .value=${this._date}
              max=${t}
              @change=${this._onDate}
            />
            <button
              type="button"
              class="nav-btn"
              aria-label="Next day"
              ?disabled=${this._date>=t}
              @click=${()=>this._shift(1)}
            >
              ›
            </button>
          </div>
        </div>
        ${this._renderBody()}
      </div>
    `}_renderBody(){if(!this._slots.length){const t=this._loading?"Loading…":this._error?"Could not fetch this day from E.ON.":"E.ON has no half-hourly data for this day (recent days arrive 1–2 days late).";return j`<div class="placeholder">${t}</div>`}const t="gas"===vt(this.meter?.type??null)?"--eon-gas":"--eon-elec",e=getComputedStyle(this).getPropertyValue(t).trim()||"#c4623d",i=this._slots.reduce((t,e)=>t+e.consumption,0),s=this._slots.reduce((t,e)=>e.consumption>t.consumption?e:t);return j`
      <eon-bar-chart
        .labels=${this._slots.map(t=>t.start.slice(11,16))}
        .datasets=${[{label:"kWh",data:this._slots.map(t=>t.consumption),backgroundColor:e,borderRadius:2}]}
        yLabel="kWh per half-hour"
        .decimals=${3}
        ?darkMode=${this.hass?.themes?.darkMode??!1}
      ></eon-bar-chart>
      <div class="footnote faint">
        ${i.toFixed(2)} kWh across ${this._slots.length} half-hours · busiest
        ${s.start.slice(11,16)} (${s.consumption.toFixed(3)} kWh). Fetched from
        E.ON when you open this day; Home Assistant itself keeps hourly totals.
      </div>
    `}}Lr.styles=[Bt,Vt,Er,Or],t([dt({attribute:!1})],Lr.prototype,"hass",void 0),t([dt({attribute:!1})],Lr.prototype,"meter",void 0),t([dt({type:Number})],Lr.prototype,"refreshToken",void 0),t([ut()],Lr.prototype,"_date",void 0),t([ut()],Lr.prototype,"_slots",void 0),t([ut()],Lr.prototype,"_loading",void 0),t([ut()],Lr.prototype,"_error",void 0),customElements.get("eon-halfhour-usage-card")||customElements.define("eon-halfhour-usage-card",Lr);class Ir extends rt{constructor(){super(...arguments),this.meter=null,this.refreshToken=0,this._days=30,this._history=[],this._loading=!0,this._fetchedSerial=null,this._fetchedDays=0,this._fetchedToken=-1,this._requestId=0,this._memoHistory=null,this._memoDays=-1,this._memoRate=void 0,this._memoStanding=void 0,this._memoBars=[],this._memoMonthToDate=0,this._memoSplit=null}get kind(){return vt(this.meter?.type??null)}updated(t){if(!this.hass||!this.meter?.serial)return;const e=this._daysToFetch();(this.meter.serial!==this._fetchedSerial||e!==this._fetchedDays||this.refreshToken!==this._fetchedToken||t.has("meter"))&&this._fetch(e)}_daysToFetch(){const t=(new Date).getDate();return Math.max(this._days,t)}async _fetch(t){this._fetchedSerial=this.meter.serial,this._fetchedDays=t,this._fetchedToken=this.refreshToken,this._loading=!0;const e=++this._requestId;try{const i=await pt(this.hass,this.meter.serial,t);if(e!==this._requestId)return;this._history=i.entries}catch{if(e!==this._requestId)return;this._history=[]}this._loading=!1}_onRange(t){this._days=t.detail.value}_ensureComputed(){const t=this.meter?.unit_rate,e=this.meter?.standing_charge;if(this._memoHistory===this._history&&this._memoDays===this._days&&this._memoRate===t&&this._memoStanding===e)return;this._memoHistory=this._history,this._memoDays=this._days,this._memoRate=t,this._memoStanding=e;const i=this.hass?.language??"en",s=this._history.slice(-this._days);this._memoBars=this._days>=365?function(t,e,i,s="en"){const n=e??0,a=i??0,o=new Map;for(const e of t){const t=new Date(`${e.date}T00:00:00`);if(isNaN(t.getTime()))continue;const i=`${t.getFullYear()}-${t.getMonth()}`,s=o.get(i)??{plainKwh:0,offpeakCost:0,peakCost:0,splitDays:0,days:0,realDays:0,date:new Date(t.getFullYear(),t.getMonth(),1)};s.days+=1,!0!==e.missing&&(s.realDays+=1),!0===e.split_available&&null!=e.peak_cost&&null!=e.offpeak_cost?(s.offpeakCost+=Math.max(0,e.offpeak_cost),s.peakCost+=Math.max(0,e.peak_cost),s.splitDays+=1):s.plainKwh+=Math.max(0,e.consumption),o.set(i,s)}const r=[...o.values()].sort((t,e)=>t.date.getTime()-e.date.getTime()),l=r.map(t=>{const e=t.plainKwh*n,i=t.splitDays>0;return{date:t.date,offpeakCost:t.offpeakCost,peakCost:t.peakCost,plainCost:e,usageCost:t.offpeakCost+t.peakCost+e,standCost:t.days*a,split:i,missing:0===t.realDays}}),h=Math.max(1e-4,...l.map(t=>t.usageCost+t.standCost));return l.map(t=>({usagePct:t.usageCost/h*100,standPct:t.standCost/h*100,usageCost:t.usageCost,standCost:t.standCost,splitAvailable:t.split,offpeakPct:t.split?t.offpeakCost/h*100:void 0,peakPct:t.split?t.peakCost/h*100:void 0,plainPct:t.split?t.plainCost/h*100:void 0,offpeakCost:t.split?t.offpeakCost:void 0,peakCost:t.split?t.peakCost:void 0,plainCost:t.split?t.plainCost:void 0,missing:t.missing,label:t.date.toLocaleDateString(s,{month:"narrow"})}))}(this._history,t,e,i):zt(s,t,e,this._days,i),this._memoSplit=function(t){const e={days:0,offpeakKwh:0,peakKwh:0,offpeakCost:0,peakCost:0};for(const i of t)!0===i.split_available&&null!=i.peak_cost&&null!=i.offpeak_cost&&(e.days+=1,e.offpeakKwh+=Math.max(0,i.offpeak_kwh??0),e.peakKwh+=Math.max(0,i.peak_kwh??0),e.offpeakCost+=Math.max(0,i.offpeak_cost),e.peakCost+=Math.max(0,i.peak_cost));return e.days>0?e:null}(this._history),this._memoMonthToDate=Rt(this._history,t,e,new Date).monthToDate}render(){if(!this.meter)return j`<div class="placeholder">No meter available.</div>`;this._ensureComputed();const t=this.kind,e=xt[t],i=Dt(this.meter.standing_charge,0);return j`
      <div class="page">
        ${this._renderHeader(e)}
        ${this._renderChartCard(t,this._memoBars,e,i)}
        <eon-halfhour-usage-card
          .hass=${this.hass}
          .meter=${this.meter}
          .refreshToken=${this.refreshToken}
        ></eon-halfhour-usage-card>
        ${this._renderSplitSummary()} ${this._renderStats(i)}
        ${this._renderReadingStrip(t)}
      </div>
    `}_renderHeader(t){const e=At(this.hass,this.meter?.serial??null),i="gas"===this.kind?"Import · volume m³ → kWh":e?"Import · time-of-use":"Import · single rate";return j`
      <div class="detail-header">
        <div class="meter-id">
          <span class="tile ${t.tileClass}">
            <ha-icon .icon=${t.icon} style="--mdc-icon-size:18px"></ha-icon>
          </span>
          <div>
            <div class="mono meter-serial">Meter ${this.meter?.serial??"-"}</div>
            <div class="muted meter-descriptor">${i}</div>
          </div>
        </div>
        <eon-range-picker
          .value=${this._days}
          @range-changed=${this._onRange}
        ></eon-range-picker>
      </div>
    `}_renderChartCard(t,e,i,s){return j`
      <div class="card chart-card">
        <div class="chart-title-row">
          <div class="chart-title">Daily cost - usage &amp; standing charge</div>
          <div class="faint chart-range">${this._rangeLabel()}</div>
        </div>
        ${e.length?j`<eon-stacked-bar-chart
                .bars=${e}
                usageColor=${i.usageColor}
                standColor=${i.standColor}
                offpeakColor="var(--eon-green-light)"
                .height=${240}
              ></eon-stacked-bar-chart>`:j`<div class="placeholder">
                ${this._loading?"Loading chart…":"No consumption data for this range."}
              </div>`}
        <div class="legend chart-legend">
          ${this._memoSplit?j`
                  <span class="legend-item">
                    <span
                      class="legend-swatch"
                      style="background:var(--eon-green-light)"
                    ></span>
                    Off-peak
                  </span>
                  <span class="legend-item">
                    <span
                      class="legend-swatch"
                      style="background:${i.usageColor}"
                    ></span>
                    Peak
                  </span>
                `:j`
                  <span class="legend-item">
                    <span
                      class="legend-swatch"
                      style="background:${i.usageColor}"
                    ></span
                    >Energy used
                  </span>
                `}
          <span class="legend-item">
            <span class="legend-swatch" style="background:${i.standColor}"></span>
            Standing charge (${s} / day, fixed)
          </span>
        </div>
        ${"gas"===t?j`<div class="callout">
                In summer barely any gas is used - nearly every bar is
                <b>pure standing charge</b>. Heating usage grows the caps again from
                autumn.
              </div>`:U}
        <div class="footnote faint">
          ${this._memoSplit?j`Time-of-use days are split into peak and off-peak and priced at the
                rate in force at the time. `:U}Other
          days apply today's unit rate to historical usage - an approximation.
        </div>
      </div>
    `}_renderSplitSummary(){const t=this._memoSplit;if(!t)return U;const e=t.offpeakKwh+t.peakKwh,i=e>0?Math.round(t.offpeakKwh/e*100):0;return j`
      <div class="card split-summary">
        <div class="chart-title-row">
          <div class="chart-title">Peak vs off-peak</div>
          <div class="faint chart-range">
            Last ${t.days} day${1===t.days?"":"s"} with time-of-use detail
          </div>
        </div>
        <div class="grid-2">
          <div class="split-tile split-tile--offpeak">
            <div class="stat-label">Off-peak</div>
            <div class="stat-value">${Tt(t.offpeakCost)}</div>
            <div class="stat-sub">${t.offpeakKwh.toFixed(1)} kWh · ${i}%</div>
          </div>
          <div class="split-tile split-tile--peak">
            <div class="stat-label">Peak</div>
            <div class="stat-value">${Tt(t.peakCost)}</div>
            <div class="stat-sub">
              ${t.peakKwh.toFixed(1)} kWh · ${100-i}%
            </div>
          </div>
        </div>
      </div>
    `}_renderStats(t){return j`
      <div class="grid-4">
        ${this._statCard("This month",Tt(this._memoMonthToDate))}
        ${this._statCard("Yesterday",Tt(this.meter?.previous_day_cost))}
        ${this._statCard("Unit rate",Dt(this.meter?.unit_rate),"per kWh")}
        ${this._statCard("Standing",t,"per day")}
      </div>
    `}_statCard(t,e,i){return j`
      <div class="card card--stat">
        <div class="stat-label">${t}</div>
        <div class="stat-value">${e}</div>
        ${i?j`<div class="stat-sub">${i}</div>`:U}
      </div>
    `}_renderReadingStrip(t){const e=this.meter?.latest_reading;if(null==e)return U;const i=this.hass?.language??"en",s=`${"gas"===t?"Volume":"Register"} read · ${Ot(this.meter?.latest_reading_date,i)}`;return j`
      <div class="card reading-strip">
        <div>
          <div class="reading-title">Latest meter reading</div>
          <div class="faint reading-descriptor">${s}</div>
        </div>
        <div class="mono reading-value">
          ${e.toLocaleString(i)}
          <span class="reading-unit faint">kWh</span>
        </div>
      </div>
    `}_rangeLabel(){return{7:"Last 7 days",30:"Last 30 days",90:"Last 90 days",365:"Last 12 months"}[this._days]??`Last ${this._days} days`}}Ir.styles=[Bt,Vt,Er],t([dt({attribute:!1})],Ir.prototype,"hass",void 0),t([dt({attribute:!1})],Ir.prototype,"meter",void 0),t([dt({type:Number})],Ir.prototype,"refreshToken",void 0),t([ut()],Ir.prototype,"_days",void 0),t([ut()],Ir.prototype,"_history",void 0),t([ut()],Ir.prototype,"_loading",void 0),customElements.get("eon-meter-detail-page")||customElements.define("eon-meter-detail-page",Ir);const Rr=o`:host {
  display: block;
}

.strip {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  position: relative;
}

.bar {
  flex: 1;
  border-radius: 2px 2px 0 0;
  min-height: 1px;
}

.now {
  position: absolute;
  top: -4px;
  bottom: 0;
  width: 2px;
  background: var(--eon-elec);
}

.now-label {
  position: absolute;
  top: -18px;
  left: -10px;
  font-size: 10px;
  font-weight: 700;
  color: var(--eon-elec);
}

.axis {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-size: 10px;
  color: var(--eon-faint);
}
`;class Fr extends rt{constructor(){super(...arguments),this.bars=[],this.height=64,this.nowFraction=null,this.axis=[],this.ariaLabel="Half-hourly chart"}render(){return j`
      <div
        class="strip"
        style="height:${this.height}px"
        role="img"
        aria-label=${this.ariaLabel}
      >
        ${this.bars.map(t=>j`<div
              class="bar"
              style="height:${t.heightPct}%;background:${t.color}"
            ></div>`)}
        ${null!=this.nowFraction?j`<div class="now" style="left:${100*this.nowFraction}%">
                <span class="now-label mono">now</span>
              </div>`:U}
      </div>
      ${this.axis.length?j`<div class="axis mono">
              ${this.axis.map(t=>j`<span>${t}</span>`)}
            </div>`:U}
    `}}Fr.styles=[Bt,Rr],t([dt({type:Array})],Fr.prototype,"bars",void 0),t([dt({type:Number})],Fr.prototype,"height",void 0),t([dt({type:Number})],Fr.prototype,"nowFraction",void 0),t([dt({type:Array})],Fr.prototype,"axis",void 0),t([dt()],Fr.prototype,"ariaLabel",void 0),customElements.get("eon-halfhour-strip")||customElements.define("eon-halfhour-strip",Fr);const Hr=o`.chart-title-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 16px;
}

.chart-title {
  font-weight: 700;
  font-size: 16px;
}

/* --- Dark tariff hero --- */

.tariff-hero {
  padding: 28px 30px;
}

.tariff-hero-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 14px;
}

.tariff-hero-name {
  font-size: 30px;
  margin-top: 6px;
}

.tariff-hero-dates {
  font-size: 13px;
  color: var(--eon-on-dark-muted);
  margin-top: 4px;
}

.tariff-hero-pill {
  height: fit-content;
}

.tariff-hero-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 24px;
  margin-top: 24px;
}

@media (max-width: 720px) {
  .tariff-hero-stats {
    grid-template-columns: 1fr 1fr;
  }
}

.hero-stat {
  border-left: 2px solid var(--eon-elec);
  padding-left: 14px;
}

.tariff-stat-label {
  font-size: 12px;
  color: var(--eon-on-dark-muted);
}

.hero-stat-value {
  font-size: 24px;
  margin-top: 3px;
}

.hero-stat-sub {
  font-size: 11px;
  color: var(--eon-on-dark-faint);
}

/* --- Rate strip --- */

.rate-strip-card {
  padding: 24px 28px;
}

.rate-headline {
  font-size: 13px;
}

.rate-callout {
  margin-top: 14px;
}

/* --- Timelines --- */

.timeline-card {
  padding: 22px 24px;
}

.timeline-title {
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 14px;
}

.timeline-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid var(--eon-hairline-soft);
  font-size: 14px;
}

.timeline-row:last-child {
  border-bottom: none;
}

.timeline-row--current .timeline-rate {
  font-weight: 700;
}

.timeline-note {
  font-size: 12px;
  font-weight: 400;
  margin-left: 2px;
}
`;class Nr extends rt{constructor(){super(...arguments),this.summary=null}render(){const t=bt(this.summary,"electricity"),e=bt(this.summary,"gas"),i=At(this.hass,t?.serial??null)||At(this.hass,e?.serial??null);return j`
      <div class="page">
        ${this._renderTariffCard(t,e,i)} ${this._renderRateStrip(t,i)}
        ${this._renderTimelines(t,e)}
      </div>
    `}_renderTariffCard(t,e,i){const s=this.hass?.language??"en",n=t?.tariff_name??e?.tariff_name??"Tariff unavailable",a=kt(this.hass,"sensor",t?.serial??e?.serial??null,"current_tariff"),o=St(a,"tariff_valid_from"),r=St(a,"tariff_valid_to"),l=St(a,"tariff_type"),h=[];l&&h.push(l),o&&h.push(`started ${Br(o,s)}`),r&&h.push(`locked until ${Br(r,s)}`);const{peak:c,offPeak:d}=Pt(Ct(this.hass,t?.serial??null)),u=i&&null!=c&&null!=d&&c!==d;return j`
      <div class="card card--dark tariff-hero">
        <div class="tariff-hero-head">
          <div>
            <div class="eyebrow">Current tariff</div>
            <div class="serif tariff-hero-name">${n}</div>
            ${h.length?j`<div class="tariff-hero-dates">${h.join(" · ")}</div>`:U}
          </div>
          <span class="pill pill--dark tariff-hero-pill">
            ${i?"Time-of-use":"Flat rate · no off-peak"}
          </span>
        </div>
        <div class="tariff-hero-stats">
          ${u?j`
                  ${this._heroStat("Elec peak",Et(c),"per kWh","var(--eon-elec)")}
                  ${this._heroStat("Elec off-peak",Et(d),"per kWh","var(--eon-green-light)")}
                `:this._heroStat("Electricity unit",Et(t?.unit_rate),"per kWh","var(--eon-elec)")}
          ${this._heroStat("Elec standing",Et(t?.standing_charge),"per day","var(--eon-elec-standing)")}
          ${this._heroStat("Gas unit",Et(e?.unit_rate),"per kWh","var(--eon-gas)")}
          ${this._heroStat("Gas standing",Et(e?.standing_charge),"per day","var(--eon-gas-standing)")}
        </div>
      </div>
    `}_heroStat(t,e,i,s){return j`
      <div class="hero-stat" style="border-left-color:${s}">
        <div class="tariff-stat-label">${t}</div>
        <div class="serif hero-stat-value">${e}</div>
        <div class="hero-stat-sub">${i}</div>
      </div>
    `}_renderRateStrip(t,e){const i=function(t,e){const i=[],s=[],n=new Date;n.setHours(0,0,0,0);for(let a=0;a<48;a++){const o=new Date(n.getTime()+30*a*6e4),r=new Date(o.getTime()+9e5);let l=e??0,h=!1;for(const e of t){const t=new Date(e.start),i=new Date(e.end);if(!isNaN(t.getTime())&&!isNaN(i.getTime())&&(r>=t&&r<i)){l=e.rate,h=e.isOffPeak;break}}i.push(l),s.push(h)}const a=Math.min(...i),o=Math.max(...i),r=o-a<1e-6;return i.map((t,e)=>({heightPct:r?72:45+(t-a)/(o-a)*50,color:s[e]?"var(--eon-green-light)":"var(--eon-elec-tile)"}))}(Ct(this.hass,t?.serial??null),t?.unit_rate??null),s=new Date,n=(60*s.getHours()+s.getMinutes())/1440,a=e?"Varies through the day":`Flat · ${Dt(t?.unit_rate)}/kWh all day`;return j`
      <div class="card rate-strip-card">
        <div class="chart-title-row">
          <div class="chart-title">Today's electricity rate</div>
          <div class="muted rate-headline">${a}</div>
        </div>
        <eon-halfhour-strip
          .bars=${i}
          .height=${64}
          .nowFraction=${n}
          .axis=${["00:00","06:00","12:00","18:00","24:00"]}
          ariaLabel="Today's electricity rate by half-hour"
        ></eon-halfhour-strip>
        ${e?U:j`<div class="callout rate-callout">
                You're on a fixed tariff, so there's no cheaper window - the price is
                identical every half-hour. On a time-of-use tariff this strip would shade
                the off-peak hours automatically.
              </div>`}
      </div>
    `}_renderTimelines(t,e){return j`
      <div class="grid-2">
        ${this._renderTimeline("Electricity",t,"var(--eon-elec)")}
        ${this._renderTimeline("Gas",e,"var(--eon-gas)")}
      </div>
    `}_renderTimeline(t,e,i){const s=this.hass?.language??"en",n=e?.serial??null,a=$t(this.hass,n,"previous_unit_rate"),o=$t(this.hass,n,"next_unit_rate"),r=e?.unit_rate??null;return j`
      <div class="card timeline-card">
        <div class="timeline-title">${t} rate timeline</div>
        ${this._timelineRow("Previous",a.rate,a.validTo?`→ ${Br(a.validTo,s)}`:"",!1,i)}
        ${this._timelineRow("Current",r,a.validTo?`from ${Br(a.validTo,s)}`:"",!0,i)}
        ${this._timelineRow("Next",o.rate??r,null==o.rate?"fixed":o.validFrom?`from ${Br(o.validFrom,s)}`:"",!1,i)}
      </div>
    `}_timelineRow(t,e,i,s,n){return j`
      <div class="timeline-row ${s?"timeline-row--current":""}">
        <span class="muted">${t}</span>
        <span class="timeline-rate" style=${s?`color:${n}`:""}>
          ${Dt(e)}
          ${i?j`<span class="faint timeline-note">${i}</span>`:U}
        </span>
      </div>
    `}}function Br(t,e){const i=new Date(t.length<=10?`${t}T00:00:00`:t);return isNaN(i.getTime())?t:i.toLocaleDateString(e,{day:"numeric",month:"short",year:"numeric"})}Nr.styles=[Bt,Vt,Hr],t([dt({attribute:!1})],Nr.prototype,"hass",void 0),t([dt({attribute:!1})],Nr.prototype,"summary",void 0),customElements.get("eon-tariff-page")||customElements.define("eon-tariff-page",Nr);const Wr=o`.ev-banner {
  display: flex;
  align-items: center;
  gap: 22px;
  flex-wrap: wrap;
  padding: 28px 30px;
}

.ev-tile {
  width: 58px;
  height: 58px;
  border-radius: 16px;
  background: var(--eon-dark-pill);
  color: var(--eon-accent-on-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}

.ev-banner-text {
  flex: 1;
  min-width: 200px;
}

.ev-banner-title {
  font-size: 24px;
}

.ev-banner-desc {
  font-size: 13px;
  color: var(--eon-on-dark-muted);
  margin-top: 4px;
}

.charge-card {
  padding: 22px 24px;
}

.charge-label {
  font-size: 13px;
}

.charge-value {
  font-size: 30px;
  margin-top: 6px;
}

.charge-value--empty {
  font-size: 22px;
  color: var(--eon-faint);
}

.charge-desc {
  font-size: 13px;
  color: var(--eon-subtle);
  margin-top: 6px;
}

.schedule-card {
  padding: 22px 26px;
}

.schedule-title {
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 16px;
}

.schedule-legend {
  margin-top: 14px;
}
`;class jr extends rt{constructor(){super(...arguments),this.deviceId="",this.refreshToken=0,this._data=null,this._loading=!0,this._error=!1,this._fetchedDeviceId=null,this._fetchedToken=-1}updated(){this.hass&&this.deviceId&&(this.deviceId===this._fetchedDeviceId&&this.refreshToken===this._fetchedToken||this._fetch())}async _fetch(){this._fetchedDeviceId=this.deviceId,this._fetchedToken=this.refreshToken,this._loading=!0,this._error=!1;try{this._data=await async function(t,e){return t.callWS({type:"eon_next/ev_schedule",device_id:e})}(this.hass,this.deviceId)}catch{this._error=!0,this._data=null}this._loading=!1}render(){if(!this.deviceId)return j`<div class="placeholder">No EV charger available.</div>`;if(this._loading&&!this._data)return j`<div class="placeholder">Loading EV schedule…</div>`;if(this._error||!this._data)return j`<div class="placeholder">Unable to load EV schedule.</div>`;const{status:t,slots:e}=this._data,i="scheduled"===t||"active"===t;return j`
      <div class="page">
        ${this._renderBanner(i)} ${this._renderChargeCards(e)}
        ${this._renderSchedule(e)}
      </div>
    `}_renderBanner(t){return j`
      <div class="card card--dark ev-banner">
        <div class="ev-tile">
          <ha-icon icon="mdi:ev-station" style="--mdc-icon-size:26px"></ha-icon>
        </div>
        <div class="ev-banner-text">
          <div class="serif ev-banner-title">
            ${t?"Smart charging active":"Charging idle"}
          </div>
          <div class="ev-banner-desc">
            ${t?"Schedule optimised for the cheapest overnight slots":"No charge scheduled - plug in to schedule a cheap overnight charge"}
          </div>
        </div>
        <span class="pill ${t?"pill--ready":"pill--dark"}">
          ${t?"Ready":"Idle"}
        </span>
      </div>
    `}_renderChargeCards(t){const e=this.hass?.language??"en";return j`
      <div class="grid-2">
        ${this._chargeCard("Next charge",t[0],e)}
        ${this._chargeCard("Following charge",t[1],e)}
      </div>
    `}_chargeCard(t,e,i){if(!e)return j`<div class="card card--stat charge-card">
        <div class="muted charge-label">${t}</div>
        <div class="serif charge-value charge-value--empty">Not scheduled</div>
      </div>`;const s=new Date(e.start),n=new Date(e.end),a=`${Vr(s)} → ${Vr(n)}`,o=function(t,e){const i=Math.round((e.getTime()-t.getTime())/6e4);if(!Number.isFinite(i)||i<=0)return"scheduled";const s=Math.floor(i/60),n=i%60,a=0===n?`${s} hr`:`${(i/60).toFixed(1)} hr`;return`${a} window`}(s,n),r=`${function(t,e){if(isNaN(t.getTime()))return"";const i=new Date,s=new Date(i.getFullYear(),i.getMonth(),i.getDate()),n=new Date(t.getFullYear(),t.getMonth(),t.getDate()),a=Math.round((n.getTime()-s.getTime())/864e5);return a<=0?t.getHours()>=18||t.getHours()<6?"Tonight":"Today":1===a?"Tomorrow":t.toLocaleDateString(e,{weekday:"short"})}(s,i)} · ${o}`;return j`
      <div class="card card--stat charge-card">
        <div class="muted charge-label">${t}</div>
        <div class="serif charge-value">${a}</div>
        <div class="charge-desc">${r}</div>
      </div>
    `}_renderSchedule(t){const e=function(t){const e=new Date;e.setHours(18,0,0,0);const i=t.map(t=>[new Date(t.start).getTime(),new Date(t.end).getTime()]).filter(([t,e])=>Number.isFinite(t)&&Number.isFinite(e)&&e>t),s=[];for(let t=0;t<48;t++){const n=e.getTime()+30*t*6e4,a=n+18e5,o=i.some(([t,e])=>t<a&&e>n);s.push({heightPct:o?90:18,color:o?"var(--eon-green)":"var(--eon-hairline)"})}return s}(t);return j`
      <div class="card schedule-card">
        <div class="schedule-title">Charging schedule</div>
        <eon-halfhour-strip
          .bars=${e}
          .height=${56}
          .axis=${["18:00","00:00","06:00","12:00"]}
          ariaLabel="Charging schedule by half-hour"
        ></eon-halfhour-strip>
        <div class="legend schedule-legend">
          <span class="legend-item">
            <span class="legend-swatch" style="background:var(--eon-green)"></span>
            Charging (off-peak)
          </span>
          <span class="legend-item">
            <span class="legend-swatch" style="background:var(--eon-hairline)"></span>Idle
          </span>
        </div>
      </div>
    `}}function Vr(t){return isNaN(t.getTime())?"-":`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`}jr.styles=[Bt,Vt,Wr],t([dt({attribute:!1})],jr.prototype,"hass",void 0),t([dt()],jr.prototype,"deviceId",void 0),t([dt({type:Number})],jr.prototype,"refreshToken",void 0),t([ut()],jr.prototype,"_data",void 0),t([ut()],jr.prototype,"_loading",void 0),t([ut()],jr.prototype,"_error",void 0),customElements.get("eon-ev-page")||customElements.define("eon-ev-page",jr);const Ur=o`/* Shared styles using HA CSS custom properties for automatic theme support. */

:host {
  --eon-primary: var(--primary-color, #03a9f4);
  --eon-text-primary: var(--primary-text-color, #212121);
  --eon-text-secondary: var(--secondary-text-color, #727272);
  --eon-background: var(--card-background-color, #fff);
  --eon-divider: var(--divider-color, #e0e0e0);
}

.card-header {
  font-size: 1.2em;
  font-weight: 500;
  color: var(--eon-text-primary);
  padding: 16px 16px 0;
}

.card-content {
  padding: 16px;
}

.secondary-text {
  color: var(--eon-text-secondary);
  font-size: 0.9em;
}

.value {
  font-size: 1.4em;
  font-weight: 500;
  color: var(--eon-text-primary);
}

.unit {
  font-size: 0.8em;
  color: var(--eon-text-secondary);
  margin-left: 2px;
}
`,Yr=o`.backfill-header {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
  margin-bottom: 12px;
  color: var(--eon-text-primary);
}

.status-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 0;
  font-size: 0.9em;
}

.status-row .label {
  color: var(--eon-text-secondary);
}

.status-row .value {
  font-size: 1em;
  font-weight: 400;
  color: var(--eon-text-primary);
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: var(--eon-divider);
  border-radius: 3px;
  overflow: hidden;
  margin: 8px 0;
}

.progress-bar-fill {
  height: 100%;
  border-radius: 3px;
  background: var(--eon-primary);
  transition: width 0.3s ease;
}

.state-badge {
  font-size: 0.8em;
  font-weight: 500;
  padding: 2px 10px;
  border-radius: 12px;
}

.state-badge.running {
  background: rgba(3, 169, 244, 0.15);
  color: var(--eon-primary);
}

.state-badge.completed {
  background: rgba(76, 175, 80, 0.15);
  color: var(--label-badge-green, #4caf50);
}

.state-badge.disabled {
  background: rgba(158, 158, 158, 0.15);
  color: var(--eon-text-secondary);
}

.state-badge.initializing {
  background: rgba(255, 152, 0, 0.15);
  color: var(--label-badge-yellow, #ff9800);
}

.meter-list {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.meter-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.85em;
  padding: 4px 0;
}

.meter-serial {
  color: var(--eon-text-secondary);
  font-family: monospace;
}

.meter-done {
  color: var(--label-badge-green, #4caf50);
}

.meter-pending {
  color: var(--eon-text-secondary);
}

.disabled-notice {
  color: var(--eon-text-secondary);
  font-size: 0.9em;
  font-style: italic;
  padding: 4px 0;
}
`;class qr extends rt{constructor(){super(...arguments),this._data=new gt(this,t=>ft(t))}render(){if(this._data.loading)return j`
        <div class="backfill-header">
          <ha-icon icon="mdi:database-clock" style="--mdc-icon-size: 18px;"></ha-icon>
          Historical Backfill
        </div>
        <div class="disabled-notice">Loading status…</div>
      `;if(this._data.error)return j`
        <div class="backfill-header">
          <ha-icon icon="mdi:database-clock" style="--mdc-icon-size: 18px;"></ha-icon>
          Historical Backfill
        </div>
        <div class="disabled-notice">Failed to load backfill status.</div>
      `;const t=this._data.data;if(!t)return j`
        <div class="backfill-header">
          <ha-icon icon="mdi:database-clock" style="--mdc-icon-size: 18px;"></ha-icon>
          Historical Backfill
        </div>
        <div class="disabled-notice">No backfill status available.</div>
      `;if(!t.enabled)return j`
        <div class="backfill-header">
          <ha-icon icon="mdi:database-clock" style="--mdc-icon-size: 18px;"></ha-icon>
          Historical Backfill
        </div>
        <div class="disabled-notice">
          Backfill is disabled. Enable it in the integration options.
        </div>
      `;const e=mt(t),i=e.pct??0;return j`
      <div class="backfill-header">
        <ha-icon icon="mdi:database-clock" style="--mdc-icon-size: 18px;"></ha-icon>
        Historical Backfill
        <span class="state-badge ${t.state}">${t.state}</span>
      </div>

      <div class="status-row">
        <span class="label">Progress</span>
        <span class="value"
          >${e.doneDays} / ${e.totalDays} days (${i}%)</span
        >
      </div>

      <div class="progress-bar">
        <div class="progress-bar-fill" style="width: ${i}%"></div>
      </div>

      ${t.lookback_days>0?j`<div class="status-row">
              <span class="label">Lookback</span>
              <span class="value">${t.lookback_days} days</span>
            </div>`:U}
      ${t.next_start_date?j`<div class="status-row">
              <span class="label">Next backfill from</span>
              <span class="value">${t.next_start_date}</span>
            </div>`:U}
      ${t.meters.length>0?j`<div class="meter-list">
              ${t.meters.map(t=>j`
                  <div class="meter-item">
                    <span class="meter-serial">${t.serial}</span>
                    ${t.done?j`<span class="meter-done">Complete</span>`:j`<span class="meter-pending"
                            >${t.days_completed}/${t.days_completed+t.days_remaining}
                            days</span
                          >`}
                  </div>
                `)}
            </div>`:U}
    `}}qr.styles=[Ur,Yr],t([dt({attribute:!1})],qr.prototype,"hass",void 0),customElements.get("eon-backfill-status")||customElements.define("eon-backfill-status",qr);const Xr=o`.intro {
  padding: 28px 30px;
}

.intro-title {
  font-size: 22px;
  color: var(--eon-text);
}

.intro-body {
  font-size: 14px;
  margin-top: 8px;
  line-height: 1.5;
  max-width: 62ch;
}

.version {
  font-size: 12px;
  margin-top: 14px;
  font-family: var(--eon-font-mono);
}
`;class Kr extends rt{constructor(){super(...arguments),this.version=null}render(){return j`
      <div class="page">
        <div class="card intro">
          <div class="serif intro-title">Settings</div>
          <div class="muted intro-body">
            Account details, the integration refresh interval and backfill controls are
            managed from the E.ON Next integration's options in Home Assistant.
          </div>
          ${this.version?j`<div class="faint version">Version ${this.version}</div>`:U}
        </div>

        <div class="card">
          <eon-backfill-status .hass=${this.hass}></eon-backfill-status>
        </div>
      </div>
    `}}Kr.styles=[Bt,Vt,Xr],t([dt({attribute:!1})],Kr.prototype,"hass",void 0),t([dt()],Kr.prototype,"version",void 0),customElements.get("eon-settings-page")||customElements.define("eon-settings-page",Kr);const Gr=o`:host {
  display: block;
  font-family: var(--eon-font-ui);
  color: var(--eon-text);
  background: var(--eon-bg);
}

.shell {
  display: flex;
  min-height: 100vh;
  background: var(--eon-bg);
}

/* ============================= RAIL ============================= */

.rail {
  width: 238px;
  flex: 0 0 238px;
  background: var(--eon-dark);
  color: var(--eon-on-dark);
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  position: sticky;
  top: 0;
  height: 100vh;
}

.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 4px 8px 26px;
}

/* Doubles as the sidebar toggle (see EonNextPanel._toggleSidebar). */
.brand-logo {
  width: 38px;
  height: 38px;
  border-radius: 11px;
  background: var(--eon-elec);
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  border: none;
  padding: 0;
  cursor: pointer;
}

.brand-logo:hover {
  filter: brightness(1.08);
}

.brand-logo:focus-visible {
  outline: 2px solid var(--eon-accent-on-dark);
  outline-offset: 2px;
}

.brand-bolt {
  width: 24px;
  height: 24px;
  display: block;
}

.brand-name {
  font-weight: 800;
  font-size: 15px;
  letter-spacing: 0.01em;
}

.brand-sub {
  font-size: 11px;
  color: var(--eon-on-dark-faint);
}

.nav-items {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: var(--eon-radius-control);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  width: 100%;
  text-align: left;
  font-family: inherit;
  background: transparent;
  color: var(--eon-on-dark-faint);
}

.nav-item:hover {
  color: var(--eon-on-dark);
}

.nav-item:focus-visible {
  outline: 2px solid var(--eon-accent-on-dark);
  outline-offset: 2px;
}

.nav-item--active {
  background: var(--eon-elec);
  color: #fff;
  font-weight: 700;
}

.nav-item--active:hover {
  color: #fff;
}

.nav-item ha-icon {
  flex: 0 0 auto;
}

.rail-bottom {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.balance {
  margin: 12px 8px;
  padding: 14px;
  background: var(--eon-dark-inner);
  border-radius: 14px;
}

.balance-label {
  font-size: 11px;
  color: var(--eon-on-dark-faint);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.balance-value {
  font-size: 26px;
  margin-top: 3px;
}

.balance--credit {
  color: var(--eon-green-light);
}

.balance--debit {
  color: var(--eon-accent-on-dark);
}

.balance-sub {
  font-size: 12px;
  color: var(--eon-on-dark-faint);
}

/* ============================= MAIN ============================= */

.main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  border-bottom: 1px solid var(--eon-hairline);
  gap: 12px;
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.topbar-title {
  font-size: 24px;
  color: var(--eon-text);
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 0 0 auto;
}

.freshness {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  color: var(--eon-muted);
  white-space: nowrap;
}

.refresh-btn {
  width: 40px;
  height: 40px;
  border-radius: var(--eon-radius-control);
  border: 1px solid var(--eon-hairline);
  background: var(--eon-card);
  color: var(--eon-subtle);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}

.refresh-btn:hover {
  background: var(--eon-track);
}

.refresh-btn:focus-visible {
  outline: 2px solid var(--eon-elec);
  outline-offset: 2px;
}

.content {
  flex: 1;
  padding: 32px 40px 56px;
  max-width: 1080px;
  width: 100%;
}

/* --- Full-view states --- */

.state-msg {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
  padding: 64px 16px;
  color: var(--eon-muted);
  font-size: 16px;
}

.state-msg--error {
  color: var(--eon-elec);
}

.state-sub {
  font-size: 13px;
  color: var(--eon-faint);
}

/* ============================= RESPONSIVE ============================= */

@media (max-width: 860px) {
  .shell {
    flex-direction: column;
  }

  .rail {
    width: 100%;
    flex: none;
    height: auto;
    position: sticky;
    top: 0;
    z-index: 2;
    padding: 12px 12px;
    flex-direction: row;
    align-items: center;
    gap: 8px;
    overflow-x: auto;
  }

  .brand {
    padding: 0 8px 0 4px;
    flex: 0 0 auto;
  }

  .brand-sub {
    display: none;
  }

  .nav-items {
    flex-direction: row;
    gap: 4px;
    flex: 1;
  }

  .nav-item {
    padding: 9px 12px;
    white-space: nowrap;
  }

  .nav-item span {
    display: none;
  }

  .nav-item--active span {
    display: inline;
  }

  .rail-bottom {
    margin-top: 0;
    flex-direction: row;
    align-items: center;
    flex: 0 0 auto;
  }

  .balance {
    display: none;
  }

  .topbar {
    padding: 16px 20px;
  }

  .content {
    padding: 20px 20px 40px;
  }
}

@media (max-width: 520px) {
  .freshness {
    display: none;
  }
}
`;class Qr extends rt{constructor(){super(...arguments),this.narrow=!1,this._page="overview",this._lastUpdated=null,this._refreshToken=0,this._version=new gt(this,t=>async function(t){return t.callWS({type:"eon_next/version"})}(t)),this._summary=new gt(this,t=>async function(t){return t.callWS({type:"eon_next/dashboard_summary"})}(t)),this._hadData=!1,this._navigate=t=>{this._page=t},this._toggleSidebar=()=>{this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))},this._onNavigateEvent=t=>{this._navigate(t.detail.page)},this._refresh=()=>{this._refreshToken++,this._lastUpdated=new Date,this._summary.refresh(),this._version.refresh()}}connectedCallback(){super.connectedCallback(),this._ensureFonts()}updated(){!this._summary.data||this._summary.loading||this._summary.refreshing||this._hadData||(this._hadData=!0,this._lastUpdated=new Date)}_ensureFonts(){const t=this.ownerDocument;if(!t||t.getElementById("eon-next-fonts"))return;const e=t.createElement("link");e.id="eon-next-fonts",e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&family=Space+Mono&display=swap",t.head.appendChild(e)}render(){return j`
      <div class="shell" @navigate=${this._onNavigateEvent}>
        ${this._renderRail()}
        <main class="main">
          ${this._renderTopBar()}
          <div class="content">${this._renderPage()}</div>
        </main>
      </div>
    `}_renderRail(){const t=(e=this.hass,e?.states?Mt(wt(e.states,"account_balance",()=>{for(const[t,i]of Object.entries(e.states))if(t.startsWith("sensor.")&&t.endsWith("_account_balance"))return i;return null})):null);var e;return j`
      <nav class="rail" aria-label="Dashboard sections">
        <div class="brand">
          <button
            class="brand-logo"
            type="button"
            title="Toggle Home Assistant menu"
            aria-label="Toggle Home Assistant menu"
            @click=${this._toggleSidebar}
          >
            <svg
              viewBox="0 0 48 48"
              class="brand-bolt"
              focusable="false"
              aria-hidden="true"
            >
              <path d="M27 4 11 27h11l-2 17 18-24H26z" fill="#fff" />
            </svg>
          </button>
          <div>
            <div class="brand-name">EON Next</div>
            <div class="brand-sub mono">home energy</div>
          </div>
        </div>

        <div class="nav-items">
          ${Ht.map(t=>this._renderNavButton(t.page,t.label,t.icon))}
        </div>

        <div class="rail-bottom">
          ${null!=t?j`<div class="balance">
                  <div class="balance-label">Balance</div>
                  <div
                    class="serif balance-value ${t>=0?"balance--credit":"balance--debit"}"
                  >
                    ${Tt(Math.abs(t))}
                  </div>
                  <div class="balance-sub">${t>=0?"in credit":"owed"}</div>
                </div>`:U}
          ${this._renderNavButton("settings","Settings","mdi:cog-outline")}
        </div>
      </nav>
    `}_renderNavButton(t,e,i){const s=this._page===t;return j`
      <button
        class="nav-item ${s?"nav-item--active":""}"
        aria-current=${s?"page":"false"}
        @click=${()=>this._navigate(t)}
      >
        <ha-icon .icon=${i} style="--mdc-icon-size:18px"></ha-icon>
        <span>${e}</span>
      </button>
    `}_renderTopBar(){const t=this._summary.refreshing?"Updating…":`Updated ${function(t){if(!t)return"-";const e=Math.max(0,Math.round((Date.now()-t.getTime())/1e3));if(e<45)return"just now";const i=Math.round(e/60);if(i<60)return`${i} min${1===i?"":"s"} ago`;const s=Math.round(i/60);if(s<24)return`${s} hr${1===s?"":"s"} ago`;const n=Math.round(s/24);return`${n} day${1===n?"":"s"} ago`}(this._lastUpdated)}`;return j`
      <header class="topbar">
        <div class="topbar-left">
          <h1 class="serif topbar-title">${Nt[this._page]}</h1>
        </div>
        <div class="topbar-right">
          <span class="freshness"> <span class="dot"></span>${t} </span>
          <button
            class="refresh-btn"
            title="Refresh data"
            aria-label="Refresh data"
            @click=${this._refresh}
          >
            <ha-icon icon="mdi:refresh" style="--mdc-icon-size:18px"></ha-icon>
          </button>
        </div>
      </header>
    `}_renderPage(){if(this._summary.loading&&!this._summary.data)return j`<div class="state-msg" role="status">Loading energy data…</div>`;if(this._summary.error&&!this._summary.data)return j`
        <div class="state-msg state-msg--error" role="alert">
          <ha-icon icon="mdi:alert-circle" style="--mdc-icon-size:40px"></ha-icon>
          <div>Unable to load data</div>
          <div class="state-sub">${this._summary.error}</div>
        </div>
      `;const t=this._summary.data,e=(t?.meters.length??0)>0,i=(t?.ev_chargers.length??0)>0;if(!e&&!i)return j`
        <div class="state-msg" role="status">
          <ha-icon
            icon="mdi:lightning-bolt-circle"
            style="--mdc-icon-size:40px"
          ></ha-icon>
          <div>No data available</div>
          <div class="state-sub">No meter or EV data found for this account.</div>
        </div>
      `;const s=this._refreshToken;switch(this._page){case"overview":return j`<eon-overview-page
          .hass=${this.hass}
          .summary=${t}
          .refreshToken=${s}
        ></eon-overview-page>`;case"elec":return j`<eon-meter-detail-page
          .hass=${this.hass}
          .meter=${bt(t,"electricity")}
          .refreshToken=${s}
        ></eon-meter-detail-page>`;case"gas":return j`<eon-meter-detail-page
          .hass=${this.hass}
          .meter=${bt(t,"gas")}
          .refreshToken=${s}
        ></eon-meter-detail-page>`;case"tariff":return j`<eon-tariff-page
          .hass=${this.hass}
          .summary=${t}
        ></eon-tariff-page>`;case"ev":return j`<eon-ev-page
          .hass=${this.hass}
          .deviceId=${t?.ev_chargers[0]?.device_id??""}
          .refreshToken=${s}
        ></eon-ev-page>`;case"settings":return j`<eon-settings-page
          .hass=${this.hass}
          .version=${this._version.data?.version??null}
        ></eon-settings-page>`}}}Qr.styles=[Bt,Gr],t([dt({attribute:!1})],Qr.prototype,"hass",void 0),t([dt({type:Boolean})],Qr.prototype,"narrow",void 0),t([dt({attribute:!1})],Qr.prototype,"route",void 0),t([dt({attribute:!1})],Qr.prototype,"panel",void 0),t([ut()],Qr.prototype,"_page",void 0),t([ut()],Qr.prototype,"_lastUpdated",void 0),t([ut()],Qr.prototype,"_refreshToken",void 0),customElements.define("eon-next-panel",Qr);
