import { preload } from "react-dom";
import { linkedin, structuredData } from "./seo";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  Plus,
  MapPin,
} from "lucide-react";
import Network from "./Network";
import { Apply, Navigation } from "./Controls";
import { interests } from "./site";

const activities = [
  [
    "Compete",
    "Team up for national and international hackathons and technology competitions.",
  ],
  [
    "Build",
    "Turn an idea into a working prototype. Put it in someone’s hands and learn from what breaks.",
  ],
  [
    "Connect",
    "Meet students with different skills and exchange ideas with people in the wider tech community.",
  ],
  [
    "Launch",
    "Test whether a project solves a lasting problem and explore starting an independent company.",
  ],
];
const work = [
  [
    "SIGNAL Health",
    "Longevity hackathon · Prototype",
    "An experiment in helping people navigate their next steps when they have a health question.",
  ],
  [
    "Hidden Ads",
    "Hack the Feed · Prototype",
    "A tool to discover customer videos featuring a product and explore licensing with the creators.",
  ],
  [
    "European AI Championship",
    "Competition · Participation",
    "An opportunity to build with AI under competitive conditions.",
  ],
];
const faq = [
  [
    "Who can apply?",
    "High school students based in Paris or elsewhere in Île-de-France who want to make things with others.",
  ],
  [
    "Do I need coding experience?",
    "No. A sketch, a hardware experiment or a conversation with a potential user can move a project forward.",
  ],
  [
    "Is membership free?",
    process.env.FEE_INFO || "Membership fees haven’t been confirmed yet.",
  ],
  [
    "Do I need to attend a particular school?",
    "No. We care about what you want to make and how you work with others.",
  ],
  [
    "How much time does membership require?",
    process.env.TIME_INFO ||
      "There’s no confirmed weekly commitment yet. Hackathon schedules vary by event.",
  ],
  [
    "How is Conditra different from Conditra Hacks?",
    "Hacks is a student community for shared projects and competitions. Conditra is a smaller, founder-led team focused on one startup.",
  ],
  [
    "Can I participate without joining Conditra’s startup team?",
    "Yes. You can stay in Hacks, enter competitions and pursue your own ideas.",
  ],
  [
    "How are applications reviewed?",
    "We read your introduction and motivation for signs of curiosity, initiative and reliability. Tell us about something you tried, what you learned and how you’d contribute to a team.",
  ],
];
function Brand() {
  return (
    <a className="brand" href="#home">
      <Image src="/mark.svg" width={46} height={44} alt="" />
      Conditra Hacks
    </a>
  );
}
function Label({ children }: { children: string }) {
  return <div className="label">{children}</div>;
}
export default function Home() {
  const inbox = process.env.HACKS_EMAIL || "";
  const retention = process.env.RETENTION_NOTICE;
  const email =
    process.env.REVIEW_APPROVED === "true" &&
    retention?.trim() &&
    /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(inbox)
      ? inbox
      : "";
  preload("/tower.webp", {
    as: "image",
    type: "image/webp",
    fetchPriority: "high",
  });
  return (
    <div id="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <header>
        <div className="wrap flex items-center justify-between">
          <Brand />
          <Navigation />
        </div>
      </header>
      <main id="main">
        <section className="wrap hero">
          <div>
            <div className="location">
              <MapPin size={15} /> Paris, France · Student-led · Independent
            </div>
            <h1>
              The most cracked
              <br />
              high schoolers
              <br />
              in <em>Paris.</em>
            </h1>
            <p>
              We’re bringing together ambitious young builders across Paris to
              compete, create and build what comes next.
            </p>
            <div className="actions">
              <a className="btn" href="#apply">
                Apply to join <ArrowUpRight size={19} />
              </a>
              <a href="#about">
                Explore our mission <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <Network />
        </section>
        <section className="block dark" id="about">
          <div className="wrap split">
            <Label>About us</Label>
            <div>
              <h2>
                Find your people.
                <br />
                <em>Build something real.</em>
              </h2>
              <p>
                Conditra Hacks is a selective, student-led community for high school
                students in Paris and across Île-de-France. Find teammates for
                hackathons, design an app or build your first AI prototype
                together.
              </p>
            </div>
          </div>
          <div className="wrap activities">
            {activities.map(([title, text], i) => (
              <article key={title}>
                <div className="flex items-center justify-between font-mono">
                  0{i + 1}
                  <svg
                    width="68"
                    height="50"
                    viewBox="0 0 68 50"
                    aria-hidden="true"
                  >
                    {Array.from({ length: 6 }, (_, j) => (
                      <ellipse
                        key={j}
                        cx={14 + j * 8}
                        cy={25 + (i === 3 ? 10 - j * 4 : 0)}
                        rx={i === 2 ? 13 : 8}
                        ry={i === 1 ? 8 + j * 2 : 14}
                        transform={`rotate(${i === 0 ? j * 15 : 0} ${14 + j * 8} 25)`}
                        fill="none"
                        stroke="currentColor"
                      />
                    ))}
                  </svg>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap block" id="build">
          <Label>Our work</Label>
          <h2>What we build</h2>
          {work.map(([name, type, text]) => (
            <article className="split row" key={name}>
              <span>{type}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </section>
        <section className="block tint" id="vision">
          <div className="wrap">
            <Label>Our vision</Label>
            <h2>
              From builders to <em>founders.</em>
            </h2>
            <ol>
              {[
                "Conditra Hacks",
                "Collaboration & experimentation",
                "Optional invitation to Conditra",
                "One flagship startup",
              ].map((x, i) => (
                <li key={x}>
                  {x}
                  {i < 3 && <ArrowRight aria-hidden />}
                </li>
              ))}
            </ol>
            <div className="pair">
              <p>
                Conditra Hacks is independent. You can learn, compete and keep
                building your own projects here for as long as that’s your goal.
              </p>
              <p>
                Conditra’s founder brings together a smaller team around one
                validated startup opportunity. An invitation depends on mutual
                interest, complementary skills and how well we’ve worked
                together. Joining is entirely optional.
              </p>
            </div>
          </div>
        </section>
        <section className="wrap block split">
          <Label>Who we look for</Label>
          <div>
            <h2>
              Curiosity over credentials.
              <br />
              <em>Execution over excuses.</em>
            </h2>
            <p>
              Forget perfect grades, prestigious schools and long résumés. Show
              us a creative idea you acted on or a time a teammate could count
              on you.
            </p>
            <ul>
              {interests.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className="block dark" id="apply">
          <div className="wrap split">
            <Label>Applications</Label>
            <div>
              <h2>Think you belong here?</h2>
              <p>
                If you’re in high school, based in or around Paris, and
                genuinely enjoy building things, we’d like to hear from you.
              </p>
              <Apply email={email} retention={retention} />
              {!email && (
                <small>
                  Applications aren’t open yet. You can preview what we’ll ask.
                </small>
              )}
            </div>
          </div>
        </section>
        <section className="wrap block split" id="faq">
          <h2>FAQ</h2>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={19} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="block tint text-center">
          <h2>
            The next generation of
            <br />
            <em>builders starts here.</em>
          </h2>
          <a className="btn" href="#apply">
            Apply to Conditra Hacks <ArrowUpRight size={18} />
          </a>
        </section>
      </main>
      <footer className="wrap">
        <Brand />
        Paris, France
        <a
          href={
            email ? "mailto:" + email : "https://conditraweb.vercel.app/contact"
          }
        >
          {email || "Contact Conditra"}
        </a>
        {linkedin && <a href={linkedin}>LinkedIn</a>}
        <a href="https://conditraweb.vercel.app">Conditra ↗</a>
        <details id="privacy">
          <summary>
            Privacy <Plus size={16} />
          </summary>
          <p>
            This site uses no analytics or application database. Hosting may
            process technical request data.{" "}
            {email
              ? "You choose whether to send your draft. Conditra Hacks reviews emailed answers for membership and follow-up. " +
                retention +
                " To request access or deletion, email " +
                email +
                "."
              : "We are not collecting applications."}
          </p>
        </details>
      </footer>
    </div>
  );
}
