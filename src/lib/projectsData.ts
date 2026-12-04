export type ProjectCategory = "all" | "public" | "academic" | "concept";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  status: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
  sourceNote: string;
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: "github-project-hunter",
    title: "GitHub Project Hunter",
    category: "public",
    status: "Public prototype",
    description:
      "A Python and Streamlit prototype for discovering public GitHub repositories. The public tree includes UI, API client, scoring, cache, and export code, but imports referenced by the app are missing, so a complete runnable flow is not verified.",
    highlights: [
      "GitHub API client and repository scoring modules are present",
      "CSV, JSON, and Markdown export code is present",
      "The app references models, search_engine, and storage modules not present in the public tree"
    ],
    technologies: ["Python", "Streamlit", "GitHub REST API"],
    githubUrl: "https://github.com/MAHMOUD-BENEDDINE/github-project-hunter",
    sourceNote: "The README is brief. Source files were inspected; missing imports mean end-to-end execution has not been confirmed."
  },
  {
    id: "nfa-based-lexical-analyzer",
    title: "NFA-Based Lexical Analyzer",
    category: "public",
    status: "Published",
    description:
      "A Python compiler-course exercise that builds a non-deterministic finite automaton to recognize lexical tokens.",
    highlights: [
      "Uses epsilon transitions to connect token recognizers",
      "Recognizes identifiers, numbers, operators, separators, and comments",
      "Reports invalid input and summarizes recognized tokens"
    ],
    technologies: ["Python", "Finite Automata", "Compiler Design"],
    githubUrl: "https://github.com/MAHMOUD-BENEDDINE/nfa-based-lexical-analyzer",
    sourceNote: "Summary checked against the public README and TP1.py."
  },
  {
    id: "python-lexical-analyzer",
    title: "Python Lexical Analyzer",
    category: "public",
    status: "Published",
    description:
      "A Python lexer exercise using regular expressions to split source text into token categories and identify invalid characters.",
    highlights: [
      "Recognizes keywords, identifiers, numbers, operators, and separators",
      "Skips whitespace and comments",
      "Reports lexical errors and token counts"
    ],
    technologies: ["Python", "Regular Expressions", "Compiler Design"],
    githubUrl: "https://github.com/MAHMOUD-BENEDDINE/python-lexical-analyzer",
    sourceNote: "Summary checked against the public README and TP0.py."
  },
  {
    id: "pharmacy-management-system",
    title: "Pharmacy Management System",
    category: "academic",
    status: "Academic project",
    description:
      "A Java desktop application for pharmacy operations. The supplied project description covers product, employee, supplier, and sales management.",
    highlights: [
      "Java Swing interfaces built with NetBeans GUI Builder",
      "Local data persistence using Java serialization files"
    ],
    technologies: ["Java", "Swing", "NetBeans", "Apache Ant", "Serialization"],
    sourceNote: "No public repository is linked; details are from the project brief."
  },
  {
    id: "stock-management-system",
    title: "Stock Management System",
    category: "academic",
    status: "Academic project",
    description:
      "A Java application for inventory, product organization, and stock operations.",
    highlights: ["Inventory management", "Product organization", "Stock operations"],
    technologies: ["Java", "Database Technologies"],
    sourceNote: "No public repository is linked; details are from the project brief."
  },
  {
    id: "simplex-api",
    title: "SimplexAPI",
    category: "academic",
    status: "Academic project",
    description:
      "A Java project exploring the Simplex method for linear programming and mathematical optimization.",
    highlights: [
      "Package: com.mahmoud.simplex",
      "The brief identifies Apache Commons Math 3.6.1 and an Apache Ant / NetBeans setup"
    ],
    technologies: ["Java", "Apache Ant", "NetBeans", "Apache Commons Math 3.6.1"],
    sourceNote: "No public repository is linked; details are from the project brief."
  },
  {
    id: "oracle-intervention-management",
    title: "Oracle Intervention Management",
    category: "academic",
    status: "Academic database project",
    description:
      "An Oracle SQL database exercise for managing vehicle interventions, with the relational entities listed in the supplied brief.",
    highlights: [
      "Entities include MARQUE, MODELE, CLIENT, EMPLOYE, VEHICULE, INTERVENTIONS, and INTERVENANTS",
      "Course topics include tablespaces, database users, LDD, LMD, LCD, and LID"
    ],
    technologies: ["Oracle Database", "SQL", "Relational Modeling"],
    sourceNote: "No public repository is linked; details are from the project brief."
  },
  {
    id: "lanchat",
    title: "LanChat",
    category: "academic",
    status: "Academic project",
    description:
      "A client-server communication application. The supplied project description identifies TCP communication, UDP discovery, multithreading, and file sharing.",
    highlights: ["TCP", "UDP", "Multithreading", "File sharing"],
    technologies: ["Java", "JavaFX", "TCP Sockets", "UDP"],
    sourceNote: "No repository in the public GitHub profile matches this project; details are from the project brief."
  },
  {
    id: "flutter-course-management",
    title: "Flutter Course Management Application",
    category: "academic",
    status: "Coursework / learning project",
    description:
      "A Flutter and Dart learning project covering mobile application structure, state management, data handling, and form validation.",
    highlights: ["Provider, BLoC, and setState", "JSON parsing", "SharedPreferences", "Form validation"],
    technologies: ["Flutter", "Dart"],
    sourceNote: "No public repository is linked; details are from the project brief."
  },
  {
    id: "rustor-cli",
    title: "Rustor",
    category: "concept",
    status: "Not published",
    description:
      "A proposed Rust command-line file organizer. The public repository currently has no source files or README, so implementation details are not presented as completed work.",
    highlights: ["The brief proposes scanner, classifier, organizer, undo, and logger modules."],
    technologies: ["Rust", "CLI Design"],
    githubUrl: "https://github.com/MAHMOUD-BENEDDINE/rustor-cli",
    sourceNote: "Concept from the project brief; the linked public repository is currently empty."
  },
  {
    id: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    category: "concept",
    status: "Concept",
    description:
      "A project concept for analyzing résumés and extracting useful information with AI techniques.",
    highlights: ["No models, datasets, algorithms, or implementation are claimed."],
    technologies: ["Artificial Intelligence (concept)"],
    sourceNote: "Concept only; no implementation details were supplied."
  },
  {
    id: "potato-harvest-sales",
    title: "Potato Harvest Sales Management",
    category: "concept",
    status: "Concept",
    description:
      "An application concept for organizing potato harvest sales and agricultural business operations.",
    highlights: ["Proposed scope: harvest records, quantities, sales, customer information, and sales tracking."],
    technologies: ["Android development (proposed)"],
    sourceNote: "Concept only; proposed scope is separated from implemented functionality."
  },
  {
    id: "roadmap-tracker",
    title: "Roadmap Tracker",
    category: "concept",
    status: "Concept",
    description:
      "A web application concept for organizing learning roadmaps and tracking progress toward technical and educational objectives.",
    highlights: ["Planned focus: REST APIs, backend/frontend integration, database design, and progress tracking."],
    technologies: ["Spring Boot (planned)", "React (planned)", "PostgreSQL (planned)"],
    sourceNote: "Concept only; the listed stack is planned, not a claim of an implemented application."
  }
];
