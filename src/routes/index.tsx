import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { LogoTicker } from "@/components/LogoTicker";
import { ImpactMetrics } from "@/components/ImpactMetrics";
import { BeforeAfterViewer } from "@/components/BeforeAfterViewer";
import { ProcessSection } from "@/components/ProcessSection";
import { CareerCapsule } from "@/components/CareerCapsule";
import { TestimonialsAndFaq } from "@/components/TestimonialsAndFaq";
import { BookingModal } from "@/components/BookingModal";
import { Footer } from "@/components/Footer";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "David Executive Career | Executive Resumes & Personal Branding" },
      { name: "description", content: "Explore executive resume transformations, career branding packages, and a considered approach to your next leadership move with David Executive Career." },
      { property: "og:title", content: "David Executive Career | Your Next Leadership Chapter" },
      { property: "og:description", content: "Executive resumes and distinctive personal branding for senior managers, directors, and C-suite leaders with global ambitions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [open, setOpen] = useState(false);
  const [packageName, setPackageName] = useState("Executive Audit");
  const onBook = (name = "Executive Audit") => {
    setPackageName(name);
    setOpen(true);
  };
  return (
    <div id="top">
      <Navbar onBook={onBook} />
      <main>
        <HeroSection onBook={onBook} />
        <LogoTicker />
        <ImpactMetrics />
        <BeforeAfterViewer />
        <ProcessSection />
        <CareerCapsule onBook={onBook} />
        <TestimonialsAndFaq onBook={onBook} />
      </main>
      <Footer onBook={onBook} />
      <BookingModal open={open} onOpenChange={setOpen} packageName={packageName} />
    </div>
  );
}
