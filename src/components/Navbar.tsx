import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { BookingOpener } from "@/lib/career-content";

const links = [{ label: "Transformations", id: "transformations" }, { label: "Process", id: "process" }, { label: "Packages", id: "packages" }, { label: "Client Wins", id: "client-wins" }, { label: "FAQ", id: "faq" }];
export function Brand({ light = false }: { light?: boolean }) {
  const [hasLogo, setHasLogo] = useState(false);
  useEffect(() => {
    const image = new Image();
    image.onload = () => setHasLogo(true);
    image.src = "/logo.png";
    return () => { image.onload = null; };
  }, []);
  return <a href="#top" className={`brand ${light ? "brand-light" : ""}`} aria-label="David Executive Career home">{hasLogo ? <img src="/logo.png" alt="" className="brand-logo" onError={() => setHasLogo(false)} /> : <span className="brand-monogram">D<span /></span>}<span className="brand-wordmark">DAVID<span>EXECUTIVE CAREER</span></span></a>;
}
export function Navbar({ onBook }: { onBook: BookingOpener }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="nav-inner"><Brand /><nav className="desktop-nav" aria-label="Main navigation">{links.map(link => <a key={link.id} href={`#${link.id}`}>{link.label}</a>)}</nav><div className="nav-actions"><Button onClick={() => onBook()} className="pill nav-book">Book Executive Audit<ArrowUpRight /></Button><Button size="icon" variant="ghost" className="mobile-menu" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div></div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(link => <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={16} /></a>)}<Button onClick={() => { setOpen(false); onBook(); }} className="pill">Book Executive Audit<ArrowUpRight /></Button></nav>}</header>;
}
