import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, LoaderCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { cardsStore } from '../services/cardStorage.js';
import { readSharedCard } from '../services/share.js';
import { templates } from '../data.js';
import GreetingCard from '../components/GreetingCard.jsx';

export default function PublicCard() {
  const { id } = useParams();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    try {
      const sharedCard = readSharedCard(id, window.location.hash);
      const localCard = sharedCard || cardsStore.get(id);
      if (!localCard) throw new Error('This card is not stored in this browser. Ask the sender for the complete share link.');
      setCard(localCard);
    } catch (requestError) {
      setError(requestError.message || 'This card could not be opened.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  if (loading) return <div className="page-loading"><LoaderCircle className="spin" />A little something is on its way...</div>;
  if (error) return <main className="shared-error"><span className="eyebrow">This little note is missing</span><h1>We couldn't find that card.</h1><p>{error}</p><Link className="button button-dark" to="/">Back to Wishora <ArrowRight size={16} /></Link></main>;
  const template = templates.find((item) => item.id === card.template);
  return <main className="shared-page">
    <div className="shared-brand"><span className="brand-mark"><Sparkles size={18} /></span> a little wishora for you</div>
    <div className="shared-card-stage">
      <div className="shared-glow" />
      <motion.div className="shared-card-motion" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
        <GreetingCard card={{ ...card, template: template?.style || card.template }} isOpen={opened} onOpen={() => setOpened(true)} />
      </motion.div>
      {!opened && <button className="button button-dark shared-open" onClick={() => setOpened(true)}>Open your card <ArrowRight size={16} /></button>}
      {opened && <div className="shared-actions"><p>Made with care, just for you.</p><small>This card was shared as a link and is not stored on a Wishora server.</small><Link to="/create" className="text-link">Make one for someone <ArrowRight size={15} /></Link></div>}
    </div>
    <footer className="shared-footer"><Link to="/" className="brand">wishora<span className="brand-period">.</span></Link><span>For the moments that matter.</span></footer>
  </main>;
}
