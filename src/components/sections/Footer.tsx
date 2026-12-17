"use client";

import Image from "next/image";
import Link from "next/link";
import { Globe2, Mail } from "lucide-react";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20.1 11.7a8.1 8.1 0 0 1-12 7.1L3 20l1.3-4.9a8.1 8.1 0 1 1 15.8-3.4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.4 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1 .6-1.6.6-.5 0-1.2-.2-2-.6-1.1-.5-2.2-1.4-3.1-2.3-.9-.9-1.5-1.9-1.8-2.8-.3-.8-.2-1.6.2-2.3.2-.4.6-.8 1.1-1Z"
        fill="currentColor"
      />
    </svg>
  );
}

const contactLinks = [
  {
    label: "WhatsApp",
    value: "+254 117 373 317",
    href: "https://wa.me/254117373317",
    icon: WhatsAppIcon,
  },
  {
    label: "Email",
    value: "mannaone.digital@gmail.com",
    href: "mailto:mannaone.digital@gmail.com",
    icon: Mail,
  },
  {
    label: "Website",
    value: "manna-one.vercel.app",
    href: "https://manna-one.vercel.app",
    icon: Globe2,
  },
];

export default function Footer() {
  return (
    <footer className="manna-footer" id="contact">
      <div className="manna-footer__inner">
        <Link
          href="/#home"
          className="manna-footer__brand"
          aria-label="MANNA ONE home"
        >
          <Image
            src="/images/manna-one-logo.webp"
            alt="MANNA ONE"
            width={180}
            height={90}
            className="manna-footer__logo"
          />
          <span className="manna-footer__descriptor">
            DIGITAL SYSTEMS AND SOLUTIONS
          </span>
        </Link>

        <div className="manna-footer__contact" aria-label="Contact MANNA ONE">
          {contactLinks.map(({ label, value, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="manna-footer__contact-link"
              target={label === "WhatsApp" || label === "Website" ? "_blank" : undefined}
              rel={label === "WhatsApp" || label === "Website" ? "noopener noreferrer" : undefined}
            >
              <Icon size={17} aria-hidden="true" />
              <span className="manna-footer__contact-copy">
                <span className="manna-footer__contact-label">{label}</span>
                <span className="manna-footer__contact-value">{value}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="manna-footer__bottom">
          <span>© 2026 MANNA ONE. All rights reserved.</span>
          <span className="manna-footer__tagline">
            Ideas. Engineered. Delivered.
          </span>
        </div>
      </div>
    </footer>
  );
}
