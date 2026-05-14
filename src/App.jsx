import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import HeroCard from './components/HeroCard';
import CoupleStory from './components/CoupleStory';
import EventTimeline from './components/EventTimeline';
import Location from './components/Location';
import DressCode from './components/DressCode';
import Gallery from './components/Gallery';
import RSVP from './components/RSVP';
import Footer from './components/Footer';
import Particles from './components/Particles';
import MusicToggle from './components/MusicToggle';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isLoading={loading} />
      <Particles />
      <Navigation />
      <MusicToggle />
      <main className="relative">
        <HeroCard />
        <CoupleStory />
        <EventTimeline />
        <Location />
        <DressCode />
        <Gallery />
        <RSVP />
        <Footer />
      </main>
    </>
  );
}
