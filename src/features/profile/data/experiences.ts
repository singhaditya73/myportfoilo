import type { Experience } from "../types/experiences";

export const EXPERIENCES: Experience[] = [
  {
    company: "CausalFunnel",
    companyLogo: "/icons/causalfunnel.png",
    current: true,
    positions: [
      {
        id: "causalfunnel-intern-2026",
        title: "Software Engineer Intern",
        year: "Jul 2026 — Present",
        employmentType: "Remote · San Francisco, CA",
        icon: "business",
        description: `- Shipped a multi-tenant AI voice receptionist that answers business calls from each client's knowledge base, transfers to a human, and sends follow-up texts; resolved a silent data-loss bug in the dashboard API.
- Optimized voice pipeline latency and LLM token usage using prefix-cacheable prompts, provider routing, and TTS batching.
- Built a tablet-based manifest and dispatch system replacing paper clipboards, complete with a reschedule engine, live slot-capacity checks, customer emails, audit trails, and atomic Firebase transactions to prevent double-booking race conditions.
- Designed multi-user OAuth with role-based access control on a MongoDB permission model, alongside an isolated booking-staff role set.`,
        skills: [
          "Node.js",
          "React",
          "MongoDB",
          "Firebase",
          "Twilio",
          "ElevenLabs",
          "OAuth 2.0",
        ],
        expanded: true,
      },
    ],
  },
  {
    company: "Palisadoes Foundation (Talawa API & Admin)",
    companyLogo: "https://avatars.githubusercontent.com/u/24500036?s=200&v=4",
    current: false,
    positions: [
      {
        id: "palisadoes-oss-2025",
        title: "Open Source Contributor",
        employmentType: "Open Source",
        icon: "code",
        description: `- Migrated GraphQL mutations (organizations, communities, venues, advertisements, events, users) and Admin Portal upload components from Base64/multipart uploads to MinIO presigned URLs with server-side object verification.
- Built a cross-platform one-click installer for Linux, macOS, and Windows that detects the OS and package manager and installs Git, Node.js, pnpm, and Docker.`,
        skills: [
          "TypeScript",
          "React",
          "Node.js",
          "MinIO",
          "GraphQL",
          "Docker",
        ],
        expanded: true,
      },
    ],
  },
  {
    company: "Zulip",
    companyLogo: "https://avatars.githubusercontent.com/u/4921959?s=200&v=4",
    current: false,
    positions: [
      {
        id: "zulip-oss-2026",
        title: "Open Source Contributor",
        employmentType: "Open Source",
        icon: "code",
        description: `- Implemented local echo for "mark as unread," enabling instant UI feedback and fixing offline failures.
- Added queue-cancellation logic for reliable read/unread transitions and fixed the compose box flipping to raw Markdown when sending from preview mode.`,
        skills: [
          "Python",
          "Django",
          "JavaScript",
          "Real-time Systems",
          "Testing",
        ],
        expanded: true,
      },
    ],
  },
  {
    company: "AsyncAPI",
    current: false,
    positions: [
      {
        id: "asyncapi-oss-2026",
        title: "Open Source Contributor",
        employmentType: "Open Source",
        icon: "code",
        description: `- Migrated type suppressions from @ts-ignore to @ts-expect-error across the test suite and removed redundant try/catch blocks and lint suppressions.`,
        skills: ["TypeScript", "Testing", "Code Quality"],
        expanded: true,
      },
    ],
  },
  {
    company: "Gemini CLI (Google)",
    companyLogo: "https://avatars.githubusercontent.com/u/1342004?s=200&v=4",
    current: false,
    positions: [
      {
        id: "gemini-cli-oss-2026",
        title: "Open Source Contributor",
        employmentType: "Open Source",
        icon: "code",
        description: `- Fixed a critical agent behavior bug causing unintended code truncation during automated edits.`,
        skills: ["TypeScript", "CLI Tools", "AI Agents", "Bug Fixing"],
        expanded: true,
      },
    ],
  },
];
