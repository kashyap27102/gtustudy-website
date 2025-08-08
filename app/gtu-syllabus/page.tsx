import { BranchSelection } from "@/components/education/branch-selection";
import { HeroSection } from "../../components/layout";

export default function GTUSyllabusPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-secondary">
        <HeroSection
          title="GTU Engineering Syllabus"
          subtitle="Explore comprehensive syllabus for all GTU engineering branches. Choose your branch to view detailed semester-wise curriculum."
          primaryButtonText="Download Complete Syllabus"
          secondaryButtonText="Academic Calendar"
        />

        {/* Branch Selection */}
        <BranchSelection
          sectionSubtitle=" Select your engineering discipline to view the complete syllabus
              structure, subject details, and credit distribution."
        />
      </div>
    </div>
  );
}
