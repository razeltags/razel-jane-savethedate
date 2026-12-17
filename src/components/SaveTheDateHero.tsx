import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, Check, ChevronDown, Download, ExternalLink } from 'lucide-react';
import { saveTheDateData } from '../data/saveTheDateData';
import { SAVE_THE_DATE_ICS_PATH, getGoogleCalendarUrl } from '../utils/calendar';

interface TimeLeft {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  isPast: boolean;
}

const MANILA_OFFSET_MS = 8 * 60 * 60 * 1000;

function addMonthsClampedUtc(base: Date, monthsToAdd: number): Date {
  const rawMonth = base.getUTCMonth() + monthsToAdd;
  const year = base.getUTCFullYear() + Math.floor(rawMonth / 12);
  const month = ((rawMonth % 12) + 12) % 12;
  const lastDayOfMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const day = Math.min(base.getUTCDate(), lastDayOfMonth);
  return new Date(
    Date.UTC(
      year,
      month,
      day,
      base.getUTCHours(),
      base.getUTCMinutes(),
      base.getUTCSeconds(),
      base.getUTCMilliseconds()
    )
  );
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();

  if (targetMs <= nowMs) {
    return { months: 0, days: 0, hours: 0, minutes: 0, isPast: true };
  }

  const nowManila = new Date(nowMs + MANILA_OFFSET_MS);
  const targetManila = new Date(targetMs + MANILA_OFFSET_MS);

  let months =
    (targetManila.getUTCFullYear() - nowManila.getUTCFullYear()) * 12 +
    (targetManila.getUTCMonth() - nowManila.getUTCMonth());

  let cursor = addMonthsClampedUtc(nowManila, months);
  if (cursor.getTime() > targetManila.getTime()) {
    months = Math.max(0, months - 1);
    cursor = addMonthsClampedUtc(nowManila, months);
  }

  const remainingMs = Math.max(0, targetManila.getTime() - cursor.getTime());
  const days = Math.floor(remainingMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remainingMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((remainingMs / (1000 * 60)) % 60);

  return { months, days, hours, minutes, isPast: false };
}

export function SaveTheDateHero() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(saveTheDateData.date.ceremonyStartIso)
  );
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);
  const [icsDownloaded, setIcsDownloaded] = useState(false);
  const calendarMenuRef = useRef<HTMLDivElement | null>(null);
  const googleCalendarUrl = getGoogleCalendarUrl();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(saveTheDateData.date.ceremonyStartIso));
    }, 10_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!calendarMenuOpen) return;

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (
        calendarMenuRef.current &&
        !calendarMenuRef.current.contains(e.target as Node)
      ) {
        setCalendarMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCalendarMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [calendarMenuOpen]);

  const units = [
    { label: timeLeft.months === 1 ? 'Month' : 'Months', value: timeLeft.months },
    { label: timeLeft.days === 1 ? 'Day' : 'Days', value: timeLeft.days },
    { label: timeLeft.hours === 1 ? 'Hour' : 'Hours', value: timeLeft.hours },
    { label: timeLeft.minutes === 1 ? 'Minute' : 'Minutes', value: timeLeft.minutes },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-end overflow-hidden bg-[#194447] px-5 pt-24 pb-12 text-center text-[#FAFDFC] sm:pb-16"
    >
      {/* Full-bleed hero photo */}
      <motion.img
        initial={{ scale: 1.08, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        src={saveTheDateData.media.heroImage}
        alt={`${saveTheDateData.couple.groomFirst} and ${saveTheDateData.couple.brideFirst}`}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Coastal teal vignette gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#15393C]/55 via-[#255E61]/30 to-[#15393C]/90" />

      {/* Top minimal navigation bar */}
      <nav className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-10">
        <span className="font-editorial text-xl tracking-widest text-[#FAFDFC]">
          {saveTheDateData.couple.monogram}
        </span>
        <a
          href="#rsvp"
          className="rounded-full border border-[#78C6C4]/65 bg-[#FAFDFC]/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAFDFC] backdrop-blur-sm transition hover:bg-[#78C6C4] hover:text-[#102628]"
        >
          RSVP
        </a>
      </nav>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto w-full max-w-2xl"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#DFC385]">
          Save The Date
        </p>

        <p className="mx-auto mt-2.5 max-w-xl text-[11px] font-medium uppercase leading-relaxed tracking-[0.2em] text-[#D8ECEA] sm:text-xs sm:tracking-[0.22em]">
          {saveTheDateData.couple.formalLine}
        </p>

        <h1 className="mt-4 font-editorial text-5xl font-normal leading-[1.05] tracking-tight sm:text-7xl">
          {saveTheDateData.couple.groomFirst}{' '}
          <span className="italic text-[#A0CCC1]">&amp;</span>{' '}
          {saveTheDateData.couple.brideFirst}
        </h1>

        <p className="mt-4 text-sm font-medium uppercase tracking-[0.24em] text-[#FAFDFC]/95 sm:text-base">
          {saveTheDateData.date.displayDate}
        </p>
        <p className="mt-1 text-xs tracking-[0.18em] text-[#D8ECEA]/90">
          {saveTheDateData.date.timeDisplay} &bull; {saveTheDateData.date.locationSummary}
        </p>

        {/* Live Countdown Timer — Months, Days, Hours, Minutes (Asia/Manila UTC+8) */}
        <div className="mx-auto mt-8 max-w-md rounded-2xl border border-[#78C6C4]/45 bg-[#15393C]/60 px-4 py-4 backdrop-blur-md sm:px-6 sm:py-5">
          {timeLeft.isPast ? (
            <p className="font-editorial text-2xl italic text-[#DFC385]">
              Today we say “I Do”
            </p>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-5">
              {units.map((unit) => (
                <div key={unit.label} className="flex flex-col items-center">
                  <span className="font-editorial text-3xl font-medium tabular-nums text-[#FAFDFC] sm:text-4xl">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#78C6C4] sm:text-[10px] sm:tracking-[0.22em]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Save the Date Calendar Action + Formal Invite Note */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div ref={calendarMenuRef} className="relative flex flex-col items-center">
            <button
              type="button"
              aria-expanded={calendarMenuOpen}
              aria-haspopup="menu"
              onClick={() => setCalendarMenuOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#DFC385]/60 bg-[#FAFDFC]/12 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FAFDFC] backdrop-blur-sm transition hover:bg-[#C39B4A] hover:text-white"
            >
              <CalendarPlus className="h-3.5 w-3.5 text-[#DFC385]" />
              <span>Add to Calendar</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#DFC385] transition-transform duration-200 ${
                  calendarMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {calendarMenuOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="mt-2.5 flex w-64 flex-col gap-1.5 rounded-2xl border border-[#78C6C4]/45 bg-[#15393C]/95 p-2 text-left shadow-2xl backdrop-blur-md"
                >
                  <a
                    role="menuitem"
                    href={googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setCalendarMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium tracking-wide text-[#FAFDFC] transition hover:bg-[#438F91]/45"
                  >
                    <span>Google Calendar</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#DFC385]" />
                  </a>

                  <a
                    role="menuitem"
                    href={SAVE_THE_DATE_ICS_PATH}
                    download="razel-jane-save-the-date.ics"
                    onClick={() => {
                      setIcsDownloaded(true);
                      window.setTimeout(() => {
                        setIcsDownloaded(false);
                        setCalendarMenuOpen(false);
                      }, 1400);
                    }}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium tracking-wide text-[#FAFDFC] transition hover:bg-[#438F91]/45"
                  >
                    <span>
                      {icsDownloaded ? 'Downloaded!' : 'Apple / Outlook (.ics)'}
                    </span>
                    {icsDownloaded ? (
                      <Check className="h-3.5 w-3.5 text-[#78C6C4]" />
                    ) : (
                      <Download className="h-3.5 w-3.5 text-[#DFC385]" />
                    )}
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <p className="text-[11px] italic tracking-wide text-[#D8ECEA]/85">
            Formal invitation with full venue &amp; attire details to follow
          </p>
        </div>

        {/* Scroll prompt */}
        <a
          href="#rsvp"
          aria-label="Scroll to RSVP"
          className="mt-6 inline-flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.26em] text-[#D8ECEA]/85 transition hover:text-white"
        >
          <span>Confirm Attendance</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
