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
  BookOpen,
  Star,
  TrendingUp,
  Clock,
} from "lucide-react";
import { GTU_SYLLABUS_CONFIG } from "../../lib/gtu-syllabus-config";
import { MATERIAL_CATEGORIES } from "../../lib/gtu-study-materials-config";

interface StudyMaterialFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedBranch: string;
  onBranchChange: (value: string) => void;
  selectedSemester: string;
  onSemesterChange: (value: string) => void;
  selectedType: string;
  onTypeChange: (value: string) => void;
  selectedDifficulty: string;
  onDifficultyChange: (value: string) => void;
  selectedYear: string;
  onYearChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  showFilters: boolean;
  onToggleFilters: () => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
  availableSemesters: string[];
  availableYears: number[];
}

export function StudyMaterialFilters({
  searchTerm,
  onSearchChange,
  selectedBranch,
  onBranchChange,
  selectedSemester,
  onSemesterChange,
  selectedType,
  onTypeChange,
  selectedDifficulty,
  onDifficultyChange,
  selectedYear,
  onYearChange,
  sortBy,
  onSortChange,
  showFilters,
  onToggleFilters,
  onResetFilters,
  hasActiveFilters,
  availableSemesters,
  availableYears,
}: StudyMaterialFiltersProps) {
  const difficulties = ["beginner", "intermediate", "advanced"];
  const sortOptions = [
    { value: "newest", label: "Newest First", icon: Clock },
    { value: "popular", label: "Most Downloaded", icon: TrendingUp },
    { value: "rating", label: "Highest Rated", icon: Star },
    { value: "title", label: "Title A-Z", icon: BookOpen },
  ];

  return (
    <div className="space-y-6">
      {/* Search and Controls */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search materials, books, notes, authors..."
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
              <label className="block text-sm font-medium">Type</label>
              <Select value={selectedType} onValueChange={onTypeChange}>
                <SelectTrigger>
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  {MATERIAL_CATEGORIES.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      <div className="flex items-center gap-2">
                        <span>{category.icon}</span>
                        {category.name}
                      </div>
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
              <label className="block text-sm font-medium">Show Only</label>
              <div className="space-y-2">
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
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="free"
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="free" className="text-sm">
                    Free Only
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
                {selectedType && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                    {
                      MATERIAL_CATEGORIES.find((c) => c.id === selectedType)
                        ?.name
                    }
                  </span>
                )}
                {selectedDifficulty && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                    {selectedDifficulty.charAt(0).toUpperCase() +
                      selectedDifficulty.slice(1)}
                  </span>
                )}
                {selectedYear && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                    {selectedYear}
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
