import{j as r}from"./jsx-runtime-BUtEPnPf.js";import{R as l}from"./iframe-Bx2A_XX5.js";import{B as u}from"./BreadcrumbItem-GrKngZv1.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./chevron-right-BHn1axIy.js";import"./createLucideIcon-3DzXbq--.js";const R={title:"Atoms/BreadcrumbItem",component:u,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{children:{control:"text"},className:{control:"text"},component:{control:!1},isActive:{control:"boolean"},render:{control:!1},showDivider:{control:"boolean"},target:{control:"text"},to:{control:"text"}},decorators:[e=>r.jsx("nav",{"aria-label":"Breadcrumb",children:r.jsx("ol",{style:{listStyle:"none",margin:0,padding:0},children:r.jsx(e,{})})})]},t={name:"Default Link",args:{children:"Breadcrumb Link",to:"#"}},n={name:"Active Item",args:{children:"Current Page",isActive:!0}},o={args:{children:"Item With Divider",to:"#",showDivider:!0}},i=l.forwardRef(({to:e,children:c,...m},d)=>r.jsx("a",{ref:d,href:e,onClick:p=>p.preventDefault(),...m,children:c}));i.displayName="MockRouterLink";const a={name:"With Custom Link (Render Prop)",args:{render:({className:e})=>r.jsx(i,{to:"/some/custom/path",className:e,children:"Custom Router Link"})}},s={name:"As a Different HTML Element",args:{children:"h1 Element",component:"h1"},parameters:{docs:{storyDescription:"The `component` prop can be used to render the item as a different HTML tag, like `h1` or `span`."}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Default Link',
  args: {
    children: 'Breadcrumb Link',
    to: '#'
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Active Item',
  args: {
    children: 'Current Page',
    isActive: true
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Item With Divider',
    to: '#',
    showDivider: true
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'With Custom Link (Render Prop)',
  args: {
    // The \`render\` prop is used to pass a custom component with its own props.
    // The \`children\` and \`to\` props on BreadcrumbItem are ignored in this case.
    render: ({
      className
    }) => <MockRouterLink to="/some/custom/path" className={className}>
        Custom Router Link
      </MockRouterLink>
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'As a Different HTML Element',
  args: {
    children: 'h1 Element',
    component: 'h1'
  },
  parameters: {
    docs: {
      storyDescription: 'The \`component\` prop can be used to render the item as a different HTML tag, like \`h1\` or \`span\`.'
    }
  }
}`,...s.parameters?.docs?.source}}};const x=["Default","Active","WithDivider","WithRouterLink","AsHeading"];export{n as Active,s as AsHeading,t as Default,o as WithDivider,a as WithRouterLink,x as __namedExportsOrder,R as default};
