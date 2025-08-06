import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { BookOpen, FileText, GraduationCap, Search } from "lucide-react";
import { CATEGORY_COLORS } from "../../lib/colors";

interface StudyMaterialCardProps {
  title: string;
  description: string;
  type: "notes" | "papers" | "solutions" | "syllabus";
  subject?: string;
  semester?: string;
  onClick?: () => void;
}

const typeIcons = {
  notes: BookOpen,
  papers: FileText,
  solutions: GraduationCap,
  syllabus: Search,
};

const typeColors = {
  notes: `${CATEGORY_COLORS.notes.bgLight}/50 ${CATEGORY_COLORS.notes.text}`,
  papers: `${CATEGORY_COLORS.tutorial.bgLight}/50 ${CATEGORY_COLORS.tutorial.text}`,
  solutions: `${CATEGORY_COLORS.written.bgLight}/50 ${CATEGORY_COLORS.written.text}`,
  syllabus: `${CATEGORY_COLORS.presentation.bgLight}/50 ${CATEGORY_COLORS.presentation.text}`,
};

export function StudyMaterialCard({
  title,
  description,
  type,
  subject,
  semester,
  onClick,
}: StudyMaterialCardProps) {
  const Icon = typeIcons[type];
  const colorClass = typeColors[type];

  return (
    <Card
      className="transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer group"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <div
            className={`h-10 w-10 rounded-lg flex items-center justify-center ${colorClass}`}
          >
            <Icon className="h-5 w-5" />
          </div>
          {semester && (
            <span className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">
              Sem {semester}
            </span>
          )}
        </div>
        <CardTitle className="group-hover:text-primary transition-colors">
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
        {subject && (
          <div className="pt-2">
            <span className="text-sm font-medium text-primary">{subject}</span>
          </div>
        )}
      </CardHeader>
      <CardContent className="pt-0">
        <Button variant="ghost" size="sm" className="w-full">
          View{" "}
          {type === "notes"
            ? "Notes"
            : type === "papers"
            ? "Papers"
            : type === "solutions"
            ? "Solutions"
            : "Syllabus"}
        </Button>
      </CardContent>
    </Card>
  );
}
