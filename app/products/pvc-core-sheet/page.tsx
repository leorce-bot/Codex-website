import type { Metadata } from "next";
import Image from "next/image";
import { I18nInput, I18nTextarea, T } from "@/components/LanguageProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const specs = [
  ["Material", "PVC / rPVC core sheet"],
  ["Common thickness", "0.10-0.80 mm"],
  ["Color options", "White, black and transparent"],
  ["Vicat softening point", "Approx. 76-78 +/- 2 C, depending on grade"],
  ["Surface tension", "34-44 dynes/cm"],
  ["Tensile strength", ">= 40 MPa"],
  ["Typical use", "Banking cards, membership cards, SIM cards and laminated card bodies"],
  ["Customization", "Thickness, color, sheet size, surface treatment and packing"]
];

const productFaqs = [
  {
    question: "What is PVC core sheet used for in card making?",
    answer:
      "PVC core sheet is used as the printable or structural card body layer before lamination. It can be combined with coated overlay, magnetic stripe overlay or inlay sheets depending on the final card type."
  },
  {
    question: "Can PAURAK supply rPVC core sheet for eco-focused card projects?",
    answer:
      "Yes. PAURAK can discuss PVC and rPVC card core options according to the project target, application, thickness and destination market requirements."
  },
  {
    question: "What thickness should I choose for card core material?",
    answer:
      "The thickness depends on the target finished card thickness, overlay structure, chip or inlay design and lamination process. Share your card construction and PAURAK can suggest a suitable material path."
  },
  {
    question: "Can I request samples before a bulk order?",
    answer:
      "Samples can be arranged based on material grade, thickness, color and application. Include your destination country and card type when sending an inquiry."
  }
];

export const metadata: Metadata = {
  title: "PVC / rPVC Core Sheet for Card Making | PAURAK",
  description:
    "PAURAK supplies PVC and rPVC core sheet for card making, including white, black and transparent card base material from 0.10-0.80 mm with OEM/ODM support.",
  keywords: [
    "PVC core sheet for card making",
    "rPVC core sheet supplier",
    "PVC card base material",
    "white PVC core sheet",
    "smart card material supplier"
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "PVC / rPVC Core Sheet for Card Making",
      brand: {
        "@type": "Brand",
        name: "PAURAK"
      },
      description:
        "PVC and rPVC core sheet for laminated smart cards, banking cards, SIM cards, membership cards and general card production.",
      category: "Smart Card Materials",
      manufacturer: {
        "@type": "Organization",
        name: "Yiwu Paurak Machinery Import&Export Co., Ltd."
      }
    },
    {
      "@type": "FAQPage",
      mainEntity: productFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer
        }
      }))
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.paurak.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Products",
          item: "https://www.paurak.com/products"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "PVC / rPVC Core Sheet",
          item: "https://www.paurak.com/products/pvc-core-sheet"
        }
      ]
    }
  ]
};

export default function PvcCoreSheetPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductHeader />
      <section className="product-hero">
        <div className="breadcrumb"><T k="productPage.breadcrumb" /></div>
        <div className="product-hero-grid">
          <div>
            <h1><T k="productPage.title" /></h1>
            <p><T k="productPage.description" /></p>
            <div className="product-actions">
              <a className="primary-button" href="#product-inquiry">
                <T k="cta.quote" />
              </a>
              <a className="secondary-button" href="/assets/paurak-product-catalog.pdf" download>
                <T k="cta.downloadCatalog" />
              </a>
            </div>
          </div>
          <div className="product-visual">
            <Image
              src="/assets/pvc-core-sheet-hero.png"
              alt="PAURAK PVC and rPVC core sheet material layers"
              width={1536}
              height={864}
              priority
            />
          </div>
        </div>
      </section>

      <section className="product-layout">
        <aside className="product-sidebar">
          <a href="#overview"><T k="productPage.sidebar.overview" /></a>
          <a href="#specifications"><T k="productPage.sidebar.specifications" /></a>
          <a href="#applications"><T k="productPage.sidebar.applications" /></a>
          <a href="#faq"><T k="productPage.sidebar.faq" /></a>
          <a href="#product-inquiry"><T k="productPage.sidebar.inquiry" /></a>
        </aside>
        <div className="product-content">
          <section className="product-block" id="overview">
            <p className="product-kicker"><T k="productPage.overview.kicker" /></p>
            <h2><T k="productPage.overview.title" /></h2>
            <p><T k="productPage.overview.description" /></p>
            <div className="product-feature-grid">
              <div>
                <strong><T k="productPage.feature.material.title" /></strong>
                <span><T k="productPage.feature.material.text" /></span>
              </div>
              <div>
                <strong><T k="productPage.feature.support.title" /></strong>
                <span><T k="productPage.feature.support.text" /></span>
              </div>
              <div>
                <strong><T k="productPage.feature.buyer.title" /></strong>
                <span><T k="productPage.feature.buyer.text" /></span>
              </div>
            </div>
            <div className="product-image-band">
              <Image
                src="/assets/paurak-factory-quality.png"
                alt="PAURAK technicians inspecting card core and overlay materials"
                width={1536}
                height={864}
              />
              <div>
                <strong><T k="productPage.image.title" /></strong>
                <span><T k="productPage.image.text" /></span>
              </div>
            </div>
          </section>

          <section className="product-block" id="specifications">
            <p className="product-kicker"><T k="productPage.specs.kicker" /></p>
            <h2><T k="productPage.specs.title" /></h2>
            <div className="spec-table">
              {specs.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="product-block" id="applications">
            <p className="product-kicker"><T k="productPage.apps.kicker" /></p>
            <h2><T k="productPage.apps.title" /></h2>
            <div className="product-chip-grid">
              {[
                "Banking cards",
                "Membership and loyalty cards",
                "SIM / Nano SIM / Micro SIM cards",
                "Access control cards",
                "Printed blank cards",
                "General laminated cards"
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </section>

          <section className="product-block dark-product-block">
            <p className="product-kicker"><T k="productPage.notes.kicker" /></p>
            <h2><T k="productPage.notes.title" /></h2>
            <ol>
              <li>Target finished card thickness and card structure.</li>
              <li>Required core sheet thickness, color and sheet size.</li>
              <li>Overlay type, magnetic stripe requirement or inlay design.</li>
              <li>Printing, lamination and punching workflow compatibility.</li>
              <li>Destination country, sample request and estimated order quantity.</li>
            </ol>
          </section>

          <section className="product-block" id="faq">
            <p className="product-kicker"><T k="productPage.faq.kicker" /></p>
            <h2><T k="productPage.faq.title" /></h2>
            <div className="product-faq">
              {productFaqs.map((faq) => (
                <article key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="product-inquiry" id="product-inquiry">
        <div className="product-inquiry-copy">
          <p className="product-kicker"><T k="productPage.quote.kicker" /></p>
          <h2><T k="productPage.quote.title" /></h2>
          <span><T k="productPage.quote.description" /></span>
          <div className="product-trust-image">
            <Image
              src="/assets/paurak-consultation.png"
              alt="PAURAK technical sales advisor discussing card material samples with a buyer"
              width={1536}
              height={864}
            />
          </div>
        </div>
        <form className="quote-form">
          <label>
            <T k="form.name" />
            <I18nInput name="name" type="text" placeholderKey="form.placeholder.name" required />
          </label>
          <label>
            <T k="form.email" />
            <I18nInput name="email" type="email" placeholderKey="form.placeholder.email" required />
          </label>
          <label>
            <T k="form.country" />
            <I18nInput name="country" type="text" placeholderKey="form.placeholder.country" required />
          </label>
          <label>
            <T k="form.productRequirement" />
            <I18nInput name="requirement" type="text" placeholderKey="form.placeholder.pvc" />
          </label>
          <label className="full-field">
            <T k="form.message" />
            <I18nTextarea name="message" placeholderKey="form.placeholder.productMessage" />
          </label>
          <button type="submit"><T k="cta.submitInquiry" /></button>
        </form>
      </section>

      <footer className="footer" id="contact">
        <div>
          <span className="footer-logo">
            <Image src="/assets/paurak-logo.png" alt="PAURAK" width={140} height={40} />
          </span>
          <p><T k="footer.company" /></p>
          <p><T k="footer.address" /></p>
        </div>
        <div>
          <h3><T k="footer.contact" /></h3>
          <a href="mailto:harvey@paurak.com">harvey@paurak.com</a>
          <a href="https://wa.me/8613575957098">WhatsApp: +86 13575957098</a>
          <a href="/assets/paurak-product-catalog.pdf" download>
            <T k="cta.downloadCatalog" />
          </a>
        </div>
        <div>
          <h3><T k="footer.relatedProducts" /></h3>
          <a href="/products/petg-core-sheet"><T k="product.petg.name" /></a>
          <a href="/products/pc-core-sheet"><T k="product.pc.name" /></a>
          <a href="/products/coated-overlay"><T k="product.overlay.name" /></a>
        </div>
      </footer>
    </main>
  );
}

function ProductHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="PAURAK home">
        <span className="logo-frame">
          <Image src="/assets/paurak-logo.png" alt="PAURAK" width={166} height={47} priority />
        </span>
      </a>
      <nav className="main-nav" aria-label="Product page navigation">
        <a href="/#products"><T k="nav.products" /></a>
        <a href="/#applications"><T k="nav.applications" /></a>
        <a href="/#factory"><T k="nav.factory" /></a>
        <a href="/#about"><T k="nav.about" /></a>
        <a href="/#contact"><T k="nav.contact" /></a>
      </nav>
      <LanguageSwitcher />
      <a className="header-cta" href="#product-inquiry">
        <T k="cta.quote" />
      </a>
    </header>
  );
}
