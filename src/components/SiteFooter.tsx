"use client";

import React from "react";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <Link
            href="/"
            className="brand-logo footer-logo"
            aria-label="Blush & Blooms Home"
          >
            <span className="brand-line-1">Blush</span>
            <span className="brand-line-2">&amp; Blooms</span>
          </Link>

          <nav className="footer-links" aria-label="Footer navigation">
            <Link href="/#visit-us">About Us</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/">Site Map</Link>
            <Link href="/contact">Privacy Policy</Link>
            <Link href="/shop">Flowers</Link>
            <Link href="/#gallery">Testimonials</Link>
            <Link href="/contact">Help &amp; FAQ</Link>
            <Link href="/contact">Terms and Condition</Link>
          </nav>
        </div>

        <div className="footer-divider">
          <img src="/assets/icon-line.svg" alt="" width={1057} height={1} />
        </div>

        <div className="footer-bottom">
          <p className="copyright-row">
            <img
              src="/assets/icon-copyright.svg"
              alt="Copyright"
              width={13}
              height={13}
            />
            <span>2026 Blush and Blooms LLC. All right reserved.</span>
          </p>

          <div className="social-links">
            <Link href="/#gallery" aria-label="Instagram">
              <img
                src="/assets/icon-instagram.svg"
                alt=""
                width={29}
                height={29}
              />
            </Link>
            <Link href="/#gallery" aria-label="YouTube">
              <img
                src="/assets/icon-youtube.svg"
                alt=""
                width={29}
                height={29}
              />
            </Link>
            <Link href="/#gallery" aria-label="TikTok">
              <img
                src="/assets/icon-tiktok.svg"
                alt=""
                width={29}
                height={29}
              />
            </Link>
            <Link href="/#gallery" aria-label="Twitter">
              <img
                src="/assets/icon-twitter.svg"
                alt=""
                width={29}
                height={29}
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
