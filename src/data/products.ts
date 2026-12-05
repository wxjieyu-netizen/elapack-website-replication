import { KEY_FACTS_LINES } from "./keyFacts";

export type Product = {
  slug: string;
  name: string;
  category: string;
  shortDesc: string;
  /** Optional hero intro, shown instead of `description` at the top of the
   *  product page so the hero and the Product Description section no longer
   *  repeat the same text. Falls back to `description` when absent. */
  intro?: string;
  description: string;
  image: string;
  /** Optional extra gallery photos after the hero; falls back to [image]. */
  gallery?: string[];
  /** Optional alt text per gallery image, same order as gallery. */
  galleryAlts?: string[];
  /** Optional alt text for descriptionImage and customizeImage. */
  descriptionImageAlt?: string;
  customizeImageAlt?: string;
  /** Optional product-specific image for the Product Description section. */
  descriptionImage?: string;
  /** Optional product-specific image for the Customization Options section. */
  customizeImage?: string;
  /** Override the wide-slot frame with a CSS aspect-ratio value, e.g. "1 / 1" or "3 / 2". */
  descriptionImageRatio?: string;
  customizeImageRatio?: string;
  /** Optional third specific image for an additional info section. */
  infoImage?: string;
  infoImageRatio?: string;
  /** Override the main gallery frame (default 4 / 3) when the photos are square. */
  galleryRatio?: string;
  materials: string;
  moq: string;
  leadTime: string;
  industries: string[];
  features: { title: string; desc: string }[];
  specs: { label: string; value: string }[];
  /** Optional product-level FAQ set. When present it replaces the generic
   *  category FAQ set in both the page and the FAQPage structured data. */
  faqs?: { q: string; a: string }[];
  customizationOptions: string[];
  /** P0 Key Facts block lines (shared lines + one page-specific line). */
  keyFacts?: string[];
  /** Optional option-group cards (image + option name + use case) rendered
   *  as a card section on the product page. The section is not rendered
   *  when this field is absent or empty. */
  optionGroups?: { title: string; use: string; image: string }[];
};

/**
 * Real product catalog (25 SKUs), mapped into product categories.
 * Images live under /images/carousel/ (real photos kept from the old site);
 * the 4 display SKUs and the placeholder SKUs use
 * /images/placeholder/product-coming-soon.svg until real photography lands.
 */
export const products: Product[] = [
  {
    slug: "black-leather-jewelry-box",
    name: "Custom Black Leather-Look Jewelry Boxes",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Black colourway of the custom jewelry box range; structure, insert and logo finish are specified per project and confirmed on a physical sample",
    ],
    category: "Boxes",
    shortDesc:
      "Black jewelry box packaging; confirm exterior, interior, insert and branding in the quotation and sample.",
    description:
      "Plan a black jewelry box around the jewelry type, item dimensions and required presentation. Tell us whether you want a leather-look exterior, a particular lining or a fitted insert; these are specification choices, not confirmed materials for the pictured reference. Review the proposed structure and logo placement in a free digital dieline preview, then confirm the material, finish and fit in the quotation and approved sample. Orders start at 200 pieces. Typical production takes 15–20 days after sample approval and payment receipt; shipping time is separate.",
    intro:
      "Plan a black jewelry box around your jewelry type, item dimensions and required presentation. Exterior, lining and fitted insert are specification choices: review the proposed structure and logo placement in a free digital dieline preview, then confirm the material, finish and fit in the quotation and approved sample. Orders start at 200 pieces.",
    image: "/images/products/black-leather-jewelry-box/black-leather-jewelry-box-hero.webp",
    gallery: [
      "/images/products/black-leather-jewelry-box/black-leather-jewelry-box-hero.webp",
      "/images/products/black-leather-jewelry-box/black-leather-jewelry-box-detail-01.webp",
      "/images/products/black-leather-jewelry-box/black-leather-jewelry-box-detail-02.webp",
      "/images/products/black-leather-jewelry-box/black-leather-jewelry-box-detail-03.webp",
      "/images/products/black-leather-jewelry-box/black-leather-jewelry-box-detail-04.webp",
    ],
    descriptionImage:
      "/images/products/black-leather-jewelry-box/black-leather-jewelry-box-description.webp",
    customizeImage:
      "/images/products/black-leather-jewelry-box/black-leather-jewelry-box-customize.webp",
    descriptionImageRatio: "3 / 2",
    customizeImageRatio: "1.907 / 1",
    materials: "Exterior, lining and core to confirm in quotation and sample",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Eyewear & Sunglasses", "Gift"],
    features: [
      {
        title: "Exterior Material",
        desc: "Specify the black exterior appearance and material; confirm the construction in the approved sample.",
      },
      {
        title: "Interior and Insert",
        desc: "Share the jewelry dimensions and required placement so the lining and insert can be specified.",
      },
      {
        title: "Logo Placement",
        desc: "Share artwork and preferred placement; confirm the suitable branding method in the quote.",
      },
      {
        title: "Layout Review",
        desc: "Review the box opening and item access with the intended contents in a sample.",
      },
    ],
    specs: [
      { label: "Exterior options", value: "Rigid board with paper wrap, leather-look wrap, textured paper or kraft — choose from the quotation; final material confirmed in approved sample" },
      { label: "Board / Core", value: "Rigid board; thickness and construction confirmed in quotation and approved sample" },
      { label: "Interior / Insert options", value: "Confirm the insert core, contact surface and cavity layout separately in the quotation; review fit with the actual contents in an approved sample" },
      { label: "Closure options", value: "Lift-off lid, magnetic flip-top, ribbon tie or drawer — confirm with the proposed structure" },
      { label: "Finish options", value: "Foil stamping, embossing, debossing, spot UV, matte / gloss lamination" },
      { label: "Logo method", value: "Hot foil, emboss / deboss, screen or digital print; Pantone-matched colours on request" },
      { label: "Dimensions", value: "Made to your product dimensions — confirm internal clearance and finished outside size separately in the quotation" },
      { label: "Protection options", value: "Check retention and removal with the actual contents. Agree evidence and tests for any claimed treatment or transit protection before bulk approval" },
      { label: "MOQ", value: "200 pcs per product / per component of a set" },
      { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
    ],
    faqs: [
      {
        q: "How are the exterior, lining and insert specified for a black jewelry box?",
        a: "Share the jewelry type, item dimensions and required presentation. Exterior options include rigid board with paper wrap, leather-look wrap, textured paper or kraft; inserts can be EVA foam, velvet, satin or molded pulp, fitted to your product dimensions. The final construction is confirmed in the quotation and approved sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Payment is by T/T (bank transfer) or PayPal. Smaller orders are paid in full; larger orders can be paid with a 50% deposit and the 50% balance before shipment. Sample fees are paid in advance.",
      },
      {
        q: "Are tooling costs charged separately?",
        a: "Yes, on the first order: foil stamping plates, printing plates and cutting dies are charged separately — a cutting die costs USD 35–65 depending on the design. Repeat orders of the same design carry no tooling charge.",
      },
    ],
    customizationOptions: [
      "Request black exterior and interior options",
      "Provide logo artwork and placement reference",
      "Specify jewelry dimensions and insert layout",
    ],
  },
  {
    slug: "custom-white-jewelry-box",
    name: "Custom White Jewelry Boxes",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "White colourway of the custom jewelry box range; structure, insert and logo finish are specified per project and confirmed on a physical sample",
    ],
    category: "Boxes",
    shortDesc:
      "White jewelry boxes with your logo — lift-off lid, magnetic flip-top, drawer or ribbon-tie, sized to your rings, earrings, necklaces and bracelets. Wholesale from 200 pieces.",
    description:
      "White is the most requested jewelry box colour, and the hardest to get exactly right. White, off-white and ivory papers look different under shop lighting, so the shade is matched to your physical reference or Pantone and approved on the sample. White also shows handling marks first: a matte or gloss laminated wrap wipes cleaner than uncoated paper. For the logo, gold or silver foil gives the clearest contrast on white, blind deboss gives a tonal, minimal look, and printed colour can be Pantone-matched. Inside, the insert is cut to the piece — ring slot, earring card, necklace pad or bracelet cushion — in EVA, sponge or paperboard with a velvet or flocked surface. Orders start at 200 pieces; production typically takes 15–20 days after sample approval and payment, with shipping time separate.",
    descriptionImage: "/images/products/custom-white-jewelry-box/custom-white-jewelry-box-detail-02.webp",
    descriptionImageAlt: "Four white jewelry boxes with a gold ELAPACK logo — hinged, lift-off lid, drawer and ribbon-tie styles",
    descriptionImageRatio: "1 / 1",
    intro:
      "Custom white jewelry boxes with your logo, sized to your jewelry. Choose the white, the opening and the insert; the shade, fit and logo finish are approved on a physical sample before bulk production.",
    image: "/images/products/custom-white-jewelry-box/custom-white-jewelry-box-hero.webp",
    gallery: [
      "/images/products/custom-white-jewelry-box/custom-white-jewelry-box-hero.webp",
      "/images/products/custom-white-jewelry-box/custom-white-jewelry-box-detail-01.webp",
      "/images/products/custom-white-jewelry-box/custom-white-jewelry-box-detail-02.webp",
      "/images/products/custom-white-jewelry-box/custom-white-jewelry-box-detail-03.webp",
      "/images/products/custom-white-jewelry-box/custom-white-jewelry-box-detail-04.webp",
      "/images/products/custom-white-jewelry-box/custom-white-jewelry-box-detail-05.webp",
    ],
    materials: "Shell, lining and insert to confirm in quotation and sample",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Gift", "Fashion"],
    features: [
      {
        title: "Choose the White",
        desc: "White, off-white or ivory paper — matched to your physical reference or Pantone and approved on the sample, not on screen.",
      },
      {
        title: "Keep It Clean",
        desc: "White shows handling marks first; a matte or gloss laminated wrap wipes cleaner than uncoated paper.",
      },
      {
        title: "Logo on White",
        desc: "Gold or silver foil for the clearest contrast, blind deboss for a tonal look, or Pantone-matched print.",
      },
      {
        title: "Insert to the Piece",
        desc: "Ring slot, earring card, necklace pad or bracelet cushion in EVA, sponge or paperboard with a velvet or flocked surface.",
      },
    ],
    specs: [
      { label: "Exterior options", value: "Rigid board with paper wrap, leather-look wrap, textured paper or kraft — choose from the quotation; final material confirmed in approved sample" },
      { label: "Board / Core", value: "Rigid board; thickness and construction confirmed in quotation and approved sample" },
      { label: "Interior / Insert options", value: "Confirm the insert core, contact surface and cavity layout separately in the quotation; review fit with the actual contents in an approved sample" },
      { label: "Closure options", value: "Lift-off lid, magnetic flip-top, ribbon tie or drawer — confirm with the proposed structure" },
      { label: "Finish options", value: "Foil stamping, embossing, debossing, spot UV, matte / gloss lamination" },
      { label: "Logo method", value: "Hot foil, emboss / deboss, screen or digital print; Pantone-matched colours on request" },
      { label: "Dimensions", value: "Made to your product dimensions — confirm internal clearance and finished outside size separately in the quotation" },
      { label: "Protection options", value: "Check retention and removal with the actual contents. Agree evidence and tests for any claimed treatment or transit protection before bulk approval" },
      { label: "MOQ", value: "200 pcs per product / per component of a set" },
      { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
    ],
    faqs: [
      {
        q: "Which white should I choose — white, off-white or ivory?",
        a: "Bright white reads crisp next to silver and diamonds; off-white and ivory read softer next to gold. Shades vary between paper batches, so send a physical reference or a Pantone number and approve the shade on the sample rather than on a screen.",
      },
      {
        q: "Which logo finish works best on a white jewelry box?",
        a: "Gold or silver foil stamping gives the clearest contrast on white. Blind deboss — a pressed logo with no colour — gives a tonal, minimal look. Printed logos can be matched to a Pantone colour. A foil plate costs USD 35 and is charged once, on the first order.",
      },
      {
        q: "Are these stock or custom white jewelry boxes?",
        a: "Custom. Each order is made to your jewelry size, white shade, opening and logo, from 200 pieces. Stock samples are free (USD 25 shipping) if you want to check structure and finish first.",
      },
      {
        q: "What should I send for a white jewelry box quote?",
        a: "Share the jewelry dimensions, item count, preferred opening — lift-off lid, magnetic flip-top, ribbon tie or drawer — and artwork. Choose the exterior (paper wrap, leather-look wrap, textured paper or kraft), insert and finish from the quotation; board thickness and construction are confirmed in the quotation and approved sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Payment is by T/T (bank transfer) or PayPal. Smaller orders are paid in full; larger orders can be paid with a 50% deposit and the 50% balance before shipment. Sample fees are paid in advance.",
      },
      {
        q: "Are tooling costs charged separately?",
        a: "Yes, on the first order: foil stamping plates, printing plates and cutting dies are charged separately — a cutting die costs USD 35–65 depending on the design. Repeat orders of the same design carry no tooling charge.",
      },
    ],
    customizationOptions: [
      "Custom logo printing",
      "Specify insert layout and color",
      "Custom sizing on request",
    ],
  },
  {
    slug: "custom-ring-boxes",
    name: "Custom Ring Boxes & Engagement Ring Boxes",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Ring boxes and engagement ring boxes, made to your size, insert and logo specification and confirmed on a physical sample",
    ],
    category: "Boxes",
    shortDesc:
      "Custom ring boxes for jewelry brands, from 200 pieces. Plan the ring fit, insert, exterior and logo together before approving a sample.",
    description:
      "Custom ring boxes for jewelry brands ordering from 200 pieces. For a comparable quote, send the ring's band width, setting height, the number of rings per box, preferred appearance, logo artwork, quantity and delivery destination. Review the proposed box and insert dimensions, slot layout, closure and finish together; check retention and removal with your actual ring in an approved sample. A free visual preview of the proposed box structure is available. Custom samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Typical production takes 15–20 days after sample approval and payment receipt; shipping time is separate. Confirm how sizes, colours and artwork are allocated in the quotation.",
    image: "/images/products/custom-ring-boxes/custom-ring-boxes-hero.webp",
    gallery: [
      "/images/products/custom-ring-boxes/custom-ring-boxes-hero.webp",
      "/images/products/custom-ring-boxes/custom-ring-boxes-detail-01.webp",
      "/images/products/custom-ring-boxes/custom-ring-boxes-detail-02.webp",
      "/images/products/custom-ring-boxes/custom-ring-boxes-detail-03.webp",
      "/images/products/custom-ring-boxes/custom-ring-boxes-detail-04.webp",
      "/images/products/custom-ring-boxes/custom-ring-boxes-detail-05.webp",
      "/images/craft/velvet-ring-insert.webp",
    ],
    galleryAlts: [
      "Navy custom ring box open with a gold band in a velvet slot and a gold foil logo inside the lid",
      "Closed navy ring box with a gold foil logo on the lid",
      "Close-up of a gold foil logo on a textured navy ring box lid",
      "Single-slot and double-slot velvet ring box inserts, top view",
      "Two ring box sizes side by side with a ruler for scale",
      "Ring boxes in three finishes: taupe velvet, black leather-look and burgundy paper",
      "Navy velvet ring box open on a solitaire ring, with a silver-foil ELAPACK logo inside the lid",
    ],
    descriptionImageAlt: "Hand opening a navy ring box with a gold band inside",
    customizeImageAlt: "Fitting velvet ring inserts into ring boxes by hand",
    descriptionImage: "/images/products/custom-ring-boxes/custom-ring-boxes-description.webp",
    customizeImage: "/images/products/custom-ring-boxes/custom-ring-boxes-customize.webp",
    materials: "Confirm the proposed exterior and insert materials in the quotation and sample",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Gift"],
    features: [
      {
        title: "Measure the Ring",
        desc: "Share the band width, setting height and ring count so the insert can be planned around the actual pieces.",
      },
      {
        title: "Check the Insert",
        desc: "Compare single- and double-ring layouts, then check retention and removal on a loaded sample.",
      },
      {
        title: "Specify the Finish",
        desc: "Send an exterior and lining reference; confirm the offered material, colour and closure in the quotation.",
      },
      {
        title: "Approve the Branding",
        desc: "Send logo artwork and preferred placement; review the proposed method and appearance in the sample.",
      },
    ],
    specs: [
      { label: "Exterior options", value: "Rigid board with paper wrap, leather-look wrap, textured paper or kraft — choose from the quotation; final material confirmed in approved sample" },
      { label: "Board / Core", value: "Rigid board; thickness and construction confirmed in quotation and approved sample" },
      { label: "Interior / Insert options", value: "EVA foam, sponge, pearl cotton or paper card insert cores, with a flocked surface available; the insert is made as part of the box set — check the slot layout and ring fit with your actual ring in an approved sample" },
      { label: "Styles", value: "Classic hinged ring box, slim proposal ring box, octagon velvet ring box and drawer ring box — each with a single or double slot" },
      { label: "Closure options", value: "Hinged lid, lift-off lid, magnetic flip-top, ribbon tie or drawer — confirm with the proposed structure" },
      { label: "Finish options", value: "Foil stamping, embossing, debossing, spot UV, matte / gloss lamination" },
      { label: "Logo method", value: "Hot foil, emboss / deboss, screen or digital print; Pantone-matched colours on request" },
      { label: "Dimensions", value: "Made to your product dimensions — confirm internal clearance and finished outside size separately in the quotation" },
      { label: "Common sizes", value: "5.0 × 5.0 × 3.5 cm (2.0 × 2.0 × 1.4 in) for one ring; 6.0 × 6.0 × 4.0 cm (2.4 × 2.4 × 1.6 in) for larger settings or a deeper insert — outside dimensions; any size made to your ring" },
      { label: "Protection options", value: "Check retention and removal with the actual contents. Agree evidence and tests for any claimed treatment or transit protection before bulk approval" },
      { label: "Ring brief", value: "Band width, setting height and number of rings per box" },
      { label: "MOQ", value: "200 pcs per product / per component of a set" },
      { label: "Delivery to the US", value: "About 8–12 days by air or 15–20 days by sea from Shanghai or Shenzhen; DDP quoted on request" },
      { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
    ],
    faqs: [
      {
        q: "Which ring box styles do you make?",
        a: "Four styles, all made to order from 200 pieces: classic hinged ring boxes, slim proposal ring boxes that fit in a pocket, octagon velvet ring boxes and drawer ring boxes with a slide-out tray. Each can take a single or double slot and your logo.",
      },
      {
        q: "What size is a ring box?",
        a: "The ring boxes we make most often measure 5.0 × 5.0 × 3.5 cm (2.0 × 2.0 × 1.4 in) for a single ring, and 6.0 × 6.0 × 4.0 cm (2.4 × 2.4 × 1.6 in) for larger settings or a deeper insert, both as outside dimensions. Every box is made to order, so the final size follows your ring and insert.",
      },
      {
        q: "Can you deliver custom ring boxes to the US?",
        a: "Yes. Orders ship from Shanghai or Shenzhen and take about 8–12 days by air or 15–20 days by sea to the US; DDP (duties paid) can be quoted on request.",
      },
      {
        q: "What should I send for a custom ring box quote?",
        a: "Send the ring's band width and setting height, rings per box, preferred appearance, logo artwork, quantity and delivery destination. We will confirm the proposed box and insert specification in the quotation.",
      },
      {
        q: "How do I check the ring insert before bulk production?",
        a: "Review the proposed slot layout and use your actual ring to check retention, appearance and removal in an approved physical sample. A visual effect preview does not replace this fit check.",
      },
      {
        q: "What is the minimum order?",
        a: "The minimum is 200 pieces. Confirm how sizes, colours and artwork are allocated in the quotation; the minimum does not imply that every variant can be split freely.",
      },
      {
        q: "Are samples and visual previews available?",
        a: "A visual preview of the proposed box structure is free. Stock samples are free with USD 25 shipping and typically take 4–7 days for delivery. Custom samples cost USD 30 plus USD 25 shipping and take 3–5 days to make; delivery time is separate.",
      },
      {
        q: "When does production begin?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping time and the final schedule are confirmed for the order.",
      },
      {
        q: "Where can I buy custom ring boxes?",
        a: "Directly from ELAPACK — every ring box is made to order, not stocked. Send the ring's band width and setting height, the number of rings per box, your quantity and logo artwork, and the quotation will confirm the proposed box and insert specification. A custom sample (USD 30 plus USD 25 shipping, made in 3–5 days) is approved before production begins.",
      },
    
    ],
    customizationOptions: [
      "Single- or double-ring layout for quotation",
      "Proposed exterior and insert materials",
      "Logo method and placement for approval",
      "Size, colour and artwork allocation confirmed per order",
    ],
  },
  {
    slug: "luxury-gift-box-ribbon",
    name: "Luxury Gift Boxes with Ribbon",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Ribbon-tie closure gift boxes; board, wrap and ribbon colour are specified per project and confirmed on a sample",
    ],
    category: "Boxes",
    shortDesc:
      "Rigid luxury gift box with satin ribbon tie closure — premium presentation for corporate gifting. MOQ 200 pcs, typical production 15–20 days.",
    description:
      "A rigid luxury gift box with a satin ribbon tie closure, built for corporate gifting, weddings and high-end retail. Greyboard construction wrapped in premium matte art paper gives the box its substantial feel; the double-face satin ribbon makes the opening itself part of the ceremony, and foil stamping, embossing or spot UV carry the brand mark. Sizes are custom to your product, with Pantone-matched wrapping so box, ribbon and any enclosure card read as one palette - color held against an approved sample before bulk. Interior options secure the product for gifting and courier conditions alike. A free digital dieline preview is available to review the box structure. Orders start at 200 pieces. Typical production takes 15–20 days after sample approval and payment receipt; shipping time is quoted separately. A custom sample (USD 30 plus USD 25 shipping, 3-5 days) settles ribbon hand, wrap shade and finish before the bulk order.",
    intro:
      "A rigid luxury gift box with a satin ribbon tie closure, built for corporate gifting, weddings and high-end retail. Greyboard wrapped in premium matte art paper gives the box its substantial feel, and the double-face satin ribbon makes the opening itself part of the ceremony.",
    image: "/images/products/luxury-gift-box-ribbon/luxury-gift-box-ribbon-hero.webp",
    gallery: [
      "/images/products/luxury-gift-box-ribbon/luxury-gift-box-ribbon-hero.webp",
      "/images/products/luxury-gift-box-ribbon/luxury-gift-box-ribbon-detail-01.webp",
      "/images/products/luxury-gift-box-ribbon/luxury-gift-box-ribbon-detail-02.webp",
      "/images/products/luxury-gift-box-ribbon/luxury-gift-box-ribbon-detail-03.webp",
      "/images/products/luxury-gift-box-ribbon/luxury-gift-box-ribbon-detail-04.webp",
    ],
    galleryRatio: "1 / 1",
    descriptionImage:
      "/images/products/luxury-gift-box-ribbon/luxury-gift-box-ribbon-description.webp",
    customizeImage:
      "/images/products/luxury-gift-box-ribbon/luxury-gift-box-ribbon-customize.webp",
    descriptionImageRatio: "1 / 1",
    customizeImageRatio: "1 / 1",
    materials: "Rigid cardboard, satin ribbon",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Gift", "Beauty", "Fragrance"],
    features: [
      {
        title: "Rigid Box Construction",
        desc: "Greyboard wrapped in premium matte art paper for a substantial feel.",
      },
      {
        title: "Satin Ribbon Tie",
        desc: "Double-face satin ribbon closure that becomes part of the ceremony.",
      },
      {
        title: "Foil Stamping & Embossing",
        desc: "Metallic foil and raised embossing options for brand marks.",
      },
      {
        title: "Custom Sizes & Colors",
        desc: "Pantone-matched wrapping and any footprint your product needs.",
      },
    ],
    specs: [
      { label: "Exterior options", value: "Rigid board with paper wrap, leather-look wrap, textured paper or kraft — choose from the quotation; final material confirmed in approved sample" },
      { label: "Board / Core", value: "Rigid board; thickness and construction confirmed in quotation and approved sample" },
      { label: "Interior / Insert options", value: "Confirm the insert core, contact surface and cavity layout separately in the quotation; review fit with the actual contents in an approved sample" },
      { label: "Closure options", value: "Lift-off lid, magnetic flip-top, ribbon tie or drawer — confirm with the proposed structure" },
      { label: "Finish options", value: "Foil stamping, embossing, debossing, spot UV, matte / gloss lamination" },
      { label: "Logo method", value: "Hot foil, emboss / deboss, screen or digital print; Pantone-matched colours on request" },
      { label: "Dimensions", value: "Made to your product dimensions — confirm internal clearance and finished outside size separately in the quotation" },
      { label: "Protection options", value: "Check retention and removal with the actual contents. Agree evidence and tests for any claimed treatment or transit protection before bulk approval" },
      { label: "MOQ", value: "200 pcs per product / per component of a set" },
      { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
    ],
    faqs: [
      {
        q: "What should I send for a ribbon-tie gift box quote?",
        a: "Send the product dimensions and item count, box size, ribbon colour, finish — foil stamping, embossing or spot UV — artwork and quantity. Board construction, wrap, insert and closure are confirmed in the quotation and approved sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Payment is by T/T (bank transfer) or PayPal. Smaller orders are paid in full; larger orders can be paid with a 50% deposit and the 50% balance before shipment. Sample fees are paid in advance.",
      },
      {
        q: "Are tooling costs charged separately?",
        a: "Yes, on the first order: foil stamping plates, printing plates and cutting dies are charged separately — a cutting die costs USD 35–65 depending on the design. Repeat orders of the same design carry no tooling charge.",
      },
    ],
    customizationOptions: [
      "Pantone color matching",
      "Foil stamping or embossing",
      "Custom sizes and structures",
      "Inserts for product security",
    ],
  },
  {
    slug: "magnetic-closure-gift-box",
    name: "Custom Magnetic Closure Gift Boxes",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Structure: rigid magnetic flap closure; inserts in EVA, sponge, pulp or flocked board, sized to your product.",
    ],
    category: "Boxes",
    shortDesc:
      "Sleek flip-top gift box with hidden magnetic closure and custom interior inserts.",
    description:
      "A sleek flip-top gift box with a hidden magnetic closure, built for jewelry, eyewear, cosmetics and small luxury programs. The concealed magnet pair keeps the lid shut in transit yet opens one-handed in a retail setting, and because the mechanism sits inside the wrap, the exterior stays clean for full-surface print or foil branding. Construction is 1200-1500gsm greyboard wrapped in your choice of art paper, with interior inserts cut to the product's exact footprint so contents ride immobile - EVA, velvet or molded pulp by product weight and fragility. Specify Pantone references for wrap and print; color is held against an approved sample before bulk. A free digital dieline preview is available to review the box structure. Orders start at 200 pieces. Typical production takes 15–20 days after sample approval and payment receipt; shipping time is quoted separately. Approve a custom sample first (USD 30 plus USD 25 shipping, 3-5 days) to check closure feel and color before committing to bulk.",
    image: "/images/products/magnetic-closure-gift-box/magnetic-closure-gift-box-hero.webp",
    gallery: [
      "/images/products/magnetic-closure-gift-box/magnetic-closure-gift-box-hero.webp",
      "/images/products/magnetic-closure-gift-box/magnetic-closure-gift-box-detail-05.webp",
      "/images/products/magnetic-closure-gift-box/magnetic-closure-gift-box-detail-06.webp",
      "/images/products/magnetic-closure-gift-box/magnetic-closure-gift-box-detail-07.webp",
      "/images/products/magnetic-closure-gift-box/magnetic-closure-gift-box-detail-01.webp",
      "/images/products/magnetic-closure-gift-box/magnetic-closure-gift-box-detail-04.webp",
      "/images/craft/magnetic-lid-closing.webp",
      "/images/craft/wrapped-corner-detail.webp",
    ],
    galleryAlts: [
      "Green magnetic closure gift box open with a ring box and a drawstring pouch inside, gold foil logo on the lid",
      "Three magnetic closure gift boxes in green, navy and beige wraps with gold foil logos",
      "Close-up of the textured wrap and folded corner of a green magnetic gift box",
      "Green magnetic gift box with a black two-cavity EVA insert, top view",
      "Blush magnetic closure gift box open with an inner box and a drawstring pouch",
      "Purple magnetic closure gift box open with a small box and a drawstring pouch inside",
      "Green textured magnetic box with the lid about to close, gold-foil ELAPACK logo on the lid",
      "Close-up of a sage rigid box corner showing the wrapped paper and folded edges",
    ],
    descriptionImageAlt: "Hand lifting the magnetic flap of a green gift box holding a ring and a drawstring pouch",
    descriptionImage:
      "/images/products/magnetic-closure-gift-box/magnetic-closure-gift-box-description.webp",
    customizeImage:
      "/images/products/magnetic-closure-gift-box/magnetic-closure-gift-box-customize.webp",
    customizeImageRatio: "1 / 1",
    materials: "Rigid cardboard, magnetic closure",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Eyewear & Sunglasses", "Beauty", "Gift", "Fashion"],
    features: [
      {
        title: "Hidden Magnetic Closure",
        desc: "Concealed magnets deliver a clean exterior and a satisfying open action.",
      },
      {
        title: "Flip-Top Design",
        desc: "One-hand lid motion engineered for repeated retail use.",
      },
      {
        title: "Premium Rigid Construction",
        desc: "1200–1500gsm greyboard wrapped in your choice of art paper.",
      },
      {
        title: "Custom Interior Inserts",
        desc: "EVA, velvet or molded pulp inserts cut to your product's exact shape.",
      },
    ],
    specs: [
      { label: "Exterior options", value: "Rigid board with paper wrap, leather-look wrap, textured paper or kraft — choose from the quotation; final material confirmed in approved sample" },
      { label: "Board / Core", value: "Rigid board; thickness and construction confirmed in quotation and approved sample" },
      { label: "Interior / Insert options", value: "EVA foam, velvet, satin or molded pulp insert, fitted to your product dimensions" },
      { label: "Closure options", value: "Lift-off lid, magnetic flip-top, ribbon tie or drawer — confirm with the proposed structure" },
      { label: "Finish options", value: "Foil stamping, embossing, debossing, spot UV, matte / gloss lamination" },
      { label: "Logo method", value: "Hot foil, emboss / deboss, screen or digital print; Pantone-matched colours on request" },
      { label: "Dimensions", value: "Made to your product dimensions — confirm internal clearance and finished outside size separately in the quotation" },
      { label: "Protection options", value: "Fitted insert for fixation and shock protection" },
      { label: "MOQ", value: "200 pcs per product / per component of a set" },
      { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
    ],
    customizationOptions: [
      "Custom inserts and compartments",
      "Foil or blind emboss branding",
      "Interior lid printing",
      "Pantone-matched exterior",
      "Lift-off lid variant with matte cream wrap and satin ribbon finish",
    ],
  },
  {
    slug: "custom-eyelash-packaging-boxes",
    name: "Custom Eyelash Packaging Boxes with Logo",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Sized to your tray dimensions and pack quantity; structure, tray fit and artwork are confirmed in the quotation and approved sample.",
    ],
    category: "Boxes",
    shortDesc:
      "Custom eyelash packaging boxes with your logo — three standard formats or fully custom sizes, from 200 pieces.",
    description:
      "Custom eyelash packaging boxes for false eyelash brands, salons and wholesalers — from single-pair retail boxes to empty wholesale packaging for full lash lines. Built around your lash trays — strip lashes, volume trays or extension programs — with fitted inserts that hold each tray in place for storage, transit and shelf, and a printed wrap that carries your brand at retail and in unboxing. Three standard formats cover the common tray sizes: 14×10×6, 15×15×5 and 20×18×8 cm, and any dimension can be made to spec. MOQ from 200 pieces with your logo printed, foil-stamped or embossed. Request a stock sample to judge the board and print quality in hand.",
    image: "/images/products/custom-eyelash-packaging-boxes/custom-eyelash-packaging-boxes-hero.jpg",
    gallery: [
      "/images/products/custom-eyelash-packaging-boxes/custom-eyelash-packaging-boxes-hero.jpg",
      "/images/products/custom-eyelash-packaging-boxes/custom-eyelash-packaging-boxes-detail-01.jpg",
      "/images/products/custom-eyelash-packaging-boxes/custom-eyelash-packaging-boxes-detail-02.jpg",
      "/images/products/custom-eyelash-packaging-boxes/custom-eyelash-packaging-boxes-detail-03.jpg",
      "/images/products/custom-eyelash-packaging-boxes/custom-eyelash-packaging-boxes-detail-04.jpg",
      "/images/products/custom-eyelash-packaging-boxes/custom-eyelash-packaging-boxes-scene-01.jpg",
    ],
    descriptionImage:
      "/images/products/custom-eyelash-packaging-boxes/custom-eyelash-packaging-boxes-description.webp",
    customizeImage:
      "/images/products/custom-eyelash-packaging-boxes/custom-eyelash-packaging-boxes-customize.webp",
    descriptionImageRatio: "1 / 1",
    customizeImageRatio: "1 / 1",
    materials: "Rigid paperboard with custom printed wrap, fitted lash tray inserts",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Beauty", "Gift"],
    features: [
      {
        title: "Three Standard Formats",
        desc: "14×10×6, 15×15×5 and 20×18×8 cm cover the common lash tray sizes — or made fully to your spec.",
      },
      {
        title: "Fitted Lash Tray Inserts",
        desc: "Inserts cut to hold strip lash trays and extension programs securely in transit and on shelf.",
      },
      {
        title: "Your Brand, Fully Printed",
        desc: "Offset print, foil stamping, embossing and spot UV on the wrap — inside lid printing available.",
      },
      {
        title: "Low MOQ 200",
        desc: "Launch or test lash lines from 200 pieces — well below the typical wholesale 500.",
      },
    ],
    specs: [
      { label: "Exterior options", value: "Rigid board with paper wrap, leather-look wrap, textured paper or kraft — choose from the quotation; final material confirmed in approved sample" },
      { label: "Board / Core", value: "Rigid board; thickness and construction confirmed in quotation and approved sample" },
      { label: "Interior / Insert options", value: "EVA foam, velvet, satin or molded pulp insert, fitted to your product dimensions" },
      { label: "Closure options", value: "Lift-off lid, magnetic flip-top, ribbon tie or drawer — confirm with the proposed structure" },
      { label: "Finish options", value: "Foil stamping, embossing, debossing, spot UV, matte / gloss lamination" },
      { label: "Logo method", value: "Hot foil, emboss / deboss, screen or digital print; Pantone-matched colours on request" },
      { label: "Dimensions (L × W × H)", value: "14×10×6 / 15×15×5 / 20×18×8 cm, or custom" },
      { label: "Protection options", value: "Fitted insert for fixation and shock protection" },
      { label: "MOQ", value: "200 pcs per product / per component of a set" },
      { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
    ],
    customizationOptions: [
      "Custom sizes beyond the three standard formats",
      "Full-color print, foil or embossed logo",
      "Insert layout tailored to your lash trays",
      "Boxes for single pairs up to multi-tray wholesale packs",
    ],
  },
  {
    slug: "custom-perfume-boxes",
    name: "Custom Perfume Boxes",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Bottle fit, structure, insert and finish are specified for your bottle and confirmed on a loaded physical sample",
    ],
    category: "Boxes",
    shortDesc:
      "Custom perfume box projects from 200 pieces; confirm the bottle fit, structure, insert and finish in a sample.",
    description:
      "Start a perfume box brief with bottle dimensions, bottle weight, item count, preferred opening and artwork. The gallery shows style references, not a single standard configuration. Ask for the proposed box structure, insert material and branding method to be itemized in the quotation. Check the fit and opening with your bottle in an approved sample; presentation alone does not establish shipping protection. Orders start at 200 pieces. Typical production takes 15–20 days after sample approval and payment receipt; shipping time is separate.",
    intro:
      "Start a perfume box brief with bottle dimensions, bottle weight, item count, preferred opening and artwork. The gallery shows style references, not a single standard configuration — the proposed box structure, insert material and branding method are itemized in the quotation and checked with your bottle in an approved sample. Orders start at 200 pieces.",
    image:
      "/images/products/custom-perfume-boxes/custom-perfume-boxes-hero.webp",
    gallery: [
      "/images/products/custom-perfume-boxes/custom-perfume-boxes-hero.webp",
      "/images/products/custom-perfume-boxes/custom-perfume-boxes-detail-03.webp",
      "/images/products/custom-perfume-boxes/custom-perfume-boxes-detail-04.webp",
      "/images/products/custom-perfume-boxes/custom-perfume-boxes-detail-05.webp",
      "/images/products/custom-perfume-boxes/custom-perfume-boxes-scene-02.webp",
      "/images/craft/eva-perfume-insert.webp",
    ],
    galleryRatio: "1 / 1",
    descriptionImage:
      "/images/products/custom-perfume-boxes/custom-perfume-boxes-description.webp",
    customizeImage:
      "/images/products/custom-perfume-boxes/custom-perfume-boxes-customize.webp",
    descriptionImageRatio: "1 / 1",
    customizeImageRatio: "1 / 1",
    materials: "Board, wrap and insert to confirm in quotation and sample",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Fragrance", "Beauty", "Gift"],
    features: [
      {
        title: "Built Around Your Bottle",
        desc: "Send bottle dimensions, weight and item count to review required internal space and insert layout.",
      },
      {
        title: "Structure Selection",
        desc: "Share the preferred opening; confirm the proposed construction in the quote and sample.",
      },
      {
        title: "Artwork Review",
        desc: "Provide logo and artwork files; confirm print area and finish for the selected structure.",
      },
      {
        title: "Bottle Fit Check",
        desc: "Test the actual bottle in the approved sample; assess transport requirements separately if needed.",
      },
      {
        title: "Custom Cologne Bottle Packaging",
        desc: "Boxes sized from your bottle — lift-off lid, drawer or magnetic flip-top — or bottle gift bags in satin and other textile fabrics. Order the box, the bag, or the coordinated set.",
      },
      {
        title: "Custom Reed Diffuser Packaging",
        desc: "A rigid box with a fitted insert for the glass vessel and a compartment for the reeds, or kraft and textile bags for diffuser sets. Bag, box, or set — vessel fit is confirmed on a sample.",
      },
    ],
    specs: [
      { label: "Exterior options", value: "Rigid board with paper wrap, leather-look wrap, textured paper or kraft — choose from the quotation; final material confirmed in approved sample" },
      { label: "Board / Core", value: "Rigid board; thickness and construction confirmed in quotation and approved sample" },
      { label: "Interior / Insert options", value: "Confirm the insert core, contact surface and cavity layout separately in the quotation; review fit with the actual contents in an approved sample" },
      { label: "Closure options", value: "Lift-off lid, magnetic flip-top, ribbon tie or drawer — confirm with the proposed structure" },
      { label: "Finish options", value: "Foil stamping, embossing, debossing, spot UV, matte / gloss lamination" },
      { label: "Logo method", value: "Hot foil, emboss / deboss, screen or digital print; Pantone-matched colours on request" },
      { label: "Dimensions", value: "Made to your product dimensions — confirm internal clearance and finished outside size separately in the quotation" },
      { label: "Protection options", value: "Check retention and removal with the actual contents. Agree evidence and tests for any claimed treatment or transit protection before bulk approval" },
      { label: "MOQ", value: "200 pcs per product / per component of a set" },
      { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
    ],
    faqs: [
      {
        q: "What should I send for a custom perfume box quote?",
        a: "Send bottle dimensions, bottle weight, item count, preferred opening and artwork. Ask for the proposed box structure, insert material and branding method to be itemized in the quotation, and check the fit and opening with your bottle in an approved sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "Do you also make cologne packaging?",
        a: "Yes. Cologne bottles are packed in the same rigid structures as perfume — lift-off lid, drawer or magnetic flip-top — built around your bottle dimensions, or in textile gift bags sized to the bottle. Order the box, the bag, or the coordinated set; terms are the same either way, a 200-piece minimum per component and 15–20 day production after sample approval and payment receipt.",
      },
      {
        q: "Can you package reed diffusers?",
        a: "Yes. A reed diffuser set can ship in a rigid box with a fitted insert for the glass vessel and a compartment for the reeds, in kraft or textile bags, or as part of a coordinated set. The vessel-fit checks are the same as for candle boxes; share the packed dimensions and vessel weight in your enquiry.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Payment is by T/T (bank transfer) or PayPal. Smaller orders are paid in full; larger orders can be paid with a 50% deposit and the 50% balance before shipment. Sample fees are paid in advance.",
      },
      {
        q: "Are tooling costs charged separately?",
        a: "Yes, on the first order: foil stamping plates, printing plates and cutting dies are charged separately — a cutting die costs USD 35–65 depending on the design. Repeat orders of the same design carry no tooling charge.",
      },
    ],
    customizationOptions: [
      "Provide bottle dimensions, weight and count",
      "Share preferred opening and branding reference",
      "Specify bottle placement and insert requirements",
      "Confirm materials and finishes in quotation",
    ],
  },
  {
    slug: "custom-perfume-sample-card-boxes",
    name: "Custom Perfume Sample Cards",
    keyFacts: [
      "Minimum order: 500 pieces",
      "Custom samples: made in 3–5 days — USD 30 plus USD 25 shipping (sample fee deductible against your confirmed first order); free stock samples — USD 25 shipping only, delivered in 4–7 days",
      "Production: typically 15–20 days after sample approval and payment; confirmed by order",
      "Shipping: from Shanghai or Shenzhen, by sea or air; DDP quoted on request",
      "Payment: T/T or PayPal",
      "Card and box formats are specified to your sample vials and confirmed on a physical sample",
    ],
    category: "Sampling Cards",
    shortDesc:
      "Printed perfume sampling cards; share vial or sachet dimensions, attachment method and artwork for a quote.",
    description:
      "This page covers printed perfume sample cards, not rigid perfume gift boxes. Send the vial or sachet dimensions, number of samples per card, proposed attachment method and artwork. Card stock, print method, attachment and finished size need confirmation in the quotation and approved sample. Orders start at 500 pieces. Typical production takes 15–20 days after sample approval and payment receipt; shipping time is separate. Product photography is pending.",
    intro:
      "Printed perfume sample cards — not rigid perfume gift boxes. Send the vial or sachet dimensions, the number of samples per card, your proposed attachment method and artwork; card stock, print method, attachment and finished size are confirmed in the quotation and approved sample. Orders start at 500 pieces.",
    image: "/images/products/custom-perfume-sample-card-boxes/custom-perfume-sample-card-boxes-hero.webp",
    gallery: [
      "/images/products/custom-perfume-sample-card-boxes/custom-perfume-sample-card-boxes-hero.webp",
      "/images/products/custom-perfume-sample-card-boxes/custom-perfume-sample-card-boxes-detail-01.webp",
      "/images/products/custom-perfume-sample-card-boxes/custom-perfume-sample-card-boxes-detail-02.webp",
      "/images/products/custom-perfume-sample-card-boxes/custom-perfume-sample-card-boxes-detail-03.webp",
      "/images/products/custom-perfume-sample-card-boxes/custom-perfume-sample-card-boxes-detail-04.webp",
      "/images/products/custom-perfume-sample-card-boxes/custom-perfume-sample-card-boxes-detail-05.webp",
    ],
    galleryRatio: "1 / 1",
    descriptionImage: "/images/products/custom-perfume-sample-card-boxes/custom-perfume-sample-card-boxes-description.webp",
    descriptionImageRatio: "1 / 1",
    customizeImage: "/images/products/custom-perfume-sample-card-boxes/custom-perfume-sample-card-boxes-customize.webp",
    customizeImageRatio: "1 / 1",
    materials: "Card stock and sample attachment to confirm in quotation and sample",
    moq: "500 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Fragrance", "Beauty", "Gift"],
    features: [
      {
        title: "Artwork Brief",
        desc: "Share print-ready artwork and required information; confirm print area and method in the quote.",
      },
      {
        title: "Sized to Your Sample Count",
        desc: "State vial or sachet count and dimensions to review a suitable layout.",
      },
      {
        title: "Attachment Review",
        desc: "Confirm how each sample attaches and whether the finished pack meets your mailing requirements.",
      },
      {
        title: "Pairs with Gift Boxes",
        desc: "Discuss card and gift box requirements as separate components if both are needed.",
      },
    ],
    specs: [
      { label: "Format", value: "Printed sample card; attachment to confirm" },
      { label: "Sample count", value: "Custom — single to multi-scent layouts" },
      { label: "Card size", value: "Made to your spec" },
      { label: "Print", value: "Confirm artwork, stock and print method" },
      { label: "MOQ", value: "500 pcs" },
      { label: "Production", value: "15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt; shipping separate" },
    ],
    faqs: [
      {
        q: "What should I send for a perfume sample card quote?",
        a: "Send the vial or sachet dimensions, the number of samples per card (single to multi-scent layouts), your proposed attachment method and artwork. Card stock, print method, attachment and finished size are confirmed in the quotation and approved sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Payment is by T/T (bank transfer) or PayPal. Smaller orders are paid in full; larger orders can be paid with a 50% deposit and the 50% balance before shipment. Sample fees are paid in advance.",
      },
      {
        q: "Are tooling costs charged separately?",
        a: "Yes, on the first order: foil stamping plates, printing plates and cutting dies are charged separately — a cutting die costs USD 35–65 depending on the design. Repeat orders of the same design carry no tooling charge.",
      },
    ],
    customizationOptions: [
      "Card sizes and sample-count layouts",
      "Provide artwork and print requirements",
      "Specify sample format and attachment method",
      "Discuss matching gift boxes as a separate component",
    ],
  },
  {
    slug: "custom-press-on-nail-boxes",
    name: "Custom Press-on Nail Boxes",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Sized to your nail sets and trays; the box holds trays or tips securely for direct and retail sales.",
    ],
    category: "Boxes",
    shortDesc:
      "Custom press-on nail packaging boxes — sized to your nail sets and trays, with your logo from the first run.",
    description:
      "Custom press-on nail packaging for nail brands selling direct and at retail. Press-on sets live or die on presentation — the box holds the nail trays or tips securely, shows the shade and size system, and carries your brand at first sight. Boxes are made to your set format: single-set sleeves, multi-size kits or wholesale display packs, with fitted inserts that keep every tray in place. Your logo is printed, foil-stamped or embossed on the wrap. MOQ from 200 pieces — send your tray dimensions and set count for a quote. Request a stock sample to judge the board quality.",
    intro:
      "Custom press-on nail boxes for nail brands selling direct and at retail. The box holds nail trays or tips securely, shows the shade and size system, and carries your brand at first sight — single-set sleeves and multi-size kits made to your set format.",
    image: "/images/products/custom-press-on-nail-boxes/custom-press-on-nail-boxes-hero.webp",
    gallery: [
      "/images/products/custom-press-on-nail-boxes/custom-press-on-nail-boxes-hero.webp",
      "/images/products/custom-press-on-nail-boxes/custom-press-on-nail-boxes-detail-01.webp",
      "/images/products/custom-press-on-nail-boxes/custom-press-on-nail-boxes-detail-02.webp",
      "/images/products/custom-press-on-nail-boxes/custom-press-on-nail-boxes-detail-03.webp",
      "/images/products/custom-press-on-nail-boxes/custom-press-on-nail-boxes-detail-04.webp",
      "/images/products/custom-press-on-nail-boxes/custom-press-on-nail-boxes-detail-05.webp",
    ],
    descriptionImage: "/images/products/custom-press-on-nail-boxes/custom-press-on-nail-boxes-description.webp",
    customizeImage: "/images/products/custom-press-on-nail-boxes/custom-press-on-nail-boxes-customize.webp",
    materials: "Rigid paperboard with custom printed wrap, fitted tray inserts",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Beauty", "Gift"],
    features: [
      {
        title: "Sized to Your Set Format",
        desc: "Single-set sleeves, multi-size kits and wholesale display packs — built around your trays.",
      },
      {
        title: "Fitted Tray Inserts",
        desc: "Inserts cut to hold nail trays, tips and accessories in place in transit and on shelf.",
      },
      {
        title: "Shade-Forward Branding",
        desc: "Full-colour print, foil and embossing that show the shade system and carry the brand.",
      },
      {
        title: "Retail and DTC Ready",
        desc: "Structures that work on a retail shelf and in an e-commerce mailer alike.",
      },
    ],
    specs: [
      { label: "Dimensions", value: "Made to your nail set and trays" },
      { label: "Insert", value: "Fitted tray inserts, custom layouts" },
      { label: "Surface Finish", value: "Matte / glossy / foil stamping / spot UV" },
      { label: "MOQ", value: "200 pcs" },
    ],
    faqs: [
      {
        q: "What should I send for a press-on nail box quote?",
        a: "Send your nail set format and tray dimensions, the number of sets per box, preferred format — single-set sleeve or multi-size kit — insert layout needs, finish and artwork. Dimensions and the fitted tray insert are confirmed in the quotation and sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Payment is by T/T (bank transfer) or PayPal. Smaller orders are paid in full; larger orders can be paid with a 50% deposit and the 50% balance before shipment. Sample fees are paid in advance.",
      },
      {
        q: "Are tooling costs charged separately?",
        a: "Yes, on the first order: foil stamping plates, printing plates and cutting dies are charged separately — a cutting die costs USD 35–65 depending on the design. Repeat orders of the same design carry no tooling charge.",
      },
    ],
    customizationOptions: [
      "Custom sizes for any set or kit format",
      "Full-colour print, foil or embossed logo",
      "Insert layouts tailored to your trays",
      "Wholesale display pack formats",
    ],
  },
  {
    slug: "custom-hair-extension-boxes",
    name: "Custom Hair Extension Boxes",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Built around your packed bundle dimensions and item count; identification labels for length and shade are part of the specification.",
    ],
    category: "Boxes",
    shortDesc: "Custom hair extension boxes for hair brands and salons, from 200 pieces. Share packed bundle dimensions, item count, identification labels and artwork to review the proposed box and insert.",
    description: "Start with the hair products as packed, including ties, cards and accessories. State item count, orientation and packed dimensions. Request a sleeve, drawer or magnetic opening for feasibility review. Confirm usable internal space, insert contact, closure and removal on a loaded sample. Provide length and shade identification separately from logo artwork, with quantities for each version confirmed in the written quotation.",
    intro: "Custom hair extension boxes for hair brands and salons, from 200 pieces. Share packed bundle dimensions, item count, identification labels and artwork to review the proposed box and insert.",
    image:
      "/images/products/custom-hair-extension-boxes/custom-hair-extension-boxes-hero.webp",
    gallery: [
      "/images/products/custom-hair-extension-boxes/custom-hair-extension-boxes-hero.webp",
      "/images/products/custom-hair-extension-boxes/custom-hair-extension-boxes-detail-01.webp",
      "/images/products/custom-hair-extension-boxes/custom-hair-extension-boxes-detail-03.webp",
      "/images/products/custom-hair-extension-boxes/custom-hair-extension-boxes-detail-02.webp",
      "/images/products/custom-hair-extension-boxes/custom-hair-extension-boxes-detail-04.webp",
    ],
    descriptionImage:
      "/images/products/custom-hair-extension-boxes/custom-hair-extension-boxes-description.webp",
    customizeImage:
      "/images/products/custom-hair-extension-boxes/custom-hair-extension-boxes-customize.webp",
    descriptionImageRatio: "1 / 1",
    customizeImageRatio: "1 / 1",
    materials: "Board, wrap and insert to confirm in the quotation and approved sample",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Hair & Wig", "Beauty", "Gift"],
    features: [
      { title: "Packed bundle arrangement", desc: "Identify item count, accessories, orientation and measured packed dimensions." },
      { title: "Insert contact and removal", desc: "Review support, contact and removal on a loaded sample." },
      { title: "Length and shade identification", desc: "Supply the identification layout and label visibility requirements." },
      { title: "Artwork and quantities", desc: "Provide logo files and quantities by version for the written quotation." },
    ],
    specs: [
      { label: "Packed contents", value: "Product type, count and accessories to confirm" },
      { label: "Dimensions", value: "Packed dimensions and proposed usable internal space to confirm" },
      { label: "Opening and insert", value: "Requested format and retention to confirm on sample" },
      { label: "Materials and branding", value: "Board, wrap, insert and artwork to confirm" },
      { label: "MOQ", value: "200 pieces; version allocation confirmed in writing" },
    ],
    faqs: [
      {
        q: "What should I send for a hair extension box quote?",
        a: "Send your bundle format and dimensions, the number of bundles per box, preferred structure — sleeve, drawer or magnetic flip-top — insert needs, finish (matte, glossy, foil stamping or spot UV), artwork and quantity. Dimensions and the fitted insert are confirmed in the quotation and sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Payment is by T/T (bank transfer) or PayPal. Smaller orders are paid in full; larger orders can be paid with a 50% deposit and the 50% balance before shipment. Sample fees are paid in advance.",
      },
      {
        q: "Are tooling costs charged separately?",
        a: "Yes, on the first order: foil stamping plates, printing plates and cutting dies are charged separately — a cutting die costs USD 35–65 depending on the design. Repeat orders of the same design carry no tooling charge.",
      },
    ],
    customizationOptions: [
      "Custom sizes for any bundle count",
      "Full-colour print, foil or embossed logo",
      "Insert layouts for wefts and accessories",
      "Matched programs with satin wig bags",
    ],
  },
  {
    slug: "custom-watch-boxes",
    name: "Custom Watch Boxes",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Made to your watch case dimensions, with the insert, cushion and logo finish confirmed on a physical sample",
    ],
    category: "Boxes",
    shortDesc:
      "Custom watch boxes with fitted watch pillow inserts — single and multi-watch formats for retail and gifting.",
    description:
      "Custom watch boxes for watch brands, strap makers and gifting programs. Discuss a rigid box, wrap and watch pillow for single-watch or multi-watch presentation. Share the watch case dimensions, closed-strap size, accessories and number of watches per box so the proposed layout can be checked on a loaded sample. Confirm the wrap, decoration and any transit checks for the complete shipping pack before bulk production. MOQ from 200 pieces. Request a stock sample to judge the board and finish.",
    intro:
      "Custom watch boxes for watch brands, strap makers and gifting programs. Rigid two-piece, drawer or magnetic flip-top structures with fitted watch pillows — share the watch case dimensions, closed-strap size, accessories and number of watches per box so the layout can be checked on a loaded sample.",
    image: "/images/products/custom-watch-boxes/custom-watch-boxes-hero.webp",
    gallery: [
      "/images/products/custom-watch-boxes/custom-watch-boxes-hero.webp",
      "/images/products/custom-watch-boxes/custom-watch-boxes-detail-01.webp",
      "/images/products/custom-watch-boxes/custom-watch-boxes-detail-02.webp",
      "/images/products/custom-watch-boxes/custom-watch-boxes-detail-03.webp",
      "/images/products/custom-watch-boxes/custom-watch-boxes-detail-04.webp",
      "/images/products/custom-watch-boxes/custom-watch-boxes-detail-05.webp",
    ],
    descriptionImage:
      "/images/products/custom-watch-boxes/custom-watch-boxes-structure.webp",
    customizeImage:
      "/images/products/custom-watch-boxes/custom-watch-boxes-quality.webp",
    materials: "Rigid paperboard or faux leather wrap, watch pillow inserts",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Gift"],
    features: [
      {
        title: "Fitted Watch Pillows",
        desc: "Review the proposed pillow and covering with the actual watch; check contact, movement and removal on a loaded sample.",
      },
      {
        title: "Single to Multi-Watch",
        desc: "One-watch presentation boxes through multi-bay cases for collectors and sets.",
      },
      {
        title: "Premium Wrap Options",
        desc: "Discuss matte art paper, textured wraps or faux leather, then confirm the suitable foil or emboss method for the selected wrap and artwork.",
      },
      {
        title: "Retail and Gift Ready",
        desc: "Specify the presentation box for retail or gifting, then assess the complete shipping pack for the intended route.",
      },
    ],
    specs: [
      { label: "Structures", value: "Two-piece lift-off / drawer / magnetic flip-top" },
      { label: "Insert", value: "Fitted watch pillows, velvet or satin covered" },
      { label: "Wrap", value: "Art paper / textured wrap / faux leather" },
      { label: "Surface Finish", value: "Matte / glossy / foil stamping / embossing" },
      { label: "MOQ", value: "200 pcs" },
    ],
    faqs: [
      {
        q: "What should I send for a watch box quote?",
        a: "Share the watch case dimensions, closed-strap size, any accessories and the number of watches per box. Choose the structure — two-piece lift-off, drawer or magnetic flip-top — wrap and finish; the proposed layout is checked on a loaded sample before production.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Payment is by T/T (bank transfer) or PayPal. Smaller orders are paid in full; larger orders can be paid with a 50% deposit and the 50% balance before shipment. Sample fees are paid in advance.",
      },
      {
        q: "Are tooling costs charged separately?",
        a: "Yes, on the first order: foil stamping plates, printing plates and cutting dies are charged separately — a cutting die costs USD 35–65 depending on the design. Repeat orders of the same design carry no tooling charge.",
      },
    ],
    customizationOptions: [
      "Single- and multi-watch layouts",
      "Pillow materials and colours to your spec",
      "Foil, emboss and full-print branding",
      "Matched pouch programs for the after-sale",
    ],
  },
  {
    slug: "custom-velvet-pouches",
    name: "Custom Velvet & Suede Pouches",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Styles: drawstring, flap, envelope and zipper; made to your colour, size and logo. Can be colour-matched with ELAPACK rigid boxes for a box-plus-pouch set.",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Soft velvet and microsuede pouches in drawstring, flap, envelope and zipper styles — your colour, size and logo.",
    description:
      "Custom velvet pouches for programs that want a plush, gift-ready feel at first touch. The dense velvet pile cushions jewelry, eyewear and small luxury goods, and the same pouch carries brands through retail, gifting and unboxing moments. Choose your closure — drawstring, flap, envelope or zipper — your Pantone-matched velvet colour, and your logo silkscreened, hot-stamped or woven into a label. Custom sizing is reviewed against the product and construction, from small gift pouches to larger presentation bags. Orders start at 200 pieces. Typical production takes 15–20 days after sample approval and payment receipt; shipping time is quoted separately. Velvet colour is reviewed against the approved sample before bulk. A custom sample (USD 30 plus USD 25 shipping, 3–5 days) settles pile direction, shade and logo hand before the production order — the cheapest way to see the exact fabric your program will carry.\n\nTwo fabrics share this page. Velvet has a deeper pile with a soft sheen; microsuede is matte, with a fine, smooth hand. The gallery shows microsuede drawstring pouches; the photo below shows velvet drawstring pouches beside microfiber envelope pouches. If you are choosing between them, sample both with your product inside.",
    intro:
      "Custom velvet and suede (microsuede) pouches for jewelry, eyewear and small gifts. Choose a drawstring, flap, envelope or zipper closure, match the velvet to your Pantone colour, and add your logo by silkscreen, hot stamp or woven label. MOQ 200 pcs. Custom samples ship in 3–5 days.",
    image:
      "/images/products/custom-velvet-pouches/custom-velvet-pouches-hero.webp",
    gallery: [
      "/images/products/custom-velvet-pouches/custom-velvet-pouches-hero.webp",
      "/images/products/custom-velvet-pouches/custom-velvet-pouches-detail-01.webp",
      "/images/products/custom-velvet-pouches/custom-velvet-pouches-detail-02.webp",
      "/images/products/custom-velvet-pouches/custom-velvet-pouches-detail-03.webp",
      "/images/products/custom-velvet-pouches/custom-velvet-pouches-detail-04.webp",
      "/images/craft/fabric-comparison.webp",
    ],
    galleryRatio: "1 / 1",
    descriptionImage: "/images/scenes/velvet-microfiber-jewelry-pouches.webp",
    descriptionImageAlt: "Rose and caramel velvet drawstring pouches with an ELAPACK logo beside two microfiber envelope pouches holding gold hoop earrings",
    customizeImage:
      "/images/products/custom-velvet-pouches/custom-velvet-pouches-description.webp",
    customizeImageAlt: "Fourteen colours of microsuede drawstring pouches with a printed logo",
    descriptionImageRatio: "16 / 9",
    customizeImageRatio: "1 / 1",
    materials: "Velvet or microsuede; cord or satin ribbon drawstring",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Eyewear & Sunglasses", "Gift"],
    features: [
      {
        title: "Plush Velvet Protection",
        desc: "Dense velvet pile cushions jewelry, eyewear and small luxury goods against scratches.",
      },
      {
        title: "Four Closure Styles",
        desc: "Drawstring, flap, envelope or zipper — the closure that fits how the pouch is used.",
      },
      {
        title: "Full Color Range",
        desc: "Stock and Pantone-matched velvet colors for brand alignment.",
      },
      {
        title: "Custom Branding",
        desc: "Silkscreen printing, foil stamping or woven label stitched inside or outside.",
      },
    ],
    specs: [
      { label: "MOQ", value: "200 pcs per product" },
      { label: "Closures", value: "Drawstring, flap, envelope, zipper" },
      { label: "Logo", value: "Silkscreen, hot stamp, woven label" },
      { label: "Artwork files", value: "AI, PDF or PNG, with Pantone colour references" },
      { label: "Colour", value: "Pantone matching on request" },
      { label: "Size", value: "Standard sizes 8 × 10 cm, 10 × 12 cm and 12 × 15 cm. Custom sizes are made to your product dimensions" },
      { label: "Fabric weight", value: "Standard velvet runs 200–250 gsm — the weight most pouch programs use. For a thicker, more substantially cushioned hand, a heavier 280–300 gsm velvet is available. Confirm the weight in the quotation and on the approved sample" },
      { label: "Samples", value: "Stock sample free + USD 25 shipping (4–7 days). Custom sample USD 30 + USD 25 shipping (3–5 days)" },
      { label: "Production", value: "15–20 days (200–20,000 pcs); 30–35 days (20,000–50,000 pcs), after sample approval and payment" },
      { label: "Protection", value: "Check the loaded fit, seams, closure and material contact on a sample. Request material-specific evidence for any claimed protective treatment" },
      { label: "Set option", value: "Add a matching box, card or microfiber cleaning cloth to make a box + pouch set, MOQ 200 per component" },
    ],
    faqs: [
      {
        q: "Which fabric, closure and logo options can I choose for velvet pouches?",
        a: "Velvet fabric with drawstring, flap, envelope or zipper closure. Logo options are silkscreen, hot stamp or a woven label, with Pantone matching on request. Confirm the final fabric, pile direction and shade in the quotation and approved sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "Will a velvet pouch protect jewellery from scratches?",
        a: "The velvet surface is soft and non-abrasive, so it protects against contact scratches, dust and rubbing in storage and transit. It is a surface-protection fabric, not a rigid one — for impact protection the pouch is paired with a box or a fitted insert.",
      },
      {
        q: "Can I put more than one piece of jewellery in one pouch?",
        a: "You can, but pieces stored together can rub and chains can tangle. For multi-piece storage, ask for internal dividers or a larger format in the enquiry, or order one pouch per piece — most jewellery brands do the latter so each item is presented and stored separately. The arrangement is checked on the sample with your actual pieces.",
      },
      {
        q: "What are the standard sizes?",
        a: "Standard sizes are 8 × 10 cm, 10 × 12 cm and 12 × 15 cm. Custom sizes are made to your product dimensions, and MOQ stays 200.",
      },
      {
        q: "What artwork file do you need?",
        a: "AI, PDF or PNG. Send your logo file with your Pantone colour references in the enquiry, so the logo method — silkscreen, hot stamp or woven label — is quoted against the actual artwork.",
      },
      {
        q: "How do you control colour difference?",
        a: "Colour is reviewed against the approved sample before bulk. The standard acceptance for bulk production is a colour difference of ΔE ≤ 2.0 against the confirmed sample, grey scale grade 4.",
      },
      {
        q: "What affects the price?",
        a: "Size, velvet, closure, logo method and quantity.",
      },
    ],
    customizationOptions: [
      "Pantone velvet color matching",
      "Logo printing, foil or woven labels",
      "Drawstring, flap, envelope or zipper closure",
      "Custom sizes, MOQ unchanged",
    ],
  },
  {
    slug: "custom-cotton-pouches",
    name: "Custom Cotton Pouches & Bags",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Cotton pouches and bags; fabric weight, size and logo method are specified per project and checked on a sample",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Natural cotton pouches and bags — printable, gently protective, made to your size and logo.",
    description:
      "Custom cotton pouches and bags for brands that want a natural, honest carrier. Unbleached cotton has a soft hand feel that suits artisan, beauty, jewelry and favor programs alike, and the fabric takes water-based ink prints beautifully. Choose your style — drawstring, flap, envelope or zipper — in sizes reviewed against your product, from small jewelry and cosmetics pouches to larger gift bags, with your logo printed or woven in. Made to order, with materials, dimensions and finishes confirmed in your quote.\n\nLogo methods on cotton: silkscreen is the usual choice for one- to three-colour logos and larger areas, in water-based inks that sit in the weave. Full-colour digital print covers multi-colour or photographic artwork that silkscreen cannot hold. Hot stamp (foil) gives a metallic or matte foil edge for small, simple marks — very fine lines can break on coarse cotton, so we check them on the sample. A woven label is sewn into the seam or the front as a brand tag that does not fade. Embroidery gives a raised, stitched finish for small logos where texture suits the brand. Send vector artwork (AI, EPS or PDF); the method is confirmed on a physical sample before production.\n\nCommon starting sizes: 7 × 9 or 8 × 10 cm for rings, earrings and small jewelry; 10 × 12 cm for jewelry and bracelets; 12 × 15 or 15 × 20 cm for necklaces, sunglasses and cosmetics; 16 × 23 cm and up for scarves, socks and folded garments. Every pouch is made to your product, so treat these as starting points, not stock sizes — measure the product (plus any box inside the pouch) and add room for the closure: a drawstring needs extra height for the channel; a flap or zip needs less.\n\nClosure and base variants: the drawstring is the standard closure — a braided cotton cord through a turned-over channel, with a toggle on request. The cord can exit through a single centre grommet, which gathers the top to one point, or twin side grommets, which close faster and keep the top edge flatter when the pouch is full. A satin or grosgrain ribbon lifts the pouch into gift presentation, and a printed tape doubles as a brand panel when the pouch body is too small for a legible mark. A flat pouch packs smallest; a bottom gusset gives it depth to stand and hold a boxed item. Confirm the closure and base in the quotation — they are specified before the print method is chosen.\n\nSizing the pouch: size from the product, not from a stock list. As a starting rule, add roughly 10–15 mm of slack on each side so the drawstring closes over the contents rather than around them, and remember the channel takes 15–20 mm of turned fabric out of the usable height — quote the internal dimensions, not the flat size. A tall narrow pouch closes more securely than a wide shallow one. A 30–50 mm bottom gusset gives the pouch a base and lets it hold a boxed or cylindrical item. These are starting rules; the finished size is confirmed against your product and sample.\n\nWhere the pouch fits: jewellery and small accessories, where it protects the piece in transit and then becomes the presentation; candles and soaps, as a single unit inside a rigid box or the outer presentation for a small batch; apparel add-ons, where a folded garment or spare part goes into the pouch inside the main carton so the brand appears twice; hotel and spa programmes, for slippers, robe ties or small gift packs at high piece counts; and marketing giveaways, where it is the cheapest branded item in the bag family and ships in leftover carton space. A drawstring pouch is a second touchpoint, not a carrier — it holds a light product, and a heavy product belongs in a gusseted pouch in a heavier cloth, or in a rigid box.",
    intro:
      "Custom cotton pouches and bags in unbleached cotton with a soft, natural hand feel. Choose drawstring, flap, envelope or zipper styles in sizes reviewed against your product — from small jewelry and cosmetics pouches to larger gift bags — with your logo printed in water-based inks.",
    image: "/images/products/custom-cotton-pouches/custom-cotton-pouches-hero.webp",
    gallery: [
      "/images/products/custom-cotton-pouches/custom-cotton-pouches-detail-01.webp",
      "/images/products/custom-cotton-pouches/custom-cotton-pouches-detail-02.webp",
      "/images/products/custom-cotton-pouches/custom-cotton-pouches-detail-03.webp",
      "/images/products/custom-cotton-pouches/custom-cotton-pouches-detail-04.webp",
      "/images/products/custom-cotton-pouches/custom-cotton-pouches-detail-05.webp",
    ],
    galleryRatio: "1 / 1",
    customizeImage:
      "/images/products/custom-cotton-pouches/custom-cotton-pouches-logo-methods.webp",
    descriptionImage:
      "/images/products/custom-cotton-pouches/custom-cotton-pouches-fabrics.webp",
    descriptionImageRatio: "16 / 9",
    customizeImageRatio: "3 / 2",
    materials: "Natural cotton, cotton cord",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Beauty", "Gift"],
    features: [
      {
        title: "Cotton Fabric",
        desc: "Unbleached cotton fabric with a soft, natural hand feel.",
      },
      {
        title: "Prints Beautifully",
        desc: "Single to multi-color prints with water-based inks.",
      },
      {
        title: "Gentle Protection",
        desc: "Soft texture that protects finishes without abrading.",
      },
      {
        title: "Beauty & Favor Ready",
        desc: "A natural fit for cosmetics, favors, retail and gifting programs.",
      },
    ],
    specs: [
      { label: "Fabric options", value: "Cotton: confirm fibre composition, fabric construction, colour and finish in the quotation and approved sample" },
      { label: "Closure options", value: "Drawstring, flap, envelope or zipper; string types confirmed in quotation" },
      { label: "Size", value: "Made to your product dimensions — confirm finished size in the quotation" },
      { label: "Logo method", value: "Silkscreen, digital print, hot stamp, woven label or embroidery; Pantone matching on request" },
      { label: "Protection", value: "Check the loaded fit, seams, closure and material contact on a sample. Request material-specific evidence for any claimed protective treatment" },
      { label: "Set option", value: "Add a matching box, card or microfiber cleaning cloth to make a box + pouch set, MOQ 200 per component" },
      { label: "MOQ", value: "200 pcs per product / per component of a set" },
      { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
      { label: "Delivery to the US", value: "Sea or air from Shanghai or Shenzhen; DDP quoted on request, so duties and customs clearance are handled before arrival; payment by T/T or PayPal. Delivery takes about 8–12 days by air or 15–20 days by sea." },
    ],
    faqs: [
      {
        q: "What should I send for a cotton pouch quote?",
        a: "Send your product dimensions, preferred style — drawstring, flap, envelope or zipper — fabric choice, logo artwork and quantity. The finished size, string type and logo method (silkscreen, hot stamp or woven label) are confirmed in the quotation.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "Are cotton pouches suitable for printed logos?",
        a: "Yes. Cotton's smooth surface prints crisply, and embroidery is also available for a textured mark. Send a vector artwork file (AI, EPS or PDF) with the logo size and position you want; the print is approved on the physical sample before production.",
      },
      {
        q: "Drawstring or zip — which closure should I choose?",
        a: "Drawstring is fastest to open and close, forgiving on size, and the standard for storage and gift pouches. A zip gives a flatter, fully enclosed pack, better for travel formats and items that must stay grouped. Choose by how the pouch will be used daily: frequent opening favours drawstring, tidy flat storage favours zip. Both are sampled before production.",
      },
      {
        q: "Can you print cotton pouches in the USA?",
        a: "We manufacture in China and ship to US brands, with DDP delivery quoted on request. If you need US-made pouches, we are not the right supplier; if you need custom sizes and logos from 200 pieces with landed-cost pricing, ask for a DDP quote.",
      },
      {
        q: "Is silkscreen or hot stamp better on cotton?",
        a: "Silkscreen is the usual choice for one- to three-colour logos and larger areas. Hot stamp gives a metallic, premium look but works best on small, simple marks, because cotton's texture can break very fine lines. We confirm which one holds up on a sample before production.",
      },
    ],
    customizationOptions: [
      "Water-based ink printing",
      "Natural, bleached or dyed cotton",
      "Custom sizes and drawcord colors",
      "Drawstring, flap, envelope or zipper closure",
      "Woven label and embroidery logo options",
    ],
  },
  {
    slug: "custom-cotton-envelope-pouches",
    name: "Custom Cotton Envelope Pouches",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Envelope-style cotton pouches with a flap closure; fabric, size and logo method are confirmed on a sample",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Cotton envelope pouches with flap-snap, flat-pocket and zip-envelope styles — a workhorse carrier for jewelry, wigs and beauty.",
    description:
      "The cotton envelope pouch is one of our most-run pouch programs: a structured cotton carrier with an envelope flap, made in many styles and custom sizes for jewelry, wigs and hair, and beauty lines. Three style families cover the uses — the flap-and-snap envelope that closes with one hand and gifts beautifully, the flat open pocket for inserts and slip cases, and the zip envelope that secures contents for travel and retail. Natural unbleached cotton takes water-based ink prints and woven labels well, and every size is made to your product. MOQ from 200 pieces; request a stock sample to feel the weave.",
    image:
      "/images/products/custom-cotton-envelope-pouches/custom-cotton-envelope-pouches-detail-06.webp",
    gallery: [
      "/images/products/custom-cotton-envelope-pouches/custom-cotton-envelope-pouches-detail-06.webp",
      "/images/products/custom-cotton-envelope-pouches/custom-cotton-envelope-pouches-detail-01.webp",
      "/images/products/custom-cotton-envelope-pouches/custom-cotton-envelope-pouches-hero.webp",
      "/images/products/custom-cotton-envelope-pouches/custom-cotton-envelope-pouches-detail-03.webp",
      "/images/products/custom-cotton-envelope-pouches/custom-cotton-envelope-pouches-detail-04.webp",
      "/images/products/custom-cotton-envelope-pouches/custom-cotton-envelope-pouches-detail-05.webp",
    ],
    galleryRatio: "1 / 1",
    descriptionImage:
      "/images/products/custom-cotton-envelope-pouches/custom-cotton-envelope-pouches-description.webp",
    customizeImage:
      "/images/products/custom-cotton-envelope-pouches/custom-cotton-envelope-pouches-customize.webp",
    infoImage:
      "/images/products/custom-cotton-envelope-pouches/custom-cotton-envelope-pouches-info.webp",
    descriptionImageRatio: "1 / 1",
    customizeImageRatio: "1 / 1",
    infoImageRatio: "1 / 1",
    materials: "Natural cotton, snap or zipper closure",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Hair & Wig", "Beauty"],
    features: [
      {
        title: "Envelope Flap with Snap",
        desc: "The signature style — a structured flap that closes with one hand and gifts beautifully.",
      },
      {
        title: "Flat Pocket & Zip Envelope",
        desc: "Open flat pockets for inserts and slip cases; zip envelopes that secure contents for travel.",
      },
      {
        title: "Custom Sizes Across Lines",
        desc: "Small jewelry envelopes through wig and beauty formats — made to your product, MOQ unchanged.",
      },
      {
        title: "Prints & Labels",
        desc: "Water-based ink prints, woven labels and heat transfers sit well on the natural weave.",
      },
    ],
    specs: [
      { label: "Styles", value: "Envelope flap (snap) / flat pocket / zip envelope" },
      { label: "Dimensions", value: "Made to your size" },
      { label: "Fabric", value: "Natural, bleached or dyed cotton" },
      { label: "Closure", value: "Snap / open pocket / zipper" },
      { label: "MOQ", value: "200 pcs" },
    ],
    faqs: [
      {
        q: "Which cotton envelope pouch styles are available?",
        a: "Three style families: the envelope flap with snap closure, the flat open pocket for inserts and slip cases, and the zip envelope for travel and storage. All are made to your size in natural, bleached or dyed cotton.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
    ],
    customizationOptions: [
      "Flap, flat-pocket and zip-envelope styles",
      "Custom sizes for jewelry, wigs and beauty",
      "Water-based ink printing or woven labels",
      "Natural, bleached or dyed cotton",
    ],
  },
  {
    slug: "velvet-necklace-display",
    name: "Velvet Necklace Display Stands",
    keyFacts: [
      "Minimum order: confirmed per project in the quotation — displays are quoted to the specified set, sizes and materials",
      "Custom samples: made in 3–5 days — USD 30 plus USD 25 shipping (sample fee deductible against your confirmed first order); free stock samples — USD 25 shipping only, delivered in 4–7 days",
      "Production: typically 15–20 days after sample approval and payment; confirmed by order",
      "Shipping: from Shanghai or Shenzhen, by sea or air; DDP quoted on request",
      "Payment: T/T or PayPal",
      "Stands are specified to your assortment — height, presentation and branding are confirmed in the quotation",
    ],
    category: "Retail Display Props",
    shortDesc: "Necklace display stands for wholesale retail projects. Discuss height, presentation and branding for your assortment.",
    description: "Planning wholesale necklace displays? Share the chain lengths, pendant dimensions, available counter space, preferred presentation and quantity. Confirm the proposed height, base footprint, covering and logo options in your quotation, then review the sample with your jewellery.",
    intro:
      "Wholesale necklace display stands planned around your jewellery. Share the chain lengths, pendant dimensions, available counter space, preferred presentation and quantity; the proposed height, base footprint, covering and logo options are confirmed in the quotation and reviewed on a sample with your jewellery.",
    image: "/images/products/velvet-necklace-display/velvet-necklace-display-hero.webp",
    gallery: [
      "/images/products/velvet-necklace-display/velvet-necklace-display-hero.webp",
      "/images/products/velvet-necklace-display/velvet-necklace-display-detail-01.webp",
      "/images/products/velvet-necklace-display/velvet-necklace-display-detail-02.webp",
      "/images/products/velvet-necklace-display/velvet-necklace-display-detail-03.webp",
      "/images/products/velvet-necklace-display/velvet-necklace-display-detail-04.webp",
      "/images/products/velvet-necklace-display/velvet-necklace-display-detail-05.webp",
      "/images/products/velvet-necklace-display/velvet-necklace-display-detail-06.webp",
    ],
    galleryRatio: "1 / 1",
    descriptionImage: "/images/products/velvet-necklace-display/velvet-necklace-display-description.webp",
    descriptionImageRatio: "1 / 1",
    customizeImage: "/images/products/velvet-necklace-display/velvet-necklace-display-customize.webp",
    customizeImageRatio: "1 / 1",
    materials: "Materials to confirm in the quotation and sample",
    moq: "Per project",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Fashion"],
    features: [
      { title: "Necklace Fit", desc: "Share chain length and pendant dimensions, then check their presentation on the proposed stand." },
      { title: "Display Space", desc: "Measure the available counter or showcase height and footprint before selecting a stand." },
      { title: "Covering and Base", desc: "Review the proposed covering and base footprint in the quotation and on a sample." },
      { title: "Logo Placement", desc: "Send artwork and your preferred placement; confirm the proposed method before production." }
    ],
    specs: [
      { label: "Necklace Fit", value: "Confirm for the proposed order" },
      { label: "Display Space", value: "Confirm for the proposed order" },
      { label: "Covering and Base", value: "Confirm for the proposed order" },
      { label: "Logo Placement", value: "Confirm for the proposed order" }
    ],
    faqs: [
      {
        q: "What should I confirm before approving a necklace display stand?",
        a: "Confirm the usable presentation area and fit with chain lengths and pendant dimensions. Agree covering, base stability and any logo with representative jewellery in place.",
      },
      {
        q: "How are materials and dimensions confirmed?",
        a: "Share the display task, space and preferences. Confirm construction, dimensions and contact surface in the quotation and sample.",
      },
      {
        q: "Can I review the proposed design?",
        a: "Ask which design preview is available for your project and confirm its scope. Review the physical sample before approving production.",
      },
      {
        q: "Can I request a sample?",
        a: "Stock samples are free when available, with USD 25 shipping and typical delivery of 4–7 days. Custom samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm availability and sample scope for your project.",
      },
      {
        q: "What is the production lead time?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Confirm the order schedule; shipping time is separate.",
      },
    ],
    customizationOptions: ["Confirm the proposed design, finish and branding in the quotation"],
  },
  {
    slug: "acrylic-earring-display",
    name: "Acrylic Earring Display Stands for Jewelry Retail",
    keyFacts: [
      "Minimum order: confirmed per project in the quotation — displays are quoted to the specified set, sizes and materials",
      "Custom samples: made in 3–5 days — USD 30 plus USD 25 shipping (sample fee deductible against your confirmed first order); free stock samples — USD 25 shipping only, delivered in 4–7 days",
      "Production: typically 15–20 days after sample approval and payment; confirmed by order",
      "Shipping: from Shanghai or Shenzhen, by sea or air; DDP quoted on request",
      "Payment: T/T or PayPal",
      "Layout and material are specified to your assortment and confirmed in the quotation",
    ],
    category: "Retail Display Props",
    shortDesc: "Earring display stands for retail projects. Discuss the layout and material for your assortment.",
    description: "For an earring display quote, list the earring styles, the number of pairs to present and any preferred layout. Check hole or slot placement, spacing, stand dimensions and the chosen material with a sample before approving production.",
    intro:
      "Custom earring displays built around your earring styles and pair count. Share the styles, number of pairs and preferred layout; hole or slot placement, spacing, stand dimensions and material are confirmed with a sample before production.",
    image: "/images/placeholder/product-coming-soon.svg",
    materials: "Materials to confirm in the quotation and sample",
    moq: "Per project",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Beauty"],
    features: [
      { title: "Earring Assortment", desc: "List the styles and number of pairs to be displayed, including dimensions of longer pieces." },
      { title: "Hole or Slot Layout", desc: "Review spacing and placement with representative earrings so pairs can be displayed and removed." },
      { title: "Stand and Material", desc: "Confirm the footprint, height and proposed material for the available display space." },
      { title: "Artwork and Quantity", desc: "Provide branding artwork and order quantity; confirm the proposed application method." }
    ],
    specs: [
      { label: "Earring Assortment", value: "Confirm for the proposed order" },
      { label: "Hole or Slot Layout", value: "Confirm for the proposed order" },
      { label: "Stand and Material", value: "Confirm for the proposed order" },
      { label: "Artwork and Quantity", value: "Confirm for the proposed order" }
    ],
    faqs: [
      {
        q: "How should I specify an earring display?",
        a: "List earring styles, number of pairs, desired layout and available display space. Review the proposed hole or slot positions and material with representative earrings.",
      },
      {
        q: "How are materials and dimensions confirmed?",
        a: "Share the display task, space and preferences. Confirm construction, dimensions and contact surface in the quotation and sample.",
      },
      {
        q: "Can I review the proposed design?",
        a: "Ask which design preview is available for your project and confirm its scope. Review the physical sample before approving production.",
      },
      {
        q: "Can I request a sample?",
        a: "Stock samples are free when available, with USD 25 shipping and typical delivery of 4–7 days. Custom samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm availability and sample scope for your project.",
      },
      {
        q: "What is the production lead time?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Confirm the order schedule; shipping time is separate.",
      },
    ],
    customizationOptions: ["Confirm the proposed design, finish and branding in the quotation"],
  },
  {
    slug: "kraft-paper-shopping-bag",
    name: "Custom Paper Gift Bags",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Paper gift bags: luxury 250 g white card with matte lamination, gold foil and cotton-silk rope handles, or eco 150 g natural kraft with one-colour flexo print and paper handles; reinforcement card at the handle joints",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Custom paper gift bags and shopping bags with your logo — luxury white card with foil and rope handles, or natural kraft with one-colour print, from 200 pieces.",
    intro:
      "Custom paper gift bags carry your brand out of the store, to the event and to the person receiving the gift. ELAPACK makes them in two builds — a luxury 250 g white card bag with matte lamination, gold foil and rope handles, and an eco 150 g natural kraft bag with one-colour print and paper handles — in four standard sizes or made to your product, from 200 pieces.",
    description:
      "Two builds cover most programmes. The luxury build is 250 g white card with matte lamination, a gold foil logo and soft cotton-silk rope handles — the bag for jewelry, beauty and gift counters. The eco build is 150 g natural kraft paper with a one-colour flexo print and twisted paper handles — the bag for high-volume retail and brands that want a plain, recyclable look. Specialty papers, ribbon handles, embossing and other colours are made on request.\n\nStandard sizes (length × gusset × height): small 12 × 6 × 16 cm for jewelry boxes, watch boxes and fragrance samples; medium 20 × 10 × 28 cm for cosmetic sets, scarves and light clothing; large 32 × 11 × 44 cm for A4 brochures, shoe boxes, heavier clothing and large gift sets; and a landscape 28 × 10 × 20 cm bag that carries a premium gift box flat. Any other size is made to your product.\n\nStrength where it matters: a reinforcement card is glued inside the top edge where the handles are attached, so the handles hold a 750 ml bottle or a heavy gift box without tearing out. Send the heaviest item the bag will carry, and test the loaded sample before approving production.\n\nHow ordering works: send the items the bag will carry, the size, the build and handle you want, your logo artwork (AI, PDF or PNG) and quantity. We send a written quotation within one business day and a free digital dieline preview. The custom sample costs USD 30 plus USD 25 shipping and is made in 3–5 days; production typically takes 15–20 days after sample approval and payment. Paper gift bags can be ordered with matching boxes, pouches and tissue paper as one set.",
    image: "/images/products/kraft-paper-shopping-bag/paper-gift-bag-hero.webp",
    gallery: [
      "/images/products/kraft-paper-shopping-bag/paper-gift-bag-hero.webp",
      "/images/carousel/kraft-bag.webp",
    ],
    galleryAlts: [
      "Cream white card paper gift bag with burgundy satin ribbon handles and a gold foil logo",
      "Natural kraft paper shopping bag with twisted paper handles and a printed logo",
    ],
    galleryRatio: "1 / 1",
    materials: "250 g white card with matte lamination, or 150 g natural kraft; specialty papers on request",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Fashion", "Beauty", "Jewelry", "Gift"],
    features: [
      {
        title: "Luxury or Eco Build",
        desc: "250 g white card with matte lamination and gold foil, or 150 g natural kraft with one-colour print.",
      },
      {
        title: "Four Standard Sizes",
        desc: "Small, medium, large and landscape, from 12 × 6 × 16 cm to 32 × 11 × 44 cm, or made to your product.",
      },
      {
        title: "Rope, Ribbon or Paper Handles",
        desc: "Cotton-silk rope for the luxury build, twisted paper for the eco build, ribbon on request.",
      },
      {
        title: "Reinforced Handle Joints",
        desc: "A reinforcement card at the handle joints so a 750 ml bottle or a heavy gift box can be carried safely.",
      },
    ],
    specs: [
      { label: "Luxury build", value: "250 g white card, matte lamination, gold foil logo, cotton-silk rope handles" },
      { label: "Eco build", value: "150 g natural kraft paper, one-colour flexo print, twisted paper handles" },
      { label: "Standard sizes (L × gusset × H)", value: "Small 12 × 6 × 16 cm; medium 20 × 10 × 28 cm; large 32 × 11 × 44 cm; landscape 28 × 10 × 20 cm; custom sizes included" },
      { label: "Handle joints", value: "Reinforcement card glued inside the top edge at the handles" },
      { label: "Options", value: "Specialty papers, ribbon handles, embossing, Pantone colours — on request" },
      { label: "Set option", value: "Add a matching box, pouch, tissue paper or ribbon, MOQ 200 per component" },
      { label: "MOQ", value: "200 pcs per design" },
      { label: "Sample & Production", value: "Custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
      { label: "Delivery to the US", value: "Sea or air from Shanghai or Shenzhen: about 8–12 days by air or 15–20 days by sea; DDP quoted on request" },
    ],
    faqs: [
      {
        q: "What sizes do your custom paper gift bags come in?",
        a: "Four standard sizes (length × gusset × height): small 12 × 6 × 16 cm, medium 20 × 10 × 28 cm, large 32 × 11 × 44 cm and a landscape 28 × 10 × 20 cm bag for gift boxes carried flat. Any other size is made to your product.",
      },
      {
        q: "What is the difference between the luxury and eco paper bags?",
        a: "The luxury bag is 250 g white card with matte lamination, a gold foil logo and cotton-silk rope handles. The eco bag is 150 g natural kraft with a one-colour print and twisted paper handles — lighter, simpler and suited to high volumes.",
      },
      {
        q: "Can a paper gift bag carry a bottle of wine?",
        a: "Yes, when it is built for it: we glue a reinforcement card at the handle joints so the handles hold a 750 ml bottle or a heavy gift box. Tell us the heaviest item, and test the loaded sample before production.",
      },
      {
        q: "What is the minimum order for custom paper gift bags?",
        a: "200 pieces per design, custom sizes included.",
      },
      {
        q: "Do you sell custom gift bags wholesale?",
        a: "Yes, as made-to-order wholesale runs: every bag is produced in your size, paper, handle and logo from 200 pieces per design, up to 50,000. We do not sell stock bags. Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 after sample approval and payment.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. A custom printed sample costs USD 30 plus USD 25 shipping and is made in 3–5 days, after a free digital dieline preview.",
      },
      {
        q: "Can you deliver custom paper bags to the US?",
        a: "Yes. We ship by air (about 8–12 days) or by sea (15–20 days) from Shanghai or Shenzhen, and quote DDP on request.",
      },
    ],
    customizationOptions: [
      "Luxury white card or eco kraft build",
      "Standard or custom size",
      "Rope, ribbon or paper handles",
      "Gold foil, embossing or one-colour print",
      "Matching box, pouch and tissue paper",
    ],
  },
  {
    slug: "stackable-jewelry-tray",
    name: "Stackable Jewelry Trays for Retail Display",
    keyFacts: [
      "Minimum order: confirmed per project in the quotation — displays are quoted to the specified set, sizes and materials",
      "Custom samples: made in 3–5 days — USD 30 plus USD 25 shipping (sample fee deductible against your confirmed first order); free stock samples — USD 25 shipping only, delivered in 4–7 days",
      "Production: typically 15–20 days after sample approval and payment; confirmed by order",
      "Shipping: from Shanghai or Shenzhen, by sea or air; DDP quoted on request",
      "Payment: T/T or PayPal",
      "Compartment layout, fixture fit and stacking interface are confirmed in the quotation",
    ],
    category: "Retail Display Props",
    shortDesc: "Jewelry display trays for wholesale projects. Confirm the compartment layout, fixture fit and stacking interface.",
    description: "For wholesale jewellery display trays, measure the inside of the showcase or drawer and list the jewellery dimensions and desired layout. Confirm external tray size, usable compartments, covering and any stacking interface on the proposed sample.",
    intro:
      "Wholesale jewellery display trays specified for your showcase or drawer. Measure the inside of the case and list the jewellery dimensions and desired layout; external tray size, usable compartments, covering and any stacking interface are confirmed on the proposed sample.",
    image: "/images/placeholder/product-coming-soon.svg",
    materials: "Materials to confirm in the quotation and sample",
    moq: "Per project",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Fashion"],
    features: [
      { title: "Fixture Fit", desc: "Measure the showcase or drawer interior and allow space to lift and remove the tray." },
      { title: "Compartment Layout", desc: "Provide jewellery dimensions and a preferred arrangement; check access with the loaded sample." },
      { title: "Contact Surface", desc: "Identify the proposed covering and check contact with the intended jewellery finish." },
      { title: "Stacking Interface", desc: "Review the proposed tray edges and base together; matching footprints alone do not prove a secure stack." }
    ],
    specs: [
      { label: "Fixture Fit", value: "Confirm for the proposed order" },
      { label: "Compartment Layout", value: "Confirm for the proposed order" },
      { label: "Contact Surface", value: "Confirm for the proposed order" },
      { label: "Stacking Interface", value: "Confirm for the proposed order" }
    ],
    faqs: [
      {
        q: "What information determines a usable tray layout?",
        a: "Measure the display area and list the pieces to be held. Tray dimensions, compartment layout, stacking and covering need confirmation against the intended furniture and jewellery.",
      },
      {
        q: "How are materials and dimensions confirmed?",
        a: "Share the display task, space and preferences. Confirm construction, dimensions and contact surface in the quotation and sample.",
      },
      {
        q: "Can I review the proposed design?",
        a: "Ask which design preview is available for your project and confirm its scope. Review the physical sample before approving production.",
      },
      {
        q: "Can I request a sample?",
        a: "Stock samples are free when available, with USD 25 shipping and typical delivery of 4–7 days. Custom samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm availability and sample scope for your project.",
      },
      {
        q: "What is the production lead time?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Confirm the order schedule; shipping time is separate.",
      },
    ],
    customizationOptions: ["Confirm the proposed design, finish and branding in the quotation"],
  },
  {
    slug: "velvet-jewelry-display-set",
    name: "Velvet Jewelry Display Sets for Retail",
    keyFacts: [
      "Minimum order: confirmed per project in the quotation — displays are quoted to the specified set, sizes and materials",
      "Custom samples: made in 3–5 days — USD 30 plus USD 25 shipping (sample fee deductible against your confirmed first order); free stock samples — USD 25 shipping only, delivered in 4–7 days",
      "Production: typically 15–20 days after sample approval and payment; confirmed by order",
      "Shipping: from Shanghai or Shenzhen, by sea or air; DDP quoted on request",
      "Payment: T/T or PayPal",
      "The piece mix and the quantity of each component are specified per project in the quotation",
    ],
    category: "Retail Display Props",
    shortDesc: "Coordinated jewelry display components for retail counters. Specify the piece mix and quantity for each component.",
    description: "For a coordinated jewellery display programme, list each component, its quantity and the available counter space. Confirm the proposed piece mix, covering and colours in the quotation. Display sets are quoted per project; confirm allocation across variants when requesting a quote.",
    intro:
      "A coordinated jewellery display programme specified as one set. List each component, its quantity and the available counter space; the proposed piece mix, covering and colours are confirmed in the quotation. The minimum order is confirmed in the quotation.",
    image: "/images/placeholder/product-coming-soon.svg",
    materials: "Materials to confirm in the quotation and sample",
    moq: "Per project",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Gift"],
    features: [
      { title: "Component List", desc: "List the desired display pieces and quantity of each component for a comparable quote." },
      { title: "Counter Arrangement", desc: "Share the available space and jewellery assortment so the proposed arrangement can be reviewed." },
      { title: "Covering and Colour", desc: "Provide colour references and confirm the proposed covering against the approved sample." },
      { title: "Artwork and Samples", desc: "Identify branding placement and confirm which components are included in the sample." }
    ],
    specs: [
      { label: "Component List", value: "Confirm for the proposed order" },
      { label: "Counter Arrangement", value: "Confirm for the proposed order" },
      { label: "Covering and Colour", value: "Confirm for the proposed order" },
      { label: "Artwork and Samples", value: "Confirm for the proposed order" }
    ],
    faqs: [
      {
        q: "How should I brief a coordinated display set?",
        a: "List each component and quantity, counter dimensions, covering and colour preferences. Agree the component mix and confirm a representative component before production.",
      },
      {
        q: "How are materials and dimensions confirmed?",
        a: "Share the display task, space and preferences. Confirm construction, dimensions and contact surface in the quotation and sample.",
      },
      {
        q: "Can I review the proposed design?",
        a: "Ask which design preview is available for your project and confirm its scope. Review the physical sample before approving production.",
      },
      {
        q: "Can I request a sample?",
        a: "Stock samples are free when available, with USD 25 shipping and typical delivery of 4–7 days. Custom samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm availability and sample scope for your project.",
      },
      {
        q: "What is the production lead time?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Confirm the order schedule; shipping time is separate.",
      },
    ],
    customizationOptions: ["Confirm the proposed design, finish and branding in the quotation"],
  },
  {
    slug: "leather-envelope-pouch",
    name: "Custom Leather Envelope Pouches",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Envelope pouches with a flap closure; material, size and logo finish are specified per project and confirmed on a sample",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Pebbled faux-leather envelope pouch with gold foil logo, snap closure and soft suede-touch interior.",
    description:
      "The envelope pouch is where a protective sleeve becomes part of the gift. Cut from pebbled faux leather with a structured flap and snap closure, it opens to reveal a suede-touch interior that cushions whatever it carries — jewelry, eyewear, cards or small leather goods. Gold foil stamping on the flap carries the brand quietly, the way luxury prefers it. A slim profile that mails flat and still feels substantial in the hand. Sizes are cut to your contents, from single-card minis to eyewear-length formats, and foil colour, thread and interior shade are specified together so the pouch reads as one palette — held against an approved sample before bulk. Production runs from 200 pieces in 15–20 days, and a custom sample (USD 30 plus USD 25 shipping, 3–5 days) settles flap hand, foil density and interior fit with your actual product before the run.",
    intro:
      "An envelope pouch in pebbled faux leather with a structured snap-closure flap and a suede-touch interior that cushions jewelry, eyewear, cards or small leather goods. Gold foil stamping on the flap carries your logo quietly; custom colours available, from 200 pieces.",
    image: "/images/products/leather-envelope-pouch/leather-envelope-pouch-hero.webp",
    gallery: [
      "/images/products/leather-envelope-pouch/leather-envelope-pouch-hero.webp",
      "/images/products/leather-envelope-pouch/leather-envelope-pouch-detail-01.webp",
      "/images/products/leather-envelope-pouch/leather-envelope-pouch-detail-02.webp",
      "/images/products/leather-envelope-pouch/leather-envelope-pouch-detail-03.webp",
      "/images/products/leather-envelope-pouch/leather-envelope-pouch-detail-04.webp",
      "/images/products/leather-envelope-pouch/leather-envelope-pouch-detail-05.webp",
    ],
    galleryRatio: "1 / 1",
    descriptionImage: "/images/products/leather-envelope-pouch/leather-envelope-pouch-description.webp",
    descriptionImageRatio: "3 / 2",
    customizeImage: "/images/products/leather-envelope-pouch/leather-envelope-pouch-customize.webp",
    customizeImageRatio: "2 / 3",
    materials: "Pebbled faux leather, suede-touch lining",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Eyewear & Sunglasses", "Fashion", "Gift"],
    features: [
      {
        title: "Pebbled Faux Leather",
        desc: "A textured exterior that hides handling marks and reads premium at first touch.",
      },
      {
        title: "Snap-Closure Flap",
        desc: "Envelope silhouette with a secure snap — stays closed in transit, opens with one hand.",
      },
      {
        title: "Gold Foil Logo",
        desc: "Foil stamping positioned on the flap for a precise, understated brand mark.",
      },
      {
        title: "Slim, Mail-Friendly Profile",
        desc: "Fits standard mailers and gift boxes without bulking up shipping.",
      },
    ],
    specs: [
      { label: "Exterior", value: "Pebbled faux leather, custom colors" },
      { label: "Interior", value: "Suede-touch lining" },
      { label: "Closure", value: "Snap button" },
      { label: "Branding", value: "Gold foil stamping / blind emboss / heat transfer" },
      { label: "MOQ", value: "200 pcs" },
    ],
    faqs: [
      {
        q: "What should I send for a leather envelope pouch quote?",
        a: "Send the items it will carry and their dimensions, your colour choice, branding method — gold foil stamping, blind emboss or heat transfer — artwork and quantity. The slim profile mails flat; confirm the exact build in the quotation and sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
    ],
    customizationOptions: [
      "Custom leather colors and grain textures",
      "Foil stamping, embossing or debossing",
      "Interior lining color matching",
      "Custom sizes for jewelry, eyewear or cards",
    ],
  },
  {
    slug: "custom-satin-wig-bag",
    name: "Custom Satin Wig Bags",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Sized for wigs and hairpieces; satin colour and logo method are specified per project and checked on a sample",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Satin drawstring wig bag; confirm dimensions, fabric contact and logo method on the proposed sample.",
    description:
      "A satin drawstring bag option for wigs and hair extensions. Confirm the packed item dimensions, fabric contact, closure and proposed logo method on a sample before ordering. Product photography is in progress; request a stock sample to see and feel the material before ordering.",
    image: "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-hero.webp",
    gallery: [
      "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-hero.webp",
      "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-detail-01.webp",
      "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-detail-02.webp",
      "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-detail-03.webp",
      "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-detail-04.webp",
      "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-detail-05.webp",
    ],
    galleryRatio: "1 / 1",
    descriptionImage: "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-description.webp",
    descriptionImageRatio: "4 / 3",
    customizeImage: "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-customize.webp",
    customizeImageRatio: "4 / 3",
    materials: "Satin, drawstring cord",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Hair & Wig", "Beauty", "Fashion"],
    features: [
      {
        title: "Check Fabric Contact",
        desc: "Review the interior, seams and closure against your actual hair on a loaded sample.",
      },
      {
        title: "Size From Packed Wig",
        desc: "A 30 × 40 cm option is available; confirm usable space against each packed wig and request another size if needed.",
      },
      {
        title: "Drawstring Closure",
        desc: "One-pull closing with a colour-matched satin or polyester cord.",
      },
      {
        title: "Your Branding",
        desc: "Silkscreen logo, woven label or heat transfer — positioned inside or outside the bag.",
      },
    ],
    specs: [
      { label: "Dimensions", value: "30 × 40 cm option · final size confirmed from packed item" },
      { label: "Fabric", value: "Satin · other fabrics on request" },
      { label: "Fabric weight", value: "Confirm for selected fabric" },
      { label: "Closure Type", value: "Drawstring" },
    ],
    faqs: [
      {
        q: "What size is a satin wig bag?",
        a: "A 30 × 40 cm option is listed, but fit depends on the packed wig. Share the packed dimensions, cap and accessories; confirm usable space, fabric contact and closure on a loaded sample before ordering.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "How should a wig bag be sized and stored?",
        a: "The bag is sized to the wig's length and volume as it will be stored — a 30 × 40 cm option is listed on this page, and other sizes are made to order. Store the wig settled, not compressed: the satin surface reduces friction against the hair, and the fit is checked on the sample with the actual wig inside.",
      },
    ],
    customizationOptions: [
      "Pantone satin color matching",
      "Logo silkscreen, woven label or heat transfer",
      "Custom sizes and cord options",
    ],
  },
  {
    slug: "custom-satin-pouches",
    name: "Custom Satin Bags & Pouches",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Satin colour matched to your specification; size and logo method are confirmed on a physical sample",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Lustrous satin pouches with drawstring or flap closure — your colour, size and logo.",
    description:
      "Custom satin pouches for programs that want a gift feel at first touch. The lustrous face catches light in retail displays and unboxing photos, while the soft drape protects finishes and platings — a natural fit for jewelry, bridal, beauty and gifting lines, and a classic choice for perfume bottle gift bags. Made to order in your satin colour and size, with drawstring or flap closure and your logo silkscreened or hot-stamped. Request a stock sample to feel the material.",
    intro:
      "Custom satin pouches with a lustrous face that catches light in retail displays and unboxing photos, and a soft drape that protects finishes and platings. Made to order in your satin colour and size, with drawstring or flap closure and your logo applied to the satin face.",
    image: "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-hero.webp",
    gallery: [
      "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-hero.webp",
      "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-detail-02.webp",
      "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-detail-01.webp",
      "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-detail-03.webp",
      "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-detail-05.webp",
    ],
    galleryAlts: [
      "Custom satin drawstring bags in plum, rose, taupe and ivory with an ELAPACK logo",
      "Taupe satin drawstring bag with a printed logo and ribbon drawstring",
      "Olive and lime green satin drawstring bags with a logo",
      "Plum and blush satin drawstring bags side by side",
      "Close-up of a blush satin bag showing the sheen and printed logo",
    ],
    galleryRatio: "1 / 1",
    descriptionImage: "/images/products/custom-satin-wig-bag/custom-satin-wig-bag-customize.webp",
    descriptionImageRatio: "4 / 3",
    descriptionImageAlt: "Mauve satin drawstring bags with a printed logo on a warm stone background",
    materials: "Satin, drawstring cord",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Fragrance", "Beauty", "Gift"],
    features: [
      {
        title: "Lustrous Gift Face",
        desc: "Light-catching satin that photographs well in retail and unboxing moments.",
      },
      {
        title: "Soft Drape Protection",
        desc: "Gentle on platings and finishes — a natural fit for bridal and gifting lines.",
      },
      {
        title: "Perfume Bottle Gift Bags",
        desc: "A classic carrier for fragrance gifting — sized to your bottle format.",
      },
      {
        title: "Made to Your Colour",
        desc: "Pantone-matched satin so the pouch lands exactly on brand.",
      },
    ],
    specs: [
      { label: "Dimensions", value: "Made to your size" },
      { label: "Fabric", value: "Satin, Pantone-matched" },
      { label: "Fabric weight", value: "Confirm for selected fabric" },
      { label: "Closure Type", value: "Drawstring / flap / envelope" },
    ],
    faqs: [
      {
        q: "What should I send for a satin pouch quote?",
        a: "Send your product dimensions, satin colour (Pantone matching is available), closure preference — drawstring, flap or envelope — logo artwork and quantity. Fabric weight is confirmed for the selected fabric in the quotation.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "Does printing show well on satin?",
        a: "Yes — satin's smooth surface takes print cleanly, and its sheen is part of the presentation, so logos and patterns read sharply. Very fine reversed-out detail is checked on the sample because the fabric's shine can soften it under some light. Foil and embroidery are also possible on satin; the method is confirmed against your artwork in the quotation.",
      },
      {
        q: "Velvet or satin — which should I choose?",
        a: "Velvet reads soft and matte with a plush hand-feel; satin reads smooth and glossy with a lighter drape. Both are presentation fabrics at similar order terms, so the decision is about brand feel and how the pouch is used — satin slides more easily into boxes and sleeves, velvet gives more grip and cushion in the hand. Sampling both with your product inside is the fastest way to decide.",
      },
    ],
    customizationOptions: [
      "Pantone satin color matching",
      "Silkscreen printing or hot-stamped logo",
      "Drawstring, flap or envelope closure",
      "Custom sizes, MOQ unchanged",
    ],
  },
  {
    slug: "custom-muslin-drawstring-pouch",
    name: "Custom Muslin Drawstring Pouches",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Natural-fabric drawstring pouches in muslin, with a linen option; size and logo method are confirmed on a sample",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Natural-look drawstring pouch projects; confirm the fabric composition, weave and cord in a sample.",
    description:
      "For a muslin-style drawstring pouch, send the item dimensions, quantity, preferred fabric appearance, cord and artwork. Request the exact fiber composition and fabric weight in the quotation, then check the proposed material and logo print in a sample. Orders start at 200 pieces. Typical production takes 15–20 days after sample approval and payment receipt; shipping time is separate. Product photography is pending; request a sample to review the actual fabric and print.",
    intro:
      "Muslin-style drawstring pouches made to your size. Send the item dimensions, quantity, preferred fabric appearance, cord and artwork; the exact fiber composition and fabric weight are confirmed in the quotation and checked on a sample. Orders start at 200 pieces.",
    image: "/images/products/custom-muslin-drawstring-pouch/custom-muslin-drawstring-pouch-hero.webp",
    gallery: [
      "/images/products/custom-muslin-drawstring-pouch/custom-muslin-drawstring-pouch-hero.webp",
      "/images/products/custom-muslin-drawstring-pouch/custom-muslin-drawstring-pouch-detail-01.webp",
      "/images/products/custom-muslin-drawstring-pouch/custom-muslin-drawstring-pouch-detail-02.webp",
      "/images/products/custom-muslin-drawstring-pouch/custom-muslin-drawstring-pouch-detail-03.webp",
      "/images/products/custom-muslin-drawstring-pouch/custom-muslin-drawstring-pouch-detail-04.webp",
      "/images/products/custom-muslin-drawstring-pouch/custom-muslin-drawstring-pouch-detail-05.webp",
    ],
    galleryRatio: "1 / 1",
    descriptionImage: "/images/products/custom-muslin-drawstring-pouch/custom-muslin-drawstring-pouch-description.webp",
    descriptionImageRatio: "1 / 1",
    customizeImage: "/images/products/custom-muslin-drawstring-pouch/custom-muslin-drawstring-pouch-customize.webp",
    customizeImageRatio: "4 / 3",
    materials: "Fabric composition, weave and cord to confirm in quotation and sample",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Beauty", "Gift"],
    features: [
      {
        title: "Fabric Review",
        desc: "Confirm composition, weave and weight on the proposed sample before approving the order.",
      },
      {
        title: "Requested Appearance",
        desc: "Share a natural-look reference and confirm color against the approved sample.",
      },
      {
        title: "Logo Method",
        desc: "Provide artwork and confirm the suitable print method on the selected fabric.",
      },
      {
        title: "Usable Opening",
        desc: "Check the drawstring opening with the intended item in the sample.",
      },
    ],
    specs: [
      { label: "Dimensions", value: "Made to your size" },
      { label: "Fabric", value: "Confirm composition and weave in quote and sample" },
      { label: "Fabric weight", value: "Confirm for selected fabric" },
      { label: "Closure Type", value: "Drawstring; cord material to confirm" },
    ],
    faqs: [
      {
        q: "What should I send for a muslin drawstring pouch quote?",
        a: "Send the item dimensions, quantity, preferred fabric appearance, cord choice and artwork. Request the exact fiber composition and fabric weight in the quotation, then check the proposed material and logo print in a sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "Are muslin pouches suitable for printed logos?",
        a: "Yes. Muslin prints with a soft, textured read that suits natural-look brands, and embroidery is also available. Send a vector artwork file (AI, EPS or PDF) with the logo size and position you want; the print is approved on the physical sample before production.",
      },
      {
        q: "Drawstring or zip — which closure should I choose?",
        a: "Drawstring is fastest to open and close, forgiving on size, and the standard for storage and gift pouches. A zip gives a flatter, fully enclosed pack, better for travel formats and items that must stay grouped. Choose by how the pouch will be used daily: frequent opening favours drawstring, tidy flat storage favours zip. Both are sampled before production.",
      },
    ],
    customizationOptions: [
      "Custom sizes and shapes",
      "Provide logo artwork and preferred print appearance",
      "Specify natural or colored fabric preference",
      "Confirm cord material and color",
    ],
  },
  {
    slug: "custom-microfiber-pouches",
    name: "Custom Microfiber Pouches & Bags",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Microfiber pouches for eyewear and jewelry; size, lining and logo method are confirmed on a sample",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Microfiber pouches that clean as they carry — eyewear sleeves, jewelry pouches and cloth-plus-pouch sets with your logo.",
    description:
      "Custom microfiber pouches for programs where the packaging works twice: it carries the product and polishes it. The fine synthetic weave lifts oils and dust without scratching, which makes it the standard companion for eyewear, sunglasses, screens and polished jewelry. Order the pouch alone, or as a set with a custom-printed microfiber cleaning cloth inside — a proven retail and care-kit combination. Made to order in your size and colour, with drawstring or flap closure and your logo. Request a stock sample to test the wipe performance.",
    image: "/images/craft/blind-deboss-microfiber.webp",
    gallery: ["/images/craft/blind-deboss-microfiber.webp"],
    galleryAlts: ["Green microfiber envelope pouch with a blind-debossed ELAPACK logo and stitched edges"],
    galleryRatio: "1 / 1",
    descriptionImage: "/images/scenes/velvet-microfiber-jewelry-pouches.webp",
    descriptionImageAlt: "Microfiber envelope pouches holding gold hoop earrings beside velvet drawstring pouches",
    descriptionImageRatio: "16 / 9",
    materials: "Microfiber, drawstring cord",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Eyewear & Sunglasses", "Jewelry", "Beauty"],
    features: [
      {
        title: "Built for Eyewear",
        desc: "The default fabric for glasses and sunglasses sleeves — soft on lenses and coatings.",
      },
      {
        title: "Cleans as It Carries",
        desc: "The pouch itself doubles as a polishing cloth for eyewear and screens.",
      },
      {
        title: "Cloth + Pouch Sets",
        desc: "Bundle a custom-printed microfiber cleaning cloth inside the pouch — a ready-made care kit.",
      },
      {
        title: "Scratch-Free Softness",
        desc: "Fine-denier fibers are safe on polished metals, lenses and coatings.",
      },
    ],
    specs: [
      { label: "Fabric options", value: "Velvet, cotton, muslin, satin, microfiber, suede or linen — choose from the quotation; final fabric confirmed in approved sample" },
      { label: "Closure options", value: "Drawstring, flap, envelope or zipper; string types confirmed in quotation" },
      { label: "Size", value: "Made to your product dimensions — confirm finished size in the quotation" },
      { label: "Logo method", value: "Silkscreen, hot stamp or woven label; Pantone matching on request" },
      { label: "Protection", value: "Soft lining for anti-scratch and anti-tangle protection" },
      { label: "Set option", value: "Add a matching box, card or microfiber cleaning cloth to make a box + pouch set, MOQ 200 per component" },
      { label: "MOQ", value: "200 pcs per product / per component of a set" },
      { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
    ],
    customizationOptions: [
      "Custom sizes for eyewear, jewelry or devices",
      "Logo printing in one or multiple colors",
      "Printed microfiber cleaning cloth as a set component",
      "Dyed microfiber with matched cord",
    ],
  },
  {
    slug: "custom-pvc-bags",
    name: "Custom Clear PVC Bags",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Clear PVC bags made to your size, thickness and print specification, confirmed on a physical sample",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Clear custom bags with logo from 200 pieces; confirm film and closure type in a sample.",
    description:
      "For a clear packaging bag, provide the contents, required finished size, usable opening, preferred closure and logo artwork. Confirm the exact film composition, gauge, closure construction and print method in the quotation and approved sample. Orders start at 200 pieces. Product photography is pending; request a sample to check the actual film, opening and print.",
    image: "/images/placeholder/product-coming-soon.svg",
    materials: "Clear film and closure to confirm in quotation and sample",
    moq: "200 pcs",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Beauty", "Jewelry"],
    features: [
      {
        title: "Contents and Size",
        desc: "Share the intended items and finished bag dimensions for a suitable layout.",
      },
      {
        title: "Closure Selection",
        desc: "State the preferred opening and closure; confirm its action with the contents in a sample.",
      },
      {
        title: "Logo Placement",
        desc: "Logos print clearly on clear PVC, usually by silkscreen — centred on the front panel, at least 2 cm from the zip and seams, sized with your products inside in mind.",
      },
      {
        title: "MOQ 200",
        desc: "State your quantity from 200 pieces and delivery destination when requesting a quote.",
      },
    ],
    specs: [
      { label: "Dimensions", value: "Made to your size" },
      { label: "Material", value: "Confirm clear film composition in quote and sample" },
      { label: "Closure type", value: "Confirm closure type for your specification in the quotation and approved sample" },
      { label: "Thickness / gauge", value: "Confirm film thickness / gauge in the quotation and approved sample" },
      { label: "Print method", value: "Silkscreen is the most common logo method on clear PVC; the method for your film and artwork is confirmed in the quotation and approved sample" },
      { label: "Logo placement", value: "Centred on the front panel, at least 2 cm from the zip and seams; logo size and position chosen with your products inside the bag" },
      { label: "MOQ", value: "200 pcs" },
    ],
    faqs: [
      {
        q: "What should I send for a clear PVC bag quote?",
        a: "Provide the contents, required finished size, usable opening, preferred closure and logo artwork. The exact film composition, gauge, closure construction and print method are confirmed in the quotation and approved sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
      {
        q: "Can clear PVC bags be printed with our logo?",
        a: "Yes — logos print clearly and sharply on clear PVC, most commonly by silkscreen. We recommend placing the logo centred on the front panel and keeping it at least 2 cm from the zip and seams, so it is not caught in the seam or distorted when the bag is made. Because the bag is clear, the products inside show around the logo and become part of the design, so it is worth viewing the sample with your real products inside to choose the logo size and position.",
      },
    ],
    customizationOptions: [
      "Custom sizes from small item bags to toiletry formats",
      "Provide logo artwork and preferred position",
      "Specify the required closure and usable opening",
      "Matched programs with fabric pouch lines",
    ],
  },
  {
    slug: "custom-microfiber-cleaning-cloth-jewelry",
    name: "Custom Microfiber Polishing Cloths for Jewelry",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "The anti-tarnish polishing cloth in the ELAPACK range — dry polishing care for jewelry; cloth size and logo print are specified per project",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Microfiber polishing cloth for jewelry, from 200 pieces; confirm size, edge, print and polishing scope in a sample.",
    description:
      "A microfiber cloth to add to a jewelry box + pouch set, so the customer can keep the piece looking like new on every opening. Material: microfiber — in 100% polyester, or 80% polyester / 20% polyamide. Conventional weight 180–230g; other weights can be made to request. Processes: silkscreen, embossing, digital printing, hot stamping and related print methods, confirmed in the quotation. This jewelry version carries a polishing effect and is used to polish oxidized metal jewellery; the eyewear version is plain microfiber with no polishing additive. Confirm the polishing scope you need in the quotation and approved sample. Product photography is pending; request a sample to check the actual cloth, edge and print. Orders start at 200 pieces.",
    intro:
      "A microfiber polishing cloth to add to a jewelry box + pouch set, so the piece looks like new at every opening. Microfiber in 100% polyester or 80% polyester / 20% polyamide, conventional weight 180–230g, with silkscreen, embossing, digital printing or hot stamping confirmed in the quotation.",
    image: "/images/placeholder/product-coming-soon.svg",
    materials: "Microfiber: 100% polyester or 80% polyester / 20% polyamide; conventional weight 180–230g, other weights on request",
    moq: "200 pcs",
    leadTime: "15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment receipt; shipping time separate",
    industries: ["Jewelry", "Gift"],
    features: [
      {
        title: "Microfiber Material",
        desc: "Microfiber — in 100% polyester, or 80% polyester / 20% polyamide. Conventional weight 180–230g; other weights can be made to request.",
      },
      {
        title: "Print & Edge",
        desc: "Silkscreen, embossing, digital printing or hot stamping; confirm edge finish in the quotation.",
      },
      {
        title: "Set Add-On",
        desc: "Add to a box + pouch set, or order on its own from 200 pieces.",
      },
      {
        title: "Polishing Scope",
        desc: "The jewelry version polishes oxidized metal jewellery; confirm the polishing scope you need in the quotation and approved sample.",
      },
    ],
    specs: [
      { label: "Material", value: "Microfiber: 100% polyester or 80% polyester / 20% polyamide" },
      { label: "Weight", value: "Conventional 180–230g; other weights available on request" },
      { label: "Print / Process options", value: "Silkscreen, embossing, digital printing, hot stamping, etc. — confirm in quotation" },
      { label: "Scope", value: "Jewelry, eyewear, electronic screens and lenses" },
      { label: "Set option", value: "Add to a box + pouch set, MOQ 200 per component" },
      { label: "MOQ", value: "200 pcs" },
      { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
    ],
    faqs: [
      {
        q: "Is this cloth meant for direct sale or as a packaging insert?",
        a: "Either. State the intended use, size, printing and packaging format when requesting a quote. Confirm the intended use because size, packaging format and print placement can differ.",
      },
      {
        q: "Can the cloth be printed or branded?",
        a: "Yes. Common print and branding methods include silkscreen, embossing, digital printing and hot stamping. Confirm the artwork, cloth size and finish on an approved sample.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
    ],
    customizationOptions: [
      "Choose 100% polyester or 80% polyester / 20% polyamide",
      "Provide size, edge finish and logo artwork",
      "Add to a jewelry box + pouch set",
    ],
  },
  {
    slug: "custom-microfiber-cleaning-cloth-eyewear",
    name: "Custom Microfiber Cleaning Cloth for Eyewear & Screens",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Cleaning cloths for eyewear, lenses and screens; cloth size and logo print are specified per project",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Microfiber cleaning cloth for eyewear, screens and lenses, from 200 pieces; confirm size, edge, print and coated-surface scope in a sample.",
    description:
      "A microfiber cleaning cloth to add to an eyewear pouch + box set, for glasses, screens and lenses. This eyewear version is the plain microfiber cloth — fabric only, no polishing additive; for polishing oxidized metal jewellery, use the jewelry version. Material: microfiber — in 100% polyester, or 80% polyester / 20% polyamide. Conventional weight 180–230g; other weights can be made to request. Processes: silkscreen, embossing, digital printing, hot stamping and related print methods, confirmed in the quotation. If the cloth will be used on a coated lens or screen surface, discuss the required evidence or testing separately — packaging suitability and cleaning performance are separate requirements. Product photography is pending; request a sample to check the actual cloth, edge and print. Orders start at 200 pieces.",
    intro:
      "A plain microfiber cleaning cloth to add to an eyewear pouch + box set, for glasses, screens and lenses — fabric only, no polishing additive; for polishing oxidized metal jewellery, use the jewelry version. Microfiber in 100% polyester or 80% polyester / 20% polyamide, conventional weight 180–230g, with branding confirmed in the quotation.",
    image: "/images/placeholder/product-coming-soon.svg",
    materials: "Microfiber: 100% polyester or 80% polyester / 20% polyamide; conventional weight 180–230g, other weights on request",
    moq: "200 pcs",
    leadTime: "15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment receipt; shipping time separate",
    industries: ["Eyewear & Sunglasses", "Beauty", "Gift"],
    features: [
      {
        title: "Microfiber Material",
        desc: "Microfiber — in 100% polyester, or 80% polyester / 20% polyamide. Conventional weight 180–230g; other weights can be made to request.",
      },
      {
        title: "Print & Edge",
        desc: "Silkscreen, embossing, digital printing or hot stamping; confirm edge finish in the quotation.",
      },
      {
        title: "Set Add-On",
        desc: "Add to an eyewear pouch + box set, or order on its own from 200 pieces.",
      },
      {
        title: "Coated Surfaces",
        desc: "For coated lenses or screens, discuss evidence or testing separately before approving production.",
      },
    ],
    specs: [
      { label: "Material", value: "Microfiber: 100% polyester or 80% polyester / 20% polyamide" },
      { label: "Weight", value: "Conventional 180–230g; other weights available on request" },
      { label: "Print / Process options", value: "Silkscreen, embossing, digital printing, hot stamping, etc. — confirm in quotation" },
      { label: "Scope", value: "Eyewear, electronic screens and lenses, plus jewelry" },
      { label: "Set option", value: "Add to an eyewear pouch + box set, MOQ 200 per component" },
      { label: "MOQ", value: "200 pcs" },
      { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
    ],
    faqs: [
      {
        q: "How is an eyewear cloth specification confirmed?",
        a: "Send the intended glasses, case or pouch dimensions and state whether the cloth is an insert or a retail item. Confirm the finished cloth size, material, edge finish and print method in the quotation and an approved sample.",
      },
      {
        q: "Can the cloth be supplied as part of a case or pouch set?",
        a: "Yes. It can be supplied as a packaging component and packaged flat or folded into the proposed eyewear pouch or box. Confirm the packing method and component quantities in the quotation.",
      },
      {
        q: "Can I review a dieline preview?",
        a: "Yes. Share your product dimensions and any existing artwork or dieline so we can prepare a free digital dieline preview for reviewing the proposed structure. Confirm the final specification with us before production.",
      },
      {
        q: "How long does the production process take?",
        a: "Production takes 15–20 days for 200–20,000 pieces and 30–35 days for 20,000–50,000 pieces after sample approval and payment receipt. Shipping is by air or by sea from Shanghai or Shenzhen.",
      },
      {
        q: "Can I see a sample before placing a full order?",
        a: "Yes. Stock samples are free, with USD 25 shipping and 4–7 days for delivery. Custom printed samples cost USD 30 plus USD 25 shipping and take 3–5 days to make. Confirm the sample specification before ordering.",
      },
    ],
    customizationOptions: [
      "Choose 100% polyester or 80% polyester / 20% polyamide",
      "Provide size, edge finish and logo artwork",
      "Add to an eyewear pouch + box set",
    ],
  },
    {
      slug: "custom-rigid-boxes",
      name: "Custom Rigid Boxes",
      keyFacts: [
        ...KEY_FACTS_LINES,
        "Four rigid structures from one maker — lid-and-base, magnetic, drawer and book-style — with fitted inserts and finishes confirmed on one sample",
      ],
      category: "Boxes",
      shortDesc:
        "Custom rigid boxes with your logo — lid-and-base, magnetic, drawer and book-style structures in wrapped greyboard with fitted inserts, from 200 pieces per design.",
      intro:
        "Custom rigid boxes for jewellery, beauty, fragrance and gift brands: four structures — lid-and-base, magnetic, drawer and book-style — built in wrapped greyboard to your product dimensions, with fitted inserts and your logo finish, from 200 pieces per design, with a written quotation within one business day.",
      description:
        `A rigid box is built, not folded. Greyboard is cut and formed into a fixed shell, then wrapped in printed paper, specialty stock or fabric — so the box holds its shape, carries weight and stays presentable long after it is opened. Unlike a folding carton, it does not collapse flat; it is the structure customers keep. ELAPACK makes rigid boxes to order in four structures, and the choice between them is the first decision in a brief: how the box should open, what it holds, and how it will be handled after delivery.

The lid-and-base box — also called a two-piece or lift-off lid box — is the classic rigid format: a separate lid slides over the base and holds by friction, with no magnet or hinge. A full-depth lid covers the base completely, giving one clean block of colour; a shorter lid leaves a band of the base visible, which can carry a contrasting colour or the logo. Choose this structure for gift sets, apparel and presentation boxes where the lid coming fully off is part of the reveal. The lid fit — secure in transit, releasing without force — is set in the quotation and checked on the physical sample.

Magnetic closure boxes keep the lid attached: hidden magnets close the wrapped flap with a soft click, and every outside surface stays clean for branding. They suit products that are opened repeatedly and boxes that will live on a shelf or counter. Drawer boxes slide a tray out of a printed sleeve, a layered opening that works well for jewellery, accessories and sets revealed in stages. Book-style boxes hinge along a spine like a hardcover and present the contents as a spread — the format for launch kits, catalogues and curated sets. Each structure is made to your dimensions; the magnetic and drawer formats have their own product pages with their detailed specifications.

Inside any of the four structures, a fitted insert holds the products in a fixed layout. Inserts are made in EVA, sponge, pearl cotton or paper card, cut to your products; the surface can be flocked, and the foam itself carries no logo — branding sits on the wrap and the cards. Matching launch or thank-you cards, tissue paper and custom ribbon complete the set, colour- and logo-matched to the box, each component at its own 200-piece minimum.

The wrap decides how the box reads before it is opened: printed paper for full artwork, specialty and textured papers for a tactile surface, a leather-look wrap, or a velvet cover for jewellery presentation. Finishes follow the wrap — foil stamping, embossing or debossing, spot UV and lamination. Artwork files are accepted in AI, PDF or PNG. Colour is accepted at ΔE ≤ 2.0 against the approved sample, grey scale grade 4. A free electronic dieline preview is drawn to your dimensions within one business day, in PDF, editable AI or PSD.

Board thickness is matched to the box size and the load it carries, and is confirmed in the quotation rather than read from a generic table — a small jewellery box and a large gift set do not take the same board. Rigid boxes ship assembled, not flat, so freight is planned around finished cartons. To start a brief, send the product dimensions and weight, the structure you prefer, the insert and finish you have in mind, your artwork, the quantity and the destination; the proposed structure, board and insert are itemised in the quotation and confirmed on the sample before production.`,
      image: "/images/placeholder/product-coming-soon.svg",
      materials:
        "Rigid greyboard with printed paper, specialty paper, leather-look or fabric wrap; inserts in EVA, sponge, pearl cotton or paper card",
      moq: "200 pcs per design",
      leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
      industries: ["Jewelry", "Beauty", "Fragrance", "Fashion", "Gift"],
      features: [
        {
          title: "Lid-and-Base (Two-Piece)",
          desc: "A separate lid lifts off a solid base and holds by friction. Full-depth lids give one clean block; shallow lids show a band of the base in a second colour.",
        },
        {
          title: "Magnetic Closure",
          desc: "Hidden magnets close the wrapped flap with a soft click, keeping every surface clean for branding — for boxes that are opened often and kept.",
        },
        {
          title: "Drawer",
          desc: "A tray slides out of a printed sleeve for a layered reveal, suited to jewellery, accessories and staged sets.",
        },
        {
          title: "Book-Style",
          desc: "Hinged along a spine like a hardcover book, presenting contents as a spread — for launch kits, catalogues and curated sets.",
        },
      ],
      specs: [
        { label: "Structures", value: "Lid-and-base (two-piece), magnetic closure, drawer and book-style rigid boxes" },
        { label: "Board", value: "Rigid greyboard, wrapped; board thickness matched to box size and load, confirmed in the quotation" },
        { label: "Wrap", value: "Printed paper, specialty and textured papers, leather-look wrap, velvet cover" },
        { label: "Inserts", value: "EVA, sponge, pearl cotton or paper card, cut to your products; flocked surface available; the foam itself carries no logo" },
        { label: "Logo & finish", value: "Full-colour print, foil stamping, embossing / debossing, spot UV, lamination" },
        { label: "Sizes", value: "Made to your product — send product dimensions and weight; structure and fit confirmed in the quotation and approved sample" },
        { label: "MOQ", value: "200 pcs per design (each set component at its own 200-piece minimum)" },
        {
          label: "Sample & Production",
          value:
            "Custom sample USD 30 + USD 25 shipping, 3–5 days (fee deductible against the confirmed first order); production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment",
        },
      ],
      faqs: [
        {
          q: "What is a rigid box, and how is it different from a folding carton?",
          a: "A rigid box is a fixed shell of greyboard, wrapped in paper or fabric, that keeps its shape permanently. A folding carton is thinner paperboard that ships and stores flat and is folded at packing. Rigid boxes are chosen for presentation and keeping; folding cartons for flat shipping and high-volume retail runs.",
        },
        {
          q: "Should I choose a full-depth lid or a shallow lid on a two-piece box?",
          a: "A full-depth lid covers the whole base, giving a single clean block of colour. A shallow lid leaves part of the base visible, which can carry a contrasting colour or branding, and is slightly easier to lift. Both are made to your size; the lid fit is checked on the sample.",
        },
        {
          q: "What is the minimum order for custom rigid boxes?",
          a: "200 pieces per design. If the box is ordered with an insert, cards or ribbon as a set, each component has its own 200-piece minimum.",
        },
        {
          q: "Can a rigid box include a fitted insert and matching cards?",
          a: "Yes. Inserts in EVA, sponge, pearl cotton or paper card are cut to your products, and launch or thank-you cards, tissue paper and ribbon are made in the same order, colour- and logo-matched to the box.",
        },
        {
          q: "How long do samples and production take?",
          a: "A custom sample costs USD 30 plus USD 25 shipping and is made in 3–5 days. Production takes 15–20 days for 200–20,000 pieces after sample approval and payment; shipping is by air or sea from Shanghai or Shenzhen, with DDP quoted on request.",
        },
      ],
      customizationOptions: [
        "Lid-and-base, magnetic, drawer or book-style structure",
        "Printed, specialty, textured, leather-look or velvet wrap",
        "Fitted insert in EVA, sponge, pearl cotton or paper card",
        "Foil stamping, embossing / debossing, spot UV and lamination",
        "Matching cards, tissue paper and ribbon for the set",
      ],
    },
    {
      slug: "custom-tissue-paper",
      name: "Custom Tissue Paper",
      category: "Packaging Paper",
      shortDesc: "Custom tissue paper with your logo — custom print from 500 sheets, stock designs with no minimum order.",
      intro: "Tissue paper is the layer your customer touches first — the wrap inside the box, printed with your logo in repeat, folded over the product before the lid closes. ELAPACK prints custom tissue to sit inside our rigid boxes, pouches and shopping bags, colour-matched to the rest of your packaging and produced in the same order, so the wrap never arrives as an afterthought from a different supplier.",
      description: "Custom print — your artwork or logo repeat printed on the sheet, from 500 sheets. Send your artwork (AI, PDF or PNG) and colour reference; the paper stock, sheet size and colour count are specified with you and confirmed on a physical sample before bulk production. Stock designs — ready-made sheets from our stock range, with no minimum order. Add them directly to any box or pouch order, or order them on their own — the fastest way to upgrade an unboxing experience without a custom print setup.\n\nTissue does three distinct jobs — presentation wrap, box liner, and inner packing layer — and each is specified differently. Paper weight (GSM) measures weight per area only: it does not by itself decide print sharpness or surface protection, so we confirm the proposed paper against your actual artwork and product on a sample. Sheet size is tailored to your box interior and folding sequence, so the wrap closes cleanly without bulky corners. If the tissue touches the product surface directly, we check ink transfer and abrasion against the real materials before the bulk run. Our tissue paper specification guide walks through each check in detail.\n\nWhen ordered alongside your boxes or pouches, tissue shares the exact same colour reference and proofing cycle as the rest of your packaging — the inner wrap, the outer box paper and the pouch fabric are checked side by side, not approved in isolation.\n\nHow ordering works: send your box dimensions (or the box format you are ordering), the tissue's role, and your artwork or stock-design choice. We quote the paper stock, sheet size, print specification and sampling scope in writing within 1 business day. Approve the physical sample — print registration, hand-feel and folding behaviour are verified on the actual sheet. Production runs after sample approval and payment; tissue is packed flat or pre-cut as its own component in your shipment.",
      image: "/images/products/custom-tissue-paper/custom-tissue-paper-hero.webp",
      gallery: [
        "/images/products/custom-tissue-paper/custom-tissue-paper-hero.webp",
        "/images/products/custom-tissue-paper/custom-tissue-paper-detail-01.webp",
        "/images/products/custom-tissue-paper/custom-tissue-paper-detail-02.webp",
        "/images/products/custom-tissue-paper/custom-tissue-paper-detail-03.webp",
      ],
      galleryRatio: "16 / 9",
      descriptionImage: "/images/products/custom-tissue-paper/custom-tissue-paper-detail-02.webp",
      descriptionImageRatio: "3 / 2",
      infoImage: "/charts/tissue-paper-size-weight.svg",
      infoImageRatio: "16 / 9",
      materials: "Tissue paper — weight (GSM) specified for your project",
      moq: "500 sheets per design",
      leadTime: "10–15 days after sample approval and payment receipt; shipping time separate",
      industries: ["Jewelry", "Beauty", "Fashion", "Gift"],
      features: [
        {
          title: "Two Ways to Order",
          desc: "Custom print from 500 sheets per design, or stock designs with no minimum order, added directly to any box or pouch order.",
        },
        {
          title: "Specified Like a Component",
          desc: "Paper weight, sheet size and print are confirmed against your actual artwork and product on a physical sample — not picked from a fixed menu.",
        },
        {
          title: "One Colour Reference",
          desc: "Inner wrap, outer box paper and pouch fabric are proofed side by side in the same order, never approved in isolation.",
        },
        {
          title: "Checked Against Your Product",
          desc: "When tissue touches the product surface directly, ink transfer and abrasion are checked against the real materials before the bulk run.",
        },
      ],
      specs: [
        { label: "Paper Weight", value: "Specified for your project (GSM) and confirmed on a physical sample" },
        { label: "Sheet Size", value: "Tailored to your box interior and folding sequence" },
        { label: "Printing", value: "Single-colour logo repeats and multi-colour designs; process and colour count confirmed in the quotation and on a physical sample" },
        { label: "Stock Designs", value: "Ready-made sheets from the stock range — no minimum order" },
        { label: "MOQ", value: "500 sheets per custom-printed design; stock designs have no minimum order" },
        { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production typically 10–15 days after sample approval and payment" },
      ],
      faqs: [
        {
          q: "What is the minimum order for custom tissue paper?",
          a: "500 sheets for a custom-printed design. Stock designs have no minimum order.",
        },
        {
          q: "Can you print my logo in full colour?",
          a: "Send us the artwork — single-colour logo repeats and multi-colour designs are both regular enquiry types here. Because ink coverage and registration depend on the thin paper stock and your specific file, we confirm the exact print process and colour count in the quotation and prove it on a physical sample rather than promising a colour count in the abstract. Bulk colour is accepted against the confirmed sample at ΔE ≤ 2.0, grey scale grade 4.",
        },
        {
          q: "Does tissue paper protect the product in transit?",
          a: "No — tissue is a presentation and surface-wrapping layer. Impact protection and product retention come from a fitted insert; see our custom foam inserts if your product needs to be held firmly in place.",
        },
        {
          q: "Can I order tissue paper on its own?",
          a: "Yes. Custom-printed tissue (from 500 sheets) is quoted and supplied as its own component, with or without boxes and pouches in the same order. Stock designs with no minimum are easiest to add to a box or pouch shipment, or can be quoted standalone.",
        },
      ],
      customizationOptions: [
        "Custom print or stock designs",
        "Sheet size tailored to your box interior",
        "Artwork in AI, PDF or PNG",
        "Packed flat or pre-cut",
      ],
      keyFacts: [
        "Minimum order: 500 sheets for custom-printed designs; stock designs have no minimum order",
        "Custom samples: made in 3–5 days — USD 30 plus USD 25 shipping (sample fee deductible against your confirmed first order); free stock samples — USD 25 shipping only, delivered in 4–7 days",
        "Production: typically 10–15 days after sample approval and payment; confirmed by order",
        "Shipping: from Shanghai or Shenzhen, by sea or air; DDP quoted on request",
        "Payment: T/T or PayPal",
        "Paper weight (GSM), sheet size and print colours are specified for your project and confirmed on a physical sample",
      ],
    },
    {
      slug: "custom-hang-tags",
      name: "Custom Hang Tags",
      category: "Packaging Paper",
      shortDesc: "Custom hang tags from 500 pieces — cardstock, hot foil and print colour-matched to your boxes and bags.",
      intro: "A hang tag is the most compact printed surface your brand puts in a customer's hand — carrying price, size, care notes and a concise brand story, suspended from the product on a cord. ELAPACK produces custom hang tags under the same roof as our boxes and bags, so the tag cardstock can be matched directly to your box wrap and the metallic foil on the tag is stamped from the same foil as your lid — one unified material system, not a tag from an online configurator and a box from a factory that never see each other's colours.",
      description: "Every custom tag is defined across five lines — size, stock, print, hole, and cord. Leave one out and the gap surfaces later: a tag too narrow for its barcode, a slick laminated stock that rejects pen ink where a handwritten note was planned, or a shipment that arrives without strings because nobody specified the cord.\n\nSize — 2 x 3 and 2 x 3.5 in (50 x 75 and 50 x 90 mm) are the everyday apparel standards; small goods such as jewelry and accessories typically carry 1.5–2 in tags; elongated formats hold sizing charts and multi-language care copy. Custom die-cut shapes are cut on request. Stock — uncoated, textured or coated cardstock confirmed for your project in the quotation, and matched to your box wrap paper wherever the tag belongs to a wider packaging set. Print — brand face on the front and product data on the reverse is the standard layout: logo and finish on side one; SKU, barcode, care or sizing copy on side two. Hole — approx. 4 mm diameter, centred near the top edge as standard; alternative positions and reinforced options on request. Cord — cotton, jute and finer cords suited to jewelry; specified as its own line item from 500 pieces (see Key Facts), never left to guesswork.\n\nHang tags run through the same three decoration processes as our rigid boxes — digital printing for multi-colour graphics, silkscreen for crisp spot colours on dark card, and hot-foil stamping for true metallic logos. Matching the exact foil shade and paper grain across tag, box lid and pouch is what makes a multi-piece order read as one cohesive brand. Our hang tag specification guide compares market sizes, card weights and stringing options in full.\n\nHow ordering works: send your tag dimensions (or the copy that must fit on it), quantity, artwork files (AI, PDF or PNG) and how the tag will be attached. We quote the complete five-line specification in writing — including the string as its own clear line item. Approve the physical sample for cardstock weight, colour match (bulk accepted at ΔE ≤ 2.0 against the confirmed sample, grey scale grade 4) and foil or print sharpness. Production runs after sample approval and payment; tags ship together with your boxes or bags when ordered as part of a set.",
      image: "/images/products/custom-hang-tags/custom-hang-tags-hero.webp",
      gallery: [
        "/images/products/custom-hang-tags/custom-hang-tags-hero.webp",
        "/images/products/custom-hang-tags/custom-hang-tags-detail-01.webp",
        "/images/products/custom-hang-tags/custom-hang-tags-detail-02.webp",
        "/images/products/custom-hang-tags/custom-hang-tags-detail-03.webp",
        "/images/products/custom-hang-tags/custom-hang-tags-detail-04.webp",
      ],
      galleryRatio: "16 / 9",
      descriptionImage: "/images/products/custom-hang-tags/custom-hang-tags-detail-04.webp",
      descriptionImageRatio: "16 / 9",
      customizeImage: "/images/products/custom-hang-tags/custom-hang-tags-detail-02.webp",
      customizeImageRatio: "16 / 9",
      materials: "Cardstock — uncoated, textured or coated, matched to your box wrap",
      moq: "500 tags per design",
      leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time is separate",
      industries: ["Fashion", "Jewelry", "Beauty", "Gift"],
      features: [
        {
          title: "The Five-Line Specification",
          desc: "Size, stock, print, hole and cord — leave one out and the gap surfaces later; all five are stated and quoted line by line.",
        },
        {
          title: "Same Foil as Your Lid",
          desc: "Hot-foil stamping from the same foil as your box lid, so tag and box read as one unified material system.",
        },
        {
          title: "Matched to Your Box Wrap",
          desc: "Tag cardstock matched directly to your box wrap paper and checked against the same colour standard in the same facility.",
        },
        {
          title: "Strings as Their Own Line",
          desc: "Cotton, jute and finer cords are quoted as a separate line item from 500 pieces — never left to guesswork.",
        },
      ],
      specs: [
        { label: "Size", value: "2 x 3 and 2 x 3.5 in (50 x 75 and 50 x 90 mm) apparel standards; 1.5–2 in small sizes; custom die-cut shapes" },
        { label: "Shapes", value: "Rectangle (straight cut or round corner) is the standard for price and brand tags; oval and circle suit jewellery, cosmetics and gift tags; custom die-cut shapes follow your logo outline or product silhouette — cut on request." },
        { label: "Stock", value: "Uncoated, textured or coated cardstock, matched to your box wrap" },
        { label: "Print", value: "Digital, silkscreen and hot-foil decoration; front branding, reverse product data" },
        { label: "Print methods by quantity", value: "Digital typically covers short runs up to around 5,000 pieces, with no setup cost and a quick turnaround, and it handles variable data; offset typically starts around 5,000 pieces, with the best unit cost at volume and exact Pantone matching; silkscreen typically covers 500 pieces and up, for spot colours and opaque whites on dark card. Hot-foil stamping, embossing and debossing work across all three." },
        { label: "Hole", value: "Approx. 4 mm, centred near the top edge as standard; custom positions on request" },
        { label: "Cord", value: "Cotton, jute and finer cords; own line item from 500 pieces" },
        { label: "Quick pick by use", value: "Fashion and apparel: round-corner rectangle, full-colour print, matte finish, hot-foil logo, string attachment. Price tag: straight-cut rectangle, 1–2 colours, barcode, zip tie. Luxury: metallic foil or soft-touch stock, oval or custom die-cut, hot foil and embossing, eyelet with silk cord. Jewellery and accessories: oval or circle, full-colour with hot foil, satin ribbon or elastic cord. Gift tag: custom shape, embossing, eyelet with ribbon." },
        { label: "MOQ", value: "500 tags per design; strings and cords from 500 pieces" },
        { label: "Sample & Production", value: "Stock sample free + USD 25 shipping (4–7 days); custom sample USD 30 + USD 25 shipping, 3–5 days; production typically 15–20 days after sample approval and payment receipt" },
      ],
      faqs: [
        {
          q: "Do the hang tags come with strings included?",
          a: "Strings are quoted as a separate line item, starting from 500 pieces — the standard practice in custom manufacturing, as attachment methods vary widely between garments, handbags and jewelry. Specify your preferred cord material in your enquiry so the initial quotation covers both tag and cord.",
        },
        {
          q: "What is the minimum order quantity?",
          a: "500 tags per design, and 500 pieces for strings or cords. When your tags are ordered alongside custom boxes or pouches, they are produced on the same schedule and consolidated into the same shipment.",
        },
        {
          q: "Can tags be printed on both sides?",
          a: "Yes — front for branding and back for product information, barcodes or care instructions is the standard layout. Both sides are checked on your pre-production proof and physical sample.",
        },
        {
          q: "Can the tag cardstock match my custom boxes?",
          a: "Yes. Because tags and boxes are produced in the same facility, the tag board can be matched to your box wrap paper and checked against the same colour standard — the primary advantage of ordering tags with your packaging rather than from a standalone print shop.",
        },
      ],
      customizationOptions: [
        "Size and custom die-cut shapes",
        "Cardstock matched to your box wrap",
        "Digital, silkscreen or hot-foil decoration",
        "Hole position",
        "Cotton, jute or fine cords",
      ],
      keyFacts: [
        "Minimum order: 500 tags; strings and cords from 500 pieces, quoted as a separate line",
        "Custom samples: made in 3–5 days — USD 30 plus USD 25 shipping (sample fee deductible against your confirmed first order); free stock samples — USD 25 shipping only, delivered in 4–7 days",
        "Production: typically 15–20 days after sample approval and payment; confirmed by order",
        "Shipping: from Shanghai or Shenzhen, by sea or air; DDP quoted on request",
        "Payment: T/T or PayPal",
        "Formats: standard apparel sizes (2 x 3 and 2 x 3.5 in / 50 x 75 and 50 x 90 mm), small jewelry sizes (1.5–2 in), plus custom die-cut shapes; hole approx. 4 mm or custom positioned; digital, silkscreen and hot-foil decoration",
      ],
    },
    {
      slug: "custom-foam-inserts",
      name: "Custom Foam Inserts for Packaging Boxes",
      category: "Boxes",
      shortDesc: "Custom foam inserts cut to your product and your box — EVA, sponge, pearl cotton or card fitments, with flocked surfaces. From 200 sets with your box order.",
      intro: "The insert is what holds your product still in transit, presents it at the right angle when the lid opens, and lets the customer lift it out cleanly without tugging. ELAPACK die-cuts custom inserts for the custom packaging boxes we manufacture — across jewelry, fragrance, skincare and gift sets — specified together with the outer box from day one, so the cavity, the box interior and the product are engineered as a single fitment rather than separate orders hoped into alignment. This page covers custom inserts supplied for presentation and retail packaging boxes.",
      description: "EVA foam — dense, firm and clean-edged; holds intricate multi-cavity layouts and heavier items such as glass perfume bottles and cosmetic jars without deforming. Sponge — soft, high-recovery cushioning suited to lightweight or delicate pieces where gentle compression matters. Pearl cotton (EPE) — lightweight, closed-cell shock absorption where the insert serves primarily as a transit-protection layer. Paper-card fitments — the printable alternative or companion: standalone folded card platforms and dividers, or printed card fitments paired with a foam base so care notes and branding sit beside the product.\n\nFoam surfaces can be finished with custom flocking — the soft, velvety surface standard in fine jewelry and watch boxes — in shades matched to your brand palette. Foam density and wall thickness are never picked blind from a chart: they follow your product's weight, fragility and centre of gravity, and are proven on a loaded sample. If you are still weighing foam against other insert systems, our packaging inserts guide covers the full material comparison; this page is where your chosen box insert gets specified and ordered.\n\nSend us your product drawing, dieline or a physical unit alongside the box format you have in mind. We engineer the cavity layout — recess depth, perimeter wall allowance, and finger notches for effortless lifting — and cut a physical prototype. We test the sample loaded with your actual product inside to check retention, presentation height and surface clearance. Mass production follows that approved loaded sample, not an untested drawing.\n\nBecause your insert is engineered alongside the box, the flocking shade is matched to the inner lid lining, any companion card fitment is printed on the same press run as the outer wrap, and the complete assembly ships together — so the insert ships fitted with its box, not as a separate follow-up.\n\nHow ordering works: send your product dimensions (or mail a physical unit), weight and fragility notes, and the target box style. We recommend the insert material and cavity layout, and quote the insert together with your box within 1 business day. Approve the loaded physical sample tested with your product in place. Bulk production runs after sample sign-off and payment; inserts ship pre-fitted inside their boxes or packed together as matched sets.",
      image: "/images/products/custom-foam-inserts/custom-foam-inserts-hero.webp",
      gallery: [
        "/images/products/custom-foam-inserts/custom-foam-inserts-hero.webp",
        "/images/products/custom-foam-inserts/custom-foam-inserts-detail-01.webp",
        "/images/products/custom-foam-inserts/custom-foam-inserts-detail-02.webp",
        "/images/products/custom-foam-inserts/custom-foam-inserts-detail-03.webp",
      ],
      galleryRatio: "16 / 9",
      descriptionImage: "/images/products/custom-foam-inserts/custom-foam-inserts-detail-03.webp",
      descriptionImageRatio: "16 / 9",
      infoImage: "/charts/foam-insert-cross-section.svg",
      infoImageRatio: "16 / 9",
      materials: "EVA foam, sponge, pearl cotton (EPE) or paper-card fitments",
      moq: "200 sets (as part of a box order)",
      leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time is separate",
      industries: ["Jewelry", "Fragrance", "Beauty", "Gift"],
      features: [
        {
          title: "Die-Cut to Your Product",
          desc: "Cavity layout — recess depth, wall allowance and finger notches — engineered from your product and tested loaded with the actual product inside.",
        },
        {
          title: "Four Materials, One Method",
          desc: "EVA, sponge, pearl cotton (EPE) or paper-card fitments, chosen by weight, fragility and centre of gravity — never picked blind from a chart.",
        },
        {
          title: "Flocked to Match Your Lining",
          desc: "Velvet-like flocked surfaces in shades matched to your brand palette and checked against your box wrap and inner lining during sampling.",
        },
        {
          title: "One Set, One Factory",
          desc: "Insert, box and companion card are engineered, sampled and shipped together — the insert arrives fitted with its box.",
        },
      ],
      specs: [
        { label: "Materials", value: "EVA foam, sponge, pearl cotton (EPE) and paper-card fitments" },
        { label: "Surface", value: "Velvet-like flocked surface available on foam, matched to your box lining" },
        { label: "Cavity", value: "Die-cut to your product's exact geometry; verified on a loaded physical sample" },
        { label: "Branding", value: "No direct ink print on foam — interior branding sits on the box lining or a paired paper-card fitment" },
        { label: "MOQ", value: "From 200 sets, supplied as part of an ELAPACK box order" },
        { label: "Sample & Production", value: "Custom sample USD 30 + USD 25 shipping, made in 3–5 days (sample fee deductible against your confirmed first order); production typically 15–20 days after sample approval and payment" },
      ],
      faqs: [
        {
          q: "Can our logo be printed directly on the foam?",
          a: "No — raw and flocked foam surfaces do not hold ink or foil cleanly. Interior branding belongs on the inner box lid or on a printed paper-card fitment paired with the foam. Tell us if you want in-box copy or a logo beside the product, and we will design a foam-and-card fitment in your quotation.",
        },
        {
          q: "What is the minimum order quantity?",
          a: "Custom foam inserts are supplied as part of an ELAPACK box order starting from 200 sets. The box, the foam insert and any companion card are engineered, sampled and quoted together on one order.",
        },
        {
          q: "Which foam material is best for a fragile glass bottle?",
          a: "The right choice depends on the bottle's filled weight, neck geometry, and whether the box ships inside an outer mailer carton. For heavy glass bottles, higher-density EVA with a recessed neck cradle is common, whereas lighter dropper bottles often pair sponge or EPE with a card fitment — which is why we quote comparable options and verify protection on a loaded sample.",
        },
        {
          q: "Can the foam insert be flocked to match our box lining?",
          a: "Yes — velvet-like flocked surfaces can be applied to foam inserts, and the colour is checked directly against your box wrap and inner lining during sampling.",
        },
      ],
      customizationOptions: [
        "EVA, sponge, EPE or paper-card fitment",
        "Flocked surface colour",
        "Cavity layout and finger notches",
        "Paired printed card fitment",
      ],
      keyFacts: [
        "Supplied as part of a box order: from 200 sets, engineered and fitted to the ELAPACK box they ship in",
        "Four material options: EVA foam, sponge, pearl cotton (EPE) and paper-card fitments; velvet-like flocked surface available on foam",
        "Cavities are die-cut to your product's exact geometry and verified on a loaded physical sample",
        "Foam carries no direct ink print — interior branding sits on the box lining or a paired paper-card fitment",
        "Custom samples: made in 3–5 days — USD 30 plus USD 25 shipping (sample fee deductible against your confirmed first order)",
        "Production: typically 15–20 days after sample approval and payment; confirmed by order",
        "Shipping: from Shanghai or Shenzhen, by sea or air; DDP quoted on request",
        "Payment: T/T or PayPal",
      ],
    },
    {
      slug: "custom-rigid-drawer-box",
      name: "Custom Rigid Drawer Boxes",
      category: "Boxes",
      shortDesc: "Slide-out tray in a printed sleeve, with fitted inserts and a ribbon or tab pull — built around your product, from 200 pieces.",
      intro: "A rigid drawer box is a slide-out tray inside a printed sleeve — the box opens sideways, not from the top, so the product is revealed in layers as the tray comes out. ELAPACK makes custom rigid drawer boxes for jewelry, fragrance, gift and multi-item sets, built around your product and your artwork from 200 pieces. This page is about the drawer box as packaging: the sleeve, the tray, the pull and the insert inside it — not a storage drawer or a tool chest.",
      description: "How the box is built: the sleeve is the outer shell that holds the tray and carries the main print — your logo, colour and finish on the outside face the customer sees first. The tray is the sliding inner box that holds the product and its insert. The tray and the sleeve are specified as a pair: the product cavity is sized to your item and insert first, and the sliding fit — the clearance between the outside of the finished tray and the inside of the finished sleeve — is specified separately. The pull is the way the tray comes out: a ribbon pull, a tab, or a finger notch cut into the tray edge. A ribbon used as a drawer pull is a different detail from a tie that closes a hinged box, and its attachment and clearance at the sleeve opening are confirmed on the sample. The insert is the fitted tray inside the tray: EVA for a contoured, precise fit; sponge for soft cushioning; pearl cotton (EPE) for lightweight shock absorption; or a paper-card fitment where printed copy or a logo belongs beside the product. Flocked, velvet-touch surfaces are available on foam — see our custom foam inserts for the full material comparison.\n\nDrawer boxes suit layered or multi-item presentation — a jewelry set laid out in one tray, a fragrance gift with its accessories beside the bottle, a press-on nail set with its tools in compartments. The slide-out opening also suits repeated opening: the tray comes out and goes back without a hinged lid to align. Against the other rigid structures, the choice is a fit question, not a ranking: a magnetic closure gift box opens from a hinged lid with a magnetic flap, a drawer box slides. Our drawer box packaging guide walks through the sleeve-to-tray fit, the sample checks and the enquiry fields in full — this page is where the box gets specified and ordered.\n\nDrawer boxes are rigid boxes: printed wrap over rigid board, with the same finish range as our other rigid boxes — matt or gloss lamination, varnishing, stamping, embossing, UV coating and gold foil with Pantone colour matching. The sleeve carries the main artwork; the tray edge and pull carry the detail. Board is proposed for your product weight, dimensions and presentation requirements — a thicker board is not automatically a smoother sliding box, and board thickness alone does not establish stacking strength or transport protection, so the proposed construction is confirmed on a loaded sample with your actual product inside. If the box will ship inside an outer carton, say so in the enquiry: the transit outer and route-appropriate protection are agreed separately.\n\nHow ordering works: send your product dimensions and weight, including any accessories that must fit inside; the tray layout you have in mind and how the product must be held in place; the quantity; and your logo artwork (AI, PDF or PNG) and colour reference. We quote the sleeve and tray construction, insert, finish and sampling scope in writing within 1 business day. Approve the finished, loaded sample — tray slide, pull attachment, insert fit and print checked on the actual box, under the intended storage and handling conditions. Production runs after sample approval and payment; drawer boxes ship assembled or in the format agreed for your order — compare actual packed dimensions and assembly requirements rather than assuming one shipping arrangement.\n\nRequest a stock sample to check the tray slide and insert fit with your product inside. Ready to specify your drawer box? Send your product measurements and tray layout through our contact page for an itemized quotation.",
      image: "/images/craft/drawer-box-half-open.webp",
      gallery: ["/images/craft/drawer-box-half-open.webp"],
      galleryAlts: ["Brown linen-textured drawer box with gold-foil ELAPACK logo, tray half open with a satin ribbon pull"],
      materials: "Rigid board with printed wrap; EVA, sponge, pearl cotton (EPE) or paper-card inserts",
      moq: "200 pcs",
      leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time is separate",
      industries: ["Jewelry", "Fragrance", "Beauty", "Gift"],
      features: [
        {
          title: "Slide-Out Tray in a Sleeve",
          desc: "The box opens sideways, not from the top, so the product is revealed in layers as the tray comes out.",
        },
        {
          title: "Fitted Inserts, Four Materials",
          desc: "EVA, sponge, pearl cotton (EPE) or paper card, matched to your product — flocked EVA for high-value jewellery; paper card for plastic-free projects.",
        },
        {
          title: "Ribbon, Tab or Finger-Notch Pull",
          desc: "The pull is specified with the box, and its attachment and clearance at the sleeve opening are confirmed on the sample.",
        },
        {
          title: "Confirmed on a Loaded Sample",
          desc: "Board and build are proposed for your product's weight and dimensions, and the sliding fit is checked on a finished sample with your actual product inside.",
        },
      ],
      specs: [
        { label: "Structure", value: "Slide-out tray in a printed sleeve, rigid board" },
        { label: "Standard sizes", value: "8 × 8 × 3 and 9 × 9 × 3.2 cm (jewellery and pendants); 17 × 9 × 5 and 12 × 12 × 4 cm (eyewear and cosmetics); 20 × 5 × 3 cm (pens and tableware); 25 × 18 × 5 cm (scarves and apparel); custom sizes included" },
        { label: "Inserts", value: "EVA, sponge, pearl cotton (EPE) or paper card; flocked surface available on foam" },
        { label: "Pull", value: "Ribbon pull, tab or finger notch" },
        { label: "MOQ", value: "200 pieces, custom sizes included" },
        { label: "Sample & Production", value: "Custom sample USD 30 + USD 25 shipping, made in 3–5 days (sample fee deductible against your confirmed first order); production typically 15–20 days after sample approval and payment" },
      ],
      faqs: [
        {
          q: "What is the minimum order for custom rigid drawer boxes?",
          a: "200 pieces, custom sizes included. The sleeve, tray, insert and pull are quoted together as one box order.",
        },
        {
          q: "What should I send for a comparable quote?",
          a: "Product dimensions and weight, including any accessories that must fit inside; the tray layout and insert you need, and how the product must be held in place; the pull type (ribbon, tab or finger notch); logo artwork (AI, PDF or PNG), colour reference and finish; quantity (minimum 200 pieces); and the delivery country and target date.",
        },
        {
          q: "How is colour difference controlled?",
          a: "Bulk production is checked against your approved sample: the standard acceptance is a colour difference of ΔE ≤ 2.0 against the confirmed sample, grey scale grade 4.",
        },
        {
          q: "How is the sliding fit checked?",
          a: "On the finished, loaded sample: the tray should slide out without damaging the wrap, the pull should stay attached, and unwanted movement should be controlled. Clearance and production tolerance are separate values — ask for the proposed clearance and tolerance on the approved drawing, with the measurement points stated — and recheck fit after wrapping, folds and finishes are included, since a bare-board mock-up does not establish the fit of the decorated version.",
        },
        {
          q: "Is a drawer box better than a magnetic closure box?",
          a: "Neither structure is better in the abstract. A drawer box slides open and suits layered presentation; a magnetic box opens from a hinged lid and suits a single reveal. Compare the two on the same product fit, finish, quantity and destination, and approve the structure on a loaded sample.",
        },
        {
          q: "Can a drawer box hold a full packaging set?",
          a: "Yes — drawer boxes are a common structure inside complete packaging sets, with the tray holding the product and the sleeve carrying the set artwork. The tray, insert, tissue and any companion pouch are specified together in one order.",
        },
      ],
      customizationOptions: [
        "Sleeve print and finishes — lamination, stamping, embossing, UV coating, gold foil",
        "Ribbon, tab or finger-notch pull",
        "EVA, sponge, EPE or paper-card insert",
        "Standard or custom sizes",
      ],
      keyFacts: [
        "Minimum order: 200 pieces, custom sizes included",
        "Custom samples: made in 3–5 days — USD 30 plus USD 25 shipping (sample fee deductible against your confirmed first order); free stock samples — USD 25 shipping only, delivered in 4–7 days",
        "Production: typically 15–20 days after sample approval and payment; confirmed by order",
        "Shipping: from Shanghai or Shenzhen, by sea or air; DDP quoted on request",
        "Payment: T/T or PayPal",
        "Standard sizes: 8 × 8 × 3 cm and 9 × 9 × 3.2 cm (jewellery and pendants); 17 × 9 × 5 cm and 12 × 12 × 4 cm (eyewear and cosmetics); 20 × 5 × 3 cm (pens and tableware); 25 × 18 × 5 cm (scarves and apparel) — custom sizes included",
        "Inserts: EVA, sponge, pearl cotton (EPE) or paper card, matched to your product — flocked EVA for high-value jewellery; paper card for plastic-free projects",
        "Construction: board and build are proposed for your product's weight and dimensions, and confirmed on a loaded sample before production",
      ],
    },
    {
      slug: "custom-mailer-boxes",
      name: "Custom Mailer Boxes",
      category: "Boxes",
      shortDesc: "Printed corrugated mailer boxes with your logo inside and out — E-flute, kraft or specialty paper, six standard sizes or your own, from 200 pieces.",
      intro: "Custom mailer boxes are tuck-front corrugated boxes that ship your product and open as the unboxing. ELAPACK prints them with your logo outside and inside, in six standard sizes or made to your product, on E-flute, B-flute, F-flute or kraft board — from 200 pieces, with a custom sample in 3–5 days.",
      description: "How a mailer box is built: one die-cut sheet of corrugated board folds into a box with a hinged lid and a front tuck, so it closes without a separate lid and opens like a gift box. The outer liner carries the print, the fluted layer gives the box its crush resistance, and the inner liner can be printed too — so the customer sees your brand on the outside, under the lid and on the inside walls.\n\nChoosing the board: E-flute (1.5–1.8 mm) is the usual choice for e-commerce mailers — stiff enough to hold its shape in the post, with a flat surface that prints well. The most cost-effective full-colour build is E-flute with a 250 g white board outer liner. Kraft corrugated (1.5–3.0 mm) is left unlaminated in its natural brown and is usually printed in one colour, most often black, for brands that want a plain, recyclable look. B-flute (2.8–3.2 mm) adds cushioning and crush resistance for heavier products and long international routes. F-flute (0.8–1.2 mm) is thinner than E-flute and suits small premium boxes. For a premium feel, a specialty paper — a textured linen paper or a soft-touch paper — is wrapped over the corrugated board.\n\nPrinting and finishes: full-colour offset printing laminated onto corrugated board, flexo, digital or silkscreen printing, with Pantone spot colours on request, outside and inside. Finishes include matte, gloss or soft-touch lamination, gold or silver foil, embossing and spot UV. The method is proposed for your artwork, quantity and board, and confirmed on the sample.\n\nSizes: our six standard sizes run from 15 × 10 × 4 cm for beauty products and jewelry boxes to 36 × 26 × 6 cm for A4 documents and 14-inch laptops, all quoted as outside dimensions; any other size is made to your product at the same 200-piece minimum. The full size table, drawn to scale, is in our standard box sizes guide. Inside, a paper card insert or an EVA insert holds the product in place.\n\nHow ordering works: send your product dimensions and weight, the size you have in mind (or ask us to propose one), the board and print you want, your logo artwork (AI, PDF or PNG) and quantity. We send a written quotation within one business day and a free digital dieline preview. The custom sample costs USD 30 plus USD 25 shipping and is made in 3–5 days; production typically takes 15–20 days after sample approval and payment. Mailer boxes can be ordered together with matching pouches, tissue paper and cards as one packaging set.",
      image: "/images/products/custom-mailer-boxes/custom-mailer-boxes-hero.webp",
      gallery: [
        "/images/products/custom-mailer-boxes/custom-mailer-boxes-hero.webp",
        "/images/products/custom-mailer-boxes/custom-mailer-boxes-detail-01.webp",
        "/images/products/custom-mailer-boxes/custom-mailer-boxes-detail-02.webp",
        "/images/products/custom-mailer-boxes/custom-mailer-boxes-detail-03.webp",
        "/images/products/custom-mailer-boxes/custom-mailer-boxes-detail-04.webp",
      ],
      galleryAlts: [
        "Two custom printed mailer boxes, one open, with a blue, cream and green pattern printed outside and inside and a logo on the lid",
        "Six blue printed mailer boxes in the standard sizes T1 to T6 laid out beside a steel ruler",
        "Close-up of the cut edge of an E-flute corrugated mailer box, showing the fluted layer between a green printed liner and a kraft inner liner",
        "Kraft corrugated mailer box printed with a one-colour black logo",
        "Purple specialty paper mailer box with a gold foil logo on the lid",
      ],
      galleryRatio: "1 / 1",
      descriptionImage: "/images/products/custom-mailer-boxes/custom-mailer-boxes-description.webp",
      descriptionImageAlt: "Hand lifting the lid of a green mailer box with a printed kraft interior, holding an amber pump bottle in tissue paper",
      descriptionImageRatio: "4 / 3",
      customizeImage: "/images/products/custom-mailer-boxes/custom-mailer-boxes-customize.webp",
      customizeImageAlt: "Six kraft mailer boxes in the standard sizes T1 to T6 with a one-colour black logo, laid out beside a steel ruler",
      customizeImageRatio: "3 / 2",
      materials: "E-flute, B-flute, F-flute or kraft corrugated board; white board or specialty paper outer liner",
      moq: "200 pcs",
      leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time is separate",
      industries: ["Beauty", "Fashion", "Jewelry", "Gift"],
      features: [
        {
          title: "Printed Outside and Inside",
          desc: "Full-colour or Pantone print on the outer and inner liner, so the brand shows on the box, under the lid and on the inside walls.",
        },
        {
          title: "Six Standard Sizes, or Yours",
          desc: "From 15 × 10 × 4 cm to 36 × 26 × 6 cm outside, or made to your product at the same 200-piece minimum.",
        },
        {
          title: "E-Flute, Kraft or Specialty Paper",
          desc: "Cost-effective E-flute with a white board liner, natural kraft with one-colour print, or a specialty paper wrap for a premium feel.",
        },
        {
          title: "Inserts that Hold the Product",
          desc: "A paper card insert or an EVA insert keeps the product in place, sized to the box and confirmed on the sample.",
        },
      ],
      specs: [
        { label: "Structure", value: "Tuck-front corrugated mailer box with a hinged lid, die-cut from one sheet" },
        { label: "Standard sizes (outside)", value: "T1 15 × 10 × 4 cm; T2 20 × 14 × 4 cm; T3 27 × 16 × 5 cm; T4 25 × 20 × 7 cm; T5 32 × 22 × 12 cm; T6 36 × 26 × 6 cm; custom sizes included" },
        { label: "Board", value: "E-flute 1.5–1.8 mm (standard); B-flute 2.8–3.2 mm; F-flute 0.8–1.2 mm; kraft corrugated 1.5–3.0 mm" },
        { label: "Printing", value: "Full-colour offset laminated to corrugated, flexo, digital or silkscreen; Pantone spot colours; outside and inside print" },
        { label: "Finishes", value: "Matte, gloss or soft-touch lamination; gold or silver foil; embossing; spot UV" },
        { label: "Inserts", value: "Paper card insert or EVA insert" },
        { label: "MOQ", value: "200 pieces, custom sizes included" },
        { label: "Sample & Production", value: "Custom sample USD 30 + USD 25 shipping, made in 3–5 days; production typically 15–20 days after sample approval and payment" },
        { label: "Delivery to the US", value: "Sea or air from Shanghai or Shenzhen: about 8–12 days by air or 15–20 days by sea; DDP quoted on request" },
      ],
      faqs: [
        {
          q: "What sizes do your custom mailer boxes come in?",
          a: "Six standard sizes, measured outside: 15 × 10 × 4 cm, 20 × 14 × 4 cm, 27 × 16 × 5 cm, 25 × 20 × 7 cm, 32 × 22 × 12 cm and 36 × 26 × 6 cm. Any other size is made to your product at the same 200-piece minimum.",
        },
        {
          q: "What is the minimum order for custom mailer boxes?",
          a: "200 pieces per design, custom sizes included.",
        },
        {
          q: "Can you print the inside of the mailer box?",
          a: "Yes. The inner liner can be printed in full colour or a Pantone spot colour, so the logo or a pattern shows when the lid opens.",
        },
        {
          q: "Which board should I choose?",
          a: "For most e-commerce products, E-flute with a 250 g white board outer liner gives full-colour print at a good price. Choose natural kraft with one-colour print for a plain, recyclable look, B-flute for heavier products or long routes, and a specialty paper wrap for a premium feel.",
        },
        {
          q: "Can you match our brand colours?",
          a: "Yes. Send Pantone references with your artwork; the colours are printed as spot colours where the method allows, and checked on the physical sample before production.",
        },
        {
          q: "How is a custom mailer box different from a shipping carton?",
          a: "A shipping carton is a plain stock box bought by size. A custom mailer box is printed with your brand and sized to your product, so it is both the shipping box and the unboxing — and a box sized to the product avoids paying dimensional weight for empty space.",
        },
        {
          q: "Can you deliver custom mailer boxes to the US?",
          a: "Yes. We ship by air (about 8–12 days) or by sea (15–20 days) from Shanghai or Shenzhen, and quote DDP on request so duties and customs clearance are handled before arrival.",
        },
      ],
      customizationOptions: [
        "Six standard sizes or a custom size",
        "E-flute, B-flute, F-flute or kraft board",
        "Full-colour or Pantone print, outside and inside",
        "Lamination, foil, embossing and spot UV",
        "Paper card or EVA insert",
      ],
      keyFacts: [
        ...KEY_FACTS_LINES,
        "Mailer boxes: six standard outside sizes from 15 × 10 × 4 cm to 36 × 26 × 6 cm, printed outside and inside on E-flute, B-flute, F-flute or kraft board",
      ],
    },
    {
      slug: "custom-pr-boxes",
      name: "Custom PR Boxes",
      keyFacts: [
        ...KEY_FACTS_LINES,
        "Box, fitted insert, launch cards and finishing from one maker — the full PR kit is quoted item by item: box, insert, printed pieces, finishes and tooling",
      ],
      category: "Boxes",
      shortDesc:
        "Custom PR boxes with your logo — rigid presentation boxes or printed mailers with fitted inserts and launch cards, from 200 pieces per design.",
      intro:
        "Custom PR boxes for product launches, influencer gifting and press kits: a rigid presentation box or a printed mailer, a fitted insert cut to your products, and launch cards that carry the campaign message — made as one set by one maker, from 200 pieces per design, with a written quotation within one business day.",
      description:
        "A PR box is the first time a creator, an editor or a retail buyer holds your product, and it is often opened on camera. It has to arrive exactly as you packed it, open in the order you planned, and make each product easy to find, photograph and keep. ELAPACK makes the complete kit to order — the box, the fitted insert and the printed cards — so the colours, the logo and the fit are settled in one sample, not across three suppliers.\\n\\nStart with how the kit will travel. Rigid presentation boxes — magnetic closure, lid-and-base or drawer formats wrapped in printed or specialty paper — are the gift-like route: a substantial box that opens slowly and keeps its shape on a shelf. Choose them for VIP launches, press events and higher-value sets. A rigid box is presentation-first, so when kits are couriered to individual recipients, plan a protective outer carton around it. Printed mailer boxes are the send-out route: corrugated board printed outside and in, with a fitted insert, supplied flat and assembled at packing. A mailer travels on its own and opens straight onto your message and products, which makes it the practical choice for influencer send-outs at volume.\\n\\nInside either route, the insert is cut to your actual products. Inserts are made in EVA, sponge, pearl cotton or paper card; the surface can be flocked, and the foam itself carries no logo — branding sits on the box and the cards. Launch cards and thank-you cards are printed on 350gsm uncoated cotton stock and can be foil-stamped to match the box. Tissue paper and custom ribbon complete the set, colour- and logo-matched to the box. Each component is made to its own 200-piece minimum, so a kit of 200 boxes, 200 inserts and 200 cards is a standard order, and a later campaign can reuse the box structure with new cards.\\n\\nThe same kit logic adapts to what is being launched. Jewellery PR sets need small, exact compartments that keep pieces separated and upright. Beauty and fragrance launches are built around bottle fit — height, weight and shoulder shape set the insert cut, and the fit is checked with your bottle in the approved sample. Eyewear kits lay frames flat beside a case and a card. In each case the structure, insert material and branding method are itemised in the quotation and confirmed on the physical sample before production.\\n\\nFinishes follow the box: full-colour printing, foil stamping, embossing or debossing, spot UV and specialty papers. Artwork files are accepted in AI, PDF or PNG. Colour is accepted at ΔE ≤ 2.0 against the approved sample, grey scale grade 4. A free electronic dieline preview is drawn to your dimensions within one business day, in PDF, editable AI or PSD.\\n\\nELAPACK makes the packaging itself. Packing your products into the finished boxes and mailing them to individual recipients stays with your team or your fulfilment partner — the quotation covers the box, insert, printed pieces, finishes, tooling and shipping of the packaging to you. To start a brief, send the product dimensions and weight, the item count per kit, your preferred route (rigid or mailer), the artwork, the quantity and the destination.",
      image: "/images/placeholder/product-coming-soon.svg",
      materials: "Rigid board with printed or specialty paper wrap (presentation boxes); corrugated board (mailer boxes); inserts in EVA, sponge, pearl cotton or paper card",
      moq: "200 pcs per design",
      leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
      industries: ["Beauty", "Fragrance", "Jewelry", "Fashion", "Gift"],
      features: [
        {
          title: "Two Routes, One Kit",
          desc: "Rigid presentation boxes for VIP launches and press events, or printed mailer boxes that travel on their own — the insert, cards and finishing are planned with the box from the start.",
        },
        {
          title: "Fitted Inserts, Cut to Your Products",
          desc: "EVA, sponge, pearl cotton or paper card inserts cut to your product dimensions, with a flocked surface available; fit is checked on the physical sample.",
        },
        {
          title: "Cards That Carry the Launch",
          desc: "Launch and thank-you cards on 350gsm uncoated cotton stock, printed and foil-stamped to match the box, so the campaign message arrives inside the kit.",
        },
        {
          title: "The Full Set from One Maker",
          desc: "Box, insert, cards, tissue paper and ribbon colour- and logo-matched in one order and one sample round — no split suppliers, no mismatched colours.",
        },
      ],
      specs: [
        { label: "Box styles", value: "Rigid magnetic, lid-and-base or drawer boxes; printed corrugated mailer boxes" },
        { label: "Inserts", value: "EVA, sponge, pearl cotton or paper card, cut to your products; flocked surface available; the foam itself carries no logo" },
        { label: "Cards", value: "Launch and thank-you cards on 350gsm uncoated cotton stock" },
        { label: "Logo & finish", value: "Full-colour print, foil stamping, embossing / debossing, spot UV, specialty papers" },
        { label: "Sizes", value: "Made to your product set — send product dimensions, weight and item count; structure confirmed in the quotation and approved sample" },
        { label: "MOQ", value: "200 pcs per design (each set component at its own 200-piece minimum)" },
        { label: "Sample & Production", value: "Custom sample USD 30 + USD 25 shipping, 3–5 days (fee deductible against the confirmed first order); production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
      ],
      faqs: [
        {
          q: "What is the minimum order for custom PR boxes?",
          a: "200 pieces per design. Every campaign can carry its own design; if the kit combines a box, an insert and cards, each component has its own 200-piece minimum.",
        },
        {
          q: "Can the box, the insert and the cards come from one order?",
          a: "Yes. The box, fitted insert, launch cards, tissue paper and ribbon are made together and quoted item by item, and the full kit is checked in one sample before production.",
        },
        {
          q: "Should I choose a rigid box or a mailer box for influencer send-outs?",
          a: "A printed mailer box travels on its own and is supplied flat, which suits send-outs at volume. A rigid box gives the slower, gift-like opening for VIP launches and press events; for individual courier sends it needs a protective outer carton.",
        },
        {
          q: "Do you pack our products into the boxes and mail them to our influencer list?",
          a: "No. ELAPACK manufactures the packaging — box, insert and printed pieces. Kitting your products and mailing to individual recipients stays with your team or your fulfilment partner.",
        },
        {
          q: "How long do samples and production take?",
          a: "A custom sample costs USD 30 plus USD 25 shipping and is made in 3–5 days. Production takes 15–20 days for 200–20,000 pieces after sample approval and payment; shipping is by air or sea from Shanghai or Shenzhen, with DDP quoted on request.",
        },
      ],
      customizationOptions: [
        "Rigid magnetic, lid-and-base or drawer box, or a printed mailer box",
        "Fitted insert in EVA, sponge, pearl cotton or paper card, flocked on request",
        "Launch cards and thank-you cards on 350gsm uncoated cotton stock",
        "Full-colour or Pantone print; foil stamping, embossing and spot UV",
        "Tissue paper and custom ribbon matched to the box",
      ],
    },
    {
      slug: "custom-dust-bags",
      name: "Custom Dust Bags",
      category: "Pouches & Bags",
      shortDesc: "Custom dust bags with your logo for handbags, shoes, wallets, jewelry and scarves — velvet, cotton, non-woven, satin or microfiber, from 200 pieces.",
      intro: "Custom dust bags keep handbags, shoes and accessories clean and scuff-free in storage and in the box, and carry your logo every time the customer opens the wardrobe. ELAPACK makes them to your size in polyester velvet, cotton, non-woven, satin or microfiber, with a drawstring, ruffled top or envelope flap, from 200 pieces.",
      description: "Choosing the fabric: polyester velvet (200–250 g) is the premium choice — smooth, soft and resistant to creasing. Cotton (150–200 g) is breathable and natural, and the usual choice for handbag and shoe brands selling in the US and Europe. Non-woven (80–100 g) is the most economical option for high-volume e-commerce programmes. Satin (120 g) has a bright, smooth sheen for gift and beauty pieces, and microfiber (200 g) is soft and dense, suited to eyewear, watches and items with surfaces that scratch easily.\n\nSizes by use (width × height): handbags and purses 20 × 25 cm (small), 35 × 35 cm (medium) and 40 × 40 cm (large); shoes 30 × 40 cm for most pairs and 35 × 45 cm for ankle boots; wallets and small leather goods 13 × 18 or 16 × 22 cm; jewelry and pendants 7 × 9, 8 × 10 or 10 × 14 cm; hats and scarves 35 × 35 or 45 × 45 cm. These are starting points: every dust bag is cut to your product, so send the stored size of the item, including handles and hardware.\n\nClosures and cords: a double drawstring, pulled from both sides, closes the most securely; a single drawstring, a ruffled top or an envelope flap suit lighter items and presentation. Drawstrings come in satin ribbon, three-strand cotton cord, braided polyester cord or tassel cord.\n\nLogo methods: silkscreen printing is the most widely used; embroidery gives a raised, durable logo on velvet and canvas; hot stamping on velvet presses the pile flat to leave a debossed, shining logo in gold or silver; and a woven label sewn into the side seam adds a finished brand detail. The method is confirmed on a physical sample.\n\nHow ordering works: send the item and its stored dimensions, the fabric and closure you want, your logo artwork (AI, PDF or PNG) and quantity. We send a written quotation within one business day, make a custom sample, and start production after sample approval and payment. Dust bags can be ordered with matching boxes and tissue paper as one set. Wholesale and retail-programme orders run from the same 200-piece minimum per design. For measuring and fabric contact checks, see our custom dust bags guide.",
      image: "/images/products/custom-dust-bags/custom-dust-bags-handbag.webp",
      gallery: [
        "/images/products/custom-dust-bags/custom-dust-bags-handbag.webp",
        "/images/products/custom-dust-bags/custom-dust-bags-hero.webp",
        "/images/products/custom-dust-bags/custom-dust-bags-detail-01.webp",
        "/images/products/custom-dust-bags/custom-dust-bags-detail-02.webp",
      ],
      galleryAlts: [
        "Brown leather handbag stored in a cream cotton drawstring dust bag printed with a black logo",
        "Four natural and cream cotton drawstring dust bags in different sizes, each printed with a black logo, beside a kraft box",
        "Three cream cotton drawstring dust bags in small, medium and large sizes with cotton cords and a printed logo",
        "Six drawstring dust bags in taupe, olive, charcoal, black, cream and blush, each with a matching cord and printed logo",
      ],
      galleryRatio: "1 / 1",
      descriptionImage: "/images/products/custom-dust-bags/custom-dust-bags-description.webp",
      descriptionImageAlt: "Hands placing a brown leather handbag into a cream cotton drawstring dust bag with a printed logo",
      descriptionImageRatio: "4 / 3",
      customizeImage: "/images/products/custom-dust-bags/custom-dust-bags-customize.webp",
      customizeImageAlt: "Brown leather loafer beside a cream cotton shoe dust bag with a drawstring and printed logo, the second shoe inside",
      customizeImageRatio: "4 / 3",
      materials: "Polyester velvet, cotton, non-woven, satin or microfiber; satin ribbon, cotton, polyester or tassel cords",
      moq: "200 pcs",
      leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time is separate",
      industries: ["Fashion", "Jewelry", "Eyewear & Sunglasses", "Gift"],
      features: [
        { title: "Five Fabrics", desc: "Polyester velvet, cotton, non-woven, satin or microfiber, chosen by the item and the price point." },
        { title: "Sized to the Item", desc: "Standard sizes for handbags, shoes, wallets, jewelry, hats and scarves, or cut to your product." },
        { title: "Drawstring, Ruffle or Flap", desc: "Double or single drawstring, ruffled top or envelope flap, with ribbon, cotton, polyester or tassel cords." },
        { title: "Logo in Four Ways", desc: "Silkscreen, embroidery, hot stamping on velvet, or a woven label sewn into the seam." },
      ],
      specs: [
        { label: "Fabrics", value: "Polyester velvet 200–250 g; cotton 150–200 g; non-woven 80–100 g; satin 120 g; microfiber 200 g" },
        { label: "Handbag sizes", value: "20 × 25 cm (small), 35 × 35 cm (medium), 40 × 40 cm (large)" },
        { label: "Shoe sizes", value: "30 × 40 cm (most pairs), 35 × 45 cm (ankle boots)" },
        { label: "Accessory sizes", value: "Wallets 13 × 18 or 16 × 22 cm; jewelry 7 × 9, 8 × 10 or 10 × 14 cm; hats and scarves 35 × 35 or 45 × 45 cm; custom sizes included" },
        { label: "Closures", value: "Double drawstring, single drawstring, ruffled top or envelope flap" },
        { label: "Cords", value: "Satin ribbon, three-strand cotton cord, braided polyester cord or tassel cord" },
        { label: "Logo methods", value: "Silkscreen, embroidery, hot stamping (gold or silver on velvet), woven label" },
        { label: "MOQ", value: "200 pieces, custom sizes included" },
        { label: "Sample & Production", value: "Custom sample USD 30 + USD 25 shipping, made in 3–5 days; production typically 15–20 days after sample approval and payment" },
        { label: "Delivery to the US", value: "Sea or air from Shanghai or Shenzhen: about 8–12 days by air or 15–20 days by sea; DDP quoted on request" },
      ],
      faqs: [
        { q: "What size dust bag do I need for a handbag?", a: "Our standard handbag sizes are 20 × 25 cm for small bags, 35 × 35 cm for medium and 40 × 40 cm for large. Measure the bag in its stored shape, including handles and hardware, and we confirm the size on the sample." },
        { q: "What size is a shoe dust bag?", a: "30 × 40 cm fits most pairs, and 35 × 45 cm fits ankle boots. Tell us whether you want one bag per pair or one per shoe." },
        { q: "Which fabric is best for dust bags?", a: "Cotton is the most common choice for handbags and shoes: natural and breathable. Polyester velvet gives a premium, soft feel; non-woven is the most economical for large runs; satin and microfiber suit gifts, eyewear and items that scratch easily." },
        { q: "How is the logo added to a dust bag?", a: "Silkscreen printing is the most common. Embroidery gives a raised logo on velvet and canvas, hot stamping leaves a debossed gold or silver logo on velvet, and a woven label can be sewn into the side seam." },
        { q: "What is the minimum order for custom dust bags?", a: "200 pieces per design, custom sizes included." },
        { q: "Can you deliver custom dust bags to the US?", a: "Yes. We ship by air (about 8–12 days) or by sea (15–20 days) from Shanghai or Shenzhen, and quote DDP on request." },
      ],
      customizationOptions: [
        "Velvet, cotton, non-woven, satin or microfiber",
        "Standard or custom size",
        "Double or single drawstring, ruffled top or envelope flap",
        "Ribbon, cotton, polyester or tassel cord",
        "Silkscreen, embroidery, hot stamping or woven label",
      ],
      keyFacts: [
        ...KEY_FACTS_LINES,
        "Dust bags: polyester velvet, cotton, non-woven, satin or microfiber, in standard sizes for handbags, shoes, wallets, jewelry, hats and scarves, or cut to your product",
      ],
    },
    {
      slug: "custom-garment-bags",
      name: "Custom Garment Bags",
      category: "Pouches & Bags",
      shortDesc: "Custom garment bags with your logo for suits, dresses, coats and wedding gowns — non-woven, PEVA, cotton or canvas, from 500 pieces.",
      intro: "Custom garment bags protect suits, dresses and coats on the hanger and carry your brand from the store to the customer's wardrobe. ELAPACK makes customized garment bags in non-woven, PEVA, cotton or canvas, in suit, dress and wedding-gown lengths, with a zip, a reinforced hanger opening and your logo, from 500 pieces.",
      description: "Choosing the fabric: non-woven (80–100 g) is breathable and the most economical choice for retail programmes. PEVA (0.10–0.15 mm) is water- and moisture-resistant, semi-transparent and easy to wipe clean. Cotton or canvas (150–250 g) is natural and holds its shape, and is the usual choice for tailored suits and occasion wear.\n\nSizes by style (width × length): suits and shirts 60 × 100 cm, usually without a gusset or with a 3–5 cm gusset; dresses and coats 60 × 120 or 60 × 135 cm, with an 8–10 cm gusset recommended; wedding dresses 60 × 180 or 70 × 180 cm, with a 15–25 cm gusset recommended. The gusset is the side panel that gives the bag depth, so bulky garments hang without being pressed flat. Any other size is made to your garment.\n\nStructure: a #3 or #5 nylon zip, or a metal-tooth zip, with a metal puller; a reinforced U-shaped or round hanger opening at the top; an optional clear PE window so the garment can be identified without opening the bag; and webbing handles at the bottom so the bag can be folded over and carried.\n\nLogo methods: silkscreen printing in one or two colours is economical and durable; embroidery suits cotton and canvas for a premium, tailored look; and heat transfer prints full-colour or detailed artwork, especially on PEVA and non-woven.\n\nHow ordering works: to order personalized garment bags, send the garment type and length, the fabric, the gusset and window you want, your logo artwork (AI, PDF or PNG) and quantity, from 500 pieces. We send a written quotation within one business day. A custom sample costs USD 35 plus USD 30 shipping (USD 65 in total) and is made in 4–6 days; production typically takes 15–20 days after sample approval and payment.",
      image: "/images/products/custom-garment-bags/custom-garment-bags-hero.webp",
      gallery: [
        "/images/products/custom-garment-bags/custom-garment-bags-hero.webp",
        "/images/products/custom-garment-bags/custom-garment-bags-detail-01.webp",
        "/images/products/custom-garment-bags/custom-garment-bags-logo.webp",
        "/images/products/custom-garment-bags/custom-garment-bags-detail-02.webp",
        "/images/products/custom-garment-bags/custom-garment-bags-detail-03.webp",
        "/images/products/custom-garment-bags/custom-garment-bags-detail-04.webp",
        "/images/products/custom-garment-bags/custom-garment-bags-detail-05.webp",
        "/images/products/custom-garment-bags/custom-garment-bags-detail-06.webp",
        "/images/products/custom-garment-bags/custom-garment-bags-detail-07.webp",
      ],
      galleryAlts: [
        "Cream cotton garment bag with a printed logo hanging on a rail, zip partly open over a navy suit",
        "Four garment bags side by side on hangers: grey non-woven, semi-transparent PEVA showing a suit, cream cotton and textured canvas",
        "Close-up of a grey embroidered logo on a black garment bag below the webbing handle",
        "Grey non-woven garment bag with a clear window showing a navy jacket and a hanger opening at the top",
        "Close-up of a metal-tooth zip and metal puller at the top of a charcoal garment bag on a wooden hanger",
        "Two charcoal garment bags in suit and dress lengths hanging side by side",
        "Cotton garment bags laid flat, one open with carry handles at both ends and one folded in half",
        "Black garment bags with a white logo, one laid flat with carry handles at both ends and one folded in half",
        "Hand carrying a folded black garment bag by its webbing handles",
      ],
      galleryRatio: "1 / 1",
      descriptionImage: "/images/products/custom-garment-bags/custom-garment-bags-description.webp",
      descriptionImageAlt: "Hands unzipping a cream cotton garment bag with a printed logo to reveal a navy suit on a wooden hanger",
      descriptionImageRatio: "4 / 3",
      customizeImage: "/images/products/custom-garment-bags/custom-garment-bags-customize.webp",
      customizeImageAlt: "Stack of folded cream cotton garment bags with printed logos and zips",
      customizeImageRatio: "4 / 3",
      materials: "Non-woven, PEVA, cotton or canvas; nylon or metal zip with metal puller",
      moq: "500 pcs",
      leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time is separate",
      industries: ["Fashion", "Gift"],
      features: [
        { title: "Four Fabrics", desc: "Breathable non-woven, moisture-resistant PEVA, or natural cotton and canvas." },
        { title: "Suit, Dress and Gown Lengths", desc: "60 × 100 cm for suits up to 70 × 180 cm for wedding dresses, with a gusset sized to the garment." },
        { title: "Zip, Hanger Opening and Window", desc: "#3 or #5 nylon or metal-tooth zip, reinforced hanger opening, optional clear window and carry handles." },
        { title: "Logo by Print, Embroidery or Transfer", desc: "Silkscreen in one or two colours, embroidery on cotton and canvas, or full-colour heat transfer." },
      ],
      specs: [
        { label: "Fabrics", value: "Non-woven 80–100 g; PEVA 0.10–0.15 mm; cotton or canvas 150–250 g" },
        { label: "Suit / shirt", value: "60 × 100 cm; no gusset or 3–5 cm gusset" },
        { label: "Dress / coat", value: "60 × 120 or 60 × 135 cm; 8–10 cm gusset recommended" },
        { label: "Wedding dress", value: "60 × 180 or 70 × 180 cm; 15–25 cm gusset recommended" },
        { label: "Zip", value: "#3 or #5 nylon zip, or metal-tooth zip; metal puller" },
        { label: "Hanger opening", value: "Reinforced U-shaped or round opening at the top" },
        { label: "Window and handles", value: "Optional clear PE window; webbing handles at the bottom for folding and carrying" },
        { label: "Logo methods", value: "Silkscreen (one or two colours), embroidery, heat transfer (full colour)" },
        { label: "MOQ", value: "500 pieces per design" },
        { label: "Sample & Production", value: "Custom sample USD 35 + USD 30 shipping (USD 65 in total), made in 4–6 days; production typically 15–20 days after sample approval and payment" },
        { label: "Delivery to the US", value: "Sea or air from Shanghai or Shenzhen: about 8–12 days by air or 15–20 days by sea; DDP quoted on request" },
      ],
      faqs: [
        { q: "What size garment bag do I need for a suit?", a: "60 × 100 cm fits most suits and shirts, usually without a gusset or with a 3–5 cm gusset for thicker jackets." },
        { q: "What size garment bag fits a dress or a wedding dress?", a: "Dresses and coats usually take 60 × 120 or 60 × 135 cm with an 8–10 cm gusset. Wedding dresses take 60 × 180 or 70 × 180 cm with a 15–25 cm gusset so the skirt is not crushed." },
        { q: "Which fabric is best for a garment bag?", a: "Non-woven is breathable and economical; PEVA resists water and moisture and wipes clean; cotton and canvas look natural and hold their shape, and suit tailoring and occasion wear." },
        { q: "What is the minimum order for custom garment bags?", a: "500 pieces per design, for wholesale and retail programmes alike." },
        { q: "How much is a garment bag sample and how long does it take?", a: "A custom sample costs USD 35 plus USD 30 shipping, USD 65 in total, and is made in 4–6 days. Production typically takes 15–20 days after sample approval and payment, from 500 pieces." },
        { q: "Can the garment bag have a window and handles?", a: "Yes. A clear PE window lets the garment be identified without opening the bag, and webbing handles at the bottom let the bag be folded over and carried." },
        { q: "Can you deliver custom garment bags to the US?", a: "Yes. We ship by air (about 8–12 days) or by sea (15–20 days) from Shanghai or Shenzhen, and quote DDP on request." },
      ],
      customizationOptions: [
        "Non-woven, PEVA, cotton or canvas",
        "Suit, dress, coat or wedding-dress length",
        "Gusset width",
        "Nylon or metal-tooth zip",
        "Clear window and carry handles",
        "Silkscreen, embroidery or heat transfer logo",
      ],
      keyFacts: [
        "Minimum order: 500 pieces per design",
        "Custom sample: USD 35 plus USD 30 shipping (USD 65 in total), made in 4–6 days",
        "Production: typically 15–20 days after sample approval and payment",
        "Fabrics: non-woven 80–100 g, PEVA 0.10–0.15 mm, cotton or canvas 150–250 g",
        "Sizes: suits 60 × 100 cm; dresses and coats 60 × 120 or 60 × 135 cm; wedding dresses 60 × 180 or 70 × 180 cm; custom sizes on request",
        "Quotations: a written quotation within 1 business day of your enquiry",
        "Shipping: from Shanghai or Shenzhen, by sea or air; DDP quoted on request",
        "Payment: T/T or PayPal",
      ],
    },
    {
      slug: "custom-wine-bags",
      name: "Custom Wine Bags",
      category: "Pouches & Bags",
      shortDesc: "Custom velvet wine bags with your logo — 250 g polyester velvet, double drawstring and a base that keeps the bottle upright, sized for 750 ml, champagne, slim and mini bottles, from 200 pieces.",
      intro: "Custom wine bags turn a bottle into a gift that carries your brand. ELAPACK makes them mostly in 250 g polyester velvet, with a double drawstring and a round or folded square base so the bottle stands upright, in four standard sizes or made to your bottle, with your logo — from 200 pieces.",
      description: "Fabric: 250 g polyester velvet is our standard — it resists creasing and is strong enough to carry the weight of a full bottle. Other fabrics, colours and sizes are made to order on request.\n\nBase and closure: for a single-bottle bag we make a round base or a folded square base, so the bottle stands upright in the bag instead of leaning. A double drawstring, pulled from both sides, closes the bag around the neck.\n\nStandard sizes (flat, width × height): standard 750 ml wine bottle 15 × 35 cm, our most common size; champagne and wide-base bottles 17 × 38 cm, wider so the opening does not pull tight; ice wine and slim bottles 12 × 40 cm, for a taller, slimmer look; 187 ml mini bottles 10 × 20 cm, for gift sets and hotel minibar kits. Two-bottle bags come in two builds: a single open compartment, about 28 × 38 cm, or a bag with a sewn centre divider that keeps the bottles apart, about 32 × 38 cm. For any other bottle, send its height and widest diameter.\n\nLogo: gold or silver hot stamping presses the velvet pile flat for a debossed, shining logo; silkscreen printing and embroidery are also available. The logo method and placement are confirmed on a physical sample with your bottle inside.\n\nHow ordering works: send the bottle type or dimensions, the fabric colour, your logo artwork (AI, PDF or PNG) and quantity. We send a written quotation within one business day, make a custom sample, and start production after sample approval and payment. Wine bags can be ordered with paper gift bags — built with a reinforcement card at the handles to carry a 750 ml bottle — and matching boxes as one gift set.",
      image: "/images/products/custom-wine-bags/custom-wine-bags-hero.webp",
      gallery: [
        "/images/products/custom-wine-bags/custom-wine-bags-hero.webp",
        "/images/products/custom-wine-bags/custom-wine-bags-detail-01.webp",
        "/images/products/custom-wine-bags/custom-wine-bags-detail-02.webp",
        "/images/products/custom-wine-bags/custom-wine-bags-detail-03.webp",
        "/images/products/custom-wine-bags/custom-wine-bags-detail-04.webp",
      ],
      galleryAlts: [
        "Burgundy velvet wine bag with a double drawstring and gold foil logo on an unlabelled bottle",
        "Five velvet wine bags in burgundy, forest green, navy, black and gold, each on a bottle with a gold foil logo",
        "Close-up of a burgundy velvet wine bag gathered at the bottle neck with a braided double drawstring",
        "Forest green velvet wine bag lying on its side, showing the sewn round base that keeps the bottle upright",
        "Close-up of the stitched hem and gold foil logo on a navy velvet wine bag",
      ],
      galleryRatio: "1 / 1",
      descriptionImage: "/images/products/custom-wine-bags/custom-wine-bags-description.webp",
      descriptionImageAlt: "Hand lowering a wine bottle into a burgundy velvet wine bag with a gold foil logo",
      descriptionImageRatio: "4 / 3",
      customizeImage: "/images/products/custom-wine-bags/custom-wine-bags-customize.webp",
      customizeImageAlt: "Green and navy single-bottle velvet wine bags and a gold two-bottle wine bag, beside a steel ruler",
      customizeImageRatio: "1 / 1",
      materials: "250 g polyester velvet (standard); other fabrics on request",
      moq: "200 pcs",
      leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time is separate",
      industries: ["Gift", "Fashion"],
      features: [
        { title: "250 g Polyester Velvet", desc: "Crease-resistant and strong enough for the weight of a full bottle." },
        { title: "Stands Upright", desc: "A round base or folded square base keeps the bottle standing in the bag." },
        { title: "Single and Two-Bottle Sizes", desc: "750 ml, champagne, slim and 187 ml mini bottles, plus two-bottle bags with or without a centre divider." },
        { title: "Foil, Print or Embroidery", desc: "Gold or silver hot stamping on velvet, silkscreen or embroidery, confirmed on the sample." },
      ],
      specs: [
        { label: "Fabric", value: "250 g polyester velvet; other fabrics and colours on request" },
        { label: "750 ml wine", value: "15 × 35 cm (flat, width × height) — most common size" },
        { label: "Champagne / wide base", value: "17 × 38 cm" },
        { label: "Ice wine / slim bottle", value: "12 × 40 cm" },
        { label: "187 ml mini", value: "10 × 20 cm" },
        { label: "Two bottles", value: "About 28 × 38 cm with one open compartment; about 32 × 38 cm with a sewn centre divider" },
        { label: "Base and closure", value: "Round base or folded square base; double drawstring" },
        { label: "Logo methods", value: "Gold or silver hot stamping, silkscreen, embroidery" },
        { label: "MOQ", value: "200 pieces, custom sizes included" },
        { label: "Sample & Production", value: "Custom sample USD 30 + USD 25 shipping, made in 3–5 days; production typically 15–20 days after sample approval and payment" },
        { label: "Delivery to the US", value: "Sea or air from Shanghai or Shenzhen: about 8–12 days by air or 15–20 days by sea; DDP quoted on request" },
      ],
      faqs: [
        { q: "What size wine bag do I need for a 750 ml bottle?", a: "15 × 35 cm flat (width × height) fits a standard 750 ml wine bottle. Champagne and wide-base bottles take 17 × 38 cm, slim bottles 12 × 40 cm and 187 ml minis 10 × 20 cm." },
        { q: "Do you make two-bottle wine bags?", a: "Yes. A two-bottle bag with one open compartment is about 28 × 38 cm; with a sewn centre divider that keeps the bottles from knocking together, about 32 × 38 cm. Both are made to your bottles and confirmed on a sample." },
        { q: "What fabric are your wine bags made from?", a: "Our standard is 250 g polyester velvet — crease-resistant and strong enough for a full bottle. Other fabrics and colours are made to order on request." },
        { q: "Will the bottle stand upright in the bag?", a: "Yes. Single-bottle bags have a round base or a folded square base, so the bottle stands instead of leaning." },
        { q: "Can you put our logo on the wine bags?", a: "Yes. Gold or silver hot stamping reads best on velvet; silkscreen printing and embroidery are also available, confirmed on a sample with your bottle inside." },
        { q: "What is the minimum order for custom wine bags?", a: "200 pieces per design, custom sizes included." },
        { q: "Can you deliver custom wine bags to the US?", a: "Yes. We ship by air (about 8–12 days) or by sea (15–20 days) from Shanghai or Shenzhen, and quote DDP on request." },
      ],
      customizationOptions: [
        "750 ml, champagne, slim, mini, two-bottle or custom size",
        "Velvet colour or another fabric",
        "Round or folded square base",
        "Hot stamping, silkscreen or embroidery logo",
        "Matching paper gift bag and box",
      ],
      keyFacts: [
        ...KEY_FACTS_LINES,
        "Wine bags: 250 g polyester velvet with a double drawstring and a round or square base; 15 × 35 cm for 750 ml, 17 × 38 cm for champagne, 12 × 40 cm for slim bottles, 10 × 20 cm for 187 ml minis; two-bottle bags about 28 × 38 cm, or 32 × 38 cm with a centre divider",
      ],
    },
  {
    slug: "custom-gift-card-carriers",
    name: "Custom Gift Card Carriers & Sleeves",
    keyFacts: [
      ...KEY_FACTS_LINES,
      "Paper card sleeves and leather card holders, sized to your actual card; structure, material and logo finish are confirmed in the quotation and approved sample",
    ],
    category: "Packaging Paper",
    shortDesc:
      "Custom gift card carriers with your logo — printed paper sleeves and leather card holders, sized to your card, from 200 pieces.",
    intro:
      "Custom gift card carriers for retail, hospitality and gifting brands: printed paper card sleeves for the counter and the mailer, and leather card holders for gift cards that should feel like part of the present. Each carrier is sized to your actual card and finished with your logo — from 200 pieces, with a written quotation within one business day.",
    description:
      "A gift card is small, but the carrier decides how it is received. ELAPACK makes two families of gift card carriers to order. Paper card sleeves, envelopes and folded holders are printed on paperboard or specialty paper with your artwork, and can be finished with foil stamping, embossing or spot UV; the front panel carries the brand and the card slides in and is held by fit. Leather card holders turn the card into a keepsake: a slim leather holder with a foil or blind-debossed logo that the recipient keeps after the card is used.\n\nEvery carrier is sized from the card you will actually use. Most plastic gift cards follow the CR80 bank-card size (85.60 × 53.98 mm), but paper vouchers and oversized promotional cards often do not, so send the measured card with the enquiry. Retention — the card stays in through handling but slides out without bending — is checked on the physical sample before production.\n\nCarriers can be ordered on their own or matched to a gift box, pouch or paper bag in the same colour and logo, with each component at its own 200-piece minimum. A custom sample costs USD 30 plus USD 25 shipping and is made in 3–5 days; production takes 15–20 days for 200–20,000 pieces after sample approval and payment.",
    image: "/images/placeholder/product-coming-soon.svg",
    materials: "Paperboard or specialty paper (sleeves, envelopes, folded holders); leather (card holders)",
    moq: "200 pcs per design",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Gift", "Fashion", "Beauty", "Jewelry"],
    features: [
      {
        title: "Paper Sleeves, Printed to Your Artwork",
        desc: "Sleeves, envelopes and folded holders in paperboard or specialty paper, with foil, emboss or spot UV on the brand panel.",
      },
      {
        title: "Leather Card Holders",
        desc: "A slim leather holder with a foil or blind-debossed logo — a gift card carrier the recipient keeps.",
      },
      {
        title: "Sized to Your Card",
        desc: "Made from your measured card, standard CR80 or not, with retention and removal checked on the sample.",
      },
      {
        title: "Matched to Your Set",
        desc: "Colour and logo matched to your gift box, pouch or paper bag, ordered and sampled together.",
      },
    ],
    specs: [
      { label: "Paper carriers", value: "Sleeve, envelope or folded holder in paperboard or specialty paper; stock and weight confirmed in the quotation" },
      { label: "Leather carriers", value: "Leather card holder; leather grade, grain and colour confirmed in the quotation and approved sample" },
      { label: "Card size", value: "Made to your measured card — CR80 (85.60 × 53.98 mm) or custom" },
      { label: "Logo method", value: "Paper: printing, foil stamping, embossing / debossing, spot UV. Leather: foil stamping or blind deboss" },
      { label: "MOQ", value: "200 pcs per design" },
      { label: "Sample & Production", value: "Custom sample USD 30 + USD 25 shipping, 3–5 days (fee deductible against the confirmed first order); production 15–20 days for 200–20,000 pcs and 30–35 days for 20,000–50,000 pcs after sample approval and payment" },
    ],
    faqs: [
      {
        q: "Do you make custom gift card sleeves with a logo?",
        a: "Yes. Paper gift card sleeves, envelopes and folded holders are printed with your artwork and can be finished with foil stamping, embossing or spot UV, from 200 pieces per design.",
      },
      {
        q: "Can you make leather gift card holders?",
        a: "Yes. Leather card holders are made to your card size with a foil-stamped or blind-debossed logo. Leather grade and colour are confirmed in the quotation and on the sample.",
      },
      {
        q: "What size is a gift card carrier?",
        a: "It is made from your card. Most plastic gift cards are CR80 (85.60 × 53.98 mm), but paper vouchers and oversized cards differ, so send the measured card with the enquiry; the fit is checked on the sample.",
      },
      {
        q: "What is the minimum order for gift card carriers?",
        a: "200 pieces per design. If carriers are ordered with a box or pouch, each component has its own 200-piece minimum.",
      },
      {
        q: "How long do samples and production take?",
        a: "A custom sample costs USD 30 plus USD 25 shipping and is made in 3–5 days. Production takes 15–20 days for 200–20,000 pieces after sample approval and payment; shipping is by air or sea from Shanghai or Shenzhen, with DDP quoted on request.",
      },
    ],
    customizationOptions: [
      "Sleeve, envelope, folded holder or leather holder",
      "Card pocket sized to your actual card",
      "Printing, foil, emboss / deboss or spot UV",
      "Colour matched to your gift box or pouch",
    ],
  },
  {
    slug: "custom-zipper-makeup-bags",
    name: "Custom Zipper Makeup Bags",
    keyFacts: [
      "Minimum order: 500 pieces per design for zipper makeup bags",
      ...KEY_FACTS_LINES.slice(1),
      "Canvas, cotton, PU leather-look, nylon, velvet, satin or corduroy; flat, boxed (with a base), handled or drawstring; lined or water-resistant lining; made to your contents",
    ],
    category: "Pouches & Bags",
    shortDesc:
      "Custom zipper makeup bags with your logo — canvas, cotton, PU leather-look, nylon, velvet, satin or corduroy, flat or boxed with a base, lined or water-resistant. From 500 pieces.",
    intro:
      "Custom makeup bags and cosmetic bags with your logo, made to the kit they carry. Choose the fabric, the shape — flat, boxed with a base, with a carry handle, or a drawstring pouch — and the lining, then add your logo by silkscreen, hot stamping, embroidery, a woven label or a leather patch.",
    description:
      "A makeup bag is the piece of brand packaging customers carry every day, so it has to work as a bag first. ELAPACK makes zipper makeup bags to order in canvas, cotton, PU leather-look, nylon, velvet, satin and corduroy. Flat zip pouches suit brushes, pencils and slim kits; boxed bags with a base stand up and take compacts and bottles; a carry handle turns the bag into a travel case; and a drawstring makeup pouch is the soft, gift-friendly alternative. Inside, choose a fabric lining or a water-resistant 210D nylon or polyester lining that wipes clean after spills. Common sizes are 12 × 12 × 4 cm for a mini bag, 17 × 9 × 5 cm for the standard makeup bag, 25 × 18 × 5 cm for a full kit and 20 × 5 × 3 cm for a long brush bag (length × height × gusset), and any size can be made to your contents. Measure from the inside out: the usable space is about 1–1.5 cm smaller than the outside, so take the height of the tallest bottle and add 2–3 cm, and choose a boxed bag with a gusset base if bottles must stand upright. The logo goes on by silkscreen, hot stamping, embroidery, a woven label or a leather patch, chosen to suit the fabric. Zipper makeup bags start at 500 pieces per design; production typically takes 15–20 days after sample approval and payment, with shipping time separate.",
    image: "/images/placeholder/product-coming-soon.svg",
    materials: "Canvas, cotton, PU leather-look, nylon, velvet, satin, corduroy; fabric lining or water-resistant lining",
    moq: "500 pcs per design",
    leadTime: "Typically 15–20 days after sample approval and payment receipt; shipping time separate",
    industries: ["Beauty", "Gift", "Fashion"],
    features: [
      {
        title: "Seven Fabrics",
        desc: "Canvas, cotton, PU leather-look, nylon, velvet, satin or corduroy — chosen by how the bag will be used and the look of the brand.",
      },
      {
        title: "Flat, Boxed or Handled",
        desc: "Flat zip pouches for brushes and slim kits, boxed bags with a base for bottles and compacts, a carry handle for travel, or a drawstring pouch.",
      },
      {
        title: "Lined or Water-Resistant",
        desc: "A fabric lining for a finished inside, or a water-resistant 210D nylon or polyester lining that wipes clean after spills.",
      },
      {
        title: "Logo to Suit the Fabric",
        desc: "Silkscreen, hot stamping, embroidery, a woven label or a leather patch — matched to the fabric and approved on the sample.",
      },
    ],
    specs: [
      { label: "Styles", value: "Flat zip pouch, boxed makeup bag with a base, makeup bag with a carry handle, drawstring makeup pouch" },
      { label: "Fabrics", value: "Canvas, cotton, PU leather-look, nylon, velvet, satin, corduroy" },
      { label: "Lining", value: "Fabric lining, or water-resistant 210D nylon or polyester lining that wipes clean" },
      { label: "Common sizes (L × H × gusset)", value: "Mini 12 × 12 × 4 cm (lipstick, cushion compact, fragrance samples); Standard 17 × 9 × 5 cm (daily skincare and makeup); Full kit 25 × 18 × 5 cm (full-size bottles and brush sets); Brush bag 20 × 5 × 3 cm (brushes and pencils) — any size made to your contents" },
      { label: "Sizing method", value: "Usable space is about 1–1.5 cm smaller than the outside; bag height = tallest bottle + 2–3 cm; bottles that stand upright need a boxed bag with a gusset base" },
      { label: "Logo method", value: "Silkscreen, hot stamping, embroidery, woven label or leather patch" },
      { label: "Logo size & placement", value: "Silkscreen about 1/3–1/2 of the panel width; embroidery letters at least 5–7 mm high with lines over 1 mm; side-seam woven label 1.5 × 3.0 cm or 2 × 2 cm; keep every logo at least 2 cm from the zip and seams" },
      { label: "MOQ", value: "500 pcs per design" },
      { label: "Sample & Production", value: "Custom sample USD 30 + USD 25 shipping, 3–5 days (fee deductible against the confirmed first order); production 15–20 days after sample approval and payment" },
      { label: "Tooling", value: "Printing plates and foil plates charged separately on the first order; no tooling charge on repeat orders" },
    ],
    faqs: [
      {
        q: "Do you make custom makeup bags with a logo?",
        a: "Yes. ELAPACK makes zipper makeup bags and cosmetic bags to order in canvas, cotton, PU leather-look, nylon, velvet, satin and corduroy, with your logo by silkscreen, hot stamping, embroidery, a woven label or a leather patch.",
      },
      {
        q: "What is the minimum order for custom makeup bags?",
        a: "500 pieces per design for zipper makeup bags. Drawstring, envelope and clear PVC cosmetic pouches start at 200 pieces.",
      },
      {
        q: "Which makeup bag styles can you make?",
        a: "Flat zip pouches, boxed makeup bags with a base that stand up, makeup bags with a carry handle, and drawstring makeup pouches — each with a fabric lining or a water-resistant lining.",
      },
      {
        q: "What size should a makeup bag be?",
        a: "The common sizes are 12 × 12 × 4 cm for a mini bag, 17 × 9 × 5 cm for a standard makeup bag, 25 × 18 × 5 cm for a full kit and 20 × 5 × 3 cm for a brush bag (length × height × gusset). To size your own, remember the usable space is about 1–1.5 cm smaller than the outside: take the height of your tallest bottle and add 2–3 cm. Bottles that stand upright need a boxed bag with a gusset base.",
      },
      {
        q: "Can the lining be waterproof?",
        a: "A water-resistant lining in 210D nylon or polyester is available: it wipes clean after spills from skincare or makeup. Confirm the lining in the quotation and check it on the sample.",
      },
      {
        q: "Where should the logo go on a makeup bag?",
        a: "Keep the logo at least 2 cm from the zip and the seams; closer than that, it can be caught in the seam allowance or distorted when the bag is sewn and turned. A silkscreen logo usually takes 1/3–1/2 of the panel width, embroidered letters should be at least 5–7 mm high, and a side-seam woven label is typically 1.5 × 3.0 cm or 2 × 2 cm.",
      },
      {
        q: "How long do samples and production take?",
        a: "A custom sample costs USD 30 plus USD 25 shipping and is made in 3–5 days. Production typically takes 15–20 days after sample approval and payment; shipping is by air or sea from Shanghai or Shenzhen, with DDP quoted on request.",
      },
    ],
    customizationOptions: [
      "Fabric: canvas, cotton, PU leather-look, nylon, velvet, satin or corduroy",
      "Style: flat, boxed with a base, with handle, or drawstring",
      "Size: mini, standard, full kit, brush bag or made to your contents",
      "Lining: fabric or water-resistant",
      "Logo: silkscreen, hot stamping, embroidery, woven label or leather patch",
    ],
  },
];

export const categories = [
  "All",
  "Boxes",
  "Pouches & Bags",
  "Retail Display Props",
  "Sampling Cards",
  "Packaging Paper",
];

/** Derived: categories that actually have products, in display order. */
export const activeCategories = ["Boxes", "Pouches & Bags", "Retail Display Props", "Sampling Cards", "Packaging Paper"];

export const industries = [
  "Jewelry",
  "Eyewear & Sunglasses",
  "Fragrance",
  "Hair & Wig",
  "Beauty",
  "Fashion",
  "Gift",
];

export const solutions = [
  "Custom Packaging",
  "Materials & Finishes",
  "How It Works",
  "Sustainability",
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Related /news sourcing guides linked on each product detail page — curated, never forced. */
export const productGuides: Record<string, string[]> = {
  "custom-zipper-makeup-bags": [
    "how-to-order-custom-makeup-bags",
  ],
  "black-leather-jewelry-box": [
    "how-to-choose-custom-jewelry-boxes",
    "jewelry-box-inserts-guide",
    "necklace-bracelet-packaging-guide",
    "custom-rigid-boxes-guide",
    "surface-finishes-compared-guide",
      "ppwr-packaging-regulation-guide",
      "ppwr-recyclability-grades-guide",
  ],
  "custom-white-jewelry-box": [
    "white-jewelry-boxes-guide",
    "how-to-choose-custom-jewelry-boxes",
    "jewelry-box-inserts-guide",
    "necklace-bracelet-packaging-guide",
    "surface-finishes-compared-guide",
    "custom-rigid-boxes-guide",
      "ppwr-packaging-regulation-guide",
      "ppwr-recyclability-grades-guide",
  ],
  "custom-ring-boxes": [
    "jewelry-box-sizes-guide",
    "custom-watch-boxes-guide",
    "custom-ring-boxes-guide",
    "jewelry-box-inserts-guide",
    "packaging-inserts-guide",
    "custom-rigid-boxes-guide",
      "ppwr-packaging-regulation-guide",
      "ppwr-recyclability-grades-guide",
      "aql-sampling-defect-classification-packaging-orders",
    "packaging-quote-beyond-unit-price",
    "ring-box-materials-guide",
  ],
  "luxury-gift-box-ribbon": [
    "custom-printed-ribbon-guide",
    "magnetic-closure-vs-ribbon-tie-gift-boxes",
    "packaging-colour-tolerance-explained",
    "christmas-packaging-ordering-timeline",
      "ppwr-packaging-regulation-guide",
      "ppwr-recyclability-grades-guide",
    "gift-box-ideas-for-brands",
  ],
  "magnetic-closure-gift-box": [
    "magnetic-gift-boxes-wholesale-guide",
    "magnetic-gift-boxes-guide",
    "magnetic-closure-vs-ribbon-tie-gift-boxes",
    "custom-rigid-boxes-guide",
    "christmas-packaging-ordering-timeline",
      "ppwr-packaging-regulation-guide",
      "ppwr-recyclability-grades-guide",
      "aql-sampling-defect-classification-packaging-orders",
    "packaging-quote-beyond-unit-price",
  ],
  "custom-eyelash-packaging-boxes": [
    "how-to-customize-eyelash-boxes",
    "custom-rigid-boxes-guide",
    "packaging-inserts-guide",
      "ppwr-packaging-regulation-guide",
      "ppwr-recyclability-grades-guide",
      "ppwr-empty-space-rules-guide",
  ],
  "custom-pr-boxes": [
    "what-is-a-pr-box",
    "custom-thank-you-cards-guide",
    "subscription-box-packaging-buyers-guide",
    "die-cutting-and-dielines-guide",
  ],
  "custom-rigid-boxes": [
    "custom-rigid-boxes-guide",
    "die-cutting-and-dielines-guide",
    "gift-box-ideas-for-brands",
    "packaging-inserts-guide",
  ],
  "custom-perfume-boxes": [
    "custom-perfume-packaging-guide",
    "custom-rigid-boxes-guide",
    "packaging-inserts-guide",
      "ppwr-packaging-regulation-guide",
    "die-cutting-and-dielines-guide",
      "ppwr-recyclability-grades-guide",
      "wholesale-perfume-boxes-guide",
  ],
  "custom-perfume-sample-card-boxes": [
    "perfume-sample-cards-guide",
    "custom-perfume-packaging-guide",
    "how-to-read-a-packaging-specification-sheet",
    "custom-gift-card-boxes-guide",
      "ppwr-packaging-regulation-guide",
      "ppwr-recyclability-grades-guide",
  ],
  "custom-press-on-nail-boxes": [
    "press-on-nail-packaging-guide",
    "custom-rigid-boxes-guide",
    "packaging-inserts-guide",
      "ppwr-packaging-regulation-guide",
      "ppwr-recyclability-grades-guide",
      "ppwr-empty-space-rules-guide",
    "custom-press-on-nail-boxes-guide",
  ],
  "custom-hair-extension-boxes": [
    "custom-hair-extension-boxes-guide",
    "custom-hair-extension-packaging-guide",
    "hair-extension-packaging-ideas",
    "custom-rigid-boxes-guide",
      "ppwr-packaging-regulation-guide",
      "ppwr-recyclability-grades-guide",
  ],
  "custom-watch-boxes": [
    "custom-watch-boxes-guide",
    "custom-rigid-boxes-guide",
    "packaging-inserts-guide",
    "how-to-choose-custom-jewelry-boxes",
      "ppwr-packaging-regulation-guide",
      "ppwr-recyclability-grades-guide",
  ],
  "custom-velvet-pouches": [
    "custom-glasses-cases-pouches-guide",
    "velvet-satin-muslin-pouches-compared",
    "how-to-choose-a-custom-jewelry-pouch",
    "custom-logo-pouches-guide",
  ],
  "custom-cotton-pouches": [
    "how-to-choose-custom-drawstring-bags",
    "how-to-package-jewelry-for-shipping",
    "custom-glasses-cases-pouches-guide",
    "how-to-choose-a-custom-jewelry-pouch",
    "velvet-satin-muslin-pouches-compared",
    "custom-logo-pouches-guide",
      "custom-toiletry-bags-guide",
    "custom-clothing-apparel-packaging-guide",
  ],
  "custom-cotton-envelope-pouches": [
    "how-to-choose-custom-drawstring-bags",
    "how-to-choose-a-custom-jewelry-pouch",
    "custom-logo-pouches-guide",
    "how-to-read-a-packaging-specification-sheet",
      "custom-toiletry-bags-guide",
  ],
  "velvet-necklace-display": [
    "jewelry-display-trays-guide",
    "custom-jewelry-packaging-guide",
    "how-to-choose-custom-jewelry-boxes",
  ],
  "acrylic-earring-display": [
    "jewelry-display-trays-guide",
    "custom-jewelry-packaging-guide",
    "how-to-choose-custom-jewelry-boxes",
  ],
  "custom-tissue-paper": [
    "custom-tissue-paper-guide",
    "custom-packaging-samples-guide",
    "custom-clothing-apparel-packaging-guide",
  ],
  "custom-hang-tags": [
    "custom-clothing-apparel-packaging-guide",
    "custom-hang-tags-guide",
    "custom-packaging-samples-guide",
  ],
  "custom-foam-inserts": [
    "packaging-inserts-guide",
    "custom-jewelry-packaging-guide",
  ],
  "custom-rigid-drawer-box": [
    "drawer-box-packaging-guide",
    "packaging-inserts-guide",
    "die-cutting-and-dielines-guide",
  ],
  "custom-wine-bags": [
    "christmas-packaging-ordering-timeline",
    "velvet-satin-muslin-pouches-compared",
  ],
  "custom-dust-bags": [
    "custom-dust-bags-guide",
    "velvet-satin-muslin-pouches-compared",
    "custom-logo-pouches-guide",
  ],
  "custom-garment-bags": [
    "custom-clothing-apparel-packaging-guide",
    "custom-dust-bags-guide",
  ],
  "custom-mailer-boxes": [
    "standard-box-sizes",
    "custom-printed-boxes-guide",
    "unboxing-experience-guide",
  ],
  "kraft-paper-shopping-bag": [
    "gift-bag-sizes",
    "custom-gift-packaging-guide",
    "custom-clothing-apparel-packaging-guide",
    "custom-logo-pouches-guide",
      "candle-packaging-guide",
    "paper-shopping-bag-handle-specification",
  ],
  "stackable-jewelry-tray": [
    "jewelry-display-trays-guide",
    "packaging-inserts-guide",
    "custom-jewelry-packaging-guide",
  ],
  "velvet-jewelry-display-set": [
    "jewelry-display-trays-guide",
    "custom-jewelry-packaging-guide",
    "how-to-choose-custom-jewelry-boxes",
  ],
  "leather-envelope-pouch": [
    "how-to-choose-a-custom-jewelry-pouch",
    "velvet-satin-muslin-pouches-compared",
    "custom-logo-pouches-guide",
  ],
  "custom-satin-wig-bag": [
    "custom-wig-packaging-guide",
    "velvet-satin-muslin-pouches-compared",
    "custom-logo-pouches-guide",
      "custom-hair-extension-boxes-guide",
  ],
  "custom-satin-pouches": [
    "how-to-choose-custom-drawstring-bags",
    "custom-cosmetic-bags-guide",
    "velvet-satin-muslin-pouches-compared",
    "how-to-choose-a-custom-jewelry-pouch",
    "custom-logo-pouches-guide",
  ],
  "custom-muslin-drawstring-pouch": [
    "custom-muslin-bags-guide",
    "how-to-choose-custom-drawstring-bags",
    "velvet-satin-muslin-pouches-compared",
    "custom-clothing-apparel-packaging-guide",
  ],
  "custom-microfiber-pouches": [
    "custom-glasses-cases-pouches-guide",
    "how-to-choose-a-custom-jewelry-pouch",
    "velvet-satin-muslin-pouches-compared",
    "custom-logo-pouches-guide",
  ],
  "custom-pvc-bags": [
    "custom-cosmetic-bags-guide",
    "how-to-choose-custom-drawstring-bags",
    "custom-cosmetic-packaging-guide",
    "custom-logo-pouches-guide",
      "custom-toiletry-bags-guide",
  ],
  "custom-microfiber-cleaning-cloth-jewelry": [
    "custom-glasses-cases-pouches-guide",
    "how-to-choose-a-custom-jewelry-pouch",
  ],
  "custom-microfiber-cleaning-cloth-eyewear": [
    "custom-glasses-cases-pouches-guide",
    "how-to-choose-a-custom-jewelry-pouch",
  ],

};

