import type { IconType } from "react-icons";
import { FaCode, FaJava } from "react-icons/fa6";
import { SiApachemaven, SiCplusplus, SiDocker, SiExpress, SiFlyway, SiGit, SiGithubactions, SiHibernate, SiJavascript, SiJunit5, SiK6, SiMysql, SiPostgresql, SiPostman, SiPrisma, SiRedis, SiSpringboot, SiSpringsecurity } from "react-icons/si";
import { skills } from "./data";
import { Modal, button, card } from "./ui";

const icons: Record<string, [IconType, string]> = {
  Java: [FaJava, "#e76f00"], JavaScript: [SiJavascript, "#d4b000"], "C++": [SiCplusplus, "#00599c"],
  "Spring Boot": [SiSpringboot, "#6db33f"], "Spring Security": [SiSpringsecurity, "#6db33f"], Redis: [SiRedis, "#ff4438"],
  PostgreSQL: [SiPostgresql, "#4169e1"], MySQL: [SiMysql, "#4479a1"], Hibernate: [SiHibernate, "#59666c"],
  "JUnit 5": [SiJunit5, "#25a162"], k6: [SiK6, "#7d64ff"], Git: [SiGit, "#f05032"], Docker: [SiDocker, "#2496ed"],
  "Docker Compose": [SiDocker, "#2496ed"],
  "GitHub Actions": [SiGithubactions, "#2088ff"], Maven: [SiApachemaven, "#c71a36"], Postman: [SiPostman, "#ff6c37"],
  Flyway: [SiFlyway, "#cc0200"],
  "Express.js": [SiExpress, "#444444"], Prisma: [SiPrisma, "#2d3748"],
};
const slug = (s: string) => `#skill-${s.toLowerCase().replace(/[^a-z]+/g, "-")}`;

const matches = (name: string, query: string) => name.toLowerCase().includes(query);

function Boxes({ list, className, query = "" }: { list: string[]; className: string; query?: string }) {
  return (
    <ul className={`grid gap-3 ${className}`}>
      {list.map((name) => {
        const [Icon, color] = icons[name] ?? [FaCode, "#6e5a96"];
        return (
          <li key={name} className={`flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border p-1 text-center ${query && matches(name, query) ? "border-2 border-accent bg-accent/15" : "border-gray-300"}`}>
            <Icon className="shrink-0 text-2xl" style={{ color }} />
            <span className="text-[10px] leading-tight">{name}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default function Skills({ hash, query }: { hash: string; query: string }) {
  const open = Object.entries(skills).find(([group]) => slug(group) === hash);
  const q = query.trim().toLowerCase();
  // keep only groups with a match, and move the matching skills to the front
  const groups = Object.entries(skills)
    .filter(([, list]) => list.some((name) => matches(name, q)))
    .map(([group, list]) => [group, [...list].sort((a, b) => Number(matches(b, q)) - Number(matches(a, q)))] as const);
  return (
    <>
      {groups.length === 0 && <p>No matching skill.</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map(([group, list]) => (
          <article key={group} onClick={() => { location.hash = slug(group); }} className={`${card} cursor-pointer`}>
            <h3 className="p-4 text-lg font-bold">{group}</h3>
            <div className="flex-1 p-4">
              <Boxes query={q} list={list.slice(0, 6)} className="grid-cols-[repeat(3,minmax(0,4.25rem))] justify-center" />
            </div>
            <div className="flex items-center justify-between p-3">
              <span className="text-xs">{list.length > 6 ? `+ ${list.length - 6} more` : ""}</span>
              <a href={slug(group)} className={`${button} border-accent! bg-accent text-white hover:bg-accent/90!`}>Details</a>
            </div>
          </article>
        ))}
      </div>
      {open && (
        <Modal label={open[0]} back="#skills">
          <div className="space-y-4 p-6">
            <h3 className="text-2xl font-bold">{open[0]}</h3>
            <Boxes list={open[1]} className="grid-cols-[repeat(auto-fill,4.25rem)]" />
          </div>
        </Modal>
      )}
    </>
  );
}