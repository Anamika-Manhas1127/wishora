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
      <section><h2>What Wishora stores</h2><p>Cards are saved in this browser's local storage on this device. Wishora does not send saved cards to a backend or include user accounts, advertising trackers or analytics in this demo. Clearing this site's browser data or switching devices removes access to locally saved cards.</p></section>
      <section><h2>Sharing cards</h2><p>A share link embeds the card's text and design settings in its URL fragment. Anyone with the complete link can view that card. The link is not stored on a Wishora server and cannot be revoked after someone copies it. Avoid putting sensitive information in a card or sharing link.</p></section>
      <section><h2>Local access</h2><p>Anyone who can use this browser profile may be able to view locally saved cards. Download a card image if you want a separate copy. Wishora cannot recover cards after local browser storage is cleared.</p></section>
      <section><h2>Questions</h2><p>For this portfolio demo, contact <a href="mailto:hello@wishora.example">hello@wishora.example</a>.</p></section>
    </> : <>
      <section><h2>Using the demo</h2><p>Wishora is a portfolio demonstration. You may use it to create greetings for lawful, personal purposes. You are responsible for the text and other content you choose to share.</p></section>
      <section><h2>Sharing and content</h2><p>Creating a public share URL makes the corresponding greeting readable to anyone who has that link. Please make sure you have permission to share the information and sentiments in your card.</p></section>
      <section><h2>Availability</h2><p>This demonstration is provided as-is and may be changed or unavailable. The project is not a substitute for a production service with account recovery, backups, or guaranteed uptime.</p></section>
      <section><h2>Questions</h2><p>For this portfolio demo, contact <a href="mailto:hello@wishora.example">hello@wishora.example</a>.</p></section>
    </>}
  </main>;
}
