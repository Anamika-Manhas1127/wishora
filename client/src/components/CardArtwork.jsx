import { Sparkles } from 'lucide-react';

const shapes = {
  floral: <><span className="art-flower flower-one">✿</span><span className="art-flower flower-two">❀</span><span className="art-leaf leaf-one" /><span className="art-leaf leaf-two" /></>,
  minimal: <><span className="art-sun" /><span className="art-horizon" /></>,
  birthday: <><span className="art-balloon balloon-one" /><span className="art-balloon balloon-two" /><span className="art-balloon balloon-three" /><span className="art-confetti">✦</span></>,
  illustrated: <><span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" /><span className="art-star">✳</span></>,
  gold: <><span className="art-gold-ring" /><span className="art-gold-flower">✺</span></>,
  scrapbook: <><span className="art-sticker sticker-one">good<br />things</span><span className="art-sticker sticker-two">♡</span><span className="art-sparkle">✦</span></>,
  festival: <><span className="art-lantern lantern-one" /><span className="art-lantern lantern-two" /><span className="art-light-string">· · · · · · ·</span></>,
  modern: <><span className="art-modern-circle" /><span className="art-modern-star">✳</span></>
};

export default function CardArtwork({ template = 'floral', compact = false }) {
  return <div className={`card-art art-${template} ${compact ? 'art-compact' : ''}`} aria-hidden="true">
    {shapes[template] || shapes.floral}
    {!compact && <span className="art-caption"><Sparkles size={14} /> made with feeling</span>}
  </div>;
}
