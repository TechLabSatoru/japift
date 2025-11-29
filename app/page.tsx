"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Washi letters shipped", value: "120K+" },
  { label: "Japift box surprises", value: "48K" },
  { label: "Countries reached", value: "65" }
];

const plans = [
  {
    id: "letter" as const,
    name: "Washi Letter",
    price: "$15",
    cadence: "/ month",
    description: "Curated travel guidance, bilingual notes, and hand-pressed washi paper mailed globally.",
    perks: ["Seasonal travel intel", "Handwritten note + translation", "Worldwide postage"],
    cta: "Subscribe to letters"
  },
  {
    id: "box" as const,
    name: "Japift Box",
    price: "$50",
    cadence: "/ month",
    description: "Limited-run snacks, crafts, and artist collabs—curated in Tokyo and shipped worldwide.",
    perks: ["4-5 surprise items", "Culture zine + QR playlist", "Stripe subscription-ready"],
    cta: "Reserve the box"
  }
];

const highlights = [
  { title: "Less planning, more discovery", detail: "Get precise city tips that feel like advice from a local friend." },
  { title: "Craft-first packaging", detail: "Letters are printed on Echizen washi, boxes are wrapped in reusable furoshiki." },
  { title: "Global-friendly checkout", detail: "Stripe for subscriptions, PayPal for gifts—no hidden fees or import surprises." }
];

const testimonials = [
  {
    name: "Maya · Vancouver",
    quote:
      "Every Japift envelope feels like opening a zine from my Tokyo friends. The bilingual notes make it the perfect gift."
  },
  {
    name: "Luis · Madrid",
    quote: "The curated mini itineraries gave me confidence to plan my first Japan trip without endless research."
  },
  {
    name: "Isabella · New York",
    quote: "I gifted Japift to my sister. The PayPal checkout took seconds and the letters arrive right on time."
  }
];

export default function Home() {
  const [isIntroComplete, setIntroComplete] = useState(false);
  const [isMuted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isIntroComplete) return;
    const timer = setTimeout(() => setIntroComplete(true), 32000);
    return () => clearTimeout(timer);
  }, [isIntroComplete]);

  useEffect(() => {
    if (isIntroComplete) {
      videoRef.current?.pause();
    }
  }, [isIntroComplete]);

  const handleVideoEnd = () => setIntroComplete(true);

  const handleSkip = () => {
    setIntroComplete(true);
    videoRef.current?.pause();
  };

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
        videoRef.current.play().catch(() => null);
      }
      return next;
    });
  };

  const handleCheckout = async (product: "letter" | "box" = "letter") => {
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product })
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data) {
        throw new Error(data?.error ?? "Unable to reach the checkout API");
      }
      if (data?.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error("Checkout session URL not returned");
    } catch (error) {
      console.warn(error);
      const message =
        error instanceof Error ? error.message : "Connect the Stripe checkout endpoint to continue the flow.";
      alert(message);
    }
  };

  return (
    <>
      <div className={`intro-video ${isIntroComplete ? "intro-hidden" : ""}`}>
        <video
          ref={videoRef}
          src="/video/横_音声あり.mp4"
          playsInline
          preload="auto"
          autoPlay
          muted={isMuted}
          onEnded={handleVideoEnd}
        />
        <div className="intro-overlay">
          <Image src="/img/logo.png" alt="Japift logo" width={64} height={64} priority />
          <p>
            Immerse in thirty seconds of Japan before the story unfolds. Enable sound to hear authentic
            street ambience we captured on location.
          </p>
          <div className="intro-controls">
            <button className="intro-primary" onClick={toggleMute}>
              {isMuted ? "Enable sound" : "Mute sound"}
            </button>
            <button onClick={handleSkip}>Skip intro</button>
          </div>
        </div>
      </div>
      <main className={`page ${isIntroComplete ? "page-visible" : "page-hidden"}`}>
        <section className="card hero">
          <div className="hero-content">
            <div className="hero-content__logo">
              <Image src="/img/logo.png" alt="Japift" width={56} height={56} priority />
              <span>Letters from Japan · Delivered worldwide</span>
            </div>
            <div className="badge">Monthly drops from Japan</div>
            <h1>Simplify your Japan gifting with two curated plans.</h1>
            <p>
              Japift combines washi stationery and handpicked objects so overseas friends receive authentic
              Japan—without you managing shipping, customs, or translation.
            </p>
            <div className="hero-actions">
              <button className="button primary" onClick={() => handleCheckout("letter")}>
                Try the $15 letter
              </button>
              <button className="button secondary" onClick={() => handleCheckout("box")}>
                Preorder the $50 box
              </button>
            </div>
            <div className="logo-cloud">
              <span>Featured in</span>
              <div>
                <p>NHK World</p>
                <p>Tokyo Weekender</p>
                <p>Remote Letters</p>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-visual__card">
              <p>Next drop theme</p>
              <strong>“Hidden Kyoto Alleys”</strong>
              <span>Includes tea etiquette cheat sheet</span>
            </div>
            <div className="hero-visual__card">
              <p>Subscriber favorites</p>
              <strong>Tokyo café crawl</strong>
              <span>+ Vinyl mixtape QR</span>
            </div>
          </div>
        </section>

        <section className="stats">
          {stats.map((stat) => (
            <div key={stat.label} className="card stat-card">
              <strong>{stat.value}</strong>
              <p>{stat.label}</p>
            </div>
          ))}
        </section>

        <section className="plans card">
          <div className="section-heading">
            <span>Plans</span>
            <h2>Pick the drop that fits your ritual</h2>
            <p>Keep it light with a monthly washi letter or surprise someone with a premium Japift box.</p>
          </div>
          <div className="plan-grid">
            {plans.map((plan) => (
              <article key={plan.name} className="card plan">
                <h3>{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
                <div className="price">
                  {plan.price} <span>{plan.cadence}</span>
                </div>
                <ul>
                  {plan.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
                <button
                  className="button primary"
                  onClick={() => handleCheckout(plan.id)}
                >
                  {plan.cta}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="highlights card">
          <article>
            <h3>Less planning, more discovery</h3>
            <p>Get precise city tips that feel like advice from a local friend.</p>
          </article>
          <article>
            <h3>Craft-first packaging</h3>
            <p>Letters are printed on Echizen washi, boxes are wrapped in reusable furoshiki.</p>
          </article>
          <article>
            <h3>Stripe-powered checkout</h3>
            <p>One click to subscribe—no hidden fees or import surprises.</p>
          </article>
        </section>

        <section className="testimonials-section">
          <div className="section-heading">
            <span>Subscriber stories</span>
            <h2>Friends abroad falling for Japan</h2>
            <p>Japift keeps long-distance families and fans inspired every month.</p>
          </div>
          <div className="testimonials">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="card">
                <p>“{testimonial.quote}”</p>
                <h4>{testimonial.name}</h4>
              </article>
            ))}
          </div>
        </section>

        <section className="card cta">
          <span className="badge">Ready to mail wonder?</span>
          <h2>Choose your Japift drop and we handle the rest</h2>
          <p>
            We write, wrap, and ship directly from Japan with tracking. You just decide whether a letter or a
            box fits the moment.
          </p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => handleCheckout("letter")}>
              Letters for $15/month
            </button>
            <button className="button secondary" onClick={() => handleCheckout("box")}>
              Boxes for $50/month
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
