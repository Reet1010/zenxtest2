import { PRODUCTS } from "../data";
import BuyButton from "./BuyButton";

export default function Products() {
  return (
    <section id="products">
      <div className="wrap center">
        <p className="eyebrow reveal">Take Home the Calm</p>
        <h2 className="section-title reveal">Shop Wellness Products</h2>
        <p className="section-sub reveal">
          Hand-picked oils, scrubs and self-care essentials to extend the spa experience at home.
        </p>
        <div className="prod-grid">
          {PRODUCTS.map((p, i) => (
            <div className="prod-card reveal" key={i}>
              <div className="prod-img">
                <img src={p.image} alt={p.name} loading="lazy" />
              </div>
              <div className="prod-body">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="prod-foot">
                  <span className="prod-price">₹{p.price.toLocaleString("en-IN")}</span>
                  <BuyButton label={`Product — ${p.name}`} amount={p.price} payLink={p.payLink} text="Buy" className="btn-sm" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
