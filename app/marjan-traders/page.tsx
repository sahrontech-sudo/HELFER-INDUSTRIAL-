import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Anchor,
  Ship,
  Factory,
  PackageCheck,
  ShieldCheck,
  Headset,
  BadgeCheck,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  CheckCircle2,
  Globe2,
} from "lucide-react";

export const metadata = {
  title: "Marjan Traders | Marine & Industrial Solutions",
  description:
    "Marjan Traders, established in 2015, focuses on marine equipment, industrial solutions, quality products and reliable service. Contact our team in Bhavnagar, Gujarat.",
};

const businessHighlights = [
  {
    icon: Ship,
    title: "Marine Equipment",
    description:
      "Marine equipment solutions for relevant business and operational requirements.",
  },
  {
    icon: Factory,
    title: "Industrial Solutions",
    description:
      "Industrial product solutions to support business and equipment requirements.",
  },
  {
    icon: PackageCheck,
    title: "Quality Products",
    description:
      "A product-focused approach with attention to customer requirements.",
  },
  {
    icon: Headset,
    title: "Reliable Service",
    description:
      "Customer-focused assistance and communication for business enquiries.",
  },
];

const reasons = [
  "Established in 2015",
  "Marine and industrial business focus",
  "Product-focused customer support",
  "Direct communication with our team",
];

export default function MarjanTradersPage() {
  return (
    <main className="marjan-page">
      {/* HERO SECTION */}
     
<section className="marjan-hero">
  <div className="marjan-hero-background" aria-hidden="true" />

  <div className="marjan-container">
    <div className="marjan-hero-content">

      {/* BRAND */}
      <div className="marjan-hero-brand">
        <div className="marjan-logo-glow">
          <img
            src="/images/marjanlogo.png"
            alt="Marjan Traders"
            className="marjan-brand-logo"
          />
        </div>

        <span className="marjan-brand-name">
          MARJAN TRADERS
        </span>
      </div>

      {/* EYEBROW */}
      <span className="marjan-eyebrow">
        MARINE & INDUSTRIAL SOLUTIONS
      </span>

      {/* MAIN HEADING */}
      <h1>
        Reliable Marine.
        <br />
        <span>Strong Industrial Solutions.</span>
      </h1>

      {/* DESCRIPTION */}
      <p className="marjan-hero-description">
        Your business partner for marine equipment, industrial
        solutions and quality products, backed by a commitment
        to reliable service since 2015.
      </p>

      {/* BUTTONS */}
      <div className="marjan-button-row">
        <Link
          href="#marjan-solutions"
          className="marjan-btn marjan-btn-primary"
        >
          Explore Our Business
          <ArrowRight size={17} />
        </Link>

        <a
          href="https://wa.me/919726988333"
          target="_blank"
          rel="noopener noreferrer"
          className="marjan-btn marjan-btn-outline"
        >
          Contact Our Team
        </a>
      </div>

      {/* HIGHLIGHTS */}
      <div className="marjan-hero-highlights">
        <span>
          <CheckCircle2 size={16} />
          Since 2015
        </span>

        <span>
          <CheckCircle2 size={16} />
          Marine & Industrial
        </span>

        <span>
          <CheckCircle2 size={16} />
          Customer Support
        </span>
      </div>

    </div>

    {/* DECORATIVE ANCHOR */}
    <div className="marjan-hero-decoration" aria-hidden="true">
      <Anchor size={150} strokeWidth={0.8} />
    </div>

  </div>
</section>

      {/* TRUST STRIP */}
      <section className="marjan-trust">
        <div className="marjan-container marjan-trust-grid">
          <div className="marjan-trust-item">
            <CalendarDays />
            <div>
              <strong>Since 2015</strong>
              <span>Established business</span>
            </div>
          </div>

          <div className="marjan-trust-item">
            <Ship />
            <div>
              <strong>Marine Equipment</strong>
              <span>Marine business focus</span>
            </div>
          </div>

          <div className="marjan-trust-item">
            <Factory />
            <div>
              <strong>Industrial Solutions</strong>
              <span>Industrial product focus</span>
            </div>
          </div>

          <div className="marjan-trust-item">
            <BadgeCheck />
            <div>
              <strong>Reliable Service</strong>
              <span>Customer-focused approach</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="marjan-section">
        <div className="marjan-container marjan-about-grid">
          <div className="marjan-about-visual">
            <div className="marjan-about-image">
              <div className="marjan-image-overlay">
                <span>MARINE & INDUSTRIAL SOLUTIONS</span>
                <h3>Business Solutions Built Around Your Requirements</h3>
              </div>
            </div>

            <div className="marjan-established">
              <CalendarDays size={24} />
              <div>
                <strong>Since 2015</strong>
                <span>Marjan Traders</span>
              </div>
            </div>
          </div>

          <div className="marjan-about-content">
            <span className="marjan-section-kicker">
              ABOUT MARJAN TRADERS
            </span>

            <h2>
              A Focus on Marine & Industrial Solutions
            </h2>

            <p>
              Marjan Traders is a marine and industrial solutions
              business established in 2015. We focus on marine
              equipment, industrial solutions and quality products.
            </p>

            <p>
              Our approach is centred on understanding customer
              requirements and providing reliable service and
              business communication.
            </p>

            <ul className="marjan-check-list">
              {reasons.map((reason) => (
                <li key={reason}>
                  <CheckCircle2 size={19} />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>

            <a
              href="mailto:marjantraders.info@gmail.com"
              className="marjan-text-link"
            >
              Discuss Your Requirements
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* BUSINESS SOLUTIONS */}
      <section
        className="marjan-solutions marjan-section"
        id="marjan-solutions"
      >
        <div className="marjan-container">
          <div className="marjan-section-heading">
            <span className="marjan-section-kicker">
              WHAT WE FOCUS ON
            </span>

            <h2>
              Marine & Industrial
              <span> Business Solutions</span>
            </h2>

            <p>
              Explore the main business areas of Marjan Traders.
              Contact our team with your specific product or service
              requirements for further information.
            </p>
          </div>

          <div className="marjan-solutions-grid">
            {businessHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="marjan-solution-card"
                  key={item.title}
                >
                  <div className="marjan-solution-top">
                    <div className="marjan-solution-icon">
                      <Icon size={29} strokeWidth={1.7} />
                    </div>

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="marjan-card-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY MARJAN */}
      <section className="marjan-why">
        <div className="marjan-container marjan-why-grid">
          <div>
            <span className="marjan-section-kicker">
              WHY MARJAN TRADERS
            </span>

            <h2>
              A Reliable Business Connection for Your Requirements
            </h2>

            <p>
              We aim to build professional business relationships
              through product-focused discussions, clear communication
              and dependable customer service.
            </p>

            <a
              href="https://wa.me/919726988333"
              target="_blank"
              rel="noopener noreferrer"
              className="marjan-btn marjan-btn-light"
            >
              Talk to Our Team
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="marjan-why-points">
            <div>
              <CalendarDays />
              <span>
                <strong>Established in 2015</strong>
                <small>Business experience since 2015</small>
              </span>
            </div>

            <div>
              <Ship />
              <span>
                <strong>Marine Business Focus</strong>
                <small>Marine equipment solutions</small>
              </span>
            </div>

            <div>
              <ShieldCheck />
              <span>
                <strong>Quality-Focused Approach</strong>
                <small>Attention to product requirements</small>
              </span>
            </div>

            <div>
              <Headset />
              <span>
                <strong>Customer Communication</strong>
                <small>Direct enquiry and support channels</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="marjan-contact" id="marjan-contact">
        <div className="marjan-container">
          <div className="marjan-contact-heading">
            <span className="marjan-section-kicker">
              GET IN TOUCH
            </span>

            <h2>Let's Discuss Your Requirements</h2>

            <p>
              Contact Marjan Traders for marine equipment,
              industrial solutions and product enquiries.
            </p>
          </div>

          <div className="marjan-contact-grid">
            <div className="marjan-contact-card marjan-contact-main">
              <span className="marjan-contact-label">
                CONTACT INFORMATION
              </span>

              <h3>Connect with Marjan Traders</h3>

              <p>
                Our team is available for business enquiries and
                product-related discussions.
              </p>

              <div className="marjan-contact-detail">
                <div className="marjan-contact-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <span>Phone</span>
                  <a href="tel:+919726988333">
                    +91 9726988333
                  </a>
                </div>
              </div>

              <div className="marjan-contact-detail">
                <div className="marjan-contact-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <span>Email</span>
                  <a href="mailto:marjantraders.info@gmail.com">
                    marjantraders.info@gmail.com
                  </a>
                </div>
              </div>

              <div className="marjan-contact-detail">
                <div className="marjan-contact-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <span>Business Address</span>
                  <p>
                    Plot No. F/10/7/2/B-6,
                    <br />
                    Near Victor Wightbridge,
                    <br />
                    Madhya Road, Kumbharwada,
                    <br />
                    Bhavnagar – 364006,
                    Gujarat, India.
                  </p>
                </div>
              </div>

              <div className="marjan-contact-actions">
                <a
                  href="https://wa.me/919726988333"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="marjan-btn marjan-btn-primary"
                >
                  WhatsApp Us
                  <ArrowRight size={16} />
                </a>

                <a
                  href="mailto:marjantraders.info@gmail.com?subject=Marjan%20Traders%20Business%20Enquiry"
                  className="marjan-btn marjan-btn-dark-outline"
                >
                  Send Email
                </a>
              </div>
            </div>

            <div className="marjan-location-card">
              <div className="marjan-location-visual">
                <Globe2 size={55} strokeWidth={1.2} />
                <span>BHAVNAGAR, GUJARAT</span>
              </div>

              <div className="marjan-location-content">
                <span className="marjan-section-kicker">
                  OUR LOCATION
                </span>

                <h3>Visit Marjan Traders</h3>

                <p>
                  Plot No. F/10/7/2/B-6, Near Victor Wightbridge,
                  Madhya Road, Kumbharwada, Bhavnagar – 364006,
                  Gujarat, India.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Plot+No+F%2F10%2F7%2F2%2FB-6+Kumbharwada+Bhavnagar+Gujarat+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="marjan-text-link"
                >
                  View Location
                  <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
