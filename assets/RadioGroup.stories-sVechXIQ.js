import{j as n}from"./jsx-runtime-BUtEPnPf.js";import{r as v}from"./iframe-Bx2A_XX5.js";import{c as u}from"./clsx-B-dksMZM.js";import"./preload-helper-PPVm8Dsz.js";const b="_fieldset_1j1so_1",_="_legend_1j1so_7",f="_optionsContainer_1j1so_13",j="_compact_1j1so_18",h="_radioWrapper_1j1so_22",y="_radioInput_1j1so_27",x="_radioLabel_1j1so_35",O="_radioCircle_1j1so_57",C="_labelText_1j1so_96",S="_labelDescription_1j1so_104",V="_labelContent_1j1so_110",e={fieldset:b,legend:_,optionsContainer:f,compact:j,radioWrapper:h,radioInput:y,radioLabel:x,radioCircle:O,labelText:C,labelDescription:S,labelContent:V},m=({options:t,name:o,selectedValue:d,onChange:l,legend:g,isCompact:r=!1})=>n.jsxs("fieldset",{className:e.fieldset,children:[n.jsx("legend",{className:e.legend,children:g}),n.jsx("div",{className:u(e.optionsContainer,{[e.compact]:r}),children:t.map(a=>n.jsxs("div",{className:e.radioWrapper,children:[n.jsx("input",{type:"radio",id:`${o}-${a.value}`,name:o,value:a.value,checked:d===a.value,onChange:()=>l(a.value),"aria-describedby":!r&&a.description?`${o}-${a.value}-desc`:void 0,className:e.radioInput}),n.jsxs("label",{htmlFor:`${o}-${a.value}`,className:u(e.radioLabel,{[e.compact]:r}),children:[n.jsx("span",{className:e.radioCircle}),n.jsxs("div",{className:e.labelContent,children:[n.jsx("span",{className:u(e.labelText,{[e.compact]:r}),children:a.label}),!r&&a.description&&n.jsx("span",{id:`${o}-${a.value}-desc`,className:e.labelDescription,children:a.description})]})]})]},a.value))})]});m.__docgenInfo={description:"",methods:[],displayName:"RadioGroup",props:{options:{required:!0,tsType:{name:"Array",elements:[{name:"RadioOption"}],raw:"RadioOption[]"},description:""},name:{required:!0,tsType:{name:"string"},description:""},selectedValue:{required:!0,tsType:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},legend:{required:!0,tsType:{name:"string"},description:""},isCompact:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const{fn:T}=__STORYBOOK_MODULE_TEST__,I={title:"Molecules/RadioGroup",component:m,parameters:{layout:"padded"},tags:["autodocs"],args:{onChange:T()}},s={args:{name:"default-radio-group",legend:"Select an option",selectedValue:"option1",options:[{label:"Option 1",value:"option1"},{label:"Option 2",value:"option2"},{label:"Option 3",value:"option3"}]}},i={args:{name:"radio-group-descriptions",legend:"What type of group do you want to create?",selectedValue:"organisation",options:[{label:"Organisation",value:"organisation",description:"A formal group representing an entire organisation (i.e. Greater London Authority)."},{label:"Organisational unit",value:"organisationalUnit",description:"A group for a specific team or department (i.e. Smart London Team)."},{label:"Project",value:"project",description:"A group for a specific project or purpose (i.e. Smart London Project)."}]}},p={args:{name:"compact-radio-group",legend:"Select a compact option",selectedValue:"option1",isCompact:!0,options:[{label:"Option 1",value:"option1"},{label:"Option 2",value:"option2"},{label:"Option 3",value:"option3"}]}},c={render:t=>{const[o,d]=v.useState(t.selectedValue);return n.jsx(m,{...t,selectedValue:o,onChange:l=>{d(l),t.onChange?.(l)}})},args:{name:"interactive-radio-group",legend:"Interactive Example",selectedValue:null,options:[{label:"Apple",value:"apple"},{label:"Banana",value:"banana"},{label:"Cherry",value:"cherry"}]}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'default-radio-group',
    legend: 'Select an option',
    selectedValue: 'option1',
    options: [{
      label: 'Option 1',
      value: 'option1'
    }, {
      label: 'Option 2',
      value: 'option2'
    }, {
      label: 'Option 3',
      value: 'option3'
    }]
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'radio-group-descriptions',
    legend: 'What type of group do you want to create?',
    selectedValue: 'organisation',
    options: [{
      label: 'Organisation',
      value: 'organisation',
      description: 'A formal group representing an entire organisation (i.e. Greater London Authority).'
    }, {
      label: 'Organisational unit',
      value: 'organisationalUnit',
      description: 'A group for a specific team or department (i.e. Smart London Team).'
    }, {
      label: 'Project',
      value: 'project',
      description: 'A group for a specific project or purpose (i.e. Smart London Project).'
    }]
  }
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'compact-radio-group',
    legend: 'Select a compact option',
    selectedValue: 'option1',
    isCompact: true,
    options: [{
      label: 'Option 1',
      value: 'option1'
    }, {
      label: 'Option 2',
      value: 'option2'
    }, {
      label: 'Option 3',
      value: 'option3'
    }]
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [selectedValue, setSelectedValue] = useState<string | null>(args.selectedValue);
    return <RadioGroup {...args} selectedValue={selectedValue} onChange={val => {
      setSelectedValue(val);
      args.onChange?.(val);
    }} />;
  },
  args: {
    name: 'interactive-radio-group',
    legend: 'Interactive Example',
    selectedValue: null,
    options: [{
      label: 'Apple',
      value: 'apple'
    }, {
      label: 'Banana',
      value: 'banana'
    }, {
      label: 'Cherry',
      value: 'cherry'
    }]
  }
}`,...c.parameters?.docs?.source}}};const R=["Default","WithDescriptions","Compact","Interactive"];export{p as Compact,s as Default,c as Interactive,i as WithDescriptions,R as __namedExportsOrder,I as default};
