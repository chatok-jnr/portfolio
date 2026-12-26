import { useEffect, useState, type ReactNode } from "react";
import Navbar from "./Navbar";
import {
  FaDiscord,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa6";

import {
  achievements,
  career,
  contacts,
  education,
  profile,
  projects,
  type Project,
  type Step,
} from "./data";

import Skills from "./Skills";
import Search from "./Search";
import { Modal, button, card } from "./ui";

const icons = {
  github: FaGithub,
  email: FaEnvelope,
  linkedin: FaLinkedin,
  discord: FaDiscord,
};

const tagColors: Record<string, string> = {
  "Java 25": "bg-gray-100 text-black",
  "Java 21": "bg-gray-100 text-black",
  "Spring Boot": "bg-gray-200 text-black",
  "Spring Boot 4": "bg-gray-200 text-black",
  "Spring Security": "bg-gray-100 text-black",
  PostgreSQL: "bg-gray-200 text-black",
  Redis: "bg-gray-100 text-black",
  Docker: "bg-gray-200 text-black",
  "Docker Compose": "bg-gray-200 text-black",
  TypeScript: "bg-gray-100 text-black",
  MongoDB: "bg-gray-100 text-black",
  Express: "bg-gray-200 text-black",
  "Node.js": "bg-gray-100 text-black",
  React: "bg-gray-200 text-black",
  JavaScript: "bg-gray-100 text-black",
  HTML: "bg-gray-200 text-black",
  CSS: "bg-gray-100 text-black",
  Backtracking: "bg-gray-200 text-black",
};

function Tags({ list = [] }: { list?: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {list.map((t) => (
        <li
          key={t}
          className={`rounded-full border border-gray-200 px-3 py-1 text-xs font-medium ${
            tagColors[t] ?? "bg-gray-100 text-black"
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function Section({
  id,
  title,
  action,
  children,
}: {
  id: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 py-12">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-normal tracking-tight">{title}</h2>
          <div className="mt-2 h-1 w-8 bg-black" />
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}

function Timeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="ml-6 border-l-2 border-gray-300">
      {steps.map((s) => (
        <li
          key={s.title}
          className="relative min-h-12 pb-10 pl-12 last:pb-0"
        >
          <span className="absolute -left-[25px] top-0 size-12 overflow-hidden rounded-full border-2 border-black bg-white">
            {s.image && (
              <img
                src={s.image}
                alt=""
                onError={(e) => {
                  e.currentTarget.hidden = true;
                }}
                className="size-full object-cover"
              />
            )}
          </span>

          <p className="text-sm text-gray-500">{s.period}</p>
          <p className="text-lg font-medium">{s.title}</p>
        </li>
      ))}
    </ol>
  );
}

function Links({ p }: { p: Project }) {
  return (
    <>
      {p.github && (
        <a
          className={button}
          href={p.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      )}

      {p.live && (
        <a
          className={button}
          href={p.live}
          target="_blank"
          rel="noreferrer"
        >
          {["sudoku", "legalaid", "applydb"].includes(p.id)
            ? "Live Demo"
            : "Live API"}
        </a>
      )}

      {!p.github && (
        <span className={`${button} opacity-40`}>GitHub</span>
      )}

      {!p.live && (
        <span className={`${button} opacity-40`}>Live API</span>
      )}
    </>
  );
}

export default function App() {
  const [hash, setHash] = useState(location.hash);
  const [noPhoto, setNoPhoto] = useState(false);

  const open = projects.find(
    (p) => hash === `#project-${p.id}`
  );

  const [projectQuery, setProjectQuery] = useState("");
  const [skillQuery, setSkillQuery] = useState("");

  const q = projectQuery.trim().toLowerCase();

  const shown = projects.filter((p) =>
    [p.name, ...(p.tech ?? [])].some((text) =>
      text.toLowerCase().includes(q)
    )
  );

  useEffect(() => {
    const onHash = () => setHash(location.hash);

    addEventListener("hashchange", onHash);

    return () => removeEventListener("hashchange", onHash);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-5">

        {/* HERO SECTION */}
        <header
          id="home"
          className="flex min-h-[calc(100svh-3.5rem)] scroll-mt-14 flex-col items-center justify-center py-10 text-center"
        >
          {noPhoto ? (
            <div className="mx-auto grid size-56 place-items-center rounded-full border-2 border-black bg-gray-100 text-5xl font-medium">
              CJ
            </div>
          ) : (
            <img
              src={profile.photo}
              alt={profile.name}
              onError={() => setNoPhoto(true)}
              className="mx-auto size-56 rounded-full border-2 border-black object-cover"
            />
          )}

          <h1 className="mt-6 text-3xl font-medium tracking-tight">
            {profile.name}
          </h1>

          <h3 className="mt-3 text-xl text-gray-600">
            Java Backend Engineer | ICPC Regionalist '24, '25
          </h3>

          <p className="mt-6 max-w-2xl text-left text-xl leading-9 text-gray-700 sm:text-2xl sm:leading-10">
            {profile.summary1}
          </p>
          <p className="max-w-2xl text-left text-xl leading-9 text-gray-700 sm:text-2xl sm:leading-10">
            {profile.summary2}
          </p>

          <nav
            aria-label="Contact"
            className="mt-8 flex justify-center gap-4"
          >
            {(Object.keys(contacts) as (keyof typeof contacts)[]).map(
              (k) => {
                const Icon = icons[k];

                return (
                  <a
                    key={k}
                    href={contacts[k]}
                    aria-label={k}
                    title={k}
                    target={k === "email" ? undefined : "_blank"}
                    rel="noreferrer"
                    className="grid size-14 place-items-center rounded-xl border border-gray-300 text-2xl transition-all duration-300 hover:border-black hover:bg-black hover:text-white hover:shadow-lg"
                  >
                    <Icon />
                  </a>
                );
              }
            )}
          </nav>

          <a
            href="resume.pdf"
            download="Md_Sakib_Hosen_Resume.pdf"
            className="mt-6 rounded-full bg-black px-7 py-3 text-base text-white transition-all duration-300 hover:bg-gray-700"
          >
            Download resume
          </a>
        </header>

        {/* CAREER SECTION */}
        <Section id="career" title="Career">
          <Timeline steps={career} />
        </Section>

        {/* PROJECTS SECTION */}
        <Section
          id="projects"
          title="Projects"
          action={
            <Search
              value={projectQuery}
              onChange={setProjectQuery}
              placeholder="Search by name or tag"
            />
          }
        >
          {shown.length === 0 && (
            <p className="text-gray-500">No matching project.</p>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((p) => (
              <article
                key={p.id}
                onClick={() => {
                  location.hash = `project-${p.id}`;
                }}
                className={`${card} cursor-pointer`}
              >
                <div className="min-h-52 flex-1 p-4">
                  <h3 className="text-lg font-bold tracking-tight">
                    {p.name}
                  </h3>

                  <p className="mt-5 line-clamp-5 text-md leading-relaxed text-gray-600">
                    {p.description}
                  </p>
                </div>

                <div className="p-4">
                  <Tags list={p.tech} />
                </div>

                <div
                  className="flex justify-between gap-1 border-t border-gray-100 p-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Links p={p} />

                  <a
                    href={`#project-${p.id}`}
                    className={`${button} border-black! bg-black text-white hover:bg-gray-700!`}
                  >
                    Details
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* SKILLS SECTION */}
        <Section
          id="skills"
          title="Skills"
          action={
            <Search
              value={skillQuery}
              onChange={setSkillQuery}
              placeholder="Search a skill"
            />
          }
        >
          <Skills hash={hash} query={skillQuery} />
        </Section>

        {/* ACHIEVEMENTS SECTION */}
        <Section id="achievements" title="Achievements">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((a) => (
              <article
                key={a.title}
                className={`${card} overflow-hidden border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >
                {a.image && (
                  <img
                    src={a.image}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.hidden = true;
                    }}
                    className="h-36 w-full object-cover"
                  />
                )}

                <h3 className="p-4 text-lg font-medium">
                  {a.title}
                </h3>

                <p className="flex-1 p-4 text-sm leading-relaxed text-gray-600">
                  {a.description}
                </p>
              </article>
            ))}
          </div>
        </Section>

        {/* EDUCATION SECTION */}
        <Section id="education" title="Education">
          <Timeline steps={education} />
        </Section>

        {/* FOOTER */}
        <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} {profile.name}
        </footer>

        {/* PROJECT MODAL */}
        {open && (
          <Modal label={open.name} back="#projects">
            {open.image && (
              <img
                src={open.image}
                alt=""
                onError={(e) => {
                  e.currentTarget.hidden = true;
                }}
                className="mb-4 h-auto w-full shrink-0 sm:mb-8"
              />
            )}

            <div className="space-y-5 p-5 sm:p-8">
              <h3 className="text-2xl font-bold sm:text-4xl">
                {open.name}
              </h3>

              <p className="text-base leading-relaxed text-gray-600 sm:text-xl">
                {open.description}
              </p>

              <p className="whitespace-pre-line text-base leading-8 text-gray-700 sm:text-lg sm:leading-9">
                {open.details}
              </p>

              <Tags list={open.tech} />

              <div className="flex flex-wrap gap-2">
                <Links p={open} />
              </div>
            </div>
          </Modal>
        )}
      </main>
    </div>
  );
}