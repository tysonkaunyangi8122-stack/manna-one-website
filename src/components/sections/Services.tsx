
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  Building2,
  Check,
  Church,
  Globe2,
  Layers3,
  Network,
  Palette,
  FileText,
  Sparkles,
} from "lucide-react";

/* =========================================================
   MANNA ONE SERVICES
   ========================================================= */

const services = [
  {
    number: "01",
    category: "DIGITAL PRESENCE",
    title: "Websites That Win Customers",
    description:
      "Professional digital experiences that communicate your value, build trust and help turn visitors into enquiries and customers.",
    items: [
      "Business and corporate websites",
      "Landing pages and portfolios",
      "E-commerce websites",
      "Website redesign and optimisation",
    ],
    outcome: "Build trust. Reach customers. Generate opportunities.",
    image: "/images/services/01-web-development.webp",
    icon: Globe2,
  },
  {
    number: "02",
    category: "CHURCH & MINISTRY",
    title: "Church & Ministry Digital Platforms",
    description:
      "Digital platforms that help ministries stay connected, organise activities and improve communication and administration.",
    items: [
      "Church and ministry websites",
      "Event and registration platforms",
      "Member and volunteer management",
      "Digital ministry administration",
    ],
    outcome: "Connect your community. Organise your ministry.",
    image: "/images/services/02-church-solutions.webp",
    icon: Church,
    featured: true,
  },
  {
    number: "03",
    category: "INTELLIGENT TECHNOLOGY",
    title: "AI Assistants & Automation",
    description:
      "Practical AI assistants and intelligent workflows that make information easier to access and repetitive work easier to manage.",
    items: [
      "Custom AI assistants",
      "Customer enquiry automation",
      "Internal knowledge assistants",
      "AI integration and workflows",
    ],
    outcome: "Respond faster. Reduce repetitive work.",
    image: "/images/services/03-ai-assistants.webp",
    icon: Bot,
  },
  {
    number: "04",
    category: "BUSINESS OPERATIONS",
    title: "Business Management Systems",
    description:
      "Connected systems that help businesses manage information, customers and everyday operations in a more organised environment.",
    items: [
      "Customer and booking management",
      "Inventory and operational systems",
      "Reporting and dashboards",
      "Workflow and software integration",
    ],
    outcome: "Organise operations. Make better decisions.",
    image: "/images/services/04-business-systems.webp",
    icon: Building2,
  },
  {
    number: "05",
    category: "DIGITAL PRODUCTS",
    title: "Marketplaces & Custom Platforms",
    description:
      "Custom platforms that connect people, services and opportunities, tailored to your unique business model.",
    items: [
      "Service and product marketplaces",
      "Booking and multi-vendor platforms",
      "Membership and community platforms",
      "Purpose-built web applications",
    ],
    outcome: "Turn your idea into a working digital product.",
    image: "/images/services/05-marketplaces.webp",
    icon: Network,
  },
  {
    number: "06",
    category: "PRODUCT ENGINEERING",
    title: "Digital Product Design & Engineering",
    description:
      "Move from an early idea to a usable product through discovery, interface design, prototyping and engineering.",
    items: [
      "Product discovery and planning",
      "UI and UX design",
      "Interactive prototypes",
      "Technical architecture and implementation",
    ],
    outcome: "Plan clearly. Design thoughtfully. Build confidently.",
    image: "/images/services/06-product-engineering.webp",
    icon: Layers3,
  },
];

/* =========================================================
   ANIMATED DIGITAL MESH CANVAS
   ========================================================= */

function DigitalMeshCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvasElement = canvasRef.current;
    if (!canvasElement) return;

    const canvas: HTMLCanvasElement = canvasElement;
    const contextResult = canvas.getContext("2d", {
      alpha: true,
      desynchronized: true,
    });

    if (!contextResult) return;

    // Both references are now explicitly non-null.
    const ctx: CanvasRenderingContext2D = contextResult;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let animationTime = 0;
    let lastFrame = 0;
    let isVisible = false;
    let isPageVisible = document.visibilityState === "visible";

    const columns = 76;
    const rows = 34;

    type MeshPoint = {
      x: number;
      y: number;
    };

    type Particle = {
      x: number;
      y: number;
      size: number;
      opacity: number;
      speed: number;
      phase: number;
    };

    type NetworkNode = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      phase: number;
    };

    let mesh: MeshPoint[][] = [];
    let particles: Particle[] = [];
    let nodes: NetworkNode[] = [];

    const random = (min: number, max: number) =>
      min + Math.random() * (max - min);

    /* Create the mesh, particles and network nodes. */

    function buildScene() {
      mesh = Array.from({ length: rows + 1 }, () =>
        Array.from({ length: columns + 1 }, () => ({
          x: 0,
          y: 0,
        }))
      );

      const particleCount = Math.min(
        850,
        Math.max(350, Math.round((width * height) / 1700))
      );

      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: random(0.45, 1.35),
        opacity: random(0.12, 0.55),
        speed: random(0.08, 0.35),
        phase: Math.random() * Math.PI * 2,
      }));

      nodes = Array.from({ length: 46 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: random(-0.08, 0.08),
        vy: random(-0.06, 0.06),
        phase: Math.random() * Math.PI * 2,
      }));
    }

    /* Calculate the flowing wave surface. */

    function updateMesh(time: number) {
      const cellWidth = width / columns;
      const rowDepth = (height * 0.47) / rows;
      const horizon = height * 0.43;

      for (let row = 0; row <= rows; row++) {
        const depth = row / rows;
        const amplitude = 7 + depth * 37;

        for (let column = 0; column <= columns; column++) {
          const x = column * cellWidth - width * 0.025;

          const waveOne =
            Math.sin(x * 0.006 + time * 0.32 + depth * 5.2) *
            amplitude;

          const waveTwo =
            Math.sin(x * 0.0028 - time * 0.19 + depth * 8.5) *
            amplitude *
            0.65;

          const waveThree =
            Math.cos(x * 0.004 + time * 0.14 - depth * 3.5) *
            amplitude *
            0.25;

          const perspective = depth * depth * height * 0.16;

          mesh[row][column].x = x;
          mesh[row][column].y =
            horizon +
            row * rowDepth +
            perspective +
            waveOne +
            waveTwo +
            waveThree;
        }
      }
    }

    /* Draw horizontal, vertical and diagonal mesh connections. */

    function drawMesh() {
      ctx.lineWidth = 0.7;

      // Horizontal wave lines.
      for (let row = 0; row <= rows; row++) {
        const depth = row / rows;
        const opacity = 0.10 + depth * 0.24;

        ctx.beginPath();

        for (let column = 0; column <= columns; column++) {
          const point = mesh[row][column];

          if (column === 0) {
            ctx.moveTo(point.x, point.y);
          } else {
            ctx.lineTo(point.x, point.y);
          }
        }

        ctx.strokeStyle = `rgba(0, 190, 225, ${opacity})`;
        ctx.stroke();
      }

      // Vertical connections.
      for (let column = 0; column <= columns; column++) {
        ctx.beginPath();

        for (let row = 0; row <= rows; row++) {
          const point = mesh[row][column];

          if (row === 0) {
            ctx.moveTo(point.x, point.y);
          } else {
            ctx.lineTo(point.x, point.y);
          }
        }

        ctx.strokeStyle = "rgba(0, 180, 216, 0.19)";
        ctx.stroke();
      }

      // Diagonal connections for additional depth.
      ctx.lineWidth = 0.45;

      for (let row = 0; row < rows; row += 2) {
        ctx.beginPath();

        for (let column = 0; column < columns; column += 2) {
          const first = mesh[row][column];
          const second = mesh[row + 1][column + 1];

          ctx.moveTo(first.x, first.y);
          ctx.lineTo(second.x, second.y);
        }

        ctx.strokeStyle = "rgba(73, 213, 239, 0.12)";
        ctx.stroke();
      }

      // Small illuminated points across the mesh.
      for (let row = 0; row <= rows; row++) {
        for (let column = 0; column <= columns; column += 2) {
          if (row / rows < 0.12 || column % 6 !== 0) continue;

          const point = mesh[row][column];

          const pulse =
            0.45 +
            Math.sin(animationTime * 0.7 + row * 0.5 + column * 0.2) *
              0.22;

          ctx.beginPath();
          ctx.arc(point.x, point.y, 1.05, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(99, 231, 255, ${pulse * (row / rows)})`;
          ctx.fill();
        }
      }
    }

    /* Draw floating particles. */

    function drawParticles(time: number) {
      for (const particle of particles) {
        const drift = Math.sin(time * 0.12 + particle.phase) * 4;
        const x =
          (particle.x + time * particle.speed * 2) % (width + 20);
        const y = particle.y + drift;

        ctx.beginPath();
        ctx.arc(x, y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(105, 225, 250, ${particle.opacity})`;
        ctx.fill();
      }
    }

    /* Draw independently moving network nodes. */

    function drawNetwork(time: number, delta: number) {
      for (const node of nodes) {
        node.x += node.vx * delta;
        node.y += node.vy * delta;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }

      // Connect nearby nodes.
      for (let i = 0; i < nodes.length; i++) {
        const first = nodes[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const second = nodes[j];
          const dx = first.x - second.x;
          const dy = first.y - second.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance > 145) continue;

          const opacity = (1 - distance / 145) * 0.13;

          ctx.beginPath();
          ctx.moveTo(first.x, first.y);
          ctx.lineTo(second.x, second.y);
          ctx.strokeStyle = `rgba(0, 180, 216, ${opacity})`;
          ctx.lineWidth = 0.55;
          ctx.stroke();
        }
      }

      // Illuminate the network nodes.
      for (const node of nodes) {
        const pulse =
          0.45 + Math.sin(time * 0.5 + node.phase) * 0.25;

        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124, 237, 255, ${pulse})`;
        ctx.fill();

        if (pulse > 0.58) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 180, 216, ${pulse * 0.10})`;
          ctx.fill();
        }
      }
    }

    /* Render one complete frame. */

    function render(time: number, delta: number) {
      ctx.clearRect(0, 0, width, height);

      updateMesh(time);
      drawNetwork(time, delta);
      drawMesh();
      drawParticles(time);
    }

    /* Handle canvas dimensions and screen density. */

    function resize() {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);

      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      buildScene();
      render(0, 0);
    }

    /* Animation loop. */

    function animate(timestamp: number) {
      if (!isVisible || !isPageVisible) return;

      if (!lastFrame) lastFrame = timestamp;

      const delta = Math.min((timestamp - lastFrame) / 16.67, 2);
      lastFrame = timestamp;

      animationTime += delta * 0.016;

      render(animationTime, delta);

      animationFrame = requestAnimationFrame(animate);
    }

    function startAnimation() {
      cancelAnimationFrame(animationFrame);
      lastFrame = 0;

      if (reduceMotion) {
        render(0, 0);
        return;
      }

      if (isVisible && isPageVisible) {
        animationFrame = requestAnimationFrame(animate);
      }
    }

    /* Observe screen visibility and resize. */

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? false;
      startAnimation();
    });

    intersectionObserver.observe(canvas);

    const handleVisibility = () => {
      isPageVisible = document.visibilityState === "visible";
      startAnimation();
    };

    document.addEventListener("visibilitychange", handleVisibility);

    resize();

    if (!reduceMotion) {
      startAnimation();
    }

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
}

/* =========================================================
   SERVICES SECTION
   ========================================================= */

export default function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden bg-[#080D12] px-5 py-24 text-[#F2F6F8] sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <DigitalMeshCanvas />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_55%,rgba(0,180,216,0.055),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section introduction */}
        <div className="mb-16 grid gap-8 lg:mb-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-[#00B4D8]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#00B4D8] sm:text-xs">
                What We Do
              </span>
            </div>

            <h2
              id="services-heading"
              className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl"
            >
              Engineering solutions
              <br />
              <span className="bg-gradient-to-r from-[#C0CCD6] via-[#F2F6F8] to-[#00B4D8] bg-clip-text text-transparent">
                for a digital world.
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="max-w-xl text-sm leading-7 text-[#A6B3BE] sm:text-base sm:leading-8 lg:justify-self-end"
          >
            Every idea has a different challenge. We combine design,
            engineering and intelligent technology to create digital
            solutions that solve real problems and create meaningful value.
          </motion.p>
        </div>

        {/* Service cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.06 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.75,
                      ease: "easeOut" as const,
                    },
                  },
                }}
                className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-[#09141D]/95 transition-colors duration-700 ${
                  service.featured
                    ? "border-[#00B4D8]/45 shadow-[0_0_35px_rgba(0,180,216,0.07)] hover:border-[#00B4D8]/80"
                    : "border-white/[0.10] hover:border-[#00B4D8]/40"
                }`}
              >
                {/* Service image */}
                <div className="relative h-[190px] overflow-hidden sm:h-[210px]">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.055]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#09141D] via-[#09141D]/5 to-black/15" />

                  <div className="absolute left-5 top-4 flex items-center gap-3">
                    <span className="font-mono text-2xl font-semibold text-[#00D5F5]">
                      {service.number}
                    </span>
                    <span className="text-[9px] font-semibold tracking-[0.2em] text-white/85">
                      {service.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-4 h-1 w-12 rounded-full bg-[#00B4D8]/80 shadow-[0_0_12px_#00B4D8]" />
                </div>

                {/* Service information */}
                <div className="relative flex flex-1 flex-col px-6 pb-6 pt-2 sm:px-7">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00B4D8]/25 bg-[#00B4D8]/[0.08] text-[#65E9FF]">
                      <Icon size={19} strokeWidth={1.5} />
                    </div>

                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mb-5 text-sm leading-6 text-[#A6B3BE]">
                    {service.description}
                  </p>

                  <div className="mb-6 grid gap-x-3 gap-y-2 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-xs leading-5 text-[#C2CDD5]"
                      >
                        <Check
                          size={13}
                          className="mt-0.5 shrink-0 text-[#00C8E8]"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto border-t border-white/[0.09] pt-5">
                    <p className="mb-4 text-xs font-semibold leading-5 text-[#64DDF2]">
                      {service.outcome}
                    </p>

                    <a
                      href="#contact"
                      className="group/link inline-flex items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-[#69E8FF]"
                    >
                      Discuss your project
                      <ArrowUpRight
                        size={15}
                        className="text-[#00B4D8] transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                      />
                    </a>
                  </div>
                </div>

                {service.featured && (
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00DFFF] to-transparent" />
                )}
              </motion.article>
            );
          })}
        </motion.div>

        {/* Supporting services preview */}
        <div className="mt-14 border-t border-white/[0.10] pt-10">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-9 bg-[#00B4D8]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#00B4D8] sm:text-xs">
                  More ways we can help
                </span>
              </div>
              <h3 className="text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">
                Beyond technology, <span className="text-[#00B4D8]">we support your next step.</span>
              </h3>
            </div>
            <a
              href="/services"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#DCE7ED] transition-colors hover:text-[#69E8FF]"
            >
              Explore all services
              <ArrowUpRight size={16} className="text-[#00B4D8]" />
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <article className="flex items-start gap-4 rounded-2xl border border-white/[0.10] bg-[#09141D]/85 p-5 transition-colors duration-500 hover:border-[#00B4D8]/35 sm:p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00B4D8]/25 bg-[#00B4D8]/[0.08] text-[#65E9FF]">
                <Palette size={20} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="mb-2 text-base font-semibold text-white">
                  Creative & Branding
                </h4>
                <p className="text-sm leading-6 text-[#A6B3BE]">
                  Logos, brand identity, posters, flyers, business stationery
                  and social media graphics that help your message stand out.
                </p>
                <a
                  href="/services#creative-branding"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#64DDF2] transition-colors hover:text-white"
                >
                  Explore creative services
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>

            <article className="flex items-start gap-4 rounded-2xl border border-white/[0.10] bg-[#09141D]/85 p-5 transition-colors duration-500 hover:border-[#00B4D8]/35 sm:p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00B4D8]/25 bg-[#00B4D8]/[0.08] text-[#65E9FF]">
                <FileText size={20} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="mb-2 text-base font-semibold text-white">
                  Digital & Administrative Assistance
                </h4>
                <p className="text-sm leading-6 text-[#A6B3BE]">
                  Document preparation, PDF support, scanning, digital forms
                  and guidance with selected online application processes.
                </p>
                <a
                  href="/services#digital-assistance"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#64DDF2] transition-colors hover:text-white"
                >
                  Explore digital assistance
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          </div>
        </div>

        {/* Closing call to action */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mt-16 flex flex-col gap-6 border-t border-white/[0.10] pt-9 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex max-w-2xl items-start gap-4">
            <Sparkles
              size={22}
              className="mt-1 shrink-0 text-[#00B4D8]"
              strokeWidth={1.5}
            />

            <div>
              <h3 className="mb-1 text-base font-semibold text-white">
                Have a problem we haven&apos;t listed?
              </h3>

              <p className="text-sm leading-7 text-[#A6B3BE]">
                Tell us what you are trying to achieve. We&apos;ll explore
                the right digital solution together.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/254117373317?text=Hello%20MANNA%20ONE%2C%20I%20would%20like%20to%20start%20a%20project."
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full border border-[#00B4D8]/50 px-7 py-3 text-sm font-semibold text-white transition duration-500 hover:bg-[#00B4D8] hover:text-[#06131B]"
          >
            Start a project
            <ArrowDownRight
              size={17}
              className="text-[#00D5F5] transition-colors group-hover:text-[#06131B]"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
