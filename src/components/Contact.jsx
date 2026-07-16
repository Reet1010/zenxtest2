import { useState } from "react";
import { CONTACT } from "../data";
import { buildWhatsAppLink } from "../payments";

const SERVICES = [
  "Body Massage (Oil)", "Dry Massage", "Head / Foot Massage",
  "Body Scrub & Mask", "Facial", "Combination Package",
  "Membership", "Gift Voucher", "Product", "Other",
];

export default function Contact() {
  const [f, setF] = useState({ name: "", phone: "", service: SERVICES[0], date: "", msg: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const send = () => {
    if (!f.name.trim() || !f.phone.trim()) {
      alert("Please enter your name and phone number.");
      return;
    }
    const text =
      `*New Enquiry — zenX BlisS*\n\n` +
      `Name: ${f.name}\n` +
      `Phone: ${f.phone}\n` +
      `Service: ${f.service}\n` +
      `Preferred: ${f.date || "-"}\n` +
      `Message: ${f.msg || "-"}`;
    window.open(buildWhatsAppLink(text), "_blank");
  };

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapsQuery)}&output=embed`;

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="center">
          <p className="eyebrow reveal">Visit Us</p>
          <h2 className="section-title reveal">Book Your Moment of Bliss</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <h3>{CONTACT.name}</h3>
            <div className="info-row">
              <div className="ic">📍</div>
              <div><b>Address</b><span>{CONTACT.address}</span></div>
            </div>
            <div className="info-row">
              <div className="ic">📞</div>
              <div><b>Call / WhatsApp</b><span>{CONTACT.phones.join(" · ")}</span></div>
            </div>
            <div className="info-row">
              <div className="ic">🕐</div>
              <div><b>Open Daily</b><span>{CONTACT.hours}</span></div>
            </div>
            <div className="map-box">
              <iframe src={mapSrc} width="100%" height="220" style={{ border: 0, display: "block" }} loading="lazy" title="Map" />
            </div>
          </div>

          <div className="form-card reveal">
            <h3>Send an Enquiry</h3>
            <p className="fc-sub">Fill this and tap Send — it opens WhatsApp with your details ready to send to us.</p>
            <div className="field"><label>Your Name</label>
              <input type="text" value={f.name} onChange={set("name")} placeholder="e.g. Priya Sharma" /></div>
            <div className="field"><label>Phone Number</label>
              <input type="tel" value={f.phone} onChange={set("phone")} placeholder="e.g. 98765 43210" /></div>
            <div className="field"><label>Service Interested In</label>
              <select value={f.service} onChange={set("service")}>
                {SERVICES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="field"><label>Preferred Date / Time</label>
              <input type="text" value={f.date} onChange={set("date")} placeholder="e.g. Sat 5 PM" /></div>
            <div className="field"><label>Message (optional)</label>
              <textarea value={f.msg} onChange={set("msg")} placeholder="Anything you'd like us to know" /></div>
            <button className="btn btn-gold" onClick={send}>Send via WhatsApp</button>
            <p className="form-note">No data is stored on any server — your enquiry goes straight to our WhatsApp.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
