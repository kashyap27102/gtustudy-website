import { GTU_SYLLABUS_CONFIG } from "./gtu-syllabus-config";
import { CATEGORY_COLORS } from "./colors";

export interface PaperSolution {
  id: string;
  title: string;
  description: string;
  subject: {
    code: string;
    name: string;
  };
  branch: string;
  semester: number;
  examType: "summer" | "winter";
  year: number;
  questionPaperUrl?: string;
  solutionUrl?: string;
  videoSolutionUrl?: string;
  author?: string;
  contributor: string;
  language: string;
  format: "pdf" | "doc" | "video" | "web";
  fileSize?: string;
  pageCount?: number;
  rating: number;
  downloadCount: number;
  viewCount: number;
  uploadDate: string;
  lastUpdated: string;
  tags: string[];
  difficulty: "easy" | "medium" | "hard";
  completionTime?: string; // estimated time to solve
  topics: string[];
  isVerified: boolean;
  hasVideoSolution: boolean;
  hasStepBySolution: boolean;
  marksDistribution?: {
    section: string;
    marks: number;
    questions: number;
  }[];
}

export interface SolutionCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  count: number;
}

export const SOLUTION_CATEGORIES: SolutionCategory[] = [
  {
    id: "written",
    name: "Written Solutions",
    description: "Detailed written solutions with steps",
    icon: "✍️",
    color: CATEGORY_COLORS.written.bg,
    count: 0,
  },
  {
    id: "video",
    name: "Video Solutions",
    description: "Video explanations and solutions",
    icon: "🎬",
    color: CATEGORY_COLORS.video.bg,
    count: 0,
  },
  {
    id: "stepbystep",
    name: "Step-by-Step",
    description: "Detailed step-by-step solutions",
    icon: "🔢",
    color: CATEGORY_COLORS.stepbystep.bg,
    count: 0,
  },
  {
    id: "quick",
    name: "Quick Solutions",
    description: "Quick reference solutions",
    icon: "⚡",
    color: CATEGORY_COLORS.quick.bg,
    count: 0,
  },
];

// Sample paper solutions data
export const PAPER_SOLUTIONS_DATA: PaperSolution[] = [
  // Computer Engineering Solutions
  {
    id: "ce-sol-1",
    title: "Data Structures - Winter 2024 Complete Solutions",
    description:
      "Comprehensive solutions for all questions with detailed explanations",
    subject: { code: "CS-201", name: "Data Structures" },
    branch: "computer",
    semester: 3,
    examType: "winter",
    year: 2024,
    contributor: "Prof. Amit Sharma",
    language: "English",
    format: "pdf",
    fileSize: "12.5 MB",
    pageCount: 45,
    rating: 4.8,
    downloadCount: 2850,
    viewCount: 8420,
    uploadDate: "2024-01-20",
    lastUpdated: "2024-01-25",
    tags: [
      "data-structures",
      "algorithms",
      "winter-2024",
      "complete-solutions",
    ],
    difficulty: "medium",
    completionTime: "3 hours",
    topics: ["Arrays", "Linked Lists", "Stacks", "Queues", "Trees", "Graphs"],
    isVerified: true,
    hasVideoSolution: true,
    hasStepBySolution: true,
    marksDistribution: [
      { section: "Section A (MCQ)", marks: 20, questions: 10 },
      { section: "Section B (Short Answer)", marks: 30, questions: 6 },
      { section: "Section C (Long Answer)", marks: 50, questions: 4 },
    ],
  },
  {
    id: "ce-sol-2",
    title: "OOP with Java - Summer 2024 Solutions",
    description: "Step-by-step solutions with code examples and explanations",
    subject: { code: "CS-203", name: "Object Oriented Programming" },
    branch: "computer",
    semester: 3,
    examType: "summer",
    year: 2024,
    contributor: "Dr. Priya Patel",
    language: "English",
    format: "pdf",
    fileSize: "8.7 MB",
    pageCount: 32,
    rating: 4.6,
    downloadCount: 1920,
    viewCount: 5230,
    uploadDate: "2024-07-15",
    lastUpdated: "2024-07-20",
    tags: ["oop", "java", "programming", "summer-2024"],
    difficulty: "easy",
    completionTime: "2.5 hours",
    topics: [
      "Classes",
      "Objects",
      "Inheritance",
      "Polymorphism",
      "Abstraction",
      "Encapsulation",
    ],
    isVerified: true,
    hasVideoSolution: false,
    hasStepBySolution: true,
    marksDistribution: [
      { section: "Section A (MCQ)", marks: 20, questions: 10 },
      { section: "Section B (Programming)", marks: 40, questions: 4 },
      { section: "Section C (Theory)", marks: 40, questions: 4 },
    ],
  },
  {
    id: "ce-sol-3",
    title: "Database Management - Winter 2023 Solutions",
    description: "Complete solutions with SQL queries and database design",
    subject: { code: "CS-301", name: "Database Management Systems" },
    branch: "computer",
    semester: 5,
    examType: "winter",
    year: 2023,
    contributor: "Prof. Rajesh Kumar",
    language: "English",
    format: "pdf",
    fileSize: "15.2 MB",
    pageCount: 52,
    rating: 4.9,
    downloadCount: 3420,
    viewCount: 12300,
    uploadDate: "2023-12-28",
    lastUpdated: "2024-01-05",
    tags: ["database", "sql", "dbms", "winter-2023", "queries"],
    difficulty: "hard",
    completionTime: "4 hours",
    topics: [
      "SQL Queries",
      "Normalization",
      "ER Diagrams",
      "Transactions",
      "Indexing",
    ],
    isVerified: true,
    hasVideoSolution: true,
    hasStepBySolution: true,
    marksDistribution: [
      { section: "Section A (Theory)", marks: 30, questions: 6 },
      { section: "Section B (SQL)", marks: 40, questions: 5 },
      { section: "Section C (Design)", marks: 30, questions: 3 },
    ],
  },
  {
    id: "ce-sol-4",
    title: "Computer Networks - Summer 2024 Video Solutions",
    description: "Video solutions explaining networking concepts and problems",
    subject: { code: "CS-304", name: "Computer Networks" },
    branch: "computer",
    semester: 4,
    examType: "summer",
    year: 2024,
    contributor: "Tech Solutions Team",
    language: "English",
    format: "video",
    fileSize: "850 MB",
    rating: 4.7,
    downloadCount: 1680,
    viewCount: 4250,
    uploadDate: "2024-08-01",
    lastUpdated: "2024-08-01",
    tags: ["networking", "protocols", "video-solutions", "summer-2024"],
    difficulty: "medium",
    completionTime: "3.5 hours",
    topics: ["OSI Model", "TCP/IP", "Routing", "Switching", "Network Security"],
    isVerified: true,
    hasVideoSolution: true,
    hasStepBySolution: false,
    marksDistribution: [
      { section: "Section A (Concepts)", marks: 35, questions: 7 },
      { section: "Section B (Protocols)", marks: 35, questions: 5 },
      { section: "Section C (Practical)", marks: 30, questions: 3 },
    ],
  },
  {
    id: "ce-sol-5",
    title: "Software Engineering - Winter 2024 Complete Solutions",
    description:
      "Comprehensive solutions covering SDLC, testing, and project management",
    subject: { code: "CS-401", name: "Software Engineering" },
    branch: "computer",
    semester: 7,
    examType: "winter",
    year: 2024,
    contributor: "Dr. Software Solutions",
    language: "English",
    format: "pdf",
    fileSize: "16.8 MB",
    pageCount: 68,
    rating: 4.7,
    downloadCount: 2450,
    viewCount: 7200,
    uploadDate: "2024-01-30",
    lastUpdated: "2024-02-05",
    tags: ["software-engineering", "sdlc", "testing", "winter-2024"],
    difficulty: "medium",
    completionTime: "3.5 hours",
    topics: [
      "SDLC Models",
      "Requirements Engineering",
      "Testing",
      "Project Management",
    ],
    isVerified: true,
    hasVideoSolution: false,
    hasStepBySolution: true,
    marksDistribution: [
      { section: "Section A (Theory)", marks: 30, questions: 6 },
      { section: "Section B (Case Studies)", marks: 40, questions: 4 },
      { section: "Section C (Project)", marks: 30, questions: 2 },
    ],
  },
  {
    id: "ce-sol-6",
    title: "Artificial Intelligence - Summer 2024 Video Solutions",
    description:
      "Video explanations for AI algorithms and problem-solving techniques",
    subject: { code: "CS-501", name: "Artificial Intelligence" },
    branch: "computer",
    semester: 8,
    examType: "summer",
    year: 2024,
    contributor: "AI Solutions Academy",
    language: "English",
    format: "video",
    fileSize: "1.1 GB",
    rating: 4.9,
    downloadCount: 3100,
    viewCount: 8900,
    uploadDate: "2024-08-10",
    lastUpdated: "2024-08-10",
    tags: ["ai", "machine-learning", "algorithms", "summer-2024"],
    difficulty: "hard",
    completionTime: "4 hours",
    topics: [
      "Search Algorithms",
      "Machine Learning",
      "Neural Networks",
      "Expert Systems",
    ],
    isVerified: true,
    hasVideoSolution: true,
    hasStepBySolution: false,
    marksDistribution: [
      { section: "Section A (Algorithms)", marks: 40, questions: 6 },
      { section: "Section B (ML)", marks: 35, questions: 4 },
      { section: "Section C (Applications)", marks: 25, questions: 3 },
    ],
  },

  // Mechanical Engineering Solutions
  {
    id: "me-sol-1",
    title: "Thermodynamics - Winter 2024 Solutions",
    description: "Complete solutions with thermodynamic cycle analysis",
    subject: { code: "ME-201", name: "Thermodynamics" },
    branch: "mechanical",
    semester: 3,
    examType: "winter",
    year: 2024,
    contributor: "Dr. Vikram Singh",
    language: "English",
    format: "pdf",
    fileSize: "18.5 MB",
    pageCount: 65,
    rating: 4.5,
    downloadCount: 1450,
    viewCount: 3200,
    uploadDate: "2024-01-25",
    lastUpdated: "2024-02-01",
    tags: ["thermodynamics", "heat", "cycles", "winter-2024"],
    difficulty: "hard",
    completionTime: "4 hours",
    topics: [
      "First Law",
      "Second Law",
      "Entropy",
      "Heat Engines",
      "Refrigeration",
    ],
    isVerified: true,
    hasVideoSolution: false,
    hasStepBySolution: true,
    marksDistribution: [
      { section: "Section A (Theory)", marks: 25, questions: 5 },
      { section: "Section B (Problems)", marks: 50, questions: 6 },
      { section: "Section C (Analysis)", marks: 25, questions: 2 },
    ],
  },
  {
    id: "me-sol-2",
    title: "Machine Design - Summer 2024 Solutions",
    description: "Design problems with detailed calculations and drawings",
    subject: { code: "ME-301", name: "Machine Design" },
    branch: "mechanical",
    semester: 5,
    examType: "summer",
    year: 2024,
    contributor: "Prof. Anita Joshi",
    language: "English",
    format: "pdf",
    fileSize: "22.3 MB",
    pageCount: 78,
    rating: 4.4,
    downloadCount: 980,
    viewCount: 2100,
    uploadDate: "2024-07-20",
    lastUpdated: "2024-07-25",
    tags: ["machine-design", "mechanical", "design", "summer-2024"],
    difficulty: "hard",
    completionTime: "4.5 hours",
    topics: [
      "Shaft Design",
      "Bearing Selection",
      "Gear Design",
      "Spring Design",
    ],
    isVerified: true,
    hasVideoSolution: false,
    hasStepBySolution: true,
    marksDistribution: [
      { section: "Section A (Theory)", marks: 20, questions: 4 },
      { section: "Section B (Design)", marks: 60, questions: 6 },
      { section: "Section C (Selection)", marks: 20, questions: 2 },
    ],
  },
  {
    id: "me-sol-3",
    title: "Heat Transfer - Summer 2024 Solutions",
    description:
      "Detailed solutions for heat transfer problems with numerical analysis",
    subject: { code: "ME-302", name: "Heat Transfer" },
    branch: "mechanical",
    semester: 6,
    examType: "summer",
    year: 2024,
    contributor: "Prof. Heat Transfer Expert",
    language: "English",
    format: "pdf",
    fileSize: "21.2 MB",
    pageCount: 82,
    rating: 4.3,
    downloadCount: 1200,
    viewCount: 2800,
    uploadDate: "2024-07-25",
    lastUpdated: "2024-07-30",
    tags: ["heat-transfer", "mechanical", "numerical", "summer-2024"],
    difficulty: "hard",
    completionTime: "4 hours",
    topics: ["Conduction", "Convection", "Radiation", "Heat Exchangers"],
    isVerified: true,
    hasVideoSolution: false,
    hasStepBySolution: true,
    marksDistribution: [
      { section: "Section A (Theory)", marks: 25, questions: 5 },
      { section: "Section B (Numerical)", marks: 50, questions: 5 },
      { section: "Section C (Design)", marks: 25, questions: 2 },
    ],
  },
  {
    id: "me-sol-4",
    title: "Automobile Engineering - Winter 2023 Solutions",
    description:
      "Complete solutions covering engine design and automotive systems",
    subject: { code: "ME-501", name: "Automobile Engineering" },
    branch: "mechanical",
    semester: 8,
    examType: "winter",
    year: 2023,
    contributor: "Auto Expert Team",
    language: "English",
    format: "pdf",
    fileSize: "19.7 MB",
    pageCount: 75,
    rating: 4.4,
    downloadCount: 980,
    viewCount: 2300,
    uploadDate: "2023-12-30",
    lastUpdated: "2024-01-05",
    tags: ["automobile", "engine", "automotive", "winter-2023"],
    difficulty: "medium",
    completionTime: "3.5 hours",
    topics: ["Engine Systems", "Transmission", "Braking", "Suspension"],
    isVerified: true,
    hasVideoSolution: true,
    hasStepBySolution: true,
    marksDistribution: [
      { section: "Section A (Systems)", marks: 30, questions: 6 },
      { section: "Section B (Design)", marks: 45, questions: 5 },
      { section: "Section C (Analysis)", marks: 25, questions: 2 },
    ],
  },

  // Electrical Engineering Solutions
  {
    id: "ee-sol-1",
    title: "Circuit Analysis - Winter 2024 Solutions",
    description:
      "Complete circuit analysis with Kirchhoff laws and network theorems",
    subject: { code: "EE-101", name: "Basic Electrical Engineering" },
    branch: "electrical",
    semester: 1,
    examType: "winter",
    year: 2024,
    contributor: "Prof. Meera Shah",
    language: "English",
    format: "pdf",
    fileSize: "14.7 MB",
    pageCount: 58,
    rating: 4.6,
    downloadCount: 2200,
    viewCount: 6800,
    uploadDate: "2024-01-18",
    lastUpdated: "2024-01-22",
    tags: ["circuits", "electrical", "analysis", "winter-2024"],
    difficulty: "medium",
    completionTime: "3 hours",
    topics: [
      "Ohms Law",
      "Kirchhoff Laws",
      "Network Theorems",
      "AC Circuits",
      "Power",
    ],
    isVerified: true,
    hasVideoSolution: true,
    hasStepBySolution: true,
    marksDistribution: [
      { section: "Section A (Basic)", marks: 30, questions: 6 },
      { section: "Section B (Analysis)", marks: 40, questions: 5 },
      { section: "Section C (Advanced)", marks: 30, questions: 3 },
    ],
  },
  {
    id: "ee-sol-2",
    title: "Control Systems - Summer 2024 Solutions",
    description:
      "Complete solutions with block diagrams and stability analysis",
    subject: { code: "EE-302", name: "Control Systems" },
    branch: "electrical",
    semester: 6,
    examType: "summer",
    year: 2024,
    contributor: "Control Systems Pro",
    language: "English",
    format: "pdf",
    fileSize: "17.3 MB",
    pageCount: 69,
    rating: 4.5,
    downloadCount: 1850,
    viewCount: 4200,
    uploadDate: "2024-07-18",
    lastUpdated: "2024-07-22",
    tags: ["control-systems", "electrical", "stability", "summer-2024"],
    difficulty: "medium",
    completionTime: "3.5 hours",
    topics: [
      "Transfer Functions",
      "Block Diagrams",
      "Stability Analysis",
      "PID Controllers",
    ],
    isVerified: true,
    hasVideoSolution: true,
    hasStepBySolution: true,
    marksDistribution: [
      { section: "Section A (Theory)", marks: 30, questions: 6 },
      { section: "Section B (Analysis)", marks: 40, questions: 5 },
      { section: "Section C (Design)", marks: 30, questions: 3 },
    ],
  },
  {
    id: "ee-sol-3",
    title: "Microprocessors - Winter 2024 Step-by-Step Solutions",
    description:
      "Detailed assembly language programs and microprocessor interfacing",
    subject: { code: "EE-401", name: "Microprocessors" },
    branch: "electrical",
    semester: 7,
    examType: "winter",
    year: 2024,
    contributor: "Microprocessor Master",
    language: "English",
    format: "pdf",
    fileSize: "13.9 MB",
    pageCount: 55,
    rating: 4.6,
    downloadCount: 1670,
    viewCount: 3800,
    uploadDate: "2024-01-28",
    lastUpdated: "2024-02-02",
    tags: ["microprocessors", "assembly", "interfacing", "winter-2024"],
    difficulty: "medium",
    completionTime: "3 hours",
    topics: [
      "8085 Programming",
      "Assembly Language",
      "Interfacing",
      "Memory Organization",
    ],
    isVerified: true,
    hasVideoSolution: false,
    hasStepBySolution: true,
    marksDistribution: [
      { section: "Section A (Programming)", marks: 40, questions: 5 },
      { section: "Section B (Interfacing)", marks: 35, questions: 4 },
      { section: "Section C (Theory)", marks: 25, questions: 4 },
    ],
  },
];

// Helper functions
export function getSolutionsByBranch(branchId: string): PaperSolution[] {
  return PAPER_SOLUTIONS_DATA.filter(
    (solution) => solution.branch === branchId
  );
}

export function getSolutionsBySemester(
  branchId: string,
  semester: number
): PaperSolution[] {
  return PAPER_SOLUTIONS_DATA.filter(
    (solution) => solution.branch === branchId && solution.semester === semester
  );
}

export function getSolutionsByExamType(
  examType: "summer" | "winter"
): PaperSolution[] {
  return PAPER_SOLUTIONS_DATA.filter(
    (solution) => solution.examType === examType
  );
}

export function getSolutionsByYear(year: number): PaperSolution[] {
  return PAPER_SOLUTIONS_DATA.filter((solution) => solution.year === year);
}

export function getSolutionsBySubject(subjectCode: string): PaperSolution[] {
  return PAPER_SOLUTIONS_DATA.filter(
    (solution) => solution.subject.code === subjectCode
  );
}

export function searchSolutions(query: string): PaperSolution[] {
  const lowercaseQuery = query.toLowerCase();
  return PAPER_SOLUTIONS_DATA.filter(
    (solution) =>
      solution.title.toLowerCase().includes(lowercaseQuery) ||
      solution.description.toLowerCase().includes(lowercaseQuery) ||
      solution.subject.name.toLowerCase().includes(lowercaseQuery) ||
      solution.contributor.toLowerCase().includes(lowercaseQuery) ||
      solution.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery)) ||
      solution.topics.some((topic) =>
        topic.toLowerCase().includes(lowercaseQuery)
      )
  );
}

export function getTopRatedSolutions(limit: number = 10): PaperSolution[] {
  return [...PAPER_SOLUTIONS_DATA]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

export function getMostDownloadedSolutions(
  limit: number = 10
): PaperSolution[] {
  return [...PAPER_SOLUTIONS_DATA]
    .sort((a, b) => b.downloadCount - a.downloadCount)
    .slice(0, limit);
}

export function getRecentSolutions(limit: number = 10): PaperSolution[] {
  return [...PAPER_SOLUTIONS_DATA]
    .sort(
      (a, b) =>
        new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
    )
    .slice(0, limit);
}

export function getSolutionsWithVideo(): PaperSolution[] {
  return PAPER_SOLUTIONS_DATA.filter((solution) => solution.hasVideoSolution);
}

export function getSolutionsWithStepByStep(): PaperSolution[] {
  return PAPER_SOLUTIONS_DATA.filter((solution) => solution.hasStepBySolution);
}

export function getBranchInfo(branchId: string) {
  return GTU_SYLLABUS_CONFIG[branchId];
}

export function getAvailableYears(): number[] {
  const years = Array.from(
    new Set(PAPER_SOLUTIONS_DATA.map((solution) => solution.year))
  );
  return years.sort((a, b) => b - a);
}

export function getAvailableExamTypes(): ("summer" | "winter")[] {
  return ["winter", "summer"];
}

// Update category counts based on solution types
SOLUTION_CATEGORIES.forEach((category) => {
  switch (category.id) {
    case "written":
      category.count = PAPER_SOLUTIONS_DATA.filter(
        (s) => s.format === "pdf" || s.format === "doc"
      ).length;
      break;
    case "video":
      category.count = PAPER_SOLUTIONS_DATA.filter(
        (s) => s.hasVideoSolution
      ).length;
      break;
    case "stepbystep":
      category.count = PAPER_SOLUTIONS_DATA.filter(
        (s) => s.hasStepBySolution
      ).length;
      break;
    case "quick":
      category.count = PAPER_SOLUTIONS_DATA.filter(
        (s) => s.difficulty === "easy"
      ).length;
      break;
  }
});
