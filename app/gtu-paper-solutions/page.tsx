"use client";

import React, { useState, useMemo } from "react";
import { Header } from "../../components/layout/header";
import { Footer } from "../../components/layout/footer";
import { BranchCard } from "../../components/education/branch-card";
import { PaperSolutionCard } from "../../components/education/paper-solution-card";
import { PaperSolutionFilters } from "../../components/education/paper-solution-filters";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { BRAND_COLORS } from "../../lib/colors";
import {
  BookOpen,
  Users,
  Download,
  Star,
  TrendingUp,
  Award,
  CheckCircle,
  Play,
  FileText,
  Video,
  Search,
} from "lucide-react";
import {
  PAPER_SOLUTIONS_DATA,
  SOLUTION_CATEGORIES,
  getSolutionsByBranch,
  getSolutionsBySemester,
  getSolutionsByExamType,
  getSolutionsByYear,
  searchSolutions,
  getTopRatedSolutions,
  getMostDownloadedSolutions,
  getRecentSolutions,
  getSolutionsWithVideo,
  getSolutionsWithStepByStep,
  getBranchInfo,
  getAvailableYears,
  type PaperSolution,
} from "../../lib/gtu-paper-solutions-config";
import { GTU_SYLLABUS_CONFIG } from "../../lib/gtu-syllabus-config";

export default function GTUPaperSolutionsPage() {
  const [selectedBranch, setSelectedBranch] = useState<string>("");
  const [selectedSemester, setSelectedSemester] = useState<string>("");
  const [selectedExamType, setSelectedExamType] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("all");

  // Get filtered and sorted solutions
  const filteredSolutions = useMemo(() => {
    let solutions = PAPER_SOLUTIONS_DATA;

    // Apply filters
    if (selectedBranch) {
      solutions = solutions.filter(
        (solution) => solution.branch === selectedBranch
      );
    }

    if (selectedSemester) {
      solutions = solutions.filter(
        (solution) => solution.semester === parseInt(selectedSemester)
      );
    }

    if (selectedExamType) {
      solutions = solutions.filter(
        (solution) => solution.examType === selectedExamType
      );
    }

    if (selectedYear) {
      solutions = solutions.filter(
        (solution) => solution.year === parseInt(selectedYear)
      );
    }

    if (selectedDifficulty) {
      solutions = solutions.filter(
        (solution) => solution.difficulty === selectedDifficulty
      );
    }

    if (searchTerm) {
      solutions = searchSolutions(searchTerm);
    }

    // Apply tab filters
    switch (activeTab) {
      case "video":
        solutions = solutions.filter((s) => s.hasVideoSolution);
        break;
      case "stepbystep":
        solutions = solutions.filter((s) => s.hasStepBySolution);
        break;
      case "verified":
        solutions = solutions.filter((s) => s.isVerified);
        break;
      case "winter":
        solutions = solutions.filter((s) => s.examType === "winter");
        break;
      case "summer":
        solutions = solutions.filter((s) => s.examType === "summer");
        break;
    }

    // Apply sorting
    switch (sortBy) {
      case "popular":
        solutions = [...solutions].sort(
          (a, b) => b.downloadCount - a.downloadCount
        );
        break;
      case "rating":
        solutions = [...solutions].sort((a, b) => b.rating - a.rating);
        break;
      case "year":
        solutions = [...solutions].sort((a, b) => b.year - a.year);
        break;
      case "newest":
      default:
        solutions = [...solutions].sort(
          (a, b) =>
            new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
        );
        break;
    }

    return solutions;
  }, [
    selectedBranch,
    selectedSemester,
    selectedExamType,
    selectedYear,
    selectedDifficulty,
    searchTerm,
    sortBy,
    activeTab,
  ]);

  // Get available options for filters
  const availableSemesters = useMemo(() => {
    if (!selectedBranch) return [];
    const branchInfo = getBranchInfo(selectedBranch);
    if (!branchInfo) return [];
    return Array.from({ length: branchInfo.totalSemesters }, (_, i) =>
      (i + 1).toString()
    );
  }, [selectedBranch]);

  const availableYears = useMemo(() => {
    return getAvailableYears();
  }, []);

  const hasActiveFilters = Boolean(
    selectedBranch ||
      selectedSemester ||
      selectedExamType ||
      selectedYear ||
      selectedDifficulty
  );

  const handleDownload = (solution: PaperSolution) => {
    console.log(`Downloading solution: ${solution.title}`);
    // Implement download logic
  };

  const handleWatchVideo = (solution: PaperSolution) => {
    console.log(`Watching video solution: ${solution.title}`);
    // Implement video watching logic
  };

  const handleViewPaper = (solution: PaperSolution) => {
    console.log(`Viewing question paper: ${solution.title}`);
    // Implement question paper viewing logic
  };

  const resetFilters = () => {
    setSelectedBranch("");
    setSelectedSemester("");
    setSelectedExamType("");
    setSelectedYear("");
    setSelectedDifficulty("");
    setSearchTerm("");
  };

  // Calculate stats
  const totalSolutions = PAPER_SOLUTIONS_DATA.length;
  const totalDownloads = PAPER_SOLUTIONS_DATA.reduce(
    (sum, solution) => sum + solution.downloadCount,
    0
  );
  const videoSolutions = getSolutionsWithVideo().length;
  const verifiedSolutions = PAPER_SOLUTIONS_DATA.filter(
    (s) => s.isVerified
  ).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className={`${BRAND_COLORS.gradients.main} py-16 lg:py-20`}>
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <FileText className="w-4 h-4" />
              GTU Paper Solutions Portal
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              GTU Paper Solutions
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Access comprehensive solutions for GTU question papers with
              detailed explanations, step-by-step solutions, video tutorials,
              and expert guidance for all subjects.
            </p>

            {/* Quick Action */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                onClick={() => setShowFilters(true)}
                className="text-lg px-8"
              >
                <Search className="w-5 h-5 mr-2" />
                Browse Solutions
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setActiveTab("video")}
              >
                <Play className="w-5 h-5 mr-2" />
                Video Solutions
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div className="text-2xl font-bold text-blue-600">
                    {totalSolutions}+
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Paper Solutions
                </div>
              </div>
              <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Download className="w-5 h-5 text-green-600" />
                  <div className="text-2xl font-bold text-green-600">
                    {totalDownloads.toLocaleString()}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Total Downloads
                </div>
              </div>
              <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Video className="w-5 h-5 text-red-600" />
                  <div className="text-2xl font-bold text-red-600">
                    {videoSolutions}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Video Solutions
                </div>
              </div>
              <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  <div className="text-2xl font-bold text-purple-600">
                    {verifiedSolutions}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Verified Solutions
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Categories */}
      <section className="py-12 border-b bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Solution Categories</h2>
            <p className="text-muted-foreground">
              Explore different types of solutions available
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {SOLUTION_CATEGORIES.map((category) => (
              <Card
                key={category.id}
                className="cursor-pointer transition-all hover:shadow-md hover:-translate-y-1"
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto`}
                  >
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {category.description}
                  </p>
                  <div className="text-2xl font-bold text-primary">
                    {category.count}
                  </div>
                  <div className="text-xs text-muted-foreground">Available</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { id: "all", label: "All Solutions", icon: FileText },
              { id: "video", label: "Video Solutions", icon: Video },
              { id: "stepbystep", label: "Step-by-Step", icon: BookOpen },
              { id: "verified", label: "Verified Only", icon: CheckCircle },
              { id: "winter", label: "Winter Exams", icon: null, emoji: "❄️" },
              { id: "summer", label: "Summer Exams", icon: null, emoji: "☀️" },
            ].map((tab) => {
              const IconComponent = tab.icon;
              return (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "default" : "outline"}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-2"
                >
                  {IconComponent ? (
                    <IconComponent className="w-4 h-4" />
                  ) : (
                    <span>{tab.emoji}</span>
                  )}
                  {tab.label}
                </Button>
              );
            })}
          </div>

          {/* Filters */}
          <PaperSolutionFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedBranch={selectedBranch}
            onBranchChange={setSelectedBranch}
            selectedSemester={selectedSemester}
            onSemesterChange={setSelectedSemester}
            selectedExamType={selectedExamType}
            onExamTypeChange={setSelectedExamType}
            selectedYear={selectedYear}
            onYearChange={setSelectedYear}
            selectedDifficulty={selectedDifficulty}
            onDifficultyChange={setSelectedDifficulty}
            sortBy={sortBy}
            onSortChange={setSortBy}
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters(!showFilters)}
            onResetFilters={resetFilters}
            hasActiveFilters={hasActiveFilters}
            availableSemesters={availableSemesters}
            availableYears={availableYears}
          />
        </div>
      </section>

      {/* Branch Selection (if no filters active) */}
      {!selectedBranch &&
        !searchTerm &&
        !hasActiveFilters &&
        activeTab === "all" && (
          <section className="py-12 lg:py-16">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">
                  Select Your Engineering Branch
                </h2>
                <p className="text-muted-foreground text-lg">
                  Choose your engineering branch to view available paper
                  solutions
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

      {/* Solutions Grid */}
      {(selectedBranch ||
        searchTerm ||
        hasActiveFilters ||
        activeTab !== "all") && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Paper Solutions</h2>
                <p className="text-muted-foreground">
                  Found {filteredSolutions.length} solutions
                  {selectedBranch &&
                    ` for ${GTU_SYLLABUS_CONFIG[selectedBranch]?.name}`}
                  {selectedSemester && ` in Semester ${selectedSemester}`}
                  {selectedExamType && ` for ${selectedExamType} exams`}
                </p>
              </div>

              {filteredSolutions.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="w-4 h-4" />
                  Sorted by{" "}
                  {sortBy === "newest"
                    ? "newest first"
                    : sortBy === "popular"
                    ? "most popular"
                    : sortBy === "rating"
                    ? "highest rated"
                    : "latest year"}
                </div>
              )}
            </div>

            {filteredSolutions.length === 0 ? (
              <div className="text-center py-16">
                <div className="bg-muted/50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                  <FileText className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">
                  No Solutions Found
                </h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  We couldn't find any solutions matching your criteria. Try
                  adjusting your filters or search terms.
                </p>
                <Button onClick={resetFilters} variant="outline">
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredSolutions.map((solution) => (
                  <PaperSolutionCard
                    key={solution.id}
                    solution={solution}
                    onDownload={handleDownload}
                    onWatchVideo={handleWatchVideo}
                    onViewPaper={handleViewPaper}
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
