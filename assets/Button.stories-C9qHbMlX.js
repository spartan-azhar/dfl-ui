import{j as h}from"./jsx-runtime-BUtEPnPf.js";import{B as S,a as v,b as L}from"./Button-BNhA7C9G.js";import{C as y}from"./circle-check-_mZMSZ-j.js";import"./iframe-Bx2A_XX5.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./index-D-WXorSd.js";import"./createLucideIcon-3DzXbq--.js";const{fn:k}=__STORYBOOK_MODULE_TEST__,T={title:"Atoms/Button",component:S,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{variant:{control:{type:"select"},options:Object.keys(L)},size:{control:{type:"select"},options:Object.keys(v)},children:{control:"text"},as:{control:"text",description:"The element or component to render as."},isDisabled:{control:"boolean"},isLoading:{control:"boolean"},isBlock:{control:"boolean"},icon:{control:!1}},args:{onClick:k()}},r={args:{variant:"primary",children:"Primary"}},a={args:{variant:"secondary",children:"Secondary"}},e={args:{variant:"tertiary",children:"Tertiary"}},n={args:{variant:"danger",children:"Danger"}},s={args:{variant:"link",children:"Link"}},o={args:{variant:"plain",children:"Plain"}},i={args:{size:"sm",children:"Small"}},t={args:{size:"md",children:"Medium"}},c={args:{size:"lg",children:"Large"}},d={args:{variant:"primary",children:"Disabled",isDisabled:!0}},m={args:{variant:"primary",children:"Loading",isLoading:!0}},l={args:{variant:"primary",children:"Icon Start",icon:h.jsx(y,{}),iconPosition:"start"}},p={args:{variant:"secondary",children:"Icon End",icon:h.jsx(y,{}),iconPosition:"end"}},g={args:{variant:"primary",children:"Rendered as an <a> tag",as:"a",href:"/"}},u={args:{variant:"primary",asChild:!0,children:h.jsx("a",{href:"/",style:{textDecoration:"none"},children:"I am a link inside a Button"})}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: 'Primary'
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    children: 'Secondary'
  }
}`,...a.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'tertiary',
    children: 'Tertiary'
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'danger',
    children: 'Danger'
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'link',
    children: 'Link'
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'plain',
    children: 'Plain'
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    children: 'Small'
  }
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    children: 'Medium'
  }
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    children: 'Large'
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: 'Disabled',
    isDisabled: true
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: 'Loading',
    isLoading: true
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: 'Icon Start',
    icon: <CheckCircle2 />,
    iconPosition: 'start'
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    children: 'Icon End',
    icon: <CheckCircle2 />,
    iconPosition: 'end'
  }
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: 'Rendered as an <a> tag',
    as: 'a',
    href: '/'
  }
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    asChild: true,
    children: <a href="/" style={{
      textDecoration: 'none'
    }}>
        I am a link inside a Button
      </a>
  }
}`,...u.parameters?.docs?.source}}};const z=["Primary","Secondary","Tertiary","Danger","Link","Plain","Small","Medium","Large","Disabled","Loading","WithIconStart","WithIconEnd","AsLink","AsChild"];export{u as AsChild,g as AsLink,n as Danger,d as Disabled,c as Large,s as Link,m as Loading,t as Medium,o as Plain,r as Primary,a as Secondary,i as Small,e as Tertiary,p as WithIconEnd,l as WithIconStart,z as __namedExportsOrder,T as default};
