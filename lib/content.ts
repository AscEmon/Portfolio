// Single source of truth for every claim on the site.
// Edit numbers here and they change everywhere.

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const links = {
  github: "https://github.com/AscEmon",
  linkedin: "https://www.linkedin.com/in/abu-sayed-chowdhury/",
  medium: "https://medium.com/@sayem227",
  orcid: "https://orcid.org/0009-0004-8061-4447",
  email: "mailto:sayem227@gmail.com",
  resume: `${BASE_PATH}/resume/Resume_of_Abu_Sayed.pdf`,
  photo: `${BASE_PATH}/images/abu-sayed-profile.jpg`,
};

export const profile = {
  name: "Abu Sayed Chowdhury",
  headline: "Senior Software Engineer",
  focus: "Mobile Security · CI/CD · Applied AI",
  roleLine: "Senior Software Specialist at SSL Wireless · Dhaka, Bangladesh",
  summary:
    "I design security-first mobile systems for banking and fintech, automate the CI/CD pipelines around them, and research how LLMs behave on real software-engineering data. I lead by turning team practice into tools and standards that other engineers then ship with.",
  openTo: [
    "Senior mobile engineering",
    "Mobile security",
    "Applied AI / LLM",
    "Research collaboration",
  ],
};

export const stats = [
  { value: "6+", label: "Years in production" },
  { value: "25+", label: "Apps shipped" },
  { value: "250K+", label: "Users reached" },
  { value: "15+", label: "Engineers mentored" },
];

export interface Track {
  id: string;
  title: string;
  pitch: string;
  points: string[];
  links: { label: string; href: string }[];
}

export const tracks: Track[] = [
  {
    id: "mobile-security",
    title: "Mobile security",
    pitch:
      "Bind the device, attest the app, protect the token, and never trust the client alone.",
    points: [
      "Hardware-backed device binding with Android Keystore (StrongBox/TEE), Play Integrity attestation and proof-of-possession token binding for banking clients.",
      "Author of fintech_security: root/jailbreak, Frida instrumentation, emulator, VPN/proxy and screen-capture detection for Flutter.",
      "Security as pipeline code: MobSF source and binary scanning built into shared CI templates.",
      "PCI-DSS-aware design. Client-side checks are signals; the server makes the decision.",
    ],
    links: [
      {
        label: "fintech_security",
        href: "https://pub.dev/packages/fintech_security",
      },
      {
        label: "flutter-ai-orchestration",
        href: "https://github.com/AscEmon/flutter-ai-orchestration",
      },
    ],
  },
  {
    id: "repo-mining-ci",
    title: "Repo mining and CI/CD",
    pitch:
      "Treat CI history as data: mine it, label it, and measure what actually works.",
    points: [
      "CI Doctor mines failed GitHub Actions runs, pairs them with fix commits, redacts secrets and labels them against a 14-category guideline.",
      "Evaluated on a frozen held-out set of 150 failures: LLM diagnosis 74.7% vs 31.3% for a regex baseline, with negative results reported.",
      "Shared GitLab CI/CD templates with opt-in security scanning for 50+ Flutter projects.",
      "FlutterShip automates parallel multi-flavor builds and store submission.",
    ],
    links: [
      { label: "CI Doctor", href: "https://github.com/AscEmon/ci-doctor" },
      { label: "FlutterShip", href: "https://github.com/AscEmon/fluttership" },
    ],
  },
  {
    id: "on-device-llm",
    title: "On-device and local LLMs",
    pitch: "The security of language models that ship inside apps.",
    points: [
      "Research in progress: are system prompts, adapters and model endpoints exposed in shipped Android apps? Automated APK analysis pipeline, piloted on F-Droid.",
      "Benchmarked local open-weight models (Qwen 2.5 7B and 14B) as annotators: 36.7% vs 60.0% agreement with a human annotator.",
      "Research focus: extraction and robustness on mobile runtimes (LiteRT/TFLite, ExecuTorch, Core ML).",
      "Agent engineering with untrusted input in mind: prompt-injection-aware analysis, credential isolation from the model.",
    ],
    links: [
      {
        label: "Local-model results",
        href: "https://github.com/AscEmon/ci-doctor#results",
      },
    ],
  },
];

export interface Featured {
  title: string;
  kicker: string;
  description: string;
  highlights: string[];
  tech: string[];
  links: { label: string; href: string }[];
}

export const featured: Featured[] = [
  {
    title: "CI Doctor",
    kicker: "Research prototype · Repo mining + LLM evaluation",
    description:
      "Diagnoses failed Flutter, Android and iOS CI builds from GitHub Actions logs, evaluated on a human-labeled dataset of real failures. Labels were frozen and hash-committed before any model ran on them.",
    highlights: [
      "74.7% diagnosis accuracy vs 31.3% for a regex baseline (150 held-out jobs, about ±7 pt).",
      "A much larger model and tool use did not beat the small model; tuning inflated the dev score by 13 points. All reported.",
      "Built for hostile input: prompt-injection-aware analyzer, audited secret redaction, read-only tokens, fix commit never shown to the model.",
      "About 1,190 offline tests. Paper draft and dataset release in progress.",
    ],
    tech: [
      "Python 3.12",
      "uv",
      "LLM agents",
      "GitHub Actions",
      "pytest",
      "mypy",
    ],
    links: [
      { label: "Repository", href: "https://github.com/AscEmon/ci-doctor" },
    ],
  },
  {
    title: "fintech_security",
    kicker: "Open source · Flutter plugin · Mobile security",
    description:
      "Runtime threat detection for Android and iOS, with a ready-made blocking UI. MIT licensed.",
    highlights: [
      "Root and jailbreak, VPN and proxy (live monitoring), emulator, developer-mode and accessibility-service detection.",
      "Screenshot and screen-recording prevention; opt-in USB-debugging and Frida/instrumentation detection.",
      "Documented limits: client-side checks can be bypassed, so pair them with server-side controls.",
    ],
    tech: ["Flutter", "Dart", "Kotlin", "Swift", "NDK"],
    links: [
      { label: "pub.dev", href: "https://pub.dev/packages/fintech_security" },
    ],
  },
  {
    title: "flutter-ai-orchestration",
    kicker: "Open source · AI-native engineering harness",
    description:
      "One-command setup that makes AI coding agents safe to use on a production Flutter codebase.",
    highlights: [
      "Guard hooks, allow/deny permissions, secret scanning, and scoped subagents.",
      'A Stop gate blocks "done" until the rules, analyzer and tests pass.',
      "The same gate runs in CI for humans and agents.",
    ],
    tech: ["Claude Code", "Shell", "Hooks", "MCP", "CI"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/AscEmon/flutter-ai-orchestration",
      },
    ],
  },
  {
    title: "FlutterShip",
    kicker: "Open source · PyPI · AI release agent",
    description:
      "Builds, signs and ships Flutter apps from one terminal, in plain English.",
    highlights: [
      "Detects flavors and dart-define setup, builds APK, AAB and IPA in parallel.",
      "Submits to Google Play and TestFlight; explains build failures from the log.",
      "Credentials stay in an AES-256-GCM vault the model never sees.",
    ],
    tech: ["Python", "LangGraph", "Gemini", "CLI", "AES-256-GCM"],
    links: [
      { label: "Repository", href: "https://github.com/AscEmon/fluttership" },
      { label: "PyPI", href: "https://pypi.org/project/fluttership/" },
    ],
  },
  {
    title: "ssl_cli",
    kicker: "Open source · Developer tooling",
    description:
      "Scaffolds production Flutter apps with Clean Architecture, so a new project or module starts on the team standard.",
    highlights: [
      "Generates domain, data and presentation layers; Riverpod or Bloc chosen at scaffold time.",
      "Automates flavored and obfuscated builds, asset sync and APK sharing.",
      "Used to generate the architecture of the mobile team's multi-client banking apps.",
    ],
    tech: ["Dart", "CLI", "Clean Architecture", "Riverpod", "Bloc"],
    links: [
      { label: "pub.dev", href: "https://pub.dev/packages/ssl_cli" },
      { label: "GitHub", href: "https://github.com/AscEmon/SSL_CLI" },
    ],
  },
  {
    title: "autosafe_json",
    kicker: "Open source · Dart package",
    description:
      "Coerces JSON values to safe types so inconsistent backend responses stop crashing apps.",
    highlights: [
      'Removes a whole class of "type X is not a subtype of type Y" runtime errors.',
      "Includes a model-transformation CLI.",
    ],
    tech: ["Dart", "Flutter", "JSON"],
    links: [
      { label: "pub.dev", href: "https://pub.dev/packages/autosafe_json" },
      { label: "GitHub", href: "https://github.com/AscEmon/autosafe_json" },
    ],
  },
];

export const leadership = [
  {
    title: "Set the architecture standard",
    body: "Clean Architecture, feature-layered modules and dependency injection across the mobile team's multi-client banking codebases, encoded in a generator so new projects start compliant.",
  },
  {
    title: "Built shared security tooling",
    body: "GitLab CI/CD templates with automated source and binary scanning for 50+ Flutter projects. Teams opt in with CI variables and change no pipeline files.",
  },
  {
    title: "Taught AI-native engineering",
    body: "Led sessions for a 200+ person engineering organization, then built the guardrails (flutter-ai-orchestration) that make agent-written code reviewable.",
  },
  {
    title: "Grew engineers",
    body: "Mentored 15+ developers into Flutter and Clean Architecture, and led delivery of 15+ banking, payments and enterprise apps.",
  },
];

export interface Experience {
  title: string;
  company: string;
  period: string;
  location: string;
  points: string[];
}

export const experiences: Experience[] = [
  {
    title: "Senior Software Specialist",
    company: "SSL Wireless",
    period: "Feb 2025 – Present",
    location: "Dhaka, Bangladesh",
    points: [
      "Own the mobile architecture standard across multi-client banking codebases: Clean Architecture, feature-layered modules and dependency injection, generated with ssl_cli.",
      "Built shared GitLab CI/CD templates with automated MobSF source and binary scanning for 50+ Flutter projects, opt-in through CI variables.",
      "Design mobile security controls for banking clients: hardware-backed device binding, Play Integrity attestation and token binding.",
      "Lead AI-native engineering: built flutter-ai-orchestration (guard hooks, Stop gate, secret deny-lists) and run sessions for a 200+ person engineering organization.",
      "Build internal automation in Python, including the SSLLog CLI that turns commits into tasks and logs.",
    ],
  },
  {
    title: "Software Specialist",
    company: "SSL Wireless",
    period: "Jan 2023 – Feb 2025",
    location: "Dhaka, Bangladesh",
    points: [
      "Led delivery of 15+ Flutter applications for banking, payment-gateway and enterprise clients on Android and iOS.",
      "Mentored 15+ developers in Flutter and Clean Architecture.",
      "Integrated Flutter modules into existing native Android and iOS apps; built against REST and GraphQL APIs.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "SSL Wireless",
    period: "May 2021 – Feb 2023",
    location: "Dhaka, Bangladesh",
    points: [
      "Created and open-sourced the Flutter SDK for the SSLCommerz payment gateway (flutter_sslcommerz).",
      "Designed a multi-module Flutter architecture and built ssl_cli to generate it, which became the team standard.",
      "Shipped GraphQL e-commerce and product/service apps with a pair-programming team.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Advanced Apps Bangladesh",
    period: "Nov 2020 – May 2021",
    location: "Dhaka, Bangladesh",
    points: [
      "Structured apps with GetX (MVC) and integrated Firebase database, storage, Crashlytics, Analytics and push notifications.",
      "Built animated, custom-painted interfaces for Android and iOS.",
    ],
  },
  {
    title: "Mobile Application Developer",
    company: "Ringersoft Limited",
    period: "Mar 2020 – Nov 2020",
    location: "Chittagong, Bangladesh",
    points: [
      "Built school-management and e-commerce apps, including a Flutter e-commerce app delivered in 15 days.",
      "Published apps to the Play Store.",
    ],
  },
];

export const research = [
  {
    title: "CI Doctor: LLM diagnosis of mobile CI failures",
    status: "Paper draft and dataset release in progress",
    body: "Mining pipeline, human-labeled dataset, frozen held-out evaluation, annotation reliability study (Cohen's κ, McNemar). Next: a security study of prompt injection through CI logs.",
    href: "https://github.com/AscEmon/ci-doctor",
  },
  {
    title: "Exposure of LLM-era IP in shipped Android apps",
    status: "In progress",
    body: "Automated APK analysis pipeline and a taxonomy of where the model runs and what is exposed. Piloted on F-Droid apps; scaling and validation under way.",
    href: "",
  },
  {
    title:
      "Emotion Detection and Empathetic Response Generation in Bengali Chatbots with Transformer Based mBERT",
    status: "Published, ICCIT 2025",
    body: "Low-resource NLP. Second author.",
    href: "https://ieeexplore.ieee.org/document/11490177",
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    category: "Mobile security",
    items: [
      "MobSF / mobsfscan",
      "Android Keystore (StrongBox)",
      "Secure Enclave",
      "Play Integrity",
      "Device and token binding",
      "APK reverse engineering",
      "Biometric auth",
    ],
  },
  {
    category: "Mobile engineering",
    items: [
      "Flutter",
      "Dart",
      "Kotlin",
      "Swift / SwiftUI",
      "Clean Architecture",
      "Riverpod",
      "BLoC",
      "GetX",
    ],
  },
  {
    category: "CI/CD and release",
    items: [
      "GitLab CI",
      "GitHub Actions",
      "Jenkins",
      "Bitbucket Pipelines",
      "Codemagic",
      "Docker",
    ],
  },
  {
    category: "AI and agents",
    items: [
      "LLM tool-calling",
      "LangGraph",
      "Gemini / Claude / OpenAI APIs",
      "Ollama (local models)",
      "MCP",
      "Google ADK",
      "n8n",
      "Eval design (frozen test sets, κ, McNemar)",
    ],
  },
  {
    category: "Backend and data",
    items: [
      "Python (FastAPI)",
      "Node.js",
      "REST",
      "GraphQL",
      "Firebase",
      "MongoDB",
      "SQLite",
      "Hive",
      "ObjectBox",
    ],
  },
  {
    category: "Studying now",
    items: [
      "LiteRT / TFLite",
      "ExecuTorch",
      "Core ML",
      "Model extraction and robustness on mobile runtimes",
    ],
  },
];

export const education = [
  {
    degree: "M.Sc. in Computer Science (professional, non-thesis)",
    school: "Jahangirnagar University, Bangladesh",
    period: "2020 – 2022",
    score: "CGPA 3.63 / 4.00",
  },
  {
    degree: "B.Sc. in Computer Science",
    school:
      "Bangladesh Army International University of Science and Technology",
    period: "2016 – 2020",
    score: "CGPA 3.87 / 4.00",
  },
];
