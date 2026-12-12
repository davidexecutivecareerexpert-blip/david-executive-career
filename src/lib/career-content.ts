export const metrics = [
  { value: "94%", label: "Interview conversion", detail: "From overlooked to shortlisted.", number: "01" },
  { value: "+$48K", label: "Avg. compensation jump", detail: "Your next move. A bigger return.", number: "02" },
  { value: "1,200+", label: "Global leaders placed", detail: "Ambition, without borders.", number: "03" },
] as const;

export const atsMatch = 98;

export const resumes = [
  { name: "ALEXANDER MORGAN", initials: "AM", role: "CHIEF FINANCIAL OFFICER", category: "C-Suite CFO", headline: "Financial leadership. Enterprise impact.", summary: "Strategic finance executive with 18+ years building resilient, high-growth businesses. Trusted partner to boards, investors, and global leadership teams.", experience: "CHIEF FINANCIAL OFFICER", company: "GLOBAL ENTERPRISE GROUP", achievement: "Led a $240M transformation, improving operating margin by 32% across 12 international markets.", skills: ["Corporate Strategy", "M&A Leadership", "Capital Allocation"] },
  { name: "JORDAN BENNETT", initials: "JB", role: "VICE PRESIDENT OF PRODUCT", category: "VP of Product", headline: "Product vision. Measurable growth.", summary: "Product leader connecting customer insight with commercial strategy. A track record of building exceptional teams and scaling products that matter.", experience: "VICE PRESIDENT, PRODUCT", company: "VENTURE TECHNOLOGIES", achievement: "Scaled a product portfolio to $85M ARR, driving 46% growth through a customer-led roadmap.", skills: ["Product Strategy", "Team Leadership", "Go-to-Market"] },
  { name: "ELENA RICHARDS", initials: "ER", role: "GLOBAL OPERATIONS DIRECTOR", category: "Global Director", headline: "Global perspective. Operational excellence.", summary: "International operations leader translating ambitious strategy into lasting results. Deep experience across complex markets and distributed teams.", experience: "GLOBAL DIRECTOR, OPERATIONS", company: "INTERNATIONAL PARTNERS", achievement: "Unified operations across 16 countries, delivering $28M in savings and a 24% productivity gain.", skills: ["Global Operations", "Transformation", "Business Leadership"] },
] as const;

export const careerTiers = ["Senior Manager", "VP / Director", "C-Suite / Board"] as const;
export type CareerTier = (typeof careerTiers)[number];
export const transformations: Record<CareerTier, { name: string; role: string; before: string; after: string; pin: string }> = {
  "Senior Manager": { name: "SARAH MITCHELL", role: "SENIOR STRATEGY MANAGER", before: "Responsible for managing projects and working with cross-functional teams to improve business performance.", after: "Directed a 12-person cross-functional team to deliver a $4.2M efficiency program, reducing time-to-market by 31%.", pin: "Ownership + scope + measurable impact" },
  "VP / Director": { name: "JORDAN BENNETT", role: "VICE PRESIDENT OF PRODUCT", before: "Managed the product team and helped develop new products. Responsible for the roadmap and stakeholder meetings.", after: "Built and led a 35-person product organization, scaling annual recurring revenue from $24M to $85M in three years.", pin: "From team manager to growth architect" },
  "C-Suite / Board": { name: "ALEXANDER MORGAN", role: "CHIEF FINANCIAL OFFICER", before: "Oversaw financial operations, prepared reports, and worked with the board on budgets and business planning.", after: "Architected a $240M enterprise transformation across 12 markets, expanding operating margin by 32% and positioning the business for acquisition.", pin: "Board-level narrative. Enterprise-level results." },
};

export const packages = [
  { name: "Executive Resume", subtitle: "A sharper story. A stronger first impression.", audience: "For your next strategic move", assets: ["Executive resume", "ATS optimization", "Career narrative", "Cover letter"] },
  { name: "Executive Suite", subtitle: "One powerful narrative, everywhere you show up.", audience: "For leaders ready to step up", assets: ["Executive resume", "ATS optimization", "Career narrative", "Cover letter", "LinkedIn transformation", "Executive biography"] },
  { name: "C-Suite Boardroom", subtitle: "Position your legacy for the highest level.", audience: "For C-suite and board ambitions", assets: ["Executive resume", "ATS optimization", "Career narrative", "Cover letter", "LinkedIn transformation", "Executive biography", "Board-ready profile", "Interview positioning"] },
] as const;

export type BookingOpener = (packageName?: string) => void;