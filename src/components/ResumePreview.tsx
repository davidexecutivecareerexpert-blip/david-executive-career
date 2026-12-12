import { resumes } from "@/lib/career-content";

export function ResumePreview({ index = 0, compact = false }: { index?: number; compact?: boolean }) {
  const resume = resumes[index] ?? resumes[0];
  return <div className={`resume-document ${compact ? "resume-compact" : ""}`}>
    <div className="resume-top"><span className="resume-initials">{resume.initials}</span><span className="resume-edition">THE EXECUTIVE EDITION</span></div>
    <div className="resume-name">{resume.name}</div><div className="resume-role">{resume.role}</div>
    <div className="resume-contact">NEW YORK, NY <span>•</span> LINKEDIN.COM/IN/{resume.initials.toLowerCase()} <span>•</span> GLOBAL MOBILITY</div>
    <div className="resume-rule" />
    <div className="resume-heading">EXECUTIVE PROFILE</div><p className="resume-summary">{resume.summary}</p>
    <div className="resume-heading">CAREER HIGHLIGHTS</div>
    <div className="resume-highlights"><div><strong>{index === 1 ? "$85M" : index === 2 ? "$28M" : "$240M"}</strong><span>{index === 1 ? "Portfolio ARR" : index === 2 ? "Cost savings" : "Enterprise value"}</span></div><div><strong>{index === 1 ? "46%" : index === 2 ? "24%" : "32%"}</strong><span>{index === 1 ? "Revenue growth" : index === 2 ? "Productivity gain" : "Margin growth"}</span></div><div><strong>{index === 1 ? "35" : index === 2 ? "16" : "12"}</strong><span>{index === 1 ? "Team members" : "Global markets"}</span></div></div>
    <div className="resume-heading">PROFESSIONAL EXPERIENCE</div><div className="resume-position">{resume.experience}</div><div className="resume-company">{resume.company}<span>2019 — PRESENT</span></div>
    <p className="resume-bullet">{resume.achievement}</p><p className="resume-bullet">Partnered with executive leadership to define strategy, strengthen governance, and unlock sustainable business growth.</p><p className="resume-bullet">Built high-performing teams with a culture of accountability and measurable impact.</p>
    <div className="resume-heading">CORE COMPETENCIES</div><div className="resume-skills">{resume.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
    <div className="resume-heading">EDUCATION & CREDENTIALS</div><div className="resume-position">MASTER OF BUSINESS ADMINISTRATION</div><div className="resume-company">STRATEGY & EXECUTIVE LEADERSHIP</div>
    <div className="resume-bottom"><span>DAVID EXECUTIVE CAREER</span><span>01</span></div>
  </div>;
}
