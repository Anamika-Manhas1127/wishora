import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, ExternalLink, HardDrive, LoaderCircle, Plus, Search, Share2, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { templates } from '../data.js';
import { cardsStore } from '../services/cardStorage.js';
import { createShareHref } from '../services/share.js';
import GreetingCard from '../components/GreetingCard.jsx';

const dateLabel = (date) => new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

export default function MyCards() {
  const [cards, setCards] = useState([]);
  const [search, setSearch] = useState('');
  const [occasion, setOccasion] = useState('');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  async function loadCards() {
    setLoading(true);
    try {
      setCards(cardsStore.list({ search, occasion, sort }));
      setLoadError('');
    } catch (error) {
      setLoadError(error.message || 'Saved cards could not be loaded.');
      toast.error(error.message || 'Saved cards could not be loaded.');
    }
    finally { setLoading(false); }
  }
  useEffect(() => {
    const timer = setTimeout(loadCards, 250);
    return () => clearTimeout(timer);
  }, [search, occasion, sort]);

  async function deleteCard(card) {
    if (!window.confirm(`Delete the card for ${card.recipient}? This cannot be undone.`)) return;
    try {
      cardsStore.remove(card._id);
      setCards((current) => current.filter((item) => item._id !== card._id));
      toast.success('Card deleted.');
    } catch (error) { toast.error(error.message || 'This card could not be deleted.'); }
  }
  async function shareCard(id) {
    try {
      const card = cardsStore.get(id);
      if (!card) { toast.error('That card is no longer saved in this browser.'); return; }
      const url = new URL(createShareHref(card), window.location.origin).href;
      if (navigator.share) await navigator.share({ title: 'A little something for you', url });
      else { await navigator.clipboard.writeText(url); toast.success('Your private card link is copied.'); }
    } catch (error) { if (error.name !== 'AbortError') toast.error('The card link could not be shared.'); }
  }

  return <main className="my-cards-page">
    <div className="dashboard-heading"><div><span className="eyebrow">The little things you've made</span><h1>Your <em>cardshelf.</em></h1><p>Every thoughtful thing, all in one lovely place.</p></div><Link to="/create" className="button button-dark"><Plus size={17} /> Make a new card</Link></div>
    <div className="cards-toolbar"><label className="search-field"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Find a card or a person..." aria-label="Search cards" /></label><label className="filter-field"><span>Occasion</span><select value={occasion} onChange={(e) => setOccasion(e.target.value)}><option value="">All occasions</option>{['Birthday', 'Anniversary', 'Friendship', 'Festivals', 'Congratulations', 'Thank You', "Valentine's Day", 'Graduation', 'Good Luck', 'Custom'].map((item) => <option key={item}>{item}</option>)}</select></label><label className="filter-field"><span>Sort by</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label></div>
    <div className="local-storage-note"><HardDrive size={15} /><span>Your cards are saved only in this browser on this device. Share links carry a snapshot of the card, so share them only with people you trust.</span></div>
    {loading ? <div className="page-loading"><LoaderCircle className="spin" />Gathering your cards...</div> : loadError ? <div className="empty-state"><span className="eyebrow">Your cards are still on this device</span><h2>We couldn't open your cards.</h2><p>{loadError}</p><button className="button button-dark" onClick={loadCards}>Try again <ArrowRight size={16} /></button></div> : cards.length === 0 ? <div className="empty-state"><div className="empty-art"><span>✿</span><i>✦</i><b>♡</b></div><span className="eyebrow">{search || occasion ? 'Nothing by that name just yet' : 'A blank shelf is full of possibility'}</span><h2>{search || occasion ? 'No cards found.' : 'Your first card is waiting.'}</h2><p>{search || occasion ? 'Try another search or clear the occasion filter.' : 'Make a little something for someone you love. It only takes a moment.'}</p>{!search && !occasion && <Link className="button button-dark" to="/create">Create your first card <ArrowRight size={16} /></Link>}</div> : <>
      <div className="cards-count"><span>{cards.length} {cards.length === 1 ? 'card' : 'cards'} made with love</span><Clock3 size={14} /> Saved to your Wishora shelf</div>
      <div className="saved-grid">{cards.map((card) => {
        const template = templates.find((item) => item.id === card.template);
        return <article className="saved-card" key={card._id}><Link className={`saved-card-art card-${card.template}`} to={`/card/${card._id}`} aria-label={`Open ${card.recipient}'s greeting card`}><GreetingCard card={{ ...card, template: template?.style || card.template }} compact /><span className="saved-card-open"><ExternalLink size={16} /></span></Link>
          <div className="saved-card-info"><div><span className="featured-type">{card.occasion}</span><h3>For {card.recipient}</h3><span className="saved-date">{dateLabel(card.createdAt)}</span></div></div><p className="saved-message">&ldquo;{card.message}&rdquo;</p>
          <div className="saved-card-actions"><Link to={`/create/${card._id}`}>Edit <ArrowRight size={14} /></Link><button onClick={() => shareCard(card._id)} aria-label="Share card"><Share2 size={15} /></button><button onClick={() => deleteCard(card)} aria-label="Delete card"><Trash2 size={15} /></button></div>
        </article>;
      })}</div>
    </>}
  </main>;
}
