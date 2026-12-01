import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function LegalInfo() {
  const { pathname } = useLocation();
  const isPrivacy = pathname === '/privacy';
  return <main className="legal-page">
    <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to Wishora</Link>
    <span className="eyebrow">{isPrivacy ? 'The thoughtful details' : 'A few ground rules'}</span>
    <h1>{isPrivacy ? 'Privacy, with care.' : 'The little terms.'}</h1>
    <p className="legal-updated">Demo project information · Updated December 2026</p>
    {isPrivacy ? <>
      <section><h2>What Wishora stores</h2><p>When you create and save a card, its message, recipient and design settings are stored in the MongoDB database configured by the site operator. Wishora does not include user accounts, advertising trackers or analytics in this demo.</p></section>
      <section><h2>Card ownership on this demo</h2><p>A random owner key is kept in this browser's local storage so the API can distinguish the browser that created cards from other visitors. The card contents remain in MongoDB; only the key is stored in this browser. Clearing browser storage or switching browsers will remove the ability to manage cards created from this browser.</p></section>
      <section><h2>Public share links</h2><p>Anyone with a card's public share URL can view its greeting. Do not include information in a card that you would not want someone with that link to read. Public viewers can view a card but cannot edit or delete it through the public page or owner-protected API.</p></section>
      <section><h2>Questions</h2><p>For this portfolio demo, contact <a href="mailto:hello@wishora.example">hello@wishora.example</a>.</p></section>
    </> : <>
      <section><h2>Using the demo</h2><p>Wishora is a portfolio demonstration. You may use it to create greetings for lawful, personal purposes. You are responsible for the text and other content you choose to share.</p></section>
      <section><h2>Sharing and content</h2><p>Creating a public share URL makes the corresponding greeting readable to anyone who has that link. Please make sure you have permission to share the information and sentiments in your card.</p></section>
      <section><h2>Availability</h2><p>This demonstration is provided as-is and may be changed or unavailable. The project is not a substitute for a production service with account recovery, backups, or guaranteed uptime.</p></section>
      <section><h2>Questions</h2><p>For this portfolio demo, contact <a href="mailto:hello@wishora.example">hello@wishora.example</a>.</p></section>
    </>}
  </main>;
}
