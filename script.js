// JSX is compiled by Babel in the browser (see index.html).
// React 18 root API
const { useState, useEffect } = React;

const Badge = ({ children }) => (
  <span className="inline-block text-xs rounded-full border border-gray-300/60 dark:border-gray-700/60 px-2 py-1 mr-2 mb-2">
    {children}
  </span>
);

const Section = ({ id, title, children }) => (
  <section id={id} className="py-12">
    <h2 className="text-2xl font-semibold mb-4">{title}</h2>
    <div className="space-y-3">{children}</div>
  </section>
);

function Hero() {
  return (
    <section className="py-12">
      <h1 className="text-3xl md:text-4xl font-bold leading-tight">
        Hi, I’m <span className="text-indigo-600 dark:text-indigo-400">Eshkarn Singh</span> — Front‑End / Full‑Stack Developer
      </h1>
      <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl">
        I build fast, modern React/Next.js applications with clean UI, performance optimisations, and solid back‑end integrations.
      </p>
      <div className="mt-5 flex gap-3">
        <a href="#projects" className="px-4 py-2 rounded-lg border border-indigo-300/60 dark:border-indigo-600/60">
          View Projects
        </a>
        <a href="#" className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700" download>
          Download Resume (PDF)
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" title="About">
      <p>
        Full‑Stack Developer with ~3 years of experience building responsive, scalable apps using React, Next.js, MERN and PERN.
        Comfortable with Tailwind CSS, Framer Motion for micro‑interactions, and API integrations. Passionate about clean design,
        accessibility, and performance.
      </p>
      <div className="mt-2">
        {[
          "React", "Next.js", "TypeScript", "Tailwind", "Node.js", "Express",
          "MongoDB", "PostgreSQL", "GraphQL", "Vercel", "AWS", "Azure"
        ].map((s) => <Badge key={s}>{s}</Badge>)}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Front‑End Developer – GB Consulting</h3>
          <span className="text-sm text-gray-500">Sep 2022 – Present</span>
        </div>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Built and maintained React/Next.js UIs; improved performance with lazy loading and code splitting.</li>
          <li>Integrated REST/GraphQL APIs; contributed to Node/Express services with MongoDB/PostgreSQL.</li>
          <li>Implemented reusable design systems with Tailwind; collaborated closely with design and QA.</li>
        </ul>
      </div>

      <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Frontline Technical Support & QA – EAP Expert</h3>
          <span className="text-sm text-gray-500">Jan 2022 – May 2022</span>
        </div>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Troubleshot user issues, improved workflows, and contributed to QA testing before releases.</li>
        </ul>
      </div>
    </Section>
  );
}

function Projects() {
  const projects = [
    {
      title: "Inventory Management System (PERN)",
      desc: "Role‑based access, JWT auth, row‑level security, triggers and indexes. Clean REST API.",
      links: [{ label: "Code (placeholder)", href: "#" }]
    },
    {
      title: "Swipe & Scale Marketing Site",
      desc: "Modern landing with content system, lead capture, and analytics integrations.",
      links: [{ label: "Demo", href: "#" }]
    },
    {
      title: "Bar Menu API (Node + Postgres)",
      desc: "Schema + endpoints to power menus, events, and recipes for The Pouring House.",
      links: [{ label: "Spec", href: "#" }]
    },
  ];

  return (
    <Section id="projects" title="Projects">
      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <article key={p.title} className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-indigo-300/60 transition">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mt-1">{p.desc}</p>
            <div className="mt-2 flex gap-3">
              {p.links.map(l => <a key={l.label} href={l.href} className="underline underline-offset-4">{l.label}</a>)}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p>Based in Brampton / GTA · Email: <a className="underline" href="mailto:eshkarnsingh@gmail.com">eshkarnsingh@gmail.com</a></p>
    </Section>
  );
}

function App() {
  return (
    <div>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />
      <footer className="pt-8 text-sm text-gray-500">© {new Date().getFullYear()} Eshkarn Singh</footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
