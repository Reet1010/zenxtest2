import { useEffect, useState } from "react";
import logoFull from "../assets/logo-full.png";
import { HERO } from "../data";

export default function Hero() {
  const [bg, setBg] = useState(HERO.images.morning);
  useEffect(() => {
    const h = new Date().getHours();
    const key = h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
    setBg(HERO.images[key]);
  }, []);

  return (
    <header className="hero" id="top">
      <div className="hero-bg" style={{ backgroundImage: `url('${bg}')` }} />
      <div className="hero-inner">
        <img className="hero-logo" src={logoFull} alt="zenX BlisS Spa & Wellness Center" />
        <p className="tagline">{HERO.tagline}</p>
        <p className="lead">{HERO.lead}</p>
        <div className="hero-btns">
          <a href="#contact" className="btn btn-gold">Book an Appointment</a>
          <a href="#services" className="btn btn-outline">View Our Menu</a>
        </div>
      </div>
    </header>
  );
}
