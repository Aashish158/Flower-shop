import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <div>
      <SiteHeader />
      <main className="container" style={{ padding: "80px var(--container-px)", textAlign: "center" }}>
        <h1 className="section-title" style={{ marginBottom: "12px" }}>
          Page Not Found
        </h1>
        <p className="section-subtitle" style={{ marginBottom: "28px" }}>
          The bouquet or page you&apos;re looking for couldn&apos;t be found.
        </p>
        <Link href="/" className="cta-pill cta-pill-lg">
          Back to Home
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
