import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getProductBySlug } from "../data/products";
import { track } from "../lib/track";

/**
 * Web3Forms access key. Public by design (static site, no backend): it can
 * only deliver mail to our own inbox, is domain-restricted in the Web3Forms
 * dashboard and can be rotated/revoked there at any time.
 */
const WEB3FORMS_KEY = "7532f731-6678-43dd-9553-7c18090e71d5";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const contactInfo = [
  {
    label: "Phone",
    value: "+86 186 2635 2096",
    href: "tel:+8618626352096",
    icon: "☎",
  },
  {
    label: "Email",
    value: "tina@elapack.com",
    href: "mailto:tina@elapack.com",
    icon: "✉",
  },
  {
    label: "WhatsApp",
    value: "+86 186 2635 2096",
    href: "https://wa.me/8618626352096",
    icon: "💬",
  },
  {
    label: "Payment",
    value: "T/T · PayPal",
    href: null,
    icon: "◠",
  },
  {
    label: "Factory",
    value: "Wuxi, Jiangsu, China",
    href: null,
    icon: "◈",
  },
];

const projectTypes = [
  "Luxury Gift Boxes",
  "Pouches & Bags",
  "Ribbons, Tags & Tissue",
  "Display Props & Sample Cards",
  "Complete Packaging Sets",
  "Other",
];

/**
 * Preselect the Project Type chip from the product the visitor came from
 * (?product= slug). Chip names align with the site's category names, so
 * every product category maps to a chip (31/31 products covered).
 * "Complete Packaging Sets" has no product category of its own — sets are
 * combinations — so it is never preselected, only chosen manually.
 */
function preselectProjectType(
  product: ReturnType<typeof getProductBySlug>,
): string {
  if (!product) return "";
  if (product.category === "Boxes") return "Luxury Gift Boxes";
  if (product.category === "Pouches & Bags") return "Pouches & Bags";
  if (product.category === "Packaging Paper") return "Ribbons, Tags & Tissue";
  if (
    product.category === "Retail Display Props" ||
    product.category === "Sampling Cards"
  ) {
    return "Display Props & Sample Cards";
  }
  return "";
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const selectedProduct = getProductBySlug(searchParams.get("product") ?? "");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [selectedType, setSelectedType] = useState(() =>
    preselectProjectType(selectedProduct),
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setFailed(false);
    try {
      const data = new FormData(e.currentTarget);
      data.append("access_key", WEB3FORMS_KEY);
      data.append("subject", "New inquiry from elapack.com");
      data.append("from_name", "ELAPACK Website");
      const res = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", body: data });
      const json = await res.json().catch(() => ({ success: false }));
      if (!res.ok || !json.success) throw new Error(json.message || "send failed");
      track("generate_lead", { form: "contact" });
      setSubmitted(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow reveal">Contact Us</p>
          <h1 className="page-title reveal reveal-delay-1">
            Let's Begin a{" "}
            <br />
            Conversation
          </h1>
          <p className="page-subtitle reveal reveal-delay-2">
            Tell us about your brand and your packaging vision. We'll respond
            within one business day (Mon–Fri, China time) with next steps. New
            to ordering custom packaging? See{" "}
            <Link to="/solutions/how-it-works/">how the process works</Link>{" "}
            first.
          </p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info reveal">
              <h2 className="contact-heading">Get in Touch</h2>
              <p className="contact-intro">
                Whether you're an established luxury house or a growing brand,
                we'd love to hear from you. Reach us through any of the
                channels below.
              </p>
              <div className="contact-list">
                {contactInfo.map((item) => (
                  <div key={item.label} className="contact-item">
                    <span className="contact-icon">{item.icon}</span>
                    <div className="contact-item-body">
                      <span className="contact-label">{item.label}</span>
                      {item.href ? (
                        <a href={item.href} className="contact-value">
                          {item.value}
                        </a>
                      ) : (
                        <span className="contact-value contact-value-text">
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-market">
                <h3 className="contact-market-title">Target Markets</h3>
                <div className="market-tags-small">
                  <span>Europe</span>
                  <span>North America</span>
                  <span>United Kingdom</span>
                  <span>Scandinavia</span>
                </div>
                <p className="contact-market-note">
                  Primary language: English. We serve mid-to-high-end brands
                  and enterprise clients who value brand image, packaging
                  quality, and supply chain stability.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrap reveal reveal-delay-2">
              {submitted ? (
                <div className="contact-success">
                  <div className="success-icon">✓</div>
                  <h3 className="success-title">Thank you.</h3>
                  <p className="success-text">
                    Your message has been received. A member of our team will
                    reach out within one business day (Mon–Fri, China time).
                  </p>
                  <p className="success-text">
                    While you wait, here are a few ways to move faster:
                  </p>
                  <div className="contact-list">
                    <div className="contact-item">
                      <span className="contact-icon">💬</span>
                      <div className="contact-item-body">
                        <span className="contact-label">
                          Need an answer today?
                        </span>
                        <a
                          href="https://wa.me/8618626352096"
                          className="contact-value"
                        >
                          Message us on WhatsApp
                        </a>
                      </div>
                    </div>
                    <div className="contact-item">
                      <span className="contact-icon">◈</span>
                      <div className="contact-item-body">
                        <span className="contact-label">
                          Preparing your brief?
                        </span>
                        <a href="/products/" className="contact-value">
                          Browse all products &amp; materials
                        </a>
                      </div>
                    </div>
                    <div className="contact-item">
                      <span className="contact-icon">✉</span>
                      <div className="contact-item-body">
                        <span className="contact-label">
                          Have files to share?
                        </span>
                        <a
                          href="mailto:tina@elapack.com"
                          className="contact-value"
                        >
                          Email us directly with artwork or specs
                        </a>
                      </div>
                    </div>
                  </div>
                  <button
                    className="btn-outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <h2 className="contact-heading">Request a Quote</h2>
                  <p className="contact-form-intro">
                    Share your project details and we'll prepare a tailored
                    proposal for you.{" "}
                    {selectedProduct && selectedProduct.moq !== "200 pcs"
                      ? `MOQ for ${selectedProduct.name}: ${selectedProduct.moq.replace(/pcs$/, "pieces")}. Production ${selectedProduct.leadTime.replace(/^Typically /, "typically ")}.`
                      : "MOQ 200 per product / per component of a set. Production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment."}
                  </p>
                  {selectedProduct && (
                    <p className="contact-form-intro">
                      Product: <strong>{selectedProduct.name}</strong>
                    </p>
                  )}
                  {selectedProduct?.slug === "custom-ring-boxes" && (
                    <p className="contact-form-intro">
                      For ring boxes, include the band width, setting height, rings per box, preferred finish and logo artwork in the packaging field below.
                    </p>
                  )}

                  {/* Honeypot: humans never see it, bots fill it and get dropped. */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    style={{ display: "none" }}
                  />
                  {selectedProduct && (
                    <input type="hidden" name="product" value={selectedProduct.name} />
                  )}
                  <input
                    type="hidden"
                    name="project_type"
                    value={selectedType || "Not specified"}
                  />

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="jane@brand.com"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Project Type</label>
                    <div className="chip-group">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          className={`chip ${selectedType === type ? "is-selected" : ""}`}
                          onClick={() => setSelectedType(type)}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="quantity">Estimated Quantity</label>
                    <input
                      id="quantity"
                      name="quantity"
                      type="text"
                      placeholder="e.g. 5,000 pcs"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">What are you packaging? (optional)</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      placeholder="e.g. Ring boxes and velvet pouches for a jewelry launch in March."
                    />
                  </div>

                  <details className="form-details">
                    <summary>More details (optional — helps us quote faster and more accurately)</summary>
                    <div className="form-details-body">
                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="company">Company / Brand</label>
                          <input
                            id="company"
                            name="company"
                            type="text"
                            placeholder="Your brand name"
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="phone">Phone / WhatsApp</label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="+1 555 000 0000"
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="dimensions">Product / Pack Dimensions</label>
                          <input id="dimensions" name="dimensions" type="text" placeholder="e.g. 90 × 90 × 40 mm (50 ml)" />
                        </div>
                        <div className="form-group">
                          <label htmlFor="material">Material</label>
                          <input id="material" name="material" type="text" placeholder="e.g. rigid board, velvet, cotton" />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="finish_insert">Finish / Insert</label>
                          <input id="finish_insert" name="finish_insert" type="text" placeholder="e.g. foil, emboss, EVA insert" />
                        </div>
                        <div className="form-group">
                          <label htmlFor="logo_method">Logo Method</label>
                          <input id="logo_method" name="logo_method" type="text" placeholder="e.g. hot stamp, silkscreen" />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="target_date">Target Delivery Date</label>
                          <input id="target_date" name="target_date" type="text" placeholder="e.g. before 20 Dec" />
                        </div>
                        <div className="form-group">
                          <label htmlFor="sample_needed">Sample Needed</label>
                          <select id="sample_needed" name="sample_needed">
                            <option value="">Select sample</option>
                            <option>Stock sample (free + USD 25 shipping)</option>
                            <option>Custom sample (USD 30 + USD 25 shipping, 3–5 days)</option>
                            <option>No sample yet</option>
                          </select>
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="reference_link">Reference Link (artwork / dieline / example)</label>
                        <input id="reference_link" name="reference_link" type="text" placeholder="Google Drive / Dropbox / WeTransfer URL" />
                        <span className="form-reassure" style={{ display: "block", textAlign: "left", marginTop: "0.4rem", fontSize: "0.8rem" }}>
                          Have PDF/AI dielines? Share a cloud link above or email files directly to <a href="mailto:tina@elapack.com" style={{ textDecoration: "underline" }}>tina@elapack.com</a>.
                        </span>
                      </div>

                      {(!selectedProduct || selectedProduct.industries.some((i) => i === "Jewelry" || i.startsWith("Eyewear"))) && (
                      <div className="form-group">
                        <label>
                          <input type="checkbox" name="add_cleaning_cloth" value="Yes" /> Add microfiber cleaning cloth to the set (100% polyester or 80% polyester / 20% polyamide, 180–230g; for jewelry, eyewear, screens and lenses)
                        </label>
                      </div>
                      )}
                    </div>
                  </details>

                  {failed && (
                    <p
                      className="contact-form-error"
                      style={{ color: "#b3261e", margin: "0 0 1rem" }}
                    >
                      Something went wrong sending your message. Please email
                      us directly at{" "}
                      <a href="mailto:tina@elapack.com">tina@elapack.com</a>.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-primary btn-full"
                    disabled={sending}
                  >
                    {sending ? "Sending…" : "Get My Quote"}
                  </button>
                  <p className="form-reassure">
                    Only name and email are required. We reply within 1 business day — no obligation.
                  </p>
                  <p
                    style={{ fontSize: "0.85rem", opacity: 0.75, margin: "1rem 0 0" }}
                  >
                    By submitting this form, you agree that we may contact you
                    about your inquiry. See our{" "}
                    <Link to="/privacy/">Privacy Policy</Link>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
