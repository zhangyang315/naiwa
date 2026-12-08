import{In as e,an as t,cn as n,et as r,it as i,tt as a,z as o}from"./index-DqfRp1x0.js";var s={prefix:Math.floor(Math.random()*1e4),current:0},c=Symbol(`elIdInjection`),l=()=>t()?n(c,s):s,u=t=>{let n=l();!a&&n===s&&i(`IdInjection`,`Looks like you are using server rendering, you must provide a id provider to ensure the hydration process to be succeed
usage: app.provide(ID_INJECTION_KEY, {
  prefix: number,
  current: number,
})`);let c=o();return r(()=>e(t)||`${c.value}-id-${n.prefix}-${n.current++}`)};export{u as t};