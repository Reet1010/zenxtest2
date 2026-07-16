import logoFull from "../assets/logo-full.png";
import { CONTACT, SOCIAL } from "../data";
import { FB, IG, WA } from "./SocialRail";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <img className="flogo" src={logoFull} alt="zenX BlisS" />
        <p className="ftagline">Relax • Rejuvenate • Renew</p>
        <div className="fcontact">
          {CONTACT.address}
          <br />
          {CONTACT.phones.map((p, i) => (
            <span key={i}>
              <a href={`tel:${p.replace(/[^+\d]/g, "")}`}>{p}</a>
              {i < CONTACT.phones.length - 1 ? "  ·  " : ""}
            </span>
          ))}
        </div>
        <div className="fsocial">
          <a href={SOCIAL.facebook} target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d={FB} /></svg></a>
          <a href={SOCIAL.instagram} target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d={IG} /></svg></a>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d={WA} /></svg></a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} zenX BlisS Spa &amp; Wellness Center. All rights reserved.</p>
      </div>
    </footer>
  );
}
