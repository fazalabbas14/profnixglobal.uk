/**
 * Session-aware market hours checker (UTC approximations for standard sessions).
 * Used strictly to label instruments honestly as Market Closed when sessions are shut.
 */
export function isMarketOpen(category, now = new Date()) {
  const day = now.getUTCDay(); // 0 = Sun, 6 = Sat
  const minutes = now.getUTCHours() * 60 + now.getUTCMinutes();

  if (category === 'crypto') {
    return { open: true, note: '24/7 global spot market' };
  }

  if (category === 'forex' || category === 'metals' || category === 'energy') {
    // Typical global OTC / CME futures schedule: Sun 22:00 UTC -> Fri 22:00 UTC
    if (day === 6) return { open: false, note: 'Weekend close (reopens Sunday 22:00 UTC)' };
    if (day === 0 && minutes < 22 * 60) {
      return { open: false, note: 'Weekend close (reopens Sunday 22:00 UTC)' };
    }
    if (day === 5 && minutes >= 22 * 60) {
      return { open: false, note: 'Friday close (reopens Sunday 22:00 UTC)' };
    }
    return { open: true, note: 'Global session open (24/5)' };
  }

  if (category === 'shares' || category === 'indices') {
    // Standard US cash equity hours (Mon–Fri, ~14:30–21:00 UTC; exchange DST may shift by 1h)
    if (day === 0 || day === 6) {
      return { open: false, note: 'Weekend exchange close' };
    }
    if (minutes >= 13 * 60 + 30 && minutes <= 21 * 60) {
      return { open: true, note: 'Regular session active' };
    }
    return { open: false, note: 'Outside regular cash session' };
  }

  return { open: true, note: 'Session status nominal' };
}
