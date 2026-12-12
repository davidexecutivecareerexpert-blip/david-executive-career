import { loadArticles, saveArticles, type ExecutiveArticle } from './articlesStore'
import { getSiteSettings, saveSiteSettings } from './siteSettings'

export interface AutoPublishConfig {
  enabled: boolean
  intervalDays: 2 | 3
  focusCategory: 'All' | ExecutiveArticle['category']
  lastAutoPublishedAt: string
}

type BriefingTemplate = Omit<ExecutiveArticle, 'id' | 'publishedDate'>

const BRIEFING_BANK: BriefingTemplate[] = [
  {
    title: 'Retained Search Screening: The Twelve-Second Executive Relevance Test',
    category: 'Executive Search',
    readTime: '7 min read',
    summary: 'Retained partners test mandate fit, enterprise scope, and decision authority before they assess career chronology.',
    takeaways: ['Lead with the mandate problem.', 'Make enterprise scope visible.', 'Prove impact with board-relevant evidence.'],
    body: 'Retained executive search begins with a relevance test, not a traditional resume review. Within seconds, the partner is deciding whether the candidate has operated at the required level, navigated comparable complexity, and delivered outcomes that speak to the board’s immediate concern.\n\nThe executive dossier should therefore establish scope before chronology. A strong opening profile identifies the size of the operation, P&L or capital authority, geographic reach, stakeholder complexity, and the transformation led. Titles alone cannot carry that burden.\n\nThe strongest achievements follow a clear economic arc: the constraint, the decision, the execution, and the measured enterprise result. This structure gives search partners an immediate way to compare the candidate with the mandate and with other qualified leaders.\n\nThe final test is classification. Precise sector language, operating-model vocabulary, and executive taxonomy make the candidate easier to source, shortlist, and present to a committee.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Board-Level P&L Framing for the VP-to-CXO Transition',
    category: 'C-Suite Positioning',
    readTime: '8 min read',
    summary: 'CXO positioning moves beyond functional delivery toward capital allocation, enterprise risk, and durable stakeholder value.',
    takeaways: ['Frame decision rights, not activity.', 'Connect margin to strategic choices.', 'Show governance through material decisions.'],
    body: 'A VP resume can succeed by proving functional depth. A CXO dossier must prove enterprise judgment: how a leader allocates capital, manages risk, aligns stakeholders, and converts competing priorities into durable value.\n\nP&L evidence should describe the economic model behind the outcome. Identify the portfolio scale, margin or cash-flow levers, capital commitments, and decision rights. Then explain which trade-offs changed the trajectory and why they mattered to the enterprise.\n\nBoard governance is not a list of committees. It is evidence of transparency, foresight, accountability, and the ability to frame consequential decisions for directors. Show the questions you helped resolve, the risks you surfaced, and the outcomes that followed.\n\nThe most credible transition narrative makes readiness visible before the title changes. It links operational mastery to enterprise outcomes and demonstrates that the leader already thinks and acts at the next level.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Private Equity Portfolio Leadership: Turning Operating Metrics into Enterprise Value',
    category: 'C-Suite Positioning',
    readTime: '9 min read',
    summary: 'Portfolio leaders win attention when they connect operating interventions to EBITDA, cash conversion, risk, and exit readiness.',
    takeaways: ['Translate initiatives into EBITDA and cash.', 'Show sponsor-level decision discipline.', 'Make value creation repeatable across assets.'],
    body: 'Private equity portfolio leadership is judged through a different lens from conventional corporate management. The central question is not whether an initiative was well executed, but whether it improved enterprise value at the speed and certainty required by the investment thesis.\n\nA strong executive narrative connects operational decisions to EBITDA expansion, cash conversion, working-capital discipline, and risk reduction. It also shows how the leader prioritized a limited set of initiatives when capital, management attention, and time were constrained.\n\nSponsor-facing leadership requires a distinct communication rhythm. Leaders must make the facts clear, surface the downside early, distinguish controllable from external risk, and present a credible path from current performance to the next value-creation milestone.\n\nThe strongest portfolio executives also demonstrate repeatability. Their record shows that improvement was not tied to one asset, leader, or market cycle, but could be translated into a disciplined operating model across a broader portfolio.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'The Executive Dossier for Private Equity: Evidence of Value Creation at Speed',
    category: 'Executive Search',
    readTime: '8 min read',
    summary: 'Private equity search teams look for leaders who can diagnose quickly, prioritize decisively, and create measurable value under scrutiny.',
    takeaways: ['Show diagnosis and priority setting.', 'Use sponsor-grade metrics.', 'Demonstrate pace without sacrificing governance.'],
    body: 'Private equity search teams are assessing a leader’s ability to create value under compressed timelines. A conventional account of responsibilities does not establish that capability. The dossier must show how the executive diagnosed the business, selected the few interventions with the greatest leverage, and drove implementation.\n\nThe evidence should be expressed in sponsor-grade language: EBITDA, free cash flow, revenue quality, gross margin, working capital, customer concentration, and execution risk. The candidate should also show how these metrics moved and what trade-offs were required to achieve the result.\n\nThe leadership dimension matters equally. Sponsors need leaders who can mobilize management teams, make difficult decisions, and communicate transparently without creating organizational chaos. Evidence of pace, alignment, and accountability should appear throughout the narrative.\n\nA compelling private equity dossier avoids exaggerated transformation language. It uses exact scope, measured outcomes, and an honest account of the operating environment to establish credibility.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Global Executive Relocation: Positioning for London, New York, Dubai, and Singapore Mandates',
    category: 'Executive Search',
    readTime: '8 min read',
    summary: 'Cross-border positioning succeeds when regional achievements are translated into universal measures without losing market-specific relevance.',
    takeaways: ['Translate outcomes into global metrics.', 'Calibrate for each market’s expectations.', 'Show adaptability through operating evidence.'],
    body: 'Executives competing across London, New York, Dubai, and Singapore face a translation challenge. Their achievements may be substantial, but a hiring committee in another market may not immediately understand the scale, regulatory context, or commercial significance of the result.\n\nThe strongest positioning uses universal measures: revenue, margin, capital, workforce scale, market expansion, risk, and speed of transformation. It supplies only the context required to interpret those measures. This makes experience portable without flattening its distinctiveness.\n\nEach market carries its own leadership expectations. London mandates may emphasize governance and regulated complexity; New York searches often reward scale and commercial velocity; Dubai opportunities may prioritize transformation and regional growth; Singapore mandates may demand regional scale, technology fluency, and disciplined cross-border execution.\n\nA credible global dossier does not imply that one operating model fits every market. It demonstrates adaptability: the ability to preserve strategic intent while adjusting governance, talent, pace, and execution to local realities.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'The Global Executive Narrative: Making Regional Leadership Portable',
    category: 'C-Suite Positioning',
    readTime: '7 min read',
    summary: 'A globally credible leadership story preserves local depth while making scope, outcomes, and adaptability immediately legible.',
    takeaways: ['Define the universal leadership proposition.', 'Anchor outcomes in comparable measures.', 'Prove market adaptability with decisions.'],
    body: 'Global executive positioning is not achieved by adding more geography to a resume. It requires a coherent leadership proposition that can travel across markets while preserving the depth of regional experience.\n\nBegin with the capability that remains constant: enterprise transformation, commercial expansion, capital stewardship, talent leadership, or risk navigation. Then demonstrate that capability through outcomes that can be compared across contexts.\n\nThe candidate should also explain how decisions changed with market conditions. A leader who can describe the difference between scaling in a mature market and building in an emerging one demonstrates judgment, not merely mobility.\n\nThe result is a narrative that feels both international and specific. It gives global search partners confidence that the leader can operate across borders without losing accountability for local execution.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Executive Compensation Negotiation: Building the Full-Value Case',
    category: 'Board & Compensation',
    readTime: '9 min read',
    summary: 'Negotiating leverage begins with the economic case for the mandate, then aligns base, bonus, equity, and sign-on around that value.',
    takeaways: ['Lead with mandate economics.', 'Separate every component of total reward.', 'Negotiate the full package, not a single number.'],
    body: 'Executive compensation is a portfolio, not a single number. Base salary provides continuity, annual incentive creates performance alignment, equity links the leader to enterprise value, and sign-on can address transition risk or forfeited awards.\n\nThe negotiation begins before the package is discussed. The leader must articulate the scale of the mandate, the scarcity of the capability, the complexity of the transformation, and the financial value attached to successful execution. This establishes a defensible basis for market-aligned terms.\n\nEach component should then be assessed on its own logic. Bonus targets should reflect outcomes the leader can influence. Equity should be evaluated for grant size, vesting, performance conditions, dilution, and the expected value-creation horizon. Sign-on should address specific economic disruption rather than serve as a generic add-on.\n\nA disciplined negotiation protects both value and relationship. It prioritizes the terms that matter most, uses comparable evidence, tests the package as a whole, and keeps the conversation anchored to the mandate.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Base, Bonus, Equity, and Sign-On: A Boardroom Compensation Framework',
    category: 'Board & Compensation',
    readTime: '8 min read',
    summary: 'A structured framework helps executives evaluate each reward element and protect total value during a high-stakes offer discussion.',
    takeaways: ['Evaluate risk and timing by component.', 'Compare the economics of vesting and performance.', 'Protect the terms that support long-term value.'],
    body: 'Executives often negotiate compensation in sequence, which can conceal trade-offs between components. A boardroom framework evaluates the entire package by purpose, timing, risk, and expected value.\n\nBase salary should reflect market range, mandate scope, and the continuity expected from the role. Bonus architecture should define performance measures, threshold and target outcomes, payout timing, and the degree to which the executive controls those results.\n\nEquity requires deeper analysis. Grant size, vesting schedule, performance conditions, dilution, liquidity, and the enterprise value-creation plan all affect real value. A large headline number may carry limited economic significance if the conditions are unclear.\n\nSign-on compensation should address a specific transition cost or forfeited value. When the rationale is explicit, it is easier to negotiate responsibly and to avoid obscuring the underlying long-term package. The final decision should consider both immediate value and the quality of the opportunity.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'The Board-Level Executive Summary: What Directors Need in the First Thirty Seconds',
    category: 'C-Suite Positioning',
    readTime: '6 min read',
    summary: 'A board-ready opening establishes mandate fit, enterprise scope, governance maturity, and the value a leader is prepared to create.',
    takeaways: ['Start with enterprise scope.', 'Name governance and fiduciary relevance.', 'Use outcomes to establish authority.'],
    body: 'A board-level executive summary has one job: establish why the leader is credible for the mandate before the reader moves deeper into the career history. It must make scope, judgment, and enterprise impact immediately visible.\n\nThe opening should identify the leader’s strongest operating context, the scale of the organization or portfolio, and the nature of the value created. It should also make governance relevance explicit where the record supports it: capital allocation, risk, transformation, regulatory oversight, or stakeholder accountability.\n\nThe summary must be concise enough to be read quickly, but specific enough to resist generic comparison. Strong verbs and broad claims are not substitutes for scale, authority, and measured outcomes.\n\nWhen the opening is constructed correctly, every later section has a clearer interpretive frame. The board can understand the leader’s trajectory, the level of the decisions made, and the relevance of the record to the appointment.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Executive Search Taxonomy: Making a Leadership Record Easy to Source',
    category: 'Executive Search',
    readTime: '7 min read',
    summary: 'Precise taxonomy helps retained search partners classify, compare, and present executive candidates against a mandate.',
    takeaways: ['Use the language of the mandate.', 'Separate capability from generic leadership.', 'Keep taxonomy consistent across every channel.'],
    body: 'Executive search partners do not source candidates from a single phrase. They build a mental map of sector, operating model, leadership scope, geography, and transformation capability. The executive dossier should make that map easy to construct.\n\nTaxonomy begins with precise categories. A leader may be a commercial transformation executive, a global P&L owner, a regulated-industry operator, or a portfolio integration leader. Generic descriptions such as “strategic leader” provide little classification value.\n\nThe language should appear consistently across the executive summary, achievement headlines, LinkedIn profile, and outreach narrative. Inconsistency creates uncertainty and makes the candidate harder to compare with other shortlists.\n\nThe goal is not to overload the document with keywords. It is to use the right vocabulary where it adds meaning, so search partners can immediately understand the candidate’s arena of expertise and the type of mandate for which they are credible.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Executive M&A Integration: Demonstrating Post-Deal Leadership at Board Level',
    category: 'C-Suite Positioning',
    readTime: '8 min read',
    summary: 'M&A leadership becomes board-ready when the executive shows value capture, integration governance, and stakeholder alignment.',
    takeaways: ['Define the integration thesis.', 'Connect synergy to timing and accountability.', 'Show governance across cultures and markets.'],
    body: 'M&A integration is a high-visibility test of executive leadership. Boards look beyond transaction completion to the ability to capture value, maintain performance, retain talent, and integrate systems and cultures without destabilizing the core business.\n\nA strong executive narrative defines the integration thesis and the specific sources of value. It should identify the synergies targeted, the timing expected, the owners accountable, and the mechanisms used to monitor progress.\n\nIntegration governance is equally important. Leaders should show how decisions were escalated, how risks were surfaced, and how functional leaders remained aligned across entities and geographies.\n\nThe strongest record does not claim that every integration was effortless. It demonstrates disciplined management of uncertainty, transparent trade-offs, and measurable delivery against the deal case.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'The Executive Offer Review: Protecting Value Beyond the Headline Package',
    category: 'Board & Compensation',
    readTime: '7 min read',
    summary: 'A rigorous offer review examines economics, governance, role authority, and the conditions that determine whether the mandate can succeed.',
    takeaways: ['Evaluate authority alongside compensation.', 'Understand the conditions attached to incentive value.', 'Protect the mandate’s strategic clarity.'],
    body: 'An executive offer should be reviewed as a set of connected commitments: compensation, authority, governance, resources, accountability, and the conditions under which success will be measured.\n\nA strong package cannot compensate indefinitely for unclear decision rights or an unrealistic mandate. Leaders should examine the reporting line, board interface, investment authority, talent access, and the definition of the problem they are expected to solve.\n\nThe financial terms also require scrutiny. Incentive plans should have credible measures and transparent timing. Equity should be understood in the context of dilution and value creation. Sign-on terms should be reviewed for repayment, vesting, and transition implications.\n\nThe final decision should weigh the quality of the mandate alongside total reward. The most valuable appointment is one where authority, economics, and the leader’s ability to create impact are aligned.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1497366412874-3415097e2a5?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Boardroom Governance: The Director’s Test of Executive Judgment',
    category: 'C-Suite Positioning',
    readTime: '9 min read',
    summary: 'Governance credibility is demonstrated through disciplined judgment, transparent risk ownership, and the quality of decisions made under pressure.',
    takeaways: ['Show fiduciary-level decision quality.', 'Make risk ownership explicit.', 'Connect governance to enterprise outcomes.'],
    body: 'Boardroom governance is often described in the language of committees, reporting, and compliance. The deeper test is whether an executive can frame consequential decisions with enough clarity for directors to act with confidence.\n\nGovernance-ready leaders distinguish signal from noise. They identify the strategic choices, the range of outcomes, the assumptions that matter, and the risks that require board visibility. They do not confuse exhaustive reporting with sound judgement.\n\nThe executive’s record should show how decisions were prepared, challenged, and executed. Evidence of capital allocation, succession, risk appetite, regulatory exposure, or major transformation gives a board a concrete basis for assessing readiness.\n\nThe strongest governance narrative is restrained. It demonstrates accountability, candour, and the ability to protect long-term enterprise value while acting decisively in the present.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Private Equity Value Creation: From Investment Thesis to Operating Reality',
    category: 'Board & Compensation',
    readTime: '10 min read',
    summary: 'The most credible portfolio leaders translate the investment thesis into sequenced operating choices with measurable economic consequences.',
    takeaways: ['Convert thesis into a prioritized roadmap.', 'Measure value through EBITDA and cash.', 'Make accountability visible across the asset.'],
    body: 'An investment thesis is only as valuable as the operating decisions that bring it to life. Private equity leaders must translate a strategic hypothesis into a sequence of choices that improves revenue quality, margin, cash conversion, and risk-adjusted returns.\n\nThe first task is prioritization. Not every opportunity deserves equal management attention or capital. A high-performing executive identifies the few initiatives with the greatest leverage, defines the evidence required, and establishes a cadence for making corrections early.\n\nValue creation also demands transparent accountability. Functional leaders need clear targets, decision rights, and reporting that distinguishes progress from narrative. Sponsors need the same clarity, with risks surfaced before they become surprises.\n\nThe most persuasive leadership record shows the link between the thesis and the operating result. It explains what changed, why it mattered, how the business performed, and what became repeatable for the next phase of growth.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Retained Search Partner Psychology: What Shapes the Shortlist',
    category: 'Executive Search',
    readTime: '8 min read',
    summary: 'Search partners balance mandate fit, risk reduction, differentiation, and the quality of a candidate’s narrative when shaping a shortlist.',
    takeaways: ['Reduce perceived leadership risk.', 'Make differentiation easy to explain.', 'Build a narrative that survives committee review.'],
    body: 'A retained search partner is not simply matching keywords. The partner is managing a mandate on behalf of a board or executive committee, and every candidate introduces a measure of perceived risk.\n\nThat risk is reduced when the candidate’s scope, sector relevance, leadership style, and outcomes are easy to understand. A precise narrative helps the partner explain why the leader fits, why the leader is differentiated, and why the appointment is likely to succeed.\n\nThe best candidates also make the partner’s work easier. Their achievements are specific, comparable, and grounded in a clear operating context. They do not require the reader to infer scale or reconstruct the value created.\n\nThe shortlist is ultimately a story of confidence. A candidate who communicates authority, judgment, and mandate relevance with restraint gives the search partner a stronger case to present to the committee.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Cross-Border C-Suite Mobility: Competing Across Four Executive Markets',
    category: 'Executive Search',
    readTime: '9 min read',
    summary: 'Executive mobility depends on a credible cross-market proposition that preserves local depth while demonstrating global adaptability.',
    takeaways: ['Define the portable leadership proposition.', 'Calibrate governance and growth expectations.', 'Use evidence to prove adaptation.'],
    body: 'Cross-border executive mobility is not a question of geography alone. It depends on whether a leader can explain a durable proposition that travels across different governance models, growth environments, and stakeholder expectations.\n\nLondon, New York, Dubai, Singapore, and Zurich each reward distinct capabilities, but the underlying question remains consistent: can the leader create enterprise value in this context? The answer must be supported by comparable outcomes and a clear account of adaptation.\n\nThe executive narrative should therefore identify which capabilities remain constant and how delivery changes across markets. Regulatory complexity, capital availability, talent depth, customer behavior, and operating infrastructure all influence the method, not the purpose, of leadership.\n\nA strong cross-border dossier makes mobility credible without overstating it. It shows that the leader has learned, adjusted, and delivered in more than one environment while retaining accountability for results.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Executive Equity Structuring: Aligning Incentive with Enterprise Value',
    category: 'Board & Compensation',
    readTime: '10 min read',
    summary: 'Equity becomes a strategic tool when grant design, vesting, performance, dilution, and the value-creation horizon are assessed together.',
    takeaways: ['Understand the real economic exposure.', 'Align vesting with durable value creation.', 'Evaluate dilution and liquidity with discipline.'],
    body: 'Executive equity is frequently described by headline grant size, but real value depends on the interaction of ownership, vesting, performance conditions, dilution, liquidity, and the expected path of enterprise value.\n\nA disciplined executive evaluates the instrument rather than the label. Restricted shares, options, performance units, and long-term incentive plans carry different risk profiles and may reward different measures of success.\n\nThe structure should align with the mandate. A leader asked to transform the enterprise needs a horizon that permits durable change; a leader focused on integration or stabilization may require a different balance between near-term and long-term reward.\n\nThe final assessment must consider both upside and downside. Equity should reinforce accountability, retain the leader through the value-creation cycle, and reflect the scale of the commitment expected by the board.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Crisis Turnaround Leadership: Stabilizing the Enterprise Before Scaling It',
    category: 'C-Suite Positioning',
    readTime: '9 min read',
    summary: 'Turnaround leadership earns trust through rapid diagnosis, transparent priorities, cash discipline, and a credible path to sustainable performance.',
    takeaways: ['Stabilize cash and decision rhythm first.', 'Communicate with candour and pace.', 'Build a recovery plan that survives beyond the crisis.'],
    body: 'Crisis leadership begins with stabilisation, not a grand transformation narrative. The executive must establish cash visibility, decision cadence, risk ownership, and a clear understanding of which parts of the enterprise can be protected.\n\nThe first priorities should be explicit. Leaders must identify the critical constraints, create a reliable fact base, and communicate the sequence of action to employees, boards, lenders, and other stakeholders. Candour reduces uncertainty and establishes the credibility required for difficult decisions.\n\nA successful turnaround also preserves the future. Cost and cash actions cannot be allowed to destroy the capabilities required for recovery. The leader must distinguish temporary resilience from a sustainable operating model.\n\nThe strongest turnaround record shows both pace and judgment. It demonstrates how the executive created breathing room, restored performance, and left behind a business that could grow without reverting to crisis behavior.',
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=85',
  },
]

const slug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function publishNextScheduledArticle(
  focusCategory?: AutoPublishConfig['focusCategory'],
  recordSchedule = true,
): Promise<ExecutiveArticle | null> {
  return (async () => {
    const settings = getSiteSettings()
    const focus = focusCategory ?? settings.autoPublishConfig.focusCategory
    const existing = await loadArticles()
    const existingIds = new Set(existing.map((article) => article.id))
    const existingTitles = new Set(existing.map((article) => slug(article.title)))
    const candidates = BRIEFING_BANK.filter((article) =>
      (focus === 'All' || article.category === focus)
        && !existingIds.has(slug(article.title))
        && !existingTitles.has(slug(article.title)),
    )
    const next = candidates[0]
    if (!next) return null

    const publishedAt = new Date().toISOString()
    const article: ExecutiveArticle = {
      ...next,
      id: slug(next.title),
      publishedDate: publishedAt.slice(0, 10),
    }
    await saveArticles([article, ...existing])
    if (recordSchedule) {
      saveSiteSettings({
        ...settings,
        autoPublishConfig: {
          ...settings.autoPublishConfig,
          lastAutoPublishedAt: publishedAt,
        },
      })
    }
    return article
  })()
}

let activeCheck: Promise<ExecutiveArticle | null> | null = null

export function checkAndRunAutoPublish(): Promise<ExecutiveArticle | null> {
  if (activeCheck) return activeCheck
  activeCheck = (async () => {
    const settings = getSiteSettings()
    const config = settings.autoPublishConfig
    if (!config.enabled) return null

    const last = config.lastAutoPublishedAt ? new Date(config.lastAutoPublishedAt).getTime() : 0
    const elapsedDays = (Date.now() - last) / (24 * 60 * 60 * 1000)
    if (last && elapsedDays < config.intervalDays) return null
    return publishNextScheduledArticle(config.focusCategory)
  })()
  void activeCheck.finally(() => { activeCheck = null })
  return activeCheck
}
