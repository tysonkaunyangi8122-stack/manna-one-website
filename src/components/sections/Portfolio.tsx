"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Globe2,
  Code2,
  Church,
  CalendarDays,
  Network,
  Bot,
  LockKeyhole,
} from "lucide-react";

const publishedProjects = [
  {
    number: "01",
    name: "The Kaunyangi Foundation",
    type: "NONPROFIT DIGITAL EXPERIENCE",
    description:
      "A digital home for a foundation, bringing its mission, programmes, impact, gallery and ways to get involved together in one accessible experience.",
    capabilities: [
      "Institutional website",
      "Programmes and impact",
      "Content management",
      "Donation and engagement pathways",
    ],
    status: "Fully developed",
    statusType: "complete",
    icon: Globe2,
    image: "/images/portfolio/01-kaunyangi-foundation.jpg",
    imageAlt: "The Kaunyangi Foundation website homepage",
    link: null,
    linkLabel: "Currently private",
  },
  {
    number: "02",
    name: "Grace Temple Church Web Platform",
    type: "CHURCH & MINISTRY TECHNOLOGY",
    description:
      "A digital platform for Evangelism Church Nairobi, designed to strengthen communication, present ministry information and support church administration.",
    capabilities: [
      "Church website",
      "Content management",
      "Google Sheets integration",
      "Digital administration",
    ],
    status: "Live",
    statusType: "published",
    icon: Church,
    image: "/images/portfolio/02-grace-temple.jpg",
    imageAlt: "Evangelism Church Nairobi — Grace Temple website homepage",
    link: "https://evangelism-church-nairobi.vercel.app",
    linkLabel: "Visit live website",
  },
  {
    number: "03",
    name: "Kianjai Youth Fest Hub 2026",
    type: "EVENT & COMMUNITY PLATFORM",
    description:
      "A dedicated digital hub for a three-day youth event, bringing event information, registration and participation into one online experience.",
    capabilities: [
      "Event website",
      "Youth registration",
      "Volunteer coordination",
      "Digital event information",
    ],
    status: "Live",
    statusType: "published",
    icon: CalendarDays,
    image: "/images/portfolio/03-kianjai-youth-fest.jpg",
    imageAlt: "Kianjai Youth Fest 2026 website homepage",
    link: "https://kianjai-youth-fest-hub-2026.netlify.app",
    linkLabel: "Visit live website",
  },
];

const developmentProjects = [
  {
    number: "04",
    name: "MANNA ONE Marketplace",
    type: "DIGITAL MARKETPLACE ENGINE",
    description:
      "A reusable marketplace platform designed to connect customers with service providers and create opportunities across multiple digital markets.",
    capabilities: [
      "Service discovery",
      "Provider matching",
      "Marketplace workflows",
      "Digital transactions",
    ],
    status: "In development",
    icon: Network,
    image: "/images/portfolio/04-manna-one-marketplace.jpg",
    imageAlt: "MANNA ONE Marketplace application interface",
    imageClass: "project-image-marketplace",
  },
  {
    number: "05",
    name: "LUNA NOVA",
    type: "AI & PRODUCT ENGINEERING",
    description:
      "A hybrid local-first AI assistant project exploring natural voice interaction, computer operation and practical productivity automation.",
    capabilities: [
      "Local AI integration",
      "Voice interaction",
      "Computer operation",
      "Document automation",
    ],
    status: "In development",
    icon: Bot,
    image: "/images/portfolio/05-luna-nova.jpg",
    imageAlt: "LUNA NOVA humanoid AI assistant concept",
    imageClass: "project-image-luna",
  },
];

function ProjectImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`project-image-frame ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 850px) 100vw, (max-width: 1300px) 50vw, 620px"
        className="project-image"
      />
      <div className="project-image-shade" aria-hidden="true" />
    </div>
  );
}

function PublishedCard({
  project,
  index,
}: {
  project: (typeof publishedProjects)[number];
  index: number;
}) {
  const Icon = project.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="portfolio-card"
    >
      <div className="portfolio-card-visual">
        <ProjectImage src={project.image} alt={project.imageAlt} />
        <span className="portfolio-number">{project.number}</span>
      </div>

      <div className="portfolio-card-content">
        <div className="portfolio-meta">
          <span>{project.type}</span>
          <span
            className={`portfolio-status ${
              project.statusType === "published"
                ? "portfolio-status-published"
                : "portfolio-status-complete"
            }`}
          >
            {project.status}
          </span>
        </div>

        <div className="portfolio-title-row">
          <div className="portfolio-project-icon">
            <Icon size={19} strokeWidth={1.5} />
          </div>
          <h3>{project.name}</h3>
        </div>

        <p className="portfolio-description">{project.description}</p>

        <div className="portfolio-capabilities">
          {project.capabilities.map((capability) => (
            <span key={capability}>{capability}</span>
          ))}
        </div>

        <div className="portfolio-card-footer">
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-link"
            >
              {project.linkLabel}
              <ExternalLink size={15} />
            </a>
          ) : (
            <span className="portfolio-private-note">
              <LockKeyhole size={14} />
              {project.linkLabel}
            </span>
          )}
          <ArrowUpRight
            size={20}
            className="portfolio-card-arrow"
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.article>
  );
}

function DevelopmentCard({
  project,
  index,
}: {
  project: (typeof developmentProjects)[number];
  index: number;
}) {
  const Icon = project.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="development-card"
    >
      <div className="development-card-visual">
        <ProjectImage
          src={project.image}
          alt={project.imageAlt}
          className={project.imageClass}
        />
        <span className="development-status">
          <span />
          {project.status}
        </span>
      </div>

      <div className="development-card-content">
        <span className="development-number">{project.number}</span>
        <span className="development-category">{project.type}</span>
        <div className="development-title-row">
          <Icon size={20} />
          <h3>{project.name}</h3>
        </div>
        <p>{project.description}</p>

        <div className="portfolio-capabilities">
          {project.capabilities.map((capability) => (
            <span key={capability}>{capability}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="work"
      aria-labelledby="portfolio-heading"
      className="portfolio-section"
    >
      <div className="portfolio-atmosphere" aria-hidden="true" />

      <div className="portfolio-container">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="portfolio-intro"
        >
          <div className="portfolio-eyebrow">
            <span />
            SELECTED WORK
          </div>

          <div className="portfolio-heading-grid">
            <h2 id="portfolio-heading">
              Ideas brought
              <br />
              <span>into reality.</span>
            </h2>

            <div className="portfolio-intro-copy">
              <p>
                Every project begins with a challenge. We bring together
                strategy, design and engineering to build useful digital
                experiences and practical systems.
              </p>
              <div className="portfolio-proof">
                <span>03</span>
                <div>
                  <strong>Completed projects</strong>
                  <small>Two currently available to explore live</small>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="portfolio-group-heading">
          <div>
            <span className="portfolio-section-index">01 / 02</span>
            <h3>Completed projects</h3>
            <p>
              Work developed and delivered, including projects currently
              available online.
            </p>
          </div>
          <span className="portfolio-count">03 PROJECTS · 02 LIVE</span>
        </div>

        <div className="portfolio-grid">
          {publishedProjects.map((project, index) => (
            <PublishedCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

        <div className="development-heading">
          <div>
            <span className="portfolio-section-index">IN THE WORKS</span>
            <h3>Engineering what&apos;s next.</h3>
            <p>Our own products and platforms currently taking shape.</p>
          </div>
          <span className="development-count">02 IN DEVELOPMENT</span>
        </div>

        <div className="development-grid">
          {developmentProjects.map((project, index) => (
            <DevelopmentCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="portfolio-cta"
        >
          <div className="portfolio-cta-copy">
            <Code2 size={22} />
            <div>
              <h3>Your idea could be next.</h3>
              <p>
                Have a challenge, a business idea or a digital product in mind?
                Let&apos;s engineer the right solution.
              </p>
            </div>
          </div>

          <a href="#contact" className="portfolio-cta-link">
            Start a project
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
