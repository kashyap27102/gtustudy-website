import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Download,
  Eye,
  Star,
  Clock,
  User,
  BookOpen,
  FileText,
  Video,
  Presentation,
  Code,
  Calendar,
} from "lucide-react";
import { StudyMaterial } from "../../lib/gtu-study-materials-config";
import { CATEGORY_COLORS, DIFFICULTY_COLORS } from "../../lib/colors";

interface StudyMaterialCardProps {
  material: StudyMaterial;
  onDownload: (material: StudyMaterial) => void;
  onPreview?: (material: StudyMaterial) => void;
  className?: string;
}

export function StudyMaterialCard({
  material,
  onDownload,
  onPreview,
  className = "",
}: StudyMaterialCardProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "book":
        return <BookOpen className="w-4 h-4" />;
      case "notes":
        return <FileText className="w-4 h-4" />;
      case "video":
        return <Video className="w-4 h-4" />;
      case "presentation":
        return <Presentation className="w-4 h-4" />;
      case "tutorial":
        return <Code className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "book":
        return `${CATEGORY_COLORS.book.bgLight} ${CATEGORY_COLORS.book.text} ${CATEGORY_COLORS.book.bgDark} ${CATEGORY_COLORS.book.textDark}`;
      case "notes":
        return `${CATEGORY_COLORS.notes.bgLight} ${CATEGORY_COLORS.notes.text} ${CATEGORY_COLORS.notes.bgDark} ${CATEGORY_COLORS.notes.textDark}`;
      case "video":
        return `${CATEGORY_COLORS.video.bgLight} ${CATEGORY_COLORS.video.text} ${CATEGORY_COLORS.video.bgDark} ${CATEGORY_COLORS.video.textDark}`;
      case "presentation":
        return `${CATEGORY_COLORS.presentation.bgLight} ${CATEGORY_COLORS.presentation.text} ${CATEGORY_COLORS.presentation.bgDark} ${CATEGORY_COLORS.presentation.textDark}`;
      case "tutorial":
        return `${CATEGORY_COLORS.tutorial.bgLight} ${CATEGORY_COLORS.tutorial.text} ${CATEGORY_COLORS.tutorial.bgDark} ${CATEGORY_COLORS.tutorial.textDark}`;
      case "assignment":
        return `${CATEGORY_COLORS.assignment.bgLight} ${CATEGORY_COLORS.assignment.text} ${CATEGORY_COLORS.assignment.bgDark} ${CATEGORY_COLORS.assignment.textDark}`;
      case "project":
        return `${CATEGORY_COLORS.project.bgLight} ${CATEGORY_COLORS.project.text} ${CATEGORY_COLORS.project.bgDark} ${CATEGORY_COLORS.project.textDark}`;
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300";
    }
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

  return (
    <Card
      className={`hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <div
                className={`p-1.5 rounded-md ${getTypeColor(material.type)}`}
              >
                {getTypeIcon(material.type)}
              </div>
              <Badge variant="outline" className="text-xs">
                {material.subject.code}
              </Badge>
              {material.isPremium && (
                <Badge className="text-xs bg-gradient-to-r from-indigo-500 to-blue-500">
                  Premium
                </Badge>
              )}
              {material.isVerified && (
                <Badge variant="secondary" className="text-xs">
                  ✓ Verified
                </Badge>
              )}
            </div>

            <CardTitle className="text-lg mb-2 line-clamp-2 leading-tight">
              {material.title}
            </CardTitle>

            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {material.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-3">
              <Badge
                variant="outline"
                className={`text-xs ${getDifficultyColor(material.difficulty)}`}
              >
                {material.difficulty}
              </Badge>
              <Badge variant="outline" className="text-xs">
                Semester {material.semester}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {material.year}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Material Metadata */}
        <div className="space-y-2 mb-4">
          {material.author && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <User className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{material.author}</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{material.fileSize || "N/A"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {formatUploadDate(material.uploadDate)}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {material.downloadCount.toLocaleString()} downloads
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {renderStars(material.rating)}
              </div>
              <span className="text-xs">({material.rating})</span>
            </div>
          </div>
        </div>

        {/* Tags */}
        {material.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {material.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-muted rounded-md text-xs text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
            {material.tags.length > 3 && (
              <span className="px-2 py-1 bg-muted rounded-md text-xs text-muted-foreground">
                +{material.tags.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            onClick={() => onDownload(material)}
            className="flex-1"
            disabled={!material.downloadUrl}
          >
            <Download className="w-4 h-4 mr-2" />
            {material.downloadUrl ? "Download" : "Coming Soon"}
          </Button>

          {material.previewUrl && onPreview && (
            <Button
              variant="outline"
              onClick={() => onPreview(material)}
              className="px-3"
            >
              <Eye className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
