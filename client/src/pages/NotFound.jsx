import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default function NotFound() {
  return <main className="not-found"><span className="not-found-icon"><Sparkles size={29} /></span><span className="eyebrow">A tiny detour</span><h1>This page took<br /><em>a little daydream.</em></h1><p>We couldn't find the page you were looking for.</p><Link className="button button-dark" to="/"><ArrowLeft size={16} /> Back to Wishora</Link></main>;
}
