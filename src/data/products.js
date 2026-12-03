import { assetUrl } from '../lib/assetUrl';

export const products = [
  {
    id: "billing-software",
    title: "Billing Software",
    image: assetUrl("/products/billing-software.webp"),
    subtitle: "Smart Billing & Business Management",

    description:
      "A complete billing solution designed to simplify sales, invoicing, inventory, customer management, and day-to-day business operations from one powerful platform.",

    features: [
      "Fast Invoice & POS Billing",
      "Offline & Online Billing Support",
      "Real-Time Inventory Management",
      "Customer & Sales Management"
    ],

    stats: [
      { label: "Billing Speed", value: "1.2s" },
      { label: "System Uptime", value: "99.9%" },
      { label: "Business Ready", value: "24/7" }
    ],

    mockupType: "billing"
  },

  {
    id: "crm",
    title: "CRM",
    image: assetUrl("/products/crm.webp"),
    subtitle: "Business Automation Platform",

    description:
      "A centralized CRM platform that helps businesses manage leads, customers, sales pipelines, follow-ups, projects, and business activities with greater visibility and control.",

    features: [
      "Lead & Customer Management",
      "Sales Pipeline Tracking",
      "Automated Follow-Ups & Tasks",
      "Real-Time Business Dashboard"
    ],

    stats: [
      { label: "Lead Tracking", value: "100%" },
      { label: "Faster Follow-Up", value: "3×" },
      { label: "Business Visibility", value: "24/7" }
    ],

    mockupType: "crm"
  },

  {
    id: "quick-scanner",
    title: "Quick Scanner",
    image: assetUrl("/products/QR-scanner.webp"),
    subtitle: "Contactless Ordering & QR Solution",

    description:
      "A fast and convenient QR-based solution that lets customers instantly access menus, products, services, and ordering options without waiting for traditional processes.",

    features: [
      "Instant QR Code Access",
      "Contactless Ordering Experience",
      "Mobile-Friendly Customer Interface",
      "Real-Time Order Management"
    ],

    stats: [
      { label: "Scan Time", value: "< 1s" },
      { label: "Contactless", value: "100%" },
      { label: "Mobile Ready", value: "24/7" }
    ],

    mockupType: "scanner"
  },
  {
    id: "erp",
    title: "NPT ERP",
    image: assetUrl("/products/erp.jpeg"),
    subtitle: "Enterprise Resource Planning",

    description:
      "A comprehensive ERP solution developed for efficient business operations.",

    features: [
      "Instant QR Code Access",
      "Contactless Ordering Experience",
      "Mobile-Friendly Customer Interface",
      "Real-Time Order Management"
    ],

    mockupType: "scanner"
  },
];