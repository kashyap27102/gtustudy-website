import { BranchSelection } from "@/components/education";
import { GraduationCap } from "lucide-react";
import { BRAND_COLORS } from "../../lib/colors";

export default function GTUOldPapersPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className={`${BRAND_COLORS.gradients.subtle} py-16 lg:py-20`}>
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <GraduationCap className="w-4 h-4" />
              GTU Question Papers Portal
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              GTU Old Question Papers
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Access previous year question papers for all branches and
              semesters. Download summer and winter examination papers to
              prepare effectively for your exams.
            </p>
          </div>
        </div>
      </section>

      <BranchSelection sectionSubtitle="Choose your engineering branch to view available question papers" />
    </div>
  );
}
