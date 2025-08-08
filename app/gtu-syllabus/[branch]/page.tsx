"use client";

import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SemesterCard, StatCard } from "../../../components/education";
import { Button } from "../../../components/ui/button";
import { BRAND_COLORS } from "../../../lib/colors";
import { Branch, GTU_SYLLABUS_CONFIG } from "../../../lib/gtu-syllabus-config";

const page = () => {
  const branches = Object.values(GTU_SYLLABUS_CONFIG);

  const pathname = usePathname();
  const router = useRouter();
  const currentBranch = pathname.split("/").pop();

  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);

  useEffect(() => {
    const branch = branches.find((b) => b.slug === currentBranch);
    if (branch) {
      setSelectedBranch(branch);
      setSelectedSemester(null);
    }
  }, []);

  const stats = [
    {
      value: selectedBranch?.duration,
      label: "Course Duration",
      bordered: false,
    },
    {
      value: selectedBranch?.totalSemesters,
      label: "Total Semesters",
      bordered: false,
    },
    {
      value: selectedBranch?.semesters.reduce(
        (total, sem) => total + sem.totalCredits,
        0
      ),
      label: "Total Credits",
      bordered: false,
    },
  ];

  return (
    <>
      {/* Branch Header */}
      <section className={BRAND_COLORS.gradients.subtle}>
        <div className="container mx-auto px-4 py-16">
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/gtu-syllabus")}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {`Gtu Syllabus / ${selectedBranch?.name || "Select Branch"}`}
            </Button>
          </div>

          <div className="flex items-center gap-6 mb-8 ">
            <div
              className={`w-20 h-20 ${selectedBranch} rounded-2xl flex items-center justify-center text-white text-3xl bg-card shadow`}
            >
              {selectedBranch?.icon}
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {selectedBranch?.name}
              </h1>

              <p className="text-muted-foreground max-w-2xl font-sans">
                {selectedBranch?.description}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                value={stat.value || 0}
                label={stat.label}
                bordered={stat.bordered}
              />
            ))}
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
            { length: selectedBranch?.totalSemesters || 0 },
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
        {selectedBranch?.semesters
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

export default page;
