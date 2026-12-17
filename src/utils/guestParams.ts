export interface GuestInviteParams {
  guestName: string | null;
  seats: number | null;
}

export function parseGuestParams(search: string = window.location.search): GuestInviteParams {
  const params = new URLSearchParams(search);
  const rawGuest = params.get('guest')?.trim() || '';
  const rawSeats = params.get('seats')?.trim() || '';

  const parsedSeats = rawSeats ? parseInt(rawSeats, 10) : NaN;
  const seats = !Number.isNaN(parsedSeats) && parsedSeats > 0 && parsedSeats <= 20 ? parsedSeats : null;

  return {
    guestName: rawGuest.length > 0 ? rawGuest : null,
    seats,
  };
}
