import{R as a}from"./iframe-DszeH7HD.js";import"./preload-helper-C1FmrZbK.js";const n=({title:t})=>a.createElement("div",{style:{border:"2px solid #0050b3",padding:24,fontSize:24}},t),m={title:"Components/Slow",component:n},e={args:{title:"Loaded after 4 s"},loaders:[()=>new Promise(t=>setTimeout(()=>t({}),4e3))]};var o,r,s;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    title: 'Loaded after 4 s'
  },
  loaders: [() => new Promise(r => setTimeout(() => r({}), 4000))]
}`,...(s=(r=e.parameters)==null?void 0:r.docs)==null?void 0:s.source}}};const c=["DataIn4s"];export{e as DataIn4s,c as __namedExportsOrder,m as default};
