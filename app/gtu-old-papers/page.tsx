"use client";

import React, { useState, useMemo } from "react";
import { Header } from "../../components/layout/header";
import { Footer } from "../../components/layout/footer";
import { BranchCard } from "../../components/education/branch-card";
import { OldPaperCard } from "../../components/education/old-paper-card";
import { OldPapersFilters } from "../../components/education/old-papers-filters";
import { Button } from "../../components/ui/button";
import { BRAND_COLORS } from "../../lib/colors";
import {
  FileText,
  GraduationCap,
  Calendar,
  Download,
  TrendingUp,
} from "lucide-react";
import {
  OLD_PAPERS_DATA,
  EXAM_SESSIONS,
  getBranchInfo,
  getUniqueSubjects,
  type OldPaper,
} from "../../lib/gtu-old-papers-config";
import { GTU_SYLLABUS_CONFIG } from "../../lib/gtu-syllabus-config";

export default function GTUOldPapersPage() {
  const [selectedBranch, setSelectedBranch] = useState<string>("");
  const [selectedSemester, setSelectedSemester] = useState<string>("");
  const [selectedExamSession, setSelectedExamSession] = useState<string>("");
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showFilters, setShowFilters] = useState<boolean>(false);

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

    if (selectedExamSession) {
      const [examType, year] = selectedExamSession.split("-");
      papers = papers.filter(
        (paper) => paper.examType === examType && paper.year === parseInt(year)
      );
    }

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
      if (a.examType !== b.examType) return a.examType === "winter" ? -1 : 1;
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
    console.log(
      `Downloading: ${paper.subjectName} - ${paper.examType} ${paper.year}`
    );
    // You could increment download count here
  };

  const resetFilters = () => {
    setSelectedBranch("");
    setSelectedSemester("");
    setSelectedExamSession("");
    setSelectedSubject("");
    setSearchTerm("");
  };

  // Calculate stats
  const totalDownloads = OLD_PAPERS_DATA.reduce(
    (sum, paper) => sum + paper.downloadCount,
    0
  );
  const uniqueBranches = Object.keys(GTU_SYLLABUS_CONFIG).length;

  const uniqueSubjectsCount = new Set(OLD_PAPERS_DATA.map((p) => p.subjectCode))
    .size;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className={`${BRAND_COLORS.gradients.main} py-16 lg:py-20`}>
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <GraduationCap className="w-4 h-4" />
              GTU Question Papers Portal
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              GTU Old Question Papers
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Access previous year question papers for all branches and
              semesters. Download summer and winter examination papers to
              prepare effectively for your exams.
            </p>

            {/* Quick Action */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                onClick={() => setShowFilters(true)}
                className="text-lg px-8"
              >
                Browse Papers
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() =>
                  document
                    .getElementById("stats")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                View Statistics
              </Button>
            </div>

            {/* Quick Stats */}
            <div id="stats" className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-primary" />
                  <div className="text-2xl font-bold text-primary">
                    {OLD_PAPERS_DATA.length}+
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Question Papers
                </div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  <div className="text-2xl font-bold text-primary">
                    {uniqueBranches}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Engineering Branches
                </div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div className="text-2xl font-bold text-primary">
                    {EXAM_SESSIONS.length}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Exam Sessions
                </div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Download className="w-5 h-5 text-primary" />
                  <div className="text-2xl font-bold text-primary">
                    {totalDownloads.toLocaleString()}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Total Downloads
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 border-b bg-muted/30">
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

      {/* Branch Selection (if no branch selected and no search) */}
      {!selectedBranch && !searchTerm && !hasActiveFilters && (
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Select Your Engineering Branch
              </h2>
              <p className="text-muted-foreground text-lg">
                Choose your engineering branch to view available question papers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(GTU_SYLLABUS_CONFIG).map(([key, branch]) => (
                <BranchCard
                  key={key}
                  branch={branch}
                  isSelected={selectedBranch === key}
                  onClick={() => setSelectedBranch(key)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Papers List */}
      {(selectedBranch || searchTerm || hasActiveFilters) && (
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
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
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
      )}
    </div>
  );
}
