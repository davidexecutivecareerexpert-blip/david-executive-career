import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/SectionHeading";
import { metrics } from "@/lib/career-content";
export function ImpactMetrics() {
  return <section className="metrics-section section-shell"><div className="metrics-intro"><span className="eyebrow">THE DIFFERENCE IS IN THE DETAILS.</span><p>And the results.</p></div><Reveal className="metrics-grid">{metrics.map(metric => <div className="metric" key={metric.label}><div className="metric-top"><span>{metric.number} / IMPACT</span><ArrowUpRight size={18} /></div><strong>{metric.value}</strong><h3>{metric.label}</h3><p>{metric.detail}</p></div>)}</Reveal></section>;
}
