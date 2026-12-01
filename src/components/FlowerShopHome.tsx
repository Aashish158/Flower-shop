"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BOUQUETS,
  FESTIVAL_ITEMS,
  INSTAGRAM_GALLERY,
  OCCASIONS,
  SEASONAL_COLLECTIONS,
} from "@/data/flowers";
import { useShop } from "@/context/ShopContext";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

gsap.registerPlugin(ScrollTrigger);

export default function FlowerShopHome() {
  const {
    searchQuery,
    favourites,
    setDrawerMode,
    addToCart,
    toggleFavourite,
    isLoggedIn,
    setShowLoginModal,
  } = useShop();

  const [occasionOffset, setOccasionOffset] = useState(0);
  const [festivalOffset, setFestivalOffset] = useState(0);

  const bestSellersRef = useRef<HTMLElement | null>(null);
  const mainRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".hero-storefront", {
          scrollTrigger: { trigger: ".hero-section", start: "top 85%", toggleActions: "play none none none" },
          x: -40,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
        });
        gsap.from(".collage-card", {
          scrollTrigger: { trigger: ".hero-collage", start: "top 85%", toggleActions: "play none none none" },
          y: 35,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
        });
        gsap.from(".hero-copy", {
          scrollTrigger: { trigger: ".hero-copy", start: "top 90%", toggleActions: "play none none none" },
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: 0.15,
        });

        gsap.from(".best-sellers-section .section-header-row", {
          scrollTrigger: { trigger: ".best-sellers-section", start: "top 82%", toggleActions: "play none none none" },
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
        });
        gsap.from(".bouquet-grid .product-card", {
          scrollTrigger: { trigger: ".bouquet-grid", start: "top 84%", toggleActions: "play none none none" },
          y: 40,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: "power2.out",
        });

        gsap.from(".occasion-section .section-heading-block", {
          scrollTrigger: { trigger: ".occasion-section", start: "top 82%", toggleActions: "play none none none" },
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
        });
        gsap.from(".occasion-card", {
          scrollTrigger: { trigger: ".occasion-track", start: "top 84%", toggleActions: "play none none none" },
          x: -30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.16,
          ease: "power2.out",
        });

        gsap.from(".seasonal-section .section-heading-block", {
          scrollTrigger: { trigger: ".seasonal-section", start: "top 82%", toggleActions: "play none none none" },
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
        });
        gsap.from(".seasonal-card", {
          scrollTrigger: { trigger: ".seasonal-grid", start: "top 84%", toggleActions: "play none none none" },
          y: 40,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
        });

        gsap.from(".festival-heading-row", {
          scrollTrigger: { trigger: ".festival-section", start: "top 82%", toggleActions: "play none none none" },
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
        });
        gsap.from(".festival-card", {
          scrollTrigger: { trigger: ".festival-grid", start: "top 84%", toggleActions: "play none none none" },
          scale: 0.94,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power2.out",
        });

        /* Come Say Hello — flower blooming + gentle float */
        gsap.from(".hello-content", {
          scrollTrigger: { trigger: ".hello-section", start: "top 80%", toggleActions: "play none none none" },
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
        gsap.from(".hello-decor .decor-ring", {
          scrollTrigger: { trigger: ".hello-section", start: "top 80%", toggleActions: "play none none none" },
          scale: 0.75,
          rotation: -12,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        });
        gsap.from(".hello-decor .decor-white-lily", {
          scrollTrigger: { trigger: ".hello-section", start: "top 80%", toggleActions: "play none none none" },
          x: 40,
          y: -20,
          scale: 0.8,
          rotation: 12,
          opacity: 0,
          duration: 1.05,
          delay: 0.15,
          ease: "power3.out",
        });
        gsap.from(".hello-decor .decor-pink-lily", {
          scrollTrigger: { trigger: ".hello-section", start: "top 80%", toggleActions: "play none none none" },
          x: 45,
          y: 25,
          scale: 0.78,
          rotation: -42,
          opacity: 0,
          duration: 1.1,
          delay: 0.25,
          ease: "power3.out",
        });

        gsap.from(".instagram-section .section-heading-block", {
          scrollTrigger: { trigger: ".instagram-section", start: "top 82%", toggleActions: "play none none none" },
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
        });
        gsap.from(".insta-item", {
          scrollTrigger: { trigger: ".instagram-grid", start: "top 84%", toggleActions: "play none none none" },
          scale: 0.92,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
        });

        gsap.from(".footer-top", {
          scrollTrigger: { trigger: ".site-footer", start: "top 92%", toggleActions: "play none none none" },
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
        });
      }, mainRef);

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

  const orderedFestival = useMemo(() => {
    const len = FESTIVAL_ITEMS.length;
    return FESTIVAL_ITEMS.map(
      (_, idx) => FESTIVAL_ITEMS[(idx + festivalOffset) % len]
    );
  }, [festivalOffset]);

  return (
    <div ref={mainRef}>
      <SiteHeader
        onSearchSubmit={() =>
          bestSellersRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />

      <main id="top">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-storefront">
              <img
                src="/images/image 11.png"
                alt="Blush & Blooms floral boutique storefront"
                width={594}
                height={565}
              />
            </div>

            <div className="hero-right">
              <div className="hero-collage">
                <div className="collage-card collage-left">
                  <img
                    src="/images/image 17.png"
                    alt="White calla lilies arrangement"
                    width={212}
                    height={272}
                  />
                </div>
                <div className="collage-card collage-center">
                  <img
                    src="/images/image 18.png"
                    alt="Soft pink lily stems"
                    width={167}
                    height={272}
                  />
                </div>
                <div className="collage-card collage-right">
                  <img
                    src="/images/image 19.png"
                    alt="White tulip bouquet"
                    width={194}
                    height={272}
                  />
                </div>
              </div>

              <div className="hero-copy">
                <p className="hero-eyebrow">A LITTLE BEAUTY IN EVERY BLOOM</p>
                <h1 className="hero-title">
                  Flowers that speak the language of love.
                </h1>
                <p className="hero-subtitle">
                  Discover thoughtfully curated floral arrangements, handcrafted
                  to make every moment feel special.
                </p>
                <Link href="/shop" className="cta-pill cta-pill-lg hero-cta">
                  Explore Collection
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Best-selling occasions throughout the year */}
        <section
          className="best-sellers-section"
          id="best-sellers"
          ref={bestSellersRef}
        >
          <div className="container">
            <div className="section-header-row">
              <h2 className="section-title section-title-muted">
                Best-selling occasions throughout the year
              </h2>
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
                        className={`fav-btn ${item.favPosClass}${isFav ? " is-active" : ""}`}
                        aria-label={`Save ${item.name} to favourites`}
                        aria-pressed={isFav}
                        onClick={() => toggleFavourite(item.name, item.price)}
                      >
                        <span className="fav-icon" />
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
                                                  onClick={() => {
                            if (!isLoggedIn) {
                              setShowLoginModal(true);
                            } else {
                              addToCart(item.name, item.price);
                            }
                          }}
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
                                                  onClick={() => {
                            if (!isLoggedIn) {
                              setShowLoginModal(true);
                            } else {
                              addToCart(item.name, item.price);
                            }
                          }}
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
              {SEASONAL_COLLECTIONS.map((item) => (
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
                  </div>
                  <div className="seasonal-info">
                    <div className="seasonal-top-row">
                      <h3 className="seasonal-title">{item.name}</h3>
                      <span className="seasonal-price">Rs. {item.price}</span>
                    </div>
                    <p className="seasonal-desc">{item.description}</p>
                    <Link href="/shop#seasonal" className="cta-pill cta-pill-explore">
                      Explore
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Festival Special */}
        <section className="festival-section" id="festival">
          <div className="container">
            <div className="festival-heading-row">
              <h2 className="section-title">Festival Special</h2>
              <span className="festival-note">
                (Flower garland also Available)
              </span>
            </div>

            <div className="festival-carousel">
              <button
                type="button"
                className="carousel-arrow-btn carousel-prev"
                aria-label="Previous festival flowers"
                onClick={() =>
                  setFestivalOffset(
                    (prev) =>
                      (prev - 1 + FESTIVAL_ITEMS.length) % FESTIVAL_ITEMS.length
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

              <div className="festival-grid">
                {orderedFestival.map((item) => {
                  const isFav = Object.prototype.hasOwnProperty.call(
                    favourites,
                    item.name
                  );
                  return (
                    <article key={item.id} className="festival-card product-card">
                      <div
                        className={`festival-media${
                          item.isTall ? " festival-media-tall" : ""
                        }`}
                      >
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
                      <div className="festival-info">
                        <h3 className="festival-title">{item.name}</h3>
                        <p className="festival-price">
                          Rs.{item.price} {item.unit}
                        </p>
                        <button
                          type="button"
                          className="add-cart-btn add-cart-btn-sm"
                          onClick={() =>
                            addToCart(item.name, item.price, item.unit)
                          }
                        >
                          Add to cart
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              <button
                type="button"
                className="carousel-arrow-btn carousel-next carousel-flip"
                aria-label="Next festival flowers"
                onClick={() =>
                  setFestivalOffset(
                    (prev) => (prev + 1) % FESTIVAL_ITEMS.length
                  )
                }
              >
                <img
                  src="/assets/icon-carousel-next-flip.svg"
                  alt=""
                  width={43}
                  height={43}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Come Say Hello Banner */}
        <section className="hello-section" id="visit-us">
          <div className="hello-inner">
            <div className="hello-content">
              <h2 className="hello-title">Come Say Hello</h2>
              <p className="hello-subtitle">
                Step into our little world of blooms, where every flower tells a
                story. Visit us and discover your favorite flowers in person.
              </p>
              <button
                type="button"
                className="cta-pill cta-pill-lg cta-pill-hello hello-cta"
                onClick={() => setDrawerMode("store")}
              >
                Get Direction
              </button>
            </div>

            <div className="hello-decor" aria-hidden="true">
              <img
                src="/assets/image-63.png"
                alt=""
                className="decor-ring"
                width={57}
                height={107}
              />
              <img
                src="/assets/image-38.png"
                alt=""
                className="decor-white-lily"
                width={215}
                height={238}
              />
              <img
                src="/assets/image-33.png"
                alt=""
                className="decor-pink-lily"
                width={250}
                height={278}
              />
            </div>
          </div>
        </section>

        {/* Instagram Gallery */}
        <section className="instagram-section" id="gallery">
          <div className="container">
            <div className="section-heading-block">
              <h2 className="section-title">Instagram Gallery</h2>
              <p className="section-subtitle">
                Follow along for fresh blooms, beautiful arrangements, and little
                moments of floral magic.
              </p>
            </div>

            <div className="instagram-grid">
              {INSTAGRAM_GALLERY.map((photo) => (
                <a
                  key={photo.id}
                  href="#gallery"
                  className="insta-item"
                  aria-label={photo.alt}
                >
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
