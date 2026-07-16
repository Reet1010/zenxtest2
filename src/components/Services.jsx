import { useState } from "react";
import { SERVICE_TABS, SERVICES_NOTE } from "../data";
import BuyButton from "./BuyButton";

export default function Services() {
  const [active, setActive] = useState(SERVICE_TABS[0].id);
  const panel = SERVICE_TABS.find((t) => t.id === active);

  return (
    <section id="services">
      <div className="wrap center">
        <p className="eyebrow reveal">Our Menu</p>
        <h2 className="section-title reveal">Therapies &amp; Treatments</h2>
        <p className="section-sub reveal">Tap a category to explore. All prices are inclusive of taxes.</p>

        <div className="tabs reveal">
          {SERVICE_TABS.map((t) => (
            <button
              key={t.id}
              className={`tab ${active === t.id ? "active" : ""}`}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="panel active">
          <div className="menu-grid">
            {panel.items.map((s, i) => (
              <div className="svc" key={i} style={s.featured ? { border: "1px solid var(--gold)" } : undefined}>
                <div className="svc-head">
                  <div>
                    <h3>{s.name}</h3>
                    <div className="dur">{s.dur}</div>
                  </div>
                  <div className="price">₹{s.price.toLocaleString("en-IN")}</div>
                </div>
                <p>{s.desc}</p>
                {s.points && (
                  <ul>
                    {s.points.map((p, j) => (
                      <li key={j}>{p}</li>
                    ))}
                  </ul>
                )}
                <div className="svc-actions">
                  <BuyButton label={`${s.name} (${s.dur})`} amount={s.price} payLink={s.payLink} text="Pay & Book" className="btn-sm" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="note-bar reveal"><b>Note:</b> {SERVICES_NOTE}</p>
      </div>
    </section>
  );
}
