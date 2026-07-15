"use strict";(()=>{var e={};e.id=287,e.ids=[287],e.modules={20399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},30517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},44768:(e,t,r)=>{r.r(t),r.d(t,{originalPathname:()=>x,patchFetch:()=>A,requestAsyncStorage:()=>m,routeModule:()=>d,serverHooks:()=>g,staticGenerationAsyncStorage:()=>h});var n={};r.r(n),r.d(n,{GET:()=>c,dynamic:()=>u});var a=r(49303),i=r(88716),s=r(60670),l=r(71872),o=r(47092);let u="force-static";function p(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;")}function c(){let e=o.Dq.reduce((e,t)=>{let r=new Date(t.updatedAt);return r>e?r:e},new Date("2026-07-14")),t=o.Dq.map(e=>{let t=(0,l.GR)(`/learn/${e.slug}`);return`<item>
      <title>${p(e.title)}</title>
      <link>${t}</link>
      <guid>${t}</guid>
      <description>${p(e.description)}</description>
      <pubDate>${new Date(e.publishedAt).toUTCString()}</pubDate>
      <author>${p(l.JA.author)}</author>
    </item>`}).join("");return new Response(`<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0">
    <channel>
      <title>${p(l.JA.name)}</title>
      <link>${(0,l.GR)("/learn")}</link>
      <description>${p(l.JA.defaultDescription)}</description>
      <language>en</language>
      <lastBuildDate>${e.toUTCString()}</lastBuildDate>
      ${t}
    </channel>
  </rss>`,{headers:{"Content-Type":"application/rss+xml; charset=utf-8","Cache-Control":"public, max-age=3600"}})}let d=new a.AppRouteRouteModule({definition:{kind:i.x.APP_ROUTE,page:"/rss.xml/route",pathname:"/rss.xml",filename:"route",bundlePath:"app/rss.xml/route"},resolvedPagePath:"C:\\Users\\joys0\\Documents\\Codex\\2026-07-11\\files-mentioned-by-the-user-create\\outputs\\ai-without-mathematics-site\\app\\rss.xml\\route.ts",nextConfigOutput:"",userland:n}),{requestAsyncStorage:m,staticGenerationAsyncStorage:h,serverHooks:g}=d,x="/rss.xml/route";function A(){return(0,s.patchFetch)({serverHooks:g,staticGenerationAsyncStorage:h})}},49303:(e,t,r)=>{e.exports=r(30517)}};var t=require("../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),n=t.X(0,[948,971],()=>r(44768));module.exports=n})();