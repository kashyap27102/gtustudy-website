"use client";
import { Button } from "@/components";
import { OldPaperCard, OldPapersFilters } from "@/components/education";
import {
  getUniqueSubjects,
  OLD_PAPERS_DATA,
  OldPaper,
} from "@/lib/gtu-old-papers-config";
import { getBranchInfo } from "@/lib/gtu-study-materials-config";
import { GTU_SYLLABUS_CONFIG } from "@/lib/gtu-syllabus-config";
import { FileText, TrendingUp } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";

const page = () => {
  const [selectedBranch, setSelectedBranch] = useState<string>("");
  const [selectedSemester, setSelectedSemester] = useState<string>("");
  const [selectedExamSession, setSelectedExamSession] = useState<string>("");
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const router = useRouter();

  // Get filtered papers based on selected criteria
  const filteredPapers = useMemo(() => {
    let papers = OLD_PAPERS_DATA;

    if (selectedBranch) {
      papers = papers.filter((paper) => paper.branch === selectedBranch);
    }

    if (selectedSemester) {
      papers = papers.filter(
        (paper) => paper.semester === parseInt(selectedSemester)
      );
    }

    // if (selectedExamSession) {
    //   const [examType, year] = selectedExamSession.split("-");
    //   papers = papers.filter(
    //     (paper) => paper.examType === examType && paper.year === parseInt(year)
    //   );
    // }

    if (selectedSubject) {
      papers = papers.filter((paper) => paper.subjectCode === selectedSubject);
    }

    if (searchTerm) {
      papers = papers.filter(
        (paper) =>
          paper.subjectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          paper.subjectCode.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return papers.sort((a, b) => {
      // Sort by year (desc), then exam type (winter first), then semester
      if (a.year !== b.year) return b.year - a.year;
      //   if (a.examType !== b.examType) return a.examType === "winter" ? -1 : 1;
      return a.semester - b.semester;
    });
  }, [
    selectedBranch,
    selectedSemester,
    selectedExamSession,
    selectedSubject,
    searchTerm,
  ]);

  // Get unique subjects for selected branch
  const availableSubjects = useMemo(() => {
    if (!selectedBranch) return [];
    return getUniqueSubjects(selectedBranch);
  }, [selectedBranch]);

  // Get available semesters for selected branch
  const availableSemesters = useMemo(() => {
    if (!selectedBranch) return [];
    const branchInfo = getBranchInfo(selectedBranch);
    if (!branchInfo) return [];
    return Array.from({ length: branchInfo.totalSemesters }, (_, i) =>
      (i + 1).toString()
    );
  }, [selectedBranch]);

  const hasActiveFilters = Boolean(
    selectedBranch || selectedSemester || selectedExamSession || selectedSubject
  );

  const handleDownload = (paper: OldPaper) => {
    // In a real app, this would trigger the actual download
    console
      .log
      //   `Downloading: ${paper.subjectName} - ${paper.examType} ${paper.year}`
      ();
    // You could increment download count here
  };

  const resetFilters = () => {
    setSelectedBranch("");
    setSelectedSemester("");
    setSelectedExamSession("");
    setSelectedSubject("");
    setSearchTerm("");
  };

  return (
    <>
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <OldPapersFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedBranch={selectedBranch}
            onBranchChange={setSelectedBranch}
            selectedSemester={selectedSemester}
            onSemesterChange={setSelectedSemester}
            selectedExamSession={selectedExamSession}
            onExamSessionChange={setSelectedExamSession}
            selectedSubject={selectedSubject}
            onSubjectChange={setSelectedSubject}
            availableSubjects={availableSubjects}
            availableSemesters={availableSemesters}
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters(!showFilters)}
            onResetFilters={resetFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>
      </section>
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Question Papers</h2>
              <p className="text-muted-foreground">
                Found {filteredPapers.length} papers
                {selectedBranch &&
                  ` for ${GTU_SYLLABUS_CONFIG[selectedBranch]?.name}`}
                {selectedSemester && ` in Semester ${selectedSemester}`}
              </p>
            </div>

            {filteredPapers.length > 0 && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="w-4 h-4" />
                Sorted by latest year first
              </div>
            )}
          </div>

          {filteredPapers.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-muted/50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <FileText className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">No Papers Found</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                We couldn't find any papers matching your criteria. Try
                adjusting your filters or search terms.
              </p>
              <Button onClick={resetFilters} variant="outline">
                Clear All Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {filteredPapers.map((paper) => (
                <OldPaperCard
                  key={paper.id}
                  paper={paper}
                  onDownload={handleDownload}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default page;
