"use client";

import SiteHeader from "@/components/SiteHeader";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="container" style={{ padding: 'var(--section-py) 0' }}>
        <h1>About Us</h1>
        <p>
          Blush & Blooms is a boutique flower shop based in Tokha, dedicated to crafting
          beautiful arrangements for every occasion. Our passion lies in bringing joy
          through fresh, thoughtfully curated blossoms.
        </p>
        <p>
          We source the finest seasonal flowers and create bespoke designs that speak
          the language of love. Whether you are celebrating a birthday, wedding, or
          simply want to brighten someone's day, we are here to make it unforgettable.
        </p>
      </main>
    </>
  );
}
