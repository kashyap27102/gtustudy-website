import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Branch } from "../../lib/gtu-syllabus-config";

interface BranchCardProps {
  branch: Branch;
  isSelected?: boolean;
  onClick: () => void;
}

export function BranchCard({
  branch,
  isSelected = false,
  onClick,
}: BranchCardProps) {
  return (
    <Card
      className={`transition-all cursor-pointer hover:shadow-lg hover:-translate-y-1 ${
        isSelected ? "ring-2 ring-primary bg-primary/5" : "hover:shadow-md"
      }`}
      onClick={onClick}
    >
      <CardHeader className="text-center">
        <div
          className={`mx-auto w-16 h-16 ${branch.color} rounded-full flex items-center justify-center text-white text-2xl mb-4`}
        >
          {branch.icon}
        </div>
        <CardTitle className="text-lg">{branch.name}</CardTitle>
        <CardDescription className="text-sm">
          {branch.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center space-y-2">
        <div className="text-sm text-muted-foreground">
          <div>Duration: {branch.duration}</div>
          <div>Semesters: {branch.totalSemesters}</div>
        </div>
        <Button
          variant={isSelected ? "default" : "outline"}
          size="sm"
          className="w-full mt-4"
        >
          {isSelected ? "Selected" : "View Syllabus"}
        </Button>
      </CardContent>
    </Card>
  );
}
