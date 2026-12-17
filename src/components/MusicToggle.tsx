import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicToggleProps {
  isPlaying: boolean;
  hasError: boolean;
  onToggle: () => void;
}

export function MusicToggle({ isPlaying, hasError, onToggle }: MusicToggleProps) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute wedding music' : 'Play wedding music'}
      title={
        hasError
          ? 'Add /public/music/theme.mp3 to enable audio'
          : isPlaying
            ? 'Mute music'
            : 'Play music'
      }
      className="fixed right-4 bottom-5 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#C39B4A]/60 bg-[#2E6F72]/95 text-[#FAFDFC] shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-[#23595C] active:scale-95 sm:right-6 sm:bottom-6"
    >
      {isPlaying ? (
        <span className="relative flex items-center justify-center">
          <span className="absolute inline-flex h-8 w-8 animate-ping rounded-full bg-[#78C6C4]/35" />
          <Volume2 className="relative h-5 w-5 text-[#DFC385]" />
        </span>
      ) : (
        <VolumeX className="h-5 w-5 text-[#FAFDFC]/75" />
      )}
    </motion.button>
  );
}
