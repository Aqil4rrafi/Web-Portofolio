export type SocialLink = {
  label: string;
  url: string;
  handle: string;
};

export type PhotoEntry = {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  tag: string;
  location: string;
  objectPosition: string;
};

export type ResumeEntry = {
  id: string;
  title: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  skills?: string[];
  current?: boolean;
  websiteUrl?: string;
  websiteLabel?: string;
};

export type ProjectCategory = "web-iot" | "ai-vision" | "hardware-product";

export type ProjectLink = {
  label: string;
  url: string;
  type: "vercel" | "live" | "github";
};

export type Project = {
  id: string;
  name: string;
  year: string;
  category: ProjectCategory;
  kind: string;
  organization?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
  image?: string;
  previewType?: "browser" | "hardware";
  previewUrl?: string;
  links: ProjectLink[];
  statusNote?: string;
};

export type SkillGroup = {
  id: string;
  category: string;
  summary: string;
  items: string[];
  note?: string;
};

export type Achievement = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  badge: string;
  thumbnail?: string;
};

export type AvionicsNode = {
  id: string;
  label: string;
  shortLabel: string;
  bus: string;
  spec: string;
  detail: string;
};

export type CodeSample = {
  id: string;
  filename: string;
  language: string;
  project: string;
  caption: string;
  lines: { text: string; tokens?: { t: string; k: "kw" | "fn" | "str" | "num" | "cm" | "tx" }[] }[];
};

export type SearchRecord = {
  id: string;
  category:
    | "Section"
    | "Experience"
    | "Project"
    | "Skill"
    | "Education"
    | "Achievement";
  label: string;
  detail: string;
  href: string;
  keywords: string;
};

export const WEBSITE_URL = "https://www.kresnarrafi.my.id/";

export function toAnchor(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const navigation = [
  { label: "About", href: "#about", index: "01" },
  { label: "Projects", href: "#projects", index: "02" },
  { label: "Experience", href: "#experience", index: "03" },
  { label: "Skills", href: "#skills", index: "04" },
  { label: "Education", href: "#education", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
] as const;

export const projectCategories: {
  id: "all" | ProjectCategory;
  label: string;
}[] = [
  { id: "all", label: "All Systems" },
  { id: "web-iot", label: "Web & IoT" },
  { id: "ai-vision", label: "AI & Vision" },
  { id: "hardware-product", label: "Hardware & Product" },
];

export const avionicsNodes: AvionicsNode[] = [
  {
    id: "sensors",
    label: "MPU6050 + BMP280",
    shortLabel: "IMU & Baro",
    bus: "I2C (GPIO21/22)",
    spec: "100 Hz IMU · 10 Hz Baro",
    detail:
      "Reads 6-axis acceleration and angular rate (+-8 g, +-500 deg/s, DLPF 21 Hz) alongside barometric pressure for relative altitude.",
  },
  {
    id: "esp32-tx",
    label: "ESP32 Avionics TX",
    shortLabel: "ESP32 TX",
    bus: "USB 115200 / UART2",
    spec: "Quaternion · NVS Cal",
    detail:
      "Runs quaternion orientation filtering with 6-pose calibration stored in NVS (imu-cal-v2) and streams JSON over USB (10 Hz) and LoRa (0.5 Hz).",
  },
  {
    id: "lora",
    label: "LoRa E32-433T30D",
    shortLabel: "LoRa 433MHz",
    bus: "9600 baud RF",
    spec: "Bidirectional TX/RX",
    detail:
      "Transmits telemetry frames every 2 seconds and carries operator D19 Arm/Fire pulse commands plus avionics ACK responses.",
  },
  {
    id: "esp32-rx",
    label: "ESP32 GCS RX",
    shortLabel: "ESP32 RX",
    bus: "UART2 -> USB",
    spec: "512 B Line Buffer",
    detail:
      "Assembles incoming UART chunks until newline, validates JSON object wrappers, and forwards clean frames to the desktop host.",
  },
  {
    id: "tauri",
    label: "Rust / Tauri 2 Core",
    shortLabel: "Rust & Tauri",
    bus: "Serial Thread",
    spec: "Cross-OS Parser",
    detail:
      "Manages COM/ttyUSB/ttyACM ports off the UI thread, validates imuValid flags, computes Euler ZYX angles, and buffers up to 100,000 CSV rows.",
  },
  {
    id: "react-ui",
    label: "React + Three.js UI",
    shortLabel: "3D GCS UI",
    bus: "Tauri Events",
    spec: "Recharts + WebGL",
    detail:
      "Displays live attitude (yaw, pitch, roll), 4 sensor charts, slerp-interpolated 3D rocket orientation, calibration wizard, and CSV export.",
  },
];

export const codeSamples: CodeSample[] = [
  {
    id: "cpp-imu",
    filename: "imu_packet.cpp",
    language: "C++ (ESP32)",
    project: "avionics-gcs",
    caption: "Quaternion telemetry serializer targeting USB (10 Hz) and LoRa E32 (0.5 Hz).",
    lines: [
      {
        text: "struct TelemetryFrame {",
        tokens: [
          { t: "struct", k: "kw" },
          { t: " TelemetryFrame {", k: "tx" },
        ],
      },
      {
        text: "  uint32_t timestampMs;",
        tokens: [
          { t: "  uint32_t", k: "kw" },
          { t: " timestampMs;", k: "tx" },
        ],
      },
      {
        text: "  float pressureHpa;      // BMP280",
        tokens: [
          { t: "  float", k: "kw" },
          { t: " pressureHpa;      ", k: "tx" },
          { t: "// BMP280", k: "cm" },
        ],
      },
      {
        text: "  float accel[3], gyro[3]; // MPU6050",
        tokens: [
          { t: "  float", k: "kw" },
          { t: " accel[", k: "tx" },
          { t: "3", k: "num" },
          { t: "], gyro[", k: "tx" },
          { t: "3", k: "num" },
          { t: "]; ", k: "tx" },
          { t: "// MPU6050", k: "cm" },
        ],
      },
      {
        text: "  float q[4];             // [w, x, y, z]",
        tokens: [
          { t: "  float", k: "kw" },
          { t: " q[", k: "tx" },
          { t: "4", k: "num" },
          { t: "];             ", k: "tx" },
          { t: "// [w, x, y, z]", k: "cm" },
        ],
      },
      {
        text: "  bool calibrated;",
        tokens: [
          { t: "  bool", k: "kw" },
          { t: " calibrated;", k: "tx" },
        ],
      },
      { text: "};" },
      { text: "" },
      {
        text: "void emitLoRaFrame(const TelemetryFrame& f) {",
        tokens: [
          { t: "void ", k: "kw" },
          { t: "emitLoRaFrame", k: "fn" },
          { t: "(const TelemetryFrame& f) {", k: "tx" },
        ],
      },
      {
        text: '  Serial2.printf("{\\"timestampMs\\":%lu,\\"pressure\\":%.2f}\\n",',
        tokens: [
          { t: "  Serial2.", k: "tx" },
          { t: "printf", k: "fn" },
          { t: '("{\\"timestampMs\\":%lu,\\"pressure\\":%.2f}\\n",', k: "str" },
        ],
      },
      {
        text: "                 f.timestampMs, f.pressureHpa);",
        tokens: [{ t: "                 f.timestampMs, f.pressureHpa);", k: "tx" }],
      },
      { text: "}" },
    ],
  },
  {
    id: "py-posture",
    filename: "posture_ema.py",
    language: "Python (YOLO11)",
    project: "computer-vision",
    caption: "Exponential Moving Average smoothing for real-time ergonomic scoring.",
    lines: [
      {
        text: "def smooth_score(prev: float, current: float, alpha: float = 0.25) -> float:",
        tokens: [
          { t: "def ", k: "kw" },
          { t: "smooth_score", k: "fn" },
          { t: "(prev: float, current: float, alpha: float = ", k: "tx" },
          { t: "0.25", k: "num" },
          { t: ") -> float:", k: "tx" },
        ],
      },
      {
        text: '    """Suppress jitter from webcam keypoint estimates."""',
        tokens: [{ t: '    """Suppress jitter from webcam keypoint estimates."""', k: "cm" }],
      },
      {
        text: "    return round(alpha * current + (1.0 - alpha) * prev, 2)",
        tokens: [
          { t: "    return ", k: "kw" },
          { t: "round", k: "fn" },
          { t: "(alpha * current + (", k: "tx" },
          { t: "1.0", k: "num" },
          { t: " - alpha) * prev, ", k: "tx" },
          { t: "2", k: "num" },
          { t: ")", k: "tx" },
        ],
      },
      { text: "" },
      {
        text: "def classify_posture(score: float) -> str:",
        tokens: [
          { t: "def ", k: "kw" },
          { t: "classify_posture", k: "fn" },
          { t: "(score: float) -> str:", k: "tx" },
        ],
      },
      {
        text: '    if score >= 80: return "GOOD"',
        tokens: [
          { t: "    if ", k: "kw" },
          { t: "score >= ", k: "tx" },
          { t: "80", k: "num" },
          { t: ": ", k: "tx" },
          { t: "return ", k: "kw" },
          { t: '"GOOD"', k: "str" },
        ],
      },
      {
        text: '    if score >= 55: return "FAIR"',
        tokens: [
          { t: "    if ", k: "kw" },
          { t: "score >= ", k: "tx" },
          { t: "55", k: "num" },
          { t: ": ", k: "tx" },
          { t: "return ", k: "kw" },
          { t: '"FAIR"', k: "str" },
        ],
      },
      {
        text: '    return "BAD"',
        tokens: [
          { t: "    return ", k: "kw" },
          { t: '"BAD"', k: "str" },
        ],
      },
    ],
  },
  {
    id: "sh-deploy",
    filename: "deploy-vps.sh",
    language: "Bash / Nginx",
    project: "Web-Portofolio",
    caption: "Static export pipeline shipping this site to Ubuntu VPS + Nginx.",
    lines: [
      {
        text: "# Build Next.js static export into out/",
        tokens: [{ t: "# Build Next.js static export into out/", k: "cm" }],
      },
      {
        text: "PORTFOLIO_STATIC_EXPORT=1 pnpm build",
        tokens: [
          { t: "PORTFOLIO_STATIC_EXPORT=", k: "tx" },
          { t: "1", k: "num" },
          { t: " pnpm ", k: "tx" },
          { t: "build", k: "fn" },
        ],
      },
      { text: "" },
      {
        text: "# Sync assets over SSH port 20184",
        tokens: [{ t: "# Sync assets over SSH port 20184", k: "cm" }],
      },
      {
        text: 'rsync -avz --delete -e "ssh -i ~/.ssh/kresna-vps -p 20184" \\',
        tokens: [
          { t: "rsync", k: "fn" },
          { t: " -avz --delete -e ", k: "tx" },
          { t: '"ssh -i ~/.ssh/kresna-vps -p 20184"', k: "str" },
          { t: " \\", k: "tx" },
        ],
      },
      {
        text: "  out/ aqil4rrafi@191.222.39.231:~/out/",
        tokens: [{ t: "  out/ aqil4rrafi@191.222.39.231:~/out/", k: "tx" }],
      },
      { text: "" },
      {
        text: "# Promote atomically to Nginx root",
        tokens: [{ t: "# Promote atomically to Nginx root", k: "cm" }],
      },
      {
        text: "sudo rsync -a --delete --chown=root:root --chmod=D755,F644 \\",
        tokens: [
          { t: "sudo ", k: "kw" },
          { t: "rsync", k: "fn" },
          { t: " -a --delete --chown=root:root --chmod=D755,F644 \\", k: "tx" },
        ],
      },
      {
        text: "  ~/out/ /var/www/kresnarrafi.my.id/",
        tokens: [{ t: "  ~/out/ /var/www/kresnarrafi.my.id/", k: "str" }],
      },
    ],
  },
];

export const portfolio = {
  profile: {
    name: "Aqila Kresna Arrafi",
    shortName: "Aqila Kresna",
    handle: "Aqil4rrafi",
    role: "Electrical Engineering Student · IoT, AI & Full-Stack Web",
    headline: "From ESP32 telemetry to production web interfaces.",
    introduction:
      "Second-year Electrical Engineering student at Universitas Gadjah Mada building IoT telemetry, computer vision, and web applications.",
    location: "Yogyakarta, Indonesia",
    coordinates: "7.77° S, 110.37° E",
    residence: "Darmaputra Santren UGM Residence",
    phone: "0887433061958",
    email: "arrafikresna@gmail.com",
    website: WEBSITE_URL,
    cvPath: "/cv/CV-update_AqilaKresna.pdf",
    availability: "Universitas Gadjah Mada · Yogyakarta",
    image: "/photos/aqila-hero.jpg",
    metrics: [
      { value: "UGM '25", label: "Electrical Engineering" },
      { value: "7", label: "Engineered Systems" },
      { value: "Paragon '25", label: "Scholarship Grantee" },
      { value: "IT Lead", label: "Teknik Fair 2026" },
    ],
    socials: [
      {
        label: "GitHub",
        url: "https://github.com/Aqil4rrafi",
        handle: "github.com/Aqil4rrafi",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/aqila-kresna-arrafi-75344933b",
        handle: "in/aqila-kresna-arrafi",
      },
      {
        label: "Website",
        url: WEBSITE_URL,
        handle: "www.kresnarrafi.my.id",
      },
    ] satisfies SocialLink[],
  },
  about: {
    statement:
      "Bridging embedded electronics, applied machine learning, and web systems.",
    paragraphs: [
      "I study Electrical Engineering at Universitas Gadjah Mada, building systems that connect embedded hardware, machine learning models, and modern web software.",
      "As a Paragon Scholarship 2025 grantee, my work spans ESP32/LoRa telemetry, medical MRI and pose-estimation models, KiCad PCB design, and mathematics teaching, aimed at sustainable net-zero innovation.",
    ],
    focus: [
      "IoT Telemetry & Embedded Systems",
      "Applied AI & Computer Vision",
      "Full-Stack Web Engineering",
      "Sustainable Innovation",
    ],
    specs: [
      { label: "Institution", value: "Universitas Gadjah Mada (FT UGM)" },
      { label: "Location", value: "Yogyakarta, Indonesia" },
      { label: "Focus", value: "IoT, applied AI, and web systems" },
      { label: "Languages", value: "Indonesian (native), English (TOEFL 503)" },
    ],
    gallery: [
      {
        id: "kmteti",
        src: "/photos/aqila-kmteti.jpg",
        alt: "Aqila Kresna Arrafi wearing KMTETI FT UGM jacket",
        title: "KMTETI FT UGM",
        caption:
          "Representing the Electrical Engineering and Information Technology student association at Universitas Gadjah Mada.",
        tag: "Academic",
        location: "DTETI FT UGM",
        objectPosition: "object-[50%_18%]",
      },
      {
        id: "pionir",
        src: "/photos/pionir-2026.jpg",
        alt: "Aqila at Grha Sabha Pramana during PIONIR Gadjah Mada 2026",
        title: "PIONIR Gadjah Mada 2026",
        caption:
          "On-site at Grha Sabha Pramana supporting the web platform, interactive 3D WebGL modules, and event IT operations.",
        tag: "Event IT",
        location: "GSP UGM",
        objectPosition: "object-[50%_58%]",
      },
      {
        id: "paragon",
        src: "/photos/paragon-lab.jpg",
        alt: "Aqila inspecting research samples in a Paragon R&D exhibition lab",
        title: "Paragon Scholarship 2025",
        caption:
          "Hands-on exposure to applied science, R&D workflows, and innovation culture as a Paragon Technology and Innovation scholar.",
        tag: "Scholarship",
        location: "Paragon Lab",
        objectPosition: "object-[50%_32%]",
      },
      {
        id: "teaching",
        src: "/photos/teaching-radian.jpg",
        alt: "Aqila teaching mathematics in front of a whiteboard",
        title: "Mathematics Instruction",
        caption:
          "Breaking down quantitative reasoning and UTBK problem-solving strategies with students at Radian Edu Solution.",
        tag: "Teaching",
        location: "Yogyakarta",
        objectPosition: "object-[50%_22%]",
      },
      {
        id: "coast",
        src: "/photos/personal-coast.jpg",
        alt: "Aqila standing on a rocky beach in Yogyakarta",
        title: "Beyond the Workbench",
        caption:
          "Stepping away from schematics and pull requests to recharge along the southern coast of Yogyakarta.",
        tag: "Personal",
        location: "Gunungkidul",
        objectPosition: "object-[50%_28%]",
      },
    ] satisfies PhotoEntry[],
  },
  experience: [
    {
      id: "subcoordinator-it-tekfer-2026",
      title: "Subcoordinator of IT: Teknik Fair 2026",
      organization: "Fakultas Teknik Universitas Gadjah Mada",
      period: "Aug 2026 to Present",
      location: "Yogyakarta",
      current: true,
      websiteUrl: "https://teknikfair.com/",
      websiteLabel: "teknikfair.com",
      description:
        "Leading the IT subdivision building the Teknik Fair 2026 platform across its public landing page, participant portal, and admin operations dashboard.",
      highlights: [
        "Directing task delegation, design-system implementation, component architecture, and weekly technical reviews across UI/UX and Front-End teams.",
        "Architecting the end-to-end registration flow: Google OAuth authentication, data validation, ticketing, payment tracking, QR check-in, and automated email delivery.",
        "Translating operational requirements from event leadership into scoped technical specifications, sprint priorities, and release timelines.",
      ],
      skills: ["Next.js", "TypeScript", "Google OAuth", "System Design", "Leadership"],
    },
    {
      id: "radian-mathematics-teacher-2025",
      title: "Mathematics Teacher",
      organization: "Radian Edu Solution Yogyakarta",
      period: "Aug 2025 to Present",
      location: "Yogyakarta",
      current: true,
      description:
        "Teaching structured mathematics from elementary through senior high school, including intensive UTBK preparation in Pengetahuan Kuantitatif and Penalaran Matematika.",
      highlights: [
        "Authored 5+ curriculum-aligned lesson plans and syllabi tailored to varying student learning speeds.",
        "Developed custom problem sets and analytical drills to strengthen quantitative reasoning and exam readiness.",
      ],
      skills: ["Quantitative Reasoning", "Curriculum Design", "Public Speaking"],
    },
    {
      id: "pionir-it-2026",
      title: "Staff of IT",
      organization: "PIONIR Gadjah Mada 2026",
      period: "Mar 2026 to Aug 2026",
      location: "Yogyakarta",
      websiteUrl: "https://pionirgadjahmada26.vercel.app/2026",
      websiteLabel: "pionirgadjahmada26.vercel.app/2026",
      description:
        "Engineered responsive front-end interfaces and interactive 3D web experiences for UGM's flagship new-student orientation platform.",
      highlights: [
        "Translated high-fidelity design systems into responsive, cross-browser Next.js and Tailwind CSS applications.",
        "Collaborated closely with backend engineers to integrate frontend views with REST APIs and production server logic.",
        "Built interactive 3D web modules and games powered by WebGL and Three.js.",
      ],
      skills: ["Next.js", "Tailwind CSS", "WebGL", "Three.js"],
    },
    {
      id: "technocorner-frontend-2026",
      title: "Staff of Front-End Developer",
      organization: "Website Development Technocorner 2026",
      period: "Dec 2025 to Jul 2026",
      location: "Yogyakarta",
      websiteUrl: "https://technocorner26-frontend.vercel.app/",
      websiteLabel: "technocorner26-frontend.vercel.app",
      description:
        "Delivered responsive, high-performance event web pages for Technocorner 2026 in collaboration with design and backend teams.",
      highlights: [
        "Implemented reusable UI components from Figma mockups using Next.js and Tailwind CSS.",
        "Tuned layout performance, scalability, and cross-browser compatibility while wiring API-driven flows.",
      ],
      skills: ["Next.js", "Tailwind CSS", "Responsive Architecture"],
    },
    {
      id: "nesco-frontend-2026",
      title: "Staff of Front-End Developer",
      organization: "Website Development NESCO 2026",
      period: "Dec 2025 to Jun 2026",
      location: "Yogyakarta",
      websiteUrl: "https://nescougm2026.vercel.app/",
      websiteLabel: "nescougm2026.vercel.app",
      description:
        "Built and maintained participant-facing web interfaces for the National Electrical Engineering Competition (NESCO 2026).",
      highlights: [
        "Converted UI/UX specifications into clean, maintainable Next.js and Tailwind CSS pages.",
        "Partnered with backend developers to connect client-side interfaces with server APIs and state logic.",
      ],
      skills: ["Next.js", "Tailwind CSS", "API Integration"],
    },
  ] satisfies ResumeEntry[],
  projects: [
    {
      id: "airwatch-desbin",
      name: "Airwatch · Desbin Environmental Telemetry",
      year: "Nov to Dec 2026",
      category: "web-iot",
      kind: "Web & IoT System",
      featured: true,
      image: "/projects/airwatch-preview.png",
      previewType: "browser",
      previewUrl: "airwatch.kresnarrafi.my.id",
      summary:
        "Real-time CO and CO2 air-quality monitoring platform for incinerator work areas, pairing ESP32 RS485 Modbus sensors with a lightweight, self-hosted HTTPS web dashboard.",
      highlights: [
        "Reads CO/CO2 Modbus RTU sensors on ESP32 DevKit V1 with I2C LCD preview, NTP sync, and TLS root-CA verification.",
        "Zero-dependency Node.js + SQLite backend with 5s live polling, 1h to 7d charts, alert logs, simulation mode, and CSV export on VPS HTTPS.",
      ],
      stack: ["ESP32", "Modbus RS485", "Node.js", "SQLite", "HTTPS / Nginx"],
      links: [
        {
          label: "Open Live Dashboard",
          url: "https://airwatch.kresnarrafi.my.id",
          type: "live",
        },
      ],
      statusNote: "Self-hosted VPS (no Vercel)",
    },
    {
      id: "avionics-gcs",
      name: "Avionics Telemetry & Ground Control System",
      year: "Nov 2026",
      category: "hardware-product",
      kind: "Embedded & Desktop",
      featured: true,
      summary:
        "End-to-end rocket avionics telemetry pipeline and cross-platform desktop ground station connecting dual ESP32 boards over LoRa E32 with a Rust/Tauri 2 + React 3D dashboard.",
      highlights: [
        "ESP32 TX samples MPU6050 (100 Hz) and BMP280 (10 Hz) with quaternion filtering, 6-pose NVS calibration, and LoRa E32 bidirectional ACK/command.",
        "Rust (Tauri 2) non-blocking serial backend drives a React + TypeScript UI with Recharts plots, Three.js 3D rocket attitude, and CSV export.",
      ],
      stack: ["ESP32", "C++", "LoRa E32", "Rust", "Tauri 2", "React", "Three.js"],
      links: [
        {
          label: "View on GitHub",
          url: "https://github.com/Raharinda/avionics-gcs",
          type: "github",
        },
      ],
      statusNote: "Desktop & firmware (no Vercel)",
    },
    {
      id: "personal-portfolio-2025",
      name: "Personal Portfolio & LLM Assistant",
      year: "Nov 2025",
      category: "web-iot",
      kind: "Web Application",
      image: "/projects/portfolio-v1.png",
      previewType: "browser",
      previewUrl: "aqilakresnaarrafi.vercel.app",
      summary:
        "Responsive personal portfolio built to present engineering projects and technical profile, paired with a custom PyTorch LLM conversational backend.",
      highlights: [
        "Responsive Next.js + Tailwind CSS portfolio paired with a PyTorch LLM conversational backend.",
        "Deployed on Vercel and expanded into the custom-domain VPS site at www.kresnarrafi.my.id.",
      ],
      stack: ["Next.js", "Tailwind CSS", "PyTorch", "LLM", "TypeScript"],
      links: [
        {
          label: "Open Vercel Deploy",
          url: "https://aqilakresnaarrafi.vercel.app/",
          type: "vercel",
        },
        {
          label: "View on GitHub",
          url: "https://github.com/Aqil4rrafi/Web-Portofolio",
          type: "github",
        },
      ],
    },
    {
      id: "robotics-electronics-intern-2025",
      name: "Robotic Systems PCB & Electrical Architecture",
      year: "Nov 2025",
      category: "hardware-product",
      kind: "Hardware Engineering",
      organization: "Gadjah Mada Robotic Team",
      image: "/projects/pcb-design.jpg",
      previewType: "hardware",
      previewUrl: "KiCad · ESP32-DEVKITC PCB",
      summary:
        "Custom ESP32 power-and-control PCB design, manual fabrication, and electrical wiring integration developed for robotic competition platforms.",
      highlights: [
        "Designed schematics and multi-trace ESP32-DEVKITC PCB layouts in KiCad.",
        "Completed manual heat-transfer etching, drilling, soldering, and robotic power wiring.",
      ],
      stack: ["KiCad", "PCB Design", "ESP32", "Hardware Integration"],
      links: [],
      statusNote: "Hardware build (no public repo or Vercel)",
    },
    {
      id: "ai-posture-monitor-2026",
      name: "Real-Time AI Posture Monitor",
      year: "Sep 2026",
      category: "ai-vision",
      kind: "Computer Vision",
      featured: true,
      summary:
        "Webcam-based computer vision application powered by YOLO11 Pose that evaluates sitting posture continuously and emits actionable ergonomic feedback.",
      highlights: [
        "Tracks shoulder tilt, head offset, and torso inclination with personalized calibration and EMA smoothing.",
        "Scores posture from 0 to 100 (Good / Fair / Bad) and exports JSON session analytics.",
      ],
      stack: ["YOLO11 Pose", "Computer Vision", "Python", "OpenCV"],
      links: [
        {
          label: "View on GitHub",
          url: "https://github.com/Aqil4rrafi/computer-vision",
          type: "github",
        },
      ],
      statusNote: "Python CV app (no Vercel)",
    },
    {
      id: "alzheimers-mil-classification-2026",
      name: "Alzheimer's Disease Classification (MIL)",
      year: "Jul 2026",
      category: "ai-vision",
      kind: "Deep Learning Research",
      featured: true,
      summary:
        "Multiple Instance Learning pipeline classifying dementia stages from multi-slice brain MRI scan bags, earning UGM's contingent slot for GEMASTIK 2026 Data Mining.",
      highlights: [
        "3rd place in UGM internal selection, advancing to represent UGM in GEMASTIK 2026 Data Mining.",
        "ResNet18 feature extractor inside a Multiple Instance Learning pipeline with Roboflow MRI augmentation.",
      ],
      stack: ["PyTorch", "Multiple Instance Learning", "ResNet18", "Roboflow"],
      links: [],
      statusNote: "GEMASTIK 2026 research (no public repo or Vercel)",
    },
    {
      id: "smartwatch-wellness-journey-2024",
      name: "Smartwatch Guardian & WellnessJourney",
      year: "Jun 2024",
      category: "hardware-product",
      kind: "Product & UI/UX Concept",
      summary:
        "Preventive wearable and gamified companion app concept aimed at helping Generation Z monitor hypertension risk factors proactively.",
      highlights: [
        "Wearable concept covering blood pressure, sleep quality, and physical activity monitoring.",
        "Prototyped 3+ health modules and a gamified Wellness Quest retention flow.",
      ],
      stack: ["Product Design", "UI/UX", "Health Tech", "Figma"],
      links: [],
      statusNote: "Design concept (no public repo or Vercel)",
    },
  ] satisfies Project[],
  skills: [
    {
      id: "embedded-iot",
      category: "Embedded & IoT",
      summary: "Firmware, radio telemetry, industrial sensors, and PCB layout.",
      items: ["ESP32", "LoRa E32", "Modbus RS485", "KiCad", "PCB Design", "C++"],
    },
    {
      id: "ai-computer-vision",
      category: "AI & Computer Vision",
      summary: "Deep learning pipelines, pose estimation, and LLM integration.",
      items: [
        "PyTorch",
        "Deep Learning",
        "Computer Vision",
        "YOLO11 Pose",
        "Multiple Instance Learning",
        "ResNet18",
        "Large Language Models",
      ],
    },
    {
      id: "frontend-fullstack",
      category: "Web & Desktop Systems",
      summary: "Modern reactive UIs, 3D WebGL, desktop bridges, and lightweight APIs.",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Three.js / WebGL",
        "Node.js",
        "SQLite",
        "Rust / Tauri 2",
      ],
    },
    {
      id: "design-prototyping",
      category: "Design & Prototyping",
      summary: "Clean interfaces, design systems, and rapid visual prototyping.",
      items: ["Figma", "UI/UX Systems", "Canva", "PicsArt"],
    },
    {
      id: "leadership",
      category: "Leadership & Operations",
      summary: "Coordinating engineering teams, teaching, and technical speaking.",
      items: ["Team Leadership", "Public Speaking", "Event Management", "Teaching"],
      note: "Led a 20-member team serving 150+ event participants.",
    },
    {
      id: "languages",
      category: "Languages",
      summary: "Working proficiency across academic and technical contexts.",
      items: ["Indonesian: Native", "English: TOEFL Prediction 503"],
      note: "Certified via LIA one-year TOEFL preparation program.",
    },
  ] satisfies SkillGroup[],
  education: [
    {
      id: "ugm-electrical-engineering-2025",
      title: "Bachelor of Electrical Engineering",
      organization: "Universitas Gadjah Mada",
      period: "Aug 2025 to Present",
      location: "Yogyakarta, Indonesia",
      current: true,
      description:
        "Undergraduate program in the Department of Electrical and Information Engineering (DTETI FT UGM), focusing on embedded systems, signal processing, and applied machine learning.",
      highlights: [
        "Active in KMTETI FT UGM, campus IT development teams (Teknik Fair, PIONIR, Technocorner, NESCO), and robotics electronics.",
      ],
    },
    {
      id: "lia-toefl-preparation-2023",
      title: "TOEFL Preparation Program",
      organization: "LIA",
      period: "Aug 2023 to Aug 2024",
      location: "Indonesia",
      description:
        "One-year intensive English program covering listening comprehension, structure, reading analysis, and academic writing.",
      highlights: ["Achieved TOEFL Prediction Score of 503."],
    },
  ] satisfies ResumeEntry[],
  achievements: [
    {
      id: "gemastik-2026-ugm-contingent",
      title: "UGM Contingent: GEMASTIK 2026 Data Mining",
      issuer: "Universitas Gadjah Mada Internal Selection",
      year: "Jul 2026",
      badge: "3rd place internal",
      description:
        "Advanced to represent Universitas Gadjah Mada in Data Mining using Multiple Instance Learning on brain MRI scans.",
    },
    {
      id: "paragon-scholarship-2025",
      title: "Grantee of Paragon Scholarship",
      issuer: "Paragon Technology and Innovation",
      year: "Nov 2025",
      badge: "Scholarship",
      thumbnail: "/photos/paragon-lab.jpg",
      description:
        "Awarded for academic excellence, leadership potential, and commitment to community-driven innovation.",
    },
    {
      id: "islamic-youth-festival-dai-third-place-2023",
      title: "3rd Winner: Da'i Competition",
      issuer: "Islamic Youth Festival, STT Nurul Fikri Jakarta",
      year: "Dec 2023",
      badge: "3rd winner",
      description:
        "Recognized for persuasive structure, clarity, and stage delivery in a national youth public speaking competition.",
    },
  ] satisfies Achievement[],
};

export const searchRecords: SearchRecord[] = [
  ...navigation.map((item) => ({
    id: `section-${item.href.slice(1)}`,
    category: "Section" as const,
    label: item.label,
    detail: `Jump to ${item.label}`,
    href: item.href,
    keywords: `${item.label} ${item.index}`,
  })),
  ...portfolio.experience.map((item) => ({
    id: `experience-${item.id}`,
    category: "Experience" as const,
    label: item.title,
    detail: item.organization,
    href: `#experience-${item.id}`,
    keywords: [
      item.title,
      item.organization,
      item.period,
      item.description,
      item.highlights.join(" "),
      item.skills?.join(" "),
      item.websiteLabel,
    ]
      .filter(Boolean)
      .join(" "),
  })),
  ...portfolio.projects.map((item) => ({
    id: `project-${item.id}`,
    category: "Project" as const,
    label: item.name,
    detail: `${item.kind} · ${item.stack.slice(0, 3).join(", ")}`,
    href: `#project-${item.id}`,
    keywords: [
      item.name,
      item.organization,
      item.year,
      item.kind,
      item.summary,
      item.highlights.join(" "),
      item.stack.join(" "),
      item.statusNote,
    ]
      .filter(Boolean)
      .join(" "),
  })),
  ...portfolio.skills.flatMap((group) =>
    group.items.map((skill) => ({
      id: `skill-${group.id}-${toAnchor(skill)}`,
      category: "Skill" as const,
      label: skill,
      detail: group.category,
      href: `#skills`,
      keywords: `${skill} ${group.category} ${group.summary} ${group.note ?? ""}`,
    })),
  ),
  ...portfolio.education.map((item) => ({
    id: `education-${item.id}`,
    category: "Education" as const,
    label: item.title,
    detail: item.organization,
    href: `#education`,
    keywords: [
      item.title,
      item.organization,
      item.period,
      item.location,
      item.description,
    ]
      .filter(Boolean)
      .join(" "),
  })),
  ...portfolio.achievements.map((item) => ({
    id: `achievement-${item.id}`,
    category: "Achievement" as const,
    label: item.title,
    detail: item.issuer,
    href: `#achievements`,
    keywords: `${item.title} ${item.issuer} ${item.year} ${item.badge} ${item.description}`,
  })),
];
