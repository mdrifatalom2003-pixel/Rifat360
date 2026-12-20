import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BrandMark } from "@/components/BrandMark";
const navItems = [{label:"Home",href:"home"},{label:"About",href:"about"},{label:"Services",href:"services"},{label:"Portfolio",href:"work"},{label:"Insights",href:"blog"},{label:"Contact",href:"contact"}];
export function Header() {
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState("home");
  const {pathname}=useLocation();
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{ for (const entry of entries) if(entry.isIntersecting)setActive(entry.target.id); },{rootMargin:"-15% 0px -65% 0px"});
    navItems.forEach(item=>{const el=document.getElementById(item.href);if(el)observer.observe(el);});
    return ()=>observer.disconnect();
  },[pathname]);
  const navigation=(mobile=false)=><nav aria-label={mobile?"Mobile navigation":"Main navigation"} className={mobile?"flex flex-col gap-4":"hidden md:flex items-center gap-6 lg:gap-8"}>{navItems.map(item=><Link key={item.href} to={`/#${item.href}`} onClick={()=>{setOpen(false);setActive(item.href);}} className={`nav-link ${active===item.href&&pathname==="/"?"is-active":""}`}>{item.label}</Link>)}</nav>;
  return <header className="fixed top-0 inset-x-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/40"><div className="site-container flex h-20 items-center justify-between gap-5"><Link to="/#home" aria-label="Rifat360 home"><BrandMark /></Link>{navigation()}<div className="flex items-center gap-3"><ThemeToggle /><Button className="hidden sm:inline-flex rounded-full px-5" onClick={()=>window.open("https://cal.com/rifat-alom-2003/30-min","_blank","noopener,noreferrer")}>Let's Talk <ArrowRight /></Button><button className="md:hidden p-2" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></div>{open&&<div className="site-container pb-6 md:hidden">{navigation(true)}<Button className="rounded-full mt-5" onClick={()=>window.open("https://cal.com/rifat-alom-2003/30-min","_blank","noopener,noreferrer")}>Let's Talk <ArrowRight /></Button></div>}</header>;
}
