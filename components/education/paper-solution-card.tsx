import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Download,
  Eye,
  Star,
  Clock,
  User,
  Video,
  FileText,
  Calendar,
  BookOpen,
  Play,
  CheckCircle,
} from "lucide-react";
import { PaperSolution } from "../../lib/gtu-paper-solutions-config";
import { DIFFICULTY_COLORS, EXAM_TYPE_COLORS } from "../../lib/colors";

interface PaperSolutionCardProps {
  solution: PaperSolution;
  onDownload: (solution: PaperSolution) => void;
  onWatchVideo?: (solution: PaperSolution) => void;
  onViewPaper?: (solution: PaperSolution) => void;
  className?: string;
}

export function PaperSolutionCard({
  solution,
  onDownload,
  onWatchVideo,
  onViewPaper,
  className = "",
}: PaperSolutionCardProps) {
  const getExamTypeIcon = (examType: "summer" | "winter") => {
    return examType === "winter" ? "❄️" : "☀️";
  };

  const getExamTypeBadgeVariant = (examType: "summer" | "winter") => {
    return examType === "winter" ? "default" : "secondary";
  };

  const getDifficultyColor = (difficulty: string) => {
    return (
      DIFFICULTY_COLORS[difficulty as keyof typeof DIFFICULTY_COLORS] ||
      "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
    );
  };

  const formatUploadDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : i < rating
            ? "fill-yellow-200 text-yellow-400"
            : "text-gray-300"
        }`}
      />
    ));
  };

  const totalMarks =
    solution.marksDistribution?.reduce(
      (sum, section) => sum + section.marks,
      0
    ) || 100;

  return (
    <Card
      className={`hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-xs font-mono">
                {solution.subject.code}
              </Badge>
              <Badge
                variant={getExamTypeBadgeVariant(solution.examType)}
                className="text-xs"
              >
                {getExamTypeIcon(solution.examType)}{" "}
                {solution.examType.charAt(0).toUpperCase() +
                  solution.examType.slice(1)}{" "}
                {solution.year}
              </Badge>
              <Badge variant="outline" className="text-xs">
                Semester {solution.semester}
              </Badge>
              {solution.isVerified && (
                <Badge
                  variant="secondary"
                  className="text-xs bg-emerald-100 text-emerald-700"
                >
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              )}
            </div>

            <CardTitle className="text-lg mb-2 line-clamp-2 leading-tight">
              {solution.title}
            </CardTitle>

            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {solution.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-3">
              <Badge
                variant="outline"
                className={`text-xs ${getDifficultyColor(solution.difficulty)}`}
              >
                {solution.difficulty.toUpperCase()}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {totalMarks} Marks
              </Badge>
              {solution.completionTime && (
                <Badge variant="outline" className="text-xs">
                  <Clock className="w-3 h-3 mr-1" />
                  {solution.completionTime}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Solution Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {solution.hasVideoSolution && (
            <div className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-600 rounded-md text-xs">
              <Video className="w-3 h-3" />
              Video Solution
            </div>
          )}
          {solution.hasStepBySolution && (
            <div className="flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-600 rounded-md text-xs">
              <FileText className="w-3 h-3" />
              Step-by-Step
            </div>
          )}
          {solution.questionPaperUrl && (
            <div className="flex items-center gap-1 px-2 py-1 bg-emerald-100 text-emerald-600 rounded-md text-xs">
              <BookOpen className="w-3 h-3" />
              Question Paper
            </div>
          )}
        </div>

        {/* Metadata */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{solution.contributor}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {formatUploadDate(solution.uploadDate)}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{solution.fileSize || "N/A"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {solution.downloadCount.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {solution.viewCount.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {renderStars(solution.rating)}
            </div>
            <span className="text-xs text-muted-foreground">
              ({solution.rating})
            </span>
          </div>
        </div>

        {/* Topics */}
        {solution.topics.length > 0 && (
          <div className="mb-4">
            <div className="text-xs font-medium text-muted-foreground mb-2">
              Topics Covered:
            </div>
            <div className="flex flex-wrap gap-1">
              {solution.topics.slice(0, 4).map((topic, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-muted rounded-md text-xs text-muted-foreground"
                >
                  {topic}
                </span>
              ))}
              {solution.topics.length > 4 && (
                <span className="px-2 py-1 bg-muted rounded-md text-xs text-muted-foreground">
                  +{solution.topics.length - 4} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Marks Distribution */}
        {solution.marksDistribution &&
          solution.marksDistribution.length > 0 && (
            <div className="mb-4">
              <div className="text-xs font-medium text-muted-foreground mb-2">
                Marks Distribution:
              </div>
              <div className="space-y-1">
                {solution.marksDistribution.map((section, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center text-xs"
                  >
                    <span className="text-muted-foreground">
                      {section.section}
                    </span>
                    <span className="font-medium">{section.marks} marks</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        {/* Action Buttons */}
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <Button
              onClick={() => onDownload(solution)}
              className="flex-1"
              disabled={!solution.solutionUrl}
            >
              <Download className="w-4 h-4 mr-2" />
              {solution.solutionUrl ? "Download Solution" : "Coming Soon"}
            </Button>

            {solution.hasVideoSolution && onWatchVideo && (
              <Button
                variant="outline"
                onClick={() => onWatchVideo(solution)}
                className="px-3"
              >
                <Play className="w-4 h-4" />
              </Button>
            )}
          </div>

          {solution.questionPaperUrl && onViewPaper && (
            <Button
              variant="outline"
              onClick={() => onViewPaper(solution)}
              className="w-full"
              size="sm"
            >
              <BookOpen className="w-3 h-3 mr-2" />
              View Question Paper
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
