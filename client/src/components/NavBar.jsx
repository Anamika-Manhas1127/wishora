import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Logo from './Logo.jsx';

const links = [
  ['Explore cards', '/#explore'],
  ['Create a card', '/create'],
  ['My cards', '/my-cards'],
  ['About', '/#about'],
  ['Contact', '/#contact']
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <nav className="nav-shell" aria-label="Main navigation">
      <Logo />
      <div className={`nav-links ${open ? 'nav-open' : ''}`}>
        {links.map(([label, href]) => href.startsWith('/#')
          ? <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          : <NavLink key={label} to={href} onClick={() => setOpen(false)}>{label}</NavLink>)}
      </div>
      <Link to="/create" className="nav-cta">Get started <ArrowUpRight size={16} /></Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
    </nav>
  </header>;
}
