/**
 * Turns an approved SoundCloud, Mixcloud or YouTube URL into the provider's
 * official player URL. Returns null when the link can't be embedded, so the
 * page shows a plain link instead.
 */
export type Provider = 'soundcloud' | 'mixcloud' | 'youtube';

export interface Player { src: string; height: number; aspect?: string }

const host = (u: URL) => u.hostname.replace(/^www\.|^m\./, '');

export function playerFor(provider: Provider, raw: string, accent = '#e8ff3a'): Player | null {
  let u: URL;
  try { u = new URL(raw); } catch { return null; }
  if (u.protocol !== 'https:') return null;
  const h = host(u);

  if (provider === 'soundcloud' && (h === 'soundcloud.com' || h === 'on.soundcloud.com')) {
    const isSet = u.pathname.includes('/sets/');
    const params = new URLSearchParams({
      url: `https://soundcloud.com${u.pathname}`,
      color: accent,
      auto_play: 'false', hide_related: 'true', show_comments: 'false',
      show_user: 'true', show_reposts: 'false', visual: 'false',
    });
    return { src: `https://w.soundcloud.com/player/?${params.toString()}`, height: isSet ? 360 : 166 };
  }

  if (provider === 'mixcloud' && h === 'mixcloud.com') {
    const feed = u.pathname.endsWith('/') ? u.pathname : `${u.pathname}/`;
    if (feed.split('/').filter(Boolean).length < 2) return null; // needs /user/mix/
    return { src: `https://www.mixcloud.com/widget/iframe/?hide_cover=1&light=0&feed=${encodeURIComponent(feed)}`, height: 120 };
  }

  if (provider === 'youtube' && (h === 'youtube.com' || h === 'youtu.be')) {
    let id = h === 'youtu.be' ? u.pathname.slice(1) : u.searchParams.get('v') ?? '';
    if (!id && u.pathname.startsWith('/embed/')) id = u.pathname.split('/')[2] ?? '';
    if (!id && u.pathname.startsWith('/shorts/')) id = u.pathname.split('/')[2] ?? '';
    if (!/^[A-Za-z0-9_-]{6,20}$/.test(id)) return null;
    return { src: `https://www.youtube-nocookie.com/embed/${id}?rel=0`, height: 0, aspect: '16 / 9' };
  }
  return null;
}
