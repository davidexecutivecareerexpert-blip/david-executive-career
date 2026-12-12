import { useState } from "react";
import { ScanLine, Layers3, Fingerprint, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHeading } from "@/components/SectionHeading";
const processes = [
  [{ title: "Uncover your edge.", text: "We go beyond your job titles to understand your achievements, ambitions, and the value only you can bring." }, { title: "Engineer your narrative.", text: "Your experience becomes a precise, ATS-aligned executive resume that connects leadership with business impact." }, { title: "Own your next chapter.", text: "We refine every detail together, giving you a confident, boardroom-ready story for the opportunities ahead." }],
  [{ title: "Define your position.", text: "We align your career direction, leadership strengths, and target audience into a distinct executive positioning strategy." }, { title: "Build your presence.", text: "Your resume, LinkedIn profile, and executive biography speak with one clear, consistent, commercially compelling voice." }, { title: "Lead the conversation.", text: "Walk into your next opportunity with a complete executive identity and a narrative that holds up at the highest level." }],
];
const icons = [ScanLine, Layers3, Fingerprint];
export function ProcessSection() {
  const [mode, setMode] = useState(0);
  return <section id="process" className="process-section section-shell"><Reveal><div className="section-heading-row"><SectionHeading eyebrow="A CONSIDERED PROCESS" title={<>Extraordinary careers.<br /><em>No ordinary approach.</em></>} /><div className="process-tabs"><Button variant="ghost" aria-pressed={mode === 0} className={mode === 0 ? "active" : ""} onClick={() => setMode(0)}>Resume & CV Overhaul</Button><Button variant="ghost" aria-pressed={mode === 1} className={mode === 1 ? "active" : ""} onClick={() => setMode(1)}>Full Executive Branding</Button></div></div><div className="process-grid">{processes[mode]?.map((step, index) => { const Icon = icons[index] ?? ScanLine; return <div className="process-step" key={index}><div className="process-step-top"><span>0{index + 1}</span><div className="isometric-icon"><svg viewBox="0 0 100 65" aria-hidden="true"><path d="M50 5 95 29 50 54 5 29Z M5 39 50 64 95 39 M5 29v10 M95 29v10" /></svg><Icon size={28} strokeWidth={1} /></div>{index < 2 && <ArrowRight className="process-arrow" size={20} />}</div><h3>{step.title}</h3><p>{step.text}</p></div>; })}</div></Reveal></section>;
}
