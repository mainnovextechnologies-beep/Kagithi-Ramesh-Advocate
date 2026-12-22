import { useState } from "react";
import { Menu, X, Scale, Phone } from "lucide-react";

const links = [
  ["Home", "#home"], ["About", "#about"], ["Services", "#services"],
  ["Gallery", "#gallery"], ["Reviews", "#reviews"], ["Contact", "#contact"]
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="container nav-wrap">
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        <span className="brand-mark"><Scale size={23} /></span>
        <span><strong>KAGITHI RAMESH</strong><small>ADVOCATE · LEGAL SERVICES</small></span>
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <nav className={open ? "main-nav is-open" : "main-nav"}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#enquiry" onClick={() => setOpen(false)}><Phone size={15} /> Book Consultation</a>
      </nav>
    </div>
  </header>;
}