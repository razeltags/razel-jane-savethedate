import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Heart, Loader2, Send, Ticket } from 'lucide-react';
import { saveTheDateData } from '../data/saveTheDateData';
import { GuestInviteParams } from '../utils/guestParams';
import { RsvpPayload, submitRsvp } from '../utils/rsvpService';
import { SectionHeading } from './SectionHeading';

interface RsvpSectionProps {
  guestParams: GuestInviteParams;
}

export function RsvpSection({ guestParams }: RsvpSectionProps) {
  const [guestName, setGuestName] = useState(guestParams.guestName ?? '');
  const [attending, setAttending] = useState<
    'Joyfully Accepts' | 'Regretfully Declines'
  >('Joyfully Accepts');
  const [seatCount, setSeatCount] = useState<number>(1);
  const [dietaryOrSong, setDietaryOrSong] = useState('');
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedPass, setSubmittedPass] = useState<RsvpPayload | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!guestName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    const payload: RsvpPayload = {
      guestName: guestName.trim(),
      attending,
      seatCount: attending === 'Joyfully Accepts' ? 1 : 0,
      dietaryOrSong: dietaryOrSong.trim(),
      message: message.trim(),
      website_url: websiteUrl,
    };

    // Client-side honeypot short-circuit
    if (websiteUrl.trim() !== '') {
      setSubmittedPass(payload);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitRsvp(payload);
      setSubmittedPass(payload);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'We could not send your RSVP right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="bg-gradient-to-b from-[#2E6F72] via-[#255D60] to-[#1D4A4D] py-20 text-[#FAFDFC] sm:py-28"
    >
      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Kindly Respond"
          title="RSVP & Wishes"
          subtitle={`Please confirm your attendance on or before ${saveTheDateData.date.rsvpDeadline}.`}
          light
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7 }}
          className="mt-12 rounded-3xl border border-[#78C6C4]/45 bg-[#FAFDFC] p-7 text-[#1E3436] shadow-2xl sm:p-10"
        >
          {submittedPass ? (
            /* Confirmed Wedding Pass Summary Card */
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EBF5F4] text-[#2F6E70]">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#438F91]">
                RSVP Confirmed
              </p>
              <h3 className="mt-1 font-editorial text-4xl text-[#1E3436]">
                Thank You, {submittedPass.guestName}!
              </h3>
              <p className="mt-2 text-sm text-[#587173]">
                {submittedPass.attending === 'Joyfully Accepts'
                  ? 'We cannot wait to celebrate this special day with you.'
                  : 'We will miss you dearly, and thank you for your warm wishes.'}
              </p>

              {/* Digital Pass Card */}
              <div className="mt-7 rounded-2xl border border-dashed border-[#C39B4A]/55 bg-[#F4F9F8] p-5 text-left">
                <div className="flex items-center justify-between border-b border-[#438F91]/20 pb-3">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#438F91]">
                    <Ticket className="h-4 w-4 text-[#C39B4A]" />
                    Guest Pass Summary
                  </span>
                  <span className="font-editorial text-lg text-[#1E3436]">
                    {saveTheDateData.couple.monogram}
                  </span>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-[#587173]">
                      Guest Name
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1E3436]">
                      {submittedPass.guestName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-[#587173]">
                      Response
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1E3436]">
                      {submittedPass.attending}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-[#587173]">
                      Reserved Seat
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1E3436]">
                      {submittedPass.attending === 'Joyfully Accepts'
                        ? '1 Seat'
                        : '0 Seats'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-[#587173]">
                      Wedding Date
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1E3436]">
                      {saveTheDateData.date.shortDate}
                    </dd>
                  </div>
                </dl>

                {submittedPass.message && (
                  <div className="mt-4 border-t border-[#438F91]/20 pt-3">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#587173]">
                      Your Message
                    </p>
                    <p className="mt-1 font-editorial text-base italic text-[#1E3436]">
                      “{submittedPass.message}”
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSubmittedPass(null)}
                className="mt-6 cursor-pointer text-xs font-medium uppercase tracking-[0.2em] text-[#438F91] underline underline-offset-4 hover:text-[#1E3436]"
              >
                Submit Another Response
              </button>
            </motion.div>
          ) : (
            /* RSVP Form */
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Intimate Single-Seat Invitation Notice */}
              <div className="rounded-2xl border border-[#438F91]/35 bg-[#78C6C4]/20 px-4 py-3 text-center text-xs leading-relaxed text-[#1E3436]">
                As we are keeping our celebration intimate, this invitation is
                reserved for{' '}
                <strong className="font-semibold text-[#22585B]">1 guest</strong>{' '}
                only.
              </div>

              {/* Hidden Honeypot Anti-Spam Field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url">Website</label>
                <input
                  id="website_url"
                  name="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                />
              </div>

              {/* Guest Name */}
              <div>
                <label
                  htmlFor="guestName"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#587173]"
                >
                  Full Name *
                </label>
                <input
                  id="guestName"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Juan Dela Cruz"
                  className="mt-2 w-full rounded-xl border border-[#438F91]/25 bg-white px-4 py-3 text-sm text-[#1E3436] placeholder:text-[#587173]/50 focus:border-[#438F91] focus:outline-none focus:ring-2 focus:ring-[#78C6C4]/25"
                />
              </div>

              {/* Attendance Toggle */}
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#587173]">
                  Will You Be Attending? *
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(
                    ['Joyfully Accepts', 'Regretfully Declines'] as const
                  ).map((option) => {
                    const isSelected = attending === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setAttending(option)}
                        className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-sm font-medium transition ${
                          isSelected
                            ? 'border-[#438F91] bg-[#438F91] text-white shadow-sm'
                            : 'border-[#438F91]/25 bg-white text-[#1E3436] hover:border-[#438F91]'
                        }`}
                      >
                        {option === 'Joyfully Accepts' && (
                          <Heart
                            className={`h-4 w-4 ${
                              isSelected ? 'text-[#DFC385]' : 'text-[#438F91]'
                            }`}
                          />
                        )}
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Seat Count (Strictly limited to 1 Guest) */}
              {attending === 'Joyfully Accepts' && (
                <div>
                  <label
                    htmlFor="seatCount"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#587173]"
                  >
                    Number of Guests Attending *
                  </label>
                  <select
                    id="seatCount"
                    value={seatCount}
                    onChange={(e) => setSeatCount(Number(e.target.value))}
                    className="mt-2 w-full rounded-xl border border-[#438F91]/25 bg-white px-4 py-3 text-sm text-[#1E3436] focus:border-[#438F91] focus:outline-none focus:ring-2 focus:ring-[#78C6C4]/25"
                  >
                    <option value={1}>1 Guest (Individual Invitation)</option>
                  </select>
                </div>
              )}

              {/* Dietary Restrictions / Song Request */}
              <div>
                <label
                  htmlFor="dietaryOrSong"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#587173]"
                >
                  Dietary Restrictions or Song Request{' '}
                  <span className="font-normal lowercase text-[#587173]/70">
                    (optional)
                  </span>
                </label>
                <input
                  id="dietaryOrSong"
                  type="text"
                  value={dietaryOrSong}
                  onChange={(e) => setDietaryOrSong(e.target.value)}
                  placeholder="e.g. No shellfish • Play 'Ikaw at Ako'"
                  className="mt-2 w-full rounded-xl border border-[#438F91]/25 bg-white px-4 py-3 text-sm text-[#1E3436] placeholder:text-[#587173]/50 focus:border-[#438F91] focus:outline-none focus:ring-2 focus:ring-[#78C6C4]/25"
                />
              </div>

              {/* Sweet Message / Wishes */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#587173]"
                >
                  Sweet Message &amp; Wishes for the Couple
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Share your prayers, advice, or love note for ${saveTheDateData.couple.groomFirst} & ${saveTheDateData.couple.brideFirst}...`}
                  className="mt-2 w-full resize-none rounded-xl border border-[#438F91]/25 bg-white px-4 py-3 text-sm text-[#1E3436] placeholder:text-[#587173]/50 focus:border-[#438F91] focus:outline-none focus:ring-2 focus:ring-[#78C6C4]/25"
                />
              </div>

              {errorMessage && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#438F91] px-6 py-4 text-xs font-medium uppercase tracking-[0.24em] text-white shadow-lg transition hover:bg-[#327274] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-[#DFC385]" />
                    <span>Sending RSVP...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-[#DFC385]" />
                    <span>Confirm My RSVP</span>
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
