import { screens, type AppScreen } from "@/data/screens";

export interface PortfolioProject {
  id: string;
  title: string;
  company?: string;
  category?: string;
  featured?: boolean;
  description: string;
  technologies: string[];
  contributions?: string[];
  scopeNote?: string;
  coverImage?: string;
  coverImageWidth?: number;
  coverImageHeight?: number;
  screens?: AppScreen[];
  githubUrl?: string;
  googlePlayUrl?: string;
  appStoreUrl?: string;
  liveDemoUrl?: string;
}

const projectList: PortfolioProject[] = [
  {
    id: "enterprise-hcm", title: "Enterprise HCM & ERP Mobile Application", company: "Tidal Systems", category: "Enterprise mobile",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.tidal.tidal_ess&pcampaignid=web_share",
    appStoreUrl: "https://apps.apple.com/eg/app/tidal-ess/id6449649961",
    coverImage: "/projects/enterprise-hcm/header.webp", coverImageWidth: 1536, coverImageHeight: 1024,
    description: "Enterprise HCM & ERP application migrated from monolithic setState to Clean Architecture and BLoC/Cubit across 30+ business modules.",
    technologies: ["Flutter", "Dart", "Clean Architecture", "BLoC / Cubit"],
  },
  {
    id: "hospital-ticketing", title: "Hospital Ticketing Display Application", company: "Tidal Systems", category: "Real-time systems",
    liveDemoUrl: "https://newqueweb.tidalsystems.net/",
    coverImage: "/projects/hospital-ticketing/header.webp", coverImageWidth: 1672, coverImageHeight: 941,
    description: "A Flutter app for Android TV boxes that shows live hospital queue calls on screens at clinic doors, waiting halls and the main lobby. Calls arrive over SignalR, the screen never sleeps, and it recovers by itself when the network drops.",
    contributions: [
      "Three live layouts (clinic door, waiting hall, lobby) plus a classic grid, with a large “now serving” stage, recent calls, “please go up” directions and expected wait per clinic.",
      "Real-time calls over SignalR with self-healing reconnection, a visible reconnecting/offline state, and clear error codes (no Wi-Fi, DNS, TCP, TLS, server) for technicians.",
      "Zero-touch setup for new boxes: server discovery, USB stick config, add-by-IP or typed address, then pairing with an 8-digit code and QR.",
      "Bilingual Arabic/English RTL UI with Hijri dates, spoken announcements (text-to-speech) and call chimes, server-controlled flash colours, fonts and row limits.",
      "Built for always-on screens: wake lock, auto-start on boot, remote-friendly navigation and an on-device diagnostics page.",
    ],
    scopeNote: "121 designed screen states in total; the highlights are shown here. Data on the screens is demo data.",
    technologies: ["Flutter", "Dart", "Android TV", "BLoC", "SignalR", "Clean Architecture", "GetIt", "Wake lock", "Text-to-speech", "Arabic / English RTL"],
  },
  {
    id: "aqar", title: "AQAR", category: "Real estate · Mobile & web", featured: true,
    coverImage: "/projects/aqar/header.webp", coverImageWidth: 1774, coverImageHeight: 887,
    description: "A unified real estate mobile and web experience focused on discovering property listings, residential projects, developers, and geographic areas.",
    technologies: ["Flutter / Dart", "Next.js / React", "TypeScript", "Tailwind CSS", "Supabase"],
    scopeNote: "Project scope; production readiness of individual features has not been verified.",
    contributions: ["Property listings, details, and specifications", "Property discovery, search, and filtering", "Residential projects and real estate developers", "Areas and locations", "Cross-platform product experience"],
  },
  {
    id: "streakup", title: "StreakUp", category: "Habit tracking & social productivity", featured: true,
    githubUrl: "https://github.com/abdoelbendary1/streak_up",
    coverImage: "/projects/streakup/header.webp", coverImageWidth: 1672, coverImageHeight: 941,
    description: "A mobile application focused on building consistent habits, tracking daily progress and streaks, connecting with friends, and participating in private habit challenges.",
    technologies: ["Flutter", "Dart", "BLoC / Cubit", "Supabase"],
    scopeNote: "Project scope; production readiness of individual features has not been verified.",
    contributions: ["Habit management and daily check-ins", "Streak tracking", "Social challenges and friends", "Authentication and user sessions", "Offline and synchronization-oriented architecture"],
  },
  {
    id: "cafe-pos", title: "Enterprise Café POS & Floor Management Engine", category: "Independent system", featured: true,
    githubUrl: "https://github.com/abdoelbendary1/captin_order",
    coverImage: "/projects/cafe-pos/header.webp", coverImageWidth: 1672, coverImageHeight: 941,
    description: "An enterprise POS system with local-first order lifecycles, granular role-based access, and direct LAN thermal printer communication.",
    technologies: ["Flutter", "Dart", "BLoC", "Fpdart (ROP)", "Freezed", "Injectable", "GoRouter Builder", "Raw TCP/IP Sockets"],
    contributions: ["Engineered an enterprise POS system with 3 core subsystems (printing, order management, access control) using Clean Architecture and Railway Oriented Programming (fpdart Either) for deterministic error handling.", "Developed LAN thermal printer communication using asynchronous raw TCP/IP socket streams and ESC/POS byte-protocol serialization.", "Built a local-first transactional state machine managing atomic multi-stage order lifecycles with granular Role-Based Access Control (RBAC)."],
  },
  {
    id: "tidal-activator", title: "TidalActivator", company: "Tidal Systems", category: "Licensing & activation",
    coverImage: "/projects/tidal-activator/header.webp", coverImageWidth: 1672, coverImageHeight: 941,
    description: "Mobile application for licensing and activation, using App/Universal Links and OAuth2 Bearer tokens for one-click license activation.",
    technologies: ["Flutter", "Deep Linking", "OAuth2"],
  },
  {
    id: "go-bite", title: "Go Bite", category: "Food ordering & delivery",
    githubUrl: "https://github.com/FAD-Community/fad-team09-Restaurant-app",
    coverImage: "/projects/go-bite/header.webp", coverImageWidth: 1774, coverImageHeight: 887,
    description: "A food ordering mobile app experience covering restaurant discovery, menus, checkout, and order tracking.",
    technologies: [],
  },
  {
    id: "biometric-2fa", title: "Administrative Biometric 2FA System", company: "Tidal Systems", category: "Security & authentication",
    coverImage: "/projects/biometric-2fa/header.webp", coverImageWidth: 1145, coverImageHeight: 1374,
    description: "Administrative security solution using biometric authentication, local_auth, and QR-to-OTP cryptographic validation handshakes.",
    technologies: ["Flutter", "local_auth", "Biometric 2FA", "QR-to-OTP"],
  },
];

export const projects: PortfolioProject[] = projectList.map((p) => ({ ...p, screens: screens[p.id] ?? [] }));
