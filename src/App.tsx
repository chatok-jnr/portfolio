import { useEffect, useState, type ReactNode } from "react";
import { FaDiscord, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { achievements, career, contacts, education, profile, projects, type Project, type Step } from "./data";
import Skills from "./Skills";
import { Modal, button, card } from "./ui";

const icons = { github: FaGithub, email: FaEnvelope, linkedin: FaLinkedin, discord: FaDiscord };

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 py-12">
      <h2 className="text-3xl font-normal">{title}</h2>
      <div className="mb-8 mt-2 h-1 w-8 bg-accent" />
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
  const style = button;
  return (
    <>
      {p.github && <a className={style} href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
      {p.live && <a className={style} href={p.live} target="_blank" rel="noreferrer">Live API</a>}
      {!p.github && <span className={`${style} opacity-40`}>GitHub</span>}
      {!p.live && <span className={`${style} opacity-40`}>Live API</span>}
    </>
  );
}

export default function App() {
  const [hash, setHash] = useState(location.hash);
  const [noPhoto, setNoPhoto] = useState(false);
  const open = projects.find((p) => hash === `#project-${p.id}`);

  useEffect(() => {
    const onHash = () => setHash(location.hash);
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  return (
    <>
    <nav aria-label="Sections" className="sticky top-0 z-[5] overflow-x-auto border-b border-gray-300 bg-paper">
      <ul className="mx-auto flex h-14 w-max items-center gap-1 px-3">
        {["Home", "Career", "Projects", "Skills", "Achievements", "Education"].map((n) => (
          <li key={n}><a href={`#${n.toLowerCase()}`} className="rounded-full px-3 py-1.5 hover:bg-black/5">{n}</a></li>
        ))}
      </ul>
    </nav>
    <main className="mx-auto max-w-6xl px-5">
      <header id="home" className="flex min-h-[calc(100svh-3.5rem)] scroll-mt-14 flex-col items-center justify-center py-10 text-center">
        {noPhoto ? (
          <div className="mx-auto grid size-56 place-items-center rounded-full bg-accent/15 text-5xl font-normal text-accent">CJ</div>
        ) : (
          <img src={profile.photo} alt={profile.name} onError={() => setNoPhoto(true)} className="mx-auto size-56 rounded-full border-4 border-white object-cover" />
        )}
        <h1 className="mt-6 text-3xl font-normal">{profile.name}</h1>
        <p className="mt-5 max-w-2xl text-xl leading-9 sm:text-2xl sm:leading-10">{profile.summary}</p>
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
      </header>

      <Section id="career" title="Career"><Timeline steps={career} /></Section>

      <Section id="projects" title="Projects">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p) => (
            <article key={p.id} onClick={() => { location.hash = `project-${p.id}`; }} className={`${card} cursor-pointer`}>
              <div className="flex-1 p-4">
                <h3 className="text-lg">{p.name}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-gray-800">{p.description}</p>
              </div>
              <p className="p-4 text-sm">{p.tech?.join(", ")}</p>
              <div className="flex justify-between gap-1 p-3" onClick={(e) => e.stopPropagation()}>
                <Links p={p} />
                <a href={`#project-${p.id}`} className={button}>Details</a>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <Skills hash={hash} />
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
            <h3 className="text-2xl">{open.name}</h3>
            <p>{open.description}</p>
            <p className="whitespace-pre-line text-gray-800">{open.details}</p>
            <p>{open.tech?.join(", ")}</p>
            <div className="flex flex-wrap gap-2"><Links p={open} /></div>
          </div>
        </Modal>
      )}
    </main>
    </>
  );
}
