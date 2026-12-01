"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useShop } from "@/context/ShopContext";

interface SiteHeaderProps {
  onSearchSubmit?: () => void;
}

export default function SiteHeader({ onSearchSubmit }: SiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    searchQuery,
    setSearchQuery,
    setDrawerMode,
    totalCartItems,
    totalFavourites,
  } = useShop();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit();
    } else if (pathname !== "/shop" && pathname !== "/") {
      router.push("/shop");
    } else {
      const target = document.getElementById("best-sellers") || document.getElementById("all-flowers");
      target?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand-logo" aria-label="Blush & Blooms Home">
          <span className="brand-line-1">Blush</span>
          <span className="brand-line-2">&amp; Blooms</span>
        </Link>

        <div className="header-location">
          <div className="location-title-row">
            <img
              src="/assets/icon-location.svg"
              alt=""
              className="icon-location"
              width={15}
              height={15}
            />
            <span className="location-city">Tokha</span>
          </div>
          <p className="location-address">
            Baniyatarheight, near peepal bot, Tokha-8
          </p>
        </div>

        <div className="header-center">
          <div className="header-meta-row">
            <div className="meta-hours">
              <img
                src="/assets/icon-clock.svg"
                alt=""
                className="icon-clock"
                width={15}
                height={15}
              />
              <span className="hours-time">8:30 am - 10:00 pm</span>
              <span className="hours-note">(free delivery on saturday)</span>
            </div>
            <a href="tel:+97798234599" className="meta-phone">
              <img
                src="/assets/icon-phone.svg"
                alt=""
                className="icon-phone"
                width={9}
                height={11}
              />
              <span>+977 98234599</span>
            </a>
          </div>

          <form className="search-form" role="search" onSubmit={handleSubmit}>
            <input
              type="search"
              className="search-input"
              placeholder="Search flowers..."
              aria-label="Search flowers"
              autoComplete="off"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-submit" aria-label="Search">
              <img src="/assets/icon-search.svg" alt="" width={13} height={12} />
            </button>
          </form>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Account and store info"
            onClick={() => setDrawerMode("store")}
          >
            <img src="/assets/icon-contact.svg" alt="" width={20} height={20} />
          </button>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Saved favourites"
            onClick={() => setDrawerMode("wishlist")}
          >
            <img
              src="/assets/icon-favourite-header.svg"
              alt=""
              width={24}
              height={24}
            />
            {totalFavourites > 0 && (
              <span className="icon-badge">{totalFavourites}</span>
            )}
          </button>
          <button
            type="button"
            className="header-icon-btn cart-btn"
            aria-label="Shopping cart"
            onClick={() => setDrawerMode("cart")}
          >
            <img
              src="/assets/icon-cart.svg"
              alt=""
              className="cart-icon"
              width={23}
              height={23}
            />
            {totalCartItems > 0 && (
              <span key={totalCartItems} className="icon-badge cart-badge">
                {totalCartItems}
              </span>
            )}
          </button>
        </div>
      </div>

      <nav className="header-pink-bar" aria-label="Primary navigation">
        <div className="header-nav-links">
          <Link href="/" className={pathname === "/" ? "is-active" : ""}>
            Home
          </Link>
          <Link href="/shop" className={pathname === "/shop" ? "is-active" : ""}>
            Shop
          </Link>
          <Link
            href="/contact"
            className={pathname === "/contact" ? "is-active" : ""}
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
