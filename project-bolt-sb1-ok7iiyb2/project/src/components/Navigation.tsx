import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/portfolio';

const links = [{ id: 'projects', label: 'Work' }, { id: 'experience', label: 'Experience' }, { id: 'about', label: 'About' }, { id: 'contact', label: 'Contact' }];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-15% 0px -55% 0px' });
    links.forEach(link => { const section = document.getElementById(link.id); if (section) observer.observe(section); });
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    const resize = () => { if (window.innerWidth > 760) setOpen(false); };
    window.addEventListener('keydown', close);
    window.addEventListener('resize', resize);
    return () => { observer.disconnect(); window.removeEventListener('keydown', close); window.removeEventListener('resize', resize); };
  }, []);
  return <header className="site-header">
    <nav className="nav shell" aria-label="Main navigation">
      <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Shubham Baghel, home"><span className="wordmark">SB<span>.</span></span><span className="brand-name">Shubham Baghel</span></a>
      <div className="desktop-nav">{links.map(link => <a key={link.id} href={'#' + link.id} className={active === link.id ? 'nav-link active' : 'nav-link'} aria-current={active === link.id ? 'location' : undefined}>{link.label}</a>)}</div>
      <a className="resume-link" href={profile.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15} /></a>
      <button className="menu-toggle icon-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </nav>
    <AnimatePresence>{open && <motion.div id="mobile-navigation" className="mobile-nav" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {links.map(link => <a key={link.id} href={'#' + link.id} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={20} /></a>)}
    </motion.div>}</AnimatePresence>
  </header>;
}
