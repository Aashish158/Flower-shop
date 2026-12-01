"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useShop } from "@/context/ShopContext";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
  const { showToast } = useShop();
  const pageRef = useRef<HTMLDivElement | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".contact-hero-banner", {
          scrollTrigger: { trigger: ".contact-hero", start: "top 88%", toggleActions: "play none none none" },
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
        gsap.from(".contact-form-card", {
          scrollTrigger: { trigger: ".contact-main-section", start: "top 82%", toggleActions: "play none none none" },
          x: -35,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
        });
        gsap.from(".contact-info-card", {
          scrollTrigger: { trigger: ".contact-info-stack", start: "top 84%", toggleActions: "play none none none" },
          x: 35,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power2.out",
        });
        gsap.from(".contact-bottom-strip", {
          scrollTrigger: { trigger: ".contact-bottom-strip", start: "top 88%", toggleActions: "play none none none" },
          y: 25,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
        });
      }, pageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim()) {
      showToast("Please fill in your name, email, and message.");
      return;
    }
    showToast("Message sent! Our Tokha shop team will reply soon.");
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <div ref={pageRef}>
      <SiteHeader />

      <main>
        {/* Contact Hero */}
        <section className="contact-hero">
          <div className="contact-hero-bg">
            <img
              src="/images/image 90.png"
              alt="Fresh roses and floral shears"
              className="contact-hero-img"
            />
            <div className="contact-hero-overlay" />
          </div>
          <div className="container contact-hero-inner">
            <div className="contact-hero-banner">
              <h1>WE&apos;D LOVE TO HEAR FROM YOU</h1>
            </div>
          </div>
        </section>

        {/* Contact Form + Info Cards */}
        <section className="contact-main-section">
          <div className="container contact-grid">
            <div className="contact-form-card">
              <h2>Send us a Message</h2>
              <p className="contact-form-subtitle">
                Fill out the form below and our team will get back to you as
                soon as possible.
              </p>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="contact-form-row">
                  <label className="contact-field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      required
                      placeholder="Your first name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </label>
                  <label className="contact-field">
                    <span>Last Name *</span>
                    <input
                      type="text"
                      required
                      placeholder="Your last name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </label>
                </div>

                <div className="contact-form-row">
                  <label className="contact-field">
                    <span>Email Address *</span>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </label>
                  <label className="contact-field">
                    <span>Phone Number *</span>
                    <input
                      type="tel"
                      required
                      placeholder="+977 98..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>
                </div>

                <label className="contact-field contact-field-full">
                  <span>Your Message *</span>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about the bouquet or occasion..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>

                <button type="submit" className="contact-submit-btn">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576 6.636 10.07Zm6.787-8.201L1.591 6.602l4.339 2.76 7.494-7.493Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>Send Message</span>
                </button>
              </form>
            </div>

            <div className="contact-info-stack">
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <img
                    src="/assets/icon-phone.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                </div>
                <div className="contact-info-body">
                  <h3>Call us</h3>
                  <p>
                    <a href="tel:+9779823345433">+977 9823345433</a>
                  </p>
                  <div className="contact-info-inline">
                    <a href="tel:+9779823045493">+977 9823045493</a>
                    <span className="contact-info-muted">
                      sunday - saturday (8:30 am to 8:30 pm)
                    </span>
                  </div>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2 8 5 8-5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="contact-info-body">
                  <h3>Email us</h3>
                  <p>
                    <a href="mailto:flowershop77@gmail.com">
                      flowershop77@gmail.com
                    </a>
                  </p>
                  <p>
                    <a href="mailto:floshop@gmail.com">floshop@gmail.com</a>
                  </p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <img
                    src="/assets/icon-location.svg"
                    alt=""
                    width={17}
                    height={17}
                  />
                </div>
                <div className="contact-info-body">
                  <h3>Location</h3>
                  <p className="contact-info-strong">Tokha</p>
                  <p className="contact-info-muted">
                    Baniyatarheight, near peepal bot, Tokha-8
                  </p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <img
                    src="/assets/icon-clock.svg"
                    alt=""
                    width={17}
                    height={17}
                  />
                </div>
                <div className="contact-info-body">
                  <h3>Opening Hour</h3>
                  <p className="contact-info-muted">Sunday to Saturday</p>
                  <p className="contact-info-muted">
                    Open at 8:30 am and close at 10:00 pm
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Floral Banner Strip */}
        <section className="contact-bottom-strip">
          <img
            src="/images/image 89.png"
            alt="Hand-tied peach and blush rose bouquet"
          />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
