import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Search,
  Filter,
  X,
  Star,
  TrendingUp,
  Clock,
  Video,
  FileText,
} from "lucide-react";
import { GTU_SYLLABUS_CONFIG } from "../../lib/gtu-syllabus-config";

interface PaperSolutionFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedBranch: string;
  onBranchChange: (value: string) => void;
  selectedSemester: string;
  onSemesterChange: (value: string) => void;
  selectedExamType: string;
  onExamTypeChange: (value: string) => void;
  selectedYear: string;
  onYearChange: (value: string) => void;
  selectedDifficulty: string;
  onDifficultyChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  showFilters: boolean;
  onToggleFilters: () => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
  availableSemesters: string[];
  availableYears: number[];
}

export function PaperSolutionFilters({
  searchTerm,
  onSearchChange,
  selectedBranch,
  onBranchChange,
  selectedSemester,
  onSemesterChange,
  selectedExamType,
  onExamTypeChange,
  selectedYear,
  onYearChange,
  selectedDifficulty,
  onDifficultyChange,
  sortBy,
  onSortChange,
  showFilters,
  onToggleFilters,
  onResetFilters,
  hasActiveFilters,
  availableSemesters,
  availableYears,
}: PaperSolutionFiltersProps) {
  const examTypes = ["summer", "winter"];
  const difficulties = ["easy", "medium", "hard"];
  const sortOptions = [
    { value: "newest", label: "Newest First", icon: Clock },
    { value: "popular", label: "Most Downloaded", icon: TrendingUp },
    { value: "rating", label: "Highest Rated", icon: Star },
    { value: "year", label: "Latest Year", icon: Clock },
  ];

  return (
    <div className="space-y-6">
      {/* Search and Controls */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search solutions, subjects, topics..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex gap-2">
          <Select value={sortBy} onValueChange={onSortChange}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      {option.label}
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>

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
        <div className="p-6 bg-card rounded-lg border shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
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
              <label className="block text-sm font-medium">Exam Type</label>
              <Select value={selectedExamType} onValueChange={onExamTypeChange}>
                <SelectTrigger>
                  <SelectValue placeholder="All Exams" />
                </SelectTrigger>
                <SelectContent>
                  {examTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      <div className="flex items-center gap-2">
                        <span>{type === "winter" ? "❄️" : "☀️"}</span>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">Year</label>
              <Select value={selectedYear} onValueChange={onYearChange}>
                <SelectTrigger>
                  <SelectValue placeholder="All Years" />
                </SelectTrigger>
                <SelectContent>
                  {availableYears.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">Difficulty</label>
              <Select
                value={selectedDifficulty}
                onValueChange={onDifficultyChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All Levels" />
                </SelectTrigger>
                <SelectContent>
                  {difficulties.map((difficulty) => (
                    <SelectItem key={difficulty} value={difficulty}>
                      {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">Features</label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="hasVideo"
                    className="rounded border-gray-300"
                  />
                  <label
                    htmlFor="hasVideo"
                    className="text-sm flex items-center gap-1"
                  >
                    <Video className="w-3 h-3" />
                    Video Solutions
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="hasStepByStep"
                    className="rounded border-gray-300"
                  />
                  <label
                    htmlFor="hasStepByStep"
                    className="text-sm flex items-center gap-1"
                  >
                    <FileText className="w-3 h-3" />
                    Step-by-Step
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="verified"
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="verified" className="text-sm">
                    Verified Only
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Active Filters Summary */}
          {hasActiveFilters && (
            <div className="mt-6 pt-4 border-t">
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
                {selectedExamType && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                    {selectedExamType.charAt(0).toUpperCase() +
                      selectedExamType.slice(1)}{" "}
                    Exam
                  </span>
                )}
                {selectedYear && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                    {selectedYear}
                  </span>
                )}
                {selectedDifficulty && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                    {selectedDifficulty.charAt(0).toUpperCase() +
                      selectedDifficulty.slice(1)}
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
