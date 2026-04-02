import{j as r}from"./jsx-runtime-BUtEPnPf.js";import"./iframe-Bx2A_XX5.js";import"./preload-helper-PPVm8Dsz.js";const g=`/* ==========================================================================
   Design Tokens
   ========================================================================== */

:root {
  /*
   * ========================================================================
   * 1. PRIMITIVE TOKENS
   *
   * These are the raw, context-agnostic values of our design language.
   * They should not be used directly in components.
   * ========================================================================
   */

  /* Primitives: Grayscale Palette */
  --color-gray-1: #fbfdfd;
  --color-gray-2: #f7fafb;
  --color-gray-3: #edf1f4;
  --color-gray-4: #e3e9ed;
  --color-gray-5: #dbe2e7;
  --color-gray-6: #d2dbe0;
  --color-gray-7: #c6d1d7;
  --color-gray-8: #b0bec7;
  --color-gray-9: #839099;
  --color-gray-10: #6C787F;
  --color-gray-11: #555f65;
  --color-gray-12: #2d3840;

  /* Primitives: Brand Palette (Pink, from Radix) */
  --color-pink-1: #fffcfd;
  --color-pink-2: #fef7f9;
  --color-pink-3: #feeaf0;
  --color-pink-4: #fcdde7;
  --color-pink-5: #f7cfdc;
  --color-pink-6: #f0c0d0;
  --color-pink-7: #e7aec1;
  --color-pink-8: #dd96af;
  --color-pink-9: #9e0059;
  --color-pink-10: #8b004a;
  --color-pink-11: #c03275;
  --color-pink-12: #601b3a;

  /* Primitives: Blue Palette */
  --color-blue-1: #fbfdff;
  --color-blue-2: #f5f9ff;
  --color-blue-3: #e9f3ff;
  --color-blue-4: #d9ecff;
  --color-blue-5: #c7e2ff;
  --color-blue-6: #b1d5ff;
  --color-blue-7: #97c3ff;
  --color-blue-8: #6faaff;
  --color-blue-9: #007aff;
  --color-blue-10: #006cf0;
  --color-blue-11: #0068eb;
  --color-blue-12: #04316a;

  /* Primitives: Green Palette */
  --color-green-1: #fafefc;
  --color-green-2: #f4fbf7;
  --color-green-3: #e3f7ed;
  --color-green-4: #d2f2e2;
  --color-green-5: #bfead5;
  --color-green-6: #a9dec5;
  --color-green-7: #8cceb0;
  --color-green-8: #60ba94;
  --color-green-9: #067a57;
  --color-green-10: #006c4a;
  --color-green-11: #0b7c59;
  --color-green-12: #1f3f32;

  /* Primitives: Red Palette */
  --color-red-1: #fffcfc;
  --color-red-2: #fff8f7;
  --color-red-3: #fdecda;
  --color-red-4: #ffddd9;
  --color-red-5: #ffcfca;
  --color-red-6: #f9c0ba;
  --color-red-7: #f0aca6;
  --color-red-8: #dd9794;
  --color-red-9: #c73a3a;
  --color-red-10: #b7292d;
  --color-red-11: #c73a3a;
  --color-red-12: #611e1c;

  /* Primitives: Orange Palette */
  --color-orange-1: #fefcfb;
  --color-orange-2: #fff7ee;
  --color-orange-3: #ffedd6;
  --color-orange-4: #ffdeb2;
  --color-orange-5: #ffd298;
  --color-orange-6: #ffc68e;
  --color-orange-7: #eeb57d;
  --color-orange-8: #e09e5a;
  --color-orange-9: #d68100;
  --color-orange-10: #c97500;
  --color-orange-11: #b46500;
  --color-orange-12: #A85F00;

  /* Primitives: White */
  --color-white: #ffffff;

  /*
   * ========================================================================
   * 2. SEMANTIC TOKENS
   *
   * These tokens give purpose to the primitive values. Components should
   * consume these tokens instead of primitives.
   * ========================================================================
   */


  /* Semantic: Brand & UI Colors */
  --color-brand-primary: var(--color-pink-9);
  --color-brand-primary-hover: var(--color-pink-10);
  --color-brand-secondary: var(--color-gray-12);
  --color-brand-light: var(--color-pink-2);

  /* Semantic: Text Colors */
  --color-text-primary: var(--color-gray-12);
  --color-text-secondary: var(--color-gray-11);
  --color-text-subtle: var(--color-gray-10);
  --color-text-on-primary: var(--color-white);
  --color-text-link: var(--color-text-primary);
  --color-text-link-alt: var(--color-brand-primary);
  --color-text-link-underlined: var(--color-brand-primary);
  --color-text-link-hover: var(--color-brand-primary-hover);
  --color-text-danger: var(--color-danger-primary);
  --color-text-success: var(--color-success-primary);

  /* Semantic: Background Colors */
  --color-background-page: var(--color-gray-2);
  --color-background-surface: var(--color-white);
  --color-background-surface-alt: var(--color-gray-3);
  --color-background-disabled: var(--color-gray-4);
  --color-background-danger: var(--color-danger-secondary);
  --color-background-warning: var(--color-warning-secondary);
  --color-background-success: var(--color-success-secondary);
  --color-background-info: var(--color-info-secondary);
  --color-background-dark-grey: var(--color-gray-12);
  
  /* Semantic: Border & Separator Colors */
  --color-border-input: var(--color-gray-7);
  --color-border-input-hover: var(--color-gray-8);
  --color-border-focus: var(--color-info-primary);
  --color-ring-focus: var(--color-info-primary);
  --color-border-subtle: var(--color-gray-5);
  --color-border-danger: var(--color-danger-primary);
  --color-divider: var(--color-gray-7);

  /* Semantic: Status & UI Colors */
  --color-danger-primary: var(--color-red-9);
  --color-danger-aa-contrast: var(--color-red-11);
  --color-danger-secondary: var(--color-red-2);
  --color-success-primary: var(--color-green-9);
  --color-success-aa-contrast: var(--color-green-11);
  --color-success-secondary: var(--color-green-2);
  --color-warning-primary: var(--color-orange-9);
  --color-warning-aa-contrast: var(--color-orange-12);
  --color-warning-secondary: var(--color-orange-2);
  --color-info-primary: var(--color-blue-9);
  --color-info-aa-contrast: var(--color-blue-11);
  --color-info-secondary: var(--color-blue-2);

  /* Semantic: Sizing & Spacing */
  --space-1: 0.25rem; /* 4px */
  --space-2: 0.5rem;  /* 8px */
  --space-3: 1rem;    /* 16px */
  --space-4: 1.5rem;  /* 24px */
  --space-5: 2rem;    /* 32px */
  --space-6: 3rem;    /* 48px */
  --space-7: 4rem;    /* 64px */
  --space-8: 6rem;    /* 96px */

  /* Semantic: Borders & Radii */
  --radius-lg: 1rem; /* 16px */
  --radius-md: 0.5rem; /* 8px */
  --radius-sm: 0.25rem;

  /* Semantic: Typography */
  --font-family-sans: "Arial", "Helvetica", sans-serif;

  /* Semantic: Shadows */
  --shadow-card: rgba(0, 0, 0, 0.04) 0 4px 8px -2px,
    rgba(0, 0, 0, 0.08) 0 2px 4px -2px;

  /* Semantic: Transitions */
  --transition-easing-standard: cubic-bezier(0.4, 0, 0.2, 1);
}`,u="_transitionDemoContainer_1ilij_1",f="_transitionDemoBox_1ilij_12",d={transitionDemoContainer:u,transitionDemoBox:f},x=i=>{const n={colors:{primitive:[{groupName:"Grayscale Palette",tokens:[]},{groupName:"Brand Palette",tokens:[]},{groupName:"Blue Palette",tokens:[]},{groupName:"Green Palette",tokens:[]},{groupName:"Red Palette",tokens:[]},{groupName:"Orange Palette",tokens:[]}],semantic:[{groupName:"Brand & UI Colours",tokens:[]},{groupName:"Text Colours",tokens:[]},{groupName:"Background Colours",tokens:[]},{groupName:"Border & Separator Colours",tokens:[]},{groupName:"Danger & Error Status Colours",tokens:[]},{groupName:"Warning Status Colours",tokens:[]},{groupName:"Success Status Colours",tokens:[]},{groupName:"Info & Help Colours",tokens:[]},{groupName:"Other UI Colours",tokens:[]}]},spacing:[],radii:[],shadows:[],typography:[],transitions:[]},o=(e,a)=>{const s=parseInt(e.name.split("-").pop()||"0",10),m=parseInt(a.name.split("-").pop()||"0",10);return s-m},t=/(--[\w-]+):\s*([\s\S]+?);/g;let c;for(;(c=t.exec(i))!==null;){const[,e,a]=c,s={name:e,value:a};e.startsWith("--color-")?e.startsWith("--color-gray-")?n.colors.primitive[0].tokens.push(s):e.startsWith("--color-pink-")?n.colors.primitive[1].tokens.push(s):e.startsWith("--color-blue-")?n.colors.primitive[2].tokens.push(s):e.startsWith("--color-green-")?n.colors.primitive[3].tokens.push(s):e.startsWith("--color-red-")?n.colors.primitive[4].tokens.push(s):e.startsWith("--color-orange-")?n.colors.primitive[5].tokens.push(s):e.startsWith("--color-brand-")?n.colors.semantic[0].tokens.push(s):e.startsWith("--color-text-")?n.colors.semantic[1].tokens.push(s):e.startsWith("--color-background-")?n.colors.semantic[2].tokens.push(s):e.startsWith("--color-border-")||e.startsWith("--color-separator-")||e.startsWith("--color-ring-")?n.colors.semantic[3].tokens.push(s):e.startsWith("--color-danger-")?n.colors.semantic[4].tokens.push(s):e.startsWith("--color-warning-")?n.colors.semantic[5].tokens.push(s):e.startsWith("--color-success-")?n.colors.semantic[6].tokens.push(s):e.startsWith("--color-info-")?n.colors.semantic[7].tokens.push(s):n.colors.semantic[8].tokens.push(s):e.startsWith("--space-")?n.spacing.push(s):e.startsWith("--radius-")?n.radii.push(s):e.startsWith("--shadow-")?n.shadows.push(s):e.startsWith("--font-")?n.typography.push(s):e.startsWith("--transition-")&&n.transitions.push(s)}return n.colors.primitive[0].tokens.sort(o),n.colors.primitive[1].tokens.sort(o),n.colors.primitive[2].tokens.sort(o),n.colors.primitive[3].tokens.sort(o),n.colors.primitive[4].tokens.sort(o),n.colors.primitive[5].tokens.sort(o),n.colors.semantic.forEach(e=>e.tokens.sort((a,s)=>a.name.localeCompare(s.name))),n.spacing.sort(o),n.radii.sort((e,a)=>e.name.localeCompare(a.name)),n.shadows.sort((e,a)=>e.name.localeCompare(a.name)),n.typography.sort((e,a)=>e.name.localeCompare(a.name)),n.transitions.sort((e,a)=>e.name.localeCompare(a.name)),n},p=()=>{const i=x(g),n={1:`Usage: Backgrounds
Pairs with: Steps 11, 12 text`,2:`Usage: Backgrounds
Pairs with: Steps 11, 12 text`,3:`Usage: Interactive components
Pairs with: Steps 11, 12 text`,4:`Usage: Interactive components
Pairs with: Steps 11, 12 labels`,5:`Usage: Interactive components
Pairs with: Steps 12 labels`,6:`Usage: Borders and separators
Pairs with: Steps 1-5 backgrounds`,7:`Usage: Borders and separators
Pairs with: Steps 11, 12 labels`,8:`Usage: Borders, focus rings
Pairs with: Steps 11, 12 labels`,9:`Usage: Solid backgrounds, buttons
Pairs with: White text`,10:`Usage: Solid backgrounds, buttons
Pairs with: White text`,11:`Usage: Secondary texts and links
Pairs with: Background colours`,12:`Usage: High-contrast text
Pairs with: Background colours`};return r.jsxs("div",{style:{fontFamily:"var(--font-family-sans)",padding:"20px",color:"var(--color-text-primary)"},children:[r.jsx("h1",{children:"Design Tokens"}),r.jsx("p",{children:"These are the foundational design values for our UI components."}),r.jsxs("section",{style:{marginBottom:"40px"},children:[r.jsx("h2",{children:"Colours"}),r.jsxs("div",{style:{paddingLeft:"20px"},children:[r.jsx("h3",{children:"Primitive Tokens"}),i.colors.primitive.filter(o=>o.tokens.length>0).map(o=>r.jsxs("div",{style:{marginBottom:"24px"},children:[r.jsx("h4",{style:{marginTop:0,borderBottom:"1px solid var(--color-border-subtle)",paddingBottom:"8px"},children:o.groupName}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))",gap:"16px"},children:o.tokens.map(t=>{const e=o.groupName.includes("Palette")?parseInt(t.name.split("-").pop()||"0",10):0;let a=n[e];return o.groupName==="Grayscale Palette"&&(e===8?a=`Usage: Borders, focus rings and disabled text
Pairs with: Steps 11, 12 labels`:(e===9||e===10)&&(a=`Usage: Solid backgrounds, buttons and disabled text
Pairs with: White text`)),o.groupName.includes("Orange")&&(e===9||e===10)&&(a+=" (not AA-compliant)"),r.jsxs("div",{style:{border:"1px solid var(--color-border-subtle)",borderRadius:"var(--radius-sm)",overflow:"hidden",display:"flex",flexDirection:"column"},children:[r.jsx("div",{style:{width:"100%",height:"80px",backgroundColor:t.value,borderBottom:"1px solid var(--color-border-subtle)"}}),r.jsxs("div",{style:{padding:"8px",flexGrow:1,display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[r.jsxs("div",{children:[r.jsx("div",{style:{fontSize:"12px",color:"var(--color-text-subtle)"},children:t.name}),r.jsx("div",{style:{fontSize:"14px",fontWeight:"bold",wordBreak:"break-all"},children:t.value})]}),a&&r.jsx("div",{style:{marginTop:"8px",paddingTop:"8px",borderTop:"1px solid var(--color-border-subtle)",fontSize:"11px",color:"var(--color-text-secondary)",whiteSpace:"pre-wrap"},children:a})]})]},t.name)})})]},o.groupName)),r.jsx("h3",{children:"Semantic Tokens"}),i.colors.semantic.filter(o=>o.tokens.length>0).map(o=>r.jsxs("div",{style:{marginBottom:"24px"},children:[r.jsx("h4",{style:{marginTop:0,borderBottom:"1px solid var(--color-border-subtle)",paddingBottom:"8px"},children:o.groupName}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))",gap:"16px"},children:o.tokens.map(t=>r.jsxs("div",{style:{border:"1px solid var(--color-border-subtle)",borderRadius:"var(--radius-sm)",overflow:"hidden"},children:[r.jsx("div",{style:{width:"100%",height:"80px",backgroundColor:`var(${t.name})`,borderBottom:"1px solid var(--color-border-subtle)"}}),r.jsxs("div",{style:{padding:"8px"},children:[r.jsx("div",{style:{fontSize:"12px",color:"var(--color-text-subtle)"},children:t.name}),r.jsx("div",{style:{fontSize:"14px",fontWeight:"bold",wordBreak:"break-all"},children:t.value})]})]},t.name))})]},o.groupName))]})]}),r.jsxs("section",{style:{marginBottom:"40px"},children:[r.jsx("h2",{children:"Spacing"}),r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:i.spacing.map(o=>r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"16px"},children:[r.jsxs("div",{style:{width:"150px",fontSize:"12px",color:"var(--color-text-subtle)"},children:[o.name," (",o.value,")"]}),r.jsx("div",{style:{width:o.value,height:"24px",backgroundColor:"var(--color-brand-primary)"}})]},o.name))})]}),r.jsxs("section",{style:{marginBottom:"40px"},children:[r.jsx("h2",{children:"Radii"}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(150px, 1fr))",gap:"16px"},children:i.radii.map(o=>r.jsxs("div",{style:{border:"1px solid var(--color-border-subtle)",borderRadius:"var(--radius-sm)",padding:"8px"},children:[r.jsx("div",{style:{width:"60px",height:"60px",backgroundColor:"var(--color-brand-light)",border:"2px solid var(--color-brand-primary)",borderRadius:o.value,marginBottom:"8px"}}),r.jsx("div",{style:{fontSize:"12px",color:"var(--color-text-subtle)"},children:o.name}),r.jsx("div",{style:{fontSize:"14px",fontWeight:"bold"},children:o.value})]},o.name))})]}),r.jsxs("section",{style:{marginBottom:"40px"},children:[r.jsx("h2",{children:"Shadows"}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(250px, 1fr))",gap:"16px"},children:i.shadows.map(o=>r.jsxs("div",{style:{borderRadius:"var(--radius-md)",padding:"16px",boxShadow:o.value},children:[r.jsx("div",{style:{fontSize:"12px",color:"var(--color-text-subtle)"},children:o.name}),r.jsx("div",{style:{fontSize:"14px",fontWeight:"bold",wordBreak:"break-all"},children:o.value})]},o.name))})]}),r.jsxs("section",{style:{marginBottom:"40px"},children:[r.jsx("h2",{children:"Transitions"}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(250px, 1fr))",gap:"16px"},children:i.transitions.map(o=>r.jsxs("div",{style:{borderRadius:"var(--radius-md)",padding:"16px",border:"1px solid var(--color-border-subtle)"},children:[r.jsx("div",{style:{fontSize:"12px",color:"var(--color-text-subtle)"},children:o.name}),r.jsx("div",{style:{fontSize:"14px",fontWeight:"bold",wordBreak:"break-all"},children:o.value}),r.jsx("div",{className:d.transitionDemoContainer,children:r.jsx("div",{className:d.transitionDemoBox,style:{"--easing":o.value}})}),r.jsx("div",{style:{fontSize:"11px",color:"var(--color-text-subtle)",textAlign:"center",marginTop:"4px"},children:"Hover to preview"})]},o.name))})]})]})};p.__docgenInfo={description:"",methods:[],displayName:"DesignTokensDisplay"};const y={title:"Design System/Design Tokens",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"]},l={args:{}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...l.parameters?.docs?.source}}};const k=["Overview"];export{l as Overview,k as __namedExportsOrder,y as default};
