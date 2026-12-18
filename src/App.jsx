import { useEffect } from 'react';
import './index.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import Packages from './components/Packages/Packages';
import Portfolio from './components/Portfolio/Portfolio';
import Testimonials from './components/Testimonials/Testimonials';
import YouTubeGrid from './components/YouTubeGrid/YouTubeGrid';
import Footer from './components/Footer/Footer';

export default function App() {
  // Arriving from another page with a hash (e.g. /BrightnessAI/#services): scroll below the fixed navbar.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }, 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Packages />
        <Portfolio />
        <Testimonials />
        <YouTubeGrid />
      </main>
      <Footer />
    </>
  );
}

