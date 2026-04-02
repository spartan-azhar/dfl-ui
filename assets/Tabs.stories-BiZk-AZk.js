import{j as u}from"./jsx-runtime-BUtEPnPf.js";import{r,R as N,d as Y}from"./iframe-Bx2A_XX5.js";import{c as j}from"./clsx-B-dksMZM.js";import{c as Se}from"./createLucideIcon-3DzXbq--.js";import{C as Re}from"./chevron-right-BHn1axIy.js";import{c as Q,u as $}from"./index-D-WXorSd.js";import"./index-ChrZ7n6m.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DXWqoZyW.js";const Ie=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Ee=Se("chevron-left",Ie);function Ae(e){const t=Ne(e),n=r.forwardRef((o,a)=>{const{children:l,...i}=o,s=r.Children.toArray(l),b=s.find(Le);if(b){const f=b.props.children,d=s.map(p=>p===b?r.Children.count(f)>1?r.Children.only(null):r.isValidElement(f)?f.props.children:null:p);return u.jsx(t,{...i,ref:a,children:r.isValidElement(f)?r.cloneElement(f,void 0,d):null})}return u.jsx(t,{...i,ref:a,children:l})});return n.displayName=`${e}.Slot`,n}function Ne(e){const t=r.forwardRef((n,o)=>{const{children:a,...l}=n;if(r.isValidElement(a)){const i=je(a),s=Me(l,a.props);return a.type!==r.Fragment&&(s.ref=o?Q(o,i):i),r.cloneElement(a,s)}return r.Children.count(a)>1?r.Children.only(null):null});return t.displayName=`${e}.SlotClone`,t}var _e=Symbol("radix.slottable");function Le(e){return r.isValidElement(e)&&typeof e.type=="function"&&"__radixId"in e.type&&e.type.__radixId===_e}function Me(e,t){const n={...t};for(const o in t){const a=e[o],l=t[o];/^on[A-Z]/.test(o)?a&&l?n[o]=(...s)=>{const b=l(...s);return a(...s),b}:a&&(n[o]=a):o==="style"?n[o]={...a,...l}:o==="className"&&(n[o]=[a,l].filter(Boolean).join(" "))}return{...e,...n}}function je(e){let t=Object.getOwnPropertyDescriptor(e.props,"ref")?.get,n=t&&"isReactWarning"in t&&t.isReactWarning;return n?e.ref:(t=Object.getOwnPropertyDescriptor(e,"ref")?.get,n=t&&"isReactWarning"in t&&t.isReactWarning,n?e.props.ref:e.props.ref||e.ref)}var Fe=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],_=Fe.reduce((e,t)=>{const n=Ae(`Primitive.${t}`),o=r.forwardRef((a,l)=>{const{asChild:i,...s}=a,b=i?n:t;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),u.jsx(b,{...s,ref:l})});return o.displayName=`Primitive.${t}`,{...e,[t]:o}},{});function q(e,t=[]){let n=[];function o(l,i){const s=r.createContext(i),b=n.length;n=[...n,i];const f=p=>{const{scope:g,children:C,...y}=p,x=g?.[e]?.[b]||s,c=r.useMemo(()=>y,Object.values(y));return u.jsx(x.Provider,{value:c,children:C})};f.displayName=l+"Provider";function d(p,g){const C=g?.[e]?.[b]||s,y=r.useContext(C);if(y)return y;if(i!==void 0)return i;throw new Error(`\`${p}\` must be used within \`${l}\``)}return[f,d]}const a=()=>{const l=n.map(i=>r.createContext(i));return function(s){const b=s?.[e]||l;return r.useMemo(()=>({[`__scope${e}`]:{...s,[e]:b}}),[s,b])}};return a.scopeName=e,[o,Pe(a,...t)]}function Pe(...e){const t=e[0];if(e.length===1)return t;const n=()=>{const o=e.map(a=>({useScope:a(),scopeName:a.scopeName}));return function(l){const i=o.reduce((s,{useScope:b,scopeName:f})=>{const p=b(l)[`__scope${f}`];return{...s,...p}},{});return r.useMemo(()=>({[`__scope${t.scopeName}`]:i}),[i])}};return n.scopeName=t.scopeName,n}function Z(e){const t=ke(e),n=r.forwardRef((o,a)=>{const{children:l,...i}=o,s=r.Children.toArray(l),b=s.find(De);if(b){const f=b.props.children,d=s.map(p=>p===b?r.Children.count(f)>1?r.Children.only(null):r.isValidElement(f)?f.props.children:null:p);return u.jsx(t,{...i,ref:a,children:r.isValidElement(f)?r.cloneElement(f,void 0,d):null})}return u.jsx(t,{...i,ref:a,children:l})});return n.displayName=`${e}.Slot`,n}function ke(e){const t=r.forwardRef((n,o)=>{const{children:a,...l}=n;if(r.isValidElement(a)){const i=We(a),s=Ve(l,a.props);return a.type!==r.Fragment&&(s.ref=o?Q(o,i):i),r.cloneElement(a,s)}return r.Children.count(a)>1?r.Children.only(null):null});return t.displayName=`${e}.SlotClone`,t}var Oe=Symbol("radix.slottable");function De(e){return r.isValidElement(e)&&typeof e.type=="function"&&"__radixId"in e.type&&e.type.__radixId===Oe}function Ve(e,t){const n={...t};for(const o in t){const a=e[o],l=t[o];/^on[A-Z]/.test(o)?a&&l?n[o]=(...s)=>{const b=l(...s);return a(...s),b}:a&&(n[o]=a):o==="style"?n[o]={...a,...l}:o==="className"&&(n[o]=[a,l].filter(Boolean).join(" "))}return{...e,...n}}function We(e){let t=Object.getOwnPropertyDescriptor(e.props,"ref")?.get,n=t&&"isReactWarning"in t&&t.isReactWarning;return n?e.ref:(t=Object.getOwnPropertyDescriptor(e,"ref")?.get,n=t&&"isReactWarning"in t&&t.isReactWarning,n?e.props.ref:e.props.ref||e.ref)}function $e(e){const t=e+"CollectionProvider",[n,o]=q(t),[a,l]=n(t,{collectionRef:{current:null},itemMap:new Map}),i=x=>{const{scope:c,children:v}=x,T=N.useRef(null),m=N.useRef(new Map).current;return u.jsx(a,{scope:c,itemMap:m,collectionRef:T,children:v})};i.displayName=t;const s=e+"CollectionSlot",b=Z(s),f=N.forwardRef((x,c)=>{const{scope:v,children:T}=x,m=l(s,v),h=$(c,m.collectionRef);return u.jsx(b,{ref:h,children:T})});f.displayName=s;const d=e+"CollectionItemSlot",p="data-radix-collection-item",g=Z(d),C=N.forwardRef((x,c)=>{const{scope:v,children:T,...m}=x,h=N.useRef(null),S=$(c,h),R=l(d,v);return N.useEffect(()=>(R.itemMap.set(h,{ref:h,...m}),()=>void R.itemMap.delete(h))),u.jsx(g,{[p]:"",ref:S,children:T})});C.displayName=d;function y(x){const c=l(e+"CollectionConsumer",x);return N.useCallback(()=>{const T=c.collectionRef.current;if(!T)return[];const m=Array.from(T.querySelectorAll(`[${p}]`));return Array.from(c.itemMap.values()).sort((R,M)=>m.indexOf(R.ref.current)-m.indexOf(M.ref.current))},[c.collectionRef,c.itemMap])}return[{Provider:i,Slot:f,ItemSlot:C},y,o]}function E(e,t,{checkForDefaultPrevented:n=!0}={}){return function(a){if(e?.(a),n===!1||!a.defaultPrevented)return t?.(a)}}var B=globalThis?.document?r.useLayoutEffect:()=>{},Be=Y[" useInsertionEffect ".trim().toString()]||B;function X({prop:e,defaultProp:t,onChange:n=()=>{},caller:o}){const[a,l,i]=Ge({defaultProp:t,onChange:n}),s=e!==void 0,b=s?e:a;{const d=r.useRef(e!==void 0);r.useEffect(()=>{const p=d.current;p!==s&&console.warn(`${o} is changing from ${p?"controlled":"uncontrolled"} to ${s?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),d.current=s},[s,o])}const f=r.useCallback(d=>{if(s){const p=Ue(d)?d(e):d;p!==e&&i.current?.(p)}else l(d)},[s,e,l,i]);return[b,f]}function Ge({defaultProp:e,onChange:t}){const[n,o]=r.useState(e),a=r.useRef(n),l=r.useRef(t);return Be(()=>{l.current=t},[t]),r.useEffect(()=>{a.current!==n&&(l.current?.(n),a.current=n)},[n,a]),[n,o,l]}function Ue(e){return typeof e=="function"}function Ke(e,t){return r.useReducer((n,o)=>t[n][o]??n,e)}var ee=e=>{const{present:t,children:n}=e,o=He(t),a=typeof n=="function"?n({present:o.isPresent}):r.Children.only(n),l=$(o.ref,qe(a));return typeof n=="function"||o.isPresent?r.cloneElement(a,{ref:l}):null};ee.displayName="Presence";function He(e){const[t,n]=r.useState(),o=r.useRef(null),a=r.useRef(e),l=r.useRef("none"),i=e?"mounted":"unmounted",[s,b]=Ke(i,{mounted:{UNMOUNT:"unmounted",ANIMATION_OUT:"unmountSuspended"},unmountSuspended:{MOUNT:"mounted",ANIMATION_END:"unmounted"},unmounted:{MOUNT:"mounted"}});return r.useEffect(()=>{const f=F(o.current);l.current=s==="mounted"?f:"none"},[s]),B(()=>{const f=o.current,d=a.current;if(d!==e){const g=l.current,C=F(f);e?b("MOUNT"):C==="none"||f?.display==="none"?b("UNMOUNT"):b(d&&g!==C?"ANIMATION_OUT":"UNMOUNT"),a.current=e}},[e,b]),B(()=>{if(t){let f;const d=t.ownerDocument.defaultView??window,p=C=>{const x=F(o.current).includes(CSS.escape(C.animationName));if(C.target===t&&x&&(b("ANIMATION_END"),!a.current)){const c=t.style.animationFillMode;t.style.animationFillMode="forwards",f=d.setTimeout(()=>{t.style.animationFillMode==="forwards"&&(t.style.animationFillMode=c)})}},g=C=>{C.target===t&&(l.current=F(o.current))};return t.addEventListener("animationstart",g),t.addEventListener("animationcancel",p),t.addEventListener("animationend",p),()=>{d.clearTimeout(f),t.removeEventListener("animationstart",g),t.removeEventListener("animationcancel",p),t.removeEventListener("animationend",p)}}else b("ANIMATION_END")},[t,b]),{isPresent:["mounted","unmountSuspended"].includes(s),ref:r.useCallback(f=>{o.current=f?getComputedStyle(f):null,n(f)},[])}}function F(e){return e?.animationName||"none"}function qe(e){let t=Object.getOwnPropertyDescriptor(e.props,"ref")?.get,n=t&&"isReactWarning"in t&&t.isReactWarning;return n?e.ref:(t=Object.getOwnPropertyDescriptor(e,"ref")?.get,n=t&&"isReactWarning"in t&&t.isReactWarning,n?e.props.ref:e.props.ref||e.ref)}var ze=Y[" useId ".trim().toString()]||(()=>{}),Je=0;function te(e){const[t,n]=r.useState(ze());return B(()=>{n(o=>o??String(Je++))},[e]),e||(t?`radix-${t}`:"")}var Ze=r.createContext(void 0);function ne(e){const t=r.useContext(Ze);return e||t||"ltr"}function Ye(e){const t=r.useRef(e);return r.useEffect(()=>{t.current=e}),r.useMemo(()=>(...n)=>t.current?.(...n),[])}var K="rovingFocusGroup.onEntryFocus",Qe={bubbles:!1,cancelable:!0},L="RovingFocusGroup",[H,oe,Xe]=$e(L),[et,re]=q(L,[Xe]),[tt,nt]=et(L),ae=r.forwardRef((e,t)=>u.jsx(H.Provider,{scope:e.__scopeRovingFocusGroup,children:u.jsx(H.Slot,{scope:e.__scopeRovingFocusGroup,children:u.jsx(ot,{...e,ref:t})})}));ae.displayName=L;var ot=r.forwardRef((e,t)=>{const{__scopeRovingFocusGroup:n,orientation:o,loop:a=!1,dir:l,currentTabStopId:i,defaultCurrentTabStopId:s,onCurrentTabStopIdChange:b,onEntryFocus:f,preventScrollOnEntryFocus:d=!1,...p}=e,g=r.useRef(null),C=$(t,g),y=ne(l),[x,c]=X({prop:i,defaultProp:s??null,onChange:b,caller:L}),[v,T]=r.useState(!1),m=Ye(f),h=oe(n),S=r.useRef(!1),[R,M]=r.useState(0);return r.useEffect(()=>{const w=g.current;if(w)return w.addEventListener(K,m),()=>w.removeEventListener(K,m)},[m]),u.jsx(tt,{scope:n,orientation:o,dir:y,loop:a,currentTabStopId:x,onItemFocus:r.useCallback(w=>c(w),[c]),onItemShiftTab:r.useCallback(()=>T(!0),[]),onFocusableItemAdd:r.useCallback(()=>M(w=>w+1),[]),onFocusableItemRemove:r.useCallback(()=>M(w=>w-1),[]),children:u.jsx(_.div,{tabIndex:v||R===0?-1:0,"data-orientation":o,...p,ref:C,style:{outline:"none",...e.style},onMouseDown:E(e.onMouseDown,()=>{S.current=!0}),onFocus:E(e.onFocus,w=>{const Te=!S.current;if(w.target===w.currentTarget&&Te&&!v){const J=new CustomEvent(K,Qe);if(w.currentTarget.dispatchEvent(J),!J.defaultPrevented){const U=h().filter(A=>A.focusable),ye=U.find(A=>A.active),xe=U.find(A=>A.id===x),we=[ye,xe,...U].filter(Boolean).map(A=>A.ref.current);ce(we,d)}}S.current=!1}),onBlur:E(e.onBlur,()=>T(!1))})})}),se="RovingFocusGroupItem",le=r.forwardRef((e,t)=>{const{__scopeRovingFocusGroup:n,focusable:o=!0,active:a=!1,tabStopId:l,children:i,...s}=e,b=te(),f=l||b,d=nt(se,n),p=d.currentTabStopId===f,g=oe(n),{onFocusableItemAdd:C,onFocusableItemRemove:y,currentTabStopId:x}=d;return r.useEffect(()=>{if(o)return C(),()=>y()},[o,C,y]),u.jsx(H.ItemSlot,{scope:n,id:f,focusable:o,active:a,children:u.jsx(_.span,{tabIndex:p?0:-1,"data-orientation":d.orientation,...s,ref:t,onMouseDown:E(e.onMouseDown,c=>{o?d.onItemFocus(f):c.preventDefault()}),onFocus:E(e.onFocus,()=>d.onItemFocus(f)),onKeyDown:E(e.onKeyDown,c=>{if(c.key==="Tab"&&c.shiftKey){d.onItemShiftTab();return}if(c.target!==c.currentTarget)return;const v=st(c,d.orientation,d.dir);if(v!==void 0){if(c.metaKey||c.ctrlKey||c.altKey||c.shiftKey)return;c.preventDefault();let m=g().filter(h=>h.focusable).map(h=>h.ref.current);if(v==="last")m.reverse();else if(v==="prev"||v==="next"){v==="prev"&&m.reverse();const h=m.indexOf(c.currentTarget);m=d.loop?lt(m,h+1):m.slice(h+1)}setTimeout(()=>ce(m))}}),children:typeof i=="function"?i({isCurrentTabStop:p,hasTabStop:x!=null}):i})})});le.displayName=se;var rt={ArrowLeft:"prev",ArrowUp:"prev",ArrowRight:"next",ArrowDown:"next",PageUp:"first",Home:"first",PageDown:"last",End:"last"};function at(e,t){return t!=="rtl"?e:e==="ArrowLeft"?"ArrowRight":e==="ArrowRight"?"ArrowLeft":e}function st(e,t,n){const o=at(e.key,n);if(!(t==="vertical"&&["ArrowLeft","ArrowRight"].includes(o))&&!(t==="horizontal"&&["ArrowUp","ArrowDown"].includes(o)))return rt[o]}function ce(e,t=!1){const n=document.activeElement;for(const o of e)if(o===n||(o.focus({preventScroll:t}),document.activeElement!==n))return}function lt(e,t){return e.map((n,o)=>e[(t+o)%e.length])}var ct=ae,it=le,G="Tabs",[ut]=q(G,[re]),ie=re(),[dt,z]=ut(G),ue=r.forwardRef((e,t)=>{const{__scopeTabs:n,value:o,onValueChange:a,defaultValue:l,orientation:i="horizontal",dir:s,activationMode:b="automatic",...f}=e,d=ne(s),[p,g]=X({prop:o,onChange:a,defaultProp:l??"",caller:G});return u.jsx(dt,{scope:n,baseId:te(),value:p,onValueChange:g,orientation:i,dir:d,activationMode:b,children:u.jsx(_.div,{dir:d,"data-orientation":i,...f,ref:t})})});ue.displayName=G;var de="TabsList",fe=r.forwardRef((e,t)=>{const{__scopeTabs:n,loop:o=!0,...a}=e,l=z(de,n),i=ie(n);return u.jsx(ct,{asChild:!0,...i,orientation:l.orientation,dir:l.dir,loop:o,children:u.jsx(_.div,{role:"tablist","aria-orientation":l.orientation,...a,ref:t})})});fe.displayName=de;var be="TabsTrigger",pe=r.forwardRef((e,t)=>{const{__scopeTabs:n,value:o,disabled:a=!1,...l}=e,i=z(be,n),s=ie(n),b=he(i.baseId,o),f=ge(i.baseId,o),d=o===i.value;return u.jsx(it,{asChild:!0,...s,focusable:!a,active:d,children:u.jsx(_.button,{type:"button",role:"tab","aria-selected":d,"aria-controls":f,"data-state":d?"active":"inactive","data-disabled":a?"":void 0,disabled:a,id:b,...l,ref:t,onMouseDown:E(e.onMouseDown,p=>{!a&&p.button===0&&p.ctrlKey===!1?i.onValueChange(o):p.preventDefault()}),onKeyDown:E(e.onKeyDown,p=>{[" ","Enter"].includes(p.key)&&i.onValueChange(o)}),onFocus:E(e.onFocus,()=>{const p=i.activationMode!=="manual";!d&&!a&&p&&i.onValueChange(o)})})})});pe.displayName=be;var ve="TabsContent",me=r.forwardRef((e,t)=>{const{__scopeTabs:n,value:o,forceMount:a,children:l,...i}=e,s=z(ve,n),b=he(s.baseId,o),f=ge(s.baseId,o),d=o===s.value,p=r.useRef(d);return r.useEffect(()=>{const g=requestAnimationFrame(()=>p.current=!1);return()=>cancelAnimationFrame(g)},[]),u.jsx(ee,{present:a||d,children:({present:g})=>u.jsx(_.div,{"data-state":d?"active":"inactive","data-orientation":s.orientation,role:"tabpanel","aria-labelledby":b,hidden:!g,id:f,tabIndex:0,...i,ref:t,style:{...e.style,animationDuration:p.current?"0s":void 0},children:g&&l})})});me.displayName=ve;function he(e,t){return`${e}-trigger-${t}`}function ge(e,t){return`${e}-content-${t}`}var ft=ue,bt=fe,pt=pe,vt=me;const mt="_Root_64k8l_1",ht="_ListContainer_64k8l_9",gt="_ListScrollWrapper_64k8l_13",Ct="_List_64k8l_9",Tt="_isNotFilled_64k8l_30",yt="_Trigger_64k8l_30",xt="_Underline_64k8l_64",wt="_Content_64k8l_76",St="_Chevron_64k8l_86",Rt="_ChevronLeft_64k8l_107",It="_ChevronRight_64k8l_112",I={Root:mt,ListContainer:ht,ListScrollWrapper:gt,List:Ct,isNotFilled:Tt,Trigger:yt,Underline:xt,Content:wt,Chevron:St,ChevronLeft:Rt,ChevronRight:It},Ce=({tabs:e,defaultValue:t,ariaLabel:n,className:o,fullWidth:a=!1})=>{const[l,i]=r.useState(t||e.find(c=>!c.disabled)?.value||e[0]?.value),s=r.useRef(null),[b,f]=r.useState(!1),[d,p]=r.useState(!1),[g,C]=r.useState({left:0,width:0}),y=r.useCallback(()=>{const c=s.current;if(c){const{scrollWidth:v,clientWidth:T,scrollLeft:m}=c,h=Math.ceil(m)>=v-T-1;f(m>0),p(!h&&v>T)}},[]);r.useEffect(()=>{const c=s.current;if(!c)return;const v=c.querySelector('[data-state="active"]');v&&C({left:v.offsetLeft,width:v.offsetWidth}),y()},[l,e,y]),r.useEffect(()=>{const c=s.current;if(!c)return;const v=()=>{y(),c&&c.style.setProperty("--scroll-left",`${c.scrollLeft}px`)};v();const T=new ResizeObserver(v);return T.observe(c),c.addEventListener("scroll",v,{passive:!0}),()=>{T.disconnect(),c.removeEventListener("scroll",v)}},[e,y]);const x=c=>{const v=s.current;if(v){const T=Array.from(v.children);let m;if(c==="right"?m=T.find(h=>{const S=h.getBoundingClientRect(),R=v.getBoundingClientRect();return S.right>R.right||S.left>R.right}):m=[...T].reverse().find(h=>{const S=h.getBoundingClientRect(),R=v.getBoundingClientRect();return S.left<R.left||S.right<R.left}),m){const h=m.offsetLeft-v.scrollLeft-(v.clientWidth-m.clientWidth)/2;v.scrollBy({left:h,behavior:"smooth"})}else{const h=v.clientWidth*.8;v.scrollBy({left:c==="left"?-h:h,behavior:"smooth"})}}};return u.jsxs(ft,{className:j(I.Root,o),value:l,onValueChange:i,children:[u.jsxs("div",{className:I.ListContainer,children:[b&&u.jsx("button",{className:j(I.Chevron,I.ChevronLeft),onClick:()=>x("left"),"aria-label":"Scroll tabs left",children:u.jsx(Ee,{})}),u.jsx("div",{ref:s,className:I.ListScrollWrapper,children:u.jsxs(bt,{className:j(I.List,{[I.isNotFilled]:!a}),"aria-label":n,children:[e.map(c=>u.jsx(pt,{className:I.Trigger,value:c.value,disabled:c.disabled,children:c.label},c.value)),u.jsx("div",{className:I.Underline,style:{width:g.width,"--underline-left":`${g.left}px`}})]})}),d&&u.jsx("button",{className:j(I.Chevron,I.ChevronRight),onClick:()=>x("right"),"aria-label":"Scroll tabs right",children:u.jsx(Re,{})})]}),e.map(c=>u.jsx(vt,{className:I.Content,value:c.value,children:c.content},c.value))]})};Ce.__docgenInfo={description:"",methods:[],displayName:"Tabs",props:{tabs:{required:!0,tsType:{name:"Array",elements:[{name:"TabItem"}],raw:"TabItem[]"},description:"An array of tab objects, each containing a value, label, and content."},defaultValue:{required:!1,tsType:{name:"string"},description:"The value of the tab that should be active by default."},ariaLabel:{required:!1,tsType:{name:"string"},description:"An accessible label for the tab list."},className:{required:!1,tsType:{name:"string"},description:"Additional classes to add to the Tabs component."},fullWidth:{required:!1,tsType:{name:"boolean"},description:"When true, tabs will fill the available width.",defaultValue:{value:"false",computed:!1}}}};const Ot={title:"Molecules/Tabs",component:Ce,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{tabs:{control:"object",description:"An array of tab objects, each containing a value, label, and content."},defaultValue:{control:"text",description:"The value of the tab that should be active by default."},ariaLabel:{control:"text",description:"An accessible label for the tab list."},className:{control:"text",description:"Additional classes to add to the Tabs component."},fullWidth:{control:"boolean",description:"When true, tabs will fill the available width."}}},P={args:{tabs:[{value:"tab1",label:"Account",content:"Make changes to your account here."},{value:"tab2",label:"Password",content:"Change your password here."},{value:"tab3",label:"Advanced",content:"Advanced settings and options."}],defaultValue:"tab1",ariaLabel:"Manage your account settings"}},k={args:{tabs:[{value:"tab1",label:"Account",content:"Make changes to your account here."},{value:"tab2",label:"Password",content:"Change your password here."}],defaultValue:"tab1",ariaLabel:"Manage your account settings",fullWidth:!0}},O={args:{tabs:[{value:"fruits",label:"Fruits",content:u.jsxs("div",{children:[u.jsx("p",{children:"Apples, Bananas, Oranges"}),u.jsx("p",{children:"Rich in vitamins and fiber."})]})},{value:"vegetables",label:"Vegetables",content:u.jsxs("div",{children:[u.jsx("p",{children:"Carrots, Spinach, Broccoli"}),u.jsx("p",{children:"Great for a healthy diet."})]})}],defaultValue:"vegetables",ariaLabel:"Categories of healthy food"}},D={args:{tabs:[{value:"tabA",label:"Tab A",content:"Content for Tab A."},{value:"tabB",label:"Tab B",content:"Content for Tab B."},{value:"tabC",label:"Tab C",content:"Content for Tab C."},{value:"tabD",label:"Tab D",content:"Content for Tab D."},{value:"tabE",label:"Tab E",content:"Content for Tab E."},{value:"tabF",label:"Tab F",content:"Content for Tab F."},{value:"tabG",label:"Tab G",content:"Content for Tab G."},{value:"tabH",label:"Tab H",content:"Content for Tab H."},{value:"tabI",label:"Tab I",content:"Content for Tab I."},{value:"tabJ",label:"Tab J",content:"Content for Tab J."},{value:"tabK",label:"Tab K",content:"Content for Tab K."},{value:"tabL",label:"Tab L",content:"Content for Tab L."},{value:"tabM",label:"Tab M",content:"Content for Tab M."},{value:"tabN",label:"Tab N",content:"Content for Tab N."}],defaultValue:"tabC",ariaLabel:"Multiple tabs example"}},V={args:{tabs:[{value:"onlyTab",label:"Only Tab",content:"This is the content for the single tab."}],defaultValue:"onlyTab",ariaLabel:"Single tab example"}},W={args:{tabs:[{value:"tab1",label:u.jsxs("span",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[u.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[u.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),u.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),"Account"]}),content:"Make changes to your account here."},{value:"tab2",label:u.jsxs("span",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[u.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[u.jsx("path",{d:"M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z"}),u.jsx("circle",{cx:"16.5",cy:"7.5",r:".5"})]}),"Password"]}),content:"Change your password here."},{value:"tab3",label:u.jsxs("span",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[u.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[u.jsx("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),u.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),"Settings"]}),content:"Advanced settings and options."}],defaultValue:"tab1",ariaLabel:"Manage your account settings"}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      value: 'tab1',
      label: 'Account',
      content: 'Make changes to your account here.'
    }, {
      value: 'tab2',
      label: 'Password',
      content: 'Change your password here.'
    }, {
      value: 'tab3',
      label: 'Advanced',
      content: 'Advanced settings and options.'
    }],
    defaultValue: 'tab1',
    ariaLabel: 'Manage your account settings'
  }
}`,...P.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      value: 'tab1',
      label: 'Account',
      content: 'Make changes to your account here.'
    }, {
      value: 'tab2',
      label: 'Password',
      content: 'Change your password here.'
    }],
    defaultValue: 'tab1',
    ariaLabel: 'Manage your account settings',
    fullWidth: true
  }
}`,...k.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      value: 'fruits',
      label: 'Fruits',
      content: <div>
            <p>Apples, Bananas, Oranges</p>
            <p>Rich in vitamins and fiber.</p>
          </div>
    }, {
      value: 'vegetables',
      label: 'Vegetables',
      content: <div>
            <p>Carrots, Spinach, Broccoli</p>
            <p>Great for a healthy diet.</p>
          </div>
    }],
    defaultValue: 'vegetables',
    ariaLabel: 'Categories of healthy food'
  }
}`,...O.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      value: 'tabA',
      label: 'Tab A',
      content: 'Content for Tab A.'
    }, {
      value: 'tabB',
      label: 'Tab B',
      content: 'Content for Tab B.'
    }, {
      value: 'tabC',
      label: 'Tab C',
      content: 'Content for Tab C.'
    }, {
      value: 'tabD',
      label: 'Tab D',
      content: 'Content for Tab D.'
    }, {
      value: 'tabE',
      label: 'Tab E',
      content: 'Content for Tab E.'
    }, {
      value: 'tabF',
      label: 'Tab F',
      content: 'Content for Tab F.'
    }, {
      value: 'tabG',
      label: 'Tab G',
      content: 'Content for Tab G.'
    }, {
      value: 'tabH',
      label: 'Tab H',
      content: 'Content for Tab H.'
    }, {
      value: 'tabI',
      label: 'Tab I',
      content: 'Content for Tab I.'
    }, {
      value: 'tabJ',
      label: 'Tab J',
      content: 'Content for Tab J.'
    }, {
      value: 'tabK',
      label: 'Tab K',
      content: 'Content for Tab K.'
    }, {
      value: 'tabL',
      label: 'Tab L',
      content: 'Content for Tab L.'
    }, {
      value: 'tabM',
      label: 'Tab M',
      content: 'Content for Tab M.'
    }, {
      value: 'tabN',
      label: 'Tab N',
      content: 'Content for Tab N.'
    }],
    defaultValue: 'tabC',
    ariaLabel: 'Multiple tabs example'
  }
}`,...D.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      value: 'onlyTab',
      label: 'Only Tab',
      content: 'This is the content for the single tab.'
    }],
    defaultValue: 'onlyTab',
    ariaLabel: 'Single tab example'
  }
}`,...V.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      value: 'tab1',
      label: <span style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            Account
          </span>,
      content: 'Make changes to your account here.'
    }, {
      value: 'tab2',
      label: <span style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z" /><circle cx="16.5" cy="7.5" r=".5" /></svg>
            Password
          </span>,
      content: 'Change your password here.'
    }, {
      value: 'tab3',
      label: <span style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>
            Settings
          </span>,
      content: 'Advanced settings and options.'
    }],
    defaultValue: 'tab1',
    ariaLabel: 'Manage your account settings'
  }
}`,...W.parameters?.docs?.source}}};const Dt=["Default","FullWidth","WithDifferentContent","ManyTabs","SingleTab","WithIcons"];export{P as Default,k as FullWidth,D as ManyTabs,V as SingleTab,O as WithDifferentContent,W as WithIcons,Dt as __namedExportsOrder,Ot as default};
