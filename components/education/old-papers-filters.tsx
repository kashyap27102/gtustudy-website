import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Search, Filter, X } from "lucide-react";
import { GTU_SYLLABUS_CONFIG } from "../../lib/gtu-syllabus-config";
import { EXAM_SESSIONS } from "../../lib/gtu-old-papers-config";
import { BRAND_COLORS } from "@/lib/colors";

interface OldPapersFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedBranch: string;
  onBranchChange: (value: string) => void;
  selectedSemester: string;
  onSemesterChange: (value: string) => void;
  selectedExamSession: string;
  onExamSessionChange: (value: string) => void;
  selectedSubject: string;
  onSubjectChange: (value: string) => void;
  availableSubjects: { code: string; name: string }[];
  availableSemesters: string[];
  showFilters: boolean;
  onToggleFilters: () => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
}

export function OldPapersFilters({
  searchTerm,
  onSearchChange,
  selectedBranch,
  onBranchChange,
  selectedSemester,
  onSemesterChange,
  selectedExamSession,
  onExamSessionChange,
  selectedSubject,
  onSubjectChange,
  availableSubjects,
  availableSemesters,
  showFilters,
  onToggleFilters,
  onResetFilters,
  hasActiveFilters,
}: OldPapersFiltersProps) {
  return (
    <div className="space-y-6">
      {/* Search and Filter Toggle */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search by subject name or code..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={showFilters ? "default" : "outline"}
            onClick={onToggleFilters}
            className="flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            Filters
            {hasActiveFilters && (
              <span className="ml-1 bg-primary-foreground text-primary rounded-full w-2 h-2"></span>
            )}
          </Button>
          {hasActiveFilters && (
            <Button
              variant="outline"
              onClick={onResetFilters}
              className="flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Clear All
            </Button>
          )}
        </div>
      </div>

      {/* Filter Controls */}
      {showFilters && (
        <div
          className={`p-6 ${BRAND_COLORS.background.secondary} rounded-lg shadow-sm`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium">Branch</label>
              <Select value={selectedBranch} onValueChange={onBranchChange}>
                <SelectTrigger>
                  <SelectValue placeholder="All Branches" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(GTU_SYLLABUS_CONFIG).map(([key, branch]) => (
                    <SelectItem key={key} value={key}>
                      {branch.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">Semester</label>
              <Select value={selectedSemester} onValueChange={onSemesterChange}>
                <SelectTrigger>
                  <SelectValue placeholder="All Semesters" />
                </SelectTrigger>
                <SelectContent>
                  {availableSemesters.map((sem) => (
                    <SelectItem key={sem} value={sem}>
                      Semester {sem}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">Exam Session</label>
              <Select
                value={selectedExamSession}
                onValueChange={onExamSessionChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All Sessions" />
                </SelectTrigger>
                <SelectContent>
                  {EXAM_SESSIONS.map((session) => (
                    <SelectItem
                      key={`${session.examType}-${session.year}`}
                      value={`${session.examType}-${session.year}`}
                    >
                      {session.displayName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">Subject</label>
              <Select value={selectedSubject} onValueChange={onSubjectChange}>
                <SelectTrigger>
                  <SelectValue placeholder="All Subjects" />
                </SelectTrigger>
                <SelectContent>
                  {availableSubjects.map((subject) => (
                    <SelectItem key={subject.code} value={subject.code}>
                      {subject.code}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active Filters Summary */}
          {hasActiveFilters && (
            <div className="mt-4 pt-4 border-t">
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-muted-foreground">
                  Active filters:
                </span>
                {selectedBranch && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                    {GTU_SYLLABUS_CONFIG[selectedBranch]?.name}
                  </span>
                )}
                {selectedSemester && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                    Semester {selectedSemester}
                  </span>
                )}
                {selectedExamSession && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                    {
                      EXAM_SESSIONS.find(
                        (s) => `${s.examType}-${s.year}` === selectedExamSession
                      )?.displayName
                    }
                  </span>
                )}
                {selectedSubject && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                    {selectedSubject}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
