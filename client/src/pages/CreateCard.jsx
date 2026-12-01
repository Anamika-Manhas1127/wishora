import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Download, Link2, LoaderCircle, RotateCcw, Share2, Sparkles } from 'lucide-react';
import { toast } from 'react-toastify';
import { toPng } from 'html-to-image';
import { occasions, templates } from '../data.js';
import { cardsStore, normalizeCardData } from '../services/cardStorage.js';
import { createShareHref } from '../services/share.js';
import GreetingCard from '../components/GreetingCard.jsx';

const initial = { recipient: '', sender: '', title: '', message: '', occasion: '', template: 'floral', theme: 'rose', font: 'script', fontSize: 20, alignment: 'center', animation: 'confetti' };
const steps = ['Occasion', 'Your message', 'Design', 'Finishing touches', 'The reveal'];
const cardFields = ['recipient', 'sender', 'title', 'message', 'occasion', 'template', 'theme', 'font', 'fontSize', 'alignment', 'animation'];

export default function CreateCard() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [card, setCard] = useState(initial);
  const [step, setStep] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [savedId, setSavedId] = useState(id || null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(Boolean(id));
  const cardRef = useRef(null);
  const selectedTemplate = useMemo(() => templates.find((item) => item.id === card.template) || templates[0], [card.template]);

  useEffect(() => {
    const occasion = searchParams.get('occasion');
    const template = searchParams.get('template');
    if (occasion && occasions.some((item) => item.name === occasion)) setCard((current) => ({ ...current, occasion }));
    if (template && templates.some((item) => item.id === template)) {
      const chosen = templates.find((item) => item.id === template);
      setCard((current) => ({ ...current, template: chosen.id, theme: chosen.theme, font: chosen.font }));
    }
  }, [searchParams]);

  useEffect(() => {
    if (!id) return;
    try {
      const data = cardsStore.get(id);
      if (!data) throw new Error('That card is no longer saved in this browser.');
      setCard(data);
      setSavedId(data._id);
      setStep(0);
    } catch (error) {
      toast.error(error.message || 'This card could not be opened.');
      navigate('/my-cards');
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  function change(field, value) { setCard((current) => ({ ...current, [field]: value })); }
  function next() {
    if (step === 0 && !card.occasion) return toast.info('Choose an occasion to get started.');
    if (step === 1 && (!card.recipient.trim() || !card.message.trim())) return toast.info('Add a recipient and a personal message to continue.');
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }
  async function saveCard() {
    setBusy(true);
    try {
      const payload = normalizeCardData(Object.fromEntries(cardFields.map((field) => [field, card[field]])));
      const saved = savedId ? cardsStore.update(savedId, payload) : cardsStore.create(payload);
      setSavedId(saved._id);
      if (!savedId) navigate(`/create/${saved._id}`, { replace: true });
      toast.success(savedId ? 'Your card has been updated.' : 'Your card is safely saved.');
    } catch (error) { toast.error(error.message || 'This card could not be saved.'); }
    finally { setBusy(false); }
  }
  function shareHref() {
    try {
      return createShareHref({ ...normalizeCardData(card), _id: savedId || 'new-card' });
    } catch (error) {
      toast.info(error.message);
      return null;
    }
  }
  async function copyLink() {
    const href = shareHref();
    if (!href) return;
    try {
      await navigator.clipboard.writeText(new URL(href, window.location.origin).href);
      toast.success('Your private card link is copied.');
    } catch { toast.error('Clipboard access is unavailable in this browser.'); }
  }
  async function shareCard() {
    const href = shareHref();
    if (!href) return;
    const url = new URL(href, window.location.origin).href;
    if (navigator.share) {
      try { await navigator.share({ title: card.title || `A card for ${card.recipient}`, text: 'A little something made just for you.', url }); }
      catch (error) { if (error.name !== 'AbortError') toast.error('Sharing could not be opened.'); }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        toast.success('Your private card link is copied.');
      } catch { toast.error('Sharing and clipboard access are unavailable in this browser.'); }
    }
  }
  async function downloadCard() {
    if (!cardRef.current) return;
    try {
      const image = await toPng(cardRef.current, { pixelRatio: 2, cacheBust: true });
      const anchor = document.createElement('a');
      anchor.download = `wishora-${(card.recipient || 'greeting').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
      anchor.href = image;
      anchor.click();
      toast.success('Your card is ready to keep.');
    } catch { toast.error('This card could not be downloaded. Please try again.'); }
  }

  if (loading) return <div className="page-loading"><LoaderCircle className="spin" />Opening your card editor...</div>;
  return <main className="creator-page">
    <div className="creator-heading"><Link to="/my-cards" className="back-link"><ArrowLeft size={16} /> My cards</Link><span className="eyebrow">A little something, made by you</span><h1>Let's make it <em>mean something.</em></h1><p>Every card starts with a person in mind.</p></div>
    <div className="creator-layout">
      <section className="creator-panel">
        <div className="stepper">{steps.map((label, index) => <button key={label} onClick={() => index < step && setStep(index)} className={`stepper-item ${step === index ? 'current' : ''} ${step > index ? 'complete' : ''}`} aria-current={step === index ? 'step' : undefined}><span>{step > index ? <Check size={13} /> : `0${index + 1}`}</span><small>{label}</small></button>)}</div>
        <AnimatePresence mode="wait">
          <motion.div className="creator-step" key={step} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: .2 }}>
            {step === 0 && <><span className="eyebrow">First things first</span><h2>What are we celebrating?</h2><p>Pick the moment you're making this card for.</p><div className="occasion-pick-grid">{occasions.map((item) => <button key={item.name} className={`occasion-pick tone-${item.color} ${card.occasion === item.name ? 'picked' : ''}`} onClick={() => change('occasion', item.name)}><span className="pick-sparkle">✳</span><span>{item.name}</span>{card.occasion === item.name && <Check size={15} />}</button>)}</div></>}
            {step === 1 && <><span className="eyebrow">The words that matter</span><h2>Make it personal.</h2><p>There is no perfect thing to say. Just say it your way.</p><label className="field-label">Their name<input value={card.recipient} onChange={(e) => change('recipient', e.target.value)} placeholder="e.g. Jamie" maxLength={80} /></label><label className="field-label">Your name <span className="optional">(optional)</span><input value={card.sender} onChange={(e) => change('sender', e.target.value)} placeholder="e.g. Alex" maxLength={80} /></label><label className="field-label">A little title <span className="optional">(optional)</span><input value={card.title} onChange={(e) => change('title', e.target.value)} placeholder="e.g. To my favorite person" maxLength={100} /></label><label className="field-label">Your message<textarea value={card.message} onChange={(e) => change('message', e.target.value)} placeholder="Write the thing you want them to remember..." rows={5} maxLength={1200} /><span className="char-count">{card.message.length}/1200</span></label></>}
            {step === 2 && <><span className="eyebrow">A look that feels like them</span><h2>Pick your paper.</h2><p>Choose the design that says what you can't quite put into words.</p><div className="template-pick-grid">{templates.map((item) => <button key={item.id} className={`template-option ${card.template === item.id ? 'chosen' : ''}`} onClick={() => { change('template', item.id); change('theme', item.theme); change('font', item.font); }}><span className={`template-swatch card-${item.style}`}><span className="swatch-stamp">✳</span><span className="swatch-name">{item.name}</span></span><span className="template-option-title">{item.name}{card.template === item.id && <Check size={15} />}</span><small>{item.type}</small></button>)}</div></>}
            {step === 3 && <><span className="eyebrow">The finishing touches</span><h2>Make it feel like yours.</h2><p>Play with the little details. Your live preview is right beside you.</p><label className="field-label">Color palette<select value={card.theme} onChange={(e) => change('theme', e.target.value)}><option value="rose">Rose and blush</option><option value="lavender">Soft lavender</option><option value="peach">Peach sunshine</option><option value="cream">Warm cream</option><option value="blue">Blue skies</option><option value="gold">Golden hour</option><option value="lilac">Lilac daydream</option><option value="mint">Mint and fresh</option><option value="festival">Festival lights</option></select><ChevronDown size={15} className="select-chevron" /></label><label className="field-label">Typography<select value={card.font} onChange={(e) => change('font', e.target.value)}><option value="serif">Classic serif</option><option value="script">Handwritten script</option><option value="sans">Modern sans</option></select><ChevronDown size={15} className="select-chevron" /></label><div className="field-label">Message size <div className="range-row"><span>Small</span><input type="range" min="14" max="30" value={card.fontSize} onChange={(e) => change('fontSize', Number(e.target.value))} /><span>Large</span></div></div><div className="field-label">Message alignment <div className="align-options">{['left', 'center', 'right'].map((align) => <button key={align} className={card.alignment === align ? 'selected' : ''} onClick={() => change('alignment', align)}>{align}</button>)}</div></div><label className="field-label">Opening moment<select value={card.animation} onChange={(e) => change('animation', e.target.value)}><option value="confetti">Confetti celebration</option><option value="hearts">Floating hearts</option><option value="stars">Twinkling stars</option><option value="petals">Rose petals</option></select><ChevronDown size={15} className="select-chevron" /></label></>}
            {step === 4 && <><span className="eyebrow">The best part</span><h2>Ready for the <em>reveal?</em></h2><p>Give it a little open, then save or share your creation.</p><div className="reveal-card-wrap"><GreetingCard card={card} isOpen={isOpen} onOpen={() => setIsOpen(true)} /></div><div className={`particle-burst burst-${card.animation} ${isOpen ? 'burst-active' : ''}`} aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ '--i': i }}>{card.animation === 'hearts' ? '♥' : card.animation === 'petals' ? '✿' : card.animation === 'stars' ? '✦' : '✳'}</span>)}</div><div className="reveal-actions"><button className="button button-soft" onClick={() => setIsOpen(!isOpen)}><RotateCcw size={16} /> {isOpen ? 'Replay the reveal' : 'Open your card'}</button><button className="button button-soft" onClick={downloadCard}><Download size={16} /> Download</button></div><div className="save-actions"><button className="button button-dark" onClick={saveCard} disabled={busy}>{busy ? <LoaderCircle className="spin" size={16} /> : <Check size={16} />}{savedId ? 'Save changes' : 'Save your card'}</button><button className="button button-outline" onClick={copyLink}><Link2 size={16} /> Copy link</button><button className="button button-outline" onClick={shareCard}><Share2 size={16} /> Share</button></div>{savedId && <p className="saved-hint">Saved on this device. <Link to={`/card/${savedId}`}>Open saved card <ArrowRight size={13} /></Link></p>}</>}
          </motion.div>
        </AnimatePresence>
        <div className="creator-navigation">{step > 0 && <button className="back-link" onClick={() => setStep(step - 1)}><ArrowLeft size={16} /> Back</button>}{step < steps.length - 1 && <button className="button button-dark" onClick={next}>Next step <ArrowRight size={16} /></button>}</div>
      </section>
      <aside className="live-preview"><div className="preview-head"><div><span className="eyebrow">Your little masterpiece</span><h3>Live preview</h3></div><span className="live-indicator">LIVE</span></div><div className={`preview-stage theme-${card.theme}`}><div className="preview-spark spark-a">✦</div><div className="preview-spark spark-b">✳</div><GreetingCard card={{ ...card, template: selectedTemplate.style }} isOpen /><span className="preview-stage-caption"><Sparkles size={13} /> Looks good already</span></div><p className="preview-private"><Check size={14} /> Your message stays yours until you share it.</p></aside>
    </div>
    <div className="hidden-download"><GreetingCard card={{ ...card, template: selectedTemplate.style }} isOpen innerRef={cardRef} /></div>
  </main>;
}
