import{j as p}from"./jsx-runtime-Bhbk35e1.js";import"./iframe-Cqxs6s-6.js";import"./preload-helper-PPVm8Dsz.js";const y="_grid_vk3h5_1",x="_square_vk3h5_10",S="_missing_vk3h5_16",z="_wave_vk3h5_22",w="_fade_vk3h5_1",q="_spiral_vk3h5_29",T="_pulse_vk3h5_36",$="_scale_vk3h5_1",b="_random_vk3h5_43",M="_flicker_vk3h5_1",j="_slide_vk3h5_50",a={grid:y,square:x,missing:S,wave:z,fade:w,spiral:q,pulse:T,scale:$,random:b,flicker:M,slide:j,"slide-rotate":"_slide-rotate_vk3h5_1","move-up-step1":"_move-up-step1_vk3h5_1","move-up-step2":"_move-up-step2_vk3h5_1","move-left-step3":"_move-left-step3_vk3h5_1","move-up-step4":"_move-up-step4_vk3h5_1","move-complex-14":"_move-complex-14_vk3h5_1"},c=({size:d=64,color:m="var(--color-brand-primary)",variant:l="wave",className:u=""})=>{const v=Array.from({length:25},(e,s)=>s+1),_=[4,6,12],g=e=>{const s=Math.floor((e-1)/5),k=(e-1)%5;return s+k},f=e=>({1:0,2:1,3:2,4:3,5:4,10:5,15:6,20:7,25:8,24:9,23:10,22:11,21:12,16:13,11:14,6:15,7:16,8:17,9:18,14:19,19:20,18:21,17:22,12:23,13:24})[e]||0,h=e=>{if(l==="slide"){if(e===17||e===22)return"step1";if(e===9)return"step2";if(e===14)return"step14";if(e===7||e===8||e===10)return"step3";if(e===15||e===20)return"step4"}};return p.jsx("div",{className:`${a.grid} ${a[l]} ${u}`,style:{"--spinner-size":`${d}px`,"--spinner-color":m},role:"status","aria-label":"Loading",children:v.map(e=>{const s=_.includes(e);return p.jsx("div",{className:`${a.square} ${s?a.missing:""}`,style:{"--index":e,"--diagonal-index":g(e),"--spiral-index":f(e),"--random-delay":Math.random()},"data-slide-group":h(e)},e)})})};c.__docgenInfo={description:"",methods:[],displayName:"Spinner",props:{size:{required:!1,tsType:{name:"number"},description:"Size of the spinner in pixels",defaultValue:{value:"64",computed:!1}},color:{required:!1,tsType:{name:"string"},description:"Color of the squares (defaults to brand primary)",defaultValue:{value:"'var(--color-brand-primary)'",computed:!1}},variant:{required:!1,tsType:{name:"union",raw:"'wave' | 'spiral' | 'pulse' | 'random' | 'slide'",elements:[{name:"literal",value:"'wave'"},{name:"literal",value:"'spiral'"},{name:"literal",value:"'pulse'"},{name:"literal",value:"'random'"},{name:"literal",value:"'slide'"}]},description:"Animation style",defaultValue:{value:"'wave'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}}}};const I={title:"Atoms/Spinner",component:c,parameters:{layout:"centered"},argTypes:{color:{control:"color"},size:{control:{type:"range",min:16,max:200,step:4}},variant:{control:"select",options:["wave","spiral","pulse","random","slide"],description:"The animation pattern of the spinner"}}},r={args:{variant:"wave",size:64}},n={args:{variant:"slide",size:64}},t={args:{variant:"spiral",size:64}},o={args:{variant:"pulse",size:64}},i={args:{variant:"random",size:64}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'wave',
    size: 64
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'slide',
    size: 64
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'spiral',
    size: 64
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'pulse',
    size: 64
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'random',
    size: 64
  }
}`,...i.parameters?.docs?.source}}};const R=["Wave","Slide","Spiral","Pulse","Random"];export{o as Pulse,i as Random,n as Slide,t as Spiral,r as Wave,R as __namedExportsOrder,I as default};
