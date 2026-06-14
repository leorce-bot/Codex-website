import Image from "next/image";
import { I18nInput, I18nTextarea, T } from "@/components/LanguageProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { translations } from "@/lib/i18n";

const products = [
  {
    nameKey: "product.pvc.name",
    href: "/products/pvc-core-sheet",
    detailKey: "product.pvc.detail",
    specs: "0.10-0.80 mm"
  },
  {
    nameKey: "product.petg.name",
    href: "/products/petg-core-sheet",
    detailKey: "product.petg.detail",
    specs: "0.10-0.40 mm"
  },
  {
    nameKey: "product.pc.name",
    href: "/products/pc-core-sheet",
    detailKey: "product.pc.detail",
    specs: "Vicat 135 +/- 3 C"
  },
  {
    nameKey: "product.overlay.name",
    href: "/products/coated-overlay",
    detailKey: "product.overlay.detail",
    specs: "Peel strength >= 6.0 N/cm"
  },
  {
    nameKey: "product.inlay.name",
    href: "/products/prelam-inlay-sheet",
    detailKey: "product.inlay.detail",
    specs: "OEM/ODM"
  },
  {
    nameKey: "product.machine.name",
    href: "/products/card-lamination-machine",
    detailKey: "product.machine.detail",
    specs: "Production support"
  }
] as const;

const markets = ["UAE", "Saudi Arabia", "India", "Nigeria", "South Africa", "South America"];

const materialPath = [
  ["01", "path.application", "path.application.detail"],
  ["02", "path.material", "path.material.detail"],
  ["03", "path.sample", "path.sample.detail"],
  ["04", "path.production", "path.production.detail"]
] as const;

const faqs = [
  {
    questionKey: "faq.materials.q",
    answerKey: "faq.materials.a"
  },
  {
    questionKey: "faq.choose.q",
    answerKey: "faq.choose.a"
  },
  {
    questionKey: "faq.oem.q",
    answerKey: "faq.oem.a"
  },
  {
    questionKey: "faq.samples.q",
    answerKey: "faq.samples.a"
  }
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Yiwu Paurak Machinery Import&Export Co., Ltd.",
      alternateName: "PAURAK",
      url: "https://www.paurak.com",
      logo: "/assets/paurak-logo.png",
      foundingDate: "2011",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Yiwu City",
        addressRegion: "Zhejiang Province",
        addressCountry: "CN"
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "harvey@paurak.com",
        telephone: "+86 13575957098",
        contactType: "sales"
      }
    },
    {
      "@type": "ItemList",
      name: "PAURAK smart card material product categories",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: translations.en[product.nameKey],
        url: product.href
      }))
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: translations.en[faq.questionKey],
        acceptedAnswer: {
          "@type": "Answer",
          text: translations.en[faq.answerKey]
        }
      }))
    }
  ]
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeHeader />
      <Hero />
      <ProductSystem />
      <MaterialPath />
      <FactoryTrust />
      <FounderInquiry />
      <FAQ />
      <Footer />
      <a
        className="whatsapp-float"
        href="https://wa.me/8613575957098"
        aria-label="Contact PAURAK on WhatsApp"
      >
        WA
      </a>
    </main>
  );
}

function HomeHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="PAURAK home">
        <span className="logo-frame">
          <Image src="/assets/paurak-logo.png" alt="PAURAK" width={166} height={47} priority />
        </span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#products"><T k="nav.products" /></a>
        <a href="#path"><T k="nav.solutions" /></a>
        <a href="#factory"><T k="nav.factory" /></a>
        <a href="#about"><T k="nav.about" /></a>
        <a href="/products/pvc-core-sheet"><T k="nav.productPage" /></a>
        <a href="/contact"><T k="nav.contact" /></a>
      </nav>
      <LanguageSwitcher />
      <a className="header-cta" href="#quote">
        <T k="cta.quote" />
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="home-hero" id="home">
      <div className="home-hero-copy">
        <h1><T k="home.hero.title" /></h1>
        <p><T k="home.hero.description" /></p>
        <div className="home-hero-actions">
          <a className="primary-button" href="#quote">
            <T k="cta.quote" />
          </a>
          <a className="secondary-button" href="/assets/paurak-product-catalog.pdf" download>
            <T k="cta.downloadCatalog" />
          </a>
        </div>
        <div className="market-strip">
          {markets.map((market) => (
            <span key={market}>{market}</span>
          ))}
        </div>
      </div>
      <div className="home-hero-media">
        <Image
          src="/assets/pvc-core-sheet-hero.png"
          alt="PAURAK smart card core sheet and overlay material layers"
          width={1536}
          height={864}
          priority
        />
      </div>
      <div className="home-proof-row" aria-label="PAURAK company facts">
        <div>
          <strong>2011</strong>
          <span><T k="home.proof.founded" /></span>
        </div>
        <div>
          <strong>30,000+ m2</strong>
          <span><T k="home.proof.factory" /></span>
        </div>
        <div>
          <strong>OEM/ODM</strong>
          <span><T k="home.proof.custom" /></span>
        </div>
        <div>
          <strong>Global</strong>
          <span><T k="home.proof.delivery" /></span>
        </div>
      </div>
    </section>
  );
}

function ProductSystem() {
  return (
    <section className="home-section" id="products">
      <div className="home-section-head">
        <div>
          <p><T k="home.products.kicker" /></p>
          <h2><T k="home.products.title" /></h2>
        </div>
        <a href="/products/pvc-core-sheet"><T k="home.products.link" /></a>
      </div>
      <div className="home-product-grid">
        {products.map((product) => (
          <a key={product.nameKey} href={product.href}>
            <span>{product.specs}</span>
            <h3><T k={product.nameKey} /></h3>
            <p><T k={product.detailKey} /></p>
          </a>
        ))}
      </div>
    </section>
  );
}

function MaterialPath() {
  return (
    <section className="home-path" id="path">
      <div>
        <p><T k="home.path.kicker" /></p>
        <h2><T k="home.path.title" /></h2>
        <span><T k="home.path.description" /></span>
      </div>
      <ol>
        {materialPath.map(([number, title, detail]) => (
          <li key={title}>
            <strong>{number}</strong>
            <h3><T k={title} /></h3>
            <p><T k={detail} /></p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function FactoryTrust() {
  return (
    <section className="home-factory" id="factory">
      <div className="home-factory-image">
        <Image
          src="/assets/paurak-factory-quality.png"
          alt="PAURAK factory quality inspection for smart card materials"
          width={1536}
          height={864}
        />
      </div>
      <div className="home-factory-copy">
        <p><T k="home.factory.kicker" /></p>
        <h2><T k="home.factory.title" /></h2>
        <span><T k="home.factory.description" /></span>
        <div className="factory-list">
          <div><T k="home.factory.item1" /></div>
          <div><T k="home.factory.item2" /></div>
          <div><T k="home.factory.item3" /></div>
          <div><T k="home.factory.item4" /></div>
        </div>
      </div>
    </section>
  );
}

function FounderInquiry() {
  return (
    <section className="home-founder" id="about">
      <div className="home-founder-copy">
        <p><T k="home.founder.kicker" /></p>
        <h2><T k="home.founder.title" /></h2>
        <span><T k="home.founder.description" /></span>
        <div className="contact-row">
          <a href="mailto:harvey@paurak.com">harvey@paurak.com</a>
          <a href="https://wa.me/8613575957098"><T k="cta.whatsapp" /></a>
          <a href="/contact"><T k="nav.contact" /></a>
        </div>
      </div>
      <form className="home-inquiry-form" id="quote">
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
          <I18nInput name="requirement" type="text" placeholderKey="form.placeholder.homeProducts" />
        </label>
        <label className="full-field">
          <T k="form.message" />
          <I18nTextarea name="message" placeholderKey="form.placeholder.homeMessage" />
        </label>
        <button type="submit"><T k="cta.submitInquiry" /></button>
      </form>
    </section>
  );
}

function FAQ() {
  return (
    <section className="home-section" id="blog">
      <div className="home-section-head">
        <div>
          <p><T k="home.faq.kicker" /></p>
          <h2><T k="home.faq.title" /></h2>
        </div>
      </div>
      <div className="home-faq-grid">
        {faqs.map((faq) => (
          <article key={faq.questionKey}>
            <h3><T k={faq.questionKey} /></h3>
            <p><T k={faq.answerKey} /></p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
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
        <a href="/contact"><T k="nav.contact" /></a>
      </div>
      <div>
        <h3><T k="footer.coreProducts" /></h3>
        <a href="/products/pvc-core-sheet"><T k="product.pvc.name" /></a>
        <a href="/products/coated-overlay"><T k="product.overlay.name" /></a>
        <a href="/products/prelam-inlay-sheet"><T k="product.inlay.name" /></a>
      </div>
    </footer>
  );
}
