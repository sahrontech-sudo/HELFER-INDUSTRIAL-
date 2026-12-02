
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Settings,
  Headphones,
  Handshake,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import { products } from "../lib/site";

export const metadata = {
  title: "Industrial Products | Helfer Industrial Solutions",
  description:
    "Explore industrial vacuum pumps, motors, mechanical components, process equipment, instrumentation and industrial spare parts from Helfer Industrial Solutions.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Industrial Products & Equipment"
        description="Explore our range of industrial products, equipment and components. Contact our team for product specifications, compatibility and availability."
        eyebrow="Our Products"
      />

      <section className="section">
        <div className="container">
          <div
            className="trust-grid"
            style={{ marginBottom: 35 }}
          >
            <div className="trust-item">
              <ShieldCheck className="trust-icon" />
              <div>
                <strong>Product Guidance</strong>
                <span>Application-based assistance</span>
              </div>
            </div>

            <div className="trust-item">
              <Settings className="trust-icon" />
              <div>
                <strong>Wide Product Range</strong>
                <span>Industrial equipment and parts</span>
              </div>
            </div>

            <div className="trust-item">
              <Headphones className="trust-icon" />
              <div>
                <strong>Technical Support</strong>
                <span>Help with product requirements</span>
              </div>
            </div>

            <div className="trust-item">
              <Handshake className="trust-icon" />
              <div>
                <strong>Business Partnership</strong>
                <span>Long-term customer support</span>
              </div>
            </div>
          </div>

          <div className="section-heading center">
            <p className="kicker">Our Product Range</p>
            <h2>Industrial Products & Components</h2>
            <p>
              Find products for vacuum systems, mechanical equipment,
              power transmission, process applications and industrial
              maintenance.
            </p>
          </div>

          <div
            className="product-count"
            style={{
              marginBottom: 24,
              color: "var(--text-muted, #64748b)",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Showing {products.length} products
          </div>

          <div className="cards">
            {products.map((product) => (
              <article className="card" key={product.slug}>
                <div
                  className="card-image"
                  role="img"
                  aria-label={`${product.name} industrial product`}
                  style={{
                    backgroundImage: `url("${product.image}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: 210,
                  }}
                />

                <div className="card-body">
                  <p
                    className="kicker"
                    style={{ marginBottom: 8 }}
                  >
                    {product.category}
                  </p>

                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <div className="button-row">
                    <Link
                      className="btn btn-primary"
                      href={`/products/${product.slug}`}
                    >
                      View Details
                      <ArrowRight size={15} />
                    </Link>

                    <Link
                      className="btn btn-dark-outline"
                      href={`/contact?subject=${encodeURIComponent(
                        `Enquiry: ${product.name}`
                      )}`}
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div
            style={{
              textAlign: "center",
              marginTop: 50,
            }}
          >
            <p className="lead">
              Looking for a specific industrial product or spare part?
            </p>

            <p>
              Share your equipment model, part number or application
              requirements with our team.
            </p>

            <Link
              href="/contact"
              className="btn btn-primary"
              style={{ marginTop: 12 }}
            >
              Contact Our Team
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
