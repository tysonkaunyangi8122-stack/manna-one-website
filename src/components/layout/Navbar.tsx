"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/#home", section: "home" },
  { label: "Services", href: "/services", section: "services" },
  { label: "Our Work", href: "/#work", section: "work" },
  {
    label: "Church Solutions",
    href: "/#church-solutions",
    section: "church-solutions",
  },
  { label: "About", href: "/#about", section: "about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = navLinks
      .filter((link) => link.section !== "services")
      .map((link) => link.section);

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  const linkClass = (section: string) => {
    const isServicesPage = pathname === "/services" && section === "services";
    const isActiveHomeSection =
      pathname === "/" && activeSection === section;

    return `nav-link${
      isServicesPage || isActiveHomeSection ? " is-active" : ""
    }`;
  };

  const isCurrentLink = (section: string) =>
    (pathname === "/services" && section === "services") ||
    (pathname === "/" && activeSection === section);

  return (
    <header className="site-header site-header-global">
      <nav className="navbar" aria-label="Main navigation">
        <Link
          href="/#home"
          className="brand"
          aria-label="MANNA ONE Home"
          onClick={closeMenu}
        >
          <span className="brand-name">
            MANNA <span>ONE</span>
          </span>
          <span className="brand-descriptor">
            DIGITAL SYSTEMS AND SOLUTIONS
          </span>
        </Link>

        <div className="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.section}
              href={link.href}
              className={linkClass(link.section)}
              aria-current={
                isCurrentLink(link.section)
                  ? link.section === "services" && pathname === "/services"
                    ? "page"
                    : "location"
                  : undefined
              }
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/#contact"
          className="nav-cta"
          onClick={closeMenu}
        >
          <span>Start a Project</span>
          <ArrowUpRight size={16} />
        </Link>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-nav" id="mobile-navigation">
          {navLinks.map((link) => (
            <Link
              key={link.section}
              href={link.href}
              className={`${linkClass(link.section)} mobile-nav-link`}
              aria-current={
                isCurrentLink(link.section)
                  ? link.section === "services" && pathname === "/services"
                    ? "page"
                    : "location"
                  : undefined
              }
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/#contact"
            className="mobile-nav-cta"
            onClick={closeMenu}
          >
            Start a Project <ArrowUpRight size={17} />
          </Link>
        </div>
      )}
    </header>
  );
}
