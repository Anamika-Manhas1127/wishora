import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight, Gift, Heart, Mail, Sparkles, WandSparkles } from 'lucide-react';
import { occasions, templates } from '../data.js';
import CardArtwork from '../components/CardArtwork.jsx';
import GreetingCard from '../components/GreetingCard.jsx';

const testimonials = [
  { quote: 'It felt so much more personal than sending another text. My mum opened it three times.', name: 'Sofia M.', note: 'Made a birthday card' },
  { quote: 'The card looked like something I would have spent ages making. It took me two minutes.', name: 'Daniel R.', note: 'Celebrated a new job' },
  { quote: 'We sent one to our friends across the world and got the sweetest reaction.', name: 'Amara & Jules', note: 'An anniversary surprise' }
];

export default function Home() {
  const [preview, setPreview] = useState(null);
  return <main>
    <section className="hero">
      <div className="hero-glow hero-glow-a" /><div className="hero-glow hero-glow-b" />
      <div className="hero-inner">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="eyebrow"><span className="eyebrow-dot" /> A little more heart, delivered</div>
          <h1>Every feeling deserves a <em>beautiful</em> card.</h1>
          <p>Turn your heartfelt words into unforgettable digital greetings. Create, personalize, and share moments that matter.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/create">Create your card <ArrowRight size={17} /></Link><a className="button button-soft" href="#featured">Explore templates <ArrowDown size={16} /></a></div>
          <div className="hero-proof"><div className="avatar-stack"><span>M</span><span>A</span><span>J</span><span>+</span></div><span><b>Made for your kind of love.</b><br />A small gesture, a lasting feeling.</span></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .8, delay: .12 }}>
          <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" />
          <span className="float-note note-heart"><Heart size={20} fill="currentColor" /></span><span className="float-note note-spark"><Sparkles size={20} /></span>
          <div className="hero-card-shadow"><GreetingCard card={{ recipient: 'your favorite person', occasion: 'Just because', title: 'A note for you', message: 'The world feels a little brighter with you in it.', sender: 'someone who cares', template: 'floral' }} /></div>
          <div className="hero-postmark"><span>WITH<br />LOVE</span><Heart size={19} /></div>
          <div className="hero-sticker"><Gift size={18} /><span>thoughtfully<br />made by you</span></div>
        </motion.div>
      </div>
      <div className="hero-bottom"><span>MADE FOR THE MOMENTS THAT MATTER</span><span className="hero-scroll">SCROLL TO FEEL SOMETHING <ArrowDown size={14} /></span></div>
    </section>

    <section className="section occasions-section" id="explore">
      <div className="section-heading"><div><span className="eyebrow">Whatever the occasion</span><h2>There is a card for <em>that feeling.</em></h2></div><Link className="text-link" to="/create">Find your moment <ArrowUpRight size={16} /></Link></div>
      <div className="occasion-grid">
        {occasions.slice(0, 8).map((item, index) => <Link className={`occasion-tile tone-${item.color}`} key={item.name} to={`/create?occasion=${encodeURIComponent(item.name)}`}>
          <span className={`occasion-doodle doodle-${item.icon}`}><CardArtwork template={['floral', 'gold', 'illustrated', 'festival'][index % 4]} compact /></span>
          <span className="occasion-title">{item.name}</span><span className="occasion-desc">{item.detail}</span><ChevronRight className="occasion-arrow" size={17} />
        </Link>)}
      </div>
    </section>

    <section className="section featured-section" id="featured">
      <div className="section-heading"><div><span className="eyebrow">A few lovely places to start</span><h2>Meet your <em>new favorite</em> card.</h2></div><Link className="text-link" to="/create">See all designs <ArrowUpRight size={16} /></Link></div>
      <div className="featured-grid">{templates.slice(0, 4).map((template, index) => <motion.article className="featured-card" key={template.id} whileHover={{ y: -7 }} transition={{ duration: .2 }}>
        <button className="featured-art-button" onClick={() => setPreview(template)} aria-label={`Preview ${template.name}`}><CardArtwork template={template.style} /><span className="preview-chip">Quick preview <ArrowUpRight size={13} /></span></button>
        <div className="featured-meta"><div><span className="featured-type">{template.type}</span><h3>{template.name}</h3></div><span className="featured-index">0{index + 1}</span></div>
        <p>{template.detail}</p><div className="featured-actions"><button className="mini-link" onClick={() => setPreview(template)}>Preview <ArrowUpRight size={14} /></button><Link className="mini-link" to={`/create?template=${template.id}`}>Use this design <ArrowRight size={14} /></Link></div>
      </motion.article>)}</div>
    </section>

    <section className="how-section" id="about">
      <div className="how-inner"><div className="how-intro"><span className="eyebrow">A lovely little ritual</span><h2>From feeling to <em>forever saved.</em></h2><p>No design skills, no fuss. Just you, your words, and a card they will remember.</p><Link className="button button-dark" to="/create">Let's make something <ArrowRight size={16} /></Link></div>
        <div className="how-steps">
          {[{ number: '01', icon: WandSparkles, title: 'Choose a design', copy: 'Pick the occasion and a look that feels just right.' }, { number: '02', icon: Mail, title: 'Make it yours', copy: 'Add their name, your words, and all the little details.' }, { number: '03', icon: Heart, title: 'Send the feeling', copy: 'Open your card, save it, and share a link with them.' }].map((step) => <div className="how-step" key={step.number}><div className="step-icon"><step.icon size={21} /></div><div className="step-copy"><span>{step.number} / THE GOOD PART</span><h3>{step.title}</h3><p>{step.copy}</p></div><ArrowRight className="step-arrow" size={17} /></div>)}
        </div>
      </div>
    </section>

    <section className="features-strip"><div className="features-inner"><div><span className="eyebrow">Little details, lots of heart</span><h2>Thoughtful, from the <em>first click.</em></h2></div><div className="feature-points">{[['Personal by nature', 'Your words, their name, your kind of feeling.'], ['A little magic', 'A satisfying open-card moment, every time.'], ['Yours to keep', 'Save the card and share it with one simple link.']].map(([title, copy]) => <div className="feature-point" key={title}><span><Check size={16} /></span><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div></div></section>

    <section className="section testimonial-section"><div className="testimonial-title"><span className="eyebrow">Kind words from card-makers</span><h2>Small cards.<br /><em>Big feelings.</em></h2><p>Demo testimonials shown for the Wishora experience.</p></div><div className="testimonial-grid">{testimonials.map((item, i) => <article className={`testimonial-card testimonial-${i}`} key={item.name}><div className="quote-mark">“</div><p>{item.quote}</p><div className="testimonial-person"><span className="person-initial">{item.name.charAt(0)}</span><div><b>{item.name}</b><small>{item.note}</small></div></div></article>)}</div></section>

    <section className="final-cta"><div className="cta-flower">✿</div><span className="eyebrow">You have someone in mind, don't you?</span><h2>Make someone's day <em>special.</em></h2><p>The words are already there. Let's give them somewhere beautiful to live.</p><Link to="/create" className="button button-dark">Create your first card <ArrowRight size={17} /></Link></section>

    {preview && <div className="modal-backdrop" role="presentation" onClick={() => setPreview(null)}><div className="preview-modal" role="dialog" aria-modal="true" aria-label="Template preview" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setPreview(null)} aria-label="Close preview">×</button><CardArtwork template={preview.style} /><span className="eyebrow">{preview.type}</span><h2>{preview.name}</h2><p>{preview.detail}</p><Link className="button button-dark" to={`/create?template=${preview.id}`}>Make it yours <ArrowRight size={16} /></Link></div></div>}
  </main>;
}
