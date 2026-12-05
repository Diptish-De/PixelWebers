import { At, Bars, Phone, Screen, Sparkline, cq } from "./primitives";

const C = {
  cobalt: "#2C3CF0",
  midnight: "#0E1330",
  mint: "#9DF0C8",
  mist: "#EEF0FA",
  white: "#FFFFFF",
  slate: "#5B6280",
};

const display = { fontFamily: "var(--font-display)" } as const;

function Logo({ size, color }: { size: number; color: string }) {
  return (
    <span className="flex items-center" style={{ gap: cq(size * 0.35), color, ...display, fontWeight: 700, fontSize: cq(size), letterSpacing: "-0.04em" }}>
      <span className="flex flex-col" style={{ gap: cq(size * 0.12) }}>
        <i className="block" style={{ width: cq(size * 0.9), height: cq(size * 0.22), background: C.cobalt }} />
        <i className="block" style={{ width: cq(size * 0.6), height: cq(size * 0.22), background: C.mint }} />
      </span>
      ledgerline
    </span>
  );
}

const transactions = [
  { name: "Client invoice #1042", amount: "+$18,200.00", in: true },
  { name: "Payroll · September", amount: "−$42,800.00", in: false },
  { name: "Cloud hosting", amount: "−$3,120.40", in: false },
  { name: "Client invoice #1039", amount: "+$9,650.00", in: true },
  { name: "Office rent", amount: "−$6,400.00", in: false },
  { name: "Software licences", amount: "−$1,180.00", in: false },
];

export function LedgerlineCover() {
  return (
    <div className="art aspect-[16/11]" style={{ background: C.cobalt }}>
      <Screen left={6} top={8} width={96} height={70} style={{ background: C.white, color: C.midnight }}>
        {/* nav */}
        <div className="flex items-center justify-between" style={{ padding: `${cq(2)} ${cq(3)}`, fontSize: cq(1.05) }}>
          <Logo size={1.8} color={C.midnight} />
          <span className="flex" style={{ gap: cq(2.4), color: C.slate }}>
            <span>Product</span>
            <span>Pricing</span>
            <span>Security</span>
            <span>Docs</span>
          </span>
          <span className="flex items-center" style={{ gap: cq(1.6), marginRight: cq(4) }}>
            <span style={{ color: C.slate }}>Sign in</span>
            <span style={{ background: C.midnight, color: C.white, padding: `${cq(0.8)} ${cq(1.5)}`, borderRadius: cq(0.4) }}>Start free</span>
          </span>
        </div>

        {/* headline */}
        <At left={3} top={12} width={38}>
          <span
            className="inline-flex items-center"
            style={{ gap: cq(0.6), fontSize: cq(0.9), background: C.mist, padding: `${cq(0.5)} ${cq(1)}`, borderRadius: cq(2) }}
          >
            <i className="block rounded-full" style={{ width: cq(0.6), height: cq(0.6), background: C.cobalt }} />
            Finance ops for small teams
          </span>
          <p style={{ ...display, fontSize: cq(5.4), fontWeight: 600, lineHeight: 0.95, letterSpacing: "-0.045em", marginTop: cq(1.8) }}>
            Cash flow,
            <br />
            finally <span style={{ color: C.cobalt }}>calm.</span>
          </p>
          <p style={{ fontSize: cq(1.2), lineHeight: 1.45, color: C.slate, marginTop: cq(1.8), maxWidth: cq(30) }}>
            Invoices, approvals and forecasts in one quiet dashboard, built for people who aren&apos;t accountants.
          </p>
          <div className="flex" style={{ gap: cq(1), marginTop: cq(2.4), fontSize: cq(1.05) }}>
            <span style={{ background: C.cobalt, color: C.white, padding: `${cq(1)} ${cq(1.8)}`, borderRadius: cq(0.4) }}>Start free trial</span>
            <span style={{ border: `1px solid rgb(14 19 48 / 0.18)`, padding: `${cq(1)} ${cq(1.8)}`, borderRadius: cq(0.4) }}>Book a demo</span>
          </div>
        </At>

        {/* dashboard card */}
        <At
          left={46}
          top={11}
          width={44}
          height={38}
          style={{ background: C.midnight, color: C.white, borderRadius: cq(1), padding: cq(2.2) }}
        >
          <div className="flex items-center justify-between" style={{ fontSize: cq(0.9), color: "rgb(255 255 255 / 0.6)" }}>
            <span>Net cash · Q3</span>
            <span className="flex" style={{ gap: cq(0.5) }}>
              {["1M", "3M", "1Y"].map((t, i) => (
                <span key={t} style={{ padding: `${cq(0.3)} ${cq(0.7)}`, borderRadius: cq(0.3), background: i === 1 ? "rgb(255 255 255 / 0.12)" : undefined, color: i === 1 ? C.white : undefined }}>
                  {t}
                </span>
              ))}
            </span>
          </div>
          <p className="tabular-nums" style={{ ...display, fontSize: cq(3.6), fontWeight: 500, letterSpacing: "-0.03em", marginTop: cq(1) }}>
            $248,120<span style={{ opacity: 0.45 }}>.40</span>
          </p>
          <p style={{ fontSize: cq(0.95), color: C.mint, marginTop: cq(0.3) }}>▲ 12.4% vs last quarter</p>
          <div className="absolute" style={{ left: cq(2.2), right: cq(2.2), bottom: cq(2.2), height: cq(17) }}>
            <Bars
              values={[38, 44, 41, 52, 49, 58, 55, 63, 60, 71, 68, 82]}
              color="rgb(157 240 200 / 0.28)"
              highlight={C.mint}
              className="size-full"
            />
          </div>
        </At>

        {/* transactions card */}
        <At
          left={34}
          top={42}
          width={27}
          style={{ background: C.white, borderRadius: cq(0.8), padding: cq(1.6), boxShadow: `0 ${cq(1)} ${cq(3)} rgb(14 19 48 / 0.18)`, fontSize: cq(0.95) }}
        >
          <p style={{ ...display, fontWeight: 600, fontSize: cq(1.15) }}>Recent activity</p>
          <div style={{ marginTop: cq(1) }}>
            {transactions.slice(0, 4).map((t) => (
              <div key={t.name} className="flex items-center justify-between" style={{ padding: `${cq(0.7)} 0`, borderTop: "1px solid rgb(14 19 48 / 0.08)" }}>
                <span className="flex items-center" style={{ gap: cq(0.7) }}>
                  <i className="block" style={{ width: cq(0.8), height: cq(0.8), borderRadius: cq(0.2), background: t.in ? C.mint : C.mist }} />
                  {t.name}
                </span>
                <span className="tabular-nums" style={{ color: t.in ? "#14804A" : C.midnight }}>{t.amount}</span>
              </div>
            ))}
          </div>
        </At>

        {/* approval chip */}
        <At
          left={70}
          top={53}
          width={20}
          className="flex items-center"
          style={{ gap: cq(0.8), background: C.mint, color: C.midnight, padding: `${cq(1)} ${cq(1.4)}`, borderRadius: cq(0.6), fontSize: cq(0.95) }}
        >
          <span className="grid place-items-center rounded-full" style={{ width: cq(1.6), height: cq(1.6), background: C.midnight, color: C.mint, fontSize: cq(0.9) }}>✓</span>
          Payroll approved
        </At>
      </Screen>
    </div>
  );
}

export function LedgerlineMobile() {
  return (
    <div className="art aspect-[4/5]" style={{ background: C.midnight }}>
      {/* grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `linear-gradient(${C.white} 1px, transparent 1px), linear-gradient(90deg, ${C.white} 1px, transparent 1px)`,
          backgroundSize: `${cq(6.25)} ${cq(6.25)}`,
        }}
      />

      {/* Overview */}
      <Phone left={5} top={11} screen={C.mist} frame="#05081A">
        <div style={{ color: C.midnight, padding: `${cq(1.8)} ${cq(2)}` }}>
          <div className="flex items-center justify-between">
            <Logo size={1.3} color={C.midnight} />
            <span className="rounded-full" style={{ width: cq(2.4), height: cq(2.4), background: C.cobalt }} />
          </div>
          <p style={{ fontSize: cq(0.85), color: C.slate, marginTop: cq(2.6) }}>Available balance</p>
          <p className="tabular-nums" style={{ ...display, fontSize: cq(3.4), fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.1 }}>
            $248,120
          </p>
          <p style={{ fontSize: cq(0.8), color: "#14804A" }}>▲ 12.4% this quarter</p>
          <div style={{ height: cq(9), marginTop: cq(1) }}>
            <Sparkline points={[4, 6, 5, 8, 7, 9, 8, 11, 10, 13, 12, 15]} stroke={C.cobalt} dot={C.cobalt} className="size-full" />
          </div>
          <div className="grid grid-cols-3" style={{ gap: cq(0.8), marginTop: cq(1.6), fontSize: cq(0.8) }}>
            {["Send", "Request", "Approve"].map((a, i) => (
              <span key={a} className="text-center" style={{ padding: `${cq(1.1)} 0`, borderRadius: cq(0.6), background: i === 2 ? C.cobalt : C.white, color: i === 2 ? C.white : C.midnight }}>
                {a}
              </span>
            ))}
          </div>
          <div style={{ marginTop: cq(1.8), background: C.white, borderRadius: cq(0.8), padding: `${cq(0.4)} ${cq(1.2)}`, fontSize: cq(0.8) }}>
            {transactions.slice(0, 2).map((t) => (
              <div key={t.name} className="flex justify-between" style={{ padding: `${cq(0.8)} 0` }}>
                <span>{t.name}</span>
                <span className="tabular-nums">{t.amount.replace(".00", "")}</span>
              </div>
            ))}
          </div>
        </div>
      </Phone>

      {/* Transactions */}
      <Phone left={36} top={30} screen={C.white} frame="#05081A">
        <div style={{ color: C.midnight, padding: `${cq(1.8)} ${cq(2)}` }}>
          <p style={{ ...display, fontSize: cq(2.2), fontWeight: 600, letterSpacing: "-0.03em" }}>Transactions</p>
          <div className="grid grid-cols-3 text-center" style={{ marginTop: cq(1.4), background: C.mist, borderRadius: cq(0.6), padding: cq(0.35), fontSize: cq(0.8) }}>
            {["All", "In", "Out"].map((s, i) => (
              <span key={s} style={{ padding: `${cq(0.6)} 0`, borderRadius: cq(0.45), background: i === 0 ? C.white : undefined }}>{s}</span>
            ))}
          </div>
          <div style={{ marginTop: cq(1.2), fontSize: cq(0.82) }}>
            {transactions.map((t) => (
              <div key={t.name} className="flex items-center justify-between" style={{ padding: `${cq(1.05)} 0`, borderBottom: "1px solid rgb(14 19 48 / 0.07)" }}>
                <span className="flex items-center" style={{ gap: cq(0.8) }}>
                  <i className="block" style={{ width: cq(1.8), height: cq(1.8), borderRadius: cq(0.5), background: t.in ? C.mint : C.mist }} />
                  <span>{t.name}</span>
                </span>
                <span className="tabular-nums" style={{ color: t.in ? "#14804A" : C.midnight }}>{t.amount.replace(".00", "")}</span>
              </div>
            ))}
          </div>
        </div>
      </Phone>

      {/* Approval sheet */}
      <Phone left={67} top={6} screen="#1A2050" frame="#05081A">
        <div className="absolute inset-x-0 bottom-0" style={{ background: C.white, color: C.midnight, borderRadius: `${cq(2)} ${cq(2)} 0 0`, padding: `${cq(1.4)} ${cq(2.2)} ${cq(2.6)}` }}>
          <span className="mx-auto block" style={{ width: cq(4), height: cq(0.45), borderRadius: cq(1), background: "rgb(14 19 48 / 0.15)" }} />
          <p style={{ fontSize: cq(0.85), color: C.slate, marginTop: cq(1.8) }}>Approve payment</p>
          <p className="tabular-nums" style={{ ...display, fontSize: cq(3.2), fontWeight: 600, letterSpacing: "-0.04em" }}>$12,400.00</p>
          <div style={{ marginTop: cq(1.4), fontSize: cq(0.82) }}>
            {[
              ["To", "Studio rent · Oct"],
              ["From", "Operating account"],
              ["Requested by", "Finance team"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between" style={{ padding: `${cq(0.8)} 0`, borderTop: "1px solid rgb(14 19 48 / 0.08)" }}>
                <span style={{ color: C.slate }}>{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2" style={{ gap: cq(0.8), marginTop: cq(1.6), fontSize: cq(0.9) }}>
            <span className="text-center" style={{ padding: `${cq(1.1)} 0`, borderRadius: cq(0.6), border: "1px solid rgb(14 19 48 / 0.15)" }}>Decline</span>
            <span className="text-center" style={{ padding: `${cq(1.1)} 0`, borderRadius: cq(0.6), background: C.cobalt, color: C.white }}>Approve</span>
          </div>
        </div>
        <div style={{ padding: `${cq(2)} ${cq(2)}`, color: "rgb(255 255 255 / 0.5)" }}>
          <p style={{ ...display, fontSize: cq(2.2), fontWeight: 600 }}>Approvals</p>
        </div>
      </Phone>
    </div>
  );
}
