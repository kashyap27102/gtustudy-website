import { GTU_SYLLABUS_CONFIG } from "./gtu-syllabus-config";

export interface OldPaper {
  id: string;
  subjectCode: string;
  subjectName: string;
  semester: number;
  branch: string;
  year: number;
  paper: {
    examType: "Winter" | "Summer";
    year: number;
    fileUrl: string;
  }[];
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
  {
    id: "ce-1",
    subjectCode: "311006",
    subjectName: "Data Structures",
    semester: 3,
    branch: "computer",
    year: 2024, // Typically use the latest or default
    paper: [
      {
        examType: "Winter",
        year: 2024,
        fileUrl:
          "https://drive.google.com/file/d/1FUNYrTq_4Nw1FvMtLI_dsKZGAeNTTudE/view?usp=share_link",
      },
      {
        examType: "Summer",
        year: 2022,
        fileUrl:
          "https://drive.google.com/file/d/1FUNYrTq_4Nw1FvMtLI_dsKZGAeNTTudE/view?usp=share_link",
      },
    ],
  },
  {
    id: "ce-2",
    subjectCode: "311008",
    subjectName: "Database Management Systems",
    semester: 4,
    branch: "computer",
    year: 2024,
    paper: [
      {
        examType: "Winter",
        year: 2024,
        fileUrl: "https://example.com/ce-2-winter.pdf",
      },
    ],
  },
  {
    id: "me-1",
    subjectCode: "3110001",
    subjectName: "Basic Mechanical Engineering",
    semester: 1,
    branch: "mechanical",
    year: 2024,
    paper: [
      {
        examType: "Winter",
        year: 2024,
        fileUrl: "https://example.com/me-1-winter.pdf",
      },
    ],
  },
  {
    id: "cv-1",
    subjectCode: "3110002",
    subjectName: "Basic Civil Engineering",
    semester: 1,
    branch: "civil",
    year: 2024,
    paper: [
      {
        examType: "Winter",
        year: 2024,
        fileUrl: "https://example.com/cv-1-winter.pdf",
      },
    ],
  },
  {
    id: "ee-1",
    subjectCode: "3110003",
    subjectName: "Basic Electrical Engineering",
    semester: 1,
    branch: "electrical",
    year: 2024,
    paper: [
      {
        examType: "Winter",
        year: 2024,
        fileUrl: "https://example.com/ee-1-winter.pdf",
      },
    ],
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

// export function getPapersByExamType(
//   branchId: string,
//   examType: "summer" | "winter"
// ): OldPaper[] {
//   return OLD_PAPERS_DATA.filter(
//     (paper) => paper.branch === branchId && paper.examType === examType
//   );
// }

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
