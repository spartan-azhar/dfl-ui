import{j as t}from"./jsx-runtime-Bhbk35e1.js";import{A as r}from"./AlertActionCloseButton-COJvzh4z.js";import"./iframe-Cqxs6s-6.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-DakSeKXh.js";const{fn:a}=__STORYBOOK_MODULE_TEST__,d={title:"Atoms/AlertActionCloseButton",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{onClose:{action:"closed"}},args:{onClose:a()}},e={args:{}},s={args:{"aria-label":"Dismiss notification"},render:o=>t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",alignItems:"center"},children:[t.jsx(r,{...o}),t.jsx("p",{style:{fontFamily:"sans-serif",fontSize:"14px",color:"#555"},children:"Inspect to see the aria-label."})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Dismiss notification'
  },
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    alignItems: 'center'
  }}>
      <AlertActionCloseButton {...args} />
      <p style={{
      fontFamily: 'sans-serif',
      fontSize: '14px',
      color: '#555'
    }}>Inspect to see the aria-label.</p>
    </div>
}`,...s.parameters?.docs?.source}}};const u=["Default","WithCustomAriaLabel"];export{e as Default,s as WithCustomAriaLabel,u as __namedExportsOrder,d as default};
