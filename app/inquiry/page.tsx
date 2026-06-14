import type { Metadata } from "next";
import Image from "next/image";
import { T } from "@/components/LanguageProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import InquiryForm from "./InquiryForm";

export const metadata: Metadata = {
  title: "Send Inquiry | PAURAK Smart Card Materials",
  description:
    "Send a B2B inquiry to PAURAK for PVC core sheet, PETG core sheet, PC core sheet, coated overlay, prelam/inlay sheets and card production equipment."
};

export default function InquiryPage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="PAURAK home">
          <span className="logo-frame">
            <Image src="/assets/paurak-logo.png" alt="PAURAK" width={166} height={47} priority />
          </span>
        </a>
        <nav className="main-nav" aria-label="Inquiry page navigation">
          <a href="/"><T k="nav.home" /></a>
          <a href="/products/pvc-core-sheet"><T k="nav.productPage" /></a>
          <a href="/contact"><T k="nav.contact" /></a>
        </nav>
        <LanguageSwitcher />
        <a className="header-cta" href="https://wa.me/8613575957098">
          <T k="cta.whatsapp" />
        </a>
      </header>

      <section className="inquiry-page">
        <div className="inquiry-intro">
          <div className="breadcrumb"><T k="inquiry.breadcrumb" /></div>
          <h1><T k="inquiry.title" /></h1>
          <p><T k="inquiry.description" /></p>
          <div className="inquiry-proof">
            <span><T k="inquiry.reply" /></span>
            <span>WhatsApp: +86 13575957098</span>
            <span><T k="inquiry.required" /></span>
          </div>
        </div>

        <div className="inquiry-shell">
          <div className="inquiry-image-panel">
            <Image
              src="/assets/paurak-consultation.png"
              alt="PAURAK technical sales advisor discussing smart card material samples"
              width={1536}
              height={864}
              priority
            />
            <div>
              <strong><T k="inquiry.support.title" /></strong>
              <span><T k="inquiry.support.text" /></span>
            </div>
          </div>
          <div className="inquiry-form-panel">
            <p className="product-kicker"><T k="inquiry.form.kicker" /></p>
            <h2><T k="inquiry.form.title" /></h2>
            <InquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
