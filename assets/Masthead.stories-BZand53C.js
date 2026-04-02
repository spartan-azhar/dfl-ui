import{j as e}from"./jsx-runtime-BUtEPnPf.js";import{r}from"./iframe-Bx2A_XX5.js";import{M as b}from"./MastheadBanner-rToJkOq1.js";import{B as h}from"./Button-BNhA7C9G.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./index-D-WXorSd.js";import"./createLucideIcon-3DzXbq--.js";const R="_mastheadContainer_19ji6_1",_="_masthead_19ji6_1",j="_brand_19ji6_20",v="_content_19ji6_25",x="_toolbar_19ji6_30",s={mastheadContainer:R,masthead:_,brand:j,content:v,toolbar:x},c=r.forwardRef(({brand:n,toolbarItems:p,children:f},a)=>{const d=r.useRef(null),l=r.useRef(null),g=r.useCallback(t=>{d.current=t,typeof a=="function"?a(t):a&&(a.current=t)},[a]);return r.useLayoutEffect(()=>{const t=d.current,i=l.current;if(!t||!i)return;const m=()=>{const y=i.offsetHeight;t.style.paddingTop=`${y}px`},u=new ResizeObserver(m);return u.observe(i),m(),()=>u.disconnect()},[]),e.jsxs("header",{ref:g,className:s.mastheadContainer,children:[e.jsx(b,{ref:l}),e.jsxs("div",{className:s.masthead,children:[n&&e.jsx("a",{href:n.href,className:s.brand,children:e.jsx("img",{src:n.src,alt:n.alt})}),e.jsx("div",{className:s.content,children:f}),e.jsx("div",{className:s.toolbar,children:p})]})]})});c.displayName="Masthead";c.__docgenInfo={description:"",methods:[],displayName:"Masthead",props:{brand:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  href: string;
  src: string;
  alt: string;
}`,signature:{properties:[{key:"href",value:{name:"string",required:!0}},{key:"src",value:{name:"string",required:!0}},{key:"alt",value:{name:"string",required:!0}}]}},description:"The brand logo and link."},toolbarItems:{required:!1,tsType:{name:"Array",elements:[{name:"ReactReactNode",raw:"React.ReactNode"}],raw:"React.ReactNode[]"},description:"Items to render in the toolbar section."},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"The content to render in the main section of the masthead."}}};const N=""+new URL("logo-data-for-london-B2jWKYQC.svg",import.meta.url).href,L={title:"Organisms/Masthead",component:c,parameters:{layout:"fullscreen"},tags:["autodocs"]},o={args:{brand:{href:"/",src:N,alt:"Data for London"},toolbarItems:[e.jsx(h,{variant:"primary",size:"sm",children:"Log in"},"1"),e.jsx(h,{variant:"secondary",size:"sm",children:"Sign up"},"2")],children:"Main Content Area"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    brand: {
      href: '/',
      src: logoSvgUrl,
      alt: 'Data for London'
    },
    toolbarItems: [<Button key="1" variant="primary" size="sm">Log in</Button>, <Button key="2" variant="secondary" size="sm">Sign up</Button>],
    children: 'Main Content Area'
  }
}`,...o.parameters?.docs?.source}}};const T=["Default"];export{o as Default,T as __namedExportsOrder,L as default};
