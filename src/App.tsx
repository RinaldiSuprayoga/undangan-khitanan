import { useCallback, useEffect, useState } from 'react';
import CoverSection from './sections/CoverSection';
import HeroSection from './sections/HeroSection';
import VerseSection from './sections/VerseSection';
import ChildrenSection from './sections/ChildrenSection';
import EventSection from './sections/EventSection';
import GallerySection from './sections/GallerySection';
import LocationSection from './sections/LocationSection';
import ClosingSection from './sections/ClosingSection';
import MusicToggle from './components/MusicToggle';
import { useMusic } from './hooks/useMusic';
import { MUSIC_SRC } from './data/event';

const autoOpen =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).has('open');

export default function App() {
  const [opened, setOpened] = useState(autoOpen);
  const [opening, setOpening] = useState(false);
  const [coverDone, setCoverDone] = useState(autoOpen);
  const music = useMusic(MUSIC_SRC);

  useEffect(() => {
    if (!opened) document.body.classList.add('no-scroll');
    else document.body.classList.remove('no-scroll');
    return () => document.body.classList.remove('no-scroll');
  }, [opened]);

  const handleOpen = useCallback(() => {
    if (opening) return;
    setOpening(true);
    music.start();
    window.setTimeout(() => setOpened(true), 1000);
    window.setTimeout(() => setCoverDone(true), 2100);
  }, [opening, music]);

  return (
    <>
      {!coverDone && (
        <CoverSection onOpen={handleOpen} opening={opening} />
      )}

      <MusicToggle
        isPlaying={music.isPlaying}
        onToggle={music.toggle}
        hidden={!opened}
      />

      <main id="content" aria-hidden={!opened}>
        {opened && (
          <>
            <HeroSection />
            <VerseSection />
            <ChildrenSection />
            <EventSection />
            <GallerySection />
            <LocationSection />
            <ClosingSection />
          </>
        )}
      </main>
    </>
  );
}
