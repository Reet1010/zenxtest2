import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { PAYMENT } from "../data";
import { buildUpiLink, buildWhatsAppLink, assetUrl } from "../payments";

export default function PayModal({ order, onClose }) {
  // order = { label: "Bliss Gold Membership", amount: 20000 }  (amount 0 = ask user)
  const needsAmount = !order.amount || order.amount <= 0;
  const [amount, setAmount] = useState(needsAmount ? "" : String(order.amount));
  const [qrDataUrl, setQrDataUrl] = useState("");

  const numericAmount = Number(amount) || 0;
  const note = `${order.label} — zenX BlisS`;

  const usingOwnQr = !PAYMENT.upiId?.trim() && PAYMENT.qrImageName?.trim();
  const ownQrUrl = usingOwnQr ? assetUrl(PAYMENT.qrImageName) : "";
  const upiLink = useMemo(
    () => buildUpiLink(numericAmount, note),
    [numericAmount, note]
  );

  // Generate a UPI QR (only when we have a UPI id).
  useEffect(() => {
    let alive = true;
    if (usingOwnQr) {
      setQrDataUrl("");
      return;
    }
    QRCode.toDataURL(upiLink, { width: 240, margin: 1 })
      .then((url) => alive && setQrDataUrl(url))
      .catch(() => alive && setQrDataUrl(""));
    return () => {
      alive = false;
    };
  }, [upiLink, usingOwnQr]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const amountLabel = numericAmount > 0 ? `₹${numericAmount.toLocaleString("en-IN")}` : "—";
  const waMsg = `Hi zenX BlisS, I have paid ${amountLabel} for "${order.label}". Sharing the payment screenshot to confirm my booking.`;

  const copyUpi = () => {
    navigator.clipboard?.writeText(PAYMENT.upiId).catch(() => {});
  };

  return (
    <div className="pay-overlay" onClick={onClose}>
      <div className="pay-modal" onClick={(e) => e.stopPropagation()}>
        <button className="pay-close" onClick={onClose} aria-label="Close">
          &times;
        </button>

        <p className="pay-eyebrow">Pay Securely</p>
        <h3 className="pay-title">{order.label}</h3>

        {needsAmount && (
          <div className="pay-amount-field">
            <label>Enter amount (₹)</label>
            <input
              type="number"
              min="1"
              inputMode="numeric"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 3000"
              autoFocus
            />
          </div>
        )}

        {numericAmount > 0 && (
          <div className="pay-amount-big">{amountLabel}</div>
        )}

        {/* QR */}
        <div className="pay-qr">
          {usingOwnQr ? (
            ownQrUrl ? (
              <img src={ownQrUrl} alt="Scan to pay" />
            ) : (
              <p className="pay-warn">QR image not found in assets folder.</p>
            )
          ) : numericAmount > 0 && qrDataUrl ? (
            <img src={qrDataUrl} alt="Scan to pay with any UPI app" />
          ) : (
            <div className="pay-qr-placeholder">
              {needsAmount ? "Enter an amount to show the QR" : "Generating QR…"}
            </div>
          )}
        </div>

        {!usingOwnQr && PAYMENT.upiId && (
          <div className="pay-upi">
            <span>UPI: <b>{PAYMENT.upiId}</b></span>
            <button onClick={copyUpi}>Copy</button>
          </div>
        )}

        {/* Open in UPI app (best on mobile) */}
        {!usingOwnQr && numericAmount > 0 && (
          <a className="btn btn-gold pay-btn" href={upiLink}>
            Open in UPI App (GPay / PhonePe / Paytm)
          </a>
        )}

        <p className="pay-note">{PAYMENT.afterPayNote}</p>

        <a
          className="btn btn-outline pay-btn"
          href={buildWhatsAppLink(waMsg)}
          target="_blank"
          rel="noopener"
        >
          Send Screenshot on WhatsApp
        </a>
      </div>
    </div>
  );
}
