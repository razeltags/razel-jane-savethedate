import { saveTheDateData } from '../data/saveTheDateData';

export interface RsvpPayload {
  guestName: string;
  attending: 'Joyfully Accepts' | 'Regretfully Declines';
  seatCount: number;
  dietaryOrSong: string;
  message: string;
  website_url: string; // Honeypot field — must stay empty for real users
}

export interface RsvpResponse {
  status: 'success' | 'ignored' | 'error';
  message?: string;
}

export function getRsvpWebhookUrl(): string {
  return (
    import.meta.env.VITE_RSVP_WEBHOOK_URL?.trim() ||
    saveTheDateData.rsvp.defaultWebhookUrl
  );
}

/**
 * Sends RSVP payload to Google Apps Script Web App.
 * Uses `Content-Type: text/plain;charset=utf-8` to avoid CORS preflight (OPTIONS)
 * which Google Apps Script does not handle.
 */
export async function submitRsvp(payload: RsvpPayload): Promise<RsvpResponse> {
  const webhookUrl = getRsvpWebhookUrl();

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
    redirect: 'follow',
  });

  if (!response.ok) {
    throw new Error(`RSVP request failed with status ${response.status}`);
  }

  const text = await response.text();
  try {
    const parsed = JSON.parse(text) as RsvpResponse;
    if (parsed.status === 'error') {
      throw new Error(parsed.message || 'Unable to save your RSVP.');
    }
    return parsed;
  } catch {
    return { status: 'success' };
  }
}
