import { Link2, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Postly home">
        <span className="brand-mark"><Link2 size={18} strokeWidth={2.5} /></span>
        <span>postly<span className="brand-period">.</span></span>
      </a>
      <nav className="header-nav" aria-label="Main navigation">
        <a href="#how-it-works">How it works</a>
        <a href="mailto:hello@postly.example">Say hello <span aria-hidden="true">↗</span></a>
      </nav>
      <button className="mobile-menu" type="button" aria-label="Open menu"><Menu size={21} /></button>
    </header>
  );
}
