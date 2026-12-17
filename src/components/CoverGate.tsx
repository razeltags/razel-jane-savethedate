import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { saveTheDateData } from '../data/saveTheDateData';
import { GuestInviteParams } from '../utils/guestParams';

interface CoverGateProps {
  guestParams: GuestInviteParams;
  isOpen: boolean;
  onOpen: () => void;
}

const PAPER_BACKGROUND_BASE = {
  backgroundColor: '#1E4A4C',
  backgroundImage: 'url(./images/envelope-paper-teal.jpg)',
  backgroundSize: 'cover',
  backgroundRepeat: 'no-repeat',
} as const;

export function CoverGate({ guestParams, isOpen, onOpen }: CoverGateProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const hasTriggeredRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);
  const wheelDeltaRef = useRef(0);

  const triggerOpen = useCallback(() => {
    if (hasTriggeredRef.current || isOpen) return;
    hasTriggeredRef.current = true;
    setIsAnimating(true);
    onOpen();
  }, [isOpen, onOpen]);

  // Listen for scroll (wheel), mobile swipe, and keyboard gestures while sealed
  useEffect(() => {
    if (isOpen) return;

    const handleWheel = (e: WheelEvent) => {
      wheelDeltaRef.current += Math.abs(e.deltaY);
      if (wheelDeltaRef.current >= 28) {
        triggerOpen();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartYRef.current = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null || e.touches.length === 0) return;
      const diff = Math.abs(touchStartYRef.current - e.touches[0].clientY);
      if (diff >= 35) {
        triggerOpen();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'Enter' ||
        e.key === ' ' ||
        e.key === 'ArrowDown' ||
        e.key === 'PageDown'
      ) {
        e.preventDefault();
        triggerOpen();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, triggerOpen]);

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="envelope-cover-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.85 } }}
          onClick={triggerOpen}
          className={`fixed inset-0 z-50 h-dvh-full w-full cursor-pointer select-none overflow-hidden bg-transparent ${
            isAnimating ? 'pointer-events-none' : ''
          }`}
        >
          {/* Ambient deep teal backdrop behind the 4 flaps; fades early to reveal Hero */}
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.08 } }}
            className="absolute inset-0 z-0 bg-[#0D2527]/55 backdrop-blur-[2px]"
          />

          {/* LEFT SIDE FLAP (z-10) */}
          <motion.div
            initial={{ x: 0 }}
            exit={{
              x: '-105%',
              transition: { duration: 0.85, delay: 0.16, ease: [0.65, 0, 0.35, 1] },
            }}
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              filter: 'drop-shadow(6px 0 16px rgba(6, 20, 21, 0.36))',
            }}
          >
            <div
              className="relative h-full w-full overflow-hidden"
              style={{
                ...PAPER_BACKGROUND_BASE,
                backgroundPosition: 'left center',
                clipPath: 'polygon(0% 0%, 52% 54%, 0% 100%)',
              }}
            >
              {/* Deeper inner fold shadow */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(105deg, rgba(255, 255, 255, 0.02) 0%, rgba(8, 24, 25, 0.28) 100%)',
                }}
              />
              {/* Subtle pale gold-ivory fold highlight */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <polyline
                  points="0,0 52,54 0,100"
                  fill="none"
                  stroke="rgba(220, 200, 155, 0.28)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </motion.div>

          {/* RIGHT SIDE FLAP (z-10) */}
          <motion.div
            initial={{ x: 0 }}
            exit={{
              x: '105%',
              transition: { duration: 0.85, delay: 0.16, ease: [0.65, 0, 0.35, 1] },
            }}
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              filter: 'drop-shadow(-6px 0 16px rgba(6, 20, 21, 0.36))',
            }}
          >
            <div
              className="relative h-full w-full overflow-hidden"
              style={{
                ...PAPER_BACKGROUND_BASE,
                backgroundPosition: 'right center',
                clipPath: 'polygon(100% 0%, 48% 54%, 100% 100%)',
              }}
            >
              {/* Deeper inner fold shadow */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(255deg, rgba(255, 255, 255, 0.02) 0%, rgba(8, 24, 25, 0.28) 100%)',
                }}
              />
              {/* Subtle pale gold-ivory fold highlight */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <polyline
                  points="100,0 48,54 100,100"
                  fill="none"
                  stroke="rgba(220, 200, 155, 0.28)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </motion.div>

          {/* BOTTOM FLAP (z-20) */}
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: '110%',
              transition: { duration: 0.9, delay: 0.12, ease: [0.65, 0, 0.35, 1] },
            }}
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              filter: 'drop-shadow(0 -10px 20px rgba(7, 22, 23, 0.42))',
            }}
          >
            <div
              className="relative flex h-full w-full flex-col items-center justify-end overflow-hidden pb-[clamp(2.5rem,10.5vh,5.25rem)]"
              style={{
                ...PAPER_BACKGROUND_BASE,
                backgroundPosition: 'center bottom',
                clipPath:
                  'polygon(0% 100%, 0% 72%, 48.2% 52.8%, 50% 51.6%, 51.8% 52.8%, 100% 72%, 100% 100%)',
              }}
            >
              {/* Subtle teal depth sheen */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(10, 28, 30, 0.22) 100%)',
                }}
              />

              {/* Soft champagne highlight along V-fold edge */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <polyline
                  points="0,72 48.2,52.8 50,51.6 51.8,52.8 100,72"
                  fill="none"
                  stroke="rgba(232, 212, 166, 0.34)"
                  strokeWidth="1.6"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Instruction at bottom in Luminous Metallic Gold */}
              <div
                className="relative z-10 flex flex-col items-center px-10 py-3 text-center"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(22, 56, 58, 0.62) 0%, rgba(22, 56, 58, 0.26) 55%, transparent 80%)',
                }}
              >
                <p
                  className="font-editorial text-[13px] font-medium uppercase tracking-[0.26em] text-[#F0DCAA] sm:text-sm"
                  style={{ textShadow: '0 1px 8px rgba(10, 28, 30, 0.45)' }}
                >
                  Tap or Scroll to Open the Envelope
                </p>

                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.2,
                    ease: 'easeInOut',
                  }}
                  className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-[#DFC385]"
                >
                  <Sparkles className="h-3 w-3 text-[#E8CB85]" />
                  <span>Unseal &amp; play wedding music</span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#E8CB85]" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* TOP FLAP (z-30) */}
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: '-110%',
              transition: { duration: 0.9, delay: 0.1, ease: [0.65, 0, 0.35, 1] },
            }}
            className="pointer-events-none absolute inset-0 z-30"
            style={{
              filter: 'drop-shadow(0 16px 32px rgba(6, 20, 21, 0.52))',
            }}
          >
            <div
              className="relative flex h-full w-full flex-col items-center overflow-hidden pt-[clamp(1.75rem,7vh,4.5rem)]"
              style={{
                ...PAPER_BACKGROUND_BASE,
                backgroundPosition: 'center top',
                clipPath:
                  'polygon(0% 0%, 100% 0%, 100% 28%, 51.8% 54.5%, 50% 55.9%, 48.2% 54.5%, 0% 28%)',
              }}
            >
              {/* Top-lit sheen */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 55%, rgba(8, 24, 25, 0.18) 100%)',
                }}
              />

              {/* Sunlit gold-tinted V-flap edge highlight */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <polyline
                  points="0,28 48.2,54.5 50,55.9 51.8,54.5 100,28"
                  fill="none"
                  stroke="rgba(236, 218, 174, 0.42)"
                  strokeWidth="1.75"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Couture Deep Muted Teal + Luminous Metallic Gold Typography */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex max-w-md flex-col items-center px-10 py-3 text-center"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(22, 56, 58, 0.62) 0%, rgba(22, 56, 58, 0.26) 55%, transparent 80%)',
                }}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.36em] text-[#E7CF94] sm:text-[11px]">
                  Save The Date
                </p>

                <h1
                  className="mt-2 font-editorial text-4xl font-normal tracking-tight text-[#F2DFB0] sm:mt-2.5 sm:text-5xl"
                  style={{ textShadow: '0 2px 10px rgba(10, 28, 30, 0.45)' }}
                >
                  {saveTheDateData.couple.groomFirst}{' '}
                  <span className="italic text-[#D8B35E]">&amp;</span>{' '}
                  {saveTheDateData.couple.brideFirst}
                </h1>

                <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.28em] text-[#E5CC8F] sm:text-xs">
                  {saveTheDateData.date.shortDate}
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#D9BA73] sm:text-[11px]">
                  {saveTheDateData.date.locationSummary}
                </p>

                {guestParams.guestName && (
                  <p className="mt-2.5 rounded-full border border-[#DFC385]/40 bg-[#15393C]/65 px-3.5 py-1 text-[11px] text-[#F4E3B8] backdrop-blur-xs">
                    For <strong className="font-semibold">{guestParams.guestName}</strong>{' '}
                    &bull; 1 reserved seat
                  </p>
                )}
              </motion.div>
            </div>
          </motion.div>

          {/* PHOTOREALISTIC WARM IVORY & GOLD WAX SEAL BUTTON (z-40) */}
          <div className="pointer-events-none absolute top-[54%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2">
            <motion.button
              type="button"
              aria-label="Tap to open Save the Date envelope"
              onClick={(e) => {
                e.stopPropagation();
                triggerOpen();
              }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{
                scale: [1, 1.025, 1],
                opacity: 1,
                transition: {
                  opacity: { duration: 0.65, ease: 'easeOut' },
                  scale: {
                    repeat: Infinity,
                    duration: 3.4,
                    ease: 'easeInOut',
                  },
                },
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              exit={{
                scale: 1.18,
                opacity: 0,
                transition: { duration: 0.32, ease: 'easeOut' },
              }}
              className="pointer-events-auto cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC385] focus-visible:ring-offset-4 focus-visible:ring-offset-[#1E4A4C]"
            >
              <img
                src="./images/wax-seal-ivory.png"
                alt="R & J Wax Seal"
                draggable={false}
                className="h-32 w-32 select-none object-contain sm:h-36 sm:w-36"
                style={{
                  filter:
                    'drop-shadow(0 16px 24px rgba(6, 20, 21, 0.56)) drop-shadow(0 4px 8px rgba(6, 20, 21, 0.34))',
                }}
              />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
