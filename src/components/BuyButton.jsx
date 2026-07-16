import { usePay } from "../PayContext";
import { resolvePayMode, buildWhatsAppLink } from "../payments";

// item: { name/label, price, payLink? }
export default function BuyButton({ label, amount, payLink, text = "Pay Now", variant = "btn-gold", className = "" }) {
  const { openPay } = usePay();
  const mode = resolvePayMode({ payLink });

  if (mode === "link") {
    return (
      <a className={`btn ${variant} ${className}`} href={payLink} target="_blank" rel="noopener">
        {text}
      </a>
    );
  }

  if (mode === "whatsapp") {
    const msg = `Hi zenX BlisS, I'm interested in "${label}"${amount ? ` (₹${amount})` : ""}. Please share payment details.`;
    return (
      <a className={`btn ${variant} ${className}`} href={buildWhatsAppLink(msg)} target="_blank" rel="noopener">
        {text}
      </a>
    );
  }

  // upi or own-qr: open the pay modal
  return (
    <button className={`btn ${variant} ${className}`} onClick={() => openPay({ label, amount: amount || 0 })}>
      {text}
    </button>
  );
}
