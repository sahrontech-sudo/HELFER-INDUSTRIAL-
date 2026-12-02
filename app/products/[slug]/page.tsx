
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Settings,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import { products } from "../../lib/site";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found | Helfer Industrial Solutions",
    };
  }

  return {
    title: `${product.name} | Helfer Industrial Solutions`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <PageHero
        title={product.name}
        description={product.description}
        eyebrow="Product Details"
      />

      <section className="section">
        <div className="container product-detail">
          <div
            className="product-detail-visual"
            role="img"
            aria-label={`${product.name} product image`}
            style={{
              backgroundImage: `url("${product.image}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: 340,
              borderRadius: 12,
            }}
          >
            <Settings
              size={42}
              aria-hidden="true"
              style={{
                opacity: 0,
              }}
            />
          </div>

          <div>
            <p className="kicker">{product.category}</p>

            <h2>{product.name}</h2>

            <p className="lead">{product.detail}</p>

            <h3 style={{ marginTop: 28, marginBottom: 16 }}>
              Product Highlights
            </h3>

            <ul className="check-list">
              {product.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <p className="form-note" style={{ marginTop: 24 }}>
              Final specifications, compatibility, pricing and
              availability are confirmed against the actual application
              and supplier information. Contact our team before placing
              an order.
            </p>

            <div
              className="button-row"
              style={{ marginTop: 24 }}
            >
              <Link
                className="btn btn-primary"
                href={`/contact?subject=${encodeURIComponent(
                  `Enquiry: ${product.name}`
                )}`}
              >
                Request a Quote
                <ArrowRight size={16} />
              </Link>

              <Link
                className="btn btn-dark-outline"
                href="/products"
              >
                <ArrowLeft size={15} />
                All Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
