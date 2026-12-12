const companies = ["McKinsey & Company", "Goldman Sachs", "Google", "Microsoft", "Deloitte.", "amazon", "stripe"];
export function LogoTicker() {
  return <section className="logo-section" aria-label="Global companies"><div className="section-shell"><div className="ticker-label">YOUR NEXT CHAPTER COULD BE HERE<span>THE WORLD’S MOST AMBITIOUS ORGANIZATIONS</span></div><div className="ticker-window"><div className="ticker-track">{[0, 1].map(copy => <div className="ticker-group" key={copy} aria-hidden={copy === 1}>{companies.map((company, index) => <span className={`company-logo company-${index}`} key={company}>{index === 3 && <span className="microsoft-symbol"><i /><i /><i /><i /></span>}{company}</span>)}</div>)}</div></div></div></section>;
}
