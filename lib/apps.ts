// Selected shipped apps and open-source packages. Counts here are plain facts only.
export interface AppEntry {
  title: string
  category: string
  year: string
  description: string
  tech: string[]
  link: string
  highlight?: string
}

export const apps: AppEntry[] = [
  {
    title: "Sumo Restaurants",
    category: "Enterprise",
    year: "2025",
    description: "Restaurant ordering app with SQLite-based offline support, cash point integration, gift cards, and seamless food ordering experience.",
    tech: [
      "Flutter",
      "SQLite",
      "Gift Cards",
      "POS"
    ],
    link: "https://apps.apple.com/us/app/sumo-restaurants/id6504637498"
  },
  {
    title: "myBKB app",
    category: "FinTech",
    year: "2025",
    description: "Secure mobile banking application with biometric authentication, transaction history, and seamless API integration.",
    tech: [
      "Flutter",
      "Firebase",
      "API Integration"
    ],
    link: "https://apps.apple.com/us/app/mybkb-app/id6739765439"
  },
  {
    title: "Othership Visitor Management",
    category: "Enterprise",
    year: "2024",
    description: "Comprehensive and customizable visitor management solution that simplifies visitor check-ins and enhances security.",
    tech: [
      "Flutter",
      "Bloc",
      "KIOSK",
      "Real-time"
    ],
    link: "https://apps.apple.com/us/app/othership-room-display/id6479629590"
  },
  {
    title: "Othership Room Display",
    category: "Enterprise",
    year: "2024",
    description: "KIOSK application developed with Bloc for managing meeting room schedules and display systems on tablets and iPads.",
    tech: [
      "Flutter",
      "Flutter Bloc",
      "KIOSK",
      "iPad"
    ],
    link: "https://apps.apple.com/us/app/othership-room-display/id6479629590"
  },
  {
    title: "Disaster Alert for BD",
    category: "Utility",
    year: "2024",
    description: "Automates disaster management — weather updates, early warnings, shelter landmarks, fire services, medical service, emergency camps, and emergency SMS to relatives.",
    tech: [
      "SwiftUI",
      "CoreData",
      "API Integration"
    ],
    link: "https://apps.apple.com/us/app/disaster-alert-for-bd/id6743391177"
  },
  {
    title: "BDTax",
    category: "Government",
    year: "2024",
    description: "Online tax filing service allowing users to upload tax documents, with consultant-prepared returns and acknowledgment slips via email and courier.",
    tech: [
      "Flutter",
      "Government API",
      "PDF Generation"
    ],
    link: "https://apps.apple.com/us/app/bdtax-tax-return-online-bd/id6444408079",
    highlight: "50K+ taxpayers served"
  },
  {
    title: "BDHonda+",
    category: "Utility",
    year: "2024",
    description: "All-in-one platform for Bangladeshi Honda bikers — nearby dealers, maintenance guidelines, spare parts info, and safety rules.",
    tech: [
      "Flutter",
      "Firebase",
      "API Integration"
    ],
    link: "https://play.google.com/store/apps/details?id=com.sslwireless.bdhondaPlus&hl=en"
  },
  {
    title: "Othership Workplace Scheduler",
    category: "Enterprise",
    year: "2023",
    description: "Enterprise-grade booking and scheduling platform for meeting rooms, desks, and workspaces with real-time availability.",
    tech: [
      "Flutter",
      "Riverpod",
      "REST API",
      "Firebase"
    ],
    link: "https://apps.apple.com/us/app/othership-workplace-scheduler/id6449196566"
  },
  {
    title: "BASIC Bank App (Magpie)",
    category: "FinTech",
    year: "2023",
    description: "Secure mobile banking application with biometric authentication, transaction history, and seamless API integration.",
    tech: [
      "Flutter",
      "Security",
      "REST API",
      "Biometrics"
    ],
    link: "https://apps.apple.com/us/app/magpie-app/id6449897818"
  },
  {
    title: "Ecosuponno",
    category: "E-Commerce",
    year: "2023",
    description: "E-commerce application built with GraphQL and GetX for a seamless online shopping experience.",
    tech: [
      "Flutter",
      "GraphQL",
      "GetX"
    ],
    link: "https://play.google.com/store/apps/details?id=com.sslwireless.ecosuponno"
  },
  {
    title: "Pay By Link (PBL)",
    category: "FinTech",
    year: "2023",
    description: "Seamless payment link generation and processing app built with Riverpod state management.",
    tech: [
      "Flutter",
      "Riverpod",
      "Payment Integration"
    ],
    link: "https://play.google.com/store/apps/details?id=com.sslwireless.paybylink&hl=en_GB"
  },
  {
    title: "Desco Utility App",
    category: "Utility",
    year: "2022",
    description: "Utility service application for electricity bill payments, account management, and usage tracking.",
    tech: [
      "Flutter",
      "Riverpod",
      "Payment Integration"
    ],
    link: "https://apps.apple.com/us/app/desco/id1196216622",
    highlight: "20K+ downloads"
  },
  {
    title: "Akij Cement CRM",
    category: "Enterprise",
    year: "2022",
    description: "CRM application with polished UI, enhancing client interactions and productivity for Akij Cement.",
    tech: [
      "Flutter",
      "GetX",
      "CRM",
      "UI/UX"
    ],
    link: "https://apps.apple.com/us/app/akij-cement-crm/id6446422360"
  },
  {
    title: "BOnline for Merchants",
    category: "FinTech",
    year: "2022",
    description: "Merchant management app enabling live transaction tracking, order management, and customer insights.",
    tech: [
      "Flutter",
      "Riverpod",
      "Analytics"
    ],
    link: "https://apps.apple.com/us/app/bonline-for-merchants/id6444676928"
  },
  {
    title: "Rebella (ARFace App)",
    category: "AR/VR",
    year: "2022",
    description: "Augmented reality-based face detection application for Android and iOS platforms.",
    tech: [
      "Flutter",
      "AR",
      "Face Detection",
      "Camera"
    ],
    link: "https://apps.apple.com/us/app/rebella/id6444242093"
  },
  {
    title: "B71",
    category: "E-Commerce",
    year: "2021",
    description: "E-commerce application built with GraphQL and GetX for the B71 cricket brand, associated with SSL Wireless.",
    tech: [
      "Flutter",
      "GraphQL",
      "GetX"
    ],
    link: ""
  },
  {
    title: "Employee Buddy",
    category: "Enterprise",
    year: "2021",
    description: "Employee management application available on Android and iOS to enhance team collaboration.",
    tech: [
      "Flutter",
      "Riverpod",
      "Team Management"
    ],
    link: "https://apps.apple.com/us/app/employee-buddy/id1517212760"
  },
  {
    title: "Rukon",
    category: "Enterprise",
    year: "2021",
    description: "Client-based Flutter application built with GetX state management, associated with SSL Wireless.",
    tech: [
      "Flutter",
      "GetX",
      "REST API"
    ],
    link: ""
  },
  {
    title: "Sohooze Kinun",
    category: "E-Commerce",
    year: "2020",
    description: "E-commerce app developed using Flutter with Provider state management during early career at Ringersoft Limited.",
    tech: [
      "Flutter",
      "Provider",
      "E-Commerce"
    ],
    link: "https://play.google.com/store/apps/details?id=com.ringersoft.sohoozekinun"
  }
]

export const packages: AppEntry[] = [
  {
    title: "Autosafe_json",
    category: "Open Source",
    year: "2025",
    description: "Dart package that prevents app crashes caused by complex or inconsistent JSON responses. Confidently handle any backend response — lists, maps, nulls, or type mismatches — without extra code.",
    tech: [
      "Dart",
      "JSON Parsing",
      "Flutter Plugin"
    ],
    link: "https://pub.dev/packages/autosafe_json"
  },
  {
    title: "Biometric Callback",
    category: "Open Source",
    year: "2023",
    description: "Open-source Flutter package for handling biometric authentication callbacks across Android and iOS platforms.",
    tech: [
      "Dart",
      "Flutter",
      "Biometrics"
    ],
    link: "https://pub.dev/packages/biometric_callback"
  },
  {
    title: "Flutter_sslcommerz",
    category: "Open Source",
    year: "2021",
    description: "Open-source Flutter payment gateway SDK published on pub.dev, enabling secure SSLCommerz payment processing for Android and iOS.",
    tech: [
      "Flutter",
      "Dart",
      "Payment Gateway",
      "Dart Package"
    ],
    link: "https://pub.dev/packages/flutter_sslcommerz",
    highlight: "500+ pub.dev downloads"
  },
  {
    title: "SSL_CLI",
    category: "DevTools",
    year: "2021",
    description: "Command-line tool for automating Flutter project setup, module generation, and APK delivery via Telegram bot.",
    tech: [
      "Dart",
      "CLI",
      "Automation",
      "Telegram Bot"
    ],
    link: "https://pub.dev/packages/ssl_cli"
  }
]
