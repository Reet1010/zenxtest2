import { PAYMENT, CONTACT } from "./data";

// Build a UPI deep link (upi://pay?...) that opens GPay/PhonePe/Paytm with
// the amount and payee pre-filled. amount=0 means "let the customer type it".
export function buildUpiLink(amount, note) {
  const params = new URLSearchParams({
    pa: PAYMENT.upiId,
    pn: PAYMENT.payeeName || "Spa",
    cu: "INR",
  });
  if (amount && amount > 0) params.set("am", String(amount));
  if (note) params.set("tn", note);
  return `upi://pay?${params.toString()}`;
}

// Pre-filled WhatsApp message link (fallback + "send screenshot" flow).
export function buildWhatsAppLink(message) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Decide how a given item should be paid:
//  - "link"   -> item.payLink present (gateway / Razorpay etc.)
//  - "upi"    -> PAYMENT.upiId set -> show modal with generated UPI QR + button
//  - "qr"     -> PAYMENT.qrImageName set -> show modal with your own QR image
//  - "whatsapp" -> nothing configured -> open WhatsApp enquiry
export function resolvePayMode(item) {
  if (item && item.payLink) return "link";
  if (PAYMENT.upiId && PAYMENT.upiId.trim()) return "upi";
  if (PAYMENT.qrImageName && PAYMENT.qrImageName.trim()) return "qr";
  return "whatsapp";
}

// Resolve a /src/assets image name to a usable URL at build time.
const assetUrls = import.meta.glob("./assets/*", { eager: true, query: "?url", import: "default" });
export function assetUrl(name) {
  if (!name) return "";
  const key = `./assets/${name}`;
  return assetUrls[key] || "";
}
