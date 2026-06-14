import type { Metadata } from "next";
import Image from "next/image";
import { I18nInput, I18nTextarea, T } from "@/components/LanguageProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const contactMethods = [
  {
    labelKey: "form.email",
    value: "harvey@paurak.com",
    href: "mailto:harvey@paurak.com",
    noteKey: "contact.email.note"
  },
  {
    labelKey: "cta.whatsapp",
    value: "+86 13575957098",
    href: "https://wa.me/8613575957098",
    noteKey: "contact.whatsapp.note"
  },
  {
    labelKey: "contact.location",
    value: "No.103, Cahoyong Road, Shangxi Town, Yiwu, Zhejiang, China",
    href: "#location",
    noteKey: "contact.location.note"
  }
] as const;

const companyAddress = "No.103, Cahoyong Road, Shangxi Town, Yiwu, Zhejiang, China";
const osmSearchUrl =
  "https://www.openstreetmap.org/search?query=No.103%2C%20Cahoyong%20Road%2C%20Shangxi%20Town%2C%20Yiwu%2C%20Zhejiang%2C%20China";
const osmEmbedUrl =
  "https://www.openstreetmap.org/export/embed.html?bbox=119.8500%2C29.1400%2C120.0800%2C29.3400&layer=mapnik&marker=29.2400%2C119.9600";

const inquirySteps = [
  "Tell us your target card type and application.",
  "Share material, thickness, color, overlay or inlay requirements.",
  "Confirm quantity, destination country and timeline.",
  "PAURAK replies with a practical material path and quotation details."
];

const contactFaqs = [
  {
    question: "What information should I include in my inquiry?",
    answer:
      "Include product type, thickness, color, quantity, destination country, card application and whether you need overlay, inlay sheets or production equipment."
  },
  {
    question: "Can PAURAK recommend materials if I only know the card application?",
    answer:
      "Yes. Share the target card use, finished card structure and production process. PAURAK can help match PVC, PETG, PC, overlay or inlay options."
  },
  {
    question: "Do you support distributors and card factories?",
    answer:
      "Yes. PAURAK supports importers, distributors, EPC/project buyers and overseas card manufacturers with OEM/ODM card material supply."
  }
];

export const metadata: Metadata = {
  title: "Contact PAURAK | Smart Card Materials Supplier",
  description:
    "Contact PAURAK for PVC core sheet, PETG core sheet, PC core sheet, coated overlay, prelam/inlay sheets and card production equipment quotations.",
  keywords: [
    "contact PAURAK",
    "smart card material supplier contact",
    "PVC core sheet quotation",
    "coated overlay supplier China"
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Yiwu Paurak Machinery Import&Export Co., Ltd.",
      alternateName: "PAURAK",
      email: "harvey@paurak.com",
      telephone: "+86 13575957098",
      address: {
        "@type": "PostalAddress",
        streetAddress: "No.103, Cahoyong Road, Shangxi Town",
        addressLocality: "Yiwu City",
        addressRegion: "Zhejiang Province",
        addressCountry: "CN"
      },
      logo: "https://www.paurak.com/assets/paurak-logo.png",
      sameAs: [
        "https://www.linkedin.com/in/harvey-liu-79b23b7a/",
        "https://www.youtube.com/@harveyliu4049"
      ]
    },
    {
      "@type": "FAQPage",
      mainEntity: contactFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer
        }
      }))
    }
  ]
};

export default function ContactPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactHeader />
      <section className="contact-hero">
        <div className="contact-hero-copy">
          <div className="breadcrumb"><T k="contact.breadcrumb" /></div>
          <h1><T k="contact.title" /></h1>
          <p><T k="contact.description" /></p>
          <div className="contact-actions">
            <a className="primary-button" href="#contact-form">
              <T k="cta.sendInquiry" />
            </a>
            <a className="secondary-button" href="https://wa.me/8613575957098">
              <T k="cta.whatsapp" />
            </a>
          </div>
        </div>
        <div className="contact-hero-image">
          <Image
            src="/assets/paurak-consultation.png"
            alt="PAURAK technical sales advisor discussing smart card material samples"
            width={1536}
            height={864}
            priority
          />
        </div>
      </section>

      <section className="contact-methods" aria-label="PAURAK contact methods">
        {contactMethods.map((method) => (
          <a key={method.value} href={method.href}>
            <span><T k={method.labelKey} /></span>
            <strong>{method.value}</strong>
            <p><T k={method.noteKey} /></p>
          </a>
        ))}
      </section>

      <section className="contact-main" id="contact-form">
        <div className="contact-form-panel">
          <p className="product-kicker"><T k="contact.form.kicker" /></p>
          <h2><T k="contact.form.title" /></h2>
          <form className="quote-form">
            <input type="hidden" name="sourcePage" value="contact" />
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
              <T k="form.productInterest" />
              <I18nInput
                name="productInterest"
                type="text"
                placeholderKey="form.placeholder.products"
                required
              />
            </label>
            <label className="full-field">
              <T k="form.requirementDetails" />
              <I18nTextarea
                name="message"
                placeholderKey="form.placeholder.message"
              />
            </label>
            <button type="submit"><T k="cta.submitInquiry" /></button>
          </form>
        </div>

        <aside className="contact-trust-card">
          <Image
            src="/assets/harvey-liu.jpg"
            alt="Harvey Liu from PAURAK"
            width={520}
            height={520}
          />
          <div>
            <p className="product-kicker"><T k="contact.trust.kicker" /></p>
            <h3><T k="contact.trust.title" /></h3>
            <p><T k="contact.trust.text" /></p>
            <a href="mailto:harvey@paurak.com">harvey@paurak.com</a>
          </div>
        </aside>
      </section>

      <section className="contact-process">
        <div>
          <p className="product-kicker"><T k="contact.process.kicker" /></p>
          <h2><T k="contact.process.title" /></h2>
        </div>
        <ol>
          {inquirySteps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      <section className="contact-location" id="location">
        <div>
          <p className="product-kicker"><T k="contact.location.kicker" /></p>
          <h2>{companyAddress}</h2>
          <p><T k="contact.location.text" /></p>
          <div className="contact-socials">
            <a href="https://www.linkedin.com/in/harvey-liu-79b23b7a/">LinkedIn</a>
            <a href="https://www.youtube.com/@harveyliu4049">YouTube</a>
            <a href="/assets/paurak-product-catalog.pdf" download>
              <T k="cta.downloadCatalog" />
            </a>
            <a href={osmSearchUrl}>Open in OpenStreetMap</a>
          </div>
        </div>
        <div className="location-map-card">
          <iframe
            title="PAURAK company location on OpenStreetMap"
            src={osmEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="map-caption">
            <span>PAURAK</span>
            <strong>Shangxi Town, Yiwu</strong>
            <p>{companyAddress}</p>
          </div>
        </div>
      </section>

      <section className="contact-faq">
        <div className="section-heading">
          <p><T k="contact.faq.kicker" /></p>
          <h2><T k="contact.faq.title" /></h2>
        </div>
        <div className="product-faq">
          {contactFaqs.map((faq) => (
            <article key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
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
          <h3><T k="footer.coreProducts" /></h3>
          <a href="/products/pvc-core-sheet"><T k="product.pvc.name" /></a>
          <a href="/products/coated-overlay"><T k="product.overlay.name" /></a>
          <a href="/products/prelam-inlay-sheet"><T k="product.inlay.name" /></a>
        </div>
      </footer>
    </main>
  );
}

function ContactHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="PAURAK home">
        <span className="logo-frame">
          <Image src="/assets/paurak-logo.png" alt="PAURAK" width={166} height={47} priority />
        </span>
      </a>
      <nav className="main-nav" aria-label="Contact page navigation">
        <a href="/#products"><T k="nav.products" /></a>
        <a href="/#applications"><T k="nav.applications" /></a>
        <a href="/#factory"><T k="nav.factory" /></a>
        <a href="/#about"><T k="nav.about" /></a>
        <a href="/products/pvc-core-sheet"><T k="nav.productPage" /></a>
      </nav>
      <LanguageSwitcher />
      <a className="header-cta" href="#contact-form">
        <T k="cta.quote" />
      </a>
    </header>
  );
}
