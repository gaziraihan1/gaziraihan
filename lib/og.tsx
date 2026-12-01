/**
 * Social image rendering — the OG image and touch icon are generated
 * with next/og so the previews always match the site: charcoal #111312,
 * off-white #F2F3ED, fog #9BA096, lime #C8F04A, hairline #262826,
 * Bricolage Grotesque for the name, JetBrains Mono for the labels.
 * Flat colors only — no gradients, no glow.
 */
export const OG_SIZE = { width: 1200, height: 630 };

const INK = '#111312';
const PAPER = '#F2F3ED';
const FOG = '#9BA096';
const LIME = '#C8F04A';
const HAIRLINE = '#262826';

/** The Interlocked RG mark (transparent background) as a data URI. */
export const MARK_SRC =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNDAgMjQwIiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IlJhaWhhbiBHYXppIGxvZ28iPgogIDwhLS0gSW50ZXJsb2NrZWQgUkcg4oCUIG9uZSBzaGFyZWQgc3RlbTsgdGhlIFIncyBsZWcgZGl2ZXMgaW50byB0aGUgRydzIGJvd2wKICAgICAgIGFuZCBsYW5kcyBvbiB0aGUgRydzIGNyb3NzYmFyLCB0aGUgc2luZ2xlIGxpbWUgc2VnbWVudC4gLS0+CiAgPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjRjJGM0VEIiBzdHJva2Utd2lkdGg9IjMwIj4KICAgIDxwYXRoIGQ9Ik03OCAzNiBWMjA0IiBzdHJva2UtbGluZWNhcD0ic3F1YXJlIi8+CiAgICA8cGF0aCBkPSJNNzggMzYgSDEzMCBBMzMgMzMgMCAwIDEgMTMwIDEwMiBINzgiIHN0cm9rZS1saW5lY2FwPSJzcXVhcmUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KICAgIDxwYXRoIGQ9Ik0xMDQgMTAyIEwxMzggMTM2IiBzdHJva2UtbGluZWNhcD0ic3F1YXJlIi8+CiAgICA8cGF0aCBkPSJNMTQ1IDEwNiBBNDkgNDkgMCAxIDAgMTc3IDE1MiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPC9nPgogIDxwYXRoIGQ9Ik0xNzcgMTUyIEgxNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0M4RjA0QSIgc3Ryb2tlLXdpZHRoPSIzMCIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiLz4KPC9zdmc+Cg==';

const FONT_URLS = {
  bricolage:
    'https://cdn.jsdelivr.net/fontsource/fonts/bricolage-grotesque@latest/latin-800-normal.woff',
  jetbrains:
    'https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono@latest/latin-500-normal.woff',
};

/** Fonts for the OG image, fetched once from the Fontsource CDN. */
export async function loadOgFonts() {
  const [bricolage, jetbrains] = await Promise.all([
    fetch(FONT_URLS.bricolage).then((res) => {
      if (!res.ok) throw new Error(`Bricolage font fetch failed: ${res.status}`);
      return res.arrayBuffer();
    }),
    fetch(FONT_URLS.jetbrains).then((res) => {
      if (!res.ok) throw new Error(`JetBrains Mono font fetch failed: ${res.status}`);
      return res.arrayBuffer();
    }),
  ]);
  return [
    { name: 'Bricolage Grotesque', data: bricolage, style: 'normal' as const, weight: 800 as const },
    { name: 'JetBrains Mono', data: jetbrains, style: 'normal' as const, weight: 500 as const },
  ];
}

/** The 1200×630 social preview: mark, name, role line, URL row. */
export function OgImage() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: INK,
        padding: '56px 76px 44px',
      }}
    >
      <div style={{ display: 'flex', flex: 1, alignItems: 'center' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MARK_SRC} width={300} height={300} alt="" />
        <div
          style={{
            width: 2,
            height: 352,
            backgroundColor: HAIRLINE,
            marginLeft: 70,
            marginRight: 56,
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontFamily: 'Bricolage Grotesque',
              fontWeight: 800,
              fontSize: 96,
              lineHeight: 1.04,
              color: PAPER,
            }}
          >
            Mohammad
          </div>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Bricolage Grotesque',
              fontWeight: 800,
              fontSize: 96,
              lineHeight: 1.04,
            }}
          >
            <span style={{ color: PAPER }}>Raihan&nbsp;</span>
            <span style={{ color: LIME }}>Gazi</span>
          </div>
          <div
            style={{
              fontFamily: 'JetBrains Mono',
              fontWeight: 500,
              fontSize: 22,
              letterSpacing: 2,
              color: FOG,
              marginTop: 34,
            }}
          >
            FULL-STACK DEVELOPER — DHAKA, BANGLADESH
          </div>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: `2px solid ${HAIRLINE}`,
          paddingTop: 28,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ width: 12, height: 12, backgroundColor: LIME }} />
          <div
            style={{
              fontFamily: 'JetBrains Mono',
              fontWeight: 500,
              fontSize: 24,
              color: FOG,
              marginLeft: 16,
            }}
          >
            gaziraihan.vercel.app
          </div>
        </div>
        <div
          style={{
            fontFamily: 'JetBrains Mono',
            fontWeight: 500,
            fontSize: 24,
            letterSpacing: 3,
            color: FOG,
          }}
        >
          PORTFOLIO
        </div>
      </div>
    </div>
  );
}

/** The mark centered on charcoal — used for the Apple touch icon. */
export function MarkIcon() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: INK,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={MARK_SRC} width={140} height={140} alt="" />
    </div>
  );
}
