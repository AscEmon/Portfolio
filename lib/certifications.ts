export interface Certification {
  title: string
  issuer: string
  date: string
  link: string
}

// Shown first: the ones that relate to security and agent engineering.
export const featuredCertifications: Certification[] = [
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    date: "April 2026",
    link: "https://verify.skilljar.com/c/bymr5t53nms9"
  },
  {
    title: "Introduction to Agent Skills",
    issuer: "Anthropic",
    date: "April 2026",
    link: "https://verify.skilljar.com/c/wmwqu3q3agnc"
  },
  {
    title: "Introduction to Subagents",
    issuer: "Anthropic",
    date: "April 2026",
    link: "https://verify.skilljar.com/c/9evbk9h2ziks"
  },
  {
    title: "Unit 1: Foundations of Agents",
    issuer: "Hugging Face",
    date: "March 2025",
    link: "https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/Sayed1699/2025-03-06.png"
  },
  {
    title: "Foundation of Cybersecurity",
    issuer: "Google",
    date: "November 2023",
    link: "https://www.coursera.org/account/accomplishments/verify/U7E7L36XLJQM?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=pdf_header_button&utm_product=course"
  }
]

// Collapsed by default: earlier or introductory courses.
export const moreCertifications: Certification[] = [
  {
    title: "Claude 101",
    issuer: "Anthropic",
    date: "April 2026",
    link: "https://verify.skilljar.com/c/im8wj8iy4qkq"
  },
  {
    title: "Introduction to Claude Cowork",
    issuer: "Anthropic",
    date: "April 2026",
    link: "https://verify.skilljar.com/c/ywhufzei7knu"
  },
  {
    title: "Build Apps with Windsurf’s AI Coding Agents!",
    issuer: "DeepLearning.AI",
    date: "March 2025",
    link: "https://learn.deeplearning.ai/accomplishments/dea26207-b5d7-4835-8604-6446843f6412"
  },
  {
    title: "Introduction to iOS Mobile Application Development",
    issuer: "Meta",
    date: "March 2024",
    link: "https://www.coursera.org/account/accomplishments/verify/RTQPXNUV7DTP?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course"
  },
  {
    title: "Introduction to Flutter Development Using Dart",
    issuer: "The App Brewery",
    date: "May 2020",
    link: "https://drive.google.com/file/d/1H8VSfyoGbaJ7KYdWHsLtpvbPuSienV96/view?pli=1"
  },
  {
    title: "Complete Android App Development Masterclass In Bangla",
    issuer: "MSB Academy",
    date: "April 2020",
    link: "https://drive.google.com/file/d/1uAop0OFC8t6vQOElsWQ7n2_rJlJLg8VV/view"
  },
  {
    title: "Neural Networks and Deep Learning",
    issuer: "Coursera",
    date: "December 2019",
    link: "https://www.coursera.org/account/accomplishments/verify/R68FCJD7E2BR"
  },
  {
    title: "Sequence Models",
    issuer: "Coursera",
    date: "November 2019",
    link: "https://www.coursera.org/account/accomplishments/verify/C67X3DNVUX8A"
  },
  {
    title: "Natural Language Processing in TensorFlow",
    issuer: "Coursera",
    date: "October 2019",
    link: "https://www.coursera.org/account/accomplishments/verify/3YLC22XKMAA7"
  }
]
