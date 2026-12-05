import { At, Landscape, Lines, Phone, Screen, cq } from "./primitives";

const C = {
  olive: "#3E4128",
  sand: "#EFE3D0",
  terra: "#C0623A",
  char: "#22231A",
  cream: "#F8F1E6",
};

const serif = { fontFamily: "var(--font-serif)" } as const;

function Arch({ className, children, style }: { className?: string; children?: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className={`overflow-hidden ${className ?? ""}`} style={{ borderRadius: "999px 999px 0 0", ...style }}>
      {children}
    </div>
  );
}

export function AurelleCover() {
  return (
    <div className="art aspect-[16/11]" style={{ background: C.olive }}>
      <Screen left={7} top={7} width={100} height={70} style={{ background: C.sand, color: C.olive }}>
        {/* nav */}
        <div className="flex items-center justify-between" style={{ padding: `${cq(2.2)} ${cq(3.4)}`, fontSize: cq(1.05) }}>
          <span className="flex" style={{ gap: cq(2.2) }}>
            <span>Suites</span>
            <span>Dining</span>
            <span>Journal</span>
          </span>
          <span style={{ ...serif, fontSize: cq(2.3), letterSpacing: "0.32em" }}>AURELLE</span>
          <span
            style={{
              border: `1px solid ${C.terra}`,
              color: C.terra,
              padding: `${cq(0.7)} ${cq(1.5)}`,
              marginRight: cq(7),
            }}
          >
            Book a stay
          </span>
        </div>

        {/* copy */}
        <At left={3.4} top={13} width={40}>
          <p style={{ fontSize: cq(0.9), letterSpacing: "0.22em", textTransform: "uppercase", opacity: 0.7 }}>
            A retreat in the hills · 12 suites
          </p>
          <p style={{ ...serif, fontStyle: "italic", fontSize: cq(5.4), lineHeight: 0.98, marginTop: cq(1.6), letterSpacing: "-0.02em" }}>
            Where the hills
            <br />
            slow you down.
          </p>
          <div style={{ marginTop: cq(2.2), width: cq(28) }}>
            <Lines count={3} color="rgb(62 65 40 / 0.25)" />
          </div>
          <p style={{ marginTop: cq(2.4), fontSize: cq(1.05), color: C.terra }}>Explore the suites →</p>
        </At>

        {/* arch hero */}
        <At left={47} top={9.5} width={29} height={43}>
          <Arch className="size-full">
            <Landscape className="size-full" />
          </Arch>
        </At>
        {/* detail arch */}
        <At left={79} top={26} width={11.5} height={18}>
          <Arch className="size-full" style={{ background: C.terra }}>
            <div className="absolute inset-x-[18%] bottom-0 top-[22%]" style={{ borderRadius: "999px 999px 0 0", background: "#A54F2C" }} />
          </Arch>
        </At>
        <At left={79} top={46} width={14}>
          <p style={{ ...serif, fontSize: cq(1.6) }}>The Cedar Suite</p>
          <p style={{ fontSize: cq(0.85), opacity: 0.65, marginTop: cq(0.4) }}>Valley view · Terrace</p>
        </At>

        {/* booking bar */}
        <At
          left={3.4}
          top={55.5}
          width={72.6}
          className="grid grid-cols-[1fr_1fr_1fr_auto] items-center"
          style={{ background: C.cream, border: `1px solid rgb(62 65 40 / 0.18)`, fontSize: cq(0.95) }}
        >
          {[
            ["Check in", "12 Mar"],
            ["Check out", "15 Mar"],
            ["Guests", "2 adults"],
          ].map(([k, v]) => (
            <div key={k} style={{ padding: `${cq(1)} ${cq(1.6)}`, borderRight: `1px solid rgb(62 65 40 / 0.14)` }}>
              <p style={{ fontSize: cq(0.75), letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.6 }}>{k}</p>
              <p style={{ ...serif, fontSize: cq(1.5), marginTop: cq(0.2) }}>{v}</p>
            </div>
          ))}
          <div className="h-full" style={{ background: C.terra, color: C.cream, padding: `0 ${cq(2)}`, display: "grid", placeItems: "center" }}>
            Check availability
          </div>
        </At>
      </Screen>
    </div>
  );
}

export function AurelleMobile() {
  return (
    <div className="art aspect-[4/5]" style={{ background: C.terra }}>
      <p
        className="absolute select-none"
        style={{ ...serif, fontStyle: "italic", left: cq(5), bottom: cq(1), fontSize: cq(24), lineHeight: 1, color: "#D57A52" }}
        aria-hidden="true"
      >
        Aurelle
      </p>

      {/* Home */}
      <Phone left={5} top={13} screen={C.sand} frame={C.char}>
        <div style={{ color: C.olive, padding: `${cq(1.6)} ${cq(2.2)}` }}>
          <p className="text-center" style={{ ...serif, fontSize: cq(1.6), letterSpacing: "0.3em" }}>AURELLE</p>
          <Arch className="mx-auto" style={{ width: cq(20), height: cq(27), marginTop: cq(2.4) }}>
            <Landscape className="size-full" />
          </Arch>
          <p className="text-center" style={{ ...serif, fontStyle: "italic", fontSize: cq(2.7), lineHeight: 1, marginTop: cq(2.4) }}>
            Where the hills slow you down.
          </p>
          <div className="text-center" style={{ marginTop: cq(2.6), background: C.terra, color: C.cream, fontSize: cq(1), padding: `${cq(1.2)} 0` }}>
            Book a stay
          </div>
        </div>
      </Phone>

      {/* Suite */}
      <Phone left={36} top={33} screen={C.cream} frame={C.char}>
        <div style={{ color: C.olive }}>
          <div className="relative" style={{ height: cq(25), marginTop: cq(1.4) }}>
            <Landscape className="absolute inset-0 size-full" sun={false} />
          </div>
          <div style={{ padding: `${cq(2)} ${cq(2.2)}` }}>
            <p style={{ fontSize: cq(0.75), letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.6 }}>Suite 04</p>
            <p style={{ ...serif, fontSize: cq(3), lineHeight: 1, marginTop: cq(0.6) }}>The Cedar Suite</p>
            <div className="flex" style={{ gap: cq(1), marginTop: cq(1.6), fontSize: cq(0.8) }}>
              {["Sleeps 2", "Valley view", "Terrace"].map((t) => (
                <span key={t} style={{ border: "1px solid rgb(62 65 40 / 0.25)", padding: `${cq(0.4)} ${cq(0.7)}` }}>
                  {t}
                </span>
              ))}
            </div>
            <div style={{ marginTop: cq(2) }}>
              <Lines count={4} color="rgb(62 65 40 / 0.2)" height={0.45} gap={0.8} />
            </div>
            <div className="text-center" style={{ marginTop: cq(2.4), background: C.olive, color: C.cream, fontSize: cq(1), padding: `${cq(1.2)} 0` }}>
              Reserve this suite
            </div>
          </div>
        </div>
      </Phone>

      {/* Booking */}
      <Phone left={67} top={8} screen={C.sand} frame={C.char}>
        <div style={{ color: C.olive, padding: `${cq(2)} ${cq(2.2)}` }}>
          <p style={{ ...serif, fontSize: cq(2.6), lineHeight: 1 }}>Select dates</p>
          <p style={{ fontSize: cq(0.85), marginTop: cq(2), letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.7 }}>March</p>
          <div className="grid grid-cols-7 text-center" style={{ marginTop: cq(1.2), fontSize: cq(0.85), rowGap: cq(0.7) }}>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i} style={{ opacity: 0.5 }}>{d}</span>
            ))}
            {Array.from({ length: 31 }, (_, i) => {
              const n = i + 1;
              const inRange = n >= 12 && n <= 15;
              const edge = n === 12 || n === 15;
              return (
                <span
                  key={n}
                  style={{
                    padding: `${cq(0.45)} 0`,
                    background: edge ? C.terra : inRange ? "rgb(192 98 58 / 0.18)" : undefined,
                    color: edge ? C.cream : undefined,
                  }}
                >
                  {n}
                </span>
              );
            })}
          </div>
          <div className="flex justify-between" style={{ marginTop: cq(2.4), paddingTop: cq(1.4), borderTop: "1px solid rgb(62 65 40 / 0.2)", fontSize: cq(0.95) }}>
            <span>3 nights</span>
            <span>2 guests</span>
          </div>
          <div className="text-center" style={{ marginTop: cq(2), background: C.terra, color: C.cream, fontSize: cq(1), padding: `${cq(1.2)} 0` }}>
            Continue
          </div>
        </div>
      </Phone>
    </div>
  );
}
