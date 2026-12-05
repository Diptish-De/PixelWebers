import { At, Lines, Phone, Screen, cq } from "./primitives";

const C = {
  signal: "#FF5A3C",
  night: "#141414",
  paper: "#F4EDE1",
  blue: "#3346D3",
  sun: "#FFC23D",
};

const display = { fontFamily: "var(--font-display)" } as const;
const serif = { fontFamily: "var(--font-serif)", fontStyle: "italic" } as const;

/** Small illustrated thumbnails, drawn with simple geometry. */
function Illo({ kind }: { kind: "moon" | "sun" | "face" | "market" }) {
  if (kind === "moon")
    return (
      <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
        <rect width="100" height="100" fill={C.blue} />
        <circle cx="62" cy="38" r="20" fill={C.paper} />
        <circle cx="70" cy="32" r="18" fill={C.blue} />
        {[
          [20, 22],
          [32, 60],
          [80, 72],
          [14, 80],
          [48, 18],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="3" height="3" fill={C.sun} />
        ))}
        <path d="M0 84 Q25 70 50 84 T100 84 V100 H0Z" fill={C.night} />
      </svg>
    );
  if (kind === "sun")
    return (
      <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
        <rect width="100" height="100" fill={C.sun} />
        <circle cx="50" cy="56" r="26" fill={C.signal} />
        <path d="M10 30 C25 18 35 42 50 30 S75 18 90 30" stroke={C.night} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <rect x="0" y="82" width="100" height="18" fill={C.night} />
      </svg>
    );
  if (kind === "face")
    return (
      <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
        <rect width="100" height="100" fill={C.paper} />
        <rect x="22" y="22" width="56" height="62" fill={C.night} />
        <circle cx="40" cy="46" r="6" fill={C.paper} />
        <rect x="56" y="40" width="12" height="12" fill={C.signal} />
        <path d="M36 66 Q50 76 64 66" stroke={C.paper} strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
      <rect width="100" height="100" fill={C.night} />
      <path d="M14 40 L50 16 L86 40Z" fill={C.signal} />
      <rect x="20" y="40" width="60" height="44" fill={C.paper} />
      <rect x="30" y="52" width="14" height="32" fill={C.blue} />
      <rect x="54" y="52" width="16" height="12" fill={C.sun} />
    </svg>
  );
}

const works = [
  { n: "01", title: "Night Market", type: "Editorial", kind: "market" as const },
  { n: "02", title: "Paper Moons", type: "Book cover", kind: "moon" as const },
  { n: "03", title: "Loud Quiet", type: "Poster series", kind: "sun" as const },
  { n: "04", title: "Small Hours", type: "Character design", kind: "face" as const },
  { n: "05", title: "Field Notes", type: "Zine", kind: "moon" as const },
];

const STICKER_TEXT = "DRAWN AFTER MIDNIGHT · DRAWN AFTER MIDNIGHT · ";

function Sticker({ size, left, top }: { size: number; left: number; top: number }) {
  return (
    <At left={left} top={top} width={size} height={size} style={{ transform: "rotate(-14deg)" }}>
      <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
        <circle cx="50" cy="50" r="49" fill={C.sun} />
        {/* Circular text, one glyph per rotation (no id references needed). */}
        {Array.from(STICKER_TEXT).map((ch, i, all) => (
          <text
            key={i}
            x="50"
            y="17"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill={C.night}
            style={display}
            transform={`rotate(${(i * 360) / all.length} 50 50)`}
          >
            {ch}
          </text>
        ))}
        <rect x="42" y="42" width="16" height="16" fill={C.night} />
      </svg>
    </At>
  );
}

export function OddHoursCover() {
  return (
    <div className="art aspect-[16/11]" style={{ background: C.night }}>
      <Screen left={7} top={7} width={100} height={70} style={{ background: C.signal, color: C.night }}>
        <div className="flex items-center justify-between" style={{ padding: `${cq(2)} ${cq(3)}`, fontSize: cq(1.05), ...display, fontWeight: 500 }}>
          <span style={{ fontWeight: 700, letterSpacing: "-0.03em" }}>odd hours ●</span>
          <span className="flex" style={{ gap: cq(2.4) }}>
            <span>Work</span>
            <span>Index</span>
            <span>About</span>
            <span>Shop</span>
          </span>
          <span style={{ marginRight: cq(7) }}>Say hi ↗</span>
        </div>

        <At left={2.2} top={6.5} width={110}>
          <p style={{ ...display, fontWeight: 700, fontSize: cq(17.5), lineHeight: 0.82, letterSpacing: "-0.075em" }}>ODD HOURS</p>
        </At>

        <At left={3} top={24.5} width={30}>
          <p style={{ ...serif, fontSize: cq(2.3), lineHeight: 1.05 }}>
            Illustration, characters &amp; tiny worlds, drawn after midnight.
          </p>
        </At>

        {/* thumbnails */}
        <At left={3} top={36} width={84} className="grid grid-cols-3" style={{ gap: cq(1.4) }}>
          {works.slice(0, 3).map((w, i) => (
            <div key={w.n} style={{ transform: i === 1 ? `translateY(${cq(3)})` : undefined }}>
              <div style={{ height: cq(19), overflow: "hidden" }}>
                <Illo kind={w.kind} />
              </div>
              <div className="flex justify-between" style={{ fontSize: cq(0.95), marginTop: cq(0.8), ...display, fontWeight: 500 }}>
                <span>
                  {w.n} {w.title}
                </span>
                <span style={{ opacity: 0.7 }}>{w.type}</span>
              </div>
            </div>
          ))}
        </At>

        {/* custom cursor */}
        <At left={47} top={44} width={7} height={7} className="grid place-items-center rounded-full" style={{ background: C.night, color: C.paper, fontSize: cq(0.85), ...display }}>
          view
        </At>
      </Screen>
      <Sticker size={15} left={78} top={30} />
    </div>
  );
}

export function OddHoursMobile() {
  return (
    <div className="art aspect-[4/5]" style={{ background: C.signal }}>
      <p
        aria-hidden="true"
        className="absolute select-none"
        style={{ ...display, left: cq(-2), bottom: cq(-4), fontSize: cq(30), fontWeight: 700, letterSpacing: "-0.08em", lineHeight: 0.8, color: "#FF7457" }}
      >
        ODD
      </p>

      {/* Index */}
      <Phone left={5} top={9} screen={C.night} frame="#000">
        <div style={{ color: C.paper, padding: `${cq(1.8)} ${cq(2)}` }}>
          <div className="flex justify-between" style={{ fontSize: cq(0.8), ...display }}>
            <span style={{ fontWeight: 700 }}>odd hours ●</span>
            <span>Menu</span>
          </div>
          <p style={{ ...display, fontWeight: 700, fontSize: cq(5.4), letterSpacing: "-0.07em", lineHeight: 0.9, color: C.signal, marginTop: cq(2.4) }}>
            INDEX
          </p>
          <div style={{ marginTop: cq(2) }}>
            {works.map((w, i) => (
              <div
                key={w.n}
                className="flex items-baseline justify-between"
                style={{ padding: `${cq(1.1)} 0`, borderTop: "1px solid rgb(244 237 225 / 0.16)", fontSize: cq(0.9), ...display, color: i === 1 ? C.signal : undefined }}
              >
                <span>
                  <span style={{ opacity: 0.5 }}>{w.n}</span> {w.title}
                </span>
                <span style={{ fontSize: cq(0.7), opacity: 0.6 }}>{w.type}</span>
              </div>
            ))}
          </div>
          <div style={{ height: cq(14), marginTop: cq(1.6) }}>
            <Illo kind="moon" />
          </div>
        </div>
      </Phone>

      {/* Project */}
      <Phone left={36} top={27} screen={C.paper} frame="#000">
        <div style={{ color: C.night }}>
          <div style={{ height: cq(30), marginTop: cq(1.2) }}>
            <Illo kind="sun" />
          </div>
          <div style={{ padding: `${cq(1.8)} ${cq(2)}` }}>
            <p style={{ fontSize: cq(0.75), ...display, opacity: 0.6 }}>03 · Poster series</p>
            <p style={{ ...display, fontWeight: 700, fontSize: cq(3.2), letterSpacing: "-0.06em", lineHeight: 0.95, marginTop: cq(0.6) }}>
              Loud Quiet
            </p>
            <div style={{ marginTop: cq(1.6) }}>
              <Lines count={4} color="rgb(20 20 20 / 0.18)" height={0.45} gap={0.75} />
            </div>
            <div className="grid grid-cols-2" style={{ gap: cq(0.8), marginTop: cq(1.8) }}>
              <div style={{ height: cq(9) }}>
                <Illo kind="face" />
              </div>
              <div style={{ height: cq(9) }}>
                <Illo kind="market" />
              </div>
            </div>
          </div>
        </div>
      </Phone>

      {/* About */}
      <Phone left={67} top={5} screen={C.sun} frame="#000">
        <div style={{ color: C.night, padding: `${cq(1.8)} ${cq(2)}` }}>
          <div className="mx-auto" style={{ width: cq(14), height: cq(16), marginTop: cq(2) }}>
            <Illo kind="face" />
          </div>
          <p style={{ ...serif, fontSize: cq(3.2), lineHeight: 0.95, marginTop: cq(2.4) }}>Hi. I draw at odd hours.</p>
          <div style={{ marginTop: cq(1.8) }}>
            <Lines count={4} color="rgb(20 20 20 / 0.2)" height={0.45} gap={0.75} />
          </div>
          <div className="text-center" style={{ marginTop: cq(2.4), background: C.night, color: C.paper, fontSize: cq(0.95), padding: `${cq(1.2)} 0`, ...display }}>
            Say hi ↗
          </div>
          <p className="text-center" style={{ fontSize: cq(0.75), marginTop: cq(1), ...display }}>Commissions open</p>
        </div>
      </Phone>
    </div>
  );
}
