import { PROMISE } from "../data";

export default function Promise() {
  return (
    <section className="promise" id="promise">
      <div className="wrap center">
        <p className="eyebrow reveal">Our Promise</p>
        <h2 className="section-title reveal">True wellness is balance</h2>
        <p className="section-sub reveal" style={{ color: "#cfc8b6" }}>{PROMISE.subtitle}</p>
        <div className="promise-grid">
          {PROMISE.cards.map((c, i) => (
            <div className="promise-card reveal" key={i}>
              <div className="ic">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
