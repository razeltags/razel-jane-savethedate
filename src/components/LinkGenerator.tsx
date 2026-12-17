import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Link2,
  Lock,
  MessageSquare,
} from 'lucide-react';
import { saveTheDateData } from '../data/saveTheDateData';

export function LinkGenerator() {
  const [pinInput, setPinInput] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinError, setPinError] = useState(false);

  const homePath = window.location.pathname
    .replace(/\/generator\/?$/, '')
    .replace(/\/+$/, '');
  const homeHref = homePath ? `${homePath}/` : './';

  const [guestName, setGuestName] = useState('Juan Dela Cruz');
  const [seats, setSeats] = useState(1);
  const [baseUrl, setBaseUrl] = useState(() => window.location.origin + homePath);
  const [copiedType, setCopiedType] = useState<'url' | 'message' | null>(null);

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === saveTheDateData.generator.pin) {
      setIsUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const cleanBase = baseUrl.replace(/\/+$/, '');
  const query = new URLSearchParams();
  if (guestName.trim()) query.set('guest', guestName.trim());
  if (seats > 0) query.set('seats', String(seats));
  const personalizedUrl = `${cleanBase}/?${query.toString()}`;

  const formattedMessage = saveTheDateData.generator.defaultMessageTemplate(
    guestName.trim() || 'Our Dear Guest',
    seats,
    personalizedUrl
  );

  const copyText = (text: string, type: 'url' | 'message') => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedType(type);
      window.setTimeout(() => setCopiedType(null), 2000);
    });
  };

  if (!isUnlocked) {
    return (
      <main className="flex min-h-[100dvh] items-center justify-center bg-[#EDF7F6] px-5 py-12">
        <div className="w-full max-w-sm rounded-3xl border border-[#C39B4A]/30 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EBF5F4] text-[#2F6E70]">
            <Lock className="h-5 w-5" />
          </div>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#438F91]">
            Couple Admin Tool
          </p>
          <h1 className="mt-1 font-editorial text-3xl text-[#1E3436]">
            Save the Date Link Generator
          </h1>
          <p className="mt-2 text-xs text-[#587173]">
            Enter your local PIN to generate personalized guest links.
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <input
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError(false);
              }}
              placeholder="Enter PIN (default: 2027)"
              className="w-full rounded-xl border border-[#438F91]/30 bg-[#F4F9F8] px-4 py-3 text-center text-sm tracking-[0.3em] text-[#1E3436] focus:border-[#438F91] focus:outline-none"
            />
            {pinError && (
              <p className="text-xs text-red-600">
                Incorrect PIN. Check <code>saveTheDateData.generator.pin</code>.
              </p>
            )}
            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-[#438F91] py-3 text-xs font-medium uppercase tracking-[0.22em] text-white transition hover:bg-[#327274]"
            >
              Unlock Generator
            </button>
          </form>

          <a
            href={homeHref}
            className="mt-6 inline-flex items-center gap-1.5 text-xs text-[#587173] hover:text-[#1E3436]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Save the Date</span>
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[100dvh] bg-[#EDF7F6] px-5 py-10 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <a
          href={homeHref}
          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#438F91] hover:text-[#1E3436]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Save the Date</span>
        </a>

        <div className="mt-6 rounded-3xl border border-[#78C6C4]/40 bg-white p-7 shadow-sm sm:p-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#438F91]">
            Personalized Messenger Invites
          </p>
          <h1 className="mt-1 font-editorial text-4xl text-[#1E3436]">
            Save the Date Link Generator
          </h1>
          <p className="mt-2 text-sm text-[#587173]">
            Create a custom Save the Date URL and Messenger-ready greeting for
            each invited guest.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="gen-guest"
                className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#587173]"
              >
                Guest Name
              </label>
              <input
                id="gen-guest"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Juan Dela Cruz"
                className="mt-2 w-full rounded-xl border border-[#438F91]/30 bg-[#F4F9F8] px-4 py-3 text-sm text-[#1E3436] focus:border-[#438F91] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="gen-seats"
                className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#587173]"
              >
                Reserved Seats
              </label>
              <input
                id="gen-seats"
                type="number"
                min={1}
                max={1}
                value={seats}
                onChange={(e) =>
                  setSeats(Math.max(1, Math.min(1, Number(e.target.value) || 1)))
                }
                className="mt-2 w-full rounded-xl border border-[#438F91]/30 bg-[#F4F9F8] px-4 py-3 text-sm text-[#1E3436] focus:border-[#438F91] focus:outline-none"
              />
              <p className="mt-1 text-[10px] text-[#587173]">
                1 seat per individual invite
              </p>
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="gen-base-url"
              className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#587173]"
            >
              Live Domain URL
            </label>
            <input
              id="gen-base-url"
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#438F91]/30 bg-[#F4F9F8] px-4 py-2.5 font-mono text-xs text-[#1E3436] focus:border-[#438F91] focus:outline-none"
            />
          </div>

          {/* Generated URL Preview */}
          <div className="mt-7 rounded-2xl border border-[#78C6C4]/30 bg-[#EBF5F4]/80 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F6E70]">
                <Link2 className="h-3.5 w-3.5" />
                Personalized URL
              </span>
              <a
                href={personalizedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#2F6E70] hover:text-[#1E3436]"
              >
                <span>Preview</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="mt-2 break-all font-mono text-xs text-[#1E3436]">
              {personalizedUrl}
            </p>
            <button
              type="button"
              onClick={() => copyText(personalizedUrl, 'url')}
              className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#438F91]/30 bg-white px-4 py-2 text-xs font-medium text-[#1E3436] transition hover:border-[#438F91]"
            >
              {copiedType === 'url' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#2F6E70]" />
                  <span>URL Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#438F91]" />
                  <span>Copy Link Only</span>
                </>
              )}
            </button>
          </div>

          {/* Messenger-Ready Message Preview */}
          <div className="mt-5 rounded-2xl border border-[#C39B4A]/25 bg-[#F4F9F8] p-4">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#438F91]">
              <MessageSquare className="h-3.5 w-3.5" />
              Messenger / Viber Ready Message
            </span>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#1E3436]">
              {formattedMessage}
            </pre>
            <button
              type="button"
              onClick={() => copyText(formattedMessage, 'message')}
              className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#438F91] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white transition hover:bg-[#327274]"
            >
              {copiedType === 'message' ? (
                <>
                  <Check className="h-4 w-4 text-[#DFC385]" />
                  <span>Copied Message to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#DFC385]" />
                  <span>Copy Full Messenger Invite</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
