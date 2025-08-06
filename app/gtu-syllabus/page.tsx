"use client";

import { useState } from "react";
import { BRAND_COLORS } from "../../lib/colors";
import {
  BookOpen,
  Download,
  Users,
  TrendingUp,
  GraduationCap,
  ArrowLeft,
} from "lucide-react";
import { HeroSection } from "../../components/layout";
import { BranchCard, SemesterCard } from "../../components/education";
import { Button } from "../../components/ui/button";
import { GTU_SYLLABUS_CONFIG, Branch } from "../../lib/gtu-syllabus-config";

const QuickStats = [
  {
    label: "Engineering Branches",
    value: Object.keys(GTU_SYLLABUS_CONFIG).length,
  },
  {
    label: "Semesters",
    value: 8,
  },
  {
    label: "Total Subjects",
    value: "200+",
  },
  {
    label: "Course Duration",
    value: "4 Years",
  },
];

export default function GTUSyllabusPage() {
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);

  const branches = Object.values(GTU_SYLLABUS_CONFIG);

  const handleBranchSelect = (branchId: string) => {
    const branch = GTU_SYLLABUS_CONFIG[branchId];
    setSelectedBranch(branch);
    setSelectedSemester(null);
  };

  const handleBackToBranches = () => {
    setSelectedBranch(null);
    setSelectedSemester(null);
  };

  const renderBranchSelection = () => (
    <div className="bg-secondary">
      <HeroSection
        title="GTU Engineering Syllabus"
        subtitle="Explore comprehensive syllabus for all GTU engineering branches. Choose your branch to view detailed semester-wise curriculum."
        primaryButtonText="Download Complete Syllabus"
        secondaryButtonText="Academic Calendar"
      />

      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {QuickStats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 bg-card rounded-lg border"
            >
              <div className="text-2xl font-bold text-primary">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Branch Selection */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Choose Your Engineering Branch
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-sans">
            Select your engineering discipline to view the complete syllabus
            structure, subject details, and credit distribution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {branches.map((branch) => (
            <BranchCard
              key={branch.id}
              branch={branch}
              onClick={() => handleBranchSelect(branch.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );

  const renderBranchDetails = () => {
    if (!selectedBranch) return null;

    return (
      <>
        {/* Branch Header */}
        <section className={BRAND_COLORS.gradients.main}>
          <div className="container mx-auto px-4 py-16">
            <div className="flex items-center gap-4 mb-6">
              <Button
                variant="outline"
                size="sm"
                onClick={handleBackToBranches}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Branches
              </Button>
            </div>

            <div className="flex items-center gap-6 mb-8">
              <div
                className={`w-20 h-20 ${selectedBranch.color} rounded-2xl flex items-center justify-center text-white text-3xl`}
              >
                {selectedBranch.icon}
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">
                  {selectedBranch.name}
                </h1>
                <p className="text-xl text-muted-foreground mb-2">
                  {selectedBranch.fullName}
                </p>
                <p className="text-muted-foreground max-w-2xl font-sans">
                  {selectedBranch.description}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-lg border">
                <div className="text-2xl font-bold text-primary">
                  {selectedBranch.duration}
                </div>
                <div className="text-sm text-muted-foreground">
                  Course Duration
                </div>
              </div>
              <div className="bg-card p-6 rounded-lg border">
                <div className="text-2xl font-bold text-primary">
                  {selectedBranch.totalSemesters}
                </div>
                <div className="text-sm text-muted-foreground">
                  Total Semesters
                </div>
              </div>
              <div className="bg-card p-6 rounded-lg border">
                <div className="text-2xl font-bold text-primary">
                  {selectedBranch.semesters.reduce(
                    (total, sem) => total + sem.totalCredits,
                    0
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  Total Credits
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Semester Selection */}
        <section className="container mx-auto px-4 py-8">
          <div className="flex flex-wrap gap-2 mb-8">
            <Button
              variant={selectedSemester === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedSemester(null)}
            >
              All Semesters
            </Button>
            {Array.from(
              { length: selectedBranch.totalSemesters },
              (_, i) => i + 1
            ).map((sem) => (
              <Button
                key={sem}
                variant={selectedSemester === sem ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSemester(sem)}
              >
                Semester {sem}
              </Button>
            ))}
          </div>
        </section>

        {/* Semesters Display */}
        <section className="container mx-auto px-4 pb-16">
          {selectedBranch.semesters
            .filter(
              (sem) =>
                selectedSemester === null || sem.semester === selectedSemester
            )
            .map((semester) => (
              <SemesterCard
                key={semester.semester}
                semester={semester}
                branchColor={selectedBranch.color}
              />
            ))}
        </section>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {selectedBranch ? renderBranchDetails() : renderBranchSelection()}
    </div>
  );
}
