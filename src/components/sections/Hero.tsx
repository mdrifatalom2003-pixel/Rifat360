import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import introVideo from "@/assets/rifat-intro.mp4.asset.json";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import rifatPhoto from "@/assets/rifat-photo.jpg";
export function Hero() {
 return <section id="home" className="hero-section relative overflow-hidden pt-28 md:pt-32"><div className="site-container grid md:grid-cols-[1fr_1fr] items-center gap-8 md:gap-5">
 <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.65}} className="relative z-10 py-6 md:py-14">
 <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-medium mb-6"><span className="w-2 h-2 bg-primary rounded-full"/>AI Consultant</span>
 <h1 className="text-[clamp(2.8rem,5.4vw,4.9rem)] leading-[1.05] tracking-[-.045em] font-normal mb-7">I Turn Ideas into<br/><em className="text-primary">Intelligent</em><br/>Solutions.</h1>
 <p className="text-sm md:text-base leading-relaxed max-w-sm text-foreground/80 mb-8">AI Automation, Voice Agents &amp; Creative Technology. Let's build what's next, together.</p>
 <div className="flex flex-wrap items-center gap-5"><Button className="rounded-full px-6" asChild><Link to="/#work">Explore My Work <ArrowRight/></Link></Button><Dialog><DialogTrigger asChild><button className="inline-flex items-center gap-2.5 text-xs"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/60 text-primary"><Play size={15}/></span>Watch Intro</button></DialogTrigger><DialogContent className="max-w-lg rounded-2xl w-[calc(100%-2rem)]"><DialogTitle>Rifat360 Intro</DialogTitle><DialogDescription>Your introduction video.</DialogDescription><video aria-label="Rifat360 introduction video" src={introVideo.url} controls playsInline autoPlay className="max-h-[70vh] w-full rounded-xl object-contain"/></DialogContent></Dialog></div>
 </motion.div>
 <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.15}} className="hero-portrait relative h-[390px] md:h-[535px] flex items-end justify-center">
 <div className="hero-diagonal" aria-hidden="true"/><div className="hero-letter" aria-hidden="true">R</div><div className="portrait-frame"><img src={rifatPhoto} alt="Rifat Alom — AI Consultant and Creative Technologist" className="w-full h-full object-cover object-top" fetchPriority="high"/></div><span className="hero-signature" aria-hidden="true">Rifat</span>
 </motion.div></div></section>;
}
