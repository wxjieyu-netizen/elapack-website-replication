import { useEffect } from "react";
import { Link } from "react-router-dom";
import { getLandingBySlug } from "../data/landings";
import { getProductBySlug, products } from "../data/products";

const relatedProductSlugs: Record<string, string[]> = {
  sets: ["custom-ring-boxes", "custom-velvet-pouches", "custom-perfume-boxes", "custom-satin-pouches", "custom-rigid-drawer-box"],
};

// Category landings show their full product range as catalog cards, fed
// directly from the product catalog so the grid can never go stale.
const catalogCategoryBySlug: Record<string, string> = {
  boxes: "Boxes",
  "pouches-bags": "Pouches & Bags",
};

/**
 * Product-line landing page (pouches-bags / boxes / sets), rendered from the
 * finalized copy in src/data/landings.ts. Reuses the shared page/section CSS
 * so it stays visually consistent with the rest of the site.
 */
export default function Landing({ slug }: { slug: string }) {
  const landing = getLandingBySlug(slug);

  useEffect(() => {
    if (landing) document.title = `${landing.titleTag ?? `${landing.eyebrow} | ELAPACK`}`;
  }, [landing]);

  if (!landing) return null;

  const quoteUrl =
    slug === "boxes" ? "/contact/?product=magnetic-closure-gift-box"
    : slug === "sets" ? "/contact/?product=custom-packaging-sets"
    : "/contact/";
  const whatsappUrl = `https://wa.me/8618626352096?text=${encodeURIComponent(
    `Hi ELAPACK, I'd like a quote for custom ${landing.eyebrow.toLowerCase()}.`,
  )}`;

  const catalogCategory = catalogCategoryBySlug[slug];
  const catalogProducts = catalogCategory
    ? products.filter((p) => p.category === catalogCategory)
    : slug === "sets"
      ? relatedProductSlugs.sets.map(getProductBySlug).filter((p) => p !== undefined)
      : [];

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow reveal">{landing.eyebrow}</p>
          <h1 className="page-title reveal reveal-delay-1">{landing.h1}</h1>
          <p className="page-subtitle reveal reveal-delay-2">{landing.subhead}</p>
          <div className="landing-hero-actions reveal reveal-delay-3">
            <Link to={quoteUrl} className="pd-btn pd-btn-glass">Get a Quote</Link>
            <a href={whatsappUrl} className="pd-btn pd-btn-sage" target="_blank" rel="noopener noreferrer">
              WhatsApp Us
            </a>
          </div>
          <p className="landing-hero-note reveal reveal-delay-3">
            From 200 pcs · Written quote within 1 business day
          </p>
        </div>
      </section>

      {landing.keyFacts && (
        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="container">
            <div className="markets-box reveal">
              <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                Key facts (November 2026)
              </h2>
              <ul className="spec-list">
                {landing.keyFacts.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {catalogProducts.length > 0 && (
        <section className="section products-section">
          <div className="container">
            <div className="section-header-center reveal">
              <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                {slug === "sets" ? "Explore components for your set" : "Explore specific products"}
              </h2>
              {slug === "sets" && <p className="markets-note">These are component examples, not fixed pre-packed sets. Request a quote with the box and pouch specifications and quantities for each component.</p>}
            </div>
            <div className="catalog-grid">
              {catalogProducts.map((product, i) => (
                <Link
                  to={`/products/${product.slug}/`}
                  key={product.slug}
                  className={`catalog-card reveal reveal-delay-${(i % 4) + 1}`}
                >
                  <div className="catalog-card-image">
                    <img
                      src={product.image}
                      alt={product.image.endsWith("product-coming-soon.svg") ? `${product.name} - Product photo pending` : product.name}
                      loading="lazy"
                      width={1254}
                      height={1254}
                    />
                    <span className="catalog-category">{product.category}</span>
                    {product.image.endsWith("product-coming-soon.svg") && (
                      <span className="catalog-image-pending">Product photo pending</span>
                    )}
                  </div>
                  <div className="catalog-card-body">
                    <h3 className="catalog-name">{product.name}</h3>
                    <p className="catalog-desc">{product.shortDesc}</p>
                    <div className="catalog-meta">
                      <div className="meta-item">
                        <span className="meta-label">Materials</span>
                        <span className="meta-value">{product.materials}</span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-label">MOQ</span>
                        <span className="meta-value">{product.moq}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section-header-center reveal">
            <p className="about-text" style={{ maxWidth: "820px", margin: "0 auto" }}>
              {landing.intro}
            </p>
            {landing.lead && (
              <p className="about-text" style={{ maxWidth: "820px", margin: "1rem auto 0" }}>
                {landing.lead}
              </p>
            )}
            {slug === "sets" && <p className="about-text landing-related-links" style={{ maxWidth: "820px", margin: "1rem auto 0" }}>
              Compare <Link to="/boxes/">box options</Link> and <Link to="/pouches-bags/">pouch options</Link>, or browse <Link to="/products/?category=Retail%20Display%20Props">retail display props</Link> for a separate display project. For beauty programs, the combinations above start from <Link to="/custom-cosmetic-packaging/">beauty packaging sets</Link>.
            </p>}
            {slug === "boxes" && <p className="about-text landing-related-links" style={{ maxWidth: "820px", margin: "1rem auto 0" }}>
              Sourcing for jewelry? Compare <Link to="/custom-jewelry-boxes/">jewelry box structures and inserts</Link> or see the <Link to="/custom-jewelry-packaging/">full box-and-pouch program</Link>. For jar and vessel programs, see <Link to="/custom-candle-boxes/">custom candle boxes</Link>. Where freight weight drives the brief, compare <Link to="/lightweight-luxury-packaging/">lightweight luxury packaging</Link> structures that ship flat or nested.
            </p>}
            {slug === "pouches-bags" && <p className="about-text landing-related-links" style={{ maxWidth: "820px", margin: "1rem auto 0" }}>
              Choose the fabric by what the pouch carries and protects, and coordinate it with a box in one order — see <Link to="/sets/">complete packaging sets</Link>. For cord closure and usable opening, review <Link to="/custom-drawstring-bags/">custom drawstring bags</Link>. For fabrics, logo methods and sizing in one place, see <Link to="/news/how-to-choose-custom-drawstring-bags/">how to choose custom drawstring bags</Link>. For frames and lenses, see <Link to="/eyewear-packaging/">branded eyewear cases and pouches</Link>; makeup and beauty formats sit under <Link to="/custom-cosmetic-pouches/">custom cosmetic pouches</Link>; hair brands can start from <Link to="/custom-wig-packaging/">packaging for wig and hair brands</Link>. Material-specific quotations: <Link to="/contact/?product=custom-velvet-pouches">velvet</Link> · <Link to="/contact/?product=custom-satin-pouches">satin</Link> · <Link to="/contact/?product=custom-cotton-pouches">cotton</Link> · <Link to="/contact/?product=custom-microfiber-pouches">microfiber</Link>.
            </p>}
          </div>
          {landing.hero && (
            <figure className="landing-hero reveal" style={{ marginTop: "2.5rem" }}>
              <img src={landing.hero.src} alt={landing.hero.alt} width={1600} height={1000} />
            </figure>
          )}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header-center reveal">
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              {landing.why.heading}
            </h2>
          </div>
          <div className="values-grid">
            {landing.why.items.map((item, i) => (
              <div key={item.title} className={`value-card reveal reveal-delay-${(i % 4) + 1}`}>
                <h3 className="value-title">{item.title}</h3>
                <p className="value-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {landing.tables.map((table) => (
        <section key={table.heading} className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="markets-box reveal">
              <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                {table.heading}
              </h2>
              <div style={{ overflowX: "auto" }}>
                <table className="spec-table">
                  <thead>
                    <tr>
                      {table.columns.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, ci) => (
                          <td key={ci}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {table.note && (
                <p className="markets-note" style={{ marginTop: "1rem" }}>{table.note}</p>
              )}
            </div>
          </div>
        </section>
      ))}

      {landing.lists.map((list) => (
        <section key={list.heading} className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="markets-box reveal">
              <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                {list.heading}
              </h2>
              <ul className="spec-list">
                {list.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {landing.gallery && landing.gallery.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="landing-gallery">
              {landing.gallery.map((img) => (
                <figure key={img.src} className="landing-gallery-item reveal">
                  <img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1000} />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header-center reveal">
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              How it works
            </h2>
          </div>
          <div className="values-grid">
            {landing.howItWorks.map((step, i) => (
              <div key={step.title} className={`value-card reveal reveal-delay-${(i % 4) + 1}`}>
                <h3 className="value-title">{`${String(i + 1).padStart(2, "0")} · ${step.title}`}</h3>
                <p className="value-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="markets-box reveal">
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              MOQ & lead time
            </h2>
            <div className="spec-list">
              {landing.moq.map((row) => (
                <p key={row.label} className="markets-note" style={{ marginBottom: "0.5rem" }}>
                  <strong>{row.label}:</strong> {row.value}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header-center reveal">
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              Who it's for
            </h2>
          </div>
          <div className="values-grid">
            {landing.audience.map((a, i) => (
              <div key={a.title} className={`value-card reveal reveal-delay-${(i % 4) + 1}`}>
                <h3 className="value-title">{a.title}</h3>
                <p className="value-desc">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {landing.faq && landing.faq.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="markets-box reveal" style={{ textAlign: "left" }}>
              <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                Frequently asked questions
              </h2>
              {landing.faq.map((row) => (
                <p key={row.q} className="markets-note" style={{ marginBottom: "0.75rem" }}>
                  <strong>{row.q}</strong> {row.a}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="markets-box reveal" style={{ textAlign: "center" }}>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              {landing.ctaTitle}
            </h2>
            {slug === "pouches-bags" && (
              <p className="markets-note" style={{ marginTop: "0.75rem" }}>
                Send your size, fabric, closure and quantity to{" "}
                <Link to="/contact/">request a custom bag quotation</Link>
                {" "}— or start from the fabric:{" "}
                <Link to="/contact/?product=custom-velvet-pouches">velvet</Link> ·{" "}
                <Link to="/contact/?product=custom-satin-pouches">satin</Link> ·{" "}
                <Link to="/contact/?product=custom-cotton-pouches">cotton</Link> ·{" "}
                <Link to="/contact/?product=custom-microfiber-pouches">microfiber</Link>.
              </p>
            )}
            <p className="markets-note">
              Message Tina on WhatsApp or phone:{" "}
              <a href="https://wa.me/8618626352096">+86 186 2635 2096</a>
              {" "}· Email: <a href="mailto:tina@elapack.com">tina@elapack.com</a>
              {" "}· <Link to={quoteUrl}>Send project details</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
