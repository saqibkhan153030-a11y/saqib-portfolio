import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, Globe2, Smartphone, BrainCircuit, Braces, Layers3, CheckCircle2, Workflow, Code2 } from "lucide-react";
import { getPublishedProjects } from "@/lib/data";

const projectDesign: Record<string, {
  theme: string; number: string; eyebrow: string; focus: string; overviewTitle: string;
  overview: string; sectionTitle: string; sectionIntro: string; steps: string[];
  highlights: string[]; next: string;
}> = {
  "saqib-cafe": {
    theme: "web", number: "01", eyebrow: "WEB EXPERIENCE", focus: "Website design & development",
    overviewTitle: "A web project from my portfolio",
    overview: "Saqib Cafe is one of my website projects. This case-study page is ready for the project story, interface screenshots, and verified implementation details.",
    sectionTitle: "Website experience", sectionIntro: "The page is structured to document the real interface and development work without assuming features that have not been provided.",
    steps: ["Project goal and intended audience", "Page structure and visual direction", "Frontend implementation and responsive behaviour"],
    highlights: ["Website project", "Frontend-focused case study", "Screenshots can be added later"],
    next: "Add the final website description, screenshots, and the live website URL when ready."
  },
  "gamebeat": {
    theme: "game", number: "02", eyebrow: "WEB PROJECT", focus: "GameBeat website",
    overviewTitle: "A separate case study for GameBeat",
    overview: "GameBeat is a website project in my portfolio. Its own page keeps the project identity separate and provides space for the actual design, features, and technical decisions.",
    sectionTitle: "Project breakdown", sectionIntro: "Use this space to explain the experience visitors get and how the website was put together.",
    steps: ["Purpose and audience of the project", "Main pages and interface components", "Development approach and responsive layout"],
    highlights: ["Independent project page", "Website-focused presentation", "Live preview link can be connected later"],
    next: "Add confirmed project features and screenshots before publishing a live demo link."
  },
  "rock-scissor-game": {
    theme: "game", number: "03", eyebrow: "INTERACTIVE PROJECT", focus: "Rock Scissor Game",
    overviewTitle: "A small interactive game project",
    overview: "Rock Scissor Game is presented as its own project rather than being sent directly to an external website. This page can explain the game rules, interaction flow, and implementation once those details are added.",
    sectionTitle: "Game experience", sectionIntro: "A focused layout for documenting the player interaction and the logic behind the game.",
    steps: ["Explain the player input and game rules", "Describe how the result is calculated", "Add screenshots of the actual game interface"],
    highlights: ["Interactive game project", "Dedicated project case study", "Screenshots and repository link can be added later"],
    next: "Add the exact game logic, technologies, and a playable demo link when available."
  },
  "borrowly": {
    theme: "mobile", number: "04", eyebrow: "MOBILE APPLICATION", focus: "Borrow · Use · Return",
    overviewTitle: "Borrow useful things instead of buying them",
    overview: "Borrowly is a mobile app concept for borrowing and lending useful items locally. The flow is designed around discovering an item, requesting to borrow it, providing a deposit, completing a QR handover, and returning the item.",
    sectionTitle: "Borrowing journey", sectionIntro: "The case study follows the core flow of the Borrowly concept.",
    steps: ["Browse useful items such as cameras, drills, projectors, calculators, books, and sports equipment", "Request an item and provide the required deposit", "Complete the QR-based handover, return the item, and leave a rating"],
    highlights: ["Flutter", "Dart", "Item discovery and borrowing flow", "Return and rating flow"],
    next: "Add screenshots of the Flutter screens and connect the repository or APK when ready."
  },
  "wa-assist": {
    theme: "ai", number: "05", eyebrow: "AI / SAAS CONCEPT", focus: "WhatsApp AI Business Assistant",
    overviewTitle: "Helping businesses manage customer conversations",
    overview: "WA Assist is a WhatsApp AI Business Assistant SaaS project concept. The project explores a business workflow that combines WhatsApp messaging with AI assistance. The current project notes identify Twilio and MongoDB as part of the technology direction.",
    sectionTitle: "Product workflow", sectionIntro: "This page is organized around the product idea and its technical building blocks, without claiming integrations are live.",
    steps: ["Customer conversations arrive through a WhatsApp business workflow", "The application manages conversation and business context", "AI assistance can help prepare useful responses for the business"],
    highlights: ["Next.js", "TypeScript", "MongoDB", "Twilio"],
    next: "Add implemented features, screenshots, and verified integration details as the project progresses."
  },
  "customer-churn-prediction": {
    theme: "ml", number: "06", eyebrow: "MACHINE LEARNING", focus: "Customer Churn Prediction",
    overviewTitle: "Using customer data to study churn risk",
    overview: "This machine-learning project focuses on predicting customer churn. The case-study layout is organized to document the dataset, preprocessing, model selection, and evaluation using the actual results from the project.",
    sectionTitle: "Machine-learning workflow", sectionIntro: "The following stages provide a clear structure for the technical explanation. Specific models and metrics should be added from the completed notebook.",
    steps: ["Describe the dataset and target variable", "Explain data cleaning, preprocessing, and feature preparation", "Document the model used and report its actual evaluation metrics"],
    highlights: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    next: "Add the actual dataset details, model name, evaluation scores, and notebook link."
  },
  "java-dsa-collection": {
    theme: "code", number: "07", eyebrow: "JAVA / COMPUTER SCIENCE", focus: "Data Structures & Algorithms",
    overviewTitle: "A collection of Java practice and implementations",
    overview: "Java DSA Collection is a growing collection of data-structure and algorithm implementations. This page is designed to present the topics, code examples, and complexity analysis included in the repository.",
    sectionTitle: "How to explore the collection", sectionIntro: "A useful DSA case study explains not only the code, but also the idea and its time and space complexity.",
    steps: ["List the data structures and algorithms actually implemented", "Explain the approach with a small example or dry run", "Include time and space complexity for each implementation"],
    highlights: ["Java", "Data Structures", "Algorithms", "Complexity analysis"],
    next: "Connect the GitHub repository and add the exact topics covered in your code."
  }
};

function categoryVisual(category: string) {
  if (category.toLowerCase().includes("mobile")) return Smartphone;
  if (category.toLowerCase().includes("machine")) return BrainCircuit;
  if (category.toLowerCase().includes("java")) return Braces;
  if (category.toLowerCase().includes("web")) return Globe2;
  return Layers3;
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getPublishedProjects();
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const design = projectDesign[slug] || {
    theme: "web", number: "00", eyebrow: project.category.toUpperCase(), focus: project.category,
    overviewTitle: "Project overview", overview: project.description,
    sectionTitle: "Project details", sectionIntro: "Add the verified implementation details for this project.",
    steps: ["Project goal", "Implementation approach", "Outcome and learnings"],
    highlights: project.technologies, next: "Add screenshots, implementation notes, and the relevant project links."
  };
  const Icon = categoryVisual(project.category);
  const highlights = project.technologies.length ? project.technologies : design.highlights;

  return <main className={`case-study case-${design.theme}`}>
    <div className="container">
      <header className="case-topbar">
        <Link href="/#projects" className="text-link"><ArrowLeft size={15}/> Back to all projects</Link>
        <span>CASE STUDY <i/> {design.number}</span>
      </header>

      <section className="case-hero">
        <div className="case-hero-copy">
          <div className="case-eyebrow"><span className="case-eyebrow-icon"><Icon size={16}/></span>{design.eyebrow}</div>
          <h1>{project.title}</h1>
          <p className="case-focus">{design.focus}</p>
          <p className="case-lead">{project.shortDescription}</p>
          <div className="case-actions">
            {project.githubUrl ? <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={16}/> Source code <ArrowUpRight size={14}/></a> : <span className="case-link-placeholder"><Github size={15}/> GitHub link coming later</span>}
            {project.liveUrl ? <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14}/></a> : <span className="case-link-placeholder"><Globe2 size={15}/> Live demo coming later</span>}
          </div>
        </div>
        <div className="case-art" aria-label={`${project.title} project visual`}>
          <div className="case-art-orbit case-art-orbit-one"/><div className="case-art-orbit case-art-orbit-two"/>
          <div className="case-art-panel">
            <div className="case-art-top"><span/><span/><span/><b>{design.eyebrow}</b></div>
            <div className="case-art-icon"><Icon size={42}/></div>
            <div className="case-art-title">{project.title}</div>
            <div className="case-art-lines"><i/><i/><i/></div>
            <div className="case-art-foot"><span>PROJECT / {design.number}</span><span>BUILD · LEARN · IMPROVE</span></div>
          </div>
          <span className="case-art-stamp">{design.number} / 07</span>
        </div>
      </section>

      <section className="case-summary">
        <div><span>PROJECT TYPE</span><b>{project.category}</b></div>
        <div><span>TECH STACK</span><b>{highlights.length ? highlights.slice(0, 3).join(" · ") : "Add technologies"}</b></div>
        <div><span>PORTFOLIO STATUS</span><b>Project overview</b></div>
      </section>

      <section className="case-content-grid">
        <article className="case-main-content">
          <div className="case-section-label"><span>01</span> THE OVERVIEW</div>
          <h2>{design.overviewTitle}</h2>
          <p>{project.description && !project.description.startsWith("Add the") && !project.description.includes("Replace this draft") && !project.description.includes("link to the live") && !project.description.includes("A website project I worked on") && !project.description.includes("A rock-scissor game project") ? project.description : design.overview}</p>
          <div className="case-divider"/>
          <div className="case-section-label"><span>02</span> THE PROCESS</div>
          <h2>{design.sectionTitle}</h2>
          <p>{design.sectionIntro}</p>
          <div className="case-steps">{design.steps.map((step, index) => <div className="case-step" key={step}><span>0{index + 1}</span><p>{step}</p></div>)}</div>
          {project.features?.length ? <><div className="case-divider"/><div className="case-section-label"><span>03</span> KEY FEATURES</div><h2>What it includes</h2><div className="case-feature-list">{project.features.map((feature) => <div key={feature}><CheckCircle2 size={17}/>{feature}</div>)}</div></> : null}
          <div className="case-next"><Workflow size={20}/><div><b>Next details to add</b><p>{design.next}</p></div></div>
        </article>
        <aside className="case-sidebar">
          <div className="case-sidebar-card"><span className="case-section-label"><span>↗</span> TECHNOLOGIES</span><h3>Built with</h3><div className="case-tech-list">{highlights.length ? highlights.map((technology) => <span key={technology}>{technology}</span>) : <p>Technologies will be added when confirmed.</p>}</div></div>
          <div className="case-sidebar-card"><span className="case-section-label"><span>✦</span> HIGHLIGHTS</span><h3>Project notes</h3><ul>{design.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div>
          <div className="case-sidebar-note"><Code2 size={18}/><p>This project page is ready for real screenshots, repository links, and further details.</p></div>
        </aside>
      </section>
      <footer className="case-footer"><Link href="/#projects" className="text-link"><ArrowLeft size={15}/> Explore other projects</Link><span>MUHAMMAD SAQIB KHAN · PORTFOLIO</span></footer>
    </div>
  </main>;
}
