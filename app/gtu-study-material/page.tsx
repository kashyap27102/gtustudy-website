"use client";

import React, { useState, useMemo } from "react";
import { Header } from "../../components/layout/header";
import { Footer } from "../../components/layout/footer";
import { BranchCard } from "../../components/education/branch-card";
import { StudyMaterialCard } from "../../components/education/study-material-card-v2";
import { StudyMaterialFilters } from "../../components/education/study-material-filters";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  BookOpen,
  Users,
  Download,
  Star,
  TrendingUp,
  Award,
  Sparkles,
  GraduationCap,
  Search,
  FileText,
  Video,
} from "lucide-react";
import {
  STUDY_MATERIALS_DATA,
  MATERIAL_CATEGORIES,
  getMaterialsByBranch,
  getMaterialsBySemester,
  getMaterialsByType,
  searchMaterials,
  getTopRatedMaterials,
  getMostDownloadedMaterials,
  getRecentMaterials,
  getBranchInfo,
  type StudyMaterial,
} from "../../lib/gtu-study-materials-config";
import { GTU_SYLLABUS_CONFIG } from "../../lib/gtu-syllabus-config";

export default function GTUStudyMaterialsPage() {
  const [selectedBranch, setSelectedBranch] = useState<string>("");
  const [selectedSemester, setSelectedSemester] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("all");

  // Get filtered and sorted materials
  const filteredMaterials = useMemo(() => {
    let materials = STUDY_MATERIALS_DATA;

    // Apply filters
    if (selectedBranch) {
      materials = materials.filter(
        (material) => material.branch === selectedBranch
      );
    }

    if (selectedSemester) {
      materials = materials.filter(
        (material) => material.semester === parseInt(selectedSemester)
      );
    }

    if (selectedType) {
      materials = materials.filter(
        (material) => material.type === selectedType
      );
    }

    if (selectedDifficulty) {
      materials = materials.filter(
        (material) => material.difficulty === selectedDifficulty
      );
    }

    if (selectedYear) {
      materials = materials.filter(
        (material) => material.year === parseInt(selectedYear)
      );
    }

    if (searchTerm) {
      materials = searchMaterials(searchTerm);
    }

    // Apply tab filters
    switch (activeTab) {
      case "books":
        materials = materials.filter((m) => m.type === "book");
        break;
      case "notes":
        materials = materials.filter((m) => m.type === "notes");
        break;
      case "videos":
        materials = materials.filter((m) => m.type === "video");
        break;
      case "verified":
        materials = materials.filter((m) => m.isVerified);
        break;
    }

    // Apply sorting
    switch (sortBy) {
      case "popular":
        materials = [...materials].sort(
          (a, b) => b.downloadCount - a.downloadCount
        );
        break;
      case "rating":
        materials = [...materials].sort((a, b) => b.rating - a.rating);
        break;
      case "title":
        materials = [...materials].sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;
      case "newest":
      default:
        materials = [...materials].sort(
          (a, b) =>
            new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
        );
        break;
    }

    return materials;
  }, [
    selectedBranch,
    selectedSemester,
    selectedType,
    selectedDifficulty,
    selectedYear,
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
    const years = Array.from(
      new Set(STUDY_MATERIALS_DATA.map((material) => material.year))
    );
    return years.sort((a, b) => b - a);
  }, []);

  const hasActiveFilters = Boolean(
    selectedBranch ||
      selectedSemester ||
      selectedType ||
      selectedDifficulty ||
      selectedYear
  );

  const handleDownload = (material: StudyMaterial) => {
    console.log(`Downloading: ${material.title}`);
    // Implement download logic
  };

  const handlePreview = (material: StudyMaterial) => {
    console.log(`Previewing: ${material.title}`);
    // Implement preview logic
  };

  const resetFilters = () => {
    setSelectedBranch("");
    setSelectedSemester("");
    setSelectedType("");
    setSelectedDifficulty("");
    setSelectedYear("");
    setSearchTerm("");
  };

  // Calculate stats
  const totalMaterials = STUDY_MATERIALS_DATA.length;
  const totalDownloads = STUDY_MATERIALS_DATA.reduce(
    (sum, material) => sum + material.downloadCount,
    0
  );
  const verifiedMaterials = STUDY_MATERIALS_DATA.filter(
    (m) => m.isVerified
  ).length;
  const averageRating =
    STUDY_MATERIALS_DATA.reduce((sum, material) => sum + material.rating, 0) /
    totalMaterials;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 dark:from-emerald-950 dark:via-blue-950 dark:to-purple-950 py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <BookOpen className="w-4 h-4" />
              GTU Study Materials Portal
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              GTU Study Materials
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Access comprehensive study materials including textbooks, notes,
              presentations, video tutorials, and more. Everything you need to
              excel in your GTU examinations.
            </p>

            {/* Quick Action */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                onClick={() => setShowFilters(true)}
                className="text-lg px-8"
              >
                <Search className="w-5 h-5 mr-2" />
                Browse Materials
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setActiveTab("verified")}
              >
                <Award className="w-5 h-5 mr-2" />
                Verified Content
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <BookOpen className="w-5 h-5 text-emerald-600" />
                  <div className="text-2xl font-bold text-emerald-600">
                    {totalMaterials}+
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Study Materials
                </div>
              </div>
              <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Download className="w-5 h-5 text-blue-600" />
                  <div className="text-2xl font-bold text-blue-600">
                    {totalDownloads.toLocaleString()}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Total Downloads
                </div>
              </div>
              <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  <div className="text-2xl font-bold text-purple-600">
                    {verifiedMaterials}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Verified Materials
                </div>
              </div>
              <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 shadow-sm border">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-600" />
                  <div className="text-2xl font-bold text-yellow-600">
                    {averageRating.toFixed(1)}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Average Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 border-b bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Material Categories</h2>
            <p className="text-muted-foreground">
              Explore different types of study materials
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {MATERIAL_CATEGORIES.map((category) => (
              <Card
                key={category.id}
                className={`cursor-pointer transition-all hover:shadow-md hover:-translate-y-1 ${
                  selectedType === category.id
                    ? "ring-2 ring-primary bg-primary/5"
                    : ""
                }`}
                onClick={() =>
                  setSelectedType(
                    selectedType === category.id ? "" : category.id
                  )
                }
              >
                <CardContent className="p-4 text-center">
                  <div
                    className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center text-white text-xl mb-3 mx-auto`}
                  >
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-sm mb-1">
                    {category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2">
                    {category.count} items
                  </p>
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
              { id: "all", label: "All Materials", icon: BookOpen },
              { id: "books", label: "Textbooks", icon: BookOpen },
              { id: "notes", label: "Study Notes", icon: FileText },
              { id: "videos", label: "Video Tutorials", icon: Video },
              { id: "verified", label: "Verified Only", icon: Award },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "default" : "outline"}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-2"
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </Button>
              );
            })}
          </div>

          {/* Filters */}
          <StudyMaterialFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedBranch={selectedBranch}
            onBranchChange={setSelectedBranch}
            selectedSemester={selectedSemester}
            onSemesterChange={setSelectedSemester}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            selectedDifficulty={selectedDifficulty}
            onDifficultyChange={setSelectedDifficulty}
            selectedYear={selectedYear}
            onYearChange={setSelectedYear}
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
                  Choose your engineering branch to view specialized study
                  materials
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

      {/* Materials Grid */}
      {(selectedBranch ||
        searchTerm ||
        hasActiveFilters ||
        activeTab !== "all") && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Study Materials</h2>
                <p className="text-muted-foreground">
                  Found {filteredMaterials.length} materials
                  {selectedBranch &&
                    ` for ${GTU_SYLLABUS_CONFIG[selectedBranch]?.name}`}
                  {selectedSemester && ` in Semester ${selectedSemester}`}
                </p>
              </div>

              {filteredMaterials.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="w-4 h-4" />
                  Sorted by{" "}
                  {sortBy === "newest"
                    ? "newest first"
                    : sortBy === "popular"
                    ? "most popular"
                    : sortBy === "rating"
                    ? "highest rated"
                    : "title"}
                </div>
              )}
            </div>

            {filteredMaterials.length === 0 ? (
              <div className="text-center py-16">
                <div className="bg-muted/50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">
                  No Materials Found
                </h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  We couldn't find any study materials matching your criteria.
                  Try adjusting your filters or search terms.
                </p>
                <Button onClick={resetFilters} variant="outline">
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredMaterials.map((material) => (
                  <StudyMaterialCard
                    key={material.id}
                    material={material}
                    onDownload={handleDownload}
                    onPreview={handlePreview}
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
