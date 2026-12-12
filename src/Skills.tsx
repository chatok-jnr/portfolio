import type { IconType } from "react-icons";
import { FaCode, FaJava } from "react-icons/fa6";
import { SiApachemaven, SiCplusplus, SiDocker, SiFlyway, SiGit, SiGithubactions, SiHibernate, SiJavascript, SiJunit5, SiK6, SiMysql, SiPostgresql, SiPostman, SiRedis, SiSpringboot, SiSpringsecurity } from "react-icons/si";
import { skills } from "./data";
import { Modal, button, card } from "./ui";

const icons: Record<string, [IconType, string]> = {
  Java: [FaJava, "#e76f00"], JavaScript: [SiJavascript, "#d4b000"], "Spring Boot": [SiSpringboot, "#6db33f"],
  PostgreSQL: [SiPostgresql, "#4169e1"], MySQL: [SiMysql, "#4479a1"], Hibernate: [SiHibernate, "#59666c"],
  "C++": [SiCplusplus, "#00599c"], "Spring Security": [SiSpringsecurity, "#6db33f"], Redis: [SiRedis, "#ff4438"],
  "JUnit 5": [SiJunit5, "#25a162"], k6: [SiK6, "#7d64ff"], Git: [SiGit, "#f05032"], Docker: [SiDocker, "#2496ed"],
  "GitHub Actions": [SiGithubactions, "#2088ff"], Maven: [SiApachemaven, "#c71a36"], Postman: [SiPostman, "#ff6c37"], Flyway: [SiFlyway, "#cc0200"],
};
const slug = (s: string) => `#skill-${s.toLowerCase().replace(/[^a-z]+/g, "-")}`;

function Boxes({ list }: { list: string[] }) {
  return (
    <ul className="grid grid-cols-3 gap-3">
      {list.map((name) => {
        const [Icon, color] = icons[name] ?? [FaCode, "#6e5a96"];
        return (
          <li key={name} className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-gray-300 p-1 text-center">
            <Icon className="text-3xl" style={{ color }} />
            <span className="text-xs leading-tight">{name}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default function Skills({ hash }: { hash: string }) {
  const open = Object.entries(skills).find(([group]) => slug(group) === hash);
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(skills).map(([group, list]) => (
          <article key={group} className={card}>
            <h3 className="p-4 text-lg">{group}</h3>
            <div className="flex-1 p-4"><Boxes list={list.slice(0, 6)} /></div>
            <div className="flex items-center justify-between px-2 py-2 text-xs">
              <span>{list.length > 6 ? `+ ${list.length - 6} more` : ""}</span>
              <a href={slug(group)} className={`${button} px-4! py-1! text-sm!`}>Details</a>
            </div>
          </article>
        ))}
      </div>
      {open && (
        <Modal label={open[0]} back="#skills">
          <div className="space-y-4 p-6"><h3 className="text-2xl">{open[0]}</h3><Boxes list={open[1]} /></div>
        </Modal>
      )}
    </>
  );
}
