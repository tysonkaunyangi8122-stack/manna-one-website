
import {
  ArrowUpRight,
  CalendarDays,
  ClipboardList,
  FileSpreadsheet,
  PanelsTopLeft,
  Church,
} from "lucide-react";

const capabilities = [
  {
    icon: PanelsTopLeft,
    title: "Church websites",
    description:
      "Professional digital platforms that communicate a ministry's identity, mission, services and activities.",
  },
  {
    icon: ClipboardList,
    title: "Content management",
    description:
      "Straightforward tools for keeping church information organised and up to date.",
  },
  {
    icon: CalendarDays,
    title: "Events and programmes",
    description:
      "Clear presentation of events, programmes, announcements and important dates.",
  },
  {
    icon: FileSpreadsheet,
    title: "Connected workflows",
    description:
      "Practical integrations that make information easier to manage across everyday ministry work.",
  },
];

export default function ChurchSolutions() {
  return (
    <section
      id="church-solutions"
      aria-labelledby="church-solutions-heading"
      className="church-solutions-section"
    >
      <div className="church-solutions-container">
        <header className="church-solutions-intro">
          <div>
            <div className="church-solutions-eyebrow">
              <span aria-hidden="true" />
              CHURCH & MINISTRY SOLUTIONS
            </div>

            <h2 id="church-solutions-heading">
              Technology that helps
              <br />
              ministries <span>move forward.</span>
            </h2>
          </div>

          <p>
            Churches do meaningful work in their communities. MANNA ONE builds
            digital platforms and practical systems that help ministries
            communicate clearly, organise information and serve people more
            effectively.
          </p>
        </header>

        <div className="church-solutions-main">
          <div className="church-solutions-capability-grid">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <article className="church-solutions-capability-card" key={title}>
                <div className="church-solutions-capability-icon">
                  <Icon size={20} strokeWidth={1.7} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <div
            className="church-solutions-visual"
            aria-label="Illustration of a connected church digital platform"
          >
            <div className="church-visual-top">
              <span>MINISTRY DIGITAL ECOSYSTEM</span>
              <p>One connected experience for everyday ministry needs</p>
            </div>

            <div className="church-visual-diagram" aria-hidden="true">
              <div className="church-visual-node">
                Website
                <small>PUBLIC</small>
              </div>
              <div className="church-visual-node central">
                MANNA ONE
                <small>DIGITAL PLATFORM</small>
              </div>
              <div className="church-visual-node">
                Admin
                <small>MANAGEMENT</small>
              </div>
            </div>

            <div className="church-visual-bottom">
              <div>
                <span>DESIGNED FOR MINISTRY</span>
                <strong>People first. Technology second.</strong>
              </div>
              <em>01 / 04</em>
            </div>
          </div>
        </div>

        <div className="church-solutions-project">
          <div className="church-solutions-project-copy">
            <div className="church-solutions-project-mark">
              <Church size={21} strokeWidth={1.6} />
            </div>
            <div>
              <span>LIVE PROJECT EXAMPLE</span>
              <h3>Grace Temple — Evangelism Church Nairobi</h3>
              <p>A published church web platform developed by MANNA ONE.</p>
            </div>
          </div>

          <a
            className="church-solutions-link"
            href="https://evangelism-church-nairobi.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit live platform
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
