import { useEffect, useState, type ReactNode } from "react";
import Navbar from "./Navbar";
import { FaDiscord, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { achievements, career, contacts, education, profile, projects, type Project, type Step } from "./data";
import Skills from "./Skills";
import Search from "./Search";
import { Modal, button, card } from "./ui";

const icons = { github: FaGithub, email: FaEnvelope, linkedin: FaLinkedin, discord: FaDiscord };

const tagColors: Record<string, string> = {
  "Java 25": "bg-orange-100 text-orange-800",
  "Java 21": "bg-orange-100 text-orange-800",
  "Spring Boot": "bg-green-100 text-green-800",
  "Spring Boot 4": "bg-green-100 text-green-800",
  "Spring Security": "bg-emerald-100 text-emerald-800",
  PostgreSQL: "bg-blue-100 text-blue-800",
  Redis: "bg-red-100 text-red-800",
  Docker: "bg-sky-100 text-sky-800",
  MongoDB: "bg-lime-100 text-lime-800",
  Express: "bg-gray-200 text-gray-800",
  "Node.js": "bg-teal-100 text-teal-800",
  React: "bg-cyan-100 text-cyan-800",
  JavaScript: "bg-yellow-100 text-yellow-800",
  HTML: "bg-orange-100 text-orange-800",
  CSS: "bg-indigo-100 text-indigo-800",
  Backtracking: "bg-purple-100 text-purple-800",
};

function Tags({ list = [] }: { list?: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {list.map((t) => (
        <li key={t} className={`rounded-full px-3 py-1 text-xs ${tagColors[t] ?? "bg-accent/10 text-accent"}`}>
          {t}
        </li>
      ))}
    </ul>
  );
}

function Section({ id, title, action, children }: { id: string; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 py-12">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-normal">{title}</h2>
          <div className="mt-2 h-1 w-8 bg-accent" />
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function Timeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="ml-6 border-l-2 border-accent/40">
      {steps.map((s) => (
        <li key={s.title} className="relative min-h-12 pb-10 pl-12 last:pb-0">
          <span className="absolute -left-[25px] top-0 size-12 overflow-hidden rounded-full border-2 border-accent bg-paper">
            {s.image && <img src={s.image} alt="" onError={(e) => { e.currentTarget.hidden = true; }} className="size-full object-cover" />}
          </span>
          <p className="text-sm text-gray-800">{s.period}</p>
          <p className="text-lg font-normal">{s.title}</p>
        </li>
      ))}
    </ol>
  );
}

function Links({ p }: { p: Project }) {
  return (
    <>
      {p.github && <a className={button} href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
      {p.live && <a className={button} href={p.live} target="_blank" rel="noreferrer">{["sudoku", "legalaid"].includes(p.id) ? "Live Demo" : "Live API"}</a>}
      {!p.github && <span className={`${button} opacity-40`}>GitHub</span>}
      {!p.live && <span className={`${button} opacity-40`}>Live API</span>}
    </>
  );
}

export default function App() {
  const [hash, setHash] = useState(location.hash);
  const [noPhoto, setNoPhoto] = useState(false);
  const open = projects.find((p) => hash === `#project-${p.id}`);

  const [projectQuery, setProjectQuery] = useState("");
  const [skillQuery, setSkillQuery] = useState("");
  const q = projectQuery.trim().toLowerCase();
  const shown = projects.filter((p) => [p.name, ...(p.tech ?? [])].some((text) => text.toLowerCase().includes(q)));

  useEffect(() => {
    const onHash = () => setHash(location.hash);
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-5">
        <header id="home" className="flex min-h-[calc(100svh-3.5rem)] scroll-mt-14 flex-col items-center justify-center py-10 text-center">
          {noPhoto ? (
            <div className="mx-auto grid size-56 place-items-center rounded-full bg-accent/15 text-5xl font-normal text-accent">CJ</div>
          ) : (
            <img src={profile.photo} alt={profile.name} onError={() => setNoPhoto(true)} className="mx-auto size-56 rounded-full border-4 border-white object-cover" />
          )}
          <h1 className="mt-6 text-3xl">{profile.name}</h1>
          <h3 className = "mt-3 text-xl">Java Backend Engineer | ICPC Regionalist '24, '25</h3>
          <p className="mt-6 max-w-2xl text-left text-xl leading-9 sm:text-2xl sm:leading-10">{profile.summary}</p>
          <nav aria-label="Contact" className="mt-8 flex justify-center gap-4">
            {(Object.keys(contacts) as (keyof typeof contacts)[]).map((k) => {
              const Icon = icons[k];
              return (
                <a key={k} href={contacts[k]} aria-label={k} title={k} target={k === "email" ? undefined : "_blank"} rel="noreferrer" className="grid size-16 place-items-center rounded-2xl border border-gray-300 text-3xl transition-shadow hover:shadow-lg">
                  <Icon />
                </a>
              );
            })}
          </nav>
          <a href="resume.pdf" download="Md_Sakib_Hosen_Resume.pdf" className="mt-6 rounded-full bg-ink px-6 py-3 text-lg text-white hover:opacity-90">
            Download resume
          </a>
        </header>

        <Section id="career" title="Career"><Timeline steps={career} /></Section>

        <Section id="projects" title="Projects" action={<Search value={projectQuery} onChange={setProjectQuery} placeholder="Search by name or tag" />}>
          {shown.length === 0 && <p>No matching project.</p>}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((p) => (
              <article key={p.id} onClick={() => { location.hash = `project-${p.id}`; }} className={`${card} cursor-pointer`}>
                <div className="min-h-52 flex-1 p-4">
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <p className="mt-5 line-clamp-5 text-md text-gray-800">{p.description}</p>
                </div>
                <div className="p-4"><Tags list={p.tech} /></div>
                <div className="flex justify-between gap-1 p-3" onClick={(e) => e.stopPropagation()}>
                  <Links p={p} />
                  <a href={`#project-${p.id}`} className={`${button} border-accent! bg-accent text-white hover:bg-accent/90!`}>Details</a>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills" action={<Search value={skillQuery} onChange={setSkillQuery} placeholder="Search a skill" />}>
          <Skills hash={hash} query={skillQuery} />
        </Section>

        <Section id="achievements" title="Achievements">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((a) => (
              <article key={a.title} className={card}>
                {a.image && <img src={a.image} alt="" onError={(e) => { e.currentTarget.hidden = true; }} className="h-36 w-full rounded-t-2xl object-cover" />}
                <h3 className="p-4 text-lg">{a.title}</h3>
                <p className="flex-1 p-4 text-sm text-gray-800">{a.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education"><Timeline steps={education} /></Section>

        <footer className="border-t border-gray-300 py-8 text-center text-sm text-gray-800">© {new Date().getFullYear()} {profile.name}</footer>

        {open && (
          <Modal label={open.name} back="#projects">
            {open.image && <img src={open.image} alt="" onError={(e) => { e.currentTarget.hidden = true; }} className="h-60 w-full object-cover" />}
            <div className="space-y-4 p-6">
              <h3 className="text-2xl font-bold">{open.name}</h3>
              <p>{open.description}</p>
              <p className="whitespace-pre-line text-gray-800">{open.details}</p>
              <Tags list={open.tech} />
              <div className="flex flex-wrap gap-2"><Links p={open} /></div>
            </div>
          </Modal>
        )}
      </main>
    </>
  );
}