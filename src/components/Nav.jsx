import { useEffect, useState } from "react";
import logoMark from "../assets/logo-mark.png";

const LINKS = [
  ["#promise", "About"],
  ["#services", "Services"],
  ["#membership", "Membership"],
  ["#vouchers", "Gift Cards"],
  ["#products", "Shop"],
  ["#gallery", "Gallery"],
  ["#contact", "Contact"],
];

export default function Nav({ onOpenDrawer }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={scrolled ? "scrolled" : ""}>
      <a className="brand" href="#top">
        <img src={logoMark} alt="zenX BlisS logo" />
        <span className="brand-text">
          <b>zen</b>X <i>BlisS</i>
        </span>
      </a>
      <ul className="nav-links">
        {LINKS.map(([href, label]) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
      <a href="#contact" className="btn btn-gold nav-cta">Book Now</a>
      <button className="hamburger" aria-label="Menu" onClick={onOpenDrawer}>
        <span></span><span></span><span></span>
      </button>
    </nav>
  );
}

export { LINKS };
