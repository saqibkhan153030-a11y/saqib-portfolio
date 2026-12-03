import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Code2,
  Smartphone,
  BrainCircuit,
  Database,
  Wrench,
  GraduationCap,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Reveal } from "@/components/reveal";
import { ProjectGrid } from "@/components/project-grid";
import { ContactForm } from "@/components/contact-form";
import {
  getPublishedProjects,
  getPublicProfile,
  getPublicSkills,
  getPublishedCertificates,
  getPublishedEducation,
  getPublishedExperience,
} from "@/lib/data";
export const dynamic = "force-dynamic";
const skillGroups = [
  {
    title: "Programming languages",
    icon: Code2,
    items: ["Java", "Python", "JavaScript", "TypeScript", "Dart"],
  },
  {
    title: "Frontend development",
    icon: Code2,
    items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  { title: "Mobile development", icon: Smartphone, items: ["Flutter", "Dart"] },
  {
    title: "Backend development",
    icon: Database,
    items: ["Node.js", "REST APIs", "MongoDB", "Firebase"],
  },
  {
    title: "AI & machine learning",
    icon: BrainCircuit,
    items: ["NumPy", "Pandas", "Scikit-learn", "Python"],
  },
  {
    title: "Tools & workflow",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

export default async function Home() {
const [projects, profile, skills, certificates, education, experience] = await Promise.all([
  getPublishedProjects(),
  getPublicProfile(),
  getPublicSkills(),
  getPublishedCertificates(),
  getPublishedEducation(),
  getPublishedExperience(),
]);
  const groupedSkills = skills.reduce<Record<string, string[]>>((acc, item) => {
    (acc[item.category] ??= []).push(item.name);
    return acc;
  }, {});
  return (
    <>
      <Navbar />
      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-grid">
              <div>
                <div className="availability">
                  <i /> OPEN TO LEARNING & COLLABORATION
                </div>
                <h1>
                  Building ideas
                  <br />
                  <span className="gradient-text">into digital</span>
                  <span>experiences.</span>
                </h1>
                <p className="hero-copy">
                  Hey, I’m <strong>{profile.name}</strong> — {profile.intro}
                </p>
                <div className="hero-actions">
                  <a href="#projects" className="button button-primary">
                    Explore my work <ArrowUpRight size={16} />
                  </a>
                  <a href="#contact" className="button button-secondary">
                    Get in touch <Mail size={15} />
                  </a>
                </div>
                <div className="hero-socials">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <Github size={15} /> GitHub
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin size={15} /> LinkedIn
                  </a>
                </div>
              </div>
              <div
                className="hero-visual"
                aria-label="Abstract developer profile illustration"
              >
                <div className="orbit" />
                <div className="orbit orbit-two" />
                <div className="hero-core">
                  <Image
                    src="/saqib.jpg"
                    alt="Muhammad Saqib Khan"
                    width={552}
                    height={632}
                    className="hero-photo"
                  />
                  <div className="core-caption">
                    <b>SAQIB KHAN</b>
                    <span>SOFTWARE DEVELOPER</span>
                  </div>
                </div>
                <div className="float-chip chip-a">
                  ✦ &nbsp;Curious by nature
                </div>
                <div className="float-chip chip-b">
                  &lt;/&gt; &nbsp;Build · Learn · Repeat
                </div>
                <div className="float-chip chip-c">✧ &nbsp;AI enthusiast</div>
              </div>
            </div>
            <div className="hero-bottom">
              <span>COMPUTER SCIENCE · SOFTWARE DEVELOPMENT</span>
              <a href="#about" className="scroll-cue">
                SCROLL TO EXPLORE <ArrowDown size={13} />
              </a>
            </div>
          </div>
        </section>
        <section id="about" className="section">
          <div className="container about-grid">
            <Reveal>
              <div className="section-kicker">01 / ABOUT ME</div>
              <h2 className="section-heading">
                Curiosity first.
                <br />
                <span className="gradient-text">Code with purpose.</span>
              </h2>
              <div className="about-copy">
                <p>{profile.about}</p>
                <p>
                  I enjoy exploring different areas of development — from
                  building interfaces and mobile experiences to working with
                  backend systems, algorithms, and machine learning concepts.
                </p>
                <p>
                  I’m focused on strengthening my fundamentals, learning through
                  practical projects, and growing into an engineer who can turn
                  complex problems into clear, reliable solutions.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="about-aside">
                <div className="aside-title">A little about my approach</div>
                <h3>
                  Learn deeply.
                  <br />
                  Build consistently.
                  <br />
                  <span className="gradient-text">Improve every day.</span>
                </h3>
                <p>
                  I value clear thinking, maintainable code, thoughtful design,
                  and the discipline to keep learning.
                </p>
                <div className="stat-row">
                  <div className="stat">
                    <b>01</b>
                    <span>Curiosity-led mindset</span>
                  </div>
                  <div className="stat">
                    <b>∞</b>
                    <span>Always learning</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        <section id="skills" className="section">
          <div className="container">
            <Reveal>
              <div className="section-kicker">02 / TOOLKIT</div>
              <h2 className="section-heading">
                Technologies I’m{" "}
                <span className="gradient-text">exploring.</span>
              </h2>
              <p className="section-sub">
                A growing toolkit across software development. These are
                editable starter skill tags — keep only the technologies you can
                confidently discuss.
              </p>
            </Reveal>
            <div className="skills-grid">
              {Object.entries(groupedSkills).map(([title, items], i) => {
                const Icon = title.toLowerCase().includes("mobile")
                  ? Smartphone
                  : title.toLowerCase().includes("ai")
                    ? BrainCircuit
                    : title.toLowerCase().includes("backend")
                      ? Database
                      : title.toLowerCase().includes("tool")
                        ? Wrench
                        : Code2;
                return (
                  <Reveal key={title} delay={i * 0.04}>
                    <article className="skill-card">
                      <div className="skill-icon">
                        <Icon size={18} />
                      </div>
                      <h3>{title}</h3>
                      <div className="skill-list">
                        {items.map((s) => (
                          <span key={s}>{s}</span>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
        <section id="projects" className="section">
          <div className="container">
            <Reveal>
              <div className="section-kicker">03 / SELECTED WORK</div>
              <h2 className="section-heading">
                A few things I’ve{" "}
                <span className="gradient-text">been building.</span>
              </h2>
              <p className="section-sub">
                A selection of project spaces across mobile, web, machine
                learning, and computer science. Open each case study to add your
                real implementation details.
              </p>
            </Reveal>
            <ProjectGrid projects={projects} />
          </div>
        </section>
        <section id="certificates" className="section">
          <div className="container">
            <Reveal>
              <div className="section-kicker">04 / CERTIFICATES</div>
              <h2 className="section-heading">
                Milestones worth <span className="gradient-text">sharing.</span>
              </h2>
              <p className="section-sub">
                Verified learning and professional experience documents.
              </p>
            </Reveal>
            <div className="certificate-grid">
              {certificates.map((certificate, i) => (
                <Reveal
                  key={certificate.id || certificate.fileUrl}
                  delay={i * 0.08}
                >
                  <article className="certificate-card">
                    <div className="certificate-icon">
                      <GraduationCap size={23} />
                    </div>
                    <div className="certificate-copy">
                      <span className="certificate-kicker">
                        EXPERIENCE / CREDENTIAL
                      </span>
                      <h3>{certificate.name}</h3>
                      <p>{certificate.issuer}</p>
                      {certificate.date && (
                        <span className="certificate-date">
                          {certificate.date}
                        </span>
                      )}
                    </div>
                    <a
                      className="button button-secondary certificate-open"
                      href={certificate.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View PDF <ArrowUpRight size={15} />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section id="journey" className="section">
          <div className="container">
            <Reveal>
              <div className="section-kicker">05 / THE JOURNEY</div>
              <h2 className="section-heading">
                Learning is part of{" "}
                <span className="gradient-text">the work.</span>
              </h2>
              <p className="section-sub">
                My current foundation and direction — with room to add verified
                milestones as they happen.
              </p>
            </Reveal>
            <div className="journey-grid">
             {education.map((item) => (
  <Reveal key={item.id}>
    <article className="journey-card">
      <div className="journey-label">EDUCATION · CURRENT</div>
      <h3>{item.degree}</h3>
      <p>{item.institution}</p>

      <p className="journey-meta">
        {item.timeline} · CGPA {profile.cgpa.toFixed(2)}
      </p>

      {item.details && (
        <p className="journey-note">{item.details}</p>
      )}
    </article>
  </Reveal>
))}

{experience.map((item) => (
  <Reveal key={item.id}>
    <article className="journey-card">
      <div className="journey-label">EXPERIENCE / MILESTONE</div>

     <h3>{item.title}</h3>

      <p>{item.organization}</p>

      <p className="journey-meta">{item.timeline}</p>

      {item.description && (
        <p className="journey-note">{item.description}</p>
      )}
    </article>
  </Reveal>
))}
              <Reveal delay={0.1}>
                <article className="journey-card">
                  <div className="journey-label">FOCUS AREAS</div>
                  <h3>Building a strong engineering foundation</h3>
                  <p>
                    Web and mobile development, backend fundamentals, data
                    structures, algorithms, and applied AI/ML.
                  </p>
                  <p className="journey-note">
                    Add internships, workshops, certificates, and team
                    milestones when verified.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
        <section id="contact" className="section">
          <div className="container">
            <div className="contact-panel">
              <Reveal>
                <div className="section-kicker">06 / CONTACT</div>
                <div className="contact-info">
                  <h2>
                    Have an idea?
                    <br />
                    <span className="gradient-text">Let’s make it real.</span>
                  </h2>
                  <p>
                    I’m always happy to connect about projects, collaboration,
                    learning opportunities, or thoughtful conversations about
                    technology.
                  </p>
                  <div className="contact-details">
                    <a href={`mailto:${profile.email}`}>
                      <Mail size={16} /> {profile.email}
                    </a>
                    <a href={profile.github} target="_blank" rel="noreferrer">
                      <Github size={16} /> GitHub profile{" "}
                      <ArrowUpRight size={13} />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">
                      <Linkedin size={16} /> LinkedIn profile{" "}
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} Muhammad Saqib Khan. Built with
            curiosity.
          </span>
          <Link href="/admin/login">Admin access</Link>
        </div>
      </footer>
    </>
  );
}
