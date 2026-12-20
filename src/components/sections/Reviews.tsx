import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Sarah Mitchell",
    role: "Owner, CleanPro Services",
    industry: "Cleaning Business",
    content: "Rifat transformed how we handle leads. Our response time went from hours to minutes, and we've seen a 40% increase in conversions. Best investment we've made.",
    rating: 5,
  },
  {
    name: "James Thompson",
    role: "Director, Elite HVAC",
    industry: "HVAC Owner",
    content: "The AI automation system Rifat built for us has saved our team countless hours. We can now focus on what matters—serving our customers.",
    rating: 5,
  },
  {
    name: "Maria Garcia",
    role: "Founder, FitZone Studio",
    industry: "Fitness Studio",
    content: "Working with Rifat felt like having a strategic partner, not just a consultant. His SEO work doubled our local visibility in just 3 months.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Owner, Reliable Plumbing",
    industry: "Plumbing Business",
    content: "Rifat's approach is different. He takes time to understand your business before suggesting solutions. The results speak for themselves.",
    rating: 5,
  },
];

function AnimatedStat({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
 const ref=useRef<HTMLSpanElement>(null);
 const inView=useInView(ref,{once:true});
 const [count,setCount]=useState(0);
 useEffect(()=>{
  if(!inView)return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setCount(value);return;}
  let frame:number;const start=performance.now();
  const tick=(now:number)=>{const progress=Math.min((now-start)/1000,1);setCount(Math.round(value*(1-Math.pow(1-progress,3))));if(progress<1)frame=requestAnimationFrame(tick);};
  frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);
 },[inView,value]);
 return <span ref={ref}>{prefix}{count}{suffix}</span>;
}
export function Reviews() {
 const [index,setIndex]=useState(0);const review=reviews[index];
 return <section id="reviews" className="site-container py-10 md:py-14"><div className="grid md:grid-cols-[1.55fr_1fr] gap-6">
 <div className="premium-card p-7 border-t-[3px] border-t-primary"><div className="flex flex-wrap items-baseline justify-between gap-2 mb-7"><h2 className="text-2xl text-primary">By the Numbers</h2><p className="text-xs text-muted-foreground">A track record of real results</p></div><div className="grid grid-cols-3 divide-x divide-primary/20 text-center"><div className="px-2"><p className="text-3xl lg:text-4xl font-heading text-primary mb-3"><AnimatedStat value={20} suffix="+"/></p><p className="text-[11px] text-muted-foreground">Automation Systems Built</p></div><div className="px-2"><p className="text-3xl lg:text-4xl font-heading text-primary mb-3">0–<AnimatedStat value={10}/><span className="text-sm"> sec</span></p><p className="text-[11px] text-muted-foreground">Response Time</p></div><div className="px-2"><p className="text-3xl lg:text-4xl font-heading text-primary mb-3"><AnimatedStat value={2} prefix="$" suffix="K+"/></p><p className="text-[11px] text-muted-foreground">Saved Monthly</p></div></div></div>
 <div className="premium-card p-6 relative"><Quote className="text-primary w-6 h-6 mb-3"/><motion.div key={index} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.3}} aria-live="polite"><p className="text-sm text-foreground/80 leading-relaxed mb-4">“{review.content}”</p><div className="flex items-center gap-3"><div className="h-10 w-10 bg-secondary rounded-full flex items-center justify-center font-heading text-primary text-xl" aria-hidden="true">{review.name[0]}</div><div><p className="text-xs font-medium">{review.name}</p><p className="text-[10px] text-muted-foreground">{review.role}</p></div></div></motion.div><div className="flex justify-end gap-2 mt-3"><button aria-label="Previous testimonial" onClick={()=>setIndex((index+reviews.length-1)%reviews.length)} className="p-1.5 border border-border rounded-full hover:text-primary"><ChevronLeft size={14}/></button><button aria-label="Next testimonial" onClick={()=>setIndex((index+1)%reviews.length)} className="p-1.5 border border-border rounded-full hover:text-primary"><ChevronRight size={14}/></button></div></div>
 </div></section>;
}
