"use client";

import dynamic from "next/dynamic";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

const DigitalGlobe = dynamic(() => import("../3d/DigitalGlobe"), {
  ssr: false,
  loading: () => (
    <div className="globe-loading" aria-label="Loading digital globe">
      <div className="globe-loading-ring" />
      <span>INITIALIZING DIGITAL UNIVERSE</span>
    </div>
  ),
});

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-background" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
      </div>

      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <Sparkles size={15} aria-hidden="true" />
            <span>ENGINEERING What&apos;s NEXT</span>
          </div>

          <h1>
            From Ideas
            <br />
            to Digital
            <br />
            <span>Reality.</span>
          </h1>

          <p className="hero-description">
            We design and engineer intelligent digital experiences,
            custom platforms and systems that turn ambitious ideas
            into meaningful solutions.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="button-primary">
              Start a Project
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href="#services" className="button-secondary">
              Explore Our Capabilities
            </a>
          </div>

          <div className="hero-proof">
            <span className="proof-line" />
            <span>IDEAS. ENGINEERED. DELIVERED.</span>
          </div>
        </div>

        <div className="hero-visual">
          <DigitalGlobe />
          <div className="globe-caption">
            <span className="status-dot" />
            <span>CONNECTED POSSIBILITIES</span>
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <a href="#services" className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={16} aria-hidden="true" />
        </a>
        <span className="hero-location">
          BUILT WITH PURPOSE · DESIGNED FOR THE FUTURE
        </span>
      </div>
    </section>
  );
}
