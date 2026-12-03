import { assetUrl } from '../lib/assetUrl';

export const appSolutions = [
  {
    id: "army-project",
    name: "Army Project",
    tagline: "Tactical Defense & Personnel Management",
    category: "DEFENSE TECH & OPERATIONS",
    description: "Secure, field-tested mobile interface designed for military command telemetry, mission personnel allocation, and encrypted tactical communications.",
    image: assetUrl("/Apps/army-optimized.webp"),
    platform: "iOS / Android / Ruggedized Tablet",
    accentColor: "#2563EB",
    specs: ["End-to-End Military Encryption", "Zero-Trust Device Binding", "Offline Peer Mesh Sync"],
    metric: "0 Compromises"
  },
  {
    id: "krp-mini-app",
    name: "KRP Mini App",
    tagline: "Credit Scoring & Management",
    category: "FINTECH & MICRO-SERVICES",
    description: "An ultra-lightweight, zero-bloat mobile banking experience optimized for rapid biometric authentication and micro-loan disbursements under variable bandwidth.",
    image: assetUrl("/Apps/krp-optimized.webp"),
    platform: "Cross-Platform PWA / Android",
    accentColor: "#60A5FA",
    specs: ["Instant Biometric Auth", "Ultra-Low Data Footprint (< 4MB)", "Multi-Regional Language Engine"],
    metric: "2.4M+ Transacted"
  },
  {
    id: "nkm-application",
    name: "NKM Application",
    tagline: "Industrial Workforce & Enterprise Routing",
    category: "WORKFORCE LOGISTICS",
    description: "Comprehensive mobile operations management suite coordinating hundreds of field technicians, job ticketing, on-site safety audits, and automated dispatch.",
    image: assetUrl("/Apps/nkm-optimized.webp"),
    platform: "Native iOS & Android",
    accentColor: "#0EA5E9",
    specs: ["Real-Time GPS Fleet Tracking", "Automated Job Dispatch Algorithm", "Offline Digital Signature & Photo Audit"],
    metric: "45% Dispatch Boost"
  },
  {
    id: "rightup-store",
    name: "RightUp Store",
    tagline: "Omnichannel Direct-to-Consumer Engine",
    category: "COMMERCE APPLICATION",
    description: "A powerful enterprise task management solution designed to streamline team collaboration, automate task allocation, monitor real-time execution, and deliver actionable productivity insights across every level of your organization.",
    image: assetUrl("/Apps/rightup.png"),
    platform: "Flutter High-Performance Engine",
    accentColor: "#38BDF8",
    specs: ["Sub-50ms Screen Transitions", "Apple Pay & Google Pay Native", "Push Re-Engagement Intelligence"],
    metric: "68% Retention Rate"
  }
];

