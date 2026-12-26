// Edit this file to update the site. Put images in /public/images/<section>/.
export type Project = { id: string; name: string; image?: string; tech?: string[]; description: string; details: string; github?: string; live?: string };
export type Step = { period: string; title: string; image?: string };

export const profile = {
  name: "𝗖𝗵𝗮𝘁𝗼𝗸 𝗝𝘂𝗻𝗶𝗼𝗿",
  photo: "images/profile/photo.jpg",
  summary1: "I enjoy to write 𝗝𝗮𝘃𝗮, build backend systems, solve problems, and occasionally argue with the compiler. Usually, 𝗜 𝘄𝗶𝗻.",
  summary2: "Comfortable with 𝗦𝗽𝗿𝗶𝗻𝗴 𝗕𝗼𝗼𝘁, 𝗘𝘅𝗽𝗿𝗲𝘀𝘀.𝗷𝘀, databases, and turning ideas into working software."
};

export const career: Step[] = [
  { 
    period: "Jul–Sep 2026", 
    title: "Backend Developer Intern | Maktech", 
    image: "images/career/maktech.jpeg" 
  },
  { 
    period: "Dec 2025", 
    title: "Industrial Attachment (Remote) | Brain Station 23", 
    image: "images/career/brainstation23.jpg" },
];

export const education: Step[] = [
  { 
    period: "Final semester, expected Jun 2027", 
    title: "B.Sc. in CSE, University of Information Technology & Sciences (UITS), CGPA 3.63/4.00", 
    image: "images/education/uits.png" 
  },
  { 
    period: "2021", 
    title: "H.S.C in Science, Hazi Misir Ali University College, GPA 4.75/5.00", 
    image: "images/education/hmc.jpeg" 
  },
];

export const projects: Project[] = [
  {
    id: "orthonik", 
    name: "Orthonik", 
    image: "images/projects/orthonik.png", 
    tech: ["Java 25", "Spring Boot", "Redis", "PostgreSQL", "CI/CD", "Docker"],
    description: "A multi-currency wallet backend with top-up, withdrawal and P2P transfer on a double-entry ledger.",
    details: "• Append-only double-entry ledger enforced by a database trigger\n• Ordered pessimistic locks and lock timeouts against overspending and deadlocks\n• Idempotent money APIs\n• JWT auth with rotating refresh tokens, RBAC and Redis rate limiting\n• Local k6 load test: ~1,100 transfers/sec at 200 concurrent users (p95 338 ms), no server errors\n• Testcontainers tests run in GitHub Actions",
    github: "https://github.com/orthonik-labs/orthonik-backend", live: "https://orthonik-backend.onrender.com"
  },
  {
    id: "applydb",
    name: "ApplyDB",
    image: "images/projects/applydb.png",
    tech: ["Java 25", "Spring Boot", "PostgreSQL", "React", "TypeScript", "Docker Compose"],
    description: "A job application tracker where you design your own templates and follow each application from Applied to Offer.",
    details: "• Modular monolith backend built with Spring Boot\n• Custom templates, with each application keeping its own JSONB schema snapshot\n• JWT auth with refresh token families and Google OAuth 2.0 sign-in\n• Rate limiting on login, registration, token refresh and uploads\n• Server-side search, filtering, sorting and pagination\n• Dashboard statistics\n• File and profile picture uploads with Cloudinary\n• Database migrations with Flyway\n• Docker Compose setup for running the whole app locally",
    github: "https://github.com/applydb", live: "https://applydb.netlify.app"
  },
  {
    id: "legalaid", name: "LegalAid", image: "images/projects/legalaid.png", tech: ["Java 21", "Spring Boot", "PostgreSQL", "Docker"],
    description: "A legal service marketplace backend for clients, lawyers and admins.",
    details: "• Modular monolith with a 35-table PostgreSQL schema\n• JWT auth with Google OAuth 2.0 and refresh token rotation\n• Contract state machine with role-based cancellation rules\n• Fixed an N+1 query problem, cutting 72 queries to 1 per page",
    github: "https://github.com/chatok-jnr/LegalAid-Backend", live: "https://devlab-legalaid.vercel.app/"
  },
  {
    id: "secureteam", name: "SecureTeam API", image: "images/projects/secureteam.png", tech: ["Spring Boot 4", "Spring Security", "PostgreSQL"],
    description: "A role-based team management API with JWT authentication in HttpOnly cookies.",
    details: "• Account lockout after repeated failed logins\n• Endpoint and method-level authorization\n• Hashed, revocable refresh tokens\n• JUnit, Mockito and MockMvc tests\n• CI/CD with GitHub Actions, Docker and Railway",
    github: "https://github.com/chatok-jnr/secure-team-api"
  },
  {
    id: "bitenow", name: "BiteNow", image: "images/projects/bitenow.png", tech: ["Node.js", "Express", "MongoDB", "React"],
    description: "A food delivery platform for customers, restaurants, riders and admins.",
    details: "Built the backend REST APIs with Node.js, Express and MongoDB."
  },
  {
    id: "sudoku", name: "Sudoku Solver", image: "images/projects/sudoku.png",
    tech: ["JavaScript", "HTML", "CSS", "Backtracking", "Game"],
    description: "A web app that solves Sudoku puzzles instantly. Enter the known numbers, click Solve, and a recursive backtracking algorithm fills in the rest of the grid.",
    details: "• Built with plain HTML, CSS and JavaScript\n• Places a valid number in each empty cell and moves on recursively\n• Backtracks when a choice leads to a dead end\n• Runs entirely in the browser",
    github: "https://github.com/chatok-jnr/sudokuSolver",
    live: "https://chatok-jnr.github.io/sudokuSolver/"
  },
];

export const skills: Record<string, string[]> = {
  Language: ["Java", "C++", "SQL", "JavaScript"],
  Backend: ["Spring Boot", "Express.js", "Spring Security", "Spring Data JPA", "REST APIs", "Redis", "Pessimistic Locking"],
  Database: ["PostgreSQL", "MySQL", "Hibernate", "Prisma"],
  Testing: ["JUnit 5", "Mockito", "MockMvc", "k6", "Testcontainers", "Unit Testing", "Integration Testing", "Load Testing"],
  "DevOps & Tools": ["Git", "Docker", "Docker Compose", "GitHub Actions", "Maven", "Postman", "Flyway", "CI/CD", "Linux", "DBeaver"],
  Concepts: ["DSA", "OOP", "Modular Monolith", "Layered Architecture", "Double-Entry Ledger", "Idempotency", "Concurrency Control"],
};

export const achievements: { title: string; description: string; image?: string }[] = [
  { title: "ICPC Regional Finalist", image: "images/achievements/icpc.jpg", description: "ICPC Asia Dhaka Regional, 2024 and 2025, with Team UITS_ACES." },
  { title: "Inter-University Contests", image: "images/achievements/contests.jpg", description: "Competed in 6 contests, including IUT, KUET, UIU, AUST and UU." },
  { title: "BUBT collaborative contest 2025", image: "images/achievements/contests.jpg", description: "Placed 20th among 70+ teams" },
  { title: "UITS Hackify Fest 2025", image: "images/achievements/champion.jpg", description: "Champion, solving the most problems" },
  { title: "Intra University Programming Contest 2025", image: "images/achievements/champion.jpg", description: "Champion" },
  { title: "UITS Winter Fest 2024 (solo)", image: "images/achievements/champion.jpg", description: "Champion" },
];

export const contacts = {
  github: "https://github.com/chatok-jnr",
  email: "mailto:md.sakib.hos3n@gmail.com",
  linkedin: "https://linkedin.com/in/chatok-junior",
  discord: "https://discord.com/users/your-id",
};