import { useState, useEffect } from "react";

const fmt = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

const fmtDiff = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0, signDisplay: "always" }).format(n);

function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    let start = display;
    const end = value;
    const duration = 500;
    const startTime = performance.now();
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + (end - start) * ease));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [value]);
  return <span>{display.toLocaleString("en-US")}</span>;
}

export default function RevenueCalculator() {
  const [clientLabel, setClientLabel] = useState("clients");
  const [weeklyClients, setWeeklyClients] = useState(50);
  const [revenuePerClient, setRevenuePerClient] = useState(85);
  const [projectedClients, setProjectedClients] = useState(80);

  const WEEKS_PER_MONTH = 4.33;

  const monthlyRevenue = Math.round(weeklyClients * WEEKS_PER_MONTH * revenuePerClient);
  const yearlyRevenue = monthlyRevenue * 12;
  const projMonthly = Math.round(projectedClients * WEEKS_PER_MONTH * revenuePerClient);
  const projYearly = projMonthly * 12;
  const diffMonthly = projMonthly - monthlyRevenue;
  const diffYearly = projYearly - yearlyRevenue;
  const pctGrowth = weeklyClients > 0 ? Math.round(((projectedClients - weeklyClients) / weeklyClients) * 100) : 0;
  const maxSlider = Math.max(weeklyClients * 3, 200);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0f0a 0%, #0d1a12 50%, #091410 100%)",
      fontFamily: "'DM Sans', sans-serif",
      color: "#e8f5ee",
      padding: "0",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{ position: "fixed", top: "-20%", right: "-10%", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(52,211,153,0.07) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: "-20%", left: "-10%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400&family=DM+Sans:wght@300;400;500&display=swap');
        .card { background: rgba(255,255,255,0.03); border: 1px solid rgba(52,211,153,0.12); border-radius: 16px; backdrop-filter: blur(10px); transition: border-color 0.3s, box-shadow 0.3s; }
        .card:hover { border-color: rgba(52,211,153,0.25); box-shadow: 0 0 30px rgba(52,211,153,0.06); }
        .input-field { background: rgba(255,255,255,0.04); border: 1px solid rgba(52,211,153,0.2); border-radius: 10px; color: #e8f5ee; font-family: 'DM Sans', sans-serif; font-size: 1.1rem; padding: 12px 16px; width: 100%; outline: none; box-sizing: border-box; transition: border-color 0.2s, box-shadow 0.2s; }
        .input-field:focus { border-color: rgba(52,211,153,0.6); box-shadow: 0 0 0 3px rgba(52,211,153,0.08); }
        .input-field::placeholder { color: rgba(232,245,238,0.3); }
        input[type=number]::-webkit-inner-spin-button, input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
        .name-input { background: transparent; border: none; border-bottom: 1px solid rgba(52,211,153,0.3); color: #e8f5ee; font-family: 'Cormorant Garamond', serif; font-size: clamp(1.6rem, 4vw, 2.6rem); font-weight: 300; text-align: center; outline: none; padding: 4px 8px; width: 100%; max-width: 400px; transition: border-color 0.2s; }
        .name-input:focus { border-bottom-color: #34d399; }
        .name-input::placeholder { color: rgba(232,245,238,0.2); }
        .slider { -webkit-appearance: none; width: 100%; height: 4px; border-radius: 2px; background: linear-gradient(to right, #10b981 0%, #34d399 var(--pct), rgba(52,211,153,0.15) var(--pct), rgba(52,211,153,0.15) 100%); outline: none; cursor: pointer; }
        .slider::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; border-radius: 50%; background: radial-gradient(circle, #34d399, #10b981); border: 2px solid #0a0f0a; box-shadow: 0 0 12px rgba(52,211,153,0.5); cursor: pointer; transition: box-shadow 0.2s; }
        .slider::-webkit-slider-thumb:hover { box-shadow: 0 0 20px rgba(52,211,153,0.8); }
        .stat-label { font-size: 0.7rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(52,211,153,0.6); font-weight: 500; margin-bottom: 4px; }
        .divider { height: 1px; background: linear-gradient(to right, transparent, rgba(52,211,153,0.2), transparent); margin: 24px 0; }
        .edit-btn { background: rgba(52,211,153,0.08); border: 1px solid rgba(52,211,153,0.2); border-radius: 6px; color: rgba(52,211,153,0.7); font-family: 'DM Sans', sans-serif; font-size: 0.7rem; letter-spacing: 0.1em; padding: 4px 10px; cursor: pointer; transition: all 0.2s; }
        .edit-btn:hover { background: rgba(52,211,153,0.15); color: #34d399; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.6s ease forwards; }
        .fade-up-2 { animation: fadeUp 0.6s 0.15s ease forwards; opacity: 0; }
        .fade-up-3 { animation: fadeUp 0.6s 0.3s ease forwards; opacity: 0; }
      `}</style>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "48px 24px 60px" }}>

        {/* Fixed Header */}
        <div className="fade-up" style={{ textAlign: "center", marginBottom: 40 }}>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif", fontWeight: 300,
            fontSize: "clamp(1.8rem, 5vw, 3rem)", margin: "0 0 10px",
            background: "linear-gradient(135deg, #e8f5ee 0%, #34d399 60%, #d4af37 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1.2,
          }}>
            Revenue Calculator &amp; Growth Projector
          </h1>
          <p style={{ color: "rgba(232,245,238,0.35)", fontSize: "0.8rem", margin: 0, fontWeight: 300, letterSpacing: "0.08em" }}>
            Project your growth, visualize your potential
          </p>
        </div>

        {/* Client label customization */}
        <div className="fade-up-2" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 24 }}>
          <span style={{ fontSize: "0.72rem", color: "rgba(232,245,238,0.35)" }}>Call your clients:</span>
          {["clients", "patients", "members", "guests", "customers"].map(label => (
            <button key={label} onClick={() => setClientLabel(label)} style={{
              background: clientLabel === label ? "rgba(52,211,153,0.15)" : "rgba(255,255,255,0.03)",
              border: `1px solid ${clientLabel === label ? "rgba(52,211,153,0.5)" : "rgba(52,211,153,0.1)"}`,
              borderRadius: "20px", padding: "4px 12px",
              color: clientLabel === label ? "#34d399" : "rgba(232,245,238,0.4)",
              fontSize: "0.72rem", cursor: "pointer", transition: "all 0.2s",
              fontFamily: "'DM Sans', sans-serif",
            }}>
              {label}
            </button>
          ))}
        </div>

        {/* Inputs Card */}
        <div className="card fade-up-2" style={{ padding: "32px" }}>
          <p style={{ margin: "0 0 24px", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(52,211,153,0.5)" }}>
            Current Performance
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: "0.75rem", color: "rgba(232,245,238,0.5)", marginBottom: 8, letterSpacing: "0.06em" }}>
                Weekly {clientLabel}
              </label>
              <input
                className="input-field" type="number" min="0"
                value={weeklyClients}
                onChange={e => {
                  const v = Math.max(0, parseInt(e.target.value) || 0);
                  setWeeklyClients(v);
                  if (projectedClients < v) setProjectedClients(v);
                }}
                placeholder="e.g. 50"
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.75rem", color: "rgba(232,245,238,0.5)", marginBottom: 8, letterSpacing: "0.06em" }}>
                Revenue per {clientLabel.slice(0, -1)} ($)
              </label>
              <input
                className="input-field" type="number" min="0"
                value={revenuePerClient}
                onChange={e => setRevenuePerClient(Math.max(0, parseFloat(e.target.value) || 0))}
                placeholder="e.g. 85"
              />
            </div>
          </div>

          <div className="divider" />

          <p style={{ margin: "0 0 20px", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(52,211,153,0.5)" }}>
            Current Revenue
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
            {[
              { label: "Weekly", val: weeklyClients * revenuePerClient, color: "#e8f5ee" },
              { label: "Monthly", val: monthlyRevenue, color: "#e8f5ee" },
              { label: "Yearly", val: yearlyRevenue, color: "#d4af37" },
            ].map(({ label, val, color }) => (
              <div key={label}>
                <div className="stat-label">{label}</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 300, color, lineHeight: 1 }}>
                  {fmt(val)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Growth Projector */}
        <div className="card fade-up-3" style={{ padding: "32px", marginTop: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
            <p style={{ margin: 0, fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(52,211,153,0.5)" }}>
              Growth Projector
            </p>
            <span style={{
              background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.2)",
              borderRadius: "20px", padding: "4px 14px", fontSize: "0.75rem", color: "#34d399", fontWeight: 500,
            }}>
              +{pctGrowth}% growth
            </span>
          </div>

          <div style={{ marginBottom: 32 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontSize: "0.8rem", color: "rgba(232,245,238,0.5)" }}>Projected weekly {clientLabel}</span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 300, color: "#34d399", lineHeight: 1 }}>
                <AnimatedNumber value={projectedClients} />
              </span>
            </div>
            <input
              type="range" className="slider"
              style={{ "--pct": `${Math.max(0, Math.min(100, ((projectedClients - weeklyClients) / (maxSlider - weeklyClients)) * 100))}%` }}
              min={weeklyClients} max={maxSlider} step={1}
              value={projectedClients}
              onChange={e => setProjectedClients(parseInt(e.target.value))}
            />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
              <span style={{ fontSize: "0.7rem", color: "rgba(232,245,238,0.25)" }}>{weeklyClients} (current)</span>
              <span style={{ fontSize: "0.7rem", color: "rgba(232,245,238,0.25)" }}>{maxSlider}</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            <div style={{ background: "rgba(52,211,153,0.05)", border: "1px solid rgba(52,211,153,0.15)", borderRadius: 12, padding: "20px" }}>
              <div className="stat-label">Projected Monthly</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 300, color: "#e8f5ee", lineHeight: 1 }}>
                {fmt(projMonthly)}
              </div>
              <div style={{ marginTop: 6, fontSize: "0.8rem", fontWeight: 500, color: diffMonthly >= 0 ? "#34d399" : "#f87171" }}>
                {fmtDiff(diffMonthly)} / mo
              </div>
            </div>
            <div style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: 12, padding: "20px" }}>
              <div className="stat-label" style={{ color: "rgba(212,175,55,0.6)" }}>Projected Yearly</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 300, color: "#d4af37", lineHeight: 1 }}>
                {fmt(projYearly)}
              </div>
              <div style={{ marginTop: 6, fontSize: "0.8rem", fontWeight: 500, color: diffYearly >= 0 ? "#34d399" : "#f87171" }}>
                {fmtDiff(diffYearly)} / yr
              </div>
            </div>
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: "0.72rem", color: "rgba(232,245,238,0.35)" }}>
              <span>Revenue Growth Visualization</span>
              <span>{pctGrowth}% increase</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 4, height: 8, overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: 4, background: "linear-gradient(90deg, #10b981, #34d399, #6ee7b7)", width: `${Math.min(100, weeklyClients > 0 ? (weeklyClients / projectedClients) * 100 : 100)}%`, transition: "width 0.4s ease" }} />
            </div>
            <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 4, height: 8, marginTop: 4, overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: 4, background: "linear-gradient(90deg, #10b981, #34d399, #d4af37)", width: "100%" }} />
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
              {[["#34d399", "Current"], ["linear-gradient(90deg,#34d399,#d4af37)", "Projected"]].map(([bg, lbl]) => (
                <span key={lbl} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.7rem", color: "rgba(232,245,238,0.35)" }}>
                  <span style={{ width: 10, height: 4, background: bg, borderRadius: 2, display: "inline-block" }} />
                  {lbl}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p style={{ textAlign: "center", marginTop: 28, fontSize: "0.72rem", color: "rgba(232,245,238,0.2)", lineHeight: 1.6 }}>
          Monthly revenue calculated at 4.33 weeks/month · Yearly = Monthly × 12
        </p>
      </div>
    </div>
  );
}
