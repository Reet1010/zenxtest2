import { GALLERY } from "../data";

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="wrap center">
        <p className="eyebrow reveal">A Glimpse Inside</p>
        <h2 className="section-title reveal">Our Spa</h2>
        <p className="section-sub reveal">
          Calm interiors, warm lighting and a space designed for your complete relaxation.
        </p>
        <div className="gal-grid reveal">
          {GALLERY.map((g, i) => (
            <figure key={i}>
              <img src={g.src} alt={g.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
