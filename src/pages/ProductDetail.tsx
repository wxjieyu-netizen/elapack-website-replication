import { productContentUpdates } from "../data/productContentUpdates";
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductBySlug, products, productGuides, type Product } from "../data/products";
import { getArticleBySlug } from "../data/articles";
import { categoryCopy, neutralCopy, faqsFor, type CategoryCopy } from "../data/categoryCopy";
import { CASES } from "./CaseStudies";

const trustBadges = [
  {
    key: "pantone",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </svg>
    ),
    label: "Custom Pantone Matching",
  },
  {
    key: "options",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" />
        <line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" />
        <line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" />
        <line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" />
        <line x1="17" y1="16" x2="23" y2="16" />
      </svg>
    ),
    label: "Custom Options",
  },
  {
    key: "samples",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
      </svg>
    ),
    label: "Design & Samples",
  },
];

/** Case studies shown on product pages: product slug -> case slugs. */
const productCaseStudies: Record<string, string[]> = {
  "custom-velvet-pouches": ["velvet-gwp-pouches-beauty-brand", "jewelry-drawer-box-pouch-set"],
  "custom-ring-boxes": ["jewelry-drawer-box-pouch-set", "sustainable-magnetic-jewelry-gift-box"],
  "custom-rigid-drawer-box": ["jewelry-drawer-box-pouch-set"],
  "magnetic-closure-gift-box": ["sustainable-magnetic-jewelry-gift-box"],
};

const processSteps = [
  { step: "01", title: "Establish Contact" },
  { step: "02", title: "Communicate OEM & ODM Requirements" },
  { step: "03", title: "Quotation" },
  { step: "04", title: "Customized Samples" },
  { step: "05", title: "Printing & Surface Treatment" },
  { step: "06", title: "Confirm Order" },
  { step: "07", title: "Make Payment" },
  { step: "08", title: "Mass Production" },
  { step: "09", title: "Quality Inspection & Shipment" },
];


export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const originalProduct = slug ? getProductBySlug(slug) : undefined;
  const review = slug ? productContentUpdates[slug] : undefined;
  const isHairExtension = slug === "custom-hair-extension-boxes";
  const isSampleCard = slug === "custom-perfume-sample-card-boxes";
  const needsSpecReview = [
    "black-leather-jewelry-box",
    "custom-white-jewelry-box",
    "custom-ring-boxes",
    "custom-perfume-sample-card-boxes",
    "custom-muslin-drawstring-pouch",
    "custom-pvc-bags",
  ].includes(slug ?? "");
  const product: Product | undefined = originalProduct && review ? { ...originalProduct, shortDesc: review.intro, description: review.body.map((b: string[]) => b[1]).join("\n\n"), materials: review.materials ?? "Confirm in quotation and approved sample", leadTime: review.leadTime ?? "15–20 days after sample approval and payment receipt", features: review.checks.map((b: string[]) => ({title:b[0],desc:b[1]})), specs: review.policies.map((b: string[]) => ({label:b[0],value:b[1]})), customizationOptions: [review.options] } : originalProduct;
  useEffect(() => { if (review) { document.title = review.title; document.querySelector('meta[name="description"]')?.setAttribute('content', review.meta); } }, [review]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeImg, setActiveImg] = useState(0);
  const galleryImgs = product?.gallery?.length ? product.gallery : product ? [product.image] : [];

  if (!product) {
    return (
      <section
        className="section"
        style={{
          textAlign: "center",
          paddingTop: "calc(var(--header-height) + 6rem)",
        }}
      >
        <div className="container">
          <h1 className="section-title">Product not found</h1>
          <p className="text-soft" style={{ margin: "1rem 0 2rem" }}>
            The product you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/products/" className="pd-btn pd-btn-glass">
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  const quoteUrl = `/contact/?product=${encodeURIComponent(product.slug)}`;
  const related = review ? products.filter((p) => review.links.some((l: string[])=>l[0] === `/products/${p.slug}/`)) : products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const originalCopy = categoryCopy[product.category] ?? neutralCopy;
  const copy: CategoryCopy = review ? {...originalCopy, importanceTitle: "Review Before Production", importanceIntro: "Confirm the proposed specification against a sample before approving production.", benefits: review.checks.slice(0,3).map((b: string[])=>({title:b[0],desc:b[1]})), customizeTitle:"Prepare Your Customization Brief", customizeParas:[review.options], customizeCta:"Request a Packaging Quote"} : needsSpecReview ? {...originalCopy, noun: isSampleCard ? "sample card" : originalCopy.noun, customizeTitle: "Prepare Your Product Brief", customizeParas: ["Share the item dimensions, quantity, preferred structure or opening, and artwork. Confirm materials, finish and fit in the quotation and approved sample."], customizeCta: "Request a Packaging Quote"} : originalCopy;
  const faqs: {q:string;a:string}[] = review ? review.faqs.map((b: string[])=>({q:b[0],a:b[1]})) : (product.faqs ?? faqsFor(product));
  const guides: NonNullable<ReturnType<typeof getArticleBySlug>>[] = (review ? review.guide_cards.map((g: any)=>g.url.split("/").filter(Boolean).pop()) : (productGuides[product.slug] ?? []))
    .map((s: string) => getArticleBySlug(s))
    .filter((a: ReturnType<typeof getArticleBySlug>): a is NonNullable<typeof a> => a !== undefined);
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to="/products/">Products</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Hero with Gallery */}
      <section className="product-detail-hero">
        <div className="container">
          <div className="product-detail-grid">
            <div className="product-detail-gallery reveal">
              <div
                className="product-gallery-main"
                style={product.galleryRatio ? { aspectRatio: product.galleryRatio } : undefined}
              >
                <img src={galleryImgs[activeImg] ?? product.image} alt={review?.gallery_review?.[activeImg]?.alt_proposal ?? product.galleryAlts?.[activeImg] ?? product.name} width={1254} height={1254} />
                <span className="product-detail-category">
                  {isSampleCard ? "Sampling Cards" : product.category}
                </span>
              </div>
              {review?.gallery_caption_proposal && <p>{review.gallery_caption_proposal}</p>}
              <div className="product-gallery-thumbs">
                {galleryImgs
                  .map((img, i) => (
                    <div
                      key={i}
                      className={`product-gallery-thumb ${i === activeImg ? "is-active" : ""}`}
                      onClick={() => setActiveImg(i)}
                      role="button"
                      aria-label={`View photo ${i + 1}`}
                    >
                      <img src={img} alt={review?.gallery_review?.[i]?.alt_proposal ?? product.galleryAlts?.[i] ?? `${product.name} packaging reference ${i + 1}`} loading="lazy" width={1254} height={1254} />
                    </div>
                  ))}
              </div>
            </div>

            <div className="product-detail-info reveal reveal-delay-2">
              <h1 className="product-detail-title">{product.name}</h1>
              <p className="product-detail-desc">{review ? review.intro : (product.intro ?? product.description)}</p>

              <div className="product-detail-quote">
                <h3 className="product-quote-title">Get A Custom Quote:</h3>
                <div className="product-quote-actions">
                  <Link to={quoteUrl} className="pd-btn pd-btn-glass">
                    {review ? "Request a Packaging Quote" : "Request a Quote"}
                  </Link>
                  <a
                    href={`https://wa.me/8618626352096?text=${encodeURIComponent(`Hi ELAPACK, I'd like a quote for ${product.name}.`)}`}
                    className="pd-btn pd-btn-sage"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="product-trust-badges">
                {[
                  ...trustBadges,
                  {
                    key: "moq",
                    icon: (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                        <line x1="12" y1="22.08" x2="12" y2="12" />
                      </svg>
                    ),
                    label: /^\d/.test(product.moq) ? `Low MOQ From ${product.moq}` : `MOQ ${product.moq}`,
                  },
                ].map((badge) => (
                  <div key={badge.label} className="product-trust-badge">
                    <span className="product-trust-icon">{badge.icon}</span>
                    <span className="product-trust-label">{badge.label}</span>
                  </div>
                ))}
              </div>

              <div className="product-detail-meta">
                <div className="detail-meta-item">
                  <span className="detail-meta-label">Materials</span>
                  <span className="detail-meta-value">{product.materials}</span>
                </div>
                <div className="detail-meta-item">
                  <span className="detail-meta-label">Minimum Order</span>
                  <span className="detail-meta-value">{product.moq}</span>
                </div>
                <div className="detail-meta-item">
                  <span className="detail-meta-label">Lead Time</span>
                  <span className="detail-meta-value">{product.leadTime}</span>
                </div>
              </div>

              <div className="product-detail-industries">
                <span className="detail-meta-label">Industries</span>
                <div className="industry-tags">
                  {product.industries.map((ind) => (
                    <span key={ind} className="industry-tag">
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              {product.keyFacts && (
                <div className="product-key-facts">
                  <h2 className="product-key-facts-title">
                    Key facts (November 2026)
                  </h2>
                  <ul className="spec-list">
                    {product.keyFacts.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="section product-specs-section">
        <div className="container">
          <div className="product-specs-grid">
            <div className="product-specs-intro reveal">
              <p className="eyebrow">Technical Details</p>
              <h2 className="section-title" style={{ marginTop: "1rem" }}>
                {isHairExtension ? "Specification Brief" : review?.specs ? "Specifications" : review ? "Order Information" : product.category === "Retail Display Props" ? "Confirm Before Ordering" : "Specifications"}
              </h2>
              <p className="product-specs-text">
                {isHairExtension ? "Send these product and order details for review. Confirm materials, dimensions and fit in the quotation and approved sample." : review?.specs ? "Product specifications are listed first, followed by the confirmed ordering conditions. Confirm the final specification in the quotation and approved sample." : review ? "These are confirmed ordering conditions. Product-specific materials and dimensions are reviewed separately in the quotation and sample." : product.category === "Retail Display Props" ? "Display props are specified for each project, so there are no standard specifications to list. Use this checklist to confirm each item in the quotation and on the proposed sample before production." : "Use the fields below to specify your product. Confirm materials, dimensions, construction and artwork in the quotation, then review the agreed details on the sample before production."}
              </p>
              <Link to={quoteUrl} className="pd-btn pd-btn-glass">
                Discuss Your Project
              </Link>
            </div>
            <div className="product-specs-table reveal reveal-delay-2">
              {review?.specs ? (
                <>
                  <h3 className="product-specs-subhead">Product Specifications</h3>
                  {review.specs.map((spec: string[]) => (
                    <div key={spec[0]} className="spec-row">
                      <span className="spec-label">{spec[0]}</span>
                      <span className="spec-value">{spec[1]}</span>
                    </div>
                  ))}
                  <h3 className="product-specs-subhead" style={{ marginTop: "2rem" }}>
                    Order Information
                  </h3>
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="spec-row">
                      <span className="spec-label">{spec.label}</span>
                      <span className="spec-value">{spec.value}</span>
                    </div>
                  ))}
                </>
              ) : (
                product.specs.map((spec) => (
                  <div key={spec.label} className="spec-row">
                    <span className="spec-label">{spec.label}</span>
                    <span className="spec-value">{spec.value}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Product Description Section */}
      {(!needsSpecReview || product.descriptionImage) && <section className="section product-description-section">
        <div className="container">
          <div className="product-description-grid">
            <div className="reveal">
              <p className="eyebrow">Product Description</p>
              {isHairExtension && review ? review.body.map((block: string[]) => (
                <p key={block[0]} className="product-description-text" style={{ marginTop: "1rem" }}>{block[1]}</p>
              )) : <p className="product-description-text" style={{ marginTop: "1rem" }}>
                {product.description}
              </p>}
            </div>
            <div className="product-description-image reveal reveal-delay-2" style={product.descriptionImageRatio ? { aspectRatio: product.descriptionImageRatio } : undefined}>
              <img
                src={product.descriptionImage ?? "/product-collection.webp"}
                alt={product.descriptionImageAlt ?? `${product.name} showcase`}
                loading="lazy"
              width={1408}
              height={768}
              />
            </div>
          </div>
        </div>
      </section>}

      {/* Importance Section */}
      {!review && !needsSpecReview && (<section className="section product-importance-section">
        <div className="container">
          <div className="section-header-center reveal">
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              {copy.importanceTitle}
            </h2>
            <p className="product-description-text" style={{ maxWidth: "760px", margin: "1.5rem auto 0" }}>
              {copy.importanceIntro}
            </p>
          </div>
          <div className="product-benefits-grid">
            {copy.benefits.map((benefit, i) => (
              <div
                key={benefit.title}
                className={`product-benefit-card reveal ${i === 1 ? "reveal-delay-2" : i === 2 ? "reveal-delay-3" : ""}`}
              >
                <span className="product-benefit-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="product-benefit-title">{benefit.title}</h3>
                <p className="product-benefit-desc">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>)}

      {/* Customize Your Bags Section */}
      <section className="section product-customize-bags-section">
        <div className="container">
          <div className="product-customize-bags-grid" style={needsSpecReview && !product.customizeImage ? { gridTemplateColumns: "1fr" } : undefined}>
            {(!needsSpecReview || product.customizeImage) && <div className="product-customize-bags-image reveal" style={product.customizeImageRatio ? { aspectRatio: product.customizeImageRatio } : undefined}>
              <img
                src={product.customizeImage ?? "/custom-options.webp"}
                alt={product.customizeImageAlt ?? `Customize your ${copy.noun}`}
                loading="lazy"
              width={1408}
              height={768}
              />
            </div>}
            <div className="product-customize-bags-content reveal reveal-delay-2">
              <p className="eyebrow">Customization Options</p>
              <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                {copy.customizeTitle}
              </h2>
              {copy.customizeParas.map((para) => (
                <p key={para.slice(0, 24)} className="product-description-text">
                  {para}
                </p>
              ))}
              <Link to={quoteUrl} className="pd-btn pd-btn-glass" style={{ marginTop: "0.5rem" }}>
                {copy.customizeCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section product-features-section">
        <div className="container">
          <div className="section-header-center reveal">
            <p className="eyebrow">Key Features</p>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              {review ? "What to Include in Your Enquiry" : "Engineered for Excellence"}
            </h2>
          </div>
          <div className="product-features-grid">
            {product.features.map((feature, i) => (
              <div
                key={feature.title}
                className={`product-feature-card reveal reveal-delay-${(i % 4) + 1}`}
              >
                <span className="product-feature-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="product-feature-title">{feature.title}</h3>
                <p className="product-feature-desc">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {product.optionGroups && product.optionGroups.length > 0 && (
        <section className="section product-options-section">
          <div className="container">
            <div className="product-options-grid">
              {product.optionGroups.map((group, i) => (
                <div key={group.title} className="product-option-card reveal">
                  <div className="product-option-image">
                    <img
                      src={group.image}
                      alt={`${product.name} option reference ${i + 1}`}
                      loading="lazy"
                    />
                  </div>
                  <h3 className="product-option-title">{group.title}</h3>
                  <p className="product-option-use">{group.use}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.infoImage && (
        <section className="section product-info-image-section">
          <div className="container">
            <div
              className="reveal"
              style={{
                maxWidth: "1200px",
                margin: "0 auto",
                borderRadius: "1rem",
                overflow: "hidden",
                ...(product.infoImageRatio ? { aspectRatio: product.infoImageRatio } : {}),
              }}
            >
              <img
                src={product.infoImage}
                alt={`${product.name} additional details`}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                loading="lazy"
              />
            </div>
          </div>
        </section>
      )}

      {/* Customization Process */}
      <section className="section product-process-section">
        <div className="container">
          <div className="section-header-center reveal">
            <p className="eyebrow">How We Work</p>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              Customization Process
            </h2>
            <p className="section-subtitle">
              Our team reviews your requirements from initial contact through
              sampling, production, and quality inspection before shipment.
            </p>
          </div>
          <div className="product-process-grid">
            {processSteps.map((step, i) => (
              <div
                key={step.step}
                className={`product-process-step reveal reveal-delay-${(i % 4) + 1}`}
              >
                <span className="product-process-num">{step.step}</span>
                <h3 className="product-process-title">{step.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customization Options */}
      {!review && (<section className="section product-custom-section">
        <div className="container">
          <div className="section-header-center reveal">
            <p className="eyebrow">Make It Yours</p>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              Customization Options
            </h2>
            <p className="section-subtitle">
              The options below outline common ways to tailor this product.
              Confirm your required materials, dimensions, and finishes with us.
            </p>
          </div>
          <div className="custom-options-chips reveal reveal-delay-2">
            {product.customizationOptions.map((opt) => (
              <span key={opt} className="custom-chip">
                {opt}
              </span>
            ))}
          </div>
        </div>
      </section>)}

      {/* Case studies */}
      {(productCaseStudies[product.slug] ?? []).length > 0 && (
        <section className="section product-case-studies-section">
          <div className="container">
            <div className="section-header-center reveal">
              <p className="eyebrow">Case Studies</p>
              <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                Projects We Have Made
              </h2>
              <p className="section-subtitle">
                The brief, the specification we built, and how each order went.{" "}
                <Link to="/case-studies/" className="text-link">See all case studies</Link>
              </p>
            </div>
            <div
              className="reveal reveal-delay-1"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "1.5rem",
                maxWidth: "960px",
                margin: "0 auto",
              }}
            >
              {CASES.filter((c) => productCaseStudies[product.slug].includes(c.slug)).map((c) => (
                <Link
                  key={c.slug}
                  to={`/case-studies/${c.slug}/`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <div className="case-card">
                    <div className="case-card-image">
                      <img src={c.hero.src} alt={c.hero.alt} loading="lazy" width={c.hero.w} height={c.hero.h} />
                      <span className="case-category">{c.cardMeta}</span>
                    </div>
                    <div className="case-card-body">
                      <h3 className="case-solution">{c.h1}</h3>
                      <div className="case-divider" />
                      <ul className="case-points">
                        <li className="case-point">
                          <span className="case-point-dot" />
                          {c.cardLine}
                        </li>
                      </ul>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section product-faq-section">
        <div className="container">
          <div className="section-header-center reveal">
            <p className="eyebrow">Questions & Answers</p>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              Frequently Asked Questions
            </h2>
          </div>
          <div className="faq-list reveal reveal-delay-1">
            {faqs.map((faq, i) => (
              <div
                key={faq.q}
                className={`faq-item ${openFaq === i ? "is-open" : ""}`}
              >
                <button
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span>Q: {faq.q}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    {openFaq === i ? "−" : "+"}
                  </span>
                </button>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact bar */}
      <section className="product-contact-bar">
        <div className="container">
          <div className="product-contact-actions reveal">
            <Link to={quoteUrl} className="pd-btn pd-btn-glass">
              Request a Quote
            </Link>
            <a href="https://wa.me/8618626352096" className="pd-btn pd-btn-sage">
              WhatsApp
            </a>
            <a href="mailto:tina@elapack.com" className="product-contact-email">
              tina@elapack.com
            </a>
          </div>
        </div>
      </section>

      {review && <section className="section"><div className="container"><h2>Related Packaging</h2>{review.links.map((l: string[]) => <p key={l[0]}><Link to={l[0]}>{l[1]}</Link></p>)}</div></section>}
      {/* Related Products */}
      {related.length > 0 && (
        <section className="section product-related-section">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <p className="eyebrow">Explore More</p>
                <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                  Related Products
                </h2>
              </div>
              <Link to="/products/" className="text-link">
                View All
                <span className="text-link-arrow">→</span>
              </Link>
            </div>
            {slug === "custom-ring-boxes" && (
              <p className="product-description-text">
                Comparing ring boxes with other jewelry box formats? <Link to="/custom-jewelry-boxes/">Review custom jewelry boxes and inserts</Link> before finalizing the collection brief.
              </p>
            )}
            {slug === "custom-microfiber-cleaning-cloth-eyewear" && (
              <p className="product-description-text">
                Specifying this cloth as part of a matched eyewear set? See <Link to="/eyewear-packaging/">glasses boxes and pouches to match</Link> before finalizing the brief.
              </p>
            )}
            {slug === "custom-perfume-boxes" && (
              <p className="product-description-text">
                Need sample cards, bottle bags or carrier bags to match? See the full <Link to="/custom-perfume-packaging/">perfume packaging range</Link>, or compare <Link to="/custom-cosmetic-packaging/">cosmetic boxes and sets</Link> made by the same factory.
              </p>
            )}
            {slug === "custom-pvc-bags" && (
              <p className="product-description-text">
                Comparing clear bags with fabric formats? Browse <Link to="/custom-cosmetic-pouches/">clear and fabric cosmetic pouches</Link> to settle the format first.
              </p>
            )}
            {slug === "custom-satin-wig-bag" && (
              <p className="product-description-text">
                Planning this bag as part of a complete hair program? See <Link to="/custom-wig-packaging/">custom wig packaging</Link> for the matching boxes and sets.
              </p>
            )}
            {slug === "custom-tissue-paper" && (
              <p className="product-description-text">
                Ordering tissue as part of a complete set? See how components come together on our <Link to="/sets/">packaging sets</Link> page — and if your product needs to be held firmly in place, see <Link to="/products/custom-foam-inserts/">custom foam inserts</Link>.
              </p>
            )}
            {slug === "custom-hang-tags" && (
              <p className="product-description-text">
                Adding tags to a box or pouch program? See <Link to="/sets/">packaging sets</Link> for how tags, boxes and bags come together in a single run.
              </p>
            )}
            {slug === "custom-foam-inserts" && (
              <p className="product-description-text">
                Specifying the box this insert ships in? Browse our <Link to="/boxes/">custom packaging boxes</Link> — the insert is engineered together with the box from day one.
              </p>
            )}
            {slug === "custom-velvet-pouches" && (
              <p className="product-description-text">
                Choosing pouches for a jewelry line? Compare <Link to="/custom-jewelry-pouches/">jewelry pouches with logo</Link> across fabrics and closures.
              </p>
            )}
            {slug === "custom-cotton-pouches" && (
              <p className="product-description-text">
                Comparing cotton with the other drawstring fabrics? Our <Link to="/news/how-to-choose-custom-drawstring-bags/">guide to choosing custom drawstring bags</Link> compares fabrics, logo methods and starting sizes side by side.
              </p>
            )}
            {slug === "custom-satin-pouches" && (
              <p className="product-description-text">
                Choosing between satin and the other drawstring fabrics? See <Link to="/news/how-to-choose-custom-drawstring-bags/">how to choose custom drawstring bags</Link> for the fabric and logo-method comparison before you brief the sample.
              </p>
            )}
            {slug === "custom-muslin-drawstring-pouch" && (
              <p className="product-description-text">
                Sizing a muslin pouch for a specific product? Our <Link to="/news/how-to-choose-custom-drawstring-bags/">drawstring bag guide</Link> lists common starting sizes by product type, from jewelry pouches to handbag dust bags.
              </p>
            )}
            {slug === "custom-cotton-envelope-pouches" && (
              <p className="product-description-text">
                Need a cord closure instead of a flap? See <Link to="/news/how-to-choose-custom-drawstring-bags/">how to choose custom drawstring bags</Link> for the drawstring formats, fabrics and starting sizes.
              </p>
            )}
            <div className="related-grid">
              {related.map((item, i) => (
                <Link
                  to={`/products/${item.slug}/`}
                  key={item.slug}
                  className={`related-card reveal reveal-delay-${(i % 3) + 1}`}
                >
                  <div className="related-card-image">
                    <img src={item.image} alt={item.name} loading="lazy" width={1254} height={1254} />
                  </div>
                  <div className="related-card-body">
                    <span className="related-category">{item.category}</span>
                    <h3 className="related-name">{item.name}</h3>
                    <p className="related-desc">{item.shortDesc}</p>
                    <span className="related-link">
                      View Details <span className="product-link-arrow">→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {guides.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="markets-box reveal">
              <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                Sourcing guides
              </h2>
              <div className="spec-list">
                {guides.map((guide) => (
                  <p key={guide.slug} className="markets-note" style={{ marginBottom: "0.5rem" }}>
                    <Link to={`/news/${guide.slug}/`} className="text-link">
                      {guide.title}
                    </Link>
                    {" — "}
                    {review?.guide_cards.find((g: any)=>g.url.endsWith(`/news/${guide.slug}/`))?.summary ?? guide.excerpt}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box reveal">
            <h2 className="section-title-lg" style={{ color: "#fff" }}>
              Ready to customize
              <br />
              this for your brand?
            </h2>
            <p className="cta-text">
              Share your specifications and we'll respond with next steps
              within one business day (Mon–Fri, China time).
            </p>
            <Link to={quoteUrl} className="pd-btn pd-btn-glass">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
