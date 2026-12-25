import {useEffect} from "react";
import {useLocation} from "react-router-dom";
import {origin,pages} from "../../shared/seo.mjs";
export default function PageMeta() {
  const {pathname}=useLocation();
  useEffect(()=>{
    const p=pages[pathname as keyof typeof pages];
    if(!p)return;
    document.title=p.title;
    const update=(selector:string,attr:string,value:string)=>document.querySelector(selector)?.setAttribute(attr,value);
    update('meta[name="description"]','content',p.description);
    update('meta[property="og:title"]','content',p.title);
    update('meta[property="og:description"]','content',p.description);
    update('meta[property="og:url"]','content',origin+pathname);
    update('link[rel="canonical"]','href',origin+pathname);
    update('meta[name="twitter:title"]','content',p.title);
    update('meta[name="twitter:description"]','content',p.description);
    const schema=document.getElementById('page-schema');
    if(schema)schema.textContent=JSON.stringify(pathname==='/'?{"@context":"https://schema.org","@type":"WebSite",name:"Benglishify",url:origin+"/"}:{"@context":"https://schema.org","@type":"WebPage",name:p.heading,url:origin+pathname,description:p.description});
  },[pathname]);
  return null;
}