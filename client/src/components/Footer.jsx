import { Mail, ArrowUpRight } from 'lucide-react';
import Logo from './Logo.jsx';

export default function Footer() {
  return <footer className="footer" id="contact">
    <div className="footer-main">
      <div className="footer-about"><Logo light /><p>Making it easier to show up for the people who matter, one little note at a time.</p><a className="footer-mail" href="mailto:hello@wishora.example"><Mail size={15} /> hello@wishora.example</a></div>
      <div className="footer-col"><h4>Discover</h4><a href="/#explore">Explore occasions</a><a href="/#featured">Card templates</a><a href="/#about">How it works</a></div>
      <div className="footer-col"><h4>Your Wishora</h4><a href="/create">Create a card</a><a href="/my-cards">Saved cards</a><a href="mailto:hello@wishora.example">Get in touch</a></div>
      <div className="footer-note"><span className="footer-note-icon"><Mail size={18} /></span><p>A little more love<br />in your inbox?</p><a href="mailto:hello@wishora.example">Say hello <ArrowUpRight size={14} /></a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Wishora. Made with feeling.</span><span><a href="/privacy">Privacy</a> &nbsp;·&nbsp; <a href="/terms">Terms</a></span><span>For the moments that matter.</span></div>
  </footer>;
}
