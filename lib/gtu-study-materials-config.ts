import { GTU_SYLLABUS_CONFIG } from "./gtu-syllabus-config";
import { CATEGORY_COLORS } from "./colors";

export interface StudyMaterial {
  id: string;
  title: string;
  description: string;
  type:
    | "book"
    | "notes"
    | "presentation"
    | "video"
    | "tutorial"
    | "assignment"
    | "project";
  subject: {
    code: string;
    name: string;
  };
  branch: string;
  semester: number;
  author?: string;
  publisher?: string;
  edition?: string;
  year: number;
  language: string;
  format: "pdf" | "doc" | "ppt" | "video" | "web" | "epub";
  fileSize?: string;
  pageCount?: number;
  downloadUrl?: string;
  previewUrl?: string;
  thumbnailUrl?: string;
  rating: number;
  downloadCount: number;
  uploadDate: string;
  tags: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  isPremium: boolean;
  isVerified: boolean;
}

export interface MaterialCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  count: number;
}

export const MATERIAL_CATEGORIES: MaterialCategory[] = [
  {
    id: "book",
    name: "Textbooks",
    description: "Standard textbooks and reference books",
    icon: "📚",
    color: CATEGORY_COLORS.book.bg,
    count: 0,
  },
  {
    id: "notes",
    name: "Study Notes",
    description: "Handwritten and typed study notes",
    icon: "📝",
    color: CATEGORY_COLORS.notes.bg,
    count: 0,
  },
  {
    id: "presentation",
    name: "Presentations",
    description: "PPT slides and lecture presentations",
    icon: "📊",
    color: CATEGORY_COLORS.presentation.bg,
    count: 0,
  },
  {
    id: "video",
    name: "Video Tutorials",
    description: "Educational videos and lectures",
    icon: "🎥",
    color: CATEGORY_COLORS.video.bg,
    count: 0,
  },
  {
    id: "tutorial",
    name: "Tutorials",
    description: "Step-by-step tutorials and guides",
    icon: "🎓",
    color: CATEGORY_COLORS.tutorial.bg,
    count: 0,
  },
  {
    id: "assignment",
    name: "Assignments",
    description: "Previous assignments and solutions",
    icon: "📋",
    color: CATEGORY_COLORS.assignment.bg,
    count: 0,
  },
  {
    id: "project",
    name: "Projects",
    description: "Project reports and implementations",
    icon: "🚀",
    color: CATEGORY_COLORS.project.bg,
    count: 0,
  },
];

// Sample study materials data
export const STUDY_MATERIALS_DATA: StudyMaterial[] = [
  // Computer Engineering Materials
  {
    id: "ce-book-1",
    title: "Data Structures and Algorithms in C++",
    description:
      "Comprehensive guide to data structures and algorithms implementation",
    type: "book",
    subject: { code: "CS-201", name: "Data Structures" },
    branch: "computer",
    semester: 3,
    author: "Michael T. Goodrich",
    publisher: "Wiley",
    edition: "2nd Edition",
    year: 2023,
    language: "English",
    format: "pdf",
    fileSize: "15.2 MB",
    pageCount: 720,
    rating: 4.8,
    downloadCount: 2340,
    uploadDate: "2024-01-15",
    tags: ["algorithms", "data-structures", "c++", "programming"],
    difficulty: "intermediate",
    isPremium: false,
    isVerified: true,
  },
  {
    id: "ce-notes-1",
    title: "Object Oriented Programming - Complete Notes",
    description: "Handwritten notes covering all OOP concepts with examples",
    type: "notes",
    subject: { code: "CS-203", name: "Object Oriented Programming" },
    branch: "computer",
    semester: 3,
    author: "Prof. Amit Patel",
    year: 2024,
    language: "English",
    format: "pdf",
    fileSize: "8.5 MB",
    pageCount: 120,
    rating: 4.6,
    downloadCount: 1820,
    uploadDate: "2024-02-10",
    tags: ["oop", "java", "programming", "concepts"],
    difficulty: "beginner",
    isPremium: false,
    isVerified: true,
  },
  {
    id: "ce-video-1",
    title: "Database Management Systems - Video Lectures",
    description: "Complete video lecture series on DBMS concepts",
    type: "video",
    subject: { code: "CS-301", name: "Database Management Systems" },
    branch: "computer",
    semester: 5,
    author: "Dr. Priya Shah",
    year: 2024,
    language: "English",
    format: "video",
    fileSize: "2.1 GB",
    rating: 4.9,
    downloadCount: 3420,
    uploadDate: "2024-03-05",
    tags: ["database", "sql", "dbms", "lectures"],
    difficulty: "intermediate",
    isPremium: true,
    isVerified: true,
  },
  {
    id: "ce-presentation-1",
    title: "Computer Networks - PPT Slides",
    description: "Comprehensive presentation slides for computer networks",
    type: "presentation",
    subject: { code: "CS-304", name: "Computer Networks" },
    branch: "computer",
    semester: 4,
    author: "Prof. Rajesh Kumar",
    year: 2024,
    language: "English",
    format: "ppt",
    fileSize: "25.7 MB",
    rating: 4.4,
    downloadCount: 980,
    uploadDate: "2024-01-20",
    tags: ["networking", "protocols", "presentation"],
    difficulty: "intermediate",
    isPremium: false,
    isVerified: true,
  },
  {
    id: "ce-project-1",
    title: "Web Development Project - E-commerce Site",
    description: "Complete e-commerce website project with source code",
    type: "project",
    subject: { code: "CS-401", name: "Web Technology" },
    branch: "computer",
    semester: 7,
    author: "Student Team Alpha",
    year: 2024,
    language: "English",
    format: "web",
    fileSize: "45.3 MB",
    rating: 4.7,
    downloadCount: 1560,
    uploadDate: "2024-04-15",
    tags: [
      "web-development",
      "ecommerce",
      "project",
      "html",
      "css",
      "javascript",
    ],
    difficulty: "advanced",
    isPremium: false,
    isVerified: true,
  },
  {
    id: "ce-tutorial-1",
    title: "React.js Complete Tutorial Series",
    description:
      "Step-by-step tutorial for learning React.js from basics to advanced",
    type: "tutorial",
    subject: { code: "CS-401", name: "Web Technology" },
    branch: "computer",
    semester: 7,
    author: "Tech Guru",
    year: 2024,
    language: "English",
    format: "video",
    fileSize: "1.2 GB",
    rating: 4.9,
    downloadCount: 3200,
    uploadDate: "2024-03-15",
    tags: ["react", "javascript", "frontend", "tutorial"],
    difficulty: "intermediate",
    isPremium: true,
    isVerified: true,
  },
  {
    id: "ce-assignment-1",
    title: "Data Structures Assignment Solutions",
    description: "Complete solutions for all data structures assignments",
    type: "assignment",
    subject: { code: "CS-201", name: "Data Structures" },
    branch: "computer",
    semester: 3,
    author: "Student Solutions Team",
    year: 2024,
    language: "English",
    format: "pdf",
    fileSize: "5.4 MB",
    pageCount: 45,
    rating: 4.4,
    downloadCount: 1680,
    uploadDate: "2024-02-28",
    tags: ["assignments", "solutions", "data-structures"],
    difficulty: "intermediate",
    isPremium: false,
    isVerified: true,
  },

  // Mechanical Engineering Materials
  {
    id: "me-book-1",
    title: "Fundamentals of Thermodynamics",
    description: "Complete guide to thermodynamics principles and applications",
    type: "book",
    subject: { code: "ME-201", name: "Thermodynamics" },
    branch: "mechanical",
    semester: 3,
    author: "Richard E. Sonntag",
    publisher: "Wiley",
    edition: "8th Edition",
    year: 2023,
    language: "English",
    format: "pdf",
    fileSize: "12.8 MB",
    pageCount: 650,
    rating: 4.5,
    downloadCount: 1200,
    uploadDate: "2024-02-01",
    tags: ["thermodynamics", "heat", "energy", "mechanical"],
    difficulty: "intermediate",
    isPremium: false,
    isVerified: true,
  },
  {
    id: "me-notes-1",
    title: "Machine Design - Lecture Notes",
    description: "Comprehensive notes on machine design principles",
    type: "notes",
    subject: { code: "ME-301", name: "Machine Design" },
    branch: "mechanical",
    semester: 5,
    author: "Prof. Vikram Singh",
    year: 2024,
    language: "English",
    format: "pdf",
    fileSize: "6.2 MB",
    pageCount: 85,
    rating: 4.3,
    downloadCount: 890,
    uploadDate: "2024-03-10",
    tags: ["machine-design", "mechanical", "engineering"],
    difficulty: "intermediate",
    isPremium: false,
    isVerified: true,
  },
  {
    id: "me-presentation-1",
    title: "Fluid Mechanics - Complete Presentation",
    description: "Comprehensive slides covering all fluid mechanics topics",
    type: "presentation",
    subject: { code: "ME-202", name: "Fluid Mechanics" },
    branch: "mechanical",
    semester: 4,
    author: "Prof. Suresh Patel",
    year: 2024,
    language: "English",
    format: "ppt",
    fileSize: "42.8 MB",
    rating: 4.2,
    downloadCount: 750,
    uploadDate: "2024-04-10",
    tags: ["fluid-mechanics", "presentation", "mechanical"],
    difficulty: "intermediate",
    isPremium: false,
    isVerified: true,
  },
  {
    id: "me-video-1",
    title: "Manufacturing Processes Video Lectures",
    description: "Video lectures on various manufacturing processes",
    type: "video",
    subject: { code: "ME-401", name: "Manufacturing Technology" },
    branch: "mechanical",
    semester: 7,
    author: "Dr. Kiran Shah",
    year: 2024,
    language: "English",
    format: "video",
    fileSize: "3.2 GB",
    rating: 4.6,
    downloadCount: 1450,
    uploadDate: "2024-05-20",
    tags: ["manufacturing", "processes", "video-lectures"],
    difficulty: "advanced",
    isPremium: true,
    isVerified: true,
  },

  // Electrical Engineering Materials
  {
    id: "ee-book-1",
    title: "Electrical Circuit Analysis",
    description: "Fundamental concepts of electrical circuit analysis",
    type: "book",
    subject: { code: "EE-101", name: "Basic Electrical Engineering" },
    branch: "electrical",
    semester: 1,
    author: "Charles K. Alexander",
    publisher: "McGraw-Hill",
    edition: "5th Edition",
    year: 2023,
    language: "English",
    format: "pdf",
    fileSize: "18.4 MB",
    pageCount: 890,
    rating: 4.7,
    downloadCount: 2100,
    uploadDate: "2024-01-05",
    tags: ["circuits", "electrical", "analysis", "fundamentals"],
    difficulty: "beginner",
    isPremium: false,
    isVerified: true,
  },
  {
    id: "ee-notes-1",
    title: "Power Systems - Comprehensive Notes",
    description:
      "Detailed notes on power generation, transmission and distribution",
    type: "notes",
    subject: { code: "EE-301", name: "Power Systems" },
    branch: "electrical",
    semester: 5,
    author: "Prof. Rajesh Kumar",
    year: 2024,
    language: "English",
    format: "pdf",
    fileSize: "12.3 MB",
    pageCount: 180,
    rating: 4.7,
    downloadCount: 1890,
    uploadDate: "2024-03-25",
    tags: ["power-systems", "electrical", "notes"],
    difficulty: "intermediate",
    isPremium: false,
    isVerified: true,
  },
  {
    id: "ee-project-1",
    title: "Smart Home Automation Project",
    description: "Complete IoT-based smart home automation project with code",
    type: "project",
    subject: { code: "EE-401", name: "Industrial Electronics" },
    branch: "electrical",
    semester: 7,
    author: "Innovation Team",
    year: 2024,
    language: "English",
    format: "web",
    fileSize: "78.5 MB",
    rating: 4.8,
    downloadCount: 2100,
    uploadDate: "2024-06-15",
    tags: ["iot", "automation", "project", "smart-home"],
    difficulty: "advanced",
    isPremium: false,
    isVerified: true,
  },
];

// Helper functions
export function getMaterialsByBranch(branchId: string): StudyMaterial[] {
  return STUDY_MATERIALS_DATA.filter(
    (material) => material.branch === branchId
  );
}

export function getMaterialsBySemester(
  branchId: string,
  semester: number
): StudyMaterial[] {
  return STUDY_MATERIALS_DATA.filter(
    (material) => material.branch === branchId && material.semester === semester
  );
}

export function getMaterialsByType(type: string): StudyMaterial[] {
  return STUDY_MATERIALS_DATA.filter((material) => material.type === type);
}

export function getMaterialsBySubject(subjectCode: string): StudyMaterial[] {
  return STUDY_MATERIALS_DATA.filter(
    (material) => material.subject.code === subjectCode
  );
}

export function searchMaterials(query: string): StudyMaterial[] {
  const lowercaseQuery = query.toLowerCase();
  return STUDY_MATERIALS_DATA.filter(
    (material) =>
      material.title.toLowerCase().includes(lowercaseQuery) ||
      material.description.toLowerCase().includes(lowercaseQuery) ||
      material.subject.name.toLowerCase().includes(lowercaseQuery) ||
      material.author?.toLowerCase().includes(lowercaseQuery) ||
      material.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
  );
}

export function getTopRatedMaterials(limit: number = 10): StudyMaterial[] {
  return [...STUDY_MATERIALS_DATA]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

export function getMostDownloadedMaterials(
  limit: number = 10
): StudyMaterial[] {
  return [...STUDY_MATERIALS_DATA]
    .sort((a, b) => b.downloadCount - a.downloadCount)
    .slice(0, limit);
}

export function getRecentMaterials(limit: number = 10): StudyMaterial[] {
  return [...STUDY_MATERIALS_DATA]
    .sort(
      (a, b) =>
        new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
    )
    .slice(0, limit);
}

export function getBranchInfo(branchId: string) {
  return GTU_SYLLABUS_CONFIG[branchId];
}

// Update category counts
MATERIAL_CATEGORIES.forEach((category) => {
  category.count = getMaterialsByType(category.id).length;
});
