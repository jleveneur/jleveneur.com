import type { Localized } from "@/i18n/config"

export const intro: Localized<string[]> = {
  fr: [
    "Je suis ingénieur full-stack & IA : je travaille au quotidien avec des agents IA, et je construis aussi des briques IA, comme des serveurs MCP. J'aime prendre un produit de l'idée au serveur : modéliser les données, écrire l'API, construire l'interface, puis la mettre en ligne et la surveiller.",
    "Je travaille surtout en TypeScript, avec React et Next.js côté interface et Node.js côté serveur. Les agents écrivent une bonne part du code ; mon travail, c'est le cadre qui le rend fiable : l'architecture, les règles du dépôt, et la façon dont un projet se teste, se déploie et se relit six mois plus tard.",
    "Ce site en est un exemple : un dépôt vérifié à chaque commit, une application Next.js déployée en conteneur sur un VPS que j'administre, et un formulaire de contact qui passe par Resend."
  ],
  en: [
    "I am a full-stack & AI engineer: I work with AI agents every day, and I also build AI pieces, such as MCP servers. I like taking a product from idea to server: modelling the data, writing the API, building the interface, then shipping it and keeping an eye on it.",
    "I mostly work in TypeScript, with React and Next.js for interfaces and Node.js on the server. Agents write a good share of the code; my job is the frame that makes it reliable: the architecture, the repository's rules, and how a project is tested, deployed, and read again six months later.",
    "This site is an example: a repository checked on every commit, a Next.js app deployed as a container on a VPS I run, and a contact form that goes through Resend."
  ]
}

export type Principle = { title: Localized; body: Localized }

export const principles: Principle[] = [
  {
    title: { fr: "Typé de bout en bout", en: "Typed end to end" },
    body: {
      fr: "Du schéma de la base au composant, en passant par l'API. Pas de `any`, et chaque entrée externe est validée à la frontière.",
      en: "From the database schema to the component, through the API. No `any`, and every external input is validated at the boundary."
    }
  },
  {
    title: {
      fr: "Les agents écrivent, les vérifications tranchent",
      en: "Agents write, checks decide"
    },
    body: {
      fr: "Lire du code donne une hypothèse ; un test donne une preuve. Un agent bien cadré par des types, du lint, des tests unitaires et des parcours dans un vrai navigateur livre vite sans livrer n'importe quoi.",
      en: "Reading code gives a hypothesis; a test gives evidence. An agent framed by types, lint, unit tests and journeys in a real browser ships fast without shipping just anything."
    }
  },
  {
    title: { fr: "Peu de dépendances", en: "Few dependencies" },
    body: {
      fr: "Chaque dépendance est une décision : épinglée, justifiée, et retirée dès qu'elle ne sert plus.",
      en: "Every dependency is a decision: pinned, justified, and removed as soon as it stops earning its place."
    }
  },
  {
    title: { fr: "L'infrastructure est du code", en: "Infrastructure is code" },
    body: {
      fr: "Versionnée avec l'application, rejouée à chaque déploiement, et réversible en relançant un commit plus ancien.",
      en: "Versioned with the application, replayed on every deploy, and reversible by redeploying an older commit."
    }
  }
]

export type StackGroup = { title: Localized; items: string[] }

export const stackGroups: StackGroup[] = [
  {
    title: { fr: "Interface", en: "Front end" },
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui"]
  },
  {
    title: { fr: "Serveur", en: "Back end" },
    items: ["Node.js", "Bun", "tRPC", "oRPC", "BullMQ", "NestJS", "Better Auth"]
  },
  {
    title: { fr: "Données", en: "Data" },
    items: ["PostgreSQL", "Redis", "Drizzle ORM", "Prisma", "Zod"]
  },
  {
    title: { fr: "Infra", en: "Infrastructure" },
    items: ["Docker", "Kubernetes", "Terraform", "Caddy", "GitHub Actions"]
  },
  {
    title: { fr: "Agents IA", en: "AI agents" },
    items: ["Claude Code", "Codex", "Cursor", "MCP"]
  },
  {
    title: { fr: "Qualité", en: "Quality" },
    items: ["Playwright", "bun test", "Oxlint", "Knip", "Turborepo"]
  }
]
