"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/sections/Footer";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, Building2, Check, Church,
  FileText, Globe2, Layers3, Network, Palette, Sparkles,
} from "lucide-react";

const technologyServices = [
  {
    number: "01", category: "DIGITAL PRESENCE",
    title: "Websites That Win Customers",
    description: "Professional digital experiences that communicate your value, build trust and help turn visitors into enquiries and customers.",
    items: ["Business and corporate websites", "Landing pages and portfolios", "E-commerce websites", "Website redesign and optimisation"],
    outcome: "Build trust. Reach customers. Generate opportunities.",
    image: "/images/services/01-web-development.webp", icon: Globe2,
  },
  {
    number: "02", category: "CHURCH & MINISTRY",
    title: "Church & Ministry Digital Platforms",
    description: "Digital platforms that help ministries stay connected, organise activities and improve communication and administration.",
    items: ["Church and ministry websites", "Event and registration platforms", "Member and volunteer management", "Digital ministry administration"],
    outcome: "Connect your community. Organise your ministry.",
    image: "/images/services/02-church-solutions.webp", icon: Church, featured: true,
  },
  {
    number: "03", category: "INTELLIGENT TECHNOLOGY",
    title: "AI Assistants & Automation",
    description: "Practical AI assistants and intelligent workflows that make information easier to access and repetitive work easier to manage.",
    items: ["Custom AI assistants", "Customer enquiry automation", "Internal knowledge assistants", "AI integration and workflows"],
    outcome: "Respond faster. Reduce repetitive work.",
    image: "/images/services/03-ai-assistants.webp", icon: Bot,
  },
  {
    number: "04", category: "BUSINESS OPERATIONS",
    title: "Business Management Systems",
    description: "Connected systems that help businesses manage information, customers and everyday operations in a more organised environment.",
    items: ["Customer and booking management", "Inventory and operational systems", "Reporting and dashboards", "Workflow and software integration"],
    outcome: "Organise operations. Make better decisions.",
    image: "/images/services/04-business-systems.webp", icon: Building2,
  },
  {
    number: "05", category: "DIGITAL PRODUCTS",
    title: "Marketplaces & Custom Platforms",
    description: "Custom platforms that connect people, services and opportunities, tailored to your unique business model.",
    items: ["Service and product marketplaces", "Booking and multi-vendor platforms", "Membership and community platforms", "Purpose-built web applications"],
    outcome: "Turn your idea into a working digital product.",
    image: "/images/services/05-marketplaces.webp", icon: Network,
  },
  {
    number: "06", category: "PRODUCT ENGINEERING",
    title: "Digital Product Design & Engineering",
    description: "Move from an early idea to a usable product through discovery, interface design, prototyping and engineering.",
    items: ["Product discovery and planning", "UI and UX design", "Interactive prototypes", "Technical architecture and implementation"],
    outcome: "Plan clearly. Design thoughtfully. Build confidently.",
    image: "/images/services/06-product-engineering.webp", icon: Layers3,
  },
];

const creativeServices = [
  "Logo and brand identity design", "Posters, flyers and invitations",
  "Business cards and stationery", "Brochures and promotional materials",
  "Social media graphics",
];

const assistanceServices = [
  "Document preparation and formatting", "PDF creation and document support",
  "Scanning and digital document organisation", "Digital forms and online registrations",
  "Guidance with selected online application processes",
];

function ServiceList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#D1DBE2]">
          <Check size={16} className="mt-1 shrink-0 text-[#00B4D8]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ServicesPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen overflow-hidden bg-[#080D12] text-[#F2F6F8]">
      <section className="relative isolate overflow-hidden px-5 pb-20 pt-36 sm:px-8 sm:pb-24 sm:pt-44 lg:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_15%,rgba(0,180,216,0.15),transparent_48%),radial-gradient(ellipse_at_10%_85%,rgba(31,45,58,0.55),transparent_48%)]" />
        <div className="mx-auto max-w-7xl">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-4xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-[#00B4D8]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#00B4D8] sm:text-xs">Our Services</span>
            </div>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-7xl">
              Ideas deserve <span className="bg-gradient-to-r from-[#C0CCD6] via-[#F2F6F8] to-[#00B4D8] bg-clip-text text-transparent">engineered solutions.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-sm leading-7 text-[#A6B3BE] sm:text-base sm:leading-8">
              From digital platforms and intelligent systems to creative communication and practical digital assistance, we help turn real needs into useful outcomes.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/#contact" className="inline-flex items-center gap-3 rounded-full bg-[#00B4D8] px-6 py-3 text-sm font-semibold text-[#06131B] transition hover:bg-[#55DDF4]">Discuss your project <ArrowUpRight size={17} /></Link>
              <a href="#technology" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-[#D4DEE5] transition hover:border-[#00B4D8]/60 hover:text-white">Explore services <ArrowDown size={16} className="text-[#00B4D8]" /></a>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="technology" aria-labelledby="technology-heading" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl">
            <div className="mb-5 flex items-center gap-3"><span className="h-px w-9 bg-[#00B4D8]" /><span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#00B4D8] sm:text-xs">01 / Core offering</span></div>
            <h2 id="technology-heading" className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-5xl">Technology, Digital Systems <span className="text-[#00B4D8]">& AI Solutions</span></h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#A6B3BE] sm:text-base sm:leading-8">Our flagship work. We design and engineer digital experiences, connected systems and intelligent tools around the way people and organisations actually work.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {technologyServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article key={service.number} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, delay: (index % 3) * 0.06 }} className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-[#09141D]/95 ${service.featured ? "border-[#00B4D8]/45 shadow-[0_0_35px_rgba(0,180,216,0.07)]" : "border-white/[0.10]"}`}>
                  <div className="relative h-[190px] overflow-hidden sm:h-[210px]">
                    <Image src={service.image} alt="" fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09141D] via-[#09141D]/10 to-black/20" />
                    <div className="absolute left-5 top-4 flex items-center gap-3"><span className="font-mono text-2xl font-semibold text-[#00D5F5]">{service.number}</span><span className="text-[9px] font-semibold tracking-[0.2em] text-white/85">{service.category}</span></div>
                  </div>
                  <div className="flex flex-1 flex-col px-6 pb-6 pt-2 sm:px-7">
                    <div className="mb-4 flex items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00B4D8]/25 bg-[#00B4D8]/[0.08] text-[#65E9FF]"><Icon size={19} strokeWidth={1.5} /></div><h3 className="text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">{service.title}</h3></div>
                    <p className="mb-5 text-sm leading-6 text-[#A6B3BE]">{service.description}</p>
                    <ul className="mb-6 grid gap-x-3 gap-y-2 sm:grid-cols-2">
                      {service.items.map((item) => <li key={item} className="flex items-start gap-2 text-xs leading-5 text-[#C2CDD5]"><Check size={13} className="mt-0.5 shrink-0 text-[#00C8E8]" /><span>{item}</span></li>)}
                    </ul>
                    <div className="mt-auto border-t border-white/[0.09] pt-5"><p className="mb-4 text-xs font-semibold leading-5 text-[#64DDF2]">{service.outcome}</p><Link href="/#contact" className="inline-flex items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-[#69E8FF]">Discuss your project <ArrowUpRight size={15} className="text-[#00B4D8]" /></Link></div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="creative-branding" aria-labelledby="creative-heading" className="border-t border-white/[0.08] bg-[#0A1118] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="mb-5 flex items-center gap-3"><span className="h-px w-9 bg-[#00B4D8]" /><span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#00B4D8] sm:text-xs">02 / Supporting services</span></div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#00B4D8]/25 bg-[#00B4D8]/[0.08] text-[#65E9FF]"><Palette size={22} strokeWidth={1.5} /></div>
            <h2 id="creative-heading" className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Creative <span className="text-[#00B4D8]">& Branding</span></h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#A6B3BE] sm:text-base sm:leading-8">Clear, consistent visual communication for businesses, organisations, events and personal brands.</p>
          </div>
          <div className="rounded-2xl border border-white/[0.10] bg-[#09141D] p-6 sm:p-8">
            <ServiceList items={creativeServices} />
            <Link href="/#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#69E8FF]">Discuss a creative project <ArrowRight size={16} className="text-[#00B4D8]" /></Link>
          </div>
        </div>
      </section>

      <section id="digital-assistance" aria-labelledby="assistance-heading" className="border-t border-white/[0.08] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="mb-5 flex items-center gap-3"><span className="h-px w-9 bg-[#00B4D8]" /><span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#00B4D8] sm:text-xs">03 / Supporting services</span></div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#00B4D8]/25 bg-[#00B4D8]/[0.08] text-[#65E9FF]"><FileText size={22} strokeWidth={1.5} /></div>
            <h2 id="assistance-heading" className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Digital & Administrative <span className="text-[#00B4D8]">Assistance</span></h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#A6B3BE] sm:text-base sm:leading-8">Practical support for everyday document and online tasks, with care taken over accuracy, privacy and the proper handling of personal information.</p>
          </div>
          <div className="rounded-2xl border border-white/[0.10] bg-[#09141D] p-6 sm:p-8">
            <ServiceList items={assistanceServices} />
            <p className="mt-7 border-t border-white/[0.09] pt-5 text-xs leading-6 text-[#8797A3]">We provide independent assistance only. We are not affiliated with government agencies or institutions, and we cannot guarantee application approvals or outcomes. Clients remain in control of their accounts and verification codes.</p>
            <Link href="/#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#69E8FF]">Ask about digital assistance <ArrowRight size={16} className="text-[#00B4D8]" /></Link>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 pt-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl border border-[#00B4D8]/20 bg-[radial-gradient(ellipse_at_80%_0%,rgba(0,180,216,0.13),transparent_55%),#0A141D] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2 text-[#00B4D8]"><Sparkles size={18} /><span className="text-[10px] font-semibold uppercase tracking-[0.25em]">Let&apos;s build something useful</span></div>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Have a challenge or an idea?</h2>
            <p className="mt-3 text-sm leading-7 text-[#A6B3BE]">Tell us what you want to achieve. We can discuss the right approach and the next practical step.</p>
          </div>
          <Link href="/#contact" className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#00B4D8] px-7 py-3 text-sm font-semibold text-[#06131B] transition hover:bg-[#55DDF4]">Start a conversation <ArrowUpRight size={17} /></Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
