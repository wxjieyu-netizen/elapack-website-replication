import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { products as catalog, getProductBySlug } from "../data/products";

// Featured on the homepage: real catalog SKUs in a curated order.
const featuredSlugs = [
  { slug: "magnetic-closure-gift-box", tag: "Signature" },
  { slug: "black-leather-jewelry-box", tag: "Icon" },
  { slug: "custom-perfume-boxes", tag: "Fragrance" },
  { slug: "custom-velvet-pouches", tag: "Bestseller" },
  { slug: "custom-cotton-pouches", tag: "Eco" },
  { slug: "kraft-paper-shopping-bag", tag: "Retail" },
  { slug: "custom-ring-boxes", tag: "Wedding" },
  { slug: "custom-eyelash-packaging-boxes", tag: "Beauty" },
];

// Homepage hero: one material per column, each linking to the matching page.
const heroMaterials = [
  {
    label: "Gold foil",
    category: "Boxes",
    to: "/products/custom-rigid-drawer-box/",
    src: "/images/hero/material-gold-foil-box.webp",
    alt: "Brown linen-textured drawer boxes with gold foil ELAPACK logo and a gold bangle",
  },
  {
    label: "Satin",
    category: "Dust bags",
    to: "/products/custom-dust-bags/",
    src: "/images/hero/material-satin-dust-bags.webp",
    alt: "Satin drawstring dust bags in plum, blush and mauve with printed ELAPACK logo",
  },
  {
    label: "Microfiber",
    category: "Pouches",
    to: "/products/custom-microfiber-pouches/",
    src: "/images/hero/material-microfiber-pouch.webp",
    alt: "Microfiber envelope pouches in camel, grey, navy, plum and green with debossed and foil logos",
  },
  {
    label: "Ribbon",
    category: "Gift boxes",
    to: "/products/magnetic-closure-gift-box/",
    src: "/images/hero/material-ribbon-gift-boxes.webp",
    alt: "Magnetic folding gift boxes in blush, ivory, rust and sage with satin ribbon bows",
  },
  {
    label: "Cotton",
    category: "Drawstring bags",
    to: "/custom-drawstring-bags/",
    src: "/images/hero/material-cotton-drawstring-bags.webp",
    alt: "Cotton drawstring bags in black, ivory and natural with printed ELAPACK logo",
  },
];

const products = featuredSlugs
  .map(({ slug, tag }) => {
    const p = getProductBySlug(slug);
    return p ? { name: p.name, slug: p.slug, desc: p.shortDesc, image: p.image, tag } : null;
  })
  .filter((p): p is NonNullable<typeof p> => p !== null);

// Each column answers one buyer worry with a number we commit to.
const stats = [
  { pain: "High minimums?", value: "200", unit: "pcs", label: "Start small, scale later.", note: "200 per item, 200 per component of a set — test a new line without warehousing thousands." },
  { pain: "Unsure how it will look?", value: "3–5", unit: "days", label: "Hold a real sample first.", note: "Custom sample in your materials and finish. USD 30 + USD 25 shipping." },
  { pain: "Colours never match?", value: "1", unit: "factory", label: "Every piece, one colour.", note: "Boxes, pouches, bags and cards made under one roof and Pantone-matched as a set." },
  { pain: "Launch deadline?", value: "15–20", unit: "days", label: "Production you can plan on.", note: "After sample approval + payment, 200–20,000 pcs. 30–35 days for 20,000–50,000 pcs." },
];

const popularSolutions = [
  {
    name: "Luxury Gift Boxes",
    href: "/boxes/",
    desc: "Custom rigid boxes, magnetic closures, drawer styles, and luxury gift-ready packaging for premium brands and wholesale buyers.",
    image: "/popular-gift-boxes.webp",
  },
  {
    name: "Shopping Bags & Pouches",
    href: "/pouches-bags/",
    desc: "Brand-supporting paper bags, hang tags, and cards that complete your packaging system and improve consistency.",
    image: "/popular-shopping-bags.webp",
  },
  {
    name: "Ribbons & Finishing Accessories",
    href: "/ribbons-accessories/",
    desc: "Explore ribbons and trims as finishing components for a box or pouch program.",
    image: "/popular-ribbons.webp",
  },
  {
    name: "Complete Packaging Sets",
    href: "/sets/",
    desc: "Plan the box, pouch and insert as separate components of one packaging brief.",
    image: "/popular-packaging-sets.webp",
  },
];

const brandLogos = [
  { name: "Jewelry", type: "text" as const },
  { name: "Beauty", type: "text" as const },
  { name: "Retail", type: "text" as const },
  { name: "Gifting", type: "text" as const },
  { name: "Fashion", type: "text" as const },
  { name: "Fragrance", type: "text" as const },
  { name: "Eyewear", type: "text" as const },
];

const whyCards = [
  {
    title: "Custom Manufacturing",
    desc: "Boxes, bags, pouches and ribbons made to your dimensions, materials and artwork by our own factory in Wuxi — no middlemen between your spec and production.",
    image: "/why-custom-supply.webp",
  },
  {
    title: "Structure & Sampling",
    desc: "We check structure, size and insert fit against your actual product, then prove it on a physical sample — custom samples in 3–5 days before any production commitment.",
    image: "/why-rd-support.webp",
  },
  {
    title: "Export & Delivery",
    desc: "Production in 15–20 days for 200–20,000 pieces, shipped from Shanghai or Shenzhen by sea or air; DDP quoted on request.",
    image: "/why-supply-chain.webp",
  },
  {
    title: "Clear Specs, Written Quotes",
    desc: "A written quotation within 1 business day, with dimensions, materials, inserts and logo method confirmed in writing — then verified again on your approved sample.",
    image: "/why-technical-service.webp",
  },
];

const caseStudies = [
  {
    client: "Retail Shopping Bag",
    category: "Retail Packaging",
    solution: "Kraft Bag Options",
    image: "/images/carousel/kraft-bag.webp",
    points: ["Confirm bag dimensions and handle style", "Share artwork and print requirements", "Request a quote for your order quantity"],
  },
  {
    client: "Jewelry Gift Box",
    category: "Jewelry Packaging",
    solution: "Gift Box Options",
    image:
      "/images/products/luxury-gift-box-ribbon/luxury-gift-box-ribbon-hero.webp",
    points: ["Choose a box style and insert layout", "Confirm product dimensions and materials", "Review sampling needs before production"],
  },
  {
    client: "Jewelry Presentation",
    category: "Jewelry Packaging",
    solution: "Display Box Options",
    image: "/images/carousel/black-leather-box.webp",
    points: ["Match the insert to the jewelry piece", "Confirm finish and branding placement", "Check stock-size or custom tooling needs"],
  },
  {
    client: "Beauty & Fragrance",
    category: "Beauty Packaging",
    solution: "Presentation Box Options",
    image: "/images/carousel/exec-d88bc44e-a36e-4f12-b991-f3f746e07e39.webp",
    points: ["Share bottle or product dimensions", "Select box structure and surface finish", "Confirm quantities and sample requirements"],
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const [introPaused, setIntroPaused] = useState(false);

  const toggleIntroVideo = () => {
    const video = introVideoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % caseStudies.length);
  const prevSlide = () =>
    setActiveSlide((prev) =>
      prev === 0 ? caseStudies.length - 1 : prev - 1
    );

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-head">
            <div className="hero-copy">
              <h1 className="hero-kicker">
                Custom Luxury Packaging for Jewelry, Beauty, Fragrance &amp; Gift Brands
              </h1>
              <p className="hero-display">
                Made to be <strong>kept.</strong>
              </p>
              <p className="hero-lede">
                One factory for your whole unboxing — boxes, pouches and gift bags,
                matched to your colours, finishes and logo.
              </p>
            </div>
            <div className="hero-aside">
              <span className="hero-aside-note">OEM &amp; ODM · From 200 pcs</span>
              <Link to="/contact/" className="hero-cta">
                Get a Quote
              </Link>
            </div>
          </div>

          <ul className="material-strips">
            {heroMaterials.map((m, i) => (
              <li key={m.label} className="material-strip">
                <Link to={m.to} className="material-strip-link">
                  <span className="material-strip-media">
                    <img
                      src={m.src}
                      alt={m.alt}
                      width={800}
                      height={1200}
                      loading={i < 3 ? "eager" : "lazy"}
                      fetchPriority={i === 0 ? "high" : undefined}
                      decoding="async"
                    />
                  </span>
                  <span className="material-strip-label">
                    <b>{m.label}</b>
                    {m.category}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== Stats ===== */}
      <section className="section stats-section">
        <div className="container">
          <div className="stats-head reveal">
            <div>
              <p className="eyebrow">Why brands switch to us</p>
              <h2 className="stats-title">
                Small runs. Real samples.
                <br />
                <strong>One factory for the whole set.</strong>
              </h2>
            </div>
            <p className="stats-aside">
              We reply within <strong>1 business day</strong>.
              <br />
              Stock samples free + USD 25 shipping.
            </p>
          </div>
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div
                key={stat.value}
                className={`stat-item reveal reveal-delay-${i + 1}`}
              >
                <span className="stat-pain">
                  {String(i + 1).padStart(2, "0")} — {stat.pain}
                </span>
                <span className="stat-value">
                  {stat.value}
                  <small>{stat.unit}</small>
                </span>
                <span className="stat-label">{stat.label}</span>
                <span className="stat-note">{stat.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Start by form, industry or scenario (P0-1) ===== */}
      <section className="section">
        <div className="container">
          <div className="section-header-center reveal">
            <p className="eyebrow">Start Here</p>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              Packaging for Any Product — Start by Form, Industry or Scenario
            </h2>
            <p className="section-subtitle">
              Unboxing experience, product value and protection come first.
              Choose a form, an industry or a scenario — every route leads to
              the same spec inquiry, box + pouch + card / cloth / ribbon sets,
              MOQ 200 per component.
            </p>
          </div>
          <div>
            <p>
              <strong>By form: </strong>
              <Link to="/boxes/" className="text-link">Boxes <span className="text-link-arrow">→</span></Link>
              {" · "}
              <Link to="/pouches-bags/" className="text-link">Pouches &amp; Bags <span className="text-link-arrow">→</span></Link>
              {" · "}
              <Link to="/custom-drawstring-bags/" className="text-link">Drawstring Bags <span className="text-link-arrow">→</span></Link>
              {" · "}
              <Link to="/sets/" className="text-link">Complete Sets <span className="text-link-arrow">→</span></Link>
            </p>
            <p>
              <strong>By industry — common set programs: </strong>
              <Link to="/custom-cosmetic-packaging/" className="text-link">Beauty <span className="text-link-arrow">→</span></Link>
              {" · "}
              <Link to="/custom-perfume-packaging/" className="text-link">Perfume &amp; Fragrance <span className="text-link-arrow">→</span></Link>
              {" · "}
              <Link to="/custom-drawstring-bags/" className="text-link">Storage Bags <span className="text-link-arrow">→</span></Link>
              {" · "}
              <Link to="/custom-gift-boxes/" className="text-link">Gift Boxes <span className="text-link-arrow">→</span></Link>
              {" · "}
              <Link to="/industries/" className="text-link">All Industries <span className="text-link-arrow">→</span></Link>
            </p>
            <p>
              <strong>By scenario: </strong>
              <Link to="/custom-gift-boxes/" className="text-link">Gifting <span className="text-link-arrow">→</span></Link>
              {" · "}
              <Link to="/subscription-box-packaging/" className="text-link">Subscription Boxes <span className="text-link-arrow">→</span></Link>
              {" · "}
              <Link to="/contact/" className="text-link">Send Your Spec <span className="text-link-arrow">→</span></Link>
            </p>
          </div>
        </div>
      </section>

      {/* ===== Intro ===== */}
      <section className="section intro-section">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-image-wrap reveal">
              <div className="intro-image-main">
                <video
                  ref={introVideoRef}
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/factory-video-poster.webp"
                  aria-label="ELAPACK premium packaging facility"
                  onPlay={() => setIntroPaused(false)}
                  onPause={() => setIntroPaused(true)}
                >
                  <source src="/videos/factory-tour.mp4" type="video/mp4" />
                </video>
                {/* Auto-playing motion needs a pause control (WCAG 2.2.2). */}
                <button
                  type="button"
                  className="intro-video-toggle"
                  onClick={toggleIntroVideo}
                  aria-pressed={introPaused}
                  aria-label={
                    introPaused
                      ? "Play the factory video"
                      : "Pause the factory video"
                  }
                >
                  <svg
                    className="intro-video-icon intro-video-icon-pause"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <rect x="7" y="5" width="3.6" height="14" fill="currentColor" />
                    <rect
                      x="13.4"
                      y="5"
                      width="3.6"
                      height="14"
                      fill="currentColor"
                    />
                  </svg>
                  <svg
                    className="intro-video-icon intro-video-icon-play"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M8 5 L19 12 L8 19 Z" fill="currentColor" />
                  </svg>
                </button>
              </div>
              <div className="intro-image-badge">
                <span className="intro-badge-num">200</span>
                <span className="intro-badge-label">Individual product MOQ (pieces)</span>
              </div>
            </div>
            <div className="intro-right reveal reveal-delay-2">
              <p className="eyebrow">About ELAPACK</p>
              <h2 className="section-title" style={{ marginTop: "1rem" }}>
                A builder of packaging aesthetics for the world's finest brands.
              </h2>
              <p className="intro-text">
                We are a trade-and-manufacturing integrated enterprise deeply
                rooted in the European and American markets. From exquisite
                gift boxes to luxury shopping bags, we provide one-stop
                packaging solutions for global high-end brands — covering
                creative design, custom materials, and lean production.
              </p>
              <p className="intro-text">
                Our product matrix spans premium gift boxes, luxury shopping
                bags, custom ribbons, textile fabric packaging, and complete
                brand collections — serving jewelry, eyewear, beauty,
                fragrance, gifting, and fashion brands with minimalist,
                sophisticated, and highly distinctive packaging.
              </p>
              <div className="intro-actions">
                <Link to="/about/" className="text-link">
                  Discover Our Story
                  <span className="text-link-arrow">→</span>
                </Link>
                <Link to="/video/" className="text-link">
                  See Process & Video
                  <span className="text-link-arrow">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Products ===== */}
      <section className="section products-preview">
        <div className="container">
          <div className="section-header reveal">
            <div>
              <p className="eyebrow">Our Craft</p>
              <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                Packaging That Defines Brands
              </h2>
            </div>
            <Link to="/products/" className="text-link">
              View All Products
              <span className="text-link-arrow">→</span>
            </Link>
          </div>
          <div className="products-grid">
            {products.map((product, i) => (
              <Link
                to={`/products/${product.slug}/`}
                key={product.name}
                className={`product-card reveal reveal-delay-${(i % 4) + 1}`}
              >
                <div className="product-card-image">
                  <img src={product.image} alt={product.name} loading="lazy" width={1254} height={1254} />
                  <span className="product-tag">{product.tag}</span>
                </div>
                <div className="product-card-body">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-desc">{product.desc}</p>
                  <span className="product-link">
                    Explore <span className="product-link-arrow">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Most Popular Packaging Solutions ===== */}
      <section className="section popular-section">
        <div className="container">
          <div className="section-header-center reveal">
            <p className="eyebrow">Most Requested</p>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              Our Most Popular Packaging Solutions
            </h2>
            <p className="section-subtitle">
              Explore the packaging categories most requested by brands
              looking for presentation, protection, and stronger brand
              recognition.
            </p>
          </div>
          <div className="popular-grid">
            {popularSolutions.map((item, i) => (
              <Link
                to={item.href}
                key={item.name}
                className={`popular-card reveal reveal-delay-${(i % 4) + 1}`}
              >
                <div className="popular-card-image">
                  <img src={item.image} alt={item.name} loading="lazy" width={1254} height={1254} />
                </div>
                <div className="popular-card-body">
                  <h3 className="popular-name">{item.name}</h3>
                  <p className="popular-desc">{item.desc}</p>
                  <span className="popular-link">
                    Learn More <span className="product-link-arrow">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="popular-cta reveal">
            <p className="popular-cta-text">
              Explore box, bag, pouch and packaging set options, then send us
              your dimensions, artwork and target quantity for a quote.
            </p>
            <div className="popular-cta-actions">
              <Link to="/contact/" className="btn-primary">
                Request a Quote
              </Link>
              <Link to="/products/" className="btn-outline">
                View Catalogue
              </Link>
              <Link to="/industries/" className="btn-outline">
                Browse by Industry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Why ELAPACK ===== */}
      <section className="section advantages-section">
        <div className="container">
          <div className="section-header-center reveal">
            <p className="eyebrow">Why ELAPACK</p>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              Your Brand Strategy Partner
            </h2>
            <p className="section-subtitle">
              Flexible sourcing, technical review, export coordination, and responsive support from concept to delivery.
            </p>
          </div>
          <div className="advantages-grid">
            {whyCards.map((card, i) => (
              <article
                key={card.title}
                className={`advantage-card reveal reveal-delay-${i + 1}`}
              >
                <div className="advantage-image">
                  <img src={card.image} alt={card.title} loading="lazy" width={1536} height={1024} />
                  <span className="advantage-arrow" aria-hidden="true">↗</span>
                </div>
                <div className="advantage-card-body">
                  <h3 className="advantage-title">{card.title}</h3>
                  <p className="advantage-desc">{card.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Custom Packaging Options ===== */}
      <section className="section custom-options-section">
        <div className="container">
          <div className="custom-options-banner reveal">
            <p className="eyebrow">Tailored to You</p>
            <h2 className="section-title" style={{ marginTop: "1rem" }}>
              Custom Packaging Options That Match Your Brand
            </h2>
            <p className="custom-options-intro">
              Choose the structure, insert, material, logo finish, color, and
              sustainability direction that fit your product and positioning.
              Whether you need a simple low-MOQ solution or a fully bespoke box,
              we help turn your idea into packaging that feels consistent with
              your brand.
            </p>
            <Link to="/solutions/" className="btn-primary">
              Explore Custom Options
            </Link>
          </div>
          <div className="custom-options-hero-image reveal reveal-delay-2">
            <img
              src="/custom-options.webp"
              alt="Custom packaging options showcase"
              loading="lazy"
            width={1408}
            height={768}
            />
          </div>
        </div>
      </section>

      {/* ===== Packaging Applications ===== */}
      <section className="section brands-logos-section">
        <div className="container">
          <div className="section-header-center reveal">
            <p className="eyebrow">Applications</p>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              Packaging for Different Products
            </h2>
          </div>
          <div className="brands-logos-row reveal reveal-delay-2">
            {brandLogos.map((brand) => (
              <span key={brand.name} className="brand-logo-item">
                {brand.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Packaging Options ===== */}
      <section className="section case-studies-section">
        <div className="container">
          <div className="section-header-center reveal">
            <p className="eyebrow">Packaging Options</p>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              Plan Your Packaging Brief
            </h2>
            <p className="section-subtitle">
              These examples show what to specify when requesting a quote.
              Share dimensions, materials, artwork and quantity so we can check
              the suitable structure, sample and tooling options.
            </p>
          </div>
          <div className="case-carousel reveal reveal-delay-2">
            <div
              className="case-carousel-track"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {caseStudies.map((study) => (
                <div key={study.client} className="case-carousel-slide">
                  <div className="case-card">
                    <div className="case-card-image">
                      <img src={study.image} alt={study.client} loading="lazy" width={1254} height={1254} />
                      <span className="case-category">{study.category}</span>
                    </div>
                    <div className="case-card-body">
                      <span className="case-client">Option: {study.client}</span>
                      <h3 className="case-solution">{study.solution}</h3>
                      <div className="case-divider" />
                      <ul className="case-points">
                        {study.points.map((point) => (
                          <li key={point} className="case-point">
                            <span className="case-point-dot" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="case-carousel-controls reveal">
            <button
              className="carousel-btn carousel-prev"
              onClick={prevSlide}
              aria-label="Previous packaging option"
            >
              <span>‹</span>
            </button>
            <div className="carousel-dots">
              {caseStudies.map((_, i) => (
                <button
                  key={i}
                  className={`carousel-dot ${i === activeSlide ? "is-active" : ""}`}
                  onClick={() => setActiveSlide(i)}
                  aria-label={`Go to packaging option ${i + 1}`}
                />
              ))}
            </div>
            <button
              className="carousel-btn carousel-next"
              onClick={nextSlide}
              aria-label="Next packaging option"
            >
              <span>›</span>
            </button>
          </div>
          <div className="section-header-center reveal" style={{ marginTop: "2rem" }}>
            <Link to="/case-studies/" className="text-link">
              See our case studies
              <span className="text-link-arrow">→</span>
            </Link>
          </div>
          <div className="home-case-proof-grid reveal">
            <Link
              to="/case-studies/velvet-gwp-pouches-beauty-brand/"
              className="home-case-proof-card"
              style={{ textDecoration: "none" }}
            >
              <span className="home-case-proof-meta">Velvet pouches · Beauty · UK/Europe</span>
              <h3 className="home-case-proof-title">Velvet Gift-with-Purchase Pouches for a UK Beauty Brand</h3>
              <p className="home-case-proof-outcome">
                First order of 1,400 pieces shipped on time — then a reorder of 5,000, and reorders still growing.
              </p>
            </Link>
            <Link
              to="/case-studies/jewelry-drawer-box-pouch-set/"
              className="home-case-proof-card"
              style={{ textDecoration: "none" }}
            >
              <span className="home-case-proof-meta">Box and pouch set · Fine jewelry · United States</span>
              <h3 className="home-case-proof-title">A Matched Box-and-Pouch Set for a US Fine Jewelry Brand</h3>
              <p className="home-case-proof-outcome">
                Box and pouch colour-matched to ΔE ≤ 2.0; repeat reorders since delivery.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Philosophy ===== */}
      <section className="section philosophy-section">
        <div className="container">
          <div className="philosophy-grid">
            <div className="philosophy-image reveal">
              <img
                src="/about-craft.webp"
                alt="Artisan crafting premium packaging"
                loading="lazy"
              width={1408}
              height={768}
              />
            </div>
            <div className="philosophy-content reveal reveal-delay-2">
              <p className="eyebrow">Our Philosophy</p>
              <h2 className="section-title" style={{ marginTop: "1rem" }}>
                Simplicity. Sophistication. Luxury.
              </h2>
              <p className="philosophy-text">
                We believe truly premium packaging does not rely on excess
                decoration. It communicates value through detail, touch,
                structure, and brand consistency.
              </p>
              <p className="philosophy-text">
                Our design language is restrained yet refined — pursuing the
                balance between clean lines, elegant proportions, delicate
                materials, and impeccable craftsmanship. Every element serves
                the brand it carries.
              </p>
              <div className="philosophy-values">
                <div className="value-item">
                  <span className="value-dot" />
                  <span>Minimalist Aesthetic</span>
                </div>
                <div className="value-item">
                  <span className="value-dot" />
                  <span>Tactile Quality</span>
                </div>
                <div className="value-item">
                  <span className="value-dot" />
                  <span>Brand Consistency</span>
                </div>
                <div className="value-item">
                  <span className="value-dot" />
                  <span>Sustainable Materials</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box reveal">
            <h2 className="section-title-lg" style={{ color: "#fff" }}>
              Let's craft something
              <br />
              extraordinary together.
            </h2>
            <p className="cta-text">
              Tell us about your brand. We'll bring the craft, materials, and
              vision to make it unforgettable.
            </p>
            <Link to="/contact/" className="btn-primary">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
