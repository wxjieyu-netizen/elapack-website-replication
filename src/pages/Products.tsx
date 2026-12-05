import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { products, categories } from "../data/products";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || "All";
  const [activeCategory, setActiveCategory] = useState(categoryParam);

  useEffect(() => {
    setActiveCategory(categoryParam);
  }, [categoryParam]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <p className="eyebrow reveal">Our Products</p>
          <h1 className="page-title reveal reveal-delay-1">
            Custom Packaging Products —
            <br />
            Boxes, Pouches, Bags & Sets
          </h1>
          <p className="page-subtitle reveal reveal-delay-2">
            Browse individual packaging components, retail display props and
            coordinated box-and-pouch programs. Send your product dimensions
            and quantities to discuss a suitable specification.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="filter-bar-wrapper">
        <div className="container">
          <div className="filter-bar reveal">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-chip ${activeCategory === cat ? "is-active" : ""}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="section products-section">
        <div className="container">
          <h2 className="visually-hidden">
            {activeCategory === "All" ? "All Custom Packaging Products" : activeCategory}
          </h2>
          <div className="catalog-grid">
            {filtered.map((product, i) => (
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
                  {product.image.endsWith("product-coming-soon.svg") && <span className="catalog-image-pending">Product photo pending</span>}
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

          <div className="products-cta reveal">
            <p>
              Don't see exactly what you need? Every product is fully
              customizable — from dimensions and materials to finishes and
              structural design.
            </p>
            <Link to="/contact/" className="btn-outline">
              Request Custom Quote
            </Link>
          </div>

          <div
            className="products-cta reveal"
            style={{ textAlign: "left" }}
          >
            <h3 className="value-title">Sampling at a glance</h3>
            <ul
              style={{
                maxWidth: 560,
                margin: "0 auto 1.5rem",
                lineHeight: 1.7,
              }}
            >
              <li>
                <strong>Custom sample:</strong> USD 30 + USD 25 shipping,
                ready in 3–5 days. The sample fee is deductible against your
                confirmed first order.
              </li>
              <li>
                <strong>Stock sample:</strong> free — you pay USD 25
                shipping only, delivered in 4–7 days.
              </li>
              <li>
                <strong>Written quotation within 1 working day</strong> of
                your enquiry.
              </li>
            </ul>
            <p style={{ marginBottom: 0 }}>
              <Link
                to="/news/custom-packaging-samples-guide/"
                className="text-link"
              >
                How sampling works →
              </Link>
            </p>
          </div>
        </div>
      </section>
      {/* Product Line Landings */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="values-grid">
            <Link to="/pouches-bags/" className="value-card reveal">
              <h3 className="value-title">Custom Fabric Pouches &amp; Bags</h3>
              <p className="value-desc">
                Velvet, suede, cotton, muslin, satin, linen — your size, closure
                and branding. MOQ from 200 pieces.
              </p>
            </Link>
            <Link to="/boxes/" className="value-card reveal reveal-delay-2">
              <h3 className="value-title">Custom Boxes</h3>
              <p className="value-desc">
                Rigid, folding and magnetic closure boxes with inserts and
                Pantone-matched finishes. MOQ from 200 pieces.
              </p>
            </Link>
            <Link to="/sets/" className="value-card reveal reveal-delay-3">
              <h3 className="value-title">Box + Pouch Packaging Sets</h3>
              <p className="value-desc">
                Plan the box, pouch and any insert together. Each component starts at 200 pieces.
              </p>
            </Link>
            <Link to="/products/?category=Retail%20Display%20Props" className="value-card reveal reveal-delay-4">
              <h3 className="value-title">Retail Display Props</h3>
              <p className="value-desc">Browse jewelry stands and trays for a retail display brief, separate from box-and-pouch packaging sets.</p>
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
