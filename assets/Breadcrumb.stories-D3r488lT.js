import{j as e}from"./jsx-runtime-Bhbk35e1.js";import{e as o}from"./iframe-Cqxs6s-6.js";import{c as g}from"./clsx-B-dksMZM.js";import{B as r}from"./BreadcrumbItem-DZ-jDcNa.js";import"./preload-helper-PPVm8Dsz.js";import"./chevron-right-DemgqsDt.js";import"./createLucideIcon-DakSeKXh.js";const f="_breadcrumb_9dzbc_1",x="_list_9dzbc_5",p={breadcrumb:f,list:x},b=({"aria-label":m="Breadcrumb",children:i,className:d,...u})=>{const a=o.Children.toArray(i).flatMap(t=>o.isValidElement(t)&&t.type===o.Fragment?o.Children.toArray(t.props.children):t),h=a.length;return e.jsx("nav",{"aria-label":m,className:g(p.breadcrumb,d),...u,children:e.jsx("ol",{className:p.list,children:a.map((t,B)=>o.isValidElement(t)?o.cloneElement(t,{showDivider:B<h-1}):t)})})};b.__docgenInfo={description:"",methods:[],displayName:"Breadcrumb",props:{"aria-label":{required:!1,tsType:{name:"string"},description:"Aria label added to the breadcrumb nav.",defaultValue:{value:"'Breadcrumb'",computed:!1}},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Children nodes to be rendered to the BreadCrumb. Should be of type BreadCrumbItem."},className:{required:!1,tsType:{name:"string"},description:"Additional classes added to the breadcrumb nav."}}};const C={title:"Molecules/Breadcrumb",component:b,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{"aria-label":{control:"text"},children:{control:!1},className:{control:"text"}}},s={args:{children:e.jsxs(e.Fragment,{children:[e.jsx(r,{to:"/",children:"Home"}),e.jsx(r,{to:"/section",children:"Section"}),e.jsx(r,{to:"/section/subsection",children:"Subsection"}),e.jsx(r,{isActive:!0,children:"Current Page"})]})}},c={args:{children:e.jsxs(e.Fragment,{children:[e.jsx(r,{to:"/",children:"Home"}),e.jsx(r,{to:"/products",children:"Products"}),e.jsx(r,{isActive:!0,children:"Laptops"})]})}},l=o.forwardRef(({to:m,children:i,...d},u)=>e.jsx("a",{ref:u,href:m,onClick:a=>a.preventDefault(),...d,children:i}));l.displayName="MockRouterLink";const n={name:"With Custom Link Component",args:{children:e.jsxs(e.Fragment,{children:[e.jsx(r,{component:l,to:"/home",children:"Home"}),e.jsx(r,{component:l,to:"/home/settings",children:"Settings"}),e.jsx(r,{isActive:!0,children:"Profile"})]})},parameters:{docs:{storyDescription:"Demonstrates using a custom component (like a React Router `<Link>`) for breadcrumb items."}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <BreadcrumbItem to="/">Home</BreadcrumbItem>
        <BreadcrumbItem to="/section">Section</BreadcrumbItem>
        <BreadcrumbItem to="/section/subsection">Subsection</BreadcrumbItem>
        <BreadcrumbItem isActive>Current Page</BreadcrumbItem>
      </>
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <BreadcrumbItem to="/">Home</BreadcrumbItem>
        <BreadcrumbItem to="/products">Products</BreadcrumbItem>
        <BreadcrumbItem isActive>Laptops</BreadcrumbItem>
      </>
  }
}`,...c.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'With Custom Link Component',
  args: {
    children: <>
        <BreadcrumbItem component={MockRouterLink} to="/home">
          Home
        </BreadcrumbItem>
        <BreadcrumbItem component={MockRouterLink} to="/home/settings">
          Settings
        </BreadcrumbItem>
        <BreadcrumbItem isActive>Profile</BreadcrumbItem>
      </>
  },
  parameters: {
    docs: {
      storyDescription: 'Demonstrates using a custom component (like a React Router \`<Link>\`) for breadcrumb items.'
    }
  }
}`,...n.parameters?.docs?.source}}};const A=["Default","ThreeLevels","WithRouterLink"];export{s as Default,c as ThreeLevels,n as WithRouterLink,A as __namedExportsOrder,C as default};
