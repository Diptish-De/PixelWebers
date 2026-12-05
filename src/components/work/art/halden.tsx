import { At, Lines, Phone, Screen, Vessel, cq } from "./primitives";

const C = {
  clay: "#D9A48F",
  bone: "#F6F0E8",
  sage: "#7E8C6A",
  oat: "#E3D5C1",
  kiln: "#2A2522",
  blush: "#EBCFC2",
  stone: "#B9B2A6",
};

const products = [
  { kind: "vase" as const, name: "Ridge Vase", price: "₹2,400", color: C.sage, bg: C.oat },
  { kind: "mug" as const, name: "Morning Mug", price: "₹950", color: C.kiln, bg: C.blush },
  { kind: "bowl" as const, name: "Low Bowl", price: "₹1,350", color: C.clay, bg: "#E9E1D4" },
  { kind: "cup" as const, name: "Tea Cup", price: "₹720", color: C.stone, bg: "#DCE0D2" },
];

function Logo({ size }: { size: number }) {
  return <span style={{ fontWeight: 700, fontSize: cq(size), letterSpacing: "-0.05em" }}>halden</span>;
}

export function HaldenCover() {
  return (
    <div className="art aspect-[16/11]" style={{ background: C.clay }}>
      <Screen left={7} top={7} width={86} height={70} style={{ background: C.bone, color: C.kiln }}>
        <div className="flex items-center justify-between" style={{ padding: `${cq(2)} ${cq(3)}`, fontSize: cq(1.05) }}>
          <Logo size={2.1} />
          <span className="flex" style={{ gap: cq(2.4) }}>
            <span style={{ borderBottom: `1px solid ${C.kiln}` }}>Shop</span>
            <span>Studio</span>
            <span>Journal</span>
            <span>Care</span>
          </span>
          <span className="flex" style={{ gap: cq(2) }}>
            <span>Search</span>
            <span>Bag (2)</span>
          </span>
        </div>

        <At left={3} top={13} width={34}>
          <p style={{ fontSize: cq(0.9), letterSpacing: "0.14em", textTransform: "uppercase", color: C.sage }}>
            New · The Ridge collection
          </p>
          <p style={{ fontSize: cq(5), fontWeight: 500, lineHeight: 0.98, letterSpacing: "-0.05em", marginTop: cq(1.6) }}>
            Made slowly,
            <br />
            used daily.
          </p>
          <div style={{ marginTop: cq(2), width: cq(26) }}>
            <Lines count={3} color="rgb(42 37 34 / 0.18)" />
          </div>
          <span className="inline-block" style={{ marginTop: cq(2.6), background: C.kiln, color: C.bone, fontSize: cq(1.05), padding: `${cq(1.1)} ${cq(2)}`, borderRadius: cq(3) }}>
            Shop the collection
          </span>
        </At>

        {/* hero product */}
        <At left={41} top={9.5} width={25} height={34} style={{ background: C.oat, borderRadius: cq(0.6) }}>
          <Vessel kind="vase" color={C.sage} className="absolute left-1/2 top-[52%] h-[78%] -translate-x-1/2 -translate-y-1/2" />
          <span className="absolute" style={{ left: cq(1.4), top: cq(1.4), fontSize: cq(0.85), background: C.bone, padding: `${cq(0.4)} ${cq(0.9)}`, borderRadius: cq(2) }}>
            Handmade
          </span>
        </At>
        <At left={67.5} top={9.5} width={15} height={16} style={{ background: C.blush, borderRadius: cq(0.6) }}>
          <Vessel kind="mug" color={C.kiln} className="absolute left-1/2 top-1/2 h-[80%] -translate-x-1/2 -translate-y-1/2" />
        </At>
        <At left={67.5} top={27.5} width={15} height={16} style={{ background: "#E9E1D4", borderRadius: cq(0.6) }}>
          <Vessel kind="bowl" color={C.clay} className="absolute left-1/2 top-1/2 h-[80%] -translate-x-1/2 -translate-y-1/2" />
        </At>
        <At left={41} top={45} width={42} className="flex items-baseline justify-between" style={{ fontSize: cq(1.05) }}>
          <span>Ridge Vase · Sage glaze</span>
          <span className="tabular-nums">₹2,400</span>
        </At>

        {/* product strip */}
        <At left={3} top={51} width={80} className="grid grid-cols-4" style={{ gap: cq(1.2) }}>
          {products.map((p) => (
            <div key={p.name}>
              <div className="relative" style={{ background: p.bg, height: cq(16), borderRadius: cq(0.5) }}>
                <Vessel kind={p.kind} color={p.color} className="absolute left-1/2 top-1/2 h-[78%] -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
          ))}
        </At>
      </Screen>
    </div>
  );
}

export function HaldenMobile() {
  return (
    <div className="art aspect-[4/5]" style={{ background: C.sage }}>
      <p
        aria-hidden="true"
        className="absolute select-none"
        style={{ left: cq(4), top: cq(-3), fontSize: cq(26), fontWeight: 700, letterSpacing: "-0.07em", color: "#8A9876", lineHeight: 1 }}
      >
        halden
      </p>

      {/* Listing */}
      <Phone left={5} top={22} screen={C.bone} frame={C.kiln}>
        <div style={{ color: C.kiln, padding: `${cq(1.8)} ${cq(2)}` }}>
          <div className="flex items-center justify-between" style={{ fontSize: cq(0.85) }}>
            <Logo size={1.6} />
            <span>Bag (2)</span>
          </div>
          <p style={{ fontSize: cq(2.2), fontWeight: 500, letterSpacing: "-0.04em", marginTop: cq(2) }}>Ridge collection</p>
          <div className="grid grid-cols-2" style={{ gap: cq(1), marginTop: cq(1.4) }}>
            {products.map((p) => (
              <div key={p.name} style={{ fontSize: cq(0.75) }}>
                <div className="relative" style={{ background: p.bg, height: cq(14), borderRadius: cq(0.5) }}>
                  <Vessel kind={p.kind} color={p.color} className="absolute left-1/2 top-1/2 h-[80%] -translate-x-1/2 -translate-y-1/2" />
                </div>
                <p style={{ marginTop: cq(0.6) }}>{p.name}</p>
                <p className="tabular-nums" style={{ opacity: 0.6 }}>{p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </Phone>

      {/* Product */}
      <Phone left={36} top={38} screen={C.bone} frame={C.kiln}>
        <div style={{ color: C.kiln }}>
          <div className="relative" style={{ background: C.oat, height: cq(28), marginTop: cq(1.2) }}>
            <Vessel kind="vase" color={C.sage} className="absolute left-1/2 top-1/2 h-[84%] -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div style={{ padding: `${cq(1.8)} ${cq(2)}` }}>
            <div className="flex items-baseline justify-between">
              <p style={{ fontSize: cq(2), fontWeight: 500, letterSpacing: "-0.04em" }}>Ridge Vase</p>
              <p className="tabular-nums" style={{ fontSize: cq(1.1) }}>₹2,400</p>
            </div>
            <div className="flex" style={{ gap: cq(0.8), marginTop: cq(1.2) }}>
              {[C.sage, C.kiln, C.clay].map((c, i) => (
                <span key={c} className="rounded-full" style={{ width: cq(1.8), height: cq(1.8), background: c, outline: i === 0 ? `1px solid ${C.kiln}` : undefined, outlineOffset: cq(0.3) }} />
              ))}
            </div>
            <div style={{ marginTop: cq(1.6) }}>
              <Lines count={3} color="rgb(42 37 34 / 0.16)" height={0.45} gap={0.75} />
            </div>
            <div className="text-center" style={{ marginTop: cq(2), background: C.kiln, color: C.bone, fontSize: cq(0.95), padding: `${cq(1.2)} 0`, borderRadius: cq(3) }}>
              Add to bag
            </div>
          </div>
        </div>
      </Phone>

      {/* Bag */}
      <Phone left={67} top={16} screen={C.bone} frame={C.kiln}>
        <div style={{ color: C.kiln, padding: `${cq(1.8)} ${cq(2)}` }}>
          <p style={{ fontSize: cq(2.2), fontWeight: 500, letterSpacing: "-0.04em" }}>Your bag</p>
          <div style={{ marginTop: cq(1.6) }}>
            {products.slice(0, 2).map((p) => (
              <div key={p.name} className="flex items-center" style={{ gap: cq(1.2), padding: `${cq(1.2)} 0`, borderBottom: "1px solid rgb(42 37 34 / 0.1)", fontSize: cq(0.85) }}>
                <div className="relative shrink-0" style={{ background: p.bg, width: cq(6.5), height: cq(7.5), borderRadius: cq(0.4) }}>
                  <Vessel kind={p.kind} color={p.color} className="absolute left-1/2 top-1/2 h-[80%] -translate-x-1/2 -translate-y-1/2" />
                </div>
                <div className="flex-1">
                  <p>{p.name}</p>
                  <p style={{ opacity: 0.55 }}>Qty 1</p>
                </div>
                <p className="tabular-nums">{p.price}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: cq(1.6), fontSize: cq(0.85) }}>
            {[
              ["Subtotal", "₹3,350"],
              ["Shipping", "Calculated next"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between" style={{ padding: `${cq(0.5)} 0` }}>
                <span style={{ opacity: 0.6 }}>{k}</span>
                <span className="tabular-nums">{v}</span>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: cq(2.4), background: C.sage, color: C.bone, fontSize: cq(0.95), padding: `${cq(1.2)} 0`, borderRadius: cq(3) }}>
            Checkout
          </div>
          <p className="text-center" style={{ fontSize: cq(0.75), opacity: 0.55, marginTop: cq(1) }}>Guest checkout available</p>
        </div>
      </Phone>
    </div>
  );
}
