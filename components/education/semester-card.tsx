import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { SubjectCard } from "./subject-card";
import { Semester } from "../../lib/gtu-syllabus-config";
import { GraduationCap, BookOpen, Code, Clock } from "lucide-react";

interface SemesterCardProps {
  semester: Semester;
  branchColor: string;
}

export function SemesterCard({ semester, branchColor }: SemesterCardProps) {
  const theorySubjects = semester.subjects.filter((s) => s.type === "theory");
  const practicalSubjects = semester.subjects.filter(
    (s) => s.type === "practical"
  );
  const tutorialSubjects = semester.subjects.filter(
    (s) => s.type === "tutorial"
  );

  return (
    <Card className="mb-8">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white`}
            >
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-2xl text-black">
                Semester {semester.semester}
              </CardTitle>
              <p className="text-muted-foreground">
                Total Credits: {semester.totalCredits}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            {theorySubjects.length > 0 && (
              <Badge variant="secondary" className="flex items-center gap-1">
                <BookOpen className="h-3 w-3" />
                {theorySubjects.length} Theory
              </Badge>
            )}
            {practicalSubjects.length > 0 && (
              <Badge variant="secondary" className="flex items-center gap-1">
                <Code className="h-3 w-3" />
                {practicalSubjects.length} Practical
              </Badge>
            )}
            {tutorialSubjects.length > 0 && (
              <Badge variant="secondary" className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {tutorialSubjects.length} Tutorial
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {semester.subjects.map((subject, index) => (
            <SubjectCard key={index} subject={subject} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
