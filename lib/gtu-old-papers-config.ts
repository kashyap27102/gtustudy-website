import { GTU_SYLLABUS_CONFIG } from "./gtu-syllabus-config";

export interface OldPaper {
  id: string;
  subjectCode: string;
  subjectName: string;
  examType: "summer" | "winter";
  year: number;
  semester: number;
  branch: string;
  fileUrl?: string;
  fileSize?: string;
  uploadDate: string;
  downloadCount: number;
}

export interface ExamSession {
  year: number;
  examType: "summer" | "winter";
  displayName: string;
}

export const EXAM_SESSIONS: ExamSession[] = [
  { year: 2024, examType: "winter", displayName: "Winter 2024" },
  { year: 2024, examType: "summer", displayName: "Summer 2024" },
  { year: 2023, examType: "winter", displayName: "Winter 2023" },
  { year: 2023, examType: "summer", displayName: "Summer 2023" },
  { year: 2022, examType: "winter", displayName: "Winter 2022" },
  { year: 2022, examType: "summer", displayName: "Summer 2022" },
  { year: 2021, examType: "winter", displayName: "Winter 2021" },
  { year: 2021, examType: "summer", displayName: "Summer 2021" },
];

// Sample old papers data
export const OLD_PAPERS_DATA: OldPaper[] = [
  // Computer Engineering Papers
  {
    id: "ce-1",
    subjectCode: "CS-201",
    subjectName: "Data Structures",
    examType: "winter",
    year: 2024,
    semester: 3,
    branch: "computer",
    fileSize: "2.5 MB",
    uploadDate: "2024-01-15",
    downloadCount: 1250,
  },
  {
    id: "ce-2",
    subjectCode: "CS-201",
    subjectName: "Data Structures",
    examType: "summer",
    year: 2024,
    semester: 3,
    branch: "computer",
    fileSize: "2.8 MB",
    uploadDate: "2024-07-10",
    downloadCount: 980,
  },
  {
    id: "ce-3",
    subjectCode: "CS-301",
    subjectName: "Analysis and Design of Algorithms",
    examType: "winter",
    year: 2024,
    semester: 4,
    branch: "computer",
    fileSize: "3.2 MB",
    uploadDate: "2024-01-20",
    downloadCount: 850,
  },
  {
    id: "ce-4",
    subjectCode: "CS-302",
    subjectName: "Database Management Systems",
    examType: "winter",
    year: 2024,
    semester: 4,
    branch: "computer",
    fileSize: "2.9 MB",
    uploadDate: "2024-01-18",
    downloadCount: 920,
  },
  {
    id: "ce-5",
    subjectCode: "MA-101",
    subjectName: "Mathematics-I",
    examType: "winter",
    year: 2024,
    semester: 1,
    branch: "computer",
    fileSize: "3.5 MB",
    uploadDate: "2024-01-12",
    downloadCount: 1500,
  },
  {
    id: "ce-6",
    subjectCode: "MA-101",
    subjectName: "Mathematics-I",
    examType: "summer",
    year: 2024,
    semester: 1,
    branch: "computer",
    fileSize: "3.1 MB",
    uploadDate: "2024-07-05",
    downloadCount: 1320,
  },
  {
    id: "ce-7",
    subjectCode: "CS-203",
    subjectName: "Object Oriented Programming",
    examType: "winter",
    year: 2023,
    semester: 3,
    branch: "computer",
    fileSize: "2.7 MB",
    uploadDate: "2023-12-15",
    downloadCount: 1100,
  },
  {
    id: "ce-8",
    subjectCode: "CS-304",
    subjectName: "Computer Networks",
    examType: "summer",
    year: 2023,
    semester: 4,
    branch: "computer",
    fileSize: "3.4 MB",
    uploadDate: "2023-08-20",
    downloadCount: 780,
  },

  // Mechanical Engineering Papers
  {
    id: "me-1",
    subjectCode: "ME-101",
    subjectName: "Basic Mechanical Engineering",
    examType: "winter",
    year: 2024,
    semester: 1,
    branch: "mechanical",
    fileSize: "2.8 MB",
    uploadDate: "2024-01-15",
    downloadCount: 650,
  },
  {
    id: "me-2",
    subjectCode: "ME-102",
    subjectName: "Engineering Graphics",
    examType: "summer",
    year: 2024,
    semester: 2,
    branch: "mechanical",
    fileSize: "4.1 MB",
    uploadDate: "2024-07-12",
    downloadCount: 720,
  },
  {
    id: "me-3",
    subjectCode: "MA-101",
    subjectName: "Mathematics-I",
    examType: "winter",
    year: 2024,
    semester: 1,
    branch: "mechanical",
    fileSize: "3.5 MB",
    uploadDate: "2024-01-12",
    downloadCount: 890,
  },

  // Civil Engineering Papers
  {
    id: "cv-1",
    subjectCode: "CE-101",
    subjectName: "Basic Civil Engineering",
    examType: "winter",
    year: 2024,
    semester: 1,
    branch: "civil",
    fileSize: "3.0 MB",
    uploadDate: "2024-01-14",
    downloadCount: 580,
  },
  {
    id: "cv-2",
    subjectCode: "CE-102",
    subjectName: "Engineering Mechanics",
    examType: "summer",
    year: 2024,
    semester: 2,
    branch: "civil",
    fileSize: "3.3 MB",
    uploadDate: "2024-07-08",
    downloadCount: 640,
  },
  {
    id: "cv-3",
    subjectCode: "MA-101",
    subjectName: "Mathematics-I",
    examType: "winter",
    year: 2024,
    semester: 1,
    branch: "civil",
    fileSize: "3.5 MB",
    uploadDate: "2024-01-12",
    downloadCount: 750,
  },

  // Electrical Engineering Papers
  {
    id: "ee-1",
    subjectCode: "EE-101",
    subjectName: "Basic Electrical Engineering",
    examType: "winter",
    year: 2024,
    semester: 1,
    branch: "electrical",
    fileSize: "2.9 MB",
    uploadDate: "2024-01-16",
    downloadCount: 690,
  },
  {
    id: "ee-2",
    subjectCode: "MA-101",
    subjectName: "Mathematics-I",
    examType: "summer",
    year: 2024,
    semester: 1,
    branch: "electrical",
    fileSize: "3.1 MB",
    uploadDate: "2024-07-05",
    downloadCount: 820,
  },
];

// Helper functions
export function getPapersByBranch(branchId: string): OldPaper[] {
  return OLD_PAPERS_DATA.filter((paper) => paper.branch === branchId);
}

export function getPapersBySemester(
  branchId: string,
  semester: number
): OldPaper[] {
  return OLD_PAPERS_DATA.filter(
    (paper) => paper.branch === branchId && paper.semester === semester
  );
}

export function getPapersByExamType(
  branchId: string,
  examType: "summer" | "winter"
): OldPaper[] {
  return OLD_PAPERS_DATA.filter(
    (paper) => paper.branch === branchId && paper.examType === examType
  );
}

export function getPapersByYear(branchId: string, year: number): OldPaper[] {
  return OLD_PAPERS_DATA.filter(
    (paper) => paper.branch === branchId && paper.year === year
  );
}

export function getUniqueSubjects(
  branchId: string
): { code: string; name: string }[] {
  const papers = getPapersByBranch(branchId);
  const subjects = new Map();

  papers.forEach((paper) => {
    if (!subjects.has(paper.subjectCode)) {
      subjects.set(paper.subjectCode, {
        code: paper.subjectCode,
        name: paper.subjectName,
      });
    }
  });

  return Array.from(subjects.values());
}

export function getBranchInfo(branchId: string) {
  return GTU_SYLLABUS_CONFIG[branchId];
}
