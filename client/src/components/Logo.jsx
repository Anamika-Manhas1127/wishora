import { Link } from 'react-router-dom';
import { Flower2 } from 'lucide-react';

export default function Logo({ light = false }) {
  return <Link className={`brand ${light ? 'brand-light' : ''}`} to="/" aria-label="Wishora home">
    <span className="brand-mark"><Flower2 size={21} strokeWidth={1.8} /></span>
    <span>wishora<span className="brand-period">.</span></span>
  </Link>;
}
