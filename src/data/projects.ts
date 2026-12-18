
export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: string;
  overview: string;
};

export const projects: Project[] = [
  {
    slug: "socialai",
    number: "01",
    title: "SocialAI",
    category: "Software Engineering",
    description:
      "A modular Python application exploring social media content generation and extensible AI integration.",
    technologies: ["Python", "OOP", "Unittest", "Git"],
    status: "In Development",
    overview:
      "SocialAI is being developed as a modular application for generating and managing social media content. Its current implementation includes a command-line interface, template-based content generation, post validation, and an abstract AI-provider interface.",
  },
  {
    slug: "secure-vaults",
    number: "02",
    title: "Secure Vaults",
    category: "Cybersecurity",
    description:
      "An experimental project exploring cryptographic concepts, key derivation, hashing, and authenticated encryption.",
    technologies: ["Python", "Cryptography", "PBKDF2", "AES-GCM"],
    status: "Experimental",
    overview:
      "This project explores foundational cryptographic operations through Python experiments involving data encoding, password-based key derivation, hashing, and authenticated encryption. It is an educational project, not a production-ready password manager.",
  },
  {
    slug: "password-strength-checker",
    number: "03",
    title: "Password Strength Checker",
    category: "Cybersecurity",
    description:
      "A beginner Python application that evaluates password characteristics using string processing and conditional logic.",
    technologies: ["Python", "String Processing", "Conditional Logic"],
    status: "Early Development",
    overview:
      "This project examines basic password characteristics, including length, uppercase letters, lowercase letters, digits, and symbols. It uses a simple scoring system to demonstrate programming fundamentals. Its score should not be treated as a reliable security assessment.",
  },
];
