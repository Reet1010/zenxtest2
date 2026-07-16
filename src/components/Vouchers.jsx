import { VOUCHERS } from "../data";
import BuyButton from "./BuyButton";

export default function Vouchers() {
  return (
    <section className="vouchers" id="vouchers">
      <div className="wrap center">
        <p className="eyebrow reveal">Give the Gift of Calm</p>
        <h2 className="section-title reveal">Gift Vouchers</h2>
        <p className="section-sub reveal">
          A thoughtful present for someone you love. Redeemable on any therapy at zenX BlisS.
        </p>
        <div className="v-grid">
          {VOUCHERS.map((v, i) => (
            <div className="v-card reveal" key={i}>
              <div className="v-amt">{v.amount > 0 ? `₹${v.amount.toLocaleString("en-IN")}` : "Custom"}</div>
              <p className="v-bonus">{v.bonus}</p>
              <p className="v-valid">{v.validity}</p>
              <BuyButton
                label={v.amount > 0 ? `Gift Voucher ₹${v.amount}` : "Gift Voucher (Custom)"}
                amount={v.amount}
                payLink={v.payLink}
                text="Buy Voucher"
                variant="btn-outline"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
