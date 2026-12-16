export const projectCategories = [
  "Network Engineering", "Infrastructure", "Automation", "Web Development", "Open Source", "Personal Experiments",
] as const;

export type ProjectImage = { src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  category: (typeof projectCategories)[number];
  mark: "qr" | "bot" | "key" | "code";
  description: string;
  role: string;
  technologies: readonly string[];
  status: string;
  repository?: `https://github.com/${string}`;
  website?: `https://${string}`;
  preview?: ProjectImage;
  caseStudy: readonly { title: string; text: string }[];
};

export const initialProjects: readonly Project[] = [
  {
    slug: "dotform",
    name: "Dotform",
    category: "Web Development",
    mark: "qr",
    description: "A browser-based QR design studio with customizable styles, local readability checks, and export formats for web and print.",
    role: "Development of the QR editor, local preview, and export workflow.",
    technologies: ["TypeScript", "QR Codes", "Browser APIs"],
    status: "Public repository",
    repository: "https://github.com/andriffx/dotform",
    caseStudy: [
      { title: "The problem", text: "A QR code for print needs more than a working link. It also needs a readable design and a file format that fits the final medium." },
      { title: "Implementation", text: "The editor handles inputs such as URLs, Wi-Fi networks, and contact cards. Designs and uploaded logos stay in browser memory, where the preview is decoded locally to check readability." },
      { title: "Outcome", text: "A single workflow takes a QR code from content and styling to export in PNG, SVG, JPEG, WebP, or PDF." },
    ],
  },
  {
    slug: "zen-tuyabot",
    name: "Zen Tuyabot",
    category: "Automation",
    mark: "bot",
    description: "A Telegram bot and web management interface for controlling Tuya devices and scheduling automations.",
    role: "Bot integration, device workflows, and management interface development.",
    technologies: ["Python", "FastAPI", "SvelteKit", "SQLite"],
    status: "Public repository",
    repository: "https://github.com/andriffx/zen-tuyabot",
    caseStudy: [
      { title: "The problem", text: "Device control from a chat and day-to-day automation management need different interfaces, while sharing the same device and scheduling logic." },
      { title: "Implementation", text: "A Python backend coordinates device operations, Telegram commands, and schedules. A SvelteKit frontend talks to the backend through its REST API." },
      { title: "Outcome", text: "The project brings direct Telegram control and a browser-based management interface into one system." },
    ],
  },
  {
    slug: "otpilot",
    name: "OTPilot",
    category: "Infrastructure",
    mark: "key",
    description: "A self-hosted workspace for finding recent verification messages in mailboxes managed by a team.",
    role: "Application development and deployment workflow.",
    technologies: ["TypeScript", "Next.js", "Redis", "Docker"],
    status: "Public repository",
    repository: "https://github.com/andriffx/otpilot",
    caseStudy: [
      { title: "The problem", text: "When multiple people work with shared inboxes, finding a recent verification message can require access to the entire mailbox." },
      { title: "Implementation", text: "Administrators manage accounts and grant viewers access to specific inboxes. A separate worker supports background mail processing, and a local demo lets users try the flow without connecting an inbox." },
      { title: "Outcome", text: "The self-hosted workspace gives authorized viewers a focused interface for finding recent messages from the mailboxes they can access." },
    ],
  },
];
