import { MEMBERSHIPS } from "../data";
import BuyButton from "./BuyButton";

export default function Membership() {
  return (
    <section className="membership" id="membership">
      <div className="wrap center">
        <p className="eyebrow reveal">Become a Member</p>
        <h2 className="section-title reveal">Wellness Memberships</h2>
        <p className="section-sub reveal">
          Prepay once, save on every visit. Memberships add bonus wallet value you can use on any therapy.
        </p>
        <div className="mem-grid">
          {MEMBERSHIPS.map((m, i) => (
            <div className={`mem-card reveal ${m.featured ? "feature" : ""}`} key={i}>
              {m.tag && <span className="mem-tag">{m.tag}</span>}
              <h3>{m.name}</h3>
              <div className="mem-price">₹{m.price.toLocaleString("en-IN")}</div>
              <div className="mem-valid">{m.validity}</div>
              <span className="mem-save">{m.save}</span>
              <ul className="mem-list">
                {m.perks.map((p, j) => (
                  <li key={j}>{p}</li>
                ))}
              </ul>
              <BuyButton
                label={`${m.name} Membership`}
                amount={m.price}
                payLink={m.payLink}
                text="Buy Membership"
                variant={m.featured ? "btn-gold" : "btn-outline"}
                className={m.featured ? "" : "btn-outline-green"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
