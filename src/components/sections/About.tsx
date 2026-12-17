import React from "react";

const process = [
  { number: "01", title: "Understand", description: "We listen, explore the need and define the problem worth solving." },
  { number: "02", title: "Design", description: "We shape a thoughtful direction around people, purpose and usability." },
  { number: "03", title: "Engineer", description: "We bring the solution to life through technology and creative execution." },
  { number: "04", title: "Deliver", description: "We refine, launch and hand over something made to be useful." },
];

function NodeIcon({ type }: { type: "idea" | "design" | "build" | "impact" }) {
  const common = { viewBox: "0 0 24 24", "aria-hidden": true as const };
  if (type === "idea") return <svg {...common}><path d="M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.8.6-1.2 1.2-1.3 2h-4.4c-.1-.8-.5-1.4-1.3-2Z"/><path d="M12 2v2M4.9 4.9l1.4 1.4M19.1 4.9l-1.4 1.4"/></svg>;
  if (type === "design") return <svg {...common}><path d="m4 16 10.8-10.8a2.1 2.1 0 0 1 3 3L7 19H4v-3Z"/><path d="m13.5 6.5 4 4M4 22h16"/></svg>;
  if (type === "build") return <svg {...common}><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/></svg>;
  return <svg {...common}><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/><path d="M16 6h4v4"/></svg>;
}

export default function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-container">
        <div className="about-topline"><span />WHO WE ARE</div>
        <div className="about-hero-grid">
          <div className="about-copy">
            <h2 id="about-title">We turn ideas into <span>digital solutions</span> that move things forward.</h2>
            <p className="about-lead">MANNA ONE is a digital systems and solutions company focused on engineering practical technology, creating meaningful digital experiences, and helping people and organisations bring their ideas to life. We bring technology, creativity and thoughtful problem-solving together to make useful things happen.</p>
            <div className="about-copy-rule"><span />BUILT WITH PURPOSE. DESIGNED TO BE USEFUL.</div>
          </div>
          <div className="about-visual" role="img" aria-label="An idea moves through MANNA ONE's design and engineering process to create useful digital outcomes">
            <div className="about-visual-label">FROM IDEA TO IMPACT</div>
            <div className="about-system">
              <svg className="about-system-connectors" viewBox="0 0 500 220" preserveAspectRatio="none" aria-hidden="true">
                <path d="M92 110 C145 110 160 110 205 110"/><path d="M295 110 C340 110 355 110 408 110"/>
                <circle cx="145" cy="110" r="2.5"/><circle cx="355" cy="110" r="2.5"/>
              </svg>
              <div className="about-system-column">
                <div className="about-system-node"><NodeIcon type="idea"/><span>IDEA</span></div>
                <div className="about-system-node"><NodeIcon type="design"/><span>DESIGN</span></div>
              </div>
              <div className="about-system-core"><div className="about-core-mark">M</div><strong>MANNA ONE</strong><small>DIGITAL ENGINEERING</small></div>
              <div className="about-system-column">
                <div className="about-system-node"><NodeIcon type="build"/><span>ENGINEER</span></div>
                <div className="about-system-node"><NodeIcon type="impact"/><span>IMPACT</span></div>
              </div>
            </div>
            <div className="about-visual-index">M1 / 001</div>
          </div>
        </div>
        <div className="about-philosophy">
          <div><div className="about-philosophy-label">OUR PHILOSOPHY</div><h3>Ideas. <span>Engineered.</span> Delivered.</h3></div>
          <p>We believe good ideas deserve more than imagination. They deserve clear thinking, thoughtful design, sound engineering and purposeful execution. Every project begins with understanding what matters and ends with a solution built to serve a real need.</p>
        </div>
        <div className="about-process">
          <div className="about-process-heading">
            <div><span>HOW WE WORK</span><h3>A thoughtful process. A practical outcome.</h3></div>
            <p>Different challenges need different solutions. Our approach keeps the work grounded in purpose from beginning to delivery.</p>
          </div>
          <div className="about-process-grid">
            {process.map((step) => <article className="about-process-step" key={step.number}><span className="about-process-step-number">{step.number}</span><h4>{step.title}</h4><p>{step.description}</p></article>)}
          </div>
        </div>
      </div>
    </section>
  );
}
