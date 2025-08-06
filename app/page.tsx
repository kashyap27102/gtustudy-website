"use client";

import { useState } from "react";
import {
  BookOpen,
  Download,
  Users,
  TrendingUp,
  GraduationCap,
} from "lucide-react";
import {
  Header,
  HeroSection,
  FeaturesSection,
  CTASection,
  Footer,
} from "../components/layout";
import { StudyMaterialCard, SearchBar } from "../components/education";

export default function GTUStudyPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("all");

  const features = [
    {
      icon: BookOpen,
      title: "Study Materials",
      description:
        "Comprehensive notes, textbooks, and reference materials for all GTU subjects and semesters.",
    },
    {
      icon: Download,
      title: "Previous Papers",
      description:
        "Access to years of previous question papers to help you prepare effectively for exams.",
    },
    {
      icon: GraduationCap,
      title: "Solutions",
      description:
        "Detailed solutions and answer keys for previous papers and practice questions.",
    },
  ];

  const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Programming",
    "Data Structures",
    "Database Management",
    "Computer Networks",
    "Software Engineering",
  ];

  const sampleMaterials = [
    {
      title: "Mathematics-I Complete Notes",
      description:
        "Comprehensive notes covering calculus, differential equations, and linear algebra",
      type: "notes" as const,
      subject: "Mathematics",
      semester: "1",
    },
    {
      title: "Winter 2023 Question Papers",
      description: "Previous year question papers for all subjects",
      type: "papers" as const,
      subject: "All Subjects",
      semester: "3",
    },
    {
      title: "Database Management Solutions",
      description: "Complete solutions for DBMS previous year papers",
      type: "solutions" as const,
      subject: "Database Management",
      semester: "4",
    },
    {
      title: "Computer Networks Syllabus",
      description: "Updated syllabus and course structure for CN",
      type: "syllabus" as const,
      subject: "Computer Networks",
      semester: "5",
    },
  ];

  const handleSearch = () => {
    console.log("Searching:", {
      searchTerm,
      selectedSemester,
      selectedSubject,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroSection
        title="GTU Study Hub"
        subtitle="Your one-stop destination for GTU study materials, previous papers, and solutions. Excel in your exams with our comprehensive resources."
        primaryButtonText="Browse Materials"
        secondaryButtonText="Previous Papers"
      />

      {/* Search Section */}
      <section className="container mx-auto px-4 py-8">
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedSemester={selectedSemester}
          onSemesterChange={setSelectedSemester}
          selectedSubject={selectedSubject}
          onSubjectChange={setSelectedSubject}
          onSearch={handleSearch}
          subjects={subjects}
        />
      </section>

      {/* Quick Stats */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="text-center p-4 bg-card rounded-lg border">
            <div className="text-2xl font-bold text-primary">2000+</div>
            <div className="text-sm text-muted-foreground">Study Materials</div>
          </div>
          <div className="text-center p-4 bg-card rounded-lg border">
            <div className="text-2xl font-bold text-primary">500+</div>
            <div className="text-sm text-muted-foreground">Previous Papers</div>
          </div>
          <div className="text-center p-4 bg-card rounded-lg border">
            <div className="text-2xl font-bold text-primary">8</div>
            <div className="text-sm text-muted-foreground">Semesters</div>
          </div>
          <div className="text-center p-4 bg-card rounded-lg border">
            <div className="text-2xl font-bold text-primary">50K+</div>
            <div className="text-sm text-muted-foreground">Students Helped</div>
          </div>
        </div>
      </section>

      <FeaturesSection
        title="Everything You Need for GTU Success"
        subtitle="Access comprehensive study materials, previous papers, and solutions all in one place. Designed specifically for GTU students."
        features={features}
      />

      {/* Sample Materials */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Featured Study Materials</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse through our most popular and recently added study materials
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {sampleMaterials.map((material, index) => (
            <StudyMaterialCard
              key={index}
              title={material.title}
              description={material.description}
              type={material.type}
              subject={material.subject}
              semester={material.semester}
              onClick={() => console.log(`Opening ${material.title}`)}
            />
          ))}
        </div>
      </section>

      <CTASection
        title="Ready to Ace Your GTU Exams?"
        subtitle="Join thousands of GTU students who have improved their grades with our comprehensive study materials and resources."
        buttonText="Start Studying Now"
      />
    </div>
  );
}
