import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Download, Calendar, FileText, Users, Clock } from "lucide-react";
import { OldPaper } from "../../lib/gtu-old-papers-config";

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
  const getExamTypeIcon = (examType: "summer" | "winter") => {
    return examType === "winter" ? "❄️" : "☀️";
  };

  const getExamTypeBadgeVariant = (examType: "summer" | "winter") => {
    return examType === "winter" ? "default" : "secondary";
  };

  const formatUploadDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Card
      className={`hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-3">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg mb-2 line-clamp-2">
              {paper.subjectName}
            </CardTitle>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="font-mono text-xs">
                {paper.subjectCode}
              </Badge>
              <Badge
                variant={getExamTypeBadgeVariant(paper.examType)}
                className="text-xs"
              >
                {getExamTypeIcon(paper.examType)}{" "}
                {paper.examType.charAt(0).toUpperCase() +
                  paper.examType.slice(1)}{" "}
                {paper.year}
              </Badge>
              <Badge variant="outline" className="text-xs">
                Semester {paper.semester}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Paper Metadata */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {formatUploadDate(paper.uploadDate)}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{paper.fileSize || "N/A"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {paper.downloadCount.toLocaleString()} downloads
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {paper.examType === "winter" ? "Dec" : "May"} Exam
            </span>
          </div>
        </div>

        {/* Download Button */}
        <Button
          onClick={() => onDownload(paper)}
          className="w-full"
          disabled={!paper.fileUrl}
          variant={paper.fileUrl ? "default" : "outline"}
        >
          <Download className="w-4 h-4 mr-2" />
          {paper.fileUrl ? "Download Paper" : "Coming Soon"}
        </Button>
      </CardContent>
    </Card>
  );
}
