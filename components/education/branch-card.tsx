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
        isSelected
          ? "ring-2 ring-primary bg-primary/5"
          : "hover:shadow-md hover:ring-2 hover:ring-primary"
      }`}
      onClick={onClick}
    >
      <CardHeader className="flex-row gap-4">
        <div className="flex items-center justify-center">
          <div
            className={` w-16 h-16  bg-card rounded-full border-2 border-primary/10 flex items-center justify-center text-white text-2xl`}
          >
            {branch.icon}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <CardTitle className="text-lg text-primary">{branch.name}</CardTitle>
          <CardDescription className="text-sm">
            {branch.description}
          </CardDescription>
        </div>
      </CardHeader>
    </Card>
  );
}
