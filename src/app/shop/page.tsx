"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BOUQUETS,
  OCCASIONS,
  SEASONAL_COLLECTIONS,
} from "@/data/flowers";
import { useShop } from "@/context/ShopContext";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

gsap.registerPlugin(ScrollTrigger);

export default function ShopPage() {
  const { searchQuery, favourites, addToCart, toggleFavourite, showToast } =
    useShop();

  const [occasionOffset, setOccasionOffset] = useState(0);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customFlower, setCustomFlower] = useState("Roses & Lilies");
  const [customColor, setCustomColor] = useState("Soft Pink & Cream");
  const [customSize, setCustomSize] = useState("Medium (15 stems)");
  const [customNote, setCustomNote] = useState("");

  const allFlowersRef = useRef<HTMLElement | null>(null);
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".shop-hero-card", {
          scrollTrigger: { trigger: ".shop-hero", start: "top 88%", toggleActions: "play none none none" },
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
        gsap.from(".shop-hero-content", {
          scrollTrigger: { trigger: ".shop-hero", start: "top 85%", toggleActions: "play none none none" },
          y: 35,
          opacity: 0,
          duration: 0.85,
          delay: 0.12,
          ease: "power3.out",
        });
        gsap.from(".shop-flowers-section .product-card", {
          scrollTrigger: { trigger: ".shop-flowers-section .bouquet-grid", start: "top 84%", toggleActions: "play none none none" },
          y: 40,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: "power2.out",
        });
        gsap.from(".occasion-section .occasion-card", {
          scrollTrigger: { trigger: ".occasion-track", start: "top 84%", toggleActions: "play none none none" },
          x: -30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.16,
          ease: "power2.out",
        });
        gsap.from(".seasonal-section .seasonal-card", {
          scrollTrigger: { trigger: ".seasonal-grid", start: "top 84%", toggleActions: "play none none none" },
          y: 40,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
        });
        gsap.from(".custom-bouquet-card", {
          scrollTrigger: { trigger: ".custom-bouquet-banner", start: "top 80%", toggleActions: "play none none none" },
          scale: 0.95,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      }, pageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const filteredBouquets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return BOUQUETS;
    return BOUQUETS.filter((item) =>
      `${item.name} ${item.tags} ${item.description}`.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const orderedOccasions = useMemo(() => {
    const len = OCCASIONS.length;
    return OCCASIONS.map((_, idx) => OCCASIONS[(idx + occasionOffset) % len]);
  }, [occasionOffset]);

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const label = `Custom Bouquet (${customFlower}, ${customColor})`;
    addToCart(label, 4800, customSize);
    setShowCustomForm(false);
    setCustomNote("");
    showToast("Custom bouquet added to your cart!");
  };

  return (
    <div ref={pageRef}>
      <SiteHeader
        onSearchSubmit={() =>
          allFlowersRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />

      <main>
        {/* Shop Hero Banner */}
        <section className="shop-hero">
          <div className="shop-hero-bg">
            <img
              src="/images/image 87.png"
              alt="Blush & Blooms curated floral arrangements"
              className="shop-hero-img"
            />
            <div className="shop-hero-overlay" />
          </div>

          <div className="container shop-hero-inner">
            <div className="shop-hero-card">
              <p className="shop-hero-hours">
                8:30 am - 10:00 pm (free delivery on saturday)
              </p>
              <a href="#all-flowers" className="shop-now-btn">
                Shop Now
              </a>
            </div>

            <div className="shop-hero-content">
              <p className="shop-hero-eyebrow">
                Flowers that speak the language of love.
              </p>
              <h1 className="shop-hero-title">
                A LITTLE BEAUTY IN EVERY BLOOM
              </h1>
              <p className="shop-hero-subtitle">
                Discover thoughtfully curated floral arrangements, handcrafted
                to make every moment feel special.
              </p>
            </div>
          </div>
        </section>

        {/* All Flowers */}
        <section
          className="best-sellers-section shop-flowers-section"
          id="all-flowers"
          ref={allFlowersRef}
        >
          <div className="container">
            <div className="section-header-row">
              <div>
                <h2 className="section-title">All Flowers</h2>
                <p className="section-subtitle">
                  Explore our collection of beautiful blooms.
                </p>
              </div>
              {searchQuery.trim() && (
                <p className="search-status">
                  {filteredBouquets.length > 0
                    ? `Showing ${filteredBouquets.length} matching bouquet${
                        filteredBouquets.length === 1 ? "" : "s"
                      } for "${searchQuery.trim()}"`
                    : `No bouquets matched "${searchQuery.trim()}".`}
                </p>
              )}
            </div>

            <div className="bouquet-grid">
              {filteredBouquets.map((item) => {
                const isFav = Object.prototype.hasOwnProperty.call(
                  favourites,
                  item.name
                );
                return (
                  <article key={item.id} className="product-card">
                    <div className={`product-media ${item.mediaClass}`}>
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                      />
                      <button
                        type="button"
                        className={`fav-btn ${item.favPosClass}${
                          isFav ? " is-active" : ""
                        }`}
                        aria-label={`Save ${item.name} to favourites`}
                        aria-pressed={isFav}
                        onClick={() => toggleFavourite(item.name, item.price)}
                      >
                        <img
                          src="/assets/icon-favourite-card.svg"
                          alt=""
                          width={20}
                          height={20}
                        />
                      </button>
                    </div>

                    <div className="product-info">
                      <div className="product-top-row">
                        <h3 className="product-name">
                          {item.titleHtml ? (
                            <>
                              {item.titleHtml.main}{" "}
                              <span className="font-normal">
                                {item.titleHtml.mutedTail}
                              </span>
                            </>
                          ) : (
                            item.name
                          )}
                        </h3>
                        <span className="product-price">Rs. {item.price}</span>
                      </div>
                      <p className="product-desc">{item.description}</p>
                      <button
                        type="button"
                        className="add-cart-btn"
                        onClick={() => addToCart(item.name, item.price)}
                      >
                        Add to cart
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Shop by Occasion */}
        <section className="occasion-section" id="occasions">
          <div className="container">
            <div className="section-heading-block">
              <h2 className="section-title">Shop by Occasion</h2>
              <p className="section-subtitle">
                Make every moment special with flowers that speak from the heart.
              </p>
            </div>

            <div className="occasion-carousel">
              <button
                type="button"
                className="carousel-arrow-btn carousel-prev"
                aria-label="Previous occasions"
                onClick={() =>
                  setOccasionOffset(
                    (prev) => (prev - 1 + OCCASIONS.length) % OCCASIONS.length
                  )
                }
              >
                <img
                  src="/assets/icon-carousel-prev.svg"
                  alt=""
                  width={43}
                  height={43}
                />
              </button>

              <div className="occasion-track">
                {orderedOccasions.map((item) => (
                  <article key={item.id} className="occasion-card product-card">
                    <div className="occasion-media-pair">
                      <div className="occasion-main-img">
                        <img
                          src={item.mainImage}
                          alt={item.mainAlt}
                          width={391}
                          height={304}
                        />
                      </div>
                      <div className="occasion-side-img">
                        <img
                          src={item.sideImage}
                          alt={item.sideAlt}
                          width={170}
                          height={244}
                        />
                      </div>
                    </div>
                    <div className="occasion-info">
                      <div className="product-top-row">
                        <h3 className="occasion-title">{item.name}</h3>
                        <span className="product-price">Rs. {item.price}</span>
                      </div>
                      <p className="occasion-desc">{item.description}</p>
                      <button
                        type="button"
                        className="add-cart-btn"
                        onClick={() => addToCart(item.name, item.price)}
                      >
                        Add to cart
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <button
                type="button"
                className="carousel-arrow-btn carousel-next"
                aria-label="Next occasions"
                onClick={() =>
                  setOccasionOffset((prev) => (prev + 1) % OCCASIONS.length)
                }
              >
                <img
                  src="/assets/icon-carousel-next.svg"
                  alt=""
                  width={43}
                  height={43}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Seasonal Collection Banner */}
        <section className="seasonal-section" id="seasonal">
          <div className="container">
            <div className="section-heading-block">
              <h2 className="section-title">Seasonal Collection Banner</h2>
              <p className="section-subtitle">
                Discover nature&apos;s finest blooms, handpicked for every season.
              </p>
            </div>

            <div className="seasonal-grid">
              {SEASONAL_COLLECTIONS.map((item) => {
                const isAvailable =
                  item.id === "spring" || item.id === "autumn";
                return (
                  <article key={item.id} className="seasonal-card product-card">
                    <div
                      className={`seasonal-media${
                        item.isAutumn ? " seasonal-media-autumn" : ""
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                      />
                      {isAvailable && (
                        <span className="available-badge">Available</span>
                      )}
                    </div>
                    <div className="seasonal-info">
                      <div className="seasonal-top-row">
                        <h3 className="seasonal-title">{item.name}</h3>
                        <span className="seasonal-price">Rs. {item.price}</span>
                      </div>
                      <p className="seasonal-desc">{item.description}</p>
                      <button
                        type="button"
                        className="add-cart-btn"
                        onClick={() => addToCart(item.name, item.price)}
                      >
                        Add to cart
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Create Your Own Bouquet */}
        <section className="custom-bouquet-section" id="custom-bouquet">
          <div className="container">
            <div className="section-heading-block">
              <h2 className="section-title">Create Your Own Bouquet</h2>
              <p className="section-subtitle">
                Dream it, customize it, and let us bring your perfect bouquet to
                life.
              </p>
            </div>
          </div>

          <div className="custom-bouquet-banner">
            <img
              src="/images/image 88.png"
              alt="Custom bouquet crafting workbench"
              className="custom-bouquet-bg"
            />
            <div className="custom-bouquet-overlay" />
            <div className="custom-bouquet-card">
              <p>
                Have something special in mind? Tell us your preferred flowers,
                colors, size, and style. We&apos;ll create a bouquet that&apos;s
                uniquely yours.
              </p>
              <button
                type="button"
                className="customize-btn"
                onClick={() => setShowCustomForm((prev) => !prev)}
              >
                {showCustomForm ? "Close Customizer" : "Customize"}
              </button>

              {showCustomForm && (
                <form className="custom-form" onSubmit={handleCustomSubmit}>
                  <div className="custom-form-grid">
                    <label>
                      <span>Preferred Flowers</span>
                      <select
                        value={customFlower}
                        onChange={(e) => setCustomFlower(e.target.value)}
                      >
                        <option value="Roses & Lilies">Roses &amp; Lilies</option>
                        <option value="White Tulips">White Tulips</option>
                        <option value="Sunflowers & Gerberas">
                          Sunflowers &amp; Gerberas
                        </option>
                        <option value="Chamomile & Baby's Breath">
                          Chamomile &amp; Baby&apos;s Breath
                        </option>
                      </select>
                    </label>
                    <label>
                      <span>Color Palette</span>
                      <select
                        value={customColor}
                        onChange={(e) => setCustomColor(e.target.value)}
                      >
                        <option value="Soft Pink & Cream">
                          Soft Pink &amp; Cream
                        </option>
                        <option value="Classic Crimson Red">
                          Classic Crimson Red
                        </option>
                        <option value="Sunny Yellow & White">
                          Sunny Yellow &amp; White
                        </option>
                        <option value="Pastel Mixed">Pastel Mixed</option>
                      </select>
                    </label>
                    <label>
                      <span>Bouquet Size</span>
                      <select
                        value={customSize}
                        onChange={(e) => setCustomSize(e.target.value)}
                      >
                        <option value="Small (9 stems)">Small (9 stems)</option>
                        <option value="Medium (15 stems)">
                          Medium (15 stems)
                        </option>
                        <option value="Grand (24 stems)">
                          Grand (24 stems)
                        </option>
                      </select>
                    </label>
                    <label>
                      <span>Ribbon / Note</span>
                      <input
                        type="text"
                        placeholder="Optional message..."
                        value={customNote}
                        onChange={(e) => setCustomNote(e.target.value)}
                      />
                    </label>
                  </div>
                  <button type="submit" className="add-cart-btn">
                    Add Custom Bouquet (Rs. 4800)
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
