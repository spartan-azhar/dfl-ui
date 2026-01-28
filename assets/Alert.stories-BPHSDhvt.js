import{j as e}from"./jsx-runtime-Bhbk35e1.js";import{e as L}from"./iframe-Cqxs6s-6.js";import{c as W}from"./clsx-B-dksMZM.js";import{A as _}from"./AlertActionCloseButton-COJvzh4z.js";import{c as T}from"./createLucideIcon-DakSeKXh.js";import{C as z}from"./circle-check-DsLNDX6V.js";import{B as j}from"./Button-C29jpdnb.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CEUgQ-Ei.js";const M=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],V=T("circle-x",M);const D=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],E=T("info",D);const O=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],F=T("triangle-alert",O),$="_alert_1tceb_1",P="_icon_1tceb_11",K="_content_1tceb_19",U="_title_1tceb_23",X="_description_1tceb_30",Y="_actionLinks_1tceb_36",G="_actionClose_1tceb_40",H="_success_1tceb_45",J="_danger_1tceb_53",Q="_warning_1tceb_61",Z="_info_1tceb_69",ee="_inline_1tceb_77",te="_toast_1tceb_83",t={alert:$,icon:P,content:K,title:U,description:X,actionLinks:Y,actionClose:G,success:H,danger:J,warning:Q,info:Z,inline:ee,toast:te},s={success:"success",danger:"danger",warning:"warning",info:"info",custom:"custom"},ne={[s.success]:e.jsx(z,{}),[s.danger]:e.jsx(V,{}),[s.warning]:e.jsx(F,{}),[s.info]:e.jsx(E,{}),[s.custom]:e.jsx(e.Fragment,{})};function se(n){if(!L.isValidElement(n))return!1;const a=n.props;return"onClose"in a&&typeof a.onClose=="function"}const R=({variant:n=s.custom,title:a,children:w,className:A,actionLinks:x,actionClose:o,onClose:C,variantLabel:b,customIcon:I,isLiveRegion:y,isInline:k=!1,component:N="h4",...S})=>{const q=W(t.alert,{[t.toast]:y},t[n],{[t.inline]:k},A),B=I||ne[n];let r=o;return o?se(o)&&(r=e.jsx(_,{onClose:o.props.onClose,variantLabel:b})):C&&(r=e.jsx(_,{onClose:C,variantLabel:b})),e.jsxs("div",{className:q,role:"alert","aria-live":y?"polite":void 0,"aria-atomic":y?!0:void 0,...S,children:[e.jsx("div",{className:t.icon,children:B}),e.jsxs("div",{className:t.content,children:[e.jsx(N,{className:t.title,children:a}),w&&e.jsx("div",{className:t.description,children:w}),x&&e.jsx("div",{className:t.actionLinks,children:x})]}),r&&e.jsx("div",{className:t.actionClose,children:r})]})};R.__docgenInfo={description:"",methods:[],displayName:"Alert",props:{variant:{required:!1,tsType:{name:"union",raw:"'success' | 'danger' | 'warning' | 'info' | 'custom'",elements:[{name:"literal",value:"'success'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'info'"},{name:"literal",value:"'custom'"}]},description:"The variant of the alert, controlling its color and icon. Defaults to 'custom'.",defaultValue:{value:"'custom'",computed:!1}},title:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"The title of the alert."},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Content rendered inside the alert, below the title."},className:{required:!1,tsType:{name:"string"},description:"Additional classes to add to the alert."},actionLinks:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"A single or multiple action components (e.g., buttons or links) to display."},actionClose:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"A component for closing the alert."},onClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"A callback for when the close button is clicked. If provided, a default close button will be rendered."},variantLabel:{required:!1,tsType:{name:"string"},description:"A prop passed for more contextual aria-label for close button."},customIcon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"A custom icon to override the default variant icon."},isLiveRegion:{required:!1,tsType:{name:"boolean"},description:"Flag to indicate that the alert is a live region."},isInline:{required:!1,tsType:{name:"boolean"},description:"Flag to display the alert with inline styling.",defaultValue:{value:"false",computed:!1}},component:{required:!1,tsType:{name:"ReactElementType",raw:"React.ElementType"},description:"The component to use for the title element.",defaultValue:{value:"'h4'",computed:!1}}},composes:["Omit"]};const{fn:v}=__STORYBOOK_MODULE_TEST__,me={title:"Molecules/Alert",component:R,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{variant:{control:{type:"select"},options:Object.keys(s)},title:{control:"text"},children:{control:"text"},actionClose:{control:!1},onClose:{if:{arg:"onClose"}},actionLinks:{control:!1},customIcon:{control:!1},component:{control:!1}}},i={args:{variant:"info",title:"Info alert title",children:"This is a description of the info alert."}},c={args:{variant:"success",title:"Success alert title",children:"This is a description of the success alert."}},l={args:{variant:"warning",title:"Warning alert title",children:"This is a description of the warning alert."}},d={args:{variant:"danger",title:"Danger alert title",children:"This is a description of the danger alert."}},p={args:{variant:"success",title:"Success with actions",children:"This alert has actions.",actionLinks:e.jsxs(e.Fragment,{children:[e.jsx(j,{variant:"secondary",size:"sm",onClick:v(),children:"View details"})," ",e.jsx(j,{variant:"tertiary",size:"sm",onClick:v(),children:"Ignore"})]})}},u={args:{variant:"warning",title:"This alert can be closed.",children:"The actionClose prop expects a ReactNode, typically a button.",actionClose:e.jsx(_,{onClose:v()})}},m={args:{variant:"success",title:"Password successfully updated",isLiveRegion:!0,onClose:v()},decorators:[n=>e.jsx("div",{style:{position:"relative",height:"100px"},children:e.jsx("div",{style:{position:"absolute",top:"1rem",right:"1rem",width:"auto"},children:e.jsx(n,{})})})]},h={args:{variant:"danger",title:"Inline Danger Alert",children:"This is an inline alert, often used within forms.",isInline:!0}},g={args:{variant:"custom",title:"Alert with a custom icon",children:"The default icon has been replaced with a bell icon.",customIcon:e.jsx("svg",{fill:"currentColor",viewBox:"0 0 20 20","aria-hidden":"true",height:"1em",width:"1em",children:e.jsx("path",{d:"M10 2a6 6 0 00-6 6v3.586l-1.707 1.707A1 1 0 003 15h14a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"})})}},f={args:{variant:"info",title:"This title is an h2 element",children:'The `component` prop has been set to "h2". Inspect the element to verify.',component:"h2"}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'info',
    title: 'Info alert title',
    children: 'This is a description of the info alert.'
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'success',
    title: 'Success alert title',
    children: 'This is a description of the success alert.'
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'warning',
    title: 'Warning alert title',
    children: 'This is a description of the warning alert.'
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'danger',
    title: 'Danger alert title',
    children: 'This is a description of the danger alert.'
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'success',
    title: 'Success with actions',
    children: 'This alert has actions.',
    actionLinks: <>
        <Button variant="secondary" size="sm" onClick={fn()}>View details</Button>
        {" "}
        <Button variant="tertiary" size="sm" onClick={fn()}>Ignore</Button>
      </>
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'warning',
    title: 'This alert can be closed.',
    children: 'The actionClose prop expects a ReactNode, typically a button.',
    actionClose: <AlertActionCloseButton onClose={fn()} />
  }
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'success',
    title: 'Password successfully updated',
    isLiveRegion: true,
    onClose: fn()
  },
  decorators: [Story => <div style={{
    position: 'relative',
    height: '100px'
  }}>
        <div style={{
      position: 'absolute',
      top: '1rem',
      right: '1rem',
      width: 'auto'
    }}>
          <Story />
        </div>
      </div>]
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'danger',
    title: 'Inline Danger Alert',
    children: 'This is an inline alert, often used within forms.',
    isInline: true
  }
}`,...h.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'custom',
    title: 'Alert with a custom icon',
    children: 'The default icon has been replaced with a bell icon.',
    customIcon: <svg fill="currentColor" viewBox="0 0 20 20" aria-hidden="true" height="1em" width="1em"><path d="M10 2a6 6 0 00-6 6v3.586l-1.707 1.707A1 1 0 003 15h14a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"></path></svg>
  }
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'info',
    title: 'This title is an h2 element',
    children: 'The \`component\` prop has been set to "h2". Inspect the element to verify.',
    component: 'h2'
  }
}`,...f.parameters?.docs?.source}}};const he=["Info","Success","Warning","Danger","WithActions","WithCloseButton","Toast","Inline","WithCustomIcon","WithCustomTitleComponent"];export{d as Danger,i as Info,h as Inline,c as Success,m as Toast,l as Warning,p as WithActions,u as WithCloseButton,g as WithCustomIcon,f as WithCustomTitleComponent,he as __namedExportsOrder,me as default};
