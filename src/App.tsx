import { useEffect, useMemo, useRef, useState } from 'react';
import { CoverGate } from './components/CoverGate';
import { Footer } from './components/Footer';
import { LinkGenerator } from './components/LinkGenerator';
import { MusicToggle } from './components/MusicToggle';
import { RsvpSection } from './components/RsvpSection';
import { SaveTheDateHero } from './components/SaveTheDateHero';
import { VersePrelude } from './components/VersePrelude';
import { saveTheDateData } from './data/saveTheDateData';
import { parseGuestParams } from './utils/guestParams';

export function App() {
  const cleanPath = window.location.pathname.replace(/\/+$/, '');
  const cleanHash = window.location.hash.replace(/\/+$/, '');
  const isGeneratorRoute =
    cleanPath.endsWith('/generator') || cleanHash === '#/generator';

  if (isGeneratorRoute) {
    return <LinkGenerator />;
  }

  return <SaveTheDatePage />;
}

function SaveTheDatePage() {
  const guestParams = useMemo(() => parseGuestParams(window.location.search), []);
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  // Lock body scroll until the guest opens the Save the Date envelope
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  // If the guest opened the envelope by scrolling and the browser blocked autoplay,
  // start the song cleanly on their very next tap/click anywhere on the page.
  useEffect(() => {
    if (!isOpened || isPlaying || audioError || userPausedRef.current) return;

    const handleFirstUnlock = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button[aria-label*="music" i]')) {
        return;
      }

      const audio = audioRef.current;
      if (!audio || userPausedRef.current) return;

      audio.muted = false;
      audio.volume = 0.75;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(false);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    };

    window.addEventListener('pointerdown', handleFirstUnlock, { capture: false });
    window.addEventListener('touchend', handleFirstUnlock, { capture: false });
    window.addEventListener('click', handleFirstUnlock, { capture: false });
    return () => {
      window.removeEventListener('pointerdown', handleFirstUnlock, { capture: false });
      window.removeEventListener('touchend', handleFirstUnlock, { capture: false });
      window.removeEventListener('click', handleFirstUnlock, { capture: false });
    };
  }, [isOpened, isPlaying, audioError]);

  const handleOpenInvitation = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = false;
      audio.volume = 0.75;
      audio
        .play()
        .then(() => {
          userPausedRef.current = false;
          setIsPlaying(true);
          setAudioError(false);
        })
        .catch(() => {
          // Expected when opened via scroll/wheel before a direct tap gesture
          setIsPlaying(false);
        });
    }

    setIsOpened(true);
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      audio.muted = false;
      audio.volume = 0.75;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setAudioError(true);
        });
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#EDF7F6] text-[#1E3436]">
      {/* Ambient Background Audio (Triggered strictly on user interaction) */}
      <audio
        ref={audioRef}
        src={saveTheDateData.media.backgroundMusicPath}
        loop
        preload="auto"
        playsInline
        onError={() => setAudioError(true)}
      />

      {/* Interactive Cover / Envelope Gate */}
      <CoverGate
        guestParams={guestParams}
        isOpen={isOpened}
        onOpen={handleOpenInvitation}
      />

      {/* Main Save the Date Experience */}
      <main aria-hidden={!isOpened}>
        <SaveTheDateHero />
        <VersePrelude />
        <RsvpSection guestParams={guestParams} />
        <Footer />
      </main>

      {/* Floating Bottom-Right Audio Control */}
      {isOpened && (
        <MusicToggle
          isPlaying={isPlaying}
          hasError={audioError}
          onToggle={handleToggleMusic}
        />
      )}
    </div>
  );
}

export default App;
