import { useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight, BadgeCheck, Check, Globe2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResumePreview } from "@/components/ResumePreview";
import { atsMatch, resumes, type BookingOpener } from "@/lib/career-content";

export function HeroSection({ onBook }: { onBook: BookingOpener }) {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();
  const x = useMotionValue(0); const y = useMotionValue(0);
  const rotateX = useSpring(y, { stiffness: 120, damping: 24 }); const rotateY = useSpring(x, { stiffness: 120, damping: 24 });
  return <section className="hero section-shell" aria-labelledby="hero-heading"><div className="hero-copy"><motion.div initial={reduced ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
    <div className="verified-label"><BadgeCheck size={15} /><span>GLOBAL AMBITION. EXECUTIVE PRECISION.</span></div>
    <h1 id="hero-heading">Executive Resumes<br className="desktop-break" /> Engineered to<br className="desktop-break" /> Command<br className="desktop-break" /> <em>Boardroom Offers.</em></h1>
    <p className="hero-description">You’ve built an exceptional career.<br /> Now, let’s make sure the right people see it.</p><p className="hero-subcopy">Strategic resumes and personal branding for ambitious leaders ready to make their next defining move.</p>
    <div className="hero-ctas"><Button className="pill hero-primary" onClick={() => onBook()}>Book Your Executive Audit<ArrowUpRight size={18} /></Button><Button asChild variant="outline" className="pill hero-secondary"><a href="#transformations">See the Transformation<ArrowRight /></a></Button></div>
    <div className="hero-trust"><div className="trust-seal"><ShieldCheck size={18} /></div><div><strong>Built for leaders. Trusted across borders.</strong><span>Confidential. Human-led. Uncompromising.</span></div></div>
  </motion.div></div>
  <div className="hero-visual" onMouseMove={event => { if (reduced) return; const rect = event.currentTarget.getBoundingClientRect(); x.set(((event.clientX - rect.left) / rect.width - 0.5) * 8); y.set(-((event.clientY - rect.top) / rect.height - 0.5) * 6); }} onMouseLeave={() => { x.set(0); y.set(0); setHovered(false); }}>
    <div className="visual-caption"><span className="small-dot" />YOUR EXPERIENCE. REIMAGINED.</div><div className="visual-grid" />
    <motion.div className="resume-stack" style={{ rotateX, rotateY, transformPerspective: 1200 }} onHoverStart={() => setHovered(true)}>
      {resumes.map((resume, index) => { const active = index === selected; const side = index === (selected + 1) % 3 ? -1 : 1; return <motion.div key={resume.name} className="resume-layer" animate={{ rotate: active ? -2 : side * (hovered ? 16 : 11), x: active ? 0 : side * (hovered ? 112 : 75), y: active ? 0 : hovered ? 30 : 17, scale: active ? 1 : 0.93, zIndex: active ? 3 : 1 }} transition={{ type: "spring", stiffness: 150, damping: 24 }}><Button variant="ghost" className="resume-card" aria-label={`View ${resume.category} resume`} aria-pressed={active} onClick={() => setSelected(index)}><ResumePreview index={index} /></Button></motion.div>; })}
    </motion.div>
    <motion.div className="ats-badge" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}><span className="ats-icon"><Check size={20} /></span><div><strong>{atsMatch}% ATS Match</strong><span>Engineered to get through.</span></div><ShieldCheck size={17} className="text-accent" /></motion.div>
    <div className="executive-note"><span className="note-icon"><Globe2 size={21} /></span><div>Boardroom-ready.<br /><strong>Anywhere in the world.</strong></div></div>
    <div className="resume-selector" aria-label="Resume examples">{resumes.map((resume, index) => <Button variant="ghost" key={resume.category} className={selected === index ? "resume-tab selected" : "resume-tab"} onClick={() => setSelected(index)} aria-pressed={selected === index}><span className="tab-dot" />{resume.category}</Button>)}</div><span className="sample-caption">ILLUSTRATIVE EXECUTIVE PROFILES</span>
  </div></section>;
}
