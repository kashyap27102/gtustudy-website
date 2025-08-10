import { Download, Eye } from "lucide-react";
import { OldPaper } from "../../lib/gtu-old-papers-config";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardHeader, CardTitle } from "../ui/card";
import Link from "next/link";

interface OldPaperCardProps {
  paper: OldPaper;
  onDownload: (paper: OldPaper) => void;
  className?: string;
}
export function OldPaperCard({
  paper,
  onDownload,
  className = "",
}: OldPaperCardProps) {
  const getExamTypeIcon = (examType: "Summer" | "Winter") =>
    examType === "Winter" ? "❄️" : "☀️";

  return (
    <Card
      className={`hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <div className="flex flex-col md:flex-row gap-4 p-4 items-center">
        {/* Left Side: Info */}
        <div className="flex-1 min-w-0">
          <CardHeader className="p-0 pb-2">
            <CardTitle className="text-md mb-3 line-clamp-2 text-primary">
              <span className="text-black">{paper.subjectCode} - </span>
              {paper.subjectName}
            </CardTitle>
            <div className="flex flex-wrap gap-2">
              {paper.paper.map((p) => (
                <Button
                  key={`${paper.id}-${p.examType}-${p.year}`}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  onClick={() => onDownload(paper)}
                >
                  <Link href={p.fileUrl} target="_blank">
                    {getExamTypeIcon(p.examType)} {p.examType} {p.year}
                  </Link>
                </Button>
              ))}
            </div>
          </CardHeader>
        </div>
      </div>
    </Card>
  );
}
