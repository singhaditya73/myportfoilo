import type { Project } from "../types/projects";

export const PROJECTS: Project[] = [
  {
    id: "klyro",
    title: "Klyro",
    time: "2026",
    link: "https://github.com/singhaditya73/klyro",
    image: "/images/projects/klyro.png",
    skills: ["Rust", "Electron", "React 19", "Whisper", "ONNX", "MCP"],
    description:
      "Cross-platform AI meeting copilot with a Rust daemon, offline whisper.cpp transcription, on-device OCR, and an MCP tool-calling client.",
  },
  {
    id: "sphere",
    title: "Sphere",
    time: "2025 — 2026",
    link: "https://sphere-iota-ashen.vercel.app/",
    image: "/images/projects/sphere.png",
    skills: [
      "Next.js 15",
      "Socket.IO",
      "LiveKit",
      "Prisma",
      "PostgreSQL",
      "Groq",
    ],
    description:
      "Real-time collaborative music and video rooms with server-synced playback, upvote queues, LiveKit video calls, and an AI room companion.",
  },
  {
    id: "jurisai",
    title: "JurisAI",
    time: "2025",
    link: "https://github.com/singhaditya73/JurisAI",
    image: "/images/projects/jurisai.png",
    skills: ["Python", "FastAPI", "LangChain", "QLoRA", "FAISS", "RAG"],
    description:
      "Privacy-focused legal advisory RAG pipeline over Indian statutes and Supreme Court judgments, powered by a QLoRA fine-tuned Qwen2.5-1.5B model.",
  },
  {
    id: "mediflow",
    title: "Mediflow",
    time: "2025",
    link: "https://github.com/singhaditya73/MediFlow",
    image: "/images/projects/mediflow.jpg",
    skills: ["IPFS", "BioBERT", "NLP", "FHIR", "Python", "Healthcare"],
    description:
      "Decentralized healthcare platform using IPFS storage and a BioBERT NLP pipeline to convert clinical notes into structured FHIR resources.",
  },
];
