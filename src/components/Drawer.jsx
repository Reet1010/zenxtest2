import { LINKS } from "./Nav";

export default function Drawer({ open, onClose }) {
  return (
    <>
      <div className={`overlay ${open ? "show" : ""}`} onClick={onClose}></div>
      <aside className={`drawer ${open ? "open" : ""}`}>
        <button className="drawer-close" aria-label="Close" onClick={onClose}>
          &times;
        </button>
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} onClick={onClose}>
            {label}
          </a>
        ))}
        <a href="#contact" className="btn btn-gold" onClick={onClose}>
          Book Now
        </a>
      </aside>
    </>
  );
}
