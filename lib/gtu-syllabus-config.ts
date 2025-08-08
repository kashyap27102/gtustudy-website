import { BRAND_COLORS, CATEGORY_COLORS } from "./colors";

export interface Subject {
  code: string;
  name: string;
  credits: number;
  type: "theory" | "practical" | "tutorial";
  description?: string;
  link?: string; // Optional link to syllabus or resources
}

export interface Semester {
  semester: number;
  subjects: Subject[];
  totalCredits: number;
}

export interface Branch {
  id: string;
  name: string;
  slug: string;
  fullName: string;
  description: string;
  duration: string;
  totalSemesters: number;
  icon: string;
  color: string;
  semesters: Semester[];
}

export const GTU_SYLLABUS_CONFIG: Record<string, Branch> = {
  computer: {
    id: "computer-engineering",
    name: "Computer Engineering",
    slug: "computer-engineering",
    fullName: "Bachelor of Engineering in Computer Engineering",
    description:
      "Focuses on computer systems, software development, algorithms, and emerging technologies.",
    duration: "4 Years",
    totalSemesters: 8,
    icon: "💻",
    color: BRAND_COLORS.gradients.subtle,
    semesters: [
      {
        semester: 1,
        totalCredits: 26,
        subjects: [
          {
            code: "3110014",
            name: "Mathematics - 1 (3110014)",
            credits: 5,
            type: "theory",
            description: "Calculus, Differential Equations",
            link: "https://s3-ap-southeast-1.amazonaws.com/gtusitecirculars/Syallbus/3110014.pdf",
          },
          {
            code: "3110013",
            name: "Physics-I",
            credits: 4,
            type: "theory",
            description: "Mechanics, Wave Motion",
          },
          {
            code: "CH-101",
            name: "Chemistry",
            credits: 4,
            type: "theory",
            description: "Basic Chemistry Concepts",
          },
          {
            code: "ME-101",
            name: "Basic Mechanical Engineering",
            credits: 3,
            type: "theory",
          },
          {
            code: "EC-101",
            name: "Basic Electronics Engineering",
            credits: 3,
            type: "theory",
          },
          {
            code: "PH-111",
            name: "Physics Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "CH-111",
            name: "Chemistry Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "ME-111",
            name: "Workshop Practice",
            credits: 2,
            type: "practical",
          },
          { code: "EN-101", name: "English", credits: 1, type: "theory" },
        ],
      },
      {
        semester: 2,
        totalCredits: 26,
        subjects: [
          {
            code: "MA-102",
            name: "Mathematics-II",
            credits: 5,
            type: "theory",
            description: "Linear Algebra, Complex Numbers",
          },
          {
            code: "PH-102",
            name: "Physics-II",
            credits: 4,
            type: "theory",
            description: "Thermodynamics, Optics",
          },
          {
            code: "EE-101",
            name: "Basic Electrical Engineering",
            credits: 4,
            type: "theory",
          },
          {
            code: "CE-101",
            name: "Basic Civil Engineering",
            credits: 3,
            type: "theory",
          },
          {
            code: "CS-101",
            name: "Programming for Problem Solving",
            credits: 3,
            type: "theory",
          },
          {
            code: "PH-112",
            name: "Physics Laboratory-II",
            credits: 2,
            type: "practical",
          },
          {
            code: "EE-111",
            name: "Electrical Engineering Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "CS-111",
            name: "Programming Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "EN-102",
            name: "Environmental Science",
            credits: 1,
            type: "theory",
          },
        ],
      },
      {
        semester: 3,
        totalCredits: 28,
        subjects: [
          {
            code: "MA-201",
            name: "Discrete Mathematics",
            credits: 4,
            type: "theory",
            description: "Graph Theory, Logic, Set Theory",
          },
          {
            code: "CS-201",
            name: "Data Structures",
            credits: 5,
            type: "theory",
            description: "Arrays, Linked Lists, Trees, Graphs",
          },
          {
            code: "CS-202",
            name: "Digital Electronics",
            credits: 4,
            type: "theory",
            description: "Boolean Algebra, Logic Gates",
          },
          {
            code: "CS-203",
            name: "Object Oriented Programming",
            credits: 4,
            type: "theory",
            description: "OOP Concepts, Java/C++",
          },
          {
            code: "CS-204",
            name: "Computer Organization",
            credits: 4,
            type: "theory",
            description: "CPU, Memory, I/O Systems",
          },
          {
            code: "CS-211",
            name: "Data Structures Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "CS-212",
            name: "Digital Electronics Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "CS-213",
            name: "OOP Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "EN-201",
            name: "Technical Communication",
            credits: 1,
            type: "theory",
          },
        ],
      },
      {
        semester: 4,
        totalCredits: 28,
        subjects: [
          {
            code: "MA-202",
            name: "Probability and Statistics",
            credits: 4,
            type: "theory",
          },
          {
            code: "CS-301",
            name: "Analysis and Design of Algorithms",
            credits: 5,
            type: "theory",
          },
          {
            code: "CS-302",
            name: "Database Management Systems",
            credits: 4,
            type: "theory",
          },
          {
            code: "CS-303",
            name: "Operating Systems",
            credits: 4,
            type: "theory",
          },
          {
            code: "CS-304",
            name: "Computer Networks",
            credits: 4,
            type: "theory",
          },
          {
            code: "CS-311",
            name: "Algorithm Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "CS-312",
            name: "DBMS Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "CS-313",
            name: "OS Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "EN-301",
            name: "Indian Constitution",
            credits: 1,
            type: "theory",
          },
        ],
      },
    ],
  },
  civil: {
    id: "civil-engineering",
    name: "Civil Engineering",
    slug: "civil-engineering",
    fullName: "Bachelor of Engineering in Civil Engineering",
    description:
      "Focuses on infrastructure development, construction, and environmental engineering.",
    duration: "4 Years",
    totalSemesters: 8,
    icon: "🏗️",
    color: CATEGORY_COLORS.tutorial.bg,
    semesters: [
      {
        semester: 1,
        totalCredits: 26,
        subjects: [
          { code: "MA-101", name: "Mathematics-I", credits: 5, type: "theory" },
          { code: "PH-101", name: "Physics-I", credits: 4, type: "theory" },
          { code: "CH-101", name: "Chemistry", credits: 4, type: "theory" },
          {
            code: "ME-101",
            name: "Basic Mechanical Engineering",
            credits: 3,
            type: "theory",
          },
          {
            code: "CE-101",
            name: "Basic Civil Engineering",
            credits: 3,
            type: "theory",
          },
          {
            code: "PH-111",
            name: "Physics Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "CH-111",
            name: "Chemistry Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "CE-111",
            name: "Civil Engineering Drawing",
            credits: 2,
            type: "practical",
          },
          { code: "EN-101", name: "English", credits: 1, type: "theory" },
        ],
      },
      {
        semester: 2,
        totalCredits: 26,
        subjects: [
          {
            code: "MA-102",
            name: "Mathematics-II",
            credits: 5,
            type: "theory",
          },
          { code: "PH-102", name: "Physics-II", credits: 4, type: "theory" },
          {
            code: "EE-101",
            name: "Basic Electrical Engineering",
            credits: 4,
            type: "theory",
          },
          {
            code: "EC-101",
            name: "Basic Electronics Engineering",
            credits: 3,
            type: "theory",
          },
          {
            code: "CE-102",
            name: "Engineering Mechanics",
            credits: 3,
            type: "theory",
          },
          {
            code: "PH-112",
            name: "Physics Laboratory-II",
            credits: 2,
            type: "practical",
          },
          {
            code: "EE-111",
            name: "Electrical Engineering Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "CE-112",
            name: "Engineering Mechanics Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "EN-102",
            name: "Environmental Science",
            credits: 1,
            type: "theory",
          },
        ],
      },
    ],
  },
  mechanical: {
    id: "mechanical-engineering",
    name: "Mechanical Engineering",
    slug: "mechanical-engineering",
    fullName: "Bachelor of Engineering in Mechanical Engineering",
    description: "Focuses on design, manufacturing, and mechanical systems.",
    duration: "4 Years",
    totalSemesters: 8,
    icon: "⚙️",
    color: CATEGORY_COLORS.written.bg,
    semesters: [
      {
        semester: 1,
        totalCredits: 26,
        subjects: [
          { code: "MA-101", name: "Mathematics-I", credits: 5, type: "theory" },
          { code: "PH-101", name: "Physics-I", credits: 4, type: "theory" },
          { code: "CH-101", name: "Chemistry", credits: 4, type: "theory" },
          {
            code: "ME-101",
            name: "Basic Mechanical Engineering",
            credits: 3,
            type: "theory",
          },
          {
            code: "EC-101",
            name: "Basic Electronics Engineering",
            credits: 3,
            type: "theory",
          },
          {
            code: "PH-111",
            name: "Physics Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "CH-111",
            name: "Chemistry Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "ME-111",
            name: "Workshop Practice",
            credits: 2,
            type: "practical",
          },
          { code: "EN-101", name: "English", credits: 1, type: "theory" },
        ],
      },
      {
        semester: 2,
        totalCredits: 26,
        subjects: [
          {
            code: "MA-102",
            name: "Mathematics-II",
            credits: 5,
            type: "theory",
          },
          { code: "PH-102", name: "Physics-II", credits: 4, type: "theory" },
          {
            code: "EE-101",
            name: "Basic Electrical Engineering",
            credits: 4,
            type: "theory",
          },
          {
            code: "CE-101",
            name: "Basic Civil Engineering",
            credits: 3,
            type: "theory",
          },
          {
            code: "ME-102",
            name: "Engineering Graphics",
            credits: 3,
            type: "theory",
          },
          {
            code: "PH-112",
            name: "Physics Laboratory-II",
            credits: 2,
            type: "practical",
          },
          {
            code: "EE-111",
            name: "Electrical Engineering Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "ME-112",
            name: "Engineering Graphics Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "EN-102",
            name: "Environmental Science",
            credits: 1,
            type: "theory",
          },
        ],
      },
    ],
  },
  electrical: {
    id: "electrical-engineering",
    name: "Electrical Engineering",
    slug: "electrical-engineering",
    fullName: "Bachelor of Engineering in Electrical Engineering",
    description:
      "Focuses on electrical systems, power generation, and electronics.",
    duration: "4 Years",
    totalSemesters: 8,
    icon: "⚡",
    color: CATEGORY_COLORS.quick.bg,
    semesters: [
      {
        semester: 1,
        totalCredits: 26,
        subjects: [
          { code: "MA-101", name: "Mathematics-I", credits: 5, type: "theory" },
          { code: "PH-101", name: "Physics-I", credits: 4, type: "theory" },
          { code: "CH-101", name: "Chemistry", credits: 4, type: "theory" },
          {
            code: "ME-101",
            name: "Basic Mechanical Engineering",
            credits: 3,
            type: "theory",
          },
          {
            code: "EE-101",
            name: "Basic Electrical Engineering",
            credits: 3,
            type: "theory",
          },
          {
            code: "PH-111",
            name: "Physics Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "CH-111",
            name: "Chemistry Laboratory",
            credits: 2,
            type: "practical",
          },
          {
            code: "EE-111",
            name: "Electrical Engineering Laboratory",
            credits: 2,
            type: "practical",
          },
          { code: "EN-101", name: "English", credits: 1, type: "theory" },
        ],
      },
    ],
  },
  informationTechnology: {
    id: "information-technology",
    name: "Information Technology",
    slug: "information-technology",
    fullName: "Bachelor of Engineering in Information Technology",
    description:
      "Focuses on software development, networking, and IT infrastructure.",
    duration: "4 Years",
    totalSemesters: 8,
    icon: "🖥️",
    semesters: [],
    color: CATEGORY_COLORS.presentation.bg,
  },
};
