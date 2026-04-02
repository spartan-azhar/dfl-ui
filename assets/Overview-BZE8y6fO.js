import{j as e}from"./jsx-runtime-BUtEPnPf.js";import{useMDXComponents as n}from"./index-CG_58T5b.js";import{M as o}from"./blocks-CI_fJLPP.js";import"./iframe-Bx2A_XX5.js";import"./preload-helper-PPVm8Dsz.js";import"./index-ChrZ7n6m.js";import"./index-DXWqoZyW.js";const t=()=>e.jsx("svg",{viewBox:"0 0 14 14",width:"8px",height:"14px",style:{marginLeft:"4px",display:"inline-block",shapeRendering:"inherit",verticalAlign:"middle",fill:"currentColor","path fill":"currentColor"},children:e.jsx("path",{d:"m11.1 7.35-5.5 5.5a.5.5 0 0 1-.7-.7L10.04 7 4.9 1.85a.5.5 0 1 1 .7-.7l5.5 5.5c.2.2.2.5 0 .7Z"})});function a(s){const i={h1:"h1",p:"p",...n(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Overview"}),`
`,e.jsxs("div",{className:"sb-container",children:[e.jsxs("div",{className:"sb-section-title",children:[e.jsx(i.h1,{id:"data-for-london-pattern-library",children:"Data for London Pattern Library"}),e.jsx(i.p,{children:"Pattern library for the Data for London ecosystem."})]}),e.jsxs("div",{className:"sb-section",children:[e.jsxs("div",{className:"sb-section-item",children:[e.jsx("h4",{className:"sb-section-item-heading",children:"Alert"}),e.jsx("p",{className:"sb-section-item-paragraph",children:"Alert component for callouts and toast notifications."}),e.jsxs("a",{href:"/?path=/docs/molecules-alert--docs",children:["Learn more",e.jsx(t,{})]})]}),e.jsxs("div",{className:"sb-section-item",children:[e.jsx("h4",{className:"sb-section-item-heading",children:"Masthead"}),e.jsx("p",{className:"sb-section-item-paragraph",children:"Masthead component containing Mayor of London and London Assembly logos."}),e.jsxs("a",{href:"/?path=/docs/organisms-masthead--docs",children:["Learn more",e.jsx(t,{})]})]}),e.jsxs("div",{className:"sb-section-item",children:[e.jsx("h4",{className:"sb-section-item-heading",children:"Button"}),e.jsx("p",{className:"sb-section-item-paragraph",children:"Button component for calls to action and links."}),e.jsxs("a",{href:"/?path=/docs/atoms-button--docs",children:["Learn more",e.jsx(t,{})]})]})]}),e.jsxs("div",{className:"sb-section",children:[e.jsxs("div",{className:"sb-section-item",children:[e.jsx("h4",{className:"sb-section-item-heading",children:"Tabs"}),e.jsx("p",{className:"sb-section-item-paragraph",children:"A set of layered sections of content, known as tab panels, that are displayed one at a time."}),e.jsxs("a",{href:"/?path=/docs/molecules-tabs--docs",children:["Learn more",e.jsx(t,{})]})]}),e.jsxs("div",{className:"sb-section-item",children:[e.jsx("h4",{className:"sb-section-item-heading",children:"Breadcrumbs"}),e.jsx("p",{className:"sb-section-item-paragraph",children:"A secondary navigation method that shows where users are in an application, to help them navigate more efficiently."}),e.jsxs("a",{href:"/?path=/docs/molecules-tabs--docs",children:["Learn more",e.jsx(t,{})]})]}),e.jsxs("div",{className:"sb-section-item",children:[e.jsx("h4",{className:"sb-section-item-heading",children:"Spinner"}),e.jsx("p",{className:"sb-section-item-paragraph",children:"An animated graphical icon that tells users a process is happening in the background, providing a visual cue for an indeterminate wait."}),e.jsxs("a",{href:"/?path=/docs/molecules-tabs--docs",children:["Learn more",e.jsx(t,{})]})]})]})]}),`
`,e.jsx("style",{children:`
.sb-container {
  margin-bottom: 48px;
}

.sb-section {
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 20px;
}

img {
  object-fit: cover;
}

.sb-section-title {
  margin-bottom: 32px;
}

.sb-section a:not(h1 a, h2 a, h3 a) {
  font-size: 14px;
}

.sb-section-item, .sb-grid-item {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.sb-section-item-heading {
  padding-top: 20px !important;
  padding-bottom: 5px !important;
  margin: 0 !important;
}
.sb-section-item-paragraph {
  margin: 0;
  padding-bottom: 10px;
}

.sb-chevron {
  margin-left: 5px;
}

.sb-features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-gap: 32px 20px;
}

.sb-socials {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.sb-socials p {
  margin-bottom: 10px;
}

.sb-explore-image {
  max-height: 32px;
  align-self: flex-start;
}

.sb-addon {
  width: 100%;
  display: flex;
  align-items: center;
  position: relative;
  background-color: #EEF3F8;
  border-radius: 5px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  background: #EEF3F8;
  height: 180px;
  margin-bottom: 48px;
  overflow: hidden;
}

.sb-addon-text {
  padding-left: 48px;
  max-width: 240px;
}

.sb-addon-text h4 {
  padding-top: 0px;
}

.sb-addon-img {
  position: absolute;
  left: 345px;
  top: 0;
  height: 100%;
  width: 200%;
  overflow: hidden;
}

.sb-addon-img img {
  width: 650px;
  transform: rotate(-15deg);
  margin-left: 40px;
  margin-top: -72px;
  box-shadow: 0 0 1px rgba(255, 255, 255, 0);
  backface-visibility: hidden;
}

@media screen and (max-width: 800px) {
  .sb-addon-img {
    left: 300px;
  }
}

@media screen and (max-width: 600px) {
  .sb-section {
    flex-direction: column;
  }

  .sb-features-grid {
    grid-template-columns: repeat(1, 1fr);
  }

  .sb-socials {
    grid-template-columns: repeat(2, 1fr);
  }

  .sb-addon {
    height: 280px;
    align-items: flex-start;
    padding-top: 32px;
    overflow: hidden;
  }

  .sb-addon-text {
    padding-left: 24px;
  }

  .sb-addon-img {
    right: 0;
    left: 0;
    top: 130px;
    bottom: 0;
    overflow: hidden;
    height: auto;
    width: 124%;
  }

  .sb-addon-img img {
    width: 1200px;
    transform: rotate(-12deg);
    margin-left: 0;
    margin-top: 48px;
    margin-bottom: -40px;
    margin-left: -24px;
  }
}
`})]})}function x(s={}){const{wrapper:i}={...n(),...s.components};return i?e.jsx(i,{...s,children:e.jsx(a,{...s})}):a(s)}export{t as RightArrow,x as default};
