import{j as e}from"./jsx-runtime-Bhbk35e1.js";import{r as s}from"./iframe-Cqxs6s-6.js";import{M as f}from"./MastheadBanner-DwZIGOle.js";import{B as l}from"./Button-C29jpdnb.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./index-CEUgQ-Ei.js";import"./createLucideIcon-DakSeKXh.js";const g="_mastheadContainer_1uvjy_1",y="_masthead_1uvjy_1",v="_brand_1uvjy_19",b="_content_1uvjy_24",_="_toolbar_1uvjy_29",t={mastheadContainer:g,masthead:y,brand:v,content:b,toolbar:_},u=({brand:r,toolbarItems:h,children:p})=>{const o=s.useRef(null),i=s.useRef(null);return s.useLayoutEffect(()=>{const c=o.current,n=i.current;if(!c||!n)return;const d=()=>{c.style.setProperty("--masthead-banner-height",`${n.offsetHeight}px`)},m=new ResizeObserver(d);return m.observe(n),d(),()=>m.disconnect()},[]),e.jsxs("header",{ref:o,className:t.mastheadContainer,children:[e.jsx(f,{ref:i}),e.jsxs("div",{className:t.masthead,children:[r&&e.jsx("a",{href:r.href,className:t.brand,children:e.jsx("img",{src:r.src,alt:r.alt})}),e.jsx("div",{className:t.content,children:p}),e.jsx("div",{className:t.toolbar,children:h})]})]})};u.__docgenInfo={description:"",methods:[],displayName:"Masthead",props:{brand:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  href: string;
  src: string;
  alt: string;
}`,signature:{properties:[{key:"href",value:{name:"string",required:!0}},{key:"src",value:{name:"string",required:!0}},{key:"alt",value:{name:"string",required:!0}}]}},description:"The brand logo and link."},toolbarItems:{required:!1,tsType:{name:"Array",elements:[{name:"ReactReactNode",raw:"React.ReactNode"}],raw:"React.ReactNode[]"},description:"Items to render in the toolbar section."},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"The content to render in the main section of the masthead."}}};const j=""+new URL("logo-data-for-london-B2jWKYQC.svg",import.meta.url).href,w={title:"Organisms/Masthead",component:u,parameters:{layout:"fullscreen"},tags:["autodocs"]},a={args:{brand:{href:"/",src:j,alt:"Data for London"},toolbarItems:[e.jsx(l,{variant:"primary",size:"sm",children:"Log in"},"1"),e.jsx(l,{variant:"secondary",size:"sm",children:"Sign up"},"2")],children:"Main Content Area"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    brand: {
      href: '/',
      src: logoSvgUrl,
      alt: 'Data for London'
    },
    toolbarItems: [<Button key="1" variant="primary" size="sm">Log in</Button>, <Button key="2" variant="secondary" size="sm">Sign up</Button>],
    children: 'Main Content Area'
  }
}`,...a.parameters?.docs?.source}}};const z=["Default"];export{a as Default,z as __namedExportsOrder,w as default};
