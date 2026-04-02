import{j as o}from"./jsx-runtime-BUtEPnPf.js";import{R as x,r as _}from"./iframe-Bx2A_XX5.js";import{c as i}from"./clsx-B-dksMZM.js";import"./preload-helper-PPVm8Dsz.js";const I="_container_wvf65_1",H="_label_wvf65_15",T="_labelHidden_wvf65_22",z="_input_wvf65_34",e={container:I,label:H,labelHidden:T,input:z},d=x.forwardRef(({label:p,isLabelHidden:u=!1,id:m,className:b,containerClassName:h,variant:f="stacked",...y},g)=>{const v=_.useId(),c=m||v;return o.jsxs("div",{className:i(e.container,e[f],h),children:[o.jsx("label",{htmlFor:c,className:i(e.label,{[e.labelHidden]:u}),children:p}),o.jsx("input",{id:c,ref:g,className:i(e.input,b),...y})]})});d.displayName="TextInput";d.__docgenInfo={description:"",methods:[],displayName:"TextInput",props:{label:{required:!0,tsType:{name:"string"},description:"The label for the input, which is required for accessibility."},isLabelHidden:{required:!1,tsType:{name:"boolean"},description:"Hides the label visually, but keeps it accessible to screen readers.",defaultValue:{value:"false",computed:!1}},id:{required:!1,tsType:{name:"string"},description:"A unique identifier for the input. If not provided, one will be generated."},containerClassName:{required:!1,tsType:{name:"string"},description:"Additional classes to apply to the container."},variant:{required:!1,tsType:{name:"union",raw:"'stacked' | 'horizontal'",elements:[{name:"literal",value:"'stacked'"},{name:"literal",value:"'horizontal'"}]},description:"The layout variant of the text input.",defaultValue:{value:"'stacked'",computed:!1}}},composes:["Omit"]};const{fn:S}=__STORYBOOK_MODULE_TEST__,E={title:"Atoms/TextInput",component:d,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{label:{control:"text"},isLabelHidden:{control:"boolean"},variant:{control:{type:"radio"},options:["stacked","horizontal"]},type:{control:{type:"select"},options:["text","password","email","number","search","tel","url"]},placeholder:{control:"text"},disabled:{control:"boolean"},readOnly:{control:"boolean"},"aria-invalid":{control:"boolean"}},args:{onChange:S()}},a={args:{label:"Full name",name:"fullName",type:"text",id:"full-name"}},t={args:{label:"Email address",name:"email",type:"email",id:"email-address",placeholder:"you@example.com"}},n={args:{label:"Search",isLabelHidden:!0,name:"search",type:"search",id:"search",placeholder:"Search..."}},r={args:{label:"Disabled input",name:"disabledInput",type:"text",id:"disabled-input",value:"You can't change me",disabled:!0}},l={args:{label:"Invalid input",name:"invalidInput",type:"text",id:"invalid-input",defaultValue:"Incorrect value","aria-invalid":!0}},s={args:{label:"Horizontal layout",name:"horizontalInput",type:"text",id:"horizontal-input",variant:"horizontal",placeholder:"Aligned with label"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Full name',
    name: 'fullName',
    type: 'text',
    id: 'full-name'
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Email address',
    name: 'email',
    type: 'email',
    id: 'email-address',
    placeholder: 'you@example.com'
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Search',
    isLabelHidden: true,
    name: 'search',
    type: 'search',
    id: 'search',
    placeholder: 'Search...'
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Disabled input',
    name: 'disabledInput',
    type: 'text',
    id: 'disabled-input',
    value: "You can't change me",
    disabled: true
  }
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Invalid input',
    name: 'invalidInput',
    type: 'text',
    id: 'invalid-input',
    defaultValue: 'Incorrect value',
    'aria-invalid': true
  }
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Horizontal layout',
    name: 'horizontalInput',
    type: 'text',
    id: 'horizontal-input',
    variant: 'horizontal',
    placeholder: 'Aligned with label'
  }
}`,...s.parameters?.docs?.source}}};const L=["Default","WithPlaceholder","HiddenLabel","Disabled","Invalid","Horizontal"];export{a as Default,r as Disabled,n as HiddenLabel,s as Horizontal,l as Invalid,t as WithPlaceholder,L as __namedExportsOrder,E as default};
