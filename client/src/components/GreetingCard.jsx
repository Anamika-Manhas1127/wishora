import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function GreetingCard({ card, isOpen = true, onOpen, innerRef, compact = false }) {
  const style = card?.template || 'floral';
  return <div className={`greeting-card-wrap ${compact ? 'greeting-compact' : ''}`} ref={innerRef}>
    <motion.article
      className={`greeting-card card-${style} theme-${card?.theme || 'rose'} ${isOpen ? 'is-revealed' : 'is-closed'}`}
      initial={false}
      animate={{ rotateY: isOpen ? 0 : -5, scale: isOpen ? 1 : 0.97 }}
      transition={{ type: 'spring', stiffness: 90, damping: 16 }}
      aria-label={`${card?.occasion || 'Greeting'} card for ${card?.recipient || 'your friend'}`}
    >
      <div className="greeting-decoration"><span>✦</span><Sparkles size={18} /><span>✦</span></div>
      <div className="greeting-overline">{card?.title || card?.occasion || 'A little note for you'}</div>
      <div className="greeting-recipient">{card?.recipient ? `Dear ${card.recipient},` : 'Dear someone lovely,'}</div>
      <p className="greeting-message" style={{ fontSize: `${compact ? 15 : card?.fontSize || 20}px`, textAlign: card?.alignment || 'center', fontFamily: card?.font === 'script' ? 'var(--font-script)' : card?.font === 'sans' ? 'var(--font-sans)' : 'var(--font-serif)' }}>
        {card?.message || 'A little note can make an ordinary day feel extraordinary.'}
      </p>
      <div className="greeting-signoff">{card?.sender ? `With love, ${card.sender}` : 'With all my love'}</div>
      <div className="greeting-footer">wishora<span>.</span></div>
    </motion.article>
    {!isOpen && <button className="envelope-cover" onClick={onOpen} aria-label="Open greeting card">
      <span className="envelope-seal"><Sparkles size={24} /></span>
      <span className="envelope-label">A little something for {card?.recipient || 'you'}</span>
    </button>}
  </div>;
}
