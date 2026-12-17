import { Icon } from "./bits";
import { BRANDS, HOW_IT_WORKS, ICON, JOHRI, PRODUCTS } from "./content";
import "./parked.css";

/** Home sections not shown today. They still use the previous home design (parked.css). */

export function BrandStores() {
  return (
    <section className="alt" id="brands">
      <div className="w">
        <div className="sh">
          <div>
            <h2>Brand stores</h2>
            <p>Shop from trusted brands, delivered the same day</p>
          </div>
          <div className="ctl">
            <span className="sd">
              <Icon d={ICON.truck} size={16} />
              Same-day delivery in Noida
            </span>
            <a className="lk" href="#">
              Explore all brands
            </a>
          </div>
        </div>
        <div className="brs">
          {BRANDS.map((b) => (
            <a key={b.name} className="br" href="#">
              <span className="bl" aria-hidden>
                {b.initials}
              </span>
              <span className="bt">
                <b>{b.name}</b>
                <small>Visit store →</small>
              </span>
            </a>
          ))}
        </div>
        <div className="prods">
          {PRODUCTS.map((p) => (
            <article key={p.name} className="pd">
              <div className="pimg has-img" style={{ backgroundImage: `url(${p.image})` }}>
                <span className="sdl">
                  <Icon d={ICON.truck} size={16} />
                  Same-day
                </span>
              </div>
              <span className="dc">{p.off}</span>
              <div className="pb">
                <small>{p.brand}</small>
                <h3>{p.name}</h3>
                <div className="pf">
                  <div className="pr">
                    <b>{p.price}</b>
                    <s>{p.mrp}</s>
                  </div>
                  <button type="button" className="btn sm">
                    <Icon d={ICON.cart} size={16} />
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="how">
          {HOW_IT_WORKS.map((h, i) => (
            <div key={h.title}>
              <i>{i + 1}</i>
              <span>
                <b>{h.title}</b>
                {h.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JohriBazaar() {
  return (
    <section id="johri">
      <div className="w">
        <div className="jb">
          <div className="jl">
            <span className="jtag">Premium bazaar</span>
            <h2>NSB Johri Bazaar</h2>
            <hr />
            <p>Noida&apos;s jewellers, together in one premium marketplace.</p>
            <a className="btn gold" href="#">
              Explore jewellers
            </a>
          </div>
          <div className="jr">
            {JOHRI.map((j) => (
              <a key={j.title} className="jt" href="#">
                <Icon d={ICON.gem} size={34} />
                <b>{j.title}</b>
                <span>{j.text}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
