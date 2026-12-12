import { useState } from "react";

const sections = ["Home", "Career", "Projects", "Skills", "Achievements", "Education"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Sections" className="sticky top-0 z-[5] border-b border-gray-300 bg-paper">
      <div className="flex h-14 items-center justify-end px-4 md:hidden">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="rounded-full border border-gray-400 px-4 py-1.5">
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <ul className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-gray-300 bg-paper p-3 md:static md:flex md:h-14 md:flex-row md:items-center md:justify-center md:gap-1 md:border-0 md:py-0`}>
        {sections.map((name) => (
          <li key={name}>
            <a href={`#${name.toLowerCase()}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-black/5">
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}