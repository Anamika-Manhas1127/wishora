import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NavBar from './components/NavBar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import CreateCard from './pages/CreateCard.jsx';
import MyCards from './pages/MyCards.jsx';
import PublicCard from './pages/PublicCard.jsx';
import NotFound from './pages/NotFound.jsx';
import LegalInfo from './pages/LegalInfo.jsx';

function PageFrame({ children, chrome = true }) {
  return <>{chrome && <NavBar />}<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .25 }}>{children}</motion.div>{chrome && <Footer />}</>;
}

export default function App() {
  const location = useLocation();
  return <>
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageFrame><Home /></PageFrame>} />
        <Route path="/create" element={<PageFrame><CreateCard /></PageFrame>} />
        <Route path="/create/:id" element={<PageFrame><CreateCard /></PageFrame>} />
        <Route path="/my-cards" element={<PageFrame><MyCards /></PageFrame>} />
        <Route path="/card/:id" element={<PageFrame chrome={false}><PublicCard /></PageFrame>} />
        <Route path="/privacy" element={<PageFrame><LegalInfo /></PageFrame>} />
        <Route path="/terms" element={<PageFrame><LegalInfo /></PageFrame>} />
        <Route path="*" element={<PageFrame><NotFound /></PageFrame>} />
      </Routes>
    </AnimatePresence>
    <ToastContainer position="bottom-right" autoClose={3000} theme="light" newestOnTop />
  </>;
}
