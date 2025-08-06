import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

import { Subject } from "../../lib/gtu-syllabus-config";
import { BookOpen, Clock, Code } from "lucide-react";
import { Badge } from "../ui";
import { CATEGORY_COLORS } from "../../lib/colors";

interface SubjectCardProps {
  subject: Subject;
}

const getTypeIcon = (type: Subject["type"]) => {
  switch (type) {
    case "theory":
      return <BookOpen className="h-4 w-4" />;
    case "practical":
      return <Code className="h-4 w-4" />;
    case "tutorial":
      return <Clock className="h-4 w-4" />;
    default:
      return <BookOpen className="h-4 w-4" />;
  }
};

const getTypeColor = (type: Subject["type"]) => {
  switch (type) {
    case "theory":
      return `${CATEGORY_COLORS.notes.bgLight} ${CATEGORY_COLORS.notes.text} hover:${CATEGORY_COLORS.notes.bgLight}/80`;
    case "practical":
      return `${CATEGORY_COLORS.written.bgLight} ${CATEGORY_COLORS.written.text} hover:${CATEGORY_COLORS.written.bgLight}/80`;
    case "tutorial":
      return `${CATEGORY_COLORS.presentation.bgLight} ${CATEGORY_COLORS.presentation.text} hover:${CATEGORY_COLORS.presentation.bgLight}/80`;
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-200";
  }
};

export function SubjectCard({ subject }: SubjectCardProps) {
  return (
    <Card className="transition-all hover:shadow-md hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-base font-semibold">
              {subject.name}
            </CardTitle>
            <div className="text-sm text-muted-foreground mt-1">
              {subject.code}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant="secondary"
              className={`${getTypeColor(
                subject.type
              )} flex items-center gap-1`}
            >
              {getTypeIcon(subject.type)}
              {subject.type}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {subject.description && (
          <p className="text-sm text-muted-foreground mb-3">
            {subject.description}
          </p>
        )}
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium">Credits: {subject.credits}</div>
        </div>
      </CardContent>
    </Card>
  );
}
